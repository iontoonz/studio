"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import type { User } from "firebase/auth";
import { useAuth } from "../provider";
import { useRouter } from "next/navigation";

export function useUser() {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setIsLoading(false);
      if(!user) {
        // In a real app, you might want to redirect to a login page
        // if the user is not authenticated on protected routes.
        // For now, we allow unauthenticated access to the dashboard.
      }
    });

    return () => unsubscribe();
  }, [auth, router]);

  return { user, isLoading };
}
