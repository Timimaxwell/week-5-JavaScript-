/ Part 1: Mastering JavaScript Basics
// This section demonstrates variable declarations, conditionals, and basic DOM interaction.
let userName = "Maxwell";
let age = 30;
let isEngineer = true;
if (age > 25 && isEngineer) {
  console.log("Experienced Engineer"); // Outputs a message based on logic
}
document.getElementById('submitBtn').addEventListener('click', function() {
  let feedback = document.getElementById('feedbackInput').value;
  document.getElementById('feedbackResult').textContent = feedback; // Displays user feedback
});

// Part 2:
// Functions make code reusable and organized. These examples format a phone number and toggle section visibility.
function formatPhone(phone) {
  return "+234 " + phone.replace(/\D/g, ""); // Formats phone number to Nigerian format
}
function toggleSection(id) {
  const section = document.getElementById(id);
  section.style.display = section.style.display === "none" ? "block" : "none"; // Shows or hides a section
}

// Part 3: JavaScript Loops — Embrace the Power of Repetition!
// The for loop creates a list of skills, and forEach logs references.
const skills = ["AutoCAD", "Excel", "ARCHICAD"];
let skillList = "";
for (let i = 0; i < skills.length; i++) {
  skillList += `<li>${skills[i]}</li>`; // Builds HTML list items for skills
}
// Using a while loop to create a countdown from 5 to 1
let count = 5;
while (count > 0) {
  console.log("Countdown: " + count);
  count--;
}
// This will log: Countdown: 5, Countdown: 4, ..., Countdown: 1

document.getElementById('skillsList').innerHTML = skillList; // Inserts skills into the DOM
const refs = ["Engr. Blessing", "Engr. Clement", "Engr. Grant"];
refs.forEach(ref => {
  console.log(ref); // Logs each reference to the console
});

// Part 4: Mastering the DOM with JavaScript
// This section shows how to update and manipulate webpage content using the DOM.
document.getElementById('summary').textContent = "Updated summary!"; // Changes summary text
function addSkill(skill) {
  const ul = document.getElementById('skillsList');
  const li = document.createElement('li');
  li.textContent = skill;
  ul.appendChild(li); // Adds a new skill to the list
}
document.querySelector('.sidebar').classList.toggle('highlight'); // Toggles a highlight class for sidebar
