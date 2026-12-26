class student {
  constructor(name) {
    this.name = name;
  }
  introduce() {
    return `My name is ${this.name}.`;
  }
  get studentInfo() {
    return `My name is ${this.name}.`;
  }
  static collegeInfo() {
    return "DBATU";
  }
  set studentInfo(newName){
    if(newName.length<2){
      console.log("Invalid");
    }
    else{
      this.name = newName;
    }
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
  
}
let student1 = new premiumStudent("aisha","Gold");
console.log(student1.introduce());
console.log(student1.showMembership());
console.log(student1.studentInfo);
console.log(premiumStudent.collegeInfo());
let student2 = new student("Nawaz");
student2.studentInfo = "K";
console.log(student2.studentInfo);
student2.studentInfo = "Fatima";
console.log(student2.studentInfo);
