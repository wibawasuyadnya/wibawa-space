import Image from "next/image";
import Link from "next/link";
import imagesource from "@/assets/images/hero-images/agus.webp";

interface HeaderProps {
  show_defaultHeader?: boolean | string;
  show_errorHeader?: boolean | string;
  show_blogHeader?: boolean | string;
}

export const Header = ({ show_defaultHeader, show_errorHeader, show_blogHeader }: HeaderProps) => {
  return (
    <header className="site-container pt-8 pb-6">
      <div className="flex items-start gap-4">
        <Link href="/">
          <Image
            src={imagesource}
            alt="Agus Wibawa"
            className="w-12 h-12 rounded-full object-cover flex-shrink-0 mt-0.5"
            placeholder="empty"
          />
        </Link>
        <div>
          <Link href="/" className="block text-[22px] font-bold text-gray-900 leading-tight hover:opacity-80 transition-opacity">
            Agus Wibawa
          </Link>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5">
            {show_defaultHeader && (
              <>
                <Link href="/#about" className="text-[11px] uppercase tracking-widest text-gray-400 hover:text-gray-700 transition-colors">About</Link>
                <Link href="/#projects" className="text-[11px] uppercase tracking-widest text-gray-400 hover:text-gray-700 transition-colors">Projects</Link>
                <Link href="/blog" className="text-[11px] uppercase tracking-widest text-gray-400 hover:text-gray-700 transition-colors">Blog</Link>
                <Link href="/#tools" className="text-[11px] uppercase tracking-widest text-gray-400 hover:text-gray-700 transition-colors">Tech</Link>
                <Link href="/#contact" className="text-[11px] uppercase tracking-widest text-gray-400 hover:text-gray-700 transition-colors">Contact</Link>
              </>
            )}
            {show_errorHeader && (
              <>
                <Link href="/" className="text-[11px] uppercase tracking-widest text-gray-400 hover:text-gray-700 transition-colors">Home</Link>
              </>
            )}
            {show_blogHeader && (
              <>
                <Link href="/" className="text-[11px] uppercase tracking-widest text-gray-400 hover:text-gray-700 transition-colors">Home</Link>
                <Link href="/blog" className="text-[11px] uppercase tracking-widest text-gray-400 hover:text-gray-700 transition-colors">Blog</Link>
                <Link href="/blog/category" className="text-[11px] uppercase tracking-widest text-gray-400 hover:text-gray-700 transition-colors">Categories</Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};
