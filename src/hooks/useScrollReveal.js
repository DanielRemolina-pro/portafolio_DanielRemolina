import { useEffect } from "react";

// Elementos que aparecen con animación al hacer scroll
const SELECTOR = [
  ".section-heading",
  ".about-card",
  ".stat-card",
  ".skill-card",
  ".project-card",
  ".education-card",
  ".education-note",
  ".contact-card",
].join(",");

const MAX_STAGGER = 5; // máximo de elementos escalonados por grupo
const STAGGER_MS = 90; // retraso entre elementos hermanos

function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(SELECTOR);
    if (!elements.length) return;

    // Si el usuario prefiere menos movimiento, no animamos nada
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Retraso escalonado entre tarjetas hermanas (ej. las 3 tarjetas de proyectos)
    const counters = new Map();
    elements.forEach((el) => {
      const index = counters.get(el.parentElement) ?? 0;
      counters.set(el.parentElement, index + 1);
      el.style.setProperty(
        "--reveal-delay",
        `${Math.min(index, MAX_STAGGER) * STAGGER_MS}ms`
      );
      el.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target); // se anima una sola vez
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      elements.forEach((el) => {
        el.classList.remove("reveal", "is-visible");
        el.style.removeProperty("--reveal-delay");
      });
    };
  }, []);
}

export default useScrollReveal; 