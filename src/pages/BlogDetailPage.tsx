import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clock, Copy, Share2 } from "lucide-react";
import { Link } from "react-router";
import { useToast } from "@/app/providers/ToastProvider";
import { Badge } from "@/components/common/Badge";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/common/Button";
import { CTASection } from "@/components/common/CTASection";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { siteConfig } from "@/config/site";
import { getBlogPostBySlug } from "@/data/blog";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";
import type { BlogPost } from "@/types";

export function BlogDetailPage({ post }: { post: BlogPost }) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const shareUrl = absoluteUrl(siteConfig.siteUrl, `/blog/${post.slug}`);
  const relatedPosts = post.relatedSlugs
    .map((slug) => getBlogPostBySlug(slug))
    .filter((item): item is BlogPost => Boolean(item));

  const handleCopyLink = async () => {
    try {
      const targetUrl = typeof window !== "undefined" ? window.location.href : shareUrl;
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      showToast({
        title: "Article Link Copied",
        description: "The URL has been copied to your clipboard.",
        variant: "success",
      });
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast({
        title: "Copy Unavailable",
        description: "Please copy the page URL from your browser address bar.",
        variant: "info",
      });
    }
  };

  return (
    <>
      <JsonLd data={buildArticleJsonLd(post)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />

      <article className="pt-10 pb-16 sm:pt-14 sm:pb-20">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Blog", to: "/blog" },
              { label: post.title },
            ]}
          />

          <header className="mx-auto max-w-3xl border-b border-[#1C3454]/80 pb-8">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="cyan">{post.category}</Badge>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#AAB7CC]">
                <Clock className="h-3.5 w-3.5 text-[#00DDF5]" aria-hidden="true" />
                {post.readingTime}
              </span>
              <span className="text-xs text-[#7F91AE]">
                {post.editorialStatus} • Updated {post.updatedAtISO}
              </span>
            </div>

            <h1 className="mt-5 text-[clamp(1.85rem,4vw,3rem)] leading-[1.15] font-bold text-white">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#AAB7CC] sm:text-lg">
              {post.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm font-medium text-white">By {post.author}</p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#1C3454] bg-[#0B1930] px-3 py-1.5 text-xs font-medium text-[#AAB7CC] transition-colors hover:border-[#00DDF5] hover:text-white"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[#00DDF5]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copied ? "Copied" : "Copy link"}</span>
                </button>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#1C3454] bg-[#0B1930] px-3 py-1.5 text-xs font-medium text-[#AAB7CC] transition-colors hover:border-[#00DDF5] hover:text-white"
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Share</span>
                </a>
              </div>
            </div>
          </header>

          <div className="mx-auto mt-10 max-w-3xl space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-white">{section.heading}</h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-[#C7D3E6]">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="space-y-2.5 rounded-2xl border border-[#1C3454] bg-[#08152B]/80 p-5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm text-[#DCE6F7] sm:text-base"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00DDF5]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.codeSnippet ? (
                  <pre className="overflow-x-auto rounded-2xl border border-[#1C3454] bg-[#040B1A] p-5 font-mono text-xs leading-relaxed text-[#9BE7FF] sm:text-sm">
                    <code>{section.codeSnippet.code}</code>
                  </pre>
                ) : null}
              </section>
            ))}

            <div className="flex flex-wrap items-center gap-2 border-t border-[#1C3454]/80 pt-6">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>

            <div>
              <Button to="/blog" variant="secondary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to All Articles
              </Button>
            </div>
          </div>

          {relatedPosts.length > 0 ? (
            <div className="mx-auto mt-16 max-w-4xl border-t border-[#1C3454]/80 pt-12">
              <h2 className="font-display text-2xl font-bold text-white">Related Articles</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {relatedPosts.map((related) => (
                  <article key={related.slug} className="cb-card-surface rounded-2xl p-6">
                    <Badge variant="cyan">{related.category}</Badge>
                    <h3 className="mt-3 font-display text-lg font-bold text-white">
                      <Link to={`/blog/${related.slug}`} className="hover:text-[#00DDF5]">
                        {related.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm text-[#AAB7CC]">{related.excerpt}</p>
                    <Link
                      to={`/blog/${related.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#00DDF5] hover:text-white"
                    >
                      Read Article
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </article>

      <CTASection />
    </>
  );
}
