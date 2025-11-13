"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import axios from "axios";
import { LogOut, LogIn, UserPlus, Menu, X } from "lucide-react";
import heroImage from "../../public/student_finances.png";

export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
   
    const checkAuth = async () => {
      try {
        const res = await axios.get("/api/checkAuth");
        setIsLoggedIn(res.data.authenticated);
      } catch {
        setIsLoggedIn(false);
      }
    };
    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post("/api/logout");
      setIsLoggedIn(false);
      setMenuOpen(false);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#0d1117] to-[#0a0f13] overflow-hidden">
    
      <motion.div
        className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 via-purple-800/20 to-cyan-700/30 blur-3xl"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      />

    
      <header className="flex justify-between items-center px-6 md:px-10 py-5 text-white relative z-20">
        <h1 className="text-2xl font-bold text-cyan-400 tracking-wide">
          The Penny Jar
        </h1>

        <div className="hidden md:flex gap-4 items-center">
          {isLoggedIn ? (
            <Button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </Button>
          ) : (
            <>
              <Link href="/login">
                <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">
                  <LogIn className="w-4 h-4 mr-2" /> Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button
                  variant="outline"
                  className="border-purple-400 text-purple-400 hover:bg-purple-700 hover:text-white"
                >
                  <UserPlus className="w-4 h-4 mr-2" /> Signup
                </Button>
              </Link>
            </>
          )}
        </div>

      
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-cyan-400 focus:outline-none"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: menuOpen ? 0 : "100%" }}
          transition={{ duration: 0.4 }}
          className="fixed top-0 right-0 w-2/3 h-full bg-[#0e141a]/95 backdrop-blur-lg shadow-xl z-40 flex flex-col items-center pt-24 space-y-6 md:hidden"
        >
          {isLoggedIn ? (
            <Button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white w-40"
            >
              <LogOut className="w-5 h-5 mr-2" /> Logout
            </Button>
          ) : (
            <>
              <Link href="/login" onClick={() => setMenuOpen(false)}>
                <Button className="bg-cyan-600 hover:bg-cyan-700 text-white text-lg w-40">
                  <LogIn className="w-5 h-5 mr-2" /> Login
                </Button>
              </Link>
              <Link href="/signup" onClick={() => setMenuOpen(false)}>
                <Button
                  variant="outline"
                  className="border-purple-400 text-purple-400 hover:bg-purple-700 hover:text-white text-lg w-40"
                >
                  <UserPlus className="w-5 h-5 mr-2" /> Signup
                </Button>
              </Link>
            </>
          )}
        </motion.div>
      </header>

      <motion.section
        className="relative z-10 flex flex-col-reverse md:flex-row items-center justify-between max-w-7xl mx-auto px-6 py-16 text-white"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Text */}
        <motion.div
          className="space-y-6 md:w-1/2 text-center md:text-left"
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
              Take Control of Your Finances.
            </span>
            <br />
            <span className="text-purple-300">Manage your Money.</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-md mx-auto md:mx-0">
            Track expenses effortlessly, manage budgets, and achieve your
            financial goals easily — all in one student-friendly dashboard.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-6">
            {isLoggedIn ? (
              <Link href="/dashboard">
                <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">
                  Go to Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/signup">
                  <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">
                    Get Started
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    variant="outline"
                    className="border-gray-500 text-black hover:bg-blue-500"
                  >
                    Login
                  </Button>
                </Link>
              </>
            )}
          </div>
        </motion.div>

     
        <motion.div
          className="md:w-1/2 flex justify-center mb-10 md:mb-0"
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Image
            src={heroImage}
            alt="Finance management illustration"
            width={500}
            height={400}
            className="rounded-2xl shadow-2xl w-[90%] sm:w-[70%] md:w-auto"
            priority
          />
        </motion.div>
      </motion.section>

    
      <footer className="relative z-10 text-center text-gray-400 py-6 border-t border-gray-800">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="text-cyan-400">The Penny Jar</span> — Smart Finance for
          Students.
        </p>
      </footer>
    </div>
  );
}
