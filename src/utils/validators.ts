export const isValidEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const isStrongEnoughPassword = (value: string) =>
  value.length >= 8;
