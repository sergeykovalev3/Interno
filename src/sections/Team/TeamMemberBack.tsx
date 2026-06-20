import type { ComponentType } from "react";

import { FacebookIcon } from "@/components/Icons/FacebookIcon/FacebookIcon";
import { InstagramIcon } from "@/components/Icons/InstagramIcon/InstagramIcon";
import { LinkedInIcon } from "@/components/Icons/LinkedInIcon/LinkedInIcon";
import { TwitterIcon } from "@/components/Icons/TwitterIcon/TwitterIcon";

import styles from "./Team.module.scss";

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

type TeamMemberBackProps = {
  name: string;
  role: string;
  phone: string;
  email: string;
};

export function TeamMemberBack({ name, role, phone, email }: TeamMemberBackProps) {
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, "")}`;

  return (
    <div className={styles.flipCardBackInner}>
      <div className={styles.infoCardContent}>
        <div className={styles.profile}>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.role}>{role}</p>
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
        <div className={styles.contacts}>
          <a href={phoneHref} className={styles.contactLink}>
            {phone}
          </a>
          <a href={`mailto:${email}`} className={styles.contactLink}>
            {email}
          </a>
        </div>
      </div>
    </div>
  );
}
