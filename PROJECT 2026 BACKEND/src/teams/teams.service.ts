import { Injectable } from '@nestjs/common';
import { CreateTeamDto } from './dto/create-team.dto.js';
import { UpdateTeamDto } from './dto/update-team.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '@prisma/client';

@Injectable()
export class TeamsService {
    constructor(private readonly prisma: PrismaService) {}

  async create(createTeamDto: CreateTeamDto) {
    return await this.prisma.team.create({
      data: createTeamDto,
    });
  }

  async findAll() {
    return await this.prisma.team.findMany();
  }

  async findOne(id: string) {
    return await this.prisma.team.findUnique({
      where: {id}
    });
  }

  async update(id: string, updateTeamDto: UpdateTeamDto) {
    return await this.prisma.team.update({
      where: {id},
      data: updateTeamDto
    });
  }

  async remove(id: string) {
    return await this.prisma.team.delete({
      where: {id}
    });
  }
}
