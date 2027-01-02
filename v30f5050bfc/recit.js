// Le récit : chaque étape dit où aller, quoi faire, et ce qui se dit.
// Dialogues : « A: » Akio, « L: » Lin, « N: » le récit, sinon la personne en face.
// « ? a | b » propose un choix ; les lignes « 1 … » et « 2 … » qui suivent répondent à l'un ou à l'autre.
export const TAG={A:['Akio','akio'],L:['Lin','lin'],N:['',''],H:['Hane','hane'],K:['Maître Kogen','sage'],M:['Moren','moren'],G:['La générale Ibara','generale'],I:['Ibara, chef des corbeaux','corbeau_chef'],P:['Ren, votre père','pere'],S:['Sayo, votre mère','mere'],E:['Le vieil empereur','aren'],O:['Le maître des lumières','ours'],D:['Une voix dans l’eau','mere'],X:['Un garde','lancier'],Y:['Un garde','cornu'],C:['Un corbeau','corbeau_hache'],R:['Le renard','renard'],T:['Tomi, la tisserande','g_servante'],J:['Goro','g_bucheron'],U:['Maître Ueda','g_ancien'],Z:['Mika','mika'],lancier:['Kuro, un garde','lancier'],ecarlate:['Une sentinelle','ecarlate'],rempart:['Le sergent','rempart'],ombre:['Aki, de la garde de nuit','ombre']};
const CHEZ=/^maison_/,VILLAGES=/^(maison_|peche|bois|chemin|b_|bourg|temple|foret|riviere|cascade|animaux|a_|i_|auberge|echoppe|foyer|terrier)/;
export const S=[
// ---------------------------------------------------------------- 1. Loin de tous
{id:'1a',titre:[1,'Loin de tous'],h:0,ok:/^(maison_|peche)/,non:'L: On ne part pas le ventre vide !',l:'maison_int',dit:`
L:Akio ? Tu dors les yeux ouverts ?
A:Je réfléchis.
L:Mon ventre aussi réfléchit. Il a faim.
A:La rivière nous doit bien un poisson.
L:Mets ton chapeau. Si quelqu'un passe, on est des gens comme les autres.`},
{id:'1b',but:'Va pêcher à gauche de la maison',peche:1,l:'peche',p:[3.02,2.11],dit:`
L:Il est énorme !
A:Il est normal. C'est toi qui es petite.
L:Tu crois que Maman pêchait ici ?
A:C'était Papa qui pêchait. Maman, elle, attrapait les poissons avec les dents.
L:C'est vrai ?
A:… Je crois. J'avais ton âge. Il y a des choses que je ne sais plus si je m'en souviens ou si je les invente.
L:Alors invente-m'en d'autres.
A:Viens. On rentre avant la nuit.`},
{id:'1b2',but:'Ramasse de quoi faire le feu et la soupe',l:'maison_ext',trouve:[
 {l:'maison_ext',x:.19,y:-4.28,c:2,m:'baton',lib:'Ramasser',dit:`L:Du bois sec ! Enfin… du bois.\nA:Il est mouillé d'un côté.\nL:Alors on brûlera l'autre.`},
 {l:'maison_ext',x:4.61,y:-1.46,c:1,m:'herbes',lib:'Cueillir',dit:`A:De la ciboule sauvage. Frotte la tige et sens. Si ça ne sent pas l'oignon, tu n'y touches pas.\nL:Qui t'a appris ça ?\nA:Personne. J'ai été malade deux fois.`},
 {l:'maison_ext',x:-2.77,y:-3.74,c:0,m:'champignons',lib:'Cueillir',dit:`L:Un champignon ! Il a un chapeau, comme nous.\nA:Et comme nous, il vaut mieux savoir qui c'est avant de l'inviter à table.\nL:Celui-là est gentil. Il sent la noisette.\nA:… C'est vrai. Prends-le.`}]},
{id:'1c',but:'Rapporte le poisson à la maison',ht:['maison_ext',2],l:'maison_int',t:1.3,dit:`
L:Raconte encore. Le temps d'avant.
A:Tu le connais par cœur.
L:Justement. Comme ça je peux vérifier.
A:Le vieil empereur voulait que les hommes et les animaux partagent tout. Les chemins, l'eau, les fêtes.
A:Des familles sont nées de ce partage. La nôtre aussi. Papa était un homme. Maman avait des oreilles de louve.
L:Et après ?
A:Son fils, Moren, a pris le trône. Il a chassé les animaux. Et il a fait tuer tous ceux qui nous ressemblent.
L:Tous ?
A:Tous. Il ne reste que toi et moi.
L:… La dame dit que non.
A:Quelle dame ?
L:Celle qui me parle la nuit, au bord de l'eau.`},
{id:'1d',noir:'La nuit tombe',h:3,place:['maison_int',[.25,.35],0],lin:0,l:'maison_int',dit:`
A:Lin ?
A:Sa couverture est froide. Elle est sortie… sous sa forme de louve, en pleine nuit.`},
{id:'1e',but:'Retrouve Lin',non:'Les pas de Lin vont vers la rivière.',linA:['peche',1.35,1.05,2.6],l:'peche',p:[1.35,1.05],r:2.5,cache:1,ames:[['peche',.8,2.05]],calme:/peche/,avant:'tronc',dit:`
L:Oui, madame. Il est gentil. Mais il ronfle.
A:Lin ! À qui tu parles ?
L:À elle. Tu ne la vois pas ?
A:J'ai vu des lumières. Pas de dame.
L:Elle a des yeux comme les nôtres. Elle attend avec plein d'autres gens, dans une ville où il ne fait jamais jour.
A:Elle t'a dit son nom ?
L:Non. Quand je le demande, elle pleure.`,fx:'corbeaux',puis:`
L:Elle dit : « Cachez-vous. Ils ont entendu. »
A:Reste près de moi. On rentre.`},
{id:'1f',but:'Ramène Lin à la maison',non:'Il faut d’abord mettre Lin à l’abri.',lin:1,l:'maison_ext',p:[.2,-2.3],r:2.3,plumes:[['maison_ext',-.5,-2.42]],dit:`
A:Une plume noire. Devant notre porte.
L:Les oiseaux perdent leurs plumes, non ?
A:Celle-là n'est pas tombée. Quelqu'un l'a plantée là.`},
{id:'1g',but:'Entre te mettre à l’abri',l:'maison_int',plumes:[['maison_ext',-.5,-2.42]],dit:`
L:On va devoir partir ?
A:Demain, on ira au village des hommes. Il nous faut du riz, et des nouvelles.
L:On a de quoi payer ?
A:Quinze pièces. Et si ça ne suffit pas, on vendra du poisson, ou on rendra service.
L:Et si on nous reconnaît ?
A:Le jour, on est des enfants comme les autres. Il suffit de rentrer avant la nuit.
L:Et la dame ?
A:On verra.
L:Chante la chanson.
A:Je chante faux.
L:C'est pour ça que je l'aime.
N:Il chante faux. C'est une chanson de pêcheur, avec un couplet qui manque au milieu. Il n'a jamais osé inventer la suite.
L:Akio… si on était les derniers… tu crois qu'on le sentirait ?
A:Comment ça ?
L:Moi, je ne me sens pas dernière. Je me sens… attendue.
A:Dors, petite sœur. Je veille.`},
// ---------------------------------------------------------------- 2. Deux visages
{id:'2a',titre:[2,'Deux visages'],h:0,reste:'h',place:['maison_int',[.25,.35],0],ok:VILLAGES,non:'Ce chemin ne mène à rien de bon. Pas aujourd’hui.',l:'maison_int',dit:`
L:Tu n'as pas dormi.
A:J'ai écouté.
L:Et tu as entendu quoi ?
A:Toi, qui parles en dormant. Et rien d'autre. C'est ce « rien » qui m'inquiète.
L:On emporte la plume ?
A:Non. On la laisse dehors. Je ne veux pas de ça dans la maison de nos parents.
L:Alors on va au village. Je répète : je m'appelle Lin, j'ai huit ans, j'aime les kakis, et je ne grogne pas.
A:Tu ne grognes pas, tu ne renifles pas les gens, et tu ne parles à personne que je ne vois pas.
L:Ça fait beaucoup de règles pour du riz.`},
{id:'2b',but:'Prends le chemin du village des hommes',l:'bois2',p:[6.2,-2.4],r:2.4,dit:`
aieule:Tiens. Deux petits qui marchent comme un seul.
A:Bonjour, grand-mère. Vous êtes loin du village.
aieule:Je ramasse du bois mort. À mon âge, on ne dérange plus que ce qui est déjà tombé.
aieule:C'est aujourd'hui que les gardes comptent le riz. Ne courez pas devant eux. Les gens qui courent ont toujours l'air d'avoir fait quelque chose.
L:Et les gens qui marchent ?
aieule:Ceux-là ont l'air d'y réfléchir. C'est mieux.
A:Ils cherchent quoi, les gardes ?
aieule:Avant, ils cherchaient des oreilles. Maintenant, je ne sais plus. Viens me voir au temple, mon garçon, quand tu auras fait tes courses. J'ai quelque chose à toi.
A:À moi ?
aieule:Je radote. Viens quand même.`},
{id:'2c',but:'Traverse les rizières',l:'chemin',p:[-1,-2.6],r:2.6,dit:`
charretier:Non, non, non, pas maintenant ! Recule, Bœuf ! … Trop tard.
A:Vous avez perdu quelque chose ?
charretier:Trois sacs. Le lien a lâché dans le virage, et les voilà semés comme des cailloux.
charretier:Si je lâche la bête, elle rentre à l'étable sans moi. Si je ne la lâche pas, les gardes trouvent mes sacs avant moi.
L:On va les ramasser !
A:… On va les ramasser.`},
{id:'2d',but:'Ramasse les trois sacs de riz',l:'chemin',trouve:[
 {l:'chemin',x:-6.6,y:-4.1,m:'rizsac',lib:'Ramasser',dit:`L:Un ! Il est lourd comme toi le matin.`},
 {l:'chemin',x:2.57,y:-4.2,m:'rizsac',lib:'Ramasser',dit:`A:Celui-là est ouvert. Il y a autre chose que du riz dedans.\nL:Des graines de tournesol ? Qui mange ça, au village ?\nA:Personne. Personne au village.`},
 {l:'chemin',x:8.67,y:-3.11,m:'rizsac',lib:'Ramasser',dit:`L:Et trois ! Il y a un moineau assis dessus. Il dit que c'est à lui.\nA:Lin. Tu ne parles pas au moineau.\nL:Il a commencé.`}]},
{id:'2e',but:'Rends les sacs au charretier',l:'chemin',p:[-1,-2.6],r:2.2,gain:5,dit:`
charretier:Les trois ! Et fermés, avec ça. Enfin… presque tous.
A:Les graines de tournesol, c'est pour qui ?
charretier:Pour mes poules.
L:Vous n'avez pas de poules. Vous avez un buffle.
charretier:…
charretier:Il y a un vieux puits, à la lisière. J'y laisse un sac, à chaque lune. Le lendemain, à la place, il y a du miel. Je ne demande pas qui le pose.
A:Vous risquez gros.
charretier:Mon père chargeait les charrettes avec un ours. Un vrai. Il disait que c'était le meilleur ami qu'il ait eu. On lui a appris à ne plus le dire.
charretier:Tenez. Cinq pièces. Vous ne m'avez rien rendu, et moi je ne vous ai rien raconté.`},
{id:'2f',but:'Va au marché du bourg, à la maraîchère',l:'bourg',p:[4.6,2.0],r:1.9,dit:`
marchande:Ah, les petits du bord de l'eau ! Vous avez encore maigri. C'est le riz qu'il vous faut ?
A:Un grand sac. De quoi tenir la lune entière.
marchande:Dix-huit pièces.
L:Dix-huit ?! La dernière fois c'était neuf !
marchande:La dernière fois, l'empereur ne prenait qu'un sac sur trois. Maintenant il en prend un sur deux, et il fait compter les grains.
marchande:Je ne m'enrichis pas, ma puce. Regarde mes sandales.`},
{id:'2g',but:'Achète le grand sac de riz : 18 pièces',but2:'Il te faut 18 pièces. Vends ta pêche ou rends service',l:'bourg',p:[4.6,2.0],r:1.9,parle:'marchande',x:[4.6,2.68],paie:18,prend:'rizsac',manque:`
marchande:Il t'en manque un peu, mon grand.
A:Je reviens.
marchande:La poissonnerie prend tout ce qui nage. Et il y a toujours quelqu'un, ici, qui cherche deux bras.`,dit:`
A:Dix-huit. Vous pouvez compter.
marchande:Je te crois. Tiens, et deux kakis en plus. Pour la petite. Ne discute pas.
L:Merci ! Ils sentent le soleil !
marchande:Elle a de drôles de phrases, ta sœur. Garde-la près de toi, aujourd'hui.
A:Pourquoi aujourd'hui ?
marchande:Pour rien. Demande donc autour de toi. Moi, j'ai des choux à vendre et une langue trop longue.`},
{id:'2h',but:'Interroge les gens du bourg',nq:3,l:'bourg',quest:[
 {x:-9.2,y:-.35,k:'ancien',dit:`
ancien:L'empereur ne dort plus. C'est ce qu'on dit au palais, et ce qu'on répète ici en baissant la voix.
A:Il est malade ?
ancien:Il marche, la nuit. Il ouvre des portes. Il a fait venir trois astrologues, un moine, et une femme des montagnes qui disait parler aux morts.
L:Elle leur parlait vraiment ?
ancien:Non, petite. C'est bien pour ça qu'on ne l'a pas revue.`},
 {x:-10.7,y:-.98,k:'servante',dit:`
servante:Hier, deux gardes ont bu chez nous. Des hommes, hein. Avec des mains. Mais ils dormaient debout, la tête dans l'épaule.
L:Comme des oiseaux.
servante:… Oui. Comme des oiseaux. Tu as l'œil.
servante:Ils parlaient d'un enfant. « Un enfant qui entend », ils disaient. Ils n'avaient pas l'air fiers.
A:Qui entend quoi ?
servante:Je n'ai pas demandé. Quand on sert, on apprend à devenir un meuble.`},
 {x:9.8,y:1.18,k:'potier',dit:`
potier:Je cuis des bols pour le palais. Toujours deux. Deux bols, deux coupes, deux cuillères. Depuis douze ans.
A:L'empereur reçoit quelqu'un ?
potier:Personne. On met deux couverts, et on en débarrasse un plein.
L:C'est triste.
potier:C'est surtout bizarre. Un homme que tout le monde craint et qui dîne en face d'une chaise.`},
 {x:1.55,y:1.1,k:'ancien',dit:`
ancien:De mon temps, on fêtait ici le Jour du partage. Une table d'un bout à l'autre du bourg. Un homme, une bête, un homme, une bête.
L:Et les enfants ?
ancien:Sous la table, avec les chiots. C'était la meilleure place.
A:Le vieil empereur venait ?
ancien:Toujours. Il embrassait tout le monde. Il y avait un petit garçon, derrière lui, qui portait son manteau. Personne ne lui parlait, à celui-là. Maintenant que j'y pense.`}]},
{id:'2i',but:'Rejoins l’aïeule au temple',l:'b_temple',p:[1.2,8.9],r:2.5,acteurs:[{l:'b_temple',k:'cornu',x:3.4,y:-2.9,a:-1.2},{l:'b_temple',k:'lancier',x:-3.1,y:-2.9,a:1.2}],dit:`
aieule:Tu es venu. Bien. Assieds la petite à l'ombre.
aieule:Tu as regardé les gardes en passant. Il ne faut pas. On regarde ses pieds, ici.
A:Vous avez dit que vous aviez quelque chose à moi.
aieule:J'ai gardé ceci huit ans dans une boîte à thé. Tends la main.
N:C'est un peigne de buis, usé d'un côté. Quelques poils gris, très doux, y sont encore pris.
A:…
L:Ça sent…
L:Akio. Ça sent la maison.
aieule:Sayo. Elle s'appelait Sayo. Et lui, Ren. Il vendait du poisson sur cette marche, et il le vendait mal : il en donnait la moitié.
A:Vous saviez. Depuis tout ce temps.
aieule:Je sais depuis que tu avais quatre dents. Je t'ai porté, mon garçon, quand ta mère dansait.
? Pourquoi n'avoir rien dit ? | Merci.
1 A:Pourquoi vous n'avez rien dit ?
1 aieule:Parce que j'ai eu peur. Ce n'est pas une belle raison. C'est la vraie.
2 A:Merci de l'avoir gardé.
2 aieule:Ne me remercie pas. Garder un peigne, c'est facile. C'est vous qu'il aurait fallu garder.
L:Elle dansait bien ?
aieule:Elle dansait comme elle mordait : sans prévenir.
aieule:Chez les animaux, le vieux macaque les a mieux connus que moi. Il vous dira le reste. Passez par la grande forêt et suivez l'eau.`,fx:'gong',puis:`
G:Vous, sur les marches. Restez où vous êtes.`},
{id:'2j',but:'La générale approche…',l:'b_temple',auto:1,t:.5,acteurs:[{l:'b_temple',k:'generale',x:.35,y:7.1,a:3.0,s:1.1},{l:'b_temple',k:'cornu',x:1.8,y:5.7,a:3.0,s:1.1},{l:'b_temple',k:'lancier',x:-1.4,y:5.8,a:3.2,s:1.1}],dit:`
G:Générale Ibara. Garde de l'empereur. Tes papiers ?
A:On n'en a pas. On habite au bord de l'eau.
G:Le bord de l'eau est à trois heures de marche. C'est loin, pour du riz.
A:Il est meilleur ici.
G:La petite. Elle est malade ? Elle fixe un point derrière moi.
L:Je regarde le monsieur.
G:Quel monsieur ?
A:Elle joue. Elle invente des gens. Elle a huit ans.
? Baisser les yeux | La regarder en face
1 N:Akio fixe la poussière entre ses sandales. Une sandale de fer s'arrête juste devant.
1 G:Voilà un garçon bien élevé. C'est rare. En général, ça cache quelque chose.
2 N:Akio relève la tête. La générale a des cernes profonds, et des yeux très noirs, qui ne clignent pas.
2 G:Tu as du cran. Ou tu n'as pas peur de grand-chose. Les deux s'apprennent tôt, quand on est seul.
L:Le monsieur dit que vous avez mal à l'épaule gauche. Quand il va pleuvoir.
G:…
aieule:C'est une enfant, générale. Elle dit ce qui lui passe par la tête. Hier, elle m'a dit que j'étais une théière.
G:Rentrez chez vous. Avant la nuit.
N:Elle s'éloigne. Avant de tourner au coin du temple, elle porte la main à son épaule gauche.`},
{id:'2k',but:'Quitte le village par la forêt',l:'foret',p:[-7.5,-4.2],r:3.2,dit:`
A:Qu'est-ce que je t'avais dit ?! Ne parler à personne que je ne vois pas !
L:Il était triste ! Il la suivait partout et elle ne se retournait jamais !
A:Lin. Ces gens-là ont tué Papa et Maman.
L:… Je sais.
L:Mais le monsieur aussi était mort. Et lui, c'était un garde.
A:…
A:Excuse-moi. J'ai eu peur. Quand j'ai peur, je crie. C'est idiot, mais c'est moi.
L:Moi, quand j'ai peur, je parle aux gens. C'est idiot aussi.
A:Viens. Suivons l'eau.`},
{id:'2l',but:'Longe la rivière jusqu’à la cascade',l:'cascade',p:[3.6,-4.0],r:2.6,dit:`
R:Halte-là. On ne passe pas. Les hommes ont leur village, nous avons le nôtre, et la cascade garde la porte.
A:On vient voir le vieux macaque.
R:Et moi je viens voir la lune. Un garçon avec un sabre et une gamine avec un panier. Je sens d'ici la fumée de vos cuisines.
L:On n'est pas que ça !
R:Alors montrez-moi le reste. Ici, on ne parle pas à un masque.`},
{id:'2m',reste:'',but:'Prends ta forme de loup : touche le bouton au loup',mue:'l',l:'cascade',p:[3.6,-4.0],r:5,dit:`
R:…
R:Par mes moustaches.
R:Une louve blanche. Et toi, tu as ses épaules, à elle. À Sayo.
A:Vous l'avez connue ?
R:Tout le monde l'a connue. Elle riait trop fort. On l'entendait d'une rive à l'autre.
R:Passez, passez. Et gardez ces têtes-là jusqu'au bout du village. Chez nous, on ne rend pas la parole à ceux qui se cachent.`},
{id:'2n',but:'Trouve le vieux macaque au village des animaux',forme:'l',l:'animaux',p:[-7.6,-1.6],r:2.3,dit:`
macaque:Ne dis rien. Laisse-moi deviner.
macaque:Tu as porté la petite sur ton dos la moitié du chemin, et tu prétends que tu n'es pas fatigué.
L:C'est vrai ! Comment vous savez ?
macaque:Son père faisait pareil. Il arrivait ici en sueur, avec elle dans son panier, et il disait : « Je passais. »
A:Vous étiez son ami.
macaque:J'étais son témoin, petit. Le jour où il a épousé une louve, il tremblait tellement que c'est moi qui ai tenu la coupe.
L:Racontez ! Racontez tout !
macaque:Ce soir. Une histoire, ça se raconte devant un feu et le ventre plein. Or il n'y a pas de feu, et mon ventre est vide.
macaque:Ce soir, c'est le Jour du partage. Oui. On le fête encore. Sans la moitié des invités.
macaque:Aide-moi. L'écureuil a des champignons, le panda roux a du bambou, et le coq garde la grande lanterne. Ils ne se parlent plus depuis l'automne. Moi, ils ne m'écoutent plus.`},
{id:'2o',but:'Réunis de quoi faire la fête',forme:'l',nq:3,l:'animaux',quest:[
 {x:9.3,y:-3.4,k:'ecureuil',suit:1,dit:`
ecureuil:Des champignons ? J'en ai. Quarante et un. Mais je ne les donne pas si le panda roux vient.
A:Qu'est-ce qu'il t'a fait ?
ecureuil:Il a dit que mes champignons avaient le goût de chaussette.
L:Et c'est vrai ?
ecureuil:… Ceux de l'année dernière. Un peu.
L:Alors donne ceux de cette année. Comme ça il aura tort.
ecureuil:Elle est forte, ta sœur. Prends. Prends, avant que je réfléchisse.`},
 {x:1.45,y:-.75,k:'pandaroux',dit:`
pandaroux:Le bambou, oui, bien sûr. Il est coupé depuis trois jours. Je n'osais pas l'apporter.
A:À cause de l'écureuil ?
pandaroux:J'ai dit une bêtise, et il a fait une tête. Depuis, je prépare mes excuses. J'en suis à la sixième version.
? Dis-lui simplement pardon | Apporte-lui du bambou
1 A:Dis-lui pardon. Juste le mot. Le reste, il s'en fiche.
1 pandaroux:Juste le mot ? … C'est la version zéro. Je n'y avais pas pensé.
2 A:Pose le bambou devant lui. Et goûte un champignon. Sans rien dire.
2 pandaroux:Manger ses excuses. C'est une belle idée. Un peu dangereuse, vu les champignons.`},
 {x:-9.4,y:-1.0,k:'coq',dit:`
coq:La grande lanterne est à moi. C'est mon père qui la portait. Je l'allume quand TOUT LE MONDE est là.
A:Tout le monde est là.
coq:Il manque onze familles, mon garçon. Je les compte chaque matin. Je compte les toits vides aussi.
L:Elles sont là.
coq:Qui ?
L:Les familles. Elles sont assises près du puits. Il y a une dame avec un seul pendant d'oreille qui dit que vous chantez trop tôt.
coq:…
coq:Ma sœur avait perdu son pendant dans la rivière.
coq:Prenez la lanterne. Vite. J'ai une poussière dans l'œil. Dans les deux yeux.`}]},
{id:'2p',noir:'Le soir descend sur le village',h:3,place:['animaux',[2.4,-3.0],3.0],forme:'l',l:'animaux',sans:['macaque','coq','ecureuil'],acteurs:[{l:'animaux',k:'macaque',x:4.3,y:-2.3,a:-1.0},{l:'animaux',k:'ecureuil',x:1.2,y:-2.1,a:.9},{l:'animaux',k:'coq',x:5.1,y:-3.1,a:-1.3}],feux:[['animaux',3.7,-3.9]],t:1,dit:`
macaque:Ren avait ton rire, petite. Un rire qui part trop vite et qui revient par derrière.
L:Et Maman ?
macaque:Sayo n'aimait pas les fêtes. Elle venait, elle s'asseyait au bout, elle faisait la tête. Et à minuit, c'était elle qui dansait sur la table.
ecureuil:Passe-moi le bambou.
pandaroux:Passe-moi les champignons.
macaque:Regardez-les. Un automne de silence, réglé par une gamine.
A:Le vieil empereur venait ici aussi ?
macaque:Aren ? Toutes les lunes. Il connaissait le nom de chaque louveteau, de chaque poussin. Un grand homme. Il a donné sa vie à cette table.
macaque:Et il y avait son garçon.
A:Moren.
macaque:Il restait assis sur les marches, là-bas, avec le manteau de son père sur les genoux. Je lui lançais des noisettes. Il les rangeait dans sa manche. Il ne les mangeait pas.
macaque:Un soir, il m'a demandé : « Il rentre quand, mon père ? » Son père était à dix pas. Il riait avec des loutres.
macaque:J'ai trouvé la question drôle. Ça fait vingt ans que je ne la trouve plus drôle.
A:Ça n'excuse rien.
macaque:Non. Rien du tout. Je te raconte d'où vient l'eau, je ne te dis pas qu'elle est propre.
L:Chut. Ils arrivent.
A:Qui ?`},
{id:'2q',but:'Écoute Lin',auto:1,t:.4,forme:'l',l:'animaux',fx:'ames',ames:[['animaux',.2,-3.4],['animaux',1.6,-4.3],['animaux',5.0,-4.2],['animaux',-.8,-2.4]],sans:['macaque','coq','ecureuil'],acteurs:[{l:'animaux',k:'macaque',x:4.3,y:-2.3,a:-1.0},{l:'animaux',k:'ecureuil',x:1.2,y:-2.1,a:.9},{l:'animaux',k:'coq',x:5.1,y:-3.1,a:-1.3}],feux:[['animaux',3.7,-3.9]],dit:`
L:Ceux du puits. Ils ont vu la lanterne. Ils s'assoient avec nous.
N:Le feu se couche, sans un souffle de vent. Puis il se relève, plus haut.
L:Il y en a un qui dit : « Je t'avais bien dit que le toit fuyait. »
ecureuil:… Papa ?
L:Une autre qui dit qu'elle n'a pas eu mal. Que ce n'est pas la peine d'y penser tous les soirs.
pandaroux:Oh.
L:Ils sont contents. Ils disent que ça faisait longtemps qu'on n'avait pas mis assez d'assiettes.
macaque:Petite… Depuis quand entends-tu cela ?
L:Depuis toujours. Je croyais que tout le monde.
N:Personne ne parle. Le coq pleure sans se cacher. C'est le plus beau Jour du partage depuis huit ans.
N:Sur le plus haut toit, une ombre déplie ses ailes et part vers l'est.
macaque:Akio. Tu l'as vue ?
A:Oui.
macaque:Alors écoute-moi bien. Un don comme celui-là, un empereur qui ne dort plus donnerait son trône pour l'avoir. Rentrez. Ne passez pas par les hommes. Et demain, partez loin.`},
// ---------------------------------------------------------------- 3. La nuit des plumes
{id:'3a',titre:[3,'La nuit des plumes'],h:3,place:['maison_int',[.25,.35],0],l:'maison_int',ok:/^(maison_|peche)/,non:'Pas en pleine nuit. Pas sans savoir ce qui attend dehors.',dit:`
L:Tu fais les sacs ?
A:Juste l'essentiel. On part à l'aube.
L:On emporte la marmite ?
A:Non.
L:Le dessin au mur ?
A:… Oui. Le dessin, oui.
L:Le coq était content, ce soir. Tu as vu ? C'est moi qui ai fait ça.
A:J'ai vu.
L:Alors ce n'est pas une maladie, ce que j'ai.
? Non. C'est un cadeau. | C'est surtout un danger.
1 A:Non. C'est un cadeau. Un cadeau lourd, mais un cadeau.
1 L:Comme le sac de riz.
2 A:C'est surtout un danger, Lin. Pour toi.
2 L:Les deux, alors. Comme le feu dans la cheminée.
L:Tiens. Mon ruban. Si on se perd, tu le renifles et tu me retrouves.
A:On ne va pas se perdre.
L:Prends-le quand même. C'est toi qui dis qu'il faut prévoir.`,fx:'bruit',puis:`
A:Tu as entendu ?
L:Dehors. Sur le toit.
A:Reste ici. Je fais le tour de la maison.`},
{id:'3b',but:'Fais le tour de la maison',lin:0,l:'maison_ext',trouve:[
 {l:'maison_ext',x:-.5,y:-2.42,m:'plume',lib:'Examiner',dit:`A:La même qu'hier. Plantée au même endroit, toute droite.\nA:On dirait qu'on l'a enfoncée avec soin. Comme on plante un bâton pour tenir une fleur.`},
 {l:'maison_ext',x:-4.15,y:-2.9,m:'plume',lib:'Examiner',dit:`A:Une deuxième, près du sentier de la rivière. Et des pas autour. Petits. Des pas de gamin.\nA:Ce n'est pas un soldat qui a fait ça.`},
 {l:'maison_ext',x:4.7,y:-3.2,m:'plume',lib:'Examiner',dit:`A:Trois. Elles font une ligne. Elles partent de la porte et elles s'éloignent, vers les bois.\nA:Comme pour montrer un chemin.`}],puis:`
A:Une ligne qui part de chez nous… Ce n'est pas une menace. C'est…`,fx:'cri'},
{id:'3c',but:'Lin a crié. Cours à la rivière !',non:'Lin a crié, du côté de l’eau !',linA:['peche',1.0,-.9,2.9],l:'peche',p:[1,-1],r:3.6,cache:0,calme:/peche/,acteurs:[{l:'peche',k:'corbeau_chef',x:1.9,y:-.1,a:.1,s:1.2},{l:'peche',k:'corbeau_hache',x:3.1,y:-1.6,a:-.5,s:1.14},{l:'peche',k:'corbeau_hache',x:-.9,y:-.3,a:.5,s:1.14},{l:'peche',k:'corbeau_lame',x:-2.4,y:-1.4,a:.9,s:.86}],dit:`
A:LIN !
L:La dame m'a appelée. Elle voulait que je me sauve par l'eau. Je n'ai pas couru assez vite.
I:Pas un pas de plus, louveteau.
A:Cette voix…
I:Nous nous sommes vus ce matin. Tu regardais mieux tes pieds que moi.
A:La générale. Vous êtes… vous êtes un corbeau ?
I:La nuit, chacun rentre dans sa peau. Tu es bien placé pour le savoir.
A:Mais alors… vous êtes comme nous. Vous êtes une hybride !
I:Ne redis jamais ce mot devant mes soldats.
I:Par ordre de l'empereur Moren, l'enfant qui entend les morts est attendue au palais. Il ne lui sera fait aucun mal.
L:C'est vrai, ça ?
I:C'est l'ordre que j'ai reçu.
? Prenez-moi à sa place | Bondir
1 A:Prenez-moi ! Je ferai ce que vous voudrez. Moi aussi, j'entends des choses !
1 I:Tu mens mal. C'est tout à ton honneur.
2 N:Akio bondit. Il n'a pas touché le sol qu'une hampe l'a déjà cueilli en plein ventre.
2 I:Doucement, j'ai dit ! C'est un enfant !
L:Akio, arrête ! Ils sont trop !
L:Je n'ai pas peur. Le monsieur de la générale est avec nous. Il dit qu'il veillera sur moi.
I:Quel…
I:En route.
L:Akio ! Le ruban !`,fx:'envol',puis:`
N:Le ciel se remplit d'ailes. Quand il se vide, la rive est nue.
A:Lin…
A:LIN !`},
{id:'3d',but:'Suis les corbeaux !',ok:/^(maison_|peche|bois|chemin)/,non:'Ils filent vers l’est !',lin:0,l:'bois1',p:[-4,-4.2],r:3,course:1,dit:`
A:Ils passent au-dessus des arbres. Plus vite. Plus vite !`},
{id:'3e',but:'Cours ! Ne les perds pas !',l:'bois2',p:[3,-4.3],r:3,dit:`
A:Le ruban. Son odeur est partout dans le vent. Devant. Toujours devant.
N:À quatre pattes. Il ne se souvient pas de s'être mis à quatre pattes.`},
{id:'3f',but:'Cours !',l:'chemin',p:[6.5,-3.7],r:3,dit:`
N:Les rizières. La lune dans l'eau, mille fois. Au-dessus, le ciel est vide.
A:Je ne les vois plus.
A:Je ne la sens plus.
N:Quelque chose en lui hurle, et ce n'est pas tout à fait lui.`,fx:'hurle',puis:`
N:Il court jusqu'à ce que ses jambes ne répondent plus. Puis il n'y a plus rien.`},
{id:'3g',noir:'L’aube',h:0,reste:'l',place:['chemin',[7.4,-3.6],0],l:'chemin',calme:/chemin/,acteurs:[{l:'chemin',k:'gamin',x:6.5,y:-3.3,a:1.2}],t:1,ok:/^(chemin|b_|bourg|foret|magie|sanctuaire)/,non:'Il n’y a plus personne, de ce côté. Il faut avancer.',dit:`
gamin:Il est mort ? … Non. Il respire.
A:Hng…
gamin:N'aie pas peur. J'ai mis ma veste sur toi, mais elle est petite.
A:Il fait… jour ?
gamin:Depuis longtemps. Tu parles ! Tu es un loup et tu parles !
A:Il fait jour, et je suis encore…
N:Akio regarde ses mains. Ce sont des pattes. Il serre les poings, il appelle le garçon qu'il est. Rien ne vient.
A:Ça ne marche plus. Ça ne veut plus partir.
gamin:Je te connais. Tu as la même ceinture que le grand qui vient au marché. Avec la petite sœur qui dit des trucs drôles.
A:Taro. Ne le dis à personne.
gamin:Je ne dirai rien. Tonnerre non plus. C'est mon cheval. Il est en bois.
gamin:Il y a des gardes partout, ce matin. Ils fouillent les maisons. La vieille du temple a dit : « Si tu vois un loup qui pleure, amène-le-moi. »
A:Je ne pleure pas.
gamin:Non. C'est la rosée.`},
{id:'3h',but:'Traverse le village du canal sans être vu',regle:'Les gardes ne voient que devant eux. Passe dans leur dos, et ne cours pas trop près. S’ils te voient, il faudra te battre.',l:'b_canal',ombre:{entree:['b_canal',[-11.3,-4.3],1.57],sortie:[10.6,-4.9,1.8]},calme:/chemin|b_|bourg/,acteurs:[
 {l:'b_canal',k:'lancier',s:1.1,garde:1,v:.95,ronde:[[-7.6,-4.3],[-7.6,-.9]]},{l:'b_canal',k:'cornu',s:1.1,garde:1,v:.9,ronde:[[8.7,-.9],[8.7,-3.7]]}],dit:`
A:Ils ne m'ont pas vu. Encore un effort.`},
{id:'3i',but:'Traverse le bourg sans être vu',l:'bourg',ombre:{entree:['bourg',[-8.0,-3.9],1.57],sortie:[8.2,-3.8,1.8]},calme:/chemin|b_|bourg/,acteurs:[
 {l:'bourg',k:'lancier',s:1.1,garde:1,v:.95,ronde:[[-5.2,-3.6],[-1.2,-4.6]]},{l:'bourg',k:'rempart',s:1.1,garde:1,x:2.2,y:-1.6,a:0,balaie:1.0},{l:'bourg',k:'cornu',s:1.1,garde:1,v:.9,ronde:[[6.8,-4.6],[3.6,-3.4]]}],dit:`
A:Le temple est juste derrière.`},
{id:'3j',but:'Retrouve l’aïeule au temple',l:'b_temple',p:[1.2,8.9],r:2.5,calme:/chemin|b_|bourg/,acteurs:[{l:'b_temple',k:'aieule',x:1.2,y:8.9,a:3.5}],dit:`
aieule:Viens là. Viens derrière le pilier. Mon pauvre petit.
A:Ils l'ont prise.
aieule:Je sais. Tout le village a entendu les ailes.
A:Je n'ai rien pu faire. J'ai couru, et je… j'ai oublié que j'étais moi. Et maintenant je ne peux plus revenir.
aieule:Regarde-moi. Non : moi, pas tes mains.
aieule:Ta mère m'en avait parlé. Le loup n'est pas un manteau qu'on enlève. Quand il a eu trop mal, il garde la porte.
A:Comment on l'ouvre ?
aieule:Moi, je ne sais que recoudre des boutons. Mais il y a quelqu'un.
aieule:On l'appelait le maître-renard. Il enseignait au palais, du temps du vieil empereur. On l'a cru mort avec les autres.
aieule:Mais chaque printemps, quelqu'un fleurit le pied des statues, à l'entrée de la grande forêt. Et ce ne sont pas des traces de pas que je trouve autour.
A:Un hybride ? Un autre ?
aieule:Entre par la forêt, et laisse la rivière à droite. Prends le sentier que personne ne prend. Si des flammes te regardent, suis-les.
A:Lin a dit qu'on n'était pas les derniers. Je ne l'ai pas crue.
aieule:Alors va lui dire qu'elle avait raison. C'est une bonne raison de marcher.`},
// ---------------------------------------------------------------- 4. L'homme-renard
{id:'3k',noir:'Pendant ce temps, au palais',h:3,auto:1,t:1.4,sansA:1,calme:/k_/,l:'k_chambre',place:['k_chambre',[.2,-1.6],0],linA:['k_chambre',-.35,-1.1,1.3],acteurs:[{l:'k_chambre',k:'moren',x:1.05,y:-.7,a:-1.3,s:1.12}],dit:`
M:Tu n'as rien mangé.
L:Je ne mange pas avec les gens qui volent des enfants.
M:C'est un bon principe.
M:On m'a dit que tu n'avais pas pleuré pendant le vol.
L:J'étais occupée. Il y avait un corbeau qui avait le vertige. Il fallait lui parler.
M:Un corbeau qui a le vertige.
L:Il ne l'a dit à personne, alors ne le répétez pas.
N:L'empereur s'assoit. Pas sur le fauteuil : par terre, sur le bord du tapis, comme quelqu'un qui en a l'habitude.
M:Sais-tu pourquoi tu es ici ?
L:Parce que vous voulez que je parle à un mort. Tout le monde veut ça, quand on leur dit. Après, ils ont peur de ce qu'il répond.
M:…
M:Est-ce qu'il est là ?
L:Qui ?
M:Mon père.
N:Lin regarde derrière lui. Longtemps. Elle regarde aussi dans les coins, parce que les morts aiment bien les coins.
L:Non.
M:Ce n'est pas grave.
L:Vous avez fait une drôle de tête.
M:C'est ma tête.
L:Il y a plein d'autres gens, sinon. Ils sont dans le couloir. Ils ne veulent pas entrer, à cause des papiers collés sur la porte.
M:Combien ?
L:Je ne sais pas compter jusque-là.
N:Il se lève. Sur le seuil, il sort un kaki de sa manche et le pose par terre, sans se retourner.
L:Hé ! Mon frère va venir. Je vous le dis maintenant, comme ça vous ne serez pas surpris.
M:Je l'espère. J'aurais aimé que quelqu'un vienne.`},
{id:'4a',titre:[4,'L’homme-renard'],h:1,place:['foret',[-8.6,-3.9],1.57],but:'Trouve le sentier que personne ne prend',l:'magie1',p:[-2,-4.6],r:3.5,ok:/^(foret|magie|sanctuaire)/,non:'Le maître-renard vit au fond de la grande forêt. Pas par là.',dit:`
A:Une flamme. Avec des yeux.
A:… Elle attend que j'avance.`},
{id:'4b',but:'Suis les petites flammes',l:'magie2',p:[.2,-3.2],r:2.2,dit:`
N:Plus il avance, plus la forêt fait silence. Pas un silence vide. Un silence qui écoute.
A:S'il y a quelqu'un… Je m'appelle Akio. Je suis le fils de Sayo.
N:Une branche craque, très haut. Le sentier, devant lui, semble un peu plus large qu'avant.`},
{id:'4c',but:'Avance jusqu’à l’Arbre-Mère',l:'sanctuaire',p:[-3,-2.3],r:2.6,dit:`
K:Tu respires comme un soufflet de forge. On t'entend depuis le ruisseau.
A:Vous êtes le maître-renard ?
K:J'ai été maître. J'ai été renard. Maintenant je suis ce qui reste quand on ne choisit plus. Kogen. Assieds-toi.
A:Je n'ai pas le temps de m'asseoir ! Ils ont enlevé ma sœur !
K:Et tu vas la reprendre comment ? En grognant ?
A:…
K:Assieds-toi.
N:Il a des mains d'homme, couvertes d'un poil roux. Des oreilles de bête, et un regard de grand-père. Rien en lui n'est tout à fait d'un côté.
K:Tu es le petit de Sayo. Tu as sa façon de montrer les dents pour ne pas pleurer.
A:Tout le monde a connu ma mère, sauf moi.
K:Alors voici ce que personne ne t'a dit. La nuit du massacre, j'étais au palais. On m'a ouvert une petite porte, derrière les cuisines, et on m'a dit : « Courez, maître. » J'ai couru.
K:Je n'ai prévenu personne. Ni les autres, ni tes parents. J'ai couru pendant trois jours, sous ma forme de renard, et quand j'ai voulu redevenir un homme, il était trop tard. Ni l'un, ni l'autre.
A:Ça peut m'arriver ? Rester comme ça ?
K:C'est en train de t'arriver.
A:Qui vous a ouvert la porte ?
K:Plus tard. D'abord, le loup. Il y a trois choses à apprendre, et la première, tu la fais mal depuis ta naissance. Respire.`},
{id:'4d',but:'Première épreuve : le souffle',ep:'souffle',l:'sanctuaire',p:[-3,-2.3],r:3,intro:`
K:Ferme les yeux. Quand la forêt inspire, tu inspires avec elle. Quand elle souffle, tu lâches tout.
K:Ne force pas. Le loup n'est pas ton ennemi : il monte la garde. Montre-lui que la maison est calme.`,avant:'homme',dit:`
N:Quelque chose se desserre, entre les côtes. Comme une main qui lâche un barreau.
A:Mes mains. Ce sont mes mains.
K:Tes mains étaient là tout le temps. C'est toi qui étais parti.
A:C'est tout ? Il suffit de respirer ?
K:C'est tout. Essaie donc un jour où on te prend ta sœur, tu verras si « c'est tout ».
K:Ce n'est que la moitié du chemin. Tu sais fermer la porte. Il faut savoir l'ouvrir, et savoir pourquoi.`},
{id:'4e',noir:'La nuit vient sous les arbres',h:3,place:['sanctuaire',[-1.6,-3.0],-1.6],reste:'h',l:'sanctuaire',t:1,dit:`
A:Il fait nuit. Et je suis… encore moi.
K:Le loup dort. Il a confiance. Profites-en, c'est un sommeil léger.
K:Deuxième leçon. Un homme regarde, un loup écoute. Toi, tu fais les deux, et donc tu fais mal les deux.
K:J'ai quatre amis, dans la clairière d'en bas. De petits esprits, très timides. La nuit, ils s'éteignent, et aucun œil ne les trouve.
A:Alors comment je fais ?
K:Comme elle. Comme ta sœur. Tu te tais, et tu les laisses venir.`},
{id:'4f',but:'Deuxième épreuve : trouve les quatre esprits éteints',regle:'Plus tu approches, plus l’anneau bat vite.',l:'magie2',ep:'ecoute',caches:[['magie2',-3.6,-3.4],['magie2',3.4,-3.3],['magie2',-1.2,-1.0],['magie2',1.5,1.4]],mots:[
`N:Une petite lueur bleue, sous les fougères. Elle sent la pluie.`,
`N:Celle-là tremble. Il s'accroupit, il attend. Elle finit par se poser sur son doigt.`,
`N:Il l'a passée deux fois sans la voir. À la troisième, il a cessé de la chercher.`,
`N:La dernière riait tout bas, depuis le début.`],dit:`
A:Quatre. Je vous ai tous.
N:Ils tournent autour de lui. Et un instant, un seul, il entend autre chose. Très loin. Une voix de petite fille qui chante faux.
A:Lin…
N:Elle chante. Elle est vivante.`},
{id:'4g',but:'Raconte à Kogen ce que tu as entendu',l:'sanctuaire',p:[-3,-2.3],r:2.6,dit:`
A:Je l'ai entendue ! Elle chantait !
K:Ce n'est pas ton oreille qui l'a entendue. C'est le fil qu'il y a entre vous. Il passe par l'endroit où elle entend les morts. Toi, tu n'en as qu'un petit bout.
A:Alors je peux la retrouver.
K:Peut-être. Mais il faut que je te dise qui l'a prise.
K:La petite porte, derrière les cuisines. C'est lui qui me l'a ouverte. Moren.
A:Quoi ?
K:J'étais son précepteur. Douze ans. Je lui ai appris à lire, à nager, à nommer les étoiles. Son père me l'avait confié comme on confie un manteau.
K:Chaque soir, il pliait un oiseau de papier et il le posait devant la porte de son père. Chaque matin, l'oiseau n'y était plus. Et son père ne disait rien.
A:Il les jetait ?
K:Je ne l'ai jamais su. Moren non plus. C'est le genre de chose qu'on n'ose pas demander, et qui fait pousser un tyran.
? Vous avez pitié de lui ! | Pourquoi ne pas l'avoir arrêté ?
1 A:Vous avez pitié de lui ! Il a tué tout le monde !
1 K:J'ai de la pitié pour l'enfant et de l'horreur pour l'homme. Je vis avec les deux. Ça prend de la place.
2 A:Pourquoi vous ne l'avez pas arrêté ?
2 K:Parce que j'ai vu sa colère grandir, et que je me suis dit : « Ça passera. » Retiens cette phrase, petit. C'est la plus lâche que je connaisse.
K:Il ne veut pas de mal à ta sœur. Il veut qu'elle pose une question à sa place. Mais un homme qui attend une réponse depuis vingt ans peut devenir fou quand elle arrive.
A:Il me manque une leçon.
K:La plus longue. Redescends au ruisseau, là où les flammes t'ont trouvé. Cette fois, ce sont elles qui te posent une question.`},
{id:'4g2',but:'Cherche de quoi dîner autour de l’Arbre-Mère',l:'sanctuaire',trouve:[
 {l:'sanctuaire',x:5.75,y:-1.35,c:0,m:'champignons',lib:'Cueillir',dit:`K:Prends les bruns. Les blancs sont pour les gens que je n'aime pas.\nA:Vous en avez déjà servi ?\nK:Une fois. À un percepteur. Il a parlé trois jours avec ses chaussures. Il allait beaucoup mieux, après.`},
 {l:'sanctuaire',x:-2.62,y:-1.83,c:1,m:'radis',lib:'Arracher',dit:`A:Il y a un nom gravé sur ce piquet. « Ren ».\nK:C'est son radis. Ton père est venu planter ça quand tu es né. Il disait qu'un enfant, il faut le nourrir de partout.\nA:Il repousse tout seul ?\nK:Tous les ans. Je n'ai rien à faire. Je crois que c'est lui qui s'en occupe.`}],puis:`
K:Mange. Et pendant que tu as la bouche pleine, écoute.
K:Tu te demandes si ta sœur aurait été prise, si tu avais mieux dormi. Mieux couru. Mieux deviné.
A:… Oui.
K:Moi, je me demande la même chose depuis huit ans. Si j'avais frappé à dix portes au lieu de courir. À une seule porte.
K:Je vais te dire ce que j'ai trouvé, en huit ans de réflexion. Rien. Ce n'est pas une question, c'est une roue. On tourne dedans.
A:Alors qu'est-ce qu'on fait ?
K:On descend de la roue, et on va frapper à la porte suivante.
N:Le radis est un peu piquant. C'est le meilleur radis du monde.`},
{id:'4h',but:'Troisième épreuve : réponds aux flammes',regle:'Regarde les flammes s’allumer, puis touche-les dans le même ordre.',l:'magie1',ep:'ordre',notes:[['magie1',-3.4,-3.6],['magie1',-2.2,-1.9],['magie1',-.2,-1.0],['magie1',-.3,-3.4]],tours:[3,4,5],dit:`
N:La dernière flamme s'incline. Dans sa lumière, il se voit. Un garçon. Un loup. Et personne entre les deux pour demander lequel est le vrai.
A:Je croyais qu'il fallait choisir.
N:Le loup ouvre un œil. Il ne grogne pas. Il attend qu'on l'appelle.`},
{id:'4i',but:'Retourne auprès de Kogen',l:'sanctuaire',p:[-3,-2.3],r:2.6,maitrise:1,dit:`
K:Montre-moi.
A:Quand je veux ?
K:Quand tu veux. Ni quand il fait nuit, ni quand tu as peur. C'est la seule différence entre toi et moi.
N:Akio ferme les yeux. Loup. Il les rouvre. Garçon. Cela ne fait pas plus de bruit qu'une porte bien huilée.
K:…
K:Huit ans que je n'avais pas vu quelqu'un faire ça proprement.
A:Et vous ? Vous ne pouvez plus du tout ?
K:Chaque hiver, le renard prend un peu plus. L'an dernier, j'ai oublié le mot « cuillère » pendant une semaine.
K:J'ai peur, tu vois. Le jour où je serai tout à fait renard, je n'aurai plus de mots. Et un maître sans mots, à quoi ça sert ?
A:Vous m'avez surtout appris à me taire.
K:Ha ! … Ha. Insolent.
K:Les corbeaux sont partis vers l'est, au-dessus de la forêt morte. Aucune bête n'y va. Je ne sais pas ce qu'il y a au bout. Mais un corbeau, ça sème toujours quelque chose.
A:Des plumes.
K:Va. Et prends ceci : si tu dois choisir entre avoir raison et la ramener, ramène-la.`},
// ---------------------------------------------------------------- 5. La piste des corbeaux
{id:'4j',noir:'Au palais, la deuxième nuit',h:3,auto:1,t:1.4,sansA:1,calme:/k_/,l:'k_chambre',place:['k_chambre',[.2,-1.6],0],linA:['k_chambre',-.35,-1.1,1.3],acteurs:[{l:'k_chambre',k:'moren',x:1.05,y:-.7,a:-1.3,s:1.12}],dit:`
M:Est-ce qu'il est là ?
L:Non.
M:Ce n'est pas grave. Tiens.
L:Encore un kaki. Vous savez qu'il existe d'autres fruits ?
M:C'est la saison.
L:Il y a deux bols, ce soir. C'est pour qui, le deuxième ?
M:Pour personne. C'est l'usage.
L:C'est un drôle d'usage. Je peux manger dans le bol de personne ?
N:Il hésite. Il regarde ce bol comme on regarde une porte. Puis il le pousse vers elle, du bout des doigts.
M:Tu tiens ta cuillère comme une pelle.
L:Et vous, vous tenez la vôtre comme un sabre. Chacun son métier.
N:Un bruit très bref sort de l'empereur. Il a l'air aussi étonné qu'elle. Il n'est pas impossible que ce soit un rire.
L:Il était comment, votre papa ?
M:Merveilleux. Tout le monde te le dira.
L:Je ne demande pas à tout le monde.
M:…
M:Il sentait la paille et la fumée. Il rentrait si tard que je reconnaissais ses pas dans mon sommeil. Il s'arrêtait devant ma porte. Chaque soir. Je voyais son ombre, dessous.
L:Et il entrait ?
M:Non. J'attendais. Je me disais : si je fais semblant de dormir, il osera peut-être.
L:Peut-être que lui, il attendait que vous soyez réveillé.
N:La cuillère de Moren reste en l'air. Il la repose très lentement.
M:Dors, maintenant.
L:Vous aussi.
M:Je ne dors pas.
L:Je sais. Je vous entends marcher. Vous faites le tour, et vous vous arrêtez devant la même porte.`},
{id:'5a',titre:[5,'La piste des corbeaux'],h:0,reste:'',place:['foret',[.3,5.2],0],but:'Retourne au village des animaux',ok:/^(foret|riviere|cascade|animaux|a_|mort|terrier|i_(grenouille|loutre|tanuki|ecureuil|lapin|hibou))/,non:'La piste va vers l’est. Pas par là.',l:'animaux',p:[-7.6,-1.6],r:2.4,dit:`
macaque:Tu es seul.
A:Ils l'ont prise. Le soir même.
macaque:… C'est ma faute. Je l'ai laissée parler devant tout le monde. J'étais heureux. On devient imprudent, quand on est heureux.
A:Ce n'est la faute de personne ici.
macaque:On a tenu conseil. La moitié veut se battre, l'autre moitié veut se cacher, et le shiba veut lécher les gardes.
A:Personne ne se bat. Je vais la chercher. Il me faut juste le chemin.
macaque:L'étang, le marché, et puis la forêt morte. Le faucon garde la lisière. Il a vu passer le vol.
macaque:Attends. Passe par le marché, ils t'ont préparé quelque chose. Ne refuse pas. Ils n'ont pas dormi.`},
{id:'5a2',but:'Passe par l’étang, le conseil t’y attend',nq:3,l:'a_etang',quest:[
 {x:3.6,y:.4,rr:2,k:'loutre',dit:`
loutre:Tiens, le frère. Ne fais pas cette tête, tu vas faire tourner l'eau.
A:On m'a dit que vous teniez la main du vieil empereur, quand il est mort.
loutre:Ma grand-mère. Elle disait qu'il avait la main froide, et qu'il regardait la porte. Tout le monde croyait qu'il attendait le ciel.
loutre:Elle, elle pensait qu'il attendait quelqu'un. Mais il y avait tellement de monde, dans cette pièce. On n'a pas pensé à s'écarter.
A:…
loutre:C'est bête, hein ? Il suffisait de s'écarter.`},
 {x:9.4,y:-2.2,rr:2,k:'tanuki',dit:`
tanuki:Je t'aurais bien accompagné. Mais je me suis regardé dans l'étang, et j'ai vu quelqu'un de très raisonnable.
A:Ce n'est rien. C'est mieux si j'y vais seul.
tanuki:Je sais faire une chose. Une seule. Écoute : si tu croises des gardes, ne te cache pas derrière quelque chose. Cache-toi derrière leur habitude.
A:Ça veut dire quoi ?
tanuki:Un garde fait dix mille fois le même tour. À la fin, il ne regarde plus le chemin : il regarde son souper. Marche dans son dos, au même pas que lui. C'est tout l'art du tanuki.`},
 {x:6.4,y:4.4,rr:2.6,k:'hibou',dit:`
hibou:Hou… J'ai cherché, dans mes livres. Un don comme celui de ta sœur, on l'appelait « la porte entrouverte ».
A:C'est dangereux, pour elle ?
hibou:Une porte entrouverte laisse passer le froid. Mais aussi la lumière. Tout dépend de qui se tient à côté.
A:Il y a un remède ?
hibou:Un remède à quoi ? Ce n'est pas elle qui est cassée, petit. C'est tout ce qu'il y a autour.`},
 {x:-3.2,y:-.6,rr:2,k:'grenouille',dit:`
grenouille:Il va pleuvoir. Je le dis pour te rassurer : sous la pluie, les corbeaux volent bas et de mauvaise humeur.
A:Ça ne me rassure pas.
grenouille:Non, hein ? Je m'en suis rendu compte en le disant.`}]},
{id:'5b',but:'Passe au marché des animaux',nq:3,l:'a_marche',quest:[
 {x:-9.3,y:1.05,rr:2,k:'grenouille',dit:`
grenouille:Tiens. Une gourde. L'eau de l'étang, filtrée trois fois. Par moi. Ne demande pas comment.
A:Merci.
grenouille:Mon rêve du train… Je l'ai refait. Cette fois, tu étais assis à la fenêtre. Tu avais l'air bien.`},
 {x:5.6,y:1.75,rr:2.2,k:'brebis',dit:`
brebis:L'écharpe rose. Je l'avais commencée pour la petite. Deux trous pour les oreilles.
A:Elle va l'adorer.
brebis:Alors tu n'as pas le choix : il faut que tu la lui donnes toi-même.`},
 {x:-1.9,y:2.6,rr:2.4,k:'panda',dit:`
panda:Assieds-toi. Mange.
A:Je n'ai pas…
panda:Je sais. Mange debout, alors. Mais mange.
N:C'est un gâteau de riz encore tiède. Il ne savait pas qu'il avait si faim.
panda:Voilà. On ne sauve personne le ventre vide. C'est une phrase de ton père.`},
 {x:9.5,y:1.05,rr:2,k:'renard',dit:`
renard:Kogen va bien ?
A:Il oublie des mots.
renard:Ah. Mon grand-père aussi. À la fin, il ne disait plus rien du tout. Et tu sais quoi ? C'était le meilleur moment de la journée, s'asseoir à côté de lui.
renard:Dis-lui ça. Il fera semblant de ne pas comprendre.`}]},
{id:'5c',but:'Parle au faucon, à l’entrée de la forêt morte',ht:['mort1',3],l:'mort1',p:[-7.0,-3.2],r:2.3,dit:`
faucon:Quarante paires d'ailes, il y a deux nuits. Une petite tache rose au milieu.
A:Elle allait bien ?
faucon:Elle leur faisait la conversation.
hibou:Hou… Une chose, louveteau. Ils sont passés quarante. Le lendemain, un seul est revenu. Un petit. Il vole mal. Il ne sort plus du bois.
A:Un corbeau, tout seul ?
faucon:Il sème des plumes. Exprès. Comme s'il voulait qu'on le trouve, et pas qu'on le trouve. Les jeunes sont comme ça.`},
{id:'5d',but:'Suis les plumes noires',l:'mort1',trouve:[
 {l:'mort1',x:-3.2,y:-3.4,m:'plume',lib:'Examiner',dit:`A:Plantée toute droite. Comme chez nous.`},
 {l:'mort1',x:.7,y:-2.7,m:'plume',lib:'Examiner',dit:`A:Il y a une tache, sur celle-là. Du sang. Il est blessé.`},
 {l:'mort1',x:4.9,y:-3.1,m:'plume',lib:'Examiner',dit:`A:Des petits pas. Les mêmes qu'autour de la maison. C'est lui. C'est lui qui a planté la première.`}]},
{id:'5d2',but:'Deviens loup, et suis l’odeur avec ton flair',l:'mort1',p:[-.1,-1.5],r:1.5,odeur:{l:'mort1',x:-.1,y:-1.3,c:'#a06bff',t:'Une odeur de mousse et de pluie. Et très loin dessous, de la peur.'},dit:`
A:Cette odeur… Je l'ai déjà sentie, dans la grande forêt. C'est un gardien.
N:Rien ne bouge. Puis, sous le vieux portique, le noir se met à respirer.
A:Non. Tu n'es pas comme ça. Vous êtes ronds, et doux, et de toutes les couleurs…
N:Quelque chose ouvre les yeux. Ils ne reconnaissent personne.
A:Qu'est-ce qu'ils t'ont fait ?`},
{id:'5d3',but:'Calme l’ombre du gardien',l:'mort1',ep:'combat',combat:{x:-.1,y:-.3,ici:[1.2,-3.6],arene:{x:.9,y:-2.75,rx:5.1,ry:2.5}},dit:`
N:La couleur revient d'un seul coup, comme quand on se souvient d'un mot. Autour de lui, pour la première fois depuis huit ans, l'herbe sort de terre.
A:Te voilà.
N:Le gardien pose son front contre le genou d'Akio. Il sent la mousse, et la pluie.
A:Tu gardais ceux qui sont tombés ici. Et personne n'est venu te relever. C'est ça ?
N:Un ronronnement très grave, qu'on entend surtout avec les côtes.
A:Alors les ombres… c'est vous. Tous ceux qu'on a laissés seuls.
N:Une lueur violette glisse de sa fourrure, et s'enroule autour du poignet d'Akio.`,puis:`
N:Le voile du gardien : pendant quelques secondes, plus personne ne peut voir Akio. Il servira quand il y aura des gardes.`},
{id:'5e',but:'Approche-toi du corbeau blessé',l:'mort1',p:[8.4,-3.4],r:2.0,acteurs:[{l:'mort1',k:'hane',x:8.4,y:-2.9,a:-.4,bas:2}],dit:`
N:Un jeune corbeau, adossé à la vieille lanterne. Pas d'armure : une vieille tunique rapiécée, trop grande pour lui, et une plume claire plantée dans ses cheveux.
H:N'approche pas ! J'ai une lame !
A:Elle est à côté de toi, ta lame.
H:… Je sais où elle est.
A:C'est toi qui mets des plumes devant chez les gens ?
H:Tu les as vues ?! Alors pourquoi vous n'êtes pas PARTIS ?
A:Partis ?
H:Une plume devant la porte ! Toute droite ! Ça veut dire « cette maison est repérée, fuyez » ! Tout le monde sait ça !
A:Tout le monde chez les corbeaux.
H:…
H:Je l'ai plantée deux fois. J'ai même fait une ligne, pour vous montrer par où. Je croyais que vous aviez compris. Je croyais que vous restiez par courage.
A:On croyait que c'était une menace.
N:Il a l'âge d'Akio. Un peu moins, peut-être. Son aile gauche pend, et il essaie de ne pas la regarder.
? L'aider | Le faire parler d'abord
1 A:Montre ton aile.
1 H:Pourquoi tu ferais ça ?
1 A:Parce qu'elle est cassée.
2 A:Où est ma sœur ? Réponds, et après je regarde ton aile.
2 H:Au palais. Elle va bien. Je te jure qu'elle va bien. Tu n'es pas obligé de me soigner.
2 A:Je sais. Donne.
N:Le ruban de Lin fait trois fois le tour de l'aile. Il tient bon.
H:Je m'appelle Hane. C'est moi qui l'ai entendue.
A:Quoi ?
H:Ta sœur. Au bord de l'eau, la première nuit. J'étais de garde. Un corbeau, ça répète. On nous élève pour ça. J'ai entendu une petite fille parler à quelqu'un qui n'était pas là, et je l'ai répété.
H:Et la même nuit, j'ai planté la plume. Parce que j'avais honte. Mais j'avais déjà répété.
A:…
H:Tu peux me frapper. J'y ai droit.
A:Lève-toi. Tu connais la route.`},
{id:'5e2',noir:'Un petit feu, entre deux arbres morts',l:'mort1',place:['mort1',[7.5,-3.6],1.0],auto:1,t:1.2,feux:[['mort1',8.1,-3.9]],acteurs:[{l:'mort1',k:'hane',x:8.9,y:-3.1,a:-.9,bas:2}],dit:`
H:Tu as fait ce bandage ? C'est bien serré.
A:Lin se casse quelque chose toutes les semaines. J'ai de l'entraînement.
H:Elle m'a parlé, pendant le vol. J'avais… Disons que je n'aime pas beaucoup la hauteur.
A:Tu es un corbeau.
H:Je sais ce que je suis ! J'ai le vertige, voilà. Depuis toujours. Je ferme un œil. Les autres croient que je vise.
A:Ha.
H:Ne ris pas.
A:Je ne ris pas. Lin n'a pas ri non plus, je parie.
H:Non. Elle m'a dit de regarder l'horizon, et de penser à quelque chose de plat. « Une crêpe », elle a dit. J'ai pensé à une crêpe pendant quatre heures.
N:Le bois mort brûle sans fumée. Loin, quelque chose qui n'est peut-être pas du vent.
A:C'est comment, chez vous ?
H:Propre. On a des lits, du riz deux fois par jour. Personne ne nous frappe. On chantait, avant, à ce qu'il paraît. Il y a une salle où il reste des tambours.
H:Ibara dit qu'un corbeau qui chante attire l'attention. Alors on répète. C'est moins risqué.
? Tu te souviens d'une chanson ? | Pourquoi être revenu, seul ?
1 A:Tu en connais une, de ces chansons ?
1 H:Le début. « Belle nuit, belle nuit, nous rentrons… » Après, je ne sais plus. C'est pour ça qu'on se dit « belle nuit », je crois. C'est ce qui reste.
1 A:Nous aussi, on en a une avec un trou au milieu.
2 A:Pourquoi tu es revenu tout seul ?
2 H:Je n'arrivais plus à replier mes ailes. Je t'assure. Chaque fois que je fermais les yeux, je voyais ton ruban, sur la rive.
2 H:Alors j'ai volé dans l'autre sens. Avec les deux yeux ouverts. Et j'ai percuté un arbre.
H:Akio. Si on la ramène… tu crois qu'elle voudra bien me parler ?
A:Elle parle aux morts, aux moineaux et aux théières. Tu as tes chances.`},
{id:'5f',but:'Traverse la forêt morte avec Hane',cie:1,l:'mort2',p:[-7.4,-4.1],r:2.6,dit:`
A:Ibara a dit que je ne devais pas dire « hybride » devant ses soldats.
H:Elle a raison. Ça fait mal.
H:On était les premiers sur la liste, tu sais. Le peuple corbeau. Hommes le jour, oiseaux la nuit. Le nouvel empereur est venu voir Ibara, et il lui a dit : « Vous volez, vous voyez la nuit. Servez-moi, et vous vivrez. »
A:Et elle a dit oui.
H:Elle avait quatre cents enfants derrière elle. J'avais six ans, j'étais accroché à sa cape. Elle a dit oui.
H:Alors on a volé. Et on a montré les maisons des autres.
A:La nôtre aussi ?
H:J'étais petit. Mais oui. Sûrement.
N:Ils marchent un moment sans rien dire. Le bois mort ne craque même pas.
H:Je ne te demande pas de ne pas m'en vouloir.
A:Tant mieux. Je n'ai pas encore décidé.
H:Voilà le cimetière des lanternes. Je ne peux pas aller plus loin. Chaque fois qu'un corbeau essaie, le brouillard se ferme.
A:Pourquoi ?
H:À ton avis ? Regarde les noms.`},
{id:'5g',but:'Allume les lanternes des morts',regle:'Porte la flamme de lanterne en lanterne avant qu’elle ne s’éteigne.',cie:1,l:'mort2',ep:'flamme',temps:11,stele:[
 ['mort2',-5.0,-3.9,'« Tomi, tisserande. Elle riait en dormant. »'],['mort2',-2.2,-4.6,'« Goro et ses trois fils. »'],['mort2',.6,-3.1,'« Une petite fille aux oreilles de chat. On n’a pas su son nom. »'],['mort2',3.0,-4.4,'« Maître Ueda, qui apprenait à lire à tous, même aux chèvres. »'],['mort2',5.6,-3.6,'« À ceux qu’on n’a pas pu enterrer. »'],['mort2',8.4,-4.2,'« Ren, pêcheur. Sayo, sa louve. »']],dit:`
A:…
A:Ren, pêcheur. Sayo, sa louve.
H:C'est…
A:Oui.
N:Il reste là. La flamme ne tremble pas. Le brouillard, lui, recule d'un pas, puis d'un autre.
H:Qui a gravé tout ça ? Plus personne ne vient, ici.
A:Quelqu'un qui savait les noms. Quelqu'un qui aime les lanternes.
H:Akio. Le brouillard s'ouvre. Il s'ouvre pour toi.
H:Moi, je vais passer par-dessus. Ton ruban tient bien, je peux planer un peu. Il y a une grande porte noire, de l'autre côté de la ville. C'est le palais. Je t'y attendrai.
A:Il y a une ville ?
H:On la voit d'en haut. Vide. Il n'y a jamais personne. On dit qu'il ne faut pas s'y poser.`},
// ---------------------------------------------------------------- 6. La ville que personne ne connaît
{id:'5h',cie:0,noir:'Au palais, la troisième nuit',h:3,auto:1,t:1.4,sansA:1,calme:/k_/,l:'k_chambre',place:['k_chambre',[.2,-1.6],0],linA:['k_chambre',-.35,-1.1,1.3],acteurs:[{l:'k_chambre',k:'corbeau_chef',x:1.1,y:-.7,a:-1.3,s:1.2}],dit:`
I:Il ne viendra pas tout de suite. Il est dans la salle des cartes. Je monte la garde.
L:Vous pouvez la monter assise.
I:Non.
L:Vous avez mal à l'épaule.
I:Un peu d'humidité.
L:Le monsieur dit que vous dites toujours ça.
I:…
I:Comment est-il ?
L:Grand. Il a une cicatrice là, sur le menton. Il sourit d'un seul côté.
N:La hallebarde tape une fois contre le sol. C'est le seul bruit que fait la générale.
L:Vous voulez que je lui dise quelque chose ?
I:Non.
I:…
I:Demande-lui s'il a eu froid.
L:Il dit que non. Il dit que c'est vous qui dormez sans couverture depuis huit ans, et que c'est ridicule.
N:La générale Ibara, chef des corbeaux, se tourne vers le mur. Elle y reste un long moment.
L:Pourquoi vous lui obéissez, à l'empereur ?
I:Parce qu'il tient ses promesses. Il a dit que mes enfants vivraient. Ils vivent.
L:Hane ne vit pas beaucoup. Il fait juste attention.
I:Tu parles trop, pour quelqu'un de ta taille.
L:C'est mon frère qui dit ça, d'habitude.
I:Il viendra, ton frère ?
L:Oui.
I:Il ne passera pas la porte.
L:Ça dépend. Qui monte la garde ?
N:Ibara ne répond pas. Mais quand elle sort, elle laisse sa cape sur l'épaule de la petite. Et pour la première fois depuis très longtemps, elle a froid.`},
{id:'6a',titre:[6,'La ville que personne ne connaît'],h:1,place:['mort2',[8.8,-4.2],1.57],but:'Entre dans la ville au bout de la brume',cie:0,ok:/^(mort2|fantomes|f_|abandon|palais)/,non:'Pas de retour en arrière. Lin est devant.',l:'fantomes',p:[-10.5,-1.4],r:3,dit:`
A:Une ville. Une vraie ville.
A:Il y a quelqu'un ?
N:Le vent tourne une page, quelque part. Des herbes poussent entre les pavés. Les portes sont ouvertes, comme si tout le monde venait de sortir.`},
{id:'6b',but:'Cherche qui vivait ici',l:'fantomes',trouve:[
 {l:'fantomes',x:-5,y:-.5,m:'bol',lib:'Examiner',dit:`A:Un bol, avec un trou rebouché à la laque et à l'or.\nA:« Ce qui a été cassé n'a pas à se cacher. » Le potier du bourg dit la même chose.`},
 {l:'fantomes',x:3.1,y:-.6,m:'etoffe',lib:'Examiner',dit:`A:Un bonnet d'enfant. Il y a deux trous, en haut. Ourlés avec soin.\nA:Pour laisser passer des oreilles.`},
 {l:'fantomes',x:7.2,y:-.4,m:'peigne',lib:'Examiner',dit:`A:Un peigne de buis. Le même que le mien. La même encoche, la même main qui l'a taillé.\nA:C'est ici. C'est ici qu'ils sont venus. Tous ceux qu'on a tués.`}],puis:`
A:« Une ville où il ne fait jamais jour. » C'est ce qu'elle a dit, la dame de la rivière.
A:Alors il faut que j'attende la nuit.`},
{id:'6c',but:'Assieds-toi au pied des marches et attends la nuit',l:'fantomes',trouve:[{l:'fantomes',x:0,y:-.6,m:'',lib:'Attendre la nuit',dit:`
N:Il s'assoit. Le soleil descend derrière les toits, sans se presser.
N:Et au moment exact où il disparaît, une fenêtre s'allume.`}],fx:'nuit'},
{id:'6d',but:'Regarde…',auto:1,t:2.6,h:3,l:'fantomes',dit:`
N:Puis dix. Puis mille.
A:Ils sont… là. Ils étaient là tout le temps.
A:Des oreilles. Des queues. Des gens qui portent du pain, qui se disputent, qui rient.
A:Lin. Tu les voyais. Tous les soirs, tu les voyais, et je te disais de dormir.`},
{id:'6e',but:'Parle au maître des lumières',l:'fantomes',p:[3.15,.35],r:2.3,dit:`
O:Doucement avec les lampadaires, ils sont chatouilleux.
O:Ah. Un vivant. Ça faisait longtemps. Tu as de la boue sur les sandales. Personne n'a de boue, ici.
A:Vous êtes qui ?
O:Celui qui allume. De mon vivant, j'allumais le bourg. J'ai gardé l'habitude.
A:C'est vous, les lanternes, dans la forêt morte ?
O:Il faut bien que quelqu'un écrive les noms. Un mort sans nom, ça erre. Un mort avec une lanterne, ça rentre le soir.
A:Ils ont tous été tués la même nuit ?
O:Presque tous. Ils ont marché jusqu'ici ensemble. Ils ne savaient pas où aller, alors ils ont fait ce qu'ils savaient faire : ils ont ouvert des boutiques.
A:Je cherche mes parents. Ren et Sayo.
O:…
O:Tu as le nez de l'un et le sale caractère de l'autre. J'aurais dû voir.
O:On ne cherche pas un mort, petit. On l'appelle. Et on ne l'appelle pas par son nom : tout le monde connaît son nom. On l'appelle par ce qu'il aimait.
A:Je ne sais pas ce qu'ils aimaient. J'avais huit ans.
O:Alors demande à la ville. Les quais, la grande rue, la maison au volet fendu. Il reste toujours un peu d'eux dans ce qu'ils ont touché.`},
{id:'6e2',but:'Retrouve ceux dont tu as allumé la lanterne',ok:/^(mort2|fantomes|f_(?!gare|train)|abandon|palais)/,l:'f_rue',acteurs:[{l:'fantomes',k:'servante',x:-4.4,y:-1.5,a:.6,f:1},{l:'f_rue',k:'bucheron',x:-1.6,y:-2.2,a:.5,f:1},{l:'f_rue',k:'ancien',x:1.9,y:3.6,a:-.5,f:1},{l:'f_quais',k:'mika',x:-1.1,y:-1.8,a:.2,f:.9,s:.86}],trouve:[
 {l:'fantomes',x:-4.4,y:-1.5,m:'',lib:'Parler',dit:`
T:C'est toi qui as rallumé ma lanterne ? J'ai senti la chaleur d'ici. Là, entre les épaules.
A:Vous êtes Tomi. « Elle riait en dormant. »
T:Ha ! Il a gravé ça ? Le vieux filou. Mon mari s'en plaignait assez.
T:Je tisse encore, tu sais. Le fil ne pèse rien, ici. J'ai fait des bonnets pour toute la rue. Avec des trous, bien sûr.
A:Mes parents vivent ici ?
T:Ils descendent la rue tous les soirs. Lui devant, elle derrière, et au bout de dix pas c'est le contraire. Ils se disputent pour savoir lequel de vous deux a le plus grandi.`},
 {l:'f_rue',x:-1.6,y:-2.2,m:'',lib:'Parler',dit:`
J:Attention la tête ! … Ah non, c'est vrai. Ça passe à travers.
A:Goro. « Et ses trois fils. »
J:Ils sont là-haut, sur le toit. Ils réparent. Je leur dis que la pluie ne mouille plus personne, mais ils ont besoin d'occuper leurs mains.
J:Je vais te dire une chose que j'ai apprise trop tard. La nuit où ils sont venus, j'ai pris ma hache. J'ai cru que c'était ça, protéger.
J:Si c'était à refaire, je prendrais les petits par la main et je courrais. Il n'y a pas de honte à courir.
A:Un maître que je connais aurait besoin d'entendre ça.
J:Alors dis-le-lui de ma part. De la part d'un qui n'a pas couru.`},
 {l:'f_rue',x:1.9,y:3.6,m:'',lib:'Parler',dit:`
U:Tiens-toi droit, et dis-moi combien font sept fois huit.
A:Euh… Cinquante-six.
U:Bien. Tu es le fils de Ren. Lui, il disait « beaucoup ».
U:J'apprenais à lire à tout le monde. Aux enfants des hommes, aux enfants des bêtes, et à une chèvre, qui a mangé trois livres mais qui en a retenu un.
A:Vous avez connu Moren ?
U:Il venait écouter sous ma fenêtre. Il n'osait pas entrer. Un jour j'ai laissé une chaise vide, près de la porte. Il est resté dehors, à côté de la chaise.
U:On me demande souvent si je le hais. Je suis un vieux professeur : je compte mes erreurs avant celles des autres. J'aurais dû sortir et m'asseoir dehors, moi aussi.`},
 {l:'f_quais',x:-1.1,y:-1.8,m:'',lib:'Parler',dit:`
Z:Tu me vois ?
A:Oui. Je te vois très bien.
Z:Personne ne sait comment je m'appelle. Le monsieur des lanternes m'a demandé, mais j'ai oublié. J'étais trop petite. Je crois que ça commence comme « miel ».
A:Ta lanterne est allumée. Je l'ai allumée moi-même.
Z:C'est gentil. Mais c'est une lanterne sans nom. On ne peut pas rentrer, avec une lanterne sans nom. On tourne autour.
? Je trouverai ton nom | Tu veux qu'on t'en donne un ?
1 A:Je trouverai ton nom. Quelqu'un doit bien le savoir.
1 Z:Tu promets ? Les grands promettent tout le temps.
1 A:Je ne suis pas encore grand. Alors ça compte.
2 A:Tu veux qu'on t'en trouve un nouveau ?
2 Z:Non. Je veux le mien.
2 A:… Oui. Tu as raison. Alors je vais le chercher.
Z:Il y a quelqu'un qui le sait. Je l'entends, la nuit, qui le dit. Il le dit très doucement, comme si ça lui faisait mal. Ça vient du grand palais noir.`}]},
{id:'6f',but:'Retrouve trois choses que tes parents aimaient',l:'f_rue',trouve:[
 {l:'f_quais',x:4.2,y:-1.2,m:'poisson',lib:'Regarder',dit:`
N:Un panier de pêcheur, au bord de l'eau noire. Les poissons dedans sont en lumière.
N:Sur l'anse, des encoches. Une par jour. Et une plus grande, avec deux mots gravés : « Lin. Trois kilos. »
A:Il pesait Lin dans le panier à poissons.
N:Il rit. Ça lui fait mal, et ça lui fait du bien, au même endroit.`},
 {l:'f_rue',x:-2.6,y:3.2,m:'lanterne',lib:'Regarder',dit:`
N:Une lanterne pend toute seule devant une échoppe de nouilles. Quelqu'un a écrit dessus, d'une griffe appliquée : « Ne pas danser sur les tables. »
N:Et en dessous, de la même griffe : « Sauf ce soir. »
A:Maman.`},
 {l:'abandon',x:1.0,y:-1.9,m:'bol',lib:'Regarder',dit:`
N:C'est leur maison. Pas une maison qui ressemble. La leur. Le même feu, la même poutre, le même plancher qui grince au même endroit.
N:Quatre bols sont posés par terre. Deux grands, deux petits. Ils sont propres. On les lave encore.
A:Ils mettent la table pour nous.
A:Tous les soirs, ils mettent la table pour nous.`}]},
{id:'6g',but:'Monte au grand palais des lanternes',l:'palais',p:[0,-2.1],r:1.3,esprits:1,acteurs:[{l:'palais',k:'ren',x:-.55,y:-.62,a:.15,s:1.06,f:.72},{l:'palais',k:'sayo',x:.50,y:-.62,a:-.15,f:.72}],ames:[['palais',0,-.5]],dit:`
N:La foule s'écarte. Au fond de la salle, deux personnes se tiennent debout, très près l'une de l'autre, comme des gens qui n'osent pas y croire.
S:Ren. Ren, dis-moi que tu le vois aussi.
P:Je le vois.
N:Lui, un chapeau de paille dans le dos et une barbe de trois jours. Elle, des oreilles de louve sous un foulard, et un panier de fleurs qui ne fanent plus.
A:…
P:Tu es grand.
A:Papa.
S:Viens là. Viens là tout de suite. Je ne peux pas te serrer, je passe à travers, je m'en fiche, viens là.
N:Il n'y a rien. Un peu de froid, une odeur de rivière. Et pourtant ses épaules se souviennent.
A:C'était toi. La dame au bord de l'eau.
S:Toutes les nuits. Je ne pouvais pas lui dire qui j'étais. Une mère morte, à huit ans, on la suit. N'importe où. Je ne voulais pas qu'elle me suive.
S:Et puis j'ai vu les corbeaux, et j'ai crié. Je l'ai appelée vers l'eau, et c'est là qu'ils l'attendaient. C'est moi qui…
P:Sayo.
S:C'est moi qui l'ai jetée dans leurs pattes, Ren !
A:Non. Maman, non. Ils seraient venus à la maison. Ils savaient.
S:…
P:Il a raison. Écoute ton fils. Il parle comme toi quand tu es calme. Ça n'arrive pas souvent, mais c'est joli.
A:Je n'ai pas su la protéger. C'était la seule chose que j'avais à faire.
P:Regarde-moi. Tu avais huit ans, et elle était un bébé. Tu l'as nourrie, tu l'as lavée, tu lui as appris à se moquer de toi. Ça s'appelle un père, ce que tu as fait. Et ce n'était pas ton travail.
P:Le nôtre, c'était de rester. On n'a pas pu. Pardonne-nous.
? Il n'y a rien à pardonner | J'étais en colère contre vous
1 A:Il n'y a rien à pardonner.
1 S:Si. Mais c'est gentil de le dire.
2 A:J'étais en colère. Longtemps. Contre vous. Pas contre Moren : contre vous, parce que vous n'étiez pas là.
2 P:Bien. C'est bien. Il fallait que quelqu'un l'entende. Ça ne pouvait être que nous.
S:Tu as gardé mon peigne.
A:Une vieille dame du bourg l'a gardé. Pendant huit ans.
S:Ume ! Cette vieille bourrique. Dis-lui que je danse encore.`},
{id:'6h',but:'Demande à tes parents comment ramener Lin',auto:1,t:.5,l:'palais',esprits:1,acteurs:[{l:'palais',k:'ren',x:-.55,y:-.62,a:.15,s:1.06,f:.72},{l:'palais',k:'sayo',x:.50,y:-.62,a:-.15,f:.72}],ames:[['palais',0,-.5]],dit:`
A:Moren veut qu'elle parle à son père. C'est pour ça qu'il l'a prise.
P:Alors il n'aura rien. Aren ne répond pas.
A:Il est ici ? Le vieil empereur ?
S:Il est venu avec nous. Le dernier de la file. Personne ne lui parle, et il ne parle à personne. On lui doit tout, et on lui en veut. C'est compliqué, les morts.
P:Il ne vit pas dans la ville. Il a pris le train.
A:Le train ?
P:La nuit, il part de la gare, en haut de la rue. Il traverse la mer et il va jusqu'à l'arbre. C'est là qu'on monte, quand on n'attend plus rien.
S:Lui, il est assis au pied depuis douze ans. Il ne monte pas, il ne revient pas.
A:Il attend quelque chose.
S:Comme nous.
A:Si je rapporte une réponse à Moren… la vraie… il n'aura plus besoin de Lin.
P:Ou il t'enfermera aussi.
S:Ren. Il est déjà debout.
P:Je vois bien qu'il est debout. C'est ton fils.`},
{id:'6i',but:'Prends le train des âmes, à la gare',ok:/^(fantomes|f_|abandon|palais|arbre)/,non:'Le train part de la gare, au bout de la grande rue.',l:'f_train',vers:'f_gare',pv:[2.0,-.2],t:3,dit:`
N:Le quai s'éloigne. La mer vient jusqu'aux rails, toute plate, avec les étoiles dedans.
A:Lin aurait collé son nez à la vitre.
N:En face de lui, un vieux monsieur transparent lui tend une moitié de mandarine. Elle ne pèse rien. Il la prend quand même, et il dit merci.
A:Une grenouille m'avait vu ici. En rêve. Elle a dit que j'avais l'air bien.
N:C'est vrai, d'ailleurs. Ça ne durera pas. Mais c'est vrai.`},
{id:'6j',but:'Descends et cherche le vieil empereur, au pied de l’arbre',l:'arbre2',p:[2.9,-1.5],r:2.3,acteurs:[{l:'arbre2',k:'aren',x:3.0,y:-.5,a:-.3,f:.93}],dit:`
E:Tu es vivant. Tu t'es trompé de train, mon garçon.
A:Vous êtes Aren. L'empereur du partage.
E:Ce nom-là me fait honte. Assieds-toi, ou va-t'en, mais ne reste pas debout devant moi. Je ne suis plus l'empereur de personne.
A:Votre fils a tué mes parents.
E:Je sais.
E:Je connais tous les noms. Je me les dis, le soir. Il y en a trois cent douze.
A:Il a pris ma sœur. Il veut qu'elle vous pose une question.
E:Je sais aussi laquelle. Je l'entends d'ici. Toutes les nuits. « Pourquoi pas moi ? »
A:Et vous ne répondez pas.
E:Qu'est-ce que tu veux que je réponde ? Que j'avais du travail ?
? Dites-lui la vérité | Vous lui devez bien ça
1 A:La vérité. Même moche.
2 A:Vous lui devez une réponse. Et à nous aussi, vous nous en devez une.
E:…
E:J'ai aimé des milliers de gens. J'étais doué pour ça. Un peuple, c'est facile à aimer : il t'applaudit, et le soir il rentre chez lui.
E:Un enfant, il t'attend derrière la porte. Il te regarde vraiment. Il voit quand tu fais semblant.
E:J'avais peur de lui. Voilà. Le grand Aren avait peur d'un petit garçon de six ans. Alors je rentrais tard.
A:Et les oiseaux ?
E:Qui t'a parlé des oiseaux ?
A:Son maître. Il en pliait un tous les soirs. Il croit que vous les jetiez.
N:Le vieil homme ouvre son manteau. Dedans, rangés par centaines, aile contre aile, il y a des oiseaux de papier.
E:Quatre cent douze. Je les ai tous gardés. Je les sortais la nuit, quand il dormait. Je ne le lui ai jamais dit.
A:Pourquoi ?!
E:Parce qu'il aurait fallu lui dire le reste.
N:Il en choisit un. Le plus petit, le plus mal plié. Et celui-là, quand Akio le prend, pèse vraiment quelque chose.
E:C'est le premier. Il avait écrit dedans. Ne l'ouvre pas : c'est à lui.
E:Dis-lui que je viendrai. Si ta sœur m'appelle, cette fois, je viendrai. Tu as ma parole. Elle ne vaut pas cher, mais c'est tout ce qui me reste.`},
{id:'6k',but:'Reprends le train vers la ville',l:'f_gare',vers:'arbre',pv:[-12,-1.5],p:[2,-1.8],r:6,t:1,acteurs:[{l:'f_gare',k:'ren',x:.55,y:-1.9,a:.8,s:1.06,f:.72},{l:'f_gare',k:'sayo',x:-.35,y:-2.1,a:.8,f:.72}],esprits:1,dit:`
S:Tu l'as vu. Ça se voit : tu as sa tristesse sur les manches.
A:Il viendra.
P:Le palais est au bout de ce quai. Nous, on s'arrête ici. Les morts n'entrent pas chez Moren. Il a mis des sceaux partout. Pour qu'ils ne reviennent pas.
A:Il en a fait mettre, et après il a cherché quelqu'un pour leur parler ?
P:Les gens sont comme ça. Ils ferment à clé et ils écoutent à la porte.
S:Akio. Quand tu la verras… ne lui dis pas que la dame, c'était moi.
? Elle a le droit de savoir | D'accord
1 A:Si. Elle a le droit. Elle est plus solide que nous deux.
1 S:… Elle tient ça de toi.
2 A:D'accord. Mais elle le sait déjà, Maman. Elle sait toujours tout avant moi.
2 S:Oui. Oui, c'est bien possible.
P:File. L'aube n'attend pas. Et tiens-toi droit, tu ressembles à un point d'interrogation.`},
// ---------------------------------------------------------------- 7. Le palais
{id:'6l',noir:'Au palais, la quatrième nuit',h:3,auto:1,t:1.4,sansA:1,calme:/k_/,l:'k_chambre',place:['k_chambre',[.2,-1.6],0],linA:['k_chambre',-.35,-1.1,1.3],acteurs:[{l:'k_chambre',k:'moren',x:1.05,y:-.7,a:-1.3,s:1.12}],dit:`
M:Est-ce qu'il est là ?
L:Non.
M:Ce n'est pas grave.
L:Si. C'est grave. Vous le dites tous les soirs, et tous les soirs c'est grave.
M:…
L:Vous voulez lui demander quoi, au juste ?
M:Une seule chose. Trois mots.
L:Il ne viendra pas pour trois mots. Les morts, il faut leur tendre quelque chose. Un bol, une chanson. Quelque chose qu'ils aimaient. Il aimait quoi ?
M:La table. Le bruit. Les loutres. Les gens.
L:Et vous ?
N:Il ouvre la bouche. Rien ne sort. C'est peut-être la première fois qu'on le lui demande dans ce sens-là.
M:Je pliais des oiseaux. En papier. Je les posais devant sa porte. Je ne sais pas s'il les aimait. Ils disparaissaient.
L:Vous pouvez m'en faire un ?
M:Je ne sais plus.
L:Essayez.
N:Il prend une feuille, sur la table. Ses mains se souviennent mieux que lui. Une aile, l'autre, le bec. L'oiseau est parfait, et Moren le regarde comme s'il allait le mordre.
L:Il est beau. Vous en avez fait beaucoup ?
M:Un par soir. Quatre cent douze.
L:Et il n'a jamais rien dit ?
M:Jamais.
L:Peut-être qu'il ne savait pas quoi dire. Il y a des grands comme ça. Ils savent parler à tout le monde, sauf à ceux qui comptent.
N:Dehors, très loin derrière les murs, un train siffle. L'empereur tourne la tête. Lin, elle, sourit.
L:Ça, c'est mon frère.
M:Comment le sais-tu ?
L:Il est toujours en retard.`},
{id:'7a',titre:[7,'Le palais'],h:2,place:['f_gare',[8.5,-3.2],1.57],but:'Retrouve Hane devant la grande porte',ok:/^(f_gare|k_porte)/,non:'Hane t’attend dehors, près de la porte.',l:'k_porte',p:[-8.6,-3.6],r:2.6,calme:/k_porte/,reste:'h',acteurs:[{l:'k_porte',k:'hane',x:-7.9,y:-2.9,a:-.6},{l:'k_porte',k:'lancier',x:-2.25,y:6.7,a:.12,s:1.14},{l:'k_porte',k:'cornu',x:2.25,y:6.7,a:-.12,s:1.14}],dit:`
H:Psst. Ici.
A:Hane ? Il fait encore jour, et tu as gardé ton bec ?
H:Depuis que j'ai désobéi, je n'arrive plus à remettre ma tête d'homme. Je crois surtout que je n'en ai plus envie.
A:Et les gardes ?
H:Ils voient un gamin qui balaie. Personne ne regarde un gamin qui balaie.
H:Bon. Écoute. J'ai compté les rondes. Le soir, ils sont fatigués : ils ont encore des yeux d'hommes, et ils ne regardent que devant eux.
H:Mais quand la nuit tombe, ce sont des corbeaux. Et là, ils voient une souris bâiller. Il faut passer maintenant.
A:Et Lin ?
H:Les prisonniers sont en bas, aux cachots. On traverse l'allée des statues, la cour, la galerie. Je passe devant, je leur parle. Toi, tu restes dans leur dos.
H:Akio. Si on nous prend, je dirai que je t'ai capturé.
A:Et si je me fais prendre tout seul ?
H:Alors je dirai que je ne te connais pas. Et après je viendrai te chercher. Je m'améliore.`},
{id:'7b',cie:1,but:'Traverse l’allée des statues',regle:'Passe dans le dos des gardes. Arrête-toi, regarde, avance.',ok:/^k_(porte|statues|cour)/,l:'k_statues',ombre:{entree:['k_statues',[0,-4.6],3.14],sortie:[0,13.9,1.9]},calme:/k_(porte|statues)/,acteurs:[
 {l:'k_statues',k:'lancier',s:1.14,garde:1,v:.95,ronde:[[-3.4,-1.6],[3.4,-1.6]]},{l:'k_statues',k:'rempart',s:1.14,garde:1,v:.9,ronde:[[-4.6,2.9],[-4.6,9.3]]},{l:'k_statues',k:'archer',s:1.1,garde:1,v:.9,ronde:[[4.9,9.3],[4.9,2.9]]},{l:'k_statues',k:'cornu',s:1.14,garde:1,x:-1.2,y:10.2,a:.2,balaie:1.1}],dit:`
H:Tu marches comme un chat.
A:Comme un loup. Un chat, ça se vante.`},
{id:'7c',but:'Traverse la cour d’armes',ok:/^k_(statues|cour|galerie)/,l:'k_cour',ombre:{entree:['k_cour',[0,-4.6],3.14],sortie:[-4.2,9.4,1.7],y:9},calme:/k_cour/,acteurs:[
 {l:'k_cour',k:'lancier',s:1.14,garde:1,v:1,ronde:[[-5.5,-1.8],[5.5,-1.8]]},{l:'k_cour',k:'cornu',s:1.14,garde:1,v:1,ronde:[[5,1.8],[-5,1.8]]},{l:'k_cour',k:'rempart',s:1.14,garde:1,x:2.4,y:6.4,a:-.5,balaie:1.0}],dit:`
H:Dix mille fois, j'ai balayé cette cour. Je n'avais jamais remarqué qu'elle était si grande.
A:Ils sont tous comme toi ? Ils ont tous honte ?
H:Je ne sais pas. On ne se le demande pas. On se dit « belle nuit », et on va se coucher.`},
{id:'7d',but:'Traverse la galerie jusqu’aux cachots',ok:/^k_(cour|galerie|cachots)/,non:'Les cachots d’abord.',l:'k_cachots',p:[0,-1.8],r:2.2,calme:/k_(galerie|cachots)/,acteurs:[{l:'k_cachots',k:'lezard',x:-4.9,y:3.7,a:.2},{l:'k_cachots',k:'macaque',x:-3.9,y:4.1,a:-.2},{l:'k_cachots',k:'renard',x:4.2,y:3.8,a:.1},{l:'k_cachots',k:'brebis',x:5.2,y:4.0,a:-.3}],dit:`
A:Lin ? Lin !
lezard:Pas de Lin ici, mon petit. Rien que du vieux.
A:Vous êtes qui ?
lezard:Le marchand de thé. Attrapé à la lisière avec un panier de feuilles. Il y a six ans. Ou sept. Le thé doit être froid.
macaque:La petite louve est passée. Elle est restée une heure. Elle a dit bonjour à chacun, et elle a demandé au garde s'il avait assez chaud.
A:Où est-elle ?
macaque:En haut. Dans les appartements. Il l'a fait installer près de sa chambre, avec des coussins. Elle a exigé des kakis.
A:Des… kakis.
macaque:Et elle les a eus. Figure-toi.
H:Les appartements, c'est derrière la salle du trône. Il y a deux portes, et Ibara a la clé de la première.
lezard:La clé des cages, elle, est à l'armurerie. Je dis ça, je ne dis rien. J'ai tout mon temps.
? On revient vous chercher | On vous libère d'abord
1 A:Je reviens. Je vous le promets.
1 lezard:On dit toujours ça. Mais toi, tu as une tête à revenir.
2 A:Alors on commence par vous.
2 H:Akio, on n'a pas…
2 A:« On ne sauve personne le ventre vide. » On n'en sauve pas non plus en passant devant les autres.`},
{id:'7e',but:'Trouve la clé des cages à l’armurerie',ok:/^k_(galerie|cachots|armes)/,non:'La clé d’abord. Elle est à l’armurerie, à gauche de la galerie.',l:'k_armes',calme:/k_(galerie|cachots|armes)/,acteurs:[{l:'k_armes',k:'potier',x:-2.2,y:2.0,a:2.0}],trouve:[
 {l:'k_armes',x:3.3,y:-2.0,m:'',lib:'Fouiller',dit:`A:Des flèches. Des centaines de flèches. Et sur chacune, une toute petite encoche.\nH:C'est nous qui faisons ça. Une encoche quand on a tiré à côté exprès.\nA:Il y en a beaucoup.\nH:… Oui. Il y en a beaucoup.`},
 {l:'k_armes',x:-1.9,y:1.1,m:'',lib:'Parler',dit:`
potier:Hé. Le petit du bord de l'eau ! Qu'est-ce que tu fais là ?
A:Et vous ?
potier:Je livre. Deux bols, deux coupes, deux cuillères. Toujours deux. Tiens, aujourd'hui il y avait quelqu'un en face de lui. Une gamine. Elle tenait sa cuillère comme une pelle.
A:C'est ma sœur.
potier:…
potier:La clé des cages est pendue derrière l'enclume. Moi, je vais aller regarder mon âne. Longtemps. Mon âne demande beaucoup d'attention.`}]},
{id:'7f',but:'Ouvre les cages',l:'k_cachots',calme:/k_(galerie|cachots|armes)/,acteurs:[{l:'k_cachots',k:'lezard',x:-4.9,y:3.7,a:.2},{l:'k_cachots',k:'macaque',x:-3.9,y:4.1,a:-.2},{l:'k_cachots',k:'renard',x:4.2,y:3.8,a:.1},{l:'k_cachots',k:'brebis',x:5.2,y:4.0,a:-.3}],trouve:[
 {l:'k_cachots',x:-3.4,y:1.9,m:'',lib:'Ouvrir la cage',son:'chaine1',dit:`lezard:Oh. Elle grince. J'avais oublié ce bruit-là : c'est celui d'une porte qui s'ouvre dans le bon sens.\nmacaque:Mon frère t'a envoyé ? Le vieux, au village ?\nA:Il croit que vous êtes mort.\nmacaque:Il a toujours été pessimiste. Je vais lui faire une de ces surprises.`},
 {l:'k_cachots',x:3.6,y:1.9,m:'',lib:'Ouvrir la cage',son:'chaine2',dit:`brebis:C'est mon tour ? C'est vraiment mon tour ?\nrenard:Passe devant. J'ai attendu quatre ans, je peux attendre quatre pas.\nH:L'escalier de service, derrière le tas de paille. Il mène au ravin. Ne traînez pas… et pardon. Pour tout.\nbrebis:C'est toi qui nous glissais du pain, la nuit.\nH:Je ne sais pas de quoi vous parlez.`}]},
{id:'7f2',but:'Parle aux gardes de la caserne',ok:/^k_(cachots|galerie|cour|caserne)/,non:'Hane veut d’abord passer par la caserne, à droite de la cour.',nq:3,l:'k_caserne',calme:/k_(galerie|cachots|cour)/,quest:[
 {x:-1.4,y:-.75,rr:2,k:'lancier',dit:`
H:Salut, Kuro. Bouge pas. C'est moi.
lancier:Hane ? On te croyait mort ! Et lui, c'est… Hane. C'est le frère.
H:Oui.
lancier:Je devrais crier, là.
H:Oui.
lancier:…
lancier:Ma femme attend un œuf. Je n'ai pas envie de lui raconter, un jour, où j'étais ce soir. Je vais ranger la réserve. Toute la réserve.`},
 {x:1.6,y:-.75,rr:2,k:'ecarlate',dit:`
ecarlate:Pas un geste ! … Pourquoi il ne tremble pas, celui-là ?
A:Parce que j'ai déjà eu peur tout à l'heure. J'ai épuisé ma réserve.
ecarlate:J'étais à la rivière. C'est moi qui tenais ta sœur par le bras. Elle m'a demandé si j'avais des enfants. J'ai dit non. Elle m'a dit : « Ça se voit, vous serrez trop fort. »
ecarlate:J'y pense tous les jours.
H:On monte chercher la petite. Tu n'as rien à faire. C'est même tout ce qu'on te demande : ne rien faire.
ecarlate:C'est ce qu'on a fait il y a huit ans. Rien. On a regardé.
ecarlate:Alors cette fois, je vais faire quelque chose. Je vais ouvrir la porte du fond, et la laisser ouverte.`},
 {x:1.1,y:1.95,rr:2,k:'rempart',dit:`
rempart:Je vous ai entendus arriver depuis la cour. Vous marchez comme des ânes.
H:Sergent…
rempart:Ne me dis rien. Si tu me dis quelque chose, il faudra que je le répète.
? Et si vous ne répétiez pas ? | Vous avez encore des tambours ?
1 A:Et si, pour une fois, vous ne répétiez pas ?
1 rempart:Un corbeau qui ne répète pas, c'est quoi ? Un oiseau comme un autre. Il faudrait qu'il chante.
2 A:Hane m'a dit qu'il restait des tambours, quelque part.
2 rempart:… Derrière ma paillasse. Un petit. Je l'ai sorti du feu, en ce temps-là. Ne me demande pas pourquoi.
rempart:« Belle nuit, belle nuit, nous rentrons… »
H:« … les plumes lourdes et le cœur long. » C'est ça, la suite ? Sergent, vous connaissez la SUITE ?
rempart:File, gamin. Et redresse ta plume. Si tu dois trahir, trahis proprement.`},
 {x:4.9,y:1.6,rr:2,k:'ombre',dit:`
ombre:Moi, je n'ai rien vu. Je dors. Ça s'entend, non ? Ronf.
H:Merci, Aki.
ombre:Ronf, ronf. Troisième marche, elle grince. Ronf.`}]},
{id:'7g',but:'Monte à la salle du trône',ok:/^k_(caserne|cour|galerie|cachots|armes|trone)/,non:'La salle du trône est au fond de la galerie.',h:3,reste:'',l:'k_galerie',p:[0,2.6],r:2.6,calme:/k_/,acteurs:[{l:'k_galerie',k:'corbeau_chef',x:0,y:3.9,a:0,s:1.2},{l:'k_galerie',k:'corbeau_hache',x:-1.7,y:4.2,a:.2,s:1.14},{l:'k_galerie',k:'corbeau_hache',x:1.7,y:4.2,a:-.2,s:1.14}],dit:`
I:La nuit est tombée depuis un moment, Hane. Tu n'es pas à ton poste.
H:Chef. J'ai… capturé…
I:Ne me mens pas. Tu as un ruban rose autour de l'aile.
H:…
I:Louveteau. Je t'avais laissé une chance, à la rivière. Tu n'avais qu'à rester couché.
A:Vous m'avez laissé parce que vous aviez honte.
I:J'ai quatre cents enfants dans ces murs. Je n'ai pas les moyens d'avoir honte.
H:Si, chef. On a tous honte. On ne se le dit pas, c'est tout.
I:Tais-toi.
H:Non.
H:On répète, chef. C'est tout ce qu'on sait faire. On répète les ordres, on répète les noms, on répète « belle nuit ». Ce soir, j'ai une phrase à moi. Une seule.
H:Je ne montrerai plus jamais la maison de personne.
N:Dans la galerie, personne ne bouge. Puis, à gauche, une hallebarde se pose par terre. Doucement. Puis une autre, à droite.
I:…
A:Lin vous a dit que quelqu'un vous suivait. Un garde. Avec une douleur à l'épaule gauche.
I:C'est mon épaule qui me fait mal.
A:C'est là qu'il posait la main, non ?
N:Le bec de la générale s'ouvre, et rien n'en sort. Elle a l'air, soudain, d'une très vieille femme, et d'une très jeune.
I:Il s'appelait Jiro. Il a refusé l'ordre, la nuit du massacre. Il a dit non. Moi, j'ai dit oui. Et c'est lui qui est mort, et c'est moi qui suis générale.
A:Il dit qu'il veille sur Lin. Il n'a pas l'air de vous en vouloir.
I:…
I:Voici la clé des appartements. Je n'ai rien vu. Je suis un vieux corbeau, la nuit, je vois très mal.`},
{id:'7h',cie:0,but:'Retrouve Lin dans les appartements',ok:/^k_(galerie|trone|chambre)/,non:'Lin est derrière la salle du trône, à gauche.',l:'k_chambre',p:[1.1,-1.4],r:2.4,linA:['k_chambre',.25,-.9,.9],calme:/k_(galerie|trone|chambre)/,dit:`
L:Tu as mis le temps.
A:Lin. Lin, Lin, Lin.
L:Tu serres trop fort. … Non. Continue.
A:Ils t'ont fait mal ? Tu as mangé ? Montre tes mains.
L:J'ai mangé onze kakis. J'ai un peu mal au ventre. C'est tout.
A:On s'en va. Hane connaît une sortie. Viens.
L:Non.
A:Quoi, non ?
L:Je ne peux pas le laisser comme ça.
A:QUI ?!
L:Moren.
A:Lin. Il a tué…
L:Je sais ce qu'il a fait. Ils me l'ont tous dit. Tous, Akio. Ils sont trois cent douze, et ils parlent en même temps.
L:Mais il vient s'asseoir là, tous les soirs. Il ne crie pas. Il me demande : « Est-ce qu'il est là ? » Et je dis non. Et il dit : « Ce n'est pas grave. » Et il m'apporte un kaki.
L:Ce n'est pas vrai que ce n'est pas grave. Je le vois bien.
L:Si on s'en va, il en prendra une autre. Une autre petite fille. Et si elle n'entend rien, elle ?
A:…
A:J'ai vu la ville. Là où il ne fait jamais jour. Tu avais raison sur tout.
L:Je sais. Et la dame ?
? C'était Maman | Tu le sais déjà
1 A:La dame, Lin. C'était…
1 L:C'était Maman. Je sais. Je faisais semblant, parce qu'elle faisait semblant. C'était notre jeu.
2 A:Tu le sais déjà, non ?
2 L:Depuis le début. Elle sentait comme le peigne. Mais elle ne voulait pas que je sache, alors j'ai fait semblant.
A:J'ai vu son père, aussi. À lui. Il m'a donné quelque chose.
L:Alors tu vois. On ne peut pas partir. On a du courrier.`},
// ---------------------------------------------------------------- 8. La question de Moren
{id:'8a',cie:0,titre:[8,'La question de Moren'],h:3,lin:1,but:'Affronte l’empereur dans la salle du trône',ok:/^k_(chambre|trone)/,non:'Il est là, sur son trône. Il vous attend.',l:'k_trone',p:[0,2.4],r:2.3,calme:/k_(trone|chambre)/,acteurs:[{l:'k_trone',k:'moren',x:.15,y:4.72,a:0,s:1.12}],dit:`
M:Tu es le frère.
M:Elle m'avait dit que tu viendrais. Elle m'avait dit aussi que tu serais en colère, et que tu aurais oublié de manger.
A:Vous savez qui je suis ?
M:Le fils du pêcheur et de la louve. J'ai signé l'ordre. Je me souviens de tous les noms. On croit qu'un tyran oublie. Ce serait trop facile.
A:Alors pourquoi ?
M:…
M:J'avais vingt ans quand il est mort. Il est mort à table, au milieu d'eux. Une loutre lui tenait la main. On est venu me chercher, et quand je suis arrivé, il y avait tant de monde autour de lui que je n'ai pas pu passer.
M:Ils pleuraient. Ils pleuraient tous. Ils disaient : « C'était un père pour nous. »
M:Et moi, j'étais debout derrière la porte, avec son manteau.
L:Tu ne m'avais pas dit ça.
M:Je ne l'ai dit à personne.
M:Ce soir-là, je me suis juré qu'il n'y aurait plus de table. Les animaux d'abord. Puis vous. Plus rien de ce qu'il avait aimé à ma place. Et j'ai été très consciencieux. Comme lui.
? Vous avez tué des enfants | Vous étiez seul
1 A:Il y avait une petite fille aux oreilles de chat. Personne n'a su son nom. C'est vous qui auriez dû le savoir.
1 M:Mika. Elle s'appelait Mika. Elle avait quatre ans.
1 A:… « Comme miel. »
1 N:Il l'a dit sans hésiter. C'est peut-être le plus terrible.
2 A:Vous étiez seul. Moi aussi, j'ai été seul. À huit ans, avec un bébé. Je n'ai tué personne.
2 M:Non. Toi, non.
2 N:Il ne se défend pas. Il regarde ses mains, comme si elles appartenaient à un autre.
M:Prends ta sœur, si tu veux. Les gardes ne bougeront pas. Je les ai entendus poser leurs armes. Je ne dors pas, tu sais. J'entends tout.
M:Mais avant… une fois. Une seule. Demande-lui s'il est là.`},
{id:'8b',but:'Donne l’oiseau de papier à Moren',l:'k_trone',p:[0,2.4],r:3,calme:/k_(trone|chambre)/,acteurs:[{l:'k_trone',k:'moren',x:.15,y:4.72,a:0,s:1.12}],trouve:[{l:'k_trone',x:.1,y:3.3,rr:1.9,m:'',lib:'Donner l’oiseau',dit:`
A:J'ai quelque chose pour vous. Je viens de loin avec.
N:L'oiseau est posé dans sa paume. Petit, tordu, jauni. Moren ne respire plus.
M:Où as-tu…
M:C'est le premier. J'avais raté l'aile.
A:Il les a tous. Quatre cent douze. Dans son manteau. Il les sortait la nuit, pendant que vous dormiez.
M:Tu mens.
A:Il m'a dit que vous aviez écrit dedans. Je ne l'ai pas ouvert.
N:Il faut longtemps à l'empereur pour déplier un papier grand comme une feuille de thé.
M:« Papa, demain je t'attends. »`}]},
{id:'8c',but:'Laisse Lin appeler le vieil empereur',auto:1,t:.6,l:'k_trone',calme:/k_(trone|chambre)/,fx:'appel',acteurs:[{l:'k_trone',k:'moren',x:.15,y:4.72,a:0,s:1.12}],ames:[['k_trone',-1.1,3.3]],dit:`
L:Maintenant je peux l'appeler. J'ai ce qu'il aimait.
L:Monsieur Aren ? C'est Lin. Votre fils est là. Il ne dort pas.
N:Les sceaux collés aux piliers se décollent, un par un, et tombent sans bruit. Toutes les flammes de la salle penchent du même côté.`},
{id:'8d',but:'…',auto:1,t:1.2,l:'k_trone',calme:/k_(trone|chambre)/,acteurs:[{l:'k_trone',k:'moren',x:.15,y:4.72,a:-.3,s:1.12},{l:'k_trone',k:'aren',x:-1.15,y:3.1,a:1.7,s:1.1,f:.93}],ames:[['k_trone',-1.1,3.3]],dit:`
M:…
E:Tu as grandi.
M:Non. Non, tu n'as pas le droit de commencer par ça.
E:Tu as raison.
M:Vingt ans que je prépare cette phrase. Vingt ans. Et je n'arrive plus à…
M:Pourquoi pas moi ?
M:Tu savais le nom de chaque poussin de Shenrai. Tu savais quand la loutre avait mal aux dents. Moi, j'étais derrière la porte. Pourquoi pas moi ?
E:Parce que j'étais lâche.
E:Eux, je pouvais les quitter le soir. Toi, tu me regardais comme si j'étais quelqu'un, et j'avais peur que tu t'aperçoives que non.
E:Ce n'était pas toi. Ça n'a jamais été toi. Tu étais ce que j'avais de plus précieux, et je t'ai rangé. Comme on range une chose qu'on a peur de casser.
M:Tu aurais pu le dire.
E:J'aurais dû. Chaque soir. Quatre cent douze fois.
M:J'ai tué trois cent douze personnes, père. Pour que tu te retournes.
N:Le vieil homme ne détourne pas les yeux. C'est sans doute la première fois.
E:Je sais. Je les connais. Je suis assis avec eux. Cela, je ne peux pas le porter à ta place, et personne ne pourra te l'enlever.
E:Mais je peux rester, cette fois. Jusqu'à ce que tu te lèves.
N:L'empereur de Shenrai pose son front sur ses genoux, et il pleure comme pleurent les enfants : sans tenir compte de qui regarde.
L:Il dit qu'il va partir, maintenant. Il dit qu'il t'attendra. Derrière la porte. C'est lui qui attendra, ce coup-ci.`},
{id:'8e',but:'Écoute ce que Moren a décidé',auto:1,t:1.2,l:'k_trone',calme:/k_(trone|chambre)/,acteurs:[{l:'k_trone',k:'moren',x:.15,y:4.72,a:0,s:1.12},{l:'k_trone',k:'corbeau_chef',x:-1.75,y:3.05,a:.5,s:1.2},{l:'k_trone',k:'hane',x:1.7,y:2.7,a:-.6}],dit:`
M:Générale.
I:Votre Majesté.
M:Votre serment. Je vous l'ai arraché avec quatre cents enfants dans la balance. Il est nul. Vous êtes libres, tous. Partez, si vous voulez.
I:… Et si certains veulent rester ?
M:Alors qu'ils enlèvent leurs casques. Je voudrais voir à qui je parle.
M:Faites ouvrir les ponts. Le bac, la cascade, la grande forêt. Qu'on brûle l'édit. Les animaux rentrent chez eux. Pas chez moi : chez eux.
A:Et vous croyez que ça suffit ?
M:Non.
M:Je ne te demande pas de me pardonner. Je sais ce que j'ai fait, et je sais que c'est fait. Dis-moi seulement par où on commence.
? Par les noms | Je ne vous pardonne pas
1 A:Par les noms. Vous les connaissez tous. Alors vous allez les graver. Vous-même. À la main.
2 A:Je ne vous pardonne pas. Peut-être jamais. Mais j'ai vu une forêt avec des lanternes, et il en manque trois cents. Vous pouvez commencer par là.
M:Trois cent douze pierres.
M:Oui.
L:Et la table. Il faut refaire la table. La grande. D'un bout à l'autre du bourg.
M:Personne ne voudra s'y asseoir avec moi.
L:Au début, non. Tu seras sur les marches, avec le manteau.
L:Et puis quelqu'un te lancera une noisette.`},
{id:'8f',noir:'Trois lunes plus tard',h:0,place:['sanctuaire',[-1.6,-3.0],-1.6],lin:1,ok:/^(sanctuaire|magie|foret|b_|bourg|temple)/,non:'Plus tard. On vous attend au bourg.',l:'sanctuaire',t:1,dit:`
L:Maître Kogen, on a apporté des nouilles !
K:Des… Attends. Ne me dis pas. Les longues. Les molles.
L:Les nouilles.
K:Voilà. C'est pour aujourd'hui, petits. Je le sens. Ce matin, j'ai voulu écrire mon nom, et j'ai dessiné une queue.
A:Vous avez peur ?
K:C'est bien ce qui me gêne. Je cherche ma peur depuis ce matin, et je ne la trouve plus.
K:Toute ma vie, j'ai cru que le renard allait me voler les mots. Et puis hier, je suis resté assis deux heures à regarder une grenouille. Sans lui trouver de nom, sans rien en penser. J'étais bien. J'étais tout entier.
A:Un ami à vous m'a dit quelque chose. Son grand-père, à la fin, ne parlait plus. Il dit que c'était le meilleur moment de la journée, s'asseoir à côté de lui.
K:…
K:Je fais semblant de ne pas comprendre. Tu lui diras.
K:Moren est venu, l'autre jour. Il a apporté deux bols. Il n'a pas su quoi dire, moi non plus. On a très bien dîné.
K:Ne faites pas cette tête. Je ne meurs pas. Je rentre chez moi.`,fx:'renard'},
{id:'8g',but:'Dis au revoir à Kogen',auto:1,t:1.6,l:'sanctuaire',erm:0,acteurs:[{l:'sanctuaire',k:'renard',x:-3.0,y:-2.3,a:.55,s:.9}],dit:`
N:Là où se tenait le vieil homme, il y a un renard. Entier, roux, magnifique. Son manteau a glissé par terre, et il est assis dessus.
L:Maître ?
N:Le renard penche la tête. Il regarde Lin, il regarde Akio. Il y a quelque chose de très malin dans cet œil-là. De très malin, et de très heureux.
A:Merci. Pour tout.
N:Le renard bâille. Il pose sa patte sur le pied d'Akio, une seconde, exactement comme on tape sur l'épaule d'un élève.
L:Il a dit « insolent ».
A:Il n'a rien dit.
L:Je sais. Mais c'était « insolent ».`},
{id:'8g2',noir:'Dans la forêt morte, le même jour',h:1,place:['mort2',[-6.2,-4.0],1.57],ok:/^mort2/,non:'Il y a quelqu’un, entre les lanternes.',but:'Va voir qui frappe la pierre',l:'mort2',p:[2.2,-4.0],r:2.2,acteurs:[{l:'mort2',k:'moren',x:3.0,y:-3.4,a:-.5,s:1.08},{l:'mort2',k:'generale',x:5.2,y:-3.8,a:-.9,s:1.1}],dit:`
N:Le bruit est régulier. Un marteau, un ciseau. Un marteau, un ciseau. L'homme qui frappe a les mains en sang, et ne s'en occupe pas.
M:Deux cent quatre.
A:Vous n'avez pas dormi ?
M:Si. Six heures, cette nuit. C'est très étrange. On se réveille, et c'est un autre jour.
L:Montrez. « Goro, charpentier. Il n'a pas couru. » C'est joli.
M:Ta sœur me dit ce qu'ils veulent qu'on écrive. Il y en a un qui exige des rimes.
G:Majesté. Les habitants du bourg sont au bord du chemin. Ils regardent depuis ce matin.
M:Ils ont le droit.
G:L'un d'eux a laissé de l'eau. Et un linge, pour vos mains.
M:…
M:Ne m'appelez plus Majesté, Ibara.
G:Et comment, alors ?
M:Je ne sais pas encore. On verra bien ce qui reste.
A:Il y en a une qui n'avait pas de nom. Une petite, aux oreilles de chat.
N:Moren s'écarte. Derrière lui, la pierre est toute petite, et la gravure est profonde : on a repassé chaque trait dix fois.
M:« Mika. Quatre ans. Son nom commence comme miel. »
L:Oh.
L:Oh, Akio. Elle saute partout. Elle dit : « C'est le mien ! C'est le mien ! »
N:Une lanterne s'allume toute seule. Une petite. Et quelque chose passe entre eux, très vite, en riant, et file vers l'est, là où part le train.
A:J'avais promis.
M:Moi aussi, j'avais promis. Il y a longtemps. J'ai trois cent douze ans de retard.`},
{id:'8g3',noir:'Le matin de la fête',h:0,place:['bourg',[-7.6,-3.9],1.57],ok:/^(b_|bourg|chemin|i_)/,non:'La fête est au bourg. On a besoin de vous.',but:'Aide à dresser la grande table',nq:3,l:'bourg',quest:[
 {x:4.6,y:2.68,rr:2.2,k:'marchande',dit:`
marchande:Des kakis pour cent personnes ! Cent ! Et la moitié ont des pattes ! Ça se tient comment, un kaki, avec des pattes ?
L:Comme ça. Regardez.
marchande:… Évidemment. Tu as toujours tenu les choses comme ça. J'aurais dû comprendre le jour où tu as reniflé mes choux.
A:Vous saviez ?
marchande:Je vends des légumes, mon grand, je ne vends pas les gens. Tiens, porte ce panier. Et souris. C'est une fête.`},
 {x:-9.2,y:-.35,rr:2,k:'ancien',dit:`
ancien:J'ai retrouvé les bancs. Dans ma grange, sous le foin. Je les avais démontés moi-même, la nuit où l'ordre est tombé.
A:Vous les avez gardés huit ans ?
ancien:Douze, pour certains. J'ai dit à ma femme que c'était du bois de chauffage. Chaque hiver, elle me demandait pourquoi on avait si froid avec autant de bois.
L:Et qu'est-ce que vous lui répondiez ?
ancien:« Ce bois-là n'est pas sec. » Elle n'a jamais insisté. Elle avait caché les nappes.`},
 {x:9.8,y:1.18,rr:2,k:'potier',dit:`
potier:Trois cents bols. Je n'ai pas dormi depuis la pleine lune. Et j'ai fait exprès d'en casser la moitié.
L:Exprès ?
potier:Pour les réparer. Laque et or. Je voulais qu'il n'y en ait pas un seul sans cicatrice, sur cette table. Comme ça, personne ne se sentira regardé.
potier:Ah. Et le palais m'a passé commande. Un seul bol. Un seul. Ça faisait douze ans.`},
 {x:-4.0,y:2.78,rr:2.4,k:'bucheron',dit:`
bucheron:Je me suis excusé auprès d'un arbre, ce matin. Il m'a répondu.
A:Qu'est-ce qu'il a dit ?
bucheron:« Pardon, c'est occupé. » Il y avait un panda roux dedans. Il m'a aidé à porter les planches.`}]},
{id:'8h',but:'La grande table est mise : rejoins la fête',ok:/^(b_|bourg|chemin|i_)/,l:'bourg',p:[-.3,-2.6],r:2.6,fete:1,table:1,acteurs:[{l:'bourg',k:'loutre',x:-.9,y:-.78,a:.1},{l:'bourg',k:'coq',x:.75,y:-.74,a:-.1},{l:'bourg',k:'ecureuil',x:-2.1,y:-.80,a:.1},{l:'bourg',k:'pandaroux',x:-3.2,y:-.76,a:.1},{l:'bourg',k:'macaque',x:1.9,y:-.80,a:-.1},{l:'bourg',k:'brebis',x:-4.4,y:-.80,a:.1},{l:'bourg',k:'shiba',x:3.1,y:-.74,a:-.1},{l:'bourg',k:'panda',x:4.3,y:-.80,a:-.2},{l:'bourg',k:'moren',x:-6.5,y:-1.55,a:1.2,s:1.05},{l:'bourg',k:'hane',x:2.3,y:-2.35,a:-2.2}],dit:`
L:Il y a tout le monde ! IL Y A TOUT LE MONDE !
macaque:Une table d'un bout à l'autre du bourg. J'avais fini par croire que je l'avais inventée.
coq:J'ai compté. Il manque encore des toits. Mais il en manque moins qu'hier.
H:Akio ! Regarde ! On me laisse porter des plats ! Les gens me disent « merci » !
A:Et tu réponds quoi ?
H:« Merci. » Je répète. Mais là, c'est exprès.
L:Et lui ? Il est tout seul.
N:Au bout de la table, sur les marches, un homme sans gardes tient un vieux manteau sur ses genoux. Il a de la poussière de pierre plein les mains. Personne ne s'assoit près de lui.
N:Personne ne le chasse non plus.
macaque:…
macaque:Oh, et puis zut.
N:Une noisette vole au-dessus des têtes. Elle rebondit sur le genou de Moren, et roule dans sa manche.
N:Il la regarde longtemps. Et cette fois, il la mange.`},
{id:'8i',noir:'Ce soir-là, à la maison',h:3,place:['maison_ext',[-3.2,-3.2],-1.57],ok:/^(maison_|peche)/,non:'On vous attend au bord de l’eau.',but:'Rejoins la rive, à gauche de la maison',l:'peche',p:[1.7,.9],r:1.9,calme:/peche/,esprits:1,acteurs:[{l:'peche',k:'ren',x:-.45,y:.86,sol:[.25,.98],a:.9,s:1.06,f:.72},{l:'peche',k:'sayo',x:.25,y:.98,a:.8,f:.72}],ames:[['peche',.6,2.0]],dit:`
L:Ils sont là. Tu les vois ?
A:Oui. Cette fois, je les vois.
S:Ma toute petite. Viens me faire voir ces joues.
L:Bonsoir, madame.
S:Arrête.
L:Bonsoir, Maman.
P:Trois kilos. Elle faisait trois kilos, dans mon panier. Regarde-moi ça.
A:Vous restez ?
P:On est venus vous dire que non.
S:La ville se vide, Akio. Depuis qu'il grave les noms. Chaque pierre, c'est un billet de train. Hier, la petite Mika est montée en courant, sans se retourner.
S:On a attendu huit ans pour savoir si vous alliez bien. C'est fait.
L:Mais je ne veux pas que vous partiez.
S:Je sais, mon cœur. Moi non plus. On peut ne pas vouloir et y aller quand même. Ça s'appelle être grand. C'est pénible.
P:Tu garderas les poissons plus petits que la main ?
A:Je les remets à l'eau.
P:C'est bien. C'est bien, mon grand.
S:Et toi, tu danseras sur les tables ?
L:Toutes !
S:Alors tout va bien.
N:Ils ne disparaissent pas. Ils s'en vont, comme des gens normaux, en se tenant par la main. Elle se retourne une fois. Lui, deux.
N:Au loin, un train siffle.`,fx:'depart'},
{id:'8j',noir:'Le lendemain matin',h:0,place:['maison_int',[.25,.35],0],lin:1,l:'maison_int',t:1,acteurs:[{l:'maison_int',k:'hane',x:1.5,y:-.3,a:-.5}],dit:`
L:Akio ? Tu dors les yeux ouverts ?
A:Je réfléchis.
H:Mon ventre aussi réfléchit.
L:Hé ! C'est MA phrase !
H:Pardon. L'habitude.
A:La rivière nous doit bien trois poissons.
L:Je mets mon chapeau ?
A:Si tu as froid. Sinon, laisse tes oreilles tranquilles.
L:Et si quelqu'un passe ?
A:Alors on lui dira bonjour.`,fin:1}
];
// Quand Lin n'est plus là, les gens n'ont plus le cœur à bavarder
export const SEUL={homme:[['Ta petite sœur n’est pas avec toi ?','A:… Non. Pas aujourd’hui.','Ah. Garde courage, mon garçon.'],['Tu as mauvaise mine.','A:J’ai mal dormi.','On dort tous mal, en ce moment.']],bete:[['On a appris, pour la petite. Ramène-la.','A:Je la ramènerai.','On te croit. On n’a pas le choix, mais on te croit quand même.'],['Le village est trop calme sans elle.','A:Elle vous rendra bientôt sourds.','J’espère bien.']]};
// Une fois l'histoire finie
export const GENERIQUE=['Akio, entre deux mondes','Une histoire de La Maison Bouks','Merci d’avoir joué'];
// Le royaume, une fois l'histoire finie : les animaux sont revenus au bourg, le renard garde l'Arbre-Mère
export const APRES=[{l:'sanctuaire',k:'renard',x:-3.0,y:-2.3,a:.55,s:.9,qd:'jour'},{l:'i_kogen',k:'renard',x:-.95,y:.62,a:.25,s:.9,qd:'soir'},{l:'bourg',k:'loutre',x:-.9,y:-.78,a:.1},{l:'bourg',k:'macaque',x:1.9,y:-.80,a:-.1},{l:'bourg',k:'brebis',x:-4.4,y:-.80,a:.1},{l:'bourg',k:'moren',x:-6.5,y:-1.55,a:1.2,s:1.05},{l:'b_temple',k:'shiba',x:-2.8,y:-3.0,a:.6},{l:'b_temple',k:'panda',x:3.2,y:-2.9,a:-.5},{l:'b_canal',k:'coq',x:-5.2,y:-4.4,a:.5},{l:'chemin',k:'hane',x:2.4,y:-4.2,a:-.4}];
