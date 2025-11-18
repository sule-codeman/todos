"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Logout() {
  const router = useRouter();

  useEffect(() => {
    fetch("/api/logout", {
      method: "GET",
      credentials: "include",
    }).finally(() => router.push("/"));
  }, [router]);

  return null;
}
