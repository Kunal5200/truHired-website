import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/tech") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.rewrite(new URL("/tech", request.url));
}

export const config = {
  matcher: ["/", "/tech"],
};
