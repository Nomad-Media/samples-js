import NomadMediaSDK from "@nomad-media/full";
import config from "../config.js";
const nomadSdk = new NomadMediaSDK(config);

const createContentDefinitionForm = document.getElementById("createContentDefinitionForm");
const getContentDefinitionsForm = document.getElementById("getContentDefinitionsForm");
const getContentDefinitionForm = document.getElementById("getContentDefinitionForm");
const updateContentDefinitionForm = document.getElementById("updateContentDefinitionForm");
const deleteContentDefinitionForm = document.getElementById("deleteContentDefinitionForm");

createContentDefinitionForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();

    const contentDefinition = await nomadSdk.createContentDefinition();

    if (contentDefinition)
    {
        console.log(contentDefinition);
    }
});

getContentDefinitionsForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();

    const formData = getElements(getContentDefinitionsForm);

    const contentDefinitions = await nomadSdk.getContentDefinitions(
        formData.contentManagementType,
        formData.sortColumn,
        formData.isDescending === "true",
        formData.pageIndex,
        formData.pageSize
    );

    if (contentDefinitions)
    {
        console.log(contentDefinitions);
    }
});

getContentDefinitionForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();

    const formData = getElements(getContentDefinitionForm);

    const contentDefinition = await nomadSdk.getContentDefinition(formData.contentDefinitionId);

    if (contentDefinition)
    {
        console.log(contentDefinition);
    }
});

updateContentDefinitionForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();

    const formData = getElements(updateContentDefinitionForm);

    const contentDefinition = await nomadSdk.updateContentDefinition(
        formData.contentDefinitionId,
        formData.name,
        formData.contentFields ? JSON.parse(formData.contentFields) : null,
        formData.contentDefinitionGroup,
        formData.contentDefinitionType,
        formData.displayField,
        formData.routeItemNameField,
        formData.securityGroups ? formData.securityGroups.split(",").map(group => group.trim()) : null,
        formData.systemRoles ? formData.systemRoles.split(",").map(role => role.trim()) : null,
        formData.includeInTags ? formData.includeInTags === "true" : null,
        formData.indexContent ? formData.indexContent === "true" : null
    );

    if (contentDefinition)
    {
        console.log(contentDefinition);
    }
});

deleteContentDefinitionForm.addEventListener("submit", async (event) =>
{
    event.preventDefault();

    const formData = getElements(deleteContentDefinitionForm);

    const result = await nomadSdk.deleteContentDefinition(formData.contentDefinitionId);

    if (result)
    {
        console.log(result);
    }
});

function getElements(form)
{
    const formData = {};
    for (let input of form.elements)
    {
        if (!input.tagName) continue;
        if (input.tagName === "INPUT" || input.tagName === "SELECT")
        {
            if (input.type !== "checkbox" || (input.type === "checkbox" && input.checked))
            {
                // If input is "" (empty string), set to null
                const value = input.value !== "" ? input.value : null;
                formData[input.id || input.name] = value;
            }
        }
    }
    return formData;
}