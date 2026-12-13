import { collection, deleteDoc, doc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import { uploadImage } from "../../uploadImage";


export const createNewCollection = async ({ data, image ,userId }) => {
  console.log(userId,"collectid....")
  if (!data?.title?.trim()) throw new Error("Collection title is required.");

  if (!userId) throw new Error("Collection Id is required.");

  const imageURL = image ? await uploadImage(image, "collections") : data.imageURL || "";
  const id = doc(collection(db, "ids")).id;
  await setDoc(doc(db, "collections", id), { ...data, id,userId , imageURL, image: imageURL, timestampCreate: serverTimestamp() });
  return id;
};



export const updateCollection = async ({ data, image }) => {
  if (!data?.id) throw new Error("Collection ID is required.");
  if (!data?.title?.trim()) throw new Error("Collection title is required.");
  const imageURL = image ? await uploadImage(image, "collections") : data.imageURL || data.image || "";
  await updateDoc(doc(db, "collections", data.id), { ...data, imageURL, image: imageURL, timestampUpdate: serverTimestamp() });
};



export const deleteCollection = async ({ id }) => {
  if (!id) throw new Error("Collection ID is required for deletion.");
  await deleteDoc(doc(db, "collections", id));
};
