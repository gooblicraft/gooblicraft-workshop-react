import { useEffect, useRef, useState } from 'react';
import bedroom from '../../assets/showcase/bedroom.jpg';
import kitchen from '../../assets/showcase/kitchen.jpg';
import garden from '../../assets/showcase/garden.jpg';
import './Showcase.css';

const SLIDES = [
  { src: bedroom, alt: 'Cozy bedroom with a typewriter and string lights' },
  { src: kitchen, alt: 'Bright kitchen with a counter and chairs' },
  { src: garden, alt: 'Vegetable and flower garden' },
];
const DELAY = 4000;

const Showcase = () => {
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(0);
  const count = SLIDES.length;
  const step = (n) => setActive((i) => (i + n + count) % count);

  // Restarts the timer after every change, so a click gets the full delay.
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % count), DELAY);
    return () => clearTimeout(timer);
  }, [active, paused, count]);

  const position = (i) => ['center', 'right', 'left'][(i - active + count) % count];

  return (
    <section
      className="showcase"
      aria-label="Addon showcase"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const moved = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
      }}
    >
      <div className="showcase_stage">
        {SLIDES.map((slide, i) => (
          <button key={slide.src} type="button" className={`slide ${position(i)}`} onClick={() => setActive(i)}>
            <img src={slide.src} alt={slide.alt} />
          </button>
        ))}
      </div>
      <div className="showcase_dots">
        {SLIDES.map((slide, i) => (
          <button key={slide.src} type="button" aria-label={`Show slide ${i + 1}`} aria-current={i === active} onClick={() => setActive(i)} />
        ))}
      </div>
    </section>
  );
};

export default Showcase;
