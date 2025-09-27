"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const Diwali3DScene = dynamic(() => import("@/components/diwali-3d-scene"), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-purple-900 via-indigo-900 to-black">
      <div className="text-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent border-t-yellow-400 border-r-orange-400 mx-auto mb-6"></div>
          <div className="absolute inset-0 animate-ping rounded-full h-16 w-16 border-2 border-yellow-400 opacity-20"></div>
        </div>
        <h2 className="text-2xl font-bold text-yellow-400 mb-2">
          🪔 Loading Diwali Magic
        </h2>
        <p className="text-orange-300 animate-pulse">
          Preparing the Festival of Lights...
        </p>
      </div>
    </div>
  ),
});

export default function Home() {
  return (
    <main className="min-h-screen">
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-purple-900 via-indigo-900 to-black">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent border-t-yellow-400 border-r-orange-400 mx-auto mb-6"></div>
              <h2 className="text-2xl font-bold text-yellow-400 mb-2">
                🪔 Loading...
              </h2>
            </div>
          </div>
        }
      >
        <Diwali3DScene />
      </Suspense>
    </main>
  );
}
