import NomadMediaSDK from "@nomad-media/full";
import config from "../config.js";
const nomadSdk = new NomadMediaSDK(config);

// Form elements
const shareForm = document.getElementById("shareForm");
const getShareForm = document.getElementById("getShareForm");
const updateShareForm = document.getElementById("updateShareForm");
const shareExpireForm = document.getElementById("shareExpireForm");
const shareNotificationForm = document.getElementById("shareNotificationForm");
const deleteShareForm = document.getElementById("deleteShareForm");

// Create Share
shareForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const elems = getElements(shareForm);
    console.log(elems);

    const sharedContents = elems.sharedContents ? elems.sharedContents.split(",").map(id => id.trim()) : [];
    const sharedPermissions = elems.sharedPermissions ? elems.sharedPermissions.split(",").map(id => ({ id: id.trim() })) : [];
    const nomadUsers = elems.nomadUsers ? elems.nomadUsers.split(",").map(id => ({ id: id.trim() })) : [];

    const result = await nomadSdk.share(
        elems.id,
        elems.name,
        sharedContents,
        elems.sharedDuration ? { id: elems.sharedDuration } : undefined,
        sharedPermissions,
        elems.sharedType ? { id: elems.sharedType } : undefined,
        elems.sharedStatus ? { id: elems.sharedStatus } : undefined,
        elems.sharedDurationInHours ? Number(elems.sharedDurationInHours) : undefined,
        elems.sharedLink,
        elems.ownerId,
        elems.expirationDate,
        elems.assetId,
        nomadUsers
    );

    console.log(result);
});

// Get Share
getShareForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const elems = getElements(getShareForm);

    const result = await nomadSdk.getShare(elems.shareId);
    console.log(result);
});

// Update Share
updateShareForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const elems = getElements(updateShareForm);

    const sharedContents = elems.sharedContents ? elems.sharedContents.split(",").map(id => id.trim()) : [];
    const sharedPermissions = elems.sharedPermissions ? elems.sharedPermissions.split(",").map(id => ({ id: id.trim() })) : [];
    const nomadUsers = elems.nomadUsers ? elems.nomadUsers.split(",").map(id => ({ id: id.trim() })) : [];
    
    const result = await nomadSdk.updateShare(
        elems.shareId,
        elems.id,
        elems.name,
        sharedContents,
        elems.sharedDuration ? { id: elems.sharedDuration } : undefined,
        sharedPermissions,
        elems.sharedType ? { id: elems.sharedType } : undefined,
        elems.sharedStatus ? { id: elems.sharedStatus } : undefined,
        elems.sharedDurationInHours ? Number(elems.sharedDurationInHours) : undefined,
        elems.sharedLink,
        elems.ownerId,
        elems.expirationDate,
        elems.assetId,
        nomadUsers
    );

    console.log(result);
});

// Share Expire
shareExpireForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const elems = getElements(shareExpireForm);

    const result = await nomadSdk.shareExpire(elems.shareId);
    console.log(result);
});

// Share Notification
shareNotificationForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const elems = getElements(shareNotificationForm);

    const nomadUserIds = elems.nomadUserIds ? elems.nomadUserIds.split(",").map(id => ({ id: id.trim() })) : [];
    const externalUsers = elems.externalUsers ? elems.externalUsers.split(",").map(email => email.trim()) : [];

    const result = await nomadSdk.shareNotification(elems.shareId, nomadUserIds, externalUsers);
    console.log(result);
});

// Delete Share
deleteShareForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const elems = getElements(deleteShareForm);

    const result = await nomadSdk.deleteShare(elems.shareId);
    console.log(result);
});

// Helper to get form data
function getElements(form)
{
    const elems = {}
    for (let input of form)
    {
        if (input.tagName === "INPUT" || input.tagName === "SELECT")
        {
            if (input.type !== "checkbox" || (input.type === "checkbox" && input.checked))
            {
                const value = input.value !== "" ? input.value : null;
                elems[input.id || input.name] = value;
            }
        }
    }
    return elems;
}