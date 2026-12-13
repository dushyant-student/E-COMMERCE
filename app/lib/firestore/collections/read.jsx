'use client';

import { db } from '@/app/lib/firebase';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import useSWRSubscription from 'swr/subscription'


export function useCollections({userId}) {

    const { data, error } = useSWRSubscription(
        userId ? ["collections", userId] : null,

        ([path, userId], { next }) => {

            const q = query(
                collection(db, path),
                where("userId", "==", userId)
            );

            const unsub = onSnapshot(
                q,
                (snapshot) => {
                    next(
                        null,
                        snapshot.docs.map((snap) => ({
                            id: snap.id,
                            ...snap.data()
                        }))
                    );
                },
                (err) => next(err, null)
            );

            return () => unsub();
        }
    );

    return {
        data,
        error: error?.message,
        isLoading: userId ? data === undefined && !error : false
    };
}
