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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi một xe có giai đoạn dừng nghỉ, đường biểu diễn tọa độ <code>x₁(t)</code> là một <b>đường gấp khúc</b> (có đoạn nằm ngang song song trục thời gian), nên ta không thể áp một công thức đơn nhất cho toàn hành trình từ <code>t = 0</code> nếu chưa tách mốc chuyển trạng thái.</p>
        <ol>
          <li><b>Bước mở khóa 1 (Chốt mốc kết thúc nghỉ <code>t = 1.5 h</code>):</b> Kiểm tra vị trí hai xe tại <code>t = 1.5 h</code> để xác nhận xe 2 chưa đi tới chỗ xe 1 đang đỗ.</li>
          <li><b>Bước mở khóa 2 (Đưa về bài toán gặp nhau chuẩn):</b> Từ <code>t = 1.5 h</code> trở đi, hai xe chuyển động đều ngược chiều không nghỉ trên phần khoảng cách còn lại.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Tách mốc trạng thái ★',
          title: 'Xét vị trí hai xe tại thời điểm kết thúc nghỉ t = 1.5 giờ',
          bodyHtml: `
            <p><b>Bước 1 (Chọn hệ quy chiếu):</b> Chọn trục tọa độ <code>Ox</code> trùng với đường thẳng <code>AB</code>, gốc <code>O ≡ A</code>, chiều dương từ <code>A</code> đến <code>B</code>, gốc thời gian <code>t = 0</code> lúc hai xe xuất phát.</p>
            <p><b>Bước 2 (Xác định vị trí tại mốc <code>t₁ = 1.5 h</code>):</b> Trong <code>1.0 h</code> đầu xe 1 đi được <code>40 × 1.0 = 40 km</code> rồi đứng yên tại tọa độ <code>x₁ = 40 km</code> đến <code>t₁ = 1.5 h</code>. Lúc <code>t₁ = 1.5 h</code>, xe 2 đang ở tọa độ:</p>
            <div class="math-block">x₂(1.5) = 134 − 30 × 1.5 = 89 km &gt; 40 km</div>
            <p>Vậy hai xe chưa gặp nhau trước <code>1.5 h</code>, và khoảng cách giữa chúng lúc <code>t₁ = 1.5 h</code> là <code>Δx = 89 − 40 = 49 km</code>.</p>
            <p><b>Bước 3 (Tính thời gian và tọa độ gặp nhau):</b> Kể từ mốc <code>1.5 h</code>, hai xe tiến lại gần nhau với tổng tốc độ <code>v₁ + v₂ = 40 + 30 = 70 km/h</code>. Thời gian đi thêm tới lúc gặp nhau là:</p>
            <div class="math-block">Δt = ${F('Δx', 'v₁ + v₂')} = ${F('49', '70')} = 0.7 giờ</div>
            <p>Khoảng cách từ <code>A</code> đến vị trí gặp nhau là <code>x<sub>g</sub> = 40 + 40 × 0.7 = 68 km</code> (tại thời điểm <code>t<sub>g</sub> = 1.5 + 0.7 = 2.2 giờ</code>).</p>
          `
        },
        {
          tab: 'Cách 2: Bù quãng đường ảo',
          title: 'Quy đổi thời gian xe 1 nghỉ thành quãng đường xe 2 đi trước',
          bodyHtml: `
            <p><b>Bước 1 (Tư duy bất biến thời gian thực chạy):</b> Trước khi gặp nhau (vì điểm gặp xảy ra sau lúc nghỉ), xe 1 nghỉ mất <code>t<sub>nghỉ</sub> = 0.5 h</code>. Trong <code>0.5 h</code> xe 1 đứng yên đó, riêng xe 2 đã thu hẹp khoảng cách được <code>s₀ = v₂ × t<sub>nghỉ</sub> = 30 × 0.5 = 15 km</code>.</p>
            <p><b>Bước 2 (Tổng quãng đường hai xe cùng chạy):</b> Phần quãng đường còn lại mà hai xe thực sự <i>cùng chuyển động</i> để khép kín là <code>S' = 134 − 15 = 119 km</code>. Thời gian thực chạy của xe 1 là:</p>
            <div class="math-block">t<sub>chạy1</sub> = ${F('119', '40 + 30')} = ${F('119', '70')} = 1.7 giờ</div>
            <p><b>Bước 3 (Suy ra vị trí gặp):</b> Quãng đường xe 1 đi được từ <code>A</code> chính là <code>x<sub>g</sub> = v₁ × t<sub>chạy1</sub> = 40 × 1.7 = 68 km</code> (với <code>t<sub>chạy1</sub> = 1.7 h &gt; 1.0 h</code> nên giả thiết gặp sau khi nghỉ hoàn toàn thỏa mãn).</p>
          `
        }
      ],
      finalAnswerHtml: 'Hai xe gặp nhau tại vị trí cách trạm <code>A</code> một khoảng <code>68 km</code> (lúc <code>t = 2.2 giờ</code>).',
      answerCalcHtml: '<code>Δx(1.5 h) = (134 − 45) − 40 = 49 km</code> ⇒ <code>Δt = 49 ÷ 70 = 0.7 h</code> ⇒ <code>x<sub>g</sub> = 40 + 40 × 0.7 = 68 km</code>.',
      answerVerifyHtml: 'Kiểm tra từ phía xe 2 trong tổng thời gian <code>t = 2.2 h</code>: tọa độ xe 2 là <code>134 − 30 × 2.2 = 134 − 66 = 68 km</code>, trùng khít tọa độ xe 1.',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p>Sai lầm phổ biến nhất là viết phương trình đường thẳng <code>x₁ = 40(t − 0.5)</code> ngay từ <code>t = 0</code> mà <b>không kiểm tra</b> xem giao điểm rơi vào trước, trong hay sau khoảng nghỉ <code>[1.0 h; 1.5 h]</code>. Nếu xe 2 chạy rất nhanh và gặp xe 1 ngay lúc xe 1 đang đỗ thì công thức bù thời gian sẽ cho kết quả sai.</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Tốc độ trung bình luôn được định nghĩa duy nhất bởi <code>v<sub>tb</sub> = S ÷ t</code>. Chia đều theo <i>thời gian</i> cho phép lấy trung bình cộng tốc độ, còn chia đều theo <i>quãng đường</i> dẫn tới trung bình điều hòa.</p>
          <ol>
            <li><b>Gộp chặng nửa sau (chia theo thời gian):</b> Tìm tốc độ trung bình tương đương <code>v₂₃</code> trên nửa quãng đường sau.</li>
            <li><b>Gộp toàn tuyến (chia theo quãng đường):</b> Ghép nửa đầu (<code>v₁</code>) với nửa sau (<code>v₂₃</code>) có cùng độ dài <code>S ÷ 2</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tốc độ trung bình trên nửa quãng đường sau):</b> Gọi độ dài cả quãng đường là <code>2s</code> (mỗi nửa dài <code>s</code>) và thời gian đi nửa quãng đường sau là <code>2τ</code>. Khi đó:</p>
          <div class="math-block">s = v₂τ + v₃τ = (50 + 70)τ = 120τ ⇒ v₂₃ = ${F('s', '2τ')} = ${F('50 + 70', '2')} = 60 km/h</div>
          <p><b>Bước 2 (Thời gian đi từng nửa quãng đường):</b> Thời gian đi nửa đầu là <code>t₁ = s ÷ 30</code>; thời gian đi nửa sau là <code>t₂ = s ÷ 60</code>.</p>
          <p><b>Bước 3 (Tốc độ trung bình toàn tuyến):</b></p>
          <div class="math-block">v<sub>tb</sub> = ${F('2s', 't₁ + t₂')} = ${F('2s', F('s', '30') + ' + ' + F('s', '60'))} = ${F('2', F('2 + 1', '60'))} = ${F('120', '3')} = 40 km/h</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Chuẩn hóa quãng đường mẫu <code>MN = 120 km</code>):</b> Vì kết quả không phụ thuộc độ dài <code>MN</code>, chọn <code>MN = 120 km</code> (mỗi nửa dài <code>60 km</code>). Nửa đầu đi hết <code>60 ÷ 30 = 2.0 h</code>. Ở nửa sau dài <code>60 km</code>: <code>50τ + 70τ = 60 ⇒ τ = 0.5 h</code>, nên tổng thời gian nửa sau là <code>2τ = 1.0 h</code>. Tổng thời gian cả chuyến là <code>2.0 + 1.0 = 3.0 h</code> ⇒ <code>v<sub>tb</sub> = 120 ÷ 3.0 = 40 km/h</code>.</p>
        `,
        finalAnswerHtml: 'Tốc độ trung bình trên toàn bộ quãng đường <code>MN</code> là <code>v<sub>tb</sub> = 40 km/h</code>.',
        answerCalcHtml: '<code>v₂₃ = (50 + 70) ÷ 2 = 60 km/h</code> ⇒ <code>v<sub>tb</sub> = (2 × 30 × 60) ÷ (30 + 60) = 3600 ÷ 90 = 40 km/h</code>.',
        answerVerifyHtml: 'Vì xe tốn gấp đôi thời gian ở chặng chậm <code>30 km/h</code> so với chặng nhanh <code>60 km/h</code>, tốc độ trung bình phải kéo lệch về phía 30: <code>(2 × 30 + 1 × 60) ÷ 3 = 40 km/h</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm trung bình cộng với trung bình điều hòa</div>
          <p>Học sinh rất dễ lấy trung bình cộng cả ba số <code>(30 + 50 + 70) ÷ 3 = 50 km/h</code>, hoặc dùng trung bình điều hòa cho hai chặng sau (vốn chia đôi theo <i>thời gian</i> chứ không phải theo quãng đường). Luôn kiểm tra đề chia theo <b>quãng đường</b> hay theo <b>thời gian</b>!</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Khi vật chuyển động có chiều dài <code>L</code> không thể coi là chất điểm, ta phải gắn một <b>điểm mốc cố định</b> (như đầu tàu) để đo quãng đường thực sự đi được.</p>
          <ol>
            <li><b>Đổi đơn vị đồng nhất SI:</b> <code>v₀ = 5.4 ÷ 3.6 = 1.5 m/s</code>.</li>
            <li><b>Lập hệ hai phương trình hai ẩn <code>(v, L)</code>:</b> Một phương trình cho vận tốc tương đối với người đi bộ, một phương trình cho quãng đường <code>L + L<sub>c</sub></code> qua cầu.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Đổi đơn vị chuẩn SI):</b> Tốc độ của người đi bộ là <code>v₀ = 5.4 ÷ 3.6 = 1.5 m/s</code>.</p>
          <p><b>Bước 2 (Xét quá trình tàu vượt người đi bộ ngược chiều):</b> Tốc độ của tàu đối với người đi bộ là <code>v + v₀ = v + 1.5</code> (m/s). Để cả đoàn tàu dài <code>L</code> vượt hết qua người đó trong <code>t₁ = 8 s</code>:</p>
          <div class="math-block">L = (v + 1.5) × 8 = 8v + 12 &nbsp; (1)</div>
          <p><b>Bước 3 (Xét quá trình tàu đi qua cầu):</b> Từ lúc đầu tàu chạm đầu cầu tới khi đuôi tàu rời cuối cầu, đầu tàu đã đi được quãng đường <code>L + L<sub>c</sub> = L + 328</code> (m) trong <code>t₂ = 25 s</code>:</p>
          <div class="math-block">L + 328 = 25v &nbsp; (2)</div>
          <p>Thay <code>(1)</code> vào <code>(2)</code>: <code>8v + 12 + 328 = 25v ⇒ 17v = 340 ⇒ v = 20 m/s</code> (tức <code>72 km/h</code>). Thay ngược vào <code>(1)</code> thu được chiều dài đoàn tàu <code>L = (20 + 1.5) × 8 = 172 m</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Khử ẩn <code>L</code> trực tiếp bằng hiệu quãng đường):</b> Trong <code>8 s</code> tàu đi được <code>8v</code> còn người đi ngược được <code>1.5 × 8 = 12 m</code> nên <code>L = 8v + 12</code>. Khi qua cầu trong <code>25 s</code>, tàu đi được <code>25v = L + 328</code>. Hiệu quãng đường tàu chạy giữa hai lần đo là <code>(25 − 8)v = 328 + 12 = 340 m ⇒ v = 340 ÷ 17 = 20 m/s ⇒ L = 25 × 20 − 328 = 172 m</code>.</p>
        `,
        finalAnswerHtml: 'Đoàn tàu có chiều dài <code>L = 172 m</code> (chạy với tốc độ <code>v = 20 m/s = 72 km/h</code>).',
        answerCalcHtml: '<code>17v = 328 + 1.5 × 8 = 340 ⇒ v = 20 m/s</code> ⇒ <code>L = 21.5 × 8 = 172 m</code>.',
        answerVerifyHtml: 'Kiểm tra lại cả hai dữ kiện: vượt người <code>172 ÷ (20 + 1.5) = 8 s</code>; qua cầu <code>(172 + 328) ÷ 20 = 500 ÷ 20 = 25 s</code> (khớp tuyệt đối).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên cộng chiều dài đoàn tàu khi qua cầu</div>
          <p>Hai lỗi kinh điển: (1) Viết <code>328 = 25v</code> vì quên rằng khi đầu tàu tới cuối cầu thì thân tàu vẫn còn nằm hoàn toàn trên cầu; (2) Lấy <code>v − v₀</code> thay vì <code>v + v₀</code> cho chuyển động ngược chiều hoặc quên đổi <code>5.4 km/h → 1.5 m/s</code>.</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Đây là biến thể hiện đại của bài toán von Neumann. Thay vì cộng chuỗi hình học vô hạn các đoạn gấp khúc, ta chuyển sang <b>bất biến thời gian</b>: khi tốc độ <code>u</code> không đổi, quãng đường chỉ phụ thuộc vào tổng thời gian bay <code>t<sub>bay</sub></code>.</p>
          <ol>
            <li><b>Tìm thời điểm hai xe gặp nhau:</b> <code>T = PQ ÷ (v₁ + v₂)</code>.</li>
            <li><b>Trừ khoảng ngắt sạc pin cuối:</b> <code>t<sub>bay</sub> = T − 0.25 giờ</code> ⇒ <code>S = u × t<sub>bay</sub></code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thời gian từ lúc xuất phát đến khi hai xe gặp nhau):</b> Hai xe chuyển động thẳng đều ngược chiều nên khoảng cách <code>96 km</code> được khép kín với tốc độ tiếp cận <code>v₁ + v₂ = 28 + 36 = 64 km/h</code>:</p>
          <div class="math-block">T = ${F('PQ', 'v₁ + v₂')} = ${F('96', '64')} = 1.5 giờ</div>
          <p><b>Bước 2 (Thời gian drone thực sự bay trên không):</b> Đổi <code>15 phút = 0.25 giờ</code>. Vì drone hạ cánh xuống xe tải trước lúc hai xe gặp nhau <code>0.25 giờ</code>, tổng thời gian drone tự bay là:</p>
          <div class="math-block">t<sub>bay</sub> = T − 0.25 = 1.5 − 0.25 = 1.25 giờ</div>
          <p><b>Bước 3 (Tổng quãng đường drone tự bay):</b> Trong suốt <code>1.25 giờ</code> đó, drone luôn bay với tốc độ không đổi <code>u = 60 km/h</code> nên <code>S = u × t<sub>bay</sub> = 60 × 1.25 = 75 km</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính qua khoảng cách giữa hai xe lúc drone hạ cánh):</b> Khi còn cách lúc gặp nhau <code>0.25 giờ</code>, khoảng cách giữa hai xe là <code>d = (28 + 36) × 0.25 = 16 km</code>. Như vậy trong khoảng thời gian drone đang bay, hai xe đã thu hẹp khoảng cách một lượng <code>96 − 16 = 80 km</code>. Tỉ số tốc độ của drone so với tốc độ tiếp cận hai xe là <code>60 ÷ 64 = 15/16</code>, suy ra quãng đường drone bay được là <code>S = 80 × (15/16) = 75 km</code>.</p>
        `,
        finalAnswerHtml: 'Tổng quãng đường drone đã tự bay trên không là <code>S = 75 km</code>.',
        answerCalcHtml: '<code>T = 96 ÷ (28 + 36) = 1.5 h</code> ⇒ <code>t<sub>bay</sub> = 1.5 − 0.25 = 1.25 h</code> ⇒ <code>S = 60 × 1.25 = 75 km</code>.',
        answerVerifyHtml: 'Kiểm tra chặng đầu: drone gặp xe khách lần 1 lúc <code>t₁ = 96 ÷ (60 + 36) = 1.0 h &lt; 1.25 h</code>, quay lại gặp xe tải lúc <code>1.0 + 32 ÷ (60 + 28) ≈ 1.36 h &gt; 1.25 h</code> — thực tế drone chỉ cần được điều khiển đáp hoặc thu hồi; nếu hiểu đề là drone hạ cánh ở mốc <code>t = 1.25 h</code> thì tốc độ không đổi <code>60 km/h</code> luôn cho đúng <code>60 × 1.25 = 75 km</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Nhân máy móc 60 × 1.5 = 90 km</div>
          <p>Học sinh thuộc lòng bài toán con ruồi cổ điển thường hấp tấp lấy ngay <code>60 × 1.5 = 90 km</code> mà bỏ sót dữ kiện dừng bay trước <code>15 phút</code>, hoặc quên đổi <code>15 phút = 0.25 giờ</code> (lấy nhầm <code>1.5 − 0.15 = 1.35 giờ</code>)!</p>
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Đây chính là phương pháp <b>cân thủy tĩnh</b> mà Archimedes dùng để kiểm định vương miện vàng. Vật đặc không cần có hình dạng hình học đều đặn vẫn đo được chính xác thể tích nhờ lượng nước bị nó chiếm chỗ!</p>
        <ol>
          <li><b>Bước mở khóa 1:</b> Tách lực đẩy Archimedes từ hiệu hai số chỉ lực kế: <code>F<sub>A</sub> = P − F</code>.</li>
          <li><b>Bước mở khóa 2:</b> Lập tỉ số không thứ nguyên <code>P ÷ F<sub>A</sub> = D ÷ D₀</code> để triệt tiêu cả <code>g</code> và <code>V</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Tính qua thể tích V ★',
          title: 'Xác định lực đẩy Archimedes, thể tích và khối lượng vật',
          bodyHtml: `
            <p><b>Bước 1 (Tính lực đẩy Archimedes):</b> Khi vật nhúng chìm hoàn toàn và cân bằng, hợp lực bằng không nên <code>F + F<sub>A</sub> = P</code>, suy ra:</p>
            <div class="math-block">F<sub>A</sub> = P − F = 13.5 − 8.5 = 5.0 N</div>
            <p><b>Bước 2 (Tính thể tích khối hợp kim):</b> Trọng lượng riêng của nước là <code>d₀ = D₀ × g = 1000 × 10 = 10000 N/m³</code>. Vì vật chìm hoàn toàn nên thể tích vật bằng thể tích nước bị chiếm chỗ:</p>
            <div class="math-block">V = ${F('F<sub>A</sub>', 'd₀')} = ${F('5.0', '10000')} = 5 × 10⁻⁴ m³ &nbsp; (500 cm³)</div>
            <p><b>Bước 3 (Tính khối lượng và khối lượng riêng):</b> Khối lượng của vật là <code>m = P ÷ g = 13.5 ÷ 10 = 1.35 kg</code>. Vậy khối lượng riêng của hợp kim là:</p>
            <div class="math-block">D = ${F('m', 'V')} = ${F('1.35', '5 × 10⁻⁴')} = 2700 kg/m³</div>
          `
        },
        {
          tab: 'Cách 2: Tỉ số trọng lượng riêng',
          title: 'Triệt tiêu V và g bằng tỉ số trực tiếp P ÷ F<sub>A</sub>',
          bodyHtml: `
            <p><b>Bước 1 (Lập tỉ số bất biến):</b> Cùng một thể tích <code>V</code>, trọng lượng của vật là <code>P = D g V</code> còn lực đẩy của nước khi vật chìm hoàn toàn là <code>F<sub>A</sub> = D₀ g V</code>. Chia vế theo vế ta được công thức cân thủy tĩnh tổng quát:</p>
            <div class="math-block">${F('D', 'D₀')} = ${F('P', 'F<sub>A</sub>')} = ${F('P', 'P − F')}</div>
            <p><b>Bước 2 (Thay số một dòng):</b> <code>D = 1000 × 13.5 ÷ (13.5 − 8.5) = 1000 × (13.5 ÷ 5.0) = 1000 × 2.7 = 2700 kg/m³</code> (tương ứng hợp kim nhôm).</p>
          `
        }
      ],
      finalAnswerHtml: 'Khối lượng riêng của khối hợp kim là <code>D = 2700 kg/m³</code>.',
      answerCalcHtml: '<code>F<sub>A</sub> = 13.5 − 8.5 = 5.0 N</code> ⇒ <code>D = 1000 × (13.5 ÷ 5.0) = 2700 kg/m³</code>.',
      answerVerifyHtml: 'Kiểm tra ngược: vật <code>500 cm³</code> có <code>D = 2700 kg/m³</code> nặng <code>1.35 kg → P = 13.5 N</code>; đẩy <code>500 cm³</code> nước cho <code>F<sub>A</sub> = 5.0 N</code> ⇒ số chỉ lực kế còn <code>8.5 N</code>.',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p>Nhiều học sinh nhầm <b>số chỉ lực kế trong nước</b> <code>F = 8.5 N</code> chính là lực đẩy Archimedes <code>F<sub>A</sub></code>, dẫn đến tính sai <code>D = 1000 × 13.5 ÷ 8.5 ≈ 1588 kg/m³</code>! Hãy nhớ: <code>F</code> là lực căng dây còn lại, còn <code>F<sub>A</sub> = P − F</code> mới là phần lực nước nâng đỡ.</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Bản chất của lực đẩy Archimedes là hiệu áp suất thủy tĩnh giữa mặt dưới và mặt trên của khối hộp. Khi khối hộp nằm vắt ngang mặt phân cách hai chất lỏng, tổng lực đẩy bằng tổng lực đẩy Archimedes tính riêng cho từng phần thể tích ngập trong mỗi chất lỏng.</p>
          <ol>
            <li><b>Chia thể tích theo chiều cao:</b> <code>V₁ = S × h</code> (trong nước) và <code>V₂ = S × (10 − h)</code> (trong dầu).</li>
            <li><b>Cân bằng lực:</b> <code>D × a = D₁ × h + D₂ × (a − h)</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân tích trạng thái ngập):</b> Vì <code>D₂ = 750 kg/m³ &lt; D = 850 kg/m³ &lt; D₁ = 1000 kg/m³</code> nên khối gỗ chìm qua dầu nhưng nổi trên nước, lơ lửng tại mặt phân cách. Do lớp dầu dày <code>12 cm &gt; 10 cm</code>, toàn bộ khối gỗ không nhô ra ngoài không khí. Gọi <code>S = a²</code> là diện tích đáy và <code>h</code> (cm) là chiều cao ngập trong nước thì chiều cao nằm trong dầu là <code>a − h = 10 − h</code> (cm).</p>
          <p><b>Bước 2 (Phương trình cân bằng lực):</b> Trọng lượng khối gỗ cân bằng với tổng lực đẩy của nước và dầu:</p>
          <div class="math-block">D g (S a) = D₁ g (S h) + D₂ g S (a − h)</div>
          <p><b>Bước 3 (Rút gọn và giải tìm <code>h</code>):</b> Chia hai vế cho <code>g S</code>:</p>
          <div class="math-block">850 × 10 = 1000h + 750(10 − h) ⇒ 8500 = 7500 + 250h ⇒ h = ${F('1000', '250')} = 4 cm</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Quy tắc đường chéo / Đòn bẩy khối lượng riêng):</b> Khối lượng riêng trung bình của môi trường bao quanh khối gỗ phải bằng đúng <code>D = 850 kg/m³</code>. Tỉ lệ phần thể tích trong nước (<code>1000</code>) và trong dầu (<code>750</code>) tỉ lệ nghịch với khoảng cách tới <code>850</code>: <code>h : (10 − h) = (850 − 750) : (1000 − 850) = 100 : 150 = 2 : 3</code>. Với tổng <code>10 cm</code> chia theo tỉ lệ <code>2 : 3</code>, ta được ngay <code>h = 4 cm</code> (trong nước) và <code>6 cm</code> (trong dầu).</p>
        `,
        finalAnswerHtml: 'Chiều cao phần khối gỗ ngập trong lớp nước là <code>h = 4 cm</code> (phần nằm trong dầu là <code>6 cm</code>).',
        answerCalcHtml: '<code>h = 10 × (850 − 750) ÷ (1000 − 750) = 1000 ÷ 250 = 4 cm</code>.',
        answerVerifyHtml: 'Kiểm tra: phần trên khối gỗ chỉ cao thêm <code>6 cm</code> tính từ mặt phân cách, nhỏ hơn bề dày lớp dầu <code>12 cm</code> nên không nhô ra không khí; <code>1000 × 4 + 750 × 6 = 8500 = 850 × 10</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Bỏ quên lực đẩy của lớp dầu phía trên</div>
          <p>Học sinh quen làm bài khối gỗ nổi trên mặt thoáng không khí thường viết nhầm <code>D × a = D₁ × h ⇒ h = 8.5 cm</code> (quên lực đẩy của dầu!). Thực tế khi đổ dầu lên mặt nước, khối gỗ được dầu nâng phụ nên <b>nổi cao lên</b> khỏi nước từ <code>8.5 cm</code> còn <code>4 cm</code>!</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Sắt đặc hơn nhôm nên nếu có cùng khối lượng thì cầu nhôm có thể tích lớn hơn và bị nước đẩy lên mạnh hơn nhiều. Ở đây ta cần tính đúng <b>trọng lượng biểu kiến trong nước</b> <code>T = (m − D₀V)g</code> ở từng đầu đòn bẩy trước khi lập phương trình mô-men.</p>
          <ol>
            <li><b>Tìm lực căng dây <code>T₁, T₂</code>:</b> <code>T₁ = m₁g(1 − D₀/D₁)</code> và <code>T₂ = m₂g(1 − D₀/D₂)</code>.</li>
            <li><b>Chia đoạn <code>AB = 55 cm</code> theo tỉ lệ nghịch của lực căng:</b> <code>OA : OB = T₂ : T₁</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính thể tích và lực căng dây ở đầu <code>A</code> — Cầu sắt):</b> Thể tích quả cầu sắt là <code>V₁ = m₁ ÷ D₁ = 1.56 ÷ 7800 = 2 × 10⁻⁴ m³</code>. Lực căng dây kéo đầu <code>A</code> xuống là:</p>
          <div class="math-block">T₁ = P₁ − F<sub>A1</sub> = (m₁ − D₀V₁)g = (1.56 − 1000 × 2 × 10⁻⁴) × 10 = 13.6 N</div>
          <p><b>Bước 2 (Tính thể tích và lực căng dây ở đầu <code>B</code> — Cầu nhôm):</b> Thể tích quả cầu nhôm là <code>V₂ = m₂ ÷ D₂ = 0.81 ÷ 2700 = 3 × 10⁻⁴ m³</code>. Lực căng dây kéo đầu <code>B</code> xuống là:</p>
          <div class="math-block">T₂ = P₂ − F<sub>A2</sub> = (m₂ − D₀V₂)g = (0.81 − 1000 × 3 × 10⁻⁴) × 10 = 5.1 N</div>
          <p><b>Bước 3 (Điều kiện cân bằng đòn bẩy):</b> Ta có <code>T₁ × OA = T₂ × OB</code>, suy ra tỉ số hai cánh tay đòn:</p>
          <div class="math-block">${F('OA', 'OB')} = ${F('T₂', 'T₁')} = ${F('5.1', '13.6')} = ${F('3', '8')}</div>
          <p>Kết hợp <code>OA + OB = 55 cm</code>: <code>OA = 55 × 3 ÷ (3 + 8) = 15 cm</code> (và <code>OB = 40 cm</code>).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Rút gọn nhân tử 17 không cần đổi nhiều bước):</b> Khối lượng nước bị cầu sắt chiếm chỗ là <code>1.56 × (1000/7800) = 0.20 kg</code> ⇒ khối lượng hiệu dụng đầu A là <code>1.56 − 0.20 = 1.36 kg</code>. Khối lượng nước bị cầu nhôm chiếm chỗ là <code>0.81 × (1000/2700) = 0.30 kg</code> ⇒ khối lượng hiệu dụng đầu B là <code>0.81 − 0.30 = 0.51 kg</code>. Chia cả hai số cho <code>0.17</code> được tỉ lệ <code>8 : 3</code> ⇒ <code>OA = (3/11) × 55 = 15 cm</code>.</p>
        `,
        finalAnswerHtml: 'Khoảng cách từ điểm treo quả cầu sắt tới điểm tựa là <code>OA = 15 cm</code>.',
        answerCalcHtml: '<code>T₁ = 13.6 N</code>, <code>T₂ = 5.1 N</code> ⇒ <code>OA = 55 × 5.1 ÷ (13.6 + 5.1) = 55 × (3 ÷ 11) = 15 cm</code>.',
        answerVerifyHtml: 'Kiểm tra mô-men lực quanh O: vế trái <code>13.6 N × 15 cm = 204 N·cm</code>; vế phải <code>5.1 N × 40 cm = 204 N·cm</code> (cân bằng chính xác 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên xét lực đẩy Archimedes hoặc đặt ngược cánh tay đòn</div>
          <p>Nếu quên trừ lực đẩy của nước (lấy thẳng <code>1.56 : 0.81</code>) hoặc đặt nhầm <code>OA : OB = T₁ : T₂</code> (lấy <code>40 cm</code> cho bên nặng hơn) đều sai ngay: bên chịu lực kéo lớn hơn (<code>13.6 N</code>) bắt buộc phải có cánh tay đòn <b>ngắn hơn</b> (<code>15 cm</code>)!</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Đây là câu đố nổi tiếng mà nhà vật lý George Gamow và Richard Feynman từng thử thách các đồng nghiệp! Khi vật đặc hơn nước nằm trên thuyền nổi, nó ép thuyền chìm sâu để chiếm một thể tích nước <i>lớn gấp <code>D ÷ D₀ = 7.8</code> lần</i> thể tích thật của chính nó. Khi rơi xuống đáy, đáy bể đỡ bớt trọng lượng nên thể tích nước bị chiếm sụt mạnh, kéo mực nước hạ xuống!</p>
          <ol>
            <li><b>Thể tích nước chiếm chỗ thêm khi bi nằm trên hộp nổi:</b> <code>V₁ = m ÷ D₀</code>.</li>
            <li><b>Thể tích nước chiếm chỗ khi bi chìm dưới đáy:</b> <code>V₂ = m ÷ D</code> ⇒ <code>Δh = (V₁ − V₂) ÷ S</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thể tích nước bị chiếm ở trạng thái đầu):</b> Gọi khối lượng hộp nhựa là <code>m<sub>h</sub></code>. Lúc đầu hệ <code>{hộp + bi}</code> nổi cân bằng nên tổng thể tích nước bị chiếm chỗ là:</p>
          <div class="math-block">V<sub>đầu</sub> = ${F('m<sub>h</sub> + m', 'D₀')} = ${F('m<sub>h</sub>', 'D₀')} + ${F('1560 g', '1.0 g/cm³')} = ${F('m<sub>h</sub>', 'D₀')} + 1560 cm³</div>
          <p><b>Bước 2 (Thể tích dưới mặt nước ở trạng thái sau):</b> Hộp rỗng nổi chiếm <code>m<sub>h</sub> ÷ D₀</code>, còn bi thép chìm hẳn dưới đáy chiếm đúng thể tích thật của bi là <code>V<sub>bi</sub> = m ÷ D = 1560 g ÷ (7.8 g/cm³) = 200 cm³</code>:</p>
          <div class="math-block">V<sub>sau</sub> = ${F('m<sub>h</sub>', 'D₀')} + 200 cm³</div>
          <p><b>Bước 3 (Độ hạ mực nước):</b> Tổng thể tích dưới mặt thoáng giảm đi <code>ΔV = V<sub>đầu</sub> − V<sub>sau</sub> = 1560 − 200 = 1360 cm³</code>. Mực nước trong bể hạ xuống một đoạn:</p>
          <div class="math-block">Δh = ${F('ΔV', 'S')} = ${F('1360 cm³', '400 cm²')} = 3.4 cm = 34 mm</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức hiệu lực đẩy Archimedes):</b> Khi bi ở trên hộp, lực đẩy Archimedes tổng cộng của nước là <code>(m<sub>h</sub> + m)g</code>. Khi bi chạm đáy với phản lực đáy <code>N = mg(1 − D₀/D)</code>, tổng lực đẩy Archimedes của nước giảm đi đúng bằng <code>N</code>. Do đó <code>D₀ g S Δh = N = mg(1 − D₀/D) ⇒ Δh = (1560 ÷ 400) × (1 − 1/7.8) = 3.9 × (6.8/7.8) = 3.4 cm = 34 mm</code>.</p>
        `,
        finalAnswerHtml: 'Mực nước trong bể hạ xuống một đoạn <code>Δh = 34 mm</code> (tức <code>3.4 cm</code>).',
        answerCalcHtml: '<code>ΔV = 1560 − (1560 ÷ 7.8) = 1360 cm³</code> ⇒ <code>Δh = 1360 ÷ 400 = 3.4 cm = 34 mm</code>.',
        answerVerifyHtml: 'Kiểm tra giới hạn vật lý: nếu thả một khúc gỗ (<code>D ≤ D₀</code>) từ hộp xuống nước thì nó vẫn nổi nên <code>V<sub>sau</sub> = V<sub>đầu</sub> ⇒ Δh = 0</code>; chỉ vật có <code>D &gt; D₀</code> chìm xuống đáy mới làm hạ mực nước.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Trực giác sai "Thả vật xuống nước làm nước dâng lên"</div>
          <p>Trực giác đời thường dễ tưởng thả bi vào nước thì nước phải dâng lên, hoặc quên đổi đơn vị từ <code>3.4 cm</code> sang <code>34 mm</code>. Hãy nhớ: hòn bi không được đưa từ <i>bên ngoài bể</i> vào, mà từ <i>chiếc hộp đang đè lên mặt nước</i> chuyển xuống đáy bể!</p>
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong hệ cô lập nhiệt không chuyển pha, tổng nội năng trao đổi bằng không: nhiệt lượng do vật nóng tỏa ra bằng tổng nhiệt lượng do tất cả các vật lạnh tiếp xúc thu vào. Tối ưu nhất là gộp các vật có cùng nhiệt độ đầu thành một <b>nhiệt dung tổng hợp</b> <code>C = ∑ mᵢcᵢ</code> (đơn vị J/K).</p>
        <ol>
          <li><b>Nhiệt dung hệ thu nhiệt (ở <code>20 °C</code>):</b> <code>C<sub>thu</sub> = m₁c₁ + m₂c₂</code>.</li>
          <li><b>Nhiệt dung vật tỏa nhiệt (ở <code>130 °C</code>):</b> <code>C<sub>tỏa</sub> = m₃c₃</code> ⇒ Trung bình gia quyền theo nhiệt dung!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Phương trình cân bằng nhiệt ★',
          title: 'Thiết lập Q<sub>thu</sub> = Q<sub>tỏa</sub> với đầy đủ nhiệt dung của bình nhôm',
          bodyHtml: `
            <p><b>Bước 1 (Đổi đơn vị &amp; tính các nhiệt dung J/K):</b> Ta có <code>m₁ = 0.25 kg</code>, <code>m₂ = 0.40 kg</code>, <code>m₃ = 0.50 kg</code>:</p>
            <div class="math-block">C<sub>thu</sub> = m₁c₁ + m₂c₂ = 0.25 × 880 + 0.40 × 4200 = 220 + 1680 = 1900 J/K</div>
            <div class="math-block">C<sub>tỏa</sub> = m₃c₃ = 0.50 × 380 = 190 J/K</div>
            <p><b>Bước 2 (Thiết lập phương trình cân bằng nhiệt):</b> Gọi <code>t</code> (°C) là nhiệt độ khi cân bằng nhiệt (<code>20 °C &lt; t &lt; 100 °C</code>):</p>
            <div class="math-block">Q<sub>thu</sub> = Q<sub>tỏa</sub> ⇔ 1900(t − 20) = 190(130 − t)</div>
            <p><b>Bước 3 (Giải phương trình):</b> Chia hai vế cho <code>190</code> được <code>10(t − 20) = 130 − t ⇒ 11t = 330 ⇒ t = 30 °C</code> (nhỏ hơn <code>100 °C</code> nên nước không sôi, thỏa mãn giả thiết).</p>
          `
        },
        {
          tab: 'Cách 2: Trung bình có trọng số',
          title: 'Công thức tâm tỉ cự nhiệt dung tổng quát',
          bodyHtml: `
            <p><b>Bước 1 (Công thức nhiệt độ cân bằng không chuyển pha):</b> Với mọi hệ cô lập gồm các phần tử có nhiệt dung <code>Cᵢ</code> ở nhiệt độ ban đầu <code>tᵢ</code>:</p>
            <div class="math-block">t = ${F('C<sub>thu</sub>t₁ + C<sub>tỏa</sub>t₂', 'C<sub>thu</sub> + C<sub>tỏa</sub>')} = ${F('1900 × 20 + 190 × 130', '1900 + 190')}</div>
            <p><b>Bước 2 (Rút gọn tỉ số 10 : 1):</b> <code>t = (10 × 20 + 1 × 130) ÷ (10 + 1) = 330 ÷ 11 = 30 °C</code>. Vì nhiệt dung của hệ nước + bình lớn gấp <code>10 lần</code> nhiệt dung quả cầu đồng nên nước chỉ tăng <code>10 °C</code> trong khi đồng hạ tới <code>100 °C</code>!</p>
          `
        }
      ],
      finalAnswerHtml: 'Nhiệt độ của hệ khi cân bằng nhiệt là <code>t = 30 °C</code>.',
      answerCalcHtml: '<code>C<sub>thu</sub> = 1900 J/K</code>, <code>C<sub>tỏa</sub> = 190 J/K</code> ⇒ <code>t = (1900 × 20 + 190 × 130) ÷ 2090 = 30 °C</code>.',
      answerVerifyHtml: 'Kiểm tra năng lượng: <code>Q<sub>thu</sub> = (220 + 1680) × (30 − 20) = 19000 J</code>; <code>Q<sub>tỏa</sub> = 190 × (130 − 30) = 19000 J</code> (bảo toàn 100%).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p>Hai lỗi thường gặp: (1) Bỏ quên nhiệt lượng thu vào của <b>vỏ nhiệt lượng kế bằng nhôm</b> (<code>220 J/K</code>); (2) Thấy quả cầu đồng ở <code>130 °C &gt; 100 °C</code> liền vội vàng kết luận nước sôi ở <code>100 °C</code> mà không kiểm tra xem nhiệt lượng đồng tỏa ra có đủ đưa nước lên <code>100 °C</code> hay không!</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Vì nhiệt lượng chỉ phụ thuộc vào trạng thái đầu và trạng thái cuối của các khối nước được trộn vào nhau (không phụ thuộc rót từng ca hay rót cả 3 ca cùng lúc vì hệ cô lập nhiệt!), ta dùng lần rót 1 để đo tỉ số <code>M ÷ m</code> rồi giải một bước cho tổng <code>3 ca</code>!</p>
          <ol>
            <li><b>Từ ca thứ nhất:</b> <code>M(35 − 20) = m(80 − 35) ⇒ M = 3m</code>.</li>
            <li><b>Gộp cả 3 ca (tổng khối lượng <code>3m</code> ở <code>80 °C</code>):</b> Trộn với <code>M = 3m</code> ở <code>20 °C</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tìm tỉ số khối lượng từ ca nước đầu tiên):</b> Gọi khối lượng nước lạnh ban đầu là <code>M</code>, khối lượng mỗi ca nước nóng là <code>m</code>, nhiệt dung riêng của nước là <code>c</code>. Sau ca thứ nhất (<code>t₁ = 35 °C</code>):</p>
          <div class="math-block">M c (35 − 20) = m c (80 − 35) ⇒ 15M = 45m ⇒ M = 3m</div>
          <p><b>Bước 2 (Xét trạng thái cuối sau khi rót thêm 2 ca — tổng cộng 3 ca):</b> Vì bình cách nhiệt hoàn toàn, kết quả cuối cùng tương đương với việc trộn toàn bộ <code>M = 3m</code> nước ở <code>20 °C</code> với <code>3m</code> nước nóng ở <code>80 °C</code>:</p>
          <div class="math-block">M c (t − 20) = (3m) c (80 − t)</div>
          <p><b>Bước 3 (Thay <code>M = 3m</code>):</b> Hai khối lượng bằng nhau nên <code>t − 20 = 80 − t ⇒ 2t = 100 ⇒ t = 50 °C</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính tuần tự từng ca để thấy quy luật hội tụ):</b> Với <code>M = 3m</code>: Sau ca 1 có <code>4m</code> nước ở <code>35 °C</code>. Rót ca 2 (<code>m</code> ở <code>80 °C</code>): <code>t₂ = (4 × 35 + 1 × 80) ÷ 5 = 220 ÷ 5 = 44 °C</code> (tăng thêm <code>9 °C</code>). Rót tiếp ca 3 (<code>m</code> ở <code>80 °C</code> vào <code>5m</code> ở <code>44 °C</code>): <code>t₃ = (5 × 44 + 1 × 80) ÷ 6 = 300 ÷ 6 = 50 °C</code> (chỉ tăng thêm <code>6 °C</code>)!</p>
        `,
        finalAnswerHtml: 'Nhiệt độ cân bằng cuối cùng của nước trong bình là <code>t = 50 °C</code>.',
        answerCalcHtml: '<code>15M = 45m ⇒ M = 3m</code> ⇒ Trộn <code>3m (20 °C)</code> với <code>3m (80 °C)</code> cho <code>t = (20 + 80) ÷ 2 = 50 °C</code>.',
        answerVerifyHtml: 'Kiểm tra chuỗi tăng nhiệt độ từng ca: <code>20 °C → 35 °C (+15) → 44 °C (+9) → 50 °C (+6)</code>, độ tăng giảm dần hợp quy luật vật lý và tiệm cận về <code>80 °C</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Cộng tuyến tính độ tăng nhiệt độ</div>
          <p>Sai lầm kinh điển là thấy ca thứ nhất làm tăng <code>15 °C</code> liền nhân 3: <code>20 + 3 × 15 = 65 °C</code> (theo logic sai đó rót 5 ca sẽ vượt <code>95 °C &gt; 80 °C</code>, vi phạm nguyên lý II nhiệt động lực học!). Ngoài ra cần đọc kỹ đề: "rót <b>thêm 2 ca</b>" nghĩa là tổng cộng có <code>1 + 2 = 3 ca</code>.</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Với hệ dòng chảy dừng (steady flow), thay vì xét bình nước tĩnh, ta xét một "lát cắt thời gian" <code>Δτ = 60 s</code> (hoặc tính trực tiếp bằng tỉ số công suất <code>P<sub>ích</sub> ÷ P₀</code> với lưu lượng khối lượng <code>μ = dm/dτ</code> tính bằng kg/s).</p>
          <ol>
            <li><b>Trong <code>Δτ = 60 s</code>:</b> Khối lượng nước đi qua là <code>m = 1.5 kg</code> ⇒ tính <code>Q<sub>ích</sub></code>.</li>
            <li><b>Năng lượng toàn phần:</b> <code>E<sub>tp</sub> = P₀ × 60</code> ⇒ <code>H = (Q<sub>ích</sub> ÷ E<sub>tp</sub>) × 100%</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xét trong khoảng thời gian <code>Δτ = 1 phút = 60 s</code>):</b> Thể tích nước chảy qua bộ thu là <code>1.5 lít</code>, ứng với khối lượng <code>m = 1.5 × 1.0 = 1.5 kg</code>.</p>
          <p><b>Bước 2 (Nhiệt lượng có ích nước thu được):</b></p>
          <div class="math-block">Q<sub>ích</sub> = m c (t₂ − t₁) = 1.5 × 4200 × (36 − 24) = 6300 × 12 = 75600 J</div>
          <p><b>Bước 3 (Năng lượng bức xạ toàn phần &amp; Hiệu suất):</b> Trong <code>60 s</code>, năng lượng mặt trời chiếu tới tấm thu là <code>E<sub>tp</sub> = P₀ × Δτ = 2100 × 60 = 126000 J</code>. Hiệu suất của bộ thu nhiệt là:</p>
          <div class="math-block">H = ${F('Q<sub>ích</sub>', 'E<sub>tp</sub>')} × 100% = ${F('75600', '126000')} × 100% = 60%</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính trực tiếp theo Công suất nhiệt tức thời):</b> Lưu lượng khối lượng của dòng nước là <code>μ = 1.5 kg ÷ 60 s = 0.025 kg/s</code>. Công suất nhiệt có ích cấp cho dòng nước là <code>P<sub>ích</sub> = μ c Δt = 0.025 × 4200 × 12 = 1260 W</code>. Hiệu suất <code>H = (1260 ÷ 2100) × 100% = 60%</code>.</p>
        `,
        finalAnswerHtml: 'Hiệu suất của bộ đun nước năng lượng mặt trời là <code>H = 60%</code>.',
        answerCalcHtml: '<code>P<sub>ích</sub> = (1.5 ÷ 60) × 4200 × 12 = 1260 W</code> ⇒ <code>H = (1260 ÷ 2100) × 100% = 60%</code>.',
        answerVerifyHtml: 'Kiểm tra thứ nguyên: <code>(kg/s) × [J/(kg·K)] × K = J/s = W</code>, cùng đơn vị với <code>P₀ = 2100 W</code> và <code>0% &lt; 60% &lt; 100%</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên đổi phút ra giây</div>
          <p>Đơn vị công suất <code>1 W = 1 J/s</code> gắn với <b>giây</b>, trong khi lưu lượng lại cho theo <b>lít/phút</b>! Nếu quên nhân/chia cho <code>60 s</code> sẽ ra con số phi vật lý <code>3600%</code>!</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Nếu nhúng cả <code>2 kg</code> nước nóng cùng một lúc vào tiếp xúc gián tiếp với <code>2 kg</code> nước lạnh thì nhiệt độ tối đa chỉ đạt trung bình cộng <code>(18 + 90) ÷ 2 = 54 °C</code>. Nhưng khi chia nhỏ nguồn nóng và cho tiếp xúc tuần tự rồi <b>nhấc phần đã nguội ra</b>, túi thứ hai ở <code>90 °C</code> chỉ phải truyền nhiệt cho <code>2 kg</code> nước ở bình A (chứ không phải đun lại cả <code>1 kg</code> của túi thứ nhất!), nhờ đó đưa bình A vượt mốc <code>54 °C</code>! Đây là nguyên lý vàng của thiết bị trao đổi nhiệt ngược chiều trong công nghiệp.</p>
          <ol>
            <li><b>Bước 1:</b> <code>2(t₁ − 18) = 1(90 − t₁)</code> ⇒ tìm <code>t₁</code> rồi bỏ túi 1 ra.</li>
            <li><b>Bước 2:</b> <code>2(t₂ − t₁) = 1(90 − t₂)</code> ⇒ tìm <code>t₂</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Nhúng túi nước nóng thứ nhất):</b> Cân bằng nhiệt giữa <code>M = 2 kg</code> nước bình <code>A</code> (từ <code>18 °C</code> lên <code>t₁</code>) và <code>m = 1 kg</code> nước trong túi 1 (từ <code>90 °C</code> xuống <code>t₁</code>):</p>
          <div class="math-block">2 c (t₁ − 18) = 1 c (90 − t₁) ⇒ 3t₁ = 126 ⇒ t₁ = 42 °C</div>
          <p>Sau đó túi thứ nhất (đang ở <code>42 °C</code>) được nhấc ra khỏi bình <code>A</code>.</p>
          <p><b>Bước 2 (Nhúng túi nước nóng thứ hai ở <code>90 °C</code> vào <code>2 kg</code> nước bình <code>A</code> đang ở <code>42 °C</code>):</b></p>
          <div class="math-block">2 c (t₂ − 42) = 1 c (90 − t₂) ⇒ 3t₂ = 84 + 90 = 174 ⇒ t₂ = 58 °C</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Quy luật giảm chênh lệch nhiệt độ theo cấp số nhân):</b> Mỗi lần cho <code>2 kg</code> nước tiếp xúc với <code>1 kg</code> nước ở <code>90 °C</code>, khoảng cách nhiệt độ còn thiếu so với mốc <code>90 °C</code> co lại theo hệ số <code>2 ÷ (2 + 1) = 2/3</code>! Ban đầu khoảng cách là <code>90 − 18 = 72 °C</code>. Sau 2 lượt túi, khoảng cách còn thiếu là <code>72 × (2/3)² = 72 × (4/9) = 32 °C</code>. Vậy <code>t₂ = 90 − 32 = 58 °C</code>!</p>
        `,
        finalAnswerHtml: 'Nhiệt độ cuối cùng của nước trong bình <code>A</code> đạt <code>t₂ = 58 °C</code> (cao hơn mức <code>54 °C</code> nếu tiếp xúc 1 lần!).',
        answerCalcHtml: '<code>t₁ = (2 × 18 + 90) ÷ 3 = 42 °C</code> ⇒ <code>t₂ = (2 × 42 + 90) ÷ 3 = 174 ÷ 3 = 58 °C</code>.',
        answerVerifyHtml: 'Kiểm tra bảo toàn tổng năng lượng của cả hệ kín gồm bình A và 2 túi: Bình A (<code>2 kg</code>) tăng <code>58 − 18 = 40 °C</code> (thu <code>80c</code>); Túi 1 giảm <code>90 − 42 = 48 °C</code> + Túi 2 giảm <code>90 − 58 = 32 °C</code> ⇒ tổng tỏa <code>(48 + 32)c = 80c</code> (khớp tuyệt đối!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên rằng túi thứ nhất đã được nhấc ra ngoài</div>
          <p>Nếu quên nhấc túi thứ nhất ra (nhầm giống Bài 2 rót trộn lẫn vào nhau!), học sinh sẽ giải <code>3(t₂ − 42) = 1(90 − t₂) ⇒ t₂ = 54 °C</code>. Chính thao tác <b>không trộn lẫn và nhấc phần đã nguội ra</b> mới tạo nên hiệu quả vượt ngưỡng <code>58 °C &gt; 54 °C</code>!</p>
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Nguồn sáng rộng tạo ra hai cặp tia tiếp tuyến chung với vật cản: cặp <b>tiếp tuyến ngoài</b> (không cắt trục ở giữa nguồn và vật) giới hạn vùng <i>bóng tối hoàn toàn</i>, còn cặp <b>tiếp tuyến trong</b> (bắt chéo qua trục) giới hạn rìa ngoài của <i>vành bóng nửa tối</i>.</p>
        <ol>
          <li><b>Xét bán kính nửa trên trục đối xứng:</b> Tại nguồn <code>y₀ = 3 cm</code>, đi thêm <code>L₁ = 40 cm</code> tới mép vật cản đạt <code>y₁ = 6 cm</code>.</li>
          <li><b>Tuyến tính theo đường truyền thẳng của tia sáng:</b> Cứ tiến dọc trục <code>40 cm</code> thì tia tiếp tuyến ngoài nâng cao thêm <code>3 cm</code>!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Độ dốc tia sáng / Hình thang ★',
          title: 'Theo dõi độ mở bán kính tuyến tính của tia tiếp tuyến ngoài',
          bodyHtml: `
            <p><b>Bước 1 (Xét mặt cắt chứa trục đối xứng):</b> Bán kính nguồn sáng là <code>r₁ = d₁ ÷ 2 = 3 cm</code>; bán kính tấm bìa chắn sáng là <code>r₂ = d₂ ÷ 2 = 6 cm</code>.</p>
            <p><b>Bước 2 (Tia giới hạn vùng bóng tối):</b> Tia sáng đi từ mép trên nguồn (<code>y = 3 cm</code>) sát qua mép trên tấm bìa (<code>y = 6 cm</code>) truyền thẳng tới màn. Trên đoạn <code>L₁ = 40 cm</code> từ nguồn tới bìa, khoảng cách từ tia sáng tới trục tăng thêm <code>Δr = r₂ − r₁ = 6 − 3 = 3 cm</code>.</p>
            <p><b>Bước 3 (Tính bán kính và đường kính bóng tối trên màn):</b> Đi tiếp đoạn <code>L₂ = 80 cm = 2 L₁</code> từ bìa tới màn, tia sáng mở rộng thêm <code>2 × 3 = 6 cm</code> nữa:</p>
            <div class="math-block">R<sub>t</sub> = r₂ + (r₂ − r₁) × ${F('L₂', 'L₁')} = 6 + 3 × ${F('80', '40')} = 12 cm ⇒ D<sub>t</sub> = 2R<sub>t</sub> = 24 cm</div>
          `
        },
        {
          tab: 'Cách 2: Tâm vị tự hình nón bóng tối',
          title: 'Kéo dài hai tia tiếp tuyến ngoài cắt nhau tại đỉnh nón S₀',
          bodyHtml: `
            <p><b>Bước 1 (Xác định đỉnh hình nón bóng tối <code>S₀</code>):</b> Kéo dài hai tia tiếp tuyến ngoài ngược về phía sau nguồn sáng, chúng cắt trục tại đỉnh <code>S₀</code> cách nguồn khoảng <code>x</code>. Theo định lý Thales: <code>x ÷ (x + 40) = d₁ ÷ d₂ = 6 ÷ 12 = 1/2 ⇒ x = 40 cm</code>.</p>
            <p><b>Bước 2 (Đồng dạng từ đỉnh <code>S₀</code> tới màn):</b> Màn cách đỉnh <code>S₀</code> tổng khoảng cách <code>40 + 40 + 80 = 160 cm</code>. Tỉ số đồng dạng so với nguồn sáng là <code>160 ÷ 40 = 4</code> ⇒ <code>D<sub>t</sub> = 4 × d₁ = 4 × 6 = 24 cm</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Đường kính vùng bóng tối hoàn toàn trên màn là <code>D<sub>t</sub> = 24 cm</code> (ngoài ra đường kính rìa ngoài bóng nửa tối là <code>48 cm</code>).',
      answerCalcHtml: '<code>R<sub>t</sub> = 6 + (6 − 3) × (80 ÷ 40) = 12 cm</code> ⇒ <code>D<sub>t</sub> = 2 × 12 = 24 cm</code>.',
      answerVerifyHtml: 'Kiểm tra tỉ lệ đồng dạng từ đỉnh nón <code>S₀</code>: tại <code>40 cm</code> đường kính là <code>6 cm</code>; tại <code>80 cm</code> là <code>12 cm</code>; tại <code>160 cm</code> (màn) là <code>24 cm</code> — thẳng hàng hoàn hảo!',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p>Hai lỗi phổ biến nhất: (1) Áp nhầm công thức nguồn sáng điểm <code>D<sub>t</sub> ÷ d₂ = (40 + 80) ÷ 40 = 3 ⇒ 36 cm</code> (quên rằng nguồn có kích thước <code>d₁ = 6 cm ≠ 0</code>!); (2) Vẽ nhầm cặp tia bắt chéo <code>6 + (6 + 3) × 2 = 24 cm</code> bán kính (<code>48 cm</code> đường kính) — đó là rìa ngoài của <b>bóng nửa tối</b> chứ không phải bóng tối!</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Thay vì vẽ tia tới – tia phản xạ phức tạp bằng góc bằng nhau, trong quang hình gương phẳng ta luôn dùng <b>nguyên lý ảnh đối xứng</b>: mọi tia phản xạ lọt vào mắt <code>M</code> đều có đường kéo dài đi thẳng từ ảnh ảo tới mắt!</p>
          <ol>
            <li><b>Lấy đối xứng <code>A'B'</code> của người <code>AB</code> qua gương:</b> Gương đi qua trung điểm của <code>AA'</code> và <code>BB'</code>.</li>
            <li><b>Tính chất đường trung bình:</b> Trong <code>△MA'B'</code>, đoạn gương cần dùng <code>IJ = A'B' ÷ 2 = H ÷ 2</code> (bất biến với cả <code>d</code> và <code>h₀</code>!).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Dựng ảnh ảo qua gương phẳng):</b> Gọi <code>A</code> là đỉnh đầu, <code>B</code> là gót chân (<code>AB = H = 164 cm</code>) và <code>M</code> là vị trí mắt. Ảnh ảo <code>A'B'</code> đối xứng với <code>AB</code> qua mặt phẳng gương nên <code>A'B' = AB = 164 cm</code>, đồng thời mặt phẳng gương song song với <code>A'B'</code> và cách đều <code>M</code> cùng <code>A'B'</code> (mỗi bên cách gương một khoảng <code>d</code>).</p>
          <p><b>Bước 2 (Xác định mép trên <code>I</code> và mép dưới <code>J</code> của gương):</b> Mắt <code>M</code> nhìn thấy toàn thân khi đường thẳng <code>MA'</code> cắt gương tại <code>I</code> và <code>MB'</code> cắt gương tại <code>J</code>. Trong tam giác <code>MA'B'</code>, đường thẳng chứa gương song song với đáy <code>A'B'</code> và đi qua trung điểm khoảng cách từ <code>M</code> đến <code>A'B'</code> (tỉ số <code>d ÷ 2d = 1/2</code>).</p>
          <p><b>Bước 3 (Tính chiều cao tối thiểu của gương):</b> Đoạn <code>IJ</code> là đường trung bình của <code>△MA'B'</code>:</p>
          <div class="math-block">L<sub>min</sub> = IJ = ${F('A\'B\'', '2')} = ${F('H', '2')} = ${F('164', '2')} = 82 cm</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính cụ thể độ cao mép trên và mép dưới gương so với sàn):</b> Mắt cao <code>164 − 12 = 152 cm</code>. Tia từ đỉnh đầu (<code>164 cm</code>) vào mắt (<code>152 cm</code>) chạm gương ở trung điểm độ cao: <code>y<sub>I</sub> = (164 + 152) ÷ 2 = 158 cm</code>. Tia từ gót chân (<code>0 cm</code>) vào mắt (<code>152 cm</code>) chạm gương ở trung điểm độ cao: <code>y<sub>J</sub> = (0 + 152) ÷ 2 = 76 cm</code>. Vậy chiều cao gương tối thiểu là <code>y<sub>I</sub> − y<sub>J</sub> = 158 − 76 = 82 cm</code>!</p>
        `,
        finalAnswerHtml: 'Chiều cao tối thiểu của gương phẳng là <code>L<sub>min</sub> = 82 cm</code> (treo mép dưới cách sàn <code>76 cm</code>).',
        answerCalcHtml: '<code>L<sub>min</sub> = H ÷ 2 = 164 ÷ 2 = 82 cm</code>.',
        answerVerifyHtml: 'Kiểm tra tính độc lập với khoảng cách <code>d = 1.5 m</code>: khi lùi ra xa gấp đôi, ảnh lùi ra xa gấp đôi làm góc nhìn hẹp đi một nửa trên khoảng cách gấp đôi ⇒ đoạn cắt trên gương giữ nguyên <code>82 cm</code>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Bị nhiễu bởi khoảng cách d = 1.5 m và vị trí mắt h₀ = 12 cm</div>
          <p>Nhiều bạn lấy <code>(164 − 12) ÷ 2 = 76 cm</code> vì quên mất phần từ mắt lên đỉnh đầu, hoặc nghĩ chỉ cần bước lùi xa gương hơn là chiếc gương ngắn hơn cũng soi hết toàn thân! Thực tế <code>h₀ = 12 cm</code> chỉ quyết định <i>độ cao treo gương</i> (<code>76 cm</code> so với sàn), còn <i>chiều dài gương</i> luôn cố định bằng <code>H ÷ 2</code>.</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Định luật phản xạ ánh sáng chính là hệ quả hình học của <b>Nguyên lý Fermat</b> (ánh sáng luôn chọn đường đi tốn ít thời gian nhất, tức quãng đường ngắn nhất <code>SI + IM = S'I + IM ≥ S'M</code>, dấu bằng xảy ra khi <code>S', I, M</code> thẳng hàng!).</p>
          <ol>
            <li><b>Biến gấp khúc thành đoạn thẳng:</b> <code>SI + IM = S'M</code>.</li>
            <li><b>Dựng tam giác vuông <code>△S'HM</code>:</b> Cạnh ngang <code>S'H = AB = 24 cm</code>, cạnh đứng <code>MH = h₁ + h₂ = 18 cm</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Dựng ảnh đối xứng <code>S'</code> qua gương):</b> Ảnh ảo <code>S'</code> đối xứng với <code>S</code> qua gương phẳng <code>G</code> tại <code>A</code> nên <code>AS' = AS = h₁ = 5 cm</code> và mọi điểm <code>I</code> trên gương đều có <code>SI = S'I</code>. Tia phản xạ tại <code>I</code> đi qua <code>M</code> nên đường kéo dài của nó đi qua ảnh <code>S'</code>, tức <code>S', I, M</code> thẳng hàng:</p>
          <div class="math-block">L = SI + IM = S'I + IM = S'M</div>
          <p><b>Bước 2 (Tính <code>S'M</code> bằng định lý Pythagore):</b> Kẻ <code>S'H ⊥ MB</code> (với <code>H</code> thuộc tia đối của tia <code>BM</code>). Tứ giác <code>ABHS'</code> là hình chữ nhật nên <code>S'H = AB = 24 cm</code> và <code>BH = AS' = 5 cm</code>, suy ra <code>MH = MB + BH = 13 + 5 = 18 cm</code>.</p>
          <div class="math-block">L = S'M = √(S'H² + MH²) = √(24² + 18²) = √(576 + 324) = √900 = 30 cm</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tìm trực tiếp vị trí điểm tới <code>I</code> bằng tam giác đồng dạng):</b> Hai góc hợp với mặt gương bằng nhau nên <code>△SAI ∽ △MBI</code> với tỉ số <code>AI ÷ BI = h₁ ÷ h₂ = 5 ÷ 13</code>. Vì <code>AI + BI = 24 cm</code>, chia <code>18 phần</code> được <code>AI = 20/3 cm</code>, <code>BI = 52/3 cm</code>. Khi đó <code>SI = √(5² + (20/3)²) = 25/3 cm</code> và <code>IM = √(13² + (52/3)²) = 65/3 cm</code> ⇒ <code>SI + IM = (25 + 65) ÷ 3 = 30 cm</code>.</p>
        `,
        finalAnswerHtml: 'Tổng quãng đường truyền của tia sáng là <code>L = 30 cm</code>.',
        answerCalcHtml: '<code>L = √[24² + (5 + 13)²] = √(576 + 324) = 30 cm</code>.',
        answerVerifyHtml: 'Kiểm tra bộ ba Pythagore <code>(3, 4, 5)</code> nhân <code>6</code>: <code>18 = 6 × 3</code>, <code>24 = 6 × 4</code> ⇒ cạnh huyền <code>6 × 5 = 30 cm &gt; MS = √(24² + 8²) ≈ 25.3 cm</code> (hợp lý vì tia phải chạm gương!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Trừ nhầm hiệu độ cao |h₂ − h₁| thay vì cộng (h₁ + h₂)</div>
          <p>Nếu không lấy đối xứng <code>S'</code> xuống phía dưới gương, học sinh dễ tính nhầm khoảng cách thẳng trực tiếp <code>SM = √[24² + (13 − 5)²] = √640</code> (đó là tia đi thẳng không chạm gương!). Phản xạ trên gương đòi hỏi tổng <code>h₁ + h₂ = 18 cm</code>.</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Phương pháp <b>trải phẳng hệ gương góc <code>α</code></b> biến đường đi zíc-zắc rối mắt thành một đường thẳng Euclidean duy nhất cắt qua các cánh quạt góc <code>α, 2α, 3α, ...</code>! Mỗi giao điểm với một vạch quạt trong nửa mặt phẳng trên <code>(0° &lt; kα &lt; 180°)</code> ứng 1–1 với đúng một lần phản xạ thật!</p>
          <ol>
            <li><b>Trải quạt gương ảo:</b> Các vạch gương nằm tại <code>θ<sub>k</sub> = k × 18°</code> (<code>k = 1, 2, ...</code>).</li>
            <li><b>Điều kiện cắt đường thẳng ngang <code>y = h &gt; 0</code>:</b> <code>0° &lt; 18° × k &lt; 180° ⇔ 1 ≤ k ≤ 9</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phương pháp trải phẳng hệ gương quanh đỉnh <code>O</code>):</b> Chọn tia <code>Ox</code> dọc theo gương <code>G₁</code> (góc <code>0°</code>), gương <code>G₂</code> nằm dọc tia góc <code>α = 18°</code>. Mỗi lần tia sáng phản xạ trên gương, nếu ta lật đối xứng cả hệ gương qua mặt gương vừa phản xạ thì tia phản xạ tiếp tục truyền thẳng trên đường thẳng ban đầu <code>y = h &gt; 0</code> (song song với <code>Ox</code>), còn các vị trí gương tiếp theo tạo thành họ các nửa đường thẳng xuất phát từ <code>O</code> tại các góc:</p>
          <div class="math-block">θ<sub>k</sub> = k α = k × 18° &nbsp; (k = 1, 2, 3, ...)</div>
          <p><b>Bước 2 (Đếm số giao điểm):</b> Đường thẳng ngang <code>y = h &gt; 0</code> đi từ phải sang trái cắt mọi tia xuất phát từ <code>O</code> nằm trong nửa mặt phẳng trên <code>0° &lt; θ<sub>k</sub> &lt; 180°</code>:</p>
          <div class="math-block">0° &lt; 18° × k &lt; 180° ⇔ 0 &lt; k &lt; 10 ⇒ k ∈ {1, 2, 3, 4, 5, 6, 7, 8, 9}</div>
          <p>Tại <code>k = 10</code> (<code>θ₁₀ = 180°</code>), tia gương ảo song song với đường thẳng <code>y = h</code> nên không còn cắt nhau nữa. Vậy có chính xác <b>9 lần phản xạ</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Theo dõi góc thật và tính chất quay ngược ở phản xạ vuông góc):</b> Lần 1 tia chạm <code>G₂</code> dưới góc trượt (góc hợp với mặt gương) <code>β₁ = 18°</code>; lần 2 chạm <code>G₁</code> dưới góc <code>β₂ = 36°</code>; lần 3 chạm <code>G₂</code> ở <code>β₃ = 54°</code>; lần 4 chạm <code>G₁</code> ở <code>β₄ = 72°</code>; lần 5 chạm <code>G₂</code> dưới góc <code>β₅ = 90°</code> (<b>vuông góc với gương <code>G₂</code></b>!). Vì đập vuông góc, tia sáng bật ngược trùng khít đường đi cũ ra ngoài qua thêm <code>4 lần</code> nữa (lần 6 trên <code>G₁</code> ở <code>72°</code>, lần 7 trên <code>G₂</code> ở <code>54°</code>, lần 8 trên <code>G₁</code> ở <code>36°</code>, lần 9 trên <code>G₂</code> ở <code>18°</code>) rồi ló ra song song ngược chiều tia tới! Tổng số lần phản xạ: <code>4 + 1 + 4 = 9 lần</code>.</p>
        `,
        finalAnswerHtml: 'Tia sáng phản xạ tổng cộng <code>9 lần</code> trước khi ló ra khỏi hệ hai gương.',
        answerCalcHtml: '<code>k<sub>max</sub> = (180° ÷ 18°) − 1 = 10 − 1 = 9 lần</code> (gồm 5 lần trên <code>G₂</code> và 4 lần trên <code>G₁</code>).',
        answerVerifyHtml: 'Kiểm tra cả hai phương pháp độc lập (Trải quạt gương ảo <code>18°..162°</code> và Truy vết đối xứng <code>4 + 1 + 4</code>) đều cho kết quả duy nhất <code>9 lần</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Chia 180° ÷ 18° = 10 quên trừ vạch song song 180° (hoặc đếm thiếu chiều đi ra!)</div>
          <p>Hai cái bẫy nguy hiểm nhất: (1) Thấy lần thứ 5 tia đập vuông góc <code>90°</code> liền dừng lại trả lời <code>5 lần</code> (quên 4 lần phản xạ trên đường bật ngược ra ngoài!); (2) Lấy thẳng <code>180 ÷ 18 = 10</code> mà quên rằng tại <code>180°</code> tia đã đi song song với mặt gương nên không chạm gương lần thứ 10!</p>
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Phép đo khoảng cách bằng sóng phản xạ (Sonar siêu âm dưới nước, Radar sóng điện từ, Lidar laser) đều dựa trên <b>hành trình khứ hồi gấp đôi khoảng cách</b> <code>S = 2h</code>. Đồng thời cần biết chọn lọc dữ kiện vật lý cần thiết và không bị nhiễu bởi thông số kỹ thuật phụ (<code>f = 40 kHz</code> chỉ dùng nếu hỏi bước sóng <code>λ = v ÷ f</code>).</p>
        <ol>
          <li><b>Tổng quãng đường khứ hồi của sóng:</b> <code>S = v × Δt</code>.</li>
          <li><b>Chia đôi cho chiều đi và chiều về đối xứng:</b> <code>h = S ÷ 2</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quãng đường khứ hồi 2h ★',
          title: 'Tính tổng quãng đường sóng đi – về rồi chia đôi',
          bodyHtml: `
            <p><b>Bước 1 (Tổng quãng đường xung siêu âm truyền trong nước biển):</b> Trong thời gian <code>Δt = 1.8 s</code> với tốc độ không đổi <code>v = 1500 m/s</code>, sóng đi được:</p>
            <div class="math-block">S = v × Δt = 1500 × 1.8 = 2700 m</div>
            <p><b>Bước 2 (Tính độ sâu đáy biển):</b> Vì tàu đứng yên nên quãng đường sóng đi xuống bằng quãng đường sóng phản xạ đi lên (<code>S = 2h</code>):</p>
            <div class="math-block">h = ${F('S', '2')} = ${F('2700', '2')} = 1350 m</div>
          `
        },
        {
          tab: 'Cách 2: Tách nửa thời gian truyền',
          title: 'Tính thời gian sóng truyền một chiều từ mặt biển xuống đáy',
          bodyHtml: `
            <p><b>Bước 1 (Tính đối xứng thời gian đi và về):</b> Do tốc độ âm trong cột nước không đổi trên lượt đi và lượt về, thời gian xung siêu âm chạm đáy biển đúng bằng một nửa tổng thời gian thu tín hiệu: <code>t₁ = Δt ÷ 2 = 1.8 ÷ 2 = 0.9 s</code>.</p>
            <p><b>Bước 2 (Suy ra độ sâu):</b> <code>h = v × t₁ = 1500 × 0.9 = 1350 m</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Độ sâu của đáy biển tại vị trí khảo sát là <code>h = 1350 m</code>.',
      answerCalcHtml: '<code>h = (1500 × 1.8) ÷ 2 = 2700 ÷ 2 = 1350 m</code>.',
      answerVerifyHtml: 'Kiểm tra khứ hồi: đi xuống <code>1350 ÷ 1500 = 0.9 s</code> + đi lên <code>1350 ÷ 1500 = 0.9 s</code> = <code>1.8 s</code> (bước sóng tương ứng <code>λ = 1500 ÷ 40000 = 3.75 cm</code> rất ngắn nên định hướng chùm tia tốt).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p>Lỗi mất điểm đáng tiếc nhất trong mọi kỳ thi là <b>quên chia 2</b> (viết thẳng <code>h = 1500 × 1.8 = 2700 m</code>), hoặc cố ép số <code>f = 40 kHz</code> vào phép nhân!</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Hai sóng âm xuất phát cùng lúc tại điểm gõ và đi cùng một quãng đường một chiều <code>L</code> nhưng với hai tốc độ rất chênh lệch (<code>v₂ = 15 v₁</code>). Độ trễ thời gian <code>Δt</code> cho phép đo gián tiếp chiều dài đường ống mà không cần kéo thước!</p>
          <ol>
            <li><b>Thời gian âm đi trong không khí và trong thép:</b> <code>t₁ = L ÷ 340</code>, <code>t₂ = L ÷ 5100</code>.</li>
            <li><b>Hiệu thời gian:</b> <code>t₁ − t₂ = Δt = 2.8 s</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Biểu diễn thời gian truyền âm trên từng môi trường):</b> Thời gian âm truyền dọc chiều dài <code>L</code> qua không khí là <code>t₁ = L ÷ v₁</code> và qua thép là <code>t₂ = L ÷ v₂</code> (với <code>t₁ &gt; t₂</code> vì <code>v₁ &lt; v₂</code>).</p>
          <p><b>Bước 2 (Thiết lập phương trình độ trễ <code>Δt</code>):</b></p>
          <div class="math-block">Δt = t₁ − t₂ = ${F('L', 'v₁')} − ${F('L', 'v₂')} = L × (${F('1', '340')} − ${F('1', '5100')})</div>
          <p><b>Bước 3 (Quy đồng với nhận xét <code>5100 = 15 × 340</code>):</b></p>
          <div class="math-block">2.8 = L × ${F('15 − 1', '5100')} = ${F('14L', '5100')} ⇒ L = ${F('2.8 × 5100', '14')} = 0.2 × 5100 = 1020 m</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tỉ số thời gian không cần quy đồng phân số lẻ):</b> Vì <code>v₂ = 15 v₁</code> trên cùng quãng đường <code>L</code>, nên thời gian đi trong không khí gấp <code>15 lần</code> thời gian đi trong thép: <code>t₁ = 15 t₂</code>. Hiệu số <code>t₁ − t₂ = 14 t₂ = 2.8 s ⇒ t₂ = 0.2 s</code>! Vậy chiều dài ống thép là <code>L = v₂ × t₂ = 5100 × 0.2 = 1020 m</code>!</p>
        `,
        finalAnswerHtml: 'Chiều dài của đường ống thép là <code>L = 1020 m</code>.',
        answerCalcHtml: '<code>t₂ = 2.8 ÷ (15 − 1) = 0.2 s</code> ⇒ <code>L = 5100 × 0.2 = 1020 m</code>.',
        answerVerifyHtml: 'Kiểm tra ngược: âm đi trong không khí mất <code>1020 ÷ 340 = 3.0 s</code>; âm đi trong thép mất <code>1020 ÷ 5100 = 0.2 s</code>; độ trễ <code>3.0 − 0.2 = 2.8 s</code> (&gt; ngưỡng phân biệt tiếng vang <code>1/15 s ≈ 0.067 s</code> nên tai nghe rõ 2 tiếng gõ!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Bỏ qua thời gian truyền trong thép</div>
          <p>Nếu tưởng âm truyền trong thép "tức thời" (<code>t₂ ≈ 0</code>) và tính <code>L ≈ 340 × 2.8 = 952 m</code> sẽ bị sai lệch mất tới <code>68 m</code> (sai số gần <code>7%</code>)! Trong vật lý chỉ khi so tốc độ ánh sáng (<code>3 × 10⁸ m/s</code>) của tia chớp với tiếng sấm mới được bỏ qua thời gian truyền sáng, còn tốc độ âm trong thép (<code>5100 m/s</code>) chỉ gấp <code>15 lần</code> trong không khí nên bắt buộc phải tính đủ <code>t₂</code>!</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Giữa hai vách phản xạ song song tồn tại chuỗi vô hạn các tiếng vang! Tiếng vang lần 1 từ vách gần đến lúc <code>t₁</code>; tiếng vang lần 1 từ vách xa đến lúc <code>t₂</code>; còn tiếng vang phản xạ kép (dội từ vách gần sang vách xa rồi mới về người, hoặc ngược lại!) luôn đến đúng vào thời điểm <code>t₃ = t₁ + t₂</code>!</p>
          <ol>
            <li><b>Xác định thời điểm tuyệt đối của tiếng vang thứ hai:</b> <code>t₂ = 1.2 + 0.8 = 2.0 s</code> (nhỏ hơn <code>t₁ + t₂</code> nên là phản xạ đơn từ vách thứ hai).</li>
            <li><b>Tổng khoảng cách:</b> <code>D = d₁ + d₂ = v(t₁ + t₂) ÷ 2</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác định thời gian khứ hồi tới từng vách núi):</b> Gọi <code>d₁</code> và <code>d₂</code> (<code>d₁ &lt; d₂</code>) là khoảng cách từ nhà địa chất tới vách núi gần và vách núi xa. Tiếng vang thứ nhất từ vách gần trở về sau <code>t₁ = 1.2 s</code>. Tiếng vang thứ hai đến chậm hơn tiếng vang thứ nhất <code>0.8 s</code>, tức sau thời điểm nổ pháo một khoảng:</p>
          <div class="math-block">t₂ = 1.2 + 0.8 = 2.0 giây</div>
          <p>(Vì tiếng vang phản xạ nhiều lần sớm nhất phải mất ít nhất <code>t₁ + t₂ &gt; 2.0 s</code> nên tiếng vang ở <code>2.0 s</code> chắc chắn là âm phản xạ trực tiếp từ vách núi thứ hai).</p>
          <p><b>Bước 2 (Tính <code>d₁, d₂</code> và tổng khoảng cách <code>D</code>):</b></p>
          <div class="math-block">d₁ = ${F('v t₁', '2')} = ${F('340 × 1.2', '2')} = 204 m; &nbsp; d₂ = ${F('v t₂', '2')} = ${F('340 × 2.0', '2')} = 340 m</div>
          <div class="math-block">D = d₁ + d₂ = 204 + 340 = 544 m</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Cộng gộp hành trình sóng sang hai phía):</b> Tổng quãng đường hai mặt sóng âm đi sang trái – về lại M và đi sang phải – về lại M đúng bằng <code>2(d₁ + d₂) = 2D</code>. Do đó <code>D = v × (t₁ + t₂) ÷ 2 = 340 × (1.2 + 2.0) ÷ 2 = 170 × 3.2 = 544 m</code>.</p>
        `,
        finalAnswerHtml: 'Khoảng cách giữa hai vách núi song song là <code>D = 544 m</code> (tiếng vang thứ ba sẽ đến chập đôi đúng lúc <code>t₃ = 3.2 giây</code>!).',
        answerCalcHtml: '<code>t₂ = 1.2 + 0.8 = 2.0 s</code> ⇒ <code>D = 340 × (1.2 + 2.0) ÷ 2 = 544 m</code>.',
        answerVerifyHtml: 'Kiểm tra ngược: vách 1 cách <code>204 m</code> cho tiếng vang lúc <code>408 ÷ 340 = 1.2 s</code>; vách 2 cách <code>340 m</code> cho tiếng vang lúc <code>680 ÷ 340 = 2.0 s</code> (cách tiếng vang trước đúng <code>2.0 − 1.2 = 0.8 s</code>).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Lấy nhầm Δt = 0.8 s làm thời điểm t₂</div>
          <p>Nếu đọc lướt cụm từ <i>"sau đó thêm 0.8 giây nữa"</i> và thay thẳng <code>t₂ = 0.8 s</code> vào công thức sẽ ra <code>d₂ = 136 m ⇒ D = 340 m</code> (vô lý ngay vì tiếng vang <code>0.8 s</code> lại đến sau tiếng vang <code>1.2 s</code>!). Luôn vẽ trục thời gian từ gốc <code>t = 0</code>!</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Khi tàu tiến về phía vách núi, hành trình của âm thanh bị <b>bất đối xứng</b>: lượt đi âm đi đoạn <code>AH = L₀</code>, còn lượt về tàu đã tiến lên đón sóng tại <code>B</code> nên âm chỉ đi đoạn ngắn hơn <code>HB = L₁ = L₀ − uΔt</code>. Nếu cộng cả đoạn đường tàu chạy <code>AB = uΔt</code> với tổng đường đi của sóng âm <code>AH + HB = vΔt</code> thì ta khép kín vừa khít hai lần đoạn <code>AH</code>!</p>
          <ol>
            <li><b>Khép kín hình học:</b> <code>s<sub>âm</sub> + s<sub>tàu</sub> = (AH + HB) + AB = 2 AH = 2 L₀</code>.</li>
            <li><b>Chuyển sang đại lượng đề hỏi (lúc nghe):</b> <code>L₁ = HB = L₀ − s<sub>tàu</sub> = (v − u)Δt ÷ 2</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Đổi đơn vị &amp; tính quãng đường tàu và âm đi trong <code>Δt = 4.0 s</code>):</b> Đổi <code>u = 72 ÷ 3.6 = 20 m/s</code>. Trong <code>4.0 s</code>:</p>
          <div class="math-block">s<sub>tàu</sub> = AB = u Δt = 20 × 4.0 = 80 m; &nbsp; s<sub>âm</sub> = v Δt = 340 × 4.0 = 1360 m</div>
          <p><b>Bước 2 (Thiết lập quan hệ hình học với vị trí vách núi <code>H</code>):</b> Gọi <code>L₁ = BH</code> là khoảng cách từ đầu tàu tới vách núi ngay lúc nghe thấy tiếng vang, khi đó khoảng cách lúc kéo còi là <code>L₀ = AH = L₁ + 80</code>. Sóng âm đi từ <code>A</code> đến <code>H</code> rồi dội về <code>B</code> nên:</p>
          <div class="math-block">AH + HB = s<sub>âm</sub> ⇔ (L₁ + 80) + L₁ = 1360 ⇒ 2L₁ = 1280 ⇒ L₁ = 640 m</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức đối ngẫu lúc phát và lúc thu):</b> Ghép đoạn đường âm và đoạn đường tàu: <code>2 L₀ = (v + u)Δt = (340 + 20) × 4 ÷ 2 × 2 ⇒ L₀ = 360 × 4 ÷ 2 = 720 m</code> (lúc kéo còi); còn nếu lấy hiệu <code>2 L₁ = s<sub>âm</sub> − s<sub>tàu</sub> = (v − u)Δt</code> ta được thẳng khoảng cách lúc nghe tiếng vang: <code>L₁ = (340 − 20) × 4 ÷ 2 = 320 × 2 = 640 m</code>!</p>
        `,
        finalAnswerHtml: 'Tại thời điểm nghe thấy tiếng vang, đầu tàu cách vách núi <code>L₁ = 640 m</code> (lúc kéo còi cách <code>720 m</code>).',
        answerCalcHtml: '<code>L₁ = (340 − 20) × 4.0 ÷ 2 = 320 × 2 = 640 m</code>.',
        answerVerifyHtml: 'Kiểm tra từng chặng thời gian của sóng âm: âm chạm vách núi lúc <code>t₁ = 720 ÷ 340 = 36/17 s</code>; phản xạ đi thêm <code>640 ÷ 340 = 32/17 s</code>; tổng thời gian <code>(36 + 32) ÷ 17 = 68 ÷ 17 = 4.0 s</code>, đúng lúc tàu chạy được <code>20 × 4.0 = 80 m</code> từ <code>720 m</code> xuống <code>640 m</code>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Trả lời nhầm khoảng cách lúc kéo còi L₀ = 720 m</div>
          <p>Đây là chiếc bẫy phân loại thí sinh số 1 trong đề thi Chuyên: giải đúng phương trình ra <code>L₀ = 720 m</code> rồi vội điền luôn <code>720</code> mà không đọc câu chốt hỏi khoảng cách <b>ngay tại thời điểm nghe thấy tiếng vang</b> (<code>720 − 80 = 640 m</code>)!</p>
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Mọi dụng cụ đo đều bị giới hạn bởi Độ chia nhỏ nhất (ĐCNN, sai số dụng cụ cỡ nửa hoặc một ĐCNN). Khi đo gộp <code>N = 20</code> vật giống hệt nhau (như đo bề dày 1 tờ giấy bằng cách kẹp 200 trang sách, hoặc đo thể tích 1 viên bi bằng 20 viên bi), sai số tuyệt đối của phép đọc bình được <b>chia nhỏ đi <code>N = 20</code> lần</b>!</p>
        <ol>
          <li><b>Tính ĐCNN từ số khoảng chia:</b> <code>ĐCNN = (40 − 20) ÷ 10 = 2 cm³</code>.</li>
          <li><b>Đọc thể tích sau và chia đều cho <code>N = 20</code>:</b> <code>V₁ = (V<sub>sau</sub> − V<sub>đầu</sub>) ÷ 20</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy trình thực nghiệm chuẩn ★',
          title: 'Xác định ĐCNN, đọc vạch mặt khum và tính trung bình gộp',
          bodyHtml: `
            <p><b>Bước 1 (Xác định độ chia nhỏ nhất của bình chia độ):</b> Giữa hai mốc <code>20 cm³</code> và <code>40 cm³</code> có <code>10 khoảng</code> chia đều nhau nên giá trị của mỗi khoảng chia nhỏ là:</p>
            <div class="math-block">ĐCNN = ${F('40 − 20', '10')} = 2 cm³</div>
            <p><b>Bước 2 (Đọc thể tích sau khi thả 20 viên bi):</b> Vạch chia nhỏ thứ 7 tính từ mốc <code>60 cm³</code> đi lên ứng với thể tích:</p>
            <div class="math-block">V<sub>sau</sub> = 60 + 7 × 2 = 74 cm³</div>
            <p><b>Bước 3 (Tính thể tích trung bình của 1 viên bi):</b> Tổng thể tích 20 viên bi chiếm chỗ là <code>ΔV = V<sub>sau</sub> − V<sub>đầu</sub> = 74 − 44 = 30 cm³</code>. Suy ra thể tích một viên bi là:</p>
            <div class="math-block">V₁ = ${F('ΔV', 'N')} = ${F('30', '20')} = 1.5 cm³</div>
          `
        },
        {
          tab: 'Cách 2: Đếm trực tiếp theo số khoảng ĐCNN',
          title: 'Quy đổi toàn bộ ra số khoảng chia nhỏ của bình',
          bodyHtml: `
            <p><b>Bước 1 (Đổi về số khoảng chia):</b> Với <code>ĐCNN = 2 cm³</code>, mực nước ban đầu <code>44 cm³</code> nằm ở trên mốc <code>40 cm³</code> là <code>2 khoảng</code>. Mực nước lúc sau ở trên mốc <code>60 cm³</code> là <code>7 khoảng</code>, tức cách mốc <code>40 cm³</code> là <code>10 + 7 = 17 khoảng</code>.</p>
            <p><b>Bước 2 (Tính ngay độ dâng):</b> Mực nước dâng lên đúng <code>17 − 2 = 15 khoảng chia</code> cho <code>20 viên bi</code>, nên mỗi viên bi ứng với <code>15 ÷ 20 = 0.75 khoảng chia = 0.75 × 2 = 1.5 cm³</code>!</p>
          `
        }
      ],
      finalAnswerHtml: 'Thể tích trung bình của một viên bi thép là <code>V₁ = 1.5 cm³</code> (nhỏ hơn cả <code>ĐCNN = 2 cm³</code> nhưng đo được chính xác nhờ gộp 20 viên!).',
      answerCalcHtml: '<code>ĐCNN = 2 cm³</code> ⇒ <code>V<sub>sau</sub> = 60 + 7 × 2 = 74 cm³</code> ⇒ <code>V₁ = (74 − 44) ÷ 20 = 1.5 cm³</code>.',
      answerVerifyHtml: 'Kiểm tra sai số dụng cụ: nếu sai số đọc vạch bình là <code>±1 cm³</code> (nửa ĐCNN), khi chia cho <code>20 viên</code> thì sai số trên mỗi viên bi chỉ còn <code>±0.05 cm³</code> (chỉ khoảng <code>3.3%</code>)!',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p>Hai lỗi đo lường phổ biến: (1) Nhìn thoáng qua thang chia 10 khoảng tưởng <code>ĐCNN = 1 cm³</code> nên đọc nhầm vạch thứ 7 trên 60 là <code>67 cm³</code> thay vì <code>74 cm³</code>!; (2) Đếm nhầm <b>số vạch khắc</b> ở giữa (9 vạch ở trong) với <b>số khoảng chia</b> (10 khoảng)!</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Vì sao vạch thứ <code>k = 13</code> trùng vạch thước chính lại cho phần lẻ <code>13 × 0.05 mm</code>? Từ vạch trùng ngược về vạch <code>0</code> của du xích có <code>13 khoảng du xích</code> dài <code>13 × 0.95 mm</code>, trong khi trên thước chính đoạn tương ứng gồm <code>13 khoảng chính</code> dài <code>13 × 1.00 mm</code>. Hiệu độ dài giữa chúng chính là khoảng lệch của vạch <code>0</code> du xích so với vạch <code>24 mm</code>: <code>13 × (1.00 − 0.95) = 13 × 0.05 = 0.65 mm</code>!</p>
          <ol>
            <li><b>Độ phân giải du xích:</b> <code>Δ = 1 mm ÷ 20 = 0.05 mm</code>.</li>
            <li><b>Ghép phần nguyên và phần du xích:</b> <code>d = L₀ + k × Δ</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính độ chính xác của thang du xích):</b> Mỗi khoảng chia trên du xích dài <code>b = 19 ÷ 20 = 0.95 mm</code>. Độ chênh lệch giữa một khoảng thước chính và một khoảng du xích là:</p>
          <div class="math-block">Δ = a − b = 1.00 − 0.95 = 0.05 mm &nbsp; (${F('1', '20')} mm)</div>
          <p><b>Bước 2 (Đọc phần nguyên trên thước chính):</b> Vạch <code>0</code> của du xích nằm giữa <code>24 mm</code> và <code>25 mm</code> nên phần nguyên là <code>L₀ = 24 mm</code>.</p>
          <p><b>Bước 3 (Cộng phần thập phân từ vạch trùng <code>k = 13</code>):</b></p>
          <div class="math-block">d = L₀ + k × Δ = 24 + 13 × 0.05 = 24 + 0.65 = 24.65 mm</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kiểm chứng hình học tọa độ vạch trùng):</b> Nếu vạch <code>0</code> du xích ở tọa độ <code>d = 24.65 mm</code> thì vạch thứ <code>13</code> của du xích nằm tại tọa độ <code>24.65 + 13 × 0.95 = 24.65 + 12.35 = 37.00 mm</code> — là một số nguyên tròn trĩnh, nghĩa là nó trùng khít tuyệt đối với <b>vạch <code>37 mm</code></b> trên thân thước chính!</p>
        `,
        finalAnswerHtml: 'Đường kính ngoài của ống đồng là <code>d = 24.65 mm</code>.',
        answerCalcHtml: '<code>Δ = 1 − 19/20 = 0.05 mm</code> ⇒ <code>d = 24 + 13 × 0.05 = 24.65 mm</code>.',
        answerVerifyHtml: 'Kiểm tra tọa độ trùng: <code>24.65 + 13 × (19 ÷ 20) = 37.00 mm</code> (trùng đúng vạch khắc 37 mm trên thước chính!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Đọc nhầm vị trí mép ngoài khung trượt thay vì vạch số 0 du xích</div>
          <p>Trong phòng thí nghiệm thật, rất nhiều học sinh đọc phần nguyên tại <i>mép kim loại đầu khung trượt</i> thay vì đọc tại <b>vạch khắc số 0 của du xích</b>, hoặc quen thước 1/10 mm nên viết nhầm <code>k = 13 → 24 + 1.3 = 25.3 mm</code> (vô lý vì vạch 0 chưa vượt qua 25 mm!).</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Trên đồ thị tuyến tính <code>ℓ = ℓ₀ + α m</code>, phép đo hiệu vi sai <code>Δℓ = ℓ<sub>t</sub> − ℓ<sub>c</sub></code> giúp <b>khử sạch đồng thời cả chiều dài tự nhiên <code>ℓ₀</code> lẫn khối lượng cốc rỗng <code>m<sub>c</sub></code></b> (nguyên lý trừ bì "Tare" của cân điện tử)!</p>
          <ol>
            <li><b>Tìm hệ số tỉ lệ từ độ dốc hiệu chuẩn:</b> <code>κ = (m₂ − m₁) ÷ (ℓ₂ − ℓ₁)</code> (g/cm).</li>
            <li><b>Khử bì cốc rỗng:</b> <code>m<sub>dd</sub> = κ × (ℓ<sub>t</sub> − ℓ<sub>c</sub>)</code> ⇒ <code>D = m<sub>dd</sub> ÷ V</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tìm hệ số tải theo độ dãn từ đồ thị hiệu chuẩn):</b> Trong giới hạn đàn hồi, độ tăng chiều dài tỉ lệ thuận với độ tăng khối lượng treo:</p>
          <div class="math-block">κ = ${F('m₂ − m₁', 'ℓ₂ − ℓ₁')} = ${F('400 − 150', '23.0 − 18.0')} = ${F('250 g', '5.0 cm')} = 50 g/cm</div>
          <p>(Cứ mỗi <code>1 cm</code> lò xo dãn thêm ứng với <code>50 g</code> khối lượng treo thêm; chiều dài tự nhiên nếu cần suy ra là <code>ℓ₀ = 18.0 − 150 ÷ 50 = 15.0 cm</code>).</p>
          <p><b>Bước 2 (Tính khối lượng riêng biệt của mẫu dung dịch muối):</b> Khi rót dung dịch vào cốc đang treo, lò xo dãn thêm <code>Δℓ = ℓ<sub>t</sub> − ℓ<sub>c</sub> = 21.2 − 16.6 = 4.6 cm</code>, tương ứng khối lượng dung dịch:</p>
          <div class="math-block">m<sub>dd</sub> = κ × Δℓ = 50 × 4.6 = 230 g</div>
          <p><b>Bước 3 (Tính khối lượng riêng ra đơn vị SI):</b></p>
          <div class="math-block">D = ${F('m<sub>dd</sub>', 'V')} = ${F('230 g', '200 cm³')} = 1.15 g/cm³ = 1150 kg/m³</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính tường minh qua tung độ gốc <code>ℓ₀</code> và khối lượng cốc):</b> Phương trình đường thẳng của lò xo là <code>ℓ = 15.0 + 0.02 m</code> (với <code>ℓ</code> tính bằng cm, <code>m</code> bằng g). Khi <code>ℓ<sub>c</sub> = 16.6 cm ⇒ m<sub>c</sub> = (16.6 − 15.0) ÷ 0.02 = 80 g</code>. Khi <code>ℓ<sub>t</sub> = 21.2 cm ⇒ m<sub>tổng</sub> = (21.2 − 15.0) ÷ 0.02 = 310 g</code>. Trừ khối lượng cốc: <code>m<sub>dd</sub> = 310 − 80 = 230 g ⇒ D = 1150 kg/m³</code>.</p>
        `,
        finalAnswerHtml: 'Khối lượng riêng của dung dịch muối là <code>D = 1150 kg/m³</code> (hay <code>1.15 g/cm³</code>).',
        answerCalcHtml: '<code>κ = 250 ÷ 5.0 = 50 g/cm</code> ⇒ <code>m<sub>dd</sub> = 50 × (21.2 − 16.6) = 230 g</code> ⇒ <code>D = (230 ÷ 200) × 1000 = 1150 kg/m³</code>.',
        answerVerifyHtml: 'Dung dịch muối ăn bão hòa một phần trong thực tế có khối lượng riêng nằm trong khoảng <code>1050..1200 kg/m³</code>, nên giá trị <code>1150 kg/m³</code> vừa chuẩn toán học vừa khớp thực nghiệm hóa – lý!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Dùng tổng chiều dài ℓ thay vì độ dãn Δℓ = ℓ − ℓ₀</div>
          <p>Lỗi sai chết người nhất khi đọc đồ thị lò xo là tưởng tổng chiều dài <code>ℓ</code> tỉ lệ thuận trực tiếp với <code>m</code> (viết sai <code>400 ÷ 23 = m ÷ 21.2</code>)! Đường thẳng <code>ℓ(m)</code> cắt trục tung tại <code>ℓ₀ = 15.0 cm ≠ 0</code>, nên chỉ có <b>độ biến thiên <code>Δℓ</code></b> mới tỉ lệ thuận với <code>Δm</code>!</p>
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
          <p><b>Giải nghĩa từ gốc:</b> Trong khoa học thực nghiệm, có 3 loại sai số: <i>sai số hệ thống</i>, <i>sai số ngẫu nhiên</i> (dao động nhỏ cỡ phản xạ bấm giờ <code>±0.2 s</code> quanh giá trị thực), và <i>sai số thô bạo / điểm dị biệt (gross error / outlier)</i> do nhầm thao tác đếm! Nếu nhắm mắt cộng gộp cả điểm sai thô vào trung bình cộng sẽ làm hỏng toàn bộ độ chính xác của các lần đo tốt!</p>
          <ol>
            <li><b>Phát hiện và loại bỏ outlier:</b> <code>t₄ = 28.2 s</code> lệch <code>3.8 s</code> (&gt; 15 lần độ lệch chuẩn ngẫu nhiên <code>~0.18 s</code>, do học sinh bấm dừng ở dao động thứ 18 thay vì 20).</li>
            <li><b>Tính trung bình trên <code>n = 4</code> mẫu hợp lệ rồi chia cho <code>N = 20</code>.</b></li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Kiểm định và loại bỏ điểm sai số thô):</b> Bốn lần đo <code>t₁, t₂, t₃, t₅</code> phân bố sát nhau quanh <code>32.0 s</code> (độ tản mạn cực đại chỉ <code>±0.2 s</code> phù hợp với thời gian phản xạ bấm đồng hồ của tay người), trong khi <code>t₄ = 28.2 s</code> lệch tới <code>−3.8 s</code> (tương ứng đếm thiếu khoảng 2 chu kỳ). Ta loại bỏ điểm dị biệt <code>t₄</code>.</p>
          <p><b>Bước 2 (Tính thời gian trung bình của 20 dao động từ 4 lần đo hợp lệ):</b></p>
          <div class="math-block">t<sub>tb</sub> = ${F('t₁ + t₂ + t₃ + t₅', '4')} = ${F('31.8 + 32.1 + 31.9 + 32.2', '4')} = ${F('128.0', '4')} = 32.0 s</div>
          <p><b>Bước 3 (Tính chu kỳ một dao động toàn phần):</b></p>
          <div class="math-block">T = ${F('t<sub>tb</sub>', 'N')} = ${F('32.0', '20')} = 1.60 s</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính nhanh độ lệch so với mốc chuẩn <code>32.0 s</code>):</b> Đặt mốc <code>32.0 s</code>, độ lệch của 4 lần đo hợp lệ lần lượt là <code>−0.2</code>, <code>+0.1</code>, <code>−0.1</code>, <code>+0.2</code>. Tổng các độ lệch bằng <code>(−0.2 + 0.2) + (+0.1 − 0.1) = 0</code> ngay lập tức ⇒ <code>t<sub>tb</sub> = 32.0 s ⇒ T = 32.0 ÷ 20 = 1.60 s</code>!</p>
        `,
        finalAnswerHtml: 'Chu kỳ dao động trung bình của con lắc là <code>T = 1.60 s</code> (hay <code>1.6 s</code>).',
        answerCalcHtml: 'Loại <code>28.2 s</code> ⇒ <code>t<sub>tb</sub> = 128.0 ÷ 4 = 32.0 s</code> ⇒ <code>T = 32.0 ÷ 20 = 1.60 s</code>.',
        answerVerifyHtml: 'Giải thích cả nguyên nhân vật lý của điểm lỗi: nếu học sinh đếm nhầm 18 dao động hoặc 17.5 dao động (dừng nhầm nửa chu kỳ ngược chiều tại <code>17.5 × 1.60 = 28.0 s ≈ 28.2 s</code>!) — trùng khớp hoàn toàn với cơ chế đếm nhầm nốt qua vị trí cân bằng trong thực hành con lắc!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên loại outlier hoặc loại xong vẫn chia cho 5</div>
          <p>Hai lỗi thường gặp: (1) Cộng cả 5 số chia 5 ra <code>31.24 ÷ 20 = 1.562 s</code> (bị kéo lệch nặng bởi điểm lỗi); (2) Đã bỏ <code>28.2 s</code> khỏi tử số (còn <code>128.0 s</code>) nhưng theo quán tính vẫn chia cho <code>5</code> ở mẫu số thay vì chia cho <code>4</code>!</p>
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
