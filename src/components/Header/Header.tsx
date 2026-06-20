"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { Logo } from "@/components/Logo/Logo";

import { lockPageScroll, unlockPageScroll } from "@/utils/scrollLock";

import styles from "./Header.module.scss";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
] as const;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const headerBarRef = useRef<HTMLDivElement>(null);

  const openMenu = () => {
    lockPageScroll();
    setIsMenuOpen(true);
  };

  const closeMenu = () => {
    unlockPageScroll();
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    if (isMenuOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const headerBar = headerBarRef.current;
    const header = headerRef.current;

    if (!headerBar || !header) {
      return;
    }

    const updateHeaderHeight = () => {
      header.style.setProperty(
        "--header-height",
        `${headerBar.offsetHeight}px`,
      );
    };

    updateHeaderHeight();

    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(headerBar);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    return () => {
      unlockPageScroll();
    };
  }, []);

  const mobileMenu = (
    <div
      id="header-mobile-menu"
      className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ""}`}
      aria-hidden={!isMenuOpen}
    >
      <nav className={styles.mobileMenuNav} aria-label="Mobile navigation">
        <ul className={styles.mobileMenuList}>
          {navLinks.map(({ href, label }) => (
            <li key={label} className={styles.mobileMenuItem}>
              <a
                className={styles.mobileMenuLink}
                href={href}
                onClick={closeMenu}
                tabIndex={isMenuOpen ? 0 : -1}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );

  return (
    <header ref={headerRef} className={styles.header}>
      <div ref={headerBarRef} className={styles.headerBar}>
        <div className="container">
          <div className={styles.wrapper}>
            <Logo />
            <nav className={styles.menu} aria-label="Main navigation">
              <ul className={styles.menuList}>
                {navLinks.map(({ href, label }) => (
                  <li key={label} className={styles.menuItem}>
                    <a className={styles.menuLink} href={href}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={styles.burgerButton}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                aria-controls="header-mobile-menu"
                onClick={toggleMenu}
              >
                <span className={styles.burgerBar} />
                <span className={styles.burgerBar} />
                <span className={styles.burgerBar} />
              </button>
            </nav>
          </div>
        </div>
      </div>
      {isMounted ? createPortal(mobileMenu, document.body) : null}
    </header>
  );
}
