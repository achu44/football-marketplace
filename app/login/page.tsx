import { redirect } from "next/navigation";

import { LoginForm } from "@/app/login/_components/login-form";
import { createClient } from "@/lib/supabase/server";

type LoginPageProps = {
  searchParams: { error?: string };
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Sign in</h1>
          <p className="mt-2 text-sm text-gray-600">
            Enter your email to access the marketplace.
          </p>
        </div>
        <LoginForm initialError={searchParams.error} />
      </div>
    </main>
  );
}
