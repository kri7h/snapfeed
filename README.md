<div align="center">

<img src="assets/snapfeed-banner.svg" width="100%" alt="Snapfeed — animated banner with floating photo cards" />

<br />

<img src="https://readme-typing-svg.demolab.com?font=Space+Mono&weight=700&size=22&pause=1000&color=A78BFA&center=true&vCenter=true&repeat=true&width=760&height=40&lines=YOUR+MOMENTS%2C+IN+THE+FEED.;UPLOAD+%E2%86%92+STORE+%E2%86%92+SHARE.;EXPRESS+%2B+MONGODB+%2B+IMAGEKIT.;ONE+ENDPOINT.+ZERO+FRICTION." alt="Your moments, in the feed. Upload, store, share." />

<p><strong>A small, sharp backend for image posts — built to keep the good stuff flowing.</strong></p>

<p>
  <img src="https://img.shields.io/badge/Node.js-runtime-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-API-111827?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/ImageKit-media-7C3AED?style=for-the-badge" alt="ImageKit" />
</p>

<p>
  <img src="https://img.shields.io/github/stars/kri7h/snapfeed?style=flat-square&logo=github&color=A78BFA&labelColor=0D1117" alt="Stars" />
  <img src="https://img.shields.io/github/forks/kri7h/snapfeed?style=flat-square&logo=github&color=7C3AED&labelColor=0D1117" alt="Forks" />
  <img src="https://img.shields.io/github/last-commit/kri7h/snapfeed?style=flat-square&color=EC4899&labelColor=0D1117" alt="Last commit" />
  <img src="https://img.shields.io/github/repo-size/kri7h/snapfeed?style=flat-square&color=0EA5E9&labelColor=0D1117" alt="Repo size" />
  <img src="https://api.visitorbadge.io/api/visitors?path=kri7h%2Fsnapfeed&label=views&labelColor=%230D1117&countColor=%237C3AED&style=flat-square" alt="Views" />
</p>

<br />

<a href="#-the-flow"><kbd> ✨ The flow </kbd></a>
<a href="#-quick-start"><kbd> 🚀 Quick start </kbd></a>
<a href="#-api-reference"><kbd> 📡 API </kbd></a>
<a href="#-data-model"><kbd> 🧬 Data model </kbd></a>
<a href="#-project-map"><kbd> 🗺️ Project map </kbd></a>
<a href="#-whats-next"><kbd> 🧭 What's next </kbd></a>

</div>

<img src="assets/divider.svg" width="100%" alt="" />

## ✨ The flow

Snapfeed accepts an image and an optional caption, sends the image to **ImageKit**, then stores the returned image URL and caption as a **MongoDB** post.

<div align="center">
  <img src="assets/flow.svg" width="100%" alt="Animated request lifecycle: Client to Express to ImageKit to MongoDB to Response" />
</div>

<br />

<details>
<summary><b>🔬 See it as a sequence diagram</b></summary>

```mermaid
sequenceDiagram
    autonumber
    actor C as 📸 Client
    participant A as ⚡ Express API
    participant I as ☁️ ImageKit
    participant M as 🍃 MongoDB

    C->>A: POST /create-post (image + caption?)
    alt image is missing
        A-->>C: 400 Bad Request
    else image is present
        A->>I: upload file
        I-->>A: hosted image URL
        A->>M: save { image, caption }
        M-->>A: document with _id
        A-->>C: 201 Created + post
    end
```

</details>

### What works today

| | Feature | Details |
| :-: | :--- | :--- |
| 📝 | **Create a post** | Send an image with an optional caption |
| ☁️ | **Upload media** | Files go to ImageKit; only the resulting URL is stored in MongoDB |
| 🚦 | **Clear responses** | `201 Created` on success, `400 Bad Request` when the image is missing |

<img src="assets/divider.svg" width="100%" alt="" />

## 🧱 Tech stack

<div align="center">
  <img src="https://skillicons.dev/icons?i=nodejs,express,mongodb,js,npm,git,github,postman,vscode&perline=9" alt="Tech stack icons" />
</div>

| Layer | Tool | Job |
| :--- | :--- | :--- |
| Runtime | **Node.js** | Runs the server |
| Web framework | **Express** | Routes and request handling |
| Database | **MongoDB** | Stores each post's image URL and caption |
| Media storage | **ImageKit** | Hosts the uploaded images |

<img src="assets/divider.svg" width="100%" alt="" />

## 🚀 Quick start

<div align="center">
  <img src="assets/terminal.svg" width="85%" alt="Animated terminal: a curl request to /create-post returns 201 Created" />
</div>

### You'll need

- ✅ Node.js and npm
- ✅ A MongoDB connection string
- ✅ An ImageKit private API key

### 1 · Get the code

```bash
git clone https://github.com/kri7h/snapfeed.git
cd snapfeed
npm install
```

### 2 · Add your environment variables

Create a `.env` file in the project root:

```env
MONGO_URL=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

| Variable | Required | Purpose |
| :--- | :---: | :--- |
| `MONGO_URL` | ✅ | MongoDB connection string |
| `IMAGEKIT_PRIVATE_KEY` | ✅ | Authenticates uploads to ImageKit |

> [!WARNING]
> Keep `.env` private and make sure it is listed in `.gitignore`. Never commit your credentials.

### 3 · Start the server

```bash
node server.js
```

The API is now live at **<http://localhost:3000>** 🎉

> [!TIP]
> Want auto-restart while you code? Run `npx nodemon server.js` instead.

<img src="assets/divider.svg" width="100%" alt="" />

## 📡 API reference

### `POST /create-post`

Create a post with `multipart/form-data`.

| Field | Type | Required | What it's for |
| :--- | :--- | :---: | :--- |
| `image` | File | ✅ | The image to upload |
| `caption` | Text | — | A caption for the post |

#### 🧪 Try it

<details open>
<summary><b>cURL</b> (macOS / Linux / Git Bash)</summary>

```bash
curl -X POST http://localhost:3000/create-post \
  -F "image=@./photo.jpg" \
  -F "caption=Little moments, big memories."
```

</details>

<details>
<summary><b>PowerShell</b> (Windows)</summary>

```powershell
curl.exe -X POST http://localhost:3000/create-post `
  -F "image=@.\photo.jpg" `
  -F "caption=Little moments, big memories."
```

</details>

<details>
<summary><b>JavaScript</b> (browser <code>fetch</code>)</summary>

```js
const form = new FormData();
form.append("image", fileInput.files[0]);
form.append("caption", "Little moments, big memories.");

const res = await fetch("http://localhost:3000/create-post", {
  method: "POST",
  body: form,
});

console.log(await res.json());
```

</details>

<details>
<summary><b>Postman / Thunder Client</b></summary>

1. Create a **POST** request to `http://localhost:3000/create-post`.
2. Open **Body → form-data**.
3. Add a key `image` and switch its type to **File**, then pick an image.
4. Optionally add a text key `caption`.
5. Hit **Send**.

</details>

#### ✅ Success · `201 Created`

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

#### ❌ Missing image · `400 Bad Request`

If the `image` file is missing, Snapfeed responds with **`400 Bad Request`**.

| Status | Meaning |
| :-: | :--- |
| ![201](https://img.shields.io/badge/201-Created-22C55E?style=flat-square) | Post saved, image hosted on ImageKit |
| ![400](https://img.shields.io/badge/400-Bad%20Request-EF4444?style=flat-square) | No `image` file in the request |

<img src="assets/divider.svg" width="100%" alt="" />

## 🧬 Data model

Each post is stored as a small document — the image itself lives on ImageKit.

```mermaid
erDiagram
    POST {
        ObjectId _id PK
        string image "ImageKit URL"
        string caption "optional text"
    }
```

## 🗺️ Project map

```text
snapfeed/
├── server.js                  # Loads environment, connects MongoDB, starts server
├── assets/
│   ├── snapfeed-banner.svg    # Animated README banner
│   ├── flow.svg               # Animated request lifecycle
│   ├── terminal.svg           # Animated API demo
│   └── divider.svg            # Animated section divider
└── src/
    ├── app.js                 # Express app and post endpoint
    ├── dB/db.js               # MongoDB connection
    ├── models/post.model.js   # Post schema
    └── services/
        └── storage.service.js # ImageKit uploads
```

<details>
<summary><b>🧩 What each file does</b></summary>

| File | Responsibility |
| :--- | :--- |
| `server.js` | Loads environment variables, connects to MongoDB, starts the server |
| `src/app.js` | Defines the Express app and the `POST /create-post` endpoint |
| `src/dB/db.js` | Handles the MongoDB connection |
| `src/models/post.model.js` | Defines the Post schema |
| `src/services/storage.service.js` | Uploads images to ImageKit |

</details>

<img src="assets/divider.svg" width="100%" alt="" />

## 🩺 Troubleshooting

<details>
<summary><b>I get <code>400 Bad Request</code></b></summary>

- Send the request as **`multipart/form-data`**, not JSON.
- Make sure the file field is named exactly **`image`**.
- Check that the file path in your command actually points to an image.

</details>

<details>
<summary><b>The server won't start or can't reach the database</b></summary>

- Confirm `.env` sits in the **project root** (next to `server.js`).
- Double-check `MONGO_URL` — and that your IP is allowed if you use a hosted MongoDB.
- Run `npm install` again to be sure dependencies are present.

</details>

<details>
<summary><b>The image doesn't upload</b></summary>

- Verify `IMAGEKIT_PRIVATE_KEY` is set and has no extra spaces or quotes.
- Restart the server after editing `.env`.

</details>

<img src="assets/divider.svg" width="100%" alt="" />

## 🧭 What's next

Right now, Snapfeed handles **post creation**. Listing, editing, and deleting posts are **not implemented yet**.

```mermaid
flowchart TB
  subgraph LIVE["✅ LIVE TODAY · POST CREATION"]
    direction LR
    client(["📸 Client"]) --> endpoint["POST /create-post<br/>Image + optional caption"] --> validation{"Image provided?"}
    validation -->|No| missing["⚠️ 400 · Image required"]
    validation -->|Yes| upload["Upload image"] --> imagekit[("☁️ ImageKit<br/>Hosted image URL")] --> persist["Save image URL + caption"] --> mongo[("🗄️ MongoDB<br/>Post document")] --> success["✅ 201 · Post created"]
  end

  subgraph ROADMAP["🚀 ROADMAP"]
    direction LR
    planned((Next up))
    planned --> list["📚 List posts"]
    planned --> edit["✏️ Edit posts"]
    planned --> delete["🗑️ Delete posts"]
  end

  classDef client fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E,stroke-width:2px
  classDef api fill:#EEF2FF,stroke:#6366F1,color:#312E81,stroke-width:2px
  classDef media fill:#F5F3FF,stroke:#8B5CF6,color:#4C1D95,stroke-width:2px
  classDef database fill:#ECFDF5,stroke:#10B981,color:#065F46,stroke-width:2px
  classDef error fill:#FEF2F2,stroke:#EF4444,color:#991B1B,stroke-width:2px
  classDef outcome fill:#DCFCE7,stroke:#22C55E,color:#14532D,stroke-width:2px
  classDef future fill:#FFF7ED,stroke:#F97316,color:#9A3412,stroke-width:2px

  class client client
  class endpoint,validation api
  class upload,imagekit,persist media
  class mongo database
  class missing error
  class success outcome
  class planned,list,edit,delete future

  style LIVE fill:#F0FDF4,stroke:#86EFAC,stroke-width:2px,color:#14532D
  style ROADMAP fill:#FAF5FF,stroke:#D8B4FE,stroke-width:2px,color:#581C87
  linkStyle default stroke:#94A3B8,stroke-width:2px
```

| Status | Item |
| :-: | :--- |
| ✅ | Create a post with image + optional caption |
| ✅ | Upload to ImageKit, store URL in MongoDB |
| 🔜 | List posts |
| 🔜 | Edit posts |
| 🔜 | Delete posts |

## 🤝 Contributing

Ideas and improvements are welcome.

1. 🍴 Fork the repo
2. 🌿 Create a branch: `git checkout -b feature/my-idea`
3. 💾 Commit your changes: `git commit -m "Add my idea"`
4. 🚀 Push and open a pull request

<br />

<div align="center">

<sub>Made for moments worth keeping. Keep the feed flowing. ✨</sub>

<br /><br />

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0EA5E9,50:7C3AED,100:EC4899&height=120&section=footer&animation=twinkling" width="100%" alt="" />

</div>
