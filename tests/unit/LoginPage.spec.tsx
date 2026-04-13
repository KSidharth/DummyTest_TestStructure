
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import LoginPage from '../../../frontend/src/pages/LoginPage';

describe('LoginPage.tsx — page wrapper component', () => {
  it('should render LoginForm component', () => {
    render(<LoginPage />);
    expect(screen.getByText('Login')).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
  });

  it('should have full viewport height — NFR-003', () => {
    render(<LoginPage />);
    const pageContainer = screen.getByText('Login').closest('.min-h-screen');
    expect(pageContainer).toBeInTheDocument();
  });

  it('should center content — NFR-003', () => {
    render(<LoginPage />);
    const pageContainer = screen.getByText('Login').closest('.flex');
    expect(pageContainer?.classList.contains('items-center')).toBe(true);
    expect(pageContainer?.classList.contains('justify-center')).toBe(true);
  });

  it('should apply responsive padding — NFR-003', () => {
    render(<LoginPage />);
    const pageContainer = screen.getByText('Login').closest('.flex');
    expect(pageContainer?.classList.contains('px-4')).toBe(true);
    expect(pageContainer?.classList.contains('sm:px-6')).toBe(true);
    expect(pageContainer?.classList.contains('lg:px-8')).toBe(true);
  });
});
