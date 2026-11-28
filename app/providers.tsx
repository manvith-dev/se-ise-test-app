"use client";

import { TweakTagsProvider, TweakTagsEditBar } from "@tweaktags/react";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <TweakTagsProvider apiBasePath="/api/tweaktags">
      {children}
      <TweakTagsEditBar />
    </TweakTagsProvider>
  );
}
