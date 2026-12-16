
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const myProfile: CohortMember = {
  name: "Maryan Mohamed Yussuf",
  location: "Dagahaley, Kenya",
  goals: ["Learn TypeScript", "Become a Software Engineer"],
  githubUrl: "https://github.com/YOUR-USERNAME"
};

function introduce(member: CohortMember): string {
  return `My name is ${member.name}, I am from ${member.location}, and my goals are ${member.goals.join(", ")}.`;
}

console.log(introduce(myProfile));