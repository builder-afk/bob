const os = require("node:os");

// Two groups of workers on two ports, sharing the CPU cores. Nginx balances between the groups
// (deploy/nginx/load-balancer.conf), so one can restart while the other keeps serving.
const workers = Math.max(1, Math.floor(os.cpus().length / 2));

const group = (name, port) => ({
  name,
  script: "node_modules/next/dist/bin/next",
  args: "start",
  instances: workers,
  exec_mode: "cluster",
  max_memory_restart: "1G",
  env: { NODE_ENV: "production", PORT: port },
});

module.exports = { apps: [group("web-a", 3000), group("web-b", 3001)] };
