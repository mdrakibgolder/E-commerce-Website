import type { Metadata } from "next";
import Link from "next/link";
import { Space_Grotesk, Fraunces } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SearchInput } from "@/components/SearchInput";
import { getCurrentSession } from "@/lib/auth";

const sans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
});

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "LoomMarket - Emotion Commerce Theater",
  description: "A cinematic commerce experience with mood discovery, fast drop packs, Stripe, Prisma, PostgreSQL, and Redis.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getCurrentSession();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function () {
  function clean() {
    var nodes = document.querySelectorAll('[bis_skin_checked]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].removeAttribute('bis_skin_checked');
    }
  }
  clean();
  var observer = new MutationObserver(function (mutations) {
    for (var i = 0; i < mutations.length; i++) {
      var target = mutations[i].target;
      if (target && target.nodeType === 1 && target.hasAttribute && target.hasAttribute('bis_skin_checked')) {
        target.removeAttribute('bis_skin_checked');
      }
    }
  });
  observer.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['bis_skin_checked'] });
  window.addEventListener('load', function () {
    clean();
    setTimeout(function () { observer.disconnect(); }, 5000);
  });
})();`,
          }}
        />
      </head>
      <body className={`${sans.variable} ${serif.variable} flex flex-col min-h-screen`} suppressHydrationWarning>
        <header className="border-b border-[#e9ddc9] bg-[#fff9ef]/95 backdrop-blur" suppressHydrationWarning>
          <div className="container flex items-center justify-between gap-4 py-4" suppressHydrationWarning>
            <Link href="/" className="text-xl font-black tracking-tight">
              LoomMarket
            </Link>
            <div className="flex items-center gap-4 flex-1 max-w-2xl">
              <SearchInput />
            </div>
            <nav className="flex items-center gap-3 text-sm font-semibold">
              <Link href="/" className="hover:text-[#d95f2a]">Home</Link>
              <Link href="/catalog" className="hover:text-[#d95f2a]">Catalog</Link>
              <Link href="/wishlist" className="hover:text-[#d95f2a]">Wishlist</Link>
              <Link href="/cart" className="hover:text-[#d95f2a]">Cart</Link>
              {session ? (
                <>
                  <Link href="/account" className="hover:text-[#d95f2a]">Account</Link>
                  {session.role === "ADMIN" && (
                    <Link href="/admin" className="hover:text-[#d95f2a]">Admin</Link>
                  )}
                  <form action="/api/auth/logout" method="post" style={{ display: "inline" }}>
                    <button type="submit" className="text-sm font-semibold text-red-600 hover:text-red-700">
                      Logout
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <Link href="/login" className="hover:text-[#d95f2a]">Login</Link>
                  <Link href="/register" className="btn btn-primary text-xs px-3 py-1">Sign Up</Link>
                </>
              )}
            </nav>
          </div>
        </header>
        <main className="flex-1" suppressHydrationWarning>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
