export const AUTH_VALIDATION = {
  email: {
    maxLength: 320,
  },

  password: {
    minLength: 12,
    maxLength: 128,
  },
} as const;
