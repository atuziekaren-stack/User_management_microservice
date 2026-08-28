import crypto from 'crypto';

/**
 * Generates a random 6-character alphanumeric token using node crypto.
 */
export const generateSixDigitToken = (): string => {
  // 3 bytes = exactly 6 hex characters!
  return crypto.randomBytes(3).toString('hex').toUpperCase();
};

