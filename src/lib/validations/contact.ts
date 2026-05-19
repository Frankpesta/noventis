import { z } from "zod";

import { CONTACT_SUBJECTS } from "@/lib/constants";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.enum(CONTACT_SUBJECTS),
  message: z.string().min(10, "Please provide a bit more detail in your message"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
