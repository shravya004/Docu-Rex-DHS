import React, { useState, useEffect } from 'react';
import { api } from "../services/api";

export default function Notifications() {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    const res = await api.get("/notifications");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div>
      <h1>Notifications</h1>
      {notes.map(n => (
        <div key={n.id}>{n.message} {n.is_read ? "(Read)" : "(Unread)"}</div>
      ))}
    </div>
  );
}
