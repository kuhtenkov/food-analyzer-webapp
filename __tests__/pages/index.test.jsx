import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import FoodAnalysisApp from '../../pages/index';

// Mock lucide-react Camera icon
jest.mock('lucide-react', () => ({
  Camera: ({ className }) => <svg data-testid="camera-icon" className={className} />,
}));

describe('FoodAnalysisApp', () => {
  let originalTelegram;

  beforeEach(() => {
    originalTelegram = window.Telegram;
    delete window.Telegram;
  });

  afterEach(() => {
    if (originalTelegram) {
      window.Telegram = originalTelegram;
    } else {
      delete window.Telegram;
    }
    // Clean up injected scripts
    document.querySelectorAll('script[src*="telegram"]').forEach((s) => s.remove());
  });

  it('renders the app header', () => {
    render(<FoodAnalysisApp />);
    expect(screen.getByText('Food Analyzer')).toBeInTheDocument();
  });

  it('renders the analysis section heading', () => {
    render(<FoodAnalysisApp />);
    expect(screen.getByText('Анализ блюда')).toBeInTheDocument();
  });

  it('renders the take photo button', () => {
    render(<FoodAnalysisApp />);
    expect(screen.getByText('Сделать фото блюда')).toBeInTheDocument();
  });

  it('renders the Camera icon inside the button', () => {
    render(<FoodAnalysisApp />);
    expect(screen.getByTestId('camera-icon')).toBeInTheDocument();
  });

  it('injects Telegram WebApp script on mount', () => {
    render(<FoodAnalysisApp />);
    const scripts = document.querySelectorAll('script[src*="telegram-web-app"]');
    expect(scripts.length).toBe(1);
    expect(scripts[0].src).toBe('https://telegram.org/js/telegram-web-app.js');
    expect(scripts[0].async).toBe(true);
  });

  it('calls Telegram WebApp ready and expand when script loads', () => {
    const mockReady = jest.fn();
    const mockExpand = jest.fn();

    render(<FoodAnalysisApp />);

    // Simulate Telegram WebApp being available
    window.Telegram = {
      WebApp: {
        ready: mockReady,
        expand: mockExpand,
        sendData: jest.fn(),
        close: jest.fn(),
      },
    };

    // Simulate script onload
    const script = document.querySelector('script[src*="telegram-web-app"]');
    act(() => {
      script.onload();
    });

    expect(mockReady).toHaveBeenCalledTimes(1);
    expect(mockExpand).toHaveBeenCalledTimes(1);
  });

  it('does nothing on button click when Telegram is not initialized', () => {
    render(<FoodAnalysisApp />);
    const button = screen.getByText('Сделать фото блюда');

    // Should not throw
    fireEvent.click(button);
  });

  it('sends data and closes WebApp on button click when Telegram is available', () => {
    const mockSendData = jest.fn();
    const mockClose = jest.fn();

    render(<FoodAnalysisApp />);

    // Simulate Telegram WebApp being available
    window.Telegram = {
      WebApp: {
        ready: jest.fn(),
        expand: jest.fn(),
        sendData: mockSendData,
        close: mockClose,
      },
    };

    // Trigger script load to set tg state
    const script = document.querySelector('script[src*="telegram-web-app"]');
    act(() => {
      script.onload();
    });

    // Click the take photo button
    const button = screen.getByText('Сделать фото блюда');
    fireEvent.click(button);

    expect(mockSendData).toHaveBeenCalledWith(
      JSON.stringify({ action: 'requestPhoto' })
    );
    expect(mockClose).toHaveBeenCalledTimes(1);
  });

  it('does not call ready/expand if Telegram.WebApp is undefined', () => {
    render(<FoodAnalysisApp />);

    // Telegram object exists but no WebApp
    window.Telegram = {};

    const script = document.querySelector('script[src*="telegram-web-app"]');
    act(() => {
      script.onload();
    });

    // No error should occur — test passes if no exception
  });

  it('applies correct styling classes to header', () => {
    render(<FoodAnalysisApp />);
    const header = screen.getByText('Food Analyzer').closest('header');
    expect(header).toHaveClass('bg-white', 'shadow-sm', 'p-4');
  });

  it('applies correct styling classes to the button', () => {
    render(<FoodAnalysisApp />);
    const button = screen.getByText('Сделать фото блюда').closest('button');
    expect(button).toHaveClass(
      'w-full',
      'bg-purple-600',
      'hover:bg-purple-700',
      'text-white',
      'p-4',
      'rounded-lg'
    );
  });
});
