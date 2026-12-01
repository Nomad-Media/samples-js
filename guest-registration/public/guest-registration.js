import NomadMediaSDK from "@nomad-media/full";
import config from "../config.js";
const nomadSdk = new NomadMediaSDK(config);

const guestInviteForm = document.getElementById("guestInviteForm");
const registerGuestForm = document.getElementById("registerGuestForm");
const removeGuestForm = document.getElementById("removeGuestForm");

guestInviteForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(guestInviteForm);

    try
    {
        const result = await nomadSdk.guestInvite(
            formData.guestInviteContentId,
            formData.guestInviteContentDefinitionId,
            formData.guestInviteUserId,
            toArray(formData.guestInviteEmails),
            formData.guestInviteContentSecurityAttribute
        );
        console.log(result);
    }
    catch (error)
    {
        console.error(error);
    }
});

registerGuestForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(registerGuestForm);

    try
    {
        const properties = formData.registerGuestProperties !== undefined
            ? JSON.parse(formData.registerGuestProperties)
            : undefined;

        const result = await nomadSdk.registerGuest(
            formData.registerGuestEmail,
            formData.registerGuestFirstName,
            formData.registerGuestLastName,
            formData.registerGuestPassword,
            properties
        );
        console.log(result);
    }
    catch (error)
    {
        console.error(error);
    }
});

removeGuestForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(removeGuestForm);

    try
    {
        const result = await nomadSdk.removeGuest(
            formData.removeGuestContentId,
            formData.removeGuestContentDefinitionId,
            formData.removeGuestUserId,
            toArray(formData.removeGuestEmails),
            formData.removeGuestContentSecurityAttribute
        );
        console.log(result);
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
