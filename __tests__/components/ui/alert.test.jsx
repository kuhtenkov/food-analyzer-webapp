import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Alert, AlertDescription } from '../../../components/ui/alert';

describe('Alert', () => {
  it('renders children correctly', () => {
    render(<Alert>Test alert content</Alert>);
    expect(screen.getByText('Test alert content')).toBeInTheDocument();
  });

  it('applies default classes', () => {
    const { container } = render(<Alert>Content</Alert>);
    const alertEl = container.firstChild;
    expect(alertEl).toHaveClass('rounded-lg', 'border', 'p-4');
  });

  it('merges custom className with defaults', () => {
    const { container } = render(<Alert className="bg-red-500">Content</Alert>);
    const alertEl = container.firstChild;
    expect(alertEl).toHaveClass('rounded-lg', 'border', 'p-4', 'bg-red-500');
  });

  it('passes through additional props', () => {
    render(<Alert data-testid="custom-alert" role="alert">Content</Alert>);
    const alertEl = screen.getByTestId('custom-alert');
    expect(alertEl).toHaveAttribute('role', 'alert');
  });

  it('renders as a div element', () => {
    const { container } = render(<Alert>Content</Alert>);
    expect(container.firstChild.tagName).toBe('DIV');
  });
});

describe('AlertDescription', () => {
  it('renders children correctly', () => {
    render(<AlertDescription>Description text</AlertDescription>);
    expect(screen.getByText('Description text')).toBeInTheDocument();
  });

  it('applies default classes', () => {
    const { container } = render(<AlertDescription>Text</AlertDescription>);
    const descEl = container.firstChild;
    expect(descEl).toHaveClass('text-sm');
  });

  it('merges custom className with defaults', () => {
    const { container } = render(
      <AlertDescription className="text-red-500">Text</AlertDescription>
    );
    const descEl = container.firstChild;
    expect(descEl).toHaveClass('text-sm', 'text-red-500');
  });

  it('passes through additional props', () => {
    render(
      <AlertDescription data-testid="desc" id="alert-desc">
        Text
      </AlertDescription>
    );
    const descEl = screen.getByTestId('desc');
    expect(descEl).toHaveAttribute('id', 'alert-desc');
  });

  it('renders as a div element', () => {
    const { container } = render(<AlertDescription>Text</AlertDescription>);
    expect(container.firstChild.tagName).toBe('DIV');
  });
});
