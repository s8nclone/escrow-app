import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function NotFound() {
  return (
    <main className="bg-light min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <div className="text-8xl font-bold text-primary/20 mb-8">404</div>
      <h1 className="text-4xl font-bold text-foreground mb-4">Page not found</h1>
      <p className="text-text-muted max-w-md mx-auto mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex items-center gap-4">
        <Button><Link href="/">Go Home</Link></Button>
        <Button variant="outline"><Link href="/contact">Contact Support</Link></Button>
      </div>
    </main>
  );
}
