import { QuestionList } from "@/components/question-list";
import { TextPage, textPageMetadata } from "@/components/text-page";
import { support } from "@/content/support";

export const metadata = textPageMetadata({ path: "/support", ...support });

export default function Support() {
  return (
    <TextPage title={support.title} lead={support.lead} face="talking">
      <QuestionList
        questions={[...support.first, ...support.more]}
        className="mt-8"
      />
    </TextPage>
  );
}
