import { useState } from 'react';

export default function QuizActivity({ title, questions }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const setAnswer = (qid, value) => setAnswers((a) => ({ ...a, [qid]: value }));

  const isCorrect = (q) => {
    const a = answers[q.id];
    if (q.type === 'mcq' || q.type === 'tf') return a === q.answer;
    if (q.type === 'fill') return (a || '').trim().toLowerCase() === q.answer.toLowerCase();
    return false;
  };

  const score = questions.filter(isCorrect).length;

  return (
    <section className="activity quiz">
      <h2>{title}</h2>
      {questions.map((q, i) => (
        <div key={q.id} className="quiz__q">
          <p className="quiz__prompt">{i + 1}. {q.prompt}</p>
          {q.type === 'mcq' && q.options.map((opt) => (
            <label key={opt} className="quiz__opt">
              <input type="radio" name={q.id} value={opt}
                checked={answers[q.id] === opt}
                onChange={() => setAnswer(q.id, opt)} />
              {opt}
            </label>
          ))}
          {q.type === 'tf' && ['True', 'False'].map((opt) => (
            <label key={opt} className="quiz__opt">
              <input type="radio" name={q.id} value={opt}
                checked={answers[q.id] === opt}
                onChange={() => setAnswer(q.id, opt)} />
              {opt}
            </label>
          ))}
          {q.type === 'fill' && (
            <input className="quiz__input" value={answers[q.id] || ''}
              onChange={(e) => setAnswer(q.id, e.target.value)}
              placeholder="Type your answer…" />
          )}
          {submitted && (
            <p className={`quiz__feedback ${isCorrect(q) ? 'ok' : 'ko'}`}>
              {isCorrect(q) ? '✓ Correct' : `✗ ${q.answer}`}
            </p>
          )}
        </div>
      ))}
      <button className="btn btn--primary" onClick={() => setSubmitted(true)}>Check answers</button>
      {submitted && <p className="quiz__score">Score: {score}/{questions.length}</p>}
    </section>
  );
}