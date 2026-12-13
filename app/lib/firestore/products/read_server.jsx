import { collection, doc, getDoc, getDocs, query, where,} from "firebase/firestore"
import { db } from "../../firebase";



const formatProduct = (snap) => {
  const data = snap.data();

  return {
    ...data,
    id: snap.id,

    timestampCreate:
      data.timestampCreate?.toDate?.().toISOString() || null,

    timestampUpdate:
      data.timestampUpdate?.toDate?.().toISOString() || null,
  };
};




export const getProducts = async () => {
  const snapshot = await getDocs(
    collection(db, "products")
  );

  return snapshot.docs.map(formatProduct);
};



export const getFeaturedProducts = async () => {
  const q = query(
    collection(db, "products"),
    where("isFeatured", "==", true)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(formatProduct);
};




export const getProduct = async ({ id }) => {
  const snapshot = await getDoc(
    doc(db, "products", id)
  );

  if (!snapshot.exists()) {
    return null;
  }

 
    const data = snapshot.data();

    return {
      ...data,
      id: snapshot.id,
      timestampCreate:
        data.timestampCreate?.toDate().toISOString() || null,
    };
  };


  
export const getProductsByCategory = async ({
  categoryid,
}) => {
  const q = query(
    collection(db, "products"),
    where("categoryId", "==", categoryid)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(formatProduct);
};
