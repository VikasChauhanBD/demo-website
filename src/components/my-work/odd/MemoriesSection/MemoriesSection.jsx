import {
  Eyebrow,
  MaskLines,
  Placeholder,
  Section,
} from "../../shared/WorkSections";
import "./MemoriesSection.css";

export function MemoriesSection() {
  return (
    <Section tone="slate" testid="odd-memories">
      <Eyebrow>Experiences & memories</Eyebrow>
      <MaskLines
        className="display mt-8 text-6xl lg:text-8xl"
        lines={["Moments that", "stayed."]}
      />
      <div className="odd-memories-gallery grid grid-cols-2 gap-4 lg:grid-cols-12 lg:gap-6">
        <Placeholder
          fig="O3"
          label="Session — wide room shot"
          ratio="aspect-[16/10]"
          className="col-span-2 lg:col-span-7"
        />
        <Placeholder
          fig="O4"
          label="Students reacting — candid"
          ratio="aspect-[3/4]"
          className="lg:col-span-5 lg:mt-24"
        />
        <Placeholder
          fig="O5"
          label="Backstage"
          ratio="aspect-square"
          className="lg:col-span-4 lg:-mt-16"
        />
        <Placeholder
          fig="O6"
          label="Group photograph"
          ratio="aspect-[16/9]"
          className="col-span-2 lg:col-span-6 lg:col-start-6"
        />
      </div>
    </Section>
  );
}
