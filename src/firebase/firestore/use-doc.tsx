"use client";

import { useEffect, useState, useRef } from 'react';
import { onSnapshot, doc, getDoc, DocumentReference, DocumentData } from 'firebase/firestore';
import { useFirestore } from '../provider';

interface UseDocOptions<T> {
    snapshotListen?: boolean;
    onData?: (data: T | null) => void;
    onError?: (error: Error) => void;
}

export function useDoc<T>(
    ref: DocumentReference<DocumentData> | null,
    options: UseDocOptions<T> = {}
) {
    const { snapshotListen = true, onData, onError } = options;
    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);
    const db = useFirestore();

    const refRef = useRef(ref);
    refRef.current = ref;

    useEffect(() => {
        if (!db || !refRef.current) {
            setData(null);
            setIsLoading(false);
            return;
        }

        const handleSnapshot = (snapshot: DocumentData) => {
            const docData = snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } as T : null;
            setData(docData);
            setIsLoading(false);
            setError(null);
            if (onData) onData(docData);
        };

        const handleError = (err: Error) => {
            setError(err);
            setIsLoading(false);
            if (onError) onError(err);
        };

        if (snapshotListen) {
            const unsubscribe = onSnapshot(refRef.current, handleSnapshot, handleError);
            return () => unsubscribe();
        } else {
            getDoc(refRef.current)
                .then(handleSnapshot)
                .catch(handleError);
        }
    }, [db, snapshotListen, onData, onError]);

    return { data, isLoading, error };
}
