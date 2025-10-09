"use client";

import { useMemo, useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

type User = {
  id: string;
  name: string;
  email: string;
};

export default function UsersTable({ initialUsers }: { initialUsers: User[] }) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<"name" | "email">("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [selected, setSelected] = useState<User | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    let list = initialUsers.filter(
      (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
    );

    list = list.sort((a, b) => {
      const aKey = a[sortKey];
      const bKey = b[sortKey];
      if (aKey < bKey) return sortDir === "asc" ? -1 : 1;
      if (aKey > bKey) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return list;
  }, [initialUsers, query, sortKey, sortDir]);

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search users by name or email..."
            className="block w-full rounded-md border border-gray-200 py-2 pl-10 pr-3 text-sm outline-2"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => {
              setSortKey("name");
              setSortDir((d) => (d === "asc" ? "desc" : "asc"));
            }}
            className={clsx(
              "rounded-md border px-3 py-2 text-sm",
              sortKey === "name" && "bg-sky-50 border-sky-200",
            )}
          >
            Sort by name
          </button>
          <button
            onClick={() => {
              setSortKey("email");
              setSortDir((d) => (d === "asc" ? "desc" : "asc"));
            }}
            className={clsx(
              "rounded-md border px-3 py-2 text-sm",
              sortKey === "email" && "bg-sky-50 border-sky-200",
            )}
          >
            Sort by email
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border">
        <ul className="divide-y">
          {filtered.map((user) => (
            <li
              key={user.id}
              className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-gray-50"
            >
              <div>
                <div className="font-medium text-sm">{user.name}</div>
                <div className="text-xs text-gray-500">{user.email}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelected(user)}
                  className="rounded-md bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
                >
                  Details
                </button>
              </div>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="px-4 py-6 text-center text-sm text-gray-500">No users found.</li>
          )}
        </ul>
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="mx-4 max-w-lg rounded-lg bg-white p-6">
            <h2 className="mb-2 text-lg font-semibold">{selected.name}</h2>
            <p className="mb-4 text-sm text-gray-600">{selected.email}</p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setSelected(null)}
                className="rounded-md border px-3 py-1 text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
