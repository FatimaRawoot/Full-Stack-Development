const developer = {
  name: "Aisha",
  skills: ["HTML", "CSS", "JavaScript", "React"],
  experience: "Beginner"
};

const {name : developerName, experience} = developer;
const [firstSkill, ...otherSkills] = developer.skills;
console.log(developerName);
console.log(experience);
console.log(firstSkill);
console.log(otherSkills);