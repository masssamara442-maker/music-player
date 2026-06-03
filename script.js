// تحديد العناصر من الـ HTML
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const progressContainer = document.getElementById('progress-container');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');

const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const volumeSlider = document.getElementById('volume');

// إنشاء عنصر الصوت برمجياً (استخدمنا روابط صوتية جاهزة من الإنترنت للتجربة)
const audio = new Audio();

// قائمة الأغاني (المصفوفة)
const songs = [
    {
        title: 'النغمة الأولى (تأثير هادئ)',
        artist: 'موسيقى 1',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
    },
    {
        title: 'النغمة الثانية (تأثير حماسي)',
        artist: 'موسيقى 2',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
    }
];

let songIndex = 0;
let isPlaying = false;

// دالة تحميل تفاصيل الأغنية
function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.url;
}

// تشغيل
function playSong() {
    isPlaying = true;
    playBtn.innerText = '⏸'; // تحويل الزر لإيقاف مؤقت
    playBtn.setAttribute('title', 'إيقاف مؤقت');
    audio.play();
}

// إيقاف مؤقت
function pauseSong() {
    isPlaying = false;
    playBtn.innerText = '▶'; // تحويل الزر لتشغيل
    playBtn.setAttribute('title', 'تشغيل');
    audio.pause();
}

// عند الضغط على زر تشغيل/إيقاف
playBtn.addEventListener('click', () => (isPlaying ? pauseSong() : playSong()));

// الأغنية السابقة
function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }
    loadSong(songs[songIndex]);
    playSong();
}

// الأغنية التالية
function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0;
    }
    loadSong(songs[songIndex]);
    playSong();
}

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

// تحديث شريط التقدم والوقت
function updateProgressBar(e) {
    if (isPlaying) {
        const { duration, currentTime } = audio;
        
        // حساب النسبة المئوية للشريط
        const progressPercent = (currentTime / duration) * 100;
        progress.style.width = `${progressPercent}%`;
        
        // حساب الدقائق والثواني للوقت الحالي
        const currentMinutes = Math.floor(currentTime / 60);
        let currentSeconds = Math.floor(currentTime % 60);
        if (currentSeconds < 10) currentSeconds = `0${currentSeconds}`;
        currentTimeEl.innerText = `${currentMinutes}:${currentSeconds}`;
        
        // حساب الدقائق والثواني للمدة الإجمالية
        if (duration) {
            const durationMinutes = Math.floor(duration / 60);
            let durationSeconds = Math.floor(duration % 60);
            if (durationSeconds < 10) durationSeconds = `0${durationSeconds}`;
            durationEl.innerText = `${durationMinutes}:${durationSeconds}`;
        }
    }
}

audio.addEventListener('timeupdate', updateProgressBar);

// تغيير موقع الأغنية عند الضغط على الشريط
function setProgressBar(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
}

progressContainer.addEventListener('click', setProgressBar);

// التحكم بمستوى الصوت
volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
});

// عند انتهاء الأغنية، شغل التالية تلقائياً
audio.addEventListener('ended', nextSong);

// تشغيل الأغنية الأولى عند تحميل الصفحة
loadSong(songs[songIndex]);