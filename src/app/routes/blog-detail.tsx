import { useParams } from "react-router";
import { getBlogPostBySlug } from "@/data/blog";
import { buildPageMeta } from "@/lib/seo";
import { BlogDetailPage } from "@/pages/BlogDetailPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import type { Route } from "./+types/blog-detail";

export function meta({ params }: Route.MetaArgs) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) {
    return buildPageMeta({
      title: "Article Not Found",
      description: "The requested article could not be found.",
      path: `/blog/${params.slug ?? ""}`,
      noIndex: true,
    });
  }

  return buildPageMeta({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    keywords: post.tags,
  });
}

export default function BlogDetailRoute() {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return <NotFoundPage />;
  }

  return <BlogDetailPage post={post} />;
}
