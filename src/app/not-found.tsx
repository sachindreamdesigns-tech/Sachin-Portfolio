import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col bg-wall">
      <div className="wrap flex flex-1 flex-col justify-end pb-[12vh] pt-32">
        <h1 className="text-heading font-semibold">There&rsquo;s no room here.</h1>
        <p className="mt-6 max-w-[40ch] text-lead text-ink-soft">
          The page may have moved when the exhibition was rehung. The work is all on the floor plan.
        </p>
        <p className="mt-10">
          <Link href="/" className="btn btn--ink">
            Back to the entrance
          </Link>
        </p>
      </div>
      <div className="floor" aria-hidden />
    </main>
  );
}
