"use client";

import { createContext, useContext } from 'react';

const FirebaseContext = createContext<any | null>(null);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
    return (
        <FirebaseContext.Provider value={null}>
            {children}
        </FirebaseContext.Provider>
    );
}

export function useFirebaseApp() {
    return null;
}

export function useAuth() {
    return null;
}

export function useFirestore() {
    return null;
}

export const useFirebase = useFirebaseApp;
