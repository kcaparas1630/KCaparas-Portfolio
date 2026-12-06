import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_COOKIE,
  verifyAdminCookieValue,
} from "@/server/admin/admin-cookie";
import { ADMIN_PATH } from "@/shared/lib/admin-routes";

export function proxy(request: NextRequest) {
  if (verifyAdminCookieValue(request.cookies.get(ADMIN_COOKIE)?.value))
    return NextResponse.next();

  return NextResponse.redirect(new URL(ADMIN_PATH, request.url));
}

export const config = {
  matcher: "/kcaparas-admin/:path+",
};
