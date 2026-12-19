export const site = {
  name: 'Akademia Skateboardingu',
  url: 'https://skateas.pl',
  email: 'akademiaskateboardingu@gmail.com',
  phone: {
    href: 'tel:+48732427072',
    label: '+48 732 427 072'
  },
  socials: {
    facebook: 'https://www.facebook.com/SkateAcademy.Wro',
    instagram: 'https://www.instagram.com/akademiaskateboardingu/profilecard/'
  },
  documents: {
    privacyPolicy: '/home/docs/polityka-prywatnosci.pdf',
    rules: '/home/docs/regulamin.pdf',
    participationConsent: '/home/docs/zgoda-na-udzial-w-zajeciach.pdf',
    tripConsent: '/home/docs/zgoda-na-wycieczke.pdf',
    certificate: '/home/docs/certyfikat.pdf'
  }
} as const;

export const socialLinks = [
  { network: 'facebook', label: 'Facebook', href: site.socials.facebook },
  { network: 'instagram', label: 'Instagram', href: site.socials.instagram }
] as const;
