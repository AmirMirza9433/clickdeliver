import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  ExternalLink,
  Facebook,
  Headphones,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { APP_CONFIG, SITE_URL } from '@/data/siteConfig';

const founderPageUrl = `${SITE_URL}/founder`;
const founderImageUrl = `${SITE_URL}${APP_CONFIG.owner.photo}`;
const founderIntro =
  'Amir Mirza is the founder and owner of ClickDeliver, a local delivery and ride-booking platform in Alipur Chattha, Pakistan.';
const founderMetaDescription =
  'Official profile of Amir Mirza, Founder & Owner of ClickDeliver in Alipur Chattha, Pakistan. View verified founder contact details, phone, email, and Facebook profile.';

export const metadata: Metadata = {
  title: {
    absolute: 'Amir Mirza — Founder & Owner of ClickDeliver',
  },
  description: founderMetaDescription,
  alternates: {
    canonical: founderPageUrl,
  },
  openGraph: {
    type: 'profile',
    url: founderPageUrl,
    title: 'Amir Mirza — Founder & Owner of ClickDeliver',
    description: founderMetaDescription,
    siteName: APP_CONFIG.name,
    images: [
      {
        url: founderImageUrl,
        width: 1254,
        height: 1254,
        alt: APP_CONFIG.owner.photoAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amir Mirza — Founder & Owner of ClickDeliver',
    description: founderMetaDescription,
    images: [founderImageUrl],
  },
};

const founderProfileJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${founderPageUrl}#profilepage`,
  url: founderPageUrl,
  name: 'Amir Mirza — Founder & Owner of ClickDeliver',
  description: founderMetaDescription,
  mainEntity: {
    '@type': 'Person',
    '@id': `${founderPageUrl}#person`,
    name: APP_CONFIG.owner.name,
    jobTitle: APP_CONFIG.owner.role,
    description: founderIntro,
    image: founderImageUrl,
    url: founderPageUrl,
    email: APP_CONFIG.owner.email,
    telephone: APP_CONFIG.owner.phone,
    sameAs: [APP_CONFIG.owner.facebook],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Iqbal Market, Near Itwar Bazar',
      addressLocality: 'Alipur Chattha',
      addressRegion: 'Punjab',
      postalCode: '52082',
      addressCountry: 'PK',
    },
    worksFor: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: APP_CONFIG.name,
      url: SITE_URL,
      founder: {
        '@id': `${founderPageUrl}#person`,
      },
    },
  },
};

export default function FounderPage() {
  const founderContactItems = [
    {
      icon: Phone,
      label: 'Direct Phone',
      value: APP_CONFIG.owner.phoneDisplay,
      href: `tel:${APP_CONFIG.owner.phone}`,
    },
    {
      icon: Mail,
      label: 'Founder Email',
      value: APP_CONFIG.owner.email,
      href: `mailto:${APP_CONFIG.owner.email}`,
    },
    {
      icon: Facebook,
      label: 'Facebook Profile',
      value: APP_CONFIG.owner.facebookHandle,
      subvalue: 'facebook.com/amir.mirza1214',
      href: APP_CONFIG.owner.facebook,
      external: true,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: APP_CONFIG.location,
      href: APP_CONFIG.mapUrl,
      external: true,
    },
  ];

  const customerSupportItems = [
    {
      icon: Mail,
      label: 'Support Email',
      value: APP_CONFIG.email,
      href: `mailto:${APP_CONFIG.email}`,
    },
    {
      icon: Phone,
      label: 'Customer Support Phone',
      value: APP_CONFIG.phoneDisplay,
      href: `tel:${APP_CONFIG.phone}`,
    },
    {
      icon: MapPin,
      label: 'Operating Hub',
      value: APP_CONFIG.address,
      href: APP_CONFIG.mapUrl,
      external: true,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(founderProfileJsonLd),
        }}
      />

      <Navbar />

      <main
        id="main-content"
        className="relative min-h-screen pt-28 sm:pt-32 pb-20 overflow-hidden"
      >
        {/* Background Ambient Glow */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[360px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-20 right-0 w-[450px] h-[350px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <Link
              href="/#about"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-semibold bg-white dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 hover:border-blue-500/40 transition-colors shadow-sm"
            >
              <ArrowLeft className="w-4 h-4 text-blue-500" />
              <span>Back to About ClickDeliver</span>
            </Link>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              <BadgeCheck className="w-3.5 h-3.5" />
              <span>Official Founder Profile</span>
            </span>
          </div>

          {/* Hero Identity Card */}
          <section className="rounded-3xl p-6 sm:p-10 bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 shadow-xl shadow-blue-500/5 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 sm:gap-8">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-lg shadow-blue-500/10 flex-shrink-0">
                <Image
                  src={APP_CONFIG.owner.photo}
                  alt={APP_CONFIG.owner.photoAlt}
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="section-tag mb-2">
                  <UserCheck className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
                  <span>Leadership &amp; Ownership</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                  {APP_CONFIG.owner.name} &mdash; {APP_CONFIG.owner.role} of{' '}
                  {APP_CONFIG.name}
                </h1>

                <p className="mt-4 text-base sm:text-lg text-slate-700 dark:text-slate-200 font-body leading-relaxed">
                  {founderIntro}
                </p>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 font-body leading-relaxed">
                  ClickDeliver connects local grocery stores, pharmacies, restaurants,
                  shopkeepers, and verified riders across Alipur Chattha and nearby
                  communities on Android and iOS.
                </p>
              </div>
            </div>
          </section>

          {/* Two-Column Details: Founder Contact & Customer Support */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Founder Contact */}
            <section className="lg:col-span-7 rounded-3xl p-6 sm:p-8 bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/10 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-200/80 dark:border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 flex items-center justify-center">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white">
                      Founder Contact
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-body">
                      Direct contact details for {APP_CONFIG.owner.name} (
                      {APP_CONFIG.owner.role})
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {founderContactItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-white/10 hover:border-blue-500/40 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-[11px] font-heading font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                              {item.label}
                            </p>
                            {item.external && (
                              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
                            )}
                          </div>
                          <p className="text-sm sm:text-base font-heading font-bold text-slate-900 dark:text-white break-words mt-0.5">
                            {item.value}
                          </p>
                          {item.subvalue && (
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-body mt-0.5">
                              {item.subvalue}
                            </p>
                          )}
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center gap-3">
                <Link
                  href={APP_CONFIG.legal.privacyUrl}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-heading font-semibold bg-blue-600/10 hover:bg-blue-600 text-blue-700 dark:text-blue-300 hover:text-white border border-blue-500/25 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Privacy Policy</span>
                </Link>
                <Link
                  href={APP_CONFIG.legal.termsUrl}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-heading font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 transition-colors"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Terms &amp; Conditions</span>
                </Link>
              </div>
            </section>

            {/* ClickDeliver Customer Support */}
            <section className="lg:col-span-5 rounded-3xl p-6 sm:p-8 bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/10 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-200/80 dark:border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-heading font-bold text-slate-900 dark:text-white">
                      ClickDeliver Customer Support
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-body">
                      Official support desk for orders, rides, and partners
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {customerSupportItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-white/10 hover:border-blue-500/40 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-heading font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                            {item.label}
                          </p>
                          <p className="text-sm font-heading font-bold text-slate-900 dark:text-white break-words mt-0.5">
                            {item.value}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-blue-50 dark:bg-slate-800/70 border border-blue-200/80 dark:border-blue-500/25">
                <p className="text-xs text-slate-600 dark:text-slate-300 font-body leading-relaxed">
                  For order help, rider registration, or shopkeeper onboarding, contact{' '}
                  <strong className="font-heading text-slate-900 dark:text-white">
                    ClickDeliver Customer Support
                  </strong>
                  . For leadership or direct founder inquiries, use the{' '}
                  <strong className="font-heading text-slate-900 dark:text-white">
                    Founder Contact
                  </strong>{' '}
                  channels for {APP_CONFIG.owner.name}.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
