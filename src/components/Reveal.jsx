import { useEffect, useRef } from 'react';

export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.classList.add('is-pre');
    const io = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) { el.classList.remove('is-pre'); io.disconnect(); }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={'reveal ' + className} style={delay ? { transitionDelay: delay + 'ms' } : undefined} {...rest}>{children}</Tag>;
}
