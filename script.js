const elements = [
{number:1,symbol:"H",name:"Väte"},{number:2,symbol:"He",name:"Helium"},
{number:3,symbol:"Li",name:"Litium"},{number:4,symbol:"Be",name:"Beryllium"},
{number:5,symbol:"B",name:"Bor"},{number:6,symbol:"C",name:"Kol"},
{number:7,symbol:"N",name:"Kväve"},{number:8,symbol:"O",name:"Syre"},
{number:9,symbol:"F",name:"Fluor"},{number:10,symbol:"Ne",name:"Neon"},
{number:11,symbol:"Na",name:"Natrium"},{number:12,symbol:"Mg",name:"Magnesium"},
{number:13,symbol:"Al",name:"Aluminium"},{number:14,symbol:"Si",name:"Kisel"},
{number:15,symbol:"P",name:"Fosfor"},{number:16,symbol:"S",name:"Svavel"},
{number:17,symbol:"Cl",name:"Klor"},{number:18,symbol:"Ar",name:"Argon"},
{number:19,symbol:"K",name:"Kalium"},{number:20,symbol:"Ca",name:"Kalcium"},
{number:21,symbol:"Sc",name:"Skandium"},{number:22,symbol:"Ti",name:"Titan"},
{number:23,symbol:"V",name:"Vanadin"},{number:24,symbol:"Cr",name:"Krom"},
{number:25,symbol:"Mn",name:"Mangan"},{number:26,symbol:"Fe",name:"Järn"},
{number:27,symbol:"Co",name:"Kobolt"},{number:28,symbol:"Ni",name:"Nickel"},
{number:29,symbol:"Cu",name:"Koppar"},{number:30,symbol:"Zn",name:"Zink"},
{number:31,symbol:"Ga",name:"Gallium"},{number:32,symbol:"Ge",name:"Germanium"},
{number:33,symbol:"As",name:"Arsenik"},{number:34,symbol:"Se",name:"Selen"},
{number:35,symbol:"Br",name:"Brom"},{number:36,symbol:"Kr",name:"Krypton"},
{number:37,symbol:"Rb",name:"Rubidium"},{number:38,symbol:"Sr",name:"Strontium"},
{number:39,symbol:"Y",name:"Yttrium"},{number:40,symbol:"Zr",name:"Zirkonium"},
{number:41,symbol:"Nb",name:"Niobium"},{number:42,symbol:"Mo",name:"Molybden"},
{number:43,symbol:"Tc",name:"Teknetium"},{number:44,symbol:"Ru",name:"Rutenium"},
{number:45,symbol:"Rh",name:"Rhodium"},{number:46,symbol:"Pd",name:"Palladium"},
{number:47,symbol:"Ag",name:"Silver"},{number:48,symbol:"Cd",name:"Kadmium"},
{number:49,symbol:"In",name:"Indium"},{number:50,symbol:"Sn",name:"Tenn"},
{number:51,symbol:"Sb",name:"Antimon"},{number:52,symbol:"Te",name:"Tellur"},
{number:53,symbol:"I",name:"Jod"},{number:54,symbol:"Xe",name:"Xenon"},
{number:55,symbol:"Cs",name:"Cesium"},{number:56,symbol:"Ba",name:"Barium"},
{number:57,symbol:"La",name:"Lantan"},{number:58,symbol:"Ce",name:"Cerium"},
{number:59,symbol:"Pr",name:"Praseodym"},{number:60,symbol:"Nd",name:"Neodym"},
{number:61,symbol:"Pm",name:"Prometium"},{number:62,symbol:"Sm",name:"Samarium"},
{number:63,symbol:"Eu",name:"Europium"},{number:64,symbol:"Gd",name:"Gadolinium"},
{number:65,symbol:"Tb",name:"Terbium"},{number:66,symbol:"Dy",name:"Dysprosium"},
{number:67,symbol:"Ho",name:"Holmium"},{number:68,symbol:"Er",name:"Erbium"},
{number:69,symbol:"Tm",name:"Tulium"},{number:70,symbol:"Yb",name:"Ytterbium"},
{number:71,symbol:"Lu",name:"Lutetium"},{number:72,symbol:"Hf",name:"Hafnium"},
{number:73,symbol:"Ta",name:"Tantal"},{number:74,symbol:"W",name:"Volfram"},
{number:75,symbol:"Re",name:"Rhenium"},{number:76,symbol:"Os",name:"Osmium"},
{number:77,symbol:"Ir",name:"Iridium"},{number:78,symbol:"Pt",name:"Platina"},
{number:79,symbol:"Au",name:"Guld"},{number:80,symbol:"Hg",name:"Kväve"},
{number:81,symbol:"Tl",name:"Tallium"},{number:82,symbol:"Pb",name:"Bly"},
{number:83,symbol:"Bi",name:"Bismut"},{number:84,symbol:"Po",name:"Polonium"},
{number:85,symbol:"At",name:"Astat"},{number:86,symbol:"Rn",name:"Radon"},
{number:87,symbol:"Fr",name:"Francium"},{number:88,symbol:"Ra",name:"Radium"},
{number:89,symbol:"Ac",name:"Aktinium"},{number:90,symbol:"Th",name:"Torium"},
{number:91,symbol:"Pa",name:"Protaktinium"},{number:92,symbol:"U",name:"Uran"},
{number:93,symbol:"Np",name:"Neptunium"},{number:94,symbol:"Pu",name:"Plutonium"},
{number:95,symbol:"Am",name:"Americium"},{number:96,symbol:"Cm",name:"Curium"},
{number:97,symbol:"Bk",name:"Berkelium"},{number:98,symbol:"Cf",name:"Kalifornium"},
{number:99,symbol:"Es",name:"Einsteinium"},{number:100,symbol:"Fm",name:"Fermium"},
{number:101,symbol:"Md",name:"Mendelevium"},{number:102,symbol:"No",name:"Nobelium"},
{number:103,symbol:"Lr",name:"Lawrencium"},{number:104,symbol:"Rf",name:"Rutherfordium"},
{number:105,symbol:"Db",name:"Dubnium"},{number:106,symbol:"Sg",name:"Seaborgium"},
{number:107,symbol:"Bh",name:"Bohrium"},{number:108,symbol:"Hs",name:"Hassium"},
{number:109,symbol:"Mt",name:"Meitnerium"},{number:110,symbol:"Ds",name:"Darmstadtium"},
{number:111,symbol:"Rg",name:"Roentgenium"},{number:112,symbol:"Cn",name:"Copernicium"},
{number:113,symbol:"Nh",name:"Nihonium"},{number:114,symbol:"Fl",name:"Flerovium"},
{number:115,symbol:"Mc",name:"Moscovium"},{number:116,symbol:"Lv",name:"Livermorium"},
{number:117,symbol:"Ts",name:"Tennessine"},{number:118,symbol:"Og",name:"Oganesson"}
];

let gameQueue = [];
let currentElement;
let score = 0;

const startMenu = document.getElementById("startMenu");
const gameDiv = document.getElementById("game");
const periodicTable = document.getElementById("periodicTable");
const answerInput = document.getElementById("answerInput");
const submitAnswer = document.getElementById("submitAnswer");
const scoreDisplay = document.getElementById("score");
const feedback = document.getElementById("feedback");
const darkModeToggle = document.getElementById("darkModeToggle");

darkModeToggle.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode", darkModeToggle.checked);
});

document.getElementById("startButton").addEventListener("click", () => {
    const mode = document.getElementById("modeSelect").value;
    const trainType = document.getElementById("trainSelect").value;

    startMenu.style.display = "none";
    gameDiv.style.display = "block";

    gameQueue = [...elements];
    if(mode === "random") gameQueue.sort(() => Math.random() - 0.5);

    startRound(trainType);
});

function startRound(trainType){
    if(gameQueue.length === 0){
        feedback.textContent = "Grattis! Du har klarat alla element!";
        return;
    }
    currentElement = gameQueue[0];
    displayPeriodicTable();

    submitAnswer.onclick = () => checkAnswer(trainType);
}

function checkAnswer(trainType){
    const userAnswer = answerInput.value.trim();
    let correct = false;

    if(trainType === "number" && userAnswer == currentElement.number) correct = true;
    if(trainType === "name" && userAnswer.toLowerCase() === currentElement.name.toLowerCase()) correct = true;
    if(trainType === "symbol" && userAnswer.toLowerCase() === currentElement.symbol.toLowerCase()) correct = true;
    if(trainType === "all" && (userAnswer.toLowerCase() === currentElement.name.toLowerCase() || userAnswer.toLowerCase() === currentElement.symbol.toLowerCase() || userAnswer == currentElement.number)) correct = true;

    if(correct){
        feedback.textContent = "Rätt!";
        score++;
        gameQueue.shift();
    } else {
        feedback.textContent = `Fel! Rätt svar: ${currentElement.number} ${currentElement.symbol} ${currentElement.name}`;
        gameQueue.push(gameQueue.shift());
    }

    scoreDisplay.textContent = `${score} / 118`;
    answerInput.value = "";
    answerInput.focus();
    startRound(document.getElementById("trainSelect").value);
}

function displayPeriodicTable(){
    periodicTable.innerHTML = "";
    elements.forEach((el, index) => {
        const div = document.createElement("div");
        div.classList.add("element");
        if(index < score){
            div.textContent = `${el.number}\n${el.symbol}\n${el.name}`;
        }
        periodicTable.appendChild(div);
    });
}
