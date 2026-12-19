"use client";
import { useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { Button } from "../ui/basics";
import { BrowserOnly } from "../ui/browser-only";

function readReceipt() {
  try {
    const value = JSON.parse(sessionStorage.getItem("seren-receipt") || "null");
    if (typeof value?.id === "string" && typeof value.demo === "boolean") {
      return {
        id: value.id as string,
        demo: value.demo as boolean,
        showConfirmation: value.showConfirmation === true,
      };
    }
  } catch {
    // An unavailable or malformed receipt falls back to the status page.
  }
  return null;
}

function Acknowledgement() {
  const receipt = readReceipt();
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const saved = readReceipt();
    const modal = dialog.current;
    if (!saved?.showConfirmation || !modal || modal.open) return;
    modal.showModal();
    sessionStorage.setItem(
      "seren-receipt",
      JSON.stringify({ id: saved.id, demo: saved.demo }),
    );
  }, []);

  return (
    <>
      <h1 ref={heading} tabIndex={-1}>
        Enquiry{" "}
        <em>{receipt ? (receipt.demo ? "saved" : "received") : "status"}</em>
      </h1>
      <div>
        {receipt ? (
          <>
            <p>
              {receipt.demo
                ? "Your demo enquiry was saved locally. It has not been sent to a travel operator."
                : "Thank you. Your enquiry has been recorded for review."}
            </p>
            <div className="sage reference">
              <small>Reference</small>
              {receipt.id}
            </div>
            <h3>What happens next?</h3>
            <p>
              {receipt.demo
                ? "This demo does not send email. A real trip would require an availability check and a separate quote."
                : "The team will check your route, dates and accommodation. Your booking is subject to availability and agreement on the final quote."}
            </p>
          </>
        ) : (
          <p>
            No receipt is available in this tab. Contact the team if you need
            help checking an enquiry.
          </p>
        )}
        <div className="actions">
          <Button href="/">Back to home</Button>
          <Button
            href={receipt ? "/travel-guide" : "/contact"}
            variant="outline"
          >
            {receipt ? "Travel guide" : "Contact us"}
          </Button>
        </div>
      </div>
      {receipt && (
        <dialog
          ref={dialog}
          className="enquirySuccess"
          aria-labelledby="enquiry-success-title"
          aria-describedby="enquiry-success-message"
          onClose={() => heading.current?.focus()}
        >
          <div className="enquirySuccessIcon" aria-hidden="true">
            <Check size={28} />
          </div>
          <h2 id="enquiry-success-title">
            {receipt.demo ? "Demo enquiry saved" : "Enquiry sent successfully"}
          </h2>
          <p id="enquiry-success-message">
            {receipt.demo
              ? "Your enquiry was saved in this demo. The travel team won’t receive it."
              : "Thanks for reaching out. Our team will be in touch soon."}
          </p>
          <div className="enquirySuccessReference">
            <small>Enquiry reference</small>
            <span>{receipt.id}</span>
          </div>
          <form method="dialog">
            <button className="btn">Done</button>
          </form>
        </dialog>
      )}
    </>
  );
}
export function Receipt() {
  return (
    <BrowserOnly>
      <Acknowledgement />
    </BrowserOnly>
  );
}
