/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO — 8 BỘ ĐỀ THI ĐA ĐỊNH DẠNG (CẤP 1..4) &
   8 MÁY PHÁT BIẾN SỐ THỰC NGHIỆM TỰ ĐỘNG (PARAMETRIC DRILL GENERATORS)
   ========================================================================== */

(function () {
  const F = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const NUC = (a, z, sym) => `<span class="m-nuclide"><span class="az"><span>${a}</span><span>${z}</span></span><span>${sym}</span></span>`;
  const DEFAULT_RNG = {
    int: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
    pick: (arr) => arr[Math.floor(Math.random() * arr.length)]
  };
  const ensureRng = (rng) => (rng && typeof rng.pick === 'function' && typeof rng.int === 'function') ? rng : DEFAULT_RNG;

  window.EXAM_SETS_DATA = [
    /* ======================================================================
       BỘ ĐỀ 1 (CẤP 1 · LỚP 6–7): KHTN NÂNG CAO & VANDA SCIENCE JUNIOR
       ====================================================================== */
    {
      id: 'phys_exam_01',
      level: 1,
      sourceBadge: 'KHTN & Vanda Science Jr',
      title: 'Đề Thi Số 1 (Cấp 1): Khám Phá Vật Lí Thực Nghiệm & Vanda Science Junior',
      description: 'Mô phỏng đề thi KHTN Vật lí nâng cao Lớp 6–7 & Vanda Science Quốc tế: Đồ thị chuyển động, Lực đẩy Archimedes, Cân bằng nhiệt, Gương phẳng, Sonar và Đo lường.',
      durationMinutes: 45,
      questions: [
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
        },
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
      description: 'Tập trung rèn tư duy hiện tượng tự nhiên, bóng tối hình học, dòng sông chuyển động tương đối, đòn bẩy cơ học và đọc đồ thị độ dãn lò xo.',
      durationMinutes: 45,
      questions: [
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
        },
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
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 3 (CẤP 2 · LỚP 8–9): TUYỂN SINH VÀO 10 CHUYÊN VẬT LÍ (KHTN, ĐHSP, PTNK)
       ====================================================================== */
    {
      id: 'phys_exam_03',
      level: 2,
      sourceBadge: 'Vào 10 Chuyên Lý',
      title: 'Đề Thi Số 3 (Cấp 2): Tuyển Sinh Vào Lớp 10 Chuyên Vật Lí (KHTN – ĐHSP – PTNK)',
      description: 'Bao quát 6 chuyên đề cốt lõi thi vào 10 Chuyên Vật lí: Hệ ròng rọc pa-lăng, Nhiệt chuyển pha nước đá, Công suất cực đại biến trở – Mạch cầu, Khúc xạ – Thấu kính và Đo điện trở.',
      durationMinutes: 60,
      questions: [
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
        },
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
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 4 (CẤP 2 · LỚP 8–9): OLYMPIAD KHOA HỌC TRẺ QUỐC TẾ IJSO & SJPO
       ====================================================================== */
    {
      id: 'phys_exam_04',
      level: 2,
      sourceBadge: 'IJSO & SJPO Quốc Tế',
      title: 'Đề Thi Số 4 (Cấp 2): Olympiad Khoa Học Trẻ Quốc Tế IJSO & SJPO Singapore',
      description: 'Phong cách ra đề tích hợp hiện đại của IJSO và Singapore Junior Physics Olympiad: Hiệu suất cơ – điện, Ngưng tụ hơi nước, Hộp đen Thevenin, Quang học mắt và Lực từ.',
      durationMinutes: 60,
      questions: [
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
        },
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
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 5 (CẤP 3 · LỚP 10–11): TUYỂN CHỌN ĐỘI TUYỂN MỸ F=ma & BPhO
       ====================================================================== */
    {
      id: 'phys_exam_05',
      level: 3,
      sourceBadge: 'F=ma (AAPT) & BPhO',
      title: 'Đề Thi Số 5 (Cấp 3): Tuyển Chọn Đội Tuyển Mỹ F=ma & British Physics Olympiad',
      description: 'Đề thi chuẩn quốc tế Khối 10–11 kết hợp tốc độ nhận diện bảo toàn va chạm – dao động đặc trưng của F=ma (Mỹ) với tư duy sai số thực nghiệm và mạch quá độ của BPhO (Anh).',
      durationMinutes: 75,
      questions: [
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
        },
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
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 6 (CẤP 3 · LỚP 10–11): OLYMPIC TRUYỀN THỐNG 30/4 & DUYÊN HẢI
       ====================================================================== */
    {
      id: 'phys_exam_06',
      level: 3,
      sourceBadge: 'Olympic 30/4 & Duyên Hải',
      title: 'Đề Thi Số 6 (Cấp 3): Olympic Truyền Thống 30/4 & Trại Hè Duyên Hải Bắc Bộ',
      description: 'Tuyển chọn các dạng toán tự luận & trắc nghiệm nâng cao đặc trưng của khối Chuyên Lý Việt Nam Lớp 10–11: Chu trình p–V, Mạch nhiều nguồn Millman, Lăng kính – Giao thoa hai bức xạ và Tụ điện biến đổi hình học.',
      durationMinutes: 75,
      questions: [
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
        },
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
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 7 (CẤP 4 · LỚP 11–12): HSG QUỐC GIA VPhO & TẠP CHÍ KVANT NGA
       ====================================================================== */
    {
      id: 'phys_exam_07',
      level: 4,
      sourceBadge: 'HSG Quốc Gia VPhO & Kvant',
      title: 'Đề Thi Số 7 (Cấp 4): Học Sinh Giỏi Quốc Gia Vật Lí (VPhO) & Tuyển Tập Kvant',
      description: 'Đề thi nâng cao cấp Quốc gia bao quát động lực học vật rắn lăn, bơm lạnh Carnot, cực trị cảm ứng – RLC, vận tốc ảnh dọc trục, phân rã hạt nhân và thứ nguyên giọt chất lỏng.',
      durationMinutes: 90,
      questions: [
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
          explanationHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Đổi đơn vị chuẩn SI):</b> Tất cả các thông số mạch xoay chiều RLC nối tiếp đều ở chuẩn SI: điện áp hiệu dụng toàn mạch <code>U = 150 V</code>, điện trở thuần <code>R = 90 Ω</code>, dung kháng <code>Z<sub>C</sub> = 120 Ω</code> (nhận diện bộ ba Pythagoras vàng <code>90² + 120² = 150²</code>!), biến số điều chỉnh là cảm kháng <code>Z<sub>L</sub> = ω · L &gt; 0</code>.</p><p><b>Bước 2 (Thiết lập định luật &amp; Công thức gốc):</b> Điện áp hiệu dụng trên cuộn cảm thuần là <code>U<sub>L</sub> = I · Z<sub>L</sub> = ${F('U · Z<sub>L</sub>', '√[R² + (Z<sub>L</sub> − Z<sub>C</sub>)²]')}</code>. Chia cả tử và mẫu cho <code>Z<sub>L</sub> &gt; 0</code> và đặt ẩn phụ <code>x = ${F('1', 'Z<sub>L</sub>')} &gt; 0</code> để đưa về cực tiểu của một tam thức bậc hai dưới dấu căn ở mẫu số:</p><div class="math-block">U<sub>L</sub> = ${F('U', '√[(R² + Z<sub>C</sub>²)x² − 2Z<sub>C</sub> · x + 1]')} = ${F('U', `√[(R² + Z<sub>C</sub>²)(x − ${F('Z<sub>C</sub>', 'R² + Z<sub>C</sub>²')})² + ${F('R²', 'R² + Z<sub>C</sub>²')}]`)}</div><p><b>Bước 3 (Biến đổi đại số &amp; Thay số tường minh):</b> Mẫu số đạt giá trị nhỏ nhất khi bình phương triệt tiêu tại <code>x = ${F('1', 'Z<sub>L</sub>')} = ${F('Z<sub>C</sub>', 'R² + Z<sub>C</sub>²')} ⇔ Z<sub>L</sub> = ${F('90² + 120²', '120')} = 187.5 Ω</code>. Khi đó giá trị cực đại <code>U<sub>L,max</sub></code> bằng:</p><div class="math-block">U<sub>L,max</sub> = ${F('U · √(R² + Z<sub>C</sub>²)', 'R')} = ${F('150 × √(90² + 120²)', '90')} = ${F('150 × 150', '90')} = <b>250 V</b></div><p><b>Bước 4 (Kiểm chứng thứ nguyên &amp; Bẫy cần tránh):</b> Thứ nguyên: <code>${F('V · Ω', 'Ω')} = V</code> (chuẩn xác). Thử lại trực tiếp tại <code>Z<sub>L</sub> = 187.5 Ω</code>: tổng trở mạch là <code>Z = √[90² + (187.5 − 120)²] = √(8100 + 4556.25) = √12656.25 = 112.5 Ω</code> ⇒ dòng hiệu dụng <code>I = ${F('150', '112.5')} = ${F('4', '3')} A</code> ⇒ <code>U<sub>L</sub> = ${F('4', '3')} × 187.5 = 250 V</code> (khi đó vectơ điện áp toàn mạch <code>U⃗</code> vuông pha với <code>U⃗<sub>RC</sub></code>: <code>U<sub>L,max</sub>² = U² + U<sub>RC</sub>² = 150² + 200² = 250²</code>!). <i>Bẫy cần tránh:</i> ngộ nhận <code>U<sub>L</sub></code> đạt cực đại khi mạch cộng hưởng <code>Z<sub>L</sub> = Z<sub>C</sub> = 120 Ω</code> (tại cộng hưởng <code>U<sub>L</sub> = ${F('150', '90')} × 120 = 200 V &lt; 250 V</code>!).</p>`
        },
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
          explanationHtml: `<p><b>Bước 1 (Phân tích vật lí &amp; Thiết lập hệ thức giải chi tiết):</b> Hạt nhân mẹ ${NUC(210, 84, 'Po')} đứng yên trước khi phân rã nên tổng động lượng ban đầu của hệ bằng không (<code>p⃗₀ = 0⃗</code>). Theo định luật bảo toàn động lượng cho hệ cô lập <code>p⃗<sub>α</sub> + p⃗<sub>Pb</sub> = 0⃗</code>, hạt α và hạt nhân con Chì ${NUC(206, 82, 'Pb')} bay giật lùi theo hai hướng ngược nhau với <b>cùng độ lớn động lượng</b> <code>p<sub>α</sub> = p<sub>Pb</sub> = p</code>. Trong miền phi tương đối tính (năng lượng phân rã cỡ vài <code>MeV</code> rất nhỏ so với năng lượng nghỉ hàng nghìn <code>MeV</code>), liên hệ giữa động năng và động lượng là <code>K = ${F('p²', '2m')}</code>, tức động năng chia <b>tỉ lệ nghịch</b> với khối lượng:</p><div class="math-block">${F('K<sub>α</sub>', 'K<sub>Pb</sub>')} = ${F('m<sub>Pb</sub>', 'm<sub>α</sub>')} ≈ ${F('206', '4')} &nbsp;⇒&nbsp; ${F('K<sub>α</sub>', 'ΔE')} = ${F('K<sub>α</sub>', 'K<sub>α</sub> + K<sub>Pb</sub>')} = ${F('206', '4 + 206')} = ${F('206', '210')} ≈ <b>98.1%</b></div><p><b>Bước 2 (Đối chiếu phương án đúng &amp; Giải phẫu 3 phương án nhiễu A – B – C – D):</b></p><ul><li><b>Phương án A [SAI]:</b> Giá trị <code>1.90% = ${F('4', '210')} × 100%</code> là tỉ lệ phần trăm động năng giật lùi của <b>hạt nhân con nặng ${NUC(206, 82, 'Pb')}</b> (hoặc mắc lỗi tưởng động năng tỉ lệ thuận với khối lượng!).</li><li><b>Phương án B [SAI]:</b> Giá trị <code>96.2%</code> phát sinh do lấy nhầm hiệu số khối chia cho số khối hạt con hoặc hạt mẹ: <code>${F('206 − 4', '210')} ≈ 96.19%</code> (hoặc <code>${F('206', '214')}</code> do cộng nhầm <code>210 + 4 = 214</code> ở mẫu số!).</li><li><b>Phương án C [SAI]:</b> Giá trị <code>50.0%</code> mắc ngộ nhận hai hạt bay ngược chiều có động lượng bằng nhau thì chia đôi đều năng lượng tỏa ra (chỉ đúng khi hai mảnh phân rã có khối lượng bằng nhau!).</li><li><b>Phương án D [ĐÚNG]:</b> Hạt α rất nhẹ (<code>A<sub>α</sub> = 4</code>) so với hạt nhân con giật lùi (<code>A<sub>Pb</sub> = 206</code>) nên mang đi gần như toàn bộ năng lượng tỏa ra: <code>${F('206', '210')} × 100% ≈ 98.095% ≈ 98.1%</code>.</li></ul>`
        },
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
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 8 (CẤP 4 · LỚP 11–12): ASIAN PHYSICS OLYMPIAD (APhO) & ĐỈNH CAO IPhO
       ====================================================================== */
    {
      id: 'phys_exam_08',
      level: 4,
      sourceBadge: 'APhO & IPhO Quốc Tế',
      title: 'Đề Thi Số 8 (Cấp 4): Asian Physics Olympiad (APhO) & Đỉnh Cao IPhO Quốc Tế',
      description: 'Thử thách đỉnh cao kết hợp đa mô hình chuẩn đề thi Quốc tế APhO – IPhO: Thanh quay Faraday, Tán xạ Compton 90°, Hồi quy tắt dần, Lò xo từ trường cuộn cảm và Hiệu ứng giật lùi hạt nhân Mössbauer.',
      durationMinutes: 90,
      questions: [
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
        },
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
        }
      ]
    }
  ];

  /* ========================================================================
     8 MÁY PHÁT BIẾN SỐ THỰC NGHIỆM TỰ ĐỘNG (101, 103, 201, 203, 301, 302, 401, 403)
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
    }
  };
})();
