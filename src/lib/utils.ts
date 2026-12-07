import { DEFAULT_LIMIT } from "@/constants/variables";
import { clsx, type ClassValue } from "clsx";
import crypto from "crypto";
import slugify from "slugify";
import { twMerge } from "tailwind-merge";
import { PaginationParams } from "@/types/common";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (
  number: number,
  currencyCode: string = "EGP",
) => {
  const CURRENCY_FORMATTER = new Intl.NumberFormat("en-EG", {
    currency: currencyCode,
    style: "currency",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  return CURRENCY_FORMATTER.format(number);
};

export function generateSlug(name: string) {
  if (!name) throw new Error("Name is required");

  const base = slugify(name, {
    lower: true,
    strict: true,
  });

  const key = crypto.randomBytes(3).toString("hex");

  return `${base}-${key}`;
}

export function getPaginationQuery(params: PaginationParams) {
  const limit = Number(params.limit) || DEFAULT_LIMIT;
  const page = Math.max(1, Number(params.pageNumber) || 1);
  const skip = (page - 1) * limit;
  const search = params.search?.trim() || "";

  return { limit, page, skip, search };
}

export class AuthRequired extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthRequired";
  }
}

export const formatDate = (date: Date | string, locale: string) =>
  new Date(date).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
