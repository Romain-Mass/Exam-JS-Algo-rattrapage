function compterVoyelles(texte) {
  const voyelles = texte.match(/[aeiouy]/gi);
  const nombre = voyelles ? voyelles.length : 0;

  return nombre;
}
console.log(compterVoyelles("Abracadabra")); // Résultat attendu : 5
console.log(compterVoyelles("Toto et etoile"));
