"use client";
import { Button } from "../ui/basics";
import { BrowserOnly } from "../ui/browser-only";
function Acknowledgement() {
  const receipt = JSON.parse(sessionStorage.getItem("seren-receipt") || "null");
  return (
    <>
      <h1>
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
