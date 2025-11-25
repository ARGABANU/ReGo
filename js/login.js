// Inisialisasi Parse
Parse.initialize("IpmWSIZjcHrB4Cp0WOYYYWH0u33JeEZfTxTnT70M");
Parse.serverURL = "https://parseapi.back4app.com/";

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const user = await Parse.User.logIn(email, password);

    // simpan session & data user
    localStorage.setItem("user", JSON.stringify(user.toJSON()));

    // redirect
    window.location.href = "index.html"; // ganti sesuai halaman lobby
  } catch (err) {
    alert(err.message || "Login gagal");
    console.error(err);
  }
});
