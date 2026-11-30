import "./globals.css";

export const metadata = { title: "404 — DUNE" };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="bg-void text-bone">
        <main className="grid min-h-svh place-items-center px-6 text-center">
          <div>
            <p className="t-kicker text-spice">404</p>
            <h1 className="t-display mt-6">Lost in the deep desert</h1>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- global 404 renders outside the app layout, so a hard navigation is intended */}
            <a href="/" className="btn-line mt-12">
              Return to Arrakeen
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
