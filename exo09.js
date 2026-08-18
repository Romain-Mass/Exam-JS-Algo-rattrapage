function doublerElements(tab) {
  let newTab = [];

  for (let i = 0; i < tab.length; i++) {
    newTab.push(tab[i] * 2);
  }

  return newTab;
}

console.log(doublerElements([1, 2, 3])); // Résultat attendu : [2, 4, 6]
