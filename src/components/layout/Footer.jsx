import { Link } from 'react-router-dom';

const LogoIcon = () => (
  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z" />
    <path d="M16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
  </svg>
);

const SocialLink = ({ href, label, pathD }) => (
  <a
    href={href}
    aria-label={label}
    className="w-9 h-9 bg-white/5 hover:bg-primary-600 border border-white/10 hover:border-primary-500 rounded-xl flex items-center justify-center group transition-all duration-200 hover:-translate-y-0.5"
  >
    <svg className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      <path d={pathD} />
    </svg>
  </a>
);

const FooterLink = ({ href, children }) => (
  <li>
    <a href={href} className="text-sm text-gray-500 hover:text-gray-200 transition-colors duration-150 hover:translate-x-0.5 inline-block">
      {children}
    </a>
  </li>
);

const Footer = () => (
  <footer className="bg-gray-950 text-gray-400 mt-auto">
    <div className="h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
        {/* Brand column */}
        <div>
          <Link to="/" className="flex items-center gap-2.5 mb-5 group">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-violet-600 rounded-xl flex items-center justify-center shadow-glow-sm">
              <LogoIcon />
            </div>
            <span className="text-lg font-extrabold text-white">MarketPlace</span>
          </Link>
          <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-[220px]">
            India's premium multi-vendor marketplace. Shop from 5,000+ verified sellers with complete confidence.
          </p>
          <div className="flex gap-2">
            <SocialLink
              href="#"
              label="Twitter"
              pathD="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"
            />
            <SocialLink
              href="#"
              label="Instagram"
              pathD="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 2h11A4.5 4.5 0 0122 6.5v11a4.5 4.5 0 01-4.5 4.5h-11A4.5 4.5 0 012 17.5v-11A4.5 4.5 0 016.5 2z"
            />
            <SocialLink
              href="#"
              label="Facebook"
              pathD="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"
            />
            <SocialLink
              href="#"
              label="LinkedIn"
              pathD="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z"
            />
          </div>
        </div>

        {/* Shop column */}
        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-5">Shop</h3>
          <ul className="space-y-2.5">
            <FooterLink href="#">All Products</FooterLink>
            <FooterLink href="#">Electronics</FooterLink>
            <FooterLink href="#">Fashion</FooterLink>
            <FooterLink href="#">Home & Kitchen</FooterLink>
            <FooterLink href="#">Sports & Fitness</FooterLink>
            <FooterLink href="#">Beauty & Care</FooterLink>
            <FooterLink href="#">New Arrivals</FooterLink>
            <FooterLink href="#">Best Sellers</FooterLink>
          </ul>
        </div>

        {/* Company column */}
        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-5">Company</h3>
          <ul className="space-y-2.5">
            <FooterLink href="#">About Us</FooterLink>
            <FooterLink href="#">Careers</FooterLink>
            <FooterLink href="#">Blog</FooterLink>
            <FooterLink href="#">Press</FooterLink>
            <FooterLink href="#">Become a Seller</FooterLink>
            <FooterLink href="#">Partner Programme</FooterLink>
            <FooterLink href="#">Privacy Policy</FooterLink>
            <FooterLink href="#">Terms of Service</FooterLink>
          </ul>
        </div>

        {/* Newsletter column */}
        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-5">Stay Updated</h3>
          <p className="text-sm text-gray-500 mb-4 leading-relaxed">
            Get exclusive deals, new arrivals, and style inspiration delivered weekly.
          </p>
          <div className="space-y-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-primary-500 focus:bg-white/8 transition-all"
            />
            <button className="w-full px-4 py-2.5 bg-gradient-to-r from-primary-600 to-violet-600 hover:from-primary-500 hover:to-violet-500 text-white text-sm font-semibold rounded-xl transition-all hover:shadow-glow-sm hover:-translate-y-px">
              Subscribe →
            </button>
          </div>

          <div className="mt-6 pt-5 border-t border-white/5">
            <p className="text-xs text-gray-600 uppercase tracking-widest mb-3 font-semibold">We Accept</p>
            <div className="flex flex-wrap gap-1.5">
              {['VISA', 'Mastercard', 'UPI', 'PayTM', 'GPay', 'COD'].map((method) => (
                <span
                  key={method}
                  className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-[11px] text-gray-500 font-semibold"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-gray-600">
          © {new Date().getFullYear()} MarketPlace Technologies Pvt. Ltd. All rights reserved.
        </p>
        <div className="flex items-center gap-1 text-xs text-gray-600">
          <span>Made with</span>
          <span className="text-rose-500">♥</span>
          <span>in India</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
