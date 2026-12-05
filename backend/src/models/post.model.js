const mongoose = require("mongoose");
const postSchema = new mongoose.Schema(
  {
    image: {
      type: String,
      required: true,
    },
    fileId: {
      type: String,
      required: true,
    },
    caption: {
      type: String,
      trim: true,
      maxlength: 220,
    },
    { timestamps: true },
  },
);
module.exports = mongoose.model("post", postSchema);
