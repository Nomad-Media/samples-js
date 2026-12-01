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

## Ping

To ping a user, optionally enter the application id and the user session id (if left blank, the current user session will be used), then click ping.

![](images/ping.png)

> 📘 Note
> 
> For more information about the API call used got to [Ping User](https://developer.nomad-cms.com/docs/ping-user)

## Auth Ping

To send an authenticated ping, optionally enter the application id and the user session id, then click auth ping.