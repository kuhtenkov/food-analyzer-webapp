import { useState, useEffect } from 'react';

const TELEGRAM_SCRIPT_URL = 'https://telegram.org/js/telegram-web-app.js';

/**
 * Loads the Telegram WebApp SDK and returns the initialized instance.
 */
export function useTelegramWebApp() {
  const [tg, setTg] = useState(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = TELEGRAM_SCRIPT_URL;
    script.async = true;
    script.onload = () => {
      if (window.Telegram?.WebApp) {
        const webApp = window.Telegram.WebApp;
        setTg(webApp);
        webApp.ready();
        webApp.expand();
      }
    };
    document.body.appendChild(script);
  }, []);

  return tg;
}
