import { Suspense } from "react";
import AdminAuthForm from "@/components/AdminAuthForm";

export const metadata = {
  title: "Admin Login · chainapis",
};

export default function AdminLoginPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-140px)] max-w-6xl items-center px-6 py-16">
      <Suspense fallback={null}>
        <AdminAuthForm />
      </Suspense>
    </div>
  );
}
