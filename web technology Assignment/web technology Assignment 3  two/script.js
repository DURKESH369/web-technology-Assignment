// Dynamic Welcome Message
document.getElementById("welcomeMessage").innerHTML =
  "Welcome to Durkesh A Portfolio Website";

// Array
const skills = ["HTML", "CSS", "JavaScript", "TypeScript", "IoT", "ESP32"];

// Function
function showSkills() {

  let skillData = "";

  // Control Statement + Loop
  for (let i = 0; i < skills.length; i++) {
    skillData += "<li>" + skills[i] + "</li>";
  }

  document.getElementById("skillList").innerHTML = skillData;

  // Alert Message
  alert("Skills Loaded Successfully!");
}

// Object
const student = {
  name: "Durkesh A",
  department: "MCA",
  project: "Smart Irrigation System"
};

console.log(student);

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(event) {

  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;

  // Name Validation
  if (name === "") {
    alert("Name is required");
    return;
  }

  // Email Validation
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!email.match(emailPattern)) {
    alert("Enter valid email");
    return;
  }

  // Phone Validation
  let phonePattern = /^[0-9]{10}$/;

  if (!phone.match(phonePattern)) {
    alert("Enter valid 10 digit phone number");
    return;
  }

  document.getElementById("result").innerHTML =
    "Form Submitted Successfully!";

});