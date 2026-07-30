import { z } from "zod"

import {
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PHONE_LENGTH,
  VALIDATION_MESSAGES,
} from "@/core/constants/auth"

const { phone, password } = VALIDATION_MESSAGES

export const loginSchema = z.object({
  phoneNumber: z
    .string({ required_error: phone.required })
    .trim()
    .min(1, { message: phone.required })
    .regex(/^\d+$/, { message: phone.digitsOnly })
    .length(PHONE_LENGTH, { message: phone.length })
    .refine((value) => /^(010|011|012|015)/.test(value), {
      message: phone.prefix,
    }),
  password: z
    .string({ required_error: password.required })
    .min(1, { message: password.required })
    .min(PASSWORD_MIN_LENGTH, { message: password.min })
    .max(PASSWORD_MAX_LENGTH, { message: password.max })
    .refine((value) => value.trim().length > 0, {
      message: password.whitespace,
    }),
})

export const loginDefaultValues = {
  phoneNumber: "",
  password: "",
}
