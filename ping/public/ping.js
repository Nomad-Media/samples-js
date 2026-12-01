import NomadMediaSDK from "@nomad-media/full";
import config from "../config.js";
const nomadSdk = new NomadMediaSDK(config);

const pingForm = document.getElementById("pingForm");
const authPingForm = document.getElementById("authPingForm");

pingForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(pingForm);

    try
    {
        const pingInfo = await nomadSdk.ping(formData.applicationId, formData.userSessionId);
        console.log(pingInfo);
    }
    catch (error)
    {
        console.error(error);
    }
});

authPingForm.addEventListener("submit", async function (event)
{
    event.preventDefault();

    const formData = getElements(authPingForm);

    try
    {
        const pingInfo = await nomadSdk.pingAuth(formData.applicationId, formData.userSessionId);
        console.log(pingInfo);
    }
    catch (error)
    {
        console.error(error);
    }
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