"use client";

import { useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function TestPage() {
  useEffect(() => {
    async function checkConnection() {
      try {
        const snapshot = await getDocs(collection(db, "usuarios"));
        console.log("✅ Firebase conectado. Documentos:", snapshot.size);
      } catch (error) {
        console.error("❌ Error de conexión a Firebase:", error);
      }
    }

    checkConnection();
  }, []);

  return <h1 className="text-center mt-10 text-xl">🔥 Firebase conectado correctamente</h1>;
}
