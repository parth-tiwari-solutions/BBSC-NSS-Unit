export interface CompressedImageResult {
  dataUrl: string;
  blob: Blob;
  fileName: string;
}

export async function compressImageFile(
  file: File,
  maxWidth = 1200,
  quality = 0.78
): Promise<CompressedImageResult> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image format."));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetWidth = Math.round(img.width * scale);
        const targetHeight = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Could not initialize image canvas."));
          return;
        }

        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        const mimeType = "image/jpeg";
        const dataUrl = canvas.toDataURL(mimeType, quality);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("Failed to compress image."));
              return;
            }
            const baseName = file.name.replace(/\.[^/.]+$/, "");
            resolve({
              dataUrl,
              blob,
              fileName: `${baseName}.jpg`,
            });
          },
          mimeType,
          quality
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadToImgBB(file: File): Promise<string> {
  const apiKey = import.meta.env.VITE_IMGBB_API_KEY as string | undefined;
  const compressed = await compressImageFile(file);

  if (!apiKey) {
    // Fallback for local preview when no ImgBB key is configured yet
    return compressed.dataUrl;
  }

  const base64Clean = compressed.dataUrl.split(",")[1];
  const formData = new FormData();
  formData.append("key", apiKey);
  formData.append("image", base64Clean);
  formData.append("name", compressed.fileName);

  const res = await fetch("https://api.imgbb.com/1/upload", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`ImgBB upload failed (${res.status})`);
  }

  const json = await res.json();
  const url = json?.data?.display_url || json?.data?.url;
  if (!url) {
    throw new Error("ImgBB did not return an image URL.");
  }

  return url as string;
}