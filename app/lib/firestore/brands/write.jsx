import { collection, deleteDoc, doc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import { uploadImage } from "@/app/lib/uploadImage";

export const createNewBrand = async ({ data, image ,userId }) => {
  if (!data?.name?.trim()) throw new Error("Brand name is required.");
  if (!image) throw new Error("Brand image is required.");
  
  const imageURL = await uploadImage(image, "brands");
  const id = doc(collection(db, "ids")).id;
  await setDoc(doc(db, "brands", id), { ...data, id,userId , imageURL, timestampCreate: serverTimestamp() });
  return id;
};



export const updateBrand = async ({ data, image }) => {
  if (!data?.id) throw new Error("Brand ID is required.");
  if (!data?.name?.trim()) throw new Error("Brand name is required.");
  const imageURL = image ? await uploadImage(image, "brands") : data.imageURL || "";
  await updateDoc(doc(db, "brands", data.id), { ...data, imageURL, timestampUpdate: serverTimestamp() });
};




export const deleteBrand = async ({ id }) => {
  if (!id) throw new Error("Brand ID is required for deletion.");
  await deleteDoc(doc(db, "brands", id));
};
