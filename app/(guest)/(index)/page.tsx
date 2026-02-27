import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <section className="max-w-2xl text-center">
        <p className="text-sm font-semibold text-muted-foreground mb-3">Portfolio 2026</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-4">
          Hey, I’m Randy Babatuan — I design and develop responsive frontend interfaces with a focus on clean UI/UX.
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground mb-6">
          Based in Cebu, I help small teams design striking interfaces, speed up iteration, and deliver robust front-end systems with Next.js, Tailwind, and TypeScript.
        </p>

        <div className="flex flex-col items-center gap-4">
          <Button asChild>
            <Link href="/projects">View projects</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}