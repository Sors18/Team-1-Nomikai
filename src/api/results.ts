import type { ResultsApi } from '../types'
import { loadItems, loadParty, loadPeople } from '../store'
import { computeResults, computeSummary } from '../rules'

export const getResults: ResultsApi['getResults'] = async () =>
  computeResults(loadPeople(), loadItems(), loadParty())

export const getSummary: ResultsApi['getSummary'] = async () =>
  computeSummary(await getResults())
