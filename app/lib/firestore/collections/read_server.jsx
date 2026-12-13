import { db } from "@/app/lib/firebase";
import { collection, doc, getDoc, getDocs } from "firebase/firestore"


export const  getCollection = async({id})=> {
    const data = await getDoc(doc(db,`collections/${id}`));
    if (data.exists()){
        return { id: data.id, ...data.data() };
    }else {
        return null;
    }
    
}



export const getCollections = async () => {
  const snapshot = await getDocs(collection(db, "collections"));

  return snapshot.docs.map((snap) => {
    const data = snap.data();

    return {
      id: snap.id,
      ...data,
      timestampCreate: data.timestampCreate?.toDate().toISOString() || null,
      timestampUpdate: data.timestampUpdate?.toDate().toISOString() || null,
    };
  });
};