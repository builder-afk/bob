import { MessageCircle } from "lucide-react";
import { WHATSAPP } from "@/lib/constants";

/** Shown when an enquiry was not saved, with a WhatsApp link that already holds what the visitor wrote. */
export default function InquiryError({ error, details }: { error: string; details: string }) {
  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-left text-[13px] font-medium leading-relaxed text-red-700">
      <p>{error} Try again, or send the same details on WhatsApp.</p>
      <a
        href={WHATSAPP.getUrl(details)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-2 font-semibold underline underline-offset-2"
      >
        <MessageCircle className="h-4 w-4" /> Send on WhatsApp
      </a>
    </div>
  );
}
