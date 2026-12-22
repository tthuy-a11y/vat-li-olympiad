/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO — CẤP ĐỘ 3 (LỚP 10–11 CHUYÊN THPT & OLYMPIC KHU VỰC)
   6 Chuyên đề (301..306) × 4 Bài phân bậc = 24 Bài chuyên khảo sâu
   Nguồn chuẩn: Olympic 30/4 • Duyên Hải & ĐBBB • F=ma (Mỹ) • BPhO (Anh) • Savchenko
   ========================================================================== */

(function () {
  const F = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;

  window.COMPILED_LEVEL_3 = [
    /* ======================================================================
       CHUYÊN ĐỀ 301: BẢO TOÀN ĐỘNG LƯỢNG – CƠ NĂNG & NÊM DI ĐỘNG
       ====================================================================== */
    {
      id: 301,
      grade: 3,
      domain: 'mech',
      curriculumRank: 1,
      traditions: ['us', 'vn', 'ru_eu'],
      topic: 'Dạng 1: Bảo Toàn Động Lượng – Cơ Năng & Hệ Nêm Di Động',
      shortTitle: 'Bảo Toàn Động Lượng – Cơ Năng & Nêm Di Động',
      title: 'Vật Nhỏ Trượt Lên Nêm Di Động Nhẵn Trên Sàn Ngang',
      exam: 'Kỳ thi F=ma (AAPT Mỹ) & Olympic Truyền Thống 30/4 Khối 10',
      stars: 4,
      vizId: 'phys_301_collide',
      vizTitle: 'Mô Hình Nêm Di Động & Va Chạm Đàn Hồi Trong Hệ Khối Tâm',
      vizGuideHtml: 'Kéo thanh trượt tỉ số khối lượng <code>M/m</code> hoặc tiến độ trượt để quan sát sự phân chia động năng tịnh tiến ngang và thế năng leo dốc trên nêm.',
      answerUnit: 'm',
      answerTolerance: { value: 1.2, relTol: 0.01, absTol: 0.01 },
      answerPlaceholder: 'Nhập độ cao cực đại hₘₐₓ...',
      acceptedAnswers: ['1.2', '6/5'],
      statementHtml: `<p>Trên mặt sàn nằm ngang hoàn toàn nhẵn có đặt một chiếc nêm khối lượng <code>M = 2 kg</code> đang đứng yên; mặt nghiêng nhẵn của nêm nối tiếp êm (không có gờ xung kích) với mặt sàn và đủ cao để vật không vọt qua đỉnh nêm. Một vật nhỏ khối lượng <code>m = 1 kg</code> trượt dọc theo sàn ngang với vận tốc ban đầu <code>v₀ = 6 m/s</code> tiến tới leo lên mặt nêm. Lấy gia tốc trọng trường <code>g = 10 m/s²</code>.</p><p>Tính độ cao cực đại <code>h<sub>max</sub></code> (theo đơn vị m) mà vật <code>m</code> đạt tới trên nêm so với mặt sàn.</p>`,
      hints: [
        'Hệ hai vật (m + M) có bảo toàn toàn bộ vectơ động lượng không, hay chỉ bảo toàn thành phần động lượng theo phương nằm ngang? Vì sao?',
        'Khi vật m leo tới độ cao cực đại trên nêm, vận tốc của vật m đối với nêm bằng bao nhiêu? Khi đó vận tốc đối với đất của m và M quan hệ thế nào?',
        'Kết hợp phương trình bảo toàn động lượng theo phương ngang để tìm vận tốc chung V và phương trình bảo toàn cơ năng để rút ra độ cao cực đại.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Khác với nêm gắn cố định vào sàn, nêm <code>M</code> tự do sẽ bị áp lực pháp tuyến của vật <code>m</code> đẩy trượt sang cùng chiều chuyển động. Vì thế, một phần động năng ban đầu của vật <code>m</code> bắt buộc phải chuyển thành động năng tịnh tiến ngang chung của cả hệ, vật không thể đổi toàn bộ <code>½mv₀²</code> thành thế năng <code>mgh</code>!</p><ol><li><b>Bước mở khóa 1 (Chọn trục bảo toàn động lượng):</b> Theo phương thẳng đứng, phản lực mặt sàn thay đổi để triệt tiêu gia tốc đứng của nêm nên động lượng đứng không bảo toàn. Theo phương nằm ngang, tổng ngoại lực bằng <code>0</code> nên động lượng ngang <code>p<sub>x</sub></code> bảo toàn nghiêm ngặt.</li><li><b>Bước mở khóa 2 (Điều kiện dừng tỉ đối tại đỉnh leo):</b> Tại điểm cao nhất <code>h<sub>max</sub></code>, vật <code>m</code> tạm dừng trượt dọc mặt nêm (<code>v<sub>m/M</sub> = 0</code>), tức cả vật và nêm có cùng một vận tốc ngang <code>V</code> đối với sàn.</li></ol>`,
      solutions: [
        {
          tab: 'Cách 1: Hệ quy chiếu Sàn ★',
          title: 'Bảo toàn động lượng theo phương ngang kết hợp bảo toàn cơ năng',
          bodyHtml: `<p><b>Bước 1 (Phân tích hệ &amp; điều kiện tại điểm cao nhất):</b> Xét hệ kín theo phương ngang gồm vật nhỏ <code>m</code> và nêm <code>M</code>. Mọi bề mặt đều nhẵn nên không có công của lực ma sát, cơ năng toàn phần của hệ được bảo toàn. Tại thời điểm vật <code>m</code> đạt độ cao cực đại <code>h<sub>max</sub></code>, vận tốc tỉ đối của <code>m</code> đối với nêm bằng <code>0</code> nên hai vật có cùng vận tốc ngang <code>V</code> đối với sàn.</p><p><b>Bước 2 (Thiết lập hệ hai định luật bảo toàn):</b> Áp dụng bảo toàn động lượng theo phương ngang và bảo toàn cơ năng:</p><div class="math-block">m·v₀ = (m + M)·V &nbsp;&nbsp;⇒&nbsp;&nbsp; V = ${F('m', 'm + M')}·v₀</div><div class="math-block">${F('1', '2')}m·v₀² = ${F('1', '2')}(m + M)·V² + m·g·h<sub>max</sub></div><p><b>Bước 3 (Biến đổi đại số &amp; thay số):</b> Thay <code>m = 1 kg</code>, <code>M = 2 kg</code>, <code>v₀ = 6 m/s</code> được vận tốc chung tại lúc đạt đỉnh:</p><div class="math-block">V = ${F('1 × 6', '1 + 2')} = 2 m/s</div><p>Thay vào phương trình cơ năng với <code>g = 10 m/s²</code>:</p><div class="math-block">${F('1', '2')}×1×6² = ${F('1', '2')}×(1 + 2)×2² + 1×10×h<sub>max</sub> &nbsp;&nbsp;⇒&nbsp;&nbsp; 18 = 6 + 10·h<sub>max</sub> &nbsp;&nbsp;⇒&nbsp;&nbsp; h<sub>max</sub> = 1.2 m</div><p><b>Bước 4 (Kiểm chứng giới hạn vật lý):</b> Công thức tổng quát <code>h<sub>max</sub> = [M/(m + M)]·v₀²/(2g)</code> có thứ nguyên chiều dài <code>(m²/s²)/(m/s²) = m</code>. Khi <code>M → ∞</code> (nêm cố định), <code>h<sub>max</sub> → v₀²/(2g) = 1.8 m</code>; khi <code>M = 2m</code>, vật chỉ leo được <code>2/3</code> độ cao đó, tức <code>1.2 m</code>.</p>`
        },
        {
          tab: 'Cách 2: Hệ khối tâm & Khối lượng rút gọn',
          title: 'Định lý König tách động năng khối tâm và động năng nội tại',
          bodyHtml: `<p><b>Bước 1 (Góc nhìn hệ khối tâm):</b> Theo định lý König, động năng toàn phần của hệ hai hạt luôn tách thành tổng động năng của khối tâm <code>K<sub>G</sub> = P<sub>x</sub>²/[2(m + M)]</code> và động năng chuyển động tương đối <code>K<sub>rel</sub> = ½μ·v<sub>rel</sub>²</code> với khối lượng rút gọn <code>μ = mM/(m + M)</code>.</p><p><b>Bước 2 (Suy ra ngay thế năng cực đại):</b> Vì động lượng ngang <code>P<sub>x</sub></code> bất biến nên <code>K<sub>G</sub></code> không bao giờ đổi! Chỉ có phần động năng tương đối ban đầu <code>K<sub>rel,0</sub></code> mới chuyển hóa hoàn toàn thành thế năng trọng trường tại lúc dừng tỉ đối:</p><div class="math-block">m·g·h<sub>max</sub> = ${F('1', '2')}μ·v₀² = ${F('1', '2')}·${F('m·M', 'm + M')}·v₀² &nbsp;&nbsp;⇒&nbsp;&nbsp; h<sub>max</sub> = ${F('M', 'm + M')}·${F('v₀²', '2g')} = ${F('2', '3')}×${F('36', '20')} = 1.2 m</div>`
        }
      ],
      finalAnswerHtml: 'Độ cao cực đại vật leo lên được trên nêm là <code>h<sub>max</sub> = 1.2 m</code>.',
      answerCalcHtml: '<code>V = (1×6)/(1+2) = 2 m/s</code>; <code>h<sub>max</sub> = (18 − 6)/(1×10) = 1.2 m</code>.',
      answerVerifyHtml: 'Kiểm tra năng lượng: Động năng đầu <code>18 J</code> = Động năng chung lúc lên đỉnh <code>½×3×2² = 6 J</code> + Thế năng <code>1×10×1.2 = 12 J</code> (khớp 100%).',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Sai lầm phổ biến nhất là ngộ nhận tại điểm cao nhất vật <code>m</code> đứng yên đối với đất nên viết <code>½mv₀² = mgh<sub>max</sub> ⇒ h = 1.8 m</code>. Thực tế, vật chỉ đứng yên <i>đối với nêm</i>, còn cả hai vẫn đang trôi ngang với vận tốc <code>V = 2 m/s</code> mang theo <code>6 J</code> động năng không thể chuyển thành thế năng.</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Sau khi đạt <code>h<sub>max</sub> = 1.2 m</code>, vật <code>m</code> sẽ trượt ngược xuống chân nêm giống hệt nửa sau của một va chạm hoàn toàn đàn hồi một chiều: vận tốc cuối của vật là <code>v' = [(m − M)/(m + M)]v₀ = −2 m/s</code> (bật ngược lại) và của nêm là <code>V' = [2m/(m + M)]v₀ = +4 m/s</code>.</p>`,

      exam2: {
        title: 'Vật Nhỏ Trượt Từ Đỉnh Mặt Cong Nhẵn Của Nêm Đang Đứng Yên',
        exam: 'Tuyển tập Savchenko (Nga) & Trại hè Duyên Hải Bắc Bộ Khối 10',
        twistSummary: 'Đảo chiều bài toán từ thế năng sang động năng: hệ ban đầu đứng yên có động lượng ngang bằng 0, khi vật rời chân mặt cong tiếp tuyến ngang thì nêm giật lùi về phía ngược lại.',
        answerUnit: 'm/s',
        answerTolerance: { value: 6, relTol: 0.01, absTol: 0.05 },
        answerPlaceholder: 'Nhập tốc độ v của vật m...',
        acceptedAnswers: ['6', '6.0'],
        statementHtml: `<p>Một chiếc nêm khối lượng <code>M = 3 kg</code> có rãnh cong nhẵn đặt đứng yên trên mặt sàn nằm ngang hoàn toàn nhẵn; phần cuối ở chân rãnh cong uốn tiếp tuyến nằm ngang sát mặt sàn. Từ độ cao <code>H = 2.4 m</code> trên rãnh (so với chân rãnh), người ta thả nhẹ không vận tốc đầu một vật nhỏ khối lượng <code>m = 1 kg</code>. Lấy <code>g = 10 m/s²</code>.</p><p>Tính tốc độ <code>v</code> (theo đơn vị m/s) của vật <code>m</code> đối với mặt sàn ngay khi vật vừa trượt rời khỏi chân nêm.</p>`,
        hints: [
          'Ban đầu cả vật m và nêm M đều đứng yên nên tổng động lượng theo phương ngang của hệ bằng bao nhiêu?',
          'Ngay khi vật m trượt ra khỏi chân rãnh tiếp tuyến ngang với tốc độ v sang một phía, nêm M phải chuyển động giật lùi sang phía ngược lại với tốc độ V liên hệ thế nào với v?',
          'Viết phương trình bảo toàn cơ năng m·g·H = ½m·v² + ½M·V² và khử V để tìm v.'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Vì rãnh uốn tiếp tuyến ngang ở chân nêm nên tại khoảnh khắc rời nêm, vận tốc tuyệt đối của cả vật <code>m</code> lẫn nêm <code>M</code> đều thuần túy nằm ngang và ngược chiều nhau.</p><ol><li><b>Liên hệ giật lùi:</b> Từ <code>m·v − M·V = 0</code> suy ra <code>V = (m/M)v = v/3</code> — vật nhẹ hơn 3 lần nên chạy nhanh gấp 3 lần nêm và nhận phần lớn cơ năng.</li><li><b>Phân chia thế năng:</b> Động năng phân bố tỉ lệ nghịch với khối lượng: <code>K<sub>m</sub> / K<sub>M</sub> = M / m = 3 : 1</code>.</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Bảo toàn động lượng theo phương ngang):</b> Chọn chiều dương nằm ngang theo chiều vật <code>m</code> trượt ra khỏi chân nêm. Trước và trong suốt quá trình trượt, hệ không chịu ngoại lực ngang nên:</p><div class="math-block">0 = m·v − M·V &nbsp;&nbsp;⇒&nbsp;&nbsp; V = ${F('m', 'M')}·v = ${F('1', '3')}v</div><p><b>Bước 2 (Bảo toàn cơ năng toàn phần):</b> Không có ma sát nên toàn bộ độ giảm thế năng của vật <code>m</code> chuyển thành tổng động năng của vật và nêm:</p><div class="math-block">m·g·H = ${F('1', '2')}m·v² + ${F('1', '2')}M·V² = ${F('1', '2')}m·v²·(1 + ${F('m', 'M')})</div><p><b>Bước 3 (Thay số tìm kết quả):</b> Với <code>m = 1 kg</code>, <code>M = 3 kg</code>, <code>H = 2.4 m</code>, <code>g = 10 m/s²</code>:</p><div class="math-block">1×10×2.4 = ${F('1', '2')}×1×v²×(1 + ${F('1', '3')}) &nbsp;&nbsp;⇒&nbsp;&nbsp; 24 = ${F('2', '3')}v² &nbsp;&nbsp;⇒&nbsp;&nbsp; v² = 36 &nbsp;&nbsp;⇒&nbsp;&nbsp; v = 6 m/s</div>`,
        secondWayHtml: `<p><b>Cách 2 (Tỉ lệ chia động năng theo nghịch đảo khối lượng):</b> Do <code>p<sub>m</sub> = p<sub>M</sub> = p</code> và <code>K = p²/(2m)</code> nên <code>K<sub>m</sub> : K<sub>M</sub> = M : m = 3 : 1</code>. Tổng động năng là <code>m·g·H = 24 J</code> nên vật <code>m</code> chiếm đúng <code>3/(3 + 1) = 3/4</code> cơ năng: <code>K<sub>m</sub> = (3/4)×24 = 18 J ⇒ ½×1×v² = 18 ⇒ v = 6 m/s</code>.</p>`,
        finalAnswerHtml: 'Tốc độ của vật nhỏ đối với sàn khi rời chân nêm là <code>v = 6 m/s</code> (nêm giật lùi với tốc độ <code>V = 2 m/s</code>).',
        answerCalcHtml: '<code>24 = (2/3)v² ⇒ v = √36 = 6 m/s</code>.',
        answerVerifyHtml: 'Động lượng ngang: <code>1×6 − 3×2 = 0</code>; Cơ năng: <code>½×1×6² + ½×3×2² = 18 + 6 = 24 J = 1×10×2.4 J</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm vận tốc tỉ đối với vận tốc đối với đất</div><p>Nhiều thí sinh gọi <code>v</code> là vận tốc của vật <i>so với nêm</i> rồi viết <code>m·v = M·V</code>, dẫn tới sai phương trình động lượng (định luật bảo toàn động lượng chỉ đúng khi mọi vận tốc đều quy chiếu về cùng một hệ quán tính gắn với mặt đất: <code>v<sub>đất</sub> = v<sub>tỉ đối</sub> − V</code>).</p>`
      },

      exam3: {
        title: 'Hai Xe Đuổi Nhau Va Chạm Qua Đệm Lò Xo Đàn Hồi',
        exam: 'British Physics Olympiad (BPhO Round 1) & F=ma',
        twistSummary: 'Mở rộng từ hệ vật–nêm sang tương tác đàn hồi một chiều có hai vận tốc đầu khác 0, khai thác cực đại thế năng đàn hồi tại thời điểm hai xe có cùng vận tốc khối tâm.',
        answerUnit: 'cm',
        answerTolerance: { value: 30, relTol: 0.01, absTol: 0.2 },
        answerPlaceholder: 'Nhập độ nén cực đại Δxₘₐₓ (cm)...',
        acceptedAnswers: ['30', '30.0'],
        statementHtml: `<p>Trên một đường ray thẳng nằm ngang hoàn toàn nhẵn, xe lăn thứ nhất có khối lượng <code>m₁ = 2 kg</code> chuyển động với vận tốc <code>v₁ = 8 m/s</code> đuổi theo xe lăn thứ hai có khối lượng <code>m₂ = 6 kg</code> đang chạy cùng chiều phía trước với vận tốc <code>v₂ = 2 m/s</code>. Phía đuôi xe <code>m₂</code> có gắn một lò xo giảm chấn nhẹ có độ cứng <code>k = 600 N/m</code>.</p><p>Tính độ nén cực đại <code>Δx<sub>max</sub></code> (theo đơn vị cm) của lò xo trong quá trình hai xe tương tác.</p>`,
        hints: [
          'Lò xo tiếp tục bị nén thêm chừng nào xe sau m₁ còn chạy nhanh hơn xe trước m₂. Vậy độ nén đạt cực đại tại khoảnh khắc nào?',
          'Áp dụng bảo toàn động lượng tìm vận tốc chung V của hai xe ở thời điểm lò xo nén cực đại.',
          'Phần chênh lệch giữa tổng động năng ban đầu và tổng động năng tại lúc cùng vận tốc V chính là thế năng đàn hồi cực đại ½k·(Δxₘₐₓ)².'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Khoảng cách giữa hai xe giảm dần khi <code>v₁ &gt; v₂</code> và tăng trở lại khi <code>v₁ &lt; v₂</code>. Điểm đổi chiều khoảng cách (lò xo ngắn nhất) xảy ra chính xác khi <code>v₁' = v₂' = V</code>.</p><ol><li><b>Tính nhanh bằng khối lượng rút gọn:</b> Thế năng đàn hồi cực đại bằng đúng động năng tương đối ban đầu <code>½μ(v₁ − v₂)²</code> với <code>μ = m₁m₂/(m₁ + m₂)</code>.</li><li><b>Đổi đơn vị chuẩn SI:</b> Sau khi tìm <code>Δx<sub>max</sub></code> theo mét, nhân <code>100</code> để ra xăng-ti-mét theo yêu cầu đề bài.</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Vận tốc khối tâm tại lúc nén cực đại):</b> Khi lò xo nén nhiều nhất, hai xe có cùng vận tốc <code>V</code>. Bảo toàn động lượng trên ray nhẵn cho:</p><div class="math-block">V = ${F('m₁v₁ + m₂v₂', 'm₁ + m₂')} = ${F('2×8 + 6×2', '2 + 6')} = ${F('28', '8')} = 3.5 m/s</div><p><b>Bước 2 (Bảo toàn cơ năng hệ hai xe – lò xo):</b> Tổng động năng ban đầu và động năng tại lúc nén cực đại lần lượt là:</p><div class="math-block">K₀ = ${F('1', '2')}×2×8² + ${F('1', '2')}×6×2² = 64 + 12 = 76 J</div><div class="math-block">K<sub>chung</sub> = ${F('1', '2')}(2 + 6)×3.5² = 4 × 12.25 = 49 J</div><p><b>Bước 3 (Tính độ nén cực đại):</b> Thế năng đàn hồi cực đại <code>W<sub>đh,max</sub> = K₀ − K<sub>chung</sub> = 76 − 49 = 27 J</code>:</p><div class="math-block">${F('1', '2')}k·Δx<sub>max</sub>² = 27 &nbsp;&nbsp;⇒&nbsp;&nbsp; Δx<sub>max</sub> = √(${F('2 × 27', '600')}) = √0.09 = 0.30 m = 30 cm</div>`,
        secondWayHtml: `<p><b>Cách 2 (Công thức khối lượng rút gọn 1 dòng):</b> Khối lượng rút gọn của hệ là <code>μ = (2×6)/(2 + 6) = 1.5 kg</code>; vận tốc tương đối ban đầu <code>v<sub>rel</sub> = 8 − 2 = 6 m/s</code>. Suy ra <code>½k·Δx<sub>max</sub>² = ½μ·v<sub>rel</sub>² ⇒ 600·Δx<sub>max</sub>² = 1.5 × 36 = 54 ⇒ Δx<sub>max</sub> = 0.30 m = 30 cm</code>.</p>`,
        finalAnswerHtml: 'Độ nén cực đại của lò xo trong quá trình va chạm là <code>Δx<sub>max</sub> = 30 cm</code>.',
        answerCalcHtml: '<code>W<sub>đh,max</sub> = 76 − 49 = 27 J ⇒ Δx<sub>max</sub> = √(54/600) = 0.3 m = 30 cm</code>.',
        answerVerifyHtml: 'Thế năng lò xo <code>½×600×0.3² = 27 J</code> cộng động năng khối tâm <code>49 J</code> bằng đúng <code>76 J</code> ban đầu.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên đổi đơn vị cm và cộng sai dấu vận tốc tương đối</div><p>Hai lỗi mất điểm đáng tiếc nhất là: (1) ghi đáp số <code>0.3</code> trong khi đề hỏi đơn vị <code>cm</code> (<code>30 cm</code>), và (2) lấy <code>v<sub>rel</sub> = v₁ + v₂ = 10 m/s</code> thay vì hiệu <code>v₁ − v₂ = 6 m/s</code> cho hai xe chạy cùng chiều.</p>`
      },

      exam4: {
        title: 'Con Lắc Thử Đạn Treo Trên Xe Goòng Trượt Tự Do (Hai Nhịp Bảo Toàn)',
        exam: 'Đề chọn HSG Olympic 30/4 Khối 10 & USAPhO',
        twistSummary: 'Bài toán đa giai đoạn kinh điển: giai đoạn đạn cắm vào quả cầu có hao hụt cơ năng và xe goòng chưa kịp nhận xung lượng; giai đoạn dây văng lên mới kéo xe goòng chuyển động cùng.',
        answerUnit: '°',
        answerTolerance: { value: 60, relTol: 0.01, absTol: 0.3 },
        answerPlaceholder: 'Nhập góc lệch cực đại θₘₐₓ (độ)...',
        acceptedAnswers: ['60', '60.0'],
        statementHtml: `<p>Một xe goòng khối lượng <code>M = 3 kg</code> đứng yên và có thể trượt không ma sát trên đường ray thẳng nằm ngang. Từ trần xe có treo một quả cầu gỗ nhỏ khối lượng <code>m₁ = 1.5 kg</code> bằng sợi dây nhẹ không dãn chiều dài <code>L = 0.96 m</code>. Một viên đạn khối lượng <code>m₀ = 0.5 kg</code> bay theo phương ngang dọc theo ray với vận tốc <code>v₀ = 16 m/s</code> tới xuyên vào và nằm lại trong quả cầu gỗ (thời gian va chạm xuyên cực ngắn). Lấy <code>g = 10 m/s²</code>.</p><p>Tính góc lệch cực đại <code>θ<sub>max</sub></code> (theo đơn vị độ) của sợi dây so với phương thẳng đứng sau va chạm.</p>`,
        hints: [
          'Trong khoảnh khắc va chạm cực ngắn khi dây còn thẳng đứng, sợi dây có truyền được lực kéo nằm ngang nào lên trần xe M không? Vậy vận tốc của xe M ngay sau va chạm bằng bao nhiêu?',
          'Tách rõ Giai đoạn 1 (va chạm mềm giữa đạn m₀ và quả cầu m₁ để tìm vận tốc ngang u ngay sau va chạm) và Giai đoạn 2 (quả cầu gộp m₀ + m₁ văng lên kéo xe M chạy ngang).',
          'Ở Giai đoạn 2 cơ năng mới được bảo toàn! Tại góc lệch cực đại θₘₐₓ, cả xe M và khối (m₀ + m₁) có cùng vận tốc ngang V.'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Đây là bài toán phân biệt đẳng cấp thí sinh Olympiad vì có <b>hai giai đoạn với hệ vật và định luật bảo toàn khác nhau</b>:</p><ol><li><b>Giai đoạn 1 (Va chạm mềm tức thời <code>Δt → 0</code>):</b> Dây treo đang thẳng đứng nên lực căng dây chỉ có phương thẳng đứng, xe <code>M</code> không chịu xung lực ngang nên vẫn đứng yên (<code>V<sub>xe,0</sub> = 0</code>). Chỉ hệ con <code>(m₀ + m₁)</code> trao đổi động lượng và tỏa nhiệt biến dạng!</li><li><b>Giai đoạn 2 (Đung đưa không ma sát):</b> Khi dây bắt đầu nghiêng góc <code>θ</code>, thành phần ngang <code>T·sinθ</code> mới kéo xe <code>M</code> tăng tốc. Lúc này cơ năng của toàn hệ <code>(m₀ + m₁ + M)</code> được bảo toàn tới tận góc lệch cực đại <code>θ<sub>max</sub></code>.</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Giai đoạn 1 — Va chạm mềm tức thời tại vị trí dây thẳng đứng):</b> Đặt <code>m<sub>g</sub> = m₀ + m₁ = 0.5 + 1.5 = 2.0 kg</code>. Trong thời gian va chạm cực ngắn, xe <code>M</code> chưa dịch chuyển và lực căng dây thẳng đứng không gây xung lượng ngang lên xe, nên xe <code>M</code> vẫn có vận tốc <code>0</code>, còn khối cầu–đạn nhận vận tốc ngang <code>u</code>:</p><div class="math-block">m₀·v₀ = (m₀ + m₁)·u &nbsp;&nbsp;⇒&nbsp;&nbsp; u = ${F('0.5 × 16', '2.0')} = 4.0 m/s</div><p><b>Bước 2 (Giai đoạn 2 — Hệ cầu–đạn và xe chuyển động tới góc lệch cực đại):</b> Tại <code>θ<sub>max</sub></code>, vận tốc tỉ đối của khối <code>m<sub>g</sub></code> đối với xe bằng <code>0</code> nên cả hệ có cùng vận tốc ngang <code>V</code>. Bảo toàn động lượng ngang cho toàn hệ:</p><div class="math-block">m<sub>g</sub>·u = (m<sub>g</sub> + M)·V &nbsp;&nbsp;⇒&nbsp;&nbsp; V = ${F('2.0 × 4.0', '2.0 + 3.0')} = 1.6 m/s</div><p><b>Bước 3 (Bảo toàn cơ năng trong Giai đoạn 2):</b> Độ giảm động năng trong Giai đoạn 2 chuyển thành thế năng nâng khối <code>m<sub>g</sub></code> lên độ cao <code>Δh = L(1 − cosθ<sub>max</sub>)</code>:</p><div class="math-block">${F('1', '2')}m<sub>g</sub>·u² = ${F('1', '2')}(m<sub>g</sub> + M)·V² + m<sub>g</sub>·g·L·(1 − cosθ<sub>max</sub>)</div><div class="math-block">${F('1', '2')}×2×4² = ${F('1', '2')}×5×1.6² + 2×10×0.96×(1 − cosθ<sub>max</sub>) &nbsp;&nbsp;⇒&nbsp;&nbsp; 16 = 6.4 + 19.2·(1 − cosθ<sub>max</sub>)</div><div class="math-block">1 − cosθ<sub>max</sub> = ${F('9.6', '19.2')} = 0.5 &nbsp;&nbsp;⇒&nbsp;&nbsp; cosθ<sub>max</sub> = 0.5 &nbsp;&nbsp;⇒&nbsp;&nbsp; θ<sub>max</sub> = 60°</div>`,
        secondWayHtml: `<p><b>Cách 2 (Khối lượng rút gọn trong Giai đoạn 2):</b> Sau khi tìm <code>u = 4.0 m/s</code>, xét hệ hai vật <code>m<sub>g</sub> = 2 kg</code> và <code>M = 3 kg</code> có khối lượng rút gọn <code>μ = (2×3)/(2 + 3) = 1.2 kg</code>. Thế năng cực đại bằng động năng tương đối đầu Giai đoạn 2: <code>m<sub>g</sub>gL(1 − cosθ<sub>max</sub>) = ½μ·u² = ½×1.2×16 = 9.6 J ⇒ 1 − cosθ<sub>max</sub> = 9.6 / 19.2 = 0.5 ⇒ θ<sub>max</sub> = 60°</code>.</p>`,
        finalAnswerHtml: 'Góc lệch cực đại của sợi dây so với phương thẳng đứng là <code>θ<sub>max</sub> = 60°</code>.',
        answerCalcHtml: '<code>u = 4 m/s</code>; <code>V = 1.6 m/s</code>; <code>1 − cosθ<sub>max</sub> = (16 − 6.4)/19.2 = 0.5 ⇒ θ<sub>max</sub> = 60°</code>.',
        answerVerifyHtml: 'Động lượng ngang luôn bằng <code>0.5×16 = 2.0×4.0 = 5.0×1.6 = 8.0 kg·m/s</code> ở cả 3 mốc thời gian! (Nhiệt tỏa ra ở Giai đoạn 1 là <code>½×0.5×16² − 16 = 48 J</code>).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy kép chết người của Bài 4</div><p><b>Bẫy 1:</b> Áp dụng bảo toàn cơ năng từ lúc viên đạn chưa va chạm (quên mất <code>48 J</code> cơ năng đã biến thành nhiệt khi đạn găm vào gỗ!). <b>Bẫy 2:</b> Quên xe <code>M</code> trôi tự do ở Giai đoạn 2 nên viết <code>u² = 2gL(1 − cosθ) ⇒ 1 − cosθ = 16/19.2 = 5/6</code> (ra góc sai <code>80.4°</code> thay vì <code>60°</code>).</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 302: CHU TRÌNH KHÍ LÝ TƯỞNG p–V & HIỆU SUẤT NHIỆT
       ====================================================================== */
    {
      id: 302,
      grade: 3,
      domain: 'thermo',
      curriculumRank: 2,
      traditions: ['vn', 'ru_eu'],
      topic: 'Dạng 2: Chu Trình Khí Lý Tưởng Trên Giản Đồ p–V & Hiệu Suất Động Cơ Nhiệt',
      shortTitle: 'Chu Trình Khí Lý Tưởng p–V & Hiệu Suất Nhiệt',
      title: 'Hiệu Suất Chu Trình Chữ Nhật Của Khí Lý Tưởng Đơn Nguyên Tử',
      exam: 'Olympic Truyền Thống 30/4 & Trại hè Hùng Vương – Duyên Hải Khối 10',
      stars: 4,
      vizId: 'phys_302_pvcycle',
      vizTitle: 'Giản Đồ Trạng Thái p–V, Công Chu Trình & Phân Tích Dòng Nhiệt δQ',
      vizGuideHtml: 'Kéo thanh trượt tiến trình trạng thái trên mặt phẳng <code>p–V</code> để theo dõi diện tích sinh công, đường đẳng nhiệt đi qua trạng thái và dấu của nhiệt lượng trao đổi.',
      answerUnit: '%',
      answerTolerance: { value: 12.5, relTol: 0.01, absTol: 0.05 },
      answerPlaceholder: 'Nhập hiệu suất chu trình η (%)...',
      acceptedAnswers: ['12.5', '25/2'],
      statementHtml: `<p>Một lượng khí lý tưởng đơn nguyên tử (bậc tự do <code>i = 3</code>, nội năng <code>U = (3/2)nRT</code>) thực hiện một chu trình thuận chiều kim đồng hồ <code>1 → 2 → 3 → 4 → 1</code> có dạng hình chữ nhật trên giản đồ áp suất – thể tích <code>p–V</code> gồm 4 quá trình nối tiếp:</p><ul><li><code>1 → 2</code>: Đẳng tích ở thể tích <code>V₁ = 2V₀</code>, áp suất tăng từ <code>p₀</code> lên <code>2p₀</code>;</li><li><code>2 → 3</code>: Đẳng áp ở áp suất <code>2p₀</code>, thể tích dãn nở từ <code>2V₀</code> lên <code>3V₀</code>;</li><li><code>3 → 4</code>: Đẳng tích ở thể tích <code>V₃ = 3V₀</code>, áp suất giảm từ <code>2p₀</code> xuống <code>p₀</code>;</li><li><code>4 → 1</code>: Đẳng áp ở áp suất <code>p₀</code>, thể tích nén từ <code>3V₀</code> về <code>2V₀</code>.</li></ul><p>Tính hiệu suất nhiệt <code>η</code> (theo đơn vị %) của chu trình động cơ nhiệt này.</p>`,
      hints: [
        'Công cơ học thuần A mà khối khí sinh ra trong cả chu trình khép kín bằng đại lượng hình học nào trên giản đồ p–V?',
        'Trong 4 nhánh của chu trình chữ nhật, nhánh nào khí NHẬN nhiệt (Q > 0) và nhánh nào khí TỎA nhiệt (Q < 0)? Lưu ý hiệu suất η = A / Q(nhận) chỉ tính tổng nhiệt lượng trên các nhánh nhận nhiệt!',
        'Dùng pV = nRT để biểu diễn mọi đại lượng A, Q₁₂ = ΔU₁₂ và Q₂₃ = ΔU₂₃ + A₂₃ theo đơn vị chung p₀V₀ rồi lập tỉ số.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trong một chu trình khép kín <code>ΔU<sub>chu trình</sub> = 0</code> nên <code>A = Q<sub>nhận</sub> − |Q<sub>tỏa</sub>|</code>. Tuy nhiên hiệu suất động cơ nhiệt đo tỉ lệ chuyển hóa năng lượng đốt nhiên liệu (chỉ phần <code>Q<sub>nhận</sub> &gt; 0</code> từ nguồn nóng) thành công có ích, tuyệt đối không lấy tổng đại số nhiệt lượng làm mẫu số!</p><ol><li><b>Đổi toàn bộ về tích <code>pV</code>:</b> Với khí đơn nguyên tử, <code>U = (3/2)pV</code> nên đẳng tích nhận nhiệt <code>Q<sub>V</sub> = (3/2)V·Δp</code>, còn đẳng áp nhận nhiệt <code>Q<sub>p</sub> = (5/2)p·ΔV</code>.</li><li><b>Kiểm tra dấu 4 nhánh:</b> <code>1 → 2</code> (tăng <code>p</code> ở <code>V</code> cố định ⇒ <code>T</code> tăng, <code>A = 0 ⇒ Q &gt; 0</code>); <code>2 → 3</code> (tăng <code>V</code> ở <code>p</code> cố định ⇒ <code>T</code> tăng, <code>A &gt; 0 ⇒ Q &gt; 0</code>); hai nhánh <code>3 → 4</code> và <code>4 → 1</code> đều có <code>ΔU &lt; 0</code> và <code>A ≤ 0</code> nên thuần túy tỏa nhiệt (<code>Q &lt; 0</code>).</li></ol>`,
      solutions: [
        {
          tab: 'Cách 1: Nguyên lý I & Diện tích p–V ★',
          title: 'Biểu diễn công chu trình và nhiệt thu qua tích chuẩn p₀V₀',
          bodyHtml: `<p><b>Bước 1 (Tính công có ích của chu trình):</b> Chu trình <code>1 → 2 → 3 → 4 → 1</code> đi theo chiều kim đồng hồ trên mặt phẳng <code>p–V</code> nên khí sinh công dương bằng đúng diện tích hình chữ nhật giới hạn bởi chu trình:</p><div class="math-block">A = (2p₀ − p₀)·(3V₀ − 2V₀) = p₀V₀</div><p><b>Bước 2 (Phân loại dấu nhiệt lượng &amp; tính tổng nhiệt nhận <code>Q<sub>nhận</sub></code>):</b> Với khí lý tưởng đơn nguyên tử (<code>C<sub>V</sub> = 3R/2</code>, <code>C<sub>p</sub> = 5R/2</code>) và phương trình trạng thái <code>nRT = pV</code>:</p><ul><li>Quá trình đẳng tích <code>1 → 2</code> (<code>A₁₂ = 0</code>): <code>Q₁₂ = ΔU₁₂ = (3/2)·(2V₀)·(2p₀ − p₀) = 3p₀V₀ &gt; 0</code> (nhận nhiệt).</li><li>Quá trình đẳng áp <code>2 → 3</code>: <code>Q₂₃ = ΔU₂₃ + A₂₃ = (5/2)·(2p₀)·(3V₀ − 2V₀) = 5p₀V₀ &gt; 0</code> (nhận nhiệt).</li><li>Quá trình <code>3 → 4</code> (<code>Q₃₄ = −4.5p₀V₀ &lt; 0</code>) và <code>4 → 1</code> (<code>Q₄₁ = −2.5p₀V₀ &lt; 0</code>) đều tỏa nhiệt cho nguồn lạnh.</li></ul><p>Tổng nhiệt lượng khối khí nhận từ nguồn nóng trong một chu trình là:</p><div class="math-block">Q<sub>nhận</sub> = Q₁₂ + Q₂₃ = 3p₀V₀ + 5p₀V₀ = 8p₀V₀</div><p><b>Bước 3 (Tính hiệu suất nhiệt):</b></p><div class="math-block">η = ${F('A', 'Q<sub>nhận</sub>')} = ${F('p₀V₀', '8p₀V₀')} = ${F('1', '8')} = 0.125 = 12.5%</div><p><b>Bước 4 (Kiểm chứng bảo toàn năng lượng):</b> Tổng nhiệt tỏa ra là <code>|Q<sub>tỏa</sub>| = 4.5p₀V₀ + 2.5p₀V₀ = 7p₀V₀</code>. Hiệu <code>Q<sub>nhận</sub> − |Q<sub>tỏa</sub>| = 8p₀V₀ − 7p₀V₀ = p₀V₀ = A</code> (khớp tuyệt đối Nguyên lý I!).</p>`
        },
        {
          tab: 'Cách 2: Theo nhiệt độ tuyệt đối các đỉnh',
          title: 'Quy đổi 4 đỉnh về nhiệt độ gốc T₀ = p₀V₀/(nR)',
          bodyHtml: `<p><b>Bước 1 (Đặt nhiệt độ chuẩn <code>T₀ = p₀V₀/(nR)</code>):</b> Từ <code>T = pV/(nR)</code> ta đọc ngay nhiệt độ 4 đỉnh chu trình: <code>T₁ = 2T₀</code>, <code>T₂ = 4T₀</code>, <code>T₃ = 6T₀</code>, <code>T₄ = 3T₀</code>.</p><p><b>Bước 2 (Tính theo nhiệt dung mol):</b> <code>Q₁₂ = nC<sub>V</sub>(T₂ − T₁) = n(3R/2)(2T₀) = 3nRT₀</code>; <code>Q₂₃ = nC<sub>p</sub>(T₃ − T₂) = n(5R/2)(2T₀) = 5nRT₀</code> ⇒ <code>Q<sub>nhận</sub> = 8nRT₀</code>. Mặt khác tổng nhiệt cả vòng <code>A = Q₁₂ + Q₂₃ + Q₃₄ + Q₄₁ = nR[1.5(2 − 3) + 2.5(2 − 1)]T₀ = 1.0·nRT₀</code> ⇒ <code>η = 1/8 = 12.5%</code>.</p>`
        }
      ],
      finalAnswerHtml: 'Hiệu suất nhiệt của chu trình là <code>η = 12.5%</code>.',
      answerCalcHtml: '<code>A = p₀V₀</code>; <code>Q<sub>nhận</sub> = 3p₀V₀ + 5p₀V₀ = 8p₀V₀ ⇒ η = 1/8 = 12.5%</code>.',
      answerVerifyHtml: 'So sánh giới hạn Carnot giữa <code>T<sub>min</sub> = 2T₀</code> và <code>T<sub>max</sub> = 6T₀</code>: <code>η = 12.5% &lt; η<sub>Carnot</sub> = 1 − 2/6 = 66.7%</code> (thỏa mãn Nguyên lý II Nhiệt động lực học!).',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Hai lỗi sai kinh điển: (1) Quên cộng công dãn nở ở quá trình đẳng áp <code>2 → 3</code> (dùng nhầm <code>3/2</code> thay vì <code>5/2</code> làm ra <code>Q₂₃ = 3p₀V₀</code>); (2) Cộng cả phần nhiệt âm <code>Q₃₄, Q₄₁</code> vào mẫu số <code>Q<sub>nhận</sub></code> (nếu làm vậy sẽ ra <code>A/A = 100%</code> vi phạm định luật II!).</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Mọi chu trình thực tế không gồm hai đường đẳng nhiệt và hai đường đoạn nhiệt đều có hiệu suất nhỏ hơn nhiều so với hiệu suất Carnot ứng với cặp nhiệt độ cực trị <code>(T<sub>min</sub>, T<sub>max</sub>)</code> của chính chu trình đó.</p>`,

      exam2: {
        title: 'Nhiệt Độ Cực Đại Trên Đoạn Biến Đổi Tuyến Tính Giảm Áp p–V',
        exam: 'Tuyển tập Kvant – Savchenko & Đề HSG Tỉnh Lớp 10 Chuyên',
        twistSummary: 'Khảo sát một đoạn thẳng nối hai trạng thái cùng nhiệt độ (3p₀, V₀) và (p₀, 3V₀): hai đầu mút có nhiệt độ bằng nhau nhưng quá trình KHÔNG phải đẳng nhiệt mà vồng lên đạt đỉnh parabol ở trung điểm!',
        answerUnit: 'K',
        answerTolerance: { value: 1200, relTol: 0.005, absTol: 2 },
        answerPlaceholder: 'Nhập nhiệt độ cực đại Tₘₐₓ (K)...',
        acceptedAnswers: ['1200'],
        statementHtml: `<p>Một mol khí lý tưởng thực hiện chu trình tam giác vuông <code>1 → 2 → 3 → 1</code> trên giản đồ <code>p–V</code>: từ trạng thái <code>1 (p₀, V₀)</code> có nhiệt độ tuyệt đối <code>T₁ = 300 K</code>, khí được đun nóng đẳng tích tới trạng thái <code>2 (3p₀, V₀)</code>, sau đó dãn nở theo <b>đường thẳng</b> trên giản đồ <code>p–V</code> tới trạng thái <code>3 (p₀, 3V₀)</code> rồi nén đẳng áp về lại trạng thái <code>1</code>.</p><p>Tính nhiệt độ tuyệt đối cực đại <code>T<sub>max</sub></code> (theo đơn vị K) mà khối khí đạt được trong suốt chu trình.</p>`,
        hints: [
          'Nhiệt độ T tỉ lệ thuận với tích p·V. Trong cả chu trình tam giác, các điểm có tích p·V lớn nhất chắc chắn nằm trên cạnh huyền 2 → 3!',
          'Viết phương trình đường thẳng nối điểm 2(V₀, 3p₀) và điểm 3(3V₀, p₀) dưới dạng p/p₀ + V/V₀ = hằng số.',
          'Biểu diễn T theo biến số x = V/V₀ để thu được tam thức bậc hai T(x) = T₁·x·(4 − x) và tìm đỉnh parabol.'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Các đường đẳng nhiệt <code>pV = const</code> là những nhánh hypebol lõm hướng lên trên, còn đoạn thẳng <code>2 → 3</code> là dây cung cắt ngang qua các hypebol cao hơn rồi mới quay xuống gặp lại hypebol <code>pV = 3p₀V₀</code> tại điểm <code>3</code>. Tiếp điểm của đoạn thẳng với hypebol cao nhất nằm ngay tại trung điểm hình học!</p>`,
        solutionHtml: `<p><b>Bước 1 (Thiết lập phương trình đường thẳng <code>2 → 3</code>):</b> Đặt biến không thứ nguyên <code>x = V/V₀ ∈ [1; 3]</code> và <code>y = p/p₀</code>. Đường thẳng đi qua <code>(1; 3)</code> và <code>(3; 1)</code> có phương trình:</p><div class="math-block">x + y = 4 &nbsp;&nbsp;⇒&nbsp;&nbsp; ${F('p', 'p₀')} = 4 − ${F('V', 'V₀')} = 4 − x</div><p><b>Bước 2 (Hàm nhiệt độ theo thể tích):</b> Từ phương trình Clapeyron–Mendeleev <code>T / T₁ = (pV) / (p₀V₀) = x·y</code>:</p><div class="math-block">T(x) = T₁·x·(4 − x) = T₁·[4 − (x − 2)²]</div><p><b>Bước 3 (Tìm cực đại trên đoạn <code>[1; 3]</code>):</b> Biểu thức đạt giá trị lớn nhất khi <code>x = 2</code> (tức tại trung điểm <code>V = 2V₀, p = 2p₀</code> thuộc đoạn <code>[1; 3]</code>):</p><div class="math-block">T<sub>max</sub> = 4·T₁ = 4 × 300 = 1200 K</div>`,
        secondWayHtml: `<p><b>Cách 2 (Bất đẳng thức AM–GM nhanh):</b> Trên đoạn <code>2 → 3</code> ta có <code>p/p₀ + V/V₀ = 4</code> với <code>p, V &gt; 0</code>. Theo bất đẳng thức Cauchy: <code>(p/p₀)·(V/V₀) ≤ [(p/p₀ + V/V₀)/2]² = (4/2)² = 4</code>. Dấu bằng xảy ra tại <code>p/p₀ = V/V₀ = 2</code> (hợp lệ trên đoạn <code>[1; 3]</code>), suy ra <code>T<sub>max</sub> = 4T₁ = 1200 K</code>.</p>`,
        finalAnswerHtml: 'Nhiệt độ cực đại của khối khí trong chu trình là <code>T<sub>max</sub> = 1200 K</code> (đạt tại trung điểm <code>p = 2p₀, V = 2V₀</code>).',
        answerCalcHtml: '<code>T<sub>max</sub> = 4 × T₁ = 4 × 300 = 1200 K</code>.',
        answerVerifyHtml: 'Tại hai đầu mút <code>2</code> và <code>3</code> chỉ có <code>T₂ = T₃ = 3T₁ = 900 K</code>, thấp hơn hẳn đỉnh giữa <code>1200 K</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Ngộ nhận hai đầu cùng nhiệt độ thì cả đoạn là đẳng nhiệt</div><p>Rất nhiều học sinh thấy <code>p₂V₂ = 3p₀V₀ = p₃V₃</code> liền kết luận quá trình <code>2 → 3</code> có nhiệt độ không đổi <code>900 K</code>! Hãy nhớ: đường đẳng nhiệt trên mặt phẳng <code>p–V</code> là đường cong hypebol <code>p = const/V</code> chứ không bao giờ là đoạn thẳng.</p>`
      },

      exam3: {
        title: 'Điểm Đổi Dấu Truyền Nhiệt δQ = 0 Trên Quá Trình Đoạn Thẳng p–V',
        exam: 'Tạp chí Kvant (Nga) & Đề chọn Đội tuyển Olympic 30/4 Chuyên Lý',
        twistSummary: 'Đỉnh cao tư duy nhiệt động: ngay trên một đoạn thẳng dãn nở duy nhất A → B, khối khí ban đầu nhận nhiệt nhưng gần cuối đoạn lại chuyển sang tỏa nhiệt tại điểm tiếp xúc với đường đoạn nhiệt!',
        answerUnit: 'J',
        answerTolerance: { value: 900, relTol: 0.005, absTol: 2 },
        answerPlaceholder: 'Nhập nhiệt lượng thực sự nhận vào Q(nhận) (J)...',
        acceptedAnswers: ['900'],
        statementHtml: `<p>Một lượng khí lý tưởng đơn nguyên tử (<code>i = 3</code>) biến đổi trạng thái theo một <b>đoạn thẳng</b> trên giản đồ <code>p–V</code> từ trạng thái <code>A (p<sub>A</sub> = 3p₀, V<sub>A</sub> = V₀)</code> sang trạng thái <code>B (p<sub>B</sub> = p₀, V<sub>B</sub> = 3V₀)</code>. Biết tích <code>p₀V₀ = 200 J</code>.</p><p>Tính tổng nhiệt lượng <code>Q<sub>nhận</sub></code> (theo đơn vị J) mà khối khí đã <b>thực sự nhận vào</b> từ bên ngoài trong quá trình biến đổi từ <code>A</code> đến <code>B</code>.</p>`,
        hints: [
          'Cẩn thận! Nếu bạn chỉ tính ΔU(AB) + A(AB) = 0 + 4p₀V₀ = 800 J thì đó mới là tổng đại số (Q(nhận) − |Q(tỏa)|) trên cả đoạn AB, chưa chắc δQ luôn dương trên suốt đoạn AB!',
          'Viết vi phân Nguyên lý I: δQ = dU + p·dV theo biến x = V/V₀ ∈ [1; 3] với p = p₀(4 − x) và U = (3/2)pV.',
          'Tìm hoành độ x* mà tại đó δQ = 0: khí chỉ thực sự nhận nhiệt trên đoạn con [1; x*] nơi δQ ≥ 0!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Ở nửa sau đoạn thẳng (<code>x &gt; 2</code>), nhiệt độ khí bắt đầu giảm mạnh (<code>dU &lt; 0</code>) trong khi áp suất giảm thấp khiến công dãn nở <code>p·dV &gt; 0</code> không còn bù nổi độ sụt nội năng. Tại điểm <code>x*</code> nơi đoạn thẳng tiếp xúc với đường đoạn nhiệt (<code>dp/dV = −γp/V</code>), dòng nhiệt đổi chiều từ nhận sang tỏa!</p>`,
        solutionHtml: `<p><b>Bước 1 (Viết vi phân nhiệt lượng <code>δQ</code> dọc theo đoạn thẳng):</b> Đặt <code>x = V/V₀ ∈ [1; 3]</code>. Phương trình đoạn thẳng <code>AB</code> là <code>p = p₀(4 − x)</code>. Với khí đơn nguyên tử, nội năng là <code>U = (3/2)pV = (3/2)p₀V₀(4x − x²)</code> nên:</p><div class="math-block">dU = ${F('3', '2')}p₀V₀·(4 − 2x)dx = p₀V₀·(6 − 3x)dx, &nbsp;&nbsp; δA = p·dV = p₀V₀·(4 − x)dx</div><div class="math-block">δQ = dU + δA = p₀V₀·(10 − 4x)dx</div><p><b>Bước 2 (Xác định điểm đổi chiều truyền nhiệt <code>δQ = 0</code>):</b></p><div class="math-block">10 − 4x = 0 &nbsp;&nbsp;⇒&nbsp;&nbsp; x* = 2.5 ∈ [1; 3] &nbsp;&nbsp;(tức tại V* = 2.5V₀, p* = 1.5p₀)</div><ul><li>Trên đoạn <code>x ∈ [1; 2.5]</code>: <code>δQ &gt; 0</code> ⇒ Khí thực sự <b>nhận nhiệt</b>.</li><li>Trên đoạn <code>x ∈ [2.5; 3]</code>: <code>δQ &lt; 0</code> ⇒ Khí chuyển sang <b>tỏa nhiệt</b>!</li></ul><p><b>Bước 3 (Tính nhiệt lượng thực sự nhận vào trên <code>[1; 2.5]</code>):</b> Gọi <code>M(1.5p₀; 2.5V₀)</code> là điểm đổi dấu. Áp dụng Nguyên lý I riêng cho đoạn <code>A → M</code>:</p><div class="math-block">ΔU<sub>AM</sub> = ${F('3', '2')}(p*V* − p<sub>A</sub>V<sub>A</sub>) = ${F('3', '2')}(1.5×2.5 − 3×1)p₀V₀ = 1.125·p₀V₀</div><div class="math-block">A<sub>AM</sub> = ${F('p<sub>A</sub> + p*', '2')}(V* − V<sub>A</sub>) = ${F('3 + 1.5', '2')}×(2.5 − 1)p₀V₀ = 3.375·p₀V₀</div><div class="math-block">Q<sub>nhận</sub> = ΔU<sub>AM</sub> + A<sub>AM</sub> = (1.125 + 3.375)p₀V₀ = 4.5·p₀V₀ = 4.5 × 200 = 900 J</div>`,
        secondWayHtml: `<p><b>Cách 2 (Tích phân trực tiếp hàm bậc nhất):</b> <code>Q<sub>nhận</sub> = p₀V₀ × [diện tích hình thang dương của hàm (10 − 4x) từ x = 1 tới x = 2.5]</code>. Tại <code>x = 1</code>, tung độ là <code>10 − 4 = 6</code>; tại <code>x = 2.5</code>, tung độ là <code>0</code> ⇒ Diện tích tam giác vuông = <code>½ × 6 × (2.5 − 1) = 4.5</code> ⇒ <code>Q<sub>nhận</sub> = 4.5 × 200 = 900 J</code> (còn đoạn <code>[2.5; 3]</code> tỏa nhiệt <code>½ × 2 × 0.5 × 200 = 100 J</code>).</p>`,
        finalAnswerHtml: 'Nhiệt lượng khối khí thực sự nhận vào trên đoạn biến đổi là <code>Q<sub>nhận</sub> = 900 J</code>.',
        answerCalcHtml: '<code>x* = 2.5 ⇒ Q<sub>nhận</sub> = 4.5 × p₀V₀ = 4.5 × 200 = 900 J</code>.',
        answerVerifyHtml: 'Hiệu <code>Q<sub>nhận</sub> − |Q<sub>tỏa</sub>| = 900 − 100 = 800 J = 4p₀V₀ = A<sub>AB</sub> + ΔU<sub>AB</sub></code> (khớp tuyệt đối tổng đại số trên cả đoạn AB!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy kinh điển Kvant của Bài 3: Lấy ΔU(AB) + A(AB) = 800 J</div><p>Hơn 90% thí sinh gặp lần đầu sẽ tính <code>ΔU<sub>AB</sub> = 0</code> và diện tích hình thang <code>A<sub>AB</sub> = ½(3 + 1)×2p₀V₀ = 4p₀V₀ = 800 J</code> rồi kết luận ngay <code>Q = 800 J</code>, bỏ sót <code>100 J</code> bị bù trừ ngầm ở đoạn cuối <code>[2.5V₀; 3V₀]</code> nơi đoạn thẳng dốc hơn đường đoạn nhiệt Poisson!</p>`
      },

      exam4: {
        title: 'Đun Nóng Khí Lý Tưởng Dưới Pít-Tông Nối Lò Xo Trong Chân Không',
        exam: 'Đề thi Olympic 30/4 & Tuyển chọn BPhO / Savchenko',
        twistSummary: 'Áp suất khí không hằng định mà tăng tỉ lệ thuận với thể tích (p ∝ V) do lực đàn hồi lò xo cân bằng trực tiếp với áp lực khí, tạo nên nhiệt dung mol hiệu dụng C = Cᵥ + R/2.',
        answerUnit: 'J',
        answerTolerance: { value: 6648, relTol: 0.003, absTol: 5 },
        answerPlaceholder: 'Nhập nhiệt lượng Q truyền cho khí (J)...',
        acceptedAnswers: ['6648'],
        statementHtml: `<p>Một xi-lanh thẳng đứng cách nhiệt đặt trong buồng chân không chứa <code>n = 2.0 mol</code> khí lý tưởng đơn nguyên tử (<code>i = 3</code>) được đậy kín bởi một pít-tông nhẹ cách nhiệt diện tích <code>S</code> trượt không ma sát. Mặt trên pít-tông gắn với một lò xo nhẹ thẳng đứng cố định đầu trên sao cho nếu hút hết khí để pít-tông chạm sát đáy xi-lanh (<code>V = 0</code>) thì lò xo vừa vặn ở chiều dài tự nhiên (không biến dạng). Ban đầu khí cân bằng ở nhiệt độ <code>T₁ = 300 K</code>; người ta truyền chậm cho khí nhiệt lượng <code>Q</code> để nhiệt độ khí tăng lên <code>T₂ = 500 K</code>. Cho hằng số khí <code>R = 8.31 J/(mol·K)</code>.</p><p>Tính nhiệt lượng <code>Q</code> (theo đơn vị J) đã truyền cho khối khí.</p>`,
        hints: [
          'Vì pít-tông nhẹ và phía trên là chân không, lực đẩy của khí p·S luôn cân bằng với lực đàn hồi k·z của lò xo, trong khi thể tích khí là V = S·z. Từ đó suy ra mối quan hệ hàm số giữa p và V!',
          'Khi p tỉ lệ thuận với V (đường thẳng đi qua gốc tọa độ trên giản đồ p–V), công khí thực hiện từ (p₁, V₁) đến (p₂, V₂) tính theo diện tích hình thang vuông bằng bao nhiêu theo nR(T₂ − T₁)?',
          'Áp dụng Nguyên lý I: Q = ΔU + A (hoặc bảo toàn năng lượng: Q = ΔU(khí) + ΔW(lò xo)).'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Độ dãn lò xo <code>z</code> vừa tỉ lệ với thể tích <code>V = Sz</code> vừa quyết định áp suất <code>p = kz/S</code>. Nhờ vậy quá trình biến đổi đi dọc theo tia thẳng qua gốc tọa độ <code>p = (k/S²)V</code>, giúp tính công <code>A</code> hoàn toàn qua <code>ΔT</code> mà không cần biết giá trị cụ thể của <code>k</code> hay <code>S</code>!</p>`,
        solutionHtml: `<p><b>Bước 1 (Thiết lập quy luật quá trình <code>p ∝ V</code>):</b> Gọi <code>z</code> là khoảng cách từ pít-tông tới đáy xi-lanh (cũng chính là độ biến dạng của lò xo). Điều kiện cân bằng cơ học của pít-tông nhẹ trong chân không cho:</p><div class="math-block">p·S = k·z &nbsp;&nbsp;mà&nbsp;&nbsp; V = S·z &nbsp;&nbsp;⇒&nbsp;&nbsp; p = (${F('k', 'S²')})·V</div><p><b>Bước 2 (Tính công cơ học của khí trên đồ thị <code>p–V</code>):</b> Đồ thị là đoạn thẳng đi qua gốc tọa độ <code>(0; 0)</code> nên diện tích hình thang dưới đoạn <code>(V₁, p₁) → (V₂, p₂)</code> bằng hiệu hai tam giác vuông:</p><div class="math-block">A = ${F('1', '2')}p₂V₂ − ${F('1', '2')}p₁V₁ = ${F('1', '2')}nR(T₂ − T₁)</div><p><b>Bước 3 (Áp dụng Nguyên lý I Nhiệt động lực học):</b> Với khí đơn nguyên tử <code>ΔU = (3/2)nR(T₂ − T₁)</code>:</p><div class="math-block">Q = ΔU + A = (${F('3', '2')} + ${F('1', '2')})nR(T₂ − T₁) = 2·nR(T₂ − T₁)</div><div class="math-block">Q = 2 × 2.0 × 8.31 × (500 − 300) = 800 × 8.31 = 6648 J</div>`,
        secondWayHtml: `<p><b>Cách 2 (Bảo toàn năng lượng trực tiếp cho hệ Khí + Lò xo):</b> Thế năng đàn hồi của lò xo tại trạng thái bất kỳ là <code>W<sub>đh</sub> = ½kz² = ½(kz)(z) = ½(pS)(V/S) = ½pV = ½nRT</code>! Do đó <code>Q = ΔU + ΔW<sub>đh</sub> = (3/2)nRΔT + (1/2)nRΔT = 2nRΔT = 6648 J</code>.</p>`,
        finalAnswerHtml: 'Nhiệt lượng đã truyền cho khối khí là <code>Q = 6648 J</code>.',
        answerCalcHtml: '<code>Q = 2·n·R·(T₂ − T₁) = 2 × 2 × 8.31 × 200 = 6648 J</code>.',
        answerVerifyHtml: 'Nội năng khí tăng <code>4986 J</code> (chiếm 3/4), thế năng lò xo tăng <code>1662 J</code> (chiếm 1/4), cộng lại đúng bằng <code>6648 J</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Nhầm công dãn lò xo thành p·ΔV đẳng áp</div><p>Nếu tưởng nhầm quá trình là đẳng áp (<code>C = 5R/2</code>) sẽ ra kết quả sai <code>8310 J</code>! Khi lò xo ban đầu chưa nén ở <code>V = 0</code>, áp suất tăng tuyến tính từ <code>p₁</code> lên <code>p₂</code> nên công chỉ bằng <code>½nRΔT</code> (một nửa so với công đẳng áp <code>nRΔT</code>).</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 303: ĐỊNH LUẬT KIRCHHOFF & MẠCH TỤ ĐIỆN CHUYỂN KHÓA
       ====================================================================== */
    {
      id: 303,
      grade: 3,
      domain: 'elec',
      curriculumRank: 3,
      traditions: ['vn', 'us'],
      topic: 'Dạng 3: Định Luật Kirchhoff Đa Vòng, Định Lý Nút Millman & Mạch Tụ Chuyển Khóa',
      shortTitle: 'Định Luật Kirchhoff & Mạch Tụ Điện Chuyển Khóa',
      title: 'Hai Nguồn Khác Suất Điện Động Ghép Song Song & Hiện Tượng Nạp Ngược',
      exam: 'Đề thi HSG Vật Lí Lớp 11 Chuyên & Olympic 30/4',
      stars: 3,
      vizId: 'phys_303_kirchhoff',
      vizTitle: 'Bản Đồ Điện Thế Nút Kirchhoff & Chuyển Mạch Tụ Điện Bảo Toàn Điện Tích',
      vizGuideHtml: 'Điều chỉnh suất điện động hoặc trạng thái khóa <code>K</code> trên bảng mạch để theo dõi trực tiếp điện thế từng nút, chiều dòng điện thực tế và điện lượng chạy qua khóa.',
      answerUnit: 'A',
      answerTolerance: { value: 4.5, relTol: 0.01, absTol: 0.03 },
      answerPlaceholder: 'Nhập cường độ dòng điện I qua R (A)...',
      acceptedAnswers: ['4.5', '9/2'],
      statementHtml: `<p>Cho mạch điện không phân nhánh theo từng nhánh song song nối giữa hai nút chính <code>A</code> và <code>B</code> gồm ba nhánh mắc song song:</p><ul><li>Nhánh 1: Nguồn điện có suất điện động <code>E₁ = 15 V</code>, điện trở trong <code>r₁ = 1 Ω</code> (cực dương hướng về nút <code>A</code>);</li><li>Nhánh 2: Nguồn điện có suất điện động <code>E₂ = 6 V</code>, điện trở trong <code>r₂ = 2 Ω</code> (cực dương cũng hướng về nút <code>A</code>);</li><li>Nhánh 3: Điện trở tải ngoài <code>R = 2 Ω</code> nối trực tiếp giữa <code>A</code> và <code>B</code>.</li></ul><p>Tính cường độ dòng điện <code>I</code> (theo đơn vị A) chạy qua điện trở tải <code>R</code>.</p>`,
      hints: [
        'Không thể dùng công thức bộ nguồn song song giống nhau vì E₁ ≠ E₂! Hãy chọn điện thế nút B làm mốc V(B) = 0 và gọi U(AB) = V(A) là ẩn duy nhất.',
        'Viết biểu thức dòng điện đại số trên cả 3 nhánh theo định luật Ohm cho đoạn mạch chứa nguồn và áp dụng Định luật Kirchhoff 1 tại nút A.',
        'Từ U(AB) suy ra ngay I = U(AB) / R (và kiểm tra xem nguồn yếu E₂ đang phát điện hay đang bị nguồn mạnh E₁ nạp ngược!).'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trong mạch nhiều nguồn khác nhau, việc đoán mò chiều dòng điện rất dễ rối dấu. Phương pháp <b>điện thế nút (Định lý Millman)</b> giải phóng hoàn toàn khỏi việc đoán chiều: chỉ cần giải 1 phương trình bậc nhất duy nhất cho <code>U<sub>AB</sub></code>!</p><ol><li><b>Bước mở khóa 1:</b> Đặt <code>V<sub>B</sub> = 0</code> ⇒ <code>V<sub>A</sub> = U<sub>AB</sub></code>. Hiệu điện thế hai đầu cả 3 nhánh đều bằng <code>U<sub>AB</sub></code>.</li><li><b>Bước mở khóa 2:</b> Nếu <code>U<sub>AB</sub> &gt; E₂</code>, dòng trên nhánh 2 tự khắc mang dấu âm — nghĩa là nguồn <code>E₂</code> đóng vai trò máy thu (ắc-quy đang được sạc).</li></ol>`,
      solutions: [
        {
          tab: 'Cách 1: Định lý Nút Millman ★',
          title: 'Phương pháp điện thế nút giải trong 2 dòng',
          bodyHtml: `<p><b>Bước 1 (Chọn mốc thế &amp; viết dòng từng nhánh):</b> Chọn <code>V<sub>B</sub> = 0</code>, đặt <code>U<sub>AB</sub> = V<sub>A</sub> − V<sub>B</sub></code>. Giả sử dòng từ nhánh 1 và nhánh 2 đi vào nút <code>A</code>, dòng qua <code>R</code> đi từ <code>A</code> sang <code>B</code>:</p><div class="math-block">I₁ = ${F('E₁ − U<sub>AB</sub>', 'r₁')}, &nbsp;&nbsp; I₂ = ${F('E₂ − U<sub>AB</sub>', 'r₂')}, &nbsp;&nbsp; I = ${F('U<sub>AB</sub>', 'R')}</div><p><b>Bước 2 (Áp dụng Định luật Kirchhoff 1 tại nút <code>A</code>):</b> Tổng đại số dòng đến bằng dòng đi (<code>I₁ + I₂ = I</code>):</p><div class="math-block">${F('E₁', 'r₁')} + ${F('E₂', 'r₂')} = U<sub>AB</sub>·(${F('1', 'r₁')} + ${F('1', 'r₂')} + ${F('1', 'R')})</div><p><b>Bước 3 (Thay số tìm <code>U<sub>AB</sub></code> và dòng tải <code>I</code>):</b></p><div class="math-block">${F('15', '1')} + ${F('6', '2')} = U<sub>AB</sub>·(${F('1', '1')} + ${F('1', '2')} + ${F('1', '2')}) &nbsp;&nbsp;⇒&nbsp;&nbsp; 18 = 2·U<sub>AB</sub> &nbsp;&nbsp;⇒&nbsp;&nbsp; U<sub>AB</sub> = 9.0 V</div><div class="math-block">I = ${F('U<sub>AB</sub>', 'R')} = ${F('9.0', '2')} = 4.5 A</div><p><b>Bước 4 (Ý nghĩa vật lý):</b> Kiểm tra hai nguồn: <code>I₁ = (15 − 9)/1 = 6.0 A &gt; 0</code> (nguồn 1 phát điện), còn <code>I₂ = (6 − 9)/2 = −1.5 A &lt; 0</code> (dòng thực tế đi vào cực dương của nguồn 2 với độ lớn <code>1.5 A</code>, tức nguồn 2 đang được nạp điện; nút A thỏa <code>6.0 − 1.5 = 4.5 A</code>).</p>`
        },
        {
          tab: 'Cách 2: Hệ hai vòng Kirchhoff 2',
          title: 'Thiết lập trực tiếp định luật vòng kín Kirchhoff',
          bodyHtml: `<p><b>Bước 1 (Chọn hai mắt lưới độc lập):</b> Vòng 1 qua <code>(E₁, r₁, R)</code>: <code>r₁I₁ + R(I₁ + I₂) = E₁ ⇒ 3I₁ + 2I₂ = 15</code>. Vòng 2 qua <code>(E₂, r₂, R)</code>: <code>r₂I₂ + R(I₁ + I₂) = E₂ ⇒ 2I₁ + 4I₂ = 6 ⇒ I₁ + 2I₂ = 3</code>.</p><p><b>Bước 2 (Giải hệ tuyến tính):</b> Lấy phương trình đầu trừ phương trình sau: <code>2I₁ = 12 ⇒ I₁ = 6.0 A</code>, suy ra <code>I₂ = (3 − 6)/2 = −1.5 A</code>. Vậy dòng điện qua tải là <code>I = I₁ + I₂ = 6.0 − 1.5 = 4.5 A</code>.</p>`
        }
      ],
      finalAnswerHtml: 'Cường độ dòng điện chạy qua điện trở tải <code>R</code> là <code>I = 4.5 A</code>.',
      answerCalcHtml: '<code>U<sub>AB</sub> = (15/1 + 6/2)/(1 + 0.5 + 0.5) = 18/2 = 9 V ⇒ I = 9/2 = 4.5 A</code>.',
      answerVerifyHtml: 'Cân bằng công suất toàn mạch: Nguồn 1 phát <code>E₁I₁ = 15×6 = 90 W</code> = Công suất nạp nguồn 2 (<code>6×1.5 = 9 W</code>) + Tỏa nhiệt nội (<code>1×6² + 2×1.5² = 40.5 W</code>) + Tải ngoài (<code>2×4.5² = 40.5 W</code>) = <code>90 W</code>!',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Tuyệt đối không dùng công thức trung bình cộng giản đơn <code>E<sub>bộ</sub> = (E₁ + E₂)/2 = 10.5 V</code> (công thức đó chỉ đúng khi hai điện trở trong bằng nhau <code>r₁ = r₂</code>!). Khi <code>r₁ ≠ r₂</code>, suất điện động tương đương Thevenin phải là trung bình có trọng số theo độ dẫn điện: <code>E<sub>eq</sub> = (E₁/r₁ + E₂/r₂)/(1/r₁ + 1/r₂) = 18 / 1.5 = 12 V</code> và <code>r<sub>eq</sub> = 2/3 Ω</code>.</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Mọi cặp nguồn thực mắc song song có thể quy về một nguồn tương đương Thevenin duy nhất với <code>E<sub>Th</sub> = (Σ E<sub>k</sub>/r<sub>k</sub>)/(Σ 1/r<sub>k</sub>)</code> và <code>1/r<sub>Th</sub> = Σ (1/r<sub>k</sub>)</code>.</p>`,

      exam2: {
        title: 'Dòng Điện Qua Cầu Trong Mạch Cầu Điện Trở Lệch Đối Xứng Chéo',
        exam: 'Physics Bowl / USAPhO & Đề vào Chuyên / HSG Lớp 11 THPT',
        twistSummary: 'Mạch cầu không cân bằng (R₁·R₄ ≠ R₂·R₃) không thể chập hay bỏ nhánh cầu, nhưng nhờ tính đối xứng chéo R₁ = R₄ và R₂ = R₃ ta giải ra nghiệm nguyên tức thì bằng điện thế nút.',
        answerUnit: 'A',
        answerTolerance: { value: 1, relTol: 0.01, absTol: 0.01 },
        answerPlaceholder: 'Nhập cường độ dòng điện I₅ qua R₅ (A)...',
        acceptedAnswers: ['1', '1.0'],
        statementHtml: `<p>Đặt hiệu điện thế không đổi <code>U = 7 V</code> giữa hai đầu <code>A</code> và <code>B</code> (<code>V<sub>A</sub> &gt; V<sub>B</sub></code>) của một mạch cầu điện trở không cân bằng: nhánh trên từ <code>A</code> qua nút <code>M</code> tới <code>B</code> gồm <code>R₁ = 1 Ω</code> (nối <code>A–M</code>) và <code>R₃ = 2 Ω</code> (nối <code>M–B</code>); nhánh dưới từ <code>A</code> qua nút <code>N</code> tới <code>B</code> gồm <code>R₂ = 2 Ω</code> (nối <code>A–N</code>) và <code>R₄ = 1 Ω</code> (nối <code>N–B</code>). Giữa hai nút <code>M</code> và <code>N</code> mắc điện trở cầu <code>R₅ = 1 Ω</code>.</p><p>Tính cường độ dòng điện <code>I₅</code> (theo đơn vị A) chạy qua điện trở cầu <code>R₅</code>.</p>`,
        hints: [
          'Kiểm tra tích chéo: R₁·R₄ = 1×1 = 1 ≠ R₂·R₃ = 2×2 = 4 nên mạch cầu KHÔNG cân bằng (I₅ ≠ 0)!',
          'Chọn V(B) = 0, V(A) = 7 V. Nhận xét tính đối xứng tâm của mạch cầu khi đổi vai trò (A ↔ B, M ↔ N): tổng V(M) + V(N) phải bằng bao nhiêu?',
          'Thay V(N) = 7 − V(M) vào phương trình Kirchhoff 1 tại nút M để tìm ngay V(M), V(N) và I₅ = |V(M) − V(N)| / R₅.'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Thay vì giải hệ 3 phương trình 3 ẩn nặng nề, cấu trúc đối xứng chéo <code>(R₁ = R₄ = 1 Ω, R₂ = R₃ = 2 Ω)</code> đảm bảo độ sụt thế từ <code>A</code> xuống <code>M</code> bằng đúng độ sụt thế từ <code>N</code> xuống <code>B</code>, tức <code>7 − V<sub>M</sub> = V<sub>N</sub> − 0 ⇒ V<sub>M</sub> + V<sub>N</sub> = 7 V</code>!</p>`,
        solutionHtml: `<p><b>Bước 1 (Khai thác đối xứng chéo của điện thế nút):</b> Chọn mốc điện thế <code>V<sub>B</sub> = 0 V</code> ⇒ <code>V<sub>A</sub> = 7 V</code>. Do tính đối xứng chéo <code>R₁ = R₄ = 1 Ω</code> và <code>R₂ = R₃ = 2 Ω</code>, ta có <code>V<sub>A</sub> − V<sub>M</sub> = V<sub>N</sub> − V<sub>B</sub></code>, suy ra <code>V<sub>N</sub> = 7 − V<sub>M</sub></code>.</p><p><b>Bước 2 (Phương trình Kirchhoff 1 tại nút <code>M</code>):</b> Tổng các dòng rời khỏi nút <code>M</code> bằng <code>0</code>:</p><div class="math-block">${F('V<sub>M</sub> − 7', '1')} + ${F('V<sub>M</sub> − 0', '2')} + ${F('V<sub>M</sub> − V<sub>N</sub>', '1')} = 0</div><p>Thay <code>V<sub>N</sub> = 7 − V<sub>M</sub></code> (tức <code>V<sub>M</sub> − V<sub>N</sub> = 2V<sub>M</sub> − 7</code>):</p><div class="math-block">(V<sub>M</sub> − 7) + 0.5·V<sub>M</sub> + (2V<sub>M</sub> − 7) = 0 &nbsp;&nbsp;⇒&nbsp;&nbsp; 3.5·V<sub>M</sub> = 14 &nbsp;&nbsp;⇒&nbsp;&nbsp; V<sub>M</sub> = 4.0 V</div><p><b>Bước 3 (Tính dòng qua cầu <code>R₅</code>):</b> Suy ra <code>V<sub>N</sub> = 7 − 4.0 = 3.0 V</code>. Dòng điện chạy qua <code>R₅</code> theo chiều từ <code>M</code> sang <code>N</code> có độ lớn:</p><div class="math-block">I₅ = ${F('V<sub>M</sub> − V<sub>N</sub>', 'R₅')} = ${F('4.0 − 3.0', '1')} = 1 A</div>`,
        secondWayHtml: `<p><b>Cách 2 (Phép biến đổi Tam giác → Sao Δ–Y):</b> Biến đổi tam giác trái <code>(R₁ = 1, R₂ = 2, R₅ = 1)</code> (chu vi <code>4 Ω</code>) thành hình sao tại <code>A, M, N</code>: <code>r<sub>A</sub> = (1×2)/4 = 0.5 Ω</code>, <code>r<sub>M</sub> = (1×1)/4 = 0.25 Ω</code>, <code>r<sub>N</sub> = (2×1)/4 = 0.5 Ω</code>. Nhánh trên thành <code>0.25 + 2 = 2.25 Ω</code> song song nhánh dưới <code>0.5 + 1 = 1.5 Ω</code> ⇒ <code>R<sub>td</sub> = 0.5 + (2.25×1.5)/(3.75) = 1.4 Ω ⇒ I<sub>mạch</sub> = 7/1.4 = 5 A</code>. Chia dòng được <code>I₁ = 3 A, I₃ = 2 A ⇒ I₅ = I₁ − I₃ = 1 A</code>!</p>`,
        finalAnswerHtml: 'Cường độ dòng điện chạy qua điện trở cầu <code>R₅</code> là <code>I₅ = 1 A</code> (chiều từ <code>M</code> sang <code>N</code>).',
        answerCalcHtml: '<code>V<sub>M</sub> = 4 V, V<sub>N</sub> = 3 V ⇒ I₅ = (4 − 3)/1 = 1 A</code>.',
        answerVerifyHtml: 'Kiểm tra nút N: Dòng từ A vào N là <code>(7−3)/2 = 2 A</code> + dòng từ M sang N là <code>1 A</code> = dòng từ N về B là <code>(3−0)/1 = 3 A</code> (khớp 100%).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhìn thấy hai cặp số 1 Ω và 2 Ω liền tưởng cầu cân bằng!</div><p>Rất nhiều thí sinh nhìn thoáng qua cặp <code>(1 Ω, 2 Ω)</code> ở hai nhánh liền kết luận <code>I₅ = 0</code>! Cầu chỉ cân bằng khi <code>R₁/R₂ = R₃/R₄</code> (cùng bố trí thẳng), còn ở đây <code>1/2 ≠ 2/1</code> là bố trí chéo tạo chênh lệch thế cực đại giữa <code>M</code> và <code>N</code>.</p>`
      },

      exam3: {
        title: 'Điện Lượng Dịch Chuyển Qua Khóa K Trong Mạch Cầu Tụ – Trở',
        exam: 'Olympic Truyền Thống 30/4 Khối 11 & Đề chọn HSG Tỉnh',
        twistSummary: 'Kết hợp mạch phân áp một chiều R₁–R₂ với nhánh tụ nối tiếp C₁–C₂: phải theo dõi đúng dấu điện tích trên hai bản tụ gắn với nút cô lập M trước và sau khi đóng khóa.',
        answerUnit: 'μC',
        answerTolerance: { value: 48, relTol: 0.01, absTol: 0.2 },
        answerPlaceholder: 'Nhập độ lớn điện lượng |Δq| (μC)...',
        acceptedAnswers: ['48', '48.0'],
        statementHtml: `<p>Hai đầu đoạn mạch <code>A, B</code> được duy trì hiệu điện thế không đổi <code>U = 24 V</code> (<code>V<sub>A</sub> = 24 V, V<sub>B</sub> = 0 V</code>). Nhánh trên gồm tụ điện <code>C₁ = 2 μF</code> (nối giữa <code>A</code> và nút <code>M</code>) mắc nối tiếp với tụ điện <code>C₂ = 4 μF</code> (nối giữa nút <code>M</code> và <code>B</code>); ban đầu các tụ chưa tích điện rồi mới nối vào nguồn khi khóa <code>K</code> mở. Nhánh dưới gồm điện trở <code>R₁ = 10 Ω</code> (nối <code>A–N</code>) mắc nối tiếp điện trở <code>R₂ = 20 Ω</code> (nối <code>N–B</code>). Một khóa <code>K</code> có điện trở không đáng kể nối giữa <code>M</code> và <code>N</code>. Khi mạch với khóa <code>K</code> mở đã hoàn toàn ổn định, người ta đóng khóa <code>K</code> và chờ tới khi mạch ổn định trở lại.</p><p>Tính độ lớn điện lượng <code>|Δq|</code> (theo đơn vị μC) đã dịch chuyển qua khóa <code>K</code>.</p>`,
        hints: [
          'Khi khóa K mở, nút M là một "ốc đảo dẫn điện cô lập" gồm bản phải của tụ C₁ và bản trái của tụ C₂. Tổng điện tích đại số Q(M)(trước) trên cụm hai bản này bằng bao nhiêu?',
          'Khi khóa K đóng và mạch đã ổn định, dòng một chiều chỉ chạy qua nhánh điện trở R₁–R₂ nên điện thế V(M)(sau) = V(N) bằng bao nhiêu Vôn?',
          'Tính điện tích mới (kèm đúng dấu +/−!) của bản phải tụ C₁ và bản trái tụ C₂ gắn với M. Độ biến thiên |Q(M)(sau) − Q(M)(trước)| chính là điện lượng đã đi qua khóa K!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Định luật bảo toàn điện tích áp dụng cho vùng nút <code>M</code> khẳng định: mọi sự thay đổi tổng điện tích đại số trên các bản tụ nối trực tiếp vào nút <code>M</code> chỉ có thể đến từ dòng điện tích chảy qua khóa <code>K</code>!</p><ol><li><b>Trước khi đóng K:</b> Hai tụ nối tiếp mang cùng độ lớn điện tích <code>q₀</code> nhưng hai bản nối vào <code>M</code> trái dấu nhau (<code>−q₀</code> và <code>+q₀</code>) nên tổng đại số <code>Q<sub>M,trước</sub> = 0</code>!</li><li><b>Sau khi đóng K:</b> Nút <code>M</code> bị ghim vào điện thế bộ chia thế <code>V<sub>N</sub> = 16 V</code>. Chỉ cần tính <code>Q<sub>M,sau</sub> = q<sub>1,phải</sub>' + q<sub>2,trái</sub>'</code> là ra đáp số không thể nhầm dấu!</li></ol>`,
        solutionHtml: `<p><b>Bước 1 (Trạng thái ổn định khi khóa <code>K</code> mở):</b> Hai tụ <code>C₁, C₂</code> ghép nối tiếp từ trạng thái chưa tích điện nên cụm hai bản nối với nút cô lập <code>M</code> trung hòa về điện:</p><div class="math-block">Q<sub>M,trước</sub> = −q₀ + q₀ = 0 μC</div><p><i>(Kiểm tra chi tiết: <code>C₁₂ = (2×4)/(2+4) = 4/3 μF ⇒ q₀ = (4/3)×24 = 32 μC</code>; bản phải của <code>C₁</code> tích <code>−32 μC</code> và bản trái của <code>C₂</code> tích <code>+32 μC</code>, cộng lại bằng <code>0</code>).</i></p><p><b>Bước 2 (Điện thế nút <code>M, N</code> khi khóa <code>K</code> đóng và ổn định):</b> Không có dòng một chiều đi qua các tụ điện khi đã ổn định, nên dòng điện <code>I = U/(R₁ + R₂) = 24/(10 + 20) = 0.8 A</code> chạy thuần túy qua <code>R₁, R₂</code>:</p><div class="math-block">V<sub>M,sau</sub> = V<sub>N</sub> = I·R₂ = 0.8 × 20 = 16 V</div><p><b>Bước 3 (Bảo toàn điện tích tại nút <code>M</code> tìm <code>|Δq|</code>):</b> Khi <code>V<sub>A</sub> = 24 V</code>, <code>V<sub>M</sub> = 16 V</code>, <code>V<sub>B</sub> = 0 V</code>:</p><ul><li>Tụ <code>C₁</code> có <code>U<sub>AM</sub> = 24 − 16 = 8 V &gt; 0</code> ⇒ Bản phải (nối với <code>M</code>) mang điện tích âm: <code>q'<sub>1,M</sub> = −C₁·U<sub>AM</sub> = −2 × 8 = −16 μC</code>.</li><li>Tụ <code>C₂</code> có <code>U<sub>MB</sub> = 16 − 0 = 16 V &gt; 0</code> ⇒ Bản trái (nối với <code>M</code>) mang điện tích dương: <code>q'<sub>2,M</sub> = +C₂·U<sub>MB</sub> = +4 × 16 = +64 μC</code>.</li></ul><div class="math-block">Q<sub>M,sau</sub> = −16 + 64 = +48 μC &nbsp;&nbsp;⇒&nbsp;&nbsp; |Δq| = |Q<sub>M,sau</sub> − Q<sub>M,trước</sub>| = |48 − 0| = 48 μC</div>`,
        secondWayHtml: `<p><b>Cách 2 (Độ biến thiên điện thế của nút M):</b> Khi K mở, <code>V<sub>M,trước</sub> = 24 − 32/2 = 8 V</code>. Khi K đóng, <code>V<sub>M,sau</sub> = 16 V</code> (tăng thêm <code>ΔV<sub>M</sub> = +8 V</code>). Xem A và B đều giữ cố định điện thế (nối nguồn lý tưởng) nên đối với biến thiên điện tích tại nút M, hai tụ <code>C₁</code> và <code>C₂</code> đóng vai trò ghép song song nối từ M tới các nút thế cố định: <code>ΔQ<sub>M</sub> = (C₁ + C₂)·ΔV<sub>M</sub> = (2 + 4)×8 = +48 μC</code>!</p>`,
        finalAnswerHtml: 'Độ lớn điện lượng dịch chuyển qua khóa <code>K</code> là <code>|Δq| = 48 μC</code> (điện tích dương chạy từ <code>N</code> qua <code>K</code> sang <code>M</code>).',
        answerCalcHtml: '<code>V<sub>N</sub> = 16 V ⇒ Q<sub>M,sau</sub> = −2×(24−16) + 4×16 = −16 + 64 = 48 μC ⇒ |Δq| = 48 μC</code>.',
        answerVerifyHtml: 'Tụ <code>C₁</code> giảm điện lượng <code>32 → 16 μC</code> (đẩy <code>+16 μC</code> về nguồn A, nên nút M nhận <code>+16 μC</code>), đồng thời tụ <code>C₂</code> tăng <code>32 → 64 μC</code> (cần nhận thêm <code>+32 μC</code> tại M) ⇒ Khóa K phải cấp tổng cộng <code>16 + 32 = 48 μC</code>!',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy dấu bản tụ cực kỳ phổ biến của Bài 3</div><p>Nhiều thí sinh tính rời rạc <code>|Δq₁| = |32 − 16| = 16 μC</code> và <code>|Δq₂| = |64 − 32| = 32 μC</code> rồi lấy hiệu <code>32 − 16 = 16 μC</code> vì quên rằng hai bản gắn vào <code>M</code> mang điện <b>trái dấu</b> nhau! Quy tắc vàng không bao giờ sai: luôn viết tổng đại số điện tích các bản nối vào nút <code>M</code>.</p>`
      },

      exam4: {
        title: 'Nhiệt Lượng Tỏa Ra Trên Điện Trở Khi Đảo Cực Nguồn Nạp Tụ Điện',
        exam: 'Tuyển tập Savchenko – Irodov & Đề chọn HSG Quốc gia dự bị',
        twistSummary: 'Định luật bảo toàn năng lượng trong mạch quá độ RC không cần tích phân dòng i(t): A(nguồn) = ΔW(tụ) + Q(tỏa), trong đó năng lượng tụ trước và sau bằng nhau nhưng nhiệt tỏa ra khác 0 và gấp 4 lần ½CE²!',
        answerUnit: 'mJ',
        answerTolerance: { value: 12, relTol: 0.01, absTol: 0.05 },
        answerPlaceholder: 'Nhập nhiệt lượng Q tỏa ra (mJ)...',
        acceptedAnswers: ['12', '12.0'],
        statementHtml: `<p>Một mạch điện gồm nguồn điện một chiều lý tưởng có suất điện động <code>E = 20 V</code> (điện trở trong không đáng kể), điện trở thuần <code>R = 40 Ω</code> và tụ điện có điện dung <code>C = 15 μF</code> nối qua một cầu dao đảo chiều <code>K</code>. Ban đầu cầu dao ở vị trí <code>(1)</code> đủ lâu để tụ tích điện hoàn toàn tới hiệu điện thế bằng <code>E</code>. Sau đó người ta gạt nhanh cầu dao sang vị trí <code>(2)</code> để <b>đảo ngược cực</b> của nguồn <code>E</code> đặt vào nhánh nối tiếp <code>R–C</code> và chờ tới khi dòng điện trong mạch tắt hẳn.</p><p>Tính tổng nhiệt lượng <code>Q</code> (theo đơn vị mJ) tỏa ra trên điện trở <code>R</code> kể từ lúc đảo cầu dao đến khi mạch ổn định mới.</p>`,
        hints: [
          'Độ biến thiên năng lượng điện trường trong tụ điện ΔW(C) = W(sau) − W(trước) bằng bao nhiêu khi hiệu điện thế trên tụ đổi từ +E sang −E?',
          'Cẩn thận: ΔW(C) = 0 KHÔNG có nghĩa là Q = 0! Hãy tính điện lượng Δq đã dịch chuyển qua nguồn điện E theo chiều lực lạ của nguồn khi bản tụ đổi từ −CE thành +CE.',
          'Áp dụng định luật bảo toàn năng lượng toàn mạch: Công của nguồn A(nguồn) = E·Δq = ΔW(C) + Q(tỏa) (và chú ý đổi μJ sang mJ!).'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Khi đảo cực nguồn, điện tích trên bản tụ nối với cực dương mới phải đổi từ <code>q<sub>đầu</sub> = −CE</code> sang <code>q<sub>cuối</sub> = +CE</code>. Vậy nguồn đã bơm một điện lượng <code>Δq = 2CE</code> đi từ cực âm sang cực dương bên trong nguồn, thực hiện công <code>A<sub>nguồn</sub> = 2CE²</code>. Vì năng lượng dự trữ cuối cùng trong tụ vẫn là <code>½CE²</code> như ban đầu (<code>ΔW<sub>C</sub> = 0</code>), toàn bộ <code>2CE²</code> biến sạch thành nhiệt Joule trên điện trở <code>R</code> (bất kể giá trị của <code>R</code> lớn hay nhỏ)!</p>`,
        solutionHtml: `<p><b>Bước 1 (Điện lượng chuyển qua nguồn khi đảo cực):</b> Xét bản tụ điện được nối về phía cực dương của nguồn sau khi gạt khóa sang vị trí <code>(2)</code>:</p><ul><li>Trước khi đảo khóa: bản này nối với cực âm nên tích điện <code>q₁ = −C·E</code>.</li><li>Sau khi đảo khóa và ổn định: bản này nối với cực dương nên tích điện <code>q₂ = +C·E</code>.</li></ul><p>Điện lượng dương đã đi qua nguồn theo đúng chiều suất điện động (từ cực âm sang cực dương bên trong nguồn) là:</p><div class="math-block">Δq = q₂ − q₁ = C·E − (−C·E) = 2C·E</div><p><b>Bước 2 (Công của nguồn điện &amp; biến thiên năng lượng tụ):</b></p><div class="math-block">A<sub>nguồn</sub> = E·Δq = 2C·E², &nbsp;&nbsp;&nbsp; ΔW<sub>C</sub> = ${F('1', '2')}C·E² − ${F('1', '2')}C·(−E)² = 0</div><p><b>Bước 3 (Bảo toàn năng lượng tìm nhiệt lượng <code>Q</code>):</b> Từ <code>A<sub>nguồn</sub> = ΔW<sub>C</sub> + Q</code>:</p><div class="math-block">Q = 2C·E² = 2 × (15 × 10⁻⁶ F) × (20 V)² = 12000 × 10⁻⁶ J = 12 × 10⁻³ J = 12 mJ</div>`,
        secondWayHtml: `<p><b>Cách 2 (Tích phân trực tiếp định luật Joule–Lenz theo hàm mũ thời gian):</b> Ngay khi đảo cực, tổng thế thúc đẩy dòng điện qua <code>R</code> là <code>E + E = 2E</code> nên dòng điện tắt dần theo hàm <code>i(t) = (2E/R)·e<sup>−t/(RC)</sup></code>. Tích phân nhiệt lượng từ <code>0</code> tới <code>∞</code>: <code>Q = ∫ i²R dt = (4E²/R)·[RC/2] = 2CE² = 12 mJ</code> (hoàn toàn độc lập với <code>R = 40 Ω</code>!).</p>`,
        finalAnswerHtml: 'Tổng nhiệt lượng tỏa ra trên điện trở <code>R</code> sau khi đảo cực nguồn là <code>Q = 12 mJ</code>.',
        answerCalcHtml: '<code>Q = 2CE² = 2 × 15×10⁻⁶ × 400 = 0.012 J = 12 mJ</code>.',
        answerVerifyHtml: 'Công thức tổng quát khi điện áp trên tụ nhảy bậc qua điện trở từ <code>U₁</code> sang <code>U₂</code> là <code>Q = ½C(U₂ − U₁)² = ½C(E − (−E))² = 2CE² = 12 mJ</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Hai bẫy lớn của Bài 4: Tưởng Q = 0 hoặc Q = CE² = 6 mJ</div><p>Thí sinh thường mắc một trong hai lỗi: (1) Thấy <code>W<sub>C,sau</sub> = W<sub>C,trước</sub></code> liền ghi <code>Q = 0</code>; hoặc (2) Nghĩ tụ xả <code>½CE²</code> rồi nạp lại mất thêm <code>½CE²</code> nên cộng <code>Q = CE² = 6 mJ</code> (sai vì trong giai đoạn tụ xả, nguồn đang mắc cùng chiều dòng xả nên tiếp tục đẩy dòng mạnh gấp đôi, làm công suất Joule tăng gấp 4 lần ở đầu quá trình!).</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 304: GÓC LỆCH CỰC TIỂU LĂNG KÍNH & GIAO THOA KHE YOUNG
       ====================================================================== */
    {
      id: 304,
      grade: 3,
      domain: 'opt',
      curriculumRank: 4,
      traditions: ['vn', 'uk_eu'],
      topic: 'Dạng 4: Khúc Xạ Góc Lệch Cực Tiểu Qua Lăng Kính & Giao Thoa Ánh Sáng Khe Young',
      shortTitle: 'Góc Lệch Cực Tiểu Lăng Kính & Giao Thoa Khe Young',
      title: 'Điều Kiện Đối Xứng Đường Đi Tia Sáng & Góc Lệch Cực Tiểu Lăng Kính',
      exam: 'British Physics Olympiad (BPhO) & Đề thi Olympic 30/4',
      stars: 3,
      vizId: 'phys_304_prism',
      vizTitle: 'Bàn Quang Học Lăng Kính Góc Lệch Cực Tiểu & Hệ Vân Giao Thoa Khe Young',
      vizGuideHtml: 'Kéo thanh trượt góc tới <code>i₁</code> hoặc thông số khe Young để quan sát đường cong chữ U của góc lệch <code>D(i₁)</code> chạm đáy đối xứng và sự dịch chuyển hệ vân giao thoa.',
      answerUnit: '°',
      answerTolerance: { value: 30, relTol: 0.01, absTol: 0.2 },
      answerPlaceholder: 'Nhập góc lệch cực tiểu Dₘᵢₙ (độ)...',
      acceptedAnswers: ['30', '30.0'],
      statementHtml: `<p>Một lăng kính thủy tinh trong suốt có tiết diện thẳng là một tam giác đều (góc chiết quang <code>A = 60°</code>), chiết suất đối với chùm tia sáng đơn sắc khảo sát là <code>n = √2</code>, đặt trong không khí (chiết suất bằng <code>1</code>). Chiếu tia sáng đơn sắc này tới mặt bên lăng kính và thay đổi góc tới sao cho góc lệch <code>D</code> giữa tia ló và tia tới đạt giá trị <b>cực tiểu</b> <code>D<sub>min</sub></code>.</p><p>Tính giá trị góc lệch cực tiểu <code>D<sub>min</sub></code> (theo đơn vị độ).</p>`,
      hints: [
        'Theo nguyên lý thuận nghịch chiều truyền ánh sáng, góc lệch D đạt cực tiểu khi đường đi của tia sáng qua lăng kính đối xứng hoàn toàn qua mặt phẳng phân giác góc A!',
        'Khi đường đi đối xứng (i₁ = i₂ = i và r₁ = r₂ = r), từ hệ thức r₁ + r₂ = A suy ra góc khúc xạ r bên trong lăng kính bằng bao nhiêu độ?',
        'Áp dụng định luật khúc xạ Snell sin(i) = n·sin(r) để tìm góc tới i rồi thay vào Dₘᵢₙ = 2i − A.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Nếu tại góc lệch cực tiểu mà <code>i₁ ≠ i₂</code>, thì theo tính thuận nghịch của tia sáng, khi chiếu ngược lại với góc tới <code>i₂</code> ta cũng sẽ thu được đúng góc lệch cực tiểu đó — mâu thuẫn với tính duy nhất của điểm cực tiểu hàm lồi <code>D(i₁)</code>! Do đó bắt buộc <code>i₁ = i₂</code> và <code>r₁ = r₂ = A/2</code>.</p>`,
      solutions: [
        {
          tab: 'Cách 1: Định lý đối xứng tia sáng ★',
          title: 'Sử dụng điều kiện đối xứng r₁ = r₂ = A/2',
          bodyHtml: `<p><b>Bước 1 (Điều kiện hình học góc lệch cực tiểu):</b> Với lăng kính góc chiết quang <code>A = 60°</code>, luôn có <code>r₁ + r₂ = A</code> và <code>D = i₁ + i₂ − A</code>. Góc lệch <code>D</code> đạt cực tiểu <code>D<sub>min</sub></code> khi và chỉ khi tia sáng đi đối xứng qua lăng kính:</p><div class="math-block">r₁ = r₂ = r = ${F('A', '2')} = ${F('60°', '2')} = 30°, &nbsp;&nbsp;&nbsp; i₁ = i₂ = i</div><p><b>Bước 2 (Áp dụng định luật khúc xạ ánh sáng Snell):</b></p><div class="math-block">sin i = n·sin r = √2 × sin 30° = √2 × ${F('1', '2')} = ${F('√2', '2')} &nbsp;&nbsp;⇒&nbsp;&nbsp; i = 45°</div><p><b>Bước 3 (Tính góc lệch cực tiểu):</b></p><div class="math-block">D<sub>min</sub> = 2i − A = 2 × 45° − 60° = 30°</div><p><b>Bước 4 (Kiểm chứng phản xạ toàn phần):</b> Góc giới hạn phản xạ toàn phần là <code>sin i<sub>gh</sub> = 1/√2 ⇒ i<sub>gh</sub> = 45°</code>. Ở đây <code>r₂ = 30° &lt; 45°</code> nên tia sáng chắc chắn ló ra ngoài mặt bên thứ hai.</p>`
        },
        {
          tab: 'Cách 2: Công thức chiết suất giác kế lăng kính',
          title: 'Áp dụng trực tiếp công thức đo chiết suất Fraunhofer',
          bodyHtml: `<p><b>Bước 1 (Công thức giác kế quang phổ):</b> Mối liên hệ chuẩn giữa chiết suất <code>n</code>, góc chiết quang <code>A</code> và góc lệch cực tiểu <code>D<sub>min</sub></code> là:</p><div class="math-block">n = ${F('sin[(A + D<sub>min</sub>)/2]', 'sin(A/2)')}</div><p><b>Bước 2 (Giải trực tiếp <code>D<sub>min</sub></code>):</b> Thay <code>n = √2</code> và <code>A = 60°</code>: <code>sin[(60° + D<sub>min</sub>)/2] = √2 · sin 30° = √2 / 2 = sin 45° ⇒ (60° + D<sub>min</sub>)/2 = 45° ⇒ D<sub>min</sub> = 30°</code>.</p>`
        }
      ],
      finalAnswerHtml: 'Góc lệch cực tiểu của tia sáng qua lăng kính là <code>D<sub>min</sub> = 30°</code> (ứng với góc tới <code>i = 45°</code>).',
      answerCalcHtml: '<code>r = 30° ⇒ sin i = √2·(1/2) = √2/2 ⇒ i = 45° ⇒ D<sub>min</sub> = 2×45° − 60° = 30°</code>.',
      answerVerifyHtml: 'Thử lệch khỏi vị trí đối xứng (ví dụ <code>i₁ = 60°</code>): <code>sin r₁ = √3/(2√2) ⇒ r₁ ≈ 37.76°, r₂ ≈ 22.24°, i₂ ≈ 32.34° ⇒ D ≈ 32.34° &gt; 30°</code>!',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Tuyệt đối không dùng công thức xấp xỉ góc nhỏ <code>D = (n − 1)A = (√2 − 1)×60° ≈ 24.85°</code>! Công thức <code>(n − 1)A</code> chỉ áp dụng cho <i>lăng kính góc chiết quang rất nhỏ</i> (<code>A ≤ 10°</code>, tính bằng radian), hoàn toàn sai khi <code>A = 60°</code>.</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong phòng thí nghiệm quang phổ kế (goniometer), đo <code>A</code> và tìm vị trí quay bàn lăng kính cho tia khúc xạ đổi chiều dịch chuyển (<code>D<sub>min</sub></code>) là phương pháp chuẩn xác nhất thế giới để đo chiết suất thủy tinh tới 5 chữ số thập phân!</p>`,

      exam2: {
        title: 'Khoảng Cách Giữa Vân Sáng Và Vân Tối Khác Phía Trong Giao Thoa Khe Young',
        exam: 'Đề thi HSG Vật Lí THPT & Tuyển chọn BPhO',
        twistSummary: 'Rèn độ chính xác tuyệt đối về chỉ số bán nguyên của vân tối thứ m và dấu tọa độ hai bên vân sáng trung tâm trên màn giao thoa Young.',
        answerUnit: 'mm',
        answerTolerance: { value: 7.8, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập khoảng cách Δx trên màn (mm)...',
        acceptedAnswers: ['7.8'],
        statementHtml: `<p>Trong thí nghiệm giao thoa ánh sáng với hai khe hẹp Young, khoảng cách giữa hai khe là <code>a = 1.0 mm</code>, khoảng cách từ mặt phẳng chứa hai khe đến màn quan sát là <code>L = 2.0 m</code>. Chiếu vào hai khe chùm sáng đơn sắc có bước sóng <code>λ = 0.60 μm</code>.</p><p>Tính khoảng cách <code>Δx</code> (theo đơn vị mm) trên màn quan sát giữa <b>vân sáng bậc 3</b> ở một bên và <b>vân tối thứ 4</b> (tính từ vân trung tâm ra) ở phía bên kia của vân sáng trung tâm.</p>`,
        hints: [
          'Tính khoảng vân i = λ·L / a theo đơn vị mm trước tiên.',
          'Vân tối thứ nhất cách vân trung tâm 0.5i, vân tối thứ hai cách 1.5i... Vậy vân tối thứ 4 cách vân trung tâm bao nhiêu khoảng vân i?',
          'Vì hai vân nằm ở HAI PHÍA đối diện qua vân sáng trung tâm (x = 0) nên khoảng cách giữa chúng bằng tổng hay hiệu hai khoảng cách tới tâm?'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Chọn gốc tọa độ <code>O (x = 0)</code> tại vân sáng trung tâm. Vân sáng bậc <code>k</code> nằm tại <code>x<sub>s</sub> = ±k·i</code>, còn vân tối thứ <code>N</code> tính từ tâm ra ứng với hiệu đường đi <code>(N − 0.5)λ</code> nên có khoảng cách tới tâm là <code>(N − 0.5)·i</code>.</p>`,
        solutionHtml: `<p><b>Bước 1 (Tính khoảng vân giao thoa <code>i</code>):</b> Đổi đồng bộ về hệ SI hoặc quy tắc chuẩn (<code>λ</code> tính bằng <code>μm</code>, <code>L</code> bằng <code>m</code>, <code>a</code> bằng <code>mm</code> thì <code>i</code> ra <code>mm</code>):</p><div class="math-block">i = ${F('λ·L', 'a')} = ${F('0.60 × 2.0', '1.0')} = 1.2 mm</div><p><b>Bước 2 (Tọa độ của hai vân đối với vân trung tâm <code>O</code>):</b> Chọn trục <code>Ox</code> vuông góc với các vân trên màn:</p><ul><li>Vân sáng bậc 3 ở phía dương: <code>x<sub>s3</sub> = +3·i = +3 × 1.2 = +3.6 mm</code>.</li><li>Vân tối thứ 4 ở phía âm: <code>x<sub>t4</sub> = −(4 − 0.5)·i = −3.5·i = −3.5 × 1.2 = −4.2 mm</code>.</li></ul><p><b>Bước 3 (Tính khoảng cách giữa hai vân):</b></p><div class="math-block">Δx = x<sub>s3</sub> − x<sub>t4</sub> = 3.6 − (−4.2) = 7.8 mm</div>`,
        secondWayHtml: `<p><b>Cách 2 (Đếm trực tiếp số khoảng vân):</b> Đi từ vân sáng bậc 3 bên trên về vân trung tâm là <code>3i</code>; đi tiếp từ vân trung tâm xuống qua vân tối 1 (<code>0.5i</code>) rồi thêm 3 khoảng vân nữa tới vân tối 4 (<code>3i</code>) là <code>3.5i</code>. Tổng khoảng cách = <code>(3 + 3.5)i = 6.5 × 1.2 = 7.8 mm</code>.</p>`,
        finalAnswerHtml: 'Khoảng cách giữa vân sáng bậc 3 bên này và vân tối thứ 4 bên kia là <code>Δx = 7.8 mm</code>.',
        answerCalcHtml: '<code>i = 1.2 mm ⇒ Δx = (3 + 3.5) × 1.2 = 7.8 mm</code>.',
        answerVerifyHtml: 'Hiệu quang lộ tại hai vị trí lần lượt là <code>+3λ</code> và <code>−3.5λ</code> (tổng chênh lệch bậc giao thoa <code>6.5</code> khoảng vân).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Lấy nhầm vân tối thứ 4 là 4.5i hoặc trừ hai tọa độ</div><p>Trong công thức sách giáo khoa <code>x<sub>t</sub> = (k + 0.5)i</code>, vân tối thứ 4 về phía dương ứng với <code>k = 3</code> (tức <code>3.5i</code>) còn về phía âm ứng với <code>k = −4</code> (tức <code>−3.5i</code>). Rất nhiều thí sinh thay thẳng <code>k = 4</code> ra <code>4.5i</code> dẫn tới kết quả sai <code>9.0 mm</code>!</p>`
      },

      exam3: {
        title: 'Độ Dịch Chuyển Hệ Vân Young Khi Đặt Bản Mặt Song Song Sau Một Khe',
        exam: 'Olympic Truyền Thống 30/4 & Tuyển tập BPhO / Irodov',
        twistSummary: 'Đưa thêm quang lộ (n − 1)e vào một nhánh giao thoa làm vân trung tâm dịch chuyển về phía khe có bản mỏng một đoạn hoàn toàn độc lập với bước sóng λ!',
        answerUnit: 'mm',
        answerTolerance: { value: 9, relTol: 0.01, absTol: 0.05 },
        answerPlaceholder: 'Nhập độ dịch chuyển Δy của vân trung tâm (mm)...',
        acceptedAnswers: ['9', '9.0'],
        statementHtml: `<p>Trong thí nghiệm giao thoa khe Young đặt trong không khí với khoảng cách hai khe <code>a = 1.2 mm</code> và khoảng cách từ hai khe đến màn <code>L = 1.8 m</code>, người ta đặt sát ngay sau khe <code>S₁</code> một bản thủy tinh mỏng hai mặt song song có bề dày <code>e = 12 μm</code> và chiết suất <code>n = 1.50</code> (tia sáng đi vuông góc qua bản mỏng).</p><p>Tính độ dịch chuyển <code>Δy</code> (theo đơn vị mm) của vân sáng trung tâm trên màn quan sát.</p>`,
        hints: [
          'Khi đi qua bản thủy tinh dày e chiết suất n thay cho lớp không khí cùng bề dày e (chiết suất 1), quang lộ của tia từ S₁ bị chậm pha tương đương dài thêm một đoạn Δδ bằng bao nhiêu?',
          'Vân sáng trung tâm mới nằm tại vị trí M₀ mà tại đó tổng hiệu quang lộ từ hai khe tới M₀ bằng 0 — vậy M₀ phải dịch về phía khe S₁ để rút ngắn đường hình học bù lại phần tăng quang lộ!',
          'Cân bằng (a · Δy)/L = (n − 1)e để rút ra Δy (chú ý công thức không phụ thuộc vào bước sóng λ!).'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Trong bản thủy tinh, ánh sáng truyền chậm đi <code>n</code> lần nên bề dày hình học <code>e</code> tương đương với quãng đường quang học <code>n·e</code> trong chân không — tức tăng thêm quang lộ <code>(n − 1)e</code> so với tia đi qua không khí từ khe <code>S₂</code>.</p>`,
        solutionHtml: `<p><b>Bước 1 (Tính hiệu quang lộ tổng cộng tại điểm có tọa độ <code>y</code> về phía khe <code>S₁</code>):</b> Khi chưa có bản mỏng, tia từ <code>S₁</code> ngắn hơn tia từ <code>S₂</code> đoạn hình học <code>d₂ − d₁ ≈ (a·y)/L</code>. Sau khi đặt bản mỏng dày <code>e</code> vào sau <code>S₁</code>, quang lộ từ <code>S₁</code> tăng thêm <code>(n − 1)e</code>, nên hiệu quang lộ mới là:</p><div class="math-block">δ' = [d₂ − d₁] − (n − 1)e = ${F('a·y', 'L')} − (n − 1)e</div><p><b>Bước 2 (Tìm vị trí mới của vân trung tâm bậc 0):</b> Vân trung tâm ứng với <code>δ' = 0</code>:</p><div class="math-block">Δy = ${F('(n − 1)·e·L', 'a')}</div><p><b>Bước 3 (Thay số đồng bộ đơn vị mét):</b> Với <code>n = 1.50</code>, <code>e = 12 × 10⁻⁶ m</code>, <code>L = 1.8 m</code>, <code>a = 1.2 × 10⁻³ m</code>:</p><div class="math-block">Δy = ${F('(1.50 − 1) × 12×10⁻⁶ × 1.8', '1.2 × 10⁻³')} = 0.5 × 12×10⁻⁶ × 1500 = 9.0 × 10⁻³ m = 9 mm</div>`,
        secondWayHtml: `<p><b>Cách 2 (Tính qua số khoảng vân dịch chuyển):</b> Bản mỏng làm tăng quang lộ một số bước sóng là <code>Δk = (n − 1)e / λ</code>, nên hệ vân dịch đi <code>Δk</code> khoảng vân: <code>Δy = Δk · i = [(n − 1)e / λ] · [λL / a] = (n − 1)eL / a = 9 mm</code> (bước sóng <code>λ</code> tự triệt tiêu hoàn toàn!).</p>`,
        finalAnswerHtml: 'Vân sáng trung tâm (cùng toàn bộ hệ vân) dịch chuyển về phía khe <code>S₁</code> một đoạn <code>Δy = 9 mm</code>.',
        answerCalcHtml: '<code>Δy = (0.5 × 12 μm × 1.8 m) / (1.2 mm) = 6 μm × 1500 = 9000 μm = 9 mm</code>.',
        answerVerifyHtml: 'Tại <code>y = +9 mm</code> về phía <code>S₁</code>, chênh lệch hình học <code>a·Δy/L = 1.2×9/1800 = 0.006 mm = 6 μm</code> bù khít độ trễ quang lộ <code>(1.5 − 1)×12 μm = 6 μm</code>!',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Bối rối vì đề không cho bước sóng λ và nhầm chiều dịch chuyển</div><p>Nhiều học sinh hoảng hốt tưởng đề thiếu dữ kiện bước sóng <code>λ</code>! Thực chất vân trung tâm của mọi bước sóng (kể cả ánh sáng trắng nếu bỏ qua tán sắc bản mỏng) đều dịch về <i>cùng phía với khe có đặt bản mỏng</i> đúng một đoạn <code>(n − 1)eL/a</code>.</p>`
      },

      exam4: {
        title: 'Chồng Chập Quang Phổ Giao Thoa Ánh Sáng Trắng Tại Một Điểm Trên Màn',
        exam: 'Đề thi HSG Tỉnh & Quốc gia THPT Chuyên Vật Lí',
        twistSummary: 'Giao thoa chùm sáng liên tục từ tím tới đỏ làm các bậc quang phổ chồng lấn lên nhau ở xa vân trung tâm, dẫn tới bài toán chặn bất đẳng thức nghiệm nguyên k.',
        answerUnit: 'bức xạ',
        answerPlaceholder: 'Nhập số bức xạ đơn sắc cho vân sáng...',
        acceptedAnswers: ['5'],
        statementHtml: `<p>Trong thí nghiệm giao thoa khe Young với nguồn phát ánh sáng trắng có bước sóng biến thiên liên tục từ <code>λ<sub>tím</sub> = 0.40 μm</code> đến <code>λ<sub>đỏ</sub> = 0.76 μm</code>, khoảng cách giữa hai khe là <code>a = 1.0 mm</code> và khoảng cách từ hai khe tới màn quan sát là <code>L = 2.0 m</code>. Xét một điểm <code>M</code> trên màn cách vân sáng trắng trung tâm một khoảng <code>x<sub>M</sub> = 7.2 mm</code>.</p><p>Hỏi tại vị trí điểm <code>M</code> có tất cả bao nhiêu bức xạ đơn sắc trong dải ánh sáng trắng trên cho <b>vân sáng</b>?</p>`,
        hints: [
          'Viết điều kiện để một bức xạ có bước sóng λ cho vân sáng bậc nguyên dương k tại điểm M: x(M) = k · (λL / a).',
          'Rút biểu thức bước sóng λ theo số nguyên k: λ = (a · x(M)) / (k · L) (tính theo đơn vị μm).',
          'Giải bất phương trình kép λ(tím) ≤ λ(k) ≤ λ(đỏ) để liệt kê toàn bộ các giá trị nguyên dương k thỏa mãn (chú ý dấu bằng tại hai biên!).'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Ở gần tâm màn, quang phổ bậc 1 đứng tách rời; nhưng từ bậc 2–3 trở đi, phần đỏ của bậc thấp dài hơn phần tím của bậc cao nên chúng đè lên nhau. Nếu khoét một khe hẹp tại <code>M</code> đưa vào máy quang phổ lăng kính, ta sẽ thấy một dải cầu vồng bị khuyết các vạch tối (vân tối) và sáng rực tại các bước sóng rời rạc thỏa <code>δ<sub>M</sub> = kλ</code>!</p>`,
        solutionHtml: `<p><b>Bước 1 (Thiết lập bước sóng cho vân sáng tại <code>M</code>):</b> Hiệu đường đi từ hai khe tới điểm <code>M</code> là <code>δ<sub>M</sub> = (a·x<sub>M</sub>)/L = (1.0 × 7.2)/2.0 = 3.6 μm</code>. Để bức xạ <code>λ</code> cho vân sáng bậc <code>k</code> (<code>k ∈ ℤ⁺</code>) tại <code>M</code>:</p><div class="math-block">δ<sub>M</sub> = k·λ &nbsp;&nbsp;⇒&nbsp;&nbsp; λ = ${F('3.6', 'k')} &nbsp;(μm)</div><p><b>Bước 2 (Chặn điều kiện dải sóng khả kiến <code>0.40 μm ≤ λ ≤ 0.76 μm</code>):</b></p><div class="math-block">0.40 ≤ ${F('3.6', 'k')} ≤ 0.76 &nbsp;&nbsp;⇔&nbsp;&nbsp; ${F('3.6', '0.76')} ≤ k ≤ ${F('3.6', '0.40')} &nbsp;&nbsp;⇔&nbsp;&nbsp; 4.74 ≤ k ≤ 9.0</div><p><b>Bước 3 (Đếm các bậc nguyên <code>k</code> và liệt kê bước sóng tương ứng):</b> Vì <code>k</code> nguyên nên <code>k ∈ {5; 6; 7; 8; 9}</code>, gồm đúng <b>5 giá trị</b> ứng với 5 bức xạ đơn sắc:</p><ul><li><code>k = 5</code>: <code>λ₅ = 0.720 μm</code> (màu đỏ);</li><li><code>k = 6</code>: <code>λ₆ = 0.600 μm</code> (màu da cam);</li><li><code>k = 7</code>: <code>λ₇ = 3.6/7 ≈ 0.514 μm</code> (màu lục);</li><li><code>k = 8</code>: <code>λ₈ = 0.450 μm</code> (màu chàm);</li><li><code>k = 9</code>: <code>λ₉ = 0.400 μm</code> (biên màu tím).</li></ul>`,
        secondWayHtml: `<p><b>Cách 2 (So khoảng tọa độ của từng bậc quang phổ):</b> Quang phổ bậc <code>k</code> trải trên đoạn <code>[0.8k; 1.52k] (mm)</code>. Kiểm tra điểm <code>7.2 mm</code>: bậc 4 dừng ở <code>6.08 mm &lt; 7.2</code> (chưa tới); các bậc 5 (<code>[4.0; 7.6]</code>), bậc 6 (<code>[4.8; 9.12]</code>), bậc 7 (<code>[5.6; 10.64]</code>), bậc 8 (<code>[6.4; 12.16]</code>) và bậc 9 (<code>[7.2; 13.68]</code>) đều phủ qua mốc <code>7.2 mm</code>; bậc 10 bắt đầu từ <code>8.0 mm &gt; 7.2</code> (vượt qua). Tổng cộng có đúng <code>5</code> bậc phủ qua <code>M</code>!</p>`,
        finalAnswerHtml: 'Tại điểm <code>M</code> có đúng <code>5</code> bức xạ đơn sắc cho vân sáng.',
        answerCalcHtml: '<code>4.74 ≤ k ≤ 9 ⇒ k ∈ {5, 6, 7, 8, 9}</code> ⇒ có <code>5</code> bức xạ.',
        answerVerifyHtml: 'Tất cả 5 bước sóng <code>0.72, 0.60, 0.514, 0.45, 0.40 μm</code> đều nằm trọn trong đoạn <code>[0.40; 0.76] μm</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy dấu bằng tại biên của Bài 4</div><p>Đề bài cho biến thiên liên tục <b>từ</b> <code>0.40 μm</code> <b>đến</b> <code>0.76 μm</code> (đoạn đóng <code>[0.40; 0.76]</code>), nên nghiệm biên <code>k = 9</code> ứng với <code>λ = 0.40 μm</code> hoàn toàn hợp lệ! Nếu dùng dấu bất đẳng thức ngặt <code>&lt;</code> sẽ bỏ sót <code>k = 9</code> và đếm thiếu còn 4 bức xạ.</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 305: CON LẮC LÒ XO THẲNG ĐỨNG & SÓNG DỪNG TRÊN DÂY
       ====================================================================== */
    {
      id: 305,
      grade: 3,
      domain: 'wave',
      curriculumRank: 5,
      traditions: ['vn', 'us'],
      topic: 'Dạng 5: Động Lực Học Con Lắc Lò Xo Thẳng Đứng, Tách Vật & Sóng Dừng Trên Dây',
      shortTitle: 'Con Lắc Lò Xo Thẳng Đứng & Sóng Dừng Trên Dây',
      title: 'Tốc Độ Vật Nặng Của Con Lắc Lò Xo Thẳng Đứng Tại Vị Trí Lò Xo Không Biến Dạng',
      exam: 'Olympic Truyền Thống 30/4 & Kỳ thi F=ma (AAPT Mỹ)',
      stars: 4,
      vizId: 'phys_305_shm',
      vizTitle: 'Con Lắc Lò Xo Thẳng Đứng (Miền Nén – Dãn) & Các Họa Âm Sóng Dừng',
      vizGuideHtml: 'Kéo thanh trượt biên độ <code>A</code> hoặc pha dao động để quan sát rõ sự khác biệt giữa vị trí cân bằng (<code>F<sub>hl</sub> = 0</code>) và vị trí lò xo tự nhiên (<code>F<sub>đh</sub> = 0</code>).',
      answerUnit: 'm/s',
      answerTolerance: { value: 2.4, relTol: 0.01, absTol: 0.02 },
      answerPlaceholder: 'Nhập tốc độ của vật v (m/s)...',
      acceptedAnswers: ['2.4', '12/5'],
      statementHtml: `<p>Một con lắc lò xo treo thẳng đứng gồm lò xo nhẹ có độ cứng <code>k = 40 N/m</code> và vật nhỏ khối lượng <code>m = 0.40 kg</code>. Lấy gia tốc trọng trường <code>g = 10 m/s²</code>. Từ vị trí cân bằng, người ta kích thích cho vật dao động điều hòa theo phương thẳng đứng với biên độ <code>A = 26 cm</code>.</p><p>Tính tốc độ <code>v</code> (theo đơn vị m/s) của vật ngay tại thời điểm đi qua vị trí mà <b>lò xo không biến dạng</b>.</p>`,
      hints: [
        'Phân biệt thật rõ: Ở con lắc lò xo treo thẳng đứng, tại vị trí cân bằng (x = 0) lò xo đã bị dãn tĩnh một đoạn Δl₀ = m·g / k khác 0!',
        'Khi biên độ A > Δl₀, vật sẽ đi lên qua vị trí lò xo có chiều dài tự nhiên. Tại vị trí không biến dạng đó, độ lớn li độ |x| của vật so với vị trí cân bằng bằng bao nhiêu cm?',
        'Tính tần số góc ω = √(k/m) và dùng hệ thức độc lập thời gian v = ω·√(A² − x²) (nhớ đổi ra đơn vị m/s).'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Ở con lắc lò xo nằm ngang, vị trí cân bằng trùng với vị trí lò xo không biến dạng. Nhưng ở con lắc lò xo <b>thẳng đứng</b>, hai vị trí này tách xa nhau một đoạn đúng bằng độ dãn tĩnh <code>Δl₀ = mg/k</code>! Tại vị trí cân bằng <code>x = 0</code> vật có tốc độ cực đại <code>ωA</code>, còn tại vị trí không biến dạng <code>|x| = Δl₀</code> lực đàn hồi triệt tiêu nhưng hợp lực bằng <code>mg</code> nên vật đang chuyển động chậm lại (hoặc nhanh lên) với tốc độ <code>ω√(A² − Δl₀²)</code>.</p>`,
      solutions: [
        {
          tab: 'Cách 1: Hệ thức độc lập thời gian ★',
          title: 'Xác định li độ tại mốc tự nhiên và áp dụng elip pha (x, v)',
          bodyHtml: `<p><b>Bước 1 (Tính tần số góc <code>ω</code> và độ dãn tĩnh <code>Δl₀</code> tại VTCB):</b></p><div class="math-block">ω = √(${F('k', 'm')}) = √(${F('40', '0.40')}) = 10 rad/s</div><div class="math-block">Δl₀ = ${F('m·g', 'k')} = ${F('0.40 × 10', '40')} = 0.10 m = 10 cm</div><p><b>Bước 2 (Xác định li độ <code>x</code> khi lò xo không biến dạng):</b> Chọn gốc tọa độ <code>O</code> tại vị trí cân bằng, chiều dương hướng thẳng đứng xuống dưới. Tại VTCB lò xo đang dãn <code>10 cm</code>, nên vị trí lò xo không biến dạng nằm phía trên VTCB tại li độ:</p><div class="math-block">x = −Δl₀ = −10 cm = −0.10 m &nbsp;&nbsp;(thỏa |x| &lt; A = 0.26 m)</div><p><b>Bước 3 (Tính tốc độ bằng hệ thức độc lập thời gian):</b></p><div class="math-block">v = ω·√(A² − x²) = 10 × √(0.26² − 0.10²) = 10 × √(0.0676 − 0.0100) = 10 × √0.0576 = 10 × 0.24 = 2.4 m/s</div><p><b>Bước 4 (Kiểm chứng bộ ba Pythagore):</b> Các đoạn <code>(10 cm, 24 cm, 26 cm)</code> lập thành tam giác vuông tỉ lệ <code>5–12–13</code> nên kết quả <code>240 cm/s = 2.4 m/s</code> là số chính xác tuyệt đối không làm tròn!</p>`
        },
        {
          tab: 'Cách 2: Bảo toàn cơ năng từ vị trí tự nhiên',
          title: 'Viết cơ năng bao gồm thế năng đàn hồi + thế năng trọng trường',
          bodyHtml: `<p><b>Bước 1 (So cơ năng giữa biên dưới và vị trí tự nhiên):</b> Tại biên dưới, lò xo dãn tổng cộng <code>Δl<sub>max</sub> = Δl₀ + A = 0.10 + 0.26 = 0.36 m</code> và vận tốc bằng <code>0</code>. Tại vị trí tự nhiên, thế năng đàn hồi bằng <code>0</code>, còn vật đã được nâng cao lên đoạn <code>h = 0.36 m</code> so với biên dưới!</p><p><b>Bước 2 (Bảo toàn cơ năng vật lý gốc):</b> <code>½k·Δl<sub>max</sub>² = ½m·v² + m·g·Δl<sub>max</sub> ⇒ ½×40×0.36² = ½×0.40×v² + 0.40×10×0.36 ⇒ 2.592 = 0.20v² + 1.440 ⇒ 0.20v² = 1.152 ⇒ v² = 5.76 ⇒ v = 2.4 m/s</code>!</p>`
        }
      ],
      finalAnswerHtml: 'Tốc độ của vật tại vị trí lò xo không biến dạng là <code>v = 2.4 m/s</code> (hay <code>240 cm/s</code>).',
      answerCalcHtml: '<code>ω = 10 rad/s, Δl₀ = 0.10 m ⇒ v = 10×√(0.26² − 0.10²) = 2.4 m/s</code>.',
      answerVerifyHtml: 'Cơ năng dao động <code>½kA² = ½×40×0.26² = 1.352 J</code> = Động năng tại <code>|x|=0.10 m</code> (<code>½×0.4×2.4² = 1.152 J</code>) + Thế năng điều hòa (<code>½×40×0.10² = 0.200 J</code>)!',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Sai lầm kinh điển là đồng nhất vị trí lò xo không biến dạng với vị trí cân bằng rồi kết luận ngay <code>v = v<sub>max</sub> = ωA = 2.6 m/s</code>! Hoặc ở Cách 2, khi viết <code>½k(Δl)²</code> lại quên cộng thế năng trọng trường <code>mgh</code> (chỉ khi viết theo li độ <code>x</code> tính từ VTCB thì thế năng trọng trường mới được rút gọn vào trong <code>½kx²</code>).</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Khi <code>A &gt; Δl₀</code>, trong mỗi chu kỳ lò xo đi qua vị trí không biến dạng 2 lần (chia chu kỳ thành miền nén phía trên <code>x &lt; −Δl₀</code> và miền dãn phía dưới <code>x &gt; −Δl₀</code>) và độ lớn lực đàn hồi cực tiểu luôn bằng <code>0 N</code>!</p>`,

      exam2: {
        title: 'Điều Kiện Biên Độ Cực Đại Để Vật Đặt Trên Đĩa Lò Xo Không Bị Tách Rời',
        exam: 'Kỳ thi F=ma (Mỹ) & Đề chọn HSG Tỉnh Lớp 11–12',
        twistSummary: 'Phân tích phản lực pháp tuyến N giữa hai vật không gắn chặt khi cùng dao động thẳng đứng: hiện tượng tách rời xảy ra ở biên trên khi gia tốc hướng xuống vượt quá g.',
        answerUnit: 'cm',
        answerTolerance: { value: 10, relTol: 0.01, absTol: 0.1 },
        answerPlaceholder: 'Nhập biên độ cực đại Aₘₐₓ (cm)...',
        acceptedAnswers: ['10', '10.0'],
        statementHtml: `<p>Một lò xo nhẹ có độ cứng <code>k = 150 N/m</code> đặt thẳng đứng trên mặt sàn ngang, đầu dưới gắn cố định vào sàn, đầu trên gắn một chiếc đĩa phẳng nằm ngang có khối lượng <code>M = 1.0 kg</code>. Đặt nhẹ lên mặt đĩa một vật nhỏ khối lượng <code>m = 0.5 kg</code> (vật chỉ đặt tựa lên đĩa, không dán dính). Lấy <code>g = 10 m/s²</code>. Ấn thẳng đứng hệ xuống dưới vị trí cân bằng một đoạn <code>A</code> rồi thả nhẹ để hệ dao động điều hòa.</p><p>Tìm biên độ cực đại <code>A<sub>max</sub></code> (theo đơn vị cm) để vật <code>m</code> luôn nằm tiếp xúc với đĩa <code>M</code> mà không bị tung rời ra trong suốt quá trình dao động.</p>`,
        hints: [
          'Viết phương trình Định luật II Newton riêng cho vật nhỏ m chịu tác dụng của trọng lực m·g (hướng xuống) và áp lực nâng N của đĩa (hướng lên).',
          'Vật m vẫn còn tiếp xúc với đĩa chừng nào N ≥ 0. Trong một chu kỳ dao động, tại vị trí nào gia tốc hướng xuống của hệ lớn nhất khiến N nhỏ nhất?',
          'Áp dụng điều kiện aₘₐₓ = ω²·A ≤ g với ω² = k / (M + m) của toàn hệ hai vật!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Đĩa chỉ có thể <i>đẩy</i> vật <code>m</code> hướng lên (<code>N ≥ 0</code>) chứ không thể <i>kéo</i> vật <code>m</code> xuống nhanh hơn rơi tự do! Khi hệ vọt lên nửa trên vị trí cân bằng, lò xo giảm lực đẩy (thậm chí kéo đĩa xuống nếu lò xo chuyển sang dãn), nếu gia tốc hướng xuống của đĩa vượt quá <code>g</code> thì vật <code>m</code> chỉ rơi được với gia tốc tối đa <code>g</code> nên sẽ bay tách khỏi mặt đĩa!</p>`,
        solutionHtml: `<p><b>Bước 1 (Thiết lập biểu thức phản lực tiếp xúc <code>N</code>):</b> Giả sử hai vật chưa tách rời và cùng dao động điều hòa quanh VTCB chung với tần số góc <code>ω = √[k/(M + m)]</code>. Chọn trục <code>Ox</code> hướng thẳng đứng lên trên (gốc tại VTCB). Khi hệ có li độ <code>x</code>, gia tốc của hệ hướng xuống với giá trị đại số <code>a<sub>xuống</sub> = ω²·x</code>. Xét riêng vật <code>m</code>:</p><div class="math-block">m·g − N = m·a<sub>xuống</sub> &nbsp;&nbsp;⇒&nbsp;&nbsp; N = m·(g − ω²·x)</div><p><b>Bước 2 (Điều kiện không tách rời trên toàn chu kỳ):</b> Để <code>N ≥ 0</code> tại mọi thời điểm thì tại điểm nguy hiểm nhất (biên trên <code>x = +A</code>, nơi <code>N</code> nhỏ nhất) vẫn phải có <code>N<sub>min</sub> ≥ 0</code>:</p><div class="math-block">g − ω²·A ≥ 0 &nbsp;&nbsp;⇔&nbsp;&nbsp; A ≤ ${F('g', 'ω²')} = ${F('(M + m)·g', 'k')}</div><p><b>Bước 3 (Thay số tìm <code>A<sub>max</sub></code>):</b> Với <code>M = 1.0 kg</code>, <code>m = 0.5 kg</code>, <code>g = 10 m/s²</code>, <code>k = 150 N/m</code>:</p><div class="math-block">A<sub>max</sub> = ${F('(1.0 + 0.5) × 10', '150')} = ${F('15', '150')} = 0.10 m = 10 cm</div>`,
        secondWayHtml: `<p><b>Cách 2 (Nhận diện ý nghĩa vật lý tại vị trí lò xo tự nhiên):</b> Độ nén tĩnh của lò xo tại VTCB là <code>Δl₀ = (M + m)g/k = 10 cm</code>. Khi <code>A = 10 cm = Δl₀</code>, biên trên trùng khít với vị trí lò xo không biến dạng! Nếu <code>A &gt; 10 cm</code>, khi vượt qua mốc tự nhiên lò xo bắt đầu bị <i>dãn</i> và kéo đĩa <code>M</code> xuống khiến đĩa rơi xuống với gia tốc <code>g + F<sub>kéo</sub>/M &gt; g</code>, lập tức bỏ rơi vật <code>m</code> phía trên!</p>`,
        finalAnswerHtml: 'Biên độ cực đại để vật không tách rời khỏi đĩa là <code>A<sub>max</sub> = 10 cm</code>.',
        answerCalcHtml: '<code>A<sub>max</sub> = (M + m)g / k = (1.5 × 10) / 150 = 0.10 m = 10 cm</code>.',
        answerVerifyHtml: 'Tại biên trên <code>x = +10 cm</code>, gia tốc hướng xuống <code>a<sub>max</sub> = [150/1.5]×0.10 = 10 m/s² = g</code> nên <code>N<sub>min</sub> = 0 N</code> (vừa chạm ngưỡng không trọng lượng!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Viết nhầm ω² = k/m hoặc k/M</div><p>Nhiều thí sinh xét vật <code>m</code> rồi viết <code>A<sub>max</sub> = mg/k = 3.33 cm</code> hoặc chỉ lấy khối lượng đĩa <code>Mg/k = 6.67 cm</code>! Phải nhớ chừng nào chưa tách rời thì cả hai vật là một khối thống nhất có tổng quán tính <code>(M + m)</code>.</p>`
      },

      exam3: {
        title: 'Hai Tần Số Cộng Hưởng Sóng Dừng Liên Tiếp Trên Dây Một Đầu Tự Do',
        exam: 'Đề thi Quốc gia & Physics Bowl (AAPT Mỹ)',
        twistSummary: 'Khác với dây hai đầu cố định có đủ mọi họa âm nguyên n·f₀, dây một đầu cố định – một đầu tự do chỉ cộng hưởng ở các họa âm BẬC LẺ (1, 3, 5...) nên hiệu hai tần số liên tiếp gấp ĐÔI tần số cơ bản!',
        answerUnit: 'm/s',
        answerTolerance: { value: 90, relTol: 0.01, absTol: 0.3 },
        answerPlaceholder: 'Nhập tốc độ truyền sóng v trên dây (m/s)...',
        acceptedAnswers: ['90', '90.0'],
        statementHtml: `<p>Một sợi dây đàn hồi căng ngang có chiều dài <code>L = 1.5 m</code>, một đầu giữ cố định, đầu còn lại gắn vào một vòng nhẫn rất nhẹ trượt không ma sát trên thanh dọc (đầu tự do). Khi kích thích bằng nguồn dao động biên độ rất nhỏ tại đầu cố định với tần số <code>f₁ = 45 Hz</code> thì trên dây hình thành sóng dừng ổn định. Tăng dần liên tục tần số nguồn rung thì thấy tần số kế tiếp gần nhất cũng tạo ra sóng dừng ổn định trên dây là <code>f₂ = 75 Hz</code>.</p><p>Tính tốc độ truyền sóng <code>v</code> (theo đơn vị m/s) trên sợi dây.</p>`,
        hints: [
          'Kiểm tra tỉ số f₁ : f₂ = 45 : 75 = 3 : 5 — đúng là tỉ số của hai số nguyên lẻ liên tiếp đặc trưng cho dây một đầu cố định, một đầu tự do!',
          'Với dây một đầu cố định – một đầu tự do, điều kiện chiều dài dây là L = (2k − 1)·(λ / 4) nên dãy tần số cộng hưởng là fₖ = (2k − 1) · [v / (4L)].',
          'Lấy hiệu hai tần số liên tiếp f₂ − f₁ = [(2k + 1) − (2k − 1)] · [v / (4L)] = 2 · [v / (4L)] = v / (2L) (chú ý thừa số 2!).'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Đầu cố định bắt buộc là <b>nút sóng</b>, đầu tự do bắt buộc là <b>bụng sóng</b>. Vì khoảng cách từ nút tới bụng liền kề là <code>λ/4</code> và mỗi bó sóng thêm vào luôn dài <code>λ/2 = 2×(λ/4)</code>, nên mỗi bậc sóng dừng kế tiếp phải tăng thêm <code>2</code> lần <code>f₀</code> chứ không phải <code>1</code> lần <code>f₀</code>!</p>`,
        solutionHtml: `<p><b>Bước 1 (Thiết lập phổ tần số sóng dừng trên dây một đầu cố định – một đầu tự do):</b> Điều kiện có nút tại một đầu và bụng tại đầu kia là:</p><div class="math-block">L = (2k − 1)·${F('λ', '4')} = (2k − 1)·${F('v', '4f')} &nbsp;&nbsp;⇒&nbsp;&nbsp; f<sub>k</sub> = (2k − 1)·${F('v', '4L')} = (2k − 1)·f₀ &nbsp;&nbsp;(k = 1, 2, 3, ...)</div><p>trong đó tần số cơ bản (âm cơ bản 1/4 bước sóng) là <code>f₀ = v / (4L)</code>.</p><p><b>Bước 2 (Xác định tần số cơ bản từ hai họa âm lẻ liên tiếp):</b> Hai tần số sóng dừng liên tiếp ứng với <code>(2k − 1)</code> và <code>(2k + 1)</code>:</p><div class="math-block">f₂ − f₁ = [(2k + 1) − (2k − 1)]·f₀ = 2f₀ &nbsp;&nbsp;⇒&nbsp;&nbsp; f₀ = ${F('f₂ − f₁', '2')} = ${F('75 − 45', '2')} = 15 Hz</div><p><i>(Kiểm tra: <code>f₁ = 3f₀ = 45 Hz</code> là họa âm bậc 3; <code>f₂ = 5f₀ = 75 Hz</code> là họa âm bậc 5!).</i></p><p><b>Bước 3 (Tính tốc độ truyền sóng trên dây):</b></p><div class="math-block">v = 4·L·f₀ = 4 × 1.5 × 15 = 90 m/s</div>`,
        secondWayHtml: `<p><b>Cách 2 (Công thức bất biến cho hiệu hai tần số liên tiếp):</b> Dù dây có hai đầu cố định (<code>f<sub>n</sub> = n·v/2L</code>) hay một đầu tự do (<code>f<sub>k</sub> = (2k−1)·v/4L</code>), hiệu giữa hai tần số cộng hưởng liên tiếp <b>luôn luôn bằng</b> <code>Δf = v / (2L)</code>! Suy ra ngay <code>v = 2L·(f₂ − f₁) = 2 × 1.5 × 30 = 90 m/s</code>.</p>`,
        finalAnswerHtml: 'Tốc độ truyền sóng trên sợi dây là <code>v = 90 m/s</code>.',
        answerCalcHtml: '<code>2f₀ = 75 − 45 = 30 Hz ⇒ f₀ = 15 Hz ⇒ v = 4 × 1.5 × 15 = 90 m/s</code>.',
        answerVerifyHtml: 'Tại <code>f₁ = 45 Hz</code>, <code>λ₁ = 90/45 = 2.0 m ⇒ L = 1.5 m = 3×(λ₁/4)</code> (1 bó nguyên + nửa bó); tại <code>f₂ = 75 Hz</code>, <code>λ₂ = 1.2 m ⇒ L = 1.5 m = 5×(λ₂/4)</code> (2 bó nguyên + nửa bó)!',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy sai số gấp đôi kinh điển của Bài 3</div><p>Phần lớn học sinh nhớ mang máng tần số nhỏ nhất của dây một đầu tự do là <code>v/(4L)</code> nên lấy luôn <code>f₂ − f₁ = v/(4L)</code>, tính ra <code>v = 4 × 1.5 × 30 = 180 m/s</code> (sai gấp đôi!). Hãy kiểm tra ngược: nếu <code>v = 180 m/s</code> thì <code>f₀ = 30 Hz</code>, làm sao sinh ra được sóng dừng ở <code>45 Hz = 1.5f₀</code>?!</p>`
      },

      exam4: {
        title: 'Biên Độ Mới Sau Va Chạm Mềm Rơi Tự Do Vào Đĩa Của Con Lắc Lò Xo Thẳng Đứng',
        exam: 'Đề thi Olympic 30/4 & Tuyển chọn HSG Quốc gia Chuyên Lý',
        twistSummary: 'Khi viên đất sét dính vào đĩa đang nằm ở VTCB cũ, hệ vừa nhận vận tốc tức thời vừa bị DỊCH CHUYỂN VỊ TRÍ CÂN BẰNG MỚI xuống thấp hơn đoạn mg/k — tạo tam giác vuông pha 5–12–13!',
        answerUnit: 'cm',
        answerTolerance: { value: 13, relTol: 0.01, absTol: 0.1 },
        answerPlaceholder: 'Nhập biên độ dao động mới A (cm)...',
        acceptedAnswers: ['13', '13.0'],
        statementHtml: `<p>Một lò xo nhẹ có độ cứng <code>k = 90 N/m</code> được treo thẳng đứng vào giá cố định, đầu dưới gắn một đĩa nhỏ khối lượng <code>M = 2.05 kg</code> đang nằm đứng yên ở vị trí cân bằng. Từ độ cao <code>h = 0.80 m</code> ngay phía trên mặt đĩa, người ta thả rơi tự do một viên đất sét khối lượng <code>m = 0.45 kg</code> xuống va chạm hoàn toàn mềm (dính chặt) vào đĩa trong thời gian cực ngắn. Lấy <code>g = 10 m/s²</code>.</p><p>Tính biên độ dao động điều hòa <code>A</code> (theo đơn vị cm) của hệ hai vật ngay sau va chạm.</p>`,
        hints: [
          'Bước 1: Tính vận tốc rơi v₀ = √(2gh) của đất sét ngay trước khi chạm đĩa, rồi dùng bảo toàn động lượng cho va chạm mềm tức thời để tìm vận tốc chung V ngay sau va chạm.',
          'Bước 2 (Điểm mấu chốt dễ quên nhất!): Sau khi thêm khối lượng m dính vào đĩa, vị trí cân bằng MỚI O\' của hệ (M + m) có còn trùng với vị trí va chạm O ban đầu nữa không, hay đã hạ thấp xuống một đoạn x₀ = m·g / k?',
          'Bước 3: Tính tần số góc mới ω = √[k / (M + m)] và áp dụng công thức biên độ từ quy chiếu O\': A = √[x₀² + (V / ω)²]!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Mọi phương trình dao động điều hòa <code>A² = x² + (v/ω)²</code> chỉ đúng khi li độ <code>x</code> được đo từ <b>vị trí cân bằng thực sự đang có hiệu lực</b> của hệ! Ngay sau va chạm, hệ đang đứng tại VTCB cũ <code>O</code>, cách VTCB mới <code>O'</code> một khoảng <code>|x₀| = mg/k = 5 cm</code> chứ không phải ở <code>x = 0</code>!</p>`,
        solutionHtml: `<p><b>Bước 1 (Vận tốc của hệ ngay sau va chạm mềm tức thời):</b> Tốc độ viên đất sét ngay trước va chạm là <code>v₀ = √(2gh) = √(2 × 10 × 0.80) = 4.0 m/s</code>. Trong thời gian va chạm cực ngắn, độ biến dạng lò xo chưa kịp đổi nên xung lượng ngoại lực không đáng kể; bảo toàn động lượng theo phương thẳng đứng cho tổng khối lượng <code>M + m = 2.05 + 0.45 = 2.50 kg</code>:</p><div class="math-block">V = ${F('m·v₀', 'M + m')} = ${F('0.45 × 4.0', '2.50')} = 0.72 m/s = 72 cm/s</div><p><b>Bước 2 (Tần số góc mới và độ dịch chuyển vị trí cân bằng):</b> Sau va chạm, hệ dao động với tần số góc mới:</p><div class="math-block">ω = √(${F('k', 'M + m')}) = √(${F('90', '2.50')}) = √36 = 6.0 rad/s</div><p>Tại vị trí va chạm <code>O</code>, lò xo mới chỉ dãn <code>Mg/k</code>, trong khi tại VTCB mới <code>O'</code> lò xo phải dãn <code>(M + m)g/k</code>. Vậy ngay sau va chạm, hệ đang có li độ ban đầu so với VTCB mới <code>O'</code> (chọn chiều dương hướng xuống) là:</p><div class="math-block">x₀ = −${F('m·g', 'k')} = −${F('0.45 × 10', '90')} = −0.05 m = −5 cm</div><p><b>Bước 3 (Tính biên độ dao động mới <code>A</code>):</b></p><div class="math-block">A = √(x₀² + (${F('V', 'ω')})²) = √((−5)² + (${F('72', '6.0')})²) = √(5² + 12²) = 13 cm</div>`,
        secondWayHtml: `<p><b>Cách 2 (Bảo toàn cơ năng sau va chạm quanh VTCB mới):</b> Chọn mốc thế năng điều hòa tại VTCB mới <code>O'</code>. Ngay sau va chạm tại <code>O</code> (cách <code>O'</code> đoạn <code>0.05 m</code>), cơ năng dao động của hệ là <code>E = ½kx₀² + ½(M + m)V² = ½×90×0.05² + ½×2.50×0.72² = 0.1125 + 0.6480 = 0.7605 J</code>. Từ <code>½kA² = 0.7605 ⇒ A² = 0.0169 m² ⇒ A = 0.13 m = 13 cm</code>.</p>`,
        finalAnswerHtml: 'Biên độ dao động của hệ hai vật sau va chạm là <code>A = 13 cm</code>.',
        answerCalcHtml: '<code>v₀ = 4 m/s ⇒ V = 0.72 m/s, ω = 6 rad/s ⇒ V/ω = 12 cm; |x₀| = 5 cm ⇒ A = √(5² + 12²) = 13 cm</code>.',
        answerVerifyHtml: 'Bộ số Pythagore <code>5 cm – 12 cm – 13 cm</code> khớp tuyệt đối cả phương pháp động học pha lẫn phương pháp năng lượng!',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy chết người của Bài 4: Quên độ dịch VTCB x₀ = 5 cm làm ra A = 12 cm!</div><p>Nếu tưởng vị trí va chạm vẫn là vị trí cân bằng (<code>x₀ = 0</code>), thí sinh sẽ ghi ngay <code>A = V/ω = 72/6 = 12 cm</code> (bẫy kinh điển nhất trong các đề thi HSG Dao động cơ!). Chỉ ở con lắc lò xo <i>nằm ngang</i> va chạm theo phương ngang thì VTCB mới không dịch chuyển.</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 306: THỰC NGHIỆM CON LẮC ĐƠN ĐO g & TRUYỀN SAI SỐ
       ====================================================================== */
    {
      id: 306,
      grade: 3,
      domain: 'exp',
      curriculumRank: 6,
      traditions: ['uk_eu', 'us'],
      topic: 'Dạng 6: Tuyến Tính Hóa Đồ Thị Thực Nghiệm Con Lắc Đơn, Khử Sai Số Hệ Thống & Truyền Sai Số',
      shortTitle: 'Thực Nghiệm Con Lắc Đơn Đo g & Truyền Sai Số',
      title: 'Khử Sai Số Hệ Thống Bán Kính Quả Nặng Bằng Hệ Số Góc Đồ Thị T² Theo L',
      exam: 'British Physics Olympiad (BPhO Experimental) & EuPhO',
      stars: 3,
      vizId: 'phys_306_pendexp',
      vizTitle: 'Đồ Thị Hồi Quy Tuyến Tính T²–L Kèm Thanh Sai Số (Error Bars) & Trùng Phùng',
      vizGuideHtml: 'Điều chỉnh bán kính quả nặng ẩn <code>r</code> hoặc độ nghiêng đường khớp trên đồ thị <code>T² – L</code> để thấy vì sao hệ số góc <code>Δ(T²)/ΔL</code> khử hoàn toàn sai số gốc tọa độ.',
      answerUnit: 'm/s²',
      answerTolerance: { value: 9.87, relTol: 0.005, absTol: 0.02 },
      answerPlaceholder: 'Nhập gia tốc trọng trường g (m/s²)...',
      acceptedAnswers: ['9.87'],
      statementHtml: `<p>Trong bài thực hành xác định gia tốc trọng trường <code>g</code> bằng con lắc đơn dao động với biên độ góc nhỏ (<code>α₀ &lt; 5°</code>), một học sinh chỉ dùng thước đo chiều dài <code>L</code> của phần sợi dây (từ điểm treo đến mép trên của quả cầu nặng chứ chưa cộng bán kính quả cầu) rồi đo chu kỳ <code>T</code> ứng với nhiều giá trị <code>L</code> khác nhau. Khi vẽ đường thẳng khớp tốt nhất (hồi quy tuyến tính) biểu diễn <code>T²</code> (trục tung, đơn vị <code>s²</code>) theo <code>L</code> (trục hoành, đơn vị <code>m</code>), đường thẳng đi qua hai điểm chuẩn <code>P₁(L₁ = 0.25 m; T₁² = 1.05 s²)</code> và <code>P₂(L₂ = 1.05 m; T₂² = 4.25 s²)</code>. Lấy <code>π² = 9.87</code>.</p><p>Tính giá trị gia tốc trọng trường <code>g</code> (theo đơn vị m/s²) xác định đúng từ đường thẳng thực nghiệm trên.</p>`,
      hints: [
        'Chiều dài hiệu dụng thật của con lắc đơn tính tới khối tâm quả cầu là L(thật) = L + r (với r là bán kính quả cầu chưa biết). Hãy viết biểu thức lý thuyết của T² theo biến đo L!',
        'Từ T² = (4π²/g)·L + (4π²r/g), nhận xét: bán kính r chỉ làm dịch tung độ gốc chứ KHÔNG làm thay đổi hệ số góc a = 4π²/g của đường thẳng!',
        'Tính hệ số góc a = (T₂² − T₁²) / (L₂ − L₁) từ hai điểm chuẩn P₁, P₂ rồi suy ra g = 4π² / a.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Đây chính là triết lý cốt lõi của Vật lý thực nghiệm trường phái Anh – Châu Âu (BPhO/EuPhO): một phép đo đơn lẻ <code>g = 4π²L₁/T₁²</code> sẽ bị nhiễm <b>sai số hệ thống</b> nặng nề do thiếu bán kính quả cầu <code>r</code>. Nhưng khi khảo sát sự biến thiên và lấy <b>đạo hàm / hệ số góc</b> của đường thẳng tuyến tính hóa, mọi hằng số cộng lệch không đổi đều triệt tiêu sạch!</p>`,
      solutions: [
        {
          tab: 'Cách 1: Phương pháp Hệ số góc hồi quy ★',
          title: 'Tuyến tính hóa T² = a·L + b để khử hoàn toàn sai số hệ thống r',
          bodyHtml: `<p><b>Bước 1 (Thiết lập mô hình tuyến tính thực tế):</b> Gọi <code>r</code> là khoảng cách không đổi từ mép trên quả nặng tới khối tâm của nó. Chiều dài hiệu dụng của con lắc đơn là <code>L<sub>hd</sub> = L + r</code>, do đó công thức chu kỳ dao động nhỏ <code>T = 2π√(L<sub>hd</sub>/g)</code> khi bình phương hai vế cho phương trình bậc nhất theo <code>L</code>:</p><div class="math-block">T² = (${F('4π²', 'g')})·L + ${F('4π²·r', 'g')} = a·L + b</div><p><b>Bước 2 (Xác định hệ số góc <code>a</code> từ hai điểm chuẩn trên đường hồi quy):</b></p><div class="math-block">a = ${F('T₂² − T₁²', 'L₂ − L₁')} = ${F('4.25 − 1.05', '1.05 − 0.25')} = ${F('3.20', '0.80')} = 4.00 s²/m</div><p><b>Bước 3 (Suy ra gia tốc trọng trường <code>g</code>):</b> Từ <code>a = 4π² / g</code> với <code>π² = 9.87</code>:</p><div class="math-block">g = ${F('4π²', 'a')} = ${F('4 × 9.87', '4.00')} = 9.87 m/s²</div><p><b>Bước 4 (Tìm thêm sai số gốc ẩn):</b> Tung độ gốc <code>b = 1.05 − 4.00×0.25 = 0.05 s²</code> cho biết luôn bán kính quả cầu là <code>r = b/a = 0.05/4.00 = 0.0125 m = 1.25 cm</code> mà không cần dùng thước kẹp!</p>`
        },
        {
          tab: 'Cách 2: Khử ẩn r từ hệ hai phương trình',
          title: 'Giải trực tiếp hệ 2 ẩn (g, r) từ hai cặp dữ liệu chuẩn',
          bodyHtml: `<p><b>Bước 1 (Viết hệ phương trình tại <code>P₁</code> và <code>P₂</code>):</b> Ta có <code>L₁ + r = g·T₁²/(4π²)</code> và <code>L₂ + r = g·T₂²/(4π²)</code>.</p><p><b>Bước 2 (Trừ vế theo vế khử <code>r</code>):</b> <code>L₂ − L₁ = [g/(4π²)]·(T₂² − T₁²) ⇒ g = 4π²·(L₂ − L₁)/(T₂² − T₁²) = 4 × 9.87 × (0.80 / 3.20) = 9.87 m/s²</code>.</p>`
        }
      ],
      finalAnswerHtml: 'Gia tốc trọng trường xác định từ hệ số góc đồ thị là <code>g = 9.87 m/s²</code>.',
      answerCalcHtml: '<code>a = (4.25 − 1.05)/(1.05 − 0.25) = 4.00 s²/m ⇒ g = 4×9.87 / 4.00 = 9.87 m/s²</code>.',
      answerVerifyHtml: 'Thay ngược <code>g = 9.87 m/s², r = 0.0125 m</code>: tại <code>L₁ = 0.25 m</code>, <code>T₁² = 4×(0.2625) = 1.05 s²</code>; tại <code>L₂ = 1.05 m</code>, <code>T₂² = 4×(1.0625) = 4.25 s²</code> (khớp 100%).',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm thực nghiệm nghiêm trọng: Thay lẻ một điểm vào g = 4π²L/T²!</div><p>Nếu thí sinh chỉ lấy điểm <code>P₁</code> thay vào <code>g = 4π²L₁/T₁² = 4×9.87×0.25/1.05 = 9.40 m/s²</code> (sai lệch gần <code>5%</code>!), hoặc lấy trung bình hai điểm rời rạc vẫn hoàn toàn sai vì chưa khử tung độ gốc <code>b = 0.05 s² ≠ 0</code>.</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong mọi bài thi Thực nghiệm Olympiad (BPhO, EuPhO, IPhO), khi đồ thị tuyến tính hóa <code>Y = aX + b</code> không đi qua gốc tọa độ như lý thuyết sơ cấp dự đoán, tung độ gốc <code>b</code> không phải là "lỗi vẽ sai" mà chính là chìa khóa đo được một tham số ẩn của thiết bị!</p>`,

      exam2: {
        title: 'Tìm Bán Kính Quả Cầu Con Lắc Từ Tung Độ Gốc Phương Trình Hồi Quy',
        exam: 'British Physics Olympiad (BPhO Practical) & IJSO Experimental',
        twistSummary: 'Khai thác cả hệ số góc a và tung độ gốc b của phương trình hồi quy T² = a·L + b để trích xuất kích thước hình học r = b/a độc lập hoàn toàn với g và π!',
        answerUnit: 'cm',
        answerTolerance: { value: 3, relTol: 0.01, absTol: 0.03 },
        answerPlaceholder: 'Nhập bán kính r của quả cầu (cm)...',
        acceptedAnswers: ['3', '3.0'],
        statementHtml: `<p>Một nhóm học sinh lắp thí nghiệm con lắc đơn gồm sợi dây mảnh nhẹ buộc vào mép trên của một quả cầu kim loại đặc đồng chất bán kính <code>r</code> chưa biết. Gọi <code>L</code> (tính bằng <code>m</code>) là chiều dài phần dây đo từ điểm treo cố định tới mép trên quả cầu và <code>T</code> (tính bằng <code>s</code>) là chu kỳ dao động nhỏ của con lắc. Xử lý hồi quy tuyến tính chuỗi số liệu thực nghiệm, nhóm thu được phương trình đường thẳng khớp tốt nhất là <code>T² = 4.00·L + 0.12</code> (trong hệ đơn vị SI).</p><p>Tính bán kính <code>r</code> (theo đơn vị cm) của quả cầu kim loại.</p>`,
        hints: [
          'Khối tâm của quả cầu đặc đồng chất nằm tại tâm hình học của nó, cách mép trên một đoạn đúng bằng bán kính r.',
          'Viết phương trình lý thuyết T² = (4π²/g)·(L + r) = (4π²/g)·L + (4π²/g)·r và đồng nhất hệ số với T² = 4.00·L + 0.12.',
          'Lập tỉ số tung độ gốc chia hệ số góc (b / a) sẽ khử sạch 4π²/g, rồi đổi từ mét sang cm!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Hoành độ giao điểm của đường thẳng hồi quy kéo dài cắt trục hoành (<code>T² = 0</code>) xảy ra tại <code>L + r = 0 ⇒ L = −r</code>! Nghĩa là độ lớn hoành độ gốc âm <code>|−b/a|</code> chính là bán kính quả cầu mà không cần tra bất kỳ hằng số <code>π</code> hay <code>g</code> nào.</p>`,
        solutionHtml: `<p><b>Bước 1 (Đồng nhất phương trình lý thuyết và phương trình hồi quy):</b> Vì quả cầu đặc đồng chất nên chiều dài hiệu dụng tính từ điểm treo tới khối tâm là <code>L<sub>hd</sub> = L + r</code>:</p><div class="math-block">T² = (${F('4π²', 'g')})·(L + r) = (${F('4π²', 'g')})·L + (${F('4π²', 'g')})·r</div><p>Đối chiếu với phương trình thực nghiệm <code>T² = 4.00·L + 0.12</code>, ta đồng nhất hai hệ số:</p><div class="math-block">a = ${F('4π²', 'g')} = 4.00 s²/m, &nbsp;&nbsp;&nbsp; b = (${F('4π²', 'g')})·r = a·r = 0.12 s²</div><p><b>Bước 2 (Tính bán kính <code>r</code> của quả cầu):</b></p><div class="math-block">r = ${F('b', 'a')} = ${F('0.12', '4.00')} = 0.030 m = 3 cm</div>`,
        secondWayHtml: `<p><b>Cách 2 (Ngoại suy hoành độ gốc <code>T² → 0</code>):</b> Cho <code>T² = 0</code> trong cả mô hình vật lý (<code>L<sub>hd</sub> = L + r = 0</code>) lẫn phương trình đường thẳng (<code>4.00·L + 0.12 = 0 ⇒ L = −0.03 m</code>). Suy ra ngay <code>r = −L<sub>gốc</sub> = 0.03 m = 3 cm</code>.</p>`,
        finalAnswerHtml: 'Bán kính của quả cầu kim loại là <code>r = 3 cm</code>.',
        answerCalcHtml: '<code>r = b / a = 0.12 / 4.00 = 0.03 m = 3 cm</code>.',
        answerVerifyHtml: 'Kiểm tra thứ nguyên: <code>[b]/[a] = s² / (s²/m) = m</code>; tại <code>L = 0</code> (quả cầu treo sát điểm treo), <code>T² = 4.00×0.03 = 0.12 s²</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy làm tròn π và quên đổi đơn vị của Bài 2</div><p>Nếu thí sinh tự ý lấy <code>π ≈ 3.14</code> để tính trung gian <code>g</code> rồi mới vòng lại tính <code>r</code> sẽ gây sai số làm tròn không cần thiết, hoặc quên đổi <code>0.03 m</code> sang <code>3 cm</code> theo yêu cầu đơn vị của ô trả lời.</p>`
      },

      exam3: {
        title: 'Truyền Sai Số Tỉ Đối Cực Đại Trong Phép Đo Gián Tiếp Gia Tốc Trọng Trường',
        exam: 'Chuẩn Thực hành THPT Chuyên & USAPhO / BPhO',
        twistSummary: 'Áp dụng quy tắc vi phân lôgarit truyền sai số cho thương số có bậc lũy thừa g = 4π²L / T²: sai số luôn CỘNG tuyệt đối và số mũ 2 của T nhân đôi đóng góp sai số thời gian!',
        answerUnit: '%',
        answerTolerance: { value: 1.0, relTol: 0.01, absTol: 0.01 },
        answerPlaceholder: 'Nhập sai số tỉ đối cực đại δg (%)...',
        acceptedAnswers: ['1', '1.0'],
        statementHtml: `<p>Trong thí nghiệm đo gia tốc trọng trường theo công thức <code>g = 4π²L / T²</code>, một học sinh đo chiều dài hiệu dụng của con lắc đơn được kết quả <code>L = 100.0 ± 0.4 cm</code> và dùng đồng hồ bấm giây đo tổng thời gian của <code>N = 50</code> dao động toàn phần liên tiếp được <code>t = 100.0 ± 0.3 s</code>. Lấy số <code>π</code> đủ chính xác để bỏ qua sai số của <code>π</code>.</p><p>Tính <b>sai số tỉ đối cực đại</b> <code>δg = (Δg / g) × 100%</code> (theo đơn vị %) của phép đo gia tốc trọng trường này.</p>`,
        hints: [
          'Chu kỳ T = t / N (với N = 50 là số đếm chính xác không có sai số). Vậy sai số tỉ đối của một chu kỳ ΔT / T bằng bao nhiêu lần Δt / t?',
          'Lấy lôgarit tự nhiên biểu thức g = 4π²L · T⁻²: ln(g) = ln(4π²) + ln(L) − 2·ln(T).',
          'Khi chuyển từ vi phân sang sai số cực đại, mọi dấu trừ đều phải đổi thành dấu CỘNG tuyệt đối: δg = δL + 2·δT!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Vì sao phải đếm tới <code>N = 50</code> chu kỳ thay vì bấm giây 1 chu kỳ? Vì sai số phản xạ bấm/dừng tay của con người luôn cỡ <code>Δt ≈ 0.3 s</code> dù đo ngắn hay dài! Nếu đo 1 chu kỳ (<code>2.0 s</code>) thì <code>δT = 0.3/2.0 = 15%</code> (hỏng hoàn toàn phép đo), còn đo 50 chu kỳ (<code>100.0 s</code>) giúp nén sai số tỉ đối <code>δT = Δt/t</code> xuống chỉ còn <code>0.3%</code>!</p>`,
        solutionHtml: `<p><b>Bước 1 (Tính sai số tỉ đối của chiều dài <code>L</code> và chu kỳ <code>T</code>):</b></p><div class="math-block">δL = ${F('ΔL', 'L̄')} = ${F('0.4', '100.0')} = 0.004 = 0.4%</div><p>Vì <code>T = t / N</code> với <code>N = 50</code> là số nguyên chính xác (<code>ΔN = 0</code>), nên <code>ΔT = Δt / N</code> và sai số tỉ đối của chu kỳ bằng đúng sai số tỉ đối của tổng thời gian <code>t</code>:</p><div class="math-block">δT = ${F('ΔT', 'T̄')} = ${F('Δt / N', 't̄ / N')} = ${F('Δt', 't̄')} = ${F('0.3', '100.0')} = 0.003 = 0.3%</div><p><b>Bước 2 (Công thức truyền sai số cực đại cho <code>g = 4π²L / T²</code>):</b> Lấy vi phân lôgarit và lấy trị tuyệt đối từng số hạng độc lập:</p><div class="math-block">δg = ${F('Δg', 'ḡ')} = ${F('ΔL', 'L̄')} + 2·${F('ΔT', 'T̄')} = δL + 2·δT</div><p><b>Bước 3 (Thay số kết luận):</b></p><div class="math-block">δg = 0.4% + 2 × 0.3% = 0.4% + 0.6% = 1.0%</div>`,
        secondWayHtml: `<p><b>Cách 2 (Kiểm chứng trực tiếp bằng hai biên cực trị xấu nhất):</b> Giá trị trung bình <code>ḡ = 4π²×1.000 / 2.000² = π²</code>. Giá trị cực đại có thể xảy ra khi tử số lớn nhất (<code>L<sub>max</sub> = 100.4 cm</code>) đồng thời mẫu số nhỏ nhất (<code>t<sub>min</sub> = 99.7 s</code>): <code>g<sub>max</sub> / ḡ = (1.004) / (0.997)² ≈ 1.004 × 1.00603 ≈ 1.01005</code>, tức tăng thêm đúng <code>1.0%</code>!</p>`,
        finalAnswerHtml: 'Sai số tỉ đối cực đại của phép đo gia tốc trọng trường là <code>δg = 1.0%</code>.',
        answerCalcHtml: '<code>δg = 0.4% + 2 × 0.3% = 1.0%</code>.',
        answerVerifyHtml: 'Đóng góp sai số từ chu kỳ (<code>0.6%</code>) vẫn lớn gấp rưỡi đóng góp từ chiều dài (<code>0.4%</code>) do bậc lũy thừa 2 của <code>T</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Ba bẫy sai số kinh điển của Bài 3</div><p>(1) Thấy <code>T²</code> nằm dưới mẫu số nên lấy dấu trừ <code>0.4% − 0.6%</code> (sai hoàn toàn: sai số cực đại không bao giờ tự triệt tiêu!); (2) Quên hệ số <code>2</code> của bậc mũ <code>T²</code> làm ra <code>0.7%</code>; (3) Chia nhầm <code>δT = 0.3% / 50</code> một lần nữa trong khi <code>t = 100.0 s</code> đã là thời gian của cả 50 chu kỳ!</p>`
      },

      exam4: {
        title: 'Phương Pháp Con Lắc Trùng Phùng Borda Đo Chu Kỳ Độ Chính Xác Cao',
        exam: 'Tuyển tập Thực nghiệm IPhO / BPhO & HSG Quốc gia',
        twistSummary: 'Ứng dụng hiện tượng phách cơ học (vernier thời gian): giữa hai lần trùng phùng cùng chiều liên tiếp, con lắc nhanh hơn thực hiện nhiều hơn con lắc chuẩn đúng 1 dao động toàn phần!',
        answerUnit: 's',
        answerTolerance: { value: 1.96, relTol: 0.002, absTol: 0.002 },
        answerPlaceholder: 'Nhập chu kỳ T của con lắc khảo sát (s)...',
        acceptedAnswers: ['1.96'],
        statementHtml: `<p>Để đo chu kỳ <code>T</code> của một con lắc khảo sát với độ chính xác rất cao mà không bị ảnh hưởng bởi sai số bấm giây bằng tay, người ta treo nó dao động nhỏ trong mặt phẳng song song ngay trước một con lắc đồng hồ chuẩn có chu kỳ đúng bằng <code>T₀ = 2.00 s</code>. Quan sát qua kính ngắm đặt trên đường thẳng cân bằng thấy tại thời điểm đầu hai con lắc đi qua vị trí cân bằng <b>cùng chiều</b> trùng khít nhau (hiện tượng trùng phùng). Sau đó con lắc khảo sát dao động <b>nhanh hơn</b> con lắc chuẩn, và đến lần trùng phùng <b>cùng chiều kế tiếp gần nhất</b> thì con lắc chuẩn vừa thực hiện được đúng <code>N = 49</code> dao động toàn phần.</p><p>Tính chu kỳ <code>T</code> (theo đơn vị s) của con lắc khảo sát.</p>`,
        hints: [
          'Con lắc khảo sát dao động "nhanh hơn" con lắc chuẩn nghĩa là chu kỳ T của nó nhỏ hơn hay lớn hơn T₀ = 2.00 s?',
          'Hai con lắc xuất phát cùng pha và lần đầu tiên gặp lại nhau CÙNG PHA (đi qua VTCB cùng chiều) khi pha của con lắc nhanh hơn vượt hơn pha con lắc chuẩn đúng 2π radian — tức nhiều hơn đúng 1 dao động toàn phần!',
          'Trong cùng khoảng thời gian trùng phùng Δt, con lắc chuẩn thực hiện N = 49 chu kỳ T₀ thì con lắc khảo sát đã thực hiện (N + 1) = 50 chu kỳ T!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Phương pháp trùng phùng hoạt động y hệt <b>thước kẹp du xích (Vernier caliper)</b> nhưng trên trục thời gian! Thay vì đo trực tiếp 1 chu kỳ lẻ, ta chỉ cần đếm số nguyên lần đung đưa <code>N</code> giữa hai lần chập khít qua ống ngắm, đẩy độ chính xác phép đo <code>g</code> lên tới phần vạn (<code>10⁻⁴</code>) ngay từ thế kỷ 19 (thí nghiệm Borda &amp; Kater)!</p>`,
        solutionHtml: `<p><b>Bước 1 (Phân tích độ lệch pha giữa hai lần trùng phùng cùng chiều liên tiếp):</b> Tần số góc của hai con lắc là <code>ω = 2π/T</code> và <code>ω₀ = 2π/T₀</code>. Vì con lắc khảo sát dao động nhanh hơn nên <code>T &lt; T₀</code> (<code>ω &gt; ω₀</code>). Để hai con lắc từ trạng thái trùng khít cùng chiều lần đầu tiên trở lại trạng thái trùng khít <b>cùng chiều</b> kế tiếp sau khoảng thời gian <code>τ</code>, góc pha của con lắc nhanh phải vượt trước đúng một vòng tròn lượng giác <code>2π</code>:</p><div class="math-block">(ω − ω₀)·τ = 2π &nbsp;&nbsp;⇔&nbsp;&nbsp; ${F('τ', 'T')} − ${F('τ', 'T₀')} = 1</div><p><b>Bước 2 (Liên hệ số chu kỳ toàn phần):</b> Trong khoảng thời gian <code>τ = N·T₀</code> mà con lắc chuẩn thực hiện được <code>N = 49</code> dao động toàn phần, con lắc khảo sát thực hiện được đúng <code>N + 1 = 50</code> dao động toàn phần:</p><div class="math-block">N·T₀ = (N + 1)·T &nbsp;&nbsp;⇒&nbsp;&nbsp; T = ${F('N', 'N + 1')}·T₀</div><p><b>Bước 3 (Thay số tìm kết quả):</b></p><div class="math-block">T = ${F('49', '49 + 1')} × 2.00 = ${F('98.00', '50')} = 1.96 s</div>`,
        secondWayHtml: `<p><b>Cách 2 (Công thức tần số phách):</b> Tần số trùng phùng cùng pha bằng hiệu hai tần số: <code>f<sub>tp</sub> = f − f₀</code>. Thời gian giữa hai lần trùng phùng là <code>τ = 49 × 2.00 = 98 s ⇒ f<sub>tp</sub> = 1/98 Hz</code>. Vì <code>f₀ = 1/2 Hz</code> nên <code>f = 1/2 + 1/98 = 50/98 Hz ⇒ T = 1/f = 98/50 = 1.96 s</code>.</p>`,
        finalAnswerHtml: 'Chu kỳ dao động của con lắc khảo sát là <code>T = 1.96 s</code>.',
        answerCalcHtml: '<code>T = (49 / 50) × 2.00 = 1.96 s</code>.',
        answerVerifyHtml: 'Sau <code>τ = 98.00 s</code>: con lắc chuẩn hoàn thành <code>98.00 / 2.00 = 49</code> chu kỳ; con lắc khảo sát hoàn thành <code>98.00 / 1.96 = 50</code> chu kỳ (hơn đúng 1 chu kỳ!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Hai bẫy thường gặp của Bài 4: Nhầm dấu (N − 1) và trùng phùng ngược chiều</div><p>(1) Dùng nhầm <code>49 / 48 × 2.00 ≈ 2.042 s</code> (trái với giả thiết con lắc khảo sát dao động <i>nhanh hơn</i> ⇒ phải có <code>T &lt; 2.00 s</code>!); (2) Nếu đề chỉ nói "hai lần đi qua VTCB trùng nhau liên tiếp <i>không phân biệt chiều</i>" thì ngay ở nửa thời gian <code>τ/2 = 49 s</code> chúng đã lướt qua nhau <i>ngược chiều</i> (lệch pha <code>π</code>, chênh nhau <code>0.5</code> chu kỳ).</p>`
      }
    }
  ];

  /* ========================================================================
     BÁCH KHOA ĐỊNH LUẬT & CÔNG THỨC CẤP ĐỘ 3 (301..306)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_3 = {
    301: {
      name: 'Hệ Định Luật Bảo Toàn Động Lượng Theo Phương & Định Lý Động Năng Khối Tâm König',
      formulaHtml: `P<sub>x</sub> = m₁v<sub>1x</sub> + m₂v<sub>2x</sub> = const &nbsp;(khi ∑F<sub>ngoại,x</sub> = 0); &nbsp;&nbsp; K = ${F('P²', '2(m₁ + m₂)')} + ${F('1', '2')}μ·v<sub>rel</sub>² &nbsp;với&nbsp; μ = ${F('m₁m₂', 'm₁ + m₂')}`,
      symbolsHtml: '<ul><li><code>P<sub>x</sub></code>: Hình chiếu động lượng hệ lên trục tự do không có ngoại lực (<code>kg·m/s</code>).</li><li><code>μ</code>: Khối lượng rút gọn của hệ hai hạt (<code>kg</code>).</li><li><code>v<sub>rel</sub> = |v₁ − v₂|</code>: Tốc độ tương đối giữa hai vật (<code>m/s</code>).</li></ul>',
      operationHtml: 'Trong các hệ nêm trượt trên sàn nhẵn hoặc xe goòng mang con lắc, phản lực mặt sàn triệt tiêu bảo toàn động lượng thẳng đứng nhưng hoàn toàn vuông góc với phương ngang. Do đó thành phần động lượng ngang bất biến, khóa chặt phần động năng khối tâm <code>P<sub>x</sub>²/[2(m₁+m₂)]</code>; chỉ còn phần động năng tương đối <code>½μv<sub>rel</sub>²</code> được phép chuyển hóa thành thế năng trọng trường, thế năng lò xo hoặc nhiệt biến dạng.',
      applicationsHtml: 'Thiết kế vùng hấp thụ xung lực va chạm ô tô, tính toán tán xạ hạt cơ bản trong máy gia tốc, bộ giảm chấn lò xo toa tàu hỏa và con lắc thử đạn đạo học.',
      examFormulas: {
        1: '<b>Bài 1:</b> Tại đỉnh leo trên nêm nhẵn, <code>v<sub>m/M</sub> = 0</code> nên toàn bộ động năng tương đối đầu <code>½μv₀²</code> biến thành thế năng <code>mgh<sub>max</sub></code>.',
        2: '<b>Bài 2:</b> Hệ đứng yên ban đầu có <code>P<sub>x</sub> = 0</code>, khi tách rời theo phương ngang động năng chia tỉ lệ nghịch với khối lượng: <code>K<sub>m</sub>/K<sub>M</sub> = M/m</code>.',
        3: '<b>Bài 3:</b> Lò xo đạt độ nén cực đại ngay tại khoảnh khắc hai xe cùng vận tốc khối tâm <code>V</code>, thế năng đàn hồi cực đại bằng <code>½μ(v₁ − v₂)²</code>.',
        4: '<b>Bài 4:</b> Tách nghiêm ngặt va chạm mềm tức thời của hệ con (có mất cơ năng, xe chưa kịp chạy) khỏi quá trình đung đưa bảo toàn cơ năng của toàn hệ.'
      }
    },
    302: {
      name: 'Nguyên Lý I & II Nhiệt Động Lực Học Trên Giản Đồ Trạng Thái p–V',
      formulaHtml: `δQ = dU + p·dV, &nbsp;&nbsp; U = ${F('i', '2')}nRT = ${F('i', '2')}pV, &nbsp;&nbsp; A<sub>chu trình</sub> = ∮ p·dV, &nbsp;&nbsp; η = ${F('A<sub>chu trình</sub>', 'Q<sub>nhận</sub>')} &lt; 1 − ${F('T<sub>min</sub>', 'T<sub>max</sub>')}`,
      symbolsHtml: '<ul><li><code>i</code>: Số bậc tự do phân tử khí (<code>i = 3</code> đơn nguyên tử, <code>i = 5</code> lưỡng nguyên tử rắn).</li><li><code>A<sub>chu trình</sub></code>: Công cơ học thuần trong 1 chu trình = diện tích miền khép kín trên mặt phẳng <code>p–V</code> (dương khi thuận chiều kim đồng hồ, đơn vị <code>J</code>).</li><li><code>Q<sub>nhận</sub></code>: Tổng chỉ các phần nhiệt lượng dương (<code>δQ &gt; 0</code>) mà khí hấp thụ (<code>J</code>).</li></ul>',
      operationHtml: 'Nội năng <code>U</code> là hàm trạng thái (chỉ phụ thuộc tích <code>pV</code>), trong khi công <code>A</code> và nhiệt <code>Q</code> là hàm quá trình (phụ thuộc hình dạng đường đi trên giản đồ <code>p–V</code>). Trên một quá trình bất kỳ <code>p(V)</code>, dấu của truyền nhiệt quyết định bởi tổng vi phân <code>δQ = (i/2)(p·dV + V·dp) + p·dV</code>, đổi dấu ngay nơi đường quá trình tiếp xúc với họ đường đoạn nhiệt <code>dp/dV = −γp/V</code>.',
      applicationsHtml: 'Phân tích chu trình động cơ đốt trong Otto – Diesel – Stirling, máy nén khí công nghiệp và bộ truyền động pít-tông đàn hồi nhiệt.',
      examFormulas: {
        1: '<b>Bài 1:</b> Chu trình chữ nhật thuận chiều kim đồng hồ có công bằng diện tích <code>Δp·ΔV</code>; chỉ hai nhánh tăng áp và dãn đẳng áp có <code>Q &gt; 0</code>.',
        2: '<b>Bài 2:</b> Trên đoạn thẳng giảm áp <code>p/p₁ + V/V₁ = const</code>, tích <code>pV</code> là hàm parabol bậc hai đạt đỉnh cực đại ngay tại trung điểm đoạn thẳng.',
        3: '<b>Bài 3:</b> Kiểm tra phương trình vi phân <code>δQ(V) = 0</code> để tách phần nhận nhiệt thực sự khỏi phần tỏa nhiệt ẩn ở cuối đoạn thẳng dãn nở.',
        4: '<b>Bài 4:</b> Pít-tông nhẹ ép lò xo từ đáy chân không tạo quy luật tuyến tính <code>p ∝ V</code>, cho công <code>A = ½nRΔT</code> và nhiệt dung mol không đổi <code>C = C<sub>V</sub> + R/2</code>.'
      }
    },
    303: {
      name: 'Hệ Định Luật Kirchhoff, Định Lý Điện Thế Nút Millman & Bảo Toàn Điện Tích Mạch Tụ',
      formulaHtml: `∑I<sub>đến</sub> = ∑I<sub>đi</sub>, &nbsp;&nbsp; V<sub>A</sub> − V<sub>B</sub> = ${F('∑ (E<sub>k</sub> / r<sub>k</sub>)', '∑ (1 / r<sub>k</sub>)')}, &nbsp;&nbsp; A<sub>nguồn</sub> = ∑E·Δq = ΔW<sub>tụ</sub> + Q<sub>tỏa</sub>`,
      symbolsHtml: '<ul><li><code>V<sub>M</sub></code>: Điện thế tĩnh điện tại nút <code>M</code> so với nút mốc <code>0 V</code> (<code>V</code>).</li><li><code>Δq</code>: Điện lượng dịch chuyển qua nhánh/khóa hoặc qua nguồn điện (<code>C</code> hoặc <code>μC</code>).</li><li><code>W<sub>tụ</sub> = ½CU²</code>: Năng lượng điện trường tích trữ trong tụ điện (<code>J</code>).</li></ul>',
      operationHtml: 'Trong trạng thái dừng một chiều, tụ điện đóng vai trò hở mạch đối với dòng liên tục nên điện thế các nút nối điện trở được ấn định bởi mạng điện trở và nguồn. Khi chuyển khóa <code>K</code>, sự tái phân bố điện tích trên các bản tụ tuân theo bảo toàn điện tích trên từng cụm đảo dẫn điện và bảo toàn năng lượng toàn mạch <code>A<sub>nguồn</sub> = ΔW<sub>C</sub> + Q<sub>Joule</sub></code>.',
      applicationsHtml: 'Mạch phối hợp nguồn điện dự phòng UPS, cầu đo cảm biến Wheatstone lệch, bộ biến đổi nguồn tụ chuyển mạch (switched-capacitor DC-DC converter) trên vi mạch chip.',
      examFormulas: {
        1: '<b>Bài 1:</b> Dùng công thức điện thế nút Millman tính <code>U<sub>AB</sub></code> một bước; nguồn nào có <code>E<sub>k</sub> &lt; U<sub>AB</sub></code> thì đang nhận dòng nạp ngược.',
        2: '<b>Bài 2:</b> Mạch cầu đối xứng chéo <code>R₁ = R₄, R₂ = R₃</code> thỏa bất biến thế <code>V<sub>M</sub> + V<sub>N</sub> = U</code> rút gọn hệ Kirchhoff còn 1 ẩn.',
        3: '<b>Bài 3:</b> Lập tổng đại số điện tích <code>Q<sub>M</sub></code> của đúng các bản tụ gắn vào nút <code>M</code> trước và sau khi đóng khóa để tìm <code>|Δq|</code>.',
        4: '<b>Bài 4:</b> Tính công nguồn <code>E·Δq</code> trừ độ biến thiên năng lượng tụ <code>ΔW<sub>C</sub></code> để tìm tổng nhiệt lượng tỏa ra trên điện trở trong quá trình quá độ.'
      }
    },
    304: {
      name: 'Khúc Xạ Cực Tiểu Qua Lăng Kính & Giao Thoa Quang Học Hai Khe Young',
      formulaHtml: `n = ${F('sin[(A + D<sub>min</sub>)/2]', 'sin(A/2)')}, &nbsp;&nbsp;&nbsp; δ = d₂ − d₁ = ${F('a·x', 'L')}, &nbsp;&nbsp;&nbsp; i = ${F('λ·L', 'a')}`,
      symbolsHtml: '<ul><li><code>A, D<sub>min</sub></code>: Góc chiết quang của lăng kính và góc lệch cực tiểu của tia sáng (<code>°</code>).</li><li><code>a, L</code>: Khoảng cách giữa hai khe sáng kết hợp và khoảng cách từ hai khe tới màn (<code>m</code> hoặc <code>mm</code>).</li><li><code>λ, i</code>: Bước sóng ánh sáng và khoảng vân giao thoa trên màn (<code>m</code>, <code>μm</code>, <code>mm</code>).</li></ul>',
      operationHtml: 'Cả hai hiện tượng đều bắt nguồn từ bản chất sóng và nguyên lý Fermat về quang lộ <code>∫n·ds</code>: trong lăng kính, cực trị của góc lệch xảy ra tại cấu hình đối xứng thuận nghịch <code>r₁ = r₂ = A/2</code>; trong giao thoa Young, hai sóng cầu kết hợp tăng cường khi hiệu quang lộ bằng số nguyên lần bước sóng <code>kλ</code> và triệt tiêu khi bằng số bán nguyên lần bước sóng <code>(k + ½)λ</code>.',
      applicationsHtml: 'Máy quang phổ lăng kính phân tích thành phần hóa học sao, giao thoa kế đo bề dày màng mỏng nano và kiểm tra chiết suất khí/thủy tinh chính xác.',
      examFormulas: {
        1: '<b>Bài 1:</b> Tại cực tiểu góc lệch, đặt ngay <code>r₁ = r₂ = A/2</code> rồi dùng định luật Snell tìm <code>i</code> và <code>D<sub>min</sub> = 2i − A</code>.',
        2: '<b>Bài 2:</b> Gắn dấu tọa độ hai phía qua gốc vân trung tâm; vân tối thứ <code>N</code> tính từ tâm luôn cách tâm <code>(N − 0.5)i</code>.',
        3: '<b>Bài 3:</b> Bản mỏng dày <code>e</code> chiết suất <code>n</code> cộng thêm quang lộ <code>(n − 1)e</code>, kéo hệ vân dịch về phía khe có bản mỏng đoạn <code>(n − 1)eL/a</code>.',
        4: '<b>Bài 4:</b> Rút <code>λ = a·x<sub>M</sub>/(kL)</code> và chặn trong đoạn đóng <code>[λ<sub>tím</sub>; λ<sub>đỏ</sub>]</code> để đếm các bậc nguyên <code>k</code> trùng tại điểm <code>M</code>.'
      }
    },
    305: {
      name: 'Động Lực Học Dao Động Điều Hòa Thẳng Đứng & Cộng Hưởng Sóng Dừng Trên Dây',
      formulaHtml: `ω = √(${F('k', 'm')}), &nbsp;&nbsp; Δl₀ = ${F('mg', 'k')}, &nbsp;&nbsp; A² = x² + (${F('v', 'ω')})², &nbsp;&nbsp; L = n·${F('λ', '2')} &nbsp;(2 cố định) &nbsp;hoặc&nbsp; (2k − 1)·${F('λ', '4')} &nbsp;(1 tự do)`,
      symbolsHtml: '<ul><li><code>Δl₀</code>: Độ biến dạng tĩnh của lò xo tại vị trí cân bằng thẳng đứng (<code>m</code>).</li><li><code>x</code>: Li độ tức thời của vật tính từ <b>vị trí cân bằng hiệu lực</b> (<code>m</code>).</li><li><code>λ, v</code>: Bước sóng và tốc độ truyền sóng ngang trên dây căng (<code>m</code>, <code>m/s</code>).</li></ul>',
      operationHtml: 'Trọng lực không đổi chỉ dịch chuyển vị trí cân bằng của con lắc lò xo thẳng đứng một đoạn <code>Δl₀ = mg/k</code> mà không làm đổi tần số góc <code>ω = √(k/m)</code>. Trên dây đàn hồi hữu hạn, sự giao thoa giữa sóng tới và sóng phản xạ tạo hệ nút – bụng cố định trong không gian khi chiều dài dây khớp điều kiện biên phản xạ tại hai đầu.',
      applicationsHtml: 'Hệ thống treo giảm xóc ô tô, bàn rung thử nghiệm tách vật hàng không vũ trụ, thiết kế nhạc cụ dây đàn và ống sáo cộng hưởng âm học.',
      examFormulas: {
        1: '<b>Bài 1:</b> Vị trí lò xo tự nhiên cách vị trí cân bằng một li độ <code>|x| = Δl₀ = mg/k</code>; thay vào <code>v = ω√(A² − x²)</code>.',
        2: '<b>Bài 2:</b> Điều kiện không tách rời giữa hai vật chồng lên nhau khi dao động thẳng đứng là gia tốc cực đại ở biên trên không vượt quá <code>g</code> (<code>ω²A ≤ g</code>).',
        3: '<b>Bài 3:</b> Dây một đầu cố định – một đầu tự do chỉ có các họa âm bậc lẻ <code>(2k − 1)f₀</code> nên khoảng cách giữa hai tần số liên tiếp bằng <code>2f₀ = v/(2L)</code>.',
        4: '<b>Bài 4:</b> Sau va chạm mềm làm tăng khối lượng treo trên lò xo thẳng đứng, phải tính li độ đầu <code>|x₀| = mg/k</code> đối với vị trí cân bằng mới.'
      }
    },
    306: {
      name: 'Phương Pháp Tuyến Tính Hóa Đồ Thị Thực Nghiệm, Truyền Sai Số & Con Lắc Trùng Phùng',
      formulaHtml: `T² = (${F('4π²', 'g')})·L + (${F('4π²r', 'g')}), &nbsp;&nbsp;&nbsp; ${F('Δg', 'g')} = ${F('ΔL', 'L')} + 2·${F('ΔT', 'T')}, &nbsp;&nbsp;&nbsp; f<sub>trùng phùng</sub> = |f₁ − f₂|`,
      symbolsHtml: '<ul><li><code>a, b</code>: Hệ số góc (<code>s²/m</code>) và tung độ gốc (<code>s²</code>) của đường thẳng hồi quy <code>T² = a·L + b</code>.</li><li><code>δX = ΔX / X̄</code>: Sai số tỉ đối cực đại của đại lượng đo <code>X</code> (không thứ nguyên hoặc <code>%</code>).</li><li><code>N</code>: Số chu kỳ toàn phần của con lắc chuẩn giữa hai lần trùng phùng cùng pha liên tiếp.</li></ul>',
      operationHtml: 'Biến đổi đại số phương trình phi tuyến thành dạng đường thẳng <code>Y = aX + b</code> cho phép sử dụng toàn bộ tập dữ liệu để vừa khử nhiễu ngẫu nhiên vừa tách sai số hệ thống ra khỏi hệ số góc <code>a</code>. Phép lấy vi phân lôgarit định lượng chính xác trọng số phóng đại sai số theo số mũ của từng biến đo.',
      applicationsHtml: 'Đo trường trọng lực địa vật lý thăm dò khoáng sản, chuẩn hóa đồng hồ cơ thiên văn và thiết kế quy trình kiểm định chất lượng đo lường chuẩn ISO.',
      examFormulas: {
        1: '<b>Bài 1:</b> Luôn tính <code>g = 4π² / a</code> qua hệ số góc <code>a = Δ(T²)/ΔL</code> để loại bỏ hoàn toàn độ lệch gốc chưa biết.',
        2: '<b>Bài 2:</b> Lấy thương số <code>b / a</code> của phương trình hồi quy <code>T² = a·L + b</code> để tìm bán kính quả cầu mà không phụ thuộc vào <code>g</code>.',
        3: '<b>Bài 3:</b> Đo <code>N</code> chu kỳ liên tiếp giúp giữ <code>δT = Δt / t</code> nhỏ; khi truyền sai số vào <code>L / T²</code> phải nhân đôi <code>δT</code> và cộng tuyệt đối.',
        4: '<b>Bài 4:</b> Giữa hai lần trùng phùng cùng chiều liên tiếp, con lắc nhanh hơn luôn thực hiện nhiều hơn con lắc chậm đúng <code>1</code> dao động toàn phần.'
      }
    }
  };

  /* ========================================================================
     CHUYÊN KHẢO SƯ PHẠM SÂU 6 TRỤC CẤP ĐỘ 3 (301..306)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_3 = {
    301: {
      theoryConditionsHtml: 'Định luật bảo toàn động lượng theo trục <code>Ox</code> chỉ áp dụng khi tổng hình chiếu ngoại lực lên trục <code>Ox</code> bằng <code>0</code> (hoặc xung lượng ngoại lực <code>F<sub>x</sub>Δt → 0</code> trong va chạm cực ngắn). Định luật bảo toàn cơ năng chỉ áp dụng trong giai đoạn không có ma sát trượt và không có biến dạng dẻo / va chạm mềm.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Tán xạ đàn hồi trên mục tiêu di động chính là nguyên lý làm chậm nơtron nhanh bằng chất điều hòa nước nặng trong lò phản ứng hạt nhân và kỹ thuật hỗ trợ hấp dẫn (gravity assist slingshot) giúp tàu Voyager tăng tốc khi bay vòng qua Sao Mộc!',
      problems: {
        1: {
          howToThinkHtml: 'Hễ thấy nêm đặt trên sàn nhẵn (không gắn chặt), phản xạ đầu tiên là đánh dấu ngay: nêm sẽ chạy ngang và tại đỉnh leo hai vật có cùng vận tốc ngang <code>V</code>.',
          theoryApplyHtml: 'Viết cặp đôi <code>mv₀ = (m + M)V</code> và <code>½mv₀² = ½(m + M)V² + mgh<sub>max</sub></code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính tốc độ của vật <code>m</code> và nêm <code>M</code> sau khi vật trượt ngược trở lại hết mặt nêm xuống sàn ngang (Đáp số: <code>v\' = −2 m/s</code>, <code>V\' = 4 m/s</code>).'
        },
        2: {
          howToThinkHtml: 'Hệ xuất phát từ trạng thái nghỉ nên khối tâm nằm yên theo phương ngang suốt quá trình; khi vật rời chân rãnh tiếp tuyến ngang, hai vectơ vận tốc hoàn toàn cùng phương ngược chiều.',
          theoryApplyHtml: 'Từ <code>mv = MV</code> rút <code>V = (m/M)v</code> thế thẳng vào <code>mgH = ½mv² + ½MV²</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu trong lúc vật trượt xuống từ đỉnh tới chân rãnh mà vật dịch ngang so với nêm một đoạn <code>L = 1.6 m</code>, hãy tính độ dịch chuyển của nêm so với sàn (Đáp số: <code>ΔX<sub>M</sub> = mL/(m + M) = 0.40 m</code>).'
        },
        3: {
          howToThinkHtml: 'Nhận diện thời điểm biên khoảng cách: hai vật tiến lại gần khi <code>v₁ &gt; v₂</code> và lùi xa khi <code>v₁ &lt; v₂</code>, vậy điểm ngắn nhất của lò xo xảy ra đúng lúc <code>v₁ = v₂ = V</code>.',
          theoryApplyHtml: 'Sử dụng khối lượng rút gọn <code>½kΔx<sub>max</sub>² = ½μ(v₁ − v₂)²</code> giúp giảm một nửa khối lượng tính toán dễ sai số.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tìm vận tốc của mỗi xe sau khi lò xo dãn hết trở lại và hai xe tách rời nhau (Đáp số: <code>v₁\' = −1 m/s</code>, <code>v₂\' = +5 m/s</code>).'
        },
        4: {
          howToThinkHtml: 'Phát hiện cái bẫy lớn nhất bằng cách vẽ lực căng dây <code>T</code> ở khoảnh khắc va chạm: dây thẳng đứng nên <code>T<sub>x</sub> = 0</code>, xe <code>M</code> chưa thể biết có viên đạn vừa bắn vào quả cầu!',
          theoryApplyHtml: 'Chia bài toán làm hai bài con nối tiếp nhau tại mốc vận tốc đầu giai đoạn hai <code>u = m₀v₀/(m₀ + m₁)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính vận tốc cực đại của xe goòng <code>M</code> trong suốt quá trình quả cầu đung đưa qua lại sau đó (Đáp số: đạt được khi quả cầu quay lại vị trí thấp nhất lần đầu, <code>V<sub>max</sub> = 2m<sub>g</sub>u/(m<sub>g</sub> + M) = 3.2 m/s</code>).'
        }
      }
    },
    302: {
      theoryConditionsHtml: 'Các công thức <code>U = (i/2)nRT</code> và <code>pV = nRT</code> áp dụng cho khí lý tưởng ở trạng thái cân bằng nhiệt động (quá trình chuẩn tĩnh, bậc tự do <code>i</code> không đổi trong dải nhiệt độ khảo sát).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Phân tích dấu vi phân dòng nhiệt <code>δQ</code> trên mặt phẳng <code>p–V</code> là công cụ thiết kế buồng tái sinh nhiệt (regenerator) trong động cơ nhiệt ngoài Stirling dùng cho tàu ngầm siêu êm và trạm năng lượng mặt trời tập trung.',
      problems: {
        1: {
          howToThinkHtml: 'Đưa mọi đại lượng công và nhiệt về tích cơ sở <code>p₀V₀</code>; kiểm tra dấu của <code>ΔU</code> và <code>A</code> trên từng cạnh chữ nhật trước khi đưa vào mẫu số <code>Q<sub>nhận</sub></code>.',
          theoryApplyHtml: 'Đẳng tích <code>Q = (3/2)VΔp</code>, đẳng áp <code>Q = (5/2)pΔV</code>, công chu trình <code>A = Δp·ΔV</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay khí đơn nguyên tử bằng khí lưỡng nguyên tử (<code>i = 5</code>) trên cùng chu trình này thì hiệu suất nhiệt bằng bao nhiêu? (Đáp số: <code>A / [(5/2)×2 + (7/2)×2] = 1/12 ≈ 8.33%</code>).'
        },
        2: {
          howToThinkHtml: 'Đừng bao giờ tin hai đầu mút cùng nhiệt độ nghĩa là đẳng nhiệt — hãy lập phương trình đường thẳng và khảo sát tích <code>p(V)·V</code>!',
          theoryApplyHtml: 'Chuyển về biến không thứ nguyên <code>x = V/V₀</code> để đưa hàm nhiệt độ về parabol chuẩn <code>T(x) = T₁x(4 − x)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tìm tỉ số giữa nhiệt độ cực đại và nhiệt độ cực tiểu của khí trong toàn bộ chu trình tam giác vuông trên (Đáp số: <code>T<sub>max</sub> / T₁ = 4</code>).'
        },
        3: {
          howToThinkHtml: 'Với mọi đoạn thẳng nghiêng xuống bên phải trên giản đồ <code>p–V</code> (<code>dp/dV &lt; 0</code>), luôn phải đặt câu hỏi phản biện: điểm tiếp xúc đoạn nhiệt <code>δQ = 0</code> có lọt vào bên trong đoạn đang xét không?',
          theoryApplyHtml: 'Giải <code>δQ = dU + p·dV = 0</code> tìm <code>V* = [5/(8)]×4V₀ = 2.5V₀</code> rồi chỉ lấy tích phân nhiệt từ <code>V<sub>A</sub></code> tới <code>V*</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính hiệu suất nhiệt chính xác của chu trình tam giác vuông <code>1(p₀,V₀) → 2(3p₀,V₀) → 3(p₀,3V₀) → 1</code> với khí đơn nguyên tử (Đáp số: <code>A = 2p₀V₀</code>, <code>Q<sub>nhận</sub> = 3p₀V₀ + 4.5p₀V₀ = 7.5p₀V₀ ⇒ η = 4/15 ≈ 26.67%</code>!).'
        },
        4: {
          howToThinkHtml: 'Khi ngoài xi-lanh là chân không và lò xo không biến dạng tại <code>V = 0</code>, đường biểu diễn quá trình đi thẳng qua gốc tọa độ <code>p–V</code>.',
          theoryApplyHtml: 'Sử dụng bảo toàn năng lượng cho hệ (Khí + Lò xo): <code>Q = ΔU + Δ(½kz²) = (3/2)nRΔT + (1/2)nRΔT</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính nhiệt dung mol đẳng quá trình <code>C = Q/(nΔT)</code> theo <code>R</code> của quá trình lò xo trên (Đáp số: <code>C = 2R = 16.62 J/(mol·K)</code>).'
        }
      }
    },
    303: {
      theoryConditionsHtml: 'Định luật Kirchhoff áp dụng cho mạch thông số tập trung ở chế độ dừng hoặc chuẩn dừng. Trong mạch chứa tụ điện ở chế độ ổn định một chiều, dòng qua nhánh chứa tụ bằng <code>0</code> nhưng hiệu điện thế trên tụ nói chung khác <code>0</code>.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Quy tắc bảo toàn điện tích nút cô lập và tổn hao năng lượng chuyển mạch <code>½C(ΔU)²</code> chính là giới hạn vật lý cốt lõi quyết định mức tiêu thụ điện năng động (<code>P = αCFV²</code>) của hàng tỷ bóng bán dẫn CMOS trong bộ vi xử lý hiện đại!',
      problems: {
        1: {
          howToThinkHtml: 'Mạch nhiều nhánh song song nối chung hai nút <code>A, B</code> là sân khấu lý tưởng nhất của công thức điện thế nút Millman.',
          theoryApplyHtml: 'Giải <code>U<sub>AB</sub> = (E₁/r₁ + E₂/r₂)/(1/r₁ + 1/r₂ + 1/R)</code> rồi suy ra dòng từng nhánh.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tìm giá trị điện trở tải <code>R</code> để dòng điện chạy qua nguồn yếu <code>E₂ = 6 V</code> vừa vặn bằng <code>0</code> (Đáp số: cần <code>U<sub>AB</sub> = 6 V ⇒ I₁ = 9 A = I<sub>R</sub> ⇒ R = 6/9 = 2/3 Ω</code>).'
        },
        2: {
          howToThinkHtml: 'Trước khi đặt bút viết 3 vòng Kirchhoff, hãy xoay ngược mạch 180° xem cấu trúc điện trở có tự trùng khít không để lấy ngay phương trình đối xứng thế.',
          theoryApplyHtml: 'Kết hợp <code>V<sub>M</sub> + V<sub>N</sub> = U</code> với Kirchhoff 1 tại một nút duy nhất.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính điện trở tương đương toàn mạch <code>R<sub>AB</sub></code> của mạch cầu lệch trên (Đáp số: <code>R<sub>AB</sub> = 7 V / 5 A = 1.4 Ω</code>).'
        },
        3: {
          howToThinkHtml: 'Khoanh một đường cong kín bao quanh riêng nút <code>M</code> và hai bản tụ gắn vào <code>M</code>: trước khi đóng khóa tổng điện tích trong túi kín bằng <code>0</code>, sau khi đóng khóa chênh lệch bao nhiêu chính là lượng đã đi qua khóa <code>K</code>.',
          theoryApplyHtml: 'Tính <code>V<sub>N</sub></code> từ bộ chia áp điện trở rồi tính <code>Q<sub>M,sau</sub> = −C₁(V<sub>A</sub> − V<sub>N</sub>) + C₂(V<sub>N</sub> − V<sub>B</sub>)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Xác định chiều dòng điện tử tự do (êlectron) dịch chuyển qua khóa <code>K</code> sau khi đóng khóa (Đáp số: điện tích dương đi từ <code>N → M</code> nên êlectron chạy từ <code>M → N</code>).'
        },
        4: {
          howToThinkHtml: 'Không cần giải phương trình vi phân khi đề hỏi tổng nhiệt lượng từ đầu tới khi tắt hẳn — hãy lập bảng kiểm toán năng lượng Nguồn – Tụ – Trở!',
          theoryApplyHtml: 'Tính đúng điện lượng dịch chuyển qua nguồn <code>Δq = +CE − (−CE) = 2CE</code> để tìm <code>A<sub>nguồn</sub> = 2CE²</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay điện trở <code>R = 40 Ω</code> bằng <code>R\' = 100 Ω</code> thì tổng nhiệt lượng tỏa ra thay đổi thế nào? (Đáp số: Vẫn giữ nguyên <code>12 mJ</code>, chỉ thời gian phóng nạp kéo dài hơn 2.5 lần!).'
        }
      }
    },
    304: {
      theoryConditionsHtml: 'Công thức lăng kính yêu cầu chùm tia hẹp đơn sắc và góc tới đủ lớn để không bị phản xạ toàn phần ở mặt bên thứ hai (<code>r₂ ≤ i<sub>gh</sub></code>). Công thức khoảng vân Young <code>i = λL/a</code> áp dụng trong điều kiện gần trục (<code>a ≪ L</code> và <code>x ≪ L</code>).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Nguyên lý dịch vân giao thoa khi chèn một lớp vật chất làm trễ pha là nền tảng của giao thoa kế laser LIGO phát hiện sóng hấp dẫn với độ nhạy biến dạng không-thời gian nhỏ hơn <code>1/10000</code> đường kính hạt prôtôn!',
      problems: {
        1: {
          howToThinkHtml: 'Nhớ cặp khóa vàng của cực tiểu góc lệch lăng kính: tia trong lăng kính vuông góc mặt phân giác góc <code>A</code>, tức <code>r₁ = r₂ = A/2</code>.',
          theoryApplyHtml: 'Tính <code>r = 30°</code>, dùng <code>sin i = n·sin r</code> suy ra <code>i</code> và <code>D<sub>min</sub> = 2i − A</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tìm góc tới <code>i₁</code> nhỏ nhất để tia sáng bắt đầu ló ra được khỏi mặt bên thứ hai của lăng kính trên (Đáp số: cần <code>r₂ ≤ 45° ⇒ r₁ ≥ 15° ⇒ sin i<sub>min</sub> = √2·sin 15° = (√3 − 1)/2 ⇒ i<sub>min</sub> ≈ 21.47°</code>).'
        },
        2: {
          howToThinkHtml: 'Vẽ nhanh trục số tọa độ có mốc <code>0</code> tại vân trung tâm: hai bên khác dấu thì cộng độ lớn, cùng bên cùng dấu thì trừ độ lớn.',
          theoryApplyHtml: 'Vân sáng bậc 3 ở <code>+3i</code>, vân tối thứ 4 bên đối diện ở <code>−3.5i</code> ⇒ khoảng cách <code>6.5i</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trên đoạn thẳng nối giữa hai vị trí đó có tổng cộng bao nhiêu vân sáng? (Đáp số: <code>k ∈ {−3, −2, −1, 0, 1, 2, 3}</code> gồm <code>7</code> vân sáng).'
        },
        3: {
          howToThinkHtml: 'Vân trung tâm luôn "đuổi theo" nhánh bị trễ pha (nhánh đặt bản thủy tinh) để rút ngắn đường đi hình học bù lại phần trễ trong thủy tinh.',
          theoryApplyHtml: 'Cân bằng độ rút ngắn hình học <code>a·Δy/L</code> với độ tăng quang lộ <code>(n − 1)e</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu nhúng toàn bộ hệ thống (gồm cả hai khe, bản mỏng và màn) vào nước có chiết suất <code>n<sub>0</sub> = 4/3</code> thì độ dịch chuyển vân trung tâm bằng bao nhiêu? (Đáp số: hiệu quang lộ trong nước là <code>(n − n₀)e</code> và quang lộ hình học nhân <code>n₀</code> nên <code>Δy\' = [(n/n₀) − 1]eL/a = (9/8 − 1)×12×1.5 = 2.25 mm</code>!).'
        },
        4: {
          howToThinkHtml: 'Cố định điểm <code>M</code> nghĩa là cố định hiệu đường đi <code>δ<sub>M</sub> = a·x<sub>M</sub>/L</code>; bài toán quy về tìm các ước của <code>δ<sub>M</sub></code> nằm trong cửa sổ bước sóng nhìn thấy.',
          theoryApplyHtml: 'Giải <code>δ<sub>M</sub>/λ<sub>đỏ</sub> ≤ k ≤ δ<sub>M</sub>/λ<sub>tím</sub></code> trên tập số nguyên dương.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Cũng tại điểm <code>M (x<sub>M</sub> = 7.2 mm)</code> đó, có bao nhiêu bức xạ đơn sắc cho <b>vân tối</b>? (Đáp số: <code>4.74 ≤ m + 0.5 ≤ 9.0 ⇒ m ∈ {5, 6, 7, 8}</code> gồm <code>4</code> bức xạ cho vân tối).'
        }
      }
    },
    305: {
      theoryConditionsHtml: 'Dao động của con lắc lò xo là điều hòa khi lò xo tuân theo định luật Hooke trong giới hạn đàn hồi, khối lượng lò xo không đáng kể và không xảy ra mất liên kết (tách vật hay chùng dây).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Hiện tượng cộng hưởng các họa âm sóng dừng bậc lẻ trên cấu trúc một đầu ngàm – một đầu tự do chính là nguyên lý hoạt động của đầu dò vi cơ nguyên tử (AFM cantilever) dùng để chụp ảnh từng nguyên tử trên bề mặt vật liệu nano!',
      problems: {
        1: {
          howToThinkHtml: 'Luôn vẽ hai vạch ngang trên hình vẽ con lắc thẳng đứng: vạch trên là <i>chiều dài tự nhiên</i> (<code>F<sub>đh</sub> = 0</code>), vạch dưới cách đoạn <code>Δl₀</code> là <i>vị trí cân bằng</i> (<code>x = 0</code>).',
          theoryApplyHtml: 'Đặt <code>|x| = Δl₀ = 10 cm</code> vào <code>v = ω√(A² − x²)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính độ lớn lực đàn hồi cực đại và cực tiểu của lò xo trong quá trình dao động trên (Đáp số: <code>F<sub>max</sub> = k(Δl₀ + A) = 40×0.36 = 14.4 N</code>; vì <code>A &gt; Δl₀</code> đi qua vị trí tự nhiên nên <code>F<sub>min</sub> = 0 N</code>!).'
        },
        2: {
          howToThinkHtml: 'Tách riêng vật đặt ở trên để viết phương trình <code>mg − N = ma</code>; dấu hiệu bắt đầu rời nhau luôn là <code>N → 0</code> ở nơi gia tốc hướng xuống cực đại (biên trên).',
          theoryApplyHtml: 'Từ <code>ω²A ≤ g</code> với <code>ω² = k/(M + m)</code> thu được <code>A<sub>max</sub> = (M + m)g/k</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu ấn hệ xuống đoạn <code>A = 20 cm &gt; 10 cm</code> rồi buông nhẹ, vật <code>m</code> sẽ rời khỏi đĩa tại vị trí nào và với tốc độ bao nhiêu? (Đáp số: Rời ngay khi đi lên qua vị trí lò xo không biến dạng <code>x = +10 cm</code>, nơi gia tốc đạt <code>g</code>, với tốc độ <code>v = 10×√(0.20² − 0.10²) = √3 ≈ 1.73 m/s</code>!).'
        },
        3: {
          howToThinkHtml: 'Kiểm tra tỉ số hai tần số liên tiếp: nếu là hai số nguyên liên tiếp (như <code>2:3</code>) thì hai đầu cùng loại; nếu là hai số lẻ liên tiếp (như <code>3:5</code>) thì một đầu cố định – một đầu tự do.',
          theoryApplyHtml: 'Dùng <code>f₂ − f₁ = 2f₀ = v/(2L)</code> tìm ngay <code>v = 2L(f₂ − f₁)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tại tần số <code>f₂ = 75 Hz</code>, trên sợi dây có tất cả bao nhiêu nút sóng và bao nhiêu bụng sóng? (Đáp số: <code>L = 5(λ/4)</code> nên có <code>3</code> nút sóng và <code>3</code> bụng sóng kể cả hai đầu dây).'
        },
        4: {
          howToThinkHtml: 'Bất cứ khi nào khối lượng gắn vào lò xo thẳng đứng thay đổi đột ngột, việc đầu tiên sau khi tìm vận tốc sau va chạm là tìm ngay <b>vị trí cân bằng mới</b>!',
          theoryApplyHtml: 'Tính <code>x₀ = −mg/k = −5 cm</code>, <code>V/ω = 12 cm</code> rồi tổng hợp <code>A = √(5² + 12²) = 13 cm</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính phần trăm cơ năng ban đầu của hệ (trước va chạm) bị mất đi thành nhiệt trong va chạm mềm (Đáp số: Trước va chạm thế năng đất sét so với vị trí đĩa là <code>mgh = 0.45×10×0.80 = 3.60 J</code>; động năng ngay sau va chạm <code>½(M+m)V² = 0.648 J</code> ⇒ mất <code>82%</code> năng lượng rơi!).'
        }
      }
    },
    306: {
      theoryConditionsHtml: 'Công thức tuyến tính <code>T² = (4π²/g)L<sub>hd</sub></code> yêu cầu góc lệch cực đại nhỏ (<code>α₀ ≤ 5°–7°</code> để sai số phi tuyến <code>α₀²/16 &lt; 0.05%</code>), dây không dãn khối lượng rất nhỏ so với quả nặng và lực cản không khí không đáng kể.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Kỹ thuật so phách trùng phùng giữa hai bộ dao động có tần số rất gần nhau đã phát triển từ con lắc Borda thế kỷ 19 thành lược tần số quang học (Optical Frequency Comb — Giải Nobel Vật lý 2005) dùng trong đồng hồ nguyên tử chuẩn giây quốc tế hiện nay!',
      problems: {
        1: {
          howToThinkHtml: 'Trên đồ thị thực nghiệm có đường hồi quy không qua gốc tọa độ, luôn lấy hai điểm xa nhau nằm trên chính đường thẳng khớp tốt nhất để tính hệ số góc <code>a = ΔY/ΔX</code>.',
          theoryApplyHtml: 'Tính <code>a = (4.25 − 1.05)/(1.05 − 0.25) = 4.00 s²/m</code> rồi suy ra <code>g = 4π²/a</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thực hiện thí nghiệm ở biên độ góc khá lớn <code>α₀ = 16° (≈ 0.28 rad)</code> mà vẫn dùng công thức góc nhỏ thì giá trị <code>g</code> tính được sẽ lớn hơn hay nhỏ hơn giá trị thực? (Đáp số: Chu kỳ thật <code>T ≈ T₀(1 + α₀²/16)</code> dài hơn khoảng <code>0.5%</code> nên <code>g</code> tính được sẽ bị nhỏ hơn giá trị thực khoảng <code>1%</code>).'
        },
        2: {
          howToThinkHtml: 'Đặt <code>T² = a(L + r) = aL + ar</code> để thấy tung độ gốc <code>b = ar</code> chứa tích của hệ số góc với độ lệch tâm khối.',
          theoryApplyHtml: 'Chia trực tiếp <code>r = b / a</code> và đổi sang đơn vị <code>cm</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu quả cầu bị rỗng lệch tâm ở nửa trên khiến khối tâm thấp hơn tâm hình học <code>0.4 cm</code>, còn đường kính ngoài đo bằng thước kẹp là <code>5.2 cm</code>, thì tung độ gốc <code>b</code> ứng với <code>a = 4.00 s²/m</code> sẽ bằng bao nhiêu? (Đáp số: Khoảng cách từ mép trên tới khối tâm là <code>2.6 + 0.4 = 3.0 cm ⇒ b = 0.12 s²</code>).'
        },
        3: {
          howToThinkHtml: 'Tách rõ phép nhân hằng số chính xác <code>T = t/N</code> (giữ nguyên sai số tỉ đối!) khỏi phép nâng lũy thừa <code>T²</code> (nhân đôi sai số tỉ đối!).',
          theoryApplyHtml: 'Áp dụng <code>δg = δL + 2·δt</code> với mọi số hạng đều mang dấu dương.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Với <code>ḡ = 9.87 m/s²</code> và <code>δg = 1.0%</code>, hãy viết kết quả đo chuẩn kèm sai số tuyệt đối làm tròn đúng quy tắc chữ số có nghĩa (Đáp số: <code>Δg = 0.0987 ≈ 0.10 m/s² ⇒ g = 9.87 ± 0.10 m/s²</code>).'
        },
        4: {
          howToThinkHtml: 'Xác định chiều bất đẳng thức trước khi tính: dao động nhanh hơn nghĩa là tần số lớn hơn và chu kỳ nhỏ hơn (<code>T &lt; T₀</code>).',
          theoryApplyHtml: 'Giải <code>(N + 1)T = N·T₀</code> với <code>N = 49, T₀ = 2.00 s</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu hai con lắc trên lại là con lắc khảo sát dao động <i>chậm hơn</i> con lắc chuẩn và trùng phùng cùng chiều sau <code>N = 51</code> chu kỳ của con lắc chuẩn thì chu kỳ <code>T</code> bằng bao nhiêu? (Đáp số: <code>50T = 51×2.00 ⇒ T = 2.04 s</code>).'
        }
      }
    }
  };
})();
