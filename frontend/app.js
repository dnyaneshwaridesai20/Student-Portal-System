const API = "http://localhost:5000/api";

let points = 0;

// ================= AUTH =================

function register(){
  fetch(API+"/register",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      username: document.getElementById("u").value,
      password: document.getElementById("p").value
    })
  })
  .then(()=>alert("Registered ✅"));
}

function login(){
  fetch(API+"/login",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      username: document.getElementById("u").value,
      password: document.getElementById("p").value
    })
  })
  .then(res=>{
    if(!res.ok) throw new Error();
    return res.json();
  })
  .then(data=>{
    localStorage.setItem("id",data._id);
    window.location.href = "dashboard.html";
  })
  .catch(()=>{
    alert("Login Failed ❌");
  });
}

function logout(){
  localStorage.clear();
  location="login.html";
}

// ================= TASK =================

function addTask(){
  if(!task.value) return alert("Enter task");

  fetch(API+"/addTask",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      userId:localStorage.getItem("id"),
      task:task.value,
      dueDate:date.value
    })
  }).then(()=>{
    task.value="";
    loadTasks();
  });
}

function loadTasks(){
  fetch(API+"/tasks/"+localStorage.getItem("id"))
  .then(r=>r.json())
  .then(data=>{
    list.innerHTML="";
    showStats(data);

    data.forEach(t=>{
      let li=document.createElement("li");

      li.innerHTML = `
        ${t.task} (${t.status})
        <div>
          <button onclick="done('${t._id}')">✔</button>
          <button onclick="del('${t._id}')">❌</button>
        </div>
      `;

      list.appendChild(li);
    });

    if(typeof drawChart==="function") drawChart(data);
  });
}

function del(id){
  fetch(API+"/deleteTask/"+id,{method:"DELETE"})
  .then(()=>loadTasks());
}

function done(id){
  points += 10;
  document.getElementById("points").innerText = "Points: "+points;

  fetch(API+"/updateTask/"+id,{method:"PUT"})
  .then(()=>loadTasks());
}

// ================= SEARCH =================

function searchTask(){
  let v = search.value.toLowerCase();

  fetch(API+"/tasks/"+localStorage.getItem("id"))
  .then(r=>r.json())
  .then(data=>{
    list.innerHTML="";
    data.filter(x=>x.task.toLowerCase().includes(v))
    .forEach(x=>{
      let li=document.createElement("li");
      li.innerText=x.task;
      list.appendChild(li);
    });
  });
}

// ================= FILTER =================

function filterTask(type){
  fetch(API+"/tasks/"+localStorage.getItem("id"))
  .then(r=>r.json())
  .then(data=>{
    list.innerHTML="";
    data.filter(x=>type==="all" || x.status===type)
    .forEach(x=>{
      let li=document.createElement("li");
      li.innerText=x.task;
      list.appendChild(li);
    });
  });
}

// ================= STATS =================

function showStats(data){
  let total = data.length;
  let completed = data.filter(x=>x.status==="completed").length;

  stats.innerText = `Total: ${total} | Completed: ${completed}`;
}

// ================= FILE UPLOAD =================

function uploadNote(){
  let fileInput = document.getElementById("file");

  if(fileInput.files.length === 0){
    alert("Select file first");
    return;
  }

  let formData = new FormData();
  formData.append("file", fileInput.files[0]);
  formData.append("userId", localStorage.getItem("id"));

  fetch(API+"/uploadNote",{
    method:"POST",
    body:formData
  })
  .then(()=>{
    alert("Uploaded ✅");
    loadNotes();
  });
}

function loadNotes(){
  fetch(API+"/notes/"+localStorage.getItem("id"))
  .then(r=>r.json())
  .then(data=>{
    notes.innerHTML="";

    data.forEach(n=>{
      if(!n.file) return;

      let li=document.createElement("li");

      li.innerHTML = `
      <a href="http://localhost:5000/uploads/${n.file}" target="_blank">
        📄 ${n.file}
      </a>
      `;

      notes.appendChild(li);
    });
  });
}

// ================= AI =================

function askAI(){
  let q = aiQ.value.toLowerCase();

  let res = "Study daily and revise notes.";

  if(q.includes("exam")){
    res = "Practice previous papers and revise important topics.";
  }

  aiRes.innerText = res;
}

// ================= GOAL =================

function saveGoal(){
  localStorage.setItem("goal",goal.value);
  goalShow.innerText = goal.value;
}

// ================= PLANNER =================

function generatePlan(){
  let subject = document.getElementById("subject").value;
  let days = document.getElementById("days").value;

  if(!subject || !days){
    alert("Enter subject & days");
    return;
  }

  let planDiv = document.getElementById("plan");
  planDiv.innerHTML="";

  for(let i=1;i<=days;i++){
    let p=document.createElement("p");
    p.innerText = "Day "+i+": Study "+subject+" - Topic "+i;
    planDiv.appendChild(p);
  }
}

// ================= GRAPH =================

function drawChart(data){
  let completed = data.filter(t=>t.status==="completed").length;
  let pending = data.length - completed;

  new Chart(document.getElementById("chart"), {
    type: 'pie',
    data: {
      labels: ['Completed', 'Pending'],
      datasets: [{
        data: [completed, pending]
      }]
    }
  });
}

// ================= DARK MODE =================

function dark(){
  document.body.classList.toggle("dark");
}

// ================= LOAD =================

window.onload = function(){
  let g = localStorage.getItem("goal");
  if(g) goalShow.innerText = g;

  let p = document.getElementById("points");
  if(p) p.innerText = "Points: "+points;
}