import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthProvider";
import { v4 as uuidv4 } from "uuid"; // We'll use this to give each chat a unique ID

// 1. Create the context
const ChatContext = createContext();

// 2. Create the provider component
export const ChatProvider = ({ children }) => {
  const [authUser] = useAuth();
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);

  // Effect to load chats from localStorage when the component mounts or user changes
  useEffect(() => {
    if (authUser) {
      const user = JSON.parse(localStorage.getItem("user"));
      const storedChats = localStorage.getItem(`chatHistory_${user._id}`);
      if (storedChats) {
        setChats(JSON.parse(storedChats));
      } else {
        setChats([]); // Clear chats if none are stored for this user
      }
      setActiveChatId(null); // No active chat on load
    }
  }, [authUser]);

  // Effect to save chats to localStorage whenever they change
  useEffect(() => {
    if (authUser && chats.length > 0) {
      const user = JSON.parse(localStorage.getItem("user"));
      localStorage.setItem(`chatHistory_${user._id}`, JSON.stringify(chats));
    }
  }, [chats, authUser]);

  // Function to start a new chat
  const startNewChat = () => {
    const newChat = {
      id: uuidv4(),
      title: "New Chat",
      messages: [],
      timestamp: Date.now(),
    };
    // Add the new chat to the beginning of the list
    setChats((prevChats) => [newChat, ...prevChats]);
    setActiveChatId(newChat.id);
  };

  // Function to select an existing chat
  const selectChat = (chatId) => {
    setActiveChatId(chatId);
  };

  // Function to add a message to the active chat
  const addMessageToActiveChat = (message, title = null) => {
    setChats((prevChats) =>
      prevChats.map((chat) => {
        if (chat.id === activeChatId) {
          const updatedChat = {
            ...chat,
            messages: [...chat.messages, message],
          };
          // Update title with the first user prompt if it's still "New Chat"
          if (title && chat.title === "New Chat") {
            updatedChat.title = title;
          }
          return updatedChat;
        }
        return chat;
      })
    );
  };

  // ... (after addMessageToActiveChat function)

  // 👇 FIX THIS USE-EFFECT TO HANDLE DELETION OF THE LAST CHAT
  useEffect(() => {
    if (authUser) {
      const user = JSON.parse(localStorage.getItem("user"));
      if (chats.length > 0) {
        localStorage.setItem(`chatHistory_${user._id}`, JSON.stringify(chats));
      } else {
        // If there are no chats left, remove the key from localStorage
        localStorage.removeItem(`chatHistory_${user._id}`);
      }
    }
  }, [chats, authUser]);

  // 👇 ADD THIS NEW FUNCTION TO DELETE A CHAT
  const deleteChat = (chatIdToDelete) => {
    // Filter out the chat that needs to be deleted
    setChats((prevChats) =>
      prevChats.filter((chat) => chat.id !== chatIdToDelete)
    );

    // If the deleted chat was the active one, reset the active chat
    if (activeChatId === chatIdToDelete) {
      setActiveChatId(null);
    }
  };

  const value = {
    chats,
    activeChatId,
    startNewChat,
    selectChat,
    addMessageToActiveChat,
    deleteChat, // 👈 Add this line
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

// 3. Create a custom hook for easy access
export const useChat = () => useContext(ChatContext);
