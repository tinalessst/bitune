const audio=document.getElementById("audio");

const playBtn=document.getElementById("playBtn");

const miniPlay=document.getElementById("miniPlay");

const backBtn=document.getElementById("backBtn");

const container=document.querySelector(".container");

const miniPlayer=document.getElementById("miniPlayer");

const album=document.getElementById("playerCover");
const playerTitle=document.getElementById("playerTitle");

const playerArtist=document.getElementById("playerArtist");

const playerCover=document.getElementById("playerCover");

const miniCover=document.getElementById("miniCover");

const miniTitle=document.getElementById("miniTitle");

const miniArtist=document.getElementById("miniArtist");
const progress=document.getElementById("progress");
const songs=[

    {
title:"Nina",
artist:"Cover by Zidan",
cover:"img/dia.jpg",
audio:"audio/nina.mp3"
},

{
title:"Merindukanmu",
artist:"Cover by Zidan",
cover:"img/fotonya.jpg",
audio:"audio/merindukanmu.mp3"
},


{
title:"Kekasih Bayangan",
artist:"Cover by Zidan",
cover:"img/dia.jpg",
audio:"audio/kekasih.ogg"
},

{
title:"Benci Untuk Mencinta",
artist:"Cover by Zidan",
cover:"img/fotonya.jpg",
audio:"audio/benci.ogg"
},

{
title:"Di Ujung Jalan",
artist:"Cover by Zidan",
cover:"img/dia.jpg",
audio:"audio/diujung.ogg"
},

{
title:"Halu",
artist:"Cover by Zidan",
cover:"img/fotonya.jpg",
audio:"audio/halu.mp3"
}

];

let playing=false;
let currentSong=0;
let shuffle = false;
let repeat = false;

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
console.log(shuffleBtn);
const repeatBtn = document.getElementById("repeatBtn");
playBtn.onclick=toggleMusic;

miniPlay.onclick=toggleMusic;

function toggleMusic(){

if(playing){

audio.pause();

playBtn.innerHTML='<i class="fa-solid fa-play"></i>';

miniPlay.innerHTML='<i class="fa-solid fa-play"></i>';

album.style.animationPlayState="paused";

playing=false;

}else{

audio.play();

playBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

miniPlay.innerHTML='<i class="fa-solid fa-pause"></i>';

album.style.animationPlayState="running";

playing=true;

}

}
backBtn.onclick=function(){

container.classList.remove("showPlayer");

miniPlayer.classList.add("show");

}
miniPlayer.onclick=function(e){

if(e.target.id=="miniPlay") return;

container.classList.add("showPlayer");

miniPlayer.classList.remove("show");

}
audio.ontimeupdate=function(){

if(!audio.duration) return;

let percent=(audio.currentTime/audio.duration)*100;

progress.style.width=percent+"%";

currentTime.innerText=formatTime(audio.currentTime);

duration.innerText=formatTime(audio.duration);

}
document.getElementById("progressBar").onclick=function(e){

let x=e.offsetX;

let w=this.clientWidth;

audio.currentTime=(x/w)*audio.duration;

}
function loadSong(index){

currentSong=index;

audio.src=songs[index].audio;

audio.load();
audio.onloadedmetadata=function(){

duration.innerText=formatTime(audio.duration);

}

playerTitle.textContent=songs[index].title;

playerArtist.textContent=songs[index].artist;

playerCover.src=songs[index].cover;

miniCover.src=songs[index].cover;

miniTitle.textContent=songs[index].title;

miniArtist.textContent=songs[index].artist;

}
loadSong(0);

document.querySelectorAll(".songItem").forEach(item=>{

item.onclick=function(){

let index=this.dataset.index;

loadSong(index);

container.classList.add("showPlayer");
miniPlayer.classList.remove("show");

audio.play();

playing=true;

playBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

miniPlay.innerHTML='<i class="fa-solid fa-pause"></i>';

album.style.animationPlayState="running";

};

});
function formatTime(time){

let minute=Math.floor(time/60);

let second=Math.floor(time%60);

if(second<10){
second="0"+second;
}

return minute+":"+second;

}

nextBtn.onclick = function(){
miniPlayer.classList.remove("show");
    if(shuffle){

        let random;

        do{

            random = Math.floor(Math.random() * songs.length);

        }while(random === currentSong && songs.length > 1);

        currentSong = random;

    }else{

        currentSong++;

        if(currentSong >= songs.length){

            currentSong = 0;

        }

    }

    loadSong(currentSong);

    audio.play();

    playing = true;

    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    miniPlay.innerHTML = '<i class="fa-solid fa-pause"></i>';

    album.style.animationPlayState = "running";

}

prevBtn.onclick = function(){
miniPlayer.classList.remove("show");
    if(shuffle){

        let random;

        do{

            random = Math.floor(Math.random()*songs.length);

        }while(random===currentSong && songs.length>1);

        currentSong=random;

    }else{

        currentSong--;

        if(currentSong<0){

            currentSong=songs.length-1;

        }

    }

    loadSong(currentSong);

    audio.play();

    playing=true;

    playBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

    miniPlay.innerHTML='<i class="fa-solid fa-pause"></i>';

    album.style.animationPlayState="running";

}

shuffleBtn.onclick = function(){

    shuffle = !shuffle;

    if(shuffle){

        repeat = false;
        audio.loop = false;

        shuffleBtn.classList.add("active");
        repeatBtn.classList.remove("active");

    }else{

        shuffleBtn.classList.remove("active");

    }

}
repeatBtn.onclick = function(){

    repeat = !repeat;

    audio.loop = repeat;

    if(repeat){

        shuffle = false;

        repeatBtn.classList.add("active");
        shuffleBtn.classList.remove("active");

    }else{

        repeatBtn.classList.remove("active");

    }

}
audio.onended=function(){

if(repeat){

audio.play();

return;

}

if(shuffle){

    let random;

    do{

        random = Math.floor(Math.random() * songs.length);

    }while(random === currentSong && songs.length > 1);

    currentSong = random;


}else{

currentSong++;

if(currentSong>=songs.length){

currentSong=0;

}

}

loadSong(currentSong);

audio.play();

}



const splash = document.getElementById("splashScreen");

const welcome = document.getElementById("welcomePage");

const enterPlaylist = document.getElementById("enterPlaylist");

setTimeout(()=>{

    splash.classList.add("hide");

},5000);

enterPlaylist.onclick=function(){

    welcome.classList.add("hide");

}

const message =
`Sebuah playlist sederhana yang kubuat untuk menyimpan semua cover lagu yang pernah kamu kirim. Semoga kamu menikmati setiap nadanya.`;

const typingText = document.getElementById("typingText");

const button = document.getElementById("enterPlaylist");

let i = 0;

function typeWriter(){

if(i < message.length){

typingText.innerHTML += message.charAt(i);

i++;

setTimeout(typeWriter,45);

}else{

button.classList.add("show");

}

}

setTimeout(typeWriter,2800);