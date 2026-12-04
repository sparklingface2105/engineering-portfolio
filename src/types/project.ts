export interface Project{
    id: string;
    title: string;
    domain: string;
    description:string;
    status: "planned" | "in-progress" | "completed";
    technologies: string[];
}