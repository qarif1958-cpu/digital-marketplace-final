"use client";

import { LogOut } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase/auth";
import { useRouter } from "next/navigation";

export default function AdminHeader() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // Logout hote hi seedha login page par bhej dega
      router.push("/admin/login");
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <header className="bg-white border-b h-16 flex items-center justify-between px-6">
      <h1 className="font-semibold text-gray-800">
        Digital Marketplace Admin
      </h1>

      <button 
        onClick={handleLogout}
        className="flex items-center gap-2 text-red-500 hover:text-red-700 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50 font-medium"
      >
        <LogOut size={18} />
        Logout
      </button>
    </header>
  );
}