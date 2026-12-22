export type CurrencyCode = "INR" | "USD";

export function isIndiaLocale(): boolean {
  if (typeof window === "undefined") return true;
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return true;
  const lang = (navigator.language || "").toLowerCase();
  if (lang === "en-in" || lang === "hi" || lang === "hi-in") return true;
  return false;
}

export function getCurrencyForVisitor(): CurrencyCode {
  return isIndiaLocale() ? "INR" : "USD";
}
