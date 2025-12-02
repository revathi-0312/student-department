import { mutation } from "../_generated/server";
import { v } from "convex/values";

export const addDepartment = mutation({
  args: {
    name: v.string(),
    hod: v.string(),
  },
  async handler(ctx, args) {
    await ctx.db.insert("departments", args);
  },
});
