/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO — CẤP ĐỘ 1 (LỚP 6–7: KHTN NÂNG CAO, VANDA & IJSO JR)
   6 Chuyên Đề Cốt Lõi (101..106) × 4 Bài Phân Bậc = 24 Bài Toán Hoàn Chỉnh
   Kèm Bách Khoa Định Luật (ENCYCLOPEDIA_LEVEL_1) & Sư Phạm Sâu (DEEP_PEDAGOGY_LEVEL_1)
   ========================================================================== */

(function () {
  const F = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;

  window.COMPILED_LEVEL_1 = [
    /* ======================================================================
       CHUYÊN ĐỀ 101 — ĐỒ THỊ CHUYỂN ĐỘNG & HAI XE GẶP NHAU
       ====================================================================== */
    {
      id: 101,
      grade: 1,
      domain: 'mech',
      curriculumRank: 1,
      traditions: ['vn', 'asia'],
      topic: 'Chuyên đề 101: Đồ thị tọa độ – thời gian x(t) & Bài toán chuyển động gặp nhau',
      shortTitle: 'Đồ Thị Chuyển Động & Hai Xe Gặp Nhau',
      title: 'Hai Xe Chuyển Động Ngược Chiều Có Nhịp Nghỉ Trên Đồ Thị x–t',
      exam: 'KHTN 7 Nâng Cao & IJSO Junior Prep',
      stars: 3,
      vizId: 'phys_101_motion',
      vizTitle: 'Phòng Thí Nghiệm Đồ Thị Tọa Độ – Thời Gian x(t) Hai Xe Ngược Chiều',
      vizGuideHtml: 'Kéo thanh trượt thời gian <code>t</code> để quan sát vị trí hai xe trên đường thẳng <code>AB</code> đồng bộ với giao điểm hai đường gấp khúc trên đồ thị <code>x–t</code>.',
      answerUnit: 'km',
      answerTolerance: { value: 68, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập khoảng cách từ A đến điểm gặp...',
      acceptedAnswers: ['68'],
      statementHtml: `
        <p>Hai trạm <code>A</code> và <code>B</code> nằm trên một đường thẳng cách nhau <code>AB = 134 km</code>. Lúc <code>t = 0</code>, xe thứ nhất xuất phát từ <code>A</code> đi về <code>B</code> với tốc độ không đổi <code>v₁ = 40 km/h</code>; tuy nhiên sau khi đi được <code>1 giờ</code>, xe thứ nhất dừng lại nghỉ kiểm tra kỹ thuật trong <code>0.5 giờ</code> rồi mới tiếp tục chạy về <code>B</code> với tốc độ <code>v₁ = 40 km/h</code> như cũ.</p>
        <p>Cũng vào lúc <code>t = 0</code>, xe thứ hai xuất phát từ <code>B</code> đi ngược chiều về <code>A</code> liên tục không nghỉ với tốc độ không đổi <code>v₂ = 30 km/h</code>.</p>
        <p>Tính khoảng cách từ trạm <code>A</code> đến vị trí hai xe gặp nhau (theo đơn vị km).</p>
      `,
      hints: [
        'Chọn gốc tọa độ tại A, chiều dương từ A đến B và gốc thời gian lúc t = 0. Hãy kiểm tra xem trong khoảng thời gian xe 1 đang dừng nghỉ (từ t = 1.0 h đến t = 1.5 h), hai xe đã gặp nhau chưa.',
        'Tính tọa độ của mỗi xe tại mốc t = 1.5 h (ngay khi xe 1 vừa kết thúc thời gian nghỉ và bắt đầu chạy lại). Từ đó tìm khoảng cách còn lại Δx giữa hai xe lúc t = 1.5 h.',
        'Sau t = 1.5 h, hai xe tiến lại gần nhau với tốc độ tiếp cận (v₁ + v₂). Lấy Δx chia cho (v₁ + v₂) để ra thời gian chạy thêm rồi suy ra tọa độ điểm gặp tính từ A.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong chuyển động thẳng đều có giai đoạn dừng nghỉ giữa chừng, đồ thị tọa độ – thời gian <code>x₁(t)</code> của xe thứ nhất không phải một đường thẳng đơn nhất mà là một <b>đường gấp khúc gồm 3 đoạn</b> (đoạn đi lên có độ dốc <code>+40 km/h</code>, đoạn nằm ngang độ dốc bằng <code>0</code> khi đỗ nghỉ từ <code>t = 1.0 h</code> đến <code>t = 1.5 h</code>, và đoạn đi lên tiếp theo). Nếu vội vàng áp dụng ngay một công thức gặp nhau đơn giản từ lúc <code>t = 0</code> mà chưa xác định giao điểm hai đồ thị rơi vào miền thời gian nào (trước, trong hay sau lúc nghỉ), phương trình sẽ bị sai bản chất vật lí.</p>
        <ol>
          <li><b>Mở khóa 1 (Thiết lập trục tọa độ &amp; tách miền trạng thái):</b> Gắn trục <code>Ox</code> dọc theo <code>AB</code> (gốc <code>O ≡ A</code>, chiều dương <code>A → B</code>) để biểu diễn vị trí hai xe bằng tọa độ đại số chính xác theo từng miền thời gian.</li>
          <li><b>Mở khóa 2 (Kiểm định vị trí tại mốc kết thúc nghỉ <code>t₁ = 1.5 h</code>):</b> Tính tọa độ thực của hai xe tại <code>t = 1.0 h</code> và <code>t₁ = 1.5 h</code> để chứng minh xe thứ hai chưa chạm tới vị trí xe thứ nhất đang dừng đỗ, từ đó khóa chặt thời điểm gặp ở miền <code>t &gt; 1.5 h</code>.</li>
          <li><b>Mở khóa 3 (Đưa về bài toán hai xe chuyển động liên tục ngược chiều):</b> Lấy mốc <code>t₁ = 1.5 h</code> làm gốc thời gian phụ với khoảng cách còn lại <code>Δx = 49 km</code>, giải tìm thời gian chạy thêm <code>Δt</code> rồi suy ra tọa độ gặp <code>x<sub>g</sub></code> tính từ <code>A</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Tách mốc trạng thái ★',
          title: 'Phân miền đồ thị x–t và xét vị trí hai xe tại mốc kết thúc nghỉ t₁ = 1.5 giờ',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra hệ đơn vị &amp; Thiết lập hệ quy chiếu gốc):</b> Các đại lượng trong đề đã cho đồng bộ trong hệ đơn vị thực hành <code>(km, h, km/h)</code> (nếu đối chiếu SI: <code>1 km = 1000 m</code>, <code>1 h = 3600 s</code>, nhưng giữ nguyên hệ đồng bộ <code>km – h</code> giúp phép tính chính xác tuyệt đối không làm tròn):</p>
            <ul>
              <li>Khoảng cách giữa hai trạm: <code>AB = L = 134 km</code>.</li>
              <li>Xe 1 xuất phát từ <code>A</code> lúc <code>t = 0</code> hướng về <code>B</code>: chạy đều với <code>v₁ = 40 km/h</code> trong khoảng <code>0 ≤ t ≤ 1.0 h</code>; dừng nghỉ (<code>v = 0</code>) trong khoảng <code>1.0 h &lt; t ≤ 1.5 h</code> (thời gian nghỉ <code>t<sub>nghỉ</sub> = 0.5 h</code>); tiếp tục chạy đều với <code>v₁ = 40 km/h</code> khi <code>t &gt; 1.5 h</code>.</li>
              <li>Xe 2 xuất phát từ <code>B</code> lúc <code>t = 0</code> đi ngược chiều về <code>A</code> liên tục không nghỉ với tốc độ <code>v₂ = 30 km/h</code>.</li>
              <li><b>Hệ quy chiếu:</b> Chọn trục tọa độ <code>Ox</code> trùng với đường thẳng <code>AB</code>, gốc tọa độ <code>O ≡ A</code> (<code>x<sub>A</sub> = 0</code>, <code>x<sub>B</sub> = 134 km</code>), chiều dương từ <code>A</code> đến <code>B</code>, gốc thời gian <code>t = 0</code> lúc hai xe đồng thời xuất phát. Khi đó vận tốc đại số của xe 2 trên trục <code>Ox</code> là <code>v<sub>2x</sub> = −v₂ = −30 km/h</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Đã đồng bộ hệ đơn vị <code>(km, h, km/h)</code> và gắn hệ quy chiếu <code>Ox</code> tại <code>A</code>, phân tách rõ 3 miền trạng thái của xe 1 quanh đoạn nghỉ <code>[1.0 h; 1.5 h]</code>.</p>

            <p><b>Bước 2 (Áp dụng phương trình tọa độ &amp; Kiểm định miền thời gian gặp nhau):</b> Với chuyển động thẳng đều trên từng khoảng thời gian vận tốc không đổi, phương trình tọa độ tổng quát có dạng <code>x(t) = x₀ + v<sub>x</sub>(t − t₀)</code>. Ta kiểm tra vị trí hai xe tại thời điểm kết thúc nghỉ <code>t₁ = 1.0 + 0.5 = 1.5 h</code>:</p>
            <div class="math-block">x₁(1.0) = 0 + 40 × 1.0 = 40 km ⇒ x₁(1.5) = 40 km &nbsp; (do xe 1 đứng yên suốt từ 1.0 h đến 1.5 h)</div>
            <div class="math-block">x₂(1.5) = x<sub>B</sub> − v₂ × t₁ = 134 − 30 × 1.5 = 134 − 45 = 89 km</div>
            <ul>
              <li>So sánh tại mốc <code>t₁ = 1.5 h</code>: ta thấy <code>x₂(1.5) = 89 km &gt; x₁(1.5) = 40 km</code>, nghĩa là xe 2 (đi từ <code>134 km</code> giảm xuống <code>89 km</code>) vẫn còn ở phía bên phải xe 1 và <b>hai xe chắc chắn chưa gặp nhau</b> trước hoặc trong khi xe 1 nghỉ.</li>
              <li>Khoảng cách còn lại giữa hai xe ngay tại mốc <code>t₁ = 1.5 h</code> là: <code>Δx = x₂(1.5) − x₁(1.5) = 89 − 40 = 49 km</code>.</li>
              <li>Với mọi <code>t ≥ 1.5 h</code>, cả hai xe đều chuyển động thẳng đều liên tục không nghỉ nên phương trình tọa độ của chúng trên miền <code>t ≥ 1.5 h</code> là: <code>x₁(t) = 40 + v₁(t − 1.5)</code> và <code>x₂(t) = 89 − v₂(t − 1.5)</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Khóa chặt thời điểm gặp nhau nằm ở miền <code>t<sub>g</sub> &gt; 1.5 h</code> với hệ thức gặp nhau <code>40 + v₁(t<sub>g</sub> − 1.5) = 89 − v₂(t<sub>g</sub> − 1.5)</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Đặt khoảng thời gian hai xe cùng chạy thêm kể từ mốc <code>t₁ = 1.5 h</code> đến lúc gặp nhau là <code>Δt = t<sub>g</sub> − 1.5</code> (<code>Δt &gt; 0</code>). Điều kiện hai xe gặp nhau <code>x₁(t<sub>g</sub>) = x₂(t<sub>g</sub>)</code> viết tường minh là:</p>
            <div class="math-block">40 + v₁ Δt = 89 − v₂ Δt ⇔ v₁ Δt + v₂ Δt = 89 − 40 ⇔ (v₁ + v₂) Δt = Δx</div>
            <p>Chia cả hai vế cho tổng tốc độ tiếp cận <code>(v₁ + v₂) &gt; 0</code> rồi thay số kèm đơn vị:</p>
            <div class="math-block">Δt = ${F('Δx', 'v₁ + v₂')} = ${F('49 km', '40 km/h + 30 km/h')} = ${F('49 km', '70 km/h')} = ${F('7', '10')} h = 0.7 giờ</div>
            <p>Từ <code>Δt = 0.7 giờ</code>, ta tính được thời điểm gặp nhau <code>t<sub>g</sub></code> và tọa độ điểm gặp <code>x<sub>g</sub></code> (chính là khoảng cách từ trạm <code>A</code> vì <code>x<sub>A</sub> = 0</code> và <code>x<sub>g</sub> &gt; 0</code>):</p>
            <div class="math-block">t<sub>g</sub> = t₁ + Δt = 1.5 h + 0.7 h = 2.2 giờ</div>
            <div class="math-block">x<sub>g</sub> = x₁(1.5) + v₁ × Δt = 40 km + (40 km/h) × (0.7 h) = 40 km + 28 km = 68 km</div>
            <p>✅ <b>Chốt Bước 3:</b> Hai xe gặp nhau tại thời điểm <code>t<sub>g</sub> = 2.2 giờ</code> ở vị trí cách trạm <code>A</code> một khoảng <code>x<sub>g</sub> = 68 km</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra thứ nguyên &amp; Kết luận):</b></p>
            <ul>
              <li><b>Thử lại độc lập từ hành trình xe 2:</b> Xe 2 chạy liên tục không nghỉ từ <code>B</code> suốt <code>t<sub>g</sub> = 2.2 giờ</code> nên quãng đường xe 2 đi được là <code>s₂ = v₂ × t<sub>g</sub> = (30 km/h) × (2.2 h) = 66 km</code>. Tọa độ của xe 2 lúc đó là <code>x₂(2.2) = 134 km − 66 km = 68 km</code>, trùng khít 100% với <code>x₁(2.2) = 68 km</code>!</li>
              <li><b>Thử lại tổng quãng đường:</b> <code>s₁ + s₂ = 68 km + 66 km = 134 km = AB</code>, đồng thời thời gian thực chạy của xe 1 là <code>68 ÷ 40 = 1.7 h &gt; 1.0 h</code> (cộng thêm <code>0.5 h</code> nghỉ bằng đúng <code>2.2 h</code>).</li>
              <li><b>Kiểm tra thứ nguyên:</b> <code>[x<sub>g</sub>] = [km] + [km/h] × [h] = [km]</code> (hoàn toàn khớp đơn vị đề yêu cầu).</li>
            </ul>
            <p><b>Kết luận:</b> Khoảng cách từ trạm <code>A</code> đến vị trí hai xe gặp nhau là <code>68 km</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Bù quãng đường ảo',
          title: 'Quy đổi thời gian nghỉ của xe 1 thành quãng đường xe 2 thu hẹp riêng',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập bất biến thời gian thực chạy của hai xe):</b> Giả sử hai xe gặp nhau sau khi xe 1 đã kết thúc giai đoạn dừng nghỉ (điều kiện kiểm tra hậu nghiệm: thời gian thực chạy của xe 1 phải thỏa mãn <code>t<sub>chạy1</sub> ≥ 1.0 h</code>). Trong khoảng thời gian <code>t<sub>nghỉ</sub> = 0.5 h</code> mà xe 1 đứng yên không đóng góp quãng đường, một mình xe 2 vẫn tiến về <code>A</code> và tự thu hẹp khoảng cách một đoạn:</p>
            <div class="math-block">s₀ = v₂ × t<sub>nghỉ</sub> = (30 km/h) × (0.5 h) = 15 km</div>

            <p><b>Bước 2 (Giải bài toán gặp nhau tương đương không nghỉ trên quãng đường rút gọn):</b> Sau khi trừ đi đoạn <code>s₀ = 15 km</code> mà xe 2 chạy một mình lúc xe 1 nghỉ, phần quãng đường còn lại mà cả hai xe thực sự <i>cùng đồng thời chuyển động</i> ngược chiều nhau để khép kín là <code>S' = AB − s₀ = 134 km − 15 km = 119 km</code>. Do đó tổng thời gian lăn bánh thực tế của xe 1 và khoảng cách từ <code>A</code> tới điểm gặp là:</p>
            <div class="math-block">t<sub>chạy1</sub> = ${F('S\'', 'v₁ + v₂')} = ${F('119 km', '40 km/h + 30 km/h')} = ${F('119', '70')} h = 1.7 giờ &nbsp; (thỏa mãn 1.7 h ≥ 1.0 h)</div>
            <div class="math-block">x<sub>g</sub> = v₁ × t<sub>chạy1</sub> = (40 km/h) × (1.7 h) = 68 km</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho kết quả <code>x<sub>g</sub> = 68 km</code> (và tổng thời gian <code>t<sub>g</sub> = 1.7 + 0.5 = 2.2 h</code>) trùng khớp tuyệt đối với Cách 1. Trong phòng thi Olympic bấm giờ nhanh, <b>Cách 2 cực kỳ lợi hại</b> khi một xe dừng nghỉ nhiều lần liên tiếp (ví dụ dừng ở 3 trạm khác nhau tổng cộng <code>0.5 h</code>): ta chỉ cần gộp tổng thời gian nghỉ nhân với <code>v₂</code> rồi chia cho <code>(v₁ + v₂)</code> là ra ngay trong 20 giây, miễn là nhớ kiểm tra điều kiện điểm gặp nằm sau lần nghỉ cuối cùng (còn nếu nghi ngờ hai xe gặp ngay lúc xe 1 đang đỗ thì bắt buộc dùng <b>Cách 1</b>).</p>
          `
        }
      ],
      finalAnswerHtml: 'Hai xe gặp nhau tại vị trí cách trạm <code>A</code> một khoảng <code>68 km</code> (lúc <code>t = 2.2 giờ</code>).',
      answerCalcHtml: '<code>x₁(1.5 h) = 40 km</code>, <code>x₂(1.5 h) = 134 − 30 × 1.5 = 89 km</code> ⇒ <code>Δx = 89 − 40 = 49 km</code> ⇒ <code>Δt = 49 ÷ (40 + 30) = 0.7 h</code> ⇒ <code>x<sub>g</sub> = 40 + 40 × 0.7 = 68 km</code>.',
      answerVerifyHtml: 'Thử lại toàn trình lúc <code>t<sub>g</sub> = 1.5 + 0.7 = 2.2 h</code>: xe 1 lăn bánh <code>1.7 h</code> đạt tọa độ <code>40 × 1.7 = 68 km</code>; xe 2 lăn bánh liên tục <code>2.2 h</code> đạt tọa độ <code>134 − 30 × 2.2 = 134 − 66 = 68 km</code>; tổng hai quãng đường <code>68 + 66 = 134 km = AB</code> (khớp tuyệt đối 100%).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <ul>
          <li><b>Bẫy 1 (Quên trừ thời gian dừng nghỉ <code>0.5 giờ</code> của xe 1):</b> Lập ngay công thức hai xe không nghỉ <code>t = 134 ÷ (40 + 30) = 134/70 ≈ 1.914 h</code> rồi nhân <code>40</code>, dẫn tới đáp số sai <code>76.57 km</code>.</li>
          <li><b>Bẫy 2 (Viết sai dấu hiệu chỉnh thời gian nghỉ thành <code>t + 0.5</code> thay vì <code>t − 0.5</code>):</b> Viết nhầm phương trình <code>40(t + 0.5) = 134 − 30t ⇒ 70t = 114</code> (vô tình biến xe 1 nghỉ thành xe 1 xuất phát sớm hơn 30 phút!), dẫn tới đáp số sai <code>85.14 km</code>.</li>
          <li><b>Bẫy 3 (Trả lời nhầm quãng đường xe 2 đi được thay vì khoảng cách tính từ trạm <code>A</code>):</b> Giải đúng <code>t<sub>g</sub> = 2.2 h</code> nhưng lại lấy <code>s₂ = 30 × 2.2</code> rồi điền đáp số sai <code>66 km</code> (đó là khoảng cách tới trạm <code>B</code>, không phải tới trạm <code>A</code>!).</li>
        </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Trên đồ thị <code>x–t</code>, độ dốc (hệ số góc) của mỗi đoạn thẳng biểu diễn vận tốc <code>vₓ</code>; đoạn nằm ngang có độ dốc bằng <code>0</code> (đứng yên), còn giao điểm hai đồ thị cho biết đồng thời <b>thời điểm gặp</b> (hoành độ) và <b>vị trí gặp</b> (tung độ).</p>
      `,

      exam2: {
        title: 'Tốc Độ Trung Bình Kết Hợp Chia Đôi Quãng Đường Và Chia Đôi Thời Gian',
        exam: 'Vanda Science International Competition (Grade 7)',
        twistSummary: 'Kết hợp phân đoạn theo không gian (nửa quãng đường đầu) với phân đoạn theo thời gian (hai nửa thời gian còn lại) để kiểm tra bản chất định nghĩa tốc độ trung bình.',
        answerUnit: 'km/h',
        answerTolerance: { value: 40, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập tốc độ trung bình cả hành trình...',
        acceptedAnswers: ['40'],
        statementHtml: `
          <p>Một xe thử nghiệm tự hành đi trên đường thẳng từ trạm <code>M</code> đến trạm <code>N</code>. Trên <b>nửa quãng đường đầu</b>, xe chuyển động với tốc độ không đổi <code>v₁ = 30 km/h</code>.</p>
          <p>Trên phần quãng đường còn lại, trong <b>nửa thời gian đầu</b> xe chạy với tốc độ <code>v₂ = 50 km/h</code> và trong <b>nửa thời gian cuối</b> xe chạy với tốc độ <code>v₃ = 70 km/h</code>.</p>
          <p>Tính tốc độ trung bình <code>v<sub>tb</sub></code> của xe trên toàn bộ quãng đường <code>MN</code> (theo đơn vị km/h).</p>
        `,
        hints: [
          'Đừng cộng trung bình cộng (30 + 50 + 70) ÷ 3! Hãy xét riêng nửa quãng đường sau trước: ở nửa sau xe chia đôi theo THỜI GIAN.',
          'Gọi tổng thời gian đi hết nửa quãng đường sau là t₂. Tính quãng đường nửa sau theo t₂ để suy ra tốc độ trung bình v₂₃ trên nửa quãng đường sau.',
          'Khi đã có v₁ trên nửa quãng đường đầu và v₂₃ trên nửa quãng đường sau, áp dụng định nghĩa v<sub>tb</sub> = Tổng quãng đường ÷ Tổng thời gian cho hai nửa quãng đường bằng nhau.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong vật lí, tốc độ trung bình <code>v<sub>tb</sub></code> <b>không phải</b> là trung bình cộng số học của các con số tốc độ xuất hiện trong đề, mà chỉ có một định nghĩa gốc bất khả xâm phạm: <code>v<sub>tb</sub> = Tổng quãng đường đi được ÷ Tổng thời gian chuyển động</code>. Xe đi ở chặng chậm tốn nhiều thời gian hơn nên chặng chậm sẽ "kéo nặng" tốc độ trung bình về phía nó! Bài toán này lồng hai cấu trúc đối lập nhau: nửa hành trình sau chia đều theo <i>thời gian</i>, còn toàn tuyến <code>MN</code> lại chia đều theo <i>quãng đường</i>.</p>
          <ol>
            <li><b>Mở khóa 1 (Đặt ẩn phụ hình học &amp; thời gian cho cấu trúc lồng nhau):</b> Gọi tổng quãng đường <code>MN = S</code> (mỗi nửa dài <code>S ÷ 2</code>) và tổng thời gian đi hết nửa quãng đường sau là <code>t₂</code> (mỗi nửa thời gian là <code>t₂ ÷ 2</code>).</li>
            <li><b>Mở khóa 2 (Thu gọn cụm nửa quãng đường sau bằng quy tắc chia đôi thời gian):</b> Tính tổng quãng đường đi được trong thời gian <code>t₂</code> để rút ra tốc độ trung bình tương đương <code>v₂₃</code> trên toàn bộ nửa quãng đường sau.</li>
            <li><b>Mở khóa 3 (Gộp hai nửa quãng đường bằng nhau bằng định nghĩa gốc):</b> Biểu diễn <code>t₁</code> và <code>t₂</code> theo <code>S</code>, thay vào <code>v<sub>tb</sub> = S ÷ (t₁ + t₂)</code> để khử sạch ẩn phụ <code>S</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị &amp; Thiết lập sơ đồ phân đoạn):</b> Cả ba tốc độ thành phần và đại lượng cần tìm đều dùng chung đơn vị hợp pháp <code>km/h</code> (<code>1 km/h = 1 ÷ 3.6 m/s</code>, giữ đồng bộ <code>km – h – km/h</code> để tính toán chính xác):</p>
          <ul>
            <li>Gọi tổng độ dài quãng đường <code>MN</code> là <code>S</code> (<code>S &gt; 0</code>, đơn vị <code>km</code>) ⇒ Nửa quãng đường đầu dài <code>S₁ = S ÷ 2</code> và nửa quãng đường còn lại cũng dài <code>S₂ = S ÷ 2</code>.</li>
            <li>Trên nửa quãng đường đầu (<code>S₁ = S ÷ 2</code>): xe chạy với tốc độ không đổi <code>v₁ = 30 km/h</code> hết thời gian <code>t₁</code> (giờ).</li>
            <li>Trên nửa quãng đường sau (<code>S₂ = S ÷ 2</code>): gọi tổng thời gian xe đi hết đoạn <code>S₂</code> này là <code>t₂</code> (giờ). Trong khoảng thời gian đầu <code>t₂ ÷ 2</code> xe chạy với tốc độ <code>v₂ = 50 km/h</code>; trong khoảng thời gian cuối <code>t₂ ÷ 2</code> xe chạy với tốc độ <code>v₃ = 70 km/h</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã tách bạch rõ cấu trúc 2 tầng: tầng trong chia đôi thời gian <code>t₂</code> trên chặng <code>S₂ = S ÷ 2</code>, tầng ngoài chia đôi quãng đường <code>S = S₁ + S₂</code>.</p>

          <p><b>Bước 2 (Áp dụng định nghĩa tốc độ trung bình &amp; Lập hệ thức chữ từng tầng):</b> Theo định nghĩa gốc <code>s = v × t</code> trên từng giai đoạn chuyển động thẳng đều và tính cộng tính của quãng đường – thời gian:</p>
          <ul>
            <li><b>Xét riêng nửa quãng đường sau <code>S₂</code>:</b> Quãng đường <code>S₂</code> bằng tổng hai quãng đường con đi trong hai nửa thời gian <code>t₂ ÷ 2</code>:</li>
          </ul>
          <div class="math-block">S₂ = v₂ × ${F('t₂', '2')} + v₃ × ${F('t₂', '2')} = ${F('v₂ + v₃', '2')} × t₂ ⇒ v₂₃ = ${F('S₂', 't₂')} = ${F('v₂ + v₃', '2')}</div>
          <ul>
            <li><b>Xét toàn bộ hành trình <code>MN = S</code>:</b> Thời gian đi nửa quãng đường đầu là <code>t₁ = S₁ ÷ v₁ = S ÷ (2v₁)</code>; thời gian đi nửa quãng đường sau là <code>t₂ = S₂ ÷ v₂₃ = S ÷ (2v₂₃)</code>. Tốc độ trung bình trên cả quãng đường <code>MN</code> là:</li>
          </ul>
          <div class="math-block">v<sub>tb</sub> = ${F('S', 't₁ + t₂')} = ${F('S', F('S', '2v₁') + ' + ' + F('S', '2v₂₃'))}</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong cặp công thức chữ tổng quát: trung bình cộng <code>v₂₃ = (v₂ + v₃) ÷ 2</code> cho chặng chia đôi thời gian và biểu thức tổng thời gian <code>t₁ + t₂</code> cho hai nửa quãng đường.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Trước hết thay số tính tốc độ trung bình <code>v₂₃</code> trên nửa quãng đường sau:</p>
          <div class="math-block">v₂₃ = ${F('50 km/h + 70 km/h', '2')} = ${F('120 km/h', '2')} = 60 km/h</div>
          <p>Tiếp theo, đặt nhân tử chung <code>S &gt; 0</code> ở mẫu số của biểu thức <code>v<sub>tb</sub></code> và rút gọn <code>S</code> ở cả tử lẫn mẫu từng bước một:</p>
          <div class="math-block">v<sub>tb</sub> = ${F('S', 'S × (' + F('1', '2v₁') + ' + ' + F('1', '2v₂₃') + ')')} = ${F('1', F('v₂₃ + v₁', '2 v₁ v₂₃'))} = ${F('2 v₁ v₂₃', 'v₁ + v₂₃')}</div>
          <p>Thay các giá trị <code>v₁ = 30 km/h</code> và <code>v₂₃ = 60 km/h</code> vào công thức trung bình điều hòa vừa chứng minh:</p>
          <div class="math-block">v<sub>tb</sub> = ${F('2 × (30 km/h) × (60 km/h)', '30 km/h + 60 km/h')} = ${F('3600 (km/h)²', '90 km/h')} = 40 km/h</div>
          <p>✅ <b>Chốt Bước 3:</b> Tốc độ trung bình của xe trên toàn bộ quãng đường <code>MN</code> là <code>v<sub>tb</sub> = 40 km/h</code> (hoàn toàn độc lập với độ dài <code>S</code> của đoạn đường <code>MN</code>).</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra giới hạn vật lí &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra tỉ trọng thời gian vật lí:</b> Cùng đi một độ dài <code>S ÷ 2</code>, nhưng nửa đầu xe chạy chậm ở <code>30 km/h</code> bằng một nửa tốc độ tương đương <code>60 km/h</code> của nửa sau nên xe tốn thời gian gấp đôi (<code>t₁ = 2 t₂</code>). Tính trung bình gia quyền theo thời gian: <code>(2 × 30 + 1 × 60) ÷ (2 + 1) = 120 ÷ 3 = 40 km/h</code> — khớp tuyệt đối!</li>
            <li><b>Kiểm tra bất đẳng thức trung bình điều hòa – trung bình cộng (HM &lt; AM):</b> Vì <code>v₁ = 30 km/h ≠ v₂₃ = 60 km/h</code>, tốc độ trung bình chia theo quãng đường bắt buộc phải nhỏ hơn trung bình cộng <code>(30 + 60) ÷ 2 = 45 km/h</code> và nằm trong dải <code>30 km/h &lt; 40 km/h &lt; 70 km/h</code>.</li>
            <li><b>Kiểm tra thứ nguyên:</b> <code>[(km/h)²] ÷ [km/h] = [km/h]</code>.</li>
          </ul>
          <p><b>Kết luận:</b> Tốc độ trung bình của xe trên toàn bộ quãng đường <code>MN</code> là <code>v<sub>tb</sub> = 40 km/h</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chứng minh quyền chuẩn hóa &amp; Chọn quãng đường mẫu tối ưu):</b> Vì các dữ kiện trong đề chỉ quy định tỉ lệ chia đôi (<code>1/2</code> quãng đường, <code>1/2</code> thời gian) mà không ấn định độ dài <code>MN</code> cụ thể, nên <code>v<sub>tb</sub></code> là bất biến đối với phép chọn độ dài <code>MN</code>. Để mọi phép chia đều cho số nguyên đẹp, ta chọn mỗi nửa quãng đường bằng bội chung nhỏ nhất của <code>30</code> và <code>60</code> là <code>60 km</code>, tức tổng quãng đường mẫu là <code>MN = 120 km</code>.</p>

          <p><b>Bước 2 (Tính trực tiếp thời gian từng chặng bằng số học thuần túy):</b></p>
          <ul>
            <li>Nửa quãng đường đầu dài <code>60 km</code> đi với <code>v₁ = 30 km/h</code> hết thời gian: <code>t₁ = 60 ÷ 30 = 2.0 giờ</code>.</li>
            <li>Nửa quãng đường sau dài <code>60 km</code> chia thành hai nửa thời gian bằng nhau (gọi mỗi nửa là <code>τ</code> giờ): <code>50τ + 70τ = 60 ⇔ 120τ = 60 ⇔ τ = 0.5 giờ</code>. Vậy tổng thời gian đi nửa quãng đường sau là <code>t₂ = 2τ = 1.0 giờ</code> (gồm <code>25 km</code> đầu trong <code>0.5 h</code> và <code>35 km</code> cuối trong <code>0.5 h</code>).</li>
          </ul>
          <div class="math-block">v<sub>tb</sub> = ${F('MN', 't₁ + t₂')} = ${F('120 km', '2.0 h + 1.0 h')} = ${F('120 km', '3.0 h')} = 40 km/h</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cả hai cách đều hội tụ về đúng <code>40 km/h</code>. Trong các kỳ thi trắc nghiệm hoặc điền đáp số ngắn hạn (như Vanda, IJSO, SASMO, KHTN phân loại), <b>Cách 2 (Chuẩn hóa đại lượng mẫu BCNN)</b> giúp học sinh tránh hoàn toàn phân số tầng ba lớp <code>S ÷ (S/60 + S/120)</code> rất dễ quy đồng nhầm dưới áp lực phòng thi, rút ngắn thời gian giải xuống dưới 30 giây; còn khi trình bày bài thi tự luận HSG thì dùng <b>Cách 1</b> để lấy trọn điểm biến đổi chữ tổng quát.</p>
        `,
        finalAnswerHtml: 'Tốc độ trung bình trên toàn bộ quãng đường <code>MN</code> là <code>v<sub>tb</sub> = 40 km/h</code>.',
        answerCalcHtml: 'Nửa sau chia đôi thời gian: <code>v₂₃ = (50 + 70) ÷ 2 = 60 km/h</code> ⇒ Toàn tuyến chia đôi quãng đường: <code>v<sub>tb</sub> = (2 × 30 × 60) ÷ (30 + 60) = 3600 ÷ 90 = 40 km/h</code>.',
        answerVerifyHtml: 'Thử lại với quãng đường <code>MN = 240 km</code>: nửa đầu <code>120 km</code> đi mất <code>120 ÷ 30 = 4 h</code>; nửa sau <code>120 km</code> gồm <code>1 h</code> chạy <code>50 km/h</code> (<code>50 km</code>) và <code>1 h</code> chạy <code>70 km/h</code> (<code>70 km</code>, tổng <code>120 km</code> trong <code>2 h</code>); cả chuyến đi <code>240 km</code> hết <code>4 + 2 = 6 h</code> ⇒ <code>v<sub>tb</sub> = 240 ÷ 6 = 40 km/h</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm lẫn giữa chia theo quãng đường và chia theo thời gian</div>
          <ul>
            <li><b>Bẫy 1 (Cộng trung bình cộng ngây thơ cả 3 tốc độ):</b> Lấy thẳng <code>(30 + 50 + 70) ÷ 3</code>, dẫn tới đáp số sai <code>50 km/h</code>.</li>
            <li><b>Bẫy 2 (Dùng trung bình cộng ở cả hai tầng):</b> Tính đúng <code>v₂₃ = 60 km/h</code> nhưng ở bước ghép hai nửa quãng đường lại lấy <code>(30 + 60) ÷ 2</code>, dẫn tới đáp số sai <code>45 km/h</code>.</li>
            <li><b>Bẫy 3 (Dùng ngược trung bình điều hòa cho hai nửa thời gian sau):</b> Tính sai <code>v₂₃ = 2 × 50 × 70 ÷ (50 + 70) = 58.33 km/h</code> rồi ghép tiếp với <code>30 km/h</code>, dẫn tới đáp số sai <code>39.62 km/h</code>.</li>
          </ul>
        `
      },

      exam3: {
        title: 'Đoàn Tàu Vượt Người Đi Bộ Ngược Chiều Và Băng Qua Cây Cầu',
        exam: 'Singapore Junior Physics Olympiad (SJPO Prep)',
        twistSummary: 'Vật chuyển động có kích thước dài đáng kể (chiều dài đoàn tàu L) kết hợp vận tốc tương đối khi đi ngược chiều.',
        answerUnit: 'm',
        answerTolerance: { value: 172, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập chiều dài đoàn tàu (m)...',
        acceptedAnswers: ['172'],
        statementHtml: `
          <p>Một đoàn tàu chạy thẳng đều với tốc độ không đổi <code>v</code> vượt qua một người đi bộ đang bước <b>ngược chiều</b> với đoàn tàu ở tốc độ <code>v₀ = 5.4 km/h</code> hết khoảng thời gian <code>t₁ = 8 giây</code> (tính từ lúc đầu tàu ngang qua người đó đến lúc đuôi tàu vừa rời qua người đó).</p>
          <p>Ngay sau đó, đoàn tàu giữ nguyên tốc độ <code>v</code> và đi qua trọn vẹn một cây cầu thẳng dài <code>L<sub>c</sub> = 328 m</code> hết thời gian <code>t₂ = 25 giây</code> (tính từ lúc đầu tàu chạm đầu cầu đến lúc đuôi tàu vừa rời khỏi cuối cầu).</p>
          <p>Tính chiều dài <code>L</code> của đoàn tàu (theo đơn vị m).</p>
        `,
        hints: [
          'Đổi tốc độ người đi bộ v₀ = 5.4 km/h ra đơn vị chuẩn m/s trước khi lập phương trình (chia cho 3.6).',
          'Trong hệ quy chiếu gắn với người đi bộ ngược chiều, đoàn tàu trôi qua mặt người với tốc độ tương đối (v + v₀) trên đúng quãng đường bằng chiều dài tàu L.',
          'Khi tàu qua cầu dài L<sub>c</sub>, tính từ lúc đầu tàu chạm cầu đến lúc đuôi tàu rời cầu, đầu tàu đã đi được quãng đường (L + L<sub>c</sub>) với tốc độ v trong t₂ = 25 s.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khác với chiếc xe con có thể coi là chất điểm trên quãng đường hàng trăm kilômét, đoàn tàu có chiều dài <code>L</code> sánh ngang với chiều dài cây cầu <code>L<sub>c</sub> = 328 m</code> nên <b>tuyệt đối không được coi tàu là một chất điểm</b>! Để không bao giờ nhầm quãng đường của một vật có kích thước dài, nguyên tắc vàng của cơ học là gắn một chiếc đèn đánh dấu cố định tại <b>mũi đầu tàu</b> (hoặc chót đuôi tàu) rồi đo chính xác độ dời của riêng điểm mốc đó giữa hai thời điểm đầu và cuối.</p>
          <ol>
            <li><b>Mở khóa 1 (Đồng nhất đơn vị chuẩn SI ngay từ dòng đầu):</b> Đổi tốc độ người đi bộ <code>v₀ = 5.4 km/h</code> sang <code>m/s</code> để khớp hoàn toàn với các dữ kiện thời gian (<code>giây</code>) và chiều dài (<code>mét</code>).</li>
            <li><b>Mở khóa 2 (Hệ quy chiếu người đi bộ cho sự kiện 1):</b> Khi hai vật chuyển động ngược chiều nhau, tốc độ tương đối của tàu so với người là <code>v + v₀</code>, giúp biến người đi bộ thành một "cột mốc đứng yên" mà cả thân tàu dài <code>L</code> trôi qua trong <code>t₁ = 8 s</code>.</li>
            <li><b>Mở khóa 3 (Theo dõi mũi đầu tàu khi qua cầu cho sự kiện 2):</b> Khi đuôi tàu vừa rời cuối cầu thì mũi đầu tàu đã tiến xa khỏi cuối cầu đúng một đoạn bằng chiều dài tàu <code>L</code>, nghĩa là đầu tàu đi được tổng quãng đường <code>L + L<sub>c</sub></code> trong <code>t₂ = 25 s</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn SI &amp; Chọn điểm mốc trên đoàn tàu):</b> Ta quy đổi toàn bộ dữ kiện về hệ đơn vị chuẩn SI <code>(m, s, m/s)</code> với hệ số chuyển đổi <code>1 km/h = 1000 m ÷ 3600 s = (1 ÷ 3.6) m/s</code>:</p>
          <ul>
            <li>Tốc độ của người đi bộ ngược chiều đoàn tàu: <code>v₀ = 5.4 km/h = (5.4 ÷ 3.6) m/s = 1.5 m/s</code>.</li>
            <li>Thời gian đoàn tàu vượt hết qua người đi bộ: <code>t₁ = 8 s</code>.</li>
            <li>Chiều dài cây cầu thẳng đứng yên đối với mặt đất: <code>L<sub>c</sub> = 328 m</code>; thời gian tàu đi qua trọn vẹn cây cầu: <code>t₂ = 25 s</code>.</li>
            <li><b>Đặt ẩn &amp; điều kiện:</b> Gọi chiều dài đoàn tàu là <code>L</code> (đơn vị <code>m</code>, <code>L &gt; 0</code>) và tốc độ không đổi của đoàn tàu đối với mặt đất là <code>v</code> (đơn vị <code>m/s</code>, <code>v &gt; 0</code>). Chọn điểm mốc <code>M</code> gắn cố định tại chính mũi đầu tàu để theo dõi quãng đường.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã đồng bộ hoàn toàn sang chuẩn SI với <code>v₀ = 1.5 m/s</code> và thiết lập hai ẩn chuẩn <code>(L, v)</code> gắn với điểm mốc mũi đầu tàu.</p>

          <p><b>Bước 2 (Áp dụng công thức cộng vận tốc tương đối &amp; Lập hệ phương trình chữ):</b> Ta xét lần lượt hai quá trình chuyển động thẳng đều của đoàn tàu:</p>
          <ul>
            <li><b>Quá trình 1 (Tàu vượt người đi bộ ngược chiều):</b> Trong hệ quy chiếu gắn với người đi bộ, người đó đứng yên còn đoàn tàu chuyển động ngược lại với tốc độ tương đối bằng tổng hai tốc độ <code>v<sub>tđ</sub> = v + v₀</code>. Tính từ lúc mũi tàu ngang qua người đến lúc đuôi tàu vừa rời người, đoàn tàu đã dịch chuyển tương đối đối với người một đoạn đúng bằng chiều dài thân tàu <code>L</code>:</li>
          </ul>
          <div class="math-block">L = (v + v₀) × t₁ &nbsp; (1)</div>
          <ul>
            <li><b>Quá trình 2 (Tàu băng qua trọn vẹn cây cầu dài <code>L<sub>c</sub></code>):</b> Trong hệ quy chiếu gắn với cây cầu (mặt đất), tại thời điểm đầu (<code>τ = 0</code>) mũi đầu tàu chạm đầu cầu; tại thời điểm cuối (<code>τ = t₂</code>) đuôi tàu vừa rời cuối cầu nên mũi đầu tàu nằm ở phía trước cuối cầu một đoạn đúng bằng <code>L</code>. Do đó quãng đường mũi đầu tàu đã chạy so với mặt đất là <code>S₂ = L<sub>c</sub> + L</code>:</li>
          </ul>
          <div class="math-block">L + L<sub>c</sub> = v × t₂ &nbsp; (2)</div>
          <p>✅ <b>Chốt Bước 2:</b> Thu được hệ hai phương trình bậc nhất hai ẩn <code>L = (v + v₀)t₁</code> và <code>L + L<sub>c</sub> = v t₂</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Thế biểu thức <code>L = (v + v₀)t₁</code> từ phương trình <code>(1)</code> vào phương trình <code>(2)</code> để khử <code>L</code> và giải tìm tốc độ <code>v</code> trước:</p>
          <div class="math-block">(v + v₀) t₁ + L<sub>c</sub> = v t₂ ⇔ v t₁ + v₀ t₁ + L<sub>c</sub> = v t₂ ⇔ (t₂ − t₁) v = L<sub>c</sub> + v₀ t₁</div>
          <p>Chia cả hai vế cho <code>(t₂ − t₁) &gt; 0</code> rồi thay số chuẩn SI vào từng đại lượng:</p>
          <div class="math-block">v = ${F('L<sub>c</sub> + v₀ t₁', 't₂ − t₁')} = ${F('328 m + (1.5 m/s) × (8 s)', '25 s − 8 s')} = ${F('328 m + 12 m', '17 s')} = ${F('340 m', '17 s')} = 20 m/s</div>
          <p>Thay giá trị <code>v = 20 m/s</code> (tức <code>20 × 3.6 = 72 km/h</code>) ngược trở lại phương trình <code>(1)</code> để tính chiều dài đoàn tàu <code>L</code>:</p>
          <div class="math-block">L = (v + v₀) × t₁ = (20 m/s + 1.5 m/s) × (8 s) = (21.5 m/s) × (8 s) = 172 m</div>
          <p>✅ <b>Chốt Bước 3:</b> Tốc độ đoàn tàu là <code>v = 20 m/s</code> và chiều dài đoàn tàu là <code>L = 172 m</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra thứ nguyên &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại sự kiện vượt người đi bộ:</b> Thời gian vượt là <code>t₁ = L ÷ (v + v₀) = 172 m ÷ (20 + 1.5) m/s = 172 ÷ 21.5 = 8.0 s</code> (khớp chính xác dữ kiện 1).</li>
            <li><b>Thử lại sự kiện qua cầu:</b> Tổng quãng đường đầu tàu chạy là <code>L + L<sub>c</sub> = 172 m + 328 m = 500 m</code>; thời gian qua cầu là <code>t₂ = 500 m ÷ 20 m/s = 25.0 s</code> (khớp chính xác dữ kiện 2).</li>
            <li><b>Kiểm tra thứ nguyên &amp; thực tế kỹ thuật:</b> <code>[L] = [m/s] × [s] = [m]</code>; đoàn tàu dài <code>172 m</code> (khoảng 7–8 toa tiêu chuẩn) chạy ở tốc độ <code>72 km/h</code> hoàn toàn phù hợp thực tế đường sắt.</li>
          </ul>
          <p><b>Kết luận:</b> Chiều dài của đoàn tàu là <code>L = 172 m</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Biểu diễn hoàn toàn trong hệ quy chiếu mặt đất không cần đổi hệ quy chiếu động):</b> Xét đối với mặt đất trong <code>t₁ = 8 s</code> vượt người đi bộ: giả sử lúc đầu cả đầu tàu và người cùng ở vạch <code>O</code>. Sau <code>8 s</code>, người đi bộ lùi về phía đuôi tàu được một đoạn <code>s<sub>người</sub> = v₀ t₁ = 1.5 × 8 = 12 m</code>, trong khi đầu tàu tiến về phía trước được đoạn <code>s<sub>tàu1</sub> = 8v</code>. Lúc này đuôi tàu vừa gặp người nên khoảng cách từ đầu tàu đến người chính là chiều dài tàu: <code>L = 8v + 12</code> hay quãng đường tàu chạy trong <code>8 s</code> là <code>8v = L − 12</code>.</p>

          <p><b>Bước 2 (Khử trực tiếp ẩn <code>L</code> bằng hiệu hai quãng đường tàu chạy):</b> Trong <code>25 s</code> qua cầu, tàu chạy quãng đường <code>25v = L + 328</code>. Lấy quãng đường tàu chạy trong <code>25 s</code> trừ đi quãng đường tàu chạy trong <code>8 s</code>, ẩn <code>L</code> tự triệt tiêu ngay lập tức:</p>
          <div class="math-block">25v − 8v = (L + 328) − (L − 12) ⇔ 17v = 340 ⇒ v = 20 m/s ⇒ L = 25 × 20 − 328 = 500 − 328 = 172 m</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho đúng <code>L = 172 m</code> như Cách 1 nhưng mang lại góc nhìn hình học trực quan tuyệt vời trên mặt đất: "Tàu chạy thêm <code>25 − 8 = 17 giây</code> chính là để đi hết chiều dài cây cầu <code>328 m</code> cộng bù thêm <code>12 m</code> mà người đi bộ đã bước đỡ cho tàu ở lần đầu!". Khi gặp học sinh lớp 6–7 chưa quen khái niệm hệ quy chiếu chuyển động tương đối, <b>Cách 2</b> vẽ trên mặt đất giúp kiểm chứng dấu <code>(+)</code> hay <code>(−)</code> chắc chắn không bao giờ nhầm.</p>
        `,
        finalAnswerHtml: 'Đoàn tàu có chiều dài <code>L = 172 m</code> (chạy với tốc độ <code>v = 20 m/s = 72 km/h</code>).',
        answerCalcHtml: '<code>v₀ = 5.4 ÷ 3.6 = 1.5 m/s</code> ⇒ <code>(25 − 8)v = 328 + 1.5 × 8 = 340 ⇒ v = 20 m/s</code> ⇒ <code>L = (20 + 1.5) × 8 = 172 m</code>.',
        answerVerifyHtml: 'Thử lại độc lập cả hai phương trình gốc: (1) Vượt người ngược chiều: <code>172 m ÷ (20 + 1.5) m/s = 172 ÷ 21.5 = 8 s</code>; (2) Qua cầu hoàn toàn: <code>(172 m + 328 m) ÷ 20 m/s = 500 ÷ 20 = 25 s</code> (nghiệm duy nhất khớp tuyệt đối).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên chiều dài tàu khi qua cầu &amp; Sai hệ đơn vị vận tốc</div>
          <ul>
            <li><b>Bẫy 1 (Quên cộng chiều dài đoàn tàu <code>L</code> khi qua cầu):</b> Tưởng tàu qua cầu chỉ đi quãng đường bằng chiều dài cầu nên viết <code>328 = 25v ⇒ v = 13.12 m/s</code>, dẫn tới đáp số sai <code>L = 116.96 m</code>.</li>
            <li><b>Bẫy 2 (Quên đổi đơn vị <code>v₀ = 5.4 km/h</code> sang <code>1.5 m/s</code>):</b> Để nguyên con số <code>5.4</code> ghép với <code>m</code> và <code>s</code> trong phương trình <code>L = 8(v + 5.4)</code>, giải ra <code>17v = 371.2</code> dẫn tới đáp số sai <code>L ≈ 217.88 m</code>.</li>
            <li><b>Bẫy 3 (Trừ nhầm vận tốc tương đối <code>v − v₀</code> như chuyển động cùng chiều):</b> Viết nhầm <code>L = 8(v − 1.5)</code> thay vì <code>8(v + 1.5)</code> cho người đi bộ ngược chiều, dẫn tới đáp số sai <code>L ≈ 136.71 m</code>.</li>
          </ul>
        `
      },

      exam4: {
        title: 'Drone Giám Sát Bay Con Thoi Giữa Hai Xe Và Hạ Cánh Trước Khi Chạm Mặt',
        exam: 'Tạp Chí Kvant Junior & Tuyển Chọn HSG KHTN 7',
        twistSummary: 'Tổng vô hạn chặng bay zíc-zắc được giải bằng bất biến trục thời gian, kết hợp điều kiện ngắt hành trình sớm 15 phút trước khi hai xe gặp nhau.',
        answerUnit: 'km',
        answerTolerance: { value: 75, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập tổng quãng đường drone tự bay...',
        acceptedAnswers: ['75'],
        statementHtml: `
          <p>Hai trạm <code>P</code> và <code>Q</code> nằm trên một đường thẳng cách nhau <code>PQ = 96 km</code>. Đúng lúc <code>7:00</code>, xe tải xuất phát từ <code>P</code> chạy đều về <code>Q</code> với tốc độ <code>v₁ = 28 km/h</code>, đồng thời xe khách xuất phát từ <code>Q</code> chạy đều về <code>P</code> với tốc độ <code>v₂ = 36 km/h</code>.</p>
          <p>Cũng đúng lúc <code>7:00</code>, một thiết bị bay giám sát (drone) rời nóc xe tải bay thẳng về phía xe khách với tốc độ không đổi <code>u = 60 km/h</code>; mỗi khi gặp xe khách nó lập tức quay đầu bay về gặp xe tải, rồi lại đảo chiều bay sang xe khách (thời gian quay đầu không đáng kể). Đúng <code>15 phút</code> trước thời điểm hai xe gặp nhau, drone đáp cố định xuống nóc xe tải để sạc pin.</p>
          <p>Tính tổng quãng đường <code>S</code> mà drone đã tự bay trên không (theo đơn vị km).</p>
        `,
        hints: [
          'Không cần tính từng chặng zíc-zắc thứ nhất, thứ hai... vì tốc độ tự bay trên không của drone luôn không đổi bằng u = 60 km/h!',
          'Hãy tính tổng thời gian T từ lúc 7:00 cho đến lúc xe tải và xe khách gặp nhau trên đường thẳng PQ.',
          'Vì drone hạ cánh sớm hơn thời điểm hai xe gặp nhau 15 phút (= 0.25 giờ), hãy lấy T trừ đi 0.25 giờ để tìm thời gian bay thực tế của drone.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là biến thể hiện đại có cài chốt chặn thời gian của bài toán kinh điển từng được đem ra đố nhà toán học thiên tài John von Neumann. Nếu nhìn theo <i>không gian</i>, quỹ đạo của drone là một đường gấp khúc đảo chiều liên tiếp với độ dài các đoạn ngắn dần khiến học sinh dễ hoảng sợ lao vào tính từng chặng lẻ <code>s₁, s₂, s₃...</code>. Nhưng nếu nhìn sang <b>trục thời gian</b>, bài toán trở nên trong suốt: vì tốc độ (độ lớn vận tốc) của drone luôn không đổi bằng <code>u = 60 km/h</code> ở cả chiều đi lẫn chiều về và thời gian quay đầu bằng <code>0</code>, tổng quãng đường <code>S</code> đơn giản bằng tích <code>u × t<sub>bay</sub></code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Đổi đơn vị thời gian về chuẩn giờ đồng bộ):</b> Quy đổi khoảng thời gian hạ cánh sớm <code>Δt₀ = 15 phút</code> sang đơn vị <code>giờ</code> để khớp với hệ <code>(km, h, km/h)</code>.</li>
            <li><b>Mở khóa 2 (Tìm tổng thời gian <code>T</code> đến lúc hai xe gặp nhau):</b> Xe tải và xe khách chuyển động thẳng đều ngược chiều không bị ảnh hưởng bởi drone nên thời gian từ <code>7:00</code> tới lúc hai xe chạm mặt là <code>T = PQ ÷ (v₁ + v₂)</code>.</li>
            <li><b>Mở khóa 3 (Áp dụng bất biến tốc độ trên khoảng thời gian bay thực tế):</b> Trừ khoảng ngắt sạc pin sớm <code>t<sub>bay</sub> = T − Δt₀</code> rồi nhân với tốc độ tự bay không đổi <code>u = 60 km/h</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị đồng bộ &amp; Phân tích bất biến chuyển động):</b> Ta quy đổi toàn bộ thông số về hệ đơn vị đồng bộ <code>(km, h, km/h)</code>:</p>
          <ul>
            <li>Khoảng cách ban đầu lúc <code>7:00</code> (chọn làm gốc thời gian <code>t = 0</code>) giữa hai xe: <code>PQ = L = 96 km</code>.</li>
            <li>Tốc độ xe tải (từ <code>P → Q</code>): <code>v₁ = 28 km/h</code>; tốc độ xe khách (từ <code>Q → P</code>): <code>v₂ = 36 km/h</code>.</li>
            <li>Tốc độ tự bay trên không của drone (không đổi trên mọi chặng xuôi – ngược): <code>u = 60 km/h</code> (lưu ý <code>u &gt; v₁</code> và <code>u &gt; v₂</code> nên drone luôn đuổi kịp và bay qua lại giữa hai xe).</li>
            <li>Khoảng thời gian drone ngừng bay trước lúc hai xe gặp nhau: <code>Δt₀ = 15 phút = (15 ÷ 60) giờ = 0.25 giờ</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã đổi chuẩn <code>Δt₀ = 0.25 h</code> và nhận diện bất biến cốt lõi: suốt thời gian <code>t<sub>bay</sub></code> còn ở trên không, tốc độ của drone luôn bằng <code>u = 60 km/h</code> không phụ thuộc chiều bay.</p>

          <p><b>Bước 2 (Áp dụng quy luật tiếp cận hai xe ngược chiều &amp; Lập biểu thức chữ cho <code>S</code>):</b></p>
          <ul>
            <li>Hai xe xuất phát cùng lúc tại hai đầu đoạn thẳng <code>PQ = L</code> và chuyển động thẳng đều ngược chiều nhau, nên khoảng cách giữa chúng giảm đều với tốc độ tiếp cận <code>v<sub>tiếp cận</sub> = v₁ + v₂</code>. Thời gian <code>T</code> từ lúc xuất phát đến khi hai xe gặp nhau là:</li>
          </ul>
          <div class="math-block">T = ${F('L', 'v₁ + v₂')}</div>
          <ul>
            <li>Vì drone xuất phát cùng lúc <code>t = 0</code> và hạ cánh cố định xuống xe tải để sạc pin đúng <code>Δt₀</code> giờ trước thời điểm <code>T</code>, tổng thời gian drone thực sự tự bay trên không là <code>t<sub>bay</sub> = T − Δt₀</code> (điều kiện có nghĩa vật lí: <code>T &gt; Δt₀</code>). Khi tốc độ <code>u</code> không đổi trên mọi chặng con <code>Δt<sub>k</sub></code>, tổng quãng đường tự bay là:</li>
          </ul>
          <div class="math-block">S = u × Δt₁ + u × Δt₂ + … = u × (Δt₁ + Δt₂ + …) = u × t<sub>bay</sub> = u × (${F('L', 'v₁ + v₂')} − Δt₀)</div>
          <p>✅ <b>Chốt Bước 2:</b> Đã rút gọn tổng mọi đoạn đường gấp khúc thành một công thức tường minh duy nhất <code>S = u × [L ÷ (v₁ + v₂) − Δt₀]</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Trước hết tính tổng tốc độ tiếp cận của hai xe và thời gian <code>T</code> tới lúc hai xe gặp nhau:</p>
          <div class="math-block">v₁ + v₂ = 28 km/h + 36 km/h = 64 km/h</div>
          <div class="math-block">T = ${F('96 km', '64 km/h')} = ${F('3', '2')} h = 1.5 giờ &nbsp; (tức hai xe gặp nhau lúc 8:30)</div>
          <p>Tiếp theo tính thời gian drone thực sự tự bay trên không <code>t<sub>bay</sub></code> (kết thúc lúc <code>8:15</code>):</p>
          <div class="math-block">t<sub>bay</sub> = T − Δt₀ = 1.5 h − 0.25 h = 1.25 giờ</div>
          <p>Nhân tốc độ không đổi <code>u</code> với <code>t<sub>bay</sub></code> để tìm tổng quãng đường drone tự bay:</p>
          <div class="math-block">S = u × t<sub>bay</sub> = (60 km/h) × (1.25 h) = 60 × ${F('5', '4')} km = 15 × 5 km = 75 km</div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng quãng đường mà drone đã tự bay trên không là <code>S = 75 km</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra thứ nguyên &amp; Kết luận):</b></p>
          <ul>
            <li><b>Đối chiếu vị trí hai xe:</b> Lúc <code>8:15</code> (<code>t = 1.25 h</code>), xe tải đi được <code>28 × 1.25 = 35 km</code>, xe khách đi được <code>36 × 1.25 = 45 km</code>, tổng hai xe đã đi <code>35 + 45 = 80 km</code> và còn cách nhau <code>96 − 80 = 16 km</code>. Trong <code>0.25 h</code> cuối cùng, hai xe đi tiếp <code>28 × 0.25 + 36 × 0.25 = 7 + 9 = 16 km</code> và gặp nhau vừa khít tại mốc <code>42 km</code> cách <code>P</code> lúc <code>8:30</code>!</li>
            <li><b>Kiểm tra so sánh tốc độ:</b> Vì tốc độ drone (<code>60 km/h</code>) gần bằng tổng tốc độ hai xe (<code>64 km/h</code>), nên trong cùng thời gian <code>1.25 h</code> mà hai xe gộp lại đi được <code>80 km</code>, drone phải bay được quãng đường hơi nhỏ hơn <code>80 km</code> một chút: <code>75 km &lt; 80 km</code> (tỉ lệ <code>75 : 80 = 15 : 16 = 60 : 64</code> chuẩn xác 100%!).</li>
            <li><b>Kiểm tra thứ nguyên:</b> <code>[S] = [km/h] × [h] = [km]</code>.</li>
          </ul>
          <p><b>Kết luận:</b> Tổng quãng đường drone đã tự bay trên không là <code>S = 75 km</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tính độ thu hẹp khoảng cách của hai xe trong giai đoạn drone hoạt động):</b> Khi còn cách thời điểm gặp nhau đúng <code>Δt₀ = 0.25 giờ</code>, khoảng cách giữa xe tải và xe khách trên đường thẳng <code>PQ</code> là <code>d<sub>cuối</sub> = (v₁ + v₂) × Δt₀ = (28 + 36) × 0.25 = 64 × 0.25 = 16 km</code>. Như vậy, trong suốt khoảng thời gian drone đang bay trên không, hai xe đã thu hẹp khoảng cách được một lượng tổng cộng là <code>ΔD = PQ − d<sub>cuối</sub> = 96 km − 16 km = 80 km</code>.</p>

          <p><b>Bước 2 (Sử dụng tỉ số quãng đường tỉ lệ thuận với tốc độ trong cùng thời gian):</b> Vì drone bay liên tục trong đúng khoảng thời gian hai xe thu hẹp đoạn <code>ΔD = 80 km</code>, tỉ số giữa quãng đường drone bay <code>S</code> và độ thu hẹp khoảng cách <code>ΔD</code> đúng bằng tỉ số giữa tốc độ drone <code>u</code> và tốc độ tiếp cận <code>(v₁ + v₂)</code>:</p>
          <div class="math-block">${F('S', 'ΔD')} = ${F('u', 'v₁ + v₂')} ⇒ S = ΔD × ${F('u', 'v₁ + v₂')} = 80 km × ${F('60', '28 + 36')} = 80 × ${F('15', '16')} = 75 km</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho kết quả <code>S = 75 km</code> trùng khít với Cách 1 mà không cần tính riêng thời điểm hai xe gặp nhau <code>T = 1.5 h</code>. Đặc biệt, trong nhiều đề thi HSG biến tấu kiểu <i>"Drone dừng bay ngay khi hai xe còn cách nhau <code>16 km</code>"</i> (cho khoảng cách còn lại thay vì cho thời gian dừng sớm <code>15 phút</code>), <b>Cách 2</b> giải trực tiếp trong đúng một phép nhân tỉ lệ <code>(96 − 16) × 60 ÷ 64 = 75 km</code> cực kỳ sắc bén!</p>
        `,
        finalAnswerHtml: 'Tổng quãng đường drone đã tự bay trên không là <code>S = 75 km</code>.',
        answerCalcHtml: '<code>T = 96 ÷ (28 + 36) = 96 ÷ 64 = 1.5 h</code> ⇒ <code>t<sub>bay</sub> = 1.5 − (15 ÷ 60) = 1.25 h</code> ⇒ <code>S = 60 × 1.25 = 75 km</code>.',
        answerVerifyHtml: 'Kiểm tra tỉ lệ quãng đường trong cùng khoảng thời gian <code>1.25 h</code>: tổng quãng đường xe tải và xe khách đi được là <code>28 × 1.25 + 36 × 1.25 = 35 + 45 = 80 km</code>; tỉ số tốc độ <code>u ÷ (v₁ + v₂) = 60 ÷ 64 = 15/16</code> ⇒ <code>S = 80 × (15/16) = 75 km</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên mốc hạ cánh sớm &amp; Đổi sai đơn vị phút – giờ</div>
          <ul>
            <li><b>Bẫy 1 (Nhân máy móc theo bài toán con ruồi cổ điển quên trừ 15 phút):</b> Vừa tìm được <code>T = 1.5 h</code> đã vội lấy ngay <code>60 × 1.5</code>, dẫn tới đáp số sai <code>90 km</code>.</li>
            <li><b>Bẫy 2 (Đổi nhầm hệ thập phân <code>15 phút = 0.15 giờ</code>):</b> Quên chia cho <code>60</code> nên lấy <code>t<sub>bay</sub> = 1.5 − 0.15 = 1.35 giờ</code>, nhân với <code>60</code> dẫn tới đáp số sai <code>81 km</code>.</li>
            <li><b>Bẫy 3 (Cộng thêm cả quãng đường nằm trên nóc xe tải lúc sạc pin):</b> Đề hỏi quãng đường drone <i>tự bay trên không</i>, nếu cộng thêm đoạn xe tải chở drone trong <code>0.25 h</code> cuối (<code>28 × 0.25 = 7 km</code>) sẽ ra đáp số sai <code>82 km</code>.</li>
          </ul>
        `
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 102 — ĐÒN BẨY, KHỐI LƯỢNG RIÊNG & LỰC ĐẨY ARCHIMEDES
       ====================================================================== */
    {
      id: 102,
      grade: 1,
      domain: 'mech',
      curriculumRank: 2,
      traditions: ['ru_eu', 'vn'],
      topic: 'Chuyên đề 102: Đòn bẩy, Khối lượng riêng & Lực đẩy Archimedes',
      shortTitle: 'Đòn Bẩy, Khối Lượng Riêng & Lực Đẩy Archimedes',
      title: 'Cân Thủy Tĩnh Archimedes Xác Định Khối Lượng Riêng Hợp Kim',
      exam: 'KHTN 8 Định Hướng Chuyên & Trường Phái Perelman Nga',
      stars: 3,
      vizId: 'phys_102_archimedes',
      vizTitle: 'Thí Nghiệm Cân Thủy Tĩnh Lực Kế & Lực Đẩy Archimedes',
      vizGuideHtml: 'Kéo thanh trượt độ sâu nhúng vật vào cốc nước để theo dõi thể tích phần chìm, véc-tơ lực đẩy <code>F<sub>A</sub></code> và độ giảm số chỉ lực kế.',
      answerUnit: 'kg/m³',
      answerTolerance: { value: 2700, relTol: 0.005, absTol: 1 },
      answerPlaceholder: 'Nhập khối lượng riêng của hợp kim...',
      acceptedAnswers: ['2700'],
      statementHtml: `
        <p>Treo một khối hợp kim đặc không thấm nước vào móc của một lực kế nhạy: khi đặt ngoài không khí, lực kế chỉ <code>P = 13.5 N</code>. Khi nhúng khối hợp kim chìm hoàn toàn vào trong bình nước nguyên chất (vật lơ lửng không chạm đáy và thành bình), số chỉ của lực kế giảm xuống còn <code>F = 8.5 N</code>.</p>
        <p>Biết khối lượng riêng của nước là <code>D₀ = 1000 kg/m³</code>, hệ số trọng trường <code>g = 10 N/kg</code> và bỏ qua lực đẩy Archimedes của không khí.</p>
        <p>Tính khối lượng riêng <code>D</code> của khối hợp kim đó (theo đơn vị kg/m³).</p>
      `,
      hints: [
        'Độ giảm số chỉ lực kế khi nhúng vật từ không khí vào nước chính bằng độ lớn lực đẩy Archimedes F<sub>A</sub> của nước tác dụng lên vật.',
        'Từ F<sub>A</sub> = d₀ × V = (D₀ × g) × V, hãy tính thể tích V của khối hợp kim.',
        'Tính khối lượng m = P ÷ g rồi lấy D = m ÷ V (hoặc dùng tỉ số trực tiếp D ÷ D₀ = P ÷ F<sub>A</sub>).'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Đây chính là nguyên lý <b>cân thủy tĩnh</b> bất hủ mà Archimedes phát minh để giám định chiếc vương miện của vua Hiero mà không cần cưa cắt hay đo đạc hình dạng vật! Một khối hợp kim đặc dù lồi lõm phức tạp đến đâu, khi nhúng chìm hoàn toàn vào nước nguyên chất cũng chiếm chỗ một thể tích nước đúng bằng thể tích thật <code>V</code> của nó. Số chỉ lực kế giảm đi từ <code>P</code> xuống <code>F</code> không phải vì khối lượng vật giảm, mà vì nước đã tác dụng một lực nâng thẳng đứng hướng lên <code>F<sub>A</sub></code> đỡ bớt một phần trọng lượng cho lò xo lực kế!</p>
        <ol>
          <li><b>Mở khóa 1 (Tách riêng lực đẩy Archimedes từ độ hụt số chỉ lực kế):</b> Vẽ sơ đồ cân bằng 3 lực khi vật lơ lửng trong nước (<code>F + F<sub>A</sub> = P</code>) để tính chính xác <code>F<sub>A</sub> = P − F</code> (tuyệt đối không nhầm <code>F</code> là <code>F<sub>A</sub></code>!).</li>
          <li><b>Mở khóa 2 (Giải mã thể tích chiếm chỗ <code>V</code> nhờ nước nguyên chất đã biết <code>D₀</code>):</b> Áp dụng công thức <code>F<sub>A</sub> = D₀ g V</code> với vật đặc nhúng chìm hoàn toàn để tìm thể tích <code>V</code> của khối hợp kim theo đơn vị chuẩn <code>m³</code>.</li>
          <li><b>Mở khóa 3 (Kết hợp khối lượng thực ngoài không khí để chốt khối lượng riêng):</b> Lấy khối lượng <code>m = P ÷ g</code> chia cho thể tích <code>V</code> vừa tìm được để suy ra khối lượng riêng chuẩn SI <code>D = m ÷ V</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Tính qua thể tích V ★',
          title: 'Phân tích cân bằng lực tĩnh học để tìm thể tích V và khối lượng m chuẩn SI',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị chuẩn SI &amp; Thiết lập mô hình lực):</b> Toàn bộ số liệu đề bài đã được cung cấp trực tiếp trong hệ đơn vị chuẩn quốc tế SI:</p>
            <ul>
              <li>Số chỉ lực kế khi treo khối hợp kim cân bằng ngoài không khí (chính bằng trọng lượng thực của vật khi bỏ qua lực đẩy không khí): <code>P = 13.5 N</code>.</li>
              <li>Số chỉ lực kế (lực căng dây treo) khi khối hợp kim nhúng chìm hoàn toàn và đứng cân bằng trong nước (không chạm đáy hay thành bình): <code>F = 8.5 N</code>.</li>
              <li>Khối lượng riêng của nước nguyên chất: <code>D₀ = 1000 kg/m³</code>; hệ số trọng trường: <code>g = 10 N/kg</code> ⇒ trọng lượng riêng của nước là <code>d₀ = D₀ × g = 10000 N/m³</code>.</li>
              <li><b>Mô hình vật lí:</b> Gọi <code>m</code> (<code>kg</code>), <code>V</code> (<code>m³</code>) và <code>D</code> (<code>kg/m³</code>) lần lượt là khối lượng, thể tích toàn phần và khối lượng riêng của khối hợp kim đặc không thấm nước. Vì vật đặc và chìm hoàn toàn nên thể tích phần nước bị chiếm chỗ đúng bằng thể tích vật: <code>V<sub>chìm</sub> = V</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Đã xác lập hệ đơn vị chuẩn SI <code>(N, kg, m³, kg/m³)</code> và điều kiện hình học <code>V<sub>chìm</sub> = V</code> cho vật đặc nhúng chìm hoàn toàn.</p>

            <p><b>Bước 2 (Áp dụng điều kiện cân bằng tĩnh học &amp; Định luật Archimedes):</b> Khi khối hợp kim đứng yên lơ lửng dưới móc lực kế trong lòng nước, vật chịu tác dụng của 3 lực cùng phương thẳng đứng: trọng lực <code>P</code> hướng xuống dưới, lực kéo của lực kế <code>F</code> hướng lên trên và lực đẩy Archimedes <code>F<sub>A</sub></code> của nước hướng lên trên. Điều kiện cân bằng hợp lực cho ta hệ phương trình chữ:</p>
            <div class="math-block">F + F<sub>A</sub> = P ⇒ F<sub>A</sub> = P − F</div>
            <div class="math-block">F<sub>A</sub> = d₀ × V = D₀ × g × V; &nbsp; P = m × g; &nbsp; D = ${F('m', 'V')}</div>
            <ul>
              <li>Phương trình thứ nhất cho phép đo gián tiếp độ lớn lực đẩy Archimedes bằng hiệu hai số chỉ lực kế.</li>
              <li>Phương trình thứ hai và thứ ba cho phép rút độc lập thể tích <code>V</code> và khối lượng <code>m</code> từ các đại lượng đã biết <code>(P, F, D₀, g)</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Thiết lập trọn vẹn bộ ba hệ thức vật lí liên kết số chỉ lực kế với thể tích <code>V</code>, khối lượng <code>m</code> và khối lượng riêng <code>D</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Trước hết tính độ lớn lực đẩy Archimedes <code>F<sub>A</sub></code> của nước tác dụng lên khối hợp kim:</p>
            <div class="math-block">F<sub>A</sub> = P − F = 13.5 N − 8.5 N = 5.0 N</div>
            <p>Từ <code>F<sub>A</sub> = D₀ g V</code>, chia cả hai vế cho <code>(D₀ g)</code> để tính thể tích <code>V</code> của khối hợp kim:</p>
            <div class="math-block">V = ${F('F<sub>A</sub>', 'D₀ × g')} = ${F('5.0 N', '(1000 kg/m³) × (10 N/kg)')} = ${F('5.0 N', '10000 N/m³')} = 0.0005 m³ &nbsp; (tức 500 cm³)</div>
            <p>Từ trọng lượng ngoài không khí <code>P = m g</code>, tính khối lượng thực <code>m</code> của khối hợp kim rồi chia cho thể tích <code>V</code>:</p>
            <div class="math-block">m = ${F('P', 'g')} = ${F('13.5 N', '10 N/kg')} = 1.35 kg</div>
            <div class="math-block">D = ${F('m', 'V')} = ${F('1.35 kg', '0.0005 m³')} = ${F('13500', '5')} kg/m³ = 2700 kg/m³</div>
            <p>✅ <b>Chốt Bước 3:</b> Khối lượng riêng của khối hợp kim là <code>D = 2700 kg/m³</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra thứ nguyên &amp; Kết luận):</b></p>
            <ul>
              <li><b>Thử lại số chỉ lực kế ở cả hai trạng thái:</b> Một khối đặc thể tích <code>V = 0.0005 m³</code> có <code>D = 2700 kg/m³</code> sẽ có trọng lượng ngoài không khí <code>P = D g V = 2700 × 10 × 0.0005 = 13.5 N</code>. Khi nhúng chìm hoàn toàn trong nước, lực đẩy Archimedes là <code>F<sub>A</sub> = 1000 × 10 × 0.0005 = 5.0 N</code>, làm số chỉ lực kế còn <code>F = 13.5 − 5.0 = 8.5 N</code> (khớp tuyệt đối 100% với đề bài!).</li>
              <li><b>Kiểm tra giới hạn &amp; bản chất vật liệu:</b> <code>D = 2700 kg/m³ &gt; D₀ = 1000 kg/m³</code> nên vật tự chìm căng dây trong nước (hợp lí); giá trị <code>2700 kg/m³</code> tương ứng chính xác với khối lượng riêng của nhôm hoặc hợp kim duralumin dùng trong hàng không.</li>
              <li><b>Kiểm tra thứ nguyên:</b> <code>[D] = [kg] ÷ [m³] = [kg/m³]</code>.</li>
            </ul>
            <p><b>Kết luận:</b> Khối lượng riêng của khối hợp kim là <code>D = 2700 kg/m³</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Tỉ số trọng lượng riêng',
          title: 'Khử đồng thời thể tích V và gia tốc trọng trường g bằng tỉ số bất biến không thứ nguyên',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập tỉ số bất biến giữa trọng lượng vật và trọng lượng nước bị chiếm chỗ):</b> Với cùng một thể tích <code>V</code> của khối hợp kim đặc, trọng lượng thực của vật là <code>P = D × g × V</code>, còn độ lớn lực đẩy Archimedes khi vật nhúng chìm hoàn toàn trong nước là <code>F<sub>A</sub> = P − F = D₀ × g × V</code>. Lập tỉ số hai vế, cả <code>g</code> và <code>V</code> đều tự động triệt tiêu sạch sẽ:</p>
            <div class="math-block">${F('P', 'F<sub>A</sub>')} = ${F('D × g × V', 'D₀ × g × V')} ⇔ ${F('D', 'D₀')} = ${F('P', 'P − F')}</div>

            <p><b>Bước 2 (Biến đổi rút thẳng <code>D</code> và thay số một dòng):</b> Nhân hai vế với <code>D₀</code> rồi thay trực tiếp <code>P = 13.5 N</code>, <code>F = 8.5 N</code> và <code>D₀ = 1000 kg/m³</code>:</p>
            <div class="math-block">D = D₀ × ${F('P', 'P − F')} = (1000 kg/m³) × ${F('13.5 N', '13.5 N − 8.5 N')} = 1000 × ${F('13.5', '5.0')} = 1000 × 2.7 = 2700 kg/m³</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho kết quả <code>2700 kg/m³</code> trùng khít Cách 1 chỉ sau một phép chia tỉ số <code>13.5 ÷ 5.0 = 2.7</code> (tỉ trọng của vật so với nước!). Trong các đề thi Olympic Vật lí thực nghiệm (IJSO, BPhO, HSG Tỉnh), <b>Cách 2 là vũ khí số 1</b> vì: (1) Không hề phụ thuộc vào giá trị làm tròn của <code>g</code> (dù lấy <code>g = 9.81 N/kg</code> hay mang cả bộ thí nghiệm lên Mặt Trăng có <code>g = 1.62 N/kg</code> thì tỉ số <code>P ÷ (P − F)</code> vẫn bằng đúng <code>2.7</code>!); (2) Tránh hoàn toàn sai số làm tròn khi thể tích <code>V</code> ra số thập phân vô hạn tuần hoàn.</p>
          `
        }
      ],
      finalAnswerHtml: 'Khối lượng riêng của khối hợp kim là <code>D = 2700 kg/m³</code>.',
      answerCalcHtml: '<code>F<sub>A</sub> = P − F = 13.5 − 8.5 = 5.0 N</code> ⇒ <code>V = 5.0 ÷ 10000 = 0.0005 m³</code>, <code>m = 13.5 ÷ 10 = 1.35 kg</code> ⇒ <code>D = 1.35 ÷ 0.0005 = 2700 kg/m³</code>.',
      answerVerifyHtml: 'Kiểm chứng hai chiều: tỉ trọng <code>D ÷ D₀ = 2700 ÷ 1000 = 2.7</code> khớp chính xác với tỉ số lực <code>P ÷ (P − F) = 13.5 ÷ (13.5 − 8.5) = 13.5 ÷ 5.0 = 2.7</code>; thử ngược số chỉ lực kế trong nước <code>F = 13.5 × (1 − 1000/2700) = 8.5 N</code> (khớp 100%).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <ul>
          <li><b>Bẫy 1 (Nhầm số chỉ lực kế trong nước <code>F = 8.5 N</code> chính là lực đẩy Archimedes <code>F<sub>A</sub></code>):</b> Thay thẳng <code>F<sub>A</sub> = 8.5 N</code> vào công thức <code>D = 1000 × 13.5 ÷ 8.5</code>, dẫn tới đáp số sai <code>1588.24 kg/m³</code>.</li>
          <li><b>Bẫy 2 (Cộng nhầm hai số chỉ lực kế <code>F<sub>A</sub> = P + F = 22.0 N</code>):</b> Nhầm chiều lực căng dây nên lấy <code>1000 × 13.5 ÷ 22.0</code>, dẫn tới đáp số sai <code>613.64 kg/m³</code> (phi vật lí vì nhỏ hơn khối lượng riêng của nước thì vật đã nổi lên mặt nước chứ không thể kéo căng dây!).</li>
          <li><b>Bẫy 3 (Điền nhầm đơn vị tỉ trọng <code>g/cm³</code> thay vì chuẩn SI <code>kg/m³</code>):</b> Tính đúng tỉ số <code>2.7</code> (ứng với <code>2.7 g/cm³</code>) nhưng quên nhân <code>D₀ = 1000 kg/m³</code>, dẫn tới điền đáp số sai <code>2.7</code>.</li>
        </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu đã biết <code>D</code> của vật từ thí nghiệm với nước, nhúng tiếp chính vật đó vào một chất lỏng bất kỳ cho số chỉ lực kế <code>F'</code> sẽ xác định ngay được khối lượng riêng chất lỏng: <code>D<sub>lỏng</sub> = D₀ × (P − F') ÷ (P − F)</code> (nguyên lý phù kế và cân Mohr–Westphal).</p>
      `,

      exam2: {
        title: 'Khối Lập Phương Gỗ Nổi Trên Mặt Phân Cách Hai Lớp Nước – Dầu',
        exam: 'IJSO Junior & Đề Bồi Dưỡng HSG KHTN 8',
        twistSummary: 'Vật nổi cân bằng giữa hai chất lỏng không trộn lẫn nên chịu đồng thời hai thành phần lực đẩy Archimedes từ nước và dầu.',
        answerUnit: 'cm',
        answerTolerance: { value: 4, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập chiều cao phần ngập trong nước (cm)...',
        acceptedAnswers: ['4'],
        statementHtml: `
          <p>Một bình rộng chứa hai lớp chất lỏng không hòa tan vào nhau: phía dưới là lớp nước sâu có khối lượng riêng <code>D₁ = 1000 kg/m³</code>, phía trên là lớp dầu dày <code>12 cm</code> có khối lượng riêng <code>D₂ = 750 kg/m³</code>.</p>
          <p>Người ta thả nhẹ một khối gỗ đặc hình lập phương có cạnh <code>a = 10 cm</code> và khối lượng riêng <code>D = 850 kg/m³</code> vào bình. Khi khối gỗ đứng cân bằng với các mặt đáy nằm ngang (vì <code>D₂ &lt; D &lt; D₁</code> và lớp dầu dày hơn cạnh khối gỗ nên mặt trên khối gỗ ngập hoàn toàn trong dầu), một phần dưới của khối gỗ chìm trong nước và phần còn lại nằm trong dầu.</p>
          <p>Tính chiều cao <code>h</code> của phần khối gỗ ngập trong lớp nước (theo đơn vị cm).</p>
        `,
        hints: [
          'Vì lớp dầu dày 12 cm > a = 10 cm và D₂ = 750 < D = 850 < D₁ = 1000 kg/m³, toàn bộ thể tích khối gỗ đều ngập trong hai chất lỏng: phần dưới cao h trong nước và phần trên cao (a − h) trong dầu.',
          'Theo định luật Archimedes tổng quát, tổng lực nâng bằng tổng trọng lượng của phần nước bị chiếm chỗ và phần dầu bị chiếm chỗ.',
          'Viết phương trình P = F<sub>A1</sub> + F<sub>A2</sub> rồi rút gọn diện tích đáy S = a² và g ở cả hai vế.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Bản chất sâu xa của lực đẩy Archimedes là hợp lực chênh lệch áp suất thủy tĩnh ép lên mặt đáy dưới và mặt đáy trên của vật. Khi khối lập phương gỗ nằm vắt ngang qua mặt phân cách giữa nước (nặng hơn ở dưới) và dầu (nhẹ hơn ở trên), cả phần nước bị chiếm chỗ lẫn phần dầu bị chiếm chỗ đều góp phần nâng đỡ khối gỗ! Học sinh áp dụng máy móc công thức một chất lỏng <code>D × V = D₁ × V<sub>chìm</sub></code> (bỏ quên lực đẩy của lớp dầu bao phủ phía trên) chắc chắn sẽ tính ra phần chìm trong nước quá sâu so với thực tế.</p>
          <ol>
            <li><b>Mở khóa 1 (Kiểm định trạng thái hình học tại mặt phân cách):</b> Đối chiếu <code>D₂ = 750 &lt; D = 850 &lt; D₁ = 1000 kg/m³</code> và bề dày lớp dầu <code>H<sub>dầu</sub> = 12 cm &gt; a = 10 cm</code> để khẳng định 100% thể tích khối gỗ nằm trọn trong hai chất lỏng (không có phần nào nhô ra không khí).</li>
            <li><b>Mở khóa 2 (Phân tách thể tích chiếm chỗ theo chiều cao <code>h</code>):</b> Với tiết diện ngang không đổi <code>S = a²</code>, phần chìm trong nước có thể tích <code>V₁ = S × h</code> còn phần ngập trong dầu có thể tích bù <code>V₂ = S × (a − h)</code>.</li>
            <li><b>Mở khóa 3 (Thiết lập cân bằng lực đẩy Archimedes kép):</b> Cho trọng lượng <code>P</code> của khối gỗ bằng tổng hai lực đẩy <code>F<sub>A1</sub> + F<sub>A2</sub></code>, triệt tiêu nhân tử chung <code>g × S</code> để giải phương trình bậc nhất theo <code>h</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị &amp; Xác lập hình học phần chìm):</b> Ta kiểm tra các thông số vật lí và hình học của hệ:</p>
          <ul>
            <li>Khối lượng riêng các môi trường chuẩn SI: nước ở dưới <code>D₁ = 1000 kg/m³</code>; dầu ở trên <code>D₂ = 750 kg/m³</code>; gỗ đặc <code>D = 850 kg/m³</code>.</li>
            <li>Kích thước hình học: cạnh khối lập phương gỗ <code>a = 10 cm = 0.10 m</code>, diện tích mặt đáy nằm ngang <code>S = a² = 100 cm² = 0.01 m²</code>; bề dày lớp dầu <code>H<sub>dầu</sub> = 12 cm</code>.</li>
            <li><b>Phân tích vị trí cân bằng:</b> Vì <code>D₂ &lt; D &lt; D₁</code> nên gỗ nặng hơn dầu (chìm qua dầu) nhưng nhẹ hơn nước (nổi trên nước), do đó khối gỗ đứng cân bằng vắt ngang mặt phân cách dầu – nước. Hơn nữa vì <code>H<sub>dầu</sub> = 12 cm &gt; a = 10 cm</code>, mặt trên của khối gỗ luôn ngập sâu dưới mặt thoáng lớp dầu.</li>
            <li>Gọi <code>h</code> (đơn vị <code>cm</code>, <code>0 &lt; h &lt; 10 cm</code>) là chiều cao phần dưới của khối gỗ ngập trong nước ⇒ chiều cao phần trên của khối gỗ nằm trong lớp dầu là <code>h₂ = a − h = 10 − h</code> (<code>cm</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Toàn bộ thể tích khối gỗ <code>V = S × a</code> được chia khít thành hai phần: <code>V₁ = S × h</code> ngập trong nước và <code>V₂ = S × (a − h)</code> ngập trong dầu.</p>

          <p><b>Bước 2 (Áp dụng định luật Archimedes mở rộng cho hệ đa chất lỏng &amp; Lập phương trình chữ):</b> Khi một vật đứng cân bằng qua mặt phân cách của hai chất lỏng không trộn lẫn, tổng lực đẩy thủy tĩnh hướng lên bằng tổng trọng lượng của phần chất lỏng thứ nhất và phần chất lỏng thứ hai bị vật chiếm chỗ (có thể chứng minh trực tiếp từ hiệu áp lực mặt đáy dưới trong nước và mặt đáy trên trong dầu). Điều kiện cân bằng lực theo phương thẳng đứng là:</p>
          <div class="math-block">P = F<sub>A1</sub> + F<sub>A2</sub> ⇔ D × g × V = D₁ × g × V₁ + D₂ × g × V₂</div>
          <p>Thay các biểu thức thể tích hình hộp <code>V = S × a</code>, <code>V₁ = S × h</code> và <code>V₂ = S × (a − h)</code> vào hai vế:</p>
          <div class="math-block">D × g × (S × a) = D₁ × g × (S × h) + D₂ × g × [S × (a − h)]</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong phương trình cân bằng lực chữ tường minh liên hệ trực tiếp <code>h</code> với <code>a</code> và bộ ba khối lượng riêng <code>(D, D₁, D₂)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Vì <code>g &gt; 0</code> và diện tích đáy <code>S &gt; 0</code> xuất hiện ở mọi hạng tử của cả hai vế, ta chia cả hai vế cho tích <code>(g × S)</code> rồi khai triển và gom ẩn <code>h</code> về một vế:</p>
          <div class="math-block">D × a = D₁ × h + D₂ × (a − h) ⇔ D × a = D₁ × h + D₂ × a − D₂ × h</div>
          <div class="math-block">(D₁ − D₂) × h = (D − D₂) × a ⇒ h = a × ${F('D − D₂', 'D₁ − D₂')}</div>
          <p>(Lưu ý: Tỉ số <code>(D − D₂) ÷ (D₁ − D₂)</code> là đại lượng không thứ nguyên nên giữ <code>a</code> ở đơn vị <code>cm</code> sẽ cho trực tiếp <code>h</code> theo đơn vị <code>cm</code>!). Thay số tường minh:</p>
          <div class="math-block">h = (10 cm) × ${F('850 kg/m³ − 750 kg/m³', '1000 kg/m³ − 750 kg/m³')} = (10 cm) × ${F('100', '250')} = (10 cm) × ${F('2', '5')} = 4 cm</div>
          <p>✅ <b>Chốt Bước 3:</b> Chiều cao phần khối gỗ ngập trong lớp nước là <code>h = 4 cm</code> (và phần nằm trong lớp dầu là <code>a − h = 10 − 4 = 6 cm</code>).</p>

          <p><b>Bước 4 (Thử lại vào đề gốc theo Newton chuẩn SI, Kiểm tra giới hạn &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại tổng lực theo đơn vị Newton (lấy <code>g = 10 N/kg</code>):</b> Thể tích cả khối gỗ là <code>V = 0.1³ = 0.001 m³</code> ⇒ trọng lượng <code>P = 850 × 10 × 0.001 = 8.5 N</code>. Phần chìm trong nước có <code>V₁ = 0.01 × 0.04 = 0.0004 m³</code> ⇒ <code>F<sub>A1</sub> = 1000 × 10 × 0.0004 = 4.0 N</code>. Phần ngập trong dầu có <code>V₂ = 0.01 × 0.06 = 0.0006 m³</code> ⇒ <code>F<sub>A2</sub> = 750 × 10 × 0.0006 = 4.5 N</code>. Tổng lực nâng <code>F<sub>A1</sub> + F<sub>A2</sub> = 4.0 N + 4.5 N = 8.5 N = P</code> (cân bằng chính xác 100%!).</li>
            <li><b>Kiểm tra điều kiện bề dày lớp dầu:</b> Phần gỗ nhô lên trong dầu chỉ cao <code>6 cm &lt; 12 cm</code> (cách mặt thoáng dầu tới <code>6 cm</code>), nên giả thiết mặt trên ngập hoàn toàn trong dầu là hoàn toàn đúng.</li>
            <li><b>Kiểm tra giới hạn vật lí:</b> Nếu <code>D₂ → 0</code> (không có dầu, chỉ có chân không/không khí), công thức cho <code>h → 10 × 850 ÷ 1000 = 8.5 cm</code>; nhờ đổ dầu vào nâng phụ từ phía trên, khối gỗ được nhấc cao khỏi nước từ mức chìm <code>8.5 cm</code> lên chỉ còn chìm <code>4 cm</code>!</li>
          </ul>
          <p><b>Kết luận:</b> Chiều cao phần khối gỗ ngập trong lớp nước là <code>h = 4 cm</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tư duy khối lượng riêng trung bình của môi trường bao quanh — Quy tắc đường chéo):</b> Vì toàn bộ thể tích khối gỗ nằm lơ lửng cân bằng trong hỗn hợp không gian gồm hai lớp nước và dầu, nên <b>khối lượng riêng trung bình theo thể tích</b> của phần chất lỏng hỗn hợp bị khối gỗ chiếm chỗ phải bằng đúng khối lượng riêng của khối gỗ <code>D = 850 kg/m³</code>!</p>

          <p><b>Bước 2 (Áp dụng quy tắc đòn bẩy / đường chéo cho tỉ số chiều cao):</b> Tỉ số giữa chiều cao trong nước <code>h</code> (ứng với <code>D₁ = 1000</code>) và chiều cao trong dầu <code>(10 − h)</code> (ứng với <code>D₂ = 750</code>) tỉ lệ nghịch với độ chênh lệch khối lượng riêng của từng chất so với giá trị trung bình <code>D = 850</code>:</p>
          <div class="math-block">${F('h', '10 − h')} = ${F('D − D₂', 'D₁ − D')} = ${F('850 − 750', '1000 − 850')} = ${F('100', '150')} = ${F('2', '3')} ⇒ h = ${F('2', '2 + 3')} × 10 cm = 4 cm</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 dẫn tới kết quả <code>h = 4 cm</code> hoàn toàn trùng khớp với Cách 1. Trong các kỳ thi trắc nghiệm tốc độ cao như IJSO hay Vanda, <b>Cách 2 (Quy tắc tâm tỉ cự khối lượng riêng)</b> cho phép học sinh nhẩm ngay bằng mắt trong 10 giây: "<code>850</code> cách <code>750</code> là <code>100</code>, cách <code>1000</code> là <code>150</code> (tỉ lệ <code>2 : 3</code>), chia cạnh <code>10 cm</code> thành 5 phần thì phần gần dầu hơn (tức dầu) chiếm 3 phần = <code>6 cm</code>, phần nước chiếm 2 phần = <code>4 cm</code>!".</p>
        `,
        finalAnswerHtml: 'Chiều cao phần khối gỗ ngập trong lớp nước là <code>h = 4 cm</code> (phần nằm trong dầu là <code>6 cm</code>).',
        answerCalcHtml: 'Cân bằng lực đẩy 2 lớp: <code>850 × 10 = 1000 × h + 750 × (10 − h)</code> ⇒ <code>250h = 8500 − 7500 = 1000</code> ⇒ <code>h = 1000 ÷ 250 = 4 cm</code> (ngập trong nước).',
        answerVerifyHtml: 'Kiểm tra cân bằng khối lượng chất lỏng bị chiếm chỗ với tiết diện đáy <code>S = 100 cm²</code>: khối gỗ nặng <code>0.85 × 1000 = 850 g</code>; phần nước bị chiếm nặng <code>1.0 × (100 × 4) = 400 g</code>; phần dầu bị chiếm nặng <code>0.75 × (100 × 6) = 450 g</code>; tổng <code>400 + 450 = 850 g</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Bỏ quên lực đẩy của lớp dầu &amp; Đảo ngược tỉ số phần chìm</div>
          <ul>
            <li><b>Bẫy 1 (Quên hoàn toàn lực đẩy Archimedes của lớp dầu phía trên):</b> Áp công thức gỗ nổi trong không khí <code>D × a = D₁ × h ⇒ 850 × 10 = 1000h</code>, dẫn tới đáp số sai <code>h = 8.5 cm</code>.</li>
            <li><b>Bẫy 2 (Đặt ngược tỉ số đường chéo giữa phần chìm trong nước và trong dầu):</b> Chia đúng tỉ lệ <code>2 : 3</code> trên cạnh <code>10 cm</code> nhưng lại gán phần lớn hơn cho nước, dẫn tới điền nhầm chiều cao phần ngập trong dầu <code>6 cm</code>.</li>
            <li><b>Bẫy 3 (Bị nhiễu bởi bề dày lớp dầu <code>12 cm</code>):</b> Thay nhầm con số <code>12 cm</code> vào chỗ chiều cao khối gỗ <code>a = 10 cm</code> trong phương trình cân bằng, dẫn tới đáp số sai <code>4.8 cm</code> (thực tế <code>12 cm</code> chỉ dùng để đảm bảo mặt trên khối gỗ không nhô ra không khí!).</li>
          </ul>
        `
      },

      exam3: {
        title: 'Cân Bằng Đòn Bẩy Khi Hai Quả Cầu Khác Chất Cùng Nhúng Chìm Trong Nước',
        exam: 'Tuyển Tập Vật Lí THCS Nga (Lukashik) & Thi Vào Chuyên',
        twistSummary: 'Kết hợp điều kiện cân bằng mô-men lực của đòn bẩy với lực đẩy Archimedes khác nhau trên hai quả cầu có thể tích khác nhau.',
        answerUnit: 'cm',
        answerTolerance: { value: 15, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khoảng cách OA từ quả cầu sắt tới điểm tựa...',
        acceptedAnswers: ['15'],
        statementHtml: `
          <p>Một thanh đòn bẩy cứng, mảnh và rất nhẹ <code>AB</code> có tổng chiều dài <code>AB = 55 cm</code> có thể quay tự do quanh điểm tựa cố định <code>O</code> nằm trên đoạn <code>AB</code>. Tại đầu <code>A</code> treo một quả cầu sắt đặc khối lượng <code>m₁ = 1.56 kg</code> (khối lượng riêng <code>D₁ = 7800 kg/m³</code>); tại đầu <code>B</code> treo một quả cầu nhôm đặc khối lượng <code>m₂ = 0.81 kg</code> (khối lượng riêng <code>D₂ = 2700 kg/m³</code>).</p>
          <p>Khi nhúng chìm hoàn toàn cả hai quả cầu vào hai cốc nước nguyên chất (<code>D₀ = 1000 kg/m³</code>, hai quả cầu không chạm thành hay đáy cốc), thanh đòn bẩy <code>AB</code> nằm ngang cân bằng. Lấy <code>g = 10 N/kg</code>.</p>
          <p>Tính khoảng cách <code>OA</code> từ đầu treo quả cầu sắt tới điểm tựa <code>O</code> (theo đơn vị cm).</p>
        `,
        hints: [
          'Lực kéo tác dụng xuống mỗi đầu đòn bẩy không phải là trọng lượng P₁, P₂ ngoài không khí, mà là lực căng dây T = P − F<sub>A</sub> sau khi trừ lực đẩy Archimedes!',
          'Tính thể tích V₁ = m₁ ÷ D₁ của cầu sắt và V₂ = m₂ ÷ D₂ của cầu nhôm để tìm chính xác T₁ và T₂.',
          'Áp dụng quy tắc cân bằng đòn bẩy T₁ × OA = T₂ × OB kết hợp OA + OB = 55 cm.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Thanh đòn bẩy <code>AB</code> nằm ở phía trên mặt nước không trực tiếp chạm vào quả cầu hay nước, mà chỉ cảm nhận <b>lực căng <code>T₁, T₂</code> của hai sợi dây treo</b> ở hai đầu! Khi hai quả cầu bằng sắt và nhôm cùng nhúng chìm trong nước, do nhôm có khối lượng riêng nhỏ hơn sắt gần 3 lần nên thể tích quả cầu nhôm lớn hơn cả thể tích quả cầu sắt (dù nhôm nhẹ hơn sắt!), khiến quả cầu nhôm được nước nâng đỡ một tỉ lệ trọng lượng lớn hơn hẳn. Vì vậy, dùng công thức đòn bẩy ngây thơ <code>m₁ × OA = m₂ × OB</code> như ngoài không khí chắc chắn sẽ thất bại!</p>
          <ol>
            <li><b>Mở khóa 1 (Giải mã thể tích thực của từng quả cầu đặc):</b> Từ khối lượng <code>mᵢ</code> và khối lượng riêng <code>Dᵢ</code>, tính chính xác thể tích chiếm chỗ <code>V₁ = m₁ ÷ D₁</code> (cầu sắt) và <code>V₂ = m₂ ÷ D₂</code> (cầu nhôm) trong hệ chuẩn SI.</li>
            <li><b>Mở khóa 2 (Tìm lực căng dây hiệu dụng kéo xuống hai đầu đòn bẩy):</b> Xét cân bằng tĩnh học từng quả cầu trong nước để tìm trọng lượng biểu kiến <code>T₁ = P₁ − F<sub>A1</sub></code> tại đầu <code>A</code> và <code>T₂ = P₂ − F<sub>A2</sub></code> tại đầu <code>B</code>.</li>
            <li><b>Mở khóa 3 (Áp dụng quy tắc mô-men đòn bẩy trên đoạn <code>AB = 55 cm</code>):</b> Giải hệ <code>T₁ × OA = T₂ × OB</code> và <code>OA + OB = 55 cm</code> (nhớ rằng đầu chịu lực kéo lớn hơn phải có cánh tay đòn ngắn hơn!).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị chuẩn SI &amp; Tách hệ vật khảo sát):</b> Ta thống nhất các đại lượng khối lượng, khối lượng riêng và lực trong hệ SI, giữ độ dài cánh tay đòn theo đơn vị <code>cm</code> ở cả hai vế phương trình mô-men:</p>
          <ul>
            <li>Thanh đòn bẩy nhẹ (bỏ qua trọng lượng bản thân thanh): tổng chiều dài <code>AB = L = 55 cm</code>, điểm tựa <code>O</code> chia thanh thành hai cánh tay đòn <code>OA</code> và <code>OB = L − OA = 55 − OA</code> (<code>cm</code>).</li>
            <li>Đầu <code>A</code> (quả cầu sắt đặc): <code>m₁ = 1.56 kg</code>, <code>D₁ = 7800 kg/m³</code> ⇒ trọng lượng ngoài không khí <code>P₁ = m₁ g = 1.56 × 10 = 15.6 N</code>.</li>
            <li>Đầu <code>B</code> (quả cầu nhôm đặc): <code>m₂ = 0.81 kg</code>, <code>D₂ = 2700 kg/m³</code> ⇒ trọng lượng ngoài không khí <code>P₂ = m₂ g = 0.81 × 10 = 8.1 N</code>.</li>
            <li>Chất lỏng nhúng chìm hoàn toàn cả hai quả cầu: nước nguyên chất <code>D₀ = 1000 kg/m³</code>, <code>g = 10 N/kg</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã tách bài toán thành 2 tầng liên kết qua dây treo: tầng dưới tìm lực căng dây <code>T₁, T₂</code> của hai quả cầu nhúng nước; tầng trên tìm vị trí điểm tựa <code>O</code> trên thanh <code>AB = 55 cm</code>.</p>

          <p><b>Bước 2 (Áp dụng định luật Archimedes &amp; Quy tắc cân bằng mô-men đòn bẩy):</b></p>
          <ul>
            <li>Với mỗi quả cầu đặc thứ <code>i</code> (<code>i = 1, 2</code>) có thể tích <code>Vᵢ = mᵢ ÷ Dᵢ</code> nhúng chìm hoàn toàn không chạm thành hay đáy cốc, lực đẩy Archimedes là <code>F<sub>Ai</sub> = D₀ g Vᵢ</code>. Khi quả cầu đứng yên, lực căng sợi dây kéo quả cầu lên (bằng về độ lớn với lực dây kéo đầu đòn bẩy thẳng đứng xuống dưới) là:</li>
          </ul>
          <div class="math-block">Tᵢ = Pᵢ − F<sub>Ai</sub> = mᵢ g − D₀ g ${F('mᵢ', 'Dᵢ')} = (mᵢ − D₀ Vᵢ) × g</div>
          <ul>
            <li>Thanh đòn bẩy nhẹ <code>AB</code> nằm ngang cân bằng quanh trục quay <code>O</code> khi hai lực song song thẳng đứng <code>T₁, T₂</code> ở hai đầu có mô-men quay ngược chiều triệt tiêu nhau (cánh tay đòn vuông góc chính là <code>OA</code> và <code>OB</code>):</li>
          </ul>
          <div class="math-block">T₁ × OA = T₂ × OB ⇔ T₁ × OA = T₂ × (AB − OA)</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập đầy đủ biểu thức chữ của lực căng dây hiệu dụng <code>T₁, T₂</code> và phương trình cân bằng đòn bẩy theo ẩn duy nhất <code>OA</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính lần lượt thể tích, lực đẩy Archimedes và lực căng dây ở từng đầu đòn bẩy:</p>
          <ul>
            <li><b>Tại đầu <code>A</code> (Quả cầu sắt):</b></li>
          </ul>
          <div class="math-block">V₁ = ${F('m₁', 'D₁')} = ${F('1.56 kg', '7800 kg/m³')} = 0.0002 m³ &nbsp; (200 cm³)</div>
          <div class="math-block">T₁ = P₁ − D₀ g V₁ = 15.6 N − (1000 kg/m³) × (10 N/kg) × (0.0002 m³) = 15.6 N − 2.0 N = 13.6 N</div>
          <ul>
            <li><b>Tại đầu <code>B</code> (Quả cầu nhôm):</b></li>
          </ul>
          <div class="math-block">V₂ = ${F('m₂', 'D₂')} = ${F('0.81 kg', '2700 kg/m³')} = 0.0003 m³ &nbsp; (300 cm³)</div>
          <div class="math-block">T₂ = P₂ − D₀ g V₂ = 8.1 N − (1000 kg/m³) × (10 N/kg) × (0.0003 m³) = 8.1 N − 3.0 N = 5.1 N</div>
          <p>Thay <code>T₁ = 13.6 N</code>, <code>T₂ = 5.1 N</code> và <code>AB = 55 cm</code> vào phương trình cân bằng đòn bẩy rồi biến đổi từng bước:</p>
          <div class="math-block">(13.6 N) × OA = (5.1 N) × (55 cm − OA) ⇔ 13.6 × OA = 280.5 cm − 5.1 × OA</div>
          <div class="math-block">(13.6 + 5.1) × OA = 280.5 cm ⇔ 18.7 × OA = 280.5 cm ⇒ OA = ${F('280.5 cm', '18.7')} = 15 cm</div>
          <p>✅ <b>Chốt Bước 3:</b> Khoảng cách từ đầu treo quả cầu sắt tới điểm tựa là <code>OA = 15 cm</code> (và cánh tay đòn bên quả cầu nhôm là <code>OB = 55 − 15 = 40 cm</code>).</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra tính hợp lí vật lí &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại cân bằng mô-men lực quanh điểm tựa <code>O</code>:</b> Mô-men làm thanh quay ngược chiều kim đồng hồ tại đầu <code>A</code> là <code>M<sub>A</sub> = T₁ × OA = (13.6 N) × (15 cm) = 204 N·cm</code>; mô-men làm thanh quay cùng chiều kim đồng hồ tại đầu <code>B</code> là <code>M<sub>B</sub> = T₂ × OB = (5.1 N) × (40 cm) = 204 N·cm</code>. Hai mô-men bằng nhau tuyệt đối (<code>M<sub>A</sub> = M<sub>B</sub></code>)!</li>
            <li><b>Kiểm tra chiều dịch chuyển vật lí:</b> Nếu đặt ngoài không khí, điểm tựa ở vị trí <code>OA₀ = 55 × 8.1 ÷ (15.6 + 8.1) ≈ 18.80 cm</code>. Khi nhúng vào nước, quả cầu nhôm (thể tích lớn <code>300 cm³</code>) bị mất đi <code>3.0 N</code> (hơn <code>37%</code> trọng lượng), trong khi quả cầu sắt (thể tích nhỏ <code>200 cm³</code>) chỉ mất <code>2.0 N</code> (chưa tới <code>13%</code> trọng lượng), nên đầu sắt thắng thế và buộc điểm tựa <code>O</code> phải dịch gần đầu sắt hơn từ <code>18.80 cm</code> về <code>15 cm</code> — hoàn toàn khớp quy luật vật lí!</li>
          </ul>
          <p><b>Kết luận:</b> Khoảng cách từ đầu <code>A</code> (treo quả cầu sắt) tới điểm tựa <code>O</code> là <code>OA = 15 cm</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Khái niệm khối lượng hiệu dụng &amp; Rút gọn không phụ thuộc <code>g</code>):</b> Chia cả hai vế phương trình đòn bẩy <code>T₁ × OA = T₂ × OB</code> cho <code>g</code>, ta thấy vị trí cân bằng chỉ phụ thuộc vào <b>khối lượng hiệu dụng trong nước</b> <code>m*ᵢ = mᵢ × (1 − D₀ ÷ Dᵢ)</code> của mỗi quả cầu (dù thực hiện thí nghiệm ở bất kỳ vĩ độ nào hay hành tinh nào có trọng trường đều):</p>
          <ul>
            <li>Khối lượng hiệu dụng đầu <code>A</code> (sắt): <code>m*₁ = 1.56 × (1 − 1000 ÷ 7800) = 1.56 × (68 ÷ 78) = 0.02 × 68 = 1.36 kg</code>.</li>
            <li>Khối lượng hiệu dụng đầu <code>B</code> (nhôm): <code>m*₂ = 0.81 × (1 − 1000 ÷ 2700) = 0.81 × (17 ÷ 27) = 0.03 × 17 = 0.51 kg</code>.</li>
          </ul>

          <p><b>Bước 2 (Tối giản tỉ số nguyên bằng ước chung <code>0.17 kg</code> để chia đoạn thẳng nhẩm):</b> Nhận thấy cả <code>68 = 4 × 17</code> và <code>51 = 3 × 17</code> đều chia hết cho <code>17</code>, ta rút gọn tỉ số hai cánh tay đòn thành phân số tối giản cực gọn:</p>
          <div class="math-block">${F('OA', 'OB')} = ${F('m*₂', 'm*₁')} = ${F('0.51 kg', '1.36 kg')} = ${F('3 × 0.17', '8 × 0.17')} = ${F('3', '8')} ⇒ OA = ${F('3', '3 + 8')} × 55 cm = ${F('3', '11')} × 55 cm = 15 cm</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho ngay kết quả <code>OA = 15 cm</code> mà không cần nhân chia số thập phân phức tạp như <code>280.5 ÷ 18.7</code>! Trong các kỳ thi viết không dùng máy tính bỏ túi hoặc cần nhẩm nhanh kiểm chứng, kỹ thuật <b>tách ước nguyên tố chung (<code>17</code>) trên tỉ số khối lượng hiệu dụng</b> của Cách 2 giúp loại bỏ hoàn toàn nguy cơ chia nhầm số lẻ thập phân.</p>
        `,
        finalAnswerHtml: 'Khoảng cách từ điểm treo quả cầu sắt tới điểm tựa là <code>OA = 15 cm</code>.',
        answerCalcHtml: '<code>T₁ = (1.56 − 0.20) × 10 = 13.6 N</code>; <code>T₂ = (0.81 − 0.30) × 10 = 5.1 N</code> ⇒ <code>OA ÷ OB = 5.1 ÷ 13.6 = 3 ÷ 8</code> ⇒ <code>OA = 55 × 3 ÷ (3 + 8) = 15 cm</code>.',
        answerVerifyHtml: 'Kiểm tra cân bằng mô-men lực quanh <code>O</code>: <code>T₁ × OA = 13.6 N × 15 cm = 204 N·cm</code>; <code>T₂ × OB = 5.1 N × (55 − 15) cm = 5.1 N × 40 cm = 204 N·cm</code>; tổng hai cánh tay đòn <code>15 + 40 = 55 cm = AB</code> (khớp tuyệt đối).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Bỏ quên lực đẩy Archimedes &amp; Đặt ngược tỉ lệ cánh tay đòn</div>
          <ul>
            <li><b>Bẫy 1 (Quên trừ lực đẩy Archimedes, giải như đòn bẩy ngoài không khí):</b> Viết thẳng <code>1.56 × OA = 0.81 × (55 − OA)</code>, dẫn tới đáp số sai <code>OA ≈ 18.80 cm</code>.</li>
            <li><b>Bẫy 2 (Đặt tỉ lệ thuận thay vì tỉ lệ nghịch giữa cánh tay đòn và lực kéo):</b> Tìm đúng tỉ số lực <code>8 : 3</code> nhưng gán <code>OA</code> chiếm <code>8 phần</code> thay vì <code>3 phần</code> (<code>55 × 8 ÷ 11</code>), dẫn tới trả lời nhầm sang đoạn <code>OB = 40 cm</code>!</li>
            <li><b>Bẫy 3 (Cộng nhầm lực đẩy Archimedes vào trọng lượng <code>T = P + F<sub>A</sub></code>):</b> Tính sai <code>T₁ = 17.6 N</code> và <code>T₂ = 11.1 N</code>, dẫn tới đáp số sai <code>OA ≈ 21.27 cm</code>.</li>
          </ul>
        `
      },

      exam4: {
        title: 'Thả Hòn Bi Thép Từ Hộp Nổi Xuống Đáy Bể — Độ Hạ Mực Nước (Bài Toán Gamow–Feynman)',
        exam: 'Kvant Junior & Tuyển Chọn Vào 10 Chuyên KHTN',
        twistSummary: 'So sánh thể tích nước bị chiếm chỗ khi vật nặng "đi nhờ" thuyền nổi (chiếm thể tích theo trọng lượng) với khi tự chìm dưới đáy (chiếm thể tích theo hình học).',
        answerUnit: 'mm',
        answerTolerance: { value: 34, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập độ hạ mực nước trong bể (mm)...',
        acceptedAnswers: ['34'],
        statementHtml: `
          <p>Một bể kính hình trụ thẳng đứng có diện tích đáy trong <code>S = 400 cm²</code> đang chứa nước nguyên chất (<code>D₀ = 1000 kg/m³</code>). Trên mặt nước có một chiếc hộp nhựa nổi thẳng đứng, bên trong hộp đặt một hòn bi thép đặc khối lượng <code>m = 1.56 kg</code> và khối lượng riêng <code>D = 7800 kg/m³</code>.</p>
          <p>Người ta nhấc hòn bi thép ra khỏi hộp nhựa rồi thả nhẹ cho nó chìm hẳn xuống đáy bể (chiếc hộp nhựa rỗng vẫn nổi trên mặt nước và không có giọt nước nào thất thoát ra ngoài bể).</p>
          <p>Hỏi mực nước trong bể <b>hạ xuống</b> một đoạn <code>Δh</code> bằng bao nhiêu milimét (theo đơn vị mm)?</p>
        `,
        hints: [
          'Lượng nước thực tế trong bể không đổi! Mực nước dâng hay hạ chỉ phụ thuộc vào TỔNG THỂ TÍCH phần chìm dưới mặt nước của hộp nhựa và hòn bi thép.',
          'Phần thể tích nước do bản thân chiếc hộp nhựa rỗng chiếm chỗ không thay đổi giữa lúc đầu và lúc sau. Hãy so sánh phần thể tích nước bị chiếm chỗ do RIÊNG hòn bi thép gây ra ở hai trạng thái!',
          'Lúc nằm trong hộp nổi, hòn bi bắt nước phải nâng toàn bộ trọng lượng của nó (V<sub>nổi</sub> = m ÷ D₀). Lúc chìm dưới đáy bể, hòn bi chỉ chiếm đúng thể tích thật của nó (V<sub>chìm</sub> = m ÷ D).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán nghịch lý thủy tĩnh lừng danh mà các nhà vật lí Robert Oppenheimer, George Gamow và Richard Feynman từng đem ra thử thách nhau tại Los Alamos ("Ném viên gạch từ trên thuyền xuống mặt hồ thì nước hồ dâng lên hay hạ xuống?"). Trực giác cảm tính đời thường dễ bị đánh lừa rằng "thả vật vào nước thì nước phải dâng lên". Thực tế, khi hòn bi thép đặc (<code>D = 7800 kg/m³</code>) nằm trên hộp nổi, nó bắt nước phải tạo ra lực đẩy cân bằng với <i>toàn bộ trọng lượng của nó</i> nên đè hộp chìm sâu chiếm một thể tích nước lớn gấp <code>7.8 lần</code> thể tích thật của viên bi! Khi rơi xuống đáy bể, đáy bể gánh bớt phần lớn trọng lượng bi, viên bi chỉ còn chiếm đúng thể tích hình học bé nhỏ của nó nên hộp nhựa bật nổi vọt lên và mực nước trong bể <b>tụt mạnh xuống</b>!</p>
          <ol>
            <li><b>Mở khóa 1 (Thiết lập bất biến thể tích nước thực trong bể trụ):</b> Với lượng nước thực <code>V<sub>nước</sub></code> không đổi trong bể hình trụ tiết diện <code>S</code>, độ cao mực nước <code>H = (V<sub>nước</sub> + V<sub>chiếm</sub>) ÷ S</code> chỉ biến thiên theo <b>tổng thể tích phần vật thể nằm dưới mặt thoáng <code>V<sub>chiếm</sub></code></b>.</li>
            <li><b>Mở khóa 2 (Tách và khử khối lượng chiếc hộp nhựa chưa biết <code>m<sub>h</sub></code>):</b> Viết <code>V<sub>chiếm, đầu</sub></code> khi hệ <code>{hộp + bi}</code> cùng nổi và <code>V<sub>chiếm, sau</sub></code> khi hộp rỗng nổi còn bi chìm dưới đáy để thấy phần đóng góp <code>m<sub>h</sub> ÷ D₀</code> tự triệt tiêu hoàn toàn!</li>
            <li><b>Mở khóa 3 (Tính độ hụt thể tích chiếm chỗ và đổi đơn vị chính xác ra milimét):</b> Lấy <code>ΔV = V<sub>chiếm, đầu</sub> − V<sub>chiếm, sau</sub></code> chia cho diện tích đáy <code>S = 400 cm²</code> rồi nhân <code>10</code> để đổi từ <code>cm</code> sang <code>mm</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đồng bộ đơn vị &amp; Thiết lập quan hệ hình học mực nước):</b> Để tính toán cực gọn với diện tích đáy <code>S = 400 cm²</code> rồi đổi kết quả cuối sang <code>mm</code>, ta quy đổi đồng bộ sang hệ đơn vị hợp pháp <code>(g, cm, cm², cm³, g/cm³)</code> (và đối chiếu song song với SI: <code>1000 kg/m³ = 1.0 g/cm³</code>):</p>
          <ul>
            <li>Diện tích đáy trong của bể hình trụ thẳng đứng: <code>S = 400 cm²</code> (<code>= 0.04 m²</code>).</li>
            <li>Khối lượng riêng của nước nguyên chất: <code>D₀ = 1000 kg/m³ = 1.0 g/cm³</code>.</li>
            <li>Hòn bi thép đặc: khối lượng <code>m = 1.56 kg = 1560 g</code>; khối lượng riêng <code>D = 7800 kg/m³ = 7.8 g/cm³</code>.</li>
            <li>Gọi <code>m<sub>h</sub></code> (<code>g</code>) là khối lượng của chiếc hộp nhựa rỗng và <code>V<sub>nước</sub></code> (<code>cm³</code>) là thể tích nước thực có trong bể (<code>V<sub>nước</sub> = hằng số</code> vì không thất thoát nước). Ở mọi trạng thái cân bằng, tổng thể tích từ đáy bể lên tới mặt thoáng là <code>S × H = V<sub>nước</sub> + V<sub>chiếm</sub></code>, với <code>V<sub>chiếm</sub></code> là tổng thể tích nước bị các vật chiếm chỗ dưới mặt thoáng.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã đồng bộ sang hệ <code>g – cm³</code> và quy bài toán độ hạ mực nước <code>Δh = H<sub>đầu</sub> − H<sub>sau</sub></code> về bài toán tìm độ giảm thể tích chiếm chỗ <code>ΔV = (V<sub>chiếm, đầu</sub> − V<sub>chiếm, sau</sub>)</code> chia cho <code>S</code>.</p>

          <p><b>Bước 2 (Áp dụng điều kiện nổi Archimedes &amp; Lập hệ thức chữ cho hai trạng thái):</b></p>
          <ul>
            <li><b>Trạng thái đầu (Hòn bi thép nằm trong hộp nhựa đang nổi cân bằng):</b> Tổng trọng lượng hệ <code>(m<sub>h</sub> + m)g</code> cân bằng hoàn toàn với lực đẩy Archimedes <code>D₀ g V<sub>chiếm, đầu</sub></code>:</li>
          </ul>
          <div class="math-block">(m<sub>h</sub> + m) g = D₀ g V<sub>chiếm, đầu</sub> ⇒ V<sub>chiếm, đầu</sub> = ${F('m<sub>h</sub> + m', 'D₀')} = ${F('m<sub>h</sub>', 'D₀')} + ${F('m', 'D₀')}</div>
          <ul>
            <li><b>Trạng thái sau (Hộp nhựa rỗng nổi trên mặt nước + Hòn bi thép đặc nằm chìm hoàn toàn dưới đáy bể):</b> Hộp rỗng nổi cân bằng nên chiếm thể tích nước <code>V<sub>hộp, sau</sub> = m<sub>h</sub> ÷ D₀</code>; còn hòn bi thép đặc chìm hẳn dưới đáy bể (vì <code>D &gt; D₀</code>) chỉ chiếm một phần không gian dưới mặt nước đúng bằng thể tích hình học thật của viên bi <code>V<sub>bi</sub> = m ÷ D</code>:</li>
          </ul>
          <div class="math-block">V<sub>chiếm, sau</sub> = V<sub>hộp, sau</sub> + V<sub>bi</sub> = ${F('m<sub>h</sub>', 'D₀')} + ${F('m', 'D')}</div>
          <p>Lấy <code>V<sub>chiếm, đầu</sub> − V<sub>chiếm, sau</sub></code>, hạng tử chưa biết <code>m<sub>h</sub> ÷ D₀</code> ở hai trạng thái triệt tiêu nhau hoàn toàn:</p>
          <div class="math-block">ΔV = V<sub>chiếm, đầu</sub> − V<sub>chiếm, sau</sub> = ${F('m', 'D₀')} − ${F('m', 'D')} ⇒ Δh = ${F('ΔV', 'S')} = ${F('m', 'S')} × (${F('1', 'D₀')} − ${F('1', 'D')})</div>
          <p>✅ <b>Chốt Bước 2:</b> Chứng minh chặt chẽ rằng vì <code>D = 7.8 &gt; D₀ = 1.0 g/cm³</code> nên <code>ΔV &gt; 0</code> (mực nước chắc chắn hạ xuống!) và độ hạ không phụ thuộc khối lượng hộp <code>m<sub>h</sub></code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính riêng hai phần thể tích nước bị chiếm chỗ do hòn bi thép gây ra ở trạng thái đầu và trạng thái sau:</p>
          <div class="math-block">V₁ = ${F('m', 'D₀')} = ${F('1560 g', '1.0 g/cm³')} = 1560 cm³; &nbsp; V₂ = ${F('m', 'D')} = ${F('1560 g', '7.8 g/cm³')} = 200 cm³</div>
          <p>Tính độ giảm tổng thể tích chiếm chỗ dưới mặt nước <code>ΔV</code> và độ hạ mực nước <code>Δh</code> trong bể trụ tiết diện <code>S = 400 cm²</code>:</p>
          <div class="math-block">ΔV = V₁ − V₂ = 1560 cm³ − 200 cm³ = 1360 cm³</div>
          <div class="math-block">Δh = ${F('ΔV', 'S')} = ${F('1360 cm³', '400 cm²')} = ${F('13.6', '4')} cm = 3.4 cm</div>
          <p>Đổi sang đơn vị milimét theo đúng yêu cầu của đề bài (<code>1 cm = 10 mm</code>):</p>
          <div class="math-block">Δh = 3.4 cm × 10 mm/cm = 34 mm</div>
          <p>✅ <b>Chốt Bước 3:</b> Mực nước trong bể hạ xuống một đoạn chính xác là <code>Δh = 34 mm</code>.</p>

          <p><b>Bước 4 (Thử lại bằng chuẩn SI tuyệt đối, Kiểm tra giới hạn vật lí &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại trong hệ SI thuần túy <code>(kg, m)</code>:</b> <code>V₁ = 1.56 kg ÷ (1000 kg/m³) = 0.00156 m³</code>; <code>V₂ = 1.56 kg ÷ (7800 kg/m³) = 0.00020 m³</code>; <code>ΔV = 0.00136 m³</code>; chia cho <code>S = 400 × 10⁻⁴ m² = 0.04 m²</code> được <code>Δh = 0.00136 ÷ 0.04 = 0.034 m = 34 mm</code> (trùng khớp 100%!).</li>
            <li><b>Kiểm tra các trường hợp giới hạn đặc biệt:</b> Nếu viên bi có <code>D = D₀</code> (lơ lửng trong nước) thì công thức cho <code>ΔV = 0 ⇒ Δh = 0</code>; nếu thay bằng vật nhẹ hơn nước (<code>D &lt; D₀</code>, thả xuống nước nó tự nổi chứ không chìm xuống đáy nên không áp công thức chạm đáy mà <code>V<sub>sau</sub> = m ÷ D₀ = V<sub>đầu</sub> ⇒ Δh = 0</code>!). Chỉ khi vật có <code>D &gt; D₀</code> chạm đáy bể mới làm mực nước tụt xuống!</li>
          </ul>
          <p><b>Kết luận:</b> Mực nước trong bể hạ xuống một đoạn <code>Δh = 34 mm</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tư duy cân bằng áp suất thủy tĩnh tại mặt đáy bể):</b> Xét toàn bộ khối vật chất trong bể đè lên đáy bể phẳng diện tích <code>S</code>. Ở trạng thái đầu (bi nằm trên hộp nổi, chưa có vật rắn nào chạm đáy bể), 100% trọng lượng của hệ <code>{nước + hộp + bi}</code> đều truyền qua áp lực thủy tĩnh của cột nước lên đáy bể: <code>F<sub>nước, đầu</sub> = (M<sub>nước</sub> + m<sub>h</sub> + m)g</code>. Ở trạng thái sau, hòn bi thép chạm trực tiếp vào đáy bể và đè lên điểm tiếp xúc đáy một áp lực rắn bằng phản lực đáy <code>N = P<sub>bi</sub> − F<sub>A, bi</sub> = mg(1 − D₀ ÷ D)</code>, nên phần áp lực thủy tĩnh do riêng cột nước truyền xuống đáy đã <b>giảm đi đúng một lượng bằng <code>N</code></b>!</p>

          <p><b>Bước 2 (Liên hệ độ giảm áp lực thủy tĩnh với độ hạ cột nước <code>Δh</code>):</b> Vì áp lực thủy tĩnh của nước lên đáy bể là <code>F<sub>nước</sub> = (p₀ + D₀ g H) × S</code>, độ giảm <code>ΔF<sub>nước</sub> = D₀ g Δh × S</code> phải bằng đúng phản lực đáy <code>N</code>:</p>
          <div class="math-block">D₀ g S Δh = m g (1 − ${F('D₀', 'D')}) ⇒ Δh = ${F('m', 'D₀ S')} × (1 − ${F('D₀', 'D')}) = ${F('1560', '1.0 × 400')} × (1 − ${F('1.0', '7.8')}) = 3.9 × ${F('6.8', '7.8')} = 3.4 cm = 34 mm</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho kết quả <code>34 mm</code> trùng khớp tuyệt đối với Cách 1 và mở ra một định lý tổng quát cực mạnh cho mọi đề thi Chuyên &amp; Olympic: <i>"Độ hạ mực nước <code>D₀ g S Δh</code> luôn bằng đúng phần ngoại lực đỡ phụ cho vật (dù là phản lực đáy bể <code>N</code> hay lực kéo của sợi dây lực kế treo từ trần xuống!)"</i>. Nhờ Cách 2, ngay cả khi bài toán biến tấu thành "nhấc bi ra khỏi hộp rồi treo lơ lửng trong nước bằng sợi chỉ gắn lên giá đỡ ngoài bể", ta cũng lập tức suy ra lực căng dây chính bằng <code>N</code> và mực nước vẫn hạ xuống đúng <code>34 mm</code>!</p>
        `,
        finalAnswerHtml: 'Mực nước trong bể hạ xuống một đoạn <code>Δh = 34 mm</code> (tức <code>3.4 cm</code>).',
        answerCalcHtml: '<code>V<sub>nổi</sub> = 1560 ÷ 1.0 = 1560 cm³</code>; <code>V<sub>chìm</sub> = 1560 ÷ 7.8 = 200 cm³</code> ⇒ <code>ΔV = 1560 − 200 = 1360 cm³</code> ⇒ <code>Δh = 1360 ÷ 400 = 3.4 cm = 34 mm</code>.',
        answerVerifyHtml: 'Kiểm tra qua phản lực đáy bể: <code>N = (1.56 − 0.20) × 10 = 13.6 N</code>; độ giảm áp suất nước ở đáy bể <code>Δp = N ÷ S = 13.6 N ÷ 0.04 m² = 340 Pa</code> ⇒ độ hạ cột nước <code>Δh = Δp ÷ (D₀ g) = 340 ÷ 10000 = 0.034 m = 34 mm</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên đổi cm sang mm &amp; Sai lầm bản chất thể tích chiếm chỗ</div>
          <ul>
            <li><b>Bẫy 1 (Quên đổi đơn vị cuối cùng từ <code>cm</code> sang <code>mm</code>):</b> Tính hoàn toàn đúng <code>Δh = 1360 ÷ 400 = 3.4 cm</code> nhưng không đọc kỹ đơn vị câu hỏi yêu cầu là <b>milimét (mm)</b> nên điền đáp số sai <code>3.4</code>.</li>
            <li><b>Bẫy 2 (Quên trừ thể tích thật <code>200 cm³</code> của viên bi khi nằm dưới đáy bể):</b> Tưởng nhấc viên bi khỏi hộp làm nước hạ <code>1560 ÷ 400 = 3.9 cm</code> mà quên rằng viên bi được thả chìm vào chính bể đó chứ không mang ra ngoài bể, dẫn tới đáp số sai <code>39 mm</code>.</li>
            <li><b>Bẫy 3 (Ngộ nhận thả bi xuống bể chỉ tính riêng phần thể tích viên bi):</b> Chỉ lấy thể tích viên bi chia diện tích đáy <code>200 cm³ ÷ 400 cm² = 0.5 cm</code>, dẫn tới đáp số sai <code>5 mm</code>.</li>
          </ul>
        `
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 103 — TRUYỀN NHIỆT & CÂN BẰNG NHIỆT CƠ BẢN
       ====================================================================== */
    {
      id: 103,
      grade: 1,
      domain: 'thermo',
      curriculumRank: 3,
      traditions: ['vn', 'asia'],
      topic: 'Chuyên đề 103: Truyền nhiệt, Nhiệt dung riêng & Phương trình cân bằng nhiệt',
      shortTitle: 'Truyền Nhiệt & Cân Bằng Nhiệt Cơ Bản',
      title: 'Cân Bằng Nhiệt Giữa Quả Cầu Đồng Nóng Và Nước Trong Nhiệt Lượng Kế Nhôm',
      exam: 'KHTN 8 & Đề Kiểm Tra Đội Tuyển Vật Lí THCS',
      stars: 2,
      vizId: 'phys_103_calorim',
      vizTitle: 'Mô Hình Nhiệt Lượng Kế, Nhiệt Kế & Cân Bằng Nhiệt Lượng',
      vizGuideHtml: 'Kéo thanh trượt tiến trình trao đổi nhiệt để quan sát nhiệt độ quả cầu đồng giảm dần và nhiệt độ hệ {nước + bình nhôm} tăng lên hội tụ về điểm cân bằng.',
      answerUnit: '°C',
      answerTolerance: { value: 30, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập nhiệt độ cân bằng của hệ (°C)...',
      acceptedAnswers: ['30'],
      statementHtml: `
        <p>Một nhiệt lượng kế bằng nhôm có khối lượng <code>m₁ = 250 g</code> đang chứa <code>m₂ = 400 g</code> nước ở cùng nhiệt độ ban đầu <code>t₁ = 20 °C</code>. Người ta thả nhẹ vào nhiệt lượng kế một quả cầu đặc bằng đồng có khối lượng <code>m₃ = 500 g</code> vừa được nung nóng đến nhiệt độ <code>t₂ = 130 °C</code>.</p>
        <p>Biết nhiệt dung riêng của nhôm là <code>c₁ = 880 J/(kg·K)</code>, của nước là <code>c₂ = 4200 J/(kg·K)</code>, của đồng là <code>c₃ = 380 J/(kg·K)</code>. Giả sử nước không bị hóa hơi và bỏ qua sự trao đổi nhiệt với môi trường bên ngoài.</p>
        <p>Tính nhiệt độ <code>t</code> của hệ khi đạt trạng thái cân bằng nhiệt (theo đơn vị °C).</p>
      `,
      hints: [
        'Đổi tất cả khối lượng sang đơn vị chuẩn kilôgam: m₁ = 0.25 kg, m₂ = 0.40 kg, m₃ = 0.50 kg.',
        'Xác định rõ vật tỏa nhiệt và vật thu nhiệt: quả cầu đồng tỏa nhiệt hạ từ 130 °C xuống t; CẢ vỏ bình nhôm lẫn nước trong bình đều thu nhiệt tăng từ 20 °C lên t.',
        'Tính tổng nhiệt dung thu C<sub>thu</sub> = m₁c₁ + m₂c₂ và nhiệt dung tỏa C<sub>tỏa</sub> = m₃c₃ rồi giải C<sub>thu</sub> × (t − 20) = C<sub>tỏa</sub> × (130 − t).'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong một hệ cô lập về nhiệt không sinh công cơ học và không xảy ra chuyển pha, định luật bảo toàn năng lượng khẳng định: tổng nhiệt lượng do các vật nóng hơn tỏa ra bằng đúng tổng nhiệt lượng do các vật lạnh hơn thu vào cho tới khi mọi thành phần trong hệ hội tụ về cùng một nhiệt độ cân bằng <code>t</code>. Sai lầm ngây thơ thường gặp nhất là chỉ xét nước với quả cầu đồng mà <b>quên mất chiếc vỏ bình nhiệt lượng kế bằng nhôm</b> cũng đang tiếp xúc trực tiếp với nước và cùng nóng lên từ <code>20 °C</code> tới <code>t</code>, hoặc thấy đồng ở <code>130 °C &gt; 100 °C</code> đã vội vàng đoán mò nước sẽ sôi!</p>
        <ol>
          <li><b>Mở khóa 1 (Đổi khối lượng sang chuẩn SI &amp; nhận diện đầy đủ các vật trao đổi nhiệt):</b> Đổi các khối lượng từ gam sang kilôgam và chia hệ thành 2 nhóm rõ rệt: nhóm thu nhiệt ở <code>20 °C</code> (gồm cả vỏ bình nhôm lẫn nước) và nhóm tỏa nhiệt ở <code>130 °C</code> (quả cầu đồng).</li>
          <li><b>Mở khóa 2 (Gộp nhiệt dung tổng hợp <code>C = m × c</code> cho nhóm cùng nhiệt độ đầu):</b> Tính nhiệt dung thu <code>C<sub>thu</sub> = m₁c₁ + m₂c₂</code> và nhiệt dung tỏa <code>C<sub>tỏa</sub> = m₃c₃</code> (đơn vị <code>J/K</code> hoặc <code>J/°C</code>) để rút gọn phương trình cân bằng nhiệt về dạng hai số hạng cực đẹp.</li>
          <li><b>Mở khóa 3 (Giải tìm <code>t</code> và hậu kiểm điều kiện không sôi <code>t &lt; 100 °C</code>):</b> Giải phương trình bậc nhất theo <code>t</code> và kiểm chứng kết quả nằm thấp hơn điểm sôi của nước ở áp suất thường, xác nhận giả thiết không hóa hơi là hoàn toàn chặt chẽ.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Phương trình cân bằng nhiệt ★',
          title: 'Thiết lập Q<sub>thu</sub> = Q<sub>tỏa</sub> chuẩn SI với đầy đủ nhiệt dung của vỏ bình nhôm',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn SI &amp; Phân nhóm vật thu – vật tỏa):</b> Ta đổi toàn bộ khối lượng từ đơn vị gam sang đơn vị chuẩn SI kilôgam (<code>1 g = 0.001 kg</code>) và lưu ý rằng độ biến thiên nhiệt độ <code>1 °C</code> hoàn toàn tương đương với độ biến thiên <code>1 K</code> trên thang Kelvin (<code>Δt(°C) = ΔT(K)</code>):</p>
            <ul>
              <li><b>Nhóm vật thu nhiệt</b> (cùng ở nhiệt độ đầu <code>t₁ = 20 °C</code>, tăng lên tới <code>t</code>):
                (1) Nhiệt lượng kế bằng nhôm có <code>m₁ = 250 g = 0.25 kg</code>, <code>c₁ = 880 J/(kg·K)</code>;
                (2) Nước chứa trong bình có <code>m₂ = 400 g = 0.40 kg</code>, <code>c₂ = 4200 J/(kg·K)</code>.</li>
              <li><b>Vật tỏa nhiệt</b> (ở nhiệt độ đầu <code>t₂ = 130 °C</code>, hạ xuống tới <code>t</code>): Quả cầu đặc bằng đồng có <code>m₃ = 500 g = 0.50 kg</code>, <code>c₃ = 380 J/(kg·K)</code>.</li>
              <li><b>Điều kiện áp dụng:</b> Hệ cách nhiệt với môi trường ngoài và giả thiết chưa xảy ra hóa hơi nước (sẽ kiểm chứng <code>20 °C &lt; t &lt; 100 °C</code> sau khi giải).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Đã đồng bộ 100% sang hệ SI <code>(kg, J, K)</code> và kiểm kê đủ cả 3 vật tham gia trao đổi nhiệt không bỏ sót vỏ bình nhôm.</p>

            <p><b>Bước 2 (Áp dụng phương trình cân bằng nhiệt &amp; Lập hệ thức chữ tường minh):</b> Theo công thức nhiệt lượng khi không chuyển pha <code>Q = m c Δt</code> (với <code>Δt &gt; 0</code> là độ tăng hoặc độ giảm nhiệt độ dương): nhiệt lượng bình nhôm thu vào là <code>Q₁ = m₁ c₁ (t − t₁)</code>, nhiệt lượng nước thu vào là <code>Q₂ = m₂ c₂ (t − t₁)</code>, còn nhiệt lượng quả cầu đồng tỏa ra là <code>Q₃ = m₃ c₃ (t₂ − t)</code>. Phương trình cân bằng nhiệt <code>Q<sub>thu</sub> = Q<sub>tỏa</sub></code> cho ta:</p>
            <div class="math-block">Q₁ + Q₂ = Q₃ ⇔ m₁ c₁ (t − t₁) + m₂ c₂ (t − t₁) = m₃ c₃ (t₂ − t)</div>
            <p>Đặt nhân tử chung <code>(t − t₁)</code> ở vế trái thông qua đại lượng nhiệt dung thu tổng hợp <code>C<sub>thu</sub> = m₁ c₁ + m₂ c₂</code> và nhiệt dung tỏa <code>C<sub>tỏa</sub> = m₃ c₃</code>:</p>
            <div class="math-block">(m₁ c₁ + m₂ c₂) × (t − t₁) = (m₃ c₃) × (t₂ − t) ⇔ C<sub>thu</sub> × (t − t₁) = C<sub>tỏa</sub> × (t₂ − t)</div>
            <p>✅ <b>Chốt Bước 2:</b> Đã gom gọn hệ 3 vật về phương trình cân bằng hai nhiệt dung đối kháng <code>C<sub>thu</sub>(t − t₁) = C<sub>tỏa</sub>(t₂ − t)</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính riêng giá trị từng nhiệt dung thành phần theo đơn vị <code>J/K</code> (hay <code>J/°C</code>):</p>
            <div class="math-block">C<sub>thu</sub> = (0.25 kg) × [880 J/(kg·K)] + (0.40 kg) × [4200 J/(kg·K)] = 220 J/K + 1680 J/K = 1900 J/K</div>
            <div class="math-block">C<sub>tỏa</sub> = (0.50 kg) × [380 J/(kg·K)] = 190 J/K</div>
            <p>Thay <code>C<sub>thu</sub> = 1900 J/K</code>, <code>C<sub>tỏa</sub> = 190 J/K</code>, <code>t₁ = 20 °C</code> và <code>t₂ = 130 °C</code> vào phương trình cân bằng nhiệt, sau đó chia cả hai vế cho ước chung <code>190 J/K</code> để rút gọn ngay lập tức:</p>
            <div class="math-block">1900 × (t − 20) = 190 × (130 − t) ⇔ 10 × (t − 20) = 130 − t</div>
            <div class="math-block">10t − 200 = 130 − t ⇔ 10t + t = 130 + 200 ⇔ 11t = 330 ⇒ t = ${F('330', '11')} = 30 °C</div>
            <p>✅ <b>Chốt Bước 3:</b> Nhiệt độ cân bằng của toàn hệ là <code>t = 30 °C</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra điều kiện không chuyển pha &amp; Kết luận):</b></p>
            <ul>
              <li><b>Thử lại bảo toàn năng lượng tuyệt đối:</b> Nhiệt lượng bình nhôm thu vào là <code>Q₁ = 220 × (30 − 20) = 2200 J</code>; nhiệt lượng nước thu vào là <code>Q₂ = 1680 × (30 − 20) = 16800 J</code> ⇒ Tổng nhiệt thu <code>Q<sub>thu</sub> = 2200 + 16800 = 19000 J</code>. Nhiệt lượng quả cầu đồng tỏa ra là <code>Q<sub>tỏa</sub> = 190 × (130 − 30) = 190 × 100 = 19000 J</code>. Hai vế bằng nhau từng Joule (<code>19000 J = 19000 J</code>)!</li>
              <li><b>Kiểm tra điều kiện vật lí không sôi:</b> Giá trị <code>t = 30 °C</code> thỏa mãn nghiêm ngặt <code>20 °C &lt; 30 °C &lt; 100 °C</code> (thực tế ngay cả khi quả cầu đồng truyền nhiệt cục bộ ban đầu và hơi nước kịp ngưng tụ lại trong bình kín, trạng thái cân bằng nhiệt động cuối cùng của hệ cô lập vẫn duy nhất là nước lỏng ở <code>30 °C</code>!).</li>
            </ul>
            <p><b>Kết luận:</b> Nhiệt độ của hệ khi đạt trạng thái cân bằng nhiệt là <code>t = 30 °C</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Trung bình có trọng số',
          title: 'Áp dụng trực tiếp công thức tâm tỉ cự nhiệt dung tổng quát cho hệ N vật',
          bodyHtml: `
            <p><b>Bước 1 (Chứng minh công thức tâm tỉ cự nhiệt dung):</b> Với một hệ cô lập gồm các vật không chuyển pha có nhiệt dung lần lượt là <code>C₁, C₂, …, C<sub>n</sub></code> ở nhiệt độ ban đầu <code>t₁, t₂, …, t<sub>n</sub></code>, tổng biến thiên nội năng bằng không: <code>∑ Cᵢ(t − tᵢ) = 0</code>. Tách tổng ra ta thu được công thức trung bình cộng có trọng số theo nhiệt dung (giống hệt công thức tọa độ khối tâm trong cơ học!):</p>
            <div class="math-block">t = ${F('C₁ t₁ + C₂ t₁ + C₃ t₂', 'C₁ + C₂ + C₃')} = ${F('C<sub>thu</sub> × t₁ + C<sub>tỏa</sub> × t₂', 'C<sub>thu</sub> + C<sub>tỏa</sub>')}</div>

            <p><b>Bước 2 (Tối giản trọng số nhiệt dung <code>10 : 1</code> và tính nhẩm một dòng):</b> Ta có <code>C<sub>thu</sub> = 220 + 1680 = 1900 J/K</code> và <code>C<sub>tỏa</sub> = 190 J/K</code>, tức tỉ số trọng số nhiệt dung là <code>C<sub>thu</sub> : C<sub>tỏa</sub> = 10 : 1</code>. Thay thẳng tỉ số trọng số vào công thức:</p>
            <div class="math-block">t = ${F('10 × (20 °C) + 1 × (130 °C)', '10 + 1')} = ${F('200 + 130', '11')} °C = ${F('330', '11')} °C = 30 °C</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho ngay kết quả <code>t = 30 °C</code> và làm nổi bật bức tranh vật lí: vì nhiệt dung của hệ <code>{nước + bình nhôm}</code> lớn gấp <code>10 lần</code> nhiệt dung quả cầu đồng, nên hệ lạnh chỉ nhích lên <code>+10 °C</code> trong khi quả cầu đồng phải tụt xuống tới <code>−100 °C</code>! Đặc biệt trong các bài toán Olympic nâng cao gồm <b>3 hoặc 4 vật ở các nhiệt độ đầu khác nhau</b> (ví dụ <code>20 °C</code>, <code>50 °C</code>, <code>130 °C</code> — lúc đầu chưa biết vật ở <code>50 °C</code> sẽ thu nhiệt hay tỏa nhiệt!), <b>Cách 2</b> giải ra thẳng <code>t</code> trong một dòng mà không cần chia trường hợp xét dấu <code>|t − 50|</code>!</p>
          `
        }
      ],
      finalAnswerHtml: 'Nhiệt độ của hệ khi cân bằng nhiệt là <code>t = 30 °C</code>.',
      answerCalcHtml: '<code>C<sub>thu</sub> = 0.25 × 880 + 0.40 × 4200 = 1900 J/K</code>; <code>C<sub>tỏa</sub> = 0.50 × 380 = 190 J/K</code> ⇒ <code>t = (1900 × 20 + 190 × 130) ÷ (1900 + 190) = 62700 ÷ 2090 = 30 °C</code>.',
      answerVerifyHtml: 'Kiểm chứng năng lượng từng thành phần: nhôm thu <code>220 × 10 = 2200 J</code>, nước thu <code>1680 × 10 = 16800 J</code> (tổng thu <code>19000 J</code>); đồng tỏa <code>190 × 100 = 19000 J</code>; ngoài ra <code>62700 ÷ 2090 = 30 °C &lt; 100 °C</code> nên nước không sôi (khớp 100%).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <ul>
          <li><b>Bẫy 1 (Bỏ quên nhiệt lượng thu vào của vỏ nhiệt lượng kế nhôm):</b> Chỉ viết <code>m₂c₂(t − 20) = m₃c₃(130 − t) ⇔ 1680(t − 20) = 190(130 − t)</code>, dẫn tới đáp số sai <code>t ≈ 31.18 °C</code>.</li>
          <li><b>Bẫy 2 (Viết sai thứ tự hiệu nhiệt độ vật tỏa thành <code>t − 130</code> thay vì <code>130 − t</code>):</b> Viết <code>1900(t − 20) = 190(t − 130)</code> làm cả hai vế cùng dấu, giải ra đáp số phi vật lí <code>t ≈ 7.78 °C</code> (thấp hơn cả vật lạnh nhất!).</li>
          <li><b>Bẫy 3 (Ngộ nhận đồng <code>130 °C &gt; 100 °C</code> bắt buộc làm cả bình nước sôi ở <code>100 °C</code>):</b> Không tính tổng nhiệt dung mà kết luận vội <code>t = 100 °C</code> (thực tế muốn đun hệ này lên <code>100 °C</code> cần tới <code>1900 × 80 = 152000 J</code>, trong khi đồng giảm xuống <code>100 °C</code> chỉ tỏa tối đa <code>190 × 30 = 5700 J</code>!).</li>
        </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Nước có nhiệt dung riêng <code>4200 J/(kg·K)</code> lớn gấp hơn <code>11 lần</code> đồng, đó là lý do nước được dùng làm chất tải nhiệt làm mát động cơ và lò phản ứng hạt nhân cực kỳ hiệu quả.</p>
      `,

      exam2: {
        title: 'Rót Liên Tiếp Các Ca Nước Nóng Vào Bình Nước Lạnh Cách Nhiệt',
        exam: 'Đề Thi HSG Vật Lí THCS Hà Nội',
        twistSummary: 'Không cho biết khối lượng nước trong bình cũng như khối lượng mỗi ca nước, đòi hỏi lập tỉ số khối lượng M/m từ lần rót đầu tiên.',
        answerUnit: '°C',
        answerTolerance: { value: 50, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập nhiệt độ cuối cùng trong bình (°C)...',
        acceptedAnswers: ['50'],
        statementHtml: `
          <p>Một bình cách nhiệt ban đầu chứa một lượng nước lạnh ở nhiệt độ <code>t₀ = 20 °C</code>. Người ta rót ca nước nóng thứ nhất (ở nhiệt độ <code>t<sub>n</sub> = 80 °C</code>) vào bình; khi cân bằng nhiệt, nhiệt độ nước trong bình tăng lên tới <code>t₁ = 35 °C</code>.</p>
          <p>Bỏ qua nhiệt dung của bình cách nhiệt và sự thất thoát nhiệt ra môi trường. Người ta tiếp tục rót thêm <b>2 ca nước nóng giống hệt như ca đầu</b> (cùng khối lượng nước mỗi ca và cùng ở nhiệt độ <code>80 °C</code>) vào bình đó.</p>
          <p>Tính nhiệt độ cân bằng cuối cùng <code>t</code> của nước trong bình (theo đơn vị °C).</p>
        `,
        hints: [
          'Đừng cộng nhẩm 35 + 15 + 15 = 65 °C! Mỗi ca sau rót vào khi nước trong bình đã ấm hơn và nhiều hơn nên độ tăng nhiệt độ sẽ giảm dần.',
          'Gọi khối lượng nước lạnh ban đầu là M và khối lượng nước trong mỗi ca nóng là m. Dùng lần rót thứ nhất (t₁ = 35 °C) để tìm tỉ số M ÷ m.',
          'Sau khi rót thêm 2 ca nữa (tổng cộng đã rót 3 ca = 3m ở 80 °C vào M ở 20 °C), viết phương trình cân bằng nhiệt tổng thể giữa trạng thái đầu và trạng thái cuối!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Bài toán cố tình giấu kín cả khối lượng nước lạnh ban đầu <code>M</code> trong bình lẫn khối lượng <code>m</code> của mỗi ca nước nóng, lại dùng hiệu ứng tâm lý "ca đầu tiên làm nước tăng <code>15 °C</code> (từ <code>20 °C</code> lên <code>35 °C</code>)" để bẫy học sinh nhân ba tuyến tính! Thực tế, mỗi ca sau rót vào phải đối mặt với hai yếu tố cản trở độ tăng nhiệt: (1) Tổng lượng nước sẵn có trong bình ngày càng nhiều hơn (<code>M + m</code>, <code>M + 2m</code>...); (2) Chênh lệch nhiệt độ với mức <code>80 °C</code> ngày càng thu hẹp lại. Chìa khóa giải nhanh nhất là dựa vào <b>tính chất hàm trạng thái của nội năng</b> trong bình cách nhiệt kín: rót lần lượt 3 ca vào giữ nguyên trong bình cho kết quả cuối cùng <i>giống hệt</i> như gom cả 3 ca đổ vào cùng một lúc!</p>
          <ol>
            <li><b>Mở khóa 1 (Đặt ẩn khối lượng tương đối &amp; đọc chuẩn tổng số ca nước):</b> Gọi <code>M</code> là khối lượng nước lạnh đầu (<code>20 °C</code>), <code>m</code> là khối lượng 1 ca nước nóng (<code>80 °C</code>); xác định rõ "rót ca thứ nhất rồi rót <b>thêm 2 ca</b>" nghĩa là tổng cộng đã rót <code>3 ca</code> (<code>3m</code>).</li>
            <li><b>Mở khóa 2 (Giải mã tỉ số <code>M ÷ m</code> từ phép đo lần rót đầu tiên):</b> Áp dụng phương trình cân bằng nhiệt cho trạng thái <code>t₁ = 35 °C</code> để biểu diễn chính xác <code>M</code> theo đơn vị <code>m</code> (<code>M = 3m</code>).</li>
            <li><b>Mở khóa 3 (Nhảy thẳng từ trạng thái gốc sang trạng thái cuối sau 3 ca):</b> Lập phương trình cân bằng nhiệt tổng thể giữa khối nước gốc <code>M = 3m</code> (ở <code>20 °C</code>) và tổng 3 ca nước nóng <code>3m</code> (ở <code>80 °C</code>) để chốt ngay <code>t</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đặt ẩn chuẩn SI &amp; Kiểm đếm tổng lượng chất):</b> Ta đặt các đại lượng vật lí theo đơn vị chuẩn SI:</p>
          <ul>
            <li>Khối lượng nước lạnh ban đầu có sẵn trong bình cách nhiệt: <code>M</code> (<code>kg</code>, <code>M &gt; 0</code>) ở nhiệt độ đầu <code>t₀ = 20 °C</code>.</li>
            <li>Khối lượng nước nóng trong mỗi ca giống hệt nhau: <code>m</code> (<code>kg</code>, <code>m &gt; 0</code>) ở cùng nhiệt độ đầu <code>t<sub>n</sub> = 80 °C</code>; nhiệt dung riêng của nước là <code>c</code> [<code>J/(kg·K)</code>, <code>c &gt; 0</code>].</li>
            <li>Sau khi rót ca nước nóng thứ nhất (<code>1m</code>): nhiệt độ cân bằng của khối nước <code>(M + m)</code> trong bình đạt <code>t₁ = 35 °C</code>.</li>
            <li>Sau khi rót tiếp <b>thêm 2 ca nữa</b> (không múc nước ra, bỏ qua nhiệt dung vỏ bình và hao phí nhiệt): tổng số ca nước nóng đã rót vào bình là <code>N = 1 + 2 = 3 ca</code>, ứng với tổng khối lượng nước nóng <code>M<sub>nóng</sub> = 3m</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã xác định rõ cấu hình hệ kín gồm khối nước lạnh gốc <code>M</code> (ở <code>20 °C</code>) và tổng cộng <code>3 ca</code> nước nóng có khối lượng <code>3m</code> (ở <code>80 °C</code>).</p>

          <p><b>Bước 2 (Áp dụng định luật bảo toàn năng lượng nhiệt cho lần rót đầu &amp; toàn quá trình):</b></p>
          <ul>
            <li><b>Xét lần rót ca thứ nhất:</b> Khối nước lạnh <code>M</code> thu nhiệt tăng từ <code>t₀ = 20 °C</code> lên <code>t₁ = 35 °C</code>, còn ca nước nóng thứ nhất <code>m</code> tỏa nhiệt giảm từ <code>t<sub>n</sub> = 80 °C</code> xuống <code>t₁ = 35 °C</code>:</li>
          </ul>
          <div class="math-block">M × c × (t₁ − t₀) = m × c × (t<sub>n</sub> − t₁) &nbsp; (1)</div>
          <ul>
            <li><b>Xét toàn bộ quá trình từ trạng thái ban đầu đến sau khi cân bằng cả 3 ca:</b> Vì toàn bộ lượng nước rót vào đều nằm lại trong bình cách nhiệt cô lập (không thất thoát nhiệt, không tách chất ra ngoài), theo định luật bảo toàn nội năng, tổng nhiệt lượng mà khối nước lạnh ban đầu <code>M</code> thu vào để tăng từ <code>t₀</code> lên nhiệt độ cuối <code>t</code> bằng tổng nhiệt lượng mà cả <code>3 ca</code> nước nóng (tổng khối lượng <code>3m</code>) tỏa ra khi hạ từ <code>t<sub>n</sub></code> xuống <code>t</code>:</li>
          </ul>
          <div class="math-block">M × c × (t − t₀) = (3m) × c × (t<sub>n</sub> − t) &nbsp; (2)</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong cặp phương trình trạng thái liên kết tỉ số <code>M ÷ m</code> ở phương trình <code>(1)</code> với nhiệt độ cuối cùng <code>t</code> ở phương trình <code>(2)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Từ phương trình <code>(1)</code>, chia cả hai vế cho nhiệt dung riêng <code>c &gt; 0</code> rồi thay <code>t₀ = 20 °C</code>, <code>t₁ = 35 °C</code>, <code>t<sub>n</sub> = 80 °C</code> để tìm mối liên hệ giữa <code>M</code> và <code>m</code>:</p>
          <div class="math-block">M × (35 − 20) = m × (80 − 35) ⇔ 15 M = 45 m ⇔ M = ${F('45', '15')} m = 3m</div>
          <p>Thế <code>M = 3m</code>, <code>t₀ = 20 °C</code> và <code>t<sub>n</sub> = 80 °C</code> vào phương trình <code>(2)</code>:</p>
          <div class="math-block">(3m) × c × (t − 20) = (3m) × c × (80 − t)</div>
          <p>Chia cả hai vế cho nhân tử chung dương <code>(3 m c) &gt; 0</code> để khử hoàn toàn cả <code>m</code> lẫn <code>c</code>:</p>
          <div class="math-block">t − 20 = 80 − t ⇔ t + t = 80 + 20 ⇔ 2t = 100 ⇒ t = ${F('100', '2')} = 50 °C</div>
          <p>✅ <b>Chốt Bước 3:</b> Nhiệt độ cân bằng cuối cùng của nước trong bình sau khi rót thêm 2 ca nước nóng là <code>t = 50 °C</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra giới hạn nhiệt động lực học &amp; Kết luận):</b></p>
          <ul>
            <li><b>Ý nghĩa vật lí trực quan:</b> Kết quả <code>M = 3m</code> cho thấy lượng nước lạnh ban đầu gấp đúng <code>3 lần</code> một ca nước nóng; vậy khi rót đủ <code>3 ca</code> nước nóng (<code>3m</code> ở <code>80 °C</code>) vào lượng nước lạnh bằng đúng nó (<code>3m</code> ở <code>20 °C</code>), nhiệt độ cân bằng tất yếu nằm chính giữa hai nhiệt độ đầu: <code>(20 + 80) ÷ 2 = 50 °C</code>!</li>
            <li><b>Kiểm tra giới hạn nhiệt động:</b> Nhiệt độ tăng dần đơn điệu nhưng chậm dần và luôn bị chặn trên bởi nhiệt độ nguồn nóng: <code>20 °C &lt; 35 °C &lt; 50 °C &lt; 80 °C</code> (phù hợp tuyệt đối với Nguyên lý II Nhiệt động lực học).</li>
          </ul>
          <p><b>Kết luận:</b> Nhiệt độ cân bằng cuối cùng của nước trong bình là <code>t = 50 °C</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập sơ đồ truy hồi tuần tự từng ca nước một):</b> Với tỉ số <code>M = 3m</code> đã tìm được từ ca thứ nhất (<code>15M = 45m ⇒ M = 3m</code>), ta có thể theo dõi chi tiết diễn biến trong bình qua từng lần rót để kiểm tra quy luật giảm dần của bước nhảy nhiệt độ. Ngay sau khi ca thứ nhất cân bằng, trong bình đang chứa tổng khối lượng nước là <code>M₁ = M + m = 3m + m = 4m</code> ở nhiệt độ đồng nhất <code>t₁ = 35 °C</code>.</p>

          <p><b>Bước 2 (Tính nhiệt độ cân bằng sau ca thứ 2 và sau ca thứ 3):</b></p>
          <ul>
            <li><b>Rót ca nóng thứ 2</b> (khối lượng <code>m</code> ở <code>80 °C</code> trộn vào <code>4m</code> đang ở <code>35 °C</code>, tạo thành tổng khối lượng <code>5m</code> ở nhiệt độ <code>t₂</code>):</li>
          </ul>
          <div class="math-block">4m × c × (t₂ − 35) = m × c × (80 − t₂) ⇔ 5t₂ = 140 + 80 = 220 ⇒ t₂ = 44 °C &nbsp; (tăng thêm +9 °C)</div>
          <ul>
            <li><b>Rót tiếp ca nóng thứ 3</b> (khối lượng <code>m</code> ở <code>80 °C</code> trộn vào <code>5m</code> đang ở <code>44 °C</code>, tạo thành tổng khối lượng <code>6m</code> ở nhiệt độ <code>t₃</code>):</li>
          </ul>
          <div class="math-block">5m × c × (t₃ − 44) = m × c × (80 − t₃) ⇔ 6t₃ = 220 + 80 = 300 ⇒ t₃ = 50 °C &nbsp; (tăng thêm +6 °C)</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Dãy nhiệt độ qua từng ca <code>20 °C → 35 °C (+15 °C) → 44 °C (+9 °C) → 50 °C (+6 °C)</code> cho kết quả cuối <code>50 °C</code> khớp 100% với Cách 1. Khi làm bài thi mà không múc nước ra giữa chừng (kể cả đề bắt rót thêm 50 ca!), <b>Cách 1 (Hàm trạng thái đầu – cuối)</b> nhanh gấp nhiều lần; ngược lại, nếu đề bài có thêm thao tác <i>"sau mỗi lần rót lại múc bỏ bớt 1 ca hỗn hợp ra ngoài"</i> hoặc hỏi nhiệt độ ở từng ca trung gian, thì quy trình truy hồi từng bước của <b>Cách 2</b> là công cụ chuẩn mực duy nhất!</p>
        `,
        finalAnswerHtml: 'Nhiệt độ cân bằng cuối cùng của nước trong bình là <code>t = 50 °C</code>.',
        answerCalcHtml: 'Ca 1: <code>M(35 − 20) = m(80 − 35) ⇒ 15M = 45m ⇒ M = 3m</code> ⇒ Tổng 3 ca (<code>3m</code> ở <code>80 °C</code> trộn với <code>3m</code> ở <code>20 °C</code>): <code>t = (3 × 20 + 3 × 80) ÷ (3 + 3) = 50 °C</code>.',
        answerVerifyHtml: 'Kiểm chứng độc lập qua chuỗi truy hồi 3 bước: Ca 1: <code>(3 × 20 + 80) ÷ 4 = 35 °C</code>; Ca 2: <code>(4 × 35 + 80) ÷ 5 = 44 °C</code>; Ca 3: <code>(5 × 44 + 80) ÷ 6 = 300 ÷ 6 = 50 °C</code> (cả hai con đường cho cùng đáp số <code>50 °C</code>).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Cộng tuyến tính độ tăng nhiệt độ &amp; Đếm nhầm tổng số ca</div>
          <ul>
            <li><b>Bẫy 1 (Cộng tuyến tính ngây thơ mỗi ca tăng <code>15 °C</code>):</b> Thấy ca đầu tiên làm tăng từ <code>20 °C</code> lên <code>35 °C</code> (<code>+15 °C</code>) liền tính <code>35 + 2 × 15</code>, dẫn tới đáp số sai <code>65 °C</code>.</li>
            <li><b>Bẫy 2 (Đọc lướt "rót thêm 2 ca" thành "tổng cộng chỉ có 2 ca"):</b> Giải phương trình gộp với <code>2m</code> thay vì <code>3m</code>: <code>3m(t − 20) = 2m(80 − t) ⇒ 5t = 220</code>, dẫn tới dừng nhầm ở nhiệt độ của ca thứ hai là <code>44 °C</code>.</li>
            <li><b>Bẫy 3 (Quên cộng khối lượng ca nước trước đã nằm sẵn trong bình khi giải tuần tự):</b> Ở lần rót thứ 2 vẫn viết khối lượng nước thu nhiệt là <code>3m(t₂ − 35) = m(80 − t₂)</code> thay vì <code>4m(t₂ − 35)</code>, dẫn tới chuỗi kết quả sai <code>46.25 °C → 54.69 °C</code>.</li>
          </ul>
        `
      },

      exam3: {
        title: 'Hiệu Suất Chuyển Hóa Quang – Nhiệt Của Bộ Thu Năng Lượng Mặt Trời Dòng Chảy Đều',
        exam: 'Vanda Science & IJSO Junior',
        twistSummary: 'Kết hợp công suất bức xạ mặt trời, lưu lượng dòng nước chảy liên tục theo thời gian và hiệu suất trao đổi năng lượng.',
        answerUnit: '%',
        answerTolerance: { value: 60, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập hiệu suất H của bộ thu nhiệt (%)...',
        acceptedAnswers: ['60'],
        statementHtml: `
          <p>Một bộ đun nước năng lượng mặt trời đặt trên mái nhà nhận công suất bức xạ mặt trời chiếu tới ổn định là <code>P₀ = 2100 W</code>. Nước chảy liên tục, đều đặn qua hệ ống thu nhiệt với lưu lượng thể tích <code>1.5 lít/phút</code>.</p>
          <p>Nhiệt kế gắn ở đầu ống vào chỉ <code>t₁ = 24 °C</code> và nhiệt kế ở đầu ống ra chỉ ổn định ở <code>t₂ = 36 °C</code>. Biết khối lượng riêng của nước là <code>D = 1.0 kg/lít</code> và nhiệt dung riêng của nước là <code>c = 4200 J/(kg·K)</code>.</p>
          <p>Tính hiệu suất chuyển hóa năng lượng <code>H</code> của bộ đun nước mặt trời đó (theo đơn vị %).</p>
        `,
        hints: [
          'Chọn một khoảng thời gian khảo sát thuận tiện nhất, ví dụ Δτ = 1 phút = 60 giây.',
          'Tính khối lượng nước m chảy qua ống trong 60 giây và nhiệt lượng có ích Q<sub>ích</sub> = m × c × (t₂ − t₁) mà lượng nước đó nhận được.',
          'Tính tổng năng lượng bức xạ mặt trời E<sub>tp</sub> = P₀ × Δτ chiếu tới trong 60 giây rồi lập tỉ số H = (Q<sub>ích</sub> ÷ E<sub>tp</sub>) × 100%.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khác với việc đun một ấm nước đứng yên trên bếp, bộ thu nhiệt mặt trời ở đây hoạt động ở <b>chế độ dòng chảy dừng (steady-state flow)</b>: nước lạnh liên tục đi vào ở <code>24 °C</code> và nước ấm liên tục chảy ra ở <code>36 °C</code> mà không có một "tổng khối lượng nước cố định" nào cho sẵn! Học sinh lúng túng tìm chữ <code>m</code> trong đề sẽ bị kẹt, hoặc nguy hiểm hơn là lấy khối lượng nước chảy trong <i>1 phút</i> chia thẳng cho công suất Watt (vốn tính trên <i>1 giây</i>: <code>1 W = 1 J/s</code>)! Phép giải chuẩn mực là cắt một cửa sổ thời gian xác định <code>Δτ</code> để đối chiếu năng lượng có ích và năng lượng toàn phần trên cùng cửa sổ thời gian đó.</p>
          <ol>
            <li><b>Mở khóa 1 (Chọn cửa sổ thời gian chuẩn SI <code>Δτ = 1 phút = 60 s</code>):</b> Quy đổi đồng bộ thời gian sang <code>giây</code> để ăn khớp hoàn toàn với đơn vị công suất <code>1 W = 1 J/s</code>.</li>
            <li><b>Mở khóa 2 (Tính khối lượng nước đi qua ống và nhiệt lượng có ích <code>Q<sub>ích</sub></code> trong <code>60 s</code>):</b> Từ lưu lượng <code>1.5 lít/phút</code> và <code>D = 1.0 kg/lít</code>, suy ra lượng nước <code>m = 1.5 kg</code> đã đi trọn vẹn từ đầu vào (<code>24 °C</code>) tới đầu ra (<code>36 °C</code>) trong <code>60 s</code>.</li>
            <li><b>Mở khóa 3 (Tính bức xạ mặt trời toàn phần <code>E<sub>tp</sub></code> trong <code>60 s</code> &amp; chốt hiệu suất <code>H</code>):</b> Lấy <code>Q<sub>ích</sub></code> chia cho <code>E<sub>tp</sub> = P₀ × Δτ</code> rồi nhân <code>100%</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn SI &amp; Chọn khoảng thời gian khảo sát):</b> Ta thống nhất toàn bộ đại lượng trong hệ đơn vị chuẩn quốc tế SI <code>(kg, s, K, J, W)</code>:</p>
          <ul>
            <li>Công suất bức xạ mặt trời toàn phần chiếu tới bộ thu: <code>P₀ = 2100 W = 2100 J/s</code>.</li>
            <li>Chọn khoảng thời gian khảo sát dòng chảy dừng là <code>Δτ = 1 phút = 60 s</code>.</li>
            <li>Thể tích nước chảy qua hệ ống trong thời gian <code>Δτ = 60 s</code> là <code>V = 1.5 lít</code>. Với khối lượng riêng của nước <code>D = 1.0 kg/lít</code> (tức <code>1000 kg/m³</code>, vì <code>1 lít = 1 dm³ = 0.001 m³</code>), khối lượng nước chảy qua bộ thu trong <code>60 s</code> là: <code>m = D × V = (1.0 kg/lít) × (1.5 lít) = 1.5 kg</code>.</li>
            <li>Nhiệt dung riêng của nước: <code>c = 4200 J/(kg·K)</code>; độ tăng nhiệt độ của mỗi kilôgam nước khi đi từ đầu vào tới đầu ra: <code>Δt = t₂ − t₁ = 36 °C − 24 °C = 12 °C</code> (tương ứng độ biến thiên <code>ΔT = 12 K</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Trong mỗi lát cắt thời gian chuẩn <code>Δτ = 60 s</code>, có đúng <code>m = 1.5 kg</code> nước nhận nhiệt tăng thêm <code>ΔT = 12 K</code> dưới công suất chiếu sáng <code>P₀ = 2100 J/s</code>.</p>

          <p><b>Bước 2 (Áp dụng công thức nhiệt lượng, năng lượng bức xạ &amp; Định nghĩa hiệu suất):</b></p>
          <ul>
            <li>Ở chế độ ổn định (nhiệt độ bản thân vỏ ống không đổi theo thời gian), phần năng lượng có ích chuyển hóa thành nội năng làm nóng dòng nước trong khoảng thời gian <code>Δτ</code> là:</li>
          </ul>
          <div class="math-block">Q<sub>ích</sub> = m × c × (t₂ − t₁)</div>
          <ul>
            <li>Tổng năng lượng bức xạ mặt trời chiếu tới diện tích thu nhiệt trong cùng khoảng thời gian <code>Δτ</code> đó là <code>E<sub>tp</sub> = P₀ × Δτ</code>. Hiệu suất chuyển hóa quang – nhiệt <code>H</code> của thiết bị được xác định bởi tỉ số phần trăm giữa năng lượng có ích và năng lượng toàn phần:</li>
          </ul>
          <div class="math-block">H = ${F('Q<sub>ích</sub>', 'E<sub>tp</sub>')} × 100% = ${F('m × c × (t₂ − t₁)', 'P₀ × Δτ')} × 100%</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong công thức chữ tường minh tính hiệu suất <code>H</code> trên cùng một khoảng thời gian <code>Δτ = 60 s</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính riêng nhiệt lượng có ích <code>Q<sub>ích</sub></code> mà <code>1.5 kg</code> nước hấp thụ được trong <code>60 s</code>:</p>
          <div class="math-block">Q<sub>ích</sub> = (1.5 kg) × [4200 J/(kg·K)] × (12 K) = (6300 J/K) × (12 K) = 75600 J</div>
          <p>Tính tổng năng lượng bức xạ mặt trời <code>E<sub>tp</sub></code> chiếu tới tấm thu trong <code>Δτ = 60 s</code>:</p>
          <div class="math-block">E<sub>tp</sub> = P₀ × Δτ = (2100 J/s) × (60 s) = 126000 J</div>
          <p>Thay <code>Q<sub>ích</sub> = 75600 J</code> và <code>E<sub>tp</sub> = 126000 J</code> vào biểu thức hiệu suất <code>H</code> rồi rút gọn từng bước (chia cả tử và mẫu cho <code>1260</code>):</p>
          <div class="math-block">H = ${F('75600 J', '126000 J')} × 100% = ${F('756', '1260')} × 100% = ${F('6 × 126', '10 × 126')} × 100% = 0.60 × 100% = 60%</div>
          <p>✅ <b>Chốt Bước 3:</b> Hiệu suất chuyển hóa năng lượng của bộ đun nước mặt trời là <code>H = 60%</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra thứ nguyên &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại trên khoảng thời gian bất kỳ khác (ví dụ <code>1 giờ = 3600 s</code>):</b> Trong <code>1 giờ</code>, lượng nước được đun nóng là <code>1.5 × 60 = 90 kg</code>, thu nhiệt lượng <code>90 × 4200 × 12 = 4536000 J = 4.536 MJ</code>; năng lượng mặt trời chiếu tới trong <code>1 giờ</code> là <code>2100 × 3600 = 7560000 J = 7.560 MJ</code> ⇒ tỉ số <code>4.536 ÷ 7.560 = 0.60 = 60%</code> (khẳng định kết quả hoàn toàn độc lập với <code>Δτ</code>!).</li>
            <li><b>Kiểm tra giới hạn vật lí &amp; hao phí:</b> Giá trị <code>0% &lt; 60% &lt; 100%</code> hoàn toàn phù hợp thực tế kỹ thuật ống chân không thu nhiệt mặt trời (<code>40%</code> năng lượng còn lại là phần phản xạ quang học trên mặt kính và tỏa nhiệt đối lưu ra không khí xung quanh).</li>
            <li><b>Kiểm tra thứ nguyên:</b> <code>[Q<sub>ích</sub>] ÷ [E<sub>tp</sub>] = ([kg] × [J/(kg·K)] × [K]) ÷ ([J/s] × [s]) = [J] ÷ [J] = 1</code> (không thứ nguyên).</li>
          </ul>
          <p><b>Kết luận:</b> Hiệu suất chuyển hóa năng lượng của bộ đun nước năng lượng mặt trời là <code>H = 60%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chuyển đổi trực tiếp sang Lưu lượng khối lượng chuẩn SI <code>kg/s</code>):</b> Thay vì chọn một khoảng thời gian <code>Δτ</code> hữu hạn, trong nhiệt động lực học kỹ thuật ta làm việc trực tiếp với tốc độ dòng chảy theo từng giây — gọi là <b>lưu lượng khối lượng</b> <code>μ</code> (khối lượng nước đi qua tiết diện ống trong <code>1 giây</code>):</p>
          <div class="math-block">μ = ${F('1.5 lít × 1.0 kg/lít', '60 s')} = ${F('1.5 kg', '60 s')} = 0.025 kg/s</div>

          <p><b>Bước 2 (Tính Công suất nhiệt có ích tức thời <code>P<sub>ích</sub></code> và lập tỉ số công suất):</b> Công suất nhiệt có ích mà dòng nước nhận được trong mỗi giây là <code>P<sub>ích</sub> = μ × c × (t₂ − t₁)</code>. Chia trực tiếp <code>P<sub>ích</sub></code> cho công suất bức xạ toàn phần <code>P₀</code>:</p>
          <div class="math-block">P<sub>ích</sub> = (0.025 kg/s) × [4200 J/(kg·K)] × (12 K) = 1260 J/s = 1260 W ⇒ H = ${F('1260 W', '2100 W')} × 100% = 60%</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho kết quả <code>H = 60%</code> trùng khít Cách 1 với các con số nhỏ gọn hơn hẳn (<code>1260 ÷ 2100</code> thay vì <code>75600 ÷ 126000</code>). Khi gặp các bài toán máy nước nóng trực tiếp, tua-bin thủy điện hay két làm mát động cơ có lưu lượng thay đổi theo thời gian hoặc ghép nối tiếp nhiều thiết bị công suất <code>P₁, P₂</code>, <b>Cách 2 (Cân bằng công suất dòng chảy <code>P = μ c Δt</code>)</b> là ngôn ngữ chuẩn mực nhất của Vật lí Olympic!</p>
        `,
        finalAnswerHtml: 'Hiệu suất của bộ đun nước năng lượng mặt trời là <code>H = 60%</code>.',
        answerCalcHtml: 'Trong <code>Δτ = 60 s</code>: <code>Q<sub>ích</sub> = 1.5 × 4200 × (36 − 24) = 75600 J</code>; <code>E<sub>tp</sub> = 2100 × 60 = 126000 J</code> ⇒ <code>H = (75600 ÷ 126000) × 100% = 60%</code>.',
        answerVerifyHtml: 'Kiểm chứng theo công suất từng giây: lưu lượng <code>μ = 1.5 ÷ 60 = 0.025 kg/s</code> ⇒ công suất thu nhiệt của nước <code>P<sub>ích</sub> = 0.025 × 4200 × 12 = 1260 W</code>; công suất hao phí ra môi trường <code>2100 − 1260 = 840 W</code>; hiệu suất <code>(1260 ÷ 2100) × 100% = 60%</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên đổi phút sang giây &amp; Nhầm tỉ số hiệu suất</div>
          <ul>
            <li><b>Bẫy 1 (Quên đổi <code>1 phút = 60 giây</code> khi ghép lưu lượng với công suất Watt):</b> Lấy thẳng <code>Q<sub>1 phút</sub> = 75600 J</code> chia cho <code>P₀ = 2100 W</code> rồi nhân <code>100%</code>, dẫn tới đáp số sai phi vật lí <code>3600%</code>!</li>
            <li><b>Bẫy 2 (Đổi sai đơn vị thể tích <code>1 lít = 1 cm³</code> thay vì <code>1 dm³</code>):</b> Đổi nhầm <code>1.5 lít</code> thành <code>0.0015 kg</code> nước, làm kết quả tụt đi 1000 lần dẫn tới đáp số sai <code>0.06%</code>.</li>
            <li><b>Bẫy 3 (Quên nhân <code>100%</code> khi đề yêu cầu đơn vị <code>%</code> hoặc chia ngược <code>E<sub>tp</sub> ÷ Q<sub>ích</sub></code>):</b> Điền số thập phân <code>0.6</code> thay vì <code>60</code> (theo đơn vị <code>%</code>), hoặc chia ngược <code>126000 ÷ 75600</code> ra đáp số sai <code>166.67%</code>.</li>
          </ul>
        `
      },

      exam4: {
        title: 'Trao Đổi Nhiệt Phân Tầng Hai Bước Không Trộn Lẫn (Nguyên Lý Ngược Chiều)',
        exam: 'Tạp Chí Kvant Junior & Olympic Khoa Học Trẻ',
        twistSummary: 'Chứng minh bằng tính toán rằng chia nguồn nóng thành nhiều phần tiếp xúc nhiệt tuần tự có thể đun khối nước lạnh vượt qua cả nhiệt độ trung bình cộng!',
        answerUnit: '°C',
        answerTolerance: { value: 58, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập nhiệt độ cuối cùng t₂ của bình A (°C)...',
        acceptedAnswers: ['58'],
        statementHtml: `
          <p>Bình cách nhiệt <code>A</code> chứa <code>M = 2 kg</code> nước lạnh ở <code>t<sub>A0</sub> = 18 °C</code>. Ngoài ra có hai túi dẫn nhiệt rất mỏng, nhẹ và kín (nhiệt dung vỏ túi không đáng kể), mỗi túi đều chứa <code>m = 1 kg</code> nước nóng ở <code>t<sub>B0</sub> = 90 °C</code> (tổng cộng cũng là <code>2 kg</code> nước nóng nhưng không trộn lẫn với nước bình <code>A</code>).</p>
          <p>Người ta thực hiện truyền nhiệt theo <b>2 bước liên tiếp</b>: (1) Nhúng túi nước nóng thứ nhất vào bình <code>A</code> chờ đến khi đạt cân bằng nhiệt ở <code>t₁</code>, rồi nhấc bỏ túi thứ nhất ra ngoài; (2) Nhúng tiếp túi nước nóng thứ hai (đang ở <code>90 °C</code>) vào bình <code>A</code> (đang ở <code>t₁</code>) chờ đến khi đạt cân bằng nhiệt mới <code>t₂</code>. Bỏ qua mọi thất thoát nhiệt ra môi trường.</p>
          <p>Tính nhiệt độ cân bằng cuối cùng <code>t₂</code> của nước trong bình <code>A</code> (theo đơn vị °C).</p>
        `,
        hints: [
          'Chú ý: Túi thứ nhất được NHẤC RA khỏi bình A sau bước 1, nên ở bước 2 trong bình A chỉ còn lại đúng M = 2 kg nước (ở nhiệt độ t₁), không phải 3 kg!',
          'Viết phương trình cân bằng nhiệt cho Bước 1 giữa M = 2 kg (ở 18 °C) và m = 1 kg (ở 90 °C) để tìm chính xác t₁.',
          'Viết tiếp phương trình cân bằng nhiệt cho Bước 2 giữa M = 2 kg (nay đã ở t₁) và túi thứ hai m = 1 kg (mới tinh ở 90 °C) để tìm t₂.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán đặt nền móng cho toàn bộ kỹ thuật <b>trao đổi nhiệt ngược chiều (counter-current heat exchange)</b> trong công nghiệp năng lượng và cả hệ tuần hoàn máu chim cánh cụt ở Nam Cực! Nếu ta nhúng cả 2 túi nước nóng (tổng <code>2 kg</code> ở <code>90 °C</code>) vào bình <code>A</code> (<code>2 kg</code> ở <code>18 °C</code>) cùng một lúc, nhiệt độ cân bằng tối đa chỉ đạt trung bình cộng <code>(18 + 90) ÷ 2 = 54 °C</code>. Thế nhưng khi nhúng từng túi một và <b>nhấc bỏ túi thứ nhất ra ngoài</b> ngay sau khi nó hoàn thành sứ mệnh nâng bình <code>A</code> lên <code>t₁</code>, túi thứ hai (mới nguyên ở <code>90 °C</code>) chỉ phải truyền nhiệt cho đúng <code>2 kg</code> nước của bình <code>A</code> chứ không bị "ăn bám" bởi <code>1 kg</code> nước đã nguội của túi thứ nhất! Nhờ tách bỏ phần đã nguội khỏi hệ, nhiệt độ cuối cùng <code>t₂</code> vượt hẳn qua rào cản trung bình cộng <code>54 °C</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Sơ đồ hóa ranh giới hệ vật qua từng bước nhúng – nhấc):</b> Khóa chặt sự khác biệt sống còn so với Bài 2: nước trong túi kín không hòa trộn với nước bình <code>A</code> và túi 1 được <b>nhấc hẳn ra ngoài</b> sau Bước 1, nên khối lượng nước trong bình <code>A</code> luôn giữ nguyên là <code>M = 2 kg</code> ở cả hai bước!</li>
            <li><b>Mở khóa 2 (Giải phương trình cân bằng nhiệt Giai đoạn 1 tìm <code>t₁</code>):</b> Cân bằng nhiệt giữa <code>M = 2 kg</code> (từ <code>18 °C</code> lên <code>t₁</code>) và túi 1 có <code>m = 1 kg</code> (từ <code>90 °C</code> xuống <code>t₁</code>).</li>
            <li><b>Mở khóa 3 (Giải phương trình cân bằng nhiệt Giai đoạn 2 tìm <code>t₂</code>):</b> Lấy chính <code>t₁</code> vừa tìm làm nhiệt độ đầu mới của <code>M = 2 kg</code> nước bình <code>A</code> khi tiếp xúc với túi 2 có <code>m = 1 kg</code> (ở <code>90 °C</code>).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị chuẩn SI &amp; Xác định thành phần hệ từng giai đoạn):</b> Toàn bộ khối lượng đã ở đơn vị chuẩn SI <code>kg</code>; gọi <code>c</code> [<code>J/(kg·K)</code>, <code>c &gt; 0</code>] là nhiệt dung riêng của nước (giống nhau cho cả nước trong bình <code>A</code> và nước trong hai túi kín):</p>
          <ul>
            <li>Nước lạnh trong bình cách nhiệt <code>A</code>: khối lượng không đổi <code>M = 2 kg</code>, nhiệt độ ban đầu <code>t<sub>A0</sub> = 18 °C</code>.</li>
            <li>Hai túi nước nóng kín, vỏ mỏng nhẹ (bỏ qua nhiệt dung vỏ túi): mỗi túi chứa <code>m = 1 kg</code> nước ở cùng nhiệt độ đầu <code>t<sub>B0</sub> = 90 °C</code>.</li>
            <li><b>Giai đoạn 1:</b> Hệ trao đổi nhiệt gồm <code>{2 kg nước bình A ở 18 °C}</code> và <code>{1 kg nước túi 1 ở 90 °C}</code> đạt cân bằng tại <code>t₁</code>. Kết thúc Giai đoạn 1, túi 1 (đang ở <code>t₁</code>) được tách hoàn toàn ra khỏi hệ.</li>
            <li><b>Giai đoạn 2:</b> Hệ trao đổi nhiệt mới chỉ gồm <code>{2 kg nước bình A đang ở t₁}</code> và <code>{1 kg nước túi 2 đang ở 90 °C}</code> đạt cân bằng tại <code>t₂</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Khối lượng nước thu nhiệt trong bình <code>A</code> ở cả Giai đoạn 1 lẫn Giai đoạn 2 đều bằng đúng <code>M = 2 kg</code> (không cộng dồn khối lượng túi 1).</p>

          <p><b>Bước 2 (Áp dụng phương trình cân bằng nhiệt tuần tự cho hai giai đoạn):</b> Do bình <code>A</code> cách nhiệt và không thất thoát nhiệt ra môi trường ngoài trong từng lần nhúng, ta áp dụng <code>Q<sub>thu</sub> = Q<sub>tỏa</sub></code> riêng biệt cho từng giai đoạn:</p>
          <ul>
            <li><b>Phương trình Giai đoạn 1</b> (<code>18 °C &lt; t₁ &lt; 90 °C</code>):</li>
          </ul>
          <div class="math-block">M × c × (t₁ − t<sub>A0</sub>) = m × c × (t<sub>B0</sub> − t₁) &nbsp; (1)</div>
          <ul>
            <li><b>Phương trình Giai đoạn 2</b> (<code>t₁ &lt; t₂ &lt; 90 °C</code>, với nhiệt độ đầu mới của bình <code>A</code> là <code>t₁</code>):</li>
          </ul>
          <div class="math-block">M × c × (t₂ − t₁) = m × c × (t<sub>B0</sub> − t₂) &nbsp; (2)</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong chuỗi hai phương trình cân bằng nhiệt nối tiếp nhau qua nhiệt độ trung gian <code>t₁</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <ul>
            <li><b>Giải phương trình <code>(1)</code> tìm <code>t₁</code>:</b> Chia hai vế của <code>(1)</code> cho <code>c &gt; 0</code> rồi thay <code>M = 2 kg</code>, <code>m = 1 kg</code>, <code>t<sub>A0</sub> = 18 °C</code>, <code>t<sub>B0</sub> = 90 °C</code>:</li>
          </ul>
          <div class="math-block">2 × (t₁ − 18) = 1 × (90 − t₁) ⇔ 2t₁ − 36 = 90 − t₁ ⇔ 2t₁ + t₁ = 90 + 36 ⇔ 3t₁ = 126 ⇒ t₁ = ${F('126', '3')} = 42 °C</div>
          <ul>
            <li><b>Giải phương trình <code>(2)</code> tìm <code>t₂</code>:</b> Sau khi nhấc bỏ túi 1 (đang ở <code>42 °C</code>) ra ngoài, chia hai vế của <code>(2)</code> cho <code>c &gt; 0</code> rồi thay <code>M = 2 kg</code>, <code>m = 1 kg</code>, <code>t₁ = 42 °C</code>, <code>t<sub>B0</sub> = 90 °C</code>:</li>
          </ul>
          <div class="math-block">2 × (t₂ − 42) = 1 × (90 − t₂) ⇔ 2t₂ − 84 = 90 − t₂ ⇔ 2t₂ + t₂ = 90 + 84 ⇔ 3t₂ = 174 ⇒ t₂ = ${F('174', '3')} = 58 °C</div>
          <p>✅ <b>Chốt Bước 3:</b> Nhiệt độ cân bằng sau túi thứ nhất là <code>t₁ = 42 °C</code> và nhiệt độ cân bằng cuối cùng sau túi thứ hai là <code>t₂ = 58 °C</code>.</p>

          <p><b>Bước 4 (Thử lại bằng Bảo toàn tổng nội năng toàn hệ kín, Đối chiếu giới hạn &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm toán tổng năng lượng trên toàn bộ 3 vật thể</b> (gồm bình <code>A</code> cuối cùng ở <code>58 °C</code>, túi 1 nằm ngoài ở <code>42 °C</code> và túi 2 nằm trong bình ở <code>58 °C</code>):
              Tổng nhiệt lượng bình <code>A</code> đã thu vào từ đầu đến cuối là <code>Q<sub>A, thu</sub> = M c (t₂ − t<sub>A0</sub>) = 2 × c × (58 − 18) = 80c</code>.
              Tổng nhiệt lượng hai túi đã tỏa ra là <code>Q<sub>1, tỏa</sub> + Q<sub>2, tỏa</sub> = 1 × c × (90 − 42) + 1 × c × (90 − 58) = 48c + 32c = 80c</code>.
              Hai đại lượng khớp nhau tuyệt đối <code>80c = 80c</code>!</li>
            <li><b>So sánh hiệu quả trao đổi nhiệt phân tầng:</b> Nhờ chia làm 2 túi tiếp xúc tuần tự không trộn lẫn, bình <code>A</code> đạt tới <code>58 °C</code> — cao hơn hẳn <code>4 °C</code> so với mức <code>54 °C</code> nếu đổ trộn hoặc nhúng cả <code>2 kg</code> nước nóng một lượt!</li>
          </ul>
          <p><b>Kết luận:</b> Nhiệt độ cân bằng cuối cùng của nước trong bình <code>A</code> là <code>t₂ = 58 °C</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Đặt biến "Độ thiếu hụt nhiệt độ" so với nguồn nóng <code>90 °C</code>):</b> Trong các bài toán Olympic có <code>n</code> lượt nhúng túi liên tiếp (ví dụ 5 túi hay 10 túi), giải từng bước dễ dài dòng. Ta đặt độ chênh lệch còn thiếu của bình <code>A</code> so với mốc nguồn nóng <code>t<sub>B0</sub> = 90 °C</code> sau lượt thứ <code>k</code> là <code>Δ<sub>k</sub> = 90 − t<sub>k</sub></code>. Trước khi nhúng (<code>k = 0</code>), độ thiếu hụt ban đầu là <code>Δ₀ = 90 °C − 18 °C = 72 °C</code>.</p>

          <p><b>Bước 2 (Chứng minh quy luật co cấp số nhân với công bội <code>q = M ÷ (M + m) = 2/3</code>):</b> Viết lại phương trình cân bằng lượt thứ <code>k</code>: <code>M(t<sub>k</sub> − t<sub>k−1</sub>) = m(90 − t<sub>k</sub>) ⇔ M[(90 − t<sub>k−1</sub>) − (90 − t<sub>k</sub>)] = m(90 − t<sub>k</sub>) ⇔ M Δ<sub>k−1</sub> = (M + m) Δ<sub>k</sub></code>. Suy ra sau mỗi túi nhúng – nhấc, khoảng cách tới <code>90 °C</code> co lại đúng <code>M ÷ (M + m) = 2 ÷ (2 + 1) = 2/3</code> lần! Áp dụng cho <code>k = 2</code> lượt túi:</p>
          <div class="math-block">Δ₂ = Δ₀ × (${F('M', 'M + m')})<sup>2</sup> = (72 °C) × (${F('2', '3')})<sup>2</sup> = 72 × ${F('4', '9')} = 32 °C ⇒ t₂ = 90 °C − 32 °C = 58 °C</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho ngay <code>t₂ = 58 °C</code> trùng khít 100% với Cách 1. Sức mạnh bùng nổ của <b>Cách 2 (Cấp số nhân độ thiếu hụt nhiệt độ)</b> thể hiện rõ khi đề bài nâng lên <code>n = 4</code> túi nhỏ hoặc hỏi <i>"Cần tối thiểu bao nhiêu túi để bình A vượt <code>75 °C</code>?"</i>: học sinh dùng công thức <code>t<sub>n</sub> = 90 − 72 × (M/(M + m))<sup>n</sup></code> giải ra ngay trong một dòng thay vì phải lập hệ 4–5 phương trình nối đuôi nhau!</p>
        `,
        finalAnswerHtml: 'Nhiệt độ cuối cùng của nước trong bình <code>A</code> đạt <code>t₂ = 58 °C</code> (cao hơn mức <code>54 °C</code> nếu tiếp xúc 1 lần!).',
        answerCalcHtml: 'Bước 1: <code>2(t₁ − 18) = 1(90 − t₁) ⇒ 3t₁ = 126 ⇒ t₁ = 42 °C</code> (nhấc túi 1 ra) ⇒ Bước 2: <code>2(t₂ − 42) = 1(90 − t₂) ⇒ 3t₂ = 174 ⇒ t₂ = 58 °C</code>.',
        answerVerifyHtml: 'Kiểm toán bảo toàn nội năng tổng thể với <code>c = 4200 J/(kg·K)</code>: bình A (<code>2 kg</code>) nhận <code>2 × 4200 × (58 − 18) = 336000 J</code>; túi 1 tỏa <code>1 × 4200 × (90 − 42) = 201600 J</code>, túi 2 tỏa <code>1 × 4200 × (90 − 58) = 134400 J</code>; tổng tỏa <code>201600 + 134400 = 336000 J</code> (khớp tuyệt đối).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên nhấc túi thứ nhất ra ngoài &amp; Gộp nhầm hai túi một lượt</div>
          <ul>
            <li><b>Bẫy 1 (Quên rằng túi thứ nhất đã được nhấc bỏ ra ngoài sau Bước 1):</b> Sang Bước 2 lại lấy tổng khối lượng thu nhiệt là <code>M + m = 2 + 1 = 3 kg</code> (giống bài rót trộn lẫn!), giải <code>3(t₂ − 42) = 1(90 − t₂)</code> dẫn tới đáp số sai <code>t₂ = 54 °C</code>.</li>
            <li><b>Bẫy 2 (Gộp tắt cả hai túi <code>2 kg</code> ở <code>90 °C</code> trao đổi nhiệt một lần với <code>2 kg</code> ở <code>18 °C</code>):</b> Không hiểu bản chất bất thuận nghịch của việc tách túi theo giai đoạn nên lấy thẳng trung bình cộng <code>(18 + 90) ÷ 2</code>, dẫn tới đáp số sai <code>54 °C</code>.</li>
            <li><b>Bẫy 3 (Đặt ngược hệ số khối lượng <code>M = 2 kg</code> và <code>m = 1 kg</code> giữa hai vế):</b> Viết nhầm <code>1(t₁ − 18) = 2(90 − t₁) ⇒ t₁ = 66 °C</code> rồi tính tiếp Bước 2, dẫn tới đáp số sai <code>t₂ = 82 °C</code>.</li>
          </ul>
        `
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 104 — BÓNG TỐI – BÓNG NỬA TỐI & PHẢN XẠ GƯƠNG PHẲNG
       ====================================================================== */
    {
      id: 104,
      grade: 1,
      domain: 'opt',
      curriculumRank: 4,
      traditions: ['vn', 'uk_eu'],
      topic: 'Chuyên đề 104: Truyền thẳng ánh sáng, Bóng tối – Bóng nửa tối & Phản xạ gương phẳng',
      shortTitle: 'Bóng Tối – Bóng Nửa Tối & Phản Xạ Gương Phẳng',
      title: 'Đường Kính Vùng Bóng Tối Trên Màn Sau Vật Cản Tròn Trước Nguồn Sáng Rộng',
      exam: 'KHTN 7 Nâng Cao & BPhO Junior Physics Challenge',
      stars: 3,
      vizId: 'phys_104_mirror',
      vizTitle: 'Bàn Quang Học Dựng Tia Giới Hạn Vùng Bóng Tối & Bóng Nửa Tối',
      vizGuideHtml: 'Kéo thanh trượt dịch chuyển khoảng cách màn chắn <code>L₂</code> để quan sát chùm tia giới hạn mở rộng vùng bóng tối (umbra) và vành bóng nửa tối (penumbra).',
      answerUnit: 'cm',
      answerTolerance: { value: 24, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập đường kính vùng bóng tối hoàn toàn (cm)...',
      acceptedAnswers: ['24'],
      statementHtml: `
        <p>Trong buồng tối quang học, một nguồn sáng phẳng hình đĩa tròn có đường kính <code>d₁ = 6 cm</code> đặt song song và đồng trục với một tấm bìa chắn sáng hình tròn đặc có đường kính <code>d₂ = 12 cm</code>, cách tấm bìa một khoảng <code>L₁ = 40 cm</code>.</p>
        <p>Phía sau tấm bìa một khoảng <code>L₂ = 80 cm</code> đặt một màn quan sát phẳng vuông góc với trục chung của hệ. Môi trường không khí trong suốt và đồng tính.</p>
        <p>Tính đường kính <code>D<sub>t</sub></code> của <b>vùng bóng tối hoàn toàn</b> thu được trên màn quan sát (theo đơn vị cm).</p>
      `,
      hints: [
        'Vẽ mặt cắt dọc chứa trục đối xứng: nguồn sáng là đoạn thẳng cao 6 cm (bán kính r₁ = 3 cm), vật cản là đoạn thẳng cao 12 cm (bán kính r₂ = 6 cm).',
        'Vùng bóng tối hoàn toàn không nhận được bất kỳ tia sáng nào từ nguồn, nên được giới hạn bởi hai tia sáng đi từ mép trên nguồn qua mép trên vật cản và mép dưới nguồn qua mép dưới vật cản.',
        'Dùng tam giác đồng dạng (hoặc độ tăng bán kính đều theo khoảng cách dọc trục) để tính bán kính R<sub>t</sub> trên màn rồi nhân đôi ra đường kính D<sub>t</sub>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi nguồn sáng không phải là một điểm mà là một đĩa sáng rộng (<code>d₁ = 6 cm</code>), từ mỗi điểm trên màn chắn ta có thể nhìn thấy toàn bộ đĩa sáng (vùng sáng), một phần đĩa sáng (vành <b>bóng nửa tối</b> — penumbra) hoặc không nhìn thấy bất kỳ điểm nào của đĩa sáng (vùng <b>bóng tối hoàn toàn</b> — umbra). Sai lầm kinh điển là áp dụng công thức đồng dạng của nguồn sáng điểm <code>D<sub>t</sub> ÷ d₂ = (L₁ + L₂) ÷ L₁</code> (bỏ qua kích thước nguồn <code>d₁</code>), hoặc vẽ nhầm cặp tia bắt chéo qua trục! Ranh giới của vùng bóng tối hoàn toàn được quyết định duy nhất bởi cặp <b>tia tiếp tuyến chung ngoài</b> đi qua mép cùng phía của nguồn và vật cản.</p>
        <ol>
          <li><b>Mở khóa 1 (Cắt mặt phẳng kinh tuyến chứa trục đối xứng &amp; chuyển sang bán kính):</b> Đưa hệ không gian 3D gồm các hình tròn đồng trục về mặt cắt phẳng 2D nửa trên trục quang học với bán kính nguồn <code>r₁ = d₁ ÷ 2 = 3 cm</code> và bán kính vật cản <code>r₂ = d₂ ÷ 2 = 6 cm</code>.</li>
          <li><b>Mở khóa 2 (Dựng tia tiếp tuyến ngoài và tách tam giác đồng dạng độ tăng bán kính):</b> Kẻ đường phụ song song với trục quang học từ mép trên nguồn sáng để thấy độ mở thêm của bán kính bóng tối tỉ lệ thuận trực tiếp với quãng đường truyền dọc trục.</li>
          <li><b>Mở khóa 3 (Tính bán kính bóng tối <code>R<sub>t</sub></code> trên màn rồi nhân đôi ra đường kính <code>D<sub>t</sub></code>):</b> Giải tìm <code>R<sub>t</sub></code> theo tỉ số <code>L₂ ÷ L₁</code> và nhớ nhân <code>2</code> ở bước cuối vì đề hỏi đường kính chứ không phải bán kính!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Độ dốc tia sáng / Hình thang ★',
          title: 'Dựng mặt cắt trục đối xứng và lập tam giác đồng dạng cho độ mở bán kính tia tiếp tuyến ngoài',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị &amp; Thiết lập mặt cắt trục đối xứng):</b> Tất cả kích thước hình học trong đề đã đồng nhất ở đơn vị <code>cm</code> (hệ số quy đổi SI: <code>1 cm = 0.01 m</code>; do quan hệ đồng dạng tuyến tính thuần túy nên giữ nguyên <code>cm</code> cho độ chính xác tuyệt đối):</p>
            <ul>
              <li>Nguồn sáng đĩa tròn phẳng: đường kính <code>d₁ = 6 cm</code> ⇒ bán kính <code>r₁ = d₁ ÷ 2 = 3 cm</code>.</li>
              <li>Tấm bìa chắn sáng tròn đặc (đồng trục, song song với nguồn): đường kính <code>d₂ = 12 cm</code> ⇒ bán kính <code>r₂ = d₂ ÷ 2 = 6 cm</code> (<code>r₂ &gt; r₁</code> nên hình nón cụt bóng tối loe rộng dần ra phía sau bìa).</li>
              <li>Khoảng cách dọc trục từ nguồn sáng đến tấm bìa: <code>L₁ = O₁O₂ = 40 cm</code>; khoảng cách từ tấm bìa đến màn quan sát: <code>L₂ = O₂O₃ = 80 cm</code> (tổng khoảng cách từ nguồn đến màn là <code>L₁ + L₂ = 120 cm</code>).</li>
              <li>Gọi <code>A</code> là mép trên nguồn sáng (<code>O₁A = r₁ = 3 cm</code>), <code>B</code> là mép trên tấm bìa (<code>O₂B = r₂ = 6 cm</code>), và <code>C</code> là giao điểm của tia thẳng <code>AB</code> với màn chắn (<code>O₃C = R<sub>t</sub></code> là bán kính vùng bóng tối hoàn toàn, đường kính cần tìm là <code>D<sub>t</sub> = 2 R<sub>t</sub></code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Đã đưa bài toán 3D về hình thang vuông <code>O₁O₃CA</code> có đoạn song song trung gian <code>O₂B</code> vuông góc với trục đối xứng <code>O₁O₂O₃</code>.</p>

            <p><b>Bước 2 (Áp dụng định luật truyền thẳng ánh sáng &amp; Lập hệ thức tam giác đồng dạng):</b> Trong môi trường không khí trong suốt và đồng tính, tia sáng giới hạn đi từ mép trên <code>A</code> của nguồn sượt sát mép trên <code>B</code> của bìa truyền thẳng tới điểm <code>C</code> trên màn (mọi điểm nằm trong hình tròn bán kính <code>O₃C = R<sub>t</sub></code> đều bị tấm bìa che khuất 100% toàn bộ đĩa sáng). Từ <code>A</code>, kẻ đường thẳng song song với trục <code>O₁O₃</code> cắt <code>O₂B</code> tại <code>H</code> và cắt <code>O₃C</code> tại <code>K</code>:</p>
            <ul>
              <li>Tứ giác <code>O₁O₂HA</code> và <code>O₁O₃KA</code> là các hình chữ nhật nên <code>O₂H = O₃K = O₁A = r₁</code>, đồng thời <code>AH = L₁</code> và <code>AK = L₁ + L₂</code>.</li>
              <li>Độ mở rộng bán kính tại bìa là <code>HB = r₂ − r₁</code> và tại màn là <code>KC = R<sub>t</sub> − r₁</code>. Vì <code>HB ∥ KC</code> (cùng vuông góc trục quang học), hai tam giác vuông <code>△AHB</code> và <code>△AKC</code> đồng dạng (g.g):</li>
            </ul>
            <div class="math-block">${F('KC', 'HB')} = ${F('AK', 'AH')} ⇔ ${F('R<sub>t</sub> − r₁', 'r₂ − r₁')} = ${F('L₁ + L₂', 'L₁')} = 1 + ${F('L₂', 'L₁')}</div>
            <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong tỉ lệ thức đồng dạng chuẩn xác liên hệ bán kính vùng bóng tối <code>R<sub>t</sub></code> với <code>(r₁, r₂, L₁, L₂)</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Nhân cả hai vế của tỉ lệ thức với <code>(r₂ − r₁)</code> rồi chuyển <code>−r₁</code> sang vế phải từng bước rõ ràng:</p>
            <div class="math-block">R<sub>t</sub> − r₁ = (r₂ − r₁) × (1 + ${F('L₂', 'L₁')}) = (r₂ − r₁) + (r₂ − r₁) × ${F('L₂', 'L₁')}</div>
            <div class="math-block">R<sub>t</sub> = r₁ + (r₂ − r₁) + (r₂ − r₁) × ${F('L₂', 'L₁')} = r₂ + (r₂ − r₁) × ${F('L₂', 'L₁')}</div>
            <p>Thay các giá trị <code>r₁ = 3 cm</code>, <code>r₂ = 6 cm</code>, <code>L₁ = 40 cm</code> và <code>L₂ = 80 cm</code> vào biểu thức của <code>R<sub>t</sub></code> rồi nhân đôi để tính đường kính <code>D<sub>t</sub></code>:</p>
            <div class="math-block">R<sub>t</sub> = 6 cm + (6 cm − 3 cm) × ${F('80 cm', '40 cm')} = 6 cm + (3 cm) × 2 = 6 cm + 6 cm = 12 cm</div>
            <div class="math-block">D<sub>t</sub> = 2 × R<sub>t</sub> = 2 × (12 cm) = 24 cm</div>
            <p>✅ <b>Chốt Bước 3:</b> Bán kính vùng bóng tối là <code>R<sub>t</sub> = 12 cm</code> và đường kính vùng bóng tối hoàn toàn trên màn là <code>D<sub>t</sub> = 24 cm</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra giới hạn vật lí &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm tra tính thẳng hàng (hệ số góc tia giới hạn):</b> Độ dốc của đoạn <code>AB</code> là <code>(r₂ − r₁) ÷ L₁ = (6 − 3) ÷ 40 = 3/40</code>; độ dốc của đoạn <code>BC</code> là <code>(R<sub>t</sub> − r₂) ÷ L₂ = (12 − 6) ÷ 80 = 6/80 = 3/40</code>. Hai độ dốc bằng nhau tuyệt đối chứng tỏ ba điểm <code>A, B, C</code> hoàn toàn thẳng hàng!</li>
              <li><b>Kiểm tra giới hạn vật lí:</b> Khi đẩy màn áp sát ngay sau tấm bìa (<code>L₂ → 0</code>), công thức cho <code>D<sub>t</sub> → 2r₂ = 12 cm = d₂</code> (bóng bằng đúng tấm bìa); ngoài ra đường kính rìa ngoài bóng nửa tối (tia chéo) là <code>D<sub>nt</sub> = 2 × [6 + (6 + 3) × 2] = 48 cm &gt; D<sub>t</sub> = 24 cm</code> (hợp lí 100%).</li>
              <li><b>Kiểm tra thứ nguyên:</b> <code>[D<sub>t</sub>] = [cm] + [cm] × ([cm] ÷ [cm]) = [cm]</code>.</li>
            </ul>
            <p><b>Kết luận:</b> Đường kính vùng bóng tối hoàn toàn thu được trên màn quan sát là <code>D<sub>t</sub> = 24 cm</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Tâm vị tự hình nón bóng tối',
          title: 'Kéo dài hai tia tiếp tuyến ngoài về đỉnh nón ảo S₀ phía sau nguồn sáng',
          bodyHtml: `
            <p><b>Bước 1 (Tìm tọa độ đỉnh hình nón bóng tối <code>S₀</code> bằng định lý Thales):</b> Vì <code>d₂ = 12 cm &gt; d₁ = 6 cm</code>, nếu kéo dài hai tia tiếp tuyến chung ngoài ngược về phía sau nguồn sáng thì chúng cắt nhau trên trục đối xứng tại một đỉnh nón ảo <code>S₀</code> (tâm vị tự dương biến đĩa sáng thành đĩa cản và thành vùng bóng tối!). Gọi khoảng cách từ đỉnh <code>S₀</code> đến tâm nguồn sáng <code>O₁</code> là <code>x</code> (<code>cm</code>). Áp dụng hệ quả định lý Thales cho hai đường kính song song <code>d₁</code> và <code>d₂</code>:</p>
            <div class="math-block">${F('x', 'x + L₁')} = ${F('d₁', 'd₂')} ⇔ ${F('x', 'x + 40')} = ${F('6', '12')} = ${F('1', '2')} ⇔ 2x = x + 40 ⇒ x = 40 cm</div>

            <p><b>Bước 2 (Phóng tỉ lệ vị tự trực tiếp từ đỉnh nón <code>S₀</code> tới màn chắn):</b> Màn quan sát cách đỉnh hình nón <code>S₀</code> một tổng khoảng cách dọc trục là <code>L<sub>màn</sub> = x + L₁ + L₂ = 40 + 40 + 80 = 160 cm</code>. Áp dụng định lý Thales một lần nữa giữa đường kính bóng tối <code>D<sub>t</sub></code> trên màn và đường kính nguồn <code>d₁</code>:</p>
            <div class="math-block">${F('D<sub>t</sub>', 'd₁')} = ${F('x + L₁ + L₂', 'x')} = ${F('160 cm', '40 cm')} = 4 ⇒ D<sub>t</sub> = 4 × (6 cm) = 24 cm</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho thẳng đường kính <code>D<sub>t</sub> = 24 cm</code> mà không cần chia đôi ra bán kính rồi nhân đôi lại (tránh hoàn toàn lỗi quên nhân 2!). Trong các kỳ thi Olympic như BPhO hay IJSO, <b>Cách 2 (Tâm vị tự đỉnh nón <code>S₀</code>)</b> đặc biệt lợi hại khi bài toán đặt nhiều màn chắn ở các vị trí khác nhau hoặc xét hiện tượng nhật thực (khi <code>d₂ &lt; d₁</code> thì đỉnh nón <code>S₀</code> nằm ở phía sau vật cản, cho biết ngay khoảng cách tối đa còn quan sát được nhật thực toàn phần!); riêng trường hợp suy biến <code>d₁ = d₂</code> (hình trụ bóng tối có đỉnh nón ở vô cực) thì dùng <b>Cách 1</b> sẽ cho ngay <code>D<sub>t</sub> = d₂</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Đường kính vùng bóng tối hoàn toàn trên màn là <code>D<sub>t</sub> = 24 cm</code> (ngoài ra đường kính rìa ngoài bóng nửa tối là <code>48 cm</code>).',
      answerCalcHtml: 'Bán kính <code>r₁ = 3 cm</code>, <code>r₂ = 6 cm</code> ⇒ Bán kính bóng tối trên màn: <code>R<sub>t</sub> = 6 + (6 − 3) × (80 ÷ 40) = 6 + 6 = 12 cm</code> ⇒ Đường kính: <code>D<sub>t</sub> = 2 × 12 = 24 cm</code>.',
      answerVerifyHtml: 'Kiểm chứng đồng dạng từ đỉnh nón ảo <code>S₀</code> (cách nguồn <code>40 cm</code> về phía sau): tại nguồn (<code>40 cm</code>) đường kính <code>6 cm</code>; tại bìa (<code>80 cm</code>) đường kính <code>12 cm</code>; tại màn (<code>160 cm</code>) đường kính <code>24 cm</code> — tỉ lệ thuận <code>1 : 2 : 4</code> khớp tuyệt đối.',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <ul>
          <li><b>Bẫy 1 (Coi nguồn sáng rộng như một nguồn sáng điểm <code>d₁ = 0</code>):</b> Áp nhầm công thức nguồn điểm <code>D<sub>t</sub> = d₂ × (L₁ + L₂) ÷ L₁ = 12 × 120 ÷ 40</code>, dẫn tới đáp số sai <code>36 cm</code>.</li>
          <li><b>Bẫy 2 (Vẽ nhầm cặp tia tiếp tuyến trong bắt chéo qua trục):</b> Thay dấu trừ bằng dấu cộng <code>R = 6 + (6 + 3) × (80 ÷ 40) = 24 cm ⇒ D = 48 cm</code>, dẫn tới trả lời nhầm đường kính ngoài của <b>bóng nửa tối</b> <code>48 cm</code>!</li>
          <li><b>Bẫy 3 (Quên nhân đôi bán kính <code>R<sub>t</sub></code> để ra đường kính <code>D<sub>t</sub></code>):</b> Giải hoàn toàn đúng bán kính vùng bóng tối trên màn là <code>R<sub>t</sub> = 12 cm</code> nhưng vội điền luôn đáp số sai <code>12 cm</code>.</li>
        </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu vật cản nhỏ hơn nguồn sáng (<code>d₂ &lt; d₁</code>, giống Mặt Trăng nhỏ hơn Mặt Trời trong hiện tượng nhật thực!), hình nón bóng tối sẽ <b>hội tụ lại</b> ở một đỉnh hữu hạn phía sau vật cản; nếu màn đặt xa hơn đỉnh đó sẽ xảy ra hiện tượng <i>nhật thực hình khuyên</i> (không còn vùng bóng tối hoàn toàn)!</p>
      `,

      exam2: {
        title: 'Chiều Cao Tối Thiểu Của Gương Phẳng Treo Tường Để Soi Thấy Toàn Thân',
        exam: 'Đề Thi HSG KHTN 7 & Bồi Dưỡng Vật Lí THCS',
        twistSummary: 'Phát hiện tính bất biến hình học: kích thước tối thiểu của gương phẳng không phụ thuộc vào khoảng cách đứng xa hay gần gương!',
        answerUnit: 'cm',
        answerTolerance: { value: 82, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập chiều cao tối thiểu của gương (cm)...',
        acceptedAnswers: ['82'],
        statementHtml: `
          <p>Một học sinh cao <code>H = 164 cm</code> đứng thẳng trên sàn nhà nằm ngang, cách một chiếc gương phẳng treo thẳng đứng trên tường một khoảng <code>d = 1.5 m</code>. Khoảng cách từ mắt học sinh đến đỉnh đầu là <code>h₀ = 12 cm</code>.</p>
          <p>Hỏi chiếc gương phẳng phải có chiều cao tối thiểu <code>L<sub>min</sub></code> bằng bao nhiêu xentimét để học sinh đứng tại chỗ vẫn nhìn thấy trọn vẹn ảnh của mình từ đỉnh đầu tới gót chân trong gương (theo đơn vị cm)?</p>
        `,
        hints: [
          'Dựng ảnh ảo A\'B\' của học sinh AB đối xứng qua mặt phẳng gương: ảnh cũng cao H = 164 cm và cách gương một khoảng đúng bằng d.',
          'Để mắt M nhìn thấy ảnh đỉnh đầu A\' và ảnh gót chân B\', hai đoạn thẳng MA\' và MB\' phải cắt mặt gương tại hai điểm giới hạn I (mép trên) và J (mép dưới).',
          'Xét tam giác MA\'B\': đoạn IJ nối hai giao điểm trên mặt gương chính là ĐƯỜNG TRUNG BÌNH của tam giác MA\'B\'!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong thực tế đời sống, rất nhiều người lầm tưởng rằng khi chiếc gương hơi ngắn không soi hết chân thì chỉ cần <i>bước lùi ra xa gương hơn</i> là sẽ nhìn thấy toàn thân! Đề bài còn cố ý đưa thêm hai con số gây nhiễu cực mạnh là khoảng cách đứng <code>d = 1.5 m</code> và khoảng cách mắt – đỉnh đầu <code>h₀ = 12 cm</code>. Thay vì loay hoay vẽ pháp tuyến và chia đôi góc phản xạ, nguyên lý vàng của quang hình gương phẳng là <b>phép đối xứng ảnh</b>: mắt <code>M</code> nhìn thấy toàn bộ ảnh ảo <code>A'B'</code> khi và chỉ khi toàn bộ tam giác thị giới <code>△MA'B'</code> đi lọt qua phần mặt gương phẳng treo chính giữa người và ảnh!</p>
          <ol>
            <li><b>Mở khóa 1 (Dựng ảnh ảo <code>A'B'</code> đối xứng với người <code>AB</code> qua mặt phẳng gương):</b> Người và gương cùng vuông góc với sàn ngang nên <code>AB ∥ gương ∥ A'B'</code>, với <code>A'B' = AB = H = 164 cm</code> và gương cách đều <code>M</code> cùng <code>A'B'</code> (mỗi bên cách <code>d</code>).</li>
            <li><b>Mở khóa 2 (Xác định hai điểm giới hạn trên – dưới <code>I, J</code> của mặt gương):</b> Nối thẳng mắt <code>M</code> tới ảnh đỉnh đầu <code>A'</code> (cắt gương tại mép trên <code>I</code>) và nối mắt <code>M</code> tới ảnh gót chân <code>B'</code> (cắt gương tại mép dưới <code>J</code>).</li>
            <li><b>Mở khóa 3 (Nhận diện đường trung bình của tam giác <code>△MA'B'</code>):</b> Vì đường thẳng chứa gương song song với đáy <code>A'B'</code> và chia đôi khoảng cách ngang <code>d ÷ (2d) = 1/2</code>, đoạn gương <code>IJ</code> luôn bằng đúng một nửa <code>A'B'</code>, độc lập hoàn toàn với <code>d</code> và <code>h₀</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đồng bộ đơn vị &amp; Thiết lập mô hình hình học phẳng):</b> Ta quy đổi toàn bộ kích thước độ dài sang đơn vị <code>cm</code> (<code>1 m = 100 cm</code>) và xét trong mặt phẳng thẳng đứng chứa học sinh và vuông góc với mặt gương:</p>
          <ul>
            <li>Biểu diễn học sinh bằng đoạn thẳng <code>AB</code> vuông góc với sàn ngang tại gót chân <code>B</code>: tổng chiều cao <code>AB = H = 164 cm</code> (<code>A</code> là đỉnh đầu, <code>B</code> là gót chân).</li>
            <li>Vị trí mắt học sinh là điểm <code>M</code> thuộc đoạn <code>AB</code>, cách đỉnh đầu <code>AM = h₀ = 12 cm</code> ⇒ độ cao của mắt so với sàn là <code>MB = H − h₀ = 164 − 12 = 152 cm</code>.</li>
            <li>Khoảng cách vuông góc từ học sinh <code>AB</code> đến mặt phẳng gương thẳng đứng <code>(G)</code> treo trên tường: <code>d = 1.5 m = 150 cm</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã mô hình hóa bài toán thành hai đường thẳng song song thẳng đứng: đoạn người <code>AB = 164 cm</code> (có mắt <code>M</code> trên <code>AB</code>) và đường thẳng chứa mặt gương <code>(G)</code> cách <code>AB</code> một đoạn <code>d = 150 cm</code>.</p>

          <p><b>Bước 2 (Áp dụng tính chất ảnh đối xứng qua gương phẳng &amp; Định lý Thales):</b></p>
          <ul>
            <li>Theo định luật phản xạ ánh sáng trên gương phẳng, ảnh của đoạn thẳng <code>AB</code> qua mặt phẳng gương <code>(G)</code> là ảnh ảo <code>A'B'</code> đối xứng với <code>AB</code> qua <code>(G)</code>. Do đó <code>A'B' = AB = H</code>, <code>A'B' ∥ (G) ∥ AB</code>, và khoảng cách vuông góc từ <code>A'B'</code> đến mặt phẳng gương <code>(G)</code> cũng bằng <code>d</code>.</li>
            <li>Suy ra khoảng cách vuông góc từ mắt <code>M</code> (nằm trên đường thẳng <code>AB</code>) tới đường thẳng chứa ảnh <code>A'B'</code> là <code>d<sub>M, A'B'</sub> = d + d = 2d</code>.</li>
            <li>Để mắt <code>M</code> nhìn thấy trọn vẹn ảnh từ đỉnh đầu <code>A'</code> tới gót chân <code>B'</code>, tia phản xạ giới hạn trên phải có đường kéo dài <code>MA'</code> cắt mặt gương tại điểm <code>I</code>, và tia phản xạ giới hạn dưới phải có đường kéo dài <code>MB'</code> cắt mặt gương tại điểm <code>J</code>. Như vậy mặt gương bắt buộc phải phủ kín đoạn thẳng <code>IJ</code> (chiều cao tối thiểu của gương là <code>L<sub>min</sub> = IJ</code>).</li>
            <li>Xét tam giác <code>△MA'B'</code> có đoạn <code>IJ</code> thuộc mặt gương <code>(G)</code> nên <code>IJ ∥ A'B'</code>. Kẻ đường cao <code>MK ⊥ A'B'</code> (<code>K ∈ A'B'</code>) cắt <code>IJ</code> tại <code>E</code> thì <code>ME = d</code> và <code>MK = 2d</code>. Theo hệ quả định lý Thales cho hai tam giác đồng dạng <code>△MIJ ∽ △MA'B'</code>:</li>
          </ul>
          <div class="math-block">${F('IJ', 'A\'B\'')} = ${F('ME', 'MK')} = ${F('d', '2d')}</div>
          <p>✅ <b>Chốt Bước 2:</b> Chứng minh chặt chẽ <code>IJ</code> là đường trung bình của tam giác <code>△MA'B'</code> thông qua tỉ số khoảng cách ngang <code>d ÷ (2d)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Rút gọn nhân tử <code>d &gt; 0</code> ở cả tử số và mẫu số vế phải, sau đó nhân hai vế với <code>A'B' = H</code>:</p>
          <div class="math-block">${F('L<sub>min</sub>', 'H')} = ${F('d', '2d')} = ${F('1', '2')} ⇒ L<sub>min</sub> = ${F('H', '2')}</div>
          <p>Thay giá trị chiều cao của học sinh <code>H = 164 cm</code> vào biểu thức vừa chứng minh:</p>
          <div class="math-block">L<sub>min</sub> = ${F('164 cm', '2')} = 82 cm</div>
          <p>(Nhận xét quan trọng: cả khoảng cách đứng <code>d = 150 cm</code> lẫn khoảng cách từ mắt tới đỉnh đầu <code>h₀ = 12 cm</code> đều không xuất hiện trong kết quả chiều cao tối thiểu của gương!).</p>
          <p>✅ <b>Chốt Bước 3:</b> Chiều cao tối thiểu của chiếc gương phẳng là <code>L<sub>min</sub> = 82 cm</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc kèm vị trí treo gương thực tế &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra vai trò thực sự của dữ kiện <code>h₀ = 12 cm</code> (độ cao treo gương):</b> Gương cao <code>82 cm</code> nhưng không thể treo ở độ cao tùy ý! Hạ <code>B'B₀</code> ngang qua gót chân thì mép dưới <code>J</code> của gương là trung điểm độ cao giữa gót chân (<code>0 cm</code>) và mắt (<code>152 cm</code>), nên mép dưới gương phải treo cách sàn đúng <code>y<sub>J</sub> = 152 ÷ 2 = 76 cm</code>, còn mép trên <code>I</code> cách sàn <code>y<sub>I</sub> = 76 + 82 = 158 cm</code> (cách đỉnh đầu <code>164 − 158 = 6 cm = h₀ ÷ 2</code>).</li>
            <li><b>Kiểm tra định luật phản xạ tại hai mép gương:</b> Tại mép trên <code>I</code> (cao <code>158 cm</code>), tia tới từ đỉnh đầu <code>A</code> (<code>164 cm</code>) đi xuống <code>6 cm</code> trên đoạn ngang <code>150 cm</code>, rồi tia phản xạ từ <code>I</code> vào mắt <code>M</code> (<code>152 cm</code>) cũng đi xuống đúng <code>6 cm</code> trên đoạn ngang <code>150 cm</code> ⇒ góc tới bằng góc phản xạ 100%! Tương tự tại mép dưới <code>J</code> (cao <code>76 cm</code>), độ chênh lên và xuống cùng bằng <code>76 cm</code> trên đoạn ngang <code>150 cm</code> ⇒ khớp tuyệt đối!</li>
          </ul>
          <p><b>Kết luận:</b> Chiếc gương phẳng phải có chiều cao tối thiểu là <code>L<sub>min</sub> = 82 cm</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập trục tọa độ độ cao thẳng đứng <code>Oy</code> không cần dựng ảnh ảo):</b> Chọn trục <code>Oy</code> thẳng đứng hướng từ sàn nhà lên trên (sàn nhà có <code>y = 0</code>). Khi đó tọa độ độ cao của gót chân là <code>y<sub>B</sub> = 0 cm</code>, của đỉnh đầu là <code>y<sub>A</sub> = 164 cm</code> và của mắt là <code>y<sub>M</sub> = 164 − 12 = 152 cm</code>. Vì cả học sinh và gương phẳng đều thẳng đứng cách nhau khoảng <code>d</code>, pháp tuyến tại mọi điểm trên gương đều nằm ngang (song song sàn nhà).</p>

          <p><b>Bước 2 (Tính tọa độ mép trên <code>y<sub>I</sub></code> và mép dưới <code>y<sub>J</sub></code> trực tiếp từ định luật <code>i = i'</code>):</b> Hai tam giác vuông tạo bởi tia tới, tia phản xạ và pháp tuyến ngang tại điểm tới có chung cạnh góc vuông ngang bằng <code>d</code> và góc nhọn bằng nhau (<code>i = i'</code>), nên chúng bằng nhau (cạnh góc vuông – góc nhọn) ⇒ <b>tọa độ điểm phản xạ trên gương thẳng đứng luôn là trung bình cộng tọa độ độ cao của điểm phát tia sáng và mắt</b>:</p>
          <div class="math-block">y<sub>I</sub> = ${F('y<sub>A</sub> + y<sub>M</sub>', '2')} = ${F('164 + 152', '2')} = 158 cm; &nbsp; y<sub>J</sub> = ${F('y<sub>B</sub> + y<sub>M</sub>', '2')} = ${F('0 + 152', '2')} = 76 cm</div>
          <div class="math-block">L<sub>min</sub> = y<sub>I</sub> − y<sub>J</sub> = 158 cm − 76 cm = 82 cm</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho đúng <code>L<sub>min</sub> = 82 cm</code> như Cách 1 (vì tổng quát <code>y<sub>I</sub> − y<sub>J</sub> = (y<sub>A</sub> + y<sub>M</sub>)/2 − (y<sub>B</sub> + y<sub>M</sub>)/2 = (y<sub>A</sub> − y<sub>B</sub>)/2 = H/2</code> làm <code>y<sub>M</sub></code> tự triệt tiêu!). Khi đề thi HSG hỏi gộp 2 ý <i>"(a) Tìm chiều cao tối thiểu của gương; (b) Tìm độ cao tối đa của mép dưới gương so với sàn nhà"</i> hoặc bài toán hai người cao thấp khác nhau cùng soi chung một chiếc gương treo tường, <b>Cách 2 (Trục tọa độ trung bình cộng độ cao)</b> giải quyết trọn gói cả hai câu hỏi chỉ bằng phép cộng chia đôi mà không cần vẽ hình phức tạp!</p>
        `,
        finalAnswerHtml: 'Chiều cao tối thiểu của gương phẳng là <code>L<sub>min</sub> = 82 cm</code> (treo mép dưới cách sàn <code>76 cm</code>).',
        answerCalcHtml: '<code>y<sub>mắt</sub> = 164 − 12 = 152 cm</code> ⇒ <code>y<sub>trên</sub> = (164 + 152) ÷ 2 = 158 cm</code>, <code>y<sub>dưới</sub> = (0 + 152) ÷ 2 = 76 cm</code> ⇒ <code>L<sub>min</sub> = 158 − 76 = 82 cm</code> (hoặc <code>H ÷ 2 = 164 ÷ 2 = 82 cm</code>).',
        answerVerifyHtml: 'Kiểm chứng tính bất biến với khoảng cách <code>d</code>: ở <code>d = 150 cm</code>, <code>tan i<sub>trên</sub> = 6 ÷ 150 = 0.04</code> và <code>tan i<sub>dưới</sub> = 76 ÷ 150</code>; nếu lùi ra <code>d\' = 300 cm</code>, cả hai góc giảm đi sao cho <code>300 × (6 ÷ 300) = 6 cm</code> và <code>300 × (76 ÷ 300) = 76 cm</code> không đổi ⇒ gương vẫn phải dài đúng <code>82 cm</code>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Bị đánh lừa bởi dữ kiện thừa h₀ = 12 cm và d = 1.5 m</div>
          <ul>
            <li><b>Bẫy 1 (Lấy chiều cao mắt trừ đi rồi mới chia đôi):</b> Bỏ quên phần trán – đỉnh đầu phía trên mắt nên lấy <code>(164 − 12) ÷ 2</code>, dẫn tới điền nhầm độ cao treo gương thành chiều cao gương <code>76 cm</code>!</li>
            <li><b>Bẫy 2 (Trừ thẳng <code>12 cm</code> sau khi chia đôi chiều cao người):</b> Tính được <code>164 ÷ 2 = 82 cm</code> nhưng thấy số <code>h₀ = 12 cm</code> chưa dùng tới nên cố trừ bớt <code>82 − 12</code> (hoặc <code>82 − 6</code>), dẫn tới đáp số sai <code>70 cm</code> (hoặc <code>76 cm</code>).</li>
            <li><b>Bẫy 3 (Quên tính chất đường trung bình chia 2):</b> Tưởng ảnh ảo cao <code>164 cm</code> thì gương phẳng cũng phải cao bằng ảnh ảo, dẫn tới đáp số sai <code>164 cm</code>.</li>
          </ul>
        `
      },

      exam3: {
        title: 'Quãng Đường Ngắn Nhất Của Tia Sáng Phản Xạ Giữa Điểm Sáng Và Máy Thu (Nguyên Lý Fermat)',
        exam: 'Tuyển Chọn THCS Hà Nội – Amsterdam & Tạp Chí Kvant',
        twistSummary: 'Trải thẳng đường gấp khúc phản xạ SI + IM thành đoạn thẳng S\'M nối từ ảnh ảo S\' tới máy thu M.',
        answerUnit: 'cm',
        answerTolerance: { value: 30, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập quãng đường truyền của tia sáng (cm)...',
        acceptedAnswers: ['30'],
        statementHtml: `
          <p>Phía trên mặt phản xạ của một gương phẳng <code>G</code> đặt nằm ngang có một nguồn sáng điểm <code>S</code> cách mặt gương một khoảng <code>h₁ = 5 cm</code> và một cảm biến thu sáng nhỏ <code>M</code> cách mặt gương một khoảng <code>h₂ = 13 cm</code>.</p>
          <p>Gọi <code>A</code> và <code>B</code> lần lượt là chân hai đường vuông góc hạ từ <code>S</code> và <code>M</code> xuống mặt gương phẳng, biết khoảng cách <code>AB = 24 cm</code>. Một tia sáng phát ra từ <code>S</code> tới phản xạ trên gương tại điểm <code>I</code> rồi truyền thẳng vào đúng cảm biến <code>M</code>.</p>
          <p>Tính tổng quãng đường truyền <code>L = SI + IM</code> của tia sáng đó (theo đơn vị cm).</p>
        `,
        hints: [
          'Lấy điểm S\' đối xứng với điểm sáng S qua mặt gương phẳng G (S\'A = SA = 5 cm ở phía dưới mặt gương).',
          'Theo định luật phản xạ ánh sáng (góc tới bằng góc phản xạ), ba điểm S\', I, M bắt buộc thẳng hàng và SI = S\'I!',
          'Hạ đường vuông góc từ S\' lên đường thẳng đứng chứa MB tạo thành một tam giác vuông có hai cạnh góc vuông là 24 cm và (h₁ + h₂), rồi áp dụng định lý Pythagore.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Từ thế kỷ thứ I sau Công nguyên, nhà toán học – vật lí học Hy Lạp Heron thành Alexandria đã phát hiện ra mối liên hệ kỳ diệu giữa định luật phản xạ ánh sáng và bài toán cực tiểu hình học (sau này trở thành <b>Nguyên lý thời gian tối thiểu Fermat</b>): trong vô số các điểm <code>I</code> nằm trên mặt gương <code>AB</code>, tia sáng thực tế luôn chạm vào điểm <code>I</code> sao cho tổng đường đi <code>SI + IM</code> đạt giá trị nhỏ nhất! Nếu cố tính rời từng đoạn <code>SI</code> và <code>IM</code> ngay từ đầu sẽ đụng phải các phân số lẻ, nhưng nếu <b>lật đối xứng nguồn <code>S</code> qua gương thành ảnh ảo <code>S'</code></b>, đường gấp khúc <code>S–I–M</code> duỗi phẳng thành một đoạn thẳng duy nhất <code>S'M</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Lấy ảnh ảo <code>S'</code> đối xứng với nguồn điểm <code>S</code> qua mặt gương ngang):</b> Gương phẳng <code>AB</code> là đường trung trực của đoạn <code>SS'</code> (<code>AS' = AS = h₁ = 5 cm</code>) nên <code>SI = S'I</code> với mọi vị trí <code>I</code> trên gương.</li>
            <li><b>Mở khóa 2 (Chứng minh 3 điểm <code>S' – I – M</code> thẳng hàng nhờ định luật phản xạ):</b> Tia phản xạ <code>IM</code> đi vào cảm biến luôn có đường kéo dài đi qua ảnh ảo <code>S'</code>, biến tổng hai đoạn gấp khúc <code>L = SI + IM = S'I + IM</code> thành đoạn thẳng đơn nhất <code>S'M</code>.</li>
            <li><b>Mở khóa 3 (Khép kín tam giác vuông lớn có cạnh đứng <code>h₁ + h₂</code> và cạnh ngang <code>AB</code>):</b> Hạ hình chiếu vuông góc từ <code>S'</code> sang đường thẳng đứng chứa <code>MB</code> rồi dùng định lý Pythagore cho bộ số nguyên đẹp <code>(18, 24, 30)</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị &amp; Thiết lập mặt phẳng tới):</b> Mọi kích thước đều đồng bộ theo đơn vị <code>cm</code>; vì tia tới, pháp tuyến và tia phản xạ đồng phẳng nên toàn bộ đường truyền <code>S → I → M</code> nằm trong mặt phẳng thẳng đứng chứa hai đoạn vuông góc <code>SA</code> và <code>MB</code>:</p>
          <ul>
            <li>Khoảng cách vuông góc từ nguồn điểm <code>S</code> xuống mặt gương phẳng nằm ngang <code>G</code>: <code>SA = h₁ = 5 cm</code> (<code>SA ⊥ AB</code> tại <code>A</code>).</li>
            <li>Khoảng cách vuông góc từ cảm biến thu sáng <code>M</code> xuống mặt gương <code>G</code>: <code>MB = h₂ = 13 cm</code> (<code>MB ⊥ AB</code> tại <code>B</code>, với <code>S</code> và <code>M</code> nằm cùng phía trên mặt phản xạ của gương).</li>
            <li>Khoảng cách giữa hai chân đường vuông góc trên mặt gương: <code>AB = d = 24 cm</code>.</li>
            <li>Điểm phản xạ thực tế của tia sáng trên đoạn <code>AB</code> là <code>I</code>; cần tính tổng quãng đường truyền của tia sáng <code>L = SI + IM</code> (<code>cm</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã xác lập hình thang vuông <code>ABMS</code> nằm phía trên đường thẳng gương <code>AB = 24 cm</code> với hai đáy đứng <code>SA = 5 cm</code> và <code>MB = 13 cm</code>.</p>

          <p><b>Bước 2 (Áp dụng định luật phản xạ ánh sáng &amp; Phép trải thẳng qua ảnh ảo đối xứng <code>S'</code>):</b></p>
          <ul>
            <li>Gọi <code>S'</code> là ảnh ảo của nguồn sáng điểm <code>S</code> qua gương phẳng <code>G</code>. Theo tính chất đối xứng gương phẳng, đường thẳng <code>AB</code> là đường trung trực của đoạn thẳng <code>SS'</code> (<code>SS' ⊥ AB</code> tại <code>A</code> và <code>AS' = AS = h₁ = 5 cm</code> ở phía dưới mặt gương). Vì điểm tới <code>I</code> nằm trên đường trung trực <code>AB</code> nên ta luôn có <code>SI = S'I</code>.</li>
            <li>Theo định luật phản xạ ánh sáng, tia phản xạ <code>IM</code> đi từ điểm tới <code>I</code> tới cảm biến <code>M</code> có đường kéo dài đi qua đúng ảnh ảo <code>S'</code> của nguồn <code>S</code>. Vì <code>S'</code> và <code>M</code> nằm ở hai phía đối nhau của đường thẳng gương <code>AB</code>, điểm <code>I</code> nằm giữa <code>S'</code> và <code>M</code> trên một đường thẳng duy nhất, suy ra:</li>
          </ul>
          <div class="math-block">L = SI + IM = S'I + IM = S'M</div>
          <ul>
            <li>Qua <code>S'</code> kẻ đường thẳng song song với <code>AB</code> cắt tia đối của tia <code>BM</code> tại điểm <code>H</code>. Khi đó tứ giác <code>ABHS'</code> có ba góc vuông (<code>∠SAB</code> bù <code>∠S'AB = 90°</code>, <code>∠ABH = 90°</code>, <code>∠BHS' = 90°</code>) nên là hình chữ nhật ⇒ <code>S'H = AB = d</code>, <code>BH = AS' = h₁</code>, và tam giác <code>△S'HM</code> vuông tại <code>H</code> có cạnh góc vuông đứng là <code>MH = MB + BH = h₂ + h₁</code>:</li>
          </ul>
          <div class="math-block">L = S'M = √(S'H<sup>2</sup> + MH<sup>2</sup>) = √[d<sup>2</sup> + (h₁ + h₂)<sup>2</sup>]</div>
          <p>✅ <b>Chốt Bước 2:</b> Đã biến tổng hai đoạn gấp khúc chưa biết điểm gãy <code>I</code> thành cạnh huyền <code>S'M</code> của tam giác vuông <code>△S'HM</code> có hai cạnh góc vuông hoàn toàn xác định.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính độ dài hai cạnh góc vuông của tam giác vuông <code>△S'HM</code>:</p>
          <div class="math-block">S'H = d = 24 cm; &nbsp; MH = h₁ + h₂ = 5 cm + 13 cm = 18 cm</div>
          <p>Thay hai giá trị này vào biểu thức định lý Pythagore và thực hiện khai căn từng bước:</p>
          <div class="math-block">L<sup>2</sup> = (24 cm)<sup>2</sup> + (18 cm)<sup>2</sup> = 576 cm<sup>2</sup> + 324 cm<sup>2</sup> = 900 cm<sup>2</sup></div>
          <div class="math-block">L = √(900 cm<sup>2</sup>) = 30 cm</div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng quãng đường truyền của tia sáng phản xạ từ <code>S</code> qua gương tới <code>M</code> là <code>L = 30 cm</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra bất đẳng thức hình học &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra bằng bộ số Pythagore chuẩn:</b> Ta nhận thấy <code>MH = 18 = 6 × 3</code> và <code>S'H = 24 = 6 × 4</code>, do đó cạnh huyền bắt buộc là <code>6 × 5 = 30 cm</code>!</li>
            <li><b>Kiểm tra bất đẳng thức đường truyền cực tiểu Fermat:</b> Quãng đường phản xạ <code>L = 30 cm</code> lớn hơn khoảng cách truyền thẳng trực tiếp không qua gương <code>SM = √[24² + (13 − 5)²] = √(576 + 64) = √640 ≈ 25.30 cm</code>, nhưng nhỏ hơn mọi đường gấp khúc chạm gương tại điểm <code>J ≠ I</code> bất kỳ (ví dụ chạm tại trung điểm <code>J</code> của <code>AB</code> có <code>AJ = JB = 12 cm</code> sẽ tốn quãng đường <code>√(5² + 12²) + √(13² + 12²) = 13 + √313 ≈ 13 + 17.69 = 30.69 cm &gt; 30 cm</code>!).</li>
          </ul>
          <p><b>Kết luận:</b> Tổng quãng đường truyền của tia sáng là <code>L = 30 cm</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Xác định trực tiếp tọa độ điểm phản xạ <code>I</code> trên gương bằng tam giác đồng dạng):</b> Gọi <code>IN</code> là pháp tuyến của gương tại <code>I</code> (<code>IN ⊥ AB</code>). Vì góc tới bằng góc phản xạ (<code>∠SIN = ∠MIN</code>), nên hai góc phụ với chúng hợp với mặt gương cũng bằng nhau: <code>∠SIA = 90° − i = 90° − i' = ∠MIB</code>. Do đó hai tam giác vuông <code>△SAI</code> và <code>△MBI</code> đồng dạng (g.g), cho phép chia đoạn <code>AB = 24 cm</code> theo đúng tỉ số hai độ cao <code>5 : 13</code>:</p>
          <div class="math-block">${F('AI', 'BI')} = ${F('SA', 'MB')} = ${F('5', '13')} ⇒ AI = ${F('5', '5 + 13')} × 24 = ${F('20', '3')} cm; &nbsp; BI = ${F('13', '18')} × 24 = ${F('52', '3')} cm</div>

          <p><b>Bước 2 (Tính riêng độ dài tia tới <code>SI</code>, tia phản xạ <code>IM</code> rồi cộng tổng):</b> Áp dụng định lý Pythagore riêng cho <code>△SAI</code> và <code>△MBI</code> (chú ý bộ số <code>3–4–5</code>: <code>5 = 15/3</code> đi với <code>20/3</code> cho cạnh huyền <code>25/3</code>; <code>13 = 39/3</code> đi với <code>52/3</code> cho cạnh huyền <code>65/3</code>!):</p>
          <div class="math-block">SI = √(5<sup>2</sup> + (${F('20', '3')})<sup>2</sup>) = ${F('25', '3')} cm; &nbsp; IM = √(13<sup>2</sup> + (${F('52', '3')})<sup>2</sup>) = ${F('65', '3')} cm ⇒ L = ${F('25 + 65', '3')} = ${F('90', '3')} = 30 cm</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cả hai cách đều cho kết quả chính xác tuyệt đối <code>L = 30 cm</code>. Khi đề chỉ hỏi tổng quãng đường hoặc thời gian truyền ánh sáng (kể cả qua 2–3 lần phản xạ trên hai gương vuông góc!), <b>Cách 1 (Trải thẳng bằng ảnh đối xứng)</b> vượt trội hoàn toàn vì tránh sạch mọi phân số mẫu <code>3</code>; ngược lại khi đề bài yêu cầu <i>"Đặt tấm bìa chắn hoặc tìm vị trí điểm sáng laser chạm trên mặt bàn cách A bao nhiêu cm"</i> thì <b>Cách 2</b> cho ngay đáp số <code>AI = 20/3 ≈ 6.67 cm</code>!</p>
        `,
        finalAnswerHtml: 'Tổng quãng đường truyền của tia sáng là <code>L = 30 cm</code>.',
        answerCalcHtml: 'Lấy ảnh đối xứng <code>S\'</code> (<code>AS\' = 5 cm</code>) ⇒ <code>MH = h₁ + h₂ = 5 + 13 = 18 cm</code>, <code>S\'H = AB = 24 cm</code> ⇒ <code>L = √(24² + 18²) = √(576 + 324) = √900 = 30 cm</code>.',
        answerVerifyHtml: 'Kiểm chứng độc lập từng chặng thực trên mặt gương tại <code>AI = 20/3 cm</code> và <code>BI = 52/3 cm</code>: <code>SI = √(25 + 400/9) = 25/3 cm</code>; <code>IM = √(169 + 2704/9) = 65/3 cm</code>; kiểm tra tỉ số <code>sin i = (20/3) ÷ (25/3) = 4/5 = (52/3) ÷ (65/3) = sin i\'</code> và tổng <code>25/3 + 65/3 = 30 cm</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Trừ nhầm hiệu độ cao &amp; Ngộ nhận phản xạ tại trung điểm AB</div>
          <ul>
            <li><b>Bẫy 1 (Lấy hiệu độ cao <code>h₂ − h₁ = 8 cm</code> thay vì tổng <code>h₁ + h₂ = 18 cm</code>):</b> Không lật đối xứng <code>S'</code> qua gương mà tính thẳng khoảng cách nối trực tiếp <code>SM = √[24² + (13 − 5)²] = √640</code>, dẫn tới đáp số sai <code>25.30 cm</code>.</li>
            <li><b>Bẫy 2 (Ngộ nhận điểm phản xạ <code>I</code> nằm chính giữa đoạn <code>AB</code> với <code>AI = BI = 12 cm</code>):</b> Gán bừa <code>AI = 12 cm</code> (làm góc tới khác góc phản xạ!) rồi tính <code>√(5² + 12²) + √(13² + 12²) = 13 + √313</code>, dẫn tới đáp số sai <code>30.69 cm</code>.</li>
            <li><b>Bẫy 3 (Cộng thẳng hai cạnh góc vuông quên dùng định lý Pythagore):</b> Lấy <code>24 + (5 + 13)</code> như đi dọc theo mép tường vuông góc, dẫn tới đáp số sai <code>42 cm</code>.</li>
          </ul>
        `
      },

      exam4: {
        title: 'Đếm Tổng Số Lần Phản Xạ Của Tia Sáng Trong Góc Nhọn Giữa Hai Gương Phẳng',
        exam: 'British Physics Olympiad Junior & Tuyển Sinh Vào 10 Chuyên',
        twistSummary: 'Trải phẳng liên tiếp góc nêm hai gương thành quạt các gương ảo (phương pháp trải gương Kvant) để đếm chính xác số giao điểm của một đường thẳng duy nhất!',
        answerUnit: 'lần',
        answerTolerance: { value: 9, relTol: 0.001, absTol: 0.01 },
        answerPlaceholder: 'Nhập tổng số lần tia sáng phản xạ...',
        acceptedAnswers: ['9'],
        statementHtml: `
          <p>Hai gương phẳng lớn <code>G₁</code> và <code>G₂</code> có mặt phản xạ quay vào nhau và hợp với nhau một góc nhọn <code>α = 18°</code> tại giao tuyến <code>O</code>. Trong mặt phẳng vuông góc với giao tuyến <code>O</code>, người ta chiếu một tia sáng hẹp từ bên ngoài đi vào theo phương <b>song song với mặt gương <code>G₁</code></b> và tới đập vào gương <code>G₂</code> lần đầu tiên tại điểm <code>I₁</code>.</p>
          <p>Biết hai gương đủ dài để hứng mọi lần phản xạ khi tia sáng còn hướng vào hoặc cắt mặt gương.</p>
          <p>Hỏi tia sáng đó phản xạ <b>tổng cộng bao nhiêu lần</b> trên cả hai gương trước khi ló hẳn ra ngoài hệ gương?</p>
        `,
        hints: [
          'Cách 1 (Trải gương ảo): Lật đối xứng liên tiếp hai gương quanh giao tuyến O tạo thành các vạch gương ảo nằm ở các góc 18°, 36°, 54°, ..., 18° × k so với G₁. Tia sáng gấp khúc nay biến thành MỘT ĐƯỜNG THẲNG ngang song song với G₁!',
          'Một đường thẳng ngang nằm phía trên trục 0° (cách trục một đoạn h > 0) sẽ cắt tất cả các tia gương ảo có góc từ 18° đến nhỏ hơn 180°.',
          'Cách 2 (Cộng góc từng nhịp): Sau mỗi lần phản xạ đi sâu vào góc O, góc hợp bởi tia sáng với mặt gương tiếp theo tăng thêm đúng 18° (18° → 36° → 54° → 72° → 90°!). Điều gì xảy ra khi tia sáng đập vuông góc 90° vào gương?'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi một tia sáng đi vào khe góc nhọn <code>α = 18°</code> giữa hai gương phẳng, sau mỗi lần chạm gương tia sáng lại bị gập dốc hơn, tiến gần đỉnh <code>O</code> đến một giới hạn rồi quay đầu bật ngược ra ngoài! Nếu học sinh cố vẽ tay đường zíc-zắc thật trong một góc hẹp <code>18°</code> trên giấy thi, chỉ đến lần phản xạ thứ 4 là các nét chì chồng chéo mờ mịt và rất dễ đếm thiếu lượt tia sáng phản xạ trên đường đi ra! Vũ khí tối thượng của trường phái Olympic Kvant là <b>phép trải phẳng không gian gương (mirror unfolding)</b>: giữ nguyên tia sáng truyền thành <i>một đường thẳng duy nhất</i> và lật mở hai gương thành một chiếc quạt gồm các nan gương ảo cách đều nhau từng góc <code>18°</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Thiết lập mặt phẳng tiết diện vuông góc giao tuyến &amp; trục chuẩn <code>Ox ≡ G₁</code>):</b> Chọn tia <code>Ox</code> trùng với gương <code>G₁</code> (góc <code>0°</code>), gương <code>G₂</code> là tia góc <code>α = 18°</code>, khi đó tia tới song song với <code>G₁</code> là nửa đường thẳng nằm ngang <code>y = h &gt; 0</code> truyền từ phải sang trái.</li>
            <li><b>Mở khóa 2 (Trải phẳng đường gấp khúc thành đường thẳng cắt quạt gương ảo):</b> Mỗi lần tia sáng phản xạ trên gương, phép lấy đối xứng qua chính mặt gương đó biến tia phản xạ thành phần kéo dài thẳng tắp của tia tới, đồng thời tạo ra các tia gương ảo <code>OG<sub>k</sub></code> ở góc cực <code>θ<sub>k</sub> = k × α = k × 18°</code>.</li>
            <li><b>Mở khóa 3 (Giải bất phương trình giao điểm hình học <code>0° &lt; θ<sub>k</sub> &lt; 180°</code>):</b> Một đường thẳng ngang nằm hoàn toàn ở nửa mặt phẳng trên (<code>y = h &gt; 0</code>) cắt một tia xuất phát từ gốc <code>O</code> khi và chỉ khi góc của tia đó lớn hơn <code>0°</code> và nhỏ hơn hẳn <code>180°</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Thiết lập hệ tọa độ phẳng &amp; Mô hình tia tới):</b> Ta xét bài toán trong mặt phẳng vuông góc với giao tuyến <code>O</code> của hai gương phẳng <code>G₁, G₂</code>:</p>
          <ul>
            <li>Chọn gốc tọa độ tại giao điểm <code>O</code>, trục hoành dương <code>Ox</code> chạy dọc theo mặt gương <code>G₁</code> (ứng với góc phương vị <code>θ₀ = 0°</code>).</li>
            <li>Mặt gương <code>G₂</code> là tia xuất phát từ <code>O</code> nằm trong góc phần tư thứ nhất, hợp với <code>Ox</code> một góc nhọn <code>α = 18°</code>.</li>
            <li>Tia sáng tới đi từ bên ngoài vào trong góc giữa hai gương theo phương song song với <code>G₁</code> (<code>Ox</code>) và cách <code>Ox</code> một khoảng không đổi <code>h &gt; 0</code> (nằm trên đường thẳng ngang <code>y = h</code>, truyền theo chiều từ <code>+∞</code> sang <code>−∞</code> và chạm gương <code>G₂</code> đầu tiên tại <code>I₁</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã gắn hệ tọa độ chuẩn với <code>G₁</code> ở góc <code>0°</code>, <code>G₂</code> ở góc <code>18°</code> và tia tới nằm trên đường thẳng ngang <code>y = h &gt; 0</code>.</p>

          <p><b>Bước 2 (Áp dụng phép đối xứng trải gương liên tiếp &amp; Lập điều kiện cắt):</b></p>
          <ul>
            <li>Tại điểm phản xạ đầu tiên <code>I₁</code> trên gương <code>G₂</code> (tia góc <code>18°</code>): theo định luật phản xạ ánh sáng (góc hợp với gương của tia tới và tia phản xạ bằng nhau), nếu ta lấy đối xứng cả tia phản xạ thực lẫn mặt gương <code>G₁</code> qua đường thẳng chứa <code>G₂</code>, thì ảnh của tia phản xạ sẽ <b>nằm thẳng hàng tiếp nối ngay trên đường thẳng ngang <code>y = h</code></b>, còn ảnh của gương <code>G₁</code> biến thành tia gương ảo <code>OG₂'</code> hợp với <code>Ox</code> góc <code>θ₂ = 2α = 36°</code>!</li>
            <li>Lặp lại phép lật đối xứng sau mỗi lần chạm gương, toàn bộ quỹ đạo gấp khúc nhiều đoạn của tia sáng thực được duỗi thành <b>một đường thẳng ngang duy nhất <code>y = h</code> (<code>h &gt; 0</code>)</b>, trong khi hai gương thật sinh ra họ các tia gương ảo <code>OG<sub>k</sub></code> xuất phát từ gốc <code>O(0; 0)</code> tại các góc cực:</li>
          </ul>
          <div class="math-block">θ<sub>k</sub> = k × α &nbsp; với k ∈ {1, 2, 3, …} &nbsp; (k lẻ ứng với gương G₂; k chẵn ứng với gương G₁)</div>
          <ul>
            <li>Do phép đối xứng trục bảo toàn sự cắt nhau (một đối một), số lần tia sáng phản xạ trên hệ hai gương đúng bằng số tia <code>OG<sub>k</sub></code> bị đường thẳng ngang <code>y = h</code> (<code>h &gt; 0</code>) cắt qua! Vì một tia xuất phát từ gốc <code>O(0; 0)</code> dưới góc <code>θ<sub>k</sub></code> có phương trình tham số <code>y = r sin θ<sub>k</sub></code> (<code>r &gt; 0</code>), để tồn tại giao điểm có <code>y = h &gt; 0</code> thì điều kiện cần và đủ là <code>sin θ<sub>k</sub> &gt; 0</code> (trên vòng đầu trước khi tia ló khỏi miền góc):</li>
          </ul>
          <div class="math-block">0° &lt; θ<sub>k</sub> &lt; 180° ⇔ 0° &lt; k × α &lt; 180°</div>
          <p>✅ <b>Chốt Bước 2:</b> Quy bài toán đếm số lần phản xạ quang học về bài toán đếm số nghiệm nguyên dương <code>k</code> của bất phương trình kép <code>0° &lt; k × α &lt; 180°</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Thay giá trị góc hợp bởi hai gương <code>α = 18°</code> vào bất phương trình điều kiện cắt:</p>
          <div class="math-block">0° &lt; k × 18° &lt; 180°</div>
          <p>Chia cả ba vế của bất phương trình cho số dương <code>18° &gt; 0</code> (chiều bất đẳng thức giữ nguyên):</p>
          <div class="math-block">${F('0°', '18°')} &lt; k &lt; ${F('180°', '18°')} ⇔ 0 &lt; k &lt; 10</div>
          <p>Vì <code>k</code> là số nguyên chỉ thứ tự các vạch gương bị cắt (<code>k ∈ ℤ</code>), tập hợp tất cả các giá trị hợp lệ của <code>k</code> là:</p>
          <div class="math-block">k ∈ {1, 2, 3, 4, 5, 6, 7, 8, 9} ⇒ N = 9 lần phản xạ</div>
          <ul>
            <li><b>Kiểm tra biên <code>k = 10</code>:</b> Tại <code>k = 10</code>, tia gương ảo có góc <code>θ₁₀ = 10 × 18° = 180°</code> (trùng với tia đối <code>Ox'</code> nằm trên trục hoành <code>y = 0</code>), song song hoàn toàn với đường thẳng <code>y = h &gt; 0</code> nên <b>không cắt</b> gương lần thứ 10 mà ló hẳn ra ngoài không gian!</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Tia sáng phản xạ tổng cộng chính xác <code>N = 9 lần</code> trước khi ló ra khỏi hệ hai gương.</p>

          <p><b>Bước 4 (Thử lại bằng bảng phân bổ trên từng gương, Kiểm tra tính đối xứng &amp; Kết luận):</b></p>
          <ul>
            <li><b>Phân bổ chi tiết 9 lần phản xạ:</b> Các chỉ số lẻ <code>k ∈ {1, 3, 5, 7, 9}</code> (ứng với góc quạt <code>18°, 54°, 90°, 126°, 162°</code>) là <b>5 lần</b> phản xạ trên gương <code>G₂</code>; các chỉ số chẵn <code>k ∈ {2, 4, 6, 8}</code> (ứng với góc quạt <code>36°, 72°, 108°, 144°</code>) là <b>4 lần</b> phản xạ trên gương <code>G₁</code>. Tổng cộng: <code>5 + 4 = 9 lần</code>!</li>
            <li><b>Kiểm tra đặc tính tia thứ 5 (<code>θ₅ = 90°</code>):</b> Tại giao điểm thứ 5, đường thẳng ngang <code>y = h</code> cắt vuông góc với tia quạt thẳng đứng <code>90°</code>, nghĩa là trên hình thật tia sáng đập vuông góc <code>90°</code> vào gương <code>G₂</code> rồi tự đảo chiều đi ngược ra ngoài — hoàn toàn tự nhất quán!</li>
          </ul>
          <p><b>Kết luận:</b> Tia sáng phản xạ tổng cộng <code>9 lần</code> trên cả hai gương trước khi ló ra ngoài.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập quy luật tăng góc trượt trên đường đi thực tế hướng về đỉnh <code>O</code>):</b> Gọi <code>β<sub>k</sub></code> là góc trượt (góc nhọn hợp bởi tia sáng tới với chính mặt gương tại điểm chạm thứ <code>k</code>, lưu ý <code>β<sub>k</sub> = 90° − i<sub>k</sub></code>). Tại <code>I₁</code> trên <code>G₂</code>, vì tia tới song song với <code>G₁</code> nên <code>β₁ = α = 18°</code> (hai góc đồng vị / so le). Xét tam giác <code>△OI₁I₂</code>: góc phản xạ bằng góc tới nên góc trong tại <code>I₁</code> là <code>18°</code>, góc đỉnh <code>O</code> là <code>18°</code>, suy ra góc ngoài tại điểm chạm thứ hai <code>I₂</code> trên <code>G₁</code> là <code>β₂ = 18° + 18° = 36°</code>. Bằng quy nạp góc ngoài tam giác, cứ mỗi lần nảy sâu vào góc <code>O</code>, góc trượt tăng thêm đúng <code>+18°</code>!</p>

          <p><b>Bước 2 (Truy vết tới điểm đập vuông góc <code>90°</code> và dùng nguyên lý thuận nghịch ánh sáng):</b> Ta liệt kê dãy góc trượt lượt đi vào:</p>
          <div class="math-block">β₁ = 18° (G₂) → β₂ = 36° (G₁) → β₃ = 54° (G₂) → β₄ = 72° (G₁) → β₅ = 90° (G₂)</div>
          <p>Ngay tại lần chạm thứ 5 trên gương <code>G₂</code>, góc hợp với mặt gương là <code>β₅ = 90°</code> (tức góc tới <code>i₅ = 0°</code>, tia sáng chiếu <b>vuông góc</b> vào mặt gương <code>G₂</code>!). Khi chiếu vuông góc vào gương phẳng, tia phản xạ bật ngược lại <code>180°</code> trùng khít 100% lên chính đường đi lúc vào theo chiều ngược ra: nó phải lặp lại đúng <code>4 điểm phản xạ cũ</code> (<code>I₄ → I₃ → I₂ → I₁</code>) trước khi ló ra song song và ngược chiều tia tới ban đầu! Vậy tổng số lần phản xạ là:</p>
          <div class="math-block">N = 4 (lượt đi vào) + 1 (đập vuông góc tại I₅) + 4 (lượt bật ngược đi ra) = 9 lần</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cả hai cách đều khẳng định kết quả duy nhất là <code>9 lần</code>. <b>Cách 2 (Truy vết góc trượt &amp; Thuận nghịch tại <code>90°</code>)</b> cực kỳ trực quan khi <code>90°</code> chia hết cho <code>α</code> (như <code>α = 30°, 18°, 15°, 10°</code>) và cho thấy ngay tia ló quay ngược <code>180°</code> như một bộ phản xạ góc (retroreflector)! Tuy nhiên khi <code>180°</code> không chia hết cho <code>α</code> (ví dụ <code>α = 25°</code> hoặc <code>α = 17°</code>, không có lần nào đập vuông góc <code>90°</code>!), thì <b>Cách 1 (Trải quạt gương ảo giải <code>0° &lt; kα &lt; 180°</code>)</b> vẫn giải ra đáp số tổng quát <code>⌊180°/α⌋</code> (hoặc trừ 1 nếu chia hết) chỉ trong 5 giây mà không hề rối dấu!</p>
        `,
        finalAnswerHtml: 'Tia sáng phản xạ tổng cộng <code>9 lần</code> trước khi ló ra khỏi hệ hai gương.',
        answerCalcHtml: 'Điều kiện cắt quạt gương ảo: <code>0° &lt; 18° × k &lt; 180° ⇔ 0 &lt; k &lt; 10</code> ⇒ <code>k ∈ {1, 2, …, 9}</code> ⇒ <code>N = 9 lần</code> (hoặc <code>4 lần vào + 1 lần vuông góc 90° + 4 lần ra = 9 lần</code>).',
        answerVerifyHtml: 'Kiểm chứng đối chiếu 1–1 hai phương pháp: 9 giao điểm quạt ảo <code>(18°, 36°, 54°, 72°, 90°, 108°, 126°, 144°, 162°)</code> ứng khít với 9 góc trượt thật <code>(18° → 36° → 54° → 72° → 90° → 72° → 54° → 36° → 18°)</code>; tại lần thứ 10 góc đạt <code>180°</code> song song gương <code>G₁</code> nên tia ló thoát hẳn ra ngoài.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên trừ vạch biên song song 180° &amp; Quên đếm lượt đi ra</div>
          <ul>
            <li><b>Bẫy 1 (Chia thẳng <code>180° ÷ 18° = 10</code> mà quên loại biên song song <code>180°</code>):</b> Không kiểm tra dấu bất đẳng thức ngặt <code>&lt; 180°</code> (tại <code>180°</code> tia đã đi song song với mặt gương <code>G₁</code> nên không cắt gương!), dẫn tới đáp số sai <code>10 lần</code>.</li>
            <li><b>Bẫy 2 (Dừng đếm ngay khi tia sáng đập vuông góc <code>90°</code> ở lần thứ 5):</b> Tính đúng chuỗi <code>18° → 36° → 54° → 72° → 90°</code> rồi vội kết luận xong hành trình, quên mất 4 lần phản xạ trên chặng quay ngược ra ngoài, dẫn tới đáp số sai <code>5 lần</code>.</li>
            <li><b>Bẫy 3 (Áp nhầm công thức đếm số ảnh của điểm sáng đặt giữa hai gương <code>360° ÷ α − 1</code>):</b> Lẫn lộn bài toán đếm ảnh điểm sáng với bài toán đếm lần phản xạ của một tia sáng song song gương, tính <code>(360 ÷ 18) − 1</code> dẫn tới đáp số sai <code>19 lần</code>.</li>
          </ul>
        `
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 105 — TẦN SỐ ÂM & BÀI TOÁN TIẾNG VANG SONAR
       ====================================================================== */
    {
      id: 105,
      grade: 1,
      domain: 'wave',
      curriculumRank: 5,
      traditions: ['asia', 'us'],
      topic: 'Chuyên đề 105: Sóng âm, Truyền âm đa môi trường & Bài toán tiếng vang Sonar',
      shortTitle: 'Tần Số Âm & Bài Toán Tiếng Vang Sonar',
      title: 'Đo Độ Sâu Đáy Đại Dương Bằng Xung Siêu Âm Sonar Hai Chiều',
      exam: 'KHTN 7 & IJSO Junior Science',
      stars: 2,
      vizId: 'phys_105_echo',
      vizTitle: 'Mô Phỏng Phát – Thu Xung Siêu Âm Sonar Đo Độ Sâu Đại Dương',
      vizGuideHtml: 'Kéo thanh trượt thời gian truyền sóng để theo dõi mặt sóng siêu âm lan truyền từ đáy tàu xuống đáy biển rồi phản xạ ngược lên đầu thu.',
      answerUnit: 'm',
      answerTolerance: { value: 1350, relTol: 0.005, absTol: 0.5 },
      answerPlaceholder: 'Nhập độ sâu đáy biển h (m)...',
      acceptedAnswers: ['1350'],
      statementHtml: `
        <p>Một tàu khảo sát hải dương học neo đứng yên trên mặt biển phát ra một xung siêu âm ngắn có tần số <code>f = 40 kHz</code> hướng thẳng đứng xuống đáy biển. Sau khoảng thời gian <code>Δt = 1.8 giây</code> kể từ lúc phát xung, máy thu đặt sát đầu phát ở đáy tàu ghi nhận được tín hiệu xung siêu âm phản xạ từ đáy biển vọng lên.</p>
        <p>Biết tốc độ truyền siêu âm trong nước biển tại khu vực khảo sát là <code>v = 1500 m/s</code>.</p>
        <p>Tính độ sâu <code>h</code> của đáy biển tính từ đáy tàu (theo đơn vị m).</p>
      `,
      hints: [
        'Tần số f = 40 kHz cho biết đây là sóng siêu âm (lớn hơn ngưỡng nghe 20 kHz của tai người), còn quãng đường truyền chỉ phụ thuộc vào tốc độ v và thời gian Δt.',
        'Xung siêu âm phải đi XUỐNG tới đáy biển rồi phản xạ đi LÊN về tàu, nên tổng quãng đường sóng đi được trong Δt = 1.8 s là 2h chứ không phải h!',
        'Áp dụng 2h = v × Δt để tìm độ sâu h.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Hệ thống định vị thủy âm <b>Sonar</b> (Sound Navigation and Ranging) đo độ sâu đại dương bằng nguyên lý thời gian bay khứ hồi (<i>time-of-flight</i>): xung siêu âm phát ra từ đáy tàu phải truyền hết độ sâu <code>h</code> xuống tới đáy biển, bị nền đá đáy biển phản xạ ngược lại rồi truyền thêm một lần độ sâu <code>h</code> nữa mới quay về tới cảm biến thu dưới đáy tàu! Hai sai lầm ngây thơ thường gặp nhất là áp công thức một chiều <code>h = v × Δt</code> (quên chia đôi cho lượt đi và lượt về!), hoặc lúng túng cố nhét tần số kỹ thuật <code>f = 40 kHz</code> vào phép tính quãng đường (trong khi <code>f = 40 kHz</code> là thông số cho biết sóng thuộc dải siêu âm để truyền định hướng thẳng, ít nhiễu xạ!).</p>
        <ol>
          <li><b>Mở khóa 1 (Sàng lọc dữ kiện vật lí &amp; đổi đơn vị chuẩn SI):</b> Nhận diện cặp đại lượng quyết định quãng đường truyền sóng đẳng tốc là <code>v = 1500 m/s</code> và <code>Δt = 1.8 s</code>; ghi nhận <code>f = 40 kHz = 40000 Hz</code> là tần số siêu âm (chỉ dùng khi cần kiểm tra bước sóng <code>λ = v ÷ f</code>).</li>
          <li><b>Mở khóa 2 (Thiết lập mô hình hành trình khứ hồi đối xứng khi tàu đứng yên):</b> Vì tàu neo đứng yên, quãng đường sóng đi xuống bằng đúng quãng đường sóng phản xạ đi lên nên tổng đường truyền là <code>S = h + h = 2h</code>.</li>
          <li><b>Mở khóa 3 (Giải hệ thức <code>2h = v × Δt</code> và kiểm chứng thực tế hải dương học):</b> Rút <code>h = (v × Δt) ÷ 2</code> và kiểm tra thời gian từng chiều đi – về cùng số bước sóng chứa trong cột nước.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quãng đường khứ hồi 2h ★',
          title: 'Thiết lập phương trình tổng quãng đường truyền sóng khứ hồi S = 2h = v × Δt',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn SI &amp; Phân tích vai trò từng thông số):</b> Ta quy đổi toàn bộ dữ kiện về hệ đơn vị chuẩn quốc tế SI <code>(m, s, m/s, Hz)</code>:</p>
            <ul>
              <li>Tốc độ truyền sóng siêu âm trong nước biển tại vùng khảo sát (coi là đồng tính trên cột nước thẳng đứng): <code>v = 1500 m/s</code>.</li>
              <li>Tổng thời gian kể từ lúc đầu phát phát xung đến lúc đầu thu (đặt sát đầu phát ở đáy tàu) nhận được xung phản xạ: <code>Δt = 1.8 s</code>.</li>
              <li>Tần số của xung sóng phát ra: <code>f = 40 kHz = 40 × 1000 Hz = 40000 Hz</code> (lớn hơn ngưỡng nghe tối đa <code>20000 Hz</code> của tai người nên là sóng siêu âm, có bước sóng nhỏ <code>λ = v ÷ f = 0.0375 m = 3.75 cm</code> giúp chùm tia truyền thẳng hẹp xuống đáy biển mà không bị loe rộng).</li>
              <li><b>Trạng thái nguồn – máy thu:</b> Tàu khảo sát neo đứng yên trên mặt biển, gọi khoảng cách thẳng đứng từ đáy tàu xuống đáy biển là <code>h</code> (đơn vị <code>m</code>, <code>h &gt; 0</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Đã đồng bộ hệ SI <code>(v = 1500 m/s, Δt = 1.8 s)</code> và xác nhận tàu đứng yên nên lượt đi và lượt về của xung siêu âm có cùng chiều dài <code>h</code>.</p>

            <p><b>Bước 2 (Áp dụng quy luật truyền sóng đẳng tốc &amp; Điều kiện khứ hồi Sonar):</b> Trong môi trường nước biển đồng tính, xung siêu âm lan truyền thẳng đều với tốc độ không đổi <code>v</code> ở cả hai chiều:</p>
            <ul>
              <li>Chiều đi xuống: từ đầu phát ở đáy tàu chạm tới mặt đá đáy biển đi hết quãng đường <code>s₁ = h</code>.</li>
              <li>Chiều phản xạ đi lên: từ đáy biển dội thẳng đứng ngược lên đầu thu ở đáy tàu đi hết quãng đường <code>s₂ = h</code>.</li>
              <li>Tổng quãng đường <code>S</code> mà xung siêu âm đã thực sự đi được trong khoảng thời gian <code>Δt</code> bằng tổng hai chặng và tuân theo phương trình:</li>
            </ul>
            <div class="math-block">S = s₁ + s₂ = h + h = 2h</div>
            <div class="math-block">S = v × Δt ⇒ 2h = v × Δt</div>
            <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong phương trình cốt lõi của phép đo Sonar tĩnh: <code>2h = v × Δt</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Chia cả hai vế của phương trình <code>2h = v × Δt</code> cho <code>2</code> để rút tường minh độ sâu <code>h</code>:</p>
            <div class="math-block">h = ${F('S', '2')} = ${F('v × Δt', '2')}</div>
            <p>Tính tổng quãng đường truyền sóng khứ hồi <code>S</code> rồi chia đôi kèm đầy đủ đơn vị chuẩn SI:</p>
            <div class="math-block">S = (1500 m/s) × (1.8 s) = 2700 m</div>
            <div class="math-block">h = ${F('2700 m', '2')} = 1350 m</div>
            <p>✅ <b>Chốt Bước 3:</b> Độ sâu của đáy biển tính từ đáy tàu khảo sát là <code>h = 1350 m</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra thứ nguyên &amp; Kết luận):</b></p>
            <ul>
              <li><b>Thử lại thời gian truyền từng lượt:</b> Lượt đi từ đáy tàu xuống đáy biển sâu <code>1350 m</code> mất <code>t<sub>xuống</sub> = 1350 m ÷ (1500 m/s) = 0.9 s</code>; lượt phản xạ từ đáy biển lên lại đáy tàu mất <code>t<sub>lên</sub> = 1350 m ÷ (1500 m/s) = 0.9 s</code>. Tổng thời gian thu được tiếng vang là <code>0.9 s + 0.9 s = 1.8 s = Δt</code> (khớp tuyệt đối 100%!).</li>
              <li><b>Kiểm tra điều kiện sóng vật lí:</b> Cột nước sâu <code>1350 m</code> gấp <code>1350 ÷ 0.0375 = 36000 lần</code> bước sóng siêu âm <code>λ = 3.75 cm</code>, đảm bảo quy luật truyền thẳng quang hình học của chùm siêu âm hoạt động cực kỳ chính xác.</li>
              <li><b>Kiểm tra thứ nguyên:</b> <code>[h] = ([m/s] × [s]) = [m]</code>.</li>
            </ul>
            <p><b>Kết luận:</b> Độ sâu của đáy biển tính từ đáy tàu là <code>h = 1350 m</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Tách nửa thời gian truyền',
          title: 'Sử dụng tính đối xứng thời gian giữa lượt truyền xuống và lượt phản xạ lên',
          bodyHtml: `
            <p><b>Bước 1 (Chứng minh tính đối xứng thời gian một chiều khi tàu đứng yên):</b> Vì tàu khảo sát đứng yên đối với đáy biển và tốc độ âm <code>v = 1500 m/s</code> không đổi theo chiều truyền thẳng đứng (không có dòng hải lưu thẳng đứng đáng kể), thời gian xung siêu âm truyền một chiều từ đáy tàu chạm tới đáy biển <code>t₁</code> bằng đúng thời gian xung phản xạ truyền từ đáy biển trở lên đáy tàu <code>t₂</code>:</p>
            <div class="math-block">t₁ = t₂ = ${F('Δt', '2')} = ${F('1.8 s', '2')} = 0.9 s</div>

            <p><b>Bước 2 (Tính trực tiếp độ sâu một chiều từ thời gian lượt đi <code>t₁</code>):</b> Xét riêng lượt đi xuống từ lúc phát xung (<code>t = 0</code>) tới lúc mặt sóng vừa chạm đáy biển (<code>t = t₁ = 0.9 s</code>), quãng đường sóng đi được chính là độ sâu <code>h</code>:</p>
            <div class="math-block">h = v × t₁ = (1500 m/s) × (0.9 s) = 1350 m</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cả hai cách đều cho kết quả <code>h = 1350 m</code>. <b>Cách 2 (Chia đôi thời gian trước khi nhân)</b> giúp nhẩm số nhỏ hơn (<code>1500 × 0.9</code> thay vì nhân lên <code>2700</code> rồi chia 2), cực tiện cho các bài Radar/Lidar có tốc độ ánh sáng <code>c = 3 × 10⁸ m/s</code> rất lớn! Tuy nhiên cần ghi nhớ giới hạn quan trọng: <b>Cách 2 chỉ được phép chia đôi <code>Δt ÷ 2</code> khi cả nguồn lẫn vật phản xạ đều đứng yên</b>; nếu tàu đang chạy tiến về phía vách ngầm (như Bài 4) thì thời gian lượt đi và lượt về khác nhau, khi đó bắt buộc phải lập phương trình tổng quãng đường của <b>Cách 1</b>!</p>
          `
        }
      ],
      finalAnswerHtml: 'Độ sâu của đáy biển tại vị trí khảo sát là <code>h = 1350 m</code>.',
      answerCalcHtml: 'Tổng quãng đường khứ hồi: <code>S = v × Δt = 1500 × 1.8 = 2700 m</code> ⇒ Độ sâu đáy biển: <code>h = S ÷ 2 = 2700 ÷ 2 = 1350 m</code>.',
      answerVerifyHtml: 'Kiểm chứng từng chiều: thời gian xuống đáy <code>1350 ÷ 1500 = 0.9 s</code>, thời gian dội lên <code>1350 ÷ 1500 = 0.9 s</code> ⇒ tổng <code>Δt = 1.8 s</code>; bước sóng siêu âm <code>λ = 1500 ÷ 40000 = 0.0375 m ≪ 1350 m</code> (khớp 100%).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <ul>
          <li><b>Bẫy 1 (Quên chia 2 cho hành trình sóng đi – về khứ hồi):</b> Lấy thẳng <code>h = v × Δt = 1500 × 1.8</code>, dẫn tới đáp số sai gấp đôi thực tế là <code>2700 m</code>.</li>
          <li><b>Bẫy 2 (Bị nhiễu bởi dữ kiện tần số <code>f = 40 kHz</code>):</b> Cố ép con số <code>40</code> hoặc <code>40000</code> vào công thức (ví dụ tính bước sóng <code>1500 ÷ 40000 = 0.0375 m</code> rồi nhân với <code>1.8</code>), dẫn tới đáp số sai hoàn toàn thứ nguyên vật lí.</li>
          <li><b>Bẫy 3 (Thay nhầm tốc độ truyền âm trong không khí <code>340 m/s</code> theo quán tính):</b> Không đọc kỹ sóng truyền trong <i>nước biển</i> (<code>1500 m/s</code>) mà dùng <code>340 × 1.8 ÷ 2</code>, dẫn tới đáp số sai <code>306 m</code>.</li>
        </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong tự nhiên, cá heo và dơi phát xung siêu âm <code>40–120 kHz</code> vì tần số càng cao thì bước sóng càng nhỏ, giúp tia âm ít bị nhiễu xạ và phát hiện được cả con mồi kích thước vài milimét!</p>
      `,

      exam2: {
        title: 'Nghe Hai Tiếng Búa Gõ Truyền Qua Đường Ống Thép Và Không Khí',
        exam: 'Vanda Science & Tuyển Tập Vật Lí Vui Perelman',
        twistSummary: 'Một nguồn âm duy nhất tách thành hai sóng truyền đồng thời qua chất rắn (nhanh) và chất khí (chậm) tới tai người nghe lệch nhau Δt.',
        answerUnit: 'm',
        answerTolerance: { value: 1020, relTol: 0.005, absTol: 0.5 },
        answerPlaceholder: 'Nhập chiều dài đường ống thép L (m)...',
        acceptedAnswers: ['1020'],
        statementHtml: `
          <p>Một đường ống dẫn bằng thép thẳng dài có chiều dài <code>L</code> đặt ngoài không khí. Một kỹ sư kiểm định áp tai sát vào một đầu ống thép, trong khi người đồng nghiệp ở đầu kia của ống gõ mạnh một nhát búa duy nhất vào thành ống. Người kỹ sư nghe thấy rõ <b>hai tiếng gõ</b> tách biệt cách nhau một khoảng thời gian <code>Δt = 2.8 giây</code>.</p>
          <p>Biết tốc độ truyền âm trong không khí là <code>v₁ = 340 m/s</code> và tốc độ truyền âm trong thép là <code>v₂ = 5100 m/s</code>.</p>
          <p>Tính chiều dài <code>L</code> của đường ống thép đó (theo đơn vị m).</p>
        `,
        hints: [
          'Đây KHÔNG phải tiếng vang phản xạ (chỉ đi 1 chiều từ đầu ống bên kia tới tai kỹ sư, không nhân 2!).',
          'Âm truyền trong thép nhanh gấp 5100 ÷ 340 = 15 lần trong không khí nên tiếng gõ thứ nhất đến tai qua thành thép, còn tiếng gõ thứ hai đến tai qua không khí.',
          'Viết phương trình hiệu thời gian truyền: t₁ − t₂ = (L ÷ v₁) − (L ÷ v₂) = Δt để giải tìm L.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao chỉ gõ <i>một nhát búa duy nhất</i> mà tai người ở đầu kia lại nghe thấy <i>hai tiếng búa</i>? Đó không phải tiếng vang phản xạ từ vách chắn, mà là hiện tượng <b>phân tách một xung âm qua hai môi trường truyền song song</b>: cấu trúc tinh thể sắt – cacbon của thép liên kết đàn hồi chặt hơn phân tử không khí rất nhiều nên sóng âm chạy dọc thành thép nhanh gấp <code>15 lần</code> sóng âm chạy trong không khí (<code>5100 m/s</code> so với <code>340 m/s</code>)! Sai lầm nguy hiểm nhất là bắt chước bài toán "nhìn tia chớp – nghe tiếng sấm" mà <i>bỏ qua luôn thời gian âm truyền trong thép</i> (vì ánh sáng nhanh gấp âm thanh gần 1 triệu lần nên bỏ qua được, còn âm trong thép chỉ nhanh gấp 15 lần nên bỏ qua sẽ sai tới gần <code>70 m</code>!).</p>
          <ol>
            <li><b>Mở khóa 1 (Phân biệt truyền thẳng 1 chiều với tiếng vang khứ hồi 2 chiều):</b> Cả sóng âm trong thép và sóng âm trong không khí đều xuất phát cùng lúc <code>t = 0</code> từ đầu gõ và chỉ đi <b>một lần chiều dài <code>L</code></b> tới tai người kỹ sư.</li>
            <li><b>Mở khóa 2 (Xác định thứ tự đến tai và lập phương trình hiệu thời gian <code>Δt</code>):</b> Vì <code>v₂ &gt; v₁</code> nên âm qua thép đến sớm hơn (<code>t₂ = L ÷ v₂</code>) và âm qua không khí đến muộn hơn (<code>t₁ = L ÷ v₁</code>), tạo nên độ trễ <code>t₁ − t₂ = Δt = 2.8 s</code>.</li>
            <li><b>Mở khóa 3 (Khai thác tỉ số vàng <code>5100 = 15 × 340</code> để giải chính xác không làm tròn):</b> Quy đồng mẫu số chung <code>5100</code> để rút thẳng chiều dài ống thép <code>L</code> bằng phép tính nguyên tuyệt đẹp.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị chuẩn SI &amp; Xác lập mô hình hai tia âm song song):</b> Toàn bộ dữ kiện đề bài đã ở hệ đơn vị chuẩn quốc tế SI <code>(m, s, m/s)</code>:</p>
          <ul>
            <li>Tốc độ truyền âm trong môi trường không khí bên ngoài ống: <code>v₁ = 340 m/s</code>.</li>
            <li>Tốc độ truyền âm dọc theo thành ống bằng thép: <code>v₂ = 5100 m/s</code> (nhận xét tỉ số: <code>v₂ ÷ v₁ = 5100 ÷ 340 = 15</code>).</li>
            <li>Khoảng thời gian chênh lệch giữa hai tiếng gõ mà người kỹ sư nghe được: <code>Δt = 2.8 s</code> (lớn hơn rất nhiều ngưỡng phân biệt hai âm rời nhau <code>1/15 s ≈ 0.067 s</code> của tai người).</li>
            <li>Gọi <code>L</code> (đơn vị <code>m</code>, <code>L &gt; 0</code>) là chiều dài thẳng của đường ống thép từ điểm búa gõ đến vị trí tai kỹ sư (quãng đường truyền một chiều của cả hai sóng âm đều bằng <code>L</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã xác lập hai sóng âm cùng xuất phát lúc <code>t = 0</code> và cùng đi quãng đường một chiều <code>L</code> với tốc độ <code>v₁ = 340 m/s</code> và <code>v₂ = 5100 m/s</code>.</p>

          <p><b>Bước 2 (Áp dụng công thức thời gian truyền sóng &amp; Lập phương trình độ trễ <code>Δt</code>):</b></p>
          <ul>
            <li>Thời gian để sóng âm truyền hết chiều dài <code>L</code> qua không khí tới tai kỹ sư là: <code>t₁ = L ÷ v₁</code>.</li>
            <li>Thời gian để sóng âm truyền hết chiều dài <code>L</code> dọc qua thành ống thép tới tai kỹ sư là: <code>t₂ = L ÷ v₂</code>.</li>
            <li>Vì <code>v₂ = 5100 m/s &gt; v₁ = 340 m/s</code> nên <code>t₂ &lt; t₁</code> (tiếng gõ đanh gọn truyền qua thép đến tai trước, tiếng gõ trầm truyền qua không khí đến tai sau một khoảng <code>Δt</code>):</li>
          </ul>
          <div class="math-block">Δt = t₁ − t₂ = ${F('L', 'v₁')} − ${F('L', 'v₂')} = L × (${F('1', 'v₁')} − ${F('1', 'v₂')})</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong phương trình chữ chính xác của phép đo chiều dài bằng độ trễ truyền âm hai môi trường: <code>L × (1/v₁ − 1/v₂) = Δt</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Quy đồng mẫu số biểu thức trong ngoặc để rút công thức tổng quát của <code>L</code> trước khi thay số:</p>
          <div class="math-block">Δt = L × ${F('v₂ − v₁', 'v₁ × v₂')} ⇒ L = Δt × ${F('v₁ × v₂', 'v₂ − v₁')}</div>
          <p>Thay các giá trị chuẩn SI <code>Δt = 2.8 s</code>, <code>v₁ = 340 m/s</code> và <code>v₂ = 5100 m/s</code> vào biểu thức, đồng thời tách nhân tử <code>5100 − 340 = 15 × 340 − 1 × 340 = 14 × 340</code> để rút gọn <code>340</code> không cần bấm số hàng triệu:</p>
          <div class="math-block">L = (2.8 s) × ${F('(340 m/s) × (5100 m/s)', '5100 m/s − 340 m/s')} = (2.8 s) × ${F('340 × 5100', '14 × 340')} m/s</div>
          <div class="math-block">L = ${F('2.8', '14')} × 5100 m = 0.2 × 5100 m = 1020 m</div>
          <p>✅ <b>Chốt Bước 3:</b> Chiều dài của đường ống dẫn bằng thép là <code>L = 1020 m</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra thứ nguyên &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại trực tiếp từng thời gian truyền sóng:</b> Thời gian âm truyền dọc ống thép dài <code>1020 m</code> là <code>t₂ = 1020 m ÷ (5100 m/s) = 0.2 s</code>; thời gian âm truyền ngoài không khí dọc theo ống là <code>t₁ = 1020 m ÷ (340 m/s) = 3.0 s</code>. Hiệu hai thời điểm nghe được là <code>Δt = 3.0 s − 0.2 s = 2.8 s</code> (khớp tuyệt đối 100% với đề bài!).</li>
            <li><b>Kiểm tra ngưỡng sinh lí tai người:</b> Độ trễ <code>2.8 s</code> lớn gấp <code>42 lần</code> ngưỡng phân giải âm thanh của tai người (<code>1/15 s</code>), khẳng định kỹ sư nghe thấy hai tiếng gõ hoàn toàn tách rời nhau.</li>
            <li><b>Kiểm tra thứ nguyên:</b> <code>[L] = [s] × ([m/s] × [m/s]) ÷ [m/s] = [s] × [m/s] = [m]</code>.</li>
          </ul>
          <p><b>Kết luận:</b> Chiều dài của đường ống thép là <code>L = 1020 m</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Sử dụng tỉ lệ nghịch giữa thời gian và tốc độ trên cùng quãng đường <code>L</code>):</b> Vì hai sóng âm đi cùng một quãng đường một chiều <code>L</code>, thời gian truyền của chúng tỉ lệ nghịch với tốc độ truyền âm: <code>t₁ ÷ t₂ = v₂ ÷ v₁</code>. Với <code>v₂ = 5100 m/s</code> và <code>v₁ = 340 m/s</code>, ta tìm ngay được tỉ số nguyên cực đẹp:</p>
          <div class="math-block">${F('t₁', 't₂')} = ${F('5100', '340')} = 15 ⇒ t₁ = 15 t₂</div>

          <p><b>Bước 2 (Giải bài toán hiệu – tỉ của Toán Tiểu học – THCS tìm thẳng <code>t₂</code> và <code>L</code>):</b> Thay <code>t₁ = 15 t₂</code> vào phương trình hiệu thời gian <code>t₁ − t₂ = 2.8 s</code>:</p>
          <div class="math-block">15 t₂ − t₂ = 2.8 s ⇔ 14 t₂ = 2.8 s ⇒ t₂ = ${F('2.8 s', '14')} = 0.2 s ⇒ L = v₂ × t₂ = (5100 m/s) × (0.2 s) = 1020 m</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho ngay kết quả <code>L = 1020 m</code> (và cho luôn cả <code>t₂ = 0.2 s</code>, <code>t₁ = 15 × 0.2 = 3.0 s</code> để tự kiểm tra!) chỉ bằng hai phép tính nhẩm lớp 6. Trong phòng thi Olympic khi hai tốc độ có ước chung lớn (như <code>340</code> với <code>5100 = 15 × 340</code>, hoặc <code>340</code> với <code>1360 = 4 × 340</code> trong nước), <b>Cách 2 (Phương pháp hiệu – tỉ thời gian)</b> giúp tránh hoàn toàn việc bấm tích <code>v₁ × v₂ = 1,734,000</code> rất dễ thiếu hoặc thừa một chữ số <code>0</code>!</p>
        `,
        finalAnswerHtml: 'Chiều dài của đường ống thép là <code>L = 1020 m</code>.',
        answerCalcHtml: '<code>v₂ ÷ v₁ = 5100 ÷ 340 = 15 ⇒ t₁ = 15 t₂</code> ⇒ <code>14 t₂ = 2.8 s ⇒ t₂ = 0.2 s</code> ⇒ <code>L = 5100 × 0.2 = 1020 m</code>.',
        answerVerifyHtml: 'Thử lại hai đường truyền độc lập trên ống dài <code>1020 m</code>: qua thành thép mất <code>t₂ = 1020 ÷ 5100 = 0.20 s</code>; qua không khí mất <code>t₁ = 1020 ÷ 340 = 3.00 s</code>; hiệu thời gian đến tai <code>3.00 − 0.20 = 2.80 s</code> (khớp tuyệt đối 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Bỏ qua thời gian âm đi trong thép &amp; Nhầm với tiếng vang khứ hồi</div>
          <ul>
            <li><b>Bẫy 1 (Coi sóng âm truyền trong thép là tức thời <code>t₂ = 0</code> giống tia chớp):</b> Tính gần đúng thô bạo <code>L = v₁ × Δt = 340 × 2.8</code>, làm hụt mất <code>68 m</code> và dẫn tới đáp số sai <code>952 m</code>.</li>
            <li><b>Bẫy 2 (Quán tính chia 2 giống bài toán tiếng vang phản xạ):</b> Không để ý tiếng búa chỉ truyền <b>một chiều</b> từ người gõ sang người nghe nên đem chia đôi kết quả <code>1020 ÷ 2</code>, dẫn tới đáp số sai <code>510 m</code>.</li>
            <li><b>Bẫy 3 (Cộng hai nghịch đảo tốc độ thay vì trừ):</b> Viết nhầm phương trình tổng thời gian <code>L(1/340 + 1/5100) = 2.8 ⇒ 16L/5100 = 2.8</code>, dẫn tới đáp số sai <code>892.5 m</code>.</li>
          </ul>
        `
      },

      exam3: {
        title: 'Đứng Giữa Hai Vách Núi Song Song Nghe Hai Tiếng Vang Kế Tiếp',
        exam: 'SJPO Singapore & AAPT Physics Bowl Prep',
        twistSummary: 'Phân biệt chính xác mốc thời gian cộng dồn ("tiếp theo sau đó thêm 0.8 giây nữa") với thời điểm tính từ gốc phát âm.',
        answerUnit: 'm',
        answerTolerance: { value: 544, relTol: 0.005, absTol: 0.5 },
        answerPlaceholder: 'Nhập khoảng cách D giữa hai vách núi (m)...',
        acceptedAnswers: ['544'],
        statementHtml: `
          <p>Một nhà địa chất đứng tại điểm <code>M</code> nằm giữa hai vách núi đá cao thẳng đứng, song song nhau và bắn một phát pháo hiệu ngắn. Đúng <code>t₁ = 1.2 giây</code> sau khi phát nổ, ông nghe thấy tiếng vang thứ nhất; <b>tiếp theo sau đó thêm <code>0.8 giây</code> nữa</b> ông nghe thấy tiếng vang thứ hai.</p>
          <p>Biết tốc độ truyền âm trong không khí là <code>v = 340 m/s</code>.</p>
          <p>Tính khoảng cách <code>D</code> giữa hai vách núi đá song song đó (theo đơn vị m).</p>
        `,
        hints: [
          'Đọc thật kỹ mốc thời gian của tiếng vang thứ hai: nó đến sau tiếng vang thứ nhất 0.8 giây, nghĩa là kể từ lúc nổ pháo hiệu đã trôi qua t₂ = 1.2 + 0.8 = 2.0 giây!',
          'Kiểm tra xem tiếng vang thứ hai có thể là âm phản xạ 2 lần liên tiếp trên cùng vách núi gần không: phản xạ 2 lần trên vách gần phải mất 2 × 1.2 = 2.4 s > 2.0 s, nên tiếng vang lúc 2.0 s chắc chắn là tiếng vang đầu tiên dội về từ vách núi xa hơn!',
          'Tính khoảng cách d₁ tới vách gần, d₂ tới vách xa rồi cộng D = d₁ + d₂.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi phát một xung âm ngắn tại điểm <code>M</code> nằm giữa hai vách núi song song (như đặt một ngọn nến giữa hai gương phẳng song song!), sóng âm tỏa ra cả hai phía và phản xạ qua lại tạo thành một <b>chuỗi vô hạn các tiếng vang</b>! Bài toán này chứa hai tầng thử thách tư duy Olympic: tầng thứ nhất là ngôn ngữ mốc thời gian cộng dồn (<i>"tiếp theo sau đó thêm <code>0.8 giây</code> nữa"</i> tức là <code>t₂ = 1.2 + 0.8 = 2.0 s</code> tính từ gốc nổ pháo, không phải <code>0.8 s</code>!); tầng thứ hai sâu sắc hơn nhiều là phải <b>chứng minh loại trừ</b> khả năng tiếng vang thứ hai là âm phản xạ 2 lần từ vách núi gần trước khi khẳng định nó đến từ vách núi xa!</p>
          <ol>
            <li><b>Mở khóa 1 (Chuẩn hóa mọi sự kiện về trục thời gian tuyệt đối gốc <code>t = 0</code>):</b> Ghi nhận tiếng vang 1 đến lúc <code>t₁ = 1.2 s</code> và tiếng vang 2 đến lúc <code>t₂ = 1.2 + 0.8 = 2.0 s</code> kể từ lúc nổ pháo hiệu.</li>
            <li><b>Mở khóa 2 (Kiểm định bậc phản xạ của tiếng vang lúc <code>t₂ = 2.0 s</code>):</b> Mọi sóng phản xạ bậc hai (dội 2 lần từ vách gần hoặc dội chéo qua hai vách) đều cần thời gian tối thiểu <code>≥ 2 t₁ = 2.4 s &gt; 2.0 s</code>, do đó tiếng vang lúc <code>2.0 s</code> chắc chắn 100% là phản xạ bậc nhất từ vách núi đối diện!</li>
            <li><b>Mở khóa 3 (Cộng hai khoảng cách khứ hồi về hai phía của điểm đứng <code>M</code>):</b> Tính <code>d₁ = v t₁ ÷ 2</code> và <code>d₂ = v t₂ ÷ 2</code> rồi cộng <code>D = d₁ + d₂</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị chuẩn SI &amp; Quy đổi mốc thời gian tuyệt đối):</b> Tất cả thông số đã cho trong hệ chuẩn SI <code>(m, s, m/s)</code>; chọn gốc thời gian <code>t = 0</code> đúng vào thời điểm phát pháo hiệu nổ tại điểm <code>M</code>:</p>
          <ul>
            <li>Tốc độ truyền âm trong không khí: <code>v = 340 m/s</code>.</li>
            <li>Gọi hai vách núi song song là vách <code>(1)</code> (gần <code>M</code> hơn, cách <code>M</code> khoảng <code>d₁</code>) và vách <code>(2)</code> (xa <code>M</code> hơn, cách <code>M</code> khoảng <code>d₂</code>, với <code>0 &lt; d₁ ≤ d₂</code>). Vì <code>M</code> nằm giữa hai vách núi song song nên khoảng cách giữa hai vách núi là <code>D = d₁ + d₂</code>.</li>
            <li>Thời điểm nghe tiếng vang thứ nhất (từ vách gần <code>(1)</code> dội về): <code>t₁ = 1.2 s</code>.</li>
            <li>Thời điểm nghe tiếng vang thứ hai ("tiếp theo sau đó thêm <code>Δt₁₂ = 0.8 s</code> nữa" kể từ tiếng vang thứ nhất):</li>
          </ul>
          <div class="math-block">t₂ = t₁ + Δt₁₂ = 1.2 s + 0.8 s = 2.0 s</div>
          <p>✅ <b>Chốt Bước 1:</b> Trên trục thời gian gốc <code>t = 0</code>, hai tiếng vang đầu tiên đến tai nhà địa chất tại <code>t₁ = 1.2 s</code> và <code>t₂ = 2.0 s</code>.</p>

          <p><b>Bước 2 (Biện luận loại trừ phản xạ lặp &amp; Lập hệ phương trình khứ hồi hai phía):</b></p>
          <ul>
            <li><b>Kiểm định bản chất vật lí của tiếng vang thứ hai:</b> Sóng âm từ <code>M</code> sang vách <code>(1)</code> rồi về <code>M</code> mất <code>t₁ = 1.2 s</code>. Nếu sóng này vượt qua <code>M</code> để phản xạ tiếp trên vách <code>(2)</code> rồi mới quay lại <code>M</code> (phản xạ kép qua hai vách, quãng đường <code>2d₁ + 2d₂</code>), nó phải đến vào lúc <code>t<sub>kép</sub> = t₁ + t<sub>vách 2</sub> ≥ 1.2 + 1.2 = 2.4 s</code> (và nếu có chướng ngại phản xạ lại vách <code>(1)</code> lần hai cũng mất <code>2t₁ = 2.4 s</code>). Vì <code>t₂ = 2.0 s &lt; 2.4 s</code>, tiếng vang ở <code>t₂ = 2.0 s</code> <b>chắc chắn là tiếng vang phản xạ lần đầu tiên trực tiếp từ vách núi xa <code>(2)</code></b>!</li>
            <li>Áp dụng công thức quãng đường khứ hồi vuông góc với từng mặt phẳng vách núi đứng yên:</li>
          </ul>
          <div class="math-block">2 d₁ = v × t₁ ⇒ d₁ = ${F('v × t₁', '2')}; &nbsp; 2 d₂ = v × t₂ ⇒ d₂ = ${F('v × t₂', '2')}</div>
          <div class="math-block">D = d₁ + d₂ = ${F('v × t₁', '2')} + ${F('v × t₂', '2')}</div>
          <p>✅ <b>Chốt Bước 2:</b> Đã chứng minh chặt chẽ nghiệm duy nhất và lập xong hệ thức chữ tính khoảng cách tới từng vách núi <code>d₁, d₂</code> cùng tổng khoảng cách <code>D</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Thay <code>v = 340 m/s</code>, <code>t₁ = 1.2 s</code> và <code>t₂ = 2.0 s</code> để tính tường minh khoảng cách từ nhà địa chất tới từng vách núi:</p>
          <div class="math-block">d₁ = ${F('(340 m/s) × (1.2 s)', '2')} = ${F('408 m', '2')} = 204 m</div>
          <div class="math-block">d₂ = ${F('(340 m/s) × (2.0 s)', '2')} = ${F('680 m', '2')} = 340 m</div>
          <p>Cộng hai khoảng cách vuông góc về hai phía của điểm <code>M</code> để thu được bề rộng hẻm núi <code>D</code>:</p>
          <div class="math-block">D = d₁ + d₂ = 204 m + 340 m = 544 m</div>
          <p>✅ <b>Chốt Bước 3:</b> Khoảng cách giữa hai vách núi đá song song là <code>D = 544 m</code>.</p>

          <p><b>Bước 4 (Thử lại toàn bộ phổ tiếng vang vào đề gốc, Kiểm tra thứ nguyên &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại phổ thời gian các tiếng vang đầu tiên tại điểm <code>M</code> (cách vách trái <code>204 m</code>, cách vách phải <code>340 m</code>):</b>
              (1) Nhánh trái đi <code>M → Vách 1 → M</code> (<code>408 m</code>) đến tai lúc <code>408 ÷ 340 = 1.2 s</code>;
              (2) Nhánh phải đi <code>M → Vách 2 → M</code> (<code>680 m</code>) đến tai lúc <code>680 ÷ 340 = 2.0 s</code> (trễ hơn tiếng vang đầu đúng <code>2.0 − 1.2 = 0.8 s</code>!);
              (3) Cả hai nhánh tiếp tục đi sang vách đối diện rồi quay về <code>M</code> (quãng đường <code>2D = 1088 m</code>) cùng chập đôi thành tiếng vang thứ ba đúng lúc <code>1088 ÷ 340 = 3.2 s</code> (<code>&gt; 2.0 s</code>)! Mọi mốc thời gian khớp hoàn hảo 100%!</li>
            <li><b>Kiểm tra thứ nguyên:</b> <code>[D] = [m/s] × [s] = [m]</code>.</li>
          </ul>
          <p><b>Kết luận:</b> Khoảng cách giữa hai vách núi đá song song là <code>D = 544 m</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tư duy gộp tổng hành trình hai mặt sóng đối diện thành một vòng khép kín <code>2D</code>):</b> Khi pháo hiệu nổ tại <code>M</code>, mặt sóng cầu tách thành tia âm sang trái (đi đoạn <code>2d₁</code> về <code>M</code> trong <code>t₁ = 1.2 s</code>) và tia âm sang phải (đi đoạn <code>2d₂</code> về <code>M</code> trong <code>t₂ = 1.2 + 0.8 = 2.0 s</code>). Không cần tính lẻ <code>d₁</code> và <code>d₂</code>, ta nhận thấy tổng quãng đường hai tia âm đã đi chính bằng hai lần khoảng cách giữa hai vách núi: <code>S<sub>tổng</sub> = 2d₁ + 2d₂ = 2(d₁ + d₂) = 2D</code>!</p>

          <p><b>Bước 2 (Rút thẳng công thức gộp một dòng và thay số):</b> Vì hai tia âm truyền trong cùng môi trường không khí có tốc độ <code>v = 340 m/s</code>, tổng quãng đường <code>2D</code> bằng <code>v × (t₁ + t₂)</code>:</p>
          <div class="math-block">2D = v × (t₁ + t₂) ⇒ D = ${F('v', '2')} × (t₁ + t₂) = ${F('340 m/s', '2')} × (1.2 s + 2.0 s) = (170 m/s) × (3.2 s) = 544 m</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 rút ngắn ba phép nhân chia riêng lẻ thành một tích duy nhất <code>170 × 3.2 = 544 m</code>, đặc biệt hữu ích khi <code>t₁, t₂</code> là các số lẻ thập phân (ví dụ <code>1.35 s</code> và <code>1.85 s</code> có tổng chẵn <code>3.20 s</code>!). Tuy nhiên, ở các đề thi Olympic nâng cao (như SJPO hay đề Chuyên KHTN) khi đề hỏi <i>"Tìm tất cả các giá trị có thể của <code>D</code>"</i> với <code>t₂ ≥ 2 t₁</code> (lúc đó tiếng vang thứ hai có thể là tiếng vang kép <code>2D = v t₂</code> nếu người đứng chính giữa hai vách!), việc biện luận chặt chẽ như Bước 2 của <b>Cách 1</b> giúp học sinh không bao giờ sót nghiệm hay thừa nghiệm!</p>
        `,
        finalAnswerHtml: 'Khoảng cách giữa hai vách núi song song là <code>D = 544 m</code> (tiếng vang thứ ba sẽ đến chập đôi đúng lúc <code>t₃ = 3.2 giây</code>!).',
        answerCalcHtml: '<code>t₁ = 1.2 s</code>, <code>t₂ = 1.2 + 0.8 = 2.0 s</code> ⇒ <code>d₁ = 340 × 1.2 ÷ 2 = 204 m</code>, <code>d₂ = 340 × 2.0 ÷ 2 = 340 m</code> ⇒ <code>D = 204 + 340 = 544 m</code>.',
        answerVerifyHtml: 'Kiểm chứng ngược từ <code>d₁ = 204 m</code> và <code>d₂ = 340 m</code> (tổng <code>D = 544 m</code>): tiếng vang vách 1 về lúc <code>2 × 204 ÷ 340 = 1.2 s</code>; tiếng vang vách 2 về lúc <code>2 × 340 ÷ 340 = 2.0 s</code> (sau tiếng vang đầu <code>0.8 s</code>); tiếng vang bậc 2 sớm nhất lúc <code>3.2 s &gt; 2.0 s</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhầm khoảng cách thời gian Δt₁₂ = 0.8 s thành thời điểm t₂</div>
          <ul>
            <li><b>Bẫy 1 (Thay thẳng <code>t₂ = 0.8 s</code> mà quên cộng vào <code>t₁ = 1.2 s</code>):</b> Đọc lướt chữ <i>"sau đó thêm 0.8 giây nữa"</i> nên tính <code>d₂ = 340 × 0.8 ÷ 2 = 136 m</code> rồi cộng <code>204 + 136</code>, dẫn tới đáp số sai <code>340 m</code> (mâu thuẫn ngay vì tiếng vang thứ hai lại có thời gian đi ngắn hơn tiếng vang thứ nhất!).</li>
            <li><b>Bẫy 2 (Quên chia 2 cho đường đi khứ hồi của tiếng vang):</b> Tính đúng <code>t₁ + t₂ = 3.2 s</code> nhưng nhân thẳng <code>340 × 3.2</code> quên chia đôi, dẫn tới đáp số sai <code>1088 m</code>.</li>
            <li><b>Bẫy 3 (Lấy hiệu <code>d₂ − d₁</code> thay vì tổng <code>d₁ + d₂</code>):</b> Vẽ sai vị trí nhà địa chất nằm ở bên ngoài hai vách núi thay vì nằm <i>giữa</i> hai vách núi, lấy <code>340 − 204</code> dẫn tới đáp số sai <code>136 m</code>.</li>
          </ul>
        `
      },

      exam4: {
        title: 'Đầu Máy Xe Lửa Đang Chạy Kéo Còi Trước Vách Núi — Tiếng Vang Trên Nguồn Chuyển Động',
        exam: 'Đề Thi HSG Vật Lí THCS & Tuyển Sinh Vào 10 Chuyên',
        twistSummary: 'Nguồn phát đồng thời là máy thu đang tiến về phía vách phản xạ nên quãng đường sóng đi vào dài hơn quãng đường sóng dội ra!',
        answerUnit: 'm',
        answerTolerance: { value: 640, relTol: 0.005, absTol: 0.5 },
        answerPlaceholder: 'Nhập khoảng cách tới vách núi LÚC NGHE tiếng vang...',
        acceptedAnswers: ['640'],
        statementHtml: `
          <p>Một đoàn tàu chạy thẳng đều trên đường ray với tốc độ <code>u = 72 km/h</code> hướng thẳng về phía một vách núi đá dựng đứng phía trước cửa hầm. Khi đầu tàu đi qua cột mốc <code>A</code>, người lái tàu kéo một tiếng còi ngắn và đúng <code>Δt = 4.0 giây</code> sau thì người lái tàu nghe thấy tiếng còi vang lại từ vách núi.</p>
          <p>Biết tốc độ truyền âm trong không khí là <code>v = 340 m/s</code> (gió lặng).</p>
          <p>Tính khoảng cách <code>L₁</code> từ đầu tàu đến vách núi <b>ngay tại thời điểm người lái tàu nghe thấy tiếng vang</b> (theo đơn vị m).</p>
        `,
        hints: [
          'Đổi tốc độ đoàn tàu u = 72 km/h ra m/s (u = 20 m/s) và tính quãng đường s<sub>tàu</sub> mà đầu tàu đã tiến thêm về phía vách núi trong Δt = 4.0 s.',
          'Vẽ sơ đồ đoạn thẳng: gọi A là vị trí kéo còi, B là vị trí nghe tiếng vang (cách A đoạn s<sub>tàu</sub> = 80 m), H là chân vách núi. Đề hỏi đoạn BH = L₁ (không phải AH = L₀!).',
          'Trong Δt = 4.0 s, sóng âm đi từ A tới H rồi dội ngược từ H về B, nên tổng quãng đường âm đi là AH + HB = (L₁ + s<sub>tàu</sub>) + L₁ = v × Δt.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi đầu máy xe lửa đang lao nhanh về phía vách núi với tốc độ <code>u = 72 km/h = 20 m/s</code>, công thức Sonar đứng yên <code>2L = v × Δt</code> <b>hoàn toàn phá sản</b>! Vì sao? Vì sau khi phát tiếng còi ở cột mốc <code>A</code>, sóng âm độc lập tách khỏi đầu tàu chạy tới vách núi <code>H</code>, nhưng trong lúc sóng âm đang đi và dội về thì bản thân người lái tàu không đứng chờ ở <code>A</code> mà đã chạy tiến lên điểm <code>B</code> để "đón đầu" sóng phản xạ! Do đó lượt đi của âm (<code>AH</code>) dài hơn lượt về của âm (<code>HB</code>) đúng một đoạn bằng quãng đường tàu chạy <code>AB</code>. Đặc biệt, đề thi Chuyên rất hay hỏi <b>khoảng cách lúc nghe thấy tiếng vang (<code>HB = L₁</code>)</b> để bẫy những thí sinh đặt ẩn <code>x = AH</code> (lúc kéo còi) giải xong quên trừ đoạn tàu đã tiến!</p>
          <ol>
            <li><b>Mở khóa 1 (Đổi tốc độ tàu sang chuẩn SI &amp; vẽ trục 3 điểm <code>A – B – H</code>):</b> Đổi <code>u = 72 ÷ 3.6 = 20 m/s</code>; vẽ rõ thứ tự thẳng hàng <code>A</code> (kéo còi) → <code>B</code> (nghe vang) → <code>H</code> (vách núi) và đặt trực tiếp ẩn cần tìm là <code>L₁ = BH</code> để không bao giờ trả lời nhầm mốc!</li>
            <li><b>Mở khóa 2 (Khép kín quan hệ hình học giữa đường đi của âm và đường đi của tàu):</b> Trong cùng thời gian <code>Δt = 4.0 s</code>, tàu đi đoạn <code>AB = u Δt</code> còn âm đi tổng hai đoạn <code>AH + HB = (AB + BH) + BH = u Δt + 2 L₁ = v Δt</code>.</li>
            <li><b>Mở khóa 3 (Giải tìm <code>L₁</code> và kiểm chứng chéo cả thời điểm sóng chạm vách núi):</b> Rút <code>L₁ = (v − u)Δt ÷ 2</code> và thử lại từng phân số thời gian đi – về của xung âm.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn SI &amp; Dựng sơ đồ hình học 3 điểm mốc):</b> Ta quy đổi toàn bộ tốc độ, thời gian và chiều dài về hệ chuẩn SI <code>(m, s, m/s)</code>:</p>
          <ul>
            <li>Tốc độ của đoàn tàu hướng thẳng về phía vách núi: <code>u = 72 km/h = (72 ÷ 3.6) m/s = 20 m/s</code>.</li>
            <li>Tốc độ truyền âm trong không khí (gió lặng, không phụ thuộc vào tốc độ nguồn phát <code>u</code>!): <code>v = 340 m/s</code> (<code>v &gt; u</code>).</li>
            <li>Khoảng thời gian từ lúc kéo còi đến lúc người lái tàu nghe thấy tiếng vang: <code>Δt = 4.0 s</code>.</li>
            <li><b>Sơ đồ điểm mốc trên đường ray:</b> Gọi <code>A</code> là vị trí đầu tàu lúc bắt đầu kéo còi (<code>t = 0</code>), <code>H</code> là vị trí chân vách núi phía trước, và <code>B</code> là vị trí đầu tàu ngay lúc người lái tàu nghe thấy tiếng vang (<code>t = Δt = 4.0 s</code>). Vì tàu tiến về phía vách núi và chưa đâm vào vách núi nên điểm <code>B</code> nằm trên đoạn thẳng <code>AH</code> (<code>AH = AB + BH</code>). Đặt trực tiếp khoảng cách cần tìm lúc nghe tiếng vang là <code>L₁ = BH</code> (<code>m</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã đổi chuẩn <code>u = 20 m/s</code> và đặt trực tiếp ẩn đích <code>L₁ = BH</code> trên trục thẳng hàng <code>A – B – H</code> (với khoảng cách lúc kéo còi là <code>L₀ = AH = AB + L₁</code>).</p>

          <p><b>Bước 2 (Áp dụng phương trình quãng đường đồng thời cho đoàn tàu và sóng âm):</b> Xét trong cùng khoảng thời gian <code>Δt = 4.0 s</code> kể từ lúc phát tiếng còi tại <code>A</code> đến lúc âm phản xạ gặp lại đầu tàu tại <code>B</code>:</p>
          <ul>
            <li>Đoàn tàu chuyển động thẳng đều từ <code>A</code> đến <code>B</code> đi được quãng đường: <code>s<sub>tàu</sub> = AB = u × Δt</code>. Suy ra khoảng cách từ chỗ kéo còi <code>A</code> tới vách núi <code>H</code> là <code>AH = AB + BH = u × Δt + L₁</code>.</li>
            <li>Xung âm thanh truyền thẳng đều trong không khí từ <code>A</code> tới đập vào vách núi <code>H</code> (quãng đường <code>AH</code>), rồi lập tức phản xạ truyền ngược từ <code>H</code> về gặp đầu tàu tại <code>B</code> (quãng đường <code>HB = L₁</code>). Tổng quãng đường sóng âm đã đi trong thời gian <code>Δt</code> là <code>s<sub>âm</sub> = v × Δt</code>:</li>
          </ul>
          <div class="math-block">AH + HB = s<sub>âm</sub> ⇔ (u × Δt + L₁) + L₁ = v × Δt</div>
          <div class="math-block">2 L₁ + u × Δt = v × Δt</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong phương trình hình học – động học chính xác: tổng hai lần khoảng cách lúc nghe (<code>2 L₁</code>) cộng quãng đường tàu chạy (<code>u Δt</code>) bằng tổng quãng đường âm truyền (<code>v Δt</code>).</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Chuyển hạng tử <code>u × Δt</code> sang vế phải, đặt nhân tử chung <code>Δt</code> rồi chia cả hai vế cho <code>2</code>:</p>
          <div class="math-block">2 L₁ = v × Δt − u × Δt = (v − u) × Δt ⇒ L₁ = ${F('(v − u) × Δt', '2')}</div>
          <p>Tính tường minh các quãng đường thành phần và thay số chuẩn SI vào công thức:</p>
          <div class="math-block">s<sub>tàu</sub> = (20 m/s) × (4.0 s) = 80 m; &nbsp; s<sub>âm</sub> = (340 m/s) × (4.0 s) = 1360 m</div>
          <div class="math-block">L₁ = ${F('1360 m − 80 m', '2')} = ${F('1280 m', '2')} = 640 m</div>
          <p>(Từ đây cũng suy ra ngay khoảng cách lúc bắt đầu kéo còi tại cột mốc <code>A</code> là <code>L₀ = AH = L₁ + s<sub>tàu</sub> = 640 m + 80 m = 720 m</code>).</p>
          <p>✅ <b>Chốt Bước 3:</b> Ngay tại thời điểm người lái tàu nghe thấy tiếng vang, đầu tàu cách vách núi một khoảng <code>L₁ = 640 m</code>.</p>

          <p><b>Bước 4 (Thử lại từng chặng thời gian vào đề gốc, Kiểm tra thứ nguyên &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại hành trình chi tiết theo phân số chính xác:</b> Lúc kéo còi tàu cách vách núi <code>L₀ = 720 m</code>, nên sóng âm bay tới đập vào vách núi tại thời điểm <code>t<sub>chạm</sub> = 720 m ÷ (340 m/s) = 36/17 s</code>. Sau đó sóng phản xạ bay ngược từ vách núi ra đoạn <code>L₁ = 640 m</code> hết thời gian <code>t<sub>dội</sub> = 640 m ÷ (340 m/s) = 32/17 s</code>. Tổng thời gian âm bay là <code>36/17 + 32/17 = 68/17 = 4.0 s</code>! Trong đúng <code>4.0 s</code> đó, đầu tàu chạy từ mốc <code>720 m</code> tiến vào <code>20 × 4.0 = 80 m</code> nên có mặt đúng ở mốc <code>720 − 80 = 640 m</code> để đón tiếng vang — khớp tuyệt đối 100%!</li>
            <li><b>Kiểm tra giới hạn vật lí:</b> Khi tàu đứng yên (<code>u = 0</code>), công thức <code>L₁ = (v − u)Δt ÷ 2</code> quay về đúng công thức Sonar tĩnh <code>v Δt ÷ 2</code>; ngoài ra với <code>L₁ = 640 m</code> và <code>u = 20 m/s</code>, người lái tàu còn tới <code>640 ÷ 20 = 32 giây</code> nữa mới tới cửa hầm (an toàn và thực tế!).</li>
            <li><b>Kiểm tra thứ nguyên:</b> <code>[L₁] = ([m/s] − [m/s]) × [s] = [m]</code>.</li>
          </ul>
          <p><b>Kết luận:</b> Khoảng cách từ đầu tàu đến vách núi ngay tại thời điểm người lái tàu nghe thấy tiếng vang là <code>L₁ = 640 m</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp "Đoàn tàu ảnh âm học" đối xứng qua vách núi phẳng):</b> Tương tự gương phẳng trong quang học, vách núi phẳng thẳng đứng <code>H</code> đóng vai trò một <b>gương phẳng âm học</b>! Sóng âm phát ra từ đầu tàu <code>A</code> (cách vách núi <code>L₀</code>) đập vào vách núi rồi phản xạ về gặp tàu thật tại <code>B</code> có thời gian truyền giống hệt một xung âm ảo phát ra lúc <code>t = 0</code> từ "đầu tàu ảnh <code>A'</code>" nằm đối xứng với <code>A</code> ở phía sau vách núi (<code>HA' = HA = L₀</code>, tức ban đầu cách <code>A</code> một khoảng <code>AA' = 2 L₀</code>) truyền thẳng một chiều về phía <code>A</code> với tốc độ <code>v = 340 m/s</code>!</p>

          <p><b>Bước 2 (Đưa về bài toán hai vật chuyển động ngược chiều gặp nhau trên đoạn <code>2 L₀</code>):</b> Lúc <code>t = 0</code>, đầu tàu thật ở <code>A</code> chạy sang phải với <code>u = 20 m/s</code> và xung âm ảnh ở <code>A'</code> (cách <code>2 L₀</code>) chạy ngược sang trái với <code>v = 340 m/s</code>. Chúng gặp nhau tại <code>B</code> sau <code>Δt = 4.0 s</code> nên:</p>
          <div class="math-block">2 L₀ = (v + u) × Δt ⇒ L₀ = ${F('(340 + 20) × 4.0', '2')} = 720 m ⇒ L₁ = L₀ − u Δt = 720 − 20 × 4.0 = 640 m</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cả hai cách đều hội tụ về cặp đáp số đối ngẫu cực đẹp: <b>khoảng cách lúc phát <code>L₀ = (v + u)Δt ÷ 2 = 720 m</code></b> và <b>khoảng cách lúc thu <code>L₁ = (v − u)Δt ÷ 2 = 640 m</code></b>! Trong các bài toán Olympic nâng cao khi đoàn tàu kéo một hồi còi dài <code>τ₀ = 2 s</code> hoặc phát các hồi còi định kỳ cách nhau <code>T₀</code> để hỏi <i>"Người lái tàu nghe thấy hồi còi vang kéo dài bao lâu?"</i> (hiệu ứng Doppler thời gian!), tư duy <b>ảnh đối xứng qua vách phản xạ của Cách 2</b> giúp giải ra ngay trong 2 dòng mà không bao giờ bị rối hình!</p>
        `,
        finalAnswerHtml: 'Tại thời điểm nghe thấy tiếng vang, đầu tàu cách vách núi <code>L₁ = 640 m</code> (lúc kéo còi cách <code>720 m</code>).',
        answerCalcHtml: '<code>u = 72 ÷ 3.6 = 20 m/s</code> ⇒ <code>s<sub>tàu</sub> = 20 × 4.0 = 80 m</code>, <code>s<sub>âm</sub> = 340 × 4.0 = 1360 m</code> ⇒ <code>L₁ = (1360 − 80) ÷ 2 = 640 m</code>.',
        answerVerifyHtml: 'Kiểm chứng từng chặng: lúc phát còi cách vách <code>L₀ = 640 + 80 = 720 m</code>; thời gian âm đi vào vách <code>720 ÷ 340 = 36/17 s</code>, thời gian âm dội ra điểm gặp <code>640 ÷ 340 = 32/17 s</code>; tổng <code>(36 + 32) ÷ 17 = 4.0 s</code> đúng bằng thời gian tàu đi đoạn <code>80 m</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Trả lời nhầm khoảng cách lúc kéo còi L₀ = 720 m</div>
          <ul>
            <li><b>Bẫy 1 (Trả lời nhầm khoảng cách lúc bắt đầu kéo còi <code>L₀</code> thay vì lúc nghe thấy tiếng vang <code>L₁</code>):</b> Đặt ẩn <code>x = AH</code> (khoảng cách lúc kéo còi), giải đúng <code>2x − 80 = 1360 ⇒ x = 720 m</code> rồi mừng quá điền luôn đáp số sai <code>720 m</code> (quên trừ <code>80 m</code> tàu đã tiến thêm!).</li>
            <li><b>Bẫy 2 (Quên mất đoàn tàu đang chuyển động, dùng công thức tàu đứng yên):</b> Lấy thẳng <code>340 × 4.0 ÷ 2</code>, dẫn tới đáp số sai trung bình cộng <code>680 m</code>.</li>
            <li><b>Bẫy 3 (Quên đổi tốc độ đoàn tàu <code>72 km/h</code> sang <code>20 m/s</code>):</b> Thay thẳng con số <code>u = 72</code> vào công thức <code>(340 − 72) × 4.0 ÷ 2</code>, dẫn tới đáp số sai <code>536 m</code>.</li>
          </ul>
        `
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 106 — ĐỘ CHIA NHỎ NHẤT & ĐỌC ĐỒ THỊ THỰC NGHIỆM
       ====================================================================== */
    {
      id: 106,
      grade: 1,
      domain: 'exp',
      curriculumRank: 6,
      traditions: ['uk_eu', 'asia'],
      topic: 'Chuyên đề 106: Kỹ năng đo lường, Độ chia nhỏ nhất, Thước du xích & Đồ thị thực nghiệm',
      shortTitle: 'Độ Chia Nhỏ Nhất & Đọc Đồ Thị Thực Nghiệm',
      title: 'Phương Pháp Đo Gộp Nhiều Viên Bi Vượt Ngưỡng Độ Chia Nhỏ Nhất Bình Chia Độ',
      exam: 'BPhO Experimental Junior & KHTN 6 Thực Nghiệm',
      stars: 2,
      vizId: 'phys_106_measure',
      vizTitle: 'Phòng Thực Hành Bình Chia Độ, Thước Kẹp Du Xích & Đồ Thị Thực Nghiệm',
      vizGuideHtml: 'Kéo thanh trượt số viên bi thả vào bình chia độ để quan sát vạch mặt khum nước dâng lên và cách giảm sai số dụng cụ nhờ đo gộp <code>N</code> vật giống nhau.',
      answerUnit: 'cm³',
      answerTolerance: { value: 1.5, relTol: 0.005, absTol: 0.01 },
      answerPlaceholder: 'Nhập thể tích trung bình 1 viên bi (cm³)...',
      acceptedAnswers: ['1.5', '3/2'],
      statementHtml: `
        <p>Trong bài thực hành đo thể tích vật rắn nhỏ, một bình chia độ hình trụ có giới hạn đo <code>100 cm³</code>; khoảng cách giữa vạch ghi số <code>20 cm³</code> và vạch ghi số <code>40 cm³</code> được chia đều thành <code>10 khoảng</code> nhỏ bằng nhau. Ban đầu học sinh đổ nước vào bình sao cho đáy mặt khum của nước nằm đúng ngang vạch <code>44 cm³</code>.</p>
        <p>Vì thể tích một viên bi thép nhỏ hơn cả độ chia nhỏ nhất của bình, học sinh thả nhẹ liên tiếp <code>N = 20 viên bi thép</code> giống hệt nhau chìm hoàn toàn vào bình (không có bọt khí bám vào bi và nước không tràn ra ngoài). Khi ổn định, đáy mặt khum của nước nằm đúng ngang <b>vạch chia nhỏ thứ 7 tính từ vạch <code>60 cm³</code> đếm lên phía vạch <code>80 cm³</code></b>.</p>
        <p>Tính thể tích trung bình <code>V₁</code> của một viên bi thép (theo đơn vị cm³).</p>
      `,
      hints: [
        'Trước hết hãy tìm Độ chia nhỏ nhất (ĐCNN) của bình chia độ: lấy hiệu hai số ghi (40 − 20) chia cho số KHOẢNG chia ở giữa (10 khoảng).',
        'Từ ĐCNN tìm được, tính thể tích V<sub>sau</sub> ứng với vạch nhỏ thứ 7 nằm phía trên mốc 60 cm³.',
        'Lấy tổng thể tích nước dâng ΔV = V<sub>sau</sub> − 44 chia cho N = 20 viên bi để được thể tích 1 viên bi.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Mọi dụng cụ đo tương tự (analog) trong phòng thí nghiệm đều bị chặn dưới bởi <b>Độ chia nhỏ nhất (ĐCNN)</b> — giá trị ứng với một khoảng chia bé nhất giữa hai vạch khắc liên tiếp. Nếu thả lẻ <i>một viên bi thép</i> có thể tích <code>1.5 cm³</code> vào bình chia độ có <code>ĐCNN = 2 cm³</code>, mực nước thậm chí chưa dâng nổi một khoảng chia nhỏ và mắt thường hoàn toàn bất lực! Kỹ thuật thực nghiệm kinh điển của Olympic Khoa học Trẻ là <b>phương pháp đo gộp <code>N</code> mẫu đồng nhất</b> (giống đo bề dày 1 tờ giấy bằng cách kẹp 200 tờ): khuếch đại độ dâng thể tích lên <code>N = 20 lần</code> để vượt xa ĐCNN, đồng thời ép sai số đọc vạch của dụng cụ trên mỗi viên bi giảm đi <code>20 lần</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Xác định chính xác ĐCNN từ số KHOẢNG chia giữa hai mốc ghi số):</b> Lấy hiệu hai giá trị số <code>(40 − 20) cm³</code> chia cho số <i>khoảng chia đều</i> ở giữa chúng (<code>10 khoảng</code>, tuyệt đối không nhầm với <code>9 vạch khắc</code> ở giữa!) để tìm <code>ĐCNN = 2 cm³</code>.</li>
          <li><b>Mở khóa 2 (Đọc chuẩn thể tích mặt khum nước <code>V<sub>sau</sub></code> sau khi thả 20 viên bi):</b> Cộng từ vạch mốc <code>60 cm³</code> lên thêm <code>7 khoảng chia nhỏ</code> với giá trị mỗi khoảng vừa tìm được (<code>7 × 2 = 14 cm³</code>).</li>
          <li><b>Mở khóa 3 (Trừ thể tích nước ban đầu &amp; chia trung bình gộp cho <code>N = 20</code> viên):</b> Áp dụng nguyên lý dời chỗ chất lỏng cho vật đặc không thấm nước và không bám bọt khí: <code>V₁ = (V<sub>sau</sub> − V<sub>đầu</sub>) ÷ N</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy trình thực nghiệm chuẩn ★',
          title: 'Xác định ĐCNN bình chia độ, đọc đáy mặt khum lõm và tính trung bình gộp N = 20 mẫu',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị &amp; Quy chuẩn đọc mặt khum chất lỏng):</b> Toàn bộ phép đo thể tích sử dụng đơn vị thực nghiệm chuẩn <code>cm³</code> (đối chiếu SI: <code>1 cm³ = 1 mL = 10⁻⁶ m³</code>):</p>
            <ul>
              <li>Giới hạn đo (GHĐ) của bình chia độ hình trụ: <code>V<sub>max</sub> = 100 cm³</code>.</li>
              <li>Cấu tạo thang chia: giữa hai vạch ghi số <code>G₁ = 20 cm³</code> và <code>G₂ = 40 cm³</code> được chia đều thành <code>n<sub>khoảng</sub> = 10 khoảng</code> nhỏ bằng nhau.</li>
              <li>Thể tích nước ban đầu (đọc theo phương ngang đi qua <b>đáy thấp nhất của mặt khum lõm</b> do hiện tượng mao dẫn dính ướt của nước trên thành thủy tinh): <code>V<sub>đầu</sub> = 44 cm³</code>.</li>
              <li>Số lượng viên bi thép đặc giống hệt nhau thả chìm hoàn toàn (không bám bọt khí, nước không tràn quá vạch <code>100 cm³</code>): <code>N = 20 viên</code>.</li>
              <li>Vị trí đáy mặt khum lúc sau: nằm đúng ngang vạch chia nhỏ thứ <code>k = 7</code> đếm từ mốc <code>V<sub>mốc</sub> = 60 cm³</code> đi lên phía mốc <code>80 cm³</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Đã xác lập đầy đủ thông số thang chia bình (<code>10 khoảng</code> trên <code>20 cm³</code>), mốc đầu <code>V<sub>đầu</sub> = 44 cm³</code> và điều kiện chìm hoàn toàn của <code>N = 20</code> viên bi.</p>

            <p><b>Bước 2 (Thiết lập công thức Độ chia nhỏ nhất, Công thức đọc thang đo &amp; Bảo toàn thể tích):</b></p>
            <ul>
              <li><b>Độ chia nhỏ nhất (ĐCNN):</b> Trên thang đo chia đều, giá trị thể tích ứng với 1 khoảng chia nhỏ giữa hai vạch khắc liên tiếp được tính bằng hiệu hai mốc số chia cho số khoảng chia nằm giữa hai mốc đó:</li>
            </ul>
            <div class="math-block">ĐCNN = ${F('G₂ − G₁', 'n<sub>khoảng</sub>')}</div>
            <ul>
              <li><b>Thể tích đọc tại vạch nhỏ thứ <code>k</code> trên mốc <code>V<sub>mốc</sub></code>:</b> <code>V<sub>sau</sub> = V<sub>mốc</sub> + k × ĐCNN</code>.</li>
              <li><b>Nguyên lý dời chỗ chất lỏng không nén được:</b> Khi thả chìm hoàn toàn <code>N</code> viên bi thép đặc (không hòa tan, không thấm nước, không bọt khí), tổng thể tích hỗn hợp dưới mặt thoáng bằng tổng thể tích nước ban đầu và tổng thể tích của <code>N</code> viên bi:</li>
            </ul>
            <div class="math-block">V<sub>sau</sub> = V<sub>đầu</sub> + N × V₁ ⇒ ΔV = V<sub>sau</sub> − V<sub>đầu</sub> = N × V₁ ⇒ V₁ = ${F('V<sub>sau</sub> − V<sub>đầu</sub>', 'N')}</div>
            <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong chuỗi 3 công thức thực nghiệm liên hoàn từ xác định <code>ĐCNN</code> tới <code>V<sub>sau</sub></code> và <code>V₁</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính Độ chia nhỏ nhất của bình chia độ:</p>
            <div class="math-block">ĐCNN = ${F('40 cm³ − 20 cm³', '10')} = ${F('20 cm³', '10')} = 2 cm³</div>
            <p>(Kiểm chứng tính nhất quán với dữ kiện đầu: mực nước ban đầu <code>44 cm³ = 40 cm³ + 2 × (2 cm³)</code> nằm đúng trên vạch nhỏ thứ 2 phía trên mốc <code>40 cm³</code>!). Tiếp theo tính thể tích <code>V<sub>sau</sub></code> tại vạch nhỏ thứ <code>k = 7</code> trên mốc <code>60 cm³</code>:</p>
            <div class="math-block">V<sub>sau</sub> = 60 cm³ + 7 × (2 cm³) = 60 cm³ + 14 cm³ = 74 cm³</div>
            <p>Tính tổng thể tích nước dâng lên <code>ΔV</code> do 20 viên bi chiếm chỗ và chia đều cho <code>N = 20</code> để tìm thể tích trung bình <code>V₁</code> của một viên bi:</p>
            <div class="math-block">ΔV = V<sub>sau</sub> − V<sub>đầu</sub> = 74 cm³ − 44 cm³ = 30 cm³</div>
            <div class="math-block">V₁ = ${F('ΔV', 'N')} = ${F('30 cm³', '20')} = ${F('3', '2')} cm³ = 1.5 cm³</div>
            <p>✅ <b>Chốt Bước 3:</b> Thể tích trung bình của một viên bi thép là <code>V₁ = 1.5 cm³</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Phân tích giảm sai số dụng cụ &amp; Kết luận):</b></p>
            <ul>
              <li><b>Thử lại phép đếm vạch trên bình chia độ:</b> Bắt đầu từ <code>V<sub>đầu</sub> = 44 cm³</code>, thả <code>20</code> viên bi mỗi viên <code>1.5 cm³</code> làm tổng thể tích tăng lên <code>44 + 20 × 1.5 = 44 + 30 = 74 cm³</code>. Khoảng cách từ mốc <code>60 cm³</code> lên <code>74 cm³</code> là <code>14 cm³</code>, chia cho <code>ĐCNN = 2 cm³</code> ra đúng <code>14 ÷ 2 = 7 khoảng chia nhỏ</code> (khớp 100% với vị trí vạch thứ 7 trong đề!).</li>
              <li><b>Ý nghĩa sai số thực nghiệm Olympic:</b> Sai số dụng cụ của một lần đọc bình chia độ cỡ nửa ĐCNN (<code>δV ≈ ±1.0 cm³</code>). Nếu chỉ thả 1 viên bi thì sai số tương đối lên tới <code>1.0 ÷ 1.5 ≈ 67%</code> (vô giá trị!), nhưng khi đo gộp <code>20 viên</code>, sai số trên mỗi viên bi giảm xuống chỉ còn <code>δV₁ ≈ ±(1.0 + 1.0) ÷ 20 = ±0.10 cm³</code> (hoặc <code>±0.05 cm³</code> cho một lần đọc độ dâng), giúp đo chính xác đại lượng <code>1.5 cm³ &lt; ĐCNN = 2 cm³</code>!</li>
            </ul>
            <p><b>Kết luận:</b> Thể tích trung bình của một viên bi thép là <code>V₁ = 1.5 cm³</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Đếm trực tiếp theo số khoảng ĐCNN',
          title: 'Đổi toàn bộ phép đo sang đơn vị "số khoảng chia nhỏ" trước khi nhân ĐCNN ở bước cuối',
          bodyHtml: `
            <p><b>Bước 1 (Quy đổi hai mực nước đầu và sau về số thứ tự khoảng chia tính từ mốc chung <code>40 cm³</code>):</b> Với <code>ĐCNN = (40 − 20) ÷ 10 = 2 cm³</code> mỗi khoảng chia nhỏ, ta chọn vạch ghi số <code>40 cm³</code> làm vạch quy chiếu gốc (<code>k₀ = 0</code>):</p>
            <ul>
              <li>Mực nước ban đầu <code>44 cm³</code> nằm cao hơn mốc <code>40 cm³</code> số khoảng chia là: <code>k<sub>đầu</sub> = (44 − 40) ÷ 2 = 2 khoảng</code>.</li>
              <li>Từ mốc <code>40 cm³</code> lên mốc <code>60 cm³</code> có đúng <code>10 khoảng</code>, cộng thêm <code>7 khoảng</code> phía trên mốc <code>60 cm³</code> nên mực nước lúc sau nằm ở vị trí: <code>k<sub>sau</sub> = 10 + 7 = 17 khoảng</code> tính từ mốc <code>40 cm³</code>.</li>
            </ul>

            <p><b>Bước 2 (Tính số khoảng dâng trên mỗi viên bi rồi nhân với giá trị 1 khoảng):</b> Khi thả <code>N = 20</code> viên bi, cột nước đã dâng lên tổng cộng <code>Δk = k<sub>sau</sub> − k<sub>đầu</sub> = 17 − 2 = 15 khoảng chia nhỏ</code>. Vậy trung bình 1 viên bi làm nước dâng <code>15 ÷ 20</code> khoảng chia:</p>
            <div class="math-block">V₁ = ${F('Δk', 'N')} × ĐCNN = ${F('17 − 2', '20')} × (2 cm³) = ${F('15', '20')} × 2 cm³ = ${F('3', '4')} × 2 cm³ = 1.5 cm³</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cả hai cách đều cho kết quả chính xác <code>V₁ = 1.5 cm³</code>. Trong các bài thi thực hành vật lí quốc tế (như IJSO Experimental hoặc BPhO), khi thang đo có ĐCNN là một phân số lẻ (ví dụ ống buret hoặc xi-lanh chia <code>3 khoảng</code> ứng với <code>1 cm³</code> nên <code>ĐCNN = 1/3 cm³ = 0.333… cm³</code>!), nếu tính <code>V<sub>sau</sub></code> ra số thập phân sớm như Cách 1 sẽ bị dính sai số làm tròn, trong khi <b>Cách 2 (Đếm nguyên số khoảng chia <code>Δk</code> rồi mới nhân phân số <code>ĐCNN</code> ở bước cuối cùng)</b> bảo toàn độ chính xác tuyệt đối 100%!</p>
          `
        }
      ],
      finalAnswerHtml: 'Thể tích trung bình của một viên bi thép là <code>V₁ = 1.5 cm³</code> (nhỏ hơn cả <code>ĐCNN = 2 cm³</code> nhưng đo được chính xác nhờ gộp 20 viên!).',
      answerCalcHtml: '<code>ĐCNN = (40 − 20) ÷ 10 = 2 cm³</code> ⇒ <code>V<sub>sau</sub> = 60 + 7 × 2 = 74 cm³</code> ⇒ <code>ΔV = 74 − 44 = 30 cm³</code> ⇒ <code>V₁ = 30 ÷ 20 = 1.5 cm³</code>.',
      answerVerifyHtml: 'Kiểm chứng hai chiều: <code>V<sub>đầu</sub> + 20 × V₁ = 44 + 20 × 1.5 = 74 cm³</code>; đối chiếu trên thang chia từ <code>60 cm³</code> đến <code>80 cm³</code> (10 khoảng, mỗi khoảng <code>2 cm³</code>): <code>(74 − 60) ÷ 2 = 7</code> (trùng khít vạch nhỏ thứ 7; và <code>74 cm³ &lt; 80 cm³ &lt; 100 cm³</code>).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <ul>
          <li><b>Bẫy 1 (Ngộ nhận thang chia 10 khoảng luôn có <code>ĐCNN = 1 cm³</code>):</b> Không lấy hiệu <code>(40 − 20) = 20 cm³</code> chia cho <code>10</code> mà quen mắt tưởng mỗi vạch nhỏ là <code>1 cm³</code>, đọc sai <code>V<sub>sau</sub> = 60 + 7 = 67 cm³</code> dẫn tới đáp số sai <code>(67 − 44) ÷ 20 = 1.15 cm³</code>.</li>
          <li><b>Bẫy 2 (Quên trừ thể tích nước ban đầu <code>44 cm³</code> hoặc quên chia cho <code>N = 20</code> viên bi):</b> Lấy thẳng <code>74 ÷ 20</code> dẫn tới đáp số sai <code>3.7 cm³</code>, hoặc điền luôn tổng thể tích cả 20 viên bi là <code>30 cm³</code>.</li>
          <li><b>Bẫy 3 (Chia cho số vạch khắc trung gian <code>9</code> thay vì số khoảng chia <code>10</code>):</b> Giữa vạch <code>20</code> và vạch <code>40</code> có 10 khoảng thì chỉ có 9 vạch khắc nằm lọt ở giữa; nếu lấy <code>20 ÷ 9 ≈ 2.22 cm³</code> sẽ làm sai lệch toàn bộ phép đọc!</li>
        </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Khi đọc bình chia độ chứa nước, mặt thoáng bị cong lõm xuống do mao dẫn nên mắt phải đặt ngang với <b>đáy thấp nhất của mặt khum lõm</b> (ngược lại với thủy ngân không dính ướt tạo mặt khum lồi thì đọc ở đỉnh lồi).</p>
      `,

      exam2: {
        title: 'Đọc Thước Kẹp Du Xích (Vernier 1/20 mm) Đo Đường Kính Ngoài Ống Đồng',
        exam: 'IJSO Experimental Skill & British Physics Olympiad',
        twistSummary: 'Nguyên lý du xích Pierre Vernier chuyển sự lệch pha phân số giữa hai thang chia thành sự trùng khít của một vạch duy nhất với độ chính xác 0.05 mm.',
        answerUnit: 'mm',
        answerTolerance: { value: 24.65, relTol: 0.0005, absTol: 0.005 },
        answerPlaceholder: 'Nhập đường kính ngoài d đọc trên thước kẹp (mm)...',
        acceptedAnswers: ['24.65'],
        statementHtml: `
          <p>Một học sinh dùng thước kẹp cơ khí (thước cặp du xích Vernier) để đo đường kính ngoài <code>d</code> của một ống đồng hình trụ. Trên thân thước chính, các vạch được chia đều theo từng milimét (<code>a = 1.00 mm</code> mỗi khoảng). Trên thước phụ trượt (du xích), tổng chiều dài của <code>N = 20 khoảng chia</code> bằng nhau đúng bằng <code>19 mm</code> trên thân thước chính.</p>
          <p>Khi hàm kẹp áp vừa khít mặt ngoài ống đồng: vạch số <code>0</code> của du xích nằm <b>vượt qua vạch <code>24 mm</code> nhưng chưa tới vạch <code>25 mm</code></b> trên thước chính; đồng thời quan sát dọc du xích thấy <b>vạch chia thứ <code>13</code> của du xích trùng khít thẳng hàng nhất</b> với một vạch chia trên thân thước chính. Biết thước kẹp đã hiệu chuẩn không có sai số điểm không.</p>
          <p>Tính giá trị đường kính ngoài <code>d</code> của ống đồng theo phép đo này (theo đơn vị mm).</p>
      `,
        hints: [
          'Tính độ chia (độ chính xác) của du xích: mỗi khoảng trên thước chính dài 1 mm, mỗi khoảng trên du xích dài 19 ÷ 20 = 0.95 mm ⇒ hiệu hai khoảng là Δ = 1 − 0.95 = 0.05 mm.',
          'Phần nguyên milimét đọc ngay tại vạch thước chính đứng liền TRƯỚC vạch số 0 của du xích (ở đây là 24 mm).',
          'Phần lẻ milimét bằng số thứ tự k của vạch du xích trùng khít nhân với độ chính xác Δ = 0.05 mm!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Năm 1631, nhà toán học Pháp Pierre Vernier đã tạo nên một cuộc cách mạng đo lường: mắt người rất kém khi phải ước lượng bằng mắt xem một vạch nằm ở <code>0.60</code> hay <code>0.65</code> của một khoảng <code>1 mm</code>, nhưng mắt người lại <b>cực kỳ tinh tường khi nhận biết hai vạch khắc nằm thẳng hàng trùng khít lên nhau</b>! Bằng cách chế tạo thang phụ (du xích) có mỗi khoảng chia ngắn hơn khoảng thước chính một lượng vi phân <code>Δ = 1.00 − 0.95 = 0.05 mm</code>, nếu vạch <code>0</code> của du xích bị đẩy lệch khỏi vạch <code>24 mm</code> một đoạn lẻ <code>δ</code>, thì cứ tiến sang phải mỗi vạch trên du xích khoảng lệch đó giảm bớt đi <code>0.05 mm</code> cho tới đúng vạch thứ <code>k = 13</code> thì khoảng lệch triệt tiêu về <code>0</code> (hai vạch trùng khít!). Hiểu từ gốc cơ chế này, học sinh không bao giờ phải học vẹt công thức hay nhầm giữa thước <code>1/10</code>, <code>1/20</code> và <code>1/50</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Tính bước lệch cơ sở / độ phân giải <code>Δ</code> của du xích):</b> Lấy độ dài 1 khoảng thước chính <code>a = 1.00 mm</code> trừ đi độ dài 1 khoảng du xích <code>b = 19 ÷ 20 = 0.95 mm</code> để tìm <code>Δ = 0.05 mm</code>.</li>
            <li><b>Mở khóa 2 (Khóa phần nguyên <code>L₀</code> từ vị trí vạch số <code>0</code> của du xích):</b> Vạch <code>0</code> của du xích (khi hai hàm kẹp khép sát thì trùng với <code>0 mm</code> thước chính) nay dịch tới giữa <code>24 mm</code> và <code>25 mm</code> nên độ mở hàm kẹp có phần nguyên là <code>L₀ = 24 mm</code>.</li>
            <li><b>Mở khóa 3 (Giải mã phần lẻ thập phân <code>δ = k × Δ</code> từ vạch trùng thứ <code>13</code>):</b> Cộng phần lẻ <code>13 × 0.05 = 0.65 mm</code> vào <code>24 mm</code> và kiểm tra lại tọa độ vạch trùng trên thước chính phải là một số nguyên milimét.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra thông số cấu tạo thước kẹp &amp; Hiệu chuẩn điểm không):</b> Phép đo cơ khí sử dụng đơn vị tiêu chuẩn <code>mm</code> (<code>1 mm = 0.001 m</code>):</p>
          <ul>
            <li>Giá trị một khoảng chia nhỏ trên thân thước chính: <code>a = 1.00 mm</code>.</li>
            <li>Cấu tạo thang trượt du xích: <code>N = 20 khoảng chia đều</code> trên du xích có tổng chiều dài bằng <code>19 mm</code> trên thân thước chính ⇒ chiều dài thực của 1 khoảng chia trên du xích là <code>b = 19 mm ÷ 20 = 0.95 mm</code>.</li>
            <li>Sai số điểm không (zero-error): <code>e₀ = 0.00 mm</code> (khi hai mỏ kẹp khép kín, vạch <code>0</code> du xích trùng khít vạch <code>0</code> thước chính ⇒ độ mở giữa hai mỏ kẹp đúng bằng tọa độ của vạch <code>0</code> du xích trên thước chính!).</li>
            <li>Số đọc thực tế trên ống đồng: tọa độ <code>d</code> của vạch <code>0</code> du xích thỏa mãn <code>24 mm &lt; d &lt; 25 mm</code>; chỉ số vạch du xích thẳng hàng với một vạch thước chính là <code>k = 13</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã xác định rõ chiều dài mỗi khoảng thước chính <code>a = 1.00 mm</code>, mỗi khoảng du xích <code>b = 0.95 mm</code> và miền giá trị chắc chắn <code>24 mm &lt; d &lt; 25 mm</code>.</p>

          <p><b>Bước 2 (Chứng minh công thức nguyên lý du xích Vernier &amp; Lập hệ thức chữ):</b></p>
          <ul>
            <li>Biểu diễn đường kính cần đo dưới dạng <code>d = L₀ + δ</code>, trong đó <code>L₀ = 24 mm</code> là tọa độ vạch milimét nguyên đứng liền trước vạch <code>0</code> du xích, và <code>δ</code> (<code>0 ≤ δ &lt; 1.00 mm</code>) là khoảng cách lẻ từ vạch <code>24 mm</code> tới vạch <code>0</code> du xích.</li>
            <li>Đi từ vạch <code>0</code> du xích sang bên phải tới vạch chia thứ <code>k</code> của du xích (đoạn dài <code>k × b</code>), ta gặp đúng một vạch khắc trên thước chính đứng cách vạch <code>L₀</code> một đoạn <code>k × a</code> (vì mỗi bước sang phải du xích tụt lùi <code>a − b = 0.05 mm</code> so với bước <code>1 mm</code> của thước chính để bù vừa khít đoạn lệch đầu <code>δ &lt; 1 mm</code>!). Cân bằng tọa độ hai thang đo tính từ vạch <code>L₀</code> đến vạch trùng:</li>
          </ul>
          <div class="math-block">δ + k × b = k × a ⇒ δ = k × (a − b) = k × Δ</div>
          <div class="math-block">Δ = a − b = 1.00 mm − ${F('19', '20')} mm = ${F('1.00 mm', '20')}; &nbsp; d = L₀ + k × Δ</div>
          <p>✅ <b>Chốt Bước 2:</b> Chứng minh chặt chẽ độ phân giải du xích <code>Δ = a − b</code> và phương trình đọc thước kẹp chuẩn <code>d = L₀ + k × Δ</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính tường minh độ chính xác (độ chia) <code>Δ</code> của du xích:</p>
          <div class="math-block">Δ = a − b = 1.00 mm − 0.95 mm = 0.05 mm</div>
          <p>Tính phần lẻ thập phân <code>δ</code> ứng với vạch trùng thứ <code>k = 13</code> trên thang du xích:</p>
          <div class="math-block">δ = k × Δ = 13 × (0.05 mm) = 0.65 mm</div>
          <p>Cộng ghép phần nguyên <code>L₀ = 24 mm</code> với phần lẻ <code>δ = 0.65 mm</code> (giữ đúng hai chữ số thập phân theo độ phân giải <code>0.05 mm</code> của dụng cụ):</p>
          <div class="math-block">d = L₀ + δ = 24 mm + 0.65 mm = 24.65 mm</div>
          <p>✅ <b>Chốt Bước 3:</b> Giá trị đường kính ngoài của ống đồng theo phép đo trên thước kẹp là <code>d = 24.65 mm</code>.</p>

          <p><b>Bước 4 (Thử lại tọa độ trùng tuyệt đối trên thước chính, Kiểm tra miền kẹp &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại sự trùng khít hình học:</b> Nếu vạch <code>0</code> của du xích nằm tại tọa độ <code>24.65 mm</code> trên thước chính, thì vạch khắc thứ <code>13</code> của du xích nằm tại tọa độ <code>x₁₃ = 24.65 mm + 13 × (0.95 mm) = 24.65 mm + 12.35 mm = 37.00 mm</code>! Vì <code>37.00</code> là số nguyên đúng đến hàng phần trăm milimét, vạch <code>13</code> của du xích trùng khít 100% với <b>vạch khắc <code>37 mm</code></b> trên thân thước chính (trong khi vạch 12 ở <code>36.05 mm</code> và vạch 14 ở <code>37.95 mm</code> đều lệch <code>0.05 mm</code>)!</li>
            <li><b>Kiểm tra điều kiện biên:</b> <code>24.00 mm &lt; 24.65 mm &lt; 25.00 mm</code> hoàn toàn nhất quán với quan sát vạch <code>0</code> du xích nằm giữa vạch <code>24</code> và vạch <code>25</code>.</li>
          </ul>
          <p><b>Kết luận:</b> Đường kính ngoài của ống đồng là <code>d = 24.65 mm</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Xác định ngay vạch khắc nguyên <code>M</code> trên thước chính đang trùng với vạch <code>13</code> du xích):</b> Tính từ vạch <code>24 mm</code> (đứng ngay bên trái vạch <code>0</code> du xích), đi sang phải <code>k = 13</code> khoảng chia trên thước chính (<code>13 × 1.00 mm = 13 mm</code>) sẽ gặp đúng vạch khắc <code>M = 24 + 13 = 37 mm</code> trên thân thước chính! Đó chính là vạch thước chính đang thẳng hàng với vạch thứ <code>13</code> của du xích.</p>

          <p><b>Bước 2 (Trừ lùi <code>13</code> khoảng du xích từ mốc <code>37.00 mm</code> ngược về vạch <code>0</code> du xích):</b> Vì đoạn từ vạch <code>0</code> du xích đến vạch <code>13</code> du xích dài <code>13 × b = 13 × (19 ÷ 20) = 13 × 0.95 = 12.35 mm</code>, tọa độ của vạch <code>0</code> du xích (chính là đường kính <code>d</code>) bằng hiệu trực tiếp:</p>
          <div class="math-block">d = x<sub>trùng</sub> − 13 × b = 37.00 mm − 13 × (0.95 mm) = 37.00 mm − 12.35 mm = 24.65 mm</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho kết quả <code>24.65 mm</code> trùng khít Cách 1. Đối với thước kẹp tiêu chuẩn <code>(N − 1)</code> mm chia <code>N</code> khoảng thì <b>Cách 1 (<code>L₀ + k × 0.05</code>)</b> đọc nhanh chỉ trong 3 giây; tuy nhiên trong các đề thi Olympic Vật lí Quốc tế (IPhO / IJSO / BPhO) rất chuộng ra đề <b>"Du xích mở rộng"</b> (ví dụ <code>20 khoảng du xích</code> dài bằng <code>39 mm</code> trên thước chính, mỗi khoảng du xích dài <code>1.95 mm</code>!), lúc đó công thức học vẹt dễ bị gãy nhưng phương pháp <b>trừ lùi tọa độ từ vạch trùng của Cách 2</b> vẫn giải đúng tuyệt đối trong mọi cấu hình du xích!</p>
        `,
        finalAnswerHtml: 'Đường kính ngoài của ống đồng là <code>d = 24.65 mm</code>.',
        answerCalcHtml: '<code>b = 19 ÷ 20 = 0.95 mm</code> ⇒ <code>Δ = 1.00 − 0.95 = 0.05 mm</code> ⇒ <code>d = 24 + 13 × 0.05 = 24 + 0.65 = 24.65 mm</code>.',
        answerVerifyHtml: 'Kiểm chứng tọa độ trùng khít trên thân thước chính: vạch <code>k = 13</code> của du xích nằm tại <code>24.65 + 13 × 0.95 = 24.65 + 12.35 = 37.00 mm</code> (trùng chính xác với vạch nguyên <code>37 mm</code> của thước chính, và <code>24 &lt; 24.65 &lt; 25</code>).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm độ chia 0.1 mm với 0.05 mm &amp; Đọc sai mốc nguyên</div>
          <ul>
            <li><b>Bẫy 1 (Nhầm sang thước du xích <code>1/10 mm</code> có độ chia <code>0.1 mm</code>):</b> Quen tay nhân <code>13 × 0.1 = 1.3 mm</code> rồi cộng vào <code>24 mm</code>, dẫn tới đáp số sai <code>25.3 mm</code> (mâu thuẫn trực tiếp với dữ kiện vạch <code>0</code> chưa vượt qua <code>25 mm</code>!).</li>
            <li><b>Bẫy 2 (Nhân <code>k = 13</code> với độ dài khoảng du xích <code>b = 0.95 mm</code> thay vì hiệu <code>Δ = 0.05 mm</code>):</b> Tính <code>24 + 13 × 0.95 = 24 + 12.35</code>, dẫn tới đáp số sai <code>36.35 mm</code>.</li>
            <li><b>Bẫy 3 (Lấy vạch <code>25 mm</code> đứng sau vạch <code>0</code> hoặc lấy số chỉ vạch trùng <code>37 mm</code> làm phần nguyên):</b> Cộng <code>25 + 0.65</code> dẫn tới đáp số sai <code>25.65 mm</code> (hoặc <code>37.65 mm</code>).</li>
          </ul>
        `
      },

      exam3: {
        title: 'Hiệu Chuẩn Đường Thẳng Độ Dãn Lò Xo Để Đo Khối Lượng Riêng Dung Dịch Muối',
        exam: 'IJSO Experimental & UK Physics Challenge',
        twistSummary: 'Dùng hai điểm đo hiệu chuẩn đường thẳng thực nghiệm ℓ(m) của lò xo để biến lò xo thành chiếc cân đo khối lượng riêng chất lỏng chưa biết.',
        answerUnit: 'kg/m³',
        answerTolerance: { value: 1150, relTol: 0.005, absTol: 1 },
        answerPlaceholder: 'Nhập khối lượng riêng dung dịch muối (kg/m³)...',
        acceptedAnswers: ['1150'],
        statementHtml: `
          <p>Để tự chế tạo một dụng cụ đo khối lượng riêng chất lỏng từ một lò xo xoắn treo thẳng đứng (luôn làm việc trong giới hạn đàn hồi tuân theo định luật tuyến tính Hooke), học sinh tiến hành 2 bước thực nghiệm:</p>
          <p>• <b>Bước 1 (Hiệu chuẩn lò xo):</b> Khi treo quả nặng chuẩn <code>m₁ = 150 g</code> thì tổng chiều dài lò xo là <code>ℓ₁ = 18.0 cm</code>; khi treo quả nặng chuẩn <code>m₂ = 400 g</code> thì tổng chiều dài lò xo là <code>ℓ₂ = 23.0 cm</code>.</p>
          <p>• <b>Bước 2 (Đo mẫu dung dịch):</b> Bỏ quả nặng chuẩn ra, treo một chiếc cốc nhựa rỗng vào lò xo thì lò xo có chiều dài <code>ℓ<sub>c</sub> = 16.6 cm</code>. Rót đúng <code>V = 200 cm³</code> dung dịch muối cần đo vào chiếc cốc đang treo thì chiều dài lò xo tăng lên tới <code>ℓ<sub>t</sub> = 21.2 cm</code>.</p>
          <p>Tính khối lượng riêng <code>D</code> của dung dịch muối đó (theo đơn vị kg/m³).</p>
        `,
        hints: [
          'Từ Bước 1 hiệu chuẩn: khi khối lượng treo tăng thêm Δm = 400 − 150 = 250 g thì lò xo dài thêm Δℓ = 23.0 − 18.0 = 5.0 cm. Vậy cứ mỗi 1 cm dãn thêm ứng với bao nhiêu gam tải trọng?',
          'Ở Bước 2, độ dãn tăng thêm từ lúc treo cốc rỗng (16.6 cm) đến lúc rót thêm dung dịch vào cốc (21.2 cm) hoàn toàn do khối lượng m<sub>dd</sub> của 200 cm³ dung dịch muối gây ra!',
          'Tính m<sub>dd</sub> (theo gam), suy ra D = m<sub>dd</sub> ÷ V theo g/cm³ rồi nhân 1000 để đổi sang đơn vị chuẩn SI kg/m³.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là một bài toán thực nghiệm "chế tạo dụng cụ đo" đậm chất Olympic Anh (BPhO) và IJSO! Đề bài cho các giá trị <b>tổng chiều dài của lò xo</b> (<code>ℓ₁ = 18.0 cm</code>, <code>ℓ₂ = 23.0 cm</code>...) nhưng lại <i>không hề cho chiều dài tự nhiên <code>ℓ₀</code> của lò xo khi chưa treo vật</i>, cũng <i>không cho khối lượng <code>m<sub>c</sub></code> của chiếc cốc nhựa rỗng</i>! Bất kỳ học sinh nào áp dụng tam suất tỉ lệ thuận ngây thơ <code>m₁ ÷ ℓ₁ = m₂ ÷ ℓ₂</code> đều sập bẫy ngay lập tức vì định luật Hooke phát biểu độ lớn lực đàn hồi tỉ lệ thuận với <b>độ dãn <code>Δℓ = ℓ − ℓ₀</code></b> chứ không tỉ lệ với tổng chiều dài <code>ℓ</code>! Bí quyết mở khóa là lấy <b>hiệu vi sai giữa hai điểm đo</b> để vừa tìm hệ số góc của đường thẳng thực nghiệm, vừa tự động "trừ bì" (Tare) chiếc cốc nhựa!</p>
          <ol>
            <li><b>Mở khóa 1 (Lập phương trình tuyến tính <code>ℓ(m) = ℓ₀ + α m</code> của lò xo):</b> Phân biệt rõ tung độ gốc <code>ℓ₀</code> (chiều dài tự nhiên) với độ biến thiên chiều dài <code>Δℓ</code> khi thay đổi khối lượng treo <code>Δm</code>.</li>
            <li><b>Mở khóa 2 (Xác định hệ số tải <code>κ = Δm ÷ Δℓ</code> từ hai quả nặng chuẩn ở Bước 1):</b> Lấy hiệu <code>(m₂ − m₁)</code> chia cho hiệu <code>(ℓ₂ − ℓ₁)</code> để khử sạch <code>ℓ₀</code> và biết chính xác mỗi <code>1 cm</code> dãn thêm ứng với bao nhiêu gam tải trọng.</li>
            <li><b>Mở khóa 3 (Trừ bì trực tiếp cốc rỗng ở Bước 2 &amp; đổi khối lượng riêng sang chuẩn SI <code>kg/m³</code>):</b> Nhân <code>κ</code> với độ tăng chiều dài <code>(ℓ<sub>t</sub> − ℓ<sub>c</sub>)</code> khi rót dung dịch vào cốc để ra thẳng <code>m<sub>dd</sub></code>, chia cho <code>V = 200 cm³</code> rồi nhân <code>1000</code> sang <code>kg/m³</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị &amp; Thiết lập mô hình tuyến tính của lò xo):</b> Ta ghi nhận bộ số liệu thực nghiệm trong hệ đơn vị thực hành <code>(g, cm, cm³)</code> và hệ số quy đổi khối lượng riêng sang chuẩn SI <code>1 g/cm³ = 1000 kg/m³</code>:</p>
          <ul>
            <li><b>Dữ liệu hiệu chuẩn (Calibration):</b> Treo <code>m₁ = 150 g</code> ⇒ chiều dài lò xo <code>ℓ₁ = 18.0 cm</code>; treo <code>m₂ = 400 g</code> ⇒ chiều dài lò xo <code>ℓ₂ = 23.0 cm</code>.</li>
            <li><b>Dữ liệu đo mẫu (Measurement):</b> Treo cốc nhựa rỗng (khối lượng chưa biết <code>m<sub>c</sub></code>) ⇒ chiều dài lò xo <code>ℓ<sub>c</sub> = 16.6 cm</code>; rót thêm thể tích <code>V = 200 cm³</code> dung dịch muối (khối lượng <code>m<sub>dd</sub></code>, tổng tải treo là <code>m<sub>c</sub> + m<sub>dd</sub></code>) ⇒ chiều dài lò xo <code>ℓ<sub>t</sub> = 21.2 cm</code>.</li>
            <li>Gọi <code>ℓ₀</code> (<code>cm</code>) là chiều dài tự nhiên của lò xo khi chưa treo vật (hoặc tính cả độ dãn nhỏ do trọng lượng bản thân lò xo không đổi) và <code>k</code> là độ cứng lò xo trong giới hạn đàn hồi Hooke.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã hệ thống hóa 4 điểm đo <code>(m₁, ℓ₁)</code>, <code>(m₂, ℓ₂)</code>, <code>(m<sub>c</sub>, ℓ<sub>c</sub>)</code> và <code>(m<sub>c</sub> + m<sub>dd</sub>, ℓ<sub>t</sub>)</code> nằm trên cùng một đường thẳng đàn hồi Hooke.</p>

          <p><b>Bước 2 (Áp dụng định luật Hooke &amp; Chứng minh hệ thức hiệu vi sai trừ bì):</b> Khi treo vật khối lượng <code>m</code> đứng yên ở đầu dưới lò xo thẳng đứng trong giới hạn đàn hồi, lực đàn hồi cân bằng với trọng lượng vật: <code>k × (ℓ − ℓ₀) = m × g</code>, hay <code>ℓ = ℓ₀ + (g ÷ k) × m</code>. Vì <code>ℓ₀</code> và tỉ số <code>κ = k ÷ g</code> (khối lượng ứng với một đơn vị độ dãn) là các hằng số của lò xo tại nơi làm thí nghiệm:</p>
          <ul>
            <li><b>Áp dụng cho cặp điểm hiệu chuẩn <code>1</code> và <code>2</code>:</b> <code>m₁ = κ(ℓ₁ − ℓ₀)</code> và <code>m₂ = κ(ℓ₂ − ℓ₀)</code>. Trừ vế theo vế làm <code>ℓ₀</code> triệt tiêu hoàn toàn:</li>
          </ul>
          <div class="math-block">m₂ − m₁ = κ × (ℓ₂ − ℓ₁) ⇒ κ = ${F('m₂ − m₁', 'ℓ₂ − ℓ₁')}</div>
          <ul>
            <li><b>Áp dụng cho cặp điểm trước và sau khi rót dung dịch vào cốc:</b> <code>m<sub>c</sub> = κ(ℓ<sub>c</sub> − ℓ₀)</code> và <code>m<sub>c</sub> + m<sub>dd</sub> = κ(ℓ<sub>t</sub> − ℓ₀)</code>. Trừ vế theo vế làm <b>cả <code>m<sub>c</sub></code> lẫn <code>ℓ₀</code> đều triệt tiêu cùng lúc</b>:</li>
          </ul>
          <div class="math-block">(m<sub>c</sub> + m<sub>dd</sub>) − m<sub>c</sub> = κ × (ℓ<sub>t</sub> − ℓ<sub>c</sub>) ⇒ m<sub>dd</sub> = κ × (ℓ<sub>t</sub> − ℓ<sub>c</sub>); &nbsp; D = ${F('m<sub>dd</sub>', 'V')}</div>
          <p>✅ <b>Chốt Bước 2:</b> Chứng minh hoàn chỉnh công thức hệ số tải <code>κ = (m₂ − m₁) ÷ (ℓ₂ − ℓ₁)</code> và công thức trừ bì <code>m<sub>dd</sub> = κ × (ℓ<sub>t</sub> − ℓ<sub>c</sub>)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Trước hết tính hệ số tải theo độ dãn <code>κ</code> từ hai phép đo hiệu chuẩn ở Bước 1:</p>
          <div class="math-block">κ = ${F('400 g − 150 g', '23.0 cm − 18.0 cm')} = ${F('250 g', '5.0 cm')} = 50 g/cm</div>
          <p>(Ý nghĩa vật lí: cứ treo nặng thêm <code>50 g</code> thì lò xo dài thêm đúng <code>1.0 cm</code>). Tiếp theo tính độ tăng chiều dài lò xo khi rót <code>200 cm³</code> dung dịch muối vào cốc rỗng và suy ra khối lượng dung dịch <code>m<sub>dd</sub></code>:</p>
          <div class="math-block">Δℓ<sub>dd</sub> = ℓ<sub>t</sub> − ℓ<sub>c</sub> = 21.2 cm − 16.6 cm = 4.6 cm</div>
          <div class="math-block">m<sub>dd</sub> = κ × Δℓ<sub>dd</sub> = (50 g/cm) × (4.6 cm) = 230 g</div>
          <p>Tính khối lượng riêng của dung dịch muối theo <code>g/cm³</code> rồi quy đổi tường minh sang đơn vị chuẩn SI <code>kg/m³</code> (<code>1 g = 10⁻³ kg</code>, <code>1 cm³ = 10⁻⁶ m³ ⇒ 1 g/cm³ = 1000 kg/m³</code>):</p>
          <div class="math-block">D = ${F('m<sub>dd</sub>', 'V')} = ${F('230 g', '200 cm³')} = 1.15 g/cm³ = 1.15 × 1000 kg/m³ = 1150 kg/m³</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng riêng của dung dịch muối cần đo là <code>D = 1150 kg/m³</code>.</p>

          <p><b>Bước 4 (Thử lại toàn bộ bảng thông số lò xo, Kiểm tra thực tế hóa – lí &amp; Kết luận):</b></p>
          <ul>
            <li><b>Khôi phục toàn bộ thông số ẩn để kiểm tra chéo:</b> Với <code>κ = 50 g/cm</code>, khi treo <code>150 g</code> lò xo đã dãn <code>150 ÷ 50 = 3.0 cm</code> ⇒ chiều dài tự nhiên <code>ℓ₀ = 18.0 − 3.0 = 15.0 cm</code>. Kiểm tra điểm 2: <code>15.0 + 400 ÷ 50 = 15.0 + 8.0 = 23.0 cm</code> (khớp!). Kiểm tra cốc rỗng: <code>m<sub>c</sub> = (16.6 − 15.0) × 50 = 80 g</code>. Tổng khối lượng cốc + dung dịch: <code>80 g + 230 g = 310 g</code> ⇒ chiều dài lò xo <code>15.0 + 310 ÷ 50 = 15.0 + 6.2 = 21.2 cm</code> (khớp tuyệt đối với <code>ℓ<sub>t</sub> = 21.2 cm</code>!).</li>
            <li><b>Kiểm tra giới hạn vật lí – hóa học:</b> Nước nguyên chất có <code>D₀ = 1000 kg/m³</code>, dung dịch muối NaCl bão hòa ở nhiệt độ phòng có <code>D<sub>max</sub> ≈ 1200 kg/m³</code>; giá trị <code>D = 1150 kg/m³</code> (tương ứng dung dịch nước muối nồng độ khoảng <code>20%</code>) hoàn toàn hợp lí thực nghiệm!</li>
          </ul>
          <p><b>Kết luận:</b> Khối lượng riêng của dung dịch muối là <code>D = 1150 kg/m³</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Lập phương trình bậc nhất tường minh <code>ℓ(m) = ℓ₀ + α m</code> như giải đồ thị Đại số):</b> Gọi phương trình đường thẳng biểu diễn chiều dài lò xo <code>ℓ</code> (<code>cm</code>) theo khối lượng vật treo <code>m</code> (<code>g</code>) là <code>ℓ = ℓ₀ + α m</code> (trong đó <code>α</code> là độ dãn tính bằng <code>cm</code> trên mỗi <code>1 g</code> tải). Thay hai điểm hiệu chuẩn <code>(150; 18.0)</code> và <code>(400; 23.0)</code> vào ta có hệ hai phương trình hai ẩn <code>(ℓ₀, α)</code>:</p>
          <div class="math-block">ℓ₀ + 150 α = 18.0 &nbsp; và &nbsp; ℓ₀ + 400 α = 23.0 ⇒ 250 α = 5.0 ⇒ α = 0.02 cm/g; &nbsp; ℓ₀ = 18.0 − 150 × 0.02 = 15.0 cm</div>

          <p><b>Bước 2 (Tính riêng khối lượng cốc rỗng <code>m<sub>c</sub></code> và tổng khối lượng <code>m<sub>tổng</sub></code> từ phương trình <code>m = (ℓ − 15.0) ÷ 0.02</code>):</b></p>
          <div class="math-block">m<sub>c</sub> = ${F('16.6 − 15.0', '0.02')} = 80 g; &nbsp; m<sub>tổng</sub> = ${F('21.2 − 15.0', '0.02')} = 310 g ⇒ m<sub>dd</sub> = 310 − 80 = 230 g ⇒ D = ${F('230', '200')} × 1000 = 1150 kg/m³</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cả hai cách đều hội tụ chính xác về <code>D = 1150 kg/m³</code>. Khi bài toán chỉ hỏi khối lượng hoặc khối lượng riêng mẫu rót thêm, <b>Cách 1 (Hiệu số vi sai trực tiếp)</b> tiết kiệm một nửa số phép tính; ngược lại, trong các đề thi thực hành IJSO thường có câu hỏi phụ nhiều ý: <i>"(a) Xác định chiều dài tự nhiên <code>ℓ₀</code> và độ cứng <code>k</code> (N/m) của lò xo; (b) Tìm khối lượng cốc rỗng; (c) Tìm khối lượng riêng dung dịch"</i>, lúc đó giải hệ tìm thẳng phương trình đường thẳng <code>ℓ = 15.0 + 0.02 m</code> (và <code>k = g ÷ α = 50 N/m</code>) như <b>Cách 2</b> sẽ ăn trọn điểm toàn bài một cách mạch lạc nhất!</p>
        `,
        finalAnswerHtml: 'Khối lượng riêng của dung dịch muối là <code>D = 1150 kg/m³</code> (hay <code>1.15 g/cm³</code>).',
        answerCalcHtml: '<code>κ = (400 − 150) ÷ (23.0 − 18.0) = 50 g/cm</code> ⇒ <code>m<sub>dd</sub> = 50 × (21.2 − 16.6) = 230 g</code> ⇒ <code>D = (230 ÷ 200) g/cm³ = 1.15 × 1000 = 1150 kg/m³</code>.',
        answerVerifyHtml: 'Kiểm chứng toàn tuyến với chiều dài tự nhiên <code>ℓ₀ = 15.0 cm</code> và độ cứng <code>k = 50 N/m</code> (<code>g = 10 N/kg</code>): treo cốc <code>80 g</code> dãn <code>1.6 cm → 16.6 cm</code>; thêm <code>200 cm³</code> muối có <code>D = 1.15 g/cm³</code> (<code>230 g</code>, tổng <code>310 g</code>) dãn <code>6.2 cm → 21.2 cm</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhầm tổng chiều dài ℓ tỉ lệ thuận với m &amp; Quên trừ bì cốc rỗng</div>
          <ul>
            <li><b>Bẫy 1 (Áp tam suất tỉ lệ thuận trực tiếp trên tổng chiều dài <code>ℓ</code> thay vì độ dãn <code>Δℓ</code>):</b> Quên mất lò xo có chiều dài tự nhiên <code>ℓ₀ = 15.0 cm ≠ 0</code> nên lập tỉ lệ sai <code>400 ÷ 23.0 = m<sub>dd</sub> ÷ (21.2 − 16.6) ⇒ m<sub>dd</sub> = 80 g</code>, dẫn tới đáp số sai <code>400 kg/m³</code>.</li>
            <li><b>Bẫy 2 (Quên trừ chiều dài khi treo chiếc cốc nhựa rỗng <code>ℓ<sub>c</sub> = 16.6 cm</code>):</b> Lấy cả khối lượng cốc lẫn dung dịch <code>m<sub>tổng</sub> = 310 g</code> chia cho <code>200 cm³</code>, dẫn tới đáp số sai <code>1550 kg/m³</code>.</li>
            <li><b>Bẫy 3 (Quên đổi đơn vị từ <code>g/cm³</code> sang chuẩn SI <code>kg/m³</code>):</b> Tính đúng <code>230 ÷ 200 = 1.15 g/cm³</code> nhưng không nhân <code>1000</code> mà điền luôn đáp số sai <code>1.15</code>.</li>
          </ul>
        `
      },

      exam4: {
        title: 'Loại Bỏ Điểm Dị Biệt (Outlier Sai Số Thô) Khi Xử Lý Bảng Đo Chu Kỳ Con Lắc',
        exam: 'British Physics Olympiad & IJSO Data Analysis',
        twistSummary: 'Rèn tư duy xử lý dữ liệu khoa học chuẩn quốc tế: nhận diện lần đo đếm nhầm số dao động và loại bỏ sai số thô trước khi lấy trung bình cộng.',
        answerUnit: 's',
        answerTolerance: { value: 1.6, relTol: 0.002, absTol: 0.005 },
        answerPlaceholder: 'Nhập chu kỳ trung bình T của con lắc (s)...',
        acceptedAnswers: ['1.6', '1.60'],
        statementHtml: `
          <p>Để xác định chính xác chu kỳ dao động nhỏ <code>T</code> của một con lắc trong phòng thí nghiệm, học sinh dùng đồng hồ bấm giây đo thời gian thực hiện <code>N = 20 dao động toàn phần</code> lặp lại trong <code>5 lần đo</code> độc lập và ghi nhận bảng số liệu thô:</p>
          <p><code>t₁ = 31.8 s</code>; &nbsp; <code>t₂ = 32.1 s</code>; &nbsp; <code>t₃ = 31.9 s</code>; &nbsp; <code>t₄ = 28.2 s</code>; &nbsp; <code>t₅ = 32.2 s</code>.</p>
          <p>Khi kiểm định dữ liệu theo quy tắc thực nghiệm chuẩn, học sinh phát hiện có đúng <b>một lần đo bị mắc sai số thô</b> (do đếm thiếu số dao động) nên tiến hành loại bỏ giá trị dị biệt đó khỏi tập mẫu trước khi tính giá trị trung bình của các lần đo hợp lệ còn lại.</p>
          <p>Tính chu kỳ dao động trung bình <code>T</code> của con lắc thu được sau khi xử lý số liệu đúng quy chuẩn (theo đơn vị s).</p>
        `,
        hints: [
          'Quan sát sự phân bố của 5 số đo: bốn giá trị 31.8 s, 32.1 s, 31.9 s, 32.2 s cụm rất sát nhau trong dải hẹp 0.4 s, trong khi giá trị nào văng lệch hẳn gần 4 giây?',
          'Loại bỏ giá trị sai số thô t₄ = 28.2 s (ứng với việc đếm thiếu 2 dao động!), rồi tính trung bình cộng t<sub>tb</sub> của đúng 4 lần đo hợp lệ (chia cho 4, không chia cho 5!).',
          'Chia thời gian trung bình của 20 dao động cho N = 20 để ra chu kỳ 1 dao động T.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong xử lý số liệu thực nghiệm Vật lí (chuẩn IJSO, BPhO và IPhO), việc bấm máy tính cộng trung bình cộng một cách mù quáng tất cả mọi con số ghi trên giấy nháp là một lỗi phương pháp nghiêm trọng! Mọi phép đo lặp lại đều chịu <i>sai số ngẫu nhiên</i> (do phản xạ thần kinh – cơ tay của người bấm đồng hồ dao động khoảng <code>±0.1..0.2 s</code> quanh giá trị thực), nhưng đôi khi xuất hiện <b>sai số thô / điểm dị biệt (gross error / outlier)</b> do người đo đếm nhầm số chu kỳ hoặc bấm nhầm nút! Điểm sai số thô không phản ánh quy luật vật lí của con lắc nên bắt buộc phải <b>sàng lọc loại bỏ và giảm cỡ mẫu tương ứng</b> trước khi tính giá trị trung bình!</p>
          <ol>
            <li><b>Mở khóa 1 (Sắp xếp &amp; kiểm định độ chụm để nhận diện điểm dị biệt <code>t₄</code>):</b> So sánh đám mây 4 điểm chụm sát nhau <code>{31.8; 31.9; 32.1; 32.2 s}</code> (bề rộng toàn dải chỉ <code>0.4 s</code>) với điểm lạc lõng <code>t₄ = 28.2 s</code> lệch tới gần <code>4 giây</code> để loại bỏ <code>t₄</code>.</li>
            <li><b>Mở khóa 2 (Cập nhật cỡ mẫu hợp lệ <code>n = 4</code> và tính thời gian trung bình <code>t<sub>tb</sub></code>):</b> Sau khi loại 1 lần đo hỏng khỏi 5 lần đo, mẫu số của phép tính trung bình cộng phải cập nhật thành <code>n = 5 − 1 = 4</code> (tuyệt đối không chia cho 5!).</li>
            <li><b>Mở khóa 3 (Chia cho số dao động gộp <code>N = 20</code> &amp; giải thích nguyên nhân sai số thô):</b> Lấy <code>T = t<sub>tb</sub> ÷ 20</code> và kiểm chứng ngược vì sao đếm thiếu dao động lại sinh ra con số <code>28.2 s</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị chuẩn SI &amp; Phân tích độ phân tán bảng số liệu):</b> Toàn bộ số liệu thời gian đều đo bằng đơn vị chuẩn quốc tế SI là giây (<code>s</code>):</p>
          <ul>
            <li>Số dao động toàn phần đo gộp trong mỗi lần bấm đồng hồ: <code>N = 20 dao động</code>.</li>
            <li>Bảng 5 lần đo thô ban đầu (<code>n₀ = 5</code>): <code>t₁ = 31.8 s</code>, <code>t₂ = 32.1 s</code>, <code>t₃ = 31.9 s</code>, <code>t₄ = 28.2 s</code>, <code>t₅ = 32.2 s</code>.</li>
            <li><b>Sắp xếp theo thứ tự tăng dần để kiểm tra độ chụm thống kê:</b> <code>28.2 s</code> &nbsp; ≪ &nbsp; <code>31.8 s; &nbsp; 31.9 s; &nbsp; 32.1 s; &nbsp; 32.2 s</code>.</li>
            <li>Bốn giá trị <code>{t₁, t₃, t₂, t₅}</code> tập trung rất khít trong khoảng hẹp <code>[31.8 s; 32.2 s]</code> (chênh lệch cực đại giữa chúng chỉ là <code>32.2 − 31.8 = 0.4 s</code>, hoàn toàn tương thích với thời gian phản xạ bấm và dừng đồng hồ tay của con người <code>~ ±0.2 s</code>). Ngược lại, riêng giá trị <code>t₄ = 28.2 s</code> tụt hẳn xuống dưới đám mây dữ liệu tới gần <code>3.8 s</code> (gấp gần <code>20 lần</code> biên độ sai số ngẫu nhiên!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Xác định chính xác <code>t₄ = 28.2 s</code> là điểm dị biệt (outlier sai số thô) cần loại bỏ; tập mẫu hợp lệ còn lại gồm đúng <code>n = 4</code> lần đo <code>{t₁, t₂, t₃, t₅}</code>.</p>

          <p><b>Bước 2 (Thiết lập công thức trung bình cộng trên tập mẫu sạch &amp; Công thức chu kỳ dao động):</b></p>
          <ul>
            <li>Sau khi loại bỏ <code>1</code> điểm sai số thô khỏi <code>5</code> lần đo ban đầu, số lần đo độc lập hợp lệ còn lại là <code>n = 5 − 1 = 4</code>. Giá trị trung bình cộng <code>t<sub>tb</sub></code> của thời gian thực hiện <code>N = 20</code> dao động được tính trên đúng <code>4</code> lần đo hợp lệ này:</li>
          </ul>
          <div class="math-block">t<sub>tb</sub> = ${F('t₁ + t₂ + t₃ + t₅', 'n')} = ${F('t₁ + t₂ + t₃ + t₅', '4')}</div>
          <ul>
            <li>Vì trong chế độ dao động nhỏ tắt dần không đáng kể, các chu kỳ kế tiếp có tính đẳng thời nên tổng thời gian <code>t<sub>tb</sub></code> bằng <code>N</code> lần chu kỳ một dao động toàn phần <code>T</code>:</li>
          </ul>
          <div class="math-block">t<sub>tb</sub> = N × T ⇒ T = ${F('t<sub>tb</sub>', 'N')}</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong cặp công thức xử lý dữ liệu chuẩn mực: lấy trung bình cộng với mẫu số <code>n = 4</code> rồi chia giảm sai số cho <code>N = 20</code> dao động.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính tổng thời gian của 4 lần đo hợp lệ (nhóm các cặp số phần thập phân bù nhau thành số nguyên tròn chục để không thể cộng nhầm):</p>
          <div class="math-block">t₁ + t₂ + t₃ + t₅ = (31.8 s + 32.2 s) + (32.1 s + 31.9 s) = 64.0 s + 64.0 s = 128.0 s</div>
          <p>Chia tổng <code>128.0 s</code> cho cỡ mẫu hợp lệ <code>n = 4</code> để tìm thời gian trung bình của 20 dao động:</p>
          <div class="math-block">t<sub>tb</sub> = ${F('128.0 s', '4')} = 32.0 s</div>
          <p>Chia thời gian trung bình <code>t<sub>tb</sub> = 32.0 s</code> cho số dao động <code>N = 20</code> để thu được chu kỳ dao động trung bình <code>T</code> của con lắc:</p>
          <div class="math-block">T = ${F('32.0 s', '20')} = ${F('3.20 s', '2')} = 1.60 s &nbsp; (hay 1.6 s)</div>
          <p>✅ <b>Chốt Bước 3:</b> Chu kỳ dao động trung bình của con lắc sau khi xử lý số liệu đúng quy chuẩn là <code>T = 1.60 s</code>.</p>

          <p><b>Bước 4 (Giải mã cơ chế vật lí của điểm lỗi t₄ = 28.2 s, Tính sai số ngẫu nhiên &amp; Kết luận):</b></p>
          <ul>
            <li><b>Truy tìm thủ phạm gây ra con số <code>t₄ = 28.2 s</code>:</b> Với chu kỳ thật <code>T = 1.60 s</code>, thương số <code>28.2 s ÷ (1.60 s) = 17.625 dao động</code>! Trong thực hành con lắc đơn, học sinh thường đặt mốc đếm tại vị trí cân bằng thấp nhất (mỗi chu kỳ toàn phần vật đi qua vị trí cân bằng <b>2 lần</b> theo hai chiều ngược nhau, cách nhau nửa chu kỳ <code>0.80 s</code>): ở lần đo thứ 4, học sinh vừa đếm nhầm thiếu <code>2</code> chu kỳ, vừa bấm dừng lúc vật đi qua vị trí cân bằng ở chiều ngược lại tại <code>17.5 × 1.60 = 28.0 s</code> (hoặc <code>18 × 1.60 = 28.8 s</code> bấm sớm)! Phép đối chiếu này chứng minh 100% <code>t₄</code> là lỗi đếm thao tác của người đo!</li>
            <li><b>Kiểm tra độ chính xác của kết quả sạch:</b> Sai số tuyệt đối trung bình của 4 lần đo hợp lệ là <code>(|−0.2| + |+0.1| + |−0.1| + |+0.2|) ÷ 4 = 0.15 s</code> ⇒ sai số ngẫu nhiên trên chu kỳ <code>T</code> chỉ còn <code>0.15 ÷ 20 = ±0.0075 s ≈ ±0.01 s</code> (độ bất định dưới <code>0.6%</code>!).</li>
          </ul>
          <p><b>Kết luận:</b> Chu kỳ dao động trung bình của con lắc là <code>T = 1.60 s</code> (<code>1.6 s</code>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp "Tâm quy chiếu giả định" <code>t₀ = 32.0 s</code> để tính trung bình nhẩm không cần cộng số lớn):</b> Sau khi loại bỏ điểm dị biệt <code>t₄ = 28.2 s</code>, quan sát 4 số đo hợp lệ <code>31.8; 32.1; 31.9; 32.2 s</code> đều vây sát quanh con số tròn <code>t₀ = 32.0 s</code>. Ta biểu diễn mỗi lần đo dưới dạng <code>tᵢ = t₀ + δᵢ</code>, trong đó độ lệch có dấu <code>δᵢ = tᵢ − 32.0 s</code> lần lượt là:</p>
          <ul>
            <li><code>δ₁ = 31.8 − 32.0 = −0.2 s</code>; &nbsp; <code>δ₂ = 32.1 − 32.0 = +0.1 s</code>; &nbsp; <code>δ₃ = 31.9 − 32.0 = −0.1 s</code>; &nbsp; <code>δ₅ = 32.2 − 32.0 = +0.2 s</code>.</li>
          </ul>

          <p><b>Bước 2 (Cộng triệt tiêu các độ lệch đối xứng và suy ra ngay <code>T</code>):</b> Theo tính chất tuyến tính của trung bình cộng, giá trị trung bình bằng tâm quy chiếu cộng trung bình các độ lệch:</p>
          <div class="math-block">t<sub>tb</sub> = t₀ + ${F('δ₁ + δ₂ + δ₃ + δ₅', '4')} = 32.0 s + ${F('(−0.2 + 0.2) + (+0.1 − 0.1)', '4')} s = 32.0 s + 0 = 32.0 s ⇒ T = ${F('32.0 s', '20')} = 1.60 s</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 cho ngay <code>t<sub>tb</sub> = 32.0 s</code> và <code>T = 1.60 s</code> chỉ trong 5 giây nhẩm mắt mà không cần đặt tính cộng 4 số thập phân có hàng chục! Trong các bài thi Xử lý dữ liệu thực nghiệm (Data Analysis Paper của IJSO và BPhO) thường cho bảng <code>8 đến 12 lần đo</code> có tới 4–5 chữ số có nghĩa (ví dụ <code>142.38 s, 142.41 s, 142.36 s...</code>), <b>Cách 2 (Trung bình qua độ lệch vi sai <code>δᵢ</code> quanh mốc chuẩn <code>t₀</code>)</b> giúp thí sinh vừa tính trung bình vừa tính luôn độ lệch chuẩn / sai số tuyệt đối trung bình <code>∑|δᵢ|/n</code> nhanh gấp 3 lần và miễn nhiễm hoàn toàn với lỗi bấm nhầm hàng chục trên máy tính!</p>
        `,
        finalAnswerHtml: 'Chu kỳ dao động trung bình của con lắc là <code>T = 1.60 s</code> (hay <code>1.6 s</code>).',
        answerCalcHtml: 'Loại điểm sai số thô <code>t₄ = 28.2 s</code> (còn <code>n = 4</code> mẫu) ⇒ <code>t<sub>tb</sub> = (31.8 + 32.1 + 31.9 + 32.2) ÷ 4 = 128.0 ÷ 4 = 32.0 s</code> ⇒ <code>T = 32.0 ÷ 20 = 1.60 s</code>.',
        answerVerifyHtml: 'Kiểm chứng độ lệch đối xứng quanh <code>32.0 s</code>: <code>(−0.2) + (+0.1) + (−0.1) + (+0.2) = 0.0 s</code>; chiều dài con lắc đơn tương ứng ở <code>g ≈ 9.81 m/s²</code> là <code>ℓ = gT² ÷ (4π²) ≈ 9.81 × 2.56 ÷ 39.48 ≈ 0.636 m = 63.6 cm</code> (kích thước giá đỡ chuẩn mực trong phòng thí nghiệm phổ thông!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên loại điểm sai số thô hoặc loại ở tử số nhưng vẫn chia 5 ở mẫu số</div>
          <ul>
            <li><b>Bẫy 1 (Cộng gộp mù quáng cả 5 lần đo không loại điểm dị biệt <code>28.2 s</code>):</b> Lấy <code>(31.8 + 32.1 + 31.9 + 28.2 + 32.2) ÷ 5 = 156.2 ÷ 5 = 31.24 s</code> rồi chia <code>20</code>, dẫn tới đáp số sai bị kéo lệch nặng là <code>1.562 s</code>.</li>
            <li><b>Bẫy 2 (Đã gạch bỏ <code>28.2 s</code> ở tử số nhưng theo quán tính vẫn chia cho <code>5</code> ở mẫu số!):</b> Tính tử số <code>128.0 s</code> đúng của 4 lần đo nhưng lại chia <code>5</code> ra <code>25.6 s</code> rồi chia <code>20</code>, dẫn tới đáp số sai <code>1.28 s</code>.</li>
            <li><b>Bẫy 3 (Quên chia cho số dao động <code>N = 20</code> ở bước cuối):</b> Xử lý thống kê hoàn hảo ra <code>t<sub>tb</sub> = 32.0 s</code> nhưng quên đó là thời gian của <i>20 dao động</i> nên điền luôn đáp số sai <code>32 s</code>.</li>
          </ul>
        `
      }
    }
  ];

  /* ========================================================================
     BÁCH KHOA ĐỊNH LUẬT & CÔNG THỨC CẤP ĐỘ 1 (101..106)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_1 = {
    101: {
      name: 'Phương Trình Tọa Độ Chuyển Động Thẳng Đều & Tốc Độ Trung Bình',
      formulaHtml: `x(t) = x₀ + vₓ(t − t₀) &nbsp; • &nbsp; v<sub>tb</sub> = ${F('S<sub>1</sub> + S<sub>2</sub> + …', 't<sub>1</sub> + t<sub>2</sub> + …')}`,
      symbolsHtml: '<code>x(t)</code>: tọa độ tại thời điểm <code>t</code> (m hoặc km); <code>x₀</code>: tọa độ đầu tại mốc <code>t₀</code>; <code>vₓ</code>: vận tốc đại số chiếu lên trục <code>Ox</code> (dương khi cùng chiều dương, âm khi ngược chiều dương); <code>v<sub>tb</sub></code>: tốc độ trung bình trên toàn quãng đường.',
      operationHtml: 'Trong chuyển động thẳng đều, độ dời tỉ lệ bậc nhất với khoảng thời gian trôi qua nên đồ thị <code>x(t)</code> là các đoạn thẳng có hệ số góc bằng <code>vₓ</code>. Hai vật gặp nhau khi và chỉ khi chúng có cùng tọa độ tại cùng một thời điểm: <code>x₁(t<sub>g</sub>) = x₂(t<sub>g</sub>)</code>.',
      applicationsHtml: 'Điều phối biểu đồ chạy tàu đường sắt (train-graph dispatching), định vị giao thông thông minh GPS, lập quỹ đạo bay an toàn cho thiết bị bay không người lái (UAV/Drone) và bài toán đón đầu trong hàng hải.',
      examFormulas: {
        1: '<b>Bài 1:</b> Chia trục thời gian theo mốc kết thúc nghỉ của xe 1, xác định khoảng cách còn lại giữa hai xe tại mốc đó rồi áp dụng <code>Δt = Δx ÷ (v₁ + v₂)</code>.',
        2: '<b>Bài 2:</b> Ghép hai quy tắc: chia đều theo <i>thời gian</i> cho trung bình cộng <code>(v₂ + v₃) ÷ 2</code>; chia đều theo <i>quãng đường</i> cho trung bình điều hòa <code>2v₁v₂₃ ÷ (v₁ + v₂₃)</code>.',
        3: '<b>Bài 3:</b> Vật có chiều dài <code>L</code>: vượt người đi ngược chiều dùng vận tốc tương đối <code>L = (v + v₀)t₁</code>; qua cầu dùng tổng quãng đường đầu tàu <code>L + L<sub>c</sub> = vt₂</code>.',
        4: '<b>Bài 4:</b> Dùng bất biến trục thời gian <code>S = u × t<sub>bay</sub></code> với <code>t<sub>bay</sub></code> bằng thời gian tới lúc hai xe gặp nhau trừ đi khoảng hạ cánh sớm.'
      }
    },
    102: {
      name: 'Định Luật Đẩy Nổi Archimedes & Điều Kiện Cân Bằng Đòn Bẩy',
      formulaHtml: `F<sub>A</sub> = d<sub>lỏng</sub>V<sub>chìm</sub> = D<sub>lỏng</sub>gV<sub>chìm</sub> &nbsp; • &nbsp; F₁ℓ₁ = F₂ℓ₂`,
      symbolsHtml: '<code>F<sub>A</sub></code>: độ lớn lực đẩy Archimedes (N); <code>D<sub>lỏng</sub></code>: khối lượng riêng chất lỏng (kg/m³); <code>g ≈ 10 N/kg</code>; <code>V<sub>chìm</sub></code>: thể tích phần chất lỏng bị vật chiếm chỗ (m³); <code>ℓ₁, ℓ₂</code>: hai cánh tay đòn tính từ điểm tựa tới giá của lực (m hoặc cm).',
      operationHtml: 'Áp suất thủy tĩnh tăng theo độ sâu <code>p = p₀ + D<sub>lỏng</sub>gh</code> làm áp lực chất lỏng ép lên mặt dưới của vật lớn hơn mặt trên; hợp lực thẳng đứng hướng lên luôn bằng đúng trọng lượng khối chất lỏng có thể tích bằng phần vật chìm.',
      applicationsHtml: 'Thiết kế tàu thủy, phao nổi và két dằn tàu ngầm, cân thủy tĩnh kiểm định độ tinh khiết kim loại quý, phù kế đo độ mặn/nồng độ dung dịch và cầu phao kỹ thuật.',
      examFormulas: {
        1: '<b>Bài 1:</b> Phương pháp cân thủy tĩnh: <code>F<sub>A</sub> = P − F</code> và tỉ số khối lượng riêng <code>D ÷ D₀ = P ÷ (P − F)</code>.',
        2: '<b>Bài 2:</b> Vật nổi trên mặt phân cách hai chất lỏng: tổng lực đẩy bằng tổng hai thành phần <code>D g V = D₁ g V₁ + D₂ g V₂</code>.',
        3: '<b>Bài 3:</b> Đòn bẩy nhúng trong chất lỏng: tính lực căng dây hiệu dụng <code>Tᵢ = (mᵢ − D₀Vᵢ)g</code> ở mỗi đầu rồi áp dụng <code>T₁ · OA = T₂ · OB</code>.',
        4: '<b>Bài 4:</b> So sánh thể tích nước chiếm chỗ khi vật nặng nằm trên thuyền nổi (<code>m ÷ D₀</code>) với khi chìm dưới đáy bể (<code>m ÷ D</code>).'
      }
    },
    103: {
      name: 'Công Thức Nhiệt Lượng & Phương Trình Cân Bằng Nhiệt Cô Lập',
      formulaHtml: `Q = m c Δt &nbsp; • &nbsp; ∑ Q<sub>tỏa</sub> = ∑ Q<sub>thu</sub> &nbsp; • &nbsp; H = ${F('Q<sub>ích</sub>', 'E<sub>tp</sub>')} × 100%`,
      symbolsHtml: '<code>Q</code>: nhiệt lượng trao đổi (J); <code>m</code>: khối lượng (kg); <code>c</code>: nhiệt dung riêng [J/(kg·K)]; <code>Δt</code>: độ biến thiên nhiệt độ (°C hoặc K); <code>C = mc</code>: nhiệt dung của vật (J/K); <code>H</code>: hiệu suất nhiệt (%).',
      operationHtml: 'Theo định luật bảo toàn năng lượng cho quá trình truyền nhiệt không sinh công cơ học, tổng nội năng giảm đi của các vật có nhiệt độ cao hơn bằng tổng nội năng tăng thêm của các vật có nhiệt độ thấp hơn cho đến khi toàn hệ san bằng về một nhiệt độ chung <code>t<sub>cb</sub></code>.',
      applicationsHtml: 'Nhiệt lượng kế đo nhiệt dung vật liệu, bộ thu nhiệt năng lượng mặt trời, két nước tản nhiệt ô tô – vi xử lý máy tính và thiết bị trao đổi nhiệt ngược chiều trong nhà máy hóa chất.',
      examFormulas: {
        1: '<b>Bài 1:</b> Gộp nhiệt dung vỏ bình và nước vào <code>C<sub>thu</sub> = m₁c₁ + m₂c₂</code> rồi cân bằng với <code>C<sub>tỏa</sub> = m₃c₃</code> của khối kim loại nóng.',
        2: '<b>Bài 2:</b> Dùng lần rót đầu tiên để xác định tỉ số khối lượng <code>M ÷ m</code>, sau đó áp dụng tính chất bảo toàn trạng thái đầu – cuối cho tổng số ca rót vào.',
        3: '<b>Bài 3:</b> Xét trong một đơn vị thời gian (1 phút = 60 s) để tính <code>Q<sub>ích</sub> = mc(t₂ − t₁)</code> và đối chiếu với <code>E<sub>tp</sub> = P₀Δτ</code>.',
        4: '<b>Bài 4:</b> Giải tuần tự từng bước cân bằng nhiệt không trộn lẫn, lưu ý sau bước 1 vật trung gian đã được nhấc ra khỏi hệ.'
      }
    },
    104: {
      name: 'Định Luật Truyền Thẳng, Phản Xạ Ánh Sáng & Nguyên Lý Ảnh Đối Xứng Gương Phẳng',
      formulaHtml: `i' = i &nbsp; • &nbsp; d<sub>ảnh</sub> = d<sub>vật</sub> &nbsp; • &nbsp; L<sub>min</sub> = (SI + IM)<sub>min</sub> = S'M`,
      symbolsHtml: '<code>i</code>: góc tới; <code>i\'</code>: góc phản xạ (cùng đo so với pháp tuyến tại điểm tới); <code>S\'</code>: ảnh ảo đối xứng của nguồn điểm <code>S</code> qua mặt phẳng gương; <code>d₁, d₂</code>: đường kính nguồn sáng rộng và vật cản.',
      operationHtml: 'Trong môi trường trong suốt và đồng tính, ánh sáng truyền theo đường thẳng tạo nên vùng bóng tối (tiếp tuyến ngoài) và bóng nửa tối (tiếp tuyến trong). Khi gặp gương phẳng, chùm tia phản xạ là chùm phân kỳ có đường kéo dài đồng quy tại ảnh ảo đối xứng với vật qua gương.',
      applicationsHtml: 'Giải thích nhật thực – nguyệt thực và thiết kế đèn mổ không hắt bóng trong phẫu thuật, kính tiềm vọng tàu ngầm, buồng gương kính vạn hoa và cảm biến căn chỉnh tia laser chính xác.',
      examFormulas: {
        1: '<b>Bài 1:</b> Dựng cặp tia tiếp tuyến ngoài đi qua mép cùng phía của nguồn và vật cản, dùng tam giác đồng dạng để tìm đường kính vùng bóng tối trên màn.',
        2: '<b>Bài 2:</b> Dựng ảnh ảo toàn thân qua gương phẳng và sử dụng tính chất đường trung bình của tam giác có đỉnh đặt tại mắt người quan sát.',
        3: '<b>Bài 3:</b> Lấy ảnh đối xứng <code>S\'</code> qua mặt gương để trải thẳng tổng đường đi gấp khúc <code>SI + IM = S\'M</code> rồi tính bằng định lý Pythagore.',
        4: '<b>Bài 4:</b> Phương pháp trải phẳng liên tiếp góc nêm hai gương <code>α</code> thành quạt các gương ảo <code>kα</code> nằm trong khoảng <code>(0°, 180°)</code>.'
      }
    },
    105: {
      name: 'Truyền Sóng Âm Đa Môi Trường & Phương Trình Khứ Hồi Tiếng Vang Sonar',
      formulaHtml: `v = λ f &nbsp; • &nbsp; 2h = v Δt &nbsp; (nguồn tĩnh) &nbsp; • &nbsp; s<sub>âm</sub> ± s<sub>nguồn</sub> = 2L`,
      symbolsHtml: '<code>v</code>: tốc độ truyền âm trong môi trường (m/s, thông thường <code>v<sub>rắn</sub> &gt; v<sub>lỏng</sub> &gt; v<sub>khí</sub></code>); <code>f</code>: tần số âm (Hz); <code>λ</code>: bước sóng (m); <code>Δt</code>: thời gian từ lúc phát xung tới lúc thu tiếng vang hoặc độ trễ giữa hai môi trường (s).',
      operationHtml: 'Sóng âm là dao động cơ học lan truyền qua môi trường đàn hồi (không truyền được trong chân không). Khi gặp mặt chắn cứng phẳng có kích thước lớn hơn bước sóng, sóng âm phản xạ trở lại tạo tiếng vang (tai người tách biệt được tiếng vang khi <code>Δt ≥ 1/15 s</code>).',
      applicationsHtml: 'Hệ thống Sonar đo bản đồ đáy đại dương và dò đàn cá, siêu âm chẩn đoán hình ảnh y khoa không xâm lấn, kiểm tra khuyết tật đường ống thép bằng sóng âm và cảm biến lùi ô tô.',
      examFormulas: {
        1: '<b>Bài 1:</b> Sonar nguồn đứng yên: xung siêu âm đi xuống và phản xạ đi lên nên <code>h = (v × Δt) ÷ 2</code>.',
        2: '<b>Bài 2:</b> Truyền âm một chiều qua hai môi trường song song (thép và không khí): <code>Δt = L ÷ v₁ − L ÷ v₂</code>.',
        3: '<b>Bài 3:</b> Tiếng vang từ hai vách núi song song: cộng dồn đúng thời điểm tuyệt đối của từng tiếng vang tính từ gốc phát âm rồi lấy <code>D = d₁ + d₂</code>.',
        4: '<b>Bài 4:</b> Tiếng vang khi nguồn kiêm máy thu chuyển động đều về phía vách phản xạ: phân biệt rõ khoảng cách lúc phát <code>L₀</code> và lúc thu <code>L₁ = L₀ − uΔt</code>.'
      }
    },
    106: {
      name: 'Độ Phân Giải Dụng Cụ Đo, Nguyên Lý Du Xích Vernier & Tuyến Tính Hóa Đồ Thị',
      formulaHtml: `ĐCNN = ${F('G₂ − G₁', 'n<sub>khoảng</sub>')} &nbsp; • &nbsp; Δ<sub>du xích</sub> = a − b = ${F('a', 'N')} &nbsp; • &nbsp; y = y₀ + κ x`,
      symbolsHtml: '<code>ĐCNN</code>: độ chia nhỏ nhất của thang đo; <code>Δ<sub>du xích</sub></code>: độ chính xác thước kẹp có <code>N</code> khoảng du xích ứng với <code>(N − 1)</code> khoảng thước chính <code>a</code>; <code>y₀</code>: tung độ gốc tại <code>x = 0</code>; <code>κ = Δy ÷ Δx</code>: hệ số góc đường thẳng thực nghiệm.',
      operationHtml: 'Để vượt giới hạn phân giải của thang đo thô, vật lý thực nghiệm sử dụng ba kỹ thuật nền tảng: (1) Đo gộp <code>N</code> vật/chu kỳ giống nhau để chia nhỏ sai số dụng cụ đi <code>N</code> lần; (2) So pha Vernier hai thang chia lệch nhau <code>1/N</code>; (3) Khớp đường thẳng tuyến tính và loại bỏ sai số thô (outlier) trước khi lấy trung bình.',
      applicationsHtml: 'Cơ khí chế tạo chính xác với thước cặp – panme, hiệu chuẩn cảm biến công nghiệp (loadcell, nhiệt điện trở), kiểm soát chất lượng phòng thí nghiệm ISO và xử lý dữ liệu nghiên cứu.',
      examFormulas: {
        1: '<b>Bài 1:</b> Tính <code>ĐCNN</code> từ số khoảng chia giữa hai mốc số, đọc thể tích dâng của <code>N</code> viên bi rồi chia cho <code>N</code>.',
        2: '<b>Bài 2:</b> Thước kẹp Vernier: <code>L = L<sub>nguyên trước vạch 0</sub> + k<sub>trùng</sub> × (a ÷ N)</code>.',
        3: '<b>Bài 3:</b> Đồ thị lò xo có tung độ gốc <code>ℓ₀ ≠ 0</code>: luôn dùng hiệu số vi sai <code>Δm ÷ Δℓ</code> từ hai điểm chuẩn và khử bì cốc rỗng.',
        4: '<b>Bài 4:</b> Nhận diện điểm đo sai số thô (đếm nhầm số chu kỳ), loại bỏ khỏi mẫu rồi tính trung bình cộng trên số lần đo hợp lệ còn lại.'
      }
    }
  };

  /* ========================================================================
     SƯ PHẠM SÂU 6 TRỤ CỘT CẤP ĐỘ 1 (101..106 × 4 BÀI)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_1 = {
    101: {
      theoryConditionsHtml: 'Công thức <code>x = x₀ + vₓ(t − t₀)</code> chỉ áp dụng trên từng khoảng thời gian mà vận tốc <code>vₓ</code> không đổi (không tăng tốc, không đổi chiều hay dừng nghỉ giữa chừng). Khi có điểm gãy (nghỉ hoặc đổi tốc độ), bắt buộc chia trục thời gian thành các miền con liên tục.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật hiện đại:</b> Trong hệ thống đường sắt cao tốc Shinkansen và tàu điện ngầm tự động, toàn bộ lịch trình chạy tàu, tránh tàu ở ga xép đều được kỹ sư thiết kế trực tiếp trên <i>Biểu đồ Ibry</i> (chính là đồ thị tọa độ – thời gian <code>x–t</code> nhiều đoàn tàu trên cùng mặt phẳng!).',
      problems: {
        1: {
          howToThinkHtml: 'Thấy một xe có giai đoạn dừng nghỉ từ <code>t = 1.0 h</code> đến <code>t = 1.5 h</code>, thao tác đầu tiên luôn là tính vị trí hai xe tại hai đầu đoạn nghỉ để khóa chắc chắn thời điểm gặp rơi vào miền nào.',
          theoryApplyHtml: 'Đưa gốc thời gian mới về <code>t₁ = 1.5 h</code> với khoảng cách đầu mới <code>Δx = 89 − 40 = 49 km</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu xe 2 chạy với tốc độ <code>v₂ = 70 km/h</code> (thay vì <code>30 km/h</code>), hãy chứng minh hai xe sẽ gặp nhau ngay trong lúc xe 1 đang dừng nghỉ tại mốc <code>40 km</code>!'
        },
        2: {
          howToThinkHtml: 'Tách cấu trúc lồng nhau từ trong ra ngoài: giải quyết cụm "hai nửa thời gian của nửa quãng đường sau" trước để thay nó bằng một tốc độ tương đương duy nhất <code>v₂₃</code>.',
          theoryApplyHtml: 'Áp dụng trung bình cộng cho phép chia đều thời gian và trung bình điều hòa cho phép chia đều quãng đường.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Chứng minh rằng với hai tốc độ khác nhau <code>v₁ ≠ v₂</code>, đi nửa thời gian với mỗi tốc độ luôn cho tốc độ trung bình <b>lớn hơn</b> đi nửa quãng đường với mỗi tốc độ (bất đẳng thức AM–HM)!'
        },
        3: {
          howToThinkHtml: 'Vẽ ngay hai hình chiếu đầu tàu và đuôi tàu tại thời điểm bắt đầu và kết thúc qua cầu để nhìn rõ quãng đường đầu tàu chạy là <code>L + L<sub>c</sub></code>.',
          theoryApplyHtml: 'Kết hợp phép cộng vận tốc tương đối (ngược chiều cộng, cùng chiều trừ) với kích thước hình học của vật.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu người đi bộ đi <i>cùng chiều</i> với đoàn tàu đó (<code>v₀ = 1.5 m/s</code>, <code>v = 20 m/s</code>, <code>L = 172 m</code>), đoàn tàu sẽ mất bao nhiêu giây để vượt qua người đi bộ?'
        },
        4: {
          howToThinkHtml: 'Khi gặp chuyển động đảo chiều liên hồi với tốc độ không đổi <code>u</code>, tuyệt đối không tính từng đoạn ngắn mà hỏi ngay: "Tổng thời gian vật đó chuyển động là bao lâu?".',
          theoryApplyHtml: 'Tính tổng thời gian gặp nhau của hai biên rồi trừ khoảng thời gian dừng sớm <code>15 phút = 0.25 giờ</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Hỏi từ lúc <code>7:00</code> đến lúc đáp xuống ở <code>t = 1.25 giờ</code>, chiếc drone đã kịp chạm mặt xe khách mấy lần?'
        }
      }
    },
    102: {
      theoryConditionsHtml: 'Công thức <code>F<sub>A</sub> = D<sub>lỏng</sub>gV<sub>chìm</sub></code> đòi hỏi chất lỏng phải tiếp xúc được với mặt dưới của vật để truyền áp suất thủy tĩnh hướng lên! Nếu một khối phẳng nhẵn ép khít hoàn toàn xuống đáy bình không cho nước lọt xuống dưới đáy thì lực đẩy Archimedes không còn tuân theo công thức chuẩn.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật hiện đại:</b> Tàu ngầm thám hiểm rãnh Mariana điều chỉnh độ nổi bằng hệ thống két dằn chính và phao bọt syntactic chịu áp suất hơn <code>1000 atm</code>, vận dụng chính xác sự chênh lệch khối lượng riêng giữa thân tàu và nước biển theo độ sâu.',
      problems: {
        1: {
          howToThinkHtml: 'Mỗi khi đề cho số chỉ lực kế ngoài không khí <code>P</code> và trong nước <code>F</code>, lập tức ghi <code>F<sub>A</sub> = P − F</code> — đây là chiếc chìa khóa mở ra thể tích <code>V</code> của mọi vật đặc hình thù bất kỳ.',
          theoryApplyHtml: 'Dùng tỉ số <code>D ÷ D₀ = P ÷ (P − F)</code> giúp tránh sai số làm tròn trung gian.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu bên trong khối hợp kim nhôm (<code>D<sub>Al</sub> = 2700 kg/m³</code>) có một lỗ rỗng kín chứa không khí làm số chỉ ngoài không khí là <code>13.5 N</code> nhưng số chỉ trong nước chỉ còn <code>7.5 N</code>, hãy tính thể tích phần rỗng bên trong vật!'
        },
        2: {
          howToThinkHtml: 'Trước khi viết phương trình hai lớp chất lỏng, luôn kiểm tra bề dày lớp chất lỏng trên (<code>12 cm</code>) có lớn hơn phần nhô vào nó của khối vật (<code>10 − h</code>) hay không.',
          theoryApplyHtml: 'Cộng hai lực đẩy Archimedes của phần ngập trong nước và phần ngập trong dầu cân bằng với trọng lượng khối gỗ.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu ban đầu khối gỗ chỉ nổi trên mặt nước (chưa có dầu, ngập <code>8.5 cm</code>), sau đó rót từ từ dầu (<code>750 kg/m³</code>) vào cho tới khi mặt dầu vừa ngang bằng mặt trên khối gỗ thì lớp dầu lúc đó dày bao nhiêu cm?'
        },
        3: {
          howToThinkHtml: 'Tách bài toán thành hai tầng rõ rệt: tầng dưới là cân bằng tĩnh học của từng quả cầu để tìm lực căng sợi dây treo; tầng trên là cân bằng mô-men của thanh đòn bẩy chỉ chịu hai lực căng dây đó.',
          theoryApplyHtml: 'Thay trọng lượng bằng lực căng hiệu dụng <code>Tᵢ = Pᵢ − F<sub>Ai</sub></code> trong quy tắc đòn bẩy.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu rút hết nước ra khỏi cả hai cốc để hai quả cầu treo ngoài không khí, phải dịch chuyển điểm tựa <code>O</code> về phía nào và dịch đi một đoạn bao nhiêu cm để đòn bẩy cân bằng trở lại?'
        },
        4: {
          howToThinkHtml: 'Bất cứ bài toán "thả vật từ thuyền xuống hồ" hay "đá tan trong cốc" nào cũng giải bằng cách so sánh <code>V<sub>nước bị chiếm trước</sub></code> và <code>V<sub>nước bị chiếm sau</sub></code>, tuyệt đối không đoán mò theo cảm tính!',
          theoryApplyHtml: 'Tách riêng phần thể tích nước bị chiếm do bản thân hộp (không đổi) và do vật mang trên hộp (<code>m ÷ D₀ → m ÷ D</code>).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay hòn bi thép bằng một cục bần nhẹ (<code>D<sub>bần</sub> = 250 kg/m³</code>) có cùng khối lượng rồi nhấc từ hộp thả xuống mặt nước trong bể, mực nước trong bể tăng, giảm hay giữ nguyên?'
        }
      }
    },
    103: {
      theoryConditionsHtml: 'Công thức <code>Q = mc(t₂ − t₁)</code> chỉ nghiệm đúng trong khoảng nhiệt độ mà chất <b>không xảy ra chuyển pha</b> (không nóng chảy, đông đặc, sôi hay ngưng tụ) và nhiệt dung riêng <code>c</code> coi như không đổi theo nhiệt độ.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật hiện đại:</b> Các trung tâm dữ liệu siêu máy tính AI hiện đại sử dụng hệ thống làm mát chất lỏng trực tiếp (Direct-to-Chip Liquid Cooling) kết hợp bộ trao đổi nhiệt ngược chiều thu hồi nhiệt thải để sưởi ấm tòa nhà với hiệu suất tổng thể trên <code>85%</code>.',
      problems: {
        1: {
          howToThinkHtml: 'Luôn kiểm tra xem bình chứa có khối lượng và nhiệt dung riêng được cho trong đề không — nếu có thì vỏ bình chính là "vật thu nhiệt thứ hai" song hành cùng nước!',
          theoryApplyHtml: 'Tính nhiệt dung gộp <code>C<sub>thu</sub> = m₁c₁ + m₂c₂ = 1900 J/K</code> rồi giải cân bằng với <code>C<sub>tỏa</sub> = 190 J/K</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Phải thả quả cầu đồng <code>500 g</code> được nung tới nhiệt độ tối thiểu bao nhiêu °C vào bình trên để nước trong bình vừa chạm tới điểm sôi <code>100 °C</code>?'
        },
        2: {
          howToThinkHtml: 'Khi đề không cho giá trị riêng của <code>M</code> và <code>m</code>, hãy biến một khối lượng làm đơn vị đo cho khối lượng kia (biểu diễn <code>M</code> theo <code>m</code> từ dữ kiện đầu).',
          theoryApplyHtml: 'Lợi dụng tính cộng tính của nội năng trong hệ cách nhiệt kín để xét thẳng trạng thái gộp sau 3 ca.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Với cùng bình nước trên, hỏi phải rót tổng cộng tối thiểu bao nhiêu ca nước nóng <code>80 °C</code> để nhiệt độ nước trong bình vượt quá <code>65 °C</code>?'
        },
        3: {
          howToThinkHtml: 'Khi bài toán cho lưu lượng theo thời gian (lít/phút) và công suất (W = J/s), hãy đưa tất cả về cùng một khoảng thời gian chuẩn (<code>60 s</code> hoặc <code>1 s</code>) ngay ở dòng đầu tiên.',
          theoryApplyHtml: 'Liên hệ công suất quang chiếu tới và tốc độ thu nhiệt của dòng lưu chất qua định nghĩa hiệu suất.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu muốn nước đi ra đạt <code>44 °C</code> (thay vì <code>36 °C</code>) trong cùng điều kiện nắng và hiệu suất <code>60%</code> như trên, ta phải điều chỉnh van để lưu lượng nước chảy qua ống bằng bao nhiêu lít/phút?'
        },
        4: {
          howToThinkHtml: 'Vẽ sơ đồ khối từng bước trao đổi nhiệt và gạch bỏ rõ phần vật chất đã được nhấc ra khỏi hệ sau mỗi bước để không cộng nhầm khối lượng.',
          theoryApplyHtml: 'Áp dụng hai lần liên tiếp phương trình cân bằng nhiệt nhị phân với tỉ số nhiệt dung <code>2 : 1</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu chia <code>2 kg</code> nước nóng <code>90 °C</code> thành <code>4 túi nhỏ</code> (mỗi túi <code>0.5 kg</code>) và thực hiện nhúng – nhấc tuần tự 4 bước vào bình A (<code>2 kg</code> ở <code>18 °C</code>), nhiệt độ cuối cùng của bình A sẽ vọt lên tới bao nhiêu °C?'
        }
      }
    },
    104: {
      theoryConditionsHtml: 'Định luật truyền thẳng ánh sáng chỉ đúng trong môi trường trong suốt, <b>đồng tính</b> (chiết suất không đổi) và khi kích thước vật cản/khe hẹp rất lớn so với bước sóng ánh sáng (bỏ qua nhiễu xạ sóng). Ảnh qua gương phẳng luôn là ảnh ảo, bằng vật và đối xứng qua mặt phẳng gương.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật hiện đại:</b> Đèn phẫu thuật không hắt bóng trong phòng mổ (Shadowless Surgical Lamp) ghép hàng chục chóa phản xạ LED trên một vòm rộng lớn hơn nhiều bàn tay phẫu thuật viên, khiến nón bóng tối co ngắn lại chỉ vài xentimét và vùng mổ luôn sáng rõ!',
      problems: {
        1: {
          howToThinkHtml: 'Phân biệt tức thì hai loại tia giới hạn: tia <b>không cắt trục ở giữa</b> sinh ra bóng tối hoàn toàn; tia <b>bắt chéo qua trục ở giữa</b> sinh ra vành ngoài bóng nửa tối.',
          theoryApplyHtml: 'Tỉ lệ đồng dạng độ tăng bán kính <code>(R<sub>t</sub> − r₂) ÷ L₂ = (r₂ − r₁) ÷ L₁</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong đúng hệ quang học của Bài 1, hãy tính diện tích của phần <i>vành khăn bóng nửa tối</i> in trên màn chắn (theo cm², để theo π)!'
        },
        2: {
          howToThinkHtml: 'Thay vì vẽ tia tới từ chân và đầu đập vào gương với góc phản xạ chưa biết vị trí, hãy dựng ảnh <code>A\'B\'</code> trước rồi nối thẳng từ ảnh tới mắt <code>M</code> — giao điểm với gương tự khắc thỏa mãn định luật phản xạ!',
          theoryApplyHtml: 'Đường trung bình trong tam giác <code>MA\'B\'</code> cho <code>IJ = A\'B\' ÷ 2</code> độc lập với khoảng cách đứng.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu chiếc gương cao <code>82 cm</code> bị treo cao hơn vị trí chuẩn <code>5 cm</code>, học sinh đứng lùi ra xa gương gấp đôi có giúp nhìn lại được gót chân không? Vì sao?'
        },
        3: {
          howToThinkHtml: 'Mọi bài toán tìm đường truyền tia sáng qua 1 hay nhiều lần phản xạ gương phẳng đều mở khóa bằng phép đối xứng trục qua mặt gương để duỗi đường gấp khúc thành đoạn thẳng.',
          theoryApplyHtml: 'Bảo toàn khoảng cách qua phép đối xứng trục <code>SI = S\'I</code> và thẳng hàng <code>S\'–I–M</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Điểm phản xạ <code>I</code> trên gương ở Bài 3 cách chân đường vuông góc <code>A</code> một đoạn bằng bao nhiêu xentimét?'
        },
        4: {
          howToThinkHtml: 'Khi tia sáng phản xạ lặp đi lặp lại giữa hai gương hợp góc <code>α</code>, đừng vẽ tay từng tia trên một góc hẹp dễ nhầm — hãy trải quạt các gương ảo góc <code>kα</code> và kẻ một đường thẳng duy nhất!',
          theoryApplyHtml: 'Đếm số bội nguyên dương <code>k</code> thỏa mãn <code>0° &lt; kα &lt; 180°</code> đối với tia tới song song một gương.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu góc giữa hai gương là <code>α = 20°</code> (thay vì <code>18°</code>) và tia tới vẫn đi song song với gương <code>G₁</code>, hỏi tia sáng phản xạ tổng cộng bao nhiêu lần và tia ló cuối cùng hợp với tia tới góc bao nhiêu độ?'
        }
      }
    },
    105: {
      theoryConditionsHtml: 'Tốc độ truyền âm phụ thuộc vào bản chất và nhiệt độ của môi trường (trong không khí <code>v ≈ 331 + 0.6 t(°C)</code> m/s), không phụ thuộc vào tần số âm trong môi trường không tán sắc. Khi nguồn hoặc vật phản xạ chuyển động, tuyệt đối không áp công thức tĩnh <code>2L = vΔt</code> mà phải tách rõ vị trí tại thời điểm phát và thời điểm thu.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật hiện đại:</b> Tàu khảo sát biển sâu hiện đại dùng hệ thống <i>Multibeam Echosounder</i> phát đồng thời hàng trăm chùm tia siêu âm hình quạt dưới đáy tàu để dựng bản đồ địa hình 3D đáy đại dương độ phân giải từng mét!',
      problems: {
        1: {
          howToThinkHtml: 'Kiểm tra hai câu hỏi: (1) Sóng đi 1 chiều hay đi – về khứ hồi? (Khứ hồi ⇒ chia 2); (2) Nguồn/đầu thu đứng yên hay đang chạy? (Đứng yên ⇒ hai chiều bằng nhau).',
          theoryApplyHtml: 'Quãng đường khứ hồi đối xứng <code>2h = vΔt</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Với tần số siêu âm <code>f = 40 kHz</code> và tốc độ <code>v = 1500 m/s</code> trong Bài 1, trên chiều sâu cột nước <code>h = 1350 m</code> chứa bao nhiêu bước sóng siêu âm?'
        },
        2: {
          howToThinkHtml: 'Phân biệt bài toán "hai môi trường truyền song song một chiều" với bài toán "tiếng vang hai chiều": tiếng búa chỉ truyền từ đầu nọ sang đầu kia của ống thép (1 lần chiều dài <code>L</code>).',
          theoryApplyHtml: 'Phương trình độ trễ thời gian <code>L(1/v₁ − 1/v₂) = Δt</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Một ống thép phải dài tối thiểu bao nhiêu mét để tai người ở đầu kia bắt đầu phân biệt được hai tiếng gõ rời nhau (biết tai người phân biệt được hai âm cách nhau ít nhất <code>Δt<sub>min</sub> = 1/15 s</code>)?'
        },
        3: {
          howToThinkHtml: 'Gạch chân ngay từ "sau đó thêm" hay "kể từ lúc phát" để chuyển toàn bộ dữ kiện về trục thời gian tuyệt đối xuất phát từ gốc <code>t = 0</code>.',
          theoryApplyHtml: 'Cộng hai khoảng cách khứ hồi độc lập <code>D = v(t₁ + t₂) ÷ 2</code> sau khi kiểm chứng chưa có phản xạ bậc 2.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong hẻm núi Bài 3, hãy xác định thời điểm xuất hiện tiếng vang thứ 3 và tiếng vang thứ 4 kể từ lúc nổ pháo hiệu!'
        },
        4: {
          howToThinkHtml: 'Vẽ ngay 3 điểm thẳng hàng <code>A</code> (kéo còi) – <code>B</code> (nghe vang) – <code>H</code> (vách núi) và khoanh tròn đoạn đề hỏi (<code>BH</code> hay <code>AH</code>) trước khi đặt bút giải!',
          theoryApplyHtml: 'Hiệu quãng đường sóng âm và tàu hỏa cho trực tiếp hai lần khoảng cách lúc thu: <code>2 L₁ = (v − u)Δt</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu đoàn tàu chạy <i>ra xa</i> vách núi với tốc độ <code>u = 20 m/s</code>, kéo còi lúc cách vách núi <code>680 m</code>, thì sau bao nhiêu giây người lái tàu mới nghe thấy tiếng còi vang đuổi kịp mình?'
        }
      }
    },
    106: {
      theoryConditionsHtml: 'Khi đọc thang đo tương tự (analog), mắt phải nhìn theo phương vuông góc với mặt chia độ để tránh <b>sai số thị sai (parallax error)</b>. Với đường thẳng thực nghiệm <code>y = y₀ + κx</code> có tung độ gốc <code>y₀ ≠ 0</code>, chỉ các hiệu biến thiên <code>Δy</code> và <code>Δx</code> mới tỉ lệ thuận với nhau.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật hiện đại:</b> Quy tắc loại bỏ điểm dị biệt (như tiêu chuẩn thống kê Chauvenet và quy tắc 3σ) là thuật toán lọc nhiễu bắt buộc trong mọi phần mềm xử lý tín hiệu cảm biến LIDAR xe tự hành và thiết bị đo lường chuẩn quốc gia.',
      problems: {
        1: {
          howToThinkHtml: 'Trước khi đọc bất kỳ vạch nào trên bình chia độ, nhiệt kế hay ampe kế kim, bước số 1 bất di bất dịch là tính <code>ĐCNN = Hiệu hai mốc số ÷ Số khoảng chia giữa chúng</code>.',
          theoryApplyHtml: 'Kỹ thuật đo gộp <code>N = 20</code> mẫu giống nhau giúp đo chính xác đại lượng nhỏ hơn cả ĐCNN.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu dùng cân điện tử cân cả 20 viên bi thép ở Bài 1 được tổng khối lượng <code>234 g</code>, hãy tính khối lượng riêng của loại thép làm bi!'
        },
        2: {
          howToThinkHtml: 'Tách phép đọc thước kẹp thành hai nửa độc lập: vạch <code>0</code> du xích chỉ dùng để lấy <i>phần nguyên mm đứng trước nó</i>; còn phần lẻ <code>0.xx mm</code> lấy hoàn toàn từ <i>số thứ tự vạch du xích thẳng hàng nhất</i>.',
          theoryApplyHtml: 'Công thức du xích tổng quát <code>d = L₀ + k × (a ÷ N)</code> với <code>a = 1 mm, N = 20</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Có loại thước kẹp cơ khí chính xác cao chia du xích thành <code>N = 50 khoảng</code> ứng với <code>49 mm</code> trên thước chính. Độ chính xác của thước đó bằng bao nhiêu mm?'
        },
        3: {
          howToThinkHtml: 'Nhìn hai cặp số liệu chuẩn của lò xo, tính ngay độ dốc <code>Δm ÷ Δℓ</code> (hoặc <code>Δℓ ÷ Δm</code>) — không bao giờ lấy <code>m₁ ÷ ℓ₁</code>!',
          theoryApplyHtml: 'Trừ bì trực tiếp bằng độ dãn tăng thêm khi rót mẫu vào cốc <code>m<sub>dd</sub> = κ(ℓ<sub>t</sub> − ℓ<sub>c</sub>)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu giới hạn đàn hồi tối đa của lò xo trong Bài 3 là tới chiều dài <code>ℓ<sub>max</sub> = 29.0 cm</code>, hỏi dung dịch đặt vào chiếc cốc <code>200 cm³</code> trên có thể có khối lượng riêng tối đa bằng bao nhiêu kg/m³ mà không làm hỏng lò xo?'
        },
        4: {
          howToThinkHtml: 'Trước khi bấm máy cộng trung bình một bảng số liệu thực nghiệm, luôn rà mắt kiểm tra độ chụm của các điểm đo xem có điểm nào văng ra khỏi đám mây ngẫu nhiên hay không.',
          theoryApplyHtml: 'Loại bỏ sai số thô <code>t₄</code>, cập nhật lại cỡ mẫu hợp lệ <code>n = 4</code> rồi chia cho số chu kỳ <code>N = 20</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính sai số tuyệt đối trung bình <code>Δt̅ = (|t₁ − t<sub>tb</sub>| + |t₂ − t<sub>tb</sub>| + |t₃ − t<sub>tb</sub>| + |t₅ − t<sub>tb</sub>|) ÷ 4</code> của 4 lần đo hợp lệ và suy ra sai số ngẫu nhiên trên chu kỳ <code>ΔT</code>!'
        }
      }
    }
  };
})();
