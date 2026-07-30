import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

/**
 * White card container for the login screen. Renders the "Welcome Back"
 * title and hosts the form (passed as children) in its content area.
 *
 * @param {object} props
 * @param {string} [props.title] - card heading text
 * @param {React.ReactNode} props.children - card body (typically the form)
 */
export default function LoginCard({ title = "Welcome Back", children }) {
  return (
    <Card className="w-full">
      
      <CardContent>{children}</CardContent>
    </Card>
  )
}
