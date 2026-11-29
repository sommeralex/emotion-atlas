import { networkInterfaces } from 'node:os';
import type { NextConfig } from 'next';

// Im Entwicklungsmodus liefert Next.js seine Skripte nur an localhost aus. Damit die Seite
// auch über die Netzwerkadresse dieses Rechners (z. B. vom Handy im WLAN) funktioniert,
// werden die eigenen IPv4-Adressen freigegeben. Weitere Hosts über DEV_ORIGINS (kommagetrennt).
const ownAddresses = Object.values(networkInterfaces())
  .flat()
  .filter((net) => net && net.family === 'IPv4' && !net.internal)
  .map((net) => net!.address);
const extra = (process.env.DEV_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean);

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: [...ownAddresses, ...extra]
};

export default nextConfig;
