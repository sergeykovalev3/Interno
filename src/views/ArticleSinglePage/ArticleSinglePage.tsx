import type { Article } from "@/data/articles";
import { articleBannerImage } from "@/data/articles";
import { ArticleReplyForm } from "@/sections/ArticleReplyForm/ArticleReplyForm";
import { ArticleSingleLayout } from "@/sections/ArticleSingleLayout/ArticleSingleLayout";
import { ArticleSingleMain } from "@/sections/ArticleSingleMain/ArticleSingleMain";
import { PageBanner } from "@/sections/PageBanner/PageBanner";

type ArticleSinglePageProps = {
  article: Article;
};

export function ArticleSinglePage({ article }: ArticleSinglePageProps) {
  return (
    <main>
      <PageBanner
        imageSrc={articleBannerImage}
        showCard={false}
        variant="articles"
      />
      <ArticleSingleLayout>
        <ArticleSingleMain article={article} />
        <ArticleReplyForm />
      </ArticleSingleLayout>
    </main>
  );
}
