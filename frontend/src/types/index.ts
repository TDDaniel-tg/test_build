export interface WorkType {
  id: number;
  name: string;
}

export interface WorkLog {
  id: number;
  date: string;
  workTypeId: number;
  volume: number;
  unit: string;
  executorName: string;
  createdAt: string;
  workType: WorkType;
}

export interface CreateWorkLogDto {
  date: string;
  workTypeId: number;
  volume: number;
  unit: string;
  executorName: string;
}

export interface UpdateWorkLogDto extends Partial<CreateWorkLogDto> {}
