/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v3.5 — 12 BỘ ĐỀ THI TUẦN TỰ ĐA CẤP ĐỘ (96 CÂU HỎI)
   & 32 MÁY PHÁT BIẾN SỐ THỰC NGHIỆM TỰ ĐỘNG (32/32 PARAMETRIC DRILL GENERATORS)
   ========================================================================== */

(function () {
  const F = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const NUC = (a, z, sym) => `<span class="m-nuclide"><span class="az"><span>${a}</span><span>${z}</span></span><span>${sym}</span></span>`;
  const DEFAULT_RNG = {
    int: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
    pick: (arr) => arr[Math.floor(Math.random() * arr.length)]
  };
  const ensureRng = (rng) => (rng && typeof rng.pick === 'function' && typeof rng.int === 'function') ? rng : DEFAULT_RNG;

  /* ========================================================================
     PHẦN 1: 12 BỘ ĐỀ THI VẬT LÍ TUẦN TỰ THEO CẤP ĐỘ (3 ĐỀ / CẤP ĐỘ × 4 CẤP ĐỘ)
     Mỗi bộ đề gồm 8 câu theo cấu trúc đề thi Olympiad 3 phần chuẩn hóa:
       • Phần I   (Câu 1 – Câu 3): Trắc nghiệm 4 phương án (mcq — 3 × 1.0 = 3.0 điểm)
       • Phần II  (Câu 4 – Câu 5): Đúng / Sai 4 mệnh đề a–b–c–d (tf4 — 2 × 2.0 = 4.0 điểm)
       • Phần III (Câu 6 – Câu 8): Tính toán định lượng trả lời ngắn (short — 3 × 1.0 = 3.0 điểm)
     Tổng điểm chuẩn mỗi đề: 10.0 điểm
     ======================================================================== */
  window.EXAM_SETS_DATA = [
    /* ======================================================================
       BỘ ĐỀ 1 (CẤP 1 · LỚP 6–7): KHTN NÂNG CAO & VANDA SCIENCE JUNIOR
       ====================================================================== */
    {
      id: 'phys_exam_01',
      level: 1,
      sourceBadge: 'KHTN & Vanda Science Jr',
      title: 'Đề Thi Số 1 (Cấp 1): Khám Phá Vật Lí Thực Nghiệm KHTN & Vanda Junior',
      subtitle: 'Nổi cân bằng Archimedes, phản xạ gương phẳng, độ chia nhỏ nhất bình chia độ, đồ thị hai xe gặp nhau, đòn bẩy nhúng nước, tốc độ trung bình, cân bằng nhiệt và Sonar.',
      description: 'Mô phỏng đề thi KHTN Vật lí nâng cao Lớp 6–7 & Vanda Science Quốc tế: Đồ thị chuyển động, Lực đẩy Archimedes, Cân bằng nhiệt, Gương phẳng, Sonar và Đo lường.',
      durationMinutes: 45,
      questions: [
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mech',
          topicId: 102,
          subExam: 1,
          sourceTag: 'KHTN Chuyên THCS',
          promptHtml: 'Thả một khối gỗ đặc đồng chất vào bể nước ngọt có khối lượng riêng <code>D₀ = 1000 kg/m³</code>. Khi khối gỗ nổi cân bằng trên mặt nước, người ta quan sát thấy có đúng <code>2/5</code> thể tích khối gỗ nhô lên trên mặt thoáng của nước. Khối lượng riêng <code>D</code> của khối gỗ bằng:',
          options: [
            { key: 'A', html: '<code>400 kg/m³</code>' },
            { key: 'B', html: '<code>600 kg/m³</code>' },
            { key: 'C', html: '<code>750 kg/m³</code>' },
            { key: 'D', html: '<code>800 kg/m³</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Gọi <code>V (m³)</code> là thể tích toàn phần của khối gỗ đặc đồng chất. Vì phần thể tích gỗ nhô lên trên mặt thoáng là <code>V<sub>nhô</sub> = ${F('2', '5')}V</code> nên phần thể tích gỗ chìm trong nước chiếm chỗ chất lỏng là <code>V<sub>chìm</sub> = V − V<sub>nhô</sub> = (1 − ${F('2', '5')})V = ${F('3', '5')}V</code>. Khi khối gỗ nổi đứng yên cân bằng trên mặt nước, trọng lực <code>P = m·g = D·V·g</code> hướng thẳng đứng xuống dưới cân bằng hoàn toàn với lực đẩy Archimedes <code>F<sub>A</sub> = D₀·V<sub>chìm</sub>·g</code> hướng thẳng đứng lên trên:</p><div class="math-block">P = F<sub>A</sub> &nbsp;⇔&nbsp; D · V · g = D₀ · (${F('3', '5')}V) · g &nbsp;⇒&nbsp; D = ${F('3', '5')}D₀ = ${F('3', '5')} × 1000 = <b>600 kg/m³</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>400 kg/m³</code> mắc bẫy đọc lướt đề — thay nhầm phần thể tích <i>nhô lên trên mặt nước</i> (<code>${F('2', '5')}V</code>) vào công thức lực đẩy Archimedes thay vì phần thể tích <i>chìm dưới mặt nước</i> (<code>${F('2', '5')} × 1000 = 400 kg/m³</code>).</li><li><b>Phương án B [ĐÚNG]:</b> Tỉ số khối lượng riêng của vật nổi tự do bằng đúng tỉ số thể tích phần chìm so với toàn vật: <code>${F('D', 'D₀')} = ${F('V<sub>chìm</sub>', 'V')} = ${F('3', '5')}</code>, cho kết quả chính xác <code>D = 600 kg/m³</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>750 kg/m³</code> ứng với trường hợp vật chìm <code>${F('3', '4')}</code> thể tích (nhô <code>${F('1', '4')}</code>), phát sinh do lập nhầm tỉ số giữa phần chìm và phần nhô hoặc nhầm mẫu số phân số.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>800 kg/m³</code> ứng với trường hợp vật chìm <code>${F('4', '5')}</code> thể tích, do trừ nhầm phân số <code>1 − ${F('2', '5')}</code> thành <code>${F('4', '5')}</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 104,
          subExam: 2,
          sourceTag: 'Vanda Science',
          promptHtml: 'Chiếu một tia sáng hẹp tới mặt một gương phẳng sao cho tia tới hợp với <b>mặt gương</b> một góc <code>35°</code>. Góc hợp bởi tia phản xạ và tia tới có giá trị là:',
          options: [
            { key: 'A', html: '<code>35°</code>' },
            { key: 'B', html: '<code>70°</code>' },
            { key: 'C', html: '<code>110°</code>' },
            { key: 'D', html: '<code>145°</code>' }
          ],
          correctOption: 'C',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Tại điểm tới <code>I</code> trên gương phẳng, ta dựng đường pháp tuyến <code>IN</code> vuông góc với mặt gương (tạo góc <code>90°</code> với mặt gương). Đề bài cho góc hợp bởi tia tới <code>SI</code> và <b>mặt gương</b> là <code>α = 35°</code>, do đó góc tới <code>i</code> (định nghĩa bắt buộc là góc hợp bởi tia tới và pháp tuyến <code>IN</code>) là phần phụ của <code>α</code>. Áp dụng định luật phản xạ ánh sáng (tia phản xạ đối xứng với tia tới qua pháp tuyến, <code>i' = i</code>), ta tính được góc hợp bởi tia phản xạ và tia tới:</p><div class="math-block">i = 90° − α = 90° − 35° = 55° &nbsp;⇒&nbsp; i' = i = 55° &nbsp;⇒&nbsp; ∠SIR = i + i' = 55° + 55° = <b>110°</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>35°</code> chỉ là góc nghiêng giữa tia tới (hoặc tia phản xạ) so với mặt phẳng gương, hoàn toàn không phải góc giữa hai tia sáng.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>70°</code> là <i>bẫy phổ biến nhất</i> khi học sinh ngộ nhận góc hợp với mặt gương <code>35°</code> chính là góc tới <code>i</code> rồi lấy <code>2 × 35° = 70°</code>.</li><li><b>Phương án C [ĐÚNG]:</b> Chuyển chuẩn xác sang góc tới từ pháp tuyến <code>i = 55°</code> để thu được <code>i + i' = 110°</code> (kiểm tra tổng góc bẹt dọc theo mặt gương: <code>35° + 110° + 35° = 180°</code>).</li><li><b>Phương án D [SAI]:</b> Giá trị <code>145° = 180° − 35°</code> mới chỉ trừ góc nghiêng ở phía tia tới mà quên trừ tiếp góc nghiêng <code>35°</code> ở phía tia phản xạ (nhầm với góc bù đơn lẻ).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'exp',
          topicId: 106,
          subExam: 1,
          sourceTag: 'BPhO Junior',
          promptHtml: 'Một bình chia độ hình trụ có giới hạn đo <code>100 mL</code>; quan sát trên thành bình thấy khoảng cách giữa vạch ghi <code>20 mL</code> và vạch ghi <code>40 mL</code> được chia đều thành <code>10</code> khoảng nhỏ bằng nhau. Độ chia nhỏ nhất (ĐCNN) của bình chia độ này là:',
          options: [
            { key: 'A', html: '<code>1 mL</code>' },
            { key: 'B', html: '<code>2 mL</code>' },
            { key: 'C', html: '<code>4 mL</code>' },
            { key: 'D', html: '<code>0.5 mL</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Độ chia nhỏ nhất (ĐCNN) của bình chia độ là giá trị thể tích ứng với <b>một khoảng chia nhỏ nhất</b> giữa hai vạch chia liên tiếp trên thành bình. Giữa vạch chuẩn dưới <code>V₁ = 20 mL</code> và vạch chuẩn trên <code>V₂ = 40 mL</code> có độ chênh thể tích là <code>ΔV = V₂ − V₁</code> được chia đều thành <code>N = 10</code> khoảng nhỏ bằng nhau (ngăn cách bởi <code>9</code> vạch phụ ở giữa):</p><div class="math-block">ĐCNN = ${F('V₂ − V₁', 'N')} = ${F('40 − 20', '10')} = ${F('20', '10')} = <b>2 mL</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>1 mL</code> xuất phát từ thói quen suy đoán chủ quan rằng bình <code>100 mL</code> nào cũng chia <code>100</code> khoảng <code>1 mL</code> mà không tính theo số liệu vạch thực tế của đề bài.</li><li><b>Phương án B [ĐÚNG]:</b> Hiệu thể tích <code>20 mL</code> chia đều cho <code>10</code> khoảng nhỏ cho <code>ĐCNN = 2 mL</code> (các vạch liên tiếp từ <code>20 mL</code> lần lượt biểu diễn <code>22, 24, 26, ..., 38, 40 mL</code>).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>4 mL</code> mắc lỗi lấy trực tiếp con số ở vạch trên chia cho số khoảng (<code>${F('40', '10')} = 4 mL</code>), quên trừ đi mốc khởi đầu <code>20 mL</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>0.5 mL</code> mắc lỗi lập tỉ số ngược (lấy số khoảng chia cho hiệu thể tích: <code>${F('10', '20')} = 0.5</code>, sai cả thứ nguyên vật lí vì sẽ mang đơn vị <code>khoảng/mL</code>).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'mech',
          topicId: 101,
          subExam: 2,
          sourceTag: 'Đồ Thị Thực Nghiệm GDPT 2018',
          promptHtml: 'Trên cùng một con đường thẳng từ thị trấn O đi về hướng Đông, lúc <code>7 giờ 00</code> sáng bạn An xuất phát từ mốc <code>O (0 km)</code> đạp xe đều với tốc độ <code>15 km/h</code>, cùng lúc đó bạn Bình xuất phát từ vị trí cách <code>O</code> một đoạn <code>10 km</code> về hướng Đông và cũng đạp xe đều về hướng Đông với tốc độ <code>10 km/h</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Sau <code>1 giờ</code> chuyển động, An cách mốc <code>O</code> đoạn <code>15 km</code> còn Bình cách mốc <code>O</code> đoạn <code>20 km</code>.', isTrue: true },
            { html: 'Trên đồ thị tọa độ – thời gian <code>x(t)</code>, đường thẳng biểu diễn chuyển động của Bình có độ dốc lớn hơn đường thẳng của An.', isTrue: false },
            { html: 'An đuổi kịp Bình lúc <code>9 giờ 00</code> sáng tại vị trí cách mốc <code>O</code> đúng <code>30 km</code>.', isTrue: true },
            { html: 'Lúc <code>10 giờ 00</code> sáng (sau <code>3 giờ</code> chuyển động), hai bạn cách nhau một khoảng <code>10 km</code>.', isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Chọn trục tọa độ <code>Ox</code> trùng với đường thẳng chuyển động, gốc tọa độ tại thị trấn <code>O (x = 0)</code>, chiều dương hướng về phía Đông và gốc thời gian <code>t = 0</code> lúc <code>7 giờ 00</code> sáng. Với chuyển động thẳng đều cùng chiều dương, phương trình tọa độ theo thời gian <code>t (h)</code> của hai bạn là:</p><div class="math-block">x<sub>An</sub>(t) = 15 · t &nbsp;(km), &nbsp;&nbsp;&nbsp; x<sub>Bình</sub>(t) = 10 + 10 · t &nbsp;(km)</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Thay <code>t = 1 h</code> (ứng với thời điểm <code>8 giờ 00</code> sáng) vào hai phương trình tọa độ: <code>x<sub>An</sub>(1) = 15 × 1 = 15 km</code> và <code>x<sub>Bình</sub>(1) = 10 + 10 × 1 = 20 km</code>. Cả hai giá trị khoảng cách tới mốc <code>O</code> đều hoàn toàn chính xác.</li><li><b>b) [SAI]:</b> Trên đồ thị tọa độ – thời gian <code>x(t)</code>, hệ số góc (độ dốc) của đường thẳng chính bằng vận tốc chuyển động <code>v = ${F('Δx', 'Δt')}</code>. Vì tốc độ của An lớn hơn Bình (<code>v<sub>An</sub> = 15 km/h &gt; v<sub>Bình</sub> = 10 km/h</code>) nên đường biểu diễn của <b>An có độ dốc lớn hơn</b> đường của Bình (Bình chỉ có tung độ gốc ban đầu <code>x₀ = 10 km</code> cao hơn chứ không dốc hơn!).</li><li><b>c) [ĐÚNG]:</b> Khi An đuổi kịp Bình thì hai bạn có cùng tọa độ: <code>x<sub>An</sub>(t) = x<sub>Bình</sub>(t) ⇔ 15t = 10 + 10t ⇔ 5t = 10 ⇒ t = 2 h</code>. Thời điểm gặp nhau là <code>7 giờ 00 + 2 giờ = 9 giờ 00</code> sáng, tại vị trí cách mốc <code>O</code> đoạn <code>x = 15 × 2 = 30 km</code>.</li><li><b>d) [SAI]:</b> Lúc <code>10 giờ 00</code> sáng ứng với <code>t = 3 h</code> chuyển động: tọa độ của An là <code>x<sub>An</sub>(3) = 15 × 3 = 45 km</code>, còn tọa độ của Bình là <code>x<sub>Bình</sub>(3) = 10 + 10 × 3 = 40 km</code>. Khi đó An đã vượt lên trước Bình và khoảng cách giữa hai bạn chỉ bằng <code>Δd = |45 − 40| = <b>5 km</b></code> (chứ không phải <code>10 km</code>).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'mech',
          topicId: 102,
          subExam: 3,
          sourceTag: 'Tổ Hợp Đòn Bẩy – Archimedes',
          promptHtml: 'Một thanh đòn bẩy cứng rất nhẹ có điểm tựa cố định tại <code>O</code>. Ở đầu trái <code>A</code> (cánh tay đòn <code>OA = 20 cm</code>) treo một quả cầu nhôm đặc có thể tích <code>V = 500 cm³</code> (khối lượng riêng của nhôm là <code>2.7 g/cm³</code>, lấy <code>g = 10 N/kg</code>). Đầu phải của đòn bẩy tại <code>B</code> có cánh tay đòn <code>OB = 30 cm</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Khối lượng của quả cầu nhôm là <code>1.35 kg</code> và trọng lượng của nó ngoài không khí là <code>13.5 N</code>.', isTrue: true },
            { html: 'Khi quả cầu nhôm ở ngoài không khí, muốn đòn bẩy cân bằng nằm ngang cần treo vào đầu <code>B</code> một quả cân có khối lượng <code>1.35 kg</code>.', isTrue: false },
            { html: 'Khi nhúng chìm hoàn toàn quả cầu nhôm vào chậu nước (trọng lượng riêng <code>d<sub>n</sub> = 10000 N/m³</code>, quả cầu không chạm đáy), lực đẩy Archimedes tác dụng lên nó là <code>5.0 N</code>.', isTrue: true },
            { html: 'Khi quả cầu nhôm đang ngập hoàn toàn trong nước, để giữ đòn bẩy cân bằng ngang cần treo tại <code>B</code> quả cân nặng <code>850 g</code>.', isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Đổi đồng bộ các thông số của quả cầu nhôm đặc và cánh tay đòn sang hệ chuẩn SI: thể tích <code>V = 500 cm³ = 5.0 × 10<sup>−4</sup> m³</code>, khối lượng riêng <code>D<sub>Al</sub> = 2.7 g/cm³ = 2700 kg/m³</code>, tỉ số hai cánh tay đòn <code>${F('OA', 'OB')} = ${F('20 cm', '30 cm')} = ${F('2', '3')}</code>. Điều kiện cân bằng nằm ngang của đòn bẩy nhẹ quanh trục <code>O</code> kết hợp lực đẩy Archimedes là:</p><div class="math-block">T<sub>A</sub> · OA = T<sub>B</sub> · OB &nbsp;⇔&nbsp; (P<sub>Al</sub> − F<sub>A</sub>) · OA = P<sub>B</sub> · OB</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Khối lượng quả cầu nhôm đặc là <code>m = D<sub>Al</sub> · V = 2.7 × 500 = 1350 g = 1.35 kg</code>. Trọng lượng ngoài không khí của quả cầu là <code>P<sub>Al</sub> = m · g = 1.35 × 10 = 13.5 N</code>.</li><li><b>b) [SAI]:</b> Khi ở ngoài không khí (<code>F<sub>A</sub> = 0</code>), lực kéo tại đầu <code>A</code> là <code>T<sub>A</sub> = 13.5 N</code>. Cân bằng mô-men lực quanh <code>O</code> đòi hỏi <code>13.5 × 20 = P<sub>B</sub> × 30 ⇒ P<sub>B</sub> = 13.5 × ${F('2', '3')} = 9.0 N</code>, ứng với quả cân có khối lượng đúng bằng <code>m<sub>B</sub> = ${F('9.0', '10')} = <b>0.90 kg</b></code> (<code>900 g</code>, chứ không phải <code>1.35 kg</code> vì hai cánh tay đòn không bằng nhau!).</li><li><b>c) [ĐÚNG]:</b> Khi quả cầu nhôm ngập hoàn toàn trong nước và không chạm đáy, thể tích nước bị chiếm chỗ đúng bằng <code>V = 5.0 × 10<sup>−4</sup> m³</code>, nên lực đẩy Archimedes là <code>F<sub>A</sub> = d<sub>n</sub> · V = 10000 × 5.0 × 10<sup>−4</sup> = 5.0 N</code>.</li><li><b>d) [SAI]:</b> Khi quả cầu ngập trong nước, lực căng dây kéo đầu <code>A</code> giảm còn <code>T'<sub>A</sub> = P<sub>Al</sub> − F<sub>A</sub> = 13.5 − 5.0 = 8.5 N</code>. Áp dụng cân bằng mô-men quanh <code>O</code>: <code>P'<sub>B</sub> = T'<sub>A</sub> · ${F('OA', 'OB')} = 8.5 × ${F('20', '30')} = ${F('17', '3')} N ≈ 5.67 N</code>, tương ứng quả cân tại <code>B</code> chỉ nặng <code>m'<sub>B</sub> = ${F('1700', '3')} g ≈ <b>566.7 g</b></code> (con số <code>850 g</code> là bẫy quên nhân tỉ số cánh tay đòn <code>${F('20', '30')}</code>!).</li></ul>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 101,
          subExam: 1,
          sourceTag: 'Vanda Junior',
          unit: 'km/h',
          acceptedAnswers: ['48', '48.0'],
          tolerance: { value: 48, relTol: 0.005, absTol: 0.1 },
          placeholder: 'Nhập tốc độ trung bình...',
          promptHtml: 'Một xe ô tô đi trên quãng đường thẳng <code>AB</code>: nửa quãng đường đầu xe đi với tốc độ không đổi <code>v₁ = 40 km/h</code>, nửa quãng đường còn lại xe đi với tốc độ không đổi <code>v₂ = 60 km/h</code>. Tính tốc độ trung bình của xe trên toàn bộ quãng đường <code>AB</code> (theo đơn vị km/h).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Gọi tổng độ dài quãng đường thẳng <code>AB</code> là <code>S (km, S &gt; 0)</code>. Theo đề bài, quãng đường được chia thành hai phần bằng nhau <code>S₁ = S₂ = ${F('S', '2')}</code> đi với các tốc độ không đổi <code>v₁ = 40 km/h</code> (tương đương <code>${F('100', '9')} m/s</code> trong hệ SI) và <code>v₂ = 60 km/h</code> (tương đương <code>${F('50', '3')} m/s</code>). Vì đề yêu cầu kết quả theo đơn vị <code>km/h</code> và cả hai giai đoạn đều dùng đồng nhất hệ đơn vị <code>(km, h)</code> nên ta giữ nguyên <code>km/h</code> trong suốt phép tính tỉ số.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Tốc độ trung bình trên toàn bộ hành trình bằng tổng quãng đường đi được chia cho tổng thời gian chuyển động (tuyệt đối không phải trung bình cộng hai tốc độ):</p><div class="math-block">t₁ = ${F('S₁', 'v₁')} = ${F('S', '2v₁')}, &nbsp;&nbsp; t₂ = ${F('S₂', 'v₂')} = ${F('S', '2v₂')} &nbsp;⇒&nbsp; v<sub>tb</sub> = ${F('S', 't₁ + t₂')}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Đặt nhân tử chung <code>S</code> ở mẫu số rồi rút gọn <code>S</code> ở cả tử và mẫu, ta thu được công thức trung bình điều hòa của hai tốc độ rồi thay <code>v₁ = 40 km/h</code>, <code>v₂ = 60 km/h</code>:</p><div class="math-block">v<sub>tb</sub> = ${F('S', `S · (${F('1', '2v₁')} + ${F('1', '2v₂')})`)} = ${F('2 · v₁ · v₂', 'v₁ + v₂')} = ${F('2 × 40 × 60', '40 + 60')} = ${F('4800', '100')} = <b>48 km/h</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Kiểm tra thứ nguyên: <code>${F('(km/h) × (km/h)', 'km/h')} = km/h</code> (đúng). Thử lại bằng số cụ thể với <code>S = 240 km</code>: nửa đầu <code>120 km</code> đi mất <code>t₁ = ${F('120', '40')} = 3 h</code>, nửa sau <code>120 km</code> đi mất <code>t₂ = ${F('120', '60')} = 2 h</code> ⇒ tổng thời gian <code>5 h</code> ⇒ <code>v<sub>tb</sub> = ${F('240', '5')} = 48 km/h</code>. <i>Bẫy sai lầm kinh điển:</i> lấy trung bình cộng <code>${F('40 + 60', '2')} = 50 km/h</code> (chỉ đúng khi xe đi trong hai nửa <b>thời gian</b> bằng nhau; ở đây đi hai nửa <b>quãng đường</b> bằng nhau nên xe tốn nhiều thời gian hơn ở chặng chạy chậm, kéo <code>v<sub>tb</sub></code> xuống thấp hơn <code>50 km/h</code>).</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
        {
          type: 'short',
          points: 1.0,
          domain: 'thermo',
          topicId: 103,
          subExam: 1,
          sourceTag: 'IJSO Junior',
          unit: '°C',
          acceptedAnswers: ['50', '50.0'],
          tolerance: { value: 50, relTol: 0.005, absTol: 0.2 },
          placeholder: 'Nhập nhiệt độ cân bằng...',
          promptHtml: 'Trong một bình nhiệt lượng kế cách nhiệt lý tưởng (bỏ qua nhiệt dung của bình và sự thất thoát nhiệt ra môi trường), người ta đổ <code>m₁ = 2.0 kg</code> nước mát ở nhiệt độ <code>t₁ = 20 °C</code> vào <code>m₂ = 3.0 kg</code> nước nóng ở nhiệt độ <code>t₂ = 70 °C</code>. Tính nhiệt độ của hỗn hợp nước khi đã đạt cân bằng nhiệt (theo đơn vị °C).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Khối lượng hai phần nước đã ở đơn vị chuẩn SI: <code>m₁ = 2.0 kg</code> ở <code>t₁ = 20 °C</code> (<code>T₁ = 293.15 K</code>) và <code>m₂ = 3.0 kg</code> ở <code>t₂ = 70 °C</code> (<code>T₂ = 343.15 K</code>). Cả hai đều là nước lỏng nguyên chất có cùng nhiệt dung riêng <code>c ≈ 4200 J/(kg·K)</code>; nhiệt độ cân bằng <code>t</code> thỏa mãn <code>20 °C &lt; t &lt; 70 °C</code> nên không xảy ra sự chuyển pha và độ biến thiên nhiệt độ tính theo <code>°C</code> bằng hệt độ biến thiên tính theo <code>K</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Vì bình nhiệt lượng kế cách nhiệt lý tưởng, theo phương trình cân bằng nhiệt tổng nhiệt lượng do nước mát thu vào bằng tổng nhiệt lượng do nước nóng tỏa ra:</p><div class="math-block">Q<sub>thu</sub> = Q<sub>tỏa</sub> &nbsp;⇔&nbsp; m₁ · c · (t − t₁) = m₂ · c · (t₂ − t)</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Chia cả hai vế cho nhiệt dung riêng chung <code>c &gt; 0</code>, khai triển và gom các hạng tử chứa <code>t</code> về một vế:</p><div class="math-block">(m₁ + m₂) · t = m₁ · t₁ + m₂ · t₂ &nbsp;⇒&nbsp; t = ${F('m₁ · t₁ + m₂ · t₂', 'm₁ + m₂')} = ${F('2.0 × 20 + 3.0 × 70', '2.0 + 3.0')} = ${F('40 + 210', '5.0')} = ${F('250', '5.0')} = <b>50 °C</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên vế phải là <code>${F('kg · °C', 'kg')} = °C</code> (chuẩn xác). Thử lại vào phương trình gốc: <code>Q<sub>thu</sub> = 2.0 × c × (50 − 20) = 60c</code> và <code>Q<sub>tỏa</sub> = 3.0 × c × (70 − 50) = 60c</code> (khớp tuyệt đối). <i>Bẫy cần tránh:</i> không lấy trung bình cộng <code>${F('20 + 70', '2')} = 45 °C</code> (vì khối lượng nước nóng <code>3.0 kg</code> lớn hơn nước mát <code>2.0 kg</code> nên nhiệt độ cân bằng phải lệch gần phía <code>70 °C</code> hơn), và chú ý viết đúng thứ tự dương <code>(t₂ − t)</code> cho vật tỏa nhiệt.</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
        {
          type: 'short',
          points: 1.0,
          domain: 'wave',
          topicId: 105,
          subExam: 1,
          sourceTag: 'SJPO Prep',
          unit: 'm',
          acceptedAnswers: ['1200'],
          tolerance: { value: 1200, relTol: 0.005, absTol: 2 },
          placeholder: 'Nhập độ sâu đáy biển...',
          promptHtml: 'Một tàu khảo sát hải dương học đứng yên trên mặt biển phát một xung siêu âm Sonar hướng thẳng đứng xuống đáy biển và thu được tín hiệu phản xạ trở lại sau khoảng thời gian <code>t = 1.6 s</code>. Biết tốc độ truyền siêu âm trong nước biển là <code>v = 1500 m/s</code>. Tính độ sâu <code>h</code> của đáy biển tại vị trí đó (theo đơn vị m).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Các đại lượng đã được cho hoàn toàn trong hệ đơn vị chuẩn SI: thời gian thu tín hiệu phản xạ khứ hồi <code>t = 1.6 s</code>, tốc độ lan truyền xung siêu âm trong nước biển <code>v = 1500 m/s</code>. Tàu khảo sát đứng yên trên mặt biển và phát tia siêu âm thẳng đứng nên lượt truyền xuống đáy biển và lượt phản xạ ngược lên đầu thu có cùng độ dài bằng độ sâu đáy biển <code>h (m)</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Trong khoảng thời gian <code>t</code>, xung sóng siêu âm phải đi hết tổng quãng đường hai chiều (cả đi lẫn về) <code>S = h + h = 2h</code> với tốc độ không đổi <code>v</code>:</p><div class="math-block">S = 2h = v · t &nbsp;⇒&nbsp; h = ${F('v · t', '2')}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay trực tiếp các giá trị <code>v = 1500 m/s</code> và <code>t = 1.6 s</code> vào biểu thức độ sâu <code>h</code>:</p><div class="math-block">S = 1500 × 1.6 = 2400 m &nbsp;⇒&nbsp; h = ${F('2400', '2')} = <b>1200 m</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>(m/s) × s = m</code> (hệ số <code>2</code> không thứ nguyên, hoàn toàn khớp đơn vị độ sâu mét). Kiểm tra ngược: thời gian xung siêu âm truyền từ mặt biển xuống đáy sâu <code>1200 m</code> là <code>t<sub>xuống</sub> = ${F('1200', '1500')} = 0.8 s</code>, thời gian dội ngược lên mặt biển là <code>t<sub>lên</sub> = 0.8 s</code>, tổng cộng đúng <code>0.8 + 0.8 = 1.6 s</code>. <i>Bẫy cần tránh:</i> quên chia đôi thời gian khứ hồi dẫn tới kết quả sai gấp đôi <code>2400 m</code>, hoặc nhầm lẫn lấy tốc độ âm trong không khí (<code>340 m/s</code>) thay cho nước biển (<code>1500 m/s</code>).</p>`
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 2 (CẤP 1 · LỚP 6–7): KANGAROO SCIENCE & IJSO JUNIOR THỰC NGHIỆM
       ====================================================================== */
    {
      id: 'phys_exam_02',
      level: 1,
      sourceBadge: 'Kangaroo & IJSO Junior',
      title: 'Đề Thi Số 2 (Cấp 1): Thử Thách Kangaroo Science & Thực Nghiệm IJSO Junior',
      subtitle: 'Nhiệt lượng tôi đồng, tần số quãng tám dây đàn, đồ thị độ dãn lò xo, hệ hai gương vuông góc, tiếng vang vách đá, đòn bẩy xà beng, bóng tối hình học và ca nô ngược chiều.',
      description: 'Tập trung rèn tư duy hiện tượng tự nhiên, bóng tối hình học, dòng sông chuyển động tương đối, đòn bẩy cơ học và đọc đồ thị độ dãn lò xo.',
      durationMinutes: 45,
      questions: [
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'thermo',
          topicId: 103,
          subExam: 2,
          sourceTag: 'KHTN Thực Tiễn',
          promptHtml: 'Thả một chi tiết máy bằng đồng có khối lượng <code>m = 0.50 kg</code> (nhiệt dung riêng của đồng <code>c = 380 J/(kg·K)</code>) đang ở nhiệt độ <code>120 °C</code> vào bể tôi nhiệt làm chi tiết đồng nguội xuống tới <code>20 °C</code>. Nhiệt lượng mà chi tiết đồng đã tỏa ra là:',
          options: [
            { key: 'A', html: '<code>19 kJ</code>' },
            { key: 'B', html: '<code>38 kJ</code>' },
            { key: 'C', html: '<code>1.9 kJ</code>' },
            { key: 'D', html: '<code>22.8 kJ</code>' }
          ],
          correctOption: 'A',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Chi tiết máy bằng đồng rắn nguội đi từ nhiệt độ đầu <code>t₁ = 120 °C</code> xuống nhiệt độ cuối <code>t₂ = 20 °C</code> (thấp hơn rất nhiều so với điểm nóng chảy của đồng <code>1085 °C</code> nên vật giữ nguyên pha rắn). Độ giảm nhiệt độ là <code>Δt = t₁ − t₂ = 120 − 20 = 100 °C</code> (tương ứng độ giảm nhiệt độ tuyệt đối <code>ΔT = 100 K</code>). Nhiệt lượng tỏa ra của chi tiết đồng được xác định bởi công thức nhiệt lượng cơ bản (sau đó đổi từ Joule sang kilojoule theo hệ số <code>1 kJ = 1000 J</code>):</p><div class="math-block">Q<sub>tỏa</sub> = m · c · (t₁ − t₂) = 0.50 × 380 × (120 − 20) = 190 × 100 = 19000 J = <b>19 kJ</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Thay chuẩn xác khối lượng <code>0.50 kg</code>, độ giảm nhiệt độ <code>100 K</code> và quy đổi đúng <code>19000 J = 19 kJ</code>.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>38 kJ</code> mắc lỗi bỏ sót khối lượng <code>m = 0.50 kg</code> (tính nhầm cho <code>1.0 kg</code> đồng: <code>380 × 100 = 38000 J = 38 kJ</code>).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>1.9 kJ</code> mắc lỗi dịch sai dấu thập phân khi đổi đơn vị từ <code>J</code> sang <code>kJ</code> (chia nhầm cho <code>10000</code> thay vì <code>1000</code>, hoặc tính nhầm <code>120 − 20 = 10</code>).</li><li><b>Phương án D [SAI]:</b> Giá trị <code>22.8 kJ</code> mắc lỗi thay trực tiếp nhiệt độ đầu <code>t₁ = 120 °C</code> vào vị trí của độ biến thiên nhiệt độ <code>Δt</code> mà quên trừ đi nhiệt độ cuối <code>20 °C</code> (<code>0.50 × 380 × 120 = 22800 J = 22.8 kJ</code>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'wave',
          topicId: 105,
          subExam: 2,
          sourceTag: 'Vanda Junior',
          promptHtml: 'Khi gảy đàn, dây đàn A thực hiện được <code>1320</code> dao động toàn phần trong <code>3 giây</code>, còn dây đàn B phát ra âm có tần số <code>220 Hz</code>. Phát biểu nào sau đây đúng?',
          options: [
            { key: 'A', html: 'Dây A có tần số <code>3960 Hz</code> và phát ra âm cao hơn dây B.' },
            { key: 'B', html: 'Dây A có tần số <code>440 Hz</code> và phát ra âm trầm hơn dây B.' },
            { key: 'C', html: 'Dây A có tần số <code>440 Hz</code> (nốt La chuẩn, cao hơn dây B đúng một quãng tám).' },
            { key: 'D', html: 'Hai dây phát ra âm có cùng độ cao nhưng khác âm lượng.' }
          ],
          correctOption: 'C',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Tần số dao động <code>f (Hz)</code> được định nghĩa là số dao động toàn phần <code>N</code> thực hiện được trong một đơn vị thời gian (<code>1 giây</code>). Trong âm học vật lí, <b>độ cao</b> của âm phụ thuộc trực tiếp vào tần số (tần số càng lớn thì âm nghe càng cao/bổng; tần số gấp đôi <code>${F('f<sub>A</sub>', 'f<sub>B</sub>')} = 2</code> ứng với âm cao hơn đúng một quãng tám âm nhạc):</p><div class="math-block">f<sub>A</sub> = ${F('N', 'Δt')} = ${F('1320', '3')} = 440 Hz &nbsp;&gt;&nbsp; f<sub>B</sub> = 220 Hz &nbsp;&nbsp;(tỉ số ${F('f<sub>A</sub>', 'f<sub>B</sub>')} = ${F('440', '220')} = 2)</div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>3960 Hz</code> mắc lỗi lấy số dao động nhân với thời gian (<code>1320 × 3 = 3960</code>) thay vì chia cho thời gian <code>Δt = 3 s</code>.</li><li><b>Phương án B [SAI]:</b> Tính đúng tần số <code>f<sub>A</sub> = 440 Hz</code> nhưng kết luận ngược bản chất vật lí của độ cao âm: tần số lớn hơn (<code>440 Hz &gt; 220 Hz</code>) phải phát ra âm <b>cao (bổng) hơn</b> chứ không phải âm trầm hơn.</li><li><b>Phương án C [ĐÚNG]:</b> Xác định chính xác <code>f<sub>A</sub> = 440 Hz</code> (tần số chuẩn quốc tế của nốt La <code>A4</code>) và nhận diện đúng mối quan hệ <code>440 Hz = 2 × 220 Hz</code> nghĩa là cao hơn âm của dây B đúng một quãng tám.</li><li><b>Phương án D [SAI]:</b> Nhầm lẫn giữa <i>độ cao</i> (phụ thuộc tần số <code>f</code>) với <i>độ to / âm lượng</i> (phụ thuộc biên độ dao động và mức cường độ âm); hai dây khác tần số (<code>440 Hz ≠ 220 Hz</code>) chắc chắn không thể có cùng độ cao.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'exp',
          topicId: 106,
          subExam: 3,
          sourceTag: 'IJSO Experimental Jr',
          promptHtml: 'Khảo sát sự dãn của một lò xo nhẹ trong giới hạn đàn hồi, học sinh thấy đồ thị độ dãn <code>Δl (cm)</code> theo lực kéo <code>F (N)</code> là đường thẳng đi qua gốc tọa độ và điểm <code>(F = 6.0 N; Δl = 4.0 cm)</code>. Khi treo một vật có trọng lượng <code>9.0 N</code> vào lò xo thì đo được tổng chiều dài của lò xo là <code>26.0 cm</code>. Chiều dài tự nhiên <code>l₀</code> của lò xo là:',
          options: [
            { key: 'A', html: '<code>22.0 cm</code>' },
            { key: 'B', html: '<code>17.0 cm</code>' },
            { key: 'C', html: '<code>24.0 cm</code>' },
            { key: 'D', html: '<code>20.0 cm</code>' }
          ],
          correctOption: 'D',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Trong giới hạn đàn hồi, theo định luật Hooke độ dãn của lò xo <code>Δl = l − l₀</code> tỉ lệ thuận bậc nhất với lực kéo đàn hồi <code>F</code> (trên đồ thị là đường thẳng đi qua gốc tọa độ <code>(0; 0)</code> và điểm chuẩn <code>(F₁ = 6.0 N; Δl₁ = 4.0 cm)</code>, ứng với độ cứng lò xo <code>k = ${F('6.0 N', '0.04 m')} = 150 N/m</code>). Khi treo vật nặng có trọng lượng <code>F₂ = P = 9.0 N</code> đứng yên cân bằng, ta xác định được độ dãn <code>Δl₂</code> rồi suy ra chiều dài tự nhiên <code>l₀</code> từ tổng chiều dài <code>l₂ = 26.0 cm</code>:</p><div class="math-block">Δl₂ = Δl₁ · ${F('F₂', 'F₁')} = 4.0 × ${F('9.0', '6.0')} = 6.0 cm &nbsp;⇒&nbsp; l₀ = l₂ − Δl₂ = 26.0 − 6.0 = <b>20.0 cm</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>22.0 cm</code> mắc lỗi lấy tổng chiều dài lúc treo <code>9.0 N</code> đem trừ nhầm cho độ dãn cũ lúc kéo <code>6.0 N</code> (<code>26.0 − 4.0 = 22.0 cm</code>).</li><li><b>Phương án B [SAI]:</b> Giá trị <code>17.0 cm</code> mắc lỗi cộng trừ hai đại lượng khác hẳn thứ nguyên vật lí (lấy chiều dài <code>26.0 cm</code> trừ thẳng cho con số lực <code>9.0 N</code> ra <code>17.0</code>).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>24.0 cm</code> mắc lỗi chỉ trừ phần độ dãn <i>tăng thêm</i> <code>Δl₂ − Δl₁ = 6.0 − 4.0 = 2.0 cm</code> (<code>26.0 − 2.0 = 24.0 cm</code>, đây mới là chiều dài của lò xo khi chịu lực <code>6.0 N</code> chứ chưa về trạng thái tự nhiên <code>F = 0</code>!).</li><li><b>Phương án D [ĐÚNG]:</b> Phân biệt rạch ròi giữa độ dãn <code>Δl₂ = 6.0 cm</code> và chiều dài toàn phần <code>l₂ = l₀ + Δl₂ = 26.0 cm</code>, suy ra chính xác <code>l₀ = 20.0 cm</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'opt',
          topicId: 104,
          subExam: 4,
          sourceTag: 'Hệ Gương Vuông Góc Corner-Reflector',
          promptHtml: 'Hai gương phẳng <code>G₁</code> và <code>G₂</code> đặt hợp với nhau một góc vuông <code>90°</code> (các mặt phản xạ quay vào nhau). Chiếu một tia sáng nằm trong mặt phẳng vuông góc với giao tuyến hai gương tới gương <code>G₁</code> dưới góc tới <code>i₁ = 30°</code> để tia phản xạ truyền tiếp sang gương <code>G₂</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Tia sáng phản xạ từ gương <code>G₁</code> tới đập vào gương <code>G₂</code> dưới góc tới <code>i₂ = 60°</code>.', isTrue: true },
            { html: 'Tia phản xạ cuối cùng rời khỏi gương <code>G₂</code> có phương song song và ngược chiều với tia tới ban đầu trên <code>G₁</code>.', isTrue: true },
            { html: 'Nếu thay đổi góc tới ban đầu trên <code>G₁</code> thành <code>i₁ = 50°</code> thì tia ló ra khỏi <code>G₂</code> sẽ lệch góc <code>20°</code> so với phương tia tới đầu.', isTrue: false },
            { html: 'Nguyên lý hệ gương vuông góc này được ứng dụng chế tạo tấm phản quang đuôi xe đạp và gương phản xạ laser đặt trên Mặt Trăng.', isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Gọi <code>I</code> và <code>J</code> lần lượt là điểm tới trên gương <code>G₁</code> và gương <code>G₂</code>; <code>O</code> là giao điểm của hai gương trong mặt phẳng đường đi của tia sáng (<code>∠IOJ = 90°</code>). Vì pháp tuyến tại <code>I</code> vuông góc với <code>G₁</code> và pháp tuyến tại <code>J</code> vuông góc với <code>G₂</code>, còn <code>G₁ ⊥ G₂</code>, nên hai pháp tuyến cắt nhau tại điểm <code>K</code> tạo thành góc vuông (trong tứ giác có ba góc vuông <code>O, I, J</code> thì góc thứ tư tại <code>K</code> bằng <code>90°</code>). Áp dụng định luật phản xạ ánh sáng <code>i'₁ = i₁</code> và <code>i'₂ = i₂</code>:</p><div class="math-block">i'₁ + i₂ = 90° &nbsp;⇒&nbsp; i₁ + i₂ = 90° &nbsp;⇒&nbsp; Δφ<sub>tổng</sub> = (180° − 2i₁) + (180° − 2i₂) = 360° − 2(i₁ + i₂) = 180°</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Với góc tới ban đầu trên gương <code>G₁</code> là <code>i₁ = 30°</code> thì góc phản xạ rời gương <code>G₁</code> là <code>i'₁ = 30°</code>. Trong tam giác vuông tạo bởi tia sáng <code>IJ</code> và hai pháp tuyến vuông góc, góc tới trên gương <code>G₂</code> là <code>i₂ = 90° − i'₁ = 90° − 30° = 60°</code>.</li><li><b>b) [ĐÚNG]:</b> Tại gương <code>G₁</code>, tia sáng quay một góc <code>δ₁ = 180° − 2i₁ = 120°</code>; tại gương <code>G₂</code>, tia sáng tiếp tục quay cùng chiều thêm góc <code>δ₂ = 180° − 2i₂ = 60°</code>. Tổng góc quay cùng chiều là <code>δ₁ + δ₂ = 120° + 60° = 180°</code>, chứng tỏ tia phản xạ cuối cùng luôn song song và ngược chiều với tia tới ban đầu.</li><li><b>c) [SAI]:</b> Khi đổi góc tới đầu thành <code>i₁ = 50°</code> (vẫn thỏa mãn <code>0° &lt; i₁ &lt; 90°</code> để tia sáng chiếu sang được <code>G₂</code>), góc tới trên <code>G₂</code> tự động giảm tương ứng thành <code>i₂ = 90° − 50° = 40°</code>. Tổng góc quay qua hệ hai gương vuông góc vẫn bất biến tuyệt đối bằng <code>(180° − 100°) + (180° − 80°) = 80° + 100° = <b>180°</b></code> — tức tia ló vẫn song song ngược chiều với tia tới đầu (góc lệch so với phương song song bằng <code>0°</code> chứ không phải <code>20°</code>!).</li><li><b>d) [ĐÚNG]:</b> Nhờ tính chất phản xạ hồi quy (retroreflector) độc lập với góc chiếu tới, tổ hợp các góc gương vuông góc được chế tạo thành tấm phản quang an toàn trên xe đạp/biển báo giao thông và dàn gương phản xạ xung laser đo khoảng cách Trái Đất – Mặt Trăng của các sứ mệnh Apollo &amp; Lunokhod.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'wave',
          topicId: 105,
          subExam: 3,
          sourceTag: 'Âm Học Thực Tiễn',
          promptHtml: 'Một học sinh đứng trước một vách đá phẳng rộng trong không khí (tốc độ truyền âm là <code>v = 340 m/s</code>) và vỗ tay phát ra tiếng động ngắn. Biết tai người chỉ nghe tách biệt được tiếng vang khi âm phản xạ truyền về tới tai chậm hơn âm trực tiếp ít nhất <code>Δt<sub>min</sub> = 1/15 s</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Nếu học sinh đứng cách vách đá <code>8.5 m</code> thì âm phản xạ trở về sau <code>0.05 s</code> nên chỉ nghe thấy âm vang dài hơn chứ chưa tách thành tiếng vang riêng.', isTrue: true },
            { html: 'Khoảng cách ngắn nhất từ học sinh đến vách đá để nghe rõ tiếng vang là <code>34/3 m</code> (xấp xỉ <code>11.33 m</code>).', isTrue: true },
            { html: 'Vào ngày trời lạnh khi tốc độ âm trong không khí giảm xuống <code>330 m/s</code>, khoảng cách tối thiểu để nghe được tiếng vang sẽ lớn hơn <code>11.33 m</code>.', isTrue: false },
            { html: 'Nếu một con dơi phát sóng siêu âm tần số <code>45 kHz</code> trong cùng vùng không khí đó thì sóng siêu âm truyền đi nhanh hơn âm vỗ tay.', isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Khi học sinh đứng cách vách đá phẳng một khoảng <code>d (m)</code> và vỗ tay, âm trực tiếp đến tai gần như tức thời (<code>t₀ ≈ 0</code>), còn sóng âm phản xạ phải đi từ người tới vách đá rồi dội ngược trở lại tai trên tổng quãng đường khứ hồi <code>S = 2d</code>. Thời gian trễ của âm phản xạ và điều kiện ngưỡng sinh lí của thính giác người (lưu âm trên màng nhĩ khoảng <code>Δt<sub>min</sub> = ${F('1', '15')} s ≈ 0.0667 s</code>) cho hệ thức:</p><div class="math-block">t = ${F('2d', 'v')} ≥ Δt<sub>min</sub> &nbsp;⇔&nbsp; d ≥ d<sub>min</sub> = ${F('v · Δt<sub>min</sub>', '2')}</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Khi đứng ở khoảng cách <code>d = 8.5 m</code> với <code>v = 340 m/s</code>, thời gian âm phản xạ quay về tai là <code>t = ${F('2 × 8.5', '340')} = ${F('17', '340')} = 0.05 s</code>. Vì <code>0.05 s = ${F('1', '20')} s &lt; ${F('1', '15')} s</code> nên cảm giác âm cũ chưa tắt trên thần kinh thính giác, tai người chỉ nghe âm trực tiếp được kéo ngân dài (dư âm) chứ chưa tách thành tiếng vang riêng biệt.</li><li><b>b) [ĐÚNG]:</b> Thay <code>v = 340 m/s</code> và <code>Δt<sub>min</sub> = ${F('1', '15')} s</code> vào công thức khoảng cách tới hạn: <code>d<sub>min</sub> = ${F('340 × (1 / 15)', '2')} = ${F('340', '30')} = ${F('34', '3')} m ≈ 11.33 m</code>.</li><li><b>c) [SAI]:</b> Vì <code>d<sub>min</sub> = ${F('v · Δt<sub>min</sub>', '2')}</code> tỉ lệ thuận với tốc độ truyền âm <code>v</code>, nên vào ngày trời lạnh khi <code>v' = 330 m/s</code> giảm xuống thì khoảng cách tối thiểu để nghe được tiếng vang phải <b>giảm xuống</b> còn <code>d'<sub>min</sub> = ${F('330', '2 × 15')} = <b>11.0 m</b></code> (nhỏ hơn <code>11.33 m</code> chứ không phải lớn hơn!).</li><li><b>d) [SAI]:</b> Tốc độ truyền sóng âm trong không khí chỉ phụ thuộc vào bản chất và nhiệt độ của khối khí (<code>v ∝ √T</code>), hầu như không phụ thuộc vào tần số sóng âm (môi trường không tán sắc). Do đó sóng siêu âm <code>45 kHz</code> của con dơi vẫn truyền với <b>cùng tốc độ <code>340 m/s</code></b> như âm vỗ tay, chỉ có bước sóng <code>λ = ${F('v', 'f')}</code> ngắn hơn nhiều.</li></ul>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 102,
          subExam: 2,
          sourceTag: 'Kangaroo Science',
          unit: 'N',
          acceptedAnswers: ['150', '150.0'],
          tolerance: { value: 150, relTol: 0.005, absTol: 0.5 },
          placeholder: 'Nhập lực ấn tối thiểu F...',
          promptHtml: 'Người ta dùng một xà beng cứng thẳng nhẹ dài <code>1.2 m</code> làm đòn bẩy để nâng một tảng đá có trọng lượng <code>P = 450 N</code> đặt ở đầu <code>A</code>. Điểm tựa cố định <code>O</code> đặt cách đầu <code>A</code> một khoảng <code>OA = 0.30 m</code> (và cách đầu tay cầm <code>B</code> khoảng <code>OB = 0.90 m</code>). Tính độ lớn lực tối thiểu <code>F</code> tác dụng vuông góc vào đầu <code>B</code> để bắt đầu bẩy được tảng đá lên (theo đơn vị N).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Tất cả dữ kiện đều đã ở đơn vị chuẩn SI: trọng lượng tảng đá tác dụng tại đầu <code>A</code> là <code>P = 450 N</code>, khoảng cách từ điểm tựa cố định <code>O</code> tới đầu <code>A</code> là <code>d₁ = OA = 0.30 m</code>, khoảng cách từ điểm tựa <code>O</code> tới tay cầm <code>B</code> là <code>d₂ = OB = 0.90 m</code> (kiểm tra tổng chiều dài xà beng: <code>0.30 + 0.90 = 1.20 m</code> khớp đề). Lực <code>F</code> tác dụng vuông góc với thanh tại <code>B</code> nên cánh tay đòn của lực <code>F</code> đạt giá trị cực đại đúng bằng <code>OB</code>, giúp lực <code>F</code> cần thiết là tối thiểu.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Ở trạng thái giới hạn bắt đầu nhấc bổng tảng đá khỏi mặt đất, thanh xà beng nhẹ nằm cân bằng quay quanh trục cố định <code>O</code>. Theo quy tắc cân bằng mô-men lực:</p><div class="math-block">M<sub>cản</sub> = M<sub>phát động</sub> &nbsp;⇔&nbsp; P · OA = F · OB</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Rút <code>F</code> theo tỉ số hai cánh tay đòn rồi thay số tường minh:</p><div class="math-block">F = P · ${F('OA', 'OB')} = 450 × ${F('0.30', '0.90')} = 450 × ${F('1', '3')} = <b>150 N</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>N × ${F('m', 'm')} = N</code> (đúng đơn vị lực Newton). Thử lại mô-men hai phía: <code>450 N × 0.30 m = 135 N·m</code> và <code>150 N × 0.90 m = 135 N·m</code> (cân bằng hoàn hảo; đòn bẩy loại I này có cánh tay đòn lực phát động gấp <code>3</code> lần cánh tay đòn lực cản nên cho lợi <code>3</code> lần về lực). <i>Bẫy cần tránh:</i> lấy nhầm tổng chiều dài thanh <code>AB = 1.2 m</code> làm cánh tay đòn <code>OB</code> (tính ra <code>450 × ${F('0.30', '1.20')} = 112.5 N</code> là sai, vì điểm tựa <code>O</code> nằm giữa <code>A</code> và <code>B</code> chứ không nằm ở đầu <code>A</code>!).</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
        {
          type: 'short',
          points: 1.0,
          domain: 'opt',
          topicId: 104,
          subExam: 1,
          sourceTag: 'BPhO Junior Challenge',
          unit: 'cm',
          acceptedAnswers: ['36', '36.0'],
          tolerance: { value: 36, relTol: 0.005, absTol: 0.2 },
          placeholder: 'Nhập đường kính vùng bóng tối...',
          promptHtml: 'Trong buồng tối, một nguồn sáng điểm <code>S</code> đặt cách tâm một đĩa chắn sáng hình tròn đường kính <code>d = 12 cm</code> một khoảng <code>h₁ = 0.50 m</code>. Phía sau đĩa đặt một màn phẳng song song với mặt đĩa và cách đĩa thêm một khoảng <code>1.00 m</code> (trục đi qua <code>S</code> và tâm đĩa vuông góc với đĩa và màn). Tính đường kính <code>D</code> của vùng bóng tối trên màn (theo đơn vị cm).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Đường kính đĩa chắn sáng <code>d = 12 cm = 0.12 m</code>; khoảng cách từ nguồn sáng điểm <code>S</code> tới mặt phẳng đĩa chắn là <code>h₁ = 0.50 m</code>; khoảng cách từ đĩa chắn tới màn quan sát là <code>Δh = 1.00 m</code>. Suy ra tổng khoảng cách từ đỉnh chóp nguồn sáng điểm <code>S</code> tới mặt màn song song phía sau là <code>h₂ = h₁ + Δh = 0.50 + 1.00 = 1.50 m</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Theo định luật truyền thẳng của ánh sáng trong môi trường đồng tính và trong suốt, các tia sáng giới hạn đi từ nguồn điểm <code>S</code> sượt qua mép đĩa tròn tạo thành một hình nón cụt bóng tối trên màn. Cắt hệ bởi mặt phẳng chứa trục đối xứng, ta thu được hai tam giác cân đồng dạng có đáy song song (áp dụng định lý Thales):</p><div class="math-block">${F('D', 'd')} = ${F('h₂', 'h₁')} = ${F('h₁ + Δh', 'h₁')}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Nhân hai vế với <code>d</code> và thay các số liệu <code>h₂ = 1.50 m</code>, <code>h₁ = 0.50 m</code>, <code>d = 12 cm</code> vào biểu thức:</p><div class="math-block">D = d · ${F('h₂', 'h₁')} = 12 × ${F('1.50', '0.50')} = 12 × 3 = <b>36 cm</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Tỉ số <code>${F('h₂', 'h₁')} = ${F('m', 'm')}</code> là hệ số phóng đại hình học không thứ nguyên (bằng <code>3</code>), nên <code>D</code> giữ nguyên đơn vị <code>cm</code> của <code>d</code> (tương đương <code>0.36 m</code>). <i>Bẫy sai lầm cực kỳ phổ biến:</i> thay nhầm khoảng cách giữa đĩa và màn (<code>Δh = 1.00 m</code>) vào tử số thay cho tổng khoảng cách từ <i>nguồn sáng <code>S</code> tới màn</i> (<code>h₂ = 1.50 m</code>), dẫn tới tỉ số sai <code>${F('1.00', '0.50')} = 2</code> và đáp số sai <code>24 cm</code>! Ngoài ra vì <code>S</code> là nguồn sáng điểm nên trên màn chỉ có vùng bóng tối sắc nét, không xuất hiện vùng bóng nửa tối.</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 101,
          subExam: 3,
          sourceTag: 'Tuyển chọn THCS Nga',
          unit: 'h',
          acceptedAnswers: ['1.5', '3/2'],
          tolerance: { value: 1.5, relTol: 0.005, absTol: 0.01 },
          placeholder: 'Nhập thời gian gặp nhau (giờ)...',
          promptHtml: 'Hai ca nô xuất phát cùng một lúc từ hai bến sông <code>A</code> và <code>B</code> cách nhau <code>42 km</code> để đi ngược chiều tới gặp nhau trên một đoạn sông thẳng. Biết tốc độ của mỗi ca nô so với nước đứng yên đều bằng <code>v₀ = 14 km/h</code>, và nước sông chảy đều theo hướng từ <code>A</code> về <code>B</code> với tốc độ <code>u = 3 km/h</code>. Tính khoảng thời gian từ lúc xuất phát đến khi hai ca nô gặp nhau (theo đơn vị giờ h).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Khoảng cách ban đầu giữa hai bến sông là <code>S = AB = 42 km</code>; tốc độ riêng của mỗi ca nô đối với nước là <code>v₀ = 14 km/h</code>; tốc độ dòng nước chảy đều từ <code>A</code> về <code>B</code> là <code>u = 3 km/h</code> (có thể kiểm chứng trong hệ SI: <code>S = 42000 m</code>, <code>v₀ = ${F('35', '9')} m/s</code>, nhưng giữ đồng bộ hệ đơn vị <code>km</code> và <code>h</code> giúp phép tính trực tiếp trả về đơn vị yêu cầu là giờ <code>h</code> mà không phát sinh sai số làm tròn).</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Áp dụng công thức cộng vận tốc đối với bờ sông: ca nô xuất phát từ <code>A</code> đi xuôi dòng có tốc độ đối với bờ là <code>v<sub>A</sub> = v₀ + u</code>, còn ca nô xuất phát từ <code>B</code> đi ngược dòng có tốc độ đối với bờ là <code>v<sub>B</sub> = v₀ − u</code> (với <code>v₀ &gt; u</code> nên ca nô <code>B</code> tiến được về phía <code>A</code>). Tốc độ thu hẹp khoảng cách giữa hai ca nô là tổng hai tốc độ:</p><div class="math-block">v<sub>gặp</sub> = v<sub>A</sub> + v<sub>B</sub> = (v₀ + u) + (v₀ − u) = 2v₀ &nbsp;⇒&nbsp; t = ${F('S', 'v<sub>A</sub> + v<sub>B</sub>')} = ${F('S', '2v₀')}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Nhận thấy tốc độ dòng nước <code>+u</code> và <code>−u</code> tự triệt tiêu hoàn toàn (hoặc xét trực tiếp trong hệ quy chiếu gắn với dòng nước thì mặt nước đứng yên và mỗi ca nô chạy <code>14 km/h</code> lại gần nhau!). Thay số tường minh:</p><div class="math-block">v<sub>A</sub> = 14 + 3 = 17 km/h, &nbsp; v<sub>B</sub> = 14 − 3 = 11 km/h &nbsp;⇒&nbsp; t = ${F('42', '17 + 11')} = ${F('42', '28')} = ${F('3', '2')} = <b>1.5 h</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>${F('km', 'km/h')} = h</code> (đúng). Thử lại quãng đường từng ca nô đi được so với bờ sau <code>1.5 h</code>: ca nô xuôi dòng đi được <code>S<sub>A</sub> = 17 × 1.5 = 25.5 km</code>, ca nô ngược dòng đi được <code>S<sub>B</sub> = 11 × 1.5 = 16.5 km</code>; cộng lại <code>25.5 + 16.5 = 42.0 km</code> khớp chính xác khoảng cách hai bến <code>AB</code>! <i>Bẫy cần tránh:</i> cộng hai lần tốc độ nước (<code>14 + 14 + 6 = 34 km/h</code>) hoặc trừ hai lần tốc độ nước (<code>22 km/h</code>) do không chú ý rằng khi một xe xuôi dòng thì xe đi ngược chiều kia bắt buộc phải ngược dòng.</p>`
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 3 (CẤP 1 · LỚP 6–7): OXFORD BPHO JUNIOR & PHYSIK-WETTBEWERB ĐỨC
       ====================================================================== */
    {
      id: 'phys_exam_03',
      level: 1,
      sourceBadge: 'Oxford BPhO Jr & Physik-DE',
      title: 'Đề Thi Số 3 (Cấp 1): Oxford BPhO Junior Challenge & Physik-Wettbewerb Đức',
      subtitle: 'Áp suất lật khối hộp, chiều cao gương soi toàn thân, thước kẹp du xích 0.05 mm, mạch đèn hỗn hợp (I = q/t & kWh), thả bi từ cốc nổi, kích thủy lực Pascal, bộ thu nhiệt mặt trời và âm truyền ống thép.',
      description: 'Tuyển chọn theo chuẩn Oxford BPhO Junior Physics Challenge (Anh) & Physik-Wettbewerb / MNU (Đức): Áp suất rắn – thủy lực Pascal, mạch điện sơ cấp, thước kẹp du xích, gương phẳng và truyền âm đa môi trường.',
      durationMinutes: 45,
      questions: [
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mech',
          topicId: 107,
          subExam: 4,
          sourceTag: 'Physik-Wettbewerb Đức',
          promptHtml: 'Một khối hợp kim đặc đồng chất hình hộp chữ nhật có ba kích thước cạnh <code>a = 5.0 cm</code>, <code>b = 10.0 cm</code>, <code>c = 25.0 cm</code> và khối lượng <code>m = 4.00 kg</code> (lấy <code>g = 10 N/kg</code>) đặt nằm yên trên mặt bàn phẳng ngang. Khi lật khối hộp từ tư thế gây áp suất <b>nhỏ nhất</b> sang tư thế gây áp suất <b>lớn nhất</b> lên mặt bàn, áp suất tác dụng lên mặt bàn thay đổi như thế nào?',
          options: [
            { key: 'A', html: 'Tăng gấp <code>2.5</code> lần, độ tăng áp suất là <code>Δp = 2.40 kPa</code>.' },
            { key: 'B', html: 'Tăng gấp <code>5</code> lần, độ tăng áp suất là <code>Δp = 6.40 kPa</code>.' },
            { key: 'C', html: 'Tăng gấp <code>5</code> lần, độ tăng áp suất là <code>Δp = 8.00 kPa</code>.' },
            { key: 'D', html: 'Áp suất không đổi (<code>Δp = 0 kPa</code>) vì trọng lượng khối hộp không đổi.' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Trên mặt bàn phẳng ngang, áp lực vuông góc do khối hộp tác dụng lên bàn luôn bằng trọng lượng không đổi <code>F = P = m · g = 4.00 × 10 = 40.0 N</code>. Vì áp suất chất rắn định nghĩa bởi <code>p = ${F("F", "S")}</code> nên áp suất đạt <b>nhỏ nhất</b> khi diện tích mặt đáy tiếp xúc lớn nhất <code>S<sub>max</sub> = b · c = 10.0 × 25.0 = 250 cm² = 0.0250 m²</code>, và đạt <b>lớn nhất</b> khi dựng đứng trên mặt đáy nhỏ nhất <code>S<sub>min</sub> = a · b = 5.0 × 10.0 = 50 cm² = 0.0050 m²</code>:</p><div class="math-block">p<sub>min</sub> = ${F("40.0", "0.0250")} = 1600 Pa = 1.60 kPa, &nbsp;&nbsp; p<sub>max</sub> = ${F("40.0", "0.0050")} = 8000 Pa = 8.00 kPa &nbsp;⇒&nbsp; ${F("p<sub>max</sub>", "p<sub>min</sub>")} = ${F("c", "a")} = 5, &nbsp; Δp = <b>6.40 kPa</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Tỉ số <code>2.5</code> và độ tăng <code>2.40 kPa</code> xuất phát từ việc chọn nhầm mặt bên trung gian <code>S<sub>tb</sub> = a · c = 125 cm² = 0.0125 m²</code> (cho <code>p<sub>tb</sub> = 3.20 kPa</code>) hoặc lập tỉ số hai cạnh trung gian thay vì hai mặt cực trị <code>S<sub>max</sub></code> và <code>S<sub>min</sub></code>.</li><li><b>Phương án B [ĐÚNG]:</b> Khi chuyển từ mặt đáy rộng nhất (<code>250 cm²</code>) sang mặt đáy hẹp nhất (<code>50 cm²</code>), diện tích tiếp xúc giảm <code>5</code> lần nên áp suất tăng gấp <code>5</code> lần từ <code>1.60 kPa</code> lên <code>8.00 kPa</code>, tức tăng thêm <code>Δp = 8.00 − 1.60 = 6.40 kPa</code>.</li><li><b>Phương án C [SAI]:</b> Xác định đúng tỉ số tăng <code>5</code> lần nhưng đánh đồng giá trị áp suất cực đại cuối cùng (<code>p<sub>max</sub> = 8.00 kPa</code>) với <i>độ tăng áp suất</i> <code>Δp = p<sub>max</sub> − p<sub>min</sub></code>, quên trừ đi áp suất ban đầu <code>1.60 kPa</code>.</li><li><b>Phương án D [SAI]:</b> Ngộ nhận khái niệm cơ bản giữa <b>áp lực</b> <code>F = 40.0 N</code> (không đổi khi xoay vật) với <b>áp suất</b> <code>p = ${F("F", "S")}</code> (tỉ lệ nghịch với diện tích mặt bị ép <code>S</code>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 104,
          subExam: 2,
          sourceTag: 'Oxford BPhO Junior',
          promptHtml: 'Một học sinh cao <code>H = 1.64 m</code> (khoảng cách từ đỉnh đầu xuống mắt là <code>12 cm</code>) đứng thẳng trên sàn ngang trước một gương phẳng treo thẳng đứng trên tường. Để học sinh nhìn thấy trọn vẹn ảnh của toàn thân mình (từ đỉnh đầu đến gót chân) trong gương, chiều cao tối thiểu <code>h<sub>min</sub></code> của gương và sự thay đổi của <code>h<sub>min</sub></code> khi học sinh lùi xa tường thêm <code>1.5 m</code> là:',
          options: [
            { key: 'A', html: '<code>h<sub>min</sub> = 0.82 m</code> và giá trị tối thiểu này không đổi khi học sinh lùi xa gương.' },
            { key: 'B', html: '<code>h<sub>min</sub> = 0.82 m</code> nhưng khi lùi xa gương thêm <code>1.5 m</code> thì có thể dùng gương ngắn hơn vẫn thấy toàn thân.' },
            { key: 'C', html: '<code>h<sub>min</sub> = 0.76 m</code> và không phụ thuộc vào khoảng cách từ người tới gương.' },
            { key: 'D', html: '<code>h<sub>min</sub> = 1.64 m</code> vì ảnh tạo bởi gương phẳng luôn có kích thước bằng vật.' }
          ],
          correctOption: 'A',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Gọi <code>Đ, M, C</code> lần lượt là đỉnh đầu, mắt và gót chân học sinh cách mặt phẳng tường treo gương một khoảng <code>d</code>. Qua gương phẳng, ảnh ảo <code>Đ'C'</code> đối xứng với <code>ĐC</code> qua mặt tường nên cũng cao <code>Đ'C' = H = 1.64 m</code> và cách mặt tường khoảng <code>d</code> (tức cách mắt <code>M</code> khoảng ngang <code>2d</code>). Hai tia sáng giới hạn từ ảnh đỉnh đầu <code>Đ'</code> và ảnh gót chân <code>C'</code> truyền thẳng tới mắt <code>M</code> cắt mặt phẳng tường tại hai mép gương <code>I</code> và <code>K</code>. Trong tam giác <code>MĐ'C'</code>, đoạn <code>IK</code> song song với đáy <code>Đ'C'</code> và đi qua trung điểm khoảng cách ngang (tỉ số đồng dạng Thales <code>${F("d", "2d")} = ${F("1", "2")}</code> nên <code>IK</code> là đường trung bình):</p><div class="math-block">h<sub>min</sub> = IK = ${F("Đ'C'", "2")} = ${F("H", "2")} = ${F("1.64 m", "2")} = <b>0.82 m</b> &nbsp;&nbsp;(mọi khoảng cách <code>d</code> đều tự triệt tiêu!)</div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Chiều cao tối thiểu của gương phẳng thẳng đứng bằng đúng một nửa chiều cao cơ thể <code>0.82 m</code>, và vì tỉ số đồng dạng <code>${F("d", "d + d")} = ${F("1", "2")}</code> triệt tiêu hoàn toàn biến khoảng cách <code>d</code> nên dù đứng gần hay lùi xa thêm <code>1.5 m</code> vẫn cần gương cao tối thiểu <code>0.82 m</code>.</li><li><b>Phương án B [SAI]:</b> Trực giác đời sống rất dễ đánh lừa rằng lùi xa giúp &ldquo;thu nhỏ góc nhìn&rdquo; để thấy nhiều cơ thể hơn; thực tế khi người lùi xa tường bao nhiêu thì ảnh ảo sau gương cũng lùi xa gương bấy nhiêu làm phần cơ thể nhìn thấy trên khung gương giữ nguyên không đổi!</li><li><b>Phương án C [SAI]:</b> Con số <code>0.76 m = ${F("1.64 − 0.12", "2")}</code> thực chất là <i>độ cao tối đa từ sàn nhà lên tới mép dưới của gương</i> (một nửa chiều cao từ sàn tới mắt), học sinh nhầm vị trí treo mép dưới gương với chiều dài bản gương.</li><li><b>Phương án D [SAI]:</b> Nhầm lẫn giữa kích thước thật của ảnh ảo <code>Đ'C' = 1.64 m</code> nằm sâu phía sau gương với tiết diện chùm tia sáng cắt qua mặt gương phẳng (<code>0.82 m</code>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'exp',
          topicId: 106,
          subExam: 2,
          sourceTag: 'MNU Experimental Physik',
          promptHtml: 'Dùng một thước kẹp du xích cơ khí có thước phụ (du xích) chia <code>20</code> khoảng bằng nhau ứng với <code>19 mm</code> trên thước chính (độ chia nhỏ nhất <code>0.05 mm</code>) để kẹp đo đường kính ngoài của một ống đồng. Quan sát thấy vạch số <code>0</code> của du xích nằm vượt qua vạch <code>24 mm</code> (nhưng chưa tới vạch <code>25 mm</code>) trên thước chính, đồng thời vạch thứ <code>14</code> của du xích trùng khít nhất với một vạch chia trên thước chính. Đường kính ngoài của ống đồng bằng:',
          options: [
            { key: 'A', html: '<code>24.14 mm</code>' },
            { key: 'B', html: '<code>24.70 mm</code>' },
            { key: 'C', html: '<code>25.40 mm</code>' },
            { key: 'D', html: '<code>38.00 mm</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Trên thước kẹp du xích hệ <code>1/20</code>, mỗi khoảng chia trên thước chính dài <code>a = 1.00 mm</code>, còn <code>20</code> khoảng chia trên thước du xích có tổng chiều dài <code>19.00 mm</code> nên mỗi khoảng du xích dài <code>b = ${F("19.00", "20")} = 0.95 mm</code>. Độ chênh giữa hai thang chia chính là độ chia nhỏ nhất của thước kẹp: <code>Δ = a − b = 1.00 − 0.95 = 0.05 mm</code>. Vì vạch <code>0</code> của du xích nằm ngay sau vạch <code>N = 24 mm</code> của thước chính và vạch du xích thứ <code>k = 14</code> trùng khít với vạch thước chính nên kết quả đo đường kính ngoài là:</p><div class="math-block">D = N · 1.00 + k · Δ = 24.00 + 14 × 0.05 = 24.00 + 0.70 = <b>24.70 mm</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>24.14 mm</code> mắc lỗi ghép trực tiếp chỉ số vạch trùng <code>14</code> vào sau dấu thập phân như thể thước kẹp có độ phân giải <code>0.01 mm</code> (nhầm với pan-me vi cấp hoặc thước du xích <code>1/100</code>).</li><li><b>Phương án B [ĐÚNG]:</b> Phần nguyên trước vạch <code>0</code> du xích là <code>24 mm</code> cộng với phần lẻ <code>14 × 0.05 mm = 0.70 mm</code> cho giá trị chuẩn xác <code>24.70 mm</code> (ghi đủ hai chữ số thập phân phản ánh độ chính xác tới <code>0.05 mm</code>).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>25.40 mm = 24.00 + 14 × 0.10</code> mắc lỗi nhân chỉ số vạch trùng <code>14</code> với độ chia <code>0.10 mm</code> của loại du xích <code>1/10</code> (chỉ có <code>10</code> khoảng chia), làm phần lẻ vượt quá cả <code>1 mm</code> (mâu thuẫn với dữ kiện vạch <code>0</code> chưa vượt qua <code>25 mm</code>!).</li><li><b>Phương án D [SAI]:</b> Giá trị <code>38.00 mm = 24 + 14</code> mắc lỗi sơ đẳng cộng trực tiếp số milimét trên thước chính với số thứ tự vạch trên du xích, hoặc đọc nhầm vị trí vạch thước chính nơi xảy ra sự trùng khít (<code>24 + 14 = 38 mm</code>) làm kết quả đo thay vì đọc tại vạch <code>0</code> của du xích!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'elec',
          topicId: 108,
          subExam: 2,
          sourceTag: 'Oxford BPhO JPC Circuits',
          promptHtml: 'Một mạch điện một chiều có hiệu điện thế hai cực nguồn không đổi <code>U = 12.0 V</code> gồm bóng đèn dây tóc <code>Đ₁</code> mắc nối tiếp với cụm hai bóng đèn <code>(Đ₂ // Đ₃)</code> mắc song song. Khi các đèn sáng ổn định, vôn kế lý tưởng mắc hai đầu <code>Đ₁</code> chỉ <code>U₁ = 7.2 V</code>; ampe kế lý tưởng ở mạch chính nối tiếp với <code>Đ₁</code> chỉ <code>I₁ = 0.80 A</code>, còn ampe kế nhánh nối tiếp với <code>Đ₂</code> chỉ <code>I₂ = 0.30 A</code>. Cho độ lớn điện tích nguyên tố của mỗi electron là <code>e = 1.60 × 10⁻¹⁹ C</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Trong khoảng thời gian <code>10.0 s</code>, tổng số electron tự do dịch chuyển qua tiết diện thẳng dây tóc bóng đèn <code>Đ₁</code> là <code>5.0 × 10¹⁹</code> hạt.', isTrue: true },
            { html: 'Hiệu điện thế giữa hai đầu bóng đèn <code>Đ₂</code> và hiệu điện thế giữa hai đầu bóng đèn <code>Đ₃</code> bằng nhau và bằng <code>4.8 V</code>.', isTrue: true },
            { html: 'Công suất điện tiêu thụ trên riêng bóng đèn <code>Đ₃</code> bằng <code>3.84 W</code>.', isTrue: false },
            { html: 'Tổng điện năng mà toàn bộ mạch điện tiêu thụ khi hoạt động ổn định liên tục trong <code>5.0 giờ</code> bằng <code>0.048 kWh</code>.', isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Sơ đồ mạch có cấu trúc nối tiếp – song song hỗn hợp <code>Đ₁ nt (Đ₂ // Đ₃)</code> với các máy đo lý tưởng (<code>R<sub>A</sub> = 0</code>, <code>R<sub>V</sub> → ∞</code>). Áp dụng định nghĩa cường độ dòng điện <code>I = ${F("q", "t")} = ${F("N · e", "t")}</code>, quy tắc cộng hiệu điện thế cho đoạn nối tiếp và bảo toàn dòng điện tại nút rẽ nhánh song song:</p><div class="math-block">U₂ = U₃ = U − U₁ = 12.0 − 7.2 = 4.8 V, &nbsp;&nbsp;&nbsp; I₃ = I₁ − I₂ = 0.80 − 0.30 = 0.50 A</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Điện lượng chuyển qua tiết diện dây tóc bóng đèn <code>Đ₁</code> trong <code>t = 10.0 s</code> là <code>q = I₁ · t = 0.80 × 10.0 = 8.0 C</code>. Tổng số electron tự do đi qua tiết diện đó là <code>N = ${F("q", "e")} = ${F("8.0", "1.60 × 10<sup>−19</sup>")} = 5.0 × 10<sup>19</sup></code> hạt.</li><li><b>b) [ĐÚNG]:</b> Cụm song song <code>(Đ₂ // Đ₃)</code> mắc nối tiếp với <code>Đ₁</code> vào nguồn <code>U = 12.0 V</code> nên hiệu điện thế chung giữa hai đầu cụm song song là <code>U<sub>23</sub> = U − U₁ = 12.0 − 7.2 = 4.8 V</code>; vì <code>Đ₂</code> và <code>Đ₃</code> mắc song song chung hai nút nên <code>U₂ = U₃ = 4.8 V</code>.</li><li><b>c) [SAI]:</b> Tại nút rẽ nhánh song song, dòng điện mạch chính <code>I₁ = 0.80 A</code> tách thành <code>I₂ = 0.30 A</code> và <code>I₃ = I₁ − I₂ = 0.80 − 0.30 = 0.50 A</code>. Do đó công suất tiêu thụ trên bóng đèn <code>Đ₃</code> chỉ bằng <code>P₃ = U₃ · I₃ = 4.8 × 0.50 = <b>2.40 W</b></code> (con số <code>3.84 W = 4.8 × 0.80</code> là tổng công suất của cả cụm hai đèn <code>P₂ + P₃</code> do lấy nhầm dòng mạch chính <code>I₁</code> nhân với <code>U₃</code>!).</li><li><b>d) [ĐÚNG]:</b> Tổng công suất điện toàn mạch tiêu thụ là <code>P<sub>toàn</sub> = U · I₁ = 12.0 × 0.80 = 9.6 W = 0.0096 kW</code> (kiểm tra tổng ba đèn: <code>P₁ + P₂ + P₃ = 7.2 × 0.80 + 4.8 × 0.30 + 2.40 = 5.76 + 1.44 + 2.40 = 9.60 W</code>). Điện năng tiêu thụ trong <code>t = 5.0 h</code> là <code>A = P<sub>toàn</sub> · t = 0.0096 kW × 5.0 h = 0.048 kWh</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'mech',
          topicId: 102,
          subExam: 4,
          sourceTag: 'Kvant Junior & BPhO Archimedes',
          promptHtml: 'Một bình hình trụ thẳng đứng có tiết diện đáy <code>S = 200 cm²</code> đang chứa nước ngọt (khối lượng riêng <code>D<sub>n</sub> = 1.00 g/cm³</code>). Thả một chiếc cốc nhựa mỏng rất nhẹ (bỏ qua khối lượng và thể tích vỏ cốc) bên trong đựng một viên bi thép đặc có khối lượng <code>m = 390 g</code> (khối lượng riêng của thép <code>D<sub>t</sub> = 7.80 g/cm³</code>) thì cốc nổi thẳng đứng cân bằng trên mặt nước. Lấy <code>g = 10 N/kg</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Thể tích riêng của viên bi thép đặc bằng <code>50 cm³</code> và trọng lượng của viên bi là <code>3.90 N</code>.', isTrue: true },
            { html: 'Khi viên bi thép đang nằm trong cốc nổi trên mặt nước, thể tích nước bị chiếc cốc chiếm chỗ bằng <code>50 cm³</code>.', isTrue: false },
            { html: 'Nếu nhấc viên bi thép ra khỏi cốc rồi thả chìm hẳn xuống đáy bình nước (chiếc cốc rỗng vẫn nổi trên mặt nước), tổng lực đẩy Archimedes của nước tác dụng lên hệ giảm đi <code>3.40 N</code>.', isTrue: true },
            { html: 'Sau khi thả viên bi thép từ trong cốc xuống nằm dưới đáy bình, mực nước trong bình hình trụ dâng cao thêm một đoạn <code>1.70 cm</code>.', isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Đây là bài toán kinh điển Gamow – Feynman về sự chuyển từ trạng thái <i>nổi nhờ vật chứa</i> (chiếm chỗ nước theo <b>trọng lượng</b>) sang trạng thái <i>chìm hẳn xuống đáy</i> (chiếm chỗ nước theo <b>thể tích riêng</b>). Với <code>m = 390 g = 0.390 kg</code>, <code>D<sub>t</sub> = 7.80 g/cm³</code>, <code>D<sub>n</sub> = 1.00 g/cm³</code> (trọng lượng riêng nước <code>d<sub>n</sub> = 10000 N/m³</code>), ta xác định hai thể tích chiếm chỗ ở hai trạng thái:</p><div class="math-block">V<sub>bi</sub> = ${F("m", "D<sub>t</sub>")} = ${F("390", "7.80")} = 50 cm³, &nbsp;&nbsp; V<sub>chiếm,1</sub> = ${F("m", "D<sub>n</sub>")} = ${F("390", "1.00")} = 390 cm³, &nbsp;&nbsp; V<sub>chiếm,2</sub> = V<sub>bi</sub> = 50 cm³</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Viên bi thép đặc có thể tích riêng <code>V<sub>bi</sub> = ${F("390 g", "7.80 g/cm³")} = 50 cm³</code> (<code>5.0 × 10<sup>−5</sup> m³</code>) và trọng lượng <code>P = m · g = 0.390 × 10 = 3.90 N</code>.</li><li><b>b) [SAI]:</b> Khi viên bi nằm trong chiếc cốc đang <b>nổi cân bằng</b>, lực đẩy Archimedes phải cân bằng trọn vẹn với trọng lượng viên bi: <code>F<sub>A1</sub> = P = 3.90 N ⇔ D<sub>n</sub> · V<sub>chiếm,1</sub> = m</code>. Do đó phần cốc chìm dưới mặt nước phải chiếm chỗ tới <code>V<sub>chiếm,1</sub> = <b>390 cm³</b></code> nước (lớn gấp <code>7.8</code> lần thể tích riêng <code>50 cm³</code> của viên bi!).</li><li><b>c) [ĐÚNG]:</b> Khi thả viên bi chìm hẳn xuống đáy bình (cốc rỗng khối lượng không đáng kể nổi sát mặt thoáng không chiếm chỗ nước), nước chỉ bị chiếm chỗ đúng bằng thể tích riêng của bi <code>V<sub>chiếm,2</sub> = 50 cm³ = 5.0 × 10<sup>−5</sup> m³</code>. Lực đẩy Archimedes lúc sau giảm xuống còn <code>F<sub>A2</sub> = d<sub>n</sub> · V<sub>bi</sub> = 10000 × 5.0 × 10<sup>−5</sup> = 0.50 N</code> (phần thiếu hụt <code>3.40 N</code> do phản lực đáy bình đỡ viên bi). Độ giảm lực đẩy Archimedes đúng bằng <code>ΔF<sub>A</sub> = 3.90 − 0.50 = 3.40 N</code>.</li><li><b>d) [SAI]:</b> Vì tổng lượng nước trong bình không đổi trong khi thể tích chiếm chỗ dưới mặt nước <b>giảm đi</b> <code>ΔV = V<sub>chiếm,1</sub> − V<sub>chiếm,2</sub> = 390 − 50 = 340 cm³</code>, nên mực nước trong bình phải <b>hạ thấp xuống</b> (chứ tuyệt đối không phải dâng cao thêm!) một đoạn <code>Δh = ${F("340 cm³", "200 cm²")} = 1.70 cm</code>.</li></ul>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 107,
          subExam: 1,
          sourceTag: 'Oxford BPhO Jr & Physik-DE',
          unit: 'kN',
          acceptedAnswers: ['6.4', '6.40'],
          tolerance: { value: 6.4, relTol: 0.005, absTol: 0.03 },
          placeholder: 'Nhập trọng lượng nâng tối đa (kN)...',
          promptHtml: 'Một kích nâng thủy lực hoạt động theo nguyên lý Pascal gồm pít-tông nhỏ có tiết diện <code>S₁ = 5.0 cm²</code> thông với pít-tông lớn có tiết diện <code>S₂ = 200 cm²</code> chứa đầy dầu thủy lực không nén được ở cùng một độ cao. Bỏ qua ma sát và khối lượng các pít-tông. Khi tác dụng lực ép vuông góc <code>F₁ = 160 N</code> lên pít-tông nhỏ thì pít-tông lớn nâng được vật nặng có trọng lượng tối đa <code>F₂</code> bằng bao nhiêu kilôniutơn (<code>kN</code>)?',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Tiết diện pít-tông nhỏ <code>S₁ = 5.0 cm² = 5.0 × 10<sup>−4</sup> m²</code>; tiết diện pít-tông lớn <code>S₂ = 200 cm² = 2.00 × 10<sup>−2</sup> m²</code>; lực tác dụng vuông góc lên pít-tông nhỏ <code>F₁ = 160 N</code>. Hai mặt đáy pít-tông nằm trên cùng một mặt phẳng ngang nên áp suất thủy tĩnh do cột dầu tự cân bằng ở hai nhánh; kết quả cuối cùng cần đổi từ Newton (<code>N</code>) sang kilôniutơn (<code>1 kN = 1000 N</code>).</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Theo nguyên lý Pascal, độ tăng áp suất <code>Δp = ${F("F₁", "S₁")}</code> tác dụng lên chất lỏng không nén được đựng trong bình kín được truyền nguyên vẹn theo mọi hướng tới mặt dưới của pít-tông lớn:</p><div class="math-block">Δp = ${F("F₁", "S₁")} = ${F("F₂", "S₂")} &nbsp;⇒&nbsp; F₂ = F₁ · ${F("S₂", "S₁")}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Tỉ số khuếch đại lực của máy ép thủy lực là <code>${F("S₂", "S₁")} = ${F("200 cm²", "5.0 cm²")} = 40</code> lần. Thay số và quy đổi ra đơn vị <code>kN</code>:</p><div class="math-block">F₂ = 160 × ${F("200", "5.0")} = 160 × 40 = 6400 N = ${F("6400", "1000")} kN = <b>6.4 kN</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>N × ${F("m²", "m²")} = N</code> (áp suất dầu truyền đi là <code>Δp = ${F("160 N", "5.0 × 10<sup>−4</sup> m²")} = 3.20 × 10<sup>5</sup> Pa = 320 kPa</code>; nhân với <code>S₂ = 2.00 × 10<sup>−2</sup> m²</code> cho đúng <code>6400 N = 6.4 kN</code>). Theo Định luật về công, máy lợi <code>40</code> lần về lực thì thiệt <code>40</code> lần về đường đi (pít-tông nhỏ đi xuống <code>40 cm</code> mới đẩy pít-tông lớn nhích lên <code>1 cm</code>). <i>Bẫy cần tránh:</i> quên đổi từ <code>6400 N</code> sang <code>6.4 kN</code> theo yêu cầu đơn vị của ô trả lời.</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
        {
          type: 'short',
          points: 1.0,
          domain: 'thermo',
          topicId: 103,
          subExam: 3,
          sourceTag: 'German MNU & BPhO Jr',
          unit: '°C',
          acceptedAnswers: ['56', '56.0'],
          tolerance: { value: 56, relTol: 0.005, absTol: 0.2 },
          placeholder: 'Nhập nhiệt độ nước đầu ra (°C)...',
          promptHtml: 'Một bộ thu nhiệt năng lượng mặt trời nhận tổng công suất bức xạ ánh sáng chiếu tới mặt thu không đổi là <code>P₀ = 2.00 kW</code> với hiệu suất chuyển hóa năng lượng ánh sáng thành nhiệt năng cung cấp cho nước đạt <code>η = 63%</code>. Nước mát có nhiệt độ đầu vào <code>t₁ = 20 °C</code> chảy đều liên tục qua ống thu với lưu lượng <code>30 kg</code> nước trong mỗi <code>1.0 giờ</code>. Cho nhiệt dung riêng của nước <code>c = 4200 J/(kg·K)</code>. Tính nhiệt độ đầu ra ổn định <code>t₂</code> của dòng nước nóng (theo đơn vị <code>°C</code>).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Công suất bức xạ mặt trời tới bộ thu <code>P₀ = 2.00 kW = 2000 W = 2000 J/s</code>; hiệu suất thu nhiệt <code>η = 63% = 0.63</code>; xét trong khoảng thời gian chuẩn <code>τ = 1.0 giờ = 3600 s</code> có khối lượng nước chảy qua là <code>m = 30 kg</code> với nhiệt độ đầu <code>t₁ = 20 °C</code> và nhiệt dung riêng <code>c = 4200 J/(kg·K)</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Trong khoảng thời gian <code>τ</code>, phần nhiệt năng có ích mà bộ thu truyền cho dòng nước bằng tổng nhiệt lượng làm khối nước <code>m</code> nóng từ <code>t₁</code> lên <code>t₂</code>:</p><div class="math-block">Q<sub>ích</sub> = η · P₀ · τ = m · c · (t₂ − t₁) &nbsp;⇒&nbsp; t₂ = t₁ + ${F("η · P₀ · τ", "m · c")}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Công suất nhiệt có ích cấp cho nước là <code>P<sub>ích</sub> = 0.63 × 2000 = 1260 W</code>, trong <code>3600 s</code> cung cấp nhiệt lượng <code>Q<sub>ích</sub> = 1260 × 3600 = 4.536 × 10<sup>6</sup> J</code>. Thay vào biểu thức tìm <code>t₂</code>:</p><div class="math-block">t₂ = 20 + ${F("0.63 × 2000 × 3600", "30 × 4200")} = 20 + ${F("4536000", "126000")} = 20 + 36 = <b>56 °C</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên số hạng độ tăng nhiệt: <code>${F("(J/s) · s", "kg · [J/(kg·K)]")} = K</code> (độ tăng <code>36 K</code> bằng đúng <code>36 °C</code>, cộng vào <code>20 °C</code> cho <code>56 °C &lt; 100 °C</code> nên nước chưa sôi, giả thiết một pha hoàn toàn hợp lệ). <i>Bẫy cần tránh:</i> quên đổi <code>1.0 giờ = 3600 s</code> và <code>2.00 kW = 2000 W</code>, hoặc chỉ dừng lại ở độ tăng nhiệt độ <code>Δt = 36 °C</code> mà quên cộng nhiệt độ đầu vào <code>t₁ = 20 °C</code>!</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
        {
          type: 'short',
          points: 1.0,
          domain: 'wave',
          topicId: 105,
          subExam: 2,
          sourceTag: 'Physik-Wettbewerb Đức',
          unit: 'm',
          acceptedAnswers: ['510', '510.0'],
          tolerance: { value: 510, relTol: 0.005, absTol: 1 },
          placeholder: 'Nhập chiều dài đường ống thép (m)...',
          promptHtml: 'Một công nhân dùng búa gõ mạnh một nhát duy nhất vào một đầu của đường ống thép thẳng dài <code>L</code> đặt ngoài không khí. Người kỹ sư áp sát tai vào đầu kia của ống thép nghe thấy hai tiếng gõ tách biệt cách nhau khoảng thời gian <code>Δt = 1.40 s</code>. Biết tốc độ truyền âm trong không khí là <code>v₁ = 340 m/s</code> và tốc độ truyền âm trong thép là <code>v₂ = 5100 m/s</code>. Tính chiều dài <code>L</code> của đường ống thép (theo đơn vị <code>m</code>).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Tất cả đại lượng đã cho đồng bộ trong hệ SI: tốc độ âm trong không khí <code>v₁ = 340 m/s</code>, tốc độ âm trong thép <code>v₂ = 5100 m/s</code> (nhận xét nhanh tỉ số nguyên <code>${F("v₂", "v₁")} = ${F("5100", "340")} = 15</code>), hiệu thời gian đến của hai sóng âm là <code>Δt = 1.40 s</code> (lớn hơn ngưỡng phân biệt âm <code>0.10 s</code> của tai người nên nghe rõ hai tiếng rời nhau).</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Cùng xuất phát từ một nhát gõ và truyền trên cùng quãng đường <code>L</code>, sóng âm truyền trong thép nhanh hơn nên tới tai trước sau thời gian <code>t₂ = ${F("L", "v₂")}</code>, còn sóng âm truyền qua không khí tới tai sau thời gian <code>t₁ = ${F("L", "v₁")} &gt; t₂</code>:</p><div class="math-block">Δt = t₁ − t₂ = ${F("L", "v₁")} − ${F("L", "v₂")} = L · ${F("v₂ − v₁", "v₁ · v₂")} &nbsp;⇒&nbsp; L = ${F("Δt · v₁ · v₂", "v₂ − v₁")}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay <code>v₁ = 340 m/s</code>, <code>v₂ = 5100 m/s</code> và <code>Δt = 1.40 s</code> vào công thức giải <code>L</code>:</p><div class="math-block">L = ${F("1.40 × 340 × 5100", "5100 − 340")} = ${F("1.40 × 340 × 5100", "4760")} = ${F("1.40 × 5100", "14")} = 0.10 × 5100 = <b>510 m</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>${F("s · (m/s) · (m/s)", "m/s")} = m</code> (chuẩn xác). Thử lại trực tiếp: âm đi trong thép mất <code>t₂ = ${F("510", "5100")} = 0.10 s</code>, âm đi trong không khí mất <code>t₁ = ${F("510", "340")} = 1.50 s</code> ⇒ độ trễ <code>1.50 − 0.10 = 1.40 s</code> khớp tuyệt đối! <i>Bẫy cần tránh:</i> bỏ qua thời gian âm truyền trong thép (lấy xấp xỉ thô <code>L ≈ v₁ · Δt = 340 × 1.40 = 476 m</code> làm sai lệch mất <code>34 m</code>), hoặc nhầm công thức thành <code>(v₂ − v₁) · Δt</code>!</p>`
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 4 (CẤP 2 · LỚP 8–9): TUYỂN SINH VÀO LỚP 10 CHUYÊN VẬT LÍ
       ====================================================================== */
    {
      id: 'phys_exam_04',
      level: 2,
      sourceBadge: 'Vào 10 Chuyên Lý',
      title: 'Đề Thi Số 4 (Cấp 2): Tuyển Sinh Vào Lớp 10 Chuyên Vật Lí KHTN – ĐHSP – PTNK',
      subtitle: 'Góc giới hạn phản xạ toàn phần, cảm ứng từ vòng dây Lenz, sơ đồ đo điện trở lớn, mạch cầu điện trở, thấu kính hội tụ, pa-lăng ròng rọc, nhiệt nóng chảy nước đá và biến trở định mức đèn.',
      description: 'Bao quát 6 chuyên đề cốt lõi thi vào 10 Chuyên Vật lí: Hệ ròng rọc pa-lăng, Nhiệt chuyển pha nước đá, Công suất cực đại biến trở – Mạch cầu, Khúc xạ – Thấu kính và Đo điện trở.',
      durationMinutes: 60,
      questions: [
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 204,
          subExam: 1,
          sourceTag: 'HSG Tỉnh Lớp 9',
          promptHtml: 'Chiếu một chùm tia sáng hẹp truyền từ khối thủy tinh trong suốt có chiết suất <code>n₁ = 1.50</code> ra ngoài không khí có chiết suất <code>n₂ = 1.00</code>. Giá trị sin của góc giới hạn phản xạ toàn phần <code>sin i<sub>gh</sub></code> ở mặt phân cách này là:',
          options: [
            { key: 'A', html: '<code>1/2</code>' },
            { key: 'B', html: '<code>2/3</code>' },
            { key: 'C', html: '<code>3/4</code>' },
            { key: 'D', html: '<code>√2 / 2</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Ánh sáng truyền từ môi trường chiết quang hơn (thủy tinh <code>n₁ = 1.50</code>) sang môi trường chiết quang kém hơn (không khí <code>n₂ = 1.00 &lt; n₁</code>) nên tia khúc xạ lệch xa pháp tuyến hơn tia tới (<code>r &gt; i</code>). Theo định luật khúc xạ ánh sáng Snell <code>n₁ · sin i = n₂ · sin r</code>, trạng thái giới hạn bắt đầu xảy ra phản xạ toàn phần ứng với góc khúc xạ đạt tới mặt phân cách <code>r = 90°</code> (<code>sin 90° = 1</code>):</p><div class="math-block">n₁ · sin i<sub>gh</sub> = n₂ · sin 90° &nbsp;⇒&nbsp; sin i<sub>gh</sub> = ${F('n₂', 'n₁')} = ${F('1.00', '1.50')} = <b>${F('2', '3')}</b> &nbsp;(i<sub>gh</sub> ≈ 41.81°)</div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>${F('1', '2')}</code> (ứng với <code>i<sub>gh</sub> = 30°</code>) chỉ xảy ra đối với chất có chiết suất rất lớn <code>n₁ = 2.00</code> (như thủy tinh flint nặng), không đúng với <code>n₁ = 1.50</code>.</li><li><b>Phương án B [ĐÚNG]:</b> Lập chuẩn tỉ số chiết suất môi trường khúc xạ chia cho chiết suất môi trường tới <code>${F('n₂', 'n₁')} = ${F('1.00', '1.50')} = ${F('2', '3')}</code> (đảm bảo <code>sin i<sub>gh</sub> ≤ 1</code>).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>${F('3', '4')}</code> là sin góc giới hạn của <b>nước</b> ra không khí (<code>n<sub>nước</sub> = ${F('4', '3')} ≈ 1.33</code>), không phải của thủy tinh <code>n₁ = 1.50 = ${F('3', '2')}</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>${F('√2', '2')}</code> ứng với góc giới hạn <code>45°</code> (chiết suất <code>n₁ = √2 ≈ 1.414</code>), thường bị học sinh nhớ nhầm từ lăng kính phản xạ toàn phần vuông cân mà không tính tỉ số cụ thể.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'elec',
          topicId: 205,
          subExam: 2,
          sourceTag: 'Chuyên Phan Bội Châu – Lam Sơn',
          promptHtml: 'Một vòng dây đồng kín, nhẹ được treo tự do bằng sợi chỉ mảnh trong mặt phẳng thẳng đứng. Khi đưa cực Bắc (<code>N</code>) của một thanh nam châm thẳng tiến nhanh theo phương ngang lại gần mặt vòng dây thì hiện tượng nào sau đây xảy ra?',
          options: [
            { key: 'A', html: 'Trong vòng dây xuất hiện dòng cảm ứng tạo ra mặt cực Bắc hướng về phía nam châm và vòng dây bị đẩy lùi ra xa.' },
            { key: 'B', html: 'Trong vòng dây xuất hiện dòng cảm ứng tạo ra mặt cực Nam hướng về phía nam châm và vòng dây bị hút lại gần.' },
            { key: 'C', html: 'Vòng dây đồng không có từ tính như sắt nên đứng yên hoàn toàn, không có dòng điện cảm ứng.' },
            { key: 'D', html: 'Vòng dây chỉ quay tại chỗ quanh trục thẳng đứng mà không bị đẩy hay hút.' }
          ],
          correctOption: 'A',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Đồng là kim loại dẫn điện tốt có mật độ êlectron tự do cao và vòng dây được nối kín. Khi đưa cực Bắc (<code>N</code>) của thanh nam châm tiến lại gần mặt vòng dây, các đường sức từ đi ra từ cực Bắc xuyên qua diện tích <code>S</code> của vòng dây ngày càng dày đặc, làm từ thông <code>Φ</code> gửi qua vòng dây tăng nhanh (<code>${F('ΔΦ', 'Δt')} &gt; 0</code>). Theo định luật cảm ứng điện từ Faraday – Lenz, dòng điện cảm ứng <code>i<sub>c</sub></code> xuất hiện trong vòng dây phải sinh ra từ trường cảm ứng <code>B<sub>c</sub></code> <b>chống lại nguyên nhân sinh ra nó</b>:</p><div class="math-block">e<sub>c</sub> = −${F('ΔΦ', 'Δt')} &nbsp;⇒&nbsp; B<sub>c</sub> ↑↓ B<sub>nam châm</sub> &nbsp;(khi ΔΦ &gt; 0) &nbsp;⇒&nbsp; Mặt đối diện là cực Bắc (N) ⇒ Đẩy nhau!</div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Để chống lại sự tăng từ thông và sự tiến lại gần của cực Bắc <code>N</code>, mặt vòng dây quay về phía nam châm trở thành mặt Bắc (dòng điện cảm ứng chạy ngược chiều kim đồng hồ khi nhìn vào mặt đó), tạo lực từ đẩy vòng dây lùi ra xa.</li><li><b>Phương án B [SAI]:</b> Trái ngược hoàn toàn với định luật Lenz và định luật bảo toàn năng lượng (chỉ khi <i>rút cực Bắc ra xa</i> làm từ thông giảm thì mặt đối diện mới trở thành cực Nam để hút giữ nam châm lại!).</li><li><b>Phương án C [SAI]:</b> Nhầm lẫn giữa <i>tương tác từ hóa sắt từ tĩnh</i> (đồng đứng yên cạnh nam châm đứng yên thì không bị hút như sắt) với <i>tương tác điện từ cảm ứng động</i> (mọi vật dẫn kín khi có từ thông biến thiên đều xuất hiện dòng điện cảm ứng và chịu lực Ampère!).</li><li><b>Phương án D [SAI]:</b> Trục của nam châm vuông góc đối xứng với mặt vòng dây nên tổng mô-men quay quanh trục thẳng đứng bằng không, còn hợp lực từ hướng dọc theo trục nam châm đẩy tịnh tiến vòng dây lùi ra xa.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'exp',
          topicId: 206,
          subExam: 2,
          sourceTag: 'Thực Hành Chuyên Lý 9',
          promptHtml: 'Cần đo giá trị một điện trở mẫu rất lớn <code>Rₓ ≈ 50 kΩ</code> bằng vôn kế có điện trở nội <code>R<sub>V</sub> = 100 kΩ</code> và ampe kế có điện trở nội <code>R<sub>A</sub> = 2.0 Ω</code>. Để phép đo gián tiếp <code>R<sub>đo</sub> = U / I</code> có sai số hệ thống nhỏ nhất, ta phải chọn sơ đồ mắc nào và kết quả thu được lệch thế nào so với <code>Rₓ</code>?',
          options: [
            { key: 'A', html: 'Mắc vôn kế song song sát <code>Rₓ</code> (ampe kế mắc ngoài); <code>R<sub>đo</sub></code> nhỏ hơn rất nhẹ so với <code>Rₓ</code>.' },
            { key: 'B', html: 'Mắc vôn kế song song sát <code>Rₓ</code> (ampe kế mắc ngoài); <code>R<sub>đo</sub></code> lớn hơn <code>Rₓ</code> đúng <code>2.0 Ω</code>.' },
            { key: 'C', html: 'Mắc ampe kế nối tiếp sát <code>Rₓ</code> (ampe kế mắc trong); <code>R<sub>đo</sub> = Rₓ + R<sub>A</sub></code> lớn hơn rất nhẹ so với <code>Rₓ</code> (sai số chỉ cỡ <code>0.004%</code>).' },
            { key: 'D', html: 'Hai cách mắc trong và mắc ngoài đều cho cùng một sai số hệ thống như nhau.' }
          ],
          correctOption: 'C',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Tiêu chuẩn vàng chọn sơ đồ đo điện trở bằng vôn kế – ampe kế là so sánh <code>Rₓ</code> với trung bình nhân điện trở nội của hai dụng cụ <code>√(R<sub>A</sub> · R<sub>V</sub>) = √(2.0 × 100000) ≈ 447 Ω</code>. Vì <code>Rₓ = 50000 Ω ≫ 447 Ω</code> ("điện trở lớn mắc trong"), ta bắt buộc chọn sơ đồ <b>ampe kế mắc nối tiếp sát <code>Rₓ</code></b> (ampe kế đo chuẩn 100% dòng qua <code>Rₓ</code>, còn vôn kế mắc bao ngoài cả hai):</p><div class="math-block">R<sub>đo,trong</sub> = ${F('U', 'I')} = Rₓ + R<sub>A</sub> = 50000 + 2.0 = 50002 Ω &nbsp;&nbsp;(δ<sub>trong</sub> = ${F('R<sub>A</sub>', 'Rₓ')} = ${F('2.0', '50000')} = <b>0.004%</b>)</div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Nếu mắc vôn kế song song sát <code>Rₓ</code> (ampe kế mắc ngoài), do <code>Rₓ = 50 kΩ</code> cùng bậc độ lớn với <code>R<sub>V</sub> = 100 kΩ</code> nên vôn kế rẽ mất tới <code>${F('1', '3')}</code> tổng dòng điện, làm <code>R<sub>đo,ngoài</sub> = ${F('Rₓ · R<sub>V</sub>', 'Rₓ + R<sub>V</sub>')} = ${F('50 × 100', '150')} = 33.33 kΩ</code> — lệch <b>rất mạnh</b> (sai số hệ thống tới <code>33.3%</code> chứ không hề "rất nhẹ"!).</li><li><b>Phương án B [SAI]:</b> Vừa chọn sai sơ đồ cho điện trở lớn, vừa giải thích ngược chiều sai lệch (sơ đồ mắc ngoài luôn cho <code>R<sub>đo</sub> &lt; Rₓ</code> do dòng <code>I</code> bị cộng thêm dòng rò qua vôn kế, còn <code>Rₓ + 2.0 Ω</code> là công thức của sơ đồ mắc trong).</li><li><b>Phương án C [ĐÚNG]:</b> Chọn đúng sơ đồ ampe kế mắc trong cho điện trở lớn; điện áp vôn kế chỉ dư thêm <code>I · R<sub>A</sub></code> rất nhỏ nên <code>R<sub>đo</sub> = Rₓ + R<sub>A</sub></code> lớn hơn nhẹ với sai số tỉ đối chỉ <code>0.004%</code>.</li><li><b>Phương án D [SAI]:</b> Hai sơ đồ có sai số hệ thống chênh lệch nhau hơn <code>8000</code> lần (<code>0.004%</code> so với <code>33.3%</code>); chúng chỉ có sai số xấp xỉ nhau khi <code>Rₓ ≈ √(R<sub>A</sub> · R<sub>V</sub>)</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'elec',
          topicId: 203,
          subExam: 1,
          sourceTag: 'Mạch Cầu Điện Trở Kinh Điển',
          promptHtml: 'Cho mạch cầu điện trở nối vào hiệu điện thế không đổi <code>U<sub>AB</sub> = 15 V</code> (<code>V<sub>A</sub> &gt; V<sub>B</sub></code>): nhánh trên từ <code>A</code> qua <code>M</code> tới <code>B</code> gồm <code>R₁ = 6 Ω</code> (nối <code>A–M</code>) và <code>R₃ = 12 Ω</code> (nối <code>M–B</code>); nhánh dưới từ <code>A</code> qua <code>N</code> tới <code>B</code> gồm <code>R₂ = 3 Ω</code> (nối <code>A–N</code>) và biến trở <code>R₄</code> (nối <code>N–B</code>). Giữa <code>M</code> và <code>N</code> mắc một Ampe kế lý tưởng có điện trở không đáng kể (<code>R<sub>A</sub> = 0</code>). Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Khi điều chỉnh biến trở tới giá trị <code>R₄ = 6 Ω</code>, mạch cầu cân bằng nên số chỉ của Ampe kế bằng <code>0 A</code>.', isTrue: true },
            { html: 'Khi <code>R₄ = 6 Ω</code>, điện trở tương đương của toàn mạch <code>R<sub>AB</sub></code> bằng <code>6.0 Ω</code>.', isTrue: true },
            { html: 'Khi giảm biến trở xuống <code>R₄ = 4 Ω</code>, điện trở tương đương của toàn mạch giảm xuống còn <code>5.0 Ω</code>.', isTrue: true },
            { html: 'Khi <code>R₄ = 4 Ω</code>, dòng điện chạy qua Ampe kế có chiều từ <code>N</code> sang <code>M</code> với cường độ <code>0.25 A</code>.', isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Vì Ampe kế mắc giữa hai nút <code>M</code> và <code>N</code> là Ampe kế lý tưởng (<code>R<sub>A</sub> = 0</code>) nên hai nút <code>M</code> và <code>N</code> luôn đẳng thế (<code>V<sub>M</sub> = V<sub>N</sub></code>), cho phép chập trực tiếp <code>M ≡ N</code> để biến mạch cầu thành cấu trúc nối tiếp hai cụm song song <code>(R₁ ∥ R₂) nt (R₃ ∥ R₄)</code> với mọi giá trị của <code>R₄</code>:</p><div class="math-block">R<sub>AB</sub> = ${F('R₁ · R₂', 'R₁ + R₂')} + ${F('R₃ · R₄', 'R₃ + R₄')}, &nbsp;&nbsp;&nbsp; I<sub>MN</sub> = I₁ − I₃ = I₄ − I₂</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Khi <code>R₄ = 6 Ω</code>, tích các điện trở đối diện trong tứ giác cầu thỏa mãn điều kiện cân bằng Wheatstone: <code>R₁ · R₄ = 6 × 6 = 36</code> và <code>R₂ · R₃ = 3 × 12 = 36</code>. Do tỉ lệ phân áp trên hai nhánh hoàn toàn bằng nhau nên không có dòng điện chuyển ngang qua nhánh cầu <code>MN</code>, số chỉ Ampe kế bằng <code>0 A</code>.</li><li><b>b) [ĐÚNG]:</b> Khi <code>R₄ = 6 Ω</code> (cầu cân bằng), ta có thể bỏ nhánh <code>MN</code>: <code>R<sub>AB</sub> = (R₁ + R₃) ∥ (R₂ + R₄) = 18 ∥ 9 = ${F('18 × 9', '18 + 9')} = 6.0 Ω</code> (hoặc tính theo sơ đồ chập <code>M ≡ N</code>: <code>(6 ∥ 3) + (12 ∥ 6) = 2.0 + 4.0 = 6.0 Ω</code>, hai cách cho cùng đáp số).</li><li><b>c) [ĐÚNG]:</b> Khi giảm biến trở xuống <code>R₄ = 4 Ω</code>, chập <code>M ≡ N</code> qua Ampe kế lý tưởng cho: cụm trái <code>R<sub>AM</sub> = ${F('6 × 3', '6 + 3')} = 2.0 Ω</code>, cụm phải <code>R<sub>MB</sub> = ${F('12 × 4', '12 + 4')} = 3.0 Ω</code> ⇒ tổng trở toàn mạch giảm xuống còn <code>R<sub>AB</sub> = 2.0 + 3.0 = 5.0 Ω</code>.</li><li><b>d) [SAI]:</b> Khi <code>R₄ = 4 Ω</code>, dòng mạch chính là <code>I = ${F('U<sub>AB</sub>', 'R<sub>AB</sub>')} = ${F('15', '5.0')} = 3.0 A</code>. Hiệu điện thế trên hai cụm lần lượt là <code>U<sub>AM</sub> = 3.0 × 2.0 = 6.0 V</code> và <code>U<sub>MB</sub> = 3.0 × 3.0 = 9.0 V</code>. Suy ra dòng qua <code>R₁</code> là <code>I₁ = ${F('6.0', '6')} = 1.00 A</code>, còn dòng đi tiếp qua <code>R₃</code> chỉ là <code>I₃ = ${F('9.0', '12')} = 0.75 A</code>. Áp dụng định luật bảo toàn dòng điện tại nút <code>M</code>: phần dòng dư <code>I<sub>A</sub> = I₁ − I₃ = 1.00 − 0.75 = 0.25 A</code> bắt buộc phải chảy theo chiều <b>từ <code>M</code> sang <code>N</code></b> (khớp tại nút <code>N</code>: <code>I₂ + 0.25 = ${F('6.0', '3')} + 0.25 = 2.25 A = ${F('9.0', '4')} = I₄</code>), chứ không phải từ <code>N</code> sang <code>M</code>!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'opt',
          topicId: 204,
          subExam: 3,
          sourceTag: 'Quang Hình Thấu Kính Chuyên Lý',
          promptHtml: 'Một thấu kính hội tụ mỏng có tiêu cự <code>f = 15 cm</code>. Đặt một vật sáng phẳng nhỏ <code>AB</code> cao <code>4.0 cm</code> vuông góc với trục chính (<code>A</code> nằm trên trục chính) và cách thấu kính một khoảng <code>d</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Khi đặt vật tại <code>d = 30 cm</code>, thấu kính cho ảnh thật ngược chiều vật, cách thấu kính <code>30 cm</code> và cao đúng <code>4.0 cm</code>.', isTrue: true },
            { html: 'Khi đặt vật tại <code>d = 10 cm</code>, thấu kính cho ảnh ảo cùng chiều vật, cách thấu kính <code>30 cm</code> và cao <code>12.0 cm</code>.', isTrue: true },
            { html: 'Khoảng cách ngắn nhất giữa một vật thật và ảnh thật của nó tạo bởi thấu kính này là <code>45 cm</code>.', isTrue: false },
            { html: 'Khi đang thu được ảnh thật rõ nét trên màn ở <code>d = 30 cm</code>, nếu dùng tấm bìa đen che kín nửa trên của thấu kính thì ảnh trên màn bị mất đi một nửa chiều cao.', isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Với thấu kính hội tụ mỏng tiêu cự <code>f = +15 cm</code> và vật sáng cao <code>h = AB = 4.0 cm</code> đặt cách quang tâm khoảng <code>d &gt; 0</code>, vị trí ảnh đại số <code>d'</code> và số phóng đại đại số <code>k</code> tuân theo hệ công thức Gauss:</p><div class="math-block">${F('1', 'f')} = ${F('1', 'd')} + ${F('1', "d'")} &nbsp;⇒&nbsp; d' = ${F('d · f', 'd − f')}, &nbsp;&nbsp;&nbsp; k = −${F("d'", 'd')}, &nbsp;&nbsp;&nbsp; h' = |k| · h</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Thay <code>d = 30 cm = 2f</code> vào công thức thấu kính: <code>d' = ${F('30 × 15', '30 − 15')} = +30 cm &gt; 0</code> (ảnh thật hứng được trên màn, cách thấu kính <code>30 cm</code>). Số phóng đại <code>k = −${F('30', '30')} = −1 &lt; 0</code> nên ảnh ngược chiều vật và cao bằng vật: <code>A'B' = |−1| × 4.0 = 4.0 cm</code>.</li><li><b>b) [ĐÚNG]:</b> Thay <code>d = 10 cm &lt; f</code>: <code>d' = ${F('10 × 15', '10 − 15')} = ${F('150', '−5')} = −30 cm &lt; 0</code> (ảnh ảo nằm trước thấu kính, cách thấu kính <code>|d'| = 30 cm</code>). Số phóng đại <code>k = −${F('−30', '10')} = +3 &gt; 0</code> nên ảnh ảo cùng chiều vật và cao <code>A'B' = 3 × 4.0 = 12.0 cm</code>.</li><li><b>c) [SAI]:</b> Điều kiện để vật thật cho ảnh thật là <code>d &gt; f</code>. Đặt <code>d = f + x</code> (với <code>x &gt; 0</code>) thì <code>d' = ${F('f(f + x)', 'x')} = f + ${F('f²', 'x')}</code>. Khoảng cách giữa vật thật và ảnh thật là <code>L = d + d' = 2f + (x + ${F('f²', 'x')}) ≥ 2f + 2√(x · ${F('f²', 'x')}) = 4f</code> (theo BĐT Cauchy, dấu bằng xảy ra tại <code>x = f ⇔ d = d' = 2f = 30 cm</code>). Vậy khoảng cách ngắn nhất phải là <code>L<sub>min</sub> = 4f = 4 × 15 = <b>60 cm</b></code> (chứ không phải <code>45 cm</code>!).</li><li><b>d) [SAI]:</b> Đây là bẫy bản chất sự tạo ảnh quang hình: từ <i>bất kỳ điểm sáng nào</i> trên vật <code>AB</code> cũng phát ra chùm sáng hình nón chiếu trùm lên toàn bộ diện tích mặt thấu kính. Khi che kín nửa trên của thấu kính, chùm tia đi qua nửa dưới vẫn khúc xạ và hội tụ đầy đủ để tái tạo <b>trọn vẹn 100% hình dạng và chiều cao <code>4.0 cm</code></b> của ảnh trên màn, chỉ có năng lượng sáng truyền qua giảm đi một nửa làm ảnh mờ/tối hơn!</li></ul>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 201,
          subExam: 1,
          sourceTag: 'Chuyên KHTN Hà Nội',
          unit: 'N',
          acceptedAnswers: ['300', '300.0'],
          tolerance: { value: 300, relTol: 0.005, absTol: 1 },
          placeholder: 'Nhập lực kéo dây F...',
          promptHtml: 'Dùng một hệ pa-lăng lý tưởng gồm <code>2</code> ròng rọc động và <code>2</code> ròng rọc cố định (có <code>4</code> nhánh dây song song cùng treo khối ròng rọc động; bỏ qua khối lượng các ròng rọc, dây nối và ma sát) để kéo đều một kiện hàng khối lượng <code>M = 120 kg</code> đi lên thẳng đứng. Lấy <code>g = 10 m/s²</code>. Tính lực kéo <code>F</code> cần tác dụng vào đầu dây tự do (theo đơn vị N).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Khối lượng kiện hàng <code>M = 120 kg</code>, gia tốc trọng trường <code>g = 10 m/s²</code> ⇒ trọng lượng kiện hàng cần nâng thẳng đứng là <code>P = M · g = 120 × 10 = 1200 N</code>. Hệ pa-lăng lý tưởng (bỏ qua ma sát, khối lượng dây và khối lượng ròng rọc) có <code>n = 4</code> nhánh dây song song trực tiếp treo cụm <code>2</code> ròng rọc động, còn <code>2</code> ròng rọc cố định chỉ có tác dụng đổi hướng lực kéo.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Vì sợi dây mảnh nhẹ vắt liên tục qua các ròng rọc không ma sát nên lực căng dây <code>T</code> ở mọi điểm dọc sợi dây đều bằng độ lớn lực kéo <code>F</code> ở đầu dây tự do (<code>T = F</code>). Khi kéo kiện hàng đi lên thẳng đứng đều (gia tốc <code>a = 0</code>), hợp lực theo phương thẳng đứng tác dụng lên hệ cụm ròng rọc động và vật nặng bằng không:</p><div class="math-block">n · T = P = M · g &nbsp;⇔&nbsp; 4 · F = M · g</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Chia hai vế cho số nhánh dây chịu tải <code>n = 4</code> và thay <code>M = 120 kg</code>, <code>g = 10 m/s²</code>:</p><div class="math-block">F = ${F('M · g', '4')} = ${F('120 × 10', '4')} = ${F('1200', '4')} = <b>300 N</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>kg · (m/s²) = N</code> (số nhánh dây <code>4</code> không thứ nguyên). Đối chiếu bằng <i>Định luật về công</i> cho máy cơ đơn giản lý tưởng: khi vật nâng lên đoạn <code>h</code> thì mỗi nhánh trong <code>4</code> nhánh dây treo cụm động ngắn đi <code>h</code>, buộc đầu dây tự do phải rút đi quãng đường <code>s = 4h</code> ⇒ <code>F · (4h) = P · h ⇒ F = ${F('P', '4')} = 300 N</code> (lợi <code>4</code> lần về lực thì thiệt <code>4</code> lần về đường đi). <i>Bẫy cần tránh:</i> cộng cả <code>2</code> ròng rọc cố định vào số lần giảm lực (chia cho <code>8</code> ra <code>150 N</code>) hoặc nhầm <code>2</code> ròng rọc động mắc độc lập lũy thừa <code>2²</code> với <code>2</code> ròng rọc động nhưng đếm sai số nhánh dây.</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
        {
          type: 'short',
          points: 1.0,
          domain: 'thermo',
          topicId: 202,
          subExam: 1,
          sourceTag: 'Chuyên ĐHSP & PTNK',
          unit: '°C',
          acceptedAnswers: ['12', '12.0'],
          tolerance: { value: 12, relTol: 0.005, absTol: 0.1 },
          placeholder: 'Nhập nhiệt độ cân bằng cuối...',
          promptHtml: 'Thả một thỏi nước đá tinh khiết có khối lượng <code>m₁ = 0.20 kg</code> đang ở nhiệt độ <code>0 °C</code> vào một bình nhiệt lượng kế cách nhiệt lý tưởng chứa <code>m₂ = 0.80 kg</code> nước ở nhiệt độ <code>35 °C</code>. Biết nhiệt nóng chảy riêng của nước đá là <code>λ = 3.36 × 10⁵ J/kg</code> và nhiệt dung riêng của nước là <code>c = 4200 J/(kg·K)</code>. Tính nhiệt độ của hệ khi đạt trạng thái cân bằng nhiệt (theo đơn vị °C).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Mọi thông số đã chuẩn SI: khối lượng nước đá ở <code>t₁ = 0 °C</code> là <code>m₁ = 0.20 kg</code>, khối lượng nước nóng ở <code>t₂ = 35 °C</code> là <code>m₂ = 0.80 kg</code>, nhiệt nóng chảy riêng <code>λ = 3.36 × 10<sup>5</sup> J/kg</code>, nhiệt dung riêng của nước lỏng <code>c = 4200 J/(kg·K)</code>. Trước khi lập phương trình cân bằng nhiệt có chuyển pha, ta bắt buộc phải kiểm tra xem nước đá có tan hết hay không!</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> So sánh nhiệt lượng cần để làm nóng chảy hoàn toàn khối đá ở <code>0 °C</code> là <code>Q<sub>tan</sub> = m₁ · λ = 0.20 × 3.36 × 10<sup>5</sup> = 67200 J</code> với nhiệt lượng tối đa nước nóng có thể tỏa ra khi hạ về <code>0 °C</code> là <code>Q<sub>max</sub> = m₂ · c · (35 − 0) = 0.80 × 4200 × 35 = 117600 J</code>. Vì <code>Q<sub>max</sub> &gt; Q<sub>tan</sub></code> nên <b>nước đá tan hoàn toàn</b> thành nước ở <code>0 °C</code> rồi tiếp tục tăng lên nhiệt độ cân bằng <code>t (0 °C &lt; t &lt; 35 °C)</code>:</p><div class="math-block">m₁ · λ + m₁ · c · (t − 0) = m₂ · c · (t₂ − t)</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Chuyển hạng tử chứa <code>t</code> sang một vế để gộp tổng khối lượng nước lỏng sau khi tan <code>(m₁ + m₂) = 1.00 kg</code> rồi thay số tường minh:</p><div class="math-block">(m₁ + m₂) · c · t = m₂ · c · t₂ − m₁ · λ &nbsp;⇒&nbsp; t = ${F('117600 − 67200', '(0.20 + 0.80) × 4200')} = ${F('50400', '4200')} = <b>12 °C</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>${F('J', 'kg · [J/(kg·K)]')} = K</code> (độ tăng trên thang Kelvin tính từ mốc <code>0 °C</code> chính là <code>°C</code>). Thử lại: tổng nhiệt thu <code>67200 + 0.20 × 4200 × 12 = 67200 + 10080 = 77280 J</code>; nhiệt tỏa của nước nóng <code>0.80 × 4200 × (35 − 12) = 3360 × 23 = 77280 J</code> (khớp <code>100%</code>). <i>Bẫy cần tránh:</i> quên hạng tử ẩn nhiệt nóng chảy <code>m₁λ</code> (tính ra <code>28 °C</code>), hoặc quên cộng khối lượng nước vừa tan từ đá <code>m₁ = 0.20 kg</code> vào giai đoạn tăng nhiệt từ <code>0 °C</code> lên <code>t</code> (chia nhầm cho <code>0.80 × 4200</code> ra <code>15 °C</code>).</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
        {
          type: 'short',
          points: 1.0,
          domain: 'elec',
          topicId: 203,
          subExam: 2,
          sourceTag: 'Chuyên Hà Nội – Amsterdam',
          unit: 'W',
          acceptedAnswers: ['12', '12.0'],
          tolerance: { value: 12, relTol: 0.005, absTol: 0.1 },
          placeholder: 'Nhập công suất cực đại Pₘₐₓ...',
          promptHtml: 'Đặt hiệu điện thế không đổi <code>U = 12 V</code> vào hai đầu đoạn mạch mắc nối tiếp gồm điện trở định mức bảo vệ <code>R₀ = 3.0 Ω</code> và một biến trở con chạy có điện trở <code>Rₓ</code> thay đổi được từ <code>0</code> đến <code>20 Ω</code>. Điều chỉnh <code>Rₓ</code> để công suất tỏa nhiệt trên biến trở đạt giá trị cực đại <code>P<sub>max</sub></code>. Tính giá trị <code>P<sub>max</sub></code> (theo đơn vị W).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Hiệu điện thế nguồn không đổi <code>U = 12 V</code>, điện trở bảo vệ mắc nối tiếp <code>R₀ = 3.0 Ω</code>, dải điều chỉnh của biến trở <code>0 ≤ Rₓ ≤ 20 Ω</code> (mọi đại lượng đều ở đơn vị chuẩn SI: <code>V, Ω, A, W</code>). Theo định luật Ohm cho đoạn mạch nối tiếp, cường độ dòng điện chạy trong mạch khi <code>Rₓ &gt; 0</code> là <code>I = ${F('U', 'R₀ + Rₓ')}</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Công suất tỏa nhiệt Joule – Lenz trên riêng phần biến trở <code>Rₓ</code> được biểu diễn theo <code>Rₓ</code> rồi chia cả tử và mẫu cho <code>Rₓ &gt; 0</code> để đưa biến số vào mẫu thức:</p><div class="math-block">Pₓ = I² · Rₓ = ${F('U² · Rₓ', '(R₀ + Rₓ)²')} = ${F('U²', `(√Rₓ + ${F('R₀', '√Rₓ')})²`)}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Áp dụng bất đẳng thức AM – GM (Cauchy) cho hai số dương ở mẫu số: <code>√Rₓ + ${F('R₀', '√Rₓ')} ≥ 2√R₀</code>, nên mẫu số <code>≥ 4R₀</code>. Dấu bằng (ứng với <code>Pₓ</code> đạt cực đại) xảy ra khi <code>√Rₓ = ${F('R₀', '√Rₓ')} ⇔ Rₓ = R₀ = 3.0 Ω</code> (thỏa mãn điều kiện thuộc đoạn cho phép <code>[0; 20] Ω</code>!):</p><div class="math-block">P<sub>max</sub> = ${F('U²', '4 · R₀')} = ${F('12²', '4 × 3.0')} = ${F('144', '12')} = <b>12 W</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>${F('V²', 'Ω')} = V · (${F('V', 'Ω')}) = V · A = W</code> (đúng). Thử lại trực tiếp tại <code>Rₓ = 3.0 Ω</code>: dòng điện mạch là <code>I = ${F('12', '3.0 + 3.0')} = 2.0 A</code> ⇒ <code>Pₓ = 2.0² × 3.0 = 12 W</code>; nếu thử lệch đi tại <code>Rₓ = 1.0 Ω</code> thì <code>Pₓ = (${F('12', '4')})² × 1 = 9 W &lt; 12 W</code>, tại <code>Rₓ = 9.0 Ω</code> thì <code>Pₓ = (${F('12', '12')})² × 9 = 9 W &lt; 12 W</code>. <i>Bẫy cần tránh:</i> quên hệ số <code>4</code> ở mẫu số (tính nhầm <code>${F('U²', 'R₀')} = 48 W</code> hoặc <code>${F('U²', '2R₀')} = 24 W</code>), hoặc trong bài toán biến trở bị giới hạn dải <code>[R₁; R₂]</code> không chứa <code>R₀</code> mà vẫn áp dụng máy móc công thức đỉnh Cauchy.</p>`
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 5 (CẤP 2 · LỚP 8–9): OLYMPIAD KHOA HỌC TRẺ QUỐC TẾ IJSO & SJPO
       ====================================================================== */
    {
      id: 'phys_exam_05',
      level: 2,
      sourceBadge: 'IJSO & SJPO Quốc Tế',
      title: 'Đề Thi Số 5 (Cấp 2): Olympiad Khoa Học Trẻ Quốc Tế IJSO & SJPO Singapore',
      subtitle: 'Kính sửa tật cận thị, cân bằng thanh dẫn từ trường Ampère, ròng rọc lệch khối lượng, pha trộn hơi nước ngưng tụ 100 °C, hộp đen điện trở, công suất tời điện và nguồn tương đương.',
      description: 'Phong cách ra đề tích hợp hiện đại của IJSO và Singapore Junior Physics Olympiad: Hiệu suất cơ – điện, Ngưng tụ hơi nước, Hộp đen Thevenin, Quang học mắt và Lực từ.',
      durationMinutes: 60,
      questions: [
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 204,
          subExam: 4,
          sourceTag: 'IJSO Biophysics Optics',
          promptHtml: 'Một học sinh bị tật cận thị có điểm cực viễn <code>C<sub>V</sub></code> cách mắt chỉ <code>50 cm</code>. Để nhìn rõ các vật ở rất xa (vô cực) mà mắt không phải điều tiết (coi kính đeo sát mắt), học sinh này cần đeo kính thuộc loại nào và có độ tụ <code>D = 1 / f</code> bằng bao nhiêu đi-ốp (<code>dp</code>)?',
          options: [
            { key: 'A', html: 'Thấu kính phân kỳ, độ tụ <code>D = −2.0 dp</code>' },
            { key: 'B', html: 'Thấu kính hội tụ, độ tụ <code>D = +2.0 dp</code>' },
            { key: 'C', html: 'Thấu kính phân kỳ, độ tụ <code>D = −0.5 dp</code>' },
            { key: 'D', html: 'Thấu kính phân kỳ, độ tụ <code>D = −5.0 dp</code>' }
          ],
          correctOption: 'A',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Mắt cận thị có độ tụ lớn hơn bình thường nên khi không điều tiết chỉ nhìn rõ được vật xa nhất nằm tại điểm cực viễn <code>C<sub>V</sub></code> cách mắt <code>OC<sub>V</sub> = 50 cm = 0.50 m</code>. Muốn nhìn rõ vật ở vô cực (<code>d → ∞</code>) mà mắt không phải điều tiết, kính đeo sát mắt phải tạo ra <b>ảnh ảo</b> của vật ở vô cực nằm trùng đúng vào điểm cực viễn <code>C<sub>V</sub></code> trước kính (<code>d' = −OC<sub>V</sub> = −0.50 m</code>). Lưu ý bắt buộc phải đổi tiêu cự <code>f</code> sang đơn vị chuẩn <b>mét (<code>m</code>)</b> khi tính độ tụ theo đi-ốp (<code>1 dp = 1 m<sup>−1</sup></code>):</p><div class="math-block">${F('1', 'f')} = ${F('1', '∞')} + ${F('1', '−OC<sub>V</sub>')} &nbsp;⇒&nbsp; f = −OC<sub>V</sub> = −0.50 m &lt; 0 &nbsp;⇒&nbsp; D = ${F('1', 'f')} = ${F('1', '−0.50')} = <b>−2.0 dp</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Tiêu cự âm <code>f = −0.50 m &lt; 0</code> xác nhận thấu kính sửa tật cận thị là <b>thấu kính phân kỳ</b> với độ tụ <code>D = −2.0 dp</code>.</li><li><b>Phương án B [SAI]:</b> Thấu kính hội tụ có độ tụ dương (<code>D = +2.0 dp</code>) dùng để khắc phục tật <i>viễn thị / lão thị</i>; nếu đeo vào mắt cận thị sẽ làm chùm tia hội tụ càng sớm trước võng mạc khiến ảnh ở xa càng nhòe hơn!</li><li><b>Phương án C [SAI]:</b> Giá trị <code>−0.5 dp</code> mắc lỗi đồng nhất trực tiếp độ tụ <code>D</code> với tiêu cự <code>f = −0.50 m</code> mà quên lấy phép nghịch đảo <code>D = ${F('1', 'f')}</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>−5.0 dp</code> ứng với điểm cực viễn chỉ cách mắt <code>20 cm</code> (<code>0.20 m</code>), do chia nhầm <code>${F('1', '0.50')}</code> hoặc đổi sai đơn vị xentimét sang mét.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'elec',
          topicId: 205,
          subExam: 1,
          sourceTag: 'SJPO Electromagnetism',
          promptHtml: 'Một đoạn dây dẫn thẳng cứng dài <code>l = 20 cm</code> mang dòng điện không đổi <code>I = 5.0 A</code> được đặt nằm ngang và vuông góc với các đường sức từ của một từ trường đều có cảm ứng từ <code>B = 0.40 T</code>. Độ lớn lực từ tác dụng lên đoạn dây dẫn đó bằng:',
          options: [
            { key: 'A', html: '<code>40 N</code>' },
            { key: 'B', html: '<code>0.40 N</code>' },
            { key: 'C', html: '<code>2.0 N</code>' },
            { key: 'D', html: '<code>0.04 N</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Bước tối quan trọng đầu tiên là đổi chiều dài đoạn dây dẫn từ xentimét về đơn vị mét chuẩn SI: <code>l = 20 cm = 0.20 m</code> (còn <code>I = 5.0 A</code> và <code>B = 0.40 T</code> đã ở chuẩn SI, với <code>1 T = 1 N/(A·m)</code>). Vì đoạn dây đặt vuông góc với các đường sức từ nên góc hợp bởi dòng điện và vectơ cảm ứng từ là <code>α = 90°</code> (<code>sin 90° = 1</code>). Theo công thức lực từ Ampère:</p><div class="math-block">F = B · I · l · sin α = 0.40 × 5.0 × 0.20 × sin 90° = 2.0 × 0.20 × 1 = <b>0.40 N</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>40 N</code> mắc lỗi kinh điển quên đổi đơn vị chiều dài <code>l = 20 cm</code> sang mét mà thay thẳng con số <code>20</code> vào công thức (<code>0.40 × 5.0 × 20 = 40</code>, sai lệch gấp <code>100</code> lần!).</li><li><b>Phương án B [ĐÚNG]:</b> Đổi đơn vị chuẩn SI <code>l = 0.20 m</code> và nhân đầy đủ ba thừa số <code>B · I · l</code> cho kết quả chính xác <code>F = 0.40 N</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>2.0 N</code> mới chỉ là tích <code>B · I = 0.40 × 5.0 = 2.0 N/m</code> (lực từ trên mỗi mét chiều dài dây) mà bỏ quên chưa nhân với chiều dài thực <code>l = 0.20 m</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>0.04 N</code> mắc lỗi đổi sai đơn vị <code>20 cm</code> thành <code>0.02 m</code> (chia cho <code>1000</code> thay vì chia cho <code>100</code>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mech',
          topicId: 201,
          subExam: 2,
          sourceTag: 'Savchenko Junior Mechanics',
          promptHtml: 'Trong một cơ hệ lý tưởng (dây nhẹ không dãn, bỏ qua khối lượng ròng rọc và mọi ma sát), vật <code>A</code> nối với đầu dây tự do vắt qua ròng rọc cố định rồi vòng xuống đỡ một ròng rọc động treo vật <code>B</code> (đầu dây kia gắn lên trần) sao cho khi vật <code>A</code> đi xuống đoạn <code>s<sub>A</sub></code> thì vật <code>B</code> đi lên đoạn <code>s<sub>B</sub> = s<sub>A</sub> / 2</code>. Hệ thức liên kết đúng giữa tốc độ tức thời <code>(v<sub>A</sub>, v<sub>B</sub>)</code> và lực kéo dây tác dụng lên hai vật <code>(F<sub>A</sub>, F<sub>B</sub>)</code> là:',
          options: [
            { key: 'A', html: '<code>v<sub>A</sub> = 2v<sub>B</sub></code> và <code>F<sub>A</sub> = 2F<sub>B</sub></code>' },
            { key: 'B', html: '<code>v<sub>B</sub> = 2v<sub>A</sub></code> và <code>F<sub>B</sub> = 2F<sub>A</sub></code>' },
            { key: 'C', html: '<code>v<sub>A</sub> = v<sub>B</sub></code> và <code>F<sub>B</sub> = 2F<sub>A</sub></code>' },
            { key: 'D', html: '<code>v<sub>A</sub> = 2v<sub>B</sub></code> và <code>F<sub>B</sub> = 2F<sub>A</sub></code>' }
          ],
          correctOption: 'D',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Xét liên kết động học trong khoảng thời gian vô cùng nhỏ <code>Δt</code>: vì quãng đường dịch chuyển luôn thỏa mãn <code>s<sub>A</sub> = 2s<sub>B</sub></code> nên chia hai vế cho <code>Δt</code> ta được ngay tốc độ tức thời <code>v<sub>A</sub> = 2v<sub>B</sub></code>. Mặt khác, xét động lực học sợi dây nhẹ không ma sát có lực căng <code>T</code>: vật <code>A</code> nối với một nhánh dây đơn nên chịu lực kéo <code>F<sub>A</sub> = T</code>, còn ròng rọc động có khối lượng bằng không được nâng bởi <code>2</code> nhánh dây song song cùng lực căng <code>T</code> nên lực truyền xuống móc treo vật <code>B</code> luôn là <code>F<sub>B</sub> = 2T = 2F<sub>A</sub></code> (hoàn toàn khớp với định luật bảo toàn công suất cơ học của liên kết lý tưởng):</p><div class="math-block">s<sub>A</sub> = 2s<sub>B</sub> ⇒ v<sub>A</sub> = 2v<sub>B</sub>; &nbsp;&nbsp;&nbsp; P<sub>dây</sub> = F<sub>A</sub> · v<sub>A</sub> = F<sub>B</sub> · v<sub>B</sub> ⇒ F<sub>B</sub> = F<sub>A</sub> · ${F('v<sub>A</sub>', 'v<sub>B</sub>')} = 2F<sub>A</sub></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Suy đúng <code>v<sub>A</sub> = 2v<sub>B</sub></code> nhưng viết ngược tỉ lệ lực thành <code>F<sub>A</sub> = 2F<sub>B</sub></code> — vi phạm quy tắc vàng "lợi bao nhiêu lần về lực thì thiệt bấy nhiêu lần về đường đi / tốc độ" (sẽ làm công của vật <code>A</code> gấp <code>4</code> lần công trên vật <code>B</code>!).</li><li><b>Phương án B [SAI]:</b> Đúng hệ thức lực <code>F<sub>B</sub> = 2F<sub>A</sub></code> nhưng đảo ngược liên kết tốc độ thành <code>v<sub>B</sub> = 2v<sub>A</sub></code> trái với dữ kiện <code>s<sub>B</sub> = ${F('s<sub>A</sub>', '2')}</code>.</li><li><b>Phương án C [SAI]:</b> Ngộ nhận hai vật nối qua chung một sợi dây thì luôn có cùng tốc độ <code>v<sub>A</sub> = v<sub>B</sub></code> (chỉ đúng với ròng rọc cố định đơn thuần, hoàn toàn sai khi có ròng rọc động!).</li><li><b>Phương án D [ĐÚNG]:</b> Vật <code>A</code> đi nhanh gấp đôi vật <code>B</code> (<code>v<sub>A</sub> = 2v<sub>B</sub></code>) nhưng chịu lực căng bằng một nửa lực nâng trên vật <code>B</code> (<code>F<sub>B</sub> = 2F<sub>A</sub></code>), bảo toàn trọn vẹn công suất tức thời <code>F<sub>A</sub>v<sub>A</sub> = F<sub>B</sub>v<sub>B</sub></code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'thermo',
          topicId: 202,
          subExam: 2,
          sourceTag: 'Đồ Thị Chuyển Pha Thực Nghiệm IJSO',
          promptHtml: 'Đun nóng đều đặn một mẫu chất rắn kết tinh tinh khiết ban đầu ở <code>−20 °C</code> trong bình cách nhiệt bằng dây điện trở có công suất tỏa nhiệt không đổi <code>P = 500 W</code>. Đồ thị nhiệt độ theo thời gian ghi nhận: trong <code>84 giây</code> đầu tiên nhiệt độ mẫu tăng tuyến tính từ <code>−20 °C</code> lên <code>0 °C</code>; tiếp theo nhiệt độ dừng nguyên ở <code>0 °C</code> suốt <code>672 giây</code> (<code>11.2 phút</code>) rồi mới bắt đầu tăng lên trên <code>0 °C</code>. Biết nhiệt nóng chảy riêng của nước đá là <code>λ = 3.36 × 10⁵ J/kg</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Điểm nóng chảy ở <code>0 °C</code> cho thấy mẫu chất khảo sát phù hợp với nước đá tinh khiết ở áp suất tiêu chuẩn.', isTrue: true },
            { html: 'Trong suốt <code>672 giây</code> nhiệt độ giữ ở <code>0 °C</code>, mẫu chất không hấp thụ nhiệt năng và nội năng của mẫu không đổi.', isTrue: false },
            { html: 'Tổng nhiệt lượng mẫu đã hấp thụ trong giai đoạn nóng chảy hoàn toàn ở <code>0 °C</code> là <code>336 kJ</code>, suy ra khối lượng mẫu là <code>1.00 kg</code>.', isTrue: true },
            { html: 'Từ nhánh đồ thị <code>84 giây</code> đầu tiên, nhiệt dung riêng của mẫu ở trạng thái rắn xác định được là <code>2100 J/(kg·K)</code>.', isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Bình cách nhiệt được gia nhiệt bằng dây điện trở có công suất không đổi <code>P = 500 W = 500 J/s</code> nên lượng nhiệt truyền cho mẫu trong khoảng thời gian <code>Δτ</code> tỉ lệ thuận với thời gian: <code>Q = P · Δτ</code>. Quá trình gồm giai đoạn 1 (làm nóng pha rắn trên khoảng <code>Δτ₁ = 84 s</code> với <code>ΔT₁ = 0 − (−20) = 20 K</code>) và giai đoạn 2 (chuyển pha rắn → lỏng đẳng nhiệt tại <code>0 °C</code> trên khoảng <code>Δτ₂ = 672 s</code>):</p><div class="math-block">Q₁ = P · Δτ₁ = m · c<sub>rắn</sub> · ΔT₁, &nbsp;&nbsp;&nbsp;&nbsp; Q₂ = P · Δτ₂ = m · λ</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Chất rắn kết tinh tinh khiết có nhiệt độ nóng chảy xác định biểu diễn bằng đoạn nằm ngang trên giản đồ nhiệt độ – thời gian; giá trị sàn đẳng nhiệt đúng tại <code>0 °C</code> hoàn toàn đặc trưng cho nước đá tinh khiết ở áp suất khí quyển tiêu chuẩn (<code>1 atm</code>).</li><li><b>b) [SAI]:</b> Trong suốt <code>672 s</code> nóng chảy ở <code>0 °C</code>, dây điện trở vẫn liên tục cung cấp công suất <code>500 W</code> nên mẫu chất <b>hấp thụ nhiệt lượng rất lớn <code>Q₂ = 336 kJ</code></b>! Phần năng lượng này không làm tăng động năng chuyển động nhiệt trung bình của phân tử (nên nhiệt độ giữ ở <code>0 °C</code>) mà dùng để phá vỡ mạng tinh thể nước đá, làm tăng thế năng tương tác phân tử khiến <b>nội năng của mẫu tăng thêm xấp xỉ <code>+336 kJ</code></b>.</li><li><b>c) [ĐÚNG]:</b> Nhiệt lượng mẫu thu vào trong toàn bộ giai đoạn nóng chảy ở <code>0 °C</code> là <code>Q₂ = P · Δτ₂ = 500 × 672 = 336000 J = 336 kJ</code>. Từ công thức chuyển pha <code>Q₂ = m · λ</code>, suy ra khối lượng mẫu là <code>m = ${F('336000', '3.36 × 10<sup>5</sup>')} = 1.00 kg</code>.</li><li><b>d) [ĐÚNG]:</b> Trong <code>84 s</code> đầu tiên khi mẫu còn hoàn toàn ở pha rắn, nhiệt lượng hấp thụ là <code>Q₁ = P · Δτ₁ = 500 × 84 = 42000 J</code> để tăng nhiệt độ lên <code>ΔT₁ = 20 K</code>. Thay khối lượng <code>m = 1.00 kg</code> vừa tìm được: <code>c<sub>rắn</sub> = ${F('Q₁', 'm · ΔT₁')} = ${F('42000', '1.00 × 20')} = 2100 J/(kg·K)</code> (đúng bằng nhiệt dung riêng chuẩn của nước đá!).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'exp',
          topicId: 206,
          subExam: 4,
          sourceTag: 'Hộp Đen 3 Cực Mạng Hình Sao',
          promptHtml: 'Một hộp đen thụ động có 3 đầu dây ra <code>A, B, C</code>; bên trong chứa đúng 3 điện trở thuần <code>r<sub>A</sub>, r<sub>B</sub>, r<sub>C</sub></code> mắc hình sao (chữ <code>Y</code>, mỗi điện trở nối từ một đầu dây vào chung một nút tâm <code>O</code> ở bên trong hộp). Dùng ôm kế chuẩn đo điện trở giữa từng cặp hai đầu (đầu thứ ba để hở) thu được: <code>R<sub>AB</sub> = 5.0 Ω</code>, <code>R<sub>BC</sub> = 7.0 Ω</code> và <code>R<sub>CA</sub> = 6.0 Ω</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Khi để hở đầu <code>C</code> và đo giữa <code>A, B</code>, không có dòng điện qua <code>r<sub>C</sub></code> nên <code>R<sub>AB</sub> = r<sub>A</sub> + r<sub>B</sub> = 5.0 Ω</code>.', isTrue: true },
            { html: 'Giá trị của ba điện trở bên trong hộp đen lần lượt là <code>r<sub>A</sub> = 2.0 Ω</code>, <code>r<sub>B</sub> = 3.0 Ω</code> và <code>r<sub>C</sub> = 4.0 Ω</code>.', isTrue: true },
            { html: 'Nếu dùng dây dẫn nối tắt hai đầu <code>B</code> và <code>C</code> lại với nhau rồi đo điện trở giữa đầu <code>A</code> và cụm <code>(BC)</code> thì ôm kế chỉ <code>4.0 Ω</code>.', isTrue: false },
            { html: 'Nếu đặt hiệu điện thế <code>U<sub>AB</sub> = 10 V</code> vào hai đầu <code>A, B</code> và mắc vôn kế lý tưởng vào hai đầu <code>C, B</code> thì vôn kế chỉ <code>0 V</code> vì đầu <code>C</code> hở mạch.', isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Trong mạng hình sao 3 nhánh <code>(r<sub>A</sub>, r<sub>B</sub>, r<sub>C</sub>)</code> đấu chung nút tâm <code>O</code>, khi nối máy đo vào hai chốt bất kỳ và bỏ trống chốt thứ ba thì nhánh thứ ba là nhánh cụt hở mạch (<code>I = 0</code>), dòng điện chỉ đi nối tiếp qua hai nhánh còn lại. Ta có hệ 3 phương trình tuyến tính đối xứng:</p><div class="math-block">r<sub>A</sub> + r<sub>B</sub> = 5.0 Ω, &nbsp;&nbsp; r<sub>B</sub> + r<sub>C</sub> = 7.0 Ω, &nbsp;&nbsp; r<sub>C</sub> + r<sub>A</sub> = 6.0 Ω &nbsp;⇒&nbsp; r<sub>A</sub> + r<sub>B</sub> + r<sub>C</sub> = ${F('5.0 + 7.0 + 6.0', '2')} = 9.0 Ω</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Khi để hở đầu <code>C</code>, dòng điện đo từ ôm kế đi từ chốt <code>A</code> qua <code>r<sub>A</sub></code> tới nút tâm <code>O</code> rồi đi thẳng hết qua <code>r<sub>B</sub></code> về chốt <code>B</code> (dòng rẽ vào nhánh hở <code>OC</code> bằng <code>0</code>), nên điện trở đo được là tổng nối tiếp <code>R<sub>AB</sub> = r<sub>A</sub> + r<sub>B</sub> = 5.0 Ω</code>.</li><li><b>b) [ĐÚNG]:</b> Lấy tổng cả ba nhánh <code>S = r<sub>A</sub> + r<sub>B</sub> + r<sub>C</sub> = 9.0 Ω</code> trừ lần lượt từng phương trình cặp: <code>r<sub>A</sub> = 9.0 − R<sub>BC</sub> = 9.0 − 7.0 = 2.0 Ω</code>; <code>r<sub>B</sub> = 9.0 − R<sub>CA</sub> = 9.0 − 6.0 = 3.0 Ω</code>; <code>r<sub>C</sub> = 9.0 − R<sub>AB</sub> = 9.0 − 5.0 = 4.0 Ω</code>.</li><li><b>c) [SAI]:</b> Khi nối tắt hai đầu <code>B</code> và <code>C</code> bằng dây dẫn không điện trở (<code>B ≡ C</code>), hai nhánh <code>r<sub>B</sub> = 3.0 Ω</code> và <code>r<sub>C</sub> = 4.0 Ω</code> mắc song song nhau giữa nút <code>O</code> và cụm <code>(BC)</code>, rồi mắc nối tiếp với <code>r<sub>A</sub> = 2.0 Ω</code>. Điện trở tương đương ôm kế chỉ phải là: <code>R<sub>A(BC)</sub> = r<sub>A</sub> + ${F('r<sub>B</sub> · r<sub>C</sub>', 'r<sub>B</sub> + r<sub>C</sub>')} = 2.0 + ${F('3.0 × 4.0', '3.0 + 4.0')} = 2.0 + ${F('12', '7')} = <b>${F('26', '7')} Ω ≈ 3.71 Ω</b></code> (chứ không phải <code>4.0 Ω</code>!).</li><li><b>d) [SAI]:</b> Đây là bẫy tư duy mạch điện kinh điển! Khi cấp <code>U<sub>AB</sub> = 10 V</code> và mắc vôn kế lý tưởng (<code>R<sub>V</sub> → ∞</code>) vào <code>C, B</code>, dòng điện chạy từ <code>A → O → B</code> có cường độ <code>I = ${F('10', '2.0 + 3.0')} = 2.0 A</code>. Dòng qua nhánh <code>OC</code> bằng <code>0</code> kéo theo sụt áp trên <code>r<sub>C</sub></code> bằng <code>0</code>, tức là điện thế tại <code>C</code> bằng đúng điện thế nút tâm <code>O</code> (<code>V<sub>C</sub> = V<sub>O</sub></code>, chứ không phải bằng <code>V<sub>B</sub></code>!). Do đó vôn kế đo đúng hiệu điện thế trên điện trở <code>r<sub>B</sub></code>: <code>U<sub>CB</sub> = V<sub>O</sub> − V<sub>B</sub> = I · r<sub>B</sub> = 2.0 × 3.0 = <b>6.0 V</b></code> (khác hẳn <code>0 V</code>!).</li></ul>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 201,
          subExam: 3,
          sourceTag: 'IJSO World Final',
          unit: '%',
          acceptedAnswers: ['80', '80.0'],
          tolerance: { value: 80, relTol: 0.005, absTol: 0.2 },
          placeholder: 'Nhập hiệu suất H (%)...',
          promptHtml: 'Một động cơ tời điện tiêu thụ công suất điện không đổi <code>P = 2.5 kW</code> để kéo đều một kiện hàng khối lượng <code>m = 400 kg</code> đi lên thẳng đứng đạt độ cao <code>h = 9.0 m</code> trong thời gian <code>t = 18 s</code>. Lấy <code>g = 10 m/s²</code>. Tính hiệu suất <code>H</code> của hệ thống tời điện này (theo đơn vị %).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Đổi công suất điện toàn phần của động cơ sang đơn vị chuẩn SI (Watt): <code>P<sub>tp</sub> = 2.5 kW = 2.5 × 1000 = 2500 W</code>. Các dữ kiện cơ học đã ở chuẩn SI: khối lượng hàng <code>m = 400 kg</code>, độ cao nâng thẳng đứng đều <code>h = 9.0 m</code>, thời gian thực hiện <code>t = 18 s</code>, gia tốc trọng trường <code>g = 10 m/s²</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Vì kiện hàng được kéo thẳng đứng đều (động năng không đổi), công cơ học có ích dùng để tăng thế năng trọng trường của kiện hàng là <code>A<sub>ích</sub> = m · g · h</code>, trong khi tổng điện năng động cơ tiêu thụ trong thời gian <code>t</code> là <code>A<sub>tp</sub> = P<sub>tp</sub> · t</code>. Hiệu suất chuyển hóa năng lượng tính theo phần trăm là:</p><div class="math-block">H = ${F('A<sub>ích</sub>', 'A<sub>tp</sub>')} × 100% = ${F('m · g · h', 'P<sub>tp</sub> · t')} × 100%</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Tính riêng từng phần năng lượng theo đơn vị Joule rồi lập tỉ số phần trăm:</p><div class="math-block">A<sub>ích</sub> = 400 × 10 × 9.0 = 36000 J, &nbsp; A<sub>tp</sub> = 2500 × 18 = 45000 J &nbsp;⇒&nbsp; H = ${F('36000', '45000')} × 100% = 0.80 × 100% = <b>80%</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên tỉ số năng lượng <code>${F('J', 'W · s')} = ${F('J', 'J')}</code> là đại lượng không thứ nguyên và thỏa mãn điều kiện vật lí bắt buộc của mọi máy thực <code>0% &lt; H &lt; 100%</code> (<code>20%</code> điện năng còn lại tức <code>9000 J</code> hao phí thành nhiệt trên dây quấn và ma sát ổ trục). Kiểm tra chéo bằng tỉ số công suất: tốc độ nâng hàng <code>v = ${F('9.0', '18')} = 0.50 m/s</code> ⇒ <code>P<sub>ích</sub> = m·g·v = 4000 × 0.50 = 2000 W = 2.0 kW</code> ⇒ <code>H = ${F('2.0 kW', '2.5 kW')} = 80%</code>. <i>Bẫy cần tránh:</i> quên đổi <code>2.5 kW</code> ra <code>2500 W</code> hoặc quên nhân thời gian <code>t = 18 s</code> ở mẫu số.</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
        {
          type: 'short',
          points: 1.0,
          domain: 'thermo',
          topicId: 202,
          subExam: 3,
          sourceTag: 'SJPO Singapore',
          unit: '°C',
          acceptedAnswers: ['51', '51.0'],
          tolerance: { value: 51, relTol: 0.005, absTol: 0.2 },
          placeholder: 'Nhập nhiệt độ cân bằng cuối...',
          promptHtml: 'Dẫn <code>m₁ = 50 g</code> hơi nước bão hòa khô ở <code>100 °C</code> sục hoàn toàn vào một bình nhiệt lượng kế cách nhiệt chứa <code>m₂ = 950 g</code> nước ở <code>20 °C</code>. Cho nhiệt hóa hơi riêng của nước ở <code>100 °C</code> là <code>L = 2.268 × 10⁶ J/kg</code> và nhiệt dung riêng của nước là <code>c = 4200 J/(kg·K)</code>. Tính nhiệt độ cân bằng cuối cùng của nước trong bình (theo đơn vị °C).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Đổi khối lượng từ gam sang kilôgam chuẩn SI: khối lượng hơi nước ở <code>t₁ = 100 °C</code> là <code>m₁ = 50 g = 0.050 kg</code>; khối lượng nước mát ở <code>t₂ = 20 °C</code> là <code>m₂ = 950 g = 0.950 kg</code> (tổng khối lượng hệ <code>m₁ + m₂ = 1.000 kg</code>). Hằng số nhiệt: <code>L = 2.268 × 10<sup>6</sup> J/kg</code>, <code>c = 4200 J/(kg·K)</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Kiểm tra giới hạn chuyển pha: nhiệt lượng tỏa ra khi toàn bộ <code>0.050 kg</code> hơi nước ngưng tụ thành nước lỏng ở <code>100 °C</code> là <code>Q<sub>ngưng</sub> = m₁ · L = 0.050 × 2.268 × 10<sup>6</sup> = 113400 J</code>. Nhiệt lượng cần để đun nóng <code>0.950 kg</code> nước từ <code>20 °C</code> lên <code>100 °C</code> là <code>Q<sub>đun,max</sub> = 0.950 × 4200 × (100 − 20) = 319200 J &gt; 113400 J</code>. Vậy hơi nước ngưng tụ hết 100% thành nước lỏng ở <code>100 °C</code> rồi tiếp tục nguội xuống nhiệt độ cân bằng <code>t (20 °C &lt; t &lt; 100 °C)</code>:</p><div class="math-block">m₁ · L + m₁ · c · (100 − t) = m₂ · c · (t − 20)</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Mở ngoặc, chuyển các hạng tử chứa <code>t</code> sang vế phải để gộp <code>(m₁ + m₂) · c · t</code> rồi thay số tường minh:</p><div class="math-block">(m₁ + m₂) · c · t = m₁ · L + 100 · m₁ · c + 20 · m₂ · c &nbsp;⇒&nbsp; 1.000 × 4200 · t = 113400 + 21000 + 79800 = 214200 &nbsp;⇒&nbsp; t = ${F('214200', '4200')} = <b>51 °C</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>${F('J', 'kg · [J/(kg·K)]')} = K</code> (khớp đơn vị nhiệt độ <code>°C</code> tính từ mốc <code>0 °C</code>). Thử lại vào hai vế phương trình gốc tại <code>t = 51 °C</code>: nhiệt hơi tỏa ra là <code>113400 + 0.050 × 4200 × (100 − 51) = 113400 + 10290 = 123690 J</code>; nhiệt nước lạnh thu vào là <code>0.950 × 4200 × (51 − 20) = 3990 × 31 = 123690 J</code> (khớp tuyệt đối!). <i>Bẫy cần tránh:</i> bỏ quên phần nhiệt lượng tỏa tiếp của <code>50 g</code> nước nóng <code>100 °C</code> vừa ngưng tụ khi hạ từ <code>100 °C</code> xuống <code>t</code> (dẫn tới đáp số sai <code>20 + ${F('113400', '3990')} ≈ 48.4 °C</code>).</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
        {
          type: 'short',
          points: 1.0,
          domain: 'exp',
          topicId: 206,
          subExam: 1,
          sourceTag: 'All-Russian Blackbox G9',
          unit: 'A',
          acceptedAnswers: ['3', '3.0'],
          tolerance: { value: 3, relTol: 0.01, absTol: 0.02 },
          placeholder: 'Nhập dòng ngắn mạch Iₙₘ (A)...',
          promptHtml: 'Một hộp đen tích cực có hai chốt đầu ra <code>X, Y</code> bên trong gồm một nguồn điện không đổi có suất điện động <code>E</code> mắc nối tiếp với một điện trở hạn dòng <code>r</code>. Khi mắc vôn kế lý tưởng vào <code>X, Y</code> thì vôn kế chỉ <code>9.0 V</code>; khi mắc điện trở mẫu <code>R = 6.0 Ω</code> vào <code>X, Y</code> thì cường độ dòng điện chạy qua <code>R</code> là <code>1.0 A</code>. Hỏi nếu mắc một Ampe kế lý tưởng (<code>R<sub>A</sub> = 0</code>) trực tiếp vào hai chốt <code>X, Y</code> trong thời gian ngắn thì Ampe kế chỉ bao nhiêu Ampe?',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Sơ đồ tương đương Thévenin của hộp đen hai cực <code>(X, Y)</code> gồm nguồn suất điện động <code>E (V)</code> nối tiếp điện trở nội tổng cộng <code>r (Ω)</code>. Ba phép đo chuẩn SI: (1) vôn kế lý tưởng (<code>R<sub>V</sub> → ∞</code>, dòng mạch ngoài <code>I₀ = 0</code>) chỉ <code>U₀ = 9.0 V</code>; (2) tải mẫu <code>R = 6.0 Ω</code> cho dòng <code>I₁ = 1.0 A</code>; (3) cần tìm dòng qua Ampe kế lý tưởng <code>R<sub>A</sub> = 0 Ω</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Áp dụng định luật Ohm cho toàn mạch <code>U<sub>XY</sub> = E − I · r</code> và <code>I = ${F('E', 'R<sub>ngoài</sub> + r')}</code> cho ba chế độ vận hành (hở mạch, có tải <code>R</code>, và ngắn mạch <code>R<sub>A</sub> = 0</code>):</p><div class="math-block">U₀ = E − 0 · r = E, &nbsp;&nbsp;&nbsp; I₁ = ${F('E', 'R + r')}, &nbsp;&nbsp;&nbsp; I<sub>nm</sub> = ${F('E', '0 + r')} = ${F('E', 'r')}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Từ phép đo hở mạch suy ra ngay <code>E = 9.0 V</code>; thay vào phép đo thứ hai để giải tìm điện trở hạn dòng <code>r</code> rồi suy ra dòng ngắn mạch <code>I<sub>nm</sub></code>:</p><div class="math-block">R + r = ${F('E', 'I₁')} = ${F('9.0', '1.0')} = 9.0 Ω &nbsp;⇒&nbsp; r = 9.0 − 6.0 = 3.0 Ω &nbsp;⇒&nbsp; I<sub>nm</sub> = ${F('9.0', '3.0')} = <b>3.0 A</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>${F('V', 'Ω')} = A</code> (chuẩn xác). Kiểm chứng tính tự nhất quán: khi gắn tải <code>R = 6.0 Ω</code> vào nguồn <code>(E = 9.0 V, r = 3.0 Ω)</code> thì dòng mạch là <code>${F('9.0', '6.0 + 3.0')} = 1.0 A</code> và điện áp hai đầu tải giảm còn <code>6.0 V</code> (sụt áp bên trong hộp đen là <code>3.0 V</code>). <i>Bẫy cần tránh:</i> ngộ nhận hiệu điện thế hai chốt <code>X, Y</code> luôn cố định bằng <code>9.0 V</code> với mọi tải (tưởng <code>R = 6.0 Ω</code> đã là tổng trở hoặc tưởng khi gắn <code>R<sub>A</sub> = 0</code> thì dòng điện tiến ra vô cùng lớn do quên mất điện trở hạn dòng nội tại <code>r = 3.0 Ω</code> nằm bên trong hộp đen!).</p>`
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 6 (CẤP 2 · LỚP 8–9): ALL-RUSSIAN GRADE 9, EOES & BPHO INTERMEDIATE
       ====================================================================== */
    {
      id: 'phys_exam_06',
      level: 2,
      sourceBadge: 'Vseros Gr.9 • EOES • BPhO IPC',
      title: 'Đề Thi Số 6 (Cấp 2): All-Russian Grade 9, EOES Châu Âu & BPhO Intermediate',
      subtitle: 'Mức cường độ âm lôgarit dB, truyền tải điện cao thế, thấu kính liên hợp Bessel – Abbe, bình thông nhau lệch tiết diện đổ dầu, hộp đen 3 chốt hình sao, thợ sơn tự kéo sàn ròng rọc, đồ thị đun đá và cực trị biến trở Viète.',
      description: 'Tích hợp phong cách Vseros Lớp 9 (Nga), thực nghiệm EOES Châu Âu & Oxford BPhO Intermediate (IPC): Bình thông nhau hai chất lỏng, mức cường độ âm decibel, truyền tải điện năng, phương pháp Bessel và hộp đen 3 chốt.',
      durationMinutes: 60,
      questions: [
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'wave',
          topicId: 208,
          subExam: 2,
          sourceTag: 'Oxford BPhO Intermediate',
          promptHtml: 'Trong môi trường truyền âm đẳng hướng và không hấp thụ âm, khi bật <code>1</code> chiếc loa nhỏ tại nguồn <code>O</code> thì máy đo đặt tại điểm <code>M</code> cách <code>O</code> khoảng <code>r<sub>M</sub> = 4.0 m</code> ghi nhận mức cường độ âm là <code>L<sub>M</sub> = 70 dB</code> (với <code>L = 10 · log₁₀(I / I₀)</code>). Nếu bật đồng thời <code>10</code> chiếc loa giống hệt như vậy cùng phát âm tại nguồn <code>O</code> và dời máy đo ra điểm <code>N</code> cách <code>O</code> khoảng <code>r<sub>N</sub> = 40 m</code> thì mức cường độ âm <code>L<sub>N</sub></code> đo được tại <code>N</code> bằng:',
          options: [
            { key: 'A', html: '<code>50 dB</code>' },
            { key: 'B', html: '<code>60 dB</code>' },
            { key: 'C', html: '<code>70 dB</code>' },
            { key: 'D', html: '<code>80 dB</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Đối với nguồn âm điểm phát đẳng hướng không bị môi trường hấp thụ, năng lượng âm phân bố đều trên mặt cầu diện tích <code>4πr²</code> nên cường độ âm thỏa mãn <code>I = ${F("P", "4πr²")}</code>. Khi bật đồng thời <code>10</code> chiếc loa giống hệt nhau tại <code>O</code>, tổng công suất âm tăng gấp <code>10</code> lần (<code>P<sub>N</sub> = 10P<sub>M</sub></code>), trong khi khoảng cách tăng gấp <code>${F("r<sub>N</sub>", "r<sub>M</sub>")} = ${F("40", "4.0")} = 10</code> lần làm diện tích mặt cầu tăng gấp <code>10² = 100</code> lần. Lập tỉ số cường độ âm và hiệu mức cường độ âm theo thang lôgarit decibel:</p><div class="math-block">${F("I<sub>N</sub>", "I<sub>M</sub>")} = ${F("P<sub>N</sub>", "P<sub>M</sub>")} · (${F("r<sub>M</sub>", "r<sub>N</sub>")})² = 10 × (${F("1", "10")})² = 0.10 &nbsp;⇒&nbsp; L<sub>N</sub> = L<sub>M</sub> + 10 · log₁₀(0.10) = 70 − 10 = <b>60 dB</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>50 dB = 70 − 20</code> mới chỉ trừ đi <code>20 dB</code> do lùi xa gấp <code>10</code> lần (<code>I ∝ ${F("1", "r²")}</code> giảm <code>100</code> lần) mà bỏ sót dữ kiện nguồn âm đã tăng từ <code>1</code> loa lên <code>10</code> loa (cộng bù <code>+10 dB</code>).</li><li><b>Phương án B [ĐÚNG]:</b> Tăng công suất nguồn gấp <code>10</code> lần làm tăng thêm <code>+10 dB</code> (lên <code>80 dB</code> tại <code>4.0 m</code>), còn tăng khoảng cách gấp <code>10</code> lần làm giảm đi <code>−20 dB</code>; tổng hợp hai hiệu ứng cho <code>70 + 10 − 20 = 60 dB</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>70 dB</code> mắc bẫy ngộ nhận cường độ âm tỉ lệ nghịch bậc nhất với khoảng cách (<code>I ∝ ${F("1", "r")}</code>), tưởng nhầm tăng <code>10</code> loa và lùi xa <code>10</code> lần sẽ bù trừ nhau giữ nguyên mức cường độ âm!</li><li><b>Phương án D [SAI]:</b> Giá trị <code>80 dB</code> chỉ là mức cường độ âm của <code>10</code> loa đo ngay tại vị trí cũ <code>M (4.0 m)</code>, quên xét sự suy giảm theo bình phương khoảng cách khi lùi ra <code>40 m</code> (cũng lưu ý tuyệt đối không bao giờ cộng trực tiếp số decibel kiểu <code>10 × 70 = 700 dB</code>!).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'elec',
          topicId: 205,
          subExam: 3,
          sourceTag: 'EOES European Science',
          promptHtml: 'Một trạm phát điện truyền tải một công suất điện không đổi <code>P</code> đi xa trên đường dây tải điện hai dây có tổng điện trở <code>R</code> không đổi (coi dòng điện và hiệu điện thế luôn cùng pha). Ban đầu khi truyền tải ở hiệu điện thế <code>U₁</code>, công suất hao phí do tỏa nhiệt trên đường dây chiếm <code>16%</code> công suất phát <code>P</code>. Nếu dùng máy biến thế lý tưởng nâng hiệu điện thế ở đầu đường dây lên <code>U₂ = 4U₁</code> (giữ nguyên <code>P</code> và <code>R</code>), phần trăm công suất hao phí trên đường dây giảm xuống còn:',
          options: [
            { key: 'A', html: '<code>4.0%</code>' },
            { key: 'B', html: '<code>1.0%</code>' },
            { key: 'C', html: '<code>2.0%</code>' },
            { key: 'D', html: '<code>64%</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Để truyền đi cùng một công suất phát <code>P = U · I</code> ở hiệu điện thế đầu nguồn <code>U</code>, cường độ dòng điện chạy trên đường dây là <code>I = ${F("P", "U")}</code>. Công suất tỏa nhiệt hao phí trên đường dây có tổng điện trở <code>R</code> phải được biểu diễn theo các đại lượng bất biến <code>(P, R)</code> và biến số điều khiển <code>U</code>:</p><div class="math-block">P<sub>hp</sub> = I² · R = ${F("P² · R", "U²")} &nbsp;⇒&nbsp; ${F("P<sub>hp2</sub>", "P<sub>hp1</sub>")} = (${F("U₁", "U₂")})² = (${F("1", "4")})² = ${F("1", "16")} &nbsp;⇒&nbsp; H<sub>hp2</sub> = ${F("16%", "16")} = <b>1.0%</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>4.0% = ${F("16%", "4")}</code> mắc lỗi tưởng công suất hao phí tỉ lệ nghịch bậc nhất với hiệu điện thế (<code>${F("1", "U")}</code>); thực chất dòng điện <code>I</code> giảm <code>4</code> lần kéo theo tỏa nhiệt Joule <code>I²R</code> giảm theo <b>bình phương</b> là <code>4² = 16</code> lần!</li><li><b>Phương án B [ĐÚNG]:</b> Nâng điện áp truyền tải lên <code>4</code> lần làm cường độ dòng điện trên dây giảm <code>4</code> lần và công suất tỏa nhiệt <code>I²R</code> giảm <code>16</code> lần, hạ tỉ lệ tổn hao từ <code>16%</code> xuống còn đúng <code>1.0%</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>2.0% = ${F("16%", "8")}</code> mắc lỗi số học nhân đôi thay vì lũy thừa bậc hai (<code>2 × 4 = 8</code> thay cho <code>4² = 16</code>).</li><li><b>Phương án D [SAI]:</b> Giá trị <code>64%</code> (hoặc kết luận tăng gấp <code>16</code> lần) mắc <i>bẫy công thức kinh điển nhất của Điện học Lớp 9</i>: áp dụng sai <code>P<sub>hp</sub> = ${F("U²", "R")}</code>! Trong biểu thức đó tử số phải là <b>độ sụt thế dọc trên riêng dây dẫn</b> <code>ΔU = I · R</code> chứ tuyệt đối không phải hiệu điện thế truyền tải đầu nguồn <code>U</code> (giữa hai dây tải còn có tải tiêu thụ ở cuối đường dây!).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 204,
          subExam: 2,
          sourceTag: 'All-Russian Grade 9',
          promptHtml: 'Giữa một vật sáng phẳng nhỏ cao <code>H</code> đặt vuông góc trục chính và một màn ảnh cố định đặt song song cách vật khoảng <code>L = 90 cm</code>, khi dịch chuyển một thấu kính hội tụ dọc theo trục chính người ta tìm được đúng hai vị trí của thấu kính đều cho ảnh thật rõ nét trên màn với chiều cao hai ảnh lần lượt là <code>h₁ = 9.0 cm</code> và <code>h₂ = 4.0 cm</code>. Chiều cao thật <code>H</code> của vật sáng và tiêu cự <code>f</code> của thấu kính lần lượt bằng:',
          options: [
            { key: 'A', html: '<code>H = 6.5 cm</code> và <code>f = 22.5 cm</code>' },
            { key: 'B', html: '<code>H = 6.0 cm</code> và <code>f = 21.6 cm</code>' },
            { key: 'C', html: '<code>H = 6.0 cm</code> và <code>f = 22.5 cm</code>' },
            { key: 'D', html: '<code>H = 5.0 cm</code> và <code>f = 20.0 cm</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Theo nguyên lý thuận nghịch chiều truyền tia sáng trong phương pháp Bessel, khi tổng khoảng cách vật – màn cố định <code>d + d' = L = 90 cm</code>, hai vị trí thấu kính cho ảnh rõ nét trên màn có cặp khoảng cách hoán vị liên hợp với nhau: <code>d₂ = d'₁</code> và <code>d'₂ = d₁</code>. Nhân độ lớn số phóng đại của hai vị trí cho hệ thức trung bình nhân Abbe <code>${F("h₁", "H")} · ${F("h₂", "H")} = ${F("d'₁", "d₁")} · ${F("d₁", "d'₁")} = 1 ⇒ H = √(h₁ · h₂) = √(9.0 × 4.0) = 6.0 cm</code>. Suy ra <code>|k₁| = ${F("d'₁", "d₁")} = ${F("9.0", "6.0")} = 1.5</code>; kết hợp <code>d₁ + 1.5d₁ = 90 cm</code> được <code>d₁ = 36 cm</code>, <code>d'₁ = 54 cm</code> (khoảng dịch thấu kính <code>ℓ = 54 − 36 = 18 cm</code>):</p><div class="math-block">H = √(9.0 × 4.0) = <b>6.0 cm</b>, &nbsp;&nbsp;&nbsp; f = ${F("d₁ · d'₁", "d₁ + d'₁")} = ${F("36 × 54", "90")} = ${F("L² − ℓ²", "4L")} = <b>21.6 cm</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Mắc đồng thời hai lỗi: lấy <i>trung bình cộng</i> <code>${F("9.0 + 4.0", "2")} = 6.5 cm</code> thay cho trung bình nhân <code>√(h₁h₂)</code>, và lấy nhầm giới hạn tiêu cự cực đại <code>${F("L", "4")} = ${F("90", "4")} = 22.5 cm</code>.</li><li><b>Phương án B [ĐÚNG]:</b> Khai thác chuẩn xác tính đối xứng liên hợp <code>|k₁ · k₂| = 1</code> tìm ra <code>H = 6.0 cm</code>, từ đó giải <code>(d₁, d'₁) = (36 cm, 54 cm)</code> cho tiêu cự chính xác <code>f = 21.6 cm</code>.</li><li><b>Phương án C [SAI]:</b> Tìm đúng chiều cao vật <code>H = 6.0 cm</code> nhưng ngộ nhận <code>f = ${F("L", "4")} = 22.5 cm</code> (khi <code>f = ${F("L", "4")}</code> thì hai vị trí thấu kính phải nhập làm một tại trung điểm <code>d = d' = 45 cm</code> và chỉ cho một ảnh duy nhất cao bằng vật!).</li><li><b>Phương án D [SAI]:</b> Lấy hiệu đại số <code>h₁ − h₂ = 9.0 − 4.0 = 5.0 cm</code> làm chiều cao vật, không dựa trên công thức độ phóng đại thấu kính mỏng.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'mech',
          topicId: 207,
          subExam: 1,
          sourceTag: 'All-Russian Gr.9 Hydrostatics',
          promptHtml: 'Hai bình hình trụ thẳng đứng hở đầu có tiết diện thẳng khác nhau <code>S₁ = 40 cm²</code> (nhánh lớn) và <code>S₂ = 10 cm²</code> (nhánh nhỏ) được nối thông đáy bằng một ống nhỏ và ban đầu chứa nước ngọt (<code>D<sub>n</sub> = 1.00 g/cm³</code>) đứng cân bằng ở cùng một mực ngang. Người ta rót nhẹ vào nhánh lớn <code>S₁</code> một lượng dầu hỏa có khối lượng <code>m<sub>d</sub> = 320 g</code> (khối lượng riêng <code>D<sub>d</sub> = 0.80 g/cm³</code>, không hòa tan trong nước; biết sau khi cân bằng nước vẫn còn ở phần dưới của cả hai nhánh). Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Chiều cao của cột dầu hỏa nằm trong nhánh lớn <code>S₁</code> bằng <code>10.0 cm</code>.', isTrue: true },
            { html: 'Ở trạng thái cân bằng mới, mặt thoáng của nước ở nhánh nhỏ <code>S₂</code> cao hơn mặt phân cách dầu – nước ở nhánh lớn <code>S₁</code> một đoạn <code>8.0 cm</code>.', isTrue: true },
            { html: 'So với vạch mực nước cân bằng ban đầu trước khi rót dầu, mực nước ở nhánh nhỏ <code>S₂</code> chỉ dâng cao thêm <code>4.0 cm</code>.', isTrue: false },
            { html: 'Ở trạng thái cân bằng mới, mặt thoáng của dầu ở nhánh lớn <code>S₁</code> cao hơn mặt thoáng của nước ở nhánh nhỏ <code>S₂</code> đúng <code>2.0 cm</code>.', isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Thể tích khối dầu rót vào nhánh lớn <code>S₁ = 40 cm²</code> là <code>V<sub>d</sub> = ${F("m<sub>d</sub>", "D<sub>d</sub>")} = ${F("320", "0.80")} = 400 cm³</code>. Gọi <code>x (cm)</code> là độ hạ của mặt phân cách nước trong nhánh lớn <code>S₁</code> so với vạch nước ban đầu và <code>y (cm)</code> là độ dâng của mặt nước trong nhánh nhỏ <code>S₂ = 10 cm²</code> so với vạch ban đầu. Kết hợp bảo toàn thể tích nước không nén được (<code>S₁ · x = S₂ · y</code>) với cân bằng áp suất thủy tĩnh trên mặt phẳng ngang đi qua mặt phân cách dầu – nước:</p><div class="math-block">h<sub>d</sub> = ${F("V<sub>d</sub>", "S₁")} = ${F("400", "40")} = 10.0 cm, &nbsp;&nbsp; D<sub>n</sub> · (x + y) = D<sub>d</sub> · h<sub>d</sub> &nbsp; với &nbsp; y = ${F("S₁", "S₂")} · x = 4x</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Vì dầu nhẹ hơn nước (<code>0.80 &lt; 1.00 g/cm³</code>) và nước vẫn còn ở đáy cả hai nhánh nên toàn bộ <code>400 cm³</code> dầu nằm gọn thành một cột hình trụ tiết diện <code>S₁ = 40 cm²</code> có chiều cao <code>h<sub>d</sub> = ${F("400 cm³", "40 cm²")} = 10.0 cm</code>.</li><li><b>b) [ĐÚNG]:</b> Xét hai điểm cùng nằm trên mặt phẳng ngang đi qua mặt phân cách dầu – nước (cả hai nhánh đều hở ra cùng áp suất khí quyển <code>p₀</code>): cột nước cao <code>H<sub>n</sub> = x + y</code> ở nhánh <code>S₂</code> cân bằng áp suất với cột dầu <code>h<sub>d</sub> = 10.0 cm</code> ở nhánh <code>S₁</code>, suy ra <code>H<sub>n</sub> = ${F("D<sub>d</sub>", "D<sub>n</sub>")} · h<sub>d</sub> = 0.80 × 10.0 = 8.0 cm</code>.</li><li><b>c) [SAI]:</b> Con số <code>4.0 cm = ${F("8.0", "2")}</code> là <i>bẫy kinh điển</i> khi học sinh ngộ nhận hai nhánh có tiết diện bằng nhau (<code>x = y</code>)! Thực tế vì <code>S₁ = 4S₂</code> nên khi nước bên nhánh rộng hạ xuống <code>x</code> thì bên nhánh hẹp phải dâng vọt lên <code>y = 4x</code>: giải <code>x + 4x = 8.0 cm ⇒ x = 1.6 cm</code> và mực nước nhánh nhỏ dâng cao thêm tới <code>y = 4 × 1.6 = <b>6.4 cm</b></code>!</li><li><b>d) [ĐÚNG]:</b> Tính từ mặt phân cách dầu – nước đi lên, mặt thoáng dầu cao <code>h<sub>d</sub> = 10.0 cm</code> còn mặt thoáng nước nhánh nhỏ cao <code>H<sub>n</sub> = 8.0 cm</code>, vậy mặt thoáng dầu cao hơn mặt thoáng nước đúng <code>10.0 − 8.0 = 2.0 cm</code> (kiểm tra theo mốc ban đầu: mặt dầu ở <code>+10.0 − 1.6 = +8.4 cm</code>, mặt nước nhánh nhỏ ở <code>+6.4 cm</code>, chênh nhau đúng <code>8.4 − 6.4 = 2.0 cm</code>).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'exp',
          topicId: 206,
          subExam: 3,
          sourceTag: 'EOES & Chuyên Lý Blackbox',
          promptHtml: 'Một hộp đen thụ động có ba chốt đầu ra ở vỏ hộp đánh số <code>1, 2, 3</code>; bên trong hộp gồm ba điện trở thuần <code>R₁, R₂, R₃</code> đấu hình sao (chữ <code>Y</code>) từ ba chốt tương ứng chụm vào một nút chung <code>O</code> giấu kín. Dùng ôm kế lý tưởng đo điện trở giữa từng cặp hai chốt (khi chốt thứ ba để hở) thu được: <code>R₁₂ = 11 Ω</code>, <code>R₂₃ = 18 Ω</code> và <code>R₁₃ = 17 Ω</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Tổng giá trị của cả ba điện trở bên trong hộp đen bằng <code>R₁ + R₂ + R₃ = 23 Ω</code>.', isTrue: true },
            { html: 'Giá trị riêng của từng điện trở nhánh hình sao lần lượt là <code>R₁ = 5 Ω</code>, <code>R₂ = 6 Ω</code> và <code>R₃ = 12 Ω</code>.', isTrue: true },
            { html: 'Nếu dùng một sợi dây dẫn điện trở không đáng kể nối tắt hai chốt <code>2</code> và <code>3</code> lại với nhau, điện trở tương đương đo giữa chốt <code>1</code> và cụm chốt <code>(2, 3)</code> bằng <code>14 Ω</code>.', isTrue: false },
            { html: 'Khi nối tắt hai chốt <code>2, 3</code> với nhau rồi đặt hiệu điện thế không đổi <code>U = 27 V</code> giữa chốt <code>1</code> và cụm <code>(2, 3)</code>, cường độ dòng điện đi qua chốt <code>3</code> bằng <code>2.0 A</code>.', isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Khi đo giữa hai chốt <code>i, j</code> và để hở chốt còn lại <code>k</code>, không có dòng điện rẽ qua nhánh hở <code>R<sub>k</sub></code> nên dòng điện đi nối tiếp từ chốt <code>i</code> qua nút ẩn <code>O</code> sang chốt <code>j</code>. Ta lập hệ ba phương trình tuyến tính đối xứng vòng quanh:</p><div class="math-block">R₁ + R₂ = 11 Ω, &nbsp;&nbsp; R₂ + R₃ = 18 Ω, &nbsp;&nbsp; R₁ + R₃ = 17 Ω &nbsp;⇒&nbsp; 2(R₁ + R₂ + R₃) = 11 + 18 + 17 = 46 Ω</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Cộng vế theo vế cả ba kết quả đo khi để hở chốt thứ ba rồi chia đôi ta được ngay tổng ba điện trở trong hộp đen: <code>R₁ + R₂ + R₃ = ${F("46", "2")} = 23 Ω</code>.</li><li><b>b) [ĐÚNG]:</b> Lần lượt lấy tổng <code>23 Ω</code> trừ đi từng cặp nối tiếp: <code>R₃ = 23 − R₁₂ = 23 − 11 = 12 Ω</code>; <code>R₁ = 23 − R₂₃ = 23 − 18 = 5 Ω</code>; và <code>R₂ = 23 − R₁₃ = 23 − 17 = 6 Ω</code> (thử lại: <code>5 + 6 = 11</code>, <code>6 + 12 = 18</code>, <code>5 + 12 = 17</code> khớp tuyệt đối).</li><li><b>c) [SAI]:</b> Khi nối tắt hai chốt <code>2</code> và <code>3</code>, sơ đồ mạch từ chốt <code>1</code> tới cụm <code>(2 ≡ 3)</code> biến thành cấu trúc <code>R₁ nt (R₂ // R₃)</code>. Cụm song song có điện trở <code>R<sub>2//3</sub> = ${F("R₂ · R₃", "R₂ + R₃")} = ${F("6 × 12", "6 + 12")} = ${F("72", "18")} = 4.0 Ω</code>, nên điện trở tương đương đo được chỉ bằng <code>R<sub>1,(23)</sub> = 5 + 4.0 = <b>9.0 Ω</b></code> (chứ không phải <code>14 Ω</code>).</li><li><b>d) [SAI]:</b> Đặt <code>U = 27 V</code> vào mạch <code>R<sub>1,(23)</sub> = 9.0 Ω</code> cho dòng điện tổng đi vào chốt <code>1</code> là <code>I₁ = ${F("27", "9.0")} = 3.0 A</code> và hiệu điện thế trên cụm song song là <code>U<sub>O,(23)</sub> = I₁ · R<sub>2//3</sub> = 3.0 × 4.0 = 12 V</code>. Vì dòng điện chia nhánh tỉ lệ nghịch với điện trở nên dòng qua chốt <code>3</code> (<code>R₃ = 12 Ω</code>) chỉ bằng <code>I₃ = ${F("12 V", "12 Ω")} = <b>1.0 A</b></code> (còn dòng <code>2.0 A</code> đi qua nhánh điện trở nhỏ hơn <code>R₂ = 6 Ω</code> ở chốt <code>2</code>!).</li></ul>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 201,
          subExam: 2,
          sourceTag: 'Savchenko & Vseros Gr.9',
          unit: 'N',
          acceptedAnswers: ['250', '250.0'],
          tolerance: { value: 250, relTol: 0.005, absTol: 0.5 },
          placeholder: 'Nhập lực kéo dây F của người thợ (N)...',
          promptHtml: 'Một người thợ sơn có khối lượng <code>m₁ = 60 kg</code> đứng trên một chiếc sàn treo khối lượng <code>m₂ = 15 kg</code>. Sàn treo gắn chặt vào trục một ròng rọc động nhẹ; một sợi dây cáp nhẹ không dãn có một đầu buộc cố định vào trần nhà, vòng xuống dưới ròng rọc động rồi vắt lên qua một ròng rọc cố định gắn trên trần nhà để thả đầu dây tự do xuống thẳng tay người thợ đang đứng trên sàn. Bỏ qua mọi ma sát, lấy <code>g = 10 m/s²</code>. Để tự kéo cả bản thân và sàn treo đi lên thẳng đứng đều, người thợ phải kéo đầu dây tự do hướng xuống với lực có độ lớn <code>F</code> bằng bao nhiêu niutơn (<code>N</code>)?',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Khối lượng người thợ <code>m₁ = 60 kg</code>, khối lượng sàn treo (kèm ròng rọc động nhẹ) <code>m₂ = 15 kg</code>, gia tốc trọng trường <code>g = 10 m/s²</code> ⇒ tổng trọng lượng của cả hệ (người + sàn treo) là <code>P<sub>hệ</sub> = (m₁ + m₂) · g = (60 + 15) × 10 = 750 N</code>. Khi người thợ kéo đầu dây tự do xuống với lực <code>F</code>, sợi dây nhẹ không ma sát có lực căng đồng nhất ở mọi tiết diện bằng <code>T = F</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Chọn toàn bộ khối <b>(Người thợ + Sàn treo + Ròng rọc động)</b> làm một hệ vật quy ước duy nhất (nhờ đó cặp nội lực ép – nâng <code>N</code> giữa chân người và mặt sàn tự triệt tiêu). Đếm các nhánh dây cắt qua mặt biên phía trên kéo hệ này đi lên thẳng đứng: có <code>2</code> nhánh dây đỡ dưới ròng rọc động cộng thêm <code>1</code> nhánh dây từ ròng rọc cố định kéo tay người thợ hướng lên, tổng cộng <code>3</code> nhánh lực căng hướng lên cân bằng với <code>P<sub>hệ</sub></code>:</p><div class="math-block">2T + T = (m₁ + m₂) · g &nbsp;⇔&nbsp; 3F = (m₁ + m₂) · g &nbsp;⇒&nbsp; F = ${F("(m₁ + m₂) · g", "3")}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay các số liệu <code>m₁ = 60 kg</code>, <code>m₂ = 15 kg</code>, <code>g = 10 m/s²</code> vào biểu thức lực kéo <code>F</code>:</p><div class="math-block">F = ${F("(60 + 15) × 10", "3")} = ${F("750", "3")} = <b>250 N</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên <code>kg · (m/s²) = N</code> (chuẩn xác). Kiểm chứng bằng cách tách riêng hai vật: với người thợ đi lên đều <code>F + N = m₁g ⇒ N = 600 − 250 = 350 N &gt; 0</code> (chân người vẫn đứng vững trên sàn, hệ khả thi vật lí!); với sàn treo đi lên đều <code>2F = m₂g + N ⇔ 2 × 250 = 150 + 350 = 500 N</code> (khớp 100%). <i>Bẫy sai lầm kinh điển nhất:</i> áp dụng máy móc công thức ròng rọc động khi người đứng dưới đất <code>F = ${F("750", "2")} = 375 N</code> (quên mất khi người đứng ngay trên sàn treo tự kéo dây xuống một lực <code>F</code> thì dây kéo người nhẹ bớt đi đúng một lượng <code>F</code>!).</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
        {
          type: 'short',
          points: 1.0,
          domain: 'thermo',
          topicId: 202,
          subExam: 3,
          sourceTag: 'EOES & BPhO IPC Calorimetry',
          unit: 'phút',
          acceptedAnswers: ['12', '12.0'],
          tolerance: { value: 12, relTol: 0.005, absTol: 0.05 },
          placeholder: 'Nhập thời gian nước đá nóng chảy (phút)...',
          promptHtml: 'Đun nóng đều một khối nước đá tinh khiết đang ở nhiệt độ ban đầu <code>t₀ = −20 °C</code> trong một bình nhiệt lượng kế cách nhiệt lý tưởng bằng dây đun điện trở có công suất tỏa nhiệt <code>P</code> không đổi (bỏ qua nhiệt dung của bình và dây đun). Theo dõi đồ thị nhiệt độ theo thời gian thấy mất đúng <code>τ₁ = 1.5 phút</code> đầu tiên để toàn bộ khối nước đá tăng nhiệt độ từ <code>−20 °C</code> lên tới điểm nóng chảy <code>0 °C</code>, và tiếp theo cần thêm khoảng thời gian <code>τ₂</code> để khối nước đá đó tan chảy hoàn toàn thành nước ở <code>0 °C</code>. Cho nhiệt dung riêng của nước đá <code>c<sub>đ</sub> = 2100 J/(kg·K)</code> và nhiệt nóng chảy riêng của nước đá <code>λ = 3.36 × 10⁵ J/kg</code>. Tính khoảng thời gian nóng chảy <code>τ₂</code> (theo đơn vị <code>phút</code>).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Độ tăng nhiệt độ của pha rắn nước đá ở giai đoạn đầu là <code>ΔT₁ = 0 − (−20) = 20 K</code> trong thời gian <code>τ₁ = 1.5 phút</code>; nhiệt dung riêng của nước đá <code>c<sub>đ</sub> = 2100 J/(kg·K)</code>; nhiệt nóng chảy riêng của nước đá ở <code>0 °C</code> là <code>λ = 3.36 × 10<sup>5</sup> J/kg = 336000 J/kg</code>. Khối lượng nước đá <code>m</code> và công suất đun <code>P</code> không đổi là hai ẩn phụ sẽ tự triệt tiêu khi lập tỉ số hai giai đoạn.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Do nguồn nhiệt cung cấp công suất không đổi <code>P</code> và không thất thoát nhiệt ra ngoài, nhiệt lượng khối nước đá hấp thụ trong mỗi giai đoạn tỉ lệ thuận với thời gian đun <code>Q = P · τ</code>:</p><div class="math-block">P · τ₁ = m · c<sub>đ</sub> · ΔT₁, &nbsp;&nbsp;&nbsp; P · τ₂ = m · λ &nbsp;⇒&nbsp; ${F("τ₂", "τ₁")} = ${F("λ", "c<sub>đ</sub> · ΔT₁")}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Vì biểu thức là tỉ số giữa hai khoảng thời gian <code>${F("τ₂", "τ₁")}</code>, ta giữ nguyên đơn vị <code>phút</code> của <code>τ₁ = 1.5 phút</code> để tính trực tiếp <code>τ₂</code>:</p><div class="math-block">τ₂ = τ₁ · ${F("λ", "c<sub>đ</sub> · ΔT₁")} = 1.5 × ${F("336000", "2100 × 20")} = 1.5 × ${F("336000", "42000")} = 1.5 × 8 = <b>12 phút</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên tỉ số nhiệt lượng riêng: <code>${F("J/kg", "[J/(kg·K)] · K")} = ${F("J/kg", "J/kg")}</code> (hoàn toàn không thứ nguyên, bằng <code>8</code>), nhân với <code>τ₁ (phút)</code> trả về đúng đơn vị <code>phút</code>. Ý nghĩa vật lí: năng lượng cần để bẻ gãy liên kết mạng tinh thể băng ở <code>0 °C</code> lớn gấp <code>8</code> lần năng lượng làm băng ấm thêm <code>20 °C</code>! <i>Bẫy cần tránh:</i> thay nhầm nhiệt dung riêng của nước lỏng <code>4200 J/(kg·K)</code> thay cho nước đá <code>2100 J/(kg·K)</code> (dẫn đến đáp số sai một nửa là <code>6 phút</code>), hoặc cộng cả tổng thời gian <code>τ₁ + τ₂ = 13.5 phút</code> trong khi đề hỏi riêng thời gian nóng chảy <code>τ₂</code>.</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
        {
          type: 'short',
          points: 1.0,
          domain: 'elec',
          topicId: 203,
          subExam: 4,
          sourceTag: 'Chuyên Lý & All-Russian Gr.9',
          unit: 'W',
          acceptedAnswers: ['24', '24.0'],
          tolerance: { value: 24, relTol: 0.005, absTol: 0.1 },
          placeholder: 'Nhập công suất cực đại P_max (W)...',
          promptHtml: 'Cho mạch điện kín gồm một nguồn điện không đổi có suất điện động <code>E = 24 V</code> và điện trở trong <code>r</code> mắc nối tiếp với một biến trở <code>R</code>. Khi điều chỉnh biến trở lần lượt nhận hai giá trị <code>R₁ = 4.0 Ω</code> hoặc <code>R₂ = 9.0 Ω</code> thì công suất tỏa nhiệt trên biến trở trong hai trường hợp này bằng nhau (<code>P₁ = P₂</code>). Tính công suất tỏa nhiệt cực đại <code>P<sub>max</sub></code> trên biến trở khi tiếp tục điều chỉnh giá trị <code>R</code> (theo đơn vị <code>W</code>).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Các thông số đã cho hoàn toàn ở đơn vị chuẩn SI: suất điện động nguồn <code>E = 24 V</code>, hai giá trị biến trở <code>R₁ = 4.0 Ω</code> và <code>R₂ = 9.0 Ω</code> (<code>R₁ ≠ R₂</code>) cho cùng một mức công suất tiêu thụ <code>P₁ = P₂</code> trên biến trở; điện trở trong <code>r (Ω)</code> của nguồn là hằng số dương cần tìm trung gian.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Theo định luật Ohm toàn mạch, cường độ dòng điện là <code>I = ${F("E", "R + r")}</code> nên công suất tỏa nhiệt trên biến trở <code>R</code> là <code>P = I² · R = ${F("E² · R", "(R + r)²")}</code>, quy về phương trình bậc hai đối với ẩn <code>R</code> là <code>P · R² − (E² − 2Pr) · R + P · r² = 0</code>. Vì <code>R₁, R₂</code> là hai nghiệm của phương trình cùng một giá trị <code>P</code> nên theo định lý Viète tích hai nghiệm thỏa mãn <code>R₁ · R₂ = ${F("P · r²", "P")} = r²</code>, và công suất đạt cực đại khi phối hợp trở kháng <code>R<sub>opt</sub> = r</code>:</p><div class="math-block">r = √(R₁ · R₂), &nbsp;&nbsp;&nbsp;&nbsp; P<sub>max</sub> = ${F("E²", "4r")} = ${F("E²", "4 · √(R₁ · R₂)")}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay <code>R₁ = 4.0 Ω</code>, <code>R₂ = 9.0 Ω</code> và <code>E = 24 V</code> vào hệ thức giải:</p><div class="math-block">r = √(4.0 × 9.0) = √36 = 6.0 Ω &nbsp;⇒&nbsp; P<sub>max</sub> = ${F("24²", "4 × 6.0")} = ${F("576", "24")} = <b>24 W</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>${F("V²", "Ω")} = W</code> (đúng). Thử lại trực tiếp với <code>r = 6.0 Ω</code>: tại <code>R₁ = 4.0 Ω</code> có <code>P₁ = (${F("24", "4 + 6")})² × 4 = 2.4² × 4 = 23.04 W</code>; tại <code>R₂ = 9.0 Ω</code> có <code>P₂ = (${F("24", "9 + 6")})² × 9 = 1.6² × 9 = 23.04 W = P₁</code>, và cả hai đều nhỏ hơn đỉnh cực đại <code>P<sub>max</sub> = 24.00 W</code> tại <code>R = 6.0 Ω</code>! <i>Bẫy cần tránh:</i> lấy trung bình cộng <code>r = ${F("4.0 + 9.0", "2")} = 6.5 Ω</code> thay cho trung bình nhân <code>6.0 Ω</code>, hoặc tính dừng ở <code>23.04 W</code> mà quên đề hỏi <code>P<sub>max</sub></code>!</p>`
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 7 (CẤP 3 · LỚP 10–11): TUYỂN CHỌN ĐỘI TUYỂN MỸ F=MA & BRITISH PHO
       ====================================================================== */
    {
      id: 'phys_exam_07',
      level: 3,
      sourceBadge: 'F=ma (AAPT) & BPhO',
      title: 'Đề Thi Số 7 (Cấp 3): Tuyển Chọn Đội Tuyển Mỹ F=ma & British Physics Olympiad',
      subtitle: 'Nhiệt dung mol quá trình đa biến, quá độ nạp tụ RC, giao thoa khe Young, vật trượt trên nêm di động, sóng dừng dây hai đầu cố định, va chạm mềm lò xo và hồi quy con lắc đo g.',
      description: 'Đề thi chuẩn quốc tế Khối 10–11 kết hợp tốc độ nhận diện bảo toàn va chạm – dao động đặc trưng của F=ma (Mỹ) với tư duy sai số thực nghiệm và mạch quá độ của BPhO (Anh).',
      durationMinutes: 75,
      questions: [
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'thermo',
          topicId: 302,
          subExam: 4,
          sourceTag: 'Savchenko Thermodynamics',
          promptHtml: 'Một lượng khí lý tưởng đơn nguyên tử (<code>C<sub>V</sub> = 3R/2</code>) thực hiện quá trình dãn nở sao cho áp suất luôn tỉ lệ thuận với thể tích (<code>p = α·V</code> với <code>α</code> là hằng số dương). Nhiệt dung mol <code>C = δQ / (n·dT)</code> của khí trong quá trình này bằng:',
          options: [
            { key: 'A', html: '<code>1.5 R</code>' },
            { key: 'B', html: '<code>2.0 R</code>' },
            { key: 'C', html: '<code>2.5 R</code>' },
            { key: 'D', html: '<code>3.0 R</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Kết hợp phương trình quá trình <code>p = α · V</code> với phương trình trạng thái Clapeyron – Mendeleev <code>p · V = n · R · T</code>, ta có <code>α · V² = n · R · T</code>. Lấy vi phân hai vế để tìm mối liên hệ giữa công vi phân <code>δA = p · dV</code> và độ tăng nhiệt độ <code>dT</code>: <code>2α · V · dV = n · R · dT ⇔ 2p · dV = n · R · dT ⇒ δA = p · dV = ${F('1', '2')}n · R · dT</code>. Thay vào Nguyên lý I Nhiệt động lực học <code>δQ = dU + δA</code> với nội năng khí đơn nguyên tử <code>dU = n · C<sub>V</sub> · dT = ${F('3', '2')}n · R · dT</code>:</p><div class="math-block">δQ = ${F('3', '2')}n · R · dT + ${F('1', '2')}n · R · dT = 2.0 · n · R · dT &nbsp;⇒&nbsp; C = ${F('δQ', 'n · dT')} = <b>2.0 R</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>1.5 R = ${F('3', '2')}R</code> là nhiệt dung mol đẳng tích <code>C<sub>V</sub></code> (ứng với công sinh ra bằng <code>0</code>), bỏ sót hoàn toàn phần công dãn nở <code>δA = ${F('1', '2')}nRdT</code>.</li><li><b>Phương án B [ĐÚNG]:</b> Tổng đóng góp của biến thiên nội năng (<code>1.5 R</code>) và công dãn nở tuyến tính qua gốc tọa độ (<code>0.5 R</code>) cho chính xác <code>C = 2.0 R</code> (hoặc áp dụng công thức đa biến <code>p · V<sup>k</sup> = const</code> với <code>k = −1</code>: <code>C = C<sub>V</sub> + ${F('R', '1 − k')} = 1.5R + ${F('R', '1 − (−1)')} = 2.0 R</code>).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>2.5 R = ${F('5', '2')}R</code> là nhiệt dung mol <b>đẳng áp</b> <code>C<sub>p</sub></code> (khi đó <code>p = const</code> nên <code>p · dV = n · R · dT</code> gấp đôi công của quá trình <code>p = αV</code> cho cùng độ tăng <code>dT</code>!).</li><li><b>Phương án D [SAI]:</b> Giá trị <code>3.0 R</code> mắc lỗi biến đổi sai vi phân từ <code>αV² = nRT</code> (quên hệ số đạo hàm <code>2</code> trước <code>V · dV</code> hoặc cộng nhầm <code>1.5 R + 1.5 R</code>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'elec',
          topicId: 303,
          subExam: 4,
          sourceTag: 'USAPhO / BPhO',
          promptHtml: 'Một tụ điện có điện dung <code>C = 10 μF</code> ban đầu chưa tích điện được mắc nối tiếp với điện trở <code>R = 50 Ω</code> và khóa <code>K</code> vào nguồn điện một chiều lý tưởng có suất điện động <code>E = 10 V</code>. Tổng nhiệt lượng tỏa ra trên điện trở <code>R</code> kể từ lúc đóng khóa <code>K</code> tới khi tụ tích điện hoàn toàn là:',
          options: [
            { key: 'A', html: '<code>0 mJ</code>' },
            { key: 'B', html: '<code>1.00 mJ</code>' },
            { key: 'C', html: '<code>0.50 mJ</code>' },
            { key: 'D', html: '<code>2.00 mJ</code>' }
          ],
          correctOption: 'C',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Đổi điện dung sang đơn vị chuẩn SI: <code>C = 10 μF = 1.0 × 10<sup>−5</sup> F</code>, suất điện động <code>E = 10 V</code>. Ban đầu tụ chưa tích điện (<code>q₀ = 0, W₀ = 0</code>); khi quá trình quá độ kết thúc, dòng nạp tắt (<code>i = 0</code>) và điện tích cuối trên tụ là <code>Q = C · E</code>. Trong suốt quá trình đó, nguồn điện một chiều không đổi đã dịch chuyển điện lượng <code>Q</code> qua suất điện động <code>E</code> nên thực hiện tổng công nguồn là <code>A<sub>ng</sub> = Q · E = C · E²</code>, trong khi năng lượng tĩnh điện tích trữ trong tụ chỉ là <code>W<sub>C</sub> = ${F('1', '2')}C · E²</code>. Theo định luật bảo toàn năng lượng, phần chênh lệch bắt buộc tỏa thành nhiệt Joule trên điện trở <code>R</code> (hoàn toàn không phụ thuộc vào độ lớn của <code>R</code>!):</p><div class="math-block">Q<sub>nhiệt</sub> = A<sub>ng</sub> − W<sub>C</sub> = C · E² − ${F('1', '2')}C · E² = ${F('1', '2')}C · E² = ${F('1', '2')} × 1.0 × 10<sup>−5</sup> × 10² = 5.0 × 10<sup>−4</sup> J = <b>0.50 mJ</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>0 mJ</code> mắc ngộ nhận rằng khi ổn định dòng bằng <code>0</code> thì không tỏa nhiệt (quên mất dòng điện quá độ <code>i(t) = ${F('E', 'R')}e<sup>−t/(RC)</sup></code> đã chạy qua <code>R</code> trong suốt thời gian nạp tụ!).</li><li><b>Phương án B [SAI]:</b> Giá trị <code>1.00 mJ = C · E²</code> là <b>tổng công của nguồn điện</b>, quên trừ đi <code>0.50 mJ</code> năng lượng điện trường đang nằm lưu trữ giữa hai bản tụ điện.</li><li><b>Phương án C [ĐÚNG]:</b> Khi nạp tụ từ nguồn áp không đổi từ trạng thái chưa tích điện, hiệu suất nạp năng lượng luôn bằng <code>50%</code>: đúng <code>0.50 mJ</code> tích vào tụ và đúng <code>0.50 mJ</code> tỏa nhiệt trên <code>R</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>2.00 mJ</code> mắc lỗi nhân đôi công nguồn (hoặc thay nhầm <code>R = 50 Ω</code> vào công thức công suất tĩnh <code>${F('E²', 'R')} = 2.0 W</code> rồi nhầm đơn vị Watt thành miliJoule!).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 304,
          subExam: 2,
          sourceTag: 'BPhO Wave Optics',
          promptHtml: 'Trong thí nghiệm giao thoa khe Young với <code>a = 1.5 mm</code>, <code>L = 1.5 m</code> và bước sóng đơn sắc <code>λ = 0.50 μm</code>, trên đoạn trường giao thoa rộng <code>MN = 6.2 mm</code> đối xứng hai bên vân sáng trung tâm có tổng cộng bao nhiêu vân sáng?',
          options: [
            { key: 'A', html: '<code>11</code> vân sáng' },
            { key: 'B', html: '<code>12</code> vân sáng' },
            { key: 'C', html: '<code>14</code> vân sáng' },
            { key: 'D', html: '<code>13</code> vân sáng' }
          ],
          correctOption: 'D',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Đổi đồng bộ sang hệ SI để tính khoảng vân <code>i</code>: <code>λ = 0.50 × 10<sup>−6</sup> m</code>, <code>L = 1.5 m</code>, <code>a = 1.5 × 10<sup>−3</sup> m</code> ⇒ <code>i = ${F('λ · L', 'a')} = ${F('0.50 × 10<sup>−6</sup> × 1.5', '1.5 × 10<sup>−3</sup>')} = 0.50 × 10<sup>−3</sup> m = 0.50 mm</code>. Vì vùng giao thoa <code>MN = 6.2 mm</code> nằm đối xứng qua vân sáng trung tâm <code>O (x = 0)</code> nên tọa độ các điểm trên đoạn <code>MN</code> chạy từ <code>x<sub>M</sub> = −${F('6.2', '2')} = −3.1 mm</code> đến <code>x<sub>N</sub> = +3.1 mm</code>. Vị trí các vân sáng thỏa mãn <code>x<sub>s</sub> = k · i</code> với <code>k ∈ ℤ</code>:</p><div class="math-block">−3.1 ≤ 0.50 · k ≤ 3.1 &nbsp;⇔&nbsp; −6.2 ≤ k ≤ +6.2 &nbsp;⇒&nbsp; k ∈ {−6, −5, ..., 0, ..., +5, +6} &nbsp;(<b>13</b> giá trị nguyên)</div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>11</code> vân sáng xuất phát từ lỗi bỏ đi cả hai bậc biên <code>k = ±6</code> (mặc dù <code>|x<sub>±6</sub>| = 6 × 0.50 = 3.0 mm &lt; 3.1 mm</code> nằm hoàn toàn bên trong đoạn <code>MN</code>!).</li><li><b>Phương án B [SAI]:</b> Giá trị <code>12</code> vân sáng là <i>bẫy đếm thiếu số 0 kinh điển</i>: học sinh thấy mỗi nửa trường có bậc nguyên cực đại <code>6</code> nên lấy <code>2 × 6 = 12</code> mà quên cộng vân sáng trung tâm <code>k = 0</code> (hoặc đây là tổng số <i>vân tối</i> vì <code>−6.2 ≤ k + 0.5 ≤ 6.2</code> có <code>12</code> vân tối!).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>14</code> vân sáng mắc lỗi cộng dư <code>2</code> lần vân trung tâm (<code>2 × (6 + 1) = 14</code>) hoặc làm tròn lên <code>6.2 → 7</code>.</li><li><b>Phương án D [ĐÚNG]:</b> Công thức chuẩn cho miền đối xứng là <code>N<sub>s</sub> = 2 · ⌊${F('MN', '2i')}⌋ + 1 = 2 × ⌊6.2⌋ + 1 = 2 × 6 + 1 = 13</code> vân sáng.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'mech',
          topicId: 301,
          subExam: 1,
          sourceTag: 'F=ma Movable Wedge Cluster',
          promptHtml: 'Trên mặt sàn nằm ngang hoàn toàn nhẵn có đặt một chiếc nêm nhẵn khối lượng <code>M = 3.0 kg</code> đang đứng yên (mặt dốc nối tiếp êm với sàn và đủ cao). Một vật nhỏ khối lượng <code>m = 1.0 kg</code> trượt ngang với tốc độ <code>v₀ = 8.0 m/s</code> leo lên nêm rồi lại trượt ngược trở xuống rời khỏi chân nêm. Lấy <code>g = 10 m/s²</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Trong suốt quá trình tương tác, tổng động lượng theo phương ngang của hệ <code>(m + M)</code> luôn bảo toàn và bằng <code>8.0 kg·m/s</code>.', isTrue: true },
            { html: 'Tại thời điểm vật <code>m</code> đạt độ cao lớn nhất trên nêm, cả vật và nêm đều chuyển động ngang cùng tốc độ <code>2.0 m/s</code> đối với sàn.', isTrue: true },
            { html: 'Độ cao cực đại mà vật <code>m</code> leo lên được trên nêm là <code>3.2 m</code>.', isTrue: false },
            { html: 'Sau khi trượt ngược trở xuống và rời hẳn khỏi chân nêm, vật <code>m</code> chuyển động ngược chiều ban đầu với tốc độ <code>4.0 m/s</code> đối với sàn.', isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Xét hệ hai vật <code>(m = 1.0 kg, M = 3.0 kg)</code> trên sàn ngang nhẵn. Theo phương thẳng đứng, phản lực của sàn thay đổi khi vật leo dốc nên động lượng thẳng đứng <i>không</i> bảo toàn; nhưng theo <b>phương ngang</b> không có bất kỳ ngoại lực nào tác dụng lên hệ nên thành phần động lượng ngang <code>Pₓ</code> bảo toàn tuyệt đối. Đồng thời mọi bề mặt đều nhẵn và chân nêm nối tiếp êm nên cơ năng toàn phần của hệ được bảo toàn trong suốt hành trình:</p><div class="math-block">Pₓ = m · v₀ = m · vₓ + M · Vₓ = const, &nbsp;&nbsp;&nbsp;&nbsp; W = ${F('1', '2')}m · v₀² = ${F('1', '2')}m · v² + ${F('1', '2')}M · Vₓ² + m · g · h</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Tổng ngoại lực chiếu lên trục ngang bằng không trong suốt quá trình vật leo lên và trượt xuống, nên động lượng ngang của hệ giữ không đổi bằng giá trị ban đầu: <code>Pₓ = m · v₀ = 1.0 × 8.0 = 8.0 kg·m/s</code>.</li><li><b>b) [ĐÚNG]:</b> Tại thời điểm vật <code>m</code> đạt đỉnh cao nhất <code>h<sub>max</sub></code> trên mặt nêm, vận tốc của vật đối với nêm bằng không (thành phần thẳng đứng <code>v<sub>y</sub> = 0</code> và vật không trượt thêm dọc nêm), tức cả vật và nêm có cùng vận tốc ngang <code>V<sub>chung</sub></code> đối với sàn: <code>(m + M)V<sub>chung</sub> = m · v₀ ⇒ V<sub>chung</sub> = ${F('8.0', '1.0 + 3.0')} = 2.0 m/s</code>.</li><li><b>c) [SAI]:</b> Áp dụng bảo toàn cơ năng tại đỉnh cao nhất: <code>${F('1', '2')}m · v₀² = ${F('1', '2')}(m + M)V<sub>chung</sub>² + m · g · h<sub>max</sub></code>. Thay số: <code>${F('1', '2')} × 1.0 × 8.0² = ${F('1', '2')} × (1.0 + 3.0) × 2.0² + 1.0 × 10 · h<sub>max</sub> ⇔ 32 = 8 + 10h<sub>max</sub> ⇒ h<sub>max</sub> = <b>2.4 m</b></code>. Con số <code>3.2 m = ${F('v₀²', '2g')}</code> là bẫy quên mất động năng tịnh tiến <code>8 J</code> của hệ khối tâm (chỉ đúng khi nêm bị gắn chết cố định vào sàn!).</li><li><b>d) [ĐÚNG]:</b> Khi vật trượt ngược xuống rời hẳn khỏi chân nêm về lại mặt sàn ngang (<code>h = 0</code>), hệ hai phương trình bảo toàn động lượng ngang <code>m · v₀ = m · v₁ + M · V₁</code> và bảo toàn động năng <code>${F('1', '2')}m · v₀² = ${F('1', '2')}m · v₁² + ${F('1', '2')}M · V₁²</code> trùng khít với bài toán va chạm đàn hồi xuyên tâm một chiều! Do đó vận tốc cuối của vật <code>m</code> là <code>v₁ = ${F('m − M', 'm + M')}v₀ = ${F('1.0 − 3.0', '1.0 + 3.0')} × 8.0 = −4.0 m/s</code> (dấu âm chứng tỏ vật chuyển động ngược chiều ban đầu với tốc độ <code>4.0 m/s</code>, còn nêm tiến về trước với <code>V₁ = +4.0 m/s</code>).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'wave',
          topicId: 305,
          subExam: 3,
          sourceTag: 'Sóng Dừng Hai Đầu Cố Định',
          promptHtml: 'Một sợi dây đàn hồi mảnh dài <code>L = 1.20 m</code> căng ngang có <b>hai đầu giữ cố định</b>. Biết tốc độ truyền sóng ngang trên dây không đổi và bằng <code>v = 48 m/s</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Tần số nhỏ nhất (âm cơ bản) tạo ra được sóng dừng ổn định trên sợi dây này là <code>f₀ = 20 Hz</code>.', isTrue: true },
            { html: 'Khi kích thích dây bằng tần số <code>f = 60 Hz</code>, trên dây xuất hiện sóng dừng gồm <code>3</code> bụng sóng và <code>4</code> nút sóng (tính cả hai đầu dây).', isTrue: true },
            { html: 'Nếu điều chỉnh tần số nguồn rung bằng <code>f = 50 Hz</code> thì trên dây vẫn hình thành sóng dừng ổn định.', isTrue: false },
            { html: 'Khi có sóng dừng ở tần số <code>60 Hz</code>, hai phần tử dây thuộc hai bó sóng liền kề nhau luôn dao động cùng pha với nhau.', isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Sợi dây dài <code>L = 1.20 m</code> có hai đầu giữ cố định nên hai đầu bắt buộc phải là hai nút sóng. Điều kiện cộng hưởng hình thành sóng dừng ổn định là chiều dài dây bằng một số nguyên lần nửa bước sóng (<code>L = k · ${F('λ', '2')}</code> với <code>k ∈ ℕ*</code> là số bó sóng / số bụng sóng):</p><div class="math-block">L = k · ${F('v', '2f')} &nbsp;⇒&nbsp; f<sub>k</sub> = k · ${F('v', '2L')} = k · f₀, &nbsp;&nbsp;&nbsp; u(x, t) = A<sub>b</sub> · sin(${F('kπx', 'L')}) · cos(2πf<sub>k</sub>t + φ)</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Tần số nhỏ nhất (họa âm bậc 1 / âm cơ bản ứng với <code>k = 1</code> bó sóng) là <code>f₀ = ${F('v', '2L')} = ${F('48', '2 × 1.20')} = ${F('48', '2.40')} = 20 Hz</code>.</li><li><b>b) [ĐÚNG]:</b> Khi kích thích ở tần số <code>f = 60 Hz</code>, bậc họa âm là <code>k = ${F('f', 'f₀')} = ${F('60', '20')} = 3 ∈ ℕ*</code>. Trên dây hình thành <code>k = 3</code> bó sóng nguyên, tương ứng có đúng <code>3</code> bụng sóng và <code>k + 1 = 3 + 1 = 4</code> nút sóng (tính cả hai nút ở hai đầu cố định).</li><li><b>c) [SAI]:</b> Với dây hai đầu cố định, chỉ các tần số riêng là bội số nguyên của <code>f₀ = 20 Hz</code> (tức <code>20 Hz, 40 Hz, 60 Hz, 80 Hz, ...</code>) mới tạo được sóng dừng ổn định. Tại <code>f = 50 Hz</code>, tỉ số <code>${F('50', '20')} = 2.5</code> không phải số nguyên nên sóng phản xạ triệt tiêu rối loạn với sóng tới, <b>không thể hình thành sóng dừng hai đầu cố định</b> (<code>50 Hz = 5 × 10 Hz</code> là bẫy công thức của dây một đầu cố định – một đầu tự do!).</li><li><b>d) [SAI]:</b> Trong phương trình sóng dừng <code>u(x, t) = A<sub>b</sub> · sin(${F('3πx', 'L')}) · cos(ωt + φ)</code>, thừa số biên độ không gian <code>sin(${F('3πx', 'L')})</code> <b>đổi dấu</b> mỗi khi đi qua một nút sóng! Do đó các điểm nằm trên cùng một bó sóng thì dao động cùng pha, còn hai phần tử thuộc <b>hai bó sóng liền kề nhau luôn dao động ngược pha nhau</b> (lệch pha <code>π rad</code>: khi bó này vồng lên cực đại thì bó kế bên võng xuống cực tiểu).</li></ul>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 301,
          subExam: 3,
          sourceTag: 'F=ma (AAPT USA)',
          unit: 'm/s',
          acceptedAnswers: ['4', '4.0'],
          tolerance: { value: 4, relTol: 0.005, absTol: 0.02 },
          placeholder: 'Nhập tốc độ của quả cầu M...',
          promptHtml: 'Trên mặt bàn nằm ngang hoàn toàn nhẵn, một quả cầu nhỏ khối lượng <code>m = 1.0 kg</code> chuyển động thẳng với tốc độ <code>v₀ = 10 m/s</code> đến va chạm hoàn toàn đàn hồi xuyên tâm vào quả cầu thứ hai có khối lượng <code>M = 4.0 kg</code> đang đứng yên. Tính tốc độ <code>V</code> của quả cầu <code>M</code> ngay sau va chạm (theo đơn vị m/s).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Chọn trục tọa độ <code>Ox</code> trùng phương chuyển động, chiều dương là chiều vận tốc đầu của quả cầu nhỏ. Mọi đại lượng đã chuẩn SI: <code>m = 1.0 kg</code>, vận tốc đầu <code>v₀ = +10 m/s</code>; quả cầu bia <code>M = 4.0 kg</code> ban đầu đứng yên (<code>V₀ = 0 m/s</code>). Mặt bàn nhẵn nên trọng lực và phản lực tự triệt tiêu theo phương đứng, hệ hai quả cầu hoàn toàn cô lập theo phương ngang.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Gọi <code>v</code> và <code>V</code> lần lượt là vận tốc đại số của <code>m</code> và <code>M</code> ngay sau va chạm. Vì va chạm là <b>hoàn toàn đàn hồi xuyên tâm</b> nên cả động lượng dọc trục <code>Ox</code> lẫn tổng động năng cơ học đều được bảo toàn:</p><div class="math-block">m · v₀ = m · v + M · V &nbsp;&nbsp;và&nbsp;&nbsp; ${F('1', '2')}m · v₀² = ${F('1', '2')}m · v² + ${F('1', '2')}M · V²</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Viết lại hệ dưới dạng <code>m(v₀ − v) = M · V</code> và <code>m(v₀ − v)(v₀ + v) = M · V²</code>; chia vế với vế (với <code>V ≠ 0</code>) được hệ thức tốc độ tách rời <code>v₀ + v = V ⇒ v = V − v₀</code>. Thế vào phương trình động lượng: <code>m · v₀ = m(V − v₀) + M · V ⇒ (m + M)V = 2m · v₀</code>:</p><div class="math-block">V = ${F('2 · m · v₀', 'm + M')} = ${F('2 × 1.0 × 10', '1.0 + 4.0')} = ${F('20', '5.0')} = <b>4.0 m/s</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>${F('kg · (m/s)', 'kg')} = m/s</code> (đúng). Suy ra vận tốc quả cầu nhỏ sau va chạm là <code>v = 4.0 − 10 = −6.0 m/s</code> (bật ngược lại); kiểm tra động lượng <code>1.0 × (−6.0) + 4.0 × 4.0 = +10 kg·m/s = m·v₀</code> và động năng <code>${F('1', '2')} × 1.0 × 36 + ${F('1', '2')} × 4.0 × 16 = 18 + 32 = 50 J = ${F('1', '2')} × 1.0 × 10²</code> (khớp <code>100%</code>!). <i>Bẫy cần tránh:</i> dùng nhầm công thức va chạm mềm dính vào nhau <code>V<sub>G</sub> = ${F('m · v₀', 'm + M')} = 2.0 m/s</code> (quên thừa số <code>2</code> của quá trình đàn hồi bật tách!).</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
        {
          type: 'short',
          points: 1.0,
          domain: 'wave',
          topicId: 305,
          subExam: 1,
          sourceTag: 'Physics Bowl / F=ma',
          unit: 'N',
          acceptedAnswers: ['8.5'],
          tolerance: { value: 8.5, relTol: 0.005, absTol: 0.03 },
          placeholder: 'Nhập lực đàn hồi cực đại (N)...',
          promptHtml: 'Một con lắc lò xo treo thẳng đứng gồm lò xo nhẹ độ cứng <code>k = 100 N/m</code> và vật nhỏ khối lượng <code>m = 0.25 kg</code>. Lấy <code>g = 10 m/s²</code>. Kích thích cho vật dao động điều hòa theo phương thẳng đứng với biên độ <code>A = 6.0 cm</code>. Tính độ lớn cực đại của lực đàn hồi <code>F<sub>đh,max</sub></code> mà lò xo tác dụng lên điểm treo (theo đơn vị N).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Đổi biên độ dao động về mét chuẩn SI: <code>A = 6.0 cm = 0.060 m</code>. Các đại lượng còn lại đã ở chuẩn SI: độ cứng lò xo <code>k = 100 N/m</code>, khối lượng vật treo <code>m = 0.25 kg</code>, gia tốc trọng trường <code>g = 10 m/s²</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Khác với con lắc lò xo nằm ngang, ở vị trí cân bằng (VTCB) của con lắc lò xo treo thẳng đứng, lò xo đã bị dãn tĩnh sẵn một đoạn <code>Δl₀</code> sao cho <code>k · Δl₀ = m · g</code>. Khi vật dao động điều hòa với biên độ <code>A</code> quanh VTCB, tại vị trí biên dưới thấp nhất lò xo có tổng độ biến dạng dãn lớn nhất <code>Δl<sub>max</sub> = Δl₀ + A</code>, sinh ra lực đàn hồi cực đại kéo điểm treo:</p><div class="math-block">Δl₀ = ${F('m · g', 'k')}, &nbsp;&nbsp;&nbsp; F<sub>đh,max</sub> = k · Δl<sub>max</sub> = k · (Δl₀ + A) = m · g + k · A</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Tính độ dãn tĩnh <code>Δl₀</code> rồi thay số tường minh vào biểu thức lực đàn hồi cực đại:</p><div class="math-block">Δl₀ = ${F('0.25 × 10', '100')} = 0.025 m = 2.5 cm &nbsp;⇒&nbsp; F<sub>đh,max</sub> = 100 × (0.025 + 0.060) = 100 × 0.085 = <b>8.5 N</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>(N/m) × m = N</code> (hoặc <code>m·g + k·A = 2.5 N + 6.0 N = 8.5 N</code>, hoàn toàn thống nhất). Lưu ý vì <code>A = 6.0 cm &gt; Δl₀ = 2.5 cm</code> nên trong mỗi chu kỳ lò xo đi qua vị trí tự nhiên (<code>F<sub>đh,min</sub> = 0 N</code>) và bị nén cực đại ở biên trên một đoạn <code>3.5 cm</code> (lực đẩy điểm treo <code>3.5 N</code>). <i>Bẫy sai lầm chí mạng:</i> đánh đồng <i>lực đàn hồi cực đại</i> (<code>k(Δl₀ + A) = 8.5 N</code>) với <i>lực kéo về (hồi phục) cực đại</i> (<code>F<sub>kv,max</sub> = k · A = 100 × 0.060 = 6.0 N</code>), hoặc quên đổi <code>6.0 cm</code> ra <code>0.060 m</code>!</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
        {
          type: 'short',
          points: 1.0,
          domain: 'exp',
          topicId: 306,
          subExam: 3,
          sourceTag: 'BPhO Experimental Round',
          unit: '%',
          acceptedAnswers: ['2', '2.0'],
          tolerance: { value: 2.0, relTol: 0.01, absTol: 0.02 },
          placeholder: 'Nhập sai số tỉ đối cực đại δg (%)...',
          promptHtml: 'Trong thí nghiệm đo gia tốc trọng trường theo công thức <code>g = 4π²L / T²</code>, chiều dài hiệu dụng của con lắc đơn được đo là <code>L = 80.0 ± 0.8 cm</code> và chu kỳ dao động nhỏ được xác định là <code>T = 1.800 ± 0.009 s</code> (bỏ qua sai số của số <code>π</code>). Tính sai số tỉ đối cực đại <code>δg</code> của phép đo <code>g</code> (theo đơn vị %).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Chiều dài trung bình <code>L̄ = 80.0 cm = 0.800 m</code> kèm sai số tuyệt đối <code>ΔL = 0.8 cm = 0.008 m</code>; chu kỳ trung bình <code>T̄ = 1.800 s</code> kèm sai số tuyệt đối <code>ΔT = 0.009 s</code>. Vì sai số tỉ đối là tỉ số của hai đại lượng cùng đơn vị (<code>${F('ΔL', 'L̄')}</code> và <code>${F('ΔT', 'T̄')}</code>) nên không phụ thuộc việc để <code>cm</code> hay đổi sang <code>m</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Lấy lôgarit tự nhiên hai vế công thức gián tiếp <code>g = ${F('4π² · L', 'T²')}</code> được <code>ln g = ln(4π²) + ln L − 2 ln T</code> (với <code>4π²</code> là hằng số chính xác không sai số). Vi phân và lấy tổng trị tuyệt đối các thành phần để xác định <b>sai số tỉ đối cực đại</b> theo quy tắc truyền sai số:</p><div class="math-block">δg = ${F('Δg', 'ḡ')} = δL + 2 · δT = ${F('ΔL', 'L̄')} + 2 · ${F('ΔT', 'T̄')}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Tính riêng từng sai số tỉ đối phần trăm của chiều dài <code>L</code> và chu kỳ <code>T</code> rồi cộng có trọng số bậc lũy thừa:</p><div class="math-block">δL = ${F('0.8', '80.0')} × 100% = 1.0%, &nbsp;&nbsp; δT = ${F('0.009', '1.800')} × 100% = 0.5% &nbsp;⇒&nbsp; δg = 1.0% + 2 × 0.5% = <b>2.0%</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Cả <code>δL</code> và <code>δT</code> đều là tỉ số không thứ nguyên biểu diễn theo <code>%</code>. Kiểm tra bằng phương pháp cực trị biên trực tiếp: giá trị <code>g</code> lớn nhất có thể khi <code>L</code> cực đại (<code>1.01 L̄</code>) đồng thời <code>T</code> cực tiểu (<code>0.995 T̄</code>) cho <code>${F('1.01', '0.995²')} ≈ ${F('1.01', '0.990025')} ≈ 1.0202</code> (tức lệch đúng <code>+2.0%</code>!). <i>Hai bẫy sai lầm phổ biến:</i> (1) quên nhân hệ số mũ <code>2</code> của <code>T²</code> (tính nhầm <code>1.0% + 0.5% = 1.5%</code>); (2) thấy <code>T²</code> ở mẫu số nên đặt dấu trừ <code>δL − 2δT = 0%</code> (sai bản chất vì sai số ngẫu nhiên hai phép đo có thể lệch ngược chiều làm sai số thương số cộng dồn!).</p>`
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 8 (CẤP 3 · LỚP 10–11): OLYMPIC TRUYỀN THỐNG 30/4 & DUYÊN HẢI BẮC BỘ
       ====================================================================== */
    {
      id: 'phys_exam_08',
      level: 3,
      sourceBadge: 'Olympic 30/4 & Duyên Hải',
      title: 'Đề Thi Số 8 (Cấp 3): Olympic Truyền Thống 30/4 & Trại Hè Duyên Hải Bắc Bộ',
      subtitle: 'Chu kỳ con lắc lò xo thẳng đứng, sai số biên độ lớn con lắc đơn, đạn xuyên con lắc thử đạn, tụ phẳng chèn điện môi, trùng vân giao thoa Young, chu trình tam giác p–V, định luật nút Millman và góc lệch cực tiểu lăng kính.',
      description: 'Tuyển chọn các dạng toán tự luận & trắc nghiệm nâng cao đặc trưng của khối Chuyên Lý Việt Nam Lớp 10–11: Chu trình p–V, Mạch nhiều nguồn Millman, Lăng kính – Giao thoa hai bức xạ và Tụ điện biến đổi hình học.',
      durationMinutes: 75,
      questions: [
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'wave',
          topicId: 305,
          subExam: 1,
          sourceTag: 'HSG Tỉnh Chuyên Lý',
          promptHtml: 'Một con lắc lò xo treo thẳng đứng tại vị trí cân bằng lò xo dãn một đoạn <code>Δl₀ = 4.0 cm</code>. Kích thích cho quả nặng dao động điều hòa theo phương thẳng đứng với biên độ <code>A = 8.0 cm</code>. Trong một chu kỳ dao động, tỉ số giữa khoảng thời gian lò xo bị <b>nén</b> và khoảng thời gian lò xo bị <b>dãn</b> bằng:',
          options: [
            { key: 'A', html: '<code>1 / 2</code>' },
            { key: 'B', html: '<code>1 / 3</code>' },
            { key: 'C', html: '<code>1 / 4</code>' },
            { key: 'D', html: '<code>2 / 3</code>' }
          ],
          correctOption: 'A',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Chọn trục tọa độ <code>Ox</code> thẳng đứng hướng xuống dưới, gốc <code>O</code> tại vị trí cân bằng (nơi lò xo đã dãn <code>Δl₀ = 4.0 cm</code>). Vị trí lò xo có chiều dài tự nhiên (không biến dạng) nằm phía trên <code>O</code> tại li độ <code>x₀ = −Δl₀ = −4.0 cm = −${F('A', '2')}</code>. Trong một chu kỳ <code>T</code>, lò xo bị <b>nén</b> khi vật ở cao hơn vị trí tự nhiên (<code>−A ≤ x &lt; −${F('A', '2')}</code>) và bị <b>dãn</b> trên toàn bộ phần quỹ đạo còn lại (<code>−${F('A', '2')} &lt; x ≤ +A</code>). Biểu diễn trên đường tròn pha lượng giác, góc quét ứng với miền nén <code>x &lt; −${F('A', '2')}</code> là <code>Δφ<sub>nén</sub> = 2 · arccos(${F('Δl₀', 'A')}) = 2 · arccos(${F('1', '2')}) = ${F('2π', '3')} rad</code> (<code>120°</code>):</p><div class="math-block">t<sub>nén</sub> = ${F('Δφ<sub>nén</sub>', '2π')} · T = ${F('T', '3')}, &nbsp;&nbsp; t<sub>dãn</sub> = T − t<sub>nén</sub> = ${F('2T', '3')} &nbsp;⇒&nbsp; ${F('t<sub>nén</sub>', 't<sub>dãn</sub>')} = ${F(`${F('T', '3')}`, `${F('2T', '3')}`)} = <b>${F('1', '2')}</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Trong một chu kỳ lò xo bị nén trong <code>${F('T', '3')}</code> và bị dãn trong <code>${F('2T', '3')}</code>, do đó tỉ số <code>${F('t<sub>nén</sub>', 't<sub>dãn</sub>')} = ${F('1', '2')}</code>.</li><li><b>Phương án B [SAI]:</b> Giá trị <code>${F('1', '3')}</code> là <i>bẫy đọc đề cực kỳ phổ biến</i>: học sinh tính đúng <code>t<sub>nén</sub> = ${F('T', '3')}</code> rồi lập nhầm tỉ số <code>${F('t<sub>nén</sub>', 'T')} = ${F('1', '3')}</code> (so với cả chu kỳ <code>T</code>) trong khi đề hỏi tỉ số giữa thời gian <b>nén</b> và thời gian <b>dãn</b>!</li><li><b>Phương án C [SAI]:</b> Giá trị <code>${F('1', '4')}</code> mắc lỗi ngộ nhận vật chuyển động thẳng đều nên lấy tỉ lệ chiều dài đoạn đường nén (<code>4 cm</code>) chia cho đoạn đường dãn (<code>12 cm</code>) hoặc chia cho <code>2A = 16 cm</code> (quên rằng ở gần biên trên tốc độ của vật chậm hơn nên thời gian lưu lại lâu hơn!).</li><li><b>Phương án D [SAI]:</b> Giá trị <code>${F('2', '3')}</code> là tỉ số giữa thời gian lò xo bị dãn so với chu kỳ <code>${F('t<sub>dãn</sub>', 'T')}</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'exp',
          topicId: 306,
          subExam: 1,
          sourceTag: 'EuPhO / BPhO Methodology',
          promptHtml: 'Trong bài thực hành đo <code>g</code> bằng đồ thị <code>T²</code> theo chiều dài <code>L</code> của con lắc đơn, nếu học sinh luôn kéo con lắc lệch tới biên độ góc khá lớn <code>α₀ = 20°</code> ở mọi lần đo mà vẫn dùng công thức góc nhỏ <code>g<sub>đo</sub> = 4π² / a</code> (với <code>a</code> là hệ số góc đồ thị <code>T²–L</code>) thì sai số hệ thống sẽ làm giá trị <code>g<sub>đo</sub></code>:',
          options: [
            { key: 'A', html: 'Lớn hơn nhẹ so với giá trị <code>g</code> thực tế.' },
            { key: 'B', html: 'Nhỏ hơn nhẹ so với giá trị <code>g</code> thực tế (vì chu kỳ thật ở góc lớn dài hơn công thức góc nhỏ làm hệ số góc <code>a</code> bị tăng lên).' },
            { key: 'C', html: 'Không bị ảnh hưởng gì vì phép lấy hệ số góc đã khử được sai số góc lớn.' },
            { key: 'D', html: 'Chỉ làm thay đổi tung độ gốc chứ không làm đổi hệ số góc.' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Khi biên độ góc <code>α₀</code> không còn vô cùng nhỏ (<code>α₀ = 20° ≈ 0.349 rad</code>), lực kéo về <code>−mg · sin α</code> có độ lớn nhỏ hơn xấp xỉ tuyến tính <code>−mg · α</code> (vì <code>sin α &lt; α</code> với mọi <code>α &gt; 0</code>), khiến con lắc dao động chậm hơn và chu kỳ thực tế dài hơn chu kỳ góc nhỏ theo công thức hiệu chỉnh Borda – Bernoulli <code>T = 2π√(${F('L', 'g')}) · (1 + ${F('α₀²', '16')} + ...)</code>. Bình phương hai vế với cùng biên độ <code>α₀</code> giữ không đổi qua các lần thay đổi <code>L</code>:</p><div class="math-block">T² ≈ [${F('4π²', 'g<sub>thật</sub>')} · (1 + ${F('α₀²', '8')})] · L = a · L &nbsp;⇒&nbsp; g<sub>đo</sub> = ${F('4π²', 'a')} ≈ ${F('g<sub>thật</sub>', `1 + ${F('α₀²', '8')}`)} &lt; g<sub>thật</sub></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Suy luận ngược chiều tỉ lệ nghịch: chu kỳ thực <code>T</code> tăng lên làm hệ số góc <code>a = ${F('T²', 'L')}</code> tăng lên, mà <code>a</code> nằm ở mẫu số của <code>g<sub>đo</sub> = ${F('4π²', 'a')}</code> nên <code>g<sub>đo</sub></code> phải giảm xuống chứ không thể lớn hơn <code>g<sub>thật</sub></code>.</li><li><b>Phương án B [ĐÚNG]:</b> Với <code>α₀ = 0.349 rad</code>, thừa số <code>1 + ${F('α₀²', '8')} ≈ 1.0152</code> làm hệ số góc <code>a</code> tăng thêm khoảng <code>1.52%</code>, dẫn tới giá trị <code>g<sub>đo</sub></code> bị <b>nhỏ hơn nhẹ</b> (hụt khoảng <code>1.5%</code>) so với gia tốc trọng trường thực tế.</li><li><b>Phương án C [SAI]:</b> Phương pháp lấy hệ số góc hồi quy tuyến tính chỉ khử được các <i>sai số cộng tính không đổi</i> (như đo chiều dài <code>L</code> bị lệch một đoạn cố định từ điểm treo tới khối tâm quả nặng), hoàn toàn không khử được <i>sai số nhân tính</i> <code>(1 + ${F('α₀²', '8')})</code> gắn trực tiếp vào <code>L</code>!</li><li><b>Phương án D [SAI]:</b> Khi <code>L → 0</code> thì <code>T² → 0</code> nên tung độ gốc vẫn bằng <code>0</code>; hiệu ứng biên độ góc lớn tác động trực tiếp làm thay đổi hệ số góc <code>a</code> chứ không phải tung độ gốc.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mech',
          topicId: 301,
          subExam: 4,
          sourceTag: 'Olympic 30/4 Cơ Học',
          promptHtml: 'Một viên đạn khối lượng <code>m = 20 g</code> bay ngang với tốc độ <code>v₀ = 300 m/s</code> xuyên qua một khúc gỗ khối lượng <code>M = 1.00 kg</code> đang nằm yên trên mặt sàn ngang nhẵn, rồi bay ra khỏi khúc gỗ với tốc độ <code>v₁ = 100 m/s</code> theo hướng ban đầu. Tổng phần cơ năng đã chuyển hóa thành nhiệt và công phá hủy gỗ trong quá trình đạn xuyên qua là:',
          options: [
            { key: 'A', html: '<code>800 J</code>' },
            { key: 'B', html: '<code>784 J</code>' },
            { key: 'C', html: '<code>792 J</code>' },
            { key: 'D', html: '<code>892 J</code>' }
          ],
          correctOption: 'C',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Đổi khối lượng viên đạn về đơn vị chuẩn SI: <code>m = 20 g = 0.020 kg</code> (khúc gỗ <code>M = 1.00 kg</code>). Vì sàn ngang hoàn toàn nhẵn nên hệ <code>(đạn + gỗ)</code> cô lập theo phương ngang. Áp dụng định luật bảo toàn động lượng theo phương ngang để tìm tốc độ giật tới <code>V</code> của khúc gỗ ngay sau khi đạn xuyên thủng: <code>m · v₀ = m · v₁ + M · V ⇒ 0.020 × 300 = 0.020 × 100 + 1.00 · V ⇒ 6.0 = 2.0 + V ⇒ V = 4.0 m/s</code>. Phần cơ năng hao hụt chuyển thành nhiệt năng và công cản phá cấu trúc gỗ bằng hiệu động năng đầu và tổng động năng cuối của <b>cả hai vật</b>:</p><div class="math-block">ΔE<sub>hao hụt</sub> = ${F('1', '2')}m · v₀² − (${F('1', '2')}m · v₁² + ${F('1', '2')}M · V²) = 900 − (100 + 8) = <b>792 J</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>800 J = 900 − 100</code> là <i>bẫy phổ biến nhất</i> khi học sinh chỉ tính độ giảm động năng của riêng viên đạn mà <b>bỏ quên động năng <code>8 J</code> truyền cho khúc gỗ</b> chuyển động trên sàn nhẵn!</li><li><b>Phương án B [SAI]:</b> Giá trị <code>784 J = 900 − (100 + 16)</code> mắc lỗi quên thừa số <code>${F('1', '2')}</code> khi tính động năng của khúc gỗ (<code>1.00 × 4.0² = 16 J</code> thay vì <code>8 J</code>).</li><li><b>Phương án C [ĐÚNG]:</b> Trừ đầy đủ cả động năng còn lại của viên đạn (<code>${F('1', '2')} × 0.020 × 100² = 100 J</code>) lẫn động năng thu được của khúc gỗ (<code>${F('1', '2')} × 1.00 × 4.0² = 8 J</code>) khỏi động năng ban đầu (<code>900 J</code>), cho kết quả chính xác <code>792 J</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>892 J = 900 − 8</code> mắc lỗi bỏ sót động năng <code>100 J</code> của viên đạn sau khi bay xuyên ra ngoài khúc gỗ.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'elec',
          topicId: 303,
          subExam: 3,
          sourceTag: 'Tĩnh Điện Tụ Phẳng Chuyên Lý 11',
          promptHtml: 'Một tụ điện phẳng có lớp điện môi không khí, điện dung ban đầu <code>C₀ = 6.0 μF</code> được nối vào nguồn điện không đổi có hiệu điện thế <code>U₀ = 100 V</code> cho đến khi ổn định. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Ở trạng thái ban đầu, điện tích của tụ là <code>600 μC</code> và năng lượng điện trường trong tụ là <code>30 mJ</code>.', isTrue: true },
            { html: 'Nếu <b>ngắt tụ khỏi nguồn</b> rồi kéo tịnh tiến hai bản tụ ra xa nhau làm khoảng cách giữa hai bản tăng gấp đôi (bỏ qua hiệu ứng bờ) thì hiệu điện thế giữa hai bản tăng lên <code>200 V</code>.', isTrue: true },
            { html: 'Trong thao tác ở ý b (ngắt nguồn rồi kéo hai bản xa gấp đôi), năng lượng điện trường trong tụ giảm xuống còn <code>15 mJ</code>.', isTrue: false },
            { html: 'Nếu <b>giữ tụ luôn nối với nguồn 100 V</b> rồi nhúng ngập hoàn toàn khoảng không gian giữa hai bản tụ vào dầu cách điện có hằng số điện môi <code>ε = 2.5</code> thì điện tích trên tụ tăng lên thành <code>1500 μC</code>.', isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Điện dung của tụ điện phẳng có diện tích đối diện <code>S</code>, khoảng cách hai bản <code>d</code> và hằng số điện môi <code>ε</code> được xác định bởi <code>C = ${F('ε · ε₀ · S', 'd')}</code>. Nguyên tắc bất biến cốt lõi của bài toán biến đổi hình học tụ điện là: <b>ngắt khỏi nguồn</b> thì điện tích <code>Q = const</code> được bảo toàn; <b>giữ nối với nguồn</b> thì hiệu điện thế <code>U = const</code> được giữ cố định:</p><div class="math-block">C = ${F('ε · ε₀ · S', 'd')}, &nbsp;&nbsp;&nbsp; Q = C · U, &nbsp;&nbsp;&nbsp; W = ${F('1', '2')}C · U² = ${F('Q²', '2C')}</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Với <code>C₀ = 6.0 μF = 6.0 × 10<sup>−6</sup> F</code> và <code>U₀ = 100 V</code>, điện tích ban đầu là <code>Q₀ = C₀ · U₀ = 6.0 × 100 = 600 μC</code>; năng lượng điện trường ban đầu là <code>W₀ = ${F('1', '2')}C₀ · U₀² = ${F('1', '2')} × 6.0 × 10<sup>−6</sup> × 100² = 0.030 J = 30 mJ</code>.</li><li><b>b) [ĐÚNG]:</b> Khi ngắt tụ khỏi nguồn, các bản tụ cô lập về điện nên điện tích giữ nguyên <code>Q' = Q₀ = 600 μC</code>. Khoảng cách giữa hai bản tăng gấp đôi (<code>d' = 2d</code>) làm điện dung giảm một nửa: <code>C' = ${F('C₀', '2')} = 3.0 μF</code>. Suy ra hiệu điện thế mới giữa hai bản tăng gấp đôi: <code>U' = ${F("Q'", "C'")} = ${F('600 μC', '3.0 μF')} = 200 V</code>.</li><li><b>c) [SAI]:</b> Vì <code>Q' = Q₀</code> không đổi (còn <code>U</code> đã tăng lên <code>200 V</code>!), ta phải dùng biểu thức năng lượng theo <code>Q</code>: <code>W' = ${F('Q₀²', "2C'")} = ${F('Q₀²', '2 · (C₀ / 2)')} = 2W₀ = <b>60 mJ</b></code> (hoặc <code>${F('1', '2')} × 3.0 × 10<sup>−6</sup> × 200² = 60 mJ</code>). Năng lượng tụ <b>tăng gấp đôi lên <code>60 mJ</code></b> chứ không giảm xuống <code>15 mJ</code> — phần tăng thêm <code>+30 mJ</code> chính là công cơ học mà tay người phải thực hiện để kéo hai bản tụ tích điện trái dấu (đang hút nhau) ra xa nhau!</li><li><b>d) [ĐÚNG]:</b> Khi giữ tụ luôn nối với nguồn <code>U₀ = 100 V</code> và lấp đầy điện môi dầu <code>ε = 2.5</code> (so với không khí <code>ε₀_kk ≈ 1</code>), điện dung tăng lên thành <code>C'' = ε · C₀ = 2.5 × 6.0 = 15.0 μF</code>. Nguồn điện tự động bơm thêm điện tích để giữ áp <code>100 V</code>, nâng tổng điện tích trên tụ lên <code>Q'' = C'' · U₀ = 15.0 × 100 = 1500 μC</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'opt',
          topicId: 304,
          subExam: 4,
          sourceTag: 'Giao Thoa Hai Bức Xạ Trùng Vân',
          promptHtml: 'Trong thí nghiệm giao thoa khe Young đặt trong không khí với <code>a = 1.0 mm</code>, <code>L = 2.0 m</code>, nguồn sáng phát đồng thời hai bức xạ đơn sắc có bước sóng <code>λ₁ = 0.48 μm</code> (màu lam) và <code>λ₂ = 0.64 μm</code> (màu đỏ cam). Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Khoảng vân riêng của hai bức xạ trên màn quan sát lần lượt là <code>i₁ = 0.96 mm</code> và <code>i₂ = 1.28 mm</code>.', isTrue: true },
            { html: 'Khoảng cách ngắn nhất giữa hai vân sáng liên tiếp có cùng màu với vân sáng trung tâm là <code>3.84 mm</code>.', isTrue: true },
            { html: 'Tại vị trí cách vân sáng trung tâm một khoảng <code>x = 1.92 mm</code> trên màn là một vạch tối hoàn toàn do hai vân tối của hai bức xạ trùng nhau.', isTrue: false },
            { html: 'Trong khoảng giữa hai vân sáng liên tiếp cùng màu với vân trung tâm (không tính hai vân biên đó) có đúng <code>5</code> vân sáng đơn sắc.', isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Với <code>a = 1.0 × 10<sup>−3</sup> m</code>, <code>L = 2.0 m</code>, hệ số tỉ lệ <code>${F('L', 'a')} = 2000</code>. Vị trí các vân sáng của hai bức xạ là <code>x<sub>s1</sub> = k₁ · i₁</code> và <code>x<sub>s2</sub> = k₂ · i₂</code>; điều kiện trùng vân sáng (tạo vạch sáng hỗn hợp cùng màu với vân sáng trung tâm tại <code>x = 0</code>) được quy về phân số tối giản của tỉ số bước sóng:</p><div class="math-block">i = ${F('λ · L', 'a')}, &nbsp;&nbsp;&nbsp; k₁ · i₁ = k₂ · i₂ &nbsp;⇔&nbsp; ${F('k₁', 'k₂')} = ${F('i₂', 'i₁')} = ${F('λ₂', 'λ₁')} = ${F('0.64', '0.48')} = ${F('4', '3')}</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Thay số chuẩn SI: khoảng vân màu lam là <code>i₁ = ${F('0.48 × 10<sup>−6</sup> × 2.0', '1.0 × 10<sup>−3</sup>')} = 0.96 × 10<sup>−3</sup> m = 0.96 mm</code>; khoảng vân màu đỏ cam là <code>i₂ = ${F('0.64 × 10<sup>−6</sup> × 2.0', '1.0 × 10<sup>−3</sup>')} = 1.28 × 10<sup>−3</sup> m = 1.28 mm</code>.</li><li><b>b) [ĐÚNG]:</b> Vì phân số tối giản là <code>${F('k₁', 'k₂')} = ${F('4', '3')}</code> nên vị trí trùng vân sáng đầu tiên kể từ vân trung tâm ứng với <code>k₁ = 4</code> và <code>k₂ = 3</code>. Khoảng vân trùng (khoảng cách ngắn nhất giữa hai vân sáng cùng màu vân trung tâm) bằng <code>i<sub>trùng</sub> = 4i₁ = 4 × 0.96 = 3.84 mm</code> (kiểm tra <code>3i₂ = 3 × 1.28 = 3.84 mm</code> khớp hoàn toàn).</li><li><b>c) [SAI]:</b> Kiểm tra trực tiếp tại tọa độ <code>x = 1.92 mm</code>: đối với bức xạ lam ta có <code>${F('x', 'i₁')} = ${F('1.92', '0.96')} = 2</code> (đây là <b>vân sáng bậc 2 màu lam</b>!), còn đối với bức xạ đỏ cam ta có <code>${F('x', 'i₂')} = ${F('1.92', '1.28')} = 1.5</code> (vân tối thứ 2 của màu đỏ cam). Do tại đó bức xạ lam đạt cực đại sáng nên màn hiện <b>vạch sáng màu lam</b> chứ hoàn toàn không phải vạch tối! Tổng quát hơn, điều kiện trùng hai vân tối <code>${F('2m₁ + 1', '2m₂ + 1')} = ${F('4', '3')} ⇔ 3(2m₁ + 1) = 4(2m₂ + 1)</code> vô nghiệm nguyên (vế trái lẻ, vế phải chẵn) nên hệ này <b>không tồn tại bất kỳ vạch trùng vân tối nào</b>!</li><li><b>d) [ĐÚNG]:</b> Xét trong khoảng mở <code>(0; 3.84 mm)</code> giữa hai vân trùng liên tiếp: bức xạ <code>λ₁</code> có <code>3</code> vân sáng ứng với <code>k₁ ∈ {1; 2; 3}</code> (tại <code>0.96; 1.92; 2.88 mm</code>) và bức xạ <code>λ₂</code> có <code>2</code> vân sáng ứng với <code>k₂ ∈ {1; 2}</code> (tại <code>1.28; 2.56 mm</code>). Năm vị trí này đôi một phân biệt nên có đúng <code>(4 − 1) + (3 − 1) = 3 + 2 = 5</code> vân sáng đơn sắc.</li></ul>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
        {
          type: 'short',
          points: 1.0,
          domain: 'thermo',
          topicId: 302,
          subExam: 2,
          sourceTag: 'Olympic 30/4 Khối 10',
          unit: 'J',
          acceptedAnswers: ['1200'],
          tolerance: { value: 1200, relTol: 0.005, absTol: 2 },
          placeholder: 'Nhập công chu trình A (J)...',
          promptHtml: 'Một khối khí lý tưởng thực hiện chu trình khép kín <code>1 → 2 → 3 → 1</code> có dạng tam giác vuông trên giản đồ <code>p–V</code>: <code>1(p₀, V₀) → 2(3p₀, V₀)</code> đẳng tích, <code>2(3p₀, V₀) → 3(3p₀, 4V₀)</code> đẳng áp, và <code>3(3p₀, 4V₀) → 1(p₀, V₀)</code> là đoạn thẳng nén giảm áp trở về trạng thái đầu. Biết <code>p₀V₀ = 400 J</code>. Tính công cơ học thuần <code>A</code> mà khối khí sinh ra trong một chu trình (theo đơn vị J).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Ba đỉnh trạng thái của chu trình khép kín trên mặt phẳng tọa độ <code>(V, p)</code> là: <code>1(V₀, p₀)</code>, <code>2(V₀, 3p₀)</code> và <code>3(4V₀, 3p₀)</code>, với tích năng lượng cơ sở đã chuẩn SI là <code>p₀ · V₀ = 400 J</code> (vì <code>1 Pa · m³ = 1 (N/m²) · m³ = 1 N·m = 1 J</code>).</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Công cơ học thuần khối khí sinh ra trong một chu trình bằng tổng đại số công trên ba nhánh <code>A = A₁₂ + A₂₃ + A₃₁</code>. Về mặt hình học trên giản đồ <code>p–V</code> (trục tung <code>p</code>, trục hoành <code>V</code>): nhánh dãn nở <code>2 → 3</code> nằm ở mức áp suất cao (<code>3p₀</code>) hơn nhánh nén <code>3 → 1</code> nên chu trình chạy <b>thuận chiều kim đồng hồ</b> (sinh công dương <code>A &gt; 0</code>) và có độ lớn đúng bằng diện tích tam giác vuông <code>123</code>:</p><div class="math-block">A = A₁₂ + A₂₃ + A₃₁ = +S<sub>Δ123</sub> = ${F('1', '2')} · (p₂ − p₁) · (V₃ − V₂)</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay <code>p₂ − p₁ = 3p₀ − p₀ = 2p₀</code> và <code>V₃ − V₂ = 4V₀ − V₀ = 3V₀</code>, sau đó thế <code>p₀V₀ = 400 J</code>:</p><div class="math-block">A = ${F('1', '2')} × (2p₀) × (3V₀) = 3 · p₀ · V₀ = 3 × 400 = <b>1200 J</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Đối chiếu trực tiếp bằng phép cộng công trên từng nhánh: <code>A₁₂ = 0</code> (đẳng tích <code>ΔV = 0</code>); <code>A₂₃ = 3p₀ · (4V₀ − V₀) = +9p₀V₀</code> (dãn đẳng áp); <code>A₃₁ = −${F('3p₀ + p₀', '2')} · (4V₀ − V₀) = −6p₀V₀</code> (diện tích hình thang dưới đoạn thẳng nén <code>3 → 1</code> mang dấu âm). Cộng lại: <code>0 + 9p₀V₀ − 6p₀V₀ = +3p₀V₀ = 1200 J</code> (khớp tuyệt đối!). <i>Bẫy cần tránh:</i> quên hệ số <code>${F('1', '2')}</code> của diện tích tam giác (ra <code>2400 J</code>), hoặc nhầm chiều chu trình ngược chiều kim đồng hồ đặt dấu âm <code>−1200 J</code>.</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
        {
          type: 'short',
          points: 1.0,
          domain: 'elec',
          topicId: 303,
          subExam: 1,
          sourceTag: 'Trại hè Duyên Hải Khối 11',
          unit: 'V',
          acceptedAnswers: ['10', '10.0'],
          tolerance: { value: 10, relTol: 0.005, absTol: 0.05 },
          placeholder: 'Nhập hiệu điện thế U(AB) (V)...',
          promptHtml: 'Giữa hai nút mạch <code>A</code> và <code>B</code> có ba nhánh mắc song song: nhánh 1 gồm nguồn điện <code>E₁ = 18 V, r₁ = 2.0 Ω</code> (cực dương nối với <code>A</code>); nhánh 2 gồm nguồn điện <code>E₂ = 12 V, r₂ = 2.0 Ω</code> (cực dương nối với <code>A</code>); nhánh 3 là điện trở thuần <code>R = 2.0 Ω</code>. Tính hiệu điện thế <code>U<sub>AB</sub> = V<sub>A</sub> − V<sub>B</sub></code> (theo đơn vị V).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Tất cả các thông số mạch điện đều ở chuẩn SI: nhánh 1 có <code>E₁ = +18 V</code>, <code>r₁ = 2.0 Ω</code>; nhánh 2 có <code>E₂ = +12 V</code>, <code>r₂ = 2.0 Ω</code> (cả hai nguồn đều có cực dương quay về nút <code>A</code> nên mang dấu dương khi tính <code>V<sub>A</sub> − V<sub>B</sub></code>); nhánh 3 là tải thuần trở <code>R = 2.0 Ω</code> (tương đương nhánh có suất điện động <code>E₃ = 0 V</code>).</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Chọn điện thế tại nút <code>B</code> làm mốc <code>V<sub>B</sub> = 0 ⇒ V<sub>A</sub> = U<sub>AB</sub></code>. Áp dụng định luật bảo toàn dòng điện Kirchhoff I tại nút <code>A</code> (tổng dòng điện từ hai nhánh nguồn đổ vào nút <code>A</code> bằng dòng điện đi qua tải <code>R</code> về <code>B</code>), dẫn tới công thức điện thế nút Millman:</p><div class="math-block">${F('E₁ − U<sub>AB</sub>', 'r₁')} + ${F('E₂ − U<sub>AB</sub>', 'r₂')} = ${F('U<sub>AB</sub>', 'R')} &nbsp;⇒&nbsp; U<sub>AB</sub> = ${F(`${F('E₁', 'r₁')} + ${F('E₂', 'r₂')}`, `${F('1', 'r₁')} + ${F('1', 'r₂')} + ${F('1', 'R')}`)}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay tường minh các giá trị <code>E₁ = 18 V</code>, <code>E₂ = 12 V</code> và <code>r₁ = r₂ = R = 2.0 Ω</code> vào biểu thức Millman:</p><div class="math-block">U<sub>AB</sub> = ${F(`${F('18', '2.0')} + ${F('12', '2.0')}`, `${F('1', '2.0')} + ${F('1', '2.0')} + ${F('1', '2.0')}`)} = ${F('9.0 + 6.0', '0.5 + 0.5 + 0.5')} = ${F('15.0', '1.5')} = <b>10 V</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Tử số có thứ nguyên dòng ngắn mạch tổng <code>${F('V', 'Ω')} = A</code>, mẫu số có thứ nguyên tổng điện dẫn <code>Ω<sup>−1</sup></code>, nên thương số có thứ nguyên <code>A · Ω = V</code> (chuẩn xác). Thử lại dòng từng nhánh tại <code>U<sub>AB</sub> = 10 V</code>: nhánh 1 phát dòng <code>I₁ = ${F('18 − 10', '2.0')} = 4.0 A</code>; nhánh 2 phát dòng <code>I₂ = ${F('12 − 10', '2.0')} = 1.0 A</code>; nhánh 3 nhận dòng <code>I<sub>R</sub> = ${F('10', '2.0')} = 5.0 A</code> ⇒ <code>I₁ + I₂ = 4.0 + 1.0 = 5.0 A = I<sub>R</sub></code> (thỏa mãn tuyệt đối Kirchhoff I!). <i>Bẫy cần tránh:</i> quên cộng điện dẫn <code>${F('1', 'R')}</code> của nhánh thuần trở ở mẫu số (tính ra <code>${F('15.0', '1.0')} = 15 V</code> — đó chỉ là suất điện động tương đương khi chưa nối tải <code>R</code>!).</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
        {
          type: 'short',
          points: 1.0,
          domain: 'opt',
          topicId: 304,
          subExam: 1,
          sourceTag: 'Olympic 30/4 Quang Học',
          unit: '',
          acceptedAnswers: ['1.73', '1.732', '√3'],
          tolerance: { value: 1.73205, relTol: 0.01, absTol: 0.015 },
          placeholder: 'Nhập chiết suất n (làm tròn 2 chữ số)...',
          promptHtml: 'Một lăng kính thủy tinh có tiết diện thẳng là tam giác đều (góc chiết quang <code>A = 60°</code>) đặt trong không khí. Khi chiếu chùm tia sáng đơn sắc qua lăng kính ở vị trí cho góc lệch cực tiểu thì đo được góc lệch cực tiểu đúng bằng <code>D<sub>min</sub> = 60°</code>. Tính chiết suất <code>n</code> của thủy tinh làm lăng kính đối với ánh sáng đó (làm tròn đến 2 chữ số thập phân).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Lăng kính đặt trong không khí (chiết suất môi trường ngoài <code>n₀ = 1.00</code>), tiết diện thẳng là tam giác đều nên góc chiết quang <code>A = 60°</code>. Góc lệch cực tiểu thực nghiệm đo được là <code>D<sub>min</sub> = 60°</code>. Chiết suất tỉ đối <code>n</code> là đại lượng không thứ nguyên (<code>n &gt; 1</code>).</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Hệ phương trình tổng quát của lăng kính gồm: <code>sin i₁ = n · sin r₁</code>, <code>sin i₂ = n · sin r₂</code>, <code>A = r₁ + r₂</code> và <code>D = i₁ + i₂ − A</code>. Góc lệch <code>D</code> đạt cực tiểu <code>D<sub>min</sub></code> khi và chỉ khi đường đi của tia sáng đối xứng qua mặt phẳng phân giác của góc chiết quang <code>A</code>, tức là <code>r₁ = r₂ = r<sub>m</sub> = ${F('A', '2')}</code> và <code>i₁ = i₂ = i<sub>m</sub> = ${F('A + D<sub>min</sub>', '2')}</code>:</p><div class="math-block">n · sin r<sub>m</sub> = sin i<sub>m</sub> &nbsp;⇒&nbsp; n = ${F(`sin(${F('A + D<sub>min</sub>', '2')})`, `sin(${F('A', '2')})`)}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay <code>A = 60°</code> và <code>D<sub>min</sub> = 60°</code> để tính góc khúc xạ <code>r<sub>m</sub> = 30°</code>, góc tới <code>i<sub>m</sub> = ${F('60° + 60°', '2')} = 60°</code> rồi lấy tỉ số hai giá trị lượng giác đặc biệt:</p><div class="math-block">n = ${F('sin 60°', 'sin 30°')} = ${F(`${F('√3', '2')}`, `${F('1', '2')}`)} = √3 ≈ <b>1.73</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Chiết suất <code>n = √3 ≈ 1.732</code> không thứ nguyên và nằm đúng vùng chiết suất vật lí của thủy tinh flint quang học nặng (<code>1.65 – 1.80</code>). Thử lại ngược với <code>n = √3</code> và <code>i₁ = 60°</code>: <code>sin r₁ = ${F('sin 60°', '√3')} = 0.5 ⇒ r₁ = 30° ⇒ r₂ = 60° − 30° = 30° ⇒ i₂ = 60° ⇒ D = 60° + 60° − 60° = 60°</code> (khớp!). <i>Bẫy cần tránh:</i> áp dụng lầm công thức xấp xỉ góc chiết quang nhỏ <code>D<sub>min</sub> ≈ (n − 1)A</code> cho góc lớn <code>A = 60°</code> (sẽ tính ra kết quả sai nghiêm trọng <code>n = 2.00</code>!).</p>`
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 9 (CẤP 3 · LỚP 10–11): WATERLOO SIN CANADA, CPHO TRUNG QUỐC & INPHO ẤN ĐỘ
       ====================================================================== */
    {
      id: 'phys_exam_09',
      level: 3,
      sourceBadge: 'Waterloo SIN • CPhO • INPhO',
      title: 'Đề Thi Số 9 (Cấp 3): Waterloo SIN Canada, CPhO Trung Quốc & INPhO Ấn Độ',
      subtitle: 'Bóng heli trong toa tàu tăng tốc, bản mặt song song dịch vân Young, truyền sai số tỉ đối đo g, khối phổ kế Wien – Bainbridge tách đồng vị Mg, điểm đổi dấu nhiệt δQ = 0 trên đoạn thẳng p–V, va chạm đệm lò xo, đảo cực tụ điện và va chạm mềm đĩa lò xo.',
      description: 'Tuyển chọn tinh hoa từ Sir Isaac Newton Exam (Waterloo, Canada), CPhO (Trung Quốc) & INPhO (Ấn Độ): Hệ quy chiếu phi quán tính, trường Lorentz – khối phổ Bainbridge, cực trị nhiệt động p–V, tụ điện chuyển khóa và giao thoa sóng.',
      durationMinutes: 75,
      questions: [
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mech',
          topicId: 307,
          subExam: 4,
          sourceTag: 'Waterloo SIN Canada',
          promptHtml: 'Trong một toa tàu hỏa đóng kín chứa không khí có khối lượng riêng <code>ρ₀</code>, một quả bóng bay bơm khí heli (khối lượng riêng trung bình của cả bóng và vỏ là <code>ρ &lt; ρ₀</code>, thể tích <code>V</code>) được buộc bằng một sợi dây mảnh rất nhẹ xuống sàn toa. Khi đoàn tàu tăng tốc chuyển động thẳng nhanh dần đều về phía trước trên đường ngang với gia tốc <code>a = 0.75g</code>, ở trạng thái cân bằng tương đối trong toa tàu thì sợi dây buộc quả bóng sẽ:',
          options: [
            { key: 'A', html: 'Nghiêng về phía <b>sau</b> một góc <code>θ</code> so với phương thẳng đứng với <code>tan θ = 3/4</code>.' },
            { key: 'B', html: 'Nghiêng về phía <b>trước</b> (cùng chiều gia tốc <code>a</code>) một góc <code>θ</code> so với phương thẳng đứng với <code>tan θ = 3/4</code>, đồng thời lực căng dây bằng <code>1.25</code> lần lực căng khi tàu đứng yên.' },
            { key: 'C', html: 'Vẫn giữ nguyên phương thẳng đứng vì khối không khí bên trong toa tàu đóng kín chuyển động cùng với tàu nên che chắn hoàn toàn quán tính.' },
            { key: 'D', html: 'Nghiêng về phía <b>trước</b> một góc <code>θ</code> với <code>tan θ = 4/3</code> và lực căng dây giữ nguyên không đổi so với lúc tàu đứng yên.' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Xét trong hệ quy chiếu phi quán tính gắn với toa tàu đang tăng tốc ngang về phía trước với gia tốc <code>a = ${F("3", "4")}g</code>, cả khối không khí trong toa lẫn quả bóng đều chịu thêm trường lực quán tính hướng ngược ra phía sau, tạo nên <b>trọng trường hiệu dụng</b> <code><span class="m-vec">g</span><sub>hd</sub> = <span class="m-vec">g</span> − <span class="m-vec">a</span></code> hướng xiên xuống dưới và về phía <b>sau</b> một góc <code>θ</code> so với phương thẳng đứng, có độ lớn <code>g<sub>hd</sub> = √(g² + a²) = √[g² + (0.75g)²] = 1.25g</code> và <code>tan θ = ${F("a", "g")} = ${F("3", "4")}</code>. Vì không khí bị dồn nén tạo gradien áp suất tăng dần về phía đuôi toa, lực đẩy Archimedes tổng quát tác dụng lên bóng luôn hướng <b>ngược chiều với <code><span class="m-vec">g</span><sub>hd</sub></code></b> (tức xiên lên trên và về phía <b>trước</b>) với độ lớn <code>F<sub>A,hd</sub> = ρ₀ · V · g<sub>hd</sub> &gt; m · g<sub>hd</sub> = ρ · V · g<sub>hd</sub></code>:</p><div class="math-block">tan θ = ${F("a", "g")} = <b>${F("3", "4")}</b> (nghiêng về phía <b>trước</b>), &nbsp;&nbsp; T = (ρ₀ − ρ) · V · g<sub>hd</sub> = <b>1.25 · T₀</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Đây là <i>bẫy phản trực giác nổi tiếng nhất của kỳ thi Waterloo SIN &amp; F=ma</i>: chỉ những vật nặng hơn không khí (như quả dọi chì treo từ trần toa, <code>ρ &gt; ρ₀</code>) mới bị văng nghiêng về phía sau; còn khối không khí nặng hơn bóng heli bị quán tính dồn về phía sau sẽ đẩy quả bóng nhẹ chúi về phía <b>trước</b>!</li><li><b>Phương án B [ĐÚNG]:</b> Bóng nghiêng về phía trước cùng hướng gia tốc <code>a</code> với <code>tan θ = ${F("0.75g", "g")} = ${F("3", "4")}</code> (<code>θ ≈ 36.9°</code>), và lực căng dây tăng từ <code>T₀ = (ρ₀ − ρ)Vg</code> lên <code>T = 1.25T₀</code>.</li><li><b>Phương án C [SAI]:</b> Chính để làm khối không khí trong toa kín cùng tăng tốc với gia tốc <code>a</code>, dọc theo chiều dài toa phải hình thành độ chênh áp suất ngang <code>${F("∂p", "∂x")} = −ρ₀ · a</code>, và chính độ chênh áp suất ngang này đẩy quả bóng heli về phía trước!</li><li><b>Phương án D [SAI]:</b> Mắc hai lỗi định lượng: đảo ngược tỉ số lượng giác thành <code>${F("g", "a")} = ${F("4", "3")}</code> và bỏ quên sự gia tăng độ lớn của trường trọng lực hiệu dụng <code>g<sub>hd</sub> = 1.25g</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 304,
          subExam: 3,
          sourceTag: 'Indian INPhO Wave Optics',
          promptHtml: 'Trong thí nghiệm giao thoa ánh sáng khe Young đặt trong không khí (<code>n₀ ≈ 1</code>) với khoảng cách giữa hai khe hẹp là <code>a = 1.20 mm</code>, khoảng cách từ mặt phẳng chứa hai khe tới màn quan sát là <code>D = 1.80 m</code>, chiếu sáng hai khe bằng bức xạ đơn sắc có bước sóng <code>λ = 0.60 μm</code>. Đặt sát ngay phía sau khe <code>S₁</code> một bản thủy tinh mỏng hai mặt phẳng song song có chiết suất <code>n = 1.50</code> và bề dày <code>e = 12.0 μm</code>. Hệ vân giao thoa trên màn thay đổi như thế nào?',
          options: [
            { key: 'A', html: 'Toàn bộ hệ vân dịch chuyển về phía khe <code>S₁</code> một đoạn <code>9.0 mm</code> (ứng với <code>10</code> khoảng vân), khoảng vân <code>i = 0.90 mm</code> giữ không đổi.' },
            { key: 'B', html: 'Toàn bộ hệ vân dịch chuyển về phía khe <code>S₂</code> một đoạn <code>9.0 mm</code> vì ánh sáng truyền chậm lại trong bản thủy tinh nên bị đẩy sang phía đối diện.' },
            { key: 'C', html: 'Toàn bộ hệ vân dịch chuyển về phía khe <code>S₁</code> một đoạn <code>27.0 mm</code>.' },
            { key: 'D', html: 'Toàn bộ hệ vân dịch chuyển về phía khe <code>S₁</code> một đoạn <code>6.0 mm</code>.' }
          ],
          correctOption: 'A',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Khoảng vân giao thoa ban đầu trên màn là <code>i = ${F("λ · D", "a")} = ${F("0.60 × 10<sup>−6</sup> × 1.80", "1.20 × 10<sup>−3</sup>")} = 0.90 × 10<sup>−3</sup> m = 0.90 mm</code>. Khi chèn bản mặt song song bề dày <code>e</code>, chiết suất <code>n</code> vào sau khe <code>S₁</code>, đoạn đường không khí dày <code>e</code> trên tia thứ nhất bị thay thế bằng đoạn thủy tinh có quang lộ <code>n · e</code>, làm quang lộ tia từ <code>S₁</code> tăng thêm một lượng hằng số <code>Δδ = (n − 1) · e = (1.50 − 1) × 12.0 = 6.0 μm</code>. Hiệu quang lộ mới tới điểm có tọa độ <code>x</code> (chiều dương hướng về phía <code>S₁</code>, nơi <code>d₂ − d₁ = ${F("a · x", "D")}</code>) là <code>δ₂ − δ₁' = ${F("a · x", "D")} − (n − 1)e</code>. Vân sáng trung tâm bậc <code>k = 0</code> (<code>δ₂ = δ₁'</code>) dời tới tọa độ mới:</p><div class="math-block">x₀ = ${F("(n − 1) · e · D", "a")} = ${F("(n − 1) · e", "λ")} · i = ${F("6.0 μm", "0.60 μm")} × 0.90 mm = 10 × 0.90 = <b>+9.0 mm (về phía S₁)</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Vì <code>Δδ</code> chỉ là hằng số cộng thêm độc lập với tọa độ <code>x</code>, khoảng cách giữa hai vân sáng liên tiếp vẫn là <code>i = 0.90 mm</code>, còn toàn bộ hệ vân tịnh tiến về phía khe có đặt bản mỏng <code>S₁</code> đúng <code>10</code> khoảng vân bằng <code>9.0 mm</code>.</li><li><b>Phương án B [SAI]:</b> Xác định ngược chiều dịch chuyển! Chính vì tia từ <code>S₁</code> bị trễ pha trong bản thủy tinh (quang lộ tăng thêm <code>6.0 μm</code>) nên vị trí cân bằng pha <code>δ₁' = δ₂</code> buộc phải dịch <b>về phía <code>S₁</code></b> để rút ngắn đường hình học <code>d₁</code> và kéo dài đường hình học <code>d₂</code> bù lại!</li><li><b>Phương án C [SAI]:</b> Giá trị <code>27.0 mm</code> mắc lỗi quên trừ đi phần lớp không khí bị chiếm chỗ (dùng nhầm <code>n · e = 1.50 × 12.0 = 18.0 μm</code> thay cho <code>(n − 1)e = 6.0 μm</code>, làm kết quả phóng đại gấp <code>3</code> lần!).</li><li><b>Phương án D [SAI]:</b> Giá trị <code>6.0 mm</code> mắc lỗi đơn vị hoặc nhầm độ tăng quang lộ <code>Δδ = 6.0 μm</code> (hoặc thiếu hệ số <code>${F("D", "a")} = 1500</code>) trực tiếp thành độ dời milimét trên màn.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'exp',
          topicId: 306,
          subExam: 3,
          sourceTag: 'CPhO Experimental Error',
          promptHtml: 'Một học sinh tiến hành đo gia tốc trọng trường theo công thức dao động nhỏ của con lắc đơn <code>g = 4π² · L / T²</code>. Kết quả đo chiều dài con lắc là <code>L = 100.0 ± 0.4 cm</code>; để giảm sai số phản xạ bấm đồng hồ, học sinh đo tổng thời gian của <code>N = 50</code> dao động toàn phần liên tiếp được <code>t = 100.0 ± 0.5 s</code> (lấy <code>π</code> đủ nhiều chữ số có nghĩa để sai số làm tròn của <code>π</code> không đáng kể). Sai số tỉ đối cực đại <code>Δg / g̅</code> của phép đo này bằng:',
          options: [
            { key: 'A', html: '<code>0.9%</code>' },
            { key: 'B', html: '<code>1.4%</code>' },
            { key: 'C', html: '<code>0.42%</code>' },
            { key: 'D', html: '<code>−0.6%</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Vì số chu kỳ đếm được <code>N = 50</code> là số nguyên xác định chính xác (<code>ΔN = 0</code>) nên chu kỳ trung bình <code>T = ${F("t", "N")} = 2.000 s</code> có sai số tuyệt đối <code>ΔT = ${F("Δt", "N")} = 0.010 s</code>, suy ra <b>sai số tỉ đối của một chu kỳ bằng đúng sai số tỉ đối của tổng thời gian đo</b>: <code>${F("ΔT", "T̅")} = ${F("Δt / N", "t̅ / N")} = ${F("Δt", "t̅")} = ${F("0.5", "100.0")} = 0.5%</code>. Biểu diễn công thức dưới dạng tích lũy thừa <code>g = 4π² · L¹ · T<sup>−2</sup></code>, lấy vi phân lôgarit và lấy trị tuyệt đối các số mũ để tính sai số tỉ đối cực đại:</p><div class="math-block">${F("Δg", "g̅")} = 1 · ${F("ΔL", "L̅")} + |−2| · ${F("ΔT", "T̅")} = ${F("0.4", "100.0")} + 2 × ${F("0.5", "100.0")} = 0.4% + 1.0% = <b>1.4%</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>0.9% = 0.4% + 0.5%</code> mắc lỗi quên nhân hệ số mũ <code>2</code> của đại lượng bình phương <code>T²</code> ở mẫu số!</li><li><b>Phương án B [ĐÚNG]:</b> Cộng đúng sai số tỉ đối của chiều dài (<code>0.4%</code>) với hai lần sai số tỉ đối của chu kỳ (<code>2 × 0.5% = 1.0%</code>) thu được <code>1.4%</code> (ứng với <code>g = 9.87 ± 0.14 m/s²</code>).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>0.42% = 0.4% + 2 × ${F("0.5%", "50")}</code> mắc lỗi chia cho <code>N = 50</code> <i>hai lần</i>: việc đo <code>50</code> chu kỳ đã giúp tổng thời gian tăng lên tới <code>t = 100.0 s</code> (nhờ đó <code>${F("Δt", "t")}</code> đã giảm từ <code>25%</code> xuống còn <code>0.5%</code>), nên không được chia <code>0.5%</code> cho <code>50</code> thêm một lần nữa!</li><li><b>Phương án D [SAI]:</b> Giá trị âm <code>−0.6% = 0.4% − 2 × 0.5%</code> mắc lỗi giữ nguyên dấu trừ của số mũ <code>−2</code> khi truyền sai số cực đại; vì sai số ngẫu nhiên <code>±ΔL</code> và <code>∓ΔT</code> có thể lệch ngược chiều nhau làm sai lệch của thương số <code>${F("L", "T²")}</code> cộng dồn lớn nhất nên mọi hệ số truyền sai số cực đại bắt buộc phải lấy trị tuyệt đối dương!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'elec',
          topicId: 308,
          subExam: 1,
          sourceTag: 'Chinese CPhO & USAPhO Lorentz',
          promptHtml: `Trong một khối phổ kế Bainbridge, chùm ion dương đơn giá (điện tích <code>q = +e = 1.60 × 10⁻¹⁹ C</code>) của hai đồng vị Magiê ${NUC(24, 12, "Mg")}<code>⁺</code> (khối lượng <code>m₁ = 24.0 u</code>) và ${NUC(26, 12, "Mg")}<code>⁺</code> (khối lượng <code>m₂ = 26.0 u</code>, lấy <code>1 u = 1.66 × 10⁻²⁷ kg</code>) bay dọc trục vào bộ lọc vận tốc Wien gồm điện trường đều <code>E = 4.50 × 10⁴ V/m</code> đặt vuông góc với từ trường đều <code>B₁ = 0.30 T</code>. Những ion đi thẳng qua khe lọc hẹp tiếp tục bay vuông góc vào buồng tách chân không có từ trường đều <code>B₂ = 0.50 T</code> và chuyển động nửa vòng tròn trước khi đập lên kính ảnh đặt trên mặt phẳng vách chắn. Bỏ qua trọng lực và tương tác giữa các ion. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: 'Chỉ những ion có tốc độ đúng bằng <code>v = E / B₁ = 1.50 × 10⁵ m/s</code> mới đi thẳng lọt qua khe bộ lọc Wien (cả hai đồng vị sau khe lọc đều có cùng tốc độ này).', isTrue: true },
            { html: 'Trong buồng tách từ trường <code>B₂</code>, lực từ Lorentz sinh công dương liên tục làm động năng của ion <code>²⁶Mg⁺</code> tăng lớn hơn động năng của ion <code>²⁴Mg⁺</code>.', isTrue: false },
            { html: 'Khoảng thời gian bay hết nửa vòng tròn trong buồng <code>B₂</code> từ khe lọc tới kính ảnh của hai đồng vị <code>²⁴Mg⁺</code> và <code>²⁶Mg⁺</code> là hoàn toàn bằng nhau.', isTrue: false },
            { html: 'Khoảng cách giữa tâm hai vệt sáng của <code>²⁴Mg⁺</code> và <code>²⁶Mg⁺</code> ghi được trên kính ảnh sau nửa vòng quỹ đạo bằng <code>12.45 mm</code>.', isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Trong bộ lọc vận tốc Wien, hạt mang điện tích <code>q</code> chỉ chuyển động thẳng đều qua khe khi lực điện trường cân bằng triệt tiêu hoàn toàn với lực từ Lorentz: <code>q · E = q · v · B₁ ⇒ v = ${F("E", "B₁")}</code> (độc lập với khối lượng và điện tích). Khi bay vuông góc vào từ trường đều <code>B₂</code>, lực Lorentz đóng vai trò lực hướng tâm <code>q · v · B₂ = ${F("m · v²", "R")}</code> xác định bán kính quỹ đạo <code>R</code> và đường kính điểm rơi <code>d = 2R</code> trên kính ảnh:</p><div class="math-block">v = ${F("4.50 × 10<sup>4</sup>", "0.30")} = 1.50 × 10<sup>5</sup> m/s, &nbsp;&nbsp;&nbsp; R = ${F("m · v", "q · B₂")}, &nbsp;&nbsp;&nbsp; Δd = 2(R₂ − R₁) = ${F("2 · (m₂ − m₁) · v", "e · B₂")}</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Điều kiện cân bằng lực <code>qE = qvB₁</code> giản ước <code>q</code> và không chứa khối lượng <code>m</code>, nên cả hai đồng vị ${NUC(24, 12, "Mg")}<code>⁺</code> và ${NUC(26, 12, "Mg")}<code>⁺</code> lọt thẳng qua khe lọc đều có chung tốc độ <code>v = ${F("4.50 × 10<sup>4</sup> V/m", "0.30 T")} = 1.50 × 10<sup>5</sup> m/s</code>.</li><li><b>b) [SAI]:</b> Trong buồng <code>B₂</code> (không có điện trường), lực từ Lorentz <code><span class="m-vec">F</span><sub>L</sub> = q(<span class="m-vec">v</span> × <span class="m-vec">B</span>₂)</code> luôn vuông góc tức thời với vectơ vận tốc <code><span class="m-vec">v</span></code> nên công suất tức thời <code>P = <span class="m-vec">F</span><sub>L</sub> · <span class="m-vec">v</span> = 0</code> — lực từ <b>không bao giờ sinh công</b>, tốc độ <code>v</code> của hai ion giữ không đổi (ion ${NUC(26, 12, "Mg")}<code>⁺</code> có động năng <code>${F("1", "2")}m₂v²</code> lớn hơn ngay từ trước khi vào <code>B₂</code> chứ không phải do <code>B₂</code> tăng tốc!).</li><li><b>c) [SAI]:</b> Thời gian chuyển động nửa vòng tròn trong từ trường đều là một nửa chu kỳ cyclotron: <code>t = ${F("T", "2")} = ${F("π · R", "v")} = ${F("π · m", "q · B₂")}</code> tỉ lệ thuận bậc nhất với khối lượng <code>m</code>! Do đó đồng vị nặng ${NUC(26, 12, "Mg")}<code>⁺</code> bay mất nhiều thời gian hơn đồng vị nhẹ ${NUC(24, 12, "Mg")}<code>⁺</code> theo tỉ lệ <code>${F("t₂", "t₁")} = ${F("26", "24")} = ${F("13", "12")}</code>.</li><li><b>d) [ĐÚNG]:</b> Độ chênh khối lượng hai đồng vị là <code>Δm = 2.00 u = 2.00 × 1.66 × 10<sup>−27</sup> = 3.32 × 10<sup>−27</sup> kg</code>. Thay vào biểu thức độ tách vạch sau nửa vòng tròn: <code>Δd = ${F("2 × 3.32 × 10<sup>−27</sup> × 1.50 × 10<sup>5</sup>", "1.60 × 10<sup>−19</sup> × 0.50")} = ${F("9.96 × 10<sup>−22</sup>", "8.00 × 10<sup>−20</sup>")} = 0.01245 m = 12.45 mm</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'thermo',
          topicId: 302,
          subExam: 3,
          sourceTag: 'Savchenko & INPhO p–V Line',
          promptHtml: 'Một lượng khí lý tưởng đơn nguyên tử (nội năng <code>U = (3/2)nRT</code>) thực hiện quá trình biến đổi trạng thái cân bằng biểu diễn bởi một đoạn thẳng trên giản đồ <code>p–V</code> đi từ trạng thái đầu <code>1 (V₀, 3p₀)</code> tới trạng thái cuối <code>2 (3V₀, p₀)</code>. Cho biết tích <code>p₀V₀ = 1200 J</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Phương trình áp suất theo thể tích dọc theo đoạn thẳng <code>1 → 2</code> là <code>p(V) = p₀ · (4 − V / V₀)</code> và hai trạng thái đầu – cuối có cùng nhiệt độ tuyệt đối (<code>T₁ = T₂</code>).', isTrue: true },
            { html: 'Nhiệt độ tuyệt đối cực đại <code>T<sub>max</sub></code> của khối khí trong suốt quá trình đạt được tại trung điểm <code>(2V₀, 2p₀)</code> và bằng <code>(4/3)T₁</code>.', isTrue: true },
            { html: 'Độ biến thiên nội năng của cả quá trình <code>1 → 2</code> bằng <code>0</code> và tổng công khối khí thực hiện trong cả quá trình bằng <code>4800 J</code>.', isTrue: true },
            { html: 'Ngay sau khi vượt qua điểm có nhiệt độ cực đại <code>V = 2V₀</code>, trên toàn bộ nửa đoạn sau từ <code>2V₀</code> đến <code>3V₀</code> khối khí luôn tỏa nhiệt ra môi trường ngoài (<code>δQ &lt; 0</code>).', isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Đặt biến thể tích không thứ nguyên <code>u = ${F("V", "V₀")} ∈ [1; 3]</code>. Đường thẳng đi qua hai điểm <code>(1, 3p₀)</code> và <code>(3, p₀)</code> có hệ số góc <code>−p₀</code> nên <code>p(u) = p₀ · (4 − u)</code>. Từ phương trình Clapeyron – Mendeleev <code>n · R · T = p · V = p₀V₀ · u(4 − u)</code> và Nguyên lý I Nhiệt động lực học dạng vi phân cho khí đơn nguyên tử <code>δQ = dU + p · dV = ${F("3", "2")}d(pV) + p · dV</code>, ta thiết lập tường minh tốc độ truyền nhiệt dọc theo quá trình:</p><div class="math-block">d(pV) = p₀V₀ · (4 − 2u)du, &nbsp;&nbsp; p · dV = p₀V₀ · (4 − u)du &nbsp;⇒&nbsp; δQ = p₀V₀ · (10 − 4u)du</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Thay <code>u = 1</code> cho <code>p₁ = 3p₀</code> (<code>p₁V₁ = 3p₀V₀</code>) và thay <code>u = 3</code> cho <code>p₂ = p₀</code> (<code>p₂V₂ = 3p₀V₀</code>). Vì <code>p₁V₁ = p₂V₂ = nRT₁ = nRT₂</code> nên hai trạng thái đầu và cuối nằm trên cùng một đường đẳng nhiệt <code>T₁ = T₂</code>.</li><li><b>b) [ĐÚNG]:</b> Tam thức bậc hai <code>p · V = p₀V₀ · [4 − (u − 2)²]</code> đạt cực đại tại đỉnh parabol <code>u = 2</code> (tức trung điểm <code>V<sub>M</sub> = 2V₀</code>, <code>p<sub>M</sub> = 2p₀</code>) với tích <code>(pV)<sub>max</sub> = 4p₀V₀</code>, suy ra <code>${F("T<sub>max</sub>", "T₁")} = ${F("4p₀V₀", "3p₀V₀")} = ${F("4", "3")}</code>.</li><li><b>c) [ĐÚNG]:</b> Do <code>T₁ = T₂</code> nên nội năng trạng thái cuối quay về đúng nội năng đầu: <code>ΔU₁₂ = ${F("3", "2")}(p₂V₂ − p₁V₁) = 0</code>. Công khối khí sinh ra bằng diện tích hình thang dưới đoạn thẳng <code>1 → 2</code>: <code>A₁₂ = ${F("1", "2")}(3p₀ + p₀)(3V₀ − V₀) = 4p₀V₀ = 4 × 1200 = 4800 J</code>.</li><li><b>d) [SAI]:</b> Đây là <i>cạm bẫy sâu sắc nhất của Nhiệt động lực học Olympiad (Savchenko)</i>! Tại điểm <code>T<sub>max</sub> (u = 2)</code> ta chỉ mới có <code>dU = 0</code> trong khi khí vẫn đang dãn nở sinh công dương <code>p · dV &gt; 0</code>, do đó tại <code>u = 2</code> vẫn có <code>δQ = 0 + p · dV &gt; 0</code> (khí vẫn tiếp tục <b>nhận nhiệt</b>!). Từ biểu thức <code>δQ = p₀V₀(10 − 4u)du</code>, điểm đổi dấu truyền nhiệt <code>δQ = 0</code> (tiếp điểm với họ đường đoạn nhiệt) nằm tận ở <code>u* = ${F("10", "4")} = <b>2.5</b></code> (<code>V* = 2.5V₀</code>): khí thu nhiệt trên cả đoạn <code>[V₀; 2.5V₀]</code> và chỉ thực sự tỏa nhiệt trên đoạn cuối <code>(2.5V₀; 3V₀]</code>!</li></ul>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 301,
          subExam: 3,
          sourceTag: 'Waterloo SIN & F=ma',
          unit: 'cm',
          acceptedAnswers: ['30', '30.0'],
          tolerance: { value: 30, relTol: 0.005, absTol: 0.15 },
          placeholder: 'Nhập độ nén cực đại của lò xo (cm)...',
          promptHtml: 'Trên một đường ray thẳng nằm ngang hoàn toàn không có ma sát, xe goòng thứ nhất có khối lượng <code>m₁ = 2.0 kg</code> chuyển động với tốc độ <code>v₁ = 8.0 m/s</code> đuổi theo xe goòng thứ hai có khối lượng <code>m₂ = 6.0 kg</code> đang chạy cùng chiều ở phía trước với tốc độ <code>v₂ = 2.0 m/s</code>. Phía sau đuôi xe thứ hai có gắn một lò xo đệm nhẹ đàn hồi lý tưởng có độ cứng <code>k = 600 N/m</code>. Tính độ nén cực đại <code>Δx<sub>max</sub></code> của lò xo trong quá trình hai xe tương tác (theo đơn vị <code>cm</code>).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Hai xe chuyển động cùng chiều dương trên ray ngang nhẵn: <code>m₁ = 2.0 kg</code> với <code>v₁ = +8.0 m/s</code>; <code>m₂ = 6.0 kg</code> với <code>v₂ = +2.0 m/s</code> (vận tốc tương đối ban đầu <code>v<sub>rel</sub> = v₁ − v₂ = 6.0 m/s</code>); độ cứng lò xo nhẹ <code>k = 600 N/m</code>. Đáp số độ nén cực đại sẽ đổi từ mét (<code>m</code>) sang xentimét (<code>1 m = 100 cm</code>).</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Hệ hai xe và lò xo cô lập theo phương ngang và không có lực tiêu tán nên bảo toàn cả động lượng lẫn cơ năng. Tại thời điểm lò xo bị nén cực đại <code>Δx<sub>max</sub></code>, khoảng cách giữa hai xe đạt cực tiểu (<code>${F("d(x₂ − x₁)", "dt")} = 0</code>) nghĩa là hai xe có <b>cùng vận tốc tức thời bằng vận tốc khối tâm <code>V</code></b>:</p><div class="math-block">(m₁ + m₂) · V = m₁v₁ + m₂v₂, &nbsp;&nbsp;&nbsp; ${F("1", "2")}k · (Δx<sub>max</sub>)² = ${F("1", "2")}m₁v₁² + ${F("1", "2")}m₂v₂² − ${F("1", "2")}(m₁ + m₂)V² = ${F("1", "2")} · ${F("m₁ · m₂", "m₁ + m₂")} · (v₁ − v₂)²</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Khối lượng rút gọn của hệ hai xe là <code>μ = ${F("2.0 × 6.0", "2.0 + 6.0")} = 1.5 kg</code> (hoặc tính <code>V = ${F("2.0 × 8.0 + 6.0 × 2.0", "8.0")} = 3.5 m/s</code>). Thay số tìm thế năng đàn hồi cực đại và <code>Δx<sub>max</sub></code>:</p><div class="math-block">W<sub>đh,max</sub> = ${F("1", "2")} × 1.5 × (8.0 − 2.0)² = 27.0 J &nbsp;⇒&nbsp; Δx<sub>max</sub> = √(${F("2 × 27.0", "600")}) = √0.0900 = 0.30 m = <b>30 cm</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>√(${F("J", "N/m")}) = √(${F("N·m", "N/m")}) = √(m²) = m</code> (đúng). Kiểm tra tổng năng lượng: động năng đầu <code>K₀ = ${F("1", "2")}(2)(64) + ${F("1", "2")}(6)(4) = 64 + 12 = 76.0 J</code>; động năng khối tâm bất biến <code>K<sub>G</sub> = ${F("1", "2")}(8.0)(3.5²) = 49.0 J</code> ⇒ phần cơ năng chuyển vào lò xo đúng bằng <code>76.0 − 49.0 = 27.0 J</code>! <i>Bẫy cần tránh:</i> ngộ nhận lúc nén cực đại hai xe dừng hẳn lại (<code>V = 0</code>, gán sai <code>${F("1", "2")}kΔx² = 76 J</code> vi phạm bảo toàn động lượng!), hoặc quên đổi <code>0.30 m</code> ra <code>30 cm</code>.</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
        {
          type: 'short',
          points: 1.0,
          domain: 'elec',
          topicId: 303,
          subExam: 4,
          sourceTag: 'CPhO & Savchenko Capacitors',
          unit: 'mJ',
          acceptedAnswers: ['80', '80.0'],
          tolerance: { value: 80, relTol: 0.005, absTol: 0.4 },
          placeholder: 'Nhập nhiệt lượng tỏa ra trên R (mJ)...',
          promptHtml: 'Một tụ điện phẳng có điện dung <code>C = 25.0 μF</code> được mắc nối tiếp với điện trở thuần <code>R = 120 Ω</code> vào hai cực của nguồn điện một chiều lý tưởng có suất điện động <code>E = 40.0 V</code> (điện trở trong bằng <code>0</code>) cho tới khi tụ tích điện ổn định hoàn toàn. Sau đó, người ta ngắt nhánh <code>R–C</code> ra khỏi nguồn, đảo ngược hai đầu dây để đổi cực của tụ điện rồi nối trở lại vào chính nguồn điện <code>E = 40.0 V</code> đó. Tính tổng nhiệt lượng <code>Q</code> tỏa ra trên điện trở <code>R</code> kể từ lúc vừa đảo cực nối lại cho đến khi tụ đạt trạng thái cân bằng tĩnh điện mới (theo đơn vị <code>mJ</code>).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Điện dung của tụ <code>C = 25.0 μF = 2.50 × 10<sup>−5</sup> F</code>, suất điện động nguồn lý tưởng <code>E = 40.0 V</code> (giá trị điện trở <code>R = 120 Ω &gt; 0</code> chỉ quyết định hằng số thời gian quá độ <code>τ = RC</code> chứ không ảnh hưởng tới tổng năng lượng tiêu tán khi quá trình kết thúc). Kết quả cuối đổi từ Joule (<code>J</code>) sang milijoule (<code>1 J = 1000 mJ</code>).</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Chọn bản tụ nối với cực dương của nguồn ở <i>lần nối thứ hai</i> làm bản chuẩn: ngay sau khi đảo cực vừa nối vào nguồn, điện tích ban đầu trên bản này là <code>q<sub>đầu</sub> = −C · E</code>; khi nạp ổn định xong ở trạng thái cuối, điện tích trên bản này là <code>q<sub>cuối</sub> = +C · E</code>. Vậy tổng điện lượng dịch chuyển qua nguồn theo chiều lực lạ từ cực âm sang cực dương là <code>Δq = q<sub>cuối</sub> − q<sub>đầu</sub> = +CE − (−CE) = 2C · E</code>, trong khi năng lượng điện trường trong tụ trước và sau đều bằng nhau (<code>W<sub>cuối</sub> = W<sub>đầu</sub> = ${F("1", "2")}CE² ⇒ ΔW<sub>C</sub> = 0</code>):</p><div class="math-block">A<sub>nguồn</sub> = ΔW<sub>C</sub> + Q &nbsp;⇔&nbsp; Δq · E = 0 + Q &nbsp;⇒&nbsp; Q = (2C · E) · E = 2 · C · E²</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay <code>C = 2.50 × 10<sup>−5</sup> F</code> và <code>E = 40.0 V</code> vào công thức nhiệt lượng <code>Q</code>:</p><div class="math-block">Q = 2 × 2.50 × 10<sup>−5</sup> × 40.0² = 5.00 × 10<sup>−5</sup> × 1600 = 0.0800 J = <b>80 mJ</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>F · V² = (C/V) · V² = C · V = J</code> (chuẩn xác). Kiểm chứng độc lập bằng tích phân dòng quá độ: ngay khi đảo cực nối lại, hiệu điện thế đầu trên điện trở là <code>E + U₀ = 2E</code> nên dòng quá độ là <code>i(t) = ${F("2E", "R")}e<sup>−t/(RC)</sup></code> ⇒ tích phân Joule <code>Q = ∫₀<sup>∞</sup> i²R · dt = ${F("4E²", "R")} · ${F("RC", "2")} = 2CE² = 80 mJ</code> (khớp tuyệt đối, độc lập với <code>R = 120 Ω</code>!). <i>Bẫy sai lầm cực kỳ phổ biến:</i> dùng nhầm công thức nạp tụ rỗng <code>${F("1", "2")}CE² = 20 mJ</code> hoặc <code>CE² = 40 mJ</code> (quên rằng điện lượng bơm qua nguồn là <code>2CE</code> làm nhiệt lượng gấp <b>4 lần</b> năng lượng tụ!).</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
        {
          type: 'short',
          points: 1.0,
          domain: 'wave',
          topicId: 305,
          subExam: 4,
          sourceTag: 'INPhO & Waterloo SIN SHM',
          unit: 'cm',
          acceptedAnswers: ['13', '13.0'],
          tolerance: { value: 13, relTol: 0.005, absTol: 0.08 },
          placeholder: 'Nhập biên độ dao động mới A (cm)...',
          promptHtml: 'Một lò xo nhẹ có độ cứng <code>k = 100 N/m</code> đặt thẳng đứng cố định đầu dưới trên sàn ngang, đầu trên gắn một đĩa cân phẳng khối lượng <code>m₁ = 0.50 kg</code> đang đứng yên cân bằng. Thả rơi tự do một cục đất sét mềm có khối lượng <code>m₂ = 0.50 kg</code> từ độ cao <code>h = 28.8 cm</code> phía trên mặt đĩa cân xuống va chạm mềm hoàn toàn (dính chặt vào đĩa). Bỏ qua sức cản không khí, lấy <code>g = 10 m/s²</code>. Tính biên độ dao động điều hòa <code>A</code> của hệ sau va chạm (theo đơn vị <code>cm</code>).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Độ cứng lò xo <code>k = 100 N/m</code>; khối lượng đĩa <code>m₁ = 0.50 kg</code>; khối lượng đất sét <code>m₂ = 0.50 kg</code> ⇒ tổng khối lượng hệ dao động sau va chạm là <code>M = m₁ + m₂ = 1.00 kg</code>; độ cao thả rơi <code>h = 28.8 cm = 0.288 m</code>; <code>g = 10 m/s²</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Quá trình gồm 3 mắt xích vật lí nối tiếp: (i) đất sét rơi tự do đạt tốc độ ngay trước va chạm <code>v₀ = √(2gh)</code>; (ii) va chạm mềm cực ngắn bảo toàn động lượng cho tốc độ đầu của hệ <code>V = ${F("m₂ · v₀", "m₁ + m₂")}</code>; (iii) <b>dịch chuyển vị trí cân bằng (VTCB)</b>: trước va chạm lò xo nén <code>Δl₁ = ${F("m₁g", "k")}</code>, sau va chạm VTCB mới của hệ <code>(m₁ + m₂)</code> nằm thấp hơn vị trí va chạm một đoạn đúng bằng <code>|x₀| = Δl₂ − Δl₁ = ${F("m₂g", "k")}</code>! Áp dụng hệ thức độc lập thời gian quanh VTCB mới với <code>ω = √(${F("k", "m₁ + m₂")})</code>:</p><div class="math-block">v₀ = √(2gh), &nbsp;&nbsp; V = ${F("m₂v₀", "m₁ + m₂")}, &nbsp;&nbsp; |x₀| = ${F("m₂g", "k")}, &nbsp;&nbsp; A = √(x₀² + ${F("V²", "ω²")})</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Tính lần lượt từng đại lượng chuẩn SI rồi đổi sang <code>cm</code>:</p><div class="math-block">v₀ = √(2 × 10 × 0.288) = √5.76 = 2.4 m/s &nbsp;⇒&nbsp; V = ${F("0.50 × 2.4", "1.00")} = 1.2 m/s = 120 cm/s<br/>ω = √(${F("100", "1.00")}) = 10 rad/s, &nbsp; |x₀| = ${F("0.50 × 10", "100")} = 0.050 m = 5.0 cm &nbsp;⇒&nbsp; A = √(5.0² + (${F("120", "10")})²) = √(25 + 144) = <b>13 cm</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Cả <code>|x₀| = 5.0 cm</code> và <code>${F("V", "ω")} = ${F("cm/s", "rad/s")} = 12.0 cm</code> đều mang thứ nguyên độ dài <code>cm</code>, tạo bộ ba Pytago nguyên <code>(5, 12, 13)</code> hoàn hảo! <i>Hai bẫy chết người cần tránh:</i> (1) quên mất VTCB mới bị sụt xuống thêm <code>5.0 cm</code> nên gán sai <code>x₀ = 0</code> (ra đáp số thiếu <code>A = ${F("V", "ω")} = 12 cm</code>); (2) áp dụng sai bảo toàn cơ năng xuyên qua va chạm mềm (trong va chạm mềm một nửa động năng của đất sét đã biến thành nhiệt làm biến dạng đất sét!).</p>`
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 10 (CẤP 4 · LỚP 11–12): HỌC SINH GIỎI QUỐC GIA VPHO & TUYỂN TẬP KVANT
       ====================================================================== */
    {
      id: 'phys_exam_10',
      level: 4,
      sourceBadge: 'HSG Quốc Gia VPhO & Kvant',
      title: 'Đề Thi Số 10 (Cấp 4): Học Sinh Giỏi Quốc Gia Vật Lí (VPhO) & Tuyển Tập Kvant',
      subtitle: 'Vận tốc dọc trục ảnh thấu kính, động năng giật lùi phân rã α, thứ nguyên giọt nước dao động Rayleigh, con lăn Yo-Yo, dãn nở tự do Joule vào chân không, cầu rỗng lăn không trượt, máy lạnh Carnot và cực trị điện áp tụ RLC.',
      description: 'Đề thi nâng cao cấp Quốc gia bao quát động lực học vật rắn lăn, bơm lạnh Carnot, cực trị cảm ứng – RLC, vận tốc ảnh dọc trục, phân rã hạt nhân và thứ nguyên giọt chất lỏng.',
      durationMinutes: 90,
      questions: [
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 404,
          subExam: 4,
          sourceTag: 'Savchenko Geometrical Optics',
          promptHtml: 'Một điểm sáng đặt trên trục chính trước một thấu kính phân kỳ có tiêu cự <code>f = −20 cm</code>, dao động điều hòa dọc theo trục chính với biên độ rất nhỏ quanh vị trí cân bằng cách thấu kính <code>d = 20 cm</code>. Biết tốc độ cực đại của điểm sáng là <code>v₀ = 12 cm/s</code>. Tốc độ cực đại của ảnh ảo qua thấu kính là:',
          options: [
            { key: 'A', html: '<code>6.0 cm/s</code>' },
            { key: 'B', html: '<code>3.0 cm/s</code>' },
            { key: 'C', html: '<code>24 cm/s</code>' },
            { key: 'D', html: '<code>48 cm/s</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Tại vị trí cân bằng của vật <code>d = +20 cm</code> trước thấu kính phân kỳ <code>f = −20 cm</code>, vị trí ảnh ảo cân bằng là <code>d' = ${F('d · f', 'd − f')} = ${F('20 × (−20)', '20 − (−20)')} = ${F('−400', '40')} = −10 cm</code>, ứng với độ phóng đại ngang <code>k = −${F("d'", 'd')} = +${F('1', '2')}</code>. Tuy nhiên điểm sáng dao động nhỏ <b>dọc theo trục chính</b> (chứ không phải vuông góc với trục chính!), nên ta phải lấy đạo hàm theo thời gian hai vế phương trình thấu kính <code>${F('1', 'd')} + ${F('1', "d'")} = ${F('1', 'f')} = const</code>:</p><div class="math-block">−${F('1', 'd²')} · ${F('dd', 'dt')} − ${F('1', "d'²")} · ${F("dd'", 'dt')} = 0 &nbsp;⇒&nbsp; |v'| = (${F("d'", 'd')})² · |v| = k² · |v| &nbsp;⇒&nbsp; v'<sub>max</sub> = (${F('1', '2')})² × 12 = <b>3.0 cm/s</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>6.0 cm/s = ${F('1', '2')} × 12</code> mắc <i>bẫy kinh điển nhất của quang hình nâng cao</i>: dùng nhầm độ phóng đại <i>ngang</i> bậc nhất <code>|k| = ${F('1', '2')}</code> (chỉ đúng khi vật dao động vuông góc với trục chính!) thay vì độ phóng đại <i>dọc</i> <code>k<sub>dọc</sub> = k² = ${F('1', '4')}</code>.</li><li><b>Phương án B [ĐÚNG]:</b> Vi phân chuẩn xác công thức thấu kính chứng minh độ phóng đại dọc trục tỉ lệ với bình phương độ phóng đại ngang <code>k² = ${F('1', '4')}</code>, cho tốc độ cực đại của ảnh là <code>3.0 cm/s</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>24 cm/s</code> vừa dùng nhầm bậc nhất <code>|k|</code> vừa nhân nghịch đảo <code>2 × 12 = 24 cm/s</code>.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>48 cm/s = 4 × 12</code> mắc lỗi đảo ngược tỉ số vi phân thành <code>(${F('d', "d'")})² = 4</code> (nhân <code>4</code> thay vì chia <code>4</code>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'wave',
          topicId: 405,
          subExam: 3,
          sourceTag: 'VPhO Vật Lí Hạt Nhân',
          promptHtml: `Một hạt nhân Poloni ${NUC(210, 84, 'Po')} đang đứng yên tự phân rã phóng xạ α (${NUC(4, 2, 'He')}) tạo thành hạt nhân con Chì ${NUC(206, 82, 'Pb')}. Lấy khối lượng các hạt nhân tỉ lệ với số khối của chúng. Hạt α mang đi bao nhiêu phần trăm tổng năng lượng tỏa ra (dưới dạng động năng) của phản ứng phân rã?`,
          options: [
            { key: 'A', html: '<code>1.90%</code>' },
            { key: 'B', html: '<code>96.2%</code>' },
            { key: 'C', html: '<code>50.0%</code>' },
            { key: 'D', html: '<code>98.1%</code>' }
          ],
          correctOption: 'D',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Hạt nhân mẹ ${NUC(210, 84, 'Po')} đứng yên trước khi phân rã nên tổng động lượng ban đầu của hệ bằng không (<code><span class="m-vec">p</span>₀ = <span class="m-vec">0</span></code>). Theo định luật bảo toàn động lượng cho hệ cô lập <code><span class="m-vec">p</span><sub>α</sub> + <span class="m-vec">p</span><sub>Pb</sub> = <span class="m-vec">0</span></code>, hạt α và hạt nhân con Chì ${NUC(206, 82, 'Pb')} bay giật lùi theo hai hướng ngược nhau với <b>cùng độ lớn động lượng</b> <code>p<sub>α</sub> = p<sub>Pb</sub> = p</code>. Trong miền phi tương đối tính (năng lượng phân rã cỡ vài <code>MeV</code> rất nhỏ so với năng lượng nghỉ hàng nghìn <code>MeV</code>), liên hệ giữa động năng và động lượng là <code>K = ${F('p²', '2m')}</code>, tức động năng chia <b>tỉ lệ nghịch</b> với khối lượng:</p><div class="math-block">${F('K<sub>α</sub>', 'K<sub>Pb</sub>')} = ${F('m<sub>Pb</sub>', 'm<sub>α</sub>')} ≈ ${F('206', '4')} &nbsp;⇒&nbsp; ${F('K<sub>α</sub>', 'ΔE')} = ${F('K<sub>α</sub>', 'K<sub>α</sub> + K<sub>Pb</sub>')} = ${F('206', '4 + 206')} = ${F('206', '210')} ≈ <b>98.1%</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>1.90% = ${F('4', '210')} × 100%</code> là tỉ lệ phần trăm động năng giật lùi của <b>hạt nhân con nặng ${NUC(206, 82, 'Pb')}</b> (hoặc mắc lỗi tưởng động năng tỉ lệ thuận với khối lượng!).</li><li><b>Phương án B [SAI]:</b> Giá trị <code>96.2%</code> phát sinh do lấy nhầm hiệu số khối chia cho số khối hạt con hoặc hạt mẹ: <code>${F('206 − 4', '210')} ≈ 96.19%</code> (hoặc <code>${F('206', '214')}</code> do cộng nhầm <code>210 + 4 = 214</code> ở mẫu số!).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>50.0%</code> mắc ngộ nhận hai hạt bay ngược chiều có động lượng bằng nhau thì chia đôi đều năng lượng tỏa ra (chỉ đúng khi hai mảnh phân rã có khối lượng bằng nhau!).</li><li><b>Phương án D [ĐÚNG]:</b> Hạt α rất nhẹ (<code>A<sub>α</sub> = 4</code>) so với hạt nhân con giật lùi (<code>A<sub>Pb</sub> = 206</code>) nên mang đi gần như toàn bộ năng lượng tỏa ra: <code>${F('206', '210')} × 100% ≈ 98.095% ≈ 98.1%</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'exp',
          topicId: 406,
          subExam: 2,
          sourceTag: 'Lord Rayleigh / Buckingham Π',
          promptHtml: 'Trong môi trường vi trọng lực trên trạm vũ trụ quốc tế ISS, một giọt nước hình cầu tự do bán kính <code>R</code>, khối lượng riêng <code>ρ</code> (<code>kg/m³</code>) và hệ số căng bề mặt <code>σ</code> (<code>N/m</code>) khi bị kích thích nhẹ sẽ dao động hình dạng với tần số riêng <code>f</code>. Theo phân tích thứ nguyên Buckingham Π, tần số <code>f</code> tỉ lệ theo quy luật nào?',
          options: [
            { key: 'A', html: '<code>f ∝ √(σ / (ρ·R))</code>' },
            { key: 'B', html: '<code>f ∝ √(σ / (ρ·R²))</code>' },
            { key: 'C', html: '<code>f ∝ √(σ / (ρ·R³))</code>' },
            { key: 'D', html: '<code>f ∝ √(ρ·R³ / σ)</code>' }
          ],
          correctOption: 'C',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Biểu diễn thứ nguyên của tất cả các đại lượng qua 3 thứ nguyên cơ bản Khối lượng <code>M</code>, Chiều dài <code>L</code> và Thời gian <code>T</code>: tần số <code>[f] = T<sup>−1</sup></code>; bán kính <code>[R] = L</code>; khối lượng riêng <code>[ρ] = M · L<sup>−3</sup></code>; hệ số căng bề mặt <code>[σ] = ${F('[F]', '[L]')} = ${F('M · L · T<sup>−2</sup>', 'L')} = M · T<sup>−2</sup></code>. Đặt quy luật lũy thừa <code>f ∝ σ<sup>a</sup> · ρ<sup>b</sup> · R<sup>c</sup></code> và cân bằng số mũ thứ nguyên ở hai vế:</p><div class="math-block">T<sup>−1</sup> = (M · T<sup>−2</sup>)<sup>a</sup> · (M · L<sup>−3</sup>)<sup>b</sup> · L<sup>c</sup> = M<sup>a+b</sup> · L<sup>−3b+c</sup> · T<sup>−2a</sup> &nbsp;⇒&nbsp; a = ${F('1', '2')}, &nbsp; b = −${F('1', '2')}, &nbsp; c = −${F('3', '2')} &nbsp;⇒&nbsp; <b>f ∝ √(${F('σ', 'ρ · R³')})</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Tổ hợp <code>√(${F('σ', 'ρ · R')})</code> có thứ nguyên <code>√(${F('M · T<sup>−2</sup>', 'M · L<sup>−3</sup> · L')}) = L · T<sup>−1</sup></code> — đây là thứ nguyên của <b>tốc độ sóng mao dẫn</b> chứ không phải tần số <code>T<sup>−1</sup></code>!</li><li><b>Phương án B [SAI]:</b> Tổ hợp <code>√(${F('σ', 'ρ · R²')})</code> có thứ nguyên <code>L<sup>1/2</sup> · T<sup>−1</sup></code> (còn dư <code>√L</code> chưa triệt tiêu hết thứ nguyên chiều dài).</li><li><b>Phương án C [ĐÚNG]:</b> Vì <code>ρ · R³</code> có thứ nguyên đúng bằng khối lượng <code>M</code> của giọt nước và <code>σ</code> đóng vai trò giống độ cứng đàn hồi hiệu dụng <code>k<sub>eff</sub> (M · T<sup>−2</sup>)</code>, nên <code>f ∝ √(${F('k<sub>eff</sub>', 'm')}) ∝ √(${F('σ', 'ρ · R³')})</code> (công thức chính xác của Lord Rayleigh cho mode tứ cực cơ bản là <code>ω = √(${F('8σ', 'ρR³')})</code>).</li><li><b>Phương án D [SAI]:</b> Tổ hợp <code>√(${F('ρ · R³', 'σ')})</code> có thứ nguyên là <code>T</code> — đây là quy luật tỉ lệ của <b>chu kỳ dao động</b> chứ không phải tần số <code>f = ${F('1', 'T')}</code>!</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'mech',
          topicId: 401,
          subExam: 2,
          sourceTag: 'Con Lăn Yo-Yo Trọng Trường',
          promptHtml: 'Một sợi dây mảnh rất nhẹ không dãn được quấn nhiều vòng quanh mặt trụ của một khối trụ đặc đồng chất khối lượng <code>M = 2.0 kg</code>, bán kính <code>R</code> (mô-men quán tính đối với trục trụ là <code>I = ½MR²</code>). Giữ cố định đầu tự do của dây lên trần nhà rồi thả nhẹ cho khối trụ rơi thẳng đứng xuống dưới sao cho đoạn dây treo luôn thẳng đứng và không trượt trên mặt trụ. Lấy <code>g = 10 m/s²</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Gia tốc rơi thẳng đứng của khối tâm hình trụ không đổi và bằng <code>(2/3)g ≈ 6.67 m/s²</code>.', isTrue: true },
            { html: 'Lực căng của sợi dây treo trong suốt quá trình khối trụ rơi xuống có độ lớn bằng <code>10.0 N</code>.', isTrue: false },
            { html: 'Khi khối tâm hình trụ rơi xuống được quãng đường <code>h = 1.20 m</code> kể từ lúc thả, tốc độ tịnh tiến của khối tâm đạt đúng <code>4.0 m/s</code>.', isTrue: true },
            { html: 'Ở mọi thời điểm khi đang rơi, động năng quay quanh khối tâm bằng đúng một nửa động năng tịnh tiến của khối tâm.', isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Chọn trục tọa độ hướng thẳng đứng xuống dưới. Khối trụ đặc đồng chất (<code>M = 2.0 kg</code>, <code>I = ${F('1', '2')}M · R²</code>) vừa tịnh tiến đi xuống với gia tốc khối tâm <code>a</code>, vừa quay nhả dây quanh trục khối tâm với gia tốc góc <code>γ</code>. Do dây không dãn và không trượt trên mặt trụ nên điểm tiếp xúc của dây đứng yên tức thời, cho liên kết động học <code>v = ω · R</code> và <code>a = γ · R</code>. Kết hợp phương trình Newton tịnh tiến và phương trình mô-men quay quanh khối tâm:</p><div class="math-block">M · g − T = M · a &nbsp;&nbsp;và&nbsp;&nbsp; T · R = I · γ = (${F('1', '2')}M · R²)(${F('a', 'R')}) &nbsp;⇒&nbsp; T = ${F('1', '2')}M · a</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Thế <code>T = ${F('1', '2')}M · a</code> vào phương trình lực thẳng đứng: <code>M · g − ${F('1', '2')}M · a = M · a ⇔ ${F('3', '2')}a = g ⇒ a = ${F('2', '3')}g = ${F('2', '3')} × 10 = ${F('20', '3')} m/s² ≈ 6.67 m/s²</code> (gia tốc hằng số không đổi).</li><li><b>b) [SAI]:</b> Thay <code>a = ${F('2', '3')}g</code> vào biểu thức lực căng dây: <code>T = ${F('1', '2')}M · (${F('2', '3')}g) = ${F('1', '3')}M · g = ${F('1', '3')} × 2.0 × 10 = <b>${F('20', '3')} N ≈ 6.67 N</b></code> (chứ không phải <code>10.0 N</code>! Giá trị <code>10.0 N = ${F('1', '2')}Mg</code> là bẫy khi dùng nhầm mô-men quán tính của <i>vành trụ rỗng mỏng</i> <code>I = MR²</code>).</li><li><b>c) [ĐÚNG]:</b> Thả nhẹ từ trạng thái nghỉ (<code>v₀ = 0</code>) rơi thẳng biến đổi đều với gia tốc <code>a = ${F('20', '3')} m/s²</code> qua quãng đường <code>h = 1.20 m</code>: <code>v = √(2 · a · h) = √(2 × ${F('20', '3')} × 1.20) = √16 = 4.0 m/s</code> (kiểm chứng bằng bảo toàn cơ năng: <code>Mgh = ${F('3', '4')}Mv² ⇒ v = √(${F('4gh', '3')}) = 4.0 m/s</code>).</li><li><b>d) [ĐÚNG]:</b> Ở mọi thời điểm bất kỳ khi đang rơi (<code>v = ω · R</code>), động năng quay quanh khối tâm là <code>K<sub>quay</sub> = ${F('1', '2')}I · ω² = ${F('1', '2')}(${F('1', '2')}M · R²)(${F('v', 'R')})² = ${F('1', '4')}M · v² = ${F('1', '2')} · (${F('1', '2')}M · v²) = ${F('1', '2')}K<sub>tt</sub></code> — luôn bằng đúng một nửa động năng tịnh tiến của khối tâm.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'thermo',
          topicId: 402,
          subExam: 4,
          sourceTag: 'Dãn Nở Tự Do Joule Vào Chân Không',
          promptHtml: 'Một bình cứng có vỏ cách nhiệt tuyệt đối được chia làm hai ngăn bởi một vách mỏng: ngăn bên trái thể tích <code>V₀</code> chứa <code>n = 1.0 mol</code> khí lý tưởng đơn nguyên tử ở nhiệt độ <code>T₀ = 300 K</code>, áp suất <code>p₀</code>; ngăn bên phải thể tích <code>2V₀</code> được hút <b>chân không</b> hoàn toàn. Người ta chọc thủng vách ngăn để khí dãn nở tự do chiếm toàn bộ thể tích <code>3V₀</code> và chờ đến khi khí cân bằng nhiệt động trở lại. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Trong quá trình dãn nở tự do vào chân không, khối khí không thực hiện công lên môi trường ngoài (<code>A = 0</code>) và không trao đổi nhiệt (<code>Q = 0</code>) nên nội năng không đổi.', isTrue: true },
            { html: 'Theo phương trình đoạn nhiệt Poisson <code>T·V<sup>2/3</sup> = const</code>, nhiệt độ cân bằng cuối của khí hạ xuống còn <code>300 / 3<sup>2/3</sup> ≈ 144 K</code>.', isTrue: false },
            { html: 'Ở trạng thái cân bằng cuối cùng, nhiệt độ khí vẫn bằng <code>300 K</code> và áp suất khí giảm xuống còn <code>p₀ / 3</code>.', isTrue: true },
            { html: 'Vì nhiệt độ đầu và cuối của khối khí bằng nhau nên độ biến thiên entropy của khối khí trong quá trình này bằng <code>0</code>.', isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Chọn hệ khảo sát là toàn bộ không gian bên trong vỏ bình cứng cách nhiệt (gồm cả ngăn trái <code>V₀</code> và ngăn chân không <code>2V₀</code>). Vì thành bình hoàn toàn cứng vững không dịch chuyển nên công trao đổi với bên ngoài bằng không (<code>A = 0</code>), và vỏ cách nhiệt tuyệt đối nên nhiệt trao đổi bằng không (<code>Q = 0</code>). Đặc biệt cần phân biệt rạch ròi: dãn nở tự do Joule vào chân không là một quá trình <b>đoạn nhiệt bất thuận nghịch</b> (không chuẩn tĩnh):</p><div class="math-block">ΔU = Q − A = 0 − 0 = 0, &nbsp;&nbsp;&nbsp; U<sub>lí tưởng</sub> = ${F('3', '2')}n · R · T &nbsp;⇒&nbsp; ΔT = 0, &nbsp;&nbsp;&nbsp; ΔS = ∫<sub>(tn)</sub> ${F('δQ<sub>tn</sub>', 'T')} = n · R · ln(${F('V₂', 'V₁')})</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Phần bên phải là chân không hoàn toàn (không có pít-tông hay khí cản để khối khí đẩy sinh công) và toàn bộ vỏ ngoài của bình cứng cách nhiệt nên <code>A = 0</code> và <code>Q = 0</code>. Theo Nguyên lý I Nhiệt động lực học <code>ΔU = Q − A = 0</code>, nội năng ở trạng thái cân bằng cuối bằng đúng nội năng ban đầu.</li><li><b>b) [SAI]:</b> Phương trình đoạn nhiệt Poisson <code>T · V<sup>γ−1</sup> = const</code> chỉ nghiệm đúng cho quá trình đoạn nhiệt <b>thuận nghịch (chuẩn tĩnh)</b> — nơi khí phải thực hiện công dương đẩy thành pít-tông di chuyển chậm làm nội năng và nhiệt độ giảm! Quá trình dãn tự do vào chân không hoàn toàn không chuẩn tĩnh và không sinh công nên <b>tuyệt đối không được phép dùng phương trình Poisson</b>; nhiệt độ cân bằng cuối thực tế vẫn là <code><b>300 K</b></code> chứ không hạ xuống <code>144 K</code>!</li><li><b>c) [ĐÚNG]:</b> Đối với khí lý tưởng, các phân tử không có thế năng tương tác nên nội năng <code>U(T)</code> chỉ phụ thuộc duy nhất vào nhiệt độ tuyệt đối <code>T</code>; từ <code>ΔU = 0</code> suy ra <code>T<sub>cuối</sub> = T₀ = 300 K</code>. Thể tích chiếm chỗ tăng gấp ba từ <code>V₀</code> lên <code>3V₀</code> ở cùng nhiệt độ nên theo định luật Boyle: <code>p<sub>cuối</sub> = ${F('p₀ · V₀', '3V₀')} = ${F('p₀', '3')}</code>.</li><li><b>d) [SAI]:</b> Entropy <code>S</code> là một <b>hàm trạng thái</b> nên độ biến thiên <code>ΔS</code> chỉ phụ thuộc vào trạng thái đầu <code>(T₀, V₀)</code> và trạng thái cuối <code>(T₀, 3V₀)</code>. Để tính <code>ΔS</code>, ta nối hai trạng thái này bằng một quá trình <i>đẳng nhiệt thuận nghịch tưởng tượng</i> ở <code>T₀</code> (trong quá trình thay thế đó <code>dU = 0 ⇒ δQ<sub>tn</sub> = p · dV = ${F('nRT₀', 'V')}dV</code>): <code>ΔS = n · R · ln(${F('3V₀', 'V₀')}) = <b>R · ln 3 ≈ +9.13 J/K &gt; 0</b></code> (khác <code>0</code>! Entropy của hệ cô lập tăng lên đúng theo Nguyên lý II cho quá trình bất thuận nghịch).</li></ul>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 401,
          subExam: 1,
          sourceTag: 'VPhO Cơ Vật Rắn',
          unit: 'm/s',
          acceptedAnswers: ['6', '6.0'],
          tolerance: { value: 6, relTol: 0.005, absTol: 0.03 },
          placeholder: 'Nhập tốc độ khối tâm v (m/s)...',
          promptHtml: 'Một quả cầu rỗng thành mỏng đồng chất có khối lượng <code>M</code>, bán kính <code>R</code> (mô-men quán tính đối với trục đi qua tâm là <code>I = (2/3)MR²</code>) được thả nhẹ từ trạng thái nghỉ ở độ cao <code>h = 3.00 m</code> để lăn không trượt xuống một mặt phẳng nghiêng cố định. Lấy <code>g = 10 m/s²</code>. Tính tốc độ khối tâm <code>v</code> của quả cầu rỗng khi tới chân mặt phẳng nghiêng (theo đơn vị m/s).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Độ cao thả ban đầu của khối tâm so với chân dốc <code>h = 3.00 m</code>, vận tốc đầu <code>v₀ = 0</code>, tốc độ góc đầu <code>ω₀ = 0</code>, gia tốc trọng trường <code>g = 10 m/s²</code>, mô-men quán tính đối với trục qua khối tâm <code>I = ${F('2', '3')}M · R²</code> (mọi đại lượng đều ở đơn vị chuẩn SI). Quả cầu lăn không trượt trên mặt phẳng nghiêng cố định nên điểm tiếp xúc tức thời có vận tốc bằng không, dẫn tới lực ma sát nghỉ <b>không sinh công</b> (<code>A<sub>msn</sub> = 0</code>) và điều kiện liên kết động học <code>v = ω · R</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Áp dụng định luật bảo toàn cơ năng cho vật rắn (thế năng trọng trường chuyển hóa thành tổng động năng tịnh tiến của khối tâm và động năng quay quanh khối tâm theo định lý König):</p><div class="math-block">M · g · h = K<sub>tt</sub> + K<sub>quay</sub> = ${F('1', '2')}M · v² + ${F('1', '2')}I · ω² = ${F('1', '2')}M · v² + ${F('1', '2')}(${F('2', '3')}M · R²)(${F('v', 'R')})²</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Rút gọn khối lượng <code>M</code> và bán kính <code>R²</code> ở hai vế: <code>g · h = (${F('1', '2')} + ${F('1', '3')})v² = ${F('5', '6')}v²</code>, giải tìm <code>v</code> rồi thay số <code>g = 10 m/s²</code>, <code>h = 3.00 m</code>:</p><div class="math-block">v = √(${F('6 · g · h', '5')}) = √(${F('6 × 10 × 3.00', '5')}) = √(${F('180', '5')}) = √36 = <b>6.0 m/s</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên dưới dấu căn là <code>(m/s²) · m = m²/s²</code> nên khai căn cho <code>m/s</code> (đúng). Độc lập với cả khối lượng <code>M</code> lẫn bán kính <code>R</code>! So sánh vật lí: nếu trượt không ma sát không quay thì <code>v<sub>trượt</sub> = √(2gh) = √60 ≈ 7.75 m/s</code>; do phải chia sẻ <code>${F('2', '5')}</code> cơ năng cho chuyển động quay nên tốc độ tịnh tiến giảm xuống còn <code>6.0 m/s</code>. <i>Bẫy cần tránh:</i> dùng nhầm mô-men quán tính của quả cầu <i>đặc</i> <code>${F('2', '5')}MR²</code> (cho kết quả sai <code>√(${F('300', '7')}) ≈ 6.55 m/s</code>) hoặc bỏ quên động năng quay.</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
        {
          type: 'short',
          points: 1.0,
          domain: 'thermo',
          topicId: 402,
          subExam: 1,
          sourceTag: 'Kvant Thermodynamics',
          unit: 'J',
          acceptedAnswers: ['240', '240.0'],
          tolerance: { value: 240, relTol: 0.005, absTol: 1 },
          placeholder: 'Nhập công điện tối thiểu A (J)...',
          promptHtml: 'Một máy làm lạnh lý tưởng hoạt động theo chu trình Carnot ngược, lấy nhiệt từ buồng đông lạnh ở nhiệt độ <code>t₂ = −23 °C</code> và nhả nhiệt ra không khí phòng ở nhiệt độ <code>t₁ = 27 °C</code> (lấy <code>T(K) = t(°C) + 273</code>). Để hút được nhiệt lượng <code>Q₂ = 1200 J</code> ra khỏi buồng đông lạnh, máy nén phải tiêu tốn công cơ học tối thiểu <code>A</code> bằng bao nhiêu Joule?',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Trong mọi định luật Nguyên lý II Nhiệt động lực học, bắt buộc phải đổi nhiệt độ từ Celsius sang thang nhiệt độ tuyệt đối Kelvin chuẩn SI: nhiệt độ nguồn lạnh <code>T₂ = t₂ + 273 = −23 + 273 = 250 K</code>; nhiệt độ nguồn nóng (môi trường phòng) <code>T₁ = t₁ + 273 = 27 + 273 = 300 K</code>; nhiệt lượng hút khỏi nguồn lạnh <code>Q₂ = 1200 J</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Theo Nguyên lý I cho một chu trình khép kín, nhiệt lượng nhả ra phòng là <code>Q₁ = Q₂ + A</code>. Vì máy lạnh lý tưởng vận hành theo chu trình Carnot ngược thuận nghịch (công tiêu tốn đạt tối thiểu <code>ΔS<sub>vũ trụ</sub> = 0</code>), đẳng thức Clausius bắt buộc <code>${F('Q₁', 'T₁')} = ${F('Q₂', 'T₂')}</code>, dẫn tới hệ số làm lạnh cực đại <code>COP = ${F('Q₂', 'A')}</code>:</p><div class="math-block">${F('Q₂ + A', 'T₁')} = ${F('Q₂', 'T₂')} &nbsp;⇒&nbsp; A = Q₂ · ${F('T₁ − T₂', 'T₂')}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay <code>Q₂ = 1200 J</code>, <code>T₁ = 300 K</code> và <code>T₂ = 250 K</code> vào công thức công tối thiểu:</p><div class="math-block">A = 1200 × ${F('300 − 250', '250')} = 1200 × ${F('50', '250')} = 1200 × ${F('1', '5')} = <b>240 J</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>J × ${F('K', 'K')} = J</code> (đúng). Thử lại đẳng thức Clausius: nhiệt nhả ra phòng là <code>Q₁ = Q₂ + A = 1200 + 240 = 1440 J</code> ⇒ <code>${F('Q₁', 'T₁')} = ${F('1440', '300')} = 4.80 J/K</code> và <code>${F('Q₂', 'T₂')} = ${F('1200', '250')} = 4.80 J/K</code> (cân bằng entropy tuyệt đối; hệ số làm lạnh <code>COP = ${F('1200', '240')} = 5.0</code>). <i>Hai bẫy sai lầm chí mạng:</i> (1) thay trực tiếp độ Celsius <code>−23</code> và <code>27</code> vào mẫu số mà không đổi ra Kelvin; (2) áp dụng nhầm hiệu suất động cơ nhiệt <code>η = ${F('T₁ − T₂', 'T₁')} = ${F('50', '300')} = ${F('1', '6')}</code> (chia cho <code>T₁ = 300 K</code> thay vì <code>T₂ = 250 K</code>, ra đáp số sai <code>200 J</code>!).</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
        {
          type: 'short',
          points: 1.0,
          domain: 'elec',
          topicId: 403,
          subExam: 3,
          sourceTag: 'VPhO Điện Xoay Chiều',
          unit: 'V',
          acceptedAnswers: ['250', '250.0'],
          tolerance: { value: 250, relTol: 0.005, absTol: 1 },
          placeholder: 'Nhập điện áp cực đại U(L,max) (V)...',
          promptHtml: 'Đặt điện áp xoay chiều có giá trị hiệu dụng không đổi <code>U = 150 V</code>, tần số không đổi vào hai đầu đoạn mạch mắc nối tiếp gồm điện trở thuần <code>R = 90 Ω</code>, tụ điện có dung kháng <code>Z<sub>C</sub> = 120 Ω</code> và cuộn cảm thuần có độ tự cảm <code>L</code> thay đổi được. Điều chỉnh <code>L</code> để điện áp hiệu dụng trên cuộn cảm đạt cực đại <code>U<sub>L,max</sub></code>. Tính giá trị <code>U<sub>L,max</sub></code> (theo đơn vị V).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Tất cả các thông số mạch xoay chiều RLC nối tiếp đều ở chuẩn SI: điện áp hiệu dụng toàn mạch <code>U = 150 V</code>, điện trở thuần <code>R = 90 Ω</code>, dung kháng <code>Z<sub>C</sub> = 120 Ω</code> (nhận diện bộ ba Pythagoras vàng <code>90² + 120² = 150²</code>!), biến số điều chỉnh là cảm kháng <code>Z<sub>L</sub> = ω · L &gt; 0</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Điện áp hiệu dụng trên cuộn cảm thuần là <code>U<sub>L</sub> = I · Z<sub>L</sub> = ${F('U · Z<sub>L</sub>', '√[R² + (Z<sub>L</sub> − Z<sub>C</sub>)²]')}</code>. Chia cả tử và mẫu cho <code>Z<sub>L</sub> &gt; 0</code> và đặt ẩn phụ <code>x = ${F('1', 'Z<sub>L</sub>')} &gt; 0</code> để đưa về cực tiểu của một tam thức bậc hai dưới dấu căn ở mẫu số:</p><div class="math-block">U<sub>L</sub> = ${F('U', '√[(R² + Z<sub>C</sub>²)x² − 2Z<sub>C</sub> · x + 1]')} = ${F('U', `√[(R² + Z<sub>C</sub>²)(x − ${F('Z<sub>C</sub>', 'R² + Z<sub>C</sub>²')})² + ${F('R²', 'R² + Z<sub>C</sub>²')}]`)}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Mẫu số đạt giá trị nhỏ nhất khi bình phương triệt tiêu tại <code>x = ${F('1', 'Z<sub>L</sub>')} = ${F('Z<sub>C</sub>', 'R² + Z<sub>C</sub>²')} ⇔ Z<sub>L</sub> = ${F('90² + 120²', '120')} = 187.5 Ω</code>. Khi đó giá trị cực đại <code>U<sub>L,max</sub></code> bằng:</p><div class="math-block">U<sub>L,max</sub> = ${F('U · √(R² + Z<sub>C</sub>²)', 'R')} = ${F('150 × √(90² + 120²)', '90')} = ${F('150 × 150', '90')} = <b>250 V</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>${F('V · Ω', 'Ω')} = V</code> (chuẩn xác). Thử lại trực tiếp tại <code>Z<sub>L</sub> = 187.5 Ω</code>: tổng trở mạch là <code>Z = √[90² + (187.5 − 120)²] = √(8100 + 4556.25) = √12656.25 = 112.5 Ω</code> ⇒ dòng hiệu dụng <code>I = ${F('150', '112.5')} = ${F('4', '3')} A</code> ⇒ <code>U<sub>L</sub> = ${F('4', '3')} × 187.5 = 250 V</code> (khi đó vectơ điện áp toàn mạch <code><span class="m-vec">U</span></code> vuông pha với <code><span class="m-vec">U</span><sub>RC</sub></code>: <code>U<sub>L,max</sub>² = U² + U<sub>RC</sub>² = 150² + 200² = 250²</code>!). <i>Bẫy cần tránh:</i> ngộ nhận <code>U<sub>L</sub></code> đạt cực đại khi mạch cộng hưởng <code>Z<sub>L</sub> = Z<sub>C</sub> = 120 Ω</code> (tại cộng hưởng <code>U<sub>L</sub> = ${F('150', '90')} × 120 = 200 V &lt; 250 V</code>!).</p>`
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 11 (CẤP 4 · LỚP 11–12): EUROPEAN PHO (EUPHO), JAAN KALDA & PRINCETON PUPC
       ====================================================================== */
    {
      id: 'phys_exam_11',
      level: 4,
      sourceBadge: 'EuPhO • Jaan Kalda • PUPC',
      title: 'Đề Thi Số 11 (Cấp 4): European Physics Olympiad (EuPhO), Kalda & Princeton PUPC',
      subtitle: 'Lưới điện trở tổ ong vô hạn Kalda, hệ vô tiêu mở rộng chùm laser, thứ nguyên sóng xung kích cầu G.I. Taylor, phân rã tứ xung lượng tương đối tính, trụ đặc chuyển từ trượt sang lăn, dao động đoạn nhiệt Rüchardt, hai thanh trượt ray từ và ngưỡng phản ứng hạt nhân Rutherford.',
      description: 'Đề thi tổng hợp chuẩn Châu Âu & Bắc Mỹ từ EuPhO, chuyên đề Jaan Kalda (TalTech) và Princeton PUPC: Chồng chất dòng trên lưới tổ ong vô hạn, tứ xung lượng tương đối tính hẹp, bảo toàn mô-men động lượng lăn – trượt, ống đoạn nhiệt Rüchardt và xung lượng từ trường.',
      durationMinutes: 90,
      questions: [
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'elec',
          topicId: 407,
          subExam: 3,
          sourceTag: 'Jaan Kalda Infinite Circuits',
          promptHtml: 'Xét một mạng lưới điện trở phẳng vô hạn hai chiều có cấu trúc <b>tổ ong lục giác đều</b> (giống mạng tinh thể graphene: tại mỗi nút lưới có đúng <code>z = 3</code> đoạn cạnh gặp nhau một cách đối xứng). Biết mỗi đoạn cạnh nối giữa hai nút lưới kề nhau là một điện trở thuần giống hệt nhau có giá trị <code>R = 12.0 Ω</code>. Điện trở tương đương <code>R<sub>AB</sub></code> đo giữa hai nút lưới <code>A</code> và <code>B</code> nằm kề sát nhau trên cùng một cạnh bằng:',
          options: [
            { key: 'A', html: '<code>4.0 Ω</code>' },
            { key: 'B', html: '<code>6.0 Ω</code>' },
            { key: 'C', html: '<code>8.0 Ω</code>' },
            { key: 'D', html: '<code>12.0 Ω</code>' }
          ],
          correctOption: 'C',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Vì hệ phương trình Kirchhoff là tuyến tính, ta áp dụng <b>nguyên lý chồng chất dòng điện đối xứng</b> của Jaan Kalda cho mọi lưới đều vô hạn có bậc đối xứng nút <code>z</code> (ở mạng tổ ong lục giác đều, mỗi đỉnh có <code>z = 3</code> cạnh tương đương nhau):<br/>• <i>Trạng thái 1:</i> Bơm dòng điện <code>I</code> vào nút <code>A</code> và thu dòng ở vòng biên vô cùng. Do tính đối xứng quay bậc <code>3</code> quanh <code>A</code>, dòng điện chia đều cho <code>3</code> cạnh xuất phát từ <code>A</code>, nên nhánh trực tiếp <code>AB</code> nhận dòng <code>I₁ = ${F("I", "3")}</code> chảy từ <code>A</code> sang <code>B</code>.<br/>• <i>Trạng thái 2:</i> Bơm dòng <code>I</code> từ vòng biên vô cùng hội tụ đều về rút ra ở nút <code>B</code>. Do tính đối xứng quay bậc <code>3</code> quanh <code>B</code>, mỗi cạnh đi vào <code>B</code> đều tải dòng <code>I₂ = ${F("I", "3")}</code> chảy từ <code>A</code> sang <code>B</code>.<br/>Chồng chất hai trạng thái (dòng ở vô cùng triệt tiêu hết, tương đương nối nguồn dòng <code>I</code> vào <code>A</code> và lấy ra ở <code>B</code>), tổng dòng điện chạy qua điện trở cạnh <code>AB</code> là <code>I<sub>AB</sub> = I₁ + I₂ = ${F("2", "z")}I = ${F("2", "3")}I</code>:</p><div class="math-block">U<sub>AB</sub> = I<sub>AB</sub> · R = ${F("2", "3")}I · R &nbsp;⇒&nbsp; R<sub>AB</sub> = ${F("U<sub>AB</sub>", "I")} = ${F("2", "z")}R = ${F("2", "3")} × 12.0 = <b>8.0 Ω</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>4.0 Ω = ${F("R", "3")}</code> mắc lỗi chỉ xét một nửa bài toán (chỉ bơm dòng <code>I</code> vào <code>A</code> mà quên chồng chất phần dòng hút về nút <code>B</code>, hoặc nhầm với lưới lập phương 3 chiều có <code>z = 6</code> nơi <code>R<sub>AB</sub> = ${F("2", "6")}R = ${F("R", "3")}</code>!).</li><li><b>Phương án B [SAI]:</b> Giá trị <code>6.0 Ω = ${F("R", "2")}</code> là <i>bẫy học vẹt công thức</i> của lưới <b>ô vuông</b> vô hạn (<code>z = 4 ⇒ ${F("2", "4")}R = ${F("R", "2")}</code>) mà không nhận ra nút mạng tổ ong chỉ có <code>z = 3</code> nhánh thoát dòng nên điện trở tương đương lớn hơn!</li><li><b>Phương án C [ĐÚNG]:</b> Bậc nút <code>z = 3</code> cho công thức tổng quát <code>R<sub>AB</sub> = ${F("2", "3")}R = 8.0 Ω</code> (phần mạng vô hạn bao ngoài tương đương một điện trở <code>24.0 Ω</code> mắc song song với cạnh trực tiếp <code>12.0 Ω</code>: <code>${F("12 × 24", "12 + 24")} = 8.0 Ω</code>).</li><li><b>Phương án D [SAI]:</b> Giá trị <code>12.0 Ω = R</code> bỏ qua toàn bộ dòng điện rẽ nhánh qua mạng lưới lục giác bao xung quanh đoạn <code>AB</code>.</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 404,
          subExam: 3,
          sourceTag: 'EuPhO Laser Beam Expander',
          promptHtml: 'Một hệ quang học vô tiêu Galileo dùng để mở rộng chùm tia laser gồm một thấu kính phân kỳ mỏng có tiêu cự <code>f₁ = −5.0 cm</code> đặt đồng trục phía trước một thấu kính hội tụ mỏng có tiêu cự <code>f₂ = +20.0 cm</code>, hai quang tâm cách nhau đúng <code>a = f₁ + f₂ = 15.0 cm</code>. Chiếu dọc theo trục chính đi vào thấu kính <code>O₁</code> một chùm tia laser song song tiết diện tròn đường kính <code>D₁ = 2.0 mm</code> có cường độ sáng đều <code>I₁</code> (công suất bức xạ trên một đơn vị diện tích; bỏ qua sự phản xạ và hấp thụ ánh sáng ở các thấu kính). Chùm tia ló ra khỏi thấu kính <code>O₂</code> là chùm song song có đường kính <code>D₂</code> và cường độ sáng <code>I₂</code> thỏa mãn:',
          options: [
            { key: 'A', html: '<code>D₂ = 8.0 mm</code> và <code>I₂ = I₁ / 16</code>' },
            { key: 'B', html: '<code>D₂ = 8.0 mm</code> và <code>I₂ = I₁ / 4</code>' },
            { key: 'C', html: '<code>D₂ = 6.0 mm</code> và <code>I₂ = I₁ / 9</code>' },
            { key: 'D', html: '<code>D₂ = 0.50 mm</code> và <code>I₂ = 16 · I₁</code>' }
          ],
          correctOption: 'A',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Với khoảng cách hai quang tâm <code>a = 15.0 cm = f₂ − |f₁|</code>, tiêu điểm ảnh chính <code>F'₁</code> của thấu kính phân kỳ (nằm trước <code>O₁</code> đoạn <code>|f₁| = 5.0 cm</code>) trùng khít với tiêu điểm vật chính <code>F₂</code> của thấu kính hội tụ (nằm trước <code>O₂</code> đoạn <code>5.0 + 15.0 = 20.0 cm = f₂</code>). Chùm tia tới song song đường kính <code>D₁</code> sau khi qua <code>O₁</code> trở thành chùm phân kỳ có đường kéo dài xuất phát từ <code>F'₁ ≡ F₂</code>, tới đập lên <code>O₂</code> rồi ló ra thành chùm song song đường kính <code>D₂</code>. Xét hai tam giác cân đồng dạng chung đỉnh tại <code>F'₁ ≡ F₂</code> và áp dụng bảo toàn công suất quang học <code>P = I · (${F("πD²", "4")}) = const</code>:</p><div class="math-block">${F("D₂", "D₁")} = ${F("f₂", "|f₁|")} = ${F("20.0", "5.0")} = 4 &nbsp;⇒&nbsp; D₂ = <b>8.0 mm</b>, &nbsp;&nbsp;&nbsp; ${F("I₂", "I₁")} = (${F("D₁", "D₂")})² = (${F("1", "4")})² = <b>${F("1", "16")}</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Đường kính tiết diện chùm laser mở rộng gấp <code>4</code> lần lên <code>8.0 mm</code>, làm diện tích tiết diện ngang <code>S = ${F("πD²", "4")}</code> tăng gấp <code>4² = 16</code> lần nên mật độ công suất (cường độ sáng <code>I₂</code>) giảm đi <code>16</code> lần còn <code>${F("I₁", "16")}</code>.</li><li><b>Phương án B [SAI]:</b> Tính đúng đường kính <code>D₂ = 8.0 mm</code> nhưng mắc bẫy hình học không gian: tưởng cường độ sáng tỉ lệ nghịch bậc nhất với đường kính <code>D</code> (trên mặt cắt 1 chiều) thay vì tỉ lệ nghịch với <b>diện tích tiết diện tròn</b> <code>∝ D²</code>!</li><li><b>Phương án C [SAI]:</b> Lập sai tỉ số đồng dạng khi lấy khoảng cách giữa hai thấu kính <code>a = 15.0 cm</code> chia cho <code>|f₁| = 5.0 cm</code> ra hệ số <code>3</code> (vì đỉnh nón chùm tia ảo nằm tại <code>F'₁</code> cách <code>O₂</code> tới <code>20.0 cm</code> chứ không nằm tại <code>O₁</code>!).</li><li><b>Phương án D [SAI]:</b> Ngược chiều truyền ánh sáng (tương ứng trường hợp chiếu chùm laser đi vào thấu kính hội tụ <code>O₂</code> trước để thu hẹp chùm tia đi <code>4</code> lần).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'exp',
          topicId: 406,
          subExam: 1,
          sourceTag: 'Princeton PUPC & G.I. Taylor Π',
          promptHtml: 'Theo mô hình sóng xung kích cầu nổi tiếng của G.I. Taylor (ứng dụng Định lý Buckingham <code>Π</code>), bán kính mặt cầu lửa <code>R</code> tại thời điểm <code>t</code> ngay sau một vụ nổ điểm giải phóng tức thời năng lượng rất lớn <code>E</code> trong khí quyển có khối lượng riêng ban đầu <code>ρ₀</code> (giai đoạn áp suất sóng xung kích rất lớn so với áp suất khí quyển nền nên bỏ qua ảnh hưởng của <code>p₀</code>) có dạng quy luật lũy thừa <code>R = κ · E<sup>α</sup> · ρ₀<sup>β</sup> · t<sup>δ</sup></code> (với <code>κ ≈ 1</code> là hằng số không thứ nguyên). Khi vẽ đồ thị thực nghiệm log–log của <code>ln R</code> theo <code>ln t</code> từ loạt ảnh chụp cao tốc, hệ số góc <code>δ</code> của đường thẳng thu được bằng:',
          options: [
            { key: 'A', html: '<code>δ = 2/5</code> (<code>0.40</code>)' },
            { key: 'B', html: '<code>δ = 1/3</code> (<code>0.33</code>)' },
            { key: 'C', html: '<code>δ = 1/5</code> (<code>0.20</code>)' },
            { key: 'D', html: '<code>δ = 2/3</code> (<code>0.67</code>)' }
          ],
          correctOption: 'A',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Biểu diễn thứ nguyên của cả bốn đại lượng vật lí qua hệ 3 thứ nguyên cơ bản độc lập <code>[M, L, T]</code> (khối lượng, độ dài, thời gian): <code>[R] = L</code>, năng lượng <code>[E] = M · L² · T<sup>−2</sup></code>, khối lượng riêng <code>[ρ₀] = M · L<sup>−3</sup></code> và thời gian <code>[t] = T</code>. Áp dụng nguyên lý đồng nhất thứ nguyên hai vế cho phương trình <code>R = κ · E<sup>α</sup> · ρ₀<sup>β</sup> · t<sup>δ</sup></code>:</p><div class="math-block">M⁰ · L¹ · T⁰ = M<sup>α + β</sup> · L<sup>2α − 3β</sup> · T<sup>−2α + δ</sup> &nbsp;⇒&nbsp; α = ${F("1", "5")}, &nbsp; β = −${F("1", "5")}, &nbsp; δ = 2α = <b>${F("2", "5")} = 0.40</b></div><p>Chi tiết giải hệ ba phương trình bậc nhất: từ số mũ của <code>M</code> có <code>α + β = 0 ⇒ β = −α</code>; thay vào số mũ của <code>L</code> được <code>2α − 3(−α) = 5α = 1 ⇒ α = ${F("1", "5")}</code>; thay vào số mũ của <code>T</code> có <code>−2α + δ = 0 ⇒ δ = ${F("2", "5")}</code>. Lấy lôgarit tự nhiên <code>ln R = ${F("2", "5")}ln t + ${F("1", "5")}ln(${F("κ⁵E", "ρ₀")})</code> cho đường thẳng có hệ số góc <code>δ = ${F("2", "5")}</code>.</p><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Số mũ thời gian <code>δ = ${F("2", "5")} = 0.40</code> (chính bằng đường thẳng hệ số góc <code>0.40</code> trên giản đồ log–log năm 1950, G.I. Taylor đã xác định chính xác năng lượng vụ thử hạt nhân Trinity từ chuỗi ảnh chụp công khai!).</li><li><b>Phương án B [SAI]:</b> Giá trị <code>${F("1", "3")}</code> phát sinh khi viết sai thứ nguyên của năng lượng hoặc nhầm với bán kính tĩnh tỉ lệ căn bậc ba của thể tích.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>${F("1", "5")} = 0.20</code> thực chất là số mũ <code>α</code> của <b>năng lượng <code>E</code></b> (<code>R ∝ E<sup>1/5</sup></code>), học sinh quên nhân hệ số <code>2</code> từ <code>T<sup>−2</sup></code> trong thứ nguyên năng lượng khi suy ra <code>δ = 2α</code>!</li><li><b>Phương án D [SAI]:</b> Giá trị <code>${F("2", "3")}</code> mắc lỗi cộng sai dấu trong phương trình độ dài (viết nhầm <code>2α + β = 1</code> hoặc <code>3α = 1 ⇒ α = ${F("1", "3")}, δ = ${F("2", "3")}</code> thay vì <code>2α − 3(−α) = 5α = 1</code>).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'wave',
          topicId: 408,
          subExam: 4,
          sourceTag: 'EuPhO & PUPC 4-Momentum',
          promptHtml: 'Một loại hạt sơ cấp trung hòa không bền <code>X</code> có năng lượng nghỉ <code>M · c² = 500 MeV</code> và thời gian sống trung bình riêng (đo trong hệ quy chiếu gắn với hạt) là <code>τ₀ = 1.50 × 10⁻⁸ s</code>. Xét hai thí nghiệm độc lập trong hệ quy chiếu phòng thí nghiệm (lấy <code>c = 3.00 × 10⁸ m/s</code>):<br/>• <b>(TN1):</b> Một hạt <code>X</code> đang đứng yên tự phân rã thành hai hạt gồm một phôtôn tia gamma (<code>m<sub>γ</sub> = 0</code>) và một hạt con <code>Y</code> có năng lượng nghỉ <code>m<sub>Y</sub> · c² = 300 MeV</code>.<br/>• <b>(TN2):</b> Một chùm hạt <code>X</code> bay thẳng đều qua phòng thí nghiệm với tốc độ <code>v = 0.600c</code>.<br/>Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Trong <b>(TN2)</b>, hệ số Lorentz của chùm hạt <code>X</code> là <code>γ = 1.25</code> và động năng tương đối tính của mỗi hạt <code>X</code> bằng <code>125 MeV</code>.', isTrue: true },
            { html: 'Trong <b>(TN2)</b>, quãng đường trung bình mà các hạt <code>X</code> bay được trong phòng thí nghiệm trước khi phân rã bằng <code>v · τ₀ = 2.70 m</code>.', isTrue: false },
            { html: 'Trong <b>(TN1)</b>, phôtôn tia gamma sinh ra mang trọn vẹn toàn bộ năng lượng hụt khối nghỉ <code>E<sub>γ</sub> = (M − m<sub>Y</sub>)c² = 200 MeV</code>.', isTrue: false },
            { html: 'Trong <b>(TN1)</b>, hạt con <code>Y</code> giật lùi với năng lượng toàn phần <code>E<sub>Y</sub> = 340 MeV</code> (động năng <code>K<sub>Y</sub> = 40 MeV</code>) và độ lớn động lượng <code>p<sub>Y</sub> = 160 MeV/c</code>.', isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Trong thuyết tương đối hẹp Einstein, hạt chuyển động với <code>β = ${F("v", "c")} = 0.600</code> có hệ số Lorentz <code>γ = ${F("1", "√(1 − β²)")} = ${F("1", "0.800")} = 1.25</code>, động năng <code>K = (γ − 1)Mc²</code> và thời gian sống giãn nở <code>τ = γ · τ₀</code>. Đối với phân rã hai hạt từ trạng thái nghỉ <code>X → γ + Y</code>, bảo toàn động lượng <code>p<sub>Y</sub>c = p<sub>γ</sub>c = E<sub>γ</sub></code> kết hợp bảo toàn năng lượng toàn phần <code>E<sub>Y</sub> = Mc² − E<sub>γ</sub></code> và bất biến bình phương tứ xung lượng <code>E<sub>Y</sub>² − (p<sub>Y</sub>c)² = (m<sub>Y</sub>c²)²</code> cho phương trình bậc nhất xác định <code>E<sub>γ</sub></code>:</p><div class="math-block">(Mc² − E<sub>γ</sub>)² − E<sub>γ</sub>² = (m<sub>Y</sub>c²)² &nbsp;⇒&nbsp; E<sub>γ</sub> = ${F("(Mc²)² − (m<sub>Y</sub>c²)²", "2 · Mc²")} = ${F("500² − 300²", "2 × 500")} = 160 MeV</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Với <code>v = 0.600c</code>, ta có <code>√(1 − 0.600²) = √0.640 = 0.800 ⇒ γ = ${F("1", "0.800")} = 1.25</code>. Động năng tương đối tính của mỗi hạt <code>X</code> là <code>K<sub>X</sub> = (1.25 − 1) × 500 MeV = 125 MeV</code> (lớn hơn công thức cổ điển <code>${F("1", "2")}Mv² = 0.5 × 500 × 0.36 = 90 MeV</code>).</li><li><b>b) [SAI]:</b> Công thức <code>v · τ₀ = (0.600 × 3.00 × 10<sup>8</sup>) × (1.50 × 10<sup>−8</sup>) = 2.70 m</code> đã bỏ quên hiệu ứng <b>giãn thời gian tương đối tính</b>! Trong hệ quy chiếu phòng thí nghiệm, thời gian sống trung bình của hạt kéo dài thành <code>τ = γ · τ₀ = 1.25 × 1.50 × 10<sup>−8</sup> = 1.875 × 10<sup>−8</sup> s</code>, nên quãng đường bay trung bình thật sự phải đạt <code>L = γ · v · τ₀ = 1.25 × 2.70 = <b>3.375 m</b></code>.</li><li><b>c) [SAI]:</b> Nếu phôtôn lấy hết <code>200 MeV</code> thì hạt con <code>Y</code> phải đứng yên (<code>K<sub>Y</sub> = 0 ⇒ p<sub>Y</sub> = 0</code>), vi phạm nghiêm trọng định luật bảo toàn động lượng vì phôtôn mang động lượng khác không <code>p<sub>γ</sub> = ${F("E<sub>γ</sub>", "c")}</code>! Thực tế phôtôn chỉ nhận <code>E<sub>γ</sub> = <b>160 MeV</b></code>.</li><li><b>d) [ĐÚNG]:</b> Với <code>E<sub>γ</sub> = 160 MeV</code>, bảo toàn động lượng cho <code>p<sub>Y</sub> = p<sub>γ</sub> = 160 MeV/c</code>, và bảo toàn năng lượng cho năng lượng toàn phần của hạt con <code>E<sub>Y</sub> = 500 − 160 = 340 MeV</code> (ứng với động năng giật lùi <code>K<sub>Y</sub> = 340 − 300 = 40 MeV</code>; kiểm tra bất biến Minkowski: <code>340² − 160² = 115600 − 25600 = 90000 = 300²</code> khớp tuyệt đối!).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'mech',
          topicId: 401,
          subExam: 2,
          sourceTag: 'Princeton PUPC Rigid Body',
          promptHtml: 'Trên mặt sàn phẳng nằm ngang đồng chất có hệ số ma sát trượt <code>μ = 0.30</code> (lấy <code>g = 10 m/s²</code>), người ta truyền cho một khối trụ đặc đồng chất khối lượng <code>M = 2.0 kg</code>, bán kính <code>R</code> (mô-men quán tính đối với trục đối xứng qua khối tâm <code>I<sub>G</sub> = (1/2)MR²</code>) vận tốc tịnh tiến ban đầu <code>v₀ = 9.0 m/s</code> dọc theo mặt sàn mà <b>không quay</b> (<code>ω₀ = 0</code>, trục hình trụ luôn vuông góc với hướng chuyển động). Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Mô-men động lượng của khối trụ đối với một điểm cố định bất kỳ nằm trên mặt sàn ngang (trong mặt phẳng chuyển động của khối tâm) được bảo toàn trong suốt quá trình chuyển động.', isTrue: true },
            { html: 'Khoảng thời gian khối trụ vừa lăn vừa trượt cho tới khi bắt đầu lăn không trượt là <code>t₁ = 1.0 s</code>, và tốc độ khối tâm ổn định từ đó về sau là <code>v = 6.0 m/s</code>.', isTrue: true },
            { html: `Nếu giữ nguyên <code>v₀ = 9.0 m/s</code> nhưng làm sàn nhám hơn để tăng hệ số ma sát trượt gấp đôi (<code>μ' = 0.60</code>), tốc độ khối tâm cuối cùng khi đạt lăn không trượt sẽ giảm đi một nửa còn <code>3.0 m/s</code>.`, isTrue: false },
            { html: 'Tổng nhiệt lượng tỏa ra do ma sát trượt kể từ lúc ném đến khi khối trụ đạt trạng thái lăn không trượt bằng <code>45.0 J</code>.', isTrue: false }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Chọn điểm <code>P</code> cố định bất kỳ nằm ngay trên mặt sàn ngang. Hai lực thẳng đứng <code>M · <span class="m-vec">g</span></code> và <code><span class="m-vec">N</span></code> cân bằng nhau từng đôi một (<code>N = Mg</code>, cùng đi qua đường thẳng đứng qua khối tâm) nên tổng mô-men của chúng đối với <code>P</code> bằng <code>0</code>; còn lực ma sát trượt <code>f<sub>ms</sub> = μMg</code> có giá nằm ngay trên mặt sàn đi qua <code>P</code> (cánh tay đòn bằng <code>0</code>) nên mô-men của lực ma sát đối với <code>P</code> cũng triệt tiêu! Bảo toàn mô-men động lượng đối với <code>P</code> từ lúc đầu (<code>ω₀ = 0</code>) tới khi lăn không trượt (<code>v = Rω</code>):</p><div class="math-block">L<sub>P,đầu</sub> = L<sub>P,cuối</sub> &nbsp;⇔&nbsp; M · v₀ · R = M · v · R + (${F("1", "2")}MR²)(${F("v", "R")}) = ${F("3", "2")}M · v · R &nbsp;⇒&nbsp; v = ${F("2", "3")}v₀ = 6.0 m/s</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Vì tổng mô-men ngoại lực tác dụng lên khối trụ đối với mọi điểm cố định <code>P</code> nằm trên mặt phẳng sàn đều bằng <code>0</code> (<code><span class="m-vec">M</span><sub>P</sub> = <span class="m-vec">0</span></code>), nên mô-men động lượng <code><span class="m-vec">L</span><sub>P</sub></code> bảo toàn nghiêm ngặt cả trong giai đoạn trượt lẫn khi đã lăn không trượt.</li><li><b>b) [ĐÚNG]:</b> Trong giai đoạn còn trượt: gia tốc khối tâm <code>a<sub>G</sub> = −μg = −3.0 m/s² ⇒ v<sub>G</sub>(t) = 9.0 − 3.0t</code>; phương trình quay quanh khối tâm <code>μMg · R = (${F("1", "2")}MR²)α ⇒ Rα = 2μg = 6.0 m/s² ⇒ Rω(t) = 6.0t</code>. Trạng thái lăn không trượt bắt đầu khi <code>v<sub>G</sub>(t₁) = Rω(t₁) ⇔ 9.0 − 3.0t₁ = 6.0t₁ ⇒ t₁ = 1.0 s</code>, lúc đó ma sát trượt biến mất và khối tâm giữ tốc độ ổn định <code>v = 6.0 m/s</code>.</li><li><b>c) [SAI]:</b> Công thức bảo toàn mô-men động lượng <code>v = ${F("2", "3")}v₀ = 6.0 m/s</code> <b>hoàn toàn độc lập với hệ số ma sát <code>μ</code></b>! Khi tăng <code>μ' = 0.60</code> gấp đôi thì gia tốc hãm tăng gấp đôi nhưng thời gian trượt rút ngắn đi một nửa (<code>t'₁ = 0.50 s</code>), nên tốc độ cuối cùng khi bắt đầu lăn không trượt vẫn giữ nguyên là <code>6.0 m/s</code>!</li><li><b>d) [SAI]:</b> Động năng đầu là <code>K₀ = ${F("1", "2")}Mv₀² = ${F("1", "2")} × 2.0 × 9.0² = 81.0 J</code>. Cơ năng toàn phần lúc lăn không trượt gồm cả tịnh tiến và quay: <code>K<sub>cuối</sub> = ${F("1", "2")}Mv² + ${F("1", "2")}(${F("1", "2")}MR²)(${F("v", "R")})² = ${F("3", "4")}Mv² = 0.75 × 2.0 × 6.0² = 54.0 J</code>. Vậy nhiệt lượng tỏa ra do ma sát trượt chỉ bằng <code>Q = K₀ − K<sub>cuối</sub> = 81.0 − 54.0 = <b>27.0 J</b></code> (con số <code>45.0 J = f<sub>ms</sub> · s<sub>G</sub></code> là bẫy sai lầm lấy ma sát nhân quãng đường khối tâm <code>7.5 m</code> mà quên trừ phần công chuyển thành động năng quay <code>18.0 J</code>; quãng đường trượt tương đối thực sự tại đáy trụ chỉ là <code>4.5 m</code>!).</li></ul>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
        {
          type: 'short',
          points: 1.0,
          domain: 'thermo',
          topicId: 402,
          subExam: 3,
          sourceTag: 'EuPhO Rüchardt Adiabatic Tube',
          unit: 'rad/s',
          acceptedAnswers: ['10', '10.0'],
          tolerance: { value: 10, relTol: 0.005, absTol: 0.05 },
          placeholder: 'Nhập tần số góc dao động ω (rad/s)...',
          promptHtml: 'Trong thí nghiệm Rüchardt xác định chỉ số đoạn nhiệt <code>γ</code>, một bình cứng cách nhiệt thể tích lớn <code>V₀ = 14.0 L</code> chứa khí lý tưởng lưỡng nguyên tử (<code>γ = 1.40</code>) thông với khí quyển bên ngoài (áp suất không đổi <code>p₀ = 100 kPa</code>) qua một ống thủy tinh hình trụ nằm ngang rất nhẵn có tiết diện thẳng <code>S = 5.00 cm²</code>. Một pít-tông nhỏ khít ống có khối lượng <code>m = 25.0 g</code> đang nằm cân bằng tĩnh ngăn cách khí trong bình với khí quyển ngoài. Kích thích nhẹ cho pít-tông dao động nhỏ đoạn nhiệt dọc theo ống quanh vị trí cân bằng. Tính tần số góc dao động điều hòa <code>ω</code> của pít-tông (theo đơn vị <code>rad/s</code>).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Đổi đồng bộ tất cả thông số về hệ SI chuẩn: thể tích bình khí ở vị trí cân bằng <code>V₀ = 14.0 L = 1.40 × 10<sup>−2</sup> m³</code>; áp suất cân bằng hai phía pít-tông trong ống nằm ngang <code>p₀ = 100 kPa = 1.00 × 10<sup>5</sup> Pa</code>; tiết diện ống <code>S = 5.00 cm² = 5.00 × 10<sup>−4</sup> m²</code>; khối lượng pít-tông <code>m = 25.0 g = 2.50 × 10<sup>−2</sup> kg</code>; chỉ số đoạn nhiệt <code>γ = 1.40</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Khi pít-tông lệch khỏi vị trí cân bằng một li độ nhỏ <code>x</code> (<code>|S · x| ≪ V₀</code>), thể tích khí trong bình biến thiên <code>dV = S · x</code> theo quá trình đoạn nhiệt thuận nghịch Poisson <code>p · V<sup>γ</sup> = const</code>. Vi phân lôgarit cho <code>${F("dp", "p₀")} + γ · ${F("dV", "V₀")} = 0 ⇒ dp = −${F("γ · p₀ · S", "V₀")} · x</code>, tạo ra hợp lực hồi phục tuyến tính lên pít-tông:</p><div class="math-block">F<sub>x</sub> = (p − p₀) · S = S · dp = −(${F("γ · p₀ · S²", "V₀")}) · x &nbsp;⇒&nbsp; ω = √(${F("k<sub>ad</sub>", "m")}) = S · √(${F("γ · p₀", "m · V₀")})</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay các số liệu chuẩn SI vào biểu thức độ cứng khí đoạn nhiệt <code>k<sub>ad</sub></code> và tần số góc <code>ω</code>:</p><div class="math-block">k<sub>ad</sub> = ${F("1.40 × 1.00 × 10<sup>5</sup> × (5.00 × 10<sup>−4</sup>)²", "1.40 × 10<sup>−2</sup>")} = 1.00 × 10<sup>7</sup> × 2.50 × 10<sup>−7</sup> = 2.50 N/m &nbsp;⇒&nbsp; ω = √(${F("2.50", "0.0250")}) = √100 = <b>10 rad/s</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên dưới dấu căn: <code>${F("Pa · m⁴", "kg · m³")} = ${F("(N/m²) · m", "kg")} = ${F("N", "kg · m")} = ${F("kg·m/s²", "kg·m")} = s<sup>−2</sup></code>, khai căn cho đúng <code>rad/s</code>! <i>Hai bẫy kinh điển cần tránh:</i> (1) dùng sai phương trình đẳng nhiệt Boyle (<code>pV = const</code>, thiếu thừa số <code>γ = 1.40</code> nên tính ra sai <code>8.45 rad/s</code>); (2) sai sót lũy thừa mười khi đổi diện tích <code>1 cm² = 10<sup>−4</sup> m²</code> (bình phương <code>S²</code> phải mang thừa số <code>10<sup>−8</sup> m⁴</code>!) và thể tích <code>1 L = 10<sup>−3</sup> m³</code>.</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
        {
          type: 'short',
          points: 1.0,
          domain: 'elec',
          topicId: 403,
          subExam: 4,
          sourceTag: 'Kalda & EuPhO Two Rails Impulse',
          unit: 'C',
          acceptedAnswers: ['1.5', '1.50', '3/2'],
          tolerance: { value: 1.5, relTol: 0.005, absTol: 0.01 },
          placeholder: 'Nhập tổng điện lượng Δq chạy qua mạch (C)...',
          promptHtml: 'Hai thanh ray dẫn điện thẳng rất dài đặt song song cố định trên mặt phẳng nằm ngang hoàn toàn nhẵn, cách nhau một khoảng <code>L = 0.50 m</code> trong từ trường đều thẳng đứng có cảm ứng từ <code>B = 1.60 T</code> (bỏ qua điện trở của hai ray và độ tự cảm của mạch). Hai thanh kim loại đặt vuông góc trên hai ray: thanh <code>1</code> có khối lượng <code>m₁ = 0.20 kg</code>, điện trở <code>R₁ = 1.50 Ω</code>; thanh <code>2</code> có khối lượng <code>m₂ = 0.60 kg</code>, điện trở <code>R₂ = 2.50 Ω</code>. Ban đầu thanh <code>2</code> đứng yên, người ta truyền tức thời cho thanh <code>1</code> vận tốc đầu <code>v₀ = 8.0 m/s</code> dọc theo ray theo hướng ra xa thanh <code>2</code>. Tính tổng điện lượng <code>Δq</code> đã dịch chuyển qua tiết diện mạch kín kể từ lúc truyền vận tốc cho đến khi hai thanh đạt trạng thái chuyển động ổn định (theo đơn vị <code>C</code>).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Tất cả thông số đã ở đơn vị chuẩn SI: khoảng cách hai ray <code>L = 0.50 m</code>, cảm ứng từ <code>B = 1.60 T</code> (tích <code>B · L = 0.80 T·m</code>), khối lượng hai thanh <code>m₁ = 0.20 kg</code> (vận tốc đầu <code>v₀ = 8.0 m/s</code>) và <code>m₂ = 0.60 kg</code> (ban đầu đứng yên), điện trở tổng vòng dây <code>R = R₁ + R₂ = 4.00 Ω</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Dòng điện cảm ứng <code>i(t)</code> chạy cùng cường độ nhưng ngược chiều nhau trên hai thanh song song nên hai lực từ Ampère <code>F₁ = −B · i · L</code> và <code>F₂ = +B · i · L</code> triệt tiêu từng đôi một! Do đó tổng động lượng dọc theo ray của hệ hai thanh được bảo toàn; quá trình cảm ứng chỉ kết thúc (<code>i → 0</code>) khi tốc độ biến thiên từ thông bằng <code>0</code>, tức hai thanh đạt <b>cùng vận tốc giới hạn chung <code>V</code></b>. Mặt khác, áp dụng định lý xung lượng – điện lượng cho riêng thanh <code>2</code> (<code>m₂ · dv₂ = B · L · i · dt = B · L · dq</code>):</p><div class="math-block">(m₁ + m₂) · V = m₁ · v₀ &nbsp;⇒&nbsp; V = ${F("m₁ · v₀", "m₁ + m₂")}, &nbsp;&nbsp;&nbsp;&nbsp; m₂ · V − 0 = B · L · Δq &nbsp;⇒&nbsp; Δq = ${F("m₁ · m₂ · v₀", "(m₁ + m₂) · B · L")}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Vận tốc chung ổn định là <code>V = ${F("0.20 × 8.0", "0.20 + 0.60")} = 2.0 m/s</code>. Thay vào biểu thức xung lượng từ trên thanh <code>2</code> tìm tổng điện lượng <code>Δq</code>:</p><div class="math-block">Δq = ${F("m₂ · V", "B · L")} = ${F("0.60 × 2.0", "1.60 × 0.50")} = ${F("1.20", "0.80")} = <b>1.5 C</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>${F("kg · (m/s)", "T · m")} = ${F("N · s", "(N/(A·m)) · m")} = A · s = C</code> (chuẩn xác). Kiểm tra trên thanh <code>1</code>: độ giảm động lượng của thanh <code>1</code> là <code>m₁(v₀ − V) = 0.20 × (8.0 − 2.0) = 1.20 N·s = B · L · Δq</code> (khớp 100%). Điểm tuyệt đẹp kiểu Jaan Kalda: các điện trở <code>R₁ = 1.50 Ω, R₂ = 2.50 Ω</code> là dữ kiện gây nhiễu không hề xuất hiện trong <code>Δq</code> (chúng chỉ quyết định độ tăng khoảng cách cuối cùng <code>Δx = ${F("R · Δq", "B · L")} = 7.5 m</code>)! <i>Bẫy cần tránh:</i> tưởng thanh <code>1</code> dừng hẳn lại (<code>V = 0</code>) như bài toán một thanh trượt trước thanh kia bị ghim cố định!</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
        {
          type: 'short',
          points: 1.0,
          domain: 'wave',
          topicId: 405,
          subExam: 3,
          sourceTag: 'IPhO & PUPC Nuclear Threshold',
          unit: 'MeV',
          acceptedAnswers: ['1.53'],
          tolerance: { value: 1.53, relTol: 0.005, absTol: 0.01 },
          placeholder: 'Nhập động năng tối thiểu K_min (MeV)...',
          promptHtml: `Xét phản ứng hạt nhân thu năng lượng lịch sử của E. Rutherford khi bắn hạt đạn <code>α</code> (${NUC(4, 2, "He")}, khối lượng <code>m<sub>α</sub> = 4.00 u</code>) vào hạt nhân bia Nitơ ${NUC(14, 7, "N")} (khối lượng <code>m<sub>N</sub> = 14.00 u</code>) đang đứng yên trong phòng thí nghiệm: ${NUC(4, 2, "He")} <code>+</code> ${NUC(14, 7, "N")} <code>→</code> ${NUC(17, 8, "O")} <code>+</code> ${NUC(1, 1, "H")}. Biết phản ứng này thu năng lượng <code>|Q| = 1.19 MeV</code> (<code>Q = −1.19 MeV</code>; dùng cơ học phi tương đối tính vì động năng rất nhỏ so với năng lượng nghỉ các hạt nhân). Tính động năng tối thiểu (năng lượng ngưỡng) <code>K<sub>min</sub></code> của hạt <code>α</code> trong hệ quy chiếu phòng thí nghiệm để phản ứng hạt nhân trên có thể xảy ra (theo đơn vị <code>MeV</code>).`,
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Khối lượng hạt đạn tới <code>m<sub>α</sub> = 4.00 u</code>, khối lượng hạt nhân bia đứng yên <code>m<sub>N</sub> = 14.00 u</code> (tổng khối lượng hệ trước va chạm <code>M = m<sub>α</sub> + m<sub>N</sub> = 18.00 u</code>), năng lượng thu vào của phản ứng <code>|Q| = (m<sub>O</sub> + m<sub>p</sub> − m<sub>α</sub> − m<sub>N</sub>)c² = 1.19 MeV</code>. Vì công thức ngưỡng chỉ phụ thuộc tỉ số không thứ nguyên của các khối lượng hạt nhân nên giữ đơn vị <code>u</code> và <code>MeV</code> cho kết quả chính xác tuyệt đối.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Do định luật bảo toàn động lượng <code>m<sub>α</sub><span class="m-vec">v</span><sub>α</sub> = <span class="m-vec">p</span><sub>O</sub> + <span class="m-vec">p</span><sub>p</sub></code>, tổng động năng của các hạt sau phản ứng không bao giờ có thể bằng <code>0</code>! Theo định lý König tách động năng hệ hai hạt sau phản ứng thành động năng tịnh tiến bất biến của khối tâm <code>K<sub>G</sub> = ${F("p<sub>hệ</sub>²", "2M")} ≈ ${F("m<sub>α</sub>", "m<sub>α</sub> + m<sub>N</sub>")} · K<sub>α</sub></code> cộng với động năng tương đối trong hệ khối tâm <code>K<sub>cm</sub>' ≥ 0</code>, ngưỡng tối thiểu <code>K<sub>min</sub></code> ứng với khi hai hạt sản phẩm sinh ra đứng yên đối với nhau (cùng bay với vận tốc khối tâm, <code>K<sub>cm</sub>' = 0</code>):</p><div class="math-block">K<sub>α</sub> − |Q| = K<sub>G</sub> + K<sub>cm</sub>' ≥ ${F("m<sub>α</sub>", "m<sub>α</sub> + m<sub>N</sub>")} · K<sub>α</sub> &nbsp;⇔&nbsp; ${F("m<sub>N</sub>", "m<sub>α</sub> + m<sub>N</sub>")} · K<sub>min</sub> = |Q| &nbsp;⇒&nbsp; K<sub>min</sub> = (1 + ${F("m<sub>α</sub>", "m<sub>N</sub>")}) · |Q|</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay <code>m<sub>α</sub> = 4.00 u</code>, <code>m<sub>N</sub> = 14.00 u</code> và <code>|Q| = 1.19 MeV</code> vào công thức năng lượng ngưỡng:</p><div class="math-block">K<sub>min</sub> = ${F("4.00 + 14.00", "14.00")} × 1.19 = ${F("18", "14")} × 1.19 = ${F("9", "7")} × 1.19 = 9 × 0.17 = <b>1.53 MeV</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thừa số <code>${F("m<sub>α</sub> + m<sub>N</sub>", "m<sub>N</sub>")} = ${F("9", "7")}</code> không thứ nguyên và lớn hơn <code>1</code> nên <code>K<sub>min</sub></code> giữ đúng đơn vị <code>MeV</code>. Kiểm tra bảo toàn năng lượng tại ngưỡng: từ <code>K<sub>min</sub> = 1.53 MeV</code>, phần động năng khối tâm bắt buộc phải duy trì để bảo toàn động lượng là <code>K<sub>G</sub> = ${F("4", "18")} × 1.53 = 0.34 MeV</code>, phần còn lại <code>1.53 − 0.34 = 1.19 MeV = |Q|</code> vừa đủ cung cấp độ hụt năng lượng nghỉ tạo thành ${NUC(17, 8, "O")} và proton! <i>Bẫy sai lầm phổ biến nhất:</i> ngộ nhận hạt <code>α</code> chỉ cần có động năng bằng đúng năng lượng thu <code>K<sub>min</sub> = |Q| = 1.19 MeV</code> (vi phạm định luật bảo toàn động lượng!).</p>`
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 12 (CẤP 4 · LỚP 11–12): ASIAN PHO (APHO) & ĐỈNH CAO IPHO QUỐC TẾ
       ====================================================================== */
    {
      id: 'phys_exam_12',
      level: 4,
      sourceBadge: 'APhO & IPhO Quốc Tế',
      title: 'Đề Thi Số 12 (Cấp 4): Asian Physics Olympiad (APhO) & Đỉnh Cao IPhO Quốc Tế',
      subtitle: 'Định luật III Kepler vệ tinh, kính thiên văn vô tiêu, tốc độ âm đoạn nhiệt Laplace, lò xo từ trường cuộn cảm siêu dẫn, cộng hưởng không giật lùi Mössbauer, thanh quay cảm ứng từ, tán xạ ngược Compton và hồi quy tắt dần bán lôgarit.',
      description: 'Thử thách đỉnh cao kết hợp đa mô hình chuẩn đề thi Quốc tế APhO – IPhO: Thanh quay Faraday, Tán xạ Compton 90°, Hồi quy tắt dần, Lò xo từ trường cuộn cảm và Hiệu ứng giật lùi hạt nhân Mössbauer.',
      durationMinutes: 90,
      questions: [
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 1 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mech',
          topicId: 401,
          subExam: 3,
          sourceTag: 'IPhO Astrophysics',
          promptHtml: 'Hai vệ tinh nhân tạo chuyển động trên hai quỹ đạo tròn quanh cùng một hành tinh với bán kính quỹ đạo lần lượt là <code>r₁</code> và <code>r₂ = 4r₁</code>. Theo Định luật III Kepler, tỉ số giữa chu kỳ quay <code>T₂ / T₁</code> của hai vệ tinh bằng:',
          options: [
            { key: 'A', html: '<code>2</code>' },
            { key: 'B', html: '<code>4</code>' },
            { key: 'C', html: '<code>8</code>' },
            { key: 'D', html: '<code>16</code>' }
          ],
          correctOption: 'C',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Đối với vệ tinh khối lượng <code>m</code> chuyển động tròn đều bán kính <code>r</code> quanh hành tinh trung tâm khối lượng <code>M</code>, lực hấp dẫn Newton đóng vai trò là lực hướng tâm: <code>${F('G · M · m', 'r²')} = m · ω² · r = m · (${F('2π', 'T')})² · r ⇒ T² = (${F('4π²', 'G · M')}) · r³</code>. Đây chính là Định luật III Kepler (bình phương chu kỳ quỹ đạo tỉ lệ thuận với lập phương bán kính quỹ đạo). Áp dụng cho hai vệ tinh có <code>${F('r₂', 'r₁')} = 4</code>:</p><div class="math-block">(${F('T₂', 'T₁')})² = (${F('r₂', 'r₁')})³ = 4³ = 64 &nbsp;⇒&nbsp; ${F('T₂', 'T₁')} = √64 = <b>8</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>2 = √4</code> thực chất là tỉ số nghịch đảo của <i>tốc độ dài quỹ đạo</i> (vì <code>v = √(${F('GM', 'r')}) ∝ r<sup>−1/2</sup></code> nên <code>${F('v₁', 'v₂')} = √4 = 2</code>), học sinh quên rằng quãng đường vòng tròn <code>2πr₂</code> còn dài gấp <code>4</code> lần <code>2πr₁</code>!</li><li><b>Phương án B [SAI]:</b> Giá trị <code>4</code> mắc lỗi ngộ nhận hai vệ tinh có cùng tốc độ dài nên chu kỳ tỉ lệ bậc nhất với bán kính quỹ đạo (<code>${F('T₂', 'T₁')} = ${F('r₂', 'r₁')} = 4</code>).</li><li><b>Phương án C [ĐÚNG]:</b> Kết hợp bán kính tăng <code>4</code> lần và tốc độ dài giảm <code>√4 = 2</code> lần khiến thời gian hoàn thành một vòng quỹ đạo <code>T = ${F('2πr', 'v')}</code> tăng gấp <code>4 × 2 = 4<sup>3/2</sup> = 8</code> lần.</li><li><b>Phương án D [SAI]:</b> Giá trị <code>16 = 4²</code> mắc lỗi hoán đổi số mũ trong Định luật III Kepler thành <code>${F('T₂', 'T₁')} = (${F('r₂', 'r₁')})²</code> (hoặc nhầm với tỉ số giảm của gia tốc hướng tâm <code>${F('a₁', 'a₂')} = 4² = 16</code>).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 2 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 404,
          subExam: 3,
          sourceTag: 'APhO Optical Instruments',
          promptHtml: 'Một kính thiên văn khúc xạ Kepler gồm vật kính là thấu kính hội tụ có tiêu cự <code>f₁ = 30 cm</code> (hướng về vật ở rất xa) ghép đồng trục với thị kính là thấu kính hội tụ có tiêu cự <code>f₂ = 6.0 cm</code>. Khi điều chỉnh kính ở chế độ vô tiêu (ngắm chừng ở vô cực, khoảng cách hai kính là <code>a = 36 cm</code>), số bội giác góc <code>G<sub>∞</sub></code> của kính bằng:',
          options: [
            { key: 'A', html: '<code>3.0</code>' },
            { key: 'B', html: '<code>5.0</code>' },
            { key: 'C', html: '<code>6.0</code>' },
            { key: 'D', html: '<code>0.20</code>' }
          ],
          correctOption: 'B',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Khi ngắm chừng ở vô cực (hệ quang học vô tiêu, <code>a = f₁ + f₂ = 30 + 6.0 = 36 cm</code>), tiêu điểm ảnh chính <code>F'₁</code> của vật kính trùng khít với tiêu điểm vật chính <code>F₂</code> của thị kính. Chùm sáng song song từ thiên thể ở xa hợp với trục chính góc trông nhỏ <code>α₀</code> đi qua vật kính sẽ hội tụ tạo ảnh thật trung gian cao <code>h = f₁ · tan α₀</code> đặt ngay trên mặt phẳng tiêu của thị kính, rồi ló ra khỏi thị kính thành chùm song song dưới góc trông mới <code>α</code> với <code>tan α = ${F('h', 'f₂')}</code>:</p><div class="math-block">G<sub>∞</sub> = ${F('tan α', 'tan α₀')} = ${F(`${F('h', 'f₂')}`, `${F('h', 'f₁')}`)} = ${F('f₁', 'f₂')} = ${F('30 cm', '6.0 cm')} = <b>5.0</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>3.0</code> phát sinh từ phép trừ sai công thức <code>${F('a − 2f₂', '2f₂')}</code> hoặc nhầm tiêu cự thị kính thành <code>10 cm</code>.</li><li><b>Phương án B [ĐÚNG]:</b> Số bội giác góc của kính thiên văn khi ngắm chừng ở vô cực bằng đúng tỉ số tiêu cự vật kính chia cho tiêu cự thị kính: <code>G<sub>∞</sub> = ${F('30', '6.0')} = 5.0</code>.</li><li><b>Phương án C [SAI]:</b> Giá trị <code>6.0 = ${F('36', '6.0')}</code> là <i>bẫy dữ kiện thừa</i> rất hay gặp khi học sinh lấy tổng chiều dài ống kính <code>a = 36 cm</code> đem chia cho tiêu cự thị kính <code>f₂ = 6.0 cm</code> thay vì lấy <code>f₁ = 30 cm</code>!</li><li><b>Phương án D [SAI]:</b> Giá trị <code>0.20 = ${F('6.0', '30')}</code> mắc lỗi lập tỉ số ngược <code>${F('f₂', 'f₁')}</code> (tương ứng với việc quay ngược đầu ống kính thiên văn làm ảnh bị thu nhỏ góc trông đi <code>5</code> lần!).</li></ul>`
        },
        /* PHẦN I (Trắc nghiệm 4 phương án) — Câu 3 */
        {
          type: 'mcq',
          points: 1.0,
          domain: 'thermo',
          topicId: 402,
          subExam: 3,
          sourceTag: 'EuPhO Acoustic Thermodynamics',
          promptHtml: 'Sóng âm tần số thông thường lan truyền trong khí lý tưởng (nhiệt độ tuyệt đối <code>T</code>, khối lượng mol phân tử <code>M</code>, hằng số khí <code>R</code>, chỉ số đoạn nhiệt <code>γ = C<sub>p</sub>/C<sub>V</sub></code>) là quá trình nén – dãn đoạn nhiệt nhanh. Tốc độ truyền âm Laplace <code>c<sub>s</sub></code> được xác định bởi công thức nào?',
          options: [
            { key: 'A', html: '<code>c<sub>s</sub> = √(γ·R·T / M)</code>' },
            { key: 'B', html: '<code>c<sub>s</sub> = √(R·T / M)</code>' },
            { key: 'C', html: '<code>c<sub>s</sub> = γ·√(R·T / M)</code>' },
            { key: 'D', html: '<code>c<sub>s</sub> = √(3·R·T / M)</code>' }
          ],
          correctOption: 'A',
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Tốc độ truyền sóng dọc đàn hồi trong môi trường chất lưu có khối lượng riêng <code>ρ</code> được quyết định bởi căn bậc hai của đạo hàm áp suất theo khối lượng riêng <code>c<sub>s</sub> = √[(${F('∂p', '∂ρ')})<sub>S</sub>]</code>. Vì dao động nén – dãn âm thanh diễn ra rất nhanh còn độ dẫn nhiệt của chất khí rất nhỏ, các miền nén nóng và dãn lạnh không kịp truyền nhiệt cho nhau nên quá trình tuân theo phương trình đoạn nhiệt thuận nghịch Poisson <code>p · ρ<sup>−γ</sup> = const ⇒ (${F('∂p', '∂ρ')})<sub>S</sub> = ${F('γ · p', 'ρ')}</code>. Kết hợp với phương trình trạng thái <code>${F('p', 'ρ')} = ${F('R · T', 'M')}</code>:</p><div class="math-block">c<sub>s</sub> = √(${F('B<sub>ad</sub>', 'ρ')}) = √(${F('γ · p', 'ρ')}) = <b>√(${F('γ · R · T', 'M')})</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [ĐÚNG]:</b> Công thức tốc độ âm đoạn nhiệt Laplace <code>c<sub>s</sub> = √(${F('γRT', 'M')})</code> (thử với không khí <code>γ = 1.4</code>, <code>M = 0.029 kg/mol</code> ở <code>T = 293 K</code> cho <code>c<sub>s</sub> ≈ 343 m/s</code> khớp hoàn hảo với thực nghiệm!).</li><li><b>Phương án B [SAI]:</b> Công thức <code>√(${F('RT', 'M')})</code> là công thức giả thiết <i>đẳng nhiệt</i> lịch sử của Isaac Newton (thiếu thừa số <code>√γ</code>, làm kết quả tính cho không khí chỉ đạt <code>≈ 290 m/s</code>, thấp hơn thực tế tới <code>16%</code>!).</li><li><b>Phương án C [SAI]:</b> Biểu thức <code>γ · √(${F('RT', 'M')})</code> mắc lỗi đại số đưa thừa số <code>γ</code> ra ngoài dấu căn bậc hai mà không khai căn (do mô-đun đàn hồi khối bằng <code>γp</code> nằm <i>bên trong</i> dấu căn <code>√(${F('B<sub>ad</sub>', 'ρ')})</code>).</li><li><b>Phương án D [SAI]:</b> Biểu thức <code>√(${F('3RT', 'M')})</code> là <b>căn bậc hai của trung bình bình phương tốc độ chuyển động nhiệt</b> <code>v<sub>rms</sub></code> của các phân tử khí (lớn hơn tốc độ truyền âm bởi vì <code>γ ≤ ${F('5', '3')} &lt; 3</code>!).</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 4 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'elec',
          topicId: 403,
          subExam: 2,
          sourceTag: 'APhO Lò Xo Từ Trường Cuộn Cảm Siêu Dẫn',
          promptHtml: 'Hai thanh ray dẫn điện song song nằm ngang hoàn toàn nhẵn cách nhau <code>L = 1.0 m</code> đặt trong từ trường đều thẳng đứng <code>B = 1.0 T</code>; hai đầu trái của ray nối với một cuộn cảm thuần lý tưởng có độ tự cảm <code>L₀ = 0.25 H</code>. Một thanh dẫn khối lượng <code>m = 0.10 kg</code> đặt vuông góc lên hai ray tại gốc tọa độ <code>x = 0</code> (giả sử mọi điện trở của thanh, ray, cuộn cảm và từ thông ban đầu qua vòng dây đều bằng <code>0</code>). Truyền tức thời cho thanh vận tốc đầu <code>v₀ = 3.0 m/s</code> dọc theo ray về phía phải. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Vì mạch kín siêu dẫn có tổng điện trở bằng <code>0</code>, tổng từ thông qua mạch bảo toàn cho dòng điện <code>I = (B·L / L₀)·x = 4.0·x (A)</code> tỉ lệ thuận với li độ <code>x</code>.', isTrue: true },
            { html: 'Lực từ Ampère tác dụng lên thanh là <code>Fₓ = −(B²L² / L₀)·x = −4.0·x (N)</code> làm thanh dao động điều hòa quanh vị trí <code>x = 0</code>.', isTrue: true },
            { html: 'Tần số góc dao động điều hòa của thanh dẫn trên hai ray bằng <code>ω = 20 rad/s</code>.', isTrue: false },
            { html: 'Năng lượng từ trường cực đại tích trữ trong cuộn cảm <code>L₀</code> trong quá trình dao động bằng <code>0.45 J</code>.', isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Khi thanh dẫn dịch chuyển tới li độ <code>x</code> với vận tốc <code>v = ${F('dx', 'dt')}</code>, trên thanh xuất hiện suất điện động cảm ứng động <code>e<sub>c</sub> = B · L · v</code> và trên cuộn cảm xuất hiện suất điện động tự cảm <code>e<sub>tc</sub> = −L₀ · ${F('dI', 'dt')}</code>. Vì tổng điện trở toàn vòng kín bằng <code>0</code> (mạch siêu dẫn lý tưởng), định luật Ohm – Faraday bắt buộc <code>e<sub>c</sub> + e<sub>tc</sub> = I · R = 0</code>, tức tổng từ thông liên kết qua mạch bảo toàn:</p><div class="math-block">B · L · ${F('dx', 'dt')} − L₀ · ${F('dI', 'dt')} = 0 &nbsp;⇒&nbsp; B · L · x − L₀ · I = const = 0 &nbsp;⇒&nbsp; I(x) = ${F('B · L', 'L₀')} · x</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Tại thời điểm đầu <code>t = 0</code> ta có <code>x₀ = 0</code> và từ thông ban đầu bằng <code>0</code> (<code>I₀ = 0</code>). Tích phân phương trình vòng siêu dẫn cho ngay <code>I = ${F('B · L', 'L₀')} · x = ${F('1.0 × 1.0', '0.25')} · x = 4.0 · x (A)</code> — khác hẳn mạch gắn điện trở thuần (nơi <code>I</code> tỉ lệ với vận tốc <code>v</code>), ở mạch thuần cảm dòng điện tỉ lệ thuận trực tiếp với <b>li độ <code>x</code></b>!</li><li><b>b) [ĐÚNG]:</b> Theo định luật Lenz, dòng điện <code>I</code> chạy qua thanh dẫn trong từ trường <code>B</code> sinh ra lực từ Ampère hướng ngược về vị trí từ thông bằng <code>0</code> (<code>x = 0</code>): <code>Fₓ = −B · I · L = −(${F('B² · L²', 'L₀')}) · x = −(${F('1.0² × 1.0²', '0.25')}) · x = −4.0 · x (N)</code>. Lực này có dạng hoàn toàn giống lực đàn hồi Hooke <code>Fₓ = −k<sub>từ</sub> · x</code> với độ cứng từ <code>k<sub>từ</sub> = 4.0 N/m</code>, làm thanh dao động điều hòa quanh <code>x = 0</code>.</li><li><b>c) [SAI]:</b> Phương trình động lực học của thanh là <code>m · x'' = −k<sub>từ</sub> · x</code> với <code>m = 0.10 kg</code> và <code>k<sub>từ</sub> = 4.0 N/m</code>. Suy ra tần số góc dao động điều hòa của thanh dẫn chỉ bằng <code>ω = √(${F('k<sub>từ</sub>', 'm')}) = √(${F('4.0', '0.10')}) = <b>√40 = 2√10 ≈ 6.32 rad/s</b></code> (con số <code>20 rad/s</code> là bẫy chia nhầm <code>${F('4.0', '0.01')} = 400</code> rồi khai căn hoặc quên lấy căn!).</li><li><b>d) [ĐÚNG]:</b> Vì mạch hoàn toàn không có điện trở nên không có sự tỏa nhiệt Joule, tổng năng lượng điện – cơ <code>W = ${F('1', '2')}m · v² + ${F('1', '2')}L₀ · I²</code> được bảo toàn. Tại vị trí biên (<code>v = 0</code>), toàn bộ động năng ban đầu của thanh chuyển hóa hết thành năng lượng từ trường cực đại trong cuộn cảm: <code>W<sub>L,max</sub> = ${F('1', '2')}m · v₀² = ${F('1', '2')} × 0.10 × 3.0² = 0.45 J</code>.</li></ul>`
        },
        /* PHẦN II (Đúng/Sai 4 mệnh đề) — Câu 5 */
        {
          type: 'tf4',
          points: 2.0,
          domain: 'wave',
          topicId: 405,
          subExam: 4,
          sourceTag: 'IPhO Hiệu Ứng Giật Lùi Hạt Nhân Mössbauer',
          promptHtml: `Một hạt nhân Sắt ${NUC(57, 26, 'Fe')} tự do đang đứng yên ở trạng thái kích thích có năng lượng kích thích <code>E₀ = 14.4 keV</code> (lấy năng lượng nghỉ của hạt nhân <code>M·c² = 53.0 GeV = 5.30 × 10¹⁰ eV</code>) bức xạ một phôtôn tia gamma để chuyển về trạng thái cơ bản. Biết bề rộng năng lượng tự nhiên cực hẹp của mức kích thích này là <code>Γ = 4.7 × 10⁻⁹ eV</code>. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: 'Khi phát phôtôn năng lượng <code>ε ≈ E₀</code>, hạt nhân tự do phải giật lùi ngược chiều phôtôn với động lượng <code>p = ε / c</code>.', isTrue: true },
            { html: 'Động năng giật lùi của hạt nhân tự do <code>K<sub>R</sub> ≈ E₀² / (2M·c²)</code> có giá trị xấp xỉ <code>1.96 × 10⁻³ eV</code>.', isTrue: true },
            { html: 'Vì năng lượng giật lùi <code>1.96 × 10⁻³ eV</code> rất nhỏ so với <code>14.4 keV</code> nên phôtôn phát ra từ hạt nhân tự do này vẫn dễ dàng được một hạt nhân <code>⁵⁷Fe</code> tự do đứng yên khác hấp thụ cộng hưởng.', isTrue: false },
            { html: 'Khi khóa chặt các hạt nhân <code>⁵⁷Fe</code> vào mạng tinh thể rắn ở nhiệt độ thấp (hiệu ứng Mössbauer), cả khối tinh thể vĩ mô cùng nhận xung lượng làm <code>K<sub>R</sub> → 0</code>, khôi phục sự hấp thụ cộng hưởng không giật lùi.', isTrue: true }
          ],
          explanationHtml: `<p><b>Bước 1 (Cơ sở định luật &amp; Các đại lượng gốc của hệ):</b> Đổi toàn bộ năng lượng về cùng đơn vị electron-volt (<code>eV</code>): năng lượng chuyển mức hạt nhân <code>E₀ = 14.4 keV = 1.44 × 10<sup>4</sup> eV</code>, năng lượng nghỉ của hạt nhân ${NUC(57, 26, 'Fe')} là <code>M · c² = 5.30 × 10<sup>10</sup> eV</code>, bề rộng vạch phổ tự nhiên (theo nguyên lý bất định năng lượng – thời gian Heisenberg <code>Γ = ${F('ℏ', 'τ')}</code>) là <code>Γ = 4.7 × 10<sup>−9</sup> eV</code>. Kết hợp bảo toàn động lượng và bảo toàn năng lượng khi hạt nhân tự do phát xạ gamma:</p><div class="math-block">p<sub>R</sub> = p<sub>γ</sub> = ${F('ε', 'c')}, &nbsp;&nbsp;&nbsp; E₀ = ε + K<sub>R</sub>, &nbsp;&nbsp;&nbsp; K<sub>R</sub> = ${F('p<sub>R</sub>²', '2M')} = ${F('(p<sub>R</sub> · c)²', '2M · c²')} ≈ ${F('E₀²', '2M · c²')}</div><p><b>Bước 2 (Chứng minh tường minh từng mệnh đề a – b – c – d):</b></p><ul><li><b>a) [ĐÚNG]:</b> Hạt nhân tự do ban đầu đứng yên có động lượng bằng <code>0</code>; khi bức xạ phôtôn tia gamma mang động lượng <code>p<sub>γ</sub> = ${F('ε', 'c')}</code> thì theo định luật bảo toàn động lượng, hạt nhân bắt buộc phải giật lùi theo hướng ngược lại với độ lớn động lượng đúng bằng <code>p<sub>R</sub> = ${F('ε', 'c')}</code>.</li><li><b>b) [ĐÚNG]:</b> Vì <code>K<sub>R</sub> ≪ E₀ ≪ M · c²</code> nên lấy <code>ε ≈ E₀</code> ở bậc chính xác đầu tiên: <code>K<sub>R</sub> ≈ ${F('(1.44 × 10<sup>4</sup>)²', '2 × 5.30 × 10<sup>10</sup>')} = ${F('2.0736 × 10<sup>8</sup>', '1.06 × 10<sup>11</sup>')} ≈ 1.956 × 10<sup>−3</sup> eV ≈ 1.96 × 10<sup>−3</sup> eV</code>.</li><li><b>c) [SAI]:</b> Đây là nghịch lý lượng tử tinh tế nhất của phổ hạt nhân! Khi phát xạ, phôtôn bị hụt năng lượng giật lùi chỉ còn <code>ε<sub>phát</sub> = E₀ − K<sub>R</sub></code>; ngược lại muốn được một hạt nhân ${NUC(57, 26, 'Fe')} tự do đứng yên khác hấp thụ (vừa kích thích nội năng lên <code>E₀</code>, vừa phải cung cấp động năng giật lùi <code>+K<sub>R</sub></code> cho hạt nhân bia!), phôtôn tới cần có năng lượng <code>ε<sub>hấp thụ</sub> = E₀ + K<sub>R</sub></code>. Khoảng cách lệch giữa vạch phát và vạch hấp thụ là <code>Δε = 2K<sub>R</sub> ≈ 3.91 × 10<sup>−3</sup> eV</code> — lớn gấp <code><b>${F('3.91 × 10<sup>−3</sup>', '4.7 × 10<sup>−9</sup>')} ≈ 8.3 × 10<sup>5</sup> lần</b></code> (gần một triệu lần!) so với bề rộng cộng hưởng cực hẹp <code>Γ</code>, khiến hai hạt nhân tự do <b>hoàn toàn không thể hấp thụ cộng hưởng</b>!</li><li><b>d) [ĐÚNG]:</b> Khi gắn chặt hạt nhân ${NUC(57, 26, 'Fe')} vào mạng tinh thể rắn ở nhiệt độ thấp, với xác suất cao quá trình phát/hấp thụ xảy ra không kích thích dao động mạng (không sinh phonon): xung lượng giật lùi truyền cho <i>cả khối tinh thể vĩ mô</i> chứa cỡ <code>10<sup>22</sup></code> nguyên tử (<code>M<sub>tinh thể</sub> ≫ M</code>), làm <code>K<sub>R</sub> → 0</code> và khôi phục hoàn toàn cộng hưởng gamma siêu sắc nét (Hiệu ứng Mössbauer — Giải Nobel Vật lí 1961).</li></ul>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 6 */
        {
          type: 'short',
          points: 1.0,
          domain: 'elec',
          topicId: 403,
          subExam: 1,
          sourceTag: 'APhO Electromagnetism',
          unit: 'V',
          acceptedAnswers: ['4', '4.0'],
          tolerance: { value: 4, relTol: 0.005, absTol: 0.02 },
          placeholder: 'Nhập suất điện động cảm ứng e (V)...',
          promptHtml: 'Một thanh kim loại thẳng dài <code>L = 0.80 m</code> quay đều với tốc độ góc <code>ω = 25 rad/s</code> quanh một trục cố định đi qua một đầu mút <code>O</code> của thanh, trong một mặt phẳng vuông góc với các đường sức của từ trường đều <code>B = 0.50 T</code>. Tính độ lớn suất điện động cảm ứng xuất hiện giữa hai đầu thanh (theo đơn vị V).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Mọi thông số đã được cho trong hệ đơn vị chuẩn SI: chiều dài thanh kim loại quay quanh đầu mút <code>O</code> là <code>L = 0.80 m</code>, tốc độ góc không đổi <code>ω = 25 rad/s</code>, cảm ứng từ đều vuông góc với mặt phẳng quay <code>B = 0.50 T</code> (<code>α = 90°</code>).</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Vì các điểm khác nhau dọc theo thanh cách tâm quay <code>O</code> khoảng <code>r (0 ≤ r ≤ L)</code> có tốc độ dài khác nhau <code>v(r) = ω · r</code>, ta chia thanh thành các đoạn vi phân <code>dr</code>. Mỗi phần tử <code>dr</code> cắt vuông góc đường sức từ sinh ra suất điện động vi phân <code>de = B · v(r) · dr = B · ω · r · dr</code>; lấy tích phân từ <code>r = 0</code> đến <code>r = L</code> (hoặc dùng tốc độ quét diện tích hình quạt <code>${F('dS', 'dt')} = ${F('1', '2')}ω · L²</code>):</p><div class="math-block">|e| = ∫<sub>0</sub><sup>L</sup> B · ω · r · dr = ${F('1', '2')} · B · ω · L²</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay tường minh các giá trị <code>B = 0.50 T</code>, <code>ω = 25 rad/s</code> và <code>L = 0.80 m</code> vào công thức tích phân:</p><div class="math-block">|e| = ${F('1', '2')} × 0.50 × 25 × (0.80)² = 0.25 × 25 × 0.64 = 6.25 × 0.64 = <b>4.0 V</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>T · (rad/s) · m² = (Wb/m²) · m² / s = Wb/s = V</code> (chuẩn xác). Kiểm tra bằng phương pháp vận tốc trung bình: vận tốc dài tăng tuyến tính từ <code>v<sub>O</sub> = 0</code> tại trục quay đến <code>v<sub>mút</sub> = ωL = 20 m/s</code> tại đầu tự do nên vận tốc trung bình cắt từ thông là <code>v<sub>tb</sub> = ${F('0 + 20', '2')} = 10 m/s</code> ⇒ <code>|e| = B · L · v<sub>tb</sub> = 0.50 × 0.80 × 10 = 4.0 V</code>. <i>Bẫy cần tránh:</i> áp dụng máy móc công thức thanh tịnh tiến <code>B · L · v</code> với vận tốc đầu mút <code>v = ωL</code> mà quên thừa số tích phân <code>${F('1', '2')}</code> (dẫn đến đáp số sai gấp đôi <code>8.0 V</code>!).</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 7 */
        {
          type: 'short',
          points: 1.0,
          domain: 'wave',
          topicId: 405,
          subExam: 4,
          sourceTag: 'IPhO Quantum & Relativity',
          unit: 'keV',
          acceptedAnswers: ['85', '85.0'],
          tolerance: { value: 85, relTol: 0.005, absTol: 0.5 },
          placeholder: 'Nhập động năng Kₑ của êlectron (keV)...',
          promptHtml: 'Một phôtôn tia X có năng lượng ban đầu <code>ε₀ = 255 keV</code> bay tới tán xạ Compton lên một êlectron tự do đang đứng yên (lấy năng lượng nghỉ của êlectron <code>m<sub>e</sub>c² = 510 keV</code>). Biết phôtôn tán xạ bay ra theo phương vuông góc (<code>θ = 90°</code>) với phương bay tới ban đầu. Tính động năng <code>K<sub>e</sub></code> mà êlectron giật lùi nhận được (theo đơn vị keV).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Năng lượng phôtôn tia X tới <code>ε₀ = 255 keV</code>, năng lượng nghỉ của êlectron tự do đứng yên <code>E₀ = m<sub>e</sub>c² = 510 keV</code> (cùng đơn vị năng lượng đồng bộ <code>keV</code>, với <code>1 keV = 1.602 × 10<sup>−16</sup> J</code>, nhận thấy tỉ số rất đẹp <code>${F('ε₀', 'm<sub>e</sub>c²')} = ${F('255', '510')} = ${F('1', '2')}</code>), góc tán xạ của phôtôn <code>θ = 90°</code> (<code>cos 90° = 0</code>).</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Từ hệ bảo toàn năng lượng tương đối tính và bảo toàn động lượng cho tán xạ đàn hồi phôtôn – êlectron, độ tăng bước sóng Compton là <code>λ' − λ₀ = ${F('h', 'm<sub>e</sub>c')}(1 − cos θ)</code>. Chia hai vế cho <code>h · c</code> (vì <code>ε = ${F('hc', 'λ')}</code>), ta nhận được dạng nghịch đảo năng lượng cực gọn cùng phương trình bảo toàn năng lượng tính động năng giật lùi <code>K<sub>e</sub></code>:</p><div class="math-block">${F('1', "ε'")} − ${F('1', 'ε₀')} = ${F('1 − cos θ', 'm<sub>e</sub>c²')} &nbsp;⇒&nbsp; ε' = ${F('ε₀', `1 + ${F('ε₀', 'm<sub>e</sub>c²')}(1 − cos θ)`)}, &nbsp;&nbsp;&nbsp; K<sub>e</sub> = ε₀ − ε'</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay <code>ε₀ = 255 keV</code>, <code>m<sub>e</sub>c² = 510 keV</code> và <code>cos 90° = 0</code> để tìm năng lượng phôtôn tán xạ <code>ε'</code> rồi suy ra động năng êlectron <code>K<sub>e</sub></code>:</p><div class="math-block">${F('1', "ε'")} = ${F('1', '255')} + ${F('1 − 0', '510')} = ${F('2 + 1', '510')} = ${F('3', '510')} = ${F('1', '170')} &nbsp;⇒&nbsp; ε' = 170 keV &nbsp;⇒&nbsp; K<sub>e</sub> = 255 − 170 = <b>85 keV</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên toàn bộ các hạng tử nghịch đảo là <code>keV<sup>−1</sup></code> nên <code>ε'</code> và <code>K<sub>e</sub></code> có đơn vị <code>keV</code>. Kiểm chứng trực tiếp bảo toàn động lượng tương đối tính tại <code>θ = 90°</code>: bình phương động lượng êlectron nhân <code>c²</code> phải bằng tổng bình phương hai cạnh góc vuông <code>(p<sub>e</sub>c)² = ε₀² + ε'² = 255² + 170² = 65025 + 28900 = 93925 keV²</code>; mặt khác từ hệ thức Einstein <code>(p<sub>e</sub>c)² = K<sub>e</sub>(K<sub>e</sub> + 2m<sub>e</sub>c²) = 85 × (85 + 1020) = 85 × 1105 = 93925 keV²</code> — khớp tuyệt đối từng đơn vị! <i>Bẫy cần tránh:</i> dùng công thức động năng cổ điển <code>${F('p²', '2m<sub>e</sub>')}</code> cho êlectron có <code>K<sub>e</sub> = 85 keV</code> (đã đáng kể so với <code>510 keV</code>!), hoặc lấy nhầm <code>ε' = 170 keV</code> làm đáp số thay vì <code>K<sub>e</sub> = ε₀ − ε'</code>.</p>`
        },
        /* PHẦN III (Tính toán trả lời ngắn) — Câu 8 */
        {
          type: 'short',
          points: 1.0,
          domain: 'exp',
          topicId: 406,
          subExam: 4,
          sourceTag: 'IPhO Experimental Regression',
          unit: 's⁻¹',
          acceptedAnswers: ['0.04', '1/25'],
          tolerance: { value: 0.04, relTol: 0.01, absTol: 0.0005 },
          placeholder: 'Nhập hệ số tắt dần β (s⁻¹)...',
          promptHtml: 'Trong thí nghiệm khảo sát dao động tắt dần nhớt của một con lắc, biên độ dao động giảm chậm theo quy luật hàm mũ <code>A(t) = A₀·e<sup>−β·t</sup></code>. Khi vẽ đồ thị bán lôgarit biểu diễn <code>Y = ln(A / 1 cm)</code> theo thời gian <code>t</code> (tính bằng giây <code>s</code>), đường thẳng hồi quy đi qua hai điểm chuẩn <code>(t₁ = 5.0 s; Y₁ = 2.40)</code> và <code>(t₂ = 45.0 s; Y₂ = 0.80)</code>. Tính hệ số tắt dần <code>β</code> (theo đơn vị s⁻¹).',
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Quy luật tắt dần nhớt có biên độ <code>A(t) = A₀ · e<sup>−β·t</sup></code>, trong đó thời gian <code>t</code> đo bằng giây chuẩn SI (<code>s</code>) và <code>Y = ln(${F('A', '1 cm')})</code> là đại lượng lôgarit tự nhiên không thứ nguyên. Hai điểm chuẩn nằm trên đường thẳng hồi quy tuyến tính là <code>M₁(t₁ = 5.0 s; Y₁ = 2.40)</code> và <code>M₂(t₂ = 45.0 s; Y₂ = 0.80)</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Chia hai vế quy luật hàm mũ cho đơn vị chuẩn <code>A<sub>ref</sub> = 1 cm</code> rồi lấy lôgarit tự nhiên (cơ số <code>e</code>) để tuyến tính hóa hàm mũ thành phương trình đường thẳng <code>Y(t)</code> có hệ số góc bằng <code>−β</code>:</p><div class="math-block">Y(t) = ln(${F('A(t)', '1 cm')}) = ln(${F('A₀', '1 cm')}) − β · t &nbsp;⇒&nbsp; β = −${F('Y₂ − Y₁', 't₂ − t₁')} = ${F('Y₁ − Y₂', 't₂ − t₁')}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Thay tọa độ hai điểm chuẩn trên đường hồi quy vào công thức hệ số góc âm:</p><div class="math-block">β = ${F('2.40 − 0.80', '45.0 − 5.0')} = ${F('1.60', '40.0')} = <b>0.04 s<sup>−1</sup></b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Vì tử số <code>ΔY</code> không thứ nguyên và mẫu số <code>Δt</code> có đơn vị <code>s</code> nên <code>β</code> có thứ nguyên chuẩn <code>s<sup>−1</sup></code> (ứng với hằng số thời gian tắt dần biên độ <code>τ = ${F('1', 'β')} = 25 s</code>). Thử lại tung độ gốc: <code>ln(${F('A₀', '1 cm')}) = Y₁ + β · t₁ = 2.40 + 0.04 × 5.0 = 2.60</code> ⇒ tại <code>t₂ = 45.0 s</code> ta có <code>Y₂ = 2.60 − 0.04 × 45.0 = 2.60 − 1.80 = 0.80</code> (khớp 100%). <i>Bẫy cần tránh:</i> nhầm lôgarit tự nhiên <code>ln</code> (cơ số <code>e</code>) với lôgarit thập phân <code>log₁₀</code> (nhân thừa hoặc chia thừa hệ số <code>ln 10 ≈ 2.303</code>), hoặc lấy <code>${F('Y₁', 't₁')} = ${F('2.40', '5.0')} = 0.48 s<sup>−1</sup></code> do ngộ nhận đường thẳng đi qua gốc tọa độ <code>(0; 0)</code>!</p>`
        }
      ]
    }
  ];

  /* ========================================================================
     PHẦN 2: 32 MÁY PHÁT BIẾN SỐ THỰC NGHIỆM TỰ ĐỘNG (100% 32/32 CHUYÊN ĐỀ)
     (101–108 • 201–208 • 301–308 • 401–408)
     ======================================================================== */
  window.PARAMETRIC_DRILL_GENERATORS = {
    101: function (rng) {
      rng = ensureRng(rng);
      const v1 = rng.pick([30, 36, 40, 45, 50]);
      const v2 = rng.pick([40, 54, 60, 75]);
      const tMeet = rng.pick([1.5, 2.0, 2.5, 3.0]);
      const dist = (v1 + v2) * tMeet;
      const s1 = +(v1 * tMeet).toFixed(2);
      const s2 = +(v2 * tMeet).toFixed(2);
      return {
        title: 'Hai Xe Xuất Phát Ngược Chiều Gặp Nhau (CĐ 101)',
        statementHtml: `<p>Hai xe xuất phát cùng lúc từ hai địa điểm <code>A</code> và <code>B</code> cách nhau <code>S = ${dist} km</code>, chuyển động thẳng đều ngược chiều tới gặp nhau với tốc độ lần lượt là <code>v₁ = ${v1} km/h</code> và <code>v₂ = ${v2} km/h</code>. Tính khoảng thời gian từ lúc xuất phát đến khi hai xe gặp nhau (theo đơn vị h).</p>`,
        unit: 'h',
        acceptedAnswers: [String(tMeet)],
        tolerance: { value: tMeet, relTol: 0.005, absTol: 0.01 },
        answerDisplay: String(tMeet),
        hintHtml: 'Khi hai xe đi ngược chiều lại gần nhau, tốc độ thu hẹp khoảng cách bằng tổng hai tốc độ: <code>t = S / (v₁ + v₂)</code>.',
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Chọn trục tọa độ):</b> Khoảng cách ban đầu giữa hai xe là <code>S = ${dist} km</code>; hai xe xuất phát cùng lúc đi ngược chiều với tốc độ không đổi <code>v₁ = ${v1} km/h</code> và <code>v₂ = ${v2} km/h</code> (đồng nhất hệ đơn vị <code>km</code> và <code>h</code>).</p><p><b>Bước 2 (Thiết lập phương trình gặp nhau):</b> Chọn gốc tọa độ tại <code>A (x₀₁ = 0)</code>, chiều dương từ <code>A</code> sang <code>B (x₀₂ = S)</code>, phương trình tọa độ hai xe là <code>x₁ = v₁ · t</code> và <code>x₂ = S − v₂ · t</code>. Khi hai xe gặp nhau thì <code>x₁ = x₂ ⇔ (v₁ + v₂) · t = S</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Tốc độ thu hẹp khoảng cách tương đối là <code>v<sub>gặp</sub> = ${v1} + ${v2} = ${v1 + v2} km/h</code>, suy ra thời gian gặp nhau:</p><div class="math-block">t = ${F('S', 'v₁ + v₂')} = ${F(`${dist}`, `${v1} + ${v2}`)} = ${F(`${dist}`, `${v1 + v2}`)} = <b>${tMeet} h</b></div><p><b>Bước 4 (Kiểm chứng kết quả):</b> Sau <code>${tMeet} h</code>, xe 1 đi được <code>S₁ = ${v1} × ${tMeet} = ${s1} km</code> và xe 2 đi được <code>S₂ = ${v2} × ${tMeet} = ${s2} km</code>; tổng quãng đường <code>S₁ + S₂ = ${s1} + ${s2} = ${dist} km = S</code> (khớp 100%, tránh bẫy lấy hiệu hai tốc độ <code>|v₁ − v₂|</code> của bài toán đuổi kịp cùng chiều).</p>`
      };
    },

    102: function (rng) {
      rng = ensureRng(rng);
      const metal = rng.pick([
        { name: 'nhôm đặc', Dg: 2.7, Dsi: 2700 },
        { name: 'kẽm đặc', Dg: 7.0, Dsi: 7000 },
        { name: 'sắt đặc', Dg: 7.8, Dsi: 7800 },
        { name: 'đồng đặc', Dg: 8.9, Dsi: 8900 }
      ]);
      const Vcm3 = rng.pick([200, 400, 600, 800]);
      const arms = rng.pick([
        { oa: 15, ob: 30 },
        { oa: 20, ob: 25 },
        { oa: 18, ob: 30 },
        { oa: 30, ob: 20 },
        { oa: 25, ob: 20 }
      ]);
      const D0g = 1.0;
      const mAg = Math.round(metal.Dg * Vcm3);
      const P_A = +(mAg * 0.01).toFixed(2);
      const F_A = +(D0g * Vcm3 * 0.01).toFixed(2);
      const T_A = +((mAg - Vcm3) * 0.01).toFixed(2);
      const mBg = Math.round(((metal.Dg - D0g) * Vcm3 * arms.oa) / arms.ob);
      const P_B = +(mBg * 0.01).toFixed(2);
      const naiveNoBuoy = Math.round((mAg * arms.oa) / arms.ob);
      const ansStr = String(mBg);
      return {
        title: 'Cân Bằng Đòn Bẩy Khi Vật Kim Loại Nhúng Chìm Trong Nước (CĐ 102)',
        statementHtml: `<p>Một thanh đòn bẩy cứng rất nhẹ có trục quay cố định nằm ngang tại <code>O</code> với hai cánh tay đòn <code>OA = ${arms.oa} cm</code> và <code>OB = ${arms.ob} cm</code>. Ở đầu <code>A</code> treo một khối <b>${metal.name}</b> có thể tích <code>V = ${Vcm3} cm³</code> (khối lượng riêng <code>D = ${metal.Dg.toFixed(1)} g/cm³</code>) được nhúng chìm hoàn toàn trong bể nước ngọt (<code>D₀ = 1.0 g/cm³ = 1000 kg/m³</code>, vật không chạm đáy và thành bể). Lấy <code>g = 10 N/kg</code>. Tính khối lượng quả cân <code>m<sub>B</sub></code> cần treo ở đầu <code>B</code> ngoài không khí để đòn bẩy nằm ngang cân bằng (theo đơn vị <code>g</code>).</p>`,
        unit: 'g',
        acceptedAnswers: [ansStr, `${mBg}.0`],
        tolerance: { value: mBg, relTol: 0.005, absTol: 0.5 },
        answerDisplay: ansStr,
        hintHtml: `Lực căng dây tại đầu <code>A</code> giảm đi một lượng bằng lực đẩy Archimedes: <code>T<sub>A</sub> = (D − D₀)·V·g</code>; áp dụng quy tắc mô-men đòn bẩy <code>T<sub>A</sub>·OA = m<sub>B</sub>·g·OB</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi đơn vị chuẩn SI):</b> Thể tích vật <code>V = ${Vcm3} cm³ = ${Vcm3} × 10<sup>−6</sup> m³</code>; khối lượng riêng ${metal.name} <code>D = ${metal.Dg.toFixed(1)} g/cm³ = ${metal.Dsi} kg/m³</code>; khối lượng riêng nước <code>D₀ = 1000 kg/m³</code>; tỉ số cánh tay đòn không thứ nguyên <code>${F('OA', 'OB')} = ${F(`${arms.oa} cm`, `${arms.ob} cm`)}</code>; khối lượng khối kim loại là <code>m<sub>A</sub> = D · V = ${mAg} g = ${(mAg / 1000).toFixed(3)} kg</code>.</p><p><b>Bước 2 (Thiết lập hợp lực Archimedes &amp; Quy tắc mô-men đòn bẩy):</b> Khi khối kim loại ngập hoàn toàn trong nước, dây treo tại đầu <code>A</code> chịu lực kéo hiệu dụng <code>T<sub>A</sub> = P<sub>A</sub> − F<sub>A</sub> = (D − D₀) · V · g</code>. Điều kiện cân bằng mô-men lực quanh điểm tựa <code>O</code> là <code>T<sub>A</sub> · OA = P<sub>B</sub> · OB = m<sub>B</sub> · g · OB</code>.</p><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Giản ước gia tốc trọng trường <code>g</code> ở hai vế (<code>P<sub>A</sub> = ${P_A} N</code>, <code>F<sub>A</sub> = ${F_A} N</code> ⇒ <code>T<sub>A</sub> = ${T_A} N</code>):</p><div class="math-block">m<sub>B</sub> = (D − D₀) · V · ${F('OA', 'OB')} = (${metal.Dg.toFixed(1)} − 1.0) × ${Vcm3} × ${F(`${arms.oa}`, `${arms.ob}`)} = ${mAg - Vcm3} × ${F(`${arms.oa}`, `${arms.ob}`)} = <b>${ansStr} g</b></div><p><b>Bước 4 (Kiểm chứng mô-men &amp; Cảnh báo bẫy):</b> Kiểm tra mô-men lực chuẩn SI quanh trục <code>O</code>: vế trái <code>T<sub>A</sub> · OA = ${T_A} N × ${(arms.oa / 100).toFixed(2)} m = ${+(T_A * arms.oa / 100).toFixed(3)} N·m</code>; vế phải <code>P<sub>B</sub> · OB = ${P_B} N × ${(arms.ob / 100).toFixed(2)} m = ${+(P_B * arms.ob / 100).toFixed(3)} N·m</code> (khớp tuyệt đối; tránh bẫy quên trừ lực đẩy Archimedes ra <code>${naiveNoBuoy} g</code> hoặc quên nhân tỉ số cánh tay đòn <code>${F('OA', 'OB')}</code> ra <code>${mAg - Vcm3} g</code>!).</p>`
      };
    },

    103: function (rng) {
      rng = ensureRng(rng);
      const m1 = rng.int(1, 4);
      const m2 = rng.int(1, 4);
      const k = rng.int(4, 10);
      const t1 = 15 + rng.int(0, 3) * 5;
      const t2 = t1 + (m1 + m2) * k;
      const tcb = t1 + m2 * k;
      const numSum = m1 * t1 + m2 * t2;
      const mSum = m1 + m2;
      return {
        title: 'Cân Bằng Nhiệt Pha Trộn Hai Lượng Nước (CĐ 103)',
        statementHtml: `<p>Đổ <code>m₁ = ${m1} kg</code> nước lạnh ở nhiệt độ <code>t₁ = ${t1} °C</code> vào bình nhiệt lượng kế cách nhiệt lý tưởng đang chứa <code>m₂ = ${m2} kg</code> nước nóng ở nhiệt độ <code>t₂ = ${t2} °C</code>. Bỏ qua sự trao đổi nhiệt với bình và môi trường. Tính nhiệt độ cân bằng <code>t</code> của hỗn hợp nước (theo đơn vị °C).</p>`,
        unit: '°C',
        acceptedAnswers: [String(tcb)],
        tolerance: { value: tcb, relTol: 0.005, absTol: 0.1 },
        answerDisplay: String(tcb),
        hintHtml: 'Vì cùng là nước nên nhiệt dung riêng <code>c</code> giản ước ở hai vế: <code>m₁(t − t₁) = m₂(t₂ − t) ⇒ t = (m₁t₁ + m₂t₂)/(m₁ + m₂)</code>.',
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI):</b> Nước lạnh có <code>m₁ = ${m1} kg</code> ở <code>t₁ = ${t1} °C</code>; nước nóng có <code>m₂ = ${m2} kg</code> ở <code>t₂ = ${t2} °C</code>. Cả hai đều là nước lỏng nguyên chất có cùng nhiệt dung riêng <code>c ≈ 4200 J/(kg·K)</code> và không chuyển pha trên khoảng <code>(${t1} °C; ${t2} °C)</code>.</p><p><b>Bước 2 (Phương trình cân bằng nhiệt):</b> Trong bình cách nhiệt lý tưởng, nhiệt lượng nước lạnh thu vào bằng nhiệt lượng nước nóng tỏa ra: <code>Q<sub>thu</sub> = Q<sub>tỏa</sub> ⇔ m₁ · c · (t − t₁) = m₂ · c · (t₂ − t)</code>.</p><p><b>Bước 3 (Rút gọn đại số &amp; Thay số tường minh):</b> Chia hai vế cho <code>c &gt; 0</code>, chuyển vế gom <code>(m₁ + m₂) · t = m₁ · t₁ + m₂ · t₂</code> và thay số:</p><div class="math-block">t = ${F('m₁ · t₁ + m₂ · t₂', 'm₁ + m₂')} = ${F(`${m1} × ${t1} + ${m2} × ${t2}`, `${m1} + ${m2}`)} = ${F(`${m1 * t1} + ${m2 * t2}`, `${mSum}`)} = ${F(`${numSum}`, `${mSum}`)} = <b>${tcb} °C</b></div><p><b>Bước 4 (Kiểm chứng bảo toàn năng lượng):</b> Độ tăng nhiệt của nước lạnh là <code>${tcb} − ${t1} = ${tcb - t1} °C</code> (nhiệt thu <code>${m1 * (tcb - t1)}c</code>); độ giảm nhiệt của nước nóng là <code>${t2} − ${tcb} = ${t2 - tcb} °C</code> (nhiệt tỏa <code>${m2 * (t2 - tcb)}c</code>) — hai vế bằng nhau tuyệt đối và thỏa mãn <code>${t1} °C &lt; ${tcb} °C &lt; ${t2} °C</code>.</p>`
      };
    },

    104: function (rng) {
      rng = ensureRng(rng);
      const triple = rng.pick([
        { d0: 3, H0: 4, L0: 5, split: [1, 3] },
        { d0: 4, H0: 3, L0: 5, split: [1, 2] },
        { d0: 5, H0: 12, L0: 13, split: [5, 7] },
        { d0: 12, H0: 5, L0: 13, split: [2, 3] },
        { d0: 8, H0: 15, L0: 17, split: [6, 9] },
        { d0: 15, H0: 8, L0: 17, split: [3, 5] },
        { d0: 7, H0: 24, L0: 25, split: [9, 15] },
        { d0: 24, H0: 7, L0: 25, split: [3, 4] }
      ]);
      const scale = rng.pick([2, 3, 4, 5]);
      const d = triple.d0 * scale;
      const h1 = triple.split[0] * scale;
      const h2 = triple.split[1] * scale;
      const Hsum = triple.H0 * scale;
      const L = triple.L0 * scale;
      const xAI = +((d * h1) / Hsum).toFixed(2);
      const directSM = +(Math.hypot(d, h2 - h1)).toFixed(2);
      const ansStr = String(L);
      return {
        title: 'Quãng Đường Truyền Tia Phản Xạ Gương Phẳng — Nguyên Lý Fermat (CĐ 104)',
        statementHtml: `<p>Phía trên mặt một gương phẳng nằm ngang <code>G</code> có đặt một nguồn sáng điểm <code>S</code> ở độ cao <code>SA = h₁ = ${h1} cm</code> và một đầu thu quang học nhỏ <code>M</code> ở độ cao <code>MB = h₂ = ${h2} cm</code> (với <code>A, B</code> là chân các đường vuông góc hạ từ <code>S, M</code> xuống mặt gương và <code>AB = d = ${d} cm</code>). Xét tia sáng xuất phát từ <code>S</code> tới phản xạ trên mặt gương tại điểm <code>I</code> rồi truyền thẳng vào đầu thu <code>M</code>. Tính tổng chiều dài đường truyền ánh sáng <code>L = SI + IM</code> (theo đơn vị <code>cm</code>).</p>`,
        unit: 'cm',
        acceptedAnswers: [ansStr, `${L}.0`],
        tolerance: { value: L, relTol: 0.005, absTol: 0.1 },
        answerDisplay: ansStr,
        hintHtml: `Lấy ảnh ảo <code>S'</code> đối xứng với <code>S</code> qua mặt gương phẳng (<code>AS' = h₁</code>): theo định luật phản xạ ánh sáng, ba điểm <code>S', I, M</code> thẳng hàng nên <code>L = S'M = √[d² + (h₁ + h₂)²]</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện hình học &amp; Quy đổi chuẩn SI):</b> Độ cao nguồn sáng <code>h₁ = ${h1} cm = ${(h1 / 100).toFixed(2)} m</code>, độ cao máy thu <code>h₂ = ${h2} cm = ${(h2 / 100).toFixed(2)} m</code>, khoảng cách ngang dọc theo mặt gương <code>d = AB = ${d} cm = ${(d / 100).toFixed(2)} m</code> (giữ đồng nhất đơn vị <code>cm</code> để tính độ dài theo yêu cầu đề bài).</p><p><b>Bước 2 (Phép đối xứng ảnh ảo qua gương &amp; Nguyên lý Fermat):</b> Dựng ảnh ảo <code>S'</code> đối xứng với nguồn sáng <code>S</code> qua mặt phẳng gương <code>G</code> (<code>AS' = AS = h₁</code> nằm phía dưới mặt gương). Vì mặt gương là đường trung trực của <code>SS'</code> nên với mọi điểm <code>I</code> trên gương ta có <code>SI = S'I</code>; tia phản xạ đi qua <code>M</code> ứng với đường kéo dài đi qua ảnh ảo <code>S'</code> (ba điểm <code>S', I, M</code> thẳng hàng, đạt cực tiểu đường truyền Fermat): <code>L = SI + IM = S'I + IM = S'M</code>.</p><p><b>Bước 3 (Áp dụng định lý Pythagore &amp; Thay số tường minh):</b> Hạ hình chiếu vuông góc từ <code>S'</code> lên đường thẳng đứng <code>MB</code> kéo dài, ta thu được tam giác vuông có cạnh góc vuông ngang <code>d = ${d} cm</code> và cạnh góc vuông đứng <code>h₁ + h₂ = ${h1} + ${h2} = ${Hsum} cm</code>:</p><div class="math-block">L = S'M = √(d² + (h₁ + h₂)²) = √(${d}² + (${h1} + ${h2})²) = √(${d * d} + ${Hsum * Hsum}) = √${L * L} = <b>${ansStr} cm</b></div><p><b>Bước 4 (Kiểm chứng vị trí điểm tới &amp; Cảnh báo bẫy):</b> Từ tam giác đồng dạng <code>△SAI ∼ △MBI</code>, điểm phản xạ <code>I</code> cách <code>A</code> đoạn <code>AI = d · ${F('h₁', 'h₁ + h₂')} = ${xAI} cm</code> (nằm đúng giữa đoạn <code>AB</code>). <i>Bẫy sai lầm phổ biến:</i> thay nhầm hiệu độ cao <code>|h₂ − h₁| = ${Math.abs(h2 - h1)} cm</code> vào định lý Pythagore (đó là đoạn thẳng đi tắt trực tiếp <code>SM ≈ ${directSM} cm</code> không chạm mặt gương!).</p>`
      };
    },

    105: function (rng) {
      rng = ensureRng(rng);
      const mode = rng.pick([
        { vehicle: 'đầu máy xe lửa', target: 'vách núi đá phẳng', medium: 'không khí', wave: 'tiếng còi âm thanh', v: 340, uList: [10, 15, 20, 25, 30], dtList: [2.0, 2.4, 3.0, 3.6, 4.0] },
        { vehicle: 'tàu khảo sát hải dương', target: 'vách đá ngầm thẳng đứng', medium: 'nước biển', wave: 'xung siêu âm Sonar', v: 1500, uList: [10, 12, 15, 20], dtList: [1.6, 2.0, 2.4, 3.0] }
      ]);
      const u = rng.pick(mode.uList);
      const dt = rng.pick(mode.dtList);
      const sVeh = +(u * dt).toFixed(2);
      const sWave = +(mode.v * dt).toFixed(2);
      const L1 = +(((mode.v - u) * dt) / 2).toFixed(2);
      const L0 = +(L1 + sVeh).toFixed(2);
      const naiveStatic = +((mode.v * dt) / 2).toFixed(2);
      const ansStr = String(L1);
      return {
        title: 'Định Vị Tiếng Vang Sonar Khi Nguồn Đang Tiến Về Vật Phản Xạ (CĐ 105)',
        statementHtml: `<p>Một <b>${mode.vehicle}</b> chuyển động thẳng đều với tốc độ không đổi <code>u = ${u} m/s</code> hướng thẳng góc về phía một <b>${mode.target}</b> đứng yên phía trước. Tại vị trí <code>A</code>, phương tiện phát ra một ${mode.wave} ngắn và sau khoảng thời gian <code>Δt = ${dt} s</code> (khi đã tiến tới vị trí <code>B</code>) thì thu nhận được tín hiệu tiếng vang phản xạ trở lại. Biết tốc độ truyền âm trong ${mode.medium} là <code>v = ${mode.v} m/s</code>. Tính khoảng cách <code>L₁</code> từ phương tiện tới ${mode.target} <b>ngay tại thời điểm thu được tiếng vang</b> (theo đơn vị <code>m</code>).</p>`,
        unit: 'm',
        acceptedAnswers: Array.from(new Set([ansStr, L1.toFixed(1)])),
        tolerance: { value: L1, relTol: 0.005, absTol: 0.5 },
        answerDisplay: ansStr,
        hintHtml: `Gọi <code>L₁ = BH</code> là khoảng cách lúc thu được âm phản xạ: sóng đi từ <code>A → H</code> (<code>L₁ + u·Δt</code>) rồi dội từ <code>H → B</code> (<code>L₁</code>), nên tổng đường truyền sóng là <code>2L₁ + u·Δt = v·Δt</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện động học chuẩn SI):</b> Tốc độ phương tiện <code>u = ${u} m/s</code>, tốc độ truyền sóng âm trong ${mode.medium} <code>v = ${mode.v} m/s</code> (<code>v &gt; u</code>), thời gian trễ thu tiếng vang <code>Δt = ${dt} s</code>. Trong thời gian <code>Δt</code>, phương tiện tiến từ <code>A</code> đến <code>B</code> đoạn <code>AB = u · Δt = ${u} × ${dt} = ${sVeh} m</code> còn sóng âm truyền tổng quãng đường <code>S<sub>âm</sub> = v · Δt = ${mode.v} × ${dt} = ${sWave} m</code>.</p><p><b>Bước 2 (Thiết lập phương trình khép kín hình học đường truyền sóng):</b> Gọi <code>H</code> là mặt phản xạ và <code>L₁ = BH</code> là khoảng cách tại thời điểm nhận tiếng vang (khi đó khoảng cách lúc phát tín hiệu là <code>L₀ = AH = L₁ + AB</code>). Hành trình của xung sóng gồm chặng đi <code>AH</code> cộng chặng dội ngược <code>HB</code> đón phương tiện tại <code>B</code>: <code>S<sub>âm</sub> = AH + HB = (L₁ + u · Δt) + L₁ = 2L₁ + u · Δt</code>.</p><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Chuyển vế rút <code>2L₁ = (v − u) · Δt</code> rồi thay các giá trị chuẩn SI:</p><div class="math-block">L₁ = ${F('(v − u) · Δt', '2')} = ${F(`(${mode.v} − ${u}) × ${dt}`, '2')} = ${F(`${sWave - sVeh}`, '2')} = <b>${ansStr} m</b></div><p><b>Bước 4 (Kiểm chứng hành trình khứ hồi &amp; Cảnh báo bẫy):</b> Khoảng cách lúc phát xung tại <code>A</code> là <code>L₀ = ${ansStr} + ${sVeh} = ${L0} m</code> ⇒ tổng đường sóng đi <code>L₀ + L₁ = ${L0} + ${ansStr} = ${sWave} m = v · Δt</code> (khớp 100%). <i>Hai bẫy kinh điển cần tránh:</i> (1) dùng công thức nguồn đứng yên <code>${F('v · Δt', '2')} = ${naiveStatic} m</code>; (2) trả lời nhầm khoảng cách lúc <i>bắt đầu phát xung</i> <code>L₀ = ${F('(v + u) · Δt', '2')} = ${L0} m</code> thay vì lúc <i>thu tiếng vang</i> <code>L₁</code>!</p>`
      };
    },

    106: function (rng) {
      rng = ensureRng(rng);
      const vernier = rng.pick([
        { N: 20, span: 19, res: 0.05, kList: [3, 6, 7, 9, 11, 13, 14, 17, 18] },
        { N: 50, span: 49, res: 0.02, kList: [8, 12, 16, 21, 24, 27, 33, 38, 42] }
      ]);
      const L0 = rng.pick([12, 15, 18, 21, 24, 27, 32, 36]);
      const k = rng.pick(vernier.kList);
      const fracMm = +(k * vernier.res).toFixed(2);
      const dTotal = +(L0 + fracMm).toFixed(2);
      const mainHit = L0 + k;
      const pitch = +(vernier.span / vernier.N).toFixed(2);
      const ansStr = dTotal.toFixed(2);
      return {
        title: 'Đọc Thước Kẹp Du Xích Vernier Thực Nghiệm Chính Xác Cao (CĐ 106)',
        statementHtml: `<p>Dùng một thước kẹp du xích Vernier (trên thước phụ du xích có <code>N = ${vernier.N}</code> khoảng chia đều nhau có tổng chiều dài đúng bằng <code>${vernier.span} mm</code> trên thân thước chính chia theo từng milimét) để đo đường kính ngoài <code>d</code> của một trục thép hình trụ. Khi hai mỏ kẹp ôm khít trục thép, vạch số <code>0</code> của du xích nằm vượt qua vạch <code>${L0} mm</code> (nhưng chưa tới vạch <code>${L0 + 1} mm</code>) trên thước chính, đồng thời quan sát thấy vạch thứ <code>k = ${k}</code> của du xích trùng thẳng hàng khít nhất với một vạch chia milimét trên thước chính. Tính đường kính ngoài <code>d</code> của trục thép (theo đơn vị <code>mm</code>).</p>`,
        unit: 'mm',
        acceptedAnswers: Array.from(new Set([ansStr, String(dTotal)])),
        tolerance: { value: dTotal, relTol: 0.001, absTol: 0.005 },
        answerDisplay: ansStr,
        hintHtml: `Độ chia chính xác của du xích là <code>Δ = 1 mm − (${vernier.span}/${vernier.N}) mm = ${vernier.res.toFixed(2)} mm</code>; ghép phần nguyên trước vạch <code>0</code> du xích với phần lẻ: <code>d = L₀ + k · Δ</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt thông số dụng cụ &amp; Quy đổi đơn vị chuẩn):</b> Khoảng chia nhỏ nhất trên thước chính là <code>a = 1.00 mm</code>; chiều dài mỗi khoảng chia trên thước phụ du xích là <code>b = ${F(`${vernier.span} mm`, `${vernier.N}`)} = ${pitch.toFixed(2)} mm</code>; chỉ số phần nguyên trước vạch <code>0</code> du xích là <code>L₀ = ${L0} mm = ${(L0 / 1000).toFixed(3)} m</code>, thứ tự vạch du xích trùng khít là <code>k = ${k}</code>.</p><p><b>Bước 2 (Xác định độ phân giải du xích &amp; Công thức đọc vạch):</b> Độ chính xác (hiệu bước chia) của thước kẹp Vernier bằng <code>Δ = a − b = 1.00 − ${pitch.toFixed(2)} = ${F('1', `${vernier.N}`)} mm = ${vernier.res.toFixed(2)} mm</code>. Vì vạch thứ <code>k</code> của du xích trùng thẳng hàng với vạch milimét nguyên trên thước chính nên khoảng lệch lẻ giữa vạch <code>0</code> du xích và vạch <code>L₀</code> đúng bằng <code>k · Δ</code>:</p><div class="math-block">d = L₀ + k · Δ = ${L0} + ${k} × ${vernier.res.toFixed(2)} = ${L0} + ${fracMm.toFixed(2)} = <b>${ansStr} mm</b></div><p><b>Bước 3 (Kiểm tra tọa độ trùng vạch trên thước chính):</b> Tọa độ thực của vạch du xích thứ <code>k = ${k}</code> trên thân thước chính là <code>x<sub>k</sub> = d + k · b = ${ansStr} + ${k} × ${pitch.toFixed(2)} = ${mainHit}.00 mm</code> — trùng khít tuyệt đối với vạch nguyên <code>${mainHit} mm</code> trên thước chính!</p><p><b>Bước 4 (Kiểm chứng sai số dụng cụ &amp; Bẫy cần tránh):</b> Kết quả đo <code>d = ${ansStr} mm</code> nằm chặt trong khoảng hợp lệ <code>(${L0}.00 mm; ${L0 + 1}.00 mm)</code> với độ phân giải <code>±${vernier.res.toFixed(2)} mm</code>. <i>Bẫy sai lầm phổ biến nhất:</i> nhìn nhầm sang con số <code>${mainHit} mm</code> trên thước chính tại nơi hai vạch trùng nhau để ghi làm phần nguyên thay vì đọc phần nguyên <code>L₀ = ${L0} mm</code> ngay trước vạch <code>0</code> của du xích!</p>`
      };
    },

    107: function (rng) {
      rng = ensureRng(rng);
      const s1 = rng.pick([2.5, 4.0, 5.0, 8.0]);
      const mult = rng.pick([20, 25, 30, 40]);
      const s2 = +(s1 * mult).toFixed(1);
      const f1 = rng.pick([100, 120, 150, 200, 250]);
      const f2N = f1 * mult;
      const f2kN = +(f2N / 1000).toFixed(2);
      const pKpa = +((f1 / (s1 * 1e-4)) / 1000).toFixed(1);
      const ansStr = String(f2kN);
      return {
        title: 'Lực Nâng Cực Đại Của Máy Ép Thủy Lực Pascal (CĐ 107)',
        statementHtml: `<p>Một máy ép thủy lực Pascal gồm pít-tông nhỏ có tiết diện <code>S₁ = ${s1} cm²</code> thông với pít-tông lớn có tiết diện <code>S₂ = ${s2} cm²</code> chứa đầy dầu không nén được ở cùng một độ cao (bỏ qua ma sát và khối lượng các pít-tông). Khi tác dụng lực vuông góc <code>F₁ = ${f1} N</code> lên pít-tông nhỏ thì pít-tông lớn nâng được vật nặng tối đa có trọng lượng <code>F₂</code> bằng bao nhiêu kilôniutơn (<code>kN</code>)?</p>`,
        unit: 'kN',
        acceptedAnswers: Array.from(new Set([ansStr, f2kN.toFixed(1), f2kN.toFixed(2)])),
        tolerance: { value: f2kN, relTol: 0.005, absTol: 0.02 },
        answerDisplay: ansStr,
        hintHtml: `Theo nguyên lý Pascal <code>F₂ / S₂ = F₁ / S₁ ⇒ F₂ = F₁ · (S₂ / S₁)</code> (tỉ số diện tích là <code>${mult}</code>), sau đó chia cho <code>1000</code> để đổi từ <code>N</code> sang <code>kN</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi đơn vị chuẩn SI):</b> Tiết diện hai nhánh pít-tông là <code>S₁ = ${s1} cm² = ${s1} × 10<sup>−4</sup> m²</code> và <code>S₂ = ${s2} cm² = ${s2} × 10<sup>−4</sup> m²</code> (lập tỉ số không thứ nguyên <code>${F('S₂', 'S₁')} = ${F(`${s2}`, `${s1}`)} = ${mult}</code>); lực ép đầu vào <code>F₁ = ${f1} N</code>; đơn vị yêu cầu ở đầu ra là <code>kN</code> (<code>1 kN = 1000 N</code>).</p><p><b>Bước 2 (Thiết lập phương trình truyền áp suất Pascal):</b> Độ tăng áp suất <code>Δp = ${F('F₁', 'S₁')} = ${pKpa} kPa</code> do pít-tông nhỏ gây ra được dầu thủy lực truyền nguyên vẹn tới mặt dưới của pít-tông lớn: <code>${F('F₂', 'S₂')} = ${F('F₁', 'S₁')}</code>.</p><p><b>Bước 3 (Thay số tường minh &amp; Đổi sang kilôniutơn):</b> Nhân lực <code>F₁</code> với hệ số khuếch đại diện tích <code>${mult}</code> rồi chia cho <code>1000</code>:</p><div class="math-block">F₂ = F₁ · ${F('S₂', 'S₁')} = ${f1} × ${F(`${s2}`, `${s1}`)} = ${f1} × ${mult} = ${f2N} N = <b>${ansStr} kN</b></div><p><b>Bước 4 (Kiểm chứng Định luật về công &amp; Tránh bẫy):</b> Máy cho lợi <code>${mult}</code> lần về lực nhưng theo bảo toàn thể tích dầu (<code>S₁h₁ = S₂h₂</code>) pít-tông nhỏ phải đi xuống quãng đường gấp <code>${mult}</code> lần độ nâng của pít-tông lớn (công <code>F₁h₁ = F₂h₂</code> bảo toàn; tránh bẫy quên chia <code>1000</code> đổi từ <code>${f2N} N</code> sang <code>${ansStr} kN</code>!).</p>`
      };
    },

    108: function (rng) {
      rng = ensureRng(rng);
      const I = rng.pick([0.32, 0.48, 0.64, 0.80, 0.96, 1.28, 1.60]);
      const tSec = rng.pick([5, 10, 15, 20, 25, 30]);
      const qCoul = +(I * tSec).toFixed(2);
      const n19 = +(qCoul / 1.6).toFixed(2);
      const ansStr = String(n19);
      return {
        title: 'Định Nghĩa Dòng Điện (I = q/t) & Đếm Số Hạt Êlectron Tự Do (CĐ 108)',
        statementHtml: `<p>Một dòng điện một chiều không đổi có cường độ <code>I = ${I.toFixed(2)} A</code> chạy qua dây tóc kim loại của một bóng đèn trong khoảng thời gian <code>t = ${tSec} s</code>. Biết mỗi êlectron tự do mang điện tích nguyên tố có độ lớn <code>e = 1.60 × 10⁻¹⁹ C</code>. Tính tổng số hạt êlectron tự do <code>N</code> đã dịch chuyển có hướng qua tiết diện thẳng của dây dẫn trong khoảng thời gian đó (biểu diễn kết quả theo đơn vị <code>×10¹⁹ hạt</code>).</p>`,
        unit: '×10¹⁹ hạt',
        acceptedAnswers: Array.from(new Set([ansStr, n19.toFixed(1)])),
        tolerance: { value: n19, relTol: 0.005, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Tính tổng điện lượng <code>q = I · t</code> (đơn vị Coulomb), sau đó chia cho điện tích nguyên tố <code>e = 1.60 × 10⁻¹⁹ C</code> để suy ra số hạt theo đơn vị <code>×10¹⁹ hạt</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI):</b> Cường độ dòng điện không đổi <code>I = ${I.toFixed(2)} A</code>, thời gian dòng điện chạy qua <code>t = ${tSec} s</code>, độ lớn điện tích nguyên tố của mỗi êlectron <code>e = 1.60 × 10<sup>−19</sup> C</code>. Tất cả đại lượng đều đã ở hệ đơn vị chuẩn SI (<code>1 C = 1 A·s</code>).</p><p><b>Bước 2 (Thiết lập định nghĩa cường độ dòng điện &amp; Lượng tử điện tích):</b> Theo định nghĩa dòng điện không đổi <code>I = ${F('q', 't')} ⇒ q = I · t</code>. Mặt khác, tổng điện lượng <code>q</code> do <code>N</code> êlectron tự do tải qua tiết diện dây dẫn là <code>q = N · e</code>, suy ra <code>N = ${F('I · t', 'e')}</code>.</p><p><b>Bước 3 (Thay số tường minh &amp; Quy về đơn vị <code>×10¹⁹ hạt</code>):</b> Điện lượng dịch chuyển qua tiết diện là <code>q = ${I.toFixed(2)} × ${tSec} = ${qCoul} C</code>:</p><div class="math-block">N = ${F('q', 'e')} = ${F(`${qCoul} C`, '1.60 × 10<sup>−19</sup> C')} = ${F(`${qCoul}`, '1.60')} × 10<sup>19</sup> = <b>${ansStr} × 10<sup>19</sup> hạt</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Cảnh báo bẫy):</b> Thứ nguyên <code>${F('A · s', 'C')} = ${F('C', 'C')} = 1</code> (số đếm hạt không thứ nguyên, hoàn toàn chuẩn xác). Kiểm tra ngược: <code>(${ansStr} × 10<sup>19</sup>) × (1.60 × 10<sup>−19</sup> C) = ${qCoul} C = ${I.toFixed(2)} A × ${tSec} s</code>. <i>Bẫy cần tránh:</i> lấy nhầm <code>${F('I', 't')}</code> thay vì <code>I · t</code>, hoặc đổi sai dấu số mũ <code>10<sup>−19</sup></code> ở mẫu số thành <code>10<sup>−19</sup></code> thay vì <code>10<sup>+19</sup></code>!</p>`
      };
    },

    201: function (rng) {
      rng = ensureRng(rng);
      const nMov = rng.pick([1, 2, 3]);
      const strands = 2 * nMov;
      const fPull = rng.pick([120, 150, 180, 200, 250]);
      const mass = (fPull * strands) / 10;
      const hLift = rng.pick([2.0, 2.5, 3.0, 4.0]);
      const weightN = mass * 10;
      const workJ = weightN * hLift;
      const ropeLen = +(strands * hLift).toFixed(2);
      return {
        title: 'Lực Kéo & Công Cơ Học Hệ Pa-Lăng Ròng Rọc Động (CĐ 201)',
        statementHtml: `<p>Dùng một hệ pa-lăng lý tưởng có <code>${strands}</code> nhánh dây song song trực tiếp treo cụm ròng rọc động (bỏ qua ma sát, khối lượng dây và ròng rọc) để nâng đều vật nặng khối lượng <code>M = ${mass} kg</code> lên cao đoạn <code>h = ${hLift} m</code>. Lấy <code>g = 10 m/s²</code>. Tính độ lớn lực kéo <code>F</code> tác dụng vào đầu dây tự do (theo đơn vị N).</p>`,
        unit: 'N',
        acceptedAnswers: [String(fPull)],
        tolerance: { value: fPull, relTol: 0.005, absTol: 0.5 },
        answerDisplay: String(fPull),
        hintHtml: `Trọng lượng vật <code>P = Mg</code> được chia đều cho <code>${strands}</code> nhánh dây song song cùng nâng cụm ròng rọc động: <code>F = Mg / ${strands}</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI):</b> Khối lượng tải nâng <code>M = ${mass} kg</code>, gia tốc trọng trường <code>g = 10 m/s²</code> ⇒ trọng lượng vật nặng là <code>P = M · g = ${mass} × 10 = ${weightN} N</code>; độ cao nâng thẳng đứng đều <code>h = ${hLift} m</code>; số nhánh dây song song đỡ cụm ròng rọc động là <code>n = ${strands}</code>.</p><p><b>Bước 2 (Thiết lập cân bằng lực trên cụm ròng rọc động):</b> Do dây nhẹ không ma sát vắt liên tục nên lực căng trên mỗi nhánh dây đều bằng lực kéo đầu tự do (<code>T = F</code>). Khi vật đi lên đều (<code>a = 0</code>), tổng lực căng của <code>${strands}</code> nhánh dây cân bằng với trọng lượng tải: <code>n · F = P</code>.</p><p><b>Bước 3 (Biến đổi &amp; Thay số tường minh):</b> Chia trọng lượng <code>P</code> cho số nhánh dây chịu tải <code>n = ${strands}</code>:</p><div class="math-block">F = ${F('M · g', 'n')} = ${F(`${mass} × 10`, `${strands}`)} = ${F(`${weightN}`, `${strands}`)} = <b>${fPull} N</b></div><p><b>Bước 4 (Kiểm chứng bằng Định luật về công):</b> Công có ích nâng vật là <code>A<sub>ích</sub> = P · h = ${weightN} × ${hLift} = ${workJ} J</code>. Khi cụm động đi lên <code>${hLift} m</code> thì đầu dây tự do phải rút đi đoạn <code>s = ${strands} × ${hLift} = ${ropeLen} m</code>, sinh công kéo <code>A<sub>kéo</sub> = F · s = ${fPull} × ${ropeLen} = ${workJ} J = A<sub>ích</sub></code> (bảo toàn công cơ học 100%).</p>`
      };
    },

    202: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { r: 2, qList: [45, 48, 50, 52] },
        { r: 3, qList: [30, 32, 35, 36] },
        { r: 4, qList: [22, 24, 25, 28] },
        { r: 5, qList: [18, 20, 22, 24] }
      ]);
      const q = rng.pick(cfg.qList);
      const tEq = cfg.r * q - 80;
      const t1 = tEq + q;
      const mIceG = rng.pick([100, 150, 200, 250]);
      const mWatG = cfg.r * mIceG;
      const mIceKg = +(mIceG / 1000).toFixed(3);
      const mWatKg = +(mWatG / 1000).toFixed(3);
      const qMeltJ = Math.round(mIceKg * 336000);
      const qMaxHotJ = Math.round(mWatKg * 4200 * t1);
      const naiveNoLatent = +((mWatG * t1) / (mIceG + mWatG)).toFixed(1);
      const ansStr = String(tEq);
      return {
        title: 'Cân Bằng Nhiệt Chuyển Pha Nước Đá Đang Tan Trong Nước Ấm (CĐ 202)',
        statementHtml: `<p>Thả nhẹ một cục nước đá sạch có khối lượng <code>m₁ = ${mIceG} g</code> đang ở nhiệt độ nóng chảy <code>t₀ = 0 °C</code> vào một bình nhiệt lượng kế cách nhiệt lý tưởng đang chứa <code>m₂ = ${mWatG} g</code> nước ấm ở nhiệt độ <code>t₂ = ${t1} °C</code>. Biết nhiệt nóng chảy riêng của nước đá ở <code>0 °C</code> là <code>λ = 3.36 × 10⁵ J/kg</code> và nhiệt dung riêng của nước lỏng là <code>c = 4200 J/(kg·K)</code> (bỏ qua nhiệt dung của bình và thất thoát nhiệt). Tính nhiệt độ cân bằng cuối cùng <code>t</code> của hệ (theo đơn vị <code>°C</code>).</p>`,
        unit: '°C',
        acceptedAnswers: [ansStr, `${tEq}.0`],
        tolerance: { value: tEq, relTol: 0.005, absTol: 0.15 },
        answerDisplay: ansStr,
        hintHtml: `Kiểm tra điều kiện đá tan hết (<code>m₂·c·t₂ &gt; m₁·λ</code>), sau đó lập phương trình cân bằng nhiệt gồm cả 2 giai đoạn của đá (nóng chảy ở <code>0 °C</code> + tăng nhiệt từ <code>0 °C</code> lên <code>t</code>): <code>m₁λ + m₁ct = m₂c(t₂ − t)</code> (lưu ý tỉ số rất đẹp <code>λ / c = 80 K</code>!).`,
        solutionHtml: `<p><b>Bước 1 (Đổi đơn vị chuẩn SI &amp; Kiểm định trạng thái pha cuối):</b> Đổi khối lượng sang kilôgam: khối nước đá <code>m₁ = ${mIceG} g = ${mIceKg} kg</code> ở <code>0 °C</code>; nước ấm <code>m₂ = ${mWatG} g = ${mWatKg} kg</code> ở <code>t₂ = ${t1} °C</code>. Nhiệt lượng cần để làm tan hoàn toàn cục đá ở <code>0 °C</code> là <code>Q<sub>tan</sub> = m₁ · λ = ${mIceKg} × 3.36 × 10<sup>5</sup> = ${qMeltJ} J</code>, nhỏ hơn hẳn nhiệt lượng tối đa nước ấm có thể tỏa ra khi hạ về <code>0 °C</code> (<code>Q<sub>tỏa,max</sub> = m₂ · c · t₂ = ${mWatKg} × 4200 × ${t1} = ${qMaxHotJ} J &gt; ${qMeltJ} J</code>). Vậy nước đá <b>tan hết 100%</b> và hệ đạt nhiệt độ cân bằng <code>t &gt; 0 °C</code>!</p><p><b>Bước 2 (Thiết lập phương trình cân bằng nhiệt hai giai đoạn):</b> Phần nước đá thu nhiệt để chuyển pha rắn → lỏng ở <code>0 °C</code> rồi lượng nước lạnh vừa tan này tiếp tục tăng nhiệt độ từ <code>0 °C</code> lên <code>t</code>: <code>Q<sub>thu</sub> = m₁ · λ + m₁ · c · (t − 0)</code>; nước ấm tỏa nhiệt <code>Q<sub>tỏa</sub> = m₂ · c · (t₂ − t)</code>. Chia cả hai vế phương trình <code>Q<sub>thu</sub> = Q<sub>tỏa</sub></code> cho <code>c = 4200 J/(kg·K)</code> (sử dụng tỉ số chuẩn xác <code>${F('λ', 'c')} = ${F('336000', '4200')} = 80 °C</code>):</p><div class="math-block">m₁ · (80 + t) = m₂ · (t₂ − t) &nbsp;⇒&nbsp; t = ${F('m₂ · t₂ − 80 · m₁', 'm₁ + m₂')}</div><p><b>Bước 3 (Thay số tường minh):</b> Vì tỉ số khối lượng xuất hiện đồng bậc ở tử và mẫu nên thay trực tiếp theo gam (<code>m₂ = ${cfg.r}m₁</code>):</p><div class="math-block">t = ${F(`${mWatG} × ${t1} − 80 × ${mIceG}`, `${mIceG} + ${mWatG}`)} = ${F(`${mWatG * t1 - 80 * mIceG}`, `${mIceG + mWatG}`)} = <b>${ansStr} °C</b></div><p><b>Bước 4 (Kiểm chứng bảo toàn năng lượng &amp; Cảnh báo bẫy):</b> Nhiệt thu tổng cộng là <code>${qMeltJ} + ${mIceKg} × 4200 × ${tEq} = ${Math.round(qMeltJ + mIceKg * 4200 * tEq)} J</code>, khớp khít nhiệt tỏa của nước ấm <code>${mWatKg} × 4200 × (${t1} − ${tEq}) = ${Math.round(mWatKg * 4200 * (t1 - tEq))} J</code>! <i>Hai bẫy sai lầm chí mạng:</i> (1) quên ẩn nhiệt nóng chảy <code>m₁λ</code> tính như trộn hai lượng nước lỏng ra <code>${naiveNoLatent} °C</code>; (2) nhớ <code>m₁λ</code> nhưng quên cộng hạng tử <code>m₁ct</code> làm nóng lượng nước vừa tan từ <code>0 °C</code> lên <code>t</code>!</p>`
      };
    },

    203: function (rng) {
      rng = ensureRng(rng);
      const r0 = rng.pick([2, 3, 4, 5, 6]);
      const rIn = rng.pick([1, 2, 3]);
      const rTot = r0 + rIn;
      const mult = rng.pick([2, 3, 4]);
      const E = 2 * rTot * mult;
      const pMax = (E * E) / (4 * rTot);
      const iOpt = E / (2 * rTot);
      return {
        title: 'Công Suất Cực Đại Trên Biến Trở Toàn Mạch (CĐ 203)',
        statementHtml: `<p>Cho mạch điện kín gồm nguồn điện có suất điện động <code>E = ${E} V</code>, điện trở trong <code>r = ${rIn} Ω</code> mắc nối tiếp với điện trở bảo vệ <code>R₀ = ${r0} Ω</code> và biến trở <code>Rₓ</code>. Điều chỉnh <code>Rₓ</code> để công suất tỏa nhiệt trên biến trở <code>Rₓ</code> đạt giá trị cực đại <code>P<sub>max</sub></code>. Tính <code>P<sub>max</sub></code> (theo đơn vị W).</p>`,
        unit: 'W',
        acceptedAnswers: [String(pMax)],
        tolerance: { value: pMax, relTol: 0.005, absTol: 0.1 },
        answerDisplay: String(pMax),
        hintHtml: 'Gộp điện trở bảo vệ vào điện trở trong thành nguồn tương đương có <code>r<sub>td</sub> = r + R₀</code>: công suất trên biến trở đạt cực đại khi <code>Rₓ = r + R₀</code> với <code>P<sub>max</sub> = E² / [4(r + R₀)]</code>.',
        solutionHtml: `<p><b>Bước 1 (Gộp nguồn tương đương chuẩn SI):</b> Vì điện trở bảo vệ <code>R₀ = ${r0} Ω</code> mắc nối tiếp cố định với điện trở trong <code>r = ${rIn} Ω</code> của nguồn <code>E = ${E} V</code>, ta gộp chúng thành điện trở trong tương đương <code>r<sub>td</sub> = r + R₀ = ${rIn} + ${r0} = ${rTot} Ω</code>.</p><p><b>Bước 2 (Thiết lập hàm công suất &amp; BĐT Cauchy):</b> Dòng điện toàn mạch là <code>I = ${F('E', 'r<sub>td</sub> + Rₓ')}</code>. Công suất tỏa nhiệt trên biến trở là <code>Pₓ = I² · Rₓ = ${F('E²', `(√Rₓ + ${F('r<sub>td</sub>', '√Rₓ')})²`)}</code>. Theo bất đẳng thức Cauchy, <code>√Rₓ + ${F('r<sub>td</sub>', '√Rₓ')} ≥ 2√r<sub>td</sub></code> nên mẫu số nhỏ nhất bằng <code>4r<sub>td</sub></code> khi phối hợp trở kháng <code>Rₓ = r<sub>td</sub> = ${rTot} Ω</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Thay <code>E = ${E} V</code> và <code>r<sub>td</sub> = ${rTot} Ω</code> vào công thức cực đại:</p><div class="math-block">P<sub>max</sub> = ${F('E²', '4 · (r + R₀)')} = ${F(`${E}²`, `4 × ${rTot}`)} = ${F(`${E * E}`, `${4 * rTot}`)} = <b>${pMax} W</b></div><p><b>Bước 4 (Kiểm chứng trực tiếp &amp; Tránh bẫy):</b> Tại <code>Rₓ = ${rTot} Ω</code>, dòng điện trong mạch là <code>I = ${F(`${E}`, `${rTot} + ${rTot}`)} = ${iOpt} A</code> ⇒ công suất trên biến trở <code>Pₓ = ${iOpt}² × ${rTot} = ${pMax} W</code> (tránh bẫy kinh điển chỉ cho <code>Rₓ = r = ${rIn} Ω</code> mà bỏ quên điện trở bảo vệ <code>R₀ = ${r0} Ω</code>!).</p>`
      };
    },

    204: function (rng) {
      rng = ensureRng(rng);
      const lens = rng.pick([
        { f: 12, d: 16 },
        { f: 12, d: 18 },
        { f: 12, d: 36 },
        { f: 15, d: 20 },
        { f: 15, d: 25 },
        { f: 15, d: 30 },
        { f: 15, d: 45 },
        { f: 18, d: 27 },
        { f: 20, d: 25 },
        { f: 20, d: 30 },
        { f: 20, d: 60 },
        { f: 24, d: 36 }
      ]);
      const hObj = rng.pick([6, 8, 10, 12, 14, 16]);
      const dImg = +((lens.d * lens.f) / (lens.d - lens.f)).toFixed(2);
      const kAbs = +(lens.f / (lens.d - lens.f)).toFixed(2);
      const hImg = Math.round(hObj * kAbs);
      const ansStr = String(hImg);
      return {
        title: 'Tạo Ảnh Thật & Độ Phóng Đại Tuyến Tính Qua Thấu Kính Hội Tụ Mỏng (CĐ 204)',
        statementHtml: `<p>Đặt một vật sáng phẳng nhỏ <code>AB</code> có chiều cao <code>h = ${hObj} mm</code> vuông góc với trục chính của một thấu kính hội tụ mỏng có tiêu cự <code>f = ${lens.f} cm</code> (điểm <code>A</code> nằm trên trục chính) và cách quang tâm <code>O</code> một khoảng <code>d = ${lens.d} cm</code>. Dịch chuyển màn chắn sáng vuông góc với trục chính ở phía sau thấu kính tới vị trí thu được ảnh thật <code>A'B'</code> rõ nét nhất. Tính chiều cao <code>h'</code> của ảnh thật <code>A'B'</code> thu được trên màn (theo đơn vị <code>mm</code>).</p>`,
        unit: 'mm',
        acceptedAnswers: [ansStr, `${hImg}.0`],
        tolerance: { value: hImg, relTol: 0.005, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Áp dụng công thức thấu kính mỏng <code>1/f = 1/d + 1/d' ⇒ d' = d·f / (d − f)</code> và tỉ số đồng dạng độ phóng đại <code>h' / h = |k| = d' / d = f / (d − f)</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện quang hình &amp; Hệ đơn vị đồng bộ):</b> Tiêu cự thấu kính hội tụ <code>f = ${lens.f} cm = ${(lens.f / 100).toFixed(2)} m</code>; khoảng cách vật <code>d = ${lens.d} cm = ${(lens.d / 100).toFixed(2)} m</code> (thỏa mãn <code>d &gt; f</code> nên thấu kính tạo ảnh thật ngược chiều hứng được trên màn); chiều cao vật <code>h = ${hObj} mm</code>.</p><p><b>Bước 2 (Thiết lập công thức Gauss &amp; Độ phóng đại dài):</b> Từ hai cặp tam giác đồng dạng qua quang tâm <code>O</code> (<code>△A'B'O ∼ △ABO</code>) và qua tiêu điểm ảnh chính <code>F'</code>, ta có phương trình thấu kính mỏng <code>${F('1', 'f')} = ${F('1', 'd')} + ${F('1', "d'")} ⇒ d' = ${F('d · f', 'd − f')}</code>, kéo theo độ lớn số phóng đại ảnh <code>|k| = ${F("h'", 'h')} = ${F("d'", 'd')} = ${F('f', 'd − f')}</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Vị trí đặt màn ảnh cách thấu kính là <code>d' = ${F(`${lens.d} × ${lens.f}`, `${lens.d} − ${lens.f}`)} = ${dImg} cm</code> (ứng với hệ số phóng đại <code>|k| = ${kAbs}</code>), suy ra chiều cao ảnh trên màn:</p><div class="math-block">h' = h · ${F('f', 'd − f')} = ${hObj} × ${F(`${lens.f}`, `${lens.d} − ${lens.f}`)} = ${hObj} × ${kAbs} = <b>${ansStr} mm</b></div><p><b>Bước 4 (Kiểm chứng tính chất ảnh &amp; Cảnh báo bẫy):</b> Thử lại vào phương trình Gauss: <code>${F('1', `${lens.d}`)} + ${F('1', `${dImg}`)} = ${F('1', `${lens.f}`)}</code> (khớp 100%, và chú ý khi <code>d ${lens.d < 2 * lens.f ? '&lt;' : (lens.d === 2 * lens.f ? '=' : '&gt;')} 2f = ${2 * lens.f} cm</code> thì ảnh thật ${lens.d < 2 * lens.f ? 'lớn hơn' : (lens.d === 2 * lens.f ? 'cao bằng' : 'nhỏ hơn')} vật đúng quy luật!). <i>Bẫy cần tránh:</i> trộn lẫn đơn vị <code>h (mm)</code> với <code>d, f (cm)</code> mà không kiểm tra thứ nguyên tỉ số, hoặc viết sai mẫu số thành <code>d + f</code> (của thấu kính phân kỳ)!</p>`
      };
    },

    205: function (rng) {
      rng = ensureRng(rng);
      const rail = rng.pick([
        { B: 0.40, L: 0.50 },
        { B: 0.50, L: 0.80 },
        { B: 0.80, L: 0.50 },
        { B: 1.00, L: 0.50 },
        { B: 1.00, L: 0.60 },
        { B: 1.20, L: 0.50 }
      ]);
      const I = rng.pick([2.0, 3.0, 4.0, 5.0, 6.0]);
      const mu = rng.pick([0.20, 0.25, 0.40, 0.50]);
      const fAmp = +(rail.B * I * rail.L).toFixed(2);
      const mGram = Math.round((100 * fAmp) / mu);
      const mKg = +(mGram / 1000).toFixed(3);
      const ansStr = String(I);
      return {
        title: 'Cân Bằng Lực Từ Ampère Đẩy Thanh Dẫn Trượt Đều Trên Ray Ngang (CĐ 205)',
        statementHtml: `<p>Hai thanh ray dẫn điện thẳng nằm ngang đặt cố định song song cách nhau một khoảng <code>L = ${rail.L.toFixed(2)} m</code> trong một từ trường đều có các đường sức từ hướng thẳng đứng, cảm ứng từ <code>B = ${rail.B.toFixed(2)} T</code>. Một thanh kim loại thẳng có khối lượng <code>m = ${mGram} g</code> đặt nằm ngang vuông góc với hai ray; hệ số ma sát trượt giữa thanh kim loại và hai ray là <code>μ = ${mu.toFixed(2)}</code>. Lấy <code>g = 10 m/s²</code>. Cần cho dòng điện không đổi có cường độ <code>I</code> bằng bao nhiêu ampe chạy qua thanh để lực từ Ampère đẩy thanh trượt thẳng đều dọc theo hai ray?</p>`,
        unit: 'A',
        acceptedAnswers: Array.from(new Set([ansStr, I.toFixed(1)])),
        tolerance: { value: I, relTol: 0.005, absTol: 0.02 },
        answerDisplay: ansStr,
        hintHtml: `Đổi khối lượng thanh sang kilôgam (<code>m = ${mKg} kg</code>): lực từ nằm ngang <code>F<sub>t</sub> = B · I · L</code> cân bằng với lực ma sát trượt <code>F<sub>ms</sub> = μ · m · g</code> khi thanh trượt đều.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi đơn vị chuẩn SI):</b> Khoảng cách giữa hai ray (chiều dài đoạn dòng điện chịu lực từ trong lòng ray) <code>L = ${rail.L.toFixed(2)} m</code>; cảm ứng từ thẳng đứng vuông góc với thanh (<code>α = 90° ⇒ sin 90° = 1</code>) có độ lớn <code>B = ${rail.B.toFixed(2)} T</code>; khối lượng thanh dẫn <code>m = ${mGram} g = ${mKg} kg</code>; hệ số ma sát trượt <code>μ = ${mu.toFixed(2)}</code>; <code>g = 10 m/s²</code>.</p><p><b>Bước 2 (Phân tích lực theo quy tắc bàn tay trái &amp; Điều kiện trượt đều):</b> Vì từ trường <code>B</code> thẳng đứng còn dòng điện <code>I</code> nằm ngang vuông góc với hai ray, quy tắc bàn tay trái cho lực từ Ampère <code>F<sub>t</sub> = B · I · L</code> hướng nằm ngang dọc theo ray. Theo phương thẳng đứng, phản lực của ray cân bằng trọng lực (<code>N = m · g</code>); theo phương ngang, thanh trượt thẳng đều (<code>a = 0</code>) khi <code>F<sub>t</sub> = F<sub>ms</sub> = μ · N = μ · m · g</code>.</p><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Lực ma sát trượt cần thắng là <code>F<sub>ms</sub> = ${mu.toFixed(2)} × ${mKg} × 10 = ${fAmp} N</code>, suy ra cường độ dòng điện:</p><div class="math-block">I = ${F('μ · m · g', 'B · L')} = ${F(`${mu.toFixed(2)} × ${mKg} × 10`, `${rail.B.toFixed(2)} × ${rail.L.toFixed(2)}`)} = ${F(`${fAmp}`, `${+(rail.B * rail.L).toFixed(2)}`)} = <b>${ansStr} A</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Cảnh báo bẫy):</b> Thứ nguyên <code>${F('N', 'T · m')} = ${F('N', '(N/(A·m)) · m')} = A</code> (chuẩn xác tuyệt đối). <i>Hai bẫy sai lầm thường gặp:</i> (1) quên đổi khối lượng từ gam (<code>${mGram} g</code>) sang kilôgam (<code>${mKg} kg</code>) làm kết quả sai gấp <code>1000</code> lần; (2) quên nhân hệ số ma sát trượt <code>μ = ${mu.toFixed(2)}</code>!</p>`
      };
    },

    206: function (rng) {
      rng = ensureRng(rng);
      const Rx = rng.pick([150, 200, 240, 300, 400, 450, 600]);
      const kv = rng.pick([3, 4, 5, 6]);
      const iUnitMa = rng.pick([5, 10, 15, 20]);
      const Rv = kv * Rx;
      const IxMa = kv * iUnitMa;
      const IvMa = iUnitMa;
      const IaMa = (kv + 1) * iUnitMa;
      const Uv = +((Rx * IxMa) / 1000).toFixed(2);
      const rApparent = +((Uv * 1000) / IaMa).toFixed(1);
      const ansStr = String(Rx);
      return {
        title: 'Khử Sai Số Hệ Thống Dòng Rẽ Trong Sơ Đồ Vôn Kế Mắc Trong (CĐ 206)',
        statementHtml: `<p>Để đo giá trị thực của một điện trở <code>Rₓ</code> bằng các dụng cụ đo thực tế (không lý tưởng), học sinh mắc mạch theo sơ đồ <b>vôn kế mắc trong</b> (Short Shunt): vôn kế có điện trở nội <code>R<sub>V</sub> = ${Rv} Ω</code> được mắc song song trực tiếp với hai đầu <code>Rₓ</code>, còn ampe kế được mắc nối tiếp ở mạch chính bên ngoài cụm song song đó. Khi cấp điện ổn định, vôn kế chỉ <code>U<sub>V</sub> = ${Uv} V</code> và ampe kế chỉ <code>I<sub>A</sub> = ${IaMa} mA</code>. Tính giá trị thực của điện trở <code>Rₓ</code> (theo đơn vị <code>Ω</code>).</p>`,
        unit: 'Ω',
        acceptedAnswers: [ansStr, `${Rx}.0`],
        tolerance: { value: Rx, relTol: 0.005, absTol: 0.5 },
        answerDisplay: ansStr,
        hintHtml: `Số chỉ ampe kế <code>I<sub>A</sub></code> gồm cả dòng điện rẽ qua vôn kế <code>I<sub>V</sub> = U<sub>V</sub> / R<sub>V</sub></code>; hãy trừ dòng rẽ để tìm dòng thực <code>Iₓ = I<sub>A</sub> − I<sub>V</sub></code> rồi tính <code>Rₓ = U<sub>V</sub> / Iₓ</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi chuẩn SI):</b> Điện áp đo trực tiếp giữa hai đầu cụm song song <code>{Rₓ ∥ R<sub>V</sub>}</code> là <code>Uₓ = U<sub>V</sub> = ${Uv} V</code>; dòng điện mạch chính qua ampe kế <code>I<sub>A</sub> = ${IaMa} mA = ${(IaMa / 1000).toFixed(3)} A</code>; điện trở nội của vôn kế <code>R<sub>V</sub> = ${Rv} Ω</code> (chú ý điện trở nội của ampe kế nằm ngoài cụm song song nên hoàn toàn không ảnh hưởng tới phép tính!).</p><p><b>Bước 2 (Phân tích dòng rẽ tại nút &amp; Công thức khử sai số hệ thống):</b> Tại nút rẽ trước cụm song song, định luật bảo toàn dòng điện Kirchhoff I cho <code>I<sub>A</sub> = Iₓ + I<sub>V</sub></code>, với dòng rẽ qua vôn kế là <code>I<sub>V</sub> = ${F('U<sub>V</sub>', 'R<sub>V</sub>')}</code>. Do đó dòng điện thực chạy qua <code>Rₓ</code> là <code>Iₓ = I<sub>A</sub> − ${F('U<sub>V</sub>', 'R<sub>V</sub>')}</code> và giá trị thực của điện trở là <code>Rₓ = ${F('U<sub>V</sub>', 'Iₓ')}</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Dòng điện rẽ qua vôn kế là <code>I<sub>V</sub> = ${F(`${Uv} V`, `${Rv} Ω`)} = ${(IvMa / 1000).toFixed(3)} A = ${IvMa} mA</code> ⇒ dòng thực qua điện trở mẫu là <code>Iₓ = ${IaMa} − ${IvMa} = ${IxMa} mA = ${(IxMa / 1000).toFixed(3)} A</code>:</p><div class="math-block">Rₓ = ${F('U<sub>V</sub>', `I<sub>A</sub> − ${F('U<sub>V</sub>', 'R<sub>V</sub>')}`)} = ${F(`${Uv}`, `${(IxMa / 1000).toFixed(3)}`)} = <b>${ansStr} Ω</b></div><p><b>Bước 4 (Kiểm chứng tổng trở song song &amp; Cảnh báo bẫy):</b> Điện trở tương đương của cụm song song là <code>${F(`${Rx} × ${Rv}`, `${Rx} + ${Rv}`)} = ${rApparent} Ω = ${F(`${Uv} V`, `${(IaMa / 1000).toFixed(3)} A`)}</code> (khớp 100%). <i>Bẫy sai số hệ thống kinh điển:</i> lấy thẳng tỉ số thô <code>${F('U<sub>V</sub>', 'I<sub>A</sub>')} = ${rApparent} Ω</code> (nhỏ hơn giá trị thật <code>${ansStr} Ω</code> do chưa trừ dòng rẽ qua vôn kế!), hoặc quên đổi <code>mA → 10<sup>−3</sup> A</code>!</p>`
      };
    },

    207: function (rng) {
      rng = ensureRng(rng);
      const ratioD = rng.pick([2, 3, 4]);
      const d2 = rng.pick([1.5, 2.0, 2.5, 3.0]);
      const d1 = +(d2 * ratioD).toFixed(1);
      const v1 = rng.pick([0.5, 0.6, 0.8, 1.0, 1.2]);
      const areaRatio = ratioD * ratioD;
      const v2 = +(v1 * areaRatio).toFixed(2);
      const qLitPerSec = +((Math.PI / 4) * (d1 * 1e-2) * (d1 * 1e-2) * v1 * 1000).toFixed(3);
      const ansStr = String(v2);
      return {
        title: 'Phương Trình Liên Tục Dòng Chảy Qua Ống Thu Hẹp (CĐ 207)',
        statementHtml: `<p>Nước là chất lỏng không nén được chảy ổn định lấp đầy một đường ống tròn nằm ngang thu hẹp dần từ đoạn ống rộng có đường kính trong <code>d₁ = ${d1} cm</code> (tốc độ dòng nước <code>v₁ = ${v1} m/s</code>) sang đoạn vòi phun hẹp có đường kính trong <code>d₂ = ${d2} cm</code>. Tính tốc độ dòng nước <code>v₂</code> tại đoạn vòi phun hẹp (theo đơn vị <code>m/s</code>).</p>`,
        unit: 'm/s',
        acceptedAnswers: Array.from(new Set([ansStr, v2.toFixed(1), v2.toFixed(2)])),
        tolerance: { value: v2, relTol: 0.005, absTol: 0.03 },
        answerDisplay: ansStr,
        hintHtml: `Tiết diện tròn tỉ lệ với bình phương đường kính <code>S = πd² / 4</code>, nên phương trình bảo toàn lưu lượng <code>S₁v₁ = S₂v₂</code> cho <code>v₂ = v₁ · (d₁ / d₂)²</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Tỉ số hình học tiết diện):</b> Đường kính trong hai đoạn ống tròn là <code>d₁ = ${d1} cm</code> và <code>d₂ = ${d2} cm</code> (tỉ số đường kính <code>${F('d₁', 'd₂')} = ${ratioD}</code>); tốc độ dòng chảy ở đoạn rộng <code>v₁ = ${v1} m/s</code>. Vì diện tích hình tròn là <code>S = ${F('π · d²', '4')}</code> nên tỉ số diện tích tiết diện bằng <b>bình phương</b> tỉ số đường kính: <code>${F('S₁', 'S₂')} = (${F('d₁', 'd₂')})² = ${ratioD}² = ${areaRatio}</code>.</p><p><b>Bước 2 (Thiết lập phương trình liên tục bảo toàn lưu lượng):</b> Với chất lỏng không nén được chảy dừng lấp đầy ống, thể tích nước đi qua mọi mặt cắt ngang trong một đơn vị thời gian phải bằng nhau: <code>Q = S₁ · v₁ = S₂ · v₂</code>.</p><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Rút tốc độ tại vòi hẹp <code>v₂</code> theo bình phương tỉ số đường kính rồi thay số:</p><div class="math-block">v₂ = v₁ · ${F('S₁', 'S₂')} = v₁ · (${F('d₁', 'd₂')})² = ${v1} × (${F(`${d1}`, `${d2}`)})² = ${v1} × ${areaRatio} = <b>${ansStr} m/s</b></div><p><b>Bước 4 (Kiểm chứng lưu lượng thể tích &amp; Bẫy cần tránh):</b> Lưu lượng thể tích ở cả hai tiết diện đều bằng <code>Q = ${F('π', '4')}d₁²v₁ = ${F('π', '4')}d₂²v₂ ≈ ${qLitPerSec} L/s</code> (khớp 100%; tránh bẫy cực kỳ phổ biến là quên bình phương tỉ số đường kính, tính nhầm <code>v₁ · ${F('d₁', 'd₂')} = ${+(v1 * ratioD).toFixed(2)} m/s</code>!).</p>`
      };
    },

    208: function (rng) {
      rng = ensureRng(rng);
      const vSound = 340;
      const cfg = rng.pick([
        { vs: 17, num: 20, den: 19, kList: [20, 25, 30, 35, 40] },
        { vs: 20, num: 17, den: 16, kList: [25, 30, 35, 40, 45, 50] },
        { vs: 34, num: 10, den: 9, kList: [50, 60, 70, 80, 90] },
        { vs: 40, num: 17, den: 15, kList: [30, 36, 40, 48, 50] }
      ]);
      const k = rng.pick(cfg.kList);
      const f0 = cfg.den * k;
      const fApp = cfg.num * k;
      const fRec = +((f0 * vSound) / (vSound + cfg.vs)).toFixed(1);
      const naiveObs = +((f0 * (vSound + cfg.vs)) / vSound).toFixed(1);
      const ansStr = String(fApp);
      return {
        title: 'Tần Số Âm Thu Được Khi Nguồn Âm Tiến Lại Gần — Hiệu Ứng Doppler (CĐ 208)',
        statementHtml: `<p>Một xe cứu thương phát ra tiếng còi có tần số riêng không đổi <code>f₀ = ${f0} Hz</code> đang chạy thẳng đều với tốc độ <code>v<sub>s</sub> = ${cfg.vs} m/s</code> tiến thẳng về phía một người quan sát đang đứng yên bên lề đường. Biết không khí đứng yên và tốc độ truyền âm trong không khí là <code>v = ${vSound} m/s</code>. Tính tần số âm <code>f'</code> mà người quan sát nghe được khi xe đang tiến lại gần (theo đơn vị <code>Hz</code>).</p>`,
        unit: 'Hz',
        acceptedAnswers: [ansStr, `${fApp}.0`],
        tolerance: { value: fApp, relTol: 0.004, absTol: 0.5 },
        answerDisplay: ansStr,
        hintHtml: `Khi nguồn âm chuyển động tiến về phía người nghe đứng yên, các mặt sóng phía trước đầu xe bị nén ngắn lại thành <code>λ' = (v − v<sub>s</sub>) / f₀</code>, nên tần số thu được là <code>f' = f₀ · v / (v − v<sub>s</sub>)</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI):</b> Tần số riêng của còi phát <code>f₀ = ${f0} Hz</code> (chu kỳ phát <code>T₀ = ${F('1', 'f₀')}</code>); tốc độ nguồn âm tiến lại gần <code>v<sub>s</sub> = ${cfg.vs} m/s</code>; tốc độ người quan sát <code>v<sub>o</sub> = 0 m/s</code>; tốc độ truyền âm trong không khí tĩnh <code>v = ${vSound} m/s</code>.</p><p><b>Bước 2 (Thiết lập bước sóng nén phía trước nguồn &amp; Công thức Doppler):</b> Trong một chu kỳ <code>T₀</code>, mặt sóng trước truyền đi đoạn <code>v · T₀</code> trong khi xe đuổi theo cùng chiều đoạn <code>v<sub>s</sub> · T₀</code>, làm khoảng cách giữa hai mặt sóng liên tiếp phía trước xe bị nén ngắn lại còn <code>λ' = (v − v<sub>s</sub>) · T₀ = ${F('v − v<sub>s</sub>', 'f₀')}</code>. Tần số các mặt sóng đập vào tai người đứng yên là <code>f' = ${F('v', "λ'")} = f₀ · ${F('v', 'v − v<sub>s</sub>')}</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Hiệu tốc độ ở mẫu số là <code>v − v<sub>s</sub> = ${vSound} − ${cfg.vs} = ${vSound - cfg.vs} m/s</code>:</p><div class="math-block">f' = f₀ · ${F('v', 'v − v<sub>s</sub>')} = ${f0} × ${F(`${vSound}`, `${vSound} − ${cfg.vs}`)} = ${f0} × ${F(`${cfg.num}`, `${cfg.den}`)} = <b>${ansStr} Hz</b></div><p><b>Bước 4 (Kiểm chứng vật lí &amp; Cảnh báo bẫy):</b> Vì nguồn tiến lại gần nên âm nghe cao hơn tần số gốc (<code>f' = ${ansStr} Hz &gt; f₀ = ${f0} Hz</code>). <i>Hai bẫy sai lầm phổ biến nhất:</i> (1) đặt nhầm dấu cộng ở mẫu số <code>${F('v', 'v + v<sub>s</sub>')}</code> ra <code>${fRec} Hz &lt; f₀</code> (đó là lúc xe đã vượt qua và chạy ra xa!); (2) dùng nhầm công thức của <i>người nghe chuyển động</i> <code>f₀ · ${F('v + v<sub>s</sub>', 'v')} ≈ ${naiveObs} Hz</code>!</p>`
      };
    },

    301: function (rng) {
      rng = ensureRng(rng);
      const pair = rng.pick([
        { m: 1, M: 3, v0: 8 },
        { m: 1, M: 4, v0: 10 },
        { m: 2, M: 3, v0: 10 },
        { m: 2, M: 6, v0: 8 },
        { m: 1, M: 2, v0: 6 }
      ]);
      const g = 10;
      const V = (pair.m * pair.v0) / (pair.m + pair.M);
      const hMax = +(((pair.M / (pair.m + pair.M)) * (pair.v0 * pair.v0)) / (2 * g)).toFixed(2);
      const kInit = 0.5 * pair.m * pair.v0 * pair.v0;
      const kCom = +(0.5 * (pair.m + pair.M) * V * V).toFixed(2);
      const uPot = +(pair.m * g * hMax).toFixed(2);
      return {
        title: 'Độ Cao Cực Đại Của Vật Nhỏ Leo Lên Nêm Di Động Nhẵn (CĐ 301)',
        statementHtml: `<p>Một vật nhỏ khối lượng <code>m = ${pair.m} kg</code> trượt trên mặt sàn ngang nhẵn với tốc độ <code>v₀ = ${pair.v0} m/s</code> tiến tới leo lên một chiếc nêm nhẵn khối lượng <code>M = ${pair.M} kg</code> đang đứng yên tự do trên sàn (mặt dốc nối êm với sàn và đủ cao). Lấy <code>g = 10 m/s²</code>. Tính độ cao cực đại <code>h<sub>max</sub></code> vật đạt được trên nêm (theo đơn vị m).</p>`,
        unit: 'm',
        acceptedAnswers: [String(hMax)],
        tolerance: { value: hMax, relTol: 0.008, absTol: 0.01 },
        answerDisplay: String(hMax),
        hintHtml: 'Tại đỉnh leo <code>h<sub>max</sub></code>, cả vật và nêm có cùng vận tốc ngang <code>V = mv₀ / (m + M)</code>; thay vào bảo toàn cơ năng <code>½mv₀² = ½(m + M)V² + mgh<sub>max</sub></code>.',
        solutionHtml: `<p><b>Bước 1 (Phân tích hệ cô lập ngang &amp; Dữ kiện chuẩn SI):</b> Vật nhỏ <code>m = ${pair.m} kg</code> có tốc độ đầu <code>v₀ = ${pair.v0} m/s</code>, nêm di động <code>M = ${pair.M} kg</code> đứng yên trên sàn ngang nhẵn, <code>g = 10 m/s²</code>. Hệ không chịu ngoại lực theo phương ngang và không có ma sát tiêu tán cơ năng.</p><p><b>Bước 2 (Bảo toàn động lượng ngang &amp; Bảo toàn cơ năng tại đỉnh leo):</b> Khi vật đạt độ cao cực đại <code>h<sub>max</sub></code> trên nêm, vận tốc tương đối của vật đối với nêm bằng <code>0</code> nên hai vật chuyển động ngang cùng vận tốc khối tâm <code>V = ${F('m · v₀', 'm + M')}</code>. Thế vào phương trình bảo toàn cơ năng <code>${F('1', '2')}m · v₀² = ${F('1', '2')}(m + M)V² + m · g · h<sub>max</sub></code>.</p><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Rút <code>m · g · h<sub>max</sub> = ${F('1', '2')}m · v₀² · (1 − ${F('m', 'm + M')}) = ${F('1', '2')}m · v₀² · ${F('M', 'm + M')}</code> rồi thay số:</p><div class="math-block">V = ${F(`${pair.m} × ${pair.v0}`, `${pair.m} + ${pair.M}`)} = ${ +V.toFixed(2) } m/s &nbsp;⇒&nbsp; h<sub>max</sub> = ${F('M', 'm + M')} · ${F('v₀²', '2g')} = ${F(`${pair.M}`, `${pair.m + pair.M}`)} × ${F(`${pair.v0}²`, '2 × 10')} = <b>${hMax} m</b></div><p><b>Bước 4 (Kiểm chứng cân bằng năng lượng):</b> Động năng đầu <code>K₀ = ${kInit} J</code> được tách thành động năng tịnh tiến chung của hệ tại đỉnh <code>K<sub>G</sub> = ${kCom} J</code> và thế năng trọng trường <code>U<sub>max</sub> = ${uPot} J</code> (<code>${kCom} + ${uPot} = ${kInit} J</code> khớp chính xác; tránh bẫy lấy <code>${F('v₀²', '2g')}</code> của nêm gắn cố định!).</p>`
      };
    },

    302: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { a: 2, b: 3, c: 1, d: 2 },
        { a: 1, b: 3, c: 1, d: 2 },
        { a: 2, b: 4, c: 1, d: 5 },
        { a: 1, b: 2, c: 1, d: 3 }
      ]);
      const p0v0 = rng.pick([100, 200, 300, 400]);
      const wWork = (cfg.d - cfg.c) * (cfg.b - cfg.a) * p0v0;
      const q12 = 1.5 * cfg.a * (cfg.d - cfg.c) * p0v0;
      const q23 = 2.5 * cfg.d * (cfg.b - cfg.a) * p0v0;
      const qIn = q12 + q23;
      const effPct = ((wWork / qIn) * 100).toFixed(1);
      return {
        title: 'Nhiệt Lượng Nhận Vào Trong Chu Trình Chữ Nhật p–V (CĐ 302)',
        statementHtml: `<p>Một lượng khí lý tưởng đơn nguyên tử (<code>i = 3</code>) thực hiện chu trình chữ nhật thuận chiều kim đồng hồ <code>1 → 2 → 3 → 4 → 1</code> trên giản đồ <code>p–V</code> giữa hai mức thể tích <code>V₁ = ${cfg.a}V₀</code>, <code>V₂ = ${cfg.b}V₀</code> và hai mức áp suất <code>p₁ = ${cfg.c}p₀</code>, <code>p₂ = ${cfg.d}p₀</code>. Cho biết <code>p₀V₀ = ${p0v0} J</code>. Tính tổng nhiệt lượng <code>Q<sub>nhận</sub></code> mà khối khí nhận vào từ nguồn nóng trong một chu trình (theo đơn vị J).</p>`,
        unit: 'J',
        acceptedAnswers: [String(qIn)],
        tolerance: { value: qIn, relTol: 0.005, absTol: 1 },
        answerDisplay: String(qIn),
        hintHtml: 'Trong chu trình chữ nhật chỉ có nhánh tăng áp đẳng tích ở <code>V₁</code> (<code>Q₁₂ = 1.5·V₁·Δp</code>) và nhánh dãn đẳng áp ở <code>p₂</code> (<code>Q₂₃ = 2.5·p₂·ΔV</code>) là nhận nhiệt dương!',
        solutionHtml: `<p><b>Bước 1 (Nhận diện các nhánh thu nhiệt &amp; tỏa nhiệt):</b> Với chu trình chữ nhật thuận chiều kim đồng hồ <code>1(${cfg.a}V₀, ${cfg.c}p₀) → 2(${cfg.a}V₀, ${cfg.d}p₀) → 3(${cfg.b}V₀, ${cfg.d}p₀) → 4(${cfg.b}V₀, ${cfg.c}p₀) → 1</code> của khí đơn nguyên tử (<code>C<sub>V</sub> = ${F('3', '2')}R</code>, <code>C<sub>p</sub> = ${F('5', '2')}R</code>), khí chỉ nhận nhiệt (<code>Q &gt; 0</code>) trên hai nhánh tăng nhiệt độ là đun đẳng tích <code>1 → 2</code> và dãn đẳng áp <code>2 → 3</code> (còn hai nhánh <code>3 → 4</code> và <code>4 → 1</code> tỏa nhiệt âm cho nguồn lạnh).</p><p><b>Bước 2 (Thiết lập công thức Nguyên lý I theo <code>p₀V₀</code>):</b> Dùng <code>n · R · ΔT = Δ(p · V)</code>, ta có <code>Q₁₂ = ΔU₁₂ = ${F('3', '2')}V₁(p₂ − p₁)</code> và <code>Q₂₃ = ΔU₂₃ + A₂₃ = ${F('5', '2')}p₂(V₂ − V₁)</code>.</p><p><b>Bước 3 (Thay số tường minh từng nhánh):</b> Với <code>p₀V₀ = ${p0v0} J</code>:</p><div class="math-block">Q₁₂ = 1.5 × ${cfg.a} × (${cfg.d} − ${cfg.c}) × ${p0v0} = ${q12} J, &nbsp;&nbsp; Q₂₃ = 2.5 × ${cfg.d} × (${cfg.b} − ${cfg.a}) × ${p0v0} = ${q23} J &nbsp;⇒&nbsp; Q<sub>nhận</sub> = ${q12} + ${q23} = <b>${qIn} J</b></div><p><b>Bước 4 (Kiểm chứng hiệu suất nhiệt động):</b> Công sinh ra trong chu trình là diện tích hình chữ nhật <code>A = (${cfg.d} − ${cfg.c})(${cfg.b} − ${cfg.a}) × ${p0v0} = ${wWork} J</code>, nhỏ hơn <code>Q<sub>nhận</sub> = ${qIn} J</code> (cho hiệu suất chu trình hợp lí <code>η = ${F(`${wWork}`, `${qIn}`)} ≈ ${effPct}% &lt; 100%</code>; tránh bẫy cộng nhầm cả nhiệt tỏa âm của nhánh <code>3 → 4 → 1</code> vào <code>Q<sub>nhận</sub></code>!).</p>`
      };
    },

    303: function (rng) {
      rng = ensureRng(rng);
      const caps = rng.pick([
        { c1: 20, c2: 20, cnt: 10 },
        { c1: 30, c2: 60, cnt: 20 },
        { c1: 60, c2: 30, cnt: 20 },
        { c1: 40, c2: 120, cnt: 30 },
        { c1: 120, c2: 40, cnt: 30 },
        { c1: 60, c2: 120, cnt: 40 },
        { c1: 120, c2: 60, cnt: 40 },
        { c1: 100, c2: 100, cnt: 50 }
      ]);
      const U0 = rng.pick([60, 120, 180, 240, 300]);
      const cSum = caps.c1 + caps.c2;
      const q0Mc = +((caps.c1 * U0) / 1000).toFixed(2);
      const uFinal = (caps.c1 * U0) / cSum;
      const wInitMj = (0.5 * caps.c1 * U0 * U0) / 1000;
      const wFinalMj = (0.5 * cSum * uFinal * uFinal) / 1000;
      const dWMj = (0.5 * caps.cnt * U0 * U0) / 1000;
      const ansStr = String(dWMj);
      return {
        title: 'Bảo Toàn Điện Tích & Năng Lượng Tiêu Tán Khi Đóng Khóa Ghép Hai Tụ Điện (CĐ 303)',
        statementHtml: `<p>Một tụ điện phẳng có điện dung <code>C₁ = ${caps.c1} μF</code> được tích điện đến hiệu điện thế <code>U₀ = ${U0} V</code> rồi ngắt hoàn toàn khỏi nguồn điện. Sau đó, người ta đóng khóa <code>K</code> nối song song tụ <code>C₁</code> với một tụ điện thứ hai <code>C₂ = ${caps.c2} μF</code> ban đầu chưa tích điện qua các dây dẫn có điện trở nhỏ hữu hạn. Tính tổng năng lượng điện trường đã chuyển hóa thành nhiệt lượng và bức xạ (độ hụt năng lượng <code>ΔW</code>) trong mạch kể từ lúc đóng khóa đến khi hệ đạt cân bằng tĩnh điện ổn định (theo đơn vị <code>mJ</code>).</p>`,
        unit: 'mJ',
        acceptedAnswers: [ansStr, `${dWMj}.0`],
        tolerance: { value: dWMj, relTol: 0.005, absTol: 0.2 },
        answerDisplay: ansStr,
        hintHtml: `Áp dụng định luật bảo toàn điện tích <code>(C₁ + C₂)·U' = C₁·U₀</code> để tìm hiệu điện thế chung <code>U'</code>, từ đó suy ra năng lượng tiêu tán <code>ΔW = ½C₁U₀² − ½(C₁ + C₂)U'² = ½ · [C₁C₂ / (C₁ + C₂)] · U₀²</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi chuẩn SI):</b> Điện dung hai tụ <code>C₁ = ${caps.c1} μF = ${caps.c1} × 10<sup>−6</sup> F</code>, <code>C₂ = ${caps.c2} μF = ${caps.c2} × 10<sup>−6</sup> F</code> (tổng điện dung ghép song song <code>C₁ + C₂ = ${cSum} μF</code>); hiệu điện thế đầu của tụ 1 là <code>U₀ = ${U0} V</code>, của tụ 2 là <code>0 V</code>; điện tích ban đầu của hệ cô lập là <code>Q₀ = C₁ · U₀ = ${q0Mc} mC</code>.</p><p><b>Bước 2 (Bảo toàn điện tích trên hệ cô lập &amp; Định lý năng lượng rút gọn):</b> Sau khi đóng khóa và dòng quá độ tắt hẳn, hai tụ có cùng hiệu điện thế cân bằng <code>U'</code>. Theo định luật bảo toàn điện tích: <code>(C₁ + C₂) · U' = C₁ · U₀ ⇒ U' = ${F('C₁', 'C₁ + C₂')} · U₀ = ${uFinal} V</code>. Độ giảm năng lượng tĩnh điện chuyển hóa thành nhiệt Joule trên dây dẫn không phụ thuộc giá trị điện trở dây và bằng đúng công thức điện dung rút gọn:</p><div class="math-block">ΔW = W<sub>đầu</sub> − W<sub>cuối</sub> = ${F('1', '2')}C₁U₀² − ${F('1', '2')}(C₁ + C₂)U'² = ${F('1', '2')} · ${F('C₁ · C₂', 'C₁ + C₂')} · U₀²</div><p><b>Bước 3 (Thay số tường minh &amp; Đổi sang miligiuyn):</b> Với điện dung rút gọn <code>C<sub>nt</sub> = ${F(`${caps.c1} × ${caps.c2}`, `${caps.c1} + ${caps.c2}`)} = ${caps.cnt} μF = ${caps.cnt} × 10<sup>−6</sup> F</code> (và <code>1 J = 1000 mJ</code>):</p><div class="math-block">ΔW = ${F('1', '2')} × (${caps.cnt} × 10<sup>−6</sup>) × ${U0}² = ${(dWMj / 1000).toFixed(3)} J = <b>${ansStr} mJ</b></div><p><b>Bước 4 (Kiểm chứng trừ trực tiếp hai trạng thái &amp; Cảnh báo bẫy):</b> Năng lượng ban đầu <code>W<sub>đầu</sub> = ${F('1', '2')} × ${caps.c1} × 10<sup>−6</sup> × ${U0}² = ${wInitMj} mJ</code>; năng lượng cuối <code>W<sub>cuối</sub> = ${F('1', '2')} × ${cSum} × 10<sup>−6</sup> × ${uFinal}² = ${wFinalMj} mJ</code> ⇒ <code>W<sub>đầu</sub> − W<sub>cuối</sub> = ${wInitMj} − ${wFinalMj} = ${ansStr} mJ</code> (khớp 100%!). <i>Bẫy cần tránh:</i> ngộ nhận dây dẫn điện trở rất nhỏ thì năng lượng điện trường bảo toàn (<code>ΔW = 0</code>), hoặc nhầm lẫn giữ nguyên <code>U' = U₀</code>!</p>`
      };
    },

    304: function (rng) {
      rng = ensureRng(rng);
      const setup = rng.pick([
        { a: 0.50, D: 1.50, lam: 0.50 },
        { a: 0.50, D: 2.00, lam: 0.60 },
        { a: 0.80, D: 1.60, lam: 0.40 },
        { a: 0.80, D: 2.00, lam: 0.64 },
        { a: 1.00, D: 1.50, lam: 0.60 },
        { a: 1.00, D: 2.00, lam: 0.50 },
        { a: 1.00, D: 2.00, lam: 0.60 },
        { a: 1.20, D: 1.80, lam: 0.60 },
        { a: 1.20, D: 2.40, lam: 0.55 },
        { a: 1.50, D: 2.25, lam: 0.60 }
      ]);
      const ks = rng.pick([2, 3, 4, 5]);
      const mt = rng.pick([2, 3, 4, 5]);
      const iMm = +((setup.lam * setup.D) / setup.a).toFixed(2);
      const xs = +(ks * iMm).toFixed(2);
      const xtAbs = +((mt - 0.5) * iMm).toFixed(2);
      const dx = +((ks + mt - 0.5) * iMm).toFixed(2);
      const wrongSameSide = +(Math.abs(xs - xtAbs)).toFixed(2);
      const wrongIntDark = +((ks + mt) * iMm).toFixed(2);
      const ansStr = String(dx);
      return {
        title: 'Định Vị Khoảng Cách Vân Sáng – Vân Tối Khác Phía Trong Giao Thoa Young (CĐ 304)',
        statementHtml: `<p>Trong thí nghiệm Young về giao thoa ánh sáng đơn sắc, hai khe hẹp song song cách nhau <code>a = ${setup.a.toFixed(2)} mm</code>, khoảng cách từ mặt phẳng chứa hai khe đến màn quan sát là <code>D = ${setup.D.toFixed(2)} m</code> và bước sóng ánh sáng chiếu tới là <code>λ = ${setup.lam.toFixed(2)} μm</code>. Trên màn quan sát, xét vân sáng bậc <code>${ks}</code> và vân tối thứ <code>${mt}</code> (tính từ vân sáng trung tâm <code>O</code>) nằm ở <b>hai phía đối diện nhau</b> qua vân sáng trung tâm. Tính khoảng cách <code>Δx</code> giữa hai vân đó (theo đơn vị <code>mm</code>).</p>`,
        unit: 'mm',
        acceptedAnswers: Array.from(new Set([ansStr, dx.toFixed(1), dx.toFixed(2)])),
        tolerance: { value: dx, relTol: 0.005, absTol: 0.02 },
        answerDisplay: ansStr,
        hintHtml: `Tính khoảng vân <code>i = λD / a</code> (đơn vị <code>mm</code>); vân sáng bậc <code>${ks}</code> ở tọa độ <code>+${ks}i</code> còn vân tối thứ <code>${mt}</code> ở phía đối diện có tọa độ <code>−(${mt} − 0.5)i</code>!`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi đơn vị chuẩn SI):</b> Khoảng cách hai khe <code>a = ${setup.a.toFixed(2)} mm = ${setup.a.toFixed(2)} × 10<sup>−3</sup> m</code>; khoảng cách tới màn <code>D = ${setup.D.toFixed(2)} m</code>; bước sóng <code>λ = ${setup.lam.toFixed(2)} μm = ${setup.lam.toFixed(2)} × 10<sup>−6</sup> m</code>. Chọn trục tọa độ <code>Ox</code> trên màn vuông góc với các vân giao thoa, gốc <code>O (x = 0)</code> tại vân sáng trung tâm.</p><p><b>Bước 2 (Công thức khoảng vân &amp; Tọa độ vân sáng – vân tối ngược phía):</b> Khoảng vân giao thoa là <code>i = ${F('λ · D', 'a')}</code>. Chọn chiều dương về phía vân sáng bậc <code>${ks}</code> thì tọa độ của nó là <code>x<sub>s${ks}</sub> = +${ks} · i</code>. Vân tối thứ <code>${mt}</code> kể từ tâm <code>O</code> về phía âm ứng với hiệu quang lộ bán nguyên <code>−(${mt} − ${F('1', '2')})λ</code>, có tọa độ <code>x<sub>t${mt}</sub> = −(${mt - 0.5}) · i</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Khoảng vân <code>i = ${F(`${setup.lam.toFixed(2)} × 10<sup>−6</sup> × ${setup.D.toFixed(2)}`, `${setup.a.toFixed(2)} × 10<sup>−3</sup>`)} = ${iMm.toFixed(2)} × 10<sup>−3</sup> m = ${iMm} mm</code>, suy ra khoảng cách giữa hai vân khác phía:</p><div class="math-block">Δx = x<sub>s${ks}</sub> − x<sub>t${mt}</sub> = (${ks} + ${mt - 0.5}) · i = ${ks + mt - 0.5} × ${iMm} = <b>${ansStr} mm</b></div><p><b>Bước 4 (Kiểm chứng từng tọa độ &amp; Cảnh báo bẫy):</b> Vân sáng bậc <code>${ks}</code> cách tâm <code>O</code> đoạn <code>${xs} mm</code> và vân tối thứ <code>${mt}</code> cách tâm <code>O</code> về phía bên kia đoạn <code>${xtAbs} mm</code> ⇒ tổng khoảng cách <code>${xs} + ${xtAbs} = ${ansStr} mm</code>. <i>Hai bẫy sai lầm phổ biến nhất:</i> (1) gán sai tọa độ vân tối thứ <code>${mt}</code> thành <code>−${mt}i</code> ra <code>${wrongIntDark} mm</code> (quên trừ <code>0.5i</code>!); (2) lấy hiệu <code>|${xs} − ${xtAbs}| = ${wrongSameSide} mm</code> của trường hợp hai vân nằm <i>cùng một phía</i> so với vân trung tâm!</p>`
      };
    },

    305: function (rng) {
      rng = ensureRng(rng);
      const sys = rng.pick([
        { k: 40, m: 0.20 },
        { k: 40, m: 0.40 },
        { k: 50, m: 0.20 },
        { k: 50, m: 0.40 },
        { k: 80, m: 0.40 },
        { k: 100, m: 0.40 },
        { k: 100, m: 0.50 },
        { k: 100, m: 0.80 },
        { k: 120, m: 0.60 },
        { k: 150, m: 0.60 },
        { k: 200, m: 0.80 },
        { k: 200, m: 1.00 }
      ]);
      const Acm = rng.pick([6, 8, 10, 12, 15]);
      const Am = +(Acm / 100).toFixed(2);
      const dl0m = +((sys.m * 10) / sys.k).toFixed(2);
      const dl0cm = Math.round(dl0m * 100);
      const fRestMax = +(sys.k * Am).toFixed(2);
      const fElMax = +(sys.k * (dl0m + Am)).toFixed(2);
      const fElMin = Acm >= dl0cm ? 0 : +(sys.k * (dl0m - Am)).toFixed(2);
      const ansStr = String(fElMax);
      return {
        title: 'Lực Đàn Hồi Cực Đại Của Con Lắc Lò Xo Treo Thẳng Đứng (CĐ 305)',
        statementHtml: `<p>Một con lắc lò xo treo thẳng đứng gồm lò xo nhẹ có độ cứng <code>k = ${sys.k} N/m</code>, đầu trên gắn cố định, đầu dưới treo vật nhỏ có khối lượng <code>m = ${sys.m.toFixed(2)} kg</code>. Lấy gia tốc trọng trường <code>g = 10 m/s²</code>. Kích thích cho vật dao động điều hòa theo phương thẳng đứng quanh vị trí cân bằng với biên độ <code>A = ${Acm} cm</code>. Tính độ lớn cực đại của <b>lực đàn hồi</b> <code>F<sub>đh,max</sub></code> do lò xo tác dụng vào điểm treo trong quá trình dao động (theo đơn vị <code>N</code>).</p>`,
        unit: 'N',
        acceptedAnswers: Array.from(new Set([ansStr, fElMax.toFixed(1)])),
        tolerance: { value: fElMax, relTol: 0.005, absTol: 0.05 },
        answerDisplay: ansStr,
        hintHtml: `Ở con lắc lò xo thẳng đứng, tại vị trí cân bằng lò xo đã dãn sẵn <code>Δl₀ = mg / k</code>; do đó độ biến dạng cực đại ở biên dưới là <code>Δl<sub>max</sub> = Δl₀ + A</code> và <code>F<sub>đh,max</sub> = k·(Δl₀ + A)</code> (khác với lực kéo về cực đại <code>kA</code>!).`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi đơn vị chuẩn SI):</b> Độ cứng lò xo <code>k = ${sys.k} N/m</code>, khối lượng vật nặng <code>m = ${sys.m.toFixed(2)} kg</code>, gia tốc trọng trường <code>g = 10 m/s²</code>, biên độ dao động <code>A = ${Acm} cm = ${Am.toFixed(2)} m</code>.</p><p><b>Bước 2 (Phân biệt độ dãn tĩnh tại VTCB và lực đàn hồi cực đại):</b> Khi vật nằm tại vị trí cân bằng <code>O</code>, lực đàn hồi cân bằng với trọng lực nên lò xo đã dãn sẵn một đoạn tĩnh <code>Δl₀ = ${F('m · g', 'k')} = ${F(`${sys.m.toFixed(2)} × 10`, `${sys.k}`)} = ${dl0m.toFixed(2)} m</code> (<code>${dl0cm} cm</code>). Khi vật xuống tới vị trí biên dưới cùng, tổng độ dãn của lò xo so với chiều dài tự nhiên đạt cực đại <code>Δl<sub>max</sub> = Δl₀ + A</code>, sinh ra lực đàn hồi cực đại <code>F<sub>đh,max</sub> = k · (Δl₀ + A) = m · g + k · A</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Thay các đại lượng chuẩn SI vào biểu thức lực đàn hồi cực đại:</p><div class="math-block">F<sub>đh,max</sub> = k · (Δl₀ + A) = ${sys.k} × (${dl0m.toFixed(2)} + ${Am.toFixed(2)}) = ${sys.k} × ${(dl0m + Am).toFixed(2)} = <b>${ansStr} N</b></div><p><b>Bước 4 (Kiểm chứng so sánh lực kéo về &amp; Cảnh báo bẫy):</b> Trọng lượng vật <code>m · g = ${+(sys.m * 10).toFixed(1)} N</code> cộng với lực kéo về cực đại <code>F<sub>kv,max</sub> = k · A = ${fRestMax} N</code> cho đúng <code>F<sub>đh,max</sub> = ${ansStr} N</code> (trong khi lực đàn hồi cực tiểu trong bài này là <code>F<sub>đh,min</sub> = ${fElMin} N</code> ${Acm >= dl0cm ? 'vì <code>A ≥ Δl₀</code> nên lò xo đi qua vị trí tự nhiên!' : 'tại biên trên vì <code>A &lt; Δl₀</code>'}). <i>Bẫy sai lầm kinh điển nhất:</i> đánh đồng lực đàn hồi cực đại với hợp lực kéo về cực đại <code>k · A = ${fRestMax} N</code> của con lắc lò xo nằm ngang!</p>`
      };
    },

    306: function (rng) {
      rng = ensureRng(rng);
      const group = rng.pick([
        {
          L: 100.0, dLList: [0.2, 0.4, 0.5],
          timeList: [
            { N: 20, t: 40.0, dt: 0.1 }, { N: 20, t: 40.0, dt: 0.2 }, { N: 20, t: 40.0, dt: 0.3 },
            { N: 25, t: 50.0, dt: 0.1 }, { N: 25, t: 50.0, dt: 0.2 }, { N: 25, t: 50.0, dt: 0.3 },
            { N: 50, t: 100.0, dt: 0.2 }, { N: 50, t: 100.0, dt: 0.3 }, { N: 50, t: 100.0, dt: 0.4 }
          ]
        },
        {
          L: 64.0, dLList: [0.16, 0.32],
          timeList: [
            { N: 25, t: 40.0, dt: 0.1 }, { N: 25, t: 40.0, dt: 0.2 },
            { N: 50, t: 80.0, dt: 0.2 }, { N: 50, t: 80.0, dt: 0.4 }
          ]
        },
        {
          L: 81.0, dLList: [0.81],
          timeList: [
            { N: 50, t: 90.0, dt: 0.18 }, { N: 50, t: 90.0, dt: 0.27 }, { N: 50, t: 90.0, dt: 0.45 }
          ]
        },
        {
          L: 144.0, dLList: [0.72],
          timeList: [
            { N: 25, t: 60.0, dt: 0.15 }, { N: 25, t: 60.0, dt: 0.30 }
          ]
        }
      ]);
      const dL = rng.pick(group.dLList);
      const tm = rng.pick(group.timeList);
      const relLPct = +((dL / group.L) * 100).toFixed(2);
      const relTPct = +((tm.dt / tm.t) * 100).toFixed(2);
      const relGPct = +(relLPct + 2 * relTPct).toFixed(2);
      const Tmean = +(tm.t / tm.N).toFixed(2);
      const gMean = +((4 * 9.87 * (group.L / 100)) / (Tmean * Tmean)).toFixed(2);
      const naiveNo2 = +(relLPct + relTPct).toFixed(2);
      const ansStr = String(relGPct);
      return {
        title: 'Quy Tắc Truyền Sai Số Tỉ Đối Cực Đại Trong Phép Đo g Bằng Con Lắc Đơn (CĐ 306)',
        statementHtml: `<p>Trong bài thực nghiệm xác định gia tốc trọng trường theo công thức <code>g = 4π²L / T²</code> bằng con lắc đơn dao động nhỏ, học sinh đo chiều dài hiệu dụng của con lắc được <code>L = ${group.L.toFixed(1)} ± ${dL} cm</code> và dùng đồng hồ bấm giây đo thời gian thực hiện <code>N = ${tm.N}</code> dao động toàn phần liên tiếp được <code>t = ${tm.t.toFixed(1)} ± ${tm.dt} s</code>. Bỏ qua sai số của hằng số <code>π</code>. Tính sai số tỉ đối cực đại <code>δg = (Δg / g<sub>tb</sub>) × 100%</code> của phép đo gián tiếp gia tốc trọng trường (theo đơn vị <code>%</code>).</p>`,
        unit: '%',
        acceptedAnswers: Array.from(new Set([ansStr, relGPct.toFixed(1), relGPct.toFixed(2)])),
        tolerance: { value: relGPct, relTol: 0.005, absTol: 0.01 },
        answerDisplay: ansStr,
        hintHtml: `Chu kỳ <code>T = t / N</code> có sai số tỉ đối <code>δT = ΔT / T = Δt / t</code>; lấy vi phân lôgarit <code>g = 4π²L / T²</code> và cộng trị tuyệt đối các sai số thành phần thu được <code>δg = δL + 2·δT</code>!`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện đo lường &amp; Chu kỳ trung bình chuẩn SI):</b> Chiều dài hiệu dụng trung bình <code>L<sub>tb</sub> = ${(group.L / 100).toFixed(2)} m</code> (<code>${group.L.toFixed(1)} cm</code>, sai số tuyệt đối <code>ΔL = ${dL} cm</code>); chu kỳ trung bình của một dao động <code>T<sub>tb</sub> = ${F('t<sub>tb</sub>', 'N')} = ${F(`${tm.t.toFixed(1)}`, `${tm.N}`)} = ${Tmean.toFixed(2)} s</code> (ứng với giá trị trung bình thực nghiệm hợp lí <code>g<sub>tb</sub> ≈ ${gMean} m/s²</code>).</p><p><b>Bước 2 (Thiết lập công thức truyền sai số tỉ đối bằng vi phân lôgarit):</b> Vì <code>T = ${F('t', 'N')}</code> với số đếm nguyên <code>N = ${tm.N}</code> chính xác nên <code>δT = ${F('ΔT', 'T<sub>tb</sub>')} = ${F('Δt / N', 't<sub>tb</sub> / N')} = ${F('Δt', 't<sub>tb</sub>')}</code>. Lấy lôgarit tự nhiên hai vế <code>ln g = ln(4π²) + ln L − 2 ln T</code>, vi phân rồi lấy tổng trị tuyệt đối cực đại (vì sai số ngẫu nhiên <code>ΔL</code> và <code>ΔT</code> có thể lệch ngược dấu nhau làm sai số <code>g</code> cộng hưởng lớn nhất!):</p><div class="math-block">δg = ${F('Δg', 'g<sub>tb</sub>')} = ${F('ΔL', 'L<sub>tb</sub>')} + 2 · ${F('ΔT', 'T<sub>tb</sub>')} = ${F('ΔL', 'L<sub>tb</sub>')} + 2 · ${F('Δt', 't<sub>tb</sub>')}</div><p><b>Bước 3 (Thay số tường minh sang phần trăm):</b> Ta có <code>δL = ${F(`${dL}`, `${group.L.toFixed(1)}`)} × 100% = ${relLPct}%</code> và <code>δT = ${F(`${tm.dt}`, `${tm.t.toFixed(1)}`)} × 100% = ${relTPct}%</code>:</p><div class="math-block">δg = ${relLPct}% + 2 × ${relTPct}% = <b>${ansStr}%</b></div><p><b>Bước 4 (Kiểm chứng ý nghĩa thực nghiệm &amp; Ba bẫy kinh điển):</b> Việc bấm gộp <code>N = ${tm.N}</code> chu kỳ đã giúp hạ nhỏ <code>δT = ${relTPct}%</code> dù <code>δT</code> bị nhân hệ số <code>2</code> trong công thức! <i>Ba bẫy sai lầm phải tuyệt đối tránh:</i> (1) quên nhân hệ số mũ <code>2</code> trước <code>δT</code> ra <code>${naiveNo2}%</code>; (2) thấy <code>T²</code> nằm dưới mẫu số nên viết nhầm dấu trừ <code>|δL − 2δT|</code>; (3) đem chia thêm <code>δT</code> cho <code>N = ${tm.N}</code> một lần nữa!</p>`
      };
    },

    307: function (rng) {
      rng = ensureRng(rng);
      const curve = rng.pick([
        { tanStr: '0.50', tanVal: 0.5, muStr: '1/3', muVal: 1 / 3, Knum: 1, Kden: 1, rList: [40, 90, 160, 250] },
        { tanStr: '0.25', tanVal: 0.25, muStr: '0.60', muVal: 0.6, Knum: 1, Kden: 1, rList: [40, 90, 160, 250] },
        { tanStr: '0.50', tanVal: 0.5, muStr: '0.50', muVal: 0.5, Knum: 4, Kden: 3, rList: [30, 120, 270] },
        { tanStr: '0.25', tanVal: 0.25, muStr: '0.25', muVal: 0.25, Knum: 8, Kden: 15, rList: [75, 108, 192, 300] },
        { tanStr: '0.20', tanVal: 0.2, muStr: '0.20', muVal: 0.2, Knum: 5, Kden: 12, rList: [54, 96, 150, 216] },
        { tanStr: '0.20', tanVal: 0.2, muStr: '1/3', muVal: 1 / 3, Knum: 4, Kden: 7, rList: [70, 280] }
      ]);
      const R = rng.pick(curve.rList);
      const g = 10;
      const vSq = Math.round((g * R * curve.Knum) / curve.Kden);
      const vMax = Math.round(Math.sqrt(vSq));
      const vIdeal = +(Math.sqrt(g * R * curve.tanVal)).toFixed(1);
      const vNaive = +(Math.sqrt(g * R * (curve.tanVal + curve.muVal))).toFixed(1);
      const ansStr = String(vMax);
      return {
        title: 'Tốc Độ Giới Hạn Cực Đại Qua Khúc Cua Mặt Đường Nghiêng Có Ma Sát (CĐ 307)',
        statementHtml: `<p>Một đoạn đường đua ô tô uốn theo cung tròn nằm ngang có bán kính <code>R = ${R} m</code>; mặt đường được thiết kế nghiêng góc <code>θ</code> hướng thấp vào phía tâm quỹ đạo với <code>tan θ = ${curve.tanStr}</code>. Hệ số ma sát nghỉ cực đại giữa lốp xe và mặt đường là <code>μ = ${curve.muStr}</code>. Coi ô tô như chất điểm chuyển động tròn đều trong mặt phẳng nằm ngang và lấy <code>g = 10 m/s²</code>. Tính tốc độ tối đa <code>v<sub>max</sub></code> để ô tô qua khúc cua an toàn mà không bị trượt văng ra ngoài (theo đơn vị <code>m/s</code>).</p>`,
        unit: 'm/s',
        acceptedAnswers: [ansStr, `${vMax}.0`],
        tolerance: { value: vMax, relTol: 0.005, absTol: 0.1 },
        answerDisplay: ansStr,
        hintHtml: `Ở ngưỡng sắp trượt văng lên phía ngoài dốc, lực ma sát nghỉ cực đại <code>f<sub>ms</sub> = μN</code> hướng dọc xuống mặt nghiêng; chiếu phương trình vectơ <code><b>N</b> + <b>f</b><sub>ms</sub> + m·<b>g</b> = m·<b>a</b><sub>ht</sub></code> lên phương thẳng đứng và phương ngang hướng tâm (tâm tròn nằm trên mặt phẳng ngang chứ không nằm dọc mặt dốc!).`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Chọn hệ trục tọa độ quán tính chuẩn SI):</b> Bán kính cung tròn ngang <code>R = ${R} m</code>, độ dốc mặt đường <code>tan θ = ${curve.tanStr}</code>, hệ số ma sát nghỉ <code>μ = ${curve.muStr}</code>, <code>g = 10 m/s²</code>. Chọn trục <code>Oy</code> thẳng đứng hướng lên và trục <code>Ox</code> <b>nằm ngang hướng vào tâm quỹ đạo tròn</b> (vì quỹ đạo xe là đường tròn nằm trong mặt phẳng ngang!).</p><p><b>Bước 2 (Chiếu phương trình Newton II ở ngưỡng trượt văng ra ngoài):</b> Khi xe chạy ở tốc độ cực đại <code>v<sub>max</sub></code>, xe có xu hướng trượt văng lên phía mép ngoài nên lực ma sát nghỉ đạt cực đại <code>f<sub>ms,max</sub> = μ · N</code> hướng xiên xuống dọc mặt dốc nghiêng. Chiếu các lực lên hai trục <code>Oy</code> (<code>a<sub>y</sub> = 0</code>) và <code>Ox</code> (<code>a<sub>x</sub> = ${F('v<sub>max</sub>²', 'R')}</code>): <code>N(cos θ − μ · sin θ) = m · g</code> và <code>N(sin θ + μ · cos θ) = ${F('m · v<sub>max</sub>²', 'R')}</code>. Chia vế theo vế rồi chia cả tử lẫn mẫu cho <code>cos θ</code>:</p><div class="math-block">${F('v<sub>max</sub>²', 'g · R')} = ${F('tan θ + μ', '1 − μ · tan θ')} = ${F(`${curve.tanStr} + ${curve.muStr}`, `1 − (${curve.muStr}) × ${curve.tanStr}`)} = ${F(`${curve.Knum}`, `${curve.Kden}`)}</div><p><b>Bước 3 (Thay số tường minh &amp; Khai căn):</b> Thế <code>g = 10 m/s²</code> và <code>R = ${R} m</code> vào biểu thức <code>v<sub>max</sub></code>:</p><div class="math-block">v<sub>max</sub> = √(g · R · ${F(`${curve.Knum}`, `${curve.Kden}`)}) = √(10 × ${R} × ${F(`${curve.Knum}`, `${curve.Kden}`)}) = √${vSq} = <b>${ansStr} m/s</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Cảnh báo bẫy hệ trục):</b> Thứ nguyên <code>√[(m/s²) · m] = m/s</code> (đúng) và <code>v<sub>max</sub> = ${ansStr} m/s &gt; v<sub>0</sub> = √(gR tan θ) ≈ ${vIdeal} m/s</code> (tốc độ thiết kế không cần ma sát). <i>Bẫy sai lầm phổ biến nhất:</i> chiếu lực dọc theo mặt phẳng nghiêng như bài toán vật trượt trên nêm tĩnh (ngộ nhận <code>N = mg cos θ</code>, dẫn tới công thức thiếu mẫu số <code>√[gR(tan θ + μ)] ≈ ${vNaive} m/s</code> sai bản chất vì phản lực <code>N</code> còn phải gánh thành phần gia tốc hướng tâm ngang!).</p>`
      };
    },

    308: function (rng) {
      rng = ensureRng(rng);
      const plate = rng.pick([
        { n21: 1.25, dMm: 0.40 },
        { n21: 2.50, dMm: 0.40 },
        { n21: 2.50, dMm: 0.50 },
        { n21: 2.50, dMm: 0.80 }
      ]);
      const ImA = rng.pick([32, 40, 64, 80]);
      const B = rng.pick([0.50, 0.80, 1.00, 1.20]);
      const denom = +(160 * plate.n21 * plate.dMm).toFixed(2);
      const uHmV = +((1000 * ImA * B) / denom).toFixed(2);
      const ansStr = String(uHmV);
      return {
        title: 'Hiệu Điện Thế Cảm Biến Từ Trường Hall Bán Dẫn (CĐ 308)',
        statementHtml: `<p>Một bản cảm biến Hall bằng bán dẫn hình hộp chữ nhật mỏng có bề dày theo phương từ trường là <code>d = ${plate.dMm.toFixed(2)} mm</code> được đặt vuông góc với từ trường đều có cảm ứng từ <code>B = ${B.toFixed(2)} T</code>. Cho dòng điện không đổi <code>I = ${ImA} mA</code> chạy dọc theo chiều dài bản. Biết mật độ hạt tải điện tự do trong bán dẫn là <code>n = ${plate.n21.toFixed(2)} × 10²¹ m⁻³</code> và độ lớn điện tích mỗi hạt tải là <code>e = 1.60 × 10⁻¹⁹ C</code>. Tính độ lớn hiệu điện thế Hall <code>U<sub>H</sub></code> ổn định giữa hai mép bên của bản (theo đơn vị <code>mV</code>).</p>`,
        unit: 'mV',
        acceptedAnswers: Array.from(new Set([ansStr, uHmV.toFixed(1)])),
        tolerance: { value: uHmV, relTol: 0.005, absTol: 0.3 },
        answerDisplay: ansStr,
        hintHtml: `Chiều rộng <code>b</code> tự giản ước khỏi <code>I = n·e·(b·d)·v<sub>d</sub></code> và <code>U<sub>H</sub> = v<sub>d</sub>·B·b</code>, cho công thức chuẩn <code>U<sub>H</sub> = (I · B) / (n · e · d)</code> (đổi kết quả sang <code>mV</code>).`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Dòng điện <code>I = ${ImA} mA = ${ImA} × 10<sup>−3</sup> A</code>; bề dày dọc theo đường sức từ <code>d = ${plate.dMm.toFixed(2)} mm = ${plate.dMm.toFixed(2)} × 10<sup>−3</sup> m</code>; cảm ứng từ <code>B = ${B.toFixed(2)} T</code>; mật độ điện tích hạt tải tự do <code>n · e = (${plate.n21.toFixed(2)} × 10<sup>21</sup>) × (1.60 × 10<sup>−19</sup>) = ${+(160 * plate.n21).toFixed(1)} C/m³</code>.</p><p><b>Bước 2 (Thiết lập cân bằng lực Lorentz – Điện trường ngang Hall):</b> Gọi <code>b</code> là bề rộng bản bán dẫn (tiết diện dòng điện <code>S = b · d</code>), vận tốc trôi trung bình của hạt tải là <code>v<sub>d</sub> = ${F('I', 'n · e · b · d')}</code>. Khi trạng thái dừng xác lập, lực điện trường ngang cân bằng với lực từ Lorentz: <code>e · E<sub>H</sub> = e · ${F('U<sub>H</sub>', 'b')} = e · v<sub>d</sub> · B ⇒ U<sub>H</sub> = v<sub>d</sub> · B · b</code> (bề rộng <code>b</code> triệt tiêu hoàn toàn!):</p><div class="math-block">U<sub>H</sub> = ${F('I · B', 'n · e · d')} = ${F(`${ImA} × 10<sup>−3</sup> × ${B.toFixed(2)}`, `${+(160 * plate.n21).toFixed(1)} × ${plate.dMm.toFixed(2)} × 10<sup>−3</sup>`)} = ${F(`${+(ImA * B).toFixed(2)}`, `${denom}`)} V = <b>${ansStr} mV</b></div><p><b>Bước 3 (Nhận xét triệt tiêu thừa số mũ &amp; Quy đổi sang milivôn):</b> Thừa số <code>10<sup>−3</sup></code> của <code>mA</code> ở tử số và <code>10<sup>−3</sup></code> của <code>mm</code> ở mẫu số tự giản ước gọn gàng, cho kết quả theo Vôn là <code>${+(uHmV / 1000).toFixed(4)} V</code>, nhân <code>1000</code> thu được đúng <code>${ansStr} mV</code>.</p><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Ý nghĩa vật lí):</b> Thứ nguyên <code>${F('A · T', 'm<sup>−3</sup> · C · m')} = ${F('(C/s) · (N/(A·m))', 'C · m<sup>−2</sup>')} = ${F('N · m', 'C')} = ${F('J', 'C')} = V</code> (chuẩn xác; bán dẫn có mật độ hạt tải <code>n</code> nhỏ hơn kim loại hàng triệu lần nên tạo ra <code>U<sub>H</sub> = ${ansStr} mV</code> rất lớn, dễ đo chính xác mà không phụ thuộc bề rộng <code>b</code> của bản!).</p>`
      };
    },

    401: function (rng) {
      rng = ensureRng(rng);
      const body = rng.pick([
        { name: 'quả cầu đặc đồng chất', betaStr: '2/5', num1pB: 7, den1pB: 5 },
        { name: 'hình trụ đặc đồng chất', betaStr: '1/2', num1pB: 3, den1pB: 2 },
        { name: 'quả cầu rỗng thành mỏng đồng chất', betaStr: '2/3', num1pB: 5, den1pB: 3 },
        { name: 'vành trụ rỗng mỏng đồng chất', betaStr: '1', num1pB: 2, den1pB: 1 }
      ]);
      const vAns = rng.pick([4, 6, 8, 10]);
      const hVal = +(((vAns * vAns) * body.num1pB) / (2 * 10 * body.den1pB)).toFixed(2);
      return {
        title: 'Vật Rắn Đối Xứng Tròn Xoay Lăn Không Trượt Xuống Dốc (CĐ 401)',
        statementHtml: `<p>Một <b>${body.name}</b> có mô-men quán tính đối với trục qua khối tâm là <code>I = (${body.betaStr})MR²</code> được thả nhẹ từ trạng thái nghỉ ở độ cao <code>h = ${hVal} m</code> để lăn không trượt xuống một mặt phẳng nghiêng cố định. Lấy <code>g = 10 m/s²</code>. Tính tốc độ khối tâm <code>v</code> của vật khi tới chân mặt phẳng nghiêng (theo đơn vị m/s).</p>`,
        unit: 'm/s',
        acceptedAnswers: [String(vAns)],
        tolerance: { value: vAns, relTol: 0.005, absTol: 0.03 },
        answerDisplay: String(vAns),
        hintHtml: `Ma sát nghỉ không sinh công và <code>v = ωR</code> ⇒ <code>Mgh = ½(1 + β)Mv²</code> với <code>β = ${body.betaStr}</code> (tức <code>1 + β = ${body.num1pB}/${body.den1pB}</code>).`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Điều kiện lăn không trượt):</b> Vật rắn là <b>${body.name}</b> có hệ số quán tính <code>β = ${body.betaStr}</code> (tức <code>I = β · M · R²</code>), thả nhẹ từ độ cao <code>h = ${hVal} m</code> với <code>g = 10 m/s²</code>. Vì lăn không trượt trên dốc cố định nên lực ma sát nghỉ không sinh công và tốc độ góc liên kết chặt với tốc độ khối tâm qua <code>ω = ${F('v', 'R')}</code>.</p><p><b>Bước 2 (Thiết lập định luật bảo toàn cơ năng König):</b> Toàn bộ độ giảm thế năng trọng trường chuyển hóa thành tổng động năng tịnh tiến của khối tâm và động năng quay quanh khối tâm: <code>M · g · h = ${F('1', '2')}M · v² + ${F('1', '2')}(β · M · R²)(${F('v', 'R')})² = ${F('1', '2')}(1 + β)M · v²</code>, với <code>1 + β = 1 + ${body.betaStr} = ${F(body.num1pB, body.den1pB)}</code>.</p><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Rút gọn <code>M</code> ở hai vế và giải tìm tốc độ khối tâm <code>v</code>:</p><div class="math-block">v = √(${F('2 · g · h', '1 + β')}) = √(${F(`2 × ${body.den1pB} × 10 × ${hVal}`, `${body.num1pB}`)}) = √${vAns * vAns} = <b>${vAns} m/s</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Giới hạn vật lí):</b> Thứ nguyên <code>√[(m/s²) · m] = m/s</code> (đúng) và <code>v = ${vAns} m/s &lt; √(2gh) = √${+(20 * hVal).toFixed(2)} m/s</code> (nhỏ hơn tốc độ trượt không ma sát do một phần năng lượng đi vào chuyển động quay).</p>`
      };
    },

    402: function (rng) {
      rng = ensureRng(rng);
      const branch = rng.pick([
        {
          gasName: 'đơn nguyên tử (như He, Ar có chỉ số đoạn nhiệt <code>γ = 5/3</code>)',
          gammaStr: '5/3', gm1Num: 2, gm1Den: 3, vMult: 8, pDiv: 32,
          p1List: [160, 320, 480, 640, 960], v1List: [1.0, 1.5, 2.0, 2.5, 3.0, 4.0]
        },
        {
          gasName: 'đơn nguyên tử (chỉ số đoạn nhiệt <code>γ = 5/3</code>)',
          gammaStr: '5/3', gm1Num: 2, gm1Den: 3, vMult: 27, pDiv: 243,
          p1List: [243, 486, 729], v1List: [1.0, 2.0]
        },
        {
          gasName: 'lưỡng nguyên tử (như N₂, H₂ có chỉ số đoạn nhiệt <code>γ = 7/5 = 1.40</code>)',
          gammaStr: '7/5', gm1Num: 2, gm1Den: 5, vMult: 32, pDiv: 128,
          p1List: [256, 384, 512, 640], v1List: [0.5, 1.0, 1.5, 2.0]
        }
      ]);
      const p1 = rng.pick(branch.p1List);
      const v1 = rng.pick(branch.v1List);
      const v2 = +(v1 * branch.vMult).toFixed(1);
      const p2 = p1 / branch.pDiv;
      const p1v1J = Math.round(p1 * v1);
      const p2v2J = Math.round(p2 * v2);
      const workJ = Math.round(((p1v1J - p2v2J) * branch.gm1Den) / branch.gm1Num);
      const isoWorkJ = Math.round(p1v1J * Math.log(branch.vMult));
      const ansStr = String(workJ);
      return {
        title: 'Công Cơ Học Trong Quá Trình Dãn Nở Đoạn Nhiệt Thuận Nghịch Poisson (CĐ 402)',
        statementHtml: `<p>Một khối khí lý tưởng ${branch.gasName} ở trạng thái đầu có áp suất <code>p₁ = ${p1} kPa</code> và thể tích <code>V₁ = ${v1} L</code> thực hiện quá trình <b>dãn nở đoạn nhiệt thuận nghịch</b> trong xi-lanh cách nhiệt cho tới khi thể tích đạt <code>V₂ = ${v2} L</code>. Tính công cơ học <code>A</code> mà khối khí đã thực hiện được trong quá trình dãn nở đó (theo đơn vị <code>J</code>).</p>`,
        unit: 'J',
        acceptedAnswers: [ansStr, `${workJ}.0`],
        tolerance: { value: workJ, relTol: 0.004, absTol: 1 },
        answerDisplay: ansStr,
        hintHtml: `Dùng phương trình đoạn nhiệt Poisson <code>p₁V₁<sup>γ</sup> = p₂V₂<sup>γ</sup></code> để tìm áp suất cuối <code>p₂</code>, sau đó áp dụng Nguyên lý I với <code>Q = 0</code>: <code>A = −ΔU = (p₁V₁ − p₂V₂) / (γ − 1)</code> (lưu ý <code>1 kPa · 1 L = 1 J</code>!).`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi đơn vị chuẩn SI):</b> Áp suất đầu <code>p₁ = ${p1} kPa = ${p1} × 10³ Pa</code>; thể tích đầu <code>V₁ = ${v1} L = ${v1} × 10<sup>−3</sup> m³</code>; thể tích cuối <code>V₂ = ${v2} L = ${v2} × 10<sup>−3</sup> m³</code> (tỉ số dãn thể tích <code>${F('V₂', 'V₁')} = ${branch.vMult}</code>); chỉ số đoạn nhiệt <code>γ = ${branch.gammaStr}</code> (<code>γ − 1 = ${F(`${branch.gm1Num}`, `${branch.gm1Den}`)}</code>). Lưu ý tích đơn vị khử lũy thừa mười tuyệt đẹp: <code>1 kPa × 1 L = 10³ Pa × 10<sup>−3</sup> m³ = 1 Pa·m³ = 1 J</code>, nên <code>p₁V₁ = ${p1v1J} J</code>.</p><p><b>Bước 2 (Xác định áp suất cuối theo Poisson &amp; Công đoạn nhiệt từ Nguyên lý I):</b> Vì quá trình đoạn nhiệt thuận nghịch (<code>δQ = 0</code>), áp suất tuân theo định luật Poisson <code>p₂ = p₁ · (${F('V₁', 'V₂')})<sup>γ</sup></code>. Theo Nguyên lý I nhiệt động lực học <code>Q = ΔU + A = 0</code>, công khí sinh ra bằng độ giảm nội năng: <code>A = −ΔU = −${F('n · R · (T₂ − T₁)', 'γ − 1')} = ${F('p₁V₁ − p₂V₂', 'γ − 1')}</code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Từ <code>(${F('1', `${branch.vMult}`)})<sup>${branch.gammaStr}</sup> = ${F('1', `${branch.pDiv}`)}</code> suy ra áp suất cuối <code>p₂ = ${F(`${p1}`, `${branch.pDiv}`)} = ${p2} kPa</code> và tích <code>p₂V₂ = ${p2} × ${v2} = ${p2v2J} J</code>:</p><div class="math-block">A = ${F('p₁V₁ − p₂V₂', 'γ − 1')} = ${F(`${p1v1J} − ${p2v2J}`, `${F(`${branch.gm1Num}`, `${branch.gm1Den}`)}`)} = ${p1v1J - p2v2J} × ${F(`${branch.gm1Den}`, `${branch.gm1Num}`)} = <b>${ansStr} J</b></div><p><b>Bước 4 (Kiểm chứng nhiệt động lực học &amp; Cảnh báo bẫy):</b> Khi dãn đoạn nhiệt không được cấp nhiệt từ ngoài, nhiệt độ khí giảm đi <code>${F('T₁', 'T₂')} = ${F('p₁V₁', 'p₂V₂')} = ${ +(p1v1J / p2v2J).toFixed(2) }</code> lần nên công sinh ra <code>A = ${ansStr} J</code> nhỏ hơn công dãn đẳng nhiệt cùng tỉ số thể tích (<code>p₁V₁ ln ${branch.vMult} ≈ ${isoWorkJ} J</code>). <i>Hai bẫy cần tránh:</i> (1) áp dụng nhầm định luật đẳng nhiệt Boyle <code>p₁V₁ = p₂V₂</code> dẫn tới <code>A = 0</code>; (2) nhầm dấu mẫu số <code>1 − γ</code> với <code>γ − 1</code> hoặc đổi sai đơn vị <code>L → m³</code>!</p>`
      };
    },

    403: function (rng) {
      rng = ensureRng(rng);
      const m = rng.pick([0.2, 0.4, 0.5, 0.8]);
      const R = rng.pick([2.0, 4.0, 5.0]);
      const B = rng.pick([1.0, 2.0]);
      const L = rng.pick([0.5, 1.0]);
      const vLim = +((m * 10 * 0.5 * R) / (B * B * L * L)).toFixed(2);
      const fGrav = +(m * 10 * 0.5).toFixed(2);
      const pJoule = +(fGrav * vLim).toFixed(3);
      return {
        title: 'Vận Tốc Giới Hạn Thanh Dẫn Trên Ray Từ Nghiêng 30° (CĐ 403)',
        statementHtml: `<p>Hai thanh ray dẫn điện nhẵn song song cố định trong mặt phẳng nghiêng góc <code>α = 30°</code> so với phương ngang, cách nhau <code>L = ${L} m</code>, hai đầu nối với điện trở <code>R = ${R} Ω</code> (bỏ qua điện trở thanh và ray). Từ trường đều <code>B = ${B} T</code> hướng vuông góc với mặt phẳng chứa hai ray. Thả thanh dẫn khối lượng <code>m = ${m} kg</code> trượt vuông góc không ma sát dọc hai ray. Lấy <code>g = 10 m/s²</code>. Tính tốc độ ổn định cực đại <code>v<sub>max</sub></code> của thanh dẫn (theo đơn vị m/s).</p>`,
        unit: 'm/s',
        acceptedAnswers: [String(vLim)],
        tolerance: { value: vLim, relTol: 0.008, absTol: 0.02 },
        answerDisplay: String(vLim),
        hintHtml: 'Thanh đạt tốc độ giới hạn khi lực hãm từ trường cân bằng với thành phần trọng lực dọc mặt nghiêng: <code>B²L²v<sub>max</sub> / R = mg·sin 30°</code>.',
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện chuẩn SI):</b> Khối lượng thanh <code>m = ${m} kg</code>, góc nghiêng <code>α = 30°</code> (<code>sin 30° = 0.5</code>), khoảng cách ray <code>L = ${L} m</code>, điện trở tải <code>R = ${R} Ω</code>, cảm ứng từ vuông góc mặt phẳng ray <code>B = ${B} T</code>, <code>g = 10 m/s²</code>.</p><p><b>Bước 2 (Thiết lập lực hãm điện từ &amp; Điều kiện dừng gia tốc):</b> Khi thanh trượt xuống với tốc độ <code>v</code>, suất điện động cảm ứng là <code>e = B · L · v</code> sinh dòng điện <code>I = ${F('B · L · v', 'R')}</code> và lực từ Ampère hãm ngược lên dốc <code>F<sub>t</sub> = B · I · L = ${F('B² · L² · v', 'R')}</code>. Thanh đạt tốc độ ổn định cực đại <code>v<sub>max</sub></code> khi gia tốc <code>a = 0 ⇔ F<sub>t</sub> = m · g · sin 30°</code>.</p><p><b>Bước 3 (Biến đổi &amp; Thay số tường minh):</b> Giải phương trình cân bằng lực dọc mặt phẳng nghiêng theo <code>v<sub>max</sub></code>:</p><div class="math-block">v<sub>max</sub> = ${F('m · g · R · sin 30°', 'B² · L²')} = ${F(`${m} × 10 × ${R} × 0.5`, `${B}² × ${L}²`)} = ${F(`${+(fGrav * R).toFixed(2)}`, `${+(B * B * L * L).toFixed(2)}`)} = <b>${vLim} m/s</b></div><p><b>Bước 4 (Kiểm chứng bảo toàn công suất điện – cơ):</b> Tại chế độ dừng, công suất trọng lực kéo thanh là <code>P<sub>trọng lực</sub> = (m · g · sin 30°) · v<sub>max</sub> = ${fGrav} × ${vLim} = ${pJoule} W</code>, bằng khít công suất tỏa nhiệt Joule trên điện trở <code>I² · R = ${pJoule} W</code> (tránh bẫy chiếu thiếu góc khi từ trường thẳng đứng thay vì vuông góc mặt nghiêng!).</p>`
      };
    },

    404: function (rng) {
      rng = ensureRng(rng);
      const cfg = rng.pick([
        { f: 10, d: 15 },
        { f: 12, d: 16 },
        { f: 12, d: 18 },
        { f: 15, d: 20 },
        { f: 15, d: 25 },
        { f: 15, d: 45 },
        { f: 18, d: 24 },
        { f: 20, d: 25 },
        { f: 20, d: 30 },
        { f: 20, d: 60 },
        { f: 24, d: 36 },
        { f: 24, d: 40 }
      ]);
      const v0 = rng.pick([4, 8, 12, 16, 20]);
      const dImg = +((cfg.d * cfg.f) / (cfg.d - cfg.f)).toFixed(2);
      const kAbs = +(cfg.f / (cfg.d - cfg.f)).toFixed(2);
      const kSq = +(kAbs * kAbs).toFixed(4);
      const vImg = Math.round(v0 * kSq);
      const naiveLin = +(v0 * kAbs).toFixed(1);
      const ansStr = String(vImg);
      return {
        title: 'Độ Phóng Đại Dọc Trục k² & Vận Tốc Tức Thời Của Ảnh Qua Thấu Kính (CĐ 404)',
        statementHtml: `<p>Một nguồn sáng điểm <code>S</code> chuyển động dọc theo trục chính tiến lại gần một thấu kính hội tụ mỏng đứng yên có tiêu cự <code>f = ${cfg.f} cm</code>. Ngay tại thời điểm nguồn sáng <code>S</code> đi qua vị trí cách quang tâm thấu kính đoạn <code>d = ${cfg.d} cm</code>, tốc độ tức thời của <code>S</code> là <code>v₀ = ${v0} cm/s</code>. Tính tốc độ tức thời <code>v'</code> của ảnh thật <code>S'</code> dọc theo trục chính tại thời điểm đó (theo đơn vị <code>cm/s</code>).</p>`,
        unit: 'cm/s',
        acceptedAnswers: [ansStr, `${vImg}.0`],
        tolerance: { value: vImg, relTol: 0.005, absTol: 0.1 },
        answerDisplay: ansStr,
        hintHtml: `Đạo hàm hai vế phương trình thấu kính mỏng <code>1/d + 1/d' = 1/f</code> theo thời gian <code>t</code> cho thấy tốc độ dọc trục của ảnh tỉ lệ với <b>bình phương</b> số phóng đại ngang: <code>v' = (d' / d)² · v₀ = [f / (d − f)]² · v₀</code>!`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Xác định vị trí ảnh tức thời):</b> Tiêu cự thấu kính hội tụ <code>f = ${cfg.f} cm = ${(cfg.f / 100).toFixed(2)} m</code>; khoảng cách vật tức thời <code>d = ${cfg.d} cm</code> (<code>d &gt; f</code>); tốc độ tức thời của vật dọc trục <code>v₀ = |${F('dd', 'dt')}| = ${v0} cm/s</code>. Tại thời điểm xét, tọa độ ảnh thật là <code>d' = ${F('d · f', 'd − f')} = ${F(`${cfg.d} × ${cfg.f}`, `${cfg.d} − ${cfg.f}`)} = ${dImg} cm</code> và độ lớn số phóng đại ngang là <code>|k| = ${F("d'", 'd')} = ${F('f', 'd − f')} = ${kAbs}</code>.</p><p><b>Bước 2 (Lấy vi phân theo thời gian phương trình Gauss):</b> Vì tiêu cự <code>f</code> không đổi, lấy đạo hàm theo thời gian <code>t</code> hai vế phương trình <code>${F('1', 'd(t)')} + ${F('1', "d'(t)")} = ${F('1', 'f')}</code> ta thu được quy luật phóng đại dọc trục <code>k<sub>dọc</sub> = k²</code>:</p><div class="math-block">−${F('1', 'd²')} · ${F('dd', 'dt')} − ${F('1', "d'²")} · ${F("dd'", 'dt')} = 0 &nbsp;⇒&nbsp; ${F("dd'", 'dt')} = −(${F("d'", 'd')})² · ${F('dd', 'dt')} &nbsp;⇒&nbsp; v' = k² · v₀</div><p><b>Bước 3 (Thay số tường minh):</b> Hệ số phóng đại dọc trục tại thời điểm này là <code>k² = (${kAbs})² = ${kSq}</code>, suy ra tốc độ tức thời của ảnh:</p><div class="math-block">v' = (${F('f', 'd − f')})² · v₀ = (${F(`${cfg.f}`, `${cfg.d} − ${cfg.f}`)})² × ${v0} = ${kSq} × ${v0} = <b>${ansStr} cm/s</b></div><p><b>Bước 4 (Kiểm chứng chiều dịch chuyển &amp; Cảnh báo bẫy):</b> Dấu âm trong <code>${F("dd'", 'dt')} = −k² ${F('dd', 'dt')}</code> chứng tỏ khi vật tiến lại gần thấu kính (<code>${F('dd', 'dt')} &lt; 0</code>) thì ảnh thật lùi ra xa thấu kính (<code>${F("dd'", 'dt')} &gt; 0</code>, tức vật và ảnh luôn chạy <b>cùng chiều</b> trong không gian!). <i>Bẫy sai lầm kinh điển:</i> nhân tốc độ vật với độ phóng đại bậc nhất <code>|k| · v₀ = ${naiveLin} cm/s</code> (đó là tốc độ chuyển động <i>vuông góc</i> với trục chính, còn dọc trục chính phải là bình phương <code>k²</code>!).</p>`
      };
    },

    405: function (rng) {
      rng = ensureRng(rng);
      const lamNm = rng.pick([155, 200, 248, 250, 310, 400]);
      const cathode = rng.pick([
        { name: 'Xêzi (Cs)', A: 1.90 },
        { name: 'Kali (K)', A: 2.25 },
        { name: 'Natri (Na)', A: 2.30 },
        { name: 'Bari (Ba)', A: 2.50 },
        { name: 'Canxi (Ca)', A: 2.90 }
      ]);
      const hcEvNm = 1240;
      const epsEv = +(hcEvNm / lamNm).toFixed(2);
      const Uh = +(epsEv - cathode.A).toFixed(2);
      const lam0Nm = +(hcEvNm / cathode.A).toFixed(1);
      const kMaxJ = +((Uh * 1.6).toFixed(3));
      const ansStr = String(Uh);
      return {
        title: 'Điện Thế Hãm Tế Bào Quang Điện Theo Hệ Thức Lượng Tử Einstein (CĐ 405)',
        statementHtml: `<p>Chiếu một chùm bức xạ tử ngoại – tím đơn sắc có bước sóng <code>λ = ${lamNm} nm</code> vào catốt của một tế bào quang điện chân không làm bằng kim loại <b>${cathode.name}</b> có công thoát êlectron là <code>A = ${cathode.A.toFixed(2)} eV</code>. Lấy tích hằng số Planck và tốc độ ánh sáng trong chân không là <code>h·c = 1240 eV·nm</code>, độ lớn điện tích êlectron <code>e = 1.60 × 10⁻¹⁹ C</code> (<code>1 eV = 1.60 × 10⁻¹⁹ J</code>). Tính độ lớn hiệu điện thế hãm <code>U<sub>h</sub></code> vừa đủ để triệt tiêu hoàn toàn dòng quang điện (theo đơn vị <code>V</code>).</p>`,
        unit: 'V',
        acceptedAnswers: Array.from(new Set([ansStr, Uh.toFixed(1), Uh.toFixed(2)])),
        tolerance: { value: Uh, relTol: 0.005, absTol: 0.01 },
        answerDisplay: ansStr,
        hintHtml: `Tính năng lượng mỗi phôtôn tới theo đơn vị eV bằng <code>ε = (h·c) / λ = 1240 / ${lamNm} (eV)</code>, sau đó áp dụng hệ thức Einstein <code>e·U<sub>h</sub> = K<sub>max</sub> = ε − A</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện lượng tử &amp; Kiểm tra ngưỡng quang điện):</b> Bước sóng kích thích <code>λ = ${lamNm} nm = ${lamNm} × 10<sup>−9</sup> m</code>; công thoát kim loại ${cathode.name} <code>A = ${cathode.A.toFixed(2)} eV</code> (ứng với giới hạn quang điện <code>λ₀ = ${F('h · c', 'A')} = ${F('1240', `${cathode.A.toFixed(2)}`)} ≈ ${lam0Nm} nm &gt; ${lamNm} nm</code> nên hiện tượng quang điện ngoài chắc chắn xảy ra!).</p><p><b>Bước 2 (Phương trình quang điện Einstein &amp; Định lý động năng điện trường hãm):</b> Mỗi phôtôn bị hấp thụ truyền trọn năng lượng <code>ε = ${F('h · c', 'λ')}</code> cho một êlectron; phần vượt quá công thoát biến thành động năng ban đầu cực đại <code>K<sub>max</sub> = ${F('h · c', 'λ')} − A</code>. Để dòng quang điện tắt hoàn toàn, điện trường cản giữa anốt và catốt phải thắng được những êlectron nhanh nhất: <code>e · U<sub>h</sub> = K<sub>max</sub></code>.</p><p><b>Bước 3 (Thay số tường minh):</b> Năng lượng mỗi phôtôn tới là <code>ε = ${F('1240 eV·nm', `${lamNm} nm`)} = ${epsEv.toFixed(2)} eV</code>; chia hai vế hệ thức <code>e · U<sub>h</sub> = ε − A</code> cho điện tích nguyên tố <code>e</code> (vì <code>${F('1 eV', 'e')} = 1 V</code>):</p><div class="math-block">U<sub>h</sub> = ${F('ε − A', 'e')} = ${epsEv.toFixed(2)} − ${cathode.A.toFixed(2)} = <b>${ansStr} V</b></div><p><b>Bước 4 (Kiểm chứng trong hệ SI chuẩn Joule &amp; Cảnh báo bẫy):</b> Đổi sang hệ SI: <code>K<sub>max</sub> = ${Uh.toFixed(2)} eV = ${Uh.toFixed(2)} × 1.60 × 10<sup>−19</sup> J = ${kMaxJ} × 10<sup>−19</sup> J</code> ⇒ <code>U<sub>h</sub> = ${F('K<sub>max</sub>', 'e')} = ${ansStr} V</code> (khớp tuyệt đối). <i>Bẫy cần tránh:</i> quên đổi <code>nm → 10<sup>−9</sup> m</code> khi tính bằng <code>h · c ≈ 1.986 × 10<sup>−25</sup> J·m</code>, hoặc quên chia năng lượng theo Joule cho <code>e = 1.60 × 10<sup>−19</sup> C</code>!</p>`
      };
    },

    406: function (rng) {
      rng = ensureRng(rng);
      const law = rng.pick([
        { alpha: 4.0, beta: 1.25, slope: 3.20 },
        { alpha: 4.0, beta: 1.00, slope: 4.00 },
        { alpha: 4.0, beta: 1.60, slope: 2.50 },
        { alpha: 4.2, beta: 1.20, slope: 3.50 },
        { alpha: 4.2, beta: 1.40, slope: 3.00 },
        { alpha: 4.5, beta: 1.25, slope: 3.60 },
        { alpha: 4.5, beta: 1.50, slope: 3.00 },
        { alpha: 4.8, beta: 1.20, slope: 4.00 },
        { alpha: 4.8, beta: 1.50, slope: 3.20 }
      ]);
      const X1 = rng.pick([1.00, 1.50, 2.00]);
      const dX = rng.pick([1.50, 2.00, 2.50]);
      const X2 = +(X1 + dX).toFixed(2);
      const Y1 = rng.pick([-1.40, -0.80, 0.50]);
      const dY = +(law.slope * dX).toFixed(2);
      const Y2 = +(Y1 + dY).toFixed(2);
      const ansStr = String(law.beta);
      return {
        title: 'Tuyến Tính Hóa Hồi Quy Log–Log Xác Định Số Mũ Nhiệt Điện Trở IPhO (CĐ 406)',
        statementHtml: `<p>Trong bài thi thực nghiệm phong cách IPhO khảo sát đặc tính bức xạ nhiệt của dây tóc kim loại chịu nhiệt ở nhiệt độ cao <code>T</code> (Kelvin), công suất bức xạ toàn phần tuân theo quy luật lũy thừa <code>P = C₁ · T<sup>${law.alpha.toFixed(1)}</sup></code> trong khi điện trở dây tóc phụ thuộc nhiệt độ theo quy luật <code>R = C₂ · T<sup>β</sup></code> (với <code>C₁, C₂</code> là các hằng số dương). Khi học sinh tuyến tính hóa dữ liệu đo bằng đồ thị Log–Log của <code>Y = ln(P / 1 W)</code> theo <code>X = ln(R / 1 Ω)</code>, đường thẳng hồi quy đi qua hai điểm chuẩn <code>M₁(X₁ = ${X1.toFixed(2)}; Y₁ = ${Y1.toFixed(2)})</code> và <code>M₂(X₂ = ${X2.toFixed(2)}; Y₂ = ${Y2.toFixed(2)})</code>. Tính giá trị số mũ nhiệt điện trở <code>β</code> của kim loại làm dây tóc.</p>`,
        unit: '',
        acceptedAnswers: Array.from(new Set([ansStr, law.beta.toFixed(1), law.beta.toFixed(2)])),
        tolerance: { value: law.beta, relTol: 0.005, absTol: 0.005 },
        answerDisplay: ansStr,
        hintHtml: `Khử ẩn nhiệt độ tuyệt đối <code>T ∝ R<sup>1/β</sup></code> thế vào <code>P ∝ T<sup>${law.alpha.toFixed(1)}</sup></code> cho <code>P ∝ R<sup>${law.alpha.toFixed(1)}/β</sup></code>; hệ số góc của đường thẳng Log–Log chính bằng <code>k = (Y₂ − Y₁)/(X₂ − X₁) = ${law.alpha.toFixed(1)} / β</code>!`,
        solutionHtml: `<p><b>Bước 1 (Chuẩn hóa biến không thứ nguyên &amp; Tọa độ trên giản đồ Log–Log):</b> Các biến lôgarit tự nhiên <code>X = ln(${F('R', '1 Ω')})</code> và <code>Y = ln(${F('P', '1 W')})</code> đã được không thứ nguyên hóa đúng chuẩn IPhO. Hai điểm chuẩn trên đường hồi quy là <code>M₁(${X1.toFixed(2)}; ${Y1.toFixed(2)})</code> và <code>M₂(${X2.toFixed(2)}; ${Y2.toFixed(2)})</code>, với số mũ bức xạ nhiệt <code>α = ${law.alpha.toFixed(1)}</code>.</p><p><b>Bước 2 (Khử biến ẩn nhiệt độ <code>T</code> &amp; Tuyến tính hóa quy luật lũy thừa):</b> Từ <code>R = C₂ · T<sup>β</sup> ⇒ T = (${F('R', 'C₂')})<sup>1/β</sup></code>, thế vào phương trình bức xạ <code>P = C₁ · T<sup>α</sup></code> thu được quy luật đồng dạng <code>P = A · R<sup>α/β</sup></code> (với hằng số gộp <code>A = C₁ · C₂<sup>−α/β</sup></code>). Lấy lôgarit tự nhiên hai vế cho phương trình đường thẳng <code>Y = ln A + (${F('α', 'β')}) · X</code> có hệ số góc <code>k = ${F('α', 'β')}</code>.</p><p><b>Bước 3 (Tính hệ số góc thực nghiệm &amp; Suy ra số mũ <code>β</code>):</b> Độ dốc đường thẳng qua <code>M₁M₂</code> là <code>k = ${F('Y₂ − Y₁', 'X₂ − X₁')} = ${F(`${Y2.toFixed(2)} − (${Y1.toFixed(2)})`, `${X2.toFixed(2)} − ${X1.toFixed(2)}`)} = ${F(`${dY.toFixed(2)}`, `${dX.toFixed(2)}`)} = ${law.slope.toFixed(2)}</code>:</p><div class="math-block">β = ${F('α', 'k')} = ${F(`${law.alpha.toFixed(1)}`, `${law.slope.toFixed(2)}`)} = <b>${ansStr}</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Cảnh báo bẫy thực nghiệm):</b> Vì <code>α</code> và hệ số góc Log–Log <code>k = ${F('Δ ln P', 'Δ ln R')}</code> đều không thứ nguyên nên <code>β = ${ansStr}</code> là số mũ thuần túy không thứ nguyên (nằm đúng vùng vật lí của dây tóc kim loại ở nhiệt độ nóng sáng). <i>Hai bẫy cần tránh:</i> (1) trả lời nhầm hệ số góc <code>k = ${law.slope.toFixed(2)}</code> làm <code>β</code> hoặc nhân ngược <code>α · k</code>; (2) lấy tỉ số một điểm đơn lẻ <code>${F('Y₂', 'X₂')}</code> bỏ quên tung độ gốc <code>ln A ≠ 0</code>!</p>`
      };
    },

    407: function (rng) {
      rng = ensureRng(rng);
      const qUc = rng.pick([2.0, 4.0, 6.0, 8.0, 10.0, 12.0]);
      const hCm = rng.pick([5, 6, 10, 15, 30]);
      const hM = +(hCm / 100).toFixed(2);
      const dist2hM = +(2 * hM).toFixed(2);
      const forceN = +(22.5 * ((qUc * qUc) / (hCm * hCm))).toFixed(2);
      const naive4x = +(4 * forceN).toFixed(2);
      const workInfMj = +(forceN * hM * 1000).toFixed(1);
      const ansStr = String(forceN);
      return {
        title: 'Phương Pháp Ảnh Điện Kelvin: Lực Hút Của Mặt Phẳng Dẫn Nối Đất (CĐ 407)',
        statementHtml: `<p>Một điện tích điểm dương <code>q = +${qUc.toFixed(1)} μC</code> được giữ đứng yên trong chân không ở khoảng cách vuông góc <code>h = ${hCm} cm</code> trước một tấm kim loại phẳng nhẵn rất rộng (xem như mặt phẳng dẫn rộng vô hạn) được nối đất (<code>V = 0</code>). Lấy hằng số tĩnh điện Coulomb <code>k = 1/(4πε₀) = 9.0 × 10⁹ N·m²/C²</code>. Tính độ lớn lực hút tĩnh điện <code>F</code> do toàn bộ lớp điện tích cảm ứng trên bề mặt tấm kim loại tác dụng lên điện tích điểm <code>q</code> (theo đơn vị <code>N</code>).</p>`,
        unit: 'N',
        acceptedAnswers: Array.from(new Set([ansStr, forceN.toFixed(1)])),
        tolerance: { value: forceN, relTol: 0.005, absTol: 0.02 },
        answerDisplay: ansStr,
        hintHtml: `Theo phương pháp ảnh điện Kelvin, trường tĩnh điện của các điện tích cảm ứng ở nửa không gian chứa <code>q</code> tương đương hệt trường của một điện tích ảnh <code>q' = −q</code> đặt đối xứng qua mặt phẳng dẫn (tức cách <code>q</code> một khoảng <code>r = 2h</code>, không phải <code>h</code>!).`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Quy đổi đơn vị chuẩn SI):</b> Điện tích điểm <code>q = +${qUc.toFixed(1)} μC = ${qUc.toFixed(1)} × 10<sup>−6</sup> C</code>; khoảng cách từ điện tích tới mặt dẫn nối đất <code>h = ${hCm} cm = ${hM.toFixed(2)} m</code>; hằng số Coulomb <code>k = 9.0 × 10<sup>9</sup> N·m²/C²</code>.</p><p><b>Bước 2 (Định lý duy nhất nghiệm Poisson &amp; Cấu hình ảnh điện đối xứng):</b> Mặt phẳng dẫn nối đất là một mặt đẳng thế <code>V = 0</code>. Nếu thay tấm kim loại bằng một điện tích điểm ảnh <code>q' = −q = −${qUc.toFixed(1)} μC</code> đặt tại vị trí đối xứng gương phía sau mặt phẳng (cách mặt phẳng đoạn <code>h</code>), tổng điện thế của cặp <code>(q, −q)</code> trên toàn bộ mặt phẳng trung trực bằng <code>0</code> và phân bố điện tích trong nửa không gian thực giữ nguyên! Theo định lý duy nhất, lực hút lên <code>q</code> đúng bằng lực Coulomb giữa <code>q</code> và ảnh <code>q' = −q</code> đặt cách nhau khoảng <code>r = 2h = ${dist2hM.toFixed(2)} m</code>:</p><div class="math-block">F = ${F('k · |q · q\'|', '(2h)²')} = ${F('k · q²', '4 · h²')}</div><p><b>Bước 3 (Thay số tường minh):</b> Thay các giá trị chuẩn SI vào công thức ảnh điện:</p><div class="math-block">F = ${F(`9.0 × 10<sup>9</sup> × (${qUc.toFixed(1)} × 10<sup>−6</sup>)²`, `4 × (${hM.toFixed(2)})²`)} = <b>${ansStr} N</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên, năng lượng liên kết &amp; Cảnh báo bẫy):</b> Thứ nguyên <code>${F('(N·m²/C²) · C²', 'm²')} = N</code> (chuẩn xác; lưu ý công cần để kéo <code>q</code> ra xa vô cùng là <code>A<sub>∞</sub> = ∫<sub>h</sub><sup>∞</sup> ${F('kq²', '4z²')}dz = ${F('kq²', '4h')} = F · h = ${workInfMj} mJ</code>). <i>Bẫy sai lầm kinh điển nhất:</i> thay khoảng cách bằng <code>h</code> thay vì <code>2h</code> trong định luật Coulomb (tính ra <code>${F('kq²', 'h²')} = ${naive4x} N</code>, sai lớn gấp <b>4 lần</b>!).</p>`
      };
    },

    408: function (rng) {
      rng = ensureRng(rng);
      const decay = rng.pick([
        { p0: 'hạt trung hòa X', M0: 500, p1: 'hạt con Y', m1: 300 },
        { p0: 'meson kích thích K*', M0: 800, p1: 'meson K', m1: 400 },
        { p0: 'baryon cộng hưởng Σ⁰', M0: 1000, p1: 'hạt Λ⁰', m1: 600 },
        { p0: 'hạt cộng hưởng Δ⁰', M0: 1200, p1: 'nucleon N', m1: 900 },
        { p0: 'meson nặng χ', M0: 600, p1: 'hạt con η', m1: 300 },
        { p0: 'meson vector ρ*', M0: 750, p1: 'meson π', m1: 150 }
      ]);
      const eGamma = +(((decay.M0 * decay.M0) - (decay.m1 * decay.m1)) / (2 * decay.M0)).toFixed(2);
      const e1Tot = +(decay.M0 - eGamma).toFixed(2);
      const k1Rec = +(e1Tot - decay.m1).toFixed(2);
      const naiveDiff = decay.M0 - decay.m1;
      const ansStr = String(eGamma);
      return {
        title: 'Bảo Toàn Tứ Xung Lượng Phân Rã Hạt Phát Phôtôn Gamma (CĐ 408)',
        statementHtml: `<p>Một <b>${decay.p0}</b> không bền có năng lượng nghỉ <code>M₀c² = ${decay.M0} MeV</code> đang đứng yên trong phòng thí nghiệm thì tự phân rã thành hai hạt: một phôtôn tia gamma không khối lượng nghỉ (<code>m<sub>γ</sub> = 0</code>) và một <b>${decay.p1}</b> có năng lượng nghỉ <code>m₁c² = ${decay.m1} MeV</code>. Tính năng lượng <code>E<sub>γ</sub></code> của phôtôn tia gamma sinh ra theo thuyết tương đối hẹp (theo đơn vị <code>MeV</code>).</p>`,
        unit: 'MeV',
        acceptedAnswers: [ansStr],
        tolerance: { value: eGamma, relTol: 0.005, absTol: 0.5 },
        answerDisplay: ansStr,
        hintHtml: `Bảo toàn động lượng cho <code>p₁c = p<sub>γ</sub>c = E<sub>γ</sub></code> và bảo toàn năng lượng cho <code>E₁ = M₀c² − E<sub>γ</sub></code>; thế vào hệ thức bất biến tương đối tính <code>E₁² − (p₁c)² = (m₁c²)²</code>.`,
        solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện năng lượng nghỉ hệ đơn vị hạt nhân):</b> Hạt mẹ đứng yên có năng lượng toàn phần ban đầu <code>E₀ = M₀c² = ${decay.M0} MeV</code> và động lượng ban đầu bằng <code>0</code>; sản phẩm phân rã gồm phôtôn (<code>m<sub>γ</sub> = 0</code>, năng lượng <code>E<sub>γ</sub></code>, động lượng <code>p<sub>γ</sub> = ${F('E<sub>γ</sub>', 'c')}</code>) và ${decay.p1} có năng lượng nghỉ <code>m₁c² = ${decay.m1} MeV</code>.</p><p><b>Bước 2 (Thiết lập bảo toàn năng lượng – động lượng &amp; Bất biến Minkowski):</b> Bảo toàn động lượng bắt buộc hạt con phải giật lùi ngược hướng phôtôn với <code>p₁c = p<sub>γ</sub>c = E<sub>γ</sub></code>; bảo toàn năng lượng toàn phần cho <code>E₁ = M₀c² − E<sub>γ</sub></code>. Thay cả hai vào hệ thức tương đối tính của hạt con <code>E₁² − (p₁c)² = (m₁c²)²</code>:</p><div class="math-block">(M₀c² − E<sub>γ</sub>)² − E<sub>γ</sub>² = (m₁c²)² &nbsp;⇔&nbsp; (M₀c²)² − 2(M₀c²)E<sub>γ</sub> = (m₁c²)² &nbsp;⇒&nbsp; E<sub>γ</sub> = ${F('(M₀c²)² − (m₁c²)²', '2 · M₀c²')}</div><p><b>Bước 3 (Thay số tường minh):</b> Thay <code>M₀c² = ${decay.M0} MeV</code> và <code>m₁c² = ${decay.m1} MeV</code> vào biểu thức chính xác:</p><div class="math-block">E<sub>γ</sub> = ${F(`${decay.M0}² − ${decay.m1}²`, `2 × ${decay.M0}`)} = ${F(`${decay.M0 * decay.M0 - decay.m1 * decay.m1}`, `${2 * decay.M0}`)} = <b>${ansStr} MeV</b></div><p><b>Bước 4 (Kiểm chứng tứ xung lượng &amp; Cảnh báo bẫy):</b> Hạt con ${decay.p1} giật lùi với năng lượng toàn phần <code>E₁ = ${decay.M0} − ${ansStr} = ${e1Tot} MeV</code> (mang động năng giật lùi <code>K₁ = ${k1Rec} MeV</code>), thỏa mãn <code>E₁² − (p₁c)² = ${e1Tot}² − ${ansStr}² = ${decay.m1 * decay.m1} = (${decay.m1})²</code> (khớp 100%; tuyệt đối tránh bẫy cổ điển ngây thơ gán <code>E<sub>γ</sub> = (M₀ − m₁)c² = ${naiveDiff} MeV</code> bỏ quên động năng giật lùi của hạt con!).</p>`
      };
    }
  };
})();
