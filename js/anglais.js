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
    emotions: [['😀', 'happy', 'content'], ['😢', 'sad', 'triste'], ['😠', 'angry', 'en colère'], ['😴', 'tired', 'fatigué'], ['😱', 'scared', 'effrayé'], ['🤒', 'ill', 'malade'], ['😋', 'hungry', 'qui a faim']],
    ecole: [['🖊️', 'pen', 'stylo'], ['✏️', 'pencil', 'crayon'], ['📕', 'book', 'livre'], ['📏', 'ruler', 'règle'], ['✂️', 'scissors', 'ciseaux'], ['🎒', 'schoolbag', 'cartable'], ['📓', 'notebook', 'cahier'], ['🪑', 'chair', 'chaise'], ['🧑‍🏫', 'teacher', 'maître, maîtresse'], ['🖍️', 'crayons', 'crayons de cire']],
    jours: [['1', 'Monday', 'lundi'], ['2', 'Tuesday', 'mardi'], ['3', 'Wednesday', 'mercredi'], ['4', 'Thursday', 'jeudi'], ['5', 'Friday', 'vendredi'], ['6', 'Saturday', 'samedi'], ['7', 'Sunday', 'dimanche']],
    mois: [['1', 'January', 'janvier'], ['2', 'February', 'février'], ['3', 'March', 'mars'], ['4', 'April', 'avril'], ['5', 'May', 'mai'], ['6', 'June', 'juin'], ['7', 'July', 'juillet'], ['8', 'August', 'août'], ['9', 'September', 'septembre'], ['10', 'October', 'octobre'], ['11', 'November', 'novembre'], ['12', 'December', 'décembre']],
    nombres20: [['11', 'eleven', 'onze'], ['12', 'twelve', 'douze'], ['13', 'thirteen', 'treize'], ['14', 'fourteen', 'quatorze'], ['15', 'fifteen', 'quinze'], ['16', 'sixteen', 'seize'], ['17', 'seventeen', 'dix-sept'], ['18', 'eighteen', 'dix-huit'], ['19', 'nineteen', 'dix-neuf'], ['20', 'twenty', 'vingt']],
    formes: [['⭐', 'star', 'étoile'], ['❤️', 'heart', 'cœur'], ['🔺', 'triangle', 'triangle'], ['🟥', 'square', 'carré'], ['⚪', 'circle', 'cercle'], ['🔷', 'diamond', 'losange'], ['▬', 'rectangle', 'rectangle'], ['🌙', 'moon', 'lune']],
    jouets: [['⚽', 'ball', 'ballon'], ['🪀', 'yo-yo', 'yoyo'], ['🧸', 'teddy bear', 'nounours'], ['🪁', 'kite', 'cerf-volant'], ['🚂', 'train', 'train'], ['🚲', 'bike', 'vélo'], ['🤖', 'robot', 'robot'], ['🧩', 'puzzle', 'puzzle'], ['🎈', 'balloon', 'ballon de baudruche'], ['🪆', 'doll', 'poupée']],
    actions: [['🏃', 'run', 'courir'], ['🤸', 'jump', 'sauter'], ['🏊', 'swim', 'nager'], ['💃', 'dance', 'danser'], ['🎤', 'sing', 'chanter'], ['😴', 'sleep', 'dormir'], ['📖', 'read', 'lire'], ['✍️', 'write', 'écrire'], ['🧗', 'climb', 'grimper'], ['🍽️', 'eat', 'manger']],
    maison: [['🛏️', 'bedroom', 'chambre'], ['🍳', 'kitchen', 'cuisine'], ['🛁', 'bathroom', 'salle de bains'], ['🛋️', 'living room', 'salon'], ['🌳', 'garden', 'jardin'], ['🚪', 'door', 'porte'], ['🪟', 'window', 'fenêtre'], ['🏠', 'house', 'maison']],
    transports: [['🚗', 'car', 'voiture'], ['🚌', 'bus', 'bus'], ['🚆', 'train', 'train'], ['✈️', 'plane', 'avion'], ['⛵', 'boat', 'bateau'], ['🚲', 'bike', 'vélo'], ['🚁', 'helicopter', 'hélicoptère'], ['🚜', 'tractor', 'tracteur'], ['🚀', 'rocket', 'fusée']],
    nature: [['🌳', 'tree', 'arbre'], ['🌸', 'flower', 'fleur'], ['☀️', 'sun', 'soleil'], ['🌙', 'moon', 'lune'], ['⭐', 'star', 'étoile'], ['🌊', 'sea', 'mer'], ['⛰️', 'mountain', 'montagne'], ['🍃', 'leaf', 'feuille'], ['🌈', 'rainbow', 'arc-en-ciel'], ['🪨', 'rock', 'rocher']],
    sports: [['⚽', 'football', 'football'], ['🎾', 'tennis', 'tennis'], ['🏊', 'swimming', 'natation'], ['🚴', 'cycling', 'cyclisme'], ['🏀', 'basketball', 'basket'], ['🏉', 'rugby', 'rugby'], ['⛷️', 'skiing', 'ski'], ['🥋', 'judo', 'judo'], ['🤸', 'gymnastics', 'gymnastique'], ['🐎', 'horse riding', 'équitation']],
    metiers: [['🧑‍⚕️', 'doctor', 'médecin'], ['🧑‍🏫', 'teacher', 'enseignant'], ['🧑‍🌾', 'farmer', 'agriculteur'], ['🧑‍🍳', 'cook', 'cuisinier'], ['👮', 'police officer', 'policier'], ['🧑‍🚒', 'firefighter', 'pompier'], ['🧑‍✈️', 'pilot', 'pilote'], ['🧑‍🔧', 'mechanic', 'mécanicien'], ['🧑‍🎨', 'artist', 'artiste'], ['🧑‍🚀', 'astronaut', 'astronaute']],
    fruits: [['🍇', 'grapes', 'raisin'], ['🍐', 'pear', 'poire'], ['🍒', 'cherries', 'cerises'], ['🍋', 'lemon', 'citron'], ['🍍', 'pineapple', 'ananas'], ['🍉', 'watermelon', 'pastèque'], ['🍑', 'peach', 'pêche'], ['🥝', 'kiwi', 'kiwi'], ['🥥', 'coconut', 'noix de coco'], ['🫐', 'blueberries', 'myrtilles']],
    noel: [['🎄', 'Christmas tree', 'sapin de Noël'], ['🎅', 'Father Christmas', 'le Père Noël'], ['🎁', 'present', 'cadeau'], ['⭐', 'star', 'étoile'], ['❄️', 'snow', 'neige'], ['⛄', 'snowman', 'bonhomme de neige'], ['🔔', 'bell', 'cloche'], ['🕯️', 'candle', 'bougie'], ['🦌', 'reindeer', 'renne'], ['🧦', 'stocking', 'chaussette de Noël'], ['🛷', 'sleigh', 'traîneau'], ['🧝', 'elf', 'lutin']],
    noelPhrases: [['🎄', 'Merry Christmas!', 'Joyeux Noël !'], ['🎉', 'Happy New Year!', 'Bonne année !'], ['🎁', 'Here is your present.', 'Voici ton cadeau.'], ['🙏', 'Thank you for the present!', 'Merci pour le cadeau !'], ['❄️', 'It\'s snowing!', 'Il neige !'], ['🎅', 'Father Christmas is coming tonight.', 'Le Père Noël arrive ce soir.'], ['🍽️', 'Christmas dinner is ready.', 'Le repas de Noël est prêt.'], ['🎄', 'We decorate the tree.', 'Nous décorons le sapin.'], ['🧦', 'I hang up my stocking.', 'J\'accroche ma chaussette.'], ['💌', 'I write a letter to Father Christmas.', 'J\'écris une lettre au Père Noël.'], ['🦌', 'Rudolph has got a red nose.', 'Rudolph a un nez rouge.'], ['🍪', 'I leave biscuits for Father Christmas.', 'Je laisse des biscuits pour le Père Noël.'], ['⛄', 'Let\'s build a snowman!', 'Construisons un bonhomme de neige !'], ['🎶', 'We sing Christmas carols.', 'Nous chantons des chants de Noël.'], ['🔔', 'I can hear the bells.', 'J\'entends les cloches.'], ['🎁', 'What do you want for Christmas?', 'Que veux-tu pour Noël ?']],
    phrases: [['👋', 'Hello!', 'Bonjour !'], ['👋', 'Goodbye!', 'Au revoir !'], ['🙂', 'How are you?', 'Comment vas-tu ?'], ['😀', 'I\'m fine, thank you.', 'Je vais bien, merci.'], ['🏷️', 'What\'s your name?', 'Comment t\'appelles-tu ?'], ['🙋', 'My name is Tom.', 'Je m\'appelle Tom.'], ['🎂', 'How old are you?', 'Quel âge as-tu ?'], ['🔟', 'I\'m ten.', 'J\'ai dix ans.'], ['🏠', 'Where do you live?', 'Où habites-tu ?'], ['❤️', 'I like chocolate.', 'J\'aime le chocolat.'], ['👎', 'I don\'t like carrots.', 'Je n\'aime pas les carottes.'], ['🙏', 'Please.', 'S\'il te plaît.'], ['🙏', 'Thank you!', 'Merci !'], ['🌦️', 'What\'s the weather like?', 'Quel temps fait-il ?'], ['🎨', 'What colour is it?', 'De quelle couleur est-ce ?'], ['🤫', 'Be quiet, please.', 'Silence, s\'il vous plaît.'], ['🪑', 'Sit down, please.', 'Assieds-toi, s\'il te plaît.'], ['🧍', 'Stand up!', 'Lève-toi !'], ['🕒', 'What time is it?', 'Quelle heure est-il ?'], ['🐶', 'Have you got a pet?', 'As-tu un animal de compagnie ?']]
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
    animal: [function (w) { return 'What is it? It\'s ' + un(w) + '!'; }, function (w) { return 'Look! ' + majuscule(un(w)) + '!'; }],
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
  /* ---------- CE1 et CE2 (06/12 soir) : nouveaux thèmes (programme de langues vivantes, BO n° 12 du 19 mars 2026) ---------- */
  T.petitdej = [['🥣', 'cereal', 'des céréales'], ['🧃', 'orange juice', 'du jus d\'orange'], ['🍯', 'honey', 'du miel'], ['🧈', 'butter', 'du beurre'], ['🍵', 'tea', 'du thé'], ['🥞', 'pancakes', 'des crêpes'], ['🥐', 'croissant', 'un croissant'], ['🥓', 'bacon', 'du bacon'], ['🍳', 'fried egg', 'un œuf au plat']];
  T.insectes = [['🐝', 'bee', 'abeille'], ['🦋', 'butterfly', 'papillon'], ['🐞', 'ladybird', 'coccinelle'], ['🐜', 'ant', 'fourmi'], ['🕷️', 'spider', 'araignée'], ['🐌', 'snail', 'escargot'], ['🐛', 'caterpillar', 'chenille'], ['🦗', 'grasshopper', 'sauterelle']];
  T.ocean = [['🐳', 'whale', 'baleine'], ['🐬', 'dolphin', 'dauphin'], ['🦈', 'shark', 'requin'], ['🐙', 'octopus', 'pieuvre'], ['🦀', 'crab', 'crabe'], ['🐢', 'turtle', 'tortue'], ['🐧', 'penguin', 'manchot'], ['🦭', 'seal', 'phoque']];
  T.simon = [['🧍', 'Stand up!', 'Lève-toi !'], ['🪑', 'Sit down!', 'Assieds-toi !'], ['👏', 'Clap your hands!', 'Tape dans tes mains !'], ['🤸', 'Jump!', 'Saute !'], ['🙋', 'Put your hand up!', 'Lève la main !'], ['🔄', 'Turn around!', 'Tourne sur toi-même !'], ['🤫', 'Be quiet!', 'Silence !'], ['😌', 'Close your eyes!', 'Ferme les yeux !'], ['💃', 'Dance!', 'Danse !'], ['🚶', 'Walk!', 'Marche !'], ['👋', 'Wave goodbye!', 'Fais au revoir de la main !'], ['😁', 'Smile!', 'Souris !']];
  T.phrasesCe2 = [['🍎', 'I like apples.', 'J\'aime les pommes.'], ['🐶', 'I\'ve got a dog.', 'J\'ai un chien.'], ['🎂', 'I\'m eight.', 'J\'ai huit ans.'], ['🏠', 'I live in Paris.', 'J\'habite à Paris.'], ['⚽', 'I can play football.', 'Je sais jouer au football.'], ['🥦', 'I don\'t like broccoli.', 'Je n\'aime pas le brocoli.'], ['👧', 'This is my sister.', 'C\'est ma sœur.'], ['😴', 'I\'m tired.', 'Je suis fatigué.'], ['🌧️', 'It\'s raining.', 'Il pleut.'], ['🔵', 'My favourite colour is blue.', 'Ma couleur préférée est le bleu.'], ['🐱', 'The cat is under the table.', 'Le chat est sous la table.'], ['🏊', 'I can\'t swim.', 'Je ne sais pas nager.'], ['🥪', 'I\'m hungry.', 'J\'ai faim.'], ['👋', 'See you tomorrow!', 'À demain !'], ['❓', 'Where is my pencil?', 'Où est mon crayon ?'], ['👕', 'I\'m wearing a red T-shirt.', 'Je porte un tee-shirt rouge.']];
  ['cereal', 'orange juice', 'honey', 'butter', 'tea', 'bacon'].forEach(function (w) { MASSE[w] = 1; }); PLUR.pancakes = 1;
  THEME_CADRES.petitdej = ['objet']; THEME_CADRES.insectes = ['objet', 'animal']; THEME_CADRES.ocean = ['objet', 'animal'];
  function grille5(e, n) { var s = '', g = ''; for (var i = 0; i < n; i++) { g += e; if (i % 5 === 4 || i === n - 1) { s += '<span style="display:inline-block;white-space:nowrap;margin:2px 8px">' + g + '</span>'; g = ''; } } return '<div style="font-size:24px;line-height:1.3;max-width:340px;margin:auto">' + s + '</div>'; }
  var CE_ANIM_EN = [['🐱', 'cat', 'cats'], ['🐶', 'dog', 'dogs'], ['🐰', 'rabbit', 'rabbits'], ['🐦', 'bird', 'birds'], ['🐢', 'turtle', 'turtles'], ['🐹', 'hamster', 'hamsters']];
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
        expl: (ph ? 'Tu as entendu : « ' + esc(ph) + ' » ' : '') + m[0] + ' se dit « ' + esc(m[1]) + ' » en anglais (' + esc(m[2]) + ').' }; };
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
      var l = T[theme], i = R.ent(0, l.length - 1), av = R.ent(0, 1), j = av ? (i + l.length - 1) % l.length : (i + 1) % l.length, b = l[j][1], q = 'What ' + quoi + ' comes ' + (av ? 'before ' : 'after ') + l[i][1] + '?';
      return { cle: 'su' + (av ? 'b' : '') + l[i][1], vis: '<span class="ph">' + esc(q) + '</span>', q: 'Réponds en anglais.', dit: q, rep: b, choix: R.qcm(b, R.mel(l.map(function (x) { return x[1]; })).filter(function (x) { return x !== l[i][1]; }), 4).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 2, expl: (av ? 'Avant ' : 'Après ') + esc(l[i][1]) + ' (' + esc(l[i][2]) + ') vient <b>' + esc(b) + '</b> (' + esc(l[j][2]) + ').' };
    };
  }
  function traduire(themes, sens) {
    return function (R) { var l = []; themes.forEach(function (t) { l = l.concat(T[t]); }); var m = R.un(l), leurres = R.tirer(l, 3, m);
      if (sens === 'fr') return { cle: 'tf' + m[1], vis: '<span class="ph">' + esc(m[1]) + '</span>', q: /[ .!?]/.test(m[1]) ? 'Que veut dire cette phrase ?' : 'Que veut dire ce mot ?', dit: m[1], rep: m[2], choix: R.mel([m].concat(leurres)).map(function (x) { return { t: esc(x[2]), v: x[2], dit: [[x[2], 'fr']] }; }), cols: 1, expl: esc(m[1]) + ' = ' + esc(m[2]) };
      return { cle: 'te' + m[1], vis: '<span class="ph">' + esc(m[2]) + '</span>', q: 'Comment dit-on en anglais ?', rep: m[1], choix: R.mel([m].concat(leurres)).map(function (x) { return { t: esc(x[1]), v: x[1], dit: x[1] }; }), ecouteChoix: true, cols: 1, expl: esc(m[2]) + ' = ' + esc(m[1]) };
    };
  }

  /* phrase à trous : [phrase avec …, bonne, [leurres], explication en français] ; la phrase complète est lue en anglais */
  function trou(L, q, cols) {
    return function (R) { var x = R.un(L); return { cle: q + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: q, rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(function (c) { return { t: esc(c), v: c, dit: c }; }), ecouteChoix: true, cols: cols || 2, expl: '<b>' + esc(x[0].replace('…', x[1]).replace(/([^.?!])$/, '$1.')) + '</b> ' + esc(x[3]) }; };
  }
  var BE = [['I … happy.', 'am', ['is', 'are'], 'Avec I : am.'], ['She … my sister.', 'is', ['am', 'are'], 'Avec he, she, it : is.'], ['We … friends.', 'are', ['is', 'am'], 'Avec we, you, they : are.'], ['The cat … black.', 'is', ['are', 'am'], 'The cat = it : is.'], ['They … at school.', 'are', ['is', 'am'], 'They : are.'], ['You … tall.', 'are', ['is', 'am'], 'You : are.'], ['It … cold today.', 'is', ['are', 'am'], 'It : is.'], ['My parents … at home.', 'are', ['is', 'am'], 'My parents = they : are.'], ['He … ten.', 'is', ['are', 'am'], 'He : is.'], ['I … not hungry.', 'am', ['is', 'are'], 'I : am.']];
  var HAVE = [['I … got a dog.', 'have', ['has'], 'Avec I, you, we, they : have got.'], ['She … got blue eyes.', 'has', ['have'], 'Avec he, she, it : has got.'], ['We … got a big house.', 'have', ['has'], 'We : have got.'], ['Tom … got a bike.', 'has', ['have'], 'Tom = he : has got.'], ['They … got two cats.', 'have', ['has'], 'They : have got.'], ['My dog … got long ears.', 'has', ['have'], 'My dog = it : has got.'], ['You … got a nice T-shirt.', 'have', ['has'], 'You : have got.'], ['He … got a sister.', 'has', ['have'], 'He : has got.']];
  var QUEST = [['… is your name?', 'What', ['Where', 'Who'], 'What = quoi, quel.'], ['… do you live?', 'Where', ['What', 'When'], 'Where = où.'], ['… is your birthday? — In May.', 'When', ['Where', 'Who'], 'When = quand.'], ['… old are you?', 'How', ['What', 'Who'], 'How old = quel âge.'], ['… is this boy? — He is my brother.', 'Who', ['What', 'Where'], 'Who = qui.'], ['Hello! … are you? — I\'m fine, thank you.', 'How', ['Who', 'Where'], 'How are you? = comment vas-tu ?'], ['… colour is your bag?', 'What', ['Who', 'How'], 'What colour = quelle couleur.'], ['… is my pencil?', 'Where', ['When', 'Who'], 'Where = où.'], ['… many cats have you got?', 'How', ['What', 'Where'], 'How many = combien.'], ['… is your favourite singer?', 'Who', ['When', 'Why'], 'Who = qui.'], ['… is your teacher? — Mrs Smith.', 'Who', ['When', 'Where'], 'Who = qui.'], ['… is the cat? — Under the table.', 'Where', ['Who', 'When'], 'Where = où.'], ['… is lunch? — At twelve o\'clock.', 'When', ['Where', 'Who'], 'When = quand.'], ['… is your favourite colour?', 'What', ['Who', 'Where'], 'What = quel.'], ['… many brothers have you got?', 'How', ['What', 'Who'], 'How many = combien.'], ['… is the weather like?', 'What', ['Who', 'When'], 'Pour demander le temps qu\'il fait, on commence par What.'], ['… are you from?', 'Where', ['Who', 'How'], 'Where = où (d\'où viens-tu ?).'], ['… time is it?', 'What', ['When', 'Who'], 'What time = quelle heure.'], ['… is your best friend? — Tom.', 'Who', ['What', 'Where'], 'Who = qui.'], ['… are the summer holidays? — In July and August.', 'When', ['Who', 'How'], 'When = quand.']];
  var HEURES = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  function heureEn(h, m) { var s = h % 12 || 12, n = (h % 12) + 1; return m === 0 ? HEURES[s] + ' o\'clock' : m === 15 ? 'quarter past ' + HEURES[s] : m === 30 ? 'half past ' + HEURES[s] : 'quarter to ' + HEURES[n]; }
  var ORD = [['1st', 'first'], ['2nd', 'second'], ['3rd', 'third'], ['4th', 'fourth'], ['5th', 'fifth'], ['6th', 'sixth'], ['7th', 'seventh'], ['8th', 'eighth'], ['9th', 'ninth'], ['10th', 'tenth'], ['12th', 'twelfth'], ['20th', 'twentieth'], ['21st', 'twenty-first'], ['31st', 'thirty-first'], ['11th', 'eleventh'], ['13th', 'thirteenth'], ['15th', 'fifteenth'], ['22nd', 'twenty-second'], ['23rd', 'twenty-third'], ['25th', 'twenty-fifth'], ['30th', 'thirtieth']];
  var UK = [['🇬🇧', 'What is the capital of the United Kingdom?', 'London', ['Paris', 'Dublin', 'Edinburgh'], 'Londres est la capitale du Royaume-Uni (et de l\'Angleterre).'], ['🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'What is the capital of Scotland?', 'Edinburgh', ['London', 'Cardiff', 'Belfast'], 'Édimbourg, capitale de l\'Écosse.'], ['🏴󠁧󠁢󠁷󠁬󠁳󠁿', 'What is the capital of Wales?', 'Cardiff', ['Edinburgh', 'London', 'Dublin'], 'Cardiff, capitale du pays de Galles.'], ['🇮🇪', 'What is the capital of Ireland?', 'Dublin', ['Belfast', 'London', 'Cardiff'], 'Dublin, capitale de l\'Irlande (pays indépendant).'], ['🇺🇸', 'What is the capital of the USA?', 'Washington', ['New York', 'London', 'Ottawa'], 'Washington (pas New York !).'], ['👑', 'Who lives in Buckingham Palace?', 'the King', ['the President', 'the Prime Minister', 'Harry Potter'], 'Le roi du Royaume-Uni, Charles III, a pour résidence officielle Buckingham Palace, à Londres.'], ['🕰️', 'What is Big Ben?', 'a big bell', ['a big bus', 'a big boat', 'a big bridge'], 'Big Ben est la grosse cloche de la tour de l\'horloge, à Londres.'], ['🚌', 'What colour are London buses?', 'red', ['blue', 'green', 'yellow'], 'Les bus à impériale (double-deckers) de Londres sont rouges.'], ['🍵', 'At 5 o\'clock, British people drink…', 'tea', ['coffee', 'milk', 'juice'], 'Le thé de 5 heures (afternoon tea).'], ['🚗', 'In the UK, people drive on the…', 'left', ['right', 'middle', 'top'], 'Au Royaume-Uni, on roule à gauche.'], ['☕', 'What is a typical British breakfast?', 'eggs and bacon', ['pizza', 'soup', 'pasta'], 'Le « full English breakfast » : œufs, bacon, saucisses, haricots à la tomate.'], ['🎡', 'What is the London Eye?', 'a big wheel', ['a big eye', 'a big tower', 'a big shop'], 'Le London Eye est la grande roue de Londres, au bord de la Tamise.'], ['🌊', 'Which river goes through London?', 'the Thames', ['the Seine', 'the Loire', 'the Rhine'], 'La Tamise (the Thames) traverse Londres.'], ['💷', 'What money do people use in the UK?', 'the pound', ['the euro', 'the dollar', 'the franc'], 'La livre sterling (pound) : £.'], ['🚇', 'What is the London underground called?', 'the Tube', ['the Metro', 'the Bus', 'the Train'], 'Le métro de Londres s\'appelle « the Tube ».'], ['🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'What is the capital of England?', 'London', ['Cardiff', 'Edinburgh', 'Belfast'], 'Londres, capitale de l\'Angleterre et du Royaume-Uni.'], ['🎆', 'What do British people celebrate on 5th November?', 'Bonfire Night', ['Christmas', 'Easter', 'Halloween'], 'Le 5 novembre, Bonfire Night : feux de joie et feux d\'artifice.'], ['🚂', 'Which tunnel goes from France to England?', 'the Channel Tunnel', ['the Thames Tunnel', 'the Big Tunnel', 'the Paris Tunnel'], 'Le tunnel sous la Manche relie la France et l\'Angleterre.']];

  /* ---------- nouveaux jeux CP et CM1 (langues vivantes : saluer, remercier, comprendre les consignes de la classe, exprimer ses goûts) ---------- */
  T.salut = [['👋', 'Hello!', 'bonjour, salut'], ['🚶', 'Goodbye!', 'au revoir'], ['🙏', 'Thank you!', 'merci'], ['🌙', 'Good night!', 'bonne nuit'], ['🌅', 'Good morning!', 'bonjour, le matin'], ['😔', 'Sorry!', 'pardon'], ['👍', 'Yes!', 'oui'], ['👎', 'No!', 'non'], ['🎂', 'Happy birthday!', 'joyeux anniversaire'], ['🌇', 'Good afternoon!', 'bon après-midi'], ['👋', 'See you soon!', 'à bientôt'], ['🤗', 'Welcome!', 'bienvenue'], ['🌟', 'Well done!', 'bravo'], ['🙂', 'Please!', 's\'il te plaît']];
  T.consignes = [['🧍', 'Stand up!', 'lève-toi'], ['🪑', 'Sit down!', 'assieds-toi'], ['👂', 'Listen!', 'écoute'], ['👀', 'Look!', 'regarde'], ['🤫', 'Be quiet!', 'silence'], ['📖', 'Open your book!', 'ouvre ton livre'], ['🖍️', 'Draw!', 'dessine'], ['🎤', 'Sing!', 'chante'], ['👏', 'Clap your hands!', 'tape dans tes mains'], ['🙋', 'Raise your hand!', 'lève la main'], ['🔁', 'Repeat!', 'répète']];
  T.classe = [['📖', 'Open your book.', 'Ouvre ton livre.'], ['📕', 'Close your book.', 'Ferme ton livre.'], ['🔁', 'Listen and repeat.', 'Écoute et répète.'], ['🙋', 'Raise your hand.', 'Lève la main.'], ['❓', 'I don\'t understand.', 'Je ne comprends pas.'], ['🔊', 'Can you repeat, please?', 'Pouvez-vous répéter, s\'il vous plaît ?'], ['🗣️', 'How do you say this in English?', 'Comment dit-on cela en anglais ?'], ['🚻', 'Can I go to the toilet, please?', 'Puis-je aller aux toilettes, s\'il vous plaît ?'], ['👥', 'Work in pairs.', 'Travaillez par deux.'], ['✏️', 'Take out your pencil.', 'Sors ton crayon.'], ['🧹', 'Tidy up, please.', 'Rangez, s\'il vous plaît.'], ['🚪', 'Close the door, please.', 'Ferme la porte, s\'il te plaît.']];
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

  /* ---------- CM1 (06/12, « étoffe les jeux, surtout ceux du CM1 ») : phrases-cadres du programme de langues vivantes ---------- */
  /* Where is it? in, on, under, next to : petit dessin (boîte ou table) */
  var PREPS = [['in', 'dans'], ['on', 'sur'], ['under', 'sous'], ['next to', 'à côté de']];
  var CHOSES = [['🐱', 'cat', 'le chat'], ['🐶', 'dog', 'le chien'], ['⚽', 'ball', 'le ballon'], ['🐭', 'mouse', 'la souris'], ['🧸', 'teddy bear', 'le nounours'], ['🐰', 'rabbit', 'le lapin'], ['📕', 'book', 'le livre'], ['🍎', 'apple', 'la pomme']];
  var SUPPORTS = [['box', 'la boîte'], ['table', 'la table'], ['bed', 'le lit'], ['chair', 'la chaise']];
  function scene(e, p, sup) {
    var c = '', x = 150, y = 110; /* support centré en (150, 110) */
    if (sup === 'box') { if (p === 'in') c += '<path d="M100 85 l12 -14 h100 l-12 14 z" fill="#5a3412" stroke="#7a4a1f" stroke-width="3"/>'; else c += '<path d="M100 85 h100 v60 h-100 z" fill="#c68642" stroke="#7a4a1f" stroke-width="3"/><path d="M100 85 l12 -14 h100 l-12 14" fill="#d9a066" stroke="#7a4a1f" stroke-width="3"/>'; }
    else if (sup === 'table') c += '<rect x="80" y="80" width="140" height="12" rx="3" fill="#a0522d"/><rect x="90" y="92" width="10" height="58" fill="#a0522d"/><rect x="200" y="92" width="10" height="58" fill="#a0522d"/>';
    else if (sup === 'bed') c += '<rect x="80" y="72" width="140" height="26" rx="6" fill="#4d96ff"/><rect x="74" y="45" width="12" height="105" rx="3" fill="#7a4a1f"/><rect x="214" y="62" width="12" height="88" rx="3" fill="#7a4a1f"/><rect x="88" y="61" width="34" height="14" rx="6" fill="#fff" stroke="#bbb"/>';
    else c += '<rect x="115" y="40" width="10" height="110" fill="#7a4a1f"/><rect x="115" y="92" width="72" height="10" fill="#7a4a1f"/><rect x="178" y="92" width="9" height="58" fill="#7a4a1f"/>';
    var pos = { on: [150, sup === 'chair' ? 85 : sup === 'bed' ? 70 : sup === 'box' ? 66 : 76], under: [150, 146], 'next to': [262, 146], in: [156, 84] }[p];
    if (sup === 'chair' && p === 'on') pos = [152, 88];
    c += '<text x="' + pos[0] + '" y="' + pos[1] + '" text-anchor="middle" style="font-size:' + (p === 'in' ? 34 : 38) + 'px">' + e + '</text>';
    if (p === 'in' && sup === 'box') c += '<path d="M100 85 h100 v60 h-100 z" fill="#c68642" stroke="#7a4a1f" stroke-width="3"/>';
    return '<svg class="sch" viewBox="0 0 300 160" width="300" role="img">' + c + '</svg>';
  }
  /* Se présenter : carte d'identité d'un enfant */
  var ENFANTS = [['Tom', 'he'], ['Emma', 'she'], ['Lucas', 'he'], ['Lily', 'she'], ['Jack', 'he'], ['Mia', 'she'], ['Harry', 'he'], ['Olivia', 'she'], ['Noah', 'he'], ['Chloe', 'she']];
  var PAYS = [['🇬🇧', 'London', 'England'], ['🇫🇷', 'Paris', 'France'], ['🇺🇸', 'New York', 'the USA'], ['🇬🇧', 'Edinburgh', 'Scotland'], ['🇮🇪', 'Dublin', 'Ireland'], ['🇪🇸', 'Madrid', 'Spain'], ['🇫🇷', 'Lyon', 'France'], ['🇦🇺', 'Sydney', 'Australia'], ['🇬🇧', 'Cardiff', 'Wales'], ['🇨🇦', 'Toronto', 'Canada']];
  var MOIS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  /* Décrire quelqu'un : [emoji, phrase, traduction] */
  var PORTRAITS = [['👩‍🦰', 'She has got red hair.', 'Elle a les cheveux roux.'], ['👨‍🦰', 'He has got red hair.', 'Il a les cheveux roux.'], ['👱‍♀️', 'She has got blond hair.', 'Elle a les cheveux blonds.'], ['👱‍♂️', 'He has got blond hair.', 'Il a les cheveux blonds.'], ['👩‍🦱', 'She has got curly hair.', 'Elle a les cheveux bouclés.'], ['👨‍🦱', 'He has got curly hair.', 'Il a les cheveux bouclés.'], ['👩‍🦳', 'She has got white hair.', 'Elle a les cheveux blancs.'], ['👨‍🦳', 'He has got white hair.', 'Il a les cheveux blancs.'], ['🧔', 'He has got a beard.', 'Il a une barbe.'], ['👨‍🦲', 'He is bald.', 'Il est chauve.'], ['🤓', 'He has got glasses.', 'Il a des lunettes.'], ['👸', 'She has got a crown.', 'Elle a une couronne.'], ['🧛', 'He has got a black cape.', 'Il a une cape noire.']];
  var DESCR = [['tall', 'grand', '🦒'], ['small', 'petit', '🐭'], ['strong', 'fort', '💪'], ['fast', 'rapide', '🐆'], ['slow', 'lent', '🐢'], ['funny', 'drôle', '🤡'], ['kind', 'gentil', '🤗'], ['shy', 'timide', '🙈']];
  /* There is / there are : [emoji, singulier, pluriel] */
  var COMPTER = [['🍎', 'apple', 'apples'], ['🐱', 'cat', 'cats'], ['🐶', 'dog', 'dogs'], ['🐦', 'bird', 'birds'], ['📕', 'book', 'books'], ['✏️', 'pencil', 'pencils'], ['🌸', 'flower', 'flowers'], ['🚗', 'car', 'cars'], ['⚽', 'ball', 'balls'], ['🐭', 'mouse', 'mice'], ['🐑', 'sheep', 'sheep'], ['🐟', 'fish', 'fish'], ['🪁', 'kite', 'kites'], ['🍌', 'banana', 'bananas']];
  var NB_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  /* Can I have…, please? : [phrase à trou, bonne, leurres, explication] */
  var POLI = [['… I have an apple, please?', 'Can', ['Do', 'Am'], 'Pour demander poliment : Can I have…, please?'], ['Can I have … orange, please?', 'an', ['a', 'some'], 'Devant une voyelle (orange) : an.'], ['Can I have … banana, please?', 'a', ['an', 'some'], 'Devant une consonne (banana) : a.'], ['Can I have … bread, please?', 'some', ['a', 'an'], 'Bread ne se compte pas : some bread.'], ['Can I have … water, please?', 'some', ['a', 'an'], 'Water ne se compte pas : some water.'], ['Can I have a pencil, …?', 'please', ['thank you', 'hello'], 'Please = s\'il te plaît.'], ['— Can I have a biscuit, please? — Here … are.', 'you', ['I', 'it'], 'Here you are = voilà (en donnant quelque chose).'], ['— Here you are. — Thank …!', 'you', ['me', 'yes'], 'Thank you = merci.'], ['Can I have … egg, please?', 'an', ['a', 'some'], 'Devant une voyelle (egg) : an.'], ['… I go to the toilet, please?', 'Can', ['Do', 'Is'], 'Can I…? = Est-ce que je peux… ?'], ['Can I have … juice, please?', 'some', ['a', 'an'], 'Juice ne se compte pas ici : some juice.'], ['How … is it? — It\'s two pounds.', 'much', ['many', 'old'], 'How much is it? = Combien ça coûte ?'], ['— Can I have some milk, please? — Yes, of …!', 'course', ['please', 'thanks'], 'Yes, of course = oui, bien sûr.'], ['Can I … a sandwich, please?', 'have', ['has', 'am'], 'Can I have…? : have, toujours.']];
  var METEO_PH = [['☀️', 'It\'s sunny.', 'Il fait beau (il y a du soleil).'], ['🌧️', 'It\'s raining.', 'Il pleut.'], ['❄️', 'It\'s snowing.', 'Il neige.'], ['💨', 'It\'s windy.', 'Il y a du vent.'], ['☁️', 'It\'s cloudy.', 'C\'est nuageux.'], ['⛈️', 'It\'s stormy.', 'Il y a de l\'orage.'], ['🥵', 'It\'s hot.', 'Il fait chaud.'], ['🥶', 'It\'s cold.', 'Il fait froid.'], ['🌫️', 'It\'s foggy.', 'Il y a du brouillard.']];
  /* temps qui vont ensemble (soleil et chaleur, neige et froid, pluie, orage et nuages) : jamais proposés comme leurres l'un de l'autre */
  var METEO_EXCL = { 'It\'s sunny.': ['It\'s hot.'], 'It\'s hot.': ['It\'s sunny.'], 'It\'s snowing.': ['It\'s cold.', 'It\'s cloudy.'], 'It\'s cold.': ['It\'s snowing.', 'It\'s foggy.'], 'It\'s raining.': ['It\'s cloudy.', 'It\'s stormy.'], 'It\'s stormy.': ['It\'s raining.', 'It\'s cloudy.', 'It\'s windy.'], 'It\'s cloudy.': ['It\'s raining.', 'It\'s stormy.', 'It\'s foggy.', 'It\'s snowing.'], 'It\'s foggy.': ['It\'s cloudy.', 'It\'s cold.'], 'It\'s windy.': ['It\'s stormy.'] };
  var SAISONS = [['In winter, it\'s …', 'cold', ['hot', 'sunny and hot'], 'En hiver, il fait froid : cold.'], ['In summer, it\'s …', 'hot', ['snowing', 'cold'], 'En été, il fait chaud : hot.'], ['In autumn, it\'s often …', 'rainy', ['snowy', 'very hot'], 'En automne, il pleut souvent : rainy.'], ['Take your umbrella! It\'s …', 'raining', ['sunny', 'hot'], 'On prend un parapluie quand il pleut : it\'s raining.'], ['Put on your sunglasses! It\'s …', 'sunny', ['raining', 'snowing'], 'Lunettes de soleil : il y a du soleil, it\'s sunny.'], ['Let\'s make a snowman! It\'s …', 'snowing', ['sunny', 'windy'], 'Un bonhomme de neige : il neige, it\'s snowing.'], ['Let\'s fly a kite! It\'s …', 'windy', ['snowing', 'foggy'], 'Un cerf-volant a besoin de vent : it\'s windy.'], ['… the weather like today?', 'What\'s', ['Where\'s', 'Who\'s'], 'What\'s the weather like? = Quel temps fait-il ?']];
  /* Où est la famille ? personne + pièce */
  var QUI = [['👩', 'Mum', 'She'], ['👨', 'Dad', 'He'], ['👧', 'my sister', 'She'], ['👦', 'my brother', 'He'], ['👵', 'Grandma', 'She'], ['👴', 'Grandpa', 'He']];
  var PIECES = [['🍳', 'kitchen', 'la cuisine'], ['🛏️', 'bedroom', 'la chambre'], ['🛁', 'bathroom', 'la salle de bains'], ['🛋️', 'living room', 'le salon'], ['🌳', 'garden', 'le jardin'], ['🚗', 'garage', 'le garage']];
  /* ===================== CM2 (06/12, « et après du CM2 ») : langues vivantes, cycle 3 ===================== */
  var CONT = [
    ['Look! The baby … now.', 'is sleeping', ['are sleeping', 'is sleep', 'sleeping'], 'The baby = it : is + verbe en -ing.'],
    ['I … a sandwich now.', 'am eating', ['is eating', 'am eat', 'eating'], 'Avec I : am + verbe en -ing.'],
    ['They … football in the park.', 'are playing', ['is playing', 'are play', 'playing'], 'Avec they : are + verbe en -ing.'],
    ['We … TV at the moment.', 'are watching', ['is watching', 'am watching', 'watching'], 'Avec we : are + verbe en -ing.'],
    ['Listen! Tom … the piano.', 'is playing', ['are playing', 'is play', 'playing'], 'Tom = he : is + verbe en -ing.'],
    ['My sister … her homework now.', 'is doing', ['are doing', 'is do', 'doing'], 'My sister = she : is + verbe en -ing.'],
    ['You … a red coat today.', 'are wearing', ['is wearing', 'am wearing', 'wearing'], 'Avec you : are + verbe en -ing.'],
    ['The dogs … in the garden.', 'are running', ['is running', 'are runing', 'running'], 'The dogs = they : are. Run devient running (on double le n).'],
    ['Mum … dinner in the kitchen.', 'is cooking', ['are cooking', 'is cook', 'cooking'], 'Mum = she : is + verbe en -ing.'],
    ['Take your umbrella! It … outside.', 'is raining', ['are raining', 'am raining', 'raining'], 'It : is + verbe en -ing.'],
    ['I … to music.', 'am listening', ['is listening', 'are listening', 'listening'], 'Avec I : am + verbe en -ing.'],
    ['The children … a cake.', 'are making', ['is making', 'are makeing', 'making'], 'The children = they : are. Make perd son e : making.'],
    ['She … a letter to her friend.', 'is writing', ['are writing', 'is writeing', 'writing'], 'She : is. Write perd son e : writing.'],
    ['We … in the sea!', 'are swimming', ['is swimming', 'are swiming', 'swimming'], 'We : are. Swim devient swimming (on double le m).'],
    ['My dad … the car.', 'is washing', ['are washing', 'is wash', 'washing'], 'My dad = he : is + verbe en -ing.'],
    ['The birds … in the sky.', 'are flying', ['is flying', 'are fly', 'flying'], 'The birds = they : are + verbe en -ing.']];
  var ROUTINE = [
    ['⏰', 'I wake up at seven o\'clock.', 'Je me réveille à 7 heures.'], ['🛏️', 'I get up.', 'Je me lève.'],
    ['🚿', 'I have a shower.', 'Je prends une douche.'], ['👕', 'I get dressed.', 'Je m\'habille.'],
    ['🥣', 'I have breakfast.', 'Je prends mon petit-déjeuner.'], ['🪥', 'I brush my teeth.', 'Je me brosse les dents.'],
    ['🚌', 'I go to school by bus.', 'Je vais à l\'école en bus.'], ['🍽️', 'I have lunch at school.', 'Je déjeune à l\'école.'],
    ['📚', 'I do my homework.', 'Je fais mes devoirs.'], ['🛁', 'I have a bath.', 'Je prends un bain.'],
    ['🌙', 'I go to bed at nine o\'clock.', 'Je me couche à 9 heures.'], ['🏠', 'I go home at half past four.', 'Je rentre à la maison à 16 h 30.'],
    ['📺', 'I watch TV after dinner.', 'Je regarde la télé après le dîner.'], ['🐕', 'I walk the dog.', 'Je promène le chien.']];
  var DIRECTIONS = [
    ['⬅️', 'Turn left.', 'Tourne à gauche.'], ['➡️', 'Turn right.', 'Tourne à droite.'], ['⬆️', 'Go straight on.', 'Va tout droit.'],
    ['🛑', 'Stop!', 'Arrête-toi !'], ['🚦', 'Cross the road at the traffic lights.', 'Traverse la rue au feu.'],
    ['🏦🏫', 'The bank is next to the school.', 'La banque est à côté de l\'école.'], ['🏥 ↔️ 🏪', 'The hospital is opposite the shop.', 'L\'hôpital est en face du magasin.'],
    ['🏠🏪🏠', 'The shop is between the houses.', 'Le magasin est entre les maisons.'], ['🗺️', 'Excuse me, where is the station?', 'Excusez-moi, où est la gare ?']];
  var RUE_EN = [['first', 'première', '1️⃣'], ['second', 'deuxième', '2️⃣'], ['third', 'troisième', '3️⃣']];
  var NB_EN20 = NB_EN.concat(['thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']);
  var PRIX_EN = [['⚽', 'the ball', 0], ['🧸', 'the teddy bear', 0], ['📕', 'the book', 0], ['🧢', 'the cap', 0], ['🪁', 'the kite', 0], ['☂️', 'the umbrella', 0],
    ['🍎', 'the apples', 1], ['🧦', 'the socks', 1], ['🖍️', 'the crayons', 1], ['🍪', 'the biscuits', 1], ['🎈', 'the balloons', 1], ['🍌', 'the bananas', 1]];
  var PAYS_EN = [['🇬🇧', 'the UK', 'British', 'le Royaume-Uni'], ['🇫🇷', 'France', 'French', 'la France'], ['🇪🇸', 'Spain', 'Spanish', 'l\'Espagne'], ['🇮🇹', 'Italy', 'Italian', 'l\'Italie'],
    ['🇩🇪', 'Germany', 'German', 'l\'Allemagne'], ['🇺🇸', 'the USA', 'American', 'les États-Unis'], ['🇨🇳', 'China', 'Chinese', 'la Chine'], ['🇯🇵', 'Japan', 'Japanese', 'le Japon'],
    ['🇮🇪', 'Ireland', 'Irish', 'l\'Irlande'], ['🇵🇹', 'Portugal', 'Portuguese', 'le Portugal'], ['🇧🇷', 'Brazil', 'Brazilian', 'le Brésil'], ['🇲🇽', 'Mexico', 'Mexican', 'le Mexique'],
    ['🇮🇳', 'India', 'Indian', 'l\'Inde'], ['🇨🇦', 'Canada', 'Canadian', 'le Canada'], ['🇦🇺', 'Australia', 'Australian', 'l\'Australie'], ['🇬🇷', 'Greece', 'Greek', 'la Grèce']];
  var WAS = [
    ['Yesterday, I … at home.', 'was', ['were'], 'Avec I, he, she, it : was.'], ['Last Sunday, we … at the zoo.', 'were', ['was'], 'Avec we, you, they : were.'],
    ['She … ill yesterday.', 'was', ['were'], 'She : was.'], ['They … happy last week.', 'were', ['was'], 'They : were.'],
    ['The weather … sunny yesterday.', 'was', ['were'], 'The weather = it : was.'], ['My parents … in London last year.', 'were', ['was'], 'My parents = they : were.'],
    ['Tom … at school yesterday morning.', 'was', ['were'], 'Tom = he : was.'], ['You … very kind yesterday.', 'were', ['was'], 'You : were.'],
    ['It … cold last night.', 'was', ['were'], 'It : was.'], ['My cat … in the garden this morning.', 'was', ['were'], 'My cat = it : was.'],
    ['We … tired after the match.', 'were', ['was'], 'We : were.'], ['Where … you yesterday?', 'were', ['was'], 'You : were, même dans une question.'],
    ['There … three cakes on the table.', 'were', ['was'], 'Plusieurs gâteaux : there were.'], ['There … a dog in the street.', 'was', ['were'], 'Un seul chien : there was.'],
    ['Mia and Leo … at the party.', 'were', ['was'], 'Mia and Leo = they : were.'], ['The film … very funny.', 'was', ['were'], 'The film = it : was.']];

  /* ===================== CP (06/12, « tu peux faire des jeux CP aussi ») : comprendre l'oral, langues vivantes cycle 2 ===================== */
  var COMPTE_EN = [['🍎', 'apple', 'apples'], ['🐱', 'cat', 'cats'], ['⚽', 'ball', 'balls'], ['🪁', 'kite', 'kites'], ['🦆', 'duck', 'ducks'], ['🎈', 'balloon', 'balloons'], ['🐟', 'fish', 'fish'], ['🚗', 'car', 'cars']];
  var OBJ_COUL = [['🍌', 'the banana', 'yellow'], ['🍓', 'the strawberry', 'red'], ['🐸', 'the frog', 'green'], ['🍊', 'the orange', 'orange'], ['🍆', 'the aubergine', 'purple'], ['⛄', 'the snowman', 'white'],
    ['🌻', 'the sunflower', 'yellow'], ['🍅', 'the tomato', 'red'], ['🥕', 'the carrot', 'orange'], ['🐷', 'the pig', 'pink'], ['🍫', 'the chocolate', 'brown'], ['🐻', 'the bear', 'brown'], ['🦩', 'the flamingo', 'pink'], ['🥦', 'the broccoli', 'green'], ['🍇', 'the grapes', 'purple']];
  var TAILLE_EN = [['🐶', 'dog'], ['🐱', 'cat'], ['⚽', 'ball'], ['🏠', 'house'], ['🐘', 'elephant'], ['🍎', 'apple'], ['🚗', 'car'], ['🌳', 'tree'], ['🐟', 'fish'], ['⭐', 'star']];
  var PRENOMS_EN = ['Tom', 'Lily', 'Sam', 'Emma', 'Leo', 'Mia', 'Jack', 'Zoe'];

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
      gen: function (R) { var h = R.ent(1, 12), m = R.un([0, 15, 30, 45]), b = 'It\'s ' + heureEn(h, m) + '.', aff = h + ':' + (m < 10 ? '0' : '') + m;
        var faux = [heureEn(h, (m + 30) % 60), heureEn(h % 12 + 1, m), heureEn(h, m === 15 ? 45 : 15)].map(function (x) { return 'It\'s ' + x + '.'; });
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
      gen: function (R) { var x = R.un(REGLES); return { cle: 'mu' + x[1], vis: grand(x[0]) + '<div class="ph">' + esc(x[1]) + '</div>', q: 'Obligatoire ou interdit ?', rep: x[2], choix: ['must', 'mustn\'t'].map(function (c) { return { t: esc(c), v: c, dit: c }; }), ecouteChoix: true, cols: 2, expl: '<b>' + esc(x[1].replace('…', x[2])) + '</b> ' + x[3] }; } },
    /* ===================== CM1 (06/12, « étoffe les jeux, surtout ceux du CM1 ») : ajoutés en fin de liste ===================== */
    { id: 'where-is', niv: 'CM1', emoji: '📦', titre: 'In, on, under, next to', desc: 'Where is the cat?', lang: 'en',
      gen: function (R) { var o = R.un(CHOSES), p = R.un(PREPS), s = R.un(SUPPORTS.filter(function (x) { return (p[0] !== 'in' || x[0] === 'box') && (p[0] !== 'under' || x[0] !== 'box'); })), ph = 'The ' + o[1] + ' is ' + p[0] + ' the ' + s[0] + '.';
        if (R.ent(0, 1)) { var autres = PREPS.filter(function (x) { return x !== p && (x[0] !== 'in' || s[0] === 'box') && (x[0] !== 'under' || s[0] !== 'box'); }).map(function (x) { return 'The ' + o[1] + ' is ' + x[0] + ' the ' + s[0] + '.'; });
          return { cle: 'wi' + o[1] + p[0] + s[0], vis: scene(o[0], p[0], s[0]), q: 'Where is the ' + o[1] + '? Choisis la bonne phrase.', dit: 'Where is the ' + o[1] + '?', rep: ph, choix: R.mel([ph].concat(autres)).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1, expl: '<b>' + esc(ph) + '</b> = ' + o[2].charAt(0).toUpperCase() + o[2].slice(1) + ' est ' + (p[1] + ' ' + s[1]).replace(/\bde le /, 'du ') + '.' }; }
        var t = 'Where is the ' + o[1] + '? It\'s … the ' + s[0] + '.';
        return { cle: 'wt' + o[1] + p[0] + s[0], vis: scene(o[0], p[0], s[0]) + '<div class="ph">' + esc(t) + '</div>', q: 'Quel mot complète la phrase ?', dit: 'Where is the ' + o[1] + '?', rep: p[0], choix: PREPS.filter(function (x) { return (x[0] !== 'in' || s[0] === 'box') && (x[0] !== 'under' || s[0] !== 'box'); }).map(function (x) { return { t: x[0], v: x[0], dit: x[0] }; }), ecouteChoix: true, cols: 2, expl: '<b>' + esc(t.replace('…', p[0])) + '</b> ' + p[0] + ' = ' + p[1] + '.' }; } },
    { id: 'weather-talk', niv: 'CM1', emoji: '⛅', titre: 'What\'s the weather like?', desc: 'Dire le temps qu\'il fait', lang: 'en',
      gen: function (R) { if (R.ent(0, 2) === 0) return trou(SAISONS, 'Quel mot complète la phrase ?', 1)(R);
        var m = R.un(METEO_PH), ex = METEO_EXCL[m[1]] || [], l = R.tirer(METEO_PH.filter(function (x) { return ex.indexOf(x[1]) < 0; }), 3, m), qq = 'What\'s the weather like today?';
        return { cle: 'wl' + m[1], vis: grand(m[0]) + '<div class="ph">' + esc(qq) + '</div>', q: 'Choisis la bonne réponse.', dit: qq, rep: m[1], choix: R.mel([m].concat(l)).map(function (x) { return { t: esc(x[1]), v: x[1], dit: x[1] }; }), ecouteChoix: true, cols: 1, expl: '<b>' + esc(m[1]) + '</b> = ' + esc(m[2]) }; } },
    { id: 'about-me', niv: 'CM1', emoji: '🪪', titre: 'Talk about yourself', desc: 'Name, age, where you live', lang: 'en',
      gen: function (R) { var e = R.un(ENFANTS), age = R.ent(8, 11), p = R.un(PAYS), mo = R.un(MOIS_EN), t = R.ent(0, 4);
        var Q = [['What\'s your name?', 'My name is ' + e[0] + '.'], ['How old are you?', 'I\'m ' + NB_EN[age] + '.'], ['Where do you live?', 'I live in ' + p[1] + '.'], ['Where are you from?', 'I\'m from ' + p[2] + '.'], ['When is your birthday?', 'It\'s in ' + mo + '.']];
        var carte = '<div style="display:inline-block;text-align:left;border:2px solid #4d96ff;border-radius:12px;padding:8px 14px;font-size:17px;line-height:1.5">' + (e[1] === 'he' ? '👦' : '👧') + ' <b>' + e[0] + '</b><br>🎂 ' + age + ' · ' + mo + '<br>🏠 ' + p[1] + ' ' + p[0] + '</div>';
        var bon = Q[t][1], l = Q.filter(function (x, i) { return i !== t; }).map(function (x) { return x[1]; });
        return { cle: 'am' + t + e[0] + age + p[1] + mo, vis: carte + '<div class="ph">' + esc(Q[t][0]) + '</div>', q: 'Tu es l\'enfant de la carte. Que réponds-tu ?', dit: Q[t][0], rep: bon, choix: R.mel([bon].concat(R.tirer(l, 3))).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1, expl: '<b>' + esc(Q[t][0]) + '</b> → <b>' + esc(bon) + '</b>' }; } },
    { id: 'describe', niv: 'CM1', emoji: '🧑‍🦰', titre: 'He has got, she is…', desc: 'Décrire une personne', lang: 'en',
      gen: function (R) { if (R.ent(0, 2) === 0) { var d = R.un(DESCR), l2 = R.tirer(DESCR, 3, d); return { cle: 'ds' + d[0], vis: grand(d[2]) + '<div class="petit">' + esc(d[1]) + '</div>', q: 'Comment dit-on en anglais ?', rep: d[0], choix: R.mel([d].concat(l2)).map(function (x) { return { t: x[0], v: x[0], dit: x[0] }; }), ecouteChoix: true, cols: 2, expl: esc(d[1]) + ' = <b>' + d[0] + '</b>' }; }
        var p = R.un(PORTRAITS), l = R.tirer(PORTRAITS, 3, p); return { cle: 'pt' + p[1], vis: grand(p[0]), q: 'Quelle phrase décrit cette personne ?', rep: p[1], choix: R.mel([p].concat(l)).map(function (x) { return { t: esc(x[1]), v: x[1], dit: x[1] }; }), ecouteChoix: true, cols: 1, expl: '<b>' + esc(p[1]) + '</b> = ' + esc(p[2]) }; } },
    { id: 'there-is', niv: 'CM1', emoji: '🔢', titre: 'There is, there are', desc: 'Il y a…', lang: 'en',
      gen: function (R) { var o = R.un(COMPTER), n = R.ent(1, 7), ph = function (k) { return 'There ' + (k === 1 ? 'is one ' + o[1] : 'are ' + NB_EN[k] + ' ' + o[2]) + '.'; }, bon = ph(n), vis = '<div style="font-size:34px;letter-spacing:4px">' + new Array(n + 1).join(o[0]) + '</div>';
        if (R.ent(0, 1)) { var faux = n === 1 ? 'There are one ' + o[1] + '.' : 'There is ' + NB_EN[n] + ' ' + o[2] + '.'; return { cle: 'th' + o[1] + n, vis: vis, q: 'Quelle phrase est juste ?', rep: bon, choix: R.mel([bon, faux, ph(n === 7 ? 6 : n + 1)]).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1, expl: '<b>' + esc(bon) + '</b> ' + (n === 1 ? 'Un seul : there is.' : 'Plusieurs : there are.') + (o[1] === o[2] ? ' Attention : one ' + o[1] + ', two ' + o[2] + ' (pas de s).' : o[2] === 'mice' ? ' Attention : one mouse, two mice.' : '') }; }
        var t = 'There … ' + (n === 1 ? 'one ' + o[1] : NB_EN[n] + ' ' + o[2]) + '.'; return { cle: 'tt' + o[1] + n, vis: vis + '<div class="ph">' + esc(t) + '</div>', q: 'Is ou are ?', rep: n === 1 ? 'is' : 'are', choix: [{ t: 'is', v: 'is', dit: 'is' }, { t: 'are', v: 'are', dit: 'are' }], ecouteChoix: true, cols: 2, expl: '<b>' + esc(bon) + '</b> ' + (n === 1 ? 'Un seul : there is.' : 'Plusieurs : there are.') }; } },
    { id: 'can-i-have', niv: 'CM1', emoji: '🙏', titre: 'Can I have…, please?', desc: 'Demander poliment', lang: 'en', gen: trou(POLI, 'Quel mot complète la phrase ?', 1) },
    { id: 'at-home', niv: 'CM1', emoji: '🏡', titre: 'Where is Mum?', desc: 'She\'s in the kitchen', lang: 'en',
      gen: function (R) { var w = R.un(QUI), r = R.un(PIECES), qq = 'Where is ' + w[1] + '?', bon = w[2] + '\'s in the ' + r[1] + '.', autre = w[2] === 'He' ? 'She' : 'He', r2 = R.un(PIECES.filter(function (x) { return x !== r; }));
        return { cle: 'ah' + w[1] + r[1], vis: grand(w[0]) + ' ' + grand(r[0]) + '<div class="ph">' + esc(qq) + '</div>', q: 'Choisis la bonne réponse.', dit: qq, rep: bon, choix: R.mel([bon, autre + '\'s in the ' + r[1] + '.', w[2] + '\'s in the ' + r2[1] + '.', autre + '\'s in the ' + r2[1] + '.']).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1, expl: '<b>' + esc(bon) + '</b> ' + (w[2] === 'He' ? 'He pour un homme ou un garçon' : 'She pour une femme ou une fille') + ' ; ' + r[1] + ' = ' + r[2] + '.' }; } },
    /* ===================== CM2 (06/12, « et après du CM2 ») : ajoutés en fin de liste ===================== */
    { id: 'present-continuous', niv: 'CM2', emoji: '🏃', titre: 'I am playing', desc: 'Ce qui se passe en ce moment', lang: 'en', gen: trou(CONT, 'Complète : que se passe-t-il en ce moment ?', 2) },
    { id: 'daily-routine', niv: 'CM2', emoji: '⏰', titre: 'My day', desc: 'I get up, I have breakfast…', lang: 'en',
      gen: function (R) { var x = R.un(ROUTINE), au = R.tirer(ROUTINE.filter(function (z) { return z !== x; }), 3);
        if (R.ent(0, 1)) return { cle: 'dr' + x[1], vis: grand(x[0]) + '<div class="ph">' + esc(x[1]) + '</div>', q: 'Que veut dire cette phrase ?', dit: x[1], rep: x[2], choix: R.mel([x].concat(au)).map(function (z) { return { t: esc(z[2]), v: z[2], dit: [[z[2], 'fr']] }; }), cols: 1, expl: '<b>' + esc(x[1]) + '</b> = ' + esc(x[2]) };
        return { cle: 'dq' + x[1], vis: '<div class="ph">' + esc(x[2]) + '</div>', q: 'Comment dit-on en anglais ?', rep: x[1], choix: R.mel([x].concat(au)).map(function (z) { return { t: esc(z[1]), v: z[1], dit: z[1] }; }), ecouteChoix: true, cols: 1, expl: esc(x[2]) + ' = <b>' + esc(x[1]) + '</b>' }; } },
    { id: 'directions', niv: 'CM2', emoji: '🧭', titre: 'Turn left!', desc: 'Demander et indiquer le chemin', lang: 'en',
      gen: function (R) { var x;
        if (R.ent(0, 2) === 0) { var r = R.un(RUE_EN), g = R.ent(0, 1), cote = g ? ['left', 'gauche', '⬅️'] : ['right', 'droite', '➡️'], en = 'Take the ' + r[0] + ' street on the ' + cote[0] + '.', au = [];
          RUE_EN.forEach(function (r2) { ['left', 'right'].forEach(function (c2) { var s = 'Take the ' + r2[0] + ' street on the ' + c2 + '.'; if (s !== en) au.push(s); }); });
          return { cle: 'di' + en, vis: grand(r[2] + cote[2]) + '<div class="ph">' + esc('Prends la ' + r[1] + ' rue à ' + cote[1] + '.') + '</div>', q: 'Comment dit-on en anglais ?', rep: en, choix: R.mel([en].concat(R.tirer(au, 3))).map(function (z) { return { t: esc(z), v: z, dit: z }; }), ecouteChoix: true, cols: 1, expl: '<b>' + esc(en) + '</b> ' + r[0] + ' = ' + r[1] + ', ' + cote[0] + ' = ' + cote[1] + '.' }; }
        x = R.un(DIRECTIONS); var autres = R.tirer(DIRECTIONS.filter(function (z) { return z !== x; }), 3);
        return { cle: 'dj' + x[1], vis: grand(x[0]) + '<div class="ph">' + esc(x[2]) + '</div>', q: 'Comment dit-on en anglais ?', rep: x[1], choix: R.mel([x].concat(autres)).map(function (z) { return { t: esc(z[1]), v: z[1], dit: z[1] }; }), ecouteChoix: true, cols: 1, expl: esc(x[2]) + ' = <b>' + esc(x[1]) + '</b>' }; } },
    { id: 'how-much', niv: 'CM2', emoji: '💷', titre: 'How much is it?', desc: 'Les prix en livres sterling', lang: 'en',
      gen: function (R) { var x = R.un(PRIX_EN), n = R.ent(1, 20), demi = R.ent(0, 2) === 0, dire = function (k) { return NB_EN20[k] + (k === 1 ? ' pound' : ' pounds') + (demi ? ' fifty' : ''); },
          q = 'How much ' + (x[2] ? 'are ' : 'is ') + x[1] + '?', pr = x[2] ? 'They\'re ' : 'It\'s ', bon = pr + dire(n) + '.', au = [];
        [n + 1, n - 1, n + 2, n + 10, n - 10].forEach(function (k) { if (k >= 1 && k <= 20 && au.length < 3) au.push(pr + dire(k) + '.'); });
        return { cle: 'hm' + x[1] + n + demi, vis: grand(x[0]) + '<div style="font-size:34px;font-weight:700">£' + n + (demi ? '.50' : '') + '</div><div class="ph">' + esc(q) + '</div>', q: 'Choisis la bonne réponse.', dit: q, rep: bon, choix: R.mel([bon].concat(au)).map(function (z) { return { t: esc(z), v: z, dit: z }; }), ecouteChoix: true, cols: 1, expl: '<b>' + esc(bon) + '</b> £ = pound (livre sterling)' + (demi ? ' ; .50 se dit fifty (50 pence)' : '') + '. ' + (x[2] ? 'Plusieurs objets : How much are…? They\'re…' : 'Un seul objet : How much is…? It\'s…') }; } },
    { id: 'nationalities', niv: 'CM2', emoji: '🌍', titre: 'Where are you from?', desc: 'Pays et nationalités', lang: 'en',
      gen: function (R) { var x = R.un(PAYS_EN), au = R.tirer(PAYS_EN.filter(function (z) { return z !== x; }), 3);
        if (R.ent(0, 1)) { var ph = 'I\'m from ' + x[1] + '. I\'m …'; return { cle: 'na' + x[1], vis: grand(x[0]) + '<div class="ph">' + esc(ph) + '</div>', q: 'Complète avec la nationalité.', dit: 'I\'m from ' + x[1] + '.', rep: x[2], choix: R.mel([x].concat(au)).map(function (z) { return { t: esc(z[2]), v: z[2], dit: z[2] }; }), ecouteChoix: true, cols: 2, expl: '<b>I\'m from ' + esc(x[1]) + '. I\'m ' + x[2] + '.</b> ' + esc(x[1]) + ' = ' + esc(x[3]) + '. En anglais, la nationalité prend une majuscule.' }; }
        var b = 'I\'m from ' + x[1] + '.'; return { cle: 'nb' + x[1], vis: grand(x[0]) + '<div class="ph">Where are you from?</div>', q: 'Regarde le drapeau et choisis la réponse.', dit: 'Where are you from?', rep: b, choix: R.mel([x].concat(au)).map(function (z) { var s = 'I\'m from ' + z[1] + '.'; return { t: esc(s), v: s, dit: s }; }), ecouteChoix: true, cols: 1, expl: '<b>' + esc(b) + '</b> ' + esc(x[1]) + ' = ' + esc(x[3]) + '.' }; } },
    { id: 'was-were', niv: 'CM2', emoji: '⏮️', titre: 'Was, were', desc: 'Le verbe be au passé', lang: 'en', gen: trou(WAS, 'Complète avec was ou were.', 2) },
    /* ===================== CP (06/12) : ajoutés en fin de liste ===================== */
    { id: 'how-many', niv: 'CP', emoji: '🔢', titre: 'How many?', desc: 'J\'écoute et je compte', lang: 'en',
      gen: function (R) { var o = R.un(COMPTE_EN), n = R.ent(1, 10), ph = NB_EN[n].charAt(0).toUpperCase() + NB_EN[n].slice(1) + ' ' + (n === 1 ? o[1] : o[2]) + '.', au = [];
        [n + 1, n - 1, n + 2, n - 2, n + 3].forEach(function (k) { if (k >= 1 && k <= 10 && au.length < 2) au.push(k); });
        var paquet = function (k) { return '<span style="font-size:22px;line-height:1.3;display:inline-block;max-width:150px">' + new Array(k + 1).join(o[0]) + '</span>'; };
        return { cle: 'hm' + o[1] + n, vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne image.', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: n, choix: R.mel([n].concat(au)).map(function (k) { return { t: paquet(k), v: k, dit: NB_EN[k] }; }), cols: 1, expl: 'Tu as entendu : « ' + esc(ph) + ' » ' + NB_EN[n] + ' = ' + n + '.' + anCount(o[0], n) }; } },
    { id: 'what-colour', niv: 'CP', emoji: '🖍️', titre: 'What colour is it?', desc: 'La couleur des choses', lang: 'en',
      gen: function (R) { var x = R.un(OBJ_COUL), c = T.couleurs.filter(function (k) { return k[1] === x[2]; })[0], au = R.tirer(T.couleurs.filter(function (k) { return k[1] !== x[2]; }), 2), q = 'What colour ' + (/s$/.test(x[1]) ? 'are ' : 'is ') + x[1] + '?';
        return { cle: 'wc' + x[1], vis: grand(x[0]), q: 'Écoute la question et touche la bonne couleur.', dit: [['Écoute.', 'fr'], [q, 'en']], rep: x[2], choix: R.mel([c].concat(au)).map(function (k) { return { t: grand(k[0]), v: k[1], dit: k[1] }; }), cols: 3, expl: esc(q) + ' — ' + (/s$/.test(x[1]) ? 'They\'re ' : 'It\'s ') + x[2] + '. ' + x[2] + ' = ' + c[2] + '.' }; } },
    { id: 'big-small', niv: 'CP', emoji: '🐘', titre: 'Big or small?', desc: 'Grand ou petit', lang: 'en',
      gen: function (R) { var x = R.un(TAILLE_EN), big = R.ent(0, 1) === 1, ph = 'Touch the ' + (big ? 'big ' : 'small ') + x[1] + '.';
        var t = function (b) { return '<span style="font-size:' + (b ? 76 : 30) + 'px;line-height:1" aria-hidden="true">' + x[0] + '</span><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">' + (b ? 'grand' : 'petit') + '</span>'; };
        return { cle: 'bs' + x[1] + big, q: 'Écoute et touche la bonne image.', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: big ? 'big' : 'small', choix: R.mel(['big', 'small']).map(function (k) { return { t: t(k === 'big'), v: k, dit: 'the ' + k + ' ' + x[1] }; }), cols: 2, expl: 'Tu as entendu : « ' + esc(ph) + ' » big = grand, small = petit.' }; } },
    { id: 'answer-me', niv: 'CP', emoji: '🗣️', titre: 'What\'s your name?', desc: 'Répondre à une question', lang: 'en',
      gen: function (R) { var nom = R.un(PRENOMS_EN), age = R.ent(5, 8), c = R.un(['red', 'blue', 'green', 'yellow', 'pink', 'purple', 'brown']), vi = R.un([['Paris', 'Paris'], ['London', 'Londres'], ['Lyon', 'Lyon'], ['Lille', 'Lille']]), pe = R.un([['dog', 'un chien'], ['cat', 'un chat'], ['rabbit', 'un lapin'], ['hamster', 'un hamster']]),
          Q = [['What\'s your name?', 'My name is ' + nom + '.', 'Comment t\'appelles-tu ? — Je m\'appelle ' + nom + '.'], ['How old are you?', 'I\'m ' + NB_EN[age] + '.', 'Quel âge as-tu ? — J\'ai ' + age + ' ans.'],
            ['How are you?', 'I\'m fine, thank you.', 'Comment vas-tu ? — Je vais bien, merci.'], ['What\'s your favourite colour?', 'My favourite colour is ' + c + '.', 'Quelle est ta couleur préférée ? — Ma couleur préférée est le ' + T.couleurs.filter(function (k) { return k[1] === c; })[0][2] + '.'],
            ['Where do you live?', 'I live in ' + vi[0] + '.', 'Où habites-tu ? — J\'habite à ' + vi[1] + '.'], ['Have you got a pet?', 'Yes, I\'ve got a ' + pe[0] + '.', 'As-tu un animal de compagnie ? — Oui, j\'ai ' + pe[1] + '.'], ['Can you swim?', 'Yes, I can.', 'Sais-tu nager ? — Oui, je sais nager.']],
          i = R.ent(0, Q.length - 1), bon = Q[i][1], au = Q.filter(function (z, k) { return k !== i; }).map(function (z) { return z[1]; });
        return { cle: 'am' + i + bon, vis: '<span aria-hidden="true">🔊</span><div class="ph">' + esc(Q[i][0]) + '</div>', q: 'Écoute la question. Quelle est la bonne réponse ?', dit: [['Écoute.', 'fr'], [Q[i][0], 'en']], rep: bon, choix: R.mel([bon].concat(R.tirer(au, 2))).map(function (z) { return { t: esc(z), v: z, dit: z }; }), ecouteChoix: true, cols: 1, expl: esc(Q[i][2]) }; } },
    /* ===================== CE1 et CE2 (06/12 soir) : ajoutés en fin de liste ===================== */
    { id: 'breakfast', niv: 'CE1', emoji: '🥞', titre: 'Breakfast', desc: 'Le petit déjeuner', lang: 'en', gen: ecouter('petitdej') },
    { id: 'minibeasts', niv: 'CE1', emoji: '🐞', titre: 'Minibeasts', desc: 'Les petites bêtes', lang: 'en', gen: ecouter('insectes') },
    { id: 'sea-animals', niv: 'CE1', emoji: '🐬', titre: 'Sea animals', desc: 'Les animaux de la mer', lang: 'en', gen: ecouter('ocean') },
    { id: 'simon-says', niv: 'CE1', emoji: '🙋', titre: 'Simon says', desc: 'Comprendre une consigne', lang: 'en',
      gen: function (R) { var m = R.un(T.simon), l = R.tirer(T.simon, 3, m), ph = (R.ent(0, 1) ? 'Simon says: ' + m[1].charAt(0).toLowerCase() + m[1].slice(1) : m[1]);
        return { cle: 'si' + m[1], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute la consigne et touche la bonne image.', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: m[1], choix: R.mel([m].concat(l)).map(function (x) { return { t: grand(x[0]), v: x[1], dit: x[1] }; }), cols: 2, expl: 'Tu as entendu : « ' + esc(ph) + ' » ' + m[0] + ' ' + esc(m[1]) + ' = ' + esc(m[2]) }; } },
    { id: 'count-20', niv: 'CE1', emoji: '🧮', titre: 'Count to 20', desc: 'Compter de 11 à 20', lang: 'en',
      gen: function (R) { var o = R.un(COMPTE_EN), n = R.ent(11, 20), q = 'How many ' + o[2] + '?', l = [n - 1, n + 1, n - 2, n + 2, n - 10].filter(function (k) { return k >= 11 && k <= 20; });
        return { cle: 'c20' + o[1] + n, vis: grille5(o[0], n), q: 'Compte et réponds en anglais.', dit: [['Compte.', 'fr'], [q, 'en']], rep: en(n), choix: R.qcm(en(n), l.map(function (k) { return en(k); }), 4).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 2, expl: esc(q) + ' — ' + majuscule(en(n)) + ' ' + o[2] + '. ' + en(n) + ' = ' + n + '.' + anCount(o[0], n) }; } },
    { id: 'ive-got', niv: 'CE1', emoji: '🎒', titre: 'I\'ve got…', desc: 'J\'écoute : combien, et quel animal ?', lang: 'en',
      gen: function (R) { var a = R.tirer(CE_ANIM_EN, 2), n = R.ent(1, 5), m = n === 5 ? 4 : n + 1, ph = 'I\'ve got ' + NB_EN[n] + ' ' + (n === 1 ? a[0][1] : a[0][2]) + '.';
        var C = [[n, a[0]], [m, a[0]], [n, a[1]], [m, a[1]]], pq = function (c) { return '<span style="font-size:20px;line-height:1.2;display:inline-block;white-space:nowrap">' + new Array(c[0] + 1).join(c[1][0]) + '</span>'; };
        return { cle: 'ig' + n + a[0][1] + a[1][1], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne image.', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: n + a[0][1], choix: R.mel(C).map(function (c) { return { t: pq(c), v: c[0] + c[1][1], dit: NB_EN[c[0]] + ' ' + (c[0] === 1 ? c[1][1] : c[1][2]) }; }), cols: 2, expl: 'Tu as entendu : « ' + esc(ph) + ' » ' + NB_EN[n] + ' = ' + n + ', ' + a[0][1] + ' ' + a[0][0] + '.' }; } },
    { id: 'read-ocean', niv: 'CE2', emoji: '🐳', titre: 'Lire : sea animals', desc: 'Le mot anglais de l\'animal', lang: 'en', gen: lire('ocean') },
    { id: 'read-minibeasts', niv: 'CE2', emoji: '🦋', titre: 'Lire : minibeasts', desc: 'Le mot anglais de la petite bête', lang: 'en', gen: lire('insectes') },
    { id: 'read-transport', niv: 'CE2', emoji: '🚲', titre: 'Lire : transport', desc: 'Le mot anglais du véhicule', lang: 'en', gen: lire('transports') },
    { id: 'read-jobs', niv: 'CE2', emoji: '🧑‍🍳', titre: 'Lire : jobs', desc: 'Le mot anglais du métier', lang: 'en', gen: lire('metiers') },
    { id: 'numbers-50', niv: 'CE2', emoji: '🔢', titre: 'Numbers to 50', desc: 'Les nombres de 20 à 50', lang: 'en',
      gen: function (R) { var n = R.ent(20, 50), l = [n % 10 && n < 40 ? n + 10 : n - 10, (n % 10) * 10 + Math.floor(n / 10), n + 1 <= 50 ? n + 1 : n - 1, n - 1, n % 10 === 0 ? n + 2 : Math.floor(n / 10) * 10 + (n % 10 === 3 ? 13 : 3)].filter(function (k) { return k !== n && k >= 13 && k <= 59; });
        if (R.ent(0, 1)) return { cle: 'n50' + n, vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche le bon nombre.', dit: [['Écoute.', 'fr'], [en(n), 'en']], rep: n, choix: R.qcm(n, l, 4).map(function (k) { return { t: '<b style="font-size:28px">' + k + '</b>', v: k, dit: en(k) }; }), cols: 2, expl: '<b>' + en(n) + '</b> = ' + n + '.' };
        return { cle: 'w50' + n, vis: '<b style="font-size:44px">' + n + '</b>', q: 'Comment s\'écrit ce nombre en anglais ?', rep: en(n), choix: R.qcm(en(n), l.map(en), 4).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1, expl: n + ' = <b>' + en(n) + '</b> (les dizaines : twenty, thirty, forty, fifty).' }; } },
    { id: 'read-sentences', niv: 'CE2', emoji: '📖', titre: 'Lire une phrase', desc: 'Que veut dire la phrase ?', lang: 'en', gen: traduire(['phrasesCe2'], 'fr') },
    /* ---------- 08/12/2026 : CE2, se présenter, comprendre une devinette, l'heure entendue (programme LVER cycle 2) ---------- */
    { id: 'small-talk-ce2', niv: 'CE2', emoji: '💬', titre: 'Small talk', desc: 'Répondre à une question', lang: 'en',
      gen: function (R) { var m = R.un(EN_DIALOG), autres = R.tirer(EN_DIALOG.filter(function (x) { return x[0] !== m[0]; }), 3).map(function (x) { return R.un(x[2]); }), bonne = R.un(m[2]);
        return { cle: 'st' + m[1] + bonne, vis: grand(m[4]) + '<div class="ph">' + esc(m[1]) + '</div>', q: 'Quelle est la bonne réponse ?', dit: m[1], rep: bonne, choix: R.mel([bonne].concat(autres)).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1, expl: '« ' + esc(m[1]) + ' » = ' + esc(m[3]) + ' On répond : <b>' + esc(bonne) + '</b>' }; } },
    { id: 'who-am-i-ce2', niv: 'CE2', emoji: '🕵️', titre: 'Who am I?', desc: 'Lire une devinette', lang: 'en',
      gen: function (R) { var m = R.un(EN_DEVIN), L = R.tirer(EN_DEVIN.filter(function (x) { return x[0] !== m[0]; }), 3);
        return { cle: 'wa' + m[1], vis: '<div class="ph">' + esc(m[1]) + ' Who am I?</div>', q: 'Lis la devinette et touche le bon animal.', dit: m[1] + ' Who am I?', rep: m[2], choix: R.mel([m].concat(L)).map(function (x) { return { t: grand(x[0]), v: x[2], dit: (/^[aeiou]/.test(x[2]) ? 'an ' : 'a ') + x[2] }; }), cols: 2, expl: 'C\'est <b>' + esc(m[2]) + '</b> ' + m[0] + ' : ' + esc(m[3]) }; } },
    { id: 'clock-ce2', niv: 'CE2', emoji: '🕰️', titre: 'O\'clock', desc: 'J\'écoute l\'heure', lang: 'en',
      gen: function (R) { var h = R.ent(1, 12), demi = R.ent(0, 2) === 0, c = function (hh, d) { return String.fromCodePoint((d ? 0x1F55C : 0x1F550) + hh - 1); }, ph = demi ? 'It\'s half past ' + NB_EN[h] + '.' : 'It\'s ' + NB_EN[h] + ' o\'clock.';
        var H = [[h, demi], [h % 12 + 1, demi], [h, !demi], [(h + 5) % 12 + 1, demi]];
        return { cle: 'ck' + h + demi, vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne horloge.', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: h + '' + demi, choix: R.mel(H).map(function (x) { return { t: grand(c(x[0], x[1])) + '<div class="petit">' + x[0] + ':' + (x[1] ? '30' : '00') + '</div>', v: x[0] + '' + x[1], dit: x[1] ? 'half past ' + NB_EN[x[0]] : NB_EN[x[0]] + ' o\'clock' }; }), cols: 2, expl: 'Tu as entendu : « ' + esc(ph) + ' » = ' + h + (demi ? ' h 30 (half past = et demie).' : ' h pile (o\'clock = heure pile).') }; } },
  ];
  /* [type, question, bonnes réponses, sens en français, emoji] : un leurre vient toujours d'un autre type, il ne répond jamais à la question */
  var EN_DIALOG = [
    ['name', 'What\'s your name?', ['My name is Tom.', 'My name is Lucy.', 'I\'m Sam.'], 'Comment t\'appelles-tu ?', '🙂'],
    ['age', 'How old are you?', ['I\'m eight.', 'I\'m eight years old.', 'I\'m nine.'], 'Quel âge as-tu ?', '🎂'],
    ['how', 'How are you?', ['I\'m fine, thank you.', 'Very well, thanks.', 'I\'m OK, thanks.'], 'Comment vas-tu ?', '😊'],
    ['live', 'Where do you live?', ['I live in Paris.', 'I live in London.', 'I live in a small town.'], 'Où habites-tu ?', '🏠'],
    ['colour', 'What\'s your favourite colour?', ['My favourite colour is blue.', 'It\'s red.', 'Green!'], 'Quelle est ta couleur préférée ?', '🎨'],
    ['got', 'Have you got a pet?', ['Yes, I\'ve got a dog.', 'No, I haven\'t.', 'Yes, I\'ve got a cat.'], 'As-tu un animal ?', '🐶'],
    ['got', 'Have you got a brother?', ['Yes, I have.', 'No, I haven\'t got a brother.', 'Yes, I\'ve got two brothers.'], 'As-tu un frère ?', '👦'],
    ['like', 'Do you like chocolate?', ['Yes, I do.', 'No, I don\'t.', 'Yes, I love it!'], 'Aimes-tu le chocolat ?', '🍫'],
    ['can', 'Can you swim?', ['Yes, I can.', 'No, I can\'t.', 'Yes, I can swim very well.'], 'Sais-tu nager ?', '🏊'],
    ['weather', 'What\'s the weather like today?', ['It\'s sunny.', 'It\'s raining.', 'It\'s cold and windy.'], 'Quel temps fait-il aujourd\'hui ?', '🌦️'],
    ['day', 'What day is it today?', ['It\'s Monday.', 'It\'s Friday.', 'Today is Wednesday.'], 'Quel jour sommes-nous ?', '📅'],
    ['birthday', 'When is your birthday?', ['It\'s in May.', 'My birthday is in July.', 'It\'s in December.'], 'Quand est ton anniversaire ?', '🎁'],
    ['bye', 'Goodbye!', ['Bye! See you tomorrow!', 'Goodbye!', 'See you later!'], 'Au revoir !', '👋'],
    ['thanks', 'Here you are.', ['Thank you!', 'Thanks a lot!', 'Thank you very much!'], 'Tiens, voilà.', '🎈'],
    ['sport', 'What\'s your favourite sport?', ['I like football.', 'My favourite sport is tennis.', 'Swimming!'], 'Quel est ton sport préféré ?', '⚽'],
    ['got', 'How many sisters have you got?', ['I\'ve got one sister.', 'I\'ve got two sisters.', 'I haven\'t got a sister.'], 'Combien de sœurs as-tu ?', '👧']
  ];
  /* [emoji, devinette, réponse, traduction] */
  var EN_DEVIN = [
    ['🐘', 'I\'m big and grey. I\'ve got a long trunk.', 'elephant', 'je suis grand et gris, j\'ai une longue trompe.'],
    ['🦒', 'I\'m very tall. I\'ve got a long neck.', 'giraffe', 'je suis très grande, j\'ai un long cou.'],
    ['🐸', 'I\'m small and green. I can jump. I live near a pond.', 'frog', 'je suis petite et verte, je sais sauter, je vis près d\'une mare.'],
    ['🐠', 'I\'m small and orange. I live in a fishbowl.', 'fish', 'je suis petit et orange, je vis dans un bocal.'],
    ['🦁', 'I\'m yellow. I\'ve got big teeth. I\'m the king of the animals.', 'lion', 'je suis jaune, j\'ai de grandes dents, je suis le roi des animaux.'],
    ['🐰', 'I\'ve got long ears. I like carrots.', 'rabbit', 'j\'ai de longues oreilles, j\'aime les carottes.'],
    ['🐒', 'I\'m brown. I can climb trees. I like bananas.', 'monkey', 'je suis brun, je sais grimper aux arbres, j\'aime les bananes.'],
    ['🐧', 'I\'m black and white. I can swim but I can\'t fly.', 'penguin', 'je suis noir et blanc, je sais nager mais je ne sais pas voler.'],
    ['🦓', 'I look like a horse. I\'m black and white.', 'zebra', 'je ressemble à un cheval, je suis noir et blanc.'],
    ['🐢', 'I\'m very slow. I\'ve got four legs and a hard shell.', 'tortoise', 'je suis très lente, j\'ai quatre pattes et une carapace dure.'],
    ['🦉', 'I can fly. I\'ve got big eyes. I fly at night.', 'owl', 'je sais voler, j\'ai de grands yeux, je vole la nuit.'],
    ['🐄', 'I live on a farm. I give milk. I say "moo".', 'cow', 'je vis à la ferme, je donne du lait, je dis « meuh ».'],
    ['🐍', 'I\'m long and thin. I haven\'t got legs.', 'snake', 'je suis long et fin, je n\'ai pas de pattes.'],
    ['🕷️', 'I\'m small. I\'ve got eight legs. I make webs.', 'spider', 'je suis petite, j\'ai huit pattes, je fais des toiles.'],
    ['🐝', 'I\'m yellow and black. I can fly. I make honey.', 'bee', 'je suis jaune et noire, je sais voler, je fais du miel.'],
    ['🦘', 'I can jump very high. I\'ve got a pocket for my baby.', 'kangaroo', 'je sais sauter très haut, j\'ai une poche pour mon bébé.'],
    ['🐻', 'I\'m big and brown. I like honey. I sleep in winter.', 'bear', 'je suis grand et brun, j\'aime le miel, je dors en hiver.'],
    ['🐭', 'I\'m very small and grey. I like cheese.', 'mouse', 'je suis toute petite et grise, j\'aime le fromage.'],
    ['🦊', 'I\'m orange. I\'ve got a long tail. I live in the forest.', 'fox', 'je suis orange, j\'ai une longue queue, je vis dans la forêt.'],
    ['🐬', 'I live in the sea. I\'m grey and very clever. I can jump.', 'dolphin', 'je vis dans la mer, je suis gris et très intelligent, je sais sauter.'],
    ['🐑', 'I live on a farm. I\'m white. You make jumpers with my wool.', 'sheep', 'je vis à la ferme, je suis blanc, on fait des pulls avec ma laine.'],
    ['🦆', 'I can swim and fly. I say "quack".', 'duck', 'je sais nager et voler, je dis « coin-coin ».'],
    ['🐌', 'I\'m small and slow. I haven\'t got legs. I carry my house on my back.', 'snail', 'je suis petit et lent, je n\'ai pas de pattes, je porte ma maison sur mon dos.'],
    ['🐊', 'I\'m green. I\'ve got a lot of big teeth. I live in rivers.', 'crocodile', 'je suis vert, j\'ai beaucoup de grandes dents, je vis dans les rivières.']
  ];

  /* ---------- Plus de questions (07/12/2026, Matthieu : « plus de questions sur les jeux ») ---------- */
  T.simon.push(['👃', 'Touch your nose!', 'Touche ton nez !'], ['🦶', 'Stamp your feet!', 'Tape des pieds !'], ['👀', 'Open your eyes!', 'Ouvre les yeux !'], ['🏃', 'Run!', 'Cours !'], ['😴', 'Sleep!', 'Dors !'], ['🎤', 'Sing!', 'Chante !'], ['🚪', 'Point to the door!', 'Montre la porte du doigt !']);
  T.salut.push(['🌃', 'Good evening!', 'bonsoir'], ['❓', 'How are you?', 'comment vas-tu'], ['😊', 'I\'m fine, thank you!', 'je vais bien, merci'], ['🤝', 'Nice to meet you!', 'enchanté'], ['🎄', 'Merry Christmas!', 'joyeux Noël'], ['📅', 'See you tomorrow!', 'à demain']);
  POLI.push(['Can I have … ice cream, please?', 'an', ['a', 'some'], 'Devant une voyelle (ice cream) : an.'], ['Can I have … glass of milk, please?', 'a', ['an', 'some'], 'Devant une consonne (glass) : a.'], ['— Thank you! — You\'re …!', 'welcome', ['please', 'sorry'], 'You\'re welcome = de rien.'], ['… you help me, please?', 'Can', ['Do', 'Am'], 'Can you help me? = Peux-tu m\'aider ?'], ['Can I have some sugar, …?', 'please', ['sorry', 'goodbye'], 'Please = s\'il te plaît.'], ['How much … the apples? — They\'re one pound.', 'are', ['is', 'am'], 'Au pluriel (the apples) : How much are…?']);
  DIRECTIONS.push(['🏛️', 'Go past the museum.', 'Passe devant le musée.'], ['🌉', 'Cross the bridge.', 'Traverse le pont.'], ['⛪🌳', 'The park is behind the church.', 'Le parc est derrière l\'église.'], ['📍', 'It\'s on the corner.', 'C\'est au coin de la rue.'], ['🏁', 'It\'s at the end of the street.', 'C\'est au bout de la rue.'], ['📚', 'How can I get to the library?', 'Comment puis-je aller à la bibliothèque ?']);
  OBJ_COUL.push(['🐳', 'the whale', 'blue'], ['🥛', 'the milk', 'white'], ['🍋', 'the lemon', 'yellow'], ['🍒', 'the cherries', 'red'], ['🕷️', 'the spider', 'black'], ['☁️', 'the cloud', 'white']);

  /* ---------- Plus de questions, 2e vague (07/12/2026) : phrases-cadres du programme de langues vivantes (BO n° 12 du 19/03/2026) ---------- */
  T.phrasesCe2.push(['🐰', 'I\'ve got a rabbit.', 'J\'ai un lapin.'],
    ['🍕', 'I love pizza.', 'J\'adore la pizza.'],
    ['🚲', 'I can ride a bike.', 'Je sais faire du vélo.'],
    ['👦', 'This is my brother.', 'C\'est mon frère.'],
    ['🥤', 'I\'m thirsty.', 'J\'ai soif.'],
    ['☀️', 'It\'s sunny today.', 'Il fait beau aujourd\'hui.'],
    ['📚', 'Open your book, please.', 'Ouvre ton livre, s\'il te plaît.'],
    ['🎒', 'My bag is on the chair.', 'Mon sac est sur la chaise.'],
    ['🐟', 'I don\'t like fish.', 'Je n\'aime pas le poisson.']);
  T.noelPhrases.push(['🌟', 'Put the star on the tree.', 'Mets l\'étoile sur le sapin.'],
    ['🛷', 'Father Christmas has got a sleigh.', 'Le Père Noël a un traîneau.'],
    ['🕯️', 'Light the candles.', 'Allume les bougies.'],
    ['🎀', 'Open your present!', 'Ouvre ton cadeau !'],
    ['🧣', 'I\'ve got a new scarf.', 'J\'ai une nouvelle écharpe.'],
    ['🎄', 'The tree is beautiful.', 'Le sapin est magnifique.'],
    ['🍮', 'I love Christmas pudding.', 'J\'adore le pudding de Noël.'],
    ['🦌', 'The reindeer can fly.', 'Les rennes savent voler.'],
    ['⭐', 'Christmas Eve is on 24th December.', 'La veille de Noël, c\'est le 24 décembre.']);
  CONT.push(['Look! The cat … a mouse.', 'is chasing', ['are chasing', 'is chase', 'chasing'], 'The cat = it : is + verbe en -ing.'],
    ['I … a picture now.', 'am drawing', ['is drawing', 'am draw', 'drawing'], 'Avec I : am + verbe en -ing.'],
    ['The boys … their bikes.', 'are riding', ['is riding', 'are rideing', 'riding'], 'The boys = they : are. Ride perd son e : riding.'],
    ['Grandma … a book in the garden.', 'is reading', ['are reading', 'is read', 'reading'], 'Grandma = she : is + verbe en -ing.'],
    ['We … a snowman!', 'are building', ['is building', 'are build', 'building'], 'We : are + verbe en -ing.'],
    ['Be quiet! The baby … in bed.', 'is crying', ['are crying', 'is cry', 'crying'], 'The baby = it : is + verbe en -ing.'],
    ['You … very fast!', 'are running', ['is running', 'are runing', 'running'], 'You : are. Run devient running (on double le n).'],
    ['My friends … in the playground.', 'are playing', ['is playing', 'are play', 'playing'], 'My friends = they : are + verbe en -ing.'],
    ['Sam … his teeth.', 'is brushing', ['are brushing', 'is brush', 'brushing'], 'Sam = he : is + verbe en -ing.']);
  WAS.push(['Last summer, I … in Spain.', 'was', ['were'], 'Avec I : was.'],
    ['Yesterday, the children … at the park.', 'were', ['was'], 'The children = they : were.'],
    ['He … late for school yesterday.', 'was', ['were'], 'He : was.'],
    ['We … at the cinema last night.', 'were', ['was'], 'We : were.'],
    ['The sky … blue yesterday.', 'was', ['were'], 'The sky = it : was.'],
    ['My shoes … dirty after the walk.', 'were', ['was'], 'My shoes = they : were.'],
    ['… you at home yesterday?', 'Were', ['Was'], 'You : were, même dans une question.'],
    ['There … two birds on the roof.', 'were', ['was'], 'Plusieurs oiseaux : there were.'],
    ['Lily … very happy at her party.', 'was', ['were'], 'Lily = she : was.']);
  SAISONS.push(['Put on your coat! It\'s …', 'cold', ['hot', 'sunny and hot'], 'On met un manteau quand il fait froid : it\'s cold.'],
    ['I can\'t see the road. It\'s …', 'foggy', ['sunny', 'hot'], 'On ne voit pas la route à cause du brouillard : it\'s foggy.'],
    ['Let\'s go to the beach! It\'s …', 'hot', ['snowing', 'cold'], 'On va à la plage quand il fait chaud : it\'s hot.'],
    ['Listen to the thunder! It\'s …', 'stormy', ['sunny', 'snowing'], 'Le tonnerre gronde : il y a de l\'orage, it\'s stormy.'],
    ['There are no clouds in the sky. It\'s …', 'sunny', ['cloudy', 'raining'], 'Pas de nuages : il fait beau, it\'s sunny.'],
    ['Look at all the grey clouds! It\'s …', 'cloudy', ['hot', 'sunny'], 'Le ciel est plein de nuages gris : it\'s cloudy.'],
    ['The trees are moving a lot. It\'s …', 'windy', ['foggy', 'hot'], 'Les arbres bougent : il y a du vent, it\'s windy.'],
    ['In winter, it often …', 'snows', ['hot', 'sunny'], 'En hiver, il neige souvent : it often snows.']);
  UK.push(['🎃', 'What do British children celebrate on 31st October?', 'Halloween', ['Christmas', 'Bonfire Night', 'Easter'], 'Le 31 octobre, c\'est Halloween : « Trick or treat! »'],
    ['🐉', 'Which animal is on the flag of Wales?', 'a red dragon', ['a lion', 'an eagle', 'a horse'], 'Le drapeau du pays de Galles porte un dragon rouge.'],
    ['🏰', 'What is the Tower of London?', 'an old castle', ['a big wheel', 'a bus station', 'a football stadium'], 'La Tour de Londres est un très vieux château où l\'on garde les joyaux de la Couronne.'],
    ['💂', 'Who guards Buckingham Palace?', 'the King\'s Guard', ['the firefighters', 'the teachers', 'the doctors'], 'Les gardes, avec leur grand bonnet en poils d\'ours, protègent le palais.'],
    ['☎️', 'What colour are the old phone boxes in London?', 'red', ['blue', 'green', 'white'], 'Les vieilles cabines téléphoniques de Londres sont rouges, comme les bus.'],
    ['🐟', 'What is a famous British dish?', 'fish and chips', ['pizza', 'paella', 'couscous'], 'Le « fish and chips » : du poisson pané avec des frites.'],
    ['🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'What do some men wear in Scotland?', 'a kilt', ['a crown', 'a kimono', 'a sombrero'], 'Le kilt est une jupe traditionnelle écossaise, à carreaux (le tartan).'],
    ['🗺️', 'How many countries are there in the United Kingdom?', 'four', ['two', 'ten', 'one'], 'Quatre : l\'Angleterre, l\'Écosse, le pays de Galles et l\'Irlande du Nord.']);
  REGLES.push(['🎧', 'You … listen to the teacher.', 'must', 'Obligatoire : <b>must</b>.'],
    ['🍎', 'You … eat fruit and vegetables.', 'must', 'Obligatoire : <b>must</b>.'],
    ['🌊', 'You … swim without an adult.', 'mustn\'t', 'Interdit : <b>mustn\'t</b>.'],
    ['✏️', 'You … write on the tables.', 'mustn\'t', 'Interdit : <b>mustn\'t</b>.'],
    ['🙌', 'You … say please and thank you.', 'must', 'Obligatoire : <b>must</b>.'],
    ['⚡', 'You … touch the plugs.', 'mustn\'t', 'Interdit : <b>mustn\'t</b>.']);
  T.simon.push(['🙌', 'Put your hands up!', 'Lève les mains !'],
    ['👂', 'Touch your ears!', 'Touche tes oreilles !'],
    ['🦵', 'Touch your knees!', 'Touche tes genoux !'],
    ['🐸', 'Jump like a frog!', 'Saute comme une grenouille !'],
    ['🙇', 'Bow!', 'Salue en te penchant !'],
    ['🪟', 'Point to the window!', 'Montre la fenêtre du doigt !']);
  /* ---------- Plus de questions, 3e vague (07/12/2026) : phrases-cadres du programme de langues vivantes (BO n° 12 du 19/03/2026) ---------- */
  T.salut.push(['🍽️', 'Enjoy your meal!', 'bon appétit'], ['🍀', 'Good luck!', 'bonne chance'], ['🤧', 'Bless you!', 'à tes souhaits'], ['🎆', 'Happy New Year!', 'bonne année'],
    ['🐣', 'Happy Easter!', 'joyeuses Pâques'], ['💤', 'Sweet dreams!', 'fais de beaux rêves'], ['☀️', 'Have a nice day!', 'bonne journée'], ['🤒', 'Get well soon!', 'bon rétablissement']);
  T.phrases.push(['✏️', 'Where is my pencil?', 'Où est mon crayon ?'], ['👧', 'I\'ve got a sister.', 'J\'ai une sœur.'],
    ['👨‍👩‍👧', 'Have you got any brothers or sisters?', 'As-tu des frères et sœurs ?'], ['🏃', 'I can run fast.', 'Je sais courir vite.'],
    ['🔁', 'Can you repeat, please?', 'Peux-tu répéter, s\'il te plaît ?'], ['🤷', 'I don\'t know.', 'Je ne sais pas.'],
    ['🇫🇷', 'I live in France.', 'J\'habite en France.'], ['⚽', 'I like playing football.', 'J\'aime jouer au football.'], ['🍽️', 'I\'m hungry.', 'J\'ai faim.']);
  QUEST.push(['… is your pencil case? — It\'s in my bag.', 'Where', ['What', 'Who'], 'Where = où.'],
    ['… do you go to school? — By bus.', 'How', ['Who', 'Where'], 'How = comment.'],
    ['… is your dog\'s name? — Rex.', 'What', ['Who', 'When'], 'What = quoi, quel.'],
    ['… is Christmas? — On 25th December.', 'When', ['Who', 'Where'], 'When = quand.'],
    ['… is that girl? — She\'s my cousin.', 'Who', ['What', 'When'], 'Who = qui.'],
    ['… is the library? — Next to the school.', 'Where', ['When', 'Who'], 'Where = où.'],
    ['… much is this book? — It\'s five pounds.', 'How', ['What', 'Who'], 'How much = combien (pour un prix).'],
    ['… sport do you like? — Football.', 'What', ['Where', 'Who'], 'What sport = quel sport.'],
    ['… do you get up? — At seven o\'clock.', 'When', ['Who', 'Where'], 'When = quand.']);
  COMPARER.push(['🐎', 'A horse', 70, '🐢', 'a tortoise', 0.3, 'faster', 'slower', 'Le cheval court bien plus vite que la tortue.'],
    ['🏢', 'A skyscraper', 300, '🏠', 'a house', 10, 'taller', 'shorter', 'Le gratte-ciel est plus haut que la maison.'],
    ['🦁', 'A lion', 190, '🐈', 'a cat', 4, 'bigger', 'smaller', 'Le lion est plus gros que le chat.'],
    ['🌳', 'A tree', 15, '🌷', 'a flower', 0.3, 'taller', 'shorter', 'L\'arbre est plus grand que la fleur.'],
    ['🐻', 'A bear', 300, '🐿️', 'a squirrel', 0.3, 'stronger', 'weaker', 'L\'ours est plus fort que l\'écureuil.'],
    ['🏎️', 'A racing car', 300, '🚜', 'a tractor', 40, 'faster', 'slower', 'La voiture de course va plus vite que le tracteur.'],
    ['🧊', 'Ice', 0, '🍲', 'soup', 70, 'colder', 'hotter', 'La glace est plus froide que la soupe chaude.']);
  POLI.push(['Can I have … umbrella, please?', 'an', ['a', 'some'], 'Devant une voyelle (umbrella) : an.'],
    ['Can I have … cup of tea, please?', 'a', ['an', 'some'], 'Devant une consonne (cup) : a.'],
    ['Can I have … rice, please?', 'some', ['a', 'an'], 'Rice ne se compte pas : some rice.'],
    ['Can I have … pasta, please?', 'some', ['a', 'an'], 'Pasta ne se compte pas : some pasta.'],
    ['— Can I have a pear, please? — Here you …', 'are', ['is', 'am'], 'Here you are = tiens, voilà.'],
    ['… I open the window, please?', 'Can', ['Am', 'Is'], 'Can I…? = Est-ce que je peux… ?'],
    ['Can I have a … of water, please?', 'glass', ['knife', 'chair'], 'A glass of water = un verre d\'eau.'],
    ['Can I have … oranges, please?', 'two', ['one', 'an'], 'Oranges est au pluriel : two oranges.'],
    ['How … are the bananas? — They\'re two pounds.', 'much', ['many', 'any'], 'How much = combien (pour un prix).'],
    ['Can I have the salt, …?', 'please', ['sorry', 'hello'], 'Please = s\'il te plaît.']);
  TAILLE_EN.push(['🐻', 'bear'], ['🐰', 'rabbit'], ['🦆', 'duck'], ['🐞', 'ladybird'], ['🎈', 'balloon'], ['🐴', 'horse']);
  ORD.push(['14th', 'fourteenth'], ['16th', 'sixteenth'], ['17th', 'seventeenth'], ['18th', 'eighteenth'], ['19th', 'nineteenth'], ['24th', 'twenty-fourth'], ['28th', 'twenty-eighth'], ['29th', 'twenty-ninth']);
  DESCR.push(['old', 'vieux', '👴'], ['young', 'jeune', '👶'], ['happy', 'heureux', '😀'], ['sad', 'triste', '😢'], ['clever', 'intelligent', '🧠']);
  PORTRAITS.push(['🤠', 'He has got a hat.', 'Il a un chapeau.'], ['🧝‍♀️', 'She has got pointed ears.', 'Elle a des oreilles pointues.'], ['🦸‍♀️', 'She has got a cape.', 'Elle a une cape.'], ['🤡', 'He has got a red nose.', 'Il a un nez rouge.']);
  DIRECTIONS.push(['🏪⬅️', 'The shop is on the left.', 'Le magasin est à gauche.'], ['🏫➡️', 'The school is on the right.', 'L\'école est à droite.'],
    ['🚏🥖', 'The bus stop is in front of the bakery.', 'L\'arrêt de bus est devant la boulangerie.'], ['🏊', 'Where is the swimming pool?', 'Où est la piscine ?'],
    ['🗺️', 'Is it far?', 'Est-ce que c\'est loin ?'], ['🏞️', 'It\'s near the park.', 'C\'est près du parc.'], ['🛣️', 'Walk along the street.', 'Marche le long de la rue.']);
  OBJ_COUL.push(['🥒', 'the cucumber', 'green'], ['🫐', 'the blueberries', 'blue'], ['🌹', 'the rose', 'red'], ['🐊', 'the crocodile', 'green'], ['☕', 'the coffee', 'brown'], ['🦷', 'the tooth', 'white'], ['🌲', 'the fir tree', 'green']);

  /* ---------- corrections animées (08/12/2026, Matthieu : « des animations qui permettent de mieux comprendre ») ---------- */
  (function () {
    if (typeof document === 'undefined' || document.getElementById('an-css')) return;
    var st = document.createElement('style'); st.id = 'an-css';
    st.textContent = '.an{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:6px 8px;margin:10px auto 6px;font-size:clamp(22px,6vw,30px);line-height:1.2}'
      + '.an .rg{width:100%;height:0}.an .ln{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;width:100%}'
      + '.an .it{display:inline-block;position:relative;opacity:0;animation:an-pop .35s ease-out forwards}'
      + '.an .it i{position:absolute;right:-8px;top:-10px;font-style:normal;font-size:11px;font-weight:700;background:#3b82f6;color:#fff;border-radius:9px;padding:0 5px;line-height:17px;font-family:system-ui,sans-serif}'
      + '.an .it.out{opacity:1;text-decoration:line-through;text-decoration-color:#ef476f;animation:an-out .5s ease-in forwards}'
      + '.an .tu{display:inline-block;padding:4px 9px;border-radius:9px;background:#e0f2fe;border:2px solid #38bdf8;font:700 18px system-ui,sans-serif;color:#0c4a6e}'
      + '.an .tu.hi{background:#ffd166;border-color:#f59e0b;color:#7c2d12}.an .tu.bl{background:#dbeafe;border-color:#2563eb}'
      + '.an mark{background:#ffd166;color:#7c2d12;border-radius:4px;padding:0 2px}.an .tu.hi mark{background:#ef476f;color:#fff}'
      + '.an .fl{font:700 18px system-ui,sans-serif;color:#64748b}'
      + '.an .eg{width:100%;text-align:center;font-size:17px;font-weight:700;font-family:system-ui,sans-serif;opacity:0;animation:an-pop .4s ease-out forwards}'
      + '.an .rc{position:relative;display:inline-flex;align-items:flex-end;justify-content:center;border:3px solid #64748b;border-top:0;border-radius:0 0 10px 10px;margin:0 6px}'
      + '.an .rc .eau{position:absolute;left:0;right:0;bottom:0;height:0;background:#7dd3fc;animation:an-eau 1.2s ease-out forwards}'
      + '.an .col{display:inline-flex;flex-direction:column;align-items:center;gap:3px}.an .col b{font:700 13px system-ui,sans-serif;color:#334155}'
      + '@keyframes an-pop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:scale(1)}}'
      + '@keyframes an-out{to{opacity:.3;text-decoration:line-through}}@keyframes an-eau{to{height:55%}}'
      + '@media (prefers-reduced-motion:reduce){.an .it,.an .eg{animation:none;opacity:1}.an .rc .eau{animation:none;height:55%}}';
    document.head.appendChild(st);
  })();
  var AN_it = function (h, t, badge, cls) { return '<span class="it' + (cls ? ' ' + cls : '') + '" style="animation-delay:' + t.toFixed(2) + 's">' + h + (badge != null ? '<i>' + badge + '</i>' : '') + '</span>'; };
  var AN_fin = function (txt, t) { return '<span class="eg" style="animation-delay:' + t.toFixed(2) + 's">' + txt + '</span>'; };
  var AN = function (c) { return '<span class="an" aria-hidden="true">' + c + '</span>'; };
  var AN_tu = function (h, cls) { return '<span class="tu' + (cls ? ' ' + cls : '') + '">' + h + '</span>'; };
  /* une liste qui défile dans l'ordre : le repère en bleu, la réponse en jaune */
  function anFile(L, iBase, iRep, fin) { var p = Math.min(.4, 4 / L.length), h = '';
    L.forEach(function (x, j) { h += AN_it(AN_tu(x, j === iRep ? 'hi' : j === iBase ? 'bl' : ''), j * p, null) + (j < L.length - 1 ? '<span class="fl">›</span>' : ''); });
    return AN(h + AN_fin(fin, L.length * p + .2)); }

  /* compter en anglais : chaque objet reçoit son nombre */
  function anCount(e, n) { var p = Math.min(.45, 4 / n), h = '';
    for (var i = 1; i <= n; i++) h += (i > 1 && i % 5 === 1 ? '<span class="rg"></span>' : '') + '<span class="col">' + AN_it(e, (i - 1) * p, null) + AN_it('<b>' + NB_EN20[i] + '</b>', (i - 1) * p, null) + '</span>';
    return AN(h + AN_fin(NB_EN20[n] + ' = ' + n, n * p + .2)); }

  /* ---------- 6e (08/12/2026, Matthieu : « commencer à faire des jeux pour la 6e ») ----------
     Langues vivantes cycle 3, niveau A1 vers A2 attendu en fin de 6e : présent simple (3e personne, do/does),
     prétérit des verbes réguliers et irréguliers, présent simple ou be + -ing, génitif 's et possessifs, pluriels irréguliers, superlatif.
     Règle de relecture : un leurre ne doit jamais former une phrase anglaise correcte. */
  var PS6 = [
    ['Every Saturday, Tom … football.', 'plays', ['play', 'playing'], 'Avec he, she, it (Tom), on ajoute -s au présent simple.'],
    ['My sister … in London.', 'lives', ['live', 'living'], 'My sister = she : lives, avec un s.'],
    ['I … my teeth every morning.', 'brush', ['brushes', 'brushing'], 'Avec I, pas de s : I brush.'],
    ['She … TV in the evening.', 'watches', ['watch', 'watchs'], 'Après -ch, -sh, -s, -x, -o, on ajoute -es : watches.'],
    ['He … to school by bus.', 'goes', ['go', 'gos'], 'Go devient goes avec he, she, it.'],
    ['My dog … a lot.', 'sleeps', ['sleep', 'sleeping'], 'My dog = it : sleeps.'],
    ['We … pizza on Fridays.', 'eat', ['eats', 'eating'], 'Avec we, pas de s : we eat.'],
    ['Lucy … not like spiders.', 'does', ['do', 'are'], 'À la forme négative avec she : she does not (doesn\'t) like.'],
    ['They … not live here.', 'do', ['does', 'are'], 'À la forme négative avec they : they do not (don\'t) live.'],
    ['He … his homework after dinner.', 'does', ['do', 'dos'], 'Do devient does avec he, she, it.'],
    ['The baby … a lot at night.', 'cries', ['cry', 'crys'], 'Consonne + y : le y devient -ies (cry → cries).'],
    ['My parents … at eight o\'clock.', 'get up', ['gets up', 'getting up'], 'My parents = they : pas de s.'],
    ['Max … two brothers.', 'has', ['have', 'haves'], 'Have devient has avec he, she, it.'],
    ['Emma … the piano very well.', 'plays', ['play', 'plaies'], 'Voyelle + y : on ajoute seulement -s (play → plays).']
  ];
  var PAST6 = [
    ['Yesterday, I … to the cinema.', 'went', ['go', 'goed'], 'Go est irrégulier : go → went.'],
    ['Last summer, we … a big castle.', 'visited', ['visit', 'visitted'], 'Verbe régulier : on ajoute -ed (visit → visited).'],
    ['Two days ago, she … a cake.', 'made', ['make', 'maked'], 'Make est irrégulier : make → made.'],
    ['Last night, he … a strange noise.', 'heard', ['hear', 'heared'], 'Hear est irrégulier : hear → heard.'],
    ['In 2020, they … to Spain.', 'moved', ['move', 'moveed'], 'Verbe en -e : on ajoute seulement -d (move → moved).'],
    ['Yesterday, the dog … the ball.', 'caught', ['catch', 'catched'], 'Catch est irrégulier : catch → caught.'],
    ['Last week, I … a good book.', 'read', ['readed', 'reads'], 'Read est irrégulier : il s\'écrit pareil, mais se prononce « red » au prétérit.'],
    ['This morning, she … the bus.', 'missed', ['miss', 'misst'], 'Verbe régulier : miss → missed.'],
    ['Last Sunday, we … chicken for lunch.', 'ate', ['eat', 'eated'], 'Eat est irrégulier : eat → ate.'],
    ['Yesterday, it … all day.', 'rained', ['rain', 'rainned'], 'Verbe régulier : rain → rained.'],
    ['Last year, my brother … a bike.', 'bought', ['buy', 'buyed'], 'Buy est irrégulier : buy → bought.'],
    ['Yesterday, the children … in the park.', 'played', ['play', 'plaied'], 'Voyelle + y : on ajoute -ed (play → played).'],
    ['Last night, I … a funny dream.', 'had', ['have', 'haved'], 'Have est irrégulier : have → had.'],
    ['Yesterday, Tom … his leg.', 'broke', ['break', 'breaked'], 'Break est irrégulier : break → broke.'],
    ['Last month, they … a letter to Santa.', 'wrote', ['write', 'writed'], 'Write est irrégulier : write → wrote.'],
    ['On Monday, the teacher … very early.', 'came', ['come', 'comed'], 'Come est irrégulier : come → came.']
  ];
  var CONT6 = [
    ['Look! The baby … now.', 'is sleeping', ['sleeps', 'sleep'], '« Look! » : l\'action se passe en ce moment, on utilise be + -ing.'],
    ['I … the answer.', 'know', ['am knowing', 'knowing'], 'Know (savoir) ne se met jamais en -ing : I know.'],
    ['Listen! Someone … the piano.', 'is playing', ['plays', 'play'], '« Listen! » : en ce moment, be + -ing.'],
    ['This bag … to me.', 'belongs', ['is belonging', 'belonging'], 'Belong (appartenir) ne se met pas en -ing : it belongs.'],
    ['Be quiet! I … my homework.', 'am doing', ['do', 'doing'], 'En ce moment : I am doing.'],
    ['Cats … milk.', 'like', ['are liking', 'liking'], 'Like exprime un goût : il se met au présent simple, pas en -ing.'],
    ['Shh! We … a film.', 'are watching', ['watch', 'watching'], '« Shh! » : en ce moment, be + -ing.'],
    ['We … a dog and two cats.', 'have', ['are having', 'having'], 'Have (posséder) ne se met pas en -ing : we have a dog.'],
    ['Look at the sky! It … now.', 'is snowing', ['snows', 'snow'], 'On décrit ce qu\'on voit en ce moment : be + -ing.'],
    ['I … what you mean.', 'understand', ['am understanding', 'understanding'], 'Understand ne se met pas en -ing : I understand.'],
    ['What are you doing? — I … a book.', 'am reading', ['read', 'reads'], 'On répond à « What are you doing? » avec be + -ing.'],
    ['I never … meat.', 'eat', ['am eating', 'eating'], '« Never » : une habitude, présent simple.']
  ];
  var POSS6 = [
    ['This is … bike. (Tom)', 'Tom\'s', ['Tom', 'Toms'], 'Pour dire « le vélo de Tom » : Tom\'s bike, avec apostrophe + s.'],
    ['Where is … bag? (my sister)', 'my sister\'s', ['my sister', 'my sisters'], 'Le sac de ma sœur : my sister\'s bag.'],
    ['Paul and Emma love … dog.', 'their', ['there', 'they'], 'À eux : their (à ne pas confondre avec there, « là »).'],
    ['We live here. This is … house.', 'our', ['us', 'we'], 'À nous : our.'],
    ['The cat is licking … paw.', 'its', ['it\'s', 'it'], 'À lui, pour un animal ou une chose : its, sans apostrophe (it\'s = it is).'],
    ['Lucy is brushing … hair.', 'her', ['hers', 'she'], 'Pour une fille : her.'],
    ['Ben can\'t find … shoes.', 'his', ['him', 'he'], 'Pour un garçon : his.'],
    ['Is this … pencil? — Yes, it\'s mine.', 'your', ['you', 'you\'re'], 'À toi : your (you\'re = you are).'],
    ['These are … toys. (the children)', 'the children\'s', ['the childrens', 'the children'], 'Children est déjà un pluriel : on ajoute \'s → the children\'s toys.'],
    ['That is … car. (my parents)', 'my parents\'', ['my parents\'s', 'my parents'], 'Pluriel en -s : on ajoute seulement l\'apostrophe → my parents\' car.'],
    ['I love … grandmother. She is very kind.', 'my', ['me', 'mine'], 'Devant un nom : my (mine s\'emploie seul : it\'s mine).']
  ];
  var PLUR6 = [
    ['one child, two …', 'children', ['childs', 'childrens'], 'Pluriel irrégulier : child → children.'],
    ['one mouse, three …', 'mice', ['mouses', 'mices'], 'Pluriel irrégulier : mouse → mice.'],
    ['one tooth, two …', 'teeth', ['tooths', 'teeths'], 'Pluriel irrégulier : tooth → teeth.'],
    ['one foot, two …', 'feet', ['foots', 'feets'], 'Pluriel irrégulier : foot → feet.'],
    ['one man, four …', 'men', ['mans', 'mens'], 'Pluriel irrégulier : man → men.'],
    ['one woman, two …', 'women', ['womans', 'womens'], 'Pluriel irrégulier : woman → women.'],
    ['one box, three …', 'boxes', ['boxs', 'box'], 'Après -x, -s, -sh, -ch, on ajoute -es : boxes.'],
    ['one baby, two …', 'babies', ['babys', 'babyes'], 'Consonne + y : le y devient -ies.'],
    ['one sheep, ten …', 'sheep', ['sheeps', 'sheepes'], 'Sheep ne change pas au pluriel.'],
    ['one fish, five …', 'fish', ['fishs', 'fishies'], 'On dit le plus souvent « fish » au pluriel aussi.'],
    ['one knife, two …', 'knives', ['knifes', 'knifs'], 'Beaucoup de noms en -f ou -fe font -ves : knife → knives.'],
    ['one leaf, many …', 'leaves', ['leafs', 'leafes'], 'Leaf → leaves.'],
    ['one bus, two …', 'buses', ['buss', 'bus'], 'Après -s, on ajoute -es : buses.']
  ];
  var SUP6 = [
    ['The cheetah is … animal in the world.', 'the fastest', ['the most fast', 'the faster'], 'Adjectif court : the + adjectif + -est.'],
    ['The blue whale is … animal on Earth.', 'the biggest', ['the bigest', 'the most big'], 'Big → the biggest : on double le g (consonne-voyelle-consonne).'],
    ['Mount Everest is … mountain in the world.', 'the highest', ['the most high', 'the higher'], 'Adjectif court : the highest.'],
    ['This is … film I have ever seen!', 'the best', ['the goodest', 'the most good'], 'Good est irrégulier : good → better → the best.'],
    ['Today is … day of the year.', 'the worst', ['the baddest', 'the most bad'], 'Bad est irrégulier : bad → worse → the worst.'],
    ['This is … dress in the shop.', 'the most beautiful', ['the beautifulest', 'the more beautiful'], 'Adjectif long : the most + adjectif.'],
    ['My grandfather is … person in my family.', 'the oldest', ['the most old', 'the older'], 'Adjectif court : the oldest.'],
    ['This exercise is … of all.', 'the easiest', ['the easyest', 'the most easy'], 'Consonne + y : le y devient i → the easiest.'],
    ['It\'s … game in the shop.', 'the most expensive', ['the expensivest', 'the more expensive'], 'Adjectif long : the most expensive.'],
    ['Antarctica is … place on Earth.', 'the coldest', ['the most cold', 'the colder'], 'Adjectif court : the coldest.'],
    ['Lucy is … girl in the class.', 'the tallest', ['the most tall', 'the taller'], 'Adjectif court : the tallest.'],
    ['Maths is … subject for me.', 'the most interesting', ['the interestingest', 'the more interesting'], 'Adjectif long : the most interesting.']
  ];
  var DO6 = [
    ['… you like pizza? — Yes, I do.', 'Do', ['Does', 'Are'], 'Avec you : Do you…?'],
    ['… she play the guitar? — No, she doesn\'t.', 'Does', ['Do', 'Is'], 'Avec he, she, it : Does…? Et le verbe reste sans s : does she play.'],
    ['… they live in Paris? — Yes, they do.', 'Do', ['Does', 'Are'], 'Avec they : Do they…?'],
    ['… your dog bite? — No, it doesn\'t.', 'Does', ['Do', 'Is'], 'Your dog = it : Does…?'],
    ['… you happy? — Yes, I am.', 'Are', ['Do', 'Does'], 'Avec un adjectif (happy), on utilise be : Are you happy?'],
    ['… he your brother? — Yes, he is.', 'Is', ['Does', 'Do'], 'Avec be : Is he…?'],
    ['… you go to the cinema yesterday? — Yes, I did.', 'Did', ['Do', 'Does'], 'Au passé (yesterday) : Did…? pour toutes les personnes.'],
    ['… Tom speak French? — Yes, he does.', 'Does', ['Do', 'Is'], 'Tom = he : Does Tom speak…?'],
    ['… we have maths today? — Yes, we do.', 'Do', ['Does', 'Are'], 'Avec we : Do we…?'],
    ['… it rain a lot in Scotland? — Yes, it does.', 'Does', ['Do', 'Is'], 'Avec it : Does it…?']
  ];
  A.push(
    { id: 'present-simple-6e', niv: '6E', emoji: '🔁', titre: 'He plays, she doesn\'t', desc: 'Le présent simple', lang: 'en', gen: trou(PS6, 'Complète avec la bonne forme du verbe.') },
    { id: 'past-simple-6e', niv: '6E', emoji: '⏮️', titre: 'Yesterday, I went…', desc: 'Le prétérit, réguliers et irréguliers', lang: 'en', gen: trou(PAST6, 'Complète au prétérit.') },
    { id: 'now-or-always-6e', niv: '6E', emoji: '⏱️', titre: 'Every day or right now?', desc: 'Présent simple ou be + -ing', lang: 'en', gen: trou(CONT6, 'Quelle forme convient ?') },
    { id: 'possessive-6e', niv: '6E', emoji: '🎒', titre: 'Tom\'s bike, their dog', desc: 'Le génitif \'s et les possessifs', lang: 'en', gen: trou(POSS6, 'Complète la phrase.') },
    { id: 'plurals-6e', niv: '6E', emoji: '🐭', titre: 'Children, mice, teeth', desc: 'Les pluriels irréguliers', lang: 'en', gen: trou(PLUR6, 'Quel est le pluriel ?') },
    { id: 'superlatives-6e', niv: '6E', emoji: '🏆', titre: 'The tallest, the best', desc: 'Le superlatif', lang: 'en', gen: trou(SUP6, 'Complète avec le superlatif.', 1) },
    { id: 'do-does-6e', niv: '6E', emoji: '❓', titre: 'Do you…? Does she…?', desc: 'Poser une question', lang: 'en', gen: trou(DO6, 'Quel mot commence la question ?') }
  );
  /* ---------- 11/12/2026 (Matthieu : « étoffer les jeux CP et CM1 ») ----------
     Programme de langues vivantes (BO n° 12 du 19 mars 2026, en vigueur au CP et au CM1 à la rentrée 2026).
     CP (annexe 1) : lettres de l'alphabet ; nourriture et boîte-déjeuner, « I like apples. », « I don't like bananas. » ; « I'm 6 years old. »,
          carte et chanson d'anniversaire, « Welcome! », « Come in! », « Repeat, please. », « See you soon! », « Well done! ».
     CM1 (annexe 2) : ustensiles de cuisine et étapes d'une recette ; traits de caractère simples ; présent simple à la 3e personne du singulier ;
          adjectifs démonstratifs. */
  var frD = function (x) { return [[x, 'fr']]; };
  /* lettres qu'on confond à l'oral en anglais */
  var ABC_G = [['A', 'E', 'I', 'R'], ['G', 'J', 'Y', 'I'], ['B', 'P', 'D', 'V'], ['C', 'S', 'Z', 'K'], ['M', 'N', 'H', 'W'], ['O', 'U', 'Q', 'W'], ['F', 'S', 'X', 'L'], ['T', 'D', 'E', 'G'], ['Y', 'W', 'I', 'U'], ['K', 'Q', 'C', 'J']];
  var ABC_DIT = { A: 'eï', B: 'bi', C: 'si', D: 'di', E: 'i', F: 'èf', G: 'dji', H: 'eïtch', I: 'aï', J: 'djeï', K: 'keï', L: 'èl', M: 'èm', N: 'èn', O: 'o-ou', P: 'pi', Q: 'kiou', R: 'ar', S: 'èss', T: 'ti', U: 'iou', V: 'vi', W: 'dabeul-iou', X: 'èks', Y: 'ouaï', Z: 'zèd' };
  /* boîte-déjeuner : [emoji, un, plusieurs ou indénombrable, français] */
  var LUNCH = [['🍎', 'an apple', 'apples', 'une pomme'], ['🍌', 'a banana', 'bananas', 'une banane'], ['🥪', 'a sandwich', 'sandwiches', 'un sandwich'], ['🥕', 'a carrot', 'carrots', 'une carotte'], ['🍪', 'a biscuit', 'biscuits', 'un biscuit'],
    ['🍐', 'a pear', 'pears', 'une poire'], ['🍊', 'an orange', 'oranges', 'une orange'], ['🥚', 'an egg', 'eggs', 'un œuf'], ['🧀', 'some cheese', 'cheese', 'du fromage'], ['🍇', 'some grapes', 'grapes', 'du raisin'],
    ['🍞', 'some bread', 'bread', 'du pain'], ['🥛', 'some milk', 'milk', 'du lait'], ['🍰', 'a piece of cake', 'cake', 'une part de gâteau'], ['🍓', 'some strawberries', 'strawberries', 'des fraises'], ['🍅', 'a tomato', 'tomatoes', 'une tomate']];
  var AGE_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  /* petites phrases du CP : [anglais, français] */
  var PHRASES_CP = [['Happy birthday!', 'Joyeux anniversaire !'], ['How old are you?', 'Quel âge as-tu ?'], ['Welcome!', 'Bienvenue !'], ['Come in!', 'Entre !'], ['Repeat, please.', 'Répète, s\'il te plaît.'],
    ['See you soon!', 'À bientôt !'], ['Well done!', 'Bravo !'], ['Thank you!', 'Merci !'], ['Goodbye!', 'Au revoir !'], ['I\'m fine!', 'Je vais bien !'], ['Let\'s play together!', 'Jouons ensemble !'], ['Be ready to play!', 'Prépare-toi à jouer !']];
  var KITCHEN = [['🥄', 'a spoon', 'une cuillère'], ['🍴', 'a fork', 'une fourchette'], ['🔪', 'a knife', 'un couteau'], ['🥣', 'a bowl', 'un bol'], ['🍳', 'a frying pan', 'une poêle'], ['🫖', 'a teapot', 'une théière'],
    ['🍽️', 'a plate', 'une assiette'], ['☕', 'a cup', 'une tasse'], ['🧂', 'the salt', 'le sel'], ['🥛', 'a glass of milk', 'un verre de lait'], ['🧈', 'the butter', 'le beurre'], ['🫙', 'a jar', 'un bocal']];
  /* étapes d'une recette : [anglais, français] */
  var RECETTE = [['Break the eggs.', 'Casse les œufs.'], ['Mix the flour and the sugar.', 'Mélange la farine et le sucre.'], ['Pour the milk into the bowl.', 'Verse le lait dans le bol.'], ['Cut the apples.', 'Coupe les pommes.'],
    ['Add the butter.', 'Ajoute le beurre.'], ['Stir with a spoon.', 'Remue avec une cuillère.'], ['Bake the cake for thirty minutes.', 'Fais cuire le gâteau au four pendant trente minutes.'], ['Wash your hands.', 'Lave-toi les mains.'],
    ['First, put on your apron.', 'D\'abord, mets ton tablier.'], ['Then, put the cake in the oven.', 'Ensuite, mets le gâteau dans le four.'], ['Finally, eat your pancakes!', 'Enfin, mange tes crêpes !'], ['Wash the strawberries.', 'Lave les fraises.']];
  /* traits de caractère : [phrase en contexte, adjectif, français] */
  var CARACTERE = [['Tom always makes me laugh. He is…', 'funny', 'drôle'], ['My sister doesn\'t like to talk to new people. She is…', 'shy', 'timide'], ['Grandma always helps everybody. She is…', 'kind', 'gentille'],
    ['The firefighter isn\'t scared of fire. He is…', 'brave', 'courageux'], ['My cat sleeps all day. It is…', 'lazy', 'paresseux'], ['Lily knows all the answers. She is…', 'clever', 'intelligente'],
    ['Sam talks and talks all day. He is…', 'chatty', 'bavard'], ['Our neighbour is never happy in the morning. He is…', 'grumpy', 'grognon'], ['Jack always says "please" and "thank you". He is…', 'polite', 'poli'],
    ['My baby brother screams and bangs on the table. He is…', 'noisy', 'bruyant'], ['Emma shares her sweets with everybody. She is…', 'generous', 'généreuse'], ['The teacher never gets angry. She is…', 'calm', 'calme'],
    ['Max says hello to everybody at school. He is…', 'friendly', 'sympathique'], ['The puppy chews Dad\'s shoes. It is…', 'naughty', 'coquin']];
  var CAR_L = ['funny', 'shy', 'kind', 'brave', 'lazy', 'clever', 'chatty', 'grumpy', 'polite', 'noisy', 'generous', 'calm', 'friendly', 'naughty'];
  /* présent simple : [verbe, forme he/she, complément, français] */
  var PRESENT = [['play', 'plays', 'football', 'jouer au football'], ['like', 'likes', 'apples', 'aimer les pommes'], ['eat', 'eats', 'cereal for breakfast', 'manger des céréales au petit déjeuner'], ['read', 'reads', 'comics', 'lire des bandes dessinées'],
    ['drink', 'drinks', 'orange juice', 'boire du jus d\'orange'], ['live', 'lives', 'in London', 'habiter à Londres'], ['speak', 'speaks', 'English', 'parler anglais'], ['ride', 'rides', 'a bike', 'faire du vélo'], ['swim', 'swims', 'very fast', 'nager très vite'],
    ['go', 'goes', 'to school by bus', 'aller à l\'école en bus'], ['have', 'has', 'a red bike', 'avoir un vélo rouge'], ['watch', 'watches', 'cartoons', 'regarder des dessins animés'], ['love', 'loves', 'chocolate', 'adorer le chocolat'], ['sing', 'sings', 'in the bathroom', 'chanter dans la salle de bains']];
  var SUJETS_PS = [['I', 0], ['You', 0], ['He', 1], ['She', 1], ['My mum', 1], ['My dad', 1], ['Tom', 1], ['Lily', 1], ['My brother', 1], ['My friend', 1]];
  /* démonstratifs : [emoji, singulier, pluriel] */
  var DEMO = [['🐶', 'dog', 'dogs'], ['🐱', 'cat', 'cats'], ['📕', 'book', 'books'], ['🎈', 'balloon', 'balloons'], ['🍎', 'apple', 'apples'], ['🚗', 'car', 'cars'], ['🪁', 'kite', 'kites'], ['🧸', 'teddy bear', 'teddy bears'], ['🐦', 'bird', 'birds'], ['👟', 'shoe', 'shoes']];

  A.push(
    { id: 'alphabet-cp', niv: 'CP', emoji: '🔤', titre: 'The alphabet', desc: 'Les lettres en anglais', lang: 'en',
      gen: function (R) { var g = R.un(ABC_G), L = R.un(g);
        return { cle: 'abc' + L + g.join(''), vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne lettre.', dit: [['Écoute.', 'fr'], ['The letter ' + L + '.', 'en']], rep: L,
          choix: R.mel(g.slice()).map(function (x) { return { t: '<b style="font-size:40px">' + x + '</b>', v: x, dit: 'The letter ' + x }; }), cols: 2,
          expl: 'En anglais, la lettre ' + L + ' se dit à peu près « ' + ABC_DIT[L] + ' ».' }; } },
    { id: 'lunch-box-cp', niv: 'CP', emoji: '🍱', titre: 'In my lunch box', desc: 'Ce que j\'ai, ce que j\'aime', lang: 'en',
      gen: function (R) { var l = R.tirer(LUNCH, 4), m = l[0];
        if (R.ent(0, 1)) { var ph = 'In my lunch box, I have ' + m[1] + '.';
          return { cle: 'lb' + m[1], vis: '<span aria-hidden="true">🍱</span>', q: 'Écoute la phrase et touche la bonne image.', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: m[1], choix: R.mel(l).map(function (x) { return { t: grand(x[0]), v: x[1], dit: x[1] }; }), cols: 2,
            expl: 'Tu as entendu : « ' + esc(ph) + ' » ' + m[0] + ' = ' + esc(m[3]) + '.' }; }
        var aime = R.ent(0, 1), ph2 = aime ? 'I like ' + m[2] + '.' : 'I don\'t like ' + m[2] + '.', autre = l[1];
        var ch4 = [[m, 1], [m, 0], [autre, 1], [autre, 0]];
        return { cle: 'lk' + m[2] + aime + autre[2], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne image.', dit: [['Écoute.', 'fr'], [ph2, 'en']], rep: m[2] + aime,
          choix: R.mel(ch4).map(function (c) { return { t: grand(c[0][0]) + ' ' + grand(c[1] ? '👍' : '👎'), v: c[0][2] + c[1], dit: (c[1] ? 'I like ' : 'I don\'t like ') + c[0][2] + '.' }; }), cols: 2,
          expl: '« ' + esc(ph2) + ' » ' + (aime ? 'veut dire : j\'aime ça 👍.' : 'veut dire : je n\'aime pas ça 👎.') }; } },
    { id: 'birthday-cp', niv: 'CP', emoji: '🎂', titre: 'Happy birthday!', desc: 'Mon âge et les petites phrases', lang: 'en',
      gen: function (R) {
        if (R.ent(0, 1)) { var a = R.ent(4, 10), ph = R.un(['I\'m ' + AGE_EN[a] + ' years old.', 'Today is my birthday, I\'m ' + AGE_EN[a] + '!']);
          return { cle: 'bd' + ph, vis: '<span aria-hidden="true">🎂🔊</span>', q: 'Écoute : quel âge a l\'enfant ?', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: a, choix: R.mel([a].concat(R.tirer([4, 5, 6, 7, 8, 9, 10], 3, a))).map(function (x) { return { t: grand(String(x)), v: x, dit: AGE_EN[x] }; }), cols: 2,
            expl: 'Tu as entendu « ' + esc(ph) + ' » : ' + AGE_EN[a] + ' = ' + a + '.' }; }
        var p = R.un(PHRASES_CP), autres = R.tirer(PHRASES_CP, 3, p).map(function (x) { return x[1]; });
        return { cle: 'bp' + p[0], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute : que veut dire cette phrase ?', dit: [['Écoute.', 'fr'], [p[0], 'en']], rep: p[1], choix: R.mel([p[1]].concat(autres)).map(function (x) { return { t: esc(x), v: x, dit: frD(x) }; }), cols: 1,
          expl: '« ' + esc(p[0]) + ' » veut dire « ' + esc(p[1]) + ' »' }; } },
    { id: 'kitchen-cm1', niv: 'CM1', emoji: '🍳', titre: 'In the kitchen', desc: 'Ustensiles et étapes d\'une recette', lang: 'en',
      gen: function (R) {
        if (R.ent(0, 1)) { var l = R.tirer(KITCHEN, 4), m = l[0], mode = R.ent(0, 1);
          if (mode) return { cle: 'kw' + m[1], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne image.', dit: [['Écoute.', 'fr'], [m[1], 'en']], rep: m[1], choix: R.mel(l).map(function (x) { return { t: grand(x[0]), v: x[1], dit: x[1] }; }), cols: 2, expl: m[0] + ' se dit « ' + esc(m[1]) + ' » (' + esc(m[2]) + ').' };
          return { cle: 'kr' + m[1], vis: grand(m[0]), q: 'Comment dit-on ' + esc(m[2]) + ' en anglais ?', dit: [['Comment dit-on ' + m[2] + ' en anglais ?', 'fr']], rep: m[1], choix: R.mel(l).map(function (x) { return { t: esc(x[1]), v: x[1], dit: x[1] }; }), ecouteChoix: true, cols: 2, expl: esc(m[2]) + ' = « ' + esc(m[1]) + ' ».' }; }
        var r = R.un(RECETTE), autres = R.tirer(RECETTE, 3, r).map(function (x) { return x[1]; });
        return { cle: 'kc' + r[0], vis: '<div class="ph">' + esc(r[0]) + '</div>', q: 'Que veut dire cette étape de la recette ?', dit: r[0], rep: r[1], choix: R.mel([r[1]].concat(autres)).map(function (x) { return { t: esc(x), v: x, dit: frD(x) }; }), cols: 1,
          expl: '« ' + esc(r[0]) + ' » = « ' + esc(r[1]) + ' » Une recette donne des ordres : le verbe est au début de la phrase.' }; } },
    { id: 'character-cm1', niv: 'CM1', emoji: '🙂', titre: 'What is she like?', desc: 'Drôle, timide, courageux…', lang: 'en',
      gen: function (R) { var c = R.un(CARACTERE);
        if (R.ent(0, 2) > 0) return { cle: 'cc' + c[0], vis: '<div class="ph">' + esc(c[0]) + '</div>', q: 'Quel mot complète la phrase ?', dit: c[0], rep: c[1], choix: R.mel([c[1]].concat(R.tirer(CAR_L, 3, c[1]))).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 2,
          expl: '« ' + esc(c[1]) + ' » veut dire « ' + esc(c[2]) + ' ».' };
        var autres = R.tirer(CARACTERE.filter(function (y) { return y[1] !== c[1]; }), 3).map(function (y) { return y[2]; });
        return { cle: 'cw' + c[1], vis: '<div class="ph">' + esc(c[1]) + '</div>', q: 'Que veut dire « ' + esc(c[1]) + ' » ?', dit: c[1], rep: c[2], choix: R.mel([c[2]].concat(autres)).map(function (x) { return { t: esc(x), v: x, dit: frD(x) }; }), cols: 2,
          expl: '« ' + esc(c[1]) + ' » = « ' + esc(c[2]) + ' ».' }; } },
    { id: 'present-cm1', niv: 'CM1', emoji: '🔁', titre: 'He plays, she likes', desc: 'Le présent avec I, you, he, she', lang: 'en',
      gen: function (R) { var v = R.un(PRESENT), s = R.un(SUJETS_PS), rep = s[1] ? v[1] : v[0], ph = s[0] + ' … ' + v[2] + '.', bonne = s[0] + ' ' + rep + ' ' + v[2] + '.';
        return { cle: 'ps' + s[0] + v[0], vis: '<div class="ph">' + esc(ph) + '</div>', q: 'Quelle forme du verbe convient ?', rep: rep, choix: R.mel([v[0], v[1]]).map(function (x) { return { t: esc(x), v: x, dit: s[0] + ' ' + x + ' ' + v[2] + '.' }; }), cols: 2,
          expl: s[1] ? 'Avec he, she ou une seule personne (Tom, my mum…), le verbe prend un s' + (v[1] === 'has' ? ' : have devient « has ».' : v[1] === 'goes' ? ' : go devient « goes ».' : v[1] === 'watches' ? ' : watch devient « watches ».' : ' : « ' + esc(bonne) + ' »') : 'Avec ' + s[0] + ', le verbe ne change pas : « ' + esc(bonne) + ' »' }; } },
    { id: 'this-that-cm1', niv: 'CM1', emoji: '👉', titre: 'This, that, these, those', desc: 'Près de moi ou loin de moi ?', lang: 'en',
      gen: function (R) { var d = R.un(DEMO), pl = R.ent(0, 1), loin = R.ent(0, 1), rep = pl ? (loin ? 'Those' : 'These') : (loin ? 'That' : 'This'), n = pl ? 3 : 1;
        var objs = Array(n + 1).join(d[0]), vis = '<div style="font-size:clamp(30px,8vw,40px);white-space:nowrap">🧒' + (loin ? '<span style="display:inline-block;width:clamp(90px,30vw,170px);border-bottom:3px dashed #94a3b8;margin:0 6px;vertical-align:middle"></span>' : ' ') + objs + '</div>';
        var phr = (pl ? ' are my ' + d[2] : ' is my ' + d[1]) + '.';
        return { cle: 'tt' + d[1] + pl + loin, vis: vis, q: 'Complète : « … ' + esc(phr.slice(1)) + ' »', rep: rep, choix: ['This', 'That', 'These', 'Those'].map(function (x) { return { t: esc(x), v: x, dit: x + phr }; }), cols: 2,
          expl: (pl ? 'Plusieurs objets ' : 'Un seul objet ') + (loin ? 'loin de l\'enfant' : 'tout près de l\'enfant') + ' : « ' + rep + ' ». Près : this (un), these (plusieurs). Loin : that (un), those (plusieurs).' }; } }
  );
  /* 11/12/2026 : plus de phrases pour « Classroom English » et « Merry Christmas! » (CM1) */
  T.classe.push(['✏️', 'Write the date.', 'Écris la date.'], ['🤫', 'Be quiet, please.', 'Silence, s\'il vous plaît.'], ['👀', 'Look at the board.', 'Regarde le tableau.'], ['📄', 'Give out the sheets, please.', 'Distribue les feuilles, s\'il te plaît.'],
    ['👥', 'Work in groups.', 'Travaillez en groupes.'], ['❓', 'What does it mean?', 'Qu\'est-ce que ça veut dire ?'], ['🧽', 'Can I borrow your rubber, please?', 'Je peux emprunter ta gomme, s\'il te plaît ?'], ['⏰', 'Sorry, I\'m late.', 'Désolé, je suis en retard.'],
    ['🔊', 'Can you speak louder, please?', 'Tu peux parler plus fort, s\'il te plaît ?'], ['🪑', 'Sit down, please.', 'Assieds-toi, s\'il te plaît.'], ['✅', 'I\'ve finished.', 'J\'ai fini.']);
  T.noelPhrases.push(['🎶', 'We wish you a merry Christmas!', 'Nous vous souhaitons un joyeux Noël !'], ['🍪', 'I make Christmas biscuits.', 'Je fais des biscuits de Noël.'], ['📅', 'Christmas Day is on 25th December.', 'Le jour de Noël, c\'est le 25 décembre.'],
    ['⛄', 'The snowman has got a carrot nose.', 'Le bonhomme de neige a un nez en carotte.'], ['🎀', 'Wrap the presents.', 'Emballe les cadeaux.'], ['🕯️', 'The candles are on the table.', 'Les bougies sont sur la table.'],
    ['📮', 'I post my Christmas cards.', 'J\'envoie mes cartes de Noël.'], ['🧤', 'It\'s cold, put on your gloves!', 'Il fait froid, mets tes gants !']);
  /* ===================== 11/12/2026 : CE1, 2e et 3e trimestres (programme de langues vivantes, BO n° 12 du 19/03/2026, cycle 2 : CE1 à l'oral) ===================== */
  var MOODS_CE1 = [['😀', 'happy', 'content', 'contente'], ['😢', 'sad', 'triste', 'triste'], ['😠', 'angry', 'en colère', 'en colère'], ['😴', 'tired', 'fatigué', 'fatiguée'], ['😱', 'scared', 'effrayé', 'effrayée'], ['😋', 'hungry', 'affamé', 'affamée'], ['🤒', 'ill', 'malade', 'malade']];
  var SUJ_CE1 = [['I\'m', 'Je suis'], ['He\'s', 'Il est'], ['She\'s', 'Elle est']];
  var WEATHER_CE1 = [['☀️', 'It\'s sunny.', 'Il fait beau.', 'a'], ['🌧️', 'It\'s raining.', 'Il pleut.', 'b'], ['❄️', 'It\'s snowing.', 'Il neige.', 'c'], ['💨', 'It\'s windy.', 'Il y a du vent.', 'd'], ['☁️', 'It\'s cloudy.', 'C\'est nuageux.', 'e'], ['🥶', 'It\'s cold.', 'Il fait froid.', 'c'], ['🥵', 'It\'s hot.', 'Il fait chaud.', 'a'], ['⛈️', 'It\'s stormy.', 'Il y a de l\'orage.', 'b'], ['🌫️', 'It\'s foggy.', 'Il y a du brouillard.', 'e']];
  var ORD_CE1 = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth', 'twentieth', 'twenty-first', 'twenty-second', 'twenty-third', 'twenty-fourth', 'twenty-fifth', 'twenty-sixth', 'twenty-seventh', 'twenty-eighth', 'twenty-ninth', 'thirtieth', 'thirty-first'];
  var FAM_CE1 = [['👩', 'mum', 'maman', 'f'], ['👨', 'dad', 'papa', 'm'], ['👧', 'sister', 'sœur', 'f'], ['👦', 'brother', 'frère', 'm'], ['👵', 'grandma', 'mamie', 'f'], ['👴', 'grandpa', 'papi', 'm'], ['👶', 'baby brother', 'petit frère', 'm']];
  var NOMS_CE1 = { m: ['David', 'Tom', 'Jack', 'Leo', 'Harry', 'Ben'], f: ['Emma', 'Lily', 'Mia', 'Zoe', 'Grace', 'Amy'] };
  var ROUTINE_CE1 = [['⏰', 'I wake up.', 'Je me réveille.'], ['🥣', 'I have breakfast.', 'Je prends mon petit déjeuner.'], ['🪥', 'I brush my teeth.', 'Je me brosse les dents.'], ['👕', 'I get dressed.', 'Je m\'habille.'], ['🏫', 'I go to school.', 'Je vais à l\'école.'], ['🍽️', 'I have lunch.', 'Je déjeune.'], ['🛁', 'I have a bath.', 'Je prends un bain.'], ['🛌', 'I go to bed.', 'Je vais me coucher.'], ['📺', 'I watch TV.', 'Je regarde la télé.'], ['📖', 'I read a book.', 'Je lis un livre.']];
  var MOMENTS_CE1 = [['🌅', 'Good morning!', 'le matin'], ['☀️', 'Good afternoon!', 'l\'après-midi'], ['🌆', 'Good evening!', 'le soir'], ['🌙', 'Good night!', 'au coucher']];
  var HEURES_CE1 = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  var GOUTS_CE1 = [['🥕', 'carrots', 'les carottes'], ['🍦', 'ice cream', 'la glace'], ['🍫', 'chocolate', 'le chocolat'], ['🍕', 'pizza', 'la pizza'], ['🧀', 'cheese', 'le fromage'], ['🍌', 'bananas', 'les bananes'], ['🍎', 'apples', 'les pommes'], ['🥦', 'broccoli', 'le brocoli'], ['🐟', 'fish', 'le poisson'], ['🍓', 'strawberries', 'les fraises']];
  var AIME_CE1 = [['I like', '👍', 'J\'aime'], ['I love', '❤️', 'J\'adore'], ['I don\'t like', '👎', 'Je n\'aime pas']];
  var COTE_CE1 = [['🐱', 'cat'], ['🐶', 'dog'], ['🐰', 'rabbit'], ['🐦', 'bird'], ['🐭', 'mouse'], ['🐸', 'frog']];
  var REPERE_CE1 = [['🏠', 'house'], ['🌳', 'tree'], ['🚗', 'car'], ['📦', 'box']];
  var DIR_CE1 = [['⬅️', 'Turn left.', 'Tourne à gauche.'], ['➡️', 'Turn right.', 'Tourne à droite.'], ['⬆️', 'Go straight on.', 'Va tout droit.'], ['🛑', 'Stop!', 'Arrête-toi !']];
  var ECOLE_CE1 = [['canteen', 'la cantine'], ['playground', 'la cour'], ['classroom', 'la classe'], ['library', 'la bibliothèque']];
  var gr2 = function (s) { return '<span style="font-size:32px;line-height:1;white-space:nowrap">' + s + '</span>'; };
  A.push(
    { id: 'feelings-ce1', niv: 'CE1', emoji: '🙂', titre: 'How are you?', desc: 'I\'m happy, she\'s tired…', lang: 'en',
      gen: function (R) { var m = R.un(MOODS_CE1);
        if (R.ent(0, 1)) { var s = R.un(SUJ_CE1), ph = s[0] + ' ' + m[1] + '.', l = R.tirer(MOODS_CE1, 3, m);
          return { cle: 'fe' + ph, vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche le bon visage.', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: m[1], choix: R.mel([m].concat(l)).map(function (x) { return { t: grand(x[0]), v: x[1], dit: x[1] }; }), cols: 2,
            expl: 'Tu as entendu « ' + esc(ph) + ' » : ' + esc(s[1]) + ' ' + esc(s[0] === 'She\'s' ? m[3] : m[2]) + ' ' + m[0] + '.' }; }
        var a = R.un(MOODS_CE1), qq = 'Are you ' + a[1] + '?', oui = a === m;
        return { cle: 'fq' + m[1] + a[1], vis: grand(m[0]), q: 'Tu es l\'enfant de l\'image. Écoute la question et choisis la bonne réponse.', dit: [['Écoute la question.', 'fr'], [qq, 'en']], rep: oui ? 'Yes, I am.' : 'No, I\'m not.', choix: [{ t: 'Yes, I am.', v: 'Yes, I am.', dit: 'Yes, I am.' }, { t: 'No, I\'m not.', v: 'No, I\'m not.', dit: 'No, I\'m not.' }], ecouteChoix: true, cols: 2,
          expl: '« ' + esc(qq) + ' » veut dire : es-tu ' + esc(a[2]) + ' ? ' + (oui ? 'Oui : « Yes, I am. »' : 'Non, l\'enfant est ' + esc(m[2]) + ' : « No, I\'m not. »') }; } },
    { id: 'weather-ce1', niv: 'CE1', emoji: '🌦️', titre: 'What\'s the weather like?', desc: 'It\'s sunny, it\'s raining…', lang: 'en',
      gen: function (R) { var m = R.un(WEATHER_CE1), l = R.mel(WEATHER_CE1.filter(function (x) { return x[3] !== m[3]; })).slice(0, 3);
        var ou = R.un(['today', 'in London', 'in Paris']);
        if (R.ent(0, 1)) return { cle: 'we' + ou + m[1], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne image.', dit: [['Écoute.', 'fr'], ['What\'s the weather like ' + ou + '? ' + m[1], 'en']], rep: m[1], choix: R.mel([m].concat(l)).map(function (x) { return { t: grand(x[0]), v: x[1], dit: x[1] }; }), cols: 2, expl: m[0] + ' « ' + esc(m[1]) + ' » = ' + esc(m[2]) };
        return { cle: 'wr' + m[1], vis: grand(m[0]), q: 'Quel temps fait-il ? Écoute les phrases et choisis.', dit: [['Quel temps fait-il ?', 'fr']], rep: m[1], choix: R.mel([m].concat(l.slice(0, 2))).map(function (x) { return { t: esc(x[1]), v: x[1], dit: x[1] }; }), ecouteChoix: true, cols: 1, expl: m[0] + ' « ' + esc(m[1]) + ' » = ' + esc(m[2]) }; } },
    { id: 'date-ce1', niv: 'CE1', emoji: '📅', titre: 'What\'s the date today?', desc: 'Today is Monday, the third of December', lang: 'en',
      gen: function (R) { var j = R.ent(0, 6), d = R.ent(1, 31), mo = R.un(T.mois), J = T.jours, ph = 'Today is ' + J[j][1] + ', the ' + ORD_CE1[d - 1] + ' of ' + mo[1] + '.';
        var fd = function (jj, dd) { return J[jj][2] + ' ' + (dd === 1 ? '1er' : dd) + ' ' + mo[2]; }, d2 = d > 20 ? d - 10 : d + 10, j2 = (j + R.ent(1, 6)) % 7;
        var bon = fd(j, d), l = [fd(j, d2), fd(j2, d), fd(j2, d2)];
        return { cle: 'da' + j + '-' + d + mo[1], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute la date et choisis la bonne.', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: bon, choix: R.mel([bon].concat(l)).map(function (x) { return { t: esc(x), v: x, dit: [[x, 'fr']] }; }), cols: 1,
          expl: 'Tu as entendu « ' + esc(ph) + ' » : ' + esc(J[j][1]) + ' = ' + esc(J[j][2]) + ', the ' + ORD_CE1[d - 1] + ' = le ' + (d === 1 ? 'premier' : d) + ', ' + esc(mo[1]) + ' = ' + esc(mo[2]) + '.' }; } },
    { id: 'family-ce1', niv: 'CE1', emoji: '👪', titre: 'This is my brother', desc: 'His name\'s David, her name\'s Emma', lang: 'en',
      gen: function (R) { var m = R.un(FAM_CE1), n = R.un(NOMS_CE1[m[3]]), ph = 'This is my ' + m[1] + '. ' + (m[3] === 'f' ? 'Her' : 'His') + ' name\'s ' + n + '.';
        if (R.ent(0, 1)) { var l = R.tirer(FAM_CE1, 3, m);
          return { cle: 'fa' + ph, vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne personne.', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: m[1], choix: R.mel([m].concat(l)).map(function (x) { return { t: grand(x[0]), v: x[1], dit: 'my ' + x[1] }; }), cols: 2,
            expl: '« my ' + esc(m[1]) + ' » = ' + (m[3] === 'f' ? 'ma ' : 'mon ') + esc(m[2]) + '. ' + (m[3] === 'f' ? '« Her name » : on parle d\'une fille ou d\'une femme.' : '« His name » : on parle d\'un garçon ou d\'un homme.') }; }
        var autres = R.tirer(NOMS_CE1.m.concat(NOMS_CE1.f).filter(function (x) { return x !== n; }), 2);
        return { cle: 'fn' + ph, vis: grand(m[0]) + '<span aria-hidden="true"> 🔊</span>', q: 'Écoute. Comment s\'appelle cette personne ?', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: n, choix: R.mel([n].concat(autres)).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1,
          expl: '« ' + esc(ph) + ' » : ' + (m[3] === 'f' ? 'elle' : 'il') + ' s\'appelle ' + esc(n) + '.' }; } },
    { id: 'routine-ce1', niv: 'CE1', emoji: '⏰', titre: 'My day', desc: 'I wake up, I have breakfast…', lang: 'en',
      gen: function (R) { var t = R.ent(0, 2);
        if (t === 0) { var m = R.un(ROUTINE_CE1), l = R.tirer(ROUTINE_CE1, 3, m);
          return { cle: 'ro' + m[1], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne image.', dit: [['Écoute.', 'fr'], [m[1], 'en']], rep: m[1], choix: R.mel([m].concat(l)).map(function (x) { return { t: grand(x[0]), v: x[1], dit: x[1] }; }), cols: 2, expl: m[0] + ' « ' + esc(m[1]) + ' » = ' + esc(m[2]) }; }
        if (t === 1) { var h = R.ent(6, 9), a = R.un(ROUTINE_CE1.slice(0, 5)), ph = 'In the morning, ' + a[1].charAt(0).toLowerCase().replace('i', 'I') + a[1].slice(1, -1) + ' at ' + HEURES_CE1[h - 1] + ' o\'clock.', hs = [h, h + 1, h - 1, h + 2];
          return { cle: 'rh' + a[1] + h, vis: grand(a[0]) + '<span aria-hidden="true"> 🔊</span>', q: 'Écoute. À quelle heure ?', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: h, choix: R.mel(hs).map(function (x) { return { t: '<b style="font-size:26px">' + x + ' h</b>', v: x, dit: HEURES_CE1[x - 1] + ' o\'clock' }; }), cols: 2,
            expl: '« ' + HEURES_CE1[h - 1] + ' o\'clock » = ' + h + ' heures pile. ' + esc(a[2].replace('.', '')) + ' à ' + h + ' heures.' }; }
        var mm = R.un(MOMENTS_CE1);
        return { cle: 'rm' + mm[1], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute. Quel moment de la journée est-ce ?', dit: [['Écoute.', 'fr'], [mm[1], 'en']], rep: mm[1], choix: MOMENTS_CE1.map(function (x) { return { t: grand(x[0]) + '<div class="petit">' + esc(x[2]) + '</div>', v: x[1], dit: [[x[2], 'fr']] }; }), cols: 2,
          expl: '« ' + esc(mm[1]) + ' » se dit ' + esc(mm[2]) + '. Good morning (le matin), good afternoon (l\'après-midi), good evening (le soir), good night (pour aller se coucher).' }; } },
    { id: 'likes-ce1', niv: 'CE1', emoji: '😋', titre: 'I like, I love, I don\'t like', desc: 'J\'aime, j\'adore, je n\'aime pas', lang: 'en',
      gen: function (R) { var f = R.un(GOUTS_CE1), g = R.un(GOUTS_CE1.filter(function (x) { return x !== f; })), a = R.un(AIME_CE1), b = R.un(AIME_CE1.filter(function (x) { return x !== a; })), ph = a[0] + ' ' + f[1] + '.';
        var C = [[a, f], [b, f], [a, g], [b, g]];
        return { cle: 'li' + ph, vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne image.', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: a[0] + f[1], choix: R.mel(C).map(function (c) { return { t: gr2(c[0][1] + ' ' + c[1][0]), v: c[0][0] + c[1][1], dit: c[0][0] + ' ' + c[1][1] }; }), cols: 2,
          expl: '« ' + esc(ph) + ' » = ' + esc(a[2]) + ' ' + esc(f[2]) + ' ' + a[1] + ' ' + f[0] + '. I like = j\'aime, I love = j\'adore, I don\'t like = je n\'aime pas.' }; } },
    { id: 'left-right-ce1', niv: 'CE1', emoji: '↔️', titre: 'Left or right?', desc: 'Turn left, turn right, go straight on', lang: 'en',
      gen: function (R) { var t = R.ent(0, 2);
        if (t === 0) { var m = R.un(DIR_CE1), pl = R.un(ECOLE_CE1), ph = m[1] === 'Stop!' ? 'Stop! You are at the ' + pl[0] + '.' : m[1].slice(0, -1) + ' and you arrive at the ' + pl[0] + '.';
          return { cle: 'lr' + ph, vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne flèche.', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: m[1], choix: DIR_CE1.map(function (x) { return { t: grand(x[0]), v: x[1], dit: x[1] }; }), cols: 2,
            expl: '« ' + esc(m[1]) + ' » = ' + esc(m[2]) + ' ' + m[0] + ' (the ' + esc(pl[0]) + ' = ' + esc(pl[1]) + ').' }; }
        var an = R.un(COTE_CE1), re = R.un(REPERE_CE1), g = R.ent(0, 1), ph2 = 'The ' + an[1] + ' is on the ' + (g ? 'left' : 'right') + '.';
        return { cle: 'lc' + ph2 + re[1], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne image.', dit: [['Écoute.', 'fr'], [ph2, 'en']], rep: g ? 'L' : 'R', choix: [{ t: gr2(an[0] + ' ' + re[0]), v: 'L', dit: 'on the left' }, { t: gr2(re[0] + ' ' + an[0]), v: 'R', dit: 'on the right' }], cols: 2,
          expl: '« on the ' + (g ? 'left' : 'right') + ' » = ' + (g ? 'à gauche' : 'à droite') + '. Left = gauche, right = droite.' }; } }
  );
  /* 22/12 : programme du CP (BO n° 12 du 19/03/2026) : dire où est quelque chose (in, on, under). À l'oral, sans lecture. */
  A.push(
    { id: 'where-is-cp', niv: 'CP', emoji: '📦', titre: 'Where is it?', desc: 'Dans, sur ou sous ?', lang: 'en',
      gen: function (R) { var o = R.un(CHOSES.slice(0, 5)), sup = R.un([['box', 'la boîte', ['in', 'on', 'next to']], ['table', 'la table', ['on', 'under', 'next to']]]), p = R.un(sup[2]), ph = 'The ' + o[1] + ' is ' + p + ' the ' + sup[0] + '.';
        var fr = PREPS.filter(function (x) { return x[0] === p; })[0][1];
        return { cle: 'wc' + o[1] + p + sup[0], vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute et touche la bonne image.', dit: [['Écoute.', 'fr'], [ph, 'en']], rep: p, choix: R.mel(sup[2]).map(function (k) { return { t: scene(o[0], k, sup[0]).replace('width="300"', 'width="170"').replace('</svg>', '<desc>' + k + '</desc></svg>'), v: k, dit: k }; }), cols: 1, expl: 'Tu as entendu : « ' + esc(ph) + ' » ' + p + ' = ' + fr + '.' }; } }
  );
  window.MATIERE = { id: 'anglais', niveaux: ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6E'], ateliers: A };
})();
