let token;

document
  .querySelector("#loginBtn")
  .addEventListener("click", async function () {
    const username = document.querySelector("#username").value;
    const password = document.querySelector("#password").value;
    login(username, password);
  });

document.querySelector("#statusBtn").addEventListener("click", displayStatus);

async function login(username, password) {
  const login_cred = {
    username,
    password,
  };

  const response = await fetch(
    "https://song-backend-ycpr.onrender.com/api/auth",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(login_cred),
    },
  );

  if (response.ok) {
    const tokenResponse = await response.json();
    token = tokenResponse.token;
    uname = tokenResponse.username2;
    auth = tokenResponse.auth;
    console.log(token);

    localStorage.setItem("token", token);
    localStorage.setItem("uname", uname);
    localStorage.setItem("auth", auth);

    window.location.replace("index.html");
  } else {
    document.querySelector("#errorMsg").innerHTML = "Bad username and Password";
  }
}

async function displayStatus() {
  const savedToken = localStorage.getItem("token");

  const response = await fetch(
    "https://song-backend-ycpr.onrender.com/api/status",
    {
      headers: { "x-auth": savedToken },
    },
  );

  if (response.ok) {
    const users = await response.json();
    let html = "";
    for (let user of users) {
      html += `<li>${user.username} - ${user.status}</li>`;
    }
    document.querySelector("ul").innerHTML = html;
  } else {
    document.querySelector("#errorMsg").innerHTML =
      "Log in to see user status.";
  }
}
