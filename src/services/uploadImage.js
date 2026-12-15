const IMGBB_API_KEY = "998b9485a4497394da11292207678a07";
const ENDPOINT = "https://api.imgbb.com/1/upload";


export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(`${ENDPOINT}?key=${IMGBB_API_KEY}`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!data.success) {
    throw new Error("ImgBB error: " + JSON.stringify(data));
  }

  return data.data.url;
};