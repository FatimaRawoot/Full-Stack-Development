const student = {
    name: "Fatima",
    profile: {
        education: {
            college: "DBATU"
        }
    }
};
console.log(student?.profile?.education?.college);
console.log(student?.email);
console.log(student?.course);
// Your task:
// 1. Print the college name safely.
// 2. Safely access the student's email.
// 3. Safely access the student's course name.

const developer = {
    name: "Nawaz",
    skills: {
        frontend: ["HTML", "CSS", "JavaScript"],
        backend: {
            language: "Node.js"
        }
    }
};
console.log(developer?.skills?.frontend?.[0]);
console.log(developer?.skills?.backend?.language);
console.log(developer?.skills?.backend?.database);
