"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const hints = [
  "You already know the password.",
  "It’s something familiar.",
  "No guessing needed.",
  "You know it already.",
  "Nothing new to remember.",
   "Enter the special date when you ready..."
];

const passcode = process.env.NEXT_PUBLIC_APOLOGY_PASSWORD;

export function Validate() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hint, setHint] = useState(0);
  const router = useRouter();
  const floatLabel = focused || password.length > 0;

  useEffect(() => {
    setHint(Math.floor(Math.random() * hints.length));
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-emerald-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-sm px-8 py-10 bg-white rounded-xl shadow-sm"
      >
        <h1 className="text-2xl text-amber-950 font-semibold text-center mb-8">
          A Big Sorry 😥
        </h1>
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="text-sm text-gray-500 text-center mb-8"
          >
           {hints[hint]}
        </motion.p>
        <div className="relative">
          <motion.label
            animate={{
              y: floatLabel ? -22 : 0,
              scale: floatLabel ? 0.85 : 1,
              color: floatLabel ? "#000" : "#9CA3AF",
            }}
            transition={{ duration: 0.25 }}
            className="absolute left-4 top-3 origin-left pointer-events-none bg-white px-1"
          >
            Password
          </motion.label>

          <motion.input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="w-full border border-gray-300 rounded-md px-4 py-3
                       focus:outline-none focus:border-black transition"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
             if (password === passcode) { 
              document.cookie = "apology_access=true; path=/; max-age=3600";
              router.push("/apology"); 
            } else { 
              setError(true); 
              let newIndex = hint;
              while (newIndex === hint) {
                newIndex = Math.floor(Math.random() * hints.length);
              } 
              setHint(newIndex);
            } }}
          className="w-full mt-6 py-3 bg-black text-white rounded-md"
        >
          Continue
        </motion.button>

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-red-500 text-center mt-4"
          >
            awhh you forget your password. Try the second again.
          </motion.p>
        )}
      </motion.div> 
    </div>
  );
}
