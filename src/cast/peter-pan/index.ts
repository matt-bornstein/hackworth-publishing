import type { Actor } from '../index'
import { animateCompany, company } from './company'
import { animateEnsemble, ensemble } from './ensemble'
import { animateLead, leads } from './leads'
import { animateWinged, winged } from './winged'

export const looks = { ...leads, ...company, ...ensemble, ...winged }
export type Role = Extract<keyof typeof looks, string>

// The dialogue belongs to a person, not to an outfit, a substitute body,
// or a particular age. The sleeping visitor in the cloak is still Peter.
export function speaker(role: Role) {
  if (role === 'toddler') return 'wendy'
  return role.replace(/(?:Captain|Cloak|Spring|Later|Bride|Grown|Old|Evening|Waiting|Island|Sailor|School|Night|Bare|Pudding)$/, '')
}

export type Response = Parameters<typeof animateWinged>[1]
export function finish(actor: Actor, role: Role, state: Response) {
  if (Object.hasOwn(leads,role)) animateLead(actor,state)
  else if (Object.hasOwn(company,role)) animateCompany(actor,state)
  else if (Object.hasOwn(winged,role)) animateWinged(actor,state)
  else animateEnsemble(actor,state)
}
