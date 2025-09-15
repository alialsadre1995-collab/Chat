let nickname = "";

function enterChat(){
  nickname = document.getElementById("nickname").value || "ضيف";
  document.getElementById("login").style.display = "none";
  document.getElementById("chat").style.display = "block";
  addMessage("🔔", `مرحبا ${nickname} انضم إلى الغرفة.`);
}

function sendMsg(){
  const msg = document.getElementById("msg").value;
  if(!msg) return;
  addMessage(nickname, msg);
  document.getElementById("msg").value = "";
}

function addMessage(user, text){
  const div = document.createElement("div");
  div.textContent = `${user}: ${text}`;
  document.getElementById("messages").appendChild(div);
}
