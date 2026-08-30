import Link from 'next/link';
import { FaEnvelope, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/programmes', label: 'Our Programmes' },
  { href: '/approach', label: 'How We Work' },
  { href: '/impact', label: 'Impact' },
  { href: '/partner-with-us', label: 'Partner With Us' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-2xl font-black tracking-tight text-white">TechIT Eazy</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
            Building the skills to shape tomorrow.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-sky-300">Navigation</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-sky-300">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm text-slate-300">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="mt-1 text-sky-300" />
              <span>Likoni, Mombasa, Kenya</span>
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-sky-300" />
              <a href="mailto:infotechiteazy@gmail.com" className="transition hover:text-white">
                infotechiteazy@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FaPhone className="text-sky-300" />
              <span>0707021592 / 0717802526</span>
            </li>
            <li className="flex items-center gap-3">
              <FaLinkedin className="text-sky-300" />
              <a
                href="https://www.linkedin.com/in/techit-eazy-747864372"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                LinkedIn
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FaInstagram className="text-sky-300" />
              <a
                href="https://www.instagram.com/techit_eazy/"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-slate-400 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} TechIT Eazy. All rights reserved.</p>
          <p>Building practical pathways into the digital future.</p>
        </div>
      </div>
    </footer>
  );
}
