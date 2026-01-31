const wrapper = document.querySelector(".container");
const musicImg = wrapper.querySelector(".img-area img");
const musicName = wrapper.querySelector(".song-details .name");
const musicArtist = wrapper.querySelector(".song-details .artist");
const playPauseBtn = wrapper.querySelector(".play-pause");
const prevBtn = wrapper.querySelector("#prev");
const nextBtn = wrapper.querySelector("#next");
const mainAudio = wrapper.querySelector("#main-audio");
const progressArea = wrapper.querySelector(".progress-area");
const progressBar = progressArea.querySelector(".progress-bar");
const musicList = document.querySelector(".music-list");
const moreMusicBtn = wrapper.querySelector("#more-music");
const closemoreMusic = musicList.querySelector("#close");
const expandBtn = wrapper.querySelector(".expand-icon");
const moreBtn = wrapper.querySelector(".more-icon");

let allMusic = [
    {
        name: "Future Pulse",
        artist: "SoundHelix Corp",
        img: "assets/images/cover.png",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        name: "Night Drive",
        artist: "Synth Runner",
        img: "assets/images/cover.png",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
    },
    {
        name: "Neon Horizon",
        artist: "Cyber Dreams",
        img: "assets/images/cover.png",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3"
    },
    {
        name: "Echoes of Time",
        artist: "Digital Mind",
        img: "assets/images/cover.png",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    }
];

let musicIndex = 1;
let isMusicPaused = true;

window.addEventListener("load", () => {
    loadMusic(musicIndex);
    playingSong();
});

function loadMusic(indexNumb) {
    musicName.innerText = allMusic[indexNumb - 1].name;
    musicArtist.innerText = allMusic[indexNumb - 1].artist;
    musicImg.src = allMusic[indexNumb - 1].img;
    mainAudio.src = allMusic[indexNumb - 1].src;
}

function playMusic() {
    wrapper.classList.add("paused");
    playPauseBtn.querySelector("i").classList.remove('fa-play');
    playPauseBtn.querySelector("i").classList.add('fa-pause');
    mainAudio.play();
}

function pauseMusic() {
    wrapper.classList.remove("paused");
    playPauseBtn.querySelector("i").classList.remove('fa-pause');
    playPauseBtn.querySelector("i").classList.add('fa-play');
    mainAudio.pause();
}

playPauseBtn.addEventListener("click", () => {
    const isMusicPlay = wrapper.classList.contains("paused");
    isMusicPlay ? pauseMusic() : playMusic();
});

prevBtn.addEventListener("click", () => {
    prevMusic();
});

nextBtn.addEventListener("click", () => {
    nextMusic();
});

expandBtn.addEventListener("click", () => {
    musicList.classList.toggle("show");
});

moreBtn.addEventListener("click", () => {
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    document.documentElement.style.setProperty('--primary', '#' + randomColor);
    const randomColor2 = Math.floor(Math.random() * 16777215).toString(16);
    document.documentElement.style.setProperty('--secondary', '#' + randomColor2);
});

function nextMusic() {
    musicIndex++;
    musicIndex > allMusic.length ? musicIndex = 1 : musicIndex = musicIndex;
    loadMusic(musicIndex);
    playMusic();
    playingSong();
}

function prevMusic() {
    musicIndex--;
    musicIndex < 1 ? musicIndex = allMusic.length : musicIndex = musicIndex;
    loadMusic(musicIndex);
    playMusic();
    playingSong();
}

mainAudio.addEventListener("timeupdate", (e) => {
    const currentTime = e.target.currentTime;
    const duration = e.target.duration;
    if (!isNaN(duration)) {
        let progressWidth = (currentTime / duration) * 100;
        progressBar.style.width = `${progressWidth}%`;

        let musicCurrentTime = wrapper.querySelector(".current-time"),
            musicDuartion = wrapper.querySelector(".max-duration");

        let currentMin = Math.floor(currentTime / 60);
        let currentSec = Math.floor(currentTime % 60);
        if (currentSec < 10) {
            currentSec = `0${currentSec}`;
        }
        musicCurrentTime.innerText = `${currentMin}:${currentSec}`;
    }
});

mainAudio.addEventListener("loadeddata", () => {
    let musicDuartion = wrapper.querySelector(".max-duration");
    let mainAdDuration = mainAudio.duration;
    let totalMin = Math.floor(mainAdDuration / 60);
    let totalSec = Math.floor(mainAdDuration % 60);
    if (totalSec < 10) {
        totalSec = `0${totalSec}`;
    }
    musicDuartion.innerText = `${totalMin}:${totalSec}`;
});

progressArea.addEventListener("click", (e) => {
    let progressWidth = progressArea.clientWidth;
    let clickedOffsetX = e.offsetX;
    let songDuration = mainAudio.duration;

    mainAudio.currentTime = (clickedOffsetX / progressWidth) * songDuration;
    playMusic();
});

const repeatBtn = wrapper.querySelector("#repeat-plist");
repeatBtn.addEventListener("click", () => {
    let getText = repeatBtn.getAttribute("title");
    switch (getText) {
        case "Playlist looped":
            repeatBtn.setAttribute("title", "Song looped");
            repeatBtn.className = "material-icons fa-solid fa-clock-rotate-left";
            break;
        case "Song looped":
            repeatBtn.setAttribute("title", "Playback shuffled");
            repeatBtn.className = "material-icons fa-solid fa-shuffle";
            break;
        case "Playback shuffled":
            repeatBtn.setAttribute("title", "Playlist looped");
            repeatBtn.className = "material-icons fa-solid fa-repeat";
            break;
    }
});

mainAudio.addEventListener("ended", () => {
    let getText = repeatBtn.getAttribute("title");
    switch (getText) {
        case "Playlist looped":
            nextMusic();
            break;
        case "Song looped":
            mainAudio.currentTime = 0;
            loadMusic(musicIndex);
            playMusic();
            break;
        case "Playback shuffled":
            let randIndex = Math.floor((Math.random() * allMusic.length) + 1);
            do {
                randIndex = Math.floor((Math.random() * allMusic.length) + 1);
            } while (musicIndex == randIndex);
            musicIndex = randIndex;
            loadMusic(musicIndex);
            playMusic();
            playingSong();
            break;
    }
});

moreMusicBtn.addEventListener("click", () => {
    musicList.classList.toggle("show");
});
closemoreMusic.addEventListener("click", () => {
    moreMusicBtn.click();
});

const ulTag = musicList.querySelector("ul");

for (let i = 0; i < allMusic.length; i++) {
    let liTag = `<li li-index="${i + 1}">
                <div class="row">
                  <span>${allMusic[i].name}</span>
                  <p>${allMusic[i].artist}</p>
                </div>
                <span class="audio-duration">3:40</span> 
              </li>`;
    ulTag.insertAdjacentHTML("beforeend", liTag);
}

const allLiTags = ulTag.querySelectorAll("li");
allLiTags.forEach(li => {
    li.addEventListener("click", function () {
        let getLiIndex = this.getAttribute("li-index");
        musicIndex = parseInt(getLiIndex);
        loadMusic(musicIndex);
        playMusic();
        playingSong();
    });
});

function playingSong() {
    const allLi = ulTag.querySelectorAll("li");

    for (let j = 0; j < allLi.length; j++) {
        let audioTag = allLi[j].querySelector(".audio-duration");

        if (allLi[j].classList.contains("playing")) {
            allLi[j].classList.remove("playing");
            audioTag.innerText = "3:40";
        }

        if (allLi[j].getAttribute("li-index") == musicIndex) {
            allLi[j].classList.add("playing");
            audioTag.innerText = "Playing";
        }
    }
}

const volumeSlider = document.querySelector("#volume-slider");
const volumeIcon = document.querySelector("#volume-icon");
const volumeProgress = document.querySelector(".volume-progress");

mainAudio.volume = 1;
volumeProgress.style.width = "100%";

volumeSlider.addEventListener("input", () => {
    mainAudio.volume = volumeSlider.value / 100;
    volumeProgress.style.width = `${volumeSlider.value}%`;

    if (volumeSlider.value == 0) {
        volumeIcon.className = "fa-solid fa-volume-xmark";
    } else if (volumeSlider.value < 50) {
        volumeIcon.className = "fa-solid fa-volume-low";
    } else {
        volumeIcon.className = "fa-solid fa-volume-high";
    }
});
