"use client";
export const dynamic = "force-dynamic"; // Disable SSR for dynamic dashboard

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  BookOpen,
  TrendingUp,
  Wallet,
  Target,
  LineChartIcon,
  Coins,
} from "lucide-react";

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [budgets, setBudgets] = useState<any[]>([]);
  const [goals, setGoals] = useState<any[]>([]);
  const [wallet, setWallet] = useState<any>(null);

  useEffect(() => {
    setMounted(true);

    const fetchAllData = async () => {
      try {
        const [transRes, budgetRes, goalRes, walletRes] = await Promise.all([
          axios.get("/api/transactions"),
          axios.get("/api/budget"),
          axios.get("/api/goals"),
          axios.get("/api/Wallet"),
        ]);
        setTransactions(transRes.data);
        setBudgets(budgetRes.data);
        setGoals(goalRes.data);
        setWallet(walletRes.data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load dashboard data");
      }
    };

    fetchAllData();
  }, []);

  if (!mounted) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-600">
        Loading Dashboard...
      </div>
    );
  }

  // --- Wallet Summary ---
  const totalAmount = wallet?.totalAmount || 0;
  const totalSpent = wallet?.expenses?.reduce(
    (sum: number, e: any) => sum + e.amount,
    0
  );
  const remaining = totalAmount - totalSpent;

  const walletData =
    wallet?.expenses?.map((e: any) => ({
      date: new Date(e.date).toISOString().split("T")[0],
      spent: e.amount,
    })) || [];

  // --- Transactions Chart Data ---
  const transData = transactions.map((t) => ({
    date: new Date(t.date).toISOString().split("T")[0],
    income: t.type === "income" ? Number(t.amount) : 0,
    expense: t.type === "expense" ? Number(t.amount) : 0,
  }));

  // --- Budget Pie Data ---
  const totalBudgetLimit = budgets.reduce((sum, b) => sum + Number(b.limit), 0);
  const totalBudgetSpent = budgets.reduce((sum, b) => sum + Number(b.spent), 0);
  const budgetRemaining = totalBudgetLimit - totalBudgetSpent;
  const budgetData = [
    { name: "Spent", value: totalBudgetSpent },
    { name: "Remaining", value: budgetRemaining },
  ];
  const COLORS = ["#ef4444", "#10b981"];

  // --- Goals Chart ---
  const goalsData = goals.map((g) => ({
    name: g.title,
    saved: Number(g.savedAmount),
    target: Number(g.targetAmount),
  }));

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 🌈 Animated Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-50"
        initial={false}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex flex-wrap justify-center gap-20 mt-20">
          <BookOpen className="w-16 h-16 text-blue-300" />
          <Wallet className="w-16 h-16 text-indigo-300" />
          <Target className="w-16 h-16 text-purple-300" />
        </div>
      </motion.div>

      {/* 🧭 Dashboard Content */}
      <motion.div
        className="relative z-10 max-w-6xl mx-auto p-4 sm:p-6 space-y-8"
        initial={false}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1
          suppressHydrationWarning
          className="text-2xl sm:text-3xl font-bold text-center text-blue-700"
        >
          🎓 Student Finance Dashboard
        </h1>

        {/* 🔗 Navigation Buttons */}
        <div className="flex justify-center gap-2 sm:gap-4 flex-wrap">
          <Link href="/dashboard/transaction">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base shadow-md">
              <Wallet className="w-4 h-4 mr-2" /> Transactions
            </Button>
          </Link>
          <Link href="/dashboard/budget">
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm sm:text-base shadow-md">
              <TrendingUp className="w-4 h-4 mr-2" /> Budget
            </Button>
          </Link>
          <Link href="/dashboard/goals">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white text-sm sm:text-base shadow-md">
              <Target className="w-4 h-4 mr-2" /> Goals
            </Button>
          </Link>
          <Link href="/dashboard/wallet">
            <Button className="bg-green-600 hover:bg-green-700 text-white text-sm sm:text-base shadow-md">
              <Coins className="w-4 h-4 mr-2" /> Wallet
            </Button>
          </Link>
        </div>

        {/* 💰 Wallet Summary */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl shadow-xl">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-green-700 text-lg sm:text-xl">
                <Coins className="w-5 h-5" /> My Wallet Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-4">
              {wallet ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center">
                    <div className="p-2 rounded-lg bg-green-50">
                      <h3 className="text-sm font-semibold text-gray-700">
                        Total Amount
                      </h3>
                      <p className="text-xl font-bold text-green-600">
                        ₹{totalAmount.toLocaleString()}
                      </p>
                    </div>
                    <div className="p-2 rounded-lg bg-red-50">
                      <h3 className="text-sm font-semibold text-gray-700">
                        Total Spent
                      </h3>
                      <p className="text-xl font-bold text-red-500">
                        ₹{totalSpent.toLocaleString()}
                      </p>
                    </div>
                    <div className="p-2 rounded-lg bg-blue-50">
                      <h3 className="text-sm font-semibold text-gray-700">
                        Remaining
                      </h3>
                      <p className="text-xl font-bold text-blue-600">
                        ₹{remaining.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* 📊 Wallet Bar Chart */}
                  <div className="mt-4 h-[180px] sm:h-[220px]">
                    {wallet.expenses.length === 0 ? (
                      <p className="text-gray-500 text-center py-6 text-sm">
                        No expenses yet. Add some in Wallet page.
                      </p>
                    ) : (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={walletData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="date" fontSize={10} />
                          <YAxis fontSize={10} />
                          <Tooltip />
                          <Bar
                            dataKey="spent"
                            fill="#f87171"
                            name="Amount Spent (₹)"
                            barSize={20}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </>
              ) : (
                <p className="text-gray-500 text-center py-6 text-sm">
                  No wallet data yet.
                </p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* 📈 Transactions & Budget */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Transaction Chart */}
          <Card className="bg-white/80 backdrop-blur-xl shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700">
                <LineChartIcon className="w-5 h-5" />
                Transaction Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              {transactions.length === 0 ? (
                <p className="text-gray-500 text-center py-10">
                  No transaction data yet.
                </p>
              ) : (
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={transData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="income"
                      stroke="#10b981"
                      strokeWidth={3}
                    />
                    <Line
                      type="monotone"
                      dataKey="expense"
                      stroke="#ef4444"
                      strokeWidth={3}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>

          {/* Budget Chart */}
          <Card className="bg-white/80 backdrop-blur-xl shadow-xl">
            <CardHeader>
              <CardTitle className="text-indigo-700">Budget Summary</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center">
              {budgets.length === 0 ? (
                <p className="text-gray-500 py-10 text-sm">No budget data yet.</p>
              ) : (
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie
                      data={budgetData}
                      dataKey="value"
                      nameKey="name"
                      outerRadius={90}
                      label
                    >
                      {budgetData.map((entry, index) => (
                        <Cell
                          key={index}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </div>

        {/* 🎯 Goals */}
        <Card className="bg-white/80 backdrop-blur-xl shadow-xl">
          <CardHeader>
            <CardTitle className="text-purple-700">Goal Progress</CardTitle>
          </CardHeader>
          <CardContent>
            {goals.length === 0 ? (
              <p className="text-gray-500 text-center py-10 text-sm">
                No goals yet.
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={goalsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="#6366f1"
                    strokeWidth={3}
                    name="Target"
                  />
                  <Line
                    type="monotone"
                    dataKey="saved"
                    stroke="#22c55e"
                    strokeWidth={3}
                    name="Saved"
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
