import React, { createContext, useContext } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const SocketContext = createContext(null);

export function SocketProvider({ children }) {
  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  return useContext(SocketContext);
}

export default SocketContext;