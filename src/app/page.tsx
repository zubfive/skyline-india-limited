import Link from "next/link";
import { HydrateClient } from "@/trpc/server";

export default async function Home() {
  return (
    <HydrateClient>
      <main className="flex min-h-screen items-center justify-center bg-white text-black">
        <div className="rounded-xl border border-gray-200 bg-white px-10 py-8 shadow-md">
          <h1 className="text-center text-2xl font-semibold tracking-wide">
            Skyline Ventures India limited
          </h1>

          <div className="mt-6 flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
            <span className="text-sm font-medium text-gray-700">EGM-Notice</span>
            <Link
              href="/EGM-Notice.pdf"
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
            >
              View
            </Link>
          </div>
        </div>
      </main>
    </HydrateClient>
  );
}
