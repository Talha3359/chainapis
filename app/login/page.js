import AuthForm from "@/components/AuthForm";
import { Suspense } from "react";

export const metadata = {
  title: "Login · chainapis",
};

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-140px)] max-w-6xl items-center px-6 py-16">
      <Suspense fallback={null}>
        <AuthForm mode="login" />
      </Suspense>
    </div>
  );
}
