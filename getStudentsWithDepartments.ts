import { query } from "../_generated/server";

export const getStudentsWithDepartments = query({
  async handler(ctx) {
    const students = await ctx.db.query("students").collect();
    
    const studentsWithDepts = await Promise.all(
      students.map(async (student) => {
        const department = await ctx.db.get(student.departmentId);
        return {
          ...student,
          department,
        };
      })
    );
    
    return studentsWithDepts;
  },
});
