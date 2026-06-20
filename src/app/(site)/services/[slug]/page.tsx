import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getAllServiceSlugs, getServiceBySlug } from "@/data/services";
import { pageMetadata } from "@/config/site";
import { ServiceSinglePage } from "@/views/ServiceSinglePage/ServiceSinglePage";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return pageMetadata("Service");
  }

  return pageMetadata(service.title, service.shortDescription);
}

export default async function Page({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceSinglePage service={service} />;
}
