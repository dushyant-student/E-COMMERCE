
import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { db } from "../../firebase";

// Convert Firestore Timestamp into simple string
const convertTimestamp = (timestamp) => {
  return timestamp?.toDate?.().toISOString() || null;
};

// GET SINGLE CATEGORY
export const getCategories = async ({ id }) => {
  const snapshot = await getDoc(doc(db, `categories/${id}`));

  if (!snapshot.exists()) {
    return null;
  }

  const category = snapshot.data();

  return {
    ...category,
    id: snapshot.id,

    timestampCreate: convertTimestamp(category.timestampCreate),
    timestampUpdate: convertTimestamp(category.timestampUpdate),
  };
};

// GET ALL CATEGORIES
export const getCategorie = async () => {
  const snapshot = await getDocs(
    collection(db, "categories")
  );

  return snapshot.docs.map((snap) => {
    const data = snap.data();

    return {
      ...data,
      id: snap.id,

      timestampCreate: convertTimestamp(data.timestampCreate),
      timestampUpdate: convertTimestamp(data.timestampUpdate),
    };
  });
};
