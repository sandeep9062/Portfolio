"use server";

import connectDB from "@/lib/db";
import Message from "@/models/Message";
import { requireEnv } from "@/lib/env";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { getClientIP, checkRateLimit } from "@/lib/rateLimit";
import jwt from "jsonwebtoken";

// Helper function to verify admin authentication
async function verifyAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) {
    return { success: false, error: "Not authenticated" };
  }

  try {
    const decoded = jwt.verify(token, requireEnv("JWT_SECRET"));
    if (typeof decoded === "string" || decoded.role !== "admin") {
      return { success: false, error: "Unauthorized: Admin access required" };
    }
    return { success: true, user: decoded };
  } catch {
    return { success: false, error: "Invalid or expired token" };
  }
}

export async function createMessage(formData: FormData) {
  try {
    // Honeypot: bots auto-fill every field, humans never see this one.
    // Silently drop the submission without touching the database so spam
    // never reaches Mongo or triggers the notification email.
    const botfield = formData.get("botfield");
    if (typeof botfield === "string" && botfield.trim() !== "") {
      return {
        success: true,
        message: "Message sent successfully!",
      };
    }

    await connectDB();

    // Rate limit submissions per client IP using a MongoDB sliding window.
    const ip = await getClientIP();
    const rate = await checkRateLimit(ip);
    if (!rate.allowed) {
      return {
        success: false,
        error: rate.error,
      };
    }

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const contactno = formData.get("contactno");

    // Validation
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      typeof contactno !== "string" ||
      !name ||
      !email ||
      !message ||
      !contactno
    ) {
      return {
        success: false,
        error: "Name, email, contact number, and message are required",
      };
    }

    const nameValue = name.trim();
    const emailValue = email.trim().toLowerCase();
    const messageValue = message.trim();
    const contactnoValue = contactno.trim();

    if (!nameValue || !emailValue || !messageValue || !contactnoValue) {
      return {
        success: false,
        error: "Name, email, contact number, and message are required",
      };
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
      return {
        success: false,
        error: "Please enter a valid email address",
      };
    }

    // Contact number validation with country code support.
    // Accepts "+91 9876543210", "+919876543210", "+91-98765-43210", etc.
    const cleanedContactNo = contactnoValue.replace(/[\s\-().]/g, ""); // strip spaces, hyphens, brackets
    const contactNoRegex = /^\+[1-9]\d{6,14}$/; // '+' then 7-15 digits total (E.164)

    if (!contactNoRegex.test(cleanedContactNo)) {
      return {
        success: false,
        error:
          "Please enter a valid contact number with country code (e.g. +91 9876543210)",
      };
    }
    const newMessage = new Message({
      name: nameValue,
      email: emailValue,
      message: messageValue,
      contactno: contactnoValue,
      viewed: false,
    });

    await newMessage.save();

    // Revalidate the contact page to show new messages if needed
    revalidatePath("/");

    return {
      success: true,
      message: "Message sent successfully!",
      data: {
        id: String(newMessage._id),
        name: newMessage.name,
        email: newMessage.email,
        message: newMessage.message,
        contactno: newMessage.contactno,
        createdAt: newMessage.createdAt,
      },
    };
  } catch (error) {
    console.error("Error creating message:", error);
    return {
      success: false,
      error:
        error instanceof Error && error.message
          ? error.message
          : "Failed to send message. Please try again.",
    };
  }
}

export async function getUnseenMessageCount() {
  try {
    await connectDB();

    // Count messages that have not been marked as viewed.
    // `$ne: true` matches both `false` and documents where `viewed` is missing
    // (existing records created before this field was added).
    const count = await Message.countDocuments({ viewed: { $ne: true } });

    return { success: true, count };
  } catch (error) {
    console.error("Error counting unseen messages:", error);
    return {
      success: false,
      count: 0,
      error:
        error instanceof Error && error.message
          ? error.message
          : "Failed to count unseen messages",
    };
  }
}

export async function getMessages() {
  try {
    // Verify admin authentication
    const auth = await verifyAdmin();
    if (!auth.success) {
      return auth;
    }

    await connectDB();

    const messages = await Message.find().sort({ createdAt: -1 }).lean();

    // Mark all messages as viewed now that the admin has opened the inbox,
    // so the unseen counter on the bell resets to zero.
    await Message.updateMany({ viewed: { $ne: true } }, { viewed: true });

    return {
      success: true,
      data: messages.map((msg) => ({
        id: String(msg._id),
        name: msg.name,
        email: msg.email,
        message: msg.message,
        contactno: msg.contactno,
        viewed: msg.viewed === true,
        createdAt: msg.createdAt,
        updatedAt: msg.updatedAt,
      })),
    };
  } catch (error) {
    console.error("Error fetching messages:", error);
    return {
      success: false,
      error:
        error instanceof Error && error.message
          ? error.message
          : "Failed to fetch messages",
    };
  }
}

export async function deleteMessage(id: string) {
  try {
    // Verify admin authentication
    const auth = await verifyAdmin();
    if (!auth.success) {
      return auth;
    }

    await connectDB();

    if (!id) {
      return {
        success: false,
        error: "Message ID is required",
      };
    }

    const deleted = await Message.findByIdAndDelete(id);

    if (!deleted) {
      return {
        success: false,
        error: "Message not found",
      };
    }

    // Revalidate the admin messages page so the updated list is shown
    revalidatePath("/admin");

    return {
      success: true,
      message: "Message deleted successfully",
    };
  } catch (error) {
    console.error("Error deleting message:", error);
    return {
      success: false,
      error:
        error instanceof Error && error.message
          ? error.message
          : "Failed to delete message",
    };
  }
}
