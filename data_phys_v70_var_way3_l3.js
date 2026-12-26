/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v7.0 — CẤP ĐỘ 3 VARIANT WAY-3 PATCH (301..312)
   36 Lời giải Cách 3 độc lập bản chất cho toàn bộ biến thể Bài 2, 3, 4 (exam2..4)
   Chuyên đề Cấp độ 3: 301, 302, 303, 304, 305, 306, 307, 308, 309, 310, 311, 312
   ========================================================================== */

(function () {
  const H = {
    frac: function (n, d) {
      return '<span class="m-frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
    },
    vec: function (s) {
      return '<span class="m-vec">' + s + '</span>';
    }
  };

  const VAR_WAY3_L3 = {
    '301-2': {
      tab: 'Cách 3: Khối lượng rút gọn & Vận tốc tương đối',
      title: 'Phương pháp tìm tốc độ thoát tương đối trên nêm qua khối lượng rút gọn μ rồi chiếu về mặt sàn qua bất biến khối tâm',
      html:
        '<p><b>Bước 1 (Thiết lập khối lượng rút gọn μ của hệ hai vật trong hệ quy chiếu Khối tâm đứng yên):</b> Hệ <code>(m + M)</code> được thả nhẹ từ trạng thái nghỉ và không chịu bất kỳ ngoại lực nào theo phương nằm ngang, nên hoành độ khối tâm <code>G</code> đứng yên tuyệt đối (<code>V<sub>G,x</sub> = 0</code>). Tại khoảnh khắc vật nhỏ <code>m = 1 kg</code> trượt rời chân rãnh uốn tiếp tuyến nằm ngang của nêm <code>M = 3 kg</code>, cả hai chuyển động thuần túy dọc trục ngang với khối lượng rút gọn:</p>' +
        '<div class="math-block">μ = ' + H.frac('m · M', 'm + M') + ' = ' + H.frac('1 × 3', '1 + 3') + ' = 0.75 kg</div>' +
        '<p><b>Bước 2 (Áp dụng Định lý König giải thẳng tốc độ trượt tương đối u của vật so với nêm):</b> Vì động năng tịnh tiến ngang của khối tâm bằng <code>0</code> tại thời điểm rời chân rãnh (và thành phần vận tốc đứng cũng bằng <code>0</code>), toàn bộ thế năng trọng trường ban đầu <code>E₀ = m · g · H = 1 × 10 × 2.4 = 24 J</code> biến đổi trọn vẹn thành động năng chuyển động tương đối giữa vật và nêm (với tốc độ tương đối <code>u = v + V</code>):</p>' +
        '<div class="math-block">' + H.frac('1', '2') + ' · μ · u² = m · g · H &nbsp;&nbsp;⇔&nbsp;&nbsp; ' + H.frac('1', '2') + ' × 0.75 × u² = 24 &nbsp;&nbsp;⇒&nbsp;&nbsp; u² = 64 &nbsp;&nbsp;⇒&nbsp;&nbsp; u = √64 = 8 m/s</div>' +
        '<p><b>Bước 3 (Chiếu từ vận tốc tương đối trên nêm về hệ quy chiếu mặt sàn):</b> Do vật trượt sang một phía với tốc độ <code>v</code> còn nêm giật lùi ngược chiều với tốc độ <code>V</code> thỏa mãn <code>m · v = M · V</code> và <code>v + V = u = 8 m/s</code>, tốc độ của vật nhỏ đối với sàn chiếm đúng tỉ phần <code>M ÷ (m + M)</code> của tốc độ tương đối <code>u</code>:</p>' +
        '<div class="math-block">v = ' + H.frac('M', 'm + M') + ' · u = ' + H.frac('3', '1 + 3') + ' × 8 m/s = 6 m/s &nbsp;&nbsp;(khi đó nêm giật lùi V = 8 − 6 = 2 m/s)</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Tách bạch rạch ròi tốc độ trượt tương đối trên nêm (<code>u = 8 m/s</code>, hóa giải triệt để bẫy nhầm hệ quy chiếu) và thu chính xác tốc độ đối với sàn <code>v = 6 m/s</code>.</p>'
    },

    '301-3': {
      tab: 'Cách 3: Phương trình vi phân gia tốc tương đối',
      title: 'Phương pháp lập phương trình vi phân dao động điều hòa của độ nén lò xo x(t) từ hiệu gia tốc tức thời hai xe',
      html:
        '<p><b>Bước 1 (Viết phương trình động lực học tức thời cho từng xe trong giai đoạn tiếp xúc lò xo):</b> Chọn gốc thời gian <code>t = 0</code> ngay lúc xe thứ nhất (<code>m₁ = 2 kg, v₁ = 8 m/s</code>) vừa chạm đầu lò xo giảm chấn nhẹ (<code>k = 600 N/m</code>) ở đuôi xe thứ hai (<code>m₂ = 6 kg, v₂ = 2 m/s</code>). Khi lò xo đang bị nén một đoạn <code>x(t) ≥ 0</code>, lực đàn hồi <code>F<sub>đh</sub> = k · x</code> đồng thời hãm chậm xe sau và thúc nhanh xe trước với các gia tốc dọc theo đường ray:</p>' +
        '<div class="math-block">a₁(t) = −' + H.frac('k · x', 'm₁') + ', &nbsp;&nbsp;&nbsp; a₂(t) = +' + H.frac('k · x', 'm₂') + '</div>' +
        '<p><b>Bước 2 (Khử tọa độ riêng để lập phương trình vi phân dao động điều hòa của độ nén x):</b> Độ nén tức thời của lò xo là hiệu dịch chuyển <code>x(t) = [x₁(t) − x₁(0)] − [x₂(t) − x₂(0)]</code>, có đạo hàm bậc nhất là tốc độ tiếp cận <code>ẋ(t) = v₁(t) − v₂(t)</code> và đạo hàm bậc hai bằng hiệu hai gia tốc <code>ẍ(t) = a₁(t) − a₂(t)</code>:</p>' +
        '<div class="math-block">ẍ(t) = −k · (' + H.frac('1', 'm₁') + ' + ' + H.frac('1', 'm₂') + ') · x = −ω² · x, &nbsp;&nbsp;với&nbsp; ω = √[600 × (' + H.frac('1', '2') + ' + ' + H.frac('1', '6') + ')] = √400 = 20 rad/s</div>' +
        '<p><b>Bước 3 (Giải biên độ cực đại từ điều kiện đầu tại t = 0 của một phần tư chu kỳ nén):</b> Trong suốt thời gian lò xo còn nén (<code>x ≥ 0</code>), nghiệm thỏa mãn điều kiện đầu <code>x(0) = 0</code> và <code>ẋ(0) = v₁ − v₂ = 8 − 2 = 6 m/s</code> có dạng chuẩn <code>x(t) = Δx<sub>max</sub> · sin(ωt)</code>, trong đó đạo hàm tại gốc bằng <code>ẋ(0) = ω · Δx<sub>max</sub></code>:</p>' +
        '<div class="math-block">Δx<sub>max</sub> = ' + H.frac('v₁ − v₂', 'ω') + ' = ' + H.frac('8 − 2', '20') + ' = 0.30 m = 30 cm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Không cần thông qua vận tốc khối tâm hay trừ hai động năng, phương trình vi phân gia tốc tương đối xác định trực tiếp độ nén cực đại <code>Δx<sub>max</sub> = 30 cm</code> (đạt được tại thời điểm <code>t* = π ÷ (2ω) = π/40 s</code>).</p>'
    },

    '301-4': {
      tab: 'Cách 3: Hệ quy chiếu quán tính Khối tâm G',
      title: 'Phương pháp biến đổi Galileo sang hệ quy chiếu quán tính khối tâm toàn hệ (V_G = 1.6 m/s) xuyên suốt cả hai giai đoạn',
      html:
        '<p><b>Bước 1 (Xác định vận tốc hằng số của hệ quy chiếu quán tính Khối tâm G của hệ 3 vật):</b> Xét hệ tổng thể gồm viên đạn (<code>m₀ = 0.5 kg</code>), quả cầu gỗ (<code>m₁ = 1.5 kg</code>) và xe goòng (<code>M = 3 kg</code>) có tổng khối lượng <code>M<sub>t</sub> = 0.5 + 1.5 + 3.0 = 5.0 kg</code>. Vì đường ray ngang hoàn toàn nhẵn, tổng ngoại lực theo phương ngang bằng <code>0</code> xuyên suốt cả lúc đạn xuyên gỗ lẫn lúc dây treo văng lên, nên khối tâm <code>G</code> luôn chuyển động thẳng đều với vận tốc bất biến:</p>' +
        '<div class="math-block">V<sub>G</sub> = ' + H.frac('m₀ · v₀', 'm₀ + m₁ + M') + ' = ' + H.frac('0.5 × 16', '5.0') + ' = 1.6 m/s</div>' +
        '<p><b>Bước 2 (Tính động năng của hệ trong hệ quy chiếu quán tính G ngay sau va chạm xuyên):</b> Đứng trong hệ quy chiếu quán tính gắn với <code>G</code>, tổng động lượng ngang của hệ luôn bằng <code>0</code>! Ngay sau va chạm xuyên cực ngắn, xe goòng <code>M = 3.0 kg</code> chưa kịp đổi vận tốc nên vẫn lùi trong hệ <code>G</code> với vận tốc <code>V\'<sub>xe</sub> = 0 − V<sub>G</sub> = −1.6 m/s</code>; để tổng động lượng ngang trong hệ <code>G</code> bằng <code>0</code>, khối cầu–đạn <code>m<sub>cđ</sub> = 0.5 + 1.5 = 2.0 kg</code> phải tiến lên trong hệ <code>G</code> với vận tốc <code>u\'<sub>cđ</sub> = +(M ÷ m<sub>cđ</sub>) × 1.6 = +2.4 m/s</code>. Tổng động năng đầu giai đoạn 2 đo trong hệ <code>G</code> là:</p>' +
        '<div class="math-block">K\'₂ = ' + H.frac('1', '2') + ' m<sub>cđ</sub> (u\'<sub>cđ</sub>)² + ' + H.frac('1', '2') + ' M (V\'<sub>xe</sub>)² = ' + H.frac('1', '2') + '×2.0×2.4² + ' + H.frac('1', '2') + '×3.0×(−1.6)² = 5.76 + 3.84 = 9.6 J</div>' +
        '<p><b>Bước 3 (Điều kiện dừng hoàn toàn trong hệ quy chiếu G tại góc lệch cực đại θ_max):</b> Khi dây dài <code>L = 0.96 m</code> văng tới góc lệch cực đại <code>θ<sub>max</sub></code>, cả khối cầu–đạn lẫn xe goòng đều đứng yên hoàn toàn đối với khối tâm <code>G</code> (<code>K\'<sub>cuối</sub> = 0</code>), nên toàn bộ <code>9.6 J</code> chuyển thành thế năng trọng trường của khối cầu–đạn:</p>' +
        '<div class="math-block">m<sub>cđ</sub> · g · L · (1 − cos θ<sub>max</sub>) = 9.6 J &nbsp;&nbsp;⇒&nbsp;&nbsp; 1 − cos θ<sub>max</sub> = ' + H.frac('9.6', '2.0 × 10 × 0.96') + ' = ' + H.frac('9.6', '19.2') + ' = 0.5 &nbsp;&nbsp;⇒&nbsp;&nbsp; θ<sub>max</sub> = 60°</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phép biến đổi Galileo sang hệ quy chiếu quán tính khối tâm <code>G</code> đưa trạng thái đỉnh văng về trạng thái nghỉ tuyệt đối và khẳng định <code>θ<sub>max</sub> = 60°</code>.</p>'
    },

    '302-2': {
      tab: 'Cách 3: Tiếp tuyến Hypebol đẳng nhiệt',
      title: 'Phương pháp hình học giải tích tìm điểm tiếp xúc của họ đường đẳng nhiệt Hypebol p·V = nRT với đoạn thẳng quá trình',
      html:
        '<p><b>Bước 1 (Ý nghĩa hình học của cực đại nhiệt độ trên giản đồ p–V qua họ Hypebol đẳng nhiệt):</b> Với <code>n = 1 mol</code> khí lý tưởng, mỗi mức nhiệt độ tuyệt đối <code>T = const</code> ứng với một nhánh hypebol đẳng nhiệt <code>p · V = R · T</code> trên mặt phẳng <code>p–V</code>; nhiệt độ <code>T</code> càng cao thì đường hypebol càng rời xa gốc tọa độ về phía góc phần tư thứ nhất. Do đó, điểm đạt nhiệt độ cực đại <code>M(V<sub>M</sub>, p<sub>M</sub>)</code> trên đoạn thẳng dãn nở <code>2(V₀, 3p₀) → 3(3V₀, p₀)</code> chính là điểm mà họ hypebol đẳng nhiệt <b>tiếp xúc</b> với đường thẳng <code>2–3</code>.</p>' +
        '<p><b>Bước 2 (Cân bằng đạo hàm độ dốc tiếp tuyến Hypebol với hệ số góc đoạn thẳng 2–3):</b> Lấy vi phân phương trình đường đẳng nhiệt <code>p · V = R · T<sub>max</sub> = const</code> tại tiếp điểm <code>M</code> ta có <code>V<sub>M</sub> · dp + p<sub>M</sub> · dV = 0</code>, suy ra hệ số góc tiếp tuyến của đường đẳng nhiệt là <code>(dp/dV)<sub>T</sub> = −p<sub>M</sub> ÷ V<sub>M</sub></code>. Cho độ dốc này bằng hệ số góc của đoạn thẳng nối từ <code>(V₀, 3p₀)</code> tới <code>(3V₀, p₀)</code>:</p>' +
        '<div class="math-block">−' + H.frac('p<sub>M</sub>', 'V<sub>M</sub>') + ' = ' + H.frac('p₀ − 3p₀', '3V₀ − V₀') + ' = −' + H.frac('p₀', 'V₀') + ' &nbsp;&nbsp;⇔&nbsp;&nbsp; ' + H.frac('p<sub>M</sub>', 'p₀') + ' = ' + H.frac('V<sub>M</sub>', 'V₀') + '</div>' +
        '<p><b>Bước 3 (Giải tọa độ tiếp điểm đối xứng M và tính nhiệt độ cực đại T_max):</b> Thay tỉ lệ <code>p<sub>M</sub> ÷ p₀ = V<sub>M</sub> ÷ V₀</code> vào phương trình đường thẳng đi qua điểm <code>2(V₀, 3p₀)</code> là <code>(p<sub>M</sub> − 3p₀) = −(p₀ ÷ V₀)(V<sub>M</sub> − V₀) ⇔ p<sub>M</sub>/p₀ + V<sub>M</sub>/V₀ = 4</code>, ta thu được <code>V<sub>M</sub> = 2V₀</code> (thuộc đoạn <code>[V₀; 3V₀]</code>) và <code>p<sub>M</sub> = 2p₀</code>. Đối chiếu với trạng thái <code>1(p₀, V₀, T₁ = 300 K)</code> qua phương trình trạng thái:</p>' +
        '<div class="math-block">T<sub>max</sub> = T₁ · ' + H.frac('p<sub>M</sub> · V<sub>M</sub>', 'p₀ · V₀') + ' = 300 K × ' + H.frac('(2p₀) · (2V₀)', 'p₀ · V₀') + ' = 300 × 4 = 1200 K</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Điều kiện tiếp xúc hình học giữa đường đẳng nhiệt hypebol và đoạn thẳng quá trình định vị ngay trung điểm <code>(2p₀, 2V₀)</code> và cho đáp số <code>T<sub>max</sub> = 1200 K</code>.</p>'
    },

    '302-3': {
      tab: 'Cách 3: Mật độ dòng nhiệt tuyến tính q(V)',
      title: 'Phương pháp lập hàm mật độ truyền nhiệt theo thể tích q(V) = δQ/dV và tính diện tích tam giác nhận nhiệt dương',
      html:
        '<p><b>Bước 1 (Thiết lập hàm mật độ truyền nhiệt theo thể tích q(V) = δQ/dV của khí đơn nguyên tử):</b> Với khí lý tưởng đơn nguyên tử (<code>i = 3</code>), nội năng viết trực tiếp qua tích áp suất – thể tích là <code>U = (3/2)p · V</code>, nên vi phân Nguyên lý I Nhiệt động lực học có dạng đối xứng <code>δQ = d[(3/2)pV] + p · dV = (5/2)p · dV + (3/2)V · dp</code>. Trên đoạn thẳng từ <code>A(V₀, 3p₀)</code> sang <code>B(3V₀, p₀)</code>, áp suất biến thiên bậc nhất theo <code>V</code> với đạo hàm hằng số <code>dp/dV = (p₀ − 3p₀) ÷ (3V₀ − V₀) = −p₀ ÷ V₀</code>, suy ra tốc độ nhận nhiệt trên một đơn vị thể tích là một <b>hàm bậc nhất</b> theo <code>V</code>:</p>' +
        '<div class="math-block">q(V) = ' + H.frac('δQ', 'dV') + ' = ' + H.frac('5', '2') + ' p(V) + ' + H.frac('3', '2') + ' V · ' + H.frac('dp', 'dV') + ' = ' + H.frac('5', '2') + ' p(V) − ' + H.frac('3', '2') + ' ' + H.frac('p₀', 'V₀') + ' V</div>' +
        '<p><b>Bước 2 (Xác định giá trị q tại hai đầu mút A, B và bề rộng miền nhận nhiệt q ≥ 0):</b> Thay trực tiếp tọa độ hai đầu đoạn thẳng: tại đầu <code>A(V₀, 3p₀)</code> ta có <code>q<sub>A</sub> = (5/2)(3p₀) − (3/2)p₀ = +6p₀ &gt; 0</code> (khí nhận nhiệt); tại đầu <code>B(3V₀, p₀)</code> ta có <code>q<sub>B</sub> = (5/2)p₀ − (3/2)(3p₀) = −2p₀ &lt; 0</code> (khí tỏa nhiệt). Vì <code>q(V)</code> giảm tuyến tính từ <code>+6p₀</code> xuống <code>−2p₀</code> trên tổng độ tăng thể tích <code>ΔV<sub>AB</sub> = 2V₀</code>, giao điểm đổi dấu <code>q(V*) = 0</code> chia trong đoạn <code>2V₀</code> theo tỉ lệ <code>6 : 2 = 3 : 1</code>, cho độ rộng miền nhận nhiệt là <code>ΔV<sub>nhận</sub> = (3/4) × 2V₀ = 1.5V₀</code>.</p>' +
        '<p><b>Bước 3 (Tính trực tiếp Q_nhận bằng diện tích tam giác vuông trên đồ thị q – V):</b> Tổng nhiệt lượng mà khối khí thực sự nhận vào từ bên ngoài là tích phân <code>∫ q(V) dV</code> trên miền <code>q(V) ≥ 0</code>, đúng bằng diện tích tam giác vuông có cạnh cao <code>q<sub>A</sub> = 6p₀</code> và cạnh đáy <code>ΔV<sub>nhận</sub> = 1.5V₀</code> (với <code>p₀V₀ = 200 J</code>):</p>' +
        '<div class="math-block">Q<sub>nhận</sub> = ' + H.frac('1', '2') + ' · q<sub>A</sub> · ΔV<sub>nhận</sub> = ' + H.frac('1', '2') + ' × (6p₀) × (1.5V₀) = 4.5 · p₀V₀ = 4.5 × 200 J = 900 J</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Không cần tách tính riêng <code>ΔU</code> và công <code>A</code> tại điểm trung gian, diện tích tam giác mật độ dòng nhiệt cho ngay <code>Q<sub>nhận</sub> = 900 J</code>.</p>'
    },

    '302-4': {
      tab: 'Cách 3: Nhiệt dung mol quá trình đa biến',
      title: 'Phương pháp lý thuyết quá trình đa biến Polytropic chỉ số m = −1 xác định nhiệt dung mol hằng số C = 2R',
      html:
        '<p><b>Bước 1 (Định danh phương trình quá trình đa biến Polytropic với chỉ số m = −1):</b> Vì buồng phía trên pít-tông nhẹ diện tích <code>S</code> là chân không và khi <code>V = 0</code> lò xo độ cứng <code>k</code> vừa vặn không biến dạng, tại độ cao bất kỳ <code>x = V ÷ S</code> lực áp suất khí cân bằng trực tiếp với lực đàn hồi lò xo: <code>p · S = k · x = (k ÷ S) · V ⇔ p · V⁻¹ = k ÷ S² = const</code>. Đây là một <b>quá trình đa biến (polytropic process)</b> chuẩn mực dạng <code>p · V<sup>m</sup> = const</code> với chỉ số đa biến cố định <code>m = −1</code>.</p>' +
        '<p><b>Bước 2 (Chứng minh và tính nhiệt dung mol không đổi C của quá trình đa biến m = −1):</b> Lấy vi phân lôgarit của <code>p · V<sup>m</sup> = const</code> được <code>V · dp = −m · p · dV</code>; kết hợp với vi phân phương trình trạng thái <code>p · dV + V · dp = nR · dT</code> ta rút ra <code>(1 − m)p · dV = nR · dT ⇒ δA = p · dV = [nR ÷ (1 − m)]dT</code>. Nhờ đó nhiệt dung mol của mọi quá trình đa biến <code>m ≠ 1</code> là một hằng số <code>C = C<sub>V</sub> + R ÷ (1 − m)</code>. Với khí lý tưởng đơn nguyên tử (<code>i = 3 ⇒ C<sub>V</sub> = 1.5R</code>) và <code>m = −1</code>:</p>' +
        '<div class="math-block">C = ' + H.frac('i', '2') + 'R + ' + H.frac('R', '1 − m') + ' = ' + H.frac('3', '2') + 'R + ' + H.frac('R', '1 − (−1)') + ' = 1.5R + 0.5R = 2R</div>' +
        '<p><b>Bước 3 (Tính trực tiếp nhiệt lượng Q qua công thức nhiệt dung mol hằng số):</b> Thay số mol <code>n = 2.0 mol</code>, hằng số khí <code>R = 8.31 J/(mol·K)</code> và độ tăng nhiệt độ <code>ΔT = T₂ − T₁ = 500 − 300 = 200 K</code> vào biểu thức <code>Q = n · C · ΔT</code>:</p>' +
        '<div class="math-block">Q = n · (2R) · (T₂ − T₁) = 2.0 × (2 × 8.31) × (500 − 300) = 4.0 × 8.31 × 200 = 6648 J</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Công thức nhiệt dung mol quá trình đa biến <code>C = 2R</code> giải gọn bài toán khí – lò xo trong một dòng phép nhân và cho chính xác <code>Q = 6648 J</code>.</p>'
    },

    '303-2': {
      tab: 'Cách 3: Biến đổi Tam giác – Sao (Δ – Y)',
      title: 'Phương pháp biến đổi Kennelly tam giác (A–M–N) sang hình sao để giải thẳng điện trở toàn mạch và phân dòng',
      html:
        '<p><b>Bước 1 (Biến đổi tam giác điện trở đầu vào A–M–N sang sơ đồ hình sao tương đương tâm O):</b> Xét tam giác điện trở nối giữa ba nút <code>A, M, N</code> gồm <code>R₁ = 1 Ω</code> (cạnh <code>A–M</code>), <code>R₂ = 2 Ω</code> (cạnh <code>A–N</code>) và điện trở cầu <code>R₅ = 1 Ω</code> (cạnh <code>M–N</code>), có chu vi tổng trở <code>R<sub>Δ</sub> = 1 + 2 + 1 = 4 Ω</code>. Theo công thức biến đổi Kennelly <code>Δ → Y</code>, ba điện trở hình sao nối từ nút tâm ảo <code>O</code> tới <code>A, M, N</code> lần lượt là:</p>' +
        '<div class="math-block">r<sub>A</sub> = ' + H.frac('R₁ R₂', 'R<sub>Δ</sub>') + ' = ' + H.frac('1 × 2', '4') + ' = 0.5 Ω, &nbsp;&nbsp; r<sub>M</sub> = ' + H.frac('R₁ R₅', 'R<sub>Δ</sub>') + ' = 0.25 Ω, &nbsp;&nbsp; r<sub>N</sub> = ' + H.frac('R₂ R₅', 'R<sub>Δ</sub>') + ' = 0.5 Ω</div>' +
        '<p><b>Bước 2 (Tính điện trở tương đương toàn mạch và phân dòng qua hai nhánh song song về B):</b> Sau phép biến đổi, từ nút <code>O</code> đi về cực <code>B</code> chỉ còn hai nhánh mắc song song thuần túy: nhánh trên <code>R<sub>OB1</sub> = r<sub>M</sub> + R₃ = 0.25 + 2 = 2.25 Ω</code> và nhánh dưới <code>R<sub>OB2</sub> = r<sub>N</sub> + R₄ = 0.5 + 1 = 1.5 Ω</code>. Điện trở tương đương cụm song song là <code>R<sub>OB</sub> = (2.25 × 1.5) ÷ (2.25 + 1.5) = 0.9 Ω</code>, nên tổng trở toàn mạch là <code>R<sub>AB</sub> = r<sub>A</sub> + R<sub>OB</sub> = 0.5 + 0.9 = 1.4 Ω</code> và dòng mạch chính <code>I = U ÷ R<sub>AB</sub> = 7 ÷ 1.4 = 5 A</code>. Chia dòng theo tỉ lệ nghịch điện trở (<code>I₃ : I₄ = 1.5 : 2.25 = 2 : 3</code>) cho ngay dòng qua <code>R₃</code> là <code>I₃ = 2 A</code> và dòng qua <code>R₄</code> là <code>I₄ = 3 A</code>.</p>' +
        '<p><b>Bước 3 (Khôi phục điện thế thực tại hai nút M, N trên mạch gốc để tính dòng qua cầu I₅):</b> Chọn gốc điện thế <code>V<sub>B</sub> = 0 V</code>, các nút ngoài <code>M, N</code> giữ nguyên điện thế trước và sau biến đổi Kennelly nên <code>V<sub>M</sub> = I₃ · R₃ = 2 × 2 = 4 V</code> và <code>V<sub>N</sub> = I₄ · R₄ = 3 × 1 = 3 V</code>:</p>' +
        '<div class="math-block">I₅ = ' + H.frac('V<sub>M</sub> − V<sub>N</sub>', 'R₅') + ' = ' + H.frac('4 V − 3 V', '1 Ω') + ' = 1 A &nbsp;&nbsp;(chạy theo chiều từ M xuống N)</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phép biến đổi Tam giác – Sao Kennelly không những tìm ra ngay <code>I₅ = 1 A</code> mà còn xác định đồng thời tổng trở cầu lệch <code>R<sub>AB</sub> = 1.4 Ω</code>.</p>'
    },

    '303-3': {
      tab: 'Cách 3: Hiệu điện tích từng nhánh tụ',
      title: 'Phương pháp tính trực tiếp điện tích q₁, q₂ trên từng tụ ở hai trạng thái ổn định và tích phân dòng nút Kirchhoff I',
      html:
        '<p><b>Bước 1 (Xác định điện tích ban đầu trên từng bản tụ khi khóa K mở ổn định):</b> Khi khóa <code>K</code> mở, hai tụ điện ban đầu chưa tích điện <code>C₁ = 2 μF</code> và <code>C₂ = 4 μF</code> được mắc nối tiếp trực tiếp vào hiệu điện thế <code>U = 24 V</code> nên có điện dung bộ nối tiếp <code>C<sub>nt</sub> = (C₁ · C₂) ÷ (C₁ + C₂) = (2 × 4) ÷ (2 + 4) = 4/3 μF</code>. Cả hai tụ tích cùng độ lớn điện tích <code>q₀ = C<sub>nt</sub> · U = (4/3) × 24 = 32 μC</code>: bản phải của <code>C₁</code> (nối với <code>M</code>) mang điện âm <code>q<sub>1M</sub> = −32 μC</code>, còn bản trái của <code>C₂</code> (nối với <code>M</code>) mang điện dương <code>q<sub>2M</sub> = +32 μC</code>.</p>' +
        '<p><b>Bước 2 (Tính điện tích mới trên từng tụ sau khi đóng khóa K ổn định theo độ sụt áp trên R₁, R₂):</b> Khi khóa <code>K</code> đã đóng và dòng quá độ tắt hẳn, không có dòng điện một chiều đi qua các tụ nên dòng điện chạy qua nhánh dưới vẫn giữ nguyên <code>I = U ÷ (R₁ + R₂) = 24 ÷ (10 + 20) = 0.8 A</code>. Khi đó tụ <code>C₁</code> mắc song song với <code>R₁ = 10 Ω</code> chịu áp <code>U\'₁ = I · R₁ = 8 V</code> (điện tích mới <code>q\'₁ = 2 × 8 = 16 μC ⇒ q\'<sub>1M</sub> = −16 μC</code>); tụ <code>C₂</code> mắc song song với <code>R₂ = 20 Ω</code> chịu áp <code>U\'₂ = I · R₂ = 16 V</code> (điện tích mới <code>q\'₂ = 4 × 16 = 64 μC ⇒ q\'<sub>2M</sub> = +64 μC</code>).</p>' +
        '<p><b>Bước 3 (Tích phân định luật nút dòng điện Kirchhoff I tại nút M trong suốt thời gian chuyển mạch):</b> So sánh hai trạng thái trên từng bản nối vào nút <code>M</code>: bản phải của <code>C₁</code> tăng điện tích thêm <code>Δq<sub>1M</sub> = (−16) − (−32) = +16 μC</code>, đồng thời bản trái của <code>C₂</code> cũng tăng điện tích thêm <code>Δq<sub>2M</sub> = (+64) − (+32) = +32 μC</code>. Toàn bộ hai lượng điện tích này đều phải được cấp qua khóa <code>K</code>:</p>' +
        '<div class="math-block">|Δq| = |Δq<sub>1M</sub> + Δq<sub>2M</sub>| = |16 μC + 32 μC| = 48 μC &nbsp;&nbsp;(chảy từ nút N qua khóa K sang nút M)</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Theo dõi rạch ròi từng tụ (<code>C₁</code> phóng bớt <code>16 μC</code>, <code>C₂</code> nạp thêm <code>32 μC</code> cùng chiều qua khóa) khẳng định chắc chắn điện lượng dịch chuyển qua khóa là <code>|Δq| = 48 μC</code>.</p>'
    },

    '303-4': {
      tab: 'Cách 3: Định lý bình phương bước nhảy thế ½C(ΔU)²',
      title: 'Phương pháp đổi biến tích phân theo hiệu điện thế tụ u_C chứng minh định lý tổng quát Q = ½C(U₂ − U₁)² độc lập với R',
      html:
        '<p><b>Bước 1 (Biểu diễn công suất tỏa nhiệt tức thời qua biến trạng thái hiệu điện thế tụ u mà không cần giải theo t):</b> Chọn chiều dương hiệu điện thế trên tụ <code>u(t)</code> trùng với chiều thuận của nguồn <code>E = 20 V</code> ở vị trí cầu dao (2). Ngay tại thời điểm vừa gạt đảo cực nguồn, tụ mang hiệu điện thế ngược chiều <code>u₁ = −E = −20 V</code>; khi quá trình nạp đảo cực hoàn tất, tụ đạt hiệu điện thế <code>u₂ = +E = +20 V</code>. Ở mọi trạng thái trung gian có hiệu điện thế tụ <code>u ∈ [−E; +E]</code>, áp rơi trên điện trở <code>R</code> là <code>u<sub>R</sub> = E − u</code> và cường độ dòng điện trong mạch là <code>i = dq/dt = C · (du/dt)</code>.</p>' +
        '<p><b>Bước 2 (Đổi biến tích phân từ dt sang du khử hoàn toàn điện trở R khỏi nhiệt lượng Joule):</b> Vi phân nhiệt lượng tỏa ra trên điện trở trong khoảng thời gian vô cùng nhỏ <code>dt</code> là <code>δQ = u<sub>R</sub> · i · dt = (E − u) · C · (du/dt) · dt = C · (E − u) · du</code>. Lấy tích phân xác định trực tiếp từ hiệu điện thế đầu <code>u₁</code> tới hiệu điện thế cuối <code>u₂ = E</code>:</p>' +
        '<div class="math-block">Q = ∫<sub>u₁</sub><sup>E</sup> C · (E − u) du = ' + H.frac('1', '2') + ' · C · (E − u₁)² = ' + H.frac('1', '2') + ' · C · (u₂ − u₁)²</div>' +
        '<p><b>Bước 3 (Thay bước nhảy hiệu điện thế đảo cực ΔU = 40 V để tính ngay nhiệt lượng Q):</b> Vì hiệu điện thế trên tụ <code>C = 15 μF = 15 × 10⁻⁶ F</code> nhảy từ <code>u₁ = −20 V</code> lên <code>u₂ = +20 V</code> nên tổng bước nhảy thế là <code>ΔU = u₂ − u₁ = (+20) − (−20) = 40 V</code> (gấp đôi lần nạp từ <code>0</code> lên <code>E</code> nên nhiệt tỏa ra gấp <code>2² = 4</code> lần năng lượng tụ <code>3 mJ</code>, bất chấp <code>R = 40 Ω</code> hay bất kỳ giá trị dương nào khác):</p>' +
        '<div class="math-block">Q = ' + H.frac('1', '2') + ' × (15 × 10⁻⁶ F) × (40 V)² = 0.5 × 15 × 10⁻⁶ × 1600 = 0.012 J = 12 mJ</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Định lý bình phương bước nhảy điện thế <code>Q = ½C(ΔU)²</code> giải phóng hoàn toàn phép giải phương trình vi phân và cho đáp số chuẩn xác <code>Q = 12 mJ</code>.</p>'
    },

    '304-2': {
      tab: 'Cách 3: Không gian pha giao thoa φ(x)',
      title: 'Phương pháp ánh xạ tuyến tính từ trục tọa độ màn quan sát sang trục hiệu pha sóng Δφ = 13π rad',
      html:
        '<p><b>Bước 1 (Ánh xạ hai vị trí vân khảo sát trên màn sang trục hiệu pha giao thoa φ):</b> Chọn gốc tọa độ <code>x = 0</code> tại vân sáng trung tâm và chiều dương trục <code>Ox</code> hướng về phía vân sáng bậc 3. Tại mọi điểm <code>x</code> trên màn, hai sóng kết hợp từ <code>S₁, S₂</code> gặp nhau với hiệu pha <code>φ(x) = (2π ÷ λ) · (a · x ÷ L)</code>: tại vân sáng bậc 3 (cực đại cùng pha <code>k = +3</code>) hiệu pha bằng <code>φ₁ = +3 × 2π = +6π rad</code>; ở nửa màn đối diện (<code>x &lt; 0</code>), các vân tối ngược pha lần lượt có hiệu pha <code>−π, −3π, −5π, −7π</code>, nên vân tối thứ 4 ứng với <code>φ₂ = −(2 × 4 − 1)π = −7π rad</code>.</p>' +
        '<p><b>Bước 2 (Tính tổng bước nhảy hiệu pha Δφ và tốc độ biến thiên pha theo không gian κ_x):</b> Khi dịch chuyển dọc theo màn quan sát từ vân tối thứ 4 ở phía âm sang vân sáng bậc 3 ở phía dương, hiệu pha giao thoa tăng đơn điệu một lượng tổng cộng <code>Δφ = φ₁ − φ₂ = 6π − (−7π) = 13π rad</code> (nghĩa là đi qua đúng <code>13</code> bước nửa khoảng vân, mỗi bước lệch đúng <code>π rad</code>). Gradien pha dọc trục <code>Ox</code> là hằng số không gian:</p>' +
        '<div class="math-block">κ<sub>x</sub> = ' + H.frac('dφ', 'dx') + ' = ' + H.frac('2π · a', 'λ · L') + '</div>' +
        '<p><b>Bước 3 (Chia tổng bước nhảy pha cho gradien pha không gian để thu khoảng cách Δx):</b> Thay <code>a = 1.0 × 10⁻³ m</code>, <code>L = 2.0 m</code> và <code>λ = 0.60 × 10⁻⁶ m</code> vào tỉ số <code>Δx = Δφ ÷ κ<sub>x</sub></code>:</p>' +
        '<div class="math-block">Δx = ' + H.frac('13π', '(2π · a) ÷ (λ · L)') + ' = ' + H.frac('13', '2') + ' · ' + H.frac('λ · L', 'a') + ' = 6.5 × ' + H.frac('(0.60 × 10⁻⁶ m) × (2.0 m)', '1.0 × 10⁻³ m') + ' = 6.5 × 1.2 mm = 7.8 mm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Đếm trực tiếp tổng độ lệch pha <code>13π rad</code> giữa hai vân khác phía loại bỏ hoàn toàn nhầm lẫn chỉ số vân tối thứ 4 (<code>3.5</code> hay <code>4.5</code>) và cho chính xác <code>Δx = 7.8 mm</code>.</p>'
    },

    '304-3': {
      tab: 'Cách 3: Nguyên lý đẳng thời Fermat (t₁ = t₂)',
      title: 'Phương pháp cân bằng thời gian truyền sóng thực tế t₁ = t₂ từ hai khe tới vân trung tâm mới qua tốc độ v = c/n',
      html:
        '<p><b>Bước 1 (Tính trực tiếp độ trễ thời gian thực Δt của mặt sóng khi xuyên qua bản thủy tinh mỏng):</b> Gọi <code>c</code> là tốc độ ánh sáng trong không khí (xấp xỉ chân không). Bên trong bản thủy tinh chiết suất <code>n = 1.50</code> và bề dày <code>e = 12 μm</code> đặt sát sau khe <code>S₁</code>, ánh sáng truyền chậm lại với tốc độ pha <code>v = c ÷ n</code>, nên bị trễ hơn so với khi đi qua lớp không khí cùng bề dày <code>e</code> ở nhánh khe <code>S₂</code> một khoảng thời gian thực:</p>' +
        '<div class="math-block">Δt = ' + H.frac('e', 'v') + ' − ' + H.frac('e', 'c') + ' = ' + H.frac('n · e', 'c') + ' − ' + H.frac('e', 'c') + ' = ' + H.frac('(n − 1) · e', 'c') + ' = ' + H.frac('(1.50 − 1.00) × 12 μm', 'c') + ' = ' + H.frac('6.0 μm', 'c') + '</div>' +
        '<p><b>Bước 2 (Áp dụng điều kiện đẳng thời Fermat cho vân sáng trung tâm bậc không O\'):</b> Định nghĩa vật lí phổ quát của vân sáng trung tâm (điểm đồng pha cho mọi tần số sóng) là vị trí <code>O\'</code> trên màn mà hai mặt sóng xuất phát cùng lúc tại <code>S₁, S₂</code> truyền tới nơi ở <b>cùng một thời điểm</b> (<code>t₁ = t₂</code>). Vì nhánh <code>S₁</code> đã bị trễ thời gian <code>Δt</code> trong thủy tinh, điểm <code>O\'</code> phải dịch về phía khe <code>S₁</code> một đoạn <code>Δy</code> để quãng đường không khí từ <code>S₂</code> tới <code>O\'</code> dài hơn từ <code>S₁</code> tới <code>O\'</code> đúng bằng <code>d₂ − d₁ = c · Δt = 6.0 μm</code>.</p>' +
        '<p><b>Bước 3 (Kết hợp hệ thức hình học góc nhỏ d₂ − d₁ = a·Δy / L để rút độ dịch chuyển Δy):</b> Với <code>a = 1.2 mm = 1.2 × 10⁻³ m</code> và <code>L = 1.8 m</code> (tốc độ <code>c</code> tự khử hoàn toàn khỏi kết quả):</p>' +
        '<div class="math-block">' + H.frac('a · Δy', 'L') + ' = c · Δt = 6.0 μm &nbsp;&nbsp;⇒&nbsp;&nbsp; Δy = ' + H.frac('(6.0 × 10⁻⁶ m) × (1.8 m)', '1.2 × 10⁻³ m') + ' = 9.0 × 10⁻³ m = 9 mm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Nguyên lý đẳng thời Fermat giải thích từ gốc vật lí vì sao hệ vân dịch về phía khe có bản mỏng và cho kết quả chính xác <code>Δy = 9 mm</code>.</p>'
    },

    '304-4': {
      tab: 'Cách 3: Lưới cách đều trên trục số sóng 1/λ',
      title: 'Phương pháp biến đổi sang không gian số sóng σ = 1/λ biến phổ bức xạ cho vân sáng thành cấp số cộng cách đều',
      html:
        '<p><b>Bước 1 (Ánh xạ cửa sổ ánh sáng trắng từ miền bước sóng λ sang miền số sóng σ = 1/λ):</b> Trong quang phổ học giao thoa Fourier, thay vì giải bất phương trình có bậc nguyên <code>k</code> nằm ở mẫu số phi tuyến <code>λ = δ<sub>M</sub> ÷ k</code>, ta đổi sang biến <b>số sóng</b> <code>σ = 1 ÷ λ</code> (số chu kỳ sóng trên mỗi micromét). Khi bước sóng biến thiên liên tục từ biên đỏ <code>λ<sub>đỏ</sub> = 0.76 μm</code> đến biên tím <code>λ<sub>tím</sub> = 0.40 μm</code>, số sóng quét trên đoạn thẳng hữu hạn <code>[σ<sub>đỏ</sub>; σ<sub>tím</sub>]</code>:</p>' +
        '<div class="math-block">σ<sub>đỏ</sub> = ' + H.frac('1', '0.76 μm') + ' ≈ 1.3158 μm⁻¹, &nbsp;&nbsp;&nbsp; σ<sub>tím</sub> = ' + H.frac('1', '0.40 μm') + ' = 2.5000 μm⁻¹</div>' +
        '<p><b>Bước 2 (Biểu diễn các bức xạ cho vân sáng tại M thành một lưới điểm cách đều Δσ):</b> Tại điểm <code>M</code> cách vân trung tâm <code>x<sub>M</sub> = 7.2 mm</code> (với <code>a = 1.0 mm, L = 2.0 m</code>), hiệu đường đi hình học cố định là <code>δ<sub>M</sub> = (a · x<sub>M</sub>) ÷ L = (1.0 × 7.2) ÷ 2.0 = 3.6 μm</code>. Điều kiện cực đại giao thoa <code>δ<sub>M</sub> = k · λ</code> viết trong không gian số sóng trở thành cấp số cộng cách đều <code>σ<sub>k</sub> = 1 ÷ λ<sub>k</sub> = k · Δσ</code> với bước lưới cơ sở <code>Δσ = 1 ÷ δ<sub>M</sub> = (1 ÷ 3.6) μm⁻¹ ≈ 0.2778 μm⁻¹</code>.</p>' +
        '<p><b>Bước 3 (Đếm trực tiếp số nút lưới nguyên của răng lược số sóng nằm trong dải khả kiến):</b> Chia hai biên cửa sổ số sóng <code>[1/0.76; 1/0.40]</code> cho bước lưới <code>Δσ = 1/3.6</code> để tìm chỉ số nguyên đầu và cuối:</p>' +
        '<div class="math-block">' + H.frac('3.6', '0.76') + ' ≤ k ≤ ' + H.frac('3.6', '0.40') + ' &nbsp;&nbsp;⇔&nbsp;&nbsp; 4.737 ≤ k ≤ 9.000 &nbsp;&nbsp;⇒&nbsp;&nbsp; k ∈ {5, 6, 7, 8, 9} &nbsp;(có 9 − 5 + 1 = 5 bức xạ)</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phép biến đổi sang trục số sóng <code>1/λ</code> biến bài toán chồng chập phổ thành bài toán đếm răng lược cách đều chuẩn máy quang phổ và cho đúng <code>5 bức xạ</code> (<code>5</code>).</p>'
    },

    '305-2': {
      tab: 'Cách 3: Hệ quy chiếu phi quán tính gắn với đĩa',
      title: 'Phương pháp lực quán tính F_qt = −m·a_đĩa và điều kiện không mất trọng lượng biểu kiến trên mặt đĩa dao động',
      html:
        '<p><b>Bước 1 (Thiết lập gia tốc của hệ quy chiếu phi quán tính gắn cố định với chiếc đĩa M):</b> Chừng nào vật nhỏ <code>m = 0.5 kg</code> còn nằm tiếp xúc với đĩa <code>M = 1.0 kg</code>, hệ hai vật dao động điều hòa thẳng đứng trên lò xo <code>k = 150 N/m</code> với tần số góc chung <code>ω = √[k ÷ (M + m)] = √(150 ÷ 1.5) = 10 rad/s</code>. Chọn trục <code>Oy</code> thẳng đứng hướng lên (gốc <code>O</code> tại vị trí cân bằng tĩnh), nếu thả từ biên dưới <code>y(0) = −A</code> thì phương trình li độ và gia tốc của đĩa lần lượt là <code>y(t) = −A cos(ωt)</code> và <code>a<sub>y</sub>(t) = +ω² A cos(ωt)</code>.</p>' +
        '<p><b>Bước 2 (Cân bằng tĩnh của vật m trên đĩa dưới tác dụng của trọng trường biểu kiến g_eff):</b> Trong hệ quy chiếu gắn với đĩa, vật <code>m</code> đứng yên cân bằng dưới 3 lực dọc trục <code>Oy</code>: trọng lực <code>−m · g</code>, phản lực nâng của mặt đĩa <code>+N(t)</code> và lực quán tính <code>F<sub>qt,y</sub>(t) = −m · a<sub>y</sub>(t) = −m ω² A cos(ωt)</code>. Gom trọng lực với lực quán tính thành trọng lực biểu kiến hướng xuống <code>P<sub>eff</sub>(t) = m · g<sub>eff</sub>(t)</code>:</p>' +
        '<div class="math-block">N(t) = m · g<sub>eff</sub>(t) = m · [g + ω² A cos(ωt)]</div>' +
        '<p><b>Bước 3 (Áp dụng điều kiện không xuất hiện "âm trọng lượng" tại biên cao nhất cos(ωt) = −1):</b> Vì vật chỉ đặt tựa lên đĩa mà không dán dính nên mặt đĩa không thể kéo vật xuống (điều kiện tiếp xúc toàn thời gian là <code>N(t) ≥ 0 ⇔ g<sub>eff</sub>(t) ≥ 0</code> với mọi <code>t</code>). Tại biên trên cùng (<code>y = +A, cos(ωt) = −1</code>), lực quán tính hướng lên cực đại làm trọng trường biểu kiến giảm xuống mức thấp nhất <code>g<sub>eff,min</sub> = g − ω²A</code>:</p>' +
        '<div class="math-block">g − ω² A ≥ 0 &nbsp;&nbsp;⇒&nbsp;&nbsp; A ≤ ' + H.frac('g', 'ω²') + ' = ' + H.frac('10 m/s²', '100 rad²/s²') + ' = 0.10 m = 10 cm &nbsp;&nbsp;⇒&nbsp;&nbsp; A<sub>max</sub> = 10 cm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Góc nhìn trọng trường biểu kiến <code>g<sub>eff,min</sub> = 0</code> trong hệ quy chiếu gắn với đĩa làm sáng tỏ bản chất mất trọng lượng ở biên trên và chốt chính xác <code>A<sub>max</sub> = 10 cm</code>.</p>'
    },

    '305-3': {
      tab: 'Cách 3: Lập tỉ số họa âm lẻ tìm bước sóng thực',
      title: 'Phương pháp rút tỉ số tối giản f₁ : f₂ = 3 : 5 định danh trực tiếp số bó sóng thực trên dây và tính v = λ₁·f₁',
      html:
        '<p><b>Bước 1 (Định danh chính xác bậc cộng hưởng từ tỉ số tối giản hai tần số kế tiếp):</b> Trên sợi dây chiều dài <code>L = 1.5 m</code> có một đầu cố định (nút) và một đầu tự do (bụng), điều kiện sóng dừng bắt buộc chiều dài dây bằng một số nguyên dương lẻ lần một phần tư bước sóng, nên hai tần số cộng hưởng liên tiếp tỉ lệ với <b>hai số nguyên dương lẻ liên tiếp</b>: <code>f₁ : f₂ = (2k − 1) : (2k + 1)</code>. Lập tỉ số thực nghiệm từ đề bài:</p>' +
        '<div class="math-block">' + H.frac('f₁', 'f₂') + ' = ' + H.frac('45 Hz', '75 Hz') + ' = ' + H.frac('3', '5') + ' &nbsp;&nbsp;⇒&nbsp;&nbsp; 2k − 1 = 3 &nbsp;&nbsp;và&nbsp;&nbsp; 2k + 1 = 5</div>' +
        '<p><b>Bước 2 (Dựng cấu trúc bó sóng thực trên dây để tính trực tiếp hai bước sóng λ₁ và λ₂):</b> Vì cặp <code>(3; 5)</code> là cặp hai số lẻ liên tiếp duy nhất có tỉ số <code>3/5</code>, ở chế độ thứ nhất (<code>f₁ = 45 Hz</code>) trên dây hình thành đúng <code>3</code> phần tư bước sóng (<code>L = 3λ₁ ÷ 4</code>, gồm 1 bó nguyên và nửa bó đầu tự do); còn ở chế độ thứ hai (<code>f₂ = 75 Hz</code>) trên dây hình thành đúng <code>5</code> phần tư bước sóng (<code>L = 5λ₂ ÷ 4</code>). Từ <code>L = 1.5 m</code> ta giải thẳng bước sóng thực:</p>' +
        '<div class="math-block">λ₁ = ' + H.frac('4 · L', '3') + ' = ' + H.frac('4 × 1.5 m', '3') + ' = 2.0 m, &nbsp;&nbsp;&nbsp; λ₂ = ' + H.frac('4 · L', '5') + ' = ' + H.frac('4 × 1.5 m', '5') + ' = 1.2 m</div>' +
        '<p><b>Bước 3 (Tính và kiểm chứng chéo tốc độ truyền sóng v = λ · f trên cả hai họa âm):</b> Nhân trực tiếp bước sóng với tần số tương ứng:</p>' +
        '<div class="math-block">v = λ₁ · f₁ = (2.0 m) × (45 Hz) = 90 m/s &nbsp;&nbsp;(kiểm tra chéo: λ₂ · f₂ = 1.2 × 75 = 90 m/s)</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phép rút tỉ số số lẻ liên tiếp <code>45 : 75 = 3 : 5</code> vừa kiểm định tính tự nhất quán vật lí của điều kiện biên tự do, vừa xác định trực tiếp <code>v = 90 m/s</code>.</p>'
    },

    '305-4': {
      tab: 'Cách 3: Cơ năng gốc độ dãn thực Δl của lò xo',
      title: 'Phương pháp lập phương trình bậc hai của quãng đường đi xuống biên dưới từ bảo toàn cơ năng đàn hồi – trọng trường gốc',
      html:
        '<p><b>Bước 1 (Xác định độ dãn sẵn Δl₁ của lò xo và vận tốc V ngay sau va chạm mềm):</b> Trước khi đất sét chạm tới, đĩa <code>M = 2.05 kg</code> nằm cân bằng làm lò xo <code>k = 90 N/m</code> đã dãn sẵn một đoạn <code>Δl₁ = M · g ÷ k</code> (tức <code>k · Δl₁ = M · g = 20.5 N</code>). Đất sét <code>m = 0.45 kg</code> rơi tự do từ <code>h = 0.80 m</code> đạt tốc độ <code>v₀ = √(2gh) = √(2 × 10 × 0.80) = 4.0 m/s</code>; va chạm mềm cực ngắn giữ nguyên độ dãn tức thời <code>Δl₁</code> và truyền cho khối tổng <code>M<sub>t</sub> = 2.05 + 0.45 = 2.50 kg</code> vận tốc hướng xuống <code>V = (m · v₀) ÷ M<sub>t</sub> = (0.45 × 4.0) ÷ 2.50 = 0.72 m/s</code>.</p>' +
        '<p><b>Bước 2 (Viết bảo toàn cơ năng vật lí gốc từ vị trí va chạm xuống điểm dừng thấp nhất):</b> Gọi <code>s &gt; 0</code> là quãng đường hệ đi xuống thêm kể từ vị trí va chạm cho tới biên dưới cùng (nơi vận tốc bằng <code>0</code> và lò xo đạt độ dãn cực đại <code>Δl<sub>max</sub> = Δl₁ + s</code>). Độ giảm động năng cộng độ giảm thế năng trọng trường <code>M<sub>t</sub> · g · s</code> bằng đúng độ tăng thế năng đàn hồi thực của lò xo:</p>' +
        '<div class="math-block">' + H.frac('1', '2') + ' M<sub>t</sub> V² + (M + m) g s = ' + H.frac('1', '2') + ' k (Δl₁ + s)² − ' + H.frac('1', '2') + ' k Δl₁² = (k Δl₁) s + ' + H.frac('1', '2') + ' k s²</div>' +
        '<p><b>Bước 3 (Giải tam thức bậc hai tìm s và suy ra biên độ A từ độ dãn cực đại):</b> Thay <code>k Δl₁ = M g</code> vào chuyển vế được <code>½ k s² − (m g) s − ½ M<sub>t</sub> V² = 0</code>. Thay số chuẩn SI (<code>45 s² − 4.5 s − 0.648 = 0 ⇔ s² − 0.10 s − 0.0144 = 0</code>) cho nghiệm dương duy nhất:</p>' +
        '<div class="math-block">s = 0.05 + √(0.05² + 0.0144) = 0.05 + 0.13 = 0.18 m = 18 cm &nbsp;&nbsp;⇒&nbsp;&nbsp; A = s − ' + H.frac('m g', 'k') + ' = 18 cm − 5 cm = 13 cm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Lập trực tiếp cân bằng thế năng đàn hồi thực và thế năng trọng trường (không cần giả thiết trước công thức thế năng quy ước quanh VTCB mới) vẫn hội tụ chính xác tại <code>A = 13 cm</code>.</p>'
    },

    '306-2': {
      tab: 'Cách 3: Chiều dài con lắc tương đương khi L → 0',
      title: 'Phương pháp hiệu chuẩn hằng số trọng trường từ đạo hàm d(T²)/dL và xét giới hạn vật lí dây treo sát mép cầu L = 0',
      html:
        '<p><b>Bước 1 (Hiệu chuẩn hằng số trọng trường thực nghiệm tại nơi đặt con lắc từ đạo hàm d(T²)/dL):</b> Chiều dài hiệu dụng từ điểm treo cố định tới tâm khối của quả cầu đồng chất bán kính <code>r</code> là <code>ℓ = L + r</code>, nên bình phương chu kỳ dao động nhỏ thỏa mãn <code>T² = (4π² ÷ g) · (L + r)</code>. Lấy đạo hàm theo biến chiều dài dây <code>L</code> và đối chiếu với đường hồi quy thực nghiệm <code>T² = 4.00 · L + 0.12</code> (hệ SI), ta xác định được chính xác tỉ số trọng trường tại phòng thí nghiệm:</p>' +
        '<div class="math-block">' + H.frac('d(T²)', 'dL') + ' = ' + H.frac('4π²', 'g') + ' = 4.00 s²/m &nbsp;&nbsp;⇒&nbsp;&nbsp; ' + H.frac('g', '4π²') + ' = ' + H.frac('1', '4.00') + ' = 0.250 m/s² &nbsp;&nbsp;(tức g = π² ≈ 9.87 m/s²)</div>' +
        '<p><b>Bước 2 (Xét trạng thái giới hạn vật lí khi rút ngắn dây tới sát mép trên quả cầu L → 0):</b> Thay giá trị biên <code>L = 0 m</code> vào phương trình hồi quy thực nghiệm, ta thu được bình phương chu kỳ giới hạn <code>T₀² = 4.00 × 0 + 0.12 = 0.12 s²</code> (ứng với chu kỳ dao động <code>T₀ = √0.12 ≈ 0.3464 s</code> khi điểm treo nằm ngay sát đỉnh trên của quả cầu).</p>' +
        '<p><b>Bước 3 (Giải bán kính r như chiều dài con lắc đơn tương đương có chu kỳ T₀):</b> Trong mô hình con lắc chất điểm tập trung tại tâm cầu (khi dữ kiện đo ở miền <code>L ≫ r</code> khiến số hạng mômen quán tính riêng <code>2r²/(5ℓ)</code> của cầu đặc bỏ qua được), ở giới hạn <code>L = 0</code> chiều dài từ điểm treo tới tâm cầu bằng đúng bán kính <code>ℓ₀ = r</code>:</p>' +
        '<div class="math-block">r = ℓ₀ = (' + H.frac('g', '4π²') + ') · T₀² = (0.250 m/s²) × (0.12 s²) = 0.030 m = 3 cm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Quy đổi tung độ gốc <code>T₀² = 0.12 s²</code> qua hằng số trọng trường đã hiệu chuẩn <code>g/(4π²) = 0.250 m/s²</code> cho ngay bán kính quả cầu <code>r = 3 cm</code>.</p>'
    },

    '306-3': {
      tab: 'Cách 3: Chuỗi Taylor đạo hàm riêng hai biến (L, t)',
      title: 'Phương pháp khai triển tuyến tính Taylor hai biến đo trực tiếp g(L, t) = 4π²N²L/t² qua ma trận độ nhạy đạo hàm riêng',
      html:
        '<p><b>Bước 1 (Thiết lập hàm đo gián tiếp hai biến g(L, t) theo các đại lượng đo trực tiếp độc lập):</b> Trong phòng thí nghiệm, học sinh không đo trực tiếp <code>T</code> mà đo chiều dài <code>L = 1.000 ± 0.004 m</code> và tổng thời gian của <code>N = 50</code> chu kỳ là <code>t = 100.0 ± 0.3 s</code>. Thay <code>T = t ÷ N</code> vào công thức con lắc đơn, hàm xử lý số liệu gốc là <code>g(L, t) = 4π² N² L ÷ t²</code>, có giá trị trung tâm giữ nguyên dạng chữ chính xác theo <code>π²</code> là:</p>' +
        '<div class="math-block">g₀ = g(L₀, t₀) = ' + H.frac('4π² × 50² × 1.000 m', '(100.0 s)²') + ' = ' + H.frac('10000 π²', '10000') + ' = π² m/s² &nbsp;&nbsp;(≈ 9.8696 m/s²)</div>' +
        '<p><b>Bước 2 (Tính tường minh hai hệ số độ nhạy đạo hàm riêng ∂g/∂L và ∂g/∂t tại điểm trung tâm):</b> Lấy đạo hàm riêng bậc nhất của <code>g(L, t)</code> theo từng biến đo độc lập tại <code>(L₀ = 1.000 m, t₀ = 100.0 s)</code>:</p>' +
        '<div class="math-block">' + H.frac('∂g', '∂L') + ' = ' + H.frac('4π² N²', 't₀²') + ' = π² s⁻², &nbsp;&nbsp;&nbsp; ' + H.frac('∂g', '∂t') + ' = −' + H.frac('8π² N² L₀', 't₀³') + ' = −' + H.frac('2π²', '100.0') + ' = −0.020 π² m/s³</div>' +
        '<p><b>Bước 3 (Tổng hợp sai số tuyệt đối cực đại Δg_max theo khai triển Taylor bậc nhất và chuẩn hóa sang %):</b> Cộng đóng góp tuyệt đối xấu nhất của hai kênh đo <code>Δg<sub>max</sub> = |∂g/∂L| · ΔL + |∂g/∂t| · Δt</code> rồi chia cho <code>g₀ = π²</code> (nhân tử <code>π²</code> tự giản ước tuyệt đối không dính sai số làm tròn số thập phân):</p>' +
        '<div class="math-block">Δg<sub>max</sub> = (π² × 0.004) + (0.020 π² × 0.3) = 0.010 π² m/s² &nbsp;&nbsp;⇒&nbsp;&nbsp; δg = ' + H.frac('0.010 π²', 'π²') + ' × 100% = 1.0% = 1%</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phân tích độ nhạy đạo hàm riêng hai biến cho thấy kênh bấm giây đóng góp <code>0.006π²</code> (chiếm <code>60%</code> tổng sai số) và chốt chính xác sai số tỉ đối cực đại <code>δg = 1%</code>.</p>'
    },

    '306-4': {
      tab: 'Cách 3: Độ vượt pha Fresnel mỗi chu kỳ chuẩn',
      title: 'Phương pháp véc-tơ quay hoạt nghiệm Fresnel tính góc vượt pha tích lũy δφ = 2π/N sau mỗi nhịp đồng hồ chuẩn',
      html:
        '<p><b>Bước 1 (Thiết lập góc vượt pha hoạt nghiệm δφ của con lắc khảo sát sau mỗi nhịp chuẩn T₀):</b> Biểu diễn dao động điều hòa của hai con lắc bằng hai véc-tơ Fresnel quay đều ngược chiều kim đồng hồ trên đường tròn pha với tốc độ góc <code>ω₀ = 2π ÷ T₀</code> và <code>ω = 2π ÷ T</code> (với <code>ω &gt; ω₀</code> vì con lắc khảo sát dao động nhanh hơn). Nếu "chụp ảnh hoạt nghiệm" hệ đúng vào mỗi thời điểm con lắc chuẩn đi qua VTCB theo chiều dương (cách nhau từng nhịp <code>T₀ = 2.00 s</code>), véc-tơ con lắc chuẩn đứng yên tại pha <code>0</code> còn véc-tơ khảo sát mỗi nhịp lại tiến vượt lên trước một góc không đổi:</p>' +
        '<div class="math-block">δφ = (ω − ω₀) · T₀ = (' + H.frac('2π', 'T') + ' − ' + H.frac('2π', 'T₀') + ') · T₀ = 2π · (' + H.frac('T₀', 'T') + ' − 1)</div>' +
        '<p><b>Bước 2 (Điều kiện khép kín một vòng tròn pha 2π tại lần trùng phùng cùng chiều kế tiếp gần nhất):</b> Hai con lắc chỉ trùng phùng <b>cùng chiều</b> trở lại khi véc-tơ khảo sát trong ảnh hoạt nghiệm quay vượt đủ một vòng tròn nguyên vẹn <code>2π rad</code> để chập khít lên véc-tơ chuẩn lần đầu tiên (lưu ý khi mới vượt <code>π rad</code> ở nhịp thứ <code>24.5</code>, hai con lắc đi qua VTCB <i>ngược chiều</i> nhau!). Với <code>N = 49</code> dao động chuẩn:</p>' +
        '<div class="math-block">N · δφ = 2π &nbsp;&nbsp;⇔&nbsp;&nbsp; 49 × 2π · (' + H.frac('T₀', 'T') + ' − 1) = 2π &nbsp;&nbsp;⇒&nbsp;&nbsp; ' + H.frac('T₀', 'T') + ' = 1 + ' + H.frac('1', '49') + ' = ' + H.frac('50', '49') + '</div>' +
        '<p><b>Bước 3 (Giải chu kỳ T và kiểm chứng độ trượt thời gian mỗi nhịp):</b> Thay <code>T₀ = 2.00 s</code> vào tỉ số vừa chứng minh:</p>' +
        '<div class="math-block">T = ' + H.frac('49', '50') + ' × 2.00 s = 0.98 × 2.00 s = 1.96 s &nbsp;&nbsp;(mỗi nhịp 2.00 s vượt sớm 0.04 s; sau 49 nhịp vượt đủ 49 × 0.04 = 1.96 s = 1T)</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phương pháp hoạt nghiệm véc-tơ quay Fresnel tránh hoàn toàn nhầm lẫn trùng phùng ngược chiều và xác định chính xác chu kỳ <code>T = 1.96 s</code>.</p>'
    },

    '307-2': {
      tab: 'Cách 3: Tam giác véc-tơ vận tốc – độ dời',
      title: 'Phương pháp khép kín tam giác véc-tơ độ dời r = v₀t + ½gt² và điều kiện biệt thức Δ\' ≥ 0 không cần góc ném',
      html:
        '<p><b>Bước 1 (Dựng tam giác véc-tơ độ dời khép kín tại thời điểm vật chạm sườn đồi):</b> Gọi <code>t &gt; 0</code> là thời gian bay tới điểm rơi trên sườn đồi cách chân dốc một khoảng <code>L</code> dọc theo mặt nghiêng góc <code>β = 30°</code>. Chuyển vế phương trình động học véc-tơ ' + H.vec('v₀') + '<code>t = </code>' + H.vec('r') + '<code> − ½</code>' + H.vec('g') + '<code>t²</code>: ba véc-tơ này khép thành một tam giác có cạnh độ dời dọc đồi <code>r = L</code>, cạnh rơi tự do thẳng đứng <code>u = ½gt²</code> (véc-tơ <code>−½</code>' + H.vec('g') + '<code>t²</code> hướng thẳng đứng lên trên nên hợp với sườn đồi góc nhọn <code>90° − β</code>, tức góc xen giữa hai cạnh <code>L</code> và <code>u</code> trong tam giác cộng véc-tơ là góc tù <code>90° + β</code>) và cạnh đối diện bằng <code>v₀t</code>.</p>' +
        '<p><b>Bước 2 (Áp dụng Định lý Cosin đưa bài toán về phương trình bậc hai theo biến u = ½gt²):</b> Trong tam giác véc-tơ trên, định lý hàm số Cosin với <code>cos(90° + β) = −sin β</code> cho <code>(v₀t)² = L² + u² + 2 L u sin β</code>. Thay <code>t² = 2u ÷ g</code> vào vế trái rồi thu gọn thành tam thức bậc hai theo ẩn dương <code>u</code>:</p>' +
        '<div class="math-block">u² + 2 · (L sin β − ' + H.frac('v₀²', 'g') + ') · u + L² = 0</div>' +
        '<p><b>Bước 3 (Điều kiện tồn tại nghiệm thực dương Δ\' ≥ 0 cho thẳng tầm xa cực đại L_max):</b> Để tồn tại quỹ đạo thực chạm mốc <code>L</code> trên đồi (<code>u &gt; 0</code>), tổng hai nghiệm phải dương (<code>v₀²/g − L sin β &gt; 0</code>) và biệt thức thu gọn phải không âm <code>Δ\' = (v₀²/g − L sin β)² − L² ≥ 0 ⇔ v₀²/g − L sin β ≥ L</code>:</p>' +
        '<div class="math-block">L ≤ ' + H.frac('v₀²', 'g · (1 + sin β)') + ' &nbsp;&nbsp;⇒&nbsp;&nbsp; L<sub>max</sub> = ' + H.frac('(30 m/s)²', '(10 m/s²) × (1 + sin 30°)') + ' = ' + H.frac('900', '15') + ' = 60 m</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phương pháp tam giác véc-tơ độ dời Savchenko bỏ qua hoàn toàn tham số góc ném, đồng thời tại dấu bằng <code>Δ\' = 0</code> cho luôn tam giác cân <code>u = ½gt² = L = 60 m</code> và khẳng định <code>L<sub>max</sub> = 60 m</code>.</p>'
    },

    '307-3': {
      tab: 'Cách 3: Khảo sát cực tiểu hàm T(θ) toàn vòng',
      title: 'Phương pháp thiết lập hàm lực căng tổng quát T(θ) = T_đáy − 3mg(1 − cos θ) chứng minh điều kiện căng toàn cục',
      html:
        '<p><b>Bước 1 (Thiết lập động năng và lực hướng tâm tại góc lệch bất kỳ θ tính từ đáy vòng tròn):</b> Xét quả cầu <code>m = 0.50 kg</code> tại vị trí bất kỳ trên quỹ đạo tròn bán kính <code>ℓ = 0.80 m</code> có dây treo hợp với phương thẳng đứng hướng xuống góc <code>θ ∈ [0; 2π]</code>. Tại đáy thấp nhất (<code>θ = 0</code>), định luật II Newton cho <code>mv₀² ÷ ℓ = T<sub>đáy</sub> − mg</code>. Khi lên tới độ cao <code>h(θ) = ℓ(1 − cos θ)</code>, bảo toàn cơ năng cho biểu thức gia tốc hướng tâm nhân khối lượng tại góc <code>θ</code>:</p>' +
        '<div class="math-block">' + H.frac('m · v(θ)²', 'ℓ') + ' = ' + H.frac('m · v₀²', 'ℓ') + ' − 2mg(1 − cos θ) = T<sub>đáy</sub> − mg − 2mg(1 − cos θ)</div>' +
        '<p><b>Bước 2 (Xây dựng hàm lực căng toàn cục T(θ) và chứng minh cực tiểu tuyệt đối tại đỉnh θ = π):</b> Chiếu định luật II Newton lên phương bán kính hướng vào tâm quay <code>O</code> tại góc <code>θ</code> ta có <code>T(θ) − mg cos θ = mv(θ)² ÷ ℓ</code>. Thay hệ thức ở Bước 1 vào và nhóm nhân tử <code>(1 − cos θ)</code>:</p>' +
        '<div class="math-block">T(θ) = mg cos θ + T<sub>đáy</sub> − mg − 2mg(1 − cos θ) = T<sub>đáy</sub> − 3mg(1 − cos θ)</div>' +
        '<p><b>Bước 3 (Giải điều kiện dây luôn căng ở mọi vị trí trên toàn bộ vòng tròn min T(θ) ≥ 0):</b> Vì <code>−1 ≤ cos θ ≤ 1</code> nên đại lượng <code>(1 − cos θ)</code> tăng đơn điệu chặt từ <code>0</code> (ở đáy <code>θ = 0</code>) lên giá trị cực đại bằng <code>2</code> tại đỉnh cao nhất <code>θ = π</code>. Nhờ đó, điều kiện <code>T(θ) ≥ 0</code> tại <i>mọi điểm</i> trên vòng tròn tương đương chính xác với <code>T<sub>min</sub> = T(π) = T<sub>đáy</sub> − 6mg ≥ 0</code>:</p>' +
        '<div class="math-block">T<sub>đáy,min</sub> = 6 · m · g = 6 × (0.50 kg) × (10 m/s²) = 30 N</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Hàm tường minh <code>T(θ) = T<sub>đáy</sub> − 3mg(1 − cos θ)</code> chứng minh chặt chẽ rằng một khi đỉnh <code>θ = π</code> không chùng thì không có bất kỳ vị trí trung gian nào bị chùng dây, chốt <code>T<sub>đáy,min</sub> = 30 N</code>.</p>'
    },

    '307-4': {
      tab: 'Cách 3: Gradien áp suất trong hệ quy chiếu Đất',
      title: 'Phương pháp giải thuần túy trong hệ quy chiếu quán tính mặt đất qua độ chênh áp suất khí ∂p/∂x = −ρ₀a',
      html:
        '<p><b>Bước 1 (Tính hai thành phần lực đẩy chất lưu của không khí lên bóng bay trong hệ quy chiếu mặt đất):</b> Chọn hệ quy chiếu quán tính gắn với mặt đất (<code>Ox</code> ngang theo chiều tàu tăng tốc <code>a = 7.5 m/s²</code>, <code>Oy</code> thẳng đứng hướng lên). Để khối không khí (<code>ρ₀ = 1.25 kg/m³</code>) bị nhốt trong toa tàu kín cùng gia tốc ngang <code>a</code>, áp suất không khí ở phía đuôi toa phải lớn hơn phía đầu toa với gradien <code>∂p/∂x = −ρ₀ a</code> (bên cạnh gradien thủy tĩnh đứng <code>∂p/∂y = −ρ₀ g</code>). Hợp lực áp suất không khí tác dụng lên thể tích bóng <code>V = 8.0 × 10⁻³ m³</code> sinh ra đồng thời lực đẩy thẳng đứng hướng lên và lực đẩy ngang hướng về phía trước:</p>' +
        '<div class="math-block">F<sub>đẩy,y</sub> = ρ₀ V g = 1.25 × 8.0×10⁻³ × 10 = 100 mN, &nbsp;&nbsp;&nbsp; F<sub>đẩy,x</sub> = ρ₀ V a = 1.25 × 8.0×10⁻³ × 7.5 = 75 mN</div>' +
        '<p><b>Bước 2 (Áp dụng Định luật II Newton trong hệ quy chiếu Đất cho quả bóng m = 4.0 g đang có gia tốc a):</b> Khi sợi dây đã nghiêng ổn định đối với toa, đối với mặt đất quả bóng (<code>m = 4.0 × 10⁻³ kg</code>) có gia tốc ngang <code>a<sub>x</sub> = a = 7.5 m/s²</code> và gia tốc đứng <code>a<sub>y</sub> = 0</code>. Gọi <code>T<sub>x</sub>, T<sub>y</sub></code> là hai hình chiếu lực căng dây kéo giữ bóng lại:</p>' +
        '<div class="math-block">|T<sub>y</sub>| = F<sub>đẩy,y</sub> − m g = 100 − 40 = 60 mN, &nbsp;&nbsp;&nbsp; |T<sub>x</sub>| = F<sub>đẩy,x</sub> − m a = 75 − 30 = 45 mN</div>' +
        '<p><b>Bước 3 (Tổng hợp Pitago hai thành phần lực căng vuông góc T_x và T_y):</b> Vì <code>F<sub>đẩy,x</sub> = 75 mN</code> vượt trội lực cần thiết <code>m a = 30 mN</code> để tăng tốc riêng khối lượng bóng, bóng bị không khí đẩy nhào về phía trước khiến dây nghiêng trước một góc <code>tan α = 45/60 = 3/4</code> và căng với độ lớn:</p>' +
        '<div class="math-block">T = √(|T<sub>x</sub>|² + |T<sub>y</sub>|²) = √(45² + 60²) = 15 × √(3² + 4²) = 75 mN</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Giải hoàn toàn trong hệ quy chiếu quán tính mặt đất mà không dùng lực quán tính vẫn giải thích trọn vẹn cơ chế gradien áp suất đẩy bóng chúi về trước và thu đúng <code>T = 75 mN</code>.</p>'
    },

    '308-2': {
      tab: 'Cách 3: Cấp số cộng bình phương bán kính bán nguyệt',
      title: 'Phương pháp quy đổi hiệu điện thế tĩnh điện tương đương U_tđ = 4.00 MV và đếm số quỹ đạo bán nguyệt r_m²',
      html:
        '<p><b>Bước 1 (Quy đổi động năng đầu ra sang tổng hiệu điện thế tĩnh điện một chiều tương đương U_tđ):</b> Theo định nghĩa cơ bản của năng lượng hạt mang điện nguyên tố <code>q = +e</code> xuất phát từ trạng thái nghỉ, để hạt proton đạt động năng cuối <code>K<sub>max</sub> = 4.00 MeV = 4.00 × 10⁶ eV</code>, tổng độ sụt thế điện trường tích lũy qua mọi lần vượt khe phải đúng bằng hiệu điện thế của một máy gia tốc tĩnh điện thẳng khổng lồ:</p>' +
        '<div class="math-block">U<sub>tđ</sub> = ' + H.frac('K<sub>max</sub>', 'e') + ' = ' + H.frac('4.00 × 10⁶ eV', 'e') + ' = 4.00 × 10⁶ V = 4000 kV</div>' +
        '<p><b>Bước 2 (Đếm tổng số nửa vòng tròn bán nguyệt M qua quy luật dãy bình phương bán kính từ trường):</b> Bên trong mỗi cực hộp rỗng chữ D (đẳng thế, chỉ có từ trường đều <code>B</code> vuông góc mặt quỹ đạo), lực từ không sinh công nên proton bay theo từng nửa đường tròn. Sau lần vượt khe đồng bộ thứ <code>m</code> (<code>m = 1, 2, ..., M</code>, mỗi lần nhận đúng điện thế đỉnh <code>U₀ = 25.0 kV</code>), bán kính nửa vòng tròn thứ <code>m</code> tuân theo cấp số cộng bình phương <code>r<sub>m</sub>² = [2 m<sub>p</sub> ÷ (e B²)] · (m U₀) = m · r₁²</code>. Tổng số lần vượt khe (cũng là tổng số cung bán nguyệt) cần thiết để tích lũy đủ <code>U<sub>tđ</sub> = M · U₀</code> là:</p>' +
        '<div class="math-block">M = ' + H.frac('U<sub>tđ</sub>', 'U₀') + ' = ' + H.frac('4000 kV', '25.0 kV') + ' = 160 lần vượt khe &nbsp;&nbsp;(tức 160 nửa vòng tròn bán nguyệt)</div>' +
        '<p><b>Bước 3 (Ghép hai cung bán nguyệt đối diện thành số vòng quay tròn hoàn chỉnh 360°):</b> Cứ mỗi <code>2</code> cung bán nguyệt nối tiếp trong hai hộp chữ D hợp thành đúng <code>1</code> vòng quay hoàn chỉnh <code>360°</code>:</p>' +
        '<div class="math-block">N = ' + H.frac('M', '2') + ' = ' + H.frac('160', '2') + ' = 80 vòng</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Theo dõi chuỗi <code>160</code> cung bán nguyệt mở rộng bán kính theo quy luật <code>r<sub>m</sub> = √m · r₁</code> (tăng <code>√160 ≈ 12.65</code> lần) xác nhận chính xác tổng số vòng quay là <code>N = 80 vòng</code> (<code>80</code>).</p>'
    },

    '308-3': {
      tab: 'Cách 3: Hệ quy chiếu trôi dọc từ trường (v_∥)',
      title: 'Phương pháp biến đổi Galileo sang hệ quy chiếu quán tính trượt dọc đường sức từ biến quỹ đạo xoắn ốc thành đường tròn phẳng',
      html:
        '<p><b>Bước 1 (Biến đổi sang hệ quy chiếu quán tính K\' chuyển động thẳng đều dọc theo đường sức từ B):</b> Trong khuôn khổ cơ học cổ điển của đề bài, chọn hệ quy chiếu quán tính <code>K\'</code> trượt dọc song song với vectơ cảm ứng từ ' + H.vec('B') + ' với vận tốc không đổi <code>u = v cos α = v cos 30°</code>. Vì vận tốc trượt ' + H.vec('u') + ' song song với ' + H.vec('B') + ' nên tích có hướng ' + H.vec('u') + '<code> × </code>' + H.vec('B') + '<code> = </code>' + H.vec('0') + ': trong hệ quy chiếu <code>K\'</code> hoàn toàn <b>không xuất hiện điện trường cảm ứng</b> (<code>E\' = 0</code>) và từ trường vẫn giữ nguyên độ lớn <code>B = 2.50 × 10⁻³ T</code>!</p>' +
        '<p><b>Bước 2 (Đưa quỹ đạo xoắn ốc 3 chiều về quỹ đạo đường tròn phẳng 2 chiều trong hệ K\'):</b> Trong hệ quy chiếu <code>K\'</code>, thành phần vận tốc dọc trục từ trường của electron bằng <code>v\'<sub>∥</sub> = v cos 30° − u = 0</code>, nên electron chuyển động trọn vẹn trong một mặt phẳng cố định vuông góc với ' + H.vec('B') + ' với tốc độ không đổi:</p>' +
        '<div class="math-block">v\' = |' + H.vec('v') + ' × ' + H.vec('b̂') + '| = v · sin 30° = (3.52 × 10⁷ m/s) × 0.50 = 1.76 × 10⁷ m/s</div>' +
        '<p><b>Bước 3 (Tích phân trực tiếp phương trình véc-tơ Lorentz tìm bán kính mặt trụ bất biến R):</b> Mặt trụ tròn xoay chứa đường xoắn ốc trong phòng thí nghiệm có trục song song với phương tịnh tiến của <code>K\'</code> nên có bán kính <code>R</code> trùng khít với bán kính đường tròn phẳng trong <code>K\'</code>. Tích phân phương trình véc-tơ <code>m(d</code>' + H.vec('v\'') + '<code>/dt) = −e(d</code>' + H.vec('r\'') + '<code>/dt × </code>' + H.vec('B') + '<code>)</code> quanh tâm vòng tròn cho độ lớn <code>v\' = (e/m) · B · R</code>:</p>' +
        '<div class="math-block">R = ' + H.frac('v\'', '(e/m) · B') + ' = ' + H.frac('1.76 × 10⁷ m/s', '(1.76 × 10¹¹ C/kg) × (2.50 × 10⁻³ T)') + ' = ' + H.frac('10⁻⁴', '2.50 × 10⁻³') + ' m = 0.040 m = 4 cm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Hệ quy chiếu quán tính trượt dọc đường sức từ khử gọn chuyển động trục thứ ba mà không làm biến đổi trường điện từ, cho ngay bán kính trụ xoắn <code>R = 4 cm</code>.</p>'
    },

    '308-4': {
      tab: 'Cách 3: Cân bằng lực từ Ampe trên lát cắt vĩ mô',
      title: 'Phương pháp cân bằng lực từ Ampe vĩ mô lên toàn bộ đám mây hạt tải trong lát cắt mẫu mà không cần vận tốc trôi v_d',
      html:
        '<p><b>Bước 1 (Tính tổng điện tích hạt tải tự do trong một lát cắt vĩ mô của bản bán dẫn qua mật độ mặt σ_q):</b> Thay vì phải lập công thức vi mô chứa vận tốc trôi trung bình <code>v<sub>d</sub></code>, ta xét trực tiếp một đoạn bản bán dẫn chiều dài <code>ΔL</code>, bề rộng ngang <code>w</code> và bề dày dọc theo từ trường <code>d = 0.50 mm = 5.0 × 10⁻⁴ m</code>. Mật độ điện tích hạt tải tự do tính trên một đơn vị diện tích mặt bản là <code>σ<sub>q</sub> = n · e · d</code>, nên tổng độ lớn điện tích chuyển động bên trong đoạn dài <code>ΔL</code> là:</p>' +
        '<div class="math-block">|Q| = (n · e · d) · w · ΔL, &nbsp;&nbsp;với&nbsp; σ<sub>q</sub> = n e d = (2.50×10²¹) × (1.60×10⁻¹⁹) × (5.0×10⁻⁴) = 0.200 C/m²</div>' +
        '<p><b>Bước 2 (Thiết lập tổng lực từ Ampe vĩ mô và tổng lực tĩnh điện Hall trên toàn bộ đám mây |Q|):</b> Khi dòng điện <code>I = 40 mA = 0.040 A</code> chạy dọc đoạn dài <code>ΔL</code> vuông góc với từ trường đều <code>B = 0.80 T</code>, tổng lực từ Lorentz cộng gộp lên toàn bộ đám mây hạt tải chính là lực từ Ampe vĩ mô <code>F<sub>từ</sub> = I · ΔL · B</code> dồn ngang về một mép bản. Ở trạng thái dừng ổn định, hiệu điện thế Hall <code>U<sub>H</sub></code> giữa hai mép rộng <code>w</code> tạo điện trường ngang <code>E<sub>H</sub> = U<sub>H</sub> ÷ w</code> tác dụng tổng lực điện cân bằng ngược lại lên <code>|Q|</code> (bề rộng <code>w</code> tự khử tức khắc!):</p>' +
        '<div class="math-block">F<sub>điện</sub> = |Q| · ' + H.frac('U<sub>H</sub>', 'w') + ' = (σ<sub>q</sub> · w · ΔL) · ' + H.frac('U<sub>H</sub>', 'w') + ' = σ<sub>q</sub> · ΔL · U<sub>H</sub></div>' +
        '<p><b>Bước 3 (Cân bằng F_điện = F_từ khử ΔL và tính ngay hiệu điện thế Hall U_H):</b> Cho <code>σ<sub>q</sub> · ΔL · U<sub>H</sub> = I · ΔL · B</code>:</p>' +
        '<div class="math-block">U<sub>H</sub> = ' + H.frac('I · B', 'σ<sub>q</sub>') + ' = ' + H.frac('(0.040 A) × (0.80 T)', '0.200 C/m²') + ' = ' + H.frac('0.032', '0.200') + ' V = 0.160 V = 160 mV</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Cân bằng lực từ Ampe vĩ mô qua mật độ điện tích lá mỏng 2D <code>σ<sub>q</sub> = n·e·d = 0.200 C/m²</code> đi thẳng tới hiệu điện thế Hall <code>U<sub>H</sub> = 160 mV</code> mà không cần trung gian vận tốc trôi.</p>'
    },

    '309-2': {
      tab: 'Cách 3: Cân bằng tĩnh khối cắt qua giao tuyến',
      title: 'Phương pháp cô lập mặt cắt hình tròn giao tuyến bán kính a và cân bằng trực tiếp áp lực khí với lực căng vành màng',
      html:
        '<p><b>Bước 1 (Cô lập từng chỏm cầu tự do dọc theo mặt phẳng chứa đường tròn giao tuyến bán kính a):</b> Không cần áp đặt sẵn công thức Laplace hay định lý góc <code>120°</code>, ta cắt hệ dọc theo mặt phẳng vuông góc trục đối xứng đi qua vòng tròn giao tuyến bán kính <code>a</code> (diện tích hình chiếu <code>S<sub>a</sub> = πa²</code>). Xét cân bằng dọc trục của chỏm cầu tự do 1 (bán kính <code>R₁</code>, góc nghiêng pháp tuyến tại biên thỏa <code>sin α₁ = a ÷ R₁</code>): lực đẩy chênh lệch áp suất <code>(p₁ − p₀) · πa²</code> cân bằng với hình chiếu dọc trục của lực căng hai mặt màng dọc chu vi <code>2πa</code> là <code>(2σ) · (2πa) · sin α₁ = 4πσ a² ÷ R₁</code>. Làm tương tự cho chỏm cầu tự do 2 (bán kính <code>R₂</code>):</p>' +
        '<div class="math-block">(p₁ − p₀) · πa² = ' + H.frac('4πσ a²', 'R₁') + ', &nbsp;&nbsp;&nbsp; (p₂ − p₀) · πa² = ' + H.frac('4πσ a²', 'R₂') + '</div>' +
        '<p><b>Bước 2 (Cô lập riêng màng chỏm cầu vách ngăn chung căng trên cùng vòng biên bán kính a):</b> Tách riêng màng vách ngăn hình chỏm cầu bán kính <code>R<sub>v</sub></code> (góc biên <code>sin α<sub>v</sub> = a ÷ R<sub>v</sub></code>, phồng lồi từ khoang <code>p₁</code> sang khoang <code>p₂</code> do <code>R₁ &lt; R₂ ⇒ p₁ &gt; p₂</code>). Hình chiếu áp lực khí đẩy sang phía bong bóng lớn là <code>(p₁ − p₂) · πa²</code>, cân bằng trực tiếp với thành phần dọc trục của lực căng hai mặt màng ngăn tại vành biên <code>(2σ)(2πa) sin α<sub>v</sub> = 4πσ a² ÷ R<sub>v</sub></code>.</p>' +
        '<p><b>Bước 3 (Khử áp lực khí trên diện tích chung πa² và thay số tính bán kính cong R_v):</b> Lấy hiệu hai phương trình ở Bước 1 thế thẳng vào cân bằng của vách ngăn rồi giản ước nhân tử chung dương <code>4πσ a²</code>:</p>' +
        '<div class="math-block">' + H.frac('4πσ a²', 'R<sub>v</sub>') + ' = ' + H.frac('4πσ a²', 'R₁') + ' − ' + H.frac('4πσ a²', 'R₂') + ' &nbsp;&nbsp;⇒&nbsp;&nbsp; R<sub>v</sub> = ' + H.frac('R₁ · R₂', 'R₂ − R₁') + ' = ' + H.frac('3.0 × 6.0', '6.0 − 3.0') + ' = 6.0 cm = 6 cm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phương pháp cân bằng tĩnh trên mặt cắt hình chiếu <code>πa²</code> chứng minh từ gốc cơ học Newton công thức vách ngăn kép và chốt <code>R<sub>v</sub> = 6 cm</code> (mặt lõm quay về bong bóng nhỏ <code>R₁</code>).</p>'
    },

    '309-3': {
      tab: 'Cách 3: Mặt cắt hệ gộp & Cực đại góc tiếp tuyến',
      title: 'Phương pháp cô lập hệ gộp (Vòng dây + Cổ nước bám) cắt ngang mặt chậu và tìm cực đại hàm lực kéo F(φ)',
      html:
        '<p><b>Bước 1 (Cô lập hệ gộp gồm vòng dây kim loại cùng cổ màng nước mỏng bằng mặt cắt ngang sát mặt chậu):</b> Khi nhấc vòng trên tiết diện sợi dây tròn, điểm bám thực tế dịch chuyển quanh mặt sợi dây rất dễ gây lúng túng. Để khử sạch chi tiết vi mô đó, ta chọn hệ khảo sát gồm <b>toàn bộ vòng dây kim loại cộng với dải cổ màng nước mỏng</b> nhô lên, cắt bởi một mặt phẳng nằm ngang ngay phía trên mặt thoáng chậu! Vì dây rất mảnh, lượng nước trong cổ màng sát ngưỡng mỏng có khối lượng không đáng kể và chênh lệch áp suất qua màng trụ vành khăn bán kính lớn <code>R = C ÷ (2π) ≈ 3.98 cm</code> xấp xỉ bằng <code>0</code>.</p>' +
        '<p><b>Bước 2 (Thiết lập hàm lực kéo cân bằng F(φ) theo góc nghiêng tiếp tuyến φ của cổ màng nước):</b> Tại mặt cắt ngang, phần nước dưới chậu kéo cổ màng xuống dọc theo <b>cả vòng biên mặt thoáng trong</b> (chu vi <code>C<sub>trong</sub> ≈ C</code>) lẫn <b>vòng biên mặt thoáng ngoài</b> (chu vi <code>C<sub>ngoài</sub> ≈ C</code>). Khi hai mặt màng hợp với phương thẳng đứng góc nhọn <code>φ ∈ [0°; 90°]</code>, điều kiện cân bằng lực thẳng đứng của hệ gộp cho hàm lực kéo theo góc <code>φ</code>:</p>' +
        '<div class="math-block">F(φ) = m · g + σ · (C<sub>trong</sub> + C<sub>ngoài</sub>) · cos φ = m · g + 2 σ C cos φ</div>' +
        '<p><b>Bước 3 (Khảo sát cực đại bất ổn định thắt cổ tại φ = 0° và tính giá trị F_min bằng mN):</b> Khi kéo vòng cao dần, mặt màng dốc đứng dần làm <code>φ</code> giảm từ <code>90°</code> về <code>0°</code>; hàm <code>F(φ)</code> đạt <b>cực đại tuyệt đối</b> tại <code>φ = 0°</code> (<code>cos 0° = 1</code>, tiếp tuyến cổ màng thẳng đứng). Vượt ngưỡng cực đại này phương trình không còn nghiệm cân bằng nên màng nước đứt rời:</p>' +
        '<div class="math-block">F<sub>min</sub> = max F(φ) = m g + 2 σ C = (4.0×10⁻³ × 10) + (2 × 0.072 × 0.250) = 0.040 + 0.036 = 0.076 N = 76 mN</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Mặt cắt hệ gộp kết hợp bài toán cực đại mất ổn định cổ màng <code>max(cos φ) = 1</code> (lý thuyết chuẩn máy đo Du Noüy) xác lập chặt chẽ <code>F<sub>min</sub> = 76 mN</code>.</p>'
    },

    '309-4': {
      tab: 'Cách 3: Bất biến số mol trên đường đẳng nhiệt Andrews',
      title: 'Phương pháp lập hàm độ ẩm tỉ đối φ(V) từ bảo toàn số mol pha hơi n_h và điểm gãy trên đường đẳng nhiệt thực Andrews',
      html:
        '<p><b>Bước 1 (Thiết lập bất biến số mol phân tử H₂O ở pha hơi trước ngưỡng ngưng tụ):</b> Theo định luật Dalton cho hỗn hợp khí, thành phần hơi nước trong xi-lanh chiếm toàn bộ thể tích <code>V</code> ở nhiệt độ không đổi <code>T = 300 K</code> như một khí độc lập. Chừng nào trong bình chưa xuất hiện giọt nước lỏng đầu tiên, tổng số mol phân tử nước ở pha hơi <code>n<sub>h</sub></code> được bảo toàn tuyệt đối và tuân theo phương trình trạng thái Clapeyron–Mendeleev <code>p<sub>h</sub>(V) · V = n<sub>h</sub> R T = const</code>.</p>' +
        '<p><b>Bước 2 (Xây dựng hàm độ ẩm tỉ đối φ(V) dọc theo nhánh chưa bão hòa của đường đẳng nhiệt Andrews):</b> Vì quá trình nén là đẳng nhiệt ở <code>T = 300 K</code>, áp suất hơi bão hòa <code>p<sub>bh</sub>(T)</code> là một hằng số nhiệt động cố định. Chia cả hai vế của đẳng thức <code>p<sub>h</sub>(V) · V = p<sub>h0</sub> · V₀</code> cho hằng số <code>p<sub>bh</sub>(T)</code>, ta thu được định luật tích bất biến giữa độ ẩm tỉ đối và thể tích trên miền <code>φ(V) ≤ 100%</code>:</p>' +
        '<div class="math-block">φ(V) · V = ' + H.frac('p<sub>h</sub>(V)', 'p<sub>bh</sub>(T)') + ' · V = ' + H.frac('p<sub>h0</sub>', 'p<sub>bh</sub>(T)') + ' · V₀ = φ₀ · V₀ = const</div>' +
        '<p><b>Bước 3 (Định vị thể tích điểm gãy pha V_s nơi nhánh hypebol chạm thềm ngang bão hòa φ = 100%):</b> Trên giản đồ đường đẳng nhiệt thực Andrews <code>p<sub>h</sub> – V</code>, sương bắt đầu đọng trên thành xi-lanh đúng tại điểm gãy khúc chuyển pha nơi nhánh hypebol chạm vào thềm đẳng áp nằm ngang <code>φ(V<sub>s</sub>) = 100.0%</code>. Với <code>φ₀ = 40.0%</code> và <code>V₀ = 10.0 L</code>:</p>' +
        '<div class="math-block">100.0% × V<sub>s</sub> = 40.0% × 10.0 L &nbsp;&nbsp;⇒&nbsp;&nbsp; V<sub>s</sub> = ' + H.frac('40.0%', '100.0%') + ' × 10.0 L = 4.0 L = 4 L</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Quy luật bất biến <code>φ(V) · V = const</code> trên nhánh khí của đường đẳng nhiệt Andrews xác định trực tiếp thể tích điểm sương <code>V<sub>s</sub> = 4 L</code> (dưới mốc <code>4 L</code> này <code>n<sub>h</sub></code> giảm bậc nhất theo <code>V</code> để giữ <code>φ = 100%</code>).</p>'
    },

    '310-2': {
      tab: 'Cách 3: Độ hụt năng lượng trường tĩnh điện',
      title: 'Phương pháp mật độ năng lượng điện trường w = ½ε₀E² bị triệt tiêu trong thể tích tấm kim loại khi giữ cố định Q',
      html:
        '<p><b>Bước 1 (Thiết lập năng lượng trường tĩnh điện ban đầu W₀ khi tích điện cố định ±Q cho hai bản tụ):</b> Tưởng tượng nạp cho tụ phẳng không khí ban đầu (<code>C₀ = 12.0 pF, d = 6.0 mm</code>, diện tích bản <code>S</code>) điện tích <code>±Q</code> rồi ngắt nguồn. Điện trường đều <code>E₀ = Q ÷ (ε₀ S)</code> lấp đầy toàn bộ thể tích không gian giữa hai bản <code>V₀ = S · d</code> với mật độ năng lượng không đổi <code>w₀ = ½ ε₀ E₀²</code>, tạo năng lượng tĩnh điện ban đầu <code>W₀ = w₀ · (S · d) = Q² ÷ (2 C₀)</code>.</p>' +
        '<p><b>Bước 2 (Tính năng lượng trường mới W khi tấm kim loại phẳng cô lập khử trường trong thể tích S·b):</b> Khi chèn tấm kim loại phẳng cô lập bề dày <code>b = 2.0 mm</code> song song vào giữa hai bản, hiện tượng hưởng ứng tĩnh điện toàn phần làm điện trường bên trong lòng kim loại triệt tiêu tuyệt đối (<code>E<sub>kl</sub> = 0 ⇒ w<sub>kl</sub> = 0</code>), trong khi ở phần không khí còn lại tổng bề dày <code>d − b = 4.0 mm</code> cường độ điện trường vẫn giữ nguyên giá trị <code>E₀ = Q ÷ (ε₀ S)</code>. Do đó thể tích chứa mật độ năng lượng <code>w₀</code> co lại chỉ còn <code>V<sub>kk</sub> = S · (d − b)</code>:</p>' +
        '<div class="math-block">' + H.frac('W', 'W₀') + ' = ' + H.frac('w₀ · S · (d − b)', 'w₀ · S · d') + ' = ' + H.frac('d − b', 'd') + '</div>' +
        '<p><b>Bước 3 (Đối chiếu với biểu thức năng lượng tụ điện W = Q²/(2C) để rút điện dung mới C):</b> Với cùng điện tích <code>Q</code> trên hai bản cực, tỉ số năng lượng bằng tỉ số nghịch đảo điện dung <code>W ÷ W₀ = [Q² ÷ (2C)] ÷ [Q² ÷ (2C₀)] = C₀ ÷ C</code>:</p>' +
        '<div class="math-block">' + H.frac('C₀', 'C') + ' = ' + H.frac('d − b', 'd') + ' &nbsp;&nbsp;⇒&nbsp;&nbsp; C = C₀ · ' + H.frac('d', 'd − b') + ' = 12.0 pF × ' + H.frac('6.0 mm', '6.0 mm − 2.0 mm') + ' = 18.0 pF = 18 pF</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Góc nhìn loại trừ thể tích năng lượng điện trường chứng minh trực tiếp vì sao vị trí đặt tấm kim loại không ảnh hưởng kết quả và cho đúng <code>C = 18 pF</code>.</p>'
    },

    '310-3': {
      tab: 'Cách 3: Năng lượng trường điện môi W = ½CU²',
      title: 'Phương pháp tích phân mật độ năng lượng điện trường w = ½εε₀E² trong hai nửa thể tích dưới hiệu điện thế thử U',
      html:
        '<p><b>Bước 1 (Xác định trường cường độ điện trường chung E trong hai miền từ điều kiện bờ tiếp tuyến):</b> Đặt một hiệu điện thế không đổi <code>U &gt; 0</code> giữa hai bản kim loại đẳng thế cách nhau đoạn <code>d</code>. Bỏ qua nhiễu loạn mép, đường sức điện trường vuông góc với hai bản (song song với mặt phân cách giữa tấm điện môi và không khí), nên điều kiện liên tục của thành phần tiếp tuyến điện trường <code>E<sub>t1</sub> = E<sub>t2</sub></code> bảo đảm cả nửa thể tích không khí <code>V₁ = (S ÷ 2)d</code> lẫn nửa thể tích điện môi <code>V₂ = (S ÷ 2)d</code> đều có chung cường độ điện trường đều <code>E = U ÷ d</code>.</p>' +
        '<p><b>Bước 2 (Cộng tổng năng lượng trường tĩnh điện tích trữ trong hai miền thể tích V₁ và V₂):</b> Trong miền không khí (<code>ε₁ = 1.0</code>), mật độ năng lượng trường là <code>w₁ = ½ ε₀ E²</code>; trong miền điện môi đồng chất (<code>ε = 3.0</code>), mật độ năng lượng trường (gồm cả năng lượng phân cực điện môi) là <code>w₂ = ½ ε ε₀ E²</code>. Tổng năng lượng điện trường toàn tụ là:</p>' +
        '<div class="math-block">W = w₁ V₁ + w₂ V₂ = (' + H.frac('1', '2') + ' ε₀ E²)(' + H.frac('S d', '2') + ') + (' + H.frac('1', '2') + ' ε ε₀ E²)(' + H.frac('S d', '2') + ') = ' + H.frac('1', '2') + ' · [' + H.frac('1 + ε', '2') + ' · ' + H.frac('ε₀ S', 'd') + '] · (E d)²</div>' +
        '<p><b>Bước 3 (Đồng nhất với năng lượng tụ tương đương W = ½CU² để rút ngay C):</b> Thay <code>E · d = U</code> và điện dung không khí ban đầu <code>C₀ = ε₀ S ÷ d = 10.0 μF</code> vào hệ thức trên rồi so sánh với <code>W = ½ C U²</code>:</p>' +
        '<div class="math-block">C = C₀ · ' + H.frac('1 + ε', '2') + ' = 10.0 μF × ' + H.frac('1.0 + 3.0', '2') + ' = 10.0 × 2.0 = 20.0 μF = 20 μF</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phương pháp tích phân mật độ năng lượng Maxwell giải quyết gọn gàng mọi cấu trúc điện môi phân vùng mà không cần vẽ sơ đồ mạch tương đương, chốt <code>C = 20 μF</code>.</p>'
    },

    '310-4': {
      tab: 'Cách 3: Bước nhảy hiệu điện thế U_cuối = εU₀',
      title: 'Phương pháp khuếch đại hiệu điện thế lên ε lần khi ngắt nguồn và tính diện tích tam giác trên giản đồ trạng thái U – Q',
      html:
        '<p><b>Bước 1 (Tính sự khuếch đại hiệu điện thế lên gấp ε = 4.0 lần khi rút sạch điện môi ở chế độ cô lập điện tích):</b> Trước khi rút điện môi, tụ có điện dung <code>C = 8.0 μF</code> ở hiệu điện thế <code>U₀ = 100 V</code> nên tích trữ lượng điện tích tự do <code>Q = C · U₀ = (8.0 × 10⁻⁶ F) × (100 V) = 8.0 × 10⁻⁴ C</code>. Vì tụ đã <b>ngắt hoàn toàn khỏi nguồn</b> nên <code>Q</code> là bất biến: khi rút hết tấm điện môi (<code>ε = 4.0</code>) ra ngoài, lớp điện tích phân cực liên kết trái dấu từng trung hòa bớt điện trường biến mất, làm điện dung giảm còn <code>C₀ = C ÷ ε = 2.0 μF</code> và đẩy hiệu điện thế giữa hai bản tăng vọt gấp <code>ε</code> lần:</p>' +
        '<div class="math-block">U₁ = ' + H.frac('Q', 'C₀') + ' = ε · U₀ = 4.0 × 100 V = 400 V</div>' +
        '<p><b>Bước 2 (Biểu diễn độ tăng thế năng tĩnh điện bằng hiệu diện tích hai tam giác trên giản đồ U – q):</b> Với điện tích cuối cùng giữ cố định bằng <code>Q</code>, năng lượng tụ điện được viết tuyến tính theo hiệu điện thế dưới dạng diện tích tam giác vuông <code>W = ½ · Q · U</code>. Độ biến thiên năng lượng tĩnh điện từ trạng thái đầu <code>(Q, U₀)</code> sang trạng thái cuối <code>(Q, U₁)</code> là hiệu diện tích hai tam giác chung cạnh đáy <code>Q</code>:</p>' +
        '<div class="math-block">ΔW = W₁ − W₀ = ' + H.frac('1', '2') + ' Q U₁ − ' + H.frac('1', '2') + ' Q U₀ = ' + H.frac('1', '2') + ' · Q · (U₁ − U₀)</div>' +
        '<p><b>Bước 3 (Bảo toàn năng lượng cho quá trình rút chuẩn tĩnh tìm công ngoại lực tối thiểu A):</b> Rút thật chậm không vận tốc cuối và không có công của nguồn điện ngoài nên công cơ học tối thiểu của tay kéo đúng bằng <code>ΔW</code>:</p>' +
        '<div class="math-block">A = ' + H.frac('1', '2') + ' × (8.0 × 10⁻⁴ C) × (400 V − 100 V) = 4.0 × 10⁻⁴ × 300 J = 0.120 J = 120 mJ</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Công thức diện tích <code>A = ½Q(U₁ − U₀)</code> thông qua bước nhảy thế <code>100 V → 400 V</code> cực kỳ trực quan, tránh mọi phép chia bình phương số mũ âm và cho đúng <code>A = 120 mJ</code>.</p>'
    },

    '311-2': {
      tab: 'Cách 3: Đổi biến tọa độ chuẩn Jacobi (q₊, q₋)',
      title: 'Phương pháp khử chéo hệ phương trình vi phân liên kết bằng tọa độ chuẩn tổng – hiệu Jacobi không cần đoán trước mode',
      html:
        '<p><b>Bước 1 (Thiết lập hệ phương trình vi phân chuyển động tổng quát cho hai li độ bất kỳ x₁, x₂):</b> Chọn cùng chiều dương trục <code>Ox</code> từ tường trái sang tường phải cho cả hai vật (<code>m = 0.75 kg, k = 100 N/m</code>). Ở thời điểm bất kỳ, lò xo trái biến dạng <code>x₁</code>, lò xo giữa dãn <code>(x₂ − x₁)</code> và lò xo phải biến dạng <code>x₂</code>, nên định luật II Newton cho hệ hai phương trình vi phân ghép cặp:</p>' +
        '<div class="math-block">(1) &nbsp; m ẍ₁ = −k x₁ + k(x₂ − x₁) = −2k x₁ + k x₂, &nbsp;&nbsp;&nbsp; (2) &nbsp; m ẍ₂ = −k x₂ − k(x₂ − x₁) = +k x₁ − 2k x₂</div>' +
        '<p><b>Bước 2 (Thực hiện phép biến đổi tọa độ chuẩn Jacobi q₊ = x₁ + x₂ và q₋ = x₁ − x₂ để tách rời hệ):</b> Cộng vế theo vế <code>(1) + (2)</code> cho phương trình độc lập của tọa độ tổng <code>m q̈₊ + k q₊ = 0</code> (mode đối xứng cùng chiều). Trừ vế theo vế <code>(1) − (2)</code> khử sạch hoàn toàn hạng tử liên kết chéo và thu được phương trình dao động điều hòa độc lập của tọa độ hiệu <code>q₋ = x₁ − x₂</code>:</p>' +
        '<div class="math-block">m (ẍ₁ − ẍ₂) = −3k (x₁ − x₂) &nbsp;&nbsp;⇔&nbsp;&nbsp; q̈₋ + ' + H.frac('3k', 'm') + ' · q₋ = 0</div>' +
        '<p><b>Bước 3 (Đọc giá trị riêng tần số góc ω₂ của mode chuẩn phản xứng q₊ = 0, q₋ ≠ 0):</b> Mode dao động phản xứng <code>x₁(t) = −x₂(t)</code> chính là nghiệm riêng kích thích thuần túy tọa độ chuẩn thứ hai (<code>q₊ ≡ 0, q₋ = 2x₁ ≠ 0</code>), có tần số góc riêng xác định trực tiếp từ hệ số hồi phục hiệu dụng <code>3k ÷ m</code>:</p>' +
        '<div class="math-block">ω₂ = √(' + H.frac('3k', 'm') + ') = √(' + H.frac('3 × 100 N/m', '0.75 kg') + ') = √400 = 20 rad/s</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phép chéo hóa hệ vi phân bằng tọa độ chuẩn Jacobi tìm đồng thời toàn bộ phổ tần số riêng (<code>ω₁ = 20/√3 rad/s</code> và <code>ω₂ = 20 rad/s</code>) và chốt chính xác <code>ω₂ = 20 rad/s</code>.</p>'
    },

    '311-3': {
      tab: 'Cách 3: Đếm số chu kỳ hụt qua pha tương đối',
      title: 'Phương pháp so sánh trực tiếp tổng số dao động toàn phần trong 5.0 s với âm thoa chuẩn (2200 chu kỳ) và định luật dây Mersenne',
      html:
        '<p><b>Bước 1 (Tính tổng số chu kỳ dao động chuẩn N₀ mà âm thoa thực hiện trong cửa sổ đo Δt = 5.0 s):</b> Không cần áp đặt công thức đóng của tần số phách, ta đếm trực tiếp tổng số chu kỳ sóng âm phát ra trong khoảng thời gian quan sát <code>Δt = 5.0 s</code>: chiếc âm thoa chuẩn <code>f₀ = 440 Hz</code> thực hiện chính xác <code>N₀ = f₀ · Δt = 440 × 5.0 = 2200</code> dao động toàn phần.</p>' +
        '<p><b>Bước 2 (Liên hệ 15 tiếng phách bùng cực đại với độ lệch 15 dao động toàn phần giữa hai nguồn):</b> Hai sóng âm chỉ bùng lên cực đại giao thoa trở lại khi độ lệch pha tích lũy giữa chúng thay đổi thêm đúng một vòng tròn <code>2π rad</code>, nghĩa là nguồn này thực hiện <b>nhiều hơn hoặc ít hơn</b> nguồn kia đúng <code>1</code> dao động toàn phần! Đếm được <code>N = 15</code> tiếng phách liên tiếp trong <code>5.0 s</code> chứng tỏ tổng số dao động <code>N₁</code> của dây đàn trong <code>5.0 s</code> chỉ có hai khả năng:</p>' +
        '<div class="math-block">|N₁ − N₀| = 15 &nbsp;&nbsp;⇒&nbsp;&nbsp; N₁ = 2200 − 15 = 2185 chu kỳ &nbsp;&nbsp;hoặc&nbsp;&nbsp; N₁ = 2200 + 15 = 2215 chu kỳ</div>' +
        '<p><b>Bước 3 (Loại nghiệm ngoại lai nhờ định luật dây đàn Mersenne khi siết tăng lực căng F):</b> Theo công thức tần số cơ bản của dây đàn hai đầu cố định <code>f = [1 ÷ (2L)] · √(F ÷ μ)</code>, khi xoay chốt tăng lực căng <code>F</code> (giữ nguyên <code>L</code> và mật độ dài <code>μ</code>), số dao động <code>N₁</code> trong <code>5.0 s</code> bắt buộc <b>tăng lên</b>. Vì phách nghe thưa dần (<code>|N₁ − 2200|</code> giảm khi <code>N₁</code> tăng), giá trị ban đầu <code>N₁</code> phải nhỏ hơn <code>2200</code>, tức <code>N₁ = 2185</code>:</p>' +
        '<div class="math-block">f₁ = ' + H.frac('N₁', 'Δt') + ' = ' + H.frac('2185 chu kỳ', '5.0 s') + ' = 437 Hz</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Đếm trực tiếp số chu kỳ thiếu hụt (<code>2185</code> so với <code>2200</code> dao động trong <code>5.0 s</code>) cực kỳ tường minh vật lí và khẳng định tần số đầu của dây đàn là <code>f₁ = 437 Hz</code>.</p>'
    },

    '311-4': {
      tab: 'Cách 3: Giải tích đạo hàm cực trị & Số phức',
      title: 'Phương pháp giải điều kiện vận tốc tương đối triệt tiêu d(Δx)/dt = 0 kết hợp đối chiếu biên độ phức Euler',
      html:
        '<p><b>Bước 1 (Tìm điều kiện cực trị khoảng cách từ thời điểm vận tốc tương đối giữa hai chất điểm bằng không):</b> Gọi tọa độ tương đối là <code>s(t) = x₁(t) − x₂(t) = 6.0 cos(ωt) − 8.0 sin(ωt)</code> (cm). Hai chất điểm đạt khoảng cách xa nhất <code>d<sub>max</sub> = max |s(t)|</code> đúng tại thời điểm chuyển tiếp <code>t*</code> khi chúng tạm ngừng tách xa nhau để bắt đầu tiến lại gần nhau, tức đạo hàm bậc nhất (vận tốc tương đối) triệt tiêu:</p>' +
        '<div class="math-block">v<sub>rel</sub>(t*) = ' + H.frac('ds', 'dt') + '(t*) = −6.0 ω sin(ωt*) − 8.0 ω cos(ωt*) = 0 &nbsp;&nbsp;⇒&nbsp;&nbsp; tan(ωt*) = ' + H.frac('sin(ωt*)', 'cos(ωt*)') + ' = −' + H.frac('8.0', '6.0') + ' = −' + H.frac('4', '3') + '</div>' +
        '<p><b>Bước 2 (Xác định chính xác vị trí tức thời của từng chất điểm ở thời điểm tách xa nhất t*):</b> Từ <code>tan(ωt*) = −4/3</code> và hằng đẳng thức lượng giác <code>cos²(ωt*) = 1 ÷ [1 + tan²(ωt*)] = 1 ÷ (1 + 16/9) = 9/25</code>, ta thu được hai thời điểm đối xứng trong mỗi chu kỳ ứng với cặp giá trị trái dấu <code>(cos ωt* = ±3/5, sin ωt* = ∓4/5)</code>. Thay ngược vào từng phương trình dao động: đúng vào khoảnh khắc <code>M₁</code> ở tọa độ <code>x₁(t*) = 6.0 × (±3/5) = ±3.6 cm</code> tại một bên gốc <code>O</code> thì <code>M₂</code> đang nằm ở phía đối diện bên kia gốc <code>O</code> tại tọa độ <code>x₂(t*) = 8.0 × (∓4/5) = ∓6.4 cm</code>.</p>' +
        '<p><b>Bước 3 (Cộng độ lớn hai li độ ngược dấu và kiểm chứng chéo bằng biên độ phức Euler):</b> Cộng khoảng cách từ hai chất điểm ở hai phía đối diện qua gốc <code>O</code> tại thời điểm dừng tương đối <code>t*</code> (đồng thời đối chiếu môđun biên độ phức <code>Z = 6.0 + 8.0i</code> từ biểu diễn <code>x₁ = Re[6.0 e<sup>iωt</sup>], x₂ = Re[−8.0i e<sup>iωt</sup>]</code>):</p>' +
        '<div class="math-block">d<sub>max</sub> = |x₁(t*) − x₂(t*)| = |±3.6 − (∓6.4)| = 3.6 cm + 6.4 cm = 10.0 cm = 10 cm &nbsp;&nbsp;(khớp |Z| = √(6.0² + 8.0²) = 10 cm)</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Khảo sát đạo hàm <code>v<sub>rel</sub>(t*) = 0</code> không chỉ chốt chính xác <code>d<sub>max</sub> = 10 cm</code> mà còn chỉ rõ cấu hình thực tế tại khoảnh khắc xa nhất (<code>x₁ = ±3.6 cm, x₂ = ∓6.4 cm</code>).</p>'
    },

    '312-2': {
      tab: 'Cách 3: Khai triển pha mặt sóng cầu Fresnel',
      title: 'Phương pháp khai triển nhị thức độ võng mặt cầu và quy luật cấp số cộng diện tích đới tròn đồng pha Fresnel',
      html:
        '<p><b>Bước 1 (Khai triển nhị thức Newton phương trình mặt cầu tìm hàm pha trễ khứ hồi Δφ_hh(r)):</b> Chọn trục đối xứng đi qua điểm tiếp xúc <code>O(r = 0)</code>. Độ cao chính xác của mặt cầu lồi bán kính <code>R = 2.25 m</code> so với tấm kính phẳng tại khoảng cách trụ <code>r</code> là <code>z(r) = R − R · [1 − (r/R)²]<sup>1/2</sup></code>. Trong miền gần trục <code>(r/R)² ≪ 1</code>, khai triển Taylor bậc nhất của căn thức cho <code>z(r) ≈ r² ÷ (2R)</code>, nên tia phản xạ ở mặt dưới đi thêm quãng đường khứ hồi <code>2z(r) = r² ÷ R</code> trong không khí (<code>n = 1.00</code>), ứng với độ trễ pha hình học <code>Δφ<sub>hh</sub>(r) = (2π ÷ λ) · (r² ÷ R)</code>.</p>' +
        '<p><b>Bước 2 (Cộng bước nhảy pha biên Fresnel π và chứng minh định luật diện tích vòng vân cách đều):</b> Phản xạ ở mặt trên (kính sang khí) không đổi pha, còn phản xạ ở mặt dưới (khí sang kính) đảo pha thêm <code>π rad</code>, tạo hiệu pha toàn phần <code>Δφ(r) = π + (2π r²) ÷ (λ R)</code>. Điều kiện triệt tiêu biên độ phức <code>Δφ(r<sub>k</sub>) = (2k + 1)π</code> (<code>k = 0</code> là điểm tối tâm <code>r₀ = 0</code>) dẫn tới quy luật hình học tuyệt đẹp: diện tích các hình tròn giới hạn bởi vân tối thứ <code>k</code> lập thành cấp số cộng với đới diện tích cơ sở <code>S₁ = π λ R</code>:</p>' +
        '<div class="math-block">S<sub>k</sub> = π r<sub>k</sub>² = k · (π λ R) &nbsp;&nbsp;⇒&nbsp;&nbsp; r₁ = √(λ R) = √[(6.40 × 10⁻⁷ m) × (2.25 m)] = √(1.44 × 10⁻⁶) = 1.20 mm</div>' +
        '<p><b>Bước 3 (Suy ra bán kính vân tối thứ tư r₄ từ tỉ lệ căn bậc hai diện tích r_k = √k · r₁):</b> Tại vân tối thứ <code>k = 4</code>, diện tích vòng tròn gấp <code>4</code> lần vòng tối thứ nhất nên bán kính lớn gấp đúng <code>√4 = 2</code> lần <code>r₁</code>:</p>' +
        '<div class="math-block">r₄ = √4 · r₁ = 2 × 1.20 mm = 2.40 mm = 2.4 mm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Quy luật đới diện tích bằng nhau của Fresnel (<code>S<sub>k</sub> = k·S₁ ⇒ r₄ = 2r₁</code>) giúp tách phép khai căn thành số chính phương chẵn đẹp và cho chính xác <code>r₄ = 2.4 mm</code>.</p>'
    },

    '312-3': {
      tab: 'Cách 3: Không gian véc-tơ sóng ngang & Mạng đảo',
      title: 'Phương pháp phân tích phổ tần số không gian (mạng đảo ν_g = N₀) tách sóng lan truyền thực khỏi sóng bề mặt tắt dần',
      html:
        '<p><b>Bước 1 (Làm việc trực tiếp trên trục tần số không gian mà không cần đổi sang chu kỳ cách tử d):</b> Trong quang học sóng Fourier, cấu trúc tuần hoàn của cách tử được đặc trưng trực tiếp bởi <b>tần số không gian cơ sở</b> (bước mạng đảo) <code>ν<sub>g</sub> = N₀ = 500 mm⁻¹ = 5.00 × 10⁵ m⁻¹</code>. Trong khi đó, chùm sáng đơn sắc bước sóng <code>λ = 540 nm = 5.40 × 10⁻⁷ m</code> mang tần số không gian toàn phần (số bước sóng trên một mét truyền tự do) là:</p>' +
        '<div class="math-block">ν<sub>s</sub> = ' + H.frac('1', 'λ') + ' = ' + H.frac('1', '5.40 × 10⁻⁷ m') + ' ≈ 1.8519 × 10⁶ m⁻¹</div>' +
        '<p><b>Bước 2 (Điều kiện bảo toàn thành phần véc-tơ sóng và ngưỡng cắt sóng tắt dần evanescent):</b> Khi chùm sáng chiếu vuông góc vào mặt cách tử (<code>ν<sub>x,tới</sub> = 0</code>), cách tử truyền thêm cho ánh sáng các lượng tử tần số không gian ngang <code>ν<sub>x,k</sub> = k · ν<sub>g</sub></code> (<code>k ∈ ℤ</code>). Do hệ thức tán sắc trong không gian tự do <code>ν<sub>x,k</sub>² + ν<sub>z,k</sub>² = ν<sub>s</sub>²</code>, hài bậc <code>k</code> chỉ trở thành <b>chùm tia lan truyền thực</b> ra nửa không gian phía sau (<code>−90° &lt; θ &lt; +90°</code>) khi thành phần dọc trục <code>ν<sub>z,k</sub> = √(ν<sub>s</sub>² − k² ν<sub>g</sub>²)</code> là số thực dương (nếu <code>|k| ν<sub>g</sub> ≥ ν<sub>s</sub></code> thì <code>ν<sub>z,k</sub></code> bằng 0 hoặc thuần ảo, sóng bị giam tắt dần sát mặt cách tử!):</p>' +
        '<div class="math-block">|k| · ν<sub>g</sub> &lt; ν<sub>s</sub> &nbsp;&nbsp;⇔&nbsp;&nbsp; |k| &lt; ' + H.frac('ν<sub>s</sub>', 'ν<sub>g</sub>') + ' = ' + H.frac('1', 'N₀ · λ') + '</div>' +
        '<p><b>Bước 3 (Tính tỉ số ngưỡng cắt tần số không gian và đếm tổng số mode bức xạ thoát ra):</b> Thay trực tiếp <code>N₀ = 5.00 × 10⁵ m⁻¹</code> và <code>λ = 5.40 × 10⁻⁷ m</code>:</p>' +
        '<div class="math-block">|k| &lt; ' + H.frac('1', '(5.00 × 10⁵ m⁻¹) × (5.40 × 10⁻⁷ m)') + ' = ' + H.frac('1', '0.270') + ' ≈ 3.704 &nbsp;&nbsp;⇒&nbsp;&nbsp; k ∈ {−3, −2, −1, 0, +1, +2, +3}</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Tồn tại đúng <code>3 − (−3) + 1 = 7</code> mode sóng phẳng lan truyền thực (tất cả các bậc cao <code>|k| ≥ 4</code> đều rơi vào vùng sóng mặt tắt dần), chốt đáp số <code>7</code>.</p>'
    },

    '312-4': {
      tab: 'Cách 3: Toán tử ma trận chiếu Jones & Photon',
      title: 'Phương pháp nhân ma trận chiếu phân cực Jones 2×2 trên cơ sở trực giao (Ox, Oy) cho hai luồng phân cực độc lập',
      html:
        '<p><b>Bước 1 (Tách nguồn sáng tự nhiên trên cơ sở trực giao và lập ma trận chiếu Jones của 3 bản kính):</b> Chọn hệ trục trực giao <code>(Ox, Oy)</code> vuông góc tia sáng sao cho <code>Ox</code> trùng quang trục bản <code>P₁</code> (<code>0°</code>) và <code>Oy</code> trùng quang trục bản <code>P₃</code> (<code>90°</code>). Chùm ánh sáng tự nhiên <code>I₀ = 64.0 W/m²</code> tương đương hai luồng phân cực thẳng độc lập không kết hợp dọc <code>Ox</code> và <code>Oy</code> có cường độ bằng nhau <code>I<sub>0x</sub> = I<sub>0y</sub> = ½ I₀ = 32.0 W/m²</code>. Trong cơ sở Jones <code>2 × 2</code>, các toán tử chiếu biên độ của <code>P₁(0°), P₂(45°), P₃(90°)</code> lần lượt là <code>J₁ = diag(1, 0)</code>, <code>J₃ = diag(0, 1)</code> và ma trận chiếu góc <code>45°</code> là <code>J₂ = ½ · [[1, 1], [1, 1]]</code>.</p>' +
        '<p><b>Bước 2 (Tính tích ma trận truyền biên độ toàn hệ J_hệ = J₃ · J₂ · J₁ theo thứ tự truyền sáng):</b> Nhân ba ma trận chiếu từ phải sang trái theo đúng thứ tự ánh sáng đi qua <code>P₁ → P₂ → P₃</code>:</p>' +
        '<div class="math-block">J<sub>hệ</sub> = J₃ · J₂ · J₁ = [[0, 0], [0, 1]] · (' + H.frac('1', '2') + ' [[1, 1], [1, 1]]) · [[1, 0], [0, 0]] = [[0, 0], [' + H.frac('1', '2') + ', 0]]</div>' +
        '<p><b>Bước 3 (Tính cường độ chùm sáng ló I₃ từ bình phương phần tử ma trận chuyển kênh |t_yx|²):</b> Cột thứ hai của <code>J<sub>hệ</sub></code> bằng <code>0</code> chứng tỏ luồng đầu vào <code>I<sub>0y</sub> = 32.0 W/m²</code> bị chặn hoàn toàn ngay tại <code>P₁</code>; trong khi đó phần tử chuyển kênh duy nhất khác không <code>t<sub>yx</sub> = 1/2</code> xoay luồng đầu vào <code>I<sub>0x</sub> = 32.0 W/m²</code> từ phương <code>Ox</code> sang phương <code>Oy</code> với xác suất truyền qua của mỗi photon là <code>|t<sub>yx</sub>|² = (1/2)² = 1/4</code>:</p>' +
        '<div class="math-block">I₃ = |t<sub>yx</sub>|² · I<sub>0x</sub> = (' + H.frac('1', '2') + ')² × 32.0 W/m² = ' + H.frac('1', '4') + ' × 32.0 = 8.0 W/m² = 8 W/m²</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Giải tích ma trận Jones chỉ rõ cách toán tử chiếu trung gian <code>J₂</code> khôi phục phần tử ngoài đường chéo <code>t<sub>yx</sub> = 1/2</code> giữa hai trạng thái trực giao và cho đúng <code>I₃ = 8 W/m²</code>.</p>'
    }
  };

  const list = window.COMPILED_LEVEL_3 || [];
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    if (!p || !p.id) continue;
    const pairs = [
      [2, p.exam2],
      [3, p.exam3],
      [4, p.exam4]
    ];
    for (let j = 0; j < pairs.length; j++) {
      const idx = pairs[j][0];
      const sub = pairs[j][1];
      if (!sub) continue;
      const w3 = VAR_WAY3_L3[p.id + '-' + idx];
      if (w3) {
        sub.thirdWayTab = w3.tab;
        sub.thirdWayTitle = w3.title;
        sub.thirdWayHtml = w3.html;
      }
    }
  }
})();
