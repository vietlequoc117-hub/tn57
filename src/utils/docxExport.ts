import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
  type ISectionOptions,
} from 'docx';
import type { CognitiveLevel, ExamData, Grade5Exam, Grade7Exam, OptionKey } from '../types/exam.ts';
import { formatScoreVi } from './mathFormat.ts';
import { buildLineRuns, buildMultilineRuns, type DocxTextStyle } from './docxMath.ts';

function cognitiveSuffix(level?: CognitiveLevel): string {
  if (level === 'biet') return ' · Biết';
  if (level === 'hieu') return ' · Hiểu';
  if (level === 'van_dung') return ' · Vận dụng';
  return '';
}

export interface DocxExportOptions {
  studentName?: string;
  studentClass?: string;
  includeAnswerKey?: boolean;
}

export interface RenderedDiagramAsset {
  svgBytes: Uint8Array;
  pngBytes: Uint8Array;
  width: number;
  height: number;
}

const FONT_FAMILY = 'Times New Roman';
const BODY_SIZE = 23; // 11.5pt
const SMALL_SIZE = 20; // 10pt
const HEADING_SIZE = 26; // 13pt
const TITLE_SIZE = 28; // 14pt

const BORDER_LIGHT = {
  style: BorderStyle.SINGLE,
  size: 4,
  color: 'CBD5E1',
};

const BORDER_DASHED = {
  style: BorderStyle.DASHED,
  size: 4,
  color: '94A3B8',
};

const BORDER_NONE = {
  style: BorderStyle.NONE,
  size: 0,
  color: 'FFFFFF',
};

const NO_CELL_BORDERS = {
  top: BORDER_NONE,
  bottom: BORDER_NONE,
  left: BORDER_NONE,
  right: BORDER_NONE,
};

const LIGHT_CELL_BORDERS = {
  top: BORDER_LIGHT,
  bottom: BORDER_LIGHT,
  left: BORDER_LIGHT,
  right: BORDER_LIGHT,
};

const DASHED_CELL_BORDERS = {
  top: BORDER_DASHED,
  bottom: BORDER_DASHED,
  left: BORDER_DASHED,
  right: BORDER_DASHED,
};

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

function normalizeSvgForWord(rawSvg: string): {
  normalizedSvg: string;
  naturalWidth: number;
  naturalHeight: number;
} {
  let clean = rawSvg
    .trim()
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(['"]).*?\1/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/Plus Jakarta Sans/gi, 'Arial')
    .replace(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/g, '&amp;');

  let naturalWidth = 320;
  let naturalHeight = 180;

  const vbMatch = clean.match(/viewBox\s*=\s*['"]\s*([-\d.]+)\s+([-\d.]+)\s+([\d.]+)\s+([\d.]+)\s*['"]/i);
  if (vbMatch) {
    const w = parseFloat(vbMatch[3]);
    const h = parseFloat(vbMatch[4]);
    if (w > 0 && h > 0) {
      naturalWidth = w;
      naturalHeight = h;
    }
  } else {
    const wMatch = clean.match(/\bwidth\s*=\s*['"]\s*([\d.]+)/i);
    const hMatch = clean.match(/\bheight\s*=\s*['"]\s*([\d.]+)/i);
    if (wMatch && hMatch) {
      const w = parseFloat(wMatch[1]);
      const h = parseFloat(hMatch[1]);
      if (w > 0 && h > 0) {
        naturalWidth = w;
        naturalHeight = h;
      }
    }
  }

  clean = clean.replace(/<svg\b([^>]*)>/i, (_full, attrs: string) => {
    let nextAttrs = attrs
      .replace(/\s+width\s*=\s*['"][^'"]*['"]/gi, '')
      .replace(/\s+height\s*=\s*['"][^'"]*['"]/gi, '');
    if (!/\bxmlns\s*=/i.test(nextAttrs)) {
      nextAttrs += ' xmlns="http://www.w3.org/2000/svg"';
    }
    if (!/\bviewBox\s*=/i.test(nextAttrs)) {
      nextAttrs += ` viewBox="0 0 ${naturalWidth} ${naturalHeight}"`;
    }
    return `<svg${nextAttrs} width="${naturalWidth}" height="${naturalHeight}">`;
  });

  return { normalizedSvg: clean, naturalWidth, naturalHeight };
}

function fitDiagramSize(naturalWidth: number, naturalHeight: number): { width: number; height: number } {
  const maxW = 360;
  const maxH = 195;
  const scale = Math.min(maxW / naturalWidth, maxH / naturalHeight, 1.15);
  return {
    width: Math.max(80, Math.round(naturalWidth * scale)),
    height: Math.max(50, Math.round(naturalHeight * scale)),
  };
}

const FALLBACK_EMPTY_PNG = Uint8Array.from([
  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0,
  0, 0, 31, 21, 196, 137, 0, 0, 0, 11, 73, 68, 65, 84, 120, 156, 99, 96, 0, 2, 0, 0, 5, 0, 1, 13,
  10, 45, 180, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130,
]);

/**
 * Rasterizes an inline SVG string into high-DPI PNG bytes in the browser,
 * while preserving the normalized vector SVG bytes for native Word SVG embedding.
 */
export async function renderSvgToDocxAsset(rawSvg: string): Promise<RenderedDiagramAsset | null> {
  if (!rawSvg || !rawSvg.toLowerCase().includes('<svg')) return null;

  const { normalizedSvg, naturalWidth, naturalHeight } = normalizeSvgForWord(rawSvg);
  const { width, height } = fitDiagramSize(naturalWidth, naturalHeight);
  const svgBytes = new TextEncoder().encode(normalizedSvg);

  if (typeof document === 'undefined' || typeof Image === 'undefined') {
    return { svgBytes, pngBytes: FALLBACK_EMPTY_PNG, width, height };
  }

  const dpiScale = 3;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(naturalWidth * dpiScale);
  canvas.height = Math.round(naturalHeight * dpiScale);

  const ctx = canvas.getContext('2d');
  if (!ctx) return { svgBytes, pngBytes: FALLBACK_EMPTY_PNG, width, height };

  const svgBlob = new Blob([normalizedSvg], { type: 'image/svg+xml;charset=utf-8' });
  const blobUrl = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Failed to load SVG into image element'));
      el.src = blobUrl;
    });

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Canvas toBlob returned null'))),
        'image/png',
      );
    });
    const pngBuffer = await pngBlob.arrayBuffer();
    return {
      svgBytes,
      pngBytes: new Uint8Array(pngBuffer),
      width,
      height,
    };
  } catch {
    return { svgBytes, pngBytes: FALLBACK_EMPTY_PNG, width, height };
  } finally {
    URL.revokeObjectURL(blobUrl);
  }
}

function collectAllSvgs(exam: ExamData): string[] {
  const list: string[] = [];
  if (exam.grade === 5) {
    exam.multipleChoice.forEach((q) => q.svg && list.push(q.svg));
    if (exam.essay.q1.svg) list.push(exam.essay.q1.svg);
    if (exam.essay.q3.svg) list.push(exam.essay.q3.svg);
    if (exam.essay.q4.svg) list.push(exam.essay.q4.svg);
    if (exam.essay.q5.svg) list.push(exam.essay.q5.svg);
  } else {
    exam.part1MultipleChoice.forEach((q) => q.svg && list.push(q.svg));
    exam.part2TrueFalse.forEach((tf) => tf.svg && list.push(tf.svg));
    exam.part3ShortAnswer.forEach((sa) => sa.svg && list.push(sa.svg));
    if (exam.part4Essay.bai2.svg) list.push(exam.part4Essay.bai2.svg);
    if (exam.part4Essay.bai3.svg) list.push(exam.part4Essay.bai3.svg);
  }
  return Array.from(new Set(list));
}

function textStyle(overrides: DocxTextStyle = {}): DocxTextStyle {
  return {
    font: FONT_FAMILY,
    size: BODY_SIZE,
    ...overrides,
  };
}

function makeRichPara(
  text: string,
  options: {
    prefixBold?: string;
    prefixColor?: string;
    style?: DocxTextStyle;
    spacingAfter?: number;
    spacingBefore?: number;
    alignment?: (typeof AlignmentType)[keyof typeof AlignmentType];
    indentLeft?: number;
  } = {},
): Paragraph {
  const style = textStyle(options.style);
  const children = [];
  if (options.prefixBold) {
    children.push(
      new TextRun({
        text: options.prefixBold,
        font: FONT_FAMILY,
        size: style.size ?? BODY_SIZE,
        bold: true,
        color: options.prefixColor ?? '0F172A',
      }),
    );
  }
  children.push(...buildMultilineRuns(text, style));

  return new Paragraph({
    alignment: options.alignment,
    indent: options.indentLeft ? { left: options.indentLeft } : undefined,
    spacing: {
      before: options.spacingBefore ?? 40,
      after: options.spacingAfter ?? 80,
      line: 276,
    },
    children,
  });
}

function makeSectionBanner(title: string, subtitle?: string): Table {
  const rows: TableRow[] = [
    new TableRow({
      children: [
        new TableCell({
          shading: { type: ShadingType.CLEAR, fill: 'E0F2FE', color: 'auto' },
          borders: {
            top: { style: BorderStyle.SINGLE, size: 6, color: '7DD3FC' },
            bottom: { style: BorderStyle.SINGLE, size: 6, color: '7DD3FC' },
            left: { style: BorderStyle.SINGLE, size: 6, color: '7DD3FC' },
            right: { style: BorderStyle.SINGLE, size: 6, color: '7DD3FC' },
          },
          margins: { top: 90, bottom: 90, left: 140, right: 140 },
          children: [
            new Paragraph({
              spacing: { before: 0, after: subtitle ? 40 : 0 },
              children: [
                new TextRun({
                  text: title,
                  font: FONT_FAMILY,
                  size: HEADING_SIZE,
                  bold: true,
                  color: '0C4A6E',
                }),
              ],
            }),
            ...(subtitle
              ? [
                  new Paragraph({
                    spacing: { before: 0, after: 0 },
                    children: [
                      new TextRun({
                        text: subtitle,
                        font: FONT_FAMILY,
                        size: SMALL_SIZE,
                        italics: true,
                        color: '0369A1',
                      }),
                    ],
                  }),
                ]
              : []),
          ],
        }),
      ],
    }),
  ];

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows,
  });
}

function makeSvgParagraph(
  svg: string | undefined,
  assetMap: Map<string, RenderedDiagramAsset>,
): Paragraph | null {
  if (!svg) return null;
  const asset = assetMap.get(svg);
  if (!asset) return null;

  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 80, after: 100 },
    children: [
      new ImageRun({
        type: 'svg',
        data: asset.svgBytes,
        fallback: {
          type: 'png',
          data: asset.pngBytes,
        },
        transformation: {
          width: asset.width,
          height: asset.height,
        },
      }),
    ],
  });
}

function makeMcqOptionsTable(
  options: Record<OptionKey, string>,
  correctOption: OptionKey,
  includeAnswerKey: boolean,
): Table {
  const buildCell = (key: OptionKey) => {
    const isCorrect = includeAnswerKey && key === correctOption;
    return new TableCell({
      width: { size: 50, type: WidthType.PERCENTAGE },
      borders: isCorrect
        ? {
            top: { style: BorderStyle.SINGLE, size: 6, color: '10B981' },
            bottom: { style: BorderStyle.SINGLE, size: 6, color: '10B981' },
            left: { style: BorderStyle.SINGLE, size: 6, color: '10B981' },
            right: { style: BorderStyle.SINGLE, size: 6, color: '10B981' },
          }
        : NO_CELL_BORDERS,
      shading: isCorrect ? { type: ShadingType.CLEAR, fill: 'ECFDF5', color: 'auto' } : undefined,
      margins: { top: 45, bottom: 45, left: 90, right: 90 },
      children: [
        new Paragraph({
          spacing: { before: 0, after: 0 },
          children: [
            new TextRun({
              text: `${key}. `,
              font: FONT_FAMILY,
              size: BODY_SIZE,
              bold: true,
              color: isCorrect ? '047857' : '0369A1',
            }),
            ...buildLineRuns(options[key], textStyle({ bold: isCorrect })),
          ],
        }),
      ],
    });
  };

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({ children: [buildCell('A'), buildCell('B')] }),
      new TableRow({ children: [buildCell('C'), buildCell('D')] }),
    ],
  });
}

function makeDottedLines(count: number, indentLeft = 200): Paragraph[] {
  const dots = '..............................................................................................................';
  return Array.from({ length: count }).map(
    () =>
      new Paragraph({
        indent: { left: indentLeft },
        spacing: { before: 30, after: 60 },
        children: [
          new TextRun({
            text: dots,
            font: FONT_FAMILY,
            size: BODY_SIZE,
            color: '94A3B8',
          }),
        ],
      }),
  );
}

function makeAnswerCalloutBox(lines: Array<{ prefix?: string; text: string; bold?: boolean }>): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { type: ShadingType.CLEAR, fill: 'ECFDF5', color: 'auto' },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 4, color: 'A7F3D0' },
              bottom: { style: BorderStyle.SINGLE, size: 4, color: 'A7F3D0' },
              left: { style: BorderStyle.SINGLE, size: 4, color: 'A7F3D0' },
              right: { style: BorderStyle.SINGLE, size: 4, color: 'A7F3D0' },
            },
            margins: { top: 70, bottom: 70, left: 120, right: 120 },
            children: lines.map((line) =>
              makeRichPara(line.text, {
                prefixBold: line.prefix,
                prefixColor: '065F46',
                style: {
                  size: SMALL_SIZE,
                  bold: line.bold,
                  color: '064E3B',
                },
                spacingBefore: 10,
                spacingAfter: 30,
              }),
            ),
          }),
        ],
      }),
    ],
  });
}

function makeSpacer(after = 80): Paragraph {
  return new Paragraph({ spacing: { before: 0, after }, children: [] });
}

function makeExamHeader(exam: ExamData, opts: DocxExportOptions): Array<Paragraph | Table> {
  const timeMin = exam.grade === 5 ? 40 : exam.timeMinutes;
  const nameLine = opts.studentName?.trim()
    ? `Họ và tên: ${opts.studentName.trim()}`
    : 'Họ và tên: ....................................................';
  const classLine = opts.studentClass?.trim()
    ? `Lớp: ${opts.studentClass.trim()}`
    : `Lớp: ${exam.grade}.........`;

  const headerTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 45, type: WidthType.PERCENTAGE },
            borders: LIGHT_CELL_BORDERS,
            margins: { top: 80, bottom: 80, left: 110, right: 110 },
            children: [
              new Paragraph({
                spacing: { before: 0, after: 30 },
                children: [
                  new TextRun({
                    text: 'CHƯƠNG TRÌNH KẾT NỐI TRI THỨC',
                    font: FONT_FAMILY,
                    size: SMALL_SIZE,
                    bold: true,
                    color: '0369A1',
                  }),
                ],
              }),
              new Paragraph({
                spacing: { before: 0, after: 40 },
                children: [
                  new TextRun({
                    text:
                      exam.examCategory === 'comprehensive_hk1'
                        ? `Môn: Toán Lớp ${exam.grade} · Tổng hợp Tuần 1 – 18 (40-30-30)`
                        : `Môn: Toán Lớp ${exam.grade} · Tuần ${exam.week}${exam.level === 'advanced' ? ' (Nâng cao)' : ''}`,
                    font: FONT_FAMILY,
                    size: SMALL_SIZE,
                    bold: true,
                  }),
                ],
              }),
              new Paragraph({
                spacing: { before: 20, after: 20 },
                children: [new TextRun({ text: nameLine, font: FONT_FAMILY, size: BODY_SIZE })],
              }),
              new Paragraph({
                spacing: { before: 0, after: 0 },
                children: [new TextRun({ text: classLine, font: FONT_FAMILY, size: BODY_SIZE })],
              }),
            ],
          }),
          new TableCell({
            width: { size: 55, type: WidthType.PERCENTAGE },
            borders: LIGHT_CELL_BORDERS,
            shading: { type: ShadingType.CLEAR, fill: 'F8FAFC', color: 'auto' },
            margins: { top: 80, bottom: 80, left: 110, right: 110 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 40 },
                children: [
                  new TextRun({
                    text: exam.title,
                    font: FONT_FAMILY,
                    size: TITLE_SIZE,
                    bold: true,
                    color: '0F172A',
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 30 },
                children: [
                  new TextRun({
                    text: exam.subtitle,
                    font: FONT_FAMILY,
                    size: SMALL_SIZE,
                    italics: true,
                    color: '475569',
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 20, after: 0 },
                children: [
                  new TextRun({
                    text: `Thời gian làm bài: ${timeMin} phút · Thang điểm: 10,0 · ${exam.variantLabel || 'Đề luyện tập'}`,
                    font: FONT_FAMILY,
                    size: SMALL_SIZE,
                    bold: true,
                    color: '334155',
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });

  const blocks: Array<Paragraph | Table> = [headerTable, makeSpacer(120)];
  if (opts.includeAnswerKey) {
    blocks.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 120 },
        children: [
          new TextRun({
            text: 'ĐÁP ÁN & HƯỚNG DẪN CHẤM CHI TIẾT',
            font: FONT_FAMILY,
            size: HEADING_SIZE,
            bold: true,
            color: '047857',
          }),
        ],
      }),
    );
  }
  return blocks;
}

function buildGrade5Body(
  exam: Grade5Exam,
  assetMap: Map<string, RenderedDiagramAsset>,
  includeAnswerKey: boolean,
): Array<Paragraph | Table> {
  const items: Array<Paragraph | Table> = [];

  if (includeAnswerKey) {
    items.push(
      new Paragraph({
        spacing: { before: 40, after: 60 },
        children: [
          new TextRun({
            text: 'Bảng đáp án nhanh phần Trắc nghiệm (4,0 điểm):',
            font: FONT_FAMILY,
            size: BODY_SIZE,
            bold: true,
            color: '065F46',
          }),
        ],
      }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: exam.multipleChoice.map(
              (q) =>
                new TableCell({
                  borders: LIGHT_CELL_BORDERS,
                  shading: { type: ShadingType.CLEAR, fill: 'D1FAE5', color: 'auto' },
                  margins: { top: 40, bottom: 40, left: 40, right: 40 },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      spacing: { before: 0, after: 0 },
                      children: [
                        new TextRun({
                          text: `Câu ${q.id}`,
                          font: FONT_FAMILY,
                          size: SMALL_SIZE,
                          bold: true,
                        }),
                      ],
                    }),
                  ],
                }),
            ),
          }),
          new TableRow({
            children: exam.multipleChoice.map(
              (q) =>
                new TableCell({
                  borders: LIGHT_CELL_BORDERS,
                  margins: { top: 40, bottom: 40, left: 40, right: 40 },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      spacing: { before: 0, after: 0 },
                      children: [
                        new TextRun({
                          text: q.correctOption,
                          font: FONT_FAMILY,
                          size: BODY_SIZE,
                          bold: true,
                          color: '047857',
                        }),
                      ],
                    }),
                  ],
                }),
            ),
          }),
        ],
      }),
      makeSpacer(120),
    );
  }

  // I. Trắc nghiệm
  items.push(
    makeSectionBanner(
      'I. PHẦN TRẮC NGHIỆM (4 điểm)',
      'Khoanh vào chữ cái đặt trước câu trả lời đúng hoặc làm theo yêu cầu:',
    ),
    makeSpacer(80),
  );

  for (const q of exam.multipleChoice) {
    items.push(
      makeRichPara(q.question, {
        prefixBold: `Câu ${q.id} (${formatScoreVi(q.points || 0.5)} điểm${cognitiveSuffix(q.cognitiveLevel)}): `,
        prefixColor: '9D174D',
        spacingBefore: 60,
        spacingAfter: 40,
      }),
    );
    const svgPara = makeSvgParagraph(q.svg, assetMap);
    if (svgPara) items.push(svgPara);

    items.push(makeMcqOptionsTable(q.options, q.correctOption, includeAnswerKey));

    if (includeAnswerKey) {
      items.push(
        makeSpacer(40),
        makeAnswerCalloutBox([
          { prefix: `Đáp án đúng: ${q.correctOption}. `, text: q.explanation },
        ]),
      );
    }
    items.push(makeSpacer(80));
  }

  // II. Tự luận
  items.push(
    makeSectionBanner(
      'II. PHẦN TỰ LUẬN (6 điểm)',
      includeAnswerKey
        ? 'Hướng dẫn chấm và đáp số chuẩn:'
        : 'Trình bày bài giải và ghi đáp số vào chỗ chấm:',
    ),
    makeSpacer(80),
  );

  // Câu 1
  items.push(
    makeRichPara(exam.essay.q1.prompt, {
      prefixBold: `Câu 1 (1 điểm${cognitiveSuffix(exam.essay.q1.cognitiveLevel)}): `,
      prefixColor: '9D174D',
      spacingBefore: 40,
      spacingAfter: 60,
    }),
  );
  const q1Svg = makeSvgParagraph(exam.essay.q1.svg, assetMap);
  if (q1Svg) items.push(q1Svg);

  const q1Pairs = [
    exam.essay.q1.items.slice(0, 2),
    exam.essay.q1.items.slice(2, 4),
  ].filter((row) => row.length > 0);
  items.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: q1Pairs.map(
        (pair) =>
          new TableRow({
            children: [0, 1].map((colIdx) => {
              const item = pair[colIdx];
              if (!item) {
                return new TableCell({
                  width: { size: 50, type: WidthType.PERCENTAGE },
                  borders: NO_CELL_BORDERS,
                  children: [new Paragraph({ children: [] })],
                });
              }
              const unitSuffix = item.unit ? ` ${item.unit}` : '';
              return new TableCell({
                width: { size: 50, type: WidthType.PERCENTAGE },
                borders: DASHED_CELL_BORDERS,
                margins: { top: 70, bottom: 70, left: 100, right: 100 },
                children: [
                  new Paragraph({
                    spacing: { before: 0, after: 0 },
                    children: [
                      new TextRun({
                        text: `${item.label}) `,
                        font: FONT_FAMILY,
                        size: BODY_SIZE,
                        bold: true,
                        color: '0369A1',
                      }),
                      ...buildLineRuns(item.prompt, textStyle()),
                      ...(includeAnswerKey
                        ? [
                            new TextRun({
                              text: '  →  ',
                              font: FONT_FAMILY,
                              size: BODY_SIZE,
                              bold: true,
                              color: '047857',
                            }),
                            ...buildLineRuns(`${item.answer}${unitSuffix}`, textStyle({ bold: true, color: '047857' })),
                          ]
                        : [
                            new TextRun({
                              text: `  ................${unitSuffix}`,
                              font: FONT_FAMILY,
                              size: BODY_SIZE,
                            }),
                          ]),
                    ],
                  }),
                ],
              });
            }),
          }),
      ),
    }),
    makeSpacer(120),
  );

  // Câu 2
  items.push(
    makeRichPara('', {
      prefixBold: 'Câu 2 (2 điểm):',
      prefixColor: '9D174D',
      spacingBefore: 40,
      spacingAfter: 40,
    }),
    makeRichPara(exam.essay.q2.partA.prompt, {
      prefixBold: `a. Đặt tính rồi tính (1 điểm${cognitiveSuffix(exam.essay.q2.partA.cognitiveLevel)}): `,
      spacingBefore: 20,
      spacingAfter: 50,
    }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: exam.essay.q2.partA.items.map(
            (it) =>
              new TableCell({
                width: { size: 50, type: WidthType.PERCENTAGE },
                borders: LIGHT_CELL_BORDERS,
                margins: { top: 80, bottom: 80, left: 100, right: 100 },
                children: [
                  makeRichPara(it.expression, {
                    style: { bold: true, color: '0C4A6E' },
                    spacingBefore: 0,
                    spacingAfter: 60,
                  }),
                  ...(includeAnswerKey
                    ? [
                        makeRichPara(it.result, {
                          prefixBold: 'Kết quả = ',
                          prefixColor: '065F46',
                          style: { bold: true, color: '065F46' },
                          spacingBefore: 0,
                          spacingAfter: 40,
                        }),
                        makeRichPara(it.stepsNote, {
                          style: { size: SMALL_SIZE, color: '334155' },
                          spacingBefore: 0,
                          spacingAfter: 0,
                        }),
                      ]
                    : [
                        ...makeDottedLines(3, 0),
                        makeRichPara('Kết quả = .............................', {
                          style: { bold: true },
                          spacingBefore: 40,
                          spacingAfter: 0,
                        }),
                      ]),
                ],
              }),
          ),
        }),
      ],
    }),
    makeSpacer(80),
    makeRichPara(exam.essay.q2.partB.prompt, {
      prefixBold: `b. Tính bằng cách thuận tiện (1 điểm${cognitiveSuffix(exam.essay.q2.partB.cognitiveLevel)}): `,
      spacingBefore: 20,
      spacingAfter: 50,
    }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: exam.essay.q2.partB.items.map(
            (it) =>
              new TableCell({
                width: { size: 50, type: WidthType.PERCENTAGE },
                borders: LIGHT_CELL_BORDERS,
                margins: { top: 80, bottom: 80, left: 100, right: 100 },
                children: [
                  makeRichPara(it.expression, {
                    style: { bold: true, color: '0C4A6E' },
                    spacingBefore: 0,
                    spacingAfter: 60,
                  }),
                  ...(includeAnswerKey
                    ? [
                        ...it.solutionSteps.map((st) =>
                          makeRichPara(`= ${st}`, {
                            style: { size: SMALL_SIZE },
                            spacingBefore: 10,
                            spacingAfter: 20,
                          }),
                        ),
                        makeRichPara(it.result, {
                          prefixBold: 'Kết quả = ',
                          prefixColor: '065F46',
                          style: { bold: true, color: '065F46' },
                          spacingBefore: 20,
                          spacingAfter: 0,
                        }),
                      ]
                    : [
                        ...makeDottedLines(3, 0),
                        makeRichPara('Kết quả = .............................', {
                          style: { bold: true },
                          spacingBefore: 40,
                          spacingAfter: 0,
                        }),
                      ]),
                ],
              }),
          ),
        }),
      ],
    }),
    makeSpacer(120),
  );

  // Câu 3
  items.push(
    makeRichPara(exam.essay.q3.prompt, {
      prefixBold: `Câu 3 (1 điểm${cognitiveSuffix(exam.essay.q3.cognitiveLevel)}): `,
      prefixColor: '9D174D',
      spacingBefore: 40,
      spacingAfter: 60,
    }),
  );

  if (exam.essay.q3.tableData && exam.essay.q3.tableData.headers.length > 0) {
    items.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: exam.essay.q3.tableData.headers.map(
              (h) =>
                new TableCell({
                  borders: LIGHT_CELL_BORDERS,
                  shading: { type: ShadingType.CLEAR, fill: 'E0F2FE', color: 'auto' },
                  margins: { top: 55, bottom: 55, left: 80, right: 80 },
                  children: [
                    makeRichPara(h, {
                      style: { size: SMALL_SIZE, bold: true },
                      spacingBefore: 0,
                      spacingAfter: 0,
                    }),
                  ],
                }),
            ),
          }),
          ...exam.essay.q3.tableData.rows.map(
            (row) =>
              new TableRow({
                children: row.map(
                  (cell) =>
                    new TableCell({
                      borders: LIGHT_CELL_BORDERS,
                      margins: { top: 50, bottom: 50, left: 80, right: 80 },
                      children: [
                        makeRichPara(cell, {
                          style: { size: SMALL_SIZE },
                          spacingBefore: 0,
                          spacingAfter: 0,
                        }),
                      ],
                    }),
                ),
              }),
          ),
        ],
      }),
      makeSpacer(60),
    );
  }

  const q3Svg = makeSvgParagraph(exam.essay.q3.svg, assetMap);
  if (q3Svg) items.push(q3Svg);

  for (const item of exam.essay.q3.items) {
    items.push(
      makeRichPara(item.prompt, {
        prefixBold: `${item.label}) `,
        prefixColor: '0369A1',
        spacingBefore: 30,
        spacingAfter: 30,
      }),
    );
    if (includeAnswerKey) {
      items.push(
        makeAnswerCalloutBox([
          ...item.solutionSteps.map((s) => ({ text: `• ${s}` })),
          { prefix: `Đáp số ${item.label}): `, text: `${item.answer} (0,5đ)`, bold: true },
        ]),
        makeSpacer(50),
      );
    } else {
      items.push(...makeDottedLines(2));
    }
  }
  items.push(makeSpacer(80));

  // Câu 4
  items.push(
    makeRichPara(exam.essay.q4.prompt, {
      prefixBold: `Câu 4 (1,5 điểm${cognitiveSuffix(exam.essay.q4.cognitiveLevel)}): `,
      prefixColor: '9D174D',
      spacingBefore: 40,
      spacingAfter: 60,
    }),
  );
  const q4Svg = makeSvgParagraph(exam.essay.q4.svg, assetMap);
  if (q4Svg) items.push(q4Svg);

  if (includeAnswerKey) {
    items.push(
      makeAnswerCalloutBox([
        ...exam.essay.q4.solutionSteps.map((s) => ({ text: s })),
        { prefix: 'Đáp số: ', text: exam.essay.q4.finalAnswer, bold: true },
        ...exam.essay.q4.rubric.map((r) => ({ text: `• Thang điểm: ${r}` })),
      ]),
    );
  } else {
    items.push(
      ...makeDottedLines(5),
      makeRichPara('Đáp số: ...............................................', {
        alignment: AlignmentType.RIGHT,
        style: { bold: true },
        spacingBefore: 20,
        spacingAfter: 80,
      }),
    );
  }
  items.push(makeSpacer(80));

  // Câu 5
  items.push(
    makeRichPara(exam.essay.q5.prompt, {
      prefixBold: exam.essay.q5.cognitiveLevel
        ? `Câu 5 (0,5 điểm${cognitiveSuffix(exam.essay.q5.cognitiveLevel)}): `
        : 'Câu 5 (0,5 điểm · Vận dụng cao): ',
      prefixColor: '9D174D',
      spacingBefore: 40,
      spacingAfter: 60,
    }),
  );
  const q5Svg = makeSvgParagraph(exam.essay.q5.svg, assetMap);
  if (q5Svg) items.push(q5Svg);

  if (includeAnswerKey) {
    items.push(
      makeAnswerCalloutBox([
        ...exam.essay.q5.solutionSteps.map((s) => ({ text: s })),
        { prefix: 'Đáp số: ', text: exam.essay.q5.finalAnswer, bold: true },
        ...exam.essay.q5.rubric.map((r) => ({ text: `• Thang điểm: ${r}` })),
      ]),
    );
  } else {
    items.push(
      ...makeDottedLines(4),
      makeRichPara('Đáp số: ...............................................', {
        alignment: AlignmentType.RIGHT,
        style: { bold: true },
        spacingBefore: 20,
        spacingAfter: 80,
      }),
    );
  }

  return items;
}

function buildGrade7Body(
  exam: Grade7Exam,
  assetMap: Map<string, RenderedDiagramAsset>,
  includeAnswerKey: boolean,
): Array<Paragraph | Table> {
  const items: Array<Paragraph | Table> = [];

  if (includeAnswerKey) {
    items.push(
      new Paragraph({
        spacing: { before: 40, after: 60 },
        children: [
          new TextRun({
            text: 'Bảng đáp án nhanh Phần 1 (12 câu):',
            font: FONT_FAMILY,
            size: BODY_SIZE,
            bold: true,
            color: '065F46',
          }),
        ],
      }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: exam.part1MultipleChoice.map(
              (q) =>
                new TableCell({
                  borders: LIGHT_CELL_BORDERS,
                  shading: { type: ShadingType.CLEAR, fill: 'D1FAE5', color: 'auto' },
                  margins: { top: 35, bottom: 35, left: 25, right: 25 },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      spacing: { before: 0, after: 0 },
                      children: [
                        new TextRun({
                          text: `C${q.id}`,
                          font: FONT_FAMILY,
                          size: 18,
                          bold: true,
                        }),
                      ],
                    }),
                  ],
                }),
            ),
          }),
          new TableRow({
            children: exam.part1MultipleChoice.map(
              (q) =>
                new TableCell({
                  borders: LIGHT_CELL_BORDERS,
                  margins: { top: 35, bottom: 35, left: 25, right: 25 },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      spacing: { before: 0, after: 0 },
                      children: [
                        new TextRun({
                          text: q.correctOption,
                          font: FONT_FAMILY,
                          size: SMALL_SIZE,
                          bold: true,
                          color: '047857',
                        }),
                      ],
                    }),
                  ],
                }),
            ),
          }),
        ],
      }),
      makeSpacer(120),
    );
  }

  // A. TRẮC NGHIỆM
  items.push(makeSectionBanner('A. TRẮC NGHIỆM (7,0 điểm)'), makeSpacer(80));

  // Phần 1
  items.push(
    makeRichPara(
      'Trong mỗi câu hỏi từ câu 1 đến câu 12, hãy chọn phương án đúng duy nhất (mỗi câu đúng được 0,25 điểm).',
      {
        prefixBold: 'Phần 1. (3,0 điểm) Câu trắc nghiệm nhiều phương án lựa chọn. ',
        style: { italics: true },
        spacingBefore: 20,
        spacingAfter: 80,
      },
    ),
  );

  for (const q of exam.part1MultipleChoice) {
    items.push(
      makeRichPara(q.question, {
        prefixBold: `Câu ${q.id} (${formatScoreVi(q.points || 0.25)} điểm${cognitiveSuffix(q.cognitiveLevel)}): `,
        prefixColor: '9D174D',
        spacingBefore: 50,
        spacingAfter: 35,
      }),
    );
    const svgPara = makeSvgParagraph(q.svg, assetMap);
    if (svgPara) items.push(svgPara);

    items.push(makeMcqOptionsTable(q.options, q.correctOption, includeAnswerKey));

    if (includeAnswerKey) {
      items.push(
        makeSpacer(35),
        makeAnswerCalloutBox([
          { prefix: `Đáp án đúng: ${q.correctOption}. `, text: q.explanation },
        ]),
      );
    }
    items.push(makeSpacer(70));
  }

  // Phần 2 - Đúng / Sai
  items.push(
    makeRichPara(
      'Trong câu 13, 14, hãy đánh dấu X vào cột Đúng hoặc Sai cho mỗi ý a), b), c), d) (mỗi ý đúng được 0,25 điểm).',
      {
        prefixBold: 'Phần 2. (2,0 điểm) Câu trắc nghiệm đúng sai. ',
        style: { italics: true },
        spacingBefore: 60,
        spacingAfter: 80,
      },
    ),
  );

  for (const tfQ of exam.part2TrueFalse) {
    items.push(
      makeRichPara(tfQ.stem, {
        prefixBold: `Câu ${tfQ.id} (1,0 điểm): `,
        prefixColor: '9D174D',
        spacingBefore: 40,
        spacingAfter: 50,
      }),
    );
    const tfSvg = makeSvgParagraph(tfQ.svg, assetMap);
    if (tfSvg) items.push(tfSvg);

    const tfRows: TableRow[] = [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 8, type: WidthType.PERCENTAGE },
            borders: LIGHT_CELL_BORDERS,
            shading: { type: ShadingType.CLEAR, fill: 'E0F2FE', color: 'auto' },
            margins: { top: 50, bottom: 50, left: 60, right: 60 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 0 },
                children: [new TextRun({ text: 'Ý', font: FONT_FAMILY, size: SMALL_SIZE, bold: true })],
              }),
            ],
          }),
          new TableCell({
            width: { size: 68, type: WidthType.PERCENTAGE },
            borders: LIGHT_CELL_BORDERS,
            shading: { type: ShadingType.CLEAR, fill: 'E0F2FE', color: 'auto' },
            margins: { top: 50, bottom: 50, left: 80, right: 80 },
            children: [
              new Paragraph({
                spacing: { before: 0, after: 0 },
                children: [
                  new TextRun({ text: 'Khẳng định', font: FONT_FAMILY, size: SMALL_SIZE, bold: true }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 12, type: WidthType.PERCENTAGE },
            borders: LIGHT_CELL_BORDERS,
            shading: { type: ShadingType.CLEAR, fill: 'E0F2FE', color: 'auto' },
            margins: { top: 50, bottom: 50, left: 60, right: 60 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 0 },
                children: [new TextRun({ text: 'Đúng', font: FONT_FAMILY, size: SMALL_SIZE, bold: true })],
              }),
            ],
          }),
          new TableCell({
            width: { size: 12, type: WidthType.PERCENTAGE },
            borders: LIGHT_CELL_BORDERS,
            shading: { type: ShadingType.CLEAR, fill: 'E0F2FE', color: 'auto' },
            margins: { top: 50, bottom: 50, left: 60, right: 60 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 0 },
                children: [new TextRun({ text: 'Sai', font: FONT_FAMILY, size: SMALL_SIZE, bold: true })],
              }),
            ],
          }),
        ],
      }),
    ];

    for (const stmt of tfQ.statements) {
      tfRows.push(
        new TableRow({
          children: [
            new TableCell({
              borders: LIGHT_CELL_BORDERS,
              margins: { top: 55, bottom: 55, left: 60, right: 60 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  spacing: { before: 0, after: 0 },
                  children: [
                    new TextRun({
                      text: `${stmt.label})`,
                      font: FONT_FAMILY,
                      size: BODY_SIZE,
                      bold: true,
                      color: '0369A1',
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              borders: LIGHT_CELL_BORDERS,
              margins: { top: 55, bottom: 55, left: 80, right: 80 },
              children: [
                makeRichPara(
                  stmt.cognitiveLevel
                    ? `${stmt.text} (${cognitiveSuffix(stmt.cognitiveLevel).replace(' · ', '')})`
                    : stmt.text,
                  {
                    spacingBefore: 0,
                    spacingAfter: 0,
                  },
                ),
              ],
            }),
            new TableCell({
              borders: LIGHT_CELL_BORDERS,
              margins: { top: 55, bottom: 55, left: 60, right: 60 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  spacing: { before: 0, after: 0 },
                  children: [
                    new TextRun({
                      text: includeAnswerKey ? (stmt.isTrue ? 'X' : '') : '☐',
                      font: FONT_FAMILY,
                      size: BODY_SIZE,
                      bold: includeAnswerKey && stmt.isTrue,
                      color: includeAnswerKey && stmt.isTrue ? '047857' : '475569',
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              borders: LIGHT_CELL_BORDERS,
              margins: { top: 55, bottom: 55, left: 60, right: 60 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  spacing: { before: 0, after: 0 },
                  children: [
                    new TextRun({
                      text: includeAnswerKey ? (!stmt.isTrue ? 'X' : '') : '☐',
                      font: FONT_FAMILY,
                      size: BODY_SIZE,
                      bold: includeAnswerKey && !stmt.isTrue,
                      color: includeAnswerKey && !stmt.isTrue ? '047857' : '475569',
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      );

      if (includeAnswerKey) {
        tfRows.push(
          new TableRow({
            children: [
              new TableCell({
                columnSpan: 4,
                borders: LIGHT_CELL_BORDERS,
                shading: { type: ShadingType.CLEAR, fill: 'ECFDF5', color: 'auto' },
                margins: { top: 35, bottom: 35, left: 80, right: 80 },
                children: [
                  makeRichPara(stmt.explanation, {
                    prefixBold: `${stmt.isTrue ? 'Đúng' : 'Sai'}: `,
                    prefixColor: '065F46',
                    style: { size: SMALL_SIZE, color: '064E3B' },
                    spacingBefore: 0,
                    spacingAfter: 0,
                  }),
                ],
              }),
            ],
          }),
        );
      }
    }

    items.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: tfRows,
      }),
      makeSpacer(100),
    );
  }

  // Phần 3 - Trả lời ngắn
  items.push(
    makeRichPara(
      'Trong các câu từ 15 đến 18, hãy viết câu trả lời / đáp án vào bài làm mà không cần trình bày lời giải chi tiết (mỗi câu đúng được 0,5 điểm).',
      {
        prefixBold: 'Phần 3. (2,0 điểm) Câu hỏi trắc nghiệm trả lời ngắn. ',
        style: { italics: true },
        spacingBefore: 60,
        spacingAfter: 80,
      },
    ),
  );

  for (const sa of exam.part3ShortAnswer) {
    items.push(
      makeRichPara(sa.question, {
        prefixBold: `Câu ${sa.id} (${formatScoreVi(sa.points || 0.5)} điểm${cognitiveSuffix(sa.cognitiveLevel)}): `,
        prefixColor: '9D174D',
        spacingBefore: 40,
        spacingAfter: 35,
      }),
    );
    const saSvg = makeSvgParagraph(sa.svg, assetMap);
    if (saSvg) items.push(saSvg);

    if (includeAnswerKey) {
      items.push(
        makeAnswerCalloutBox([
          { prefix: 'Đáp án: ', text: sa.displayAnswer, bold: true },
          { prefix: 'Giải thích: ', text: sa.explanation },
        ]),
        makeSpacer(60),
      );
    } else {
      items.push(
        makeRichPara('Đáp án: ...........................................................', {
          indentLeft: 200,
          style: { bold: true },
          spacingBefore: 20,
          spacingAfter: 70,
        }),
      );
    }
  }

  // B. TỰ LUẬN
  items.push(
    makeSectionBanner(
      'B. TỰ LUẬN (3,0 điểm)',
      includeAnswerKey
        ? 'Hướng dẫn giải chi tiết và thang điểm:'
        : 'Trình bày lời giải chi tiết từ Bài 1 đến Bài 3:',
    ),
    makeSpacer(80),
  );

  // Bài 1
  items.push(
    makeRichPara(exam.part4Essay.bai1.stem, {
      prefixBold: 'Bài 1 (1,0 điểm): ',
      prefixColor: '9D174D',
      spacingBefore: 40,
      spacingAfter: 50,
    }),
  );

  for (const part of exam.part4Essay.bai1.parts) {
    items.push(
      makeRichPara(`${part.prompt} (${formatScoreVi(part.points || 0.5)}đ${cognitiveSuffix(part.cognitiveLevel)})`, {
        prefixBold: `${part.label}) `,
        prefixColor: '0369A1',
        indentLeft: 180,
        spacingBefore: 20,
        spacingAfter: 35,
      }),
    );
    if (includeAnswerKey) {
      items.push(
        makeAnswerCalloutBox([
          ...part.solutionSteps.map((s) => ({ text: s })),
          { prefix: `Kết quả ${part.label} = `, text: part.result, bold: true },
        ]),
        makeSpacer(50),
      );
    } else {
      items.push(...makeDottedLines(4));
    }
  }
  items.push(makeSpacer(80));

  // Bài 2
  items.push(
    makeRichPara(exam.part4Essay.bai2.stem, {
      prefixBold: 'Bài 2 (1,0 điểm): ',
      prefixColor: '9D174D',
      spacingBefore: 40,
      spacingAfter: 50,
    }),
  );
  const bai2Svg = makeSvgParagraph(exam.part4Essay.bai2.svg, assetMap);
  if (bai2Svg) items.push(bai2Svg);

  for (const part of exam.part4Essay.bai2.parts) {
    items.push(
      makeRichPara(`${part.prompt} (${formatScoreVi(part.points || 0.5)}đ${cognitiveSuffix(part.cognitiveLevel)})`, {
        prefixBold: `${part.label}) `,
        prefixColor: '0369A1',
        indentLeft: 180,
        spacingBefore: 20,
        spacingAfter: 35,
      }),
    );
    if (includeAnswerKey) {
      items.push(
        makeAnswerCalloutBox([
          ...part.solutionSteps.map((s) => ({ text: s })),
          { prefix: 'Kết luận: ', text: part.finalConclusion, bold: true },
        ]),
        makeSpacer(50),
      );
    } else {
      items.push(...makeDottedLines(4));
    }
  }
  items.push(makeSpacer(80));

  // Bài 3
  items.push(
    makeRichPara(exam.part4Essay.bai3.stem, {
      prefixBold: `Bài 3 (1,0 điểm${cognitiveSuffix(exam.part4Essay.bai3.cognitiveLevel)}): `,
      prefixColor: '9D174D',
      spacingBefore: 40,
      spacingAfter: 50,
    }),
  );
  const bai3Svg = makeSvgParagraph(exam.part4Essay.bai3.svg, assetMap);
  if (bai3Svg) items.push(bai3Svg);

  if (includeAnswerKey) {
    items.push(
      makeAnswerCalloutBox([
        ...exam.part4Essay.bai3.solutionSteps.map((s) => ({ text: s })),
        { prefix: 'Đáp số: ', text: exam.part4Essay.bai3.finalAnswer, bold: true },
        ...exam.part4Essay.bai3.rubric.map((r) => ({ text: `• Thang điểm: ${r}` })),
      ]),
    );
  } else {
    items.push(...makeDottedLines(5));
    if (exam.part4Essay.bai3.conclusionPrompts.length > 0) {
      for (const cp of exam.part4Essay.bai3.conclusionPrompts) {
        items.push(
          makeRichPara(`${cp.label} ........................................`, {
            indentLeft: 200,
            style: { bold: true },
            spacingBefore: 15,
            spacingAfter: 35,
          }),
        );
      }
    } else {
      items.push(
        makeRichPara('Đáp số: ...............................................', {
          alignment: AlignmentType.RIGHT,
          style: { bold: true },
          spacingBefore: 20,
          spacingAfter: 60,
        }),
      );
    }
  }

  return items;
}

export async function buildExamDocxDocument(
  exam: ExamData,
  options: DocxExportOptions = {},
): Promise<Document> {
  const uniqueSvgs = collectAllSvgs(exam);
  const assetEntries = await Promise.all(
    uniqueSvgs.map(async (svg) => {
      const asset = await renderSvgToDocxAsset(svg);
      return asset ? ([svg, asset] as const) : null;
    }),
  );
  const assetMap = new Map<string, RenderedDiagramAsset>();
  for (const entry of assetEntries) {
    if (entry) assetMap.set(entry[0], entry[1]);
  }

  const includeAnswerKey = Boolean(options.includeAnswerKey);
  const children: Array<Paragraph | Table> = [
    ...makeExamHeader(exam, options),
    ...(exam.grade === 5
      ? buildGrade5Body(exam, assetMap, includeAnswerKey)
      : buildGrade7Body(exam, assetMap, includeAnswerKey)),
  ];

  const section: ISectionOptions = {
    properties: {
      page: {
        size: {
          width: 11906, // A4 width (210mm) in twips
          height: 16838, // A4 height (297mm) in twips
        },
        margin: {
          top: 960,
          bottom: 960,
          left: 1100,
          right: 960,
        },
      },
    },
    children,
  };

  return new Document({
    creator: 'Hệ thống Luyện Đề Toán Kết Nối Tri Thức',
    title: exam.title,
    description: exam.subtitle,
    sections: [section],
  });
}

export async function downloadExamAsDocx(
  exam: ExamData,
  options: DocxExportOptions = {},
): Promise<void> {
  const doc = await buildExamDocxDocument(exam, options);
  const blob = await Packer.toBlob(doc);

  const suffix = options.includeAnswerKey ? '_DapAn' : '';
  let filename: string;
  if (exam.examCategory === 'comprehensive_hk1') {
    filename = `Toan_Lop${exam.grade}_TongHop_Tuan1_18_De${exam.reviewNumber || 1}${suffix}.docx`;
  } else {
    const variantTag = exam.variantLabel?.includes('Đề số 2') ? 'De2' : 'De1';
    const levelTag = exam.level === 'advanced' ? 'NangCao' : 'ChuanSGK';
    filename = `Toan_Lop${exam.grade}_Tuan${exam.week}_${variantTag}_${levelTag}${suffix}.docx`;
  }

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
