// app/page.tsx
import Hero from '../components/Hero';
import WhatWeDo from '../components/WhatWeDo';
import WhyTechITEazy from '../components/WhyTechITEazy';
import Impact from '../components/Impact';
import SuccessStories from '../components/SuccessStories';
import Partners from '../components/Partners';
import Footer from '../components/Footer';
import Link from 'next/link';

import { fetchWhatWeDoEntries } from '@/lib/contentful';

export default async function Home() {
  const entries = await fetchWhatWeDoEntries();

  const services = entries.map((entry: any) => ({
    title: entry.fields.title,
    description: entry.fields.description,
    iconName: entry.fields.icon, // Must match one of: 'globe', 'users', 'tools', 'rocket'
    bgColor: entry.fields.bgColor, // e.g. 'bg-purple-500'
    image: 'https:' + entry.fields.image.fields.file.url, // Full image URL from Contentful
  }));

  return (
    <div className="bg-white text-gray-900">
      <Hero />
      <WhatWeDo services={services} />
      <WhyTechITEazy />
      <section className="bg-gradient-to-r from-purple-700 to-[#3F8EFC] px-6 py-12 text-white md:px-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 rounded-3xl border border-white/20 bg-white/10 p-8 shadow-lg backdrop-blur-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-100">
              Partner resource
            </p>
            <h2 className="mt-2 text-2xl font-bold">InvestorList.com</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-purple-50">
              Downloadable, curated lists of active startup investors, angels, VCs, and family offices to support fundraising research and networking.
            </p>
          </div>
          <Link
            href="/investorlist"
            className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
          >
            Learn more
          </Link>
        </div>
      </section>
      <Impact />
      <SuccessStories />
      <Partners />
      <Footer />
    </div>
  );
}
