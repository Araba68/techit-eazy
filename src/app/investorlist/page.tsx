import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'InvestorList.com | TechIT Eazy',
  description:
    'Explore InvestorList.com for downloadable, curated lists of active startup investors, angels, VCs, and family offices.',
};

export default function InvestorListPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-[#f7f3ff] to-[#eef7ff] px-6 py-20 text-gray-800 md:px-20">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="rounded-3xl border border-purple-200 bg-white p-8 shadow-xl shadow-purple-100 md:p-12">
          <span className="inline-flex rounded-full bg-purple-100 px-3 py-1 text-sm font-semibold text-purple-700">
            Recommended resource
          </span>
          <h1 className="mt-4 text-4xl font-extrabold text-purple-700 md:text-5xl">
            InvestorList.com
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">
            InvestorList.com provides downloadable, curated lists of active startup investors, angels, VCs, and family offices. It is a practical resource for founders, innovators, and organizations looking to connect with the right funding networks.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://www.investorlist.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-purple-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-800"
            >
              Visit InvestorList.com
            </a>
            <Link
              href="/"
              className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-400 hover:text-purple-700"
            >
              Back to home
            </Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">Why we support it</h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              We believe in connecting founders and mission-driven organizations with useful tools that help them grow, network, and access opportunities more confidently.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">What you will find</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-600">
              <li>Curated lists of active startup investors</li>
              <li>Angels, venture capital firms, and family offices</li>
              <li>Downloadable resources for fundraising research</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
