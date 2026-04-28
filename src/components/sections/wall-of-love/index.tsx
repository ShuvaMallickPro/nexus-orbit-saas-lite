import { SectionHeader } from "@/components/section-headers";
import { LitePreview } from "@/components/lite";

export function WallOfLove() {
  return (
    <SectionHeader id="wall-of-love">
      <SectionHeader.HeaderContent>
        <SectionHeader.Heading>What our customers are saying</SectionHeader.Heading>
        <SectionHeader.Text>
          We're proud to have a community of happy customers who love using our product.
        </SectionHeader.Text>
      </SectionHeader.HeaderContent>

      <SectionHeader.Content>
        <LitePreview imageSrc="/lite/wall-of-love.jpg" />
      </SectionHeader.Content>
    </SectionHeader>
  );
}
