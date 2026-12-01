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

## Get Config

To get the config of your user, choose the type of config you want.

![](images/get-config.png)

> 📘 Note
> 
> For more information about the API call used go to [Get Config](https://developer.nomad-cms.com/docs/get-config)

## Get Server Time

To get the server time, click submit under Get Server Time.

![](images/get-server-time.png)

> 📘 Note
> 
> For more information about the API call used go to [Get Server Time](https://developer.nomad-cms.com/docs/get-server-time)

## Clear Server Cache

To clear the server cache, click submit under Clear Server Cache.

![](images/clear-server-cache.png)

> 📘 Note
> 
> For more information about the API call used go to [Clear Server Cache](https://developer.nomad-cms.com/docs/clear-server-cache)

## Misc Functions

To call any Nomad endpoint that does not have a dedicated SDK function, enter the url path, choose the method, optionally enter a JSON body, choose whether the path is outside of /api, and click submit under Misc Functions.
