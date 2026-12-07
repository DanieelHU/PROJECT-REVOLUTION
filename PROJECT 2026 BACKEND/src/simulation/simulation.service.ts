import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSimulationDto } from './dto/create-simulation.dto.js';
import { UpdateSimulationDto } from './dto/update-simulation.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class SimulationService {
  constructor(private readonly prisma: PrismaService) { }


  private getMapWinRate(team: any, mapName: string): number {
    const map = mapName.toLowerCase().trim()
    switch (map) {
      case "ancient": return team.ancientWinRate;
      case "anubis": return team.anubisWinRate;
      case 'cache': return team.cacheWinRate;
      case 'dust2': return team.dust2WinRate;
      case 'inferno': return team.infernoWinRate;
      case 'mirage': return team.mirageWinRate;
      case 'nuke': return team.nukeWinRate;
      default: return 0.5;
    }
  }

   async SimulateMatch(teamAId: string, teamBId: string, mapName: string) {
    const teamA = await this.prisma.team.findUnique({ where: { id: teamAId } });
    const teamB = await this.prisma.team.findUnique({ where: { id: teamBId } });

    if (!teamA || !teamB) {
      throw new NotFoundException('Az egyik csapat nem található az adatbázisban.');
    }

    // 1. Védelem a 0.0 winrate ellen (hogy ne legyen fix 13-0, minimum 15% esély mindig legyen)
    const rawWinRateA = this.getMapWinRate(teamA, mapName);
    const rawWinRateB = this.getMapWinRate(teamB, mapName);
    
    const effectiveWinRateA = Math.max(rawWinRateA, 0.15);
    const effectiveWinRateB = Math.max(rawWinRateB, 0.15);

    // 2. Erőviszonyok és esélyek számítása (a ratinget kicsit erősebben súlyozzuk)
    const scoreA = Math.pow(teamA.rating, 2) * effectiveWinRateA;
    const scoreB = Math.pow(teamB.rating, 2) * effectiveWinRateB;
    const totalScore = scoreA + scoreB;

    const chanceA = totalScore > 0 ? scoreA / totalScore : 0.5;
    const probabilityA = chanceA * 100;
    const probabilityB = (1 - chanceA) * 100;

    // 3. Dinamikus odds generálás (minimális 1.05-ös szorzóval, hogy ne legyen 1.00-ás odds)
    const oddsA = Math.max(Number((100 / probabilityA).toFixed(2)), 1.05);
    const oddsB = Math.max(Number((100 / probabilityB).toFixed(2)), 1.05);

    // 4. CS2 MR12 + Major MR3 Overtime szimuláció
    let roundsA = 0;
    let roundsB = 0;
    let targetRounds = 13; // Rendes játékidőben 13 kör kell
    let overtimes = 0;

    while (roundsA < targetRounds && roundsB < targetRounds) {
      if (Math.random() < chanceA) {
        roundsA++;
      } else {
        roundsB++;
      }

      // Ha döntetlen a cél előtt 1 körrel (pl. 12-12, 15-15, 18-18...), jön az MR3 Overtime
      if (roundsA === targetRounds - 1 && roundsB === targetRounds - 1) {
        overtimes++;
        targetRounds += 3; // MR3-ban +3 kör kell a győzelemhez (16, 19, 22...)
      }
    }

    const winner = roundsA > roundsB ? teamA : teamB;

    return {
      map: mapName,
      overtimes, // Megmutatja, hány hosszabbítás volt (0 = rendes játékidő)
      teamA: {
        id: teamA.id,
        name: teamA.name,
        tag: teamA.tag,
        winRate: rawWinRateA,
        probability: `${probabilityA.toFixed(1)}%`,
        odds: oddsA,
      },
      teamB: {
        id: teamB.id,
        name: teamB.name,
        tag: teamB.tag,
        winRate: rawWinRateB,
        probability: `${probabilityB.toFixed(1)}%`,
        odds: oddsB,
      },
      result: {
        score: `${roundsA} - ${roundsB}`,
        winnerName: winner.name,
        winnerId: winner.id,
      },
    };
  }
}