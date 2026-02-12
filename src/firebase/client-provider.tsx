// In a real app, you'd want to use a client-only package
// to ensure this code doesn't run on the server.
"use client";

import { FirebaseProvider } from "./provider";

export function FirebaseClientProvider({ children }: { children: React.ReactNode }) {
    return <FirebaseProvider>{children}</FirebaseProvider>
}
