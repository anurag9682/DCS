"use server";

import { z } from "zod";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export async function submitContactForm(formData: FormData) {
  try {
    const parsed = contactFormSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    });

    if (!parsed.success) {
      return {
        success: false,
        errors: parsed.error.flatten().fieldErrors,
      };
    }
    
    // Here you would typically save to a database like Firestore
    // For now, we just log it to the console.
    console.log("Form data received on server:", parsed.data);
    
    // In a real application, you would add Firestore logic here:
    // import { db } from "@/lib/firebase"; // (You would need to set up firebase)
    // import { collection, addDoc } from "firebase/firestore"; 
    // await addDoc(collection(db, "contacts"), {
    //   ...parsed.data,
    //   submittedAt: new Date(),
    // });
    
    return {
      success: true,
      message: "Thank you for your message! We will get back to you soon.",
    };
  } catch (error) {
    console.error("Error submitting form:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}
