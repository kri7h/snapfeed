const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadFile(buffer) {
  const result = await client.files.upload({
    file: await toFile(Buffer.from(buffer), "file"),
    fileName: "post_" + Date.now(),
  });
  return result;
}
async function deleteFile(fileId) {
  try {
    await client.files.delete(fileId);
    return { success: true, fileId };
  } catch (error) {
    console.error("Error deleting file from ImageKit:", error);
    throw error;
  }
}

module.exports = { uploadFile, deleteFile };
