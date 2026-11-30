const ImageKit = require('@imagekit/nodejs')
const { toFile } = require('@imagekit/nodejs')

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(buffer) {
    const result = await client.files.upload({
        file: await toFile(Buffer.from(buffer), 'file'),
        fileName: 'post_' + Date.now()
    })
    return result
}


module.exports = uploadFile