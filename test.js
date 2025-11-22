const keys = {
    a: '/key01.mp3',
    b: '/key02.mp3',
    c: '/key03.mp3',
    d: '/key04.mp3',
    e: '/key05.mp3',
    f: '/key06.mp3',
    g: '/key07.mp3',
    h: '/key08.mp3',
    i: '/key09.mp3',
    j: '/key10.mp3',
    k: '/key11.mp3',
    l: '/key12.mp3',
    m: '/key13.mp3',
    n: '/key14.mp3',
    o: '/key15.mp3',
    p: '/key16.mp3',
    q: '/key17.mp3',
    r: '/key18.mp3',
    s: '/key19.mp3',
    t: '/key20.mp3',
    u: '/key21.mp3',
    v: '/key22.mp3',
    w: '/key23.mp3',
    x: '/key24.mp3',
    y: '/key24.mp3',
    z: '/key4.mp3',
};

document.body.addEventListener("keydown", (elem) => {
    let text= document.querySelector('h1')
    let c1=Math.floor(Math.random()*256);
    let c2=Math.floor(Math.random()*256);
    let c3=Math.floor(Math.random()*256);
    const soundFile = keys[elem.key.toLowerCase()];  
    if (!soundFile) return;
    const audio = new Audio(soundFile);
    audio.currentTime = 0;
    audio.play();
    text.innerHTML=elem.key
    text.style.color=`rgb(${c1},${c2},${c3})`
});