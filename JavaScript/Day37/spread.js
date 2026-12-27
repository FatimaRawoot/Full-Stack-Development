const user = {
  name: "Aisha",
  age: 20,
  city: "Pune"
};

const updatedUser = {
    ...user,
    age : 21,
    course: "Full Stack Development"
};
console.log(updatedUser);