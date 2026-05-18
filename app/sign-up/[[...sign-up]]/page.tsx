import { SignUp } from "@clerk/nextjs";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div
      className="flex min-h-[100dvh] flex-col bg-slate-50"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <Link href="/" className="text-sm font-medium text-teal-700">
          ← Back
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-center px-4 pb-8">
        <SignUp
          appearance={{
            elements: {
              rootBox: "w-full max-w-sm",
              card: "shadow-lg rounded-2xl",
            },
          }}
        />
      </div>
      <p className="px-6 pb-6 text-center text-xs text-slate-500">
        By signing up you agree to our{" "}
        <Link href="/privacy" className="text-teal-700 underline">
          Privacy Policy
        </Link>
        . No push notifications.
      </p>
    </div>
  );
}
