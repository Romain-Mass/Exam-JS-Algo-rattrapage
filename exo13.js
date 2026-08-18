function compteARembours(n) {
  const compte = [];
  let timer = n;

  for (let i = 0; i < timer.length; i--) {
    if (timer <= n && timer >= 0) {
      //   compte.push(n);
      timer--;
      console.log(timer);
    }
  }

  return compte;
}

console.log(compteARembours(3)); // Résultat attendu : [3, 2, 1, 0]
