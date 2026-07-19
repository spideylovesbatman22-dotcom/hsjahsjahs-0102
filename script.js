/* =======================================
   MOVIE NIGHT v3
   script.js — PART 1
======================================= */

const pages = document.querySelectorAll(".page");

function showPage(id) {
    pages.forEach(page => page.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

/* =======================================
   Loading Screen
======================================= */

const loadingBar = document.getElementById("loading-bar");
const loadingTitle = document.getElementById("loading-title");

let loading = 0;

const loadingInterval = setInterval(() => {

    loading += 2;

    loadingBar.style.width = loading + "%";

    if (loading >= 100) {

        clearInterval(loadingInterval);

        loadingTitle.textContent = "Found one.";

        setTimeout(() => {

            showPage("intro");

        }, 1200);

    }

}, 40);

/* =======================================
   Maybe Not Button
======================================= */

const noBtn = document.getElementById("noBtn");

const yesBtn = document.getElementById("yesBtn");

const noTexts = [

"Maybe not",

"Are you sure?",

"I already picked the movie...",

"It has Minions.",

"I'll get the popcorn.",

"Last chance.",

"..."

];

let noClicks = 0;

noBtn.addEventListener("click", () => {

    if (noClicks < noTexts.length - 1) {

        noClicks++;

    }

    noBtn.textContent = noTexts[noClicks];

    const scale = Math.max(0.2, 1 - noClicks * 0.12);

    noBtn.style.transform = `scale(${scale})`;

    yesBtn.style.transform = `scale(${1 + noClicks * 0.05})`;

    noBtn.style.position = "relative";

    noBtn.style.left = `${Math.random() * 80 - 40}px`;

    noBtn.style.top = `${Math.random() * 40 - 20}px`;

});

/* =======================================
   Book Tickets
======================================= */

const bookingBar = document.getElementById("booking-bar");

yesBtn.addEventListener("click", () => {

    showPage("booking");

    bookingBar.style.width = "0%";

    let progress = 0;

    const booking = setInterval(() => {

        progress += 2;

        bookingBar.style.width = progress + "%";

        if (progress >= 100) {

            clearInterval(booking);

            setTimeout(() => {

                showPage("moviePage");

            }, 500);

        }

    }, 30);

});
/* =======================================
   MOVIE NIGHT v3
   script.js — PART 2
======================================= */

let selectedMovie = "Minions";
let selectedTime = "12:40 PM";
let selectedSnacks = ["🍿 Popcorn"];

/* =======================================
   Movie Selection
======================================= */

const movieCards = document.querySelectorAll(".movie-card");
const movieNext = document.querySelector("#moviePage .nextBtn");
const popup = document.getElementById("popupMessage");

movieCards.forEach(card => {

    card.addEventListener("click", () => {

        movieCards.forEach(c => c.classList.remove("selected"));

        card.classList.add("selected");

        selectedMovie = card.querySelector("h3").textContent.trim();

        if(selectedMovie === "Evil Dead Burn"){

            popup.textContent = "💀 please no.";

            popup.classList.add("show");

            setTimeout(()=>{

                popup.classList.remove("show");

            },2000);

        }

        if(selectedMovie === "Minions"){

            function bananaRain(){

    const container = document.getElementById("bananaContainer");

    for(let i = 0; i < 60; i++){

        const banana = document.createElement("div");

        banana.className = "banana";

        banana.textContent = "🍌";

        banana.style.left = Math.random() * 95 + "vw";

        banana.style.animationDuration =
            (3 + Math.random() * 2) + "s";

        banana.style.animationDelay =
            Math.random() * 1.5 + "s";

        banana.style.fontSize =
            (20 + Math.random() * 25) + "px";

        container.appendChild(banana);

        setTimeout(() => {

            banana.remove();

        }, 6000);

    }

}
movieNext.addEventListener("click",()=>{

    showPage("datePage");

});

/* =======================================
   Date
======================================= */

const datePicker = document.getElementById("datePicker");

const dateNext = document.querySelector("#datePage .nextBtn");

dateNext.addEventListener("click",()=>{

    if(datePicker.value===""){

        alert("Pick a date first 🍿");

        return;

    }

    showPage("timePage");

});

/* =======================================
   Time
======================================= */

const timeBtns = document.querySelectorAll(".timeBtn");

const timeNext = document.querySelector("#timePage .nextBtn");

timeBtns.forEach(btn=>{

    btn.addEventListener("click",()=>{

        timeBtns.forEach(b=>b.classList.remove("selected"));

        btn.classList.add("selected");

        selectedTime = btn.textContent.trim();

    });

});

timeNext.addEventListener("click",()=>{

    showPage("snackPage");

});

/* =======================================
   Snacks
======================================= */

const snackBtns = document.querySelectorAll(".snackBtn");

const ticketBtn = document.getElementById("ticketBtn");

selectedSnacks = [];

snackBtns.forEach(btn=>{

    btn.addEventListener("click",()=>{

        btn.classList.toggle("selected");

        selectedSnacks = [];

        document.querySelectorAll(".snackBtn.selected").forEach(item=>{

            selectedSnacks.push(item.textContent.trim());

        });

    });

});

/* =======================================
   Print Ticket
======================================= */

ticketBtn.addEventListener("click",()=>{

    document.getElementById("ticketMovie").textContent = selectedMovie;

    document.getElementById("ticketDate").textContent =

        datePicker.value;

    document.getElementById("ticketTime").textContent =

        selectedTime;

    document.getElementById("ticketSnack").textContent =

        selectedSnacks.length ?

        selectedSnacks.join(", ")

        :

        "Nothing yet";

    if(document.getElementById("printingPage")){

        showPage("printingPage");

        const printBar = document.getElementById("ticketPrintBar");

        let p = 0;

        printBar.style.width="0%";

        const printing = setInterval(()=>{

            p+=4;

            printBar.style.width=p+"%";

            if(p>=100){

                clearInterval(printing);

                setTimeout(()=>{

                    showPage("ticketPage");

                },500);

            }

        },40);

    }

    else{

        showPage("ticketPage");

    }

});

/* =======================================
   Banana Rain
======================================= */

function bananaRain(){

    const container = document.getElementById("bananaContainer");

    for(let i=0;i<25;i++){

        const banana = document.createElement("div");

        banana.className="banana";

        banana.textContent="🍌";

        banana.style.left=Math.random()*100+"vw";

        banana.style.animationDelay=(Math.random()*1.5)+"s";

        banana.style.fontSize=(20+Math.random()*18)+"px";

        container.appendChild(banana);

        setTimeout(()=>{

            banana.remove();

        },3500);

    }

}
/* =======================================
   MOVIE NIGHT v3
   script.js — PART 3
======================================= */

/* =======================================
   Ticket Animation
======================================= */

const ticketPage = document.getElementById("ticketPage");

const ticketInfo = document.querySelector(".ticket");

if(ticketPage){

    const observer = new MutationObserver(() => {

        if(ticketPage.classList.contains("active")){

            ticketInfo.style.opacity = "0";
            ticketInfo.style.transform = "translateY(40px) scale(.95)";

            setTimeout(() => {

                ticketInfo.style.transition = ".6s ease";
                ticketInfo.style.opacity = "1";
                ticketInfo.style.transform = "translateY(0) scale(1)";

            },150);

        }

    });

    observer.observe(ticketPage,{
        attributes:true
    });

}

/* =======================================
   Final Page
======================================= */

const endingBtn = document.getElementById("endingBtn");

endingBtn.addEventListener("click",()=>{

    document.body.style.transition="background .8s ease";

    showPage("endingPage");

});

/* =======================================
   Floating Background
======================================= */

const background = document.getElementById("background");

setInterval(()=>{

    background.animate([

        {

            transform:"translateY(0px)"

        },

        {

            transform:"translateY(-8px)"

        },

        {

            transform:"translateY(0px)"

        }

    ],{

        duration:5000,

        iterations:1

    });

},5000);

/* =======================================
   Keyboard Shortcuts
======================================= */

document.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        const active=document.querySelector(".page.active");

        const btn=active.querySelector(".nextBtn,#ticketBtn,#endingBtn");

        if(btn){

            btn.click();

        }

    }

});

/* =======================================
   Prevent Past Dates
======================================= */

const today = new Date().toISOString().split("T")[0];

if(datePicker){

    datePicker.min = today;

}

/* =======================================
   Small Welcome Effect
======================================= */

window.addEventListener("load",()=>{

    document.body.style.opacity="0";

    setTimeout(()=>{

        document.body.style.transition=".6s";

        document.body.style.opacity="1";

    },100);

});

/* =======================================
   Console Message
======================================= */

console.log(
`🍿 Movie Night

Made with way too much effort.

Hope she says yes. ❤️`
);