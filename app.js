const $ = (s) => document.querySelector(s);
const toast = (message) => { const el=$("#toast"); el.textContent=message; el.classList.add("show"); clearTimeout(window.toastTimer); window.toastTimer=setTimeout(()=>el.classList.remove("show"),2600); };
const authDialog=$("#authDialog");
const openAuth=()=>{authDialog.showModal();};
["#joinBtn","#heroJoin","#ctaJoin","#loginBtn"].forEach(id=>$(id).addEventListener("click",openAuth));
$("#authForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=$("#studentName").value.trim();
  if(!name) return;
  const profile={name,school:$("#schoolName").value.trim()};
  localStorage.setItem("somahub_profile",JSON.stringify(profile));
  authDialog.close();
  toast(`Welcome to SomaHub, ${name}! Your profile is saved on this device.`);
});
const questions=[
 {q:"Which is the largest lake in Africa by surface area?",a:["Lake Turkana","Lake Victoria","Lake Tanganyika","Lake Malawi"],correct:1,why:"Lake Victoria is Africa's largest lake by surface area."},
 {q:"What is the chemical symbol for water?",a:["CO₂","O₂","H₂O","NaCl"],correct:2,why:"Water is made of two hydrogen atoms and one oxygen atom: H₂O."},
 {q:"What is 15 × 4?",a:["45","50","60","65"],correct:2,why:"15 multiplied by 4 equals 60."},
 {q:"Which planet is known as the Red Planet?",a:["Venus","Mars","Jupiter","Mercury"],correct:1,why:"Mars appears reddish because of iron oxide on its surface."},
 {q:"Which organ pumps blood around the human body?",a:["Lungs","Brain","Liver","Heart"],correct:3,why:"The heart pumps blood through the circulatory system."}
];
let qIndex=0,score=0,selected=null,answered=false;
const quizDialog=$("#quizDialog");
function renderQuestion(){
 const q=questions[qIndex]; selected=null; answered=false;
 $("#quizStep").textContent=`QUESTION ${qIndex+1} OF ${questions.length}`;
 $("#quizPoints").textContent=`${score} POINTS`;
 $("#quizBar").style.width=`${qIndex/questions.length*100}%`;
 $("#questionText").textContent=q.q; $("#quizFeedback").textContent="";
 $("#nextQuestion").disabled=true; $("#nextQuestion").textContent="Check answer";
 $("#answerList").innerHTML="";
 q.a.forEach((answer,i)=>{
   const b=document.createElement("button"); b.className="answer-btn"; b.textContent=String.fromCharCode(65+i)+".  "+answer;
   b.addEventListener("click",()=>{if(answered)return;selected=i;document.querySelectorAll(".answer-btn").forEach(x=>x.classList.remove("chosen"));b.classList.add("chosen");$("#nextQuestion").disabled=false;$("#nextQuestion").textContent="Check answer";});
   $("#answerList").appendChild(b);
 });
}
$("#startQuiz").addEventListener("click",()=>{qIndex=0;score=0;renderQuestion();quizDialog.showModal();});
$("#closeQuiz").addEventListener("click",()=>quizDialog.close());
$("#nextQuestion").addEventListener("click",()=>{
 if(selected===null)return;
 if(!answered){
   answered=true;const q=questions[qIndex];const buttons=[...document.querySelectorAll(".answer-btn")];
   buttons[q.correct].classList.add("correct");
   if(selected===q.correct){score+=20;$("#quizFeedback").textContent="Correct! "+q.why;}
   else {buttons[selected].classList.add("wrong");$("#quizFeedback").textContent="Not quite. "+q.why;}
   $("#quizPoints").textContent=`${score} POINTS`;$("#quizBar").style.width=`${(qIndex+1)/questions.length*100}%`;
   $("#nextQuestion").textContent=qIndex===questions.length-1?"See results":"Next question";
 } else {
   qIndex++;
   if(qIndex<questions.length)renderQuestion();
   else {const old=Number(localStorage.getItem("somahub_points")||0);localStorage.setItem("somahub_points",String(old+score));$("#questionText").textContent="Challenge complete!";$("#answerList").innerHTML=`<div class="feature-card"><h3>${score} / 100 points</h3><p>${score>=80?"Excellent work. Keep that curiosity going!":score>=40?"Good effort. A little practice goes a long way.":"Thanks for giving it a try. Every attempt is progress."}</p></div>`;$("#quizFeedback").textContent="Your score is saved on this device only.";$("#quizStep").textContent="COMPLETED";$("#nextQuestion").textContent="Close";$("#nextQuestion").onclick=()=>quizDialog.close();$("#nextQuestion").disabled=false;}
 }
});
document.querySelectorAll(".subject-card").forEach(btn=>btn.addEventListener("click",()=>toast(`${btn.dataset.subject}: study materials are coming in the next build.`)));
$("#menuBtn").addEventListener("click",()=>toast("Use the section links by scrolling down the page."));
// Display a returning learner's name without collecting or exposing private details.
try{const profile=JSON.parse(localStorage.getItem("somahub_profile")||"null");if(profile?.name){$(".preview-greeting").innerHTML=`Good to have you here, <b>${profile.name.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}.</b>`;}}catch{}
