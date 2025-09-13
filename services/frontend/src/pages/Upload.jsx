import { useState } from "react";
import { api } from "../services/api";

export default function Upload() {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert("Select a file first");
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await api.post("/documents", formData);
      alert(`Uploaded! Document ID: ${res.data.id}`);
    } catch (err) {
      alert("Upload failed");
    }
  };

  return (
    <div>
      <h1>Upload Document</h1>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}
