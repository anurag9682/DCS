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
    
    console.log("Contact form data received on server:", parsed.data);
    
    return {
      success: true,
      message: "Thank you for your message! We will get back to you soon.",
    };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}

const feedbackFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters.").optional().or(z.literal('')),
  email: z.string().email("Invalid email address.").optional().or(z.literal('')),
  feedback: z.string().min(10, "Feedback must be at least 10 characters."),
  rating: z.coerce.number().min(1).max(5),
});

export async function submitFeedbackForm(formData: FormData) {
  try {
    const parsed = feedbackFormSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      feedback: formData.get("feedback"),
      rating: formData.get("rating"),
    });

    if (!parsed.success) {
      console.log(parsed.error.flatten().fieldErrors);
      return {
        success: false,
        errors: parsed.error.flatten().fieldErrors,
      };
    }
    
    console.log("Feedback form data received on server:", parsed.data);
    
    return {
      success: true,
      message: "Thank you for your valuable feedback!",
    };
  } catch (error) {
    console.error("Error submitting feedback form:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}
