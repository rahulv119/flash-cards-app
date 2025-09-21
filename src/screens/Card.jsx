import React, { useState } from "react";
import "./FlashCard.css";

export default function FlashCard({ question, answer }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flashcard-container" onClick={() => setFlipped(!flipped)}>
      <div className={`flashcard-inner ${flipped ? "flipped" : ""}`}>
        <div className="flashcard-front">
          {question}
        </div>
        <div className="flashcard-back">
          {answer}
        </div>
      </div>
    </div>
  );
}
