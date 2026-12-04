import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  FileText,
  Mail,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { APP_CONFIG } from '@/data/siteConfig';
import type { LegalDocument } from '@/data/legalContent';

interface LegalPageLayoutProps {
  document: LegalDocument;
  activeRoute: 'privacy' | 'terms';
}

export function LegalPageLayout({
  document,
  activeRoute,
}: LegalPageLayoutProps) {
  const isPrivacy = activeRoute === 'privacy';

  return (
    <>
      <Navbar />

      <main
        id="main-content"
        className="relative min-h-screen pt-28 sm:pt-32 pb-20 overflow-hidden"
      >
        {/* Background Glow */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Breadcrumb & Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-semibold bg-white dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 hover:border-blue-500/40 transition-colors shadow-sm"
            >
              <ArrowLeft className="w-4 h-4 text-blue-500" />
              <span>Back to ClickDeliver</span>
            </Link>

            <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 shadow-sm">
              <Link
                href="/privacy"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-colors ${
                  isPrivacy
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Privacy Policy</span>
              </Link>
              <Link
                href="/terms"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-colors ${
                  !isPrivacy
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Terms &amp; Conditions</span>
              </Link>
            </div>
          </div>

          {/* Document Header Card */}
          <div className="rounded-3xl p-6 sm:p-10 bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 backdrop-blur-2xl shadow-xl shadow-blue-500/5 mb-8">
            <div className="section-tag mb-4">
              {isPrivacy ? (
                <ShieldCheck className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
              ) : (
                <FileText className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
              )}
              <span>{document.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              {document.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-xs font-heading font-medium text-slate-600 dark:text-slate-400 mb-6 pb-6 border-b border-slate-200/80 dark:border-white/10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20">
                <Calendar className="w-3.5 h-3.5" />
                {document.version}
              </span>
              <span>{document.lastUpdated}</span>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-body leading-relaxed">
              {document.intro.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* Document Sections */}
          <div className="space-y-5">
            {document.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/10 backdrop-blur-xl shadow-sm"
              >
                <h2 className="text-lg sm:text-xl font-heading font-bold text-slate-900 dark:text-white mb-3 flex items-baseline gap-2.5">
                  <span className="text-blue-600 dark:text-blue-400 font-extrabold">
                    {section.number}.
                  </span>
                  <span>{section.title}</span>
                </h2>

                {section.paragraphs?.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-body leading-relaxed mb-3 last:mb-0"
                  >
                    {para}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2.5 mt-3">
                    {section.bullets.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-body leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5 flex-shrink-0" />
                        <span>
                          {item.label && (
                            <strong className="font-heading font-semibold text-slate-900 dark:text-white">
                              {item.label}:{' '}
                            </strong>
                          )}
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.groups && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    {section.groups.map((group) => (
                      <div
                        key={group.subtitle}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-white/10"
                      >
                        <h3 className="text-sm font-heading font-bold text-slate-900 dark:text-white mb-2.5">
                          {group.subtitle}
                        </h3>
                        <ul className="space-y-2">
                          {group.bullets.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-body leading-relaxed"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {section.footerNote && (
                  <p className="mt-4 text-sm font-heading font-semibold text-blue-600 dark:text-blue-400">
                    {section.footerNote}
                  </p>
                )}
              </section>
            ))}
          </div>

          {/* Quick Contact Strip */}
          <div className="mt-8 rounded-2xl p-6 bg-blue-50 dark:bg-slate-900/80 border border-blue-200/80 dark:border-blue-500/25 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-slate-700 dark:text-slate-300 font-body">
              <strong className="font-heading text-slate-900 dark:text-white">
                {APP_CONFIG.name}
              </strong>{' '}
              &mdash; Owned by {APP_CONFIG.owner.name}
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-heading font-semibold">
              <a
                href={`mailto:${APP_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline"
              >
                <Mail className="w-4 h-4" />
                <span>{APP_CONFIG.email}</span>
              </a>
              <a
                href={`tel:${APP_CONFIG.phone}`}
                className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                <Phone className="w-4 h-4" />
                <span>{APP_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
