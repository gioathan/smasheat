import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export function proxy(request: NextRequest) {
  return updateSession(request);
}

// Only the admin area uses a Supabase session. The public site is a cached
// (ISR) page that never reads cookies, so the proxy stays off it, and off
// its images and assets, instead of running on every visitor request.
export const config = {
  matcher: ["/admin/:path*"],
};
