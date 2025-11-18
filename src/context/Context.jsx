"use client";

import { useState, useEffect, createContext } from "react";

import { useRouter, usePathname } from "next/navigation";

import { checkCookies, fetchData } from "@/utils/utils";

const DataContext = createContext();

export { DataContext };

export default function Context({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  const [data, setData] = useState({});

  const loadData = () => {
    checkCookies().then((cookies) => {
      if (cookies) {
        fetchData().then((data) => setData(data));
      }
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    const isProtectedRoute = ["/home", "/settings", "/logout"].includes(pathname);
    const isUnProtectedRoute = ["/", "/login", "/register"].includes(pathname);

    checkCookies().then((cookies) => {
      if (!cookies && isProtectedRoute) {
        router.push("/");
      } else if (cookies && isUnProtectedRoute) {
        router.push("/home");
      }
    });
  }, [router, pathname]);

  const context = { data, loadData };

  return (
    <DataContext.Provider value={context}>{children}</DataContext.Provider>
  );
}
