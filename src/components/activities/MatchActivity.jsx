import { useState } from 'react';

export default function MatchActivity({ title, pairs, onComplete }) {
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matches, setMatches] = useState({});
  const [wrong, setWrong] = useState(null);

  const handleRightClick = (rightId) => {
    if (!selectedLeft) return;
    const correct = pairs.find((p) => p.id === selectedLeft).match === rightId;
    if (correct) {
      const next = { ...matches, [selectedLeft]: rightId };
      setMatches(next);
      setSelectedLeft(null);
      if (Object.keys(next).length === pairs.length) onComplete?.();
    } else {
      setWrong(rightId);
      setTimeout(() => setWrong(null), 600);
    }
  };

  return (
    <section className="activity">
      <h2 className="activity__title">{title}</h2>
      <div className="match">
        <div className="match__col">
          {pairs.map((p) => (
            <button key={p.id}
              className={`match__item ${selectedLeft === p.id ? 'is-selected' : ''} ${matches[p.id] ? 'is-matched' : ''}`}
              disabled={!!matches[p.id]}
              onClick={() => setSelectedLeft(p.id)}>
              {p.left}
            </button>
          ))}
        </div>
        <div className="match__col">
          {pairs.map((p) => (
            <button key={p.id}
              className={`match__item ${wrong === p.match ? 'is-wrong' : ''} ${Object.values(matches).includes(p.match) ? 'is-matched' : ''}`}
              disabled={Object.values(matches).includes(p.match)}
              onClick={() => handleRightClick(p.match)}>
              {p.right}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}