import { ContactPanel } from "@/components/sections/contact-panel";
import { PageIntro } from "@/components/shared/page-intro";

export default function ContactPage() {
  return (
    <div className="pb-24 pt-28">
      <PageIntro
        eyebrow="Contact"
        title="Tell us where your growth pipeline is breaking."
        description="Share your business type, website goals, support challenges, or automation plans and we’ll recommend the right starting point."
      />
      <ContactPanel />
    </div>
  );
}
