import type { Api } from '../types'
import * as people from './people'
import * as items from './items'
import * as results from './results'
import * as party from './party'

export const api: Api = { ...people, ...items, ...results, ...party }
