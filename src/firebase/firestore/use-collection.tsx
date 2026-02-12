"use client";

import { useEffect, useState, useRef } from 'react';
import { onSnapshot, query, collection, where, getDocs, Query, DocumentData, QuerySnapshot } from 'firebase/firestore';
import { useFirestore } from '../provider';

interface UseCollectionOptions<T> {
    snapshotListen?: boolean;
    onData?: (data: T[]) => void;
    onError?: (error: Error) => void;
}

export function useCollection<T>(
    q: Query<DocumentData> | null,
    options: UseCollectionOptions<T> = {}
) {
    const { snapshotListen = true, onData, onError } = options;
    const [data, setData] = useState<T[] | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);
    const db = useFirestore();

    const qRef = useRef(q);
    qRef.current = q;

    useEffect(() => {
        if (!db || !qRef.current) {
            setData([]);
            setIsLoading(false);
            return;
        }

        const handleSnapshot = (snapshot: QuerySnapshot<DocumentData>) => {
            const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T));
            setData(docs);
            setIsLoading(false);
            setError(null);
            if (onData) onData(docs);
        };

        const handleError = (err: Error) => {
            setError(err);
            setIsLoading(false);
            if (onError) onError(err);
        };

        if (snapshotListen) {
            const unsubscribe = onSnapshot(qRef.current, handleSnapshot, handleError);
            return () => unsubscribe();
        } else {
            getDocs(qRef.current)
                .then(handleSnapshot)
                .catch(handleError);
        }
    }, [db, snapshotListen, onData, onError]);

    return { data, isLoading, error };
}
