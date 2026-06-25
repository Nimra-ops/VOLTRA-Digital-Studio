const {
  isValidEmail,
  validateContactForm,
  validateNewsletterEmail,
} = require('../src/validation');

describe('isValidEmail', () => {
  it('accepts a standard email', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
  });

  it('accepts email with subdomain', () => {
    expect(isValidEmail('user@mail.example.co.uk')).toBe(true);
  });

  it('accepts email with plus addressing', () => {
    expect(isValidEmail('user+tag@example.com')).toBe(true);
  });

  it('rejects empty string', () => {
    expect(isValidEmail('')).toBe(false);
  });

  it('rejects whitespace-only string', () => {
    expect(isValidEmail('   ')).toBe(false);
  });

  it('rejects missing @', () => {
    expect(isValidEmail('userexample.com')).toBe(false);
  });

  it('rejects missing domain', () => {
    expect(isValidEmail('user@')).toBe(false);
  });

  it('rejects missing local part', () => {
    expect(isValidEmail('@example.com')).toBe(false);
  });

  it('rejects missing TLD', () => {
    expect(isValidEmail('user@example')).toBe(false);
  });

  it('rejects email with spaces', () => {
    expect(isValidEmail('user @example.com')).toBe(false);
  });

  it('trims leading/trailing whitespace before validation', () => {
    expect(isValidEmail('  user@example.com  ')).toBe(true);
  });

  it('returns false for non-string input (number)', () => {
    expect(isValidEmail(123)).toBe(false);
  });

  it('returns false for null', () => {
    expect(isValidEmail(null)).toBe(false);
  });

  it('returns false for undefined', () => {
    expect(isValidEmail(undefined)).toBe(false);
  });
});

describe('validateContactForm', () => {
  const validFields = {
    name: 'Jane Doe',
    email: 'jane@example.com',
    message: 'I need a website.',
  };

  it('returns null for valid input', () => {
    expect(validateContactForm(validFields)).toBeNull();
  });

  it('returns error when name is empty', () => {
    expect(validateContactForm({ ...validFields, name: '' })).toBe(
      'Please enter your name.'
    );
  });

  it('returns error when name is whitespace', () => {
    expect(validateContactForm({ ...validFields, name: '   ' })).toBe(
      'Please enter your name.'
    );
  });

  it('returns error when name is missing', () => {
    expect(
      validateContactForm({ email: 'a@b.com', message: 'hi' })
    ).toBe('Please enter your name.');
  });

  it('returns error for invalid email', () => {
    expect(
      validateContactForm({ ...validFields, email: 'bad-email' })
    ).toBe('Please enter a valid email address.');
  });

  it('returns error when email is empty', () => {
    expect(validateContactForm({ ...validFields, email: '' })).toBe(
      'Please enter a valid email address.'
    );
  });

  it('returns error when message is empty', () => {
    expect(validateContactForm({ ...validFields, message: '' })).toBe(
      'Please describe your project.'
    );
  });

  it('returns error when message is whitespace only', () => {
    expect(
      validateContactForm({ ...validFields, message: '   ' })
    ).toBe('Please describe your project.');
  });

  it('validates in order: name first, then email, then message', () => {
    expect(
      validateContactForm({ name: '', email: 'bad', message: '' })
    ).toBe('Please enter your name.');
  });
});

describe('validateNewsletterEmail', () => {
  it('returns null for valid email', () => {
    expect(validateNewsletterEmail('user@example.com')).toBeNull();
  });

  it('returns error for invalid email', () => {
    expect(validateNewsletterEmail('not-an-email')).toBe(
      'Please enter a valid email address.'
    );
  });

  it('returns error for empty string', () => {
    expect(validateNewsletterEmail('')).toBe(
      'Please enter a valid email address.'
    );
  });
});
