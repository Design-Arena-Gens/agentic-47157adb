import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-volt-secondary text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-volt-primary font-bold text-xl mb-4">VoltSense</h4>
            <p className="text-gray-400 text-sm">
              Smart home energy monitoring that learns your patterns to save money without sacrificing comfort.
            </p>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Product</h5>
            <ul className="space-y-2 text-sm">
              <li><Link href="/features" className="text-gray-400 hover:text-volt-primary transition-colors">Features</Link></li>
              <li><Link href="/#pricing" className="text-gray-400 hover:text-volt-primary transition-colors">Pricing</Link></li>
              <li><Link href="/#how-it-works" className="text-gray-400 hover:text-volt-primary transition-colors">How It Works</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Company</h5>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#about" className="text-gray-400 hover:text-volt-primary transition-colors">About</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-volt-primary transition-colors">Contact</Link></li>
              <li><Link href="/#support" className="text-gray-400 hover:text-volt-primary transition-colors">Support</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Legal</h5>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#privacy" className="text-gray-400 hover:text-volt-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/#terms" className="text-gray-400 hover:text-volt-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 VoltSense. All rights reserved. Your energy, your control.</p>
        </div>
      </div>
    </footer>
  );
}
