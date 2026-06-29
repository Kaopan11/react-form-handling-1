import { useState } from "react";
import "./App.css";

function App() {

  const [greetingInputText, setGreetingInputText] = useState("Greeting Message");
  const [greetingText, setGreetingText] = useState("");

  const handleAddClick = () => {
    setGreetingInputText(greetingText);
  };

  return (
    <div className="App">
      <div className="greeting-container">{greetingInputText}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input 
          id="greeting-message" 
          type="text" 
          value={greetingText}
          onChange={(e) => setGreetingText(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button onClick={handleAddClick}>Update text</button>
      </div>
    </div>
  );
}

export default App;
