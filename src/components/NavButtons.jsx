export default function NavButtons({ onPrev, onNext, canPrev, canNext }) {
  return (
    <nav className="reader__nav" aria-label="Slide navigation">
      <button className="btn btn--ghost" onClick={onPrev} disabled={!canPrev}>
        Previous
      </button>
      <button className="btn btn--primary" onClick={onNext} disabled={!canNext}>
        Next Slide
      </button>
    </nav>
  );
}