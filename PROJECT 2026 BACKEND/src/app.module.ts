import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaService } from './prisma/prisma.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { TeamsModule } from './teams/teams.module.js';
import { ConfigModule } from '@nestjs/config';
import { SimulationModule } from './simulation/simulation.module.js';

@Module({
  imports: [PrismaModule, TeamsModule, ConfigModule.forRoot({isGlobal: true}), SimulationModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
