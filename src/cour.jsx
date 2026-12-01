const { Component } = require("react")

React howa bibiotheque dyal js kayeawena nedmo lcode onqasmoh interface des parties ymkn neawdo nstaemloha 
kol partie kansimewha Component
component howa joze mn interface utilisateur  kanqedro neawdo nstaemloh fblays mbedlin f app
par exemple eandna site dyal lhwayej
navbar, productcarte , footer, button 
kol wahd fihom nqedro nemoh f component oneawdo nstaemloh f app
bla maneadlo tasmim mn 0 kansaybo comonent wahda isma productcarte okanstaemloiha f lesproducts dyalna kamlin hta 10 marat par exemple okol mara netiwha des informations mbedla 
idan lfaeida hiya reutilisabilite(ieadat istiemal) kayeawna ntfadaw tikrar code ondmo PromiseRejectionEvent
un composant react est une partie reuttilisable de interface utilisateur.il permet de diviser l'interface en petites parties independantes
chno hiya bibliotheque :
majmoea dyal leadawat ljahza kanstaemloha bach nsahlo lbarmaja (kanstaeml les outils li kadwefra maktaba ela hasab besoin dyali)bhal react et jQuery hado des bibliotheque dyal js
chno howa framework :
itar eamal kaywfar lina binya oqawaeid o adawat bach nedmo ontewro app 
bhal laravel framwork dyal php et django framwork dyal php 
differnce entre framework et bibliotheque
bib: bhal sondoq dih des outils kamkhtaro outils li bghinaha okanstaemloha f code dyalna
fw: bhal system binaea monadam kayetina binya oqawaeid kantbeoha bach nbniw app dyalna 
-- bibliotheque est un ensemble de fonctions et d'outils reutilisables qu'un developper peut utiliser selon ses besoins
-- framwork est un cadre de developpement appelle les fonctions dont il a besoin avec un framework,
celui-ci controle une partie de fonctionnement de l'application et appelle le code du developpeur
Bibliothèque (React): نتي اللي كتستعملي الأدوات ديالها فالكود ديالك حسب الحاجة.
Framework (Angular مثلاً): كيوفر ليك بنية منظمة، وكيكون عندو دور أكبر فتنظيم سير التطبيق

parent -> enfant : props 
enfant -> parent : kanmerro function mn parent l enfant o enfant kayeaytla mli kaywqae chi evennement

state: wahd lqima kayhtafed biha react onqedro nbedloh f utilisation dyal application , 
omli katbdel react kayeawd y7adeta bach dban noveau valeur 
useState hiya wahd hook f react kanstaemlohabach necheo state onthakmo f les trasnsition dyalha 

kanstaemlo useState wla sate mli kadkon eandna valeur bghina nkhaznoha o deqdar dik valeur dtbdel  omli tbdel react kaydet lilna interface automatiquement 

useState: leihtifad bqima nqedro nbedloha, tahdit interface mli tbdel lqima 
// e: les information dyal evenment li wqae
// traget : element input li wqaw fih evenement
