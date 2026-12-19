'use client';

import { useEffect, useRef } from 'react';

const SITE_KEY = '7432de0e-7a54-47ea-9a6a-14d8cab4230e';
const SCRIPT_URL = 'https://js.hcaptcha.com/1/api.js?render=explicit&hl=pl';
const PRELOAD_MARGIN = '300px';

type HCaptchaApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme: 'dark';
      callback: (token: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
    }
  ) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    hcaptcha?: HCaptchaApi;
  }
}

let loading: Promise<HCaptchaApi> | null = null;

function loadHCaptcha() {
  if (window.hcaptcha) {
    return Promise.resolve(window.hcaptcha);
  }
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () =>
      window.hcaptcha
        ? resolve(window.hcaptcha)
        : reject(new Error('hCaptcha did not initialise'));
    script.onerror = () => {
      loading = null;
      script.remove();
      reject(new Error('hCaptcha failed to load'));
    };
    document.head.append(script);
  });
  return loading;
}

type HCaptchaProps = {
  onVerify: (token: string) => void;
  onExpire: () => void;
};

export function HCaptcha({ onVerify, onExpire }: HCaptchaProps) {
  const container = useRef<HTMLDivElement>(null);
  const handlers = useRef({ onVerify, onExpire });

  useEffect(() => {
    handlers.current = { onVerify, onExpire };
  }, [onVerify, onExpire]);

  useEffect(() => {
    const element = container.current;
    if (!element) {
      return;
    }
    let widgetId: string | null = null;
    let active = true;

    const mount = () =>
      loadHCaptcha()
        .then(api => {
          if (active && widgetId === null) {
            widgetId = api.render(element, {
              sitekey: SITE_KEY,
              theme: 'dark',
              callback: token => handlers.current.onVerify(token),
              'expired-callback': () => handlers.current.onExpire(),
              'error-callback': () => handlers.current.onExpire()
            });
          }
        })
        .catch(() => handlers.current.onExpire());

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer.disconnect();
          mount();
        }
      },
      { rootMargin: PRELOAD_MARGIN }
    );
    observer.observe(element.closest('form') ?? element);

    return () => {
      active = false;
      observer.disconnect();
      if (widgetId !== null) {
        window.hcaptcha?.remove(widgetId);
      }
    };
  }, []);

  return <div ref={container} className="min-h-[76px]" />;
}
