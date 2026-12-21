import { actor, ivory, linen, navy } from './acting'
import { nurseryVisit } from '../cast/pammy'
import type { Stage } from './stage'
import { half } from './workshop'

// These are the people implicated in the dialogue and action, distinct
// from the staff and passers-by inhabiting the adjoining spaces.
export function attendance(s: Stage) {
  switch (s.setting.id) {
    case 'salon':
      nurseryVisit(s)
      break
    case 'cars':
      actor(s,'nick',-1.124,-.679,[.226,.693],'listen',{color:linen})
      actor(s,'jordan',-.062,-1.214,[.74,.83],'listen',{color:ivory})
      break
    case 'steps':
      actor(s,'gatsby',.058,-1.894,[-4.7,1.31],'idle',{color:linen,mark:3583})
      break
    case 'ditch':
      actor(s,'nick',-1.314,2.597,[.392,1.16],'listen',{color:ivory})
      break
    case 'fuel': case 'crowd': {
      // Nick and Jordan are the two people pushed through the ring of
      // onlookers. In daylight she is also the subject of Myrtle's gaze.
      actor(s,'jordan',-.155,-2.757,[1.582,-2.92],'listen',{color:ivory})
      if (s.id==='crowd') {
        actor(s,'guest',1.627,-4.124,[2.852,-3.236],'talk',
          {name:'Michaelis',color:'#835f4b',mark:4960})
      }
      break
    }
    case 'accident':
      actor(s,'guest',8.626,-4.57,[-1,-1.16],'listen',
        {name:'Michaelis',color:'#835f4b'})
      actor(s,'guest',5.728,-3.392,[-1,-1.161],'listen',
        {name:'The other witness',color:navy})
      break
    case 'upstairs':
      actor(s,'guest',1.189,3.09,-half,'listen',{name:'Michaelis',color:'#835f4b'})
      break
  }
}
