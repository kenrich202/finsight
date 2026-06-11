/**
 * Utility to sanitize and mask sensitive PII (Personally Identifiable Information)
 * from bank statements or email texts before sending to external APIs.
 */

export function sanitizeSensitiveData(text: string): string {
  if (!text) return '';

  let sanitized = text;

  // 1. Mask credit/debit card numbers (13 to 16 digits)
  // Replaces the first 12 digits with Xs, keeping only the last 4 digits
  sanitized = sanitized.replace(/\b(?:\d[ -]*?){13,16}\b/g, (match) => {
    const clean = match.replace(/[ -]/g, '');
    const last4 = clean.slice(-4);
    return 'XXXX-XXXX-XXXX-' + last4;
  });

  // 2. Mask bank account numbers (typically 9 to 18 digits)
  // Replaces middle digits with Xs, keeping only the last 4 digits
  sanitized = sanitized.replace(/\b\d{9,18}\b/g, (match) => {
    if (match.length < 5) return match;
    const last4 = match.slice(-4);
    return 'X'.repeat(match.length - 4) + last4;
  });

  // 3. Mask email addresses
  sanitized = sanitized.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, 'user@example.com');

  // 4. Mask Indian Mobile numbers (10 digits, optionally prefixed with +91 or 91 or 0)
  sanitized = sanitized.replace(/(?:\+?91|0)?[ -]?[6-9]\d{9}\b/g, (match) => {
    // Keep format length but replace digits with X
    return match.replace(/\d/g, 'X').slice(0, -4) + 'XXXX';
  });

  // 5. Mask PAN Card Numbers (Standard format: 5 letters, 4 digits, 1 letter)
  sanitized = sanitized.replace(/\b[A-Z]{5}\d{4}[A-Z]\b/gi, 'XXXXX9999X');

  // 6. Mask Aadhaar Card Numbers (12 digits, often spaced or hyphenated)
  sanitized = sanitized.replace(/\b\d{4}[ -]?\d{4}[ -]?\d{4}\b/g, 'XXXX-XXXX-XXXX');

  return sanitized;
}
