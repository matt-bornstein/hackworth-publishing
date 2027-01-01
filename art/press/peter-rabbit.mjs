// Two visits to the vegetable garden. The front board is before the chase:
// two slippers, all the buttons, one stolen radish. On the reverse Mr.
// McGregor has made quite a different use of the same little suit.
import {
  around, at, both, box, circle, clip, fade, gold, gradient, group, jacket, line,
  oval, path, random, repeat, ring, rules, type,
} from './woodcut.mjs'

const indigo='#14354b', pine='#285548', bronze='#916138', cream='#fff4cc'
const paper='#fff9ec', white='#fffef6', umber='#543628', sienna='#965029'
const pen='#44302a', sepia='#6d4a32', blue='#243e57', cobalt='#35659a'
const { PI, sin, cos, sqrt }=Math
const f=n=>Math.round(n*10)/10
const paint=id=>`url(#${id})`
const pair=body=>both(body,0)

function radial(id,colors,cx=.5,cy=.5,r=.56) {
  return `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">`+
    colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')+
    '</radialGradient>'
}

const tints=
  radial('linen',['#e5edcd','#c9debd','#91b89f','#6c9d8a'],.51,.39,.77)+
  gradient('leafGold',['#95633a','#fdf0af','#d39744','#ffe3a1','#a57633'],32)+
  gradient('sky',['#bddce4','#fffdf0','#fff8dc','#f4e6c3'],83)+
  gradient('sand',['#eee9ca','#f8e5c7','#f1cd99','#fbeabb'],83)+
  radial('hare',['#ffebbb','#ecc583','#d6a059','#bd8050','#875c47'],.72,.37,.73)+
  radial('cheek',['#fff0c9','#efd1a0','#dca46c','#af7747'],.75,.42,.72)+
  gradient('fawn',['#995633','#d59b5c','#f5d998','#ffe9b5','#ad7951'],-22)+
  gradient('lining',['#ac5947','#df8971','#ffd6bf','#ffead4','#d6917c'],124)+
  radial('bib',[white,'#fff7e3','#f3dfc3','#ceaa8a'],.58,.38,.73)+
  radial('scut',[white,'#fff5e1','#d4c1ae','#b38b69'],.32,.31,.78)+
  radial('coat',['#93bbde','#6e9fd1','#417db4','#37639b','#22426e'],.64,.26,.75)+
  gradient('sleeve',['#355d91','#79abd9','#8cb7da','#598bba','#305888','#213e63'],76)+
  gradient('vellum',['#faf1d9','#fffdf0','#f3d7aa'],24)+
  radial('brass',['#fffee1','#ffdf6f','#df9f28','#a36423','#805329'],.36,.28,.73)+
  radial('iris',['#0e161d','#281b1c','#6b3521','#d88f4c'],.48,.3,.69)+
  gradient('shoe',['#5d3830','#d69a67','#ac6034','#67372d','#583128'],79)+
  radial('radish',['#ffae80','#e8553d','#c02a2d','#832b2b'],.38,.3,.68)+
  gradient('sorrel',['#c9d984','#89ac60','#578155','#385947'],78)+
  gradient('celadon',['#f3edbb','#bdcb95','#7fa681','#48735c'],59)+
  gradient('hedge',['#ecd997','#b4c777','#8eac74','#69896d'],97)+
  gradient('slate',['#8d8382','#8c9ca5','#79828e','#746857'],73)+
  gradient('post',['#fff5d7','#e1d8bb','#b2b2a0','#ede4ce'],12)+
  gradient('gate',['#d8c19e','#e6dbc8','#f7ecd4','#c2b29a','#9f9d88'],83)+
  gradient('primaries',['#c99b62','#7d633f','#ab8057','#68473a'],62)+
  radial('rufous',['#ffdf8f','#f5933b','#e25623','#ab4624'],.7,.3,.6)+
  radial('blackbird',['#77645c','#494444','#292d38','#221d24'],.37,.21,.82)+
  gradient('feather',['#353137','#6a6c67','#433d3b','#302830'],85)+
  gradient('hazel',['#705336','#ac7744','#f9d691','#c88e53','#744833'],7)+
  gradient('cabbage',['#b5cdc0','#81af9f','#6a9277','#355849'],72)+
  radial('nasturtium',['#9c371d','#d94824','#ef6529','#ffb952'],.58,.94,.93)+
  radial('berry',['#88718a','#4d3c58','#251d33'],.28,.26,.77)+
  radial('petal',[cream,white,'#f2d2be'],.49,.15,.81)

// Break the edge of the pen very slightly, and let the tint collect in
// the tooth of the paper. Keep the type and the metal dies quite sharp.
const tooth=`<filter id="tooth" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".061" numOctaves="4" seed="1902" result="grain"/>
  <feDisplacementMap in="SourceGraphic" in2="grain" scale="4.6" xChannelSelector="R" yChannelSelector="B" result="wash"/>
  <feColorMatrix in="grain" type="saturate" values="0" result="pool"/>
  <feComposite in="wash" in2="pool" operator="arithmetic" k1=".31" k2=".865"/>
</filter>`
const wash=body=>`<g filter="url(#tooth)">${body}</g>`

// Fan a nib along a seam or a fold. For the pelt use irregular tapered
// marks instead, changing the lay and length from cheek to haunch.
function hatch(n,from,to,ink,width=1) {
  return line(repeat(n,i=>{
    const p=from.map((a,j)=>f(a+(to[j]-a)*i/(n-1)))
    return `M${p[0]} ${p[1]}${p.length===6?'Q':'C'}${p.slice(2).join(' ')}`
  }),ink,width)
}

function fur(x,y,rx,ry,angle,n,length,ink,opacity) {
  const rng=random(x*619+y*79+n)
  return at(x,y,fade(opacity,path(repeat(n,()=>{
    const a=rng()*2*PI, r=sqrt(rng()), u=r*cos(a), v=r*sin(a)
    const l=length*(.32+rng()), w=.39+1.38*rng(), k=l*(u*.25+rng()*.45-.23)
    return `M${f(u*rx)} ${f(v*ry)}q${f(k*.63-w)} ${f(l*.41)} ${f(k)} ${f(l)}q${f(-k*.3+w)} ${f(-l*.5)} ${f(-k)} ${f(-l)}Z`
  }),ink)),1,angle)
}

function button() {
  return oval(1,3,12,12,'#233958')+circle(0,0,11,paint('brass'),pen,1.9)+
    ring(8,'#fff8bb',1.15)+line('M-7 -1Q-5 -8 2 -7',white,2.2)+
    line('M-1 5Q5 7 6 1',bronze,1.3)+circle(-2,-4,1.9,white)
}

function ears() {
  const far='M455 610C439 581 430 540 428 502C426 470 430 426 447 423C460 421 479 446 491 482C509 534 513 573 496 612Z'
  const near='M467 623C445 572 389 507 332 482C311 472 278 465 273 479C263 507 306 566 335 593Q366 620 408 635L433 651Z'
  return path(far,paint('fawn'),pen,2.8)+
    path('M449 437C459 444 476 474 483 515Q492 557 479 583L455 571C455 524 430 496 449 437Z',paint('lining'),sienna,1.6)+
    path('M451 444Q438 470 454 520Q436 491 442 463L445 451Z',paper)+
    line('M453 449C469 481 476 525 474 545M453 555Q463 561 465 584',sienna,1.35)+
    fur(493,512,8,50,-13,62,14,umber,.51)+fur(438,477,7,34,5,49,8,white,.76)+
    line('M428 485Q425 422 448 423Q461 424 472 444',umber,2.3)+
    path(near,paint('fawn'),pen,2.9)+
    path('M286 485C309 479 343 495 380 528C409 553 428 584 430 614Q411 607 390 598C341 574 300 528 286 485Z',paint('lining'),sepia,1.65)+
    path('M287 486Q310 510 323 533Q353 570 393 591Q375 575 364 542Q387 589 422 602L429 617C388 607 316 552 287 486Z','#b96051')+
    path('M293 488Q330 490 388 539Q365 524 355 523L364 536Q343 515 327 513Q351 534 354 546Q328 513 299 500Z',paper)+
    line('M297 498Q314 539 373 580Q392 595 405 597M360 543Q341 514 324 505',cream,2.8)+
    line('M288 489Q321 553 371 578M403 568Q399 581 411 591M395 558L400 573',sienna,1.4)+
    fur(360,588,7,51,-50,58,12,umber,.64)+fur(352,502,6,55,-55,56,12,white,.75)+
    line('M273 504Q261 473 283 473M330 587Q347 608 374 618M431 569Q446 588 449 595',sepia,2.1)
}

function eye() {
  return path('M-32 6C-22 -28 -2 -37 31 -17Q18 -17 14 -11Q27 5 15 18Q-12 30 -29 14L-21 12Z',paint('bib'))+
    path('M-21 7Q-10 -25 16 -17Q29 -10 22 10Q14 24 -9 18Z',white,sepia,1.6)+
    oval(2,0,18.3,20,paint('iris'),pen,2.7)+oval(3,-3,13.9,15.3,'#15171b')+
    path('M-25 11Q-14 -29 15 -20Q24 -20 30 -27Q29 -19 19 -15Q26 -7 22 4Q19 -15 6 -16Q-14 -17 -19 9Z','#291c18')+
    line('M-18 -10Q0 -30 13 -22M-5 24Q12 26 21 12M22 -19L23 -24',pen,1.7)+
    path('M-13 3Q-7 16 7 14Q-9 20 -13 3','#be8052')+
    oval(-5,-9,5.4,6.1,white)+circle(3,-6,2.35,white)+circle(10,10,2,cream)
}

function peterHead() {
  const head='M403 619Q416 611 427 597L423 601Q426 587 438 580L433 584Q443 572 454 571L448 568L467 568C515 546 579 570 610 608Q626 626 632 645Q642 659 666 676Q676 682 668 695L661 706Q663 724 642 732Q634 753 609 755C563 771 487 780 441 747Q399 723 391 682L388 687L389 669L385 673Q384 645 398 630L393 631Z'
  const tuft='M393 655Q398 683 420 695L414 678Q442 702 467 696L453 686Q477 694 505 690Q526 682 560 685L553 680C587 680 581 658 623 662Q637 665 664 678L651 700L664 720L644 738L643 770L528 790L410 749Z'
  return ears()+path(head,paint('hare'),umber,2.75)+
    clip('pelt',path(head,white),
      path(tuft,paint('bib'))+
      path('M533 690C561 683 573 669 590 665Q597 679 618 682Q589 687 592 699L576 693L548 705L553 698L528 707Z','#f1c9a0')+
      path('M387 630Q404 633 425 602Q429 616 443 618Q451 611 467 575Q475 603 476 614Q486 598 496 557L449 548L380 603Z','#a25d34')+
      fade(.54,path('M394 633Q411 669 446 678Q411 675 402 661Q417 705 453 726Q424 724 404 699L389 680Z',paper))+
      path('M514 599Q545 598 579 616Q541 577 502 575Q527 575 542 568L596 572L644 657Q624 658 605 641Q583 607 514 599Z','#f2be7a')+
      fur(459,621,50,67,49,317,15,umber,.46)+fur(462,631,49,64,64,182,17,cream,.63)+
      fur(430,680,47,40,-20,160,16,sienna,.51)+fur(461,704,28,59,66,124,16,white,.8)+
      fur(528,586,28,63,69,139,15,sienna,.61)+fur(511,596,23,49,53,81,14,white,.8)+
      fur(594,608,18,48,129,123,12,umber,.48)+fur(624,653,13,24,130,62,9,cream,.68)+
      fur(516,667,23,37,54,65,13,sienna,.64)+fur(548,688,13,39,76,66,10,paper,.78)+
      fur(515,747,18,78,50,142,12,sepia,.37)+fur(571,726,18,44,53,96,15,white,.91))+
    line('M399 627Q403 621 421 606M392 639Q384 646 386 664M401 699Q408 728 447 748M515 765Q578 770 612 754M535 565Q605 577 633 645',pen,1.9)+
    line('M431 615L445 596M435 624Q448 606 452 593M469 612L477 592M455 650L442 660M477 655L458 668M499 622L511 609M509 600L515 593M492 580L497 571M468 697L453 700',sienna,1.6)+
    line('M506 580L519 573M485 601L490 587M496 614L505 610M432 674L444 668M454 711L464 705M551 752L567 747',white,1.8)+
    at(561,643,eye(),.86,-7)+
    path('M525 628Q546 596 580 611Q551 602 525 628Z',umber)+
    line('M521 628Q534 611 551 608M601 662L619 673M630 643Q636 658 649 665',sepia,1.8)+
    path('M649 681Q657 676 664 679L669 677Q677 681 667 693L664 698L658 693Z','#af6652',umber,1.8)+
    path('M652 684Q660 679 668 683L663 686Z','#ffccc0')+
    path('M662 695Q664 709 647 718Q627 727 611 718Q637 724 648 714Q659 708 662 695Z',pen)+
    line('M661 698Q661 706 663 712M617 720Q612 720 611 715M649 718Q644 739 622 736',pen,2.1)+
    line('M628 740Q637 740 640 735M579 744L585 741',sepia,1.45)+
    repeat(9,i=>oval(599+i%3*12-Math.floor(i/3)*6,688+Math.floor(i/3)*8+i%2*2,1.9,1.5,sepia))+
    fade(.84,line('M649 677Q693 643 740 636M657 678Q717 648 765 660M653 684Q718 664 770 691M663 695Q712 683 737 707',sepia,1.55))+
    line('M599 690Q522 664 442 674M614 702Q488 677 417 704M602 706Q510 701 443 751M624 708Q536 730 503 767',umber,1.85)+
    line('M594 698Q496 667 415 687M600 712Q497 722 448 800M605 705Q494 695 427 731',paper,1.28)
}

function radishLeaf() {
  const leaf='M0 1Q1 -26 -10 -25C-31 -22 -24 -43 -17 -36Q-12 -38 -16 -46C-26 -37 -39 -53 -29 -58Q-20 -58 -21 -67Q-38 -64 -34 -81Q-51 -88 -40 -97Q-39 -103 -29 -99Q-27 -118 -13 -112Q-9 -131 3 -118Q14 -125 16 -114C33 -121 41 -98 29 -91Q34 -74 19 -77L15 -63C24 -73 40 -61 28 -52Q11 -53 9 -42Q15 -48 22 -39Q22 -29 12 -31Q3 -32 0 1Z'
  return path(leaf,paint('sorrel'),'#4d5636',2)+
    path('M-3 -30Q3 -54 -6 -105Q-9 -80 -23 -86Q-6 -76 -20 -68Q-9 -71 -3 -30M0 -57Q5 -85 26 -98Q9 -77 0 -57','#dce3a2')+
    line('M0 0Q4 -44 -8 -111M-5 -85L-23 -96M-1 -59L-16 -72M0 -40L-16 -51M-2 -67Q3 -89 19 -101M1 -50L16 -64M1 -31L13 -38','#ebefba',2)+
    line('M-4 -51Q-1 -39 -2 -24M-4 -76L-18 -88M2 -59L18 -77M9 -98L13 -106M-36 -86Q-31 -75 -25 -78','#4b7241',1.35)
}

function radish() {
  const leaf=radishLeaf()
  return at(-4,3,leaf,.92,-6)+at(0,2,leaf,.93,66)+at(0,6,leaf,1.07,31)+
    line('M-6 53Q-16 10 -10 -26M1 49Q-5 11 28 -28M2 51Q-3 8 48 -20','#514d2b',5.8)+
    line('M-5 53Q-15 10 -9 -26M2 49Q-4 11 29 -28M3 51Q-2 8 49 -20','#b2ca72',3.3)+
    path('M-9 39C-32 42 -36 65 -20 94C-9 111 6 109 10 126C11 141 -10 141 -10 154Q-8 147 3 144C40 128 45 85 34 60Q26 39 4 40Z',paint('vellum'),umber,2.25)+
    path('M-9 39C-38 47 -29 83 -17 94Q-13 90 -11 94Q3 102 8 98L7 105Q16 100 18 104Q26 105 34 95C43 69 28 37 4 40Z',paint('radish'))+
    line('M-18 54Q-24 61 -20 71M-15 76L-13 80M-14 95Q6 106 20 104',paper,3.1)+
    line('M-17 85L-11 88M21 57Q28 61 28 72M24 86L29 84M18 112Q13 115 7 113M15 121Q17 138 -2 145',sienna,1.35)+
    path('M-16 40Q-6 36 8 39L15 46L7 43L1 48L-4 42L-15 46Z','#9bad5e',sepia,1.25)
}

function forwardArm() {
  return path('M525 760C566 752 586 812 605 839Q629 831 649 811L682 860C649 916 585 946 552 896L509 849Z',paint('sleeve'),blue,3)+
    path('M585 858Q611 848 636 828Q611 840 606 839Q590 809 574 792Q596 823 595 838L575 829Z','#3a6792')+
    line('M609 844Q628 837 653 817M552 777Q571 781 591 819','#c5d7de',3.3)+
    hatch(8,[566,891,586,927,625,909],[586,891,611,919,634,904],blue,1.2)+
    path('M647 808Q659 812 686 855L675 869Q642 834 636 817Z',paint('coat'),blue,2.5)+
    line('M644 812Q654 831 680 860','#bdd7ed',2.2)+
    at(694,818,radish(),.94,15)+
    path('M651 811Q654 802 670 794Q677 787 692 791L705 795Q715 799 709 805Q718 806 714 814Q722 824 711 827Q704 846 680 851Q669 836 651 811Z',paint('fawn'),umber,2.75)+
    line('M709 805Q702 802 692 807M714 814Q705 811 698 815M711 827Q704 825 700 828M666 801Q680 795 691 798',sienna,1.9)+
    fur(678,824,11,13,-25,31,10,cream,.85)
}

function slippers() {
  const hind='M366 996Q332 1037 294 1019Q247 994 224 1008Q199 1022 202 1057L224 1116L267 1095Q257 1077 255 1060C285 1099 344 1120 417 1080Z'
  const fore='M456 1001Q551 983 577 1035Q590 1077 573 1115L629 1103L662 1159Q579 1190 533 1185Q488 1185 489 1128L486 1098Q439 1098 408 1070Z'
  return path(hind,paint('cheek'),umber,2.8)+
    path('M215 1025Q241 1008 255 1043Q229 1036 235 1066L250 1107L224 1117Q194 1051 215 1025Z',paint('bib'))+
    fur(300,1059,24,53,-66,123,17,sepia,.53)+
    line('M264 1058Q318 1107 366 1091M254 1061Q245 1048 235 1045',umber,1.6)+
    path('M204 1058Q226 1079 258 1052C259 1070 267 1080 281 1097C296 1112 293 1129 275 1138L247 1147Q229 1142 222 1125Z',paint('shoe'),pen,3.2)+
    path('M207 1061C219 1082 232 1132 253 1135Q284 1137 289 1119Q287 1141 250 1147Q228 1141 221 1122Z',umber,pen,2.1)+
    line('M217 1080Q233 1128 248 1135M233 1092Q242 1088 251 1075M239 1101Q250 1098 263 1083',cream,2.45)+
    path(fore,paint('fawn'),umber,2.9)+
    path('M510 1093Q494 1153 543 1150Q612 1142 641 1124L659 1155Q581 1185 541 1181Q489 1187 493 1127L490 1093Z',paint('bib'))+
    fur(545,1083,28,40,15,135,13,sienna,.52)+fur(524,1138,19,35,-58,87,13,paper,.76)+
    line('M563 1117Q570 1113 576 1101M491 1140Q493 1187 538 1185',umber,2)+
    path('M581 1117Q610 1143 635 1117L626 1099Q674 1067 704 1075Q727 1081 719 1105Q709 1139 614 1170L563 1186Q544 1191 540 1178Q536 1157 581 1117Z',paint('shoe'),pen,3.1)+
    path('M540 1172Q555 1178 569 1172Q691 1139 720 1092Q745 1128 621 1177L561 1194Q540 1196 540 1172Z','#4a2923',pen,2.2)+
    line('M553 1181C579 1179 685 1141 711 1109M634 1101Q653 1112 650 1128M646 1093Q662 1100 665 1117M659 1087Q674 1093 676 1106','#efc288',2.25)+
    path('M674 1085Q699 1071 711 1088Q693 1081 674 1085Z',cream)
}

function body() {
  const shape='M462 736Q405 766 367 857C327 914 282 940 304 1016Q317 1066 389 1089Q468 1114 537 1079Q610 1034 583 902L540 750Z'
  return slippers()+path(shape,paint('cheek'),umber,2.8)+
    path('M483 751Q447 833 451 878Q450 946 474 963Q431 989 429 1014L439 1006Q432 1032 398 1033L409 1040Q392 1052 355 1059Q401 1109 482 1094Q528 1086 556 1064Q616 984 554 787L541 749Z',paint('bib'))+
    fur(348,1017,32,55,-26,138,15,umber,.47)+fur(389,1047,39,55,-30,91,15,cream,.68)+
    fur(448,1061,28,42,26,88,10,'#9c7653',.47)+fur(533,951,30,80,5,83,11,sepia,.31)+
    fur(524,992,39,79,8,95,18,white,.78)+
    line('M474 1084Q427 1101 381 1085M480 1097Q495 1094 504 1088M475 961Q463 975 462 985M557 898L565 909M552 926L556 937',sepia,1.7)+
    path('M320 957Q298 926 259 937L262 932Q235 931 225 951L224 947Q210 960 214 973L209 969C205 984 216 1006 232 1009L229 1013Q249 1029 277 1017L274 1021Q316 1013 326 984Z',paint('scut'),sepia,2.5)+
    fur(251,963,26,39,-46,96,14,white,.85)+fur(283,995,15,33,48,64,10,sepia,.5)
}

function jacketSkirts() {
  const back='M506 740Q553 738 564 758L579 801Q578 890 604 942Q617 969 640 977Q624 1006 588 998L564 978Q556 877 523 810Z'
  const front='M439 729Q395 760 367 831Q325 903 257 916C299 959 342 965 387 946Q378 979 350 993Q414 1013 469 989C515 960 539 867 517 768Z'
  return path(back,paint('coat'),blue,3)+
    path('M570 944Q598 983 637 976Q627 1003 587 998Z','#294870')+
    line('M575 886Q576 971 608 981M617 984L631 980','#b7d4e3',2.7)+
    path(front,paint('coat'),blue,3.6)+
    path('M258 916Q302 952 372 926L387 947Q336 963 302 946Q274 936 258 916Z','#284873')+
    path('M380 994Q451 985 465 951Q449 969 414 974Q462 938 430 880Q422 923 363 947Q380 943 389 946Q376 978 349 994Z','#35679c')+
    line('M266 918Q313 953 379 938M362 990Q438 1004 469 981Q536 910 511 791','#b4d6ec',2.65)+
    line('M371 942Q414 928 429 889M383 950Q401 944 416 928M374 975Q401 956 404 945M496 963Q516 932 519 895',blue,1.85)+
    fade(.52,hatch(13,[380,948,424,931,449,888],[409,946,444,921,456,893],blue,1.55))+
    fade(.64,hatch(9,[457,976,483,956,495,915],[481,972,492,959,503,930],blue,1.23))+
    fade(.64,hatch(7,[395,983,423,977,436,965],[410,985,432,983,443,970],'#86b8db',1.65))+
    path('M455 777C484 799 477 829 465 859Q486 850 505 790Z','#96b9d9')+
    path('M418 751Q462 729 525 745L535 775Q522 794 489 802Q448 782 410 779Z',paint('sleeve'),blue,2.9)+
    line('M412 773Q462 775 488 797Q512 790 527 778','#d7e8ee',2.6)+
    line('M530 775Q538 796 544 804M556 768L562 796M560 822L568 825M568 880L576 883',blue,2.4)+
    at(498,822,button())+at(501,876,button(),1.14)+at(487,930,button(),1.07)
}

function trailingArm() {
  const arm='M446 789Q422 772 395 791Q370 806 352 831C331 843 310 838 281 845L274 901Q336 922 381 898Q422 884 448 853Q468 827 446 789Z'
  return path('M292 852Q250 845 231 852L210 868Q201 880 213 883Q214 893 225 893Q231 902 246 898Q264 902 285 888Z',paint('fawn'),umber,2.7)+
    line('M212 882Q225 873 234 873M225 892L241 884M241 896L254 890M264 855L272 858',sienna,1.65)+
    fur(256,871,14,23,68,33,10,cream,.86)+
    path(arm,paint('sleeve'),blue,2.95)+
    path('M357 830Q366 849 353 861Q361 856 368 853Q342 889 311 895Q328 892 336 893Q330 899 302 904Q336 913 381 896Q424 881 449 852Q428 862 408 866Q418 858 424 842Q398 868 358 884Q367 858 382 840L363 852Z','#39669d')+
    path('M286 842Q308 866 291 907L273 906Q275 869 264 846Z',paint('coat'),blue,2.4)+
    line('M282 846Q302 873 286 903M305 847Q332 844 345 847M364 831Q404 779 435 793','#d9e8f0',3.2)+
    line('M302 899Q333 903 351 892M357 839Q359 845 372 852M373 844L352 858M451 801Q476 837 438 864',blue,2.1)+
    hatch(8,[307,883,336,892,351,875],[302,899,331,906,346,896],blue,1.1)+
    hatch(8,[405,884,431,872,445,854],[423,877,447,864,453,844],blue,1.3)
}

function peter() {
  return at(17,46,forwardArm()+body()+jacketSkirts()+trailingArm()+peterHead(),.976)
}

// Short touches of a broken brush. Distant tree crowns, flecks on the
// boards of the gate and the shadow under the slippers share this mark.
function dab(x,y,rx,ry,n,width,height,ink,opacity) {
  const rng=random(x*31+y*29+n)
  return fade(opacity,path(repeat(n,()=>{
    const a=PI*2*rng(), r=sqrt(rng()), w=width*(.12+rng()), h=height*(.21+rng())
    return `M${f(x+r*rx*cos(a))} ${f(y+r*ry*sin(a))}q${f(-w*.13)} ${f(-h*.91)} ${f(.33*w)} ${f(-h*.6)}q${f(.51*w)} ${f(-h*.44)} ${f(.69*w)} ${f(.45*h)}l${f(-w*.19)} ${f(h*.17)}q${f(-w*.56)} ${f(.62*h)} ${f(-w*.83)} ${f(-.02*h)}Z`
  }),ink))
}

function crown(x,y,w,h) {
  const leaves=dab(x,y,w,h,111,24,17,'#b4c48a',.81)+
    dab(x,y+h*.31,w,h*.87,70,21,19,'#80996f',.67)+
    dab(x-12,y-h*.51,w,h*.62,75,23,13,'#d3d595',.86)+
    dab(x-3,y-h*.55,w,h*.6,110,10,7,'#fff3bc',.82)
  return oval(x,y,w,h,paint('hedge'))+leaves+
    dab(x+4,y+17,w,h,151,9,7,'#536c57',.53)+
    line(`M${x} ${y+h+38}q8 -35 -13 -58l-19 -9m19 10l-4 -23m17 49q2 -31 19 -52l16 -10m-16 11l5 -24`,'#7d6846',1.85)
}

function cottage() {
  const chimney=path('M737 621L739 552L756 550L767 554L766 619Z','#d69677',sepia,1.6)+
    path('M755 550L767 554L766 603L754 606Z','#ab725c')+
    line('M740 558L755 557L766 559M754 581H759M746 577H753M740 568H749M740 585H746',cream,1.6)+
    path('M736 554V548L757 546L770 550V555L756 552Z','#eab88c',umber,1.4)+
    path('M741 548L738 534H746L747 547M756 546V534H765L763 548','#bc7150',sepia,1.4)
  const window=path('M0 0H28V40H0Z',cream,sepia,1.3)+box(3,4,22,34,'#595756')+
    line('M3 15H26M3 25H26M14 3V38M-2 39H30',cream,2.65)+
    line('M-4 1H30M-3 41H32',umber,2)
  const roof=path('M658 657L719 586L884 599L926 649L786 663L720 595L668 661Z',paint('slate'),umber,1.8)+
    hatch(8,[727,591,796,596,890,601],[783,652,847,650,913,645],'#988275',2.3)+
    line('M663 656L719 591L781 658M778 657L911 644M728 588L836 596',cream,3.1)+
    line('M739 603L746 611M759 604L765 611M781 605L789 612M781 636L790 645M803 635L810 643M815 623L820 629M824 608L830 614',sepia,1.2)
  return path('M675 646L719 590L784 652L892 647L880 797H681Z','#ffefc8',sepia,2)+
    path('M776 655L891 647V749L777 767Z','#ccb388')+
    path('M679 650L719 601L775 662V683L717 615Z','#d4ba96')+
    at(709,640,window,.93)+at(789,675,window,.83)+at(837,673,window,.81)+
    line('M685 674H702M686 680H694M710 635H739M751 649H761M757 670H768M748 675H760M765 686H776','#b8865c',1.3)+
    chimney+roof+dab(789,705,44,46,42,14,13,'#688361',.9)+dab(805,709,33,39,32,8,6,'#b74833',.77)
}

function gardenSky() {
  const sky=box(80,373,850,545,paint('sky'))+
    path('M72 573Q172 584 202 524Q225 510 244 536Q289 491 339 517Q375 510 402 525C414 474 463 485 493 505Q514 548 565 539Q592 503 621 531Q646 497 706 521L812 477L934 782L45 845Z',paint('vellum'))+
    dab(555,544,108,38,51,91,28,white,.78)+dab(296,523,132,31,48,81,28,paper,.76)+
    dab(607,521,71,15,33,70,13,white,.68)+dab(544,492,32,8,18,40,7,paper,.6)
  const hills=path('M92 722Q252 685 383 708Q506 660 620 708Q731 671 898 690L902 860H72Z','#b4c9b3')+
    path('M116 768Q330 701 496 751Q665 698 884 727L890 903H105Z','#c7cc8b')
  const distant=fade(.52,hills+crown(342,685,71,57)+crown(800,628,41,67)+
    cottage()+crown(883,688,82,74)+crown(828,745,124,33))
  return sky+distant+
    fade(.69,crown(150,648,60,105)+crown(203,641,48,72)+crown(296,749,71,50))+
    fade(.84,crown(121,748,113,41)+crown(352,807,87,49))+
    dab(645,790,75,20,76,13,16,'#baba7b',.45)
}

// A frequent witness in the vegetable beds in the illustrated edition.
// The feet grip the rail; the outer flight feathers run over the tail.
function robin() {
  const tail=path('M-21 -60Q-64 -50 -113 -71L-109 -61L-114 -59Q-73 -38 -24 -38Z','#614d35',pen,2.5)+
    line('M-108 -64Q-69 -49 -40 -51M-106 -58Q-83 -49 -64 -47','#c09765',1.7)
  const feet=line('M-12 -33L-8 -12L-17 -2L-29 0M-17 -2L-3 -1L0 3M5 -22L11 -9L9 -3L23 -1L25 3M9 -3L5 1M10 -4L15 -6L32 -3',pen,2.4)
  const plumage=path('M-51 -51C-12 -76 -15 -118 25 -115Q50 -114 54 -91C62 -57 48 -29 18 -21L22 -18L9 -20C-23 -13 -39 -41 -61 -43Z',paint('primaries'),pen,2.4)+
    path('M-36 -49Q-19 -36 -7 -40Q20 -74 46 -63L52 -58Q45 -26 11 -22Q-18 -20 -36 -49Z',paint('bib'))+
    path('M44 -109Q28 -105 18 -93L20 -98Q-5 -87 1 -64L-4 -71L-4 -60Q13 -70 8 -55Q16 -49 36 -54L33 -49Q61 -55 54 -93Q52 -105 44 -109Z',paint('rufous'))+
    fur(36,-67,12,19,-5,32,8,cream,.61)+fur(-10,-36,10,21,-62,31,8,sepia,.45)
  return feet+tail+plumage+
    path('M-69 -48C-45 -53 -36 -88 -8 -85Q11 -82 -1 -65Q-29 -38 -69 -48Z',paint('primaries'),pen,2.1)+
    hatch(5,[-61,-48,-18,-45,-5,-63],[-42,-56,-15,-65,-12,-72],'#e3b974',1.48)+
    line('M-27 -72L-18 -76M-20 -70L-13 -73M-12 -66L-7 -69M-5 -90Q6 -114 30 -113',cream,1.8)+
    path('M51 -98L79 -103L56 -87L49 -89Z',pen,umber,1.3)+
    line('M51 -93L69 -100','#e9b976',1.3)+
    circle(35,-97,6,pen,cream,1.6)+circle(33,-99,1.9,white)
}

function gate() {
  const slat=path('M0 0L22 -14L31 -8L30 186L-1 191Z',paint('post'),sepia,1.85)+
    path('M23 -13L31 -8L30 186L24 186Z','#9e9988')+
    line('M7 5V39M13 18Q10 48 15 64M9 111L9 160M17 138V183M21 72L20 107','#b6997c',1.46)+
    line('M0 0L21 -12M1 6L0 108',white,2.2)+circle(9,62,2.8,sepia)
  const upright=path('M216 770L229 765L274 767L280 777L273 970L213 986Z',paint('post'),sepia,2.35)+
    path('M261 774L280 777L273 970L256 979Z','#9f9883')+
    path('M215 774L229 765L274 767L281 777L262 780Z',paper,sepia,1.85)+
    line('M220 779L217 922M251 802Q245 829 248 879M228 820L226 874',cream,2.3)+
    line('M235 785L233 819M259 781L255 822M268 794L263 899M243 831Q245 853 241 862M224 810L225 788','#a28769',1.9)+
    dab(242,803,24,16,15,6,3,sepia,.41)
  return fade(.77,path('M68 810L493 843L488 859L78 841ZM68 930L493 896L497 931L76 959Z',paint('gate'),sepia,2)+
    path('M249 934L435 820L450 836L245 965Z',paint('post'),sepia,1.6)+
    repeat(9,i=>at(89+i*42,768+6*i,slat,1.04-.032*i,i%2?-1:2))+upright+
    path('M259 831L348 835L363 844L346 851L259 848Z','#6d797a',umber,2.2)+
    line('M277 835L347 839M262 832V845','#bdcac5',1.7)+
    circle(298,841,3.8,sepia)+circle(344,843,3.5,sepia))+
    at(246,771,robin(),.82)
}

function pathAndShadows() {
  const stones=random(374)
  const grit=repeat(95,()=>{
    const x=177+stones()*603, y=1033+stones()*279
    return at(f(x),f(y),path('M-11 0L-6 -4L5 -5L10 0L5 2H-6Z',stones()>.4?'#ceb18a':paper,'#a07249',1.38)+
      line('M-5 3L17 3',sepia,1.5),f(.24+stones()*.77),f(stones()*46-28))
  })
  return path('M38 900Q316 896 480 851Q588 792 950 805V1353H49Z',paint('sand'))+
    path('M575 892L612 850L775 813L955 819L912 1031L678 1005L631 978L723 991L681 969L735 962Z',paint('hedge'))+
    dab(713,925,112,82,176,30,15,'#87a16c',.29)+
    dab(644,941,98,62,96,23,7,cream,.57)+
    dab(317,1013,104,94,54,81,33,'#bf8255',.34)+
    dab(770,1038,129,65,59,75,48,'#bc8246',.37)+
    dab(511,1146,288,126,120,39,9,white,.53)+
    dab(450,1225,187,42,48,116,23,'#bc8b62',.45)+
    dab(462,1222,154,21,131,88,8,'#8c6754',.43)+
    dab(429,1212,201,42,86,47,5,'#9c6342',.51)+
    dab(470,1204,295,121,187,16,3,sepia,.46)+fade(.79,grit)+
    line('M328 1208L390 1202M482 1214L560 1211M568 1212L632 1209M334 1221L443 1219M408 1232L505 1228M295 1188L322 1184M595 1225L671 1218M379 1248L503 1240','#8b6040',1.61)+
    line('M430 1188L477 1184M319 1214L355 1214M542 1234L607 1234M365 1265L478 1252M652 1126L671 1122M657 1078L696 1073M281 1181L296 1179',paper,3.3)
}

const olive='#455834', sap='#69824b', vein='#e6e7aa'

function cabbageLeaf(color) {
  const edge='M-5 3C-4 -43 -27 -39 -24 -59C-46 -67 -31 -83 -40 -88C-56 -92 -52 -105 -44 -109Q-50 -126 -38 -132C-39 -145 -23 -159 -13 -151Q-8 -166 10 -158Q19 -166 31 -155Q50 -161 47 -141C63 -135 57 -121 50 -112Q60 -105 50 -95C38 -97 42 -74 29 -69Q37 -58 15 -46Q5 -35 4 2Z'
  return path(edge,paint(color),olive,2.2)+
    path('M-7 -11Q-3 -62 -22 -68Q-4 -60 -14 -95Q-17 -111 -29 -120Q-9 -110 -4 -97Q-11 -128 15 -139Q4 -130 4 -111L19 -122Q-4 -92 6 -73L29 -99Q7 -62 11 -60L26 -69Q-1 -37 4 0Z','#bfcc91')+
    path('M-5 0Q0 -29 -3 -53Q-16 -107 4 -151Q-6 -99 3 -68Q3 -84 17 -98Q4 -78 5 -50L3 1Z',vein)+
    line('M-3 -45Q-8 -63 -22 -72M2 -46Q13 -69 21 -70M-4 -83L-21 -96L-28 -115M-21 -96L-36 -101M11 -86Q27 -91 38 -106M23 -94L29 -113M-3 -111L-24 -134M2 -120L26 -144M17 -135L35 -134',vein,2.1)+
    line('M-45 -93Q-54 -103 -40 -108Q-49 -123 -34 -129Q-35 -147 -20 -148M-12 -146Q-11 -160 3 -157M11 -154Q19 -164 33 -150M44 -135Q57 -128 47 -116M37 -91Q30 -77 35 -76',paper,2.9)+
    line('M-5 -19L-11 -45M15 -52Q27 -57 28 -63M-35 -88Q-26 -78 -28 -72M41 -112Q46 -100 37 -99M32 -124L39 -128',olive,1.32)+
    dab(10,-123,34,27,16,8,6,white,.4)+dab(-5,-99,31,34,17,6,9,olive,.46)
}

function cabbage() {
  const dark=cabbageLeaf('cabbage'), pale=cabbageLeaf('celadon')
  return at(0,0,dark,.93,40)+at(0,-10,pale,1,-12)+at(-8,3,dark,.83,-54)+
    at(1,-5,pale,.68,65)+at(-5,8,dark,.76,9)+at(-2,1,pale,.53,-77)+at(1,2,dark,.57,91)
}

function roundLeaf(color='sorrel') {
  const edge='M-3 -34Q22 -46 33 -29C50 -28 62 -14 53 0Q56 20 38 22Q25 39 8 32Q-8 43 -24 31C-39 34 -54 25 -53 12Q-65 -2 -48 -15Q-46 -32 -25 -30Q-16 -39 -3 -34Z'
  return path(edge,paint(color),olive,2.1)+
    path('M-6 0Q17 -20 31 -26Q15 -26 -6 0M-8 0Q-42 20 -49 13Q-43 26 -8 0M-4 1Q30 17 36 11Q32 22 -4 1',sap)+
    line('M-5 1L-40 -14M-5 1Q-26 -13 -24 -26M-5 1L-4 -29M-5 1Q16 -24 30 -26M-5 1Q16 -7 50 -3M-5 1L36 20M-5 1L8 29M-6 0L-23 28M-5 1L-49 12',vein,1.81)+
    line('M-52 1Q-56 -11 -45 -13Q-41 -32 -24 -25M-16 -32Q-10 -35 -4 -31M-3 -31Q16 -41 29 -27M34 -26Q43 -25 49 -20',cream,2.3)+
    dab(-6,-8,32,17,19,7,4,cream,.46)+oval(-5,2,5.3,3.7,vein)
}

function nasturtium() {
  const petal=path('M-4 2C-12 -11 -28 -28 -14 -39Q-6 -44 2 -38Q13 -46 20 -31Q23 -21 2 3Z',paint('nasturtium'),sienna,1.6)+
    path('M0 -2L-10 -30Q-4 -27 0 -8Q4 -29 15 -31Q5 -25 0 -2Z','#b83d26')+
    line('M-16 -32Q-13 -43 -4 -37M7 -37L10 -36M0 -8L-2 -20','#ffd789',1.6)
  return at(0,0,petal,1.1,-31)+at(0,0,petal,1.14,30)+at(3,-3,petal,.91,99)+
    at(-2,0,petal,.96,-110)+at(0,0,petal,.83,-174)+
    oval(0,-2,9,6,'#9d271f')+
    repeat(8,i=>at(0,-2,line('M0 0L3 -11','#fff5bc',1.8)+circle(3,-11,2.6,'#ffc550',sienna,1),1,32*i-120))
}

function chamomile() {
  return around(13,i=>at(0,0,path('M-3 -6C-9 -17 -5 -31 0 -30Q8 -29 3 -5Z',paper,sepia,1.2)+
    line('M-1 -10L1 -24','#d8bf93',1),.89+sin(i*7)*.11,2*cos(i)))+
    circle(0,0,9,paint('brass'),sepia,1.25)+around(10,circle(0,6,1.35,'#fff0a5'))+
    around(5,circle(0,3,1.25,bronze))
}

function stems(d) {
  return line(d,olive,5.8)+line(d,'#9eb85d',3.4)+line(d,vein,1.35)
}

function grass(x,y,scale=1) {
  const rng=random(x*41+Math.round(y))
  return at(x,y,repeat(12,i=>at(f(15*rng()-8),f(rng()*6),
    path('M-4 0Q6 -23 -8 -60Q3 -53 6 -30L5 0Z',i%4===0?olive:paint('sorrel'),olive,.94)+
    line('M0 -5Q4 -26 -2 -41',vein,1.16),f(.4+rng()),f((i-5.5)*13+rng()*10))),scale)
}

function beds() {
  const greens=cabbage()
  return fade(.77,at(226,975,greens,.68,-4)+at(834,911,greens,.65,9))+
    at(130,1049,greens,.91,3)+at(846,1026,greens,1.1,19)+
    grass(174,1091,.65)+grass(727,1048,.68)+grass(777,1045,.95)+
    at(783,1025,radish(),.85,-32)+at(854,1052,radish(),1.18,3)+
    path('M729 1099L757 1075L772 1082L773 1072L798 1085L829 1072L844 1078L926 1056L878 1161L761 1120Z',paint('sand'))+
    dab(770,1096,60,18,31,26,12,sepia,.41)+
    at(834,1060,roundLeaf(),.82,22)+at(760,1078,roundLeaf('cabbage'),.77,-20)+
    grass(285,1250,.88)+grass(357,1288,1.04)+grass(424,1314,.57)+grass(595,1318,.73)+grass(694,1291,1)
}

// Let a few of the closest flowers escape the gold oval like a pressed
// sprig. Beyond them the plate gives way to the flat tooling on the cloth.
function apron() {
  const orange=nasturtium(), daisy=chamomile()
  const right=stems('M636 1295Q720 1220 807 1206Q859 1144 824 1078M773 1235Q813 1193 793 1136M731 1257Q764 1200 732 1167M675 1284Q706 1243 689 1210M807 1206Q859 1208 873 1160M745 1240Q753 1182 801 1177')+
    at(716,1259,roundLeaf('celadon'),1.09,12)+at(823,1175,roundLeaf('cabbage'),.98,-15)+
    at(793,1147,orange,.8,31)+at(874,1151,orange,.61,-22)+at(834,1086,roundLeaf('celadon'),.86,-22)+
    at(780,1220,roundLeaf('sorrel'),1.14,36)+at(688,1210,roundLeaf('cabbage'),.68,-18)+
    at(717,1198,orange,.96,-33)+at(688,1290,roundLeaf(),.8,-12)+
    at(824,1222,roundLeaf('celadon'),.74,-28)+at(773,1259,orange,.74,-17)+
    at(640,1292,roundLeaf('celadon'),.74,18)
  const left=grass(208,1212,1.55)+grass(265,1227,1.19)+
    stems('M275 1225Q141 1204 142 1070M178 1200Q163 1157 195 1117M272 1250Q174 1233 122 1144M310 1269Q302 1234 335 1203M243 1226Q199 1199 246 1170M332 1266Q297 1245 285 1198')+
    at(167,1180,roundLeaf('sorrel'),.74,-17)+at(143,1066,daisy,1.01,6)+at(194,1120,daisy,.8,14)+
    at(126,1147,daisy,1.09,24)+at(336,1208,daisy,.82,-10)+at(285,1200,daisy,.71,11)+
    at(245,1179,daisy,.95,4)+at(224,1239,roundLeaf('cabbage'),.89,19)+
    at(170,1209,orange,.74,43)+at(271,1240,orange,.99,-13)+
    at(333,1279,roundLeaf('celadon'),.99,-2)+at(381,1281,daisy,.94,9)
  return left+right
}

// Small capitals with a long, skipping leg on Rabbit. The P and R are
// full capitals, and the two Ts finish in a little upturned leaf. Cut
// the counters before printing the fine lines in the downstrokes.
const alphabet={
  P:[
    'M0 -22C22 -21 34 -31 57 -29C119 -23 108 48 52 46Q46 46 40 44V80Q40 94 61 94V101Q29 99 0 101V94Q16 94 16 79V-2Q16 -13 0 -15ZM40 -17V35C55 42 74 30 74 10Q74 -27 40 -17Z',
    'M23 -10V80Q23 92 16 94M43 -23Q85 -32 88 6M91 -3L88 -10',
  ],
  e:[
    'M0 0L40 1Q61 1 68 -3L70 23H64Q60 9 43 10H31V43H43Q55 43 57 30H62V66H57Q56 52 43 52H31V79Q30 93 45 91Q63 92 70 73H76L70 102L52 99L0 100V95Q11 93 11 81V18Q11 6 0 5Z',
    'M17 10V86L13 93M33 6H57M47 96L63 94L69 87',
  ],
  t:[
    'M0 27Q2 -4 14 -4Q22 0 40 0H63Q79 0 80 -9C88 -8 86 8 74 9L52 10V79Q52 94 70 94V100Q43 98 15 100V94Q32 93 32 79V10Q9 7 6 27Z',
    'M37 11V81Q37 91 29 94M10 6H51M66 5Q79 6 81 1',
  ],
  r:[
    'M0 0C21 3 38 -4 55 2C81 9 80 42 54 52L74 84Q83 96 95 96V102C64 109 54 92 36 57L31 56V80Q31 93 44 94V100H0V94Q12 92 12 81V19Q12 7 0 6ZM31 9V48Q53 51 53 28Q53 6 31 9Z',
    'M17 11V89L13 94M39 4Q63 3 64 25M42 57Q62 95 74 96',
  ],
  R:[
    'M0 -24C22 -20 47 -33 71 -25C108 -13 104 28 69 41C90 76 105 117 144 115Q160 115 167 106L171 112C167 126 146 133 124 130C79 124 69 86 46 47L39 46V80Q39 94 55 94V101Q26 99 0 101V95Q15 94 15 80V-3Q15 -15 0 -17ZM39 -16V36Q71 40 71 8Q71 -25 39 -16Z',
    'M22 -9V83Q22 91 15 94M48 -22Q90 -25 86 13M53 49C73 76 84 115 119 122Q136 126 148 124',
  ],
  a:[
    'M0 100V94Q11 93 17 76L46 -3H52L85 82Q89 94 98 94V100H53V94Q66 94 62 82L57 68H30L25 83Q20 94 35 94V100ZM33 59H54L43 29Z',
    'M49 17L74 83L81 94M35 64H52',
  ],
  b:[
    'M0 0C24 2 36 -3 50 0C78 5 79 36 57 44C87 51 84 90 54 98Q41 102 27 100H0V94Q12 94 12 80V19Q12 6 0 6ZM31 9V41Q52 44 52 24Q51 5 31 9ZM31 50V83Q31 94 42 92C66 92 63 45 31 50Z',
    'M18 10V87L14 94M39 4Q62 3 63 23M45 46Q76 53 66 78Q62 88 54 91',
  ],
  i:[
    'M0 0Q22 2 43 0V6Q31 7 31 19V80Q31 93 43 94V100Q22 98 0 100V94Q11 93 11 80V19Q11 7 0 6Z',
    'M13 6L17 11V86L13 94',
  ],
}

function wordmark(x,y,width) {
  const offsets=[0,108,194,287,372,501,613,719,808,897,950]
  const letters=[...'PeterRabbit'].map((letter,i)=>{
    const [outline,cut]=alphabet[letter]
    return at(offsets[i],0,at(1.6,3.4,path(outline,cream,cream,2.2))+
      path(outline,indigo,indigo,1.15)+line(cut,'#739698',1.22))
  }).join('')
  return at(x,y,`<g fill-rule="evenodd" transform="translate(-517 -48)">${letters}</g>`,width/1034)
}

function roman(text,x,y,w,h,spacing) {
  return type(text,x+1.1,y+2,w,h,'bold',cream,spacing)+type(text,x,y,w,h,'bold',indigo,spacing)
}

// A bramble climbs round the lettering. The flowers are left open on
// the head of the case; at the foot the fruit is just turning black.
function leaf() {
  const edge='M0 0Q-13 -4 -19 -20L-14 -19Q-23 -26 -21 -39L-16 -36Q-21 -48 -17 -55L-13 -52Q-12 -62 1 -77'
  return pair(path(edge,pine,'#1f483d',1.7))+
    path('M0 -5Q-23 -21 -16 -37L-12 -30Q-19 -48 -6 -60L-8 -50Q-5 -60 1 -69Q-3 -37 0 -5Z','#4d8061')+
    line('M0 3Q-3 -25 1 -72M0 -48L-12 -55M-1 -37L11 -50M-2 -16L13 -32M-1 -20L-15 -31M-2 -31L-14 -44M-2 -9L9 -16',gold,1.6)+
    line('M12 -54L4 -46M17 -37L6 -31M-15 -21L-7 -15','#afc485',1.1)
}

function blossom() {
  const petal=path('M-4 -2C-33 -18 -15 -43 -3 -31Q4 -43 15 -34Q29 -20 4 -3Z',paint('petal'),sepia,1.6)+
    line('M-3 -7L-8 -20M0 -8L0 -27M3 -7L9 -22','#d0916a',1.1)
  return around(5,petal)+around(11,i=>at(0,0,line('M0 -5V-13',bronze,1.5)+
    circle(0,-13,2.2,paint('brass'),umber,1),i%2?.87:1))+
    circle(0,0,8,paint('brass'),bronze,1.3)+around(6,circle(0,-4,1.45,bronze))
}

function berries(ripe=true) {
  const fruit=ripe?paint('berry'):paint('radish')
  return path('M0 -18Q2 -4 15 -4L7 2L14 7H-18L-9 1L-14 -4Q-5 -2 0 -18Z',pine,umber,1.3)+
    repeat(4,i=>repeat([3,4,3,2][i],j=>at((j-1+(i===1?-.5:i===3?.5:0))*9,2+i*8,
      circle(0,0,6.1,fruit,pen,1.24)+oval(-2,-2,1.7,1.3,cream))))
}

function branch(d) {
  return line(d,pine,5.5)+line(d,paint('leafGold'),2.45)
}

function frame() {
  const corner=branch('M65 179Q91 137 87 100C128 116 160 77 198 103Q230 125 261 104M64 62Q121 64 137 91')+
    at(82,136,leaf(),.65,-14)+at(104,99,leaf(),.53,58)+at(130,93,leaf(),.74,129)+
    at(165,93,leaf(),.66,69)+at(195,103,leaf(),.61,121)+at(212,110,leaf(),.51,54)+
    at(89,97,blossom(),.91,-21)+at(171,103,blossom(),.63,4)+circle(264,103,4.6,cream,pine,1.8)+
    at(75,136,leaf(),.49,-153)+circle(64,179,3.6,gold,pine,1.8)
  const fruit=branch('M65 1236C82 1325 76 1369 211 1375Q247 1371 274 1381M129 1357Q117 1339 137 1305Q172 1340 193 1341')+
    at(102,1340,leaf(),1,-9)+at(90,1314,leaf(),.89,19)+at(150,1366,leaf(),.75,61)+
    at(182,1372,leaf(),.86,63)+at(243,1374,leaf(),.68,72)+
    at(126,1336,berries(false),.89,-12)+at(154,1322,berries(),1.08,-23)+
    at(214,1369,berries(),.76,-118)+at(87,1361,blossom(),.93,23)+
    at(104,1290,blossom(),.53,15)
  const hem='M64 248V1207Q65 1281 86 1325Q105 1388 230 1388H500'
  return fade(.72,box(0,0,1000,1450,paint('linen')))+
    rules(pine,6,30)+rules(gold,2.7,30)+rules(pine,1.6,38)+
    both(line('M500 59H201Q64 59 64 194V248',cream,2.5)+line(hem,cream,2.5)+
      corner+fruit+line('M77 380V1132',pine,1.25))+
    at(500,1387,blossom(),.54,-8)
}

function heading(book) {
  const rule=branch('M96 345Q127 324 205 345')+
    at(127,335,leaf(),.65,62)+at(145,338,leaf(),.68,121)+
    at(117,336,blossom(),.67,-19)+circle(209,345,4.5,cream,pine,1.8)
  return both(rule)+roman('THE TALE OF',500,112,416,44,110)+wordmark(500,234,827)+
    roman(book.author.toUpperCase(),500,343,530,44,100)
}

function spine(book) {
  const band=box(0,-8,250,16,pine)+box(0,-2.5,250,5,gold)+
    line('M0 -7H250M0 7H250',cream,1.45)+
    repeat(11,i=>path(`M${5+i*24} 0l5 -4l5 4l-5 4Z`,indigo,cream,.91))
  const panel=both(line('M32 35V1415M44 35V1415',pine,2.1)+
    repeat(51,i=>circle(38,75+i*26,2.2,gold)),250)
  const cameo=circle(125,115,69,pine,bronze,2)+circle(125,115,65,paint('vellum'),gold,4)+
    clip('cameo',circle(125,115,65,white),at(-6,-42,jacketSkirts()+peterHead(),.27))+
    circle(125,115,65,'none',pine,2)
  const foot=at(122,1347,radish(),.45,-32)+at(102,1348,radish(),.38,37)
  const small=roman('THE TALE OF',538,-49,359,34,94)+
    at(538,-49,pair(at(204,0,leaf(),.97,90)+at(215,0,blossom(),.55,11)))
  return panel+[30,202,880,1262,1418].map(y=>at(0,y,band)).join('')+
    cameo+foot+at(125,0,small+wordmark(538,23,615)+
      roman(book.author.toUpperCase(),1070,0,342,40,47),1,90)
}

function mount(y,rx,ry,scene,sprig='') {
  const rim=oval(500,y,rx,ry,'none',pine,20)+oval(500,y,rx,ry,'none',gold,15)+
    oval(500,y,rx,ry,'none',cream,9)+oval(500,y,rx,ry,'none',pine,2.4)
  return rim+wash(clip('scene',oval(500,y,rx-1,ry-1,white),scene)+sprig)
}

function cover(book) {
  const garden=gardenSky()+pathAndShadows()+gate()+beds()+peter()
  return heading(book)+mount(862,395,457,garden,apron())
}

function blackbird(lookingUp) {
  const beak=lookingUp?'M67 -107L104 -113Q88 -99 67 -95Z':
    'M66 -105Q93 -104 104 -94L72 -94L95 -87Q79 -85 63 -91Z'
  const head=path('M-11 -73C13 -79 9 -120 43 -121Q66 -124 72 -103L68 -97Q83 -76 59 -47L53 -58L20 -52Z',paint('blackbird'))+
    line('M-7 -76C18 -85 9 -120 43 -121Q68 -123 72 -100M68 -95Q83 -72 53 -40',pen,2.7)+
    path(beak,'#f7b23c',pen,1.8)+
    line('M72 -100L83 -99M38 -109L43 -114M39 -82L52 -92M35 -77L43 -82','#9a7e62',1.4)+
    circle(53,-105,6.8,'#160f14','#f9c163',2.5)+circle(55,-107,2.6,white)
  const tail=path('M-56 -70L-164 -106L-161 -100L-169 -100L-173 -91Q-137 -64 -46 -51Z',paint('feather'),pen,2.8)+
    line('M-156 -99L-98 -75M-161 -91Q-141 -78 -90 -65','#cfae83',1.53)
  const wing=path('M34 -78C7 -108 -37 -73 -58 -73Q-80 -77 -102 -74Q-89 -65 -78 -61L-90 -59Q-32 -31 16 -55Q44 -62 34 -78Z',paint('feather'),pen,2.55)+
    hatch(7,[-89,-71,-65,-51,-29,-52],[-66,-71,-42,-74,-14,-56],pen,2.1)+
    hatch(6,[-80,-63,-39,-41,4,-53],[-69,-56,-24,-43,14,-58],'#967861',1.4)+
    line('M-11 -84Q8 -91 25 -83M-60 -66L-14 -60M-38 -70L-27 -70M-25 -74L-13 -74M-10 -76L0 -76M2 -69L10 -70','#c5b297',1.6)+
    line('M-6 -82Q-6 -72 5 -72Q-2 -66 4 -63M14 -82Q18 -72 29 -77M-13 -78Q-24 -72 -18 -64',pen,1.8)
  const feet=line('M-18 -39L-23 -26L-14 -19L-7 -3L-21 0M-7 -3L7 -2L11 2M15 -35L9 -20L13 -15L20 -3L10 -1M20 -3L32 -4L39 0M20 -2L27 2',pen,3)+
    line('M-19 -27L-8 -13M15 -16L19 -8','#b38654',1.1)
  return feet+tail+
    path('M-92 -64C-29 -86 -22 -71 5 -84L68 -92C84 -52 23 -12 -14 -29L-9 -23Q-34 -31 -55 -54Z',paint('blackbird'),pen,2.6)+
    fur(17,-44,42,9,18,41,7,'#ae9169',.73)+
    group(head,lookingUp?'rotate(-22 27 -73)':'rotate(9 29 -73)')+wing
}

function danglingShoe() {
  return path('M3 -32Q37 -34 35 12L30 58Q24 90 -7 86Q-31 79 -28 46L-22 8Q-27 -24 3 -32Z',umber,pen,2.45)+
    path('M-4 -35C27 -39 34 -13 29 19L26 55Q20 88 -11 80Q-42 78 -27 14C-26 4 -34 -27 -4 -35Z',paint('shoe'),pen,2.7)+
    path('M-21 -12Q-9 -37 12 -25Q24 -15 18 17L-19 13Z',paint('vellum'),umber,2.2)+
    path('M-17 -10Q-9 -28 8 -22Q18 -18 15 13L-13 9Z','#8d562e')+
    line('M-11 -14Q-5 -24 6 -21M-29 35Q-39 68 -16 74M-30 53Q-1 48 24 58','#f2c898',2.3)+
    repeat(3,i=>at(0,12+i*12,line('M-17 -1L12 3',pen,5.5)+line('M-17 -1L12 3',cream,2.25)+
      circle(-16,-1,2.9,umber)+circle(12,3,2.9,umber)))+
    hatch(5,[2,79,22,73,24,54],[8,81,22,79,27,65],pen,1.4)
}

function scarecrow() {
  const post=path('M478 875L492 392L494 347L502 332L510 339L512 414L513 596L501 880Z',paint('hazel'),umber,2.7)+
    line('M499 358L498 402M509 370L505 461M488 847Q500 733 499 687M486 862L494 781M500 844L501 794M504 470L499 607M494 530L490 682',sepia,1.7)
  const stick=path('M212 408L433 428L692 458L748 447L755 454L718 461L784 468L781 481L412 445L207 425Z',paint('gate'),pen,2.6)+
    line('M211 419L264 423M696 468L770 474',sepia,1.8)
  const ties='M332 699C351 649 214 461 237 415Q244 405 246 421Q249 464 325 713M663 689Q676 617 708 473Q715 456 717 481Q711 559 645 715'
  const cords=line(ties,pen,3.9)+line(ties,'#eed49b',1.66)+
    at(330,682,danglingShoe(),1,-26)+at(657,690,danglingShoe(),.97,21)
  const sleeve='M486 403C425 373 343 403 259 385Q242 427 246 456L381 483Q406 565 341 625Q450 704 596 673Q571 591 604 496L719 516Q728 482 727 452Q661 447 593 425Q567 407 541 407Z'
  const lining=path('M382 609Q487 550 557 604Q587 651 611 666Q581 722 456 706Q391 696 347 642Z',blue,pen,2.8)+
    line('M441 695Q514 728 603 668M413 690L454 701','#678fbe',3.1)
  const left=path('M440 389Q425 429 416 463Q413 560 384 589Q359 618 329 622C377 663 442 680 473 677Q490 655 494 601Q508 496 486 409Z',paint('coat'),blue,3.4)+
    path('M405 537Q403 599 350 618Q385 617 411 588L394 619Q434 586 436 512Q419 554 407 563Z','#2e5990')+
    line('M336 625Q388 663 462 669M464 668Q510 556 478 424M420 457Q429 508 409 523','#bdd5e5',3.1)+
    hatch(9,[354,618,396,615,418,554],[378,621,419,584,433,537],blue,1.6)+
    line('M379 611L437 627L440 608Q412 603 397 593M363 627Q400 622 435 555M428 471Q429 519 411 534',blue,2.15)+
    at(467,476,button())+at(471,542,button(),1.07)+at(461,605,button(),1.02)
  const right=path('M535 410C525 474 517 642 541 682Q596 685 648 654C596 628 593 571 613 493Q628 446 560 417Z',paint('coat'),blue,3.3)+
    path('M626 652Q579 634 592 528Q570 619 575 645Q555 633 549 611Q552 652 576 674Q604 672 626 652Z',cobalt)+
    line('M545 440Q520 613 548 674Q596 673 636 652M561 467L551 564M592 498Q580 536 587 577','#b0d3ec',2.65)+
    line('M540 477L555 480M538 542L555 543M541 609L558 606M595 554Q583 621 633 649M571 623L593 616',blue,3)+
    hatch(9,[630,650,589,626,593,561],[605,664,577,626,590,577],blue,1.5)
  const cuffs=path('M263 384L282 386L271 460L246 456Q239 434 263 384ZM700 448L730 453L720 517L690 512Z',paint('sleeve'),blue,2.25)+
    line('M267 392Q249 417 251 451M726 459L717 512M306 395Q360 401 406 397M619 443Q646 455 685 454','#d4e5ec',2.4)+
    hatch(7,[279,444,326,458,370,440],[272,456,352,473,383,448],blue,1.2)+
    line('M372 402Q406 432 391 478M383 409Q404 431 401 451M605 480Q638 456 676 462M292 445Q324 460 350 450',blue,1.76)
  const collar=path('M419 395L438 366Q496 398 565 383L601 433L527 452L500 418L471 449Z',paint('sleeve'),blue,2.85)+
    line('M427 397L471 442L498 410L531 447L588 431M447 379Q501 404 558 392','#bcdbea',2.5)
  return lining+stick+cords+path(sleeve,paint('sleeve'),blue,3.3)+
    path('M482 419L535 442Q515 602 546 670L461 686Z',blue)+collar+post+
    left+right+cuffs+
    hatch(7,[483,388,508,410,538,394],[480,405,503,428,535,410],pen,4.2)+
    hatch(7,[483,388,508,410,538,394],[480,405,503,428,535,410],cream,1.96)
}

function patch() {
  const greens=cabbage()
  const hedgerow=path('M80 539Q261 446 419 525L649 500Q725 476 939 497V650L80 670Z','#aec496')+
    path('M80 538Q221 475 476 585Q722 487 926 532V675H80Z','#decf90')+
    crown(201,539,94,53)+crown(767,554,99,60)+crown(853,478,46,80)+
    dab(581,565,148,17,72,68,31,'#aabb80',.74)
  return box(86,104,836,676,paint('sky'))+
    dab(243,317,154,56,101,104,46,white,.82)+dab(654,277,77,39,72,138,31,white,.68)+
    fade(.87,hedgerow)+path('M87 601Q417 580 906 615V1013H68Z',paint('sand'))+
    fade(.74,repeat(9,i=>at(193+i*78,652+i*4,greens,.51,-6)))+
    dab(382,749,260,125,213,46,9,'#b28b62',.41)+
    dab(400,846,242,103,235,24,6,sepia,.48)+dab(484,837,246,142,158,25,7,white,.79)+
    dab(593,878,38,8,29,43,5,sepia,.67)+
    path('M489 874L452 852L297 832L277 824L405 827L336 774L361 778L433 824L551 831L507 837L504 882Z','#c19973')+
    at(177,759,greens,.79,-12)+at(788,740,greens,.97,24)+
    grass(513,881,.66)+grass(467,881,.68)+grass(648,931)+grass(720,862)+
    at(303,911,greens,.98,5)+at(496,1004,greens,.66,-9)
}

function reverse() {
  const scene=patch()+scarecrow()+
    at(498,337,blackbird(false),.93)+at(317,393,robin(),.69)+
    at(606,875,group(blackbird(true),'scale(-1 1)'),1.04)
  const overline=pair(branch('M-17 0C-72 19 -124 -28 -176 6M-104 -4L-138 16')+
    at(-19,0,leaf(),.84,-110)+at(-43,1,leaf(),.75,-64)+at(-99,-5,leaf(),.54,-118)+
    at(-101,-5,blossom(),.58,26)+circle(-179,6,4,gold,pine,1.5))+blossom()
  return at(500,124,overline,.91)+mount(571,356,399,scene)+
    type('Mr. McGregor hung up the little jacket',500,1039,654,26,'roman',indigo,17)+
    type('and the shoes for a scare-crow to',500,1085,541,26,'roman',indigo,17)+
    type('frighten the blackbirds.',500,1131,395,26,'roman',indigo,17)+
    both(line('M356 1183H468M343 1300H418',pine,1.55)+circle(334,1300,4.2,gold,pine,1.5))+
    at(500,1183,blossom(),.48)
}

// Frontispiece: a moment after the dive, a moment before 'Kertyschoo!'
// No jacket in the shed. Leave the underside of the chin and the main
// reflection on the tin in bare paper, against a thoroughly dark well.
function handles({bare,light,grey,shade,ink}) {
  const bail=path('M267 320C252 57 391 54 499 91Q618 128 611 319L584 329C603 40 279 24 294 325Z',grey,ink,4)+
    path('M282 312Q256 32 499 91C318 18 248 139 267 319Z',shade,ink,2.45)+
    line('M287 283Q276 147 375 100M553 136Q607 199 599 297',bare,4.7)+
    hatch(12,[269,300,266,241,274,193],[283,308,277,229,291,171],ink,1.6)+
    hatch(9,[576,164,608,205,602,283],[599,200,613,258,606,307],shade,1.2)
  const grip=path('M280 310C208 222 121 307 181 374Q211 410 273 434L288 404C138 367 221 252 275 349Z',grey,ink,4.1)+
    path('M276 328C210 242 159 334 231 379C180 311 244 293 276 354Z',ink)+
    hatch(10,[175,314,138,359,243,418],[191,309,161,348,272,409],shade,1.65)+
    line('M171 328Q179 280 223 289M182 348Q196 379 256 402',bare,3.6)
  return bail+grip+oval(442,312,174,48,light,ink,4.5)+oval(442,314,165,41,ink)+
    line('M284 316Q306 283 427 282M358 331Q478 355 587 321M539 323L565 313',grey,2.65)+
    oval(305,321,11,2.8,bare)+oval(565,328,16,3,bare)
}

function tin({bare,light,grey,half,shade,ink}) {
  const curve=y=>`M269 ${y}C298 ${y+53} 587 ${y+64} 615 ${y}`
  const body='M269 311C292 363 573 379 615 311L614 519C593 591 292 577 269 519Z'
  const reflections=path('M325 334Q300 427 325 551L388 562L384 351ZM420 350L409 550L429 561L448 352Z',bare)+
    path('M490 341Q525 469 486 580L609 576L619 309Z',grey)+
    path('M546 338Q571 467 532 566L610 551L619 310M254 305L294 311Q273 411 295 564L247 539Z',half)+
    hatch(17,[262,313,272,405,261,544],[313,320,299,437,313,557],ink,1.7)+
    hatch(14,[470,345,491,475,459,576],[548,336,552,425,534,562],half,1.56)+
    hatch(25,[516,320,569,468,509,586],[618,311,610,421,616,562],shade,1.94)+
    hatch(12,[496,491,551,475,618,419],[526,560,564,506,614,487],ink,1.82)+
    hatch(17,[280,461,299,481,301,508],[314,421,347,429,366,448],grey,1.39)+
    line('M318 384L322 484M373 453L377 519M439 450L432 542M514 421L512 480M587 365L587 390',bare,3.5)+
    line('M307 413L309 456M397 398L395 478M329 490L332 517M368 539L370 506M535 403L543 432',grey,1.6)
  const bands=[311,357,462,515].map((y,i)=>line(curve(y),ink,i===0||i===3?15:8)+
    line(curve(y-1),grey,i===0||i===3?9:4.6)+line(curve(y-2),bare,2.3)).join('')
  const tab=path('M-14 -9V19Q1 34 15 19V-8Z',light,ink,2.4)+
    hatch(5,[-11,-5,-14,15,-8,18],[-4,-5,-8,14,-2,24],shade,1.3)+
    circle(1,8,7,shade,ink,1.75)+circle(-1,6,2.9,bare)
  return path(body,light,ink,5)+clip('tin',path(body,bare),reflections)+bands+
    at(280,319,tab,.84,18)+at(600,326,tab,.94,-21)+
    hatch(9,[281,533,319,561,437,561],[318,553,384,574,481,563],ink,1.29)
}

function spout({bare,light,grey,half,shade,ink}) {
  const tube=path('M567 421Q632 383 749 223L774 241Q677 369 627 488Q616 514 594 511C551 508 538 452 567 421Z',grey,ink,4.3)+
    path('M561 458Q589 409 748 239L646 375L581 473Q563 488 561 458Z',bare)+
    path('M566 494Q590 499 603 483Q655 386 767 247L768 251Q664 409 625 489Q604 525 566 494Z',shade)+
    hatch(14,[563,484,606,497,664,375,706,315],[594,511,627,504,632,454,680,382],ink,1.65)+
    hatch(9,[703,314,721,278,749,251],[687,369,737,286,770,247],shade,1.34)+
    line('M556 455Q561 423 603 410M589 477Q647 386 706 321',light,3.25)
  const rose=path('M-68 -2Q-59 29 -20 66L-14 91H15L20 65Q58 27 68 -2Z',grey,ink,4.7)+
    path('M-49 6Q-25 42 -12 60L-8 86H1L-7 55L-25 2Z',bare)+
    hatch(15,[2,9,16,41,9,87],[58,5,43,39,16,68],shade,1.83)+
    line('M-18 67Q0 76 18 67M-15 80Q0 85 15 80',ink,3.5)+
    oval(0,0,70,22,half,ink,4.5)+oval(0,-1,65,18,light,ink,2.2)+
    [27,15].map((n,j)=>repeat(n,i=>{
      const a=i*2*PI/n
      return oval(f((54-24*j)*cos(a)),f((13-6*j)*sin(a)-1),3.4,1.95,ink)
    })).join('')+oval(0,-1,6,2.5,ink)
  return path('M603 324L692 313L682 330L604 344Z',half,ink,3.9)+line('M618 328L682 320',bare,3.3)+
    tube+at(806,159,rose,1.04,33)
}

function wetEars({bare,light,grey,half,shade,ink}) {
  const left=path('M364 210C332 170 311 53 356 24C383 7 426 116 408 195Z',light,ink,4.4)+
    path('M365 189Q320 107 354 45C377 43 391 148 386 181L379 144L376 175Z',grey,shade,2.5)+
    path('M362 181Q322 109 354 45Q335 94 364 157L357 130L373 169Z',shade)+
    hatch(9,[340,53,312,104,350,170],[355,49,327,89,364,160],ink,1.46)+
    hatch(8,[354,57,370,51,384,132],[367,53,390,92,388,144],half,1.47)+
    line('M353 34Q377 29 396 113M353 58Q345 93 352 112',bare,3.8)+
    fur(392,125,9,41,-12,73,13,ink,.71)
  const right=path('M450 170C463 103 558 23 611 65Q631 81 670 76C664 97 626 110 588 105Q558 138 495 203L466 201Z',light,ink,4.25)+
    path('M469 175Q510 103 573 79L593 86Q550 143 488 180Z',grey,ink,2.8)+
    path('M473 177L533 118L503 133L556 95Q547 135 498 174Z',shade)+
    line('M475 138Q538 38 603 66M482 159Q527 112 578 92M504 162L519 146',bare,3.5)+
    hatch(14,[547,65,620,61,647,94],[566,83,604,117,655,86],ink,1.45)+
    hatch(11,[484,161,539,109,562,103],[503,164,556,128,583,97],half,1.3)+
    fur(520,95,13,54,46,88,14,shade,.75)
  return left+right
}

function wetRabbit(colors) {
  const {bare,light,grey,half,shade,ink}=colors
  const outline='M340 242Q332 218 354 196L349 199Q357 176 382 162L374 159L393 160L389 150L405 154Q426 139 472 154L478 149L477 159Q509 169 524 203L522 194Q538 203 536 241L543 235Q546 266 525 284L531 283Q514 316 455 328L438 334L389 326Q364 309 350 298Q327 277 340 242Z'
  const face=path(outline,light,ink,4.6)+clip('fur',path(outline,bare),
    path('M411 155Q383 158 361 200Q345 230 377 268L355 257L375 282L331 294L304 214L372 134Z',half)+
    path('M449 157Q451 189 476 211Q481 226 470 257Q506 257 526 212L537 254L536 282L444 315L429 286Q453 256 431 226L419 194L388 178Z',grey)+
    path('M331 286L370 266Q410 272 451 244Q449 261 477 259Q500 286 543 251L508 293L519 289Q492 316 471 311L437 341L353 320Z',bare)+
    fur(370,185,38,30,32,153,19,shade,.84)+fur(435,166,27,61,104,105,19,half,.89)+
    fur(511,216,32,65,-16,189,18,ink,.77)+fur(485,269,28,56,65,138,17,shade,.83)+
    fur(410,207,25,38,16,88,14,shade,.72)+fur(373,261,21,31,0,115,11,grey,.83)+
    fur(422,310,13,54,81,71,15,half,.79)+
    line('M398 181L403 170M411 192L419 176M421 192L420 203M455 183L454 178M492 219L487 195M488 234L500 213M456 182L460 192',ink,2.1))
  const eyes=path('M446 232C453 206 476 203 489 211Q478 212 479 227Q473 255 452 249Z',bare)+
    path('M450 234Q451 208 477 212L483 206Q488 227 474 238Q458 249 450 234Z',ink)+
    oval(465,226,12.6,15,ink)+circle(470,221,4.8,bare)+circle(459,230,2.4,bare)+
    path('M374 244Q344 242 352 205Q372 204 380 229Z',bare)+
    path('M375 234Q353 248 354 210Q374 211 375 234Z',ink)+circle(363,222,3.6,bare)+
    line('M444 216Q463 196 481 203M452 249Q477 253 487 228M370 242Q363 242 356 233M357 203Q371 200 378 216',ink,2.5)
  const chin=path('M390 276C398 272 410 273 418 278L405 290L401 290Z',shade,ink,2.3)+
    line('M397 278L404 277',bare,2.9)+
    line('M404 290Q408 305 424 299Q434 296 436 291M404 292Q401 304 390 299M400 303Q412 313 422 303',ink,3.4)+
    line('M390 284Q288 213 204 239M395 287Q279 252 247 270M389 293Q309 275 224 301M421 285Q492 224 628 218M428 288Q550 226 656 258M432 293Q535 253 624 304',ink,2.27)+
    repeat(3,i=>circle(431+i*9,275+(i%2)*9,2.5,ink)+circle(387-i*9,272+(i%2)*8,1.9,ink))
  return path('M305 327C330 291 344 289 369 288L492 271Q551 298 557 329L515 352L386 355Z',light,ink,3.9)+
    fur(356,310,34,23,13,86,19,shade,.76)+fur(501,315,43,19,-24,78,22,shade,.81)+
    wetEars(colors)+face+eyes+chin
}

function paws({bare,light,grey,shade,ink}) {
  const paw=path('M-34 -8C-31 -39 20 -40 29 -9Q36 9 26 18Q22 31 11 24Q3 36 -8 27Q-25 33 -29 11Z',light,ink,4.1)+
    path('M-26 -13L-16 18Q-7 23 -3 18L8 22Q24 20 27 -8Q37 16 19 24L9 22Q3 35 -9 26L-22 28Z',grey)+
    line('M-8 27Q-16 11 -10 1M10 24Q14 10 10 -1M24 19Q25 12 22 9M-28 -3Q-25 -24 -1 -25',ink,2.4)+
    fur(-3,-14,19,8,-12,32,9,shade,.68)+line('M-21 5L-16 19M0 6V19',bare,2.9)
  return at(339,343,paw,1,-9)+at(521,351,group(paw,'scale(-1 1)'),1,9)
}

function pots({bare,light,grey,half,shade,ink}) {
  const pot=path('M-70 -120H70L46 0Q0 18 -45 0Z',grey,ink,3.7)+
    path('M-67 -112H-19L-11 3L-45 0Z',light)+
    hatch(15,[-66,-94,-57,-47,-43,-2],[-21,-94,-18,-45,-17,6],half,1.45)+
    hatch(21,[5,-98,2,-42,-3,6],[63,-99,54,-33,43,-1],shade,1.9)+
    hatch(18,[63,-89,38,-73,9,-69],[46,-21,16,-8,-9,-6],ink,1.2)+
    path('M-80 -140Q-1 -160 79 -140L73 -102Q-7 -80 -73 -103Z',light,ink,3.8)+
    oval(0,-140,79,16,grey,ink,3)+oval(0,-141,68,11,ink)+
    hatch(16,[12,-123,17,-108,12,-96],[76,-132,75,-119,71,-102],shade,1.6)+
    line('M-66 -125L-63 -109M-59 -81L-52 -57M-47 -121Q-15 -110 8 -119',bare,3.6)
  return at(174,540,pot,1.14,-5)+at(207,594,pot,.76,12)+at(758,561,pot,.96,-2)
}

function geranium({bare,light,grey,half,shade,ink}) {
  const stem='M751 427Q739 377 699 356M749 426C757 365 817 356 830 269M743 423Q794 400 835 368M757 422Q781 362 751 336'
  const leaf=path('M4 0Q-24 14 -32 8C-59 19 -67 -14 -49 -19Q-58 -34 -38 -41Q-37 -64 -14 -60Q-1 -73 9 -61C31 -72 40 -56 36 -49Q57 -51 57 -30Q69 -23 53 -9C67 21 21 18 4 0Z',light,ink,3)+
    path('M-43 -4Q-49 -27 -24 -26Q-34 -44 -8 -45Q5 -56 21 -42Q38 -42 35 -29Q49 -22 38 -1Q38 -22 15 -19Q15 -39 -2 -32Q-24 -33 -17 -21Q-42 -22 -43 -4Z',shade)+
    line('M3 -4L-38 -8M3 -4L-37 -39M3 -4L-14 -52M3 -4L12 -55M3 -4L37 -43M3 -4L46 -15',half,1.83)
  const flowers=repeat(9,i=>at(26*cos(i*2.4),24*sin(i*2.4),around(5,path('M-2 0Q-15 -21 -4 -21Q12 -25 4 0Z',bare,ink,2.2)+
    line('M1 -12L0 -3',grey,2.4))+circle(0,0,4,ink),.7+.13*cos(i*7),23*i))
  return line(stem,ink,6)+line(stem,light,2.5)+
    at(830,268,flowers,1,-7)+at(743,340,leaf,.69,11)+at(713,393,leaf,.95,-24)+
    at(820,382,leaf,.88,38)+at(789,431,leaf,.84,8)
}

function frontispiece(stock) {
  // In the press, the cloth colour leaves a blank sheet; a 132-level
  // departure is a full charge of ink.
  const tone=n=>'#'+stock.slice(1).match(/../g).map(v=>
    Math.max(0,parseInt(v,16)-n).toString(16).padStart(2,'0')).join('')
  const shades={bare:stock,light:tone(12),grey:tone(34),half:tone(62),shade:tone(95),ink:tone(132)}
  const {bare,grey,half,shade,ink}=shades
  const ground=dab(408,569,357,46,221,95,4,half,.82)+
    dab(374,546,303,37,135,94,6,shade,.87)+
    hatch(20,[241,528,336,621,617,552],[314,558,516,608,685,541],ink,1.67)+
    line('M95 594L214 586M168 608L318 602M516 601L674 586M652 584L809 568M311 609L364 609',ink,2.8)+
    path('M352 578C304 582 273 593 339 595C405 598 328 618 427 617Q565 614 470 599C405 590 577 581 484 577Z',bare,shade,2.3)+
    line('M316 591Q288 587 372 582M391 608Q400 614 458 608M358 589Q391 581 432 587Q450 593 389 594M361 595L374 596',half,2.1)
  const drop=path('M0 0C-16 24 -9 29 -2 29Q12 30 0 0Z',grey,ink,2.5)+line('M-3 14L-5 20',bare,2.6)
  const spray=at(204,239,drop,.85)+at(640,255,drop,.93)+at(361,365,drop,.94)+
    at(388,405,drop,.71)+at(196,146,drop,.88,-31)+at(234,112,drop,.66,-19)+
    at(729,79,drop,1.21,38)+at(718,124,drop,.79,66)+
    line('M210 170Q229 187 233 209M258 155Q263 169 256 176M677 134L699 117',ink,2.5)
  return ground+handles(shades)+wetRabbit(shades)+tin(shades)+paws(shades)+
    spout(shades)+pots(shades)+geranium(shades)+spray
}

export function peterRabbitJacket(id,book) {
  return jacket({
    id,book,extra:tints+tooth,frame:frame(),cover:cover(book),spine:spine(book),
    back:reverse(),stamp:'',drawing:frontispiece(book.cloth),ink:indigo,trim:pine,
  })
}
