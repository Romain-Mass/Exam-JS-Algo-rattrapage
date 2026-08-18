function intersection(tab1, tab2) {
  let inter = [];

  for (let i = 0; i < tab1.length; i++) {
    if (tab1[i] == tab2[i]) {
      inter.push(tab1[i]);
    }
    return inter;
  }
  for (let j = 0; j < tab2.length; j++) {
    if (tab2[i] == tab1[i]) {
      inter.push(tab2[i]);
    }

    return inter;
  }
}

console.log(intersection([1, 2, 3], [2, 3, 4])); // Résultat attendu : [2, 3]
console.log(intersection([2, 2], [2, 2]));
