"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/UserContext";
import Loading from "@/components/optional/Loading";
import NotFoundError from "@/components/optional/NotFoundError";

interface ProtectedRouteProps {
  children: React.ReactNode;
  expectedId: string;
  expectedType: string;
}

export default function ProtectedRoute({
  children,
  expectedId,
  expectedType,
}: ProtectedRouteProps) {
  const { token, userProfile } = useAuth();
  const isLoggedIn = !!token;
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/Entrar");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) return null;

  const isUserAuthorized =
    userProfile &&
    userProfile._id === expectedId &&
    userProfile.Ra &&
    userProfile.Rg;

  if (!isUserAuthorized) {
    return <NotFoundError accessDenied />;
  }

  return <>{children}</>;
}
