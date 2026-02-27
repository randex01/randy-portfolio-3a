import Link from "next/link";
import { Button } from "@/components/ui/button";
import "@/styles/globals.css";

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <header className="text-center mb-12">
        <p className="text-sm font-semibold text-muted-foreground">Behind the pixels</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold mt-2 mb-4">The story, the craft, and the rhythm.</h1>
        <p className="text-lg text-muted-foreground">I’m Randy Babatuan, and I focus on creating clean, user-friendly designs.</p>
      </header>

      <section className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-12 text-center">
        <div>
          <p className="text-3xl font-bold">32</p>
          <p className="text-sm text-muted-foreground">Interfaces launched</p>
        </div>
        <div>
          <p className="text-3xl font-bold">14</p>
          <p className="text-sm text-muted-foreground">Community events hosted</p>
        </div>
        <div>
          <p className="text-3xl font-bold">120+</p>
          <p className="text-sm text-muted-foreground">Design experiments</p>
        </div>
        <div>
          <p className="text-3xl font-bold">6</p>
          <p className="text-sm text-muted-foreground">Communities served</p>
        </div>
      </section>

      <section className="space-y-8 mb-12">
        <div>
          <h2 className="text-xl font-semibold">Focus</h2>
          <h3 className="mt-2 font-medium">Builder-first mindset</h3>
          <p className="text-muted-foreground">I architect component systems, document them in Notion, and translate motion-heavy concepts into production-grade React.</p>
        </div>

        <div>
          <h3 className="mt-4 font-medium">People over pixels</h3>
          <p className="text-muted-foreground">Research sessions, student mentorship, and usability tests keep me anchored to real people—especially first-time tech users.</p>
        </div>

        <div>
          <h3 className="mt-4 font-medium">Systems thinking</h3>
          <p className="text-muted-foreground">From tokens to automation, I love simplifying handoffs so teams feel confident shipping ambitious work.</p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Beyond screens</h2>
        <p className="text-muted-foreground mb-4">I document playbooks, host critique sessions, and keep teams aligned with rituals that make collaboration feel lighter.</p>
        <div className="flex gap-3">
          <Button asChild>
            <Link href="/resume">View Online</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/resume.pdf">Download</Link>
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Recent chapters</h2>
        <div className="space-y-6">
          <article>
            <p className="text-sm font-semibold">2025</p>
            <p>Capstone Lead · Cordova Public College — Designing a smart campus toolkit that digitizes request forms, queues, and notifications.</p>
          </article>

          <article>
            <p className="text-sm font-semibold">2024</p>
            <p>Product Design Intern · Civic Innovation Lab — Built a Next.js + Supabase dashboard that cut reporting time by 60% for researchers.</p>
          </article>

          <article>
            <p className="text-sm font-semibold">2023</p>
            <p>UI Mentor · Dev Guild Cebu — Hosted weekly critiques and helped junior creatives translate Figma into clean code.</p>
          </article>
        </div>
      </section>
    </main>
  )
}