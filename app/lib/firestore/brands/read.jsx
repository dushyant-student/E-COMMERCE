'use client';

import { collection, onSnapshot, query, where } from 'firebase/firestore';
import useSWRSubscription from 'swr/subscription'
import { db } from '../../firebase';



export function useBrands({userId}) {

  const { data , error } = useSWRSubscription(
    userId? ['brands',userId] : null, 
        ([path ,userId], { next }) => {
      
          const q = query(
            collection(db , path ),
            where('userId', '==' ,userId)
          )
    
        const unsub = onSnapshot(
          q ,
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