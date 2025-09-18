import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/icons'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
      <div className="max-w-md">
        <Logo className="h-16 w-16 text-primary mx-auto mb-6" />
        <h1 className="text-5xl font-extrabold tracking-tight text-primary">404</h1>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
          Page Not Found
        </h2>
        <p className="mt-4 text-muted-foreground">
          Sorry, we couldn’t find the page you’re looking for. It might have been moved or deleted.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">Return to Ad Gallery</Link>
        </Button>
      </div>
    </div>
  )
}
