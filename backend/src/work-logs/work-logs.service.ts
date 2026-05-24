import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWorkLogDto } from './dto/create-work-log.dto';
import { UpdateWorkLogDto } from './dto/update-work-log.dto';

@Injectable()
export class WorkLogsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(date?: string, sortOrder: 'asc' | 'desc' = 'desc') {
    const where = date
      ? { date: new Date(date) }
      : {};

    return this.prisma.workLog.findMany({
      where,
      orderBy: { date: sortOrder },
      include: { workType: true },
    });
  }

  create(dto: CreateWorkLogDto) {
    return this.prisma.workLog.create({
      data: {
        date: new Date(dto.date),
        workTypeId: dto.workTypeId,
        volume: dto.volume,
        unit: dto.unit,
        executorName: dto.executorName,
      },
      include: { workType: true },
    });
  }

  update(id: number, dto: UpdateWorkLogDto) {
    const data: Record<string, unknown> = {};

    if (dto.date !== undefined) data.date = new Date(dto.date);
    if (dto.workTypeId !== undefined) data.workTypeId = dto.workTypeId;
    if (dto.volume !== undefined) data.volume = dto.volume;
    if (dto.unit !== undefined) data.unit = dto.unit;
    if (dto.executorName !== undefined) data.executorName = dto.executorName;

    return this.prisma.workLog.update({
      where: { id },
      data,
      include: { workType: true },
    });
  }

  remove(id: number) {
    return this.prisma.workLog.delete({
      where: { id },
    });
  }
}
