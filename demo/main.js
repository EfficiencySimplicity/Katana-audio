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

function playSelectedSound() {
    let path = document.getElementById('sound-select').value;
    let a = createSource(`encrypted/${path}-0.wav`)
    let b = createSource(`encrypted/${path}-1.wav`)// Now both will play at the same time
    a.play();
    b.play();
}