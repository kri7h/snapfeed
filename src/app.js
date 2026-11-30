const express = require('express')
const multer = require('multer')
const uploadFile = require('./services/storage.service')
const postModel = require('./models/post.model')

const upload = multer({ storage: multer.memoryStorage() })
const app = express()
app.use(express.json())
//NOTE - 1. get the image file from the request
app.post('/create-post', upload.single('image'), async (req, res) => {

    if (!req.file) {
        return res.status(400).json({ message: 'image file is required' })
    }
    try {
        //NOTE - 2. upload it to ImageKit
        const result = await uploadFile(req.file.buffer)
        //NOTE - 3. save in database
        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption
        })
        //NOTE - 4. response
         res.status(201).json({
        message: 'post created successfully',
        post
    })
    }catch (err) {
    console.log(err)
    res.status(500).json({ message: 'something went wrong' })
}
        
   
})

module.exports = app