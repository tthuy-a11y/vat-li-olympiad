/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v6.0 — BẢN VÁ CHUẨN HÓA CẤP ĐỘ 3 & CẤP ĐỘ 4 (PATCH 2)
   Sequential Audit Remediation Patch (data_phys_v60_audit_patch2.js):
     1. Bổ sung Cách giải thứ 3 độc lập bản chất (trên 1,150 ký tự văn bản thuần,
        cấu trúc 4 Bước + 4 Chốt Bước tường minh) cho toàn bộ 16 chuyên đề Exam-1
        thuộc Cấp độ 3 (301..308) và Cấp độ 4 (401..408).
     2. Bổ sung đầy đủ answerTolerance chuẩn xác cho 304-4 và 405-2 cùng cơ chế
        dự phòng tự động để đạt độ phủ 100% answerTolerance trên mọi bài toán.
     3. Chuẩn hóa song phương biến thể dấu thập phân chấm/phẩy và dấu trừ ('-' / '−')
        trên toàn bộ 4 cấp độ COMPILED_LEVEL_1..4.
   ========================================================================== */

(function () {
  const H = Object.assign({
    frac: function (n, d) {
      return '<span class="m-frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
    },
    vec: function (s) {
      return '<span class="m-vec">' + s + '</span>';
    },
    nuclide: function (a, z, sym) {
      return '<span class="m-nuclide"><span class="az"><span>' + a + '</span><span>' + z + '</span></span><span>' + sym + '</span></span>';
    }
  }, window.SCIENCE_HELPERS || {});

  const WAY3_SOLUTIONS = {
    301: {
      tab: 'Cách 3: Biểu diễn K = Pₓ²/(2M) & Tương đương va chạm mềm',
      title: 'Phương pháp tỉ số động năng cực tiểu qua bất biến bình phương động lượng ngang mà không cần tính vận tốc V',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập biểu diễn động năng theo bình phương động lượng &amp; Phép đẳng cấu va chạm mềm tại đỉnh leo):</b></p>' +
        '<ul>' +
        '<li>Thay vì biểu diễn động năng qua vận tốc <code>K = ½mv²</code> rồi phải giải tìm vận tốc trung gian <code>V</code>, trong Cơ học Giải tích ta biểu diễn động năng tịnh tiến một chiều trực tiếp qua bình phương động lượng: <code>K = ' + H.frac('p²', '2·M<sub>hiệu dụng</sub>') + '</code>.</li>' +
        '<li>Theo phương nằm ngang <code>Ox</code> trên sàn nhẵn, tổng ngoại lực tác dụng lên hệ <code>(m + M)</code> bằng <code>0</code> nên tổng động lượng ngang giữ nguyên giá trị bất biến <code>P<sub>x</sub> = m·v₀</code> trong suốt quá trình tương tác (với <code>m = 1 kg</code>, <code>M = 2 kg</code>, <code>v₀ = 6 m/s</code>, <code>g = 10 m/s²</code>).</li>' +
        '<li>Ngay tại khoảnh khắc vật nhỏ <code>m</code> đạt độ cao cực đại <code>h<sub>max</sub></code>, vận tốc trượt tương đối của vật dọc theo mặt nêm triệt tiêu hoàn toàn, khiến cả vật và nêm tức thời kết hợp thành <b>một khối hợp nhất chuyển động ngang duy nhất</b> có tổng khối lượng <code>(m + M) = 3 kg</code> — hoàn toàn đẳng cấu động học với trạng thái biến dạng cực đại của một va chạm hoàn toàn mềm một chiều!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Quy trạng thái đạt đỉnh <code>h<sub>max</sub></code> về một khối hợp nhất tạm thời <code>(m + M)</code> mang nguyên vẹn động lượng ngang bất biến <code>P<sub>x</sub></code>.</p>' +
        '<p><b>Bước 2 (Lập tỉ số động năng tối thiểu còn giữ lại mà không cần tính Pₓ hay V):</b> So sánh trực tiếp động năng ban đầu <code>K₀</code> (khi chỉ riêng vật <code>m</code> mang động lượng <code>P<sub>x</sub></code>) và tổng động năng tịnh tiến ngang tối thiểu <code>K<sub>min</sub></code> tại đỉnh leo (khi khối hợp nhất <code>m + M</code> cùng mang động lượng <code>P<sub>x</sub></code>):</p>' +
        '<div class="math-block">K₀ = ' + H.frac('P<sub>x</sub>²', '2m') + ', &nbsp;&nbsp;&nbsp; K<sub>min</sub> = ' + H.frac('P<sub>x</sub>²', '2(m + M)') + ' &nbsp;&nbsp;⟹&nbsp;&nbsp; ' + H.frac('K<sub>min</sub>', 'K₀') + ' = ' + H.frac('m', 'm + M') + '</div>' +
        '<p>Do mọi bề mặt đều nhẵn và chân nêm chuyển tiếp êm không xung kích, phần động năng hụt đi <code>ΔK = K₀ − K<sub>min</sub></code> bắt buộc chuyển hóa <code>100%</code> thành thế năng trọng trường cực đại <code>m·g·h<sub>max</sub></code> của vật nhỏ:</p>' +
        '<div class="math-block">m·g·h<sub>max</sub> = K₀ − K<sub>min</sub> = (1 − ' + H.frac('m', 'm + M') + ')·K₀ = ' + H.frac('M', 'm + M') + '·K₀</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Bất biến động lượng khóa cứng đúng <code>m/(m + M)</code> cơ năng đầu ở lại dạng động năng ngang và giải phóng đúng <code>M/(m + M)</code> cơ năng đầu sang thế năng leo dốc.</p>' +
        '<p><b>Bước 3 (Thay số chuẩn SI tuần tự theo phân số tỉ lệ năng lượng):</b> Tính cơ năng ban đầu <code>K₀</code> và phân số năng lượng chuyển hóa sang thế năng với <code>m = 1 kg</code>, <code>M = 2 kg</code>:</p>' +
        '<div class="math-block">K₀ = ' + H.frac('1', '2') + ' × (1 kg) × (6 m/s)² = 18 J, &nbsp;&nbsp;&nbsp; ' + H.frac('M', 'm + M') + ' = ' + H.frac('2 kg', '1 kg + 2 kg') + ' = ' + H.frac('2', '3') + '</div>' +
        '<p>Thế năng cực đại mà vật <code>m</code> nhận được tại đỉnh leo và độ cao <code>h<sub>max</sub></code> tương ứng là:</p>' +
        '<div class="math-block">m·g·h<sub>max</sub> = ' + H.frac('2', '3') + ' × 18 J = 12 J &nbsp;&nbsp;⟹&nbsp;&nbsp; h<sub>max</sub> = ' + H.frac('12 J', '(1 kg) × (10 m/s²)') + ' = ' + H.frac('12', '10') + ' m = 1.2 m</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Không cần giải phương trình vận tốc, tỉ số khối lượng cho ngay <code>W<sub>t,max</sub> = 12 J</code> và <code>h<sub>max</sub> = 1.2 m</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng qua định lý xung lượng của áp lực pháp tuyến N &amp; Kết luận):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán xung lực nội bộ:</b> Trong suốt giai đoạn leo dốc, thành phần ngang của áp lực pháp tuyến <code>N·sin α</code> đã truyền cho nêm <code>M = 2 kg</code> xung lượng <code>J<sub>x</sub> = ' + H.frac('M', 'm + M') + 'P<sub>x</sub> = ' + H.frac('2', '3') + ' × 6 = 4 N·s</code> (nâng động năng nêm từ <code>0</code> lên <code>' + H.frac('4²', '2 × 2') + ' = 4 J</code>), đồng thời hãm động lượng ngang của vật <code>m</code> còn <code>2 N·s</code> (động năng ngang của <code>m</code> còn <code>' + H.frac('2²', '2 × 1') + ' = 2 J</code>).</li>' +
        '<li><b>Tổng kiểm tra bảo toàn:</b> Tổng động năng ngang tại đỉnh là <code>4 J + 2 J = 6 J = ' + H.frac('1', '3') + 'K₀</code>, cộng thế năng <code>12 J</code> khớp chính xác <code>18 J</code> ban đầu.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phép đối chiếu bình phương động lượng và xung lượng nội lực xác nhận tuyệt đối <code>h<sub>max</sub> = 1.2 m</code>.</p>'
    },

    302: {
      tab: 'Cách 3: Vô hướng hóa trên lưới đơn vị (x, y)',
      title: 'Phương pháp biến đổi affine chuẩn hóa tọa độ vô hướng (x = V/V₀, y = p/p₀) và trường chỉ số nội năng τ = x·y',
      bodyHtml:
        '<p><b>Bước 1 (Thực hiện phép co giãn affine đưa giản đồ p–V về lưới nguyên không thứ nguyên):</b></p>' +
        '<ul>' +
        '<li>Hiệu suất nhiệt <code>η = ' + H.frac('A', 'Q<sub>thu</sub>') + '</code> là tỉ số không thứ nguyên giữa hai năng lượng nên bất biến tuyệt đối dưới phép đổi thang đơn vị đo áp suất và thể tích. Đặt cặp biến tọa độ vô hướng chuẩn hóa <code>x = ' + H.frac('V', 'V₀') + '</code> và <code>y = ' + H.frac('p', 'p₀') + '</code> (lấy <code>E₀ = p₀V₀</code> làm đơn vị năng lượng cơ sở).</li>' +
        '<li>Trên mặt phẳng lưới nguyên <code>Oxy</code>, chu trình chữ nhật <code>1 → 2 → 3 → 4 → 1</code> có tọa độ 4 đỉnh cực kỳ tinh gọn: <code>1(2; 1) → 2(2; 2) → 3(3; 2) → 4(3; 1) → 1(2; 1)</code>, chạy trên miền <code>x ∈ [2; 3]</code> và <code>y ∈ [1; 2]</code>.</li>' +
        '<li>Định nghĩa chỉ số trạng thái tích số <code>τ = x·y = ' + H.frac('p·V', 'p₀·V₀') + ' = ' + H.frac('n·R·T', 'p₀·V₀') + '</code>. Với khí lý tưởng đơn nguyên tử (bậc tự do <code>i = 3</code>), nội năng chuẩn hóa tại mọi trạng thái chỉ bằng <code>u = ' + H.frac('U', 'p₀V₀') + ' = ' + H.frac('3', '2') + 'τ</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Lập xong bảng chỉ số tích số tại 4 đỉnh nguyên: <code>τ₁ = 2 × 1 = 2</code>, <code>τ₂ = 2 × 2 = 4</code>, <code>τ₃ = 3 × 2 = 6</code>, <code>τ₄ = 3 × 1 = 3</code>.</p>' +
        '<p><b>Bước 2 (Thiết lập công chuẩn hóa và quy tắc dấu dòng nhiệt trên lưới đơn vị):</b> Trên mặt phẳng <code>(x, y)</code>, công cơ học chuẩn hóa <code>a = ' + H.frac('A', 'p₀V₀') + '</code> của chu trình thuận chiều kim đồng hồ bằng chính diện tích hình chữ nhật đơn vị:</p>' +
        '<div class="math-block">a = Δx × Δy = (3 − 2) × (2 − 1) = 1 × 1 = 1 &nbsp;(đơn vị năng lượng p₀V₀)</div>' +
        '<p>Theo Nguyên lý I viết dưới dạng vô hướng <code>q = Δu + a<sub>nhánh</sub> = ' + H.frac('3', '2') + 'Δτ + ∫y·dx</code>, ta phân loại ngay dấu nhiệt lượng từng nhánh theo chiều biến thiên của <code>τ</code> và <code>x</code>:</p>' +
        '<ul>' +
        '<li>Nhánh <code>1 → 2</code> (<code>x = 2</code> không đổi, <code>Δx = 0</code>, <code>τ</code> tăng từ <code>2</code> lên <code>4</code>): <code>a₁₂ = 0</code> và <code>Δu₁₂ &gt; 0</code> nên <code>q₁₂ = ' + H.frac('3', '2') + '(τ₂ − τ₁) &gt; 0</code> (nhánh thu nhiệt).</li>' +
        '<li>Nhánh <code>2 → 3</code> (<code>y = 2</code> không đổi, <code>x</code> tăng từ <code>2</code> lên <code>3</code>, chú ý <code>y·Δx = τ₃ − τ₂</code>): <code>q₂₃ = ' + H.frac('3', '2') + '(τ₃ − τ₂) + (τ₃ − τ₂) = ' + H.frac('5', '2') + '(τ₃ − τ₂) &gt; 0</code> (nhánh thu nhiệt).</li>' +
        '<li>Hai nhánh <code>3 → 4</code> (<code>τ</code> giảm từ <code>6</code> xuống <code>3</code>, <code>Δx = 0</code>) và <code>4 → 1</code> (<code>τ</code> giảm từ <code>3</code> xuống <code>2</code>, <code>Δx = −1 &lt; 0</code>) đều có cả <code>Δu &lt; 0</code> lẫn <code>a<sub>nhánh</sub> ≤ 0</code> nên chắc chắn <code>q₃₄ &lt; 0</code>, <code>q₄₁ &lt; 0</code> (các nhánh tỏa nhiệt cho nguồn lạnh, không đưa vào mẫu số <code>q<sub>thu</sub></code>).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 2:</b> Xác định công chuẩn hóa <code>a = 1</code> và tổng nhiệt thu chuẩn hóa <code>q<sub>thu</sub> = ' + H.frac('3', '2') + '(τ₂ − τ₁) + ' + H.frac('5', '2') + '(τ₃ − τ₂)</code>.</p>' +
        '<p><b>Bước 3 (Tính nhẩm số nguyên trên lưới và suy ra hiệu suất η):</b> Thay các giá trị nguyên <code>τ₁ = 2</code>, <code>τ₂ = 4</code>, <code>τ₃ = 6</code> vào biểu thức <code>q<sub>thu</sub></code>:</p>' +
        '<div class="math-block">q₁₂ = ' + H.frac('3', '2') + ' × (4 − 2) = 3, &nbsp;&nbsp;&nbsp; q₂₃ = ' + H.frac('5', '2') + ' × (6 − 4) = 5 &nbsp;&nbsp;⟹&nbsp;&nbsp; q<sub>thu</sub> = 3 + 5 = 8</div>' +
        '<p>Lấy tỉ số giữa diện tích ô vuông đơn vị <code>a = 1</code> và tổng nhiệt thu chuẩn hóa <code>q<sub>thu</sub> = 8</code>:</p>' +
        '<div class="math-block">η = ' + H.frac('a', 'q<sub>thu</sub>') + ' = ' + H.frac('1', '8') + ' = 0.125 = 12.5%</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Hiệu suất của chu trình động cơ nhiệt là <code>η = 12.5%</code>.</p>' +
        '<p><b>Bước 4 (Kiểm toán khép kín cán cân nhiệt tỏa &amp; So sánh giới hạn Carnot ngoại tiếp):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán chu trình kín:</b> Tổng nhiệt chuẩn hóa tỏa ra trên hai nhánh sau là <code>|q₃₄| + |q₄₁| = ' + H.frac('3', '2') + '(6 − 3) + ' + H.frac('5', '2') + '(3 − 2) = 4.5 + 2.5 = 7</code>; hiệu số <code>q<sub>thu</sub> − |q<sub>tỏa</sub>| = 8 − 7 = 1 = a</code> (bảo toàn năng lượng khớp tuyệt đối).</li>' +
        '<li><b>Đối chiếu định lý Carnot:</b> Chu trình vận hành giữa cực tiểu nhiệt độ tại đỉnh 1 (<code>τ<sub>min</sub> = 2</code>) và cực đại nhiệt độ tại đỉnh 3 (<code>τ<sub>max</sub> = 6</code>); hiệu suất Carnot giới hạn giữa hai ngưỡng nhiệt độ này là <code>η<sub>C</sub> = 1 − ' + H.frac('τ<sub>min</sub>', 'τ<sub>max</sub>') + ' = 1 − ' + H.frac('2', '6') + ' ≈ 66.7% &gt; 12.5%</code>, hoàn toàn thỏa mãn Định lý II Nhiệt động lực học.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phép vô hướng hóa lưới đơn vị loại bỏ toàn bộ ký hiệu dư thừa và xác nhận chắc chắn <code>η = 12.5%</code>.</p>'
    },

    303: {
      tab: 'Cách 3: Nguyên lý Xếp chồng tuyến tính',
      title: 'Phương pháp xếp chồng dòng điện Helmholtz (Superposition Theorem) kích hoạt độc lập từng nguồn E₁ và E₂',
      bodyHtml:
        '<p><b>Bước 1 (Kiểm tra tính tuyến tính của mạng điện &amp; Thiết lập quy tắc tắt nguồn độc lập):</b></p>' +
        '<ul>' +
        '<li>Mạch điện ba nhánh song song nối giữa hai nút <code>A, B</code> chỉ gồm các điện trở tuyến tính bất biến (<code>r₁ = 1 Ω</code>, <code>r₂ = 2 Ω</code>, tải ngoài <code>R = 2 Ω</code>) và hai nguồn suất điện động lý tưởng độc lập (<code>E₁ = 15 V</code>, <code>E₂ = 6 V</code> cùng hướng cực dương về nút <code>A</code>).</li>' +
        '<li>Theo <b>Định lý Xếp chồng Tuyến tính Helmholtz</b>, dòng điện thực chạy qua bất kỳ nhánh nào trong mạch bằng tổng đại số các dòng điện thành phần do từng nguồn riêng lẻ sinh ra khi <i>tất cả các nguồn suất điện động độc lập còn lại bị triệt tiêu</i> (thay suất điện động nguồn tắt bằng dây dẫn nối tắt có <code>E = 0</code>, nhưng <b>bắt buộc giữ nguyên điện trở trong</b> của nguồn đó trong sơ đồ!).</li>' +
        '<li>Chọn chiều dương quy ước cho dòng điện qua tải <code>R</code> là chiều từ nút <code>A</code> sang nút <code>B</code>: <code>I = I<sub>R</sub><sup>(1)</sup> + I<sub>R</sub><sup>(2)</sup></code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Tách bài toán mạch nhiều nguồn phức tạp thành hai bài toán mạch một nguồn nối tiếp – song song cơ bản.</p>' +
        '<p><b>Bước 2 (Giải Trạng thái con 1 — Chỉ kích hoạt E₁ = 15 V, nối tắt E₂ = 0):</b> Khi thay <code>E₂ = 0</code>, điện trở trong <code>r₂ = 2 Ω</code> của nhánh 2 trở thành một điện trở thụ động mắc song song trực tiếp với tải <code>R = 2 Ω</code> giữa hai nút <code>A, B</code>. Điện trở tương đương cụm song song, điện trở toàn mạch nhìn từ <code>E₁</code> và dòng tổng <code>I<sub>1a</sub></code> phát ra từ <code>E₁</code> là:</p>' +
        '<div class="math-block">R<sub>∥1</sub> = ' + H.frac('r₂ · R', 'r₂ + R') + ' = ' + H.frac('2 × 2', '2 + 2') + ' = 1 Ω &nbsp;&nbsp;⟹&nbsp;&nbsp; R<sub>tđ1</sub> = r₁ + R<sub>∥1</sub> = 1 + 1 = 2 Ω &nbsp;&nbsp;⟹&nbsp;&nbsp; I<sub>1a</sub> = ' + H.frac('E₁', 'R<sub>tđ1</sub>') + ' = ' + H.frac('15 V', '2 Ω') + ' = 7.5 A</div>' +
        '<p>Tại nút <code>A</code>, dòng <code>I<sub>1a</sub> = 7.5 A</code> phân nhánh vào hai điện trở bằng nhau (<code>r₂ = R = 2 Ω</code>) nên chia đôi đều đặn theo chiều <code>A → B</code>:</p>' +
        '<div class="math-block">I<sub>R</sub><sup>(1)</sup> = ' + H.frac('1', '2') + ' · I<sub>1a</sub> = ' + H.frac('7.5 A', '2') + ' = 3.75 A &nbsp;&nbsp;(đồng thời dòng ép ngược qua nhánh 2 từ A → B là 3.75 A)</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Riêng nguồn mạnh <code>E₁ = 15 V</code> đóng góp dòng thành phần <code>I<sub>R</sub><sup>(1)</sup> = +3.75 A</code> qua tải <code>R</code>.</p>' +
        '<p><b>Bước 3 (Giải Trạng thái con 2 — Chỉ kích hoạt E₂ = 6 V, nối tắt E₁ = 0 &amp; Xếp chồng tổng hợp):</b> Khi thay <code>E₁ = 0</code>, điện trở trong <code>r₁ = 1 Ω</code> mắc song song với tải <code>R = 2 Ω</code>. Tính tổng trở nhìn từ <code>E₂</code> và dòng tổng <code>I<sub>2b</sub></code> do riêng <code>E₂</code> phát ra:</p>' +
        '<div class="math-block">R<sub>∥2</sub> = ' + H.frac('r₁ · R', 'r₁ + R') + ' = ' + H.frac('1 × 2', '1 + 2') + ' = ' + H.frac('2', '3') + ' Ω, &nbsp;&nbsp; R<sub>tđ2</sub> = r₂ + R<sub>∥2</sub> = 2 + ' + H.frac('2', '3') + ' = ' + H.frac('8', '3') + ' Ω &nbsp;&nbsp;⟹&nbsp;&nbsp; I<sub>2b</sub> = ' + H.frac('6 V', '8/3 Ω') + ' = ' + H.frac('18', '8') + ' A = 2.25 A</div>' +
        '<p>Áp dụng quy tắc chia dòng nghịch đảo điện trở giữa hai nhánh song song <code>r₁ = 1 Ω</code> và <code>R = 2 Ω</code> tại nút <code>A</code>, rồi cộng xếp chồng hai trạng thái con:</p>' +
        '<div class="math-block">I<sub>R</sub><sup>(2)</sup> = I<sub>2b</sub> · ' + H.frac('r₁', 'r₁ + R') + ' = 2.25 × ' + H.frac('1', '1 + 2') + ' = 0.75 A &nbsp;&nbsp;⟹&nbsp;&nbsp; I = I<sub>R</sub><sup>(1)</sup> + I<sub>R</sub><sup>(2)</sup> = 3.75 A + 0.75 A = 4.5 A</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Cường độ dòng điện tổng hợp chạy qua điện trở tải <code>R</code> là <code>I = 4.5 A</code> (chiều từ <code>A</code> đến <code>B</code>).</p>' +
        '<p><b>Bước 4 (Giải mã bản chất hiện tượng nạp ngược trên nguồn yếu E₂ bằng xếp chồng &amp; Kiểm chứng):</b></p>' +
        '<ul>' +
        '<li><b>Bức tranh vật lí rõ nét của hiện tượng nạp ngược:</b> Xếp chồng dòng điện trên nhánh 2 (lấy chiều phóng điện từ <code>B → A</code> làm chiều dương): riêng <code>E₂</code> tự phát ra <code>+2.25 A</code>, nhưng riêng <code>E₁</code> lại đẩy ngược một dòng <code>−3.75 A</code> từ <code>A → B</code> xuyên qua nhánh 2! Dòng tổng hợp qua nguồn 2 là <code>I₂ = 2.25 − 3.75 = −1.50 A</code>, chứng tỏ nguồn mạnh <code>E₁</code> thắng thế và ép nguồn yếu <code>E₂</code> chuyển sang chế độ thu điện (nạp ngược với dòng <code>1.50 A</code>).</li>' +
        '<li><b>Kiểm tra định luật nút Kirchhoff tại A:</b> Dòng thực nguồn 1 phát ra là <code>I₁ = 7.50 − (2.25 − 0.75) = 6.00 A</code>; dòng rời nút <code>A</code> gồm <code>I<sub>R</sub> = 4.50 A</code> và dòng nạp vào nhánh 2 là <code>1.50 A</code>, tổng <code>4.50 + 1.50 = 6.00 A</code> (khớp tuyệt đối <code>U<sub>AB</sub> = I·R = 4.5 × 2 = 9.0 V</code>).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Định lý xếp chồng vừa cho đáp số chính xác <code>I = 4.5 A</code> vừa phơi bày cơ chế cạnh tranh dòng giữa hai nguồn bất đối xứng.</p>'
    },

    304: {
      tab: 'Cách 3: Cực trị vi phân giải tích dD/dr₁ = 0',
      title: 'Phương pháp khảo sát cực trị giải tích bằng phép lấy vi phân hàm ẩn góc lệch D(r₁) trên hệ phương trình lăng kính',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập hàm mục tiêu góc lệch D theo biến độc lập r₁ trên miền tia ló khả dĩ):</b></p>' +
        '<ul>' +
        '<li>Xét lăng kính tam giác đều có góc chiết quang <code>A = 60°</code>, chiết suất tỉ đối với không khí <code>n = √2</code>. Gọi <code>i₁, i₂ ∈ (0°; 90°)</code> lần lượt là góc tới ở mặt bên thứ nhất và góc ló ở mặt bên thứ hai; <code>r₁, r₂ ∈ (0°; 60°)</code> là hai góc khúc xạ tương ứng bên trong khối thủy tinh.</li>' +
        '<li>Bốn góc này bị ràng buộc bởi hệ 4 phương trình lăng kính kinh điển: <code>sin i₁ = n·sin r₁</code>, <code>sin i₂ = n·sin r₂</code>, <code>r₁ + r₂ = A = 60°</code> và góc lệch toàn phần <code>D = i₁ + i₂ − A</code>.</li>' +
        '<li>Góc giới hạn phản xạ toàn phần là <code>r<sub>gh</sub> = arcsin(1/√2) = 45°</code>. Để tia sáng ló được ra không khí ở mặt bên thứ hai không bị phản xạ toàn phần, ta xét biến độc lập <code>r₁</code> chạy trên khoảng mở khả vi <code>r₁ ∈ (15°; 45°)</code> (khi đó cả <code>r₁</code> và <code>r₂ = 60° − r₁</code> đều nhỏ hơn <code>45°</code>, nên <code>cos i₁ &gt; 0</code> và <code>cos i₂ &gt; 0</code>).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Hàm góc lệch <code>D(r₁) = i₁(r₁) + i₂(r₁) − A</code> là hàm trơn khả vi liên tục trên toàn miền truyền qua <code>r₁ ∈ (15°; 45°)</code>.</p>' +
        '<p><b>Bước 2 (Vi phân hệ phương trình hàm ẩn Snell và giải điều kiện dừng dD/dr₁ = 0):</b> Lấy vi phân hai vế của phương trình góc chiết quang <code>r₁ + r₂ = A</code> (với <code>A = 60°</code> là hằng số): <code>dr₁ + dr₂ = 0 ⟹ ' + H.frac('dr₂', 'dr₁') + ' = −1</code>. Lấy vi phân hai phương trình định luật khúc xạ Snell:</p>' +
        '<div class="math-block">cos i₁ · di₁ = n · cos r₁ · dr₁ &nbsp;⟹&nbsp; ' + H.frac('di₁', 'dr₁') + ' = ' + H.frac('n · cos r₁', 'cos i₁') + '; &nbsp;&nbsp;&nbsp; cos i₂ · di₂ = n · cos r₂ · dr₂ &nbsp;⟹&nbsp; ' + H.frac('di₂', 'dr₁') + ' = −' + H.frac('n · cos r₂', 'cos i₂') + '</div>' +
        '<p>Đạo hàm bậc nhất của góc lệch <code>D = i₁ + i₂ − A</code> theo <code>r₁</code> bằng tổng hai đạo hàm trên. Cho <code>' + H.frac('dD', 'dr₁') + ' = 0</code> để tìm điểm dừng cực trị:</p>' +
        '<div class="math-block">' + H.frac('dD', 'dr₁') + ' = n · (' + H.frac('cos r₁', 'cos i₁') + ' − ' + H.frac('cos r₂', 'cos i₂') + ') = 0 &nbsp;&nbsp;⟺&nbsp;&nbsp; ' + H.frac('cos² r₁', 'cos² i₁') + ' = ' + H.frac('cos² r₂', 'cos² i₂') + ' &nbsp;&nbsp;⟺&nbsp;&nbsp; ' + H.frac('1 − sin² r₁', '1 − n²·sin² r₁') + ' = ' + H.frac('1 − sin² r₂', '1 − n²·sin² r₂') + '</div>' +
        '<p>Quy đồng khử mẫu dương và thu gọn các hạng tử tích chéo: <code>(1 − sin² r₁)(1 − n²·sin² r₂) = (1 − sin² r₂)(1 − n²·sin² r₁) ⟺ (n² − 1)(sin² r₁ − sin² r₂) = 0</code>. Vì <code>n = √2 ⟹ n² − 1 = 1 ≠ 0</code> và <code>r₁, r₂ ∈ (15°; 45°)</code> là các góc nhọn dương, hàm <code>sin r</code> đồng biến ngặt nên phương trình có nghiệm duy nhất <code>r₁ = r₂ = ' + H.frac('A', '2') + ' = 30°</code>.</p>' +
        '<p>✅ <b>Chốt Bước 2:</b> Phép giải tích vi phân chứng minh chặt chẽ nghiệm dừng duy nhất xảy ra tại cấu hình đối xứng <code>r₁ = r₂ = 30°</code>.</p>' +
        '<p><b>Bước 3 (Kiểm tra dấu đạo hàm bậc hai &amp; Thay số tính góc tới i₁ và góc lệch cực tiểu Dₘᵢₙ):</b> Vì hàm <code>f(r) = ' + H.frac('cos r', '√(1 − n²·sin² r)') + '</code> có tử số nghịch biến nhưng mẫu số nghịch biến nhanh hơn khi <code>n &gt; 1</code> (cụ thể <code>f′(r) = ' + H.frac('(n² − 1)sin r', '(1 − n²·sin² r)<sup>3/2</sup>') + ' &gt; 0</code> là hàm đồng biến ngặt!), nên khi <code>r₁ &lt; 30° &lt; r₂</code> thì <code>' + H.frac('dD', 'dr₁') + ' &lt; 0</code>, còn khi <code>r₁ &gt; 30° &gt; r₂</code> thì <code>' + H.frac('dD', 'dr₁') + ' &gt; 0</code>, khẳng định <code>r₁ = 30°</code> là <b>điểm cực tiểu tuyệt đối</b>! Thay <code>r₁ = 30°</code> và <code>n = √2</code> vào định luật Snell:</p>' +
        '<div class="math-block">sin i₁ = n · sin r₁ = √2 × sin 30° = √2 × ' + H.frac('1', '2') + ' = ' + H.frac('√2', '2') + ' &nbsp;&nbsp;⟹&nbsp;&nbsp; i₁ = i₂ = 45°</div>' +
        '<div class="math-block">D<sub>min</sub> = i₁ + i₂ − A = 45° + 45° − 60° = 30°</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Giá trị góc lệch cực tiểu của tia sáng qua lăng kính là <code>D<sub>min</sub> = 30°</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng bằng giá trị biên miền khả dĩ &amp; Ý nghĩa nguyên lý Fermat):</b></p>' +
        '<ul>' +
        '<li><b>Đối chiếu tại biên miền truyền qua:</b> Khi cho góc tới tiến sát biên <code>i₁ → 90°</code> (tức <code>r₁ → 45°</code>, <code>r₂ → 15°</code>, <code>sin i₂ = √2·sin 15° = ' + H.frac('√3 − 1', '2') + ' ≈ 0.366 ⟹ i₂ ≈ 21.47°</code>), góc lệch ở biên vọt lên tới <code>D<sub>biên</sub> = 90° + 21.47° − 60° = 51.47° &gt; 30°</code>, xác nhận đồ thị chữ U của hàm <code>D(i₁)</code> đạt đáy thấp nhất tại <code>(i₁ = 45°, D<sub>min</sub> = 30°)</code>.</li>' +
        '<li><b>Giá trị phương pháp luận:</b> Khác với lý luận thuận nghịch tia sáng (chỉ chứng minh tồn tại cực trị đối xứng chứ chưa loại trừ khả năng đó là cực đại!), phép chứng minh đạo hàm <code>f′(r) &gt; 0</code> với <code>n &gt; 1</code> khẳng định trọn vẹn cả điều kiện cần lẫn điều kiện đủ (và giải thích luôn vì sao nếu đặt lăng kính rỗng <code>n &lt; 1</code> trong nước thì điểm đối xứng lại đảo thành góc lệch theo chiều ngược lại!).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khảo sát giải tích vi phân hoàn chỉnh xác nhận duy nhất <code>D<sub>min</sub> = 30°</code>.</p>'
    },

    305: {
      tab: 'Cách 3: Đường tròn pha Fresnel (Bộ ba 5–12–13)',
      title: 'Phương pháp véc-tơ quay Fresnel trên mặt phẳng pha chuẩn hóa (x, −v/ω) và tam giác vuông Pythagore 5–12–13',
      bodyHtml:
        '<p><b>Bước 1 (Chuẩn hóa tần số góc riêng ω và xác định hình chiếu vị trí lò xo tự nhiên trên trục li độ):</b></p>' +
        '<ul>' +
        '<li>Đổi toàn bộ dữ kiện về chuẩn SI và xăng-ti-mét đồng nhất trên đường tròn pha: độ cứng lò xo <code>k = 40 N/m</code>, khối lượng vật <code>m = 0.40 kg</code>, gia tốc trọng trường <code>g = 10 m/s²</code>, biên độ dao động <code>A = 26 cm</code>.</li>' +
        '<li>Tính tần số góc riêng <code>ω</code> của con lắc và độ dãn tĩnh <code>Δℓ₀</code> của lò xo tại vị trí cân bằng <code>O</code> (nơi lực đàn hồi <code>k·Δℓ₀</code> cân bằng với trọng lực <code>m·g</code>):</li>' +
        '</ul>' +
        '<div class="math-block">ω = √(' + H.frac('k', 'm') + ') = √(' + H.frac('40 N/m', '0.40 kg') + ') = √100 = 10 rad/s, &nbsp;&nbsp;&nbsp; Δℓ₀ = ' + H.frac('m · g', 'k') + ' = ' + H.frac('0.40 × 10', '40') + ' = 0.10 m = 10 cm</div>' +
        '<ul>' +
        '<li>Chọn trục tọa độ thẳng đứng <code>Ox</code> có gốc <code>O</code> tại vị trí cân bằng, chiều dương hướng xuống dưới: vị trí lò xo không biến dạng nằm cao hơn <code>O</code> một đoạn đúng bằng <code>Δℓ₀</code> nên ứng với li độ <code>x = −10 cm</code> (vì <code>|x| = 10 cm &lt; A = 26 cm</code>, vật đi qua vị trí này hai lần trong mỗi chu kỳ).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Xác định xong tần số góc <code>ω = 10 rad/s</code> và hoành độ pha tại điểm lò xo tự nhiên <code>|x| = 10 cm</code> trên đường tròn bán kính <code>A = 26 cm</code>.</p>' +
        '<p><b>Bước 2 (Thiết lập đường tròn pha chuẩn hóa bán kính A và nhận diện bộ ba Pythagore 5–12–13):</b> Trên mặt phẳng pha chuẩn hóa có trục hoành là li độ <code>x = A·cos Φ</code> và trục tung là vận tốc quy đổi <code>u = −' + H.frac('v', 'ω') + ' = A·sin Φ</code> (cùng có thứ nguyên chiều dài!), trạng thái tức thời của con lắc được biểu diễn bởi đầu mút véc-tơ quay Fresnel ' + H.vec('A') + ' có độ dài không đổi bằng <code>A = 26 cm</code>:</p>' +
        '<div class="math-block">x² + u² = A² &nbsp;&nbsp; với &nbsp;&nbsp; |u| = ' + H.frac('|v|', 'ω') + ' = √(A² − x²)</div>' +
        '<p>Xét tam giác vuông Fresnel tạo bởi bán kính véc-tơ quay <code>A</code>, hình chiếu li độ <code>|x|</code> và cạnh vuông góc vận tốc chuẩn hóa <code>|u|</code>: ta phát hiện ngay tỉ lệ số nguyên Pythagore kinh điển <code>(5; 12; 13)</code> nhân hệ số đồng dạng <code>k₀ = 2 cm</code> mà không cần bấm máy khai căn số lớn:</p>' +
        '<div class="math-block">A = 26 cm = 2 × 13 cm, &nbsp;&nbsp;&nbsp; |x| = 10 cm = 2 × 5 cm &nbsp;&nbsp;⟹&nbsp;&nbsp; |u| = 2 × √(13² − 5²) = 2 × 12 cm = 24 cm</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Hình học đường tròn pha Fresnel cho ngay biên độ vận tốc chuẩn hóa tại vị trí tự nhiên là <code>|u| = 24 cm = 0.24 m</code>.</p>' +
        '<p><b>Bước 3 (Quy đổi từ tung độ pha chuẩn hóa sang tốc độ dài thực tế theo đơn vị m/s):</b> Nhân độ dài cạnh vuông góc <code>|u| = 0.24 m</code> với tốc độ góc quay Fresnel <code>ω = 10 rad/s</code> để thu được tốc độ thực của vật nặng:</p>' +
        '<div class="math-block">v = ω · |u| = (10 rad/s) × (0.24 m) = 2.4 m/s</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Tốc độ của vật ngay khi đi qua vị trí lò xo không biến dạng là <code>v = 2.4 m/s</code> (bằng <code>' + H.frac('12', '13') + ' ≈ 92.3%</code> tốc độ cực đại <code>v<sub>max</sub> = ωA = 2.6 m/s</code>).</p>' +
        '<p><b>Bước 4 (Khai thác thêm thông tin thời gian nén lò xo từ góc Fresnel &amp; Kiểm chứng):</b></p>' +
        '<ul>' +
        '<li><b>Ưu thế vượt trội của đường tròn Fresnel:</b> Không chỉ cho ngay tốc độ <code>v = 2.4 m/s</code>, tam giác vuông <code>5–12–13</code> còn cho biết ngay góc quét trong giai đoạn lò xo bị nén (phía trên điểm <code>x = −10 cm</code> đến biên trên <code>x = −26 cm</code>) là <code>ΔΦ<sub>nén</sub> = 2·arccos(' + H.frac('5', '13') + ') ≈ 2.262 rad</code>, tức thời gian lò xo bị nén trong mỗi chu kỳ là <code>Δt<sub>nén</sub> = ' + H.frac('ΔΦ<sub>nén</sub>', 'ω') + ' ≈ 0.226 s</code>!</li>' +
        '<li><b>Kiểm tra ngược định lý Pythagore động năng – thế năng:</b> <code>' + H.frac('1', '2') + 'k(x² + u²) = ' + H.frac('1', '2') + ' × 40 × (0.10² + 0.24²) = 20 × 0.0676 = 1.352 J = ' + H.frac('1', '2') + ' × 40 × 0.26² = W<sub>cơ</sub></code> (khớp <code>100%</code>).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phép dựng véc-tơ quay Fresnel kết hợp bộ ba Pythagore <code>5–12–13</code> khẳng định tuyệt đối <code>v = 2.4 m/s</code>.</p>'
    },

    306: {
      tab: 'Cách 3: Con lắc tương đương của đoạn dây thêm ΔL',
      title: 'Phương pháp quy đổi "Con lắc mét chuẩn" từ hiệu vi sai đoạn dây chèn thêm ΔL = 0.80 m và truy xuất bán kính quả cầu r',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập mô hình vật lí chiều dài hiệu dụng và phép khử vi sai điểm treo – tâm khối):</b></p>' +
        '<ul>' +
        '<li>Trong thực nghiệm con lắc đơn góc nhỏ (<code>α₀ &lt; 5°</code>), chiều dài vật lí thực sự quyết định chu kỳ dao động là khoảng cách từ điểm treo cố định tới khối tâm quả cầu đồng chất: <code>ℓ = L + r</code>, trong đó <code>L</code> là chiều dài sợi dây đo được bằng thước và <code>r</code> là bán kính chưa biết của quả cầu nặng (sai số hệ thống hằng định).</li>' +
        '<li>Tại hai điểm chuẩn nằm trên đường thẳng thực nghiệm khớp tốt nhất: trạng thái 1 có <code>L₁ = 0.25 m</code>, <code>T₁² = 1.05 s²</code> (ứng với <code>ℓ₁ = L₁ + r</code>); trạng thái 2 có <code>L₂ = 1.05 m</code>, <code>T₂² = 4.25 s²</code> (ứng với <code>ℓ₂ = L₂ + r</code>); đề cho hằng số <code>π² = 9.87</code>.</li>' +
        '<li>Khi tăng chiều dài dây từ <code>L₁</code> lên <code>L₂</code>, độ tăng chiều dài thực của con lắc đúng bằng đoạn dây thuần túy được nhả thêm: <code>Δℓ = ℓ₂ − ℓ₁ = (L₂ + r) − (L₁ + r) = L₂ − L₁</code> (bán kính <code>r</code> cũng như mọi độ dịch chuyển nhỏ ở nút buộc dây tự triệt tiêu hoàn toàn!).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Độ chênh chiều dài vật lí thực giữa hai trạng thái không phụ thuộc kích thước quả cầu và bằng chính xác <code>ΔL = 1.05 − 0.25 = 0.80 m</code>.</p>' +
        '<p><b>Bước 2 (Định lý "Con lắc đơn tương đương" của phần dây chèn thêm ΔL):</b> Từ định luật đẳng thời Galileo – Huygens cho hai chiều dài thực <code>T₁² = ' + H.frac('4π²', 'g') + '·ℓ₁</code> và <code>T₂² = ' + H.frac('4π²', 'g') + '·ℓ₂</code>, hiệu hai bình phương chu kỳ thỏa mãn phương trình có dạng hệt như một con lắc đơn độc lập chiều dài <code>ΔL</code>:</p>' +
        '<div class="math-block">T<sub>eq</sub>² = T₂² − T₁² = ' + H.frac('4π²', 'g') + ' · (ℓ₂ − ℓ₁) = ' + H.frac('4π²', 'g') + ' · ΔL</div>' +
        '<p>Ý nghĩa vật lí sâu sắc của hệ thức này (cũng là nền tảng của con lắc thuận nghịch Kater trong trắc địa học): nếu cắt riêng đoạn dây nhả thêm <code>ΔL = 0.80 m</code> để làm một <b>con lắc toán học lý tưởng</b> treo chất điểm, thì bình phương chu kỳ của nó phải bằng đúng <code>T<sub>eq</sub>² = T₂² − T₁²</code>! Từ đó quy chuẩn về bình phương chu kỳ của <b>con lắc mét chuẩn</b> (chiều dài đơn vị <code>ℓ<sub>1m</sub> = 1.00 m</code>):</p>' +
        '<div class="math-block">T<sub>1m</sub>² = ' + H.frac('T₂² − T₁²', 'ΔL') + ' × (1.00 m) &nbsp;&nbsp;⟹&nbsp;&nbsp; g = ' + H.frac('4π² × (1.00 m)', 'T<sub>1m</sub>²') + '</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Quy bài toán hồi quy hai điểm về phép xác định chu kỳ của con lắc đơn chuẩn dài <code>1.00 m</code>.</p>' +
        '<p><b>Bước 3 (Thay số tính chu kỳ con lắc mét chuẩn và gia tốc trọng trường g):</b> Tính hiệu bình phương chu kỳ <code>T<sub>eq</sub>²</code> ứng với đoạn dây tăng thêm <code>ΔL = 0.80 m</code>:</p>' +
        '<div class="math-block">T<sub>eq</sub>² = 4.25 s² − 1.05 s² = 3.20 s², &nbsp;&nbsp;&nbsp; ΔL = 1.05 m − 0.25 m = 0.80 m</div>' +
        '<p>Quy đổi sang bình phương chu kỳ của con lắc dài đúng <code>1.00 m</code> và thay <code>π² = 9.87</code> để tìm <code>g</code>:</p>' +
        '<div class="math-block">T<sub>1m</sub>² = ' + H.frac('3.20 s²', '0.80 m') + ' × 1.00 m = 4.00 s² &nbsp;(tức chu kỳ T<sub>1m</sub> = 2.00 s — đúng bằng "con lắc giây" lịch sử!)</div>' +
        '<div class="math-block">g = ' + H.frac('4 × 9.87 × 1.00 m', '4.00 s²') + ' = 9.87 m/s²</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Gia tốc trọng trường tại nơi làm thí nghiệm là <code>g = 9.87 m/s²</code>.</p>' +
        '<p><b>Bước 4 (Truy xuất ngược bán kính thực của quả cầu nặng r để kiểm định tính hợp lí thực nghiệm):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán kích thước quả nặng ẩn:</b> Vì mỗi mét chiều dài thật đóng góp đúng <code>4.00 s²</code> vào <code>T²</code>, chiều dài thật ở lần đo 1 là <code>ℓ₁ = ' + H.frac('1.05 s²', '4.00 s²/m') + ' = 0.2625 m</code>. Trừ đi chiều dài dây <code>L₁ = 0.2500 m</code> cho ta bán kính quả cầu <code>r = 0.2625 − 0.2500 = 0.0125 m = 1.25 cm</code> (quả bi thép đường kính <code>2.50 cm</code> chuẩn trong bộ thí nghiệm Vật lí THPT!).</li>' +
        '<li><b>Thử lại vào điểm P₂:</b> Với <code>r = 0.0125 m</code> và <code>L₂ = 1.05 m</code>, chiều dài thật là <code>ℓ₂ = 1.0625 m</code>, cho <code>T₂² = 4.00 × 1.0625 = 4.25 s²</code> (trùng khít dữ kiện đề bài <code>100%</code>).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Tư duy con lắc tương đương hiệu vi sai vừa cho ngay <code>g = 9.87 m/s²</code> vừa khôi phục chính xác bán kính bi thép <code>r = 1.25 cm</code>.</p>'
    },

    307: {
      tab: 'Cách 3: Hệ trục Tiếp tuyến – Pháp tuyến mặt nghiêng',
      title: 'Phương pháp chiếu định luật II Newton lên hệ trục nghiêng (Ox′ dọc mặt dốc, Oy′ vuông góc mặt dốc) tách trực tiếp phản lực N',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập hệ trục tọa độ nghiêng gắn với mặt cắt đường đua trong hệ quy chiếu quán tính):</b></p>' +
        '<ul>' +
        '<li>Khác với Cách 1 (chiếu lên trục ngang – đứng làm cả hai phương trình đều dính đồng thời hai ẩn <code>N</code> và <code>f<sub>msn</sub></code>) và Cách 2 (dùng lực quán tính ly tâm), ta đứng hoàn toàn trong <b>hệ quy chiếu quán tính mặt đất</b> nhưng chọn hệ trục trực giao xoay theo mặt đường nghiêng góc <code>θ</code> (với <code>tan θ = 0.50 = ' + H.frac('1', '2') + '</code>, <code>R = 90 m</code>, <code>μ = ' + H.frac('1', '3') + '</code>, <code>g = 10 m/s²</code>):</li>' +
        '<li>Chọn trục <code>Ox′</code> nằm dọc theo mặt đường nghiêng hướng từ trên xuống về phía thấp của khúc cua, và trục pháp tuyến <code>Oy′</code> vuông góc hướng từ mặt đường nghiêng lên trên.</li>' +
        '<li>Lưu ý sống còn về hình học động học: quỹ đạo của ô tô là đường tròn <b>nằm trong mặt phẳng ngang</b> bán kính <code>R = 90 m</code>, nên véc-tơ gia tốc hướng tâm ' + H.vec('a') + '<sub>ht</sub> (độ lớn <code>a<sub>ht</sub> = ' + H.frac('v²', 'R') + '</code>) có phương <b>nằm ngang hướng vào tâm cua</b> — tức hợp với chiều dương <code>Ox′</code> một góc <code>θ</code> và hợp với chiều dương <code>Oy′</code> một góc phụ <code>(90° − θ)</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Trên hệ trục xoay <code>(Ox′, Oy′)</code>, hình chiếu của gia tốc hướng tâm nằm ngang lần lượt là <code>a<sub>x′</sub> = ' + H.frac('v²', 'R') + '·cos θ &gt; 0</code> và <code>a<sub>y′</sub> = +' + H.frac('v²', 'R') + '·sin θ &gt; 0</code>.</p>' +
        '<p><b>Bước 2 (Chiếu phương trình Newton lên trục pháp tuyến Oy′ để giải thẳng áp lực N trong một dòng):</b> Ở tốc độ cực đại <code>v = v<sub>max</sub></code>, xe có xu hướng văng trượt lên phía mép trên mặt dốc nên lực ma sát nghỉ cực đại <code>f<sub>msn,max</sub> = μ·N</code> nằm hoàn toàn dọc theo chiều dương trục <code>Ox′</code> (hình chiếu lên <code>Oy′</code> bằng <code>0</code>!). Chiếu phương trình <code>m·' + H.vec('a') + '<sub>ht</sub> = m·' + H.vec('g') + ' + ' + H.vec('N') + ' + ' + H.vec('f') + '<sub>msn</sub></code> lên trục <code>Oy′</code>:</p>' +
        '<div class="math-block">N − m · g · cos θ = m · ' + H.frac('v<sub>max</sub>²', 'R') + ' · sin θ &nbsp;&nbsp;⟹&nbsp;&nbsp; N = m · (g · cos θ + ' + H.frac('v<sub>max</sub>²', 'R') + ' · sin θ)</div>' +
        '<p>Biểu thức này cho thấy rõ bản chất cơ học: khi ô tô ôm cua nghiêng tốc độ cao, mặt đường phải cung cấp phản lực <code>N</code> lớn hơn <code>m·g·cos θ</code> để bẻ hướng xe vào đường tròn ngang, và chính phần gia tăng áp lực <code>m(' + H.frac('v²', 'R') + ')sin θ</code> này lại tự động làm tăng ngưỡng ma sát nghỉ <code>μ·N</code> giữ lốp xe!</p>' +
        '<p>Chiếu tiếp phương trình định luật II Newton lên trục dọc mặt dốc <code>Ox′</code> ở ngưỡng trượt giới hạn <code>f<sub>msn</sub> = μ·N</code>:</p>' +
        '<div class="math-block">m · g · sin θ + μ · N = m · ' + H.frac('v<sub>max</sub>²', 'R') + ' · cos θ</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Nhờ trục <code>Oy′ ⊥ ' + H.vec('f') + '<sub>msn</sub></code>, ta tách được tường minh <code>N</code> ngay lập tức mà không cần giải hệ định thức Cramer hai ẩn.</p>' +
        '<p><b>Bước 3 (Thế N vào phương trình dọc dốc Ox′, chia cho m·cos θ và thay số chuẩn SI):</b> Thế biểu thức <code>N</code> vừa tìm được vào phương trình trục <code>Ox′</code> rồi chia cả hai vế cho tích dương <code>m · cos θ &gt; 0</code>:</p>' +
        '<div class="math-block">g · tan θ + μ · (g + ' + H.frac('v<sub>max</sub>²', 'R') + ' · tan θ) = ' + H.frac('v<sub>max</sub>²', 'R') + ' &nbsp;&nbsp;⟺&nbsp;&nbsp; ' + H.frac('v<sub>max</sub>²', 'R') + ' · (1 − μ · tan θ) = g · (tan θ + μ)</div>' +
        '<p>Kiểm tra điều kiện không tự khóa <code>1 − μ·tan θ = 1 − ' + H.frac('1', '3') + ' × ' + H.frac('1', '2') + ' = ' + H.frac('5', '6') + ' &gt; 0</code>, rút biểu thức <code>v<sub>max</sub>²</code> và thay số <code>g = 10 m/s²</code>, <code>R = 90 m</code>, <code>tan θ = ' + H.frac('1', '2') + '</code>, <code>μ = ' + H.frac('1', '3') + '</code>:</p>' +
        '<div class="math-block">v<sub>max</sub>² = g · R · ' + H.frac('tan θ + μ', '1 − μ · tan θ') + ' = 10 × 90 × ' + H.frac('1/2 + 1/3', '1 − (1/3) × (1/2)') + ' = 900 × ' + H.frac('5/6', '5/6') + ' = 900 m²/s² &nbsp;&nbsp;⟹&nbsp;&nbsp; v<sub>max</sub> = 30 m/s</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Tốc độ an toàn tối đa của ô tô khi qua khúc cua nghiêng là <code>v<sub>max</sub> = 30 m/s</code> (tức <code>108 km/h</code>).</p>' +
        '<p><b>Bước 4 (Kiểm chứng áp lực thực lên lốp xe &amp; Điều kiện tự khóa siêu nghiêng μ·tan θ ≥ 1):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán lực theo từng phương tại v<sub>max</sub> = 30 m/s:</b> Gia tốc hướng tâm lúc này đạt đúng <code>a<sub>ht</sub> = ' + H.frac('30²', '90') + ' = 10 m/s² = 1.0 g</code>! Với <code>cos θ = ' + H.frac('2', '√5') + '</code> và <code>sin θ = ' + H.frac('1', '√5') + '</code>, phản lực mặt đường tăng lên tới <code>N = m(10 × ' + H.frac('2', '√5') + ' + 10 × ' + H.frac('1', '√5') + ') = ' + H.frac('30', '√5') + 'm = 6√5·m ≈ 1.34 mg</code>; vế trái trục <code>Ox′</code> là <code>mg·' + H.frac('1', '√5') + ' + ' + H.frac('1', '3') + '·' + H.frac('30', '√5') + 'm = ' + H.frac('20', '√5') + 'm</code> bằng đúng vế phải <code>m·10·' + H.frac('2', '√5') + ' = ' + H.frac('20', '√5') + 'm</code>!</li>' +
        '<li><b>Mở rộng vật lí thú vị từ mẫu số (1 − μ·tan θ):</b> Công thức trên trục nghiêng chỉ ra ngay nếu lòng chảo đua xe mô-tô lòng cầu nghiêng dốc tới mức <code>tan θ ≥ ' + H.frac('1', 'μ') + ' = 3</code> (góc dốc <code>θ ≥ 71.6°</code>), mẫu số <code>1 − μ·tan θ ≤ 0</code> khiến xe chạy nhanh bao nhiêu cũng không bao giờ trượt văng lên trên (chỉ còn bị giới hạn bởi độ bền khung gầm và lốp xe)!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phép chiếu lên hệ trục tiếp tuyến – pháp tuyến mặt dốc kiểm chứng trọn vẹn <code>v<sub>max</sub> = 30 m/s</code>.</p>'
    },

    308: {
      tab: 'Cách 3: Hệ quy chiếu trôi E×B & Xung lượng Lorentz',
      title: 'Phương pháp biến đổi sang hệ quy chiếu trôi hướng dẫn tâm v_d = E/B₁ kết hợp tích phân xung lượng Lorentz không cần giả thiết quỹ đạo tròn',
      bodyHtml:
        '<p><b>Bước 1 (Biến đổi Galileo trường điện từ sang Hệ quy chiếu trôi E × B trong bộ lọc Wien):</b></p>' +
        '<ul>' +
        '<li>Trong Vật lí Plasma và Điện động lực học nâng cao, chuyển động của hạt mang điện <code>q = +e = 1.60 × 10⁻¹⁹ C</code> trong trường điện – từ vuông góc (<code>E = 3.20 × 10⁴ V/m</code>, <code>B₁ = 0.20 T</code>) được giải đẹp nhất bằng phép chuyển từ hệ phòng thí nghiệm <code>K</code> sang <b>hệ quy chiếu quán tính trôi</b> <code>K′</code> chuyển động thẳng đều dọc theo trục khe lọc <code>Oy</code> với vận tốc trôi hướng dẫn tâm (<i>guiding-center drift velocity</i>) <code>v<sub>d</sub> = ' + H.frac('E', 'B₁') + '</code>:</li>' +
        '</ul>' +
        '<div class="math-block">v<sub>d</sub> = ' + H.frac('E', 'B₁') + ' = ' + H.frac('3.20 × 10⁴ V/m', '0.20 T') + ' = 1.60 × 10⁵ m/s &nbsp;&nbsp;(rất nhỏ so với c = 3.00 × 10⁸ m/s)</div>' +
        '<ul>' +
        '<li>Theo công thức biến đổi trường điện từ phi tương đối tính <code>' + H.vec('E') + '′ = ' + H.vec('E') + ' + ' + H.vec('v') + '<sub>d</sub> × ' + H.vec('B') + '₁</code>, với <code>v<sub>d</sub> = ' + H.frac('E', 'B₁') + '</code> chọn đúng chiều trục khe lọc thì điện trường trong hệ <code>K′</code> <b>triệt tiêu hoàn toàn</b> (<code>' + H.vec('E') + '′ = ' + H.vec('0') + '</code>), chỉ còn lại từ trường đều <code>' + H.vec('B') + '₁</code>!</li>' +
        '<li>Trong hệ <code>K′</code>, mọi ion có vận tốc tương đối <code>' + H.vec('u') + '′ ≠ ' + H.vec('0') + '</code> đều bị từ trường <code>B₁</code> uốn quay tròn đập vào màn chắn; chỉ những ion đứng yên tương đối trong <code>K′</code> (<code>' + H.vec('u') + '′ = ' + H.vec('0') + ' ⟺ v₀ = v<sub>d</sub> = 1.60 × 10⁵ m/s</code>) mới không chịu bất kỳ lực nào và đi thẳng qua tâm khe lọc vào buồng tách!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Phép khử điện trường trong hệ quy chiếu trôi xác lập tốc độ chung của cả hai đồng vị <code>²⁰Ne⁺</code> và <code>²²Ne⁺</code> là <code>v₀ = v<sub>d</sub> = 1.60 × 10⁵ m/s</code>.</p>' +
        '<p><b>Bước 2 (Tích phân trực tiếp Định lý Xung lượng Lorentz dọc trục pháp tuyến kính ảnh trong buồng B₂):</b> Trong buồng phân tích chỉ có từ trường đều <code>B₂ = 0.40 T</code>, đặt gốc tọa độ <code>O(0; 0)</code> tại khe vào, trục <code>Oy</code> vuông góc tấm kính ảnh hướng vào buồng từ, và trục <code>Ox</code> nằm dọc theo mặt kính ảnh theo chiều lệch của ion dương. Phương trình động lực học chiếu lên phương <code>Oy</code> là:</p>' +
        '<div class="math-block">' + H.frac('dp<sub>y</sub>', 'dt') + ' = F<sub>L,y</sub> = −q · v<sub>x</sub> · B₂ = −q · B₂ · ' + H.frac('dx', 'dt') + ' &nbsp;&nbsp;⟺&nbsp;&nbsp; d(p<sub>y</sub> + q · B₂ · x) = 0</div>' +
        '<p>Đại lượng <code>P<sub>y</sub> = p<sub>y</sub> + q·B₂·x = const</code> chính là <b>động lượng chính tắc bất biến Lagrange</b> dọc trục <code>Oy</code>! So sánh trực tiếp giá trị bất biến này tại thời điểm hạt lọt vuông góc qua khe <code>O</code> (<code>x = 0</code>, <code>p<sub>y,đầu</sub> = +m·v₀</code>) và thời điểm hạt quay ngược <code>180°</code> đập vuông góc lên tấm kính ảnh tại tọa độ <code>x = d</code> (<code>p<sub>y,cuối</sub> = −m·v₀</code>) mà <i>không cần giả thiết trước quỹ đạo là đường tròn hay dùng công thức gia tốc hướng tâm</i>:</p>' +
        '<div class="math-block">+m · v₀ + q · B₂ · 0 = −m · v₀ + q · B₂ · d &nbsp;&nbsp;⟹&nbsp;&nbsp; q · B₂ · d = 2 · m · v₀ &nbsp;&nbsp;⟹&nbsp;&nbsp; d = ' + H.frac('2 · m · v₀', 'q · B₂') + '</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Định luật bảo toàn động lượng chính tắc cho thẳng tọa độ điểm chạm kính ảnh <code>d = ' + H.frac('2mv₀', 'qB₂') + '</code> (tỉ lệ bậc nhất với khối lượng <code>m</code>).</p>' +
        '<p><b>Bước 3 (Lấy hiệu vi sai tuyến tính giữa hai đồng vị Neon và thay số chuẩn SI):</b> Với độ chênh khối lượng giữa <code>²²Ne⁺</code> và <code>²⁰Ne⁺</code> là <code>Δm = 2.00 u = 2.00 × 1.66 × 10⁻²⁷ kg = 3.32 × 10⁻²⁷ kg</code>, khoảng cách giữa hai vệt sáng trên kính ảnh là:</p>' +
        '<div class="math-block">Δd = d₂₂ − d₂₀ = ' + H.frac('2 · Δm · v<sub>d</sub>', 'q · B₂') + ' = ' + H.frac('2 × (3.32 × 10⁻²⁷ kg) × (1.60 × 10⁵ m/s)', '(1.60 × 10⁻¹⁹ C) × (0.40 T)') + '</div>' +
        '<p>Giản ước trực tiếp thừa số chung <code>1.60</code> ở tử số và mẫu số để tính nhẩm chính xác tuyệt đối:</p>' +
        '<div class="math-block">Δd = ' + H.frac('6.64 × 10⁻²²', '0.40 × 10⁻¹⁹') + ' m = 16.6 × 10⁻³ m = 16.6 mm</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Khoảng cách phân tách hai vệt đồng vị <code>²⁰Ne⁺</code> và <code>²²Ne⁺</code> trên tấm kính ảnh là <code>Δd = 16.6 mm</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng sức mạnh tổng quát của phương pháp Động lượng chính tắc &amp; Kết luận):</b></p>' +
        '<ul>' +
        '<li><b>Khả năng mở rộng mức IPhO:</b> Phương trình bất biến <code>p<sub>y</sub> + q·B₂·x = const</code> mạnh hơn hẳn phương pháp lực hướng tâm sơ cấp vì ngay cả khi từ trường buồng tách không đều theo tọa độ <code>x</code> dạng <code>B₂(x)</code> (khối phổ kế hội tụ từ không đồng nhất), công thức tích phân <code>∫₀<sup>d</sup> B₂(x)·dx = ' + H.frac('2mv₀', 'q') + '</code> vẫn đúng tuyệt đối!</li>' +
        '<li><b>Kiểm tra thứ nguyên &amp; cỡ độ lớn:</b> <code>[' + H.frac('Δm·v', 'q·B') + '] = ' + H.frac('kg·m/s', 'C·(N/(A·m))') + ' = ' + H.frac('N·s', 'N·s/m') + ' = m</code>; riêng bán kính mỗi đồng vị là <code>R₂₀ ≈ 83.0 mm</code> và <code>R₂₂ ≈ 91.3 mm</code>, nên hiệu đường kính <code>2(91.3 − 83.0) = 16.6 mm</code> khớp tuyệt đối.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phép biến đổi hệ quy chiếu trôi kết hợp bất biến động lượng chính tắc xác nhận hoàn hảo <code>Δd = 16.6 mm</code>.</p>'
    },

    401: {
      tab: 'Cách 3: Hệ phương trình Newton – Euler & Ma sát nghỉ',
      title: 'Phương pháp giải trực tiếp hệ phương trình động lực học tịnh tiến – quay Newton – Euler quanh khối tâm tìm gia tốc a_G và lực ma sát nghỉ',
      bodyHtml:
        '<p><b>Bước 1 (Phân tích hệ lực thực tác dụng lên quả cầu &amp; Thiết lập hệ tọa độ gắn với mặt dốc nghiêng):</b></p>' +
        '<ul>' +
        '<li>Khác với Cách 1 (dùng bảo toàn năng lượng nên không biết lực liên kết) và Cách 2 (chuyển trục về tiếp điểm <code>C</code> để triệt tiêu lực ma sát), ta giải trực tiếp hệ phương trình động lực học chuẩn mực của vật rắn quanh khối tâm <code>G</code> nhằm xác định đồng thời cả gia tốc khối tâm <code>a<sub>G</sub></code> lẫn lực ma sát nghỉ <code>f<sub>msn</sub></code>!</li>' +
        '<li>Chọn trục <code>Ox</code> hướng dọc theo mặt phẳng nghiêng từ đỉnh xuống chân dốc (góc nghiêng <code>α = 30°</code>, <code>sin 30° = 0.50</code>), trục <code>Oy</code> vuông góc hướng lên khỏi mặt dốc, và chiều quay dương là chiều lăn tiến xuống dốc.</li>' +
        '<li>Với độ cao thả vật <code>h = 2.52 m</code> và <code>g = 10 m/s²</code>, quãng đường thẳng mà khối tâm <code>G</code> đi được từ trạng thái nghỉ (<code>v₀ = 0</code>, <code>ω₀ = 0</code>) tới chân dốc là:</li>' +
        '</ul>' +
        '<div class="math-block">s = ' + H.frac('h', 'sin α') + ' = ' + H.frac('2.52 m', 'sin 30°') + ' = ' + H.frac('2.52', '0.50') + ' m = 5.04 m</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Khối tâm <code>G</code> chuyển động thẳng dọc trục <code>Ox</code> một đoạn <code>s = 5.04 m</code> dưới tác dụng của trọng lực <code>M' + H.vec('g') + '</code>, phản lực pháp tuyến <code>' + H.vec('N') + '</code> và lực ma sát nghỉ <code>' + H.vec('f') + '<sub>msn</sub></code> hướng ngược lên dốc.</p>' +
        '<p><b>Bước 2 (Thiết lập hệ 3 phương trình Newton – Euler – Liên kết động học không trượt):</b> Viết phương trình định luật II Newton cho khối tâm <code>G</code> chiếu lên <code>Ox, Oy</code> kết hợp phương trình mô-men Euler đối với trục đối xứng đi qua khối tâm <code>G</code> (lưu ý giá của cả <code>M' + H.vec('g') + '</code> lẫn <code>' + H.vec('N') + '</code> đều đi qua tâm cầu đồng chất <code>G</code> nên có mô-men bằng <code>0</code>, chỉ duy nhất <code>f<sub>msn</sub></code> tạo mô-men quay dương cánh tay đòn <code>R</code>):</p>' +
        '<div class="math-block">(1) &nbsp; M · g · sin α − f<sub>msn</sub> = M · a<sub>G</sub>, &nbsp;&nbsp;&nbsp; (2) &nbsp; N = M · g · cos α, &nbsp;&nbsp;&nbsp; (3) &nbsp; f<sub>msn</sub> · R = I · γ = (' + H.frac('2', '5') + 'M · R²) · γ</div>' +
        '<p>Đạo hàm theo thời gian điều kiện lăn không trượt <code>v<sub>G</sub>(t) = ω(t)·R</code> cho ràng buộc gia tốc <code>a<sub>G</sub> = γ·R ⟺ γ = ' + H.frac('a<sub>G</sub>', 'R') + '</code>. Thay vào phương trình Euler <code>(3)</code> để rút tường minh lực ma sát nghỉ theo gia tốc khối tâm:</p>' +
        '<div class="math-block">f<sub>msn</sub> · R = (' + H.frac('2', '5') + 'M · R²) · ' + H.frac('a<sub>G</sub>', 'R') + ' &nbsp;&nbsp;⟹&nbsp;&nbsp; f<sub>msn</sub> = ' + H.frac('2', '5') + 'M · a<sub>G</sub></div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Lực ma sát nghỉ đóng vai trò "lực quán tính quay quy đổi" có độ lớn đúng bằng <code>' + H.frac('2', '5') + 'M·a<sub>G</sub></code>.</p>' +
        '<p><b>Bước 3 (Khử lực ma sát nghỉ tìm gia tốc a_G và tính tốc độ khối tâm v tại chân dốc):</b> Thế <code>f<sub>msn</sub> = ' + H.frac('2', '5') + 'M·a<sub>G</sub></code> vào phương trình tịnh tiến <code>(1)</code> rồi giải tìm <code>a<sub>G</sub></code>:</p>' +
        '<div class="math-block">M · g · sin α − ' + H.frac('2', '5') + 'M · a<sub>G</sub> = M · a<sub>G</sub> &nbsp;&nbsp;⟺&nbsp;&nbsp; ' + H.frac('7', '5') + 'a<sub>G</sub> = g · sin α &nbsp;&nbsp;⟹&nbsp;&nbsp; a<sub>G</sub> = ' + H.frac('5', '7') + 'g · sin α = ' + H.frac('5', '7') + ' × 10 × 0.50 = ' + H.frac('25', '7') + ' m/s²</div>' +
        '<p>Vì <code>a<sub>G</sub> = ' + H.frac('25', '7') + ' m/s²</code> là hằng số trong suốt quá trình lăn trên dốc phẳng, áp dụng công thức động học biến đổi đều từ trạng thái nghỉ trên quãng đường <code>s = 5.04 m</code>:</p>' +
        '<div class="math-block">v² = 2 · a<sub>G</sub> · s = 2 × (' + H.frac('25', '7') + ' m/s²) × (5.04 m) = 50 × 0.72 m²/s² = 36 m²/s² &nbsp;&nbsp;⟹&nbsp;&nbsp; v = 6.0 m/s</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Tốc độ khối tâm của quả cầu đặc khi xuống tới chân dốc là <code>v = 6 m/s</code> (thời gian lăn tương ứng là <code>t = ' + H.frac('v', 'a<sub>G</sub>') + ' = 1.68 s</code>).</p>' +
        '<p><b>Bước 4 (Kiểm định điều kiện tự nhất quán không trượt μ ≥ μₘᵢₙ &amp; Đối chiếu xung lượng):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán ngưỡng hệ số ma sát nghỉ:</b> Thế ngược <code>a<sub>G</sub> = ' + H.frac('5', '7') + 'g·sin α</code> vào biểu thức ma sát được <code>f<sub>msn</sub> = ' + H.frac('2', '7') + 'M·g·sin α</code>. Để giả thiết lăn không trượt của đề bài thực hiện được trong tự nhiên, hệ số ma sát nghỉ của mặt dốc chỉ cần thỏa mãn <code>μ ≥ ' + H.frac('f<sub>msn</sub>', 'N') + ' = ' + H.frac('2', '7') + 'tan 30° = ' + H.frac('2', '7√3') + ' ≈ 0.165</code> (nhỏ hơn nhiều so với gỗ, đá hay kim loại khô).</li>' +
        '<li><b>Kiểm tra xung lượng – động lượng:</b> Trong thời gian <code>t = 1.68 s</code>, xung của hợp lực dọc dốc <code>(' + H.frac('5', '7') + 'Mg·sin 30°)·t = M × ' + H.frac('25', '7') + ' × 1.68 = 6.0·M</code> khớp chính xác động lượng cuối <code>M·v</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Hệ phương trình Newton – Euler giải quyết trọn vẹn cả động học, động lực học lẫn điều kiện biên ma sát, khẳng định <code>v = 6 m/s</code>.</p>'
    },

    402: {
      tab: 'Cách 3: Hình học giản đồ Nhiệt độ – Entropy (T–S)',
      title: 'Phương pháp biến đổi sang mặt phẳng trạng thái liên hợp Nhiệt độ – Entropy (T–S) và tính diện tích hình chữ nhật Carnot',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập không gian tọa độ liên hợp nhiệt động T–S và quy đổi nhiệt độ tuyệt đối Kelvin):</b></p>' +
        '<ul>' +
        '<li>Trong Nhiệt động lực học giải tích (Gibbs – Clausius), nếu công cơ học nguyên tố của quá trình chuẩn tĩnh được biểu diễn tự nhiên trên giản đồ áp suất – thể tích <code>p–V</code> bởi <code>δA = p·dV</code>, thì nhiệt lượng nguyên tố của mọi quá trình thuận nghịch lại có cặp biến liên hợp tự nhiên là <b>Nhiệt độ tuyệt đối <code>T</code> (trục tung)</b> và <b>Hàm trạng thái Entropy <code>S</code> (trục hoành)</b> theo định luật <code>δQ = T·dS</code>!</li>' +
        '<li>Đổi nhiệt độ hai nguồn nhiệt sang thang tuyệt đối Kelvin theo mốc đề bài: nguồn nóng <code>T₁ = t₁ + 273 = 227 + 273 = 500 K</code>; nguồn lạnh <code>T₂ = t₂ + 273 = 27 + 273 = 300 K</code>; nhiệt lượng tác nhân nhận từ nguồn nóng trong mỗi chu trình là <code>Q₁ = 1500 J</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Chu trình Carnot thuận nghịch vận hành giữa hai mức tung độ nhiệt độ tuyệt đối <code>T₁ = 500 K</code> và <code>T₂ = 300 K</code>.</p>' +
        '<p><b>Bước 2 (Ánh xạ hình học 4 giai đoạn Carnot thành hình chữ nhật phẳng trên giản đồ T–S):</b> Xét hình ảnh của 4 nhánh quá trình thuận nghịch khép kín <code>a → b → c → d → a</code> khi chuyển từ giản đồ <code>p–V</code> sang giản đồ <code>T–S</code>:</p>' +
        '<ul>' +
        '<li>Nhánh <code>a → b</code> (dãn đẳng nhiệt thuận nghịch ở <code>T₁ = 500 K</code>): là đoạn thẳng <b>nằm ngang trên cao</b> từ entropy <code>S<sub>a</sub></code> sang <code>S<sub>b</sub></code> (<code>ΔS = S<sub>b</sub> − S<sub>a</sub> &gt; 0</code>). Diện tích hình chữ nhật từ đoạn này xuống trục hoành <code>T = 0 K</code> chính là nhiệt thu <code>Q₁ = ∫T₁·dS = T₁·ΔS</code>.</li>' +
        '<li>Nhánh <code>b → c</code> (dãn đoạn nhiệt thuận nghịch, <code>δQ = 0 ⟹ dS = ' + H.frac('δQ', 'T') + ' = 0</code>): là đoạn thẳng <b>thẳng đứng đẳng entropy</b> <code>S = S<sub>b</sub></code> đi từ <code>500 K</code> xuống <code>300 K</code>.</li>' +
        '<li>Nhánh <code>c → d</code> (nén đẳng nhiệt thuận nghịch ở <code>T₂ = 300 K</code>): là đoạn thẳng <b>nằm ngang phía dưới</b> từ <code>S<sub>b</sub></code> lùi về đúng <code>S<sub>a</sub></code>, tỏa nhiệt cho nguồn lạnh <code>|Q₂| = T₂·ΔS</code>.</li>' +
        '<li>Nhánh <code>d → a</code> (nén đoạn nhiệt thuận nghịch, <code>dS = 0</code>): là đoạn thẳng <b>thẳng đứng đẳng entropy</b> <code>S = S<sub>a</sub></code> khép kín từ <code>300 K</code> lên lại <code>500 K</code>.</li>' +
        '</ul>' +
        '<p>Theo Nguyên lý I cho một chu trình khép kín (<code>ΔU<sub>chu trình</sub> = 0</code>), công cơ học <code>A</code> sinh ra đúng bằng tích phân đường khép kín trên mặt phẳng <code>T–S</code> — tức bằng <b>diện tích hình chữ nhật Carnot</b> có chiều rộng <code>ΔS</code> và chiều cao <code>(T₁ − T₂)</code>:</p>' +
        '<div class="math-block">A = ∮ δQ = ∮ T · dS = (T₁ − T₂) · ΔS, &nbsp;&nbsp;&nbsp; trong đó &nbsp;&nbsp; ΔS = ' + H.frac('Q₁', 'T₁') + '</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Mọi đường cong đoạn nhiệt mũ <code>γ</code> phức tạp trên <code>p–V</code> đều duỗi thẳng thành hình chữ nhật chuẩn tắc diện tích <code>A = (T₁ − T₂)·ΔS</code> trên giản đồ <code>T–S</code>.</p>' +
        '<p><b>Bước 3 (Tính bề rộng biến thiên Entropy ΔS và diện tích công chu trình A):</b> Từ nhiệt lượng nhận ở nhánh đẳng nhiệt trên <code>Q₁ = 1500 J</code> và <code>T₁ = 500 K</code>, tính ngay bề rộng hình chữ nhật entropy:</p>' +
        '<div class="math-block">ΔS = ' + H.frac('Q₁', 'T₁') + ' = ' + H.frac('1500 J', '500 K') + ' = 3.00 J/K</div>' +
        '<p>Nhân bề rộng <code>ΔS = 3.00 J/K</code> với hiệu chiều cao nhiệt độ <code>ΔT = T₁ − T₂ = 500 K − 300 K = 200 K</code>:</p>' +
        '<div class="math-block">A = (T₁ − T₂) · ΔS = (200 K) × (3.00 J/K) = 600 J</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Công cơ học mà động cơ Carnot sinh ra trong mỗi chu trình là <code>A = 600 J</code>.</p>' +
        '<p><b>Bước 4 (Kiểm toán phần diện tích nhiệt thải bên dưới &amp; Tính phổ quát độc lập bản chất tác nhân):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán hình học phần bù trên giản đồ T–S:</b> Diện tích dải chữ nhật nằm dưới đoạn <code>T₂ = 300 K</code> là nhiệt lượng nhả cho nguồn lạnh <code>|Q₂| = T₂·ΔS = 300 K × 3.00 J/K = 900 J</code>. Tổng hai hình chữ nhật con <code>A + |Q₂| = 600 J + 900 J = 1500 J = Q₁</code> khớp tuyệt đối!</li>' +
        '<li><b>Đẳng cấp lý thuyết Olympiad:</b> Chứng minh bằng giản đồ <code>T–S</code> không hề sử dụng phương trình trạng thái khí lý tưởng <code>pV = nRT</code>, nên kết quả <code>A = 600 J</code> đúng tổng quát cho mọi động cơ Carnot thuận nghịch dùng hơi nước chuyển pha, khí thực van der Waals hay khí photon bức xạ đen!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phép cầu phương hình chữ nhật trên không gian trạng thái <code>T–S</code> xác nhận tuyệt đối <code>A = 600 J</code>.</p>'
    },

    403: {
      tab: 'Cách 3: Tích phân phương trình vi phân quá độ v(t)',
      title: 'Phương pháp giải tường minh bài toán Cauchy cho phương trình vi phân vận tốc v(t) và lấy giới hạn tiệm cận t → ∞',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập phương trình vi phân động lực học tức thời tại thời điểm t ≥ 0 bất kỳ):</b></p>' +
        '<ul>' +
        '<li>Trong Cách 1 và Cách 2, ta phải giả thiết trước rằng thanh dẫn sẽ đạt tới một chế độ dừng có gia tốc bằng <code>0</code>. Ở Cách 3 này, ta giải trực tiếp <b>phương trình vi phân chuyển động quá độ</b> từ lúc thả nhẹ (<code>t = 0</code>, <code>v(0) = 0</code>) để chứng minh toán học sự hội tụ tiệm cận và tìm luôn hằng số thời gian đặc trưng của hệ!</li>' +
        '<li>Kiểm tra thông số chuẩn SI: khối lượng thanh <code>m = 0.20 kg</code>, góc nghiêng <code>α = 30°</code> (<code>g·sin 30° = 10 × 0.50 = 5.0 m/s²</code>), khoảng cách hai ray <code>L = 1.0 m</code>, điện trở <code>R = 2.0 Ω</code>, cảm ứng từ vuông góc mặt phẳng ray <code>B = 1.0 T</code>.</li>' +
        '<li>Tại thời điểm <code>t</code> khi thanh trượt xuống dọc ray với vận tốc tức thời <code>v(t)</code>: suất điện động cảm ứng trong mạch là <code>e<sub>c</sub>(t) = B·L·v(t)</code>, dòng điện cảm ứng <code>i(t) = ' + H.frac('B·L·v(t)', 'R') + '</code> sinh ra lực từ Ampère cản trở chuyển động dọc lên trên dốc có độ lớn <code>F<sub>B</sub>(t) = B·i(t)·L = ' + H.frac('B²·L²', 'R') + '·v(t)</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Lực hãm điện từ đóng vai trò lực cản nhớt tuyến tính <code>F<sub>B</sub> = β<sub>từ</sub>·v</code> với hệ số cản từ <code>β<sub>từ</sub> = ' + H.frac('B²L²', 'R') + ' = ' + H.frac('1.0² × 1.0²', '2.0') + ' = 0.50 N·s/m</code>.</p>' +
        '<p><b>Bước 2 (Chuẩn hóa phương trình vi phân cấp 1 và định nghĩa hằng số thời gian cơ–từ τ):</b> Áp dụng định luật II Newton dọc theo chiều trượt xuống của hai thanh ray nhẵn:</p>' +
        '<div class="math-block">m · ' + H.frac('dv', 'dt') + ' = m · g · sin α − ' + H.frac('B² · L²', 'R') + ' · v &nbsp;&nbsp;⟺&nbsp;&nbsp; ' + H.frac('dv', 'dt') + ' + ' + H.frac('1', 'τ') + ' · v = g · sin α</div>' +
        '<p>Trong đó <code>τ</code> là <b>hằng số thời gian cơ–điện–từ</b> (thời gian thư giãn quán tính từ) của thanh dẫn:</p>' +
        '<div class="math-block">τ = ' + H.frac('m · R', 'B² · L²') + ' = ' + H.frac('(0.20 kg) × (2.0 Ω)', '(1.0 T)² × (1.0 m)²') + ' = 0.40 s</div>' +
        '<p>Nhân cả hai vế của phương trình vi phân chuẩn hóa với thừa số tích phân Euler <code>e<sup>t/τ</sup></code> để gom vế trái thành đạo hàm đúng của một tích:</p>' +
        '<div class="math-block">' + H.frac('d', 'dt') + ' [ v(t) · e<sup>t/τ</sup> ] = (g · sin α) · e<sup>t/τ</sup></div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Đưa bài toán về phương trình vi phân tách biến hoàn chỉnh với hằng số thời gian đặc trưng <code>τ = 0.40 s</code>.</p>' +
        '<p><b>Bước 3 (Lấy tích phân xác định với điều kiện đầu v(0) = 0 và khảo sát giới hạn tiệm cận t → ∞):</b> Lấy tích phân hai vế từ thời điểm thả nhẹ <code>t′ = 0</code> (với <code>v(0) = 0</code>) tới thời điểm <code>t′ = t</code>:</p>' +
        '<div class="math-block">v(t) · e<sup>t/τ</sup> − 0 = (g · sin α) · ∫₀<sup>t</sup> e<sup>t′/τ</sup> dt′ = (g · sin α · τ) · (e<sup>t/τ</sup> − 1) &nbsp;&nbsp;⟹&nbsp;&nbsp; v(t) = (g · sin α · τ) · (1 − e<sup>−t/τ</sup>)</div>' +
        '<p>Thay <code>g·sin α = 5.0 m/s²</code> và <code>τ = 0.40 s</code> để thu được quy luật vận tốc tường minh theo thời gian thực:</p>' +
        '<div class="math-block">v(t) = (5.0 m/s² × 0.40 s) · (1 − e<sup>−2.5t</sup>) = 2.0 · (1 − e<sup>−2.5t</sup>) &nbsp;(m/s)</div>' +
        '<p>Vì đạo hàm <code>a(t) = ' + H.frac('dv', 'dt') + ' = 5.0·e<sup>−2.5t</sup> &gt; 0</code> với mọi <code>t ∈ [0; +∞)</code> và <code>lim<sub>t → ∞</sub> e<sup>−2.5t</sup> = 0</code>, tốc độ <code>v(t)</code> tăng đơn điệu nghiêm ngặt và tiến tiệm cận trên tới vận tốc giới hạn cực đại:</p>' +
        '<div class="math-block">v<sub>max</sub> = lim<sub>t → ∞</sub> v(t) = g · sin α · τ = 5.0 × 0.40 = 2.0 m/s</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Giới hạn tiệm cận của nghiệm vi phân chứng minh chặt chẽ <code>v<sub>max</sub> = 2 m/s</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng thang thời gian hội tụ thực tế &amp; Giới hạn điện trở siêu dẫn R → 0):</b></p>' +
        '<ul>' +
        '<li><b>Đánh giá tốc độ tiệm cận thực nghiệm:</b> Chỉ sau thời gian <code>t = 5τ = 2.0 s</code> (trên quãng đường trượt khoảng <code>3.2 m</code>), thừa số mũ đã giảm xuống <code>e<sup>−5</sup> ≈ 0.0067</code>, tức thanh đã đạt tới <code>99.3%</code> vận tốc giới hạn <code>2.0 m/s</code>!</li>' +
        '<li><b>Kiểm tra giới hạn đặc biệt:</b> Khi <code>t ≪ τ</code>, khai triển Taylor bậc nhất <code>1 − e<sup>−t/τ</sup> ≈ ' + H.frac('t', 'τ') + '</code> cho lại đúng chuyển động rơi không từ trường <code>v(t) ≈ (g·sin α)·t</code>; còn khi <code>R → 0</code> (mạch ngắn siêu dẫn không tự cảm), <code>τ → 0 ⟹ v<sub>max</sub> → 0</code> (từ thông bị khóa cứng giữ thanh treo lơ lửng).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Lời giải phương trình vi phân quá độ bao trùm toàn bộ lịch sử chuyển động và chốt chính xác <code>v<sub>max</sub> = 2 m/s</code>.</p>'
    },

    404: {
      tab: 'Cách 3: Công thức tiêu điểm Newton (x·x′ = f²)',
      title: 'Phương pháp dịch gốc tọa độ quang học về hai tiêu điểm chính F, F′ (Hệ thức Newton x·x′ = f²) khử sạch bậc hai của f',
      bodyHtml:
        '<p><b>Bước 1 (Đổi hệ quy chiếu quang học từ quang tâm O sang hai tiêu điểm chính F và F′ theo Isaac Newton):</b></p>' +
        '<ul>' +
        '<li>Trong công thức thấu kính Gauss thông thường (<code>' + H.frac('1', 'd') + ' + ' + H.frac('1', 'd′') + ' = ' + H.frac('1', 'f') + '</code>), khoảng cách vật <code>d</code> và ảnh <code>d′</code> được đo từ quang tâm <code>O</code> nên dẫn tới phương trình phân thức bậc hai. Thay vào đó, ta sử dụng <b>hệ tọa độ tiêu điểm của Newton</b>: gọi <code>x = d − f</code> là khoảng cách từ vật thật tới tiêu điểm vật chính <code>F</code>, và <code>x′ = d′ − f</code> là khoảng cách từ ảnh thật trên màn tới tiêu điểm ảnh chính <code>F′</code>.</li>' +
        '<li>Vì ảnh thu được hứng rõ nét trên màn cố định là ảnh thật qua thấu kính hội tụ tiêu cự <code>f &gt; 0</code>, vật và màn đều nằm ngoài hai khoảng tiêu cự nên <code>x &gt; 0</code> và <code>x′ &gt; 0</code>.</li>' +
        '<li>Quy đồng công thức Gauss <code>(d − f)(d′ − f) = d·d′ − f(d + d′) + f² = 0 + f²</code> (hoặc xét trực tiếp hai cặp tam giác đồng dạng qua <code>F</code> và <code>F′</code>), ta thu được <b>Bất biến tích Newton</b> cực kỳ đối xứng:</li>' +
        '</ul>' +
        '<div class="math-block">x · x′ = f²</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Trong tọa độ tiêu điểm Newton, tích khoảng cách từ vật đến <code>F</code> và từ ảnh đến <code>F′</code> luôn bằng hằng số <code>f²</code>.</p>' +
        '<p><b>Bước 2 (Biểu diễn khoảng cách vật–màn D và độ dịch chuyển thấu kính l theo cặp biến Newton x, x′):</b> Trên trục chính từ vật sáng cố định tới màn ảnh cố định (cách nhau <code>D = 90 cm</code>), tổng chiều dài đoạn thẳng <code>D</code> được chia thành 4 đoạn nối tiếp gồm <code>x</code> (từ vật tới <code>F</code>), <code>f</code> (từ <code>F</code> tới <code>O</code>), <code>f</code> (từ <code>O</code> tới <code>F′</code>) và <code>x′</code> (từ <code>F′</code> tới màn):</p>' +
        '<div class="math-block">D = d + d′ = (x + f) + (x′ + f) = x + x′ + 2f &nbsp;&nbsp;⟹&nbsp;&nbsp; x + x′ = D − 2f</div>' +
        '<p>Do hệ phương trình <code>{x + x′ = D − 2f; x·x′ = f²}</code> đối xứng hoàn toàn giữa <code>x</code> và <code>x′</code>, hai vị trí của thấu kính cho ảnh rõ nét trên màn ứng với cặp nghiệm hoán vị <code>(x₁; x₁′) = (x; x′)</code> và <code>(x₂; x₂′) = (x′; x)</code> (giả sử vị trí 1 xa vật hơn vị trí 2 nên <code>x &gt; x′</code>). Khoảng dịch chuyển của thấu kính giữa hai vị trí chính bằng hiệu hai hoành độ tiêu điểm:</p>' +
        '<div class="math-block">l = d₁ − d₂ = (x + f) − (x′ + f) = x − x′ = 30 cm</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Biến đổi xong hai dữ kiện thực nghiệm thành tổng <code>x + x′ = D − 2f</code> và hiệu <code>x − x′ = l</code>.</p>' +
        '<p><b>Bước 3 (Áp dụng hằng đẳng thức Legendre khử bậc hai 4f² và thay số tính tiêu cự f):</b> Kết hợp tổng <code>(x + x′)</code>, hiệu <code>(x − x′)</code> và tích <code>x·x′ = f²</code> thông qua hằng đẳng thức đại số <code>(x + x′)² − (x − x′)² = 4·x·x′</code>:</p>' +
        '<div class="math-block">(D − 2f)² − l² = 4f² &nbsp;&nbsp;⟺&nbsp;&nbsp; D² − 4 · D · f + 4f² − l² = 4f²</div>' +
        '<p>Điểm sáng toán học tuyệt đẹp của phép đặt Newton xuất hiện ngay tại đây: số hạng bậc hai <code>4f²</code> ở cả hai vế <b>tự động triệt tiêu hoàn toàn</b>, đưa phương trình về bậc nhất thuần túy theo <code>f</code>! Giải tìm <code>f</code> và thay số <code>D = 90 cm</code>, <code>l = 30 cm</code> (dùng hằng đẳng thức hiệu hai bình phương để nhẩm nhanh):</p>' +
        '<div class="math-block">4 · D · f = D² − l² &nbsp;&nbsp;⟹&nbsp;&nbsp; f = ' + H.frac('(D − l) · (D + l)', '4 · D') + ' = ' + H.frac('(90 − 30) × (90 + 30)', '4 × 90') + ' = ' + H.frac('60 × 120', '360') + ' = ' + H.frac('7200', '360') + ' = 20 cm</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Tiêu cự của thấu kính hội tụ là <code>f = 20 cm</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng ngược tọa độ tiêu điểm Newton &amp; Độ phóng đại ảnh tại hai vị trí):</b></p>' +
        '<ul>' +
        '<li><b>Khôi phục hai vị trí Newton:</b> Với <code>f = 20 cm</code>, ta có <code>x + x′ = 90 − 40 = 50 cm</code> và <code>x − x′ = 30 cm</code>, suy ra ngay <code>x = 40 cm</code> và <code>x′ = 10 cm</code>. Kiểm tra tích Newton: <code>x·x′ = 40 × 10 = 400 cm² = 20² = f²</code> (khớp tuyệt đối <code>100%</code>!).</li>' +
        '<li><b>Đối chiếu độ phóng đại Newton:</b> Công thức độ phóng đại theo Newton là <code>|k₁| = ' + H.frac('f', 'x') + ' = ' + H.frac('20', '40') + ' = 0.5</code> (ảnh thu nhỏ 2 lần khi <code>d₁ = 60 cm</code>) và <code>|k₂| = ' + H.frac('f', 'x′') + ' = ' + H.frac('20', '10') + ' = 2.0</code> (ảnh phóng đại 2 lần khi <code>d₂ = 30 cm</code>), thỏa mãn bất biến <code>|k₁|·|k₂| = 0.5 × 2.0 = 1</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Hệ tọa độ tiêu điểm Newton loại bỏ hoàn toàn phương trình bậc hai và xác nhận chắc chắn <code>f = 20 cm</code>.</p>'
    },

    405: {
      tab: 'Cách 3: Ngoại suy tuyến tính trên trục số sóng X = 1/λ',
      title: 'Phương pháp tuyến tính hóa điện thế hãm theo số sóng X = 1/λ trên mẫu số chung 2480 nm và ngoại suy bước lưới đều về U_h = 0',
      bodyHtml:
        '<p><b>Bước 1 (Đổi biến sang không gian số sóng phổ học X = 1/λ để tuyến tính hóa phương trình quang điện):</b></p>' +
        '<ul>' +
        '<li>Theo phương trình lượng tử Einstein <code>e·U<sub>h</sub> = ' + H.frac('h·c', 'λ') + ' − ' + H.frac('h·c', 'λ₀') + '</code>, điện thế hãm <code>U<sub>h</sub></code> là hàm phi tuyến (hyperbol) nếu vẽ theo bước sóng <code>λ</code>, nhưng lại trở thành <b>hàm bậc nhất thuần túy</b> nếu đổi sang biến số sóng (nghịch đảo bước sóng) <code>X = ' + H.frac('1', 'λ') + '</code> (đơn vị <code>nm⁻¹</code>):</li>' +
        '</ul>' +
        '<div class="math-block">U<sub>h</sub>(X) = ' + H.frac('h · c', 'e') + ' · (X − X₀), &nbsp;&nbsp;&nbsp; trong đó &nbsp;&nbsp; X₀ = ' + H.frac('1', 'λ₀') + ' &nbsp; ứng với ngưỡng &nbsp; U<sub>h</sub>(X₀) = 0 V</div>' +
        '<ul>' +
        '<li>Tính chất cốt lõi của mọi hàm bậc nhất là <b>độ biến thiên hữu hạn tỉ lệ thuận chặt chẽ</b>: nếu tọa độ số sóng thay đổi theo từng bước lưới đều đặn <code>δX</code> thì điện thế hãm <code>U<sub>h</sub></code> cũng thay đổi theo từng bậc đều đặn <code>δU<sub>h</sub></code> mà không cần biết giá trị số của các hằng số tự nhiên <code>h, c, e</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Đưa bài toán tìm giới hạn quang điện <code>λ₀</code> về phép tìm giao điểm cắt trục hoành <code>U<sub>h</sub> = 0</code> của đường thẳng trên trục <code>X = ' + H.frac('1', 'λ') + '</code>.</p>' +
        '<p><b>Bước 2 (Phân tích thừa số nguyên tố tìm mẫu số bội chung 2480 nm của hai bước sóng thực nghiệm):</b> Tách hai bước sóng kích thích <code>λ₁ = 496 nm</code> (cho <code>U<sub>h1</sub> = 0.50 V</code>) và <code>λ₂ = 310 nm</code> (cho <code>U<sub>h2</sub> = 2.00 V</code>) theo ước chung nguyên tố lớn nhất là <code>31 nm</code>:</p>' +
        '<div class="math-block">λ₁ = 496 nm = 16 × 31 nm, &nbsp;&nbsp;&nbsp; λ₂ = 310 nm = 10 × 31 nm &nbsp;&nbsp;⟹&nbsp;&nbsp; BCNN(496; 310) = 80 × 31 = 2480 nm</div>' +
        '<p>Chọn bước lưới số sóng cơ sở <code>δX = ' + H.frac('1', '2480') + ' nm⁻¹</code>, hai điểm đo thực nghiệm lập tức biến thành hai tọa độ nguyên vô cùng đẹp mắt trên trục số sóng:</p>' +
        '<div class="math-block">X₁ = ' + H.frac('1', '496') + ' = ' + H.frac('5', '2480') + ' nm⁻¹ = 5 · δX &nbsp;(U<sub>h1</sub> = 0.50 V); &nbsp;&nbsp;&nbsp; X₂ = ' + H.frac('1', '310') + ' = ' + H.frac('8', '2480') + ' nm⁻¹ = 8 · δX &nbsp;(U<sub>h2</sub> = 2.00 V)</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Trên thang lưới đơn vị <code>δX = ' + H.frac('1', '2480') + ' nm⁻¹</code>, hai bức xạ ứng với vạch số <code>5</code> và vạch số <code>8</code>.</p>' +
        '<p><b>Bước 3 (Ngoại suy lùi theo bước cấp số cộng về ngưỡng U_h = 0 V để tìm X₀ và λ₀):</b> Đối chiếu độ giảm điện thế hãm khi lùi từ vạch <code>X₂ = 8·δX</code> về vạch <code>X₁ = 5·δX</code> (lùi đúng <code>8 − 5 = 3</code> bước lưới <code>δX</code>):</p>' +
        '<div class="math-block">ΔU<sub>h</sub> = 2.00 V − 0.50 V = 1.50 V &nbsp;(cho 3 bước δX) &nbsp;&nbsp;⟹&nbsp;&nbsp; Mỗi 1 bước lưới δX tương ứng đúng &nbsp; ' + H.frac('1.50 V', '3') + ' = 0.50 V</div>' +
        '<p>Tại điểm đo thứ nhất (<code>X₁ = 5·δX</code>), điện thế hãm chỉ còn <code>U<sub>h1</sub> = 0.50 V</code> — tức cao hơn ngưỡng triệt tiêu <code>0 V</code> đúng <code>1</code> bậc điện thế <code>0.50 V</code>! Do đó, chỉ cần lùi thêm đúng <code>1</code> bước lưới <code>δX</code> nữa là chạm ngay điểm ngưỡng quang điện <code>X₀</code>:</p>' +
        '<div class="math-block">X₀ = ' + H.frac('1', 'λ₀') + ' = (5 − 1) · δX = ' + H.frac('4', '2480') + ' nm⁻¹ = ' + H.frac('1', '620') + ' nm⁻¹ &nbsp;&nbsp;⟹&nbsp;&nbsp; λ₀ = 620 nm</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Giới hạn quang điện của kim loại làm catốt là <code>λ₀ = 620 nm</code> (thuộc vùng ánh sáng màu da cam).</p>' +
        '<p><b>Bước 4 (Kiểm chứng qua hệ số chuyển đổi lượng tử eV·nm &amp; Ngoại suy công thoát A):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán công thoát và tích số phổ học hc/e:</b> Từ mốc <code>X₀ = 4·δX</code> lùi tiếp <code>4</code> bước lưới về gốc tọa độ <code>X = 0</code> (<code>λ → ∞</code>), tung độ cắt trục dọc cho ngay công thoát quy ra Vôn là <code>' + H.frac('A', 'e') + ' = 4 × 0.50 V = 2.00 V</code> (tức <code>A = 2.00 eV</code>, đặc trưng cho kim loại kiềm Cesium/Potassium), đồng thời hệ số góc đường thẳng là <code>' + H.frac('0.50 V', '1/2480 nm⁻¹') + ' = 1240 V·nm</code> khớp hoàn hảo hằng số lượng tử chuẩn!</li>' +
        '<li><b>Thử lại cả hai điểm đo:</b> <code>' + H.frac('1240', '496') + ' − ' + H.frac('1240', '620') + ' = 2.50 − 2.00 = 0.50 V</code> và <code>' + H.frac('1240', '310') + ' − 2.00 = 4.00 − 2.00 = 2.00 V</code> (đúng tuyệt đối).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phép quy đồng lưới số sóng và ngoại suy tuyến tính bậc đều chốt chính xác <code>λ₀ = 620 nm</code>.</p>'
    },

    406: {
      tab: 'Cách 3: Ma trận thứ nguyên Cramer & Logarit cơ số nguyên tố',
      title: 'Phương pháp giải hệ đại số tuyến tính ma trận thứ nguyên trên cơ sở (M, L, T) kết hợp phép lấy logarit lũy thừa bậc 5',
      bodyHtml:
        '<p><b>Bước 1 (Ánh xạ các đại lượng vật lí sang không gian véc-tơ thứ nguyên 3 chiều trên cơ sở độc lập M, L, T):</b></p>' +
        '<ul>' +
        '<li>Ta hình thức hóa phép phân tích thứ nguyên của định luật G.I. Taylor <code>R = C · E<sup>α</sup> · ρ₀<sup>β</sup> · t<sup>γ</sup></code> bằng đại số tuyến tính: mỗi đại lượng vật lí có thứ nguyên cơ bản <code>[Q] = M<sup>a</sup>·L<sup>b</sup>·T<sup>c</sup></code> được biểu diễn bởi một véc-tơ cột tọa độ <code>(a; b; c)<sup>T</sup></code> trong không gian thực 3 chiều với cơ sở chuẩn <code>{Khối lượng M, Chiều dài L, Thời gian T}</code>.</li>' +
        '<li>Xác định bộ véc-tơ cột thứ nguyên của vế trái và 3 biến đầu vào độc lập ở vế phải (hằng số không thứ nguyên <code>C</code> ứng với véc-tơ không <code>(0; 0; 0)<sup>T</sup></code>):</li>' +
        '<li>Bán kính mặt cầu lửa: <code>[R] = M⁰·L¹·T⁰ ⟶ (0; 1; 0)<sup>T</sup></code>; Năng lượng nổ tức thời: <code>[E] = [F·s] = M¹·L²·T⁻² ⟶ (1; 2; −2)<sup>T</sup></code>; Khối lượng riêng khí nền: <code>[ρ₀] = [' + H.frac('m', 'V') + '] = M¹·L⁻³·T⁰ ⟶ (1; −3; 0)<sup>T</sup></code>; Thời gian lan truyền: <code>[t] = M⁰·L⁰·T¹ ⟶ (0; 0; 1)<sup>T</sup></code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Điều kiện thuần nhất thứ nguyên hai vế tương đương với phương trình tổ hợp tuyến tính véc-tơ <code>α(1; 2; −2)<sup>T</sup> + β(1; −3; 0)<sup>T</sup> + γ(0; 0; 1)<sup>T</sup> = (0; 1; 0)<sup>T</sup></code>.</p>' +
        '<p><b>Bước 2 (Kiểm tra định thức độc lập tuyến tính det(A) và giải bộ số mũ duy nhất bằng quy tắc Cramer):</b> Lập hệ 3 phương trình đại số tuyến tính ứng với 3 hàng cơ sở <code>M, L, T</code>:</p>' +
        '<div class="math-block">Hàng M: &nbsp; 1·α + 1·β + 0·γ = 0; &nbsp;&nbsp;&nbsp; Hàng L: &nbsp; 2·α − 3·β + 0·γ = 1; &nbsp;&nbsp;&nbsp; Hàng T: &nbsp; −2·α + 0·β + 1·γ = 0</div>' +
        '<p>Ma trận hệ số <code>A</code> có cấu trúc tam giác khối nên định thức chính được tính ngay theo cột thứ ba: <code>det(A) = 1 × [1·(−3) − 1·2] = −5 ≠ 0</code>. Vì <code>det(A) = −5</code> khác không, ba biến <code>(E, ρ₀, t)</code> tạo thành một hệ cơ sở thứ nguyên đầy đủ và bộ số mũ <code>(α, β, γ)</code> tồn tại duy nhất:</p>' +
        '<div class="math-block">det(A<sub>α</sub>) = 1 × [0·(−3) − 1·1] = −1 &nbsp;⟹&nbsp; α = ' + H.frac('−1', '−5') + ' = ' + H.frac('1', '5') + '; &nbsp;&nbsp;&nbsp; β = −α = −' + H.frac('1', '5') + '; &nbsp;&nbsp;&nbsp; γ = 2α = ' + H.frac('2', '5') + '</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Định thức Cramer <code>det(A) = −5</code> giải thích bản chất toán học vì sao mọi số mũ trong quy luật cầu lửa Taylor đều có mẫu số bằng <code>5</code>!</p>' +
        '<p><b>Bước 3 (Tuyến tính hóa tỉ số hai thí nghiệm bằng phép lấy Logarit trên cơ số nguyên tố 3 và 2):</b> Lấy logarit tự nhiên tỉ số bán kính giữa hai lần nổ (với cùng mật độ khí nền <code>' + H.frac('ρ₀₂', 'ρ₀₁') + ' = 1 ⟹ ln 1 = 0</code>, tỉ số năng lượng <code>' + H.frac('E₂', 'E₁') + ' = 243</code>, tỉ số thời gian <code>' + H.frac('t₂', 't₁') + ' = ' + H.frac('32.0 ms', '1.0 ms') + ' = 32</code>):</p>' +
        '<div class="math-block">ln(' + H.frac('R₂', 'R₁') + ') = α · ln(' + H.frac('E₂', 'E₁') + ') + β · ln(' + H.frac('ρ₀₂', 'ρ₀₁') + ') + γ · ln(' + H.frac('t₂', 't₁') + ') = ' + H.frac('1', '5') + ' · ln(243) + 0 + ' + H.frac('2', '5') + ' · ln(32)</div>' +
        '<p>Phân tích ra lũy thừa bậc <code>5</code> của các thừa số nguyên tố: <code>243 = 3⁵</code> (nên <code>ln 243 = 5·ln 3</code>) và <code>32 = 2⁵</code> (nên <code>ln 32 = 5·ln 2</code>). Thay vào biểu thức logarit để khử trọn vẹn mẫu số <code>5</code>:</p>' +
        '<div class="math-block">ln(' + H.frac('R₂', 'R₁') + ') = ' + H.frac('1', '5') + ' · (5 · ln 3) + ' + H.frac('2', '5') + ' · (5 · ln 2) = ln 3 + 2 · ln 2 = ln(3 × 2²) = ln(12) &nbsp;&nbsp;⟹&nbsp;&nbsp; R₂ = 12 · R₁ = 12 × 10 cm = 120 cm</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Bán kính mặt cầu lửa ở thí nghiệm thứ hai tại thời điểm <code>t₂ = 32.0 ms</code> là <code>R₂ = 120 cm</code> (tức <code>1.20 m</code>).</p>' +
        '<p><b>Bước 4 (Kiểm chứng tốc độ mặt sóng xung kích v = dR/dt &amp; Điều kiện sóng xung kích mạnh):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán đạo hàm tốc độ mặt cầu lửa:</b> Đạo hàm <code>R(t) ∝ t<sup>2/5</sup></code> cho tốc độ lan truyền mặt sóng xung kích <code>v<sub>s</sub> = ' + H.frac('dR', 'dt') + ' = ' + H.frac('2R', '5t') + '</code>. Ở thí nghiệm 1: <code>v<sub>s1</sub> = ' + H.frac('2 × 0.10 m', '5 × 10⁻³ s') + ' = 40 m/s</code> (hoặc trong khí áp thấp tương ứng số Mach lớn); ở thí nghiệm 2 tại <code>32 ms</code>: <code>v<sub>s2</sub> = ' + H.frac('2 × 1.20 m', '5 × 0.032 s') + ' = 15 m/s</code>.</li>' +
        '<li><b>Thử lại trực tiếp tích không thứ nguyên:</b> <code>' + H.frac('R₂⁵', 'E₂·t₂²') + ' ÷ ' + H.frac('R₁⁵', 'E₁·t₁²') + ' = ' + H.frac('12⁵', '243 × 32²') + ' = ' + H.frac('3⁵ × 4⁵', '3⁵ × 2¹⁰') + ' = 1</code> (bất biến tuyệt đối <code>100%</code>).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phép giải ma trận thứ nguyên Cramer và logarit lũy thừa nguyên tố khẳng định chắc chắn <code>R₂ = 120 cm</code>.</p>'
    },

    407: {
      tab: 'Cách 3: Tích phân mật độ điện mặt σ(r) & Thế năng ½qV_ind',
      title: 'Phương pháp tích phân trực tiếp mật độ điện tích cảm ứng mặt σ(r) trên tấm dẫn nối đất và định lý thế năng tĩnh điện tuyến tính W = ½q·V_ind',
      bodyHtml:
        '<p><b>Bước 1 (Xác định phân bố mật độ điện tích mặt cảm ứng thực σ(r) trên bề mặt kim loại nối đất):</b></p>' +
        '<ul>' +
        '<li>Thay vì tích phân lực theo đường đi từ <code>h</code> ra vô cùng (Cách 1) hay tích phân mật độ năng lượng trường trong nửa không gian (Cách 2), ta giải bài toán theo chuẩn Điện động lực học giải tích (Green – Gauss) bằng cách làm việc trực tiếp với <b>lớp điện tích cảm ứng thực</b> phân bố trên mặt tấm kim loại nối đất!</li>' +
        '<li>Đặt hệ tọa độ trụ <code>(r, φ, z)</code> với mặt phẳng tấm kim loại rộng vô hạn nối đất (<code>V = 0</code>) nằm tại <code>z = 0</code>, điện tích điểm <code>q = +4.0 μC = 4.0 × 10⁻⁶ C</code> đặt tại <code>(0, 0, h)</code> với <code>h = 30 cm = 0.30 m</code>, hằng số <code>k = ' + H.frac('1', '4πε₀') + ' = 9.0 × 10⁹ N·m²/C²</code>.</li>' +
        '<li>Tại điểm trên bề mặt dẫn cách chân đường vuông góc một bán kính <code>r</code> (khoảng cách tới <code>q</code> là <code>R = √(r² + h²)</code>), điều kiện triệt tiêu thành phần điện trường tiếp tuyến trên mặt đẳng thế <code>V = 0</code> đòi hỏi trường pháp tuyến ngay sát mặt dẫn <code>z = 0⁺</code> hướng vuông góc vào mặt dẫn với độ lớn gấp đôi thành phần đứng do <code>q</code> gây ra: <code>E<sub>z</sub>(r, 0⁺) = −' + H.frac('2·k·q·h', '(r² + h²)<sup>3/2</sup>') + '</code>. Áp dụng định lý Gauss sát bề mặt vật dẫn <code>σ(r) = ε₀·E<sub>z</sub>(r, 0⁺)</code> (với <code>ε₀·k = ' + H.frac('1', '4π') + '</code>):</li>' +
        '</ul>' +
        '<div class="math-block">σ(r) = −' + H.frac('q · h', '2π · (r² + h²)<sup>3/2</sup>') + ' &nbsp;&nbsp;&nbsp;(kiểm tra tổng điện tích cảm ứng: ∫₀<sup>∞</sup> σ(r)·2πr dr = −q)</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Xác lập hàm mật độ điện tích âm cảm ứng <code>σ(r)</code> tập trung đậm đặc dưới chân điện tích <code>q</code> và suy giảm theo luật <code>r⁻³</code> ở xa.</p>' +
        '<p><b>Bước 2 (Tích phân trên toàn mặt phẳng tính thế tĩnh điện cảm ứng V_ind tại vị trí đặt q):</b> Chia mặt phẳng kim loại thành vô số dải vành khăn đồng tâm bán kính <code>r</code>, bề rộng <code>dr</code>, diện tích <code>dS = 2πr·dr</code>. Mọi điểm trên cùng một vành khăn đều cách điện tích <code>q(0, 0, h)</code> một khoảng bằng nhau <code>√(r² + h²)</code>, nên tổng điện thế <code>V<sub>ind</sub></code> do toàn bộ lớp điện tích mặt cảm ứng <code>σ(r)</code> gây ra tại vị trí của <code>q</code> là:</p>' +
        '<div class="math-block">V<sub>ind</sub> = ∫₀<sup>∞</sup> ' + H.frac('k · σ(r) · 2πr dr', '√(r² + h²)') + ' = −k · q · h ∫₀<sup>∞</sup> ' + H.frac('r dr', '(r² + h²)²') + '</div>' +
        '<p>Thực hiện phép đổi biến số <code>u = r² + h²</code> (suy ra <code>r·dr = ' + H.frac('1', '2') + 'du</code>; khi <code>r = 0 ⟹ u = h²</code>, khi <code>r → ∞ ⟹ u → ∞</code>):</p>' +
        '<div class="math-block">∫₀<sup>∞</sup> ' + H.frac('r dr', '(r² + h²)²') + ' = ' + H.frac('1', '2') + ' ∫<sub>h²</sub><sup>∞</sup> ' + H.frac('du', 'u²') + ' = ' + H.frac('1', '2') + ' · [ −' + H.frac('1', 'u') + ' ]<sub>h²</sub><sup>∞</sup> = ' + H.frac('1', '2h²') + ' &nbsp;&nbsp;⟹&nbsp;&nbsp; V<sub>ind</sub> = −k · q · h · ' + H.frac('1', '2h²') + ' = −' + H.frac('k · q', '2h') + '</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Toàn bộ lớp điện tích mặt trên bản dẫn tạo ra tại vị trí của <code>q</code> một thế tĩnh điện âm <code>V<sub>ind</sub> = −' + H.frac('k·q', '2h') + '</code>.</p>' +
        '<p><b>Bước 3 (Áp dụng Định lý thế năng hệ vật dẫn tuyến tính W = ½q·V_ind và tính công kéo ra vô cùng A_∞):</b> Điểm tinh tế bậc nhất của Điện động lực học IPhO nằm ở thừa số <code>' + H.frac('1', '2') + '</code>: tấm kim loại được nối đất (<code>V<sub>bản</sub> = 0</code> nên điện tích trên bản không đóng góp số hạng <code>½Q<sub>bản</sub>V<sub>bản</sub></code>), đồng thời khi ta tích lũy chuẩn tĩnh điện tích điểm tại độ cao <code>h</code> từ <code>0</code> lên <code>q</code> theo biến <code>q′</code>, thế cảm ứng cũng lớn dần tuyến tính <code>V<sub>ind</sub>(q′) = −' + H.frac('k·q′', '2h') + '</code>! Do đó thế năng tĩnh điện của hệ ở khoảng cách <code>h</code> là:</p>' +
        '<div class="math-block">W(h) = ∫₀<sup>q</sup> V<sub>ind</sub>(q′) dq′ = ' + H.frac('1', '2') + ' · q · V<sub>ind</sub> = −' + H.frac('k · q²', '4h') + '</div>' +
        '<p>Khi kéo rất chậm (chuẩn tĩnh, <code>ΔK = 0</code>) điện tích <code>q</code> từ độ cao <code>h = 0.30 m</code> ra xa vô cùng (nơi <code>σ → 0</code> và <code>W(∞) = 0</code>), công cơ học tối thiểu của ngoại lực bằng độ tăng thế năng tĩnh điện toàn phần của hệ:</p>' +
        '<div class="math-block">A<sub>∞</sub> = W(∞) − W(h) = +' + H.frac('k · q²', '4h') + ' = ' + H.frac('(9.0 × 10⁹ N·m²/C²) × (4.0 × 10⁻⁶ C)²', '4 × (0.30 m)') + ' = ' + H.frac('0.144', '1.20') + ' J = 0.120 J = 120 mJ</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Công cơ học tối thiểu ngoại lực cần thực hiện là <code>A<sub>∞</sub> = 120 mJ</code>.</p>' +
        '<p><b>Bước 4 (Giải thích rõ nghịch lý thừa số 1/2 so với q·V_ind &amp; Kiểm chứng):</b></p>' +
        '<ul>' +
        '<li><b>Phá giải ngộ nhận kinh điển:</b> Nếu lấy sai <code>W = q·V<sub>ind</sub> = −' + H.frac('kq²', '2h') + ' = −240 mJ</code> là đã coi lớp điện tích cảm ứng <code>σ(r)</code> đứng bất động khi <code>q</code> rời đi! Thực tế khi kéo <code>q</code> ra xa, các electron cảm ứng trên tấm đồng tự rút dần về đất (sinh công nội bộ hỗ trợ một nửa), nên ngoại lực chỉ tốn đúng <code>' + H.frac('1', '2') + '|q·V<sub>ind</sub>| = 120 mJ</code>!</li>' +
        '<li><b>Kiểm tra giá trị điện thế cảm ứng thực:</b> Tại <code>h = 0.30 m</code>, <code>V<sub>ind</sub> = −' + H.frac('9×10⁹ × 4×10⁻⁶', '0.60') + ' = −6.0 × 10⁴ V</code>, cho <code>A<sub>∞</sub> = ' + H.frac('1', '2') + ' × (4.0 × 10⁻⁶ C) × (6.0 × 10⁴ V) = 0.120 J = 120 mJ</code> (khớp tuyệt đối).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phép tích phân trực tiếp mật độ điện tích mặt cảm ứng và định lý thế năng tuyến tính xác nhận trọn vẹn <code>A<sub>∞</sub> = 120 mJ</code>.</p>'
    },

    408: {
      tab: 'Cách 3: Bất biến Minkowski Δs² & Tốc độ riêng u = γv',
      title: 'Phương pháp bất biến khoảng không–thời gian Minkowski Δs² = (cΔt)² − Δx² và thành phần không gian của tứ véc-tơ vận tốc',
      bodyHtml:
        '<p><b>Bước 1 (Định nghĩa hai sự kiện đầu–cuối trên đường vũ trụ của Muon trong không–thời gian 4 chiều):</b></p>' +
        '<ul>' +
        '<li>Thay vì tách rời hiện tượng giãn thời gian (Cách 1) hay co chiều dài Lorentz (Cách 2), trong Vật lí Năng lượng cao hiện đại ta giải trực tiếp bằng <b>Hình học không–thời gian 4 chiều Minkowski</b> mà không cần tính hệ số Lorentz <code>γ</code> ở bước trung gian!</li>' +
        '<li>Xét hai sự kiện vật lí trùng phùng tuyệt đối trên đường vũ trụ (<i>worldline</i>) của một hạt muon điển hình: <b>Sự kiện <code>E₁</code></b> (hạt muon vừa được sinh ra ở thượng tầng khí quyển) và <b>Sự kiện <code>E₂</code></b> (hạt muon phân rã sau thời gian sống trung bình của nó).</li>' +
        '<li>Ghi nhận hiệu tọa độ không–thời gian giữa <code>E₁</code> và <code>E₂</code> trong hai hệ quy chiếu quán tính: trong hệ quy chiếu Trái Đất <code>K</code>, hạt bay thẳng đều với tốc độ <code>v = 0.800 c</code> (<code>c = 3.00 × 10⁸ m/s</code>) nên đi được quãng đường <code>Δx = L</code> trong khoảng thời gian tọa độ <code>Δt = ' + H.frac('L', 'v') + '</code>; còn trong hệ quy chiếu riêng <code>K′</code> gắn chặt với hạt muon, hạt đứng yên tại gốc tọa độ nên <code>Δx′ = 0</code> và đồng hồ riêng chỉ đúng thời gian sống riêng <code>Δt′ = τ₀ = 2.20 × 10⁻⁶ s</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Ánh xạ xong cặp sự kiện <code>(E₁, E₂)</code> sang hiệu tứ véc-tơ tọa độ: <code>(c·' + H.frac('L', 'v') + '; L)</code> trong hệ Trái Đất và <code>(c·τ₀; 0)</code> trong hệ riêng của hạt muon.</p>' +
        '<p><b>Bước 2 (Áp dụng Định lý Bất biến Khoảng Không–Thời gian Minkowski rút thẳng phương trình của L):</b> Theo tiên đề nền tảng của hình học Minkowski, bình phương khoảng không–thời gian (<i>spacetime interval</i>) <code>Δs²</code> giữa hai sự kiện bất kỳ là một <b>vô hướng bất biến Lorentz tuyệt đối</b> có cùng giá trị trong mọi hệ quy chiếu quán tính:</p>' +
        '<div class="math-block">Δs² = (c · Δt)² − (Δx)² = (c · Δt′)² − (Δx′)²</div>' +
        '<p>Thế <code>Δt = ' + H.frac('L', 'v') + '</code>, <code>Δx = L</code>, <code>Δt′ = τ₀</code> và <code>Δx′ = 0</code> vào đẳng thức bất biến Minkowski rồi đặt <code>L²</code> làm nhân tử chung:</p>' +
        '<div class="math-block">(c · ' + H.frac('L', 'v') + ')² − L² = (c · τ₀)² &nbsp;&nbsp;⟺&nbsp;&nbsp; L² · [ (' + H.frac('c', 'v') + ')² − 1 ] = (c · τ₀)² &nbsp;&nbsp;⟹&nbsp;&nbsp; L = ' + H.frac('c · τ₀', '√[ (c/v)² − 1 ]') + '</div>' +
        '<p>Lưu ý vật lí sâu sắc: tỉ số <code>u = ' + H.frac('L', 'τ₀') + ' = ' + H.frac('c', '√[(c/v)² − 1]') + '</code> chính là độ lớn thành phần không gian của <b>tứ véc-tơ vận tốc Minkowski</b> (còn gọi là <i>tốc độ riêng — proper velocity / celerity</i>), cho biết mỗi giây trên đồng hồ riêng của hạt giúp nó chinh phục bao nhiêu mét trên bản đồ Trái Đất!</p>' +
        '<p>✅ <b>Chốt Bước 2:</b> Bất biến Minkowski giải thẳng <code>L</code> qua tỉ số nghịch đảo tốc độ <code>' + H.frac('c', 'v') + '</code> và độ dài riêng ánh sáng <code>c·τ₀</code>.</p>' +
        '<p><b>Bước 3 (Thay số qua bộ ba Pythagore 3–4–5 và tính quãng đường trung bình L):</b> Với <code>v = 0.800 c = ' + H.frac('4', '5') + 'c</code>, tỉ số nghịch đảo là <code>' + H.frac('c', 'v') + ' = ' + H.frac('5', '4') + ' = 1.25</code>. Tính mẫu số căn thức và quãng đường ánh sáng cơ sở <code>c·τ₀</code>:</p>' +
        '<div class="math-block">√[ (' + H.frac('c', 'v') + ')² − 1 ] = √[ (' + H.frac('5', '4') + ')² − 1 ] = √(' + H.frac('25 − 16', '16') + ') = ' + H.frac('3', '4') + ' = 0.750</div>' +
        '<div class="math-block">c · τ₀ = (3.00 × 10⁸ m/s) × (2.20 × 10⁻⁶ s) = 660 m &nbsp;&nbsp;⟹&nbsp;&nbsp; L = ' + H.frac('660 m', '3/4') + ' = ' + H.frac('660 × 4', '3') + ' m = 880 m</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Quãng đường trung bình mà hạt muon bay được đối với hệ quy chiếu Trái Đất là <code>L = 880 m</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng ý nghĩa vật lí của Tốc độ riêng u = (4/3)c &amp; Thử lại khoảng bất biến Δs):</b></p>' +
        '<ul>' +
        '<li><b>Giải mã tốc độ riêng siêu ánh sáng biểu kiến:</b> Tốc độ riêng của chùm muon đạt <code>u = ' + H.frac('L', 'τ₀') + ' = ' + H.frac('4', '3') + 'c ≈ 1.333 c &gt; c</code>! Điều này không hề vi phạm giới hạn nhân quả Einstein (vì vận tốc tọa độ thực trong hệ Trái Đất vẫn là <code>v = 0.800 c &lt; c</code>), mà trái lại giải thích vì sao ở năng lượng cực cao (<code>v → c</code>), tốc độ riêng <code>u → ∞</code> cho phép hạt muon xuyên thủng hàng chục kilômét khí quyển xuống tận máy dò mặt đất!</li>' +
        '<li><b>Kiểm toán số trị bất biến Minkowski:</b> Trong hệ Trái Đất, <code>c·Δt = c·(' + H.frac('880', '0.800c') + ') = 1100 m</code> và <code>Δx = 880 m</code>, cho <code>Δs = √(1100² − 880²) = 220 × √(5² − 4²) = 220 × 3 = 660 m = c·τ₀</code> (khớp tuyệt đối <code>100%</code>).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Hình học không–thời gian Minkowski kiểm chứng hoàn hảo kết quả <code>L = 880 m</code>.</p>'
    }
  };

  /* Bổ sung đầy đủ answerTolerance cho các bài toán đếm nguyên chính xác còn thiếu */
  const TOLERANCE_PATCHES = {
    '304-4': { value: 5, relTol: 0, absTol: 0 },
    '405-2': { value: 6, relTol: 0, absTol: 0 }
  };

  function appendUniqueAccepted(arr, extraList) {
    if (!Array.isArray(arr) || !Array.isArray(extraList)) return;
    for (let i = 0; i < extraList.length; i++) {
      const candidate = extraList[i];
      if (arr.indexOf(candidate) === -1) {
        arr.push(candidate);
      }
    }
  }

  function isSimpleDecimalToken(str, sep) {
    const idx = str.indexOf(sep);
    if (idx < 1 || idx === str.length - 1) return false;
    if (!(str.indexOf(sep, idx + 1) === -1)) return false;
    if (!(str.indexOf('/') === -1 && str.indexOf(' ') === -1)) return false;
    return true;
  }

  function ensureCommaAndMinusTwins(subObj) {
    if (!subObj || !Array.isArray(subObj.acceptedAnswers)) return;
    const snapshot = subObj.acceptedAnswers.slice();
    const extras = [];
    for (let i = 0; i < snapshot.length; i++) {
      const s = String(snapshot[i]);
      if (isSimpleDecimalToken(s, '.')) {
        extras.push(s.replace('.', ','));
      }
      if (isSimpleDecimalToken(s, ',')) {
        extras.push(s.replace(',', '.'));
      }
      if (s.indexOf('-') === 0) {
        const uMinus = '−' + s.slice(1);
        extras.push(uMinus);
        if (isSimpleDecimalToken(uMinus, '.')) {
          extras.push(uMinus.replace('.', ','));
        }
        if (isSimpleDecimalToken(uMinus, ',')) {
          extras.push(uMinus.replace(',', '.'));
        }
      }
      if (s.indexOf('−') === 0) {
        const aMinus = '-' + s.slice(1);
        extras.push(aMinus);
        if (isSimpleDecimalToken(aMinus, '.')) {
          extras.push(aMinus.replace('.', ','));
        }
        if (isSimpleDecimalToken(aMinus, ',')) {
          extras.push(aMinus.replace(',', '.'));
        }
      }
    }
    appendUniqueAccepted(subObj.acceptedAnswers, extras);
  }

  function inferFallbackTolerance(subObj) {
    if (!subObj || !Array.isArray(subObj.acceptedAnswers) || subObj.acceptedAnswers.length === 0) return null;
    const raw0 = String(subObj.acceptedAnswers[0]).trim().replace('−', '-').replace(',', '.');
    if (!raw0 || !(raw0.indexOf('/') === -1)) return null;
    const num = Number(raw0);
    if (!Number.isFinite(num)) return null;
    if (Number.isInteger(num) && raw0.indexOf('.') === -1) {
      return { value: num, relTol: 0, absTol: 0 };
    }
    return { value: num, relTol: 0.005, absTol: Math.max(0.01, Math.abs(num) * 0.005) };
  }

  const levelBuckets = [
    window.COMPILED_LEVEL_1,
    window.COMPILED_LEVEL_2,
    window.COMPILED_LEVEL_3,
    window.COMPILED_LEVEL_4
  ];

  for (let b = 0; b < levelBuckets.length; b++) {
    const arr = levelBuckets[b];
    if (!Array.isArray(arr)) continue;

    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      if (!p || !(typeof p === 'object')) continue;

      /* 1. Gắn Cách giải thứ 3 cho 16 chuyên đề Cấp 3 & Cấp 4 (301..308, 401..408) */
      const way3 = WAY3_SOLUTIONS[p.id];
      if (way3 && Array.isArray(p.solutions) && p.solutions.length < 3) {
        p.solutions.push({
          tab: way3.tab,
          title: way3.title,
          bodyHtml: way3.bodyHtml
        });
      }

      /* 2. Chuẩn hóa answerTolerance + song sinh dấu thập phân chấm/phẩy & dấu trừ Unicode */
      const slots = [
        [String(p.id) + '-1', p],
        [String(p.id) + '-2', p.exam2],
        [String(p.id) + '-3', p.exam3],
        [String(p.id) + '-4', p.exam4]
      ];

      for (let s = 0; s < slots.length; s++) {
        const code = slots[s][0];
        const sub = slots[s][1];
        if (!sub || !(typeof sub === 'object')) continue;

        if (!sub.answerTolerance && TOLERANCE_PATCHES[code]) {
          sub.answerTolerance = {
            value: TOLERANCE_PATCHES[code].value,
            relTol: TOLERANCE_PATCHES[code].relTol,
            absTol: TOLERANCE_PATCHES[code].absTol
          };
        }

        if (!sub.answerTolerance) {
          const fallbackTol = inferFallbackTolerance(sub);
          if (fallbackTol) {
            sub.answerTolerance = fallbackTol;
          }
        }

        ensureCommaAndMinusTwins(sub);
      }
    }
  }
})();
