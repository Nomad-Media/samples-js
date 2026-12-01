## Prerequisites

- Node package manager (npm).

> 📘 Note
> 
> You can download npm [here](https://nodejs.org/en/download).

## Nomad SDK NPM

To learn how to download and setup the nomad sdk npm, go to [Nomad SDK NPM](https://github.com/Nomad-Media/nomad-sdk/tree/main/nomad-sdk-npm).

## Setup

To run the Node application, follow these steps:
```
npm install
npm start
```

Then open a webpage and go to localhost:4200.

## Nomad SDK Files

In the nomad-sdk/js directory there are two versions of the Nomad SDK. There is the sdk.min.js file which is a minified version of the sdk, and the sdk-debug.js file which is a concatenated version of the sdk. The sdk-debug file will show you all the parameter documentation and readable code.

## Create Content Definition

To create a new content definition with default settings, click `Create Content Definition`. The new content definition can then be configured and saved with `Update Content Definition`.

> 📘 Note
>
> For more information about the API call used go to [Create Content Definition](https://developer.nomad-cms.com/docs/create-content-definition)

## Get Content Definitions

To get all content definitions, enter the content management type, sort column, sort order, page index, and/or page size. Then click `Get Content Definitions` to get all content definitions.

![](images/get-content-definitions.png)

> 📘 Note
>
> For more information about the API call used go to [Get Content Definitions](https://developer.nomad-cms.com/docs/get-content-definitions)

## Get Content Definition

To get a content definition, enter the content definition id and click `Get Content Definition`.

![](images/get-content-definition.png)

> 📘 Note
>
> For more information about the API call used go to [Get Content Definition](https://developer.nomad-cms.com/docs/get-content-definition)

## Update Content Definition

To update a content definition, enter the content definition id. Then optionally enter the name, the content fields (in json), the content definition group, the content definition type, the display field, the route item name field, the security group(s), the system role(s), whether to include the content definition in tags, and whether to index content of this type. Leave a field blank to keep its current value. Then click `Update Content Definition`.

> 📘 Note
>
> For more information about the API call used go to [Update Content Definition](https://developer.nomad-cms.com/docs/update-content-definition)

## Delete Content Definition

To delete a content definition, enter the content definition id and click `Delete Content Definition`.

> 📘 Note
>
> For more information about the API call used go to [Delete Content Definition](https://developer.nomad-cms.com/docs/delete-content-definition)