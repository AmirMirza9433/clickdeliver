export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  'https://clickdeliver.vercel.app'
).replace(/\/$/, '');

export interface OwnerInfo {
  name: string;
  role: string;
  photo: string;
  photoAlt: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  facebook: string;
  facebookHandle: string;
}

export interface LegalLinks {
  privacyUrl: string;
  termsUrl: string;
}

export interface AppInfo {
  name: string;
  tagline: string;
  slogan: string;
  description: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  location: string;
  address: string;
  mapUrl: string;
  playStoreUrl: string;
  appStoreUrl: string;
  packageId: string;
  owner: OwnerInfo;
  legal: LegalLinks;
  socials: {
    facebook: string;
    instagram: string;
    tiktok: string;
  };
}

export const APP_CONFIG: AppInfo = {
  name: 'ClickDeliver',
  tagline: 'Delivery or Ride dono asan',
  slogan: 'Har cheez aapke darwaze tak — fast, safe aur local!',
  description:
    'ClickDeliver Pakistan ka premier hyper-local delivery aur ride-booking platform hai. Grocery, medicine, food, custom orders aur ride booking — sab kuch Alipur Chattha mein ek tap par.',
  email: 'clickdeliver.app@gmail.com',
  phone: '+923712388070',
  phoneDisplay: '+92 371 2388070',
  location: 'Alipur Chattha, Gujranwala, Punjab, Pakistan',
  address: 'Iqbal Market, Near Itwar Bazar, Alipur Chattha, District Gujranwala, Punjab, Pakistan',
  mapUrl:
    'https://www.google.com/maps/dir/32.2688751,73.810257/ClickDeliver,+Alipur+Chatha,+52082,+Pakistan/@32.2655083,73.8153634,19.03z/data=!4m9!4m8!1m1!4e1!1m5!1m1!1s0x391f474dffff987b:0x9d1848e065ee3d23!2m2!1d73.8164441!2d32.2652379?entry=ttu&g_ep=EgoyMDI2MTIwMS4wIKXMDSoASAFQAw%3D%3D',
  playStoreUrl:
    'https://play.google.com/store/apps/details?id=com.clickdelivers.app&pcampaignid=web_share',
  appStoreUrl: 'https://apps.apple.com/app/clicks-deliver/id6813540581',
  packageId: 'com.clickdelivers.app',
  owner: {
    name: 'Amir Mirza',
    role: 'Founder & Owner',
    photo: '/amir.png',
    photoAlt: 'Amir Mirza, Founder & Owner of ClickDeliver in Alipur Chattha, Pakistan',
    phone: '+923029728089',
    phoneDisplay: '0302 9728089',
    email: 'amirmirza9433@gmail.com',
    facebook: 'https://www.facebook.com/amir.mirza1214/',
    facebookHandle: '@amir.mirza1214',
  },
  legal: {
    privacyUrl: '/privacy',
    termsUrl: '/terms',
  },
  socials: {
    facebook: 'https://www.facebook.com/profile.php?id=61591840280575',
    instagram: 'https://www.instagram.com/clickdeliver.app/?hl=en',
    tiktok: 'https://www.tiktok.com/@clickdeliver.app?is_from_webapp=1&sender_device=pc',
  },
};

export const NAV_ITEMS = [
  { label: 'Features', href: '/#features' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Custom Orders', href: '/#custom-orders' },
  { label: 'Ride', href: '/#ride' },
  { label: 'For Everyone', href: '/#roles' },
  { label: 'Reviews', href: '/#testimonials' },
  { label: 'About', href: '/#about' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
];
