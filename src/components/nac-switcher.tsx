"use client";

import { ChevronDown } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { NacOption } from "~/app/trips/nacs";
import { Select } from "~/components/ui/select";

export function NacSwitcher({
  nacOptions,
  selectedNacName,
}: {
  nacOptions: readonly NacOption[];
  selectedNacName: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleChange(nacName: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("nac", nacName);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <label className="relative inline-flex h-9 items-center gap-2 rounded-full border border-white/30 bg-navy/75 px-4 text-sm font-semibold text-white backdrop-blur-sm focus-within:ring-2 focus-within:ring-white">
      Switch tournament
      <ChevronDown aria-hidden className="size-4" />
      <Select
        value={selectedNacName}
        onChange={(event) => handleChange(event.target.value)}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        aria-label="Switch tournament"
      >
        {nacOptions.map((nac) => (
          <option key={nac.name} value={nac.name}>
            {nac.name} · {nac.city}
          </option>
        ))}
      </Select>
    </label>
  );
}
