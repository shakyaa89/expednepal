import { redirect } from "next/navigation";

import { auth } from "@/auth";

export default async function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect("/autherror");
  }

  if ((session as any)?.user?.hasOnboarded) {
    redirect("/");
  }

  return <>{children}</>;
}
