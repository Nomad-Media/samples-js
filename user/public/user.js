import NomadMediaSDK from "@nomad-media/full";
import config from "../config.js";
const nomadSdk = new NomadMediaSDK(config);

const deleteUserForm = document.getElementById("deleteUserForm");
const deleteUserDataForm = document.getElementById("deleteUserDataForm");
const deleteUserContentAttributeDataForm = document.getElementById("deleteUserContentAttributeDataForm");
const deleteUserContentGroupDataForm = document.getElementById("deleteUserContentGroupDataForm");
const deleteUserDislikesDataForm = document.getElementById("deleteUserDislikesDataForm");
const deleteUserLikesDataForm = document.getElementById("deleteUserLikesDataForm");
const deleteUserFavoritesDataForm = document.getElementById("deleteUserFavoritesDataForm");
const deleteUserSavedSearchDataForm = document.getElementById("deleteUserSavedSearchDataForm");
const deleteUserSessionDataForm = document.getElementById("deleteUserSessionDataForm");
const deleteUserShareDataForm = document.getElementById("deleteUserShareDataForm");
const deleteUserContentSecurityDataForm = document.getElementById("deleteUserContentSecurityDataForm");
const deleteUserVideoTrackingDataForm = document.getElementById("deleteUserVideoTrackingDataForm");

deleteUserForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const userData = getElements(deleteUserForm);
    await nomadSdk.deleteUser(userData.userId);
});

deleteUserDataForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const userData = getElements(deleteUserDataForm);
    await nomadSdk.deleteUserData(userData.userId);
});

deleteUserContentAttributeDataForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const userData = getElements(deleteUserContentAttributeDataForm);
    await nomadSdk.deleteUserContentAttributeData(userData.userId);
});

deleteUserContentGroupDataForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const userData = getElements(deleteUserContentGroupDataForm);
    await nomadSdk.deleteUserContentGroupData(userData.userId);
});

deleteUserDislikesDataForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const userData = getElements(deleteUserDislikesDataForm);
    await nomadSdk.deleteUserDislikesData(userData.userId);
});

deleteUserLikesDataForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const userData = getElements(deleteUserLikesDataForm);
    await nomadSdk.deleteUserLikesData(userData.userId);
});

deleteUserFavoritesDataForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const userData = getElements(deleteUserFavoritesDataForm);
    await nomadSdk.deleteUserFavoritesData(userData.userId);
});

deleteUserSavedSearchDataForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const userData = getElements(deleteUserSavedSearchDataForm);
    await nomadSdk.deleteUserSavedSearchData(userData.userId);
});

deleteUserSessionDataForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const userData = getElements(deleteUserSessionDataForm);
    await nomadSdk.deleteUserSessionData(userData.userId);
});

deleteUserShareDataForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const userData = getElements(deleteUserShareDataForm);
    await nomadSdk.deleteUserShareData(userData.userId);
});

deleteUserContentSecurityDataForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const userData = getElements(deleteUserContentSecurityDataForm);
    await nomadSdk.deleteUserContentSecurityData(
        userData.contentId,
        userData.contentDefinitionId,
        userData.email,
        userData.userId,
        userData.id,
        userData.keyName,
        userData.expirationDate ? `${userData.expirationDate}Z` : undefined
    );
});

deleteUserVideoTrackingDataForm.addEventListener("submit", async function (event)
{
    event.preventDefault();
    const userData = getElements(deleteUserVideoTrackingDataForm);
    await nomadSdk.deleteUserVideoTrackingData(
        userData.assetId,
        userData.contentId,
        userData.videoTrackingAttribute,
        userData.userId,
        userData.id,
        userData.isFirstQuartile === "true",
        userData.isMidPoint === "true",
        userData.isThirdQuartile === "true",
        userData.isComplete === "true",
        userData.isHidden === "true",
        userData.isLiveStream === "true",
        userData.maxSeconds !== null ? Number(userData.maxSeconds) : undefined,
        userData.lastSeconds !== null ? Number(userData.lastSeconds) : undefined,
        userData.totalSeconds !== null ? Number(userData.totalSeconds) : undefined,
        userData.lastBeaconDate ? `${userData.lastBeaconDate}Z` : undefined,
        userData.keyName
    );
});

function getElements(form)
{
    const formData = {};
    for (let input of form.elements)
    {
        if (input.tagName === "INPUT" || input.tagName === "SELECT")
        {
            if (input.type !== "checkbox" || (input.type === "checkbox" && input.checked))
            {
                const value = input.value !== "" ? input.value : null;
                formData[input.id || input.name] = value;
            }
        }
    }
    return formData;
}