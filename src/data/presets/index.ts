import type { GradeLevel } from '../curriculum.ts';
import type { ExamData, Grade5Exam, Grade7Exam, SavedExamRecord } from '../../types/exam.ts';
import {
  GRADE_5_COMPREHENSIVE_REVIEW_EXAMS,
  GRADE_5_PRESET_EXAMS,
  GRADE_5_PRESET_EXAMS_SET2,
} from './grade5Presets.ts';
import {
  GRADE_7_COMPREHENSIVE_REVIEW_EXAMS,
  GRADE_7_PRESET_EXAMS,
  GRADE_7_PRESET_EXAMS_SET2,
} from './grade7Presets.ts';

export {
  GRADE_5_PRESET_EXAMS,
  GRADE_5_PRESET_EXAMS_SET2,
  GRADE_5_COMPREHENSIVE_REVIEW_EXAMS,
  GRADE_7_PRESET_EXAMS,
  GRADE_7_PRESET_EXAMS_SET2,
  GRADE_7_COMPREHENSIVE_REVIEW_EXAMS,
};

export function getPresetExam(
  grade: GradeLevel,
  week: number,
  presetNumber: 1 | 2 = 1,
): ExamData | null {
  const bank =
    grade === 5
      ? presetNumber === 2
        ? GRADE_5_PRESET_EXAMS_SET2
        : GRADE_5_PRESET_EXAMS
      : presetNumber === 2
        ? GRADE_7_PRESET_EXAMS_SET2
        : GRADE_7_PRESET_EXAMS;
  return bank[week] ?? null;
}

export function getPresetExamRecord(
  grade: GradeLevel,
  week: number,
  presetNumber: 1 | 2 = 1,
): SavedExamRecord | null {
  const exam = getPresetExam(grade, week, presetNumber);
  if (!exam) return null;
  const suffix = presetNumber === 2 ? '-v2' : '';
  return {
    id: `preset-g${grade}-w${week}${suffix}`,
    grade,
    week,
    level: 'standard',
    createdAt: '2026-01-01T00:00:00.000Z',
    exam,
  };
}

export function getGrade5ReviewExam(reviewNumber: number): Grade5Exam | null {
  return GRADE_5_COMPREHENSIVE_REVIEW_EXAMS[reviewNumber] ?? null;
}

export function getGrade5ReviewExamRecord(reviewNumber: number): SavedExamRecord | null {
  const exam = getGrade5ReviewExam(reviewNumber);
  if (!exam) return null;
  return {
    id: `preset-g5-review-${reviewNumber}`,
    grade: 5,
    week: 18,
    level: 'standard',
    createdAt: '2026-01-01T00:00:00.000Z',
    exam,
  };
}

export function getGrade7ReviewExam(reviewNumber: number): Grade7Exam | null {
  return GRADE_7_COMPREHENSIVE_REVIEW_EXAMS[reviewNumber] ?? null;
}

export function getGrade7ReviewExamRecord(reviewNumber: number): SavedExamRecord | null {
  const exam = getGrade7ReviewExam(reviewNumber);
  if (!exam) return null;
  return {
    id: `preset-g7-review-${reviewNumber}`,
    grade: 7,
    week: 18,
    level: 'standard',
    createdAt: '2026-01-01T00:00:00.000Z',
    exam,
  };
}

export function getComprehensiveReviewExamRecord(
  grade: GradeLevel,
  reviewNumber: number,
): SavedExamRecord | null {
  return grade === 5
    ? getGrade5ReviewExamRecord(reviewNumber)
    : getGrade7ReviewExamRecord(reviewNumber);
}


