# Music Player - Back to Basics Code from Scratch

A simple web-based music player built with vanilla HTML, CSS, and JavaScript. Learn the fundamentals of DOM manipulation, event handling, and audio control.

## Project Structure
musicplayer/
├── index.html (HTML structure)
├── ui.css (Styling)
├── logic.js (JavaScript logic)
└── README.md (This file)

## Getting Started

1. Open `index.html` in any modern web browser
2. Click the play button to start the music
3. Use the playlist to select different songs

## Fundamentals Explained

### 1. HTML Structure (`index.html`)
- `<audio>` element for audio playback
- Control buttons with Font Awesome icons
- Input range slider for progress tracking
- Playlist container to display songs

### 2. CSS Styling (`ui.css`)
- Fixed dashboard design
- Responsive controls
- Smooth animations and transitions
- CD artwork display with scaling effect

### 3. JavaScript Logic (`logic.js`)

#### Core Concepts:

**Query Selectors:**
```javascript
const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);


Key Methods:

defineAttributes() - Cache DOM elements for performance
render() - Display playlist songs from data
loadCurrentSong() - Update player with current song
handleEvents() - Attach click/change listeners to controls
Event Listeners:
Button	Action
Play/Pause	Toggle audio playback
Previous	Go to previous song
Next	Next song (respects shuffle mode)
Shuffle	Enable/disable random playback
Repeat	Cycle through repeat modes
Progress Bar	Seek to position
Audio Events:
onplay - Update UI when audio plays
onpause - Update UI when audio pauses
ontimeupdate - Sync progress bar during playback
onended - Auto-advance or repeat song
Features



✅ Play/Pause control
✅ Next/Previous navigation
✅ Shuffle/Random mode
✅ Repeat modes (off → all → one)
✅ Progress bar with seek
✅ Playlist selection
✅ Dynamic header updates
✅ Smooth animations
✅ CD artwork animation on scroll



How to Extend
Add More Songs
Edit the songs array in logic.js:

{
  name: "Song Title",
  singer: "Artist Name",
  path: "https://music-url.com/song.mp3",
  image: "https://image-url.com/cover.jpg"
}

Common Modifications
2. Add volume control:
Create an input range and set audio.volume = value.

3. Add current time display:
Update elements with formatTime(audio.currentTime).

4. Save playback state:
Use localStorage to remember last played song.

License
Free to use and modify for learning purposes.
