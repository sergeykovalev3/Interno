const SCROLL_LOCK_CLASS = "scroll-lock";
const SCROLLBAR_WIDTH_VAR = "--scrollbar-width";

function measureScrollbarWidth() {
  return window.innerWidth - document.documentElement.clientWidth;
}

export function lockPageScroll() {
  document.documentElement.style.setProperty(
    SCROLLBAR_WIDTH_VAR,
    `${measureScrollbarWidth()}px`,
  );
  document.documentElement.classList.add(SCROLL_LOCK_CLASS);
}

export function unlockPageScroll() {
  document.documentElement.classList.remove(SCROLL_LOCK_CLASS);
  document.documentElement.style.removeProperty(SCROLLBAR_WIDTH_VAR);
}
