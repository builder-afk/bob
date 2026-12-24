export interface Inquiry {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
  /** Which form it came from. */
  source: string;
}

export type InquiryResult = { ok: true; refNumber: string } | { ok: false; error: string };

/** Sends an enquiry to be saved. `ok` is true only when it is in the database. */
export async function submitInquiry(inquiry: Inquiry): Promise<InquiryResult> {
  try {
    const response = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(inquiry),
    });
    const result = await response.json();
    if (response.ok && result.success) return { ok: true, refNumber: result.refNumber };
    return { ok: false, error: result.error || "Something went wrong and your request wasn't sent." };
  } catch {
    return { ok: false, error: "We couldn't connect, so your request wasn't sent." };
  }
}
