const developer = {
    name: "Nawaz",
    age: 21,
    skills: ["HTML", "CSS", "JavaScript"],
    address: {
        city: "Pune"
    },
    experience: null
}

let {name,age, skills} = developer;
console.log({name, age, skills});
let [first, second, ...otherskills] = skills;
console.log({first, second});
const updatedDeveloper = {
    ...developer,
    age : 22,
    role : "Full Stack Developer"
}

function addSkills(developerName, ...newSkills){
   return {
        developerName,
        skills: newSkills
    }
}
console.log(addSkills("Nawaz", "React", "Node.js", "MongoDB"));
console.log(addSkills("Fatima", "Python", "SQL"));

function getExperience(experience, defaultExperience = "Beginner"){
    experience = experience ?? defaultExperience;
    return experience;
}
console.log(getExperience(developer.experience));
// Beginner

console.log(getExperience("2 Years"));
// 2 Years

console.log(getExperience(null, "Fresher"));
// Fresher

console.log(developer?.address?.city);
console.log(developer?.database?.name);
console.log(developer?.skills[2]);