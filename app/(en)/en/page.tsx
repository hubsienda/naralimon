import HomePage from "@/components/HomePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  title: "Naralimon | Something extraordinary is taking shape",
  description: "A new chapter for Naralimon is in the making. Original ideas, exciting creations and projects still to be revealed. Coming soon.",
  path: "/en",
  alternatePath: "/",
});

export default function Page() {
  return <HomePage locale="en" />;
}
