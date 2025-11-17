const express=require("express");
const router=express.Router();
const {
    imageUploading,
    getImages,
    deleteImage
} = require("../Controllers/images");

const fileUpload = require("express-fileupload");

router.use(
    fileUpload({
        useTempFiles: false
    })
);

router.post("/upload",imageUploading);
router.get("/images",getImages);
router.delete("/images/:id",deleteImage);

module.exports=router;
