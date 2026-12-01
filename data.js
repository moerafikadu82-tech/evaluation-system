// ===== Shared data and helpers (edit the lists here) =====
const COLLEGES = {
  "Engineering and Technology": ["Computer Science", "Civil Engineering", "Mechanical Engineering", "Electrical and Computer Engineering", "Informatics"],
  "Natural and Computational Sciences": ["Biology", "Chemistry", "Mathematics", "Statistics", "Physics"],
  "Health and Medical Sciences": ["Nursing", "Midwifery", "Pharmacy", "Medicine", "Public Health"],
  "Agriculture and Natural Resources": ["Plant Sciences", "Animal Sciences", "Natural Resources"],
  "Social Sciences and Education": ["Law", "Journalism", "English", "Oromo Language"],
  "Social Sciences and Humanities": ["Sociology", "Geography", "Political Science", "History"],
  "Business and Economics": ["Accounting and Finance", "Economics", "Management", "Cooperatives"]
};
const LECTURERS = {
  "Computer Science": [
    ["Mr. Adisalem G.", "Java Programming"], ["Mr. Adisalem G.", "Microprocessor and Assembly Language Programming"],
    ["Mr. Debelo N.", "Automata and Complexity Theory"], ["Mr. Debelo N.", "Data Communication and Computer Networks"],
    ["Dr. Etana F.", "Web Programming"], ["Mr. Gedefa A.", "Data Structures and Algorithms"], ["Mr. Gedefa A.", "Java Programming"],
    ["Mr. Lamesa G.", "Fundamentals of Database Systems"], ["Mrs. Meti", "Operating Systems"],
    ["Mrs. Sena M.", "Computer Organization and Architecture"], ["Mrs. Sena M.", "Microprocessor and Assembly Language Programming"],
    ["Mrs. Sena M.", "Operating Systems"], ["Mr. Tadele D.", "Advanced Database Systems"], ["Mr. Tadele D.", "Software Engineering"],
    ["Mr. Tariku B.", "Object Oriented Programming"]
  ]
};
const QUESTIONS = [
  ["1. Teaching and course delivery", ["Explains concepts clearly and in an organized way", "Shows good knowledge of the subject", "Uses examples and real-life applications", "Uses suitable teaching methods and materials (slides, handouts, practicals)", "Covers the course outline completely"]],
  ["2. Classroom management and punctuality", ["Starts and ends classes on time", "Attends classes regularly", "Keeps the class orderly and respectful", "Makes good use of class time"]],
  ["3. Student interaction and support", ["Encourages questions and participation", "Treats students respectfully and fairly", "Is available for consultation outside class", "Gives helpful guidance and feedback"]],
  ["4. Assessment and feedback", ["Assignments, tests, and exams match what was taught", "Grades fairly and without bias", "Returns marks and feedback on time", "Explains how marks were given"]]
];
const $ = id => document.getElementById(id);
const q = name => new URLSearchParams(location.search).get(name);   // reads ?name=value from the address
function requireLogin() { if (!sessionStorage.getItem("dept")) location.replace("home.html"); }
function logout() { sessionStorage.clear(); location.href = "home.html"; }
