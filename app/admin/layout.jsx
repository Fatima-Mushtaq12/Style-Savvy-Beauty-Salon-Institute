import { AuthProvider } from "@/lib/admin/AuthProvider";
import AdminShell from "@/components/admin/AdminShell";

export const metadata = {
  title: "Maison Lèvre — Management Suite",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <AuthProvider>
      <AdminShell>{children}</AdminShell>
    </AuthProvider>
  );
}
