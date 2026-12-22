"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="text-caption">
          &copy; {new Date().getFullYear()} <a className="author-site-link" href="https://louiseireland.com" target="_blank" rel="noopener noreferrer">Louise Ireland</a>
        </p>
        <div className="footer-links">
          <Link href="/read" className="footer-link">
            Read
          </Link>
          <Link href="/about" className="footer-link">
            About
          </Link>
          <a
            href="https://louiseireland.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Substack
          </a>
        </div>
      </div>
    </footer>
  );
}
