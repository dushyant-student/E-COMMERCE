
import { collection, deleteDoc, doc, getDoc, serverTimestamp, setDoc, updateDoc,} from "firebase/firestore";
import { db } from "@/app/lib/firebase";
import { uploadImage } from "../../uploadImage";



// CREATE CATEGORY
export const createNewCategory = async ({ data, image ,userId }) => {
  if (!data?.name?.trim()) {
    throw new Error("Category name is required.");
  }

  if (!data?.slug?.trim()) {
    throw new Error("Category slug is required.");
  }

  if (!image) {
    throw new Error("Category image is required.");
  }

  if (!userId){
    throw new Error("required Userid.");
  }


  const uploadedImage = await uploadImage(image, "categories");

  const id = doc(collection(db, "ids")).id;

  const categoryData = {
    name: data.name.trim(),
    slug: data.slug.trim(),
    id,
    userId,
    imageURL: uploadedImage.url,
    imagePublicId: uploadedImage.publicId,
    timestampCreate: serverTimestamp(),
  };
  
  await setDoc(doc(db, "categories", id), categoryData);

  return id;
};



// UPDATE CATEGORY
export const updateCategory = async ({ data, image }) => {
  if (!data?.id) {
    throw new Error("Category ID is required.");
  }

  if (!data?.name?.trim() || !data?.slug?.trim()) {
    throw new Error("Category name and slug are required.");
  }

  const categoryRef = doc(db, "categories", data.id);

  const oldCategory = await getDoc(categoryRef);

  if (!oldCategory.exists()) {
    throw new Error("Category not found.");
  }

  const oldData = oldCategory.data();

  let imageURL = oldData.imageURL;
  let imagePublicId = oldData.imagePublicId;

  if (image) {
    // First upload new image
    const uploadedImage = await uploadImage(image, "categories");

    imageURL = uploadedImage.url;
    imagePublicId = uploadedImage.publicId;
  }

  // Update Firestore
  await updateDoc(categoryRef, {
  name: data.name.trim(),
  slug: data.slug.trim(),
  imageURL,
  imagePublicId,
  timestampUpdate: serverTimestamp(),
});

  // Delete old image only after Firestore update succeeds
  if (image && oldData.imagePublicId) {
    await deleteCloudinaryImage(oldData.imagePublicId);
  }
};




// DELETE CATEGORY
export const deleteCategory = async ({ id }) => {
  if (!id) {
    throw new Error("Category ID is required.");
  }

  const categoryRef = doc(db, "categories", id);

  const category = await getDoc(categoryRef);

  if (!category.exists()) {
    throw new Error("Category not found.");
  }

  const categoryData = category.data();
  
  // Delete Firestore document
  await deleteDoc(categoryRef);

  // Delete Cloudinary image
  if (categoryData.imagePublicId) {
    await deleteCloudinaryImage(categoryData.imagePublicId);
  }
};



// Delete image from Cloudinary
const deleteCloudinaryImage = async (publicId) => {
  if (!publicId) return;

  const response = await fetch("/api/upload", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ publicId }),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Image deletion failed");
  }
};
