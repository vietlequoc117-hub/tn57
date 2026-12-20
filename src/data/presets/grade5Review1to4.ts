import type { G5ReviewExamSpec } from './grade5Types.ts';

const SVG_G5_REV1_TRI = `<svg viewBox="0 0 280 150" xmlns="http://www.w3.org/2000/svg">
  <polygon points="40,122 240,122 115,28" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
  <line x1="115" y1="28" x2="115" y2="122" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
  <rect x="115" y="110" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>
  <text x="140" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Đáy = 12 cm</text>
  <text x="125" y="82" font-size="13" font-weight="700" fill="#dc2626">h = 7,5 cm</text>
</svg>`;

const SVG_G5_REV1_CIRCLE = `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
  <circle cx="110" cy="75" r="52" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>
  <line x1="58" y1="75" x2="162" y2="75" stroke="#0369a1" stroke-width="2" stroke-dasharray="4,3"/>
  <circle cx="110" cy="75" r="3" fill="#0f172a"/>
  <text x="110" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">d = 4 m</text>
</svg>`;

const SVG_G5_REV1_TRAP = `<svg viewBox="0 0 300 155" xmlns="http://www.w3.org/2000/svg">
  <polygon points="75,34 215,34 265,122 35,122" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
  <line x1="75" y1="34" x2="75" y2="122" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
  <rect x="75" y="110" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>
  <text x="145" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Đáy bé = 24 m</text>
  <text x="150" y="143" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Đáy lớn = 36 m</text>
  <text x="85" y="84" font-size="13" font-weight="700" fill="#dc2626">h = 15 m</text>
</svg>`;

const SVG_G5_REV2_TRAP = `<svg viewBox="0 0 290 150" xmlns="http://www.w3.org/2000/svg">
  <polygon points="80,32 200,32 250,120 40,120" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
  <line x1="80" y1="32" x2="80" y2="120" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
  <rect x="80" y="108" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>
  <text x="140" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">6 cm</text>
  <text x="145" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">10 cm</text>
  <text x="90" y="80" font-size="13" font-weight="700" fill="#dc2626">h = 5 cm</text>
</svg>`;

const SVG_G5_REV2_SQCIRCLE = `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
  <rect x="65" y="22" width="110" height="110" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
  <circle cx="120" cy="77" r="55" fill="#ffffff" stroke="#047857" stroke-width="2.2"/>
  <line x1="65" y1="77" x2="175" y2="77" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
  <circle cx="120" cy="77" r="2.8" fill="#0f172a"/>
  <text x="120" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Cạnh hình vuông = 10 cm</text>
</svg>`;

const SVG_G5_REV2_TRI = `<svg viewBox="0 0 290 150" xmlns="http://www.w3.org/2000/svg">
  <polygon points="35,122 255,122 170,26" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>
  <line x1="170" y1="26" x2="170" y2="122" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
  <rect x="158" y="110" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>
  <text x="145" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Đáy = 42 m</text>
  <text x="178" y="80" font-size="12.5" font-weight="700" fill="#dc2626">h = 2/3 đáy</text>
</svg>`;

const SVG_G5_REV3_WHEEL = `<svg viewBox="0 0 230 150" xmlns="http://www.w3.org/2000/svg">
  <circle cx="115" cy="75" r="52" fill="#f1f5f9" stroke="#0369a1" stroke-width="3"/>
  <line x1="115" y1="75" x2="167" y2="75" stroke="#dc2626" stroke-width="2"/>
  <circle cx="115" cy="75" r="3.5" fill="#0f172a"/>
  <text x="140" y="67" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">r = 0,25 m</text>
</svg>`;

const SVG_G5_REV3_TRI = `<svg viewBox="0 0 270 145" xmlns="http://www.w3.org/2000/svg">
  <polygon points="40,118 230,118 100,26" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
  <line x1="100" y1="26" x2="100" y2="118" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
  <rect x="100" y="106" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>
  <text x="135" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Đáy = ? cm</text>
  <text x="110" y="78" font-size="12.5" font-weight="700" fill="#dc2626">h = 9 cm</text>
  <text x="175" y="96" font-size="12.5" font-weight="700" fill="#0369a1">S = 54 cm²</text>
</svg>`;

const SVG_G5_REV3_COMPOSITE = `<svg viewBox="0 0 320 165" xmlns="http://www.w3.org/2000/svg">
  <rect x="55" y="75" width="210" height="70" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
  <polygon points="85,22 235,22 265,75 55,75" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
  <line x1="85" y1="22" x2="85" y2="75" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/>
  <text x="160" y="15" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">14 m</text>
  <text x="160" y="160" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">20 m</text>
  <text x="276" y="114" font-size="12.5" font-weight="700" fill="#0369a1">12 m</text>
  <text x="92" y="54" font-size="12" font-weight="700" fill="#dc2626">h = 8 m</text>
</svg>`;

const SVG_G5_REV4_TABLE = `<svg viewBox="0 0 230 150" xmlns="http://www.w3.org/2000/svg">
  <circle cx="115" cy="75" r="52" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
  <line x1="115" y1="75" x2="167" y2="75" stroke="#dc2626" stroke-width="2"/>
  <circle cx="115" cy="75" r="3" fill="#0f172a"/>
  <text x="140" y="67" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">r = ?</text>
  <text x="115" y="143" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Chu vi C = 3,14 m</text>
</svg>`;

const SVG_G5_REV4_RIGHTTRI = `<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg">
  <polygon points="50,122 220,122 50,28" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>
  <rect x="50" y="110" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <text x="135" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">16 m</text>
  <text x="16" y="80" font-size="13" font-weight="700" fill="#0f172a">12,5 m</text>
</svg>`;

const SVG_G5_REV4_TRAPDIAG = `<svg viewBox="0 0 300 160" xmlns="http://www.w3.org/2000/svg">
  <polygon points="75,32 195,32 255,126 40,126" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
  <line x1="75" y1="32" x2="255" y2="126" stroke="#047857" stroke-width="2"/>
  <line x1="75" y1="32" x2="75" y2="126" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
  <rect x="75" y="114" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>
  <text x="64" y="27" font-size="13" font-weight="700" fill="#0f172a">A</text>
  <text x="200" y="27" font-size="13" font-weight="700" fill="#0f172a">B</text>
  <text x="260" y="132" font-size="13" font-weight="700" fill="#0f172a">C</text>
  <text x="26" y="132" font-size="13" font-weight="700" fill="#0f172a">D</text>
  <text x="72" y="142" font-size="12" font-weight="700" fill="#dc2626">H</text>
  <text x="135" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">8 cm</text>
  <text x="155" y="146" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">14 cm</text>
  <text x="84" y="84" font-size="12" font-weight="700" fill="#dc2626">6 cm</text>
</svg>`;

export const GRADE_5_REVIEW_SPECS_1_TO_4: G5ReviewExamSpec[] = [
  // ==================== ĐỀ TỔNG HỢP SỐ 1 ====================
  {
    reviewNumber: 1,
    title: 'ĐỀ ÔN LUYỆN TỔNG HỢP HK1 — ĐỀ SỐ 1 (TUẦN 1 – 18)',
    subtitle: 'Tổng hợp Chủ đề 1 – 6 (Số thập phân, Đo lường, Hình tam giác, Hình thang, Hình tròn) · Biết 40% – Hiểu 30% – Vận dụng 30%',
    mcqs: [
      {
        question: 'Giá trị của chữ số $7$ trong số thập phân $42,378$ là:',
        correct: '$0,07$',
        distractors: ['$7$', '$0,7$', '$0,007$'],
        explanation: 'Chữ số $7$ đứng ở hàng phần trăm nên có giá trị là $\\frac{7}{100} = 0,07$.',
      },
      {
        question: 'Hỗn số $3\\frac{4}{5}$ viết dưới dạng số thập phân là:',
        correct: '$3,8$',
        distractors: ['$3,45$', '$3,4$', '$3,08$'],
        explanation: 'Ta có $\\frac{4}{5} = \\frac{8}{10} = 0,8$, do đó $3\\frac{4}{5} = 3,8$.',
      },
      {
        question: 'Làm tròn số thập phân $18,463$ đến hàng phần mười, ta được:',
        correct: '$18,5$',
        distractors: ['$18,4$', '$18,46$', '$19$'],
        explanation: 'Chữ số hàng phần trăm là $6 \\ge 5$ nên ta làm tròn lên thành $18,5$.',
      },
      {
        question: 'Số thích hợp viết vào chỗ chấm: $5\\text{ ha} = \\dots\\text{ m}^2$ là:',
        correct: '$50\\,000$',
        distractors: ['$500$', '$5\\,000$', '$500\\,000$'],
        explanation: 'Vì $1\\text{ ha} = 10\\,000\\text{ m}^2$ nên $5\\text{ ha} = 50\\,000\\text{ m}^2$.',
      },
      {
        question: 'Giá trị của biểu thức $24,5 - 6,25 \\times 2$ là:',
        correct: '$12$',
        distractors: ['$36,5$', '$11,5$', '$12,25$'],
        explanation: 'Thực hiện nhân trước: $6,25 \\times 2 = 12,5$. Sau đó $24,5 - 12,5 = 12$.',
      },
      {
        question: 'Một hình tam giác có độ dài đáy $12\\text{ cm}$ và chiều cao tương ứng $7,5\\text{ cm}$ (như hình vẽ). Diện tích hình tam giác đó là:',
        svg: SVG_G5_REV1_TRI,
        correct: '$45\\text{ cm}^2$',
        distractors: ['$90\\text{ cm}^2$', '$39\\text{ cm}^2$', '$42,5\\text{ cm}^2$'],
        explanation: 'Diện tích hình tam giác là $S = \\frac{12 \\times 7,5}{2} = 45\\text{ cm}^2$.',
      },
      {
        question: 'Một sợi dây dài $15,6\\text{ m}$ được cắt thành $4$ đoạn dài bằng nhau. Nếu lấy $3$ đoạn dây như thế nối lại thì được đoạn dây dài bao nhiêu mét?',
        correct: '$11,7\\text{ m}$',
        distractors: ['$3,9\\text{ m}$', '$11,4\\text{ m}$', '$12,3\\text{ m}$'],
        explanation: 'Mỗi đoạn dây dài $15,6 : 4 = 3,9\\text{ m}$. Ba đoạn dài $3,9 \\times 3 = 11,7\\text{ m}$.',
      },
      {
        question: 'Một bồn hoa hình tròn có đường kính $4\\text{ m}$ (như hình vẽ). Chu vi của bồn hoa đó là:',
        svg: SVG_G5_REV1_CIRCLE,
        correct: '$12,56\\text{ m}$',
        distractors: ['$6,28\\text{ m}$', '$25,12\\text{ m}$', '$50,24\\text{ m}$'],
        explanation: 'Chu vi bồn hoa là $C = 4 \\times 3,14 = 12,56\\text{ m}$.',
      },
    ],
    q1Prompt: 'Viết số thập phân hoặc số tự nhiên thích hợp vào chỗ chấm:',
    q1Items: [
      { label: 'a', prompt: '$3\\text{ km } 45\\text{ m} =$', answer: '3,045', acceptedAnswers: ['3,045', '3.045'], unit: 'km' },
      { label: 'b', prompt: '$6\\text{ tấn } 80\\text{ kg} =$', answer: '6,08', acceptedAnswers: ['6,08', '6.08', '6,080'], unit: 'tấn' },
      { label: 'c', prompt: '$2\\text{ m}^2\\ 35\\text{ dm}^2 =$', answer: '2,35', acceptedAnswers: ['2,35', '2.35'], unit: 'm²' },
      { label: 'd', prompt: '$4,2\\text{ ha} =$', answer: '42000', acceptedAnswers: ['42000', '42 000', '42.000'], unit: 'm²' },
    ],
    q2aPrompt: 'Thực hiện phép cộng và phép nhân số thập phân sau:',
    q2aItems: [
      {
        id: 'q2a_1',
        expression: '$48,75 + 26,8$',
        operation: 'add',
        result: '75,55',
        stepsNote: 'Đặt tính thẳng hàng dấu phẩy: $48,75 + 26,80 = 75,55$.',
      },
      {
        id: 'q2a_2',
        expression: '$14,2 \\times 3,5$',
        operation: 'mul',
        result: '49,7',
        stepsNote: 'Nhân như số tự nhiên $142 \\times 35 = 4970$, tách 2 chữ số phần thập phân được $49,70 = 49,7$.',
      },
    ],
    q2bPrompt: 'Vận dụng tính chất giao hoán, kết hợp, phân phối để tính thuận tiện:',
    q2bItems: [
      {
        id: 'q2b_1',
        expression: '$12,45 + 7,8 + 17,55 + 2,2$',
        result: '40',
        solutionSteps: ['$(12,45 + 17,55) + (7,8 + 2,2)$', '$30 + 10$', '$40$'],
      },
      {
        id: 'q2b_2',
        expression: '$4,8 \\times 6,7 + 4,8 \\times 3,3$',
        result: '48',
        solutionSteps: ['$4,8 \\times (6,7 + 3,3)$', '$4,8 \\times 10$', '$48$'],
      },
    ],
    q3Prompt: 'Bảng sau ghi lại diện tích các khu vườn cây ăn quả của một nông trại:',
    q3Table: {
      headers: ['Khu vườn', 'Vườn cam', 'Vườn bưởi', 'Vườn xoài', 'Vườn nhãn'],
      rows: [['Diện tích (ha)', '1,8', '2,35', '1,65', '2,2']],
    },
    q3Items: [
      {
        label: 'a',
        prompt: 'Tính tổng diện tích cả $4$ khu vườn của nông trại đó (đơn vị: $\\text{ha}$).',
        answer: '8 ha',
        solutionSteps: ['Tổng diện tích: $(1,8 + 2,2) + (2,35 + 1,65) = 4 + 4 = 8\\text{ (ha)}$.'],
      },
      {
        label: 'b',
        prompt: 'Diện tích vườn bưởi nhiều hơn diện tích vườn xoài bao nhiêu mét vuông?',
        answer: '7000 m²',
        solutionSteps: ['Hiệu diện tích: $2,35 - 1,65 = 0,7\\text{ (ha)}$.', 'Đổi $0,7\\text{ ha} = 7\\,000\\text{ m}^2$.'],
      },
    ],
    q4Prompt: 'Một thửa ruộng hình thang có đáy lớn $36\\text{ m}$, đáy bé $24\\text{ m}$ và chiều cao $15\\text{ m}$ (như hình vẽ). Trung bình cứ $100\\text{ m}^2$ thu hoạch được $65\\text{ kg}$ thóc. Hỏi cả thửa ruộng đó thu hoạch được bao nhiêu ki-lô-gam thóc?',
    q4Svg: SVG_G5_REV1_TRAP,
    q4Steps: [
      'Diện tích thửa ruộng hình thang là: $(36 + 24) \\times 15 : 2 = 450\\text{ (m}^2\\text{)}$.',
      'Số ki-lô-gam thóc thu hoạch được trên cả thửa ruộng là: $450 : 100 \\times 65 = 292,5\\text{ (kg)}$.',
    ],
    q4Answer: '292,5 kg',
    q4Rubric: [
      'Tính đúng diện tích thửa ruộng hình thang ($450\\text{ m}^2$): 0,75 điểm.',
      'Tính đúng sản lượng thóc ($292,5\\text{ kg}$) và ghi đáp số: 0,75 điểm.',
    ],
    q5Prompt: 'Tính bằng cách thuận tiện nhất giá trị biểu thức: $A = 0,25 \\times 12,8 \\times 4 + 3,6 \\times 2,5 \\times 0,4$.',
    q5Steps: [
      'Nhóm các cặp số có tích bằng $1$: $A = (0,25 \\times 4) \\times 12,8 + 3,6 \\times (2,5 \\times 0,4)$.',
      '$A = 1 \\times 12,8 + 3,6 \\times 1 = 12,8 + 3,6 = 16,4$.',
    ],
    q5Answer: '16,4',
    q5Rubric: ['Nhóm đúng $(0,25 \\times 4)$ và $(2,5 \\times 0,4)$ và tính đúng kết quả $16,4$: 0,5 điểm.'],
  },

  // ==================== ĐỀ TỔNG HỢP SỐ 2 ====================
  {
    reviewNumber: 2,
    title: 'ĐỀ ÔN LUYỆN TỔNG HỢP HK1 — ĐỀ SỐ 2 (TUẦN 1 – 18)',
    subtitle: 'Tổng hợp Chủ đề 1 – 6 (Phân số, Số thập phân, Đơn vị diện tích, Hình phẳng) · Biết 40% – Hiểu 30% – Vận dụng 30%',
    mcqs: [
      {
        question: 'Phân số thập phân $\\frac{207}{100}$ viết dưới dạng số thập phân là:',
        correct: '$2,07$',
        distractors: ['$20,7$', '$0,207$', '$2,7$'],
        explanation: '$\\frac{207}{100} = 2\\frac{7}{100} = 2,07$.',
      },
      {
        question: 'Trong các số thập phân $5,42$; $5,24$; $5,402$; $5,429$, số lớn nhất là:',
        correct: '$5,429$',
        distractors: ['$5,42$', '$5,402$', '$5,24$'],
        explanation: 'So sánh từng hàng: $5,429 > 5,420 > 5,402 > 5,240$.',
      },
      {
        question: 'Kết quả của phép nhân nhẩm $7,35 \\times 100$ là:',
        correct: '$735$',
        distractors: ['$73,5$', '$0,0735$', '$7\\,350$'],
        explanation: 'Nhân một số thập phân với $100$ ta chuyển dấu phẩy sang phải $2$ chữ số được $735$.',
      },
      {
        question: 'Diện tích của một hình tròn có bán kính $r = 3\\text{ cm}$ là:',
        correct: '$28,26\\text{ cm}^2$',
        distractors: ['$18,84\\text{ cm}^2$', '$9,42\\text{ cm}^2$', '$56,52\\text{ cm}^2$'],
        explanation: 'Diện tích hình tròn là $S = 3 \\times 3 \\times 3,14 = 28,26\\text{ cm}^2$.',
      },
      {
        question: 'Kết quả của phép cộng phân số $\\frac{3}{4} + \\frac{5}{6}$ là:',
        correct: '$\\frac{19}{12}$',
        distractors: ['$\\frac{8}{10}$', '$\\frac{17}{12}$', '$\\frac{15}{24}$'],
        explanation: 'Quy đồng mẫu số chung là $12$: $\\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12}$.',
      },
      {
        question: 'Diện tích của hình thang có kích thước như hình vẽ bên dưới là:',
        svg: SVG_G5_REV2_TRAP,
        correct: '$40\\text{ cm}^2$',
        distractors: ['$80\\text{ cm}^2$', '$30\\text{ cm}^2$', '$45\\text{ cm}^2$'],
        explanation: 'Diện tích hình thang là $S = \\frac{(10 + 6) \\times 5}{2} = 40\\text{ cm}^2$.',
      },
      {
        question: 'Mua $3,5\\text{ kg}$ táo hết $122\\,500$ đồng. Hỏi mua $2\\text{ kg}$ táo cùng loại hết bao nhiêu tiền?',
        correct: '$70\\,000$ đồng',
        distractors: ['$35\\,000$ đồng', '$85\\,000$ đồng', '$65\\,000$ đồng'],
        explanation: 'Giá $1\\text{ kg}$ táo là $122\\,500 : 3,5 = 35\\,000$ đồng. Mua $2\\text{ kg}$ hết $35\\,000 \\times 2 = 70\\,000$ đồng.',
      },
      {
        question: 'Một khu đất hình chữ nhật có chiều dài $400\\text{ m}$, chiều rộng $250\\text{ m}$. Diện tích khu đất đó tính bằng héc-ta là:',
        correct: '$10\\text{ ha}$',
        distractors: ['$1\\text{ ha}$', '$100\\text{ ha}$', '$0,1\\text{ ha}$'],
        explanation: 'Diện tích khu đất là $400 \\times 250 = 100\\,000\\text{ m}^2 = 10\\text{ ha}$.',
      },
    ],
    q1Prompt: 'Điền số thích hợp vào chỗ chấm:',
    q1Items: [
      { label: 'a', prompt: '$12\\text{ m } 6\\text{ cm} =$', answer: '12,06', acceptedAnswers: ['12,06', '12.06'], unit: 'm' },
      { label: 'b', prompt: '$4\\text{ kg } 250\\text{ g} =$', answer: '4,25', acceptedAnswers: ['4,25', '4.25', '4,250'], unit: 'kg' },
      { label: 'c', prompt: '$0,35\\text{ km}^2 =$', answer: '35', acceptedAnswers: ['35'], unit: 'ha' },
      { label: 'd', prompt: 'Làm tròn $29,748$ đến hàng phần trăm:', answer: '29,75', acceptedAnswers: ['29,75', '29.75'] },
    ],
    q2aPrompt: 'Thực hiện phép trừ và phép chia số thập phân sau:',
    q2aItems: [
      {
        id: 'q2a_1',
        expression: '$92,4 - 37,65$',
        operation: 'sub',
        result: '54,75',
        stepsNote: 'Viết $92,4 = 92,40$ rồi đặt tính thẳng hàng dấu phẩy: $92,40 - 37,65 = 54,75$.',
      },
      {
        id: 'q2a_2',
        expression: '$58,5 : 4,5$',
        operation: 'div',
        result: '13',
        stepsNote: 'Chuyển dấu phẩy cùng sang phải 1 chữ số: $585 : 45 = 13$.',
      },
    ],
    q2bPrompt: 'Tính giá trị các biểu thức sau bằng cách thuận tiện:',
    q2bItems: [
      {
        id: 'q2b_1',
        expression: '$2,5 \\times 7,8 \\times 4$',
        result: '78',
        solutionSteps: ['$(2,5 \\times 4) \\times 7,8$', '$10 \\times 7,8$', '$78$'],
      },
      {
        id: 'q2b_2',
        expression: '$15,6 \\times 8,4 - 15,6 \\times 7,4$',
        result: '15,6',
        solutionSteps: ['$15,6 \\times (8,4 - 7,4)$', '$15,6 \\times 1$', '$15,6$'],
      },
    ],
    q3Prompt: 'Một tấm bìa hình vuông cạnh $10\\text{ cm}$. Người ta vẽ một hình tròn lớn nhất vừa khít bên trong hình vuông đó (như hình vẽ):',
    q3Svg: SVG_G5_REV2_SQCIRCLE,
    q3Items: [
      {
        label: 'a',
        prompt: 'Tính chu vi hình tròn vẽ bên trong hình vuông.',
        answer: '31,4 cm',
        solutionSteps: ['Đường kính hình tròn bằng cạnh hình vuông là $10\\text{ cm}$.', 'Chu vi hình tròn là: $10 \\times 3,14 = 31,4\\text{ (cm)}$.'],
      },
      {
        label: 'b',
        prompt: 'Tính diện tích phần bìa còn thừa (phần tô màu xanh) xung quanh hình tròn.',
        answer: '21,5 cm²',
        solutionSteps: [
          'Diện tích hình vuông: $10 \\times 10 = 100\\text{ (cm}^2\\text{)}$.',
          'Bán kính hình tròn: $10 : 2 = 5\\text{ (cm)}$; diện tích hình tròn: $5 \\times 5 \\times 3,14 = 78,5\\text{ (cm}^2\\text{)}$.',
          'Diện tích phần bìa còn thừa: $100 - 78,5 = 21,5\\text{ (cm}^2\\text{)}$.',
        ],
      },
    ],
    q4Prompt: 'Một mảnh vườn hình tam giác có độ dài đáy là $42\\text{ m}$, chiều cao bằng $\\frac{2}{3}$ độ dài đáy (như hình vẽ). Người ta dành $0,4$ diện tích mảnh vườn để trồng rau, phần diện tích còn lại để trồng hoa. Tính diện tích phần đất trồng hoa.',
    q4Svg: SVG_G5_REV2_TRI,
    q4Steps: [
      'Chiều cao của mảnh vườn hình tam giác là: $42 \\times \\frac{2}{3} = 28\\text{ (m)}$.',
      'Diện tích của mảnh vườn là: $42 \\times 28 : 2 = 588\\text{ (m}^2\\text{)}$.',
      'Diện tích phần đất trồng rau là: $588 \\times 0,4 = 235,2\\text{ (m}^2\\text{)}$.',
      'Diện tích phần đất trồng hoa là: $588 - 235,2 = 352,8\\text{ (m}^2\\text{)}$.',
    ],
    q4Answer: '352,8 m²',
    q4Rubric: [
      'Tính đúng chiều cao ($28\\text{ m}$) và diện tích mảnh vườn ($588\\text{ m}^2$): 0,75 điểm.',
      'Tính đúng diện tích trồng rau ($235,2\\text{ m}^2$) và diện tích trồng hoa ($352,8\\text{ m}^2$): 0,75 điểm.',
    ],
    q5Prompt: 'Tìm số thập phân $x$, biết: $x \\times 4,5 + x \\times 5,5 = 38,4$.',
    q5Steps: [
      'Áp dụng tính chất phân phối: $x \\times (4,5 + 5,5) = 38,4$.',
      '$x \\times 10 = 38,4 \\Rightarrow x = 38,4 : 10 = 3,84$.',
    ],
    q5Answer: '3,84',
    q5Rubric: ['Đưa về $x \\times 10 = 38,4$ và tìm đúng $x = 3,84$: 0,5 điểm.'],
  },

  // ==================== ĐỀ TỔNG HỢP SỐ 3 ====================
  {
    reviewNumber: 3,
    title: 'ĐỀ ÔN LUYỆN TỔNG HỢP HK1 — ĐỀ SỐ 3 (TUẦN 1 – 18)',
    subtitle: 'Tổng hợp Chủ đề 1 – 6 (Số thập phân, Phép chia có dư, Hình ghép phẳng) · Biết 40% – Hiểu 30% – Vận dụng 30%',
    mcqs: [
      {
        question: 'Số thập phân "Ba mươi lăm phẩy không trăm linh chín" được viết là:',
        correct: '$35,009$',
        distractors: ['$35,09$', '$35,9$', '$305,009$'],
        explanation: 'Phần nguyên là $35$; phần thập phân là $009$ (chín phần nghìn), viết là $35,009$.',
      },
      {
        question: 'Kết quả của phép chia nhẩm $46,8 : 0,1$ là:',
        correct: '$468$',
        distractors: ['$4,68$', '$0,468$', '$4\\,680$'],
        explanation: 'Chia một số cho $0,1$ ta chuyển dấu phẩy sang phải $1$ chữ số, được $468$.',
      },
      {
        question: 'Làm tròn số thập phân $64,519$ đến hàng đơn vị (số tự nhiên gần nhất) ta được:',
        correct: '$65$',
        distractors: ['$64$', '$64,5$', '$60$'],
        explanation: 'Chữ số hàng phần mười là $5 \\ge 5$ nên làm tròn lên thành $65$.',
      },
      {
        question: 'Số thích hợp điền vào chỗ chấm: $2\\text{ km}^2 = \\dots\\text{ ha}$ là:',
        correct: '$200$',
        distractors: ['$20$', '$2\\,000$', '$20\\,000$'],
        explanation: 'Vì $1\\text{ km}^2 = 100\\text{ ha}$ nên $2\\text{ km}^2 = 200\\text{ ha}$.',
      },
      {
        question: 'Phân số $\\frac{7}{8}$ viết dưới dạng số thập phân là:',
        correct: '$0,875$',
        distractors: ['$0,78$', '$0,85$', '$0,825$'],
        explanation: 'Thực hiện phép chia $7 : 8 = 0,875$ (hoặc $\\frac{7 \\times 125}{8 \\times 125} = \\frac{875}{1000} = 0,875$).',
      },
      {
        question: 'Một bánh xe hình tròn có bán kính $r = 0,25\\text{ m}$ (như hình vẽ). Khi bánh xe lăn trọn $1$ vòng trên mặt đất thì đi được quãng đường dài:',
        svg: SVG_G5_REV3_WHEEL,
        correct: '$1,57\\text{ m}$',
        distractors: ['$0,785\\text{ m}$', '$3,14\\text{ m}$', '$1,9625\\text{ m}$'],
        explanation: 'Quãng đường đi được bằng chu vi bánh xe: $0,25 \\times 2 \\times 3,14 = 1,57\\text{ m}$.',
      },
      {
        question: 'Một thùng có $18,6\\text{ l}$ dầu. Người ta rót đều vào các chai, mỗi chai chứa $0,75\\text{ l}$. Hỏi rót đầy được nhiều nhất bao nhiêu chai và còn thừa bao nhiêu lít dầu?',
        correct: '$24$ chai và thừa $0,6\\text{ l}$',
        distractors: ['$24$ chai và thừa $0,06\\text{ l}$', '$25$ chai và không thừa', '$23$ chai và thừa $1,35\\text{ l}$'],
        explanation: 'Ta có $24 \\times 0,75 = 18\\text{ l}$, còn thừa $18,6 - 18 = 0,6\\text{ l}$ ($0,6 < 0,75$).',
      },
      {
        question: 'Một hình tam giác có diện tích $54\\text{ cm}^2$ và chiều cao $9\\text{ cm}$ (như hình vẽ). Độ dài cạnh đáy tương ứng là:',
        svg: SVG_G5_REV3_TRI,
        correct: '$12\\text{ cm}$',
        distractors: ['$6\\text{ cm}$', '$18\\text{ cm}$', '$10,8\\text{ cm}$'],
        explanation: 'Độ dài cạnh đáy là $a = \\frac{S \\times 2}{h} = \\frac{54 \\times 2}{9} = 12\\text{ cm}$.',
      },
    ],
    q1Prompt: 'Viết số thập phân thích hợp vào chỗ chấm:',
    q1Items: [
      { label: 'a', prompt: '$7\\text{ dm } 4\\text{ mm} =$', answer: '7,04', acceptedAnswers: ['7,04', '7.04'], unit: 'dm' },
      { label: 'b', prompt: '$9\\text{ tạ } 5\\text{ kg} =$', answer: '9,05', acceptedAnswers: ['9,05', '9.05'], unit: 'tạ' },
      { label: 'c', prompt: '$1\\,500\\text{ m}^2 =$', answer: '0,15', acceptedAnswers: ['0,15', '0.15'], unit: 'ha' },
      { label: 'd', prompt: '$3\\frac{3}{4} =$', answer: '3,75', acceptedAnswers: ['3,75', '3.75'] },
    ],
    q2aPrompt: 'Đặt tính rồi tính các phép tính sau:',
    q2aItems: [
      {
        id: 'q2a_1',
        expression: '$135,6 + 48,79$',
        operation: 'add',
        result: '184,39',
        stepsNote: 'Viết $135,60 + 48,79 = 184,39$.',
      },
      {
        id: 'q2a_2',
        expression: '$24,6 \\times 2,5$',
        operation: 'mul',
        result: '61,5',
        stepsNote: 'Tính $246 \\times 25 = 6150$, tách 2 chữ số phần thập phân được $61,50 = 61,5$.',
      },
    ],
    q2bPrompt: 'Tính bằng cách thuận tiện:',
    q2bItems: [
      {
        id: 'q2b_1',
        expression: '$0,125 \\times 6,4 \\times 8$',
        result: '6,4',
        solutionSteps: ['$(0,125 \\times 8) \\times 6,4$', '$1 \\times 6,4$', '$6,4$'],
      },
      {
        id: 'q2b_2',
        expression: '$9,25 \\times 7,6 + 9,25 \\times 1,4 + 9,25$',
        result: '92,5',
        solutionSteps: ['$9,25 \\times (7,6 + 1,4 + 1)$', '$9,25 \\times 10$', '$92,5$'],
      },
    ],
    q3Prompt: 'Bảng thống kê lượng gạo bán ra trong $4$ ngày của một cửa hàng lương thực:',
    q3Table: {
      headers: ['Ngày', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'],
      rows: [['Lượng gạo (tạ)', '2,4', '3,15', '2,85', '3,6']],
    },
    q3Items: [
      {
        label: 'a',
        prompt: 'Trung bình mỗi ngày cửa hàng bán được bao nhiêu tạ gạo?',
        answer: '3 tạ',
        solutionSteps: [
          'Tổng lượng gạo trong 4 ngày: $(2,4 + 3,6) + (3,15 + 2,85) = 6 + 6 = 12\\text{ (tạ)}$.',
          'Trung bình mỗi ngày bán: $12 : 4 = 3\\text{ (tạ)}$.',
        ],
      },
      {
        label: 'b',
        prompt: 'Tổng lượng gạo cửa hàng bán được trong $4$ ngày đó bằng bao nhiêu ki-lô-gam?',
        answer: '1200 kg',
        solutionSteps: ['Đổi $12\\text{ tạ} = 1\\,200\\text{ kg}$.'],
      },
    ],
    q4Prompt: 'Một sân chơi gồm một hình chữ nhật dài $20\\text{ m}$, rộng $12\\text{ m}$ ghép liền với một hình thang có đáy lớn $20\\text{ m}$, đáy bé $14\\text{ m}$ và chiều cao $8\\text{ m}$ (như hình vẽ). Người ta lát kín sân chơi đó bằng gạch vuông, biết cứ $1\\text{ m}^2$ cần $4$ viên gạch. Hỏi cần tất cả bao nhiêu viên gạch?',
    q4Svg: SVG_G5_REV3_COMPOSITE,
    q4Steps: [
      'Diện tích phần hình chữ nhật là: $20 \\times 12 = 240\\text{ (m}^2\\text{)}$.',
      'Diện tích phần hình thang là: $(20 + 14) \\times 8 : 2 = 136\\text{ (m}^2\\text{)}$.',
      'Tổng diện tích sân chơi là: $240 + 136 = 376\\text{ (m}^2\\text{)}$.',
      'Số viên gạch cần dùng là: $376 \\times 4 = 1\\,504\\text{ (viên gạch)}$.',
    ],
    q4Answer: '1504 viên gạch',
    q4Rubric: [
      'Tính đúng diện tích từng phần ($240\\text{ m}^2$ và $136\\text{ m}^2$) và tổng diện tích ($376\\text{ m}^2$): 1,0 điểm.',
      'Tính đúng số viên gạch ($1504$ viên gạch) và ghi đáp số: 0,5 điểm.',
    ],
    q5Prompt: 'Khi chuyển dấu phẩy của một số thập phân sang bên phải một chữ số thì số đó tăng thêm $22,05$ đơn vị. Tìm số thập phân ban đầu.',
    q5Steps: [
      'Chuyển dấu phẩy sang phải $1$ chữ số thì số mới gấp $10$ lần số ban đầu.',
      'Hiệu giữa số mới và số ban đầu bằng $10 - 1 = 9$ lần số ban đầu.',
      'Số thập phân ban đầu là: $22,05 : 9 = 2,45$.',
    ],
    q5Answer: '2,45',
    q5Rubric: ['Lập luận đúng số tăng thêm bằng $9$ lần số ban đầu và tính đúng $2,45$: 0,5 điểm.'],
  },

  // ==================== ĐỀ TỔNG HỢP SỐ 4 ====================
  {
    reviewNumber: 4,
    title: 'ĐỀ ÔN LUYỆN TỔNG HỢP HK1 — ĐỀ SỐ 4 (TUẦN 1 – 18)',
    subtitle: 'Tổng hợp Chủ đề 1 – 6 (Số thập phân, Phân số, Diện tích hình thang – tam giác – hình tròn) · Biết 40% – Hiểu 30% – Vận dụng 30%',
    mcqs: [
      {
        question: 'Trong số thập phân $108,524$, chữ số $5$ thuộc hàng nào?',
        correct: 'Hàng phần mười',
        distractors: ['Hàng đơn vị', 'Hàng phần trăm', 'Hàng phần nghìn'],
        explanation: 'Chữ số đầu tiên ngay sau dấu phẩy là hàng phần mười.',
      },
      {
        question: 'Số thập phân thích hợp điền vào chỗ chấm: $6\\text{ l } 75\\text{ ml} = \\dots\\text{ l}$ là:',
        correct: '$6,075$',
        distractors: ['$6,75$', '$60,75$', '$6,0075$'],
        explanation: 'Vì $1\\text{ l} = 1\\,000\\text{ ml}$ nên $75\\text{ ml} = 0,075\\text{ l}$; vậy $6\\text{ l } 75\\text{ ml} = 6,075\\text{ l}$.',
      },
      {
        question: 'Kết quả của phép nhân nhẩm $125,4 \\times 0,01$ là:',
        correct: '$1,254$',
        distractors: ['$12,54$', '$0,1254$', '$12\\,540$'],
        explanation: 'Nhân với $0,01$ ta chuyển dấu phẩy sang trái $2$ chữ số, được $1,254$.',
      },
      {
        question: 'Công thức tính diện tích $S$ của hình thang có độ dài hai đáy $a, b$ và chiều cao $h$ (cùng đơn vị đo) là:',
        correct: '$S = \\frac{(a + b) \\times h}{2}$',
        distractors: ['$S = (a + b) \\times h$', '$S = \\frac{a \\times b \\times h}{2}$', '$S = \\frac{(a - b) \\times h}{2}$'],
        explanation: 'Diện tích hình thang bằng tổng độ dài hai đáy nhân chiều cao (cùng đơn vị đo) rồi chia cho $2$.',
      },
      {
        question: 'Giá trị của biểu thức $\\frac{5}{3} - \\frac{3}{4} \\times \\frac{2}{3}$ là:',
        correct: '$\\frac{7}{6}$',
        distractors: ['$\\frac{11}{18}$', '$\\frac{5}{6}$', '$\\frac{13}{6}$'],
        explanation: 'Ta có $\\frac{3}{4} \\times \\frac{2}{3} = \\frac{1}{2}$. Sau đó $\\frac{5}{3} - \\frac{1}{2} = \\frac{10 - 3}{6} = \\frac{7}{6}$.',
      },
      {
        question: 'Một mặt bàn hình tròn có chu vi $3,14\\text{ m}$ (như hình vẽ). Bán kính của mặt bàn đó là:',
        svg: SVG_G5_REV4_TABLE,
        correct: '$0,5\\text{ m}$',
        distractors: ['$1\\text{ m}$', '$0,25\\text{ m}$', '$1,57\\text{ m}$'],
        explanation: 'Đường kính $d = 3,14 : 3,14 = 1\\text{ m}$. Bán kính $r = 1 : 2 = 0,5\\text{ m}$.',
      },
      {
        question: 'Một khu rừng hình chữ nhật có chiều dài $1,5\\text{ km}$ và chiều rộng $800\\text{ m}$. Diện tích khu rừng đó là bao nhiêu héc-ta?',
        correct: '$120\\text{ ha}$',
        distractors: ['$12\\text{ ha}$', '$1\\,200\\text{ ha}$', '$1,2\\text{ ha}$'],
        explanation: 'Đổi $1,5\\text{ km} = 1\\,500\\text{ m}$. Diện tích $1\\,500 \\times 800 = 1\\,200\\,000\\text{ m}^2 = 120\\text{ ha}$.',
      },
      {
        question: 'Một mảnh đất hình tam giác vuông có hai cạnh góc vuông dài $16\\text{ m}$ và $12,5\\text{ m}$ (như hình vẽ). Diện tích mảnh đất đó là:',
        svg: SVG_G5_REV4_RIGHTTRI,
        correct: '$100\\text{ m}^2$',
        distractors: ['$200\\text{ m}^2$', '$112,5\\text{ m}^2$', '$96\\text{ m}^2$'],
        explanation: 'Diện tích tam giác vuông bằng tích hai cạnh góc vuông chia $2$: $16 \\times 12,5 : 2 = 100\\text{ m}^2$.',
      },
    ],
    q1Prompt: 'Điền số thích hợp vào chỗ chấm:',
    q1Items: [
      { label: 'a', prompt: '$8\\text{ m } 9\\text{ dm} =$', answer: '8,9', acceptedAnswers: ['8,9', '8.9'], unit: 'm' },
      { label: 'b', prompt: '$3\\text{ tấn } 45\\text{ kg} =$', answer: '3,045', acceptedAnswers: ['3,045', '3.045'], unit: 'tấn' },
      { label: 'c', prompt: '$450\\text{ cm}^2 =$', answer: '4,5', acceptedAnswers: ['4,5', '4.5'], unit: 'dm²' },
      { label: 'd', prompt: 'Làm tròn $7,384$ đến hàng phần mười:', answer: '7,4', acceptedAnswers: ['7,4', '7.4'] },
    ],
    q2aPrompt: 'Đặt tính rồi tính:',
    q2aItems: [
      {
        id: 'q2a_1',
        expression: '$80,5 - 24,86$',
        operation: 'sub',
        result: '55,64',
        stepsNote: 'Viết $80,50 - 24,86 = 55,64$.',
      },
      {
        id: 'q2a_2',
        expression: '$75,6 : 3,6$',
        operation: 'div',
        result: '21',
        stepsNote: 'Chuyển dấu phẩy cùng sang phải 1 chữ số: $756 : 36 = 21$.',
      },
    ],
    q2bPrompt: 'Tính bằng cách thuận tiện:',
    q2bItems: [
      {
        id: 'q2b_1',
        expression: '$18,35 + 9,6 + 1,65 + 10,4$',
        result: '40',
        solutionSteps: ['$(18,35 + 1,65) + (9,6 + 10,4)$', '$20 + 20$', '$40$'],
      },
      {
        id: 'q2b_2',
        expression: '$12,5 \\times 3,7 \\times 0,8$',
        result: '37',
        solutionSteps: ['$(12,5 \\times 0,8) \\times 3,7$', '$10 \\times 3,7$', '$37$'],
      },
    ],
    q3Prompt: 'Cho hình thang $ABCD$ có đáy bé $AB = 8\\text{ cm}$, đáy lớn $CD = 14\\text{ cm}$ và chiều cao $AH = 6\\text{ cm}$ (như hình vẽ):',
    q3Svg: SVG_G5_REV4_TRAPDIAG,
    q3Items: [
      {
        label: 'a',
        prompt: 'Tính diện tích hình thang $ABCD$.',
        answer: '66 cm²',
        solutionSteps: ['Diện tích hình thang $ABCD$ là: $(8 + 14) \\times 6 : 2 = 66\\text{ (cm}^2\\text{)}$.'],
      },
      {
        label: 'b',
        prompt: 'Tính diện tích hình tam giác $ACD$.',
        answer: '42 cm²',
        solutionSteps: ['Tam giác $ACD$ có đáy $CD = 14\\text{ cm}$ và chiều cao $AH = 6\\text{ cm}$.', 'Diện tích tam giác $ACD$ là: $14 \\times 6 : 2 = 42\\text{ (cm}^2\\text{)}$.'],
      },
    ],
    q4Prompt: 'Một xe tải chở $3$ loại hàng: gạo, đường và đậu. Khối lượng gạo là $2,45$ tấn, khối lượng đường ít hơn gạo $0,8$ tấn, còn khối lượng đậu bằng một nửa tổng khối lượng gạo và đường. Hỏi cả xe tải đó chở tất cả bao nhiêu ki-lô-gam hàng?',
    q4Steps: [
      'Khối lượng đường là: $2,45 - 0,8 = 1,65\\text{ (tấn)}$.',
      'Tổng khối lượng gạo và đường là: $2,45 + 1,65 = 4,1\\text{ (tấn)}$.',
      'Khối lượng đậu là: $4,1 : 2 = 2,05\\text{ (tấn)}$.',
      'Tổng khối lượng cả $3$ loại hàng là: $4,1 + 2,05 = 6,15\\text{ (tấn)} = 6\\,150\\text{ kg}$.',
    ],
    q4Answer: '6150 kg',
    q4Rubric: [
      'Tính đúng khối lượng đường ($1,65$ tấn) và khối lượng đậu ($2,05$ tấn): 0,75 điểm.',
      'Tính đúng tổng khối lượng ($6,15$ tấn) và đổi đúng ra $6\\,150\\text{ kg}$: 0,75 điểm.',
    ],
    q5Prompt: 'Một hình tròn nhỏ có bán kính $2\\text{ cm}$. Một hình tròn lớn có bán kính gấp đôi bán kính hình tròn nhỏ. Hỏi diện tích hình tròn lớn lớn hơn diện tích hình tròn nhỏ bao nhiêu xăng-ti-mét vuông?',
    q5Steps: [
      'Bán kính hình tròn lớn là: $2 \\times 2 = 4\\text{ (cm)}$.',
      'Diện tích hình tròn nhỏ là: $2 \\times 2 \\times 3,14 = 12,56\\text{ (cm}^2\\text{)}$.',
      'Diện tích hình tròn lớn là: $4 \\times 4 \\times 3,14 = 50,24\\text{ (cm}^2\\text{)}$.',
      'Phần diện tích lớn hơn là: $50,24 - 12,56 = 37,68\\text{ (cm}^2\\text{)}$.',
    ],
    q5Answer: '37,68 cm²',
    q5Rubric: ['Tính đúng diện tích hai hình tròn và hiệu diện tích $37,68\\text{ cm}^2$: 0,5 điểm.'],
  },
];
