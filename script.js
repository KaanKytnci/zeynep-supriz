const mesajlar = [
    "Bu sıradan bir internet sitesi değil... ❤️",
    "Bunu seni gülümsetebilmek için hazırladım. 😊",
    "İlk gerçek... Gözlerin gerçekten çok güzel. 👀",
    "İkinci gerçek... Gülüşün insana istemeden gülümsetiyor. 🌸",
    "Üçüncü gerçek... Seninle sohbet etmek gerçekten çok keyifli. ✨",
    "Dördüncü gerçek... İyi ki seni tanımışım Zeynep. ❤️"
];

let sayfa = -1;

setTimeout(() => {
    sonrakiSayfa();
}, 5000);

function sonrakiSayfa() {

    sayfa++;

    if (sayfa < mesajlar.length) {

        document.getElementById("app").innerHTML = `
            <h1>Zeynep ❤️</h1>
            <p id="yazi"></p>
            <button id="devam">Devam Et ➜</button>
        `;

        daktilo(mesajlar[sayfa]);

        document.getElementById("devam").onclick = () => {
            sonrakiSayfa();
        };

    } else {

        finalEkrani();

    }

}

function daktilo(metin){

    let i = 0;

    const yazi = document.getElementById("yazi");

    yazi.innerHTML = "";

    function yaz(){

        if(i < metin.length){

            yazi.innerHTML += metin.charAt(i);

            i++;

            setTimeout(yaz,35);

        }

    }

    yaz();

}

function finalEkrani(){

document.getElementById("app").innerHTML = `

<h1>❤️ Son Bir Hediyem Var ❤️</h1>

<p id="yazi">
Kalbe dokunmadan gitme... 😊
</p>

<div id="kalp" style="
font-size:90px;
cursor:pointer;
margin-top:30px;
animation:at 1s infinite;
">
❤️
</div>

<p style="margin-top:40px;font-size:18px;">
— Kaan ❤️
</p>

`;

document.getElementById("kalp").onclick = ()=>{

window.open(
"https://youtu.be/rUKMIsDOT4Y?t=89&si=9D7mDJ4as-0JmLTk",
"_blank"
);

}

}
function yildizOlustur(){

    const yildiz = document.createElement("div");

    yildiz.className = "yildiz";

    yildiz.style.left = Math.random()*window.innerWidth + "px";
    yildiz.style.top = Math.random()*window.innerHeight + "px";

    document.body.appendChild(yildiz);

    setTimeout(()=>{
        yildiz.remove();
    },3000);

}

setInterval(yildizOlustur,150);