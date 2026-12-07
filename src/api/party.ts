import type { PartyApi, Party } from '../types'

const party: Party = { serviceFeePercent: 5, vatPercent: 10, status: 'draft' }

export const getParty: PartyApi['getParty'] = async () => party
export const setFees: PartyApi['setFees'] = async (serviceFeePercent, vatPercent) => ({
  ...party,
  serviceFeePercent,
  vatPercent,
})
export const setPaid: PartyApi['setPaid'] = async () => {}
export const finalizeParty: PartyApi['finalizeParty'] = async () => ({ ...party, status: 'finalized' })
export const reopenParty: PartyApi['reopenParty'] = async () => ({ ...party, status: 'draft' })
