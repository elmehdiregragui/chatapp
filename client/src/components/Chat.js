import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function Chat({ username }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (message !== "") {
      const messageData = {
        username: username,
        message: message
      };

      socket.emit("send_message", messageData);
      setMessage("");
    }
  };

  useEffect(() => {
    const receiveMessageHandler = (data) => {
      setMessages((list) => [...list, data]);
    };

    socket.on("receive_message", receiveMessageHandler);

    return () => {
      socket.off("receive_message", receiveMessageHandler);
    };
  }, []);

  return (
    <div>
      <h1>Welcome {username}</h1>

      <input
        type="text"
        placeholder="Write a message"
        value={message}
        onChange={(event) => {
          setMessage(event.target.value);
        }}
      />

      <button onClick={sendMessage}>Send</button>

      <div style={{ marginTop: "20px" }}>
        {messages.map((msg, index) => (
          <p key={index}>
            <strong>{msg.username}</strong> : {msg.message}
          </p>
        ))}
      </div>
    </div>
  );
}

export default Chat;