module.exports = {
  apps: [
    {
      name: "state-platform",
      script: "node_modules/next/dist/bin/next",
      args: "start",
      instances: "max", // Cluster mode: spawns a worker process on every CPU core for zero-downtime load balancing
      exec_mode: "cluster",
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
