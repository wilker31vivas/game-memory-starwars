const container = document.querySelector(".lobby");
const img = document.querySelector(".lobby__img");
const boton = document.querySelector(".lobby__btn");
const boton2 = document.querySelector(".button-2");
const audioFondo = document.getElementById("audioFondo");
const audio = document.getElementById("audio");
const iconFondo = document.getElementById("fondo");
const iconEfect = document.getElementById("efecto");
const divSound = document.querySelector(".div-sound");
const text = document.querySelector(".lobby__text");

let language = "";

//---Temporizador--
let time = {
  segundos: 0,
  minutos: 0,
};

let nIntervId;

function temporizador() {
  // check if an interval has already been set up
  if (!nIntervId) {
    nIntervId = setInterval(startTempo, 1000);
  }
}

function startTempo() {
  time.segundos++;
  if (time.segundos == 60) {
    time.minutos++;
    time.segundos = 0;
  }
}

function stop() {
  clearInterval(nIntervId);
  nIntervId = null;
}

//---Temporizador--

//1.png,2.png
const arrayImg = [];

//for para crear un array con las img
for (var i = 1; i <= 18; i++) {
  arrayImg.push(i + ".png");
}

//array doble de img
const memorias = [...arrayImg, ...arrayImg];

//---funcion para ordernar de forma aleatoria---
function ordenarAleatoriamente(array) {
  function comparacionAleatoria() {
    return Math.random() - 0.5;
  }
  array.sort(comparacionAleatoria);
}

ordenarAleatoriamente(memorias);
//---funcion para ordernar de forma aleatoria---

let cartasComparar = [];
let bloques = [];
let funcionEnEjecucion = false;
let aciertos = 0;
let fallos = 0;

//---comienza el juego---
function start() {
  //comienza el temporizador
  temporizador();

  const containerFlags = document.querySelector(".container-flags");
  // se oculta el boton, img y titulo
  text.style.display = "none";
  img.style.display = "none";
  boton.style.display = "none";
  divSound.style.display = "flex";

  //Se reproduce el audio de fondo
  audioFondo.play();
  audio.play();

  //se agrega el contenedor del juego
  const containerGame = `<div class="container-game"></div>`;
  container.insertAdjacentHTML("afterbegin", containerGame);
  const containerGameClass = document.querySelector(".container-game");

  //Se agrega las imagenes al contenedor
  for (memoria of memorias) {
    const memoriaImg = `<div class="card">
		<div class="face-front"></div>
		<img src="img/${memoria}" alt="" class="container-game-img"
		</div>`;
    containerGameClass.insertAdjacentHTML("afterbegin", memoriaImg);
  }

  //array de las caras
  const arrayMemoriaImg = document.querySelectorAll(".face-front");

  //funcion para mostrar la carta
  function mostrarCarta(e) {
    if (!funcionEnEjecucion) {
      //---se muestra la carta---
      e.target.style.display = "none";
      e.target.style.background = "transparent";
      e.target.nextElementSibling.classList.toggle("mostrar");
      setTimeout(() => {
        e.target.nextElementSibling.style.opacity = "1";
        audio.play();
      }, 100);
      //---se muestra la carta---

      //Compara las dos cartas
      cartasComparar.push(e.target.nextElementSibling);
      bloques.push(e.target);

      if (cartasComparar.length == 2) {
        // Marca la función como en ejecución
        funcionEnEjecucion = true;

        //Si las dos cartas son iguales
        if (cartasComparar[0].src === cartasComparar[1].src) {
          aciertos++;
          setTimeout(() => {
            cartasComparar[0].style.display = "none";
            cartasComparar[1].style.display = "none";
            cartasComparar = [];
            bloques = [];
            if (aciertos == 18) {
              stop();
              const winAlert = document.getElementById("win");
              const successes = document.querySelector(
                ".container-modal__successes"
              );
              winAlert.style.display = "block";
              const timeTextWin = document.querySelector(
                ".container-modal__time"
              );
              timeTextWin.innerHTML = `Your time was: ${time.minutos}m ${time.segundos}s `;
              successes.innerHTML = `<span class="red">You failed: </span>${fallos} times`;
            }
          }, 500);
        } else {
          //Si las dos cartas no son iguales
          fallos++;
          setTimeout(() => {
            cartasComparar[0].classList.remove("mostrar");
            cartasComparar[0].style.opacity = "0";
            cartasComparar[1].classList.remove("mostrar");
            cartasComparar[1].style.opacity = "0";
            bloques[0].style.display = "block";
            bloques[0].style.background = "#ffb30b";
            bloques[1].style.display = "block";
            bloques[1].style.background = "#ffb30b";
            cartasComparar = [];
            bloques = [];
          }, 1000);
        }

        //despues de abrir dos cartas, esperar un 1s para abrir otra carta
        setTimeout(function () {
          funcionEnEjecucion = false;
        }, 1000);
      }
    }
  }
  //A cada carta agregar un evento para mostrar
  for (elem of arrayMemoriaImg) {
    elem.addEventListener("click", mostrarCarta);
  }
}

//para mutear el sonido de fondo
function muted() {
  iconFondo.classList.toggle("activado");
  if (iconFondo.classList.contains("activado")) {
    iconFondo.src = "icon/volume-xmark-solid.svg";
    audioFondo.pause();
  } else {
    iconFondo.src = "icon/volume-high-solid.svg";
    audioFondo.play();
  }
}

//para mutear el sonido de efecto
function mutedEfect() {
  iconEfect.classList.toggle("activado");
  if (iconEfect.classList.contains("activado")) {
    iconEfect.src = "icon/volume-xmark-solid.svg";
    audio.muted = true;
  } else {
    iconEfect.src = "icon/volume-high-solid.svg";
    audio.muted = false;
  }
}

iconFondo.addEventListener("click", muted);
iconEfect.addEventListener("click", mutedEfect);
boton.addEventListener("click", start);
