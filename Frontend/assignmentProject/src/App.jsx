import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [images, setImages] = useState([]);
  const [progress, setProgress] = useState(0);

  const fetchImages = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/v1/upload/images");
      setImages(res.data.images || res.data);
    } catch (error) {
      console.log("Error fetching images:", error);
    }
  };


  useEffect(() => {
    fetchImages();
  }, []);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowed = ["image/jpeg", "image/png"];
    if (!allowed.includes(file.type)) {
      return alert("Only JPEG and PNG allowed");
    }


    const formData = new FormData();
    formData.append("image", file);


    try {
      const res = await axios.post(
        "http://localhost:3000/api/v1/upload/upload",
        formData,
        {
          onUploadProgress: (p) =>
            setProgress(Math.round((p.loaded * 100) / p.total)),
          headers: { "Content-Type": "multipart/form-data" },
        }
      );


      setImages([...images, res.data.data]);
      setProgress(0);
    } 


    catch (error) {
      console.log("Upload error:", error);
      setProgress(0);
      alert("Image More than 3MB so it is not allow");
    }
  };



  const deleteImage = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/v1/upload/images/${id}`);
      setImages(images.filter((img) => img.id !== id));
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">

      


      <div className="w-full max-w-md mx-auto bg-white p-4 sm:p-5 rounded-lg shadow-sm border border-gray-200 mb-8">
        <label className="block text-gray-700 mb-2 font-medium text-sm sm:text-base">
          Choose Image
        </label>

        <input
          type="file"
          accept="image/png, image/jpeg"
          onChange={handleUpload}
          className="w-full border border-gray-300 rounded-md p-2 text-sm sm:text-base"
        />

        {progress > 0 && (
          <div className="w-full bg-gray-200 h-2 rounded mt-4">
            <div
              className="bg-blue-500 h-2 rounded"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
                      gap-4 sm:gap-5 max-w-10xl mx-auto w-full">


        {images.map((img) => (
          <div
            key={img.id}
            className="bg-white border border-gray-400 rounded-lg p-3 shadow-sm flex flex-col h-full"
          >
            <img
              src={`data:${img.mimeType};base64,${img.binaryData}`}
              alt="Uploaded"
              className="rounded-md w-full object-cover h-48 sm:h-52 md:h-64 mb-3"
            />

            <button
              onClick={() => deleteImage(img.id)}
              className="bg-red-500 text-white py-2 rounded-md text-sm hover:bg-red-600 w-full"
            >
              Delete
            </button>
          </div>
        ))}

      </div>

    </div>
  );
}

export default App;
