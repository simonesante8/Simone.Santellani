import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Pool } from "pg";
import { z } from "zod";

const ContactSchema = z.object({
  full_name: z.string().min(3),
  email: z.string().email(),
  company_name: z.string().min(1),
  message: z.string().optional(),
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const parsed = ContactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.message });
  }

  const { full_name, email, company_name, message } = parsed.data;

  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  try {
    const result = await pool.query(
      `INSERT INTO contact_requests (full_name, email, company_name, message)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [full_name, email, company_name, message ?? null],
    );
    return res.status(201).json(result.rows[0]);
  } finally {
    await pool.end();
  }
}
