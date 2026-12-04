import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/layout/LegalPageLayout';
import { TERMS_CONDITIONS_DATA } from '@/data/legalContent';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'ClickDeliver Terms & Conditions governing use of the ClickDeliver app and website for customers, shopkeepers, and riders.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  return <LegalPageLayout document={TERMS_CONDITIONS_DATA} activeRoute="terms" />;
}
