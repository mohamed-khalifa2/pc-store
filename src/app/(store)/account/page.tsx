import { redirect } from "next/navigation";

import { ROUTES } from "@/lib/constants";

export default function AccountPage() {
  redirect(ROUTES.accountProfile);
}
