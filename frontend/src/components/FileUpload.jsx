import { useState } from "react";
import axios from "axios";

function FileUpload() {

  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState("");

  const handleUpload = async () => {

    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {

      const response = await axios.post(
        "http://localhost:8000/upload",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },

          onUploadProgress: (event) => {

            const percent = Math.round((event.loaded * 100) /
                event.total);

            setProgress(percent);
          },
        }
      );

      setText(response.data.text);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full max-w-xl">

      <div
        className="
          border-2 border-dashed
          rounded-xl
          p-10
          text-center
        "
      >

        <input
          type="file"
          onChange={(e) =>
            setFile(e.target.files[0])
          }
        />

      </div>

      <button
        onClick={handleUpload}
        className="
          bg-blue-500
          text-white
          px-5
          py-2
          rounded
          mt-4
        "
      >
        Upload
      </button>

      {progress > 0 && (
        <p className="mt-4">
          Upload Progress: {progress}%
        </p>
      )}

      {text && (
        <div
          className="
            mt-6
            p-5
            border
            rounded-xl
          "
        >
          <h2 className="font-bold mb-2">
            Extracted Text
          </h2>

          <p>{text}</p>
        </div>
      )}

    </div>
  );
}

export default FileUpload;