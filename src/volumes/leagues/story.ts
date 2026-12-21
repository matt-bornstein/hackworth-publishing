import { lineAt, type Chapter, type VolumeVisit } from '../contract'

type Passage = VolumeVisit<'leagues'>
type Scene = readonly [Passage['horizon'], Passage['ambience'], Passage['stand']]
const saloon = ['underwater', 'hall', 'ebony'] as const
const boat = ['underwater', 'engine', 'trunk'] as const
const deep = ['underwater', 'depths', 'stone'] as const
const islands = ['coast', 'sea', 'crate'] as const
const sea = ['sea', 'sea', 'crate'] as const
const ice = ['snow', 'wind', 'lattice'] as const
const venues = {
  steamer: sea, café: ['city','street','desk'], drydock: ['coast','street','crate'],
  hotel: ['city','street','trunk'], newsroom: ['city','street','desk'],
  brooklyn: ['city','sea','crate'], cabin: ['city','hall','trunk'],
  frigate: sea, poop: sea, forecastle: sea, horn: islands,
  overboard: sea, carapace: sea, platform: sea, watch: sea,
  anchorage: islands, stranded: islands, pinnace: islands,
  banks: ['desert','sea','stone'], storm: ['sea','wind','crate'],
  whirlpool: ['mountains','wind','trunk'], sargasso: sea, crater: ['cave','depths','crate'],
  cell: boat, dining: saloon, library: saloon, gallery: saloon,
  cabinet: ['underwater','hall','desk'], guest: ['underwater','engine','desk'],
  stair: boat, galley: boat, engine: boat, chart: saloon, port: saloon,
  organ: saloon, lock: boat, sickbay: boat, wheelhouse: ['cave','engine','ebony'],
  shelf: deep, meadow: deep, forest: deep, shadows: deep,
  coral: deep, glade: deep, fishery: deep, grotto: deep, wrecks: deep,
  ridge: deep, stonewood: deep, city: deep, icework: ['underwater','depths','lattice'],
  tikopia: islands, vanou: islands, beach: islands, copse: ['forest','garden','stone'],
  orchard: ['forest','garden','crate'], camp: islands,
  lava: ['cave','depths','stone'], grove: ['cave','garden','crate'],
  pack: ice, polar: ice, floes: ice, cape: ice, summit: ice,
  cottage: ['mountains','wind','desk'], haven: ['mountains','sea','trunk'],
} as const satisfies Record<string, Scene>
export type Venue = keyof typeof venues

// In playing order. The first performer owns the opening mark. On a turn
// the second takes it unless the sheet explicitly calls someone else.
const P = 'Aronnax', C = 'Conseil', L = 'Land', N = 'Nemo', F = 'Farragut'
const M = 'Mate', S = 'Steward', W = 'Watch', E = 'Engineer', H = 'Hercules'
type Cut = readonly [
  paragraph: number, motif: string, title: string, venue: Venue,
  light: Passage['light'], beat: string, cast: readonly string[], turn?: number, focus?: string,
]
type Division = readonly [title: string, length: number, cuts: readonly Cut[]]

// Gutenberg 164. A motif is the cue shared by the property master, the
// players and the maker of the little automata. It is never read aloud.
const chart = [
  ['A Shifting Reef', 21, [
    [1,'geyser','The Governor Higginson','steamer','sun','sight',['Baker',W],4],
    [8,'papers','A monster in the papers','café','dusk','dispute',['Journalist','Naturalist'],10],
    [13,'moravian','The Moravian at dawn','steamer','blue','alarm',[W,E],14],
    [16,'scotia','The Scotia at tea','steamer','sun','alarm',['Anderson','Carpenter'],18],
    [19,'triangle','Liverpool dry dock','drydock','morning','survey',[E,'Carpenter'],20],
  ]],
  ['Pro and Con', 23, [
    [1,'nebraska','Collections from Nebraska','hotel','morning','study',[P,C],5],
    [9,'unicorn','The New York Herald','newsroom','sun','lecture',[P,'Journalist'],13,P],
    [17,'campaign','Public opinion','brooklyn','sun','dispatch',['Journalist',E],19],
    [20,'hobson','A letter from Hobson','hotel','dusk','letter',[P]],
  ]],
  ['I Form My Resolution', 44, [
    [1,'resolve','A change of plans','hotel','sun','pace',[P],4],
    [11,'trunks','An indirect route to Paris','hotel','sun','pack',[C,P],23],
    [28,'welcome','Brooklyn pier','brooklyn','dusk','greet',[F,P,C],31,F],
    [32,'hermit','A cabin for two','cabin','dusk','pack',[P,C],36],
    [37,'moorings','Down the East River','brooklyn','dusk','dispatch',[F,E,P],42,F],
  ]],
  ['Ned Land', 39, [
    [1,'bounty','Two thousand dollars','frigate','sun','sight',[F,W,P],3],
    [7,'canadian','The Canadian','forecastle','morning','confide',[L,P],11],
    [13,'pressure','Off Cape Blanc','poop','dusk','seated',[P,L],25,P],
  ]],
  ['At a Venture', 34, [
    [1,'monroe','A call from the Monroe','frigate','sun','dispatch',[L,F,W],2],
    [4,'capeHorn','Rounding Cape Horn','horn','morning','sight',[P,C,W],10],
    [13,'reprieve','Three more days','poop','dusk','dispute',[W,F,E],16],
    [19,'lastChance','A voice in the dark','frigate','night','watch',[P,C,L],33,L],
  ]],
  ['At Full Steam', 76, [
    [1,'electric','The burning light','frigate','night','alarm',[L,F,P,W],6],
    [12,'roar','Midnight on the poop','poop','night','dispute',[F,P,L],20,L],
    [26,'mizzen','Morning on the Pacific','frigate','morning','sight',[P,L,F,W],31],
    [35,'speed','A race with steam','poop','sun','dispatch',[F,E,L,P],45,L],
    [47,'log','The measured mile','forecastle','sun','sight',[L,W,E,F],56],
    [60,'ricochet','The long afternoon','frigate','dusk','alarm',[F,P,'OldSalt'],67],
    [72,'spouts','A noiseless approach','forecastle','night','sight',[L,P],76],
  ]],
  ['An Unknown Species of Whale', 68, [
    [1,'swimmer','Overboard','overboard','night','swim',[P,C],8],
    [26,'moon','A voice in the moonlight','overboard','blue','swim',[C,P],37],
    [42,'sheetIron','An island of iron','carapace','night','inspect',[P,L,C],56],
    [60,'knock','The resonant hatch','carapace','morning','alarm',[L,P,C,M],67,M],
  ]],
  ['Mobilis in Mobili', 54, [
    [1,'blind','Five steps of darkness','cell','night','pace',[L,C,P],10,P],
    [15,'languages','Four languages','cell','blue','question',[N,P,M,L,C],26,L],
    [32,'rogues','The land of rogues','cell','blue','dispute',[L,P,C],41],
    [43,'monogram','A letter on the plate','cell','blue','meal',[P,L,C,S],48,P],
  ]],
  ['Ned Land’s Tempers', 27, [
    [1,'breath','The boat takes a breath','cell','morning','survey',[P,C,L],7],
    [14,'breakfast','The measure of time','cell','blue','pace',[L,C,P],20,L],
    [24,'voice','French at last','cell','blue','alarm',[S,L,C,P,N],27,N],
  ]],
  ['The Man of the Seas', 110, [
    [1,'stranger','The stranger’s answer','cell','blue','question',[N,P,L,C],11],
    [22,'liberty','The terms of liberty','cell','morning','dispute',[P,N,L,C],38,L],
    [47,'name','A captain without a name','cell','morning','greet',[N,P,C,L,S],51,N],
    [56,'banquet','A breakfast of the sea','dining','morning','meal',[P,N],63],
    [71,'volumes','Twelve thousand volumes','library','sun','tour',[P,N],76],
    [87,'masters','The masters of the saloon','gallery','sun','tour',[N,P],93],
    [96,'conch','A conchologist’s fortune','gallery','blue','inspect',[P,N],102],
    [105,'neighbours','Adjoining cabins','guest','morning','tour',[P,N],107],
  ]],
  ['All by Electricity', 37, [
    [1,'battery','Nemo’s instruments','cabinet','sun','lecture',[N,P],8],
    [17,'telegram','The cage of the stair','stair','blue','tour',[P,N],24],
    [30,'kettle','The electric galley','galley','morning','tour',[N,P],31],
    [32,'dynamo','The engine room','engine','blue','lecture',[N,P],36],
  ]],
  ['Some Figures', 45, [
    [1,'drawing','The drawing on the divan','gallery','sun','seated',[N,P],11,N],
    [22,'lens','Through the pilot’s glass','chart','blue','lecture',[N,P],29],
    [35,'island','The secret workshops','vanou','dusk','survey',[N,M,H],38],
    [39,'riches','A question of cost','gallery','sun','confide',[P,N],44],
  ]],
  ['The Black River', 39, [
    [1,'oceans','The watery globe','chart','blue','survey',[P,N],5],
    [8,'noon','The platform at noon','platform','sun','sextant',[N,P],12,N],
    [14,'current','Following the Black River','chart','morning','study',[P,N],16,P],
    [19,'palace','A palace in the dark','gallery','night','alarm',[L,P,C],25,C],
    [28,'shoals','The two windows','port','blue','watch',[P,L,C],36,C],
    [38,'ink','An evening’s work','guest','night','write',[P]],
  ]],
  ['A Note of Invitation', 65, [
    [1,'journal','The journal begins','gallery','morning','study',[P],8],
    [9,'salute','The second’s refrain','watch','morning','sight',[P,M],12],
    [17,'invitation','The invitation','guest','sun','letter',[P,L,C],22],
    [28,'crespo','The rock on the chart','chart','dusk','lecture',[P,L,C],32],
    [34,'air','Nemo explains the forest','dining','morning','meal',[N,P],44],
  ]],
  ['A Walk on the Sea Bottom', 31, [
    [1,'refusal','Ned declines','lock','morning','dispute',[L,N,C,P],9,C],
    [10,'boots','Copper and rubber','lock','blue','equip',[P,N,C,H],17],
    [20,'footprints','A first step on the sand','shelf','sun','trek',[P,N,C,H],23],
    [25,'garden','The garden of anemones','meadow','morning','inspect',[C,P,N,H],29,N],
  ]],
  ['A Submarine Forest', 25, [
    [1,'vertical','The upright forest','forest','blue','trek',[N,P,C,H],5],
    [8,'spider','A rest among the weeds','forest','blue','rest',[P,C,N,H],12,N],
    [13,'lamps','Below the last daylight','shadows','night','trek',[N,H,P,C],15,P],
    [16,'otter','The return march','meadow','dusk','sight',[H,N,C,P],18,P],
    [20,'sharks','Two shadows pass','shelf','blue','hide',[N,P,C,H],23],
  ]],
  ['4,000 Leagues in the Pacific', 31, [
    [1,'nets','The morning haul','platform','morning','haul',[P,H,N,M],3],
    [5,'pulse','The pulse of the sea','watch','sun','lecture',[N,P],14],
    [17,'passage','The south-east passage','port','blue','watch',[P,C,L],19],
    [20,'hawaii','The mountains of Hawaii','anchorage','morning','sight',[P,H]],
    [21,'summons','Called from a book','library','blue','read',[P,C],23],
    [26,'florida','The Florida, Sunderland','port','night','vigil',[C,P,L],29],
  ]],
  ['Vanikoro', 52, [
    [1,'builders','The makers of islands','port','sun','lecture',[P,N],3],
    [6,'wall','The wall of Clermont','anchorage','dusk','watch',[P,C],8],
    [10,'christmas','Christmas in the Hebrides','chart','morning','lecture',[P,N],12],
    [20,'vanikoro','The double island','anchorage','sun','confide',[N,P],26],
    [27,'perouse','La Perouse sets sail','steamer','morning','dispatch',['Perouse','Langle'],28],
    [30,'dillon','Dillon at Tikopia','tikopia','sun','trade',['Dillon','Trader'],34],
    [36,'astrolabe','The Astrolabe at Vanou','vanou','morning','inspect',['Urville','Guide'],39],
    [43,'tin','Instructions in tin','port','blue','letter',[N,P],50,N],
  ]],
  ['Torres Straits', 53, [
    [1,'year','A New Year at sea','platform','morning','greet',[C,P],5,C],
    [6,'coralSea','Beyond the Coral Sea','anchorage','sun','watch',[P,C],9],
    [11,'straits','The shoals of Torres','stranded','sun','alarm',[L,P,C],17],
    [18,'incident','An incident, not a loss','stranded','dusk','lecture',[N,P,M],22,N],
    [28,'leave','An island within reach','stranded','blue','question',[L,P,C],38,C],
    [42,'hunger','For the shore','pinnace','morning','row',[L,C,P],53,P],
  ]],
  ['A Few Days on Land', 79, [
    [1,'coconut','A taste of dry land','beach','sun','inspect',[L,C,P],10,P],
    [20,'bread','The breadfruit oven','orchard','sun','cook',[L,P,C],31],
    [37,'sago','The laden boat','beach','dusk','pack',[L,C,P],39,P],
    [40,'parrots','A prairie of parrots','copse','morning','trek',[L,C,P],46],
    [50,'plumes','Birds of paradise','copse','sun','sight',[P,C,L],54,L],
    [59,'nutmeg','The nutmeg tree','orchard','sun','inspect',[C,P,L],65,C],
    [71,'pouch','The moving thicket','copse','dusk','trek',[L,P,C],73,L],
    [75,'picnic','A question over supper','camp','dusk','cook',[C,L,P],78],
  ]],
  ['Captain Nemo’s Thunderbolt', 105, [
    [1,'picnicEnds','The interrupted picnic','camp','dusk','alarm',[P,L,C],6],
    [10,'blackKeys','Only the black keys','organ','night','play',[N,P],14],
    [25,'tidePool','The coral at low water','stranded','morning','sight',[P,L,C],27],
    [31,'left','A left-handed shell','stranded','sun','inspect',[P,C],39,P],
    [43,'canoes','The encircling canoes','stranded','dusk','alarm',[C,P],46],
    [50,'algebra','An interruption to algebra','cabinet','blue','write',[N,P],54],
    [67,'prediction','D’Urville and the tide','cabinet','night','confide',[N,P],72,N],
    [74,'ceiling','Footsteps overhead','guest','night','vigil',[P,C],79,P],
    [82,'clock','Five minutes to spare','gallery','blue','pace',[P,N],84],
    [98,'afloat','Back on the tide','stair','sun','alarm',[L,N,C,P],105],
  ]],
  ['“Ægri Somnia”', 44, [
    [1,'timor','The Sea of Timor','chart','morning','study',[P,N],6],
    [8,'sparks','An ocean of sparks','port','night','watch',[P,C,L],12],
    [15,'glass','The forbidden horizon','platform','rain','sight',[N,M,P],21,P],
    [28,'bolts','The cell again','cell','night','dispute',[L,P,C],32],
    [34,'dream','A breakfast in silence','cell','blue','meal',[C,L,P],44,P],
  ]],
  ['The Coral Kingdom', 62, [
    [1,'awake','Waking in freedom','watch','morning','question',[P,C,L,M],5,M],
    [8,'doctor','A question of medicine','gallery','blue','question',[N,P],12],
    [21,'patient','By a sailor’s bedside','sickbay','night','tend',[P,N,'Seaman'],33],
    [37,'anotherWalk','Another invitation','platform','morning','confide',[N,P],41],
    [44,'vermilion','Branches of vermilion','coral','blue','trek',[N,P,C,L],47],
    [49,'cross','The cross in the glade','glade','night','prayer',[N,P,C,L],53,N],
    [56,'sleep','Beyond the reach of men','watch','blue','vigil',[P,N],60],
  ]],
  ['The Indian Ocean', 31, [
    [1,'questions','The enigma of the captain','guest','blue','write',[P,C],3],
    [5,'polish','The lantern keeper','watch','sun','sextant',[M,H,P],6],
    [7,'boxes','The notes of Conseil','port','blue','lecture',[C,P],11,C],
    [13,'keeling','Keeling Island','anchorage','morning','haul',[P,H],15,P],
    [16,'argonauts','A fleet of argonauts','platform','dusk','sight',[P],18],
    [22,'milk','The milk sea','watch','night','watch',[C,P],26],
  ]],
  ['Captain Nemo’s Proposal', 60, [
    [1,'ceylon','The pearl of India','chart','sun','lecture',[P,N,M],3],
    [9,'casual','A casual question','gallery','blue','question',[N,P],15],
    [18,'definition','What is a pearl?','gallery','morning','lesson',[P,L,C],29],
    [38,'slip','A slip of the tongue','gallery','dusk','dispute',[L,P,C],57,C],
  ]],
  ['A Pearl of Ten Millions', 64, [
    [1,'beforeDawn','Four in the morning','stair','night','greet',[N,P,S],7],
    [10,'manaar','The Gulf of Manaar','pinnace','blue','row',[N,P,L,C],16],
    [18,'shallow','In the shallows','pinnace','morning','equip',[P,N,C,L],26],
    [27,'oysters','The oyster bank','fishery','morning','trek',[P,N,L,C],30],
    [32,'pearl','The giant tridacna','grotto','blue','inspect',[N,P,L,C],33],
    [34,'fisher','The solitary diver','fishery','sun','hide',['Diver',N,P,C,L],39],
    [48,'gift','The gift of pearls','pinnace','sun','tend',[N,'Diver',C,L,P],51],
    [53,'thanks','A debt discharged','pinnace','sun','row',[N,L,P,C],56],
    [61,'country','A country of his own','platform','morning','confide',[P,N],63],
  ]],
  ['The Red Sea', 79, [
    [1,'where','Where next?','platform','sun','question',[L,P],10],
    [13,'muscat','Muscat to Aden','banks','sun','sight',[P,C],16],
    [18,'mocha','The gates of the Red Sea','banks','morning','watch',[P],21],
    [22,'sponges','The garden of sponges','port','sun','inspect',[P,C],23],
    [24,'historians','The sea of the ancients','banks','sun','lecture',[N,P],30,N],
    [39,'red','The colour of water','banks','dusk','question',[P,N],43],
    [57,'ring','A passage beneath','watch','dusk','lecture',[N,P],71,N],
  ]],
  ['The Arabian Tunnel', 68, [
    [1,'dugong','A dark shape to starboard','banks','morning','sight',[L,P,C,N],11,N],
    [21,'pursuit','The dugong turns','pinnace','sun','row',[L,P,C],37,L],
    [44,'swallows','The straits of Jubal','banks','sun','haul',[P,H,C],46],
    [48,'suez','The floating light of Suez','banks','night','watch',[P,N],52],
    [57,'tunnel','In the pilot’s cage','wheelhouse','night','steer',[N,P,'Pilot'],64,N],
  ]],
  ['The Grecian Archipelago', 106, [
    [1,'europe','European waters','anchorage','morning','greet',[P,L,C],9],
    [10,'bargain','By the lantern','watch','sun','seated',[L,P,C],30],
    [49,'proteus','The shepherd of the seals','chart','morning','lecture',[N,P],54],
    [55,'pesca','Nicholas of Cape Matapan','port','night','watch',[P,N,'Pesca'],61],
    [65,'ingots','An address on the chest','gallery','blue','pack',[N,P,H],70,H],
    [76,'cargo','A cargo in the night','guest','night','vigil',[P],78],
    [80,'heat','Forty-two degrees','gallery','dusk','study',[P,N,L,C],85],
    [95,'santorin','The fires of Santorin','port','dusk','watch',[N,P],102],
  ]],
  ['48 Hours in the Mediterranean', 26, [
    [1,'express','An express crossing','port','sun','watch',[P,C,L],4,L],
    [6,'barrier','A barrier between seas','chart','blue','lecture',[P,C],13],
    [25,'gibraltar','The Pillars of Hercules','port','night','sight',[P,C],26,P],
  ]],
  ['Vigo Bay', 65, [
    [1,'atlantic','The open Atlantic','platform','morning','sight',[P,L,C],3],
    [4,'nine','Tonight at nine','guest','morning','confide',[L,P],12,L],
    [15,'baggage','The lightest luggage','guest','dusk','write',[P],20],
    [24,'chime','The eighth stroke','gallery','blue','pace',[P],27],
    [29,'delay','At the library door','library','night','vigil',[P,N],33],
    [40,'convoy','Vigo in 1702','steamer','dusk','survey',['Renaud',W],47],
    [49,'piastres','The treasury in the sand','wrecks','blue','salvage',[H,M],53],
    [55,'barren','Barren wealth?','port','blue','dispute',[P,N],64],
  ]],
  ['A Vanished Continent', 53, [
    [1,'bankers','A word about bankers','guest','morning','question',[L,P],7],
    [13,'westward','Noon bearings','watch','sun','sextant',[M,P],16],
    [18,'midnight','An invitation at eleven','guest','night','greet',[N,P],23,N],
    [26,'noLight','Leaving the lamps behind','lock','night','equip',[P,N],28],
    [29,'rain','Rain beneath the sea','ridge','night','trek',[P,N],32],
    [35,'basalt','A petrified wood','stonewood','night','trek',[N,P],39],
    [40,'crater','The mountain of fire','ridge','blue','sight',[P,N],45,P],
    [47,'atlantis','The name on the rock','city','night','inspect',[N,P],49],
  ]],
  ['The Submarine Coal-Mines', 46, [
    [1,'mud','A changing sea floor','port','blue','watch',[P,C],4],
    [5,'harbour','A subterranean harbour','crater','night','lecture',[N,P],14],
    [27,'caldera','The rim of the lake','lava','blue','trek',[C,L,P],32,P],
    [37,'honey','The dragon-tree hive','grove','morning','inspect',[L,P,C],42],
    [46,'miners','The lantern on the lake','lava','night','sight',[P,C,L]],
  ]],
  ['The Sargasso Sea', 15, [
    [1,'weed','The floating prairie','sargasso','sun','sight',[P,L,C],3],
    [5,'margins','A reader in the margins','library','blue','read',[P]],
    [6,'camera','Photograph of the abyss','port','night','expose',[N,P],11,N],
  ]],
  ['Cachalots and Whales', 71, [
    [1,'arithmetic','Counting the crew','guest','morning','lesson',[P,L,C],12,C],
    [19,'homesick','Too many for three','guest','blue','confide',[C,P,L],23,C],
    [25,'whale','The southern whale','platform','sun','seated',[L,P,C],35,L],
    [47,'mercy','Leave them in peace','watch','sun','dispute',[L,N,P,C],53,N],
    [57,'cachalots','The second school','platform','blue','sight',[N,P,L,C],65,L],
    [66,'reserve','Different trades','watch','dusk','dispute',[L,N,P],71,P],
  ]],
  ['The Iceberg', 40, [
    [1,'berg','First ice','pack','morning','sight',[P,L,C],4],
    [5,'south','A way to the pole','pack','sun','dispute',[N,P],18,N],
    [21,'reservoirs','The wager of air','pack','dusk','lecture',[P,N],30],
    [35,'under','Under the ice shelf','port','night','watch',[P,C,N],40,N],
  ]],
  ['The South Pole', 51, [
    [1,'open','An open sea','polar','morning','greet',[P,N,C],6],
    [7,'landing','The first footprint','floes','blue','trek',[N,P,C],11],
    [14,'nests','A nesting ground','cape','blue','inspect',[C,P,N],15,N],
    [16,'seals','The seal nursery','floes','morning','inspect',[P,C],20],
    [24,'morses','A concert of morses','cape','sun','trek',[C,P],31],
    [33,'equinox','One more noon','floes','dusk','sextant',[N,P,C],37,N],
    [40,'clearing','Hope of a clearing','polar','morning','watch',[N,P],42],
    [43,'pole','The long sunset','summit','dusk','sextant',[N,P],50,N],
  ]],
  ['Accident or Incident?', 63, [
    [1,'list','A list to starboard','gallery','night','alarm',[P,C,L],4,L],
    [11,'caprice','A caprice of nature','chart','blue','question',[P,N,C,L],24],
    [32,'prism','The dazzling corridor','port','morning','watch',[C,P,L],40,C],
    [43,'reverse','Going astern','gallery','blue','pace',[P,C,L],49,L],
    [52,'author','The author’s own book','library','blue','read',[P,C,L],54],
    [59,'sealed','Both ends closed','chart','night','alarm',[P,N,C,L],61],
  ]],
  ['Want of Air', 48, [
    [1,'hours','Two days of air','gallery','blue','lecture',[N,P,C,L],9],
    [10,'offer','Ned volunteers','lock','blue','greet',[L,P,C],12],
    [15,'cutters','The first watch on the ice','icework','night','cut',[L,H,M],16],
    [17,'narrow','The narrowing walls','icework','blue','cut',[P,N,H],19,P],
    [20,'thaw','An idea in the dark','cabinet','night','question',[P,N],30],
    [35,'boil','The stills at work','galley','blue','survey',[N,P,H],37,N],
    [39,'share','A breath for another','guest','night','tend',[C,P],40],
    [41,'lastWatch','The last watch','icework','blue','cut',[L,C,H],43],
    [45,'break','The ice gives way','gallery','blue','alarm',[C,P,L],47],
    [48,'loan','The last of the air','library','night','tend',[L,P,C]],
  ]],
  ['From Cape Horn to the Amazon', 20, [
    [1,'oxygen','A feast of oxygen','polar','morning','greet',[P,C,L],6,L],
    [12,'falklands','Cape Horn and the Falklands','anchorage','blue','sight',[P,L],13],
    [14,'amazon','Fresh water at sea','port','sun','watch',[P,C],16],
    [17,'ray','The spotted ray','platform','sun','inspect',[C,P,L],19],
  ]],
  ['The Poulps', 64, [
    [1,'legend','The picture at St. Malo','gallery','morning','lesson',[C,L,P],16,C],
    [18,'alector','The evidence of the Alector','chart','blue','lecture',[P,L,C],24,P],
    [28,'poulp','Eight arms at the port','port','blue','watch',[C,P,L],36,C],
    [43,'stopped','The screw stands still','gallery','blue','question',[P,N,L,C,M],46],
    [58,'inkCloud','A cloud of ink','platform','dusk','alarm',[N,L,P,C],63,N],
  ]],
  ['The Gulf Stream', 40, [
    [1,'mourning','After the struggle','watch','dusk','vigil',[N,P],3],
    [4,'hatteras','Off Cape Hatteras','platform','blue','dispute',[L,P],10],
    [16,'manuscript','Nemo’s manuscript','cabinet','dusk','write',[N,P],22,N],
    [27,'slavery','A second refusal','cabinet','blue','dispute',[P,N],29],
    [38,'weather','The low clouds','guest','blue','confide',[L,P,C],39,L],
    [40,'hurricane','The hurricane','storm','rain','alarm',[N,P]],
  ]],
  ['From 47° 24′ to 17° 28′', 17, [
    [1,'cod','The Bank of Newfoundland','port','sun','watch',[P,C],2],
    [3,'cable','The Atlantic cable','port','blue','inspect',[P],6],
    [7,'circles','A widening search','platform','sun','sextant',[N,P],10,N],
    [12,'avenger','The Avenger','port','blue','vigil',[P,N],15],
  ]],
  ['A Hecatomb', 53, [
    [1,'silence','An unanswered question','gallery','blue','question',[P,N],2,P],
    [3,'flagless','A ship without colours','platform','sun','sight',[L,P,C],13],
    [21,'blackFlag','The black banner','watch','sun','dispute',[N,L,P,C,M],25,P],
    [33,'judge','The judge','platform','dusk','vigil',[N,P,M],36,N],
    [37,'decision','A desperate agreement','guest','night','confide',[P,L,C],41],
    [44,'thirdHour','The silent watch','platform','blue','watch',[P,N],46],
    [48,'closed','The vanishing chance','stair','morning','alarm',[L,P,C],50],
    [51,'sinking','A ship goes down','port','blue','vigil',[P,N],52],
    [53,'portrait','Beneath the portraits','cabinet','night','grief',[N]],
  ]],
  ['Captain Nemo’s Last Words', 41, [
    [1,'whisper','A whispered departure','guest','blue','confide',[L,P],8],
    [13,'land','The promise of land','storm','rain','sight',[P]],
    [14,'farewell','An hour in the museum','gallery','sun','tour',[P]],
    [15,'notes','Notes beneath the coat','guest','night','pack',[P],18],
    [20,'enough','The last chord','organ','night','play',[P,N],24],
    [27,'escape','Into the boat','pinnace','night','row',[P,L,C],31],
    [34,'maelstrom','The Maelstrom','whirlpool','night','alarm',[L,C,P],40,P],
  ]],
  ['Conclusion', 9, [
    [1,'loffoden','A fisherman’s cottage','cottage','morning','tend',[C,P,L],2],
    [4,'revision','The corrected log','cottage','sun','write',[P],5],
    [6,'answer','The last question','haven','dusk','vigil',[P],8],
  ]],
] as const satisfies readonly Division[]

type Direction = typeof chart[number][2][number]
export type Motif = Direction[1]
export type Player = Direction[6][number]
export type Visit = Passage & {
  venue: Venue
  motif: Motif
  beat: Direction[5]
  players: readonly Player[]
  focus: Player
}

const numbers = 'I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI XXII XXIII'.split(' ')
export const chapters: Chapter[] = chart.map(([title], i) => ({
  title, number: numbers[i % 23], part: i < 23 ? 'Part One' : 'Part Two',
}))
export const paragraphCounts: number[] = chart.map(([, length]) => length)
export const settings: Visit[][] = chart.map(([, , cuts], i) =>
  cuts.map(([para, motif, title, venue, light, beat, players, turn, focus]: Direction): Visit => {
    const number = i + 1
    const [horizon, ambience, stand] = venues[venue]
    return {
      id: `leagues-${number}-${para}`, volume: 'leagues', line: lineAt(number, para),
      turn: turn && lineAt(number, turn), title, venue, light, beat, players, motif,
      focus: focus ?? players[1] ?? players[0], horizon, ambience, stand,
    }
  }),
)
