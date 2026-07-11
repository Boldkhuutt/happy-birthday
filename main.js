const openBtn = document.getElementById("openBtn");

const popup = document.getElementById("popup");

const closeBtn = document.getElementById("closeBtn");

const music = document.getElementById("music");

openBtn.onclick = () => {


    popup.classList.add("show");

    message.style.display = "block";

    typeMessage();
confetti({
    particleCount:350,
    spread:180,
    startVelocity:45,
    ticks:300,
    origin:{
        x:0.5,
        y:0.6
    }
});
    
setTimeout(() => {

    confetti({
        particleCount:250,
        spread:180,
        startVelocity:35,
        ticks:250,
        origin:{
            x:0.5,
            y:0.5
        }
    });

},600);

setTimeout(() => {

    confetti({
        particleCount:180,
        spread:180,
        startVelocity:30,
        ticks:200,
        origin:{
            x:0.5,
            y:0.4
        }
    });

},1200);

music.play().catch(() => {});

}

closeBtn.onclick = () => {

    popup.classList.remove("show");

    message.innerHTML = "";

    music.pause();

    music.currentTime = 0;

}

window.onload = () => {
    document.querySelector(".bear").style.animation =
        "bearUp 2.5s ease forwards";
}
const hearts = document.getElementById("hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.animationDuration =
        (3 + Math.random()*3) + "s";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

}

setInterval(createHeart,350);
const message = document.getElementById("message");

const text =
`To my dear Tselmuun ❤️

Today is the last birthday before you turn 20.

I'm making this long before your birthday, so I honestly don't know if we will still be talking by the time you read it. At least for now you have unblocked me, and that's enough for me to leave this here.

Happy 19th Birthday to the most precious Tselmuun. No matter what happens or where life takes us, I will always choose you.
I truly hope that one day you will become my beloved girlfirend the person i love most.

Your silly Boldkhuu ❤️`;
let i = 0;

function typeMessage(){

    message.innerHTML = "";

    i = 0;

    const typing = setInterval(()=>{

        message.innerHTML += text.charAt(i);

        i++;

        if(i >= text.length){

            clearInterval(typing);

        }

    },60);

}

document.addEventListener("mousemove",(e)=>{

    const spark=document.createElement("span");

    const emojis = ["🎂","🎉","🎈","🎁","❤️"];

spark.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    spark.style.position="fixed";

    spark.style.left=e.clientX+"px";

    spark.style.top=e.clientY+"px";

    spark.style.pointerEvents="none";

    spark.style.fontSize="12px";

    spark.style.transition="1s";

    document.body.appendChild(spark);

    setTimeout(()=>{

        spark.style.opacity="0";

        spark.style.transform="translateY(-25px)";

    },10);

    setTimeout(()=>{

        spark.remove();

    },1000);

});
const stars = document.getElementById("stars");

function createStar(){

    const star = document.createElement("div");

    star.className = "star";

    star.innerHTML = "✨";

    star.style.left = Math.random()*100 + "vw";

    star.style.top = Math.random()*100 + "vh";

    star.style.fontSize =
        (8 + Math.random()*12) + "px";

    star.style.animationDuration =
        (1 + Math.random()*3) + "s";

    stars.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },4000);

}

setInterval(createStar,250);
const petals = document.getElementById("petals");

function createPetal(){

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.innerHTML = "🌸";

    petal.style.left =
        Math.random()*100 + "vw";

    petal.style.animationDuration =
        (8 + Math.random()*6) + "s";

    petals.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },14000);

}

setInterval(createPetal,1200);