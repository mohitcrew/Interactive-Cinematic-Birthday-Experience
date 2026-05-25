import { useEffect, useState } from 'react';

export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observers = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .map((element) => {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) setActive(element.id);
          },
          { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 },
        );
        observer.observe(element);
        return observer;
      });
    return () => observers.forEach((observer) => observer.disconnect());
  }, [ids]);

  return active;
}
