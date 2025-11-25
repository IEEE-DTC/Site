import { useEffect } from 'react';

/*
  Lightweight global reveal-on-scroll manager.
  Usage: add data-reveal and optionally data-reveal-direction="up|down|left|right" and data-reveal-delay="ms"
  Example: <div data-reveal data-reveal-direction="left" data-reveal-delay="150" />
*/
export const ScrollRevealManager = () => {
  useEffect(() => {
    // Ensure default cursor is restored globally
    document.body.style.cursor = 'auto';

    const elements = new Set<Element>();
    const nodeList = document.querySelectorAll('[data-reveal]');
    nodeList.forEach((el) => elements.add(el));

    const applyInitial = (el: Element) => {
      const direction = (el.getAttribute('data-reveal-direction') || 'up').toLowerCase();
      const delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10);
      let transform = 'translateY(16px)';
      if (direction === 'down') transform = 'translateY(-16px)';
      if (direction === 'left') transform = 'translateX(-24px)';
      if (direction === 'right') transform = 'translateX(24px)';

      (el as HTMLElement).style.opacity = '0';
      (el as HTMLElement).style.transform = transform;
      (el as HTMLElement).style.transition = `opacity 600ms ease, transform 600ms ease`;
      (el as HTMLElement).style.transitionDelay = `${delay}ms`;
    };

    const reveal = (el: Element) => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'translate(0, 0)';
    };

    const reset = (el: Element) => {
      const direction = (el.getAttribute('data-reveal-direction') || 'up').toLowerCase();
      let transform = 'translateY(16px)';
      if (direction === 'down') transform = 'translateY(-16px)';
      if (direction === 'left') transform = 'translateX(-24px)';
      if (direction === 'right') transform = 'translateX(24px)';
      (el as HTMLElement).style.opacity = '0';
      (el as HTMLElement).style.transform = transform;
    };

    elements.forEach(applyInitial);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            reveal(el);
          } else {
            // Reset when leaving viewport
            reset(el);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));

    // Watch for dynamically added nodes
    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.hasAttribute && node.hasAttribute('data-reveal')) {
            applyInitial(node);
            observer.observe(node);
          }
          node.querySelectorAll?.('[data-reveal]').forEach((child) => {
            applyInitial(child);
            observer.observe(child);
          });
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
};

export default ScrollRevealManager;


