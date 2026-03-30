const express = require("express");
const multer = require("multer");
const imagekit = require("./services/storage.services");
const postModel = require("./modules/post.model");
const cors = require('cors')
const app = express();
app.use(cors())
app.use(express.json());
const upload = multer({ storage: multer.memoryStorage() });




app.post('/create-post', upload.single('img'), async (req, res) => {

  try {
    const result = await imagekit.upload({
      file: req.file.buffer, // buffer
      fileName: req.file.originalname,
      folder: "/uploads"
    });

    const post = await postModel.create({
      img : result.url,
      caption: req.body.caption
    })

    res.json({
      success: true,
      url: result,
      post
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }

});

app.get('/post',async(req,res)=>{
  
  const posts = await postModel.find()

 return res.status(200).json({
  message:'posts fatched successfully',
  posts
 })
})

module.exports = app;