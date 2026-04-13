
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../../../frontend/src/App';

describe('App.tsx — BR-001, BR-002 root component structure', () => {
  it('should render without crashing', () => {
    render(<App />);
    expect(screen.getByText('Login')).toBeInTheDocument();
  });

  it('should render LoginForm component', () => {
    render(<App />);
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Username')).toBeInTheDocument();
    expect(screen.getByLabelText('Email ID')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
  });

  it('should center LoginForm in viewport — NFR-003 responsive layout', () => {
    render(<App />);
    const container = screen.getByText('Login').closest('.flex');
    expect(container?.classList.contains('items-center')).toBe(true);
    expect(container?.classList.contains('justify-center')).toBe(true);
    expect(container?.classList.contains('min-h-screen')).toBe(true);
  });

  it('should apply responsive padding — NFR-003', () => {
    render(<App />);
    const container = screen.getByText('Login').closest('.flex');
    expect(container?.classList.contains('px-4')).toBe(true);
    expect(container?.classList.contains('sm:px-6')).toBe(true);
    expect(container?.classList.contains('lg:px-8')).toBe(true);
  });
});
