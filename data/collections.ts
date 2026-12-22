import type { Battle, Collection } from "../lib/types";
import { formatYear, inCollection } from "../lib/logic";
// Collection prose is a synthesis of the linked studies, which hold the read
// sources; it adds no claim that a member study does not support.
export const collections: Collection[] = [
  {
    slug: "alexander",
    title: "Alexander’s campaign",
    summary:
      "Alexander’s wars from the destruction of Thebes to the descent of the Indus: the invasion of the Persian Empire and the campaigns beyond it.",
    introduction:
      "These studies follow Alexander’s army from the revolt of Thebes to the descent of the Indus. The war changed character as it moved east: a Greek city destroyed as a warning, pitched battles against satraps and a royal army, sieges of fortified coastal cities, a defended mountain pass, years of fighting against revolt in Bactria and Sogdiana, a river crossing against an army with elephants, and a siege in which the king was nearly killed.",
    arc: [
      {
        text: "Before he could cross to Asia, Alexander had to hold Greece. When Thebes revolted in 335 BCE on a rumour of his death, he stormed it, and his allies voted to raze the city and sell its people; the other Greek states submitted at once.",
        studies: ["thebes-335-bce"],
      },
      {
        text: "Darius III had only recently come to power and faced revolts elsewhere, so no royal army met the invasion in 334 BCE. The satraps of western Asia Minor were beaten at the Granicus, and Sardis and Ephesus fell without a fight. At Halicarnassus Memnon of Rhodes held out against a costly siege and then withdrew his garrison by sea.",
        studies: ["granicus", "halicarnassus-334-bce"],
      },
      {
        text: "Darius then raised a royal army and came down behind Alexander on the Cilician coast, and was defeated at Issus, which left Phoenicia and Egypt largely unprotected. Persian sea power still threatened Alexander’s communications, and its crews came largely from the Phoenician cities: Tyre fell to a mole, a fleet gathered from defecting cities and a seaborne assault, and Gaza to a siege that opened the road to Egypt.",
        studies: ["issus", "tyre", "gaza-332-bce"],
      },
      {
        text: "At Gaugamela in 331 BCE Alexander defeated Darius again, in a battle that decided the fate of the Achaemenid empire. Early in 330 he turned the defended Persian Gate on the road to Persepolis, where the palace was later burned.",
        studies: ["gaugamela", "persian-gate"],
      },
      {
        text: "In the north-east the war became a struggle against revolt. A victory on the Jaxartes did not end the Sogdian rising under Spitamenes, and the fighting went on into 327 BCE, with forts stormed, populations resettled and countryside ravaged. The capture of the Sogdian Rock ended in a marriage into the family of Oxyartes, which Livius presents as a political necessity.",
        studies: ["jaxartes", "sogdian-rock"],
      },
      {
        text: "In 326 BCE Alexander crossed the flooded Hydaspes by deception and defeated Porus. Soon afterwards the army refused to advance beyond the Hyphasis and Alexander turned back; Porus remained as a client ruler on the eastern border. On the way down the rivers, leading the assault on a Mallian citadel early in 325, Alexander was shot through the chest and nearly killed.",
        studies: ["hydaspes", "malli-town-325-bce"],
      },
    ],
    wars: ["alexander"],
    courseSlugs: ["alexanders-campaigns"],
    route: true,
  },
  {
    slug: "rome",
    title: "Rome, Republic to Empire",
    summary:
      "Roman war from Hannibal’s first battles in Italy to the coalition that turned Attila out of Gaul.",
    introduction:
      "These studies span nearly seven centuries of Roman war. Rome won most of them, but the collection keeps its great defeats as well: the Trebia, Trasimene, Cannae, Carrhae, Teutoburg and Adrianople, where an emperor died with his army. Several also record what conquest meant for the conquered, from the sack of New Carthage and the plundering of Epirus to the destruction of Jerusalem.",
    arc: [
      {
        text: "Against Carthage the Republic showed that it could lose battles and still win wars. Hannibal’s cavalry beat a consul on the Ticinus; he drew another across the Trebia into an ambush, caught a third army on the march by Lake Trasimene and encircled a much larger one at Cannae. Rome refused to ransom its prisoners and kept fighting, and in 207 the consul Nero marched the length of Italy to destroy Hasdrubal’s relieving army on the Metaurus.",
        studies: ["ticinus", "trebia", "lake-trasimene", "cannae", "metaurus"],
      },
      {
        text: "Meanwhile the young Scipio took the war to Carthage’s base in Spain. He seized New Carthage through its lagoon, drove Hasdrubal Barca from Baecula and broke the last Carthaginian army in Spain at Ilipa; at Zama, with Masinissa’s Numidian cavalry, he defeated Hannibal and ended the Second Punic War. In the east, Cynoscephalae broke Philip V’s phalanx, and Pydna ended the Antigonid kingdom; Macedonia became a province in 148 BCE.",
        studies: [
          "new-carthage",
          "baecula",
          "ilipa",
          "zama",
          "cynoscephalae",
          "pydna",
        ],
      },
      {
        text: "In the last century of the Republic, the generals who led its wars also fought for power within it. Caesar’s conquest of Gaul began with a pursuit: he turned the migrating Helvetii back after a battle near Bibracte, and the next year the Nervii nearly overran his camp on the Sabis. Crassus’s death at Carrhae fixed the Euphrates as a boundary with Parthia and left Pompey and Caesar as the remaining triumvirs. In the Gallic revolt of 52 Caesar was thrown back from Gergovia before his siege lines at Alesia faced the defenders and a relief army at once.",
        studies: ["bibracte", "sabis", "carrhae", "gergovia", "alesia"],
      },
      {
        text: "In the civil war Caesar took Spain from Pompey’s legates at Ilerda without a pitched battle, was beaten by Pompey in the siege lines at Dyrrhachium and then defeated him at Pharsalus, which Livius calls the end of the Republic. His last battle, against Pompey’s sons at Munda, was among his hardest. Octavian’s victory at Actium left him, as Augustus, ruling alone for over forty years.",
        studies: ["ilerda", "dyrrhachium", "pharsalus", "munda", "actium"],
      },
      {
        text: "The Empire’s wars were fought on its frontiers and in its provinces. Three legions under Varus were destroyed in the Teutoburg ambush, and Tiberius later chose not to occupy Germania east of the Rhine. Suetonius Paulinus crushed Boudica’s revolt at Watling Street. In 70 CE Titus besieged and starved Jerusalem; the city and its Temple were destroyed, and Jews throughout the empire had to pay a special tax.",
        studies: ["teutoburg", "watling-street", "jerusalem-70"],
      },
      {
        text: "In the late Empire, civil war and invasion overlapped. Constantine’s victory at the Milvian Bridge gave him the West, and he later ruled the whole empire from Constantinople. At Adrianople the emperor Valens attacked before his army had concentrated and was killed, and a large part of the eastern field army was lost. In 451 Aetius’s coalition with the Visigoths and other peoples settled in Gaul forced Attila out of Gaul, though Attila invaded Italy the next year.",
        studies: ["milvian-bridge", "adrianople", "catalaunian-plains"],
      },
    ],
    wars: [
      "punic",
      "macedonian-wars",
      "roman-parthian",
      "gallic",
      "roman-civil-wars",
      "roman-germanic",
      "roman-britain",
      "jewish-roman",
      "tetrarchy-civil-wars",
      "gothic-war",
      "hunnic-invasions",
    ],
    courseSlugs: ["classical-warfare", "rome-at-war"],
  },
  {
    slug: "napoleon",
    title: "Napoleon in command",
    summary:
      "Napoleon’s battles and campaigns, from the siege of Toulon to Waterloo.",
    introduction:
      "These studies follow Napoleon’s command from the siege of Toulon, after which he was promoted to brigadier general, to Waterloo. They cover his victories and his defeats, and the campaigns in which marching, disease and supply failure cost his armies more than battle did.",
    arc: [
      {
        text: "After Toulon and 13 Vendémiaire, when his guns broke the royalist columns marching on the Convention, Bonaparte became the government’s adviser on military matters, and in March 1796 he was given command of the Army of Italy. Within three weeks he had separated the Austrian and Sardinian armies and forced Piedmont out of the war. Lodi opened the road to Milan; at Castiglione, Arcole and Rivoli he beat the Austrian armies sent to relieve Mantua, which then surrendered, and peace preliminaries followed at Leoben.",
        studies: [
          "toulon",
          "vendemiaire",
          "montenotte",
          "lodi",
          "castiglione",
          "arcole",
          "rivoli",
        ],
      },
      {
        text: "In Egypt the Battle of the Pyramids opened the road to Cairo, but Nelson destroyed the French fleet in Aboukir Bay and left the army cut off. The Syrian venture ended at Acre, with plague in the army. After defeating an Ottoman landing at Aboukir, Bonaparte left Egypt secretly; meanwhile in Switzerland Masséna routed Korsakov’s Russians at Zurich before Suvorov could join them. Bonaparte seized power in Paris, and as First Consul he won at Marengo, which began the end of the Second Coalition.",
        studies: ["pyramids", "acre", "aboukir-1799", "zurich-1799", "marengo"],
      },
      {
        text: "From 1805 to 1809 Napoleon defeated Austria, Prussia and Russia in turn. Mack’s army capitulated at Ulm and the allies were beaten at Austerlitz; Jena–Auerstedt began the conquest of Prussia, and after the butchery of Eylau, Friedland led to the Treaties of Tilsit. In 1809 Austria fought again: Napoleon recovered a dispersed position around Eckmühl and took Vienna, suffered a reverse at Aspern-Essling, and won at Wagram.",
        studies: [
          "ulm",
          "austerlitz",
          "jena-auerstedt",
          "eylau",
          "friedland",
          "eckmuhl",
          "aspern-essling",
          "wagram",
        ],
      },
      {
        text: "In Spain from 1808 the war was fought mostly by Napoleon's marshals and his brother Joseph, against Spanish armies, guerrillas and a British expedition. Dupont's army capitulated at Bailén, the first defeat in Spain of a regular Napoleonic army. Napoleon came in person, retook Madrid and drove Moore's army to embark at Corunna; in 1809 Wellesley beat King Joseph at Talavera but had to fall back to Portugal.",
        studies: ["bailen-1808", "corunna-1809", "talavera-1809"],
      },
      {
        text: "The war in the Peninsula went on without Napoleon. In 1810 Masséna's invasion of Portugal broke against the ridge of Bussaco and stopped before the Lines of Torres Vedras, in a country stripped of food. In 1812, while Napoleon marched on Moscow, Wellington stormed Badajoz, whose sack followed, beat Marmont at Salamanca and entered Madrid, but failed before the castle of Burgos and retreated to Portugal. In June 1813 he routed King Joseph at Vitoria, after which the French withdrew across the Pyrenees.",
        studies: [
          "bussaco-torres-vedras-1810",
          "badajoz-1812",
          "salamanca-1812",
          "burgos-1812",
          "vitoria-1813",
        ],
      },
      {
        text: "In 1812 the Russian armies withdrew from Smolensk and fought before Moscow at Borodino, then withdrew again. Napoleon entered Moscow, but the Russians would not come to terms. After Maloyaroslavets the army retreated over the devastated road it had come by and crossed the Berezina, and only a few broken thousands recrossed the Neman. Long marches and supply failures, more than combat, had taken a heavy toll even before Borodino, and the cavalry lost in Russia could not be replaced.",
        studies: ["smolensk-1812", "borodino", "maloyaroslavets", "berezina"],
      },
      {
        text: "In 1813 Napoleon won at Lützen and Bautzen but lacked the cavalry to pursue. Austria joined the Allies, who agreed to avoid battle with Napoleon himself and attack his subordinates; the defeats of his marshals at Gross Beeren, on the Katzbach and at Dennewitz undid his victory at Dresden. Leipzig ended French power east of the Rhine, and after breaking through at Hanau Napoleon had, for the second year running, lost an army.",
        studies: [
          "lutzen-1813",
          "bautzen",
          "gross-beeren",
          "katzbach",
          "dresden",
          "dennewitz",
          "leipzig",
          "hanau",
        ],
      },
      {
        text: "In France in 1814 he defeated Blücher’s strung-out corps in the Six Days, but gained only time; after La Rothière, Laon and Arcis-sur-Aube Paris capitulated and he abdicated. Returning in 1815, he struck first in Belgium and beat the Prussians at Ligny, but they withdrew toward Wavre and reached Waterloo two days later. The Hundred Days ended with the Allied occupation of Paris and Napoleon’s final exile.",
        studies: [
          "la-rothiere",
          "six-days-campaign",
          "laon",
          "arcis-sur-aube",
          "ligny",
          "waterloo",
        ],
      },
    ],
    wars: ["french-revolutionary", "napoleonic"],
    courseSlugs: ["napoleonic-warfare", "napoleons-campaigns"],
  },
  {
    slug: "ww1",
    title: "The First World War",
    summary:
      "Engagements of the First World War, from the opening campaigns of 1914 to the collapse of the Central Powers in 1918.",
    introduction:
      "The collection follows the war from the battles of movement of 1914, at Tannenberg, on the Marne and at Ypres, through the deadlock of 1915 to 1917: gas at Ypres, Gallipoli, Kut, Verdun, the Somme, Jutland, the Brusilov offensive, Caporetto, Passchendaele and Cambrai. It ends with the offensives of 1918, from Operation Michael and Amiens to Megiddo and the Meuse-Argonne, and includes the whole Serbian Front, which also has a collection of its own. Together they show a war of movement turning into trench warfare, armies learning at great cost to combine artillery, infantry, tanks and aircraft, and the fronts of the Central Powers giving way one after another in the autumn of 1918.",
    arc: [
      {
        text: "In August 1914 the war opened with battles of movement on its eastern fronts. German forces encircled the Russian Second Army at Tannenberg but could not turn the victory into a strategic one. Serbia defeated the first Austro-Hungarian invasion on Cer; a Serbian crossing into Syrmia was aborted, an offensive with Montenegro toward Sarajevo was turned back, and a second invasion was held on the Drina. After giving up Belgrade, the Serbian army drove the third invasion out of the country on the Kolubara.",
        studies: [
          "tannenberg",
          "cer",
          "syrmia-1914",
          "romanija-1914",
          "drina-1914",
          "kolubara",
        ],
      },
      {
        text: "In the west, a French counter-stroke from Paris struck the open flank of the German right wing on the Marne in September 1914 and forced it back to the Aisne, ending German hopes of a quick victory. Each side then tried to turn the other's northern flank; at Ypres in October and November the Allies held a salient against repeated German attacks, and both sides settled into the trench warfare that marked the rest of the war on the Western Front.",
        studies: ["marne-1914", "first-ypres"],
      },
      {
        text: "In 1915 neither new weapons nor new fronts broke the deadlock. At Ypres in April the Germans released chlorine from cylinders, the first large-scale gas attack on the Western Front; it opened a gap that they were not prepared to exploit. At Gallipoli, Allied landings meant to open the Dardanelles were held to shallow beachheads by Ottoman troops on the heights and ended in evacuation. In Mesopotamia a British and Indian division stopped short of Baghdad fell back to Kut, was besieged there from December and, after the relief attempts had failed, surrendered in April 1916.",
        studies: ["second-ypres", "gallipoli", "kut"],
      },
      {
        text: "In the autumn of 1915 the Central Powers, now joined by Bulgaria, attacked Serbia from the north and the east and took Belgrade. The Serbian army escaped encirclement but was driven out of the country, and the Central Powers opened the Danube route and the railway to Constantinople. The army, the government and refugees crossed the winter mountains to the Adriatic and were evacuated to Corfu, while the Montenegrin army, which held at Mojkovac, covered the withdrawal.",
        studies: [
          "belgrade-1915",
          "invasion-of-serbia-1915",
          "mojkovac",
          "serbian-retreat-1915",
        ],
      },
      {
        text: "1916 was the year of attrition. Verdun became a prolonged battle around fortified ground and, in France, the national symbol of the war. On the Somme the British Army suffered its bloodiest day on 1 July and fought on into November without a breakthrough, while the German army suffered losses it could not afford; together the two battles created a German manpower crisis. At Jutland the only clash of the battle fleets cost the British more ships but left their command of the North Sea unchanged.",
        studies: ["verdun", "somme", "jutland"],
      },
      {
        text: "In the east, Brusilov's attack on a broad front in June broke the Austro-Hungarian line and virtually ended the Habsburg military effort, until German reserves stopped it; Russian losses were also enormous. In Macedonia the rebuilt Serbian army took Kajmakčalan, and the Allies took Monastir, before that front fell quiet for nearly two years; in occupied Serbia the Toplica Uprising of 1917 was crushed with very heavy civilian losses. In October 1917 an Austro-German offensive at Caporetto, using infiltration, broke the Italian front and drove the Italians back to the Piave, where they held.",
        studies: [
          "brusilov-offensive",
          "kajmakcalan",
          "monastir-1916",
          "toplica-uprising",
          "caporetto",
        ],
      },
      {
        text: "In Flanders in 1917 Haig sought a breakthrough from Ypres to the Belgian coast and its submarine bases. Rain and shellfire turned the battlefield into a swamp; Plumer's limited bite-and-hold attacks won ground where deeper objectives failed, and the Canadians took the Passchendaele ridge in November, far short of the coast. At Cambrai massed tanks, an unregistered barrage and aircraft broke deep into the Hindenburg Line, but there were no reserves to exploit the gap, and a German counter-stroke by infiltrating storm troops retook most of the ground.",
        studies: ["passchendaele", "cambrai-1917"],
      },
      {
        text: "With Russia out of the war, Ludendorff attacked the British in March 1918 before American troops arrived in strength. Operation Michael made the deepest advance on the Western Front since 1914 but took nothing of strategic value, and the offensives that followed used up Germany's best troops. The Allies placed Foch in coordinating command, and on 8 August a surprise all-arms attack at Amiens broke the German front; Ludendorff called it the black day of the German army, and it opened the Hundred Days that ended in the armistice.",
        studies: ["operation-michael", "amiens-1918"],
      },
      {
        text: "In September 1918 Serbian and French divisions broke the Bulgarian line at Dobro Pole, and within two weeks Bulgaria left the war. Serbian armies freed Serbia within five weeks, and on 1 December 1918 the Kingdom of Serbs, Croats and Slovenes was proclaimed in Belgrade.",
        studies: ["dobro-pole", "liberation-of-serbia-1918"],
      },
      {
        text: "In Palestine, also in September, Allenby led the Ottomans to expect an attack across the Jordan, broke in on the coast and sent his cavalry deep into their rear at Megiddo; the Ottoman armies there were destroyed, Damascus fell on 1 October and the Ottoman Empire signed an armistice at Mudros at the end of the month. On the Western Front the American First Army attacked between the Meuse and the Argonne on 26 September as part of Foch's general offensive; it ground forward through October, broke the German lines in November and reached the heights above Sedan before the armistice of 11 November.",
        studies: ["megiddo-1918", "meuse-argonne"],
      },
    ],
    wars: ["ww1"],
    courseSlugs: ["industrial-world-wars", "first-world-war", "serbian-front"],
  },
  {
    slug: "serbian-front",
    title: "The Serbian Front, 1914–1918",
    summary:
      "Serbia’s war from the victories of 1914 through invasion, retreat and occupation to liberation in 1918.",
    introduction:
      "These studies follow the Serbian army from its victories of 1914, through the invasion and retreat of 1915, to the Macedonian front and the breakthrough of 1918. They also record what the war did to civilians: killings during the 1914 invasions, epidemic, occupation and the reprisals that crushed the Toplica Uprising.",
    arc: [
      {
        text: "Serbia planned to stay on the defensive until the direction of the main invasion became clear. On Cer in August 1914 Stepanović’s Second Army struck the invaders’ flank and drove them back across the Drina; Austro-Hungarian troops had killed civilians in Šabac and across Mačva. Under pressure from its allies Serbia then crossed into Syrmia and, with Montenegro, toward Sarajevo, while a second invasion was held on the Drina in weeks of mountain fighting in which its artillery ammunition ran short.",
        studies: ["cer", "syrmia-1914", "romanija-1914", "drina-1914"],
      },
      {
        text: "In November a third invasion forced the Serbs to give up Belgrade. Their armies counterattacked from Suvobor and drove the invaders out of Serbia on the Kolubara, gaining a long respite. In the first months of 1915 an epidemic killed many soldiers, wounded men, civilians and prisoners.",
        studies: ["kolubara"],
      },
      {
        text: "In October 1915 heavy artillery let the Central Powers cross the Sava and the Danube and take Belgrade, and Bulgaria joined the attack from the east. The Serbian army escaped encirclement but was driven out of the country. With the government, the king and refugees it crossed the mountains of Montenegro and Albania to the Adriatic and was evacuated to Corfu, while the Montenegrin army, which held at Mojkovac, covered the withdrawal at heavy cost.",
        studies: [
          "belgrade-1915",
          "invasion-of-serbia-1915",
          "serbian-retreat-1915",
          "mojkovac",
        ],
      },
      {
        text: "Rebuilt on Corfu, the army sailed to the Salonika front in 1916, took the summit of Kajmakčalan and joined the Allied advance that took Monastir, the first Serbian town to be liberated. In occupied Serbia the Bulgarian authorities suppressed Serbian schools, names and the Cyrillic alphabet; attempts to conscript young men set off the Toplica Uprising of 1917, which was crushed with mass reprisals against civilians.",
        studies: ["kajmakcalan", "monastir-1916", "toplica-uprising"],
      },
      {
        text: "In September 1918 Serbian and French divisions broke the Bulgarian line at Dobro Pole, and Bulgaria left the war within two weeks. Serbian armies and French cavalry freed Serbia within five weeks, and on 1 December the Kingdom of Serbs, Croats and Slovenes was proclaimed. The museum catalogue cited in the study notes that in proportion to its population Serbia suffered the greatest demographic loss of any belligerent.",
        studies: ["dobro-pole", "liberation-of-serbia-1918"],
      },
    ],
    campaigns: [
      "serbian-campaign-of-1914",
      "serbian-campaign-of-1915",
      "occupation-of-serbia",
      "macedonian-front",
    ],
    courseSlugs: ["serbian-front"],
    route: true,
  },
  {
    slug: "ww2",
    title: "The Second World War",
    summary:
      "Engagements of the Second World War in Europe, Africa, Asia and the Pacific.",
    introduction:
      "The collection follows the war in thirty studies, from the invasion of Poland in September 1939 to the fall of Berlin and the end of the battle for Okinawa in 1945, with the Battle of the Atlantic running through the whole war. They show Germany's victories of 1939 and 1940, its failure over Britain and before Moscow, an early British setback against Italy on the Sudan frontier, Japan's offensive of 1941–1942 from Pearl Harbor to Singapore and Burma and its first check in the Coral Sea, the turning of the war on Guadalcanal, in the Atlantic and in three other theatres in 1942 and 1943, the Allied offensives of 1944 in Burma, in Normandy and in Belorussia, the last German and Japanese efforts at Arnhem, in the Ardennes, at Leyte Gulf and on Iwo Jima, the reconquest of Burma, and the final battles of Okinawa and Berlin. Eight of the Burma and East African studies follow William Slim, from his first battle as a brigade commander to Rangoon. They also record the war against civilians that began with the invasion of Poland, became genocide in the east and, in Singapore, brought the massacre of Chinese civilians.",
    arc: [
      {
        text: "In September 1939 Germany invaded Poland from three sides and the Soviet Union from the east; Poland was defeated within weeks and partitioned, and German forces shot Polish civilians, clergy, intellectuals and Jews from the first weeks. In May 1940 an armoured thrust through the Ardennes broke the French front at Sedan and reached the Channel, cutting the Allied armies in two; the British escaped from Dunkirk, and France signed an armistice in June. Over southern England in the summer and autumn of 1940, RAF Fighter Command, directed by its air defence system, denied the Luftwaffe the air superiority needed for an invasion. In November 1940, on the Sudan–Ethiopia frontier, an Indian brigade under Slim took the fort of Gallabat but had to give it up when its tanks broke down and the Italian air force commanded the sky.",
        studies: [
          "poland-1939",
          "france-1940",
          "battle-of-britain",
          "gallabat",
        ],
      },
      {
        text: "In June 1941 Germany invaded the Soviet Union in a war of annihilation. Its armies won vast encirclements, but the Red Army raised new armies, and by December the Germans had been stopped before Moscow. Behind the front the Einsatzgruppen and other units began the Holocaust by shooting, and Soviet prisoners of war died in vast numbers through deliberate starvation.",
        studies: ["barbarossa"],
      },
      {
        text: "In October 1941 the Germans renewed their drive on Moscow. After new encirclements, mud and then frost stopped them within sight of the city, and on 5–6 December a Soviet counteroffensive, with fresh troops from the east, drove them back: the first major German defeat of the war. On 7 December Japan struck the US Pacific Fleet at Pearl Harbor, crippling its battleships but missing its carriers and bringing a united United States into the war. Its army advanced down the Malay Peninsula and took Singapore in February 1942, followed by the massacre of Chinese civilians in the Sook Ching. Japanese forces took Rangoon in March and drove the British, Indian and Chinese armies out of Burma; Slim's Burma Corps reached India as the monsoon broke, with the Indian refugees who had fled the country. In May, in the Coral Sea, the first battle fought entirely by carrier aircraft turned back the invasion of Port Moresby.",
        studies: [
          "moscow-1941",
          "pearl-harbor",
          "singapore-1942",
          "burma-1942",
          "coral-sea",
        ],
      },
      {
        text: "In 1942 the war turned in three theatres. At Midway American carrier forces, guided by intelligence that identified the objective, defeated Japan’s carrier striking force; the result altered the carrier balance but did not end the Pacific War. In Egypt, Second El Alamein was the British Army’s first clear, decisive victory over the Axis. At Stalingrad, urban fighting ended in a Soviet encirclement and the destruction of the trapped German Sixth Army.",
        studies: ["midway", "el-alamein", "stalingrad"],
      },
      {
        text: "On Guadalcanal, from August 1942 to February 1943, American forces held the island's airfield through a series of land, sea and air battles until the Japanese evacuated it; with Midway it marked the turning point of the Pacific War. In the Atlantic, the longest campaign of the war, the U-boat crisis peaked in March 1943; in May very-long-range aircraft, escort carriers, support groups, radar and direction-finding defeated the wolf packs, and Dönitz withdrew them from the North Atlantic. In Arakan a British advance on Akyab stalled before Donbaik in early 1943 and was driven back to its start line.",
        studies: ["guadalcanal", "battle-of-the-atlantic", "first-arakan"],
      },
      {
        text: "Kursk, in July 1943, was the last major German offensive on the Eastern Front, and its failure was followed by major Soviet counteroffensives, at an immense human cost to both sides. In June 1944 the Allied landings in Normandy opened the second front that they considered essential to defeating Germany; the campaign opened the way to the liberation of France and the advance into Germany.",
        studies: ["kursk", "normandy"],
      },
      {
        text: "In 1944 the Allies took the offensive on every front. In Arakan in February the encircled boxes of the 7th Indian Division held, supplied by air, against a Japanese envelopment, and in March Wingate's Chindits were flown in behind the Japanese lines in northern Burma. At Imphal and Kohima a Japanese offensive into India failed against garrisons supplied by air, and the starving Japanese army was destroyed, opening the reconquest of Burma. In Belorussia, Operation Bagration, launched as the Western Allies fought in Normandy, used deception and deep breakthroughs to destroy Army Group Centre and carry the Red Army to the Vistula, where it halted while the Germans crushed the Warsaw Uprising.",
        studies: [
          "admin-box",
          "operation-thursday",
          "imphal-kohima",
          "bagration",
        ],
      },
      {
        text: "In September 1944 an airborne and armoured thrust through the Netherlands, Market Garden, took every bridge but the last, at Arnhem, where the British airborne division was destroyed. In October Japan's last great fleet operation, aimed at the landing on Leyte, failed despite drawing Halsey away with a decoy, and its navy ceased to be a strategic force. In December Germany's last offensive in the west surprised the Americans in the Ardennes but was stopped at St Vith and Bastogne and short of the Meuse. In February and March 1945 US Marines took Iwo Jima from a garrison dug into tunnels and caves, at a cost that foreshadowed an invasion of Japan. In Burma in the same months Slim's Fourteenth Army seized Meiktila behind the Japanese armies holding the Irrawaddy and took Mandalay.",
        studies: [
          "market-garden",
          "leyte-gulf",
          "battle-of-the-bulge",
          "iwo-jima",
          "meiktila-mandalay",
        ],
      },
      {
        text: "In April 1945 the last great battles began in Europe and the Pacific. On Okinawa, the base needed for an invasion of Japan, the Japanese let the Americans land and fought from caves and ridges around Shuri while kamikazes struck the fleet; by June a large part of the island's civilian population had died, many ordered by the Japanese military to kill themselves. On the Oder, Zhukov's and Konev's fronts raced for Berlin, broke through at the Seelow Heights and took the city street by street; Hitler killed himself on 30 April, the garrison surrendered on 2 May and Germany capitulated within a week, amid mass violence against the city's civilians. The cost of Okinawa shaped American expectations of an invasion of Japan. In Burma the Fourteenth Army raced the monsoon south, and in early May a seaborne landing found Rangoon abandoned by the Japanese.",
        studies: ["okinawa", "berlin-1945", "rangoon-1945"],
      },
    ],
    wars: ["ww2"],
    courseSlugs: ["industrial-world-wars", "second-world-war"],
  },
];
export const collectionBattles = (c: Collection, battles: Battle[]) =>
  battles.filter((b) => inCollection(c, b));
// "334–326 BCE", "216 BCE – 451 CE" or "1793–1815"; catalog order is by date.
export function collectionPeriod(battles: Battle[]) {
  if (!battles.length) return "";
  const first = battles[0].year;
  const last = battles[battles.length - 1].year;
  if (first === last) return formatYear(first).replace(/ CE$/, "");
  if (first < 0 && last < 0) return `${Math.abs(first)}–${formatYear(last)}`;
  if (first < 0) return `${formatYear(first)} – ${formatYear(last)}`;
  return `${first}–${last}`;
}
