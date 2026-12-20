import type { Grade7Exam } from '../../types/exam.ts';
import { buildGrade7ComprehensiveExam, buildGrade7Exam } from './grade7Types.ts';
import { GRADE_7_W1_TO_9 } from './grade7DataW1to9.ts';
import { GRADE_7_W10_TO_18 } from './grade7DataW10to18.ts';
import { GRADE_7_W19_TO_27 } from './grade7DataW19to27.ts';
import { GRADE_7_W28_TO_35 } from './grade7DataW28to35.ts';
import { GRADE_7_SET2_W1_TO_9 } from './grade7Set2DataW1to9.ts';
import { GRADE_7_SET2_W10_TO_18 } from './grade7Set2DataW10to18.ts';
import { GRADE_7_SET2_W19_TO_27 } from './grade7Set2DataW19to27.ts';
import { GRADE_7_SET2_W28_TO_35 } from './grade7Set2DataW28to35.ts';
import { GRADE_7_REVIEW_1_TO_4 } from './grade7Review1to4.ts';
import { GRADE_7_REVIEW_5_TO_8 } from './grade7Review5to8.ts';

const ALL_GRADE_7_SPECS = [
  ...GRADE_7_W1_TO_9,
  ...GRADE_7_W10_TO_18,
  ...GRADE_7_W19_TO_27,
  ...GRADE_7_W28_TO_35,
];

const ALL_GRADE_7_SET2_SPECS = [
  ...GRADE_7_SET2_W1_TO_9,
  ...GRADE_7_SET2_W10_TO_18,
  ...GRADE_7_SET2_W19_TO_27,
  ...GRADE_7_SET2_W28_TO_35,
];

const ALL_GRADE_7_REVIEW_SPECS = [
  ...GRADE_7_REVIEW_1_TO_4,
  ...GRADE_7_REVIEW_5_TO_8,
];

export const GRADE_7_PRESET_EXAMS: Record<number, Grade7Exam> = Object.fromEntries(
  ALL_GRADE_7_SPECS.map((spec) => [spec.week, buildGrade7Exam(spec, 1)]),
);

export const GRADE_7_PRESET_EXAMS_SET2: Record<number, Grade7Exam> = Object.fromEntries(
  ALL_GRADE_7_SET2_SPECS.map((spec) => [spec.week, buildGrade7Exam(spec, 2)]),
);

export const GRADE_7_COMPREHENSIVE_REVIEW_EXAMS: Record<number, Grade7Exam> = Object.fromEntries(
  ALL_GRADE_7_REVIEW_SPECS.map((spec) => [spec.reviewNumber, buildGrade7ComprehensiveExam(spec)]),
);

