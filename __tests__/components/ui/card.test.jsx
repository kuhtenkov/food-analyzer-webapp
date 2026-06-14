import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/card';

describe('Card', () => {
  it('renders children correctly', () => {
    render(<Card>Card content</Card>);
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('applies default classes', () => {
    const { container } = render(<Card>Content</Card>);
    const cardEl = container.firstChild;
    expect(cardEl).toHaveClass(
      'rounded-lg',
      'border',
      'bg-card',
      'text-card-foreground',
      'shadow-sm'
    );
  });

  it('merges custom className with defaults', () => {
    const { container } = render(<Card className="w-full">Content</Card>);
    const cardEl = container.firstChild;
    expect(cardEl).toHaveClass('rounded-lg', 'w-full');
  });

  it('passes through additional props', () => {
    render(<Card data-testid="my-card" role="region">Content</Card>);
    const cardEl = screen.getByTestId('my-card');
    expect(cardEl).toHaveAttribute('role', 'region');
  });

  it('renders as a div element', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild.tagName).toBe('DIV');
  });
});

describe('CardHeader', () => {
  it('renders children correctly', () => {
    render(<CardHeader>Header content</CardHeader>);
    expect(screen.getByText('Header content')).toBeInTheDocument();
  });

  it('applies default classes', () => {
    const { container } = render(<CardHeader>Header</CardHeader>);
    const headerEl = container.firstChild;
    expect(headerEl).toHaveClass('flex', 'flex-col', 'space-y-1.5', 'p-6');
  });

  it('merges custom className', () => {
    const { container } = render(
      <CardHeader className="bg-gray-100">Header</CardHeader>
    );
    expect(container.firstChild).toHaveClass('p-6', 'bg-gray-100');
  });

  it('passes through additional props', () => {
    render(<CardHeader data-testid="header">Header</CardHeader>);
    expect(screen.getByTestId('header')).toBeInTheDocument();
  });
});

describe('CardTitle', () => {
  it('renders children correctly', () => {
    render(<CardTitle>My Title</CardTitle>);
    expect(screen.getByText('My Title')).toBeInTheDocument();
  });

  it('renders as an h3 element', () => {
    const { container } = render(<CardTitle>Title</CardTitle>);
    expect(container.firstChild.tagName).toBe('H3');
  });

  it('applies default classes', () => {
    const { container } = render(<CardTitle>Title</CardTitle>);
    const titleEl = container.firstChild;
    expect(titleEl).toHaveClass(
      'text-2xl',
      'font-semibold',
      'leading-none',
      'tracking-tight'
    );
  });

  it('merges custom className', () => {
    const { container } = render(
      <CardTitle className="text-red-600">Title</CardTitle>
    );
    expect(container.firstChild).toHaveClass('text-2xl', 'text-red-600');
  });

  it('passes through additional props', () => {
    render(<CardTitle data-testid="title" id="card-title">Title</CardTitle>);
    const titleEl = screen.getByTestId('title');
    expect(titleEl).toHaveAttribute('id', 'card-title');
  });
});

describe('CardContent', () => {
  it('renders children correctly', () => {
    render(<CardContent>Content here</CardContent>);
    expect(screen.getByText('Content here')).toBeInTheDocument();
  });

  it('applies default classes', () => {
    const { container } = render(<CardContent>Content</CardContent>);
    const contentEl = container.firstChild;
    expect(contentEl).toHaveClass('p-6', 'pt-0');
  });

  it('merges custom className', () => {
    const { container } = render(
      <CardContent className="space-y-4">Content</CardContent>
    );
    expect(container.firstChild).toHaveClass('p-6', 'pt-0', 'space-y-4');
  });

  it('passes through additional props', () => {
    render(<CardContent data-testid="content">Content</CardContent>);
    expect(screen.getByTestId('content')).toBeInTheDocument();
  });

  it('renders as a div element', () => {
    const { container } = render(<CardContent>Content</CardContent>);
    expect(container.firstChild.tagName).toBe('DIV');
  });
});
