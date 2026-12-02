import { useState } from "react";
import "./Style.css";
import quotes from "./quotes";

function Home() {
  // Store the currently selected quote
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);

  // Generate a random quote
  const handleClick = () => {
    const random = Math.floor(Math.random() * quotes.length);
    const newQuote = quotes[random];

    setCurrentQuote(newQuote);
  };

  return (
    <div>
      <div className="container">
        <div className="header">
          <h2>Quote Generator</h2>
        </div>

        <div className="main-content">
          <div className="text-area">
            <span className="quote">{currentQuote.quote}</span>
          </div>

          <div className="person">{currentQuote.person}</div>

          <div className="button-area">
            <button id="new-quote" onClick={handleClick}>
              New Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
