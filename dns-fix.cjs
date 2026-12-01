// eslint-disable-next-line @typescript-eslint/no-require-imports
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);