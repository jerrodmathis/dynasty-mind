import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(app)/_authed/_nav/account')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_authed/account"!</div>
}
