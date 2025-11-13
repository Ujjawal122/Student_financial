"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";

export default function BudgetPage() {
  const [budgets, setBudgets] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    month: "",
    limit: "",
    spent: "",
  });

  // Fetch budgets
  useEffect(() => {
    const fetchBudgets = async () => {
      try {
        const res = await axios.get("/api/budget");
        setBudgets(res.data);
      } catch (error) {
        toast.error("Failed to fetch budgets");
      }
    };
    fetchBudgets();
  }, []);

  // Add new budget
  const handleAddBudget = async () => {
    if (!form.month || !form.limit) {
      toast.error("Please fill in all required fields");
      return;
    }
    try {
      setLoading(true);
      const res = await axios.post("/api/budget", form);
      setBudgets([res.data, ...budgets]);
      toast.success("✅ Budget added successfully!");
      setForm({ month: "", limit: "", spent: "" });
    } catch (error) {
      toast.error("Failed to add budget");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-5xl mx-auto px-4 space-y-8">
        {/* Header */}
        <motion.h1
          className="text-3xl font-bold text-blue-700 text-center"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          💰 Monthly Budget Tracker
        </motion.h1>

        {/* Add Budget Form */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl shadow-xl">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-blue-600">
                Add New Budget
              </CardTitle>
            </CardHeader>

            <CardContent className="grid md:grid-cols-3 gap-4">
              {/* Month */}
              <div>
                <Label>Month</Label>
                <Input
                  placeholder="e.g. November"
                  value={form.month}
                  onChange={(e) => setForm({ ...form, month: e.target.value })}
                />
              </div>

              {/* Limit */}
              <div>
                <Label>Budget Limit (₹)</Label>
                <Input
                  type="number"
                  placeholder="Enter budget limit"
                  value={form.limit}
                  onChange={(e) => setForm({ ...form, limit: e.target.value })}
                />
              </div>

              {/* Spent */}
              <div>
                <Label>Spent (₹)</Label>
                <Input
                  type="number"
                  placeholder="Enter spent amount"
                  value={form.spent}
                  onChange={(e) => setForm({ ...form, spent: e.target.value })}
                />
              </div>
            </CardContent>

            <CardFooter className="flex justify-end">
              <Button
                onClick={handleAddBudget}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {loading ? "Adding..." : "Add Budget"}
              </Button>
            </CardFooter>
          </Card>
        </motion.div>

        {/* Budget Table */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Card className="bg-white/90 backdrop-blur-xl shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-blue-600">
                Budget Overview
              </CardTitle>
            </CardHeader>

            <CardContent>
              {budgets.length === 0 ? (
                <p className="text-center text-gray-500 py-6">
                  No budgets yet. Add one above 👆
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Month</TableHead>
                      <TableHead>Limit (₹)</TableHead>
                      <TableHead>Spent (₹)</TableHead>
                      <TableHead>Remaining (₹)</TableHead>
                      <TableHead>Progress</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {budgets.map((b, index) => {
                      const spent = Number(b.spent);
                      const limit = Number(b.limit);
                      const remaining = Math.max(limit - spent, 0);
                      const progress = Math.min((spent / limit) * 100, 100);

                      return (
                        <motion.tr
                          key={b._id || index}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className={`hover:bg-blue-50 ${
                            progress >= 90 ? "bg-red-50" : ""
                          }`}
                        >
                          <TableCell className="font-semibold text-gray-700">
                            {b.month}
                          </TableCell>
                          <TableCell>{limit}</TableCell>
                          <TableCell className="text-red-500">{spent}</TableCell>
                          <TableCell className="text-green-600">
                            {remaining}
                          </TableCell>
                          <TableCell className="w-[200px]">
                            <Progress
                              value={progress}
                              className={`h-2 ${
                                progress >= 90 ? "bg-red-300" : "bg-slate-200"
                              }`}
                            />
                          </TableCell>
                        </motion.tr>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
