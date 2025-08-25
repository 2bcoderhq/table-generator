import { describe, it, expect } from 'vitest';
import { calculateGridPosition } from '../grid.utils';

describe('calculateGridPosition', () => {
  describe('single row scenarios', () => {
    it('should return 100% width for single table', () => {
      const result = calculateGridPosition(0, 1);
      expect(result).toEqual({
        width: '100%',
        row: 0,
        column: 0,
      });
    });

    it('should return calc width for two tables', () => {
      const result1 = calculateGridPosition(0, 2);
      expect(result1).toEqual({
        width: 'calc(50% - 0.5rem)',
        row: 0,
        column: 0,
      });

      const result2 = calculateGridPosition(1, 2);
      expect(result2).toEqual({
        width: 'calc(50% - 0.5rem)',
        row: 0,
        column: 1,
      });
    });

    it('should return calc width for three tables', () => {
      const result1 = calculateGridPosition(0, 3);
      expect(result1).toEqual({
        width: 'calc(33.333% - 0.667rem)',
        row: 0,
        column: 0,
      });

      const result2 = calculateGridPosition(1, 3);
      expect(result2).toEqual({
        width: 'calc(33.333% - 0.667rem)',
        row: 0,
        column: 1,
      });

      const result3 = calculateGridPosition(2, 3);
      expect(result3).toEqual({
        width: 'calc(33.333% - 0.667rem)',
        row: 0,
        column: 2,
      });
    });
  });

  describe('multiple row scenarios', () => {
    it('should place fourth table on second row with 100% width', () => {
      const result = calculateGridPosition(3, 4);
      expect(result).toEqual({
        width: '100%',
        row: 1,
        column: 0,
      });
    });

    it('should handle 5 tables (3 + 2 layout)', () => {
      // First row: 3 tables with calc width
      const result1 = calculateGridPosition(0, 5);
      expect(result1).toEqual({
        width: 'calc(33.333% - 0.667rem)',
        row: 0,
        column: 0,
      });

      const result2 = calculateGridPosition(1, 5);
      expect(result2).toEqual({
        width: 'calc(33.333% - 0.667rem)',
        row: 0,
        column: 1,
      });

      const result3 = calculateGridPosition(2, 5);
      expect(result3).toEqual({
        width: 'calc(33.333% - 0.667rem)',
        row: 0,
        column: 2,
      });

      // Second row: 2 tables with calc width
      const result4 = calculateGridPosition(3, 5);
      expect(result4).toEqual({
        width: 'calc(50% - 0.5rem)',
        row: 1,
        column: 0,
      });

      const result5 = calculateGridPosition(4, 5);
      expect(result5).toEqual({
        width: 'calc(50% - 0.5rem)',
        row: 1,
        column: 1,
      });
    });

    it('should handle 6 tables (3 + 3 layout)', () => {
      // First row: 3 tables
      const result1 = calculateGridPosition(0, 6);
      expect(result1.width).toBe('calc(33.333% - 0.667rem)');
      expect(result1.row).toBe(0);

      // Second row: 3 tables
      const result4 = calculateGridPosition(3, 6);
      expect(result4).toEqual({
        width: 'calc(33.333% - 0.667rem)',
        row: 1,
        column: 0,
      });

      const result6 = calculateGridPosition(5, 6);
      expect(result6).toEqual({
        width: 'calc(33.333% - 0.667rem)',
        row: 1,
        column: 2,
      });
    });

    it('should handle 7 tables (3 + 3 + 1 layout)', () => {
      // Third row: 1 table at 100%
      const result7 = calculateGridPosition(6, 7);
      expect(result7).toEqual({
        width: '100%',
        row: 2,
        column: 0,
      });
    });
  });

  describe('edge cases', () => {
    it('should handle table index 0 correctly', () => {
      const result = calculateGridPosition(0, 5);
      expect(result.row).toBe(0);
      expect(result.column).toBe(0);
    });

    it('should handle large number of tables', () => {
      // 10th table should be first table in 4th row
      const result = calculateGridPosition(9, 10);
      expect(result.row).toBe(3);
      expect(result.column).toBe(0);
      expect(result.width).toBe('100%');
    });
  });
});
