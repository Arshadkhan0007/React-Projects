import { useEffect, useState } from 'react';
import { ChatInput } from './components/ChatInput';
import { Chatbot } from 'supersimpledev';
import ChatMessages from './components/ChatMessages';
import './App.css';


function App() {

  const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem("messages")) || []);

  useEffect(() => {
    Chatbot.addResponses({
      "goodbye": "Goodbye, Have a nice day!",
      "give a random id": () => `Sure! Here's a unique ID: ${crypto.randomUUID()}`
    })
  }, []);

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(chatMessages));
  }, [chatMessages]);

  return (
    <div className="app-container">

      {chatMessages.length === 0 && <div className="welcome-text"> Welcome to the chatbot project! Send a message using the textbox below </div>}

      <ChatMessages
        chatMessages={chatMessages}
      />

      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App
