import { useState, useMemo } from 'react';
import { situationItems } from '../../data/activities';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function SituationMatch() {
  const [selected, setSelected] = useState(null);
  const [matched, setMatched] = useState({});
  const [wrong, setWrong] = useState(null);
  const [celebrate, setCelebrate] = useState(false);

  const bank = useMemo(() => {
    const all = [];
    situationItems.forEach((s) => {
      s.good.forEach((g) => all.push({ text: g, situation: s.id }));
    });
    return shuffle(all);
  }, []);

  const handlePhraseClick = (phrase) => {
    if (!selected) return;
    const sit = situationItems.find((s) => s.id === selected);
    const already = (matched[selected] || []).includes(phrase.text);
    if (already) return;

    if (sit.good.includes(phrase.text)) {
      const next = { ...matched, [selected]: [...(matched[selected] || []), phrase.text] };
      setMatched(next);
      setWrong(null);
      if (Object.values(next).flat().length === situationItems.reduce((a, s) => a + s.good.length, 0)) {
        setCelebrate(true);
      }
    } else {
      setWrong(phrase.text);
      setTimeout(() => setWrong(null), 600);
    }
  };

  return (
    <section className="activity situation-match">
      <h2 className="activity__title">Practice 5 — Match the situation with the useful phrases</h2>
      <p className="slide__lead">Select a situation, then click the phrases that match.</p>

      <div className="situation-match__grid">
        <div className="situation-match__col">
          {situationItems.map((s) => {
            const done = (matched[s.id] || []).length === s.good.length;
            return (
              <button
                key={s.id}
                className={`situation-card ${selected === s.id ? 'is-selected' : ''} ${done ? 'is-done' : ''}`}
                onClick={() => setSelected(s.id)}
              >
                <span className="situation-card__label">{s.label}</span>
                {done && <span className="situation-card__check">✓</span>}
              </button>
            );
          })}
        </div>

        <div className="situation-match__col">
          {bank.map((p) => {
            const used = Object.values(matched).flat().includes(p.text);
            const isWrong = wrong === p.text;
            return (
              <button
                key={p.text}
                className={`phrase-chip ${used ? 'is-used' : ''} ${isWrong ? 'is-wrong' : ''}`}
                disabled={used || !selected}
                onClick={() => handlePhraseClick(p)}
              >
                {p.text}
              </button>
            );
          })}
        </div>
      </div>

      {celebrate && (
        <div className="celebrate-banner">
          🎉 Great job! You matched every situation with the right phrases.
        </div>
      )}
    </section>
  );
}