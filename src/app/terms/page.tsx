import {
  TextPage,
  TextSections,
  textPageMetadata,
} from "@/components/text-page";
import { terms } from "@/content/terms";

export const metadata = textPageMetadata({ path: "/terms", ...terms });

export default function Terms() {
  return (
    <TextPage
      title={terms.title}
      lead={terms.lead}
      updated={terms.updated}
      face="content"
    >
      <TextSections sections={terms.sections} />
    </TextPage>
  );
}
