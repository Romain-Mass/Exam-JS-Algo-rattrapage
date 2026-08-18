function triCroissant(tab) {
  let triTab = [];
  let nbMin = tab[0];

  for (let i = 0; i < tab.length; i++) {
    if (tab[1] < nbMin.value) {
      triTab.push(tab[1]);
    }

    return triTab;
  }
}

console.log(triCroissant([1, 0, 5, -1, 76])); // Résultat attendu : [-1, 0, 1, 5, 76]
console.log(triCroissant([99, -3, 445, 0])); // Résultat attendu : [-3, 0, 99, 445]
