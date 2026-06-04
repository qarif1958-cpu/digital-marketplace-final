import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  doc,
  query,
  where,
  Timestamp,
} from "firebase/firestore";

import { db } from "@/firebase/firestore";

export async function getFeaturedProducts() {
  const q = query(
    collection(db, "products"),
    where("featured", "==", true)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((docItem) => ({
    id: docItem.id,
    ...docItem.data(),
  }));
}

export async function createProduct(data: {
  title: string;
  category: string;
  salePrice: number;
  originalPrice: number;
  shortDescription: string;
  thumbnail: string;
  featured?: boolean;
}) {
  const generatedSlug = data.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

  const discountPercent = Math.round(
    ((data.originalPrice - data.salePrice) / data.originalPrice) * 100
  );

  const docRef = await addDoc(
    collection(db, "products"),
    {
      title: data.title,
      category: data.category,
      salePrice: Number(data.salePrice),
      originalPrice: Number(data.originalPrice),
      shortDescription: data.shortDescription,
      thumbnail: data.thumbnail,
      slug: generatedSlug,
      discountPercent: discountPercent,
      rating: 5.0,
      totalReviews: 0,
      featured: data.featured || false,
      status: "active",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    }
  );
  return docRef.id;
}

export async function getProductBySlug(slug: string) {
  try {
    const snapshot = await getDocs(
      query(
        collection(db, "products"),
        where("slug", "==", slug)
      )
    );

    if (snapshot.empty) {
      return null;
    }

    return {
      id: snapshot.docs[0].id,
      ...snapshot.docs[0].data(),
    };
  } catch (error) {
    console.error("Error fetching product by slug:", error);
    return null;
  }
}

// 🚀 NAYA FUNCTION: Product ki ID se purana data laane ke liye (Edit form ke liye)
export async function getProductById(id: string) {
  try {
    const docRef = doc(db, "products", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    return null;
  }
}

// 🚀 NAYA FUNCTION: Edit kiye hue data ko save karne ke liye
export async function updateProduct(id: string, data: any) {
  try {
    // Agar kisi ne price change kiya hai, toh discount khud wapas calculate hoga
    let discountPercent = data.discountPercent;
    if (data.originalPrice && data.salePrice) {
      discountPercent = Math.round(
        ((data.originalPrice - data.salePrice) / data.originalPrice) * 100
      );
    }

    const docRef = doc(db, "products", id);
    await updateDoc(docRef, {
      ...data,
      discountPercent: discountPercent !== undefined ? discountPercent : data.discountPercent,
      updatedAt: Timestamp.now(),
    });
    return true;
  } catch (error) {
    console.error("Error updating product:", error);
    throw error;
  }
}