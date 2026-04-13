
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from '../../../frontend/src/components/LoginForm';

describe('LoginForm.tsx — FR-005, FR-006, FR-007 form submission and validation orchestration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render all four input fields and login button — FR-001 through FR-005', () => {
    render(<LoginForm />);

    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Username')).toBeInTheDocument();
    expect(screen.getByLabelText('Email ID')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit login form/i })).toBeInTheDocument();
  });

  it('should render heading and description text — BR-002 positive first impression', () => {
    render(<LoginForm />);

    expect(screen.getByText('Login')).toBeInTheDocument();
    expect(screen.getByText('Enter your details below to proceed')).toBeInTheDocument();
  });

  it('should display all field validation errors when all fields are empty and login is clicked — FR-007', async () => {
    render(<LoginForm />);

    const loginButton = screen.getByRole('button', { name: /submit login form/i });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
      expect(screen.getByText('Username is required')).toBeInTheDocument();
      expect(screen.getByText('Email ID is required')).toBeInTheDocument();
      expect(screen.getByText('Password is required')).toBeInTheDocument();
    });
  });

  it('should display only Name error when Name is empty but other fields are valid — FR-007', async () => {
    render(<LoginForm />);

    await userEvent.type(screen.getByLabelText('Username'), 'john_doe');
    await userEvent.type(screen.getByLabelText('Email ID'), 'john@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'password123');

    const loginButton = screen.getByRole('button', { name: /submit login form/i });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
      expect(screen.queryByText('Username is required')).not.toBeInTheDocument();
      expect(screen.queryByText('Email ID is required')).not.toBeInTheDocument();
      expect(screen.queryByText('Password is required')).not.toBeInTheDocument();
    });
  });

  it('should display email format error when email is invalid — FR-003, FR-007', async () => {
    render(<LoginForm />);

    await userEvent.type(screen.getByLabelText('Name'), 'John Doe');
    await userEvent.type(screen.getByLabelText('Username'), 'john_doe');
    await userEvent.type(screen.getByLabelText('Email ID'), 'notanemail');
    await userEvent.type(screen.getByLabelText('Password'), 'password123');

    const loginButton = screen.getByRole('button', { name: /submit login form/i });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
    });
  });

  it('should display Login Successful message when all fields are valid and login is clicked — FR-006, FR-007', async () => {
    render(<LoginForm />);

    await userEvent.type(screen.getByLabelText('Name'), 'John Doe');
    await userEvent.type(screen.getByLabelText('Username'), 'john_doe');
    await userEvent.type(screen.getByLabelText('Email ID'), 'john@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'password123');

    const loginButton = screen.getByRole('button', { name: /submit login form/i });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText('Login Successful')).toBeInTheDocument();
    });
  });

  it('should NOT display Login Successful message when validation fails — FR-007', async () => {
    render(<LoginForm />);

    const loginButton = screen.getByRole('button', { name: /submit login form/i });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
    });

    expect(screen.queryByText('Login Successful')).not.toBeInTheDocument();
  });

  it('should hide form fields and show only success message after successful validation — FR-006', async () => {
    render(<LoginForm />);

    await userEvent.type(screen.getByLabelText('Name'), 'John Doe');
    await userEvent.type(screen.getByLabelText('Username'), 'john_doe');
    await userEvent.type(screen.getByLabelText('Email ID'), 'john@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'password123');

    const loginButton = screen.getByRole('button', { name: /submit login form/i });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText('Login Successful')).toBeInTheDocument();
    });

    expect(screen.queryByLabelText('Name')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Username')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Email ID')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Password')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /submit login form/i })).not.toBeInTheDocument();
  });

  it('should validate Name field accepts alphabetic characters and spaces only — FR-001', async () => {
    render(<LoginForm />);

    await userEvent.type(screen.getByLabelText('Name'), 'John123');
    await userEvent.type(screen.getByLabelText('Username'), 'john_doe');
    await userEvent.type(screen.getByLabelText('Email ID'), 'john@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'password123');

    const loginButton = screen.getByRole('button', { name: /submit login form/i });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText('Name must contain only letters and spaces')).toBeInTheDocument();
    });
  });

  it('should validate Username field accepts alphanumeric and special chars — FR-002', async () => {
    render(<LoginForm />);

    await userEvent.type(screen.getByLabelText('Name'), 'John Doe');
    await userEvent.type(screen.getByLabelText('Username'), 'john@doe');
    await userEvent.type(screen.getByLabelText('Email ID'), 'john@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'password123');

    const loginButton = screen.getByRole('button', { name: /submit login form/i });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(
        screen.getByText('Username must contain only letters, numbers, underscores, and hyphens')
      ).toBeInTheDocument();
    });
  });

  it('should have Login button with correct ARIA label — NFR-003', () => {
    render(<LoginForm />);

    const loginButton = screen.getByRole('button', { name: /submit login form/i });
    expect(loginButton.getAttribute('aria-label')).toBe('Submit login form');
  });

  it('should trigger validation on form submit not on field blur — FR-007 deferred validation', async () => {
    render(<LoginForm />);

    const nameInput = screen.getByLabelText('Name');
    await userEvent.type(nameInput, '');
    fireEvent.blur(nameInput);

    // No error should appear until form submission
    expect(screen.queryByText('Name is required')).not.toBeInTheDocument();

    const loginButton = screen.getByRole('button', { name: /submit login form/i });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
    });
  });

  it('should clear previous errors when user corrects input and re-submits — FR-007', async () => {
    render(<LoginForm />);

    const loginButton = screen.getByRole('button', { name: /submit login form/i });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
    });

    await userEvent.type(screen.getByLabelText('Name'), 'John Doe');
    await userEvent.type(screen.getByLabelText('Username'), 'john_doe');
    await userEvent.type(screen.getByLabelText('Email ID'), 'john@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'password123');

    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.queryByText('Name is required')).not.toBeInTheDocument();
      expect(screen.getByText('Login Successful')).toBeInTheDocument();
    });
  });

  it('should render with white background card and shadow — BR-002 visual appeal', () => {
    render(<LoginForm />);

    const formContainer = screen.getByText('Login').closest('.bg-white');
    expect(formContainer).toBeInTheDocument();
    expect(formContainer?.classList.contains('shadow-lg')).toBe(true);
  });

  it('should have responsive width constraint — NFR-003 responsive design', () => {
    render(<LoginForm />);

    const wrapper = screen.getByText('Login').closest('.w-full');
    expect(wrapper).toBeInTheDocument();
    expect(wrapper?.classList.contains('max-w-md')).toBe(true);
  });
});
