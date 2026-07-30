import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

/**
 * Reusable, RHF-connected input field with a leading icon, label,
 * optional password visibility toggle, and inline validation message.
 * Keeps the Login form declarative.
 *
 * @param {object} props
 * @param {import("react-hook-form").Control} props.control - RHF control
 * @param {string} props.name - field name
 * @param {string} props.label - visible label text
 * @param {React.ComponentType} [props.icon] - Lucide icon component
 * @param {(value: string) => string} [props.sanitize] - transforms the raw
 *   input value before it is committed to form state (e.g. digits-only).
 * @param {string} [props.type] - input type (e.g. "text", "password", "number")
 */
export default function InputField({
  control,
  name,
  label,
  icon: Icon,
  className,
  sanitize,
  type,
  ...inputProps
}) {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === "password"

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <div className="relative">
            {Icon ? (
              <Icon
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
              />
            ) : null}
            <FormControl>
              <Input
                {...field}
                type={isPassword ? (showPassword ? "text" : "password") : type}
                onChange={(event) => {
                  const nextValue = sanitize
                    ? sanitize(event.target.value)
                    : event.target.value
                  field.onChange(nextValue)
                }}
                {...inputProps}
                className={cn(
                  Icon && "pl-10",
                  isPassword && "pr-10",
                  className
                )}
              />
            </FormControl>

            {isPassword && (
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
              >
                {showPassword ? (
                  <EyeOff className="size-5" />
                ) : (
                  <Eye className="size-5" />
                )}
              </button>
            )}
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}