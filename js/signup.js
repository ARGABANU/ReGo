// Inisialisasi Parse
Parse.initialize("IpmWSIZjcHrB4Cp0WOYYYWH0u33JeEZfTxTnT70M");
Parse.serverURL = "https://parseapi.back4app.com/";

document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const user = new Parse.User();
    user.set("username", email);
    user.set("password", password);
    user.set("email", email);
    user.set("name", name);
    user.set("kredit", 0);

    await user.signUp();

    alert("Akun berhasil dibuat! Silakan login.");
    window.location.href = "login.html";
  } catch (err) {
    alert(err.message || "Signup gagal");
    console.error(err);
  }
});
