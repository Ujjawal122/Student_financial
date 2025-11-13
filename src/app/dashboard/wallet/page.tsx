"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function WalletPage() {
  const [wallet, setWallet] = useState<any>({ totalAmount: 0, expenses: [] });
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [initialAmount, setInitialAmount] = useState("");

  const fetchWallet = async () => {
    const res = await axios.get("/api/Wallet");
    setWallet(res.data);
  };

  useEffect(() => {
    fetchWallet();
  }, []);

  const handleSetTotal = async () => {
    if (!initialAmount) return toast.error("Enter total amount first!");
    await axios.post("/api/Wallet", { totalAmount: Number(initialAmount) });
    toast.success("💰 Total amount set!");
    fetchWallet();
  };

  const handleAddExpense = async () => {
    if (!amount || !date) return toast.error("Enter expense and date!");
    await axios.patch("/api/Wallet", {
      amount: Number(amount),
      date,
      note,
    });
    toast.success("🧾 Expense added!");
    setAmount("");
    setDate("");
    setNote("");
    fetchWallet();
  };

  // Prepare chart data
  const chartData = wallet.expenses.map((e: any) => ({
    date: new Date(e.date).toLocaleDateString(),
    spent: e.amount,
    remaining: wallet.totalAmount + e.amount - wallet.expenses
      .filter((exp: any) => new Date(exp.date) <= new Date(e.date))
      .reduce((a: number, b: any) => a + b.amount, 0),
  }));

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-5xl mx-auto px-4 space-y-8">
        <h1 className="text-3xl font-bold text-center text-blue-700">
          💸 My Wallet
        </h1>

        {/* Set Total Amount */}
        <Card className="bg-white/80 backdrop-blur-xl shadow-lg">
          <CardHeader>
            <CardTitle>Set Total Amount</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-4 items-center">
            <Input
              type="number"
              placeholder="Enter total wallet balance"
              value={initialAmount}
              onChange={(e) => setInitialAmount(e.target.value)}
            />
            <Button onClick={handleSetTotal} className="bg-blue-600 text-white">
              Save
            </Button>
          </CardContent>
        </Card>

        {/* Add Expense */}
        <Card className="bg-white/80 backdrop-blur-xl shadow-lg">
          <CardHeader>
            <CardTitle>Add Expense</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-4">
            <div>
              <Label>Amount</Label>
              <Input
                type="number"
                placeholder="₹ spent"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <div>
              <Label>Date</Label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div>
              <Label>Note (optional)</Label>
              <Input
                placeholder="e.g. Lunch, Stationery"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </CardContent>
          <Button
            onClick={handleAddExpense}
            className="m-4 w-fit bg-indigo-600 text-white"
          >
            Add Expense
          </Button>
        </Card>

        {/* Summary + Chart */}
        <Card className="bg-white/90 backdrop-blur-xl shadow-lg">
          <CardHeader>
            <CardTitle>📊 Wallet Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg mb-4">
              <span className="font-semibold text-green-600">Remaining:</span>{" "}
              ₹{wallet.totalAmount?.toLocaleString()}
            </p>

            {wallet.expenses.length === 0 ? (
              <p className="text-gray-500 text-center py-6">
                No expenses yet. Add one above 👆
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="spent"
                    stroke="#ef4444"
                    name="Spent (₹)"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="remaining"
                    stroke="#22c55e"
                    name="Remaining (₹)"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
