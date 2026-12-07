import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SimulationService } from './simulation.service.js';
import { CreateSimulationDto } from './dto/create-simulation.dto.js';
import { UpdateSimulationDto } from './dto/update-simulation.dto.js';

@Controller('simulation')
export class SimulationController {
  constructor(private readonly simulationService: SimulationService) {}

  @Post("run")
  async simulateMatch(@Body("teamAId") teamAId: string, @Body("teamBId") teamBId: string, @Body("mapName") mapName: string){
    return this.simulationService.SimulateMatch(teamAId, teamBId, mapName)
  }



/* 
  @Get()
  findAll() {
    return this.simulationService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.simulationService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSimulationDto: UpdateSimulationDto) {
    return this.simulationService.update(+id, updateSimulationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.simulationService.remove(+id);
  } */
}
