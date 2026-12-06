import { DATA } from "@/data/resume";
import BentoPortfolio from "@/components/bento-portfolio";
import "./bento-portfolio.css";

export const metadata = { alternates: { canonical: "/" } };

export default function Page() {
  const person = {"@context":"https://schema.org","@type":"Person",name:DATA.name,url:DATA.url,jobTitle:"Software Developer",sameAs:[DATA.contact.social.GitHub.url,DATA.contact.social.LinkedIn.url]};
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person).replace(/</g,"\\u003c")}}/><BentoPortfolio/></>;
}
