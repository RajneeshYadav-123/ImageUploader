let images=[];

function addImage(img){
    images.push(img);
}

function getAllImages(){
    return images;
}

function deleteImage(id){
    images=images.filter(img=>img.id!==id);
}

module.exports={
    addImage,
    getAllImages,
    deleteImage
};



