import { SectionHeader } from "@/components/section-headers";
import { LitePreview } from "@/components/lite";

export function ValueProposition() {
  return (
    <SectionHeader>
      <SectionHeader.HeaderContent>
        <SectionHeader.Heading>The best way to build your SaaS</SectionHeader.Heading>
        <SectionHeader.Text>
          We've built a suite of products for some of the world's largest companies.
        </SectionHeader.Text>
      </SectionHeader.HeaderContent>

      <SectionHeader.Content>
        <LitePreview imageSrc="/lite/value-proposition.jpg" />
      </SectionHeader.Content>
    </SectionHeader>
  );
}
