'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Building2,
  UserCheck,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  FileText,
  ExternalLink,
  Smartphone,
  Lock,
  CheckCircle2,
  Facebook,
  ArrowUpRight,
} from 'lucide-react';
import { APP_CONFIG } from '@/data/siteConfig';
import { TextReveal } from '@/components/animations/TextReveal';
import { Reveal } from '@/components/animations/Reveal';
import { Stagger, StaggerItem } from '@/components/animations/Stagger';

export function AboutSection() {
  const appHighlights = [
    {
      icon: Smartphone,
      title: 'Hyper-Local Delivery & Rides',
      description:
        'ClickDeliver connects customers in Alipur Chattha with local grocery stores, pharmacies, restaurants, and verified bike riders through one mobile app.',
    },
    {
      icon: Lock,
      title: 'Transparent Account & Data Usage',
      description:
        'User sign-in (via Google Sign-In, email, or phone) and location access are used strictly for order placement, live delivery tracking, and rider coordination.',
    },
    {
      icon: CheckCircle2,
      title: 'Verified Local Network',
      description:
        'Every rider and partner shop undergoes CNIC and local verification so deliveries, custom orders, and bike rides stay fast, safe, and accountable.',
    },
  ];

  const ownerDetails = [
    {
      icon: UserCheck,
      label: 'Owner & Founder',
      value: APP_CONFIG.owner.name,
      subvalue: APP_CONFIG.owner.role,
    },
    {
      icon: Phone,
      label: 'Direct Phone',
      value: APP_CONFIG.owner.phoneDisplay,
      href: `tel:${APP_CONFIG.owner.phone}`,
    },
    {
      icon: Mail,
      label: 'Owner Email',
      value: APP_CONFIG.owner.email,
      href: `mailto:${APP_CONFIG.owner.email}`,
    },
    {
      icon: Facebook,
      label: 'Owner Facebook',
      value: APP_CONFIG.owner.facebookHandle,
      subvalue: 'facebook.com/amir.mirza1214',
      href: APP_CONFIG.owner.facebook,
      external: true,
    },
    {
      icon: Mail,
      label: 'Official Support',
      value: `${APP_CONFIG.email} • ${APP_CONFIG.phoneDisplay}`,
      href: `mailto:${APP_CONFIG.email}`,
    },
    {
      icon: MapPin,
      label: 'Operating Hub',
      value: APP_CONFIG.address,
      href: APP_CONFIG.mapUrl,
      external: true,
    },
  ];

  const legalDocs = [
    {
      label: 'Privacy Policy',
      href: APP_CONFIG.legal.privacyUrl,
      icon: ShieldCheck,
    },
    {
      label: 'Terms of Service',
      href: APP_CONFIG.legal.termsUrl,
      icon: FileText,
    },
  ];

  const storeLinks = [
    { label: 'Google Play', href: APP_CONFIG.playStoreUrl },
    { label: 'App Store', href: APP_CONFIG.appStoreUrl },
  ];

  return (
    <section id="about" className="relative py-20 lg:py-28 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[400px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[350px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal direction="left" delay={0.05}>
            <div className="section-tag mx-auto">
              <Building2 className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
              <span>About ClickDeliver</span>
            </div>
          </Reveal>

          <TextReveal
            text="Hamari Kahani, App Info aur Owner Details"
            highlightWords={['App', 'Info', 'Owner', 'Details']}
            as="h2"
            className="section-heading"
            delay={0.15}
            direction="left"
          />

          <Reveal direction="left" delay={0.25}>
            <p className="section-subheading">
              Alipur Chattha ke liye banaya gaya ek bharosemand local platform — mukammal app
              maloomat, ownership transparency, aur official policies ke saath.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: App Information & Transparency */}
          <div className="lg:col-span-7 flex flex-col">
            <Reveal direction="left" delay={0.1} className="h-full">
              <div className="h-full rounded-3xl p-6 sm:p-8 lg:p-10 bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/10 backdrop-blur-2xl shadow-xl shadow-blue-500/5 flex flex-col justify-between">
                <div>
                  {/* Brand Identity Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200/80 dark:border-white/10">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 p-1.5 flex items-center justify-center shadow-sm">
                        <Image
                          src="/logo.png"
                          alt="ClickDeliver Logo"
                          width={40}
                          height={40}
                          className="w-auto h-auto max-w-[34px] max-h-[34px] object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
                          {APP_CONFIG.name}
                        </h3>
                        <p className="text-xs font-heading font-medium text-blue-600 dark:text-blue-400">
                          {APP_CONFIG.tagline} • Package ID: {APP_CONFIG.packageId}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Android &amp; iOS Available</span>
                    </span>
                  </div>

                  {/* Overview Copy */}
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-body leading-relaxed mb-6">
                    {APP_CONFIG.description} Hamara maqsad local karobar, dukandaron, aur riders ko
                    digital platform par lana hai taake har shehri ghar baithe grocery, dawaai,
                    khana, custom bazaar orders aur safe bike ride asani se hasil kar sake.
                  </p>

                  {/* App Highlights */}
                  <Stagger staggerGap={0.1} className="space-y-4">
                    {appHighlights.map((item) => {
                      const Icon = item.icon;
                      return (
                        <StaggerItem key={item.title}>
                          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10">
                            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="text-sm font-heading font-bold text-slate-900 dark:text-white">
                                {item.title}
                              </h4>
                              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-body leading-relaxed mt-1">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </StaggerItem>
                      );
                    })}
                  </Stagger>
                </div>

                {/* Official Legal & Store Quick Actions */}
                <div className="pt-6 mt-6 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center gap-2.5">
                  {legalDocs.map((doc) => {
                    const DocIcon = doc.icon;
                    return (
                      <Link
                        key={doc.label}
                        href={doc.href}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-heading font-semibold bg-blue-600/10 hover:bg-blue-600 text-blue-700 dark:text-blue-300 hover:text-white border border-blue-500/25 transition-all duration-200"
                      >
                        <DocIcon className="w-4 h-4" />
                        <span>{doc.label}</span>
                      </Link>
                    );
                  })}
                  {storeLinks.map((store) => (
                    <a
                      key={store.label}
                      href={store.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-heading font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 transition-colors"
                    >
                      <span>{store.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Owner & Business Details */}
          <div className="lg:col-span-5 flex flex-col">
            <Reveal direction="right" delay={0.15} className="h-full">
              <div className="h-full rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-slate-50 via-white to-blue-50/70 dark:from-slate-900/90 dark:via-slate-900/80 dark:to-slate-950/90 border border-slate-200/90 dark:border-white/10 backdrop-blur-2xl shadow-xl shadow-blue-500/5 flex flex-col justify-between">
                <div>
                  {/* Owner Badge Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200/80 dark:border-white/10">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-lg shadow-blue-500/10 flex-shrink-0">
                        <Image
                          src={APP_CONFIG.owner.photo}
                          alt={APP_CONFIG.owner.photoAlt}
                          width={56}
                          height={56}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="inline-block text-[11px] font-heading font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                          Ownership &amp; Leadership
                        </span>
                        <h3 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white">
                          <Link
                            href="/founder"
                            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                          >
                            {APP_CONFIG.owner.name}
                          </Link>
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 font-body">
                          {APP_CONFIG.owner.role}, {APP_CONFIG.name}
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/founder"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-heading font-semibold bg-blue-600/10 hover:bg-blue-600 text-blue-700 dark:text-blue-300 hover:text-white border border-blue-500/25 transition-all duration-200"
                    >
                      <span>View Founder Profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Owner Info List */}
                  <div className="space-y-3.5">
                    {ownerDetails.map((detail) => {
                      const Icon = detail.icon;
                      const content = (
                        <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/90 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 hover:border-blue-500/40 transition-colors">
                          <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-heading font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                              {detail.label}
                            </p>
                            <p className="text-sm font-heading font-bold text-slate-900 dark:text-white break-words mt-0.5">
                              {detail.value}
                            </p>
                            {detail.subvalue && (
                              <p className="text-xs text-slate-500 dark:text-slate-400 font-body mt-0.5">
                                {detail.subvalue}
                              </p>
                            )}
                          </div>
                        </div>
                      );

                      return detail.href ? (
                        <a
                          key={detail.label}
                          href={detail.href}
                          target={detail.external ? '_blank' : undefined}
                          rel={detail.external ? 'noopener noreferrer' : undefined}
                          className="block group"
                        >
                          {content}
                        </a>
                      ) : (
                        <div key={detail.label}>{content}</div>
                      );
                    })}
                  </div>
                </div>

                {/* Legal Compliance Box */}
                <div className="mt-6 p-4 rounded-2xl bg-blue-500/5 dark:bg-blue-500/10 border border-blue-500/20">
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-body leading-relaxed">
                    ClickDeliver operates transparently under its official{' '}
                    <Link
                      href={APP_CONFIG.legal.privacyUrl}
                      className="font-semibold text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-500"
                    >
                      Privacy Policy
                    </Link>{' '}
                    and{' '}
                    <Link
                      href={APP_CONFIG.legal.termsUrl}
                      className="font-semibold text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-500"
                    >
                      Terms of Service
                    </Link>
                    . Business inquiries, partnerships, aur account-related requests ke liye owner
                    se direct rabta kiya ja sakta hai.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
