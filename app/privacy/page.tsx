import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/layout/LegalPageLayout';
import { PRIVACY_POLICY_DATA } from '@/data/legalContent';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'ClickDeliver Privacy Policy explaining how we collect, use, store, and protect your account, location, order, and verification information.',
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPolicyPage() {
  return <LegalPageLayout document={PRIVACY_POLICY_DATA} activeRoute="privacy" />;
}
