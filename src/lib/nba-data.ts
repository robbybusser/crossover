import type { NBAPlayer, NBATeam, Position } from './nba-types'

function avatar(name: string) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=1a1a1a&color=888888&size=256&bold=true&font-size=0.38&length=2`
}

function p(
  id: string, name: string, age: number, pos: Position, team: string,
  height: string, weight: number,
  ppg: number, rpg: number, apg: number, spg: number, bpg: number, efg: number, ts: number,
  years: number, aav: number,
  isMax = false, hasNTC = false, isTwoWay = false
): NBAPlayer {
  return {
    id, name, age, position: pos, team, height, weight,
    headshotUrl: avatar(name),
    stats: { ppg, rpg, apg, spg, bpg, efgPct: efg, tsPct: ts },
    contract: { yearsRemaining: years, aav, totalRemaining: aav * Math.max(years, 1), isMaxContract: isMax, hasNoTradeClause: hasNTC, isTwoWay },
  }
}

export const NBA_TEAMS: NBATeam[] = [
  { abbreviation: 'ATL', city: 'Atlanta', name: 'Hawks', conference: 'East', division: 'Southeast', primaryColor: '#C8102E', secondaryColor: '#FDB927' },
  { abbreviation: 'BOS', city: 'Boston', name: 'Celtics', conference: 'East', division: 'Atlantic', primaryColor: '#007A33', secondaryColor: '#BA9653' },
  { abbreviation: 'BKN', city: 'Brooklyn', name: 'Nets', conference: 'East', division: 'Atlantic', primaryColor: '#000000', secondaryColor: '#FFFFFF' },
  { abbreviation: 'CHA', city: 'Charlotte', name: 'Hornets', conference: 'East', division: 'Southeast', primaryColor: '#1D1160', secondaryColor: '#00788C' },
  { abbreviation: 'CHI', city: 'Chicago', name: 'Bulls', conference: 'East', division: 'Central', primaryColor: '#CE1141', secondaryColor: '#000000' },
  { abbreviation: 'CLE', city: 'Cleveland', name: 'Cavaliers', conference: 'East', division: 'Central', primaryColor: '#860038', secondaryColor: '#FDBB30' },
  { abbreviation: 'DAL', city: 'Dallas', name: 'Mavericks', conference: 'West', division: 'Southwest', primaryColor: '#00538C', secondaryColor: '#002B5E' },
  { abbreviation: 'DEN', city: 'Denver', name: 'Nuggets', conference: 'West', division: 'Northwest', primaryColor: '#0E2240', secondaryColor: '#FEC524' },
  { abbreviation: 'DET', city: 'Detroit', name: 'Pistons', conference: 'East', division: 'Central', primaryColor: '#C8102E', secondaryColor: '#1D42BA' },
  { abbreviation: 'GSW', city: 'Golden State', name: 'Warriors', conference: 'West', division: 'Pacific', primaryColor: '#1D428A', secondaryColor: '#FFC72C' },
  { abbreviation: 'HOU', city: 'Houston', name: 'Rockets', conference: 'West', division: 'Southwest', primaryColor: '#CE1141', secondaryColor: '#000000' },
  { abbreviation: 'IND', city: 'Indiana', name: 'Pacers', conference: 'East', division: 'Central', primaryColor: '#002D62', secondaryColor: '#FDBB30' },
  { abbreviation: 'LAC', city: 'LA', name: 'Clippers', conference: 'West', division: 'Pacific', primaryColor: '#C8102E', secondaryColor: '#1D428A' },
  { abbreviation: 'LAL', city: 'Los Angeles', name: 'Lakers', conference: 'West', division: 'Pacific', primaryColor: '#552583', secondaryColor: '#FDB927' },
  { abbreviation: 'MEM', city: 'Memphis', name: 'Grizzlies', conference: 'West', division: 'Southwest', primaryColor: '#5D76A9', secondaryColor: '#12173F' },
  { abbreviation: 'MIA', city: 'Miami', name: 'Heat', conference: 'East', division: 'Southeast', primaryColor: '#98002E', secondaryColor: '#F9A01B' },
  { abbreviation: 'MIL', city: 'Milwaukee', name: 'Bucks', conference: 'East', division: 'Central', primaryColor: '#00471B', secondaryColor: '#EEE1C6' },
  { abbreviation: 'MIN', city: 'Minnesota', name: 'Timberwolves', conference: 'West', division: 'Northwest', primaryColor: '#0C2340', secondaryColor: '#236192' },
  { abbreviation: 'NOP', city: 'New Orleans', name: 'Pelicans', conference: 'West', division: 'Southwest', primaryColor: '#0C2340', secondaryColor: '#C8102E' },
  { abbreviation: 'NYK', city: 'New York', name: 'Knicks', conference: 'East', division: 'Atlantic', primaryColor: '#006BB6', secondaryColor: '#F58426' },
  { abbreviation: 'OKC', city: 'Oklahoma City', name: 'Thunder', conference: 'West', division: 'Northwest', primaryColor: '#007AC1', secondaryColor: '#EF3B24' },
  { abbreviation: 'ORL', city: 'Orlando', name: 'Magic', conference: 'East', division: 'Southeast', primaryColor: '#0077C0', secondaryColor: '#C4CED4' },
  { abbreviation: 'PHI', city: 'Philadelphia', name: '76ers', conference: 'East', division: 'Atlantic', primaryColor: '#006BB6', secondaryColor: '#ED174C' },
  { abbreviation: 'PHX', city: 'Phoenix', name: 'Suns', conference: 'West', division: 'Pacific', primaryColor: '#1D1160', secondaryColor: '#E56020' },
  { abbreviation: 'POR', city: 'Portland', name: 'Trail Blazers', conference: 'West', division: 'Northwest', primaryColor: '#E03A3E', secondaryColor: '#000000' },
  { abbreviation: 'SAC', city: 'Sacramento', name: 'Kings', conference: 'West', division: 'Pacific', primaryColor: '#5A2D81', secondaryColor: '#63727A' },
  { abbreviation: 'SAS', city: 'San Antonio', name: 'Spurs', conference: 'West', division: 'Southwest', primaryColor: '#C4CED4', secondaryColor: '#000000' },
  { abbreviation: 'TOR', city: 'Toronto', name: 'Raptors', conference: 'East', division: 'Atlantic', primaryColor: '#CE1141', secondaryColor: '#000000' },
  { abbreviation: 'UTA', city: 'Utah', name: 'Jazz', conference: 'West', division: 'Northwest', primaryColor: '#002B5C', secondaryColor: '#00471B' },
  { abbreviation: 'WAS', city: 'Washington', name: 'Wizards', conference: 'East', division: 'Southeast', primaryColor: '#002B5C', secondaryColor: '#E31837' },
]

export const NBA_PLAYERS: NBAPlayer[] = [
  // ── ATLANTA HAWKS ──────────────────────────────────────────────────────────
  p('trae-young','Trae Young',26,'PG','ATL',"6'1",180, 25.7,2.8,10.8,1.3,0.2,47,58, 3,45.0,true,true),
  p('jalen-johnson','Jalen Johnson',23,'SF','ATL',"6'6",220, 18.6,8.5,4.5,1.4,0.8,54,60, 4,24.0,false,false),
  p('deandre-hunter','De\'Andre Hunter',27,'SF','ATL',"6'7",225, 16.2,4.5,2.3,1.2,0.5,53,57, 3,22.0,false,false),
  p('onyeka-okongwu','Onyeka Okongwu',24,'C','ATL',"6'9",245, 10.1,7.4,1.2,0.8,1.4,60,64, 4,14.0,false,false),
  p('bogdan-bogdanovic','Bogdan Bogdanovic',32,'SG','ATL',"6'6",221, 13.4,3.0,3.5,0.7,0.2,50,56, 2,18.0,false,false),
  p('dyson-daniels','Dyson Daniels',22,'SG','ATL',"6'7",200, 9.1,3.2,2.8,2.4,0.5,48,53, 3,10.0,false,false),
  p('clint-capela','Clint Capela',30,'C','ATL',"6'10",240, 9.4,11.2,1.1,0.5,1.8,63,65, 1,20.0,false,false),
  p('zaccharie-risacher','Zaccharie Risacher',20,'SF','ATL',"6'9",200, 8.2,3.5,1.1,0.9,0.5,51,55, 4,8.0,false,false),
  p('larry-nance-jr','Larry Nance Jr.',32,'PF','ATL',"6'7",245, 8.2,7.4,3.1,0.9,0.6,55,59, 2,8.0,false,false),
  p('garrison-mathews','Garrison Mathews',28,'SG','ATL',"6'5",210, 6.8,1.8,0.9,0.6,0.1,55,59, 2,4.0,false,false),
  p('vit-krejci','Vit Krejci',23,'PG','ATL',"6'7",195, 4.2,2.1,2.8,0.9,0.3,48,52, 2,3.5,false,false),
  p('kobe-bufkin','Kobe Bufkin',22,'SG','ATL',"6'4",198, 5.1,2.0,1.8,0.8,0.1,47,51, 3,4.5,false,false),

  // ── BOSTON CELTICS ─────────────────────────────────────────────────────────
  p('jayson-tatum','Jayson Tatum',26,'SF','BOS',"6'8",210, 28.1,8.3,4.9,1.1,0.7,54,61, 4,51.0,true,true),
  p('jaylen-brown','Jaylen Brown',28,'SG','BOS',"6'6",223, 23.0,5.5,3.6,1.1,0.5,52,58, 4,49.0,true,true),
  p('kristaps-porzingis','Kristaps Porzingis',29,'C','BOS',"7'3",240, 20.1,7.2,2.1,0.6,1.9,57,62, 2,31.0,false,true),
  p('jrue-holiday','Jrue Holiday',34,'PG','BOS',"6'4",205, 12.5,5.4,4.8,1.6,0.6,52,57, 2,33.0,false,true),
  p('al-horford','Al Horford',38,'C','BOS',"6'9",240, 9.2,6.4,2.8,0.8,1.1,54,58, 1,20.0,false,false),
  p('derrick-white','Derrick White',30,'SG','BOS',"6'4",190, 15.2,4.3,5.2,1.0,1.2,53,58, 3,22.0,false,false),
  p('payton-pritchard','Payton Pritchard',27,'PG','BOS',"6'1",195, 11.4,2.6,2.6,0.9,0.1,52,57, 3,12.0,false,false),
  p('sam-hauser','Sam Hauser',26,'SF','BOS',"6'8",215, 11.5,3.8,1.5,0.5,0.2,58,63, 3,13.0,false,false),
  p('luke-kornet','Luke Kornet',29,'C','BOS',"7'1",250, 6.4,4.2,0.8,0.5,1.5,61,65, 2,4.5,false,false),
  p('xavier-tillman','Xavier Tillman',27,'PF','BOS',"6'8",245, 4.8,4.5,1.2,0.6,0.7,56,60, 1,3.0,false,false),
  p('oshae-brissett','Oshae Brissett',27,'SF','BOS',"6'7",215, 4.6,3.6,0.9,0.7,0.4,53,57, 1,2.5,false,false),
  p('jd-davison','JD Davison',22,'PG','BOS',"6'3",190, 3.2,1.8,2.4,0.8,0.1,46,50, 2,2.2,false,false),

  // ── BROOKLYN NETS ──────────────────────────────────────────────────────────
  p('cam-thomas','Cam Thomas',22,'SG','BKN',"6'5",210, 24.8,3.8,3.2,0.8,0.3,50,57, 3,16.0,false,false),
  p('nic-claxton','Nic Claxton',25,'C','BKN',"6'11",215, 12.4,9.8,2.0,0.8,2.1,65,68, 3,20.0,false,false),
  p('cam-johnson','Cameron Johnson',28,'SF','BKN',"6'8",210, 18.2,4.4,2.8,1.0,0.3,56,61, 4,26.0,false,false),
  p('dorian-finney-smith','Dorian Finney-Smith',31,'SF','BKN',"6'7",220, 9.5,4.4,2.1,1.0,0.4,51,55, 2,14.0,false,false),
  p('dennis-schroder','Dennis Schroder',31,'PG','BKN',"6'1",180, 14.8,2.8,5.6,0.9,0.2,49,55, 1,13.0,false,false),
  p('ben-simmons','Ben Simmons',28,'PG','BKN',"6'10",240, 6.8,6.6,5.9,1.3,0.6,59,62, 2,35.0,false,false),
  p('dayron-sharpe','Day\'Ron Sharpe',23,'C','BKN',"6'10",245, 9.6,8.2,1.1,0.6,1.2,60,64, 2,5.0,false,false),
  p('noah-clowney','Noah Clowney',21,'PF','BKN',"6'9",220, 7.2,5.8,1.2,0.8,0.8,50,54, 3,4.0,false,false),
  p('dariq-whitehead','Dariq Whitehead',21,'SG','BKN',"6'4",200, 8.6,2.8,2.1,0.9,0.2,48,53, 3,5.5,false,false),
  p('trendon-watford','Trendon Watford',24,'PF','BKN',"6'9",230, 8.4,4.8,2.2,0.7,0.4,53,57, 1,3.0,false,false),
  p('ziaire-williams','Ziaire Williams',23,'SF','BKN',"6'9",185, 7.2,3.5,2.0,0.8,0.4,49,53, 2,4.5,false,false),

  // ── CHARLOTTE HORNETS ──────────────────────────────────────────────────────
  p('lamelo-ball','LaMelo Ball',23,'PG','CHA',"6'7",180, 26.1,5.9,8.0,1.5,0.5,49,57, 4,35.0,true,false),
  p('miles-bridges','Miles Bridges',27,'SF','CHA',"6'6",225, 21.2,7.0,3.7,1.1,0.5,52,57, 3,25.0,false,false),
  p('brandon-miller','Brandon Miller',22,'SF','CHA',"6'9",200, 17.6,4.6,2.9,1.1,0.4,50,55, 4,12.0,false,false),
  p('mark-williams','Mark Williams',23,'C','CHA',"7'0",240, 14.1,10.2,1.5,0.4,1.8,65,69, 4,12.0,false,false),
  p('grant-williams','Grant Williams',26,'PF','CHA',"6'6",236, 9.8,4.5,1.9,0.8,0.5,52,57, 2,14.0,false,false),
  p('josh-green','Josh Green',24,'SG','CHA',"6'5",206, 11.2,4.0,3.8,1.4,0.4,51,56, 2,8.0,false,false),
  p('nick-richards','Nick Richards',27,'C','CHA',"6'11",247, 7.8,6.4,0.8,0.4,1.1,66,69, 2,8.5,false,false),
  p('kj-simpson','KJ Simpson',21,'PG','CHA',"6'2",180, 7.4,2.2,3.6,1.2,0.1,47,52, 4,5.5,false,false),
  p('tre-mann','Tre Mann',24,'SG','CHA',"6'5",190, 8.8,2.4,2.6,0.7,0.2,49,54, 2,4.0,false,false),
  p('davis-bertans','Davis Bertans',32,'SF','CHA',"7'0",225, 5.6,2.4,0.8,0.3,0.1,54,58, 1,3.5,false,false),

  // ── CHICAGO BULLS ──────────────────────────────────────────────────────────
  p('zach-lavine','Zach LaVine',29,'SG','CHI',"6'5",203, 24.8,4.5,4.5,0.9,0.4,52,60, 3,43.0,true,true),
  p('nikola-vucevic','Nikola Vucevic',34,'C','CHI',"7'0",260, 17.4,11.8,3.1,0.7,0.7,52,56, 1,22.0,false,false),
  p('coby-white','Coby White',24,'PG','CHI',"6'5",195, 19.5,3.8,5.1,1.0,0.2,49,56, 4,20.0,false,false),
  p('josh-giddey','Josh Giddey',22,'SG','CHI',"6'8",220, 13.1,7.6,6.9,1.1,0.4,48,53, 4,12.0,false,false),
  p('patrick-williams','Patrick Williams',23,'PF','CHI',"6'8",215, 12.4,4.8,2.1,1.0,0.8,52,56, 2,14.0,false,false),
  p('ayo-dosunmu','Ayo Dosunmu',25,'PG','CHI',"6'5",200, 9.6,3.4,3.8,1.2,0.2,49,54, 3,7.0,false,false),
  p('torrey-craig','Torrey Craig',33,'SF','CHI',"6'7",225, 6.2,4.2,1.4,1.2,0.5,50,54, 1,3.0,false,false),
  p('dalen-terry','Dalen Terry',22,'SG','CHI',"6'7",195, 5.6,3.2,2.8,1.4,0.3,47,51, 3,4.0,false,false),
  p('matas-buzelis','Matas Buzelis',20,'SF','CHI',"6'10",200, 8.4,4.2,1.6,0.9,0.7,50,54, 4,6.0,false,false),
  p('adama-sanogo','Adama Sanogo',23,'PF','CHI',"6'9",240, 5.2,4.4,0.8,0.5,0.5,55,58, 2,2.5,false,false),

  // ── CLEVELAND CAVALIERS ────────────────────────────────────────────────────
  p('donovan-mitchell','Donovan Mitchell',28,'SG','CLE',"6'1",215, 26.6,4.4,6.1,1.4,0.4,52,59, 4,35.0,true,true),
  p('darius-garland','Darius Garland',25,'PG','CLE',"6'1",175, 21.1,2.8,6.7,1.0,0.2,48,57, 4,36.0,true,false),
  p('evan-mobley','Evan Mobley',23,'PF','CLE',"7'0",215, 18.1,9.4,2.9,1.4,1.8,56,60, 4,30.0,false,false),
  p('jarrett-allen','Jarrett Allen',26,'C','CLE',"6'11",243, 14.2,12.4,1.8,0.5,1.4,66,69, 3,20.0,false,false),
  p('max-strus','Max Strus',28,'SG','CLE',"6'6",215, 11.6,3.8,3.1,0.8,0.2,52,57, 3,16.0,false,false),
  p('sam-merrill','Sam Merrill',28,'SG','CLE',"6'5",210, 9.4,2.5,1.9,0.6,0.1,55,59, 2,6.0,false,false),
  p('georges-niang','Georges Niang',31,'PF','CLE',"6'6",230, 8.8,3.5,1.9,0.5,0.2,52,56, 1,8.0,false,false),
  p('isaac-okoro','Isaac Okoro',24,'SF','CLE',"6'6",225, 8.4,3.2,1.8,1.4,0.3,52,56, 2,8.0,false,false),
  p('caris-levert','Caris LeVert',30,'SG','CLE',"6'6",205, 10.4,3.4,3.8,0.8,0.2,50,55, 1,12.0,false,false),
  p('ty-jerome','Ty Jerome',26,'PG','CLE',"6'5",195, 7.6,2.2,3.4,0.8,0.1,51,56, 2,3.5,false,false),
  p('dean-wade','Dean Wade',28,'PF','CLE',"6'9",228, 5.4,3.8,1.1,0.5,0.3,54,58, 1,4.0,false,false),

  // ── DALLAS MAVERICKS ───────────────────────────────────────────────────────
  p('luka-doncic','Luka Doncic',25,'PG','DAL',"6'7",230, 33.9,9.2,9.8,1.4,0.5,54,63, 4,43.0,true,true),
  p('kyrie-irving','Kyrie Irving',32,'PG','DAL',"6'2",193, 24.9,5.1,5.2,1.3,0.4,52,60, 3,43.0,true,true),
  p('dereck-lively-ii','Dereck Lively II',21,'C','DAL',"7'1",230, 12.0,8.8,1.9,0.6,2.1,67,70, 3,7.0,false,false),
  p('pj-washington','PJ Washington',26,'PF','DAL',"6'8",230, 15.8,6.4,2.8,1.1,0.7,54,58, 3,14.0,false,false),
  p('klay-thompson','Klay Thompson',34,'SG','DAL',"6'7",218, 14.9,2.8,2.3,0.8,0.5,52,56, 1,43.0,false,true),
  p('naji-marshall','Naji Marshall',27,'SF','DAL',"6'7",220, 8.8,3.8,2.6,1.3,0.3,52,56, 2,9.0,false,false),
  p('dante-exum','Dante Exum',29,'PG','DAL',"6'6",198, 9.4,3.2,3.6,1.4,0.3,51,56, 1,8.0,false,false),
  p('maxi-kleber','Maxi Kleber',32,'PF','DAL',"7'0",240, 6.4,4.8,1.2,0.6,1.0,52,56, 1,10.0,false,false),
  p('dwight-powell','Dwight Powell',33,'C','DAL',"6'10",240, 5.8,3.2,0.8,0.5,0.5,60,63, 1,4.5,false,false),
  p('jaden-hardy','Jaden Hardy',22,'SG','DAL',"6'4",195, 8.2,2.4,1.8,0.6,0.2,49,53, 3,5.0,false,false),

  // ── DENVER NUGGETS ─────────────────────────────────────────────────────────
  p('nikola-jokic','Nikola Jokic',29,'C','DEN',"6'11",284, 26.4,12.4,9.0,1.4,0.9,61,67, 3,47.0,true,true),
  p('jamal-murray','Jamal Murray',27,'PG','DEN',"6'4",215, 21.2,4.0,6.5,1.3,0.4,52,59, 4,32.0,false,true),
  p('michael-porter-jr','Michael Porter Jr.',26,'SF','DEN',"6'10",218, 17.0,7.2,1.8,0.7,0.6,56,62, 3,30.0,false,false),
  p('aaron-gordon','Aaron Gordon',29,'PF','DEN',"6'8",235, 14.2,6.4,3.8,1.0,0.6,56,59, 2,22.0,false,false),
  p('kentavious-caldwell-pope','KCP',31,'SG','DEN',"6'5",200, 11.8,2.8,2.8,1.2,0.2,52,56, 1,14.0,false,false),
  p('reggie-jackson','Reggie Jackson',34,'PG','DEN',"6'3",208, 9.8,2.8,4.5,0.8,0.1,49,54, 1,8.0,false,false),
  p('christian-braun','Christian Braun',23,'SG','DEN',"6'6",218, 11.2,4.4,2.8,1.0,0.4,54,58, 3,6.0,false,false),
  p('peyton-watson','Peyton Watson',22,'SF','DEN',"6'8",197, 7.8,4.2,1.6,1.2,0.8,52,56, 3,5.0,false,false),
  p('julian-strawther','Julian Strawther',23,'SG','DEN',"6'7",212, 8.4,3.2,1.8,0.7,0.3,51,55, 3,4.5,false,false),
  p('zeke-nnaji','Zeke Nnaji',24,'PF','DEN',"6'9",240, 5.6,4.2,0.8,0.5,0.5,58,61, 2,3.0,false,false),

  // ── DETROIT PISTONS ────────────────────────────────────────────────────────
  p('cade-cunningham','Cade Cunningham',23,'PG','DET',"6'6",220, 24.8,4.4,9.2,1.3,0.4,48,57, 4,33.0,true,false),
  p('jalen-duren','Jalen Duren',21,'C','DET',"6'11",250, 14.8,12.6,1.8,0.8,1.4,63,66, 3,20.0,false,false),
  p('tobias-harris','Tobias Harris',32,'PF','DET',"6'8",226, 16.4,6.8,2.8,0.8,0.4,54,58, 2,22.0,false,false),
  p('jaden-ivey','Jaden Ivey',23,'SG','DET',"6'4",195, 15.4,4.2,5.8,1.3,0.4,47,53, 3,12.0,false,false),
  p('ausar-thompson','Ausar Thompson',22,'SF','DET',"6'7",218, 14.2,7.8,2.4,1.8,0.9,53,57, 3,10.0,false,false),
  p('isaiah-stewart','Isaiah Stewart',24,'PF','DET',"6'9",250, 12.0,7.8,1.6,0.8,0.8,53,57, 2,18.0,false,false),
  p('simone-fontecchio','Simone Fontecchio',29,'SF','DET',"6'8",215, 11.4,4.2,2.2,0.8,0.3,54,58, 2,10.0,false,false),
  p('ron-holland-ii','Ron Holland II',20,'SF','DET',"6'8",195, 7.8,4.5,2.2,1.4,0.6,49,53, 4,6.0,false,false),
  p('malachi-flynn','Malachi Flynn',26,'PG','DET',"6'2",185, 6.4,2.2,4.2,1.0,0.1,46,51, 1,3.5,false,false),
  p('marcus-sasser','Marcus Sasser',24,'SG','DET',"6'2",185, 6.8,2.1,2.4,1.0,0.1,46,51, 2,4.0,false,false),

  // ── GOLDEN STATE WARRIORS ──────────────────────────────────────────────────
  p('stephen-curry','Stephen Curry',36,'PG','GSW',"6'2",185, 26.4,4.5,5.1,1.4,0.3,55,63, 2,51.0,true,true),
  p('draymond-green','Draymond Green',34,'PF','GSW',"6'6",230, 8.0,7.2,7.3,1.2,1.0,52,55, 3,22.0,false,true),
  p('andrew-wiggins','Andrew Wiggins',29,'SF','GSW',"6'7",197, 18.0,5.2,2.8,1.2,0.8,52,56, 2,24.0,false,false),
  p('brandin-podziemski','Brandin Podziemski',22,'SG','GSW',"6'5",200, 13.8,5.0,4.2,1.4,0.3,49,54, 3,6.0,false,false),
  p('trayce-jackson-davis','Trayce Jackson-Davis',25,'C','GSW',"6'9",240, 11.8,7.4,2.8,0.9,1.8,60,64, 2,5.0,false,false),
  p('jonathan-kuminga','Jonathan Kuminga',22,'SF','GSW',"6'8",225, 16.4,4.8,2.8,0.8,0.6,54,58, 3,7.0,false,false),
  p('gary-payton-ii','Gary Payton II',32,'SG','GSW',"6'3",190, 7.4,3.8,2.6,1.8,0.4,56,59, 1,8.0,false,false),
  p('moses-moody','Moses Moody',23,'SG','GSW',"6'6",205, 10.4,3.2,1.8,0.9,0.4,52,56, 2,5.5,false,false),
  p('kevon-looney','Kevon Looney',28,'C','GSW',"6'9",222, 5.8,7.4,1.8,0.6,0.5,60,63, 2,7.5,false,false),
  p('pat-spencer','Pat Spencer',28,'PG','GSW',"6'3",192, 4.2,2.0,3.0,0.8,0.1,48,52, 1,2.2,false,false),

  // ── HOUSTON ROCKETS ────────────────────────────────────────────────────────
  p('alperen-sengun','Alperen Sengun',22,'C','HOU',"6'9",240, 21.1,9.4,5.8,0.8,1.8,55,61, 4,28.0,false,false),
  p('jalen-green','Jalen Green',23,'SG','HOU',"6'4",185, 22.8,4.0,3.2,1.0,0.4,49,56, 3,31.0,false,false),
  p('fred-vanvleet','Fred VanVleet',30,'PG','HOU',"6'1",197, 15.2,3.8,7.4,1.4,0.2,44,52, 2,43.0,false,false),
  p('dillon-brooks','Dillon Brooks',28,'SF','HOU',"6'6",225, 14.4,3.8,2.4,1.2,0.4,47,52, 2,22.0,false,false),
  p('jabari-smith-jr','Jabari Smith Jr.',22,'PF','HOU',"6'10",220, 14.8,8.4,1.8,0.8,1.2,48,53, 3,10.0,false,false),
  p('cam-whitmore','Cam Whitmore',22,'SF','HOU',"6'7",240, 14.8,4.8,1.8,1.2,0.6,51,55, 3,8.0,false,false),
  p('tari-eason','Tari Eason',23,'PF','HOU',"6'7",236, 12.4,6.4,1.4,1.8,0.8,52,56, 3,8.0,false,false),
  p('amen-thompson','Amen Thompson',22,'SF','HOU',"6'7",220, 11.4,8.6,4.2,1.6,0.6,53,57, 4,8.0,false,false),
  p('aaron-holiday','Aaron Holiday',29,'PG','HOU',"6'0",185, 6.2,2.0,3.8,0.8,0.1,46,51, 1,3.0,false,false),
  p('jeff-green-hou','Jeff Green',37,'PF','HOU',"6'8",235, 5.2,3.4,1.2,0.5,0.4,52,55, 1,2.5,false,false),

  // ── INDIANA PACERS ─────────────────────────────────────────────────────────
  p('tyrese-haliburton','Tyrese Haliburton',25,'PG','IND',"6'5",185, 20.1,3.8,10.9,1.2,0.3,54,60, 4,30.0,false,false),
  p('pascal-siakam','Pascal Siakam',30,'PF','IND',"6'9",230, 22.1,7.1,3.5,1.1,0.5,55,60, 4,37.0,false,true),
  p('myles-turner','Myles Turner',29,'C','IND',"6'11",250, 14.1,6.8,1.8,0.6,2.1,56,60, 2,19.0,false,false),
  p('benedict-mathurin','Benedict Mathurin',23,'SG','IND',"6'6",210, 15.8,4.2,2.0,0.7,0.3,49,54, 3,10.0,false,false),
  p('andrew-nembhard','Andrew Nembhard',25,'PG','IND',"6'5",195, 11.4,4.2,6.8,1.4,0.2,50,56, 3,10.0,false,false),
  p('obi-toppin','Obi Toppin',27,'PF','IND',"6'9",220, 11.2,5.2,1.8,0.6,0.3,56,60, 2,14.0,false,false),
  p('tj-mcconnell','T.J. McConnell',32,'PG','IND',"6'1",190, 8.8,3.4,7.0,1.8,0.2,54,57, 2,13.0,false,false),
  p('aaron-nesmith','Aaron Nesmith',25,'SF','IND',"6'6",220, 11.8,4.8,2.1,0.9,0.4,54,58, 3,10.0,false,false),
  p('isaiah-jackson-ind','Isaiah Jackson',23,'C','IND',"6'11",198, 6.4,5.8,0.8,0.4,1.8,59,63, 3,6.0,false,false),
  p('james-wiseman','James Wiseman',24,'C','IND',"7'0",240, 6.8,5.2,0.8,0.4,1.2,60,63, 1,3.5,false,false),

  // ── LA CLIPPERS ────────────────────────────────────────────────────────────
  p('kawhi-leonard','Kawhi Leonard',33,'SF','LAC',"6'7",225, 22.4,5.8,3.5,1.6,0.7,56,62, 2,43.0,true,true),
  p('james-harden','James Harden',35,'PG','LAC',"6'5",220, 18.4,5.2,8.5,1.1,0.5,49,57, 2,35.0,false,true),
  p('norman-powell','Norman Powell',31,'SG','LAC',"6'4",215, 18.8,3.4,2.2,0.8,0.3,55,59, 3,18.0,false,false),
  p('ivica-zubac','Ivica Zubac',27,'C','LAC',"7'0",240, 12.2,9.8,1.5,0.4,1.2,62,65, 3,15.0,false,false),
  p('terance-mann','Terance Mann',28,'SF','LAC',"6'5",215, 9.8,4.4,2.8,0.9,0.3,52,56, 3,10.0,false,false),
  p('bones-hyland','Bones Hyland',24,'SG','LAC',"6'3",165, 11.4,2.8,3.8,1.0,0.2,47,53, 2,8.0,false,false),
  p('russell-westbrook','Russell Westbrook',36,'PG','LAC',"6'3",200, 7.8,5.2,5.6,1.3,0.3,45,50, 1,3.0,false,false),
  p('amir-coffey','Amir Coffey',28,'SG','LAC',"6'7",210, 7.4,3.0,1.8,0.8,0.3,50,54, 1,3.5,false,false),
  p('kobe-johnson-lac','Kobe Johnson',23,'SG','LAC',"6'5",196, 5.4,2.2,1.8,0.9,0.2,48,52, 2,3.0,false,false),
  p('p-j-tucker','P.J. Tucker',39,'PF','LAC',"6'5",245, 4.2,4.0,1.4,0.8,0.2,50,53, 1,2.5,false,false),

  // ── LOS ANGELES LAKERS ─────────────────────────────────────────────────────
  p('lebron-james','LeBron James',40,'SF','LAL',"6'9",250, 23.7,8.0,8.3,1.3,0.6,55,60, 1,51.0,true,true),
  p('anthony-davis','Anthony Davis',32,'C','LAL',"6'10",253, 24.6,11.8,3.6,1.2,2.4,56,63, 3,43.0,true,true),
  p('austin-reaves','Austin Reaves',27,'SG','LAL',"6'5",206, 20.2,4.5,5.6,1.4,0.3,52,58, 4,13.0,false,false),
  p('dangelo-russell','D\'Angelo Russell',28,'PG','LAL',"6'4",193, 16.8,3.2,6.4,1.0,0.2,47,54, 2,18.0,false,false),
  p('rui-hachimura','Rui Hachimura',27,'SF','LAL',"6'8",230, 13.4,4.8,1.8,0.8,0.5,55,59, 3,17.0,false,false),
  p('max-christie','Max Christie',22,'SG','LAL',"6'6",190, 8.4,3.2,1.8,0.9,0.3,52,56, 3,5.0,false,false),
  p('cam-reddish','Cam Reddish',25,'SF','LAL',"6'8",218, 9.2,3.6,1.8,1.0,0.4,49,53, 1,6.0,false,false),
  p('gabe-vincent','Gabe Vincent',28,'PG','LAL',"6'3",190, 6.8,2.4,3.2,1.0,0.1,44,49, 1,11.0,false,false),
  p('christian-wood','Christian Wood',29,'PF','LAL',"6'9",214, 8.6,5.8,1.2,0.4,0.8,55,59, 1,5.0,false,false),
  p('taurean-prince','Taurean Prince',30,'SF','LAL',"6'7",218, 7.4,3.4,1.6,0.8,0.5,51,55, 1,4.5,false,false),

  // ── MEMPHIS GRIZZLIES ──────────────────────────────────────────────────────
  p('ja-morant','Ja Morant',25,'PG','MEM',"6'2",174, 25.1,5.2,8.1,1.1,0.4,50,59, 3,34.0,true,false),
  p('jaren-jackson-jr','Jaren Jackson Jr.',25,'C','MEM',"6'11",242, 22.0,5.5,2.4,1.2,3.0,53,60, 4,32.0,false,false),
  p('desmond-bane','Desmond Bane',26,'SG','MEM',"6'6",215, 22.0,4.4,4.0,1.0,0.3,51,58, 3,27.0,false,false),
  p('zach-edey','Zach Edey',22,'C','MEM',"7'4",300, 12.4,10.2,1.4,0.4,1.8,60,64, 4,8.0,false,false),
  p('gg-jackson','GG Jackson II',21,'PF','MEM',"6'9",220, 12.4,4.8,1.6,0.7,0.5,52,56, 3,8.0,false,false),
  p('vince-williams-jr','Vince Williams Jr.',23,'SF','MEM',"6'6",205, 9.8,4.2,2.4,1.4,0.4,51,55, 3,7.0,false,false),
  p('santi-aldama','Santi Aldama',24,'PF','MEM',"7'0",220, 10.2,5.8,1.8,0.6,0.6,54,58, 3,10.0,false,false),
  p('marcus-smart','Marcus Smart',30,'PG','MEM',"6'3",220, 10.8,3.8,5.8,1.8,0.4,45,52, 2,18.0,false,false),
  p('luke-kennard','Luke Kennard',28,'SG','MEM',"6'5",206, 7.8,2.4,1.8,0.6,0.1,54,58, 1,10.0,false,false),
  p('jaylen-wells','Jaylen Wells',22,'SF','MEM',"6'5",200, 7.4,3.2,1.8,0.8,0.3,50,54, 4,5.5,false,false),

  // ── MIAMI HEAT ─────────────────────────────────────────────────────────────
  p('bam-adebayo','Bam Adebayo',27,'C','MIA',"6'9",255, 19.4,10.4,3.6,1.2,0.9,55,60, 4,32.0,false,true),
  p('jimmy-butler','Jimmy Butler',35,'SF','MIA',"6'7",232, 20.8,5.2,5.0,1.3,0.4,51,56, 1,48.0,false,true),
  p('tyler-herro','Tyler Herro',25,'SG','MIA',"6'5",195, 24.6,4.2,5.0,0.8,0.2,49,57, 3,32.0,false,false),
  p('terry-rozier','Terry Rozier',31,'SG','MIA',"6'2",190, 17.4,3.8,4.2,1.2,0.3,49,55, 2,26.0,false,true),
  p('jaime-jaquez-jr','Jaime Jaquez Jr.',24,'SF','MIA',"6'6",218, 12.8,5.2,3.2,1.0,0.4,51,55, 3,8.0,false,false),
  p('duncan-robinson','Duncan Robinson',30,'SG','MIA',"6'7",215, 14.2,3.4,2.2,0.6,0.2,55,59, 2,18.0,false,false),
  p('nikola-jovic','Nikola Jovic',22,'PF','MIA',"6'10",215, 9.4,5.0,3.0,0.8,0.5,50,54, 3,6.0,false,false),
  p('kyle-lowry','Kyle Lowry',38,'PG','MIA',"6'0",196, 7.2,3.2,6.0,1.4,0.2,43,49, 1,3.0,false,false),
  p('haywood-highsmith','Haywood Highsmith',28,'SF','MIA',"6'7",220, 8.2,4.2,1.6,0.9,0.4,52,56, 3,9.0,false,false),
  p('thomas-bryant','Thomas Bryant',27,'C','MIA',"6'10",248, 5.8,4.8,0.8,0.3,0.8,62,65, 1,3.5,false,false),

  // ── MILWAUKEE BUCKS ────────────────────────────────────────────────────────
  p('giannis-antetokounmpo','Giannis Antetokounmpo',30,'PF','MIL',"6'11",243, 30.4,11.5,6.5,1.2,1.1,56,63, 3,48.0,true,true),
  p('damian-lillard','Damian Lillard',34,'PG','MIL',"6'2",195, 24.3,4.4,7.1,0.9,0.3,50,58, 4,46.0,true,true),
  p('brook-lopez','Brook Lopez',36,'C','MIL',"7'0",282, 14.2,4.8,2.0,0.8,2.2,56,60, 1,13.0,false,false),
  p('khris-middleton','Khris Middleton',33,'SF','MIL',"6'8",222, 13.8,4.4,4.5,1.0,0.3,50,56, 2,35.5,false,true),
  p('bobby-portis','Bobby Portis',30,'PF','MIL',"6'10",250, 13.8,7.4,1.8,0.8,0.4,52,56, 2,14.0,false,false),
  p('malik-beasley','Malik Beasley',28,'SG','MIL',"6'5",193, 12.8,2.4,2.2,0.8,0.2,50,55, 2,18.0,false,false),
  p('marjon-beauchamp','MarJon Beauchamp',24,'SF','MIL',"6'7",201, 7.8,3.8,1.6,0.9,0.4,50,54, 2,5.0,false,false),
  p('pat-beverley','Patrick Beverley',36,'PG','MIL',"6'1",185, 5.2,3.4,3.2,1.4,0.1,43,47, 1,2.5,false,false),
  p('aj-green','A.J. Green',26,'SG','MIL',"6'6",201, 8.4,2.8,1.4,0.6,0.2,54,58, 2,4.0,false,false),
  p('andre-jackson-jr','Andre Jackson Jr.',22,'SF','MIL',"6'6",214, 5.8,3.2,1.6,1.0,0.4,48,52, 3,4.0,false,false),

  // ── MINNESOTA TIMBERWOLVES ─────────────────────────────────────────────────
  p('anthony-edwards','Anthony Edwards',23,'SG','MIN',"6'4",225, 28.2,5.5,4.8,1.3,0.5,51,58, 4,44.0,true,false),
  p('rudy-gobert','Rudy Gobert',32,'C','MIN',"7'1",258, 14.4,12.8,1.8,0.8,2.4,65,67, 3,41.0,false,true),
  p('julius-randle','Julius Randle',30,'PF','MIN',"6'8",250, 20.4,8.4,4.8,0.8,0.4,49,55, 3,29.0,false,true),
  p('jaden-mcdaniels','Jaden McDaniels',24,'SF','MIN',"6'9",186, 13.4,4.8,2.0,1.2,1.0,52,56, 3,18.0,false,false),
  p('mike-conley','Mike Conley',37,'PG','MIN',"6'1",175, 9.8,2.8,5.8,1.2,0.1,50,55, 1,9.5,false,false),
  p('nickeil-alexander-walker','NAW',26,'SG','MIN',"6'5",205, 11.2,3.2,3.4,1.2,0.3,49,54, 3,10.0,false,false),
  p('naz-reid','Naz Reid',25,'PF','MIN',"6'9",265, 13.8,5.8,1.8,0.8,1.0,54,58, 3,14.0,false,false),
  p('donte-divincenzo','Donte DiVincenzo',28,'SG','MIN',"6'4",203, 12.4,4.2,3.4,1.4,0.3,48,54, 2,13.0,false,false),
  p('monte-morris','Monte Morris',29,'PG','MIN',"6'3",175, 7.8,2.4,4.2,0.9,0.1,51,55, 1,5.0,false,false),
  p('rob-dillingham','Rob Dillingham',21,'PG','MIN',"6'1",160, 8.4,2.2,4.2,1.0,0.1,48,53, 4,7.0,false,false),

  // ── NEW ORLEANS PELICANS ───────────────────────────────────────────────────
  p('zion-williamson','Zion Williamson',24,'PF','NOP',"6'6",284, 22.9,5.8,5.0,1.1,0.8,58,64, 3,37.0,true,false),
  p('brandon-ingram','Brandon Ingram',27,'SF','NOP',"6'8",190, 22.4,5.8,5.4,0.9,0.5,49,56, 2,36.0,false,true),
  p('cj-mccollum','CJ McCollum',33,'SG','NOP',"6'3",200, 17.4,3.8,4.6,0.9,0.3,50,56, 2,31.0,false,true),
  p('trey-murphy-iii','Trey Murphy III',24,'SF','NOP',"6'8",196, 17.8,5.4,2.8,1.0,0.5,56,60, 3,18.0,false,false),
  p('herb-jones','Herb Jones',27,'SF','NOP',"6'8",204, 10.4,5.2,2.8,2.0,0.8,50,55, 3,16.0,false,false),
  p('jonas-valanciunas','Jonas Valanciunas',32,'C','NOP',"7'0",265, 11.2,10.8,2.0,0.4,0.8,58,62, 1,14.0,false,false),
  p('jose-alvarado','Jose Alvarado',26,'PG','NOP',"6'0",175, 10.4,2.8,3.6,2.0,0.2,46,51, 3,12.0,false,false),
  p('yves-missi','Yves Missi',21,'C','NOP',"7'1",235, 8.4,7.2,0.8,0.4,1.6,62,65, 4,6.0,false,false),
  p('jordan-hawkins','Jordan Hawkins',22,'SG','NOP',"6'5",190, 9.8,3.2,1.4,0.8,0.2,52,56, 3,5.5,false,false),
  p('bruce-brown-nop','Bruce Brown',28,'SF','NOP',"6'4",202, 7.8,4.4,2.8,1.4,0.5,51,55, 1,8.0,false,false),

  // ── NEW YORK KNICKS ────────────────────────────────────────────────────────
  p('jalen-brunson','Jalen Brunson',28,'PG','NYK',"6'1",190, 28.7,3.6,6.7,0.9,0.2,50,58, 4,36.0,false,true),
  p('karl-anthony-towns','Karl-Anthony Towns',29,'C','NYK',"7'0",248, 22.4,11.4,3.0,0.8,0.5,53,60, 4,50.0,true,true),
  p('og-anunoby','OG Anunoby',27,'SF','NYK',"6'7",232, 16.8,5.6,2.1,1.8,0.8,53,57, 4,36.0,false,false),
  p('mikal-bridges','Mikal Bridges',28,'SF','NYK',"6'7",209, 18.2,4.4,3.4,1.2,0.8,51,55, 4,26.0,false,false),
  p('josh-hart','Josh Hart',29,'SG','NYK',"6'5",215, 11.2,8.2,5.8,1.4,0.5,51,55, 3,20.0,false,false),
  p('mitchell-robinson','Mitchell Robinson',27,'C','NYK',"7'1",240, 7.4,9.2,0.8,0.4,2.0,64,67, 2,15.5,false,false),
  p('precious-achiuwa','Precious Achiuwa',25,'PF','NYK',"6'8",243, 9.4,6.8,1.4,0.6,0.8,55,58, 2,7.0,false,false),
  p('cameron-payne','Cameron Payne',30,'PG','NYK',"6'2",185, 8.4,2.4,4.2,0.9,0.1,46,51, 1,3.5,false,false),
  p('alec-burks','Alec Burks',33,'SG','NYK',"6'6",214, 7.8,2.8,2.4,0.7,0.2,48,53, 1,3.0,false,false),

  // ── OKLAHOMA CITY THUNDER ──────────────────────────────────────────────────
  p('shai-gilgeous-alexander','Shai Gilgeous-Alexander',26,'PG','OKC',"6'6",195, 31.4,5.5,6.2,2.0,0.8,54,63, 4,34.0,true,false),
  p('chet-holmgren','Chet Holmgren',22,'C','OKC',"7'1",195, 17.4,7.8,2.0,0.8,2.6,54,60, 3,13.0,false,false),
  p('jalen-williams-okc','Jalen Williams',23,'SF','OKC',"6'6",210, 23.4,4.8,5.4,1.4,0.6,53,59, 4,16.0,false,false),
  p('isaiah-hartenstein','Isaiah Hartenstein',26,'C','OKC',"7'0",255, 9.2,8.8,2.4,0.8,1.2,62,65, 4,17.0,false,false),
  p('alex-caruso','Alex Caruso',31,'SG','OKC',"6'5",186, 9.8,4.2,3.8,2.2,0.4,48,53, 4,19.0,false,false),
  p('luguentz-dort','Luguentz Dort',26,'SG','OKC',"6'4",220, 14.8,3.8,2.4,1.4,0.4,48,53, 3,14.0,false,false),
  p('cason-wallace','Cason Wallace',21,'PG','OKC',"6'4",195, 10.8,3.4,3.8,1.6,0.4,48,53, 4,8.0,false,false),
  p('isaiah-joe','Isaiah Joe',25,'SG','OKC',"6'5",165, 10.4,2.8,1.8,0.8,0.3,51,56, 2,5.5,false,false),
  p('jaylin-williams-okc','Jaylin Williams',23,'PF','OKC',"6'10",240, 8.8,7.2,2.2,0.8,0.8,54,58, 3,5.0,false,false),
  p('ousmane-dieng','Ousmane Dieng',22,'SF','OKC',"6'9",195, 7.4,3.8,1.8,0.8,0.3,49,53, 3,4.5,false,false),

  // ── ORLANDO MAGIC ──────────────────────────────────────────────────────────
  p('paolo-banchero','Paolo Banchero',22,'PF','ORL',"6'10",250, 25.2,8.4,5.4,1.0,0.8,50,57, 3,20.0,false,false),
  p('franz-wagner','Franz Wagner',23,'SF','ORL',"6'9",220, 22.4,5.8,4.8,1.1,0.6,52,57, 3,22.0,false,false),
  p('wendell-carter-jr','Wendell Carter Jr.',25,'C','ORL',"6'10",265, 12.4,9.4,2.0,0.6,1.2,57,60, 2,14.0,false,false),
  p('jalen-suggs','Jalen Suggs',23,'PG','ORL',"6'4",197, 13.8,4.2,5.4,1.8,0.6,46,52, 3,8.0,false,false),
  p('cole-anthony','Cole Anthony',24,'PG','ORL',"6'3",185, 12.8,4.4,4.6,1.0,0.2,46,52, 2,16.0,false,false),
  p('jonathan-isaac','Jonathan Isaac',27,'PF','ORL',"6'11",210, 11.2,5.8,1.4,1.4,2.2,51,56, 3,18.0,false,false),
  p('goga-bitadze','Goga Bitadze',26,'C','ORL',"7'0",253, 10.4,7.8,2.4,0.4,1.8,58,62, 2,5.5,false,false),
  p('gary-harris','Gary Harris',30,'SG','ORL',"6'4",195, 8.2,2.8,2.4,1.0,0.2,49,53, 1,7.0,false,false),
  p('moritz-wagner','Moritz Wagner',27,'C','ORL',"7'0",245, 9.4,5.2,1.4,0.4,1.0,57,60, 1,3.0,false,false),
  p('anthony-black','Anthony Black',21,'PG','ORL',"6'7",202, 7.4,3.8,3.8,1.6,0.5,47,52, 3,6.0,false,false),

  // ── PHILADELPHIA 76ERS ─────────────────────────────────────────────────────
  p('joel-embiid','Joel Embiid',31,'C','PHI',"7'0",280, 24.2,11.0,5.6,1.2,1.8,52,60, 4,51.0,true,true),
  p('paul-george','Paul George',34,'SF','PHI',"6'8",220, 16.4,5.2,3.8,1.4,0.4,49,55, 4,51.0,true,true),
  p('tyrese-maxey','Tyrese Maxey',24,'PG','PHI',"6'2",196, 26.4,3.8,6.2,1.0,0.4,52,59, 4,33.0,false,false),
  p('kelly-oubre-jr','Kelly Oubre Jr.',29,'SF','PHI',"6'7",203, 13.4,5.4,1.8,1.4,0.6,50,54, 2,13.0,false,false),
  p('caleb-martin','Caleb Martin',29,'SF','PHI',"6'5",205, 10.8,4.8,2.4,1.2,0.5,53,57, 2,6.5,false,false),
  p('kj-martin','KJ Martin',24,'PF','PHI',"6'7",215, 9.4,5.0,1.4,0.8,0.7,55,58, 2,8.0,false,false),
  p('eric-gordon-phi','Eric Gordon',36,'SG','PHI',"6'4",215, 9.8,2.4,2.4,0.8,0.2,49,54, 1,4.0,false,false),
  p('andre-drummond','Andre Drummond',31,'C','PHI',"6'10",280, 7.8,9.4,1.0,0.5,1.4,57,60, 1,3.5,false,false),
  p('reggie-jackson-phi','Reggie Jackson',35,'PG','PHI',"6'3",208, 7.4,2.4,4.0,0.8,0.1,46,51, 1,3.0,false,false),
  p('ricky-council-iv','Ricky Council IV',23,'SF','PHI',"6'6",208, 8.2,3.4,1.8,1.0,0.3,49,53, 3,4.5,false,false),

  // ── PHOENIX SUNS ───────────────────────────────────────────────────────────
  p('kevin-durant','Kevin Durant',36,'SF','PHX',"6'10",240, 27.1,6.8,4.4,0.8,1.2,55,62, 3,47.0,true,true),
  p('devin-booker','Devin Booker',28,'SG','PHX',"6'5",206, 26.2,4.8,7.2,1.0,0.3,51,59, 4,35.0,true,true),
  p('bradley-beal','Bradley Beal',32,'SG','PHX',"6'5",207, 17.8,4.4,5.2,0.9,0.3,50,55, 4,50.0,false,true),
  p('jusuf-nurkic','Jusuf Nurkic',30,'C','PHX',"7'0",285, 12.8,11.4,3.4,0.6,1.0,56,60, 1,18.0,false,false),
  p('grayson-allen','Grayson Allen',29,'SG','PHX',"6'4",198, 12.4,2.8,2.2,0.9,0.1,55,59, 2,18.0,false,false),
  p('royce-oneale','Royce O\'Neale',31,'SF','PHX',"6'4",226, 8.8,4.4,3.2,1.0,0.4,50,54, 1,7.0,false,false),
  p('bol-bol','Bol Bol',26,'C','PHX',"7'2",218, 9.4,5.2,1.2,0.4,1.6,58,62, 1,4.0,false,false),
  p('drew-eubanks','Drew Eubanks',28,'C','PHX',"6'10",245, 6.4,5.8,1.0,0.4,0.8,62,65, 1,3.5,false,false),
  p('josh-okogie','Josh Okogie',27,'SF','PHX',"6'4",213, 7.2,3.6,1.8,1.4,0.5,47,51, 1,4.0,false,false),
  p('tyus-jones','Tyus Jones',29,'PG','PHX',"6'0",187, 11.4,2.6,8.8,1.2,0.1,51,55, 1,10.0,false,false),

  // ── PORTLAND TRAIL BLAZERS ─────────────────────────────────────────────────
  p('anfernee-simons','Anfernee Simons',26,'SG','POR',"6'3",181, 24.8,3.8,5.4,1.0,0.3,49,56, 3,26.0,false,false),
  p('jerami-grant','Jerami Grant',30,'PF','POR',"6'8",210, 18.2,4.4,2.8,1.0,1.0,50,55, 3,21.0,false,false),
  p('scoot-henderson','Scoot Henderson',21,'PG','POR',"6'2",197, 15.8,4.6,8.4,1.0,0.4,45,52, 3,11.0,false,false),
  p('deandre-ayton','Deandre Ayton',26,'C','POR',"7'0",250, 16.4,11.2,2.0,0.6,1.2,60,64, 2,33.0,false,false),
  p('deni-avdija','Deni Avdija',24,'SF','POR',"6'9",210, 15.2,7.8,4.8,1.2,0.6,53,57, 3,16.0,false,false),
  p('donovan-clingan','Donovan Clingan',21,'C','POR',"7'2",280, 9.8,8.4,1.8,0.4,2.4,63,66, 4,7.0,false,false),
  p('matisse-thybulle','Matisse Thybulle',27,'SF','POR',"6'5",200, 7.4,3.4,1.8,2.2,0.9,48,52, 1,5.5,false,false),
  p('toumani-camara','Toumani Camara',24,'SF','POR',"6'8",220, 9.4,5.8,2.4,1.2,0.6,51,55, 3,6.0,false,false),
  p('robert-williams-iii','Robert Williams III',27,'C','POR',"6'9",250, 7.4,7.8,0.8,0.6,2.2,60,64, 1,13.0,false,false),
  p('shaedon-sharpe','Shaedon Sharpe',22,'SG','POR',"6'6",207, 16.4,3.8,2.4,0.9,0.5,49,54, 3,10.0,false,false),

  // ── SACRAMENTO KINGS ───────────────────────────────────────────────────────
  p('deaaron-fox','De\'Aaron Fox',27,'PG','SAC',"6'3",185, 26.6,4.2,6.8,1.4,0.3,52,58, 4,33.0,true,false),
  p('domantas-sabonis','Domantas Sabonis',28,'C','SAC',"6'11",254, 20.4,13.4,8.2,0.8,0.4,57,61, 3,31.0,false,true),
  p('demar-derozan','DeMar DeRozan',35,'SF','SAC',"6'6",221, 20.8,4.0,3.6,0.8,0.2,49,55, 2,22.0,false,false),
  p('keegan-murray','Keegan Murray',24,'SF','SAC',"6'8",225, 14.8,4.4,2.2,0.9,0.4,55,59, 3,11.0,false,false),
  p('malik-monk','Malik Monk',27,'SG','SAC',"6'2",180, 14.2,3.2,4.8,1.0,0.2,49,55, 3,19.0,false,false),
  p('harrison-barnes','Harrison Barnes',33,'SF','SAC',"6'8",226, 12.4,5.2,1.8,0.8,0.5,52,55, 1,18.0,false,false),
  p('kevin-huerter','Kevin Huerter',26,'SG','SAC',"6'7",195, 11.4,3.8,3.2,0.8,0.2,55,59, 2,18.0,false,false),
  p('trey-lyles','Trey Lyles',29,'PF','SAC',"6'9",234, 8.4,5.4,1.4,0.6,0.5,52,55, 1,4.0,false,false),
  p('chris-duarte','Chris Duarte',28,'SG','SAC',"6'6",189, 8.8,3.2,2.0,1.0,0.3,49,53, 1,3.5,false,false),
  p('colby-jones','Colby Jones',23,'SF','SAC',"6'6",200, 7.8,4.2,2.8,1.2,0.4,49,53, 3,4.5,false,false),

  // ── SAN ANTONIO SPURS ─────────────────────────────────────────────────────
  p('victor-wembanyama','Victor Wembanyama',21,'C','SAS',"7'4",210, 24.6,10.6,3.9,1.4,3.6,50,58, 4,13.0,false,false),
  p('devin-vassell','Devin Vassell',25,'SG','SAS',"6'6",195, 18.8,4.2,3.8,1.2,0.4,51,56, 3,16.0,false,false),
  p('stephon-castle','Stephon Castle',21,'PG','SAS',"6'6",220, 12.4,4.4,4.8,1.8,0.6,46,52, 4,9.0,false,false),
  p('jeremy-sochan','Jeremy Sochan',22,'PF','SAS',"6'9",230, 13.6,5.4,4.6,1.0,0.6,50,54, 3,8.0,false,false),
  p('keldon-johnson','Keldon Johnson',25,'SF','SAS',"6'5",222, 14.2,5.4,2.8,1.0,0.4,50,54, 2,16.5,false,false),
  p('chris-paul','Chris Paul',40,'PG','SAS',"6'0",175, 8.2,3.2,8.4,1.4,0.2,46,51, 1,3.0,false,false),
  p('zach-collins','Zach Collins',28,'C','SAS',"7'0",260, 12.8,7.4,2.4,0.6,1.2,55,59, 3,14.0,false,false),
  p('julian-champagnie','Julian Champagnie',24,'SF','SAS',"6'8",210, 9.4,4.2,1.4,0.8,0.3,52,56, 2,4.0,false,false),
  p('tre-jones','Tre Jones',25,'PG','SAS',"6'2",185, 9.4,3.4,7.2,1.2,0.1,49,53, 2,5.0,false,false),
  p('blake-wesley','Blake Wesley',23,'SG','SAS',"6'5",193, 7.8,2.8,2.8,0.9,0.3,45,50, 3,4.5,false,false),

  // ── TORONTO RAPTORS ────────────────────────────────────────────────────────
  p('scottie-barnes','Scottie Barnes',24,'PF','TOR',"6'8",225, 19.8,8.4,6.2,1.4,0.8,51,56, 4,30.0,false,false),
  p('immanuel-quickley','Immanuel Quickley',25,'PG','TOR',"6'3",188, 17.8,4.2,6.4,1.1,0.2,47,54, 4,24.0,false,false),
  p('rj-barrett','RJ Barrett',24,'SF','TOR',"6'7",214, 18.2,5.4,3.6,0.9,0.4,49,54, 4,24.0,false,false),
  p('jakob-poeltl','Jakob Poeltl',29,'C','TOR',"7'1",243, 14.0,10.2,2.2,0.6,1.8,63,66, 2,18.0,false,false),
  p('gradey-dick','Gradey Dick',22,'SG','TOR',"6'8",198, 11.4,3.2,2.4,0.8,0.2,52,56, 3,8.0,false,false),
  p('ochai-agbaji','Ochai Agbaji',25,'SG','TOR',"6'5",215, 10.8,3.4,2.2,1.0,0.4,50,54, 2,5.5,false,false),
  p('jakobe-walter','Ja\'Kobe Walter',21,'SG','TOR',"6'5",192, 8.4,3.2,2.0,0.9,0.2,47,51, 4,6.5,false,false),
  p('kelly-olynyk','Kelly Olynyk',33,'PF','TOR',"7'0",240, 9.8,5.4,3.4,0.6,0.5,54,58, 1,7.0,false,false),
  p('bruce-brown-tor','Bruce Brown Jr.',29,'SF','TOR',"6'4",202, 8.4,4.0,3.2,1.2,0.4,50,54, 1,7.0,false,false),
  p('chris-boucher','Chris Boucher',32,'PF','TOR',"6'9",200, 9.8,5.4,1.0,0.6,1.4,53,57, 1,4.0,false,false),

  // ── UTAH JAZZ ──────────────────────────────────────────────────────────────
  p('lauri-markkanen','Lauri Markkanen',27,'PF','UTA',"7'0",240, 24.2,8.4,2.8,0.8,0.6,54,60, 3,34.0,false,true),
  p('walker-kessler','Walker Kessler',23,'C','UTA',"7'1",265, 12.4,11.8,1.2,0.4,2.8,65,68, 3,18.0,false,false),
  p('collin-sexton','Collin Sexton',26,'SG','UTA',"6'1",184, 18.8,3.0,4.2,0.9,0.2,49,55, 2,22.0,false,false),
  p('john-collins','John Collins',27,'PF','UTA',"6'9",226, 16.4,7.4,1.8,0.8,1.0,54,58, 3,25.0,false,false),
  p('keyonte-george','Keyonte George',22,'PG','UTA',"6'4",185, 15.4,4.2,5.8,1.0,0.2,45,52, 3,8.0,false,false),
  p('jordan-clarkson','Jordan Clarkson',32,'SG','UTA',"6'5",194, 15.8,3.4,3.4,0.7,0.2,48,54, 2,14.0,false,false),
  p('taylor-hendricks','Taylor Hendricks',21,'PF','UTA',"6'9",205, 10.4,5.8,1.4,0.8,1.0,49,53, 3,8.0,false,false),
  p('isaiah-collier','Isaiah Collier',21,'PG','UTA',"6'4",200, 9.8,3.8,6.4,1.4,0.3,46,51, 4,8.0,false,false),
  p('brice-sensabaugh','Brice Sensabaugh',21,'SG','UTA',"6'5",223, 10.8,3.4,1.8,0.7,0.3,48,53, 3,5.5,false,false),
  p('svi-mykhailiuk','Svi Mykhailiuk',28,'SF','UTA',"6'7",205, 8.4,3.0,1.8,0.6,0.2,50,54, 1,3.5,false,false),

  // ── WASHINGTON WIZARDS ─────────────────────────────────────────────────────
  p('kyle-kuzma','Kyle Kuzma',30,'PF','WAS',"6'9",221, 18.4,7.2,3.6,0.8,0.5,49,53, 1,13.0,false,false),
  p('bilal-coulibaly','Bilal Coulibaly',21,'SF','WAS',"6'7",190, 13.8,5.2,3.4,1.8,0.8,49,53, 3,10.0,false,false),
  p('jordan-poole','Jordan Poole',25,'SG','WAS',"6'4",194, 17.8,2.8,5.4,0.8,0.3,46,53, 3,29.5,false,false),
  p('alexandre-sarr','Alexandre Sarr',20,'C','WAS',"7'1",225, 12.8,7.8,2.0,0.6,2.4,52,57, 4,11.0,false,false),
  p('carlton-carrington','Carlton Carrington',21,'PG','WAS',"6'4",185, 10.4,3.4,5.2,1.2,0.2,44,49, 4,7.0,false,false),
  p('landry-shamet','Landry Shamet',28,'SG','WAS',"6'4",190, 10.8,2.4,2.4,0.6,0.1,52,56, 1,5.0,false,false),
  p('corey-kispert','Corey Kispert',26,'SF','WAS',"6'7",220, 10.4,3.4,1.8,0.6,0.2,53,57, 2,16.0,false,false),
  p('marvin-bagley-iii','Marvin Bagley III',26,'PF','WAS',"6'11",235, 10.4,6.8,0.8,0.5,0.5,54,57, 1,6.0,false,false),
  p('patrick-baldwin-jr','Patrick Baldwin Jr.',22,'SF','WAS',"6'10",202, 7.4,4.2,1.8,0.6,0.4,48,52, 2,4.5,false,false),
  p('tristan-vukcevic','Tristan Vukcevic',22,'C','WAS',"7'0",220, 8.4,5.8,1.2,0.4,1.0,54,57, 3,4.0,false,false),
]

export const NBA_PLAYERS_BY_TEAM = NBA_PLAYERS.reduce<Record<string, NBAPlayer[]>>((acc, p) => {
  if (!acc[p.team]) acc[p.team] = []
  acc[p.team].push(p)
  return acc
}, {})

export const NBA_PLAYERS_BY_ID = NBA_PLAYERS.reduce<Record<string, NBAPlayer>>((acc, p) => {
  acc[p.id] = p
  return acc
}, {})

export const FREE_AGENTS: NBAPlayer[] = [
  p('kd-expiring','Kevin Porter Jr.',24,'SG','FA',"6'4",213, 14.2,4.0,4.8,1.4,0.4,47,53, 1,6.0),
  p('marcus-morris-fa','Marcus Morris Sr.',35,'PF','FA',"6'8",218, 10.8,5.2,1.4,0.6,0.4,48,52, 1,4.0),
  p('garrett-temple-fa','Garrett Temple',38,'SG','FA',"6'6",200, 5.2,2.8,2.2,1.0,0.2,45,49, 1,2.5),
  p('patty-mills-fa','Patty Mills',36,'PG','FA',"6'0",185, 7.8,1.8,2.8,0.8,0.1,49,53, 1,3.5),
  p('ricky-rubio-fa','Ricky Rubio',34,'PG','FA',"6'4",181, 7.2,3.2,5.8,1.4,0.2,44,49, 1,3.0),
  p('thaddeus-young-fa','Thaddeus Young',37,'PF','FA',"6'7",221, 8.4,5.2,2.8,1.2,0.4,50,54, 1,3.0),
  p('paul-millsap-fa','Paul Millsap',40,'PF','FA',"6'7",245, 5.4,4.8,1.4,0.8,0.6,48,52, 1,2.5),
  p('mike-muscala-fa','Mike Muscala',34,'C','FA',"7'0",240, 7.4,4.8,1.4,0.4,0.8,52,56, 1,3.0),
  p('goran-dragic-fa','Goran Dragic',38,'PG','FA',"6'3",190, 9.4,2.8,4.8,0.8,0.1,46,51, 1,3.5),
  p('iman-shumpert-fa','Iman Shumpert',34,'SG','FA',"6'5",220, 6.4,3.2,1.4,1.2,0.4,44,48, 1,2.5),
  p('rajon-rondo-fa','Rajon Rondo',39,'PG','FA',"6'1",186, 5.8,3.8,6.8,1.4,0.2,42,47, 1,2.5),
  p('john-wall-fa','John Wall',34,'PG','FA',"6'4",195, 12.4,4.2,7.8,1.2,0.4,44,50, 2,8.0),
  p('greg-monroe-fa','Greg Monroe',35,'C','FA',"6'10",265, 8.4,7.8,2.0,0.6,0.6,52,56, 1,3.0),
  p('delon-wright-fa','Delon Wright',32,'PG','FA',"6'5",183, 9.8,4.2,4.8,2.0,0.4,47,52, 1,4.0),
  p('jevon-carter-fa','Jevon Carter',30,'SG','FA',"6'2",200, 8.4,2.8,2.4,2.0,0.2,45,50, 1,3.0),
  p('torrey-craig-fa','Torrey Craig',34,'SF','FA',"6'7",225, 7.8,4.4,1.6,1.4,0.6,49,53, 1,3.0),
  p('nerlens-noel-fa','Nerlens Noel',31,'C','FA',"7'0",228, 5.4,5.8,0.8,0.6,2.0,57,60, 1,2.5),
  p('brandon-boston-jr-fa','Brandon Boston Jr.',24,'SG','FA',"6'6",186, 11.4,3.4,2.2,0.8,0.3,48,52, 2,5.0),
  p('kessler-edwards-fa','Kessler Edwards',24,'SF','FA',"6'7",196, 9.8,4.2,1.8,0.9,0.4,50,54, 1,3.5),
  p('otto-porter-jr-fa','Otto Porter Jr.',31,'SF','FA',"6'8",198, 10.4,5.4,2.4,1.0,0.6,54,58, 1,4.5),
  p('dwayne-bacon-fa','Dwayne Bacon',29,'SG','FA',"6'6",215, 8.8,3.6,1.8,0.9,0.3,47,52, 1,3.0),
  p('tj-warren-fa','T.J. Warren',31,'SF','FA',"6'7",220, 13.4,3.8,1.4,0.8,0.4,52,56, 1,5.0),
  p('derrick-jones-jr-fa','Derrick Jones Jr.',28,'SF','FA',"6'6",210, 9.4,4.8,1.6,1.2,0.8,54,57, 1,4.0),
  p('lance-stephenson-fa','Lance Stephenson',33,'SF','FA',"6'6",230, 8.8,4.4,3.8,1.2,0.4,48,52, 1,2.5),
  p('carmelo-anthony-fa','Carmelo Anthony',41,'SF','FA',"6'7",238, 9.4,3.8,1.2,0.6,0.2,46,49, 1,3.0),
  p('markieff-morris-fa','Markieff Morris',35,'PF','FA',"6'8",235, 7.8,4.8,1.4,0.5,0.4,49,52, 1,2.5),
  p('cedi-osman-fa','Cedi Osman',29,'SF','FA',"6'7",215, 10.2,3.8,2.8,0.8,0.3,49,53, 1,3.5),
  p('tim-hardaway-jr-fa','Tim Hardaway Jr.',32,'SG','FA',"6'6",205, 12.8,2.8,2.0,0.6,0.2,47,52, 1,13.0),
  p('jae-crowder-fa','Jae Crowder',34,'SF','FA',"6'6",235, 7.8,4.8,1.8,1.0,0.4,46,50, 1,3.0),
  p('robin-lopez-fa','Robin Lopez',36,'C','FA',"7'0",255, 6.8,5.8,1.2,0.4,1.0,54,57, 1,2.5),
  p('alex-len-fa','Alex Len',31,'C','FA',"7'1",255, 7.4,6.4,1.0,0.4,1.0,57,60, 1,3.0),
  p('kosta-koufos-fa','Kosta Koufos',35,'C','FA',"7'0",265, 5.8,6.2,1.0,0.4,0.8,58,61, 1,2.5),
  p('michael-beasley-fa','Michael Beasley',36,'PF','FA',"6'8",228, 10.4,4.8,1.4,0.6,0.4,48,52, 1,3.0),
  p('quincy-pondexter-fa','Quincy ACY',33,'PF','FA',"6'7",225, 8.4,5.4,1.8,0.8,0.6,49,53, 1,2.5),
  p('monte-morris-fa','Monte Morris Jr.',30,'PG','FA',"6'3",175, 9.4,2.6,4.8,1.0,0.1,51,56, 1,5.0),
  p('paul-reed-fa','Paul Reed',25,'C','FA',"6'9",220, 9.2,7.8,1.6,0.8,1.4,57,60, 1,4.5),
  p('isaiah-roby-fa','Isaiah Roby',27,'PF','FA',"6'8",220, 9.8,5.2,2.2,0.8,0.8,52,56, 1,4.0),
  p('mfiondu-kabengele-fa','Mfiondu Kabengele',28,'PF','FA',"6'10",260, 8.4,5.8,0.8,0.4,0.8,53,56, 1,3.0),
  p('desmond-bane-fa','Shaquille Harrison',31,'SG','FA',"6'5",205, 8.4,3.2,3.4,1.8,0.3,46,51, 1,3.0),
  p('abdel-nader-fa','Abdel Nader',31,'SF','FA',"6'6",225, 7.4,3.4,1.8,0.7,0.3,48,52, 1,2.5),
  p('armoni-brooks-fa','Armoni Brooks',27,'SG','FA',"6'4",190, 10.4,2.8,1.8,0.8,0.2,50,54, 2,5.0),
  p('bojan-bogdanovic-fa','Bojan Bogdanovic',36,'SF','FA',"6'7",227, 14.8,3.4,2.0,0.7,0.2,51,55, 1,12.0),
  p('reggie-bullock-fa','Reggie Bullock',33,'SG','FA',"6'7",205, 8.4,3.0,1.8,0.7,0.2,49,53, 1,3.5),
  p('marquese-chriss-fa','Marquese Chriss',27,'C','FA',"6'9",235, 8.8,6.4,1.2,0.8,1.0,53,57, 1,3.0),
  p('bol-bol-fa','Udoka Azubuike',26,'C','FA',"6'11",270, 6.4,6.8,0.8,0.4,0.8,60,63, 1,3.0),
  p('miye-oni-fa','Miye Oni',27,'SG','FA',"6'6",210, 7.8,3.4,2.4,1.2,0.3,48,52, 1,3.0),
  p('tremont-waters-fa','Tremont Waters',27,'PG','FA',"5'11",177, 8.4,2.8,5.4,1.6,0.1,45,50, 1,2.5),
  p('jaylen-nowell-fa','Jaylen Nowell',25,'SG','FA',"6'4",199, 10.4,3.2,2.8,0.8,0.2,47,52, 1,3.5),
  p('nate-hinton-fa','Nate Hinton',25,'SG','FA',"6'3",195, 7.4,3.4,2.8,1.4,0.3,47,51, 1,3.0),
  p('hamidou-diallo-fa','Hamidou Diallo',27,'SG','FA',"6'5",198, 10.4,4.4,1.8,1.2,0.4,49,53, 1,4.5),
]

export const FREE_AGENTS_BY_ID = FREE_AGENTS.reduce<Record<string, NBAPlayer>>((acc, p) => {
  acc[p.id] = p
  return acc
}, {})

export const CAP_INFO = {
  salaryCap: 140.588,
  luxuryTax: 170.814,
  minimumSalary: 1.119,
  midLevelException: 12.4,
  biannualException: 4.5,
  rosterMinimum: 14,
  rosterMaximum: 15,
}
