'use client';

import { collection, onSnapshot, query, where } from 'firebase/firestore';
import useSWRSubscription from 'swr/subscription'
import { db } from '../../firebase';


export function useAdmins() {

  const { data , error } = useSWRSubscription(
    ['admins'], 
    ([path], { next }) => {
    
    const ref = collection(db ,path);
    const unsub = onSnapshot(
      ref ,
      (snapshot) => 
        next(
          null, 
          snapshot.docs.length === 0 ?
          null :  
          snapshot.docs.map((snap) => snap.data())
    ),
      (err) => next(err,null)
    )
    return () => unsub()
  })
  return {data , error : error?.message, isLoading  : data === undefined}
}






export function useAdmin({ email }) {
  console.log(email,"usere...///")
    const normalizedEmail = email?.trim().toLowerCase();

    const { data, error } = useSWRSubscription(
        normalizedEmail
            ? ["admins-by-email", normalizedEmail]
            : null,

        ([ value], { next }) => {

            const q = query(
                collection(db, "admins"),
                where("email", "==", value)
            );

            const unsubscribe = onSnapshot(
                q,
                (snapshot) => {

                    if (snapshot.empty) {
                        next(null, null);
                        return;
                    }

                    const doc = snapshot.docs[0];

                    next(null, {
                        id: doc.id,
                        ...doc.data()
                    });
                },

                (err) => {
                    next(err, null);
                }
            );

            return () => unsubscribe();
        }
    );

    return {
        data: data ?? null,
        error: error?.message || null,
        isLoading: normalizedEmail
            ? data === undefined && !error
            : false
    };
}

