import { Button } from '../components/ui'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="shell flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <h1 className="display t-page">Page not found</h1>
      <p className="t-lead mt-6 text-steel-600">The address may have changed. The home page links to everything on the site.</p>
      <Button to="/" variant="navy" className="mt-10">Go to the home page</Button>
    </section>
  )
}
