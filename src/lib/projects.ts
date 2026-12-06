import { DATA } from "@/data/resume";
export const projectSlug = (title:string) => title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export const projects = DATA.projects.map(project=>({...project,slug:projectSlug(project.title),links:project.links.filter(link=>Boolean(link.href))}));
