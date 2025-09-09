function calcularMonto() {
  let VP = parseFloat(document.getElementById("VP").value);
  let ip = parseFloat(document.getElementById("ip").value);
  let N = parseFloat(document.getElementById("N").value);

  if (isNaN(VP) || isNaN(ip) || isNaN(N)) {
    document.getElementById("resultado").innerText = "Completa todos los campos correctamente.";
    return;
  }

  // Convertimos ip de porcentaje a decimal
  let tasaDecimal = ip / 100;

  // Aplicamos la fórmula de interés simple
  let VF = VP * (1 + tasaDecimal * N);

  document.getElementById("resultado").innerText = "El monto (VF) es: $" + VF.toFixed(4);

}
///////////////// CAPITAL /////////////////

function calcularCapital() {
  let VF = parseFloat(document.getElementById("VF1").value);
  let ip = parseFloat(document.getElementById("ip1").value);
  let N = parseFloat(document.getElementById("N1").value);

  if (isNaN(VF) || isNaN(ip) || isNaN(N)) {
    document.getElementById("resultado1").innerText = "Completa todos los campos correctamente.";
    return;
  }

  // Convertimos ip de porcentaje a decimal
  let tasaDecimal = ip / 100;

  // Aplicamos la fórmula de interés simple
  let VP = VF / (1 + tasaDecimal * N);

  document.getElementById("resultado1").innerText = "El capital (VP) es: $" + VP.toFixed(2);
}

///////////////// PERIODO /////////////////

function calcularPeriodo() {
  let VF = parseFloat(document.getElementById("VF2").value);
  let VP = parseFloat(document.getElementById("VP2").value);
  let ip = parseFloat(document.getElementById("ip2").value);

  if (isNaN(VF) || isNaN(ip) || isNaN(VP)) {
    document.getElementById("resultado2").innerText = "Completa todos los campos correctamente.";
    return;
  }

  // Convertimos ip de porcentaje a decimal
  let tasaDecimal = ip / 100;

  // Aplicamos la fórmula de interés simple
  let N = ((VF/VP)-1)/tasaDecimal

  document.getElementById("resultado2").innerText = "El periodo (N) es: " + N.toFixed(2)+" años";
}

///////////////// TASA /////////////////

function calcularTasa() {
  let VF = parseFloat(document.getElementById("VF3").value);
  let VP = parseFloat(document.getElementById("VP3").value);
  let N = parseFloat(document.getElementById("N3").value);

  if (isNaN(VF) || isNaN(N) || isNaN(VP)) {
    document.getElementById("resultado3").innerText = "Completa todos los campos correctamente.";
    return;
  }

  // Convertimos ip de porcentaje a decimal
  //let tasaDecimal = ip / 100;

  // Aplicamos la fórmula de interés simple
  let ip = (((VF/VP)-1)/N)*100

  document.getElementById("resultado3").innerText = "La tasa (ip) es: " + ip.toFixed(2)+"% anual";
}

///////////////// INTERESES /////////////////

function calcularInteres() {
  let VP = parseFloat(document.getElementById("VP4").value);
  let ip = parseFloat(document.getElementById("ip4").value);
  let N = parseFloat(document.getElementById("N4").value);

  if (isNaN(VP) || isNaN(ip) || isNaN(N)) {
    document.getElementById("resultado4").innerText = "Completa todos los campos correctamente.";
    return;
  }

  // Convertimos ip de porcentaje a decimal
  let tasaDecimal = ip / 100;

  // Aplicamos la fórmula de interés simple
  let I = VP * tasaDecimal * N;

  document.getElementById("resultado4").innerText = "El capital (VP) es: $" + I.toFixed(2);
 
}

function limpiarCampos() {
  // Limpiar todos los campos de entrada y resultados
  const inputs = document.querySelectorAll("input[type='number']");
  inputs.forEach(input => input.value = "");

}

//////////////////FORMULAS INTERES COMPUESTO////////////////////

///////////////////function calcularMontoC() ////////////////
function calcularMontoC() {
  let VP = parseFloat(document.getElementById("VP").value);
  let ip = parseFloat(document.getElementById("ip").value);
  let N = parseFloat(document.getElementById("N").value);

  if (isNaN(VP) || isNaN(ip) || isNaN(N)) {
    document.getElementById("resultado").innerText = "Completa todos los campos correctamente.";
    return;
  }

  // Convertimos ip de porcentaje a decimal
  let tasaDecimal = ip / 100;

  // Aplicamos la fórmula de interés simple
  let VF = VP * (1 + tasaDecimal)**N;

  document.getElementById("resultado").innerText = "El monto (VF) es: $" + VF.toFixed(4);

}


///////////////// CAPITAL /////////////////

function calcularCapitalC() {
  let VF = parseFloat(document.getElementById("VF1").value);
  let ip = parseFloat(document.getElementById("ip1").value);
  let N = parseFloat(document.getElementById("N1").value);

  if (isNaN(VF) || isNaN(ip) || isNaN(N)) {
    document.getElementById("resultado1").innerText = "Completa todos los campos correctamente.";
    return;
  }

  // Convertimos ip de porcentaje a decimal
  let tasaDecimal = ip / 100;

  // Aplicamos la fórmula de interés simple
  let VP = VF / (1 + tasaDecimal )**N;

  document.getElementById("resultado1").innerText = "El capital (VP) es: $" + VP.toFixed(2);
}

///////////////// PERIODO /////////////////

function calcularPeriodoC() {
  let VF = parseFloat(document.getElementById("VF2").value);
  let VP = parseFloat(document.getElementById("VP2").value);
  let ip = parseFloat(document.getElementById("ip2").value);

  if (isNaN(VF) || isNaN(ip) || isNaN(VP)) {
    document.getElementById("resultado2").innerText = "Completa todos los campos correctamente.";
    return;
  }

  // Convertimos ip de porcentaje a decimal
  let tasaDecimal = ip / 100;

  // Aplicamos la fórmula de interés simple
  let N = (Math.log(VF/VP))/Math.log(1+tasaDecimal)       

  document.getElementById("resultado2").innerText = "El periodo (N) es: " + N.toFixed(2)+" años";
}

///////////////// TASA /////////////////

function calcularTasaC() {
  let VF = parseFloat(document.getElementById("VF3").value);
  let VP = parseFloat(document.getElementById("VP3").value);
  let N = parseFloat(document.getElementById("N3").value);

  if (isNaN(VF) || isNaN(N) || isNaN(VP)) {
    document.getElementById("resultado3").innerText = "Completa todos los campos correctamente.";
    return;
  }

  // Convertimos ip de porcentaje a decimal
  //let tasaDecimal = ip / 100;

  // Aplicamos la fórmula de interés simple
  let ip = Math.pow(VF / VP, 1 / N);
    ip = (ip - 1) * 100;


  document.getElementById("resultado3").innerText = "La tasa (ip) es: " + ip.toFixed(2)+"% anual";
}

///////////////// INTERESES /////////////////

function calcularInteresC() {
  let VP = parseFloat(document.getElementById("VP4").value);
  let ip = parseFloat(document.getElementById("ip4").value);
  let N = parseFloat(document.getElementById("N4").value);

  if (isNaN(VP) || isNaN(ip) || isNaN(N)) {
    document.getElementById("resultado4").innerText = "Completa todos los campos correctamente.";
    return;
  }

  // Convertimos ip de porcentaje a decimal
  let tasaDecimal = ip / 100;

  // Aplicamos la fórmula de interés simple
  let I = VP *((1 +tasaDecimal )** N -1);

  document.getElementById("resultado4").innerText = "El interes (I) es: $" + I.toFixed(2);
 
}
