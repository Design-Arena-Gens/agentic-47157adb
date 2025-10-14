import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="w-full py-4 px-6 border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <Image src="/images/logo.svg" alt="VoltSense Logo" width={180} height={48} priority />
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-700 hover:text-volt-primary transition-colors font-medium">
            Home
          </Link>
          <Link href="/features" className="text-gray-700 hover:text-volt-primary transition-colors font-medium">
            Features
          </Link>
          <Link href="/contact" className="text-gray-700 hover:text-volt-primary transition-colors font-medium">
            Contact
          </Link>
          <Link href="/contact" className="btn-primary">
            Get Started
          </Link>
        </nav>
        <button className="md:hidden text-gray-700" aria-label="Open menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
