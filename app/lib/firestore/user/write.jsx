import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";

export const UpdateFavorites = async ({ uid, list = [] }) => {
  if (!uid) throw new Error("User must be logged in.");
  await setDoc(doc(db, "users", uid), { favorites: list }, { merge: true });
};


export const UpdateCarts = async ({ uid, list = [] }) => {
  if (!uid) throw new Error("User must be logged in.");
  await setDoc(doc(db, "users", uid), { carts: list }, { merge: true });
};
