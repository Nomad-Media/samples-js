import fs from "fs";
import path from "path";
import crypto from "crypto";
import readline from "readline";
import { Readable, Transform } from "stream";
import { pipeline } from "stream/promises";
import { fileURLToPath } from "url";
import NomadMediaSDK from "@nomad-media/full";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ---------- options ----------
const ARGS = process.argv.slice(2);
const FLAG = (name) => ARGS.includes(`--${name}`);
const VALUE = (name, fallback) =>
{
    const i = ARGS.indexOf(`--${name}`);
    return i >= 0 && ARGS[i + 1] ? ARGS[i + 1] : fallback;
};

if (FLAG("help"))
{
    console.log(`Usage: npm start -- [options]
  --out <dir>         Output folder (default: ./export)
  --concurrency <n>   Parallel downloads (default: 4)
  --limit <n>         Stop after n assets (handy for a trial run)
  --no-related        Export only the primary file + metadata
  --no-proxies        Skip related audio/video proxies (mp3, mp4)
  --no-screenshots    Skip related images (previews, thumbnails, screenshots)
  --include-archived  Also try archived (Glacier / Deep Archive) assets`);
    process.exit(0);
}

const OUT_DIR = path.resolve(VALUE("out", path.join(__dirname, "export")));
// library/ mirrors the customer's library and holds only the primary files.
// metadata/ holds everything else: manifests, error log and the related files.
const LIBRARY_DIR = "library";
const METADATA_DIR = "metadata";
const META_PATH = path.join(OUT_DIR, METADATA_DIR);
const CONCURRENCY = Math.max(1, parseInt(VALUE("concurrency", "4"), 10));
const LIMIT = parseInt(VALUE("limit", "0"), 10) || Infinity;
const PAGE_SIZE = 100;

// ---------- credentials: .env first, prompt for anything missing ----------
// The .env file is parsed directly (not process.env) because USERNAME is
// already set by Windows to the local account name.
function readEnvFile()
{
    const FILE = path.join(__dirname, ".env");
    if (!fs.existsSync(FILE)) return {};
    const ENV = {};
    for (const LINE of fs.readFileSync(FILE, "utf8").split(/\r?\n/))
    {
        const M = LINE.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
        if (M) ENV[M[1]] = M[2].replace(/^(['"])(.*)\1$/, "$2");
    }
    return ENV;
}

function ask(question, hidden = false)
{
    return new Promise((resolve) =>
    {
        const RL = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
        if (hidden)
        {
            RL._writeToOutput = (s) => { if (s.includes(question)) process.stdout.write(s); };
        }
        RL.question(question, (answer) => { RL.close(); if (hidden) console.log(); resolve(answer.trim()); });
    });
}

async function getCredentials()
{
    const ENV = readEnvFile();
    const username = ENV.USERNAME || ENV.NOMAD_USERNAME || await ask("Username: ");
    const password = ENV.PASSWORD || ENV.NOMAD_PASSWORD || await ask("Password: ", true);
    const serviceApiUrl = (ENV.URL || ENV.NOMAD_SERVICE_API_URL || await ask("Portal API URL: ")).replace(/\/+$/, "");
    return { username, password, serviceApiUrl };
}

// ---------- helpers ----------
const RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i;

function safeSegment(name)
{
    let s = String(name).replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").replace(/[. ]+$/, "");
    if (!s) s = "_";
    if (RESERVED.test(s)) s = "_" + s;
    if (s.length > 120)
    {
        const EXT = path.extname(s).slice(0, 12);
        s = s.slice(0, 120 - EXT.length) + EXT;
    }
    return s;
}

const USED_PATHS = new Map(); // lowercase local path -> owner id

function claimPath(segments, ownerId)
{
    let rel = segments.map(safeSegment).join("/");
    const owner = USED_PATHS.get(rel.toLowerCase());
    if (owner && owner !== ownerId)
    {
        const EXT = path.posix.extname(rel);
        rel = `${rel.slice(0, rel.length - EXT.length)} [${ownerId.slice(0, 8)}]${EXT}`;
    }
    USED_PATHS.set(rel.toLowerCase(), ownerId);
    return rel;
}

// Signed URLs expire and carry signatures, so they never go in the manifest.
function stripUrls(value)
{
    return JSON.parse(JSON.stringify(value ?? null, (k, v) => (/fullurl$/i.test(k) ? undefined : v)));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const STREAMING = /\.(m3u8|mpd)$/i;

const ERRORS_LOG = path.join(META_PATH, "errors.log");
function logError(id, message)
{
    fs.appendFileSync(ERRORS_LOG, `${new Date().toISOString()}\t${id}\t${message}\n`);
}

// ---------- download ----------
function hashFile(file)
{
    return new Promise((resolve, reject) =>
    {
        const H = crypto.createHash("sha256");
        fs.createReadStream(file).on("data", (d) => H.update(d)).on("end", () => resolve(H.digest("hex"))).on("error", reject);
    });
}

async function downloadOnce(url, dest, expectedSize)
{
    const CTRL = new AbortController();
    const TIMER = setTimeout(() => CTRL.abort(), 60000); // time to first byte only
    let res;
    try { res = await fetch(url, { signal: CTRL.signal }); }
    finally { clearTimeout(TIMER); }
    if (!res.ok || !res.body)
    {
        const err = new Error(`HTTP ${res.status}`);
        err.status = res.status;
        throw err;
    }

    const HASH = crypto.createHash("sha256");
    let bytes = 0;
    const TMP = dest + ".part";
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    await pipeline(
        Readable.fromWeb(res.body),
        new Transform({ transform(chunk, _e, cb) { HASH.update(chunk); bytes += chunk.length; cb(null, chunk); } }),
        fs.createWriteStream(TMP)
    );

    const EXPECT = expectedSize ?? Number(res.headers.get("content-length") || 0);
    if (EXPECT && bytes !== EXPECT)
    {
        fs.rmSync(TMP, { force: true });
        throw new Error(`size mismatch (got ${bytes}, expected ${EXPECT})`);
    }
    fs.renameSync(TMP, dest);
    return { sizeBytes: bytes, sha256: HASH.digest("hex") };
}

// Returns { sizeBytes, sha256, reused }. `refreshUrl` re-fetches an expired signed URL.
async function download(url, dest, expectedSize, refreshUrl)
{
    if (fs.existsSync(dest))
    {
        const SIZE = fs.statSync(dest).size;
        if (!expectedSize || SIZE === expectedSize) return { sizeBytes: SIZE, sha256: await hashFile(dest), reused: true };
    }

    let attempt = 0, refreshed = false;
    for (;;)
    {
        try { return { ...(await downloadOnce(url, dest, expectedSize)), reused: false }; }
        catch (error)
        {
            if ((error.status === 403 || error.status === 401) && refreshUrl && !refreshed)
            {
                refreshed = true;
                url = await refreshUrl();
                if (url) continue;
            }
            if (++attempt >= 3 || error.status === 404) throw error;
            await sleep(1000 * 2 ** attempt);
        }
    }
}

// ---------- per-asset export ----------
// Only these related files are exported; everything else (media info, EXIF, waveform,
// processor jobs, original source video, clips, ...) is ignored. Names are fixed per kind
// so they never depend on what the server called the file.
function classifyRelated(group, ra)
{
    const TYPE = String(ra.metadataTypeDisplay ?? "");
    const EXT = (String(ra.url ?? "").split("::").pop().match(/\.([A-Za-z0-9]+)$/) || [])[1]?.toLowerCase();

    if (group === "relatedVideos" && TYPE === "Transcode") return { kind: "proxy-video", base: "proxy-video", ext: EXT ?? "mp4", proxy: true };
    if (group === "relatedAudio" && TYPE === "PreviewAudio") return { kind: "proxy-audio", base: "proxy-audio", ext: EXT ?? "mp3", proxy: true, lang: true };
    if (group === "relatedImages" && TYPE === "PreviewImage") return { kind: "preview-image", base: "preview-image", ext: EXT ?? "jpg", image: true };
    if (group === "relatedImages" && TYPE === "ThumbnailImage") return { kind: "thumbnail-image", base: "thumbnail-image", ext: EXT ?? "jpg", image: true };
    // Transcripts: only .vtt and .srt files (the .txt and .json versions are ignored).
    if (group === "relatedAssets" && ["vtt", "srt"].includes(EXT))
        return { kind: "transcript", base: "transcript", ext: EXT, lang: true };
    return null;
}

async function exportAsset(sdk, item)
{
    const I = item.identifiers ?? {};
    const [BUCKET, KEY] = String(I.url ?? "").includes("::") ? I.url.split("::") : [null, I.displayPath];

    const RECORD = {
        id: item.id,
        name: I.displayName ?? item.title,
        type: I.mediaTypeDisplay ?? null,
        contentType: I.contentType ?? null,
        bucket: BUCKET,
        libraryPath: KEY ?? null,
        localPath: null,
        sizeBytes: I.contentLength ?? null,
        sha256: null,
        status: "ok",
        reason: null,
        metadata: { search: stripUrls({ ...I, title: item.title, createdDate: item.createdDate, lastModifiedDate: item.lastModifiedDate }) },
        related: []
    };

    // Asset status is ignored: if the asset has a file to download, it is exported.
    if (!KEY || !I.fullUrl)
        return { ...RECORD, status: "skipped", reason: "no downloadable file" };
    if (!FLAG("include-archived") && /glacier|deep/i.test(String(I.storageClassName ?? "")))
        return { ...RECORD, status: "skipped", reason: `archived (${I.storageClassName})` };

    const REL_PATH = claimPath(KEY.split("/"), item.id);
    RECORD.localPath = `${LIBRARY_DIR}/${REL_PATH}`;
    const PRIMARY = path.join(OUT_DIR, RECORD.localPath);

    let detail = null;
    try { detail = await sdk.getAssetDetails(item.id); }
    catch (error) { RECORD.reason = `detail unavailable: ${error.message}`; logError(item.id, RECORD.reason); }

    if (detail)
    {
        const { relatedAssets, relatedAudio, relatedVideos, relatedImages, ...REST } = detail;
        RECORD.metadata.detail = stripUrls(REST);
    }

    // primary file
    try
    {
        // getAsset is admin-only, so an expired portal URL can't be refreshed here; pages are processed right after the search.
        const FILE = await download(I.fullUrl, PRIMARY, I.contentLength, null);
        RECORD.sizeBytes = FILE.sizeBytes;
        RECORD.sha256 = FILE.sha256;
    }
    catch (error)
    {
        RECORD.status = "failed";
        RECORD.reason = `primary download: ${error.message}`;
        logError(item.id, RECORD.reason);
    }

    // related files
    if (detail && !FLAG("no-related"))
    {
        const SEEN = new Set();
        const NAMES = new Set();
        const CANDIDATES = [];
        for (const GROUP of ["relatedVideos", "relatedAudio", "relatedImages", "relatedAssets"])
        {
            for (const RA of detail[GROUP] ?? [])
            {
                const C = classifyRelated(GROUP, RA);
                if (!C || RA.id === item.id || SEEN.has(`${RA.id}|${RA.url}`)) continue;
                SEEN.add(`${RA.id}|${RA.url}`);
                if (C.proxy && FLAG("no-proxies")) continue;
                if (C.image && FLAG("no-screenshots")) continue;
                CANDIDATES.push({ GROUP, RA, C });
            }
        }
        // Stable order so numbered names are the same on every run.
        CANDIDATES.sort((a, b) => String(a.RA.lastModifiedDate).localeCompare(String(b.RA.lastModifiedDate)) || String(a.RA.id).localeCompare(String(b.RA.id)));

        for (const { GROUP, RA, C } of CANDIDATES)
        {
            const LIBRARY_PATH = String(RA.url ?? "").split("::").pop() || null;
            const ENTRY = {
                id: RA.id, kind: C.kind, type: RA.metadataTypeDisplay ?? null, title: RA.title ?? null,
                language: RA.language?.iso5 ?? null, libraryPath: LIBRARY_PATH,
                localPath: null, sizeBytes: RA.contentLength ?? null, sha256: null, status: "ok", reason: null,
                properties: stripUrls(RA.properties)
            };
            RECORD.related.push(ENTRY);

            if (!RA.fullUrl) { ENTRY.status = "skipped"; ENTRY.reason = "no download url"; continue; }
            if (STREAMING.test(LIBRARY_PATH ?? "")) { ENTRY.status = "skipped"; ENTRY.reason = "streaming playlist (not a file)"; continue; }

            // proxy-video.mp4, proxy-audio.en-US.mp3, preview-image.jpg, thumbnail-image-2.jpg, transcript.en-US.vtt
            const STEM = C.base + (C.lang && ENTRY.language ? `.${ENTRY.language}` : "");
            let name = `${STEM}.${C.ext}`;
            for (let n = 2; NAMES.has(name.toLowerCase()); n++) name = `${STEM}-${n}.${C.ext}`;
            NAMES.add(name.toLowerCase());
            ENTRY.localPath = `${METADATA_DIR}/related/${REL_PATH}/${safeSegment(name)}`;

            try
            {
                // The server's Content-Length is checked; the recorded length can be stale.
                const FILE = await download(RA.fullUrl, path.join(OUT_DIR, ENTRY.localPath), undefined, async () =>
                {
                    const FRESH = await sdk.getAssetDetails(item.id);
                    return (FRESH[GROUP] ?? []).find((x) => x.id === RA.id)?.fullUrl;
                });
                ENTRY.sizeBytes = FILE.sizeBytes;
                ENTRY.sha256 = FILE.sha256;
            }
            catch (error)
            {
                ENTRY.status = "failed";
                ENTRY.reason = error.message;
                logError(item.id, `related ${RA.id}: ${error.message}`);
                if (RECORD.status === "ok") RECORD.status = "partial";
            }
        }
    }

    return RECORD;
}

// ---------- manifest writers ----------
const CSV_COLUMNS = ["id", "name", "type", "contentType", "libraryPath", "localPath", "sizeBytes", "sha256", "status", "relatedCount", "reason"];
function csvCell(v)
{
    const s = v == null ? "" : String(v);
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function writeManifests(records, sourceUrl, total)
{
    const COUNTS = records.reduce((c, r) => ((c[r.status] = (c[r.status] || 0) + 1), c), {});
    fs.writeFileSync(path.join(META_PATH, "manifest.json"), JSON.stringify({
        exportedAt: new Date().toISOString(),
        source: sourceUrl,
        totalInLibrary: total,
        assetCount: records.length,
        statusCounts: COUNTS,
        assets: records
    }, null, 2));

    fs.writeFileSync(path.join(META_PATH, "manifest.csv"), [
        CSV_COLUMNS.join(","),
        ...records.map((r) => CSV_COLUMNS.map((c) => csvCell(c === "relatedCount" ? r.related.length : r[c])).join(","))
    ].join("\r\n"));
    return COUNTS;
}

// ---------- main ----------
async function main()
{
    const CREDS = await getCredentials();
    fs.mkdirSync(META_PATH, { recursive: true });
    fs.mkdirSync(path.join(OUT_DIR, LIBRARY_DIR), { recursive: true });

    const sdk = new NomadMediaSDK({ ...CREDS, apiType: "portal", debugMode: false });
    const FILTERS = [
        { fieldName: "contentDefinitionTitle", operator: "Equals", values: ["Asset"] },
        { fieldName: "assetTypeDisplay", operator: "Equals", values: ["File"] }
    ];

    const NDJSON = fs.createWriteStream(path.join(META_PATH, "manifest.ndjson"));
    const RECORDS = [];
    let total = 0, cursor = 0, stop = false, done = 0;
    process.on("SIGINT", () => { if (stop) process.exit(1); stop = true; console.log("\nStopping after the current assets finish (Ctrl+C again to force)..."); });

    while (!stop && RECORDS.length < LIMIT)
    {
        const PAGE = await sdk.search(null, cursor, PAGE_SIZE, FILTERS, null, null, null, null, total > 0);
        if (!total) total = PAGE.totalItemCount ?? 0;
        const ITEMS = (Array.isArray(PAGE.items) ? PAGE.items : []).slice(0, LIMIT - RECORDS.length);
        if (!ITEMS.length) break;

        // Assets are exported right after each page is fetched so signed URLs are fresh.
        let next = 0;
        const WORKERS = Array.from({ length: Math.min(CONCURRENCY, ITEMS.length) }, async () =>
        {
            while (next < ITEMS.length && !stop)
            {
                const ITEM = ITEMS[next++];
                let rec;
                try { rec = await exportAsset(sdk, ITEM); }
                catch (error)
                {
                    rec = { id: ITEM.id, name: ITEM.title, status: "failed", reason: error.message, related: [], metadata: {} };
                    logError(ITEM.id, error.message);
                }
                RECORDS.push(rec);
                NDJSON.write(JSON.stringify(rec) + "\n");
                process.stdout.write(`\r${++done}/${Math.min(total, LIMIT)} assets  ${rec.status.padEnd(8)} ${String(rec.name ?? "").slice(0, 50).padEnd(50)}`);
            }
        });
        await Promise.all(WORKERS);

        if (!PAGE.nextPageOffset) break;
        cursor = PAGE.nextPageOffset;
    }

    await new Promise((r) => NDJSON.end(r));
    const COUNTS = writeManifests(RECORDS, CREDS.serviceApiUrl, total);
    console.log(`\n\nDone. ${RECORDS.length} of ${total} assets processed`, COUNTS);
    console.log(`Output: ${OUT_DIR}`);
    if (fs.existsSync(ERRORS_LOG)) console.log(`Some items had problems; see ${ERRORS_LOG}`);
}

main().catch((error) => { console.error("\nExport failed:", error.message); process.exit(1); });
