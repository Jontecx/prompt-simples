import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllPostSlugs,
  getNextStepPosts,
  getPostBySlug,
} from "@/lib/posts";
import { SITE_CONFIG } from "@/lib/site-config";
import { ArticleLayout } from "@/components/ArticleLayout";

interface PageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return {
      title: "Artigo não encontrado",
    };
  }

  const canonicalUrl = `${SITE_CONFIG.url}/blog/${post.slug}`;
  const ogImageUrl = post.ogImage
    ? post.ogImage.startsWith("http")
      ? post.ogImage
      : `${SITE_CONFIG.url}${post.ogImage}`
    : `${SITE_CONFIG.url}/blog/${post.slug}/opengraph-image`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author.name }],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      locale: SITE_CONFIG.locale,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updatedAt || post.date,
      authors: [post.author.name],
      section: post.category,
      tags: post.tags,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogImageUrl],
    },
  };
}

export default function BlogPostPage({ params }: PageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const nextStepPosts = getNextStepPosts(post, 2);
  const canonicalUrl = `${SITE_CONFIG.url}/blog/${post.slug}`;

  return (
    <ArticleLayout
      post={post}
      nextStepPosts={nextStepPosts}
      canonicalUrl={canonicalUrl}
    />
  );
}
