let questions=[];
let currentIndex=0;
let userAnswers=[];
let mistakes=[];

function startExam(){
const file=document.getElementById("csvFile").files[0];
if(!file) return alert("Upload CSV first!");

Papa.parse(file,{
complete:function(results){
questions=results.data.slice(0,-1).map(row=>({
question:row[0],
options:[row[1],row[2],row[3],row[4]],
correct:row[5]
}));

if(document.getElementById("randomQuestions").checked){
questions.sort(()=>Math.random()-0.5);
}

currentIndex=0;
userAnswers=[];
mistakes=[];
showPage("examPage");
loadQuestion();
}
});
}

function loadQuestion(){
const q=questions[currentIndex];
document.getElementById("progress").innerText=
`Question ${currentIndex+1} of ${questions.length}`;
document.getElementById("questionText").innerText=q.question;

const choicesDiv=document.getElementById("choices");
choicesDiv.innerHTML="";

let options=[...q.options];

if(document.getElementById("shuffleChoices").checked){
options.sort(()=>Math.random()-0.5);
}

options.forEach(opt=>{
const btn=document.createElement("button");
btn.innerText=opt;
btn.className="w-full bg-gray-200 p-2 mb-2 rounded";
btn.onclick=()=>selectAnswer(opt);
choicesDiv.appendChild(btn);
});
}

function selectAnswer(answer){
userAnswers[currentIndex]=answer;
}

function nextQuestion(){
if(currentIndex<questions.length-1){
currentIndex++;
loadQuestion();
}else{
calculateResult();
}
}

function calculateResult(){
let score=0;
questions.forEach((q,i)=>{
if(userAnswers[i]===q.options[
["A","B","C","D"].indexOf(q.correct)
]){
score++;
}else{
mistakes.push({question:q,userAnswer:userAnswers[i]});
}
});

let percent=(score/questions.length)*100;
document.getElementById("scoreText").innerText=
`Score: ${percent.toFixed(2)}%`;

if(percent>=70){
document.getElementById("statusText").innerText="Passed!";
confetti();
}else{
document.getElementById("statusText").innerText="Failed 😢";
}

showPage("resultPage");
}

function reviewMistakes(){
const div=document.getElementById("reviewContent");
div.innerHTML="";
mistakes.forEach(m=>{
div.innerHTML+=`
<div class="mb-4 p-2 border rounded">
<p><b>${m.question.question}</b></p>
<p class="text-red-500">Your Answer: ${m.userAnswer}</p>
<p class="text-green-500">Correct: ${
m.question.options[
["A","B","C","D"].indexOf(m.question.correct)
]}</p>
</div>
`;
});
showPage("reviewPage");
}