import { PageIntro } from "@/components/shared/page-intro";
import { PortfolioShowcase } from "@/components/sections/portfolio-showcase";

export default function PortfolioPage() {
  return (
    <div className="pb-24 pt-28">
      <PageIntro
        eyebrow="Portfolio"
        title="Selected client systems built to increase inquiries, response speed, and conversion."
        description="Each case study combines business context, operational constraints, and a measurable outcome so prospects can understand what working with FloTech actually delivers."
      />
      <PortfolioShowcase />
    </div>
  );
}
