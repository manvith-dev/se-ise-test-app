"use client";
import { useEffect } from "react";
import Link from "next/link";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("TweakTags admin render failed:", error);
  }, [error]);
  return (
    <main style={{ maxWidth: 600, margin: "3rem auto", padding: "1rem" }}>
      <h1>Admin dashboard could not load</h1>
      <p>
        Check the development server terminal and browser console for the error.
        Your saved content has not been reset.
      </p>
      {process.env.NODE_ENV === "development" ? (
        <pre style={{ whiteSpace: "pre-wrap" }}>{error.message}</pre>
      ) : null}
      <button onClick={reset}>Try again</button>{" "}
      <Link href="/">Go back home</Link>
    </main>
  );
}
