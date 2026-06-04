import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "@/firebase/firestore";

export async function isAdmin(
  email: string
) {
  const q = query(
    collection(db, "admins"),
    where("email", "==", email),
    where("active", "==", true)
  );

  const snap = await getDocs(q);

  return !snap.empty;
}