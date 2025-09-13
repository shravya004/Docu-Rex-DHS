import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [docs, setDocs] = useState([]);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [userId, setUserId] = useState(1); // demo user id

  useEffect(() => {
    fetchDocs();
  }, []);

  const fetchDocs = async () => {
    const res = await axios.get("http://localhost:3000/documents");
    setDocs(res.data);
  };

  const uploadDoc = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("userId", userId);
    formData.append("file", file);

    await axios.post("http://localhost:3000/documents", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    setTitle("");
    setFile(null);
    fetchDocs();
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <h1>Docu-Rex Documents</h1>

      <form onSubmit={uploadDoc}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />
        <button type="submit">Upload</button>
      </form>

      <h2>Uploaded Documents</h2>
      <ul>
        {docs.map((doc) => (
          <li key={doc.id}>
            {doc.title} — uploaded by {doc.user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
