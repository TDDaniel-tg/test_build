'use client';

import React from 'react';
import { WorkLog } from '../types';

interface WorkLogTableProps {
  workLogs: WorkLog[];
  loading: boolean;
  onEdit: (log: WorkLog) => void;
  onDelete: (log: WorkLog) => void;
}

function formatDate(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

export default function WorkLogTable({
  workLogs,
  loading,
  onEdit,
  onDelete,
}: WorkLogTableProps) {
  if (loading) {
    return (
      <div className="glass-card">
        <div className="glass-card-header">
          <div className="icon">📋</div>
          <h2>Записи журнала</h2>
        </div>
        {Array.from({ length: 5 }).map((_, i) => (
          <div className="skeleton-row" key={i}>
            <div className="skeleton-cell" style={{ width: '80%' }} />
            <div className="skeleton-cell" style={{ width: '90%' }} />
            <div className="skeleton-cell" style={{ width: '50%' }} />
            <div className="skeleton-cell" style={{ width: '40%' }} />
            <div className="skeleton-cell" style={{ width: '70%' }} />
            <div className="skeleton-cell" style={{ width: '60%' }} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="glass-card">
      <div className="glass-card-header">
        <div className="icon">📋</div>
        <h2>Записи журнала</h2>
      </div>

      {workLogs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <div className="empty-state-title">Записей пока нет</div>
          <div className="empty-state-text">
            Добавьте первую запись с помощью формы выше
          </div>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Дата</th>
                <th>Вид работ</th>
                <th>Объём</th>
                <th>Ед.</th>
                <th>Исполнитель</th>
                <th className="col-actions">Действия</th>
              </tr>
            </thead>
            <tbody>
              {workLogs.map((log) => (
                <tr key={log.id} className="table-row-animated">
                  <td>{formatDate(log.date)}</td>
                  <td>
                    <span className="badge badge-orange">
                      {log.workType?.name || '—'}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {log.volume}
                  </td>
                  <td>{log.unit}</td>
                  <td>{log.executorName}</td>
                  <td className="col-actions">
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => onEdit(log)}
                      title="Редактировать"
                    >
                      ✏️ Изменить
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => onDelete(log)}
                      title="Удалить"
                    >
                      🗑️ Удалить
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
