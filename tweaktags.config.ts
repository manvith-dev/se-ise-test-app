import { defineConfig } from "@tweaktags/core";

export default defineConfig({
  editInView: true,

  apiBasePath: "/api/tweaktags",

  database: {
    provider: "mongodb",
    connectionString: process.env.DATABASE_URL,
  },

  auth: {
    provider: "jwt",
    jwtSecret: process.env.TWEAKTAGS_JWT_SECRET ?? "",
    cookieSecure: false,
  },
});
