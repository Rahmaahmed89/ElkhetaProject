/**
 * Authentication-related constants.
 * Centralized here so validation rules and UI copy stay in sync.
 */

export const APP_NAME = "Elkheta"
export const APP_TAGLINE = "Customer Service System"

export const PHONE_LENGTH = 11

/** Valid Egyptian mobile prefixes. */
export const VALID_PHONE_PREFIXES = ["010", "011", "012", "015"]

/** Only digits, exactly 11 chars, starting with a supported prefix. */
export const PHONE_REGEX = /^(010|011|012|015)\d{8}$/

export const PASSWORD_MIN_LENGTH = 8
export const PASSWORD_MAX_LENGTH = 50

export const VALIDATION_MESSAGES = {
  phone: {
    required: "Phone number is required",
    digitsOnly: "Phone number must contain digits only",
    length: `Phone number must be exactly ${PHONE_LENGTH} digits`,
    prefix: "Phone number must start with 010, 011, 012, or 015",
  },
  password: {
    required: "Password is required",
    min: `Password must be at least ${PASSWORD_MIN_LENGTH} characters`,
    max: `Password must be at most ${PASSWORD_MAX_LENGTH} characters`,
    whitespace: "Password cannot contain only spaces",
  },
}

export const AUTH_ERROR_MESSAGE = "Invalid credentials or account disabled"
