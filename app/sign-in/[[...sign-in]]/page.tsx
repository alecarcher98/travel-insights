import { SignIn } from "@clerk/nextjs";
import Link from "next/link";

export default function SignInPage() {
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
        <SignIn
          appearance={{
            elements: {
              rootBox: "w-full max-w-sm",
              card: "shadow-lg rounded-2xl",
            },
          }}
        />
      </div>
    </div>
  );
}
