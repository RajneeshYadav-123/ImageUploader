const path=require("path");
const fs=require("fs");
const {randomUUID}=require("crypto");
const ImageStore=require("../Models/image");

const allowedTypes=["image/jpeg","image/png"];
const MAX_SIZE=3*1024*1024;  

exports.imageUploading=async(req,res)=>{
    try {
        if (!req.files || !req.files.image) {
            return res.status(400).json({
                success: false,
                message: "Koi image upload nahi hua"
            });
        }
        const imageFile=req.files.image;
        console.log("Uploaded image:", imageFile);

        if (imageFile.size>MAX_SIZE) {
            return res.status(400).json({
                success: false,
                message: "Image size 3 MB se zyada nahi hona chahiye"
            });
        }

        if (!allowedTypes.includes(imageFile.mimetype)) {
            return res.status(400).json({
                success: false,
                message: "Sirf JPEG aur PNG image upload hogi"
            });
        }

        const fileData = imageFile.data.toString("base64");

        const newImage = {
            id: randomUUID(),
            filename: imageFile.name,
            mimeType: imageFile.mimetype,
            binaryData: fileData
        };

        ImageStore.addImage(newImage);

        return res.json({
            success: true,
            message: "Image uploaded successfully",
            data: newImage
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


exports.getImages=async(req, res) => {
    try {
        const allImages = ImageStore.getAllImages();

        res.json({
            success: true,
            images: allImages
        });
    }


    catch (err) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch images"
        });
    }
};


exports.deleteImage=async(req, res) => {
    try {
        const {id}=req.params;

        ImageStore.deleteImage(id);
        res.json({
            success: true,
            message: "Image deleted successfully"
        });
    }

    catch(err){
        return res.status(500).json({
            success: false,
            message: "Failed to delete image"
        });
    }
};
