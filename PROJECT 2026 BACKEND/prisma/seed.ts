import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const connectionString = "postgresql://postgres:postgres@localhost:5432/project_revolution?schema=public";
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });


const teamsData = [
  { name: 'Team Spirit', tag: 'SPIRIT', rating: 1.13, ancientWinRate: 0.600, anubisWinRate: 0.800, cacheWinRate: 0.5, dust2WinRate: 1.0, infernoWinRate: 0.500, mirageWinRate: 0.857, nukeWinRate: 0.714 },
  { name: 'Team Vitality', tag: 'VIT', rating: 1.12, ancientWinRate: 0.5, anubisWinRate: 0.500, cacheWinRate: 0.5, dust2WinRate: 0.667, infernoWinRate: 0.692, mirageWinRate: 0.727, nukeWinRate: 0.700 },
  { name: 'G2 Esports', tag: 'G2', rating: 1.07, ancientWinRate: 0.200, anubisWinRate: 0.429, cacheWinRate: 0.5, dust2WinRate: 0.333, infernoWinRate: 0.692, mirageWinRate: 0.818, nukeWinRate: 0.400 },
  { name: 'FURIA Esports', tag: 'FURIA', rating: 1.06, ancientWinRate: 0.400, anubisWinRate: 0.333, cacheWinRate: 0.5, dust2WinRate: 0.727, infernoWinRate: 0.583, mirageWinRate: 0.545, nukeWinRate: 0.714 },
  { name: 'FaZe Clan', tag: 'FAZE', rating: 1.06, ancientWinRate: 0.400, anubisWinRate: 0.333, cacheWinRate: 0.5, dust2WinRate: 0.727, infernoWinRate: 0.583, mirageWinRate: 0.545, nukeWinRate: 0.714 },
  { name: 'Team Liquid', tag: 'TL', rating: 1.05, ancientWinRate: 0.333, anubisWinRate: 0.500, cacheWinRate: 0.5, dust2WinRate: 0.0, infernoWinRate: 0.667, mirageWinRate: 0.429, nukeWinRate: 0.714 },
  { name: 'The MongolZ', tag: 'MONGOLZ', rating: 1.05, ancientWinRate: 0.636, anubisWinRate: 0.875, cacheWinRate: 0.5, dust2WinRate: 0.571, infernoWinRate: 0.500, mirageWinRate: 0.571, nukeWinRate: 0.333 },
  { name: 'Natus Vincere', tag: 'NAVI', rating: 1.05, ancientWinRate: 0.700, anubisWinRate: 0.200, cacheWinRate: 0.5, dust2WinRate: 0.500, infernoWinRate: 0.500, mirageWinRate: 0.647, nukeWinRate: 0.545 },
  { name: 'Aurora Gaming', tag: 'AURORA', rating: 1.04, ancientWinRate: 0.5, anubisWinRate: 0.800, cacheWinRate: 0.5, dust2WinRate: 0.500, infernoWinRate: 0.500, mirageWinRate: 0.0, nukeWinRate: 0.667 },
  { name: 'Team Falcons', tag: 'FALCONS', rating: 1.04, ancientWinRate: 0.333, anubisWinRate: 1.000, cacheWinRate: 0.5, dust2WinRate: 0.625, infernoWinRate: 0.429, mirageWinRate: 0.714, nukeWinRate: 0.286 },
  { name: 'HEROIC', tag: 'HEROIC', rating: 1.04, ancientWinRate: 0.556, anubisWinRate: 0.333, cacheWinRate: 0.5, dust2WinRate: 0.286, infernoWinRate: 0.500, mirageWinRate: 0.750, nukeWinRate: 0.167 },
  { name: 'M80', tag: 'M80', rating: 1.03, ancientWinRate: 0.600, anubisWinRate: 0.5, cacheWinRate: 0.5, dust2WinRate: 0.286, infernoWinRate: 0.400, mirageWinRate: 0.750, nukeWinRate: 0.5 },
  { name: 'BetBoom Team', tag: 'BB', rating: 1.03, ancientWinRate: 1.000, anubisWinRate: 0.400, cacheWinRate: 0.5, dust2WinRate: 0.714, infernoWinRate: 0.5, mirageWinRate: 0.333, nukeWinRate: 0.714 },
  { name: 'Passion UA', tag: 'PUA', rating: 1.03, ancientWinRate: 0.0, anubisWinRate: 1.000, cacheWinRate: 0.5, dust2WinRate: 0.500, infernoWinRate: 0.600, mirageWinRate: 0.556, nukeWinRate: 0.0 },
  { name: 'Legacy', tag: 'LEGACY', rating: 1.03, ancientWinRate: 0.375, anubisWinRate: 0.0, cacheWinRate: 0.5, dust2WinRate: 0.417, infernoWinRate: 0.833, mirageWinRate: 0.750, nukeWinRate: 0.625 },
  { name: 'MOUZ', tag: 'MOUZ', rating: 1.02, ancientWinRate: 0.333, anubisWinRate: 0.5, cacheWinRate: 0.5, dust2WinRate: 1.000, infernoWinRate: 0.444, mirageWinRate: 0.250, nukeWinRate: 0.769 },
  { name: 'TYLOO', tag: 'TYLOO', rating: 1.02, ancientWinRate: 0.800, anubisWinRate: 0.400, cacheWinRate: 0.5, dust2WinRate: 0.5, infernoWinRate: 0.500, mirageWinRate: 0.571, nukeWinRate: 0.250 },
  { name: 'Virtus.pro', tag: 'VP', rating: 1.02, ancientWinRate: 0.750, anubisWinRate: 0.333, cacheWinRate: 0.5, dust2WinRate: 0.333, infernoWinRate: 0.500, mirageWinRate: 0.500, nukeWinRate: 0.5 },
  { name: 'B8', tag: 'B8', rating: 1.02, ancientWinRate: 0.692, anubisWinRate: 0.0, cacheWinRate: 0.5, dust2WinRate: 0.800, infernoWinRate: 0.667, mirageWinRate: 0.333, nukeWinRate: 1.000 },
  { name: 'BIG', tag: 'BIG', rating: 1.01, ancientWinRate: 0.667, anubisWinRate: 0.0, cacheWinRate: 0.5, dust2WinRate: 0.600, infernoWinRate: 0.667, mirageWinRate: 0.250, nukeWinRate: 0.400 },
  { name: 'PARIVISION', tag: 'PARI', rating: 1.01, ancientWinRate: 0.400, anubisWinRate: 0.5, cacheWinRate: 0.5, dust2WinRate: 0.833, infernoWinRate: 0.0, mirageWinRate: 0.500, nukeWinRate: 0.5 },
  { name: 'paiN Gaming', tag: 'PAIN', rating: 1.01, ancientWinRate: 0.0, anubisWinRate: 0.667, cacheWinRate: 0.5, dust2WinRate: 0.400, infernoWinRate: 0.571, mirageWinRate: 0.333, nukeWinRate: 0.643 },
  { name: 'FlyQuest', tag: 'FLY', rating: 1.01, ancientWinRate: 0.500, anubisWinRate: 0.571, cacheWinRate: 0.5, dust2WinRate: 0.0, infernoWinRate: 0.545, mirageWinRate: 0.200, nukeWinRate: 0.250 },
  { name: 'Imperial', tag: 'IMP', rating: 1.01, ancientWinRate: 0.0, anubisWinRate: 0.500, cacheWinRate: 0.5, dust2WinRate: 0.556, infernoWinRate: 0.286, mirageWinRate: 0.333, nukeWinRate: 0.833 },
  { name: '3DMAX', tag: '3DMAX', rating: 1.00, ancientWinRate: 0.500, anubisWinRate: 1.000, cacheWinRate: 0.5, dust2WinRate: 0.333, infernoWinRate: 0.375, mirageWinRate: 0.5, nukeWinRate: 0.286 },
  { name: 'MIBR', tag: 'MIBR', rating: 0.99, ancientWinRate: 0.286, anubisWinRate: 0.333, cacheWinRate: 0.5, dust2WinRate: 0.5, infernoWinRate: 0.625, mirageWinRate: 0.222, nukeWinRate: 0.556 },
  { name: 'GamerLegion', tag: 'GL', rating: 0.98, ancientWinRate: 0.500, anubisWinRate: 0.500, cacheWinRate: 0.5, dust2WinRate: 0.0, infernoWinRate: 0.571, mirageWinRate: 0.167, nukeWinRate: 0.143 },
  { name: 'Lynn Vision', tag: 'LV', rating: 0.97, ancientWinRate: 0.200, anubisWinRate: 0.500, cacheWinRate: 0.5, dust2WinRate: 0.600, infernoWinRate: 0.333, mirageWinRate: 0.5, nukeWinRate: 0.200 },
];

async function main() {
  // Előző adatok törlése(ha van olyan)
  await prisma.prediction.deleteMany();
  await prisma.match.deleteMany();
  await prisma.user.deleteMany();
  await prisma.team.deleteMany();

  // ADMIN FELHASZNÁLÓ LÉTREHOZÁSA
  const admin = await prisma.user.create({
    data: {
      username: 'admin',
      email: 'admin@cs2platform.hu',
      password: 'ezbiztossecure123', // KÉSŐBB ARGON2/HASH LESZ
      role: 'ADMIN',
      coins: 10000,
    },
  });

  // öSSZES CSAPAT BETÖLTÉSE (EGYSZERRE)
  const createdTeams = await prisma.team.createMany({
    data: teamsData,
  });

  console.log(`Sikeresen feltöltve az összes csapat az adatbázisba!`);
}

main()
  .catch((e) => {
    console.error('Hiba történt a seedelés során:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
