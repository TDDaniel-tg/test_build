'use client';

import React from 'react';

interface DateFilterProps {
  dateFilter: string;
  onDateFilterChange: (date: string) => void;
  sortOrder: 'asc' | 'desc';
  onSortOrderChange: (order: 'asc' | 'desc') => void;
}

export default function DateFilter({
  dateFilter,
  onDateFilterChange,
  sortOrder,
  onSortOrderChange,
}: DateFilterProps) {
  return (
    <div className="glass-card section-gap">
      <div className="glass-card-header">
        <div className="icon">🔍</div>
        <h2>Фильтры</h2>
      </div>
      <div className="filter-bar">
        <div className="filter-input-wrapper">
          <input
            type="date"
            className="form-input"
            value={dateFilter}
            onChange={(e) => onDateFilterChange(e.target.value)}
            placeholder="Выберите дату"
          />
          {dateFilter && (
            <button
              className="filter-clear-btn"
              onClick={() => onDateFilterChange('')}
              title="Очистить фильтр"
              type="button"
            >
              ✕
            </button>
          )}
        </div>
        <button
          className="sort-btn"
          onClick={() => onSortOrderChange(sortOrder === 'asc' ? 'desc' : 'asc')}
          type="button"
        >
          Дата
          <span className={`sort-arrow ${sortOrder === 'desc' ? 'desc' : ''}`}>
            ↑
          </span>
        </button>
      </div>
    </div>
  );
}
