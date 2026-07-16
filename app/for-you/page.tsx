import type { Metadata } from "next";
import ForYouExperience from "@/components/ForYouExperience";

export const metadata: Metadata = {
  title: "For You",
  description: "A little something.",
  // Keep this private — not indexed by search engines.
  robots: { index: false, follow: false },
};

export default function ForYouPage() {
  return (
    <main>
      <ForYouExperience />
    </main>
  );
}
