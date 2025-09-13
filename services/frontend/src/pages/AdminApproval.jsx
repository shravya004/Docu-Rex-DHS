import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function AdminApproval() {
  const [documents, setDocuments] = useState([]);

  const fetchDocs = async () => {
    const res = await api.get("/documents"); // backend endpoint to list all documents
    setDocuments(res.data);
  };

  const approveDoc = async (id) => {
    try {
      await api.patch(`/documents/${id}/approve`);
      alert("Document approved");
      fetchDocs();
    } catch {
      alert("Approval failed");
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  return (
    <div>
      <h1>Admin Approval</h1>
      {documents.map(doc => (
        <div key={doc.id}>
          <span>{doc.filename} - {doc.status}</span>
          {doc.status === "pending" && <button onClick={() => approveDoc(doc.id)}>Approve</button>}
        </div>
      ))}
    </div>
  );
}
