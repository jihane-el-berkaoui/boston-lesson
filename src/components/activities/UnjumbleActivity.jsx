import { useState } from 'react';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function UnjumbleActivity({ sentences }) {
  const [state, setState] = useState(() =>
    sentences.map((s) => ({ id: s.id, words: shuffle(s.words), picked: [], correct: s.words }))
  );

  const pick = (sid, word, idx) => {
    setState((st) => st.map((s) => s.id !== sid ? s : {
      ...s, picked: [...s.picked, word], words: s.words.filter((_, i) => i !== idx),
    }));
  };

  const undo = (sid, word, idx) => {
    setState((st) => st.map((s) => s.id !== sid ? s : {
      ...s, words: [...s.words, word], picked: s.picked.filter((_, i) => i !== idx),
    }));
  };

  const isDone = (s) => s.picked.length === s.correct.length;
  const isOk = (s) => isDone(s) && s.picked.join(' ') === s.correct.join(' ');

  return (
    <section className="activity unjumble">
      <h2>Complaining at a restaurant — Unjumble</h2>
      {state.map((s) => (
        <div key={s.id} className={`unjumble__row ${isDone(s) ? (isOk(s) ? 'ok' : 'ko') : ''}`}>
          <div className="unjumble__picked">
            {s.picked.map((w, i) => (
              <button key={i} className="word" onClick={() => undo(s.id, w, i)}>{w}</button>
            ))}
            {s.picked.length === 0 && <span className="placeholder">Click words to build the sentence…</span>}
          </div>
          <div className="unjumble__pool">
            {s.words.map((w, i) => (
              <button key={i} className="word" onClick={() => pick(s.id, w, i)}>{w}</button>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}