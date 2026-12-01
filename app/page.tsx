export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0c0c0c] text-neutral-100 selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className="relative z-10 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
          <a href="#" className="text-2xl font-bold tracking-tighter">
            tweak<span className="text-neutral-500">tags.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-neutral-400 md:flex">
            <a href="#product" className="transition hover:text-white">
              Product
            </a>
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a
              href="https://scarlettiron.github.io/tweaktags/"
              className="transition hover:text-white"
            >
              Documentation
            </a>
          </div>

          <a
            href="#features"
            data-tweaktags-nav-button
            className="rounded-lg border border-white/15 px-4 py-2.5 text-sm transition hover:bg-white hover:text-black"
          >
            Get started ↗
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section id="product" className="relative isolate overflow-hidden">
        {/* Grid background */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* Ambient glow */}
        <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[700px] w-[700px] rounded-full bg-neutral-500/10 blur-[140px]" />

        <div className="mx-auto max-w-7xl px-6 py-28 md:py-40 lg:px-12">
          {/* Announcement */}
          <div className="mb-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neutral-300 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neutral-200" />
            </span>

            <span
              data-tweaktags-announcement
              className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-300"
            >
              The next generation of content
            </span>
          </div>

          {/* Main heading */}
          <h1 className="max-w-5xl text-6xl font-semibold leading-[0.95] tracking-[-0.075em] sm:text-8xl lg:text-[140px]">
            <span data-tweaktags-hero-title className="block">
              Make the web.
            </span>

            <span
              data-tweaktags-hero-title-secondary
              className="block text-neutral-600"
            >
              Yours.
            </span>
          </h1>

          <p
            data-tweaktags-hero-description
            className="mt-10 max-w-xl text-lg leading-relaxed text-neutral-400 md:text-xl"
          >
            A better way to manage content. Edit directly on your website,
            without dashboards, complexity or unnecessary workflows.
          </p>

          {/* Actions */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="https://scarlettiron.github.io/tweaktags/"
              className="group flex items-center gap-5 rounded-lg bg-neutral-100 px-6 py-4 text-sm font-semibold text-black transition hover:bg-neutral-300"
            >
              <span data-tweaktags-button-text>Start building</span>

              <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                ↗
              </span>
            </a>

            <a
              href="#features"
              data-tweaktags-secondary-button
              className="rounded-lg border border-white/15 bg-white/[0.03] px-6 py-4 text-sm font-medium text-neutral-300 transition hover:bg-white/10"
            >
              Explore features
            </a>
          </div>
        </div>
      </section>

      {/* Information strip */}
      <section className="border-y border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/10 px-6 lg:px-12">
          {[
            ["01", "OPEN SOURCE"],
            ["02", "SELF-HOSTED"],
            ["03", "DEVELOPER FIRST"],
          ].map(([number, label]) => (
            <div
              key={number}
              className="flex flex-col gap-2 py-6 text-center md:flex-row md:items-center md:justify-center md:gap-4"
            >
              <span className="font-mono text-xs text-neutral-600">
                {number} /
              </span>

              <span className="text-[10px] tracking-widest text-neutral-400 md:text-xs">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
              The experience / 01
            </p>

            <h2
              data-tweaktags-features-heading
              className="text-4xl font-semibold tracking-tighter md:text-6xl"
            >
              Less friction.
              <br />
              More creation.
            </h2>
          </div>

          <p
            data-tweaktags-features-description
            className="max-w-xs text-sm leading-relaxed text-neutral-500"
          >
            Everything you need to manage your content. Nothing you don&apos;t..
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid auto-rows-fr gap-4 md:grid-cols-3">
          {/* Large feature card */}
          <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#141414] p-8 transition-colors hover:border-white/25 md:col-span-2 md:row-span-2 md:p-10">
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/5 blur-[100px]" />

            <span className="font-mono text-xs tracking-widest text-neutral-500">
              01 / EXPERIENCE
            </span>

            <h3
              data-tweaktags-feature-one-title
              className="mt-8 text-4xl font-medium tracking-tighter md:text-5xl"
            >
              What you see is
              <br />
              what you edit.
            </h3>

            <p
              data-tweaktags-feature-one-description
              className="mt-4 max-w-md leading-relaxed text-neutral-500"
            >
              Your website is your editor. Change anything, right where it
              lives.
            </p>

            {/* Editor visual */}
            <div className="mt-12 -rotate-2 rounded-xl border border-white/15 bg-[#1b1b1b] p-5 shadow-2xl transition-transform duration-500 group-hover:rotate-0 md:mt-16 md:p-8">
              <div className="flex items-center gap-5 border-b border-white/10 pb-4 text-sm text-neutral-400">
                <span className="font-bold">B</span>
                <span className="italic">I</span>
                <span className="underline">U</span>
                <span>≡</span>
                <span>↗</span>

                <span className="ml-auto font-mono text-[10px] text-neutral-600">
                  EDIT MODE
                </span>
              </div>

              <div className="relative mt-6 border border-dashed border-neutral-500 p-5">
                <span className="absolute -top-3 left-3 bg-[#1b1b1b] px-2 font-mono text-[10px] text-neutral-400">
                  hero-title
                </span>

                <span
                  data-tweaktags-editor-demo
                  className="text-3xl font-semibold tracking-tighter md:text-5xl"
                >
                  Hello, world.
                </span>

                <span className="ml-1 inline-block h-8 w-0.5 animate-pulse bg-white align-middle" />
              </div>

              <div className="mt-5 flex items-center justify-between text-xs text-neutral-500">
                <span>✓ Changes saved</span>
                <span>Just now</span>
              </div>
            </div>
          </article>

          {/* Database card */}
          <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#141414] p-8 transition hover:border-white/25">
            <span className="font-mono text-xs tracking-widest text-neutral-500">
              02 / INFRASTRUCTURE
            </span>

            <svg
              viewBox="0 0 120 100"
              fill="none"
              className="my-6 h-24 w-28 text-neutral-500 transition-transform duration-500 group-hover:-translate-y-2"
            >
              <ellipse cx="60" cy="20" rx="38" ry="13" stroke="currentColor" />
              <path d="M22 20V70C22 88 98 88 98 70V20" stroke="currentColor" />
              <path
                d="M22 37C22 55 98 55 98 37M22 53C22 71 98 71 98 53"
                stroke="currentColor"
              />
              <circle cx="98" cy="20" r="4" fill="white" />
            </svg>

            <h3
              data-tweaktags-feature-two-title
              className="text-3xl font-medium tracking-tighter"
            >
              Your data.
              <br />
              Your rules.
            </h3>

            <p
              data-tweaktags-feature-two-description
              className="mt-4 text-sm leading-relaxed text-neutral-500"
            >
              Powered by your own database. Complete control, zero vendor
              lock-in.
            </p>
          </article>

          {/* Developer card */}
          <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#141414] p-8 transition hover:border-white/25">
            <span className="font-mono text-xs tracking-widest text-neutral-500">
              03 / SIMPLICITY
            </span>

            <div className="my-7 font-mono text-5xl tracking-tighter text-neutral-600 transition-colors group-hover:text-neutral-300">
              &lt;/&gt;
            </div>

            <h3
              data-tweaktags-feature-three-title
              className="text-3xl font-medium tracking-tighter"
            >
              One attribute.
              <br />
              Infinite possibilities.
            </h3>

            <p
              data-tweaktags-feature-three-description
              className="mt-4 text-sm leading-relaxed text-neutral-500"
            >
              Transform ordinary HTML into editable content with a single
              attribute.
            </p>
          </article>

          {/* Code card */}
          <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414] p-8 md:col-span-3">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <span className="font-mono text-xs tracking-widest text-neutral-500">
                  04 / DEVELOPER EXPERIENCE
                </span>

                <h3
                  data-tweaktags-code-title
                  className="mt-5 text-3xl font-medium tracking-tighter md:text-4xl"
                >
                  Ridiculously simple.
                </h3>

                <p
                  data-tweaktags-code-description
                  className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-500"
                >
                  No complicated setup. Just mark your content and start
                  editing.
                </p>
              </div>

              <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#0a0a0a] p-6 font-mono text-xs leading-loose md:text-sm">
                <div className="mb-5 flex gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
                  <span className="ml-auto text-neutral-600">page.tsx</span>
                </div>

                <div className="whitespace-nowrap text-neutral-500">
                  &lt;h1{" "}
                  <span className="text-neutral-200">data-tweaktags-title</span>
                  &gt;
                </div>

                <div className="pl-6 text-neutral-100">Hello, world.</div>

                <div className="text-neutral-500">&lt;/h1&gt;</div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden border-t border-white/10">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-6 py-28 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">
            The future is editable
          </p>

          <h2
            data-tweaktags-cta-title
            className="mx-auto mt-8 max-w-4xl text-5xl font-semibold tracking-[-0.06em] md:text-8xl"
          >
            Your website.
            <br />
            <span className="text-neutral-600">Reimagined.</span>
          </h2>

          <a
            href="https://scarlettiron.github.io/tweaktags/"
            data-tweaktags-cta-button
            className="mt-10 inline-block rounded-lg bg-neutral-100 px-8 py-4 text-sm font-semibold text-black transition hover:scale-105 hover:bg-neutral-300"
          >
            Get started ↗
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8 lg:px-12">
          <span className="text-xl font-bold tracking-tighter">
            tweak<span className="text-neutral-600">tags.</span>
          </span>

          <p data-tweaktags-footer-text className="text-xs text-neutral-500">
            Built for a better web.
          </p>

          <span className="font-mono text-xs text-neutral-600">
            © 2026 TweakTags
          </span>
        </div>
      </footer>
    </main>
  );
}
