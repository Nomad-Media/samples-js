const loginForm = document.getElementById("loginForm");
const authenticateWithSSOForm = document.getElementById("authenticateWithSSOForm");
const refreshTokenForm = document.getElementById("refreshTokenForm");
const forgotPassForm = document.getElementById("forgotPasswordForm");
const resetPassForm = document.getElementById("resetPasswordForm");
const logoutForm = document.getElementById("logoutForm");

import NomadMediaSDK from "@nomad-media/full"
import config from "../config.js";
const NomadSDK = new NomadMediaSDK(config);

loginForm.addEventListener("submit", async function (event) 
{
    event.preventDefault();
    await NomadSDK.login();
});

authenticateWithSSOForm.addEventListener("submit", async function (event) 
{
    event.preventDefault();
    const formData = getElements(authenticateWithSSOForm);
    NomadSDK.ssoProvider = formData.ssoProvider;
    NomadSDK.ssoCode = formData.ssoCode;
    NomadSDK.ssoState = formData.ssoState;
    NomadSDK.ssoSessionState = formData.ssoSessionState;
    NomadSDK.ssoRedirectUrl = formData.ssoRedirectUrl;
    await NomadSDK.authenticateWithSSO();
});

refreshTokenForm.addEventListener("submit", async function (event) 
{
    event.preventDefault();
    await NomadSDK.refreshToken();
});

forgotPassForm.addEventListener("submit", async function (event) 
{
    event.preventDefault();
    const formData = getElements(forgotPassForm);
    NomadSDK.config.username = formData.username;
    await NomadSDK.forgotPassword();
});

resetPassForm.addEventListener("submit", async function (event) 
{
    event.preventDefault();
    const formData = getElements(resetPassForm);
    NomadSDK.config.username = formData.username;
    await NomadSDK.resetPassword(
        formData.passcode,
        formData.password
    );
});

logoutForm.addEventListener("submit", async function (event) 
{
    event.preventDefault();
    await NomadSDK.logout();
});

function getElements(FORM) 
{
    const formData = {};
    for (let input of FORM) 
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