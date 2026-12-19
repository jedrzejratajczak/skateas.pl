'use client';

import { useEffect, useRef, useState } from 'react';

import { PhoneReveal } from '@/components/ui/contact-actions';
import { HCAPTCHA_SITE_KEY } from '@/lib/captcha';
import { cn } from '@/lib/cn';

const READY_CALLBACK = 'onHCaptchaReady';
const SCRIPT_URL = `https://js.hcaptcha.com/1/api.js?render=explicit&hl=pl&onload=${READY_CALLBACK}`;
const PRELOAD_MARGIN = '300px';
const INIT_TIMEOUT_MS = 5000;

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
    [READY_CALLBACK]?: () => void;
  }
}

let loading: Promise<HCaptchaApi> | null = null;

function loadHCaptcha() {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT_URL;
    script.async = true;
    let initTimer: number | undefined;
    let ready = false;
    const fail = (message: string) => {
      window.clearTimeout(initTimer);
      loading = null;
      delete window[READY_CALLBACK];
      script.remove();
      reject(new Error(message));
    };
    window[READY_CALLBACK] = () => {
      ready = true;
      window.clearTimeout(initTimer);
      if (window.hcaptcha) {
        resolve(window.hcaptcha);
      } else {
        fail('hCaptcha did not initialise');
      }
    };
    script.onload = () => {
      if (ready) {
        return;
      }
      initTimer = window.setTimeout(
        () => fail('hCaptcha did not initialise'),
        INIT_TIMEOUT_MS
      );
    };
    script.onerror = () => fail('hCaptcha failed to load');
    document.head.append(script);
  });
  return loading;
}

type HCaptchaProps = {
  onVerify: (token: string) => void;
  onExpire: () => void;
  error?: string;
};

export function HCaptcha({ onVerify, onExpire, error }: HCaptchaProps) {
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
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
              sitekey: HCAPTCHA_SITE_KEY,
              theme: 'dark',
              callback: token => handlers.current.onVerify(token),
              'expired-callback': () => handlers.current.onExpire(),
              'error-callback': () => handlers.current.onExpire()
            });
          }
        })
        .catch(() => {
          handlers.current.onExpire();
          if (active) {
            setFailed(true);
          }
        });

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

  return (
    <div className="flex flex-col items-start gap-2">
      <div ref={container} className={cn(!failed && 'min-h-[76px]')} />
      {error && (
        <span role="alert" className="text-small text-danger">
          {error}
        </span>
      )}
      {failed && (
        <div className="flex flex-col items-start gap-1">
          <p role="alert" className="max-w-sm text-small text-danger">
            Nie udało się załadować zabezpieczenia formularza. Odśwież stronę
            albo skontaktuj się z nami bezpośrednio:
          </p>
          <PhoneReveal />
        </div>
      )}
    </div>
  );
}
