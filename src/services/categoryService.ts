import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/firebase/firestore";

// Smart Create Category Function
export async function createCategory(name: string) {
  try {
    const generatedSlug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const docRef = await addDoc(collection(db, "categories"), {
      name: name,
      slug: generatedSlug,
      status: "active",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    
    return docRef.id;
  } catch (error) {
    console.error("Error creating category:", error);
    throw error;
  }
}

// Saari categories laane ka function
export async function getCategories() {
  try {
    const snapshot = await getDocs(collection(db, "categories"));
    return snapshot.docs.map((docItem) => ({
      id: docItem.id,
      ...docItem.data(),
    }));
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

// 🚀 NAYA FUNCTION: Edit form ke liye purani category laana
export async function getCategoryById(id: string) {
  try {
    const docRef = doc(db, "categories", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error("Error fetching category by ID:", error);
    return null;
  }
}

// 🚀 NAYA FUNCTION: Category ko update/save karna
export async function updateCategory(id: string, name: string, status: string) {
  try {
    // Agar naam change hua hai toh naya slug (URL) banega
    const generatedSlug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const docRef = doc(db, "categories", id);
    await updateDoc(docRef, {
      name: name,
      slug: generatedSlug,
      status: status,
      updatedAt: Timestamp.now(),
    });
    return true;
  } catch (error) {
    console.error("Error updating category:", error);
    throw error;
  }
}