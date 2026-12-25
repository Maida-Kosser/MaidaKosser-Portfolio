export const receiptItems = [
  { name: "Notebook", price: 180 },
  { name: "Pen set", price: 120 },
  { name: "Desk organizer", price: 450 },
] as const;

export function receiptTotal(quantities: readonly number[]) {
  return receiptItems.reduce((total, item, index) => total + item.price * (quantities[index] ?? 0), 0);
}

export type UrlDemoResult = { heading: string; detail: string; observations: string[]; valid: boolean };

/** Educational, local-only URL syntax demo. It never visits or classifies a site. */
export function inspectDemoUrl(value: string): UrlDemoResult {
  let url: URL;
  try { url = new URL(value.trim()); } catch { return { heading: "Enter a complete URL", detail: "Include http:// or https:// and a host name.", observations: [], valid: false }; }
  if (url.protocol !== "https:" && url.protocol !== "http:") return { heading: "Unsupported URL format", detail: "This demo accepts HTTP and HTTPS addresses only.", observations: [], valid: false };
  const observations = [url.protocol === "https:" ? "Uses HTTPS syntax" : "Uses HTTP, without HTTPS transport protection"];
  if (url.username || url.password) observations.push("Contains embedded sign-in information");
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(url.hostname) || url.hostname.startsWith("[")) observations.push("Uses an IP address instead of a domain name");
  if (url.hostname.includes("xn--")) observations.push("Internationalized host name; verify the intended domain");
  return { heading: "Local format check complete", detail: "These are syntax observations, not a phishing verdict. The real project uses a Flask API and classifier; this preview never opens or scans the address.", observations, valid: true };
}
