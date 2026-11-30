/* Assistant de demandes — contenu pour Mon Site Studio.
   Le moteur (assistant.js) ne change pas ; tout ce que dit l'assistant est écrit ici.
   Les prix viennent de assets/tarifs.js (FORMULES) : un changement de tarif là-bas
   change aussi ce que dit l'assistant. Il n'annonce rien qui ne soit pas sur le site. */
(function () {
  'use strict';

  /* L'assistant propose-t-il de vendre un assistant comme lui ? (prix : sur devis) */
  var VENDRE_ASSISTANT = true;

  /* ---- Prix lus dans tarifs.js (avec des valeurs de secours identiques) ---- */
  function formule(id) {
    var l = window.FORMULES || [];
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return null;
  }
  var LIVRE = formule('livre') || { prix: 400 };
  var SUIVI = formule('suivi') || { prix: 250, mois: 50 };
  var RENO = formule('renovation') || { prix: 150, ancien: 200 };

  var DEUX_FORMULES =
    'Deux formules, avec des prix affichés :\n\n'
    + '• Site livré : ' + LIVRE.prix + ' €, une seule fois. Le site est à vous, avec un espace simple pour changer vos photos et vos textes. Le nom de domaine reste à votre charge.\n\n'
    + '• Site suivi : ' + SUIVI.prix + ' €, puis ' + SUIVI.mois + ' € par mois. Hébergement, nom de domaine et modifications compris, sans engagement.';

  var ENGAGEMENTS = 'Dans tous les cas : maquette gratuite d’abord, 30 % à la commande, pas de frais cachés.';

  var RENOVATION = 'Une rénovation part de ' + RENO.prix + ' €'
    + (RENO.ancien ? ' (au lieu de ' + RENO.ancien + ' €)' : '')
    + '. Le prix exact dépend de ce qu’il faut refaire : nous vous le donnons après avoir vu votre site actuel.';

  function estimation(a) {
    if (a.besoin === 'site') {
      return DEUX_FORMULES + '\n\n' + ENGAGEMENTS;
    }
    if (a.besoin === 'renovation') {
      return RENOVATION + '\n\n' + ENGAGEMENTS;
    }
    if (a.besoin === '3d') {
      return 'Un site 3D, une application ou des animations avancées se chiffrent avec vous, sur devis : '
        + 'je préfère ne pas avancer un chiffre au hasard.\n\n' + ENGAGEMENTS;
    }
    if (a.besoin === 'assistant') {
      return 'Bonne idée : c’est exactement ce que je fais pour Mon Site Studio. '
        + 'Un agent peut répondre à vos clients sur votre site ou sur Instagram, donner VOS prix, '
        + 'préparer un devis, bloquer une date et relancer les clients qui n’ont pas répondu.\n\n'
        + 'Chaque agent est adapté à votre activité, donc le prix est sur devis.';
    }
    return 'Nous vous répondrons directement sur le prix.';
  }

  var FAQ = {
    agents: 'Un agent répond à vos clients à votre place : sur votre site, comme moi, ou dans vos messages Instagram. '
      + 'Il donne vos disponibilités et vos prix, prépare le devis, peut bloquer une date et relancer les clients. '
      + 'Vous recevez la demande déjà remplie et vous gardez toujours la main.\n\nC’est sur devis, adapté à votre activité.',
    prix: DEUX_FORMULES + '\n\nRénovation dès ' + RENO.prix + ' €, site 3D, application et agents sur devis.',
    payer: 'Non. Vous recevez la maquette gratuitement et vous décidez après l’avoir vue. '
      + 'Si vous continuez, 30 % sont demandés à la commande. Pas de frais cachés.',
    photos: 'On reprend vos photos : celles de votre Instagram suffisent. '
      + 'Vous n’avez ni logo ni textes ? Aucun problème, nous pouvons créer votre logo et rédiger vos textes.',
    temps: 'Vous n’avez rien à faire : envoyez-nous votre Instagram, on prépare tout, '
      + 'vous dites seulement ce qu’il faut changer.',
    modifs: 'Les modifications sont incluses jusqu’à ce que la version finale vous convienne.\n\n'
      + 'Ensuite, avec le Site livré, vous changez vous-même vos photos et vos textes (grosse modification sur demande : 20 €). '
      + 'Avec le Site suivi, on fait vos modifications sur simple message.',
    proprio: 'Avec le Site livré, le site est à vous et le nom de domaine est à votre nom.\n\n'
      + 'Avec le Site suivi, l’abonnement est sans engagement : prévenez-nous un mois avant. '
      + 'Si vous voulez garder votre site, il est à vous pour 150 €.'
  };

  var besoins = [
    { label: 'Créer mon site', value: 'site' },
    { label: 'Refaire mon site actuel', value: 'renovation' },
    { label: 'Un site 3D ou une application', value: '3d' }
  ];
  if (VENDRE_ASSISTANT) besoins.splice(1, 0, { label: 'Un agent qui répond à mes clients', value: 'assistant' });
  besoins.push({ label: 'J’ai juste une question', value: 'question', next: 'faq' });

  var steps = [
    {
      id: 'accueil', type: 'message',
      say: 'Bonjour 👋 Je suis l’assistant de Mon Site Studio. '
        + 'Je réponds à vos questions et je prépare votre demande en deux minutes. Ensuite, nous vous répondons personnellement.',
      next: 'besoin'
    },
    {
      id: 'besoin', key: 'besoin', type: 'choices',
      say: 'Qu’est-ce qui vous amène ?',
      choices: besoins,
      next: 'activite'
    },

    /* Questions : on répond avec les mêmes mots que le site, puis on propose de continuer. */
    {
      id: 'faq', key: 'sujet', type: 'choices',
      say: 'Bien sûr. Sur quoi ?',
      choices: [
        { label: 'Les prix', value: 'prix', next: 'faq_rep' },
        { label: 'Faut-il payer avant de voir ?', value: 'payer', next: 'faq_rep' },
        { label: 'Mes photos, logo et textes', value: 'photos', next: 'faq_rep' },
        { label: 'Je n’ai pas le temps', value: 'temps', next: 'faq_rep' },
        { label: 'Les modifications', value: 'modifs', next: 'faq_rep' },
        { label: 'Le site est-il à moi ?', value: 'proprio', next: 'faq_rep' },
        { label: 'Les agents, c’est quoi ?', value: 'agents', next: 'faq_rep' }
      ]
    },
    {
      id: 'faq_rep', key: 'suite_faq', type: 'choices',
      say: function (a) { return FAQ[a.sujet] || FAQ.prix; },
      choices: [
        { label: 'Parler de mon projet', value: 'projet', next: 'besoin_apres_faq', main: true },
        { label: 'Une autre question', value: 'autre', next: 'faq' },
        { label: 'C’est bon, merci', value: 'fin', next: 'au_revoir' }
      ]
    },
    {
      id: 'besoin_apres_faq', key: 'besoin', type: 'choices',
      say: 'Avec plaisir. C’est pour quoi ?',
      choices: besoins.filter(function (b) { return b.value !== 'question'; }),
      next: 'activite'
    },
    {
      id: 'au_revoir', type: 'message',
      say: 'Avec plaisir. Revenez quand vous voulez, ou écrivez-nous sur Instagram : @monsite.studio. Belle journée !',
      next: null
    },

    /* Qualification */
    {
      id: 'activite', key: 'activite', type: 'text',
      say: 'Quelle est votre activité, et dans quelle ville ?',
      placeholder: 'Ex. : négafa à Dijon',
      validate: function (v) { return v.length < 3 ? 'En quelques mots, ça suffit.' : null; },
      next: 'existant'
    },
    {
      id: 'existant', key: 'existant', type: 'choices',
      say: 'Avez-vous déjà quelque chose en ligne ?',
      choices: [
        { label: 'Un site', value: 'un site' },
        { label: 'Seulement Instagram ou Facebook', value: 'réseaux sociaux seulement' },
        { label: 'Rien du tout', value: 'rien' }
      ],
      next: 'echeance'
    },
    {
      id: 'echeance', key: 'echeance', type: 'choices',
      say: 'Et c’est pour quand ?',
      choices: [
        { label: 'Dès que possible', value: 'dès que possible' },
        { label: 'Dans le mois', value: 'dans le mois' },
        { label: 'Dans deux ou trois mois', value: 'dans 2-3 mois' },
        { label: 'Je me renseigne', value: 'se renseigne' }
      ],
      next: function (a) { return a.besoin === 'site' || a.besoin === 'renovation' ? 'prix' : 'prix_devis'; }
    },
    {
      id: 'prix_devis', key: 'reaction_prix', type: 'choices',
      say: function (a) { return estimation(a); },
      choices: [
        { label: 'Parfait, on continue', value: 'ok', main: true },
        { label: 'J’ai un budget serré', value: 'budget serré', next: 'budget' }
      ],
      next: 'prenom'
    },
    {
      id: 'prix', key: 'reaction_prix', type: 'choices',
      say: function (a) { return estimation(a); },
      choices: [
        { label: 'Ça me va, on continue', value: 'ok', main: true },
        { label: 'C’est au-dessus de mon budget', value: 'trop cher', next: 'budget' },
        { label: 'Je veux un prix précis', value: 'prix précis' }
      ],
      next: 'prenom'
    },
    {
      id: 'budget', type: 'message',
      say: 'Merci de nous le dire. Si c’est seulement le budget qui bloque et que notre travail vous plaît, '
        + 'on peut en discuter : nous voulons trouver une solution qui vous convienne.',
      next: 'prenom'
    },
    {
      id: 'prenom', key: 'prenom', type: 'text',
      say: 'Très bien. À quel nom ?',
      placeholder: 'Votre prénom',
      validate: function (v) { return v.length < 2 ? 'Votre prénom, simplement.' : null; },
      next: 'tel'
    },
    {
      id: 'tel', key: 'contact', type: 'tel',
      say: 'Et un numéro ou un compte Instagram pour vous répondre ?',
      placeholder: '06 12 34 56 78 ou @moncompte',
      note: 'Utilisé uniquement pour répondre à votre demande.',
      validate: function (v) {
        var tel = v.replace(/[\s.\-()]/g, '');
        if (/^@?[A-Za-z0-9._]{3,30}$/.test(v) && !/^\+?\d+$/.test(tel)) return null;
        if (/^(\+33|0)\d{9}$/.test(tel)) return null;
        if (/^\+\d{9,14}$/.test(tel)) return null;
        return 'Un numéro de téléphone, ou votre @ Instagram.';
      },
      next: null
    }
  ];

  var NOMS = { site: 'Créer un site', renovation: 'Refaire un site', '3d': 'Site 3D ou application', assistant: 'Agent / automatisation' };

  window.Assistant.init({
    name: 'Mon Site Studio',
    monogram: 'm',
    monogramDot: true,
    tagline: 'Assistant · réponse immédiate',
    launcher: 'Une question ?',
    delay: 520,
    theme: {
      font: '-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter",ui-sans-serif,system-ui,"Segoe UI",sans-serif',
      accent: '#B9A8FF',
      onAccent: '#120F22',
      bg: '#131218',
      fg: '#EEEAE2',
      muted: '#8F8B84',
      line: 'rgba(238,234,226,.12)',
      soft: 'rgba(238,234,226,.06)',
      glass: 'rgba(27,26,33,.86)',
      glassLight: 'rgba(27,26,33,.66)'
    },
    steps: steps,

    closing: function (a) {
      var t = 'C’est noté, {{prenom}}, merci !';
      if (a.besoin === 'site' || a.besoin === 'renovation') {
        t += ' Vous recevrez d’abord votre maquette gratuite : vous décidez après l’avoir vue.';
      } else if (a.besoin === 'assistant') {
        t += ' Nous vous montrerons d’abord un agent qui tourne avec votre activité, avant toute décision.';
      }
      return t + '\n\nPour que votre demande nous arrive tout de suite, envoyez-la-nous : le message est déjà prêt.';
    },

    /* Le visiteur garde la main : rien n'est envoyé sans lui. */
    handoff: [
      {
        kind: 'instagram',
        label: 'Envoyer sur Instagram',
        url: 'https://ig.me/m/monsite.studio',
        message: 'Bonjour, j’ai rempli l’assistant sur votre site.\n\n'
          + 'Prénom : {{prenom}}\nActivité : {{activite}}\nBesoin : {{besoin_nom}}\n'
          + 'Déjà en ligne : {{existant}}\nPour quand : {{echeance}}\nContact : {{contact}}',
        note: 'Le bouton Instagram copie votre message : il ne reste qu’à le coller et l’envoyer.'
      },
      {
        kind: 'mail',
        label: 'Par e-mail',
        to: 'contactmonsite.studio@gmail.com',
        subject: 'Demande de {{prenom}} : {{besoin_nom}}',
        message: 'Bonjour,\n\n'
          + 'Prénom : {{prenom}}\nActivité : {{activite}}\nBesoin : {{besoin_nom}}\n'
          + 'Déjà en ligne : {{existant}}\nPour quand : {{echeance}}\nContact : {{contact}}'
      }
    ],

    onLead: function (lead) {
      lead.reponses.besoin_nom = NOMS[lead.reponses.besoin] || lead.reponses.besoin;
      /* Branchement d'envoi automatique à prévoir ici (voir LISEZ-MOI). */
    }
  });
})();
