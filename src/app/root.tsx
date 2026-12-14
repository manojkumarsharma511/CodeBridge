import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  type LinksFunction,
} from "react-router";
import { ToastProvider } from "@/app/providers/ToastProvider";
import { PageContainer } from "@/components/layout/PageContainer";
import { NotFoundPage } from "@/pages/NotFoundPage";
import "@/styles/globals.css";

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
  },
  { rel: "icon", href: "/brand/favicon.ico", sizes: "any" },
  { rel: "icon", type: "image/png", href: "/brand/favicon-64.png" },
  { rel: "apple-touch-icon", href: "/brand/apple-touch-icon.png" },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#020817" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <PageContainer>
          <Outlet />
        </PageContainer>
      </ToastProvider>
    </MotionConfig>
  );
}

export function ErrorBoundary({ error }: { error: unknown }) {
  const is404 = isRouteErrorResponse(error) && error.status === 404;

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <PageContainer>
          {is404 ? (
            <NotFoundPage />
          ) : (
            <section className="mx-auto max-w-2xl px-4 py-24 text-center">
              <p className="font-mono text-xs font-semibold tracking-widest text-[#00DDF5] uppercase">
                Application Error
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold text-white">
                Something Went Wrong
              </h1>
              <p className="mt-4 text-sm text-[#AAB7CC]">
                An unexpected error occurred while loading this page. Please refresh or return to
                the homepage.
              </p>
            </section>
          )}
        </PageContainer>
      </ToastProvider>
    </MotionConfig>
  );
}
