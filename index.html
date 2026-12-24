
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>My AI - Your Intelligent Assistant</title>
<script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.10.0/highlight.min.js"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.10.0/styles/github-dark.min.css">

<style>
:root{
--bg:#101116;--side:#171920;--panel:#20232c;--text:#f5f5f7;
--muted:#9296a3;--border:#303440;--accent:#a78bfa;--hover:#292d38;
}
body.light{
--bg:#f7f7f9;--side:#fff;--panel:#ededf2;--text:#202127;
--muted:#777;--border:#dedee5;--hover:#e9e9ef;
}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);
font-family:Inter,system-ui,Arial;height:100dvh;overflow:hidden}
button,input,textarea{font:inherit}
button{cursor:pointer;color:inherit}
.app{display:flex;height:100dvh}
.sidebar{width:270px;background:var(--side);border-right:1px solid var(--border);
display:flex;flex-direction:column;padding:16px;gap:14px;flex-shrink:0}
.logo{font-size:25px;font-weight:800;padding:5px}
.logo span{color:var(--accent)}
.btn{border:1px solid var(--border);background:var(--panel);
padding:11px;border-radius:10px;text-align:left}
.btn:hover,.history-item:hover{background:var(--hover)}
.search{padding:11px;background:var(--bg);border:1px solid var(--border);
border-radius:10px;color:var(--text);outline:none;width:100%}
.history{overflow:auto;flex:1}
.history-item{padding:11px;border-radius:9px;display:flex;
align-items:center;gap:8px;font-size:13px;cursor:pointer}
.history-item.active{background:var(--hover)}
.history-item span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}
.del{background:none;border:0;color:var(--muted)}
.bottom{border-top:1px solid var(--border);padding-top:12px;display:grid;gap:7px}
.profile{display:flex;align-items:center;gap:10px;padding:9px}
.avatar{width:34px;height:34px;background:var(--panel);
border-radius:50%;display:grid;place-items:center}
.profile-info{font-size:13px;flex:1}
.profile-info small{display:block;color:var(--muted)}
.main{flex:1;display:flex;flex-direction:column;min-width:0}
.top{height:62px;border-bottom:1px solid var(--border);
display:flex;align-items:center;justify-content:space-between;padding:0 20px}
.top-left,.top-right{display:flex;align-items:center;gap:10px}
.icon{background:none;border:0;padding:9px;border-radius:9px;font-size:18px}
.icon:hover{background:var(--hover)}
.model{font-size:15px;font-weight:700}
.messages{flex:1;overflow:auto;padding:24px 18px}
.inner{max-width:820px;margin:auto}
.welcome{text-align:center;margin:11vh auto 30px}
.welcome h1{font-size:36px;letter-spacing:-1.5px}
.gradient{background:linear-gradient(90deg,#a78bfa,#60a5fa);
color:transparent;background-clip:text}
.welcome p{color:var(--muted)}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:650px;margin:auto}
.card{padding:17px;background:var(--side);border:1px solid var(--border);
border-radius:13px;text-align:left}
.card:hover{background:var(--hover)}
.card small{display:block;color:var(--muted);margin-top:6px}
.message{display:flex;gap:13px;margin:28px 0;line-height:1.75}
.message-avatar{width:33px;height:33px;flex-shrink:0;background:var(--panel);
border-radius:10px;display:grid;place-items:center}
.message-body{flex:1;min-width:0;overflow-wrap:anywhere}
.message-body pre{background:#10131a;padding:16px;border-radius:12px;overflow:auto}
.message-body code{font-family:monospace;font-size:13px}
.message-body :not(pre)>code{background:var(--panel);padding:3px 5px;border-radius:5px}
.message-body img{max-width:100%;border-radius:10px}
.user-text{display:inline-block;background:var(--panel);
padding:12px 16px;border-radius:15px;white-space:pre-wrap}
.actions{display:flex;gap:5px;margin-top:9px;flex-wrap:wrap}
.action{background:none;border:0;color:var(--muted);padding:6px;font-size:12px}
.action:hover{background:var(--hover);border-radius:6px}
.composer-wrap{padding:10px 18px 15px}
.composer{max-width:820px;margin:auto;background:var(--side);
border:1px solid var(--border);border-radius:19px;padding:12px}
#prompt{width:100%;min-height:55px;max-height:180px;resize:none;
background:transparent;border:0;outline:0;color:var(--text);
padding:8px;font-size:15px}
.composer-bottom{display:flex;align-items:center;justify-content:space-between}
.tools{display:flex;align-items:center;gap:5px}
.send{border:0;background:var(--accent);color:#171321;
padding:10px 17px;border-radius:10px;font-weight:bold}
.send:disabled{opacity:.5}
#stop{display:none;background:#dc5555;color:white}
.preview{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:7px}
.file-chip{padding:7px;background:var(--panel);border-radius:8px;font-size:12px}
.hint{text-align:center;color:var(--muted);font-size:11px;margin-top:9px}
#files{display:none}
.modal{position:fixed;inset:0;background:#000b;display:none;
align-items:center;justify-content:center;z-index:100;padding:15px}
.auth-box{width:min(420px,100%);background:var(--side);
border:1px solid var(--border);padding:28px;border-radius:20px}
.auth-box h2{text-align:center;font-size:27px}
.auth-box p{text-align:center;color:var(--muted);font-size:13px}
.auth-box input{width:100%;padding:13px;background:var(--bg);
border:1px solid var(--border);color:var(--text);border-radius:9px;margin:7px 0 13px}
.auth-box label{font-size:12px;color:var(--muted)}
.auth-btn{width:100%;padding:13px;background:var(--accent);
border:0;border-radius:10px;color:#171321;font-weight:bold;margin:6px 0}
.auth-secondary{width:100%;padding:12px;background:var(--panel);
border:1px solid var(--border);border-radius:10px;margin-top:7px}
.auth-error{color:#ef7777;font-size:12px;text-align:center;min-height:18px}
#filePreview img{height:55px;border-radius:7px}
@media(max-width:700px){
.sidebar{position:fixed;z-index:30;left:-280px;top:0;bottom:0;transition:.2s}
.sidebar.open{left:0}
.top{padding:0 10px}
.messages{padding:14px 10px}
.composer-wrap{padding:8px}
.welcome h1{font-size:27px}
.cards{grid-template-columns:1fr}
}
</style>
</head>

<body>
<div class="app">

<aside class="sidebar" id="sidebar">
 <div class="logo">✦ <span>My</span> AI</div>
 <button class="btn" onclick="newChat()">＋ New Chat</button>
 <input class="search" id="search" placeholder="⌕ Search conversations" oninput="renderHistory()">
 <div style="font-size:11px;color:var(--muted)">CHAT HISTORY</div>
 <div class="history" id="history"></div>
 <div class="bottom">
  <button class="btn" onclick="toggleTheme()">◐ Appearance</button>
  <button class="btn" onclick="exportChat()">⇩ Export Chat</button>
  <button class="btn" onclick="authModal()">♙ Login / Signup</button>
  <div class="profile">
   <div class="avatar">👤</div>
   <div class="profile-info" id="profileName">Guest User<small>Guest Mode</small></div>
  </div>
  <button class="btn" id="logout" style="display:none" onclick="logout()">↪ Logout</button>
 </div>
</aside>

<main class="main">
 <header class="top">
  <div class="top-left">
   <button class="icon" onclick="toggleSidebar()">☰</button>
   <div class="model">My AI <span style="color:var(--muted);font-weight:400"> · Assistant</span></div>
  </div>
  <div class="top-right">
   <button class="icon" onclick="newChat()">＋</button>
   <button class="icon" onclick="toggleTheme()">◐</button>
   <button class="icon" onclick="authModal()">♙</button>
  </div>
 </header>

 <section class="messages" id="messages">
  <div class="inner" id="content">
   <div class="welcome">
    <h1>Hello, <span class="gradient">How can I help?</span></h1>
    <p>Your personal AI assistant. Ask me anything.</p>
   </div>
   <div class="cards">
    <button class="card" onclick="suggest('Explain artificial intelligence simply')">💡 Learn Something<small>Understand any topic</small></button>
    <button class="card" onclick="suggest('Write a professional email')">✍️ Writing<small>Create amazing content</small></button>
    <button class="card" onclick="suggest('Write a responsive HTML website')">💻 Coding<small>Build your ideas</small></button>
    <button class="card" onclick="suggest('Give me 10 creative ideas')">🚀 Ideas<small>Explore possibilities</small></button>
   </div>
  </div>
 </section>

 <div class="composer-wrap">
  <div class="composer">
   <div class="preview" id="filePreview"></div>
   <textarea id="prompt" placeholder="Message My AI..." rows="2"></textarea>
   <div class="composer-bottom">
    <div class="tools">
     <button class="icon" onclick="document.getElementById('files').click()">＋</button>
     <input type="file" id="files" multiple accept="image/*,.txt,.csv,.json,.pdf,.doc,.docx" onchange="addFiles(event)">
     <button class="icon" onclick="voiceInput()">🎤</button>
     <button class="icon" onclick="readLast()">🔊</button>
    </div>
    <div class="tools">
     <button class="icon" id="stop" onclick="stopAI()">■</button>
     <button class="send" id="send" onclick="sendMessage()">↑ Send</button>
    </div>
   </div>
  </div>
  <div class="hint">My AI can make mistakes. Check important information.</div>
 </div>
</main>
</div>

<!-- LOGIN MODAL -->
<div class="modal" id="authModal">
 <div class="auth-box">
  <h2>✦ Welcome to My AI</h2>
  <p>Login or create an account to save your conversations.</p>
  <div style="display:flex;gap:8px">
   <button class="auth-secondary" onclick="setAuthMode('login')">Login</button>
   <button class="auth-secondary" onclick="setAuthMode('signup')">Sign Up</button>
  </div>
  <form id="authForm">
   <div id="nameField" style="display:none">
    <label>Full Name</label>
    <input id="authName" placeholder="Your name">
   </div>
   <label>Email Address</label>
   <input id="authEmail" type="email" required placeholder="you@example.com">
   <label>Password</label>
   <input id="authPassword" type="password" required minlength="8" placeholder="Minimum 8 characters">
   <div class="auth-error" id="authError"></div>
   <button class="auth-btn" id="authSubmit">Login</button>
  </form>
  <button class="auth-secondary" onclick="closeAuth()">Continue as Guest</button>
  <p style="font-size:11px">Your account data is stored securely on the server.</p>
 </div>
</div>

<script>
const API="/api";
let user=null;
let chats=[];
let currentId=null;
let controller=null;
let files=[];
let authMode="login";
let guestKey="myai_guest_chats";

function uid(){return crypto.randomUUID()}

function toggleSidebar(){
 document.getElementById("sidebar").classList.toggle("open");
}

function toggleTheme(){
 document.body.classList.toggle("light");
 localStorage.setItem("theme",
 document.body.classList.contains("light")?"light":"dark");
}

if(localStorage.getItem("theme")==="light")
 document.body.classList.add("light");

async function api(path,options={}){
 const res=await fetch(API+path,{
  credentials:"include",
  ...options,
  headers:{
   ...(options.body?{"Content-Type":"application/json"}:{}),
   ...options.headers
  }
 });
 const data=await res.json();
 if(!res.ok)throw new Error(data.error||"Request failed");
 return data;
}

async function checkUser(){
 try{
  const data=await api("/auth/me");
  user=data.user;
 }catch(e){user=null}
 updateProfile();

 if(user){
  await loadServerChats();
 }else{
  chats=JSON.parse(localStorage.getItem(guestKey)||"[]");
  renderHistory();
  if(chats.length)openChat(chats[0].id);
  else newChat();
 }
}

function updateProfile(){
 document.getElementById("profileName").innerHTML=user
 ?`${escapeHTML(user.name)}<small>${escapeHTML(user.email)}</small>`
 :"Guest User<small>Guest Mode</small>";
 document.getElementById("logout").style.display=user?"block":"none";
}

function authModal(){
 document.getElementById("authModal").style.display="flex";
}
function closeAuth(){
 document.getElementById("authModal").style.display="none";
}
function setAuthMode(mode){
 authMode=mode;
 document.getElementById("nameField").style.display=mode==="signup"?"block":"none";
 document.getElementById("authSubmit").textContent=mode==="signup"?"Create Account":"Login";
 document.getElementById("authError").textContent="";
}

document.getElementById("authForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const error=document.getElementById("authError");
 const button=document.getElementById("authSubmit");
 button.disabled=true;
 error.textContent="Please wait...";
 try{
  const body={
   email:document.getElementById("authEmail").value.trim(),
   password:document.getElementById("authPassword").value
  };
  if(authMode==="signup")
   body.name=document.getElementById("authName").value.trim();

  const data=await api("/auth/"+authMode,{
   method:"POST",body:JSON.stringify(body)
  });
  user=data.user;
  closeAuth();
  updateProfile();
  await loadServerChats();
 }catch(err){
  error.textContent=err.message;
 }finally{button.disabled=false}
});

async function logout(){
 if(!confirm("Are you sure you want to logout?"))return;
 try{await api("/auth/logout",{method:"POST"})}catch(e){}
 user=null;
 chats=JSON.parse(localStorage.getItem(guestKey)||"[]");
 currentId=null;
 updateProfile();
 renderHistory();
 newChat();
}

async function loadServerChats(){
 try{
  const data=await api("/chats");
  chats=data.chats.map(c=>({...c,messages:[]}));
  renderHistory();
  if(chats.length)await openChat(chats[0].id);
  else newChat();
 }catch(e){alert(e.message)}
}

async function saveChat(){
 const chat=chats.find(c=>c.id===currentId);
 if(!chat)return;
 if(user){
  await api("/chats/"+chat.id,{
   method:"PUT",
   body:JSON.stringify({
    title:chat.title,
    messages:chat.messages
   })
  });
 }else{
  localStorage.setItem(guestKey,JSON.stringify(chats));
 }
 renderHistory();
}

async function newChat(){
 currentId=uid();
 chats.unshift({id:currentId,title:"New Chat",messages:[]});
 if(!user)localStorage.setItem(guestKey,JSON.stringify(chats));
 renderHistory();
 renderMessages();
 document.getElementById("prompt").focus();
 document.getElementById("sidebar").classList.remove("open");
}

async function openChat(id){
 currentId=id;
 let chat=chats.find(c=>c.id===id);
 if(user && chat && !chat.messages.length){
  try{
   const data=await api("/chats/"+id);
   chat=data.chat;
   chats=chats.map(c=>c.id===id?chat:c);
  }catch(e){alert(e.message)}
 }
 renderHistory();
 renderMessages();
 document.getElementById("sidebar").classList.remove("open");
}

async function deleteChat(id,e){
 e.stopPropagation();
 if(!confirm("Delete this chat?"))return;
 if(user){
  try{await api("/chats/"+id,{method:"DELETE"})}
  catch(err){alert(err.message);return}
 }
 chats=chats.filter(c=>c.id!==id);
 if(!user)localStorage.setItem(guestKey,JSON.stringify(chats));
 if(currentId===id)currentId=null;
 renderHistory();
 if(!currentId) newChat();
}

function renderHistory(){
 const root=document.getElementById("history");
 root.innerHTML="";
 const q=document.getElementById("search").value.toLowerCase();
 chats.filter(c=>(c.title||"").toLowerCase().includes(q)).forEach(c=>{
  const item=document.createElement("div");
  item.className="history-item "+(currentId===c.id?"active":"");
  const name=document.createElement("span");
  name.textContent="▤ "+c.title;
  name.onclick=()=>openChat(c.id);
  const del=document.createElement("button");
  del.className="del";del.textContent="×";
  del.onclick=e=>deleteChat(c.id,e);
  item.append(name,del);root.append(item);
 });
}

function escapeHTML(s){
 return String(s).replace(/[&<>"']/g,c=>({
 "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
 })[c]);
}

function renderMessages(){
 const root=document.getElementById("content");
 root.innerHTML="";
 const chat=chats.find(c=>c.id===currentId);
 if(!chat||!chat.messages?.length){
  root.innerHTML=`
  <div class="welcome"><h1>Hello, <span class="gradient">How can I help?</span></h1>
  <p>Your personal AI assistant. Ask me anything.</p></div>
  <div class="cards">
  <button class="card" onclick="suggest('Explain artificial intelligence simply')">💡 Learn Something<small>Understand any topic</small></button>
  <button class="card" onclick="suggest('Write a professional email')">✍️ Writing<small>Create amazing content</small></button>
  <button class="card" onclick="suggest('Write a responsive website')">💻 Coding<small>Build your ideas</small></button>
  <button class="card" onclick="suggest('Give me creative ideas')">🚀 Ideas<small>Explore possibilities</small></button>
  </div>`;
  return;
 }
 chat.messages.forEach((m,i)=>appendMessage(m.role,m.content,i));
}

function appendMessage(role,content,index){
 const row=document.createElement("div");
 row.className="message";
 const avatar=document.createElement("div");
 avatar.className="message-avatar";
 avatar.textContent=role==="user"?"👤":"✦";
 const body=document.createElement("div");
 body.className="message-body";
 const text=document.createElement("div");

 if(role==="user"){
  text.className="user-text";text.textContent=content;
 }else{
  text.innerHTML=marked.parse(content||"");
  text.querySelectorAll("pre code").forEach(el=>hljs.highlightElement(el));
 }
 body.append(text);

 if(role==="assistant"){
  const actions=document.createElement("div");
  actions.className="actions";
  const copy=document.createElement("button");
  copy.className="action";copy.textContent="▢ Copy";
  copy.onclick=()=>navigator.clipboard.writeText(content);
  const speak=document.createElement("button");
  speak.className="action";speak.textContent="🔊 Read";
  speak.onclick=()=>speakText(content);
  const regen=document.createElement("button");
  regen.className="action";regen.textContent="↻ Regenerate";
  regen.onclick=()=>regenerate(index);
  actions.append(copy,speak,regen);
  body.append(actions);
 }
 row.append(avatar,body);
 document.getElementById("content").append(row);
 document.getElementById("messages").scrollTop=
 document.getElementById("messages").scrollHeight;
}

function suggest(text){
 document.getElementById("prompt").value=text;
 sendMessage();
}

async function addFiles(event){
 for(const file of event.target.files){
  if(file.size>10*1024*1024){alert(file.name+" is too large");continue}
  let data="";
  if(file.type.startsWith("image/")){
   data=await new Promise(resolve=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.readAsDataURL(file);
   });
  }else if(["text/plain","text/csv","application/json"].includes(file.type)){
   data=await file.text();
  }
  files.push({name:file.name,type:file.type,data});
 }
 renderFiles();event.target.value="";
}

function renderFiles(){
 const root=document.getElementById("filePreview");
 root.innerHTML="";
 files.forEach((f,i)=>{
  const chip=document.createElement("span");
  chip.className="file-chip";
  chip.textContent="📎 "+f.name+" ";
  const x=document.createElement("button");
  x.textContent="×";x.className="action";
  x.onclick=()=>{files.splice(i,1);renderFiles()};
  chip.append(x);root.append(chip);
 });
}

async function sendMessage(retry=false){
 if(controller)return;
 const input=document.getElementById("prompt");
 const question=retry?lastQuestion:input.value.trim();
 if(!question&&!files.length)return;

 if(!currentId)await newChat();
 let chat=chats.find(c=>c.id===currentId);

 const attachments=retry?[]:files;
 const previous=[...chat.messages];

 if(!retry){
  chat.messages.push({role:"user",content:question});
  if(chat.title==="New Chat")
   chat.title=question.slice(0,35)||"Uploaded files";
  input.value="";
  input.style.height="55px";
  files=[];renderFiles();
 }else{
  chat.messages=chat.messages.slice(0,-1);
 }

 lastQuestion=question;
 renderHistory();renderMessages();

 const body={
  chatId:chat.id,
  message:question,
  messages:retry?previous.slice(0,-1):previous,
  attachments
 };

 controller=new AbortController();
 document.getElementById("send").disabled=true;
 document.getElementById("stop").style.display="inline-block";

 const answer={role:"assistant",content:""};
 chat.messages.push(answer);
 appendMessage("assistant","Thinking...",chat.messages.length-1);

 try{
  const response=await fetch(API+"/chat",{
   method:"POST",
   credentials:"include",
   headers:{"Content-Type":"application/json"},
   body:JSON.stringify(body),
   signal:controller.signal
  });

  if(!response.ok){
   const err=await response.json();
   throw new Error(err.error||"AI request failed");
  }

  if(!response.body)throw new Error("Streaming unavailable");

  const reader=response.body.getReader();
  const decoder=new TextDecoder();
  let buffer="";

  while(true){
   const {value,done}=await reader.read();
   if(done)break;
   buffer+=decoder.decode(value,{stream:true});
   const lines=buffer.split("\n");
   buffer=lines.pop()||"";
   for(const line of lines){
    if(!line.startsWith("data:"))continue;
    const raw=line.slice(5).trim();
    if(!raw||raw==="[DONE]")continue;
    const data=JSON.parse(raw);
    if(data.delta)answer.content+=data.delta;
    if(data.error)throw new Error(data.error);
    refreshAnswer(answer);
   }
  }
  renderMessages();
 }catch(e){
  if(e.name==="AbortError"){
   answer.content+="\n\n*Generation stopped.*";
  }else{
   answer.content="⚠️ "+e.message;
  }
  renderMessages();
 }finally{
  controller=null;
  document.getElementById("send").disabled=false;
  document.getElementById("stop").style.display="none";
  try{await saveChat()}catch(e){console.error(e)}
 }
}

function refreshAnswer(answer){
 const rows=document.querySelectorAll(".message");
 const last=rows[rows.length-1];
 if(!last)return;
 const body=last.querySelector(".message-body");
 if(!body)return;
 const text=body.querySelector("div");
 text.innerHTML=marked.parse(answer.content||"");
 text.querySelectorAll("pre code").forEach(el=>hljs.highlightElement(el));
 document.getElementById("messages").scrollTop=
 document.getElementById("messages").scrollHeight;
}

let lastQuestion="";

async function regenerate(index){
 if(controller)return;
 const chat=chats.find(c=>c.id===currentId);
 if(!chat)return;
 const previous=chat.messages.slice(0,index);
 const userMessage=[...previous].reverse().find(m=>m.role==="user");
 if(!userMessage)return;
 lastQuestion=userMessage.content;
 chat.messages=previous;
 renderMessages();
 await sendMessage(true);
}

function stopAI(){
 if(controller)controller.abort();
}

function voiceInput(){
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Speech){alert("Voice input not supported");return}
 const recognition=new Speech();
 recognition.lang="en-IN";
 recognition.onresult=e=>{
  document.getElementById("prompt").value=
  Array.from(e.results).map(r=>r[0].transcript).join("");
 };
 recognition.start();
}

function speakText(text){
 speechSynthesis.cancel();
 const utterance=new SpeechSynthesisUtterance(
  text.replace(/```[\s\S]*?```/g,"code block")
 );
 utterance.lang="en-IN";
 speechSynthesis.speak(utterance);
}
function readLast(){
 const chat=chats.find(c=>c.id===currentId);
 const answer=chat?.messages.slice().reverse().find(m=>m.role==="assistant");
 if(answer)speakText(answer.content);
}

function exportChat(){
 const chat=chats.find(c=>c.id===currentId);
 if(!chat)return alert("No chat selected");
 const text=chat.messages.map(m=>m.role.toUpperCase()+":\n"+m.content).join("\n\n");
 const url=URL.createObjectURL(new Blob([text],{type:"text/plain"}));
 const a=document.createElement("a");
 a.href=url;a.download="my-ai-chat.txt";a.click();
 URL.revokeObjectURL(url);
}

document.getElementById("prompt").addEventListener("keydown",e=>{
 if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage()}
});
document.getElementById("prompt").addEventListener("input",e=>{
 e.target.style.height="auto";
 e.target.style.height=Math.min(e.target.scrollHeight,180)+"px";
});

checkUser();
</script>
</body>
</html>
