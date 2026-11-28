import { createClient } from "https://esm.sh/@supabase/supabase-js@2.95.0";

// Browser-safe publishable key only. Never put a service_role/secret key here.
const SUPABASE_URL = "https://koydkkjwuzrypnfexlor.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_SoirfjZgATZRFuozbhBfMA_xi3Lprj";
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const $ = (id) => document.getElementById(id);
let mode = "login";
let currentUser = null;
let selectedSchool = null;

document.querySelectorAll("[data-mode]").forEach(button => button.addEventListener("click", () => {
  mode = button.dataset.mode;
  document.querySelectorAll("[data-mode]").forEach(b => b.classList.toggle("active", b === button));
  $("name-field").classList.toggle("hidden", mode !== "signup");
  $("auth-submit").textContent = mode === "signup" ? "Create account" : "Sign in";
  $("auth-message").textContent = "";
}));

$("auth-form").addEventListener("submit", async event => {
  event.preventDefault();
  const email = $("email").value.trim();
  const password = $("password").value;
  $("auth-submit").disabled = true;
  $("auth-message").textContent = "Please wait…";
  try {
    if (mode === "signup") {
      const display_name = $("display-name").value.trim();
      if (display_name.length < 2) throw new Error("Enter a display name of at least 2 characters.");
      const { data, error } = await supabase.auth.signUp({email,password,options:{data:{display_name}}});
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
  } finally { $("auth-submit").disabled = false; }
});

async function saveProfile(display_name) {
  const {error} = await supabase.from("profiles").upsert({user_id:currentUser.id,display_name},{onConflict:"user_id"});
  if (error) throw error;
}
async function ensureProfile() {
  const {data} = await supabase.from("profiles").select("user_id").eq("user_id",currentUser.id).maybeSingle();
  if (!data) await saveProfile((currentUser.user_metadata?.display_name || currentUser.email?.split("@")[0] || "Student").slice(0,30));
}
async function showApp() {
  $("auth-view").classList.add("hidden");
  $("app-view").classList.remove("hidden");
  $("account-area").textContent = "Signed in";
  const {data:profile} = await supabase.from("profiles").select("display_name").eq("user_id",currentUser.id).maybeSingle();
  $("welcome-title").textContent = "Welcome, " + (profile?.display_name || "student");
  await loadSchools();
  await loadMembership();
}
async function loadSchools() {
  const select = $("school-select");
  select.innerHTML = '<option value="">Choose your school</option>';
  const {data,error} = await supabase.from("schools").select("id,name,county").eq("is_active",true).order("name");
  if (error) { $("membership-status").textContent = "Could not load schools. Please try again later."; return; }
  for (const school of data || []) {
    const option = document.createElement("option");
    option.value = school.id;
    option.textContent = school.name + (school.county ? " — " + school.county : "");
    select.append(option);
  }
  if (!data?.length) $("membership-status").textContent = "No schools have been added yet. Please check back later.";
}
$("school-select").addEventListener("change", async () => {
  selectedSchool = $("school-select").value || null;
  await loadMembership();
});
async function loadMembership() {
  const schoolId = $("school-select").value;
  $("composer").classList.add("hidden");
  $("feed-title").textContent = "School community";
  $("feed-list").innerHTML = '<p class="muted">Select a school to continue.</p>';
  if (!schoolId || !currentUser) { $("membership-status").textContent = ""; return; }
  const {data,error} = await supabase.from("school_memberships").select("status").eq("school_id",schoolId).eq("user_id",currentUser.id).maybeSingle();
  if (error) { $("membership-status").textContent = "Unable to check membership."; return; }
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
  if (!school_id) { $("membership-status").textContent = "Choose a school first."; return; }
  $("join-school").disabled = true;
  try {
    const {error} = await supabase.from("school_memberships").insert({school_id,user_id:currentUser.id});
    if (error && error.code !== "23505") throw error;
    await loadMembership();
    if (!error) $("membership-status").textContent = "Request submitted. It will remain pending until an authorized reviewer approves it.";
  } catch(error) { $("membership-status").textContent = safeMessage(error.message); }
  finally { $("join-school").disabled = false; }
});
async function loadPosts(schoolId) {
  const {data,error} = await supabase.from("posts").select("id,body,created_at,author_id,profiles(display_name)").eq("school_id",schoolId).order("created_at",{ascending:false}).limit(50);
  if (error) { $("feed-list").textContent = "Unable to load posts."; return; }
  $("feed-title").textContent = "School community";
  const list = $("feed-list");
  list.replaceChildren();
  if (!data?.length) { list.innerHTML = '<div class="empty">No posts yet. Start with a helpful study tip or school update.</div>'; return; }
  for (const post of data) {
    const article = document.createElement("article"); article.className = "post";
    const meta = document.createElement("div"); meta.className = "post-meta";
    meta.textContent = (post.profiles?.display_name || "Student") + " · " + new Date(post.created_at).toLocaleString();
    const body = document.createElement("div"); body.className = "post-body"; body.textContent = post.body;
    article.append(meta,body); list.append(article);
  }
}
$("post-form").addEventListener("submit", async event => {
  event.preventDefault();
  const body = $("post-body").value.trim();
  const school_id = $("school-select").value;
  if (!body || !school_id) return;
  const button = event.submitter; if (button) button.disabled = true;
  try {
    const {error} = await supabase.from("posts").insert({school_id,author_id:currentUser.id,body});
    if (error) throw error;
    $("post-body").value = "";
    await loadPosts(school_id);
  } catch(error) { alert(safeMessage(error.message)); }
  finally { if (button) button.disabled = false; }
});
$("signout").addEventListener("click", async () => {
  await supabase.auth.signOut();
  currentUser = null;
  $("app-view").classList.add("hidden");
  $("auth-view").classList.remove("hidden");
  $("account-area").textContent = "";
});
supabase.auth.onAuthStateChange((_event,session) => {
  if (session?.user && !currentUser) { currentUser = session.user; showApp().catch(e => $("membership-status").textContent = safeMessage(e.message)); }
});
const {data:{session}} = await supabase.auth.getSession();
if (session?.user) { currentUser = session.user; try { await ensureProfile(); await showApp(); } catch(error) { $("auth-message").textContent = safeMessage(error.message); } }
function safeMessage(message="Something went wrong.") {
  return String(message).replace(/\s+/g," ").slice(0,220);
}