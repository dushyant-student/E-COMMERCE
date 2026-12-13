
import { collection, deleteDoc, doc, getDoc, serverTimestamp, setDoc, updateDoc,} from "firebase/firestore";
import { db } from "../../firebase";
import { uploadImage, uploadImages } from "../../uploadImage";

// CREATE PRODUCT
export const createNewProduct = async ({ data, featureImage, imageList = [], user,}) => {

  
  if (!data?.title?.trim()) {
    throw new Error("Product title is required.");
  }

  if (!featureImage) {
    throw new Error("Feature image is required.");
  }


  // Single feature image
  const feature = await uploadImage(featureImage, "products");

  // Multiple gallery images
  const gallery = imageList.length
    ? await uploadImages(imageList, "products")
    : [];

  const newId = doc(collection(db, "ids")).id;

  const productData = {
    ...data,
    title: data.title.trim(),
    id: newId,

    featureImageURL: feature.url,
    featureImagePublicId: feature.publicId,

    imageList: gallery.map((item) => ({
      url: item.url,
      publicId: item.publicId,
    })),

    userId: user?.uid || "",
    timestampCreate: serverTimestamp(),
  };

  await setDoc(doc(db, "products", newId), productData);

  return newId;
};





// UPDATE PRODUCT
export const updateProduct = async ({
  data,
  featureImage,
  imageList = [],
  removedImages = [],
}) => {
  if (!data?.id) {
    throw new Error("Product ID is required.");
  }

  if (!data?.title?.trim()) {
    throw new Error("Product title is required.");
  }

  const productRef = doc(db, "products", data.id);
  const snapshot = await getDoc(productRef);

  if (!snapshot.exists()) {
    throw new Error("Product not found.");
  }

  const oldData = snapshot.data();

  let featureImageURL = oldData.featureImageURL;
  let featureImagePublicId = oldData.featureImagePublicId;

  let gallery = Array.isArray(oldData.imageList)
    ? oldData.imageList
    : [];

  let newFeature = null;

  // Upload new feature image
  if (featureImage) {
    newFeature = await uploadImage(featureImage, "products");

    featureImageURL = newFeature.url;
    featureImagePublicId = newFeature.publicId;
  }

  // Upload new gallery images
  if (imageList.length > 0) {
    const uploadedGallery = await uploadImages(
      imageList,
      "products"
    );

    gallery = [
      ...gallery,
      ...uploadedGallery.map((item) => ({
        url: item.url,
        publicId: item.publicId,
      })),
    ];
  }

  // Remove selected gallery images
  const removedIds = removedImages.map((item) =>
    typeof item === "string" ? item : item.publicId
  );

  gallery = gallery.filter(
    (item) => !removedIds.includes(item.publicId)
  );

  // Update all product details
  await updateDoc(productRef, {
    ...data,

    id: data.id,
    title: data.title.trim(),

    featureImageURL,
    featureImagePublicId,

    imageList: gallery,

    timestampUpdate: serverTimestamp(),
  });

  // Delete old images after successful update
  const imagesToDelete = [...removedIds];

  if (newFeature && oldData.featureImagePublicId) {
    imagesToDelete.push(oldData.featureImagePublicId);
  }

  await Promise.all(
    imagesToDelete.map(deleteCloudinaryImage)
  );

  return {
    success: true,
    message: "Product updated successfully!",
  };
};





// DELETE PRODUCT WITH ALL IMAGES
export const deleteProducts = async ({ id }) => {
  if (!id) {
    throw new Error("Product ID is required.");
  }

  const productRef = doc(db, "products", id);
  const snapshot = await getDoc(productRef);

  if (!snapshot.exists()) {
    throw new Error("Product not found.");
  }

  const productData = snapshot.data();

  // Collect all Cloudinary images
  const publicIds = [
    productData.featureImagePublicId,
    ...(productData.imageList || []).map((item) =>
      typeof item === "string" ? null : item.publicId
    ),
  ].filter(Boolean);

  // Delete Firestore document
  await deleteDoc(productRef);

  // Delete all Cloudinary images
  await Promise.all(
    publicIds.map(deleteCloudinaryImage)
  );
};



// DELETE CLOUDINARY IMAGE

const deleteCloudinaryImage = async (publicId) => {
  if (!publicId) return;

  try {
    const response = await fetch("/api/upload", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ publicId }),
    });

    const text = await response.text();

    if (!text) {
      throw new Error(
        `Empty response from API. Status: ${response.status}`
      );
    }

    let result;

    try {
      result = JSON.parse(text);
    } catch {
      throw new Error(`Invalid JSON response: ${text}`);
    }

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || "Image deletion failed"
      );
    }

    return result;

  } catch (error) {
    console.error("Cloudinary image deletion:", error);
    throw error;
  }
};
