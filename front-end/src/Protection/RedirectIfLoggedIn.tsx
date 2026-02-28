"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/UserContext";
import Loading from "@/app/loading";

export default function RedirectIfLoggedIn({
  children,
}: {
  children: React.ReactNode;
}) {
  const { token, userProfile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (token && userProfile) {
      const userType = (userProfile as any).type || "Aluno";
      const url = "/" + userType + "/" + userProfile._id;
      router.push(url);
    }
  }, [token, userProfile, router]);

  if (token === undefined) return <Loading />;

  if (token) return null;

  return <>{children}</>;
}
