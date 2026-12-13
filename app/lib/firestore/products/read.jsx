'use client';

import { collection, doc, onSnapshot, query, where } from 'firebase/firestore';
import useSWRSubscription from 'swr/subscription'
import { db } from '../../firebase';

export function useProducts({ userId }) {

    const { data, error } = useSWRSubscription(
        userId ? ["products", userId] : null,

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




export  function useProduct({ productid }) {
  const { data, error } = useSWRSubscription(
    ["products", productid],
    ([path, productid], { next }) => {
      const ref = doc(db, path, productid);

      const unsub = onSnapshot(
        ref,
        (snapshot) => {
          next(null, {
            id: snapshot.id,
            ...snapshot.data(),
          });
        },
        (err) => next(err, null)
      );

      return () => unsub();
    }
  );

  return {
    data,
    error: error?.message,
    isLoading: data === undefined,
  };
}



export function useProductsByIds({ idsList = [] }) {
  const validIds = [...new Set((idsList || []).filter(Boolean))].slice(0, 30);
  const { data, error } = useSWRSubscription(
    validIds.length ? ["products-by-ids", validIds.join(",")] : null,
    ([, idsKey], { next }) => {
      const ids = idsKey.split(",");
      const ref = collection(db, "products");
      const q = query(ref, where("id", "in", ids));
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => next(null, snapshot.docs.map((snap) => ({ id: snap.id, ...snap.data() }))),
        (err) => next(err, null)
      );
      return unsubscribe;
    }
  );

  return {
    data: validIds.length ? data : [],
    error: error?.message,
    isLoading: validIds.length ? data === undefined && !error : false,
  };
}
