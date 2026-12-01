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

## Guest Invite

To invite guests, enter the id of the content, the id of the content definition, the id of the user sending the invitation, and the emails of the guests separated by commas, then select the content security attribute.

## Register Guest

To register an invited guest, enter the email, first name, last name, and password of the guest. Optionally, enter custom properties as a JSON object.

## Remove Guest

To remove guests, enter the id of the content, the id of the content definition, the id of the user, and the emails of the guests separated by commas, then select the content security attribute.