import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { AlertCircle, Loader2, Lock, LogIn, Phone } from "lucide-react"

import InputField from "@/components/common/InputField"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import {
  AUTH_ERROR_MESSAGE,
  PASSWORD_MAX_LENGTH,
  PHONE_LENGTH,
} from "@/core/constants/auth"
import { loginDefaultValues, loginSchema } from "@/pages/Login/loginSchema"
import { useNavigate } from "react-router-dom"; 

/** Keep only digits and cap the length at the allowed phone length. */
function sanitizePhone(value) {
  return value.replace(/\D/g, "").slice(0, PHONE_LENGTH)
}

/**
 * Login form: phone number + password with inline validation, a top-level
 * auth error alert, and a submit button with a loading state.
 *
 * @param {object} props
 * @param {(values: { phoneNumber: string, password: string }) => Promise<void>} [props.onSubmit]
 *   optional submit handler. Should throw to surface the auth error alert.
 */
export default function LoginForm({ onSubmit }) {
  const [authError, setAuthError] = useState("")

  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: loginDefaultValues,
    mode: "onSubmit",
  })

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = form

  const navigate = useNavigate(); 

  async function handleValidSubmit(values) {
  setAuthError("");

  try {
    // محاكاة انتظار الرد من السيرفر
    await new Promise((resolve) => setTimeout(resolve, 1200));

    console.log("[v0] Login submitted:", values);

    // الانتقال إلى صفحة Home
    navigate("/dashboard");
   // navigate("/Home");

  } catch {
    setAuthError(AUTH_ERROR_MESSAGE);
  }
}

  return (
    <>
      {authError ? (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle aria-hidden="true" className="size-5 shrink-0" />
          <AlertDescription>{authError}</AlertDescription>
        </Alert>
      ) : null}

      <Form {...form}>
        <form
          onSubmit={handleSubmit(handleValidSubmit)}
          noValidate
          className="flex flex-col gap-5"
        >
          <InputField
            control={control}
            name="phoneNumber"
            label="Phone Number"
            icon={Phone}
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="Enter your phone number"
            sanitize={sanitizePhone}
            maxLength={PHONE_LENGTH}
          />

          <InputField
            control={control}
            name="password"
            label="Password"
            icon={Lock}
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            maxLength={PASSWORD_MAX_LENGTH}
          />

          <Button
            type="submit"
            size="lg"
            className="mt-1 w-full"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 aria-hidden="true" className="animate-spin" />
                Signing In...
              </>
            ) : (
              <>
                <LogIn aria-hidden="true" />
                Sign In
              </>
            )}
          </Button>
        </form>
      </Form>
    </>
  )
}
