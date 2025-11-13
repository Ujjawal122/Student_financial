import mongoose from "mongoose";

const GoalSchema = new mongoose.Schema({
  title: String,
  targetAmount: Number,
  savedAmount: { type: Number, default: 0 }
});

export default mongoose.models.Goal || mongoose.model("Goal", GoalSchema);