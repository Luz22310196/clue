let sospechosos = ["aaron","jj","penelope","reid","rossy"];
let armas = ["pistola","cuchillo","veneno","bate","cuerda"];
let lugares = ["biblioteca","garaje","oficina","laboratorio","sala"];

let culpable;
let armaCorrecta;
let lugarCorrecto;

const pistasLugares = {
  biblioteca: "Estanterías altas y silencio absoluto.",
  garaje: "Marcas recientes de neumáticos.",
  oficina: "Documentos abiertos y desorden.",
  laboratorio: "Sustancias químicas alteradas.",
  sala: "Zona central con signos de lucha."
};

const pistasArmas = {
  pistola: "Objeto metálico de disparo rápido.",
  cuchillo: "Hoja afilada con posible rastro.",
  veneno: "Sustancia difícil de detectar.",
  bate: "Objeto contundente de alto impacto.",
  cuerda: "Elemento flexible capaz de inmovilizar."
};

function mostrarPantalla(id){
  document.getElementById("menu").style.display="none";
  document.getElementById("principal").style.display="none";
  document.getElementById("interrogatorio").style.display="none";
  document.getElementById("evidencia").style.display="none";
  document.getElementById("acusacion").style.display="none";

  document.getElementById(id).style.display="block";
}

function iniciarCaso(){
  culpable = sospechosos[Math.floor(Math.random()*sospechosos.length)];
  armaCorrecta = armas[Math.floor(Math.random()*armas.length)];
  lugarCorrecto = lugares[Math.floor(Math.random()*lugares.length)];

  let numero = Math.floor(Math.random()*5)+1;
  document.body.style.backgroundImage = `url('assets/fondos/caso${numero}.jpg')`;
  document.getElementById("tituloCaso").innerHTML = "Caso Clasificado #" + numero;

  cargarSelectores();
  mostrarPantalla("principal");
}

function cargarSelectores(){
  let selector = document.getElementById("selectorSospechoso");
  let acusado = document.getElementById("acusado");
  let armaSel = document.getElementById("armaFinal");
  let lugarSel = document.getElementById("lugarFinal");

  selector.innerHTML="";
  acusado.innerHTML="";
  armaSel.innerHTML="";
  lugarSel.innerHTML="";

  sospechosos.forEach(s=>{
    selector.innerHTML += `<option value="${s}">${s.toUpperCase()}</option>`;
    acusado.innerHTML += `<option value="${s}">${s.toUpperCase()}</option>`;
  });

  armas.forEach(a=>{
    armaSel.innerHTML += `<option value="${a}">${a}</option>`;
  });

  lugares.forEach(l=>{
    lugarSel.innerHTML += `<option value="${l}">${l}</option>`;
  });

  mostrarFoto();
}

function abrirInterrogatorio(){
  mostrarPantalla("interrogatorio");
}

function mostrarFoto(){
  let nombre = document.getElementById("selectorSospechoso").value;
  document.getElementById("fotoSospechoso").src =
  "assets/sospechosos/" + nombre + ".jpg";
}

function preguntar(){
  let nombre = document.getElementById("selectorSospechoso").value;
  let respuesta = "";

  if(nombre === culpable){
    respuesta = "El sospechoso muestra nerviosismo y contradicciones.";
  } else {
    respuesta = "El sospechoso mantiene una coartada aparentemente sólida.";
  }

  document.getElementById("respuestaInterrogatorio").innerHTML = respuesta;
}

function abrirEvidencia(){
  mostrarPantalla("evidencia");

  document.getElementById("lugares").innerHTML = `
    <div class="card">
      <h3>Escena Clasificada</h3>
      <p>${pistasLugares[lugarCorrecto]}</p>
    </div>
  `;

  document.getElementById("armas").innerHTML = `
    <div class="card">
      <h3>Objeto Incautado</h3>
      <p>${pistasArmas[armaCorrecta]}</p>
    </div>
  `;
}

function abrirAcusacion(){
  mostrarPantalla("acusacion");
}

function acusar(){
  let acusado = document.getElementById("acusado").value;
  let arma = document.getElementById("armaFinal").value;
  let lugar = document.getElementById("lugarFinal").value;

  if(acusado===culpable && arma===armaCorrecta && lugar===lugarCorrecto){
    document.getElementById("resultado").innerHTML =
    "CASO RESUELTO ✔";
  }else{
    document.getElementById("resultado").innerHTML =
    "ACUSACIÓN INCORRECTA ✖";
  }
}

function volverPrincipal(){
  mostrarPantalla("principal");
}