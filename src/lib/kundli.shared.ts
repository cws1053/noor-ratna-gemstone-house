import { z } from "zod";
import { CITIES } from "@/utils/cities";

export const TierSchema = z.enum(["basic", "advance", "expert"]);

const isValidIsoDate = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year!, month! - 1, day!));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month! - 1 &&
    date.getUTCDate() === day
  );
};

const isValidTime = (value: string) => {
  const [hour, minute] = value.split(":").map(Number);
  return hour! >= 0 && hour! <= 23 && minute! >= 0 && minute! <= 59;
};

export const BirthSchema = z.object({
  name: z.string().trim().min(2).max(80),
  gender: z.string().trim().max(20).optional().default(""),
  dob: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter your birth date")
    .refine(isValidIsoDate, "Enter a valid calendar date"),
  tob: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "Enter your birth time")
    .refine(isValidTime, "Enter a valid time"),
  place: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .refine(
      (place) => CITIES.some((city) => city.name.toLowerCase() === place.toLowerCase()),
      "Choose a birth city from the suggestions so the chart uses the right location.",
    ),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(20)
    .regex(/^[+0-9 ()-]+$/, "Invalid phone number"),
  email: z.string().trim().email().max(120).optional().or(z.literal("")).default(""),
  tier: TierSchema,
});

export type BirthForm = z.infer<typeof BirthSchema>;

export const StoreEntrySchema = BirthSchema.extend({
  pin: z.string().trim().min(4).max(12),
  storeId: z.string().trim().min(1).max(40),
  operator: z.string().trim().min(2).max(60),
  paymentMode: z.enum(["cash", "qr", "card"]),
});

export const PIN_ERROR = "Invalid PIN. Access denied.";

