import { useState, useEffect } from 'react';
import { slides } from '../data/slides';

export default function Reader() {
  const [index, setIndex] = useState(() => {
    const saved = Number(localStorage.getItem('bec_lesson_index'));
    if (!Number.isInteger(saved) || saved < 0 || saved >= slides.length) return 0;
    return saved;
  });
  const [showTeacherCue, setShowTeacherCue] = useState(false);
  const [showInsight, setShowInsight] = useState(false);
  const [showFullscreenNudge, setShowFullscreenNudge] = useState(false);

  useEffect(() => {
    localStorage.setItem('bec_lesson_index', index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [index]);

  useEffect(() => {
    const timer = setTimeout(() => setShowFullscreenNudge(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const goNext = () => setIndex((i) => Math.min(i + 1, slides.length - 1));
  const goPrev = () => setIndex((i) => Math.max(i - 1, 0));

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  };

  const Current = slides[index].component;
  const slide = slides[index];
  const counter = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;

  return (
    <>
      <header className="bec-header">
        <div className="bec-brand">
          <span className="bec-brand__logo">◆</span>
          Boston English Center
        </div>

        <nav className="bec-nav" aria-label="Slide navigation">
          <button className="bec-nav__btn" onClick={goPrev} disabled={index === 0}>
            ‹ PREVIOUS
          </button>
          <span className="bec-counter" aria-live="polite">{counter}</span>
          <button className="bec-nav__btn bec-nav__btn--next" onClick={goNext} disabled={index === slides.length - 1}>
            NEXT SLIDE ›
          </button>
        </nav>

        <button className="bec-cta">Créez votre école</button>
      </header>

      <div className="bec-subheader">
        <nav className="bec-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span className="sep">›</span>
          <a href="/free-english-materials/">Free English Materials</a>
          <span className="sep">›</span>
          <span className="current">U4 - Common Complaints</span>
        </nav>
        <h1 className="bec-title">Restaurant Complaints: Common Complaints</h1>
      </div>

      {showFullscreenNudge && (
        <div className="fullscreen-nudge" role="dialog" aria-label="Fullscreen suggestion">
          <p>Switch to fullscreen for a cleaner reading view?</p>
          <button onClick={() => { document.documentElement.requestFullscreen?.(); setShowFullscreenNudge(false); }}>
            Enter full screen
          </button>
          <button onClick={() => setShowFullscreenNudge(false)}>Stay in this view</button>
        </div>
      )}

      <div className="bec-layout">
        <main className="bec-main">
          <div className="bec-toolbar">
            <button
              className={`toolbar__btn ${showTeacherCue ? 'is-active' : ''}`}
              onClick={() => setShowTeacherCue((v) => !v)}
            >
              Teacher Cue
            </button>
            <button
              className={`toolbar__btn ${showInsight ? 'is-active' : ''}`}
              onClick={() => setShowInsight((v) => !v)}
            >
              Instructional Insight
            </button>
            <button className="toolbar__btn" onClick={toggleFullscreen}>
              Switch to fullscreen
            </button>
          </div>

          {showTeacherCue && (
            <div className="teacher-panel">
              <strong>Teacher Cue</strong>
              {slide.teacherCue || 'Introduce the topic and read the subheading to motivate students.'}
            </div>
          )}
          {showInsight && (
            <div className="teacher-panel">
              <strong>Instructional Insight</strong>
              {slide.insight || 'Guide students to notice the target language before practising it.'}
            </div>
          )}

          <Current onNext={goNext} />
        </main>

        <aside className="bec-side" aria-label="Slide navigation panel">
          <div className="bec-side__eyebrow">Level A2 Advanced · Unit 4</div>
          <div className="bec-side__title">☰ Slide Navigation</div>
          <ul className="bec-side__list">
            {slides.map((s, i) => (
              <li key={s.id}>
                <button
                  className={`bec-side__item ${i === index ? 'is-current' : ''}`}
                  onClick={() => setIndex(i)}
                >
                  <span className="bec-side__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="bec-side__meta">
                    <span className="bec-side__label-top">SLIDE {i + 1}</span>
                    <span className="bec-side__label">{s.label}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}