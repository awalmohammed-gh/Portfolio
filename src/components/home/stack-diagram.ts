import type { Skill, SkillGroup } from "@/types/content";

/** Where each skill sits in the architecture diagram on the homepage. */
export type StackDiagram = {
  frontend: Skill[];
  backend: Skill[];
  database: Skill[];
  /** Carries requests from the frontend to the backend (e.g. REST APIs). */
  request?: Skill;
  /** Guards what the backend sends back (e.g. authentication). */
  response?: Skill;
  /** Sits between the backend and the database (e.g. Mongoose). */
  dataLayer?: Skill;
  /** Editors and AI tools used while building. */
  workspace: Skill[];
  /** Version control and hosting, in delivery order. */
  pipeline: Skill[];
};

const matches = (pattern: RegExp) => (skill: Skill) => pattern.test(skill.name);

function take(skills: Skill[], pattern: RegExp): [Skill | undefined, Skill[]] {
  const found = skills.find(matches(pattern));
  return [found, skills.filter((skill) => skill !== found)];
}

/**
 * Sorts the admin's skill categories into the diagram by their titles and the
 * skill names. Skills in categories it doesn't recognise join the workspace,
 * so nothing added in the admin disappears from the page.
 */
export function arrangeStack(groups: SkillGroup[]): StackDiagram {
  const used = new Set<string>();
  const pick = (pattern: RegExp) => {
    const group = groups.find((g) => !used.has(g.id) && pattern.test(g.title));
    if (!group) return [];
    used.add(group.id);
    return group.skills;
  };

  const frontend = pick(/front|client/i);
  const [request, server] = take(pick(/back|server|api/i), /\bapi|graphql|trpc/i);
  const [response, backend] = take(server, /auth/i);
  const [dataLayer, database] = take(pick(/data|storage/i), /mongoose|prisma|drizzle|sequelize|typeorm|orm\b/i);
  const tools = pick(/tool|workflow|deploy|devops/i);
  const others = groups.filter((g) => !used.has(g.id)).flatMap((g) => g.skills);

  const delivery = /^(git|github|gitlab|bitbucket|github actions|docker|vercel|netlify|render|railway|heroku|aws|digitalocean)$/i;
  const pipeline = tools.filter(matches(delivery));
  const workspace = [...tools.filter((skill) => !pipeline.includes(skill)), ...others];

  return { frontend, backend, database, request, response, dataLayer, workspace, pipeline };
}

/** A plain-language account of the connections the diagram draws. */
export function describeStack(stack: StackDiagram): string {
  const list = (skills: Skill[]) => {
    const names = skills.map((skill) => skill.name);
    return names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : (names[0] ?? "");
  };
  const parts = [
    stack.frontend.length > 0 && `The frontend is built with ${list(stack.frontend)}.`,
    stack.backend.length > 0 &&
      `It talks to a ${list(stack.backend)} backend${stack.request ? ` through ${stack.request.name}` : ""}${stack.response ? `, with ${stack.response.name} protecting what comes back` : ""}.`,
    stack.database.length > 0 &&
      `The backend reads and writes ${list(stack.database)}${stack.dataLayer ? ` through ${stack.dataLayer.name}` : ""}.`,
    stack.workspace.length > 0 && `Development happens in ${list(stack.workspace)}.`,
    stack.pipeline.length > 0 && `Code moves through ${list(stack.pipeline)} to be deployed and hosted.`,
  ];
  return parts.filter(Boolean).join(" ");
}
