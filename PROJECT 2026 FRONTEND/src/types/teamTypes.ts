export interface Team{
    id: string;
    name: string;
    tag: string;
    rating: number;
    ancientWinRate: number;
    anubisWinRate: number;
    cacheWinRate: number;
    dust2WinRate: number;
    infernoWinRate: number;
    mirageWinRate: number;
    nukeWinRate: number;

}

export interface SimulationResult{
    map: string;
    overtimes: number;
    teamA: {
        name: string;
        tag: string;
        winRate: number;
        probability: string;
        odds: number
    },
    teamB: {
        name: string;
        tag: string;
        winRate: number;
        probability: string;
        odds: number
    },
    result: {
        score: string;
        winnerName: string;
    }
}