import React, { useState, useEffect } from "react";

function Join({ setUsername }) {
  const [name, setName] = useState("");

  useEffect(() => {
    const savedName = localStorage.getItem("username");
    if (savedName) {
      setName(savedName);
      setUsername(savedName);
    }
  }, [setUsername]);

  const handleJoin = () => {
    if (name.trim() === "") return;

    localStorage.setItem("username", name.trim());
    setUsername(name.trim());
  };

  return (
    <div>
      <h2>Join Chat</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleJoin}>Join</button>
    </div>
  );
}

export default Join;