import Link from "next/link";
import { ArrowRight, MessagesSquare, PuzzleIcon, SplitSquareVertical, Upload, CheckCircle2, Sparkles } from "lucide-react";
import { AppHeader } from "@/components/align/app-header";
import { TransformationVisual } from "@/components/align/transformation-visual";
import { ExampleProjectCta } from "@/components/align/example-project-cta";

const PROBLEMS = [
  {
    icon: SplitSquareVertical,
    title: "Decisions become assumptions",
    body: "Without the reasoning behind a screen, teams fill gaps with guesses.",
  },
  {
    icon: MessagesSquare,
    title: "Handoffs lose intent",
    body: "Each retelling of the same design drifts a little further from what was meant.",
  },
  {
    icon: PuzzleIcon,
    title: "Teams communicate different stories",
    body: "Product, engineering, marketing, and QA end up working from different mental models.",
  },
];

const STEPS = [
  { icon: Upload, title: "Upload the interface", body: "Add a screenshot and describe the problem and objective." },
  { icon: CheckCircle2, title: "Confirm what the AI understands", body: "Review and edit one shared interpretation before it goes anywhere." },
  { icon: Sparkles, title: "Generate the alignment pack", body: "Get tailored, consistent documentation for every team involved." },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <AppHeader>
        <a href="#how-it-works" className="text-sm text-ink-muted hover:text-ink">
          How it works
        </a>
        <Link
          href="/new"
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-ink hover:bg-accent/90"
        >
          Try the demo
        </Link>
      </AppHeader>

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-16 sm:pt-24">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Design intelligence for product teams
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            One design. One shared understanding.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-muted">
            Upload a product design and turn it into clear, role-specific documentation for
            everyone bringing it to market.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/new"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-ink hover:bg-accent/90"
            >
              Analyse a design
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <ExampleProjectCta
              label="View example"
              className="inline-flex items-center gap-2 rounded-md border border-border-strong px-5 py-3 text-sm font-medium text-ink hover:bg-surface"
            />
          </div>

          <div className="mt-14">
            <TransformationVisual />
          </div>
        </section>

        <section className="border-t border-border bg-surface">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="max-w-2xl text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              The design is shared. The understanding is not.
            </h2>
            <p className="mt-3 max-w-2xl text-ink-muted">
              Designers repeatedly translate the same work for different teams, and important
              context becomes fragmented along the way.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {PROBLEMS.map((problem) => (
                <div key={problem.title} className="rounded-lg border border-border bg-paper p-5">
                  <problem.icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h3 className="mt-3 font-medium text-ink">{problem.title}</h3>
                  <p className="mt-2 text-sm text-ink-muted">{problem.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">How it works</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-sm font-medium text-ink">
                  {index + 1}
                </div>
                <h3 className="font-medium text-ink">{step.title}</h3>
                <p className="text-sm text-ink-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-border bg-surface">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="max-w-xl text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Give every team the context they need.
            </h2>
            <Link
              href="/new"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-ink hover:bg-accent/90"
            >
              Create an alignment pack
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-8 text-center text-xs text-ink-muted">
        Align AI is a hackathon prototype. It does not store your designs.
      </footer>
    </div>
  );
}
