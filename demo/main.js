//https://stackoverflow.com/questions/11652197/play-multiple-sound-at-the-same-time#11659254

// have all of these under one Audio()
function createSource(filepath) {
    var src  = document.createElement("source");
    src.type = "audio/wav"; //mpeg
    src.src  = filepath;

    var snd  = new Audio();
    snd.appendChild(src);
    return snd;
}

createSource("encrypted/baby-0.wav").play();
createSource("encrypted/baby-1.wav").play(); // Now both will play at the same time
createSource("encrypted/baby-2.wav").play();