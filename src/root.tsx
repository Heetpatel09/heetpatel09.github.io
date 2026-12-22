import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/contexts/ThemeContext";
import "@/styles/globals.css";
import { themeInitializationScript } from "@/utils/theme";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>The Open Workshop</title>
        <script dangerouslySetInnerHTML={{ __html: themeInitializationScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        <ThemeProvider>
          <div className="site-shell">
            <a className="skip-link" href="#main-content">
              Skip to main content
            </a>
            <Navbar />
            <div id="main-content" className="site-main-region" tabIndex={-1}>
              {children}
            </div>
            <Footer />
          </div>
        </ThemeProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: { error: unknown }) {
  if (isRouteErrorResponse(error)) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="type-hero font-bold text-foreground">
          {error.status === 404 ? "Page not found" : "Application error"}
        </h1>
        <p className="mt-4 text-secondary-foreground">
          {error.status === 404
            ? "The requested page could not be found."
            : "The page could not be loaded."}
        </p>
        <a className="mt-6 inline-block text-accent underline" href="/">
          Return to The Open Workshop
        </a>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="type-hero font-bold text-foreground">Application error</h1>
      <p className="mt-4 text-secondary-foreground">The page could not be loaded.</p>
      <a className="mt-6 inline-block text-accent underline" href="/">
        Return to The Open Workshop
      </a>
    </main>
  );
}
