import { jwtVerify } from "jose";
import { NextResponse, type NextRequest } from "next/server";

const sessionCookie = "loom_admin_session";

async function hasAdminSession(token: string | undefined) {
  if (!token) return false;
  const configuredSecret = process.env.SESSION_SECRET;
  if (!configuredSecret && process.env.NODE_ENV === "production") return false;
  const secret = new TextEncoder().encode(
    configuredSecret ?? "local-development-secret-change-before-deploy",
  );
  try {
    const { payload } = await jwtVerify(token, secret, { algorithms: ["HS256"] });
    return payload.role === "admin" && payload.purpose === "session";
  } catch {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  const authenticated = await hasAdminSession(
    request.cookies.get(sessionCookie)?.value,
  );
  const isLoginPage = request.nextUrl.pathname === "/admin/login";

  if (isLoginPage && authenticated) {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  }
  if (!isLoginPage && !authenticated) {
    const loginUrl = new URL("/admin/login", request.url);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
