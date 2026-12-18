"use client";

import { useMemo, useState } from "react";
import { isInSubnet, subnetInfo } from "@/lib/networking";
import { CalculatorCard, ResultCard, ResultRow } from "./fields";

const inputClass =
  "w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

export default function SubnetCalculator() {
  const [address, setAddress] = useState("192.168.1.70");
  const [prefix, setPrefix] = useState("26");
  const [other, setOther] = useState("192.168.1.100");

  const info = useMemo(() => subnetInfo(address, Number(prefix)), [address, prefix]);
  const belongs = useMemo(() => {
    if (!info) return null;
    return isInSubnet(other, info.network, Number(prefix));
  }, [other, info, prefix]);

  return (
    <CalculatorCard
      title="Subnet calculator"
      emoji="🌐"
      description="Given an IPv4 address and its prefix length (the number after the slash), find the network, the broadcast address and the range of hosts."
    >
      <div className="grid gap-3 sm:grid-cols-[1fr_8rem]">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">IPv4 address</span>
          <input value={address} onChange={(e) => setAddress(e.target.value)} className={inputClass} />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">Prefix (/0 to /32)</span>
          <input
            type="number"
            min={0}
            max={32}
            value={prefix}
            onChange={(e) => setPrefix(e.target.value)}
            className={inputClass}
          />
        </label>
      </div>

      {info ? (
        <div className="mt-4 space-y-3">
          <ResultCard>
            <ResultRow label="Subnet mask" value={info.mask} />
            <ResultRow label="Network address" value={info.network} />
            <ResultRow label="Broadcast address" value={info.broadcast} />
            <ResultRow
              label="Host range"
              value={
                info.firstUsable && info.lastUsable
                  ? `${info.firstUsable} to ${info.lastUsable}`
                  : "No separate host range for this prefix"
              }
            />
            <ResultRow label="Usable addresses" value={info.usableAddresses.toLocaleString("en-US")} />
            <ResultRow label="Total addresses" value={info.totalAddresses.toLocaleString("en-US")} />
          </ResultCard>

          <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Does this address belong to the subnet?
              </span>
              <input value={other} onChange={(e) => setOther(e.target.value)} className={inputClass} />
            </label>
            <p className="mt-2 text-sm">
              {belongs === null
                ? "Enter a complete address, such as 192.168.1.100."
                : belongs
                  ? `${other} is in this subnet.`
                  : `${other} is not in this subnet.`}
            </p>
          </div>
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">
          Check your numbers: the address needs four numbers from 0 to 255, separated by dots, and the prefix a whole number from 0 to 32.
        </p>
      )}
    </CalculatorCard>
  );
}
