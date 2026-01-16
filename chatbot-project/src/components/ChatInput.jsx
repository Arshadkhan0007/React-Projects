import dayjs from 'dayjs';
import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import './ChatInput.css';
 
export function ChatInput({ chatMessages, setChatMessages }) {

  const [inputText, setInputText] = useState("");
  const [isloading, setIsloading] = useState(false);

  function saveInputText(event) {
    // event.target gives you HTML element that invoked this event
    setInputText(event.target.value);
  }

  function saveInputTextWithKeyDown(event) {
    if (event.key === "Enter" && !isloading && inputText !== "") {
      sendMessage();
    } else if (event.key === "Escape") {
      setInputText("");
    }
  }

  async function sendMessage() {

    if (inputText !== "") {

      setInputText("");

      const newChatMessages = [
        ...chatMessages,
        {
          message: inputText,
          sender: "user",
          time: dayjs.valueOf(),
          id: crypto.randomUUID()
        }
      ];
      setChatMessages(newChatMessages);

      setChatMessages([
        ...newChatMessages,
        {
          message: "loading",
          sender: "robot",
          time: dayjs.valueOf(),
          id: crypto.randomUUID()
        }
      ]);
      setIsloading(true);

      const response = await Chatbot.getResponseAsync(inputText);

      setChatMessages([
        ...newChatMessages,
        {
          message: response,
          sender: "robot",
          time: dayjs.valueOf(),
          id: crypto.randomUUID()
        }
      ])
      setIsloading(false);

      setInputText("");
    }
  }

  function resetMessages() {
    setChatMessages([]);
  }

  return (
    <div className="input-field-container">
      <input
        className="input-field"
        placeholder="Send a message to ChatBot"
        size="30"
        onChange={saveInputText}
        onKeyDown={saveInputTextWithKeyDown}
        value={inputText}
      >
      </input> {/* JSX is stricter than HTML */}
      
      <button
        className="send-button"
        onClick={sendMessage}
      >Send</button>

      <button
        className="reset-button"
        onClick={resetMessages}  
      >Reset</button>
    </div>
  );
}
