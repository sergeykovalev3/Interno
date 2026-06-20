"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType } from "react";

import { FacebookIcon } from "@/components/Icons/FacebookIcon/FacebookIcon";
import { InstagramIcon } from "@/components/Icons/InstagramIcon/InstagramIcon";
import { LinkedInIcon } from "@/components/Icons/LinkedInIcon/LinkedInIcon";
import { TwitterIcon } from "@/components/Icons/TwitterIcon/TwitterIcon";
import { Logo } from "@/components/Logo/Logo";
import { siteCopy } from "@/config/copy";
import { services } from "@/data/services";

import styles from "./Footer.module.scss";

const pagesLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Projects", href: "/projects" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact Us", href: "/about#contact" },
];

const servicesLinks = services
  .filter((service) => service.slug !== "interior-work-featured")
  .map((service) => ({
    label: service.title,
    href: `/services/${service.slug}`,
  }));

const contactLinks = [
  {
    label: "55 East Birchwood Ave. Brooklyn, New York 11201",
    href: "https://maps.google.com/?q=55+East+Birchwood+Ave.+Brooklyn,+New+York+11201",
    external: true,
  },
  {
    label: "contact@interno.com",
    href: "mailto:contact@interno.com",
  },
  {
    label: "(123) 456 - 7890",
    href: "tel:+11234567890",
  },
] as const;

const socialLinks: {
  href: string;
  label: string;
  Icon: ComponentType<{ className?: string }>;
}[] = [
  { href: "https://www.facebook.com/", label: "Facebook", Icon: FacebookIcon },
  { href: "https://twitter.com/", label: "Twitter", Icon: TwitterIcon },
  { href: "https://www.linkedin.com/", label: "LinkedIn", Icon: LinkedInIcon },
  {
    href: "https://www.instagram.com/",
    label: "Instagram",
    Icon: InstagramIcon,
  },
];

type FooterColumnProps = {
  title: string;
  links: { label: string; href: string }[];
};

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div className={styles.column}>
      <h2 className={styles.columnTitle}>{title}</h2>
      <ul className={styles.linkList}>
        {links.map((link) => (
          <li key={link.label} className={styles.linkItem}>
            <Link href={link.href} className={styles.footerLink}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const pathname = usePathname();
  const isServicesPage =
    pathname === "/services" ||
    (pathname?.startsWith("/services/") ?? false);

  const footerClassName = [
    styles.footer,
    isServicesPage ? styles.footerPlain : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <footer className={footerClassName} aria-label="Site footer">
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.top}>
            <div className={styles.brand}>
              <div className={styles.brandContent}>
                <Logo />
                <p className={styles.description}>
                  {siteCopy.footer.description}
                </p>
              </div>
              <ul className={styles.socials} aria-label="Social media">
                {socialLinks.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className={styles.socialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.navColumns}>
              <FooterColumn title="Pages" links={pagesLinks} />
              <FooterColumn title="Services" links={servicesLinks} />
              <div className={`${styles.column} ${styles.contactBlock}`}>
                <h2 className={styles.columnTitle}>Contact</h2>
                <ul className={styles.linkList}>
                  {contactLinks.map((link) => (
                    <li key={link.label} className={styles.linkItem}>
                      <a
                        href={link.href}
                        className={`${styles.footerLink} ${styles.contactLink}`}
                        {...("external" in link && link.external
                          ? {
                              target: "_blank",
                              rel: "noopener noreferrer",
                            }
                          : {})}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className={styles.bottom}>
            <hr className={styles.divider} />
            <p className={styles.copyright}>
              Copyright © Interno | Designed by Sergey
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
