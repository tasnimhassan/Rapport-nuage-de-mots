// Déclaration d'une constante contenant la liste des mots vides .Ces mots courants seront ignorés dans l'analyse si l'option est cochée.
const ENSEMBLE_MOTS_VIDES = new Set([
  "a", "à", "abord", "afin", "ah", "ai", "aie", "ainsi", "ait", "alentour", "aller", "allons", "allô", "alors", "après", "assez", "attendu", "au", "aucun", "aucune", "aucuns", "aujourd", "aujourd'hui", "auprès", "auquel", "aura", "aurai", "auraient", "aurais", "aurait", "auras", "aurez", "auriez", "aurions", "aurons", "auront", "aussi", "aussitôt", "autant", "autre", "autres", "autrui", "aux", "auxquelles", "auxquels", "avaient", "avais", "avait", "avant", "avec", "avez", "aviez", "avions", "avoir", "avons", "ayant", "ayez", "ayons", "b", "bah", "beaucoup", "bien", "bientôt", "bon", "ça", "car", "ce", "ceci", "cela", "celle", "celles", "celui", "cent", "cependant", "certain", "certaine", "certaines", "certains", "certes", "ces", "cet", "cette", "ceux", "chacun", "chacune", "chaque", "cher", "chère", "chères", "chers", "chez", "chiche", "chut", "ci", "cinq", "cinquantaine", "cinquante", "cinquantième", "clac", "clic", "combien", "comme", "comment", "connaît", "contre", "couic", "d", "da", "dans", "de", "debout", "dedans", "dehors", "delà", "depuis", "derrière", "des", "dès", "désormais", "desquelles", "desquels", "dessous", "dessus", "deux", "devant", "devers", "devra", "devrait", "dis", "dit", "divers", "diverse", "diverses", "doit", "donc", "dont", "dos", "droite", "du", "dès", "début", "e", "elle", "elles", "en", "encore", "entre", "entre-temps", "entrez", "environ", "es", "est", "et", "etc", "être", "eu", "eue", "eues", "euh", "eurent", "eus", "eusse", "eussent", "eusses", "eussiez", "eussions", "eut", "eux", "exactement", "excepté", "f", "fais", "faisaient", "faisait", "faisons", "fait", "faites", "fallait", "falloir", "faut", "fi", "flac", "floc", "font", "g", "gens", "h", "ha", "haut", "hé", "hein", "hélas", "hem", "hep", "hi", "ho", "holà", "hop", "hors", "huit", "hum", "ici", "il", "ils", "j", "je", "jusqu", "jusque", "k", "l", "la", "là", "le", "lequel", "les", "lesquelles", "lesquels", "leur", "leurs", "longtemps", "lorsque", "lui", "m", "ma", "maint", "maintenant", "mais", "malgré", "me", "même", "mêmes", "mes", "mien", "mienne", "miennes", "miens", "mille", "mince", "moi", "moins", "mon", "mot", "moyennant", "n", "ne", "neuf", "ni", "non", "nonante", "nonobstant", "nos", "notre", "nous", "nul", "o", "oh", "on", "ont", "onze", "or", "ou", "où", "oui", "outre", "p", "paf", "pan", "par", "parce", "parmi", "partout", "pas", "passé", "pendant", "personne", "peu", "peut", "peut-être", "pff", "pif", "pire", "plein", "plouf", "plus", "plusieurs", "plutôt", "pouf", "pour", "pourquoi", "première", "presque", "proche", "psitt", "puisque", "qu", "quand", "quant", "quarante", "quatorze", "quatre", "que", "quel", "quelle", "quelles", "quelque", "quelques", "quels", "qui", "quiconque", "quinze", "quoi", "quoique", "r", "revoici", "revoilà", "rien", "s", "sa", "sans", "sauf", "se", "seize", "sept", "septante", "sera", "serai", "seraient", "serais", "serait", "seras", "serez", "seriez", "serions", "serons", "seront", "ses", "seulement", "si", "sien", "sienne", "siennes", "siens", "sinon", "six", "soi", "soient", "sois", "soit", "sommes", "son", "sont", "sous", "souvent", "soyez", "soyons", "stop", "suis", "suit", "sur", "t", "ta", "tac", "tandis", "tant", "tard", "te", "tel", "telle", "tellement", "telles", "tels", "tenez", "tes", "tic", "tien", "tienne", "tiennes", "tiens", "toc", "toi", "ton", "tous", "tout", "toute", "toutes", "treize", "trente", "très", "trois", "trop", "tsoin", "tsouin", "tu", "u", "un", "une", "unes", "uns", "v", "va", "vais", "vas", "vers", "via", "vif", "vifs", "vingt", "vive", "vives", "vlan", "voici", "voilà", "vont", "vos", "votre", "vous", "vu", "w", "x", "y", "z", "zut", "é", "ès", "était", "étaient", "étais", "étant", "état", "étiez", "étions", "été", "étée", "étées", "étés", "être"
  ]);
// Fonction principale pour calculer la fréquence des mots à partir d'un texte et des options.
const obtenirFrequences = (texte, options) => {
    // traitement du texte pour obtenir les compteurs de mots :
    const compteurs = texte.toLowerCase() // 1. Mettre tout en minuscules.
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // 2. Retirer les accents (normalisation NFD).
        .replace(/[^a-z0-9\s-]/g, ' ').replace(/[-_]/g, ' ')   //  3. Remplacer les ponctuations et les apostrophes par des espaces .
        .split(/\s+/) // 4. Diviser la chaîne en un tableau de mots basé sur les espaces.
        .map(t => t.replace(/^'+|'+$/g,'')) // 5. Retirer les apostrophes en début/fin de mot.
        .filter(t => t.length > 0 // 6. Filtrer les chaînes vides.
            && !(options.removeStopwords && ENSEMBLE_MOTS_VIDES.has(t)) // 7. Retirer les mots vides si l'option est active.
            && !(options.ignoreShort && t.length < 2)) // 8. Ignorer les mots courts (moins de 2 lettres) si l'option est active.
        .reduce((acc, mot) => acc.set(mot, (acc.get(mot) || 0) + 1), new Map()); // 9. Compter les occurrences de chaque mot dans une Map.
    // Convertir la Map de comptage en tableau d'objets [{texte, poids}].
    // Trier les mots par poids (fréquence) décroissant (b.poids - a.poids).
    return Array.from(compteurs.entries()).map(([texte, poids]) => ({texte, poids})).sort((a, b) => b.poids - a.poids);
};
// Fonction pour générer le nuage de mots et afficher les fréquences.
const genererNuage = () => {
    // Récupérer les références des éléments DOM : entrée texte, canvas, sortie fréquences, options.
    const input = document.getElementById('Tesline7'), canvas = document.getElementById('Tesline3'), output = document.getElementById('Tesline4'), optStop = document.getElementById('Tesline13'), optShort = document.getElementById('Tesline14');
    // Récupérer le conteneur des fréquences pour le masquer par défaut.
    const freqContainer = document.getElementById('Tesline17'); 
    const texteBrut = input.value;
    // Vérifier si le champ de texte est vide.
    if (!texteBrut.trim()) { alert('Texte vide !'); return; }
     // Calculer les fréquences en utilisant la fonction `obtenirFrequences` et les options de l'interface.
    const frequences = obtenirFrequences(texteBrut, { removeStopwords: optStop.checked, ignoreShort: optShort.checked });
    // Afficher le Top 30 des fréquences dans l'élément <pre> (`Tesline4`).
    output.textContent = frequences.slice(0, 30).map(f => `${f.texte} : ${f.poids}`).join('\n');
    // Cacher le conteneur des fréquences après le traitement (pour attendre le clic de l'utilisateur).
    freqContainer.style.display = 'none';
    // Réinitialiser le texte du bouton de bascule.
    document.getElementById('Tesline16').textContent = 'Voir les Fréquences (Top 30)';
    // Générer le nuage de mots avec la librairie WordCloud.js.
    WordCloud(canvas, {
        list: frequences.map(f => [f.texte, f.poids]), // Format [mot, poids] requis par WordCloud.js
        weightFactor: taille => Math.sqrt(taille) * 20, // Fonction pour déterminer la taille de la police.
        gridSize: 8, rotateRatio: 0.2, rotationSteps: 2, backgroundColor: 'transparent', drawOutOfBound: false // Options de style et de rendu.
    });
};
// Fonction pour basculer l'affichage (montrer/masquer) de la liste des fréquences.
const toggleFrequences = () => {
    // Récupérer le conteneur et le bouton de bascule.
    const freqContainer = document.getElementById('Tesline17');
    const toggleButton = document.getElementById('Tesline16');
    // Si le conteneur est caché (display === 'none')...
    if (freqContainer.style.display === 'none') {
        // Vérifier s'il y a des données de fréquences affichées (texte traité).
        if (document.getElementById('Tesline4').textContent.trim() === '') {
             alert("Veuillez d'abord traiter un texte pour générer les fréquences.");
             return; // Arrêter si aucun texte n'a été traité.
        }
        // Afficher le conteneur et mettre à jour le texte du bouton.
        freqContainer.style.display = 'block';
        toggleButton.textContent = 'Masquer les Fréquences (Top 30)';
    } else {
        // Sinon (si le conteneur est visible), le cacher et mettre à jour le texte du bouton.
        freqContainer.style.display = 'none';
        toggleButton.textContent = 'Voir les Fréquences (Top 30)';
    }
};
// Récupération initiale des éléments DOM pour les écouteurs d'événements.
const input = document.getElementById('Tesline7'), file = document.getElementById('Tesline9'), process = document.getElementById('Tesline10'), clear = document.getElementById('Tesline11'), canvas = document.getElementById('Tesline3'), output = document.getElementById('Tesline4');
const toggleFreqButton = document.getElementById('Tesline16'); // Référence au bouton de bascule des fréquences.
// Écouteur pour le champ de sélection de fichier.
file.addEventListener('change', e => {
    const fichier = e.target.files[0];
    if (!fichier) return; // Quitter si aucun fichier n'est sélectionné.
    // Lecture du contenu du fichier.
    const lecteur = new FileReader();
    lecteur.onload = () => input.value = lecteur.result; // Une fois lu, placer le contenu dans le textarea.
    lecteur.readAsText(fichier, 'utf-8'); // Lire le fichier en tant que texte (UTF-8).
});
// Écouteur pour le bouton "Traiter" : lance la fonction de génération du nuage.
process.addEventListener('click', genererNuage);
// Écouteur pour le bouton de bascule des fréquences : lance la fonction de bascule.
toggleFreqButton.addEventListener('click', toggleFrequences);
// Écouteur pour le bouton "Effacer tout".
clear.addEventListener('click', () => {
    // Effacer le textarea et la sortie des fréquences.
    input.value = '';
    output.textContent = '';
    // Effacer le nuage de mots (en passant une liste vide).
    WordCloud(canvas, { list: [] });
    // Masquer le conteneur des fréquences et remettre le texte du bouton à son état initial.
    document.getElementById('Tesline17').style.display = 'none';
    toggleFreqButton.textContent = 'Voir les Fréquences (Top 30)';
});
// Initialisation du canvas du nuage de mots au chargement de la page (nuage vide).
WordCloud(canvas, { list: [] });