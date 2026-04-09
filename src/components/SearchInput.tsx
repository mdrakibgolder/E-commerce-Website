"use client";

import { useFormStatus } from "react-dom";

export function SearchInput() {
  const { pending } = useFormStatus();

  return (
    <form action="/search" method="get" className="flex-1 flex gap-2 max-w-xs">
      <input
        type="search"
        name="q"
        placeholder="Search..."
        className="w-full rounded-lg border border-[#e9ddc9] bg-white px-3 py-1.5 text-sm"
        disabled={pending}
      />
      <button type="submit" className="btn btn-primary text-sm px-2" disabled={pending}>
        {pending ? "..." : "Go"}
      </button>
    </form>
  );
}
