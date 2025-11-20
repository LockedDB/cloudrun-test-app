import prisma from "app/db.server";
import { data } from "react-router";

export async function loader() {
  try {
    // Test DB connection
    await prisma.$queryRaw`SELECT 1`;

    return data(
      {
        status: "healthy",
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV,
        service: "shopify-app",
      },
      { status: 200 },
    );
  } catch (error) {
    return data(
      {
        status: "unhealthy",
        error: "Database connection failed",
      },
      { status: 503 },
    );
  }
}
