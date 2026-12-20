import type { CognitiveLevel, Grade7Exam } from '../../types/exam.ts';
import { buildMcqOptions } from './mcqHelper.ts';

export interface G7McqSpec {
  domain: 'algebra' | 'geometry' | 'statistics';
  cognitiveLevel?: CognitiveLevel;
  question: string;
  correct: string;
  distractors: [string, string, string];
  explanation: string;
  svg?: string;
}

export interface G7TrueFalseSpec {
  id: 13 | 14;
  stem: string;
  svg?: string;
  statements: Array<{
    label: 'a' | 'b' | 'c' | 'd';
    text: string;
    isTrue: boolean;
    explanation: string;
    cognitiveLevel?: CognitiveLevel;
  }>;
}

export interface G7ShortSpec {
  cognitiveLevel?: CognitiveLevel;
  question: string;
  svg?: string;
  displayAnswer: string;
  acceptedAnswers: string[];
  explanation: string;
}

export interface G7WeekSpec {
  week: number;
  title: string;
  subtitle: string;
  timeMinutes?: number;
  mcqs: G7McqSpec[];
  tf13: G7TrueFalseSpec;
  tf14: G7TrueFalseSpec;
  shortAnswers: G7ShortSpec[];
  bai1Stem: string;
  bai1Parts: Array<{
    label: 'a' | 'b';
    prompt: string;
    result: string;
    solutionSteps: string[];
    cognitiveLevel?: CognitiveLevel;
  }>;
  bai2Stem: string;
  bai2Svg: string;
  bai2Parts: Array<{
    label: 'a' | 'b';
    prompt: string;
    solutionSteps: string[];
    finalConclusion: string;
    cognitiveLevel?: CognitiveLevel;
  }>;
  bai3Stem: string;
  bai3Svg?: string;
  bai3CognitiveLevel?: CognitiveLevel;
  bai3Steps: string[];
  bai3Conclusions: Array<{ label: string; answer: string }>;
  bai3FinalAnswer: string;
  bai3Rubric: string[];
}

export interface G7ReviewExamSpec extends Omit<G7WeekSpec, 'week'> {
  reviewNumber: number;
}

export function buildGrade7Exam(spec: G7WeekSpec, variantNumber: 1 | 2 = 1): Grade7Exam {
  return {
    grade: 7,
    week: spec.week,
    level: 'standard',
    examCategory: 'weekly',
    title: spec.title,
    subtitle: spec.subtitle,
    timeMinutes: spec.timeMinutes ?? 45,
    variantLabel: `Đề số ${variantNumber} · Tuần ${spec.week} (Tạo sẵn)`,
    part1MultipleChoice: spec.mcqs.map((m, idx) => {
      const built = buildMcqOptions(
        m.correct,
        m.distractors,
        spec.week * 13 + idx * 5 + variantNumber * 7,
      );
      return {
        id: idx + 1,
        points: 0.25,
        domain: m.domain,
        cognitiveLevel: m.cognitiveLevel,
        question: m.question,
        svg: m.svg || '',
        options: built.options,
        correctOption: built.correctOption,
        explanation: m.explanation,
      };
    }),
    part2TrueFalse: [
      {
        id: 13,
        points: 1,
        stem: spec.tf13.stem,
        svg: spec.tf13.svg || '',
        statements: spec.tf13.statements.map((s) => ({ ...s, points: 0.25 })),
      },
      {
        id: 14,
        points: 1,
        stem: spec.tf14.stem,
        svg: spec.tf14.svg || '',
        statements: spec.tf14.statements.map((s) => ({ ...s, points: 0.25 })),
      },
    ],
    part3ShortAnswer: spec.shortAnswers.map((sa, idx) => ({
      id: 15 + idx,
      points: 0.5,
      cognitiveLevel: sa.cognitiveLevel,
      question: sa.question,
      svg: sa.svg || '',
      displayAnswer: sa.displayAnswer,
      acceptedAnswers: sa.acceptedAnswers,
      explanation: sa.explanation,
    })),
    part4Essay: {
      bai1: {
        points: 1,
        stem: spec.bai1Stem,
        parts: spec.bai1Parts.map((p) => ({ ...p, points: 0.5 })),
      },
      bai2: {
        points: 1,
        stem: spec.bai2Stem,
        svg: spec.bai2Svg,
        parts: spec.bai2Parts.map((p) => ({ ...p, points: 0.5 })),
      },
      bai3: {
        points: 1,
        stem: spec.bai3Stem,
        svg: spec.bai3Svg || '',
        cognitiveLevel: spec.bai3CognitiveLevel,
        solutionSteps: spec.bai3Steps,
        conclusionPrompts: spec.bai3Conclusions,
        finalAnswer: spec.bai3FinalAnswer,
        rubric: spec.bai3Rubric,
      },
    },
  };
}

/**
 * Builds a Grade 7 comprehensive review exam (Weeks 1-18) following the
 * exact 40% Biết (4,0đ) - 30% Hiểu (3,0đ) - 30% Vận dụng (3,0đ) matrix:
 *  - Biết (4,0đ): MCQ 1-8 (2,0đ) + TF 13a,13b,14a,14b (1,0đ) + Short 15,16 (1,0đ)
 *  - Hiểu (3,0đ): MCQ 9-12 (1,0đ) + TF 13c,14c (0,5đ) + Short 17 (0,5đ) + Bài 1a, 2a (1,0đ)
 *  - Vận dụng (3,0đ): TF 13d,14d (0,5đ) + Short 18 (0,5đ) + Bài 1b, 2b, 3 (2,0đ)
 */
export function buildGrade7ComprehensiveExam(spec: G7ReviewExamSpec): Grade7Exam {
  const tfLevelByLabel: Record<'a' | 'b' | 'c' | 'd', CognitiveLevel> = {
    a: 'biet',
    b: 'biet',
    c: 'hieu',
    d: 'van_dung',
  };
  const shortLevels: CognitiveLevel[] = ['biet', 'biet', 'hieu', 'van_dung'];
  const partLevelByLabel: Record<'a' | 'b', CognitiveLevel> = {
    a: 'hieu',
    b: 'van_dung',
  };

  return {
    grade: 7,
    week: 18,
    level: 'standard',
    examCategory: 'comprehensive_hk1',
    reviewNumber: spec.reviewNumber,
    matrixLabel: 'Biết 40% · Hiểu 30% · Vận dụng 30%',
    title: spec.title,
    subtitle: spec.subtitle,
    timeMinutes: spec.timeMinutes ?? 90,
    variantLabel: `Đề tổng hợp số ${spec.reviewNumber} · Tuần 1–18 (40-30-30)`,
    part1MultipleChoice: spec.mcqs.map((m, idx) => {
      const built = buildMcqOptions(
        m.correct,
        m.distractors,
        spec.reviewNumber * 31 + idx * 7 + 19,
      );
      const defaultLevel: CognitiveLevel = idx < 8 ? 'biet' : 'hieu';
      return {
        id: idx + 1,
        points: 0.25,
        domain: m.domain,
        cognitiveLevel: m.cognitiveLevel ?? defaultLevel,
        question: m.question,
        svg: m.svg || '',
        options: built.options,
        correctOption: built.correctOption,
        explanation: m.explanation,
      };
    }),
    part2TrueFalse: [
      {
        id: 13,
        points: 1,
        stem: spec.tf13.stem,
        svg: spec.tf13.svg || '',
        statements: spec.tf13.statements.map((s) => ({
          ...s,
          points: 0.25,
          cognitiveLevel: s.cognitiveLevel ?? tfLevelByLabel[s.label],
        })),
      },
      {
        id: 14,
        points: 1,
        stem: spec.tf14.stem,
        svg: spec.tf14.svg || '',
        statements: spec.tf14.statements.map((s) => ({
          ...s,
          points: 0.25,
          cognitiveLevel: s.cognitiveLevel ?? tfLevelByLabel[s.label],
        })),
      },
    ],
    part3ShortAnswer: spec.shortAnswers.map((sa, idx) => ({
      id: 15 + idx,
      points: 0.5,
      cognitiveLevel: sa.cognitiveLevel ?? shortLevels[idx] ?? 'hieu',
      question: sa.question,
      svg: sa.svg || '',
      displayAnswer: sa.displayAnswer,
      acceptedAnswers: sa.acceptedAnswers,
      explanation: sa.explanation,
    })),
    part4Essay: {
      bai1: {
        points: 1,
        stem: spec.bai1Stem,
        parts: spec.bai1Parts.map((p) => ({
          ...p,
          points: 0.5,
          cognitiveLevel: p.cognitiveLevel ?? partLevelByLabel[p.label],
        })),
      },
      bai2: {
        points: 1,
        stem: spec.bai2Stem,
        svg: spec.bai2Svg,
        parts: spec.bai2Parts.map((p) => ({
          ...p,
          points: 0.5,
          cognitiveLevel: p.cognitiveLevel ?? partLevelByLabel[p.label],
        })),
      },
      bai3: {
        points: 1,
        stem: spec.bai3Stem,
        svg: spec.bai3Svg || '',
        cognitiveLevel: spec.bai3CognitiveLevel ?? 'van_dung',
        solutionSteps: spec.bai3Steps,
        conclusionPrompts: spec.bai3Conclusions,
        finalAnswer: spec.bai3FinalAnswer,
        rubric: spec.bai3Rubric,
      },
    },
  };
}
