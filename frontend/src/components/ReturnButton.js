import React from "react";
import api from "../api/api";

function ReturnButton({ id, refresh }) {

  const handleReturn = async () => {
    await api.put("/books/" + id); 
    await api.get("/books");
    await api.delete("/books/" + id);  // 🔥 FIXED
    refresh();
  };

  return (
    <button onClick={handleReturn}>
      Return Book
    </button>
  );
}

export default ReturnButton;