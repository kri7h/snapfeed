const express = require("express");
const multer = require("multer");
const { uploadFile, deleteFile } = require("./services/storage.service");
const postModel = require("./models/post.model");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max
  },
  fileFilter: (req, file, callback) => {
    if (file.mimetype.startsWith("image/")) {
      callback(null, true);
    } else {
      callback(new Error("Only image files are allowed!"), false);
    }
  },
});
const app = express();
app.use(express.json());

//NOTE - 1. get the image file from the request

app.post("/create-post", upload.single("image"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "image file is required" });
  }
  try {
    //NOTE - 2. upload it to ImageKit
    const result = await uploadFile(req.file.buffer);
    //NOTE - 3. save in database
    const post = await postModel.create({
      fileId: result.fileId,
      image: result.url,
      caption: req.body.caption,
    });
    //NOTE - 4. response
    res.status(201).json({
      message: "post created successfully",
      post,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "something went wrong" });
  }
});
app.get("/posts", async (req, res) => {
  try {
    //NOTE 1. Get posts from the DB, newest first
    const posts = await postModel.find({}).sort({ createdAt: -1 }); //NOTE Use { _id: -1 } if you don't have timestamps enabled

    //NOTE 2. Send the fetched posts back with status 200
    res.status(200).json({
      posts,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "something went wrong" });
  }
});
app.get("/posts/:id", async (req, res) => {
  try {
    const post = await postModel.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "post not found" });
    }
    res.status(200).json({
      post,
    });
  } catch (err) {
    console.log(err);
    if (err.name === "CastError") {
      return res.status(404).json({ message: "invalid post id" });
    }
    res.status(500).json({ message: "something went wrong" });
  }
});

app.patch("/posts/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const caption = req.body.caption;

    if (caption === undefined) {
      return res.status(400).json({ message: "Caption is required" });
    }

    const updatedPost = await postModel.findByIdAndUpdate(
      id,
      { caption: caption },
      { new: true, runValidators: true },
    );

    if (!updatedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({
      message: "Post updated successfully",
      post: updatedPost,
    });
  } catch (err) {
    console.log(err);
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid post id" });
    }
    res.status(500).json({ message: "Something went wrong" });
  }
});

app.delete("/posts/:id", async (req, res) => {
  // const post = postModel.filter(({ _id }) => _id !== req.params.id);
  const post = await postModel.findByIdAndDelete(req.params.id);
  if (!post) {
    return res.status(404).json({
      messgae: "Post not found",
    });
  }
  await deleteFile(post.fileId);
  res.status(200).json({
    message: "Post deleted sucessfully",
  });
});

module.exports = app;
