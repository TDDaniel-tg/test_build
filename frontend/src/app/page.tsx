'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { WorkLog, WorkType, CreateWorkLogDto } from '../types';
import {
  getWorkTypes,
  getWorkLogs,
  createWorkLog,
  updateWorkLog,
  deleteWorkLog,
} from '../services/api';
import DateFilter from '../components/DateFilter';
import WorkLogForm from '../components/WorkLogForm';
import WorkLogTable from '../components/WorkLogTable';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import Toast, { ToastData } from '../components/Toast';

export default function HomePage() {
  const [workLogs, setWorkLogs] = useState<WorkLog[]>([]);
  const [workTypes, setWorkTypes] = useState<WorkType[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingLog, setEditingLog] = useState<WorkLog | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [dateFilter, setDateFilter] = useState('');
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const [deletingLog, setDeletingLog] = useState<WorkLog | null>(null);

  // ── Toast helpers ──────────────────────────────────────
  const addToast = useCallback(
    (type: 'success' | 'error', title: string, message?: string) => {
      const id = Date.now().toString() + Math.random().toString(36).slice(2);
      setToasts((prev) => [...prev, { id, type, title, message }]);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ── Data fetching ──────────────────────────────────────
  const fetchWorkLogs = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getWorkLogs(dateFilter || undefined, sortOrder);
      setWorkLogs(data);
    } catch {
      addToast('error', 'Ошибка загрузки', 'Не удалось загрузить записи');
    } finally {
      setLoading(false);
    }
  }, [dateFilter, sortOrder, addToast]);

  useEffect(() => {
    getWorkTypes()
      .then(setWorkTypes)
      .catch(() => addToast('error', 'Ошибка', 'Не удалось загрузить виды работ'));
  }, [addToast]);

  useEffect(() => {
    fetchWorkLogs();
  }, [fetchWorkLogs]);

  // ── Handlers ───────────────────────────────────────────
  async function handleSubmit(data: CreateWorkLogDto) {
    try {
      if (editingLog) {
        await updateWorkLog(editingLog.id, data);
        addToast('success', 'Запись обновлена', 'Изменения успешно сохранены');
        setEditingLog(null);
      } else {
        await createWorkLog(data);
        addToast('success', 'Запись добавлена', 'Новая запись создана в журнале');
      }
      await fetchWorkLogs();
    } catch {
      addToast(
        'error',
        'Ошибка сохранения',
        'Не удалось сохранить запись. Попробуйте ещё раз.'
      );
    }
  }

  async function handleDeleteConfirm() {
    if (!deletingLog) return;
    try {
      await deleteWorkLog(deletingLog.id);
      addToast('success', 'Запись удалена', 'Запись успешно удалена из журнала');
      setDeletingLog(null);
      if (editingLog?.id === deletingLog.id) setEditingLog(null);
      await fetchWorkLogs();
    } catch {
      addToast('error', 'Ошибка удаления', 'Не удалось удалить запись');
      setDeletingLog(null);
    }
  }

  // ── Stats ──────────────────────────────────────────────
  const todayStr = new Date().toISOString().split('T')[0];
  const todayCount = workLogs.filter(
    (log) => log.date.split('T')[0] === todayStr
  ).length;

  return (
    <>
      <Toast toasts={toasts} onDismiss={dismissToast} />
      <DeleteConfirmModal
        open={!!deletingLog}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingLog(null)}
      />

      {/* Title & Stats */}
      <div className="page-title-section">
        <h1 className="page-title">📋 Журнал работ</h1>
        <p className="page-subtitle">
          Учёт выполненных строительных работ
        </p>
      </div>

      <div className="stats-row section-gap">
        <div className="stat-chip">
          <span className="stat-icon">📊</span>
          <span>Всего записей:</span>
          <span className="stat-value">{workLogs.length}</span>
        </div>
        <div className="stat-chip">
          <span className="stat-icon">📅</span>
          <span>Сегодня:</span>
          <span className="stat-value">{todayCount}</span>
        </div>
      </div>

      {/* Filters */}
      <DateFilter
        dateFilter={dateFilter}
        onDateFilterChange={setDateFilter}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
      />

      {/* Form */}
      <WorkLogForm
        workTypes={workTypes}
        editingLog={editingLog}
        onSubmit={handleSubmit}
        onCancelEdit={() => setEditingLog(null)}
      />

      {/* Table */}
      <WorkLogTable
        workLogs={workLogs}
        loading={loading}
        onEdit={setEditingLog}
        onDelete={setDeletingLog}
      />
    </>
  );
}
