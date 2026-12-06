import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  isAdminAuthenticated,
  isAdminConfigured,
  missingAdminConfig,
} from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  return NextResponse.json({
    configured: isAdminConfigured(),
    missing: missingAdminConfig(),
    authenticated: isAdminAuthenticated(req),
  });
}
