<div align="center">

<img src="assets/snapfeed-banner.svg" width="100%" alt="Snapfeed — a colorful animated image-sharing API banner" />

<br />

<img src="https://readme-typing-svg.demolab.com?font=Space+Mono&weight=700&size=24&pause=1100&color=A78BFA&center=true&vCenter=true&width=700&lines=YOUR+MOMENTS%2C+IN+THE+FEED.;UPLOAD.+STORE.+SHARE.;POWERED+BY+EXPRESS+%2B+MONGODB+%2B+IMAGEKIT." alt="Your moments, in the feed. Upload. Store. Share." />

<p><strong>A small backend for image posts, built to keep the good stuff flowing.</strong></p>

<img src="https://img.shields.io/badge/Node.js-runtime-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
<img src="https://img.shields.io/badge/Express-API-111827?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
<img src="https://img.shields.io/badge/MongoDB-database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
<img src="https://img.shields.io/badge/ImageKit-media-7C3AED?style=for-the-badge" alt="ImageKit" />

<br /><br />

<a href="#-the-flow">The flow</a> ·
<a href="#-quick-start">Quick start</a> ·
<a href="#-api">API</a> ·
<a href="#-project-map">Project map</a>

</div>

## ✨ The flow

Snapfeed accepts an image and optional caption, sends the image to ImageKit, then stores the image URL and caption as a MongoDB post.

```mermaid
flowchart LR
    A["📸 Image + caption"] --> B["⚡ Express API"]
    B --> C["☁️ ImageKit"]
    C --> D["🔗 Image URL"]
    D --> E["🍃 MongoDB"]
    E --> F["✨ Created post"]
```

### What works today

- **Create a post** with an image and optional caption.
- **Upload media** to ImageKit; only the resulting image URL is stored in MongoDB.
- **Get clear responses** for successful uploads and missing image files.

## 🚀 Quick start

### You’ll need

- Node.js and npm
- A MongoDB connection string
- An ImageKit private API key

### 1. Get the code

```bash
git clone https://github.com/kri7h/snapfeed.git
cd snapfeed
npm install
```

### 2. Add your environment variables

Create `.env` in the project root:

```env
MONGO_URL=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

> 🔒 Keep `.env` private. Never commit your credentials.

### 3. Start the server

```bash
node server.js
```

The API is available at **<http://localhost:3000>**.

## 📡 API

### `POST /create-post`

Create a post with `multipart/form-data`.

| Field | Type | Required | What it’s for |
| :--- | :--- | :---: | :--- |
| `image` | File | ✅ | The image to upload |
| `caption` | Text | — | A caption for the post |

#### Try it

```bash
curl -X POST http://localhost:3000/create-post \
  -F "image=@./photo.jpg" \
  -F "caption=Little moments, big memories."
```

#### Success · `201 Created`

```json
{
  "message": "post created successfully",
  "post": {
    "image": "https://your-imagekit-url",
    "caption": "Little moments, big memories.",
    "_id": "..."
  }
}
```

If `image` is missing, Snapfeed responds with **`400 Bad Request`**.

## 🗺️ Project map

```text
snapfeed/
├── server.js                  # Loads environment, connects MongoDB, starts server
├── assets/
│   └── snapfeed-banner.svg    # Animated README artwork
└── src/
    ├── app.js                  # Express app and post endpoint
    ├── dB/db.js                # MongoDB connection
    ├── models/post.model.js    # Post schema
    └── services/
        └── storage.service.js  # ImageKit uploads
```

## 🧭 What’s next

Right now, Snapfeed handles post creation. Listing, editing, and deleting posts are not implemented yet.

<div align="center">

<br />

<sub>Made for moments worth keeping. Keep the feed flowing. ✨</sub>

<br /><br />

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0EA5E9,50:7C3AED,100:EC4899&height=100&section=footer" width="100%" alt="" />

</div>
