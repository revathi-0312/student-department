import { query } from "../_generated/server";

export const getDepartments = query({
  async handler(ctx) {
    return await ctx.db.query("departments").collect();
  },
});
