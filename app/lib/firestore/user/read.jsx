'use client';

import { doc, onSnapshot } from 'firebase/firestore';
import useSWRSubscription from 'swr/subscription';
import { db } from '../../firebase';

export function useUser({uid}) {
  const { data, error } = useSWRSubscription(
uid? ['users', uid] : null,
    ([, uid], { next }) => {
      const ref = doc(db, 'users', uid);
      
      const unsubscribe = onSnapshot(
        ref,
        (snapshot) => {
          next(
            null,
            snapshot.exists()
              ? {
                  id: snapshot.id,
                  ...snapshot.data(),
                }
              : null
          );
        },
        (err) => {
          next(err, null);
        }
      );
      
      return unsubscribe;
    }
  );

  return { data, error: error?.message, isLoading:uid? data === undefined && !error : false,};
}