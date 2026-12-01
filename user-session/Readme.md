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

## Get User Session

To get the user session, enter the id of the user session and click submit under Get User Session. If the user session id is left blank, the current user session will be used.

![](images/get-user-session.png)

> 📘 Note
> 
> For more information about the API call used go to [Get User Session](https://developer.nomad-cms.com/docs/get-user-session)

## Change Session Status

To change the user session status, optionally enter the id of the user session (if left blank, the current user session will be used), then select what you want to change the status to. Optionally, enter the id of the application of the user.

![](images/change-session-status.png)

> 📘 Note
> 
> For more information about the API call used go to [Change Session Status](https://developer.nomad-cms.com/docs/change-session-status)