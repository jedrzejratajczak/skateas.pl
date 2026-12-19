'use client';

import { useEffect, useRef } from 'react';

const SITE_KEY = '7432de0e-7a54-47ea-9a6a-14d8cab4230e';
const SCRIPT_URL = 'https://js.hcaptcha.com/1/api.js?render=explicit&hl=pl';

type HCaptchaApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme: 'dark' | 'light';
      callback: (token: string) => void;
      'expired-callback': () => void;
    }
  ) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    hcaptcha?: HCaptchaApi;
  }
}

let scriptLoading: Promise<HCaptchaApi> | null = null;

const loadScript = () => {
  if (window.hcaptcha) {
    return Promise.resolve(window.hcaptcha);
  }
  scriptLoading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () =>
      window.hcaptcha ? resolve(window.hcaptcha) : reject(new Error('hCaptcha'));
    script.onerror = () => {
      scriptLoading = null;
      reject(new Error('hCaptcha'));
    };
    document.head.appendChild(script);
  });
  return scriptLoading;
};

type HCaptchaProps = {
  onVerify: (token: string) => void;
  onExpire: () => void;
};

export function HCaptcha({ onVerify, onExpire }: HCaptchaProps) {
  const container = useRef<HTMLDivElement>(null);
  const handlers = useRef({ onVerify, onExpire });
  handlers.current = { onVerify, onExpire };

  useEffect(() => {
    let widgetId: string | null = null;
    let active = true;

    loadScript()
      .then(api => {
        if (!(active && container.current)) {
          return;
        }
        widgetId = api.render(container.current, {
          sitekey: SITE_KEY,
          theme: 'dark',
          callback: token => handlers.current.onVerify(token),
          'expired-callback': () => handlers.current.onExpire()
        });
      })
      .catch(() => handlers.current.onExpire());

    return () => {
      active = false;
      if (widgetId !== null) {
        window.hcaptcha?.remove(widgetId);
      }
    };
  }, []);

  return <div ref={container} />;
}
