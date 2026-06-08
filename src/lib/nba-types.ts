export type Position = 'PG' | 'SG' | 'SF' | 'PF' | 'C'
export type GamePhase = 'protection' | 'draft' | 'build' | 'season' | 'complete'
export type Conference = 'East' | 'West'

export interface PlayerStats {
  ppg: number
  rpg: number
  apg: number
  spg: number
  bpg: number
  efgPct: number
  tsPct: number
}

export interface PlayerContract {
  yearsRemaining: number
  aav: number
  totalRemaining: number
  isMaxContract: boolean
  hasNoTradeClause: boolean
  isTwoWay: boolean
}

export interface NBAPlayer {
  id: string
  name: string
  age: number
  position: Position
  team: string
  height: string
  weight: number
  headshotUrl: string
  stats: PlayerStats
  contract: PlayerContract
}

export interface NBATeam {
  abbreviation: string
  city: string
  name: string
  conference: Conference
  division: string
  primaryColor: string
  secondaryColor: string
}

export interface Franchise {
  id: string
  city: string
  teamName: string
  abbreviation: string
  arenaName: string
  primaryColor: string
  secondaryColor: string
  phase: GamePhase
  createdAt: string
}

export interface GameState {
  id: string
  franchiseId: string
  protectionLists: Record<string, string[]>
  draftedPlayerIds: string[]
  rosterAdditions: RosterAddition[]
  waived: string[]
  draftPicks: DraftPick[]
  seasonResult: SeasonResult | null
  updatedAt: string
}

export interface RosterAddition {
  type: 'signing' | 'trade_in'
  playerId: string
  playerName: string
  aav: number
  years: number
  fromTeam?: string
  tradeDescription?: string
}

export interface DraftPick {
  round: number
  year: number
  originalTeam: string
  tradedTo: string | null
}

export interface SeasonResult {
  wins: number
  losses: number
  record: string
  standingConference: number
  standingLeague: number
  playoffResult: string | null
  topPerformers: TopPerformer[]
  keyMoments: string[]
  awards: SeasonAward[]
  grade: string
  gradeReasoning: string
  narrative: string
}

export interface TopPerformer {
  playerId: string
  playerName: string
  statLine: string
}

export interface SeasonAward {
  award: string
  playerName: string
  isWinner: boolean
}

export interface ProtectionListResult {
  teamAbbr: string
  protectedIds: string[]
  reasoning: string
}

export interface TradeOffer {
  userGives: string[]
  userReceives: string[]
  picksInvolved: string[]
}

export interface TradeEvaluation {
  accept: boolean
  counterOffer: TradeOffer | null
  reasoning: string
}

export interface FAEvaluation {
  accept: boolean
  reasoning: string
  counterAav: number | null
  counterYears: number | null
}

export interface FreeAgent extends NBAPlayer {
  marketValue: number
  topSuitors: string[]
}

export interface DraftBoardFilters {
  search: string
  team: string
  position: string
  minAge: number
  maxAge: number
  minPpg: number
  maxSalary: number
  sortBy: 'ppg' | 'rpg' | 'apg' | 'aav' | 'age' | 'name'
  sortDir: 'asc' | 'desc'
}
