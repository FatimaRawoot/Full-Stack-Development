class student {
  constructor(name) {
    this.name = name;
  }
  introduce() {
    return `My name is ${this.name}.`;
  }
}
class premiumStudent extends student {
  constructor(name, membership) {
    super(name);
    this.membership = membership;
  }
  showMembership() {
    return `membership : ${this.membership}`;
  }
  get studentInfo() {
    return `My name is ${this.name}.`;
  }
  static collegeInfo() {
    return "DBATU";
  }
}
let student1 = new premiumStudent("aisha","Gold");
console.log(student1.introduce());
console.log(student1.showMembership());
console.log(student1.studentInfo);
console.log(premiumStudent.collegeInfo());
