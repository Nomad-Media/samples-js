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

## Add Downloads To Queue

To add assets to your download queue, enter the ids of the assets separated by commas. Optionally, select whether to download the proxy (lower-resolution) version.

## Add Uploads To Queue

To add a file to your upload queue, enter the file name and the file size in bytes, and the chunk size in bytes. Optionally, enter the mime type and the id of the destination folder, and select the upload overwrite option.

## Cancel Transfer

To cancel a transfer, select the direction of the transfer and enter the id of the transfer.

## Clear Transfer History

To clear your transfer history, click submit under Clear Transfer History. Optionally, select which direction to clear (Upload, Download, or All).

## Delete Transfers

To delete transfers, select the direction of the transfers and enter the ids of the transfers separated by commas.

## Get Transfer

To get a transfer, select the direction of the transfer and enter the id of the transfer.

## Get Transfers

To get your transfers, click submit under Get Transfers. Optionally, select the direction, enter the statuses separated by commas, the page size, and the cursor returned by a previous call, select whether to return the oldest transfers first, enter the field to sort by, and select whether to sort descending.

## Get Transfers Summary

To get a summary of your transfers, click submit under Get Transfers Summary.

## Requeue Transfer

To requeue a finished transfer, select the direction of the transfer and enter the id of the transfer.

## Update Transfer

To update a transfer, select the direction of the transfer and enter the id of the transfer. Optionally, select the transfer status, and enter the complete percentage, the bytes transferred, the error message, and the total bytes.