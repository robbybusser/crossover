import type { NBAPlayer, GameState, Franchise, PlayerContract } from './nba-types'
import { CAP_INFO } from './nba-data'

export function getCapUsed(players: NBAPlayer[]): number {
  return players.reduce((sum, p) => sum + p.contract.aav, 0)
}

export function getCapRemaining(players: NBAPlayer[]): number {
  return CAP_INFO.salaryCap - getCapUsed(players)
}

export function isOverLuxuryTax(players: NBAPlayer[]): boolean {
  return getCapUsed(players) > CAP_INFO.luxuryTax
}

export function getPositionCounts(players: NBAPlayer[]): Record<string, number> {
  return players.reduce<Record<string, number>>((acc, p) => {
    acc[p.position] = (acc[p.position] ?? 0) + 1
    return acc
  }, {})
}

export function formatCurrency(millions: number): string {
  return `$${millions.toFixed(1)}M`
}

export function formatContract(contract: PlayerContract): string {
  if (contract.yearsRemaining === 0) return `Expiring / ${formatCurrency(contract.aav)}`
  const years = contract.yearsRemaining === 1 ? '1 yr' : `${contract.yearsRemaining} yrs`
  return `${years} / ${formatCurrency(contract.aav)}`
}

export function playerValue(player: NBAPlayer): number {
  const { ppg, rpg, apg, spg, bpg, tsPct } = player.stats
  const statScore = ppg * 1.0 + rpg * 0.75 + apg * 0.75 + spg * 1.5 + bpg * 1.2 + (tsPct / 100) * 10
  const ageFactor = player.age < 25 ? 1.15 : player.age < 28 ? 1.0 : player.age < 32 ? 0.9 : 0.75
  const contractFactor = player.contract.aav > 0 ? Math.min(statScore / player.contract.aav, 2) : 1
  return statScore * ageFactor * contractFactor
}

export function sortPlayersByValue(players: NBAPlayer[]): NBAPlayer[] {
  return [...players].sort((a, b) => playerValue(b) - playerValue(a))
}

export function getExposedPlayers(
  teamPlayers: NBAPlayer[],
  protectedIds: string[]
): NBAPlayer[] {
  return teamPlayers.filter(p => !protectedIds.includes(p.id))
}

export function getRosterCap(
  draftedPlayers: NBAPlayer[],
  additions: import('./nba-types').RosterAddition[]
): number {
  const draftedCap = getCapUsed(draftedPlayers)
  const additionsCap = additions.reduce((sum, a) => sum + a.aav, 0)
  return draftedCap + additionsCap
}

export function getPhaseLabel(phase: string): string {
  const labels: Record<string, string> = {
    protection: 'Protection Lists',
    draft: 'Expansion Draft',
    build: 'Roster Building',
    season: 'Season Simulation',
    complete: 'Season Complete',
  }
  return labels[phase] ?? phase
}

export function gradeColor(grade: string): string {
  if (grade.startsWith('A')) return '#00C853'
  if (grade.startsWith('B')) return '#64B5F6'
  if (grade.startsWith('C')) return '#FFC107'
  if (grade.startsWith('D')) return '#FF9800'
  return '#FF4444'
}
