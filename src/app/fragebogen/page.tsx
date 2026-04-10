import type { Metadata } from "next";
import FragebogenClient from "@/components/fragebogen/FragebogenClient";

export const metadata: Metadata = {
  title: "Fragebogen",
  description: "Entdecke, welchem Kirchenvater deine Überzeugungen am nächsten sind.",
};

export default function FragebogenPage() {
  return <FragebogenClient />;
}
