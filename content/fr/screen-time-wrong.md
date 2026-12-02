---
title: Temps d’écran est faux : pourquoi le total paraît incorrect
description: Temps d’écran peut cumuler tes appareils, compter une app restée ouverte ou classer l’usage au mauvais jour. Vérifie l’appareil et les apps qui pèsent le plus.
question: Pourquoi mon temps d’écran est-il incorrect ?
updated: 2026-12-01
related: screen-time-by-app, share-across-devices-not-working, screen-time-not-updating, average-screen-time, iphone-pickups
faq: true
---
**Le plus souvent, Temps d’écran compte quelque chose auquel tu ne pensais pas, plutôt que d’inventer des chiffres.** Les raisons les plus fréquentes : le rapport cumule tous tes appareils parce que Partager entre les appareils est activé ; une app est restée à l’écran sans que tu la regardes (vidéo, itinéraire, écran qui ne s’est jamais verrouillé) ; ou l’usage a été classé sur un autre jour après un changement de fuseau horaire ou d’horloge. Il arrive aussi qu’un vrai bug, souvent après une mise à jour, fasse grimper sans arrêt le compteur d’une app ou de la catégorie « Autres ». Un redémarrage et une mise à jour règlent généralement ce problème.

## Vérifier d’où vient le chiffre

1. Ouvre **Réglages** > **Temps d’écran** > **Moyenne quotidienne** (sous iOS 26 et versions antérieures : **Voir toute l’activité (apps et sites web)**).
2. Vérifie les appareils couverts par le rapport. Sur iPhone, si un choix d’appareils est proposé en haut, sélectionne seulement cet iPhone. Sur Mac, utilise le menu local **Appareil** dans **Réglages Système** > **Temps d’écran** > **Activité dans les apps et sur les sites web**.
3. Choisis **Jour** et descends jusqu’à **Plus utilisées**. Repère l’app ou le site responsable du temps en trop.
4. Touche cette app pour voir sa durée sur la journée, puis compare avec ce que tu te souviens avoir fait.
5. Regarde le graphique par heure en haut de la vue quotidienne : y a-t-il des périodes d’usage pendant que tu dormais ou que tu étais ailleurs ?

## Les raisons habituelles d’un total surprenant

### Plusieurs appareils additionnés

Avec **Partager entre les appareils** activé, les rapports peuvent inclure tous les appareils connectés à ton compte Apple : iPhone, iPad et Mac. Ton total « téléphone » peut en fait inclure aussi ton ordinateur portable. Sélectionne un seul appareil pour comparer ce qui est comparable.

### Une app était à l’écran sans que tu l’utilises

Temps d’écran compte le temps pendant lequel une app est au premier plan, écran allumé. Une vidéo qui continue de tourner, un itinéraire affiché sur le tableau de bord, une recette laissée ouverte ou un iPhone dont **Verrouillage automatique** est réglé sur **Jamais** (dans **Réglages** > **Luminosité et affichage**) : tout cela s’additionne. Sur Mac aussi, une app laissée au premier plan pendant ton absence peut être comptée.

### L’audio en arrière-plan

D’après de nombreux témoignages sur les forums de la communauté Apple, la musique ou les podcasts qui jouent écran verrouillé ne sont généralement pas comptés. Certaines personnes voient pourtant apparaître de l’audio en arrière-plan, l’usage de CarPlay ou des apps utilisant la localisation. Apple ne précise pas exactement ce qui est comptabilisé : il s’agit donc de retours de la communauté.

### Les sites web et les apps

Les sites consultés peuvent avoir leur propre entrée à côté de l’app du navigateur. Le navigateur peut alors sembler afficher moins de temps que prévu, ou la liste donner l’impression de compter deux fois le même usage. Le total quotidien lui-même ne les additionne pas deux fois.

### Le mauvais jour

Un voyage avec changement de fuseau horaire ou une horloge réglée manuellement peut décaler l’usage sur une journée voisine, avec un jour énorme et le suivant minuscule. Active **Réglage automatique** dans **Réglages** > **Général** > **Date et heure**.

### Un compteur bloqué

Sur les forums de la communauté Apple, des personnes signalent qu’une app, Réglages ou « Autres » enregistre presque toutes les heures, même la nuit. Redémarre l’appareil et installe la dernière mise à jour. Si cela continue, la solution proposée par la communauté consiste à désactiver puis réactiver l’activité dans les apps et sur les sites web, mais cela supprime l’historique de cet appareil. Consulte [Temps d’écran ne se met pas à jour](/screen-time-not-updating/) pour les problèmes liés.

## Questions fréquentes

### Temps d’écran compte-t-il le temps quand l’écran est verrouillé ?

En général, non. Il mesure le temps pendant lequel l’écran est allumé et une app ou un site est utilisé. L’activité en arrière-plan est en grande partie exclue, même si des témoignages de la communauté montrent des exceptions.

### Pourquoi ai-je autant d’activations ?

Une activation est comptée chaque fois que tu réveilles et regardes le téléphone, même simplement pour vérifier l’heure ou une notification. Beaucoup d’activations avec une faible durée totale signifie généralement de nombreuses consultations rapides. Consulte [les activations de l’iPhone](/iphone-pickups/).

### Le total du Mac est-il fiable ?

Il suit le même principe : le temps pendant lequel l’app est au premier plan et le Mac utilisé. Si tu laisses le Mac éveillé avec une app ouverte, attends-toi à un peu de temps en plus. Le menu local **Appareil** permet d’isoler le chiffre du Mac.

## Ce que Screen Time History apporte

[Screen Time History](/) affiche les mêmes données qu’Apple enregistre : l’app ne corrige donc pas une journée mal comptée. En revanche, elle aide à repérer les journées inhabituelles : la carte de chaleur par heure montre l’usage la nuit ou à d’autres heures étonnantes, et tu peux voir l’iPhone et le Mac côte à côte pour identifier l’appareil à l’origine d’un total. L’app conserve cet historique dès son installation.
