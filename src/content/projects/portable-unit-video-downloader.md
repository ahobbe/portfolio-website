---
pageTitle: Portable Unit Video Downloader
description: A Python command-line tool for downloading TrackMan B1 (portable unit) videos using TrackMan's Data API.
order: 3
category: baseball
tags: ["tools", "python"]

footerTextLink:
  text: "View my other projects"
  url: "/projects"
---
[GitHub](https://github.com/ahobbe/portable-unit-video-downloader) | [Colab](https://colab.research.google.com/github/ahobbe/portable-unit-video-downloader/blob/main/colab.ipynb)

A Python command-line tool for downloading TrackMan B1 (portable unit) videos using the [TrackMan Baseball Data API](https://support.trackmanbaseball.com/hc/en-us/articles/5089419125403-Data-Data-API-Introduction).

## Background
Teams capture bullpen data using TrackMan B1 portable radar units. This ball flight data is recorded in the [TrackMan Baseball Pro iPad app](https://apps.apple.com/us/app/trackman-baseball-pro/id1380035760), which pairs it with video filmed from an iPhone/iPad (using the [TrackMan Baseball Camera app](https://apps.apple.com/us/app/trackman-baseball-camera/id6751187226)) and/or Edgertronic high-speed cameras.

## The Problem
Although data is saved in the cloud after each bullpen session, it is difficult to access without the iPad app. Even with access, video clips must be exported from the app one at a time, a task that quickly becomes tedious when players request footage from every pitch. Also, I don't own an iPad.

## What I Made
The iPad-less way to access bullpen videos is by pulling them from the TrackMan Data API. Making `GET`/`POST` requests is not for the non-technical, so I decided to build a text interface to facilitate interactions with the API. I chose to write it in Python as that is often used for baseball analytics projects, and I separated the API logic (authentication, data and video requests) into a `DataAPIClient` class that can be easily imported and reused in other scripts.

Being able to download videos in bulk was the reason I started this project in the first place, but I wanted to ensure that users only downloaded what they wanted. Since video files can be large, pulling unnecessary clips is a waste of storage space and slows the entire download process down. To keep things relatively flexible, I decided to structure download options into three levels: by session, by pitcher, and by pitch. I also added the ability to filter by camera type (`iPhone`/`iPad` or `Edgertronic`), and to just select individual clips.

I had to break this into separate requests (using `requests`) in order to gather all of the necessary information. First, I pulled a list of sessions in a month, which actually requires two requests due to TrackMan's 30-day limit not covering 31-day months. I then needed play data to determine which pitchers threw in each session, ball data to descriptively name files, and video data to see which camera angles were available for each pitch. The video data does not actually contain the videos, which are stored separately in Microsoft Azure Blob Storage, and are retrieved using SAS tokens (instead of using OAuth 2.0 like the requests to TrackMan). To indicate that the program is working and not frozen during data requests and downloads, I added progress bars (using `tqdm`) to each step.

Clips exported using the iPad app lack session and pitch information (aside from in-video metric overlays), and they are all dumped into the Camera Roll. This makes it difficult to sort through them, and can cause duplicate exports. To make downloaded videos easy to manage, this downloader automatically organizes them into folders based on session date and pitcher name. File names include the pitch number, type, metrics, and camera so that clips can be identified at a glance.

I built the tool locally using [uv](https://docs.astral.sh/uv/) to manage dependencies. uv makes installation fast and straightforward for technical users. However, a lot of my users are not very technical, and so I further simplified usage by porting the script to [Google Colab](https://colab.research.google.com/). This made it accessible to anyone with a browser and Google account, and I could distribute it through a single link or button, no installation needed, while adding support for all kinds of devices/hardware.

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ahobbe/portable-unit-video-downloader/blob/main/colab.ipynb)

I also integrated Google Drive support into my Colab version, allowing users to save videos directly to their Drive instead of downloading them locally. Since the clips are already sorted, sharing video with players becomes as simple as sending a folder link.

## Results
This tool eliminates the accessibility issues associated with an iPad-only app, along with the busywork of manually exporting and organizing clips one at a time. Instead, users can bulk-download videos, and they are automatically organized into a tidy folder structure by default.

```
Videos/
└── YYYY-MM-DD/
    └── First Last/
        └── ##. Pitch Type - ##.# MPH ##.# IVB ##.# HB #### RPM (Camera Type (Camera Angle)).mov
```

**The source code and complete usage instructions for this project are available on [GitHub](https://github.com/ahobbe/portable-unit-video-downloader).**

<hr><br>

## Footnote
TrackMan is inconsistent about capitalizing their "M" across products. I have left it uppercase throughout this writeup, however, in reality, it does appear as "Trackman" in some of their materials.