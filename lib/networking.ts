/** IPv4 addresses and subnets, worked with 32-bit numbers. */

/** Reads a dotted address such as 192.168.1.70 into one 32-bit number. Returns null if it is not valid. */
export function parseIPv4(text: string): number | null {
  const parts = text.trim().split(".");
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const octet = Number(part);
    if (octet > 255) return null;
    value = value * 256 + octet;
  }
  return value >>> 0;
}

/** Writes a 32-bit number back as a dotted address. */
export function formatIPv4(value: number): string {
  return [24, 16, 8, 0].map((shift) => (value >>> shift) & 255).join(".");
}

/** The 32-bit mask for a prefix length, such as 26 for 255.255.255.192. */
function maskFor(prefix: number): number {
  return prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
}

export interface SubnetInfo {
  mask: string;
  network: string;
  broadcast: string;
  /** First and last host addresses that can be given to a device. Null for /31 and /32, which have no usual host range. */
  firstUsable: string | null;
  lastUsable: string | null;
  /** How many addresses a device can use in this subnet. */
  usableAddresses: number;
  /** Total addresses in the subnet, including the network and broadcast addresses. */
  totalAddresses: number;
}

/** The network, broadcast and host range for an address with a prefix length such as /26. */
export function subnetInfo(address: string, prefix: number): SubnetInfo | null {
  const value = parseIPv4(address);
  if (value === null) return null;
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) return null;

  const mask = maskFor(prefix);
  const network = (value & mask) >>> 0;
  const hostBits = ~mask >>> 0;
  const broadcast = (network | hostBits) >>> 0;
  const totalAddresses = 2 ** (32 - prefix);

  if (prefix === 32) {
    return {
      mask: formatIPv4(mask),
      network: formatIPv4(network),
      broadcast: formatIPv4(broadcast),
      firstUsable: null,
      lastUsable: null,
      usableAddresses: 1,
      totalAddresses,
    };
  }
  if (prefix === 31) {
    return {
      mask: formatIPv4(mask),
      network: formatIPv4(network),
      broadcast: formatIPv4(broadcast),
      firstUsable: null,
      lastUsable: null,
      usableAddresses: 2,
      totalAddresses,
    };
  }
  return {
    mask: formatIPv4(mask),
    network: formatIPv4(network),
    broadcast: formatIPv4(broadcast),
    firstUsable: formatIPv4(network + 1),
    lastUsable: formatIPv4(broadcast - 1),
    usableAddresses: totalAddresses - 2,
    totalAddresses,
  };
}

/** Whether an address belongs to the subnet given by a network address and prefix length. Null if either is invalid. */
export function isInSubnet(address: string, networkAddress: string, prefix: number): boolean | null {
  const value = parseIPv4(address);
  const network = parseIPv4(networkAddress);
  if (value === null || network === null) return null;
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) return null;
  const mask = maskFor(prefix);
  return ((value & mask) >>> 0) === ((network & mask) >>> 0);
}
