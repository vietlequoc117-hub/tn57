import type { G7ReviewExamSpec } from './grade7Types.ts';
import {
  svgAnglePair,
  svgCongruentTriangles,
  svgGeneralTriangle,
  svgLineChart,
  svgNumberLine,
  svgParallelTransversal,
  svgPieChart,
  svgRightTriangle,
} from './mathHelpers.ts';

const svgAngleBisectorIsosceles = `<svg viewBox="0 0 320 175" xmlns="http://www.w3.org/2000/svg">
  <line x1="48" y1="142" x2="270" y2="142" stroke="#0f172a" stroke-width="2"/>
  <line x1="48" y1="142" x2="180" y2="28" stroke="#0f172a" stroke-width="2"/>
  <line x1="48" y1="142" x2="255" y2="66" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="5 3"/>
  <line x1="138" y1="64" x2="184" y2="142" stroke="#64748b" stroke-width="1.5"/>
  <line x1="138" y1="64" x2="225" y2="77" stroke="#059669" stroke-width="1.6"/>
  <line x1="184" y1="142" x2="225" y2="77" stroke="#059669" stroke-width="1.6"/>
  <circle cx="48" cy="142" r="3" fill="#0f172a"/>
  <circle cx="138" cy="64" r="3.5" fill="#dc2626"/>
  <circle cx="184" cy="142" r="3.5" fill="#dc2626"/>
  <circle cx="225" cy="77" r="3.5" fill="#059669"/>
  <text x="36" y="152" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" font-style="italic" fill="#0f172a">O</text>
  <text x="184" y="24" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" font-style="italic" fill="#0f172a">x</text>
  <text x="276" y="146" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" font-style="italic" fill="#0f172a">y</text>
  <text x="262" y="64" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" font-style="italic" fill="#0284c7">z</text>
  <text x="124" y="58" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" font-style="italic" fill="#dc2626">A</text>
  <text x="184" y="160" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" font-style="italic" fill="#dc2626">B</text>
  <text x="234" y="92" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" font-style="italic" fill="#059669">C</text>
  <text x="84" y="132" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="#dc2626">60°</text>
</svg>`;

export const GRADE_7_REVIEW_1_TO_4: G7ReviewExamSpec[] = [
  // =========================================================================
  // ĐỀ TỔNG HỢP SỐ 1 (Tuần 1 – 18 | Biết 40% – Hiểu 30% – Vận dụng 30%)
  // =========================================================================
  {
    reviewNumber: 1,
    title: 'ĐỀ ÔN LUYỆN TỔNG HỢP SỐ 1 (TUẦN 1 – 18) — TOÁN LỚP 7',
    subtitle: 'Tổng hợp Học kì 1 (Chương I – V) · Ma trận: Biết 40% – Hiểu 30% – Vận dụng 30%',
    timeMinutes: 90,
    mcqs: [
      // 8 câu Biết (2,0đ)
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Số đối của số hữu tỉ -\\frac{7}{9} là:',
        correct: '\\frac{7}{9}',
        distractors: ['-\\frac{9}{7}', '\\frac{9}{7}', '-\\frac{7}{9}'],
        explanation: 'Số đối của -\\frac{7}{9} là \\frac{7}{9} vì -\\frac{7}{9} + \\frac{7}{9} = 0.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Kết quả phép tính (\\frac{2}{3})^2 · (\\frac{2}{3})^3 viết dưới dạng một lũy thừa là:',
        correct: '(\\frac{2}{3})^5',
        distractors: ['(\\frac{2}{3})^6', '(\\frac{4}{9})^5', '(\\frac{2}{3})^1'],
        explanation: 'Nhân hai lũy thừa cùng cơ số: giữ nguyên cơ số và cộng hai số mũ (2 + 3 = 5).',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Căn bậc hai số học của 64 là:',
        correct: '8',
        distractors: ['-8', '32', '16'],
        explanation: 'Vì 8 > 0 và 8^2 = 64 nên \\sqrt{64} = 8.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Trong các số sau, số nào là số vô tỉ?',
        correct: '\\sqrt{11}',
        distractors: ['\\sqrt{49}', '0,(4)', '-\\frac{5}{6}'],
        explanation: '11 không là số chính phương nên \\sqrt{11} là số vô tỉ.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'biet',
        question: 'Hai góc đối đỉnh thì luôn có tính chất nào sau đây?',
        correct: 'Bằng nhau',
        distractors: ['Có tổng bằng 180^\\circ', 'Có tổng bằng 90^\\circ', 'Luôn là hai góc nhọn'],
        explanation: 'Tính chất hai góc đối đỉnh: Hai góc đối đỉnh thì bằng nhau.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'biet',
        question: 'Theo tiên đề Euclid, qua một điểm nằm ngoài một đường thẳng có bao nhiêu đường thẳng song song với đường thẳng đó?',
        correct: 'Chỉ có một đường thẳng',
        distractors: ['Không có đường thẳng nào', 'Có hai đường thẳng', 'Có vô số đường thẳng'],
        explanation: 'Tiên đề Euclid: Qua một điểm ở ngoài một đường thẳng, chỉ có một đường thẳng song song với đường thẳng đó.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'biet',
        question: 'Tổng số đo ba góc trong một tam giác bằng:',
        correct: '180^\\circ',
        distractors: ['90^\\circ', '270^\\circ', '360^\\circ'],
        explanation: 'Định lí tổng ba góc trong một tam giác: Tổng ba góc của một tam giác bằng 180^\\circ.',
      },
      {
        domain: 'statistics',
        cognitiveLevel: 'biet',
        question: 'Dữ liệu nào sau đây là dữ liệu số (định lượng)?',
        correct: 'Chiều cao (cm) của các bạn học sinh lớp 7A',
        distractors: ['Màu sắc yêu thích của học sinh', 'Tên các câu lạc bộ trong trường', 'Môn thể thao yêu thích nhất'],
        explanation: 'Chiều cao được biểu diễn bằng các số đo nên là dữ liệu số (định lượng).',
      },
      // 4 câu Hiểu (1,0đ)
      {
        domain: 'algebra',
        cognitiveLevel: 'hieu',
        question: 'Giá trị của biểu thức A = \\frac{3}{4} - \\frac{1}{4} · \\frac{2}{3} là:',
        correct: '\\frac{7}{12}',
        distractors: ['\\frac{1}{3}', '\\frac{5}{12}', '\\frac{11}{12}'],
        explanation: 'Thực hiện phép nhân trước: \\frac{1}{4} · \\frac{2}{3} = \\frac{1}{6}. Sau đó \\frac{3}{4} - \\frac{1}{6} = \\frac{9 - 2}{12} = \\frac{7}{12}.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'hieu',
        question: 'Làm tròn số 12,4863 với độ chính xác 0,05 (đến hàng phần mười) ta được:',
        correct: '12,5',
        distractors: ['12,4', '12,49', '12,48'],
        explanation: 'Độ chính xác 0,05 tương ứng làm tròn đến hàng phần mười; chữ số hàng phần trăm là 8 ≥ 5 nên tăng hàng phần mười lên 1 thành 12,5.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'hieu',
        question: 'Cho hai đường thẳng song song a \\parallel b bị đường thẳng c cắt tại A và B như hình vẽ (góc nhọn tại A bằng 62^\\circ). Số đo góc trong cùng phía với góc 62^\\circ tại đỉnh B là:',
        correct: '118^\\circ',
        distractors: ['62^\\circ', '128^\\circ', '28^\\circ'],
        explanation: 'Vì a \\parallel b nên hai góc trong cùng phía bù nhau: 180^\\circ - 62^\\circ = 118^\\circ.',
        svg: svgParallelTransversal(62),
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'hieu',
        question: 'Cho △ABC = △DEF biết AB = 5 cm, BC = 7 cm, DF = 8 cm. Chu vi của △DEF là:',
        correct: '20 cm',
        distractors: ['18 cm', '22 cm', '15 cm'],
        explanation: 'Vì △ABC = △DEF nên DE = AB = 5 cm, EF = BC = 7 cm. Chu vi △DEF = 5 + 7 + 8 = 20 cm.',
      },
    ],
    tf13: {
      id: 13,
      stem: 'Cho các số thực: a = -\\frac{3}{2}; b = \\sqrt{25}; c = 0,(3); d = |-2,5|.',
      statements: [
        { label: 'a', cognitiveLevel: 'biet', text: 'b = 5 là một số hữu tỉ dương.', isTrue: true, explanation: '\\sqrt{25} = 5 ∈ \\mathbb{Q} và 5 > 0.' },
        { label: 'b', cognitiveLevel: 'biet', text: 'c = 0,(3) là số thập phân vô hạn tuần hoàn.', isTrue: true, explanation: 'Chu kì của c là 3 lặp lại vô hạn.' },
        { label: 'c', cognitiveLevel: 'hieu', text: 'Tổng a + d = 1.', isTrue: true, explanation: 'a = -1,5 và d = 2,5 nên a + d = -1,5 + 2,5 = 1.' },
        { label: 'd', cognitiveLevel: 'van_dung', text: 'Nếu |x - d| = 1,5 thì tổng tất cả các giá trị tìm được của x bằng 5.', isTrue: true, explanation: '|x - 2,5| = 1,5 ⇒ x = 4 hoặc x = 1; tổng là 4 + 1 = 5.' },
      ],
    },
    tf14: {
      id: 14,
      stem: 'Biểu đồ hình quạt tròn biểu diễn tỉ lệ phần trăm các loại sách trong thư viện khối 7 gồm 400 quyển.',
      svg: svgPieChart([
        { label: 'Toán học', percent: 35, color: '#7dd3fc' },
        { label: 'Văn học', percent: 25, color: '#fcd34d' },
        { label: 'Khoa học', percent: 20, color: '#86efac' },
        { label: 'Ngoại ngữ', percent: 20, color: '#fda4af' },
      ]),
      statements: [
        { label: 'a', cognitiveLevel: 'biet', text: 'Loại sách chiếm tỉ lệ lớn nhất là sách Toán học.', isTrue: true, explanation: 'Toán học chiếm 35%, cao nhất trong 4 loại.' },
        { label: 'b', cognitiveLevel: 'biet', text: 'Sách Khoa học và sách Ngoại ngữ có tỉ lệ bằng nhau.', isTrue: true, explanation: 'Cả hai loại đều chiếm 20%.' },
        { label: 'c', cognitiveLevel: 'hieu', text: 'Số quyển sách Văn học trong thư viện là 120 quyển.', isTrue: false, explanation: 'Số sách Văn học là 400 · 25% = 100 quyển.' },
        { label: 'd', cognitiveLevel: 'van_dung', text: 'Số quyển sách Toán học nhiều hơn số quyển sách Khoa học là 60 quyển.', isTrue: true, explanation: '(35% - 20%) · 400 = 15% · 400 = 60 quyển.' },
      ],
    },
    shortAnswers: [
      {
        cognitiveLevel: 'biet',
        question: 'Tính giá trị biểu thức: \\sqrt{100} - |-4|.',
        displayAnswer: '6',
        acceptedAnswers: ['6'],
        explanation: '\\sqrt{100} = 10 và |-4| = 4 nên 10 - 4 = 6.',
      },
      {
        cognitiveLevel: 'biet',
        question: 'Cho △ABC cân tại A có \\widehat{B} = 55^\\circ. Số đo góc \\widehat{C} bằng bao nhiêu độ?',
        displayAnswer: '55',
        acceptedAnswers: ['55', '55°'],
        explanation: 'Trong tam giác cân, hai góc ở đáy bằng nhau nên \\widehat{C} = \\widehat{B} = 55^\\circ.',
      },
      {
        cognitiveLevel: 'hieu',
        question: 'Tìm x biết: \\frac{2}{3}x - \\frac{1}{2} = \\frac{5}{6}.',
        displayAnswer: '2',
        acceptedAnswers: ['2'],
        explanation: '\\frac{2}{3}x = \\frac{5}{6} + \\frac{3}{6} = \\frac{4}{3} ⇒ x = 2.',
      },
      {
        cognitiveLevel: 'van_dung',
        question: 'Cho △ABC có \\widehat{B} = 68^\\circ và góc ngoài tại đỉnh A bằng 112^\\circ. Tia phân giác của góc \\widehat{C} cắt AB tại D. Tính số đo góc \\widehat{BDC} (độ).',
        displayAnswer: '90',
        acceptedAnswers: ['90', '90°'],
        explanation: 'Góc ngoài tại A bằng \\widehat{B} + \\widehat{C} = 112^\\circ ⇒ \\widehat{C} = 44^\\circ ⇒ \\widehat{BCD} = 22^\\circ. Trong △BDC: \\widehat{BDC} = 180^\\circ - 68^\\circ - 22^\\circ = 90^\\circ.',
      },
    ],
    bai1Stem: 'Thực hiện phép tính hợp lí và tìm x trên tập số thực:',
    bai1Parts: [
      {
        label: 'a',
        cognitiveLevel: 'hieu',
        prompt: 'Tính hợp lí: M = \\frac{5}{7} · (-\\frac{3}{8}) + \\frac{5}{7} · (-\\frac{5}{8}) + 1\\frac{5}{7}.',
        result: '1',
        solutionSteps: [
          'M = \\frac{5}{7} · (-\\frac{3}{8} - \\frac{5}{8}) + \\frac{12}{7}',
          'M = \\frac{5}{7} · (-1) + \\frac{12}{7} = \\frac{-5 + 12}{7} = 1.',
        ],
      },
      {
        label: 'b',
        cognitiveLevel: 'van_dung',
        prompt: 'Tìm x biết: |2x - \\frac{1}{3}| - \\frac{2}{3} = 1.',
        result: 'x = 1 hoặc x = -2/3',
        solutionSteps: [
          '|2x - \\frac{1}{3}| = 1 + \\frac{2}{3} = \\frac{5}{3}.',
          'Trường hợp 1: 2x - \\frac{1}{3} = \\frac{5}{3} ⇒ 2x = 2 ⇒ x = 1.',
          'Trường hợp 2: 2x - \\frac{1}{3} = -\\frac{5}{3} ⇒ 2x = -\\frac{4}{3} ⇒ x = -\\frac{2}{3}.',
        ],
      },
    ],
    bai2Stem: 'Cho △ABC cân tại A (AB = AC) có \\widehat{A} = 40^\\circ. Gọi M là trung điểm của cạnh BC (hình vẽ).',
    bai2Svg: svgGeneralTriangle(['A', 'B', 'C'], { isosceles: true, medianPoint: 'M', angleTop: '40°' }),
    bai2Parts: [
      {
        label: 'a',
        cognitiveLevel: 'hieu',
        prompt: 'Tính số đo góc \\widehat{B} và chứng minh △ABM = △ACM (nêu rõ trường hợp bằng nhau).',
        solutionSteps: [
          'Vì △ABC cân tại A nên \\widehat{B} = \\widehat{C} = (180^\\circ - 40^\\circ) : 2 = 70^\\circ.',
          'Xét △ABM và △ACM có: AB = AC (gt); MB = MC (M là trung điểm BC); AM là cạnh chung.',
          'Suy ra △ABM = △ACM (c.c.c).',
        ],
        finalConclusion: '\\widehat{B} = 70^\\circ; △ABM = △ACM (c.c.c)',
      },
      {
        label: 'b',
        cognitiveLevel: 'van_dung',
        prompt: 'Chứng minh AM \\perp BC và tính số đo góc \\widehat{BAM}.',
        solutionSteps: [
          'Từ △ABM = △ACM suy ra \\widehat{AMB} = \\widehat{AMC} (hai góc tương ứng).',
          'Mà \\widehat{AMB} + \\widehat{AMC} = 180^\\circ (kề bù) nên \\widehat{AMB} = 90^\\circ ⇒ AM \\perp BC.',
          'Cũng từ △ABM = △ACM suy ra \\widehat{BAM} = \\widehat{CAM} = 40^\\circ : 2 = 20^\\circ.',
        ],
        finalConclusion: 'AM \\perp BC; \\widehat{BAM} = 20^\\circ',
      },
    ],
    bai3Stem: 'Biểu đồ đoạn thẳng dưới đây ghi lại số sách bán được của một hiệu sách trong 4 tháng đầu năm. Hãy tính tổng số sách bán được trong cả 4 tháng và cho biết số sách bán được tháng 3 tăng bao nhiêu phần trăm so với tháng 1.',
    bai3Svg: svgLineChart('Số sách bán được', ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4'], [120, 150, 180, 150], 'quyển'),
    bai3CognitiveLevel: 'van_dung',
    bai3Steps: [
      'Tổng số sách bán được trong 4 tháng: 120 + 150 + 180 + 150 = 600 (quyển).',
      'Số sách tháng 3 tăng so với tháng 1 là: 180 - 120 = 60 (quyển).',
      'Tỉ lệ phần trăm tăng: (60 : 120) · 100% = 50%.',
    ],
    bai3Conclusions: [
      { label: 'Tổng 4 tháng:', answer: '600 quyển' },
      { label: 'Tháng 3 tăng so với tháng 1:', answer: '50%' },
    ],
    bai3FinalAnswer: 'Tổng 600 quyển; tăng 50%',
    bai3Rubric: [
      'Tính đúng tổng số sách bán được trong 4 tháng (600 quyển): 0,5 điểm.',
      'Tính đúng tỉ lệ phần trăm tăng của tháng 3 so với tháng 1 (50%): 0,5 điểm.',
    ],
  },

  // =========================================================================
  // ĐỀ TỔNG HỢP SỐ 2 (Tuần 1 – 18 | Biết 40% – Hiểu 30% – Vận dụng 30%)
  // =========================================================================
  {
    reviewNumber: 2,
    title: 'ĐỀ ÔN LUYỆN TỔNG HỢP SỐ 2 (TUẦN 1 – 18) — TOÁN LỚP 7',
    subtitle: 'Tổng hợp Học kì 1 (Chương I – V) · Ma trận: Biết 40% – Hiểu 30% – Vận dụng 30%',
    timeMinutes: 90,
    mcqs: [
      // 8 câu Biết (2,0đ)
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Khẳng định nào sau đây là ĐÚNG?',
        correct: '-\\frac{3}{4} \\in \\mathbb{Q}',
        distractors: ['-\\frac{3}{4} \\in \\mathbb{N}', '-\\frac{3}{4} \\in \\mathbb{Z}', '\\sqrt{2} \\in \\mathbb{Q}'],
        explanation: 'Mọi phân số dạng \\frac{a}{b} (a, b ∈ \\mathbb{Z}, b ≠ 0) đều là số hữu tỉ.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Giá trị của (-\\frac{1}{2})^3 bằng:',
        correct: '-\\frac{1}{8}',
        distractors: ['\\frac{1}{8}', '-\\frac{3}{2}', '-\\frac{1}{6}'],
        explanation: '(-\\frac{1}{2})^3 = (-\\frac{1}{2})·(-\\frac{1}{2})·(-\\frac{1}{2}) = -\\frac{1}{8}.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Giá trị tuyệt đối của số thực -4,7 là:',
        correct: '4,7',
        distractors: ['-4,7', '0', '\\frac{1}{4,7}'],
        explanation: 'Với số âm, |-4,7| = 4,7.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Số thập phân vô hạn tuần hoàn 0,252525... được viết gọn là:',
        correct: '0,(25)',
        distractors: ['0,2(5)', '0,(252)', '0,25'],
        explanation: 'Chu kì lặp lại vô hạn là nhóm chữ số 25 nên viết 0,(25).',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'biet',
        question: 'Hai góc kề bù có tổng số đo bằng:',
        correct: '180^\\circ',
        distractors: ['90^\\circ', '120^\\circ', '360^\\circ'],
        explanation: 'Tính chất hai góc kề bù: tổng số đo bằng 180^\\circ.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'biet',
        question: 'Nếu đường thẳng c cắt hai đường thẳng a, b và trong các góc tạo thành có một cặp góc so le trong bằng nhau thì:',
        correct: 'a \\parallel b',
        distractors: ['a \\perp b', 'a cắt b tại một điểm', 'a trùng b'],
        explanation: 'Dấu hiệu nhận biết hai đường thẳng song song.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'biet',
        question: 'Trong một tam giác vuông, tổng số đo hai góc nhọn bằng:',
        correct: '90^\\circ',
        distractors: ['180^\\circ', '60^\\circ', '120^\\circ'],
        explanation: 'Tam giác vuông có một góc 90^\\circ nên hai góc nhọn phụ nhau (tổng 90^\\circ).',
      },
      {
        domain: 'statistics',
        cognitiveLevel: 'biet',
        question: 'Để biểu diễn tỉ lệ phần trăm của từng thành phần trong tổng thể, biểu đồ thích hợp nhất là:',
        correct: 'Biểu đồ hình quạt tròn',
        distractors: ['Biểu đồ đoạn thẳng', 'Trục số thực', 'Bảng ghi chép rời rạc'],
        explanation: 'Biểu đồ hình quạt tròn thể hiện trực quan cơ cấu phần trăm của các thành phần.',
      },
      // 4 câu Hiểu (1,0đ)
      {
        domain: 'algebra',
        cognitiveLevel: 'hieu',
        question: 'Kết quả phép tính \\frac{5}{6} - (-\\frac{1}{3}) + \\frac{1}{2} là:',
        correct: '\\frac{5}{3}',
        distractors: ['1', '\\frac{4}{3}', '\\frac{2}{3}'],
        explanation: '\\frac{5}{6} + \\frac{2}{6} + \\frac{3}{6} = \\frac{10}{6} = \\frac{5}{3}.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'hieu',
        question: 'So sánh hai số thực a = 3\\sqrt{4} và b = \\sqrt{49}:',
        correct: 'a < b',
        distractors: ['a > b', 'a = b', 'Không so sánh được'],
        explanation: 'a = 3 · 2 = 6 và b = 7 nên a < b.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'hieu',
        question: 'Cho hai góc kề bù \\widehat{xOz} và \\widehat{yOz} biết \\widehat{xOz} = 124^\\circ. Tia Om là tia phân giác của góc \\widehat{yOz} (hình vẽ). Số đo góc \\widehat{yOm} là:',
        correct: '28^\\circ',
        distractors: ['56^\\circ', '62^\\circ', '32^\\circ'],
        explanation: '\\widehat{yOz} = 180^\\circ - 124^\\circ = 56^\\circ ⇒ \\widehat{yOm} = 56^\\circ : 2 = 28^\\circ.',
        svg: svgAnglePair(56, 'x', 'O', 'y', 'z', 'm'),
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'hieu',
        question: 'Cho △ABC vuông tại A có \\widehat{C} = 36^\\circ (hình vẽ). Số đo góc ngoài tại đỉnh B của △ABC là:',
        correct: '126^\\circ',
        distractors: ['54^\\circ', '144^\\circ', '116^\\circ'],
        explanation: 'Góc ngoài tại đỉnh B bằng \\widehat{A} + \\widehat{C} = 90^\\circ + 36^\\circ = 126^\\circ.',
        svg: svgRightTriangle(['B', 'A', 'C'], 'AB', 'AC', 36),
      },
    ],
    tf13: {
      id: 13,
      stem: 'Cho biểu thức P = (-\\frac{1}{3})^2 · 9 + \\sqrt{36} - |-2|.',
      statements: [
        { label: 'a', cognitiveLevel: 'biet', text: '(-\\frac{1}{3})^2 = \\frac{1}{9}.', isTrue: true, explanation: 'Bình phương số âm là số dương: (-1/3)^2 = 1/9.' },
        { label: 'b', cognitiveLevel: 'biet', text: '\\sqrt{36} = 6 và |-2| = 2.', isTrue: true, explanation: 'Đúng theo định nghĩa căn bậc hai số học và giá trị tuyệt đối.' },
        { label: 'c', cognitiveLevel: 'hieu', text: 'Giá trị của biểu thức P bằng 7.', isTrue: false, explanation: 'P = \\frac{1}{9} · 9 + 6 - 2 = 1 + 6 - 2 = 5.' },
        { label: 'd', cognitiveLevel: 'van_dung', text: 'Số đối của P nhỏ hơn -\\sqrt{16}.', isTrue: true, explanation: 'Số đối của P là -5; mà -\\sqrt{16} = -4, ta có -5 < -4.' },
      ],
    },
    tf14: {
      id: 14,
      stem: 'Cho hai đường thẳng song song a \\parallel b bị cắt bởi đường thẳng c tại A và B sao cho góc nhọn tạo thành tại A bằng 54^\\circ (hình vẽ).',
      svg: svgParallelTransversal(54),
      statements: [
        { label: 'a', cognitiveLevel: 'biet', text: 'Góc đối đỉnh với góc 54^\\circ tại đỉnh A cũng có số đo bằng 54^\\circ.', isTrue: true, explanation: 'Hai góc đối đỉnh thì bằng nhau.' },
        { label: 'b', cognitiveLevel: 'biet', text: 'Góc đồng vị với góc 54^\\circ tại đỉnh B có số đo bằng 54^\\circ.', isTrue: true, explanation: 'Vì a \\parallel b nên hai góc đồng vị bằng nhau.' },
        { label: 'c', cognitiveLevel: 'hieu', text: 'Góc kề bù với góc 54^\\circ tại đỉnh A có số đo bằng 136^\\circ.', isTrue: false, explanation: '180^\\circ - 54^\\circ = 126^\\circ.' },
        { label: 'd', cognitiveLevel: 'van_dung', text: 'Nếu tia phân giác của góc nhọn 54^\\circ tại A và tia phân giác của góc trong cùng phía (126^\\circ) tại B cắt nhau tại I thì \\widehat{AIB} = 90^\\circ.', isTrue: true, explanation: 'Tổng hai góc nửa trong cùng phía là 54^\\circ/2 + 126^\\circ/2 = 27^\\circ + 63^\\circ = 90^\\circ ⇒ \\widehat{AIB} = 90^\\circ.' },
      ],
    },
    shortAnswers: [
      {
        cognitiveLevel: 'biet',
        question: 'Tính giá trị của biểu thức: \\frac{3}{5} + \\frac{7}{5} · 2.',
        displayAnswer: '3,4',
        acceptedAnswers: ['3,4', '3.4', '17/5'],
        explanation: '\\frac{3}{5} + \\frac{14}{5} = \\frac{17}{5} = 3,4.',
      },
      {
        cognitiveLevel: 'biet',
        question: 'Làm tròn số 45,674 đến hàng phần mười (độ chính xác 0,05).',
        displayAnswer: '45,7',
        acceptedAnswers: ['45,7', '45.7'],
        explanation: 'Chữ số hàng phần trăm là 7 ≥ 5 nên làm tròn lên thành 45,7.',
      },
      {
        cognitiveLevel: 'hieu',
        question: 'Đường trung trực d của đoạn thẳng AB = 12 cm cắt AB tại điểm M. Độ dài đoạn thẳng MA bằng bao nhiêu cm?',
        displayAnswer: '6',
        acceptedAnswers: ['6', '6 cm'],
        explanation: 'Đường trung trực đi qua trung điểm M của AB nên MA = 12 : 2 = 6 cm.',
      },
      {
        cognitiveLevel: 'van_dung',
        question: 'Tìm số tự nhiên n biết: 3^{n+1} = 81.',
        displayAnswer: '3',
        acceptedAnswers: ['3'],
        explanation: '81 = 3^4 nên n + 1 = 4 ⇒ n = 3.',
      },
    ],
    bai1Stem: 'Thực hiện phép tính và tìm số hữu tỉ x:',
    bai1Parts: [
      {
        label: 'a',
        cognitiveLevel: 'hieu',
        prompt: 'Tính giá trị biểu thức: A = \\sqrt{49} - \\frac{3}{4} : \\frac{9}{8} + \\frac{2}{3} · (-\\frac{1}{2})^0.',
        result: '7',
        solutionSteps: [
          'A = 7 - \\frac{3}{4} · \\frac{8}{9} + \\frac{2}{3} · 1',
          'A = 7 - \\frac{2}{3} + \\frac{2}{3} = 7.',
        ],
      },
      {
        label: 'b',
        cognitiveLevel: 'van_dung',
        prompt: 'Tìm x biết: \\frac{3}{5} - (x + \\frac{1}{2}) = -\\frac{9}{10}.',
        result: '1',
        solutionSteps: [
          'x + \\frac{1}{2} = \\frac{3}{5} - (-\\frac{9}{10}) = \\frac{6}{10} + \\frac{9}{10} = \\frac{15}{10} = \\frac{3}{2}.',
          'x = \\frac{3}{2} - \\frac{1}{2} = 1.',
        ],
      },
    ],
    bai2Stem: 'Cho △ABC vuông tại A có \\widehat{C} = 35^\\circ (hình vẽ). Trên cạnh BC lấy điểm E sao cho BE = BA. Tia phân giác của góc \\widehat{B} cắt cạnh AC tại D.',
    bai2Svg: svgRightTriangle(['B', 'A', 'C'], 'AB', 'AC', 35),
    bai2Parts: [
      {
        label: 'a',
        cognitiveLevel: 'hieu',
        prompt: 'Tính số đo góc \\widehat{B} và chứng minh △ABD = △EBD (nêu rõ trường hợp bằng nhau).',
        solutionSteps: [
          'Trong △ABC vuông tại A: \\widehat{B} = 90^\\circ - 35^\\circ = 55^\\circ.',
          'Xét △ABD và △EBD có: BA = BE (gt); \\widehat{ABD} = \\widehat{EBD} (BD là tia phân giác); BD cạnh chung.',
          'Suy ra △ABD = △EBD (c.g.c).',
        ],
        finalConclusion: '\\widehat{B} = 55^\\circ; △ABD = △EBD (c.g.c)',
      },
      {
        label: 'b',
        cognitiveLevel: 'van_dung',
        prompt: 'Chứng minh DE \\perp BC và tính số đo góc \\widehat{EDC}.',
        solutionSteps: [
          'Từ △ABD = △EBD suy ra \\widehat{BED} = \\widehat{BAD} = 90^\\circ ⇒ DE \\perp BC.',
          'Trong △EDC vuông tại E: \\widehat{EDC} = 90^\\circ - \\widehat{C} = 90^\\circ - 35^\\circ = 55^\\circ.',
        ],
        finalConclusion: 'DE \\perp BC; \\widehat{EDC} = 55^\\circ',
      },
    ],
    bai3Stem: 'Một cửa hàng nhập về 120 kg táo với giá gốc 40 000 đồng/kg. Cửa hàng bán \\frac{3}{4} số táo với giá 52 000 đồng/kg, phần táo còn lại bán giảm giá còn 36 000 đồng/kg. Tính tổng số tiền cửa hàng thu về và số tiền lãi sau khi bán hết số táo.',
    bai3CognitiveLevel: 'van_dung',
    bai3Steps: [
      'Tiền vốn nhập hàng: 120 · 40 000 = 4 800 000 (đồng).',
      'Số táo bán giá 52 000 đồng/kg: 120 · \\frac{3}{4} = 90 (kg) → thu 90 · 52 000 = 4 680 000 (đồng).',
      'Số táo còn lại: 120 - 90 = 30 (kg) → thu 30 · 36 000 = 1 080 000 (đồng).',
      'Tổng tiền thu về: 4 680 000 + 1 080 000 = 5 760 000 (đồng).',
      'Tiền lãi: 5 760 000 - 4 800 000 = 960 000 (đồng).',
    ],
    bai3Conclusions: [
      { label: 'Tổng tiền thu về:', answer: '5 760 000 đồng' },
      { label: 'Tiền lãi:', answer: '960 000 đồng' },
    ],
    bai3FinalAnswer: 'Thu 5 760 000 đồng; lãi 960 000 đồng',
    bai3Rubric: [
      'Tính đúng tổng tiền thu về (5 760 000 đồng): 0,5 điểm.',
      'Tính đúng tiền vốn và tiền lãi (960 000 đồng): 0,5 điểm.',
    ],
  },

  // =========================================================================
  // ĐỀ TỔNG HỢP SỐ 3 (Tuần 1 – 18 | Biết 40% – Hiểu 30% – Vận dụng 30%)
  // =========================================================================
  {
    reviewNumber: 3,
    title: 'ĐỀ ÔN LUYỆN TỔNG HỢP SỐ 3 (TUẦN 1 – 18) — TOÁN LỚP 7',
    subtitle: 'Tổng hợp Học kì 1 (Chương I – V) · Ma trận: Biết 40% – Hiểu 30% – Vận dụng 30%',
    timeMinutes: 90,
    mcqs: [
      // 8 câu Biết (2,0đ)
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Số nghịch đảo của số hữu tỉ -\\frac{4}{5} là:',
        correct: '-\\frac{5}{4}',
        distractors: ['\\frac{4}{5}', '\\frac{5}{4}', '-\\frac{4}{5}'],
        explanation: '(-\\frac{4}{5}) · (-\\frac{5}{4}) = 1 nên số nghịch đảo là -\\frac{5}{4}.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Với mọi số hữu tỉ x ≠ 0, giá trị của x^0 bằng:',
        correct: '1',
        distractors: ['0', 'x', '-1'],
        explanation: 'Quy ước lũy thừa với số mũ 0: x^0 = 1 (với x ≠ 0).',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Tập hợp các số thực được kí hiệu là:',
        correct: '\\mathbb{R}',
        distractors: ['\\mathbb{Q}', '\\mathbb{Z}', '\\mathbb{N}'],
        explanation: 'Tập hợp số thực bao gồm số hữu tỉ và số vô tỉ, kí hiệu là \\mathbb{R}.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Căn bậc hai số học của 144 là:',
        correct: '12',
        distractors: ['-12', '72', '14'],
        explanation: 'Vì 12 > 0 và 12^2 = 144 nên \\sqrt{144} = 12.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'biet',
        question: 'Cho tia Oz là tia phân giác của góc \\widehat{xOy} = 84^\\circ. Số đo góc \\widehat{xOz} là:',
        correct: '42^\\circ',
        distractors: ['84^\\circ', '168^\\circ', '48^\\circ'],
        explanation: '\\widehat{xOz} = 84^\\circ : 2 = 42^\\circ.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'biet',
        question: 'Định lí là một khẳng định được suy ra từ những khẳng định được coi là:',
        correct: 'Đúng',
        distractors: ['Sai', 'Chưa xác định', 'Tùy ý'],
        explanation: 'Định lí được chứng minh bằng suy luận logic từ các tiên đề và định lí đúng đã biết.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'biet',
        question: 'Hai tam giác vuông có cạnh huyền và một góc nhọn bằng nhau thì bằng nhau theo trường hợp:',
        correct: 'Cạnh huyền – góc nhọn',
        distractors: ['Cạnh – cạnh – cạnh', 'Cạnh huyền – cạnh góc vuông', 'Hai cạnh góc vuông'],
        explanation: 'Đây là trường hợp bằng nhau cạnh huyền – góc nhọn của tam giác vuông.',
      },
      {
        domain: 'statistics',
        cognitiveLevel: 'biet',
        question: 'Biểu đồ đoạn thẳng thường được sử dụng để biểu diễn:',
        correct: 'Sự thay đổi của một đại lượng theo thời gian',
        distractors: ['Tỉ lệ phần trăm các thành phần của tổng thể', 'Vị trí các điểm trên trục số', 'Danh sách tên học sinh'],
        explanation: 'Biểu đồ đoạn thẳng thể hiện rõ xu hướng tăng/giảm theo thời gian.',
      },
      // 4 câu Hiểu (1,0đ)
      {
        domain: 'algebra',
        cognitiveLevel: 'hieu',
        question: 'Giá trị của biểu thức \\frac{2^5 · 2^3}{2^6} bằng:',
        correct: '4',
        distractors: ['2', '8', '16'],
        explanation: '\\frac{2^{5+3}}{2^6} = 2^{8-6} = 2^2 = 4.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'hieu',
        question: 'Trên trục số (hình vẽ), điểm A biểu diễn số -1,5 và điểm B biểu diễn số 2,5. Khoảng cách giữa hai điểm A và B là:',
        correct: '4 đơn vị',
        distractors: ['1 đơn vị', '3 đơn vị', '3,5 đơn vị'],
        explanation: 'Khoảng cách AB = 2,5 - (-1,5) = 4 đơn vị.',
        svg: svgNumberLine(-2, 3, 0.5, [
          { value: -1.5, label: 'A' },
          { value: 2.5, label: 'B', color: '#0284c7' },
        ]),
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'hieu',
        question: 'Cho △ABC và △MNP có AB = MN, \\widehat{B} = \\widehat{N}, BC = NP (hình vẽ). Hai tam giác bằng nhau theo trường hợp:',
        correct: 'c.g.c',
        distractors: ['c.c.c', 'g.c.g', 'Cạnh huyền – góc nhọn'],
        explanation: 'Hai cặp cạnh tương ứng bằng nhau và góc xen giữa bằng nhau ⇒ c.g.c.',
        svg: svgCongruentTriangles(['A', 'B', 'C'], ['M', 'N', 'P']),
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'hieu',
        question: 'Một tam giác cân có góc ở đỉnh bằng 100^\\circ. Số đo mỗi góc ở đáy là:',
        correct: '40^\\circ',
        distractors: ['50^\\circ', '80^\\circ', '45^\\circ'],
        explanation: 'Mỗi góc ở đáy bằng (180^\\circ - 100^\\circ) : 2 = 40^\\circ.',
      },
    ],
    tf13: {
      id: 13,
      stem: 'Cho △ABC cân tại A có AB = AC = 10 cm, BC = 12 cm, \\widehat{B} = 65^\\circ. Gọi M là trung điểm của cạnh BC (hình vẽ).',
      svg: svgGeneralTriangle(['A', 'B', 'C'], { isosceles: true, medianPoint: 'M', angleLeft: '65°' }),
      statements: [
        { label: 'a', cognitiveLevel: 'biet', text: 'Số đo góc \\widehat{C} = 65^\\circ.', isTrue: true, explanation: 'Hai góc ở đáy của tam giác cân bằng nhau.' },
        { label: 'b', cognitiveLevel: 'biet', text: 'Độ dài MB = MC = 6 cm.', isTrue: true, explanation: 'M là trung điểm của BC = 12 cm.' },
        { label: 'c', cognitiveLevel: 'hieu', text: 'Số đo góc ở đỉnh \\widehat{A} = 60^\\circ.', isTrue: false, explanation: '\\widehat{A} = 180^\\circ - 2 · 65^\\circ = 50^\\circ.' },
        { label: 'd', cognitiveLevel: 'van_dung', text: 'Điểm A nằm trên đường trung trực của đoạn thẳng BC nên AM \\perp BC.', isTrue: true, explanation: 'Vì AB = AC nên A thuộc đường trung trực của BC, đi qua trung điểm M và vuông góc với BC.' },
      ],
    },
    tf14: {
      id: 14,
      stem: 'Biểu đồ đoạn thẳng dưới đây biểu diễn nhiệt độ trung bình (đơn vị: ^\\circ C) tại một trạm khí tượng từ Tháng 1 đến Tháng 5.',
      svg: svgLineChart('Nhiệt độ trung bình', ['T1', 'T2', 'T3', 'T4', 'T5'], [18, 20, 23, 27, 30], '°C'),
      statements: [
        { label: 'a', cognitiveLevel: 'biet', text: 'Nhiệt độ thấp nhất trong 5 tháng là 18^\\circ C vào Tháng 1.', isTrue: true, explanation: 'Giá trị nhỏ nhất trên biểu đồ là 18 ở T1.' },
        { label: 'b', cognitiveLevel: 'biet', text: 'Nhiệt độ tăng liên tục từ Tháng 1 đến Tháng 5.', isTrue: true, explanation: '18 < 20 < 23 < 27 < 30.' },
        { label: 'c', cognitiveLevel: 'hieu', text: 'Từ Tháng 2 đến Tháng 4, nhiệt độ tăng thêm 7^\\circ C.', isTrue: true, explanation: '27 - 20 = 7^\\circ C.' },
        { label: 'd', cognitiveLevel: 'van_dung', text: 'Nhiệt độ trung bình của cả 5 tháng là 24^\\circ C.', isTrue: false, explanation: '(18 + 20 + 23 + 27 + 30) : 5 = 118 : 5 = 23,6^\\circ C.' },
      ],
    },
    shortAnswers: [
      {
        cognitiveLevel: 'biet',
        question: 'Tính giá trị biểu thức: |-7,5| + \\sqrt{9}.',
        displayAnswer: '10,5',
        acceptedAnswers: ['10,5', '10.5', '21/2'],
        explanation: '7,5 + 3 = 10,5.',
      },
      {
        cognitiveLevel: 'biet',
        question: 'Cho hai đường thẳng xx\' và yy\' cắt nhau tại O biết \\widehat{xOy} = 48^\\circ. Số đo góc đối đỉnh \\widehat{x\'Oy\'} bằng bao nhiêu độ?',
        displayAnswer: '48',
        acceptedAnswers: ['48', '48°'],
        explanation: 'Hai góc đối đỉnh bằng nhau nên \\widehat{x\'Oy\'} = 48^\\circ.',
      },
      {
        cognitiveLevel: 'hieu',
        question: 'Tìm x biết: (x - \\frac{1}{4}) : \\frac{3}{4} = 2.',
        displayAnswer: '7/4',
        acceptedAnswers: ['7/4', '1,75', '1.75'],
        explanation: 'x - \\frac{1}{4} = 2 · \\frac{3}{4} = \\frac{3}{2} ⇒ x = \\frac{3}{2} + \\frac{1}{4} = \\frac{7}{4}.',
      },
      {
        cognitiveLevel: 'van_dung',
        question: 'Tìm giá trị nhỏ nhất của biểu thức K = |x - 3,5| + 4,2.',
        displayAnswer: '4,2',
        acceptedAnswers: ['4,2', '4.2', '21/5'],
        explanation: 'Vì |x - 3,5| ≥ 0 với mọi x ∈ \\mathbb{R} nên K ≥ 4,2 (dấu bằng khi x = 3,5).',
      },
    ],
    bai1Stem: 'Thực hiện phép tính hợp lí và tìm x:',
    bai1Parts: [
      {
        label: 'a',
        cognitiveLevel: 'hieu',
        prompt: 'Tính hợp lí: B = \\frac{5}{9} · \\frac{13}{5} - \\frac{5}{9} · \\frac{4}{5} + \\sqrt{25}.',
        result: '6',
        solutionSteps: [
          'B = \\frac{5}{9} · (\\frac{13}{5} - \\frac{4}{5}) + 5',
          'B = \\frac{5}{9} · \\frac{9}{5} + 5 = 1 + 5 = 6.',
        ],
      },
      {
        label: 'b',
        cognitiveLevel: 'van_dung',
        prompt: 'Tìm x biết: (2x - \\frac{1}{2})^2 = \\frac{9}{4}.',
        result: 'x = 1 hoặc x = -1/2',
        solutionSteps: [
          'Vì \\frac{9}{4} = (\\frac{3}{2})^2 = (-\\frac{3}{2})^2 nên có 2 trường hợp:',
          'TH1: 2x - \\frac{1}{2} = \\frac{3}{2} ⇒ 2x = 2 ⇒ x = 1.',
          'TH2: 2x - \\frac{1}{2} = -\\frac{3}{2} ⇒ 2x = -1 ⇒ x = -\\frac{1}{2}.',
        ],
      },
    ],
    bai2Stem: 'Cho đoạn thẳng AB có trung điểm M. Trên đường thẳng vuông góc với AB tại M lấy điểm C (C ≠ M). Biết \\widehat{CAB} = 52^\\circ (hình minh họa).',
    bai2Svg: svgGeneralTriangle(['C', 'A', 'B'], { isosceles: true, heightLabel: 'CM', angleLeft: '52°' }),
    bai2Parts: [
      {
        label: 'a',
        cognitiveLevel: 'hieu',
        prompt: 'Chứng minh △CMA = △CMB (nêu rõ trường hợp bằng nhau) và kết luận △CAB là tam giác gì?',
        solutionSteps: [
          'Xét △CMA và △CMB có: MA = MB (M là trung điểm AB); \\widehat{CMA} = \\widehat{CMB} = 90^\\circ; CM là cạnh chung.',
          'Suy ra △CMA = △CMB (c.g.c) ⇒ CA = CB ⇒ △CAB cân tại C.',
        ],
        finalConclusion: '△CMA = △CMB (c.g.c); △CAB cân tại C',
      },
      {
        label: 'b',
        cognitiveLevel: 'van_dung',
        prompt: 'Tính số đo góc \\widehat{ACB} và góc \\widehat{ACM}.',
        solutionSteps: [
          'Vì △CAB cân tại C nên \\widehat{CBA} = \\widehat{CAB} = 52^\\circ.',
          '\\widehat{ACB} = 180^\\circ - (52^\\circ + 52^\\circ) = 76^\\circ.',
          'Trong △CMA vuông tại M: \\widehat{ACM} = 90^\\circ - 52^\\circ = 38^\\circ.',
        ],
        finalConclusion: '\\widehat{ACB} = 76^\\circ; \\widehat{ACM} = 38^\\circ',
      },
    ],
    bai3Stem: 'Một mảnh vườn hình vuông có diện tích là 196 m^2. Người ta muốn rào lưới thép xung quanh cả 4 cạnh của mảnh vườn, chừa lại một lối đi rộng 2 m không rào. Biết mỗi mét lưới thép giá 85 000 đồng. Tính độ dài cạnh mảnh vườn và tổng số tiền mua lưới thép.',
    bai3CognitiveLevel: 'van_dung',
    bai3Steps: [
      'Độ dài cạnh mảnh vườn hình vuông: \\sqrt{196} = 14 (m).',
      'Chu vi mảnh vườn: 14 · 4 = 56 (m).',
      'Chiều dài lưới thép cần mua: 56 - 2 = 54 (m).',
      'Tổng số tiền mua lưới thép: 54 · 85 000 = 4 590 000 (đồng).',
    ],
    bai3Conclusions: [
      { label: 'Cạnh mảnh vườn:', answer: '14 m' },
      { label: 'Tổng tiền mua lưới:', answer: '4 590 000 đồng' },
    ],
    bai3FinalAnswer: 'Cạnh 14 m; tiền lưới 4 590 000 đồng',
    bai3Rubric: [
      'Tính đúng độ dài cạnh mảnh vườn (14 m): 0,5 điểm.',
      'Tính đúng chiều dài lưới (54 m) và tổng tiền (4 590 000 đồng): 0,5 điểm.',
    ],
  },

  // =========================================================================
  // ĐỀ TỔNG HỢP SỐ 4 (Tuần 1 – 18 | Biết 40% – Hiểu 30% – Vận dụng 30%)
  // =========================================================================
  {
    reviewNumber: 4,
    title: 'ĐỀ ÔN LUYỆN TỔNG HỢP SỐ 4 (TUẦN 1 – 18) — TOÁN LỚP 7',
    subtitle: 'Tổng hợp Học kì 1 (Chương I – V) · Ma trận: Biết 40% – Hiểu 30% – Vận dụng 30%',
    timeMinutes: 90,
    mcqs: [
      // 8 câu Biết (2,0đ)
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Thứ tự thực hiện phép tính đối với biểu thức có dấu ngoặc là:',
        correct: '( ) → [ ] → { }',
        distractors: ['{ } → [ ] → ( )', '[ ] → ( ) → { }', 'Tính từ phải sang trái'],
        explanation: 'Quy tắc thứ tự ngoặc: ngoặc tròn trước, đến ngoặc vuông, cuối cùng là ngoặc nhọn.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Kết quả phép chia (\\frac{3}{5})^7 : (\\frac{3}{5})^2 viết dưới dạng một lũy thừa là:',
        correct: '(\\frac{3}{5})^5',
        distractors: ['(\\frac{3}{5})^9', '(\\frac{3}{5})^{14}', '(\\frac{3}{5})^3'],
        explanation: 'Chia hai lũy thừa cùng cơ số: giữ nguyên cơ số và lấy số mũ 7 - 2 = 5.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Khẳng định nào sau đây là SAI?',
        correct: '\\sqrt{9} = -3',
        distractors: ['\\sqrt{9} = 3', '|-3| = 3', '\\sqrt{0} = 0'],
        explanation: 'Căn bậc hai số học của số không âm luôn là số không âm nên \\sqrt{9} = 3.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'biet',
        question: 'Phân số nào sau đây viết được dưới dạng số thập phân hữu hạn?',
        correct: '\\frac{7}{20}',
        distractors: ['\\frac{5}{6}', '\\frac{4}{9}', '\\frac{2}{15}'],
        explanation: 'Mẫu 20 = 2^2 · 5 chỉ gồm các ước nguyên tố 2 và 5 nên \\frac{7}{20} = 0,35 là số thập phân hữu hạn.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'biet',
        question: 'Nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó:',
        correct: 'Vuông góc với đường thẳng kia',
        distractors: ['Song song với đường thẳng kia', 'Trùng với đường thẳng kia', 'Không cắt đường thẳng kia'],
        explanation: 'Tính chất quan hệ giữa vuông góc và song song: a \\parallel b và c \\perp a ⇒ c \\perp b.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'biet',
        question: 'Tam giác đều có số đo mỗi góc bằng:',
        correct: '60^\\circ',
        distractors: ['45^\\circ', '90^\\circ', '120^\\circ'],
        explanation: 'Ba góc của tam giác đều bằng nhau và có tổng 180^\\circ nên mỗi góc bằng 60^\\circ.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'biet',
        question: 'Đường thẳng vuông góc với một đoạn thẳng tại trung điểm của nó gọi là:',
        correct: 'Đường trung trực của đoạn thẳng đó',
        distractors: ['Tia phân giác của đoạn thẳng', 'Đường song song của đoạn thẳng', 'Đường xiên của đoạn thẳng'],
        explanation: 'Định nghĩa đường trung trực của một đoạn thẳng.',
      },
      {
        domain: 'statistics',
        cognitiveLevel: 'biet',
        question: 'Dữ liệu nào sau đây là dữ liệu không phải là số (định tính)?',
        correct: 'Xếp loại học lực (Tốt, Khá, Đạt, Chưa đạt) của lớp 7B',
        distractors: ['Cân nặng (kg) của học sinh', 'Điểm kiểm tra Toán học kì 1', 'Số anh chị em trong gia đình'],
        explanation: 'Mức xếp loại học lực là dữ liệu định tính (không phải là số).',
      },
      // 4 câu Hiểu (1,0đ)
      {
        domain: 'algebra',
        cognitiveLevel: 'hieu',
        question: 'Tìm số hữu tỉ x biết: x + \\frac{2}{5} = -\\frac{3}{10}.',
        correct: '-\\frac{7}{10}',
        distractors: ['\\frac{1}{10}', '-\\frac{1}{10}', '\\frac{7}{10}'],
        explanation: 'x = -\\frac{3}{10} - \\frac{4}{10} = -\\frac{7}{10}.',
      },
      {
        domain: 'algebra',
        cognitiveLevel: 'hieu',
        question: 'Làm tròn số 2358,4 với độ chính xác 50 (đến hàng trăm) ta được:',
        correct: '2400',
        distractors: ['2300', '2360', '2350'],
        explanation: 'Chữ số hàng chục là 5 ≥ 5 nên làm tròn lên hàng trăm thành 2400.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'hieu',
        question: 'Cho \\widehat{xOy} = 110^\\circ. Vẽ tia Oz nằm giữa hai tia Ox, Oy sao cho \\widehat{xOz} = 38^\\circ. Số đo góc \\widehat{yOz} là:',
        correct: '72^\\circ',
        distractors: ['62^\\circ', '82^\\circ', '148^\\circ'],
        explanation: '\\widehat{yOz} = 110^\\circ - 38^\\circ = 72^\\circ.',
      },
      {
        domain: 'geometry',
        cognitiveLevel: 'hieu',
        question: 'Cho △ABC có \\widehat{A} = 52^\\circ, \\widehat{B} = 68^\\circ (hình vẽ). Số đo góc \\widehat{C} và dạng của △ABC là:',
        correct: '60^\\circ, tam giác nhọn',
        distractors: ['60^\\circ, tam giác tù', '70^\\circ, tam giác nhọn', '50^\\circ, tam giác vuông'],
        explanation: '\\widehat{C} = 180^\\circ - 52^\\circ - 68^\\circ = 60^\\circ. Cả ba góc đều nhỏ hơn 90^\\circ nên là tam giác nhọn.',
        svg: svgGeneralTriangle(['A', 'B', 'C'], { angleTop: '52°', angleLeft: '68°' }),
      },
    ],
    tf13: {
      id: 13,
      stem: 'Cho bốn số thực: m = \\frac{11}{4}; n = \\sqrt{8}; p = 2,(7); q = |-2,75|.',
      statements: [
        { label: 'a', cognitiveLevel: 'biet', text: 'm = 2,75 là số thập phân hữu hạn.', isTrue: true, explanation: '11 : 4 = 2,75.' },
        { label: 'b', cognitiveLevel: 'biet', text: 'n = \\sqrt{8} là số vô tỉ.', isTrue: true, explanation: '8 không phải là số chính phương nên \\sqrt{8} là số vô tỉ.' },
        { label: 'c', cognitiveLevel: 'hieu', text: 'm = q.', isTrue: true, explanation: '|-2,75| = 2,75 = m.' },
        { label: 'd', cognitiveLevel: 'van_dung', text: 'Sắp xếp ba số m, p, n theo thứ tự tăng dần ta được m < p < n.', isTrue: true, explanation: 'm = 2,75 < p = 2,777... < n = \\sqrt{8} ≈ 2,828 (vì 2,78^2 = 7,7284 < 8).' },
      ],
    },
    tf14: {
      id: 14,
      stem: 'Khảo sát 200 học sinh khối 7 về phương tiện đến trường thu được biểu đồ hình quạt tròn dưới đây.',
      svg: svgPieChart([
        { label: 'Xe đạp', percent: 45, color: '#7dd3fc' },
        { label: 'Đi bộ', percent: 25, color: '#86efac' },
        { label: 'Xe buýt', percent: 20, color: '#fcd34d' },
        { label: 'Đưa đón', percent: 10, color: '#fda4af' },
      ]),
      statements: [
        { label: 'a', cognitiveLevel: 'biet', text: 'Phương tiện có nhiều học sinh sử dụng nhất là xe đạp.', isTrue: true, explanation: 'Xe đạp chiếm 45%, cao nhất.' },
        { label: 'b', cognitiveLevel: 'biet', text: 'Tỉ lệ học sinh được phụ huynh đưa đón là 10%.', isTrue: true, explanation: 'Đọc trực tiếp từ chú giải biểu đồ.' },
        { label: 'c', cognitiveLevel: 'hieu', text: 'Có 50 học sinh đi bộ đến trường.', isTrue: true, explanation: '200 · 25% = 50 học sinh.' },
        { label: 'd', cognitiveLevel: 'van_dung', text: 'Tổng số học sinh đi xe đạp và đi xe buýt là 120 học sinh.', isTrue: false, explanation: '(45% + 20%) · 200 = 65% · 200 = 130 học sinh.' },
      ],
    },
    shortAnswers: [
      {
        cognitiveLevel: 'biet',
        question: 'Tính giá trị của biểu thức: (-\\frac{2}{3})^2 · 9.',
        displayAnswer: '4',
        acceptedAnswers: ['4'],
        explanation: '\\frac{4}{9} · 9 = 4.',
      },
      {
        cognitiveLevel: 'biet',
        question: 'Cho △ABC = △HIK biết \\widehat{A} = 45^\\circ, \\widehat{I} = 75^\\circ. Số đo góc \\widehat{K} bằng bao nhiêu độ?',
        displayAnswer: '60',
        acceptedAnswers: ['60', '60°'],
        explanation: '\\widehat{H} = \\widehat{A} = 45^\\circ ⇒ \\widehat{K} = 180^\\circ - 45^\\circ - 75^\\circ = 60^\\circ.',
      },
      {
        cognitiveLevel: 'hieu',
        question: 'Tìm số thực dương x biết: 2\\sqrt{x} - 5 = 3.',
        displayAnswer: '16',
        acceptedAnswers: ['16'],
        explanation: '2\\sqrt{x} = 8 ⇒ \\sqrt{x} = 4 ⇒ x = 16.',
      },
      {
        cognitiveLevel: 'van_dung',
        question: 'Cho a \\parallel b, đường thẳng c cắt a, b tại A và B tạo thành hai góc đồng vị có số đo lần lượt là 3x + 15^\\circ và 5x - 25^\\circ. Tìm giá trị của x (độ).',
        displayAnswer: '20',
        acceptedAnswers: ['20', '20°'],
        explanation: 'Hai góc đồng vị bằng nhau: 3x + 15 = 5x - 25 ⇒ 2x = 40 ⇒ x = 20.',
      },
    ],
    bai1Stem: 'Thực hiện phép tính hợp lí và tìm x:',
    bai1Parts: [
      {
        label: 'a',
        cognitiveLevel: 'hieu',
        prompt: 'Tính hợp lí: C = (\\frac{3}{7} + \\frac{5}{11}) + (\\frac{4}{7} - \\frac{5}{11}) - \\sqrt{\\frac{1}{4}}.',
        result: '1/2',
        solutionSteps: [
          'C = (\\frac{3}{7} + \\frac{4}{7}) + (\\frac{5}{11} - \\frac{5}{11}) - \\frac{1}{2}',
          'C = 1 + 0 - \\frac{1}{2} = \\frac{1}{2}.',
        ],
      },
      {
        label: 'b',
        cognitiveLevel: 'van_dung',
        prompt: 'Tìm x biết: \\frac{5}{4} - |x + \\frac{1}{4}| = \\frac{1}{2}.',
        result: 'x = 1/2 hoặc x = -1',
        solutionSteps: [
          '|x + \\frac{1}{4}| = \\frac{5}{4} - \\frac{1}{2} = \\frac{3}{4}.',
          'TH1: x + \\frac{1}{4} = \\frac{3}{4} ⇒ x = \\frac{1}{2}.',
          'TH2: x + \\frac{1}{4} = -\\frac{3}{4} ⇒ x = -1.',
        ],
      },
    ],
    bai2Stem: 'Cho góc nhọn \\widehat{xOy} = 60^\\circ có tia phân giác Oz. Trên tia Ox lấy điểm A, trên tia Oy lấy điểm B sao cho OA = OB = 6 cm. Lấy điểm C trên tia Oz (C ≠ O) như hình vẽ.',
    bai2Svg: svgAngleBisectorIsosceles,
    bai2Parts: [
      {
        label: 'a',
        cognitiveLevel: 'hieu',
        prompt: 'Chứng minh △OAC = △OBC (nêu rõ trường hợp bằng nhau) và so sánh CA với CB.',
        solutionSteps: [
          'Xét △OAC và △OBC có: OA = OB (gt); \\widehat{AOC} = \\widehat{BOC} = 30^\\circ (Oz là tia phân giác); OC là cạnh chung.',
          'Suy ra △OAC = △OBC (c.g.c) ⇒ CA = CB (hai cạnh tương ứng).',
        ],
        finalConclusion: '△OAC = △OBC (c.g.c); CA = CB',
      },
      {
        label: 'b',
        cognitiveLevel: 'van_dung',
        prompt: 'Chứng minh OC là đường trung trực của đoạn thẳng AB và tính số đo góc \\widehat{OAB}.',
        solutionSteps: [
          'Vì OA = OB và CA = CB nên hai điểm O, C cùng cách đều hai đầu mút A, B ⇒ OC là đường trung trực của đoạn thẳng AB.',
          'Xét △OAB có OA = OB và \\widehat{AOB} = 60^\\circ nên △OAB đều ⇒ \\widehat{OAB} = 60^\\circ.',
        ],
        finalConclusion: 'OC là trung trực của AB; \\widehat{OAB} = 60^\\circ',
      },
    ],
    bai3Stem: 'Nhân dịp khai giảng, một nhà sách giảm giá 15% cho tất cả các bộ sách giáo khoa. Bạn Lan mua 2 bộ sách giáo khoa có giá niêm yết 240 000 đồng/bộ và 1 chiếc ba lô có giá niêm yết 320 000 đồng (được giảm 20%). Tính tổng số tiền bạn Lan phải trả sau khi giảm giá và số tiền bạn Lan tiết kiệm được.',
    bai3CognitiveLevel: 'van_dung',
    bai3Steps: [
      'Giá niêm yết 2 bộ sách: 2 · 240 000 = 480 000 (đồng). Tiền trả cho sách: 480 000 · 85% = 408 000 (đồng).',
      'Tiền trả cho ba lô: 320 000 · 80% = 256 000 (đồng).',
      'Tổng tiền phải trả: 408 000 + 256 000 = 664 000 (đồng).',
      'Tổng tiền tiết kiệm: (480 000 + 320 000) - 664 000 = 136 000 (đồng).',
    ],
    bai3Conclusions: [
      { label: 'Tổng tiền phải trả:', answer: '664 000 đồng' },
      { label: 'Số tiền tiết kiệm:', answer: '136 000 đồng' },
    ],
    bai3FinalAnswer: 'Trả 664 000 đồng; tiết kiệm 136 000 đồng',
    bai3Rubric: [
      'Tính đúng tiền mua sách và ba lô sau giảm giá (664 000 đồng): 0,5 điểm.',
      'Tính đúng tổng số tiền tiết kiệm được (136 000 đồng): 0,5 điểm.',
    ],
  },
];
