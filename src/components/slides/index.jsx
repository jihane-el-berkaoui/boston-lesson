import { useState } from 'react';
import MatchActivity from '../activities/MatchActivity';
import QuizActivity from '../activities/QuizActivity';
import UnjumbleActivity from '../activities/UnjumbleActivity';
import SortGroupsActivity from '../activities/SortGroupsActivity';
import VocabTable from '../activities/VocabTable';
import SituationMatch from '../activities/SituationMatch';
import { vocab1, vocab2 } from '../../data/vocabulary';
import {
  neighbourPairs, vocabPairs, quizSlide7, listeningQuestions,
  unjumbleSentences, sortGroups, sortItems,
} from '../../data/activities';

export function TitleSlide() {
  return (
    <div className="slide">
      <p className="slide__lead">A2 Advanced · Unit 4</p>
      <h1>Common Complaints</h1>
      <h2>Lesson 2 — Restaurant Complaints</h2>
    </div>
  );
}

export function ObjectivesSlide() {
  return (
    <div className="slide">
      <h2>Learning Objectives</h2>
      <p className="slide__lead">By the end of the lesson, students will be able to:</p>
      <ul>
        <li>describe problems with products or services</li>
        <li>make complaints politely in shops or restaurants</li>
        <li>ask for help or solutions</li>
        <li>use customer service vocabulary</li>
        <li>role-play customer complaint situations</li>
      </ul>
    </div>
  );
}

export function WarmUpSlide() {
  return (
    <div className="slide">
      <p className="slide__lead">Practice 1 · Warm-Up Revision Activity</p>
      <MatchActivity
        title="Neighbour Complaints: Match the complaints with the responses"
        pairs={neighbourPairs}
      />
    </div>
  );
}

export function DiscussionSlide() {
  const questions = [
    'What problems can people have in restaurants?',
    'Have you ever received cold or bad food in a restaurant?',
    'What do you usually do when there is a problem with your order?',
    'Is it important for waiters to be polite? Why?',
    'How should restaurants respond to customer complaints?',
  ];
  return (
    <div className="slide">
      <h2>Discussion — Restaurant Complaints</h2>
      <ul>{questions.map((q, i) => <li key={i}>{q}</li>)}</ul>
    </div>
  );
}

export function VideoSlide() {
  const transcript = [
    ['Customer', 'Excuse me. Could I tell you something about my food?'],
    ['Waiter', "Of course. What's the problem?"],
    ['Customer', 'My chicken pasta is cold and the chicken looks a little undercooked.'],
    ['Waiter', "I'm very sorry about that. That shouldn't happen. Let me take it back to the kitchen."],
    ['Customer', 'Thank you.'],
    ['Waiter', 'Would you like the same dish again or something different?'],
    ['Customer', "The same dish is fine, but please make sure it's cooked well."],
    ['Waiter', "No problem. I'll tell the chef. Thank you for your patience."],
    ['Customer', 'Thanks for helping.'],
    ['Waiter', 'While you wait, can I offer you a free drink? Maybe a soft drink or some water?'],
    ['Customer', 'A glass of water would be great. Thank you.'],
    ['Waiter', "Of course. I'll bring that right away."],
    ['Waiter', "Here is your new chicken pasta. Could you check if it's okay now?"],
    ['Customer', "Yes, it's hot and tastes good now."],
    ['Waiter', 'Wonderful. We also removed it from your bill.'],
    ['Customer', 'Oh, thank you very much.'],
    ['Waiter', "You're welcome. Enjoy the rest of your meal."],
  ];

  return (
    <div className="slide">
      <h2>Let's watch: Restaurant Complaints</h2>

      <div className="video-split">
        <div className="video-split__text">
          <ul className="transcript-list">
            {transcript.map(([who, line], i) => (
              <li key={i}>
                <strong>{who}:</strong> {line}
              </li>
            ))}
          </ul>
        </div>

        <div className="video-split__media">
          <div className="video-embed">
            <iframe
              title="Restaurant Complaints — Full conversation"
              src="https://www.youtube.com/embed/xrjELw1ZKe8"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Vocab1Slide() {
  return <VocabTable title="New Vocabulary 1" items={vocab1} />;
}

export function Vocab2Slide() {
  return <VocabTable title="New Vocabulary 2" items={vocab2} />;
}

export function Quiz1Slide() {
  return (
    <div className="slide">
      <p className="slide__lead">Practice 2</p>
      <QuizActivity title="Watch again & do the quiz" questions={quizSlide7} />
    </div>
  );
}

export function Match1Slide() {
  return (
    <div className="slide">
      <p className="slide__lead">Practice 2</p>
      <MatchActivity title="Match the words with their definitions" pairs={vocabPairs} />
    </div>
  );
}

export function RolePlaySlide() {
  const lines = [
    ['A-Customer', "Excuse me. I think there's a mistake with my order."],
    ['B-Waiter', "I'm sorry about that. What seems to be the problem?"],
    ['A-Customer', 'I ordered the chicken sandwich, but this looks like beef.'],
    ['B-Waiter', "Let me check your order. You're right. That is beef. I apologize."],
    ['A-Customer', "It's okay. Can I please get the chicken sandwich instead?"],
    ['B-Waiter', "Of course. I'll take this back and bring the correct one right away."],
    ['A-Customer', 'Also, could I get some extra napkins, please?'],
    ['B-Waiter', "Sure. I'll bring napkins with your sandwich."],
    ['A-Customer', 'Is the chicken sandwich spicy?'],
    ['B-Waiter', "No, it's not spicy. It's made with a mild sauce."],
    ['A-Customer', "That sounds good. I'm looking forward to it."],
  ];

  return (
    <div className="slide">
      <h2>Restaurant Problems — Handling Complaints About Food Orders</h2>
      <p className="slide__lead">After watching the video, practise reading it and role-play it.</p>

      <div className="video-split">
        <div className="video-split__text">
          <div className="roleplay-lines">
            {lines.map(([who, text], i) => (
              <div key={i} className={`roleplay-line ${who.startsWith('A') ? 'is-customer' : 'is-waiter'}`}>
                <strong>{who}:</strong> {text}
              </div>
            ))}
          </div>
        </div>

        <div className="video-split__media">
          <div className="video-embed video-embed--short">
            <iframe
              title="Wrong Food Order — Shorts"
              src="https://www.youtube.com/embed/sHpARrjhGj4"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ListeningSlide() {
  return (
    <div className="slide">
      <h2>Listening — Undercooked Steak Surprise</h2>
      <p className="slide__lead">Listen and choose the correct answer.</p>
      <div style={{ background: '#f6f7f9', padding: 12, borderRadius: 10, marginBottom: 16, fontSize: 14 }}>
        <p><strong>Customer:</strong> Excuse me, I ordered my steak medium, but it's almost rare.</p>
        <p><strong>Waiter:</strong> I apologize for that. Would you like me to have it cooked a bit more?</p>
        <p><strong>Customer:</strong> Yes, I would appreciate that. Thank you.</p>
        <p><strong>Waiter:</strong> No problem. I'll take it back to the kitchen right away.</p>
        <p><strong>Customer:</strong> Thanks. While you're at it, could you also bring me some fresh fries?</p>
        <p><strong>Waiter:</strong> Certainly, I'll have everything sorted for you as quickly as possible.</p>
      </div>
      <QuizActivity title="Listening Quiz" questions={listeningQuestions} />
    </div>
  );
}

export function InfographicSlide() {
  const cols = [
    { color: '#c0392b', title: '1. APOLOGIZING', sub: 'The staff apologizes for the problem.',
      expr: ["I'm very sorry for the inconvenience.", 'I apologize for the mistake.', "That's our fault.", "I'm sorry we didn't meet your expectations.", 'Please accept our apologies.'] },
    { color: '#2e7d32', title: '2. ACCEPTING AN APOLOGY', sub: 'The customer accepts the apology.',
      expr: ["That's okay.", 'Thank you.', 'I appreciate your apology.', "It's alright.", 'No worries.'] },
    { color: '#6a3fb5', title: '3. REFUSING AN APOLOGY', sub: 'The customer is not satisfied and does not accept yet.',
      expr: ["I'm still not happy with this.", "That's not acceptable.", "I don't think that's enough.", 'I would like a better solution.', "I'm disappointed."] },
  ];
  return (
    <div className="slide">
      <p className="slide__lead">New Language</p>
      <h2>Apologies in a Restaurant — Complaints & Resolutions</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 16 }}>
        {cols.map((c) => (
          <div key={c.title} style={{ border: `2px solid ${c.color}`, borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ background: c.color, color: '#fff', padding: 10 }}>
              <strong>{c.title}</strong>
              <div style={{ fontSize: 12, opacity: 0.9 }}>{c.sub}</div>
            </div>
            <div style={{ padding: 10 }}>
              <div style={{ fontWeight: 700, color: c.color, fontSize: 12, marginBottom: 6 }}>USEFUL EXPRESSIONS</div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13 }}>
                {c.expr.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function UnjumbleSlide() {
  return (
    <div className="slide">
      <p className="slide__lead">Practice 3</p>
      <UnjumbleActivity sentences={unjumbleSentences} />
    </div>
  );
}

export function SortSlide() {
  return (
    <div className="slide">
      <p className="slide__lead">Practice 4</p>
      <SortGroupsActivity groups={sortGroups} items={sortItems} />
    </div>
  );
}

export function SituationsSlide() {
  return (
    <div className="slide">
      <p className="slide__lead">Practice 5</p>
      <SituationMatch />
    </div>
  );
}

export function WritingSlide() {
  const [text, setText] = useState('');
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const inRange = words >= 40 && words <= 60;

  return (
    <div className="slide">
      <p className="slide__lead">Writing</p>
      <h2>Write a short complaint email</h2>
      <p>You had a problem at a restaurant last weekend. Write a short complaint email to the restaurant manager.</p>

      <div className="writing__include">
        <strong>Include:</strong>
        <ul>
          <li>where you went</li>
          <li>what the problem was</li>
          <li>what the waiter did</li>
          <li>what you want the restaurant to do</li>
        </ul>
      </div>

      <p className="writing__hint"><strong>Use 40–60 words.</strong> You can use these expressions:</p>
      <ul className="writing__expressions">
        <li>I visited your restaurant on…</li>
        <li>There was a problem with…</li>
        <li>The food was…</li>
        <li>The waiter…</li>
        <li>I would like…</li>
      </ul>

      <textarea
        className="writing__input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your email here…"
        rows={8}
      />
      <div className={`writing__counter ${inRange ? 'is-ok' : ''}`}>
        {words} words {inRange ? '✓' : '(target 40–60)'}
      </div>
    </div>
  );
}

export function ReflectionSlide() {
  const [word, setWord] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (word.trim()) setSent(true);
  };

  return (
    <div className="slide reflection-slide">
      <h2>What is a new word / expression you have learnt today?</h2>
      <p className="slide__lead">Take a moment to reflect and share.</p>

      {!sent ? (
        <form className="reflection-form" onSubmit={submit}>
          <input
            className="reflection-input"
            value={word}
            onChange={(e) => setWord(e.target.value)}
            placeholder="Type a new word or expression…"
            aria-label="New word or expression"
          />
          <button className="btn btn--primary" type="submit">Share</button>
        </form>
      ) : (
        <div className="reflection-thanks">
          <p>Thanks! 🌟</p>
          <p className="reflection-word">“{word}”</p>
        </div>
      )}
    </div>
  );
}