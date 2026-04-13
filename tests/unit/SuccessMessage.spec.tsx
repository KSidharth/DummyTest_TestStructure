
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import SuccessMessage from '../../../frontend/src/components/SuccessMessage';

describe('SuccessMessage.tsx — FR-006 success message display', () => {
  it('should render success message with correct text', () => {
    render(<SuccessMessage message="Login Successful" />);
    expect(screen.getByText('Login Successful')).toBeInTheDocument();
  });

  it('should render with role alert for screen reader announcement — NFR-003', () => {
    render(<SuccessMessage message="Login Successful" />);
    const messageContainer = screen.getByRole('alert');
    expect(messageContainer).toBeInTheDocument();
  });

  it('should have aria-live assertive for immediate screen reader feedback — NFR-003', () => {
    render(<SuccessMessage message="Login Successful" />);
    const messageContainer = screen.getByRole('alert');
    expect(messageContainer.getAttribute('aria-live')).toBe('assertive');
  });

  it('should have aria-atomic true for complete message readout — NFR-003', () => {
    render(<SuccessMessage message="Login Successful" />);
    const messageContainer = screen.getByRole('alert');
    expect(messageContainer.getAttribute('aria-atomic')).toBe('true');
  });

  it('should render success icon with correct styling — NFR-005 visual distinction', () => {
    render(<SuccessMessage message="Login Successful" />);
    const messageContainer = screen.getByRole('alert');
    const svg = messageContainer.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg?.classList.contains('text-green-600')).toBe(true);
  });

  it('should have success-message CSS class for green background styling — NFR-005', () => {
    render(<SuccessMessage message="Login Successful" />);
    const messageContainer = screen.getByRole('alert');
    expect(messageContainer.classList.contains('success-message')).toBe(true);
  });

  it('should have success-text CSS class on message text for bold green styling — NFR-005', () => {
    render(<SuccessMessage message="Login Successful" />);
    const messageText = screen.getByText('Login Successful');
    expect(messageText.classList.contains('success-text')).toBe(true);
  });

  it('should render custom message text dynamically', () => {
    render(<SuccessMessage message="Registration Complete" />);
    expect(screen.getByText('Registration Complete')).toBeInTheDocument();
  });

  it('should hide icon from screen readers using aria-hidden — NFR-003', () => {
    render(<SuccessMessage message="Login Successful" />);
    const svg = screen.getByRole('alert').querySelector('svg');
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
  });
});
