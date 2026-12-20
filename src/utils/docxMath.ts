import {
  Math,
  MathFraction,
  MathRadical,
  MathRun,
  MathSubScript,
  MathSuperScript,
  TextRun,
  type MathComponent,
} from 'docx';
import { MathAccent, MathBar } from 'docx/math';

export interface DocxTextStyle {
  font?: string;
  size?: number;
  bold?: boolean;
  italics?: boolean;
  color?: string;
}

const SYMBOL_MAP: Array<[RegExp, string]> = [
  [/\\triangle/g, '△'],
  [/\\perp/g, '⊥'],
  [/\\parallel/g, '∥'],
  [/\\approx/g, '≈'],
  [/\\leq?/g, '≤'],
  [/\\geq?/g, '≥'],
  [/\\neq?/g, '≠'],
  [/\\cdot/g, '·'],
  [/\\times/g, '×'],
  [/\\div/g, ':'],
  [/\\pm/g, '±'],
  [/\\in\b/g, '∈'],
  [/\\notin\b/g, '∉'],
  [/\\subset\b/g, '⊂'],
  [/\\mathbb\{N\}/g, 'ℕ'],
  [/\\mathbb\{Z\}/g, 'ℤ'],
  [/\\mathbb\{Q\}/g, 'ℚ'],
  [/\\mathbb\{R\}/g, 'ℝ'],
  [/\\pi\b/g, 'π'],
  [/\\alpha\b/g, 'α'],
  [/\\beta\b/g, 'β'],
  [/\\gamma\b/g, 'γ'],
  [/\\Delta\b/g, 'Δ'],
  [/\^\\circ/g, '°'],
  [/\\circ/g, '°'],
  [/\\text\{([^{}]+)\}/g, '$1'],
  [/\\mathrm\{([^{}]+)\}/g, '$1'],
  [/\\left\(/g, '('],
  [/\\right\)/g, ')'],
  [/\\left\[/g, '['],
  [/\\right\]/g, ']'],
  [/\\left\|/g, '|'],
  [/\\right\|/g, '|'],
  [/\\Rightarrow/g, '⇒'],
  [/\\rightarrow/g, '→'],
  [/\\dots/g, '…'],
  [/\\ldots/g, '…'],
  [/\\cdots/g, '⋯'],
  [/\\,/g, ' '],
  [/\\;/g, ' '],
  [/\\ /g, ' '],
];

export function cleanMathSymbolsForDocx(raw: string): string {
  let out = raw.replace(/\$\$([\s\S]*?)\$\$/g, '$1').replace(/\$([^$]+)\$/g, '$1');
  for (const [pattern, replacement] of SYMBOL_MAP) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

function readBracedGroup(str: string, startIdx: number): { content: string; endIdx: number } | null {
  if (str[startIdx] !== '{') return null;
  let depth = 0;
  for (let i = startIdx; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) {
        return { content: str.slice(startIdx + 1, i), endIdx: i };
      }
    }
  }
  return null;
}

type AstNode =
  | { kind: 'text'; text: string }
  | { kind: 'frac'; num: AstNode[]; den: AstNode[] }
  | { kind: 'sqrt'; inner: AstNode[] }
  | { kind: 'hat'; inner: AstNode[] }
  | { kind: 'bar'; inner: AstNode[] }
  | { kind: 'sup'; base: AstNode[]; exp: AstNode[]; uprightUnit?: boolean }
  | { kind: 'sub'; base: AstNode[]; sub: AstNode[] };

function parseMathAst(input: string): AstNode[] {
  const nodes: AstNode[] = [];
  let textBuffer = '';
  let i = 0;

  const flushText = () => {
    if (textBuffer) {
      nodes.push({ kind: 'text', text: textBuffer });
      textBuffer = '';
    }
  };

  const extractScriptBase = (isSup: boolean): { base: AstNode[]; uprightUnit: boolean } | null => {
    // 1. Parenthesized base in textBuffer or spanning nodes: (...)^{exp}
    if (textBuffer.endsWith(')')) {
      let depth = 0;
      let openIdx = -1;
      for (let k = textBuffer.length - 1; k >= 0; k--) {
        if (textBuffer[k] === ')') depth++;
        else if (textBuffer[k] === '(') {
          depth--;
          if (depth === 0) {
            openIdx = k;
            break;
          }
        }
      }
      if (openIdx >= 0) {
        const baseText = textBuffer.slice(openIdx);
        textBuffer = textBuffer.slice(0, openIdx);
        flushText();
        return { base: [{ kind: 'text', text: baseText }], uprightUnit: false };
      }
      // Look across previous nodes for matching '('
      for (let nIdx = nodes.length - 1; nIdx >= 0; nIdx--) {
        const candidate = nodes[nIdx];
        if (candidate.kind === 'text') {
          let localDepth = depth;
          for (let k = candidate.text.length - 1; k >= 0; k--) {
            if (candidate.text[k] === ')') localDepth++;
            else if (candidate.text[k] === '(') {
              localDepth--;
              if (localDepth === 0) {
                const prefix = candidate.text.slice(0, k);
                const firstSlice = candidate.text.slice(k);
                const captured: AstNode[] = [];
                if (firstSlice) captured.push({ kind: 'text', text: firstSlice });
                captured.push(...nodes.slice(nIdx + 1));
                if (textBuffer) captured.push({ kind: 'text', text: textBuffer });
                nodes.splice(nIdx);
                if (prefix) nodes.push({ kind: 'text', text: prefix });
                textBuffer = '';
                return { base: captured, uprightUnit: false };
              }
            }
          }
          depth = localDepth;
        }
      }
    }

    // 2. Unit suffix like cm^2, dm^3, m^2, km^2, ha^2 (only for superscripts)
    if (isSup) {
      const unitMatch = textBuffer.match(/(?:^|[\s0-9.,(])(km|hm|dam|dm|cm|mm|ha|m)$/);
      if (unitMatch) {
        const unit = unitMatch[1];
        textBuffer = textBuffer.slice(0, textBuffer.length - unit.length);
        flushText();
        return { base: [{ kind: 'text', text: unit }], uprightUnit: true };
      }
    }

    // 3. Trailing identifier / number token in textBuffer
    const tokenMatch = textBuffer.match(/([A-Za-z0-9πΔαβγ]+)$/);
    if (tokenMatch) {
      const token = tokenMatch[1];
      textBuffer = textBuffer.slice(0, textBuffer.length - token.length);
      flushText();
      return { base: [{ kind: 'text', text: token }], uprightUnit: false };
    }

    // 4. Immediately preceding AST node if textBuffer is empty
    if (!textBuffer && nodes.length > 0) {
      const prev = nodes.pop()!;
      return { base: [prev], uprightUnit: false };
    }

    return null;
  };

  while (i < input.length) {
    // 1. \frac{num}{den} or \dfrac{num}{den}
    if (input.startsWith('\\frac{', i) || input.startsWith('\\dfrac{', i)) {
      const braceStart = input.indexOf('{', i);
      const numGroup = readBracedGroup(input, braceStart);
      if (numGroup && input[numGroup.endIdx + 1] === '{') {
        const denGroup = readBracedGroup(input, numGroup.endIdx + 1);
        if (denGroup) {
          flushText();
          nodes.push({
            kind: 'frac',
            num: parseMathAst(numGroup.content),
            den: parseMathAst(denGroup.content),
          });
          i = denGroup.endIdx + 1;
          continue;
        }
      }
    }

    // 2. \sqrt{expr}
    if (input.startsWith('\\sqrt{', i)) {
      const group = readBracedGroup(input, i + 5);
      if (group) {
        flushText();
        nodes.push({ kind: 'sqrt', inner: parseMathAst(group.content) });
        i = group.endIdx + 1;
        continue;
      }
    }

    // 3. \widehat{ABC} or \hat{x}
    if (input.startsWith('\\widehat{', i) || input.startsWith('\\hat{', i)) {
      const braceStart = input.indexOf('{', i);
      const group = readBracedGroup(input, braceStart);
      if (group) {
        flushText();
        nodes.push({ kind: 'hat', inner: parseMathAst(group.content) });
        i = group.endIdx + 1;
        continue;
      }
    }

    // 4. \overline{AB}
    if (input.startsWith('\\overline{', i)) {
      const group = readBracedGroup(input, i + 9);
      if (group) {
        flushText();
        nodes.push({ kind: 'bar', inner: parseMathAst(group.content) });
        i = group.endIdx + 1;
        continue;
      }
    }

    // 5. Superscript ^{...} or ^x
    if (input[i] === '^') {
      let expContent: string | null = null;
      let nextIdx = i + 1;
      if (input[i + 1] === '{') {
        const group = readBracedGroup(input, i + 1);
        if (group) {
          expContent = group.content;
          nextIdx = group.endIdx + 1;
        }
      } else if (i + 1 < input.length && /[0-9a-zA-Z+\-n]/.test(input[i + 1])) {
        expContent = input[i + 1];
        nextIdx = i + 2;
      }

      if (expContent !== null) {
        const extracted = extractScriptBase(true);
        if (extracted) {
          nodes.push({
            kind: 'sup',
            base: extracted.base,
            exp: parseMathAst(expContent),
            uprightUnit: extracted.uprightUnit,
          });
          i = nextIdx;
          continue;
        }
      }
    }

    // 6. Subscript _{...} or _x
    if (input[i] === '_') {
      let subContent: string | null = null;
      let nextIdx = i + 1;
      if (input[i + 1] === '{') {
        const group = readBracedGroup(input, i + 1);
        if (group) {
          subContent = group.content;
          nextIdx = group.endIdx + 1;
        }
      } else if (i + 1 < input.length && /[0-9a-zA-Z]/.test(input[i + 1])) {
        subContent = input[i + 1];
        nextIdx = i + 2;
      }

      if (subContent !== null) {
        const extracted = extractScriptBase(false);
        if (extracted) {
          nodes.push({
            kind: 'sub',
            base: extracted.base,
            sub: parseMathAst(subContent),
          });
          i = nextIdx;
          continue;
        }
      }
    }

    textBuffer += input[i];
    i++;
  }

  flushText();
  return nodes;
}

function flattenAstText(nodes: AstNode[]): string {
  return nodes
    .map((n) => {
      switch (n.kind) {
        case 'text':
          return n.text;
        case 'frac':
          return `${flattenAstText(n.num)}/${flattenAstText(n.den)}`;
        case 'sqrt':
          return `√(${flattenAstText(n.inner)})`;
        case 'hat':
        case 'bar':
          return flattenAstText(n.inner);
        case 'sup':
          return `${flattenAstText(n.base)}^${flattenAstText(n.exp)}`;
        case 'sub':
          return `${flattenAstText(n.base)}_${flattenAstText(n.sub)}`;
      }
    })
    .join('');
}

function astNodesToMathComponents(nodes: AstNode[]): MathComponent[] {
  const out: MathComponent[] = [];
  for (const node of nodes) {
    switch (node.kind) {
      case 'text':
        if (node.text) {
          out.push(new MathRun(node.text));
        }
        break;
      case 'frac':
        out.push(
          new MathFraction({
            numerator: astNodesToMathComponents(node.num),
            denominator: astNodesToMathComponents(node.den),
          }),
        );
        break;
      case 'sqrt':
        out.push(
          new MathRadical({
            children: astNodesToMathComponents(node.inner),
          }),
        );
        break;
      case 'hat':
        out.push(
          new MathAccent({
            accent: 'hat',
            children: astNodesToMathComponents(node.inner),
          }),
        );
        break;
      case 'bar':
        out.push(
          new MathBar({
            position: 'above',
            children: astNodesToMathComponents(node.inner),
          }),
        );
        break;
      case 'sup':
        out.push(
          new MathSuperScript({
            children: astNodesToMathComponents(node.base),
            superScript: astNodesToMathComponents(node.exp),
          }),
        );
        break;
      case 'sub':
        out.push(
          new MathSubScript({
            children: astNodesToMathComponents(node.base),
            subScript: astNodesToMathComponents(node.sub),
          }),
        );
        break;
    }
  }
  return out.length > 0 ? out : [new MathRun('')];
}

function isPureMathConnector(text: string): boolean {
  if (!text) return false;
  // Must not contain any Vietnamese/word letters (only single variables, numbers, math operators, spaces)
  // Allow single variable letters like x, y, a, b if surrounded by operators, disallow multi-letter prose
  if (/[A-Za-zÀ-ỹ]{2,}/.test(text)) return false;
  if (/[.,;:!?]\s+[A-Za-zÀ-ỹ]/.test(text)) return false;
  if (/^\s*[,;.]\s*$/.test(text)) return false;
  return /^[\s0-9a-zA-Z.,+\-·×:=<>≤≥≠≈±()[\]|°/]+$/.test(text) && /[=+\-·×:<>≤≥≠≈±/]/.test(text);
}

/**
 * Converts a mixed Vietnamese + LaTeX string into Word `TextRun` and native OMML `Math` runs
 * for a single line (no `\n`).
 */
export function buildLineRuns(
  rawLine: string,
  style: DocxTextStyle = {},
): Array<TextRun | Math> {
  if (!rawLine) return [];
  const cleaned = cleanMathSymbolsForDocx(rawLine);
  const ast = parseMathAst(cleaned);
  if (ast.length === 0) return [];

  const runBase = {
    font: style.font ?? 'Times New Roman',
    size: style.size ?? 24, // 12pt
    bold: style.bold,
    italics: style.italics,
    color: style.color,
  };

  const isMathNode = (n: AstNode) => n.kind !== 'text' && !(n.kind === 'sup' && n.uprightUnit);

  const output: Array<TextRun | Math> = [];
  let idx = 0;

  while (idx < ast.length) {
    const node = ast[idx];

    if (node.kind === 'text') {
      output.push(new TextRun({ text: node.text, ...runBase }));
      idx++;
      continue;
    }

    if (node.kind === 'sup' && node.uprightUnit) {
      output.push(new TextRun({ text: flattenAstText(node.base), ...runBase }));
      output.push(
        new TextRun({
          text: flattenAstText(node.exp),
          superScript: true,
          ...runBase,
        }),
      );
      idx++;
      continue;
    }

    // Group contiguous math nodes (and pure math connectors between them) into one Word Math equation
    const mathGroup: AstNode[] = [node];
    let lookahead = idx + 1;
    while (lookahead < ast.length) {
      const nextNode = ast[lookahead];
      if (isMathNode(nextNode)) {
        mathGroup.push(nextNode);
        lookahead++;
      } else if (
        nextNode.kind === 'text' &&
        isPureMathConnector(nextNode.text) &&
        lookahead + 1 < ast.length &&
        isMathNode(ast[lookahead + 1])
      ) {
        mathGroup.push(nextNode);
        lookahead++;
      } else {
        break;
      }
    }

    output.push(
      new Math({
        children: astNodesToMathComponents(mathGroup),
      }),
    );
    idx = lookahead;
  }

  return output;
}

/**
 * Converts a possibly multi-line string (containing `\n`) into `TextRun | Math` runs with line breaks.
 */
export function buildMultilineRuns(
  rawText: string,
  style: DocxTextStyle = {},
): Array<TextRun | Math> {
  if (!rawText) return [];
  const lines = rawText.split('\n');
  const runs: Array<TextRun | Math> = [];
  lines.forEach((line, idx) => {
    if (idx > 0) {
      runs.push(new TextRun({ break: 1 }));
    }
    runs.push(...buildLineRuns(line, style));
  });
  return runs;
}
