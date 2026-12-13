export const uploadImage = async (file, folder ) => {
  const formData = new FormData();

  formData.append("folder", folder);
  formData.append("image", file);
  
  const response = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Image upload failed");
  }

  return result.files[0];
};





export const uploadImages = async (files, folder) => {
  const formData = new FormData();

  formData.append("folder", folder);

  files.forEach((file) => {
    formData.append("images", file);
  });

  const response = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Images upload failed");
  }

  return result.files;
};