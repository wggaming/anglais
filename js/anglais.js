/* Anglais en jeu : CP (écouter un mot anglais et toucher l'image) et CM1 (écouter, lire, traduire, phrases utiles).
   Chaque thème : [emoji, mot anglais, mot français]. La voix anglaise est celle de l'appareil (en-GB de préférence). */
(function () {
  'use strict';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var T = {
    couleurs: [['🔴', 'red', 'rouge'], ['🔵', 'blue', 'bleu'], ['🟢', 'green', 'vert'], ['🟡', 'yellow', 'jaune'], ['🟠', 'orange', 'orange'], ['🟣', 'purple', 'violet'], ['⚫', 'black', 'noir'], ['⚪', 'white', 'blanc'], ['🟤', 'brown', 'marron'], ['🩷', 'pink', 'rose']],
    nombres: [['1', 'one', 'un'], ['2', 'two', 'deux'], ['3', 'three', 'trois'], ['4', 'four', 'quatre'], ['5', 'five', 'cinq'], ['6', 'six', 'six'], ['7', 'seven', 'sept'], ['8', 'eight', 'huit'], ['9', 'nine', 'neuf'], ['10', 'ten', 'dix']],
    animaux: [['🐱', 'cat', 'chat'], ['🐶', 'dog', 'chien'], ['🐦', 'bird', 'oiseau'], ['🐟', 'fish', 'poisson'], ['🐴', 'horse', 'cheval'], ['🐮', 'cow', 'vache'], ['🐷', 'pig', 'cochon'], ['🐰', 'rabbit', 'lapin'], ['🐭', 'mouse', 'souris'], ['🦆', 'duck', 'canard'], ['🦁', 'lion', 'lion'], ['🐘', 'elephant', 'éléphant'], ['🐵', 'monkey', 'singe'], ['🐸', 'frog', 'grenouille'], ['🐑', 'sheep', 'mouton'], ['🐯', 'tiger', 'tigre'], ['🐻', 'bear', 'ours'], ['🐍', 'snake', 'serpent']],
    corps: [['👁️', 'eye', 'œil'], ['👂', 'ear', 'oreille'], ['👃', 'nose', 'nez'], ['👄', 'mouth', 'bouche'], ['✋', 'hand', 'main'], ['🦶', 'foot', 'pied'], ['🦵', 'leg', 'jambe'], ['💪', 'arm', 'bras'], ['🦷', 'tooth', 'dent'], ['🙂', 'face', 'visage']],
    nourriture: [['🍎', 'apple', 'pomme'], ['🍌', 'banana', 'banane'], ['🍞', 'bread', 'pain'], ['🧀', 'cheese', 'fromage'], ['🥛', 'milk', 'lait'], ['🥚', 'egg', 'œuf'], ['🎂', 'cake', 'gâteau'], ['🥕', 'carrot', 'carotte'], ['🍕', 'pizza', 'pizza'], ['💧', 'water', 'eau'], ['🍓', 'strawberry', 'fraise'], ['🍦', 'ice cream', 'glace'], ['🍫', 'chocolate', 'chocolat'], ['🍊', 'orange', 'orange']],
    vetements: [['🧢', 'cap', 'casquette'], ['👟', 'shoes', 'chaussures'], ['👗', 'dress', 'robe'], ['👕', 'T-shirt', 'tee-shirt'], ['👖', 'trousers', 'pantalon'], ['🧦', 'socks', 'chaussettes'], ['🧥', 'coat', 'manteau'], ['🧣', 'scarf', 'écharpe'], ['🧤', 'gloves', 'gants'], ['🎩', 'hat', 'chapeau']],
    famille: [['👩', 'mother', 'mère'], ['👨', 'father', 'père'], ['👧', 'sister', 'sœur'], ['👦', 'brother', 'frère'], ['👶', 'baby', 'bébé'], ['👵', 'grandmother', 'grand-mère'], ['👴', 'grandfather', 'grand-père']],
    meteo: [['☀️', 'sunny', 'il fait beau'], ['🌧️', 'rainy', 'il pleut'], ['❄️', 'snowy', 'il neige'], ['💨', 'windy', 'il y a du vent'], ['☁️', 'cloudy', 'c\'est nuageux'], ['⛈️', 'stormy', 'il y a de l\'orage']],
    emotions: [['😀', 'happy', 'content'], ['😢', 'sad', 'triste'], ['😠', 'angry', 'en colère'], ['😴', 'tired', 'fatigué'], ['😱', 'scared', 'effrayé'], ['🤒', 'ill', 'malade'], ['😋', 'hungry', 'avoir faim']],
    ecole: [['🖊️', 'pen', 'stylo'], ['✏️', 'pencil', 'crayon'], ['📕', 'book', 'livre'], ['📏', 'ruler', 'règle'], ['✂️', 'scissors', 'ciseaux'], ['🎒', 'schoolbag', 'cartable'], ['📓', 'notebook', 'cahier'], ['🪑', 'chair', 'chaise'], ['🧑‍🏫', 'teacher', 'maître, maîtresse'], ['🖍️', 'crayons', 'feutres, crayons de couleur']],
    jours: [['1', 'Monday', 'lundi'], ['2', 'Tuesday', 'mardi'], ['3', 'Wednesday', 'mercredi'], ['4', 'Thursday', 'jeudi'], ['5', 'Friday', 'vendredi'], ['6', 'Saturday', 'samedi'], ['7', 'Sunday', 'dimanche']],
    mois: [['1', 'January', 'janvier'], ['2', 'February', 'février'], ['3', 'March', 'mars'], ['4', 'April', 'avril'], ['5', 'May', 'mai'], ['6', 'June', 'juin'], ['7', 'July', 'juillet'], ['8', 'August', 'août'], ['9', 'September', 'septembre'], ['10', 'October', 'octobre'], ['11', 'November', 'novembre'], ['12', 'December', 'décembre']],
    phrases: [['👋', 'Hello!', 'Bonjour !'], ['👋', 'Goodbye!', 'Au revoir !'], ['🙂', 'How are you?', 'Comment vas-tu ?'], ['😀', 'I\'m fine, thank you.', 'Je vais bien, merci.'], ['🏷️', 'What\'s your name?', 'Comment t\'appelles-tu ?'], ['🙋', 'My name is Tom.', 'Je m\'appelle Tom.'], ['🎂', 'How old are you?', 'Quel âge as-tu ?'], ['🔟', 'I\'m ten.', 'J\'ai dix ans.'], ['🏠', 'Where do you live?', 'Où habites-tu ?'], ['❤️', 'I like chocolate.', 'J\'aime le chocolat.'], ['👎', 'I don\'t like carrots.', 'Je n\'aime pas les carottes.'], ['🙏', 'Please.', 'S\'il te plaît.'], ['🙏', 'Thank you!', 'Merci !'], ['🌦️', 'What\'s the weather like?', 'Quel temps fait-il ?'], ['🎨', 'What colour is it?', 'De quelle couleur est-ce ?'], ['🤫', 'Be quiet, please.', 'Silence, s\'il vous plaît.'], ['🪑', 'Sit down, please.', 'Assieds-toi, s\'il te plaît.'], ['🧍', 'Stand up!', 'Lève-toi !'], ['🕒', 'What time is it?', 'Quelle heure est-il ?'], ['🐶', 'Have you got a pet?', 'As-tu un animal ?']]
  };
  var DIZ = ['', 'ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  var UN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var en = function (n) { return n === 100 ? 'one hundred' : n < 20 ? UN[n] : DIZ[Math.floor(n / 10)] + (n % 10 ? '-' + UN[n % 10] : ''); };
  var grand = function (e) { return /^\d+$/.test(e) ? '<b style="font-size:40px">' + e + '</b>' : '<span style="font-size:44px;line-height:1">' + e + '</span>'; };

  /* CP : j'entends le mot anglais, je touche l'image */
  function ecouter(theme) {
    return function (R) { var l = T[theme], m = R.un(l), leurres = R.tirer(l, 3, m);
      return { cle: 'e' + theme + m[1], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne image.', dit: [['Écoute.', 'fr'], [m[1], 'en']], rep: m[1],
        choix: R.mel([m].concat(leurres)).map(function (x) { return { t: grand(x[0]), v: x[1], dit: x[1] }; }),
        expl: m[0] + ' se dit « ' + esc(m[1]) + ' » en anglais (' + esc(m[2]) + ').' }; };
  }
  /* CM1 : je lis le mot anglais qui va avec l'image */
  function lire(theme) {
    return function (R) { var l = T[theme], m = R.un(l), leurres = R.tirer(l, 3, m);
      return { cle: 'l' + theme + m[1], vis: grand(m[0]) + '<div class="petit">' + esc(m[2]) + '</div>', q: 'Quel est le mot anglais ?', rep: m[1],
        choix: R.mel([m].concat(leurres)).map(function (x) { return { t: esc(x[1]), v: x[1], dit: x[1] }; }), ecouteChoix: true,
        expl: esc(m[2]) + ' = <b>' + esc(m[1]) + '</b>' }; };
  }
  function traduire(themes, sens) {
    return function (R) { var l = []; themes.forEach(function (t) { l = l.concat(T[t]); }); var m = R.un(l), leurres = R.tirer(l, 3, m);
      if (sens === 'fr') return { cle: 'tf' + m[1], vis: '<span class="ph">' + esc(m[1]) + '</span>', q: 'Que veut dire cette phrase ?', dit: m[1], rep: m[2], choix: R.mel([m].concat(leurres)).map(function (x) { return { t: esc(x[2]), v: x[2] }; }), cols: 1, expl: esc(m[1]) + ' = ' + esc(m[2]) };
      return { cle: 'te' + m[1], vis: '<span class="ph">' + esc(m[2]) + '</span>', q: 'Comment dit-on en anglais ?', rep: m[1], choix: R.mel([m].concat(leurres)).map(function (x) { return { t: esc(x[1]), v: x[1], dit: x[1] }; }), ecouteChoix: true, cols: 1, expl: esc(m[2]) + ' = ' + esc(m[1]) };
    };
  }

  var A = [
    /* ===================== CP ===================== */
    { id: 'colors', niv: 'CP', emoji: '🎨', titre: 'Colors', desc: 'Les couleurs', gratuit: true, lang: 'en', gen: ecouter('couleurs') },
    { id: 'numbers', niv: 'CP', emoji: '🔢', titre: 'Numbers', desc: 'Les nombres de 1 à 10', gratuit: true, lang: 'en', gen: ecouter('nombres') },
    { id: 'animals', niv: 'CP', emoji: '🐶', titre: 'Animals', desc: 'Les animaux', lang: 'en', gen: ecouter('animaux') },
    { id: 'body', niv: 'CP', emoji: '✋', titre: 'My body', desc: 'Le corps', lang: 'en', gen: ecouter('corps') },
    { id: 'food', niv: 'CP', emoji: '🍎', titre: 'Food', desc: 'La nourriture', lang: 'en', gen: ecouter('nourriture') },
    { id: 'clothes', niv: 'CP', emoji: '👕', titre: 'Clothes', desc: 'Les vêtements', lang: 'en', gen: ecouter('vetements') },
    { id: 'family', niv: 'CP', emoji: '👨‍👩‍👧', titre: 'Family', desc: 'La famille', lang: 'en', gen: ecouter('famille') },
    { id: 'weather', niv: 'CP', emoji: '🌦️', titre: 'Weather', desc: 'La météo', lang: 'en', gen: ecouter('meteo') },
    { id: 'feelings', niv: 'CP', emoji: '😀', titre: 'Feelings', desc: 'Les émotions', lang: 'en', gen: ecouter('emotions') },

    /* ===================== CM1 ===================== */
    { id: 'days', niv: 'CM1', emoji: '📅', titre: 'Les jours', desc: 'Monday, Tuesday…', gratuit: true, lang: 'en', gen: traduire(['jours'], 'en') },
    { id: 'numbers-100', niv: 'CM1', emoji: '💯', titre: 'Numbers to 100', desc: 'J\'entends, j\'écris le nombre', lang: 'en',
      gen: function (R) { var n = R.ent(11, 100); return { cle: 'n' + n, vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute le nombre en anglais et écris-le en chiffres.', dit: [['Écoute.', 'fr'], [en(n), 'en']], rep: n, saisie: 'nombre', expl: n + ' = ' + en(n) }; } },
    { id: 'months', niv: 'CM1', emoji: '🗓️', titre: 'Les mois', desc: 'January, February…', lang: 'en', gen: traduire(['mois'], 'en') },
    { id: 'school', niv: 'CM1', emoji: '🎒', titre: 'At school', desc: 'Les objets de la classe', lang: 'en', gen: lire('ecole') },
    { id: 'read-animals', niv: 'CM1', emoji: '🦁', titre: 'Lire : animals', desc: 'Le mot anglais de l\'image', lang: 'en', gen: lire('animaux') },
    { id: 'read-food', niv: 'CM1', emoji: '🍕', titre: 'Lire : food', desc: 'Le mot anglais de l\'image', lang: 'en', gen: lire('nourriture') },
    { id: 'read-clothes', niv: 'CM1', emoji: '🧥', titre: 'Lire : clothes et body', desc: 'Vêtements et corps', lang: 'en', gen: function (R) { return lire(R.ent(0, 1) ? 'vetements' : 'corps')(R); } },
    { id: 'translate', niv: 'CM1', emoji: '🔁', titre: 'Traduire', desc: 'Du français vers l\'anglais', lang: 'en', gen: traduire(['couleurs', 'animaux', 'famille', 'emotions', 'meteo'], 'en') },
    { id: 'phrases', niv: 'CM1', emoji: '💬', titre: 'Phrases utiles', desc: 'Hello! How are you?', lang: 'en', gen: traduire(['phrases'], 'fr') }
  ];

  window.MATIERE = { id: 'anglais', niveaux: ['CP', 'CM1'], ateliers: A };
})();
