import NomadMediaSDK from "@nomad-media/full";
import config from "../config.js";
const nomadSDK = new NomadMediaSDK(config);

const archiveAssetForm = document.getElementById("archiveAssetForm");
const autoClipAssetForm = document.getElementById("autoClipAssetForm");
const autoClipAssetTagsSelect = document.getElementById("autoClipAssetTagsSelect");
const autoClipAssetCollectionsSelect = document.getElementById("autoClipAssetCollectionsSelect");
const autoClipAssetRelatedContentsContentDefinitionsSelect = document.getElementById("autoClipAssetRelatedContentsContentDefinitionsSelect");
const autoClipAssetRelatedContentsSelect = document.getElementById("autoClipAssetRelatedContentsSelect");
const buildMediaForm = document.getElementById("buildMediaForm");
const buildMediaSourcesDiv = document.getElementById("buildMediaSourcesDiv");
const buildMediaAddSourceButton = document.getElementById("buildMediaAddSourceButton");
const buildMediaTagsSelect = document.getElementById("buildMediaTagsSelect");
const buildMediaCollectionsSelect = document.getElementById("buildMediaCollectionsSelect");
const buildMediaRelatedContentsContentDefinitionsSelect = document.getElementById("buildMediaRelatedContentsContentDefinitionsSelect");
const buildMediaRelatedContentsSelect = document.getElementById("buildMediaRelatedContentsSelect");
const clipAssetForm = document.getElementById("clipAssetForm");
const clipAssetTagsSelect = document.getElementById("clipAssetTagsSelect");
const clipAssetCollectionsSelect = document.getElementById("clipAssetCollectionsSelect");
const clipAssetRelatedContentsContentDefinitionsSelect = document.getElementById("clipAssetRelatedContentsContentDefinitionsSelect");
const clipAssetRelatedContentsSelect = document.getElementById("clipAssetRelatedContentsSelect");
const copyAssetForm = document.getElementById("copyAssetForm");
const createAnnotationForm = document.getElementById("createAnnotationForm");
const createAssetAdBreakForm = document.getElementById("createAssetAdBreakForm");
const createAssetAdBreakTagsSelect = document.getElementById("createAssetAdBreakTagsSelect");
const createAssetAdBreakLabelsSelect = document.getElementById("createAssetAdBreakLabelsSelect");
const createFolderAssetForm = document.getElementById("createFolderAssetForm");
const createPlaceholderAssetForm = document.getElementById("createPlaceholderAssetForm");
const createScreenshotAtTimecodeForm = document.getElementById("createScreenshotAtTimecodeForm");
const deleteAnnotationForm = document.getElementById("deleteAnnotationForm");
const deleteAssetForm = document.getElementById("deleteAssetForm");
const deleteAssetAdBreakForm = document.getElementById("deleteAssetAdBreakForm");
const downloadArchiveAssetForm = document.getElementById("downloadArchiveAssetForm");
const duplicateAssetForm = document.getElementById("duplicateAssetForm");
const getAnnotationsForm = document.getElementById("getAnnotationsForm");
const getAssetForm = document.getElementById("getAssetForm");
const getAssetAdBreaksForm = document.getElementById("getAssetAdBreaksForm");
const getAssetChildNodesForm = document.getElementById("getAssetChildNodesForm");
const getAssetDetailsForm = document.getElementById("getAssetDetailsForm");
const getAssetManifestWithCookiesForm = document.getElementById("getAssetManifestWithCookiesForm");
const getAssetMetadataSummaryForm = document.getElementById("getAssetMetadataSummaryForm");
const getAssetParentFoldersForm = document.getElementById("getAssetParentFoldersForm");
const getAssetScreenshotDetailsForm = document.getElementById("getAssetScreenshotDetailsForm");
const getAssetSegmentDetailsForm = document.getElementById("getAssetSegmentDetailsForm");
const getUserUploadPartsForm = document.getElementById("getUserUploadPartsForm");
const getUserUploadsForm = document.getElementById("getUserUploadsForm");
const importAnnotationsForm = document.getElementById("importAnnotationsForm");
const importAnnotationsDiv = document.getElementById("importAnnotationsDiv");
const importAnnotationsAddAnnotationButton = document.getElementById("importAnnotationsAddAnnotationButton");
const indexAssetForm = document.getElementById("indexAssetForm");
const localRestoreAssetForm = document.getElementById("localRestoreAssetForm");
const moveAssetForm = document.getElementById("moveAssetForm");
const recordsAssetTrackingBeaconForm = document.getElementById("recordsAssetTrackingBeaconForm");
const recordsAssetTrackingBeaconLiveChannelSelect = document.getElementById("recordsAssetTrackingBeaconLiveChannelSelect");
const registerAssetForm = document.getElementById("registerAssetForm");
const registerAssetTagsSelect = document.getElementById("registerAssetTagsSelect");
const registerAssetCollectionsSelect = document.getElementById("registerAssetCollectionsSelect");
const registerAssetRelatedContentsContentDefinitionsSelect = document.getElementById("registerAssetRelatedContentsContentDefinitionsSelect");
const registerAssetRelatedContentsSelect = document.getElementById("registerAssetRelatedContentsSelect");
const registerAssetCustomAttributesDiv = document.getElementById("registerAssetCustomAttributesDiv");
const registerAssetAddCustomAttributeButton = document.getElementById("registerAssetAddCustomAttributeButton");
const reprocessAssetForm = document.getElementById("reprocessAssetForm");
const restoreAssetForm = document.getElementById("restoreAssetForm");
const shareAssetForm = document.getElementById("shareAssetForm");
const startWorkflowForm = document.getElementById("startWorkflowForm");
const startWorkflowActionArgumentsDiv = document.getElementById("startWorkflowActionArgumentsDiv");
const startWorkflowAddActionArgumentButton = document.getElementById("startWorkflowAddActionArgumentButton");
const transcribeAssetForm = document.getElementById("transcribeAssetForm");
const transcribeAssetDiv = document.getElementById("transcribeAssetDiv");
const transcribeAssetAddTranscriptButton = document.getElementById("transcribeAssetAddTranscriptButton");
const updateAnnotationForm = document.getElementById("updateAnnotationForm");
const updateAssetForm = document.getElementById("updateAssetForm");
const updateAssetCustomPropertiesDiv = document.getElementById("updateAssetCustomPropertiesDiv");
const updateAssetAddCustomPropertyButton = document.getElementById("updateAssetAddCustomPropertyButton");
const updateAssetAdBreakForm = document.getElementById("updateAssetAdBreakForm");
const updateAssetAdBreakTagsSelect = document.getElementById("updateAssetAdBreakTagsSelect");
const updateAssetAdBreakLabelsSelect = document.getElementById("updateAssetAdBreakLabelsSelect");
const updateAssetLanguageForm = document.getElementById("updateAssetLanguageForm");
const updateAssetLanguageSelect = document.getElementById("updateAssetLanguageSelect");
const updateAssetSecurityForm = document.getElementById("updateAssetSecurityForm");

const updateAssetSecuritySecurityGroupsSelect = document.getElementById("updateAssetSecuritySecurityGroupsSelect");
const updateAssetSecuritySecurityUsersSelect = document.getElementById("updateAssetSecuritySecurityUsersSelect");

let collectionContentDefinitionId = null;
let labelContentDefinitionId = null;
let languageContentDefinitionId = null;
let securityGroupContentDefinitionId = null;
let tagContentDefinitionId = null;
let userContentDefinitionId = null;

async function initializeData()
{
    await getContentDefinitions();
    
    await Promise.all([
        getCollectionList(),
        getLabelList(),
        getLanguageList(),
        getLiveChannels(),
        getSecurityGroupList(),
        getTagList(),
        getUserList()
    ]);
}

// Call this instead
initializeData();

async function getContentDefinitions()
{
    const contentDefinitions = await nomadSDK.getContentDefinitions();
    const contentDefinitionItems = contentDefinitions.items;

    if (contentDefinitionItems)
    {
        collectionContentDefinitionId = contentDefinitionItems.find(cd => cd.properties.title === "Collection").contentDefinitionId;
        labelContentDefinitionId = contentDefinitionItems.find(cd => cd.properties.title === "Label").contentDefinitionId;
        languageContentDefinitionId = contentDefinitionItems.find(cd => cd.properties.title === "Language").contentDefinitionId;
        tagContentDefinitionId = contentDefinitionItems.find(cd => cd.properties.title === "Tag").contentDefinitionId;
        securityGroupContentDefinitionId = contentDefinitionItems.find(cd => cd.properties.title === "Security Group").contentDefinitionId;
        userContentDefinitionId = contentDefinitionItems.find(cd => cd.properties.title === "User").contentDefinitionId;

        for (let contentDefinition of contentDefinitionItems)
        {
            const option = document.createElement("option");
            option.value = contentDefinition.contentDefinitionId;
            option.textContent = contentDefinition.properties.title;
            autoClipAssetRelatedContentsContentDefinitionsSelect.appendChild(option);
            buildMediaRelatedContentsContentDefinitionsSelect.appendChild(option.cloneNode(true));
            clipAssetRelatedContentsContentDefinitionsSelect.appendChild(option.cloneNode(true));
            registerAssetRelatedContentsContentDefinitionsSelect.appendChild(option.cloneNode(true));
        }

        $(autoClipAssetRelatedContentsContentDefinitionsSelect).select2();
        $(buildMediaRelatedContentsContentDefinitionsSelect).select2();
        $(clipAssetRelatedContentsContentDefinitionsSelect).select2();
        $(registerAssetRelatedContentsContentDefinitionsSelect).select2();
    }
}

async function getCollectionList()
{
    const collectionList = await getGroups(collectionContentDefinitionId);

    if (collectionList)
    {
        for (let collectionIdx = 0; collectionIdx < collectionList.length; ++collectionIdx)
        {
            let option = document.createElement("option");
            option.value = collectionList[collectionIdx].id;
            option.text = collectionList[collectionIdx].title;
            autoClipAssetCollectionsSelect.appendChild(option);
            buildMediaCollectionsSelect.appendChild(option.cloneNode(true));
            clipAssetCollectionsSelect.appendChild(option.cloneNode(true));
            registerAssetCollectionsSelect.appendChild(option.cloneNode(true));
        }

        $(autoClipAssetCollectionsSelect).select2();
        $(buildMediaCollectionsSelect).select2();
        $(clipAssetCollectionsSelect).select2();
        $(registerAssetCollectionsSelect).select2();
    }
}

async function getLabelList()
{
    const labelList = await getGroups(labelContentDefinitionId);

    if (labelList)
    {
        for (let labelIdx = 0; labelIdx < labelList.length; ++labelIdx)
        {
            let option = document.createElement("option");
            option.value = labelList[labelIdx].id;
            option.text = labelList[labelIdx].title;
            createAssetAdBreakLabelsSelect.appendChild(option);
            updateAssetAdBreakLabelsSelect.appendChild(option.cloneNode(true));
        }

        $(createAssetAdBreakLabelsSelect).select2();
        $(updateAssetAdBreakLabelsSelect).select2();
    }
}

async function getLanguageList()
{
    const languageList = await getGroups(languageContentDefinitionId);

    if (languageList)
    {
        for (let languageIdx = 0; languageIdx < languageList.length; ++languageIdx)
        {
            let option = document.createElement("option");
            option.value = languageList[languageIdx].id;
            option.text = languageList[languageIdx].title;
            updateAssetLanguageSelect.appendChild(option);
        }

        $(updateAssetLanguageSelect).select2();
    }
}

async function getLiveChannels()
{
    const liveChannels = await nomadSDK.getLiveChannels();

    if (liveChannels)
    {
        for (let liveChannel of liveChannels)
        {
            const option = document.createElement("option");
            option.value = liveChannel.id;
            option.textContent = liveChannel.name;
            recordsAssetTrackingBeaconLiveChannelSelect.appendChild(option);
        }

        $(recordsAssetTrackingBeaconLiveChannelSelect).select2();
    }
}

async function getSecurityGroupList()
{
    const securityGroupList = await getGroups(securityGroupContentDefinitionId);
    
    if (securityGroupList)
    {
        for (let securityGroupIdx = 0; securityGroupIdx < securityGroupList.length; ++securityGroupIdx)
        {
            let option = document.createElement("option");
            option.value = securityGroupList[securityGroupIdx].id;
            option.text = securityGroupList[securityGroupIdx].title;
            updateAssetSecuritySecurityGroupsSelect.appendChild(option);
        }
        $(updateAssetSecuritySecurityGroupsSelect).select2();
    }   
}

async function getTagList()
{
    const tagList = await getGroups(tagContentDefinitionId);

    if (tagList)
    {
        for (let tagIdx = 0; tagIdx < tagList.length; ++tagIdx)
        {
            let option = document.createElement("option");
            option.value = tagList[tagIdx].id;
            option.text = tagList[tagIdx].title;
            autoClipAssetTagsSelect.appendChild(option);
            buildMediaTagsSelect.appendChild(option.cloneNode(true));
            clipAssetTagsSelect.appendChild(option.cloneNode(true));
            createAssetAdBreakTagsSelect.appendChild(option.cloneNode(true));
            registerAssetTagsSelect.appendChild(option.cloneNode(true));
            updateAssetAdBreakTagsSelect.appendChild(option.cloneNode(true));
        }

        $(autoClipAssetTagsSelect).select2();
        $(buildMediaTagsSelect).select2();
        $(clipAssetTagsSelect).select2();
        $(createAssetAdBreakTagsSelect).select2();
        $(registerAssetTagsSelect).select2();
        $(updateAssetAdBreakTagsSelect).select2();
    }
}

async function getUserList()
{
    const userList = await getGroups(userContentDefinitionId);
    
    if (userList)
    {
        for (let userIdx = 0; userIdx < userList.length; ++userIdx)
        {
            let option = document.createElement("option");
            option.value = userList[userIdx].id;
            option.text = userList[userIdx].title;
            updateAssetSecuritySecurityUsersSelect.appendChild(option);
        }
        $(updateAssetSecuritySecurityUsersSelect).select2();
    }
}

async function populateRelatedContentSelect(contentDefinitionId, relatedContentsSelect)
{
    let relatedContentList;
    console.log("config.apiType", config.apiType);
    if (config.apiType !== "portal")
    {
        relatedContentList = await getGroups(contentDefinitionId);
    }

    relatedContentsSelect.innerHTML = "";

    for (let relatedContentIdx = 0; relatedContentIdx < relatedContentList.length; ++relatedContentIdx)
    {
        let option = document.createElement("option");
        option.value = relatedContentList[relatedContentIdx].id;
        option.text = relatedContentList[relatedContentIdx].title;
        relatedContentsSelect.appendChild(option);
    }

    $(relatedContentsSelect).select2();
}

$("#autoClipAssetRelatedContentsContentDefinitionsSelect").on("select2:select", async function(event)
{
    await populateRelatedContentSelect(event.params.data.id, autoClipAssetRelatedContentsSelect);
});

$("#buildMediaRelatedContentsContentDefinitionsSelect").on("select2:select", async function(event)
{
    await populateRelatedContentSelect(event.params.data.id, buildMediaRelatedContentsSelect);
});

$("#clipAssetRelatedContentsContentDefinitionsSelect").on("select2:select", async function(event)
{
    await populateRelatedContentSelect(event.params.data.id, clipAssetRelatedContentsSelect);
});

$("#registerAssetRelatedContentsContentDefinitionsSelect").on("select2:select", async function(event)
{
    await populateRelatedContentSelect(event.params.data.id, registerAssetRelatedContentsSelect);
});

archiveAssetForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();

    const formData = getElements(archiveAssetForm);

    await nomadSDK.archiveAsset(formData.assetId);
});

autoClipAssetForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(autoClipAssetForm);

    let collections = null;
    if (formData.autoClipAssetCollectionsSelect)
    {
        const parsed = JSON.parse(formData.autoClipAssetCollectionsSelect);
        collections = Array.isArray(parsed) ? parsed : [parsed];
    }

    let relatedContents = null;
    if (formData.autoClipAssetRelatedContentsSelect)
    {
        const parsed = JSON.parse(formData.autoClipAssetRelatedContentsSelect);
        relatedContents = Array.isArray(parsed) ? parsed : [parsed];
        if (formData.autoClipAssetRelatedContentsContentDefinitionsSelect)
        {
            relatedContents.forEach(item =>
            {
                item["type"] = formData.autoClipAssetRelatedContentsContentDefinitionsSelect;
            });
        }
    }

    let tags = null;
    if (formData.autoClipAssetTagsSelect)
    {
        const parsed = JSON.parse(formData.autoClipAssetTagsSelect);
        tags = Array.isArray(parsed) ? parsed : [parsed];
    }

    const clipOptions = {
        title: formData.title,
        outputFolderId: formData.outputFolderId,
        tags: tags,
        collections: collections,
        relatedContent: relatedContents,
        internalMasterManifestUrl: formData.internalMasterManifestUrl,
        similarityThresholdOverride: formData.similarityThresholdOverride ? Number(formData.similarityThresholdOverride) : null,
        fullScan: formData.fullScan ? formData.fullScan === "True" : null,
        submitClipJob: formData.submitClipJob ? formData.submitClipJob === "True" : null
    };

    await nomadSDK.autoClipAsset(
        formData.assetId,
        formData.background ? formData.background === "True" : null,
        clipOptions
    );
});

buildMediaAddSourceButton.addEventListener('click', function()
{
    createAddButtonElements(["Source Asset Id", "Start Time Code", "End Time Code"], 
        ["sourceAssetId", "startTimeCode", "endTimeCode"], buildMediaSourcesDiv);
});

buildMediaForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(buildMediaForm);

    let collections = null;
    if (formData.buildMediaCollectionsSelect)
    {
        const parsed = JSON.parse(formData.buildMediaCollectionsSelect);
        collections = Array.isArray(parsed) ? parsed : [parsed];
    }

    let relatedContents = null;
    if (formData.buildMediaRelatedContentsSelect)
    {
        const parsed = JSON.parse(formData.buildMediaRelatedContentsSelect);
        relatedContents = Array.isArray(parsed) ? parsed : [parsed];
        if (formData.buildMediaRelatedContentsContentDefinitionsSelect)
        {
            relatedContents.forEach(item =>
            {
                item["type"] = formData.buildMediaRelatedContentsContentDefinitionsSelect;
            });
        }
    }

    let tags = null;
    if (formData.buildMediaTagsSelect)
    {
        const parsed = JSON.parse(formData.buildMediaTagsSelect);
        tags = Array.isArray(parsed) ? parsed : [parsed];
    }

    const sourceAssetIds = formData.sourceAssetId ? [].concat(formData.sourceAssetId) : [];
    const startTimeCodes = formData.startTimeCode ? [].concat(formData.startTimeCode) : [];
    const endTimeCodes = formData.endTimeCode ? [].concat(formData.endTimeCode) : [];
    const sources = sourceAssetIds.map((sourceAssetId, i) => ({
        sourceAssetId: sourceAssetId,
        startTimeCode: startTimeCodes[i],
        endTimeCode: endTimeCodes[i]
    }));

    const audioTracks = formData.audioTracks ? formData.audioTracks.split(",").map(id => ({ id: id.trim() })) : null;

    await nomadSDK.buildMedia(
        sources,
        formData.title,
        tags,
        collections,
        relatedContents,
        formData.destinationFolderId,
        formData.videoBitrate ? Number(formData.videoBitrate) : null,
        audioTracks
    );
});

clipAssetForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(clipAssetForm);

    let collections = null;
    if (formData.clipAssetCollectionsSelect)
    {
        const parsed = JSON.parse(formData.clipAssetCollectionsSelect);
        collections = Array.isArray(parsed) ? parsed : [parsed];
    }

    let relatedContents = null;
    if (formData.clipAssetRelatedContentsSelect)
    {
        const parsed = JSON.parse(formData.clipAssetRelatedContentsSelect);
        relatedContents = Array.isArray(parsed) ? parsed : [parsed];
        if (formData.clipAssetRelatedContentsContentDefinitionsSelect)
        {
            relatedContents.forEach(item =>
            {
                item["type"] = formData.clipAssetRelatedContentsContentDefinitionsSelect;
            });
        }
    }

    let tags = null;
    if (formData.clipAssetTagsSelect)
    {
        const parsed = JSON.parse(formData.clipAssetTagsSelect);
        tags = Array.isArray(parsed) ? parsed : [parsed];
    }

    const audioTracks = formData.audioTracks ? formData.audioTracks.split(",").map(id => ({ id: id.trim() })) : null;

    await nomadSDK.clipAsset(
        formData.assetId,
        formData.startTimeCode,
        formData.endTimeCode,
        formData.title,
        formData.outputFolderId,
        tags,
        collections,
        relatedContents,
        formData.videoBitrate ? Number(formData.videoBitrate) : null,
        audioTracks,
        formData.useHlsSegmentBasedClipping ? formData.useHlsSegmentBasedClipping === "True" : null
    );
});

copyAssetForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(copyAssetForm);

    let batchAction = null;
    if (formData.batchActionId)
    {
        batchAction = {
            id: formData.batchActionId,
            description: formData.batchActionName
        };
    }

    const assetIds = formData.assetIds.split(",");

    await nomadSDK.copyAsset(
        assetIds,
        formData.destinationFolderId,
        batchAction,
        formData.contentDefinitionId,
        formData.schemaName,
        formData.resolverExcempt === "True"
    );
});

createAnnotationForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(createAnnotationForm);

    await nomadSDK.createAnnotation(
        formData.assetId,
        formData.startTimeCode,
        formData.endTimeCode,
        formData.title,
        formData.summary,
        formData.description,
        formData.contentId,
        formData.imageUrl
    );
});

createAssetAdBreakForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(createAssetAdBreakForm);

    let tags = null;
    if (formData.createAssetAdBreakTagsSelect)
    {
        const parsed = JSON.parse(formData.createAssetAdBreakTagsSelect);
        tags = Array.isArray(parsed) ? parsed : [parsed];
    }

    let labels = null;
    if (formData.createAssetAdBreakLabelsSelect)
    {
        const parsed = JSON.parse(formData.createAssetAdBreakLabelsSelect);
        labels = Array.isArray(parsed) ? parsed : [parsed];
    }

    await nomadSDK.createAssetAdBreak(
        formData.assetId,
        formData.timeCode,
        tags,
        labels
    );
});

createFolderAssetForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(createFolderAssetForm);

    await nomadSDK.createFolderAsset(
        formData.parentId,
        formData.displayName
    );
});

createPlaceholderAssetForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(createPlaceholderAssetForm);

    await nomadSDK.createPlaceholderAsset(
        formData.parentId,
        formData.assetName
    );
});

createScreenshotAtTimecodeForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(createScreenshotAtTimecodeForm);

    await nomadSDK.createScreenshotAtTimecode(
        formData.assetId,
        formData.timeCode
    );
});

deleteAnnotationForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(deleteAnnotationForm);
    await nomadSDK.deleteAnnotation(formData.assetId, formData.annotationId);
});

deleteAssetForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(deleteAssetForm);
    await nomadSDK.deleteAsset(formData.assetId);
});

deleteAssetAdBreakForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(deleteAssetAdBreakForm);
    await nomadSDK.deleteAssetAdBreak(formData.assetId, formData.adBreakId);
});

downloadArchiveAssetForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(downloadArchiveAssetForm);
    const assetIds = formData.assetId.split(",");
    await nomadSDK.downloadArchiveAsset(assetIds, formData.fileName, formData.downloadProxy === "True");
});

duplicateAssetForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();
    const formData = getElements(duplicateAssetForm);
    await nomadSDK.duplicateAsset(formData.assetId);
});

getAnnotationsForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(getAnnotationsForm);
    await nomadSDK.getAnnotations(formData.assetId);
});

getAssetForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(getAssetForm);
    await nomadSDK.getAsset(formData.assetId);
});

getAssetAdBreaksForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(getAssetAdBreaksForm);
    await nomadSDK.getAssetAdBreaks(formData.assetId);
});

getAssetChildNodesForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(getAssetChildNodesForm);
    await nomadSDK.getAssetChildNodes(
        formData.assetId,
        formData.folderId,
        formData.sortColumn,
        formData.isDesc === "True",
        formData.pageIndex,
        formData.pageSize
    );
});

getAssetDetailsForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(getAssetDetailsForm);
    await nomadSDK.getAssetDetails(formData.assetId);
});

getAssetManifestWithCookiesForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(getAssetManifestWithCookiesForm);
    await nomadSDK.getAssetManifestWithCookies(formData.assetId, formData.cookieId);
});

getAssetMetadataSummaryForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(getAssetMetadataSummaryForm);
    await nomadSDK.getAssetMetadataSummary(formData.assetId);
});

getAssetParentFoldersForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(getAssetParentFoldersForm);
    await nomadSDK.getAssetParentFolders(formData.assetId, formData.pageSize);
});

getAssetScreenshotDetailsForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(getAssetScreenshotDetailsForm);
    await nomadSDK.getAssetScreenshotDetails(formData.assetId, formData.segmentId, formData.screenshotId);
});

getAssetSegmentDetailsForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(getAssetSegmentDetailsForm);
    await nomadSDK.getAssetSegmentDetails(formData.assetId, formData.segmentId);
});

getUserUploadPartsForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(getUserUploadPartsForm);
    await nomadSDK.getUserUploadParts(formData.uploadId);
});

getUserUploadsForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(getUserUploadsForm);
    await nomadSDK.getUserUploads(formData.includeCompletedUploads === "True");
});

importAnnotationsAddAnnotationButton.addEventListener('click', function()
{
    createAddButtonElements(["Start Time Code", "End Time Code"], 
        ["startTimeCode", "endTimeCode"], importAnnotationsDiv);
});

importAnnotationsForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(importAnnotationsForm);
    const startTimeCodes = Array.isArray(formData.startTimeCode) ? formData.startTimeCode : [formData.startTimeCode];
    const endTimeCodes = Array.isArray(formData.endTimeCode) ? formData.endTimeCode : [formData.endTimeCode];
    const annotations = [];
    for (let i = 0; i < startTimeCodes.length; ++i) 
    {   
        annotations.push({
            startTimeCode: startTimeCodes[i],
            endTimeCode: endTimeCodes[i]
        });
    }
    await nomadSDK.importAnnotations(formData.assetId, annotations);
});

indexAssetForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(indexAssetForm);
    await nomadSDK.indexAsset(formData.assetId);
});

localRestoreAssetForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(localRestoreAssetForm);
    const sourceAssetIds = formData.sourceAssetIds ? formData.sourceAssetIds.split(",") : null;
    await nomadSDK.localRestoreAsset(formData.assetId, formData.profile, sourceAssetIds);
});

moveAssetForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(moveAssetForm);

    let batchAction = null;
    if (formData.batchActionId) 
    {
        batchAction = {
            id: formData.batchActionId,
            description: formData.batchActionName
        };
    }

    await nomadSDK.moveAsset(
        formData.assetId,
        formData.destinationFolderId,
        formData.name,
        batchAction,
        formData.contentDefinitionId,
        formData.schemaName,
        formData.resolverExcempt === "True"
    );
});

recordsAssetTrackingBeaconForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(recordsAssetTrackingBeaconForm);
    let liveChannel = null;
    if (formData.recordsAssetTrackingBeaconLiveChannelSelect)
    {
        liveChannel = JSON.parse(formData.recordsAssetTrackingBeaconLiveChannelSelect);
    }
    await nomadSDK.recordsAssetTrackingBeacon(
        formData.assetId,
        formData.trackingEvent,
        liveChannel ? liveChannel.id : null,
        formData.contentId,
        formData.second ? Number(formData.second) : null,
        formData.profileId
    );
});

registerAssetAddCustomAttributeButton.addEventListener('click', function()
{
    createAddButtonElements(["Attribute Key", "Attribute Value"],
        ["attributeKey", "attributeValue"], registerAssetCustomAttributesDiv);
});

registerAssetForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(registerAssetForm);

    let collectionIds = null;
    if (formData.registerAssetCollectionsSelect) 
    {
        const parsed = JSON.parse(formData.registerAssetCollectionsSelect);
        collectionIds = (Array.isArray(parsed) ? parsed : [parsed]).map(item => item.id);
    }

    let relatedContentIds = null;
    if (formData.registerAssetRelatedContentsSelect) 
    {
        const parsed = JSON.parse(formData.registerAssetRelatedContentsSelect);
        relatedContentIds = (Array.isArray(parsed) ? parsed : [parsed]).map(item => item.id);
    }

    let tagIds = null;
    if (formData.registerAssetTagsSelect) 
    {
        const parsed = JSON.parse(formData.registerAssetTagsSelect);
        tagIds = (Array.isArray(parsed) ? parsed : [parsed]).map(item => item.id);
    }

    let customAttributes = null;
    if (formData.attributeKey)
    {
        customAttributes = {};
        const attributeKeys = Array.isArray(formData.attributeKey) ? formData.attributeKey : [formData.attributeKey];
        const attributeValues = Array.isArray(formData.attributeValue) ? formData.attributeValue : [formData.attributeValue];
        for (let i = 0; i < attributeKeys.length; ++i) {
            customAttributes[attributeKeys[i]] = attributeValues[i];
        }
    }

    await nomadSDK.registerAsset(
        formData.assetId,
        formData.parentId,
        formData.displayObjectKey,
        formData.bucketName,
        formData.objectKey,
        formData.eTag,
        tagIds,
        collectionIds,
        relatedContentIds,
        formData.sequencer,
        formData.assetStatus,
        formData.storageClass,
        formData.assetType,
        formData.contentLength ? Number(formData.contentLength) : null,
        formData.storageEventName,
        formData.createdDate,
        formData.storageSourceIpAddress,
        formData.startMediaProcessor === "True",
        formData.deleteMissingAsset === "True",
        customAttributes
    );
});

reprocessAssetForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(reprocessAssetForm);
    const targetIds = formData.targetIds.split(",");
    await nomadSDK.reprocessAsset(targetIds);
});

restoreAssetForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(restoreAssetForm);
    await nomadSDK.restoreAsset(formData.assetId);
});

shareAssetForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(shareAssetForm);

    const nomadUsers = formData.nomadUsers ? formData.nomadUsers.split(",").map(id => ({ id })) : [];
    const externalUsers = formData.externalUsers ? formData.externalUsers.split(",").map(id => ({ id })) : [];

    await nomadSDK.shareAsset(
        formData.assetId,
        nomadUsers,
        externalUsers,
        formData.shareDurationInHours ? Number(formData.shareDurationInHours) : null
    );
});

startWorkflowAddActionArgumentButton.addEventListener('click', function()
{
    createAddButtonElements(["Argument Key", "Argument Value"], 
        ["argumentKey", "argumentValue"], startWorkflowActionArgumentsDiv);
});

startWorkflowForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(startWorkflowForm);

    const actionArguments = {};
    if (formData.argumentKey) {
        const argumentKeys = Array.isArray(formData.argumentKey) ? formData.argumentKey : [formData.argumentKey];
        const argumentValues = Array.isArray(formData.argumentValue) ? formData.argumentValue : [formData.argumentValue];
        for (let i = 0; i < argumentKeys.length; ++i) {
            actionArguments[argumentKeys[i]] = argumentValues[i];
        }
    }

    const targetIds = formData.targetIds.split(",");
    await nomadSDK.startWorkflow(actionArguments, targetIds);
});

transcribeAssetAddTranscriptButton.addEventListener('click', function()
{
    createAddButtonElements(["Start Time Code", "Content"], 
        ["startTimeCode", "content"], transcribeAssetDiv, ["time", "text"]);
});

transcribeAssetForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(transcribeAssetForm);

    const startTimeCodes = Array.isArray(formData.startTimeCode) ? formData.startTimeCode : [formData.startTimeCode];
    const contents = Array.isArray(formData.content) ? formData.content : [formData.content];
    const transcript = [];
    for (let i = 0; i < startTimeCodes.length; ++i) {
        transcript.push({
            startTimeCode: startTimeCodes[i],
            content: contents[i]
        });
    }

    await nomadSDK.transcribeAsset(
        formData.assetId,
        formData.transcriptionId,
        transcript
    );
});

updateAssetAddCustomPropertyButton.addEventListener('click', function()
{
    createAddButtonElements(["Property Key", "Property Value"],
        ["propertyKey", "propertyValue"], updateAssetCustomPropertiesDiv);
});

updateAnnotationForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(updateAnnotationForm);

    await nomadSDK.updateAnnotation(
        formData.assetId,
        formData.annotationId,
        formData.startTimeCode,
        formData.endTimeCode,
        formData.title,
        formData.summary,
        formData.description,
        formData.contentId,
        formData.imageUrl
    );
});

updateAssetForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(updateAssetForm);

    const properties = {};
    if (formData.propertyKey) 
    {
        const propertyKeys = Array.isArray(formData.propertyKey) ? formData.propertyKey : [formData.propertyKey];
        const propertyValues = Array.isArray(formData.propertyValue) ? formData.propertyValue : [formData.propertyValue];
        for (let i = 0; i < propertyKeys.length; ++i) {
            properties[propertyKeys[i]] = propertyValues[i];
        }
    }

    await nomadSDK.updateAsset(
        formData.assetId,
        formData.displayName,
        formData.displayDate,
        formData.availableStartDate,
        formData.availableEndDate,
        properties,
        formData.availableStartDateSpecified ? formData.availableStartDateSpecified === "True" : null,
        formData.availableEndDateSpecified ? formData.availableEndDateSpecified === "True" : null
    );
});

updateAssetAdBreakForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(updateAssetAdBreakForm);

    let tags = null;
    if (formData.updateAssetAdBreakTagsSelect) 
    {
        const parsed = JSON.parse(formData.updateAssetAdBreakTagsSelect);
        tags = Array.isArray(parsed) ? parsed : [parsed];
    }

    let labels = null;
    if (formData.updateAssetAdBreakLabelsSelect) 
    {
        const parsed = JSON.parse(formData.updateAssetAdBreakLabelsSelect);
        labels = Array.isArray(parsed) ? parsed : [parsed];
    }

    await nomadSDK.updateAssetAdBreak(
        formData.assetId,
        formData.adBreakId,
        formData.timeCode,
        tags,
        labels
    );
});

updateAssetLanguageForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(updateAssetLanguageForm);

    const language = JSON.parse(formData.updateAssetLanguageSelect);
    await nomadSDK.updateAssetLanguage(
        formData.assetId,
        language.id
    );
});

updateAssetSecurityForm.addEventListener("submit", async (event) => 
{
    event.preventDefault();
    const formData = getElements(updateAssetSecurityForm);
    console.log("formData", formData);

    let securityGroups = null;
    if (formData.updateAssetSecuritySecurityGroupsSelect)
    {
        const parsed = JSON.parse(formData.updateAssetSecuritySecurityGroupsSelect);
        securityGroups = Array.isArray(parsed) ? parsed : [parsed];
    }

    let securityUsers = null;
    if (formData.updateAssetSecuritySecurityUsersSelect)
    {
        const parsed = JSON.parse(formData.updateAssetSecuritySecurityUsersSelect);
        securityUsers = Array.isArray(parsed) ? parsed : [parsed];
    }

    await nomadSDK.updateAssetSecurity(
        formData.assetId,
        formData.inheritSecurity === "True",
        securityGroups,
        securityUsers,
        formData.clearPublicExpirationDate ? formData.clearPublicExpirationDate === "True" : null
    );
});

function getElements(form)
{
    const formData = {}
    for (let input of form)
    {
        if (input.tagName === "SELECT") 
        {   
            const selectedOptions = []
            for (let element of input) 
            {   
                if (element.selected) 
                {
                    if (element.value.trim().toLowerCase() === element.label.trim().toLowerCase()) 
                    {
                        const value = element.value !== "" ? element.value : null;
                        formData[input.id || input.name] = value;
                    } 
                    else 
                    {
                        selectedOptions.push({ id: element.value, description: element.label });
                    }
                }
            }
            if (selectedOptions.length > 1)
            {
                formData[input.id] = JSON.stringify(selectedOptions);
            }
            else if (selectedOptions.length === 1)
            {
                formData[input.id] = JSON.stringify(selectedOptions[0]);
            }
        }
        else if (input.tagName === "INPUT")
        {
            const value = input.value !== "" ? input.value : null;
            if (!input.id && input.name in formData)
            {
                formData[input.name] = [].concat(formData[input.name], value);
            }
            else
            {
                formData[input.id || input.name] = value;
            }
        }
    }
    return formData;
}

function createAddButtonElements(LABELS, INPUT_NAMES, DIV, TYPES) {
    const ELEMENTS = [];

    let types = (TYPES === undefined) ? new Array(LABELS.length).fill("text") : TYPES;

    for (let elementIdx = 0; elementIdx < LABELS.length; ++elementIdx) 
    {
        const label = document.createElement("label");
        label.textContent = LABELS[elementIdx];

        const input = document.createElement("input");
        input.type = types[elementIdx];
        input.name = INPUT_NAMES[elementIdx];

        const br = document.createElement('br');

        ELEMENTS.push(label, input, br);

        DIV.appendChild(label);
        DIV.appendChild(input);
        DIV.appendChild(br);
    }

    const REMOVE_BUTTON = document.createElement('button');
    REMOVE_BUTTON.textContent = 'Remove';

    const BR = document.createElement('br');

    REMOVE_BUTTON.addEventListener('click', function() {
        ELEMENTS.forEach(ELEMENT => DIV.removeChild(ELEMENT));
        DIV.removeChild(BR);
        DIV.removeChild(REMOVE_BUTTON);
    });

    DIV.appendChild(BR);
    DIV.appendChild(REMOVE_BUTTON);
}

async function getGroups(groupContentDefinitionId)
{
    const groupList = [];
    let offset = 0;
    while (true)
    {
        const searchInfo = await nomadSDK.search(null, offset, null, 
            [
                {
                    fieldName: "contentDefinitionId",
                    operator: "Equals",
                    values: groupContentDefinitionId,
                },
                {
                    fieldName: "languageId",
                    operator: "Equals",
                    values: "c66131cd-27fc-4f83-9b89-b57575ac0ed8"
                }
            ], null, null, null, null, true, null);

        if (!searchInfo) return [];
        groupList.push(...searchInfo.items);

        ++offset;

        if (searchInfo.items.length < 100) break;
    }
    return groupList;
}