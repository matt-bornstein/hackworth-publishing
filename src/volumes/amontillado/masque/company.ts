import { portrait, type Body, type Portrait, type PortraitHair, type Study } from '../../../cast/portrait'
import { dress, type Dress } from './dress'
import { cropped, queue, upsweep } from './hair'
import { millinery, type Hat } from './hats'
import { gold, ivory, ink, pewter } from './loom'

function face(skull: Study['skull'], planes: Study['planes'], orbit: Study['orbit'], nose: Study['nose'],
  mouth: Study['mouth'], pigment: Study['pigment']): Study {
  return { skull, planes, orbit, nose, mouth, pigment }
}

function local(key: string, name: string, donor: Body, study: Study, motion: Portrait['motion'],
  hair: PortraitHair, clothes: Dress, hat: Hat, stubble = 0) {
  return portrait(`amontillado:campo-${key}:carnival`, {
    name, donor, study, motion, hair, stubble, wardrobe(f) {
      dress(f, clothes)
      millinery(f, hat)
    },
  })
}

// The names identify theatrical business, not additional people named by
// Poe. The portrait keys are independent of the printed roles of the leads.
export const locals = {
  violin: local('arco', 'The violinist', 'guest',
    face([-4, 5, -7, 2, 3], [2, 4, 6, -4, 3, 8], [-1, 2, -.87, 3, 3, -2], [8, 3, -4, 3, 2],
      [7, 14, 3, 1, -2], [0xb67351, 0x63745a, 38]),
    [.023, 1.017, .137, .109, .685], queue([0x513425, 0xb98256], [36, 51, 43, 103, 118], -11, 8, 1, 139), {
      name: 'Saffron frock · damson vest', frame: [[174, 122, 119], [154, 132, 104], [183, 161, 134], [201, 137, 103]],
      arm: [68, 63, 52, 57, 41], colours: [0xaa5826, 0x4f243b, 0xe8bd74], weave: 'rib', cut: ['short', .432],
    }, { style: 'slouch', dye: 0x352125, ribbon: 0xbb873c, cant: -.27, visor: ['domino', 0x362031, 0xab863e, .85] }, .37),
  reed: local('piva', 'The reed player', 'george',
    face([4, -7, 7, -1, 4], [5, 1, 9, 5, 6, 7], [3, -2, 1.16, -2, -1, 4], [14, 4, -3, 5, -2],
      [-3, 7, 1, -2, 1], [0xbd8561, 0x594633, 57]),
    [.062, .89, .13, -.027, .678], cropped([0x463731, 0xcebe9c], [24, 37, 27, 108, 126], 6, 2.43, .67), {
      name: 'Petrol blue wool · shot silk stock', frame: [[181, 141, 124], [168, 155, 127], [201, 171, 145], [212, 148, 101]],
      arm: [76, 68, 54, 61, 39], colours: [0x22535b, 0x8d3a31, 0xb79160], weave: 'linen', cut: ['short', .576],
    }, { style: 'berretto', dye: 0x8a2f2b, ribbon: 0xc88b48, cant: -.73, visor: ['lacquer', 0x3b2523, 0xe1ad51, -1.4] }, .63),
  drum: local('tamburo', 'The tambourine player', 'lady',
    face([5, 7, -3, -2, 4], [4, 6, -3, -2, -3, -3], [-2, 1, 1.28, 7, 1, 4], [13, -3, 4, -3, -2],
      [12, 16, 3, 3, 1], [0x9b583c, 0x4e2f22, 27]),
    [-.024, 1.174, .103, .29, .649], upsweep([0x241510, 0x764534], 11, 14, 29, 2, 54), {
      name: 'Flame silk · blue caraco', frame: [[202, 137, 153], [148, 128, 112], [171, 157, 122], [174, 128, 98]],
      arm: [68, 57, 46, 49, 38], colours: [0x2f566d, 0xba4222, 0xebbf93], weave: 'rib',
      cut: ['caraco', 163, 343, 232, 17],
    }, { style: 'coiffure', dye: 0xb43829, ribbon: 0xe4a743, cant: -.68, plume: 0xdb7544,
      visor: ['wing', 0xb43220, 0xdca562, 2.81] }),

  partner: local('inchino', 'The gentleman in a larva', 'gatsby',
    face([-3, 9, 6, 1, -3], [-3, 6, 2, 4, 4, 7], [3, -2, 1, 1, 6, 2], [3, 9, -1, 4, 1],
      [9, -4, 1, -1, 1], [0xda9a78, 0x3b573b, 33]),
    [-.033, .968, .114, .162, .727], queue([0x76645b, 0xdccdb0], [39, 52, 37, 97, 117], 9, 13, 3, 147, .27), {
      name: 'Midnight velvet · claret cutaway', frame: [[189, 141, 126], [156, 124, 118], [194, 179, 138], [213, 136, 113]],
      arm: [81, 64, 57, 59, 41], colours: [0x242846, 0x7e2934, 0xebba6f], weave: 'vine', cut: ['frock', .789],
    }, { style: 'tricorne', dye: 0x201924, ribbon: 0xe6ad5a, cant: .154, plume: 0x9e3739,
      visor: ['larva', ivory, 0xd9bc89, -1.6] }),
  dancer: local('primavera', 'The lady with the painted fan', 'jordan',
    face([-7, 6, -3, 2, -1], [3, 4, 1, -6, 2, 2], [2, 1, -1.2, 3, 1, 5], [-5, -2, 3, 1, 2],
      [11, 13, 2, 1, -1], [0xe9b395, 0x687d67, 29]),
    [-.048, 1.138, .081, .206, .668], upsweep([0x8c674a, 0xf7e4b7], -7, 38, 39, 3, 49, .21), {
      name: 'Jade taffeta · pearl petticoat', frame: [[225, 151, 162], [131, 118, 103], [167, 153, 119], [182, 126, 108]],
      arm: [62, 52, 43, 47, 37], colours: [0x366f69, 0xefd7b5, 0xd9b26c], weave: 'pomegranate',
      cut: ['pannier', 141, 456, 275, 21],
    }, { style: 'coiffure', dye: 0x357a70, ribbon: 0xb53441, cant: .729, plume: ivory, veil: 0xe3d5b5,
      visor: ['leaf', 0xf6e3bc, 0xcb9141, 2.2] }),

  maker: local('cartapesta', 'The mask maker', 'henry',
    face([1, -7, 2, 7, 5], [-3, 1, 8, 6, -3, 5], [1, -4, -2, -4, -3, 2], [17, 7, -3, 3, 3],
      [16, 4, -1, -1, 3], [0xb37453, 0x6e603b, 64]),
    [.091, .842, .14, .057, .627], cropped([0x594137, 0xd6c5aa], [24, 31, 20, 104, 118], 4, -1.73, .72), {
      name: 'Buckskin bib · undyed tow', frame: [[193, 172, 139], [187, 187, 131], [199, 176, 149], [194, 141, 118]],
      arm: [73, 64, 56, 63, 44], colours: [0xb8aa91, 0x63341e, 0xb99959], weave: 'linen', cut: ['workshop', .68],
    }, { style: 'calotte', dye: 0x71352a, ribbon: 0x524034, cant: -.12 }, .764),
  loupe: local('monocolo', 'The buyer with a quizzing glass', 'nick',
    face([6, 11, 7, -3, 2], [-4, -1, 5, -3, -4, 7], [-2, 4, 1.36, 4, 1, 4], [-7, 8, -4, 2, -3],
      [4, 2, 2, -2, 2], [0xc98a62, 0x697571, 43]),
    [.058, .994, .125, -.057, .703], queue([0x593623, 0xad815a], [34, 46, 29, 102, 119], 16, 7, 2, 179, .25), {
      name: 'Old gold riding coat · peacock silk', frame: [[182, 134, 122], [157, 151, 108], [183, 154, 137], [194, 116, 107]],
      arm: [67, 64, 53, 54, 41], colours: [0xaf7c37, 0x204c4b, 0xe3bc78], weave: 'vine', cut: ['rider', .741],
    }, { style: 'slouch', dye: 0x40213d, ribbon: 0xc5a05e, cant: .4, visor: ['harrier', 0x672327, gold, 1.3] }, .185),
  mirror: local('specchio', 'The lady in a moretta', 'daisy',
    face([4, 8, -6, 3, -2], [5, 6, -2, -4, -1, -5], [2, -3, 1.07, 6, 4, 2], [9, 2, 3, -3, -1],
      [16, 13, 2, 4, 1], [0xe0a879, 0x644320, 32]),
    [-.008, 1.076, .079, .094, .64], upsweep([0x471c11, 0xb15d34], 12, 21, 34, 1, 52), {
      name: 'Balsam mantle · copper underdress', frame: [[213, 143, 122], [146, 118, 101], [161, 139, 117], [169, 114, 103]],
      arm: [61, 48, 44, 47, 34], colours: [0x31453f, 0xaf592e, 0xa27946], weave: 'vine', cut: ['sack', 119, 373, 251, 15],
    }, { style: 'hood', dye: 0x332a2f, ribbon: 0x975231, cant: -.46, veil: 0x483a42, visor: ['moretta', ink, 0x352c2d, 1.2] }),

  silk: local('seta', 'The silk merchant', 'myrtle',
    face([7, -4, 9, 2, 4], [6, 3, -4, 7, -5, -3], [2, -1, 1, -3, 1, 3], [9, 2, 4, 3, 1],
      [17, 11, 1, 1, -1], [0xc38b6a, 0x463927, 52]),
    [.047, 1.179, .113, .186, .641], upsweep([0x352320, 0xaf9377], -11, 9, 27, 0, 50, .53), {
      name: 'Mulberry waist · striped apron', frame: [[222, 161, 151], [173, 166, 117], [189, 189, 144], [186, 137, 103]],
      arm: [69, 62, 52, 54, 41], colours: [0x713949, 0x3f4857, 0xbf956f], weave: 'rib', cut: ['apron', 136, 351, 254, 13],
    }, { style: 'coif', dye: ivory, ribbon: 0x54253b, cant: .35 }),
  purse: local('borsa', 'The matron with the beaded purse', 'lady',
    face([-4, -5, 5, -1, -1], [-4, 2, 3, 7, 3, 6], [1, -1, -1.7, 2, 2, -1], [-6, 8, -4, 5, -2],
      [6, 3, 1, -2, 2], [0xc58a6a, 0x6e5032, 56]),
    [.037, .907, .093, .057, .676], upsweep([0x6e554c, 0xe6d6be], 6, 13, 31, 2, 44, .73), {
      name: 'Garnet silk · pinked skirts', frame: [[223, 164, 169], [157, 148, 128], [173, 162, 124], [185, 119, 103]],
      arm: [66, 61, 48, 49, 39], colours: [0x7f2334, 0xb2686d, 0xe3c09a], weave: 'pomegranate',
      cut: ['polonaise', 111, 416, 286, 18],
    }, { style: 'tricorne', dye: 0x312429, ribbon: 0xc9ac71, cant: .432, veil: 0xc78978, visor: ['wing', 0x41363c, gold, 2.4] }),
  broker: local('campione', 'The customer comparing ribbons', 'wolfshiem',
    face([6, 7, 11, -1, 3], [-2, -3, 3, 7, 5, 6], [2, -4, -1.1, -2, 3, -3], [13, 9, -2, 4, 2],
      [14, 4, 3, 2, -1], [0xb1785a, 0x644126, 48]),
    [.029, 1.069, .164, .122, .687], queue([0x45332a, 0xb38a62], [27, 39, 33, 116, 113], -13, 6, 2, 119, .37), {
      name: 'Walnut faille · olive buttons', frame: [[215, 189, 141], [206, 221, 147], [217, 203, 153], [208, 151, 133]],
      arm: [84, 79, 65, 72, 51], colours: [0x673822, 0x726730, 0xe2b07a], weave: 'vine', cut: ['frock', .689],
    }, { style: 'tricorne', dye: 0x443027, ribbon: 0x916831, cant: -.12, visor: ['larva', 0xd7cba9, pewter, -.61] }),

  usher: local('biglietti', 'The theatre usher', 'tom',
    face([4, -9, -5, 1, -2], [3, 4, 5, 2, -2, 4], [3, 2, 1.4, 3, -2, 3], [4, 8, -3, 1, 3],
      [4, 13, 2, -1, -2], [0xb87e5a, 0x6d5031, 46]),
    [.016, .897, .145, .061, .735], queue([0x463838, 0xb2a993], [33, 46, 36, 109, 115], 4, 9, 2, 159, .46), {
      name: 'Theatre livery · brass frogs', frame: [[199, 163, 134], [175, 163, 117], [215, 199, 152], [231, 167, 135]],
      arm: [86, 78, 61, 66, 47], colours: [0x2c2435, 0x992630, 0xecbe61], weave: 'rib', cut: ['livery', .765],
    }, { style: 'tricorne', dye: 0x26212a, ribbon: 0xd8a95d, cant: .008, plume: 0xb0362d }, .298),
  patron: local('palco', 'A patron of the theatre', 'myrtle',
    face([-6, 8, -6, 4, -1], [-4, 6, 3, -6, 5, 7], [-2, 2, -1.6, 5, 1, 6], [-8, 5, -3, -3, -1],
      [7, 12, 3, 2, 2], [0xe9b585, 0x46707a, 38]),
    [-.026, 1.096, .088, .139, .661], upsweep([0x4d2c25, 0xc69b70], 2, 32, 31, 3, 53), {
      name: 'Figured violet · coral taffeta', frame: [[198, 143, 161], [136, 131, 104], [171, 164, 127], [169, 115, 98]],
      arm: [66, 55, 41, 46, 33], colours: [0x654052, 0xb6584d, 0xf2ca96], weave: 'vine',
      cut: ['polonaise', 99, 379, 281, 17],
    }, { style: 'coiffure', dye: 0xa84249, ribbon: 0x75454b, cant: -.92, plume: 0xdba582, visor: ['leaf', ink, gold, 2.3] }),
  ribbons: local('nastri', 'The ribbon reveller', 'nick',
    face([-6, -5, -6, 2, -2], [4, 6, -4, 2, 5, -3], [3, 1, -1.13, 6, 4, 1], [17, -3, 3, -4, -2],
      [19, 14, 3, 5, -2], [0xa86444, 0x5d4527, 25]),
    [-.023, 1.267, .128, .39, .68], cropped([0x241711, 0x935232], [52, 56, 43, 106, 119], 14, 3.6, 0), {
      name: 'Vermilion frock · striped satin', frame: [[177, 149, 125], [149, 132, 117], [191, 161, 134], [208, 143, 113]],
      arm: [81, 67, 58, 58, 42], colours: [0xb93121, 0x2a5556, 0xf3c25c], weave: 'rib', cut: ['rider', .672],
    }, { style: 'slouch', dye: 0x1e2e38, ribbon: 0xe19930, cant: -.72, plume: 0xe7c881,
      visor: ['harrier', 0xe9bf87, 0x9a4e26, 2.5] }, .18),

  cloak: local('tabarro', 'The man in a tabarro', 'george',
    face([-7, 8, -4, 5, -3], [2, 6, -3, -6, 3, -6], [-1, 3, -.91, 5, 3, 1], [-7, -3, 5, 1, 2],
      [11, 9, 3, 2, -1], [0xce9772, 0x724829, 36]),
    [-.009, .923, .128, .128, .689], queue([0x261b1a, 0x855e49], [37, 49, 46, 93, 113], -7, 11, 1, 92), {
      name: 'Smoke broadcloth · wine-red facings', frame: [[201, 159, 148], [181, 147, 127], [203, 181, 143], [227, 157, 123]],
      arm: [87, 79, 66, 67, 47], colours: [0x302832, 0x732934, 0xc68e65], weave: 'linen', cut: ['tabarro', .937],
    }, { style: 'tricorne', dye: 0x29242c, ribbon: 0x67323b, cant: -.234, visor: ['larva', 0xe0d5b9, 0x9e734b, -.98] }),
  flowers: local('fiori', 'The lady with the nosegay', 'daisy',
    face([-6, -3, 7, -3, 3], [-2, 4, 5, 3, 5, 3], [1, 2, -.76, 4, 1, 4], [8, 5, -2, 2, 1],
      [5, -1, 2, 2, -2], [0xb87658, 0x573413, 35]),
    [.024, .951, .084, .164, .642], upsweep([0x21191c, 0x754033], -15, 16, 27, 1, 43), {
      name: 'Cornflower silk · saffron ties', frame: [[187, 137, 133], [134, 118, 99], [165, 148, 111], [181, 116, 97]],
      arm: [62, 51, 45, 49, 35], colours: [0x434f79, 0xcca561, 0xb0783d], weave: 'pomegranate',
      cut: ['caraco', 154, 314, 221, 16],
    }, { style: 'bergere', dye: 0xc8955d, ribbon: 0x543748, cant: .71, veil: 0xc9afa4, visor: ['domino', 0x321927, pewter, 2] }),
}
