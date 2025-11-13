import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS = ["/signup", "/login"];

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const token = req.cookies.get("token")?.value;

 
  const isPublic = PUBLIC_PATHS.includes(url.pathname);

  if (isPublic) {
    return NextResponse.next();
  }

 
  if (!token) {
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}


export const config = {
  matcher: ["/dashboard/:path*"],
};
