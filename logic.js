const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

let audio;
let btnPlay;
let btnPrev;
let btnNext;
let btnRandom;
let btnRepeat;
let progress;

const app = {
  songs: [
 {
      name: "Click Pow Get Down",
      singer: "Raftaar x Fortnite",
      path: "https://mp3.vlcmusic.com/download.php?track_id=34737&format=320",
      image: "https://i.ytimg.com/vi/jTLhQf5KJSc/maxresdefault.jpg"
    },
    {
      name: "Tu Phir Se Aana",
      singer: "Raftaar x Salim Merchant x Karma",
      path: "https://mp3.vlcmusic.com/download.php?track_id=34213&format=320",
      image:
        "https://1.bp.blogspot.com/-kX21dGUuTdM/X85ij1SBeEI/AAAAAAAAKK4/feboCtDKkls19cZw3glZWRdJ6J8alCm-gCNcBGAsYHQ/s16000/Tu%2BAana%2BPhir%2BSe%2BRap%2BSong%2BLyrics%2BBy%2BRaftaar.jpg"
    },
    {
      name: "Naachne Ka Shaunq",
      singer: "Raftaar x Brobha V",
      path:
        "https://mp3.filmysongs.in/download.php?id=Naachne Ka Shaunq Raftaar Ft Brodha V Mp3 Hindi Song Filmysongs.co.mp3",
      image: "https://i.ytimg.com/vi/QvswgfLDuPg/maxresdefault.jpg"
    },
    {
      name: "Mantoiyat",
      singer: "Raftaar x Nawazuddin Siddiqui",
      path: "https://mp3.vlcmusic.com/download.php?track_id=14448&format=320",
      image:
        "https://a10.gaanacdn.com/images/song/39/24225939/crop_480x480_1536749130.jpg"
    },
    {
      name: "Aage Chal",
      singer: "Raftaar",
      path: "https://mp3.vlcmusic.com/download.php?track_id=25791&format=320",
      image:
        "https://a10.gaanacdn.com/images/albums/72/3019572/crop_480x480_3019572.jpg"
    },
    {
      name: "Damn",
      singer: "Raftaar x kr$na",
      path:
        "https://mp3.filmisongs.com/go.php?id=Damn%20Song%20Raftaar%20Ft%20KrSNa.mp3",
      image:
        "https://filmisongs.xyz/wp-content/uploads/2020/07/Damn-Song-Raftaar-KrNa.jpg"
    },
    {
      name: "Feeling You",
      singer: "Raftaar x Harjas",
      path: "https://mp3.vlcmusic.com/download.php?track_id=27145&format=320",
      image:
        "https://a10.gaanacdn.com/gn_img/albums/YoEWlabzXB/oEWlj5gYKz/size_xxl_1586752323.webp"
    }
  
  ],
   renderCd: function() {
    const cd1 = this.songs.find(song => song.name === "Click Pow Get Down");

    if (cd1) {
      const html = `
        <div class="cd">
          <div class="cd-thumb" 
               style="background-image: url('${cd1.image}')">
          </div>
        </div>
      `;
      $(".cd").innerHTML = html;
    }
  },

  render: function () {
    const htmls = this.songs.map(song => {
      return `
        <div class="song">
          <div class="thumb" style="background-image: url('${song.image}')"></div>
          <div class="body">
            <h3 class="title">${song.name}</h3>
            <p class="author">${song.singer}</p>
          </div>
          <div class="option">
            <i class="fas fa-ellipsis-h"></i>
          </div>
        </div>
      `;
    });
   
    $(".playlist").innerHTML = htmls.join("");
  },

  
  currentIndex: 0,
  isPlaying: false,
  isRandom: false,
  isRepeat: 0, // 0: no repeat, 1: repeat all, 2: repeat one

  defineAttributes: function() {
    audio.id = "audio";
    btnPlay = $(".btn-toggle-play");
    btnPrev = $(".btn-prev");
    btnNext = $(".btn-next");
    btnRandom = $(".btn-random");
    btnRepeat = $(".btn-repeat");
    progress = $("#progress");
    audio = $("#audio");
  },

  handleEvents: function() {
    const cd = $(".cd");
    const base_cd_width = cd.offsetWidth;
    
    document.onscroll = function() {
      const scrollFeature = window.scrollY || document.documentElement.scrollTop;
      const newCdWidth = base_cd_width - scrollFeature;
      cd.style.width = newCdWidth + "px";
    };

    // Play/Pause button
    btnPlay.onclick = () => {
      if (app.isPlaying) {
        audio.pause();
      } else {
        audio.play();
      }
    };

    // Previous button
    btnPrev.onclick = () => {
      app.currentIndex--;
      if (app.currentIndex < 0) {
        app.currentIndex = app.songs.length - 1;
      }
      app.loadCurrentSong();
      audio.play();
    };

    // Next button
    btnNext.onclick = () => {
      if (app.isRandom) {
        app.currentIndex = Math.floor(Math.random() * app.songs.length);
      } else {
        app.currentIndex++;
        if (app.currentIndex >= app.songs.length) {
          app.currentIndex = 0;
        }
      }
      app.loadCurrentSong();
      audio.play();
    };

    // Random button
    btnRandom.onclick = () => {
      app.isRandom = !app.isRandom;
      btnRandom.classList.toggle("active", app.isRandom);
    };

    // Repeat button
    btnRepeat.onclick = () => {
      app.isRepeat = (app.isRepeat + 1) % 3;
      if (app.isRepeat === 0) {
        btnRepeat.classList.remove("active");
      } else {
        btnRepeat.classList.add("active");
      }
    };

    // Progress bar
    progress.onchange = (e) => {
      const seekTime = (e.target.value / 100) * audio.duration;
      audio.currentTime = seekTime;
    };

    // Audio time update
    audio.ontimeupdate = () => {
      if (audio.duration) {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.value = progressPercent;
      }
    };

    // Audio ended
    audio.onended = () => {
      if (app.isRepeat === 2) {
        audio.currentTime = 0;
        audio.play();
      } else {
        btnNext.click();
      }
    };

    // Play state
    audio.onplay = () => {
      app.isPlaying = true;
      $(".player").classList.add("playing");
    };

    audio.onpause = () => {
      app.isPlaying = false;
      $(".player").classList.remove("playing");
    };

    // Playlist song click
    $$(".song").forEach((song, index) => {
      song.onclick = () => {
        app.currentIndex = index;
        app.loadCurrentSong();
        audio.play();
      };
    });
  },

  loadCurrentSong: function() {
    const song = this.songs[this.currentIndex];
    $("header h2").textContent = song.name;
    $("header h4").textContent = "Now playing:";
    $(".cd-thumb").style.backgroundImage = `url('${song.image}')`;
    audio.src = song.path;
    
    // Update active song in playlist
    $$(".song").forEach(el => el.classList.remove("active"));
    $$(".song")[this.currentIndex].classList.add("active");
  },

  start: function () {
    this.defineAttributes();
    this.loadCurrentSong();
    this.render();
    this.handleEvents();
    this.renderCd();
  }
};

app.start();