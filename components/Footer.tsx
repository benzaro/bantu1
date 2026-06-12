import { Twitter, Linkedin, Instagram, Mail } from 'lucide-react';

const links = {
  Product: ['Features', 'How It Works', 'Rewards Marketplace', 'Analytics', 'Gamification', 'Security'],
  Company: ['About Us', 'Careers', 'Blog', 'Press', 'Contact'],
  Resources: ['Documentation', 'Help Centre', 'API Status', 'Privacy Policy', 'Terms of Service'],
};

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img src="/bantu.png" alt="Bantu Bloom" className="h-8 w-auto mb-5" />
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mb-6">
              Bantu Bloom is a multi-tenant employee recognition platform with an integrated rewards marketplace — built for Botswana and beyond.
            </p>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full" />
              <span className="text-xs text-gray-400 font-medium">Data hosted in GCP africa-south1</span>
            </div>

            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: Twitter, label: 'Twitter' },
                { icon: Linkedin, label: 'LinkedIn' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Mail, label: 'Email' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-coral-500 hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-xs font-bold text-slate-bloom tracking-widest uppercase mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-gray-500 hover:text-coral-500 transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Bantu Bloom. All rights reserved. Botswana Data Protection Act compliant.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-gray-400 hover:text-coral-500 transition-colors">Privacy</a>
            <a href="#" className="text-xs text-gray-400 hover:text-coral-500 transition-colors">Terms</a>
            <a href="#" className="text-xs text-gray-400 hover:text-coral-500 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
