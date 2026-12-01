import NomadMediaSDK from "@nomad-media/full";
import config from "../config.js";
const nomadSdk = new NomadMediaSDK(config);

const addDownloadsToQueueForm = document.getElementById("addDownloadsToQueueForm");
const addUploadsToQueueForm = document.getElementById("addUploadsToQueueForm");
const cancelTransferForm = document.getElementById("cancelTransferForm");
const clearTransferHistoryForm = document.getElementById("clearTransferHistoryForm");
const deleteTransfersForm = document.getElementById("deleteTransfersForm");
const getTransferForm = document.getElementById("getTransferForm");
const getTransfersForm = document.getElementById("getTransfersForm");
const getTransfersSummaryForm = document.getElementById("getTransfersSummaryForm");
const requeueTransferForm = document.getElementById("requeueTransferForm");
const updateTransferForm = document.getElementById("updateTransferForm");

addDownloadsToQueueForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(addDownloadsToQueueForm);

    try
    {
        const transfers = await nomadSdk.addDownloadsToQueue(
            toArray(formData.addDownloadsIds),
            toBoolean(formData.addDownloadsDownloadProxy)
        );
        console.log(transfers);
    }
    catch (error)
    {
        console.error(error);
    }
});

addUploadsToQueueForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(addUploadsToQueueForm);

    const items = [
        {
            fileName: formData.addUploadsFileName,
            fileSize: toNumber(formData.addUploadsFileSize),
            mimeType: formData.addUploadsMimeType,
            destinationFolderId: formData.addUploadsDestinationFolderId,
            chunkSize: toNumber(formData.addUploadsChunkSize),
            uploadOverwriteOption: formData.addUploadsUploadOverwriteOption
        }
    ];

    try
    {
        const transfers = await nomadSdk.addUploadsToQueue(items);
        console.log(transfers);
    }
    catch (error)
    {
        console.error(error);
    }
});

cancelTransferForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(cancelTransferForm);

    try
    {
        const transfer = await nomadSdk.cancelTransfer(
            formData.cancelTransferDirection,
            formData.cancelTransferId
        );
        console.log(transfer);
    }
    catch (error)
    {
        console.error(error);
    }
});

clearTransferHistoryForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(clearTransferHistoryForm);

    try
    {
        const removedCount = await nomadSdk.clearTransferHistory(
            formData.clearTransferHistoryDirection
        );
        console.log(removedCount);
    }
    catch (error)
    {
        console.error(error);
    }
});

deleteTransfersForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(deleteTransfersForm);

    try
    {
        const removedCount = await nomadSdk.deleteTransfers(
            formData.deleteTransfersDirection,
            toArray(formData.deleteTransfersIds)
        );
        console.log(removedCount);
    }
    catch (error)
    {
        console.error(error);
    }
});

getTransferForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(getTransferForm);

    try
    {
        const transfer = await nomadSdk.getTransfer(
            formData.getTransferDirection,
            formData.getTransferId
        );
        console.log(transfer);
    }
    catch (error)
    {
        console.error(error);
    }
});

getTransfersForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(getTransfersForm);

    try
    {
        const transfers = await nomadSdk.getTransfers(
            formData.getTransfersDirection,
            toArray(formData.getTransfersStatuses),
            toNumber(formData.getTransfersPageSize),
            formData.getTransfersCursor,
            toBoolean(formData.getTransfersOldestFirst),
            formData.getTransfersSortBy,
            toBoolean(formData.getTransfersSortDescending)
        );
        console.log(transfers);
    }
    catch (error)
    {
        console.error(error);
    }
});

getTransfersSummaryForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    try
    {
        const summary = await nomadSdk.getTransfersSummary();
        console.log(summary);
    }
    catch (error)
    {
        console.error(error);
    }
});

requeueTransferForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(requeueTransferForm);

    try
    {
        const transfer = await nomadSdk.requeueTransfer(
            formData.requeueTransferDirection,
            formData.requeueTransferId
        );
        console.log(transfer);
    }
    catch (error)
    {
        console.error(error);
    }
});

updateTransferForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(updateTransferForm);

    try
    {
        const transfer = await nomadSdk.updateTransfer(
            formData.updateTransferDirection,
            formData.updateTransferId,
            formData.updateTransferStatus,
            toNumber(formData.updateTransferCompletePercentage),
            toNumber(formData.updateTransferBytesTransferred),
            formData.updateTransferErrorMessage,
            toNumber(formData.updateTransferBytesTotal)
        );
        console.log(transfer);
    }
    catch (error)
    {
        console.error(error);
    }
});

function toArray(value)
{
    if (value === undefined) return undefined;
    return value.split(",").map(item => item.trim()).filter(item => item !== "");
}

function toBoolean(value)
{
    if (value === undefined) return undefined;
    return value === "True";
}

function toNumber(value)
{
    if (value === undefined) return undefined;
    return Number(value);
}

function getElements(form)
{
    const formData = {};
    for (let input of form.elements)
    {
        if (input.tagName === "INPUT" || input.tagName === "SELECT")
        {
            if (input.type !== "checkbox" || (input.type === "checkbox" && input.checked))
            {
                const value = input.value !== "" ? input.value : undefined;
                formData[input.id || input.name] = value;
            }
        }
    }
    return formData;
}
