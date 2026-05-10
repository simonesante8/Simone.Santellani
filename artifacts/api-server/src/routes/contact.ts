import { Router, type IRouter } from "express";
import { db, contactRequestsTable } from "@workspace/db";
import { SubmitContactBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [record] = await db
    .insert(contactRequestsTable)
    .values(parsed.data)
    .returning();

  req.log.info(
    { company: record.company_name, email: record.email },
    "New contact request received",
  );

  res.status(201).json(record);
});

export default router;
