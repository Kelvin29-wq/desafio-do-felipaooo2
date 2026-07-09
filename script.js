function calcularSaldo(vitorias, derrotas) {
  return vitorias - derrotas;
}

function definirNivel(saldo) {

  if (saldo <= 10) {
    return "Ferro";
  } else if (saldo >= 11 && saldo <= 20) {
    return "Bronze";
  } else if (saldo >= 21 && saldo <= 50) {
    return "Prata";
  } else if (saldo >= 51 && saldo <= 80) {
    return "Ouro";
  } else if (saldo >= 81 && saldo <= 90) {
    return "Diamante";
  } else if (saldo >= 91 && saldo <= 100) {
    return "Lendário";
  } else {
    return "Imortal";
  }

}

function calcular() {

  const vitorias = Number(document.getElementById("vitorias").value);

  const derrotas = Number(document.getElementById("derrotas").value);

  const saldo = calcularSaldo(vitorias, derrotas);

  const nivel = definirNivel(saldo);

  document.getElementById("resultado").innerHTML =
    `O Herói possui saldo de <strong>${saldo}</strong> e está no nível <strong>${nivel}</strong>.`;

}