import axios from 'axios';
import { WorkType, WorkLog, CreateWorkLogDto, UpdateWorkLogDto } from '../types';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function getWorkTypes(): Promise<WorkType[]> {
  const response = await api.get<WorkType[]>('/work-types');
  return response.data;
}

export async function getWorkLogs(
  date?: string,
  sortOrder?: 'asc' | 'desc'
): Promise<WorkLog[]> {
  const params: Record<string, string> = {};
  if (date) params.date = date;
  if (sortOrder) params.sortOrder = sortOrder;
  const response = await api.get<WorkLog[]>('/work-logs', { params });
  return response.data;
}

export async function createWorkLog(data: CreateWorkLogDto): Promise<WorkLog> {
  const response = await api.post<WorkLog>('/work-logs', data);
  return response.data;
}

export async function updateWorkLog(
  id: number,
  data: UpdateWorkLogDto
): Promise<WorkLog> {
  const response = await api.put<WorkLog>(`/work-logs/${id}`, data);
  return response.data;
}

export async function deleteWorkLog(id: number): Promise<void> {
  await api.delete(`/work-logs/${id}`);
}
