// Data Types
let studentName: string = "Durkesh A";
let department: string = "MCA";
let completionPercentage: number;

// Tuple
let collegeInfo: [string, string] = [
  "K.S.Rangasamy College of Technology",
  "Tamil Nadu"
];

// Array
let skills: string[] = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "IoT"
];

// Union Type
let studentId: number | string = "MCA101";

// Object Type
type Student = {
  name: string;
  department: string;
  project: string;
  skills: string[];
};

// Student Object Creation
let student: Student = {
  name: studentName,
  department: department,
  project: "Smart Irrigation System",
  skills: skills
};

// Function to Calculate Profile Completion Percentage
function calculateProfileCompletion(
  total: number,
  completed: number
): number {

  return (completed / total) * 100;
}

// Function Call
completionPercentage = calculateProfileCompletion(5, 4);

// Display Output
console.log("----- Student Details -----");
console.log("Student Name: " + student.name);
console.log("Department: " + student.department);
console.log("Project: " + student.project);
console.log("Skills: " + student.skills.join(", "));

console.log("\n----- College Information -----");
console.log("College Name: " + collegeInfo[0]);
console.log("Location: " + collegeInfo[1]);

console.log("\nStudent ID: " + studentId);

console.log(
  "\nProfile Completion Percentage: " +
  completionPercentage +
  "%"
);