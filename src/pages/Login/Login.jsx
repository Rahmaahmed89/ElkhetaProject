import AuthLayout from "@/components/common/AuthLayout"
import LoginCard from "@/pages/Login/LoginCard"
import LoginForm from "@/pages/Login/LoginForm"
import LoginHeader from "@/pages/Login/LoginHeader"
/**
 * Login screen composition: branding header + card wrapping the form,
 * all centered inside the shared auth layout shell.
 */
export default function Login() {
  return (
    <AuthLayout>
      <LoginHeader />
      <LoginCard>
        <LoginForm />
      </LoginCard>
    </AuthLayout>
  )
}
