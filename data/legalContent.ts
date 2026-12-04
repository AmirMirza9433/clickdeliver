export interface LegalSubItem {
  label?: string;
  text: string;
}

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: LegalSubItem[];
  groups?: {
    subtitle: string;
    bullets: string[];
  }[];
  footerNote?: string;
}

export interface LegalDocument {
  title: string;
  badge: string;
  version: string;
  lastUpdated: string;
  intro: string[];
  sections: LegalSection[];
}

export const PRIVACY_POLICY_DATA: LegalDocument = {
  title: 'Privacy Policy',
  badge: 'Legal & Privacy',
  version: 'Version 1.1 · Updated July 10, 2026',
  lastUpdated: 'Last updated: July 2026',
  intro: [
    'ClickDeliver ("we", "us", or "our") respects your privacy. This Privacy Policy explains how we collect, use, store, and share information when you use the ClickDeliver mobile app, website (https://clickdeliver.vercel.app/), and related services.',
  ],
  sections: [
    {
      id: 'information-we-collect',
      number: '1',
      title: 'Information We Collect',
      bullets: [
        {
          label: 'Account Information',
          text: 'Name, email address, phone number, password (stored securely in hashed form), profile photo, role, and city.',
        },
        {
          label: 'Location Information',
          text: 'Delivery addresses, saved address coordinates, live rider location during active deliveries or rides, and map selections used for checkout or navigation.',
        },
        {
          label: 'Order and Service Information',
          text: 'Products ordered, cart contents, custom order messages, ride or parcel details, order status, payment method, delivery notes, ratings, and reviews.',
        },
        {
          label: 'Verification Information',
          text: 'For riders and shopkeepers: CNIC, driving license, bike details, shop details, business documents, and other verification data submitted for approval.',
        },
        {
          label: 'Communication Data',
          text: 'In-app chat messages, support conversations, and notification history.',
        },
        {
          label: 'Device and Usage Information',
          text: 'Device identifiers, app version, FCM push token, online/offline status, last active time, and basic usage data needed to operate the service.',
        },
        {
          label: 'Payment and Wallet Information',
          text: 'Payment method selections, wallet balance, deposit records, and transaction references. Sensitive payment credentials are handled by third-party payment providers where applicable.',
        },
      ],
    },
    {
      id: 'how-we-use-information',
      number: '2',
      title: 'How We Use Your Information',
      paragraphs: ['We use your information to:'],
      bullets: [
        { text: 'Create and manage your account.' },
        { text: 'Show relevant shops, products, riders, and services in your city.' },
        { text: 'Process orders, rides, deliveries, and payments.' },
        { text: 'Provide real-time tracking, chat, and push notifications.' },
        { text: 'Verify riders and shopkeepers.' },
        { text: 'Improve safety, prevent fraud, and enforce Platform policies.' },
        { text: 'Provide customer support and resolve disputes.' },
        { text: 'Send service updates, order alerts, and permitted promotional messages.' },
      ],
    },
    {
      id: 'location-data',
      number: '3',
      title: 'Location Data',
      paragraphs: [
        'Location data is used to assign deliveries, calculate fees, show maps, estimate arrival times, and improve service quality. Riders may share live location with customers during active trips. You can manage device location permissions through your phone settings, but some features may not work without location access.',
      ],
    },
    {
      id: 'push-notifications',
      number: '4',
      title: 'Push Notifications',
      paragraphs: [
        'We use Firebase Cloud Messaging (FCM) to send order updates, ride updates, chat messages, verification alerts, and other service notifications. You can control notification permissions in your device settings.',
      ],
    },
    {
      id: 'how-we-share-information',
      number: '5',
      title: 'How We Share Information',
      paragraphs: ['We may share information with:'],
      bullets: [
        { text: 'Shopkeepers, riders, and customers involved in your order or ride.' },
        { text: 'Payment providers such as JazzCash or EasyPaisa when you choose those methods.' },
        {
          text: 'Cloud and infrastructure providers used to host, store, and deliver the service, including Supabase for media storage and Google Maps services for location features.',
        },
        {
          text: 'Administrators and authorized sub-admins for support, verification, and city-based operations.',
        },
        { text: 'Law enforcement or regulators when required by law or to protect safety.' },
      ],
      footerNote: 'We do not sell your personal information.',
    },
    {
      id: 'data-storage-security',
      number: '6',
      title: 'Data Storage and Security',
      paragraphs: [
        'We use industry-standard safeguards such as encrypted transport (HTTPS), secure authentication tokens, password hashing, and access controls. However, no system is completely secure, and you use the Platform at your own risk.',
      ],
    },
    {
      id: 'data-retention',
      number: '7',
      title: 'Data Retention',
      paragraphs: [
        'We retain information for as long as needed to provide services, comply with legal obligations, resolve disputes, and enforce agreements. You may request account deletion through the app where available.',
      ],
    },
    {
      id: 'your-choices-rights',
      number: '8',
      title: 'Your Choices and Rights',
      paragraphs: ['Depending on your location, you may have the right to:'],
      bullets: [
        { text: 'Access or update your profile information.' },
        { text: 'Delete your account.' },
        { text: 'Control push notifications and location permissions on your device.' },
        { text: 'Contact us with privacy questions or complaints.' },
      ],
    },
    {
      id: 'childrens-privacy',
      number: '9',
      title: "Children's Privacy",
      paragraphs: ['ClickDeliver is not intended for users under 18 years of age.'],
    },
    {
      id: 'third-party-services',
      number: '10',
      title: 'International and Third-Party Services',
      paragraphs: [
        'Your information may be processed using third-party services such as Firebase, Google Maps, Supabase, and email or SMS providers. Their use of data is also governed by their own policies.',
      ],
    },
    {
      id: 'changes-to-policy',
      number: '11',
      title: 'Changes to This Policy',
      paragraphs: [
        'We may update this Privacy Policy from time to time. Updated versions will be made available in the app and on our website. Continued use after changes means you accept the revised policy.',
      ],
    },
    {
      id: 'contact-us',
      number: '12',
      title: 'Contact Us',
      paragraphs: ['For privacy questions or requests, contact us at:'],
      bullets: [
        { label: 'Website', text: 'https://clickdeliver.vercel.app/' },
        { label: 'Email', text: 'clickdeliver.app@gmail.com' },
        { label: 'Phone', text: '+923712388070' },
        { label: 'Support', text: 'In-app Help Center / Support Chat' },
      ],
    },
  ],
};

export const TERMS_CONDITIONS_DATA: LegalDocument = {
  title: 'Terms & Conditions',
  badge: 'Legal & Terms',
  version: 'Version 1.1 · Updated July 10, 2026',
  lastUpdated: 'Last updated: July 2026',
  intro: [
    'Welcome to ClickDeliver ("Platform", "we", "us", or "our"). ClickDeliver is a multi-sided marketplace and real-time delivery platform connecting customers, shopkeepers, and riders across supported cities in South Asia.',
    'By creating an account or using ClickDeliver, you agree to these Terms & Conditions. If you do not agree, please do not use the Platform.',
  ],
  sections: [
    {
      id: 'about-clickdeliver',
      number: '1',
      title: 'About ClickDeliver',
      paragraphs: [
        'ClickDeliver enables customers to browse products, place orders, book rides or parcel deliveries, track services in real time, and communicate with shopkeepers and riders. Shopkeepers can list products and manage orders. Riders can accept and fulfill delivery and ride requests. Learn more at https://clickdeliver.vercel.app/',
      ],
    },
    {
      id: 'eligibility',
      number: '2',
      title: 'Eligibility',
      paragraphs: [
        'You must be at least 18 years old and legally able to enter into a binding agreement. You must provide accurate registration information, select your city, and keep your account details up to date.',
      ],
    },
    {
      id: 'user-roles',
      number: '3',
      title: 'User Roles and Responsibilities',
      groups: [
        {
          subtitle: 'Customers',
          bullets: [
            'Provide accurate delivery addresses and contact details.',
            'Pay for orders using the selected payment method.',
            'Treat riders, shopkeepers, and support staff respectfully.',
            'Rate services honestly and fairly.',
          ],
        },
        {
          subtitle: 'Shopkeepers',
          bullets: [
            'Provide accurate shop, product, pricing, and availability information.',
            'Accept or reject orders promptly and prepare orders responsibly.',
            'Comply with local business, food safety, and tax laws.',
            'Maintain valid verification documents when requested.',
          ],
        },
        {
          subtitle: 'Riders',
          bullets: [
            'Maintain valid identity and vehicle documents as required by the Platform.',
            'Deliver orders safely, lawfully, and on time.',
            'Keep location sharing enabled during active deliveries when required.',
            'Do not engage in fraud, theft, harassment, or unsafe driving.',
          ],
        },
      ],
    },
    {
      id: 'orders-delivery-rides',
      number: '4',
      title: 'Orders, Delivery, and Rides',
      bullets: [
        {
          text: 'Order and ride availability depends on your selected city and nearby service partners.',
        },
        {
          text: 'Estimated delivery times are indicative and may vary due to traffic, weather, shop preparation time, or rider availability.',
        },
        {
          text: 'Order status may progress through stages such as Pending, Accepted, Preparing, Picked up, On the way, Delivered, or Cancelled.',
        },
        {
          text: 'ClickDeliver may cancel or restrict orders or accounts in cases of fraud, abuse, safety concerns, or policy violations.',
        },
      ],
    },
    {
      id: 'payments',
      number: '5',
      title: 'Payments',
      paragraphs: [
        'Supported payment methods may include Cash on Delivery (COD), JazzCash, EasyPaisa, wallet balance, or other methods made available in your city. You agree to pay all applicable product prices, delivery fees, app fees, taxes, and other charges shown at checkout. Failed or disputed payments may result in order cancellation or account restriction.',
      ],
    },
    {
      id: 'fees-pricing',
      number: '6',
      title: 'Fees and Pricing',
      paragraphs: [
        'Delivery fees, ride per-km fees, app fees, and banner rates may vary by city and are set by ClickDeliver administrators. Prices shown in the app at the time of order confirmation apply to that transaction.',
      ],
    },
    {
      id: 'cancellations-refunds',
      number: '7',
      title: 'Cancellations and Refunds',
      paragraphs: [
        'Cancellation rules may vary by order type, payment method, and order status. Refunds, where applicable, are processed according to Platform policy and payment provider rules. ClickDeliver may deduct applicable fees for completed or partially completed services.',
      ],
    },
    {
      id: 'ratings-reviews',
      number: '8',
      title: 'Ratings, Reviews, and Content',
      paragraphs: [
        'You may submit ratings and reviews for products, shops, and riders. You must not post abusive, false, misleading, or illegal content. ClickDeliver may remove content or restrict accounts that violate these rules.',
      ],
    },
    {
      id: 'communication-notifications',
      number: '9',
      title: 'Communication and Notifications',
      paragraphs: [
        'The Platform provides in-app chat and push notifications for order updates, ride updates, messages, and service announcements. You consent to receive service-related communications necessary to operate the Platform.',
      ],
    },
    {
      id: 'verification',
      number: '10',
      title: 'Verification',
      paragraphs: [
        'Riders and shopkeepers may be required to submit verification documents such as CNIC, driving license, or business details. ClickDeliver may approve, reject, suspend, or revoke access based on verification results.',
      ],
    },
    {
      id: 'prohibited-conduct',
      number: '11',
      title: 'Prohibited Conduct',
      paragraphs: ['You may not:'],
      bullets: [
        { text: 'Use the Platform for unlawful, fraudulent, or harmful activity.' },
        { text: 'Impersonate another person or misrepresent your identity.' },
        { text: 'Interfere with Platform security, servers, or other users.' },
        { text: 'Harass, threaten, or discriminate against others.' },
        { text: 'Upload malicious, infringing, or inappropriate content.' },
      ],
    },
    {
      id: 'account-suspension',
      number: '12',
      title: 'Account Suspension and Termination',
      paragraphs: [
        'We may suspend or terminate accounts that violate these Terms, create safety risks, or harm the Platform or its users. You may delete your account through the app where available.',
      ],
    },
    {
      id: 'limitation-of-liability',
      number: '13',
      title: 'Limitation of Liability',
      paragraphs: [
        'ClickDeliver facilitates connections between users and is not the seller of shopkeeper products except where explicitly stated. To the maximum extent permitted by law, ClickDeliver is not liable for indirect, incidental, or consequential damages arising from use of the Platform, actions of third-party users, delivery delays, product quality issues, or payment provider failures.',
      ],
    },
    {
      id: 'changes-to-terms',
      number: '14',
      title: 'Changes to These Terms',
      paragraphs: [
        'We may update these Terms from time to time. Updated versions will be published through the Platform and on our website. Continued use after changes means you accept the revised Terms.',
      ],
    },
    {
      id: 'governing-law',
      number: '15',
      title: 'Governing Law and Disputes',
      paragraphs: [
        'These Terms are governed by the laws applicable in the jurisdiction where ClickDeliver operates your selected city, unless otherwise required by local law. Disputes should first be reported to our support team.',
      ],
    },
    {
      id: 'contact-us',
      number: '16',
      title: 'Contact Us',
      paragraphs: ['For questions about these Terms, contact us at:'],
      bullets: [
        { label: 'Website', text: 'https://clickdeliver.vercel.app/' },
        { label: 'Email', text: 'clickdeliver.app@gmail.com' },
        { label: 'Phone', text: '+923712388070' },
        { label: 'Support', text: 'In-app Help Center / Support Chat' },
      ],
    },
  ],
};
