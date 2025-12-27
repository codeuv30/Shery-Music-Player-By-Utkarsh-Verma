let songs = [
  {
    songName: "Gal Sun",
    artists: ["Sabat Batin", "Rackstar"],
    url: "./assets/songs/Gal_Sun.mp3",
    image: "./assets/images/Gal%20Sun.webp",
  },

  {
    songName: "9:45",
    artists: ["Prabh Singh", "Jay Trak", "Rooh Sandhu"],
    url: "./assets/songs/9_45 - 320Kbps-(Mr-Jat.in).mp3",
    image: "./assets/images/9_45.webp",
  },
  {
    songName: "Naam Chale",
    artists: ["Vikram Sarkar"],
    url: "./assets/songs/Naam_Chale_1.mp3",
    image: "./assets/images/Naam%20Chale.jpg",
  },
  {
    songName: "Fell For You",
    artists: ["Shubh"],
    url: "./assets/songs/Fell For You.mp3",
    image: "./assets/images/fellforyou.webp",
  },

  {
    songName: "315 (feat. Shinda Kahlon & Jazzy B",
    artists: ["AP Dhillon", "Shinda Kahlon", "Jazzy B"],
    url: "./assets/songs/315 - AP Dhillon.mp3",
    image: "./assets/images/315.webp",
  },

  {
    songName: "Supreme",
    artists: ["Shubh"],
    url: "./assets/songs/Supreme - Shubh.mp3",
    image: "./assets/images/supreme.webp",
  },

  {
    songName: "You And Me",
    artists: ["Shubh"],
    url: "./assets/songs/You And Me - Shubh.mp3",
    image: "./assets/images/youAndMe.webp",
  },

  {
    songName: "Cheques",
    artists: ["Shubh"],
    url: "./assets/songs/Cheques - Shubh.mp3",
    image: "./assets/images/cheques.webp",
  },

  {
    songName: "Aura",
    artists: ["Shubh"],
    url: "./assets/songs/Aura - Shubh.mp3",
    image: "./assets/images/aura.webp",
  },

  {
    songName: "Bandana",
    artists: ["Shubh"],
    url: "./assets/songs/Bandana - Shubh.mp3",
    image: "./assets/images/bandana.webp",
  },

  {
    songName: "STFU",
    artists: ["AP Dhillon", "Shinda Kahlon"],
    url: "./assets/songs/STFU - AP Dhillon.mp3",
    image: "./assets/images/stfu.jpg",
  },

  {
    songName: "Paaro",
    artists: ["Aditya Rikhari"],
    url: "./assets/songs/Paaro(KoshalWorld.Com).mp3",
    image: "./assets/images/paaro.webp",
  },

  {
    songName: "Sahiba",
    artists: ["Aditya Rikhari"],
    url: "./assets/songs/Sahiba(KoshalWorld.Com).mp3",
    image: "./assets/images/sahiba.webp",
  },
];

let audio = new Audio();
let selectedSong = 0;

let allSongs = document.querySelector("#all-songs");
let poster = document.querySelector("#left");
let play = document.querySelector("#play");
let backward = document.querySelector("#backward");
let forward = document.querySelector("#forward");
let progressContainer = document.querySelector(".progress-container");
let progressBar = document.querySelector(".progress");
let ball = document.querySelector(".ball");
let time = document.querySelector(".time h6");

function getSongLength(songUrl, cb) {
  let audio = new Audio(songUrl);
  let length = null;

  audio.addEventListener("loadedmetadata", () => {
    let min = parseInt(audio.duration / 60).toString();
    let sec = (
      parseInt(audio.duration) -
      parseInt(audio.duration / 60) * 60
    ).toString();
    length = `${min}:${sec.length < 2 ? (sec += "0") : sec}`;
    cb(length);
  });
}

function mainFunction() {
  let clutter = "";

  songs.forEach((song, index) => {
    let songArtists = song.artists
      .map((artist) => {
        return artist;
      })
      .join(", ");

    clutter += `
        <div class="song-card" data-index="${index}">
            <div id="part1" data-index="${index}">
              <img
                data-index="${index}"
                src="${song.image}"
                alt=""
              />
              <div class="desc" data-index="${index}">
                <h2 data-index="${index}">${song.songName}</h2>
                <h3 data-index="${index}">${songArtists}</h3>
              </div>
            </div>

            <h6 data-index="${index}" id="time-${index}">00:00</h6>
          </div>
    `;
  });

  allSongs.innerHTML = clutter;

  songs.forEach((song, index) => {
    const timeEl = document.querySelector(`#time-${index}`);

    getSongLength(song.url, (length) => {
      if (timeEl) timeEl.textContent = length;
    });
  });

  audio.src = songs[selectedSong]["url"];
}

allSongs.addEventListener("click", (e) => {
  let index = e.target.dataset.index;
  const { url } = songs[index];

  if (!index) return;

  selectedSong = index;
  mainFunction();
  poster.style.backgroundImage = `url(${songs[index].image})`;
  play.innerHTML = `<i class="ri-pause-fill"></i>`;
  audio.play();
});

mainFunction();

let flag = false;

play.addEventListener("click", () => {
  if (flag) {
    play.innerHTML = `<i class="ri-pause-fill"></i>`;
    flag = !flag;
    audio.play();
    return;
  }

  if (!flag) {
    play.innerHTML = `<i class="ri-play-fill"></i>`;
    flag = !flag;
    audio.pause();
    return;
  }
});

forward.addEventListener("click", () => {
  if (selectedSong + 1 > songs.length - 1) {
    selectedSong = 0;
    audio.src = songs[selectedSong].url;
    play.innerHTML = `<i class="ri-pause-fill"></i>`;
    poster.style.backgroundImage = `url(${songs[selectedSong].image})`;
    flag = !flag;
    return audio.play();
  }

  selectedSong += 1;
  audio.src = songs[selectedSong].url;
  play.innerHTML = `<i class="ri-pause-fill"></i>`;
  poster.style.backgroundImage = `url(${songs[selectedSong].image})`;
  flag = !flag;
  return audio.play();
});

backward.addEventListener("click", () => {
  if (selectedSong - 1 < 0) {
    selectedSong = songs.length - 1;
    audio.src = songs[selectedSong].url;
    play.innerHTML = `<i class="ri-pause-fill"></i>`;
    poster.style.backgroundImage = `url(${songs[selectedSong].image})`;
    flag = !flag;
    return audio.play();
  }

  selectedSong -= 1;
  audio.src = songs[selectedSong].url;
  play.innerHTML = `<i class="ri-pause-fill"></i>`;
  poster.style.backgroundImage = `url(${songs[selectedSong].image})`;
  flag = !flag;
  return audio.play();
});

audio.addEventListener("timeupdate", () => {
  const percent = (audio.currentTime / audio.duration) * 100;
  progressBar.style.width = percent + "%";
  ball.style.right = 0;

  let min = parseInt(audio.duration / 60).toString();
  let sec = (
    parseInt(audio.duration) -
    parseInt(audio.duration / 60) * 60
  ).toString();

  let currentMin = parseInt(audio.currentTime / 60).toString();
  let currentSec = (
    parseInt(audio.currentTime) -
    parseInt(audio.currentTime / 60) * 60
  ).toString();

  time.textContent = `${currentMin < 10 ? `0${currentMin}` : `${currentMin}`}:${
    currentSec < 10 ? `0${currentSec}` : `${currentSec}`
  } / ${min}:${sec.length < 2 ? (sec += "0") : sec}`;
});

progressContainer.addEventListener("click", (e) => {
  const offsetX = e.offsetX;
  const width = progressContainer.clientWidth;

  progressBar.style.width = offsetX + "px";
  ball.style.right = 0;
  audio.currentTime = (offsetX / width) * audio.duration;
});
