addEventListener("DOMContentLoaded", async function () {
  const urlparam = new URLSearchParams(window.location.search);
  const songID = urlparam.get("id");
  console.log(songID);

  const response = await fetch(
    "https://backend-p1ym.onrender.com/api/songs/" + songID,
  );
  const song = await response.json();
  console.log(song);

  let heading = "";
  heading += `${song.title}`;
  document.querySelector("h1").innerHTML = heading;

  let html = "";
  html += `
    
    <h3>Artist - ${song.artist} </h3>
    <h3>Popularity - ${song.popularity} </h3>
    <h3>Release Date - ${song.releaseDate.substring(0, 10)} </h3>
  
  `;
  document.querySelector("div").innerHTML = html;
});
