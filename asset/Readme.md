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

## Archive Asset

To archive an asset, enter the id of the asset you want to archive.

![](images/archive-asset.png)

> 📘 Note
> 
> For more information about the API call used got to [Archive Asset](https://developer.nomad-cms.com/docs/archive-asset)

## Auto Clip Asset

To automatically clip the content region of a video asset, enter the id of the asset you want to auto clip. Optionally select whether to run the auto clip in the background, and enter the clip options: the title, the output folder id, the tags, the collections, the related contents, the internal master manifest url, the similarity threshold override, whether to do a full scan, and whether to submit the clip job.

> 📘 Note
> 
> For more information about the API call used got to [Auto Clip Asset](https://developer.nomad-cms.com/docs/auto-clip-asset)

## Build Media

To build media, add the source(s) by clicking Add Source and entering the source asset id, start time code, and end time code of each source, and enter the id of the destination folder. Optionally enter the title, the tags, the collections, the related contents content definition and related contents, the video bitrate, and the audio track id(s) separated by comma.

> 📘 Note
> 
> For more information about the API call used got to [Build Media](https://developer.nomad-cms.com/docs/build-media)

## Clip Asset

To clip an asset, enter the id of the asset you want to clip, the start and end time codes, and the title. Optionally add the output folder id, the tags, the collections, the related contents, the video bitrate, the audio track id(s) separated by comma, and whether to use HLS segment based clipping.

![](images/clip-asset.png)

> 📘 Note
> 
> For more information about the API call used got to [Clip asset](https://developer.nomad-cms.com/docs/clip-asset)

## Copy Asset
To copy an asset, enter the id(s) of the asset(s) you want to copy and the id of the folder you want to copy the asset to under Destination Folder Id. Then optionally, enter the id and name of the batch action you want to add, the id of the content definition the asset is in, the name of the schema, and whether the copy is resolver exempt.

![](images/copy-asset.png)

> 📘 Note
>
> For more information about the API call used got to Copies an asset.

## Create Annotation

To create an annotation, enter the id of the asset you want to add the annotation to and the start time code. Optionally enter the title, summary, and description. If you want the annotation to be a clip instead of an image, enter an end time code. Optionally enter the content id and image url.

![](images/create-annotation.png)

> 📘 Note
> 
> For more information about the API call used got to [Create Annotation](https://developer.nomad-cms.com/docs/create-annotation)

## Create Asset Ad Break

To create an asset ad break, enter the id of the asset you want to add the ad break to, the time code, and optionally, tag(s) and label(s).

![](images/create-asset-ad-break.png)

> 📘 Note
> 
> For more information about the API call used got to [Create Asset Ad Break](https://developer.nomad-cms.com/docs/create-asset-ad-break)

## Create Folder Asset

To create a folder asset, enter the id of the parent folder you want the folder to be located in and the name of the folder.

![](images/create-folder-asset.png)

> 📘 Note
> 
> For more information about the API call used got to [Create Folder Asset](https://developer.nomad-cms.com/docs/create-folder-asset)

## Create Placeholder Asset

To create a placeholder asset, enter the id of the parent folder you want the placeholder asset to be located in and the name of the asset. The name of the asset can contain spaces and special characters, but must include an extension.

![](images/create-placeholder-asset.png)

> 📘 Note
> 
> For more information about the API call used got to [Create Placeholder Asset](https://developer.nomad-cms.com/docs/create-placeholder-asset)

## Create Screenshot At Timecode

To create a screenshot of a video asset at a timecode, enter the id of the asset you want to take a screenshot of and the timecode of when you want to take the screenshot.

![](images/create-screenshot.png)

> 📘 Note
> 
> For more information about the API call used got to [Create Screenshot At Timecode](https://developer.nomad-cms.com/docs/create-screenshot-at-timecode)

## Delete Annotation

To delete an annotation, enter the id of the asset the annotation is located in and the id of the annotation.

![](images/delete-annotation.png)

> 📘 Note
> 
> For more information about the API call used got to [Delete Annotation](https://developer.nomad-cms.com/docs/delete-annotation)

## Delete Asset

To delete an asset, enter the id of the asset you want to delete.

![](images/delete-asset.png)

> 📘 Note
> 
> For more information about the API call used got to [Delete Asset](https://developer.nomad-cms.com/docs/delete-asset)

## Delete Asset Ad Break

To delete an asset ad break, enter the id of the asset the ad break is in, and the id of the ad break.

![](images/delete-asset-ad-break.png)

> 📘 Note
> 
> For more information about the API call used got to [Delete Asset Ad Break](https://developer.nomad-cms.com/docs/delete-asset-ad-break)

## Download Archive

To download an archive enter the id of the archive you want to download. If you are using the admin api url, you can also enter the name you want to assign the file and whether or not you want to download the archive as a proxy.

![](images/download-archive.png)

> 📘 Note
> 
> For more information about the API call used got to [Download Archive Asset](https://developer.nomad-cms.com/docs/download-archive-asset)

## Duplicate Asset

To duplicate an asset, enter the id of the asset you want to duplicate.

![](images/duplicate-asset.png)

> 📘 Note
> 
> For more information about the API call used got to [Duplicate asset](ref:post_admin-asset-id-duplicate)

## Get Annotations

To get all the annotations of an asset, enter the id of the asset you want to get the annotations of.

![](images/get-annotations.png)

> 📘 Note
> 
> For more information about the API call used got to [Get Annotations](https://developer.nomad-cms.com/docs/get-annotations)

## Get Asset

To get an asset, enter the id of the asset you want to get.

![](images/get-asset.png)

> 📘 Note
> 
> For more information about the API call used got to [Get Asset](https://developer.nomad-cms.com/docs/get-asset)

## Get Asset Ad Breaks

To get all asset ad breaks of an asset, enter the id of the asset you want to get the ad breaks of.

![](images/get-asset-ad-breaks.png)

> 📘 Note
> 
> For more information about the API call used got to [Get Asset Ad Break](https://developer.nomad-cms.com/docs/get-asset-ad-breaks)

## Get Asset Child Nodes

To get the child nodes of an asset, enter the id of the asset, the id of the folder, the sort column, whether to sort in descending order, the page index, and the page size.

> 📘 Note
> 
> For more information about the API call used got to [Get Asset Child Nodes](https://developer.nomad-cms.com/docs/get-asset-child-nodes)

## Get Asset Details

To get the details of an asset, enter the id of the asset.

![](images/get-asset-details.png)

> 📘 Note
> 
> For more information about the API call used got to [Get Asset Details](https://developer.nomad-cms.com/docs/get-asset-details)

## Get Asset Manifest With Cookies

To get the asset manifest with cookies enter the id of the asset you want to get the manifest of and the id of the cookie.

![](images/get-asset-manifest.png)

> 📘 Note
> 
> For more information about the API call used got to [Get Asset Manifest With Cookies](https://developer.nomad-cms.com/docs/get-asset-manifest-with-cookies)

## Get Asset Metadata Summary

To get the summary of the metadata of an asset, enter the id of the asset.

![](images/get-asset-metadata.png)

> 📘 Note
> 
> For more information about the API call used got to [Get Asset Metadata Summary](https://developer.nomad-cms.com/docs/get-asset-metadata-summary)

## Get Asset Parent Folders

To get all of the parent folders of an asset, enter the id of the asset and the number of parent folders you want to show up in the results

![](images/get-asset-parent-folders.png)

> 📘 Note
> 
> For more information about the API call used got to [Get Asset Parent Folders](https://developer.nomad-cms.com/docs/get-asset-parent-folders)

## Get Asset Screenshot Details

To get the details of an asset screenshot, enter the id of the asset, the id of the segment, and the id of the screenshot.

> 📘 Note
> 
> For more information about the API call used got to [Get Asset Screenshot Details](https://developer.nomad-cms.com/docs/get-asset-screenshot-details)

## Get Asset Segment Details

To get the details of an asset segment, enter the id of the asset and the id of the segment.

> 📘 Note
> 
> For more information about the API call used got to [Get Asset Segment Details](https://developer.nomad-cms.com/docs/get-asset-segment-details)

## Get User Upload Parts

To get all of the parts of an upload, enter the id of the upload.

![](images/get-user-upload-parts.png)

> 📘 Note
> 
> For more information about the API call used got to [Get User Upload Parts](https://developer.nomad-cms.com/docs/get-user-upload-parts)

## Get User Uploads

To get all of the uploads belonging to a user, enter whether or not you want the list to include completed uploads.

![](images/get-user-uploads.png)

> 📘 Note
> 
> For more information about the API call used got to [Get User Uploads](https://developer.nomad-cms.com/docs/get-user-uploads)

## Import Annotations

To import annotations, enter the id of the asset you want to import the annotations to, the start time code of the annotation, and if you want the annotation to be of a clip instead of a frame, the end time code

![](images/import-annotations.png)

> 📘 Note
> 
> For more information about the API call used got to [Import Annotation](https://developer.nomad-cms.com/docs/import-annotations)

## Index Asset

To index an asset, enter the id of the asset.

![](images/index-asset.png)

> 📘 Note
> 
> For more information about the API call used got to [Index Asset](https://developer.nomad-cms.com/docs/index-asset)

## Local Restore Asset

To locally restore an asset, enter the id of the asset. Optionally enter the profile and the source asset id(s).

> 📘 Note
> 
> For more information about the API call used got to [Local Restore Asset](https://developer.nomad-cms.com/docs/local-restore-asset)

## Move Asset

To move an asset, enter the id of the asset you want to move and the id of the folder you want to move the asset to under Destination Folder Id. Then optionally, enter the new name of the asset, the id and name of the batch action, the id of the content definition, the name of the schema, and whether the move is resolver exempt.

> 📘 Note
> 
> For more information about the API call used got to [Move Asset](https://developer.nomad-cms.com/docs/move-asset)

## Record Asset Tracking Beacon

To record an asset tracking beacon, enter the id of the asset and select the tracking event. Optionally select the live channel and enter the content id, the second, and the profile id.

> 📘 Note
> 
> For more information about the API call used got to [Record Asset Tracking Beacon](https://developer.nomad-cms.com/docs/records-asset-tracking-beacon)

## Register Asset

To register an asset, enter the bucket name and the object key. Optionally enter the asset id, the parent id, the display object key, the ETag, the tags, the collections, the related contents content definition and related contents, the sequencer, the asset status, the storage class, the asset type, the content length, the storage event name, the created date, the storage source ip address, whether to start the media processor, whether to delete missing assets, and the custom attribute(s) by clicking Add Custom Attribute.

> 📘 Note
> 
> For more information about the API call used got to [Register Asset](https://developer.nomad-cms.com/docs/register-asset)

## Reprocess Asset

To reprocess asset(s), enter the id(s) of the asset(s).

![](images/reprocess-asset.png)

> 📘 Note
> 
> For more information about the API call used got to [Reprocess Asset](https://developer.nomad-cms.com/docs/reprocess-asset)

## Restore Asset

To restore an asset, enter the id of the asset.

![](images/restore-asset.png)

> 📘 Note
> 
> For more information about the API call used got to [Restore Asset](https://developer.nomad-cms.com/docs/restore-asset)

## Share Asset

To share an asset, enter the id of the asset you want to share, the nomad or external user id(s), and optionally, the number of hours you want to share the asset with the user(s).

![](images/share-asset.png)

> 📘 Note
> 
> For more information about the API call used got to [Share Asset](https://developer.nomad-cms.com/docs/share-asset)

## Start Workflow

To start a workflow, enter the action argument you want to use and the target id(s) you want to start the workflow of.

![](images/start-workflow.png)

> 📘 Note
> 
> For more information about the API call used got to [Start Workflow](https://developer.nomad-cms.com/docs/start-workflow)

## Transcribe Asset

To transcribe an asset, enter the id of the asset and the id of the transcription. Then add the transcript line(s) by clicking Add Transcript and entering the start time code and content of each line.

> 📘 Note
> 
> For more information about the API call used got to [Transcribe Asset](https://developer.nomad-cms.com/docs/transcribe-asset)

## Update Annotation

To update an annotation, enter the id of the asset you want to add the annotation to and the id of the annotation. Then enter the start time code, the title, the summary, and the description. If you want the annotation to be a clip instead of an image, enter an end time code. Optionally enter the content id and image url.

![](images/update-annotation.png)

> 📘 Note
> 
> For more information about the API call used got to [Update Annotation](https://developer.nomad-cms.com/docs/update-annotation)

## Update Asset

To update an asset, enter the id of the asset you want to update. Then enter the display name, display date, available start date, available end date, and/or custom properties you wish to update. Optionally select whether the available start and end dates are specified.

![](images/update-asset.png)

> 📘 Note
>
> For more information about the API call used got to [Update Asset](https://developer.nomad-cms.com/docs/update-asset)

## Update Asset Ad Break

To update the ad break of an asset, enter the id of the asset, the id of the ad break, and the time code of the ad break if you want to update it. Then optionally enter the tags and labels you want to update.

![](images/update-asset-ad-break.png)

> 📘 Note
> 
> For more information about the API call used got to [Update Asset Ad Break](https://developer.nomad-cms.com/docs/update-asset-ad-break)

## Update Asset Language

To update the language of an asset, enter the id of the asset and select the language you want to update the asset language to.

![](images/update-asset-language.png)

> 📘 Note
> 
> For more information about the API call used got to [Update Asset Language](https://developer.nomad-cms.com/docs/update-asset-language)

## Update Asset Security

To update an asset's security, enter the id of the asset you want to update the security of, whether or not you want to inherit the security of the parent, and the security group(s) and user(s). Optionally select whether to clear the public expiration date.

![](images/update-asset-security.png)

> 📘 Note
> 
> For more information about the API call used got to [Update Asset Security](https://developer.nomad-cms.com/docs/update-asset-security)
