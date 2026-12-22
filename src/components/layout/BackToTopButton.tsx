import { HiArrowUp } from "react-icons/hi2";

export function BackToTopButton() {
  function handleBackToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });

    window.requestAnimationFrame(() => {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    });
  }

  return (
    <button className="footer-back-to-top" type="button" onClick={handleBackToTop}>
      <HiArrowUp aria-hidden="true" />
      Back to top
    </button>
  );
}
