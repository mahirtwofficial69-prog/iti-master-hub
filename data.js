// ===============================
// ITI MASTER HUB - SCRIPT ENGINE
// ===============================

const DATA = {

trades: [
{ name:"COPA", icon:"💻", desc:"Computer Operator & Programming Assistant", page:"copa.html" },
{ name:"Electrician", icon:"⚡", desc:"Electrical systems & wiring", page:"electrician.html" },
{ name:"Fitter", icon:"🔧", desc:"Machine fitting & tools", page:"fitter.html" },
{ name:"Welder", icon:"🔥", desc:"Welding & fabrication", page:"welder.html" },
{ name:"Wireman", icon:"🧵", desc:"Electrical wiring expert", page:"wireman.html" },
{ name:"Diesel Mechanic", icon:"🚜", desc:"Engine repair & maintenance", page:"diesel.html" }
],

jobs: [
{ company:"Tata Motors", salary:"25k - 40k", location:"India" },
{ company:"L&T", salary:"30k - 50k", location:"India" },
{ company:"Reliance", salary:"20k - 35k", location:"India" },
{ company:"Maruti Suzuki", salary:"25k - 45k", location:"India" },
{ company:"Infosys", salary:"35k - 60k", location:"India" },
{ company:"TCS", salary:"30k - 55k", location:"India" }
],

mcq: [
{
q:"HTML full form?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Home Tool Markup Language",
"None"
],
answer:0
},
{
q:"CSS used for?",
options:["Styling","Database","Hardware","Networking"],
answer:0
},
{
q:"CPU full form?",
options:["Central Processing Unit","Computer Personal Unit","Central Power Unit","None"],
answer:0
}
],

ai: {
html:"HTML is used to create structure of web pages.",
css:"CSS is used to style and design web pages.",
js:"JavaScript makes websites interactive."
}

};

// ===============================
// 1. LOAD TRADES (DYNAMIC)
// ===============================
function loadTrades() {
let container = document.querySelector(".container");
if (!container || !document.title.includes("Trades")) return;

container.innerHTML = "";

DATA.trades.forEach(t => {
container.innerHTML += `
<div class="card" onclick="location.href='${t.page}'">
<div class="icon">${t.icon}</div>
<h3>${t.name}</h3>
<p>${t.desc}</p>
<button class="btn">Open ${t.name}</button>
</div>
`;
});
}

// ===============================
// 2. JOBS RENDER
// ===============================
function loadJobs() {
let container = document.querySelector(".container");
if (!container || !document.title.includes("Jobs")) return;

container.innerHTML = "";

DATA.jobs.forEach(j => {
container.innerHTML += `
<div class="card">
<h3>🏢 ${j.company}</h3>
<p>💰 Salary: ${j.salary}</p>
<p>📍 ${j.location}</p>
<button class="btn">Apply Now</button>
</div>
`;
});
}

// ===============================
// 3. MCQ SYSTEM (BASIC TEST)
// ===============================
let mcqIndex = 0;
let score = 0;

function startMock() {
mcqIndex = 0;
score = 0;
showQuestion();
}

function showQuestion() {
let container = document.querySelector(".container");
if (!container) return;

if (mcqIndex >= DATA.mcq.length) {
container.innerHTML = `
<div class="card">
<h2>🎉 Test Completed</h2>
<p>Your Score: ${score}/${DATA.mcq.length}</p>
</div>
`;
return;
}

let q = DATA.mcq[mcqIndex];

container.innerHTML = `
<div class="card">
<h3>${q.q}</h3>
</div>

${q.options.map((opt,i)=>`
<div class="card" onclick="checkAnswer(${i})">
${opt}
</div>
`).join("")}
`;
}

function checkAnswer(i) {
if (i === DATA.mcq[mcqIndex].answer) score++;
mcqIndex++;
showQuestion();
}

// ===============================
// 4. AI ENGINE (MOCK)
// ===============================
function askAI() {
let input = document.querySelector("input").value.toLowerCase();
let output = document.querySelector(".card");

if (DATA.ai[input]) {
output.innerHTML = "🤖 " + DATA.ai[input];
} else {
output.innerHTML = "🤖 Sorry, no data found. Try: html / css / js";
}
}

// ===============================
// 5. NAV ACTIVE FIX
// ===============================
function setActiveNav() {
let links = document.querySelectorAll("nav a");
links.forEach(link => {
if (link.href === window.location.href) {
link.classList.add("active");
}
});
}

// ===============================
// INIT
// ===============================
window.onload = () => {
loadTrades();
loadJobs();
setActiveNav();
};