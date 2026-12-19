export const HCAPTCHA_SITE_KEY = '7432de0e-7a54-47ea-9a6a-14d8cab4230e';

const PRODUCTION_HOSTS = ['skateas.pl', 'www.skateas.pl'];
const PREVIEW_HOST = /^[a-z0-9-]+--skateas\.netlify\.app$/;

export function isAllowedCaptchaHost(hostname: unknown) {
  return (
    typeof hostname === 'string' &&
    (PRODUCTION_HOSTS.includes(hostname) || PREVIEW_HOST.test(hostname))
  );
}

export const HONEYPOT_FIELD = 'website';
