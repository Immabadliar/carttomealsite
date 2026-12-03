import {faq} from "@/lib/faq";
import {Icon} from "./icon";

export function FaqList({featuredOnly = false}: {featuredOnly?: boolean}) {
  const questions = featuredOnly ? faq.slice(0, 3) : faq;
  return <div className="faq-list">
    {questions.map(([question, answer]) => <details key={question}>
      <summary>{question}<Icon name="add" /></summary>
      <div className="answer"><p>{answer}</p>
      </div>
    </details>)}
  </div>;
}
