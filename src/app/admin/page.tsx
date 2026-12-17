import AdminStudio from "./AdminStudio";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  return <AdminStudio initialAuthenticated={authenticated} />;
}
