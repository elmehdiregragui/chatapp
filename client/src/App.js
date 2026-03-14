import React, { useState } from "react";
import Chat from "./components/Chat";

function App() {

  const [username, setUsername] = useState("");
  const [showChat, setShowChat] = useState(false);

  const joinChat = () => {
    if (username !== "") {
      setShowChat(true);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      
      {!showChat ? (
        <div>
          <h2>Enter your name</h2>

          <input
            type="text"
            placeholder="Your name..."
            onChange={(event) => {
              setUsername(event.target.value);
            }}
          />

          <button onClick={joinChat}>Join Chat</button>

        </div>
      ) : (
        <Chat username={username} />
      )}

    </div>
  );
}

export default App;