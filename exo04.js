function compterMots(phrase) {
  const Mots = phrase.trim();

  if (Mots === "") {
    return 0;
  }

  return Mots.split(/\s+/).length;
}

console.log(compterMots("Bonjour tout le monde")); // Résultat attendu : 4
