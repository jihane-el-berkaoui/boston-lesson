import { useState } from 'react';

function speak(word) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(word);
  utter.lang = 'en-US';
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

export default function VocabTable({ title, items }) {
  const [speaking, setSpeaking] = useState(null);

  const handleSpeak = (word) => {
    setSpeaking(word);
    speak(word);
    setTimeout(() => setSpeaking(null), 1200);
  };

  return (
    <div className="slide">
      <p className="slide__lead">New Vocabulary</p>
      <h2>{title}</h2>
      <table className="vocab-table">
        <thead>
          <tr>
            <th>Word / Phrase</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => (
            <tr key={it.word}>
              <td className="word-cell">
                <button
                  className="speak-btn"
                  onClick={() => handleSpeak(it.word)}
                  aria-label={`Listen to ${it.word}`}
                  title="Listen"
                >
                  {speaking === it.word ? '🔊' : '🔈'}
                </button>
                {it.word}
              </td>
              <td>{it.meaning}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}