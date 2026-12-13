import { collection, deleteDoc, doc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import { uploadImage } from "@/app/lib/uploadImage";

export const createNewAdmin = async ({ data, image }) => {

  if (!data?.name?.trim()) throw new Error("Admin name is required.");
  if (!data?.email?.trim()) throw new Error("Admin email is required.");
  if (!image) throw new Error("Admin image is required.");


  const imageURL = await uploadImage(image, "admins");
  const id = data.email.trim().toLowerCase();
  
  await setDoc(doc(db, "admins", id), { ...data, email: data.email.trim().toLowerCase(), id, imageURL, timestampCreate: serverTimestamp() });
  return id;
};

export const updateAdmin = async ({ data, image }) => {
  if (!data?.id) throw new Error("Admin ID is required.");
  if (!data?.name?.trim() || !data?.email?.trim()) throw new Error("Admin name and email are required.");

  const imageURL = image ? await uploadImage(image, "admins") : data.imageURL || "";
  const normalizedEmail = data.email.trim().toLowerCase();

  if (normalizedEmail !== String(data.id).toLowerCase()) {
    await setDoc(doc(db, "admins", normalizedEmail), { ...data, id: normalizedEmail, email: normalizedEmail, imageURL, timestampUpdate: serverTimestamp() });
    await deleteDoc(doc(db, "admins", data.id));
  } else {
    await updateDoc(doc(db, "admins", data.id), { ...data, email: normalizedEmail, imageURL, timestampUpdate: serverTimestamp() });
  }
};



export const deleteAdmin = async ({ id }) => {
  if (!id) throw new Error("Admin ID is required for deletion.");
  await deleteDoc(doc(db, "admins", id));
};
