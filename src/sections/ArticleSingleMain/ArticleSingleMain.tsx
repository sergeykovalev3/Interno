import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";

import { ArticleTagChip } from "@/components/ArticleTagChip/ArticleTagChip";
import { FacebookIcon } from "@/components/Icons/FacebookIcon/FacebookIcon";
import { InstagramIcon } from "@/components/Icons/InstagramIcon/InstagramIcon";
import { LinkedInIcon } from "@/components/Icons/LinkedInIcon/LinkedInIcon";
import { TwitterIcon } from "@/components/Icons/TwitterIcon/TwitterIcon";
import type { Article } from "@/data/articles";
import {
  articleCategories,
  articleTagCloud,
} from "@/data/articles";
import { ArticleSingleQuote } from "@/sections/ArticleSingleQuote/ArticleSingleQuote";

import styles from "./ArticleSingleMain.module.scss";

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

type ArticleSingleMainProps = {
  article: Article;
};

export function ArticleSingleMain({ article }: ArticleSingleMainProps) {
  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          {article.titleLines.map((line) => (
            <span key={line} className={styles.titleLine}>
              {line}
            </span>
          ))}
        </h1>
        <div className={styles.meta}>
          <time className={styles.date} dateTime={article.dateTime}>
            {article.date}
          </time>
          <p className={styles.breadcrumbs}>{article.breadcrumbs}</p>
        </div>
        <div className={styles.heroWrap}>
          <Image
            src={article.imageSrc}
            alt={article.title}
            width={article.imageWidth}
            height={article.imageHeight}
            sizes="(max-width: 768px) 70vw, 800px"
            className={styles.heroImage}
            priority
          />
        </div>
        <div className={styles.taxonomy}>
          <section className={styles.tagsBlock} aria-labelledby="article-categories">
            <h2 id="article-categories" className={styles.blockTitle}>
              Categories
            </h2>
            <div className={styles.tagCloud}>
              {articleCategories.map((category) => (
                <ArticleTagChip key={category.label} tag={category} />
              ))}
            </div>
          </section>
          <section className={styles.tagsBlock} aria-labelledby="article-tags">
            <h2 id="article-tags" className={styles.blockTitle}>
              Tags
            </h2>
            <div className={styles.tagCloud}>
              {articleTagCloud.map((tag, index) => (
                <ArticleTagChip key={`${tag.label}-${index}`} tag={tag} />
              ))}
            </div>
          </section>
        </div>
        <div className={styles.intro}>
          {article.intro.map((paragraph) => (
            <p key={paragraph} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </header>

      <ArticleSingleQuote lines={article.quote} />

      <section className={styles.section} aria-labelledby="article-section-title">
        <h2 id="article-section-title" className={styles.subheading}>
          {article.subheading}
        </h2>
        <p className={styles.paragraph}>{article.sectionLead}</p>
        <ol className={styles.points}>
          {article.points.map((point, index) => (
            <li key={point} className={styles.point}>
              <span className={styles.pointNumber}>{index + 1}</span>
              <p className={styles.pointText}>{point}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-label="Article gallery">
        <div className={styles.inlineWrap}>
          <Image
            src={article.inlineImageSrc}
            alt=""
            width={article.inlineImageWidth}
            height={article.inlineImageHeight}
            sizes="(max-width: 768px) 70vw, 800px"
            className={styles.inlineImage}
          />
        </div>
        <p className={styles.paragraph}>{article.closing}</p>
      </section>

      <footer className={styles.footer}>
        <div className={styles.tagsRow}>
          <span className={styles.tagsLabel}>Tags</span>
          <div className={styles.tagsList}>
            {article.footerTags.map((tag) => (
              <ArticleTagChip key={tag.label} tag={tag} />
            ))}
          </div>
        </div>
        <ul className={styles.socials} aria-label="Share on social media">
          {socialLinks.map(({ href, label, Icon }) => (
            <li key={label}>
              <Link
                href={href}
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <Icon className={styles.socialIcon} />
              </Link>
            </li>
          ))}
        </ul>
      </footer>
    </article>
  );
}
