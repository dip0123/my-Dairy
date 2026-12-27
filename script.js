// EDIT YOUR LETTERS HERE.
// photos: [] means no photos.
// Add one path for a single photo, or several paths for a small gallery.
// Put your image files in the "images" folder beside index.html.
const letters = [
  {
    title: "i do some mistake",
    message: "Hey Dear❤️,sorry for everything 🫶, ami jani na ami kano sorry bolchi but amar valo lage💕, tor samne matha namate, tor sathe somoy katate, alwas tor bokbok sunte (sorry for bokbok🙃). Right now i wnat to stay beside you🥺, also want to spend lots of time with you and wanted to be your personal jini🧞. i miss you so much evryday everynight🥺,i don't immagin anything without you. can i be your slave??🙇 ♡",
    photos: ["slave.jpeg"]
  },
  {
    title: "somthing i want or not",
    message: "ami always chaibo tui jano aii vabee haste thakish🥰. but amar na majhe majhe khub karap lage kokhono kokhono ami intentionally ba unintentionally toke kadiye feli 😔 ba tui kono reason niye kede felish amar kintu khub kharap lage🥲 but oii time jokhon tui amak joriye dhorish😶‍🌫️ that's one of the best satisfying thing for my life😌. Can i get unlimited hug for life time?? 💕",
    photos: ["colag.jpeg"]
  },
  {
    title: "i miss u so much",
    message: "Akta Sotti kotha Bolchi. agar tumse din me akbar bat na ho to, bechaini si hoti he ,aysha lagta he kuch to kho gaya he... Then When You Call Me, Thats the Moment When my Bodey Gets soul back again that's why i ask you can i get my soul forever?? ♡",
    photos: ["dear.jpeg"]
  },
  {
    title: "Morning and Night Wishes",
    message: "I Want to start My day to watch your face🪞 then i want a elaichi tea from your hand☕.after office or work i need a huge hug🫂 for a long time. Then i want you place your head on my arms and i listen 😌you and try to feel your breath🫠. if some one created this as infinite loop where time will be stop⏳. Can i Go inside the loop ?? ♡",
    photos: ["morning1.jpeg", "sukun.jpeg"]
  },
  {
    title: "last night tought",
    message: "hay dear🥰,i write this section on 27 decembar 11:30pm,⏳ right now i want to cry😭 i don't know why khub khatap lagche 😭, after watching your injury🩹 amar vitor ta kamon lagchilo ami bole bojhate parbo na😩 jani sunte aktu kamon lagche but tao bolchi amar khub mon hochilo just ghum theke uthe akta train dhore chole jai tor kache 😩. i really want to spend time with you right now, Hey Doremon can you give me your anywhere door🚪 please.  can you Stay with me like that and can i hold your hands forever?? ♡",
    photos: ["stay.jpeg", "smile.jpeg"]
    
  },
  {
    title: "Jokhon amar lojja lage",
    message: "please! Don't Do😘 Don't Do...💋 sobar samne bose achi, amar kintu khub lojja lage, but moner vitore to laddu fote. But i love it, i need  this every day, can i.....😘?? ♡",
    photos: ["sleep.jpeg","shem.jpeg"]
  }
];

const screens = [...document.querySelectorAll(".screen")];
function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
}

document.getElementById("startBtn").addEventListener("click", () => showScreen("letters"));
document.getElementById("backWelcome").addEventListener("click", () => showScreen("welcome"));
document.getElementById("backLetters").addEventListener("click", () => showScreen("letters"));

const grid = document.getElementById("envelopeGrid");
const photoArea = document.getElementById("letterPhotos");

letters.forEach(letter => {
  const button = document.createElement("button");
  button.className = "envelope";
  button.type = "button";
  button.innerHTML = `<span class="envelope-shape"></span><span>Open when<br>${letter.title}</span>`;

  button.addEventListener("click", () => {
    document.getElementById("letterEyebrow").textContent = "A LITTLE LETTER FOR YOU";
    document.getElementById("letterTitle").textContent = `Open when ${letter.title}`;
    document.getElementById("letterMessage").textContent = letter.message;

    // Clear the previous letter's photos before showing this letter's photos.
    photoArea.replaceChildren();

    // One photo displays as a single image; multiple photos become a gallery grid.
    if (letter.photos && letter.photos.length > 0) {
      photoArea.classList.toggle("gallery", letter.photos.length > 1);

      letter.photos.forEach((photoPath, index) => {
        const image = document.createElement("img");
        image.src = photoPath;
        image.alt = `Memory ${index + 1} for ${letter.title}`;
        image.loading = "lazy";
        image.onerror = () => {
          image.classList.add("image-missing");
          image.alt = `Photo not found: ${photoPath}`;
        };
        photoArea.appendChild(image);
      });
    } else {
      photoArea.classList.remove("gallery");
    }

    showScreen("letterView");
  });

  grid.appendChild(button);
});
