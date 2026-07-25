import { AdminDashboard } from "@/components/admin/dashboard";
import { AdminLoginForm } from "@/components/admin/login-form";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/content/auth";
import { getContent } from "@/lib/content/store";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const configured = isAdminConfigured();
  const authenticated = await isAdminAuthenticated();

  if (!configured) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <h1 className="text-2xl font-semibold">Admin not configured</h1>
        <p className="mt-3 text-muted-foreground">
          Create a <code className="font-mono text-sm">.env.local</code> file
          with:
        </p>
        <pre className="mt-4 overflow-x-auto rounded-lg border border-border bg-muted p-4 text-sm">
          {`ADMIN_PASSWORD=your-strong-password
ADMIN_SESSION_SECRET=another-long-random-string`}
        </pre>
        <p className="mt-4 text-sm text-muted-foreground">
          Restart <code className="font-mono text-xs">npm run dev</code> after
          saving.
        </p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <h1 className="mb-6 text-center text-2xl font-semibold">Admin login</h1>
        <AdminLoginForm />
      </div>
    );
  }

  const content = await getContent();
  return <AdminDashboard initialContent={content} />;
}
