const loginForm = document.getElementById("loginForm");
if(loginForm){
  loginForm.addEventListener("submit", function(e){
    e.preventDefault();
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPassword").value;

    if(email === "" || pass === ""){
      alert("Isi semua field dulu!");
      return;
    }
    alert("Login berhasil (simulasi).");
    window.location.href = "index.html";
  });
}

const signupForm = document.getElementById("signupForm");
if(signupForm){
  signupForm.addEventListener("submit", function(e){
    e.preventDefault();
    let name = document.getElementById("signupName").value;
    let email = document.getElementById("signupEmail").value;
    let pass = document.getElementById("signupPassword").value;

    if(name === "" || email === "" || pass === ""){
      alert("Semua field harus diisi!");
      return;
    }
    alert("Akun berhasil dibuat (simulasi).");
    window.location.href = "login.html";
  });
}
