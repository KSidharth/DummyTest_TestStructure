
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import FormField from '../../../frontend/src/components/FormField';

describe('FormField.tsx — FR-001 through FR-004 individual field rendering', () => {
  const mockRegistration = {
    name: 'testField',
    onChange: vi.fn(),
    onBlur: vi.fn(),
    ref: vi.fn(),
  };

  it('should render text input field with correct label', () => {
    render(
      <FormField
        label="Name"
        placeholder="John Doe"
        type="text"
        id="name"
        registration={mockRegistration}
        ariaLabel="Full name input field"
        ariaDescribedBy="name-error"
      />
    );

    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('John Doe')).toBeInTheDocument();
  });

  it('should render email input field with correct type', () => {
    render(
      <FormField
        label="Email ID"
        placeholder="john@example.com"
        type="email"
        id="email"
        registration={mockRegistration}
        ariaLabel="Email address input field"
        ariaDescribedBy="email-error"
      />
    );

    const input = screen.getByLabelText('Email ID') as HTMLInputElement;
    expect(input.type).toBe('email');
  });

  it('should render password input field with type password for character masking — FR-004, NFR-004', () => {
    render(
      <FormField
        label="Password"
        placeholder="••••••••"
        type="password"
        id="password"
        registration={mockRegistration}
        ariaLabel="Password input field"
        ariaDescribedBy="password-error"
      />
    );

    const input = screen.getByLabelText('Password') as HTMLInputElement;
    expect(input.type).toBe('password');
  });

  it('should display error message when error prop is provided — FR-007, NFR-005', () => {
    render(
      <FormField
        label="Username"
        placeholder="john_doe"
        type="text"
        id="username"
        registration={mockRegistration}
        error="Username is required"
        ariaLabel="Username input field"
        ariaDescribedBy="username-error"
      />
    );

    expect(screen.getByText('Username is required')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('should apply error styling when error is present — NFR-005', () => {
    render(
      <FormField
        label="Email ID"
        placeholder="john@example.com"
        type="email"
        id="email"
        registration={mockRegistration}
        error="Email ID is required"
        ariaLabel="Email address input field"
        ariaDescribedBy="email-error"
      />
    );

    const input = screen.getByLabelText('Email ID');
    expect(input.className).toContain('input-field-error');
  });

  it('should not display error message when error prop is undefined', () => {
    render(
      <FormField
        label="Name"
        placeholder="John Doe"
        type="text"
        id="name"
        registration={mockRegistration}
        ariaLabel="Full name input field"
        ariaDescribedBy="name-error"
      />
    );

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('should set aria-invalid to true when error exists — NFR-003 accessibility', () => {
    render(
      <FormField
        label="Password"
        placeholder="••••••••"
        type="password"
        id="password"
        registration={mockRegistration}
        error="Password is required"
        ariaLabel="Password input field"
        ariaDescribedBy="password-error"
      />
    );

    const input = screen.getByLabelText('Password');
    expect(input.getAttribute('aria-invalid')).toBe('true');
  });

  it('should set aria-invalid to false when no error exists — NFR-003 accessibility', () => {
    render(
      <FormField
        label="Password"
        placeholder="••••••••"
        type="password"
        id="password"
        registration={mockRegistration}
        ariaLabel="Password input field"
        ariaDescribedBy="password-error"
      />
    );

    const input = screen.getByLabelText('Password');
    expect(input.getAttribute('aria-invalid')).toBe('false');
  });

  it('should set aria-describedby only when error exists — NFR-003', () => {
    const { rerender } = render(
      <FormField
        label="Name"
        placeholder="John Doe"
        type="text"
        id="name"
        registration={mockRegistration}
        ariaLabel="Full name input field"
        ariaDescribedBy="name-error"
      />
    );

    let input = screen.getByLabelText('Name');
    expect(input.getAttribute('aria-describedby')).toBeNull();

    rerender(
      <FormField
        label="Name"
        placeholder="John Doe"
        type="text"
        id="name"
        registration={mockRegistration}
        error="Name is required"
        ariaLabel="Full name input field"
        ariaDescribedBy="name-error"
      />
    );

    input = screen.getByLabelText('Name');
    expect(input.getAttribute('aria-describedby')).toBe('name-error');
  });

  it('should have correct ARIA labels for screen readers — NFR-003', () => {
    render(
      <FormField
        label="Email ID"
        placeholder="john@example.com"
        type="email"
        id="email"
        registration={mockRegistration}
        ariaLabel="Email address input field"
        ariaDescribedBy="email-error"
      />
    );

    const input = screen.getByLabelText('Email ID');
    expect(input.getAttribute('aria-label')).toBe(
      'Email address input field'
    );
  });

  it('should render error icon when error is displayed — NFR-005 visual distinction', () => {
    render(
      <FormField
        label="Username"
        placeholder="john_doe"
        type="text"
        id="username"
        registration={mockRegistration}
        error="Username is required"
        ariaLabel="Username input field"
        ariaDescribedBy="username-error"
      />
    );

    const errorDiv = screen.getByRole('alert');
    const svg = errorDiv.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
  });

  it('should pass registration props to input element', () => {
    render(
      <FormField
        label="Name"
        placeholder="John Doe"
        type="text"
        id="name"
        registration={mockRegistration}
        ariaLabel="Full name input field"
        ariaDescribedBy="name-error"
      />
    );

    const input = screen.getByLabelText('Name');
    expect(input.getAttribute('name')).toBe('testField');
  });
});
