import React, { useState, useEffect, useCallback } from 'react';
import { Camera, AlertCircle, Loader2 } from 'lucide-react';

const FoodAnalysisApp = () => {
  const [tg, setTg] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-web-app.js';
    script.async = true;

    script.onload = () => {
      if (window.Telegram?.WebApp) {
        const webApp = window.Telegram.WebApp;
        setTg(webApp);
        try {
          webApp.ready();
          webApp.expand();
        } catch (err) {
          setError(`Telegram WebApp initialization failed: ${err.message}`);
        }
      } else {
        setError('Telegram WebApp is not available. Please open this app from Telegram.');
      }
      setIsLoading(false);
    };

    script.onerror = () => {
      setError('Failed to load Telegram WebApp script. Please check your internet connection and try again.');
      setIsLoading(false);
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleTakePhoto = useCallback(async () => {
    if (!tg) {
      setError('Telegram WebApp is not connected. Please reopen this app from Telegram.');
      return;
    }

    setError(null);

    try {
      tg.sendData(JSON.stringify({
        action: 'requestPhoto'
      }));
    } catch (err) {
      setError(`Failed to send photo request: ${err.message}`);
      return;
    }

    try {
      tg.close();
    } catch (err) {
      setError(`Failed to close WebApp: ${err.message}`);
    }
  }, [tg]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm p-4">
        <h1 className="text-xl font-bold text-center text-purple-600">Food Analyzer</h1>
      </header>

      <main className="flex-1 p-4">
        <div className="max-w-md mx-auto">
          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-red-700">{error}</p>
                <button
                  onClick={() => setError(null)}
                  className="text-xs text-red-500 underline mt-1"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-4">Анализ блюда</h2>

            {isLoading ? (
              <div className="flex items-center justify-center gap-2 text-gray-500 p-4">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Loading Telegram WebApp...</span>
              </div>
            ) : (
              <button
                onClick={handleTakePhoto}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Camera className="w-6 h-6" />
                <span>Сделать фото блюда</span>
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default FoodAnalysisApp;
