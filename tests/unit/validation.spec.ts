
import { describe, it, expect } from 'vitest';
import {
  validateName,
  validateUsername,
  validateEmail,
  validatePassword,
} from '../../../frontend/src/utils/validation';

describe('validation.ts — FR-001 through FR-007 field validation logic', () => {
  describe('validateName — FR-001', () => {
    it('should return true for valid alphabetic name with spaces', () => {
      expect(validateName('John Doe')).toBe(true);
      expect(validateName('Mary Jane Watson')).toBe(true);
      expect(validateName('A')).toBe(true);
    });

    it('should return error message when name is empty', () => {
      expect(validateName('')).toBe('Name is required');
      expect(validateName('   ')).toBe('Name is required');
    });

    it('should return error message when name contains numbers', () => {
      expect(validateName('John123')).toBe(
        'Name must contain only letters and spaces'
      );
    });

    it('should return error message when name contains special characters', () => {
      expect(validateName('John@Doe')).toBe(
        'Name must contain only letters and spaces'
      );
      expect(validateName('John_Doe')).toBe(
        'Name must contain only letters and spaces'
      );
      expect(validateName('John-Doe')).toBe(
        'Name must contain only letters and spaces'
      );
    });

    it('should accept names with multiple spaces', () => {
      expect(validateName('Mary  Jane  Watson')).toBe(true);
    });
  });

  describe('validateUsername — FR-002', () => {
    it('should return true for valid alphanumeric username', () => {
      expect(validateUsername('john_doe')).toBe(true);
      expect(validateUsername('user123')).toBe(true);
      expect(validateUsername('admin')).toBe(true);
    });

    it('should return true for username with underscores and hyphens', () => {
      expect(validateUsername('john_doe')).toBe(true);
      expect(validateUsername('john-doe')).toBe(true);
      expect(validateUsername('user_123-test')).toBe(true);
    });

    it('should return error message when username is empty', () => {
      expect(validateUsername('')).toBe('Username is required');
      expect(validateUsername('   ')).toBe('Username is required');
    });

    it('should return error message when username contains spaces', () => {
      expect(validateUsername('john doe')).toBe(
        'Username must contain only letters, numbers, underscores, and hyphens'
      );
    });

    it('should return error message when username contains special characters other than - and _', () => {
      expect(validateUsername('user@123')).toBe(
        'Username must contain only letters, numbers, underscores, and hyphens'
      );
      expect(validateUsername('john.doe')).toBe(
        'Username must contain only letters, numbers, underscores, and hyphens'
      );
      expect(validateUsername('user#name')).toBe(
        'Username must contain only letters, numbers, underscores, and hyphens'
      );
    });

    it('should accept single-character usernames', () => {
      expect(validateUsername('a')).toBe(true);
      expect(validateUsername('1')).toBe(true);
    });
  });

  describe('validateEmail — FR-003', () => {
    it('should return true for valid email addresses', () => {
      expect(validateEmail('user@example.com')).toBe(true);
      expect(validateEmail('john.doe@company.co.uk')).toBe(true);
      expect(validateEmail('test+tag@domain.org')).toBe(true);
      expect(validateEmail('a@b.c')).toBe(true);
    });

    it('should return error message when email is empty', () => {
      expect(validateEmail('')).toBe('Email ID is required');
      expect(validateEmail('   ')).toBe('Email ID is required');
    });

    it('should return error message for invalid email formats', () => {
      expect(validateEmail('notanemail')).toBe(
        'Please enter a valid email address'
      );
      expect(validateEmail('missing@domain')).toBe(
        'Please enter a valid email address'
      );
      expect(validateEmail('@example.com')).toBe(
        'Please enter a valid email address'
      );
      expect(validateEmail('user@')).toBe(
        'Please enter a valid email address'
      );
      expect(validateEmail('user @example.com')).toBe(
        'Please enter a valid email address'
      );
    });

    it('should reject email with multiple @ symbols', () => {
      expect(validateEmail('user@@example.com')).toBe(
        'Please enter a valid email address'
      );
      expect(validateEmail('user@domain@example.com')).toBe(
        'Please enter a valid email address'
      );
    });

    it('should reject email without TLD', () => {
      expect(validateEmail('user@domain')).toBe(
        'Please enter a valid email address'
      );
    });
  });

  describe('validatePassword — FR-004', () => {
    it('should return true for non-empty password', () => {
      expect(validatePassword('password123')).toBe(true);
      expect(validatePassword('abc')).toBe(true);
      expect(validatePassword('!@#$%^&*()')).toBe(true);
      expect(validatePassword('a')).toBe(true);
    });

    it('should return error message when password is empty', () => {
      expect(validatePassword('')).toBe('Password is required');
      expect(validatePassword('   ')).toBe('Password is required');
    });

    it('should accept password with spaces in middle', () => {
      expect(validatePassword('pass word')).toBe(true);
    });

    it('should accept any characters as password', () => {
      expect(validatePassword('P@ssw0rd!#$%')).toBe(true);
      expect(validatePassword('にほんご')).toBe(true);
      expect(validatePassword('12345')).toBe(true);
    });
  });

  describe('Edge Cases — FR-007 comprehensive validation', () => {
    it('should handle null and undefined inputs gracefully', () => {
      expect(validateName(null as any)).toBe('Name is required');
      expect(validateUsername(undefined as any)).toBe('Username is required');
      expect(validateEmail(null as any)).toBe('Email ID is required');
      expect(validatePassword(undefined as any)).toBe('Password is required');
    });

    it('should trim whitespace before validation for empty check', () => {
      expect(validateName('  \t\n  ')).toBe('Name is required');
      expect(validateUsername('  \t  ')).toBe('Username is required');
      expect(validateEmail('  \n  ')).toBe('Email ID is required');
      expect(validatePassword('  \t\n  ')).toBe('Password is required');
    });

    it('should handle very long valid inputs', () => {
      const longName = 'A'.repeat(100);
      const longUsername = 'user_'.repeat(20);
      const longEmail = 'a'.repeat(50) + '@' + 'b'.repeat(40) + '.com';
      const longPassword = 'P'.repeat(200);

      expect(validateName(longName)).toBe(true);
      expect(validateUsername(longUsername)).toBe(true);
      expect(validateEmail(longEmail)).toBe(true);
      expect(validatePassword(longPassword)).toBe(true);
    });

    it('should handle mixed case inputs correctly', () => {
      expect(validateName('JoHn DoE')).toBe(true);
      expect(validateUsername('UsEr_NaMe123')).toBe(true);
      expect(validateEmail('UsEr@ExAmPlE.CoM')).toBe(true);
    });
  });
});
