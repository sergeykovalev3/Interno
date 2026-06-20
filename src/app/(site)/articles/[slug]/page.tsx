import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getAllArticleSlugs, getArticleBySlug } from "@/data/articles";
import { pageMetadata } from "@/config/site";
import { ArticleSinglePage } from "@/views/ArticleSinglePage/ArticleSinglePage";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return pageMetadata("Article");
  }

  return pageMetadata(article.title, article.intro[0]);
}

export default async function Page({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return <ArticleSinglePage article={article} />;
}
