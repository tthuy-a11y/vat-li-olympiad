/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO — CẤP ĐỘ 2 (LỚP 8–9: TUYỂN SINH VÀO 10 CHUYÊN LÝ & IJSO)
   6 Chuyên Đề Cốt Lõi (201..206) × 4 Bài Phân Bậc = 24 Bài Toán Hoàn Chỉnh
   Kèm Bách Khoa Định Luật (ENCYCLOPEDIA_LEVEL_2) & Sư Phạm Sâu (DEEP_PEDAGOGY_LEVEL_2)
   ========================================================================== */

(function () {
  const F = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;

  window.COMPILED_LEVEL_2 = [
    /* ======================================================================
       CHUYÊN ĐỀ 201 — HỆ RÒNG RỌC, LIÊN KẾT ĐỘNG HỌC & CÔNG CƠ HỌC
       ====================================================================== */
    {
      id: 201,
      grade: 2,
      domain: 'mech',
      curriculumRank: 1,
      traditions: ['vn', 'ru_eu'],
      topic: 'Chuyên đề 201: Hệ ròng rọc, Liên kết động học dây không dãn & Định luật về công',
      shortTitle: 'Hệ Ròng Rọc, Liên Kết Động Học & Công Cơ Học',
      title: 'Hiệu Suất Hệ Ròng Rọc Lũy Thừa Hai Tầng Khi Ròng Rọc Động Có Trọng Lượng',
      exam: 'Đề Thi Vào 10 Chuyên Lý ĐHSP & PTNK',
      stars: 3,
      vizId: 'phys_201_pulley',
      vizTitle: 'Phòng Thí Nghiệm Hệ Ròng Rọc Lũy Thừa, Lực Căng Dây & Công Cơ Học',
      vizGuideHtml: 'Kéo thanh trượt độ nâng tải <code>h</code> để quan sát tỷ lệ dịch chuyển khác nhau của hai ròng rọc động (<code>h</code> và <code>2h</code>), đầu dây kéo (<code>4h</code>) cùng các véc-tơ lực căng.',
      answerUnit: '%',
      answerTolerance: { value: 85, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập hiệu suất H của hệ ròng rọc (%)...',
      acceptedAnswers: ['85'],
      statementHtml: `
        <p>Để nâng đều một kiện hàng có khối lượng <code>M = 68 kg</code> lên cao theo phương thẳng đứng một đoạn <code>h = 1.5 m</code>, người ta sử dụng hệ gồm <code>2 ròng rọc động</code> (<code>R₁, R₂</code>) và <code>1 ròng rọc cố định</code> (<code>R₃</code>) ghép nối tiếp: sợi dây thứ nhất một đầu buộc chặt vào trần nhà, vòng qua ròng rọc động <code>R₁</code> (trục <code>R₁</code> treo kiện hàng <code>M</code>) rồi đi thẳng đứng lên buộc vào móc dưới của ròng rọc động <code>R₂</code>; sợi dây thứ hai một đầu buộc vào trần nhà, vòng qua ròng rọc động <code>R₂</code> rồi đi lên vắt qua ròng rọc cố định <code>R₃</code> xuống tay người kéo.</p>
        <p>Biết mỗi ròng rọc động đều có khối lượng <code>m₀ = 4 kg</code>, các sợi dây nhẹ không dãn, bỏ qua ma sát ở tất cả các trục ròng rọc và lấy <code>g = 10 m/s²</code>. Tất cả các nhánh dây chịu lực đều thẳng đứng.</p>
        <p>Tính hiệu suất cơ học <code>H</code> của hệ ròng rọc này khi nâng kiện hàng đi lên đều (theo đơn vị %).</p>
      `,
      hints: [
        'Tách từng ròng rọc động từ dưới lên trên để tính lực căng dây: ròng rọc động R₁ đỡ cả kiện hàng M lẫn trọng lượng bản thân m₀ nên hai nhánh dây 1 chia đôi tổng trọng lượng (M + m₀)g.',
        'Ròng rọc động R₂ chịu lực căng T₁ của dây 1 kéo xuống cộng thêm trọng lượng bản thân m₀g, tất cả được chia đôi cho hai nhánh dây 2 để ra lực kéo F của người.',
        'Về quãng đường: khi R₁ (và tải M) đi lên đoạn h, đầu dây buộc vào R₂ phải đi lên 2h và đầu dây tay người kéo đi xuống s = 4h! Từ đó tính <sub></sub> ÷ <sub></sub>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Cái bẫy sâu sắc nhất của hệ ròng rọc lũy thừa có khối lượng nằm ở chỗ: hai ròng rọc động <code>R₁</code> và <code>R₂</code> có <i>cùng khối lượng <code>m₀</code></i> nhưng <b>không đi lên cùng một độ cao</b>! Khi tải lên cao <code>h</code>, <code>R₁</code> lên cao <code>h</code> nhưng <code>R₂</code> lại lên cao gấp đôi (<code>2h</code>), tiêu tốn thế năng vô ích gấp đôi <code>R₁</code>!</p>
        <ol>
          <li><b>Phân tích lực căng từ dưới lên:</b> <code>T₁ = (M + m₀)g ÷ 2</code> và <code>F = T₂ = (T₁ + m₀g) ÷ 2</code>.</li>
          <li><b>Liên kết động học quãng đường:</b> <code>s<sub>kéo</sub> = 4h</code> ⇒ <code>H = (Mgh) ÷ (F × 4h) × 100%</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Cân bằng lực & Liên kết dây ★',
          title: 'Tính lực kéo F tại đầu dây tự do và quãng đường kéo s = 4h',
          bodyHtml: `
            <p><b>Bước 1 (Tính lực căng trên hai sợi dây):</b> Trọng lượng kiện hàng là <code>P = Mg = 680 N</code>, trọng lượng mỗi ròng rọc động là <code>p₀ = m₀g = 40 N</code>. Xét cân bằng ròng rọc động <code>R₁</code> rồi đến <code>R₂</code>:</p>
            <div class="math-block">T₁ = ${F('P + p₀', '2')} = ${F('680 + 40', '2')} = 360 N; &nbsp; F = T₂ = ${F('T₁ + p₀', '2')} = ${F('360 + 40', '2')} = 200 N</div>
            <p><b>Bước 2 (Liên kết động học quãng đường):</b> Khi tải và <code>R₁</code> đi lên đoạn <code>h = 1.5 m</code>, nhánh dây nối lên móc <code>R₂</code> rút lên <code>h₁ = 2h = 3.0 m</code>, kéo đầu dây tay người đi xuống đoạn <code>s = 2h₁ = 4h = 6.0 m</code>.</p>
            <p><b>Bước 3 (Tính công và hiệu suất):</b> Công có ích <code>A<sub>ích</sub> = P × h = 680 × 1.5 = 1020 J</code>; công toàn phần <code>A<sub>tp</sub> = F × s = 200 × 6.0 = 1200 J</code>:</p>
            <div class="math-block">H = ${F('A<sub>ích</sub>', 'A<sub>tp</sub>')} × 100% = ${F('1020', '1200')} × 100% = 85%</div>
          `
        },
        {
          tab: 'Cách 2: Bảo toàn cơ năng trực tiếp',
          title: 'Tính tổng độ tăng thế năng của tải và hai ròng rọc động không cần tìm F',
          bodyHtml: `
            <p><b>Bước 1 (Áp dụng định luật bảo toàn công khi không có ma sát):</b> Toàn bộ công của người kéo chuyển thành độ tăng thế năng trọng trường của kiện hàng <code>M</code> (lên cao <code>h</code>), ròng rọc động <code>R₁</code> (lên cao <code>h</code>) và ròng rọc động <code>R₂</code> (lên cao <code>2h</code>):</p>
            <div class="math-block">A<sub>tp</sub> = Mgh + m₀gh + m₀g(2h) = (M + 3m₀)gh</div>
            <p><b>Bước 2 (Lập tỉ số khử sạch <code>g</code> và <code>h</code>):</b></p>
            <div class="math-block">H = ${F('M', 'M + 3m₀')} × 100% = ${F('68', '68 + 3 × 4')} × 100% = ${F('68', '80')} × 100% = 85%</div>
          `
        }
      ],
      finalAnswerHtml: 'Hiệu suất cơ học của hệ ròng rọc là <code>H = 85%</code> (với lực kéo của người <code>F = 200 N</code>).',
      answerCalcHtml: '<code>H = 68 ÷ (68 + 3 × 4) × 100% = (68 ÷ 80) × 100% = 85%</code>.',
      answerVerifyHtml: 'Kiểm tra khớp hai phương pháp: <code>A<sub>tp</sub> = 200 × 6.0 = 1200 J</code> bằng đúng <code>A<sub>ích</sub> (1020 J) + A<sub>R1</sub> (40 × 1.5 = 60 J) + A<sub>R2</sub> (40 × 3.0 = 120 J) = 1200 J</code>.',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p>Học sinh rất hay gộp vội hai ròng rọc động thành <code>M + 2m₀ = 76 kg</code> rồi chia 4 ra <code>F = 190 N</code>! Cách gộp đó sai vì chỉ đúng khi hai ròng rọc động treo trên cùng một khung đi lên cùng độ cao <code>h</code> (pa-lăng thường), còn ở hệ ròng rọc lũy thừa thì <code>R₂</code> đi lên gấp đôi <code>R₁</code> nên đóng góp trọng số <code>2m₀</code>!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu ghép nối tiếp <code>n</code> ròng rọc động giống nhau (mỗi chiếc nặng <code>m₀</code>), hệ số lợi lực lý tưởng là <code>2ⁿ</code> nhưng khối lượng vô ích quy đổi lên tải là <code>m₀(1 + 2 + 4 + … + 2ⁿ⁻¹) = (2ⁿ − 1)m₀</code>!</p>
      `,

      exam2: {
        title: 'Người Thợ Sơn Đứng Trên Sàn Treo Tự Kéo Mình Đi Lên Đều Qua Hệ Ròng Rọc',
        exam: 'Đề Thi Vào 10 Chuyên Lý ĐHKHTN & Tuyển Tập Savchenko',
        twistSummary: 'Phương pháp chọn biên hệ vật kín {Người + Sàn} giúp giải trong 1 dòng mà không cần tìm nội lực ép giữa chân người và sàn (và kiểm chứng lại bằng tách vật).',
        answerUnit: 'N',
        answerTolerance: { value: 280, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập lực kéo dây F của người thợ (N)...',
        acceptedAnswers: ['280'],
        statementHtml: `
          <p>Một người thợ sơn có khối lượng <code>M = 60 kg</code> đứng trên một tấm sàn công tác có khối lượng <code>m<sub>s</sub> = 24 kg</code>. Khung sàn gắn chặt với trục của một ròng rọc động nhẹ <code>R₂</code>; trên trần nhà gắn cố định một ròng rọc cố định <code>R₁</code>.</p>
          <p>Một sợi dây nhẹ không dãn có một đầu buộc cố định vào móc dưới của khung ròng rọc cố định <code>R₁</code> trên trần, đi thẳng đứng xuống vòng qua ròng rọc động <code>R₂</code> của sàn, đi ngược thẳng đứng lên vắt qua ròng rọc cố định <code>R₁</code> rồi buông thẳng đứng xuống tay người thợ đang đứng trên sàn. Bỏ qua mọi ma sát và lấy <code>g = 10 m/s²</code>.</p>
          <p>Tính độ lớn lực <code>F</code> mà người thợ phải kéo đầu dây thẳng đứng hướng xuống để nâng cả mình và tấm sàn đi lên thẳng đều (theo đơn vị N).</p>
        `,
        hints: [
          'Khoanh một đường biên kín bao quanh toàn bộ HỆ {Người thợ + Tấm sàn + Ròng rọc động R₂} rồi đếm xem có tất cả BAO NHIÊU nhánh dây thẳng đứng cắt qua biên hệ để kéo hệ đi lên!',
          'Đừng quên nhánh dây thứ 3 nằm trong tay người thợ: khi người kéo dây hướng xuống với lực F, theo Định luật III Newton sợi dây kéo ngược tay người HƯỚNG LÊN với lực căng T = F!',
          'Cân bằng tổng lực căng các nhánh dây hướng lên với tổng trọng lượng (M + <sub></sub>)g của hệ kín.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Khi người đứng ngay trên sàn được nâng, phản lực pháp tuyến <code>N</code> giữa bàn chân và mặt sàn trở thành <b>nội lực</b> bên trong hệ <code>{Người + Sàn}</code>. Thay vì giải hệ phương trình tách rời, ta vẽ mặt cắt cắt ngang các nhánh dây treo hệ: mọi nhánh cùng thuộc một sợi dây liên tục không ma sát nên đều mang cùng một lực căng <code>T = F</code>!</p>
          <ol>
            <li><b>Đếm số nhánh dây treo hệ <code>{Người + Sàn}</code>:</b> 2 nhánh vòng qua ròng rọc động <code>R₂</code> + 1 nhánh cầm ở tay người = <b>3 nhánh</b>!</li>
            <li><b>Cân bằng hệ:</b> <code>3F = (M + m<sub>s</sub>)g</code> (và kiểm tra điều kiện <code>N = Mg − F ≥ 0</code> để chân người không bị nhấc bổng khỏi sàn!).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác định lực căng trên sợi dây duy nhất):</b> Người kéo dây xuống với lực <code>F</code> nên lực căng tại mọi điểm trên sợi dây là <code>T = F</code>.</p>
          <p><b>Bước 2 (Xét cân bằng của hệ vật kín <code>{Người + Sàn + R₂}</code>):</b> Ngoại lực theo phương thẳng đứng tác dụng lên hệ gồm tổng trọng lực <code>P<sub>hệ</sub> = (M + m<sub>s</sub>)g = (60 + 24) × 10 = 840 N</code> hướng xuống, và <b>3 nhánh dây</b> cùng kéo hệ hướng lên (2 nhánh nâng vành ròng rọc động <code>R₂</code> cộng 1 nhánh kéo tay người hướng lên):</p>
          <div class="math-block">3T = (M + m<sub>s</sub>)g ⇒ F = T = ${F('840', '3')} = 280 N</div>
          <p><b>Bước 3 (Kiểm tra điều kiện đứng vững trên sàn):</b> Lực ép của chân người lên sàn là <code>N = Mg − F = 600 − 280 = 320 N &gt; 0</code>, chứng tỏ người thợ hoàn toàn đứng vững trên sàn để kéo dây!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tách riêng hai vật Người và Sàn để đối chiếu):</b><br>• Xét riêng người (<code>P₁ = 600 N</code> xuống; lực căng dây kéo tay <code>F</code> lên; phản lực sàn <code>N</code> lên): <code>F + N = 600</code> (1).<br>• Xét riêng sàn + <code>R₂</code> (<code>P₂ = 240 N</code> xuống; áp lực chân người <code>N</code> đè xuống; 2 nhánh dây qua <code>R₂</code> kéo <code>2F</code> lên): <code>2F = 240 + N</code> (2).<br>Cộng (1) và (2) vế theo vế khử <code>N</code>: <code>3F = 840 ⇒ F = 280 N</code> (và <code>N = 320 N</code>).</p>
        `,
        finalAnswerHtml: 'Người thợ cần kéo dây với lực <code>F = 280 N</code> (khi đó chân người nén lên sàn một lực <code>320 N</code>).',
        answerCalcHtml: '<code>F = (60 + 24) × 10 ÷ 3 = 840 ÷ 3 = 280 N</code>.',
        answerVerifyHtml: 'Kiểm chứng bằng công cơ học: khi sàn đi lên <code>1 m</code>, hai nhánh qua <code>R₂</code> ngắn lại <code>2 m</code> đẩy ra <code>2 m</code> dây qua <code>R₁</code>, đồng thời bản thân tay người đi lên <code>1 m</code> nên tay phải thu vào <code>2 + 1 = 3 m</code> dây! Công tay kéo <code>280 × 3 = 840 J = 840 N × 1 m</code>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên nhánh dây thứ 3 ở tay người (chia 2 thay vì chia 3!)</div>
          <p>Nếu tưởng giống người đứng dưới đất kéo sàn và viết <code>2F = 840 ⇒ F = 420 N</code> là sai hoàn toàn! Khi người đứng dưới đất, lực căng nhánh dây thứ 3 truyền xuống đất; còn khi người đứng ngay trên sàn, lực dây kéo tay người hướng lên đã tự đỡ bớt một phần trọng lượng cơ thể!</p>
        `
      },

      exam3: {
        title: 'Công Suất Động Cơ Kéo Vật Qua Ròng Rọc Động Trên Mặt Phẳng Nghiêng Có Ma Sát',
        exam: 'Đề Thi Vào 10 Chuyên Lý Hà Nội – Amsterdam',
        twistSummary: 'Kết hợp hai máy cơ đơn giản (mặt phẳng nghiêng + ròng rọc động) với ma sát trượt và liên kết vận tốc <sub></sub> = <sub></sub> / 2 để tính công suất động cơ.',
        answerUnit: 'W',
        answerTolerance: { value: 210, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập công suất cơ học P của động cơ (W)...',
        acceptedAnswers: ['210'],
        statementHtml: `
          <p>Một xe goòng <code>A</code> có khối lượng <code>m = 50 kg</code> được kéo đi lên thẳng đều dọc theo một mặt phẳng nghiêng cố định có chiều dài dốc <code>L = 5 m</code> và chiều cao đỉnh dốc <code>h = 3 m</code>. Đầu trước của xe goòng gắn chặt một ròng rọc động nhẹ.</p>
          <p>Một sợi dây cáp nhẹ không dãn có một đầu buộc cố định vào cọc ở đỉnh dốc, chạy dọc mặt dốc xuống vòng qua ròng rọc động trên xe <code>A</code> rồi kéo ngược lên song song với mặt dốc vào tang cuốn của một động cơ điện đặt ở đỉnh dốc. Biết lực ma sát cản trở chuyển động của xe dọc theo mặt dốc không đổi bằng <code>F<sub>ms</sub> = 50 N</code>, động cơ thu dây vào tang cuốn với tốc độ thu dây không đổi <code>v<sub>d</sub> = 1.2 m/s</code>, bỏ qua ma sát ở ròng rọc và lấy <code>g = 10 m/s²</code>.</p>
          <p>Tính công suất cơ học <code>P</code> mà động cơ phát ra để kéo dây cáp (theo đơn vị W).</p>
        `,
        hints: [
          'Dùng định luật về công trên mặt phẳng nghiêng để tìm thành phần trọng lực kéo xe trượt xuống dốc: <sub></sub> = m g × (h ÷ L).',
          'Cộng thêm lực cản ma sát <sub></sub> = 50 N để được tổng lực kéo <sub></sub> cần tác dụng trực tiếp lên trục xe A dọc theo mặt dốc.',
          'Vì ròng rọc động gắn trên xe A có 2 nhánh dây song song mặt dốc, lực căng dây cáp vào động cơ chỉ bằng F = <sub></sub> ÷ 2 (nhưng tốc độ dây gấp đôi tốc độ xe!). Tính P = F × <sub></sub>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Cần phân biệt thật rạch ròi <b>tốc độ thu dây của tang động cơ</b> (<code>v<sub>d</sub> = 1.2 m/s</code>) với <b>tốc độ đi lên của xe goòng</b> (<code>v<sub>xe</sub> = v<sub>d</sub> ÷ 2 = 0.6 m/s</code>). Công suất tại đầu dây động cơ <code>P = F<sub>dây</sub> × v<sub>d</sub></code> luôn bằng tổng công suất kéo xe <code>F<sub>xe</sub> × v<sub>xe</sub></code>!</p>
          <ol>
            <li><b>Tổng lực cần kéo xe dọc mặt nghiêng:</b> <code>F<sub>xe</sub> = mg(h ÷ L) + F<sub>ms</sub></code>.</li>
            <li><b>Lực căng dây động cơ &amp; Công suất:</b> <code>F = F<sub>xe</sub> ÷ 2</code> ⇒ <code>P = F × v<sub>d</sub></code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tìm tổng lực kéo cần thiết dọc mặt dốc tại xe goòng <code>A</code>):</b> Trọng lượng của xe là <code>mg = 500 N</code>. Thành phần trọng lực dọc theo mặt phẳng nghiêng có độ lớn <code>P<sub>∥</sub> = mg × (h ÷ L) = 500 × (3 ÷ 5) = 300 N</code>. Để xe đi lên đều thắng cả trọng lực lẫn ma sát <code>F<sub>ms</sub> = 50 N</code>, tổng lực kéo lên trục ròng rọc gắn trên xe phải bằng:</p>
          <div class="math-block">F<sub>xe</sub> = P<sub>∥</sub> + F<sub>ms</sub> = 300 + 50 = 350 N</div>
          <p><b>Bước 2 (Lực căng dây tại tang cuốn động cơ):</b> Hai nhánh dây qua ròng rọc động trên xe đều song song với mặt dốc nên chia đôi lực kéo xe:</p>
          <div class="math-block">F = ${F('F<sub>xe</sub>', '2')} = ${F('350', '2')} = 175 N</div>
          <p><b>Bước 3 (Công suất cơ học của động cơ):</b> Động cơ cuốn dây với tốc độ <code>v<sub>d</sub> = 1.2 m/s</code>:</p>
          <div class="math-block">P = F × v<sub>d</sub> = 175 × 1.2 = 210 W</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính theo tốc độ thực của xe và tổng công đi hết cả con dốc):</b> Vì dây cuốn qua ròng rọc động nên tốc độ đi lên dốc của xe là <code>v<sub>xe</sub> = v<sub>d</sub> ÷ 2 = 1.2 ÷ 2 = 0.6 m/s</code>. Thời gian xe đi hết con dốc dài <code>L = 5 m</code> là <code>τ = 5 ÷ 0.6 = 25/3 s</code>. Tổng công nâng xe lên cao <code>h = 3 m</code> và thắng ma sát trên <code>L = 5 m</code> là <code>A = mgh + F<sub>ms</sub>L = 500 × 3 + 50 × 5 = 1750 J</code>. Công suất động cơ: <code>P = A ÷ τ = 1750 ÷ (25/3) = 210 W</code>!</p>
        `,
        finalAnswerHtml: 'Công suất cơ học của động cơ kéo cáp là <code>P = 210 W</code>.',
        answerCalcHtml: '<code>F<sub>xe</sub> = 500 × (3/5) + 50 = 350 N</code> ⇒ <code>F = 175 N</code> ⇒ <code>P = 175 × 1.2 = 210 W</code>.',
        answerVerifyHtml: 'Đối chiếu bảo toàn công suất: <code>F × v<sub>d</sub> = 175 × 1.2 = 210 W</code> trùng khít với <code>F<sub>xe</sub> × v<sub>xe</sub> = 350 × 0.6 = 210 W</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhân chéo nhầm <sub></sub> × <sub></sub> = 420 W</div>
          <p>Rất nhiều thí sinh tính đúng <code>F<sub>xe</sub> = 350 N</code> rồi nhân thẳng với tốc độ thu dây <code>v<sub>d</sub> = 1.2 m/s</code> ra <code>420 W</code> (quên rằng <code>1.2 m/s</code> là tốc độ của <i>sợi dây</i> nơi chịu lực <code>175 N</code>, còn <i>chiếc xe</i> chịu lực <code>350 N</code> chỉ đi với tốc độ <code>0.6 m/s</code>!).</p>
        `
      },

      exam4: {
        title: 'Cân Bằng Hệ Dây Liên Tục Bất Đối Xứng Qua Bốn Ròng Rọc (Phương Pháp Bảo Toàn Dây Kvant)',
        exam: 'Đề Thi Vào 10 Chuyên Lý ĐHKHTN & Tạp Chí Kvant Nga',
        twistSummary: 'Một sợi dây liên tục duy nhất luồn qua 2 ròng rọc cố định và 2 ròng rọc động rồi buộc ngược đầu cuối vào trục ròng rọc động thứ nhất tạo tỉ số cân bằng 3 : 2.',
        answerUnit: 'kg',
        answerTolerance: { value: 14, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng của vật B để hệ cân bằng (kg)...',
        acceptedAnswers: ['14'],
        statementHtml: `
          <p>Trên trần nhà nằm ngang gắn cố định hai ròng rọc cố định nhẹ <code>C₁</code> và <code>C₂</code>; phía dưới có hai ròng rọc động nhẹ <code>D₁</code> (treo vật <code>A</code> có khối lượng <code>m<sub>A</sub> = 21 kg</code>) và <code>D₂</code> (treo vật <code>B</code> có khối lượng <code>m<sub>B</sub></code>).</p>
          <p>Một sợi dây mảnh, nhẹ, không dãn duy nhất được luồn liên tục như sau: đầu đầu tiên buộc chặt vào trần nhà, đi thẳng đứng xuống vòng dưới ròng rọc động <code>D₁</code>, đi thẳng đứng lên vắt qua ròng rọc cố định <code>C₁</code>, đi thẳng đứng xuống vòng dưới ròng rọc động <code>D₂</code>, đi thẳng đứng lên vắt qua ròng rọc cố định <code>C₂</code>, rồi đầu cuối cùng đi thẳng đứng xuống <b>buộc chặt vào khung trục của ròng rọc động <code>D₁</code></b>. Bỏ qua mọi ma sát, các nhánh dây đều thẳng đứng và hai ròng rọc động không vướng vào nhau.</p>
          <p>Tính khối lượng <code>m<sub>B</sub></code> của vật <code>B</code> để hệ thống nằm cân bằng (theo đơn vị kg).</p>
        `,
        hints: [
          'Toàn bộ hệ chỉ được nối bởi MỘT sợi dây liên tục duy nhất vắt qua các ròng rọc nhẹ không ma sát, nên lực căng tại mọi nhánh thẳng đứng của sợi dây đều bằng nhau và bằng T!',
          'Đếm thật kỹ số nhánh dây thẳng đứng hướng lên nâng ròng rọc động D₁ (gồm 2 nhánh ở hai bên vành ròng rọc D₁ CỘNG THÊM 1 nhánh từ ròng rọc trần C₂ thả xuống buộc vào khung D₁!).',
          'Đếm số nhánh dây thẳng đứng hướng lên nâng ròng rọc động D₂ (2 nhánh ở hai bên vành D₂), rồi lập tỉ số <sub></sub> ÷ <sub></sub> (hoặc kiểm chứng bằng bảo toàn chiều dài dây 3y₁ + 2y₂ = const).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Đây là bài toán mẫu mực để thấy sự thống nhất tuyệt đẹp giữa <b>Tĩnh học lực căng</b> và <b>Nguyên lý công ảo / Bảo toàn chiều dài dây</b> của trường phái Nga (Kvant): hệ số đứng trước tọa độ chiều dài dây <code>yᵢ</code> của ròng rọc nào chính là số nhánh lực căng <code>T</code> nâng ròng rọc đó!</p>
          <ol>
            <li><b>Cách tĩnh học:</b> Đếm số nhánh dây mang lực căng <code>T</code> kéo <code>D₁</code> lên (<code>3T</code>) và kéo <code>D₂</code> lên (<code>2T</code>).</li>
            <li><b>Cách động học dây không dãn:</b> Gọi <code>y₁, y₂</code> là khoảng cách từ trần xuống <code>D₁, D₂</code> ⇒ Tổng chiều dài dây chịu tải <code>L = 3y₁ + 2y₂ = const</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính chất lực căng trên sợi dây liên tục duy nhất):</b> Vì các ròng rọc rất nhẹ và không ma sát, lực căng trên mọi nhánh của sợi dây duy nhất đều có cùng độ lớn <code>T</code>.</p>
          <p><b>Bước 2 (Điều kiện cân bằng lực trên từng cụm ròng rọc động):</b></p>
          <p>• Xét cụm <code>{D₁ + vật A}</code>: có 2 nhánh dây đi từ hai bên vành <code>D₁</code> lên trần và <code>C₁</code>, cộng thêm 1 đầu dây cuối thả từ <code>C₂</code> trên trần xuống buộc vào khung <code>D₁</code> (cũng kéo <code>D₁</code> hướng thẳng đứng lên trên!). Tổng lực hướng lên là <code>3T</code>:</p>
          <div class="math-block">3T = m<sub>A</sub>g &nbsp; (1)</div>
          <p>• Xét cụm <code>{D₂ + vật B}</code>: chỉ có 2 nhánh dây đi từ hai bên vành <code>D₂</code> lên <code>C₁</code> và <code>C₂</code>:</p>
          <div class="math-block">2T = m<sub>B</sub>g &nbsp; (2)</div>
          <p><b>Bước 3 (Tìm khối lượng <code>m<sub>B</sub></code>):</b> Chia <code>(2)</code> cho <code>(1)</code> vế theo vế:</p>
          <div class="math-block">${F('m<sub>B</sub>', 'm<sub>A</sub>')} = ${F('2', '3')} ⇒ m<sub>B</sub> = ${F('2', '3')} × 21 = 14 kg</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phương pháp bảo toàn chiều dài dây &amp; Công ảo Kvant):</b> Gọi <code>y₁</code> và <code>y₂</code> là tọa độ thẳng đứng hướng xuống (tính từ trần) của <code>D₁</code> và <code>D₂</code>. Cộng chiều dài 5 nhánh dây thẳng đứng: <code>y₁</code> (trần → <code>D₁</code>) + <code>y₁</code> (<code>D₁</code> → <code>C₁</code>) + <code>y₂</code> (<code>C₁</code> → <code>D₂</code>) + <code>y₂</code> (<code>D₂</code> → <code>C₂</code>) + <code>y₁</code> (<code>C₂</code> → khung <code>D₁</code>) = <code>3y₁ + 2y₂ = const</code>! Nếu cho <code>D₁</code> dịch xuống một đoạn nhỏ <code>Δy₁ &gt; 0</code> thì <code>3Δy₁ + 2Δy₂ = 0 ⇒ Δy₂ = −(3/2)Δy₁</code> (vật B đi lên gấp rưỡi đoạn vật A đi xuống). Để tổng công trọng lực bằng không tại cân bằng: <code>m<sub>A</sub>g Δy₁ + m<sub>B</sub>g Δy₂ = 0 ⇒ m<sub>A</sub> = (3/2)m<sub>B</sub> ⇒ m<sub>B</sub> = 14 kg</code>!</p>
        `,
        finalAnswerHtml: 'Khối lượng của vật <code>B</code> để hệ cân bằng là <code>m<sub>B</sub> = 14 kg</code> (lực căng sợi dây khi đó là <code>T = 70 N</code>).',
        answerCalcHtml: '<code>T = (21 × 10) ÷ 3 = 70 N</code> ⇒ <code>m<sub>B</sub> = (2 × 70) ÷ 10 = 14 kg</code>.',
        answerVerifyHtml: 'Kiểm tra công ảo: khi vật A (<code>210 N</code>) hạ xuống <code>2 cm</code> (công trọng lực <code>+420 N·cm</code>), sợi dây nhả ra <code>3 × 2 = 6 cm</code> kéo hai nhánh của vật B (<code>140 N</code>) đi lên <code>6 ÷ 2 = 3 cm</code> (công trọng lực <code>−140 × 3 = −420 N·cm</code>) ⇒ tổng công bằng <code>0</code>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Xác định sai chiều kéo của đầu dây cuối buộc vào D₁</div>
          <p>Nếu nhìn vội không chú ý rằng đầu dây cuối đã <b>vắt qua ròng rọc trần C₂ rồi mới thả từ trên xuống buộc vào D₁</b> (kéo D₁ hướng LÊN ⇒ <code>3T</code>), học sinh dễ nhầm với trường hợp dây đi từ dưới kéo D₁ hướng XUỐNG (<code>2T − T = T</code>) và ra đáp số sai gấp 3 lần!</p>
        `
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 202 — CÂN BẰNG NHIỆT CHUYỂN PHA NƯỚC ĐÁ – HƠI NƯỚC
       ====================================================================== */
    {
      id: 202,
      grade: 2,
      domain: 'thermo',
      curriculumRank: 2,
      traditions: ['vn', 'asia'],
      topic: 'Chuyên đề 202: Cân bằng nhiệt có chuyển pha Nước đá – Nước lỏng – Hơi nước',
      shortTitle: 'Cân Bằng Nhiệt Chuyển Pha Nước Đá – Hơi Nước',
      title: 'Biện Luận Nước Đá Lạnh Tan Một Phần Trong Bình Nước Ấm',
      exam: 'Đề Thi Vào 10 Chuyên Lý ĐHKHTN & Hà Nội – Amsterdam',
      stars: 4,
      vizId: 'phys_202_phase',
      vizTitle: 'Giản Đồ Nhiệt Độ – Nhiệt Lượng T(Q) Chuyển Pha Nước Đá – Nước – Hơi',
      vizGuideHtml: 'Kéo thanh trượt nhiệt lượng trao đổi <code>Q</code> trên giản đồ chuyển pha <code>T–Q</code> để thấy thềm nằm ngang ở <code>0 °C</code> khi nước đá đang nóng chảy một phần.',
      answerUnit: 'g',
      answerTolerance: { value: 505, relTol: 0.005, absTol: 0.2 },
      answerPlaceholder: 'Nhập tổng khối lượng nước lỏng khi cân bằng (g)...',
      acceptedAnswers: ['505'],
      statementHtml: `
        <p>Một bình cách nhiệt lý tưởng (nhiệt dung không đáng kể) chứa <code>m₁ = 400 g</code> nước ở nhiệt độ <code>t₁ = 25 °C</code>. Người ta thả nhẹ vào bình một khối nước đá đặc có khối lượng <code>m₂ = 200 g</code> đang ở nhiệt độ <code>t₂ = −16 °C</code>.</p>
        <p>Biết nhiệt dung riêng của nước lỏng là <code>c₁ = 4200 J/(kg·K)</code>, nhiệt dung riêng của nước đá là <code>c₂ = 2100 J/(kg·K)</code>, nhiệt nóng chảy riêng của nước đá ở <code>0 °C</code> là <code>λ = 3.36 × 10⁵ J/kg</code> và bỏ qua mọi sự trao đổi nhiệt với môi trường ngoài.</p>
        <p>Tính <b>tổng khối lượng nước ở thể lỏng</b> có trong bình khi hệ đạt trạng thái cân bằng nhiệt (theo đơn vị g).</p>
      `,
      hints: [
        'TUYỆT ĐỐI KHÔNG giả sử ngay đá tan hết! Hãy dùng mốc bản lề 0 °C để tính 3 ngưỡng nhiệt lượng chuẩn trước khi lập phương trình.',
        'Tính: (1) Nhiệt lượng tối đa <sub></sub> khi 400 g nước hạ từ 25 °C về 0 °C; (2) Nhiệt lượng <sub></sub> để 200 g đá tăng từ −16 °C lên 0 °C; (3) Nhiệt lượng <sub></sub> để làm tan hết 200 g đá ở 0 °C.',
        'So sánh <sub></sub> với <sub></sub> và (<sub></sub> + <sub></sub>) để thấy đá chỉ tan một phần Δm ở 0 °C, rồi nhớ cộng <sub></sub> = m₁ + Δm!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong bài toán nhiệt chuyển pha, nhiệt độ cân bằng có thể bị "neo" cứng tại điểm chuyển pha <code>0 °C</code> với hỗn hợp hai pha cùng tồn tại! Phương pháp chuẩn mực của mọi kỳ thi Chuyên Lý là <b>So sánh ngân sách nhiệt lượng tại mốc <code>0 °C</code></b>:</p>
        <ol>
          <li><b>Tính nguồn cung tối đa về <code>0 °C</code>:</b> <code>Q<sub>1→0</sub> = m₁c₁t₁</code>.</li>
          <li><b>Đối chiếu với hai nấc cầu của đá:</b> Nấc 1 làm ấm đá lên <code>0 °C</code> (<code>Q<sub>đá→0</sub></code>) và Nấc 2 làm tan toàn bộ đá (<code>m₂λ</code>). Nếu rơi vào giữa hai nấc thì <code>t<sub>cb</sub> = 0 °C</code> và <code>Δm<sub>tan</sub> = (Q<sub>1→0</sub> − Q<sub>đá→0</sub>) ÷ λ</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: So sánh ngưỡng mốc 0 °C ★',
          title: 'Biện luận chặt chẽ 3 ngưỡng nhiệt lượng tại điểm nóng chảy 0 °C',
          bodyHtml: `
            <p><b>Bước 1 (Tính các ngưỡng nhiệt lượng giới hạn tại mốc <code>0 °C</code>):</b></p>
            <p>• Nhiệt lượng tối đa mà <code>m₁ = 0.40 kg</code> nước tỏa ra khi hạ từ <code>25 °C</code> xuống <code>0 °C</code>:</p>
            <div class="math-block">Q<sub>tỏa,max</sub> = m₁ c₁ (25 − 0) = 0.40 × 4200 × 25 = 42000 J</div>
            <p>• Nhiệt lượng cần để đưa <code>m₂ = 0.20 kg</code> nước đá từ <code>−16 °C</code> lên <code>0 °C</code> (chưa nóng chảy):</p>
            <div class="math-block">Q<sub>đá→0</sub> = m₂ c₂ [0 − (−16)] = 0.20 × 2100 × 16 = 6720 J</div>
            <p>• Nhiệt lượng cần thêm nếu muốn làm nóng chảy hoàn toàn <code>0.20 kg</code> nước đá ở <code>0 °C</code>: <code>Q<sub>tan hết</sub> = m₂ λ = 0.20 × 336000 = 67200 J</code>.</p>
            <p><b>Bước 2 (Biện luận trạng thái cân bằng):</b> Vì <code>6720 J &lt; 42000 J &lt; 6720 + 67200 = 73920 J</code>, toàn bộ nước hạ về <code>0 °C</code>, toàn bộ đá tăng lên <code>0 °C</code> và <b>nước đá chỉ nóng chảy một phần</b> ở nhiệt độ cân bằng <code>t<sub>cb</sub> = 0 °C</code>!</p>
            <p><b>Bước 3 (Tính lượng đá tan và tổng lượng nước lỏng):</b> Phần nhiệt lượng dư dùng để làm tan đá là <code>ΔQ = 42000 − 6720 = 35280 J</code>:</p>
            <div class="math-block">Δm = ${F('ΔQ', 'λ')} = ${F('35280', '336000')} = 0.105 kg = 105 g ⇒ m<sub>nước</sub> = 400 + 105 = 505 g</div>
          `
        },
        {
          tab: 'Cách 2: Đơn vị quy đổi "Gam-Độ Nước"',
          title: 'Chia toàn bộ hệ số nhiệt cho 4.2 J/(g·K) để tính nhẩm không sai số',
          bodyHtml: `
            <p><b>Bước 1 (Nhận xét tỉ số vàng của nước):</b> Với <code>c₁ = 4.2 J/(g·K)</code>, ta có <code>c₂ = 2.1 = 0.5 c₁</code> và <code>λ = 336 J/g = 80 c₁</code>! Nghĩa là làm tan <code>1 g</code> đá ở <code>0 °C</code> tốn nhiệt đúng bằng làm <code>1 g</code> nước tăng <code>80 °C</code>.</p>
            <p><b>Bước 2 (Tính nhẩm ngân sách theo đơn vị <code>c₁</code>):</b> Nước cung cấp tới <code>0 °C</code> là <code>400 × 25 = 10000</code> đơn vị. Đá từ <code>−16 °C</code> lên <code>0 °C</code> tiêu thụ <code>200 × 0.5 × 16 = 1600</code> đơn vị. Còn dư <code>10000 − 1600 = 8400</code> đơn vị dùng để làm tan đá (tối đa tan hết 200 g cần <code>200 × 80 = 16000</code> đơn vị). Vậy lượng đá tan là <code>Δm = 8400 ÷ 80 = 105 g</code> ⇒ Tổng nước lỏng: <code>400 + 105 = 505 g</code>!</p>
          `
        }
      ],
      finalAnswerHtml: 'Khi cân bằng nhiệt (ở <code>0 °C</code>), trong bình có <code>505 g</code> nước lỏng (và còn lại <code>95 g</code> nước đá chưa tan).',
      answerCalcHtml: '<code>ΔQ = 42000 − 6720 = 35280 J</code> ⇒ <code>Δm = 35280 ÷ 336 = 105 g</code> ⇒ <code>m<sub>lỏng</sub> = 400 + 105 = 505 g</code>.',
      answerVerifyHtml: 'Kiểm tra bảo toàn khối lượng và năng lượng: <code>505 g nước + 95 g đá = 600 g</code>; nhiệt thu <code>6720 + 0.105 × 336000 = 6720 + 35280 = 42000 J = Q<sub>tỏa</sub></code>.',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p>Hai lỗi chí mạng trong thi Chuyên: (1) Giả sử bừa đá tan hết rồi lập phương trình tìm <code>t<sub>cb</sub></code>, ra nghiệm âm <code>t<sub>cb</sub> ≈ −12.7 °C</code> mà không biết nước ở <code>−12.7 °C</code> đã đông đặc từ lâu!; (2) Tính đúng <code>Δm = 105 g</code> đá tan rồi vội điền đáp số <code>105</code> mà quên cộng với <code>400 g</code> nước có sẵn trong bình!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu lượng nước ban đầu ít hơn rất nhiều còn khối đá rất lớn và rất lạnh (<code>Q<sub>đá→0</sub> &gt; Q<sub>tỏa,max</sub> + m₁λ</code>), chuyện ngược lại sẽ xảy ra: toàn bộ nước trong bình bị <b>đông đặc hoàn toàn thành đá</b> và cân bằng ở nhiệt độ âm <code>t<sub>cb</sub> &lt; 0 °C</code>!</p>
      `,

      exam2: {
        title: 'Sục Hơi Nước Bão Hòa 100 °C Vào Hỗn Hợp Nước Và Nước Đá Đang Ở 0 °C',
        exam: 'IJSO Quốc Tế & Đề Thi Vào 10 Chuyên Lý PTNK',
        twistSummary: 'Quá trình chuyển pha kép hai đầu (ngưng tụ hơi nước ở 100 °C tỏa ẩn nhiệt cực lớn L và nóng chảy hoàn toàn nước đá ở 0 °C thu ẩn nhiệt λ).',
        answerUnit: '°C',
        answerTolerance: { value: 40, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập nhiệt độ cân bằng cuối cùng t (°C)...',
        acceptedAnswers: ['40'],
        statementHtml: `
          <p>Một bình nhiệt lượng kế cách nhiệt lý tưởng chứa sẵn hỗn hợp gồm <code>m₁ = 300 g</code> nước lỏng và <code>m₂ = 150 g</code> nước đá đang nằm cân bằng nhiệt ở <code>0 °C</code>. Người ta dẫn từ từ <code>m₃ = 50 g</code> hơi nước bão hòa ở <code>100 °C</code> sục vào bình sao cho toàn bộ hơi nước trao đổi nhiệt hoàn toàn với hỗn hợp trong bình.</p>
          <p>Biết nhiệt dung riêng của nước lỏng là <code>c = 4200 J/(kg·K)</code>, nhiệt nóng chảy riêng của nước đá ở <code>0 °C</code> là <code>λ = 3.36 × 10⁵ J/kg</code> và nhiệt hóa hơi riêng của nước ở <code>100 °C</code> là <code>L = 2.268 × 10⁶ J/kg</code>. Bỏ qua nhiệt dung của bình và mất mát nhiệt.</p>
          <p>Tính nhiệt độ cân bằng <code>t</code> của hệ trong bình khi ổn định (theo đơn vị °C).</p>
        `,
        hints: [
          'Chỉ 50 g hơi nước nhưng nhiệt hóa hơi riêng L lớn gấp gần 7 lần λ, nên hãy kiểm tra ngay nhiệt lượng ngưng tụ <sub></sub> = m₃L ở 100 °C so với nhiệt lượng làm tan hết 150 g đá <sub></sub> = m₂λ!',
          'Tính tổng nhiệt lượng nếu 50 g hơi ngưng tụ hết thành nước ở 100 °C rồi hạ về 0 °C, trừ đi <sub></sub> để khẳng định toàn bộ đá tan sạch và hơi cũng ngưng tụ sạch (0 °C < t < 100 °C).',
          'Chú ý ở trạng thái cuối cùng, TỔNG khối lượng nước lỏng ở nhiệt độ t là m₁ + m₂ + m₃ = 300 + 150 + 50 = 500 g!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Hơi nước ở <code>100 °C</code> gây bỏng nặng gấp nhiều lần nước sôi ở <code>100 °C</code> chính vì khi ngưng tụ, mỗi gam hơi giải phóng tới <code>2268 J</code> (tương đương nước sôi hạ <code>540 °C</code>!). Ta kiểm tra hai đầu <code>0 °C</code> và <code>100 °C</code> để xác nhận trạng thái cuối là 100% nước lỏng ở giữa <code>(0 °C, 100 °C)</code>.</p>
          <ol>
            <li><b>Kiểm tra biên <code>0 °C</code> và <code>100 °C</code>:</b> <code>Q<sub>tan đá</sub> = 50400 J &lt; Q<sub>ngưng hơi</sub> = 113400 J</code>, trong khi đưa <code>450 g</code> nước từ <code>0 → 100 °C</code> cần thêm <code>189000 J</code> ⇒ <code>0 °C &lt; t &lt; 100 °C</code>!</li>
            <li><b>Cân bằng nhiệt trên mốc chuẩn <code>0 °C</code>:</b> Lấy tổng nhiệt dư tại <code>0 °C</code> chia cho tổng nhiệt dung của <code>500 g</code> nước!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Kiểm định pha cuối cùng):</b></p>
          <p>• Nhiệt lượng <code>m₃ = 0.05 kg</code> hơi nước tỏa ra chỉ riêng khi ngưng tụ thành nước sôi ở <code>100 °C</code> là <code>Q<sub>ngưng</sub> = m₃L = 0.05 × 2.268 × 10⁶ = 113400 J</code>.</p>
          <p>• Nhiệt lượng cần để làm tan hết <code>m₂ = 0.15 kg</code> nước đá ở <code>0 °C</code> là <code>Q<sub>tan</sub> = m₂λ = 0.15 × 3.36 × 10⁵ = 50400 J &lt; 113400 J</code> ⇒ Đá chắc chắn tan hết! Mặt khác, để đun <code>m₁ + m₂ = 0.45 kg</code> nước từ <code>0 °C</code> lên <code>100 °C</code> cần <code>0.45 × 4200 × 100 = 189000 J</code> (tổng cần <code>239400 J &gt; 113400 J</code>) ⇒ Hơi nước cũng ngưng tụ hết và <code>0 °C &lt; t &lt; 100 °C</code>.</p>
          <p><b>Bước 2 (Phương trình cân bằng nhiệt):</b></p>
          <div class="math-block">m₃L + m₃c(100 − t) = m₂λ + (m₁ + m₂)c(t − 0)</div>
          <p><b>Bước 3 (Gộp tổng khối lượng nước <code>M = m₁ + m₂ + m₃ = 0.50 kg</code>):</b></p>
          <div class="math-block">(0.50 × 4200) t = 113400 + (0.05 × 4200 × 100) − 50400 = 113400 + 21000 − 50400 = 84000 J</div>
          <div class="math-block">t = ${F('84000', '2100')} = 40 °C</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Quy đổi hệ số <code>540 : 80 : 1</code> cực gọn):</b> Chia mọi hằng số cho <code>c = 4.2 J/(g·K)</code>: ta có <code>L ÷ c = 540 K</code> và <code>λ ÷ c = 80 K</code>. Hơi nước (<code>50 g</code>) hạ về <code>0 °C</code> giải phóng <code>50 × (540 + 100) = 32000</code> đơn vị; đá (<code>150 g</code>) tan ở <code>0 °C</code> thu <code>150 × 80 = 12000</code> đơn vị. Còn dư <code>20000</code> đơn vị đun nóng tổng cộng <code>300 + 150 + 50 = 500 g</code> nước từ <code>0 °C</code> lên <code>t = 20000 ÷ 500 = 40 °C</code>!</p>
        `,
        finalAnswerHtml: 'Nhiệt độ cân bằng cuối cùng của toàn bộ <code>500 g</code> nước trong bình là <code>t = 40 °C</code>.',
        answerCalcHtml: '<code>ΔQ₀ = 113400 + 21000 − 50400 = 84000 J</code> ⇒ <code>t = 84000 ÷ (0.50 × 4200) = 40 °C</code>.',
        answerVerifyHtml: 'Thử lại hai vế tại <code>t = 40 °C</code>: hơi tỏa <code>113400 + 0.05 × 4200 × (100 − 40) = 113400 + 12600 = 126000 J</code>; hệ đá+nước thu <code>50400 + 0.45 × 4200 × 40 = 50400 + 75600 = 126000 J</code> (bằng nhau tuyệt đối!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên nhiệt lượng m₃c(100 − t) của nước ngưng tụ từ hơi!</div>
          <p>Sai lầm số 1 khi giải bài toán sục hơi nước là chỉ viết <code>m₃L</code> ở vế tỏa mà <b>bỏ quên phần <code>50 g</code> nước sôi ở <code>100 °C</code> vừa ngưng tụ tiếp tục nguội xuống nhiệt độ <code>t</code></b>! Nước ngưng tụ từ hơi vẫn nằm lại trong bình nên tổng khối lượng nước cuối cùng phải là <code>500 g</code> chứ không phải <code>450 g</code>!</p>
        `
      },

      exam3: {
        title: 'Khai Thác Đồ Thị Đun Nóng Khối Nước Đá Theo Thời Gian T(τ) Không Cần Biết Khối Lượng',
        exam: 'IJSO & Đề Thi Vào 10 Chuyên Lý ĐHSP',
        twistSummary: 'Khử đồng thời hai ẩn chưa biết (công suất bếp P và khối lượng mẫu m) bằng tỉ số thời gian giữa các đoạn xiên và đoạn nằm ngang trên đồ thị chuyển pha.',
        answerUnit: '°C',
        answerTolerance: { value: 50, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập nhiệt độ nước sau 10 phút đun tiếp (°C)...',
        acceptedAnswers: ['50'],
        statementHtml: `
          <p>Một khối nước đá nguyên chất đặt trong bình cách nhiệt được đun nóng đều bằng một dây điện trở có công suất tỏa nhiệt không đổi <code>P</code> (bỏ qua nhiệt dung của bình và sự thất thoát nhiệt). Theo dõi đồ thị nhiệt độ <code>t</code> theo thời gian đun <code>τ</code>:</p>
          <p>• Trong <code>τ₁ = 2 phút</code> đầu tiên, khối nước đá tăng nhiệt độ tuyến tính từ <code>−20 °C</code> lên tới <code>0 °C</code>.</p>
          <p>• Trong <code>τ₂ = 16 phút</code> tiếp theo (từ phút thứ 2 đến phút thứ 18), nhiệt độ giữ không đổi ở <code>0 °C</code> cho đến khi toàn bộ khối nước đá vừa nóng chảy hoàn toàn.</p>
          <p>• Tiếp tục đun với cùng công suất <code>P</code> thêm <code>τ₃ = 10 phút</code> nữa (từ phút thứ 18 đến phút thứ 28). Biết nhiệt dung riêng của nước đá là <code>c<sub>đ</sub> = 2100 J/(kg·K)</code> và nhiệt dung riêng của nước lỏng là <code>c<sub>n</sub> = 4200 J/(kg·K)</code>.</p>
          <p>Tính nhiệt độ <code>t</code> của nước trong bình tại thời điểm kết thúc <code>10 phút</code> đun thêm đó (theo đơn vị °C).</p>
        `,
        hints: [
          'Công suất P không đổi nên nhiệt lượng cung cấp trên mỗi giai đoạn tỉ lệ thuận trực tiếp với thời gian đun: Q = P × τ!',
          'So sánh độ dốc tăng nhiệt ở giai đoạn nước đá (τ₁ = 2 phút tăng 20 °C, tức 10 °C/phút) với giai đoạn sau khi toàn bộ đá đã biến thành nước lỏng (cùng khối lượng m nhưng <sub></sub> = 2 <sub></sub>!).',
          'Vì nhiệt dung riêng của nước lỏng lớn gấp 2 lần nước đá, với cùng công suất P thì tốc độ tăng nhiệt độ (°C/phút) của nước lỏng chỉ bằng một nửa tốc độ tăng nhiệt của nước đá!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Trên đồ thị đun công suất không đổi <code>T(τ)</code>, hệ số góc <code>ΔT ÷ Δτ = P ÷ (mc)</code> tỉ lệ nghịch với nhiệt dung riêng <code>c</code>! Vì khối lượng <code>m</code> bảo toàn trước và sau khi nóng chảy mà <code>c<sub>n</sub> = 2 c<sub>đ</sub></code>, nên đoạn thẳng đun nước lỏng có độ dốc bằng đúng <b>một nửa</b> độ dốc đoạn đun nước đá! (Thậm chí dữ kiện <code>τ₂ = 16 phút</code> còn cho phép tự suy ra <code>λ = 3.36 × 10⁵ J/kg</code>!).</p>
          <ol>
            <li><b>Từ đoạn 1 (<code>τ₁ = 2 phút</code>):</b> <code>P × 2 = m c<sub>đ</sub> × 20</code>.</li>
            <li><b>Đoạn 3 (<code>τ₃ = 10 phút</code>, <code>c<sub>n</sub> = 2 c<sub>đ</sub></code>):</b> <code>P × 10 = m (2c<sub>đ</sub>) × (t − 0)</code> ⇒ chia vế khử <code>P, m, c<sub>đ</sub></code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập phương trình năng lượng cho giai đoạn đun đá <code>−20 °C → 0 °C</code>):</b> Gọi khối lượng khối đá là <code>m</code>. Trong <code>τ₁ = 2 phút</code>:</p>
          <div class="math-block">Q₁ = P τ₁ = m c<sub>đ</sub> [0 − (−20)] = 20 m c<sub>đ</sub> &nbsp; (1)</div>
          <p><b>Bước 2 (Thiết lập phương trình cho giai đoạn đun nước lỏng trong <code>τ₃ = 10 phút</code>):</b> Sau phút thứ 18, toàn bộ <code>m</code> gam đá đã hóa thành <code>m</code> gam nước ở <code>0 °C</code> (nhiệt dung riêng <code>c<sub>n</sub> = 4200 = 2 c<sub>đ</sub></code>). Đun tiếp <code>τ₃ = 10 phút</code> lên nhiệt độ <code>t</code>:</p>
          <div class="math-block">Q₃ = P τ₃ = m c<sub>n</sub> (t − 0) = 2 m c<sub>đ</sub> t &nbsp; (2)</div>
          <p><b>Bước 3 (Chia vế theo vế <code>(2) ÷ (1)</code>):</b></p>
          <div class="math-block">${F('τ₃', 'τ₁')} = ${F('2 m c<sub>đ</sub> t', '20 m c<sub>đ</sub>')} ⇒ ${F('10', '2')} = ${F('t', '10')} ⇒ t = 50 °C</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Dùng tốc độ tăng nhiệt độ trên mỗi phút):</b> Ở pha rắn (nước đá), tốc độ tăng nhiệt là <code>20 °C ÷ 2 phút = 10 °C/phút</code>. Khi chuyển hết sang pha lỏng, khối lượng giữ nguyên nhưng nhiệt dung riêng tăng gấp đôi (<code>4200 ÷ 2100 = 2</code>), nên tốc độ tăng nhiệt giảm đi một nửa còn <code>5 °C/phút</code>. Đun từ <code>0 °C</code> trong <code>10 phút</code> đạt <code>t = 0 + 5 × 10 = 50 °C</code> (nhỏ hơn <code>100 °C</code> nên chưa sôi).</p>
        `,
        finalAnswerHtml: 'Nhiệt độ của nước sau <code>10 phút</code> đun tiếp là <code>t = 50 °C</code> (và từ <code>τ₂ = 16 phút</code> suy ra được cả <code>λ = 3.36 × 10⁵ J/kg</code>!).',
        answerCalcHtml: '<code>t = 20 × (τ₃ ÷ τ₁) × (c<sub>đ</sub> ÷ c<sub>n</sub>) = 20 × (10 ÷ 2) × (1 ÷ 2) = 50 °C</code>.',
        answerVerifyHtml: 'Kiểm tra tính nhất quán vật lý của đoạn nằm ngang <code>τ₂ = 16 phút</code>: <code>λ ÷ c<sub>đ</sub> = (P τ₂) ÷ (P τ₁ ÷ 20) = 20 × (16 ÷ 2) = 160 K</code> ⇒ <code>λ = 160 × 2100 = 336000 J/kg</code> — khớp hoàn hảo hằng số vật lý của nước đá!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Lấy cùng tốc độ tăng nhiệt 10 °C/phút của nước đá áp cho nước lỏng</div>
          <p>Nếu quên rằng sau khi nóng chảy, chất trong bình đã đổi từ <i>nước đá</i> (<code>c = 2100</code>) sang <i>nước lỏng</i> (<code>c = 4200</code>), học sinh sẽ nhân thẳng <code>10 °C/phút × 10 phút = 100 °C</code> (sai gấp đôi!). Trên đồ thị thực nghiệm, đường xiên sau khi đá tan luôn thoải hơn đường xiên trước khi đá tan đúng 2 lần!</p>
        `
      },

      exam4: {
        title: 'Khối Nước Đá Ngậm Viên Bi Bạc Nổi Trong Bình Trụ — Độ Hạ Mực Nước Khi Đá Tan Hết',
        exam: 'Đề Thi Vào 10 Chuyên Lý ĐHKHTN & Tuyển Tập Savchenko',
        twistSummary: 'Chứng minh định lý bất biến kép: phần nước đá nguyên chất nổi khi tan không đổi mực nước, chỉ riêng phần kim loại đặc rơi khỏi "phao đá" xuống đáy bình mới làm hạ mực nước!',
        answerUnit: 'mm',
        answerTolerance: { value: 19, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập độ hạ mực nước Δh trong bình (mm)...',
        acceptedAnswers: ['19'],
        statementHtml: `
          <p>Một bình thủy tinh hình trụ thẳng đứng có diện tích đáy trong <code>S = 100 cm²</code> chứa nước nguyên chất ở <code>0 °C</code> (khối lượng riêng <code>D<sub>n</sub> = 1.0 g/cm³</code>). Thả vào bình một tảng nước đá có khối lượng <code>m<sub>đ</sub> = 2500 g</code> (khối lượng riêng <code>D<sub>đ</sub> = 0.9 g/cm³</code>) mà bên trong lòng tảng đá có đông cứng một viên bi bạc đặc khối lượng <code>m<sub>b</sub> = 210 g</code> (khối lượng riêng <code>D<sub>b</sub> = 10.5 g/cm³</code>); ban đầu cả khối <code>{đá + bạc}</code> nổi cân bằng tự do trên mặt nước và không chạm đáy bình.</p>
          <p>Người ta truyền nhiệt chậm cho hệ đến khi toàn bộ phần nước đá vừa nóng chảy hết thành nước ở <code>0 °C</code> và viên bi bạc chìm xuống nằm ở đáy bình (nhiệt độ toàn bộ nước trong bình vẫn ở <code>0 °C</code>, không bay hơi và không tràn).</p>
          <p>Tính độ hạ xuống <code>Δh</code> của mực nước trong bình sau khi đá tan hết so với lúc đầu (theo đơn vị mm).</p>
        `,
        hints: [
          'Trước hết hãy kiểm tra nhanh rằng ban đầu khối {đá + bạc} thực sự nổi được: tổng khối lượng là 2710 g (cần chiếm 2710 cm³ nước), nhỏ hơn tổng thể tích vật (2500 ÷ 0.9 + 210 ÷ 10.5 ≈ 2797.8 cm³).',
          'Khi cả khối đang nổi cân bằng, tổng thể tích nước bị chiếm chỗ là <sub></sub> = (<sub></sub> + <sub></sub>) ÷ <sub></sub>.',
          'Khi 2500 g đá tan hết thành nước ở 0 °C, nó tạo thêm bao nhiêu cm³ nước lỏng? Và viên bi bạc chìm dưới đáy chiếm thêm bao nhiêu cm³? So sánh tổng hai lượng đó với <sub></sub>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Nếu một cục nước đá nguyên chất nổi trên nước rồi tan ra, khối lượng <code>m<sub>đ</sub></code> của nó tạo thành thể tích nước lỏng <code>m<sub>đ</sub> ÷ D<sub>n</sub></code> <b>bằng đúng thể tích nước mà nó từng chiếm chỗ khi nổi</b> ⇒ mực nước giữ nguyên bất biến! Nhưng khi tảng đá đóng vai "chiếc phao" cõng viên bi bạc: lúc nổi viên bạc bắt nước chịu thể tích <code>m<sub>b</sub> ÷ D<sub>n</sub></code>, còn khi đá tan hết viên bạc rơi xuống đáy chỉ chiếm <code>m<sub>b</sub> ÷ D<sub>b</sub></code>! Khối lượng tảng đá <code>m<sub>đ</sub> = 2500 g</code> triệt tiêu sạch sẽ!</p>
          <ol>
            <li><b>Thể tích dưới mặt thoáng giảm đúng phần chênh của viên bạc:</b> <code>ΔV = m<sub>b</sub> ÷ D<sub>n</sub> − m<sub>b</sub> ÷ D<sub>b</sub></code>.</li>
            <li><b>Độ hạ mực nước:</b> <code>Δh = ΔV ÷ S</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thể tích dưới mặt nước lúc khối <code>{đá + bạc}</code> đang nổi):</b> Gọi <code>V₀</code> là thể tích nước có sẵn trong bình trước khi thả khối đá. Khi khối <code>{m<sub>đ</sub> + m<sub>b</sub>}</code> nổi cân bằng, lực đẩy Archimedes bằng tổng trọng lượng nên thể tích phần chìm của khối là:</p>
          <div class="math-block">V<sub>chìm,đầu</sub> = ${F('m<sub>đ</sub> + m<sub>b</sub>', 'D<sub>n</sub>')} = ${F('m<sub>đ</sub>', 'D<sub>n</sub>')} + ${F('m<sub>b</sub>', 'D<sub>n</sub>')}</div>
          <p>Tổng thể tích nằm dưới mặt thoáng lúc đầu là <code>V<sub>tổng,đầu</sub> = V₀ + m<sub>đ</sub> ÷ D<sub>n</sub> + m<sub>b</sub> ÷ D<sub>n</sub></code>.</p>
          <p><b>Bước 2 (Tổng thể tích nằm dưới mặt thoáng sau khi đá tan hết):</b> Toàn bộ <code>m<sub>đ</sub></code> gam đá tan thành thể tích nước mới <code>V<sub>nước mới</sub> = m<sub>đ</sub> ÷ D<sub>n</sub></code>, còn viên bi bạc chìm dưới đáy chiếm thể tích thật <code>V<sub>b</sub> = m<sub>b</sub> ÷ D<sub>b</sub></code>:</p>
          <div class="math-block">V<sub>tổng,sau</sub> = V₀ + ${F('m<sub>đ</sub>', 'D<sub>n</sub>')} + ${F('m<sub>b</sub>', 'D<sub>b</sub>')}</div>
          <p><b>Bước 3 (Tính độ giảm thể tích và độ hạ mực nước):</b> Số hạng <code>m<sub>đ</sub> ÷ D<sub>n</sub></code> khử sạch hoàn toàn:</p>
          <div class="math-block">ΔV = V<sub>tổng,đầu</sub> − V<sub>tổng,sau</sub> = ${F('210', '1.0')} − ${F('210', '10.5')} = 210 − 20 = 190 cm³</div>
          <div class="math-block">Δh = ${F('ΔV', 'S')} = ${F('190 cm³', '100 cm²')} = 1.9 cm = 19 mm</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tách quá trình tưởng tượng thành 2 giai đoạn vật lý):</b> Tưởng tượng ở giai đoạn A ta gỡ nhẹ viên bi bạc ra khỏi tảng đá nổi rồi thả viên bạc chìm xuống đáy (đá chưa tan): giống hệt bài toán thuyền thả đá, mực nước hạ ngay <code>Δh<sub>A</sub> = (210 ÷ 1.0 − 210 ÷ 10.5) ÷ 100 = 1.9 cm = 19 mm</code>. Tiếp theo ở giai đoạn B cho tảng nước đá nguyên chất đang nổi tan hết thành nước ở <code>0 °C</code>: mực nước thay đổi <code>Δh<sub>B</sub> = 0</code>! Tổng độ hạ mực nước: <code>19 + 0 = 19 mm</code>!</p>
        `,
        finalAnswerHtml: 'Mực nước trong bình hạ xuống một đoạn <code>Δh = 19 mm</code> (tức <code>1.9 cm</code>, không phụ thuộc vào lượng đá <code>2500 g</code> miễn là ban đầu hệ nổi!).',
        answerCalcHtml: '<code>ΔV = (210 ÷ 1.0) − (210 ÷ 10.5) = 210 − 20 = 190 cm³</code> ⇒ <code>Δh = 190 ÷ 100 = 1.9 cm = 19 mm</code>.',
        answerVerifyHtml: 'Tính trực tiếp bằng số cụ thể với <code>m<sub>đ</sub> = 2500 g</code>: <code>V<sub>chìm,đầu</sub> = (2500 + 210) ÷ 1.0 = 2710 cm³</code>; lúc sau nước mới sinh thêm <code>2500 cm³</code> + bạc <code>20 cm³ = 2520 cm³</code>; hiệu <code>2710 − 2520 = 190 cm³ → 19 mm</code>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Bị cuốn vào phép chia lẻ 2500 ÷ 0.9 = 2777.78 cm³ của thể tích đá!</div>
          <p>Nhiều thí sinh tính tổng thể tích <code>2500 ÷ 0.9</code> (phần nhô trên mặt nước của đá!) rồi trừ đi <code>2500</code> khiến bài toán sai hẳn bản chất! Phần đá nhô ở <b>phía trên mặt nước</b> khi co thể tích lúc tan chỉ hạ thấp đỉnh tảng đá xuống ngang mặt nước chứ không lấy đi thể tích dưới mặt nước!</p>
        `
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 203 — MẠCH CẦU ĐIỆN TRỞ & CÔNG SUẤT CỰC ĐẠI BIẾN TRỞ
       ====================================================================== */
    {
      id: 203,
      grade: 2,
      domain: 'elec',
      curriculumRank: 3,
      traditions: ['vn', 'ru_eu'],
      topic: 'Chuyên đề 203: Mạch cầu điện trở, Chập nút thế & Cực trị công suất biến trở',
      shortTitle: 'Mạch Cầu Điện Trở & Công Suất Cực Đại Biến Trở',
      title: 'Số Chỉ Ampe Kế Lý Tưởng Nối Chéo Giữa Hai Nhánh Mạch Cầu Bất Đối Xứng',
      exam: 'Đề Thi Vào 10 Chuyên Lý ĐHKHTN & Hà Nội – Amsterdam',
      stars: 3,
      vizId: 'phys_203_bridge',
      vizTitle: 'Bàn Thí Nghiệm Mạch Cầu Điện Trở & Đường Cong Công Suất Biến Trở P(R)',
      vizGuideHtml: 'Bấm đóng/mở nhánh cầu và kéo thanh trượt điện trở để quan sát sự phân bố lại thế các nút <code>M, N</code>, chiều dòng điện qua ampe kế và điểm rơi công suất cực đại.',
      answerUnit: 'A',
      answerTolerance: { value: 5, relTol: 0.005, absTol: 0.02 },
      answerPlaceholder: 'Nhập số chỉ I của ampe kế (A)...',
      acceptedAnswers: ['5'],
      statementHtml: `
        <p>Cho mạch điện cầu đặt dưới hiệu điện thế không đổi <code>U<sub>AB</sub> = 60 V</code> (cực dương tại <code>A</code>, cực âm tại <code>B</code>). Nhánh trên từ <code>A</code> đến <code>B</code> gồm điện trở <code>R₁ = 3 Ω</code> mắc nối tiếp với <code>R₂ = 12 Ω</code> qua nút giữa <code>M</code>; nhánh dưới từ <code>A</code> đến <code>B</code> gồm điện trở <code>R₃ = 6 Ω</code> mắc nối tiếp với <code>R₄ = 4 Ω</code> qua nút giữa <code>N</code>.</p>
        <p>Giữa hai nút <code>M</code> và <code>N</code> người ta mắc một ampe kế lý tưởng (có điện trở nội <code>R<sub>A</sub> ≈ 0</code>). Bỏ qua điện trở các dây nối.</p>
        <p>Tính số chỉ <code>I<sub>A</sub></code> của ampe kế (theo đơn vị A).</p>
      `,
      hints: [
        'Vì ampe kế lý tưởng có điện trở <sub></sub> = 0, hai nút M và N có cùng điện thế (<sub></sub> = <sub></sub>) nên được CHẬP thành một nút chung trên sơ đồ tương đương (nhưng đừng xóa nhánh dây thật khi tính dòng qua ampe kế!).',
        'Sau khi chập M ≡ N, mạch biến thành cụm (R₁ ∥ R₃) mắc nối tiếp với cụm (R₂ ∥ R₄). Hãy tính <sub></sub> dòng mạch chính I và hiệu điện thế <sub></sub> <sub></sub>.',
        'Quay lại sơ đồ gốc tại nút M: tính dòng I₁ qua R₁ đi vào M và dòng I₂ qua R₂ đi ra khỏi M, rồi dùng định luật bảo toàn dòng điện tại nút M để tìm độ lớn và chiều dòng <sub></sub>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Ampe kế lý tưởng đóng vai trò một "cây cầu dẫn không sụt áp" (<code>U<sub>MN</sub> = 0</code>), biến mạch cầu thành hai cụm song song nối tiếp rất dễ giải điện thế; nhưng bản thân cây cầu đó lại dẫn dòng điện cân bằng sự chênh lệch dòng giữa nhánh trái và nhánh phải!</p>
        <ol>
          <li><b>Bước 1 (Vẽ lại mạch chập nút <code>M ≡ N</code>):</b> Tính <code>R₁₃ = R₁ ∥ R₃</code>, <code>R₂₄ = R₂ ∥ R₄</code> ⇒ tìm <code>U<sub>AM</sub></code> và <code>U<sub>MB</sub></code>.</li>
          <li><b>Bước 2 (Xét phương trình nút dòng Kirchhoff I tại <code>M</code>):</b> <code>I<sub>A</sub> = |I₁ − I₂|</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Chập nút & Định luật nút ★',
          title: 'Vẽ lại sơ đồ tương đương (R₁ ∥ R₃) nt (R₂ ∥ R₄) và xét nút M',
          bodyHtml: `
            <p><b>Bước 1 (Tính điện trở tương đương khi chập nút <code>M ≡ N</code>):</b> Vì <code>R<sub>A</sub> = 0</code> nên <code>V<sub>M</sub> = V<sub>N</sub></code>, sơ đồ tương đương gồm <code>(R₁ ∥ R₃)</code> nối tiếp <code>(R₂ ∥ R₄)</code>:</p>
            <div class="math-block">R₁₃ = ${F('R₁ R₃', 'R₁ + R₃')} = ${F('3 × 6', '3 + 6')} = 2 Ω; &nbsp; R₂₄ = ${F('R₂ R₄', 'R₂ + R₄')} = ${F('12 × 4', '12 + 4')} = 3 Ω</div>
            <p>Tổng trở toàn mạch <code>R<sub>td</sub> = 2 + 3 = 5 Ω</code> ⇒ Dòng điện mạch chính <code>I = U<sub>AB</sub> ÷ R<sub>td</sub> = 60 ÷ 5 = 12 A</code>.</p>
            <p><b>Bước 2 (Tính hiệu điện thế và dòng điện qua từng điện trở nhánh trên):</b></p>
            <div class="math-block">U<sub>AM</sub> = I × R₁₃ = 12 × 2 = 24 V; &nbsp; U<sub>MB</sub> = I × R₂₄ = 12 × 3 = 36 V</div>
            <div class="math-block">I₁ = ${F('U<sub>AM</sub>', 'R₁')} = ${F('24', '3')} = 8 A; &nbsp; I₂ = ${F('U<sub>MB</sub>', 'R₂')} = ${F('36', '12')} = 3 A</div>
            <p><b>Bước 3 (Xét định luật nút dòng điện tại nút <code>M</code>):</b> Dòng <code>I₁ = 8 A</code> đi vào nút <code>M</code> lớn hơn dòng <code>I₂ = 3 A</code> đi từ <code>M</code> sang <code>B</code>, nên dòng điện qua ampe kế đi theo chiều <b>từ <code>M</code> xuống <code>N</code></b> với cường độ:</p>
            <div class="math-block">I<sub>A</sub> = I₁ − I₂ = 8 − 3 = 5 A</div>
          `
        },
        {
          tab: 'Cách 2: Đối chiếu độc lập tại nút N',
          title: 'Kiểm chứng qua nhánh dưới R₃, R₄ và tỷ lệ phân dòng',
          bodyHtml: `
            <p><b>Bước 1 (Chia dòng trực tiếp từ dòng chính <code>I = 12 A</code>):</b> Ở cụm đầu <code>R₁ : R₃ = 3 : 6 = 1 : 2</code> nên dòng chia tỉ lệ nghịch <code>2 : 1</code> ⇒ <code>I₁ = 8 A</code>, <code>I₃ = 4 A</code>. Ở cụm sau <code>R₂ : R₄ = 12 : 4 = 3 : 1</code> nên dòng chia tỉ lệ nghịch <code>1 : 3</code> ⇒ <code>I₂ = 3 A</code>, <code>I₄ = 9 A</code>.</p>
            <p><b>Bước 2 (Cân bằng tại nút <code>N</code>):</b> Dòng đi ra qua <code>R₄</code> là <code>9 A</code> trong khi dòng từ <code>R₃</code> đi vào <code>N</code> chỉ có <code>4 A</code>, vậy bắt buộc có dòng <code>I<sub>A</sub> = 9 − 4 = 5 A</code> chảy từ <code>M</code> xuống <code>N</code> qua ampe kế!</p>
          `
        }
      ],
      finalAnswerHtml: 'Ampe kế chỉ <code>I<sub>A</sub> = 5 A</code> (chiều dòng điện chạy từ nút <code>M</code> sang nút <code>N</code>).',
      answerCalcHtml: '<code>R<sub>td</sub> = 2 + 3 = 5 Ω ⇒ I = 12 A</code> ⇒ <code>I₁ = 8 A, I₂ = 3 A ⇒ I<sub>A</sub> = 8 − 3 = 5 A</code>.',
      answerVerifyHtml: 'Kiểm tra đồng thời cả hai nút: tại M có <code>8 = 3 + 5</code>; tại N có <code>4 + 5 = 9</code>; tổng sụt áp <code>24 V + 36 V = 60 V</code> (khớp 100%).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p>Hai lỗi phổ biến: (1) Thấy <code>R<sub>A</sub> = 0</code> nối tắt hai nút <code>M, N</code> liền tưởng dòng điện không đi qua <code>R₂, R₄</code> hoặc kết luận vội <code>I<sub>A</sub> = 0</code> (nhầm với mạch cầu cân bằng khi <code>R₁R₄ = R₂R₃</code> — ở đây <code>3 × 4 = 12 ≠ 12 × 6 = 72</code>!); (2) Tính <code>I₁</code> bằng <code>U<sub>AB</sub> ÷ (R₁ + R₂) = 60 ÷ 15 = 4 A</code> (đó là dòng khi nhánh cầu bị hở, không phải khi gắn ampe kế!).</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu thay ampe kế lý tưởng bằng một <i>vôn kế lý tưởng</i> (<code>R<sub>V</sub> → ∞</code>) thì nhánh <code>MN</code> hở mạch: khi đó <code>V<sub>M</sub> = 60 × 12 ÷ 15 = 48 V</code>, <code>V<sub>N</sub> = 60 × 4 ÷ 10 = 24 V</code> ⇒ vôn kế chỉ <code>U<sub>MN</sub> = 24 V</code>!</p>
      `,

      exam2: {
        title: 'Mạch Cầu Tổng Quát 5 Điện Trở (Phương Pháp Thế Nút & Đối Xứng Phản Xứng)',
        exam: 'Đề Thi Vào 10 Chuyên Lý PTNK & Tuyển Tập Bùi Quang Hân',
        twistSummary: 'Nhánh cầu chứa điện trở hữu hạn R₅ = 2 Ω nên không thể chập nút hay bỏ nhánh, đòi hỏi phương pháp Điện thế nút hoặc phép biến đổi Sao – Tam giác.',
        answerUnit: 'A',
        answerTolerance: { value: 3, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập cường độ dòng điện I₅ qua cầu (A)...',
        acceptedAnswers: ['3'],
        statementHtml: `
          <p>Cho mạch cầu gồm 5 điện trở thuần đặt dưới hiệu điện thế không đổi <code>U<sub>AB</sub> = 30 V</code> (cực dương tại <code>A</code>, cực âm tại <code>B</code>): nhánh trên từ <code>A</code> đến <code>B</code> gồm <code>R₁ = 2 Ω</code> mắc nối tiếp <code>R₂ = 6 Ω</code> tại nút <code>M</code>; nhánh dưới từ <code>A</code> đến <code>B</code> gồm <code>R₃ = 6 Ω</code> mắc nối tiếp <code>R₄ = 2 Ω</code> tại nút <code>N</code>.</p>
          <p>Giữa hai nút <code>M</code> và <code>N</code> mắc điện trở cầu <code>R₅ = 2 Ω</code> (mạch cầu không cân bằng vì <code>R₁R₄ = 4 ≠ R₂R₃ = 36</code>).</p>
          <p>Tính cường độ dòng điện <code>I₅</code> chạy qua điện trở cầu <code>R₅</code> (theo đơn vị A).</p>
        `,
        hints: [
          'Chọn mốc điện thế tại cực âm B: <sub></sub> = 0 V, suy ra điện thế cực dương A là <sub></sub> = 30 V. Ta chỉ cần tìm hai ẩn điện thế <sub></sub> và <sub></sub>!',
          'Nhận xét tính đối xứng chéo rất đẹp của mạch (R₁ = R₄ = 2 Ω và R₂ = R₃ = 6 Ω): tổng điện thế <sub></sub> + <sub></sub> luôn bằng đúng <sub></sub> = 30 V! (Hoặc lập hệ 2 phương trình nút tại M và N).',
          'Viết phương trình tổng dòng điện rời khỏi nút M bằng 0: (<sub></sub> − 30)÷2 + (<sub></sub> − 0)÷6 + (<sub></sub> − <sub></sub>)÷2 = 0 để giải tìm <sub></sub> <sub></sub> rồi tính I₅ = |<sub></sub> − <sub></sub>| ÷ R₅.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Mạch cầu không cân bằng 5 điện trở là "bài kiểm tra bản lĩnh" kinh điển của đề thi vào 10 Chuyên Lý! Trong mọi phương pháp (Thế nút, Biến đổi Tam giác – Sao <code>Δ → Y</code>, hay Đặt ẩn dòng điện vòng), <b>Phương pháp Điện thế nút</b> kết hợp nhận xét đối xứng chéo <code>R₁ = R₄, R₂ = R₃ ⇒ V<sub>M</sub> + V<sub>N</sub> = U</code> giúp giải ra đáp số chỉ trong 3 dòng!</p>
          <ol>
            <li><b>Chọn gốc thế <code>V<sub>B</sub> = 0, V<sub>A</sub> = 30 V</code>:</b> Khai thác đối xứng tâm <code>V<sub>N</sub> = 30 − V<sub>M</sub></code>.</li>
            <li><b>Phương trình Kirchhoff nút tại <code>M</code>:</b> Tìm <code>V<sub>M</sub></code> ⇒ <code>I₅ = (V<sub>M</sub> − V<sub>N</sub>) ÷ R₅</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Chọn mốc điện thế và thiết lập phương trình nút):</b> Chọn <code>V<sub>B</sub> = 0 V</code> ⇒ <code>V<sub>A</sub> = 30 V</code>. Tổng đại số các dòng điện đi ra khỏi nút <code>M</code> và nút <code>N</code> đều bằng không:</p>
          <div class="math-block">Tại M: &nbsp; ${F('V<sub>M</sub> − 30', '2')} + ${F('V<sub>M</sub>', '6')} + ${F('V<sub>M</sub> − V<sub>N</sub>', '2')} = 0 &nbsp; (1)</div>
          <div class="math-block">Tại N: &nbsp; ${F('V<sub>N</sub> − 30', '6')} + ${F('V<sub>N</sub>', '2')} + ${F('V<sub>N</sub> − V<sub>M</sub>', '2')} = 0 &nbsp; (2)</div>
          <p><b>Bước 2 (Giải hệ bằng tính đối xứng chéo):</b> Cộng <code>(1)</code> và <code>(2)</code> thu được <code>(2/3)(V<sub>M</sub> + V<sub>N</sub> − 30) = 0 ⇒ V<sub>M</sub> + V<sub>N</sub> = 30 V</code>, suy ra <code>V<sub>N</sub> = 30 − V<sub>M</sub></code>. Thay vào <code>(1)</code> và quy đồng mẫu số <code>6</code>:</p>
          <div class="math-block">3(V<sub>M</sub> − 30) + V<sub>M</sub> + 3(2V<sub>M</sub> − 30) = 0 ⇒ 10 V<sub>M</sub> = 180 ⇒ V<sub>M</sub> = 18 V, &nbsp; V<sub>N</sub> = 12 V</div>
          <p><b>Bước 3 (Tính dòng điện qua cầu <code>R₅</code>):</b> Hiệu điện thế trên cầu là <code>U<sub>MN</sub> = V<sub>M</sub> − V<sub>N</sub> = 18 − 12 = 6 V</code> (dòng chảy từ <code>M</code> xuống <code>N</code>):</p>
          <div class="math-block">I₅ = ${F('U<sub>MN</sub>', 'R₅')} = ${F('6', '2')} = 3 A</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phép biến đổi Tam giác <code>AMN</code> thành hình Sao + Kiểm tra dòng):</b> Biến tam giác <code>(R₁ = 2, R₃ = 6, R₅ = 2)</code> có tổng <code>10 Ω</code> thành hình sao tâm <code>O</code>: <code>r<sub>A</sub> = (2×6)÷10 = 1.2 Ω</code>, <code>r<sub>M</sub> = (2×2)÷10 = 0.4 Ω</code>, <code>r<sub>N</sub> = (6×2)÷10 = 1.2 Ω</code>. Hai nhánh sau <code>O</code> là <code>(0.4 + 6 = 6.4 Ω) ∥ (1.2 + 2 = 3.2 Ω)</code> = <code>6.4/3 Ω</code>. Tổng trở mạch <code>R<sub>td</sub> = 1.2 + 6.4/3 = 10/3 Ω ⇒ I = 30 ÷ (10/3) = 9 A</code>. Chia dòng sau <code>O</code> tỉ lệ <code>1 : 2</code> cho ngay <code>I₂ = 3 A</code> và <code>I₄ = 6 A</code>; tương tự phía trước <code>A</code> đối xứng chéo nên <code>I₁ = 6 A, I₃ = 3 A</code> ⇒ Tại nút M: <code>I₅ = I₁ − I₂ = 6 − 3 = 3 A</code>!</p>
        `,
        finalAnswerHtml: 'Cường độ dòng điện qua điện trở cầu <code>R₅</code> là <code>I₅ = 3 A</code> (chảy từ <code>M</code> sang <code>N</code>).',
        answerCalcHtml: '<code>V<sub>M</sub> = 18 V</code>, <code>V<sub>N</sub> = 12 V</code> ⇒ <code>I₅ = (18 − 12) ÷ 2 = 3 A</code>.',
        answerVerifyHtml: 'Kiểm tra toàn bộ 5 nhánh bằng định luật Ohm: <code>I₁ = (30−18)÷2 = 6 A</code>, <code>I₂ = 18÷6 = 3 A</code>, <code>I₃ = (30−12)÷6 = 3 A</code>, <code>I₄ = 12÷2 = 6 A</code>, <code>I₅ = 3 A</code> ⇒ nút M (<code>6 = 3 + 3</code>) và nút N (<code>3 + 3 = 6</code>) thỏa mãn tuyệt đối!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Tự ý vứt bỏ R₅ hoặc chập M với N khi R₅ ≠ 0</div>
          <p>Chỉ khi cầu cân bằng (<code>R₁R₄ = R₂R₃</code>) mới được bỏ <code>R₅</code>, và chỉ khi <code>R₅ = 0</code> mới được chập <code>M ≡ N</code>! Ở đây <code>R₅ = 2 Ω</code> dẫn dòng tới <code>3 A</code> (bằng một phần ba dòng mạch chính!), nếu bỏ hoặc chập đều dẫn tới sai hoàn toàn cấu trúc mạch.</p>
        `
      },

      exam3: {
        title: 'Tìm Công Suất Tỏa Nhiệt Cực Đại Trên Biến Trở Con Chạy Trong Mạch Hỗn Hợp',
        exam: 'Đề Thi Vào 10 Chuyên Lý ĐHKHTN, ĐHSP & Lam Sơn',
        twistSummary: 'Biến trở <sub></sub> nằm trong nhánh song song phía sau điện trở hạn dòng R₀, sử dụng rút gọn phân thức đại số kết hợp bất đẳng thức Cauchy (AM–GM) hoặc nguồn tương đương.',
        answerUnit: 'W',
        answerTolerance: { value: 25, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập công suất cực đại cực đại trên biến trở (W)...',
        acceptedAnswers: ['25'],
        statementHtml: `
          <p>Đặt một hiệu điện thế không đổi <code>U = 30 V</code> vào hai đầu đoạn mạch <code>AB</code> gồm điện trở cố định <code>R₀ = 6 Ω</code> mắc nối tiếp với một cụm song song; cụm song song này gồm điện trở cố định <code>R₁ = 12 Ω</code> mắc song song với biến trở con chạy <code>R<sub>x</sub></code> (có thể điều chỉnh liên tục từ <code>0</code> đến rất lớn).</p>
          <p>Bỏ qua điện trở của các dây nối. Điều chỉnh con chạy của biến trở để <b>công suất tỏa nhiệt riêng trên biến trở <code>R<sub>x</sub></code></b> đạt giá trị lớn nhất <code>P<sub>max</sub></code>.</p>
          <p>Tính giá trị công suất cực đại <code>P<sub>max</sub></code> đó (theo đơn vị W).</p>
        `,
        hints: [
          'Đừng nhầm điểm rơi cực đại là <sub></sub> = R₀ = 6 Ω! Vì còn có điện trở R₁ = 12 Ω mắc song song ngay cạnh <sub></sub>.',
          'Hãy biểu diễn hiệu điện thế <sub></sub> giữa hai đầu cụm song song (R₁ ∥ <sub></sub>) theo <sub></sub>: bạn sẽ thấy tử và mẫu rút gọn mất (12 + <sub></sub>), đưa <sub></sub> về dạng cực gọn <sub></sub> = 20 <sub></sub> ÷ (<sub></sub> + 4)!',
          'Viết công suất <sub></sub> = <sub></sub>² ÷ <sub></sub> chia cả tử và mẫu cho <sub></sub> rồi áp dụng bất đẳng thức Cauchy (AM–GM) cho tổng (√<sub></sub> + 4 ÷ √<sub></sub>).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Nếu tăng <code>R<sub>x</sub></code> quá lớn thì hiệu điện thế <code>U<sub>x</sub></code> tăng nhưng dòng qua <code>R<sub>x</sub></code> lại tiến về <code>0</code>; ngược lại nếu giảm <code>R<sub>x</sub> → 0</code> thì dòng lớn nhưng <code>U<sub>x</sub> → 0</code>. Điểm cân bằng vàng (phối hợp trở kháng cực đại công suất) luôn xảy ra khi <code>R<sub>x</sub></code> bằng đúng <b>điện trở ra tương đương nhìn từ hai chốt gắn <code>R<sub>x</sub></code></b>: <code>R<sub>th</sub> = R₀ ∥ R₁ = (6 × 12) ÷ 18 = 4 Ω</code>!</p>
          <ol>
            <li><b>Biểu diễn <code>U<sub>x</sub></code> theo <code>R<sub>x</sub></code>:</b> Rút gọn thu được <code>U<sub>x</sub> = 20 R<sub>x</sub> ÷ (R<sub>x</sub> + 4)</code>.</li>
            <li><b>Đánh giá Cauchy trên mẫu số của <code>P<sub>x</sub> = U<sub>x</sub>² ÷ R<sub>x</sub></code>:</b> Tìm <code>P<sub>max</sub></code> và chỉ rõ dấu bằng tại <code>R<sub>x</sub> = 4 Ω</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Biểu diễn hiệu điện thế <code>U<sub>x</sub></code> trên biến trở theo <code>R<sub>x</sub></code>):</b> Điện trở cụm song song là <code>R<sub>1x</sub> = 12 R<sub>x</sub> ÷ (12 + R<sub>x</sub>)</code>. Tổng trở toàn mạch và hiệu điện thế trên cụm song song là:</p>
          <div class="math-block">R<sub>td</sub> = 6 + ${F('12R<sub>x</sub>', '12 + R<sub>x</sub>')} = ${F('72 + 18R<sub>x</sub>', '12 + R<sub>x</sub>')} = ${F('18(R<sub>x</sub> + 4)', '12 + R<sub>x</sub>')}</div>
          <div class="math-block">U<sub>x</sub> = U × ${F('R<sub>1x</sub>', 'R<sub>td</sub>')} = 30 × ${F('12R<sub>x</sub>', '18(R<sub>x</sub> + 4)')} = ${F('20R<sub>x</sub>', 'R<sub>x</sub> + 4')} &nbsp; (V)</div>
          <p><b>Bước 2 (Thiết lập hàm công suất <code>P<sub>x</sub></code> và áp dụng bất đẳng thức Cauchy):</b> Với <code>R<sub>x</sub> &gt; 0</code>:</p>
          <div class="math-block">P<sub>x</sub> = ${F('U<sub>x</sub>²', 'R<sub>x</sub>')} = ${F('400R<sub>x</sub>', '(R<sub>x</sub> + 4)²')} = ${F('400', '(√R<sub>x</sub> + ' + F('4', '√R<sub>x</sub>') + ')²')}</div>
          <p><b>Bước 3 (Tìm cực đại và điều kiện dấu bằng):</b> Theo bất đẳng thức Cauchy cho hai số dương: <code>√R<sub>x</sub> + 4 ÷ √R<sub>x</sub> ≥ 2√4 = 4</code>, suy ra:</p>
          <div class="math-block">P<sub>x</sub> ≤ ${F('400', '4²')} = ${F('400', '16')} = 25 W</div>
          <p>Dấu bằng xảy ra khi <code>√R<sub>x</sub> = 4 ÷ √R<sub>x</sub> ⇔ R<sub>x</sub> = 4 Ω</code>. Vậy <code>P<sub>max</sub> = 25 W</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Định lý nguồn tương đương Thévenin kiểm chứng siêu tốc):</b> Tách biến trở <code>R<sub>x</sub></code> ra khỏi mạch: (1) Hiệu điện thế hở mạch tại hai chốt gắn biến trở là bộ phân áp <code>U<sub>th</sub> = U × R₁ ÷ (R₀ + R₁) = 30 × 12 ÷ (6 + 12) = 20 V</code>; (2) Điện trở trong tương đương khi nối tắt nguồn <code>U</code> là <code>R<sub>th</sub> = (R₀ × R₁) ÷ (R₀ + R₁) = (6 × 12) ÷ 18 = 4 Ω</code>. Công suất cực đại đạt tại <code>R<sub>x</sub> = R<sub>th</sub> = 4 Ω</code> và bằng <code>P<sub>max</sub> = U<sub>th</sub>² ÷ (4 R<sub>th</sub>) = 20² ÷ (4 × 4) = 25 W</code>!</p>
        `,
        finalAnswerHtml: 'Công suất tỏa nhiệt cực đại trên biến trở là <code>P<sub>max</sub> = 25 W</code> (đạt được khi <code>R<sub>x</sub> = 4 Ω</code>).',
        answerCalcHtml: '<code>U<sub>th</sub> = 20 V</code>, <code>R<sub>th</sub> = 4 Ω</code> ⇒ <code>P<sub>max</sub> = 20² ÷ (4 × 4) = 25 W</code>.',
        answerVerifyHtml: 'Thử trực tiếp tại <code>R<sub>x</sub> = 4 Ω</code>: <code>R<sub>1x</sub> = (12×4)÷16 = 3 Ω</code>; <code>R<sub>td</sub> = 6 + 3 = 9 Ω</code>; <code>I = 30÷9 = 10/3 A</code>; <code>U<sub>x</sub> = (10/3)×3 = 10 V</code> ⇒ <code>P<sub>x</sub> = 10²÷4 = 25 W</code> (thử lân cận <code>R<sub>x</sub> = 6 Ω</code> cho <code>P = 24 W &lt; 25 W</code>!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Máy móc áp <sub></sub> = R₀ = 6 Ω của mạch nối tiếp đơn giản</div>
          <p>Học sinh nhớ vẹt công thức mạch nối tiếp đơn <code>R<sub>x</sub> = R₀ = 6 Ω</code> sẽ tính ra <code>P = 24 W</code> (nhỏ hơn giá trị thật <code>25 W</code> tại <code>R<sub>x</sub> = 4 Ω</code>!). Khi có nhánh rẽ <code>R₁</code> song song với biến trở, trở kháng nhìn từ biến trở luôn là <code>R₀ ∥ R₁</code> chứ không phải <code>R₀</code>!</p>
        `
      },

      exam4: {
        title: 'Hai Giá Trị Biến Trở Cho Cùng Một Công Suất — Hệ Thức Viète Trên Đường Cong P(R)',
        exam: 'Đề Thi Vào 10 Chuyên Lý ĐHSP & HSG Vật Lí 9 Cấp Tỉnh',
        twistSummary: 'Khai thác định lý Viète của phương trình bậc hai theo <sub></sub> để tìm điện trở trong r = √(R₁R₂) và suy ra đỉnh cực đại <sub></sub> không cần giả thiết hiệu điện thế nguồn.',
        answerUnit: 'W',
        answerTolerance: { value: 36, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập công suất cực đại cực đại (W)...',
        acceptedAnswers: ['36'],
        statementHtml: `
          <p>Một mạch điện gồm nguồn điện có hiệu điện thế không đổi <code>U</code> mắc nối tiếp với một điện trở hạn dòng cố định <code>r</code> và một biến trở con chạy <code>R<sub>x</sub></code> (các giá trị <code>U</code> và <code>r</code> đều chưa biết, bỏ qua điện trở dây nối).</p>
          <p>Trong quá trình dịch chuyển con chạy, học sinh phát hiện khi biến trở có giá trị <code>R<sub>x</sub> = R₁ = 2 Ω</code> hoặc khi biến trở có giá trị <code>R<sub>x</sub> = R₂ = 8 Ω</code> thì công suất tỏa nhiệt trên biến trở đều bằng nhau và bằng <code>P₀ = 32 W</code>.</p>
          <p>Tính công suất tỏa nhiệt cực đại <code>P<sub>max</sub></code> có thể đạt được trên biến trở <code>R<sub>x</sub></code> trên mạch điện đó (theo đơn vị W).</p>
        `,
        hints: [
          'Viết biểu thức công suất trên biến trở P₀ = U²R ÷ (R + r)² rồi nhân quy đồng thành phương trình bậc hai theo ẩn R: P₀ R² + (2P₀r − U²)R + P₀ r² = 0.',
          'Vì R₁ = 2 Ω và R₂ = 8 Ω là hai nghiệm của phương trình bậc hai trên ứng với cùng công suất P₀, hãy áp dụng Định lý Viète cho TÍCH hai nghiệm R₁ × R₂ để tìm ngay điện trở cố định r!',
          'Sau khi có r, thay vào P₀ = 32 W tại R₁ = 2 Ω để tìm U² rồi tính <sub></sub> = U² ÷ (4r).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Đường cong công suất <code>P(R) = U²R ÷ (R + r)²</code> đi từ <code>0</code> vọt lên đỉnh cực đại tại <code>R = r</code> rồi tiệm cận về <code>0</code> khi <code>R → ∞</code>. Do đó mọi đường nằm ngang <code>P = P₀ &lt; P<sub>max</sub></code> đều cắt đồ thị tại <b>hai điểm đối xứng trung bình nhân qua đỉnh</b>: <code>R₁ R₂ = r² ⇔ r = √(R₁R₂)</code>!</p>
          <ol>
            <li><b>Định lý Viète tìm điểm rơi cực đại:</b> <code>r = √(R₁R₂) = √(2 × 8) = 4 Ω</code>.</li>
            <li><b>Tìm <code>U²</code> (hoặc lập tỉ số trực tiếp <code>P<sub>max</sub> ÷ P₀</code>):</b> Suy ra <code>P<sub>max</sub></code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Chuyển biểu thức công suất về phương trình bậc hai theo <code>R</code>):</b> Công suất trên biến trở <code>R</code> là <code>P₀ = U²R ÷ (R + r)²</code>, khai triển thành:</p>
          <div class="math-block">P₀ R² − (U² − 2P₀ r) R + P₀ r² = 0</div>
          <p><b>Bước 2 (Áp dụng định lý Viète cho hai nghiệm <code>R₁ = 2 Ω</code> và <code>R₂ = 8 Ω</code>):</b> Tích hai nghiệm bằng hệ số tự do chia hệ số bậc hai:</p>
          <div class="math-block">R₁ R₂ = ${F('P₀ r²', 'P₀')} = r² ⇒ r = √(R₁ R₂) = √(2 × 8) = 4 Ω</div>
          <p><b>Bước 3 (Tìm <code>U²</code> và công suất cực đại <code>P<sub>max</sub></code>):</b> Thay <code>R₁ = 2 Ω, r = 4 Ω, P₀ = 32 W</code>:</p>
          <div class="math-block">32 = ${F('U² × 2', '(2 + 4)²')} = ${F('2 U²', '36')} ⇒ U² = 576 &nbsp; (U = 24 V)</div>
          <p>Công suất cực đại đạt được tại <code>R<sub>x</sub> = r = 4 Ω</code> là:</p>
          <div class="math-block">P<sub>max</sub> = ${F('U²', '4r')} = ${F('576', '4 × 4')} = 36 W</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Dùng cả Tổng và Tích Viète không cần tìm <code>U</code>):</b> Tổng hai nghiệm Viète cho <code>R₁ + R₂ = (U² − 2P₀r) ÷ P₀ = U² ÷ P₀ − 2r</code>, suy ra <code>U² ÷ P₀ = R₁ + R₂ + 2r = R₁ + R₂ + 2√(R₁R₂) = (√R₁ + √R₂)²</code>! Nhân với <code>P₀ ÷ (4r)</code> ta được hằng đẳng thức Olympiad tuyệt đẹp: <code>P<sub>max</sub> = P₀ × (√R₁ + √R₂)² ÷ [4√(R₁R₂)] = 32 × (√2 + √8)² ÷ 16 = 32 × 18 ÷ 16 = 36 W</code>!</p>
        `,
        finalAnswerHtml: 'Công suất tỏa nhiệt cực đại trên biến trở là <code>P<sub>max</sub> = 36 W</code> (đạt tại <code>R<sub>x</sub> = 4 Ω</code>, với nguồn <code>U = 24 V</code>).',
        answerCalcHtml: '<code>r = √(2 × 8) = 4 Ω</code> ⇒ <code>U² = 32 × 36 ÷ 2 = 576</code> ⇒ <code>P<sub>max</sub> = 576 ÷ 16 = 36 W</code>.',
        answerVerifyHtml: 'Kiểm tra lại cả 3 mốc với <code>U = 24 V, r = 4 Ω</code>: tại <code>2 Ω → 576×2÷36 = 32 W</code>; tại <code>8 Ω → 576×8÷144 = 32 W</code>; tại đỉnh <code>4 Ω → 576×4÷64 = 36 W</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Lấy trung bình cộng r = (R₁ + R₂) ÷ 2 = 5 Ω thay vì trung bình nhân √(R₁R₂) = 4 Ω</div>
          <p>Đường cong <code>P(R)</code> không phải là parabol đối xứng trục đứng nên đỉnh cực đại KHÔNG nằm ở trung điểm cộng <code>(2 + 8) ÷ 2 = 5 Ω</code>, mà nằm ở <b>trung bình nhân <code>√(2 × 8) = 4 Ω</code></b>!</p>
        `
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 204 — KHÚC XẠ, PHẢN XẠ TOÀN PHẦN & HỆ THẤU KÍNH
       ====================================================================== */
    {
      id: 204,
      grade: 2,
      domain: 'opt',
      curriculumRank: 4,
      traditions: ['vn', 'asia'],
      topic: 'Chuyên đề 204: Định luật khúc xạ Snell, Phản xạ toàn phần & Quang hệ thấu kính mỏng',
      shortTitle: 'Khúc Xạ, Phản Xạ Toàn Phần & Hệ Thấu Kính',
      title: 'Bán Kính Đĩa Tròn Chắn Sáng Nhỏ Nhất Nhờ Hiện Tượng Phản Xạ Toàn Phần',
      exam: 'IJSO Quốc Tế & Đề Thi Vào 10 Chuyên Lý ĐHKHTN',
      stars: 3,
      vizId: 'phys_204_lens',
      vizTitle: 'Băng Quang Học Khúc Xạ – Phản Xạ Toàn Phần & Hệ Thấu Kính Đồng Trục',
      vizGuideHtml: 'Kéo thanh trượt góc chiếu hoặc vị trí thấu kính để quan sát tia khúc xạ chuyển sang phản xạ toàn phần tại góc tới giới hạn <code>i<sub>gh</sub></code> và đường đi chùm tia qua thấu kính.',
      answerUnit: 'cm',
      answerTolerance: { value: 18, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập bán kính nhỏ nhất nhỏ nhất của đĩa chắn (cm)...',
      acceptedAnswers: ['18'],
      statementHtml: `
        <p>Một nguồn sáng điểm <code>S</code> được gắn sát ở mặt dưới của một bản thủy tinh flin phẳng, mặt song song, rất rộng có bề dày <code>h = 24 cm</code> đặt nằm ngang trong không khí (chiết suất không khí <code>n₀ = 1</code>). Chiết suất của bản thủy tinh đối với ánh sáng từ nguồn <code>S</code> là <code>n = 5/3</code>.</p>
        <p>Để che kín không cho bất kỳ tia sáng trực tiếp nào từ <code>S</code> khúc xạ ló ra khỏi mặt trên của bản thủy tinh vào không khí (bỏ qua sự phản xạ ở mặt dưới bản thủy tinh), người ta dán một miếng chắn sáng hình đĩa tròn mỏng không trong suốt lên mặt trên bản thủy tinh, có tâm <code>O</code> nằm thẳng đứng phía trên <code>S</code>.</p>
        <p>Tính bán kính nhỏ nhất <code>R<sub>min</sub></code> của miếng đĩa tròn đó (theo đơn vị cm).</p>
      `,
      hints: [
        'Các tia sáng từ S truyền lên mặt trên với góc tới i càng lớn (xa tâm O càng nhiều) thì góc khúc xạ r ngoài không khí càng tiến sát 90°!',
        'Khi góc tới vượt quá hoặc bằng góc giới hạn phản xạ toàn phần <sub></sub> (với sin <sub></sub> = n₀ ÷ n = 3/5), toàn bộ tia sáng tự động bị phản xạ toàn phần ngược vào trong thủy tinh mà không cần che!',
        'Từ sin <sub></sub> = 3/5, dùng hệ thức lượng giác vuông (bộ ba 3–4–5) suy ra tan <sub></sub> rồi tính <sub></sub> = h × tan <sub></sub>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Nếu ánh sáng truyền thẳng không khúc xạ thì không một đĩa tròn hữu hạn nào ở mặt trên che nổi toàn bộ nửa không gian! Nhưng nhờ ánh sáng đi từ môi trường chiết quang hơn (<code>n = 5/3</code>) ra không khí (<code>n₀ = 1</code>), mọi tia nằm ngoài hình nón góc mở <code>i<sub>gh</sub></code> đều tự bị mặt phân cách "khóa chặt" bằng <b>phản xạ toàn phần</b>. Miếng đĩa chỉ cần che đúng đáy hình nón sáng đó!</p>
        <ol>
          <li><b>Tìm góc giới hạn Snell:</b> <code>sin i<sub>gh</sub> = 1 ÷ n = 3/5</code>.</li>
          <li><b>Tam giác vuông <code>△SOI</code> tại mép đĩa:</b> <code>R<sub>min</sub> = OI = h × tan i<sub>gh</sub></code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Góc giới hạn phản xạ toàn phần ★',
          title: 'Áp dụng định luật Snell tại r = 90° và tam giác vuông 3–4–5',
          bodyHtml: `
            <p><b>Bước 1 (Điều kiện phản xạ toàn phần ở mặt trên):</b> Theo định luật khúc xạ ánh sáng <code>n sin i = n₀ sin r</code>, tia sáng từ thủy tinh bắt đầu bị phản xạ toàn phần không ló ra không khí khi góc tới đạt giá trị giới hạn <code>i<sub>gh</sub></code> (ứng với <code>r = 90°, sin r = 1</code>):</p>
            <div class="math-block">sin i<sub>gh</sub> = ${F('n₀', 'n')} = ${F('1', '5/3')} = ${F('3', '5')}</div>
            <p><b>Bước 2 (Tính <code>tan i<sub>gh</sub></code>):</b> Vì <code>i<sub>gh</sub></code> là góc nhọn, ta có <code>cos i<sub>gh</sub> = √(1 − sin²i<sub>gh</sub>) = √(1 − 9/25) = 4/5</code>, suy ra:</p>
            <div class="math-block">tan i<sub>gh</sub> = ${F('sin i<sub>gh</sub>', 'cos i<sub>gh</sub>')} = ${F('3/5', '4/5')} = ${F('3', '4')}</div>
            <p><b>Bước 3 (Tính bán kính đĩa chắn tối thiểu):</b> Mép đĩa <code>I</code> ứng với tia tới có góc tới đúng bằng <code>i<sub>gh</sub></code> trong tam giác vuông <code>△SOI</code> (<code>SO = h = 24 cm</code>):</p>
            <div class="math-block">R<sub>min</sub> = SO × tan i<sub>gh</sub> = 24 × ${F('3', '4')} = 18 cm</div>
          `
        },
        {
          tab: 'Cách 2: Pythagore trực tiếp trên tia giới hạn',
          title: 'Đặt SI = 5k, OI = 3k, SO = 4k không cần qua bước trung gian lượng giác',
          bodyHtml: `
            <p><b>Bước 1 (Tỉ số cạnh trong tam giác vuông <code>△SOI</code> vuông tại <code>O</code>):</b> Gọi <code>I</code> là điểm tới giới hạn trên mặt trên. Ta có <code>sin i<sub>gh</sub> = OI ÷ SI = 3 ÷ 5</code>.</p>
            <p><b>Bước 2 (Dùng định lý Pythagore):</b> Đặt <code>OI = R<sub>min</sub> = 3k</code> và <code>SI = 5k</code> (<code>k &gt; 0</code>) thì cạnh góc vuông thẳng đứng là <code>SO = √[(5k)² − (3k)²] = 4k</code>. Mà <code>SO = h = 24 cm ⇒ 4k = 24 ⇒ k = 6 cm</code>. Vậy <code>R<sub>min</sub> = 3k = 3 × 6 = 18 cm</code>!</p>
          `
        }
      ],
      finalAnswerHtml: 'Bán kính nhỏ nhất của đĩa tròn chắn sáng là <code>R<sub>min</sub> = 18 cm</code>.',
      answerCalcHtml: '<code>sin i<sub>gh</sub> = 3/5 ⇒ tan i<sub>gh</sub> = 3/4</code> ⇒ <code>R<sub>min</sub> = 24 × (3/4) = 18 cm</code>.',
      answerVerifyHtml: 'Kiểm tra tại <code>r<sub>đĩa</sub> = 18 cm</code>: <code>SI = √(24² + 18²) = 30 cm</code> ⇒ <code>n × (OI ÷ SI) = (5/3) × (18/30) = 1.00 = sin 90°</code>; với mọi điểm ngoài đĩa (<code>OI &gt; 18 cm</code>) đều có <code>n sin i &gt; 1</code> nên phản xạ toàn phần 100%!',
      trapHtml: `
        <div class="trap-title">⚠️ Bẫy riêng thường gặp: Nhân nhầm R = h × sin <sub></sub> thay vì h × tan <sub></sub></div>
        <p>Lỗi mất điểm phổ biến nhất trong bài đĩa sáng mặt nước/thủy tinh là viết <code>R<sub>min</sub> = h × sin i<sub>gh</sub> = 24 × (3/5) = 14.4 cm</code>! Hãy nhìn tam giác vuông <code>△SOI</code>: <code>h = SO</code> là <b>cạnh kề</b> của góc tới <code>i<sub>gh</sub></code> chứ không phải cạnh huyền <code>SI</code>!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Đối với con cá bơi dưới mặt nước phẳng lặng (<code>n = 4/3</code>), toàn bộ bầu trời <code>180°</code> phía trên mặt nước bị nén gọn vào bên trong đúng hình nón sáng góc mở <code>i<sub>gh</sub> ≈ 48.6°</code> (gọi là <i>Cửa sổ Snell — Snell's Window</i>)!</p>
      `,

      exam2: {
        title: 'Phương Pháp Bessel Dịch Chuyển Thấu Kính Hội Tụ Giữa Vật Và Màn Cố Định',
        exam: 'Đề Thi Vào 10 Chuyên Lý ĐHSP, PTNK & Thực Nghiệm Quang Học',
        twistSummary: 'Vận dụng nguyên lý thuận nghịch chiều truyền ánh sáng (d₁\' = d₂ và d₂\' = d₁) để đo chính xác tiêu cự thấu kính mà không cần xác định vị trí quang tâm!',
        answerUnit: 'cm',
        answerTolerance: { value: 20, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập tiêu cự f của thấu kính hội tụ (cm)...',
        acceptedAnswers: ['20'],
        statementHtml: `
          <p>Trên một băng quang học nằm ngang, một vật sáng phẳng nhỏ <code>AB</code> và một màn thu ảnh <code>E</code> được giữ cố định song song với nhau, cách nhau một khoảng <code>L = 90 cm</code>.</p>
          <p>Dịch chuyển từ từ một thấu kính hội tụ (có trục chính vuông góc với vật và màn) trong khoảng giữa vật và màn, người ta xác định được đúng <b>hai vị trí</b> của thấu kính đều cho ảnh thật rõ nét của vật trên màn, và hai vị trí này cách nhau một khoảng <code>ℓ = 30 cm</code>.</p>
          <p>Tính tiêu cự <code>f</code> của thấu kính hội tụ đó (theo đơn vị cm).</p>
        `,
        hints: [
          'Tại cả hai vị trí cho ảnh rõ nét trên màn, tổng khoảng cách từ vật tới thấu kính d và từ thấu kính tới màn d\' luôn bằng L: d + d\' = 90 cm.',
          'Nhờ tính đối xứng của công thức thấu kính 1/f = 1/d + 1/d\', hai vị trí đó chính là cặp hoán vị (d₁, d₁\') và (d₂ = d₁\', d₂\' = d₁)!',
          'Độ dịch chuyển của thấu kính giữa hai vị trí là ℓ = |d₁\' − d₁| = 30 cm. Kết hợp d₁ + d₁\' = 90 cm để tìm d₁, d₁\' rồi tính f!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Trong thực nghiệm quang học, rất khó đo trực tiếp khoảng cách <code>d</code> từ vật tới đúng <i>quang tâm</i> nằm ẩn bên trong gọng thấu kính dày! Nhà thiên văn Friedrich Bessel đã phát minh phương pháp thiên tài này: chỉ cần đo khoảng cách cố định vật–màn <code>L</code> và độ dịch gọng thấu kính <code>ℓ</code> (sai số vị trí quang tâm tự triệt tiêu khi lấy hiệu!) là tìm được tiêu cự <code>f = (L² − ℓ²) ÷ (4L)</code>!</p>
          <ol>
            <li><b>Hệ tổng – hiệu đối xứng:</b> <code>d₁ + d₁' = L = 90 cm</code> và <code>d₁' − d₁ = ℓ = 30 cm</code>.</li>
            <li><b>Thay vào công thức thấu kính hội tụ cho ảnh thật:</b> <code>1/f = 1/d₁ + 1/d₁'</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính đối xứng hai vị trí thấu kính):</b> Với <code>d + d' = L = 90 cm</code> không đổi, phương trình <code>1/d + 1/(L − d) = 1/f ⇔ d² − Ld + Lf = 0</code> có hai nghiệm <code>d₁, d₂</code> thỏa <code>d₁ + d₂ = L</code>, nghĩa là <code>d₂ = d₁'</code> và <code>d₂' = d₁</code> (giả sử <code>d₁ &lt; d₂</code>).</p>
          <p><b>Bước 2 (Tìm <code>d₁</code> và <code>d₁'</code> từ tổng và hiệu):</b> Khoảng cách giữa hai vị trí thấu kính là <code>ℓ = d₂ − d₁ = d₁' − d₁ = 30 cm</code>. Kết hợp <code>d₁' + d₁ = 90 cm</code>:</p>
          <div class="math-block">d₁ = ${F('90 − 30', '2')} = 30 cm; &nbsp; d₁' = ${F('90 + 30', '2')} = 60 cm</div>
          <p><b>Bước 3 (Tính tiêu cự <code>f</code>):</b></p>
          <div class="math-block">${F('1', 'f')} = ${F('1', 'd₁')} + ${F('1', 'd₁\'')} = ${F('1', '30')} + ${F('1', '60')} = ${F('3', '60')} = ${F('1', '20')} ⇒ f = 20 cm</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Áp dụng và chứng minh công thức tổng quát Bessel):</b> Từ <code>d₁ = (L − ℓ) ÷ 2</code> và <code>d₁' = (L + ℓ) ÷ 2</code>, ta có <code>f = (d₁ d₁') ÷ (d₁ + d₁') = [(L − ℓ)(L + ℓ) ÷ 4] ÷ L = (L² − ℓ²) ÷ (4L)</code>. Thay số trực tiếp: <code>f = (90² − 30²) ÷ (4 × 90) = (8100 − 900) ÷ 360 = 7200 ÷ 360 = 20 cm</code>! (Và điều kiện tồn tại 2 vị trí phân biệt là <code>L &gt; 4f = 80 cm</code>, thỏa mãn <code>90 &gt; 80</code>!).</p>
        `,
        finalAnswerHtml: 'Tiêu cự của thấu kính hội tụ là <code>f = 20 cm</code>.',
        answerCalcHtml: '<code>d₁ = 30 cm, d₁\' = 60 cm</code> ⇒ <code>f = (30 × 60) ÷ (30 + 60) = 1800 ÷ 90 = 20 cm</code>.',
        answerVerifyHtml: 'Kiểm tra cả hai vị trí: ở vị trí 1 (cách vật <code>30 cm</code>) cho ảnh thật cách thấu kính <code>60 cm</code> (đúng trên màn <code>90 cm</code>, phóng đại 2 lần); dịch thấu kính <code>30 cm</code> tới vị trí 2 (cách vật <code>60 cm</code>) cho ảnh thật cách thấu kính <code>30 cm</code> (cũng đúng trên màn <code>90 cm</code>, thu nhỏ 1/2 lần!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm khoảng cách ℓ = 30 cm là vị trí d₁</div>
          <p>Trong bài này tình cờ <code>d₁ = (90 − 30) ÷ 2 = 30 cm</code> trùng số với <code>ℓ = 30 cm</code>, nhưng nếu <code>L = 100 cm, ℓ = 20 cm</code> thì <code>d₁ = 40 cm ≠ 20 cm</code>! Không bao giờ được đồng nhất độ dịch chuyển <code>ℓ = d₂ − d₁</code> với tọa độ <code>d₁</code>!</p>
        `
      },

      exam3: {
        title: 'Dịch Chuyển Vật Qua Tiêu Điểm Thấu Kính Hội Tụ Đổi Từ Ảnh Thật Sang Ảnh Ảo Lớn Gấp Đôi',
        exam: 'Đề Thi Vào 10 Chuyên Lý Hà Nội – Amsterdam',
        twistSummary: 'Vật vượt qua tiêu điểm chính F làm ảnh đổi bản chất từ ảnh thật ngược chiều (d > f) sang ảnh ảo cùng chiều (d < f), đòi hỏi xử lý chuẩn dấu độ phóng đại!',
        answerUnit: 'cm',
        answerTolerance: { value: 16, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập tiêu cự f của thấu kính hội tụ (cm)...',
        acceptedAnswers: ['16'],
        statementHtml: `
          <p>Đặt một vật sáng phẳng nhỏ <code>AB</code> vuông góc với trục chính của một thấu kính hội tụ tại vị trí cách thấu kính một khoảng <code>d₁ = 24 cm</code> thì thu được một <b>ảnh thật</b> <code>A₁B₁</code>.</p>
          <p>Giữ thấu kính cố định, tịnh tiến vật <code>AB</code> dọc theo trục chính lại gần thấu kính thêm một đoạn <code>Δd = 12 cm</code> thì thu được một <b>ảnh ảo</b> <code>A₂B₂</code> có chiều cao lớn gấp <code>2 lần</code> chiều cao của ảnh thật <code>A₁B₁</code> lúc đầu.</p>
          <p>Tính tiêu cự <code>f</code> của thấu kính hội tụ đó (theo đơn vị cm).</p>
        `,
        hints: [
          'Từ hai dữ kiện ảnh thật lúc đầu (d₁ = 24 cm > f) và ảnh ảo lúc sau (d₂ = 24 − 12 = 12 cm < f), ta chặn được ngay miền nghiệm chặt chẽ: 12 cm < f < 24 cm!',
          'Dùng tam giác đồng dạng (hoặc công thức thấu kính) để biểu diễn tỉ số độ cao ảnh/vật: với ảnh thật (d₁ > f) thì k₁ = f ÷ (d₁ − f); còn với ảnh ảo (d₂ < f) thì k₂ = f ÷ (f − d₂)!',
          'Thay d₁ = 24, d₂ = 12 vào hệ thức k₂ = 2 k₁ để giải tìm f.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Từ hai tam giác đồng dạng gắn với tiêu điểm ảnh <code>F'</code> (<code>A'B' ÷ OI = d' − f ÷ f</code> kết hợp <code>OI = AB</code>), tỉ số chiều cao ảnh và vật qua thấu kính hội tụ luôn viết được dưới dạng vàng: <code>h' ÷ h = f ÷ |d − f|</code>! Chỉ cần mở trị tuyệt đối đúng dấu cho miền <b>ảnh thật</b> (<code>d &gt; f ⇒ |d − f| = d − f</code>) và miền <b>ảnh ảo</b> (<code>d &lt; f ⇒ |d − f| = f − d</code>) là giải ra ngay!</p>
          <ol>
            <li><b>Chặn miền tiêu cự:</b> <code>d₂ = 12 cm &lt; f &lt; d₁ = 24 cm</code>.</li>
            <li><b>Lập tỉ số độ phóng đại:</b> <code>f ÷ (f − 12) = 2 × [f ÷ (24 − f)]</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác định vị trí thứ hai và miền giá trị của <code>f</code>):</b> Lúc đầu tại <code>d₁ = 24 cm</code> cho ảnh thật nên <code>d₁ &gt; f</code>. Sau khi dịch lại gần <code>12 cm</code>, vật ở <code>d₂ = 24 − 12 = 12 cm</code> cho ảnh ảo nên <code>d₂ &lt; f</code>. Vậy <code>12 cm &lt; f &lt; 24 cm</code>.</p>
          <p><b>Bước 2 (Biểu diễn tỉ số chiều cao ảnh so với vật <code>AB</code> ở hai vị trí):</b></p>
          <p>• Vị trí 1 (ảnh thật): <code>1/f = 1/d₁ + 1/d₁' ⇒ d₁' = d₁f ÷ (d₁ − f)</code> ⇒ tỉ số độ cao <code>k₁ = A₁B₁ ÷ AB = d₁' ÷ d₁ = f ÷ (24 − f)</code>.</p>
          <p>• Vị trí 2 (ảnh ảo, khoảng cách từ ảnh ảo đến thấu kính là <code>d₂'</code> dương trong hình học lớp 9): <code>1/d₂ − 1/d₂' = 1/f ⇒ d₂' = d₂f ÷ (f − d₂)</code> ⇒ tỉ số độ cao <code>k₂ = A₂B₂ ÷ AB = d₂' ÷ d₂ = f ÷ (f − 12)</code>.</p>
          <p><b>Bước 3 (Giải phương trình <code>A₂B₂ = 2 A₁B₁ ⇔ k₂ = 2 k₁</code>):</b></p>
          <div class="math-block">${F('f', 'f − 12')} = 2 × ${F('f', '24 − f')} ⇒ 24 − f = 2(f − 12) ⇒ 3f = 48 ⇒ f = 16 cm</div>
          <p>(Nghiệm <code>f = 16 cm</code> thỏa mãn chặt điều kiện <code>12 &lt; 16 &lt; 24</code>).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Chứng minh hình học thuần túy lớp 9 không cần công thức đại số):</b> Tia tới từ <code>B</code> đi song song trục chính luôn khúc xạ qua tiêu điểm chính <code>F'</code> nên <code>△OIF' ∽ △A₁B₁F'</code>... Tương tự với tiêu điểm vật <code>F</code>: tia từ <code>B</code> đi qua <code>F</code> khúc xạ song song trục chính cách trục đoạn <code>A'B'</code>, cho <code>△ABF ∽ △FOJ</code> (với <code>OJ = A'B'</code>), suy ra trực tiếp <code>AB ÷ A'B' = |OF − OA| ÷ OF = |f − d| ÷ f</code>! Vì <code>A₂B₂ = 2 A₁B₁</code> nên <code>(24 − f) = 2(f − 12) ⇒ f = 16 cm</code> trong 10 giây!</p>
        `,
        finalAnswerHtml: 'Tiêu cự của thấu kính hội tụ là <code>f = 16 cm</code>.',
        answerCalcHtml: '<code>24 − f = 2(f − 12) ⇒ 3f = 48 ⇒ f = 16 cm</code>.',
        answerVerifyHtml: 'Kiểm tra ngược với <code>f = 16 cm</code>: tại <code>d₁ = 24 cm → d₁\' = (24×16)÷(24−16) = 48 cm</code> (ảnh thật cao gấp <code>48÷24 = 2</code> lần vật); tại <code>d₂ = 12 cm → |d₂\'| = (12×16)÷(16−12) = 48 cm</code> (ảnh ảo cao gấp <code>48÷12 = 4</code> lần vật, đúng gấp <code>2 lần</code> ảnh thật lúc đầu!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên đổi dấu (f − d₂) khi vật chuyển sang miền ảnh ảo</div>
          <p>Nếu viết máy móc <code>f ÷ (12 − f) = 2f ÷ (24 − f)</code> (cùng dấu với ảnh thật!) sẽ giải ra <code>24 − f = 24 − 2f ⇒ f = 0</code> vô nghiệm! Khi ảnh đổi từ ảnh thật (ngược chiều) sang ảnh ảo (cùng chiều), biểu thức dưới mẫu bắt buộc đổi dấu từ <code>(d₁ − f)</code> sang <code>(f − d₂)</code>!</p>
        `
      },

      exam4: {
        title: 'Quang Hệ Đồng Trục Ghép Thấu Kính Hội Tụ Với Thấu Kính Phân Kỳ',
        exam: 'Đề Thi Vào 10 Chuyên Lý ĐHKHTN & IJSO Quốc Tế',
        twistSummary: 'Sơ đồ truyền ảnh nối tiếp L₁ → L₂: ảnh thật trung gian A₁B₁ tạo bởi thấu kính hội tụ L₁ trở thành vật thật đứng trước thấu kính phân kỳ L₂.',
        answerUnit: 'cm',
        answerTolerance: { value: 12, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khoảng cách từ ảnh cuối tới thấu kính L₂ (cm)...',
        acceptedAnswers: ['12'],
        statementHtml: `
          <p>Một quang hệ đồng trục đặt trong không khí gồm hai thấu kính mỏng: thấu kính hội tụ <code>L₁</code> có tiêu cự <code>f₁ = 20 cm</code> và thấu kính phân kỳ <code>L₂</code> có độ lớn tiêu cự <code>|f₂| = 30 cm</code>, đặt cách nhau một khoảng <code>O₁O₂ = a = 80 cm</code> sao cho trục chính của hai thấu kính trùng nhau.</p>
          <p>Đặt một vật sáng phẳng nhỏ <code>AB</code> vuông góc với trục chính ở phía trước thấu kính hội tụ <code>L₁</code> (phía không có <code>L₂</code>) một khoảng <code>d₁ = 30 cm</code>. Ánh sáng từ <code>AB</code> khúc xạ qua <code>L₁</code> rồi tiếp tục khúc xạ qua <code>L₂</code> tạo ra ảnh cuối cùng <code>A₂B₂</code>.</p>
          <p>Tính khoảng cách từ ảnh cuối cùng <code>A₂B₂</code> đến quang tâm <code>O₂</code> của thấu kính phân kỳ <code>L₂</code> (theo đơn vị cm).</p>
        `,
        hints: [
          'Giải theo sơ đồ chuỗi 2 bước: AB qua L₁ cho ảnh trung gian A₁B₁; sau đó A₁B₁ đóng vai trò là VẬT đối với thấu kính L₂ để tạo ra A₂B₂.',
          'Tính khoảng cách d₁\' từ ảnh thật A₁B₁ đến quang tâm O₁ của thấu kính hội tụ L₁. So sánh d₁\' với khoảng cách O₁O₂ = 80 cm để biết A₁B₁ nằm phía trước O₂ một đoạn d₂ = 80 − d₁\' bằng bao nhiêu cm!',
          'Áp dụng công thức thấu kính PHÂN KỲ cho vật thật cách L₂ đoạn d₂: 1 ÷ |d₂\'| = (1 ÷ d₂) + (1 ÷ |f₂|)!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Đối với thấu kính thứ hai <code>L₂</code>, nó không "biết" trước đó có vật <code>AB</code> hay không — nó chỉ nhận chùm tia sáng đi ra từ ảnh trung gian <code>A₁B₁</code>! Vì <code>d₁' = 60 cm &lt; a = 80 cm</code>, chùm tia đã thực sự hội tụ tại <code>A₁B₁</code> rồi mới phân kỳ truyền tiếp tới <code>L₂</code>, nên <code>A₁B₁</code> là một <b>vật thật hoàn toàn bình thường</b> đặt trước thấu kính phân kỳ <code>L₂</code> một khoảng <code>d₂ = a − d₁' = 20 cm</code>!</p>
          <ol>
            <li><b>Bước qua <code>L₁</code> (hội tụ):</b> <code>1/d₁' = 1/f₁ − 1/d₁ ⇒ d₁' = 60 cm</code>.</li>
            <li><b>Liên kết khoảng cách:</b> <code>d₂ = a − d₁' = 20 cm</code> ⇒ <b>Bước qua <code>L₂</code> (phân kỳ):</b> <code>1/|d₂'| = 1/d₂ + 1/|f₂|</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác định vị trí ảnh trung gian <code>A₁B₁</code> qua thấu kính hội tụ <code>L₁</code>):</b> Vì <code>d₁ = 30 cm &gt; f₁ = 20 cm</code>, <code>L₁</code> cho ảnh thật <code>A₁B₁</code> nằm sau <code>O₁</code> một khoảng <code>d₁'</code>:</p>
          <div class="math-block">${F('1', 'd₁\'')} = ${F('1', 'f₁')} − ${F('1', 'd₁')} = ${F('1', '20')} − ${F('1', '30')} = ${F('1', '60')} ⇒ d₁' = 60 cm</div>
          <p><b>Bước 2 (Xác định khoảng cách từ ảnh trung gian <code>A₁B₁</code> tới thấu kính phân kỳ <code>L₂</code>):</b> Vì <code>O₁O₂ = a = 80 cm &gt; 60 cm</code>, ảnh thật <code>A₁B₁</code> nằm ở khoảng giữa hai thấu kính và đứng trước <code>L₂</code> một đoạn:</p>
          <div class="math-block">d₂ = a − d₁' = 80 − 60 = 20 cm</div>
          <p><b>Bước 3 (Tìm vị trí ảnh cuối cùng <code>A₂B₂</code> qua thấu kính phân kỳ <code>L₂</code>):</b> Vật thật đứng trước thấu kính phân kỳ luôn cho ảnh ảo nằm trước <code>L₂</code> (trong khoảng giữa <code>O₁</code> và <code>O₂</code>), cách <code>O₂</code> một đoạn <code>|d₂'|</code> thỏa mãn công thức thấu kính phân kỳ:</p>
          <div class="math-block">${F('1', '|d₂\'|')} = ${F('1', 'd₂')} + ${F('1', '|f₂|')} = ${F('1', '20')} + ${F('1', '30')} = ${F('5', '60')} = ${F('1', '12')} ⇒ |d₂'| = 12 cm</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Dựng hình tam giác đồng dạng qua thấu kính phân kỳ kiểm chứng):</b> Tia từ đỉnh <code>B₁</code> (cách <code>O₂</code> đoạn <code>20 cm</code>) đi song song trục chính tới <code>L₂</code> tại <code>I₂</code> sẽ ló ra phân kỳ sao cho đường kéo dài đi qua tiêu điểm ảnh <code>F₂'</code> nằm trước <code>O₂</code> đoạn <code>30 cm</code>; kết hợp tia qua quang tâm <code>O₂</code> truyền thẳng, hai tam giác đồng dạng cho tỉ số <code>|d₂'| ÷ 30 = (20 − |d₂'|) ÷ 20 ...</code> chính xác hơn là <code>A₂B₂ ÷ A₁B₁ = |d₂'| ÷ 20 = (30 − |d₂'|) ÷ 30 ⇒ 3|d₂'| = 60 − 2|d₂'| ⇒ 5|d₂'| = 60 ⇒ |d₂'| = 12 cm</code>!</p>
        `,
        finalAnswerHtml: 'Ảnh cuối cùng <code>A₂B₂</code> là ảnh ảo, cách quang tâm <code>O₂</code> của thấu kính phân kỳ một khoảng <code>12 cm</code> (nằm giữa hai thấu kính, cách <code>O₁</code> đoạn <code>68 cm</code>).',
        answerCalcHtml: '<code>d₁\' = 60 cm</code> ⇒ <code>d₂ = 80 − 60 = 20 cm</code> ⇒ <code>|d₂\'| = (20 × 30) ÷ (20 + 30) = 12 cm</code>.',
        answerVerifyHtml: 'Kiểm tra độ phóng đại toàn hệ: <code>k₁ = 60 ÷ 30 = 2</code> (ngược chiều AB); <code>k₂ = 12 ÷ 20 = 0.6</code> (cùng chiều A₁B₁) ⇒ ảnh cuối ngược chiều với AB, cao bằng <code>2 × 0.6 = 1.2</code> lần vật AB.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Áp nhầm dấu công thức thấu kính hội tụ cho thấu kính phân kỳ L₂</div>
          <p>Nếu theo thói quen ở Bước 1 lại viết tiếp <code>1/d₂' = 1/30 − 1/20 = −1/60 ⇒ 60 cm</code> cho <code>L₂</code> là sai hoàn toàn vì <code>L₂</code> là <b>thấu kính phân kỳ</b> (<code>f₂ = −30 cm</code> trong quy ước đại số: <code>1/d₂' = −1/30 − 1/20 = −1/12 ⇒ d₂' = −12 cm</code>)!</p>
        `
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 205 — LỰC TỪ & CẢM ỨNG ĐIỆN TỪ SƠ CẤP (QUY TẮC LENZ)
       ====================================================================== */
    {
      id: 205,
      grade: 2,
      domain: 'elec',
      curriculumRank: 5,
      traditions: ['asia', 'uk_eu'],
      topic: 'Chuyên đề 205: Lực điện từ Ampere, Máy biến thế & Quy tắc cảm ứng điện từ Lenz',
      shortTitle: 'Lực Từ & Cảm Ứng Điện Từ Sơ Cấp (Quy Tắc Lenz)',
      title: 'Cân Từ Trường: Xác Định Lực Căng Dây Treo Thanh Dẫn Mang Dòng Điện Trong Từ Trường',
      exam: 'IJSO Quốc Tế & BPhO Senior Physics Challenge',
      stars: 3,
      vizId: 'phys_205_emag',
      vizTitle: 'Phòng Thí Nghiệm Lực Từ Bàn Tay Trái & Cảm Ứng Điện Từ Quy Tắc Lenz',
      vizGuideHtml: 'Đảo chiều dòng điện hoặc kéo thanh trượt cường độ dòng <code>I</code> / vận tốc nam châm để quan sát chiều lực điện từ Ampere và dòng điện cảm ứng chống lại biến thiên từ thông.',
      answerUnit: 'mN',
      answerTolerance: { value: 720, relTol: 0.005, absTol: 0.5 },
      answerPlaceholder: 'Nhập tổng lực căng của hai dây treo (mN)...',
      acceptedAnswers: ['720'],
      statementHtml: `
        <p>Một thanh đồng thẳng đồng chất có chiều dài <code>ℓ = 40 cm</code> và khối lượng <code>m = 48 g</code> được treo nằm ngang bằng hai sợi dây dẫn mảnh, mềm, rất nhẹ thẳng đứng ở hai đầu thanh. Toàn bộ thanh đồng nằm trong một từ trường đều có độ lớn cảm ứng từ <code>B = 0.50 T</code>; các đường sức từ nằm ngang, vuông góc với thanh đồng và có chiều <b>hướng từ ngoài vào trong mặt phẳng hình vẽ</b> (ký hiệu <code>⊗</code>).</p>
        <p>Cho dòng điện không đổi có cường độ <code>I = 1.2 A</code> chạy qua thanh đồng theo chiều <b>từ phải sang trái</b>. Lấy <code>g = 10 m/s²</code> (lưu ý đổi đơn vị: <code>1 N = 1000 mN</code>).</p>
        <p>Tính tổng độ lớn lực căng <code>F<sub>căng</sub></code> của cả hai sợi dây treo tác dụng lên thanh đồng khi thanh nằm cân bằng (theo đơn vị mN).</p>
      `,
      hints: [
        'Áp dụng Quy tắc bàn tay trái để xác định CHIỀU của lực điện từ trước khi cộng hay trừ! Đặt bàn tay trái sao cho đường sức từ ⊗ đâm xuyên vào lòng bàn tay (úp lòng bàn tay nhìn thẳng vào mắt bạn!).',
        'Xoay cổ tay sao cho chiều từ cổ tay đến bốn ngón tay chỉ chiều dòng điện I: từ PHẢI sang TRÁI. Khi đó ngón cái choãi ra 90° chỉ thẳng lên trên hay xuống dưới?',
        'Ngón cái chỉ thẳng XUỐNG DƯỚI (cùng chiều với trọng lực P = mg!), nên tổng lực căng hai dây phải bằng P + B I ℓ. Nhớ đổi kết quả từ N sang mN!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Độ lớn lực điện từ tác dụng lên đoạn dây thẳng vuông góc đường sức từ là <code>F<sub>t</sub> = B I ℓ</code>, nhưng điểm quyết định đúng – sai trong mọi đề thi Điện từ chính là <b>xác định dấu véc-tơ bằng Quy tắc bàn tay trái</b>: đường sức từ <code>⊗</code> đi từ mắt người đọc xuyên vào trang giấy ⇒ lòng bàn tay trái phải <i>ngửa ra hướng về phía mặt người đọc</i>; cổ tay ở bên phải, ngón giữa chỉ sang bên trái ⇒ ngón cái tự khắc chúc thẳng xuống dưới!</p>
        <ol>
          <li><b>Xác định chiều lực từ:</b> Hướng thẳng đứng xuống dưới (cùng chiều <code>P</code>).</li>
          <li><b>Cân bằng lực thẳng đứng:</b> <code>F<sub>căng</sub> = P + B I ℓ</code> (đổi ra mN).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy tắc bàn tay trái & Cân bằng lực ★',
          title: 'Xác định véc-tơ lực từ Ampere và tổng hợp với trọng lực',
          bodyHtml: `
            <p><b>Bước 1 (Đổi các đại lượng ra đơn vị chuẩn SI):</b> <code>ℓ = 0.40 m</code>, <code>m = 0.048 kg</code>, <code>B = 0.50 T</code>, <code>I = 1.2 A</code>. Trọng lượng của thanh đồng là:</p>
            <div class="math-block">P = m g = 0.048 × 10 = 0.48 N = 480 mN</div>
            <p><b>Bước 2 (Tính độ lớn và chiều của lực từ Ampere):</b> Vì thanh đồng vuông góc với các đường sức từ nên độ lớn lực từ là:</p>
            <div class="math-block">F<sub>t</sub> = B I ℓ = 0.50 × 1.2 × 0.40 = 0.24 N = 240 mN</div>
            <p>Áp dụng <b>Quy tắc bàn tay trái</b> (lòng bàn tay hứng các đường sức từ <code>⊗</code> đi vào mặt giấy, chiều từ cổ tay đến ngón tay hướng từ phải sang trái theo dòng <code>I</code>), ngón cái choãi ra <code>90°</code> hướng <b>thẳng đứng từ trên xuống dưới</b> (cùng chiều với <code>P</code>).</p>
            <p><b>Bước 3 (Tính tổng lực căng của hai dây treo):</b></p>
            <div class="math-block">F<sub>căng</sub> = T₁ + T₂ = P + F<sub>t</sub> = 480 + 240 = 720 mN</div>
          `
        },
        {
          tab: 'Cách 2: Kiểm chứng qua tích véc-tơ I(ℓ × B)',
          title: 'Đối chiếu hệ trục tọa độ Đề-các ba chiều Oxyz để không bao giờ nhầm tay',
          bodyHtml: `
            <p><b>Bước 1 (Gắn hệ trục tọa độ thuận):</b> Chọn trục <code>Ox</code> sang phải, <code>Oy</code> thẳng đứng lên trên, <code>Oz</code> hướng từ trang giấy ra phía người đọc. Khi đó từ trường đi vào trang giấy là <code>B<sub>z</sub> = −0.50 T</code>, dòng điện đi sang trái có véc-tơ chiều dài <code>ℓ<sub>x</sub> = −0.40 m</code>.</p>
            <p><b>Bước 2 (Thành phần lực từ theo <code>Oy</code>):</b> Theo hệ thức <code>F<sub>y</sub> = I(ℓ<sub>z</sub>B<sub>x</sub> − ℓ<sub>x</sub>B<sub>z</sub>) = 1.2 × [0 − (−0.40)(−0.50)] = −0.24 N</code> (dấu âm dọc <code>Oy</code> khẳng định 100% lực từ hướng xuống dưới!). Tổng lực căng hướng lên: <code>0.48 + 0.24 = 0.72 N = 720 mN</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Tổng lực căng của hai sợi dây treo tác dụng lên thanh đồng là <code>720 mN</code> (mỗi dây chịu <code>360 mN</code>).',
      answerCalcHtml: '<code>P = 480 mN</code>, <code>F<sub>t</sub> = 0.50 × 1.2 × 0.40 = 0.24 N = 240 mN</code> (hướng xuống) ⇒ <code>F<sub>căng</sub> = 480 + 240 = 720 mN</code>.',
      answerVerifyHtml: 'Nếu đảo chiều dòng điện chạy từ trái sang phải (và tăng dòng lên <code>2.4 A</code>), lực từ sẽ đảo chiều hướng lên bằng <code>480 mN = P</code> làm lực căng hai dây giảm vừa khít về <code>0</code>!',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p>Hai lỗi kinh điển: (1) Dùng nhầm <b>bàn tay phải</b> hoặc úp sấp lòng bàn tay trái xuống mặt bàn (khiến đường sức từ <code>⊗</code> đâm vào mu bàn tay thay vì lòng bàn tay!), dẫn đến kết luận ngược lực từ hướng lên và trừ <code>480 − 240 = 240 mN</code>!; (2) Quên đổi <code>0.72 N → 720 mN</code> hoặc quên đổi <code>40 cm → 0.40 m</code>.</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Thiết bị trong bài toán này chính là <b>Cân dòng điện Ampere (Current Balance)</b> — dụng cụ chuẩn trong phòng thí nghiệm dùng để đo cảm ứng từ <code>B</code> của nam châm thông qua phép cân lực cơ học chính xác!</p>
      `,

      exam2: {
        title: 'Thanh Dẫn Trượt Đều Trên Hai Ray Ngang Trong Từ Trường & Bảo Toàn Công Suất Lenz',
        exam: 'SJPO Singapore & Đề Bồi Dưỡng Vào 10 Chuyên Lý',
        twistSummary: 'Liên kết khép kín Cảm ứng điện từ → Định luật Ohm → Lực cản từ Lenz → Định luật bảo toàn năng lượng (Công suất cơ học biến hoàn toàn thành nhiệt Joule).',
        answerUnit: 'N',
        answerTolerance: { value: 4, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập lực kéo ngang F cần tác dụng (N)...',
        acceptedAnswers: ['4'],
        statementHtml: `
          <p>Hai thanh ray kim loại thẳng dài, song song, nhẵn và có điện trở không đáng kể được đặt cố định trên mặt phẳng nằm ngang, cách nhau một khoảng <code>ℓ = 50 cm</code>; hai đầu bên trái của hai ray được nối khép kín qua một điện trở cố định <code>R = 0.3 Ω</code>. Toàn bộ hệ đặt trong từ trường đều có độ lớn cảm ứng từ <code>B = 1.0 T</code> có đường sức từ hướng thẳng đứng từ trên xuống dưới.</p>
          <p>Một thanh kim loại thẳng <code>MN</code> có điện trở <code>r = 0.2 Ω</code> đặt vuông góc lên hai ray (luôn tiếp xúc điện hoàn hảo với hai ray). Biết rằng khi thanh dẫn dài <code>ℓ</code> chuyển động cắt vuông góc các đường sức từ <code>B</code> với tốc độ <code>v</code> thì giữa hai đầu thanh xuất hiện hiệu điện thế cảm ứng <code>e = B ℓ v</code>.</p>
          <p>Tính độ lớn lực kéo ngang không đổi <code>F</code> (vuông góc với thanh <code>MN</code>) cần tác dụng để kéo thanh <code>MN</code> trượt thẳng đều sang phải với tốc độ <code>v = 8.0 m/s</code> (theo đơn vị N).</p>
        `,
        hints: [
          'Đổi ℓ = 50 cm = 0.50 m rồi tính hiệu điện thế cảm ứng e = B ℓ v xuất hiện trên thanh MN.',
          'Thanh MN đóng vai trò nguồn điện có điện trở trong r = 0.2 Ω mắc nối tiếp với điện trở ngoài R = 0.3 Ω tạo thành mạch kín. Hãy tính dòng điện cảm ứng <sub></sub> = e ÷ (R + r).',
          'Theo quy tắc Lenz, dòng điện cảm ứng sinh ra lực từ <sub></sub> = B <sub></sub> ℓ ngược chiều chuyển động cản lại thanh MN; để thanh trượt thẳng đều thì F = <sub></sub> (hoặc dùng bảo toàn công suất F × v = <sub></sub>²(R + r)).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Đây là mô hình thu nhỏ nguyên bản nhất của một <b>máy phát điện tuyến tính</b>! Vì sao phải tốn lực kéo <code>F</code> dù hai ray hoàn toàn nhẵn không ma sát cơ học? Theo <b>Quy tắc Lenz</b>, dòng điện cảm ứng chạy qua thanh trong từ trường sẽ chịu lực từ đóng vai trò "phanh từ" ngược chiều vận tốc; công của lực kéo cơ học <code>F × v</code> chính là nguồn năng lượng duy nhất biến thành nhiệt lượng Joule–Lenz <code>I<sub>c</sub>²(R + r)</code> tỏa ra trên mạch điện!</p>
          <ol>
            <li><b>Tính hiệu điện thế cảm ứng và dòng cảm ứng:</b> <code>e = B ℓ v</code> ⇒ <code>I<sub>c</sub> = e ÷ (R + r)</code>.</li>
            <li><b>Cân bằng lực (hoặc cân bằng công suất):</b> <code>F = B I<sub>c</sub> ℓ = B² ℓ² v ÷ (R + r)</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính hiệu điện thế và cường độ dòng điện cảm ứng):</b> Với <code>ℓ = 0.50 m</code>, khi thanh trượt với tốc độ <code>v = 8.0 m/s</code>:</p>
          <div class="math-block">e = B ℓ v = 1.0 × 0.50 × 8.0 = 4.0 V</div>
          <p>Tổng điện trở của vòng mạch kín là <code>R<sub>tp</sub> = R + r = 0.3 + 0.2 = 0.5 Ω</code>, nên dòng điện cảm ứng chạy trong mạch là:</p>
          <div class="math-block">I<sub>c</sub> = ${F('e', 'R + r')} = ${F('4.0', '0.5')} = 8.0 A</div>
          <p><b>Bước 2 (Tính lực từ cảm ứng và lực kéo <code>F</code>):</b> Theo định luật Lenz, dòng điện cảm ứng chịu lực từ Ampere hướng sang trái (ngược chiều vận tốc <code>v</code>) có độ lớn <code>F<sub>t</sub> = B I<sub>c</sub> ℓ</code>. Để thanh trượt thẳng đều sang phải, lực kéo phải cân bằng với lực cản từ:</p>
          <div class="math-block">F = F<sub>t</sub> = B I<sub>c</sub> ℓ = 1.0 × 8.0 × 0.50 = 4 N</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Định luật bảo toàn và chuyển hóa năng lượng):</b> Thanh chuyển động đều trên ray nhẵn nên động năng không đổi; toàn bộ công suất cơ học của ngoại lực kéo <code>P<sub>cơ</sub> = F × v</code> chuyển hóa 100% thành tổng công suất tỏa nhiệt Joule–Lenz trên toàn mạch kín: <code>P<sub>nhiệt</sub> = I<sub>c</sub>²(R + r) = 8.0² × (0.3 + 0.2) = 64 × 0.5 = 32 W</code>. Suy ra <code>F = P<sub>nhiệt</sub> ÷ v = 32 ÷ 8.0 = 4 N</code>!</p>
        `,
        finalAnswerHtml: 'Độ lớn lực kéo ngang cần tác dụng là <code>F = 4 N</code> (công suất phát điện <code>32 W</code>).',
        answerCalcHtml: '<code>e = 4.0 V</code> ⇒ <code>I<sub>c</sub> = 4.0 ÷ 0.5 = 8.0 A</code> ⇒ <code>F = 1.0 × 8.0 × 0.50 = 4 N</code>.',
        answerVerifyHtml: 'Kiểm chứng công thức tổng quát <code>F = B²ℓ²v ÷ (R + r) = (1.0² × 0.5² × 8.0) ÷ 0.5 = 2.0 ÷ 0.5 = 4 N</code>; thứ nguyên và bảo toàn năng lượng khớp tuyệt đối.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Bỏ quên điện trở nội r = 0.2 Ω của chính thanh trượt MN</div>
          <p>Nếu chỉ chia <code>I<sub>c</sub> = e ÷ R = 4.0 ÷ 0.3</code> mà bỏ quên điện trở <code>r = 0.2 Ω</code> của bản thân thanh dẫn <code>MN</code>, hoặc tưởng ray nhẵn không ma sát thì kéo đều không cần lực (<code>F = 0</code> — vi phạm bảo toàn năng lượng vì mạch đang nóng lên!) đều sai ngay!</p>
        `
      },

      exam3: {
        title: 'Máy Biến Thế Tăng Thế Giảm Công Suất Hao Phí Trên Đường Dây Truyền Tải Điện Đi Xa',
        exam: 'Đề Thi HSG Vật Lí 9 Cấp Tỉnh & IJSO',
        twistSummary: 'Vận dụng quy luật hao phí tỉ lệ nghịch với bình phương điện áp (ΔP ~ 1/U²) để xác định tỉ số vòng dây cuộn thứ cấp máy biến thế.',
        answerUnit: 'vòng',
        answerTolerance: { value: 4000, relTol: 0.005, absTol: 1 },
        answerPlaceholder: 'Nhập số vòng dây N₂ của cuộn thứ cấp...',
        acceptedAnswers: ['4000'],
        statementHtml: `
          <p>Một nhà máy thủy điện nhỏ truyền một công suất điện xoay chiều không đổi <code>P = 110 kW</code> đi xa tới khu dân cư bằng đường dây tải điện hai dây có tổng điện trở <code>R<sub>d</sub> = 20 Ω</code> (coi cường độ dòng điện hiệu dụng thỏa mãn <code>P = U × I</code>).</p>
          <p>Khi truyền trực tiếp ở hiệu điện thế <code>U₁ = 2.2 kV</code>, công suất tỏa nhiệt hao phí trên đường dây quá lớn. Để giảm công suất hao phí trên đường dây xuống chỉ còn đúng <code>ΔP₂ = 500 W</code> (vẫn giữ nguyên công suất phát <code>P = 110 kW</code> tại đầu đường dây), người ta lắp tại đầu đường dây một máy biến thế tăng thế lý tưởng có cuộn sơ cấp gồm <code>N₁ = 400 vòng</code> dây (đặt vào điện áp <code>U₁ = 2.2 kV</code>).</p>
          <p>Tính số vòng dây <code>N₂</code> của cuộn thứ cấp máy biến thế đó (theo đơn vị vòng).</p>
        `,
        hints: [
          'Đổi đồng nhất đơn vị trước khi tính: P = 110 kW = 110000 W, U₁ = 2.2 kV = 2200 V.',
          'Tính công suất hao phí ban đầu ΔP₁ = <sub></sub> × (P ÷ U₁)² (hoặc tìm trực tiếp hiệu điện thế mới U₂ từ công thức ΔP₂ = <sub></sub> × I₂² = 500 W ⇒ tìm dòng I₂ rồi suy ra U₂ = P ÷ I₂!).',
          'Áp dụng công thức máy biến thế lý tưởng: N₂ ÷ N₁ = U₂ ÷ U₁.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Sai lầm lớn nhất khi học truyền tải điện năng là áp dụng bừa <code>ΔP = U² ÷ R<sub>d</sub></code>! Hiệu điện thế <code>U</code> ở đầu đường dây là điện áp giữa <i>hai dây pha truyền tới nơi tiêu thụ</i> chứ KHÔNG phải hiệu điện thế rơi trên điện trở đường dây (<code>ΔU = I R<sub>d</sub> ≪ U</code>)! Do đó công suất hao phí bắt buộc phải tính từ dòng điện: <code>ΔP = I² R<sub>d</sub> = R<sub>d</sub> P² ÷ U²</code>!</p>
          <ol>
            <li><b>Từ <code>ΔP₂ = I₂² R<sub>d</sub> = 500 W</code>:</b> Tìm dòng điện truyền tải cho phép <code>I₂</code> ⇒ điện áp thứ cấp <code>U₂ = P ÷ I₂</code>.</li>
            <li><b>Tỉ số máy biến thế:</b> <code>N₂ = N₁ × (U₂ ÷ U₁)</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính cường độ dòng điện trên đường dây ứng với mức hao phí cho phép <code>ΔP₂ = 500 W</code>):</b> Từ công thức <code>ΔP₂ = I₂² R<sub>d</sub></code>:</p>
          <div class="math-block">I₂ = √(${F('ΔP₂', 'R<sub>d</sub>')}) = √(${F('500', '20')}) = √25 = 5 A</div>
          <p><b>Bước 2 (Tính hiệu điện thế ở hai đầu cuộn thứ cấp <code>U₂</code>):</b> Máy biến thế lý tưởng bảo toàn công suất đầu phát <code>P = 110 kW = 110000 W</code>:</p>
          <div class="math-block">U₂ = ${F('P', 'I₂')} = ${F('110000', '5')} = 22000 V = 22 kV</div>
          <p><b>Bước 3 (Tính số vòng dây cuộn thứ cấp <code>N₂</code>):</b></p>
          <div class="math-block">${F('N₂', 'N₁')} = ${F('U₂', 'U₁')} ⇒ N₂ = 400 × ${F('22 kV', '2.2 kV')} = 400 × 10 = 4000 vòng</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Dùng tỉ số bình phương điện áp):</b> Ban đầu dòng điện là <code>I₁ = 110000 ÷ 2200 = 50 A</code>, gây hao phí <code>ΔP₁ = 50² × 20 = 50000 W</code>! Để giảm hao phí từ <code>50000 W</code> xuống <code>500 W</code> (giảm đi <code>100 lần</code>), vì <code>ΔP ~ 1 ÷ U²</code> nên điện áp đầu đường dây phải tăng lên <code>√100 = 10 lần</code> ⇒ <code>N₂ = 10 N₁ = 4000 vòng</code>!</p>
        `,
        finalAnswerHtml: 'Cuộn thứ cấp của máy biến thế cần có <code>N₂ = 4000 vòng</code> dây (tăng điện áp lên <code>22 kV</code>).',
        answerCalcHtml: '<code>I₂ = √(500 ÷ 20) = 5 A</code> ⇒ <code>U₂ = 110000 ÷ 5 = 22000 V</code> ⇒ <code>N₂ = 400 × (22000 ÷ 2200) = 4000 vòng</code>.',
        answerVerifyHtml: 'Kiểm tra ngược: <code>N₂ ÷ N₁ = 4000 ÷ 400 = 10</code> ⇒ <code>U₂ = 22 kV</code> ⇒ <code>I₂ = 110 kW ÷ 22 kV = 5 A</code> ⇒ <code>ΔP₂ = 5² × 20 = 500 W</code> (hiệu suất truyền tải tăng từ <code>54.5%</code> vọt lên <code>99.55%</code>!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên khai căn bậc hai (nhân 100 ra 40000 vòng!)</div>
          <p>Thấy công suất hao phí cần giảm <code>100 lần</code> (từ <code>50 kW</code> xuống <code>0.5 kW</code>), học sinh rất dễ kết luận phải tăng điện áp <code>100 lần</code> ⇒ <code>N₂ = 40000 vòng</code>! Hãy khắc sâu: hao phí tỉ lệ nghịch với <b>bình phương</b> hiệu điện thế (<code>ΔP ~ 1/U²</code>), nên giảm hao phí 100 lần chỉ cần tăng thế <code>10 lần</code>!</p>
        `
      },

      exam4: {
        title: 'Thả Rơi Nam Châm Hướng Vào Vòng Dây Đồng Đặt Trên Cân Điện Tử (Định Luật Lenz & Newton III)',
        exam: 'British Physics Olympiad, IJSO & All-Russian Grade 9',
        twistSummary: 'Kết hợp định luật cảm ứng Lenz (chống lại nguyên nhân biến thiên từ thông) với cặp lực – phản lực Định luật III Newton không tiếp xúc qua trường điện từ!',
        answerUnit: 'mN',
        answerTolerance: { value: 780, relTol: 0.005, absTol: 0.5 },
        answerPlaceholder: 'Nhập số chỉ lực nén trên mặt cân (mN)...',
        acceptedAnswers: ['780'],
        statementHtml: `
          <p>Một vòng dây đồng cứng khép kín có khối lượng <code>m<sub>v</sub> = 60 g</code> được đặt nằm ngang trên mặt đĩa của một chiếc cân điện tử nhạy (hiển thị giá trị lực ép theo đơn vị mili-Niutơn <code>mN</code>; lấy <code>g = 10 m/s²</code> nên khi đứng một mình cân chỉ <code>600 mN</code>).</p>
          <p>Từ phía trên thẳng đứng theo trục tâm của vòng dây, người ta thả rơi một thanh nam châm thẳng có khối lượng <code>m<sub>nc</sub> = 50 g</code> rơi hướng xuống tâm vòng dây. Tại thời điểm khảo sát (khi nam châm đang đi xuống tiến lại gần mặt trên vòng dây và chưa chạm vòng dây), gia tốc rơi thẳng đứng xuống dưới của thanh nam châm đo được là <code>a = 6.4 m/s²</code> (bỏ qua sức cản không khí và từ trường Trái Đất).</p>
          <p>Tính số chỉ của cân điện tử đỡ vòng dây ngay tại thời điểm đó (theo đơn vị mN).</p>
        `,
        hints: [
          'Vì sao thanh nam châm rơi xuống với gia tốc a = 6.4 m/s² nhỏ hơn gia tốc rơi tự do g = 10 m/s²? Vì dòng điện cảm ứng trong vòng dây đồng đã tác dụng lên nam châm một LỰC ĐẨY TỪ <sub></sub> hướng thẳng đứng LÊN TRÊN (theo đúng Quy tắc Lenz chống lại sự tiến lại gần)!',
          'Áp dụng phương trình động lực học cho thanh nam châm <sub></sub> g − <sub></sub> = <sub></sub> a để tính chính xác độ lớn lực từ <sub></sub> (theo N rồi đổi ra mN).',
          'Theo Định luật III Newton, nếu vòng dây đẩy nam châm hướng LÊN với lực <sub></sub> thì nam châm cũng đẩy vòng dây hướng XUỐNG mặt cân một lực đúng bằng <sub></sub>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Trường điện từ tuân theo tuyệt đối <b>Định luật III Newton</b> (cho quá trình chuẩn tĩnh): thanh nam châm và vòng dây đồng tương tác đẩy nhau từ xa không cần chạm cơ học! Khi nam châm lao xuống làm từ thông qua vòng dây tăng, quy tắc Lenz sinh ra dòng điện cảm ứng biến vòng dây thành một nam châm điện cùng cực đối diện để <b>đẩy hãm nam châm lại</b>, đồng thời chính vòng dây bị nam châm <b>ép mạnh thêm xuống mặt bàn cân</b>!</p>
          <ol>
            <li><b>Tìm lực từ vòng dây hãm nam châm:</b> <code>F<sub>t</sub> = m<sub>nc</sub>(g − a)</code> (hướng lên trên).</li>
            <li><b>Phản lực từ đè lên vòng dây:</b> <code>F'<sub>t</sub> = F<sub>t</sub></code> (hướng xuống dưới) ⇒ <code>N<sub>cân</sub> = m<sub>v</sub>g + F<sub>t</sub></code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác định lực từ tác dụng lên thanh nam châm đang rơi):</b> Theo định luật Lenz, dòng điện cảm ứng trong vòng dây chống lại sự tăng từ thông khi nam châm tiến lại gần, nên vòng dây tác dụng lên nam châm một lực từ <code>F<sub>t</sub></code> hướng thẳng đứng lên trên. Với <code>m<sub>nc</sub> = 0.050 kg</code> rơi xuống ở gia tốc <code>a = 6.4 m/s²</code>:</p>
          <div class="math-block">m<sub>nc</sub>g − F<sub>t</sub> = m<sub>nc</sub>a ⇒ F<sub>t</sub> = m<sub>nc</sub>(g − a) = 0.050 × (10 − 6.4) = 0.18 N = 180 mN</div>
          <p><b>Bước 2 (Áp dụng Định luật III Newton cho tương tác từ):</b> Nam châm tác dụng ngược lại lên vòng dây đồng một lực từ <code>F'<sub>t</sub></code> có cùng độ lớn <code>180 mN</code> và ngược chiều, tức <b>hướng thẳng đứng xuống dưới</b>.</p>
          <p><b>Bước 3 (Tính áp lực vòng dây nén lên đĩa cân):</b> Vòng dây nằm yên trên đĩa cân, chịu trọng lực <code>P<sub>v</sub> = m<sub>v</sub>g = 0.060 × 10 = 0.60 N = 600 mN</code> và lực đẩy từ <code>F'<sub>t</sub> = 180 mN</code> cùng hướng xuống:</p>
          <div class="math-block">N = P<sub>v</sub> + F'<sub>t</sub> = 600 + 180 = 780 mN</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Định lý biến thiên động lượng / Khối tâm hệ <code>{Vòng dây + Nam châm}</code>):</b> Xét chung cả hệ gồm vòng dây (<code>a<sub>v</sub> = 0</code>) và nam châm (<code>a = 6.4 m/s²</code> hướng xuống). Tổng ngoại lực thẳng đứng tác dụng lên hệ là tổng trọng lực <code>(m<sub>v</sub> + m<sub>nc</sub>)g</code> hướng xuống trừ phản lực mặt cân <code>N</code> hướng lên: <code>(m<sub>v</sub> + m<sub>nc</sub>)g − N = m<sub>v</sub>(0) + m<sub>nc</sub>a ⇒ N = m<sub>v</sub>g + m<sub>nc</sub>(g − a) = 600 + 50 × 3.6 = 780 mN</code>!</p>
        `,
        finalAnswerHtml: 'Số chỉ của cân điện tử ngay tại thời điểm đó là <code>780 mN</code> (tăng thêm <code>180 mN</code> so với khi chưa thả nam châm).',
        answerCalcHtml: '<code>F<sub>t</sub> = 0.050 × (10 − 6.4) = 0.18 N = 180 mN</code> ⇒ <code>N = 600 + 180 = 780 mN</code>.',
        answerVerifyHtml: 'Kiểm tra hai giới hạn đặc biệt: nếu vòng dây bị cắt hở mạch (không có dòng cảm ứng) thì <code>a = g = 10 m/s² ⇒ N = 600 mN</code>; nếu vòng dây siêu dẫn giữ nam châm lơ lửng đứng yên (<code>a = 0</code>) thì cân phải gánh trọn cả hai vật <code>600 + 500 = 1100 mN</code>! Giá trị <code>780 mN</code> nằm chính xác giữa hai giới hạn.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Bất ngờ cả khi nam châm đã chui qua xuống dưới vòng dây!</div>
          <p>Thú vị hơn nữa: ngay cả khi nam châm đã lọt qua tâm vòng dây và đang rơi <i>ra xa ở phía dưới</i> với <code>a = 6.4 m/s²</code>, quy tắc Lenz lúc đó lại <b>hút giữ nam châm hướng lên</b> ⇒ nam châm lại <b>kéo vòng dây hướng xuống</b>, nên cân VẪN chỉ <code>780 mN &gt; 600 mN</code> chứ không bao giờ giảm xuống <code>600 − 180 = 420 mN</code>!</p>
        `
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 206 — HỘP ĐEN ĐIỆN TRỞ & SAI SỐ MẮC VÔN–AMPE KẾ
       ====================================================================== */
    {
      id: 206,
      grade: 2,
      domain: 'exp',
      curriculumRank: 6,
      traditions: ['vn', 'ru_eu'],
      topic: 'Chuyên đề 206: Thực nghiệm sai số mắc Vôn–Ampe kế, Giải mã hộp đen & Đường đặc tuyến V–A',
      shortTitle: 'Hộp Đen Điện Trở & Sai Số Mắc Vôn–Ampe Kế',
      title: 'Khử Sai Số Hệ Thống Trong Sơ Đồ Mắc Ampe Kế Đo Trong (Long Shunt)',
      exam: 'Đề Thi Thực Nghiệm Vào 10 Chuyên Lý & British Physics Olympiad',
      stars: 3,
      vizId: 'phys_206_blackbox',
      vizTitle: 'Phòng Thực Nghiệm Mạch Đo Vôn–Ampe, Hộp Đen 3 Chốt & Đặc Tuyến V–A',
      vizGuideHtml: 'Chuyển đổi giữa hai sơ đồ mắc Vôn–Ampe kế (đo trong / đo ngoài) và kéo giá trị <code>R<sub>x</sub></code> để quan sát độ lệch sai số hệ thống do điện trở nội của dụng cụ đo gây ra.',
      answerUnit: 'Ω',
      answerTolerance: { value: 1160, relTol: 0.005, absTol: 0.5 },
      answerPlaceholder: 'Nhập giá trị thật của điện trở Rₓ (Ω)...',
      acceptedAnswers: ['1160'],
      statementHtml: `
        <p>Để xác định chính xác giá trị thật của một điện trở mẫu <code>R<sub>x</sub></code> cỡ lớn bằng dụng cụ đo thực tế (không lý tưởng), học sinh lắp mạch theo sơ đồ <b>ampe kế mắc trong</b>: điện trở <code>R<sub>x</sub></code> mắc nối tiếp trực tiếp với ampe kế tạo thành một nhánh, còn vôn kế được mắc song song bao ngoài toàn bộ nhánh nối tiếp <code>{R<sub>x</sub> + Ampe kế}</code> đó.</p>
        <p>Khi cấp điện ổn định cho mạch đo, vôn kế chỉ <code>U<sub>V</sub> = 18.0 V</code> và ampe kế chỉ <code>I<sub>A</sub> = 15.0 mA</code>. Trên nhãn thông số kỹ thuật của dụng cụ ghi rõ điện trở nội của ampe kế là <code>R<sub>A</sub> = 40 Ω</code> (vôn kế có điện trở nội <code>R<sub>V</sub></code> lớn hữu hạn nhưng không ghi giá trị).</p>
        <p>Tính giá trị thật của điện trở <code>R<sub>x</sub></code> (theo đơn vị Ω).</p>
      `,
      hints: [
        'Vẽ sơ đồ mạch thật cẩn thận: dòng rẽ qua vôn kế <sub></sub> chảy ở nhánh ngoài cùng nên KHÔNG đi qua ampe kế! Dòng điện đi qua <sub></sub> có bằng đúng số chỉ <sub></sub> của ampe kế không?',
        'Vì <sub></sub> mắc nối tiếp trực tiếp với ampe kế nên dòng qua <sub></sub> bằng chính xác <sub></sub> = 15.0 mA = 0.015 A (hoàn toàn không phụ thuộc vào <sub></sub>!).',
        'Ngược lại, vôn kế đo tổng hiệu điện thế trên cả <sub></sub> lẫn <sub></sub>: <sub></sub> = <sub></sub> × (<sub></sub> + <sub></sub>). Từ đó giải tìm giá trị thật <sub></sub>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Không có sơ đồ Vôn–Ampe đơn nào đo được đồng thời đúng cả <code>U<sub>x</sub></code> lẫn <code>I<sub>x</sub></code> bằng dụng cụ thực! Khi mắc <b>ampe kế trong</b>: ampe kế đo <i>đúng tuyệt đối</i> dòng điện <code>I<sub>x</sub> = I<sub>A</sub></code> (nhờ đó ta không hề cần biết <code>R<sub>V</sub></code>!), nhưng vôn kế lại bị đo thừa sụt áp trên ampe kế (<code>U<sub>V</sub> = U<sub>x</sub> + U<sub>A</sub></code>). Vì đã biết chính xác <code>R<sub>A</sub> = 40 Ω</code>, ta khử sạch 100% sai số hệ thống bằng phép trừ!</p>
        <ol>
          <li><b>Tính tổng điện trở nhánh trong từ hai số chỉ:</b> <code>R<sub>đo</sub> = U<sub>V</sub> ÷ I<sub>A</sub> = R<sub>x</sub> + R<sub>A</sub></code>.</li>
          <li><b>Hiệu chỉnh sai số hệ thống:</b> <code>R<sub>x</sub> = (U<sub>V</sub> ÷ I<sub>A</sub>) − R<sub>A</sub></code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Định luật Ohm cho nhánh nối tiếp ★',
          title: 'Trừ trực tiếp điện trở nội <sub></sub> khỏi thương số <sub></sub> / <sub></sub>',
          bodyHtml: `
            <p><b>Bước 1 (Phân tích dòng điện và hiệu điện thế trên sơ đồ mắc trong):</b> Đổi <code>I<sub>A</sub> = 15.0 mA = 0.015 A</code>. Vì <code>R<sub>x</sub></code> nối tiếp trực tiếp với ampe kế nên cường độ dòng điện qua <code>R<sub>x</sub></code> đúng bằng <code>I<sub>x</sub> = I<sub>A</sub> = 0.015 A</code> (dòng rẽ qua vôn kế nằm ở nhánh song song bên ngoài nên giá trị <code>R<sub>V</sub></code> không ảnh hưởng tới phép tính).</p>
            <p><b>Bước 2 (Tính tổng trở nhánh <code>{R<sub>x</sub> nt R<sub>A</sub>}</code>):</b> Hai đầu vôn kế mắc vào hai đầu nhánh nối tiếp nên:</p>
            <div class="math-block">R<sub>x</sub> + R<sub>A</sub> = ${F('U<sub>V</sub>', 'I<sub>A</sub>')} = ${F('18.0', '0.015')} = 1200 Ω</div>
            <p><b>Bước 3 (Khử điện trở nội của ampe kế):</b></p>
            <div class="math-block">R<sub>x</sub> = 1200 − R<sub>A</sub> = 1200 − 40 = 1160 Ω</div>
          `
        },
        {
          tab: 'Cách 2: Trừ sụt áp trên ampe kế trên ampe kế',
          title: 'Tìm hiệu điện thế thực <sub></sub> đặt riêng lên hai đầu điện trở mẫu',
          bodyHtml: `
            <p><b>Bước 1 (Tính độ sụt thế gây sai số trên ampe kế):</b> Khi dòng <code>I<sub>A</sub> = 0.015 A</code> chạy qua điện trở nội <code>R<sub>A</sub> = 40 Ω</code>, hiệu điện thế rơi trên ampe kế là <code>U<sub>A</sub> = I<sub>A</sub> × R<sub>A</sub> = 0.015 × 40 = 0.6 V</code>.</p>
            <p><b>Bước 2 (Tính hiệu điện thế thật và điện trở thật):</b> Hiệu điện thế thực sự đặt lên hai đầu <code>R<sub>x</sub></code> là <code>U<sub>x</sub> = U<sub>V</sub> − U<sub>A</sub> = 18.0 − 0.6 = 17.4 V</code>. Suy ra <code>R<sub>x</sub> = U<sub>x</sub> ÷ I<sub>A</sub> = 17.4 ÷ 0.015 = 1160 Ω</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Giá trị thật của điện trở cần đo là <code>R<sub>x</sub> = 1160 Ω</code>.',
      answerCalcHtml: '<code>R<sub>x</sub> = (18.0 ÷ 0.015) − 40 = 1200 − 40 = 1160 Ω</code>.',
      answerVerifyHtml: 'Kiểm tra ngược: dòng <code>15.0 mA</code> qua <code>1160 Ω + 40 Ω = 1200 Ω</code> tạo hiệu điện thế <code>0.015 × 1200 = 18.0 V</code> trên vôn kế; nếu không hiệu chỉnh sẽ mắc sai số hệ thống dương <code>+40 ÷ 1160 ≈ +3.45%</code>.',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p>Hai lỗi phổ biến: (1) Thói quen chia thẳng <code>U ÷ I = 18.0 ÷ 0.015 = 1200 Ω</code> mà quên trừ điện trở nội <code>R<sub>A</sub> = 40 Ω</code>; (2) Quên đổi mili-Ampe (<code>15.0 mA = 0.015 A</code>), dẫn đến chia <code>18 ÷ 15 = 1.2 Ω</code> nhỏ hơn cả <code>R<sub>A</sub></code>!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Quy tắc vàng chọn sơ đồ thực nghiệm khi không biết chính xác <code>R<sub>A</sub>, R<sub>V</sub></code>: nếu <code>R<sub>x</sub> &gt; √(R<sub>A</sub>R<sub>V</sub>)</code> (điện trở lớn) thì chọn <b>ampe kế mắc trong</b>; nếu <code>R<sub>x</sub> &lt; √(R<sub>A</sub>R<sub>V</sub>)</code> (điện trở nhỏ) thì chọn <b>vôn kế mắc trong</b> để sai số tỉ đối nhỏ nhất!</p>
      `,

      exam2: {
        title: 'Khử Sai Số Dòng Rẽ Trong Sơ Đồ Vôn Kế Mắc Trong (Short Shunt)',
        exam: 'HSG Vật Lí 9 Thực Hành & All-Russian Experimental Olympiad',
        twistSummary: 'Sơ đồ đối ngẫu với Bài 1: vôn kế đo đúng <sub></sub> (bất chấp <sub></sub> = 2.5 Ω gây nhiễu!), nhưng ampe kế lại đo gộp cả dòng rẽ qua vôn kế <sub></sub> = <sub></sub> / <sub></sub>.',
        answerUnit: 'Ω',
        answerTolerance: { value: 300, relTol: 0.005, absTol: 0.5 },
        answerPlaceholder: 'Nhập giá trị thật của điện trở Rₓ (Ω)...',
        acceptedAnswers: ['300'],
        statementHtml: `
          <p>Trong một phép đo khác, học sinh lắp mạch theo sơ đồ <b>vôn kế mắc trong</b>: vôn kế được mắc song song trực tiếp vào hai đầu điện trở cần đo <code>R<sub>x</sub></code>, còn ampe kế được mắc nối tiếp ở mạch chính bên ngoài cụm song song <code>{R<sub>x</sub> ∥ Vôn kế}</code>.</p>
          <p>Khi mạch hoạt động ổn định, vôn kế chỉ <code>U<sub>V</sub> = 12.0 V</code> và ampe kế chỉ <code>I<sub>A</sub> = 50.0 mA</code>. Biết điện trở nội của vôn kế là <code>R<sub>V</sub> = 1200 Ω</code> và điện trở nội của ampe kế là <code>R<sub>A</sub> = 2.5 Ω</code>.</p>
          <p>Tính giá trị thật của điện trở <code>R<sub>x</sub></code> (theo đơn vị Ω).</p>
        `,
        hints: [
          'Nhìn kỹ vị trí của ampe kế (<sub></sub> = 2.5 Ω): nó nằm BÊN NGOÀI cụm song song {<sub></sub> ∥ V}, trong khi vôn kế kẹp trực tiếp vào hai đầu <sub></sub>! Vậy <sub></sub> = 2.5 Ω có ảnh hưởng gì đến hiệu điện thế <sub></sub> = <sub></sub> = 12.0 V không?',
          'Không hề ảnh hưởng! <sub></sub> = 2.5 Ω là thông tin nhiễu kiểm tra bản lĩnh đọc mạch! Ngược lại, dòng <sub></sub> = 50.0 mA đi qua ampe kế đã bị rẽ làm hai nhánh: một phần <sub></sub> đi qua vôn kế và phần còn lại <sub></sub> đi qua <sub></sub>!',
          'Tính dòng rẽ qua vôn kế <sub></sub> = <sub></sub> ÷ <sub></sub> suy ra dòng thật qua điện trở <sub></sub> = <sub></sub> − <sub></sub> rồi lấy <sub></sub> = <sub></sub> ÷ <sub></sub>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Sơ đồ <b>vôn kế mắc trong</b> là hình ảnh đối ngẫu hoàn hảo của Bài 1: vôn kế đo <i>đúng tuyệt đối</i> hiệu điện thế <code>U<sub>x</sub> = U<sub>V</sub></code> (nên <code>R<sub>A</sub> = 2.5 Ω</code> dù bằng bao nhiêu cũng vô hại!), nhưng ampe kế lại đo thừa dòng rẽ <code>I<sub>V</sub></code> chảy qua chính chiếc vôn kế (<code>I<sub>A</sub> = I<sub>x</sub> + I<sub>V</sub></code>) khiến giá trị thô <code>U<sub>V</sub> ÷ I<sub>A</sub></code> luôn <i>nhỏ hơn</i> giá trị thật!</p>
          <ol>
            <li><b>Tính dòng rẽ qua vôn kế:</b> <code>I<sub>V</sub> = U<sub>V</sub> ÷ R<sub>V</sub></code>.</li>
            <li><b>Khử dòng rẽ tìm dòng thật:</b> <code>I<sub>x</sub> = I<sub>A</sub> − I<sub>V</sub></code> ⇒ <code>R<sub>x</sub> = U<sub>V</sub> ÷ I<sub>x</sub></code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác định hiệu điện thế thật và dòng rẽ qua vôn kế):</b> Vì vôn kế mắc song song trực tiếp với <code>R<sub>x</sub></code> nên hiệu điện thế thật trên <code>R<sub>x</sub></code> là <code>U<sub>x</sub> = U<sub>V</sub> = 12.0 V</code> (điện trở <code>R<sub>A</sub> = 2.5 Ω</code> nằm ngoài nút đo nên không gây sai số vào <code>U<sub>V</sub></code>). Dòng điện rẽ qua bản thân vôn kế là:</p>
          <div class="math-block">I<sub>V</sub> = ${F('U<sub>V</sub>', 'R<sub>V</sub>')} = ${F('12.0', '1200')} = 0.010 A = 10.0 mA</div>
          <p><b>Bước 2 (Tính cường độ dòng điện thật chạy qua <code>R<sub>x</sub></code>):</b> Theo định luật nút dòng điện:</p>
          <div class="math-block">I<sub>x</sub> = I<sub>A</sub> − I<sub>V</sub> = 50.0 − 10.0 = 40.0 mA = 0.040 A</div>
          <p><b>Bước 3 (Tính giá trị thật của điện trở <code>R<sub>x</sub></code>):</b></p>
          <div class="math-block">R<sub>x</sub> = ${F('U<sub>V</sub>', 'I<sub>x</sub>')} = ${F('12.0', '0.040')} = 300 Ω</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Giải qua công thức điện trở tương đương cụm song song):</b> Thương số đo thô <code>R<sub>đo</sub> = U<sub>V</sub> ÷ I<sub>A</sub> = 12.0 ÷ 0.050 = 240 Ω</code> chính là điện trở tương đương của cụm song song <code>R<sub>x</sub> ∥ R<sub>V</sub></code>! Do đó <code>1/240 = 1/R<sub>x</sub> + 1/1200 ⇒ 1/R<sub>x</sub> = (5 − 1) ÷ 1200 = 4 ÷ 1200 = 1 ÷ 300 ⇒ R<sub>x</sub> = 300 Ω</code>!</p>
        `,
        finalAnswerHtml: 'Giá trị thật của điện trở cần đo là <code>R<sub>x</sub> = 300 Ω</code> (giá trị chưa hiệu chỉnh <code>240 Ω</code> bị sai lệch tới <code>20%</code>!).',
        answerCalcHtml: '<code>I<sub>V</sub> = 12.0 ÷ 1200 = 10.0 mA</code> ⇒ <code>I<sub>x</sub> = 50.0 − 10.0 = 40.0 mA</code> ⇒ <code>R<sub>x</sub> = 12.0 ÷ 0.040 = 300 Ω</code>.',
        answerVerifyHtml: 'Kiểm tra ngược: <code>300 Ω ∥ 1200 Ω = (300 × 1200) ÷ 1500 = 240 Ω</code>; dưới hiệu điện thế <code>12.0 V</code> tổng dòng đi vào cụm là <code>12.0 ÷ 240 = 0.050 A = 50.0 mA</code> khớp đúng số chỉ ampe kế!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Trừ thêm <sub></sub> = 2.5 Ω một cách máy móc!</div>
          <p>Đề cố tình cho cả <code>R<sub>V</sub> = 1200 Ω</code> lẫn <code>R<sub>A</sub> = 2.5 Ω</code>! Thí sinh không nắm chắc sơ đồ thấy có <code>R<sub>A</sub> = 2.5 Ω</code> liền lấy <code>300 − 2.5 = 297.5 Ω</code> là mắc bẫy ngay — vì sụt áp trên <code>R<sub>A</sub></code> nằm bên ngoài hai đầu đo của vôn kế!</p>
        `
      },

      exam3: {
        title: 'Giải Mã Hộp Đen Ba Chốt Chứa Mạng Điện Trở Hình Sao Khi Nối Tắt Hai Chốt Ngoài',
        exam: 'Đề Thi Thực Nghiệm Vào 10 Chuyên KHTN & Vòng Thực Nghiệm Nga',
        twistSummary: 'Từ 3 phép đo ôm kế từng cặp chốt suy luận cấu trúc bên trong hộp đen rồi dự đoán chính xác số chỉ phép đo thứ tư khi chập hai chốt B, C.',
        answerUnit: 'Ω',
        answerTolerance: { value: 9, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập điện trở tương đương khi chập B với C (Ω)...',
        acceptedAnswers: ['9'],
        statementHtml: `
          <p>Một hộp kín ("hộp đen thực nghiệm") có <code>3 chốt nối</code> dẫn ra ngoài vỏ hộp được đánh dấu <code>A, B, C</code>. Biết bên trong hộp chứa đúng <code>3 điện trở thuần</code> <code>R<sub>A</sub>, R<sub>B</sub>, R<sub>C</sub></code> đấu nối cố định theo hình <b>Sao</b> (một đầu của cả 3 điện trở nối chung vào nút ẩn <code>O</code> bên trong hộp, đầu còn lại nối lần lượt ra 3 chốt <code>A, B, C</code>).</p>
          <p>Dùng ôm kế lý tưởng đo điện trở tương đương giữa từng cặp hai chốt ngoài (chốt thứ ba để hở không nối gì), học sinh ghi nhận được bộ 3 kết quả: <code>R<sub>AB</sub> = 11 Ω</code>, <code>R<sub>BC</sub> = 18 Ω</code> và <code>R<sub>CA</sub> = 17 Ω</code>.</p>
          <p>Tiếp theo, học sinh dùng một đoạn dây đồng có điện trở không đáng kể <b>nối tắt hai chốt <code>B</code> và <code>C</code> lại với nhau</b>, rồi dùng ôm kế đo điện trở tương đương giữa chốt <code>A</code> và cụm chốt <code>(BC)</code>.</p>
          <p>Tính giá trị điện trở mà ôm kế chỉ khi đó (theo đơn vị Ω).</p>
        `,
        hints: [
          'Khi để hở chốt C và đo giữa A, B thì dòng điện từ ôm kế chỉ đi qua <sub></sub> nối tiếp <sub></sub> (không có dòng qua <sub></sub> vì đầu C hở!), nên <sub></sub> = <sub></sub> + <sub></sub> = 11 Ω.',
          'Tương tự ta có hệ 3 phương trình đối xứng vòng quanh: <sub></sub> + <sub></sub> = 11, <sub></sub> + <sub></sub> = 18, <sub></sub> + <sub></sub> = 17. Cộng cả 3 phương trình lại rồi chia 2 để tìm nhanh <sub></sub> <sub></sub> <sub></sub>!',
          'Khi dùng dây nối tắt hai chốt B và C ở bên ngoài hộp, hai điện trở <sub></sub> và <sub></sub> có chung cả đầu trong O lẫn đầu ngoài (BC) ⇒ sơ đồ từ A tới (BC) chính là <sub></sub> nối tiếp (<sub></sub> ∥ <sub></sub>)!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Trong bài toán Hộp đen 3 chốt, phép đo hai chốt khi để hở chốt thứ ba luôn kiểm tra tổng từng cặp nhánh trong sơ đồ Sao (satisfies bất đẳng thức tam giác <code>11 + 17 &gt; 18</code> nên nghiệm dương duy nhất tồn tại!). Khi chập hai chốt ngoài <code>B ≡ C</code>, ta chủ động biến hai nhánh hở thành một mạch song song <code>R<sub>B</sub> ∥ R<sub>C</sub></code> nối tiếp sau <code>R<sub>A</sub></code>!</p>
          <ol>
            <li><b>Giải hệ tổng đối xứng:</b> <code>S = (11 + 18 + 17) ÷ 2 = 23 Ω</code> ⇒ <code>R<sub>A</sub> = S − 18, R<sub>B</sub> = S − 17, R<sub>C</sub> = S − 11</code>.</li>
            <li><b>Khi nối tắt <code>B ≡ C</code>:</b> <code>R<sub>A,(BC)</sub> = R<sub>A</sub> + (R<sub>B</sub>R<sub>C</sub>) ÷ (R<sub>B</sub> + R<sub>C</sub>)</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Lập và giải hệ phương trình 3 phép đo hở chốt):</b> Khi một chốt để hở thì không có dòng điện qua điện trở gắn với chốt đó, nên:</p>
          <div class="math-block">R<sub>A</sub> + R<sub>B</sub> = 11 Ω; &nbsp; R<sub>B</sub> + R<sub>C</sub> = 18 Ω; &nbsp; R<sub>C</sub> + R<sub>A</sub> = 17 Ω</div>
          <p>Cộng ba phương trình vế theo vế rồi chia cho 2 được tổng <code>R<sub>A</sub> + R<sub>B</sub> + R<sub>C</sub> = (11 + 18 + 17) ÷ 2 = 23 Ω</code>. Trừ lần lượt từng phương trình trên:</p>
          <div class="math-block">R<sub>A</sub> = 23 − 18 = 5 Ω; &nbsp; R<sub>B</sub> = 23 − 17 = 6 Ω; &nbsp; R<sub>C</sub> = 23 − 11 = 12 Ω</div>
          <p><b>Bước 2 (Tính điện trở tương đương khi nối tắt hai chốt <code>B</code> và <code>C</code>):</b> Khi chập <code>B ≡ C</code>, sơ đồ từ <code>A</code> đến <code>(BC)</code> gồm <code>R<sub>A</sub></code> mắc nối tiếp với cụm <code>(R<sub>B</sub> ∥ R<sub>C</sub>)</code>:</p>
          <div class="math-block">R<sub>A,(BC)</sub> = R<sub>A</sub> + ${F('R<sub>B</sub> R<sub>C</sub>', 'R<sub>B</sub> + R<sub>C</sub>')} = 5 + ${F('6 × 12', '6 + 12')} = 5 + 4 = 9 Ω</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Định lý tương đương hộp đen Sao – Tam giác tổng quát):</b> Ngay cả khi không biết bên trong hộp mắc hình Sao hay hình Tam giác (mọi hộp đen 3 chốt chỉ chứa điện trở thuần cho cùng 3 số đo hở mạch <code>11, 18, 17 Ω</code> đều tương đương hoàn toàn ở các chốt ngoài!), ta có công thức bất biến trực tiếp theo 3 số đo mà không cần tìm từng điện trở riêng lẻ: <code>R<sub>A,(BC)</sub> = R<sub>AB</sub>R<sub>CA</sub> ...</code> hoặc từ Sao tương đương: <code>R<sub>A</sub> + R<sub>B</sub>R<sub>C</sub> ÷ R<sub>BC</sub> = 5 + (6 × 12) ÷ 18 = 9 Ω</code>!</p>
        `,
        finalAnswerHtml: 'Khi nối tắt hai chốt <code>B</code> và <code>C</code>, ôm kế đo giữa <code>A</code> và <code>(BC)</code> chỉ <code>9 Ω</code>.',
        answerCalcHtml: '<code>R<sub>A</sub> = 5 Ω, R<sub>B</sub> = 6 Ω, R<sub>C</sub> = 12 Ω</code> ⇒ <code>R<sub>A,(BC)</sub> = 5 + (6 × 12) ÷ 18 = 9 Ω</code>.',
        answerVerifyHtml: 'Kiểm tra lại 3 số đo gốc: <code>5 + 6 = 11 Ω</code>, <code>6 + 12 = 18 Ω</code>, <code>12 + 5 = 17 Ω</code>; và hợp lý vật lý vì khi chập B với C thì <code>R<sub>A,(BC)</sub> = 9 Ω &lt; min(R<sub>AB</sub>, R<sub>CA</sub>) = 11 Ω</code>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Tưởng nối tắt B và C làm <sub></sub> song song với <sub></sub>!</div>
          <p>Nếu không giải ra nút ẩn <code>O</code> ở giữa mà lấy thẳng hai số đo ngoài <code>(11 × 17) ÷ (11 + 17) ≈ 6.68 Ω</code> là sai hoàn toàn! Hai phép đo <code>11 Ω</code> và <code>17 Ω</code> đều dùng chung điện trở nhánh <code>R<sub>A</sub> = 5 Ω</code> ở bên trong chứ không phải hai điện trở độc lập nối từ A tới B và C!</p>
        `
      },

      exam4: {
        title: 'Phương Pháp Đường Tải Đồ Thị Xác Định Điểm Làm Việc Của Linh Kiện Phi Tuyến Với Hộp Nguồn',
        exam: 'Đề Thi Vào 10 Chuyên Lý ĐHKHTN & Thực Nghiệm EuPhO / IJSO',
        twistSummary: 'Xây dựng phương trình đường thẳng tải U = U₀ − I r của hộp nguồn thực tế từ 2 điểm đo rồi tìm giao điểm với đặc tuyến Vôn–Ampe phi tuyến U = I².',
        answerUnit: 'W',
        answerTolerance: { value: 8, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập công suất tiêu thụ trên linh kiện phi tuyến (W)...',
        acceptedAnswers: ['8'],
        statementHtml: `
          <p>Một hộp nguồn một chiều kín có hai cực đầu ra: bên trong hộp gồm một nguồn điện hiệu điện thế không đổi <code>U₀</code> mắc nối tiếp với một điện trở hạn dòng cố định <code>r</code> (cả <code>U₀</code> và <code>r</code> đều chưa biết). Để nhận diện hộp nguồn từ hai cực ngoài, học sinh mắc biến trở thử vào hai cực hộp nguồn và thực hiện 2 phép đo chính xác:</p>
          <p>• Lần đo 1: khi dòng điện mạch ngoài là <code>I₁ = 0.5 A</code> thì hiệu điện thế giữa hai cực hộp nguồn là <code>U₁ = 10.0 V</code>.</p>
          <p>• Lần đo 2: khi dòng điện mạch ngoài là <code>I₂ = 2.5 A</code> thì hiệu điện thế giữa hai cực hộp nguồn là <code>U₂ = 2.0 V</code>.</p>
          <p>Sau đó, học sinh tháo biến trở ra và mắc trực tiếp vào hai cực hộp nguồn một linh kiện bán dẫn phi tuyến có đặc tuyến Vôn–Ampe tuân theo quy luật thực nghiệm <code>U = I²</code> (trong đó <code>U</code> tính bằng Vôn, <code>I</code> tính bằng Ampe, <code>I ≥ 0</code>).</p>
          <p>Tính công suất điện <code>P</code> tiêu thụ trên linh kiện phi tuyến đó tại chế độ làm việc ổn định (theo đơn vị W).</p>
        `,
        hints: [
          'Hiệu điện thế hai cực ngoài của hộp nguồn phụ thuộc bậc nhất theo dòng điện I chạy ra ngoài: U = U₀ − I × r.',
          'Thay hai cặp số đo (0.5 A; 10.0 V) và (2.5 A; 2.0 V) vào U = U₀ − I r để tìm chính xác hiệu điện thế nguồn U₀ và điện trở nội r.',
          'Khi nối linh kiện phi tuyến U = I² vào hai cực hộp nguồn, cả U và I tại điểm làm việc phải thỏa mãn ĐỒNG THỜI U = U₀ − I r và U = I²! Giải tìm nghiệm dương I rồi tính P = U × I.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Với bóng đèn dây tóc hay đi-ốt/linh kiện bán dẫn phi tuyến, điện trở không phải là hằng số nên không thể cộng tổng trở <code>R + r</code> như mạch tuyến tính! Thay vào đó, kỹ sư điện tử dùng <b>Phương pháp Đường tải (Load-Line Analysis)</b>: vẽ đường thẳng sụt áp của nguồn <code>U = U₀ − Ir</code> cắt ngang đường cong đặc tuyến của linh kiện <code>U = f(I)</code> tại điểm làm việc duy nhất <code>M(I*, U*)</code>!</p>
          <ol>
            <li><b>Nhận diện hộp nguồn tuyến tính:</b> <code>r = −ΔU ÷ ΔI</code> và <code>U₀ = U₁ + I₁r</code>.</li>
            <li><b>Giao điểm đường tải và parabol <code>U = I²</code>:</b> <code>I² + rI − U₀ = 0</code> ⇒ tìm <code>I &gt; 0</code> ⇒ <code>P = U × I = I³</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác định các thông số ẩn <code>U₀</code> và <code>r</code> của hộp nguồn):</b> Hiệu điện thế hai cực ngoài tuân theo phương trình đường thẳng tải <code>U = U₀ − I r</code>. Thay số liệu hai lần đo:</p>
          <div class="math-block">10.0 = U₀ − 0.5 r &nbsp; (1); &nbsp; &nbsp; 2.0 = U₀ − 2.5 r &nbsp; (2)</div>
          <p>Trừ <code>(1)</code> cho <code>(2)</code> vế theo vế: <code>8.0 = 2.0 r ⇒ r = 4 Ω</code>. Thay lại vào <code>(1)</code> được <code>U₀ = 10.0 + 0.5 × 4 = 12 V</code>.</p>
          <p><b>Bước 2 (Tìm điểm làm việc ổn định với linh kiện phi tuyến <code>U = I²</code>):</b> Tại hai cực nối chung, dòng điện <code>I</code> (<code>I ≥ 0</code>) và hiệu điện thế <code>U</code> phải thỏa mãn đồng thời cả hai hệ thức:</p>
          <div class="math-block">I² = 12 − 4I ⇔ I² + 4I − 12 = 0 ⇔ (I − 2)(I + 6) = 0</div>
          <p>Do <code>I ≥ 0</code>, ta nhận nghiệm duy nhất <code>I = 2.0 A</code>, suy ra hiệu điện thế trên linh kiện là <code>U = 2.0² = 4.0 V</code>.</p>
          <p><b>Bước 3 (Tính công suất tiêu thụ trên linh kiện phi tuyến):</b></p>
          <div class="math-block">P = U × I = 4.0 × 2.0 = 8 W</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Nội suy tuyến tính trực tiếp trên bảng đo không cần tìm <code>U₀</code>):</b> Điểm <code>I = 2.0 A</code> chia đoạn từ <code>I₁ = 0.5 A</code> đến <code>I₂ = 2.5 A</code> theo tỉ lệ <code>1.5 : 0.5 = 3 : 1</code>. Trên đường thẳng tải của hộp nguồn, hiệu điện thế giảm đều từ <code>10.0 V</code> xuống <code>2.0 V</code> (tổng giảm <code>8.0 V</code>), nên tại <code>I = 2.0 A</code> hiệu điện thế của hộp nguồn giảm <code>(3/4) × 8.0 = 6.0 V</code> còn đúng <code>10.0 − 6.0 = 4.0 V = 2.0²</code>! Giao điểm trùng khít <code>(2.0 A; 4.0 V) ⇒ P = 8 W</code>!</p>
        `,
        finalAnswerHtml: 'Công suất điện tiêu thụ trên linh kiện phi tuyến tại điểm làm việc ổn định là <code>P = 8 W</code> (tại <code>I = 2.0 A, U = 4.0 V</code>).',
        answerCalcHtml: '<code>r = 4 Ω, U₀ = 12 V</code> ⇒ <code>I² + 4I − 12 = 0 ⇒ I = 2 A, U = 4 V</code> ⇒ <code>P = 4 × 2 = 8 W</code>.',
        answerVerifyHtml: 'Kiểm tra bảo toàn tổng công suất nguồn <code>U₀ = 12 V</code> tại <code>I = 2 A</code>: nguồn phát <code>12 × 2 = 24 W</code>, trong đó điện trở hạn dòng <code>r = 4 Ω</code> tiêu hao <code>2² × 4 = 16 W</code> và linh kiện phi tuyến tiêu thụ <code>8 W</code> (<code>16 + 8 = 24 W</code> khớp tuyệt đối!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Tính nhầm tổng công suất U₀ × I = 24 W của cả hộp nguồn!</div>
          <p>Đề hỏi công suất tiêu thụ <b>trên linh kiện phi tuyến</b> (<code>P = U × I = 4 × 2 = 8 W</code>), không phải tổng công suất nguồn bên trong hộp (<code>U₀ × I = 12 × 2 = 24 W</code>)! Có tới <code>16 W</code> tỏa nhiệt ngay bên trong hộp nguồn trên điện trở hạn dòng <code>r = 4 Ω</code>!</p>
        `
      }
    }
  ];

  /* ========================================================================
     BÁCH KHOA ĐỊNH LUẬT & CÔNG THỨC CẤP ĐỘ 2 (201..206)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_2 = {
    201: {
      name: 'Liên Kết Động Học Dây Không Dãn, Nguyên Lý Công Ảo & Hiệu Suất Cơ Học',
      formulaHtml: `∑ nᵢ yᵢ = L = const ⇒ ∑ nᵢ Δyᵢ = 0 &nbsp; • &nbsp; P<sub>công suất</sub> = F v &nbsp; • &nbsp; H = ${F('A<sub>ích</sub>', 'A<sub>tp</sub>')} × 100%`,
      symbolsHtml: '<code>yᵢ</code>: tọa độ vị trí ròng rọc/vật thứ <code>i</code> dọc theo nhánh dây; <code>nᵢ</code>: số nhánh dây thẳng đứng gắn với ròng rọc động thứ <code>i</code> (cũng là hệ số lực căng <code>nᵢT</code>); <code>P<sub>công suất</sub></code>: công suất cơ học (W); <code>H</code>: hiệu suất cơ học (%).',
      operationHtml: 'Định luật về công khẳng định không một máy cơ đơn giản nào cho ta lợi về công: được lợi bao nhiêu lần về lực thì thiệt bấy nhiêu lần về đường đi (và tốc độ). Với mọi hệ ròng rọc lý tưởng dùng một sợi dây liên tục không dãn chiều dài <code>L</code>, đạo hàm/sai phân <code>∑ nᵢ Δyᵢ = 0</code> tự động khớp với phương trình công ảo <code>∑ Fᵢ Δyᵢ = 0</code>.',
      applicationsHtml: 'Cần cẩu tháp xây dựng nhà chọc trời, thang máy đối trọng cao tốc, tời cứu hộ hàng hải – mỏ sâu và cơ cấu truyền động cáp trong cánh tay robot phẫu thuật.',
      examFormulas: {
        1: '<b>Bài 1:</b> Hệ ròng rọc lũy thừa có trọng lượng: chú ý mỗi tầng ròng rọc động đi lên những quãng đường khác nhau (<code>h, 2h</code>) và đầu dây kéo đi <code>4h</code>.',
        2: '<b>Bài 2:</b> Người đứng trên sàn tự nâng mình: khoanh biên hệ kín <code>{Người + Sàn}</code> để đếm đủ cả nhánh dây cầm ở tay người kéo hệ hướng lên.',
        3: '<b>Bài 3:</b> Ròng rọc động trên mặt phẳng nghiêng có ma sát: phân biệt lực kéo xe với lực căng dây động cơ (<code>F = F<sub>xe</sub> ÷ 2</code>) và tốc độ dây với tốc độ xe (<code>v<sub>d</sub> = 2v<sub>xe</sub></code>).',
        4: '<b>Bài 4:</b> Sợi dây liên tục duy nhất: đếm tổng số nhánh mang lực căng <code>T</code> hướng lên trên từng ròng rọc động hoặc dùng phương trình bảo toàn chiều dài dây <code>3y₁ + 2y₂ = const</code>.'
      }
    },
    202: {
      name: 'Phương Trình Cân Bằng Nhiệt Có Chuyển Pha (Nóng Chảy λ & Hóa Hơi L)',
      formulaHtml: `Q<sub>nóng chảy</sub> = m λ &nbsp; • &nbsp; Q<sub>hóa hơi</sub> = m L &nbsp; • &nbsp; ∑ Q<sub>tỏa</sub> = ∑ Q<sub>thu</sub>`,
      symbolsHtml: '<code>λ</code>: nhiệt nóng chảy riêng (nước đá ở <code>0 °C</code>: <code>λ = 3.36 × 10⁵ J/kg</code>); <code>L</code>: nhiệt hóa hơi riêng (nước ở <code>100 °C</code>: <code>L ≈ 2.268 × 10⁶ J/kg</code>); <code>c<sub>đ</sub> = 2100 J/(kg·K)</code>, <code>c<sub>n</sub> = 4200 J/(kg·K)</code>.',
      operationHtml: 'Trong suốt quá trình chuyển pha kết tinh/nóng chảy (ở <code>0 °C</code>) hoặc sôi/ngưng tụ (ở <code>100 °C</code> dưới áp suất chuẩn), năng lượng trao đổi được dùng hoàn toàn để bẻ gãy hoặc tái lập liên kết phân tử mà <b>không làm thay đổi nhiệt độ</b>, tạo nên các thềm nằm ngang trên giản đồ <code>T–Q</code>.',
      applicationsHtml: 'Kho lạnh bảo quản vắc-xin bằng vật liệu chuyển pha (PCM), tua-bin hơi nước nhà máy điện, công nghệ chưng cất – khử mặn nước biển và mô hình băng tan khí hậu học.',
      examFormulas: {
        1: '<b>Bài 1:</b> Luôn tính các ngưỡng nhiệt lượng giới hạn tại mốc chuyển pha <code>0 °C</code> trước để biện luận đá không tan, tan một phần hay tan hoàn toàn.',
        2: '<b>Bài 2:</b> Khi hơi nước ngưng tụ vào hỗn hợp, tổng nhiệt tỏa gồm cả ẩn nhiệt ngưng tụ <code>m₃L</code> lẫn nhiệt hạ từ <code>100 °C</code> xuống <code>t</code> của lượng nước vừa ngưng tụ!',
        3: '<b>Bài 3:</b> Đồ thị đun công suất không đổi <code>T(τ)</code>: độ dốc <code>ΔT ÷ Δτ</code> tỉ lệ nghịch với nhiệt dung riêng <code>c</code> của pha hiện tại (<code>c<sub>n</sub> = 2c<sub>đ</sub></code>).',
        4: '<b>Bài 4:</b> Đá nguyên chất nổi trên nước khi tan không làm đổi mực nước; chỉ vật có <code>D &gt; D<sub>n</sub></code> rơi từ tảng đá xuống đáy bình mới làm giảm thể tích chiếm chỗ.'
      }
    },
    203: {
      name: 'Phương Pháp Điện Thế Nút Mạch Cầu & Định Lý Công Suất Cực Đại Biến Trở',
      formulaHtml: `∑ ${F('V<sub>M</sub> − V<sub>k</sub>', 'R<sub>Mk</sub>')} = 0 &nbsp; • &nbsp; P(R) = ${F('U<sub>th</sub>² R', '(R + R<sub>th</sub>)²')} ≤ P<sub>max</sub> = ${F('U<sub>th</sub>²', '4 R<sub>th</sub>')} &nbsp; (R = R<sub>th</sub>)`,
      symbolsHtml: '<code>V<sub>M</sub></code>: điện thế tại nút <code>M</code> so với mốc chọn <code>V<sub>B</sub> = 0</code>; <code>U<sub>th</sub>, R<sub>th</sub></code>: hiệu điện thế hở mạch và điện trở tương đương nhìn từ hai đầu gắn biến trở <code>R</code>; <code>R₁R₂ = R<sub>th</sub>²</code> cho hai giá trị biến trở cùng công suất.',
      operationHtml: 'Định luật bảo toàn điện tích tại mỗi nút mạch dừng đòi hỏi tổng dòng điện đi vào bằng tổng dòng điện đi ra. Với bài toán cực trị công suất trên biến trở, bất đẳng thức Cauchy <code>√R + R<sub>th</sub>/√R ≥ 2√R<sub>th</sub></code> chứng minh công suất đạt đỉnh duy nhất khi trở kháng tải bằng trở kháng ra của phần mạch còn lại.',
      applicationsHtml: 'Cầu đo Wheatstone trong cảm biến lực kéo – áp suất (strain gauge), phối hợp trở kháng bộ khuếch đại âm thanh – ăng-ten viễn thông và mạch điều khiển nguồn công nghiệp.',
      examFormulas: {
        1: '<b>Bài 1:</b> Nhánh cầu là ampe kế lý tưởng (<code>R<sub>A</sub> = 0</code>): chập hai nút <code>M ≡ N</code> để tính điện thế từng cụm rồi quay lại sơ đồ gốc viết phương trình dòng tại nút <code>M</code>.',
        2: '<b>Bài 2:</b> Mạch cầu không cân bằng 5 điện trở: chọn <code>V<sub>B</sub> = 0</code>, lập phương trình thế nút tại <code>M, N</code> (kết hợp đối xứng chéo <code>V<sub>M</sub> + V<sub>N</sub> = U</code>).',
        3: '<b>Bài 3:</b> Biến trở mắc trong mạch hỗn hợp: rút gọn hiệu điện thế <code>U<sub>x</sub></code> theo <code>R<sub>x</sub></code> rồi chia tử mẫu của <code>P<sub>x</sub></code> cho <code>R<sub>x</sub></code> để dùng bất đẳng thức Cauchy (hoặc nguồn tương đương).',
        4: '<b>Bài 4:</b> Hai giá trị biến trở <code>R₁, R₂</code> cho cùng công suất <code>P₀</code>: dùng định lý Viète suy ra ngay <code>r = √(R₁R₂)</code> và <code>P<sub>max</sub> = U² ÷ (4r)</code>.'
      }
    },
    204: {
      name: 'Định Luật Khúc Xạ Snell, Góc Giới Hạn Phản Xạ Toàn Phần & Hệ Thấu Kính Mỏng',
      formulaHtml: `n₁ sin i = n₂ sin r &nbsp; • &nbsp; sin i<sub>gh</sub> = ${F('n₂', 'n₁')} &nbsp; • &nbsp; ${F('1', 'f')} = ${F('1', 'd')} + ${F('1', 'd\'')} &nbsp; • &nbsp; k = −${F('d\'', 'd')}`,
      symbolsHtml: '<code>n₁, n₂</code>: chiết suất tuyệt đối hai môi trường (phản xạ toàn phần xảy ra khi <code>n₁ &gt; n₂</code> và <code>i ≥ i<sub>gh</sub></code>); <code>f</code>: tiêu cự đại số thấu kính (<code>f &gt; 0</code> hội tụ, <code>f &lt; 0</code> phân kỳ); <code>d, d\'</code>: vị trí vật và ảnh; <code>a = O₁O₂</code>: khoảng cách giữa hai thấu kính (<code>d₂ = a − d₁\'</code>).',
      operationHtml: 'Sự thay đổi tốc độ truyền ánh sáng khi qua mặt phân cách hai môi trường làm tia sáng bị gãy khúc theo định luật Snell; vượt quá góc giới hạn, năng lượng sáng phản xạ 100% trở lại môi trường chiết quang hơn. Thấu kính mỏng uốn chùm tia nhờ hai mặt cầu khúc xạ liên tiếp.',
      applicationsHtml: 'Cáp quang truyền dữ liệu Internet xuyên đại dương bằng phản xạ toàn phần, ống kính máy ảnh tiêu cự biến thiên, kính hiển vi quang học, kính thiên văn và phẫu thuật khúc xạ mắt.',
      examFormulas: {
        1: '<b>Bài 1:</b> Đĩa chắn sáng tối thiểu che nguồn điểm dưới bản chiết suất <code>n</code>: <code>sin i<sub>gh</sub> = 1 ÷ n ⇒ R<sub>min</sub> = h × tan i<sub>gh</sub></code>.',
        2: '<b>Bài 2:</b> Phương pháp Bessel giữ vật và màn cách nhau <code>L</code>, hai vị trí thấu kính cách nhau <code>ℓ</code>: <code>d₁ = (L − ℓ) ÷ 2, d₁\' = (L + ℓ) ÷ 2 ⇒ f = (L² − ℓ²) ÷ (4L)</code>.',
        3: '<b>Bài 3:</b> Tỉ số độ cao ảnh – vật qua thấu kính hội tụ: <code>h\' ÷ h = f ÷ |d − f|</code> (chú ý mở dấu trị tuyệt đối ngược nhau cho ảnh thật <code>d &gt; f</code> và ảnh ảo <code>d &lt; f</code>!).',
        4: '<b>Bài 4:</b> Quang hệ đồng trục hai thấu kính cách nhau <code>a</code>: giải nối tiếp <code>AB → A₁B₁ → A₂B₂</code> với liên kết <code>d₂ = a − d₁\'</code> và áp đúng công thức thấu kính phân kỳ ở bước 2.'
      }
    },
    205: {
      name: 'Lực Điện Từ Ampere, Quy Tắc Cảm Ứng Điện Từ Lenz & Máy Biến Thế',
      formulaHtml: `F<sub>t</sub> = B I ℓ &nbsp; (B ⊥ I) &nbsp; • &nbsp; e = B ℓ v &nbsp; • &nbsp; ${F('U₂', 'U₁')} = ${F('N₂', 'N₁')} &nbsp; • &nbsp; ΔP<sub>dây</sub> = ${F('P² R<sub>d</sub>', 'U²')}`,
      symbolsHtml: '<code>B</code>: cảm ứng từ (Tesla, T); <code>I</code>: cường độ dòng điện (A); <code>ℓ</code>: chiều dài đoạn dây dẫn đặt vuông góc đường sức từ (m); <code>N₁, N₂</code>: số vòng dây cuộn sơ cấp và thứ cấp; <code>ΔP<sub>dây</sub></code>: công suất tỏa nhiệt hao phí trên đường dây tải điện có điện trở <code>R<sub>d</sub></code>.',
      operationHtml: 'Từ trường tác dụng lực vuông góc lên dòng điện (Quy tắc bàn tay trái). Ngược lại, khi từ thông qua mạch kín biến thiên, dòng điện cảm ứng xuất hiện theo <b>Quy tắc Lenz</b> có chiều sao cho từ trường và lực từ do nó sinh ra luôn <i>chống lại nguyên nhân gây ra sự biến thiên đó</i> — biểu hiện trực tiếp của định luật bảo toàn năng lượng.',
      applicationsHtml: 'Động cơ điện xe điện, máy phát điện xoay chiều, hệ thống phanh từ trường không ma sát tàu cao tốc, bếp từ gia dụng, máy biến áp lưới điện quốc gia 500 kV và chụp cộng hưởng từ MRI.',
      examFormulas: {
        1: '<b>Bài 1:</b> Dùng Quy tắc bàn tay trái xác định chính xác lực từ <code>F<sub>t</sub> = B I ℓ</code> cùng chiều hay ngược chiều trọng lực <code>P</code> trước khi tính lực căng dây.',
        2: '<b>Bài 2:</b> Thanh trượt đều cắt từ trường trên ray kín: kết hợp <code>I<sub>c</sub> = Bℓv ÷ (R + r)</code> với lực cản từ <code>F = B I<sub>c</sub> ℓ</code> (hoặc bảo toàn công suất <code>Fv = I<sub>c</sub>²(R + r)</code>).',
        3: '<b>Bài 3:</b> Truyền tải điện đi xa: tính dòng điện từ <code>ΔP = I² R<sub>d</sub></code> (tỉ lệ nghịch với <code>U²</code>) rồi dùng tỉ số vòng dây <code>N₂ ÷ N₁ = U₂ ÷ U₁</code>.',
        4: '<b>Bài 4:</b> Nam châm rơi gần vòng dây đặt trên cân: lực đẩy cảm ứng Lenz làm giảm gia tốc nam châm <code>F<sub>t</sub> = m<sub>nc</sub>(g − a)</code> đồng thời nén vòng dây xuống mặt cân theo Định luật III Newton.'
      }
    },
    206: {
      name: 'Hiệu Chỉnh Sai Số Hệ Thống Vôn–Ampe, Nhận Diện Hộp Đen & Phân Tích Đường Tải',
      formulaHtml: `R<sub>x,trong A</sub> = ${F('U<sub>V</sub>', 'I<sub>A</sub>')} − R<sub>A</sub> &nbsp; • &nbsp; R<sub>x,trong V</sub> = ${F('U<sub>V</sub>', 'I<sub>A</sub> − U<sub>V</sub>/R<sub>V</sub>')} &nbsp; • &nbsp; U = U₀ − I r`,
      symbolsHtml: '<code>U<sub>V</sub>, I<sub>A</sub></code>: số chỉ thực tế của vôn kế và ampe kế; <code>R<sub>V</sub>, R<sub>A</sub></code>: điện trở nội hữu hạn của vôn kế và ampe kế; <code>U₀, r</code>: hiệu điện thế hở mạch và điện trở hạn dòng của hộp nguồn tuyến tính.',
      operationHtml: 'Mọi phép đo điện thực tế đều tác động nhẹ lên mạch cần đo (loading effect). Bằng cách phân tích đúng tô-pô sơ đồ (mắc trong hay mắc ngoài), giải hệ đo đa cổng cho hộp đen nhiều chốt và tìm giao điểm đường thẳng tải <code>U = U₀ − Ir</code> với đặc tuyến linh kiện phi tuyến, nhà thực nghiệm thu hồi được thông số vật lý chính xác tuyệt đối.',
      applicationsHtml: 'Thiết kế đồng hồ vạn năng số (DMM), cầu đo tự động kiểm định linh kiện bán dẫn, thiết lập điểm phân cực tĩnh (Q-point) cho transistor – LED – pin mặt trời.',
      examFormulas: {
        1: '<b>Bài 1:</b> Ampe kế mắc trong: dòng qua <code>R<sub>x</sub></code> bằng chính xác <code>I<sub>A</sub></code>, khử sụt áp trên ampe kế bằng <code>R<sub>x</sub> = (U<sub>V</sub> ÷ I<sub>A</sub>) − R<sub>A</sub></code>.',
        2: '<b>Bài 2:</b> Vôn kế mắc trong: áp trên <code>R<sub>x</sub></code> bằng chính xác <code>U<sub>V</sub></code>, khử dòng rẽ qua vôn kế bằng <code>I<sub>x</sub> = I<sub>A</sub> − U<sub>V</sub> ÷ R<sub>V</sub></code>.',
        3: '<b>Bài 3:</b> Hộp đen 3 chốt hình Sao: giải hệ tổng từng cặp khi hở chốt thứ ba rồi vẽ lại sơ đồ <code>R<sub>A</sub> nt (R<sub>B</sub> ∥ R<sub>C</sub>)</code> khi nối tắt hai chốt ngoài.',
        4: '<b>Bài 4:</b> Nhận diện phương trình đường tải hộp nguồn <code>U = U₀ − Ir</code> từ hai điểm đo rồi giải hệ giao điểm với đặc tuyến phi tuyến <code>U = I²</code>.'
      }
    }
  };

  /* ========================================================================
     SƯ PHẠM SÂU 6 TRỤ CỘT CẤP ĐỘ 2 (201..206 × 4 BÀI)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_2 = {
    201: {
      theoryConditionsHtml: 'Quan hệ lực căng bằng nhau <code>T₁ = T₂</code> dọc theo một sợi dây chỉ đúng khi <b>dây rất nhẹ, không dãn và bỏ qua ma sát ở trục cũng như trượt giữa dây với ròng rọc</b> (hoặc hệ chuyển động thẳng đều không gia tốc). Khi ròng rọc động có khối lượng <code>m₀ ≠ 0</code>, hai nhánh dây đi lên cân bằng với tổng lực kéo xuống trục cộng thêm <code>m₀g</code>.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật hiện đại:</b> Hệ thống cáp treo cứu hộ và cần trục cảng container siêu trường (Gantry Crane) dùng cụm pa-lăng 8 đến 16 nhánh cáp kết hợp biến tần thu hồi năng lượng khi hạ tải, đạt hiệu suất truyền động cơ khí trên <code>94%</code>.',
      problems: {
        1: {
          howToThinkHtml: 'Khi gặp hệ nhiều ròng rọc động có khối lượng, hãy đánh số từng sợi dây riêng biệt từ tải đi lên tới tay người kéo, đồng thời kiểm tra quãng đường đi lên của từng chiếc ròng rọc động chứ không gộp chung!',
          theoryApplyHtml: 'Dùng bảo toàn công <code>A<sub>tp</sub> = Mgh + m₀gh + m₀g(2h)</code> giúp kiểm chứng tức thì phép tính lực căng.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thêm vào hệ Bài 1 một ròng rọc động thứ ba (cũng nặng <code>m₀ = 4 kg</code>) nối tiếp theo đúng quy luật lũy thừa trên để nâng tải <code>M = 68 kg</code>, hiệu suất cơ học của hệ sẽ giảm xuống còn bao nhiêu phần trăm?'
        },
        2: {
          howToThinkHtml: 'Mỗi khi người đứng trên chính tấm ván/chiếc ghế được kéo lên, hãy khoanh ngay đường biên kín ôm cả <code>{Người + Ván}</code> và đếm số sợi dây cắt qua đường biên đó!',
          theoryApplyHtml: 'Biến phản lực chân – sàn thành nội lực bằng phương pháp hệ vật, rồi tách riêng người để kiểm tra điều kiện vật lý <code>N = Mg − F ≥ 0</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong hệ Bài 2, nếu người thợ sơn chỉ nặng <code>M = 30 kg</code> còn tấm sàn nặng <code>m<sub>s</sub> = 75 kg</code>, người thợ đứng trên sàn có thể tự kéo mình và sàn đi lên mà không buộc chân vào sàn được không? Vì sao?'
        },
        3: {
          howToThinkHtml: 'Tách bạch 2 vị trí tính công suất: ở <i>xe goòng</i> dùng <code>F<sub>xe</sub> × v<sub>xe</sub></code>; ở <i>tang cuốn động cơ</i> dùng <code>F<sub>dây</sub> × v<sub>dây</sub></code> — không bao giờ ghép lực ở xe với vận tốc của dây!',
          theoryApplyHtml: 'Kết hợp thành phần trọng lực dọc dốc <code>mg(h/L)</code>, lực ma sát và tỉ số biến đổi tốc độ <code>1 : 2</code> của ròng rọc động.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính hiệu suất cơ học <code>H</code> của toàn bộ quá trình dùng động cơ và mặt phẳng nghiêng nâng xe goòng lên độ cao <code>h = 3 m</code> trong Bài 3!'
        },
        4: {
          howToThinkHtml: 'Với những hệ ròng rọc chằng chịt buộc chéo đầu dây vào trục ròng rọc khác, viết phương trình tổng chiều dài dây <code>L = ∑ nᵢyᵢ = const</code> là phương pháp "bất khả chiến bại" không bao giờ nhầm dấu!',
          theoryApplyHtml: 'Đồng nhất hệ số đạo hàm chiều dài dây <code>3Δy₁ + 2Δy₂ = 0</code> với tỉ số lực nâng <code>3T : 2T</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong hệ Bài 4 (<code>m<sub>A</sub> = 21 kg</code>), nếu thay vật B bằng vật có khối lượng <code>m\'<sub>B</sub> = 21 kg</code> và thả nhẹ từ trạng thái nghỉ, vật nào sẽ đi xuống và tỉ số quãng đường hai vật đi được trong cùng một khoảng thời gian bằng bao nhiêu?'
        }
      }
    },
    202: {
      theoryConditionsHtml: 'Không bao giờ viết một phương trình cân bằng nhiệt duy nhất giả định trước pha cuối cùng nếu chưa kiểm chứng các mốc biên chuyển pha (<code>0 °C</code> đối với đá – nước và <code>100 °C</code> đối với nước – hơi)! Mọi phương trình giải ra <code>t<sub>cb</sub> &lt; 0 °C</code> cho nước lỏng hoặc <code>t<sub>cb</sub> &gt; 0 °C</code> khi đá chưa đủ nhiệt tan hết đều vô nghĩa vật lý.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật hiện đại:</b> Viên nang vi mô chứa vật liệu chuyển pha (Micro-encapsulated Phase Change Materials) được dệt trực tiếp vào bộ đồ phi hành gia NASA để hấp thụ nhiệt lượng lớn ở nhiệt độ không đổi khi làm việc ngoài khoảng không vũ trụ.',
      problems: {
        1: {
          howToThinkHtml: 'Đưa cả vật nóng và vật lạnh về gặp nhau thử tại "trạm kiểm soát <code>0 °C</code>": bên nào dư nhiệt lượng thì quyết định việc tan đá (hoặc đóng băng nước!).',
          theoryApplyHtml: 'So sánh <code>Q<sub>tỏa→0</sub> = 42 kJ</code> nằm kẹp giữa <code>Q<sub>đá→0</sub> = 6.72 kJ</code> và <code>Q<sub>đá tan hết</sub> = 73.92 kJ</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Cần rót thêm vào bình ở Bài 1 tối thiểu bao nhiêu gam nước ở <code>40 °C</code> để làm tan nốt <code>95 g</code> nước đá còn sót lại trong bình?'
        },
        2: {
          howToThinkHtml: 'Với hơi nước ở <code>100 °C</code>, hãy vẽ mũi tên 2 nấc liên tiếp: <code>Hơi 100 °C → Nước 100 °C (tỏa m₃L) → Nước t °C [tỏa m₃c(100 − t)]</code> để không bao giờ đánh rơi nấc thứ hai!',
          theoryApplyHtml: 'Gộp toàn bộ khối lượng sau chuyển pha thành <code>M = m₁ + m₂ + m₃ = 500 g</code> nước lỏng tính từ mốc <code>0 °C</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong Bài 2, nếu sục tới <code>m₃ = 120 g</code> hơi nước ở <code>100 °C</code> vào bình hỗn hợp trên thì nhiệt độ cân bằng và khối lượng hơi nước chưa kịp ngưng tụ còn lại bằng bao nhiêu?'
        },
        3: {
          howToThinkHtml: 'Khi đọc đồ thị <code>T(τ)</code> có công suất đun không đổi, hãy coi trục thời gian <code>τ</code> chính là trục nhiệt lượng <code>Q</code> được co giãn tỉ lệ!',
          theoryApplyHtml: 'Khai thác tỉ số độ dốc hai đoạn xiên trước và sau thềm nóng chảy <code>0 °C</code> theo tỉ số <code>c<sub>đ</sub> ÷ c<sub>n</sub> = 1 ÷ 2</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tiếp tục đun bình nước ở Bài 3 vượt qua phút thứ 28 với cùng công suất <code>P</code> (biết <code>L = 2.268 × 10⁶ J/kg</code>): hỏi đến phút thứ mấy nước bắt đầu sôi và đến phút thứ mấy thì toàn bộ nước trong bình hóa hơi cạn sạch?'
        },
        4: {
          howToThinkHtml: 'Luôn tách tảng đá ngậm dị vật thành hai phần độc lập trong tư duy: phần nước đá nguyên chất (bất biến mực nước khi tan!) và phần dị vật (so sánh thể tích nước nó bắt gánh khi nổi với thể tích thật của nó khi chìm/nổi sau khi đá tan!).',
          theoryApplyHtml: 'Chứng minh số hạng <code>m<sub>đ</sub> ÷ D<sub>n</sub></code> tự khử ở cả hai vế thể tích trước và sau khi nóng chảy.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu bên trong tảng đá không phải viên bạc mà là một <i>bọt không khí rỗng</i> thể tích <code>50 cm³</code> (khối lượng không đáng kể) hoặc một <i>giọt dầu không tan</i> (<code>D<sub>dầu</sub> = 0.8 g/cm³</code>) thì khi đá tan hết mực nước trong bình thay đổi thế nào?'
        }
      }
    },
    203: {
      theoryConditionsHtml: 'Khi chập các nút cùng điện thế (như dây nối tắt <code>R = 0</code> hoặc các nút đối xứng cùng thế) để tính điện trở tương đương, tuyệt đối không quên rằng dây nối tắt vẫn có thể dẫn dòng điện khác không! Mọi phép áp dụng bất đẳng thức Cauchy <code>a + b ≥ 2√(ab)</code> tìm cực đại công suất bắt buộc phải kiểm tra giá trị điểm rơi <code>R<sub>x</sub></code> có nằm trong dải điều chỉnh cho phép của biến trở hay không.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật hiện đại:</b> Thuật toán <i>Maximum Power Point Tracking (MPPT)</i> trong mọi bộ hòa lưới điện mặt trời liên tục điều chỉnh trở kháng tải điện tử theo từng giây nắng mây để giữ tấm pin mặt trời luôn làm việc ngay tại đỉnh đường cong công suất <code>P<sub>max</sub></code>!',
      problems: {
        1: {
          howToThinkHtml: 'Tách quy trình giải mạch có ampe kế lý tưởng thành 2 pha: Pha 1 chập 2 đầu ampe kế thành 1 nút để tìm áp và dòng trên từng điện trở; Pha 2 mở nút về sơ đồ thật và dùng định luật bảo toàn dòng tại 1 đầu ampe kế!',
          theoryApplyHtml: 'Tính dòng chia qua từng nhánh song song rồi lấy hiệu đại số <code>I<sub>A</sub> = I₁ − I₂</code> kèm kết luận chiều dòng rõ ràng.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Giữ nguyên <code>R₁ = 3 Ω, R₂ = 12 Ω, R₃ = 6 Ω</code> trong Bài 1, phải thay <code>R₄</code> bằng điện trở bao nhiêu Ôm để số chỉ ampe kế giảm về đúng bằng <code>0</code> (cầu cân bằng)?'
        },
        2: {
          howToThinkHtml: 'Trước khi lao vào biến đổi Tam giác – Sao dài dòng trên mạch cầu 5 điện trở, hãy liếc nhìn cặp chéo <code>(R₁, R₄)</code> và <code>(R₂, R₃)</code> xem có đối xứng không — nếu đối xứng thì <code>V<sub>M</sub> + V<sub>N</sub> = U</code> giải xong bài toán trong chớp mắt!',
          theoryApplyHtml: 'Phương trình thế nút Kirchhoff I quy mọi dòng nhánh về hiệu điện thế chia điện trở với mốc <code>V<sub>B</sub> = 0</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính điện trở tương đương <code>R<sub>AB</sub></code> của toàn mạch cầu 5 điện trở trong Bài 2 và tổng công suất tỏa nhiệt trên cả mạch!'
        },
        3: {
          howToThinkHtml: 'Mỗi khi tìm cực đại công suất trên một biến trở duy nhất nằm ở vị trí bất kỳ trong mạch tuyến tính 1 nguồn, hãy rút gọn phần mạch còn lại nhìn từ hai đầu biến trở về cặp <code>(U<sub>th</sub>, R<sub>th</sub>)</code> để biết trước 100% đáp số <code>P<sub>max</sub> = U<sub>th</sub>² ÷ (4R<sub>th</sub>)</code> tại <code>R<sub>x</sub> = R<sub>th</sub></code>, rồi trình bày lại bằng biến đổi đại số + Cauchy thật sạch đẹp!',
          theoryApplyHtml: 'Triệt tiêu nhân tử <code>(12 + R<sub>x</sub>)</code> khi tính <code>U<sub>x</sub></code> để đưa về dạng chuẩn Cauchy <code>400 ÷ (√R<sub>x</sub> + 4/√R<sub>x</sub>)²</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong mạch Bài 3, nếu con chạy biến trở chỉ thay đổi được trong đoạn giới hạn từ <code>R<sub>x</sub> = 6 Ω</code> đến <code>R<sub>x</sub> = 20 Ω</code> (không chạm tới <code>4 Ω</code>!), thì công suất lớn nhất trên biến trở đạt được tại giá trị nào của <code>R<sub>x</sub></code>?'
        },
        4: {
          howToThinkHtml: 'Hễ đề bài nhắc đến "hai giá trị biến trở <code>R₁</code> và <code>R₂</code> cho cùng công suất", phản xạ tức thì của học sinh chuyên Lý là ghi ngay <code>R<sub>th</sub> = √(R₁R₂)</code> từ tích hai nghiệm Viète!',
          theoryApplyHtml: 'Kết hợp tích và tổng Viète để suy ra công thức tổng quát <code>P<sub>max</sub> = P₀(√R₁ + √R₂)² ÷ [4√(R₁R₂)]</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Với cùng mạch điện ở Bài 4 (<code>U = 24 V, r = 4 Ω</code>), hãy chứng minh rằng hiệu suất của mạch tại hai vị trí <code>R₁ = 2 Ω</code> và <code>R₂ = 8 Ω</code> có tổng luôn bằng đúng <code>100%</code> (<code>H₁ + H₂ = 1</code>)!'
        }
      }
    },
    204: {
      theoryConditionsHtml: 'Hiện tượng phản xạ toàn phần chỉ có thể xảy ra khi tia sáng truyền từ môi trường chiết quang hơn sang môi trường chiết quang kém hơn (<code>n₁ &gt; n₂</code>) VÀ góc tới lớn hơn hoặc bằng góc giới hạn (<code>i ≥ i<sub>gh</sub></code>). Các công thức thấu kính mỏng chỉ áp dụng trong điều kiện tương điểm Gauss (góc nghiêng tia sáng nhỏ và bề dày thấu kính rất nhỏ so với bán kính cong).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật hiện đại:</b> Sợi cáp quang lõi thủy tinh siêu tinh khiết dẫn hàng chục Terabit dữ liệu mỗi giây dưới đáy Thái Bình Dương nhờ giam giữ xung laser hồng ngoại phản xạ toàn phần hàng tỷ lần liên tiếp với suy hao dưới <code>0.15 dB/km</code>.',
      problems: {
        1: {
          howToThinkHtml: 'Vẽ pháp tuyến vuông góc tại điểm mép đĩa <code>I</code> để xác định đúng vị trí góc tới <code>i<sub>gh</sub></code> (bằng góc <code>∠OSI</code> ở đỉnh dưới!), từ đó gắn đúng <code>tan i<sub>gh</sub> = R<sub>min</sub> ÷ h</code>.',
          theoryApplyHtml: 'Áp dụng định luật Snell ở ngưỡng giới hạn <code>r = 90°</code> kết hợp hệ thức lượng giác <code>1 + cot²i<sub>gh</sub> = 1/sin²i<sub>gh</sub></code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu đổ thêm lên mặt trên của bản thủy tinh Bài 1 (<code>n₁ = 5/3, h = 24 cm</code>) một lớp nước dày có chiết suất <code>n₂ = 4/3</code> rồi vẫn dán đĩa chắn ở mặt phân cách thủy tinh – nước, bán kính đĩa chắn tối thiểu lúc đó phải tăng lên bằng bao nhiêu cm?'
        },
        2: {
          howToThinkHtml: 'Khi màn và vật đứng yên cách nhau <code>L</code> mà chỉ dịch thấu kính đi đoạn <code>ℓ</code> giữa 2 vị trí ảnh nét, lập tức thiết lập hệ tổng – hiệu đối xứng <code>d + d\' = L</code> và <code>d\' − d = ℓ</code>.',
          theoryApplyHtml: 'Nguyên lý thuận nghịch chiều truyền tia sáng chứng minh hai vị trí thấu kính đối xứng nhau qua trung điểm đoạn vật – màn.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong thí nghiệm Bessel ở Bài 2, gọi chiều cao ảnh rõ nét trên màn ở vị trí thứ nhất là <code>h₁</code> và ở vị trí thứ hai là <code>h₂</code> (biết <code>h₁ = 12 cm, h₂ = 3 cm</code>). Hãy chứng minh chiều cao thật của vật sáng luôn bằng trung bình nhân <code>AB = √(h₁h₂) = 6 cm</code>!'
        },
        3: {
          howToThinkHtml: 'Mỗi khi đề nói dịch chuyển vật làm ảnh đổi tính chất hoặc cho hai ảnh cùng độ cao, hãy dùng ngay tỉ số vàng <code>k = f ÷ |d − f|</code> để đưa phương trình bậc nhất một ẩn theo <code>f</code>.',
          theoryApplyHtml: 'Phân rã hai trường hợp dấu của <code>d − f</code> theo bản chất ảnh thật (<code>d &gt; f</code>) và ảnh ảo (<code>d &lt; f</code>).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Với thấu kính hội tụ tiêu cự <code>f = 16 cm</code> ở Bài 3, nếu ban đầu đặt vật ở vị trí cho ảnh thật rồi dịch vật mà thu được <i>một ảnh mới có chiều cao bằng đúng ảnh đầu</i> (không cho biết thật hay ảo), hãy tìm mối liên hệ tổng quát giữa <code>d₁, d₂</code> và <code>f</code>!'
        },
        4: {
          howToThinkHtml: 'Luôn vẽ trục chính đánh dấu rõ tọa độ hai quang tâm <code>O₁, O₂</code> cách nhau <code>a</code> và chấm điểm rơi của ảnh thứ nhất <code>A₁</code> lên trục đó trước khi tính <code>d₂</code>!',
          theoryApplyHtml: 'Nối chuỗi hai phép tạo ảnh liên tiếp với công thức thấu kính hội tụ ở bước 1 và thấu kính phân kỳ ở bước 2.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong hệ Bài 4 (<code>f₁ = 20 cm, f₂ = −30 cm</code>), phải đặt hai thấu kính cách nhau khoảng <code>a</code> bằng bao nhiêu cm để một chùm sáng song song chiếu dọc trục chính vào <code>L₁</code> sau khi ló ra khỏi <code>L₂</code> lại tiếp tục là một chùm sáng song song (hệ vô tiêu Galilei)?'
        }
      }
    },
    205: {
      theoryConditionsHtml: 'Công thức <code>F<sub>t</sub> = B I ℓ</code> chỉ áp dụng khi đoạn dây dẫn thẳng nằm hoàn toàn trong từ trường đều và <b>vuông góc</b> với đường sức từ (nếu dây song song với đường sức từ thì <code>F<sub>t</sub> = 0</code>!). Công thức máy biến thế <code>U₂ ÷ U₁ = N₂ ÷ N₁</code> chỉ nghiệm đúng với <b>dòng điện xoay chiều</b> (từ thông biến thiên liên tục); nếu nối cuộn sơ cấp vào pin một chiều không đổi thì ở chế độ ổn định <code>U₂ = 0</code>!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật hiện đại:</b> Hệ thống phanh dòng điện xoáy (Eddy-Current Brake) trên tàu cao tốc Shinkansen và tàu lượn siêu tốc dùng chính lực cản từ cảm ứng Lenz để hãm đoàn tàu êm ái mà không hề có má phanh cọ xát cơ học hay mài mòn!',
      problems: {
        1: {
          howToThinkHtml: 'Với mọi bài lực từ, dành trọn 10 giây kiểm tra đúng 3 yếu tố trên <b>bàn tay trái</b> (ký hiệu <code>⊗</code> là mũi tên bay đi xa đâm vào lòng bàn tay; <code>⊙</code> là đầu mũi tên bay ra khỏi trang giấy đâm vào lòng bàn tay úp xuống!).',
          theoryApplyHtml: 'Tổng hợp véc-tơ trọng lực và lực điện từ cùng phương thẳng đứng cùng chiều hướng xuống.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong Bài 1, nếu giữ nguyên chiều dòng điện từ phải sang trái (<code>I = 1.2 A</code>) nhưng quay nam châm để đường sức từ <code>B = 0.50 T</code> hướng <i>thẳng đứng từ dưới lên trên</i>, khi cân bằng hai sợi dây treo sẽ lệch khỏi phương thẳng đứng một góc có <code>tan α</code> bằng bao nhiêu?'
        },
        2: {
          howToThinkHtml: 'Luôn kiểm chứng chéo kết quả bài toán thanh trượt từ trường bằng <b>định luật bảo toàn năng lượng</b>: kiểm tra xem <code>F<sub>kéo</sub> × v</code> có bằng đúng tổng công suất điện/nhiệt <code>I²(R + r)</code> hay không!',
          theoryApplyHtml: 'Khép vòng phản hồi âm của quy tắc Lenz: chuyển động <code>v</code> sinh <code>e = Bℓv</code> → dòng <code>I<sub>c</sub></code> → lực phanh từ <code>F<sub>t</sub> = B²ℓ²v/(R+r)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu đặt hệ hai ray ở Bài 2 nằm trong mặt phẳng <i>thẳng đứng</i> (thanh <code>MN</code> có khối lượng <code>m = 200 g</code> trượt không ma sát dọc hai ray thẳng đứng xuống dưới trong từ trường ngang <code>B = 1.0 T</code> vuông góc mặt phẳng ray), thanh <code>MN</code> sẽ đạt tới tốc độ rơi ổn định cực đại <code>v<sub>max</sub></code> bằng bao nhiêu m/s?'
        },
        3: {
          howToThinkHtml: 'Thấy bài toán hao phí truyền tải điện đi xa, viết ngay <code>I = P ÷ U</code> và <code>ΔP = I²R<sub>d</sub></code> — tuyệt đối gạch bỏ khỏi đầu ý nghĩ lấy <code>U² ÷ R<sub>d</sub></code>!',
          theoryApplyHtml: 'Khai căn bậc hai tỉ số giảm hao phí <code>√(ΔP₁ ÷ ΔP₂) = 10</code> để tìm hệ số tăng thế.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong Bài 3, hãy tính độ sụt thế <code>ΔU = I × R<sub>d</sub></code> trên đường dây ở cả hai trường hợp (trước và sau khi lắp máy biến thế tăng thế) để thấy rõ vì sao khi tăng áp lên <code>22 kV</code>, điện áp tới nơi tiêu thụ gần như không bị sụt giảm!'
        },
        4: {
          howToThinkHtml: 'Không cần phải biết cực Bắc hay cực Nam của thanh nam châm quay xuống dưới! Quy tắc Lenz ở dạng cơ học cho biết trực tiếp: <b>Tiến lại gần ⇒ Đẩy nhau; Đi ra xa ⇒ Hút nhau!</b>',
          theoryApplyHtml: 'Kết hợp phương trình Newton II trên nam châm với cặp lực tương tác Newton III lên vòng dây đặt trên mặt cân.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Ngay tại thời điểm khảo sát trong Bài 4, biết thanh nam châm đang có tốc độ rơi tức thời là <code>v = 2.0 m/s</code>. Hãy dùng định luật bảo toàn năng lượng để tính <i>công suất tỏa nhiệt tức thời</i> của dòng điện cảm ứng bên trong vòng dây đồng lúc đó!'
        }
      }
    },
    206: {
      theoryConditionsHtml: 'Khi giải bài toán mạch đo thực nghiệm, luôn phân biệt rõ <b>dụng cụ đo lý tưởng</b> (<code>R<sub>A</sub> = 0, R<sub>V</sub> = ∞</code>) với <b>dụng cụ đo thực tế</b> (<code>R<sub>A</sub> &gt; 0, R<sub>V</sub> &lt; ∞</code>). Với linh kiện phi tuyến <code>U = f(I)</code>, định luật Ohm vẫn đúng tại từng điểm làm việc tĩnh (<code>R<sub>tĩnh</sub> = U* ÷ I*</code>) nhưng không được coi điện trở là hằng số khi <code>I</code> thay đổi.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật hiện đại:</b> Trong đo lường điện trở siêu nhỏ của vi mạch bán dẫn và vật liệu siêu dẫn, các phòng thí nghiệm chuẩn sử dụng <i>Phương pháp đo 4 dây Kelvin (Four-Terminal Sensing)</i> tách riêng hoàn toàn cặp dây cấp dòng và cặp dây đo áp để triệt tiêu 100% sai số điện trở dây dẫn và tiếp xúc!',
      problems: {
        1: {
          howToThinkHtml: 'Nhìn sơ đồ Vôn–Ampe thực tế, hãy hỏi ngay: "Dụng cụ nào nối trực tiếp nhất với <code>R<sub>x</sub></code>?". Ở sơ đồ mắc trong, ampe kế nối tiếp sát sườn <code>R<sub>x</sub></code> nên dòng của nó là <b>dòng thật</b>!',
          theoryApplyHtml: 'Loại bỏ thông số gây nhiễu <code>R<sub>V</sub></code> và trừ thẳng <code>R<sub>A</sub></code> khỏi thương số đo.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong mạch Bài 1, nếu biết thêm điện trở nội của vôn kế là <code>R<sub>V</sub> = 9.0 kΩ</code>, hãy tính cường độ dòng điện tổng cộng mà nguồn điện ngoài phải cấp cho cả bộ đo!'
        },
        2: {
          howToThinkHtml: 'Ở sơ đồ vôn kế mắc trong, vôn kế ôm trực tiếp hai đầu <code>R<sub>x</sub></code> nên số chỉ của nó là <b>áp thật</b>, còn mọi điện trở nằm ngoài hai nút kẹp vôn kế (kể cả <code>R<sub>A</sub> = 2.5 Ω</code>!) đều không can dự vào công thức tính <code>R<sub>x</sub></code>!',
          theoryApplyHtml: 'Tách dòng rẽ qua vôn kế <code>I<sub>V</sub> = U<sub>V</sub> ÷ R<sub>V</sub></code> khỏi tổng dòng <code>I<sub>A</sub></code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Cho một điện trở <code>R<sub>x</sub> = 100 Ω</code>, một ampe kế có <code>R<sub>A</sub> = 2 Ω</code> và một vôn kế có <code>R<sub>V</sub> = 2000 Ω</code>. Nếu học sinh không hiệu chỉnh sai số mà chỉ lấy <code>U<sub>V</sub> ÷ I<sub>A</sub></code>, hỏi nên chọn sơ đồ mắc trong hay mắc ngoài để sai số tỉ đối nhỏ hơn?'
        },
        3: {
          howToThinkHtml: 'Gặp hệ phương trình tổng đối xứng vòng quanh <code>x + y = a, y + z = b, z + x = c</code>, đừng thế từng ẩn dài dòng mà cộng ngay cả ba vế chia đôi để có tổng <code>x + y + z</code>!',
          theoryApplyHtml: 'Chuyển hộp đen đã nhận diện sang mạch hỗn hợp <code>R<sub>A</sub> nt (R<sub>B</sub> ∥ R<sub>C</sub>)</code> khi gắn dây nối tắt ngoài.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu bên trong hộp đen 3 chốt chứa 3 điện trở đấu thành hình <i>Tam giác</i> <code>(R₁₂, R₂₃, R₃₁)</code> nối giữa các cặp chốt mà cũng cho đúng 3 số đo ôm kế hở chốt <code>11 Ω, 18 Ω, 17 Ω</code> như Bài 3, hãy tìm giá trị 3 điện trở của hình Tam giác đó!'
        },
        4: {
          howToThinkHtml: 'Mọi hộp nguồn tuyến tính hai cực dù bên trong phức tạp thế nào cũng biểu diễn được bằng một đường thẳng duy nhất <code>U = U₀ − Ir</code> trên mặt phẳng <code>U–I</code>; hai điểm đo chính là chìa khóa xác định hoàn toàn đường thẳng đó!',
          theoryApplyHtml: 'Tìm giao điểm đại số giữa đường thẳng tải <code>U = 12 − 4I</code> và parabol đặc tuyến <code>U = I²</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu mắc <b>hai linh kiện phi tuyến giống hệt nhau</b> (mỗi chiếc có đặc tuyến <code>U = I²</code>) nối tiếp với nhau rồi đấu vào hai cực hộp nguồn trong Bài 4, tổng công suất tiêu thụ trên cả hai linh kiện đó bằng bao nhiêu W?'
        }
      }
    }
  };
})();
