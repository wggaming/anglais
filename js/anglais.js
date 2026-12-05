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
    noelPhrases: [['🎄', 'Merry Christmas!', 'Joyeux Noël !'], ['🎉', 'Happy New Year!', 'Bonne année !'], ['🎁', 'Here is your present.', 'Voici ton cadeau.'], ['🙏', 'Thank you for the present!', 'Merci pour le cadeau !'], ['❄️', 'It\'s snowing!', 'Il neige !'], ['🎅', 'Father Christmas is coming tonight.', 'Le Père Noël passe ce soir.'], ['🍽️', 'Christmas dinner is ready.', 'Le repas de Noël est prêt.'], ['🎄', 'We decorate the tree.', 'Nous décorons le sapin.'], ['🧦', 'I hang up my stocking.', 'J\'accroche ma chaussette.'], ['💌', 'I write a letter to Father Christmas.', 'J\'écris une lettre au Père Noël.']],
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

  /* phrase à trous : [phrase avec …, bonne, [leurres], explication en français] ; la phrase complète est lue en anglais */
  function trou(L, q, cols) {
    return function (R) { var x = R.un(L); return { cle: q + x[0], vis: '<span class="ph">' + esc(x[0]) + '</span>', q: q, rep: x[1], choix: R.mel([x[1]].concat(x[2])).map(function (c) { return { t: esc(c), v: c, dit: c }; }), ecouteChoix: true, cols: cols || 2, expl: '<b>' + esc(x[0].replace('…', x[1])) + '</b> ' + esc(x[3]) }; };
  }
  var BE = [['I … happy.', 'am', ['is', 'are'], 'Avec I : am.'], ['She … my sister.', 'is', ['am', 'are'], 'Avec he, she, it : is.'], ['We … friends.', 'are', ['is', 'am'], 'Avec we, you, they : are.'], ['The cat … black.', 'is', ['are', 'am'], 'The cat = it : is.'], ['They … at school.', 'are', ['is', 'am'], 'They : are.'], ['You … tall.', 'are', ['is', 'am'], 'You : are.'], ['It … cold today.', 'is', ['are', 'am'], 'It : is.'], ['My parents … at home.', 'are', ['is', 'am'], 'My parents = they : are.'], ['He … ten.', 'is', ['are', 'am'], 'He : is.'], ['I … not hungry.', 'am', ['is', 'are'], 'I : am.']];
  var HAVE = [['I … got a dog.', 'have', ['has'], 'Avec I, you, we, they : have got.'], ['She … got blue eyes.', 'has', ['have'], 'Avec he, she, it : has got.'], ['We … got a big house.', 'have', ['has'], 'We : have got.'], ['Tom … got a bike.', 'has', ['have'], 'Tom = he : has got.'], ['They … got two cats.', 'have', ['has'], 'They : have got.'], ['My dog … got long ears.', 'has', ['have'], 'My dog = it : has got.'], ['You … got a nice T-shirt.', 'have', ['has'], 'You : have got.'], ['He … got a sister.', 'has', ['have'], 'He : has got.']];
  var QUEST = [['… is your name?', 'What', ['Where', 'Who'], 'What = quoi, quel.'], ['… do you live?', 'Where', ['What', 'When'], 'Where = où.'], ['… is your birthday?', 'When', ['Where', 'Who'], 'When = quand.'], ['… old are you?', 'How', ['What', 'Who'], 'How old = quel âge.'], ['… is this boy?', 'Who', ['What', 'Where'], 'Who = qui.'], ['… are you?', 'How', ['Who', 'Where'], 'How are you? = comment vas-tu ?'], ['… colour is your bag?', 'What', ['Who', 'How'], 'What colour = quelle couleur.'], ['… is my pencil?', 'Where', ['When', 'Who'], 'Where = où.'], ['… many cats have you got?', 'How', ['What', 'Where'], 'How many = combien.'], ['… is your favourite singer?', 'Who', ['Where', 'When'], 'Who = qui.']];
  var HEURES = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  function heureEn(h, m) { var s = h % 12 || 12, n = (h % 12) + 1; return m === 0 ? HEURES[s] + ' o\'clock' : m === 15 ? 'quarter past ' + HEURES[s] : m === 30 ? 'half past ' + HEURES[s] : 'quarter to ' + HEURES[n]; }
  var ORD = [['1st', 'first'], ['2nd', 'second'], ['3rd', 'third'], ['4th', 'fourth'], ['5th', 'fifth'], ['6th', 'sixth'], ['7th', 'seventh'], ['8th', 'eighth'], ['9th', 'ninth'], ['10th', 'tenth'], ['12th', 'twelfth'], ['20th', 'twentieth'], ['21st', 'twenty-first'], ['31st', 'thirty-first']];
  var UK = [['🇬🇧', 'What is the capital of the United Kingdom?', 'London', ['Paris', 'Dublin', 'Edinburgh'], 'Londres est la capitale du Royaume-Uni (et de l\'Angleterre).'], ['🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'What is the capital of Scotland?', 'Edinburgh', ['London', 'Cardiff', 'Belfast'], 'Édimbourg, capitale de l\'Écosse.'], ['🏴󠁧󠁢󠁷󠁬󠁳󠁿', 'What is the capital of Wales?', 'Cardiff', ['Edinburgh', 'London', 'Dublin'], 'Cardiff, capitale du pays de Galles.'], ['🇮🇪', 'What is the capital of Ireland?', 'Dublin', ['Belfast', 'London', 'Cardiff'], 'Dublin, capitale de l\'Irlande (pays indépendant).'], ['🇺🇸', 'What is the capital of the USA?', 'Washington', ['New York', 'London', 'Ottawa'], 'Washington (pas New York !).'], ['👑', 'Who lives in Buckingham Palace?', 'the King', ['the President', 'the Prime Minister', 'Harry Potter'], 'Le roi du Royaume-Uni, Charles III, a pour résidence officielle Buckingham Palace, à Londres.'], ['🕰️', 'What is Big Ben?', 'a big bell', ['a big bus', 'a big boat', 'a big bridge'], 'Big Ben est la grosse cloche de la tour de l\'horloge, à Londres.'], ['🚌', 'What colour are London buses?', 'red', ['blue', 'green', 'yellow'], 'Les bus à impériale (double-deckers) de Londres sont rouges.'], ['🍵', 'At 5 o\'clock, British people drink…', 'tea', ['coffee', 'milk', 'juice'], 'Le thé de 5 heures (afternoon tea).'], ['🚗', 'In the UK, people drive on the…', 'left', ['right', 'middle', 'top'], 'Au Royaume-Uni, on roule à gauche.']];

  /* ---------- nouveaux jeux CP et CM1 (langues vivantes : saluer, remercier, comprendre les consignes de la classe, exprimer ses goûts) ---------- */
  T.salut = [['👋', 'Hello!', 'bonjour, salut'], ['🚶', 'Goodbye!', 'au revoir'], ['🙏', 'Thank you!', 'merci'], ['🌙', 'Good night!', 'bonne nuit'], ['🌅', 'Good morning!', 'bonjour, le matin'], ['😔', 'Sorry!', 'pardon'], ['👍', 'Yes!', 'oui'], ['👎', 'No!', 'non'], ['🎂', 'Happy birthday!', 'joyeux anniversaire']];
  T.consignes = [['🧍', 'Stand up!', 'lève-toi'], ['🪑', 'Sit down!', 'assieds-toi'], ['👂', 'Listen!', 'écoute'], ['👀', 'Look!', 'regarde'], ['🤫', 'Be quiet!', 'silence'], ['📖', 'Open your book!', 'ouvre ton livre'], ['🖍️', 'Draw!', 'dessine'], ['🎤', 'Sing!', 'chante'], ['👏', 'Clap your hands!', 'tape dans tes mains'], ['🙋', 'Raise your hand!', 'lève la main'], ['🔁', 'Repeat!', 'répète']];
  T.classe = [['📖', 'Open your book.', 'Ouvre ton livre.'], ['📕', 'Close your book.', 'Ferme ton livre.'], ['🔁', 'Listen and repeat.', 'Écoute et répète.'], ['🙋', 'Raise your hand.', 'Lève la main.'], ['❓', 'I don\'t understand.', 'Je ne comprends pas.'], ['🔊', 'Can you repeat, please?', 'Peux-tu répéter, s\'il te plaît ?'], ['🗣️', 'How do you say this in English?', 'Comment dit-on cela en anglais ?'], ['🚻', 'Can I go to the toilet, please?', 'Puis-je aller aux toilettes, s\'il te plaît ?'], ['👥', 'Work in pairs.', 'Travaillez par deux.'], ['✏️', 'Take out your pencil.', 'Sors ton crayon.'], ['🧹', 'Tidy up, please.', 'Rangez, s\'il vous plaît.'], ['🚪', 'Close the door, please.', 'Ferme la porte, s\'il te plaît.']];
  var GOUTS = [['🍎', 'apples', 'les pommes'], ['🍌', 'bananas', 'les bananes'], ['🥕', 'carrots', 'les carottes'], ['🍕', 'pizza', 'la pizza'], ['🧀', 'cheese', 'le fromage'], ['🍫', 'chocolate', 'le chocolat'], ['🍓', 'strawberries', 'les fraises'], ['🥛', 'milk', 'le lait'], ['🍦', 'ice cream', 'la glace'], ['🥚', 'eggs', 'les œufs'], ['🐟', 'fish', 'le poisson'], ['🍞', 'bread', 'le pain']];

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
    { id: 'days', niv: 'CM1', emoji: '📅', titre: 'Les jours', desc: 'Monday, Tuesday…', lang: 'en', gen: traduire(['jours'], 'en') },
    { id: 'numbers-100', niv: 'CM1', emoji: '💯', titre: 'Numbers to 100', desc: 'J\'entends, j\'écris le nombre', lang: 'en',
      gen: function (R) { var n = R.ent(11, 100); return { cle: 'n' + n, vis: '<span aria-hidden="true">🔊</span>', q: 'Écoute le nombre en anglais et écris-le en chiffres.', dit: en(n), rep: n, saisie: 'nombre', expl: n + ' = ' + en(n) }; } },
    { id: 'months', niv: 'CM1', emoji: '🗓️', titre: 'Les mois', desc: 'January, February…', lang: 'en', gen: traduire(['mois'], 'en') },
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
    { id: 'to-be', niv: 'CM2', emoji: '🙂', titre: 'Am, is, are', desc: 'Le verbe to be', lang: 'en', gen: trou(BE, 'Complète avec le verbe « to be ».', 3) },
    { id: 'have-got', niv: 'CM2', emoji: '🎁', titre: 'Have got, has got', desc: 'Dire ce qu\'on a', lang: 'en', gen: trou(HAVE, 'Have ou has ?', 2) },
    { id: 'questions', niv: 'CM2', emoji: '❓', titre: 'Question words', desc: 'What, where, when, who, how', lang: 'en', gen: trou(QUEST, 'Quel mot commence la question ?', 3) },
    { id: 'time', niv: 'CM2', emoji: '🕒', titre: 'What time is it?', desc: 'O\'clock, half past, quarter to', lang: 'en',
      gen: function (R) { var h = R.ent(1, 12), m = R.un([0, 15, 30, 45]), b = 'It\'s ' + heureEn(h, m), aff = h + ':' + (m < 10 ? '0' : '') + m;
        var faux = [heureEn(h, (m + 30) % 60), heureEn(h % 12 + 1, m), heureEn(h, m === 15 ? 45 : 15)].map(function (x) { return 'It\'s ' + x; });
        return { cle: 'ti' + aff, vis: '<b style="font-size:40px">' + aff + '</b>', q: 'What time is it?', dit: 'What time is it?', rep: b, choix: R.qcm(b, faux, 4).map(function (x) { return { t: esc(x), v: x, dit: x }; }), ecouteChoix: true, cols: 1, expl: aff + ' = <b>' + esc(b) + '</b>' }; } },
    { id: 'ordinals', niv: 'CM2', emoji: '🥇', titre: 'First, second, third…', desc: 'Les nombres ordinaux et les dates', lang: 'en',
      gen: function (R) { var o = R.un(ORD), l = R.tirer(ORD, 3, o); return { cle: 'or' + o[0], vis: '<b style="font-size:40px">' + o[0] + '</b>', q: 'Comment dit-on en anglais ?', rep: o[1], choix: R.mel([o].concat(l)).map(function (x) { return { t: esc(x[1]), v: x[1], dit: x[1] }; }), ecouteChoix: true, cols: 2, expl: o[0] + ' = <b>' + o[1] + '</b>. Les deux dernières lettres de l\'abréviation sont celles du mot (fir<b>st</b>, seco<b>nd</b>, thi<b>rd</b>, four<b>th</b>).' }; } },
    { id: 'uk', niv: 'CM2', emoji: '🇬🇧', titre: 'Discover the UK', desc: 'Pays, capitales et traditions', lang: 'en',
      gen: function (R) { var x = R.un(UK); return { cle: 'uk' + x[1], vis: '<span style="font-size:48px">' + x[0] + '</span>', q: esc(x[1]), dit: x[1], rep: x[2], choix: R.mel([x[2]].concat(x[3])).map(function (c) { return { t: esc(c), v: c, dit: c }; }), ecouteChoix: true, cols: 2, expl: esc(x[4]) }; } }
  ];

  window.MATIERE = { id: 'anglais', niveaux: ['CP', 'CE1', 'CE2', 'CM1', 'CM2'], ateliers: A };
})();
