'use client';

import React, { useState, useEffect } from 'react';
import { WorkType, WorkLog, CreateWorkLogDto } from '../types';

interface WorkLogFormProps {
  workTypes: WorkType[];
  editingLog: WorkLog | null;
  onSubmit: (data: CreateWorkLogDto) => Promise<void>;
  onCancelEdit: () => void;
}

interface FormErrors {
  date?: string;
  workTypeId?: string;
  volume?: string;
  unit?: string;
  executorName?: string;
}

export default function WorkLogForm({
  workTypes,
  editingLog,
  onSubmit,
  onCancelEdit,
}: WorkLogFormProps) {
  const [date, setDate] = useState('');
  const [workTypeId, setWorkTypeId] = useState('');
  const [volume, setVolume] = useState('');
  const [unit, setUnit] = useState('');
  const [executorName, setExecutorName] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editingLog) {
      setDate(editingLog.date.split('T')[0]);
      setWorkTypeId(String(editingLog.workTypeId));
      setVolume(String(editingLog.volume));
      setUnit(editingLog.unit);
      setExecutorName(editingLog.executorName);
      setErrors({});
    } else {
      resetForm();
    }
  }, [editingLog]);

  function resetForm() {
    setDate('');
    setWorkTypeId('');
    setVolume('');
    setUnit('');
    setExecutorName('');
    setErrors({});
  }

  function validate(): boolean {
    const newErrors: FormErrors = {};

    if (!date.trim()) {
      newErrors.date = 'Укажите дату';
    }
    if (!workTypeId) {
      newErrors.workTypeId = 'Выберите вид работ';
    }
    if (!volume.trim() || isNaN(Number(volume)) || Number(volume) <= 0) {
      newErrors.volume = 'Укажите корректный объём';
    }
    if (!unit.trim()) {
      newErrors.unit = 'Укажите единицу измерения';
    }
    if (!executorName.trim()) {
      newErrors.executorName = 'Укажите исполнителя';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit({
        date,
        workTypeId: Number(workTypeId),
        volume: Number(volume),
        unit: unit.trim(),
        executorName: executorName.trim(),
      });
      if (!editingLog) {
        resetForm();
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="glass-card section-gap">
      <div className="glass-card-header">
        <div className="icon">{editingLog ? '✏️' : '➕'}</div>
        <h2>{editingLog ? 'Редактирование записи' : 'Новая запись'}</h2>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          {/* Date */}
          <div className="form-group">
            <label className="form-label">Дата</label>
            <input
              type="date"
              className={`form-input ${errors.date ? 'error' : ''}`}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (errors.date) setErrors((p) => ({ ...p, date: undefined }));
              }}
            />
            <span className="form-error">{errors.date || ''}</span>
          </div>

          {/* Work Type */}
          <div className="form-group">
            <label className="form-label">Вид работ</label>
            <select
              className={`form-select ${errors.workTypeId ? 'error' : ''}`}
              value={workTypeId}
              onChange={(e) => {
                setWorkTypeId(e.target.value);
                if (errors.workTypeId) setErrors((p) => ({ ...p, workTypeId: undefined }));
              }}
            >
              <option value="">— Выберите —</option>
              {workTypes.map((wt) => (
                <option key={wt.id} value={wt.id}>
                  {wt.name}
                </option>
              ))}
            </select>
            <span className="form-error">{errors.workTypeId || ''}</span>
          </div>

          {/* Volume */}
          <div className="form-group">
            <label className="form-label">Объём</label>
            <input
              type="number"
              step="any"
              min="0"
              className={`form-input ${errors.volume ? 'error' : ''}`}
              value={volume}
              placeholder="0"
              onChange={(e) => {
                setVolume(e.target.value);
                if (errors.volume) setErrors((p) => ({ ...p, volume: undefined }));
              }}
            />
            <span className="form-error">{errors.volume || ''}</span>
          </div>

          {/* Unit */}
          <div className="form-group">
            <label className="form-label">Единица</label>
            <input
              type="text"
              className={`form-input ${errors.unit ? 'error' : ''}`}
              value={unit}
              placeholder="м², м³, шт, т"
              onChange={(e) => {
                setUnit(e.target.value);
                if (errors.unit) setErrors((p) => ({ ...p, unit: undefined }));
              }}
            />
            <span className="form-error">{errors.unit || ''}</span>
          </div>

          {/* Executor */}
          <div className="form-group">
            <label className="form-label">Исполнитель</label>
            <input
              type="text"
              className={`form-input ${errors.executorName ? 'error' : ''}`}
              value={executorName}
              placeholder="ФИО исполнителя"
              onChange={(e) => {
                setExecutorName(e.target.value);
                if (errors.executorName)
                  setErrors((p) => ({ ...p, executorName: undefined }));
              }}
            />
            <span className="form-error">{errors.executorName || ''}</span>
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting
                ? '⏳ Сохранение…'
                : editingLog
                  ? '💾 Сохранить'
                  : '➕ Добавить'}
            </button>
            {editingLog && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  onCancelEdit();
                  resetForm();
                }}
              >
                Отмена
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
