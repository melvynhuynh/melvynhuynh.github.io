// Play each project video only while it is on screen, unless the visitor prefers reduced motion.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.play().catch(() => {});
        } else {
          target.pause();
        }
      });
    },
    { threshold: 0.25 }
  );

  document.querySelectorAll(".project-videos video").forEach((video) => observer.observe(video));
}
