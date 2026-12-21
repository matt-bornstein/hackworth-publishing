import { lineAt } from '../contract'
import type { Player } from './story'

// Silent stage business and a character's turn to speak are independent
// of the guide mark. A mark might still belong to the man being addressed.
const speakers = new Map<number,Player>()
const A='Aronnax', N='Nemo', L='Land', C='Conseil', F='Farragut'
function run(ch:number,first:number,...roles:Player[]) {
  roles.forEach((player,i)=>speakers.set(lineAt(ch,first+i),player))
}
function exchange(ch:number,first:number,last:number,a:Player,b:Player) {
  for(let n=first;n<=last;n++) speakers.set(lineAt(ch,n),(n-first)%2?b:a)
}

// The lectures and the long runs of alternating questions are interleaved
// with interruptions from the rest of the company. All numbers are the
// original paragraph numbers (including letters and the line of Virgil).
exchange(2,10,15,A,A)
run(3,4,A);run(3,8,A);run(3,10,A);exchange(3,12,27,C,A)
run(3,29,F,A,F);run(3,35,A,C);run(3,40,F,'Engineer',F)
exchange(4,15,39,A,L)
run(5,7,'Watch');run(5,10,C);exchange(5,23,32,A,C);run(5,34,L)
run(6,3,'Watch',A);run(6,6,F);run(6,8,F);exchange(6,13,17,F,A)
exchange(6,20,25,F,L);run(6,31,L);run(6,36,F,'Engineer',F);exchange(6,42,46,F,L)
run(6,51,F,'Engineer');run(6,55,F,'Watch',F);run(6,62,F);run(6,64,F);run(6,68,F,A)
run(7,3,A);run(7,6,A);run(7,8,C);exchange(7,10,13,A,C);exchange(7,15,22,A,C)
run(7,24,C);run(7,29,A,C);run(7,34,A,C);run(7,39,A,C);run(7,44,A,C)
exchange(7,47,56,A,L);run(7,62,L);run(7,66,L)
run(8,5,L,C,L,A);run(8,11,L,A,C);run(8,23,C,A);run(8,26,A,L);run(8,30,C)
run(8,33,L,A,L,C,A,L,A,L,A,C);run(8,44,C,L,C);run(8,52,C,L)
run(9,8,C,A,L);run(9,12,L,A,L,A,C,A,L,C,L);run(9,27,N)
run(10,4,N);run(10,7,N,A,N);run(10,11,A);run(10,13,N);run(10,15,N);run(10,17,N,A,N)
run(10,23,N,A,N);exchange(10,27,32,A,N);run(10,34,A,N,A,N,L,N,A,N)
exchange(10,43,46,A,N);run(10,48,N);run(10,50,A,N);run(10,53,N,N,A)
exchange(10,61,65,N,A);run(10,67,A,N);run(10,70,N);exchange(10,73,76,A,N)
exchange(10,78,83,A,N);run(10,85,A,N);exchange(10,90,94,N,A)
run(10,102,N,A,N);run(10,107,N);run(10,110,N)
exchange(11,1,5,N,A);exchange(11,7,13,N,A);run(11,14,A,N,A,N)
exchange(11,20,29,N,A);exchange(11,33,37,N,A)
run(12,2,N,N,N,N);exchange(12,6,13,A,N);exchange(12,15,34,A,N);exchange(12,39,44,A,N)
run(13,5,N);run(13,7,N);run(13,13,N);run(13,15,N);exchange(13,20,24,L,A)
run(13,27,L);run(13,32,A,L)
run(14,13,'Mate');run(14,22,L,C,L,A,L);run(14,28,A);run(14,31,A);run(14,37,N)
exchange(14,39,64,N,A);run(15,3,A,L,A,L,N,L,C);run(15,13,A,N,A,N)
run(17,6,N,N);run(17,9,N);exchange(17,11,15,N,A);run(17,23,C,A,C);run(17,28,L)
run(18,3,N);run(18,12,N);exchange(18,14,19,A,N);run(18,23,A,N,A)
run(18,43,N,A);run(18,47,N,A,N);run(18,52,N)
run(19,3,C,A,C);run(19,12,L,A,L);run(19,21,A,N,A);run(19,25,N,A,N)
exchange(19,29,32,L,A);run(19,33,C);run(19,35,L,A,L,C,A,C);run(19,44,L,L,C,A,L,C,L,A,L)
run(20,4,L,C,L,A,C,L,A,C,L,A,L,C,L,C,L,C);run(20,23,L,A,L)
run(20,28,L,A,L);run(20,33,L,C,L,C);run(20,44,C,L,C,L,A);run(20,52,A);run(20,55,A,L,A,C)
exchange(20,60,67,A,C);run(20,68,L);run(20,73,L);run(20,77,C,L)
run(21,2,C);run(21,4,L,A,A);run(21,12,A);run(21,14,A,N);exchange(21,16,23,A,N)
exchange(21,34,41,C,A);run(21,44,A,C,A,C);exchange(21,52,59,A,N);exchange(21,60,66,N,A)
run(21,69,N);run(21,71,N,N);exchange(21,75,78,A,C);exchange(21,85,93,N,A)
run(21,95,N,A,N);run(21,102,L)
run(22,24,A,N,A,N);run(22,31,C);run(22,34,L);run(22,36,C,A,C,A,L,C)
run(23,9,N);run(23,11,N,A,N);exchange(23,15,19,N,A);run(23,25,A,N);run(23,28,N)
run(23,30,A,N,A);run(23,35,N);exchange(23,38,42,N,A);exchange(23,57,62,A,N)

exchange(24,26,30,A,C)
run(25,3,N,A,N);run(25,7,N,A,N,A);run(25,12,N,A,N)
run(25,19,L,A,C,A,C,C,A,L,A);run(25,29,L,A,C,A,L,A,L,A,C)
run(25,38,A,L,A,C,A,C,A,C);exchange(25,46,55,A,L);run(25,57,A,C,A,C)
exchange(26,3,9,N,A);run(26,17,N);run(26,20,N);run(26,23,A,N);run(26,55,N,L)
run(26,58,N);run(26,64,N)
exchange(27,4,12,A,L);exchange(27,26,33,N,A);exchange(27,35,56,N,A);exchange(27,57,79,N,A)
run(28,5,L,A,L,A);run(28,12,N,L,N,L,N,L,N,A,N);run(28,22,A,N)
run(28,30,L,A,L);run(28,39,L);run(28,52,N);run(28,54,N,A,N);run(28,59,N);run(28,67,N)
run(29,2,L,A,C,A,L,A);run(29,9,L);run(29,11,A,L);run(29,15,A);exchange(29,17,25,L,A)
exchange(29,27,48,L,A);run(29,51,N);run(29,58,A);run(29,62,N,A,N);run(29,72,N,A,N)
run(29,81,L);run(29,84,A);exchange(29,86,94,N,A);exchange(29,96,101,A,N);run(29,103,A,N)
exchange(30,9,23,C,A)
run(31,5,A);run(31,7,A);run(31,10,L);run(31,12,L,A,L);run(31,34,N)
run(31,36,N,A,N,A);exchange(31,55,62,N,A);run(31,64,N)
exchange(32,2,7,L,A);run(32,9,L,A,L,A);exchange(32,19,25,N,A);run(32,28,N)
exchange(33,7,13,N,A);exchange(33,15,26,A,N);run(33,28,C,L);run(33,32,A,C,A,L,C)
run(33,39,L,A,L);run(33,43,L,C,A)
run(34,7,A,N,A,N);run(34,12,N,A,N)
exchange(35,2,9,L,A);run(35,10,C,A,C);run(35,14,A,L,A,C,A,L,A,C);run(35,23,C)
exchange(35,26,33,L,A);run(35,34,C,L);exchange(35,37,41,L,A);run(35,43,L,C,L,A,L,C)
exchange(35,51,55,N,L);run(35,57,N,A,N);run(35,61,L,N);run(35,64,N)
exchange(35,66,70,N,L)
run(36,4,L);exchange(36,6,14,N,A);exchange(36,16,34,N,A);run(36,36,C,A);run(36,40,N)
run(37,2,A,N,A,N);run(37,7,A,N);run(37,10,N);run(37,13,C);run(37,15,N)
run(37,17,C,A);run(37,20,C,A,C,A);run(37,25,C,A,C,A);run(37,30,C)
exchange(37,33,39,N,A);run(37,41,N);run(37,44,A,N);run(37,47,N,A,N);run(37,51,N)
run(38,2,A,C,L,A,C,A,C,L,A);exchange(38,12,21,A,N);run(38,23,A,N,A,N)
run(38,28,A,N,A,N);run(38,33,C,A,L);run(38,37,A,C,A,C);run(38,42,C)
run(38,44,C,A,C,A);run(38,49,L,A,L);run(38,53,A,C,A);run(38,57,A,C);run(38,60,A,N,A,N)
exchange(39,2,8,N,A);exchange(39,10,14,A,L);exchange(39,20,27,N,A)
exchange(39,30,34,N,A);run(39,36,A,N);run(39,46,C)
run(40,2,C);run(40,5,A,L,C,L,C,A,L);run(40,18,C);run(40,20,A)
run(41,2,A,C,A);exchange(41,5,17,L,C);run(41,18,A,C);exchange(41,20,27,A,L)
exchange(41,28,36,C,A);run(41,38,L);run(41,40,C,L,A);run(41,44,A,L);run(41,47,A,N)
exchange(41,50,55,A,N);run(41,56,L,N,A);run(41,63,N)
run(42,5,L,A,L);exchange(42,9,15,L,A);run(42,17,A,N);run(42,20,A,N)
exchange(42,24,33,A,N);run(42,35,A);run(42,37,N);run(42,39,L)
run(43,11,N);run(43,15,N,A,N)
run(44,2,A);run(44,4,A,L);run(44,7,A,L,C,A);run(44,12,L);run(44,14,L);run(44,16,A,L,A,L)
run(44,22,N);exchange(44,25,30,A,N);run(44,32,N);run(44,36,N);run(44,38,A,L,A,L);run(44,48,A)
exchange(45,2,12,A,L);run(45,25,N);run(45,28,A,L);run(45,32,A);run(45,39,L)

// Spoken clauses embedded in wholly narrated paragraphs, including the
// pauses for a gesture or handoff before anyone opens his mouth.
type Phrase=[from:number,to:number,who:Player]
const phrases:Record<number,Phrase[]>={
  10018:[[.202,.225,'Carpenter']],
  40016:[[.856,.995,L]],
  60059:[[.337,.415,L]],
  70032:[[.936,.995,C]],
  80020:[[.653,.823,N]],80021:[[.393,.734,'Mate']],80022:[[0,.51,A]],
  80031:[[0,.272,C],[.434,.661,A],[.824,.942,N]],
  130036:[[.146,.194,L],[.194,.24,C]],
  140001:[[.262,.32,C]],150017:[[.211,.235,L]],
  170001:[[.731,.939,'Mate']],170027:[[.882,.92,A]],
  190018:[[.571,.764,N],[.782,.965,'Mate']],
  210050:[[.822,.884,N]],220015:[[.705,.839,'Mate']],
  220016:[[.203,.269,N],[.506,.629,'Mate']],220023:[[.781,.804,N],[.878,1,N]],
  230005:[[.671,.962,'Mate']],250006:[[.149,.427,N]],
  310008:[[.798,1,L]],340011:[[.147,.181,N]],
  390015:[[.843,.851,L],[.855,.898,L]],390039:[[.906,1,C]],
  420016:[[.935,1,N]],420022:[[.242,1,N]],
  430011:[[.875,1,N]],440023:[[.773,1,N]],440024:[[.882,1,N]],
  450001:[[.99,.997,L]],450013:[[.832,1,L]],
}

export function speakerAt(line:number) {
  const id=Math.floor(line), fraction=Math.round((line-id)*1e8)/1e8
  const embedded=phrases[id]
  return embedded?embedded.find(([a,b])=>fraction>=a&&fraction<b)?.[2]:speakers.get(id)
}
