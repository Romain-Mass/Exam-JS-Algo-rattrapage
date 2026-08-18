function estImpair(nombre) {
  if (nombre % 2 != 0) {
    return true;
  } else {
    return false;
  }
}

console.log(estImpair(3)); // Résultat attendu : true
console.log(estImpair(10)); // Résultat attendu : false
console.log(estImpair(20));
console.log(estImpair(9));
