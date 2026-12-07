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
// LECTURERS[department] = list of [lecturer, course, year of study (1-7), semester ("I" or "II")]
// The year and semester decide which students see the course. (Sample values: the admin or the department head edits them.)
const LECTURERS = {
  "Computer Science": [
    ["Mr. Adisalem G.", "Java Programming", "2", "II"], ["Mr. Adisalem G.", "Microprocessor and Assembly Language Programming", "3", "I"],
    ["Mr. Debelo N.", "Automata and Complexity Theory", "3", "II"], ["Mr. Debelo N.", "Data Communication and Computer Networks", "3", "I"],
    ["Dr. Etana F.", "Web Programming", "3", "II"], ["Mr. Gedefa A.", "Data Structures and Algorithms", "2", "I"], ["Mr. Gedefa A.", "Java Programming", "2", "II"],
    ["Mr. Lamesa G.", "Fundamentals of Database Systems", "2", "II"], ["Mrs. Meti", "Operating Systems", "3", "II"],
    ["Mrs. Sena M.", "Computer Organization and Architecture", "2", "II"], ["Mrs. Sena M.", "Microprocessor and Assembly Language Programming", "3", "I"],
    ["Mrs. Sena M.", "Operating Systems", "3", "II"], ["Mr. Tadele D.", "Advanced Database Systems", "4", "I"], ["Mr. Tadele D.", "Software Engineering", "4", "II"],
    ["Mr. Tariku B.", "Object Oriented Programming", "2", "I"]
  ]
};
const QUESTIONS = [
  ["Teaching and course delivery", ["Explains concepts clearly and in an organized way", "Shows good knowledge of the subject", "Uses examples and real-life applications", "Uses suitable teaching methods and materials (slides, handouts, practicals)", "Covers the course outline completely"]],
  ["Classroom management and punctuality", ["Starts and ends classes on time", "Attends classes regularly", "Keeps the class orderly and respectful", "Makes good use of class time"]],
  ["Student interaction and support", ["Encourages questions and participation", "Treats students respectfully and fairly", "Is available for consultation outside class", "Gives helpful guidance and feedback"]],
  ["Assessment and feedback", ["Assignments, tests, and exams match what was taught", "Grades fairly and without bias", "Returns marks and feedback on time", "Explains how marks were given"]],
  ["Professionalism and ethics", ["Follows university rules and the course outline", "Behaves professionally and respectfully", "Keeps student information confidential", "Acts as a good role model"]],
  ["Research and development", ["Takes part in research, publications, or community service", "Attends trainings and updates course content", "Supervises projects or theses effectively"]],
  ["Administrative work and teamwork", ["Submits grades, reports, and documents on time", "Cooperates with colleagues and the department", "Takes part in committees and department activities"]]
];
// Which categories (by number) each type of evaluator answers
const ROLE_CATEGORIES = { student: [1, 2, 3, 4, 5], peer: [1, 4, 5, 6, 7], head: [1, 2, 4, 5, 6, 7], self: [1, 2, 3, 4, 5, 6, 7], dean: [5, 6, 7] };   // dean = a dean evaluating a department head
const EVAL_TYPES = { student: "Student evaluation", peer: "Peer evaluation (by a colleague)", head: "Department head evaluation", self: "Self-evaluation", dean: "Dean evaluation of a department head" };
const $ = id => document.getElementById(id);
const q = name => new URLSearchParams(location.search).get(name);   // reads ?name=value from the address
function requireLogin() { if (!sessionStorage.getItem("dept")) location.replace("home.html"); }
function logout() { sessionStorage.clear(); location.href = "home.html"; }

// ===== SAMPLE results for the prototype (invented numbers, replaced by the database later) =====
// RESULTS[department] = list of [lecturer, course, number of evaluations, [teaching, classroom, interaction, assessment]]
const MIN_EVALS = 5;   // results are hidden until at least this many students have evaluated
const RESULTS = { "Computer Science": [
  ["Mr. Adisalem G.", "Java Programming", 31, [4.2, 4.0, 4.3, 3.9]],
  ["Mr. Adisalem G.", "Microprocessor and Assembly Language Programming", 28, [3.8, 3.7, 4.0, 3.6]],
  ["Mr. Debelo N.", "Automata and Complexity Theory", 35, [3.9, 3.8, 3.7, 3.5]],
  ["Mr. Debelo N.", "Data Communication and Computer Networks", 33, [4.1, 4.2, 4.0, 3.9]],
  ["Dr. Etana F.", "Web Programming", 42, [4.6, 4.4, 4.5, 4.2]],
  ["Mr. Gedefa A.", "Data Structures and Algorithms", 30, [4.0, 3.9, 4.2, 3.8]],
  ["Mr. Gedefa A.", "Java Programming", 29, [4.3, 4.1, 4.4, 4.0]],
  ["Mr. Lamesa G.", "Fundamentals of Database Systems", 36, [4.4, 4.0, 4.1, 4.3]],
  ["Mrs. Meti", "Operating Systems", 3, [4.0, 4.0, 4.0, 4.0]],
  ["Mrs. Sena M.", "Computer Organization and Architecture", 34, [3.7, 3.9, 3.6, 3.5]],
  ["Mrs. Sena M.", "Microprocessor and Assembly Language Programming", 27, [4.0, 4.1, 4.2, 3.9]],
  ["Mrs. Sena M.", "Operating Systems", 32, [4.2, 4.3, 4.1, 4.0]],
  ["Mr. Tadele D.", "Advanced Database Systems", 37, [4.1, 3.9, 4.0, 3.8]],
  ["Mr. Tadele D.", "Software Engineering", 38, [4.5, 4.3, 4.4, 4.1]],
  ["Mr. Tariku B.", "Object Oriented Programming", 40, [4.7, 4.5, 4.6, 4.4]]
] };   // add other departments here, same format
// SAMPLE results of other departments, so the quality office dashboard has something to compare (invented, remove when real data exists)
Object.assign(RESULTS, {
  "Informatics": [["Mr. Bekele T.", "Information Systems", 34, [4.0, 3.8, 3.9, 3.7]], ["Mrs. Hana L.", "Systems Analysis and Design", 29, [4.3, 4.1, 4.2, 4.0]], ["Mr. Kebede W.", "Business Intelligence", 31, [3.6, 3.5, 3.7, 3.4]]],
  "Civil Engineering": [["Dr. Abera M.", "Structural Analysis", 38, [3.4, 3.3, 3.5, 3.2]], ["Mr. Dawit S.", "Surveying", 36, [3.8, 3.6, 3.9, 3.5]], ["Mr. Fikadu G.", "Hydraulics", 30, [3.5, 3.4, 3.6, 3.3]]],
  "Mechanical Engineering": [["Mr. Girma A.", "Thermodynamics", 33, [3.9, 3.7, 3.8, 3.6]], ["Mrs. Tigist B.", "Machine Design", 28, [4.1, 4.0, 4.0, 3.8]]],
  "Electrical and Computer Engineering": [["Dr. Ayele K.", "Circuit Analysis", 41, [4.2, 4.1, 4.3, 4.0]], ["Mr. Nebiyu D.", "Digital Electronics", 35, [4.0, 3.9, 4.1, 3.8]], ["Mrs. Rahel Y.", "Control Systems", 27, [4.4, 4.2, 4.3, 4.1]]],
  "Biology": [["Dr. Birhanu E.", "Genetics", 37, [4.5, 4.3, 4.4, 4.2]], ["Mrs. Selam T.", "Microbiology", 32, [4.3, 4.2, 4.2, 4.0]], ["Mr. Chala O.", "Ecology", 30, [4.1, 4.0, 4.1, 3.9]]],
  "Mathematics": [["Mr. Gemechu B.", "Linear Algebra", 39, [3.7, 3.6, 3.8, 3.5]], ["Dr. Zelalem H.", "Real Analysis", 33, [3.5, 3.3, 3.6, 3.4]], ["Mrs. Almaz F.", "Calculus II", 44, [3.9, 3.8, 4.0, 3.7]]],
  "Nursing": [["Mrs. Mulu A.", "Fundamentals of Nursing", 40, [4.6, 4.5, 4.6, 4.4]], ["Mr. Habtamu R.", "Medical-Surgical Nursing", 36, [4.4, 4.3, 4.5, 4.2]], ["Mrs. Tsehay N.", "Community Health Nursing", 31, [4.5, 4.4, 4.4, 4.3]]],
  "Law": [["Mr. Lemma D.", "Constitutional Law", 42, [4.0, 3.9, 4.1, 3.8]], ["Mrs. Berhane S.", "Criminal Law", 35, [3.8, 3.7, 3.9, 3.6]], ["Dr. Tesfaye G.", "Contract Law", 28, [4.2, 4.0, 4.2, 4.0]]],
  "Economics": [["Dr. Mekonnen A.", "Microeconomics", 45, [3.6, 3.5, 3.7, 3.4]], ["Mr. Solomon K.", "Econometrics", 30, [3.3, 3.2, 3.4, 3.1]], ["Mrs. Yeshi W.", "Development Economics", 32, [3.8, 3.7, 3.9, 3.6]]],
  "Management": [["Mr. Alemu T.", "Organizational Behavior", 38, [4.0, 3.9, 4.0, 3.8]], ["Mrs. Bethlehem F.", "Marketing Management", 34, [4.2, 4.1, 4.1, 4.0]]],
  "Plant Sciences": [["Mr. Ketema L.", "Crop Production", 31, [3.9, 3.8, 4.0, 3.7]], ["Mrs. Aster M.", "Plant Pathology", 4, [4.0, 4.0, 4.0, 4.0]]]
});

// ===== Final score: weighted percent =====
// Each type of evaluator gives a score out of 5. It is turned into a percent (score / 5 x 100),
// and the four percents are combined with these weights. The weights must add up to 100.
const WEIGHTS = { student: 40, head: 35, peer: 15, self: 10 };
const pct = s => s / 5 * 100;
// scores = { student, head, peer, self } out of 5. A type with no evaluations is left out and the other weights are scaled up.
function finalPct(scores) {
  let sum = 0, w = 0;
  for (const t in WEIGHTS) if (scores[t] != null) { sum += pct(scores[t]) * WEIGHTS[t]; w += WEIGHTS[t]; }
  return w ? sum / w : null;
}
// Rating label from a percent (check these cut-offs with your department)
const ratingPct = p => p >= 90 ? ["Excellent", "ex"] : p >= 70 ? ["Very good", "vg"] : p >= 50 ? ["Satisfactory", "sa"] : p >= 30 ? ["Fair", "fa"] : ["Unsatisfactory", "un"];
const weightsText = () => "Student " + WEIGHTS.student + "% + Head " + WEIGHTS.head + "% + Peer " + WEIGHTS.peer + "% + Self " + WEIGHTS.self + "%";
// SAMPLE scores of each evaluator type for one lecturer's course (out of 5). The back end will store the real ones.
function typeScores(dept, lecturer, course) {
  const list = RESULTS[dept] || [], i = list.findIndex(r => r[0] === lecturer && r[1] === course);
  if (i < 0) return null;
  const a = list[i][3].reduce((x, y) => x + y, 0) / list[i][3].length, c = x => Math.min(5, Math.max(1, x));
  return { student: a, head: c(a + ((i % 4) - 1.5) * .15), peer: c(a + ((i % 3) - 1) * .2), self: c(a + .2 + (i % 3) * .2) };
}

// Evaluation period (the admin page opens or closes it)
const periodCfg = () => { try { return JSON.parse(localStorage.getItem("periodCfg")) || {}; } catch (e) { return {}; } };
// With a schedule (start and end date) the period opens and closes by itself; otherwise the manual setting is used
const periodOpen = () => {
  const c = periodCfg();
  if (c.start && c.end) { const n = Date.now(); return n >= new Date(c.start) && n <= new Date(c.end + "T23:59:59"); }
  try { return localStorage.getItem("period") !== "closed"; } catch (e) { return true; }
};
// Opening or closing the period records the date, so reports can show the time it covers
const setPeriod = open => { try { localStorage.setItem("period", open ? "open" : "closed"); localStorage.setItem(open ? "periodFrom" : "periodTo", new Date().toISOString()); if (open) localStorage.removeItem("periodTo"); } catch (e) {} };
const periodText = () => {
  const f = d => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const c = periodCfg();
  if (c.start && c.end) return (c.label ? c.label + ": " : "") + f(c.start) + " to " + f(c.end);
  try {
    const a = localStorage.getItem("periodFrom"), b = localStorage.getItem("periodTo");
    if (a && b && !periodOpen()) return f(a) + " to " + f(b);
    if (a) return "opened on " + f(a) + " (still open)";
  } catch (e) {}
  return periodOpen() ? "open (start date not recorded)" : "closed";
};

// ===== Changes saved by the admin page are applied here, so every page uses them =====
(function () {
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const as = get("assign"), qs = get("questions"), cl = get("colleges"), rc = get("rolecats"), wt = get("weights");
  if (as) {
    const dflt = {}; for (const k in LECTURERS) dflt[k] = LECTURERS[k].map(r => r.slice());
    for (const k in LECTURERS) delete LECTURERS[k];
    Object.assign(LECTURERS, as);
    for (const k in LECTURERS) LECTURERS[k].forEach(r => {   // lists saved before year and semester existed
      if (!r[2] || !r[3]) { const m = (dflt[k] || []).find(x => x[0] === r[0] && x[1] === r[1]); if (m) { r[2] = m[2]; r[3] = m[3]; } }
    });
  }
  if (qs) QUESTIONS.splice(0, QUESTIONS.length, ...qs);
  if (cl) { for (const k in COLLEGES) delete COLLEGES[k]; Object.assign(COLLEGES, cl); }
  if (rc) Object.assign(ROLE_CATEGORIES, rc);
  if (wt) Object.assign(WEIGHTS, wt);   // weights saved by the admin page, if any
})();

// ===== Accounts and login (prototype: kept in this browser; the real system checks on the server) =====
// First-time accounts. Each has a temporary password the person must change at the first login.
const DEFAULT_USERS = [
  { id: "UGR/0001/16", name: "Sample student", role: "student", dept: "Computer Science", year: "3", sem: "I", on: true, tmp: "temp1234" },
  { id: "STF/0101", name: "Dr. Etana F.", role: "lecturer", dept: "Computer Science", on: true, tmp: "temp1234" },
  { id: "STF/0102", name: "Mr. Tadele D.", role: "head", dept: "Computer Science", on: true, tmp: "temp1234" },
  { id: "STF/0201", name: "Sample quality officer", role: "quality", dept: "-", on: true, tmp: "temp1234" },
  { id: "STF/0301", name: "Sample dean", role: "dean", dept: "Engineering and Technology", on: true, tmp: "temp1234" },
  { id: "ADM/0001", name: "System administrator", role: "admin", dept: "-", on: true, tmp: "temp1234" }
];
function getUsers() {
  let u = null;
  try { u = JSON.parse(localStorage.getItem("users")); } catch (e) {}
  if (!Array.isArray(u) || !u.length) return DEFAULT_USERS.map(x => ({ ...x }));
  u.forEach(x => { if (!x.tmp && !x.pw) { const d = DEFAULT_USERS.find(y => y.id === x.id); if (d) x.tmp = d.tmp; } });   // older saved sample accounts had no password
  return u;
}
const saveUsers = u => { try { localStorage.setItem("users", JSON.stringify(u)); } catch (e) {} };
async function hashPw(id, pw) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(id + ":" + pw));
  return Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, "0")).join("");
}
// Checks an ID and password against the accounts the administrator created.
// Returns { error } or { user, mustChange }. Five wrong tries lock that ID for 5 minutes.
async function checkLogin(id, pw) {
  id = id.trim();
  let lock = {}; try { lock = JSON.parse(localStorage.getItem("lock")) || {}; } catch (e) {}
  const L = lock[id] || { n: 0, until: 0 };
  if (L.until > Date.now()) return { error: "Too many wrong attempts. Try again in " + Math.ceil((L.until - Date.now()) / 60000) + " minute(s)." };
  const u = getUsers().find(x => x.id === id);
  const ok = !!u && (u.tmp ? u.tmp === pw : !!u.pw && (await hashPw(u.id, pw)) === u.pw);
  if (!ok) {
    L.n++; if (L.n >= 5) { L.n = 0; L.until = Date.now() + 5 * 60000; }
    lock[id] = L; try { localStorage.setItem("lock", JSON.stringify(lock)); } catch (e) {}
    return { error: "The ID or password is not correct." };
  }
  delete lock[id]; try { localStorage.setItem("lock", JSON.stringify(lock)); } catch (e) {}
  if (!u.on) return { error: "This account is disabled. Please contact the administrator." };
  return { user: u, mustChange: !!u.tmp };
}

// ===== Evaluation progress, period notice and automatic form fields =====
// "Done" marks are kept apart from the answers: they only say WHICH evaluation a person finished, never what they answered.
// (Prototype: stored in this browser. The real system keeps this table on the server.)
const escHtml = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Marks belong to one evaluation period, so a new period starts fresh
const periodId = () => {
  const c = periodCfg();
  if (c.start && c.end) return c.start + "_" + c.end;
  try { return localStorage.getItem("periodFrom") || "first"; } catch (e) { return "first"; }
};
const evalKey = (type, teacher, course) => periodId() + "#" + type + "|" + teacher + "|" + course;
const readDone = () => { try { return JSON.parse(localStorage.getItem("evalDone")) || {}; } catch (e) { return {}; } };
const hasDone = (uid, type, teacher, course) => (readDone()[uid] || []).includes(evalKey(type, teacher, course));
function markDone(uid, type, teacher, course) {
  const d = readDone(), l = d[uid] || [], k = evalKey(type, teacher, course);
  if (!l.includes(k)) l.push(k);
  d[uid] = l;
  try { localStorage.setItem("evalDone", JSON.stringify(d)); } catch (e) {}
}
// One plain sentence about the period, for the top of the lecturers page and the form
function periodNote() {
  const c = periodCfg(), f = d => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  if (c.start && c.end) {
    const n = Date.now();
    if (n < new Date(c.start)) return "The evaluation period has not started yet. It opens on " + f(c.start) + " and closes on " + f(c.end) + ".";
    if (n > new Date(c.end + "T23:59:59")) return "The evaluation period closed on " + f(c.end) + ". You can no longer submit evaluations.";
    return "The evaluation period is open from " + f(c.start) + " to " + f(c.end) + ".";
  }
  return periodOpen() ? "The evaluation period is open." : "The evaluation period is closed. You can no longer submit evaluations.";
}
// ===== Year and semester =====
const SEMS = ["I", "II"];
const yearNum = y => { const m = String(y == null ? "" : y).match(/[1-7]/); return m ? m[0] : ""; };   // "Year 3", 3 and "3" all give "3"
const ysLabel = (y, s) => yearNum(y) && SEMS.includes(s) ? "Year " + yearNum(y) + ", Semester " + s : "Year and semester not set";
// Year and semester of a course, looked up in the department's course list
const courseYS = (dept, teacher, course) => { const r = (LECTURERS[dept] || []).find(x => x[0] === teacher && x[1] === course); return { year: r ? yearNum(r[2]) : "", sem: r && SEMS.includes(r[3]) ? r[3] : "" }; };
// Year and semester of a student, from the account the administrator created (or the imported student list)
function studentYS(uid) {
  let r = getUsers().find(x => x.id === uid);
  if (!r || !yearNum(r.year) || !SEMS.includes(r.sem)) {
    try { const s = (JSON.parse(localStorage.getItem("students")) || []).find(x => x.id === uid); if (s) r = s; } catch (e) {}
  }
  return { year: r ? yearNum(r.year) : "", sem: r && SEMS.includes(r.sem) ? r.sem : "" };
}
// The courses a student of this department, year and semester may evaluate
const coursesForStudent = (dept, ys) => ys.year && ys.sem ? (LECTURERS[dept] || []).filter(r => yearNum(r[2]) === ys.year && r[3] === ys.sem) : [];

// ===== Quality office and dean =====
// A dean account belongs to one college (stored in the account's dept field). The quality office sees every college.
const FOLLOWUP_BELOW = 76;   // final scores below this percent need a follow-up plan from the head
const releasedMap = () => { try { return JSON.parse(localStorage.getItem("released")) || {}; } catch (e) { return {}; } };
// After the period closes, heads and lecturers see results only once the quality office has released them
const resultsReleased = () => !!releasedMap()[periodId()];
function setReleased(on) { const m = releasedMap(); if (on) m[periodId()] = new Date().toISOString(); else delete m[periodId()]; try { localStorage.setItem("released", JSON.stringify(m)); } catch (e) {} }
function deptFinal(d) { let n = 0, s = 0; (RESULTS[d] || []).forEach(r => { if (r[2] >= MIN_EVALS) { s += finalPct(typeScores(d, r[0], r[1])) * r[2]; n += r[2]; } }); return n ? s / n : null; }
// Releasing saves each department's final score, so the next period can be compared with this one
function saveSnapshot() {
  let h = []; try { h = JSON.parse(localStorage.getItem("history")) || []; } catch (e) {}
  const scores = {}; Object.values(COLLEGES).flat().forEach(d => { const f = deptFinal(d); if (f != null) scores[d] = f; });
  h = h.filter(x => x.id !== periodId()); h.push({ id: periodId(), label: periodCfg().label || periodText(), scores });
  try { localStorage.setItem("history", JSON.stringify(h)); } catch (e) {}
}
const prevSnapshot = () => { let h = []; try { h = JSON.parse(localStorage.getItem("history")) || []; } catch (e) {} return h.filter(x => x.id !== periodId()).pop() || null; };
// Number of students who could evaluate a course: the imported students of its year and semester, or a sample number
function enrolledFor(dept, lecturer, course) {
  const list = RESULTS[dept] || [], i = list.findIndex(r => r[0] === lecturer && r[1] === course), n = i < 0 ? 0 : list[i][2];
  let st = []; try { st = (JSON.parse(localStorage.getItem("students")) || []).filter(s => s.dept === dept); } catch (e) {}
  const cy = courseYS(dept, lecturer, course);
  const k = cy.year && cy.sem ? st.filter(s => yearNum(s.year) === cy.year && s.sem === cy.sem).length : 0;
  return k ? Math.max(k, n) : n + 8 + (Math.max(i, 0) * 5) % 14;
}
function auditLog(text) {
  let a = []; try { a = JSON.parse(localStorage.getItem("audit")) || []; } catch (e) {}
  a.unshift({ t: new Date().toLocaleString("en-GB"), a: text });
  try { localStorage.setItem("audit", JSON.stringify(a.slice(0, 200))); } catch (e) {}
}

// Add many lecturer and course lines at once (used by the admin page and the head's course tab).
// Each row: [lecturer, course, year, semester, department]. Year, semester and department may come from the defaults.
function addCourseRows(rows, defDept, defYear, defSem) {
  const all = Object.values(COLLEGES).flat(), touched = new Set();
  const normSem = s => { const t = String(s || "").toUpperCase().replace(/SEMESTER|SEM|\./g, "").trim(); return t === "1" || t === "I" ? "I" : t === "2" || t === "II" ? "II" : ""; };
  let added = 0, dup = 0, bad = 0;
  rows.forEach(r => {
    const l = String(r[0] || "").trim(), c = String(r[1] || "").trim();
    const y = yearNum(r[2]) || yearNum(defYear), s = normSem(r[3]) || normSem(defSem);
    const d = all.find(x => x.toLowerCase() === String(r[4] || defDept || "").trim().toLowerCase());
    if (!l || !c || !y || !s || !d) { bad++; return; }
    const list = (LECTURERS[d] = LECTURERS[d] || []);
    if (list.some(x => x[0] === l && x[1] === c && yearNum(x[2]) === y && x[3] === s)) { dup++; return; }
    list.push([l, c, y, s]); touched.add(d); added++;
  });
  touched.forEach(d => LECTURERS[d].sort((x, y) => x[0].localeCompare(y[0])));
  return { added, dup, bad };
}
const parseCourseLines = text => String(text).split(/\r?\n/).map(l => l.split(/[,\t;]/).map(x => x.trim().replace(/^"|"$/g, ""))).filter(r => r[0] && !/^lecturer/i.test(r[0]));
const importMsg = r => r.added + " course(s) added" + (r.dup ? ", " + r.dup + " already in the list" : "") + (r.bad ? ", " + r.bad + " line(s) skipped (missing lecturer, course, year, semester or a department that does not exist)" : "") + ".";
