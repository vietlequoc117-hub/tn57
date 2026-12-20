import type { G5ReviewExamSpec } from './grade5Types.ts';

const SVG_G5_REV5_CIRCLE = `<svg viewBox="0 0 230 150" xmlns="http://www.w3.org/2000/svg">
  <circle cx="115" cy="75" r="52" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
  <line x1="63" y1="75" x2="167" y2="75" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
  <circle cx="115" cy="75" r="3" fill="#0f172a"/>
  <text x="115" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">d = 8 cm</text>
</svg>`;

const SVG_G5_REV5_STAGE = `<svg viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg">
  <rect x="45" y="34" width="165" height="84" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
  <path d="M 210 34 A 42 42 0 0 1 210 118 Z" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
  <line x1="210" y1="34" x2="210" y2="118" stroke="#0369a1" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="128" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">12 m</text>
  <text x="20" y="80" font-size="13" font-weight="700" fill="#0f172a">6 m</text>
  <text x="232" y="80" font-size="11.5" font-weight="700" fill="#b45309">Nửa tròn</text>
</svg>`;

const SVG_G5_REV6_RIGHTTRAP = `<svg viewBox="0 0 280 150" xmlns="http://www.w3.org/2000/svg">
  <polygon points="55,32 165,32 230,120 55,120" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>
  <rect x="55" y="108" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <rect x="55" y="32" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <text x="110" y="23" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">5 cm</text>
  <text x="142" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">9 cm</text>
  <text x="20" y="80" font-size="13" font-weight="700" fill="#dc2626">4 cm</text>
</svg>`;

const SVG_G5_REV6_CIRCLE = `<svg viewBox="0 0 230 150" xmlns="http://www.w3.org/2000/svg">
  <circle cx="115" cy="75" r="52" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
  <line x1="115" y1="75" x2="167" y2="75" stroke="#0369a1" stroke-width="2"/>
  <circle cx="115" cy="75" r="3" fill="#0f172a"/>
  <text x="140" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0369a1">r = 3,5 dm</text>
</svg>`;

const SVG_G5_REV6_TRIM = `<svg viewBox="0 0 300 160" xmlns="http://www.w3.org/2000/svg">
  <polygon points="40,124 260,124 125,26" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
  <polygon points="122,124 260,124 125,26" fill="#fef3c7" fill-opacity="0.7" stroke="#b45309" stroke-width="1.8"/>
  <line x1="125" y1="26" x2="125" y2="124" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/>
  <rect x="125" y="112" width="11" height="12" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <text x="125" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">A</text>
  <text x="28" y="130" font-size="13" font-weight="700" fill="#0f172a">B</text>
  <text x="266" y="130" font-size="13" font-weight="700" fill="#0f172a">C</text>
  <text x="115" y="142" font-size="12.5" font-weight="700" fill="#b45309">M</text>
  <text x="78" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">BM = 6 cm</text>
  <text x="150" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">BC = 16 cm</text>
  <text x="134" y="76" font-size="12" font-weight="700" fill="#dc2626">h = 9 cm</text>
</svg>`;

const SVG_G5_REV7_RING = `<svg viewBox="0 0 240 155" xmlns="http://www.w3.org/2000/svg">
  <circle cx="120" cy="77" r="56" fill="#bae6fd" stroke="#0369a1" stroke-width="2.2"/>
  <circle cx="120" cy="77" r="20" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
  <line x1="120" y1="77" x2="176" y2="77" stroke="#0369a1" stroke-width="1.8"/>
  <line x1="120" y1="77" x2="120" y2="57" stroke="#dc2626" stroke-width="1.8"/>
  <circle cx="120" cy="77" r="2.8" fill="#0f172a"/>
  <text x="152" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">R = 6 cm</text>
  <text x="138" y="65" font-size="11.5" font-weight="700" fill="#dc2626">r = 2 cm</text>
</svg>`;

const SVG_G5_REV7_RECTDIAG = `<svg viewBox="0 0 280 148" xmlns="http://www.w3.org/2000/svg">
  <rect x="45" y="26" width="190" height="96" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>
  <line x1="45" y1="122" x2="235" y2="26" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
  <text x="140" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">24 m</text>
  <text x="244" y="78" font-size="13" font-weight="700" fill="#0f172a">15 m</text>
</svg>`;

const SVG_G5_REV7_CUTRECT = `<svg viewBox="0 0 310 165" xmlns="http://www.w3.org/2000/svg">
  <polygon points="45,32 185,32 255,126 45,126" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>
  <polygon points="185,32 255,32 255,126" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <text x="34" y="28" font-size="13" font-weight="700" fill="#0f172a">A</text>
  <text x="183" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">E</text>
  <text x="260" y="28" font-size="13" font-weight="700" fill="#0f172a">B</text>
  <text x="260" y="132" font-size="13" font-weight="700" fill="#0f172a">C</text>
  <text x="34" y="132" font-size="13" font-weight="700" fill="#0f172a">D</text>
  <text x="220" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">10 m</text>
  <text x="150" y="148" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">AB = DC = 30 m</text>
  <text x="268" y="82" font-size="12.5" font-weight="700" fill="#0f172a">18 m</text>
</svg>`;

const SVG_G5_REV8_TRAP = `<svg viewBox="0 0 280 148" xmlns="http://www.w3.org/2000/svg">
  <polygon points="75,30 195,30 245,118 35,118" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
  <line x1="75" y1="30" x2="75" y2="118" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
  <rect x="75" y="106" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>
  <text x="85" y="78" font-size="12.5" font-weight="700" fill="#dc2626">h = 6 dm</text>
  <text x="140" y="138" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Trung bình cộng hai đáy = 12,5 dm</text>
</svg>`;

const SVG_G5_REV8_STAGE = `<svg viewBox="0 0 230 150" xmlns="http://www.w3.org/2000/svg">
  <circle cx="115" cy="75" r="52" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
  <line x1="115" y1="75" x2="167" y2="75" stroke="#dc2626" stroke-width="2"/>
  <circle cx="115" cy="75" r="3" fill="#0f172a"/>
  <text x="140" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">r = 5 m</text>
</svg>`;

const SVG_G5_REV8_LAKE = `<svg viewBox="0 0 230 150" xmlns="http://www.w3.org/2000/svg">
  <circle cx="115" cy="75" r="52" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4"/>
  <line x1="63" y1="75" x2="167" y2="75" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="4,3"/>
  <circle cx="115" cy="75" r="3" fill="#0f172a"/>
  <text x="115" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">d = 12 m</text>
</svg>`;

const SVG_G5_REV8_EXTTRI = `<svg viewBox="0 0 320 158" xmlns="http://www.w3.org/2000/svg">
  <polygon points="35,122 215,122 105,28" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
  <polygon points="215,122 275,122 105,28" fill="#fef3c7" stroke="#b45309" stroke-width="2" stroke-dasharray="4,3"/>
  <text x="125" y="142" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0369a1">Đáy = 24 m</text>
  <text x="245" y="142" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b45309">+ 6 m</text>
  <text x="218" y="96" font-size="11.5" font-weight="700" fill="#dc2626">+45 m²</text>
</svg>`;

export const GRADE_5_REVIEW_SPECS_5_TO_8: G5ReviewExamSpec[] = [
  // ==================== ĐỀ TỔNG HỢP SỐ 5 ====================
  {
    reviewNumber: 5,
    title: 'ĐỀ ÔN LUYỆN TỔNG HỢP HK1 — ĐỀ SỐ 5 (TUẦN 1 – 18)',
    subtitle: 'Tổng hợp Chủ đề 1 – 6 (Số thập phân, Tính thuận tiện, Diện tích hình ghép) · Biết 40% – Hiểu 30% – Vận dụng 30%',
    mcqs: [
      {
        question: 'Hỗn số $6\\frac{3}{100}$ viết dưới dạng số thập phân là:',
        correct: '$6,03$',
        distractors: ['$6,3$', '$6,003$', '$60,3$'],
        explanation: 'Vì $\\frac{3}{100} = 0,03$ nên $6\\frac{3}{100} = 6,03$.',
      },
      {
        question: 'Thứ tự sắp xếp các số thập phân $3,14$; $3,41$; $3,041$; $3,401$ từ bé đến lớn là:',
        correct: '$3,041;\\ 3,14;\\ 3,401;\\ 3,41$',
        distractors: [
          '$3,14;\\ 3,041;\\ 3,401;\\ 3,41$',
          '$3,041;\\ 3,14;\\ 3,41;\\ 3,401$',
          '$3,41;\\ 3,401;\\ 3,14;\\ 3,041$',
        ],
        explanation: 'So sánh lần lượt hàng phần mười và hàng phần trăm: $3,041 < 3,140 < 3,401 < 3,410$.',
      },
      {
        question: 'Kết quả của phép chia nhẩm $82,5 : 100$ là:',
        correct: '$0,825$',
        distractors: ['$8,25$', '$8\\,250$', '$0,0825$'],
        explanation: 'Chia cho $100$ ta chuyển dấu phẩy sang trái $2$ chữ số, được $0,825$.',
      },
      {
        question: 'Một hình tam giác có độ dài đáy $8\\text{ dm}$ và chiều cao $4,5\\text{ dm}$. Diện tích hình tam giác đó là:',
        correct: '$18\\text{ dm}^2$',
        distractors: ['$36\\text{ dm}^2$', '$16\\text{ dm}^2$', '$12,5\\text{ dm}^2$'],
        explanation: 'Diện tích là $S = 8 \\times 4,5 : 2 = 18\\text{ dm}^2$.',
      },
      {
        question: 'Giá trị của biểu thức $16,8 : 4 + 2,3 \\times 3$ là:',
        correct: '$11,1$',
        distractors: ['$10,1$', '$19,5$', '$11,2$'],
        explanation: 'Ta có $16,8 : 4 = 4,2$ và $2,3 \\times 3 = 6,9$. Tổng bằng $4,2 + 6,9 = 11,1$.',
      },
      {
        question: 'Diện tích của hình tròn có đường kính $d = 8\\text{ cm}$ (như hình vẽ) là:',
        svg: SVG_G5_REV5_CIRCLE,
        correct: '$50,24\\text{ cm}^2$',
        distractors: ['$25,12\\text{ cm}^2$', '$200,96\\text{ cm}^2$', '$12,56\\text{ cm}^2$'],
        explanation: 'Bán kính $r = 8 : 2 = 4\\text{ cm}$. Diện tích $S = 4 \\times 4 \\times 3,14 = 50,24\\text{ cm}^2$.',
      },
      {
        question: 'Một hình thang có diện tích $72\\text{ cm}^2$, chiều cao $8\\text{ cm}$ và đáy bé $7\\text{ cm}$. Độ dài đáy lớn của hình thang đó là:',
        correct: '$11\\text{ cm}$',
        distractors: ['$9\\text{ cm}$', '$12\\text{ cm}$', '$10\\text{ cm}$'],
        explanation: 'Tổng độ dài hai đáy là $72 \\times 2 : 8 = 18\\text{ cm}$. Đáy lớn là $18 - 7 = 11\\text{ cm}$.',
      },
      {
        question: 'Một khu vườn có diện tích $0,65\\text{ ha}$. Người ta dùng $2\\,500\\text{ m}^2$ để làm nhà kho, phần còn lại trồng cây ăn quả. Diện tích trồng cây ăn quả là:',
        correct: '$4\\,000\\text{ m}^2$',
        distractors: ['$6\\,250\\text{ m}^2$', '$400\\text{ m}^2$', '$3\\,500\\text{ m}^2$'],
        explanation: 'Đổi $0,65\\text{ ha} = 6\\,500\\text{ m}^2$. Diện tích trồng cây ăn quả là $6\\,500 - 2\\,500 = 4\\,000\\text{ m}^2$.',
      },
    ],
    q1Prompt: 'Điền số thập phân thích hợp vào chỗ chấm:',
    q1Items: [
      { label: 'a', prompt: '$5\\text{ km } 70\\text{ m} =$', answer: '5,07', acceptedAnswers: ['5,07', '5.07', '5,070'], unit: 'km' },
      { label: 'b', prompt: '$1\\text{ tấn } 6\\text{ yến} =$', answer: '1,06', acceptedAnswers: ['1,06', '1.06'], unit: 'tấn' },
      { label: 'c', prompt: '$3\\text{ ha } 400\\text{ m}^2 =$', answer: '3,04', acceptedAnswers: ['3,04', '3.04', '3,0400'], unit: 'ha' },
      { label: 'd', prompt: 'Làm tròn $45,896$ đến hàng phần trăm:', answer: '45,9', acceptedAnswers: ['45,9', '45,90', '45.9', '45.90'] },
    ],
    q2aPrompt: 'Đặt tính rồi tính:',
    q2aItems: [
      {
        id: 'q2a_1',
        expression: '$64,85 + 29,47$',
        operation: 'add',
        result: '94,32',
        stepsNote: 'Đặt tính thẳng hàng dấu phẩy: $64,85 + 29,47 = 94,32$.',
      },
      {
        id: 'q2a_2',
        expression: '$18,4 \\times 4,5$',
        operation: 'mul',
        result: '82,8',
        stepsNote: 'Tính $184 \\times 45 = 8280$, tách 2 chữ số phần thập phân được $82,80 = 82,8$.',
      },
    ],
    q2bPrompt: 'Tính bằng cách thuận tiện:',
    q2bItems: [
      {
        id: 'q2b_1',
        expression: '$4,25 \\times 16,8 - 4,25 \\times 6,8$',
        result: '42,5',
        solutionSteps: ['$4,25 \\times (16,8 - 6,8)$', '$4,25 \\times 10$', '$42,5$'],
      },
      {
        id: 'q2b_2',
        expression: '$35,7 : 0,25 + 35,7 \\times 6$',
        result: '357',
        solutionSteps: ['$35,7 \\times 4 + 35,7 \\times 6$', '$35,7 \\times (4 + 6)$', '$35,7 \\times 10 = 357$'],
      },
    ],
    q3Prompt: 'Bảng sau cho biết kích thước của hai tấm biển quảng cáo hình tam giác:',
    q3Table: {
      headers: ['Tấm biển', 'Độ dài đáy (m)', 'Chiều cao (m)'],
      rows: [
        ['Biển A', '4,5', '2,4'],
        ['Biển B', '3,6', '2,5'],
      ],
    },
    q3Items: [
      {
        label: 'a',
        prompt: 'Tính diện tích tấm biển A.',
        answer: '5,4 m²',
        solutionSteps: ['Diện tích tấm biển A là: $4,5 \\times 2,4 : 2 = 5,4\\text{ (m}^2\\text{)}$.'],
      },
      {
        label: 'b',
        prompt: 'Diện tích tấm biển A lớn hơn diện tích tấm biển B bao nhiêu mét vuông?',
        answer: '0,9 m²',
        solutionSteps: [
          'Diện tích tấm biển B là: $3,6 \\times 2,5 : 2 = 4,5\\text{ (m}^2\\text{)}$.',
          'Diện tích tấm biển A lớn hơn tấm biển B là: $5,4 - 4,5 = 0,9\\text{ (m}^2\\text{)}$.',
        ],
      },
    ],
    q4Prompt: 'Một sân khấu có dạng hình chữ nhật dài $12\\text{ m}$, rộng $6\\text{ m}$ ghép thêm một nửa hình tròn có đường kính bằng chiều rộng $6\\text{ m}$ ở một đầu (như hình vẽ). Tính diện tích toàn bộ sân khấu đó.',
    q4Svg: SVG_G5_REV5_STAGE,
    q4Steps: [
      'Diện tích phần sân khấu hình chữ nhật là: $12 \\times 6 = 72\\text{ (m}^2\\text{)}$.',
      'Bán kính của nửa hình tròn là: $6 : 2 = 3\\text{ (m)}$.',
      'Diện tích phần nửa hình tròn là: $3 \\times 3 \\times 3,14 : 2 = 14,13\\text{ (m}^2\\text{)}$.',
      'Tổng diện tích toàn bộ sân khấu là: $72 + 14,13 = 86,13\\text{ (m}^2\\text{)}$.',
    ],
    q4Answer: '86,13 m²',
    q4Rubric: [
      'Tính đúng diện tích hình chữ nhật ($72\\text{ m}^2$) và diện tích nửa hình tròn ($14,13\\text{ m}^2$): 1,0 điểm.',
      'Tính đúng tổng diện tích ($86,13\\text{ m}^2$) và ghi đáp số: 0,5 điểm.',
    ],
    q5Prompt: 'Tính nhanh tổng sau: $S = 1,1 + 2,2 + 3,3 + 4,4 + 5,5 + 6,6 + 7,7 + 8,8 + 9,9$.',
    q5Steps: [
      'Ghép cặp các số đầu và cuối: $S = (1,1 + 9,9) + (2,2 + 8,8) + (3,3 + 7,7) + (4,4 + 6,6) + 5,5$.',
      '$S = 11 + 11 + 11 + 11 + 5,5 = 44 + 5,5 = 49,5$.',
    ],
    q5Answer: '49,5',
    q5Rubric: ['Ghép cặp hoặc dùng công thức tính tổng dãy số cách đều tìm đúng $49,5$: 0,5 điểm.'],
  },

  // ==================== ĐỀ TỔNG HỢP SỐ 6 ====================
  {
    reviewNumber: 6,
    title: 'ĐỀ ÔN LUYỆN TỔNG HỢP HK1 — ĐỀ SỐ 6 (TUẦN 1 – 18)',
    subtitle: 'Tổng hợp Chủ đề 1 – 6 (Số thập phân, Phép tính, Tam giác – Hình thang – Hình tròn) · Biết 40% – Hiểu 30% – Vận dụng 30%',
    mcqs: [
      {
        question: 'Phân số $\\frac{9}{20}$ viết dưới dạng số thập phân là:',
        correct: '$0,45$',
        distractors: ['$0,92$', '$0,405$', '$4,5$'],
        explanation: 'Ta có $\\frac{9}{20} = \\frac{9 \\times 5}{20 \\times 5} = \\frac{45}{100} = 0,45$.',
      },
      {
        question: 'Số tự nhiên lớn nhất bé hơn $19,05$ là:',
        correct: '$19$',
        distractors: ['$18$', '$20$', '$19,04$'],
        explanation: 'Vì $19 < 19,05 < 20$ nên số tự nhiên lớn nhất bé hơn $19,05$ là $19$.',
      },
      {
        question: 'Số đo $4\\text{ m}^2\\ 8\\text{ dm}^2$ viết dưới dạng số thập phân với đơn vị mét vuông là:',
        correct: '$4,08\\text{ m}^2$',
        distractors: ['$4,8\\text{ m}^2$', '$4,008\\text{ m}^2$', '$48\\text{ m}^2$'],
        explanation: 'Vì $1\\text{ m}^2 = 100\\text{ dm}^2$ nên $8\\text{ dm}^2 = 0,08\\text{ m}^2$; vậy $4\\text{ m}^2\\ 8\\text{ dm}^2 = 4,08\\text{ m}^2$.',
      },
      {
        question: 'Kết quả của phép tính $0,36 \\times 10$ là:',
        correct: '$3,6$',
        distractors: ['$0,036$', '$36$', '$3,06$'],
        explanation: 'Nhân với $10$ ta chuyển dấu phẩy sang phải $1$ chữ số, được $3,6$.',
      },
      {
        question: 'Tìm $x$ biết: $x - 4,75 = 12,8 : 2$.',
        correct: '$x = 11,15$',
        distractors: ['$x = 1,65$', '$x = 10,15$', '$x = 11,25$'],
        explanation: 'Ta có $12,8 : 2 = 6,4$, suy ra $x = 6,4 + 4,75 = 11,15$.',
      },
      {
        question: 'Một hình thang vuông có đáy bé $5\\text{ cm}$, đáy lớn $9\\text{ cm}$ và cạnh bên vuông góc với hai đáy dài $4\\text{ cm}$ (như hình vẽ). Diện tích hình thang đó là:',
        svg: SVG_G5_REV6_RIGHTTRAP,
        correct: '$28\\text{ cm}^2$',
        distractors: ['$56\\text{ cm}^2$', '$36\\text{ cm}^2$', '$24\\text{ cm}^2$'],
        explanation: 'Cạnh bên vuông góc chính là chiều cao ($4\\text{ cm}$). Diện tích là $(5 + 9) \\times 4 : 2 = 28\\text{ cm}^2$.',
      },
      {
        question: 'Một cửa hàng có $85,5\\text{ kg}$ đường. Buổi sáng bán $\\frac{1}{3}$ số đường, buổi chiều bán thêm $18,5\\text{ kg}$ nữa. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam đường?',
        correct: '$38,5\\text{ kg}$',
        distractors: ['$28,5\\text{ kg}$', '$47\\text{ kg}$', '$39,5\\text{ kg}$'],
        explanation: 'Buổi sáng bán $85,5 : 3 = 28,5\\text{ kg}$. Tổng đã bán $28,5 + 18,5 = 47\\text{ kg}$. Còn lại $85,5 - 47 = 38,5\\text{ kg}$.',
      },
      {
        question: 'Chu vi của hình tròn có bán kính $r = 3,5\\text{ dm}$ (như hình vẽ) là:',
        svg: SVG_G5_REV6_CIRCLE,
        correct: '$21,98\\text{ dm}$',
        distractors: ['$10,99\\text{ dm}$', '$38,465\\text{ dm}$', '$22,98\\text{ dm}$'],
        explanation: 'Chu vi hình tròn là $C = 3,5 \\times 2 \\times 3,14 = 7 \\times 3,14 = 21,98\\text{ dm}$.',
      },
    ],
    q1Prompt: 'Điền số thích hợp vào chỗ chấm:',
    q1Items: [
      { label: 'a', prompt: '$9\\text{ cm } 2\\text{ mm} =$', answer: '9,2', acceptedAnswers: ['9,2', '9.2'], unit: 'cm' },
      { label: 'b', prompt: '$5\\text{ kg } 40\\text{ g} =$', answer: '5,04', acceptedAnswers: ['5,04', '5.04', '5,040'], unit: 'kg' },
      { label: 'c', prompt: '$72\\,000\\text{ m}^2 =$', answer: '7,2', acceptedAnswers: ['7,2', '7.2'], unit: 'ha' },
      { label: 'd', prompt: 'Làm tròn $103,642$ đến hàng đơn vị:', answer: '104', acceptedAnswers: ['104'] },
    ],
    q2aPrompt: 'Đặt tính rồi tính:',
    q2aItems: [
      {
        id: 'q2a_1',
        expression: '$120,4 - 56,75$',
        operation: 'sub',
        result: '63,65',
        stepsNote: 'Viết $120,40 - 56,75 = 63,65$.',
      },
      {
        id: 'q2a_2',
        expression: '$88,2 : 4,2$',
        operation: 'div',
        result: '21',
        stepsNote: 'Chuyển dấu phẩy cùng sang phải 1 chữ số: $882 : 42 = 21$.',
      },
    ],
    q2bPrompt: 'Tính bằng cách thuận tiện:',
    q2bItems: [
      {
        id: 'q2b_1',
        expression: '$0,4 \\times 19,5 \\times 2,5$',
        result: '19,5',
        solutionSteps: ['$(0,4 \\times 2,5) \\times 19,5$', '$1 \\times 19,5$', '$19,5$'],
      },
      {
        id: 'q2b_2',
        expression: '$7,8 \\times 12,5 - 7,8 \\times 2,5$',
        result: '78',
        solutionSteps: ['$7,8 \\times (12,5 - 2,5)$', '$7,8 \\times 10$', '$78$'],
      },
    ],
    q3Prompt: 'Cho hình tam giác $ABC$ có cạnh đáy $BC = 16\\text{ cm}$ và chiều cao $AH = 9\\text{ cm}$. Lấy điểm $M$ trên cạnh $BC$ sao cho $BM = 6\\text{ cm}$ (như hình vẽ):',
    q3Svg: SVG_G5_REV6_TRIM,
    q3Items: [
      {
        label: 'a',
        prompt: 'Tính diện tích hình tam giác $ABC$.',
        answer: '72 cm²',
        solutionSteps: ['Diện tích tam giác $ABC$ là: $16 \\times 9 : 2 = 72\\text{ (cm}^2\\text{)}$.'],
      },
      {
        label: 'b',
        prompt: 'Tính diện tích hình tam giác $AMC$.',
        answer: '45 cm²',
        solutionSteps: [
          'Độ dài đáy $MC$ là: $16 - 6 = 10\\text{ (cm)}$.',
          'Tam giác $AMC$ có chung chiều cao $AH = 9\\text{ cm}$, nên $S_{AMC} = 10 \\times 9 : 2 = 45\\text{ (cm}^2\\text{)}$.',
        ],
      },
    ],
    q4Prompt: 'Một thửa ruộng hình thang có đáy bé $25\\text{ m}$, đáy lớn gấp $1,5$ lần đáy bé và chiều cao $16\\text{ m}$. Người ta trồng lúa trên thửa ruộng đó, cứ $1\\text{ m}^2$ thu hoạch được $0,6\\text{ kg}$ thóc. Hỏi cả thửa ruộng thu hoạch được bao nhiêu ki-lô-gam thóc?',
    q4Steps: [
      'Độ dài đáy lớn của thửa ruộng là: $25 \\times 1,5 = 37,5\\text{ (m)}$.',
      'Diện tích thửa ruộng hình thang là: $(25 + 37,5) \\times 16 : 2 = 500\\text{ (m}^2\\text{)}$.',
      'Số ki-lô-gam thóc thu hoạch được là: $500 \\times 0,6 = 300\\text{ (kg)}$.',
    ],
    q4Answer: '300 kg',
    q4Rubric: [
      'Tính đúng đáy lớn ($37,5\\text{ m}$) và diện tích ($500\\text{ m}^2$): 1,0 điểm.',
      'Tính đúng khối lượng thóc ($300\\text{ kg}$) và ghi đáp số: 0,5 điểm.',
    ],
    q5Prompt: 'Tìm chữ số $x$ biết khi làm tròn số thập phân $25,x4$ đến hàng phần mười ta được $25,8$ và thỏa mãn $25,x4 > 25,75$.',
    q5Steps: [
      'Trong số $25,x4$, chữ số hàng phần trăm là $4 < 5$, nên khi làm tròn đến hàng phần mười ta giữ nguyên chữ số $x$.',
      'Để kết quả làm tròn là $25,8$ thì $x = 8$. Kiểm tra: $25,84 > 25,75$ (thỏa mãn).',
    ],
    q5Answer: '8',
    q5Rubric: ['Giải thích đúng quy tắc làm tròn và tìm được $x = 8$: 0,5 điểm.'],
  },

  // ==================== ĐỀ TỔNG HỢP SỐ 7 ====================
  {
    reviewNumber: 7,
    title: 'ĐỀ ÔN LUYỆN TỔNG HỢP HK1 — ĐỀ SỐ 7 (TUẦN 1 – 18)',
    subtitle: 'Tổng hợp Chủ đề 1 – 6 (Phân số, Số thập phân, Đo lường, Hình vành khăn – Hình thang) · Biết 40% – Hiểu 30% – Vận dụng 30%',
    mcqs: [
      {
        question: 'Giá trị của chữ số $4$ trong số thập phân $9,046$ là:',
        correct: '$0,04$',
        distractors: ['$0,4$', '$0,004$', '$4$'],
        explanation: 'Chữ số $4$ ở hàng phần trăm nên có giá trị là $\\frac{4}{100} = 0,04$.',
      },
      {
        question: 'Số đo $0,05\\text{ km}^2$ bằng bao nhiêu héc-ta?',
        correct: '$5\\text{ ha}$',
        distractors: ['$0,5\\text{ ha}$', '$50\\text{ ha}$', '$500\\text{ ha}$'],
        explanation: 'Vì $1\\text{ km}^2 = 100\\text{ ha}$ nên $0,05\\text{ km}^2 = 0,05 \\times 100 = 5\\text{ ha}$.',
      },
      {
        question: 'Kết quả của phép cộng $2,75 + 4,25$ là:',
        correct: '$7$',
        distractors: ['$6,9$', '$7,1$', '$6,75$'],
        explanation: 'Ta có $2,75 + 4,25 = 7,00 = 7$.',
      },
      {
        question: 'Một hình tròn có đường kính dài $10\\text{ cm}$ thì bán kính của hình tròn đó là:',
        correct: '$5\\text{ cm}$',
        distractors: ['$20\\text{ cm}$', '$3,14\\text{ cm}$', '$31,4\\text{ cm}$'],
        explanation: 'Bán kính bằng một nửa đường kính: $10 : 2 = 5\\text{ cm}$.',
      },
      {
        question: 'Kết quả của phép chia phân số $\\frac{7}{5} : \\frac{14}{15}$ là:',
        correct: '$\\frac{3}{2}$',
        distractors: ['$\\frac{2}{3}$', '$\\frac{98}{75}$', '$\\frac{7}{15}$'],
        explanation: '$\\frac{7}{5} : \\frac{14}{15} = \\frac{7}{5} \\times \\frac{15}{14} = \\frac{1 \\times 3}{1 \\times 2} = \\frac{3}{2}$.',
      },
      {
        question: 'Một chiếc đĩa hình tròn bán kính $6\\text{ cm}$ bị khoét một lỗ tròn đồng tâm bán kính $2\\text{ cm}$ ở giữa (như hình vẽ). Diện tích phần mặt đĩa tô màu xanh còn lại là:',
        svg: SVG_G5_REV7_RING,
        correct: '$100,48\\text{ cm}^2$',
        distractors: ['$113,04\\text{ cm}^2$', '$50,24\\text{ cm}^2$', '$125,6\\text{ cm}^2$'],
        explanation: 'Diện tích phần còn lại là $(6 \\times 6 - 2 \\times 2) \\times 3,14 = 32 \\times 3,14 = 100,48\\text{ cm}^2$.',
      },
      {
        question: 'Một can chứa $12,5\\text{ l}$ mật ong. Biết mỗi lít mật ong cân nặng $1,3\\text{ kg}$ và vỏ can rỗng cân nặng $0,75\\text{ kg}$. Hỏi cả can mật ong cân nặng bao nhiêu ki-lô-gam?',
        correct: '$17\\text{ kg}$',
        distractors: ['$16,25\\text{ kg}$', '$17,5\\text{ kg}$', '$15,5\\text{ kg}$'],
        explanation: 'Khối lượng mật ong là $12,5 \\times 1,3 = 16,25\\text{ kg}$. Cả can cân nặng $16,25 + 0,75 = 17\\text{ kg}$.',
      },
      {
        question: 'Một mảnh đất hình chữ nhật dài $24\\text{ m}$, rộng $15\\text{ m}$. Người ta kẻ một đường chéo chia mảnh đất thành $2$ hình tam giác bằng nhau (như hình vẽ). Diện tích mỗi hình tam giác là:',
        svg: SVG_G5_REV7_RECTDIAG,
        correct: '$180\\text{ m}^2$',
        distractors: ['$360\\text{ m}^2$', '$90\\text{ m}^2$', '$195\\text{ m}^2$'],
        explanation: 'Diện tích mỗi hình tam giác bằng nửa diện tích hình chữ nhật: $24 \\times 15 : 2 = 180\\text{ m}^2$.',
      },
    ],
    q1Prompt: 'Điền số thập phân thích hợp vào chỗ chấm:',
    q1Items: [
      { label: 'a', prompt: '$14\\text{ m } 5\\text{ dm} =$', answer: '14,5', acceptedAnswers: ['14,5', '14.5'], unit: 'm' },
      { label: 'b', prompt: '$2\\text{ tạ } 35\\text{ kg} =$', answer: '2,35', acceptedAnswers: ['2,35', '2.35'], unit: 'tạ' },
      { label: 'c', prompt: '$6\\text{ dm}^2\\ 9\\text{ cm}^2 =$', answer: '6,09', acceptedAnswers: ['6,09', '6.09'], unit: 'dm²' },
      { label: 'd', prompt: '$2\\frac{1}{5} =$', answer: '2,2', acceptedAnswers: ['2,2', '2.2'] },
    ],
    q2aPrompt: 'Đặt tính rồi tính:',
    q2aItems: [
      {
        id: 'q2a_1',
        expression: '$73,28 + 46,92$',
        operation: 'add',
        result: '120,2',
        stepsNote: 'Đặt tính thẳng hàng dấu phẩy: $73,28 + 46,92 = 120,20 = 120,2$.',
      },
      {
        id: 'q2a_2',
        expression: '$16,5 \\times 3,2$',
        operation: 'mul',
        result: '52,8',
        stepsNote: 'Tính $165 \\times 32 = 5280$, tách 2 chữ số phần thập phân được $52,80 = 52,8$.',
      },
    ],
    q2bPrompt: 'Tính bằng cách thuận tiện:',
    q2bItems: [
      {
        id: 'q2b_1',
        expression: '$26,8 + 14,35 + 13,2 + 5,65$',
        result: '60',
        solutionSteps: ['$(26,8 + 13,2) + (14,35 + 5,65)$', '$40 + 20$', '$60$'],
      },
      {
        id: 'q2b_2',
        expression: '$8,5 \\times 4,3 + 8,5 \\times 5,7$',
        result: '85',
        solutionSteps: ['$8,5 \\times (4,3 + 5,7)$', '$8,5 \\times 10$', '$85$'],
      },
    ],
    q3Prompt: 'Bảng dưới đây ghi lại thông tin mua đồ dùng học tập của bạn Minh:',
    q3Table: {
      headers: ['Mặt hàng', 'Số lượng', 'Đơn giá (nghìn đồng)'],
      rows: [
        ['Vở ô li', '6 quyển', '8,5'],
        ['Bút bi', '4 chiếc', '4,25'],
      ],
    },
    q3Items: [
      {
        label: 'a',
        prompt: 'Tính số tiền bạn Minh mua $6$ quyển vở (đơn vị: nghìn đồng).',
        answer: '51 nghìn đồng',
        solutionSteps: ['Số tiền mua vở là: $6 \\times 8,5 = 51\\text{ (nghìn đồng)}$.'],
      },
      {
        label: 'b',
        prompt: 'Tính tổng số tiền bạn Minh phải trả cho cả vở và bút bi (đơn vị: nghìn đồng).',
        answer: '68 nghìn đồng',
        solutionSteps: [
          'Số tiền mua bút bi là: $4 \\times 4,25 = 17\\text{ (nghìn đồng)}$.',
          'Tổng số tiền phải trả là: $51 + 17 = 68\\text{ (nghìn đồng)}$.',
        ],
      },
    ],
    q4Prompt: 'Một mảnh đất hình chữ nhật $ABCD$ có chiều dài $AB = 30\\text{ m}$, chiều rộng $BC = 18\\text{ m}$. Người ta làm một lối đi hình tam giác $BEC$ (với $E$ nằm trên cạnh $AB$ sao cho $EB = 10\\text{ m}$), phần đất hình thang $AECD$ còn lại dùng để trồng cây (như hình vẽ). Tính diện tích phần đất trồng cây.',
    q4Svg: SVG_G5_REV7_CUTRECT,
    q4Steps: [
      'Diện tích mảnh đất hình chữ nhật $ABCD$ là: $30 \\times 18 = 540\\text{ (m}^2\\text{)}$.',
      'Diện tích lối đi hình tam giác vuông $BEC$ là: $10 \\times 18 : 2 = 90\\text{ (m}^2\\text{)}$.',
      'Diện tích phần đất trồng cây $AECD$ là: $540 - 90 = 450\\text{ (m}^2\\text{)}$.',
    ],
    q4Answer: '450 m²',
    q4Rubric: [
      'Tính đúng diện tích hình chữ nhật ($540\\text{ m}^2$) và tam giác $BEC$ ($90\\text{ m}^2$): 1,0 điểm.',
      'Tính đúng diện tích phần trồng cây ($450\\text{ m}^2$) và ghi đáp số: 0,5 điểm.',
    ],
    q5Prompt: 'Tính nhanh giá trị biểu thức: $B = 2,4 \\times 15 + 4,8 \\times 17,5 + 2,4 \\times 50$.',
    q5Steps: [
      'Tách $4,8 \\times 17,5 = 2,4 \\times 2 \\times 17,5 = 2,4 \\times 35$.',
      'Khi đó $B = 2,4 \\times (15 + 35 + 50) = 2,4 \\times 100 = 240$.',
    ],
    q5Answer: '240',
    q5Rubric: ['Biến đổi $4,8 \\times 17,5 = 2,4 \\times 35$ và tính đúng $240$: 0,5 điểm.'],
  },

  // ==================== ĐỀ TỔNG HỢP SỐ 8 ====================
  {
    reviewNumber: 8,
    title: 'ĐỀ ÔN LUYỆN TỔNG HỢP HK1 — ĐỀ SỐ 8 (TUẦN 1 – 18)',
    subtitle: 'Tổng hợp Chủ đề 1 – 6 (Số thập phân, Chu vi – Diện tích hình tròn, Tam giác mở rộng đáy) · Biết 40% – Hiểu 30% – Vận dụng 30%',
    mcqs: [
      {
        question: 'Số thập phân gồm $7$ chục, $3$ đơn vị, $5$ phần trăm và $8$ phần nghìn được viết là:',
        correct: '$73,058$',
        distractors: ['$73,58$', '$73,508$', '$703,058$'],
        explanation: 'Phần nguyên là $73$; hàng phần mười là $0$, phần trăm là $5$, phần nghìn là $8 \\Rightarrow 73,058$.',
      },
      {
        question: 'Làm tròn số thập phân $99,96$ đến hàng phần mười, ta được:',
        correct: '$100$',
        distractors: ['$99,9$', '$99$', '$99,95$'],
        explanation: 'Chữ số hàng phần trăm là $6 \\ge 5$ nên cộng $1$ vào hàng phần mười ($9 + 1 = 10$), nhớ $1$ sang hàng đơn vị được $100,0 = 100$.',
      },
      {
        question: 'Số đo $0,48\\text{ ha}$ bằng bao nhiêu mét vuông?',
        correct: '$4\\,800\\text{ m}^2$',
        distractors: ['$480\\text{ m}^2$', '$48\\,000\\text{ m}^2$', '$48\\text{ m}^2$'],
        explanation: 'Vì $1\\text{ ha} = 10\\,000\\text{ m}^2$ nên $0,48\\text{ ha} = 0,48 \\times 10\\,000 = 4\\,800\\text{ m}^2$.',
      },
      {
        question: 'Kết quả của phép chia nhẩm $6,4 : 0,01$ là:',
        correct: '$640$',
        distractors: ['$64$', '$0,064$', '$6\\,400$'],
        explanation: 'Chia cho $0,01$ ta chuyển dấu phẩy sang phải $2$ chữ số, được $640$.',
      },
      {
        question: 'Giá trị của biểu thức $(15,4 - 6,9) \\times 4$ là:',
        correct: '$34$',
        distractors: ['$33,6$', '$35$', '$32,4$'],
        explanation: 'Tính trong ngoặc trước: $15,4 - 6,9 = 8,5$. Sau đó $8,5 \\times 4 = 34$.',
      },
      {
        question: 'Một tấm kính hình thang có trung bình cộng độ dài hai đáy là $12,5\\text{ dm}$ và chiều cao là $6\\text{ dm}$ (như hình vẽ). Diện tích tấm kính đó là:',
        svg: SVG_G5_REV8_TRAP,
        correct: '$75\\text{ dm}^2$',
        distractors: ['$37,5\\text{ dm}^2$', '$150\\text{ dm}^2$', '$72\\text{ dm}^2$'],
        explanation: 'Diện tích hình thang bằng trung bình cộng hai đáy nhân chiều cao: $12,5 \\times 6 = 75\\text{ dm}^2$.',
      },
      {
        question: 'Một xưởng may có $120\\text{ m}$ vải, đã dùng để may $32$ bộ quần áo, mỗi bộ hết $2,85\\text{ m}$ vải. Hỏi xưởng còn lại bao nhiêu mét vải?',
        correct: '$28,8\\text{ m}$',
        distractors: ['$91,2\\text{ m}$', '$29,8\\text{ m}$', '$27,8\\text{ m}$'],
        explanation: 'Số vải đã dùng là $32 \\times 2,85 = 91,2\\text{ m}$. Số vải còn lại là $120 - 91,2 = 28,8\\text{ m}$.',
      },
      {
        question: 'Một sân khấu hình tròn có bán kính $r = 5\\text{ m}$ (như hình vẽ). Diện tích sân khấu đó là:',
        svg: SVG_G5_REV8_STAGE,
        correct: '$78,5\\text{ m}^2$',
        distractors: ['$31,4\\text{ m}^2$', '$15,7\\text{ m}^2$', '$157\\text{ m}^2$'],
        explanation: 'Diện tích sân khấu là $S = 5 \\times 5 \\times 3,14 = 78,5\\text{ m}^2$.',
      },
    ],
    q1Prompt: 'Điền số thập phân thích hợp vào chỗ chấm:',
    q1Items: [
      { label: 'a', prompt: '$18\\text{ km } 5\\text{ m} =$', answer: '18,005', acceptedAnswers: ['18,005', '18.005'], unit: 'km' },
      { label: 'b', prompt: '$4\\text{ tấn } 120\\text{ kg} =$', answer: '4,12', acceptedAnswers: ['4,12', '4.12', '4,120'], unit: 'tấn' },
      { label: 'c', prompt: '$1,5\\text{ km}^2 =$', answer: '150', acceptedAnswers: ['150'], unit: 'ha' },
      { label: 'd', prompt: '$5\\frac{3}{8} =$', answer: '5,375', acceptedAnswers: ['5,375', '5.375'] },
    ],
    q2aPrompt: 'Đặt tính rồi tính:',
    q2aItems: [
      {
        id: 'q2a_1',
        expression: '$105,3 - 48,74$',
        operation: 'sub',
        result: '56,56',
        stepsNote: 'Viết $105,30 - 48,74 = 56,56$.',
      },
      {
        id: 'q2a_2',
        expression: '$96,9 : 5,1$',
        operation: 'div',
        result: '19',
        stepsNote: 'Chuyển dấu phẩy cùng sang phải 1 chữ số: $969 : 51 = 19$.',
      },
    ],
    q2bPrompt: 'Tính bằng cách thuận tiện:',
    q2bItems: [
      {
        id: 'q2b_1',
        expression: '$1,25 \\times 9,4 \\times 8$',
        result: '94',
        solutionSteps: ['$(1,25 \\times 8) \\times 9,4$', '$10 \\times 9,4$', '$94$'],
      },
      {
        id: 'q2b_2',
        expression: '$23,6 \\times 11,4 - 23,6 \\times 1,4$',
        result: '236',
        solutionSteps: ['$23,6 \\times (11,4 - 1,4)$', '$23,6 \\times 10$', '$236$'],
      },
    ],
    q3Prompt: 'Một hồ nước nhân tạo hình tròn có đường kính $d = 12\\text{ m}$ (như hình vẽ):',
    q3Svg: SVG_G5_REV8_LAKE,
    q3Items: [
      {
        label: 'a',
        prompt: 'Tính chu vi của hồ nước đó.',
        answer: '37,68 m',
        solutionSteps: ['Chu vi hồ nước là: $12 \\times 3,14 = 37,68\\text{ (m)}$.'],
      },
      {
        label: 'b',
        prompt: 'Tính diện tích mặt hồ nước đó.',
        answer: '113,04 m²',
        solutionSteps: [
          'Bán kính hồ nước là: $12 : 2 = 6\\text{ (m)}$.',
          'Diện tích mặt hồ nước là: $6 \\times 6 \\times 3,14 = 113,04\\text{ (m}^2\\text{)}$.',
        ],
      },
    ],
    q4Prompt: 'Một thửa đất hình tam giác có cạnh đáy dài $24\\text{ m}$. Nếu kéo dài cạnh đáy thêm $6\\text{ m}$ (giữ nguyên đỉnh đối diện như hình vẽ) thì diện tích thửa đất tăng thêm $45\\text{ m}^2$. Tính diện tích thửa đất hình tam giác ban đầu.',
    q4Svg: SVG_G5_REV8_EXTTRI,
    q4Steps: [
      'Phần diện tích tăng thêm là một hình tam giác có đáy $6\\text{ m}$ và có cùng chiều cao với thửa đất ban đầu.',
      'Chiều cao của thửa đất hình tam giác là: $45 \\times 2 : 6 = 15\\text{ (m)}$.',
      'Diện tích thửa đất hình tam giác ban đầu là: $24 \\times 15 : 2 = 180\\text{ (m}^2\\text{)}$.',
    ],
    q4Answer: '180 m²',
    q4Rubric: [
      'Tìm đúng chiều cao hình tam giác ($15\\text{ m}$): 0,75 điểm.',
      'Tính đúng diện tích thửa đất ban đầu ($180\\text{ m}^2$) và ghi đáp số: 0,75 điểm.',
    ],
    q5Prompt: 'Tìm số tự nhiên $n$ lớn nhất sao cho $3,75 \\times n < 30$.',
    q5Steps: [
      'Ta có $30 : 3,75 = 8$, tức là $3,75 \\times 8 = 30$.',
      'Vì $3,75 \\times n < 30$ nên $n < 8$. Do đó số tự nhiên $n$ lớn nhất thỏa mãn là $n = 7$.',
    ],
    q5Answer: '7',
    q5Rubric: ['Tìm đúng $30 : 3,75 = 8$ và kết luận số tự nhiên lớn nhất $n = 7$: 0,5 điểm.'],
  },
];
