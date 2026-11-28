import { createClient } from "https://esm.sh/@supabase/supabase-js@2.95.0";

// Browser-safe publishable key only. Never put a service_role/secret key here.
const SUPABASE_URL = "https://koydkkjwuzrypnfexlor.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_SoirfjZgATZRFuozbhBfMA_xi3L6prj";
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
const $ = id => document.getElementById(id);
let mode = "login";
let reviewTab = "members";
let currentUser = null;
let assignedSchools = [];

const quizBank = {
  "lower-primary": {
    mathematics: [
      {q:"What is 4 + 3?",a:["6","7","8"],c:1},
      {q:"Which number comes after 19?",a:["18","20","21"],c:1},
      {q:"How many sides does a triangle have?",a:["2","3","4"],c:1}
    ],
    english: [
      {q:"Which word names a person, place or thing?",a:["Noun","Verb","Adjective"],c:0},
      {q:"Choose the opposite of 'hot'.",a:["Warm","Cold","Bright"],c:1},
      {q:"Which is a complete sentence?",a:["The small dog","Birds can fly.","Under the table"],c:1}
    ],
    science: [
      {q:"Which part of a plant usually absorbs water?",a:["Roots","Flower","Fruit"],c:0},
      {q:"Which is a source of light?",a:["Stone","Sun","Soil"],c:1},
      {q:"What do humans use to breathe?",a:["Lungs","Stomach","Bones"],c:0}
    ],
    general: [
      {q:"What is the capital city of Kenya?",a:["Mombasa","Nairobi","Kisumu"],c:1},
      {q:"How many days are in a week?",a:["5","6","7"],c:2},
      {q:"Which animal is known as the king of the jungle?",a:["Lion","Goat","Rabbit"],c:0}
    ]
  },
  "upper-primary": {
    mathematics: [
      {q:"What is 12 × 6?",a:["62","72","82"],c:1},
      {q:"What is 3/4 of 20?",a:["10","15","18"],c:1},
      {q:"A rectangle is 8 cm long and 3 cm wide. What is its area?",a:["11 cm²","22 cm²","24 cm²"],c:2}
    ],
    english: [
      {q:"Choose the correctly spelt word.",a:["Necessary","Neccessary","Necesary"],c:0},
      {q:"What is the past tense of 'teach'?",a:["Teached","Taught","Teaching"],c:1},
      {q:"Which word is an adjective in 'The clever learner answered'?",a:["learner","answered","clever"],c:2}
    ],
    science: [
      {q:"Which process do green plants use to make food?",a:["Photosynthesis","Digestion","Evaporation"],c:0},
      {q:"What is the boiling point of pure water at sea level?",a:["50°C","100°C","150°C"],c:1},
      {q:"Which organ pumps blood around the body?",a:["Lungs","Heart","Kidney"],c:1}
    ],
    general: [
      {q:"Which ocean borders the Kenyan coast?",a:["Atlantic","Indian","Pacific"],c:1},
      {q:"Which is the largest continent?",a:["Africa","Asia","Europe"],c:1},
      {q:"What is the main role of county governments in Kenya?",a:["Local services","Printing currency","Managing the army"],c:0}
    ]
  },
  junior: {
    mathematics: [
      {q:"Solve: 3x + 5 = 20.",a:["x = 3","x = 5","x = 8"],c:1},
      {q:"What is 15% of 200?",a:["20","30","40"],c:1},
      {q:"What is the sum of angles in a triangle?",a:["90°","180°","360°"],c:1}
    ],
    english: [
      {q:"Which sentence uses the present perfect tense?",a:["She has finished her work.","She finished yesterday.","She is finishing now."],c:0},
      {q:"What is a synonym for 'brief'?",a:["Lengthy","Concise","Unclear"],c:1},
      {q:"Which punctuation mark ends a direct question?",a:["Full stop","Comma","Question mark"],c:2}
    ],
    science: [
      {q:"Which particle has a negative electric charge?",a:["Proton","Electron","Neutron"],c:1},
      {q:"What is the basic unit of life?",a:["Cell","Tissue","Organ"],c:0},
      {q:"Which gas do plants absorb during photosynthesis?",a:["Oxygen","Nitrogen","Carbon dioxide"],c:2}
    ],
    general: [
      {q:"Which arm of Kenya's national government makes laws?",a:["Judiciary","Legislature","Executive"],c:1},
      {q:"What is the process of water vapour cooling into liquid called?",a:["Condensation","Melting","Freezing"],c:0},
      {q:"Which instrument measures atmospheric pressure?",a:["Thermometer","Barometer","Ammeter"],c:1}
    ]
  },
  senior: {
    mathematics: [
      {q:"Differentiate y = x² with respect to x.",a:["x","2x","2"],c:1},
      {q:"What is the probability of getting a head on a fair coin toss?",a:["1/4","1/2","1"],c:1},
      {q:"Solve x² − 9 = 0.",a:["x = 3 only","x = ±3","x = ±9"],c:1}
    ],
    english: [
      {q:"A comparison using 'like' or 'as' is called what?",a:["Metaphor","Simile","Irony"],c:1},
      {q:"Which word means 'to make less severe'?",a:["Aggravate","Alleviate","Accelerate"],c:1},
      {q:"What is the main purpose of a thesis statement?",a:["State the central argument","List every source","Provide a title"],c:0}
    ],
    science: [
      {q:"What is the SI unit of force?",a:["Joule","Newton","Watt"],c:1},
      {q:"Which molecule carries hereditary information?",a:["DNA","Glucose","Water"],c:0},
      {q:"In a series circuit, what is the same through each component?",a:["Voltage","Current","Resistance"],c:1}
    ],
    general: [
      {q:"Which Kenyan institution conducts national population censuses?",a:["KNBS","KRA","IEBC"],c:0},
      {q:"What does GDP measure?",a:["Total value of final goods and services produced","Government tax only","Exports only"],c:0},
      {q:"Which is a renewable energy source?",a:["Coal","Wind","Petroleum"],c:1}
    ]
  },
  forms: {
    mathematics: [
      {q:"Factorise x² − 5x + 6.",a:["(x−2)(x−3)","(x+2)(x+3)","(x−1)(x−6)"],c:0},
      {q:"If sin θ = 1/2 and θ is acute, θ is:",a:["30°","45°","60°"],c:0},
      {q:"Find the gradient between (1,2) and (3,6).",a:["1","2","3"],c:1}
    ],
    english: [
      {q:"A word that modifies a verb is an:",a:["Adjective","Adverb","Pronoun"],c:1},
      {q:"Which figure of speech gives human qualities to non-human things?",a:["Personification","Hyperbole","Alliteration"],c:0},
      {q:"What is the function of a conjunction?",a:["Join words or clauses","Show possession","Name an action"],c:0}
    ],
    science: [
      {q:"Which law states that current is proportional to voltage at constant temperature?",a:["Newton's law","Ohm's law","Boyle's law"],c:1},
      {q:"What is the pH of a neutral solution at 25°C?",a:["0","7","14"],c:1},
      {q:"Which blood cells help defend the body against infection?",a:["Red blood cells","White blood cells","Platelets"],c:1}
    ],
    general: [
      {q:"Which body is responsible for interpreting the Constitution in Kenya?",a:["The Judiciary","The Cabinet","County Assembly"],c:0},
      {q:"What is inflation?",a:["A general rise in prices","A fall in population","An increase in rainfall"],c:0},
      {q:"Which treaty established the African Union's predecessor, the OAU?",a:["Treaty of Lagos","OAU Charter","Treaty of Rome"],c:1}
    ]
  }
};
let activeQuiz = [];
function startDailyQuiz() {
  const grade = $("quiz-grade").value, subject = $("quiz-subject").value;
  activeQuiz = quizBank[grade][subject];
  const area = $("quiz-area"); area.replaceChildren();
  activeQuiz.forEach((item,index) => {
    const card=document.createElement("article"); card.className="quiz-question";
    const title=document.createElement("strong"); title.textContent=(index+1)+". "+item.q; card.append(title);
    item.a.forEach((answer,choice) => {
      const label=document.createElement("label"); label.className="quiz-option";
      const input=document.createElement("input"); input.type="radio"; input.name="quiz-"+index; input.value=String(choice); input.required=true;
      const span=document.createElement("span"); span.textContent=answer; label.append(input,span); card.append(label);
    });
    area.append(card);
  });
  const submit=document.createElement("button"); submit.type="button"; submit.className="primary"; submit.textContent="Submit answers";
  submit.addEventListener("click", gradeDailyQuiz); area.append(submit);
  $("quiz-status").textContent="3 practice questions · "+$("quiz-grade").selectedOptions[0].textContent+" · "+$("quiz-subject").selectedOptions[0].textContent;
}
function gradeDailyQuiz() {
  let score=0, unanswered=0;
  activeQuiz.forEach((item,index) => {
    const chosen=document.querySelector('input[name="quiz-'+index+'"]:checked');
    if (!chosen) { unanswered++; return; }
    if (Number(chosen.value)===item.c) score++;
  });
  if (unanswered) { $("quiz-status").textContent="Answer all 3 questions before submitting."; return; }
  $("quiz-area").querySelectorAll("input").forEach(input=>input.disabled=true);
  const result=document.createElement("div"); result.className="quiz-result";
  result.textContent="Your score: "+score+" / "+activeQuiz.length+". "+(score===activeQuiz.length?"Excellent work!":score>=2?"Good effort — keep practising.":"Keep learning and try again tomorrow.");
  $("quiz-area").append(result);
  $("quiz-status").textContent="Quiz completed. Scores are shown on this device for this session only.";
}
$("start-quiz").addEventListener("click",startDailyQuiz);


document.querySelectorAll("[data-mode]").forEach(button => button.addEventListener("click", () => {
  mode = button.dataset.mode;
  document.querySelectorAll("[data-mode]").forEach(b => b.classList.toggle("active", b === button));
  $("name-field").classList.toggle("hidden", mode !== "signup");
  $("auth-submit").textContent = mode === "signup" ? "Create account" : "Sign in";
  $("auth-message").textContent = "";
}));

document.querySelectorAll("[data-review-tab]").forEach(button => button.addEventListener("click", async () => {
  reviewTab = button.dataset.reviewTab;
  document.querySelectorAll("[data-review-tab]").forEach(b => b.classList.toggle("active", b === button));
  await loadReviewerQueue();
}));

$("auth-form").addEventListener("submit", async event => {
  event.preventDefault();
  const email = $("email").value.trim(), password = $("password").value;
  $("auth-submit").disabled = true;
  $("auth-message").textContent = "Please wait…";
  try {
    if (mode === "signup") {
      const display_name = $("display-name").value.trim();
      if (display_name.length < 2) throw new Error("Enter a display name of at least 2 characters.");
      const {data,error} = await supabase.auth.signUp({email,password,options:{data:{display_name}}});
      if (error) throw error;
      if (data.session) {
        currentUser = data.user;
        await saveProfile(display_name);
        await showApp();
      } else {
        $("auth-message").textContent = "Account created. Check your email to confirm, then sign in.";
      }
    } else {
      const {data,error} = await supabase.auth.signInWithPassword({email,password});
      if (error) throw error;
      currentUser = data.user;
      await ensureProfile();
      await showApp();
    }
  } catch(error) {
    $("auth-message").textContent = safeMessage(error.message);
  } finally {
    $("auth-submit").disabled = false;
  }
});

async function saveProfile(display_name) {
  const {error} = await supabase.from("profiles").upsert({user_id:currentUser.id,display_name},{onConflict:"user_id"});
  if (error) throw error;
}
async function ensureProfile() {
  const {data,error} = await supabase.from("profiles").select("user_id").eq("user_id",currentUser.id).maybeSingle();
  if (error) throw error;
  if (!data) await saveProfile((currentUser.user_metadata?.display_name || currentUser.email?.split("@")[0] || "Student").slice(0,30));
}
async function showApp() {
  $("auth-view").classList.add("hidden");
  $("app-view").classList.remove("hidden");
  $("account-area").textContent = "Signed in";
  const {data:profile} = await supabase.from("profiles").select("display_name").eq("user_id",currentUser.id).maybeSingle();
  $("welcome-title").textContent = "Welcome, " + (profile?.display_name || "student");
  await loadSchools();
  await loadDirectory();
  await loadLearnerSchoolRequests();
  await loadMembership();
  await loadReviewerSchools();
  await loadPlatformAdminQueue();
}


let directoryRows = [];
async function loadDirectory() {
  const list = $("directory-results");
  if (!list) return;
  list.textContent = "Loading national directory…";
  const {data,error} = await supabase.from("school_directory")
    .select("id,name,county,level,source_year,is_verified,source_category")
    .order("county").order("name").limit(2000);
  if (error) {
    list.textContent = "The directory could not be loaded. Please refresh and try again.";
    return;
  }
  directoryRows = data || [];
  const counties = [...new Set(directoryRows.map(row => row.county))].sort();
  const countySelect = $("directory-county");
  countySelect.innerHTML = '<option value="">All counties</option>';
  for (const county of counties) {
    const option = document.createElement("option");
    option.value = county;
    option.textContent = county;
    countySelect.append(option);
  }
  renderDirectory();
}
function renderDirectory() {
  const list = $("directory-results");
  if (!list) return;
  const query = $("directory-search").value.trim().toLowerCase();
  const county = $("directory-county").value;
  const level = $("directory-level").value;
  const matches = directoryRows.filter(row =>
    (!query || row.name.toLowerCase().includes(query) || row.county.toLowerCase().includes(query)) &&
    (!county || row.county === county) &&
    (!level || row.level === level)
  );
  list.replaceChildren();
  const count = $("directory-count");
  count.textContent = matches.length + " result" + (matches.length === 1 ? "" : "s") + " · " + directoryRows.length + " imported entries";
  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "No matching schools in the currently imported dataset.";
    list.append(empty);
    return;
  }
  for (const school of matches.slice(0,100)) {
    const item = document.createElement("article");
    item.className = "directory-item";
    const name = document.createElement("strong");
    name.textContent = school.name;
    const meta = document.createElement("p");
    meta.className = "muted";
    meta.textContent = school.county + " · " + school.level + (school.source_category ? " · " + school.source_category : "");
    const status = document.createElement("span");
    status.className = "directory-status";
    status.textContent = "Directory entry · not yet verified";
    const requestButton = document.createElement("button");
    requestButton.type = "button";
    requestButton.className = "small-btn";
    requestButton.textContent = "Request this school";
    requestButton.addEventListener("click", () => requestDirectorySchool(school));
    item.append(name,meta,status,requestButton);
    list.append(item);
  }
  if (matches.length > 100) {
    const more = document.createElement("p");
    more.className = "fine";
    more.textContent = "Showing first 100 results. Refine your search to narrow the list.";
    list.append(more);
  }
}
["directory-search","directory-county","directory-level"].forEach(id => {
  const control = $(id);
  if (control) {
    control.addEventListener("input", renderDirectory);
    control.addEventListener("change", renderDirectory);
  }
});
async function requestDirectorySchool(school) {
  const confirmed = confirm("Send a private request asking SOMAHUB to verify and add " + school.name + " (" + school.county + ")? This will not create an active school or grant access yet.");
  if (!confirmed) return;
  const {error} = await supabase.from("learner_school_requests").insert({user_id:currentUser.id,directory_id:school.id});
  if (error?.code === "23505") {
    alert("You have already requested this school. Your request remains private.");
  } else if (error) {
    alert(safeMessage(error.message));
  } else {
    alert("School suggestion submitted. It will be checked before the school can become joinable.");
    await loadLearnerSchoolRequests();
  }
}
async function loadLearnerSchoolRequests() {
  const {data,error} = await supabase.from("learner_school_requests")
    .select("id,status,created_at,directory_id,school_directory(name,county)")
    .eq("user_id",currentUser.id).order("created_at",{ascending:false}).limit(20);
  if (error) return;
  const panel = document.getElementById("learner-school-request-status");
  if (panel) {
    panel.replaceChildren();
    if (!data?.length) panel.textContent = "You have not requested any schools yet.";
    for (const request of data || []) {
      const p = document.createElement("p");
      p.className = "fine";
      p.textContent = (request.school_directory?.name || "School") + " — " + (request.school_directory?.county || "") + " · " + request.status;
      panel.append(p);
    }
  }
  await loadLearnerSchoolRequestQueue();
}
async function loadLearnerSchoolRequestQueue() {
  const queue = document.getElementById("learner-school-request-queue");
  if (!queue) return;
  const {data,error} = await supabase.from("learner_school_requests")
    .select("id,user_id,status,created_at,directory_id,school_directory(name,county,level)")
    .eq("status","pending").order("created_at",{ascending:true}).limit(50);
  queue.replaceChildren();
  if (error) { queue.textContent = "Unable to load learner school requests."; return; }
  if (!data?.length) { queue.textContent = "No pending learner school requests."; return; }
  for (const request of data) {
    const item = document.createElement("article");
    item.className = "queue-item";
    const title = document.createElement("div");
    title.className = "queue-title";
    title.textContent = (request.school_directory?.name || "School") + " — " + (request.school_directory?.county || "");
    const meta = document.createElement("div");
    meta.className = "queue-meta";
    meta.textContent = (request.school_directory?.level || "") + " · Requested " + new Date(request.created_at).toLocaleString();
    const actions = document.createElement("div");
    actions.className = "queue-actions";
    actions.append(makeButton("Approve & add verified school","small-btn approve",() => approveLearnerSchoolRequest(request)));
    actions.append(makeButton("Reject","small-btn reject",() => decideLearnerSchoolRequest(request,"rejected")));
    item.append(title,meta,actions);
    queue.append(item);
  }
}
async function approveLearnerSchoolRequest(request) {
  const note = prompt("Only continue after independently verifying the school and its county using reliable official sources. Enter a short verification note:");
  if (note === null || !note.trim()) return;
  const school = request.school_directory;
  const {data:created,error} = await supabase.from("schools")
    .insert({name:school.name,county:school.county,is_active:true})
    .select("id").single();
  if (error) { alert(safeMessage(error.message)); return; }
  const {error:updateError} = await supabase.from("learner_school_requests")
    .update({status:"approved",reviewed_at:new Date().toISOString(),reviewed_by:currentUser.id,review_note:note.trim().slice(0,500)})
    .eq("id",request.id).eq("status","pending");
  if (updateError) {
    await supabase.from("schools").delete().eq("id",created.id);
    alert(safeMessage(updateError.message));
    return;
  }
  alert("Verified school added to the joinable school list.");
  await loadLearnerSchoolRequestQueue();
  await loadSchools();
}
async function decideLearnerSchoolRequest(request,status) {
  const note = prompt("Optional review note (max 500 characters):");
  if (note === null) return;
  const {error} = await supabase.from("learner_school_requests")
    .update({status,reviewed_at:new Date().toISOString(),reviewed_by:currentUser.id,review_note:note.slice(0,500)})
    .eq("id",request.id).eq("status","pending");
  if (error) alert(safeMessage(error.message));
  await loadLearnerSchoolRequestQueue();
}
async function loadSchools() {
  const select = $("school-select");
  select.innerHTML = '<option value="">Choose your school</option>';
  const {data,error} = await supabase.from("schools").select("id,name,county").eq("is_active",true).order("name");
  if (error) {
    $("membership-status").textContent = "Could not load schools. Please try again later.";
    return;
  }
  for (const school of data || []) {
    const option = document.createElement("option");
    option.value = school.id;
    option.textContent = school.name + (school.county ? " — " + school.county : "");
    select.append(option);
  }
  const joinButton = $("join-school");
  const directoryLink = $("browse-directory-link");
  if (!data?.length) {
    joinButton.classList.add("hidden");
    directoryLink.classList.remove("hidden");
    $("membership-status").textContent = "There are no verified school communities to join yet. Browse the national directory to suggest your school for verification."; 
  } else {
    joinButton.classList.remove("hidden");
    directoryLink.classList.add("hidden");
    $("membership-status").textContent = data.length + " verified school communities available."; 
  }
}
$("school-select").addEventListener("change", loadMembership);
async function loadMembership() {
  const schoolId = $("school-select").value;
  $("composer").classList.add("hidden");
  $("feed-title").textContent = "School community";
  $("feed-list").innerHTML = '<p class="muted">Select a school to continue.</p>';
  if (!schoolId || !currentUser) {
    $("membership-status").textContent = "";
    return;
  }
  const {data,error} = await supabase.from("school_memberships").select("status").eq("school_id",schoolId).eq("user_id",currentUser.id).maybeSingle();
  if (error) {
    $("membership-status").textContent = "Unable to check membership.";
    return;
  }
  if (data?.status === "approved") {
    $("membership-status").textContent = "Membership approved.";
    $("composer").classList.remove("hidden");
    await loadPosts(schoolId);
  } else {
    $("membership-status").textContent = data?.status === "pending" ? "Your request is awaiting review." : data?.status === "rejected" ? "Your request was not approved. Contact the school through its official channel." : "Request membership to access this school community.";
  }
}
$("join-school").addEventListener("click", async () => {
  const school_id = $("school-select").value;
  if (!school_id) {
    $("membership-status").textContent = "Choose a school first.";
    return;
  }
  $("join-school").disabled = true;
  try {
    const {error} = await supabase.from("school_memberships").insert({school_id,user_id:currentUser.id});
    if (error?.code === "23505") {
      $("membership-status").textContent = "A membership request already exists for this school.";
    } else if (error) {
      throw error;
    } else {
      $("membership-status").textContent = "Request submitted. It will remain pending until an authorized reviewer approves it.";
      await loadReviewerQueue();
    }
  } catch(error) {
    $("membership-status").textContent = safeMessage(error.message);
  } finally {
    $("join-school").disabled = false;
  }
});

async function loadPosts(schoolId) {
  const {data,error} = await supabase.from("posts").select("id,body,created_at,author_id").eq("school_id",schoolId).order("created_at",{ascending:false}).limit(50);
  if (error) {
    $("feed-list").textContent = "Unable to load posts.";
    return;
  }
  const ids = [...new Set((data || []).map(p => p.author_id))];
  let profiles = [];
  if (ids.length) {
    const result = await supabase.from("profiles").select("user_id,display_name").in("user_id",ids);
    if (!result.error) profiles = result.data || [];
  }
  const names = new Map(profiles.map(p => [p.user_id,p.display_name]));
  const list = $("feed-list");
  list.replaceChildren();
  if (!data?.length) {
    list.innerHTML = '<div class="empty">No posts yet. Start with a helpful study tip or school update.</div>';
    return;
  }
  for (const post of data) {
    const article = document.createElement("article");
    article.className = "post";
    const meta = document.createElement("div");
    meta.className = "post-meta";
    meta.textContent = (names.get(post.author_id) || "Student") + " · " + new Date(post.created_at).toLocaleString();
    const body = document.createElement("div");
    body.className = "post-body";
    body.textContent = post.body;
    const report = document.createElement("button");
    report.className = "small-btn";
    report.textContent = "Report post";
    report.addEventListener("click", () => reportPost(post.id));
    article.append(meta,body,report);
    list.append(article);
  }
}
async function reportPost(postId) {
  const reason = prompt("Choose a reason: bullying, spam, unsafe_content, privacy, other");
  if (!reason) return;
  const allowed = ["bullying","spam","unsafe_content","privacy","other"];
  if (!allowed.includes(reason.trim().toLowerCase())) {
    alert("Please use one of the listed report reasons.");
    return;
  }
  const details = prompt("Optional details (max 500 characters). Do not include private contact details.") || "";
  const {error} = await supabase.from("reports").insert({
    reporter_id:currentUser.id,post_id:postId,reason:reason.trim().toLowerCase(),details:details.slice(0,500)
  });
  if (error) alert(safeMessage(error.message));
  else alert("Report submitted. An assigned school reviewer can assess it.");
}
$("post-form").addEventListener("submit", async event => {
  event.preventDefault();
  const body = $("post-body").value.trim(), school_id = $("school-select").value;
  if (!body || !school_id) return;
  const button = event.submitter;
  if (button) button.disabled = true;
  try {
    const {error} = await supabase.from("posts").insert({school_id,author_id:currentUser.id,body});
    if (error) throw error;
    $("post-body").value = "";
    await loadPosts(school_id);
  } catch(error) {
    $("feed-list").textContent = safeMessage(error.message);
  } finally {
    if (button) button.disabled = false;
  }
});

async function loadReviewerSchools() {
  const panel = $("reviewer-panel");
  const {data:assignments,error} = await supabase.from("school_reviewers").select("school_id").eq("user_id",currentUser.id);
  if (error || !assignments?.length) {
    panel.classList.add("hidden");
    assignedSchools = [];
    return;
  }
  const ids = assignments.map(item => item.school_id);
  const {data:schools,error:schoolError} = await supabase.from("schools").select("id,name").in("id",ids).order("name");
  if (schoolError || !schools?.length) {
    panel.classList.add("hidden");
    return;
  }
  assignedSchools = schools;
  const select = $("reviewer-school-select");
  select.innerHTML = '<option value="">Choose assigned school</option>';
  for (const school of schools) {
    const option = document.createElement("option");
    option.value = school.id;
    option.textContent = school.name;
    select.append(option);
  }
  panel.classList.remove("hidden");
}
$("reviewer-school-select").addEventListener("change",loadReviewerQueue);
async function loadReviewerQueue() {
  const schoolId = $("reviewer-school-select").value;
  const queue = $("reviewer-queue");
  queue.replaceChildren();
  if (!schoolId) {
    queue.innerHTML = '<p class="muted">Choose a school to review its queue.</p>';
    return;
  }
  const loading = document.createElement("p");
  loading.className = "muted";
  loading.textContent = "Loading review queue…";
  queue.append(loading);
  if (reviewTab === "members") await renderMembershipQueue(schoolId,queue);
  else await renderReportQueue(schoolId,queue);
}
async function renderMembershipQueue(schoolId,queue) {
  const {data:requests,error} = await supabase.from("school_memberships")
    .select("id,user_id,requested_at,status")
    .eq("school_id",schoolId).eq("status","pending")
    .order("requested_at",{ascending:true}).limit(50);
  queue.replaceChildren();
  if (error) {
    queue.textContent = "Unable to load membership requests.";
    return;
  }
  if (!requests?.length) {
    queue.innerHTML = '<div class="empty">No pending membership requests.</div>';
    return;
  }
  const userIds = [...new Set(requests.map(r => r.user_id))];
  const {data:profiles} = await supabase.from("profiles").select("user_id,display_name").in("user_id",userIds);
  const names = new Map((profiles || []).map(p => [p.user_id,p.display_name]));
  for (const request of requests) {
    const item = document.createElement("article");
    item.className = "queue-item";
    const title = document.createElement("div");
    title.className = "queue-title";
    title.textContent = names.get(request.user_id) || "Student account";
    const meta = document.createElement("div");
    meta.className = "queue-meta";
    meta.textContent = "Requested " + new Date(request.requested_at).toLocaleString();
    const actions = document.createElement("div");
    actions.className = "queue-actions";
    const approve = makeButton("Approve","small-btn approve",() => decideMembership(request.id,"approved"));
    const reject = makeButton("Reject","small-btn reject",() => decideMembership(request.id,"rejected"));
    actions.append(approve,reject);
    item.append(title,meta,actions);
    queue.append(item);
  }
}
async function decideMembership(requestId,status) {
  const note = prompt("Optional review note (max 300 characters). Do not enter sensitive personal information.") || "";
  const {error} = await supabase.from("school_memberships").update({
    status,reviewed_at:new Date().toISOString(),reviewed_by:currentUser.id,review_note:note.slice(0,300)
  }).eq("id",requestId);
  if (error) alert(safeMessage(error.message));
  await loadReviewerQueue();
  if ($("school-select").value) await loadMembership();
}
async function renderReportQueue(schoolId,queue) {
  const {data:reports,error} = await supabase.from("reports")
    .select("id,post_id,comment_id,reason,details,status,created_at,moderator_note")
    .eq("school_id",schoolId).neq("status","resolved")
    .order("created_at",{ascending:false}).limit(50);
  queue.replaceChildren();
  if (error) {
    queue.textContent = "Unable to load content reports.";
    return;
  }
  if (!reports?.length) {
    queue.innerHTML = '<div class="empty">No unresolved content reports.</div>';
    return;
  }
  for (const report of reports) {
    const item = document.createElement("article");
    item.className = "queue-item";
    const title = document.createElement("div");
    title.className = "queue-title";
    title.textContent = "Report: " + report.reason.replaceAll("_"," ");
    const meta = document.createElement("div");
    meta.className = "queue-meta";
    meta.textContent = report.status + " · " + new Date(report.created_at).toLocaleString();
    const details = document.createElement("div");
    details.className = "report-details";
    details.textContent = report.details || "No additional details supplied.";
    let targetText = "Reported content could not be loaded.";
    if (report.post_id) {
      const {data} = await supabase.from("posts").select("body,moderation_status").eq("id",report.post_id).maybeSingle();
      if (data) targetText = "Post (" + data.moderation_status + "): " + data.body;
    } else if (report.comment_id) {
      const {data} = await supabase.from("comments").select("body,moderation_status").eq("id",report.comment_id).maybeSingle();
      if (data) targetText = "Comment (" + data.moderation_status + "): " + data.body;
    }
    const target = document.createElement("div");
    target.className = "report-details";
    target.textContent = targetText;
    const actions = document.createElement("div");
    actions.className = "queue-actions";
    actions.append(makeButton("Mark reviewing","small-btn",() => updateReport(report,"reviewing")));
    actions.append(makeButton("Resolve report","small-btn approve",() => updateReport(report,"resolved")));
    actions.append(makeButton("Hide reported content","small-btn hide-content",() => hideReportedContent(report)));
    item.append(title,meta,details,target,actions);
    queue.append(item);
  }
}
async function updateReport(report,status) {
  const note = prompt("Optional moderator note (max 500 characters). Do not include sensitive personal information.") || "";
  const {error} = await supabase.from("reports").update({
    status,reviewed_by:currentUser.id,reviewed_at:new Date().toISOString(),moderator_note:note.slice(0,500)
  }).eq("id",report.id);
  if (error) alert(safeMessage(error.message));
  await loadReviewerQueue();
}
async function hideReportedContent(report) {
  const confirmed = confirm("Hide this reported content from the school community?");
  if (!confirmed) return;
  const patch = {
    moderation_status:"hidden",moderated_at:new Date().toISOString(),
    moderated_by:currentUser.id,moderation_note:"Hidden after review of a student report."
  };
  const result = report.post_id
    ? await supabase.from("posts").update(patch).eq("id",report.post_id)
    : await supabase.from("comments").update(patch).eq("id",report.comment_id);
  if (result.error) alert(safeMessage(result.error.message));
  else alert("Content hidden from the school community.");
  await loadReviewerQueue();
  if ($("school-select").value) await loadMembership();
}
function makeButton(label,className,handler) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  button.addEventListener("click",async()=>{
    button.disabled = true;
    try { await handler(); }
    finally { button.disabled = false; }
  });
  return button;
}
$("signout").addEventListener("click",async()=>{
  await supabase.auth.signOut();
  currentUser=null;
  $("app-view").classList.add("hidden");
  $("auth-view").classList.remove("hidden");
  $("account-area").textContent="";
});
const {data:{session}} = await supabase.auth.getSession();
if (session?.user) {
  currentUser=session.user;
  try { await ensureProfile(); await showApp(); }
  catch(error) { $("auth-message").textContent=safeMessage(error.message); }
}
function safeMessage(message="Something went wrong.") {
  return String(message).replace(/\s+/g," ").slice(0,220);
}

async function loadPlatformAdminQueue() {
  const panel = $("platform-admin-panel");
  const {data:admin,error:adminError} = await supabase.from("platform_admins").select("user_id").eq("user_id",currentUser.id).maybeSingle();
  if (adminError || !admin) { panel.classList.add("hidden"); return; }
  panel.classList.remove("hidden");
  await loadLearnerSchoolRequestQueue();
  const queue = $("school-application-queue");
  const {data:apps,error} = await supabase.from("school_applications")
    .select("id,applicant_id,school_name,county,official_website,institutional_email,representative_role,submitted_at")
    .eq("status","pending").order("submitted_at",{ascending:true}).limit(50);
  queue.replaceChildren();
  if (error) { queue.textContent="Unable to load school applications."; return; }
  if (!apps?.length) { queue.innerHTML='<div class="empty">No pending school applications.</div>'; return; }
  for (const app of apps) {
    const item=document.createElement("article"); item.className="queue-item";
    const title=document.createElement("div"); title.className="queue-title"; title.textContent=app.school_name+" — "+app.county;
    const details=document.createElement("div"); details.className="report-details";
    details.textContent="Website: "+app.official_website+" | Institutional email: "+app.institutional_email+" | Role: "+app.representative_role.replaceAll("_"," ")+" | Submitted: "+new Date(app.submitted_at).toLocaleString();
    const applicant=document.createElement("div"); applicant.className="queue-meta"; applicant.textContent="Applicant account: "+app.applicant_id;
    const actions=document.createElement("div"); actions.className="queue-actions";
    actions.append(makeButton("Approve after external verification","small-btn approve",()=>approveSchoolApplication(app)));
    actions.append(makeButton("Reject","small-btn reject",()=>rejectSchoolApplication(app)));
    item.append(title,details,applicant,actions); queue.append(item);
  }
}
async function approveSchoolApplication(app) {
  const confirmation=prompt("Confirm you independently verified this school using its official public contact details and confirmed this adult representative's authority. Type VERIFIED to continue.");
  if (confirmation!=="VERIFIED") return;
  const {data:school,error:schoolError}=await supabase.from("schools")
    .insert({name:app.school_name,county:app.county,is_active:true}).select("id").single();
  if (schoolError) { alert(safeMessage(schoolError.message)); return; }
  const {error:reviewerError}=await supabase.from("school_reviewers")
    .insert({school_id:school.id,user_id:app.applicant_id,assigned_by:currentUser.id});
  if (reviewerError) {
    await supabase.from("schools").delete().eq("id",school.id);
    alert("Reviewer assignment failed. The school record was not retained. "+safeMessage(reviewerError.message));
    return;
  }
  const {error:updateError}=await supabase.from("school_applications").update({
    status:"approved",school_id:school.id,reviewed_by:currentUser.id,
    reviewed_at:new Date().toISOString(),reviewer_note:"School and adult representative independently verified."
  }).eq("id",app.id).eq("status","pending");
  if (updateError) {
    alert("The school and reviewer were created, but application status did not update. Contact the platform owner to reconcile this record.");
    return;
  }
  alert("School approved and adult reviewer assigned.");
  await loadPlatformAdminQueue(); await loadSchools();
}
async function rejectSchoolApplication(app) {
  const note=prompt("Reason for rejection (avoid sensitive personal information, max 500 characters):");
  if (note===null) return;
  const {error}=await supabase.from("school_applications").update({
    status:"rejected",reviewed_by:currentUser.id,reviewed_at:new Date().toISOString(),reviewer_note:note.slice(0,500)
  }).eq("id",app.id).eq("status","pending");
  if (error) alert(safeMessage(error.message));
  await loadPlatformAdminQueue();
}
