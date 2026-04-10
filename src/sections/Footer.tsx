import React from "react";
import { data } from "@/data/data";

function getYearData(): number {
  return new Date().getFullYear();
}

interface FooterProps {
  FooterParallaxAnim?: unknown;
  triggerElement?: unknown;
  hasAnim?: boolean;
}

function Footer({ }: FooterProps) {
  return (
    <footer className="site-container py-8 mt-8 border-t border-gray-100">
      <p className="text-sm text-gray-400">
        Designed &amp; built by Agus Wibawa &middot; &copy; {getYearData()} aguswibawa.com
      </p>
    </footer>
  );
}

export default Footer;
