import { useEffect, useRef } from 'react';

// Everything on the home page that fades up as it comes into view.
const TARGETS = '.hero_content > *, .need_know > div, .showcase_stage, .showcase_dots, .faq > *, .start h2, .start_actions a, .start_image, .footer > *';

export default function useEntrance() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = ref.current.querySelectorAll(TARGETS);

    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, i) => {
          observer.unobserve(target);
          target.style.opacity = '';
          target.animate(
            [{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }],
            { duration: 600, delay: i * 110, easing: 'ease-out', fill: 'backwards' },
          );
        });
    }, { threshold: 0.1 });

    items.forEach((item) => {
      item.style.opacity = '0';
      observer.observe(item);
    });

    return () => {
      observer.disconnect();
      items.forEach((item) => (item.style.opacity = ''));
    };
  }, []);

  return ref;
}
