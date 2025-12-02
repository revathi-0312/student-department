import { mutation } from "../_generated/server";
import { v } from "convex/values";

export const addStudent = mutation({
  args: {
    name: v.string(),
    age: v.number(),
    departmentId: v.id("departments"),
  },
  async handler(ctx, args) {
    await ctx.db.insert("students", args);
  },
});
