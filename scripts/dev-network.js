const { spawn } = require("child_process");
const os = require("os");

const getLocalIp = () => {
  const nets = os.networkInterfaces();
  const candidates = [];

  for (const iface of Object.values(nets)) {
    for (const net of iface ?? []) {
      if (net.family === "IPv4" && !net.internal) {
        candidates.push(net.address);
      }
    }
  }

  const preferred = candidates.find(
    (addr) =>
      addr.startsWith("192.168.") ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(addr) ||
      addr.startsWith("10.")
  );

  return preferred ?? candidates[0] ?? null;
};

const port = process.env.PORT || 3000;
const localUrl = `http://localhost:${port}`;
const ip = getLocalIp();
const networkUrl = ip ? `http://${ip}:${port}` : null;

console.log("\n────────────────────────────────────────");
console.log(`  Local:      ${localUrl}`);
if (networkUrl) {
  console.log(`  Network:    ${networkUrl}`);
} else {
  console.log("  Network:    (no network IP detected)");
}
console.log("────────────────────────────────────────\n");

const child = spawn("npx", ["next", "dev", "-H", "0.0.0.0", "-p", String(port)], {
  stdio: "inherit",
  shell: true,
  env: {
    ...process.env,
    NEXTAUTH_URL: localUrl,
    NEXT_PUBLIC_SITE_URL: localUrl,
  },
});

child.on("exit", (code) => process.exit(code ?? 0));
