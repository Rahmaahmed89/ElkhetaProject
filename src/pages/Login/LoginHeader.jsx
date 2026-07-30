import { APP_NAME, APP_TAGLINE } from "@/core/constants/auth"
import { colors } from "@/core/constants/colors"
/**
 * Elkheta branding shown above the login card:
 * the app name and its tagline, centered.
 */
export default function LoginHeader() {
  return (
    <header className="flex flex-col items-center gap-2 text-center">
      <p className="text-4xl font-bold tracking-normal text-yellow-300">
        {APP_NAME}
      </p>

      <p className="text-xl font-medium text-white">{APP_TAGLINE}</p>
    </header>
  )
}
