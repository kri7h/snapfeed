<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Space+Mono&weight=700&size=28&pause=1000&color=7C3AED&center=true&vCenter=true&width=650&lines=SOCIAL+MEDIA+FEED;Upload.+Store.+Share.;A+tiny+backend+with+big+feed+energy." alt="Social Media Feed — Upload. Store. Share." />

<p><strong>A lightweight REST API for creating image posts.</strong><br />
Built with Express, MongoDB, and ImageKit.</p>

<img src="https://img.shields.io/badge/Node.js-runtime-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
<img src="https://img.shields.io/badge/Express-API-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
<img src="https://img.shields.io/badge/MongoDB-database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
<img src="https://img.shields.io/badge/ImageKit-media-6C3BFF?style=for-the-badge" alt="ImageKit" />

</div>

## What it does

Send an image and optional caption to the API. The image is uploaded to ImageKit, and its URL and caption are saved as a post in MongoDB.

```text
image + caption  →  Express API  →  ImageKit
                                 ↘ MongoDB
```

## Get started

### Requirements

- Node.js
- A MongoDB connection string
- An ImageKit private API key

### Install

```bash
git clone https://github.com/kri7h/Social-media-feed.git
cd Social-media-feed
npm install
```

Create a `.env` file in the project root:

```env
MONGO_URL=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Keep `.env` private — never commit credentials.

### Run

```bash
node server.js
```

The API listens on `http://localhost:3000`.

## API

### Create a post

`POST /create-post`

Send `multipart/form-data` with:

| Field | Type | Required | Description |
| --- | --- | :---: | --- |
| `image` | File | Yes | Image to upload |
| `caption` | Text | No | Post caption |

Example:

```bash
curl -X POST http://localhost:3000/create-post \
  -F "image=@./photo.jpg" \
  -F "caption=Little moments, big memories."
```

On success, the API responds with `201 Created` and the saved post:

```json
{
  "message": "post created successfully",
  "post": {
    "image": "https://...",
    "caption": "Little moments, big memories.",
    "_id": "..."
  }
}
```

If the image is missing, the API responds with `400 Bad Request`.

## Project layout

```text
.
├── server.js                  # Loads environment and starts the server
└── src/
    ├── app.js                  # Express app and post endpoint
    ├── dB/db.js                # MongoDB connection
    ├── models/post.model.js    # Post schema
    └── services/
        └── storage.service.js  # ImageKit uploads
```

## Current scope

This project currently supports creating image posts. Listing, editing, and deleting posts are not implemented yet.

<div align="center">
  <sub>Made for sharing moments — one upload at a time ✨</sub>
</div>
