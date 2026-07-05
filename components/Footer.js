"use client";

import Link from "next/link";
import { FiBookOpen, FiInstagram, FiTwitter, FiFacebook, FiMail } from "react-icons/fi";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <FiBookOpen className="text-gold text-2xl" />
            <span className="font-display text-2xl font-semibold">
              Book<span className="text-gold italic">Verse</span>
            </span>
          </div>
          <p className="text-paper/70 text-sm leading-relaxed">
            A curated shelf of stories, ideas, and quiet places — delivered
            to your door, one page at a time.
          </p>
        </div>

        {/* Shop links */}
        <div>
          <h4 className="font-display text-lg mb-4 text-gold">Shop</h4>
          <ul className="space-y-2 text-sm text-paper/70">
            <li><Link href="/shop" className="hover:text-gold transition-colors">All Books</Link></li>
            <li><Link href="/cart" className="hover:text-gold transition-colors">Your Cart</Link></li>
            <li><Link href="/" className="hover:text-gold transition-colors">Featured</Link></li>
          </ul>
        </div>

        {/* Company links */}
        <div>
          <h4 className="font-display text-lg mb-4 text-gold">Company</h4>
          <ul className="space-y-2 text-sm text-paper/70">
            <li><a href="#" className="hover:text-gold transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-display text-lg mb-4 text-gold">Stay in the loop</h4>
          <p className="text-sm text-paper/70 mb-3">
            Get new releases and reading picks in your inbox.
          </p>
          <div className="flex items-center bg-paper/10 rounded-full overflow-hidden pr-1">
            <input
              type="email"
              placeholder="Your email"
              className="bg-transparent px-4 py-2 text-sm flex-1 outline-none placeholder:text-paper/40"
            />
            <button className="bg-gold text-ink rounded-full p-2 hover:bg-yellow-500 transition-colors">
              <FiMail />
            </button>
          </div>
          <div className="flex gap-4 mt-5 text-lg text-paper/70">
            <a href="#" className="hover:text-gold transition-colors"><FiInstagram /></a>
            <a href="#" className="hover:text-gold transition-colors"><FiTwitter /></a>
            <a href="#" className="hover:text-gold transition-colors"><FiFacebook /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-paper/10 py-5 text-center text-xs text-paper/50">
        © {year} BookVerse. All rights reserved. Built with Next.js.
      </div>
    </footer>
  );
}