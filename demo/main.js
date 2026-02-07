//https://stackoverflow.com/questions/11652197/play-multiple-sound-at-the-same-time#11659254


function createSource(filepath) {
    var snd  = new Audio();
    var src  = document.createElement("source");
    src.type = "audio/wav"; //mpeg
    src.src  = filepath;
    snd.appendChild(src);
    return snd;
}

createSource("audio/baby-1.wav").play();
createSource("audio/baby-2.wav").play(); // Now both will play at the same time