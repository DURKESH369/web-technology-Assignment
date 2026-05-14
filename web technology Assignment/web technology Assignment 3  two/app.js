// Compiled JavaScript from TypeScript

var studentName = "Durkesh A";
var department = "MCA";
var completionPercentage;

var collegeInfo = [
  "K.S.Rangasamy College of Technology",
  "Tamil Nadu"
];

var skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "IoT"
];

var studentId = "MCA101";

var student = {
  name: "Durkesh A",
  department: "MCA",
  project: "Smart Irrigation System",
  skills: skills
};

function calculateProfileCompletion(total, completed) {
  return (completed / total) * 100;
}

completionPercentage = calculateProfileCompletion(5, 4);

console.log("Student Details");
console.log(student);

console.log("College Info");
console.log(collegeInfo);

console.log("Profile Completion: " + completionPercentage + "%");