"use client";

import { useRef } from "react";
import Image from "next/image";
import { QrCode, X } from "lucide-react";

/** The "View in AR" button and its code. */
export default function ArPreview({ name }: { name: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="mt-6 inline-flex items-center gap-2 py-2 text-[14px] font-semibold text-gray-900 hover:text-[#C2410C]"
      >
        <QrCode className="h-4 w-4 text-[#F26522]" /> View in AR
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="ar-heading"
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="m-auto w-[min(24rem,calc(100%-2rem))] rounded-2xl bg-white font-body text-gray-900 backdrop:bg-black/50"
      >
        <div className="p-6 text-center">
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialogRef.current?.close()}
            className="ml-auto flex h-11 w-11 items-center justify-center rounded-xl text-gray-600 hover:bg-gray-100 hover:text-gray-900"
          >
            <X className="h-5 w-5" />
          </button>
          <h2 id="ar-heading" className="text-balance font-heading text-[27px] italic leading-tight">
            View it in AR.
          </h2>
          <p className="mx-auto mt-3 max-w-xs text-pretty text-[15px] leading-relaxed text-gray-600">
            Scan this code with your phone to preview the {name} in your room.
          </p>
          <Image src="/qrcode.png" alt="AR QR code" width={176} height={176} className="mx-auto mt-5 h-44 w-44 object-contain" />
        </div>
      </dialog>
    </>
  );
}
