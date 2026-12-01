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

## Search

To search, enter the info below.

![](images/search.png)

When you click on add filters, you will see new fields asking for the field name, the operator (selected from the list), and the value. If you want to remove the filter, click remove filter. You can add as many filters as you want.

![](images/search-filter.png)

When you click on add sort field, you will see new text fields asking for the field name and sort type. If you want to remove the sort field, click remove sort field. You can add as many sort fields as you want.

![](images/search-sort-fields.png)

> 📘 Note
> 
> For more information about the API call used go to [Search](https://developer.nomad-cms.com/docs/search-api)

## Analyze Mapping Conflicts

To analyze content definitions for identifier field mapping conflicts, optionally enter the maximum number of records to scan per content definition.