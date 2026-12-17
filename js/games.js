/* Rubriques et liste des jeux du site.
   Pour ajouter un jeu : un fichier dans /jeux et une entrée dans MESJEUX_GAMES.
   Une rubrique peut avoir des sous-catégories (champ subs) ; un jeu choisit la sienne avec le champ sub.
   Les codes ne sont jamais écrits en clair : on garde leur empreinte (SHA-256).
   Pour changer un code, demande à Claude de recalculer l'empreinte. */
window.MESJEUX_SECTIONS = [
  { id: "premiere", title: "Première", classes: ["1STMG1"] },
  { id: "terminale", title: "Terminale", classes: ["TSTMG1"], subs: [{ id: "msdgn", title: "MSDGN" }, { id: "rhc", title: "RHC" }] },
  { id: "bts", title: "BTS", classes: ["BTS MCO JV1"] },
  { id: "perso", title: "Perso", digits: 4, codeHash: "b78d125addc643d00a0fc62475ec89306f435505efd996a34bdfbd725b7fa637" }
];

window.MESJEUX_GAMES = [
  {
    id: "greffier",
    section: "premiere",
    title: "Le Greffier",
    file: "jeux/greffier.html",
    codeHash: "67277866c0d06705a34badb4b09bbda7f2dd8f779c40ed3edb2f115dbb60bc29",
    blurb: "Tu travailles au greffe du tribunal : trie les éléments d'un litige, reçois un usager au guichet, puis tranche des vrai ou faux. Une note sur 10 qui évolue à chaque réponse, rapidité comprise.",
    scoreLabel: "Note",
    unit: " / 10",
    bg: "#1b2a8a", fg: "#ffe45c",
    fmt: function (s) { return (s / 10).toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }); },   /* le score est stocké en dixièmes de point */
    detail: function (r) {
      var d = r.details || {};
      return d.tri == null ? "" : "tri " + d.tri + "/7 · guichet " + d.guichet + "/3 + " + d.q + "/5 · vrai ou faux " + d.vf + "/8";
    }
  },
  {
    id: "franchise",
    section: "bts",
    title: "Le Franchisé",
    file: "jeux/franchise.html",
    codeHash: "91f142bd09b5fede03a12146c666b452d28d2686e57d703cd76f7fa1a25219dc",
    blurb: "Tu ouvres un restaurant sous franchise et tu le gères cinq ans. Chaque décision de droit fait bouger ta trésorerie.",
    scoreLabel: "Note",
    max: 100,
    bg: "#14213d", fg: "#ffffff",
    detail: function (r) {
      var d = r.details || {};
      if (d.good == null) return "";
      return d.good + "/" + d.total + " bonnes réponses · " + d.cash + " k€" + (d.cls ? " · " + d.cls : "");
    }
  },
  {
    id: "drh-festival",
    codeHash: "2821f874c084f2c7ac2429fa2303f377242ab09b99e84b1bbb3e4ee375d3818b",
    section: "terminale",
    sub: "rhc",
    title: "Le DRH du Festival",
    file: "jeux/drh-festival.html",
    blurb: "Tu deviens DRH d'un festival de musique et tu dois le faire tourner pendant trois éditions : recrutements, contrats, entretiens. Trésorerie, ambiance et conformité : si l'une tombe à zéro, c'est la fin du concert.",
    scoreLabel: "Score",
    unit: " pts",
    bg: "#1a0b3b", fg: "#ffd23f",
    detail: function (r) {
      var d = r.details || {};
      return (d.ending || "") + (d.cls ? " · " + d.cls : "");
    }
  },
  {
    id: "drh-pour-un-jour",
    section: "terminale",
    sub: "rhc",
    title: "DRH pour un jour",
    file: "jeux/drh-pour-un-jour.html",
    blurb: "Tu diriges les ressources humaines d'un magasin de bricolage pendant 12 mois. Santé, motivation, marque employeur, ventes, budget : chaque décision compte, et des défis (indicateurs sociaux, facteurs de motivation, notions du cours) font évoluer ton indice global.",
    scoreLabel: "Score",
    unit: " pts",
    bg: "#14355e", fg: "#ffe45c",
    detail: function (r) {
      var d = r.details || {};
      return d.bonnes == null ? "" : d.bonnes + "/" + d.repondues + " bonnes réponses" + (d.cls ? " · " + d.cls : "");
    }
  },
  {
    id: "logifun-cadenas-2",
    section: "terminale",
    sub: "rhc",
    title: "Escape game LogiFun",
    file: "jeux/escape-logifun.html",
    blurb: "L'escape game se joue sur la fiche papier. Une fois les 5 chiffres trouvés, ouvre ton cadenas ici pour entrer au classement.",
    scoreLabel: "Point",
    unit: " pt",
    bg: "#1d2230", fg: "#ffc629",
    detail: function (r) {
      var d = r.details || {};
      return d.essais == null ? "" : d.essais + (d.essais > 1 ? " essais" : " essai") + (d.cls ? " · " + d.cls : "");
    }
  },
  {
    id: "calculateur-bazar",
    section: "terminale",
    sub: "rhc",
    title: "Le calculateur fou",
    file: "jeux/calculateur-bazar.html",
    blurb: "Consultant RH chez Burger Bazar, tu enchaînes 10 restaurants : calcule un indicateur social en 60 secondes, pose le diagnostic (sécurité ou climat social) et recommande la bonne action. Les données changent à chaque partie.",
    scoreLabel: "Score",
    unit: " pts",
    bg: "#1d2230", fg: "#ffc629",
    detail: function (r) {
      var d = r.details || {};
      return d.calc == null ? "" : d.calc + "/10 calculs · série " + d.serie + (d.cls ? " · " + d.cls : "");
    }
  },
  {
    id: "tri-facteur",
    section: "terminale",
    sub: "rhc",
    title: "Le tri du facteur",
    file: "jeux/tri-facteur.html",
    blurb: "Chargé de la santé au travail à La Poste : trie 12 situations (accident ou maladie professionnelle ? quel risque ? qui agit ou qui paie ?), suis un dossier d'accident étape par étape, puis trouve ce que l'employeur aurait dû faire. Les situations changent à chaque partie.",
    scoreLabel: "Score",
    unit: " pts",
    bg: "#14233a", fg: "#ffc629",
    detail: function (r) {
      var d = r.details || {};
      return d.ok == null ? "" : d.ok + "/12 cartes · dossier " + (d.dossier == null ? "-" : d.dossier) + "/5 · série " + d.serie + (d.cls ? " · " + d.cls : "");
    }
  },
  {
    id: "saint-gratien",
    section: "perso",
    title: "Direction ???",
    file: "jeux/direction.html",
    alias: "direction",   /* identifiant d'URL neutre : l'hôte et le lieu restent secrets */
    blurb: "Le 31 au soir, tu pars de Cormeilles avec 20 € pour rejoindre la soirée. Rapporte de quoi boire, de quoi manger et une surprise avant minuit.",
    rank: "endings",          /* classement par nombre de fins différentes découvertes */
    scoreLabel: "Fins",
    unit: " fins",
    bg: "#0d1530", fg: "#ffc629",
    detail: function (r) {
      var d = r.details || {};
      return String(d.title || "").replace(/Yann/g, "l'hôte").replace(/Saint-Gratien|Enghien/g, "???");
    }
  }
];
