"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteFooter() {
  const pathname = usePathname();
  const isAdminPage = pathname?.startsWith("/admin");

  if (isAdminPage) return null;

  return (
    <footer className="border-t border-[#e9ddc9] bg-[#fff9ef] mt-16">
      <div className="container py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-black tracking-tight">LoomMarket</h3>
            <p className="mt-3 text-sm text-gray-700">
              A cinematic commerce experience with mood discovery and fast drop packs.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-bold uppercase tracking-[0.12em] text-gray-900">Shop</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-700 hover:text-[#d95f2a]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="text-gray-700 hover:text-[#d95f2a]">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-gray-700 hover:text-[#d95f2a]">
                  Search
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="text-gray-700 hover:text-[#d95f2a]">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-bold uppercase tracking-[0.12em] text-gray-900">Account</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/account" className="text-gray-700 hover:text-[#d95f2a]">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="/orders" className="text-gray-700 hover:text-[#d95f2a]">
                  Order History
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-gray-700 hover:text-[#d95f2a]">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-gray-700 hover:text-[#d95f2a]">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-bold uppercase tracking-[0.12em] text-gray-900">Info</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-700 hover:text-[#d95f2a]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-[#d95f2a]">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-[#d95f2a]">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-[#d95f2a]">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#e9ddc9] mt-8 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row text-xs text-gray-600">
            <p>&copy; 2026 LoomMarket. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#d95f2a]">
                Twitter
              </a>
              <a href="#" className="hover:text-[#d95f2a]">
                Instagram
              </a>
              <a href="#" className="hover:text-[#d95f2a]">
                Discord
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
