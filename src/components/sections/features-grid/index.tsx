import { SectionHeader } from "@/components/section-headers";
import { LitePreview } from "@/components/lite";

export function FeaturesGrid() {
  return (
    <SectionHeader id="features">
      <SectionHeader.HeaderContent>
        <SectionHeader.Heading>Powerful features</SectionHeader.Heading>
        <SectionHeader.Text>
          Everything you need to build, launch, and scale your SaaS application with confidence.
        </SectionHeader.Text>
      </SectionHeader.HeaderContent>

      <SectionHeader.Content>
        <LitePreview imageSrc="/lite/powerfull-feature.jpg" />
      </SectionHeader.Content>
    </SectionHeader>
  );
}
