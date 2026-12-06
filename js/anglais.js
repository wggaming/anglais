/* Anglais en jeu : CP, CE1 et CE2 (écouter un mot anglais et toucher l'image ; lire au CE2), CM1 (écouter, lire, traduire, phrases utiles), CM2 (to be, have got, questions, l'heure, ordinaux, le Royaume-Uni).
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
    nombres20: [['11', 'eleven', 'onze'], ['12', 'twelve', 'douze'], ['13', 'thirteen', 'treize'], ['14', 'fourteen', 'quatorze'], ['15', 'fifteen', 'quinze'], ['16', 'sixteen', 'seize'], ['17', 'seventeen', 'dix-sept'], ['18', 'eighteen', 'dix-huit'], ['19', 'nineteen', 'dix-neuf'], ['20', 'twenty', 'vingt']],
    formes: [['⭐', 'star', 'étoile'], ['❤️', 'heart', 'cœur'], ['🔺', 'triangle', 'triangle'], ['🟥', 'square', 'carré'], ['⚪', 'circle', 'cercle'], ['🔷', 'diamond', 'losange'], ['▬', 'rectangle', 'rectangle'], ['🌙', 'moon', 'lune']],
    jouets: [['⚽', 'ball', 'ballon'], ['🪀', 'yo-yo', 'yoyo'], ['🧸', 'teddy bear', 'nounours'], ['🪁', 'kite', 'cerf-volant'], ['🚂', 'train', 'train'], ['🚲', 'bike', 'vélo'], ['🤖', 'robot', 'robot'], ['🧩', 'puzzle', 'puzzle'], ['🎈', 'balloon', 'ballon de baudruche'], ['🪆', 'doll', 'poupée']],
    actions: [['🏃', 'run', 'courir'], ['🤸', 'jump', 'sauter'], ['🏊', 'swim', 'nager'], ['💃', 'dance', 'danser'], ['🎤', 'sing', 'chanter'], ['😴', 'sleep', 'dormir'], ['📖', 'read', 'lire'], ['✍️', 'write', 'écrire'], ['🧗', 'climb', 'grimper'], ['🍽️', 'eat', 'manger']],
    maison: [['🛏️', 'bedroom', 'chambre'], ['🍳', 'kitchen', 'cuisine'], ['🛁', 'bathroom', 'salle de bains'], ['🛋️', 'living room', 'salon'], ['🌳', 'garden', 'jardin'], ['🚪', 'door', 'porte'], ['🪟', 'window', 'fenêtre'], ['🏠', 'house', 'maison']],
    transports: [['🚗', 'car', 'voiture'], ['🚌', 'bus', 'bus'], ['🚆', 'train', 'train'], ['✈️', 'plane', 'avion'], ['⛵', 'boat', 'bateau'], ['🚲', 'bike', 'vélo'], ['🚁', 'helicopter', 'hélicoptère'], ['🚜', 'tractor', 'tracteur'], ['🚀', 'rocket', 'fusée']],
    nature: [['🌳', 'tree', 'arbre'], ['🌸', 'flower', 'fleur'], ['☀️', 'sun', 'soleil'], ['🌙', 'moon', 'lune'], ['⭐', 'star', 'étoile'], ['🌊', 'sea', 'mer'], ['⛰️', 'mountain', 'montagne'], ['🍃', 'leaf', 'feuille'], ['🌈', 'rainbow', 'arc-en-ciel'], ['🪨', 'rock', 'rocher']],
    sports: [['⚽', 'football', 'football'], ['🎾', 'tennis', 'tennis'], ['🏊', 'swimming', 'natation'], ['🚴', 'cycling', 'vélo'], ['🏀', 'basketball', 'basket'], ['🏉', 'rugby', 'rugby'], ['⛷️', 'skiing', 'ski'], ['🥋', 'judo', 'judo'], ['🤸', 'gymnastics', 'gymnastique'], ['🐎', 'horse riding', 'équitation']],
    metiers: [['🧑‍⚕️', 'doctor', 'médecin'], ['🧑‍🏫', 'teacher', 'enseignant'], ['🧑‍🌾', 'farmer', 'agriculteur'], ['🧑‍🍳', 'cook', 'cuisinier'], ['👮', 'police officer', 'policier'], ['🧑‍🚒', 'firefighter', 'pompier'], ['🧑‍✈️', 'pilot', 'pilote'], ['🧑‍🔧', 'mechanic', 'mécanicien'], ['🧑‍🎨', 'artist', 'artiste'], ['🧑‍🚀', 'astronaut', 'astronaute']],
    fruits: [['🍇', 'grapes', 'raisin'], ['🍐', 'pear', 'poire'], ['🍒', 'cherries', 'cerises'], ['🍋', 'lemon', 'citron'], ['🍍', 'pineapple', 'ananas'], ['🍉', 'watermelon', 'pastèque'], ['🍑', 'peach', 'pêche'], ['🥝', 'kiwi', 'kiwi'], ['🥥', 'coconut', 'noix de coco'], ['🫐', 'blueberries', 'myrtilles']],
    noel: [['🎄', 'Christmas tree', 'sapin de Noël'], ['🎅', 'Father Christmas', 'le Père Noël'], ['🎁', 'present', 'cadeau'], ['⭐', 'star', 'étoile'], ['❄️', 'snow', 'neige'], ['⛄', 'snowman', 'bonhomme de neige'], ['🔔', 'bell', 'cloche'], ['🕯️', 'candle', 'bougie'], ['🦌', 'reindeer', 'renne'], ['🧦', 'stocking', 'chaussette de Noël'], ['🛷', 'sleigh', 'traîneau'], ['🧝', 'elf', 'lutin']],
    noelPhrases: [['🎄', 'Merry Christmas!', 'Joyeux Noël !'], ['🎉', 'Happy New Year!', 'Bonne année !'], ['🎁', 'Here is your present.', 'Voici ton cadeau.'], ['🙏', 'Thank you for the present!', 'Merci pour le cadeau !'], ['❄️', 'It\'s snowing!', 'Il neige !'], ['🎅', 'Father Christmas is coming tonight.', 'Le Père Noël passe ce soir.'], ['🍽️', 'Christmas dinner is ready.', 'Le repas de Noël est prêt.'], ['🎄', 'We decorate the tree.', 'Nous décorons le sapin.'], ['🧦', 'I hang up my stocking.', 'J\'accroche ma chaussette.'], ['💌', 'I write a letter to Father Christmas.', 'J\'écris une lettre au Père Noël.'], ['🦌', 'Rudolph has got a red nose.', 'Rudolph a un nez rouge.'], ['🍪', 'I leave biscuits for Father Christmas.', 'Je laisse des biscuits pour le Père Noël.'], ['⛄', 'Let\'s build a snowman!', 'Construisons un bonhomme de neige !'], ['🎶', 'We sing Christmas carols.', 'Nous chantons des chants de Noël.'], ['🔔', 'I can hear the bells.', 'J\'entends les cloches.'], ['🎁', 'What do you want for Christmas?', 'Que veux-tu pour Noël ?']],
    phrases: [['👋', 'Hello!', 'Bonjour !'], ['👋', 'Goodbye!', 'Au revoir !'], ['🙂', 'How are you?', 'Comment vas-tu ?'], ['😀', 'I\'m fine, thank you.', 'Je vais bien, merci.'], ['🏷️', 'What\'s your name?', 'Comment t\'appelles-tu ?'], ['🙋', 'My name is Tom.', 'Je m\'appelle Tom.'], ['🎂', 'How old are you?', 'Quel âge as-tu ?'], ['🔟', 'I\'m ten.', 'J\'ai dix ans.'], ['🏠', 'Where do you live?', 'Où habites-tu ?'], ['❤️', 'I like chocolate.', 'J\'aime le chocolat.'], ['👎', 'I don\'t like carrots.', 'Je n\'aime pas les carottes.'], ['🙏', 'Please.', 'S\'il te plaît.'], ['🙏', 'Thank you!', 'Merci !'], ['🌦️', 'What\'s the weather like?', 'Quel temps fait-il ?'], ['🎨', 'What colour is it?', 'De quelle couleur est-ce ?'], ['🤫', 'Be quiet, please.', 'Silence, s\'il vous plaît.'], ['🪑', 'Sit down, please.', 'Assieds-toi, s\'il te plaît.'], ['🧍', 'Stand up!', 'Lève-toi !'], ['🕒', 'What time is it?', 'Quelle heure est-il ?'], ['🐶', 'Have you got a pet?', 'As-tu un animal ?']]
  };
  var DIZ = ['', 'ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  var UN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var en = function (n) { return n === 100 ? 'one hundred' : n < 20 ? UN[n] : DIZ[Math.floor(n / 10)] + (n % 10 ? '-' + UN[n % 10] : ''); };
  var grand = function (e) { return /^\d+$/.test(e) ? '<b style="font-size:40px">' + e + '</b>' : '<span style="font-size:44px;line-height:1">' + e + '</span>'; };

  /* Phrases-cadres du programme de langues vivantes (BO n° 12 du 19/03/2026 : « Show me… », « Touch… », « It's… », « I'm… », « I can… »…) :
     le même mot est entendu dans plusieurs phrases, pour varier les questions d'une partie à l'autre (demande de Matthieu, 06/12). */
  var PLUR = { shoes: 1, trousers: 1, socks: 1, gloves: 1, scissors: 1, crayons: 1, grapes: 1, cherries: 1, blueberries: 1 };
  var MASSE = { bread: 1, cheese: 1, milk: 1, water: 1, chocolate: 1, 'ice cream': 1, pizza: 1, snow: 1 };
  function un(w) { return PLUR[w] || MASSE[w] ? 'some ' + w : (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w; }
  function le(w) { return w === 'Father Christmas' ? w : 'the ' + w; }
  function majuscule(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  var CADRES = {
    objet: [function (w) { return 'Show me ' + le(w) + '.'; }, function (w) { return 'Touch ' + le(w) + '.'; }, function (w) { return 'Where ' + (PLUR[w] ? 'are ' : 'is ') + le(w) + '?'; }, function (w) { return 'Point to ' + le(w) + '.'; }, function (w) { return 'Can you see ' + le(w) + '?'; }],
    manger: [function (w) { return 'In my lunch box, I have ' + un(w) + '.'; }, function (w) { return 'Can I have ' + un(w) + ', please?'; }],
    animal: [function (w) { return 'Who is it? It\'s ' + un(w) + '!'; }, function (w) { return 'Look! ' + majuscule(un(w)) + '!'; }],
    corps: [function (w) { return 'Touch your ' + w + '.'; }, function (w) { return 'Show me your ' + w + '.'; }, function (w) { return 'Point to your ' + w + '.'; }],
    famille: [function (w) { return 'This is my ' + w + '.'; }, function (w) { return 'Where is my ' + w + '?'; }, function (w) { return 'Who is it? It\'s my ' + w + '.'; }],
    couleur: [function (w) { return 'It\'s ' + w + '.'; }, function (w) { return 'My favourite colour is ' + w + '.'; }, function (w) { return 'I like ' + w + '.'; }],
    nombre: [function (w) { return 'Show me number ' + w + '.'; }, function (w) { return 'Count to ' + w + '!'; }],
    age: [function (w) { return 'I\'m ' + w + '.'; }, function (w) { return 'Show me number ' + w + '.'; }, function (w) { return 'Count to ' + w + '!'; }],
    meteo: [function (w) { return 'It\'s ' + w + '.'; }, function (w) { return 'How\'s the weather? It\'s ' + w + '.'; }, function (w) { return 'Today, it\'s ' + w + '.'; }],
    emotion: [function (w) { return 'I\'m ' + w + '.'; }, function (w) { return 'I feel ' + w + '.'; }, function (w) { return 'Are you ' + w + '?'; }],
    consigne: [function (w) { return w.replace(/!$/, ', please!'); }, function (w) { return 'Now, ' + w.charAt(0).toLowerCase() + w.slice(1); }, function (w) { return 'Everybody, ' + w.charAt(0).toLowerCase() + w.slice(1); }],
    action: [function (w) { return 'I can ' + w + '.'; }, function (w) { return 'Let\'s ' + w + '!'; }, function (w) { return 'Can you ' + w + '?'; }],
    sport: [function (w) { return 'I like ' + w + '.'; }, function (w) { return 'My favourite sport is ' + w + '.'; }, function (w) { return 'Do you like ' + w + '?'; }],
    metier: [function (w) { return 'I\'m ' + un(w) + '.'; }, function (w) { return 'I want to be ' + un(w) + '.'; }],
    nature: [function (w) { return 'Look at ' + le(w) + '!'; }, function (w) { return 'Can you see ' + le(w) + '?'; }]
  };
  var THEME_CADRES = { animaux: ['objet', 'animal'], nourriture: ['objet', 'manger'], fruits: ['objet', 'manger'], vetements: ['objet'], jouets: ['objet'], formes: ['objet'], ecole: ['objet'], maison: ['objet'], transports: ['objet'], noel: ['objet'],
    corps: ['corps'], famille: ['famille'], couleurs: ['couleur'], nombres: ['age'], nombres20: ['nombre'], meteo: ['meteo'], emotions: ['emotion'], consignes: ['consigne'], actions: ['action'], sports: ['sport'], metiers: ['metier'], nature: ['nature'] };
  function cadre(theme, w, R) {
    var g = THEME_CADRES[theme]; if (!g || R.ent(0, 2) === 0) return null;
    if (theme === 'nombres' && (w === 'one' || w === 'two')) return 'Show me number ' + w + '.';   /* 1 fois sur 3 : le mot seul */
    var l = []; g.forEach(function (k) { l = l.concat(CADRES[k]); });
    return R.un(l)(w);
  }

  /* CP : j'entends le mot anglais (seul ou dans une phrase), je touche l'image */
  function ecouter(theme) {
    return function (R) { var l = T[theme], m = R.un(l), leurres = R.tirer(l, 3, m), ph = cadre(theme, m[1], R);
      return { cle: 'e' + theme + m[1] + (ph ? '|' + ph : ''), vis: '<span aria-hidden="true">🔊</span>', q: ph ? 'Écoute la phrase et touche la bonne image.' : 'Écoute et touche la bonne image.', dit: [['Écoute.', 'fr'], [ph || m[1], 'en']], rep: m[1],
        choix: R.mel([m].concat(leurres)).map(function (x) { return { t: grand(x[0]), v: x[1], dit: x[1] }; }),
        expl: (ph ? 'Tu as entendu : « ' + esc(ph) + ' ». ' : '') + m[0] + ' se dit « ' + esc(m[1]) + ' » en anglais (' + esc(m[2]) + ').' }; };
  }
  /* CE2 et CM1 : lire. Trois façons de poser la question (image → mot écrit, mot écrit → image, mot entendu → mot écrit) */
  function lire(theme) {
    return function (R) { var l = T[theme], m = R.un(l), leurres = R.tirer(l, 3, m), mode = R.ent(0, 2), tous = R.mel([m].concat(leurres));
      if (mode === 1) return { cle: 'l1' + theme + m[1], vis: '<span class="ph">' + esc(m[1]) + '</span>', q: 'Lis le mot anglais et touche la bonne image.', rep: m[1],
        choix: tous.map(function (x) { return { t: grand(x[0]), v: x[1], dit: x[1] }; }), expl: '<b>' + esc(m[1]) + '</b> = ' + esc(m[2]) + ' ' + m[0] };
      if (mode === 2) return { cle: 'l2' + theme + m[1], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche le mot bien écrit.', dit: [['Écoute.', 'fr'], [m[1], 'en']], rep: m[1],
        choix: tous.map(function (x) { return { t: esc(x[1]), v: x[1] }; }), expl: 'Tu as entendu <b>' + esc(m[1]) + '</b> (' + esc(m[2]) + ').' };
      return { cle: 'l' + theme + m[1], vis: grand(m[0]) + '<div class="petit">' + esc(m[2]) + '</div>', q: 'Quel est le mot anglais ?', rep: m[1],
        choix: tous.map(function (x) { return { t: esc(x[1]), v: x[1], dit: x[1] }; }), ecouteChoix: true,
        expl: esc(m[2]) + ' = <b>' + esc(m[1]) + '</b>' }; };
  }
  /* Jours et mois : traduire dans les deux sens, ou trouver celui qui suit (dire la date, programme de CM1) */
  function suite(theme, quoi) {
    var tr = [traduire([theme], 'en'), traduire([theme], 'fr')];
    return function (R) { if (R.ent(0, 2)) return tr[R.ent(0, 1)](R);
      var l = T[theme], i = R.ent(0, l.length - 1), b = l[(i + 1) % l.length][1], q = 'What ' + quoi + ' comes after ' + l[i][1] + '?';
      return { cle: 'su' + l[i][1], vis: '<span class="ph">' + esc(q) + '</span>', q: 'Réponds en anglais.', dit: q, rep: b, choix: R.qcm(b, R.mel(l.map(function (x) { return x[1]; })).filter(function (x) { return x !== l[i][1]; }), 4).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 2, expl: 'Après ' + esc(l[i][1]) + ' (' + esc(l[i][2]) + ') vient <b>' + esc(b) + '</b> (' + esc(l[(i + 1) % l.length][2]) + ').' };
    };
  }
  function traduire(themes, sens) {
    return function (R) { var l = []; themes.forEach(function (t) { l = l.concat(T[t]); }); var m = R.un(l), leurres = R.tirer(l, 3, m);
      if (sens === 'fr') return { cle: 'tf' + m[1], vis: '<span class="ph">' + esc(m[1]) + '</span>', q: 'Que veut dire cette phrase ?', dit: m[1], rep: m[2], choix: R.mel([m].concat(leurres)).map(function (x) { return { t: esc(x[2]), v: x[2] }; }), cols: 1, expl: esc(m[1]) + ' = ' + esc(m[2]) };
      return { cle: 'te' + m[1], vis: '<span class="ph">' + esc(m[2]) + '</span>', q: 'Comment dit-on en anglais ?', rep: m[1], choix: R.mel([m].concat(leurres)).map(function (x) { return { t: esc(x[1]), v: x[1], dit: x[1] }; }), ecouteChoix: true, cols: 1, expl: esc(m[2]) + ' = ' + esc(m[1]) };
    };
  }

  /* phrase à trous : [phrase avec …, bonne, [leurres], explication en français] ; la phrase complète est lue en anglais */
  function trou(L, q, cols) {
    return function (R) { var x = R.un(L); return { cle: q + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: q, rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(function (c) { return { t: esc(c), v: c, dit: c }; }), ecouteChoix: true, cols: cols || 2, expl: '<b>' + esc(x[0].replace('…', x[1])) + '</b> ' + esc(x[3]) }; };
  }
  var BE = [['I … happy.', 'am', ['is', 'are'], 'Avec I : am.'], ['She … my sister.', 'is', ['am', 'are'], 'Avec he, she, it : is.'], ['We … friends.', 'are', ['is', 'am'], 'Avec we, you, they : are.'], ['The cat … black.', 'is', ['are', 'am'], 'The cat = it : is.'], ['They … at school.', 'are', ['is', 'am'], 'They : are.'], ['You … tall.', 'are', ['is', 'am'], 'You : are.'], ['It … cold today.', 'is', ['are', 'am'], 'It : is.'], ['My parents … at home.', 'are', ['is', 'am'], 'My parents = they : are.'], ['He … ten.', 'is', ['are', 'am'], 'He : is.'], ['I … not hungry.', 'am', ['is', 'are'], 'I : am.']];
  var HAVE = [['I … got a dog.', 'have', ['has'], 'Avec I, you, we, they : have got.'], ['She … got blue eyes.', 'has', ['have'], 'Avec he, she, it : has got.'], ['We … got a big house.', 'have', ['has'], 'We : have got.'], ['Tom … got a bike.', 'has', ['have'], 'Tom = he : has got.'], ['They … got two cats.', 'have', ['has'], 'They : have got.'], ['My dog … got long ears.', 'has', ['have'], 'My dog = it : has got.'], ['You … got a nice T-shirt.', 'have', ['has'], 'You : have got.'], ['He … got a sister.', 'has', ['have'], 'He : has got.']];
  var QUEST = [['… is your name?', 'What', ['Where', 'Who'], 'What = quoi, quel.'], ['… do you live?', 'Where', ['What', 'When'], 'Where = où.'], ['… is your birthday? — In May.', 'When', ['Where', 'Who'], 'When = quand.'], ['… old are you?', 'How', ['What', 'Who'], 'How old = quel âge.'], ['… is this boy? — He is my brother.', 'Who', ['What', 'Where'], 'Who = qui.'], ['Hello! … are you? — I\'m fine, thank you.', 'How', ['Who', 'Where'], 'How are you? = comment vas-tu ?'], ['… colour is your bag?', 'What', ['Who', 'How'], 'What colour = quelle couleur.'], ['… is my pencil?', 'Where', ['When', 'Who'], 'Where = où.'], ['… many cats have you got?', 'How', ['What', 'Where'], 'How many = combien.'], ['… is your favourite singer?', 'Who', ['When', 'Why'], 'Who = qui.'], ['… is your teacher? — Mrs Smith.', 'Who', ['When', 'Where'], 'Who = qui.'], ['… is the cat? Under the table.', 'Where', ['Who', 'When'], 'Where = où.'], ['… is lunch? At twelve o\'clock.', 'When', ['Where', 'Who'], 'When = quand.'], ['… is your favourite colour?', 'What', ['Who', 'Where'], 'What = quel.'], ['… many brothers have you got?', 'How', ['What', 'Who'], 'How many = combien.'], ['… is the weather like?', 'What', ['Who', 'When'], 'Pour demander le temps qu\'il fait, on commence par What.'], ['… are you from?', 'Where', ['Who', 'How'], 'Where = où (d\'où viens-tu ?).'], ['… time is it?', 'What', ['When', 'Who'], 'What time = quelle heure.'], ['… is your best friend? — Tom.', 'Who', ['What', 'Where'], 'Who = qui.'], ['… are the summer holidays? In July and August.', 'When', ['Who', 'How'], 'When = quand.']];
  var HEURES = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  function heureEn(h, m) { var s = h % 12 || 12, n = (h % 12) + 1; return m === 0 ? HEURES[s] + ' o\'clock' : m === 15 ? 'quarter past ' + HEURES[s] : m === 30 ? 'half past ' + HEURES[s] : 'quarter to ' + HEURES[n]; }
  var ORD = [['1st', 'first'], ['2nd', 'second'], ['3rd', 'third'], ['4th', 'fourth'], ['5th', 'fifth'], ['6th', 'sixth'], ['7th', 'seventh'], ['8th', 'eighth'], ['9th', 'ninth'], ['10th', 'tenth'], ['12th', 'twelfth'], ['20th', 'twentieth'], ['21st', 'twenty-first'], ['31st', 'thirty-first'], ['11th', 'eleventh'], ['13th', 'thirteenth'], ['15th', 'fifteenth'], ['22nd', 'twenty-second'], ['23rd', 'twenty-third'], ['25th', 'twenty-fifth'], ['30th', 'thirtieth']];
  var UK = [['🇬🇧', 'What is the capital of the United Kingdom?', 'London', ['Paris', 'Dublin', 'Edinburgh'], 'Londres est la capitale du Royaume-Uni (et de l\'Angleterre).'], ['🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'What is the capital of Scotland?', 'Edinburgh', ['London', 'Cardiff', 'Belfast'], 'Édimbourg, capitale de l\'Écosse.'], ['🏴󠁧󠁢󠁷󠁬󠁳󠁿', 'What is the capital of Wales?', 'Cardiff', ['Edinburgh', 'London', 'Dublin'], 'Cardiff, capitale du pays de Galles.'], ['🇮🇪', 'What is the capital of Ireland?', 'Dublin', ['Belfast', 'London', 'Cardiff'], 'Dublin, capitale de l\'Irlande (pays indépendant).'], ['🇺🇸', 'What is the capital of the USA?', 'Washington', ['New York', 'London', 'Ottawa'], 'Washington (pas New York !).'], ['👑', 'Who lives in Buckingham Palace?', 'the King', ['the President', 'the Prime Minister', 'Harry Potter'], 'Le roi du Royaume-Uni, Charles III, a pour résidence officielle Buckingham Palace, à Londres.'], ['🕰️', 'What is Big Ben?', 'a big bell', ['a big bus', 'a big boat', 'a big bridge'], 'Big Ben est la grosse cloche de la tour de l\'horloge, à Londres.'], ['🚌', 'What colour are London buses?', 'red', ['blue', 'green', 'yellow'], 'Les bus à impériale (double-deckers) de Londres sont rouges.'], ['🍵', 'At 5 o\'clock, British people drink…', 'tea', ['coffee', 'milk', 'juice'], 'Le thé de 5 heures (afternoon tea).'], ['🚗', 'In the UK, people drive on the…', 'left', ['right', 'middle', 'top'], 'Au Royaume-Uni, on roule à gauche.'], ['☕', 'What is a typical British breakfast?', 'eggs and bacon', ['pizza', 'soup', 'pasta'], 'Le « full English breakfast » : œufs, bacon, saucisses, haricots à la tomate.'], ['🎡', 'What is the London Eye?', 'a big wheel', ['a big eye', 'a big tower', 'a big shop'], 'Le London Eye est la grande roue de Londres, au bord de la Tamise.'], ['🌊', 'What is the river in London?', 'the Thames', ['the Seine', 'the Loire', 'the Rhine'], 'La Tamise (the Thames) traverse Londres.'], ['💷', 'What is the money in the UK?', 'the pound', ['the euro', 'the dollar', 'the franc'], 'La livre sterling (pound) : £.'], ['🚇', 'What is the London underground called?', 'the Tube', ['the Metro', 'the Bus', 'the Train'], 'Le métro de Londres s\'appelle « the Tube ».'], ['🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'What is the capital of England?', 'London', ['Cardiff', 'Edinburgh', 'Belfast'], 'Londres, capitale de l\'Angleterre et du Royaume-Uni.'], ['🎆', 'What do British people celebrate on 5th November?', 'Bonfire Night', ['Christmas', 'Easter', 'Halloween'], 'Le 5 novembre, Bonfire Night : feux de joie et feux d\'artifice.'], ['🚂', 'Which tunnel goes from France to England?', 'the Channel Tunnel', ['the Thames Tunnel', 'the Big Tunnel', 'the Paris Tunnel'], 'Le tunnel sous la Manche relie la France et l\'Angleterre.']];

  /* ---------- nouveaux jeux CP et CM1 (langues vivantes : saluer, remercier, comprendre les consignes de la classe, exprimer ses goûts) ---------- */
  T.salut = [['👋', 'Hello!', 'bonjour, salut'], ['🚶', 'Goodbye!', 'au revoir'], ['🙏', 'Thank you!', 'merci'], ['🌙', 'Good night!', 'bonne nuit'], ['🌅', 'Good morning!', 'bonjour, le matin'], ['😔', 'Sorry!', 'pardon'], ['👍', 'Yes!', 'oui'], ['👎', 'No!', 'non'], ['🎂', 'Happy birthday!', 'joyeux anniversaire'], ['🌇', 'Good afternoon!', 'bon après-midi'], ['👋', 'See you soon!', 'à bientôt'], ['🤗', 'Welcome!', 'bienvenue'], ['🌟', 'Well done!', 'bravo'], ['🙂', 'Please!', 's\'il te plaît']];
  T.consignes = [['🧍', 'Stand up!', 'lève-toi'], ['🪑', 'Sit down!', 'assieds-toi'], ['👂', 'Listen!', 'écoute'], ['👀', 'Look!', 'regarde'], ['🤫', 'Be quiet!', 'silence'], ['📖', 'Open your book!', 'ouvre ton livre'], ['🖍️', 'Draw!', 'dessine'], ['🎤', 'Sing!', 'chante'], ['👏', 'Clap your hands!', 'tape dans tes mains'], ['🙋', 'Raise your hand!', 'lève la main'], ['🔁', 'Repeat!', 'répète']];
  T.classe = [['📖', 'Open your book.', 'Ouvre ton livre.'], ['📕', 'Close your book.', 'Ferme ton livre.'], ['🔁', 'Listen and repeat.', 'Écoute et répète.'], ['🙋', 'Raise your hand.', 'Lève la main.'], ['❓', 'I don\'t understand.', 'Je ne comprends pas.'], ['🔊', 'Can you repeat, please?', 'Peux-tu répéter, s\'il te plaît ?'], ['🗣️', 'How do you say this in English?', 'Comment dit-on cela en anglais ?'], ['🚻', 'Can I go to the toilet, please?', 'Puis-je aller aux toilettes, s\'il te plaît ?'], ['👥', 'Work in pairs.', 'Travaillez par deux.'], ['✏️', 'Take out your pencil.', 'Sors ton crayon.'], ['🧹', 'Tidy up, please.', 'Rangez, s\'il vous plaît.'], ['🚪', 'Close the door, please.', 'Ferme la porte, s\'il te plaît.']];
  var GOUTS = [['🍎', 'apples', 'les pommes'], ['🍌', 'bananas', 'les bananes'], ['🥕', 'carrots', 'les carottes'], ['🍕', 'pizza', 'la pizza'], ['🧀', 'cheese', 'le fromage'], ['🍫', 'chocolate', 'le chocolat'], ['🍓', 'strawberries', 'les fraises'], ['🥛', 'milk', 'le lait'], ['🍦', 'ice cream', 'la glace'], ['🥚', 'eggs', 'les œufs'], ['🐟', 'fish', 'le poisson'], ['🍞', 'bread', 'le pain']];

  /* ---------- CM2 : générateurs (sujet × complément) au lieu de listes fixes ---------- */
  var SUJETS = [['I', 'am', 'have', 'Avec I : am / have got.'], ['You', 'are', 'have', 'Avec you : are / have got.'], ['He', 'is', 'has', 'Avec he, she, it : is / has got.'], ['She', 'is', 'has', 'Avec he, she, it : is / has got.'], ['We', 'are', 'have', 'Avec we : are / have got.'], ['They', 'are', 'have', 'Avec they : are / have got.'],
    ['Tom', 'is', 'has', 'Tom = he : is / has got.'], ['Lucy', 'is', 'has', 'Lucy = she : is / has got.'], ['My brother', 'is', 'has', 'My brother = he : is / has got.'], ['My sister', 'is', 'has', 'My sister = she : is / has got.'], ['My parents', 'are', 'have', 'My parents = they : are / have got.'], ['Tom and Lucy', 'are', 'have', 'Tom and Lucy = they : are / have got.']];
  var ETRE = ['happy', 'at school', 'tall', 'hungry', 'in the kitchen', 'from London', 'tired', 'in the garden', 'very kind', 'at home', 'not sad', 'ready'];
  var AVOIR = ['a dog', 'a red bike', 'two cats', 'blue eyes', 'a big house', 'long hair', 'a new schoolbag', 'three pencils', 'a funny hat', 'a little garden'];
  var VERBES = [['play', 'played', 'playing', 'football'], ['watch', 'watched', 'watching', 'a film'], ['visit', 'visited', 'visiting', 'London'], ['cook', 'cooked', 'cooking', 'dinner'], ['paint', 'painted', 'painting', 'a picture'], ['clean', 'cleaned', 'cleaning', 'the kitchen'], ['walk', 'walked', 'walking', 'to school'], ['listen', 'listened', 'listening', 'to music'], ['help', 'helped', 'helping', 'the teacher'], ['dance', 'danced', 'dancing', 'at the party']];
  var QUAND = [['Yesterday', 'passe'], ['Last week', 'passe'], ['Last summer', 'passe'], ['Tomorrow', 'futur'], ['Next week', 'futur'], ['Next summer', 'futur'], ['Now', 'continu'], ['At the moment', 'continu'], ['Look!', 'continu']];
  var SUJ3 = [['I', 'am'], ['We', 'are'], ['They', 'are'], ['She', 'is'], ['He', 'is'], ['My friends', 'are']];
  var COMPARER = [['🐘', 'An elephant', 3000, '🐭', 'a mouse', 0.02, 'bigger', 'smaller', 'Un éléphant est plus grand qu\'une souris.'], ['🐆', 'A cheetah', 100, '🐌', 'a snail', 0.01, 'faster', 'slower', 'Le guépard court bien plus vite que l\'escargot.'], ['🦒', 'A giraffe', 5, '🐕', 'a dog', 0.6, 'taller', 'shorter', 'La girafe est plus grande que le chien.'],
    ['✈️', 'A plane', 900, '🚲', 'a bike', 20, 'faster', 'slower', 'L\'avion va plus vite que le vélo.'], ['🐋', 'A whale', 30, '🐟', 'a fish', 0.3, 'bigger', 'smaller', 'La baleine est plus grosse que le poisson.'], ['🏔️', 'A mountain', 4800, '🏠', 'a house', 10, 'higher', 'lower', 'La montagne est plus haute que la maison.'],
    ['🐢', 'A tortoise', 0.3, '🐇', 'a rabbit', 50, 'slower', 'faster', 'La tortue est plus lente que le lapin.'], ['🐜', 'An ant', 0.005, '🐈', 'a cat', 0.3, 'smaller', 'bigger', 'La fourmi est plus petite que le chat.'], ['☀️', 'The Sun', 1392000, '🌍', 'the Earth', 12742, 'bigger', 'smaller', 'Le Soleil est bien plus gros que la Terre.'], ['🚀', 'A rocket', 28000, '🚗', 'a car', 130, 'faster', 'slower', 'La fusée va plus vite que la voiture.']];
  var REGLES = [['🚲', 'You … wear a helmet on a bike.', 'must', 'C\'est obligatoire : <b>must</b>.'], ['🏊', 'You … run near the swimming pool.', 'mustn\'t', 'C\'est interdit : <b>mustn\'t</b>.'], ['🚦', 'You … cross when the light is red.', 'mustn\'t', 'Interdit : <b>mustn\'t</b>.'], ['🧼', 'You … wash your hands before lunch.', 'must', 'Obligatoire : <b>must</b>.'],
    ['📚', 'You … shout in the library.', 'mustn\'t', 'Interdit : <b>mustn\'t</b>.'], ['🚗', 'You … wear a seat belt in the car.', 'must', 'Obligatoire : <b>must</b>.'], ['🍬', 'You … eat sweets in class.', 'mustn\'t', 'Interdit : <b>mustn\'t</b>.'], ['🦷', 'You … brush your teeth every day.', 'must', 'Obligatoire : <b>must</b>.'],
    ['🔥', 'You … touch the hot oven.', 'mustn\'t', 'Interdit : <b>mustn\'t</b>.'], ['🏫', 'You … be on time for school.', 'must', 'Obligatoire : <b>must</b>.'], ['🐕', 'You … pull the dog\'s tail.', 'mustn\'t', 'Interdit : <b>mustn\'t</b>.'], ['🗑️', 'You … put your rubbish in the bin.', 'must', 'Obligatoire : <b>must</b>.'], ['🙋', 'You … raise your hand to speak in class.', 'must', 'Obligatoire : <b>must</b>.'], ['🏃', 'You … run in the corridor.', 'mustn\'t', 'Interdit : <b>mustn\'t</b>.'], ['🌳', 'You … throw litter in the park.', 'mustn\'t', 'Interdit : <b>mustn\'t</b>.'], ['📵', 'You … use your phone in class.', 'mustn\'t', 'Interdit : <b>mustn\'t</b>.'], ['🤝', 'You … be kind to your friends.', 'must', 'Obligatoire : <b>must</b>.'], ['🚸', 'You … look left and right before you cross the road.', 'must', 'Obligatoire : <b>must</b>.']];
  var SAVOIR = [['🏊', 'swim', 'nager'], ['🚲', 'ride a bike', 'faire du vélo'], ['🎹', 'play the piano', 'jouer du piano'], ['⚽', 'play football', 'jouer au football'], ['🧗', 'climb a tree', 'grimper à un arbre'], ['🎤', 'sing', 'chanter'], ['🛼', 'skate', 'faire du patin'], ['🍳', 'cook', 'cuisiner'], ['🤸', 'do a cartwheel', 'faire la roue'], ['💃', 'dance', 'danser'], ['🎸', 'play the guitar', 'jouer de la guitare'], ['⛷️', 'ski', 'skier']];
  var POSS = [['I', 'my', 'Avec I : <b>my</b> (mon, ma, mes).'], ['You', 'your', 'Avec you : <b>your</b> (ton, ta, tes).'], ['Tom', 'his', 'Tom est un garçon : <b>his</b> (son, sa, ses à lui).'], ['Lucy', 'her', 'Lucy est une fille : <b>her</b> (son, sa, ses à elle).'], ['My brother', 'his', 'Mon frère : <b>his</b> (à lui).'], ['My sister', 'her', 'Ma sœur : <b>her</b> (à elle).'], ['Grandpa', 'his', 'Papy : <b>his</b> (à lui).'], ['Mum', 'her', 'Maman : <b>her</b> (à elle).']];
  var OBJETS_P = [['🎒', 'bag'], ['🐕', 'dog'], ['🚲', 'bike'], ['📕', 'book'], ['🧢', 'cap'], ['✏️', 'pencil'], ['🧸', 'teddy bear'], ['⚽', 'ball']];

  var A = [
    /* ===================== CP ===================== */
    { id: 'christmas', niv: 'CP', emoji: '🎄', titre: 'Christmas', desc: 'Les mots de Noël', lang: 'en', gen: ecouter('noel') },
    { id: 'colors', niv: 'CP', emoji: '🎨', titre: 'Colors', desc: 'Les couleurs', lang: 'en', gen: ecouter('couleurs') },
    { id: 'numbers', niv: 'CP', emoji: '🔢', titre: 'Numbers', desc: 'Les nombres de 1 à 10', lang: 'en', gen: ecouter('nombres') },
    { id: 'animals', niv: 'CP', emoji: '🐶', titre: 'Animals', desc: 'Les animaux', lang: 'en', gen: ecouter('animaux') },
    { id: 'body', niv: 'CP', emoji: '✋', titre: 'My body', desc: 'Le corps', lang: 'en', gen: ecouter('corps') },
    { id: 'food', niv: 'CP', emoji: '🍎', titre: 'Food', desc: 'La nourriture', lang: 'en', gen: ecouter('nourriture') },
    { id: 'clothes', niv: 'CP', emoji: '👕', titre: 'Clothes', desc: 'Les vêtements', lang: 'en', gen: ecouter('vetements') },
    { id: 'family', niv: 'CP', emoji: '👨‍👩‍👧', titre: 'Family', desc: 'La famille', lang: 'en', gen: ecouter('famille') },
    { id: 'weather', niv: 'CP', emoji: '🌦️', titre: 'Weather', desc: 'La météo', lang: 'en', gen: ecouter('meteo') },
    { id: 'feelings', niv: 'CP', emoji: '😀', titre: 'Feelings', desc: 'Les émotions', lang: 'en', gen: ecouter('emotions') },

    { id: 'hello', niv: 'CP', emoji: '👋', titre: 'Hello!', desc: 'Saluer, remercier', lang: 'en',
      gen: function (R) { var l = T.salut, m = R.un(l), leurres = R.tirer(l, 3, m);
        return { cle: 'sa' + m[1], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche ce que ça veut dire.', dit: [['Écoute.', 'fr'], [m[1], 'en']], rep: m[1],
          choix: R.mel([m].concat(leurres)).map(function (x) { return { t: grand(x[0]) + '<div class="petit">' + esc(x[2]) + '</div>', v: x[1], dit: x[1] }; }),
          expl: '« ' + esc(m[1]) + ' » veut dire « ' + esc(m[2]) + ' ».' }; } },
    { id: 'classroom', niv: 'CP', emoji: '🧍', titre: 'Stand up!', desc: 'Les consignes de la classe', lang: 'en', gen: ecouter('consignes') },

    /* ===================== CE1 ===================== */
    { id: 'christmas-ce1', niv: 'CE1', emoji: '🎅', titre: 'Christmas', desc: 'Les mots de Noël', lang: 'en', gen: ecouter('noel') },
    { id: 'numbers-20', niv: 'CE1', emoji: '🔢', titre: 'Numbers 11 to 20', desc: 'Les nombres de 11 à 20', lang: 'en', gen: ecouter('nombres20') },
    { id: 'shapes', niv: 'CE1', emoji: '⭐', titre: 'Shapes', desc: 'Les formes', lang: 'en', gen: ecouter('formes') },
    { id: 'toys', niv: 'CE1', emoji: '🧸', titre: 'Toys', desc: 'Les jouets', lang: 'en', gen: ecouter('jouets') },
    { id: 'actions', niv: 'CE1', emoji: '🏃', titre: 'Actions', desc: 'Courir, sauter, nager…', lang: 'en', gen: ecouter('actions') },
    { id: 'house', niv: 'CE1', emoji: '🏠', titre: 'My house', desc: 'Les pièces de la maison', lang: 'en', gen: ecouter('maison') },
    { id: 'transport', niv: 'CE1', emoji: '🚌', titre: 'Transport', desc: 'Les moyens de transport', lang: 'en', gen: ecouter('transports') },

    /* ===================== CE2 ===================== */
    { id: 'read-christmas', niv: 'CE2', emoji: '🎁', titre: 'Lire : Christmas', desc: 'Le mot anglais de Noël', lang: 'en', gen: lire('noel') },
    { id: 'nature', niv: 'CE2', emoji: '🌳', titre: 'Nature', desc: 'Arbre, fleur, mer, montagne', lang: 'en', gen: ecouter('nature') },
    { id: 'sports', niv: 'CE2', emoji: '⚽', titre: 'Sports', desc: 'Les sports', lang: 'en', gen: ecouter('sports') },
    { id: 'jobs', niv: 'CE2', emoji: '🧑‍🚒', titre: 'Jobs', desc: 'Les métiers', lang: 'en', gen: ecouter('metiers') },
    { id: 'fruits', niv: 'CE2', emoji: '🍍', titre: 'Fruits', desc: 'Les fruits', lang: 'en', gen: ecouter('fruits') },
    { id: 'read-toys', niv: 'CE2', emoji: '🪁', titre: 'Lire : toys', desc: 'Le mot anglais du jouet', lang: 'en', gen: lire('jouets') },
    { id: 'read-house', niv: 'CE2', emoji: '🛋️', titre: 'Lire : my house', desc: 'Le mot anglais de la pièce', lang: 'en', gen: lire('maison') },

    /* ===================== CM1 ===================== */
    { id: 'christmas-phrases', niv: 'CM1', emoji: '🎄', titre: 'Merry Christmas!', desc: 'Les phrases de Noël', lang: 'en', gen: traduire(['noelPhrases'], 'fr') },
    { id: 'days', niv: 'CM1', emoji: '📅', titre: 'Les jours', desc: 'Monday, Tuesday…', lang: 'en', gen: suite('jours', 'day') },
    { id: 'numbers-100', niv: 'CM1', emoji: '💯', titre: 'Numbers to 100', desc: 'J\'entends, j\'écris le nombre', lang: 'en',
      gen: function (R) { var n = R.ent(11, 100); return { cle: 'n' + n, vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute le nombre en anglais et écris-le en chiffres.', dit: en(n), rep: n, saisie: 'nombre', expl: n + ' = ' + en(n) }; } },
    { id: 'months', niv: 'CM1', emoji: '🗓️', titre: 'Les mois', desc: 'January, February…', lang: 'en', gen: suite('mois', 'month') },
    { id: 'school', niv: 'CM1', emoji: '🎒', titre: 'At school', desc: 'Les objets de la classe', lang: 'en', gen: lire('ecole') },
    { id: 'read-animals', niv: 'CM1', emoji: '🦁', titre: 'Lire : animals', desc: 'Le mot anglais de l\'image', lang: 'en', gen: lire('animaux') },
    { id: 'read-food', niv: 'CM1', emoji: '🍕', titre: 'Lire : food', desc: 'Le mot anglais de l\'image', lang: 'en', gen: lire('nourriture') },
    { id: 'read-clothes', niv: 'CM1', emoji: '🧥', titre: 'Lire : clothes et body', desc: 'Vêtements et corps', lang: 'en', gen: function (R) { return lire(R.ent(0, 1) ? 'vetements' : 'corps')(R); } },
    { id: 'translate', niv: 'CM1', emoji: '🔁', titre: 'Traduire', desc: 'Du français vers l\'anglais', lang: 'en', gen: traduire(['couleurs', 'animaux', 'famille', 'emotions', 'meteo'], 'en') },
    { id: 'phrases', niv: 'CM1', emoji: '💬', titre: 'Phrases utiles', desc: 'Hello! How are you?', lang: 'en', gen: traduire(['phrases'], 'fr') },

    { id: 'likes', niv: 'CM1', emoji: '😋', titre: 'I like, I don\'t like', desc: 'Dire ce qu\'on aime', lang: 'en',
      gen: function (R) { var m = R.un(GOUTS), aime = R.ent(0, 1);
        if (R.ent(0, 2) === 0) return { cle: 'dy' + m[1] + aime, vis: grand(m[0]) + ' ' + grand(aime ? '👍' : '👎') + '<div class="ph">Do you like ' + esc(m[1]) + '?</div>', q: 'Que répond l\'enfant ?', dit: 'Do you like ' + m[1] + '?', rep: aime ? 'Yes, I do.' : 'No, I don\'t.', choix: ['Yes, I do.', 'No, I don\'t.'].map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1, expl: 'Do you like…? Oui : <b>Yes, I do.</b> Non : <b>No, I don\'t.</b>' };
        var autre = R.un(GOUTS.filter(function (x) { return x !== m; })), ph = function (a, g) { return (a ? 'I like ' : 'I don\'t like ') + g[1] + '.'; }, bonne = ph(aime, m);
        return { cle: 'lk' + m[1] + aime, vis: grand(m[0]) + ' ' + grand(aime ? '😋' : '🤢'), q: 'Quelle phrase va avec l\'image ?', rep: bonne, choix: R.mel([bonne, ph(!aime, m), ph(aime, autre), ph(!aime, autre)]).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1, expl: '<b>' + esc(bonne) + '</b> = ' + (aime ? 'J\'aime ' : 'Je n\'aime pas ') + esc(m[2]) + '.' }; } },
    { id: 'classroom-en', niv: 'CM1', emoji: '🏫', titre: 'Classroom English', desc: 'Parler en classe', lang: 'en', gen: function (R) { return traduire(['classe'], R.ent(0, 1) ? 'fr' : 'en')(R); } },

    /* ===================== CM2 ===================== */
    { id: 'christmas-say', niv: 'CM2', emoji: '🎅', titre: 'Say it in English', desc: 'Souhaiter Noël en anglais', lang: 'en', gen: traduire(['noelPhrases'], 'en') },
    { id: 'to-be', niv: 'CM2', emoji: '🙂', titre: 'Am, is, are', desc: 'Le verbe to be', lang: 'en', gen: function (R) { if (R.ent(0, 2) === 0) return trou(BE, 'Complète avec le verbe « to be ».', 3)(R);
        var su = R.un(SUJETS), c = R.un(ETRE), ph = su[0] + ' … ' + c + '.';
        return { cle: 'be' + su[0] + c, vis: '<span class="ph">' + esc(ph) + '</span>', q: 'Complète avec le verbe « to be ».', rep: su[1], choix: ['am', 'is', 'are'].map(function (x) { return { t: x, v: x, dit: x }; }), ecouteChoix: true, cols: 3, expl: '<b>' + esc(su[0] + ' ' + su[1] + ' ' + c) + '.</b> ' + esc(su[3].replace(' / have got', '').replace(' / has got', '')) }; } },
    { id: 'have-got', niv: 'CM2', emoji: '🎁', titre: 'Have got, has got', desc: 'Dire ce qu\'on a', lang: 'en', gen: function (R) { if (R.ent(0, 2) === 0) return trou(HAVE, 'Have ou has ?', 2)(R);
        var su = R.un(SUJETS), c = R.un(AVOIR), ph = su[0] + ' … got ' + c + '.';
        return { cle: 'hg' + su[0] + c, vis: '<span class="ph">' + esc(ph) + '</span>', q: 'Have ou has ?', rep: su[2], choix: ['have', 'has'].map(function (x) { return { t: x, v: x, dit: x }; }), ecouteChoix: true, cols: 2, expl: '<b>' + esc(su[0] + ' ' + su[2] + ' got ' + c) + '.</b> ' + esc(su[3].replace('am / ', '').replace('are / ', '').replace('is / ', '')) }; } },
    { id: 'questions', niv: 'CM2', emoji: '❓', titre: 'Question words', desc: 'What, where, when, who, how', lang: 'en', gen: trou(QUEST, 'Quel mot commence la question ?', 3) },
    { id: 'time', niv: 'CM2', emoji: '🕒', titre: 'What time is it?', desc: 'O\'clock, half past, quarter to', lang: 'en',
      gen: function (R) { var h = R.ent(1, 12), m = R.un([0, 15, 30, 45]), b = 'It\'s ' + heureEn(h, m), aff = h + ':' + (m < 10 ? '0' : '') + m;
        var faux = [heureEn(h, (m + 30) % 60), heureEn(h % 12 + 1, m), heureEn(h, m === 15 ? 45 : 15)].map(function (x) { return 'It\'s ' + x; });
        return { cle: 'ti' + aff, vis: '<b style="font-size:40px">' + aff + '</b>', q: 'What time is it?', dit: 'What time is it?', rep: b, choix: R.qcm(b, faux, 4).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1, expl: aff + ' = <b>' + esc(b) + '</b>' }; } },
    { id: 'ordinals', niv: 'CM2', emoji: '🥇', titre: 'First, second, third…', desc: 'Les nombres ordinaux et les dates', lang: 'en',
      gen: function (R) { var o = R.un(ORD), l = R.tirer(ORD, 3, o); return { cle: 'or' + o[0], vis: '<b style="font-size:40px">' + o[0] + '</b>', q: 'Comment dit-on en anglais ?', rep: o[1], choix: R.mel([o].concat(l)).map(function (x) { return { t: esc(x[1]), v: x[1], dit: x[1] }; }), ecouteChoix: true, cols: 2, expl: o[0] + ' = <b>' + o[1] + '</b>. Les deux dernières lettres de l\'abréviation sont celles du mot (fir<b>st</b>, seco<b>nd</b>, thi<b>rd</b>, four<b>th</b>).' }; } },
    { id: 'uk', niv: 'CM2', emoji: '🇬🇧', titre: 'Discover the UK', desc: 'Pays, capitales et traditions', lang: 'en',
      gen: function (R) { var x = R.un(UK); return { cle: 'uk' + x[1], vis: '<span style="font-size:48px">' + x[0] + '</span>', q: esc(x[1]), dit: x[1], rep: x[2], choix: R.mel([x[2]].concat(x[3])).map(function (c) { return { t: esc(c), v: c, dit: c }; }), ecouteChoix: true, cols: 2, expl: esc(x[4]) }; } },

    /* ===================== nouveaux jeux du programme (BO n° 12 du 19/03/2026), ajoutés en fin de liste pour garder les autocollants ===================== */
    { id: 'i-can', niv: 'CM1', emoji: '💪', titre: 'I can, I can\'t', desc: 'Dire ce qu\'on sait faire', lang: 'en',
      gen: function (R) { var m = R.un(SAVOIR), ok = R.ent(0, 1), autre = R.un(SAVOIR.filter(function (x) { return x !== m; })), ph = function (a, g) { return (a ? 'I can ' : 'I can\'t ') + g[1] + '.'; }, bonne = ph(ok, m);
        if (R.ent(0, 2) === 0) { var qq = 'Can you ' + m[1] + '?'; return { cle: 'cy' + m[1] + ok, vis: grand(m[0]) + ' ' + grand(ok ? '✅' : '❌') + '<div class="ph">' + esc(qq) + '</div>', q: 'Que répond l\'enfant ?', dit: qq, rep: ok ? 'Yes, I can.' : 'No, I can\'t.', choix: ['Yes, I can.', 'No, I can\'t.'].map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1, expl: 'Can you…? Oui : <b>Yes, I can.</b> Non : <b>No, I can\'t.</b>' }; }
        return { cle: 'ic' + m[1] + ok, vis: grand(m[0]) + ' ' + grand(ok ? '✅' : '❌'), q: 'Quelle phrase va avec l\'image ?', rep: bonne, choix: R.mel([bonne, ph(!ok, m), ph(ok, autre), ph(!ok, autre)]).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1, expl: '<b>' + esc(bonne) + '</b> = ' + (ok ? 'Je sais ' : 'Je ne sais pas ') + esc(m[2]) + '.' }; } },
    { id: 'my-his-her', niv: 'CM1', emoji: '👫', titre: 'My, your, his, her', desc: 'À qui est-ce ?', lang: 'en',
      gen: function (R) { var p = R.un(POSS), o = R.un(OBJETS_P), ph = p[0] + ' has got a ' + o[1] + '. It\'s … ' + o[1] + '.';
        if (p[0] === 'I') ph = 'I have got a ' + o[1] + '. It\'s … ' + o[1] + '.'; else if (p[0] === 'You') ph = 'You have got a ' + o[1] + '. It\'s … ' + o[1] + '.';
        return { cle: 'po' + p[0] + o[1], vis: grand(o[0]) + '<div class="ph">' + esc(ph) + '</div>', q: 'Quel mot complète la phrase ?', rep: p[1], choix: ['my', 'your', 'his', 'her'].map(function (x) { return { t: x, v: x, dit: x }; }), ecouteChoix: true, cols: 2, expl: '<b>' + esc(ph.replace('…', p[1])) + '</b> ' + p[2] }; } },
    { id: 'yesterday-tomorrow', niv: 'CM2', emoji: '⏳', titre: 'Yesterday, now, tomorrow', desc: 'Passé, présent, futur', lang: 'en',
      gen: function (R) { var v = R.un(VERBES), w = R.un(QUAND), su = R.un(SUJ3), f = { passe: v[1], futur: 'will ' + v[0], continu: su[1] + ' ' + v[2] };
        var debut = w[0] === 'Look!' ? 'Look! ' + su[0] : w[0] + ', ' + (su[0] === 'I' ? 'I' : su[0].charAt(0).toLowerCase() + su[0].slice(1)), ph = debut + ' … ' + v[3] + '.', b = f[w[1]];
        return { cle: 'yt' + w[0] + su[0] + v[0], vis: '<span class="ph">' + esc(ph) + '</span>', q: 'Quelle forme du verbe ?', rep: b, choix: R.mel([f.passe, f.futur, f.continu]).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1,
          expl: '<b>' + esc(ph.replace('…', b)) + '</b> ' + { passe: 'Passé (yesterday, last…) : verbe + <b>ed</b>.', futur: 'Futur (tomorrow, next…) : <b>will</b> + verbe.', continu: 'En ce moment (now, look!) : <b>am, is, are</b> + verbe en <b>-ing</b>.' }[w[1]] }; } },
    { id: 'bigger-than', niv: 'CM2', emoji: '🐘', titre: 'Bigger than', desc: 'Comparer en anglais', lang: 'en',
      gen: function (R) { var c = R.un(COMPARER), inv = R.ent(0, 1), a = inv ? [c[3], majuscule(c[4])] : [c[0], c[1]], b = inv ? [c[0], c[1].charAt(0).toLowerCase() + c[1].slice(1)] : [c[3], c[4]], bon = inv ? c[7] : c[6], faux = inv ? c[6] : c[7], ph = a[1] + ' is … than ' + b[1] + '.';
        return { cle: 'bt' + c[1] + inv, vis: grand(a[0]) + ' ' + grand(b[0]) + '<div class="ph">' + esc(ph) + '</div>', q: 'Quel mot complète la phrase ?', rep: bon, choix: R.mel([bon, faux]).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 2, expl: '<b>' + esc(ph.replace('…', bon)) + '</b> Pour comparer : adjectif + <b>-er</b> + <b>than</b> (big → bigger, fast → faster).' }; } },
    { id: 'must', niv: 'CM2', emoji: '🚦', titre: 'Must, mustn\'t', desc: 'Obligatoire ou interdit ?', lang: 'en',
      gen: function (R) { var x = R.un(REGLES); return { cle: 'mu' + x[1], vis: grand(x[0]) + '<div class="ph">' + esc(x[1]) + '</div>', q: 'Obligatoire ou interdit ?', rep: x[2], choix: ['must', 'mustn\'t'].map(function (c) { return { t: esc(c), v: c, dit: c }; }), ecouteChoix: true, cols: 2, expl: '<b>' + esc(x[1].replace('…', x[2])) + '</b> ' + x[3] }; } }
  ];

  window.MATIERE = { id: 'anglais', niveaux: ['CP', 'CE1', 'CE2', 'CM1', 'CM2'], ateliers: A };
})();
