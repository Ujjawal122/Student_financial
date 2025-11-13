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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";

export default function GoalsPage() {
  const [goals, setGoals] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    targetAmount: "",
    savedAmount: "",
  });

  // Fetch all goals
  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const res = await axios.get("/api/goals");
        setGoals(res.data);
      } catch (error) {
        toast.error("Failed to fetch goals");
      }
    };
    fetchGoals();
  }, []);

  // Add a new goal
  const handleAddGoal = async () => {
    if (!form.title || !form.targetAmount) {
      toast.error("Please fill in all required fields");
      return;
    }
    try {
      setLoading(true);
      const res = await axios.post("/api/goals", form);
      setGoals([res.data, ...goals]);
      toast.success("🎯 Goal added successfully!");
      setForm({ title: "", targetAmount: "", savedAmount: "" });
    } catch (error) {
      toast.error("Failed to add goal");
    } finally {
      setLoading(false);
    }
  };

  // Update saved amount
  const handleUpdateSaved = async (id: string, newSavedAmount: number) => {
    try {
      const res = await axios.patch("/api/goals", { id, savedAmount: newSavedAmount });
      setGoals(goals.map((g) => (g._id === id ? res.data : g)));
      toast.success("💰 Goal updated!");
    } catch (error) {
      toast.error("Failed to update goal");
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
          🎯 Your Saving Goals
        </motion.h1>

        {/* Add Goal Form */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-white/80 backdrop-blur-xl shadow-xl">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-blue-600">
                Add New Goal
              </CardTitle>
            </CardHeader>

            <CardContent className="grid md:grid-cols-3 gap-4">
              {/* Title */}
              <div>
                <Label>Goal Title</Label>
                <Input
                  placeholder="e.g. Buy a Laptop"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>

              {/* Target Amount */}
              <div>
                <Label>Target Amount (₹)</Label>
                <Input
                  type="number"
                  placeholder="Enter target amount"
                  value={form.targetAmount}
                  onChange={(e) => setForm({ ...form, targetAmount: e.target.value })}
                />
              </div>

              {/* Saved Amount */}
              <div>
                <Label>Saved Amount (₹)</Label>
                <Input
                  type="number"
                  placeholder="Enter saved amount"
                  value={form.savedAmount}
                  onChange={(e) => setForm({ ...form, savedAmount: e.target.value })}
                />
              </div>
            </CardContent>

            <CardFooter className="flex justify-end">
              <Button
                onClick={handleAddGoal}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {loading ? "Adding..." : "Add Goal"}
              </Button>
            </CardFooter>
          </Card>
        </motion.div>

        {/* Goals Table */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Card className="bg-white/90 backdrop-blur-xl shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-blue-600">
                Your Goals
              </CardTitle>
            </CardHeader>
            <CardContent>
              {goals.length === 0 ? (
                <p className="text-center text-gray-500 py-6">
                  No goals yet. Add one above 👆
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Goal</TableHead>
                      <TableHead>Target (₹)</TableHead>
                      <TableHead>Saved (₹)</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Update</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {goals.map((g, index) => {
                      const progress = Math.min(
                        (Number(g.savedAmount) / Number(g.targetAmount)) * 100,
                        100
                      );
                      return (
                        <motion.tr
                          key={g._id || index}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="hover:bg-blue-50"
                        >
                          <TableCell className="font-semibold text-gray-700">
                            {g.title}
                          </TableCell>
                          <TableCell>{g.targetAmount}</TableCell>
                          <TableCell>{g.savedAmount}</TableCell>
                          <TableCell className="w-[200px]">
                            <Progress
                              value={progress}
                              className="h-2 bg-slate-200"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              placeholder="Add ₹"
                              className="w-24 text-sm"
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  const val = Number(
                                    (e.target as HTMLInputElement).value
                                  );
                                  if (!val) return;
                                  handleUpdateSaved(g._id, val);
                                  (e.target as HTMLInputElement).value = "";
                                }
                              }}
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
