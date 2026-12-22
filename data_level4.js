/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO — CẤP ĐỘ 4 (LỚP 11–12 HSG QUỐC GIA VPhO & APhO / IPhO)
   6 Chuyên đề (401..406) × 4 Bài phân bậc = 24 Bài chuyên khảo đỉnh cao
   Nguồn chuẩn: VPhO Quốc gia • APhO Châu Á • EuPhO • Tạp chí Kvant • Tuyển tập IPhO
   ========================================================================== */

(function () {
  const F = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const NUC = (a, z, sym) => `<span class="m-nuclide"><span class="az"><span>${a}</span><span>${z}</span></span><span>${sym}</span></span>`;

  window.COMPILED_LEVEL_4 = [
    /* ======================================================================
       CHUYÊN ĐỀ 401: VẬT RẮN LĂN KHÔNG TRƯỢT & QUỸ ĐẠO THIÊN VĂN KEPLER
       ====================================================================== */
    {
      id: 401,
      grade: 4,
      domain: 'mech',
      curriculumRank: 1,
      traditions: ['vn', 'us', 'intl'],
      topic: 'Dạng 1: Động Lực Học Vật Rắn Lăn Không Trượt, Tâm Va Chạm & Cơ Học Thiên Văn Kepler',
      shortTitle: 'Vật Rắn Lăn Không Trượt & Quỹ Đạo Thiên Văn Kepler',
      title: 'Quả Cầu Đặc Lăn Không Trượt Trên Mặt Phẳng Nghiêng & Phân Chia Động Năng Quay',
      exam: 'Đề thi HSG Quốc gia VPhO & USAPhO (Mỹ)',
      stars: 4,
      vizId: 'phys_401_rigid',
      vizTitle: 'Động Học Vật Rắn Lăn Không Trượt (Tâm Quay Tức Thời) & Quỹ Đạo Elip Kepler',
      vizGuideHtml: 'Thay đổi hệ số mô-men quán tính <code>β = I/(MR²)</code> hoặc độ cao thả vật để so sánh sự phân bố động năng tịnh tiến – động năng quay của cầu đặc, trụ đặc và vành tròn.',
      answerUnit: 'm/s',
      answerTolerance: { value: 6, relTol: 0.01, absTol: 0.03 },
      answerPlaceholder: 'Nhập tốc độ khối tâm v ở chân dốc (m/s)...',
      acceptedAnswers: ['6', '6.0'],
      statementHtml: `<p>Một quả cầu đặc đồng chất có khối lượng <code>M</code> và bán kính <code>R</code> (mô-men quán tính đối với trục đi qua khối tâm là <code>I = (2/5)MR²</code>) được thả nhẹ từ trạng thái nghỉ ở độ cao <code>h = 2.52 m</code> để lăn không trượt xuống một mặt phẳng nghiêng cố định hợp với phương ngang góc <code>α = 30°</code>. Lấy gia tốc trọng trường <code>g = 10 m/s²</code>, bỏ qua ma sát lăn và sức cản không khí.</p><p>Tính tốc độ khối tâm <code>v</code> (theo đơn vị m/s) của quả cầu khi xuống tới chân mặt phẳng nghiêng.</p>`,
      hints: [
        'Khi quả cầu lăn không trượt, điểm tiếp xúc tức thời với mặt nghiêng có vận tốc bằng 0 nên lực ma sát nghỉ KHÔNG sinh công cơ học!',
        'Liên kết động học lăn không trượt giữa tốc độ khối tâm v và tốc độ góc ω là v = ω·R. Hãy viết tổng động năng của vật rắn theo định lý König: K = ½Mv² + ½Iω².',
        'Áp dụng định luật bảo toàn cơ năng Mgh = (7/10)Mv² để tìm ngay tốc độ khối tâm v.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Để quả cầu lăn không trượt cần phải có lực ma sát nghỉ <code>f<sub>msn</sub></code> tạo mô-men quay quanh khối tâm, nhưng vì điểm đặt tức thời của lực ma sát nghỉ đứng yên (<code>v<sub>tiếp xúc</sub> = v − ωR = 0</code>), công suất tức thời của nó bằng <code>0</code>! Nhờ đó cơ năng bảo toàn tuyệt đối, trong đó thế năng <code>Mgh</code> chia thành <code>5/7</code> động năng tịnh tiến và <code>2/7</code> động năng quay.</p>`,
      solutions: [
        {
          tab: 'Cách 1: Bảo toàn cơ năng & Định lý König ★',
          title: 'Sử dụng định lý động năng vật rắn và tâm vận tốc tức thời',
          bodyHtml: `<p><b>Bước 1 (Liên kết động học &amp; công của lực ma sát nghỉ):</b> Quả cầu lăn không trượt nên tại mọi thời điểm <code>v = ω·R</code>, điểm tiếp xúc tức thời đứng yên nên phản lực pháp tuyến <code>N</code> và lực ma sát nghỉ <code>f<sub>msn</sub></code> đều không sinh công.</p><p><b>Bước 2 (Thiết lập phương trình bảo toàn cơ năng):</b> Theo định lý König, động năng toàn phần của quả cầu ở chân dốc là tổng động năng tịnh tiến khối tâm và động năng quay quanh khối tâm:</p><div class="math-block">K = ${F('1', '2')}M·v² + ${F('1', '2')}I·ω² = ${F('1', '2')}M·v² + ${F('1', '2')}(${F('2', '5')}MR²)·(${F('v', 'R')})² = ${F('7', '10')}M·v²</div><p><b>Bước 3 (Thay số tìm tốc độ ở chân dốc):</b> Cho độ giảm thế năng <code>Mgh</code> bằng động năng <code>K</code>:</p><div class="math-block">M·g·h = ${F('7', '10')}M·v² &nbsp;&nbsp;⇒&nbsp;&nbsp; v = √(${F('10·g·h', '7')}) = √(${F('10 × 10 × 2.52', '7')}) = √36 = 6 m/s</div><p><b>Bước 4 (Kiểm chứng điều kiện không trượt):</b> Hệ số ma sát nghỉ tối thiểu cần có là <code>μ<sub>min</sub> = [β/(1 + β)]·tan α = (2/7)·tan 30° = 2/(7√3) ≈ 0.165</code> (rất dễ thỏa mãn với bề mặt thực tế).</p>`
        },
        {
          tab: 'Cách 2: Trục quay tức thời Steiner – Huygens',
          title: 'Quy chuyển động phẳng về quay thuần túy quanh tiếp điểm tức thời C',
          bodyHtml: `<p><b>Bước 1 (Định lý trục song song Huygens–Steiner):</b> Xét trục quay tức thời đi qua điểm tiếp xúc <code>C</code>: mô-men quán tính là <code>I<sub>C</sub> = I + MR² = (2/5 + 1)MR² = (7/5)MR²</code>.</p><p><b>Bước 2 (Phương trình mô-men lực quanh C):</b> Cả <code>N</code> và <code>f<sub>msn</sub></code> đều đi qua <code>C</code> nên chỉ có trọng lực gây mô-men <code>M·g·sin α · R = I<sub>C</sub>·γ ⇒ a = γR = (5/7)g·sin α</code>. Quãng đường dốc <code>s = h/sin α</code> cho <code>v = √(2as) = √[(10/7)gh] = 6 m/s</code>.</p>`
        }
      ],
      finalAnswerHtml: 'Tốc độ khối tâm của quả cầu ở chân mặt phẳng nghiêng là <code>v = 6 m/s</code>.',
      answerCalcHtml: '<code>v = √[(10/7) × 10 × 2.52] = √(100 × 0.36) = 6 m/s</code>.',
      answerVerifyHtml: 'So với chất điểm trượt không ma sát (<code>v<sub>trượt</sub> = √(2gh) = √50.4 ≈ 7.10 m/s</code>), quả cầu đặc lăn chậm hơn theo tỉ số <code>√(5/7)</code> vì <code>2/7</code> cơ năng nằm ở chuyển động quay.',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Hai lỗi phổ biến: (1) Bỏ sót động năng quay <code>½Iω²</code> viết <code>v = √(2gh)</code> như chất điểm; (2) Tưởng có ma sát là mất cơ năng! Hãy khắc cốt ghi tâm: chỉ <i>ma sát trượt</i> (<code>v<sub>tiếp xúc</sub> ≠ 0</code>) mới tiêu tán cơ năng thành nhiệt, còn <i>ma sát nghỉ</i> trong lăn không trượt chỉ đóng vai trò "bản lề chuyển hóa" một phần công trọng lực sang động năng quay.</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Với mọi vật rắn đối xứng tròn xoay có <code>I = β·MR²</code>, gia tốc trên dốc lăn không trượt là <code>a = g·sin α / (1 + β)</code> hoàn toàn độc lập với khối lượng <code>M</code> và bán kính <code>R</code>: cầu đặc (<code>β = 0.4</code>) luôn thắng trụ đặc (<code>β = 0.5</code>), trụ đặc luôn thắng vành rỗng (<code>β = 1</code>)!</p>`,

      exam2: {
        title: 'Trụ Đặc Ném Trượt Không Quay Chuyển Sang Lăn Không Trượt Trên Sàn Nhám',
        exam: 'Tuyển tập Irodov – Savchenko & Kỳ thi F=ma / VPhO',
        twistSummary: 'Trong giai đoạn trượt có ma sát làm tiêu hao cơ năng, nhưng mô-men động lượng đối với một điểm cố định nằm ngay trên mặt sàn lại BẢO TOÀN TUYỆT ĐỐI vì giá của lực ma sát đi qua chính điểm đó!',
        answerUnit: 'm/s',
        answerTolerance: { value: 6, relTol: 0.01, absTol: 0.03 },
        answerPlaceholder: 'Nhập tốc độ ổn định v khi lăn không trượt (m/s)...',
        acceptedAnswers: ['6', '6.0'],
        statementHtml: `<p>Một hình trụ đặc đồng chất khối lượng <code>M</code>, bán kính <code>R</code> (mô-men quán tính đối với trục đối xứng là <code>I = (1/2)MR²</code>) được phóng dọc theo mặt sàn nằm ngang có hệ số ma sát trượt <code>μ = 0.20</code> sao cho tại thời điểm đầu khối tâm có vận tốc ngang <code>v₀ = 9.0 m/s</code> còn vận tốc góc ban đầu bằng <code>0</code> (<code>ω₀ = 0</code>, hình trụ trượt tịnh tiến chưa quay). Lấy <code>g = 10 m/s²</code>.</p><p>Tính tốc độ khối tâm ổn định <code>v</code> (theo đơn vị m/s) của hình trụ kể từ thời điểm nó bắt đầu chuyển sang <b>lăn không trượt</b>.</p>`,
        hints: [
          'Cẩn thận: Trong giai đoạn đầu có trượt nên lực ma sát trượt sinh công âm, cơ năng KHÔNG bảo toàn!',
          'Cách nhanh thần tốc: Chọn một điểm cố định A bất kỳ nằm ngay trên mặt sàn ngang. Tổng mô-men ngoại lực (gồm trọng lực Mg cân bằng phản lực N, và lực ma sát nằm ngay trên mặt sàn đi qua A) đối với A bằng bao nhiêu?',
          'Áp dụng bảo toàn mô-men động lượng đối với điểm A trên sàn: L(đầu) = M·v₀·R và L(cuối) = M·v·R + I·ω (với ω = v/R)!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Lực ma sát trượt hướng ngược chiều chuyển động vừa hãm chậm vận tốc khối tâm <code>v(t)</code> vừa xoắn cho vận tốc dài vành <code>Rω(t)</code> tăng dần từ <code>0</code>. Ngay khi <code>v(t) = Rω(t)</code>, vận tốc trượt tại đáy triệt tiêu, lực ma sát đột ngột biến mất về <code>0</code> và hình trụ lăn đều mãi mãi với tốc độ hoàn toàn không phụ thuộc vào hệ số ma sát <code>μ</code>!</p>`,
        solutionHtml: `<p><b>Bước 1 (Chọn gốc tính mô-men động lượng khử lực ma sát):</b> Chọn một điểm cố định <code>A</code> nằm trên đường giao của mặt phẳng chuyển động với mặt sàn ngang. Trọng lực <code>Mg</code> và phản lực pháp tuyến <code>N</code> triệt tiêu nhau, còn lực ma sát trượt <code>f<sub>mst</sub></code> có giá nằm ngay trên mặt sàn đi qua <code>A</code> nên có mô-men đối với <code>A</code> bằng <code>0</code>! Vậy mô-men động lượng <code>L<sub>A</sub></code> của hình trụ bảo toàn.</p><p><b>Bước 2 (Viết mô-men động lượng đầu và cuối đối với điểm <code>A</code>):</b></p><ul><li>Trạng thái đầu (<code>v₀ = 9.0 m/s, ω₀ = 0</code>): <code>L<sub>A,đầu</sub> = M·v₀·R + I·0 = M·v₀·R</code>.</li><li>Trạng thái lăn không trượt ổn định (<code>ω = v/R</code>): <code>L<sub>A,cuối</sub> = M·v·R + I·ω = M·v·R + (½MR²)(v/R) = (3/2)M·v·R</code>.</li></ul><p><b>Bước 3 (Giải tìm tốc độ ổn định <code>v</code>):</b></p><div class="math-block">M·v₀·R = ${F('3', '2')}M·v·R &nbsp;&nbsp;⇒&nbsp;&nbsp; v = ${F('2', '3')}v₀ = ${F('2', '3')} × 9.0 = 6 m/s</div>`,
        secondWayHtml: `<p><b>Cách 2 (Giải tường minh theo thời gian bằng động lực học):</b> Lực ma sát trượt <code>f = μMg</code> gây gia tốc hãm khối tâm <code>a = −μg ⇒ v(t) = v₀ − μgt</code> và gia tốc góc <code>γ = fR/I = (μMgR)/(½MR²) = 2μg/R ⇒ Rω(t) = 2μgt</code>. Bắt đầu lăn không trượt khi <code>v(t*) = Rω(t*) ⇔ v₀ − μgt* = 2μgt* ⇒ μgt* = v₀/3</code> (thời gian trượt <code>t* = 9/(3×0.2×10) = 1.5 s</code>). Thay lại được <code>v = v₀ − v₀/3 = (2/3)v₀ = 6 m/s</code>!</p>`,
        finalAnswerHtml: 'Tốc độ ổn định của khối tâm hình trụ khi lăn không trượt là <code>v = 6 m/s</code>.',
        answerCalcHtml: '<code>v = (2/3) × v₀ = (2/3) × 9.0 = 6 m/s</code>.',
        answerVerifyHtml: 'Cơ năng lúc sau là <code>½Mv² + ½(½MR²)(v/R)² = (3/4)Mv² = (3/4)M(4/9 v₀²) = (1/3)Mv₀²</code>, tức đúng <code>1/3</code> động năng ban đầu đã tỏa nhiệt ma sát.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy chết người của Bài 2: Dùng bảo toàn cơ năng ½Mv₀² = (3/4)Mv²!</div><p>Nếu quên rằng ma sát trượt tiêu tán nhiệt và viết bảo toàn cơ năng <code>½Mv₀² = ½Mv² + ½I(v/R)² = (3/4)Mv²</code>, thí sinh sẽ tính ra <code>v = √(2/3)·v₀ ≈ 7.35 m/s</code> (sai hoàn toàn bản chất nhiệt động!). Hệ số ma sát <code>μ = 0.20</code> chỉ quyết định thời gian trượt nhanh hay chậm (<code>1.5 s</code>), còn vận tốc cuối <code>(2/3)v₀</code> bất biến với mọi <code>μ &gt; 0</code>.</p>`
      },

      exam3: {
        title: 'Phụt Động Cơ Chuyển Tiếp Quỹ Đạo Tròn Sang Quỹ Đạo Elip Kepler',
        exam: 'Asian Physics Olympiad (APhO) & Tuyển tập IPhO Thiên Văn',
        twistSummary: 'Kết hợp bảo toàn mô-men động lượng (Định luật II Kepler v(P)·rₘᵢₙ = v(A)·rₘₐₓ) và bảo toàn cơ năng hấp dẫn trong trường xuyên tâm để tìm vận tốc tại cận điểm mà không cần hằng số G hay khối lượng hành tinh!',
        answerUnit: 'km/s',
        answerTolerance: { value: 8, relTol: 0.005, absTol: 0.03 },
        answerPlaceholder: 'Nhập tốc độ v(P) tại điểm cận hành tinh (km/s)...',
        acceptedAnswers: ['8', '8.0'],
        statementHtml: `<p>Một tàu thăm dò không gian đang chuyển động trên quỹ đạo tròn bán kính <code>R₀</code> quanh một hành tinh hình cầu đồng chất với tốc độ quỹ đạo không đổi <code>v₀ = 6.0 km/s</code>. Tại điểm <code>P</code> trên quỹ đạo tròn, động cơ tàu khai hỏa trong thời gian rất ngắn theo đúng phương tiếp tuyến cùng chiều chuyển động, đưa tàu đi vào một <b>quỹ đạo elip</b> mới nhận tâm hành tinh làm một tiêu điểm, có điểm cận hành tinh ngay tại <code>P</code> (<code>r<sub>min</sub> = R₀</code>) và điểm viễn hành tinh <code>A</code> cách tâm hành tinh khoảng <code>r<sub>max</sub> = 8R₀</code>.</p><p>Tính tốc độ <code>v<sub>P</sub></code> (theo đơn vị km/s) của tàu ngay sau khi kết thúc đợt phụt động cơ tại điểm <code>P</code>.</p>`,
        hints: [
          'Từ quỹ đạo tròn ban kính R₀ có tốc độ v₀ = 6.0 km/s, hãy rút ngay tích hằng số hấp dẫn G·M theo R₀ và v₀²: G·M = R₀·v₀²!',
          'Trên quỹ đạo elip tự do sau khi tắt động cơ, mô-men động lượng bảo toàn giữa cận điểm P(R₀) và viễn điểm A(8R₀) cho v(A) = v(P) / 8.',
          'Viết phương trình bảo toàn cơ năng hấp dẫn ½m·v(P)² − GMm/R₀ = ½m·v(A)² − GMm/(8R₀) và thay GM = R₀v₀² để giải tìm v(P)!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Tại cả điểm cận hành tinh <code>P</code> lẫn điểm viễn hành tinh <code>A</code>, vectơ vận tốc đều <b>vuông góc</b> với bán kính vectơ nối từ tâm hành tinh! Nhờ tính chất hình học tuyệt đẹp này, mô-men động lượng đơn giản chỉ là <code>L = m·v·r</code> không dính bất kỳ góc lượng giác nào.</p>`,
        solutionHtml: `<p><b>Bước 1 (Chuẩn hóa trường hấp dẫn từ quỹ đạo tròn ban đầu):</b> Trên quỹ đạo tròn bán kính <code>R₀</code>, lực hấp dẫn đóng vai trò lực hướng tâm:</p><div class="math-block">${F('G·M·m', 'R₀²')} = ${F('m·v₀²', 'R₀')} &nbsp;&nbsp;⇒&nbsp;&nbsp; G·M = R₀·v₀²</div><p><b>Bước 2 (Bảo toàn mô-men động lượng trên quỹ đạo elip giữa <code>P</code> và <code>A</code>):</b> Tại cận điểm <code>P (r<sub>P</sub> = R₀)</code> và viễn điểm <code>A (r<sub>A</sub> = 8R₀)</code>, vận tốc đều vuông góc với bán kính vectơ:</p><div class="math-block">m·v<sub>P</sub>·R₀ = m·v<sub>A</sub>·(8R₀) &nbsp;&nbsp;⇒&nbsp;&nbsp; v<sub>A</sub> = ${F('v<sub>P</sub>', '8')}</div><p><b>Bước 3 (Bảo toàn cơ năng hấp dẫn tìm <code>v<sub>P</sub></code>):</b></p><div class="math-block">${F('1', '2')}m·v<sub>P</sub>² − ${F('G·M·m', 'R₀')} = ${F('1', '2')}m·(${F('v<sub>P</sub>', '8')})² − ${F('G·M·m', '8R₀')}</div><p>Chia hai vế cho <code>m</code> và thay <code>G·M / R₀ = v₀²</code>:</p><div class="math-block">${F('1', '2')}v<sub>P</sub>²·(1 − ${F('1', '64')}) = v₀²·(1 − ${F('1', '8')}) &nbsp;&nbsp;⇒&nbsp;&nbsp; ${F('63', '128')}v<sub>P</sub>² = ${F('7', '8')}v₀² &nbsp;&nbsp;⇒&nbsp;&nbsp; v<sub>P</sub>² = ${F('16', '9')}v₀²</div><div class="math-block">v<sub>P</sub> = ${F('4', '3')}v₀ = ${F('4', '3')} × 6.0 = 8.0 km/s</div>`,
        secondWayHtml: `<p><b>Cách 2 (Công thức Vis-Viva Thiên văn học 1 dòng):</b> Quỹ đạo elip có bán trục lớn <code>a = (r<sub>min</sub> + r<sub>max</sub>)/2 = (R₀ + 8R₀)/2 = 4.5R₀</code>. Theo định lý cơ năng quỹ đạo Kepler (phương trình Vis-Viva): <code>v<sub>P</sub>² = GM·(2/R₀ − 1/a) = (GM/R₀)·(2 − 2/9) = (16/9)v₀² ⇒ v<sub>P</sub> = (4/3)×6.0 = 8.0 km/s</code>!</p>`,
        finalAnswerHtml: 'Tốc độ của tàu ngay sau khi phụt động cơ tại điểm cận hành tinh là <code>v<sub>P</sub> = 8 km/s</code> (độ tăng tốc cần thiết <code>Δv = 2 km/s</code>).',
        answerCalcHtml: '<code>v<sub>P</sub> = √[2×8 / (1 + 8)] × 6.0 = (4/3) × 6.0 = 8 km/s</code>.',
        answerVerifyHtml: 'Kiểm tra giới hạn thoát: Vận tốc vũ trụ cấp II tại <code>R₀</code> là <code>v<sub>esc</sub> = √2·v₀ ≈ 8.485 km/s</code>; vì <code>6.0 &lt; 8.0 &lt; 8.485 km/s</code> nên quỹ đạo chắc chắn là elip kín (tại viễn điểm <code>v<sub>A</sub> = 1.0 km/s</code>).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhầm khoảng cách viễn điểm với bán trục lớn hoặc cho v(A) = 0!</div><p>Hai lỗi sai nặng nhất: (1) Tưởng tới điểm xa nhất <code>A</code> tàu "dừng lại" nên đặt <code>v<sub>A</sub> = 0</code> (nếu <code>v<sub>A</sub> = 0</code> tàu sẽ rơi thẳng đứng cắm vào tâm hành tinh chứ không đi theo đường elip!); (2) Trong công thức Vis-Viva lại thay <code>a = 8R₀</code> thay vì nửa tổng <code>(R₀ + 8R₀)/2 = 4.5R₀</code>.</p>`
      },

      exam4: {
        title: 'Tâm Va Chạm (Center of Percussion) Của Thanh Cứng Quay Quanh Trục Cố Định',
        exam: 'Đề thi HSG Quốc gia VPhO & Giáo trình David Morin (Harvard)',
        twistSummary: 'Tìm vị trí đặt xung lực trên thanh cứng sao cho phản lực xung kích ngang tại ổ trục quay triệt tiêu hoàn toàn — bài toán vật lý đằng sau "điểm ngọt" (sweet spot) của thanh kiếm, búa rèn và vợt tennis!',
        answerUnit: 'm',
        answerTolerance: { value: 0.8, relTol: 0.01, absTol: 0.005 },
        answerPlaceholder: 'Nhập khoảng cách x = OP từ trục quay (m)...',
        acceptedAnswers: ['0.8', '0.80', '4/5'],
        statementHtml: `<p>Một thanh cứng mảnh, thẳng và đồng chất có chiều dài <code>L = 1.20 m</code>, khối lượng <code>M</code> được treo thẳng đứng vào một trục quay cố định nằm ngang hoàn toàn nhẵn đi qua đầu mút trên <code>O</code> của thanh (mô-men quán tính của thanh đối với trục qua đầu <code>O</code> là <code>I<sub>O</sub> = (1/3)ML²</code>). Thanh đang đứng yên thì chịu một xung lực nằm ngang rất ngắn tác dụng tại điểm <code>P</code> cách trục quay <code>O</code> một khoảng <code>x = OP</code> sao cho ngay trong lúc va chạm, trục quay <code>O</code> <b>không chịu bất kỳ phản lực xung kích nằm ngang nào</b>.</p><p>Tính khoảng cách <code>x</code> (theo đơn vị m) từ trục quay <code>O</code> đến tâm va chạm <code>P</code>.</p>`,
        hints: [
          'Gọi J là xung lượng của lực va chạm ngang đặt tại P và J(O) là xung lượng phản lực ngang của trục quay O tác dụng lên thanh.',
          'Áp dụng đồng thời hai định lý xung lượng: (1) Biến thiên động lượng tịnh tiến của khối tâm G (nằm tại L/2): J + J(O) = M · v(G) = M · (ω · L/2); và (2) Biến thiên mô-men động lượng đối với trục O: J · x = I(O) · ω.',
          'Đặt điều kiện không giật trục J(O) = 0 để khử J và ω, rút ra ngay tỉ số x / L!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Nếu đánh vào chính khối tâm <code>x = L/2</code>, thanh vừa tịnh tiến sang phải vừa muốn quay chậm khiến đầu trên <code>O</code> bị giật lùi sang trái, bắt ổ trục phải đẩy sang phải giữ lại! Ngược lại nếu đánh quá thấp ở đầu mút <code>x = L</code>, thanh quay quá gắt làm đầu trên văng ngược sang trái mạnh hơn nên ổ trục phải giật ngược lại. Đúng tại vị trí <code>x = (2/3)L</code>, vận tốc tịnh tiến khối tâm và vận tốc quay khớp khít để điểm <code>O</code> tự nhiên đứng yên mà không cần ổ trục giữ!</p>`,
        solutionHtml: `<p><b>Bước 1 (Thiết lập hệ phương trình xung lượng – mô-men xung lượng):</b> Gọi <code>J</code> là độ lớn xung lực nằm ngang truyền cho thanh tại điểm <code>P</code>, <code>J<sub>O</sub></code> là xung lượng thành phần phản lực ngang tại trục <code>O</code> (chọn cùng chiều dương với <code>J</code>), và <code>ω</code> là tốc độ góc thanh thu được ngay sau va chạm. Vận tốc khối tâm <code>G</code> (cách <code>O</code> đoạn <code>L/2</code>) là <code>v<sub>G</sub> = ω·(L/2)</code>:</p><div class="math-block">J + J<sub>O</sub> = M·v<sub>G</sub> = M·ω·${F('L', '2')}</div><div class="math-block">J·x = I<sub>O</sub>·ω = (${F('1', '3')}M·L²)·ω</div><p><b>Bước 2 (Áp dụng điều kiện triệt tiêu xung kích tại trục <code>J<sub>O</sub> = 0</code>):</b> Khi <code>J<sub>O</sub> = 0</code>, từ phương trình đầu ta có <code>J = ½M·ω·L</code>. Thế vào phương trình mô-men xung lượng:</p><div class="math-block">(${F('1', '2')}M·ω·L)·x = ${F('1', '3')}M·L²·ω &nbsp;&nbsp;⇒&nbsp;&nbsp; x = ${F('2', '3')}L</div><p><b>Bước 3 (Thay số với <code>L = 1.20 m</code>):</b></p><div class="math-block">x = ${F('2', '3')} × 1.20 = 0.80 m</div>`,
        secondWayHtml: `<p><b>Cách 2 (Phân tích chuyển động tự do không cần trục giữ!):</b> Tưởng tượng tháo bỏ hoàn toàn ổ trục <code>O</code> để thanh nằm tự do trong không gian không trọng lực rồi gõ xung lực <code>J</code> cách đầu <code>O</code> đoạn <code>x</code>: khối tâm dịch phải với <code>v<sub>G</sub> = J/M</code>, còn thanh quay quanh khối tâm <code>G</code> (<code>I<sub>G</sub> = ML²/12</code>) với <code>ω = J(x − L/2)/(ML²/12)</code>. Vận tốc đầu trên <code>O</code> là <code>v<sub>O</sub> = v<sub>G</sub> − ω(L/2) = (J/M)[1 − 6(x/L − 1/2)]</code>. Cho <code>v<sub>O</sub> = 0 ⇒ 6(x/L − 1/2) = 1 ⇒ x = (2/3)L = 0.80 m</code> (vì điểm <code>O</code> tự đứng yên nên lắp ổ trục vào <code>O</code> ổ trục không chịu chút lực nào!).</p>`,
        finalAnswerHtml: 'Khoảng cách từ trục quay đến tâm va chạm là <code>x = 0.80 m</code> (bằng <code>2/3</code> chiều dài thanh).',
        answerCalcHtml: '<code>x = (2/3) × 1.20 = 0.80 m</code>.',
        answerVerifyHtml: 'Công thức tổng quát tâm va chạm <code>x = I<sub>O</sub> / (M·d<sub>OG</sub>) = [(1/3)ML²] / [M·(L/2)] = (2/3)L</code> chính bằng chiều dài con lắc đơn tương đương của con lắc vật lý!',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy trực giác sai lầm của Bài 4: Tưởng đánh vào khối tâm x = L/2 = 0.60 m là êm trục!</div><p>Trực giác đời thường dễ lừa thí sinh chọn khối tâm <code>L/2 = 0.60 m</code>. Thực tế nếu gõ tại <code>x = L/2</code> thì <code>ω = 3J/(2ML)</code> khiến <code>M·v<sub>G</sub> = (3/4)J</code>, tức trục quay bị giật mạnh một xung phản lực <code>J<sub>O</sub> = −(1/4)J</code> làm tê tay người cầm gậy bóng chày hoặc nứt chốt bản lề!</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 402: QUÁ TRÌNH ĐOẠN NHIỆT POISSON & CHU TRÌNH CARNOT
       ====================================================================== */
    {
      id: 402,
      grade: 4,
      domain: 'thermo',
      curriculumRank: 2,
      traditions: ['ru_eu', 'intl'],
      topic: 'Dạng 2: Quá Trình Đoạn Nhiệt Thuận Nghịch Poisson, Chu Trình Carnot & Nén Bất Thuận Nghịch',
      shortTitle: 'Quá Trình Đoạn Nhiệt Poisson & Chu Trình Carnot',
      title: 'Định Lý Carnot & Công Sinh Ra Của Động Cơ Nhiệt Lý Tưởng Thuận Nghịch',
      exam: 'Đề thi HSG Quốc gia VPhO & European Physics Olympiad (EuPhO)',
      stars: 3,
      vizId: 'phys_402_adiabat',
      vizTitle: 'Chu Trình Carnot (Đẳng Nhiệt – Đoạn Nhiệt), Dao Động Rüchardt & Nén Không Thuận Nghịch',
      vizGuideHtml: 'Điều chỉnh tỉ số nén thể tích hoặc chỉ số đoạn nhiệt <code>γ</code> để quan sát độ dốc lớn hơn của họ đường đoạn nhiệt <code>pV<sup>γ</sup> = const</code> so với họ đường đẳng nhiệt <code>pV = const</code>.',
      answerUnit: 'J',
      answerTolerance: { value: 600, relTol: 0.005, absTol: 2 },
      answerPlaceholder: 'Nhập công cơ học A sinh ra trong 1 chu trình (J)...',
      acceptedAnswers: ['600'],
      statementHtml: `<p>Một động cơ nhiệt lý tưởng hoạt động theo chu trình Carnot thuận nghịch giữa nguồn nóng có nhiệt độ <code>t₁ = 227 °C</code> và nguồn lạnh có nhiệt độ <code>t₂ = 27 °C</code> (lấy mốc đổi nhiệt độ tuyệt đối <code>T(K) = t(°C) + 273</code>). Trong mỗi chu trình, tác nhân khí nhận từ nguồn nóng một nhiệt lượng <code>Q₁ = 1500 J</code>.</p><p>Tính công cơ học <code>A</code> (theo đơn vị J) mà động cơ sinh ra trong mỗi chu trình.</p>`,
      hints: [
        'Luôn đổi nhiệt độ từ thang Celsius (°C) sang thang nhiệt động tuyệt đối Kelvin (K) trước khi đặt bút tính hiệu suất Carnot!',
        'Áp dụng định lý Carnot cho chu trình thuận nghịch gồm 2 đường đẳng nhiệt và 2 đường đoạn nhiệt: η(Carnot) = 1 − T₂ / T₁.',
        'Từ η = A / Q₁ suy ra công có ích A = η · Q₁ (và nhiệt lượng nhả cho nguồn lạnh Q₂ = Q₁ − A).'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trong chu trình Carnot thuận nghịch, tổng biến thiên entropy bằng <code>0</code>: <code>ΔS = Q₁/T₁ − |Q₂|/T₂ = 0 ⇒ |Q₂|/Q₁ = T₂/T₁</code>. Thang nhiệt độ Kelvin chính là thang nhiệt động duy nhất bảo toàn tỉ số này!</p>`,
      solutions: [
        {
          tab: 'Cách 1: Định lý Hiệu suất Carnot ★',
          title: 'Đổi sang thang Kelvin và áp dụng η = 1 − T₂/T₁',
          bodyHtml: `<p><b>Bước 1 (Chuyển sang nhiệt độ tuyệt đối Kelvin):</b></p><div class="math-block">T₁ = 227 + 273 = 500 K, &nbsp;&nbsp;&nbsp; T₂ = 27 + 273 = 300 K</div><p><b>Bước 2 (Tính hiệu suất cực đại của chu trình Carnot):</b></p><div class="math-block">η = 1 − ${F('T₂', 'T₁')} = 1 − ${F('300', '500')} = 0.40 &nbsp;(40%)</div><p><b>Bước 3 (Tính công sinh ra trong mỗi chu trình):</b></p><div class="math-block">A = η·Q₁ = 0.40 × 1500 = 600 J</div><p><b>Bước 4 (Kiểm chứng cân bằng entropy):</b> Nhiệt lượng tỏa cho nguồn lạnh là <code>|Q₂| = Q₁ − A = 900 J</code>; kiểm tra <code>Q₁/T₁ = 1500/500 = 3.0 J/K = |Q₂|/T₂ = 900/300</code> (entropy bảo toàn chính xác!).</p>`
        },
        {
          tab: 'Cách 2: Tích phân trực tiếp 4 nhánh khí lý tưởng',
          title: 'Chứng minh từ phương trình Poisson trên 4 giai đoạn Carnot',
          bodyHtml: `<p><b>Bước 1 (Liên hệ thể tích trên hai nhánh đoạn nhiệt):</b> Dãn đẳng nhiệt <code>1 → 2</code> ở <code>T₁</code> thu nhiệt <code>Q₁ = nRT₁·ln(V₂/V₁)</code>; nén đẳng nhiệt <code>3 → 4</code> ở <code>T₂</code> tỏa nhiệt <code>|Q₂| = nRT₂·ln(V₃/V₄)</code>. Hai nhánh đoạn nhiệt Poisson cho <code>T₁V₂<sup>γ−1</sup> = T₂V₃<sup>γ−1</sup></code> và <code>T₁V₁<sup>γ−1</sup> = T₂V₄<sup>γ−1</sup> ⇒ V₂/V₁ = V₃/V₄</code>.</p><p><b>Bước 2 (Suy ra công chu trình):</b> <code>A = Q₁ − |Q₂| = Q₁·(1 − T₂/T₁) = 1500 × (1 − 300/500) = 600 J</code> (độc lập với bản chất khí đơn hay đa nguyên tử!).</p>`
        }
      ],
      finalAnswerHtml: 'Công cơ học động cơ sinh ra trong một chu trình là <code>A = 600 J</code>.',
      answerCalcHtml: '<code>T₁ = 500 K, T₂ = 300 K ⇒ η = 2/5 = 40% ⇒ A = 0.40 × 1500 = 600 J</code>.',
      answerVerifyHtml: '<code>Q₁ − |Q₂| = 1500 − 900 = 600 J</code> và <code>Q₁/T₁ = |Q₂|/T₂ = 3 J/K</code>.',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Lỗi sơ đẳng nhưng vẫn xuất hiện dưới áp lực thời gian là quên cộng <code>273</code>, thay trực tiếp độ Celsius <code>1 − 27/227 ≈ 88.1%</code>! Hoặc nhầm <code>Q₁ = 1500 J</code> là nhiệt lượng nhả cho nguồn lạnh <code>Q₂</code>.</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu đảo ngược chiều chu trình trên thành máy lạnh / bơm nhiệt Carnot giữa <code>300 K</code> và <code>500 K</code>, chỉ cần tiêu tốn công điện <code>A = 600 J</code> máy sẽ hút được <code>900 J</code> từ buồng lạnh và sưởi ấm phòng nóng tới <code>1500 J</code> (hệ số sưởi <code>COP = 1500/600 = 2.5 &gt; 1</code> hoàn toàn không vi phạm bảo toàn năng lượng!).</p>`,

      exam2: {
        title: 'Tăng Nhiệt Độ Khi Nén Đoạn Nhiệt Thuận Nghịch Theo Phương Trình Poisson',
        exam: 'Đề thi HSG Quốc gia & Tuyển tập Savchenko / Irodov',
        twistSummary: 'Vận dụng dạng biến số (T, V) của định luật đoạn nhiệt thuận nghịch Poisson T·Vᵞ⁻¹ = const cho khí đơn nguyên tử có γ = 5/3.',
        answerUnit: 'K',
        answerTolerance: { value: 1200, relTol: 0.005, absTol: 2 },
        answerPlaceholder: 'Nhập nhiệt độ cuối T₂ sau khi nén đoạn nhiệt (K)...',
        acceptedAnswers: ['1200'],
        statementHtml: `<p>Một lượng khí lý tưởng đơn nguyên tử (tỉ số nhiệt dung đẳng áp trên đẳng tích là <code>γ = C<sub>p</sub>/C<sub>V</sub> = 5/3</code>) ban đầu có thể tích <code>V₁ = 8.0 L</code> và nhiệt độ tuyệt đối <code>T₁ = 300 K</code>. Người ta nén <b>đoạn nhiệt thuận nghịch</b> (rất chậm trong xi-lanh cách nhiệt hoàn toàn) khối khí tới thể tích cuối <code>V₂ = 1.0 L</code>.</p><p>Tính nhiệt độ tuyệt đối cuối cùng <code>T₂</code> (theo đơn vị K) của khối khí sau khi nén.</p>`,
        hints: [
          'Trong quá trình đoạn nhiệt thuận nghịch (δQ = 0, chuẩn tĩnh), áp suất và thể tích tuân theo phương trình Poisson p·Vᵞ = const.',
          'Thay p = nRT / V vào p·Vᵞ = const để rút ra hệ thức trực tiếp giữa nhiệt độ T và thể tích V: T · Vᵞ⁻¹ = const!',
          'Với γ = 5/3 thì γ − 1 = 2/3, còn tỉ số nén V₁ / V₂ = 8 = 2³ giúp khai căn bậc ba ra số nguyên tròn trĩnh!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Khi nén cách nhiệt (<code>Q = 0</code>), toàn bộ công ngoại lực đẩy pít-tông chuyển thẳng vào nội năng phân tử khí (<code>ΔU = A<sub>ngoại</sub> &gt; 0</code>) khiến nhiệt độ tăng vọt gấp <code>4</code> lần và áp suất tăng vọt tới <code>8 × 4 = 32</code> lần — đó chính là nguyên lý tự bốc cháy nhiên liệu không cần bugi trong động cơ Diesel!</p>`,
        solutionHtml: `<p><b>Bước 1 (Chuyển phương trình Poisson sang cặp biến <code>T–V</code>):</b> Với quá trình đoạn nhiệt thuận nghịch của khí lý tưởng có <code>γ = C<sub>p</sub>/C<sub>V</sub> = 5/3</code>:</p><div class="math-block">p·V<sup>γ</sup> = const &nbsp;&nbsp;mà&nbsp;&nbsp; p = ${F('nRT', 'V')} &nbsp;&nbsp;⇒&nbsp;&nbsp; T·V<sup>γ−1</sup> = const</div><p><b>Bước 2 (Thay số với tỉ số nén <code>V₁ / V₂ = 8.0</code>):</b> Vì <code>γ − 1 = 5/3 − 1 = 2/3</code>:</p><div class="math-block">T₂ = T₁·(${F('V₁', 'V₂')})<sup>γ−1</sup> = 300 × (${F('8.0', '1.0')})<sup>2/3</sup> = 300 × (2³)<sup>2/3</sup> = 300 × 4 = 1200 K</div>`,
        secondWayHtml: `<p><b>Cách 2 (Thiết lập lại từ đầu bằng vi phân Nguyên lý I không cần thuộc lòng):</b> <code>δQ = nC<sub>V</sub>dT + p·dV = 0 ⇒ (3/2)nR·dT + (nRT/V)dV = 0 ⇒ dT/T = −(2/3)dV/V</code>. Lấy tích phân: <code>ln(T₂/T₁) = (2/3)ln(V₁/V₂) ⇒ T₂/T₁ = 8<sup>2/3</sup> = 4 ⇒ T₂ = 1200 K</code>.</p>`,
        finalAnswerHtml: 'Nhiệt độ cuối của khối khí sau khi nén đoạn nhiệt thuận nghịch là <code>T₂ = 1200 K</code>.',
        answerCalcHtml: '<code>T₂ = 300 × 8<sup>2/3</sup> = 300 × 4 = 1200 K</code>.',
        answerVerifyHtml: 'Áp suất cuối <code>p₂ = p₁·(V₁/V₂)<sup>5/3</sup> = 32p₁</code>; kiểm tra phương trình trạng thái: <code>(p₂V₂)/(p₁V₁) = (32 × 1)/(1 × 8) = 4 = 1200 / 300 = T₂ / T₁</code> (khớp 100%).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy số mũ Poisson của Bài 2: Viết nhầm T·Vᵞ = const thay vì T·Vᵞ⁻¹!</div><p>Rất nhiều thí sinh nhớ nhầm sang mũ <code>γ = 5/3</code> cho cả phương trình <code>T–V</code>, tính ra <code>300 × 8<sup>5/3</sup> = 9600 K</code>! Mẹo kiểm tra 3 giây: khi <code>γ → 1</code> (giới hạn đẳng nhiệt), <code>T·V<sup>γ−1</sup> = T·V⁰ = T = const</code> phải trở về đúng nhiệt độ không đổi!</p>`
      },

      exam3: {
        title: 'Dao Động Đoạn Nhiệt Nhỏ Của Pít-Tông Trong Ống Rüchardt Đo Chỉ Số γ',
        exam: 'Tuyển tập IPhO / VPhO & Thí nghiệm kinh điển Rüchardt (1929)',
        twistSummary: 'Liên thông Cơ học dao động và Nhiệt động lực học: dao động cơ học diễn ra nhanh nên khí biến đổi ĐOẠN NHIỆT (không phải đẳng nhiệt!), sinh ra độ cứng hiệu dụng k(hd) = γ·p₀·S² / V₀.',
        answerUnit: 'rad/s',
        answerTolerance: { value: 10, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập tần số góc dao động nhỏ ω (rad/s)...',
        acceptedAnswers: ['10', '10.0'],
        statementHtml: `<p>Một bình cách nhiệt cứng có dung tích lớn <code>V₀ = 14.0 L</code> chứa khí lý tưởng lưỡng nguyên tử có chỉ số đoạn nhiệt <code>γ = 1.40</code> ở áp suất ban đầu <code>p₀ = 1.00 × 10⁵ Pa</code>, thông ra khí quyển bên ngoài (có áp suất không đổi <code>p₀ = 1.00 × 10⁵ Pa</code>) qua một ống thủy tinh hình trụ <b>nằm ngang</b> hoàn toàn nhẵn tiết diện thẳng <code>S = 10.0 cm²</code>. Trong ống có một pít-tông nhỏ khít khối lượng <code>m = 0.10 kg</code> đang nằm cân bằng. Kéo nhẹ pít-tông lệch khỏi vị trí cân bằng một đoạn rất nhỏ <code>x</code> (<code>S·|x| ≪ V₀</code>) rồi thả nhẹ; coi khí trong bình biến đổi đoạn nhiệt thuận nghịch.</p><p>Tính tần số góc <code>ω</code> (theo đơn vị rad/s) của dao động nhỏ của pít-tông.</p>`,
        hints: [
          'Khi pít-tông lệch ra ngoài đoạn nhỏ x, thể tích khí trong bình tăng thêm một lượng vi phân ΔV = S · x ≪ V₀.',
          'Lấy vi phân phương trình đoạn nhiệt Poisson p · Vᵞ = const: Δp / p₀ = −γ · (ΔV / V₀) = −(γ · S / V₀) · x!',
          'Tính lực hồi phục ngang F = (p − p₀)·S = Δp·S = −k(hd) · x, đổi đồng bộ Lít và cm² sang m³ và m² để tìm ω = √(k(hd) / m).'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Đây là bài toán lịch sử gắn liền với sai số 18% của Isaac Newton khi tính tốc độ âm thanh bằng định luật đẳng nhiệt Boyle, sau đó được Pierre-Simon Laplace sửa lại hoàn hảo nhờ nhân thêm thừa số đoạn nhiệt <code>γ</code>! Trong ống Rüchardt, đo tần số dao động <code>ω</code> của viên bi chính là cách thanh lịch nhất để đo tỉ số nhiệt dung <code>γ = C<sub>p</sub>/C<sub>V</sub></code> của một chất khí.</p>`,
        solutionHtml: `<p><b>Bước 1 (Tuyến tính hóa áp suất đoạn nhiệt quanh vị trí cân bằng):</b> Khi pít-tông dịch chuyển khỏi VTCB đoạn nhỏ <code>x</code> (chiều dương hướng ra ngoài ống), thể tích khí là <code>V = V₀ + S·x</code>. Lấy vi phân lôgarit phương trình Poisson <code>p·V<sup>γ</sup> = p₀·V₀<sup>γ</sup></code> với <code>|ΔV| ≪ V₀</code>:</p><div class="math-block">${F('Δp', 'p₀')} + γ·${F('ΔV', 'V₀')} = 0 &nbsp;&nbsp;⇒&nbsp;&nbsp; Δp = p − p₀ = −${F('γ·p₀·S', 'V₀')}·x</div><p><b>Bước 2 (Chứng minh dao động điều hòa &amp; tìm độ cứng hiệu dụng):</b> Hợp lực theo phương ngang tác dụng lên pít-tông là:</p><div class="math-block">F<sub>x</sub> = (p − p₀)·S = Δp·S = −(${F('γ·p₀·S²', 'V₀')})·x = −m·ω²·x</div><div class="math-block">⇒ &nbsp; ω = √(${F('γ·p₀·S²', 'm·V₀')})</div><p><b>Bước 3 (Đổi đơn vị chuẩn SI &amp; thay số):</b> Với <code>V₀ = 14.0 × 10⁻³ m³</code>, <code>S = 10.0 × 10⁻⁴ m² = 1.00 × 10⁻³ m²</code>, <code>p₀ = 1.00 × 10⁵ Pa</code>, <code>γ = 1.40</code>, <code>m = 0.10 kg</code>:</p><div class="math-block">ω = √(${F('1.40 × 1.00×10⁵ × (1.00×10⁻³)²', '0.10 × 14.0×10⁻³')}) = √(${F('0.14', '0.0014')}) = √100 = 10 rad/s</div>`,
        secondWayHtml: `<p><b>Cách 2 (Khai triển nhị thức Newton trực tiếp):</b> <code>p(x) = p₀·(1 + Sx/V₀)<sup>−γ</sup> ≈ p₀·(1 − γ·Sx/V₀)</code>. Suy ra lực đàn hồi khí <code>F = −(γp₀S²/V₀)x</code> với độ cứng <code>k<sub>khí</sub> = 1.4×10⁵×10⁻⁶ / (1.4×10⁻²) = 10 N/m</code> ⇒ <code>ω = √(10 / 0.10) = 10 rad/s</code>.</p>`,
        finalAnswerHtml: 'Tần số góc dao động nhỏ của pít-tông là <code>ω = 10 rad/s</code>.',
        answerCalcHtml: '<code>k<sub>khí</sub> = (1.4 × 10⁵ × 10⁻⁶) / (1.4 × 10⁻²) = 10 N/m ⇒ ω = √(10 / 0.10) = 10 rad/s</code>.',
        answerVerifyHtml: 'Kiểm tra thứ nguyên: <code>[p₀·S²/(m·V₀)] = [(N/m²)·m⁴] / [kg·m³] = N / (kg·m) = (m/s²)/m = s⁻²</code> (khớp <code>ω²</code>!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Hai bẫy kinh điển của Bài 3: Bẫy đẳng nhiệt Newton và bẫy đổi đơn vị S²</div><p>(1) Dùng nhầm định luật Boyle đẳng nhiệt <code>pV = const</code> làm thiếu thừa số <code>γ = 1.40</code>, ra kết quả sai <code>√(100/1.4) ≈ 8.45 rad/s</code>; (2) Đổi sai <code>10 cm² = 10⁻² m²</code> thay vì <code>10 × 10⁻⁴ = 10⁻³ m²</code>, và khi bình phương <code>S²</code> sai lệch bị phóng đại lên tới 100 lần!</p>`
      },

      exam4: {
        title: 'Nén Đoạn Nhiệt Bất Thuận Nghịch Khi Thả Đột Ngột Vật Nặng Lên Pít-Tông',
        exam: 'Tạp chí Kvant (Nga), HSG Quốc gia VPhO & IPhO',
        twistSummary: 'Phân định ranh giới sinh tử của Nhiệt động lực học nâng cao: Quá trình vẫn CÁCH NHIỆT (Q = 0) nhưng KHÔNG THUẬN NGHỊCH nên phương trình Poisson pVᵞ = const HOÀN TOÀN VÔ HIỆU — bắt buộc giải bằng Nguyên lý I toàn cục!',
        answerUnit: 'K',
        answerTolerance: { value: 540, relTol: 0.005, absTol: 2 },
        answerPlaceholder: 'Nhập nhiệt độ cân bằng cuối T₂ (K)...',
        acceptedAnswers: ['540'],
        statementHtml: `<p>Một xi-lanh thẳng đứng cách nhiệt hoàn toàn chứa khí lý tưởng đơn nguyên tử (<code>i = 3</code>) ở nhiệt độ ban đầu <code>T₁ = 300 K</code>, thể tích <code>V₁</code> dưới một pít-tông cách nhiệt khối lượng <code>m₀</code> trượt không ma sát với thành xi-lanh (phía trên pít-tông là chân không, nên áp suất cân bằng ban đầu của khí là <code>p₁ = m₀g/S</code>). Người ta đặt nhẹ lên mặt pít-tông một gia trọng cách nhiệt khối lượng <code>2m₀</code> rồi <b>buông tay đột ngột</b>. Sau một số dao động tắt dần do ma sát nhớt nội tại giữa các lớp khí, hệ đạt tới trạng thái cân bằng nhiệt động và cơ học mới.</p><p>Tính nhiệt độ tuyệt đối cuối cùng <code>T₂</code> (theo đơn vị K) của khối khí khi pít-tông đã dừng hẳn.</p>`,
        hints: [
          'CẢNH BÁO QUAN TRỌNG: Quá trình thả đột ngột gây sóng xung kích và ma sát nhớt nội tại tắt dần (tăng entropy ΔS > 0), là quá trình BẤT THUẬN NGHỊCH nên TUYỆT ĐỐI KHÔNG ĐƯỢC DÙNG công thức Poisson T₂/T₁ = (p₂/p₁)<sup>(γ−1)/γ</sup>!',
          'Khi pít-tông đã dừng lại ở trạng thái cân bằng cuối cùng, tổng khối lượng đè lên khí là m₀ + 2m₀ = 3m₀ nên áp suất cuối của khí là p₂ = 3p₁.',
          'Áp dụng Nguyên lý I (bảo toàn năng lượng cho toàn hệ cách nhiệt Q = 0): Độ tăng nội năng ΔU = (3/2)(p₂V₂ − p₁V₁) bằng đúng độ giảm thế năng trọng trường của khối (3m₀)g·Δh = p₂·(V₁ − V₂)!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Vì sao phương trình Poisson sai trong bài này? Vì trong lúc rơi nhanh, áp suất khí ngay dưới mặt pít-tông không cân bằng với trọng lượng trên pít-tông, pít-tông thu động năng lớn rồi dao động tắt dần; toàn bộ động năng dư đó bị độ nhớt của khí biến ngược lại thành nhiệt nội tại (sinh entropy), làm nhiệt độ cuối <code>540 K</code> <b>cao hơn hẳn</b> mức nén thuận nghịch chậm <code>300 × 3<sup>2/5</sup> ≈ 465.6 K</code>!</p>`,
        solutionHtml: `<p><b>Bước 1 (Xác định áp suất ở trạng thái cân bằng cuối):</b> Ở trạng thái đầu, pít-tông <code>m₀</code> cân bằng trong chân không nên <code>p₁ = m₀g/S</code>. Ở trạng thái cuối khi pít-tông cùng gia trọng <code>2m₀</code> đã nằm yên cân bằng, tổng khối lượng là <code>3m₀</code> nên áp suất cân bằng cuối của khí là:</p><div class="math-block">p₂ = ${F('(m₀ + 2m₀)g', 'S')} = 3p₁</div><p><b>Bước 2 (Bảo toàn năng lượng / Nguyên lý I cho quá trình cách nhiệt bất thuận nghịch):</b> Hệ cách nhiệt hoàn toàn với bên ngoài (<code>Q = 0</code>), động năng đầu và cuối của pít-tông đều bằng <code>0</code>, nên độ giảm thế năng trọng trường của hệ pít-tông – gia trọng bằng đúng độ tăng nội năng <code>ΔU</code> của khí đơn nguyên tử:</p><div class="math-block">A<sub>trọng lực</sub> = (3m₀)g·(h₁ − h₂) = p₂·(V₁ − V₂) = ΔU = ${F('3', '2')}(p₂V₂ − p₁V₁)</div><p><b>Bước 3 (Đưa về tỉ số nhiệt độ <code>T₂ / T₁</code>):</b> Theo phương trình trạng thái khí lý tưởng, <code>p₁V₁ = nRT₁</code>, <code>p₂V₂ = nRT₂</code>, còn tích chéo <code>p₂V₁ = (3p₁)V₁ = 3nRT₁</code>! Thay vào phương trình năng lượng và chia hai vế cho <code>nRT₁</code>:</p><div class="math-block">3 − ${F('T₂', 'T₁')} = ${F('3', '2')}(${F('T₂', 'T₁')} − 1) &nbsp;&nbsp;⇒&nbsp;&nbsp; (${F('3', '2')} + 1)·${F('T₂', 'T₁')} = 3 + ${F('3', '2')} = ${F('9', '2')}</div><div class="math-block">${F('T₂', 'T₁')} = ${F('9', '5')} = 1.80 &nbsp;&nbsp;⇒&nbsp;&nbsp; T₂ = 1.80 × 300 = 540 K</div>`,
        secondWayHtml: `<p><b>Cách 2 (Tính trực tiếp tỉ số thể tích nén trước):</b> Thay <code>p₂ = 3p₁</code> vào <code>3p₁(V₁ − V₂) = 1.5(3p₁V₂ − p₁V₁)</code>, rút gọn <code>p₁</code> được <code>3V₁ − 3V₂ = 4.5V₂ − 1.5V₁ ⇒ 7.5V₂ = 4.5V₁ ⇒ V₂/V₁ = 3/5 = 0.60</code>. Từ phương trình Clapeyron <code>T₂/T₁ = (p₂/p₁)·(V₂/V₁) = 3 × (3/5) = 9/5 ⇒ T₂ = 540 K</code>.</p>`,
        finalAnswerHtml: 'Nhiệt độ cân bằng cuối cùng của khối khí là <code>T₂ = 540 K</code>.',
        answerCalcHtml: '<code>(5/2)(T₂/T₁) = 9/2 ⇒ T₂ = (9/5) × 300 = 540 K</code>.',
        answerVerifyHtml: 'Kiểm tra Nguyên lý II (tăng entropy): <code>T₂ = 540 K &gt; T<sub>Poisson</sub> = 300 × 3<sup>0.4</sup> ≈ 465.6 K</code> nên <code>ΔS = nC<sub>p</sub>ln(T₂/T₁) − nR·ln(p₂/p₁) &gt; 0</code> thỏa mãn nghiêm ngặt tính bất thuận nghịch!',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Cái bẫy nổi tiếng nhất đề thi VPhO &amp; Kvant: Áp dụng máy móc công thức Poisson!</div><p>Học sinh thuộc vẹt "cách nhiệt ⇒ đoạn nhiệt Poisson <code>pV<sup>γ</sup> = const</code>" sẽ bấm máy ra <code>T₂ = 300 × 3<sup>2/5</sup> ≈ 465.6 K</code> và mất trọn điểm bài toán! Hãy nhớ: <b>Cách nhiệt (<code>Q = 0</code>) ≠ Đoạn nhiệt đẳng entropy</b>; công thức Poisson chỉ đúng khi quá trình vừa cách nhiệt vừa <i>chuẩn tĩnh thuận nghịch</i>!</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 403: THANH DẪN TRƯỢT TRONG TỪ TRƯỜNG & CỰC TRỊ MẠCH RLC
       ====================================================================== */
    {
      id: 403,
      grade: 4,
      domain: 'elec',
      curriculumRank: 3,
      traditions: ['vn', 'asia', 'intl'],
      topic: 'Dạng 3: Động Lực Học Cảm Ứng Điện Từ Thanh Trượt Trên Ray & Cực Trị Cộng Hưởng RLC',
      shortTitle: 'Thanh Dẫn Trượt Trong Từ Trường & Cực Trị Mạch RLC',
      title: 'Vận Tốc Giới Hạn Của Thanh Dẫn Trượt Trên Hai Ray Nghiêng Trong Từ Trường',
      exam: 'Đề thi HSG Quốc gia VPhO & Asian Physics Olympiad (APhO)',
      stars: 3,
      vizId: 'phys_403_induct',
      vizTitle: 'Hệ Ray Từ Cảm Ứng Faraday – Lực Hãm Ampère & Giản Đồ Vectơ Cực Trị RLC',
      vizGuideHtml: 'Thay đổi cảm ứng từ <code>B</code>, tải mắc đầu ray (<code>R</code> hoặc tụ <code>C</code>) hay dung kháng <code>Z<sub>C</sub></code> để quan sát quy luật đạt vận tốc giới hạn, khối lượng điện từ và đỉnh điện áp RLC.',
      answerUnit: 'm/s',
      answerTolerance: { value: 2, relTol: 0.01, absTol: 0.02 },
      answerPlaceholder: 'Nhập tốc độ giới hạn ổn định vₘₐₓ (m/s)...',
      acceptedAnswers: ['2', '2.0'],
      statementHtml: `<p>Hai thanh ray kim loại thẳng dài, song song, nhẵn và có điện trở không đáng kể được gắn cố định trong một mặt phẳng nghiêng góc <code>α = 30°</code> so với phương ngang, cách nhau một khoảng <code>L = 1.0 m</code>. Hai đầu trên của hai ray nối với một điện trở thuần <code>R = 2.0 Ω</code>. Toàn bộ hệ đặt trong từ trường đều có cảm ứng từ <code>B = 1.0 T</code> hướng <b>vuông góc</b> với mặt phẳng nghiêng chứa hai ray. Đặt một thanh dẫn thẳng khối lượng <code>m = 0.20 kg</code> (điện trở không đáng kể) vuông góc với hai ray rồi thả nhẹ cho trượt không ma sát xuống dưới (luôn tiếp xúc điện tốt với hai ray). Lấy <code>g = 10 m/s²</code>.</p><p>Tính tốc độ ổn định cực đại (vận tốc giới hạn) <code>v<sub>max</sub></code> (theo đơn vị m/s) mà thanh dẫn đạt được.</p>`,
      hints: [
        'Khi thanh trượt xuống với tốc độ tức thời v vuông góc với các đường sức từ B, suất điện động cảm ứng xuất hiện trong thanh là e = B·L·v.',
        'Dòng cảm ứng I = e / R trong từ trường B chịu lực từ Ampère Fₜ = B·I·L = (B²·L² / R)·v hướng ngược chiều chuyển động dọc theo mặt ray!',
        'Tốc độ thanh đạt giới hạn ổn định vₘₐₓ khi gia tốc bằng 0, tức lực hãm từ trường cân bằng với thành phần trọng lực kéo xuống dọc mặt nghiêng m·g·sin(α).'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Theo định luật Lenz, dòng điện cảm ứng luôn sinh ra lực từ chống lại nguyên nhân sinh ra nó — đóng vai trò y hệt một <b>lực cản nhớt tuyến tính theo vận tốc</b> <code>F<sub>t</sub> = −k<sub>từ</sub>·v</code> với hệ số hãm từ <code>k<sub>từ</sub> = B²L²/R</code>! Khi đạt vận tốc giới hạn, công suất trọng lực kéo thanh chuyển hóa 100% thành công suất tỏa nhiệt Joule trên điện trở <code>R</code>.</p>`,
      solutions: [
        {
          tab: 'Cách 1: Cân bằng lực Ampère & Trọng lực ★',
          title: 'Thiết lập phương trình động lực học thanh dẫn trên mặt nghiêng',
          bodyHtml: `<p><b>Bước 1 (Suất điện động cảm ứng &amp; lực hãm Ampère):</b> Vì vectơ <code>B</code> vuông góc với mặt phẳng chứa hai ray nên luôn vuông góc với cả thanh dẫn <code>L</code> và vectơ vận tốc <code>v</code> của thanh. Độ lớn suất điện động cảm ứng và dòng điện trong mạch kín là:</p><div class="math-block">e = B·L·v &nbsp;&nbsp;⇒&nbsp;&nbsp; I = ${F('B·L·v', 'R')}</div><p>Theo quy tắc bàn tay trái và định luật Lenz, lực từ Ampère nằm trong mặt phẳng nghiêng, hướng ngược lên dọc theo hai ray với độ lớn:</p><div class="math-block">F<sub>t</sub> = B·I·L = ${F('B²·L²·v', 'R')}</div><p><b>Bước 2 (Điều kiện đạt vận tốc ổn định cực đại <code>a = 0</code>):</b> Chiếu phương trình Newton lên phương song song với hai ray hướng xuống:</p><div class="math-block">m·g·sin α − ${F('B²·L²·v', 'R')} = m·a = 0 &nbsp;&nbsp;⇒&nbsp;&nbsp; v<sub>max</sub> = ${F('m·g·R·sin α', 'B²·L²')}</div><p><b>Bước 3 (Thay số tìm kết quả):</b></p><div class="math-block">v<sub>max</sub> = ${F('0.20 × 10 × 2.0 × sin 30°', '1.0² × 1.0²')} = ${F('4.0 × 0.5', '1.0')} = 2.0 m/s</div>`
        },
        {
          tab: 'Cách 2: Bảo toàn năng lượng ở chế độ dừng',
          title: 'Cân bằng công suất trọng lực và công suất tỏa nhiệt Joule',
          bodyHtml: `<p><b>Bước 1 (Cân bằng công suất khi <code>v = v<sub>max</sub> = const</code>):</b> Khi động năng thanh không còn tăng nữa, toàn bộ tốc độ giảm thế năng trọng trường chuyển thành công suất nhiệt trên <code>R</code>:</p><div class="math-block">P<sub>trọng lực</sub> = (m·g·sin α)·v<sub>max</sub> = P<sub>Joule</sub> = ${F('e²', 'R')} = ${F('B²·L²·v<sub>max</sub>²', 'R')}</div><p><b>Bước 2 (Rút gọn <code>v<sub>max</sub> &gt; 0</code>):</b> <code>v<sub>max</sub> = m·g·R·sin α / (B²L²) = 2.0 m/s</code>.</p>`
        }
      ],
      finalAnswerHtml: 'Tốc độ ổn định cực đại của thanh dẫn là <code>v<sub>max</sub> = 2 m/s</code>.',
      answerCalcHtml: '<code>v<sub>max</sub> = (0.20 × 10 × 2.0 × 0.5) / (1² × 1²) = 2 m/s</code>.',
      answerVerifyHtml: 'Tại <code>v = 2 m/s</code>: <code>e = 2 V ⇒ I = 1 A ⇒ F<sub>t</sub> = 1×1×1 = 1.0 N = mg·sin 30° = 0.2×10×0.5 = 1.0 N</code>; công suất <code>I²R = 2 W = F<sub>kéo</sub>·v</code>.',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy góc nghiêng từ trường thường gặp</div><p>Đề bài cho <code>B</code> vuông góc với <i>mặt phẳng nghiêng chứa hai ray</i> nên <code>e = BLv</code> và <code>F<sub>t</sub> = BIL</code> nằm dọc theo ray! (Chú ý phân biệt với trường hợp đề cho <code>B</code> hướng <i>thẳng đứng</i> — khi đó hình chiếu vuông góc với ray là <code>B·cos α</code> khiến mẫu số thành <code>B²L²cos²α</code>!).</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Đây chính là nguyên lý của <b>phanh điện từ dòng xoáy Foucault</b> trên tàu cao tốc Shinkansen và xe tải hạng nặng đổ đèo: không hề có má phanh cọ xát cơ học mài mòn nhưng tạo lực hãm tự động tăng tỉ lệ thuận với tốc độ!</p>`,

      exam2: {
        title: 'Khối Lượng Quán Tính Điện Từ Khi Thanh Dẫn Trượt Trên Ray Nối Tụ Điện',
        exam: 'Tuyển tập Irodov – Kvant & Đề thi HSG Quốc gia VPhO',
        twistSummary: 'Thay điện trở R bằng tụ điện C làm thay đổi hoàn toàn quy luật vật lý: thanh KHÔNG tiến tới vận tốc giới hạn mà chuyển động NHANH DẦN ĐỀU với khối lượng hiệu dụng tăng thêm Δm = B²L²C!',
        answerUnit: 'm/s²',
        answerTolerance: { value: 3, relTol: 0.01, absTol: 0.02 },
        answerPlaceholder: 'Nhập gia tốc a của thanh dẫn (m/s²)...',
        acceptedAnswers: ['3', '3.0'],
        statementHtml: `<p>Hai thanh ray dẫn điện thẳng dài song song đặt nằm ngang cố định cách nhau <code>L = 1.0 m</code> trong từ trường đều thẳng đứng có cảm ứng từ <code>B = 2.0 T</code>. Hai đầu ray được nối với một siêu tụ điện lý tưởng chưa tích điện có điện dung <code>C = 0.25 F</code>. Một thanh dẫn khối lượng <code>m = 1.0 kg</code> đặt vuông góc trên hai ray (bỏ qua mọi ma sát, điện trở của thanh/ray và độ tự cảm của mạch). Tại <code>t = 0</code>, tác dụng lên thanh dẫn một lực kéo không đổi <code>F = 6.0 N</code> nằm ngang dọc theo hai ray.</p><p>Tính gia tốc <code>a</code> (theo đơn vị m/s²) của thanh dẫn trong quá trình chuyển động.</p>`,
        hints: [
          'Ở thời điểm bất kỳ thanh có vận tốc v, suất điện động cảm ứng trong thanh nạp cho tụ điện tới hiệu điện thế u(C) = e = B·L·v nên điện tích trên tụ là q(t) = C·B·L·v(t).',
          'Lấy đạo hàm điện tích theo thời gian để tìm cường độ dòng nạp tụ: I = dq/dt = C·B·L·(dv/dt) = C·B·L·a — dòng điện tỉ lệ với GIA TỐC a chứ không tỉ lệ với vận tốc v!',
          'Thay lực hãm Ampère Fₜ = B·I·L = B²·L²·C·a vào phương trình F − Fₜ = m·a để rút ra gia tốc không đổi a.'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Vì mạch không có điện trở nên không hề có sự tiêu tán nhiệt Joule; công của lực kéo <code>F</code> được chia đều đặn thành động năng cơ học <code>½mv²</code> và năng lượng điện trường trong tụ <code>½Cu<sub>C</sub>² = ½C(BLv)² = ½(B²L²C)v²</code>! Biểu thức đó cho thấy tụ điện gắn qua từ trường đóng vai trò chính xác như một <b>khối lượng quán tính điện từ</b> <code>m<sub>đt</sub> = B²L²C</code> cộng thêm vào <code>m</code>!</p>`,
        solutionHtml: `<p><b>Bước 1 (Liên hệ dòng điện nạp tụ với gia tốc của thanh):</b> Bỏ qua điện trở và độ tự cảm của vòng dây, hiệu điện thế giữa hai bản tụ điện luôn bằng suất điện động cảm ứng trên thanh: <code>u<sub>C</sub> = e = B·L·v</code>. Điện tích tức thời trên tụ và cường độ dòng điện chạy qua thanh là:</p><div class="math-block">q = C·u<sub>C</sub> = C·B·L·v &nbsp;&nbsp;⇒&nbsp;&nbsp; I = ${F('dq', 'dt')} = C·B·L·${F('dv', 'dt')} = C·B·L·a</div><p><b>Bước 2 (Phương trình Định luật II Newton cho thanh dẫn):</b> Lực từ Ampère cản chuyển động có độ lớn <code>F<sub>t</sub> = B·I·L = B²·L²·C·a</code>. Chiếu theo chiều lực kéo <code>F</code>:</p><div class="math-block">F − B²·L²·C·a = m·a &nbsp;&nbsp;⇒&nbsp;&nbsp; a = ${F('F', 'm + B²·L²·C')}</div><p><b>Bước 3 (Thay số tìm kết quả):</b> Với <code>F = 6.0 N</code>, <code>m = 1.0 kg</code>, <code>B = 2.0 T</code>, <code>L = 1.0 m</code>, <code>C = 0.25 F</code>:</p><div class="math-block">B²·L²·C = 2.0² × 1.0² × 0.25 = 1.0 kg</div><div class="math-block">a = ${F('6.0', '1.0 + 1.0')} = 3.0 m/s²</div>`,
        secondWayHtml: `<p><b>Cách 2 (Đạo hàm định luật bảo toàn năng lượng Cơ – Điện):</b> Công của lực kéo sau quãng đường <code>x</code> biến thành động năng thanh và năng lượng tụ: <code>F·x = ½mv² + ½C(BLv)² = ½(m + B²L²C)v²</code>. Đạo hàm hai vế theo thời gian <code>t</code> (với <code>dx/dt = v &gt; 0</code>): <code>F·v = (m + B²L²C)·v·a ⇒ a = F/(m + B²L²C) = 3.0 m/s²</code>!</p>`,
        finalAnswerHtml: 'Thanh dẫn chuyển động thẳng nhanh dần đều với gia tốc không đổi <code>a = 3 m/s²</code>.',
        answerCalcHtml: '<code>m<sub>đt</sub> = B²L²C = 4 × 1 × 0.25 = 1.0 kg ⇒ a = 6.0 / (1.0 + 1.0) = 3 m/s²</code>.',
        answerVerifyHtml: 'Dòng điện trong mạch giữ giá trị không đổi <code>I = CBLa = 0.25 × 2.0 × 1.0 × 3.0 = 1.5 A</code>; lực từ <code>F<sub>t</sub> = 2×1.5×1 = 3.0 N</code> cộng <code>ma = 3.0 N</code> khớp đúng <code>F = 6.0 N</code>!',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy kép của Bài 2: Tưởng tụ chắn dòng một chiều I = 0 hoặc tưởng đạt vận tốc giới hạn!</div><p>Nhiều học sinh thấy mạch một chiều có tụ điện liền phán "tụ hở mạch ⇒ <code>I = 0 ⇒ a = F/m = 6 m/s²</code>"! Quên mất rằng khi thanh tăng tốc thì <code>u<sub>C</sub> = BLv(t)</code> tăng tuyến tính theo thời gian nên tụ liên tục nhận dòng nạp hằng định <code>I = CBLa = 1.5 A ≠ 0</code>!</p>`
      },

      exam3: {
        title: 'Cực Đại Điện Áp Hiệu Dụng Trên Tụ Điện Khi Biến Thiên C Trong Mạch RLC',
        exam: 'Đề thi Quốc gia & Tuyển chọn HSG Vật Lí 12 Chuyên',
        twistSummary: 'Khác với dòng điện đạt cực đại tại cộng hưởng Z(C) = Z(L), điện áp trên tụ U(C) = I·Z(C) là tích của hàm giảm I và hàm tăng Z(C) nên vọt lên đỉnh cực đại cao hơn cả nguồn tại cấu hình vuông pha U(RL) ⊥ U!',
        answerUnit: 'V',
        answerTolerance: { value: 200, relTol: 0.005, absTol: 0.5 },
        answerPlaceholder: 'Nhập điện áp hiệu dụng cực đại U(C,max) (V)...',
        acceptedAnswers: ['200'],
        statementHtml: `<p>Đặt một điện áp xoay chiều hình sin có giá trị hiệu dụng không đổi <code>U = 120 V</code> và tần số góc không đổi vào hai đầu đoạn mạch mắc nối tiếp gồm điện trở thuần <code>R = 60 Ω</code>, cuộn cảm thuần có cảm kháng <code>Z<sub>L</sub> = 80 Ω</code> và tụ điện có điện dung <code>C</code> thay đổi được. Điều chỉnh <code>C</code> để điện áp hiệu dụng giữa hai bản tụ điện đạt giá trị <b>lớn nhất</b> <code>U<sub>C,max</sub></code>.</p><p>Tính giá trị điện áp cực đại <code>U<sub>C,max</sub></code> (theo đơn vị V).</p>`,
        hints: [
          'Cẩn thận: Tại cộng hưởng Z(C) = Z(L) = 80 Ω thì Iₘₐₓ = 120/60 = 2 A chỉ mới cho U(C) = 160 V, chưa phải cực đại của U(C)!',
          'Cách đại số: Đưa Z(C) vào trong căn ở mẫu số của U(C) = U · Z(C) / √[R² + (Z(L) − Z(C))²] = U / √[(R² + Z(L)²)/Z(C)² − 2Z(L)/Z(C) + 1] rồi khảo sát đỉnh tam thức bậc hai theo ẩn X = 1/Z(C).',
          'Cách hình học Fresnel 3 giây: Trong tam giác vectơ U = U(RL) + U(C), góc đối diện cạnh U cố định bằng (90° − φ(RL)) nên đường kính đường tròn ngoại tiếp là U / cos(φ(RL)) = U·√(R² + Z(L)²) / R!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Tại cộng hưởng <code>Z<sub>C</sub> = Z<sub>L</sub></code>, đạo hàm của dòng <code>I(Z<sub>C</sub>)</code> vừa bằng <code>0</code> trong khi nhân tử <code>Z<sub>C</sub></code> vẫn đang tăng dương, nên đạo hàm của tích <code>U<sub>C</sub> = Z<sub>C</sub>·I(Z<sub>C</sub>)</code> vẫn dương! Tiếp tục tăng <code>Z<sub>C</sub></code> vượt quá <code>Z<sub>L</sub></code> tới <code>(R² + Z<sub>L</sub>²)/Z<sub>L</sub> = 125 Ω</code> mới chạm đỉnh thật <code>200 V &gt; 160 V</code>.</p>`,
        solutionHtml: `<p><b>Bước 1 (Biểu diễn <code>U<sub>C</sub></code> đưa biến số <code>Z<sub>C</sub></code> vào mẫu số):</b></p><div class="math-block">U<sub>C</sub> = I·Z<sub>C</sub> = ${F('U·Z<sub>C</sub>', '√(R² + (Z<sub>L</sub> − Z<sub>C</sub>)²)')} = ${F('U', '√((R² + Z<sub>L</sub>²)/Z<sub>C</sub>² − 2Z<sub>L</sub>/Z<sub>C</sub> + 1)')}</div><p><b>Bước 2 (Tìm cực tiểu tam thức bậc hai dưới dấu căn):</b> Đặt <code>u = 1/Z<sub>C</sub> &gt; 0</code>. Biểu thức dưới căn là tam thức bậc hai:</p><div class="math-block">f(u) = (R² + Z<sub>L</sub>²)·u² − 2Z<sub>L</sub>·u + 1 = (R² + Z<sub>L</sub>²)·(u − ${F('Z<sub>L</sub>', 'R² + Z<sub>L</sub>²')})² + ${F('R²', 'R² + Z<sub>L</sub>²')}</div><p>Mẫu số đạt cực tiểu <code>R / √(R² + Z<sub>L</sub>²)</code> khi <code>Z<sub>C</sub> = (R² + Z<sub>L</sub>²)/Z<sub>L</sub> = (60² + 80²)/80 = 125 Ω</code>.</p><p><b>Bước 3 (Tính giá trị cực đại <code>U<sub>C,max</sub></code>):</b></p><div class="math-block">U<sub>C,max</sub> = ${F('U·√(R² + Z<sub>L</sub>²)', 'R')} = ${F('120 × √(60² + 80²)', '60')} = ${F('120 × 100', '60')} = 200 V</div>`,
        secondWayHtml: `<p><b>Cách 2 (Định lý hàm Sin trên giản đồ vectơ quay Fresnel):</b> Xét tam giác vectơ khép kín <code>U⃗ = U⃗<sub>RL</sub> + U⃗<sub>C</sub></code>. Độ lệch pha của nhánh <code>RL</code> so với dòng <code>I</code> không đổi: <code>tan φ<sub>RL</sub> = Z<sub>L</sub>/R = 80/60 = 4/3 ⇒ cos φ<sub>RL</sub> = R / Z<sub>RL</sub> = 60/100 = 0.6</code>. Góc xen giữa <code>U⃗<sub>RL</sub></code> và <code>U⃗<sub>C</sub></code> (nối đuôi) có góc trong đối diện cạnh <code>U</code> không đổi bằng <code>90° − φ<sub>RL</sub></code>. Theo định lý hàm sin: <code>U<sub>C</sub> / sin α = U / sin(90° − φ<sub>RL</sub>) = U / cos φ<sub>RL</sub> = 120 / 0.6 = 200 V</code>; đạt dấu bằng <code>U<sub>C,max</sub> = 200 V</code> khi <code>sin α = 1</code> (tức <code>U⃗<sub>RL</sub> ⊥ U⃗</code>)!</p>`,
        finalAnswerHtml: 'Điện áp hiệu dụng cực đại trên tụ điện là <code>U<sub>C,max</sub> = 200 V</code> (đạt tại <code>Z<sub>C</sub> = 125 Ω</code>).',
        answerCalcHtml: '<code>U<sub>C,max</sub> = 120 × √(60² + 80²) / 60 = 120 × 100 / 60 = 200 V</code>.',
        answerVerifyHtml: 'Tại <code>Z<sub>C</sub> = 125 Ω</code>: <code>Z = √[60² + (80 − 125)²] = √(3600 + 2025) = 75 Ω ⇒ I = 120/75 = 1.6 A ⇒ U<sub>C</sub> = 1.6 × 125 = 200 V</code> (và <code>U<sub>RL</sub> = 1.6×100 = 160 V</code> thỏa Pythagore <code>200² − 160² = 120²</code>!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy cộng hưởng của Bài 3: Tưởng U(C,max) xảy ra khi cộng hưởng Z(C) = Z(L)!</div><p>Rất nhiều thí sinh thấy từ "cực đại trong mạch RLC" liền phản xạ <code>Z<sub>C</sub> = Z<sub>L</sub> = 80 Ω</code> rồi tính <code>U<sub>C</sub> = (120/60)×80 = 160 V</code>! Cộng hưởng chỉ làm cực đại <code>I, U<sub>R</sub>, P</code>, còn <code>U<sub>C,max</sub></code> luôn xảy ra ở miền dung kháng lớn hơn cảm kháng (<code>Z<sub>C</sub> &gt; Z<sub>L</sub></code>).</p>`
      },

      exam4: {
        title: 'Hai Thanh Dẫn Trượt Tự Do Trên Ray Từ & Định Lý Xung Lượng – Điện Lượng',
        exam: 'Asian Physics Olympiad (APhO), Tuyển tập Savchenko & VPhO',
        twistSummary: 'Hệ hai thanh dẫn tự do vừa bảo toàn tổng động lượng cơ học vừa gắn chặt độ biến thiên động lượng từng thanh với điện lượng qua hệ thức vi phân m·dv = B·L·dq, cho kết quả độc lập với điện trở!',
        answerUnit: 'C',
        answerTolerance: { value: 1.2, relTol: 0.01, absTol: 0.01 },
        answerPlaceholder: 'Nhập tổng điện lượng |Δq| chạy qua mạch (C)...',
        acceptedAnswers: ['1.2', '6/5'],
        statementHtml: `<p>Hai thanh ray kim loại thẳng song song rất dài đặt cố định trên mặt phẳng nằm ngang hoàn toàn nhẵn, cách nhau khoảng <code>L = 0.50 m</code> trong từ trường đều thẳng đứng có cảm ứng từ <code>B = 2.0 T</code> (bỏ qua điện trở của hai ray và độ tự cảm của mạch). Trên hai ray đặt vuông góc hai thanh dẫn thẳng có thể trượt không ma sát: thanh 1 có khối lượng <code>m₁ = 0.20 kg</code>, điện trở <code>R₁ = 1.5 Ω</code>; thanh 2 có khối lượng <code>m₂ = 0.30 kg</code>, điện trở <code>R₂ = 2.5 Ω</code>. Ban đầu hai thanh đứng yên cách nhau đủ xa để không va chạm cơ học vào nhau; truyền tức thời cho thanh 1 vận tốc đầu <code>v₀ = 10 m/s</code> hướng dọc theo ray về phía thanh 2.</p><p>Tính tổng điện lượng <code>|Δq|</code> (theo đơn vị C) chuyển qua tiết diện mạch kể từ thời điểm đầu tới khi hệ đạt trạng thái chuyển động ổn định.</p>`,
        hints: [
          'Cùng một dòng điện cảm ứng I chạy khép kín qua hai thanh theo hai chiều ngược nhau, nên hai lực từ Ampère Fₜ₁ và Fₜ₂ tác dụng lên hai thanh có độ lớn bằng nhau và ngược chiều! Vậy đại lượng nào của hệ hai thanh được bảo toàn?',
          'Áp dụng bảo toàn động lượng tìm vận tốc chung ổn định V(∞) của hai thanh khi hiệu vận tốc (và dòng cảm ứng) tiến về 0.',
          'Xét riêng thanh 2 (ban đầu đứng yên): m₂ · (dv₂ / dt) = B · I · L ⇒ m₂ · dv₂ = B · L · dq. Lấy tích phân hai vế từ v₂ = 0 tới V(∞)!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Suất điện động trong vòng dây là <code>e = BL(v₁ − v₂)</code> nên dòng điện tồn tại chừng nào thanh 1 còn chạy nhanh hơn thanh 2. Lực từ làm thanh 1 chậm lại, đồng thời đẩy thanh 2 tăng tốc cho tới khi <code>v₁ = v₂ = V<sub>∞</sub></code>. Điều kỳ diệu là tích phân <code>∫I·dt = |Δq|</code> tỉ lệ trực tiếp với xung lượng lực từ truyền cho thanh 2 nên <b>không hề phụ thuộc vào giá trị của <code>R₁, R₂</code></b>!</p>`,
        solutionHtml: `<p><b>Bước 1 (Bảo toàn động lượng cho hệ hai thanh dẫn):</b> Tại mọi thời điểm <code>t</code>, dòng cảm ứng <code>I(t)</code> chạy qua thanh 1 và thanh 2 ngược chiều nhau trong cùng từ trường đều <code>B</code> nên hai lực Ampère là cặp lực trực đối <code>F⃗<sub>t1</sub> = −F⃗<sub>t2</sub></code>. Tổng ngoại lực ngang lên hệ bằng <code>0</code>; khi ổn định (<code>I → 0</code>) hai thanh có cùng vận tốc <code>V<sub>∞</sub></code>:</p><div class="math-block">m₁·v₀ = (m₁ + m₂)·V<sub>∞</sub> &nbsp;&nbsp;⇒&nbsp;&nbsp; V<sub>∞</sub> = ${F('0.20 × 10', '0.20 + 0.30')} = 4.0 m/s</div><p><b>Bước 2 (Định lý xung lượng từ cho riêng thanh 2):</b> Phương trình chuyển động của thanh 2 dưới tác dụng của lực đẩy từ trường là:</p><div class="math-block">m₂·${F('dv₂', 'dt')} = B·I·L = B·L·${F('dq', 'dt')} &nbsp;&nbsp;⇒&nbsp;&nbsp; m₂·dv₂ = B·L·dq</div><p>Lấy tích phân từ trạng thái đầu (<code>v₂ = 0, q = 0</code>) tới trạng thái ổn định (<code>v₂ = V<sub>∞</sub>, q = |Δq|</code>):</p><div class="math-block">m₂·V<sub>∞</sub> = B·L·|Δq| &nbsp;&nbsp;⇒&nbsp;&nbsp; |Δq| = ${F('m₂·V<sub>∞</sub>', 'B·L')} = ${F('m₁·m₂·v₀', '(m₁ + m₂)·B·L')}</div><p><b>Bước 3 (Thay số tìm kết quả):</b></p><div class="math-block">|Δq| = ${F('0.30 × 4.0', '2.0 × 0.50')} = ${F('1.2', '1.0')} = 1.2 C</div>`,
        secondWayHtml: `<p><b>Cách 2 (Giải qua độ thu hẹp khoảng cách &amp; biến thiên từ thông Faraday):</b> Gọi <code>Δs</code> là độ giảm khoảng cách giữa hai thanh từ đầu đến lúc cùng vận tốc. Từ <code>e = −dΦ/dt = B·L·(v₁ − v₂)</code> suy ra <code>|Δq| = |ΔΦ|/(R₁ + R₂) = B·L·Δs / (R₁ + R₂)</code>. Mặt khác phương trình vi phân hiệu vận tốc <code>dv<sub>rel</sub>/dt = −[B²L²/(μ(R₁+R₂))]·v<sub>rel</sub> = −[B²L²/(μ(R₁+R₂))]·(ds/dt)</code> với khối lượng rút gọn <code>μ = m₁m₂/(m₁+m₂) = 0.12 kg</code> cho <code>Δs = μv₀(R₁ + R₂)/(B²L²) = 4.8 m</code>. Thay lại <code>(R₁ + R₂)</code> tự giản ước sạch: <code>|Δq| = 1.0 × 4.8 / 4.0 = 1.2 C</code>!</p>`,
        finalAnswerHtml: 'Tổng điện lượng chạy qua mạch cho tới khi hai thanh chuyển động ổn định là <code>|Δq| = 1.2 C</code>.',
        answerCalcHtml: '<code>V<sub>∞</sub> = 4.0 m/s ⇒ |Δq| = (0.30 × 4.0) / (2.0 × 0.50) = 1.2 C</code>.',
        answerVerifyHtml: 'Kiểm tra trên thanh 1: <code>Δp₁ = −0.20×(10 − 4) = −1.2 kg·m/s = −B·L·|Δq| = −1.0 × 1.2</code> (xung lượng hãm thanh 1 khớp tuyệt đối xung lượng đẩy thanh 2!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy dữ kiện thừa R₁, R₂ và nhầm khối lượng của Bài 4</div><p>Đề bài cố tình cho <code>R₁ = 1.5 Ω, R₂ = 2.5 Ω</code> làm "mồi nhử" — thí sinh nào cố nhét <code>R₁ + R₂ = 4 Ω</code> vào công thức điện lượng hoặc tưởng thanh 1 dừng hẳn (<code>v₁ → 0</code>) mà dùng <code>m₁v₀/(BL) = 2.0 C</code> đều sập bẫy! (Tổng điện trở <code>4 Ω</code> chỉ quyết định hai thanh phải ban đầu cách nhau ít nhất <code>Δs = 4.8 m</code> để không đâm vào nhau).</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 404: QUANG HỆ ĐỒNG TRỤC & DỊCH CHUYỂN THẤU KÍNH – ẢNH
       ====================================================================== */
    {
      id: 404,
      grade: 4,
      domain: 'opt',
      curriculumRank: 4,
      traditions: ['vn', 'ru_eu'],
      topic: 'Dạng 4: Phương Pháp Thực Nghiệm Bessel, Quang Hệ Đồng Trục Vô Tiêu & Vận Tốc Ảnh',
      shortTitle: 'Quang Hệ Đồng Trục & Dịch Chuyển Thấu Kính – Ảnh',
      title: 'Phương Pháp Bessel Đo Tiêu Cự Thấu Kính Hội Tụ Giữa Vật Và Màn Cố Định',
      exam: 'Đề thi Thực hành & Lý thuyết HSG Quốc gia VPhO / Kvant',
      stars: 3,
      vizId: 'phys_404_optaxis',
      vizTitle: 'Băng Quang Học Bessel Hai Vị Trí Đối Xứng, Hệ Vô Tiêu & Vận Tốc Dọc Trục',
      vizGuideHtml: 'Kéo thanh trượt dịch vị trí thấu kính <code>d</code> dọc theo băng quang học giữa vật và màn để quan sát hai vị trí liên hợp đối xứng cho ảnh sắc nét trên màn.',
      answerUnit: 'cm',
      answerTolerance: { value: 20, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập tiêu cự f của thấu kính (cm)...',
      acceptedAnswers: ['20', '20.0'],
      statementHtml: `<p>Trên một băng quang học nằm ngang, một vật sáng phẳng nhỏ và một màn ảnh được giữ cố định vuông góc với trục chính, cách nhau một khoảng không đổi <code>D = 90 cm</code>. Khi dịch chuyển một thấu kính hội tụ mỏng dọc theo trục chính trong khoảng giữa vật và màn, người ta tìm thấy có đúng <b>hai vị trí</b> của thấu kính cho ảnh thật rõ nét trên màn; khoảng cách giữa hai vị trí đó của thấu kính đo được là <code>l = 30 cm</code>.</p><p>Tính tiêu cự <code>f</code> (theo đơn vị cm) của thấu kính hội tụ.</p>`,
      hints: [
        'Gọi d là khoảng cách từ vật tới thấu kính thì khoảng cách từ thấu kính tới màn là d\' = D − d. Thay vào 1/d + 1/(D − d) = 1/f để thu được phương trình bậc hai: d² − D·d + D·f = 0.',
        'Theo tính thuận nghịch quang học (hoặc định lý Viète d₁ + d₂ = D), hai vị trí cho ảnh rõ nét đối xứng nhau qua trung điểm vật–màn!',
        'Từ d₁ + d₂ = D = 90 cm và |d₂ − d₁| = l = 30 cm tìm ngay d₁, d₂ rồi tính f = (d₁·d₂)/D = (D² − l²)/(4D).'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trong thực nghiệm quang học, xác định trực tiếp vị trí quang tâm bên trong một hệ thấu kính dày rất khó nên đo trực tiếp <code>d</code> và <code>d'</code> dễ mắc sai số lớn. Nhà toán học – thiên văn Friedrich Bessel phát hiện chỉ cần đo độ dịch chuyển tương đối <code>l</code> của giá đỡ thấu kính và khoảng cách cố định vật–màn <code>D</code> là tính được chính xác <code>f = (D² − l²)/(4D)</code> hoàn toàn không cần biết quang tâm nằm đâu trên giá đỡ!</p>`,
      solutions: [
        {
          tab: 'Cách 1: Tính đối xứng thuận nghịch tia sáng ★',
          title: 'Xác định trực tiếp cặp khoảng cách liên hợp (d₁, d₁\')',
          bodyHtml: `<p><b>Bước 1 (Thiết lập hệ đối xứng hai vị trí thấu kính):</b> Gọi <code>(d₁, d₁')</code> và <code>(d₂, d₂')</code> là khoảng cách vật – kính và kính – màn ở hai vị trí cho ảnh rõ nét (giả sử <code>d₁ &lt; d₂</code>). Do tổng <code>d + d' = D</code> không đổi và công thức thấu kính đối xứng giữa <code>d</code> và <code>d'</code> nên hai vị trí hoán đổi vai trò cho nhau (<code>d₂ = d₁'</code> và <code>d₂' = d₁</code>):</p><div class="math-block">d₁ + d₁' = D = 90 cm, &nbsp;&nbsp;&nbsp; d₁' − d₁ = d₂ − d₁ = l = 30 cm</div><p><b>Bước 2 (Giải tìm <code>d₁</code> và <code>d₁'</code>):</b></p><div class="math-block">d₁ = ${F('D − l', '2')} = ${F('90 − 30', '2')} = 30 cm, &nbsp;&nbsp;&nbsp; d₁' = ${F('D + l', '2')} = ${F('90 + 30', '2')} = 60 cm</div><p><b>Bước 3 (Tính tiêu cự thấu kính <code>f</code>):</b></p><div class="math-block">f = ${F('d₁·d₁\'', 'd₁ + d₁\'')} = ${F('30 × 60', '90')} = 20 cm</div>`
        },
        {
          tab: 'Cách 2: Phương trình bậc hai & Công thức Bessel',
          title: 'Sử dụng hiệu hai nghiệm Viète từ phương trình d² − Dd + Df = 0',
          bodyHtml: `<p><b>Bước 1 (Phương trình hoành độ vị trí kính):</b> Từ <code>1/d + 1/(D − d) = 1/f ⇔ d² − D·d + D·f = 0</code> (có hai nghiệm phân biệt khi <code>Δ = D² − 4Df &gt; 0 ⇔ D &gt; 4f</code>).</p><p><b>Bước 2 (Hiệu hai nghiệm bằng khoảng dịch kính <code>l</code>):</b> <code>l² = (d₂ − d₁)² = (d₁ + d₂)² − 4d₁d₂ = D² − 4Df ⇒ f = (D² − l²)/(4D) = (90² − 30²)/(4 × 90) = 7200 / 360 = 20 cm</code>.</p>`
        }
      ],
      finalAnswerHtml: 'Tiêu cự của thấu kính hội tụ là <code>f = 20 cm</code>.',
      answerCalcHtml: '<code>f = (90² − 30²) / (4 × 90) = 7200 / 360 = 20 cm</code>.',
      answerVerifyHtml: 'Kiểm tra điều kiện tồn tại hai vị trí ảnh thật: <code>D = 90 cm &gt; 4f = 80 cm</code>; tại <code>d = 30 cm</code> cho ảnh phóng đại 2 lần (<code>d\' = 60 cm</code>), tại <code>d = 60 cm</code> cho ảnh thu nhỏ 1/2 lần (<code>d\' = 30 cm</code>).',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Nhiều học sinh quên hệ số <code>4</code> ở mẫu số công thức Bessel (viết nhầm <code>(D² − l²)/(2D)</code>) hoặc khi <code>D &lt; 4f</code> không có vị trí nào cho ảnh thật trên màn mà vẫn áp công thức một cách vô điều kiện!</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Khi kéo màn lại gần vật tới giới hạn <code>D<sub>min</sub> = 4f = 80 cm</code>, hai vị trí thấu kính chập làm một tại chính giữa (<code>l = 0, d = d' = 2f = 40 cm</code>) — đó là khoảng cách ngắn nhất giữa vật thật và ảnh thật qua một thấu kính hội tụ!</p>`,

      exam2: {
        title: 'Trung Bình Nhân Chiều Cao Hai Ảnh Liên Hợp Bessel (Phương Pháp Abbe)',
        exam: 'Tuyển tập Savchenko & Đề thi HSG Tỉnh / Chuyên Lý THPT',
        twistSummary: 'Khi vật sáng bị nhốt trong hộp kín không thể đưa thước vào đo trực tiếp chiều cao h, tích độ phóng đại của hai vị trí Bessel luôn bằng 1 giúp tìm h = √(h₁·h₂) hoàn toàn không cần biết D, l hay f!',
        answerUnit: 'mm',
        answerTolerance: { value: 8, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập chiều cao thật h của vật sáng (mm)...',
        acceptedAnswers: ['8', '8.0'],
        statementHtml: `<p>Trong thí nghiệm Bessel với vật sáng phẳng đặt cố định (nhưng nằm trong ống bảo vệ nên không đo trực tiếp được kích thước) và màn ảnh cố định song song với vật, người ta dịch chuyển một thấu kính hội tụ dọc trục chính tới hai vị trí cho ảnh thật rõ nét trên màn. Ở vị trí thứ nhất, chiều cao của ảnh đo trên màn là <code>h₁ = 16 mm</code>; ở vị trí thứ hai, chiều cao của ảnh đo trên màn là <code>h₂ = 4 mm</code>.</p><p>Tính chiều cao thực <code>h</code> (theo đơn vị mm) của vật sáng.</p>`,
        hints: [
          'Ở vị trí 1, độ lớn số phóng đại ảnh là |k₁| = h₁ / h = d₁\' / d₁.',
          'Ở vị trí 2 đối xứng Bessel, khoảng cách vật và ảnh hoán đổi vai trò cho nhau (d₂ = d₁\' và d₂\' = d₁). Vậy |k₂| = h₂ / h bằng bao nhiêu theo d₁ và d₁\'?',
          'Nhân vế theo vế |k₁| · |k₂| để khử sạch d₁, d₁\' và rút ra h!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Ở vị trí gần vật thấu kính phóng đại bao nhiêu lần (<code>|k₁| = 2</code>) thì ở vị trí gần màn thấu kính thu nhỏ bấy nhiêu lần (<code>|k₂| = 1/2</code>). Vì vậy chiều cao thật của vật luôn là <b>trung bình nhân</b> chứ không phải trung bình cộng của hai ảnh!</p>`,
        solutionHtml: `<p><b>Bước 1 (Biểu diễn độ lớn số phóng đại ở hai vị trí liên hợp Bessel):</b> Theo tính đối xứng của phương pháp Bessel, hai vị trí cho ảnh rõ nét trên màn thỏa <code>d₂ = d₁'</code> và <code>d₂' = d₁</code>. Do đó độ lớn số phóng đại ở hai vị trí là hai số nghịch đảo nhau:</p><div class="math-block">|k₁| = ${F('h₁', 'h')} = ${F('d₁\'', 'd₁')}, &nbsp;&nbsp;&nbsp; |k₂| = ${F('h₂', 'h')} = ${F('d₂\'', 'd₂')} = ${F('d₁', 'd₁\'')}</div><p><b>Bước 2 (Nhân hai biểu thức khử khoảng cách):</b></p><div class="math-block">${F('h₁', 'h')} × ${F('h₂', 'h')} = ${F('d₁\'', 'd₁')} × ${F('d₁', 'd₁\'')} = 1 &nbsp;&nbsp;⇒&nbsp;&nbsp; h² = h₁·h₂</div><p><b>Bước 3 (Thay số tìm chiều cao vật):</b></p><div class="math-block">h = √(h₁·h₂) = √(16 × 4) = √64 = 8 mm</div>`,
        secondWayHtml: `<p><b>Cách 2 (Sử dụng công thức Newton <code>x·x' = f²</code>):</b> Gọi <code>x, x'</code> là khoảng cách từ vật tới tiêu điểm vật <code>F</code> và từ ảnh tới tiêu điểm ảnh <code>F'</code>. Ta có <code>|k₁| = f/x₁ = x₁'/f</code>; ở vị trí đối xứng <code>x₂ = x₁'</code> nên <code>|k₂| = f/x₁' = 1/|k₁|</code> ⇒ <code>h = √(h₁h₂) = 8 mm</code>.</p>`,
        finalAnswerHtml: 'Chiều cao thực của vật sáng là <code>h = 8 mm</code>.',
        answerCalcHtml: '<code>h = √(16 × 4) = 8 mm</code>.',
        answerVerifyHtml: '<code>|k₁| = 16/8 = 2</code> và <code>|k₂| = 4/8 = 0.5</code> thỏa mãn tích nghịch đảo <code>2 × 0.5 = 1</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy trung bình cộng của Bài 2: Lấy (16 + 4)/2 = 10 mm!</div><p>Phản xạ cảm tính "lấy trung bình cộng hai lần đo" cho ra kết quả sai <code>10 mm</code>! Trong quang học hình học, các phép phóng đại ghép hoặc đối xứng vận hành theo phép nhân nên bất biến kích thước là trung bình nhân <code>√(h₁h₂)</code>.</p>`
      },

      exam3: {
        title: 'Hệ Hai Thấu Kính Đồng Trục Vô Tiêu Galileo Thu Hẹp Chùm Tia Laser',
        exam: 'Đề thi HSG Quốc gia VPhO & Tuyển tập Kvant (Nga)',
        twistSummary: 'Ghép đồng trục một thấu kính hội tụ (f₁ > 0) và một thấu kính phân kỳ (f₂ < 0) sao cho chùm song song tới ló ra vẫn là chùm song song: tiêu điểm ảnh F₁\' trùng tiêu điểm vật ảo F₂ tại khoảng cách a = f₁ + f₂!',
        answerUnit: 'mm',
        answerTolerance: { value: 8, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập đường kính chùm sáng ló D₂ (mm)...',
        acceptedAnswers: ['8', '8.0'],
        statementHtml: `<p>Một bộ biến đổi tiết diện chùm tia laser gồm hai thấu kính mỏng ghép đồng trục: thấu kính thứ nhất là thấu kính hội tụ <code>O₁</code> có tiêu cự <code>f₁ = +30 cm</code>, đặt trước thấu kính thứ hai là thấu kính phân kỳ <code>O₂</code> có tiêu cự <code>f₂ = −10 cm</code>. Chiếu tới <code>O₁</code> một chùm sáng laser hình trụ hẹp song song với trục chính có đường kính tiết diện <code>D₁ = 24 mm</code>. Điều chỉnh khoảng cách giữa hai thấu kính sao cho chùm sáng ló ra khỏi thấu kính phân kỳ <code>O₂</code> cũng là <b>chùm sáng song song với trục chính</b>.</p><p>Tính đường kính tiết diện <code>D₂</code> (theo đơn vị mm) của chùm sáng laser ló ra khỏi <code>O₂</code>.</p>`,
        hints: [
          'Chùm tia song song đi vào thấu kính hội tụ O₁ sẽ hội tụ về tiêu điểm ảnh chính F₁\' nằm sau O₁ đoạn f₁ = 30 cm.',
          'Để chùm tia đang hội tụ về F₁\' sau khi khúc xạ qua thấu kính phân kỳ O₂ lại ló ra song song với trục chính (d₂\' → ∞), điểm hội tụ F₁\' đóng vai trò vật ảo đối với O₂ tại d₂ = f₂ = −10 cm (tức O₂ đặt TRƯỚC F₁\' đoạn 10 cm, cách O₁ đoạn a = 30 − 10 = 20 cm!).',
          'Vẽ hình chóp nón tia sáng hướng về đỉnh F₁\' ≡ F₂ và dùng tam giác đồng dạng D₂ / D₁ = |f₂| / |f₁|!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Quang hệ biến chùm song song thành chùm song song gọi là <b>quang hệ vô tiêu (afocal system)</b> — chính là cấu tạo của ống nhòm Galileo (không đảo ngược chùm tia, chiều dài ống ngắn gọn <code>a = f₁ + f₂ = 20 cm</code>) và ống thiên văn Kepler (hai kính hội tụ, chiều dài <code>f₁ + f₂ = 40 cm</code> có điểm hội tụ thực ở giữa gây ion hóa không khí nếu dùng laser công suất cực lớn — lý do kỹ sư laser luôn ưu tiên hệ Galileo này!).</p>`,
        solutionHtml: `<p><b>Bước 1 (Điều kiện đồng tiêu của quang hệ vô tiêu):</b> Sơ đồ tạo ảnh nối tiếp với vật ở vô cực (<code>d₁ = ∞</code>) và ảnh cuối ở vô cực (<code>d₂' = ∞</code>):</p><div class="math-block">d₁ = ∞ &nbsp;⟶&nbsp; d₁' = f₁ = +30 cm; &nbsp;&nbsp;&nbsp; d₂' = ∞ &nbsp;⟵&nbsp; d₂ = f₂ = −10 cm</div><p>Khoảng cách giữa hai thấu kính là <code>a = d₁' + d₂ = f₁ + f₂ = 30 + (−10) = 20 cm &gt; 0</code> (hợp lý vật lý: thấu kính phân kỳ <code>O₂</code> chặn chùm nón hội tụ trước khi nó kịp chạm đỉnh <code>F₁'</code> một đoạn <code>10 cm</code>!).</p><p><b>Bước 2 (Tam giác đồng dạng tìm đường kính chùm ló <code>D₂</code>):</b> Xét tia biên ngoài cùng đi vào <code>O₁</code> cách trục chính <code>D₁/2</code>, khúc xạ hướng thẳng về điểm đồng tiêu <code>F₁' ≡ F₂</code> (cách <code>O₁</code> đoạn <code>|f₁| = 30 cm</code> và cách <code>O₂</code> đoạn <code>|f₂| = 10 cm</code>), khi gặp <code>O₂</code> nó cách trục chính <code>D₂/2</code> rồi bẻ thẳng song song trục chính:</p><div class="math-block">${F('D₂', 'D₁')} = ${F('|f₂|', '|f₁|')} = ${F('10', '30')} = ${F('1', '3')} &nbsp;&nbsp;⇒&nbsp;&nbsp; D₂ = ${F('24', '3')} = 8 mm</div>`,
        secondWayHtml: `<p><b>Cách 2 (Bảo toàn mật độ năng lượng &amp; Số bội giác góc vô tiêu):</b> Độ bội giác góc của kính vô tiêu là <code>G<sub>∞</sub> = |f₁ / f₂| = 30 / 10 = 3</code>. Theo bất biến quang học Lagrange–Helmholtz cho hệ vô tiêu, tích đường kính chùm tia nhân góc mở không đổi nên đường kính chùm ló thu hẹp đúng <code>G<sub>∞</sub> = 3</code> lần: <code>D₂ = D₁ / G<sub>∞</sub> = 24 / 3 = 8 mm</code> (cường độ sáng laser <code>I ∝ 1/D²</code> được khuếch đại lên <code>3² = 9</code> lần!).</p>`,
        finalAnswerHtml: 'Đường kính chùm sáng laser ló ra khỏi thấu kính thứ hai là <code>D₂ = 8 mm</code> (khi đặt hai kính cách nhau <code>a = 20 cm</code>).',
        answerCalcHtml: '<code>D₂ = D₁ × (|f₂| / |f₁|) = 24 × (10 / 30) = 8 mm</code>.',
        answerVerifyHtml: 'Kiểm tra công thức thấu kính tại <code>O₂</code> với <code>a = 20 cm</code>: <code>d₂ = a − d₁\' = 20 − 30 = −10 cm ⇒ 1/d₂\' = 1/(−10) − 1/(−10) = 0 ⇒ d₂\' = ∞</code> (chùm ló song song chính xác!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy dấu tiêu cự thấu kính phân kỳ của Bài 3</div><p>Nếu quên dấu âm <code>f₂ = −10 cm</code> mà đặt hai kính cách nhau <code>30 + 10 = 40 cm</code> thì tại <code>O₂</code> vật là vật thật <code>d₂ = +10 cm</code> qua kính phân kỳ sẽ cho <code>d₂' = −5 cm</code> (chùm phân kỳ tỏa rộng chứ không bao giờ song song!); hoặc đảo ngược tỉ số tính nhầm <code>D₂ = 24 × 3 = 72 mm</code>.</p>`
      },

      exam4: {
        title: 'Độ Phóng Đại Dọc Trục k² & Vận Tốc Tức Thời Của Ảnh Qua Thấu Kính',
        exam: 'Đề thi HSG Quốc gia VPhO & Tuyển tập Savchenko',
        twistSummary: 'Phân biệt rạch ròi chuyển động vuông góc trục chính (vận tốc nhân |k|) và chuyển động DỌC TRỤC CHÍNH: lấy đạo hàm theo thời gian công thức 1/d + 1/d\' = 1/f chứng minh vận tốc dọc trục của ảnh phóng đại theo BÌNH PHƯƠNG số phóng đại k²!',
        answerUnit: 'cm/s',
        answerTolerance: { value: 20, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập tốc độ tức thời v(S)\' của ảnh (cm/s)...',
        acceptedAnswers: ['20', '20.0'],
        statementHtml: `<p>Một thấu kính hội tụ mỏng được giữ cố định, có tiêu cự <code>f = 20 cm</code>. Một điểm sáng <code>S</code> chuyển động thẳng dọc theo trục chính tiến lại gần thấu kính với tốc độ không đổi <code>v<sub>S</sub> = 5.0 cm/s</code>.</p><p>Tính tốc độ tức thời <code>v<sub>S'</sub></code> (theo đơn vị cm/s) của ảnh thật <code>S'</code> ngay tại thời điểm điểm sáng <code>S</code> đi qua vị trí cách quang tâm thấu kính một khoảng <code>d = 30 cm</code>.</p>`,
        hints: [
          'Tại thời điểm d = 30 cm với f = 20 cm, hãy tính vị trí ảnh thật d\' = (d·f)/(d − f) và độ phóng đại ngang |k| = d\' / d trước tiên.',
          'CẨN THẬN: Điểm sáng chuyển động DỌC THEO TRỤC CHÍNH nên v(S)\' KHÔNG bằng |k|·v(S)!',
          'Lấy đạo hàm theo thời gian t cả hai vế phương trình 1/d(t) + 1/d\'(t) = 1/f = const: −(1/d²)·(dd/dt) − (1/d\'²)·(dd\'/dt) = 0 để rút ra |dd\'/dt| = (d\'/d)² · |dd/dt| = k² · v(S)!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Khi vật tiến từ <code>2f = 40 cm</code> về tiêu điểm <code>f = 20 cm</code> (quãng đường hữu hạn chỉ <code>20 cm</code>), ảnh thật ở phía bên kia phải phóng từ <code>40 cm</code> ra tận <b>vô cực</b>! Vì vậy càng tiến gần tiêu điểm, ảnh chạy vọt đi càng nhanh dữ dội theo quy luật bình phương <code>v<sub>S'</sub> = [f / (d − f)]² · v<sub>S</sub> = k² · v<sub>S</sub></code> (và luôn chạy <i>cùng chiều không gian</i> với vật thật!).</p>`,
        solutionHtml: `<p><b>Bước 1 (Vị trí ảnh và số phóng đại ngang tại thời điểm <code>d = 30 cm</code>):</b></p><div class="math-block">d' = ${F('d·f', 'd − f')} = ${F('30 × 20', '30 − 20')} = 60 cm &nbsp;&nbsp;⇒&nbsp;&nbsp; |k| = ${F('d\'', 'd')} = ${F('60', '30')} = 2</div><p><b>Bước 2 (Đạo hàm theo thời gian phương trình thấu kính):</b> Vì tiêu cự <code>f</code> không đổi, lấy đạo hàm hai vế của <code>1/d(t) + 1/d'(t) = 1/f</code> theo thời gian <code>t</code>:</p><div class="math-block">−${F('1', 'd²')}·${F('dd', 'dt')} − ${F('1', 'd\'²')}·${F('dd\'', 'dt')} = 0 &nbsp;&nbsp;⇒&nbsp;&nbsp; ${F('dd\'', 'dt')} = −(${F('d\'', 'd')})²·${F('dd', 'dt')} = −k²·${F('dd', 'dt')}</div><p><i>(Ý nghĩa dấu trừ: khi vật tiến lại gần kính <code>dd/dt = −5.0 cm/s &lt; 0</code> thì <code>dd'/dt &gt; 0</code>, tức ảnh thật lùi ra xa kính — cùng chiều chuyển động trong không gian với vật!).</i></p><p><b>Bước 3 (Tính tốc độ tức thời của ảnh <code>S'</code>):</b></p><div class="math-block">v<sub>S'</sub> = |${F('dd\'', 'dt')}| = k²·v<sub>S</sub> = 2² × 5.0 = 4 × 5.0 = 20 cm/s</div>`,
        secondWayHtml: `<p><b>Cách 2 (Đạo hàm công thức Newton <code>x·x' = f²</code>):</b> Khoảng cách từ vật tới tiêu điểm vật <code>F</code> là <code>x = d − f = 30 − 20 = 10 cm</code>, và từ ảnh tới tiêu điểm ảnh <code>F'</code> là <code>x' = f² / x</code>. Đạo hàm: <code>dx'/dt = −(f² / x²)·(dx/dt) = −(20 / 10)²·(−5.0) = +20 cm/s</code>!</p>`,
        finalAnswerHtml: 'Tốc độ tức thời của ảnh tại thời điểm xét là <code>v<sub>S\'</sub> = 20 cm/s</code>.',
        answerCalcHtml: '<code>d\' = 60 cm ⇒ k² = (60/30)² = 4 ⇒ v<sub>S\'</sub> = 4 × 5.0 = 20 cm/s</code>.',
        answerVerifyHtml: 'Kiểm tra vi phân nhỏ: dịch vật vào <code>Δd = −0.10 cm</code> (tới <code>29.90 cm</code>) thì <code>d\' = 29.9×20/9.9 = 60.404 cm</code> (tăng thêm <code>Δd\' ≈ +0.40 cm = 4·|Δd|</code>, gấp đúng 4 lần!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy chết người của Bài 4: Nhân với |k| = 2 thay vì k² = 4!</div><p>Hơn 75% thí sinh nhầm với bài toán điểm sáng dao động <i>vuông góc</i> với trục chính (nơi <code>y' = k·y ⇒ v<sub>y'</sub> = k·v<sub>y</sub></code>) nên tính <code>2 × 5.0 = 10 cm/s</code>! Hãy đóng khung ghi nhớ: <b>Phóng đại ngang là <code>|k|</code>, phóng đại dọc trục là <code>k²</code></b>!</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 405: QUANG ĐIỆN EINSTEIN, NGUYÊN TỬ BOHR & HẠT NHÂN
       ====================================================================== */
    {
      id: 405,
      grade: 4,
      domain: 'wave',
      curriculumRank: 5,
      traditions: ['vn', 'intl'],
      topic: 'Dạng 5: Lượng Tử Ánh Sáng Einstein, Phổ Nguyên Tử Bohr, Phản Ứng Hạt Nhân & Tán Xạ Compton',
      shortTitle: 'Quang Điện Einstein, Nguyên Tử Bohr & Hạt Nhân',
      title: 'Khử Hằng Số Planck Từ Hai Điện Thế Hãm Quang Điện Tìm Giới Hạn Quang Điện',
      exam: 'Đề thi HSG Quốc gia VPhO & Thí nghiệm Nobel Robert Millikan (1916)',
      stars: 3,
      vizId: 'phys_405_modern',
      vizTitle: 'Đường Đặc Tuyến Điện Thế Hãm Quang Điện Einstein & Thang Mức Năng Lượng Bohr',
      vizGuideHtml: 'Thay đổi bước sóng chiếu sáng <code>λ</code> hoặc mức kích thích lượng tử <code>n</code> để quan sát điện thế hãm tuyến tính theo tần số và các vạch chuyển mức phát xạ phôtôn.',
      answerUnit: 'nm',
      answerTolerance: { value: 620, relTol: 0.005, absTol: 1 },
      answerPlaceholder: 'Nhập giới hạn quang điện λ₀ (nm)...',
      acceptedAnswers: ['620'],
      statementHtml: `<p>Trong thí nghiệm khảo sát hiện tượng quang điện ngoài với một tế bào quang điện có catốt kim loại đồng nhất: khi chiếu vào catốt bức xạ đơn sắc thứ nhất có bước sóng <code>λ₁ = 496 nm</code> thì hiệu điện thế hãm vừa đủ triệt tiêu dòng quang điện là <code>U<sub>h1</sub> = 0.50 V</code>; khi chiếu bức xạ đơn sắc thứ hai có bước sóng <code>λ₂ = 310 nm</code> thì hiệu điện thế hãm là <code>U<sub>h2</sub> = 2.00 V</code>.</p><p>Tính giới hạn quang điện <code>λ₀</code> (theo đơn vị nm) của kim loại làm catốt.</p>`,
      hints: [
        'Viết hệ thức Einstein cho cả hai lần chiếu sáng dưới dạng hiệu điện thế hãm: e·Uₕ₁ = h·c·(1/λ₁ − 1/λ₀) và e·Uₕ₂ = h·c·(1/λ₂ − 1/λ₀).',
        'Không cần nhớ hay làm tròn riêng lẻ h, c, e! Hãy chia vế theo vế hai phương trình để khử hoàn toàn tích hằng số h·c/e!',
        'Từ (1/310 − 1/λ₀) / (1/496 − 1/λ₀) = 2.00 / 0.50 = 4, giải phương trình bậc nhất đối với ẩn X = 1/λ₀!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Trên đồ thị <code>U<sub>h</sub></code> theo nghịch đảo bước sóng <code>1/λ</code> (tỉ lệ với tần số <code>f</code>), phương trình Einstein là một đường thẳng có hệ số góc vũ trụ <code>hc/e</code> và cắt trục hoành đúng tại <code>1/λ₀</code>! Biết tọa độ hai điểm trên đường thẳng sẽ xác định chính xác tuyệt đối giao điểm trục hoành mà không mắc bất kỳ sai số làm tròn hằng số vật lý nào.</p>`,
      solutions: [
        {
          tab: 'Cách 1: Tỉ số khử hằng số tự nhiên ★',
          title: 'Lập tỉ số hai phương trình Einstein giải chính xác tuyệt đối',
          bodyHtml: `<p><b>Bước 1 (Thiết lập hệ phương trình Einstein cho hai bức xạ):</b> Công thoát của kim loại là <code>A = hc / λ₀</code>, động năng ban đầu cực đại của quang êlectron bằng công cản của điện thế hãm <code>K<sub>0,max</sub> = e·U<sub>h</sub></code>:</p><div class="math-block">e·U<sub>h1</sub> = h·c·(${F('1', 'λ₁')} − ${F('1', 'λ₀')}), &nbsp;&nbsp;&nbsp; e·U<sub>h2</sub> = h·c·(${F('1', 'λ₂')} − ${F('1', 'λ₀')})</div><p><b>Bước 2 (Chia vế theo vế khử <code>hc / e</code>):</b> Vì <code>U<sub>h2</sub> / U<sub>h1</sub> = 2.00 / 0.50 = 4</code>:</p><div class="math-block">${F('1/λ₂ − 1/λ₀', '1/λ₁ − 1/λ₀')} = 4 &nbsp;&nbsp;⇔&nbsp;&nbsp; ${F('1', '310')} − ${F('1', 'λ₀')} = ${F('4', '496')} − ${F('4', 'λ₀')}</div><p><b>Bước 3 (Biến đổi phân số đẹp tìm <code>λ₀</code>):</b> Để ý <code>496 = 1.6 × 310 = (8/5) × 310</code> nên <code>4 / 496 = 2.5 / 310</code>:</p><div class="math-block">${F('3', 'λ₀')} = ${F('4', '496')} − ${F('1', '310')} = ${F('2.5 − 1', '310')} = ${F('1.5', '310')} &nbsp;&nbsp;⇒&nbsp;&nbsp; ${F('1', 'λ₀')} = ${F('0.5', '310')} = ${F('1', '620')} &nbsp;&nbsp;⇒&nbsp;&nbsp; λ₀ = 620 nm</div>`
        },
        {
          tab: 'Cách 2: Tìm luôn hằng số hc/e và công thoát A',
          title: 'Trừ hai phương trình Einstein như bài thực nghiệm Millikan',
          bodyHtml: `<p><b>Bước 1 (Trừ vế theo vế khử công thoát <code>A</code>):</b> <code>U<sub>h2</sub> − U<sub>h1</sub> = (hc/e)·(1/λ₂ − 1/λ₁) ⇒ 1.50 V = (hc/e)·(1/310 − 1/496) = (hc/e)·(0.6 / 496) ⇒ hc/e = 1.50 × 496 / 0.6 = 1240 V·nm</code> (khớp đúng giá trị chuẩn quốc tế <code>hc ≈ 1240 eV·nm</code>!).</p><p><b>Bước 2 (Suy ra công thoát và giới hạn quang điện):</b> <code>A = hc/λ₂ − eU<sub>h2</sub> = 1240/310 − 2.00 = 4.00 − 2.00 = 2.00 eV ⇒ λ₀ = 1240 / 2.00 = 620 nm</code> (kim loại kiềm Kali – Xêzi).</p>`
        }
      ],
      finalAnswerHtml: 'Giới hạn quang điện của kim loại làm catốt là <code>λ₀ = 620 nm</code>.',
      answerCalcHtml: '<code>3/λ₀ = 4/496 − 1/310 = 1.5/310 ⇒ λ₀ = 620 nm</code>.',
      answerVerifyHtml: 'Với <code>λ₀ = 620 nm</code> và <code>hc/e = 1240 V·nm</code>: tại <code>496 nm</code>, <code>U<sub>h1</sub> = 2.50 − 2.00 = 0.50 V</code>; tại <code>310 nm</code>, <code>U<sub>h2</sub> = 4.00 − 2.00 = 2.00 V</code> (khớp tuyệt đối!).',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Nếu thí sinh tự ý thay <code>h = 6.625×10⁻³⁴, c = 3×10⁸, e = 1.6×10⁻¹⁹</code> chỉ vào riêng phương trình thứ nhất sẽ ra <code>hc/e ≈ 1242.2 V·nm</code> làm kết quả bị lệch so với hệ hai phương trình tự洽! Khi đề đã cho đủ hai điểm thực nghiệm trên đường thẳng, luôn phải giải từ chính hai điểm đó.</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Robert Millikan đã dành suốt 10 năm thực hiện phép đo hai biến <code>(1/λ, U<sub>h</sub>)</code> này với ý định ban đầu là... bác bỏ thuyết phôtôn của Einstein, nhưng cuối cùng chính độ thẳng tuyệt đối của đường <code>U<sub>h</sub>(f)</code> đã mang lại Giải Nobel cho cả Einstein (1921) lẫn Millikan (1923)!</p>`,

      exam2: {
        title: 'Kích Thích Đám Khí Nguyên Tử Hydro & Quy Tắc Tổ Hợp Phổ Phát Xạ Bohr',
        exam: 'Đề thi Quốc gia & Tuyển chọn APhO / VPhO',
        twistSummary: 'Phân biệt số vạch phổ tối đa phát ra bởi một ĐÁM KHÍ nguyên tử Hydro n(n − 1)/2 so với số phôtôn tối đa phát ra bởi MỘT nguyên tử Hydro cô lập (n − 1)!',
        answerUnit: 'vạch',
        answerPlaceholder: 'Nhập số vạch quang phổ khác nhau tối đa...',
        acceptedAnswers: ['6'],
        statementHtml: `<p>Theo tiên đề lượng tử của Niels Bohr, năng lượng các trạng thái dừng của nguyên tử Hydro được xác định bởi công thức <code>E<sub>n</sub> = −13.6 / n² (eV)</code> với <code>n = 1, 2, 3, ...</code>. Một <b>đám khí nguyên tử Hydro</b> loãng đang ở trạng thái cơ bản (<code>n = 1</code>) được chiếu bằng chùm bức xạ đơn sắc có năng lượng mỗi phôtôn đúng bằng <code>ε = 12.75 eV</code>.</p><p>Hỏi sau khi hấp thụ kích thích, đám khí Hydro này có thể phát xạ tối đa bao nhiêu <b>vạch quang phổ</b> có bước sóng khác nhau?</p>`,
        hints: [
          'Tính năng lượng của mức dừng kích thích Eₙ = E₁ + ε = −13.6 + 12.75 (eV), rồi giải Eₙ = −13.6 / n² tìm số lượng tử quỹ đạo n!',
          'Đề bài xét một ĐÁM KHÍ gồm hàng tỷ nguyên tử Hydro ở mức n: mỗi nguyên tử có thể nhảy trực tiếp hoặc nhảy qua các bậc trung gian bất kỳ từ mức cao xuống mức thấp.',
          'Mỗi vạch quang phổ ứng với một cặp hai mức năng lượng khác nhau được chọn ra từ n mức {1, 2, ..., n}: số vạch tối đa là tổ hợp chập 2 của n!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Tiên đề hấp thụ cộng hưởng của Bohr đòi hỏi <code>ε</code> phải khớp chính xác hiệu hai mức dừng <code>E<sub>n</sub> − E₁</code> thì nguyên tử mới hấp thụ được (ở đây <code>12.75 eV</code> khớp khít mức <code>n = 4</code>, quỹ đạo <code>N</code>!). Từ mức <code>n = 4</code>, hàng tỷ nguyên tử trong đám khí phân nhánh qua mọi lộ trình chuyển mức có thể, sinh ra đầy đủ <code>C(4, 2) = 6</code> vạch phổ.</p>`,
        solutionHtml: `<p><b>Bước 1 (Xác định trạng thái dừng kích thích <code>n</code>):</b> Ở trạng thái cơ bản (<code>n = 1</code>), năng lượng nguyên tử là <code>E₁ = −13.6 eV</code>. Khi hấp thụ phôtôn <code>ε = 12.75 eV</code>, nguyên tử chuyển lên trạng thái dừng có năng lượng:</p><div class="math-block">E<sub>n</sub> = E₁ + ε = −13.6 + 12.75 = −0.85 eV</div><div class="math-block">−${F('13.6', 'n²')} = −0.85 &nbsp;&nbsp;⇒&nbsp;&nbsp; n² = ${F('13.6', '0.85')} = 16 &nbsp;&nbsp;⇒&nbsp;&nbsp; n = 4 &nbsp;(quỹ đạo dừng N)</div><p><b>Bước 2 (Đếm số vạch quang phổ phát xạ tối đa của đám khí):</b> Mỗi vạch quang phổ tương ứng duy nhất với một chuyển dời lượng tử từ mức cao <code>j</code> về mức thấp <code>i</code> (<code>1 ≤ i &lt; j ≤ 4</code>). Số vạch tối đa phát ra bởi đám khí bằng số cách chọn 2 mức từ 4 mức dừng:</p><div class="math-block">N<sub>max</sub> = ${F('n·(n − 1)', '2')} = ${F('4 × 3', '2')} = 6 vạch</div><p><i>(Gồm: 3 vạch tử ngoại dãy Lyman <code>4→1, 3→1, 2→1</code>; 2 vạch khả kiến dãy Balmer <code>4→2</code> lam và <code>3→2</code> đỏ; 1 vạch hồng ngoại dãy Paschen <code>4→3</code>).</i></p>`,
        secondWayHtml: `<p><b>Cách 2 (Cộng trực tiếp theo mức xuất phát):</b> Từ mức 4 nhảy xuống được <code>3</code> vạch (<code>4→3, 4→2, 4→1</code>); các nguyên tử rơi xuống mức 3 nhảy tiếp được <code>2</code> vạch mới (<code>3→2, 3→1</code>); các nguyên tử rơi xuống mức 2 nhảy nốt <code>1</code> vạch mới (<code>2→1</code>). Tổng cộng: <code>3 + 2 + 1 = 6</code> vạch!</p>`,
        finalAnswerHtml: 'Đám khí Hydro có thể phát ra tối đa <code>6</code> vạch quang phổ khác nhau.',
        answerCalcHtml: '<code>n = √(13.6 / 0.85) = 4 ⇒ N<sub>max</sub> = 4×3 / 2 = 6</code> vạch.',
        answerVerifyHtml: 'Không có hai chuyển dời nào trong 6 cặp của phổ Hydro trùng năng lượng nhau vì hiệu <code>1/i² − 1/j²</code> đôi một phân biệt với <code>1 ≤ i &lt; j ≤ 4</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy đọc đề số 1 của Bài 2: "Một nguyên tử cô lập" khác hẳn "Một đám khí nguyên tử"!</div><p>Nếu đề hỏi <b>một nguyên tử Hydro đơn lẻ</b> đang ở <code>n = 4</code> phát ra tối đa bao nhiêu phôtôn trong một lần về cơ bản, đáp số chỉ là <code>n − 1 = 3</code> phôtôn (theo bậc thang <code>4 → 3 → 2 → 1</code>)! Còn với <b>một đám khí nguyên tử</b>, đáp số là <code>n(n − 1)/2 = 6</code> vạch.</p>`
      },

      exam3: {
        title: 'Động Lực Học Phản Ứng Hạt Nhân Thu Năng Lượng Rutherford α + ¹⁴N',
        exam: 'Đề thi HSG Quốc gia VPhO & Kỷ niệm Phản ứng Hạt nhân nhân tạo đầu tiên (1919)',
        twistSummary: 'Phối hợp tam giác vuông vectơ động lượng hạt nhân (p² = 2mK) với phương trình bảo toàn năng lượng toàn phần có hiệu ứng thu năng lượng Q = −ΔE < 0.',
        answerUnit: 'MeV',
        answerTolerance: { value: 3.2, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập động năng Kₚ của hạt prôtôn (MeV)...',
        acceptedAnswers: ['3.2', '16/5'],
        statementHtml: `<p>Dùng chùm hạt α (${NUC(4, 2, 'He')}) có động năng <code>K<sub>α</sub> = 6.00 MeV</code> bắn vào bia chứa các hạt nhân Nitơ ${NUC(14, 7, 'N')} đang đứng yên, gây ra phản ứng hạt nhân lịch sử của Rutherford: ${NUC(4, 2, 'He')} + ${NUC(14, 7, 'N')} ⟶ ${NUC(1, 1, 'H')} + ${NUC(17, 8, 'O')}. Biết phản ứng này <b>thu năng lượng</b> một lượng <code>ΔE = 1.20 MeV</code>, và hạt prôtôn (${NUC(1, 1, 'H')}) sinh ra bay theo phương <b>vuông góc</b> với phương chuyển động của hạt α bay tới. Lấy khối lượng các hạt nhân xấp xỉ bằng số khối của chúng tính theo đơn vị <code>u</code> (<code>m<sub>α</sub> = 4 u</code>, <code>m<sub>N</sub> = 14 u</code>, <code>m<sub>p</sub> = 1 u</code>, <code>m<sub>O</sub> = 17 u</code>).</p><p>Tính động năng <code>K<sub>p</sub></code> (theo đơn vị MeV) của hạt prôtôn bay ra.</p>`,
        hints: [
          'Phản ứng THU năng lượng ΔE = 1.20 MeV nghĩa là tổng động năng sau phản ứng nhỏ hơn động năng trước phản ứng: Kₚ + K(O) = K(α) − ΔE = 6.00 − 1.20 = 4.80 MeV!',
          'Bảo toàn vectơ động lượng: p⃗(α) = p⃗ₚ + p⃗(O) ⇒ p⃗(O) = p⃗(α) − p⃗ₚ. Vì p⃗ₚ ⊥ p⃗(α) nên theo định lý Pythagore: p(O)² = p(α)² + pₚ²!',
          'Dùng hệ thức liên hệ p² = 2·m·K để chuyển phương trình động lượng sang 17·K(O) = 4·K(α) + 1·Kₚ rồi thế K(O) = 4.80 − Kₚ để giải tìm Kₚ.'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Trong cơ học hạt nhân phi tương đối tính (<code>K ≪ mc²</code>, ở đây <code>6 MeV ≪ 3700 MeV</code>), cầu nối vàng giữa động lượng và động năng là bình phương động lượng <code>p² = 2mK</code>. Nhờ góc bay vuông góc <code>90°</code>, tích vô hướng bằng <code>0</code> giúp giải bài toán hai chiều chỉ bằng hai phương trình bậc nhất đối với <code>K<sub>p</sub></code> và <code>K<sub>O</sub></code>!</p>`,
        solutionHtml: `<p><b>Bước 1 (Định luật bảo toàn năng lượng toàn phần cho phản ứng thu năng lượng):</b> Vì hạt nhân bia Nitơ đứng yên và phản ứng thu năng lượng <code>ΔE = 1.20 MeV</code>:</p><div class="math-block">K<sub>p</sub> + K<sub>O</sub> = K<sub>α</sub> − ΔE = 6.00 − 1.20 = 4.80 MeV &nbsp;&nbsp;⇒&nbsp;&nbsp; K<sub>O</sub> = 4.80 − K<sub>p</sub></div><p><b>Bước 2 (Định luật bảo toàn động lượng &amp; hệ thức <code>p² = 2mK</code>):</b> Từ <code>p⃗<sub>α</sub> = p⃗<sub>p</sub> + p⃗<sub>O</sub></code> với <code>p⃗<sub>p</sub> ⊥ p⃗<sub>α</sub></code>, tam giác vectơ động lượng vuông tại đỉnh ghép giữa <code>p⃗<sub>α</sub></code> và <code>p⃗<sub>p</sub></code> nên cạnh huyền là <code>p<sub>O</sub></code>:</p><div class="math-block">p<sub>O</sub>² = p<sub>α</sub>² + p<sub>p</sub>² &nbsp;&nbsp;⇔&nbsp;&nbsp; 2m<sub>O</sub>K<sub>O</sub> = 2m<sub>α</sub>K<sub>α</sub> + 2m<sub>p</sub>K<sub>p</sub></div><p>Thay tỉ lệ khối lượng theo số khối (<code>m<sub>O</sub> = 17, m<sub>α</sub> = 4, m<sub>p</sub> = 1</code>):</p><div class="math-block">17·K<sub>O</sub> = 4·K<sub>α</sub> + 1·K<sub>p</sub></div><p><b>Bước 3 (Giải hệ bậc nhất tìm <code>K<sub>p</sub></code>):</b> Thế <code>K<sub>O</sub> = 4.80 − K<sub>p</sub></code> và <code>K<sub>α</sub> = 6.00 MeV</code>:</p><div class="math-block">17·(4.80 − K<sub>p</sub>) = 4 × 6.00 + K<sub>p</sub> &nbsp;&nbsp;⇒&nbsp;&nbsp; 81.6 − 17K<sub>p</sub> = 24.0 + K<sub>p</sub></div><div class="math-block">18·K<sub>p</sub> = 57.6 &nbsp;&nbsp;⇒&nbsp;&nbsp; K<sub>p</sub> = ${F('57.6', '18')} = 3.20 MeV</div>`,
        secondWayHtml: `<p><b>Cách 2 (Rút công thức chữ tổng quát kiểm tra thứ nguyên):</b> Từ <code>m<sub>O</sub>(K<sub>α</sub> − ΔE − K<sub>p</sub>) = m<sub>α</sub>K<sub>α</sub> + m<sub>p</sub>K<sub>p</sub></code> suy ra <code>K<sub>p</sub> = [(m<sub>O</sub> − m<sub>α</sub>)K<sub>α</sub> − m<sub>O</sub>ΔE] / (m<sub>O</sub> + m<sub>p</sub>) = [13×6.00 − 17×1.20] / 18 = (78.0 − 20.4) / 18 = 3.20 MeV</code>.</p>`,
        finalAnswerHtml: 'Động năng của hạt prôtôn bay ra là <code>K<sub>p</sub> = 3.2 MeV</code> (hạt nhân Ôxi nhận <code>K<sub>O</sub> = 1.6 MeV</code>).',
        answerCalcHtml: '<code>18·K<sub>p</sub> = 13×6.00 − 17×1.20 = 57.6 ⇒ K<sub>p</sub> = 3.2 MeV</code>.',
        answerVerifyHtml: 'Kiểm tra Pythagore động lượng: <code>17·K<sub>O</sub> = 17 × 1.60 = 27.2</code> và <code>4·K<sub>α</sub> + 1·K<sub>p</sub> = 24.0 + 3.2 = 27.2</code> (khớp 100%); tổng động năng <code>3.2 + 1.6 = 4.8 MeV = 6.0 − 1.2 MeV</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Hai bẫy lớn của Bài 3: Sai cạnh huyền tam giác động lượng và sai dấu thu năng lượng</div><p>(1) Viết nhầm <code>p<sub>α</sub>² = p<sub>p</sub>² + p<sub>O</sub>²</code> (tưởng <code>p⃗<sub>p</sub> ⊥ p⃗<sub>O</sub></code>, trong khi đề cho <code>p⃗<sub>p</sub> ⊥ p⃗<sub>α</sub></code> nên cạnh huyền phải là <code>p<sub>O</sub> = |p⃗<sub>α</sub> − p⃗<sub>p</sub>|</code>!); (2) Cộng nhầm <code>+1.20 MeV</code> thay vì trừ <code>−1.20 MeV</code> cho phản ứng thu năng lượng.</p>`
      },

      exam4: {
        title: 'Bờ Tán Xạ Ngược Compton Tương Đối Tính & Động Năng Cực Đại Êlectron Giật Lùi',
        exam: 'International Physics Olympiad (IPhO) & HSG Quốc gia VPhO',
        twistSummary: 'Khi phôtôn tia gamma có năng lượng ngang bằng năng lượng nghỉ của êlectron (510 keV), động học cổ điển sụp đổ hoàn toàn — phải dùng công thức tán xạ lượng tử tương đối tính Compton tại góc quặt ngược 180°!',
        answerUnit: 'keV',
        answerTolerance: { value: 340, relTol: 0.005, absTol: 1 },
        answerPlaceholder: 'Nhập động năng cực đại Kₑ,ₘₐₓ của êlectron (keV)...',
        acceptedAnswers: ['340'],
        statementHtml: `<p>Một phôtôn tia gamma có năng lượng ban đầu <code>ε₀ = 510 keV</code> bay tới tán xạ Compton lên một êlectron tự do đang đứng yên. Lấy năng lượng nghỉ của êlectron là <code>m<sub>e</sub>c² = 510 keV</code>. Khi góc tán xạ của phôtôn thay đổi, động năng giật lùi mà êlectron nhận được đạt giá trị cực đại <code>K<sub>e,max</sub></code> trong trường hợp va chạm trực diện (phôtôn bị tán xạ bật ngược lại góc <code>θ = 180°</code>).</p><p>Tính động năng cực đại <code>K<sub>e,max</sub></code> (theo đơn vị keV) mà êlectron nhận được.</p>`,
        hints: [
          'Áp dụng hệ thức độ tăng bước sóng Compton: λ\' − λ₀ = [h / (mₑ·c)] · (1 − cos θ). Chia hai vế cho h·c để chuyển sang dạng nghịch đảo năng lượng cực gọn: 1/ε\' − 1/ε₀ = (1 − cos θ) / (mₑ·c²)!',
          'Tại tán xạ bật ngược θ = 180°, ta có cos(180°) = −1 nên (1 − cos 180°) = 2.',
          'Tính năng lượng phôtôn tán xạ ε\' rồi dùng bảo toàn năng lượng tương đối tính Kₑ,ₘₐₓ = ε₀ − ε\'!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Vì sao êlectron tự do không thể hấp thụ toàn bộ phôtôn để nhận hết <code>510 keV</code>? Vì nếu không còn phôtôn tán xạ, bảo toàn năng lượng đòi hỏi <code>E<sub>e</sub> = ε₀ + m<sub>e</sub>c²</code> trong khi bảo toàn động lượng đòi hỏi <code>p<sub>e</sub>c = ε₀</code>, dẫn tới <code>E<sub>e</sub>² − (p<sub>e</sub>c)² = m<sub>e</sub>²c⁴ + 2ε₀m<sub>e</sub>c² ≠ m<sub>e</sub>²c⁴</code> (vi phạm bất biến tương đối tính Einstein)! Do đó phôtôn bắt buộc phải bật ngược lại mang đi ít nhất <code>170 keV</code>, tạo nên <b>"Bờ Compton" (Compton edge)</b> sắc nét ở <code>340 keV</code> trong mọi đầu dò bức xạ hạt nhân!</p>`,
        solutionHtml: `<p><b>Bước 1 (Dạng năng lượng của phương trình tán xạ Compton tương đối tính):</b> Từ công thức độ dịch bước sóng Compton <code>λ' − λ₀ = [h/(m<sub>e</sub>c)]·(1 − cos θ)</code> và <code>λ = hc/ε</code>, chia hai vế cho <code>hc</code> ta thu được hệ thức năng lượng:</p><div class="math-block">${F('1', 'ε\'')} − ${F('1', 'ε₀')} = ${F('1 − cos θ', 'm<sub>e</sub>c²')}</div><p><b>Bước 2 (Xét tán xạ ngược đối đầu <code>θ = 180°</code>):</b> Khi <code>θ = 180°</code> thì <code>1 − cos 180° = 1 − (−1) = 2</code> đạt cực đại, làm <code>ε'</code> đạt cực tiểu. Thay <code>ε₀ = 510 keV</code> và <code>m<sub>e</sub>c² = 510 keV</code>:</p><div class="math-block">${F('1', 'ε\'')} = ${F('1', '510')} + ${F('2', '510')} = ${F('3', '510')} = ${F('1', '170')} &nbsp;&nbsp;⇒&nbsp;&nbsp; ε' = 170 keV</div><p><b>Bước 3 (Bảo toàn năng lượng toàn phần tìm <code>K<sub>e,max</sub></code>):</b></p><div class="math-block">K<sub>e,max</sub> = ε₀ − ε' = 510 − 170 = 340 keV</div>`,
        secondWayHtml: `<p><b>Cách 2 (Giải trực tiếp từ hệ phương trình tương đối tính Einstein 1 chiều không cần nhớ công thức Compton):</b> Gọi <code>E<sub>e</sub> = K<sub>e</sub> + m<sub>e</sub>c²</code> là năng lượng toàn phần của êlectron sau va chạm. Bảo toàn năng lượng: <code>ε₀ + m<sub>e</sub>c² = ε' + E<sub>e</sub></code>; bảo toàn động lượng 1 chiều (phôtôn bật ngược chiều): <code>ε₀/c = −ε'/c + p<sub>e</sub> ⇒ p<sub>e</sub>c = ε₀ + ε'</code>. Thay vào hệ thức Einstein <code>E<sub>e</sub>² − (p<sub>e</sub>c)² = (m<sub>e</sub>c²)²</code> với <code>ε₀ = m<sub>e</sub>c² = 510</code>: <code>(1020 − ε')² − (510 + ε')² = 510² ⇒ (510 − 2ε')(1530) = 510² ⇒ 3(510 − 2ε') = 510 ⇒ 510 − 2ε' = 170 ⇒ ε' = 170 keV ⇒ K<sub>e,max</sub> = 340 keV</code>!</p>`,
        finalAnswerHtml: 'Động năng cực đại mà êlectron giật lùi nhận được là <code>K<sub>e,max</sub> = 340 keV</code>.',
        answerCalcHtml: '<code>ε\' = 510 / (1 + 2×510/510) = 170 keV ⇒ K<sub>e,max</sub> = 510 − 170 = 340 keV</code>.',
        answerVerifyHtml: 'Kiểm tra hệ thức tương đối tính của êlectron: <code>E<sub>e</sub> = 340 + 510 = 850 keV</code>, <code>p<sub>e</sub>c = 510 + 170 = 680 keV</code> ⇒ <code>√(850² − 680²) = 170×√(5² − 4²) = 170×3 = 510 keV = m<sub>e</sub>c²</code> (tam giác Pythagore tương đối tính <code>3–4–5</code> tuyệt mỹ!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Hai bẫy lớn của Bài 4: Tưởng hấp thụ hết 510 keV hoặc dùng động năng phi tương đối tính p²/(2mₑ)!</div><p>Ở động năng <code>340 keV</code>, vận tốc êlectron đã đạt tới <code>v = (p<sub>e</sub>c / E<sub>e</sub>)c = (4/5)c = 0.80c</code>! Nếu dùng cơ học cổ điển <code>K = p²/(2m<sub>e</sub>)</code> sẽ ra kết quả sai hoàn toàn so với cơ học tương đối tính.</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 406: PHÂN TÍCH THỨ NGUYÊN BUCKINGHAM Π & HỒI QUY IPhO
       ====================================================================== */
    {
      id: 406,
      grade: 4,
      domain: 'exp',
      curriculumRank: 6,
      traditions: ['intl', 'uk_eu'],
      topic: 'Dạng 6: Định Lý Thứ Nguyên Buckingham Π, Sóng Xung Kích – Mao Dẫn & Hồi Quy Thực Nghiệm IPhO',
      shortTitle: 'Phân Tích Thứ Nguyên Buckingham Π & Hồi Quy IPhO',
      title: 'Định Lý Buckingham Π & Quy Luật Cầu Lửa Sóng Xung Kích G.I. Taylor',
      exam: 'Tuyển tập IPhO / BPhO & Bài toán lịch sử G.I. Taylor (1950)',
      stars: 4,
      vizId: 'phys_406_iphoexp',
      vizTitle: 'Quy Luật Đồng Dạng Thứ Nguyên Log–Log & Tuyến Tính Hóa Dữ Liệu Thực Nghiệm IPhO',
      vizGuideHtml: 'Kéo thanh trượt năng lượng hoặc quan sát mặt phẳng tuyến tính hóa <code>ln(Y) – ln(X)</code> để trích xuất các số mũ vật lý từ hệ số góc hồi quy thực nghiệm.',
      answerUnit: 'cm',
      answerTolerance: { value: 120, relTol: 0.005, absTol: 0.5 },
      answerPlaceholder: 'Nhập bán kính cầu lửa R₂ (cm)...',
      acceptedAnswers: ['120'],
      statementHtml: `<p>Theo mô hình sóng xung kích cầu nổi tiếng của nhà vật lý G.I. Taylor, bán kính <code>R</code> của mặt cầu lửa tại thời điểm <code>t</code> sau một vụ nổ điểm giải phóng năng lượng tức thời <code>E</code> trong môi trường khí có khối lượng riêng ban đầu <code>ρ₀</code> (trong giai đoạn sóng xung kích rất mạnh nên áp suất khí quyển ban đầu không ảnh hưởng) tuân theo quy luật lũy thừa <code>R = C · E<sup>α</sup> · ρ₀<sup>β</sup> · t<sup>γ</sup></code>, trong đó <code>C</code> là hằng số không thứ nguyên. Trong một thí nghiệm phóng điện xung kích chuẩn trong buồng khí có mật độ <code>ρ₀</code>, tại thời điểm <code>t₁ = 1.0 ms</code> sau khi nổ người ta chụp ảnh tốc độ cao đo được bán kính cầu lửa là <code>R₁ = 10 cm</code>. Sau đó, giữ nguyên mật độ khí <code>ρ₀</code> trong buồng nhưng nâng năng lượng nổ lên gấp <code>243</code> lần (<code>E₂ = 243·E₁</code>).</p><p>Tính bán kính <code>R₂</code> (theo đơn vị cm) của mặt cầu lửa ở thí nghiệm thứ hai tại thời điểm <code>t₂ = 32.0 ms</code>.</p>`,
      hints: [
        'Viết thứ nguyên của cả 4 đại lượng theo 3 thứ nguyên cơ bản Khối lượng (M), Chiều dài (L) và Thời gian (T): [R] = L, [E] = M·L²·T⁻², [ρ₀] = M·L⁻³, [t] = T.',
        'Đồng nhất số mũ của M, L, T ở hai vế của L¹ = (M·L²·T⁻²)<sup>α</sup> · (M·L⁻³)<sup>β</sup> · Tᵞ để giải hệ 3 phương trình tìm bộ số mũ (α, β, γ)!',
        'Từ α = 1/5 và γ = 2/5, lập tỉ số đồng dạng R₂ / R₁ = (E₂ / E₁)¹ᐟ⁵ · (t₂ / t₁)²ᐟ⁵ với 243 = 3⁵ và 32 = 2⁵!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Năm 1950, chỉ từ vài bức ảnh chụp quả cầu lửa vụ thử hạt nhân Trinity đăng trên tạp chí đại chúng kèm mốc thời gian <code>t</code> và thước tỉ lệ <code>R</code>, nhà cơ học người Anh G.I. Taylor đã dùng đúng tổ hợp không thứ nguyên duy nhất <code>R = C(Et²/ρ₀)<sup>1/5</sup></code> để tính ra năng lượng tuyệt mật của quả bom chính xác tới 98%! Đó là minh chứng vĩ đại nhất cho sức mạnh của <b>Định lý Buckingham Π</b>.</p>`,
      solutions: [
        {
          tab: 'Cách 1: Định lý thứ nguyên Buckingham Π ★',
          title: 'Giải hệ phương trình thứ nguyên [M, L, T] và áp dụng phép tỉ lệ',
          bodyHtml: `<p><b>Bước 1 (Phân tích thứ nguyên của các biến vật lý):</b> Trong hệ thứ nguyên cơ bản <code>(M, L, T)</code>:</p><div class="math-block">[R] = L, &nbsp;&nbsp; [E] = [m·v²] = M·L²·T⁻², &nbsp;&nbsp; [ρ₀] = M·L⁻³, &nbsp;&nbsp; [t] = T</div><p>Thay vào biểu thức <code>R = C · E<sup>α</sup> · ρ₀<sup>β</sup> · t<sup>γ</sup></code> (với <code>[C] = 1</code>):</p><div class="math-block">M⁰·L¹·T⁰ = M<sup>α + β</sup> · L<sup>2α − 3β</sup> · T<sup>−2α + γ</sup></div><p><b>Bước 2 (Giải hệ cân bằng số mũ thứ nguyên):</b></p><ul><li>Theo <code>M</code>: <code>α + β = 0 ⇒ β = −α</code>;</li><li>Theo <code>L</code>: <code>2α − 3β = 1 ⇒ 2α − 3(−α) = 5α = 1 ⇒ α = 1/5</code> và <code>β = −1/5</code>;</li><li>Theo <code>T</code>: <code>−2α + γ = 0 ⇒ γ = 2α = 2/5</code>.</li></ul><p>Vậy quy luật vật lý chính xác là <code>R = C·(E·t² / ρ₀)<sup>1/5</sup></code>.</p><p><b>Bước 3 (Áp dụng phép biến đổi đồng dạng với <code>ρ₀</code> giữ nguyên):</b> Vì <code>243 = 3⁵</code> và <code>32 = 2⁵</code>:</p><div class="math-block">${F('R₂', 'R₁')} = (${F('E₂', 'E₁')})<sup>1/5</sup> · (${F('t₂', 't₁')})<sup>2/5</sup> = (243)<sup>1/5</sup> × (32)<sup>2/5</sup> = 3 × 2² = 3 × 4 = 12</div><div class="math-block">R₂ = 12 × R₁ = 12 × 10 = 120 cm</div>`
        },
        {
          tab: 'Cách 2: Ước lượng động năng khối khí bị quét',
          title: 'Suy diễn trực tiếp từ bản chất cơ học của mặt sóng xung kích',
          bodyHtml: `<p><b>Bước 1 (Góc nhìn vật lý Savchenko):</b> Sóng xung kích quét toàn bộ khối khí trong hình cầu thể tích <code>V ~ R³</code> có khối lượng <code>M<sub>khí</sub> ~ ρ₀R³</code> chuyển động bung ra với tốc độ cỡ <code>v ~ R/t</code>.</p><p><b>Bước 2 (Bảo toàn năng lượng vụ nổ):</b> Toàn bộ năng lượng nổ tập trung vào khối khí bị quét: <code>E ~ M<sub>khí</sub>·v² ~ (ρ₀R³)·(R/t)² = ρ₀R⁵/t² ⇒ R⁵ ~ E·t²/ρ₀ ⇒ R ∝ E<sup>1/5</sup>·t<sup>2/5</sup></code> ⇒ <code>R₂ = 10 × 243<sup>0.2</sup> × 32<sup>0.4</sup> = 120 cm</code>!</p>`
        }
      ],
      finalAnswerHtml: 'Bán kính của mặt cầu lửa ở thí nghiệm thứ hai là <code>R₂ = 120 cm</code>.',
      answerCalcHtml: '<code>α = 1/5, γ = 2/5 ⇒ R₂ = 10 × 243<sup>1/5</sup> × 32<sup>2/5</sup> = 10 × 3 × 4 = 120 cm</code>.',
      answerVerifyHtml: 'Kiểm tra lại thứ nguyên của <code>E·t²/ρ₀</code>: <code>(M·L²·T⁻²)·T² / (M·L⁻³) = L⁵</code> ⇒ căn bậc 5 cho đúng thứ nguyên chiều dài <code>L</code>!',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thứ nguyên thường gặp</div><p>Hai lỗi phổ biến: (1) Viết sai thứ nguyên năng lượng <code>[E] = M·L·T⁻²</code> (nhầm năng lượng với lực <code>F</code>!) hoặc viết sai khối lượng riêng thành <code>M·L⁻²</code>; (2) Đảo nhầm số mũ của <code>E</code> và <code>t</code> làm tính ra <code>3² × 2¹ = 18 ⇒ 180 cm</code>.</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong thực nghiệm thiên văn vật lý, chính quy luật <code>R ∝ t<sup>2/5</sup></code> (giai đoạn Sedov–Taylor) vẫn đang được kính viễn vọng tia X Chandra dùng để xác định tuổi và năng lượng của các tàn dư siêu tân tinh (Supernova Remnants) cách Trái Đất hàng nghìn năm ánh sáng!</p>`,

      exam2: {
        title: 'Phân Tích Thứ Nguyên Tán Sắc Sóng Mao Dẫn Bề Mặt Chất Lỏng',
        exam: 'International Physics Olympiad (IPhO) & USAPhO / BPhO',
        twistSummary: 'Khác với sóng trọng trường ngoài đại dương (sóng dài chạy nhanh hơn), sóng gợn mao dẫn do sức căng bề mặt σ chi phối có tốc độ pha TĂNG lên khi bước sóng giảm theo quy luật nghịch đảo căn bậc hai!',
        answerUnit: 'lần',
        answerTolerance: { value: 3, relTol: 0.005, absTol: 0.01 },
        answerPlaceholder: 'Nhập số lần tăng lên của tốc độ pha vₚ...',
        acceptedAnswers: ['3', '3.0'],
        statementHtml: `<p>Trên mặt thoáng của một lớp chất lỏng sâu có khối lượng riêng <code>ρ</code> (đơn vị <code>kg/m³</code>) và hệ số căng bề mặt <code>σ</code> (đơn vị <code>N/m</code>, định nghĩa bằng lực căng trên một đơn vị chiều dài đường giới hạn), các sóng gợn mao dẫn có bước sóng rất ngắn lan truyền với tần số góc <code>ω</code> chỉ phụ thuộc vào <code>σ</code>, <code>ρ</code> và số sóng góc <code>k = 2π/λ</code> (đơn vị <code>m⁻¹</code>) theo dạng <code>ω = C·σ<sup>a</sup>·ρ<sup>b</sup>·k<sup>c</sup></code> (với <code>C</code> là hằng số không thứ nguyên; trọng trường <code>g</code> không ảnh hưởng ở vùng bước sóng rất ngắn).</p><p>Hỏi trên cùng một chất lỏng đó, nếu giảm bước sóng <code>λ</code> đi <code>9</code> lần thì tốc độ truyền pha <code>v<sub>p</sub> = ω / k</code> của sóng mao dẫn tăng lên gấp bao nhiêu lần?</p>`,
        hints: [
          'Cẩn thận nhất ở thứ nguyên của hệ số căng bề mặt σ (đơn vị N/m = Lực / Chiều dài): [σ] = (M·L·T⁻²) / L = M·T⁻² (KHÔNG có L trong thứ nguyên của σ!).',
          'Viết phương trình thứ nguyên cho [ω] = T⁻¹ theo [σ] = M·T⁻², [ρ] = M·L⁻³ và [k] = L⁻¹ để giải tìm bộ số mũ (a, b, c).',
          'Từ ω ∝ k³ᐟ² suy ra tốc độ pha vₚ = ω / k ∝ k¹ᐟ² ∝ λ⁻¹ᐟ²!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Sóng nước là hệ tán sắc (tốc độ phụ thuộc bước sóng): sóng thần đại dương là sóng trọng trường <code>ω = √(gk) ⇒ v<sub>p</sub> = √(g/k) ∝ √λ</code> (bước sóng càng dài chạy càng nhanh); còn sóng gợn lăn tăn vài milimét do giọt mưa rơi là sóng mao dẫn <code>ω = √(σk³/ρ) ⇒ v<sub>p</sub> = √(σk/ρ) ∝ 1/√λ</code> (bước sóng càng ngắn càng chạy nhanh — gọi là tán sắc dị thường)!</p>`,
        solutionHtml: `<p><b>Bước 1 (Xác định thứ nguyên chuẩn của từng đại lượng):</b></p><div class="math-block">[ω] = T⁻¹, &nbsp;&nbsp; [σ] = ${F('[F]', '[L]')} = ${F('M·L·T⁻²', 'L')} = M·T⁻², &nbsp;&nbsp; [ρ] = M·L⁻³, &nbsp;&nbsp; [k] = L⁻¹</div><p><b>Bước 2 (Giải hệ cân bằng thứ nguyên cho <code>ω = C·σ<sup>a</sup>·ρ<sup>b</sup>·k<sup>c</sup></code>):</b></p><div class="math-block">M⁰·L⁰·T⁻¹ = M<sup>a + b</sup> · L<sup>−3b − c</sup> · T<sup>−2a</sup></div><ul><li>Theo <code>T</code>: <code>−2a = −1 ⇒ a = 1/2</code>;</li><li>Theo <code>M</code>: <code>a + b = 0 ⇒ b = −1/2</code>;</li><li>Theo <code>L</code>: <code>−3b − c = 0 ⇒ c = −3b = 3/2</code>.</li></ul><p>Vậy hệ thức tán sắc sóng mao dẫn là <code>ω = C·√(σ·k³ / ρ)</code> (trong thủy động lực học chính xác <code>C = 1</code>).</p><p><b>Bước 3 (Suy ra quy luật tỉ lệ của tốc độ pha <code>v<sub>p</sub></code>):</b></p><div class="math-block">v<sub>p</sub> = ${F('ω', 'k')} = C·√(${F('σ·k', 'ρ')}) = C·√(${F('2π·σ', 'ρ·λ')}) &nbsp;&nbsp;⇒&nbsp;&nbsp; v<sub>p</sub> ∝ ${F('1', '√λ')}</div><p>Khi bước sóng <code>λ</code> giảm đi <code>9</code> lần (<code>λ₂ = λ₁ / 9</code>), tốc độ truyền pha tăng lên:</p><div class="math-block">${F('v<sub>p2</sub>', 'v<sub>p1</sub>')} = √(${F('λ₁', 'λ₂')}) = √9 = 3 lần</div>`,
        secondWayHtml: `<p><b>Cách 2 (Ghép trực tiếp tốc độ <code>v<sub>p</sub></code> từ <code>σ, ρ, λ</code> nhanh hơn nữa!):</b> Đặt thẳng <code>[v<sub>p</sub>] = L·T⁻¹ = [σ]<sup>x</sup>·[ρ]<sup>y</sup>·[λ]<sup>z</sup> = (M·T⁻²)<sup>x</sup>·(M·L⁻³)<sup>y</sup>·L<sup>z</sup></code>. So mũ <code>T</code>: <code>−2x = −1 ⇒ x = 1/2</code>; so mũ <code>M</code>: <code>y = −1/2</code>; so mũ <code>L</code>: <code>−3(−1/2) + z = 1 ⇒ z = −1/2</code>! Vậy <code>v<sub>p</sub> ∝ λ<sup>−1/2</sup></code> ⇒ giảm <code>λ</code> đi 9 lần thì <code>v<sub>p</sub></code> tăng <code>√9 = 3</code> lần!</p>`,
        finalAnswerHtml: 'Tốc độ truyền pha của sóng mao dẫn tăng lên gấp <code>3</code> lần.',
        answerCalcHtml: '<code>v<sub>p</sub> ∝ λ<sup>−1/2</sup> ⇒ v<sub>p2</sub> / v<sub>p1</sub> = √9 = 3</code> lần.',
        answerVerifyHtml: 'Thứ nguyên dưới căn <code>[σ / (ρ·λ)] = (M·T⁻²) / (M·L⁻³ · L) = L²·T⁻² = [v²]</code> (khớp 100%).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Hai bẫy thường gặp của Bài 2: Nhầm thứ nguyên suất căng bề mặt σ với áp suất p, và nhầm ω với vₚ!</div><p>(1) Nhầm <code>σ (N/m)</code> với áp suất <code>p (N/m²)</code> viết <code>[σ] = M·L⁻¹·T⁻²</code> sẽ cho ra sóng âm không tán sắc <code>v = const</code>! (2) Tính đúng <code>ω₂ / ω₁ = 9<sup>3/2</sup> = 27</code> nhưng quên chia cho <code>k₂ / k₁ = 9</code> để ra tốc độ pha <code>v<sub>p</sub> = ω/k</code> (<code>27 / 9 = 3</code>).</p>`
      },

      exam3: {
        title: 'Hồi Quy Tuyến Tính Log–Log Bài Thực Nghiệm Đèn Dây Tóc Vonfram IPhO',
        exam: 'Đề thi Thực nghiệm International Physics Olympiad (IPhO)',
        twistSummary: 'Biến đổi quy luật phi tuyến kép (bức xạ Stefan–Boltzmann P ∝ T⁴ kết hợp điện trở kim loại R ∝ Tᵝ) thành đường thẳng Y = ln(P) theo X = ln(R) để trích xuất số mũ vật lý vi mô của Vonfram!',
        answerUnit: '',
        answerTolerance: { value: 1.25, relTol: 0.005, absTol: 0.005 },
        answerPlaceholder: 'Nhập số mũ nhiệt độ β của điện trở Vonfram...',
        acceptedAnswers: ['1.25', '5/4'],
        statementHtml: `<p>Trong một bài thi Thực nghiệm IPhO khảo sát bức xạ nhiệt của dây tóc bóng đèn Vonfram ở vùng nhiệt độ cao (<code>T ≫ T<sub>phòng</sub></code>), công suất điện tiêu thụ <code>P</code> (cân bằng với công suất bức xạ nhiệt) và điện trở <code>R</code> của dây tóc liên hệ với nhau qua quy luật lũy thừa <code>P = A · R<sup>n</sup></code>. Khi học sinh chuyển bộ dữ liệu đo sang tọa độ lôgarit tự nhiên <code>X = ln(R / 1 Ω)</code> và <code>Y = ln(P / 1 W)</code>, đường thẳng hồi quy khớp tốt nhất đi qua hai điểm chuẩn <code>M₁(X₁ = 1.50; Y₁ = −1.40)</code> và <code>M₂(X₂ = 3.50; Y₂ = 5.00)</code>. Mặt khác, theo định luật bức xạ Stefan–Boltzmann thì công suất bức xạ tỉ lệ với lũy thừa bậc 4 của nhiệt độ tuyệt đối (<code>P ∝ T⁴</code>), trong khi điện trở dây tóc Vonfram tỉ lệ với <code>T<sup>β</sup></code> (<code>R ∝ T<sup>β</sup></code>).</p><p>Tính giá trị số mũ nhiệt độ <code>β</code> của điện trở dây tóc Vonfram từ kết quả thực nghiệm trên.</p>`,
        hints: [
          'Lấy lôgarit tự nhiên phương trình P = A · Rⁿ: ln(P) = ln(A) + n · ln(R), tức Y = Y₀ + n · X!',
          'Tính hệ số góc n = (Y₂ − Y₁) / (X₂ − X₁) của đường thẳng hồi quy từ hai điểm chuẩn M₁ và M₂.',
          'Kết hợp P ∝ T⁴ và R ∝ Tᵝ: thay T ∝ R<sup>1/β</sup> vào P ∝ T⁴ được P ∝ R<sup>4/β</sup> ⇒ n = 4 / β!'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Trong bài thi thực nghiệm IPhO, học sinh không hề được cấp nhiệt kế đo <code>2500 K</code> bên trong bóng đèn thủy tinh hàn kín! Nhưng chỉ với một vôn kế và một ampe kế đo <code>P = UI</code> và <code>R = U/I</code>, phép vẽ đồ thị <b>Log–Log</b> biến số mũ ẩn thành hệ số góc hình học, cho phép đo chính xác hằng số tán xạ êlectron–phonon <code>β = 1.25</code> của mạng tinh thể Vonfram!</p>`,
        solutionHtml: `<p><b>Bước 1 (Tuyến tính hóa Log–Log tìm số mũ thực nghiệm <code>n</code>):</b> Lấy lôgarit tự nhiên quy luật <code>P = A·R<sup>n</sup></code> (đã chuẩn hóa đơn vị SI):</p><div class="math-block">Y = ln P = ln A + n·ln R = ln A + n·X</div><p>Hệ số góc <code>n</code> của đường thẳng trên mặt phẳng <code>(X, Y)</code> được xác định từ hai điểm chuẩn <code>M₁(1.50; −1.40)</code> và <code>M₂(3.50; 5.00)</code>:</p><div class="math-block">n = ${F('Y₂ − Y₁', 'X₂ − X₁')} = ${F('5.00 − (−1.40)', '3.50 − 1.50')} = ${F('6.40', '2.00')} = 3.20</div><p><b>Bước 2 (Liên hệ <code>n</code> với định luật Stefan–Boltzmann và số mũ <code>β</code>):</b> Từ <code>R ∝ T<sup>β</sup></code> và <code>P ∝ R<sup>n</sup></code> suy ra:</p><div class="math-block">P ∝ (T<sup>β</sup>)<sup>n</sup> = T<sup>β·n</sup></div><p>Đồng nhất với định luật bức xạ nhiệt Stefan–Boltzmann ở nhiệt độ cao <code>P ∝ T⁴</code>:</p><div class="math-block">β·n = 4 &nbsp;&nbsp;⇒&nbsp;&nbsp; β = ${F('4', 'n')} = ${F('4', '3.20')} = 1.25</div>`,
        secondWayHtml: `<p><b>Cách 2 (Dùng trực tiếp tỉ số vi phân lôgarit):</b> Vì <code>P ∝ T⁴ ⇒ d(ln P) = 4·d(ln T)</code> và <code>R ∝ T<sup>β</sup> ⇒ d(ln R) = β·d(ln T)</code>. Chia vế theo vế: <code>ΔY / ΔX = d(ln P)/d(ln R) = 4 / β</code> ⇒ <code>β = 4 · (X₂ − X₁)/(Y₂ − Y₁) = 4 × (2.00 / 6.40) = 8.00 / 6.40 = 1.25</code>!</p>`,
        finalAnswerHtml: 'Số mũ phụ thuộc nhiệt độ của điện trở Vonfram là <code>β = 1.25</code>.',
        answerCalcHtml: '<code>n = (5.00 + 1.40) / (3.50 − 1.50) = 3.20 ⇒ β = 4 / 3.20 = 1.25</code>.',
        answerVerifyHtml: 'Giá trị thực nghiệm vật lý chất rắn của Vonfram tinh khiết trong khoảng <code>1500–2800 K</code> đúng là <code>β ≈ 1.20 – 1.25</code> (lớn hơn bậc 1 xấp xỉ tuyến tính ở nhiệt độ phòng do đóng góp anharmonic mạng tinh thể!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Hai bẫy thường gặp của Bài 3: Quên dấu trừ của Y₁ = −1.40 và nhân nhầm β = 4·n!</div><p>(1) Khi tính <code>Y₂ − Y₁</code> lấy nhầm <code>5.00 − 1.40 = 3.60</code> thay vì <code>5.00 − (−1.40) = 6.40</code>; (2) Nhầm chiều hàm hợp viết <code>n = 4β</code> thay vì <code>n = 4/β</code>.</p>`
      },

      exam4: {
        title: 'Hồi Quy Bán Lôgarit (Semi-Log) Giải Mã Hộp Đen Phóng Điện Siêu Tụ IPhO',
        exam: 'Đề thi Thực nghiệm IPhO & EuPhO Black-Box Experiment',
        twistSummary: 'Khác với quy luật lũy thừa cần Log–Log hai trục, quy luật suy giảm hàm mũ U(t) = U₀·exp(−t/τ) được tuyến tính hóa bằng đồ thị BÁN LÔGARIT (ln U theo t tuyến tính), trong đó hằng số thời gian τ = Rᵥ·C là nghịch đảo độ dốc!',
        answerUnit: 'μF',
        answerTolerance: { value: 200, relTol: 0.005, absTol: 1 },
        answerPlaceholder: 'Nhập điện dung C của tụ điện trong hộp đen (μF)...',
        acceptedAnswers: ['200'],
        statementHtml: `<p>Trong một bài thi Thực nghiệm "hộp đen" IPhO, bên trong hộp kín là một tụ điện có điện dung <code>C</code> chưa biết đã được tích điện sẵn. Học sinh mắc trực tiếp hai chốt hộp đen vào một vôn kế số thực có điện trở nội <code>R<sub>V</sub> = 250 kΩ</code> để tụ phóng điện chậm qua chính điện trở nội của vôn kế theo quy luật <code>U(t) = U₀ · e<sup>−t / (R<sub>V</sub>C)</sup></code>. Khi vẽ đồ thị bán lôgarit biểu diễn <code>Y = ln(U / 1 V)</code> theo thời gian <code>t</code> (tính bằng giây <code>s</code>), đường thẳng khớp tốt nhất đi qua hai điểm chuẩn <code>A(t₁ = 10 s; Y₁ = 2.10)</code> và <code>B(t₂ = 60 s; Y₂ = 1.10)</code>.</p><p>Tính điện dung <code>C</code> (theo đơn vị μF) của tụ điện bên trong hộp đen.</p>`,
        hints: [
          'Lấy lôgarit tự nhiên phương trình phóng điện: Y(t) = ln U(t) = ln U₀ − [1 / (Rᵥ · C)] · t.',
          'Hệ số góc âm của đường thẳng trên mặt phẳng (t, Y) có độ lớn |k| = (Y₁ − Y₂) / (t₂ − t₁) = 1 / τ, từ đó tìm ngay hằng số thời gian phóng điện τ = Rᵥ · C (theo giây)!',
          'Chia τ cho Rᵥ = 2.50 × 10⁵ Ω rồi nhân 10⁶ để đổi từ Fara (F) sang micrôfara (μF).'
        ],
        thinkingHtml: `<p><b>Giải nghĩa từ gốc:</b> Trong phòng thí nghiệm thực tế, một vôn kế hiện số tiêu chuẩn có điện trở nội <code>R<sub>V</sub></code> hữu hạn (vài trăm <code>kΩ</code> đến <code>10 MΩ</code>) — thay vì xem đó là "khuyết điểm làm sụt áp", thí sinh IPhO biến chính vôn kế thành <b>điện trở mẫu chuẩn xác</b> để đo điện dung tụ điện hoặc điện trở rò rỉ mà không cần bất kỳ linh kiện phụ nào!</p>`,
        solutionHtml: `<p><b>Bước 1 (Tuyến tính hóa bán lôgarit quy luật phóng điện RC):</b> Lấy lôgarit tự nhiên hai vế của <code>U(t) = U₀·e<sup>−t/τ</sup></code> (với hằng số thời gian <code>τ = R<sub>V</sub>·C</code>):</p><div class="math-block">Y = ln U = ln U₀ − ${F('1', 'τ')}·t</div><p><b>Bước 2 (Xác định hằng số thời gian <code>τ</code> từ độ dốc đường thẳng):</b> Thay hai điểm chuẩn <code>(10 s; 2.10)</code> và <code>(60 s; 1.10)</code>:</p><div class="math-block">−${F('1', 'τ')} = ${F('Y₂ − Y₁', 't₂ − t₁')} = ${F('1.10 − 2.10', '60 − 10')} = ${F('−1.00', '50')} = −0.020 s⁻¹ &nbsp;&nbsp;⇒&nbsp;&nbsp; τ = 50 s</div><p><b>Bước 3 (Tính điện dung <code>C</code> theo đơn vị <code>μF</code>):</b> Với <code>R<sub>V</sub> = 250 kΩ = 2.50 × 10⁵ Ω</code>:</p><div class="math-block">C = ${F('τ', 'R<sub>V</sub>')} = ${F('50 s', '2.50 × 10⁵ Ω')} = 2.00 × 10⁻⁴ F = 200 μF</div>`,
        secondWayHtml: `<p><b>Cách 2 (Tính thêm điện áp ban đầu <code>U₀</code> để kiểm tra vật lý):</b> Tại <code>t = 0</code>, tung độ gốc là <code>Y₀ = 2.10 + 0.020 × 10 = 2.30 ⇒ U₀ = e<sup>2.30</sup> ≈ 10.0 V</code>. Sau <code>Δt = 50 s = 1·τ</code>, điện áp giảm đúng <code>e</code> lần nên <code>Δ(ln U) = −1.00</code>, cho ngay <code>τ = 50 s ⇒ C = 50 / 250000 = 200 μF</code>!</p>`,
        finalAnswerHtml: 'Điện dung của tụ điện bên trong hộp đen là <code>C = 200 μF</code>.',
        answerCalcHtml: '<code>τ = (60 − 10) / (2.10 − 1.10) = 50 s ⇒ C = 50 / (2.5×10⁵) = 2×10⁻⁴ F = 200 μF</code>.',
        answerVerifyHtml: 'Kiểm tra tích thứ nguyên: <code>R<sub>V</sub>·C = (2.5×10⁵ V/A) × (2.0×10⁻⁴ C/V) = 50 C/A = 50 s</code> (khớp tuyệt đối hằng số thời gian <code>τ</code>!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy cơ số lôgarit &amp; đổi tiền tố kΩ – μF của Bài 4</div><p>Hai lỗi chí mạng trong phòng thi thực nghiệm: (1) Trộn lẫn lôgarit tự nhiên <code>ln</code> (cơ số <code>e</code>) với lôgarit thập phân <code>log₁₀</code> làm kết quả lệch thừa số <code>ln 10 ≈ 2.303</code>; (2) Quên đổi <code>250 kΩ = 2.5×10⁵ Ω</code> hoặc đổi nhầm bậc mũ <code>10⁻⁴ F = 200 μF</code>.</p>`
      }
    }
  ];

  /* ========================================================================
     BÁCH KHOA ĐỊNH LUẬT & CÔNG THỨC CẤP ĐỘ 4 (401..406)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_4 = {
    401: {
      name: 'Động Lực Học Vật Rắn Phẳng (König – Steiner) & Cơ Học Quỹ Đạo Xuyên Tâm Kepler',
      formulaHtml: `K = ${F('1', '2')}Mv<sub>G</sub>² + ${F('1', '2')}I<sub>G</sub>ω², &nbsp;&nbsp; L⃗<sub>O</sub> = r⃗<sub>G</sub> × Mv⃗<sub>G</sub> + I<sub>G</sub>ω⃗, &nbsp;&nbsp; E = ${F('1', '2')}mv² − ${F('GMm', 'r')} = −${F('GMm', '2a')}`,
      symbolsHtml: '<ul><li><code>I<sub>G</sub> = βMR²</code>: Mô-men quán tính đối với trục qua khối tâm <code>G</code> (<code>kg·m²</code>); <code>I<sub>O</sub> = I<sub>G</sub> + Md²</code> (Định lý Steiner).</li><li><code>L⃗<sub>O</sub></code>: Mô-men động lượng toàn phần của vật rắn đối với gốc cố định <code>O</code> (<code>kg·m²/s</code>).</li><li><code>a = (r<sub>min</sub> + r<sub>max</sub>)/2</code>: Bán trục lớn của quỹ đạo elip Kepler (<code>m</code>).</li></ul>',
      operationHtml: 'Chuyển động phẳng của vật rắn được đặc trưng hoàn toàn bởi chuyển động tịnh tiến của khối tâm <code>G</code> và chuyển động quay quanh <code>G</code> (hoặc quay tức thời quanh tâm vận tốc tức thời khi lăn không trượt). Trong trường lực xuyên tâm hấp dẫn hay tĩnh điện, mô-men ngoại lực đối với tâm lực bằng <code>0</code> khiến mô-men động lượng và định luật diện tích Kepler II bảo toàn tuyệt đối.',
      applicationsHtml: 'Cơ học con quay hồi chuyển định vị quán tính tàu vũ trụ, thiết kế quỹ đạo chuyển tiếp liên hành tinh Hohmann và tối ưu hóa tâm va chạm robot công nghiệp.',
      examFormulas: {
        1: '<b>Bài 1:</b> Lăn không trượt thỏa <code>v = ωR</code> và ma sát nghỉ không sinh công ⇒ <code>Mgh = ½(1 + β)Mv²</code>.',
        2: '<b>Bài 2:</b> Vật trượt trên sàn nhám tiêu hao cơ năng nhưng bảo toàn mô-men động lượng đối với một điểm cố định nằm ngay trên mặt sàn!',
        3: '<b>Bài 3:</b> Giữa cận điểm và viễn điểm của elip Kepler luôn có <code>v<sub>P</sub>r<sub>min</sub> = v<sub>A</sub>r<sub>max</sub></code> và phương trình Vis-Viva <code>v² = GM(2/r − 1/a)</code>.',
        4: '<b>Bài 4:</b> Tâm va chạm không gây phản lực xung kích lên trục quay cố định <code>O</code> nằm cách <code>O</code> khoảng <code>x = I<sub>O</sub> / (M·OG)</code>.'
      }
    },
    402: {
      name: 'Phương Trình Đoạn Nhiệt Thuận Nghịch Poisson, Định Lý Carnot & Nguyên Lý Tăng Entropy',
      formulaHtml: `p·V<sup>γ</sup> = const &nbsp;⇔&nbsp; T·V<sup>γ−1</sup> = const &nbsp;(γ = ${F('C<sub>p</sub>', 'C<sub>V</sub>')} = ${F('i + 2', 'i')}); &nbsp;&nbsp; η<sub>Carnot</sub> = 1 − ${F('T₂', 'T₁')}; &nbsp;&nbsp; ∮ ${F('δQ', 'T')} ≤ 0`,
      symbolsHtml: '<ul><li><code>γ</code>: Chỉ số đoạn nhiệt Poisson (<code>5/3 ≈ 1.67</code> cho khí đơn nguyên tử, <code>7/5 = 1.40</code> cho khí lưỡng nguyên tử).</li><li><code>T₁, T₂</code>: Nhiệt độ tuyệt đối nguồn nóng và nguồn lạnh theo thang Kelvin (<code>K</code>).</li><li><code>S</code>: Hàm trạng thái Entropy (<code>J/K</code>), không đổi khi đoạn nhiệt thuận nghịch và tăng nghiêm ngặt khi cách nhiệt bất thuận nghịch.</li></ul>',
      operationHtml: 'Khi biến đổi đoạn nhiệt chuẩn tĩnh (<code>δQ = 0</code>, không có ma sát nội), hệ đi dọc theo đường đẳng entropy <code>pV<sup>γ</sup> = const</code> có độ dốc gấp <code>γ</code> lần đường đẳng nhiệt (<code>dp/dV = −γp/V</code>). Ngược lại, mọi quá trình cách nhiệt đột ngột (thả rơi pít-tông nặng, dãn tự do Joule) đều sinh sóng xung kích và tiêu tán nhớt nội tại nên không tuân theo Poisson mà phải giải qua bảo toàn năng lượng toàn cục.',
      applicationsHtml: 'Chu trình tuabin khí phản lực Brayton, động cơ Diesel tự kích nổ đoạn nhiệt, đo tốc độ âm thanh Laplace và kỹ thuật hóa lỏng khí siêu lạnh.',
      examFormulas: {
        1: '<b>Bài 1:</b> Đổi nhiệt độ sang Kelvin rồi áp dụng hiệu suất giới hạn Carnot <code>A = Q₁(1 − T₂/T₁)</code>.',
        2: '<b>Bài 2:</b> Nén đoạn nhiệt thuận nghịch từ <code>V₁</code> về <code>V₂</code> làm nhiệt độ tăng theo lũy thừa <code>T₂ = T₁(V₁/V₂)<sup>γ−1</sup></code>.',
        3: '<b>Bài 3:</b> Vi phân đoạn nhiệt <code>Δp = −γp₀(ΔV/V₀)</code> biến cột khí trong bình thành lò xo khí có độ cứng <code>k = γp₀S²/V₀</code>.',
        4: '<b>Bài 4:</b> Nén cách nhiệt đột ngột dưới áp suất ngoài không đổi <code>p₂</code> là bất thuận nghịch: giải bằng <code>ΔU = p₂(V₁ − V₂)</code> thay vì Poisson!'
      }
    },
    403: {
      name: 'Định Luật Cảm Ứng Faraday – Lực Từ Ampère Trên Hệ Ray & Cực Trị Mạch Xoay Chiều RLC',
      formulaHtml: `e<sub>c</sub> = −${F('dΦ', 'dt')} = B·L·v, &nbsp;&nbsp; F<sub>Ampère</sub> = B·I·L, &nbsp;&nbsp; Z = √(R² + (Z<sub>L</sub> − Z<sub>C</sub>)²), &nbsp;&nbsp; U<sub>C,max</sub> = ${F('U√(R² + Z<sub>L</sub>²)', 'R')}`,
      symbolsHtml: '<ul><li><code>Φ, B</code>: Từ thông qua diện tích mạch (<code>Wb</code>) và cảm ứng từ vuông góc mặt ray (<code>T</code>).</li><li><code>Z<sub>L</sub> = ωL, Z<sub>C</sub> = 1/(ωC)</code>: Cảm kháng và dung kháng trong mạch điện xoay chiều (<code>Ω</code>).</li><li><code>m<sub>đt</sub> = B²L²C</code>: Khối lượng quán tính điện từ hiệu dụng khi hai ray khép mạch qua tụ điện <code>C</code> (<code>kg</code>).</li></ul>',
      operationHtml: 'Thanh dẫn chuyển động cắt đường sức từ đóng vai trò bộ biến đổi năng lượng Cơ ↔ Điện hai chiều: khi nối với điện trở <code>R</code> nó tạo lực hãm nhớt từ <code>(B²L²/R)v</code> tiêu tán nhiệt; khi nối với tụ <code>C</code> nó tích trữ thế năng điện tỉ lệ với <code>v²</code>; và trong mọi bài toán va chạm từ không ngoại lực, vi phân <code>m·dv = ±BL·dq</code> khóa chặt xung lượng cơ học với điện lượng dịch chuyển.',
      applicationsHtml: 'Pháo điện từ (railgun) và máy phóng tàu sân bay điện từ EMALS, hệ thống phanh tái sinh xe điện và mạch lọc cộng hưởng cao tần thu phát vô tuyến.',
      examFormulas: {
        1: '<b>Bài 1:</b> Trên ray nối điện trở <code>R</code>, thanh đạt vận tốc giới hạn khi lực cản từ <code>B²L²v/R</code> cân bằng ngoại lực kéo dọc ray.',
        2: '<b>Bài 2:</b> Trên ray nối tụ điện <code>C</code>, dòng điện <code>I = CBLa</code> tỉ lệ với gia tốc khiến thanh chạy nhanh dần đều với <code>a = F/(m + B²L²C)</code>.',
        3: '<b>Bài 3:</b> Khi biến thiên <code>C</code>, điện áp <code>U<sub>C</sub></code> đạt cực đại <code>U√(R² + Z<sub>L</sub>²)/R</code> tại cấu hình vuông pha <code>Z<sub>C</sub> = (R² + Z<sub>L</sub>²)/Z<sub>L</sub> &gt; Z<sub>L</sub></code>.',
        4: '<b>Bài 4:</b> Hệ hai thanh tự do trên ray song song bảo toàn tổng động lượng và thỏa định lý xung lượng – điện lượng <code>Δp<sub>2</sub> = BL|Δq|</code>.'
      }
    },
    404: {
      name: 'Quang Hình Học Hệ Đồng Trục, Phương Pháp Liên Hợp Bessel & Động Học Ảnh Thấu Kính',
      formulaHtml: `${F('1', 'd')} + ${F('1', 'd\'')} = ${F('1', 'f')}, &nbsp;&nbsp; f<sub>Bessel</sub> = ${F('D² − l²', '4D')}, &nbsp;&nbsp; h = √(h₁·h₂), &nbsp;&nbsp; v<sub>ảnh,dọc</sub> = k²·v<sub>vật,dọc</sub>`,
      symbolsHtml: '<ul><li><code>d, d\'</code>: Khoảng cách đại số từ vật và từ ảnh tới thấu kính mỏng (<code>cm</code> hoặc <code>m</code>).</li><li><code>D, l</code>: Khoảng cách cố định vật–màn và khoảng dịch chuyển giữa hai vị trí thấu kính Bessel (<code>D &gt; 4f</code>).</li><li><code>k = −d\'/d</code>: Số phóng đại dài ngang; <code>k² = (d\'/d)²</code>: Hệ số phóng đại vi phân dọc trục chính.</li></ul>',
      operationHtml: 'Nhờ tính đối xứng hoán vị giữa <code>d</code> và <code>d\'</code> trong phương trình Gauss <code>1/d + 1/d\' = 1/f</code>, với mỗi khoảng cách vật–màn <code>D &gt; 4f</code> luôn tồn tại cặp cấu hình liên hợp có độ phóng đại nghịch đảo <code>|k₁·k₂| = 1</code>. Khi lấy vi phân theo thời gian dọc trục quang học, tỉ số vi phân <code>dd\'/dd = −(d\'/d)² = −k²</code> chi phối toàn bộ vận tốc dọc trục và chiều sâu trường ảnh.',
      applicationsHtml: 'Ống mở rộng/thu hẹp chùm tia laser công nghiệp (beam expander), cơ cấu lấy nét tự động (autofocus) ống kính máy ảnh và chuẩn định tiêu cự phòng lab quang học.',
      examFormulas: {
        1: '<b>Bài 1:</b> Với vật và màn cố định cách nhau <code>D</code>, hai vị trí ảnh nét cách nhau <code>l</code> xác định tiêu cự <code>f = (D² − l²)/(4D)</code>.',
        2: '<b>Bài 2:</b> Hai ảnh liên hợp trong phương pháp Bessel có tích độ phóng đại bằng <code>1</code> nên kích thước vật là trung bình nhân <code>h = √(h₁h₂)</code>.',
        3: '<b>Bài 3:</b> Quang hệ vô tiêu (vật ở <code>∞</code> cho ảnh ở <code>∞</code>) đòi hỏi tiêu điểm ảnh kính đầu trùng tiêu điểm vật kính sau: <code>a = f₁ + f₂</code> và <code>D₂/D₁ = |f₂/f₁|</code>.',
        4: '<b>Bài 4:</b> Chuyển động vuông góc trục chính nhân vận tốc với <code>|k|</code>, còn chuyển động dọc trục chính nhân vận tốc với <code>k² = (d\'/d)²</code>!'
      }
    },
    405: {
      name: 'Cơ Học Lượng Tử Phôtôn Einstein – Nguyên Tử Bohr & Động Lực Học Tương Đối Tính – Hạt Nhân',
      formulaHtml: `eU<sub>h</sub> = ${F('hc', 'λ')} − A, &nbsp;&nbsp; E<sub>n</sub> = −${F('13.6 eV', 'n²')}, &nbsp;&nbsp; ΔE<sub>pư</sub> = (∑m<sub>trước</sub> − ∑m<sub>sau</sub>)c², &nbsp;&nbsp; λ' − λ₀ = ${F('h', 'm<sub>e</sub>c')}(1 − cos θ)`,
      symbolsHtml: '<ul><li><code>U<sub>h</sub>, A = hc/λ₀</code>: Hiệu điện thế hãm quang điện (<code>V</code>) và công thoát kim loại (<code>J</code> hoặc <code>eV</code>).</li><li><code>λ<sub>C</sub> = h/(m<sub>e</sub>c) ≈ 2.426 pm</code>: Bước sóng Compton chuẩn của êlectron.</li><li><code>E² = (pc)² + (mc²)²</code>: Hệ thức năng lượng – động lượng tương đối tính bất biến Einstein.</li></ul>',
      operationHtml: 'Ở thang vi mô nguyên tử và hạt nhân, ánh sáng tương tác như những hạt lượng tử mang năng lượng <code>ε = hf</code> và động lượng tương đối tính <code>p = ε/c</code>. Khi năng lượng hạt nhỏ hơn nhiều khối lượng nghỉ (như hạt α vài MeV trên nền vài nghìn MeV), động học <code>p² = 2mK</code> còn chính xác; nhưng khi năng lượng phôtôn tiệm cận <code>m<sub>e</sub>c² = 511 keV</code>, bắt buộc sử dụng bảo toàn tứ-động lượng tương đối tính dẫn tới tán xạ Compton.',
      applicationsHtml: 'Cảm biến quang điện tử CCD, phân tích quang phổ vạch thiên văn, lò phản ứng và máy gia tốc hạt nhân y học PET/CT, phổ kế tia gamma Ge siêu tinh khiết.',
      examFormulas: {
        1: '<b>Bài 1:</b> Lập tỉ số hoặc hiệu hai phương trình điện thế hãm <code>eU<sub>h</sub> = hc(1/λ − 1/λ₀)</code> để tìm <code>λ₀</code> không bị nhiễu bởi làm tròn hằng số.',
        2: '<b>Bài 2:</b> Tìm bậc kích thích <code>n</code> từ <code>E<sub>n</sub> = E₁ + ε</code>; số vạch phổ phát xạ tối đa của một đám khí Hydro là <code>n(n − 1)/2</code>.',
        3: '<b>Bài 3:</b> Với hạt nhân phi tương đối tính bay vuông góc, kết hợp tam giác vuông <code>p² = 2mK</code> và <code>∑K<sub>sau</sub> = ∑K<sub>trước</sub> + Q<sub>pư</sub></code>.',
        4: '<b>Bài 4:</b> Tán xạ Compton dùng dạng nghịch đảo năng lượng <code>1/ε\' − 1/ε₀ = (1 − cos θ)/(m<sub>e</sub>c²)</code>; động năng êlectron cực đại đạt tại bờ tán xạ ngược <code>θ = 180°</code>.'
      }
    },
    406: {
      name: 'Định Lý Thứ Nguyên Buckingham Π & Tuyến Tính Hóa Log–Log / Semi-Log Thực Nghiệm IPhO',
      formulaHtml: `Π<sub>k</sub> = X₁<sup>α₁</sup>X₂<sup>α₂</sup>···X<sub>m</sub><sup>α<sub>m</sub></sup> &nbsp;([Π<sub>k</sub>] = 1); &nbsp;&nbsp; Y = A·X<sup>n</sup> ⇔ ln Y = ln A + n·ln X; &nbsp;&nbsp; U = U₀e<sup>−t/τ</sup> ⇔ ln U = ln U₀ − ${F('t', 'τ')}`,
      symbolsHtml: '<ul><li><code>[X] = M<sup>p</sup>L<sup>q</sup>T<sup>r</sup></code>: Biểu thức thứ nguyên của đại lượng cơ học <code>X</code> theo Khối lượng, Chiều dài, Thời gian.</li><li><code>n = Δ(ln Y)/Δ(ln X)</code>: Hệ số góc trên đồ thị Log–Log (bằng đúng bậc lũy thừa vật lý!).</li><li><code>−1/τ = Δ(ln U)/Δt</code>: Hệ số góc trên đồ thị Bán lôgarit Semi-Log (nghịch đảo hằng số thời gian tắt dần!).</li></ul>',
      operationHtml: 'Theo định lý Buckingham Π, một phương trình vật lý liên kết <code>N</code> biến có chứa <code>K</code> thứ nguyên cơ bản độc lập luôn rút gọn về đúng <code>N − K</code> tổ hợp không thứ nguyên. Trong thực nghiệm IPhO, việc chọn đúng phép biến đổi trục tọa độ (Log–Log cho hàm lũy thừa <code>Y = AX<sup>n</sup></code>, hoặc Semi-Log cho hàm mũ <code>Y = Ae<sup>−t/τ</sup></code>) biến các đường cong phức tạp thành đường thẳng để trích xuất các định luật vi mô từ hệ số góc.',
      applicationsHtml: 'Mô hình hóa khí động lực học hầm gió máy bay (số Reynolds, số Mach), vật lý vụ nổ thiên văn và giải mã hộp đen linh kiện phi tuyến trong nghiên cứu vật liệu.',
      examFormulas: {
        1: '<b>Bài 1:</b> Khi có 4 biến cơ học chứa đủ 3 thứ nguyên độc lập <code>(M, L, T)</code>, hệ 3 phương trình bậc nhất xác định duy nhất toàn bộ bộ số mũ tỉ lệ.',
        2: '<b>Bài 2:</b> Phân biệt chính xác thứ nguyên suất căng bề mặt <code>[σ] = M·T⁻²</code> với áp suất <code>[p] = M·L⁻¹·T⁻²</code> và tốc độ pha <code>v<sub>p</sub> = ω/k</code> với vận tốc nhóm <code>dω/dk</code>.',
        3: '<b>Bài 3:</b> Đồ thị <code>ln P</code> theo <code>ln R</code> có hệ số góc <code>n = 4/β</code> nối trực tiếp định luật bức xạ vĩ mô <code>T⁴</code> với tán xạ điện trở vi mô <code>T<sup>β</sup></code>.',
        4: '<b>Bài 4:</b> Đồ thị bán lôgarit <code>ln U</code> theo <code>t</code> có độ dốc <code>−1/(R<sub>V</sub>C)</code> cho phép dùng chính điện trở nội của vôn kế làm chuẩn đo điện dung.'
      }
    }
  };

  /* ========================================================================
     CHUYÊN KHẢO SƯ PHẠM SÂU 6 TRỤC CẤP ĐỘ 4 (401..406)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_4 = {
    401: {
      theoryConditionsHtml: 'Liên kết <code>v<sub>G</sub> = ωR</code> và bảo toàn cơ năng chỉ đúng khi vật rắn lăn không trượt trên nền cố định (<code>f<sub>msn</sub> ≤ μ<sub>n</sub>N</code>). Công thức bảo toàn mô-men động lượng <code>L⃗<sub>O</sub> = const</code> đối với điểm <code>O</code> đòi hỏi điểm <code>O</code> phải cố định trong hệ quy chiếu quán tính (hoặc đi qua khối tâm) và tổng mô-men ngoại lực đối với <code>O</code> bằng <code>0</code>.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Sự kết hợp giữa bảo toàn mô-men động lượng quỹ đạo Kepler và điều khiển mô-men bánh đà phản ứng (reaction wheels) chính là cơ chế giúp kính viễn vọng không gian James Webb tại điểm Lagrange L2 xoay hướng ngắm thiên hà xa 13 tỷ năm ánh sáng mà không tốn một giọt nhiên liệu đẩy nào!',
      problems: {
        1: {
          howToThinkHtml: 'Nhìn thấy vật rắn tròn xoay lăn không trượt từ độ cao <code>h</code>, thay ngay nhân tử quán tính <code>(1 + β)</code> vào mẫu số của bình phương vận tốc: <code>v = √[2gh / (1 + β)]</code>.',
          theoryApplyHtml: 'Quả cầu đặc có <code>β = 2/5</code> nên <code>1 + β = 7/5 ⇒ v = √[(10/7)gh]</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thả đồng thời một quả cầu đặc và một trụ rỗng mỏng (<code>β = 1</code>) lăn không trượt từ cùng độ cao <code>h = 2.52 m</code>, tốc độ của trụ rỗng ở chân dốc bằng bao nhiêu? (Đáp số: <code>v<sub>vành</sub> = √(gh) = √25.2 ≈ 5.02 m/s &lt; 6.00 m/s</code>).'
        },
        2: {
          howToThinkHtml: 'Bất cứ khi nào gặp vật rắn vừa trượt có ma sát vừa quay trên mặt phẳng ngang, đừng vội tích phân lực ma sát: hãy đặt ngay gốc tính mô-men động lượng xuống một điểm cố định trên mặt sàn để triệt tiêu cánh tay đòn của lực ma sát!',
          theoryApplyHtml: 'Viết <code>Mv₀R + Iω₀ = MvR + I(v/R)</code> (chú ý dấu của <code>Iω₀</code> nếu ban đầu vật có xoáy ngược!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Muốn ném một hình trụ đặc với vận tốc khối tâm đầu <code>v₀</code> kèm xoáy ngược <code>ω₀</code> sao cho sau một lúc trượt nó <i>dừng lại đứng yên hoàn toàn</i> (<code>v = 0, ω = 0</code>), vận tốc góc xoáy ngược ban đầu phải bằng bao nhiêu? (Đáp số: Cần <code>L<sub>A,đầu</sub> = Mv₀R − (½MR²)ω₀ = 0 ⇒ ω₀ = 2v₀/R</code>!).'
        },
        3: {
          howToThinkHtml: 'Trong các bài toán thiên văn không cho <code>G</code> và khối lượng hành tinh <code>M</code>, thông tin <code>GM = R₀v₀²</code> luôn nằm ẩn ngay trong dữ kiện của quỹ đạo tròn tham chiếu!',
          theoryApplyHtml: 'Kết hợp <code>v<sub>A</sub> = v<sub>P</sub>(r<sub>min</sub>/r<sub>max</sub>)</code> với bảo toàn cơ năng để tìm <code>v<sub>P</sub>/v₀ = √[2k/(1 + k)]</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu trên quỹ đạo tròn ban đầu có chu kỳ <code>T₀ = 160 phút</code>, hãy dùng Định luật III Kepler tính thời gian tàu bay từ cận điểm <code>P(R₀)</code> ra tới viễn điểm <code>A(8R₀)</code> trên quỹ đạo elip mới (Đáp số: <code>a = 4.5R₀ = (9/2)R₀ ⇒ T<sub>elip</sub> = T₀·(4.5)<sup>3/2</sup> ⇒ t<sub>P→A</sub> = ½T<sub>elip</sub> = 80 × 9√4.5 ≈ 763.7 phút</code>).'
        },
        4: {
          howToThinkHtml: 'Để kiểm tra xem ổ trục có bị giật xung kích không, cách trực quan nhất là giả vờ tháo ổ trục ra xem điểm đầu thanh có tự nhiên đứng yên dưới tác dụng của xung lực hay không!',
          theoryApplyHtml: 'Từ <code>J = Mv<sub>G</sub> = Mω(L/2)</code> và <code>Jx = I<sub>O</sub>ω</code> rút ra <code>x = (2/3)L</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thanh được treo tại điểm cách đầu trên đoạn <code>L/4</code> (thay vì treo ở đầu mút), tâm va chạm nằm cách trục treo một khoảng bao nhiêu? (Đáp số: <code>d<sub>OG</sub> = L/4</code>, <code>I<sub>O</sub> = ML²/12 + M(L/4)² = (7/48)ML² ⇒ x = I<sub>O</sub>/(M·d<sub>OG</sub>) = (7/12)L</code>).'
        }
      }
    },
    402: {
      theoryConditionsHtml: 'Phương trình Poisson <code>pV<sup>γ</sup> = const</code> đòi hỏi đồng thời <b>3 điều kiện</b>: (1) Khí lý tưởng có bậc tự do không đổi; (2) Hệ cách nhiệt <code>δQ = 0</code>; và (3) Quá trình diễn ra <b>chuẩn tĩnh thuận nghịch</b> (không có chênh lệch áp suất hữu hạn qua pít-tông, không có sóng xung kích hay tiêu tán nhớt). Thiếu điều kiện (3) bắt buộc quay về Nguyên lý I <code>ΔU = A<sub>ngoại</sub></code>!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Sự khác biệt giữa nén đoạn nhiệt thuận nghịch Poisson và nén xung kích bất thuận nghịch (định lý Rankine–Hugoniot) chính là nền tảng tính toán lớp lá chắn nhiệt gốm bảo vệ tàu vũ trụ Orion khi lao vào khí quyển Trái Đất ở tốc độ Mach 32 (làm khí trước mũi tàu nóng vọt lên gần <code>3000 K</code>)!',
      problems: {
        1: {
          howToThinkHtml: 'Luôn kiểm tra đơn vị nhiệt độ ngay giây đầu tiên đọc đề Nhiệt động lực học: đổi mọi <code>°C</code> sang <code>K</code> trước khi chạm vào bất kỳ công thức hiệu suất nào.',
          theoryApplyHtml: '<code>η = 1 − 300/500 = 0.40 ⇒ A = 0.40 × 1500 = 600 J</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Để nâng hiệu suất chu trình Carnot trên từ <code>40%</code> lên <code>50%</code>, giữa hai phương án: (a) tăng nhiệt độ nguồn nóng thêm <code>ΔT</code>, hoặc (b) giảm nhiệt độ nguồn lạnh đi cùng một lượng <code>ΔT</code>, phương án nào cần <code>ΔT</code> nhỏ hơn? (Đáp số: Giảm nguồn lạnh hiệu quả hơn nhiều: giảm <code>T₂</code> chỉ cần <code>ΔT = 50 K</code> xuống <code>250 K</code>, còn tăng <code>T₁</code> phải cần tới <code>ΔT = 100 K</code> lên <code>600 K</code>!).'
        },
        2: {
          howToThinkHtml: 'Để không bao giờ nhớ lộn số mũ giữa <code>(p, V)</code>, <code>(T, V)</code> và <code>(T, p)</code>, chỉ cần nhớ duy nhất một gốc <code>pV<sup>γ</sup> = const</code> và <code>pV ∝ T</code> là suy ra hai dạng còn lại trong 3 giây.',
          theoryApplyHtml: 'Thay <code>p ∝ T/V</code> vào <code>pV<sup>γ</sup> = const</code> được ngay <code>TV<sup>γ−1</sup> = const</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính công ngoại lực đã thực hiện để nén <code>n = 0.5 mol</code> khí đơn nguyên tử trong quá trình trên (<code>R = 8.31 J/(mol·K)</code>) (Đáp số: <code>A<sub>ngoại</sub> = ΔU = (3/2)nR(T₂ − T₁) = 1.5 × 0.5 × 8.31 × 900 = 5609.25 J</code>).'
        },
        3: {
          howToThinkHtml: 'Mọi bài toán dao động nhỏ trong bình khí đều giải bằng một khuôn vàng: dịch pít-tông đoạn nhỏ <code>x</code> → tính <code>ΔV = Sx</code> → dùng vi phân lôgarit <code>Δp/p₀ = −γΔV/V₀</code> → tìm lực hồi phục <code>F = Δp·S = −k<sub>eff</sub>x</code>.',
          theoryApplyHtml: 'Đổi chuẩn <code>L → 10⁻³ m³</code> và <code>cm² → 10⁻⁴ m²</code> trước khi thay vào <code>ω = √[γp₀S²/(mV₀)]</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Từ tần số góc <code>ω = 10 rad/s</code> trên, nếu thay khí lưỡng nguyên tử (<code>γ = 1.40</code>) bằng khí hiếm Heli đơn nguyên tử (<code>γ = 5/3</code>) ở cùng áp suất <code>p₀</code>, chu kỳ dao động thay đổi bao nhiêu phần trăm? (Đáp số: <code>T\'/T = √(1.40 / (5/3)) = √0.84 ≈ 0.9165</code>, tức chu kỳ giảm khoảng <code>8.35%</code>).'
        },
        4: {
          howToThinkHtml: 'Thấy cụm từ "buông đột ngột", "rút chốt hãm", "mở van nối bình" ⇒ Bật ngay đèn đỏ cảnh báo <b>BẤT THUẬN NGHỊCH</b> và gạch bỏ công thức Poisson!',
          theoryApplyHtml: 'Viết bảo toàn năng lượng từ trạng thái đầu tới trạng thái dừng cuối cùng: <code>p₂(V₁ − V₂) = (i/2)(p₂V₂ − p₁V₁)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tổng quát cho áp suất ngoài nhảy bậc <code>p₂ = k·p₁</code> với khí có bậc tự do <code>i</code>, chứng minh công thức tổng quát <code>T₂/T₁ = (i + 2k)/(i + 2)</code> (Kiểm tra với <code>i = 3, k = 3</code>: <code>(3 + 6)/5 = 9/5 = 1.8</code>!).'
        }
      }
    },
    403: {
      theoryConditionsHtml: 'Công thức <code>e = BLv</code> áp dụng khi thanh dẫn thẳng dài <code>L</code>, vectơ cảm ứng từ <code>B⃗</code> và vectơ vận tốc <code>v⃗</code> đôi một vuông góc. Khi bỏ qua độ tự cảm <code>L<sub>mạch</sub></code> của khung ray, dòng điện đáp ứng tức thời theo định luật Ohm hoặc đạo hàm điện tích tụ.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Cơ chế tăng tốc và thu hồi điện lượng của thanh dẫn trên hai ray từ trường chính là mô hình vật lý của máy phát từ thủy động lực học (MHD generator) biến trực tiếp dòng plasma phụt siêu thanh thành điện năng mà không cần cánh tuabin quay cơ học!',
      problems: {
        1: {
          howToThinkHtml: 'Thanh trên ray nối điện trở luôn có phương trình dạng <code>m(dv/dt) = F<sub>kéo</sub> − (B²L²/R)v</code> — giống hệt hạt mưa rơi trong không khí đạt vận tốc giới hạn khi <code>dv/dt = 0</code>.',
          theoryApplyHtml: 'Cho <code>mg·sin α = B²L²v<sub>max</sub>/R</code> rút trực tiếp <code>v<sub>max</sub></code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay điện trở <code>R</code> ở hai đầu ray bằng một cuộn cảm thuần lý tưởng có độ tự cảm <code>L₀</code> (không có điện trở) thì thanh dẫn sẽ chuyển động như thế nào sau khi thả nhẹ? (Đáp số: Từ thông bảo toàn cho <code>L₀I = BLx ⇒ F<sub>t</sub> = (B²L²/L₀)x</code> đóng vai trò lực đàn hồi lò xo — thanh <b>dao động điều hòa</b> dọc mặt nghiêng với <code>ω = BL/√(mL₀)</code>!).'
        },
        2: {
          howToThinkHtml: 'So sánh bộ ba tải thần thánh trên hệ ray từ không ma sát: Tải <b>Điện trở R</b> → Lực cản nhớt <code>∝ v</code> (đạt vận tốc giới hạn); Tải <b>Tụ điện C</b> → Khối lượng quán tính <code>∝ a</code> (nhanh dần đều); Tải <b>Cuộn cảm L₀</b> → Lò xo từ <code>∝ x</code> (dao động điều hòa)!',
          theoryApplyHtml: 'Thay <code>I = dq/dt = CBLa</code> vào <code>F − BIL = ma</code> thu được <code>a = F/(m + B²L²C)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính tỉ số phần trăm công của lực kéo <code>F</code> được chuyển thành năng lượng điện trường dự trữ trong siêu tụ điện ở bài toán trên (Đáp số: Vì <code>m<sub>đt</sub> = B²L²C = 1.0 kg = m</code>, đúng <code>50%</code> công lực kéo nạp vào tụ điện và <code>50%</code> thành động năng thanh!).'
        },
        3: {
          howToThinkHtml: 'Khi biến thiên <code>C</code> tìm <code>U<sub>C,max</sub></code> (hoặc biến thiên <code>L</code> tìm <code>U<sub>L,max</sub></code>), giản đồ vectơ vuông pha luôn cho đáp án trong 5 giây: <code>U<sub>C,max</sub> = U·Z<sub>RL</sub>/R</code> đạt khi <code>U⃗<sub>RL</sub> ⊥ U⃗</code>.',
          theoryApplyHtml: 'Tính <code>Z<sub>RL</sub> = √(60² + 80²) = 100 Ω</code> ⇒ <code>U<sub>C,max</sub> = 120 × (100/60) = 200 V</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Khi <code>U<sub>C</sub></code> đạt cực đại <code>200 V</code> trên, điện áp hiệu dụng giữa hai đầu đoạn mạch <code>RL</code> lúc đó bằng bao nhiêu Vôn? (Đáp số: Tam giác vuông <code>U<sub>C,max</sub>² = U² + U<sub>RL</sub>² ⇒ U<sub>RL</sub> = √(200² − 120²) = 160 V</code>).'
        },
        4: {
          howToThinkHtml: 'Khi đề hỏi điện lượng <code>|Δq|</code> hoặc quãng đường tổng cộng của thanh dẫn mà không hỏi theo thời gian <code>t</code>, chìa khóa luôn là khử <code>dt</code> bằng vi phân <code>m·dv = ±BL·dq</code>!',
          theoryApplyHtml: 'Tìm <code>V<sub>∞</sub></code> từ bảo toàn động lượng rồi lấy <code>|Δq| = m₂V<sub>∞</sub>/(BL)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính tổng nhiệt lượng Joule tỏa ra trên cả hai thanh điện trở cho tới khi hệ ổn định, và riêng nhiệt lượng tỏa ra trên thanh 1 (Đáp số: <code>Q<sub>tổng</sub> = ½m₁v₀² − ½(m₁+m₂)V<sub>∞</sub>² = 10 − 4 = 6.0 J</code>; do hai thanh mắc nối tiếp cùng dòng <code>I(t)</code> nên chia nhiệt tỉ lệ thuận điện trở: <code>Q₁ = [1.5/(1.5+2.5)]×6.0 = 2.25 J</code>).'
        }
      }
    },
    404: {
      theoryConditionsHtml: 'Các công thức thấu kính mỏng áp dụng trong điều kiện tương điểm Gauss (chùm tia gần trục, góc nghiêng nhỏ và bề dày thấu kính rất nhỏ so với bán kính cong các mặt cầu). Phương pháp Bessel đòi hỏi thấu kính hội tụ và khoảng cách vật–màn thỏa mãn nghiêm ngặt <code>D &gt; 4f</code>.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Quy luật phóng đại dọc trục bình phương <code>Δd\' = −k²Δd</code> giải thích vì sao các kính hiển vi quang học độ phóng đại lớn (<code>|k| = 100 ⇒ k² = 10000</code>!) có chiều sâu lấy nét siêu mỏng cỡ dưới micrômét, dẫn tới kỹ thuật hiển vi đồng tiêu quét cắt lớp 3D (Confocal Laser Scanning Microscopy) trong y sinh học hiện đại!',
      problems: {
        1: {
          howToThinkHtml: 'Vẽ đoạn thẳng tổng <code>D = 90 cm</code> và khoảng cách hai vị trí kính <code>l = 30 cm</code> đối xứng ở giữa là thấy ngay hai khoảng cách tới biên đều bằng <code>(D − l)/2 = 30 cm</code>!',
          theoryApplyHtml: 'Dùng <code>f = (D² − l²)/(4D)</code> hoặc tìm <code>d₁ = 30 cm, d₁\' = 60 cm</code> rồi thế vào <code>f = d₁d₁\'/(d₁ + d₁\')</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu sai số đọc thước cho cả <code>D</code> và <code>l</code> là <code>±0.2 cm</code>, hãy giải thích vì sao phương pháp Bessel cho độ chính xác cao nhất khi chọn <code>D</code> không quá sát <code>4f</code> cũng không quá lớn.'
        },
        2: {
          howToThinkHtml: 'Nhận diện tính chất nghịch đảo đối xứng <code>|k₂| = 1/|k₁|</code> để bật ra ngay bất biến trung bình nhân <code>h = √(h₁h₂)</code>.',
          theoryApplyHtml: 'Tính <code>h = √(16 × 4) = 8 mm</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Biết thêm khoảng dịch giữa hai vị trí kính ở Bài 2 là <code>l = 45 cm</code>, hãy tìm tiêu cự <code>f</code> của thấu kính đó! (Đáp số: <code>|k₁| = 16/8 = 2 ⇒ d₁\' = 2d₁</code>; từ <code>l = d₁\' − d₁ = d₁ = 45 cm</code> và <code>d₁\' = 90 cm</code> suy ra <code>f = (45×90)/135 = 30 cm</code>!).'
        },
        3: {
          howToThinkHtml: 'Với quang hệ vô tiêu chùm song song → song song, chỉ cần nhớ 1 hình vẽ duy nhất: hai nón tia sáng chung đỉnh tại điểm đồng tiêu <code>F₁\' ≡ F₂</code>, tỉ số đường kính bằng đúng tỉ số tiêu cự <code>|f₂|/|f₁|</code>!',
          theoryApplyHtml: 'Khoảng cách hai kính <code>a = f₁ + f₂ = 30 − 10 = 20 cm</code>, đường kính chùm ló <code>D₂ = 24 × (10/30) = 8 mm</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu chiếu ngược chùm tia laser đường kính <code>8 mm</code> đi vào từ phía thấu kính phân kỳ <code>O₂</code> trước rồi ló ra khỏi <code>O₁</code>, đường kính và độ phân kỳ của chùm ló thay đổi thế nào? (Đáp số: Chùm ló vẫn song song, đường kính mở rộng lên <code>24 mm</code> và góc phân kỳ nhiễu xạ giảm đi <code>3</code> lần — nguyên lý bộ mở rộng chùm laser bắn lên Mặt Trăng đo khoảng cách!).'
        },
        4: {
          howToThinkHtml: 'Mỗi khi đề hỏi vận tốc tức thời của ảnh, hãy lấy đạo hàm phương trình vị trí ảnh <code>1/d + 1/d\' = 1/f</code> thay vì lấy quãng đường trung bình!',
          theoryApplyHtml: 'Tính <code>k = −d\'/d = −2</code> rồi nhân <code>v<sub>S\'</sub> = k²·v<sub>S</sub> = 4 × 5.0 = 20 cm/s</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu tại vị trí <code>d = 30 cm</code> đó, điểm sáng <code>S</code> chuyển động với tốc độ <code>5.0 cm/s</code> theo hướng hợp với trục chính một góc <code>45°</code>, hãy tính tốc độ tức thời của ảnh <code>S\'</code>! (Đáp số: Thành phần ngang <code>v<sub>⊥</sub> = 5/√2 ⇒ v\'<sub>⊥</sub> = 2×(5/√2)</code>; thành phần dọc <code>v<sub>∥</sub> = 5/√2 ⇒ v\'<sub>∥</sub> = 4×(5/√2)</code> ⇒ Tổng hợp vuông góc <code>v<sub>S\'</sub> = (5/√2)√(2² + 4²) = 5√10 ≈ 15.81 cm/s</code>!).'
        }
      }
    },
    405: {
      theoryConditionsHtml: 'Công thức quang điện Einstein áp dụng cho tương tác đơn phôtôn ở cường độ ánh sáng thông thường; mẫu nguyên tử Bohr chính xác cho nguyên tử Hydro và các ion giống Hydro một êlectron (<code>He⁺, Li²⁺</code> với <code>E<sub>n</sub> = −13.6·Z²/n² eV</code>). Khi động năng hạt tiệm cận hoặc vượt cỡ <code>10%</code> năng lượng nghỉ <code>mc²</code>, bắt buộc dùng cơ học tương đối tính hẹp.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Tán xạ ngược Compton tương đối tính (Inverse Compton Scattering — bắn chùm laser vào chùm êlectron gia tốc GeV) hiện là công nghệ tiên tiến nhất để chế tạo nguồn tia gamma đơn sắc năng lượng cao phục vụ chụp cắt lớp hạt nhân và vật lý thiên văn năng lượng cao!',
      problems: {
        1: {
          howToThinkHtml: 'Khi gặp hai cặp <code>(λ₁, U<sub>h1</sub>)</code> và <code>(λ₂, U<sub>h2</sub>)</code>, lập tức dùng phép chia khử hằng số để bài toán trở thành đại số thuần khiết không sai số làm tròn.',
          theoryApplyHtml: 'Giải <code>(1/λ₂ − 1/λ₀)/(1/λ₁ − 1/λ₀) = U<sub>h2</sub>/U<sub>h1</sub></code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Từ kết quả Bài 1, nếu chiếu đồng thời cả hai bức xạ <code>λ₁ = 496 nm</code> và <code>λ₂ = 310 nm</code> vào catốt đó thì hiệu điện thế hãm cần đặt vào để triệt tiêu hoàn toàn dòng quang điện là bao nhiêu? (Đáp số: Phải chặn được nhóm êlectron nhanh nhất do bước sóng ngắn hơn <code>λ₂</code> sinh ra, nên <code>U<sub>h</sub> = max(U<sub>h1</sub>, U<sub>h2</sub>) = 2.00 V</code> chứ không phải tổng <code>2.50 V</code>!).'
        },
        2: {
          howToThinkHtml: 'Đọc kỹ chủ ngữ của câu hỏi ("một nguyên tử" hay "một đám khí nguyên tử") ngay sau khi tìm được số lượng tử chính <code>n</code>.',
          theoryApplyHtml: '<code>E<sub>n</sub> = −13.6 + 12.75 = −0.85 eV ⇒ n = 4 ⇒ C(4, 2) = 6</code> vạch.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong 6 vạch quang phổ phát ra ở Bài 2, vạch có bước sóng <b>dài nhất</b> mang năng lượng phôtôn bằng bao nhiêu <code>eV</code>? (Đáp số: Bước sóng dài nhất ứng với hiệu hai mức kề nhau cao nhất <code>4 → 3</code>: <code>ε<sub>min</sub> = E₄ − E₃ = −0.85 − (−13.6/9) = 0.661 eV</code> thuộc vùng hồng ngoại).'
        },
        3: {
          howToThinkHtml: 'Vẽ nháp tam giác vectơ <code>p⃗<sub>α</sub> = p⃗<sub>p</sub> + p⃗<sub>O</sub></code> trước khi bình phương để xác định đúng cạnh nào đối diện góc vuông <code>90°</code>!',
          theoryApplyHtml: 'Vì <code>p⃗<sub>p</sub> ⊥ p⃗<sub>α</sub></code> nên <code>p<sub>O</sub>² = p<sub>α</sub>² + p<sub>p</sub>² ⇒ m<sub>O</sub>K<sub>O</sub> = m<sub>α</sub>K<sub>α</sub> + m<sub>p</sub>K<sub>p</sub></code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính góc lệch <code>φ</code> của hạt nhân Ôxi <code>¹⁷₈O</code> so với phương bay ban đầu của hạt α trong phản ứng trên (Đáp số: <code>tan φ = p<sub>p</sub>/p<sub>α</sub> = √[(1×3.2)/(4×6.0)] = √(3.2/24) = √(2/15) ≈ 0.365 ⇒ φ ≈ 20.1°</code>).'
        },
        4: {
          howToThinkHtml: 'Chuyển công thức bước sóng Compton <code>Δλ = λ<sub>C</sub>(1 − cos θ)</code> sang công thức nghịch đảo năng lượng <code>1/ε\' − 1/ε₀ = (1 − cos θ)/(m<sub>e</sub>c²)</code> giúp tính toán theo <code>keV</code> nhanh gấp 5 lần không cần đổi ra Joule hay mét!',
          theoryApplyHtml: 'Thay <code>cos 180° = −1</code> và <code>ε₀ = m<sub>e</sub>c² = 510 keV</code> được <code>ε\' = 170 keV ⇒ K<sub>e,max</sub> = 340 keV</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Ở góc tán xạ phôtôn <code>θ = 90°</code> với cùng phôtôn tới <code>510 keV</code>, động năng êlectron giật lùi bằng bao nhiêu? (Đáp số: <code>1/ε\' = 1/510 + 1/510 ⇒ ε\' = 255 keV ⇒ K<sub>e</sub> = 255 keV</code>).'
        }
      }
    },
    406: {
      theoryConditionsHtml: 'Phân tích thứ nguyên Buckingham Π xác định chính xác các số mũ lũy thừa khi bài toán không chứa thêm tham số không thứ nguyên độc lập thứ hai (chẳng hạn tỉ số <code>p₀R³/E</code> phải rất nhỏ trong giai đoạn sóng xung kích mạnh). Trong hồi quy tuyến tính lôgarit, chỉ được lấy <code>ln(X / X<sub>chuẩn</sub>)</code> sau khi đã trừ phông nền (offset) nếu có.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Quy trình kết hợp định lý thứ nguyên không thứ nguyên với hồi quy dữ liệu đa thang đo (Dimensionless Scaling &amp; Symbolic Regression) đang được tích hợp trực tiếp vào các hệ thống AI khám phá định luật vật lý tự động (như AI Feynman tại MIT) cho vật lý plasma nhiệt hạch ITER!',
      problems: {
        1: {
          howToThinkHtml: 'Viết bảng ma trận 3 hàng <code>(M, L, T)</code> × 3 cột <code>(α, β, γ)</code> thật cẩn thận, giải từ hàng chỉ chứa 1–2 ẩn trước để không bao giờ nhầm dấu.',
          theoryApplyHtml: 'Từ <code>R ∝ (Et²/ρ₀)<sup>1/5</sup></code> tính tỉ số lũy thừa <code>243<sup>1/5</sup> × 32<sup>2/5</sup> = 3 × 4 = 12</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Từ quy luật <code>R(t) = C(Et²/ρ₀)<sup>1/5</sup></code>, hãy tính tỉ số giữa tốc độ tức thời của mặt sóng xung kích <code>v<sub>s</sub> = dR/dt</code> và tốc độ trung bình <code>R/t</code> tại thời điểm <code>t</code> bất kỳ (Đáp số: Đạo hàm <code>t<sup>2/5</sup></code> cho ngay <code>v<sub>s</sub> = (2/5)(R/t) = 0.40·(R/t)</code>!).'
        },
        2: {
          howToThinkHtml: 'Bất cứ khi nào gặp hệ số căng bề mặt <code>σ</code>, hãy đọc to định nghĩa "lực trên mét chiều dài" <code>F/L = (M·L·T⁻²)/L = M·T⁻²</code> để triệt tiêu ngay chữ <code>L</code> trước khi lập hệ!',
          theoryApplyHtml: 'Tìm <code>v<sub>p</sub> = ω/k ∝ √(σk/ρ) ∝ 1/√λ</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong lý thuyết sóng hiện đại, năng lượng gói sóng truyền đi theo <b>vận tốc nhóm</b> <code>v<sub>g</sub> = dω/dk</code>. Với sóng mao dẫn <code>ω ∝ k<sup>3/2</sup></code>, tỉ số <code>v<sub>g</sub> / v<sub>p</sub></code> bằng bao nhiêu? (Đáp số: Đạo hàm <code>k<sup>3/2</sup></code> cho <code>v<sub>g</sub> = (3/2)(ω/k) = 1.5·v<sub>p</sub></code> — gợn sóng con chạy chậm hơn cả bó sóng!).'
        },
        3: {
          howToThinkHtml: 'Nhận diện dạng đồ thị: cả hai trục đều lấy <code>ln</code> (Log–Log) ⇒ đường thẳng tương ứng với hàm lũy thừa <code>Y<sub>gốc</sub> = A·X<sub>gốc</sub><sup>n</sup></code> có bậc đúng bằng hệ số góc <code>n</code>.',
          theoryApplyHtml: 'Tính <code>n = ΔY/ΔX = 6.40/2.00 = 3.20</code> rồi dùng <code>P ∝ T⁴ ∝ R<sup>4/β</sup> ⇒ β = 4/3.20 = 1.25</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Biết <code>P = U²/R ∝ R<sup>3.20</sup></code>, hãy suy ra quy luật phụ thuộc của cường độ dòng điện <code>I</code> chạy qua bóng đèn theo hiệu điện thế <code>U</code> ở vùng nhiệt độ cao! (Đáp số: <code>R ∝ U<sup>2/4.20</sup> = U<sup>10/21</sup> ⇒ I = U/R ∝ U<sup>11/21</sup> ≈ U<sup>0.524</sup></code> — đường đặc tuyến Vôn–Ampe cong xuống phi tuyến mạnh!).'
        },
        4: {
          howToThinkHtml: 'Nhận diện dạng đồ thị: trục tung lấy <code>ln U</code> còn trục hoành giữ nguyên thời gian tuyến tính <code>t</code> (Semi-Log) ⇒ đường thẳng tương ứng với hàm mũ <code>U = U₀e<sup>−t/τ</sup></code> có độ dốc <code>−1/τ</code>.',
          theoryApplyHtml: 'Tính <code>τ = −Δt/Δ(ln U) = 50/1.00 = 50 s</code> rồi chia <code>C = τ/R<sub>V</sub> = 50/(2.5×10⁵) = 200 μF</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu bên trong hộp đen ngoài siêu tụ <code>C = 200 μF</code> còn có một điện trở tự rò rỉ <code>R<sub>rò</sub> = 1.00 MΩ</code> mắc song song sẵn với tụ, khi nối vôn kế <code>R<sub>V</sub> = 250 kΩ</code> vào đo thì hằng số thời gian tắt dần <code>τ\'</code> đo được trên đồ thị sẽ bằng bao nhiêu giây? (Đáp số: <code>R<sub>td</sub> = (250×1000)/(1250) = 200 kΩ ⇒ τ\' = 200×10³ × 200×10⁻⁶ = 40 s</code>).'
        }
      }
    }
  };
})();
