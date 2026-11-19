function openRandomLink(){
    const links = [
    "https://criticalmediaproject.org",
    "https://therepproject.org",
    "https://hollywood.colorofchange.org"
    ];
const randomIndex = Math.floor(Math.random() * links.length);
const randomLink = links[randomIndex];

window.open(randomLink, "_blank")
console.log("link:", randomLink);
}
const button = document.querySelector(".button");
button.addEventListener("click", openRandomLink);