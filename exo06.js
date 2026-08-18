function plusPetit(tab) {
  for (let i = 0; i < tab.length; i++) {
    let min = tab[0];

    if (tab[1] < min) {
      min = tab[1];
    } else if (tab[2] < min) {
      min = tab[2];
    } else if (tab[3] < min) {
      min = tab[3];
    }

    return min;
  }
}

console.log(plusPetit([4, 15, 2, 9])); // Résultat attendu : 2
