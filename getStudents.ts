import { query } from "../_generated/server";

export const getStudents = query({
  async handler(ctx) {
    return await ctx.db.query("students").collect();
  },
});
