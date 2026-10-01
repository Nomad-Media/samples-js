## Library Export

Downloads every file asset in your Nomad library, with all of its metadata, to a folder on your computer. Your library files are kept in their own folder, exactly as they are in Nomad. Everything else (metadata, proxies, thumbnails, transcripts, logs) goes in a separate sibling folder.

This is a command line app. There is no web page.

## Prerequisites

- Windows, Mac or Linux.
- [Node.js](https://nodejs.org/en/download) 18 or later (npm is included).
- Your Nomad portal username, password and portal API URL.
- Enough free disk space for the whole library. Media libraries can be very large, so check the size before you start a full export.

## Nomad SDK NPM

To learn how to download and setup the nomad sdk npm, go to [Nomad SDK NPM](https://github.com/Nomad-Media/nomad-sdk/tree/main/nomad-sdk-npm).

## Setup

1. Open a terminal in the `library-export` folder (on Windows, PowerShell, then `cd` to the folder).
2. Copy `.env.example` to `.env` and fill in your username, password and portal API URL. If any value is missing, the app asks for it when it starts (the password is hidden). The `.env` file is read directly, so the Windows `USERNAME` environment variable is never used by mistake.
3. Install the dependencies (once).

```
npm install
```

## Run

Try a small test first (20 assets):

```
npm start -- --limit 20 --out ./export-test
```

If that looks right, run the full export:

```
npm start
```

A large library can take a long time. Press Ctrl+C once to stop cleanly; the manifests are still written. If the export stops for any reason, run it again and it resumes: files that already exist with the right size are not downloaded again.

When you are finished, delete the `.env` file. It holds your password.

## Options

| Option | Description |
| ------ | ----------- |
| `--out <dir>` | Output folder. Default `./export`. |
| `--concurrency <n>` | Parallel assets. Default 4. |
| `--limit <n>` | Stop after n assets. |
| `--no-related` | Export only the primary files and the metadata. |
| `--no-proxies` | Skip the proxy video and proxy audio files. |
| `--no-screenshots` | Skip the preview and thumbnail images. |
| `--include-archived` | Also try archived (Glacier / Deep Archive) assets. They are skipped by default. |

## What it does

1. Logs in with the portal API and pages through every asset whose content definition is `Asset` and whose asset type is `File` (`search`).
2. For each asset, gets the full detail (`getAssetDetails`): tags, collections, parents, security groups, custom attributes and the related files.
3. Downloads the primary file and these related files only: proxy video, proxy audio, preview image, thumbnail image and transcripts (`.vtt` or `.srt` only; other transcript formats such as `.txt` and `.json` are ignored). Each download is checked against the server's size and a SHA-256 is computed.
4. Writes one record per asset to the manifest.

All other related files (media info, EXIF, waveform, processor jobs, extracted document text, original source video, clips, asset manifests) are not exported, and HLS playlists (`.m3u8`) are not downloaded because they are not files. The asset status is ignored: any asset that has a file is exported. Assets with no downloadable file, or an archived storage class, are listed in the manifest as `skipped` with the reason.

Your credentials are sent only to your own portal API. They are never written to the output or the logs.

## Output

```
export/
  library/                       your library, untouched: primary files only
    Content/Marketing/
      launch.mp4
  metadata/                      everything else
    manifest.json                all metadata, one record per asset
    manifest.ndjson              the same records, one per line (for streaming tools)
    manifest.csv                 flat summary for Excel
    errors.log                   download problems (only if something failed)
    related/
      Content/Marketing/launch.mp4/    one folder per asset, same path as in library/
        proxy-video.mp4
        proxy-audio.en-US.mp3          language added when the audio has one
        preview-image.jpg
        thumbnail-image.jpg
        transcript.en-US.vtt           language added when the transcript has one
```

`library/` contains only the primary files, in the same folder structure as the library. Nothing is added to it.

Related files are named by what they are, never by the server's file name. If an asset has more than one of the same kind, the extras are numbered (`preview-image-2.jpg`). Characters Windows cannot use in the primary file names are replaced with `_`, and name clashes get a short id suffix. The original name and path are always kept in the manifest.

### manifest.json

All paths are relative to the export folder, so the export can be moved anywhere.

```json
{
  "exportedAt": "...", "source": "<portal api url>",
  "totalInLibrary": 8454, "assetCount": 8454,
  "statusCounts": { "ok": 0, "partial": 0, "failed": 0, "skipped": 0 },
  "assets": [{
    "id": "...", "name": "launch.mp4", "type": "Video", "contentType": "video/mp4",
    "bucket": "...", "libraryPath": "Content/Marketing/launch.mp4",
    "localPath": "library/Content/Marketing/launch.mp4",
    "sizeBytes": 0, "sha256": "...",
    "status": "ok", "reason": null,
    "metadata": { "search": { }, "detail": { "tags": [], "collections": [], "parents": [] } },
    "related": [{
      "id": "...", "kind": "proxy-audio", "type": "PreviewAudio", "title": "Audio Proxy (English)",
      "language": "en-US", "libraryPath": "...",
      "localPath": "metadata/related/Content/Marketing/launch.mp4/proxy-audio.en-US.mp3",
      "sizeBytes": 0, "sha256": "...", "status": "ok", "reason": null
    }]
  }]
}
```

`kind` is one of `proxy-video`, `proxy-audio`, `preview-image`, `thumbnail-image` or `transcript`. `status` is `ok`, `partial` (some related files failed), `failed` or `skipped`. Signed download URLs are removed from the manifest because they expire.

> 📘 Note
>
> For more information on the API calls used go to [Search](https://developer.nomad-cms.com/docs/search) and [Get Asset Details](https://developer.nomad-cms.com/docs/get-asset-details).
