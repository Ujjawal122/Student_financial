"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Mail, Loader2, CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleForgotPassword = async () => {
    if (!email) {
      toast.error("Please enter your email!");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("/api/forgotPassword", { email });

      if (res.status === 200) {
        toast.success("✅ Reset link sent to your email!");
        setSent(true);
      }
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="w-[380px] shadow-xl border-none bg-white/80 backdrop-blur-xl">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-2xl font-bold text-blue-600 flex items-center justify-center gap-2">
              <Mail className="w-6 h-6 text-blue-500" />
              Forgot Password
            </CardTitle>
            <p className="text-sm text-gray-500">
              Enter your registered email to receive a reset link
            </p>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                placeholder="student@example.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={sent}
              />
            </div>
          </CardContent>

          <CardFooter className="flex flex-col items-center gap-3">
            <Button
              onClick={handleForgotPassword}
              disabled={loading || sent}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white transition"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-4 w-4" /> Sending...
                </>
              ) : sent ? (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" /> Link Sent
                </>
              ) : (
                "Send Reset Link"
              )}
            </Button>

            {sent && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="text-sm text-green-600 font-medium text-center"
              >
                📩 Check your inbox for the password reset link!
              </motion.div>
            )}
          </CardFooter>
        </Card>
      </motion.div>
    </motion.div>
  );
}
