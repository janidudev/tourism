"use client";
import { lazy, type ComponentProps } from "react";
// Retain prerendered HTML. Only load the code for the sections on this page.
const GalleryChunk = lazy(() =>
  import("./gallery").then((m) => ({ default: m.Gallery })),
);
export function Gallery(props: ComponentProps<typeof GalleryChunk>) {
  return <GalleryChunk {...props} />;
}
const ItineraryChunk = lazy(() =>
  import("./gallery").then((m) => ({ default: m.Itinerary })),
);
const RouteMapChunk = lazy(() =>
  import("./route-map").then((m) => ({ default: m.RouteMap })),
);
export function RouteMap(props: ComponentProps<typeof RouteMapChunk>) {
  return <RouteMapChunk {...props} />;
}
export function Itinerary(props: ComponentProps<typeof ItineraryChunk>) {
  return <ItineraryChunk {...props} />;
}
const TabsChunk = lazy(() =>
  import("./gallery").then((m) => ({ default: m.Tabs })),
);
export function Tabs(props: ComponentProps<typeof TabsChunk>) {
  return <TabsChunk {...props} />;
}
const QuickEnquiryChunk = lazy(() =>
  import("./quick-enquiry").then((m) => ({ default: m.QuickEnquiry })),
);
export function QuickEnquiry(props: ComponentProps<typeof QuickEnquiryChunk>) {
  return <QuickEnquiryChunk {...props} />;
}
const BrowseChunk = lazy(() =>
  import("./listing").then((m) => ({ default: m.Browse })),
);
export function Browse(props: ComponentProps<typeof BrowseChunk>) {
  return <BrowseChunk {...props} />;
}
const CatalogueChunk = lazy(() =>
  import("./listing").then((m) => ({ default: m.Catalogue })),
);
export function Catalogue(props: ComponentProps<typeof CatalogueChunk>) {
  return <CatalogueChunk {...props} />;
}
const PlannerChunk = lazy(() =>
  import("./planner").then((m) => ({ default: m.Planner })),
);
export function Planner(props: ComponentProps<typeof PlannerChunk>) {
  return <PlannerChunk {...props} />;
}
const FormChunk = lazy(() =>
  import("../enquire/form").then((m) => ({ default: m.default })),
);
export function Form(props: ComponentProps<typeof FormChunk>) {
  return <FormChunk {...props} />;
}
const FanChunk = lazy(() => import("./home").then((m) => ({ default: m.Fan })));
export function Fan() {
  return <FanChunk />;
}
const QuickPlanChunk = lazy(() =>
  import("./home").then((m) => ({ default: m.QuickPlan })),
);
export function QuickPlan() {
  return <QuickPlanChunk />;
}
const SignatureChunk = lazy(() =>
  import("./home").then((m) => ({ default: m.Signature })),
);
export function Signature() {
  return <SignatureChunk />;
}
const ScenicChunk = lazy(() =>
  import("./home").then((m) => ({ default: m.Scenic })),
);
export function Scenic() {
  return <ScenicChunk />;
}
const ReceiptChunk = lazy(() =>
  import("../thank-you/receipt").then((m) => ({ default: m.Receipt })),
);
export function Receipt() {
  return <ReceiptChunk />;
}
