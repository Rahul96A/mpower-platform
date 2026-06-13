// Shared utilities (pure, no framework deps)
// Add date helpers, formatters (INR, phone), id generators, etc.

export function generateCorrelationId(): string {
  return 'corr_' + Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export const IN_PHONE_REGEX = /^(\+91|0)?[6-9]\d{9}$/;
