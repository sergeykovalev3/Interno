import { BlockHeading } from "@/components/BlockHeading/BlockHeading";
import { ArticleCard } from "@/components/ArticleCard/ArticleCard";
import { siteCopy } from "@/config/copy";
import { articles } from "@/data/articles";

import styles from "./ArticlesNews.module.scss";

export function ArticlesNews() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.wrapper}>
          <BlockHeading
            title="Articles & News"
            subtitle={siteCopy.articlesNews.subtitle}
            as="h2"
            align="center"
            className={styles.heading}
          />
          <div className={styles.list}>
            {articles.map((article) => (
              <ArticleCard
                key={article.slug}
                title={article.title}
                date={article.date}
                dateTime={article.dateTime}
                tag={article.tag}
                image={article.imageSrc}
                href={`/articles/${article.slug}`}
                variant={article.cardVariant}
                buttonVariant={article.buttonVariant}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
