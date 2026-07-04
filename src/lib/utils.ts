import { clsx, type ClassValue } from "clsx";
import dayjs from "dayjs";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getURL = () => {
  let url =
    process?.env?.NEXT_PUBLIC_SITE_URL ??
    process?.env?.NEXT_PUBLIC_VERCEL_URL ??
    "http://localhost:3000";

  url = url.includes("http") ? url : `https://${url}`;
  url = url.charAt(url.length - 1) === "/" ? url : `${url}/`;
  return url;
};

type TranslationMap = Record<string, Record<string, string>>;

export function t(
  record: Record<string, unknown>,
  field: string,
  locale: string,
): string {
  const raw = record.translations;
  let map: TranslationMap | null = null;
  if (typeof raw === "string") {
    try {
      map = JSON.parse(raw);
    } catch (e) {
      map = null;
    }
  } else if (raw && typeof raw === "object") {
    map = raw as TranslationMap;
  }
  return map?.[locale]?.[field] ?? (record[field] as string) ?? "";
}

export const keytoUrl = (key?: string): string => {
  if (!key) return "/placeholder-image.jpg";
  const projectRef = process.env.NEXT_PUBLIC_SUPABASE_PROJECT_REF!;
  return `https://${projectRef}.supabase.co/storage/v1/object/public/medias/${key}`;
};

const LOCALE_FORMAT_MAP: Record<string, { locale: string; currency: string }> =
  {
    en: { locale: "en-US", currency: "USD" },
    ar: { locale: "ar-AE", currency: "AED" },
  };

export function formatPrice(price: number | string, lang = "en") {
  const { locale, currency } =
    LOCALE_FORMAT_MAP[lang] ?? LOCALE_FORMAT_MAP["en"];
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(Number(price));
}

export function formatDate(date: Date) {
  return dayjs(date).format("MMMM D, YYYY");
}

export function formatBytes(
  bytes: number,
  decimals = 0,
  sizeType: "accurate" | "normal" = "normal",
) {
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const accurateSizes = ["Bytes", "KiB", "MiB", "GiB", "TiB"];
  if (bytes === 0) return "0 Byte";
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(decimals)} ${
    sizeType === "accurate" ? accurateSizes[i] ?? "Bytest" : sizes[i] ?? "Bytes"
  }`;
}

export function slugify(str: string) {
  return str
    .toLowerCase()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-");
}

export function unslugify(str: string) {
  return str.replace(/-/g, " ");
}

export function toTitleCase(str: string) {
  return str.replace(
    /\w\S*/g,
    (txt) => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase(),
  );
}

export function toSentenceCase(str: string) {
  return str
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase());
}

export function isArrayOfFile(files: unknown): files is File[] {
  const isArray = Array.isArray(files);
  if (!isArray) return false;
  return files.every((file) => file instanceof File);
}

export function getNameInitials(fullName: string): string {
  const nameParts = fullName.split(" ");
  let initials = "";

  for (const part of nameParts) {
    if (part.length > 0) {
      initials += part[0].toUpperCase();
    }
  }

  return initials;
}
