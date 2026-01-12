"use server";

import { optimizeAdPlacement, type OptimizeAdPlacementInput } from "@/ai/flows/optimize-ad-placement";
import { z } from "zod";

const imageSchema = z.instanceof(File).refine(file => file.size > 0, "Image is required.");

// Helper function to upload an image to imgbb
export async function uploadImage(formData: FormData): Promise<{ success: boolean; url?: string; error?: string }> {
  const imageFile = formData.get("image");

  const validation = imageSchema.safeParse(imageFile);
  if (!validation.success) {
    return { success: false, error: validation.error.errors[0].message };
  }

  const apiKey = "d9340eec893dfeb4a6321d0bfc9df9e0";
  const uploadFormData = new FormData();
  uploadFormData.append("image", imageFile as File);

  try {
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}&expiration=600`, {
      method: "POST",
      body: uploadFormData,
    });

    const result = await response.json();

    if (result.success) {
      return { success: true, url: result.data.url };
    } else {
      return { success: false, error: result.error?.message || "Image upload failed." };
    }
  } catch (error) {
    console.error("Image upload error:", error);
    return { success: false, error: "An unknown error occurred during image upload." };
  }
}

// Server action to run the AI optimization flow
export async function getAdOptimization(input: OptimizeAdPlacementInput) {
  try {
    const output = await optimizeAdPlacement(input);
    return { success: true, data: output };
  } catch (error) {
    console.error("Error in AI optimization:", error);
    return { success: false, error: "Failed to get optimization suggestions." };
  }
}
