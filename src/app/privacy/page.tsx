import {
  TextPage,
  TextSections,
  textPageMetadata,
} from "@/components/text-page";
import { privacy } from "@/content/privacy";

export const metadata = textPageMetadata({ path: "/privacy", ...privacy });

export default function Privacy() {
  return (
    <TextPage
      title={privacy.title}
      lead={privacy.lead}
      updated={privacy.updated}
      face="watching"
    >
      <TextSections sections={privacy.sections} />
    </TextPage>
  );
}
