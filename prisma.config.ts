import { definePrismaConfig } from "prisma/config";

export default definePrismaConfig({
  skills: {
    agents: ["claude", "cursor", "agents", "devin"],
  },

  schema: "prisma/schema.prisma",
  migration: {
    path: "prisma/igrations",
  },
  datasource: {
    url: process.env["DIRECT_URL"]
  }
});

