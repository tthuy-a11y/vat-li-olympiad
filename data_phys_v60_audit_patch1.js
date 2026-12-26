/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v6.0 — BẢN VÁ CHUẨN HÓA CÁCH GIẢI THỨ 3 (CẤP 1 & CẤP 2)
   Level 1 & Level 2 Way-3 Derivation Patch (data_phys_v60_audit_patch1.js):
     • Bổ sung Cách giải thứ 3 độc lập bản chất vật lí / toán học (trên 1,150 ký tự
       văn bản thuần, đủ 4 Bước tường minh + 4 Chốt Bước + biểu thức math-block)
       cho toàn bộ 16 chuyên đề Exam-1 thuộc Cấp 1 và Cấp 2:
       - Cấp 1 (8 chuyên đề): 101, 102, 103, 104, 105, 106, 107, 108
       - Cấp 2 (8 chuyên đề): 201, 202, 203, 204, 205, 206, 207, 208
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

  const WAY3_SOLUTIONS = {
    101: {
      tab: 'Cách 3: Tâm tỉ cự chia đoạn tốc độ',
      title: 'Phương pháp tỉ lệ chia đoạn nội theo tâm tỉ cự tốc độ (4 : 3) từ mốc đồng bộ t₁ = 1.5 giờ không cần giải ẩn thời gian',
      bodyHtml:
        '<p><b>Bước 1 (Đồng bộ hóa vị trí hai xe trên trục tọa độ Ox ngay tại mốc kết thúc nghỉ t₁ = 1.5 giờ):</b></p>' +
        '<ul>' +
        '<li>Chọn trục tọa độ <code>Ox</code> dọc theo quỹ đạo thẳng từ trạm <code>A</code> đến trạm <code>B</code>, gốc tọa độ <code>x = 0</code> tại trạm <code>A</code> (<code>x<sub>B</sub> = 134 km</code>). Xét cấu hình không gian của hệ tại thời điểm <code>t₁ = 1.0 + 0.5 = 1.5 giờ</code> khi xe thứ nhất vừa kết thúc nhịp nghỉ kỹ thuật và chuẩn bị tái xuất phát.</li>' +
        '<li>Trong <code>1.5 giờ</code> đầu tiên, xe thứ nhất chỉ chạy thực tế <code>1.0 giờ</code> nên đang đứng tại tọa độ <code>x₁(t₁) = 40 × 1.0 = 40 km</code>; trong khi đó xe thứ hai chạy liên tục không nghỉ về phía <code>A</code> nên đã lùi về tọa độ <code>x₂(t₁) = 134 − 30 × 1.5 = 134 − 45 = 89 km</code>.</li>' +
        '<li>Vì <code>x₁(t₁) = 40 km &lt; x₂(t₁) = 89 km</code>, hai xe chắc chắn chưa gặp nhau trong thời gian xe 1 dừng nghỉ và đang cách nhau một khoảng thu hẹp <code>ΔL = 89 − 40 = 49 km</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Tại mốc đồng bộ <code>t₁ = 1.5 giờ</code>, bài toán quy về hai xe xuất phát đồng thời tại <code>x₁ = 40 km</code> và <code>x₂ = 89 km</code> tiến thẳng vào nhau trên đoạn <code>ΔL = 49 km</code>.</p>' +
        '<p><b>Bước 2 (Thiết lập bất biến tỉ lệ chia đoạn nội theo tâm tỉ cự vận tốc không cần tính thời gian Δt):</b></p>' +
        '<p>Kể từ mốc <code>t₁ = 1.5 giờ</code> cho tới lúc gặp nhau tại điểm <code>G(x<sub>G</sub>)</code>, cả hai xe cùng chuyển động thẳng đều liên tục trong cùng một khoảng thời gian <code>Δt</code> như nhau. Do đó, tỉ số hai quãng đường đi thêm <code>Δs₁</code> và <code>Δs₂</code> bằng chính tỉ số hai tốc độ (khử hoàn toàn ẩn thời gian <code>Δt</code>):</p>' +
        '<div class="math-block">' + H.frac('Δs₁', 'Δs₂') + ' = ' + H.frac('v₁ · Δt', 'v₂ · Δt') + ' = ' + H.frac('v₁', 'v₂') + ' = ' + H.frac('40', '30') + ' = ' + H.frac('4', '3') + ' &nbsp;&nbsp;⇒&nbsp;&nbsp; x<sub>G</sub> = x₁(t₁) + ' + H.frac('v₁', 'v₁ + v₂') + ' · ΔL = ' + H.frac('v₂ · x₁(t₁) + v₁ · x₂(t₁)', 'v₁ + v₂') + '</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Điểm gặp <code>G</code> chia trong đoạn thẳng nối hai mốc <code>[40 km; 89 km]</code> theo tỉ số tốc độ <code>4 : 3</code> (tổng cộng <code>4 + 3 = 7</code> phần bằng nhau).</p>' +
        '<p><b>Bước 3 (Tính nhẩm tọa độ điểm gặp bằng phép chia 7 phần nguyên &amp; công thức tâm tỉ cự):</b></p>' +
        '<p>Chia khoảng cách hữu hiệu <code>ΔL = 49 km</code> thành <code>7</code> phần bằng nhau, mỗi phần tương ứng với độ dài chuẩn <code>Δs₀ = 49 ÷ 7 = 7 km</code>. Xe thứ nhất chiếm <code>4</code> phần tiến về phía <code>B</code> (xe thứ hai chiếm <code>3</code> phần lùi về phía <code>A</code>):</p>' +
        '<div class="math-block">Δs₁ = 4 × 7 = 28 km &nbsp;&nbsp;⇒&nbsp;&nbsp; x<sub>G</sub> = x₁(t₁) + Δs₁ = 40 + 28 = 68 km</div>' +
        '<p>Đối chiếu trực tiếp bằng biểu thức tâm tỉ cự tọa độ đối ngẫu: <code>x<sub>G</sub> = (30 × 40 + 40 × 89) ÷ (40 + 30) = (1200 + 3560) ÷ 70 = 4760 ÷ 70 = 68 km</code>.</p>' +
        '<p>✅ <b>Chốt Bước 3:</b> Không cần giải phương trình thời gian, xác định trực tiếp vị trí hai xe gặp nhau cách trạm <code>A</code> đúng <code>68 km</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng hình học đồng dạng trên mặt phẳng x–t &amp; Mở rộng):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán từ đầu mút xe 2:</b> Tính từ vị trí <code>89 km</code> lùi thêm <code>3</code> phần (<code>Δs₂ = 3 × 7 = 21 km</code>) ta cũng có <code>x<sub>G</sub> = 89 − 21 = 68 km</code>; thời điểm gặp tương ứng là <code>t<sub>G</sub> = 1.5 + 28 ÷ 40 = 2.2 giờ</code> (kiểm tra tổng quãng đường xe 2 từ <code>B</code>: <code>134 − 30 × 2.2 = 134 − 66 = 68 km</code>, khớp tuyệt đối).</li>' +
        '<li><b>Ý nghĩa hình học Olympiad:</b> Trên đồ thị <code>x–t</code> trong miền <code>t ≥ 1.5 giờ</code>, hai tia chuyển động cắt nhau tạo thành hai tam giác vuông chung đường cao <code>Δt</code> nên hai cạnh đáy không gian luôn tỉ lệ thuận với độ dốc <code>|v₁| : |v₂|</code>, cho phép đọc nhẩm ngay nghiệm gặp nhau cho mọi bài toán chuyển động nhiều giai đoạn.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Cả ba phương pháp (phân miền thời gian, bù quãng đường ảo và tâm tỉ cự chia đoạn tốc độ) đều hội tụ chính xác tại đáp số <code>68 km</code>.</p>'
    },

    102: {
      tab: 'Cách 3: Độ hụt khối lượng gam-nước',
      title: 'Phương pháp quy đổi khối lượng cân biểu kiến và chuẩn "1 gam nước = 1 cm³" trong phép cân thủy tĩnh CGS',
      bodyHtml:
        '<p><b>Bước 1 (Quy đổi hai số chỉ lực kế Newton sang thang khối lượng cân hiệu dụng theo gam):</b></p>' +
        '<ul>' +
        '<li>Trong thực hành vật lí cổ điển (tương đương phép cân thủy tĩnh Galileo trên cân đòn), thay vì tính lực đẩy và đổi mũ lũy thừa âm <code>10⁻⁴ m³</code> trong hệ SI, ta quy đổi trực tiếp số chỉ lực kế sang <b>khối lượng cân hiệu dụng</b> thông qua hệ số trọng trường <code>g = 10 N/kg</code>.</li>' +
        '<li>Khi treo ngoài không khí, khối lượng thật của khối hợp kim đặc là <code>m<sub>thật</sub> = P ÷ g = 13.5 ÷ 10 = 1.35 kg = 1350 g</code>.</li>' +
        '<li>Khi nhúng chìm hoàn toàn trong nước nguyên chất, lực kéo lên móc cân giảm còn <code>F = 8.5 N</code>, ứng với <b>khối lượng biểu kiến</b> chỉ thị trên cân là <code>m<sub>bk</sub> = F ÷ g = 8.5 ÷ 10 = 0.85 kg = 850 g</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Khối hợp kim có khối lượng thật <code>m<sub>thật</sub> = 1350 g</code> và khối lượng biểu kiến khi ngập hoàn toàn trong nước <code>m<sub>bk</sub> = 850 g</code>.</p>' +
        '<p><b>Bước 2 (Thiết lập định luật độ hụt khối lượng cân bằng đúng khối lượng nước bị chiếm chỗ):</b></p>' +
        '<p>Chia cả hai vế của phương trình cân bằng thủy tĩnh <code>P − F = F<sub>A</sub> = m<sub>nước</sub> · g</code> cho gia tốc trọng trường <code>g</code>, ta thu được hệ thức bất biến theo khối lượng hoàn toàn độc lập với nơi đặt thí nghiệm:</p>' +
        '<div class="math-block">Δm = m<sub>thật</sub> − m<sub>bk</sub> = ' + H.frac('P − F', 'g') + ' = m<sub>nước</sub> = D₀ · V &nbsp;&nbsp;⇒&nbsp;&nbsp; V = ' + H.frac('m<sub>thật</sub> − m<sub>bk</sub>', 'D₀') + '</div>' +
        '<p>Đặc biệt trong hệ đơn vị thực nghiệm <code>CGS</code> (<code>g, cm³</code>), nước nguyên chất có khối lượng riêng chuẩn đơn vị <code>D₀ = 1000 kg/m³ = 1.00 g/cm³</code>: cứ mỗi <code>1.00 g</code> độ hụt cân biểu kiến trong nước chỉ thị trực tiếp đúng <code>1.00 cm³</code> thể tích đặc của vật rắn!</p>' +
        '<p>✅ <b>Chốt Bước 2:</b> Thiết lập cầu nối trực quan <code>V (cm³) = Δm (g) ÷ (1.00 g/cm³)</code> không cần dùng bất kỳ số mũ âm nào.</p>' +
        '<p><b>Bước 3 (Tính nhẩm thể tích V theo cm³ và suy ra khối lượng riêng D chuẩn SI):</b></p>' +
        '<p>Tính độ hụt khối lượng biểu kiến khi nhúng chìm khối hợp kim vào nước để suy ra ngay thể tích <code>V</code> và khối lượng riêng <code>D</code>:</p>' +
        '<div class="math-block">Δm = 1350 − 850 = 500 g &nbsp;&nbsp;⇒&nbsp;&nbsp; V = ' + H.frac('500 g', '1.00 g/cm³') + ' = 500 cm³</div>' +
        '<div class="math-block">D = ' + H.frac('m<sub>thật</sub>', 'V') + ' = ' + H.frac('1350 g', '500 cm³') + ' = 2.70 g/cm³ = 2.70 × 1000 kg/m³ = 2700 kg/m³</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Khối lượng riêng của hợp kim bằng <code>2.70 g/cm³</code>, tức <code>2700 kg/m³</code> trong hệ đơn vị chuẩn SI.</p>' +
        '<p><b>Bước 4 (Kiểm chứng nhận dạng vật liệu &amp; Tính bất biến trọng trường của phép cân thủy tĩnh):</b></p>' +
        '<ul>' +
        '<li><b>Đối chiếu thực tế:</b> Giá trị <code>D = 2700 kg/m³</code> trùng khớp đặc trưng vật lí chuẩn của nhôm và hợp kim đura nhẹ (<code>Al</code>). Kiểm tra ngược lực đẩy Archimedes: <code>F<sub>A</sub> = 1000 × 10 × (500 × 10⁻⁶) = 5.0 N = 13.5 − 8.5 N</code> (khớp 100%).</li>' +
        '<li><b>Giá trị phương pháp luận:</b> Trên cân đòn hai đĩa so sánh với quả cân chuẩn, ngay cả khi đưa bộ thí nghiệm lên Mặt Trăng (<code>g<sub>MT</sub> ≈ 1.62 N/kg</code>), hai giá trị cân <code>m<sub>thật</sub> = 1350 g</code> và <code>m<sub>bk</sub> = 850 g</code> vẫn hoàn toàn không đổi và vẫn cho chính xác <code>D = 2700 kg/m³</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phương pháp độ hụt khối lượng gam-nước xác nhận tuyệt đối đáp số <code>2700 kg/m³</code>.</p>'
    },

    103: {
      tab: 'Cách 3: Đổi mốc quy chiếu nhiệt lượng dư',
      title: 'Phương pháp tịnh tiến gốc nhiệt độ về mốc nền t₀ = 20 °C và san đều gói nhiệt lượng dư ΔQ cho tổng nhiệt dung toàn hệ',
      bodyHtml:
        '<p><b>Bước 1 (Tịnh tiến gốc thang đo nhiệt độ về mốc nền ban đầu t₀ = 20 °C của bình nhôm và nước):</b></p>' +
        '<ul>' +
        '<li>Thay vì tính nhiệt lượng hay tổng tích nhiệt dung tính từ mốc <code>0 °C</code> tùy ý, ta thực hiện phép đổi biến tịnh tiến gốc nhiệt độ về đúng nhiệt độ ban đầu chung của vỏ nhiệt lượng kế nhôm và nước: đặt độ tăng nhiệt độ quy chiếu <code>θ = t − 20 °C</code> (vì độ rộng <code>1 °C</code> bằng đúng <code>1 K</code> nên <code>Δθ = Δt</code>).</li>' +
        '<li>Tại thời điểm đầu tiên trước khi trao đổi nhiệt: cả vỏ nhôm (<code>m₁ = 0.25 kg</code>) lẫn khối nước (<code>m₂ = 0.40 kg</code>) đều đang nằm đúng tại mốc nền <code>θ₁ = 20 − 20 = 0 °C</code> nên mang năng lượng nhiệt dư bằng <code>0 J</code>!</li>' +
        '<li>Chỉ riêng quả cầu đồng nóng (<code>m₃ = 0.50 kg</code>) ở độ chênh nhiệt độ <code>θ₂ = 130 − 20 = +110 °C</code> (<code>110 K</code>) nạp vào hệ cô lập một gói nhiệt lượng dư duy nhất <code>ΔQ<sub>dư</sub></code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Trên thang quy chiếu <code>θ = t − 20 °C</code>, bài toán 3 vật rút gọn về việc nạp một gói nhiệt dư từ quả cầu đồng (<code>θ₂ = 110 K</code>) vào toàn hệ đang ở gốc <code>0</code>.</p>' +
        '<p><b>Bước 2 (Tính nhiệt dung toàn phần của từng vật và tổng nhiệt dung C<sub>hệ</sub> của toàn hệ cô lập):</b></p>' +
        '<p>Đổi toàn bộ khối lượng sang kilôgam và tính nhiệt dung <code>C<sub>i</sub> = m<sub>i</sub> · c<sub>i</sub></code> (lượng nhiệt cần thiết để nâng mỗi thành phần tăng thêm <code>1 K</code>):</p>' +
        '<ul>' +
        '<li>Nhiệt dung vỏ nhiệt lượng kế nhôm: <code>C₁ = m₁ · c₁ = 0.25 × 880 = 220 J/K</code>.</li>' +
        '<li>Nhiệt dung khối nước trong bình: <code>C₂ = m₂ · c₂ = 0.40 × 4200 = 1680 J/K</code>.</li>' +
        '<li>Nhiệt dung quả cầu đồng đặc: <code>C₃ = m₃ · c₃ = 0.50 × 380 = 190 J/K</code>.</li>' +
        '</ul>' +
        '<div class="math-block">C<sub>hệ</sub> = C₁ + C₂ + C₃ = 220 + 1680 + 190 = 2090 J/K</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Toàn bộ hệ cô lập sau khi thả quả cầu đồng có tổng nhiệt dung tương đương một vật duy nhất <code>C<sub>hệ</sub> = 2090 J/K</code>.</p>' +
        '<p><b>Bước 3 (Tính gói nhiệt lượng dư ΔQ<sub>dư</sub> và san đều cho tổng nhiệt dung C<sub>hệ</sub>):</b></p>' +
        '<p>Gói nhiệt lượng dư do quả cầu đồng mang vào hệ so với mốc nền <code>20 °C</code> là <code>ΔQ<sub>dư</sub> = C₃ · θ₂</code>. Khi cân bằng nhiệt ở độ tăng chung <code>θ<sub>cb</sub></code>, toàn bộ gói nhiệt dư này được phân phối đều cho cả 3 nhiệt dung (bao gồm cả chính quả cầu đồng vẫn nằm lại trong hệ ở mức <code>θ<sub>cb</sub></code>):</p>' +
        '<div class="math-block">ΔQ<sub>dư</sub> = C₃ · θ₂ = 190 × 110 = 20900 J &nbsp;&nbsp;⇒&nbsp;&nbsp; θ<sub>cb</sub> = ' + H.frac('ΔQ<sub>dư</sub>', 'C<sub>hệ</sub>') + ' = ' + H.frac('20900', '2090') + ' = +10 °C</div>' +
        '<div class="math-block">t = t₀ + θ<sub>cb</sub> = 20 + 10 = 30 °C</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Độ tăng nhiệt độ cân bằng của bình và nước là <code>θ<sub>cb</sub> = +10 °C</code>, suy ra nhiệt độ cân bằng tuyệt đối <code>t = 30 °C</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng bảo toàn nội năng vi sai &amp; Tính tương tự bình thông nhau nhiệt học):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán dòng nhiệt thực:</b> Nhôm và nước tăng <code>10 K</code> thu vào <code>(220 + 1680) × 10 = 19000 J</code>; đồng hạ từ <code>130 °C</code> xuống <code>30 °C</code> (giảm <code>100 K</code>) tỏa ra <code>190 × 100 = 19000 J</code> (khớp tuyệt đối, còn <code>1900 J</code> trong gói <code>20900 J</code> chính là phần nhiệt dư đồng giữ lại ở <code>30 °C</code> so với mốc <code>20 °C</code>!).</li>' +
        '<li><b>Tương tự thủy tĩnh học:</b> Ba vật giống hệt 3 bình hình trụ tiết diện <code>220, 1680, 190</code> thông đáy: hai bình đầu mực nước ở mốc <code>20</code>, bình thứ ba mực nước cao hơn mốc <code>20</code> một đoạn <code>110</code>; mở van thông nhau, phần thể tích dôi <code>190 × 110 = 20900</code> trải đều trên tổng tiết diện <code>2090</code> làm mực chung dâng đúng <code>10</code> đơn vị lên mức <code>30</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phép dịch gốc nhiệt độ quy chiếu cho lời giải tính nhẩm ngắn gọn và xác nhận chính xác đáp số <code>30 °C</code>.</p>'
    },

    104: {
      tab: 'Cách 3: Nội suy bậc nhất trục quang học',
      title: 'Phương pháp hàm bậc nhất đường kính thiết diện d(z) và quy luật cấp số cộng trên lưới bước nhảy Δz = 40 cm',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập trục tọa độ quang học Oz và định vị 3 mặt cắt thiết diện tròn đồng trục):</b></p>' +
        '<ul>' +
        '<li>Chọn trục tọa độ <code>Oz</code> trùng với trục đối xứng quay chung của hệ quang học, gốc tọa độ <code>z₀ = 0</code> đặt tại tâm nguồn sáng phẳng hình đĩa tròn, chiều dương hướng từ nguồn qua tấm bìa chắn sáng tới màn quan sát.</li>' +
        '<li>Trên trục <code>Oz</code>, ta có 3 mặt phẳng song song vuông góc với quang trục tại các tọa độ: mặt nguồn sáng <code>z₀ = 0 cm</code> có đường kính <code>d(0) = d₁ = 6 cm</code>; mặt tấm bìa chắn sáng <code>z₁ = L₁ = 40 cm</code> có đường kính <code>d(40) = d₂ = 12 cm</code>; và mặt màn quan sát tại <code>z₂ = L₁ + L₂ = 40 + 80 = 120 cm</code> có đường kính vùng bóng tối cần tìm <code>D<sub>t</sub> = d(120)</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Quy bài toán hình học không gian 3 chiều về việc tìm giá trị hàm đường kính thiết diện <code>d(z)</code> tại <code>z₂ = 120 cm</code> khi đã biết <code>d(0) = 6 cm</code> và <code>d(40) = 12 cm</code>.</p>' +
        '<p><b>Bước 2 (Chứng minh tính chất hàm bậc nhất của đường kính thiết diện nón bóng tối theo định luật truyền thẳng):</b></p>' +
        '<p>Trong môi trường không khí trong suốt và đồng tính, các tia sáng giới hạn ngoài cùng tạo nên biên vùng bóng tối hoàn toàn (tiếp xúc cùng phía với mép đĩa nguồn và mép tấm bìa) là các đường thẳng có độ dốc không đổi đối với trục <code>Oz</code>. Vì vậy, đường kính <code>d(z)</code> của thiết diện vuông góc với trục nón bóng tối tại mọi tọa độ <code>z ≥ 0</code> bắt buộc là một <b>hàm bậc nhất</b> theo <code>z</code>:</p>' +
        '<div class="math-block">d(z) = a · z + b &nbsp;&nbsp;với tốc độ nở đường kính không đổi:&nbsp;&nbsp; a = ' + H.frac('Δd', 'Δz') + ' = ' + H.frac('d(z₁) − d(z₀)', 'z₁ − z₀') + '</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Dọc theo trục quang học <code>Oz</code>, cứ mỗi bước tiến không gian <code>Δz</code> bằng nhau thì đường kính bóng tối lại tăng thêm một lượng <code>Δd</code> bằng nhau (lập thành cấp số cộng) mà không cần dựng đỉnh nón ảo.</p>' +
        '<p><b>Bước 3 (Tính trực tiếp theo quy luật cấp số cộng trên lưới bước nhảy chuẩn Δz₀ = 40 cm):</b></p>' +
        '<p>Nhận xét tỉ lệ khoảng cách rất đẹp trên trục <code>Oz</code>: chặng thứ hai từ bìa tới màn <code>L₂ = 80 cm</code> gấp đúng <code>2</code> lần chặng thứ nhất từ nguồn tới bìa <code>L₁ = 40 cm</code>. Trên chặng đầu <code>Δz₁ = 40 cm</code>, đường kính mở rộng thêm <code>Δd₁ = 12 − 6 = +6 cm</code> (tương ứng hệ số góc mở <code>a = 6 ÷ 40 = 0.15 cm/cm</code>); do đó trên chặng tiếp theo <code>L₂ = 2 × 40 cm</code>, đường kính tăng thêm gấp đôi:</p>' +
        '<div class="math-block">a = ' + H.frac('12 − 6', '40 − 0') + ' = 0.15 &nbsp;⇒&nbsp; d(z) = 0.15 · z + 6 &nbsp;&nbsp;⇒&nbsp;&nbsp; D<sub>t</sub> = d(120) = 0.15 × 120 + 6 = 18 + 6 = 24 cm</div>' +
        '<p>(Hoặc nhẩm nhanh theo bước nhảy: <code>D<sub>t</sub> = d(40) + 2 × Δd₁ = 12 + 2 × 6 = 24 cm</code>).</p>' +
        '<p>✅ <b>Chốt Bước 3:</b> Đường kính vùng bóng tối hoàn toàn thu được trên màn quan sát bằng <code>24 cm</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng dãy cấp số cộng không gian &amp; Mở rộng tính nhanh đường kính vùng bóng nửa tối):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán lưới 40 cm:</b> Tại các mốc cách đều <code>z = 0, 40, 80, 120 cm</code>, đường kính vùng bóng tối tạo thành cấp số cộng công sai <code>+6 cm</code>: <code>6 cm → 12 cm → 18 cm → 24 cm</code>; ngược lại nếu ngoại suy lùi về <code>d(z<sub>đỉnh</sub>) = 0</code> ta tìm được ngay tọa độ đỉnh nón ảo <code>z<sub>đỉnh</sub> = −6 ÷ 0.15 = −40 cm</code> (cách nguồn <code>40 cm</code> về phía sau, khớp 100% với phương pháp tâm vị tự).</li>' +
        '<li><b>Sức mạnh đại số có dấu cho bóng nửa tối:</b> Với tia tiếp tuyến trong (đi chéo từ mép dưới nguồn qua mép trên bìa), chỉ cần gán tọa độ có dấu ở <code>z = 0</code> là <code>d<sub>nt</sub>(0) = −6 cm</code> và ở <code>z = 40 cm</code> là <code>+12 cm</code> (bước nhảy <code>+18 cm</code> mỗi <code>40 cm</code>), suy ra ngay đường kính vành ngoài vùng bóng nửa tối tại <code>z = 120 cm</code> là <code>12 + 2 × 18 = 48 cm</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Hàm nội suy tuyến tính dọc trục quang học <code>d(z) = 0.15z + 6</code> khẳng định vững chắc đáp số <code>24 cm</code>.</p>'
    },

    105: {
      tab: 'Cách 3: Thước đo bước sóng siêu âm λ',
      title: 'Phương pháp chuẩn hóa không gian theo bước sóng siêu âm λ = v/f và đếm tổng số chu kỳ dao động trên cột nước',
      bodyHtml:
        '<p><b>Bước 1 (Khai thác tần số f = 40 kHz để xác lập "thước đo tự nhiên" bằng bước sóng siêu âm λ):</b></p>' +
        '<ul>' +
        '<li>Trong hai cách giải động học thông thường, dữ kiện tần số siêu âm <code>f = 40 kHz = 40000 Hz</code> chưa được sử dụng trực tiếp. Dưới góc nhìn vật lí sóng và kỹ thuật đếm pha máy đo sâu Sonar số, mỗi chu kỳ dao động <code>T = 1 ÷ f</code> của đầu phát áp điện đẩy vào nước biển một gợn sóng có chiều dài không gian đúng bằng một <b>bước sóng</b> <code>λ</code>.</li>' +
        '<li>Với tốc độ truyền siêu âm trong nước biển <code>v = 1500 m/s</code> và tần số <code>f = 40000 Hz</code>, độ dài một bước sóng chuẩn đóng vai trò "vạch thước vi mô" trong cột nước là:</li>' +
        '</ul>' +
        '<div class="math-block">λ = ' + H.frac('v', 'f') + ' = ' + H.frac('1500 m/s', '40000 Hz') + ' = 0.0375 m = 3.75 cm</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Mỗi chu kỳ dao động của sóng siêu âm <code>40 kHz</code> ứng với một bước không gian dài đúng <code>λ = 0.0375 m</code> (<code>3.75 cm</code>) trong nước biển.</p>' +
        '<p><b>Bước 2 (Đếm tổng số chu kỳ dao động khứ hồi và số bước sóng xếp dọc chiều sâu một chiều h):</b></p>' +
        '<p>Trong suốt khoảng thời gian trễ <code>Δt = 1.8 s</code> kể từ lúc phát xung tới lúc thu xung dội về, bộ đếm xung nhịp tần số <code>f</code> tại tàu ghi nhận tổng số chu kỳ dao động đã trôi qua là <code>N<sub>T</sub> = f · Δt</code>. Vì mỗi chu kỳ sóng tiến được đúng một bước sóng <code>λ</code>, toàn bộ hành trình khứ hồi <code>2h</code> chứa đúng <code>N<sub>T</sub></code> bước sóng, suy ra cột nước thẳng đứng một chiều <code>h</code> chứa đúng một nửa số bước sóng đó:</p>' +
        '<div class="math-block">N<sub>T</sub> = f × Δt = 40000 × 1.8 = 72000 chu kỳ &nbsp;&nbsp;⇒&nbsp;&nbsp; N<sub>h</sub> = ' + H.frac('N<sub>T</sub>', '2') + ' = ' + H.frac('72000', '2') + ' = 36000 bước sóng</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Khoảng cách thẳng đứng từ đáy tàu xuống đáy đại dương chứa chính xác <code>N<sub>h</sub> = 36000</code> bước sóng siêu âm nối tiếp nhau.</p>' +
        '<p><b>Bước 3 (Quy đổi từ số bước sóng một chiều N<sub>h</sub> sang độ sâu thực tế h theo mét):</b></p>' +
        '<p>Nhân tổng số bước sóng xếp trên chiều sâu một chiều <code>N<sub>h</sub> = 36000</code> với chiều dài mỗi bước sóng <code>λ = 0.0375 m</code>:</p>' +
        '<div class="math-block">h = N<sub>h</sub> × λ = 36000 × 0.0375 m = 36 × 37.5 m = 1350 m</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Độ sâu của đáy biển tính từ đáy tàu khảo sát bằng <code>1350 m</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng tính bất biến khử tần số &amp; Ý nghĩa kỹ thuật của bước sóng λ = 3.75 cm):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán đại số:</b> Khi ghép biểu thức tổng quát <code>h = [(f · Δt) ÷ 2] × (v ÷ f) = (v · Δt) ÷ 2 = (1500 × 1.8) ÷ 2 = 1350 m</code>, tần số <code>f</code> ở tử và mẫu tự giản ước hoàn toàn, đảm bảo phép đo độ sâu không bị trôi nếu tần số phát dao động nhẹ (miễn tốc độ âm không tán sắc).</li>' +
        '<li><b>Bản chất vật lí hải dương học:</b> Việc tính tường minh <code>λ = 3.75 cm</code> giải thích vì sao tàu khảo sát phải dùng siêu âm <code>40 kHz</code> thay vì âm thanh nghe được <code>500 Hz</code> (<code>λ = 3.0 m</code>): bước sóng <code>3.75 cm</code> đủ ngắn để tạo chùm tia hẹp ít nhiễu xạ và phân giải rõ các gờ đá ngầm cỡ vài xentimét ở độ sâu <code>1350 m</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Góc nhìn chuẩn hóa theo bước sóng không chỉ cho đáp số chính xác <code>1350 m</code> mà còn làm sáng tỏ vai trò vật lí của tần số <code>40 kHz</code>.</p>'
    },

    106: {
      tab: 'Cách 3: Chuẩn hóa theo đoạn chuẩn 20 cm³',
      title: 'Phương pháp quy đổi tỉ lệ không thứ nguyên trên đoạn chuẩn ΔV₀ = 20 cm³ quanh mốc neo 60 cm³ (khử trực tiếp thừa số 20)',
      bodyHtml:
        '<p><b>Bước 1 (Chọn đoạn thể tích chuẩn ΔV₀ = 20 cm³ làm đơn vị đo cơ sở và chọn vạch 60 cm³ làm mốc neo):</b></p>' +
        '<ul>' +
        '<li>Trên thân bình chia độ, các vạch ghi số chính (<code>20, 40, 60, 80 cm³</code>) cách đều nhau từng <b>đoạn chuẩn</b> có độ lớn <code>ΔV₀ = 40 − 20 = 60 − 40 = 80 − 60 = 20 cm³</code>, trong đó mỗi đoạn chuẩn đều được chia đều thành <code>10</code> khoảng nhỏ bằng nhau.</li>' +
        '<li>Phát hiện cấu trúc số học tuyệt đẹp của phép thiết kế thực nghiệm: tổng số viên bi thép thả vào bình là <code>N = 20 viên</code>, có trị số <code>20</code> trùng khít với độ lớn một đoạn chuẩn <code>ΔV₀ = 20 cm³</code>! Do đó, nếu <code>20</code> viên bi làm mực nước dâng tổng cộng <code>k</code> đoạn chuẩn <code>ΔV₀</code>, thì thể tích <code>1</code> viên bi sẽ bằng đúng <code>k (cm³)</code> mà không cần nhân chia qua ĐCNN trung gian!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Lấy <code>ΔV₀ = 20 cm³</code> làm đơn vị thể tích cơ sở và vạch chính <code>60 cm³</code> (nằm giữa mực đầu và mực cuối) làm mốc neo quy chiếu.</p>' +
        '<p><b>Bước 2 (Tính phần thể tích dưới mốc 60 cm³ và trên mốc 60 cm³ theo tỉ số thập phân của đoạn chuẩn ΔV₀):</b></p>' +
        '<ul>' +
        '<li><b>Phần dâng dưới mốc 60 cm³:</b> Mực nước ban đầu ở <code>44 cm³</code> thấp hơn mốc <code>60 cm³</code> một lượng <code>ΔV<sub>dưới</sub> = 60 − 44 = 16 cm³</code>; quy đổi theo đoạn chuẩn <code>ΔV₀ = 20 cm³</code>, phần này chiếm tỉ số <code>k₁ = 16 ÷ 20 = 0.80</code> đoạn chuẩn.</li>' +
        '<li><b>Phần dâng trên mốc 60 cm³:</b> Mực nước lúc sau nằm ở vạch chia nhỏ thứ <code>7</code> đếm từ vạch <code>60 cm³</code> lên vạch <code>80 cm³</code> (tổng cộng <code>10</code> khoảng chia nhỏ bằng nhau); vậy phần dâng vượt quá mốc <code>60 cm³</code> chiếm chính xác tỉ số <code>k₂ = 7 ÷ 10 = 0.70</code> đoạn chuẩn!</li>' +
        '</ul>' +
        '<div class="math-block">k = k₁ + k₂ = ' + H.frac('60 − 44', '20') + ' + ' + H.frac('7', '10') + ' = 0.80 + 0.70 = 1.50 &nbsp;(đoạn chuẩn 20 cm³)</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Toàn bộ <code>N = 20</code> viên bi thép chiếm tổng thể tích bằng đúng <code>k = 1.50</code> đoạn chuẩn <code>ΔV₀</code>.</p>' +
        '<p><b>Bước 3 (Giản ước trực tiếp thừa số 20 để nhận ngay thể tích trung bình V₁ của một viên bi):</b></p>' +
        '<p>Viết tổng thể tích dâng <code>ΔV = k · ΔV₀ = 1.50 × 20 cm³</code> rồi chia đều cho <code>N = 20</code> viên bi giống hệt nhau:</p>' +
        '<div class="math-block">V₁ = ' + H.frac('ΔV', 'N') + ' = ' + H.frac('k × ΔV₀', 'N') + ' = ' + H.frac('1.50 × 20 cm³', '20') + ' = 1.50 cm³ = 1.5 cm³</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Thừa số <code>20</code> tự triệt tiêu hoàn hảo ở tử và mẫu, cho ngay thể tích trung bình của một viên bi thép là <code>1.5 cm³</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng chéo trên thang cm³ &amp; Đánh giá độ giảm sai số dụng cụ nhờ đo gộp):</b></p>' +
        '<ul>' +
        '<li><b>Đối chiếu số đọc tuyệt đối:</b> Mực nước cuối là <code>60 + 0.70 × 20 = 74 cm³</code>, tổng thể tích <code>20</code> viên bi là <code>74 − 44 = 30 cm³</code>, suy ra <code>V₁ = 30 ÷ 20 = 1.5 cm³</code> (khớp 100%).</li>' +
        '<li><b>Ý nghĩa đo lường học thực nghiệm:</b> Mỗi khoảng chia nhỏ ứng với <code>0.1 × 20 = 2.0 cm³</code> (lớn hơn cả thể tích <code>1.5 cm³</code> của 1 viên bi!). Nhờ kỹ thuật đo gộp <code>N = 20</code> mẫu trải trên <code>1.5</code> đoạn chuẩn, sai số đọc mặt khum (cỡ nửa vạch nhỏ <code>±1.0 cm³</code>) khi chia cho <code>20</code> giảm xuống chỉ còn <code>±0.05 cm³</code> trên mỗi viên bi (sai số tỉ đối chỉ khoảng <code>3.3%</code>)!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Kỹ thuật chuẩn hóa theo đoạn khắc chính vừa tính nhẩm siêu tốc vừa khẳng định tuyệt đối đáp số <code>1.5 cm³</code>.</p>'
    },

    107: {
      tab: 'Cách 3: Nguyên lý công ảo d’Alembert',
      title: 'Phương pháp độ dịch chuyển ảo vô cùng nhỏ (δy₁, δy₂) và nguyên lý công ảo d’Alembert – Lagrange cho hệ cân bằng tĩnh',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập phép dịch chuyển ảo vô cùng nhỏ tại cấu hình cân bằng ngang của hai pít-tông):</b></p>' +
        '<ul>' +
        '<li>Bài toán yêu cầu tìm trọng lượng tải tối đa <code>F₂</code> được nâng <b>cân bằng tĩnh</b> ngay tại cấu hình mặt dưới hai pít-tông nằm trên cùng một mặt phẳng ngang. Lưu ý rằng nếu xét một hành trình bơm hữu hạn như trong cơ học sơ cấp, mực dầu hai nhánh sẽ lệch nhau và phát sinh thêm áp suất trọng lực phụ của cột dầu chênh lệch!</li>' +
        '<li>Để chứng minh hệ thức cân bằng tĩnh chính xác tuyệt đối không vướng sai số chênh mực dầu, ta áp dụng <b>Nguyên lý công ảo d’Alembert – Lagrange</b>: tưởng tượng từ vị trí cân bằng ngang, ta cấp cho pít-tông nhỏ một độ dịch chuyển ảo vô cùng nhỏ <code>δy₁ &gt; 0</code> hướng thẳng đứng xuống dưới, kéo theo pít-tông lớn dịch chuyển ảo tương thích <code>δy₂ &gt; 0</code> hướng thẳng đứng lên trên.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Thiết lập cặp độ dịch chuyển ảo tương thích <code>(δy₁ hướng xuống, δy₂ hướng lên)</code> tại lân cận vi phân của trạng thái cân bằng ngang.</p>' +
        '<p><b>Bước 2 (Thiết lập phương trình liên kết vi phân từ tính không nén được của dầu thủy lực):</b></p>' +
        '<p>Vì dầu thủy lực lý tưởng không nén được và thành xi-lanh cứng tuyệt đối, thể tích dầu vi phân bị pít-tông nhỏ choán chỗ ở nhánh 1 (<code>δV₁ = S₁ · δy₁</code>) phải bằng đúng thể tích dầu vi phân dâng lên đẩy pít-tông lớn ở nhánh 2 (<code>δV₂ = S₂ · δy₂</code>):</p>' +
        '<div class="math-block">S₁ · δy₁ = S₂ · δy₂ &nbsp;&nbsp;⇒&nbsp;&nbsp; ' + H.frac('δy₁', 'δy₂') + ' = ' + H.frac('S₂', 'S₁') + ' = ' + H.frac('120 cm²', '4.0 cm²') + ' = 30</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Liên kết bảo toàn thể tích khóa chặt tỉ số dịch chuyển ảo <code>δy₁ ÷ δy₂ = 30</code> (cùng đơn vị <code>cm²</code> tự giản ước không cần đổi sang <code>m²</code>).</p>' +
        '<p><b>Bước 3 (Áp dụng điều kiện tổng công ảo của các ngoại lực hoạt động bằng không δA = 0):</b></p>' +
        '<p>Trong hệ liên kết lý tưởng không ma sát và hai mặt thoáng dầu đang ở cùng độ cao ngang nhau, tổng công ảo của nội lực áp suất dầu, phản lực thành bình và trọng lực khối dầu bằng không (<code>δA<sub>dầu</sub> = 0</code> ở bậc nhất vi phân). Hệ cân bằng tĩnh khi và chỉ khi tổng công ảo của hai ngoại lực hoạt động <code>F₁</code> (cùng chiều <code>δy₁</code>) và tải cản <code>F₂</code> (hướng xuống, ngược chiều <code>δy₂</code>) triệt tiêu:</p>' +
        '<div class="math-block">δA = F₁ · δy₁ − F₂ · δy₂ = 0 &nbsp;&nbsp;⇒&nbsp;&nbsp; F₂ = F₁ · ' + H.frac('δy₁', 'δy₂') + ' = 30 × F₁</div>' +
        '<p>Quy đổi lực ép <code>F₁ = 150 N = 0.150 kN</code> ngay từ đầu rồi nhân với hệ số khuếch đại hình học <code>30</code>:</p>' +
        '<div class="math-block">F₂ = 30 × 0.150 kN = 4.50 kN = 4.5 kN &nbsp;(tức 4500 N)</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Trọng lượng vật nặng tối đa pít-tông lớn nâng cân bằng được là <code>F₂ = 4.5 kN</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng bậc vi phân thế năng dầu &amp; Chuẩn mực Cơ học giải tích Olympiad):</b></p>' +
        '<ul>' +
        '<li><b>Vì sao dịch chuyển ảo chặt chẽ hơn dịch chuyển hữu hạn?</b> Khi dịch chuyển nhỏ <code>δy₁, δy₂</code>, độ tăng thế năng trọng trường của khối dầu chênh mực bằng <code>δU<sub>dầu</sub> = ½ ρ<sub>dầu</sub> g (S₁ δy₁² + S₂ δy₂²)</code> là vô cùng bé <b>bậc hai</b> <code>O(δy²)</code> nên đạo hàm bậc nhất tại điểm cân bằng ngang bằng <code>0</code> tuyệt đối!</li>' +
        '<li><b>Kiểm tra chéo áp suất Pascal:</b> <code>p = F₁ ÷ S₁ = 150 N ÷ (4.0 × 10⁻⁴ m²) = 3.75 × 10⁵ Pa = 375 kPa</code>; nhân với <code>S₂ = 1.20 × 10⁻² m²</code> cho đúng <code>F₂ = 4.50 kN</code> (khớp tuyệt đối).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Nguyên lý công ảo d’Alembert – Lagrange cung cấp nền tảng cơ học giải tích chặt chẽ nhất cho đáp số <code>4.5 kN</code>.</p>'
    },

    108: {
      tab: 'Cách 3: Số mol electron & Hằng số Faraday',
      title: 'Phương pháp cầu nối Vật lí – Điện hóa qua hằng số Faraday (F = Nₐ·e) và số mol hạt tải điện nₑ',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập cầu nối vĩ mô – vi mô qua khái niệm "mol electron" và hằng số Faraday quy chiếu):</b></p>' +
        '<ul>' +
        '<li>Thay vì thực hiện phép chia trực tiếp cho số mũ âm rất nhỏ <code>10⁻¹⁹ C</code> dễ nhầm dấu số mũ, trong Vật lí chất rắn và Điện hóa học, các hạt vi mô được định lượng qua đơn vị vĩ mô <b>mol</b> (chứa <code>N<sub>A</sub></code> hạt) và điện lượng của đúng <code>1 mol</code> electron được gọi là <b>hằng số Faraday</b> <code>F = N<sub>A</sub> · e</code>.</li>' +
        '<li>Tương thích với giá trị điện tích nguyên tố chuẩn đề cho <code>e = 1.60 × 10⁻¹⁹ C</code>, ta chọn hằng số Avogadro quy chiếu chẵn <code>N<sub>A</sub> = 6.00 × 10²³ hạt/mol</code> (lưu ý <code>N<sub>A</sub></code> chỉ đóng vai trò đơn vị trung gian và sẽ tự giản ước chính xác 100% ở bước cuối!):</li>' +
        '</ul>' +
        '<div class="math-block">F = N<sub>A</sub> × e = (6.00 × 10²³) × (1.60 × 10⁻¹⁹) = 9.60 × 10⁴ C/mol = 96000 C/mol</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Thiết lập đơn vị điện lượng mol chuẩn <code>F = 96000 C/mol</code> ứng với mỗi <code>N<sub>A</sub> = 6.00 × 10²³</code> hạt electron.</p>' +
        '<p><b>Bước 2 (Tính số mol electron tự do nₑ đã chuyển dời qua tiết diện thẳng của dây đồng):</b></p>' +
        '<p>Dòng điện không đổi <code>I = 0.48 A</code> chạy trong <code>t = 10.0 s</code> vận chuyển tổng điện lượng vĩ mô <code>q = I · t = 0.48 × 10.0 = 4.80 C</code>. Theo công thức định luật Faraday, số mol electron tự do <code>nₑ</code> đi qua mặt cắt ngang dây dẫn là:</p>' +
        '<div class="math-block">nₑ = ' + H.frac('q', 'F') + ' = ' + H.frac('I · t', 'F') + ' = ' + H.frac('4.80 C', '96000 C/mol') + ' = 0.000050 mol = 5.0 × 10⁻⁵ mol &nbsp;(50 μmol electron)</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Trong <code>10.0 giây</code>, có đúng <code>nₑ = 5.0 × 10⁻⁵ mol</code> (tức <code>50 micromol</code>) electron dịch chuyển có hướng qua tiết diện dây.</p>' +
        '<p><b>Bước 3 (Quy đổi từ số mol electron nₑ sang tổng số hạt electron tự do N):</b></p>' +
        '<p>Nhân số mol electron <code>nₑ</code> với hằng số Avogadro quy chiếu <code>N<sub>A</sub> = 6.00 × 10²³ hạt/mol</code> rồi đưa về đúng đơn vị đầu ra <code>×10¹⁹ hạt</code>:</p>' +
        '<div class="math-block">N = nₑ × N<sub>A</sub> = (5.0 × 10⁻⁵ mol) × (6.00 × 10²³ hạt/mol) = 30.0 × 10¹⁸ hạt = 3.0 × 10¹⁹ hạt</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Tổng số electron tự do dịch chuyển qua tiết diện thẳng của dây dẫn là <code>3.0 × 10¹⁹ hạt</code> (điền đáp số <code>3</code> theo đơn vị <code>×10¹⁹ hạt</code>).</p>' +
        '<p><b>Bước 4 (Kiểm chứng tính bất biến độc lập với N<sub>A</sub> &amp; Trực giác bậc độ lớn Vật lí – Hóa học):</b></p>' +
        '<ul>' +
        '<li><b>Tính bất biến tuyệt đối:</b> Trong chuỗi <code>N = [(I · t) ÷ (N<sub>A</sub> · e)] × N<sub>A</sub> = (I · t) ÷ e</code>, thừa số <code>N<sub>A</sub></code> ở mẫu và tử triệt tiêu hoàn toàn! Dù bạn dùng <code>N<sub>A</sub> = 6.02214 × 10²³</code> (<code>F = 96354 C/mol</code>) hay <code>6.00 × 10²³</code>, đáp số vẫn khóa cứng tuyệt đối tại <code>3.0 × 10¹⁹ hạt</code>.</li>' +
        '<li><b>Liên hệ thực nghiệm sâu sắc:</b> Con số <code>3 × 10¹⁹ hạt</code> nghe khổng lồ (<code>30 tỉ tỉ</code> electron), nhưng trên thang hóa học chỉ bằng <code>50 μmol</code>: nếu cho dòng điện <code>0.48 A</code> này chạy nối tiếp qua bình điện phân dung dịch <code>CuSO₄</code> trong <code>10 giây</code>, lượng đồng bám vào catốt chỉ nặng <code>(2.5 × 10⁻⁵ mol) × 64 g/mol = 1.6 mg</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Cầu nối hằng số Faraday gắn kết trọn vẹn Điện học với Hóa lý và xác nhận chính xác đáp số <code>3</code> (<code>×10¹⁹ hạt</code>).</p>'
    },

    201: {
      tab: 'Cách 3: Đạo hàm liên kết tọa độ dây',
      title: 'Phương pháp vi phân bảo toàn chiều dài từng sợi dây (L₁, L₂) kết hợp phương trình cân bằng công suất tức thời P = F·v',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập trục tọa độ thẳng đứng từ trần nhà và lập phương trình bảo toàn chiều dài hai sợi dây):</b></p>' +
        '<ul>' +
        '<li>Chọn trục tọa độ <code>Oy</code> thẳng đứng hướng từ trần nhà cố định xuống dưới (gốc <code>y = 0</code> tại trần nhà ngang tâm ròng rọc cố định <code>R₃</code>). Gọi tọa độ tức thời của trục ròng rọc động <code>R₁</code> (treo kiện hàng <code>M</code>) là <code>y₁(t)</code>, của trục ròng rọc động <code>R₂</code> là <code>y₂(t)</code> và của đầu dây tay người kéo bên kia <code>R₃</code> là <code>y<sub>F</sub>(t)</code>.</li>' +
        '<li>Vì các sợi dây không dãn và các cung dây vắt qua vành ròng rọc có chiều dài không đổi (gom vào hằng số cộng), chiều dài hình học của từng sợi dây luôn bảo toàn tại mọi thời điểm <code>t</code>:</li>' +
        '<li>Sợi dây 1 (từ trần <code>0</code> xuống <code>R₁</code> dài <code>y₁</code>, rồi vòng lên móc dưới <code>R₂</code> dài <code>y₁ − y₂</code>): <code>L₁ = y₁ + (y₁ − y₂) + C₁ = 2y₁ − y₂ + C₁</code>.</li>' +
        '<li>Sợi dây 2 (từ trần <code>0</code> xuống <code>R₂</code> dài <code>y₂</code>, vòng lên <code>R₃</code> ở trần dài <code>y₂</code>, rồi xuống tay người kéo dài <code>y<sub>F</sub></code>): <code>L₂ = 2y₂ + y<sub>F</sub> + C₂</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Thiết lập hệ hai phương trình liên kết hình học <code>2y₁ − y₂ = const</code> và <code>2y₂ + y<sub>F</sub> = const</code>.</p>' +
        '<p><b>Bước 2 (Đạo hàm theo thời gian tìm tỉ số tốc độ tức thời của tải, các ròng rọc động và tay kéo):</b></p>' +
        '<p>Lấy vi phân (hoặc đạo hàm theo thời gian <code>t</code>) cả hai phương trình chiều dài dây (<code>dL₁/dt = 0</code>, <code>dL₂/dt = 0</code>). Khi kiện hàng <code>M</code> và ròng rọc <code>R₁</code> đi lên đều với tốc độ <code>v₁ = −dy₁/dt &gt; 0</code>:</p>' +
        '<div class="math-block">2 · ' + H.frac('dy₁', 'dt') + ' − ' + H.frac('dy₂', 'dt') + ' = 0 &nbsp;⇒&nbsp; v₂ = −' + H.frac('dy₂', 'dt') + ' = 2v₁ &nbsp;&nbsp;;&nbsp;&nbsp; 2 · ' + H.frac('dy₂', 'dt') + ' + ' + H.frac('dy<sub>F</sub>', 'dt') + ' = 0 &nbsp;⇒&nbsp; v<sub>F</sub> = ' + H.frac('dy<sub>F</sub>', 'dt') + ' = 2v₂ = 4v₁</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Trong khi tải <code>M</code> và <code>R₁</code> đi lên với tốc độ <code>v₁</code>, thì ròng rọc <code>R₂</code> đi lên gấp đôi (<code>v₂ = 2v₁</code>) và đầu dây tay kéo đi xuống gấp bốn (<code>v<sub>F</sub> = 4v₁</code>).</p>' +
        '<p><b>Bước 3 (Áp dụng định lý cân bằng công suất tức thời suy ra trực tiếp hiệu suất H):</b></p>' +
        '<p>Vì hệ chuyển động đều (động năng không đổi) và không có ma sát trục, công suất toàn phần của lực kéo tay <code>P<sub>tp</sub> = F · v<sub>F</sub></code> bằng đúng tổng công suất nâng trọng lực của kiện hàng <code>M</code> và hai ròng rọc động <code>R₁, R₂</code>:</p>' +
        '<div class="math-block">P<sub>tp</sub> = F · v<sub>F</sub> = M g v₁ + m₀ g v₁ + m₀ g v₂ = (M + m₀ + 2m₀) g v₁ = (M + 3m₀) g v₁</div>' +
        '<p>Lấy tỉ số giữa công suất có ích nâng kiện hàng <code>P<sub>ích</sub> = M g v₁</code> và công suất toàn phần <code>P<sub>tp</sub></code> (khử đồng thời <code>g</code>, <code>v₁</code> và độ cao <code>h = 1.5 m</code>):</p>' +
        '<div class="math-block">H = ' + H.frac('P<sub>ích</sub>', 'P<sub>tp</sub>') + ' = ' + H.frac('M', 'M + 3m₀') + ' = ' + H.frac('68', '68 + 3 × 4') + ' = ' + H.frac('68', '80') + ' = 0.85 = 85%</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Hiệu suất cơ học của hệ ròng rọc lũy thừa hai tầng bằng <code>85%</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng lực kéo tay từ phương trình công suất &amp; Mở rộng cho n tầng ròng rọc động):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán lực kéo:</b> Từ <code>F · (4v₁) = (M + 3m₀) g v₁ = 80 × 10 × v₁</code> rút ra ngay lực kéo tay <code>F = 800 ÷ 4 = 200 N</code>, công toàn phần nâng <code>h = 1.5 m</code> là <code>200 × (4 × 1.5) = 1200 J</code> và công có ích <code>680 × 1.5 = 1020 J</code> (<code>1020 ÷ 1200 = 85%</code>, khớp 100%).</li>' +
        '<li><b>Công thức tổng quát Olympiad:</b> Với hệ lũy thừa gồm <code>n</code> ròng rọc động giống hệt nhau (<code>m₀</code>), tốc độ đi lên của ròng rọc thứ <code>k</code> là <code>v<sub>k</sub> = 2<sup>k−1</sup> v₁</code>; do tổng cấp số nhân <code>1 + 2 + ··· + 2<sup>n−1</sup> = 2ⁿ − 1</code>, hiệu suất luôn có dạng đóng tuyệt đẹp <code>H = M ÷ [M + (2ⁿ − 1)m₀]</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phép đạo hàm liên kết dây kết hợp cân bằng công suất mở khóa bài toán ròng rọc nhiều tầng tổng quát và chốt chính xác đáp số <code>85%</code>.</p>'
    },

    202: {
      tab: 'Cách 3: Hàm trạng thái Enthalpy chuẩn 0 °C',
      title: 'Phương pháp bảo toàn tổng Enthalpy hệ cô lập H_hệ quy chiếu về trạng thái gốc nước lỏng ở 0 °C',
      bodyHtml:
        '<p><b>Bước 1 (Định nghĩa hàm trạng thái Enthalpy riêng quy chiếu về gốc chuẩn "nước lỏng ở 0 °C"):</b></p>' +
        '<ul>' +
        '<li>Trong Nhiệt động lực học, thay vì viết nhiều phương trình tỏa – thu rời rạc và thử từng kịch bản, ta gắn cho mỗi gam <code>H₂O</code> ở áp suất không đổi một <b>hàm trạng thái Enthalpy (hàm nhiệt)</b> duy nhất quy chiếu về trạng thái gốc <code>h = 0 J/g</code> là <b>nước hoàn toàn ở thể lỏng tại 0 °C</b> (với <code>c₁ = 4.2 J/(g·K)</code>, <code>c₂ = 2.1 J/(g·K)</code>, <code>λ = 336 J/g</code>).</li>' +
        '<li>Nước lỏng ở nhiệt độ <code>t ≥ 0 °C</code> mang enthalpy dương: <code>h<sub>lỏng</sub>(t) = +c₁ · t</code> (<code>J/g</code>).</li>' +
        '<li>Nước đá rắn ở <code>0 °C</code> thiếu hụt đúng ẩn nhiệt nóng chảy nên mang enthalpy âm <code>−λ = −336 J/g</code>; còn nước đá lạnh ở <code>t ≤ 0 °C</code> có enthalpy âm sâu hơn: <code>h<sub>đá</sub>(t) = −(λ + c₂ · |t|)</code> (<code>J/g</code>).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Mọi pha rắn và lỏng của <code>H₂O</code> đều được biểu diễn trên cùng một trục số Enthalpy liên tục lấy nước lỏng <code>0 °C</code> làm điểm không (<code>H = 0</code>).</p>' +
        '<p><b>Bước 2 (Tính tổng Enthalpy bất biến H<sub>tổng</sub> của toàn hệ cô lập ngay tại trạng thái đầu):</b></p>' +
        '<p>Cộng đại số phần enthalpy dương của <code>m₁ = 400 g</code> nước ấm ở <code>t₁ = +25 °C</code> với phần enthalpy âm ("nợ nhiệt") của <code>m₂ = 200 g</code> nước đá lạnh ở <code>t₂ = −16 °C</code>:</p>' +
        '<div class="math-block">H₁ = +m₁ · c₁ · t₁ = +400 × 4.2 × 25 = +42000 J</div>' +
        '<div class="math-block">H₂ = −m₂ · (λ + c₂ · |t₂|) = −200 × (336 + 2.1 × 16) = −200 × 369.6 = −73920 J</div>' +
        '<div class="math-block">H<sub>tổng</sub> = H₁ + H₂ = +42000 − 73920 = −31920 J &nbsp;(bảo toàn tuyệt đối trong bình cách nhiệt)</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Toàn hệ <code>M = m₁ + m₂ = 600 g</code> nước và đá có tổng Enthalpy bất biến <code>H<sub>tổng</sub> = −31920 J</code>.</p>' +
        '<p><b>Bước 3 (Định vị miền hai pha trên trục Enthalpy và tính trực tiếp khối lượng nước lỏng cuối cùng):</b></p>' +
        '<p>Trên trục Enthalpy của hệ <code>M = 600 g</code>: nếu toàn bộ hệ là nước lỏng ở <code>0 °C</code> thì <code>H = 0 J</code>; nếu riêng <code>200 g</code> đá ban đầu vừa ấm lên <code>0 °C</code> mà chưa tan giọt nào thì <code>H = −200 × 336 = −67200 J</code> (còn nếu cả <code>600 g</code> đều đông đặc ở <code>0 °C</code> thì <code>H = −600 × 336 = −201600 J</code>). Vì <code>−67200 J &lt; H<sub>tổng</sub> = −31920 J &lt; 0 J</code>, hệ chắc chắn cân bằng ở <code>0 °C</code> gồm hai pha rắn – lỏng! Tại <code>0 °C</code>, toàn bộ nước lỏng có <code>H = 0</code>, nên toàn bộ lượng enthalpy âm <code>−31920 J</code> nằm trọn trong khối nước đá chưa tan <code>m<sub>đá còn</sub></code>:</p>' +
        '<div class="math-block">H<sub>tổng</sub> = −m<sub>đá còn</sub> · λ &nbsp;⇒&nbsp; m<sub>đá còn</sub> = ' + H.frac('|H<sub>tổng</sub>|', 'λ') + ' = ' + H.frac('31920 J', '336 J/g') + ' = 95 g</div>' +
        '<div class="math-block">m<sub>lỏng</sub> = M − m<sub>đá còn</sub> = (400 + 200) − 95 = 600 − 95 = 505 g</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Khi cân bằng nhiệt ở <code>0 °C</code>, còn lại <code>95 g</code> đá rắn và tổng khối lượng nước ở thể lỏng là <code>505 g</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng phần đá đã tan &amp; Ưu thế giải bài toán trộn N khối nhiều pha):</b></p>' +
        '<ul>' +
        '<li><b>Đối chiếu khối lượng tan:</b> Lượng nước đá đã nóng chảy thành nước là <code>200 − 95 = 105 g</code>, gộp với <code>400 g</code> nước ban đầu cho đúng <code>400 + 105 = 505 g</code> (kiểm tra nhiệt thu: <code>200 × 33.6 + 105 × 336 = 6720 + 35280 = 42000 J</code>, khớp 100%).</li>' +
        '<li><b>Ưu thế vượt trội trong đề thi HSG:</b> Với bài toán trộn đồng thời <code>5</code> mẫu gồm cả hơi nước <code>100 °C</code> (<code>h = +420 + 2260 = +2680 J/g</code>), nước ấm và nhiều viên đá khác nhiệt độ, phương pháp cộng hàm trạng thái <code>H<sub>tổng</sub> = ∑ H<sub>i</sub></code> chỉ cần một dòng tính tổng duy nhất để định vị ngay pha cân bằng!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phương pháp biến trạng thái Enthalpy chuẩn <code>0 °C</code> xác nhận gọn gàng và chính xác đáp số <code>505 g</code>.</p>'
    },

    203: {
      tab: 'Cách 3: Nguồn tương đương Thévenin – Norton',
      title: 'Phương pháp định lý mạng hai cực Thévenin – Norton nhìn từ cặp chốt M, N và dòng điện ngắn mạch Norton',
      bodyHtml:
        '<p><b>Bước 1 (Tháo tạm ampe kế để tìm hiệu điện thế hở mạch Thévenin E<sub>Th</sub> giữa hai nút M và N):</b></p>' +
        '<ul>' +
        '<li>Thay vì chập nút ngay từ đầu, ta áp dụng <b>Định lý Thévenin – Norton</b> của lý thuyết mạch điện tuyến tính: tạm thời tháo ampe kế ra khỏi hai nút <code>M, N</code> và coi toàn bộ cầu điện trở cấp bởi nguồn <code>U<sub>AB</sub> = 60 V</code> là một nguồn tương đương hai cực nhìn từ cặp chốt <code>(M, N)</code>.</li>' +
        '<li>Chọn mốc điện thế <code>V<sub>B</sub> = 0 V</code> (suy ra <code>V<sub>A</sub> = +60 V</code>). Khi đoạn <code>MN</code> để hở, nhánh trên <code>(R₁ nt R₂)</code> và nhánh dưới <code>(R₃ nt R₄)</code> là hai mạch phân áp độc lập:</li>' +
        '</ul>' +
        '<div class="math-block">V<sub>M0</sub> = U<sub>AB</sub> · ' + H.frac('R₂', 'R₁ + R₂') + ' = 60 × ' + H.frac('12', '3 + 12') + ' = 48 V &nbsp;&nbsp;;&nbsp;&nbsp; V<sub>N0</sub> = U<sub>AB</sub> · ' + H.frac('R₄', 'R₃ + R₄') + ' = 60 × ' + H.frac('4', '6 + 4') + ' = 24 V</div>' +
        '<div class="math-block">E<sub>Th</sub> = V<sub>M0</sub> − V<sub>N0</sub> = 48 − 24 = +24 V</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Suất điện động hở mạch Thévenin nhìn từ <code>M, N</code> là <code>E<sub>Th</sub> = 24 V</code> (cực dương tại <code>M</code>, chứng tỏ dòng điện qua ampe kế chắc chắn chảy từ <code>M</code> sang <code>N</code>).</p>' +
        '<p><b>Bước 2 (Tính điện trở trong tương đương Thévenin R<sub>Th</sub> nhìn từ hai chốt M và N):</b></p>' +
        '<p>Triệt tiêu nguồn áp độc lập <code>U<sub>AB</sub></code> bằng cách nối tắt hai cực nguồn (<code>A ≡ B</code>). Khi hai nút <code>A</code> và <code>B</code> chập làm một nút chung, đi từ chốt <code>M</code> tới chốt <code>N</code> dòng điện đi qua cụm song song <code>(R₁ ∥ R₂)</code> nối tiếp với cụm song song <code>(R₃ ∥ R₄)</code>:</p>' +
        '<div class="math-block">R<sub>Th</sub> = ' + H.frac('R₁ · R₂', 'R₁ + R₂') + ' + ' + H.frac('R₃ · R₄', 'R₃ + R₄') + ' = ' + H.frac('3 × 12', '3 + 12') + ' + ' + H.frac('6 × 4', '6 + 4') + ' = 2.4 + 2.4 = 4.8 Ω</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Toàn bộ mạch cầu phức tạp nhìn từ hai đầu ampe kế tương đương hoàn toàn với một nguồn đơn duy nhất có <code>E<sub>Th</sub> = 24 V</code> và <code>R<sub>Th</sub> = 4.8 Ω</code>.</p>' +
        '<p><b>Bước 3 (Mắc lại ampe kế lý tưởng R<sub>A</sub> = 0 Ω để đọc dòng điện ngắn mạch Norton I<sub>A</sub>):</b></p>' +
        '<p>Khi mắc ampe kế có điện trở nội <code>R<sub>A</sub></code> vào hai cực <code>M, N</code>, định luật Ohm cho toàn mạch tương đương cho <code>I<sub>A</sub> = E<sub>Th</sub> ÷ (R<sub>Th</sub> + R<sub>A</sub>)</code>. Vì ampe kế lý tưởng có <code>R<sub>A</sub> = 0 Ω</code>, số chỉ của nó chính là <b>dòng điện ngắn mạch Norton</b> <code>I<sub>N</sub></code>:</p>' +
        '<div class="math-block">I<sub>A</sub> = I<sub>N</sub> = ' + H.frac('E<sub>Th</sub>', 'R<sub>Th</sub> + 0') + ' = ' + H.frac('24 V', '4.8 Ω') + ' = ' + H.frac('240', '48') + ' = 5 A</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Ampe kế lý tưởng chỉ chính xác cường độ dòng điện <code>I<sub>A</sub> = 5 A</code> (chiều từ <code>M</code> sang <code>N</code>).</p>' +
        '<p><b>Bước 4 (Kiểm chứng chéo qua dòng ngắn mạch từng nhánh &amp; Uy lực với ampe kế thực):</b></p>' +
        '<ul>' +
        '<li><b>Đối chiếu dòng nút:</b> Khi nối ngắn mạch <code>M ≡ N</code>, điện thế chung của nút chập theo công thức Norton – Millman là <code>V<sub>MN</sub> = [(48 ÷ 2.4) + (24 ÷ 2.4)] ÷ [(1 ÷ 2.4) + (1 ÷ 2.4)] = 36 V</code>; dòng từ <code>A</code> vào <code>M</code> là <code>(60 − 36) ÷ 3 = 8 A</code>, dòng từ <code>M</code> ra <code>B</code> là <code>36 ÷ 12 = 3 A</code>, hiệu dòng rẽ qua ampe kế là <code>8 − 3 = 5 A</code> (khớp tuyệt đối).</li>' +
        '<li><b>Đặc quyền vượt trội của Cách 3:</b> Nếu đề thi nâng cấp thay ampe kế lý tưởng bằng ampe kế thực có <code>R<sub>A</sub> = 1.2 Ω</code> (lúc này <code>V<sub>M</sub> ≠ V<sub>N</sub></code> nên Cách 1 chập nút hoàn toàn phá sản!), nguồn Thévenin <code>(24 V; 4.8 Ω)</code> vẫn cho đáp số tức thì trong 1 phép chia: <code>I<sub>A</sub> = 24 ÷ (4.8 + 1.2) = 4.0 A</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Định lý nguồn tương đương Thévenin – Norton giải quyết triệt để bài toán cầu bất đối xứng và khẳng định đáp số <code>5 A</code>.</p>'
    },

    204: {
      tab: 'Cách 3: Đường tròn véc-tơ chiết suất Snell',
      title: 'Phương pháp bất biến thành phần ngang của véc-tơ chiết suất Hamilton trên đường tròn Snell – Descartes',
      bodyHtml:
        '<p><b>Bước 1 (Biểu diễn tia sáng bằng véc-tơ chiết suất quang học Hamilton trong mặt phẳng tọa độ Oxz):</b></p>' +
        '<ul>' +
        '<li>Trong Quang hình học giải tích Hamilton – Descartes (tương ứng vật lí với sự bảo toàn động lượng photon), mỗi tia sáng truyền trong môi trường chiết suất <code>n</code> được đặc trưng bởi một <b>véc-tơ chiết suất</b> ' + H.vec('p') + ' hướng dọc theo phương tia sáng và có độ dài bằng đúng chiết suất của môi trường đó: trong bản thủy tinh <code>|' + H.vec('p') + '| = n = 5/3</code>, còn ngoài không khí <code>|' + H.vec('p’') + '| = n₀ = 1</code>.</li>' +
        '<li>Chọn trục <code>Oz</code> thẳng đứng hướng từ nguồn <code>S</code> lên tâm đĩa <code>O</code> (bề dày <code>h = 24 cm</code>) và trục <code>Ox</code> nằm ngang dọc mặt trên bản thủy tinh từ <code>O</code> ra mép đĩa (<code>x = r ≥ 0</code>). Mọi tia sáng xuất phát từ <code>S</code> truyền trong thủy tinh đều có hai thành phần <code>(p<sub>x</sub>, p<sub>z</sub>)</code> nằm trên đường tròn chiết suất bán kính <code>n = 5/3</code>:</li>' +
        '</ul>' +
        '<div class="math-block">p<sub>x</sub>² + p<sub>z</sub>² = n² = (' + H.frac('5', '3') + ')² = ' + H.frac('25', '9') + ' &nbsp;&nbsp;và do ' + H.vec('p') + ' song song tia sáng:&nbsp;&nbsp; ' + H.frac('r', 'h') + ' = ' + H.frac('p<sub>x</sub>', 'p<sub>z</sub>') + '</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Tỉ số mở hình học <code>r ÷ h</code> của tia sáng tới mặt trên bằng chính tỉ số hai thành phần <code>p<sub>x</sub> ÷ p<sub>z</sub></code> trên đường tròn bán kính <code>n = 5/3</code>.</p>' +
        '<p><b>Bước 2 (Áp dụng bất biến tịnh tiến ngang p’ₓ = pₓ để xác định miền tia ló thoát ra không khí):</b></p>' +
        '<p>Vì mặt phân cách phẳng nằm ngang bất biến theo trục <code>Ox</code>, thành phần tiếp tuyến ngang của véc-tơ chiết suất được bảo toàn nguyên vẹn khi khúc xạ sang không khí: <code>p’<sub>x</sub> = p<sub>x</sub></code> (đây chính là dạng véc-tơ không góc của định luật Snell <code>n sin i = n₀ sin r</code>). Để tia khúc xạ tồn tại thực ngoài không khí, véc-tơ ' + H.vec('p’') + ' phải nằm trên đường tròn bán kính <code>n₀ = 1</code>, tức thành phần đứng ngoài không khí <code>p’<sub>z</sub> = √(n₀² − p<sub>x</sub>²) = √(1 − p<sub>x</sub>²)</code> phải là số thực không âm:</p>' +
        '<div class="math-block">1 − p<sub>x</sub>² ≥ 0 &nbsp;&nbsp;⇔&nbsp;&nbsp; 0 ≤ p<sub>x</sub> ≤ 1 &nbsp;&nbsp;(ngưỡng giới hạn thoát tia: p<sub>x,max</sub> = n₀ = 1)</div>' +
        '<p>Mọi tia ngoài mép này có <code>p<sub>x</sub> &gt; 1</code> làm <code>p’<sub>z</sub></code> trở thành thuần ảo (sóng mặt tắt dần, bị phản xạ toàn phần 100% trở lại thủy tinh).</p>' +
        '<p>✅ <b>Chốt Bước 2:</b> Đĩa chắn sáng chỉ cần che kín hình tròn chứa các tia có thành phần chiết suất ngang từ <code>0</code> đến cực đại <code>p<sub>x,max</sub> = 1</code>.</p>' +
        '<p><b>Bước 3 (Tìm thành phần đứng p<sub>z,min</sub> trên đường tròn thủy tinh và suy ra ngay R<sub>min</sub>):</b></p>' +
        '<p>Thay giá trị biên <code>p<sub>x,max</sub> = 1</code> vào phương trình đường tròn chiết suất của thủy tinh để tìm thành phần đứng <code>p<sub>z,min</sub></code> rồi dùng tỉ số đồng dạng véc-tơ:</p>' +
        '<div class="math-block">p<sub>z,min</sub> = √(n² − p<sub>x,max</sub>²) = √(' + H.frac('25', '9') + ' − 1) = √(' + H.frac('16', '9') + ') = ' + H.frac('4', '3') + '</div>' +
        '<div class="math-block">' + H.frac('R<sub>min</sub>', 'h') + ' = ' + H.frac('p<sub>x,max</sub>', 'p<sub>z,min</sub>') + ' = ' + H.frac('1', '4/3') + ' = ' + H.frac('3', '4') + ' &nbsp;&nbsp;⇒&nbsp;&nbsp; R<sub>min</sub> = ' + H.frac('3', '4') + ' × 24 cm = 18 cm</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Bán kính nhỏ nhất của đĩa tròn chắn sáng dán trên mặt bản thủy tinh là <code>R<sub>min</sub> = 18 cm</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng độ dài véc-tơ tia tới hạn &amp; Khả năng xuyên qua hệ đa lớp song song):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán hình học:</b> Khoảng cách từ nguồn <code>S</code> tới mép đĩa là <code>SM = √(18² + 24²) = 30 cm</code>; véc-tơ chiết suất dọc tia giới hạn là <code>' + H.vec('p') + ' = (5/3) × (18/30; 24/30) = (1; 4/3)</code> có chuẩn <code>√(1² + (4/3)²) = 5/3 = n</code> và <code>sin i<sub>gh</sub> = 18 ÷ 30 = 3/5 = 1 ÷ n</code> (khớp tuyệt đối).</li>' +
        '<li><b>Sức mạnh Olympiad của bất biến pₓ:</b> Nếu mặt trên bản thủy tinh bị ướt một lớp nước mỏng phẳng (<code>n<sub>nước</sub> = 4/3</code>) trước khi tiếp xúc không khí, bất biến <code>p<sub>x,tt</sub> = p<sub>x,nước</sub> = p<sub>x,kk</sub></code> cho thấy ngay điều kiện ló ra không khí vẫn là <code>p<sub>x</sub> ≤ 1</code> (góc giới hạn trong thủy tinh vẫn tương ứng <code>p<sub>x,max</sub> = 1</code>)!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phương pháp đường tròn véc-tơ chiết suất Hamilton hoàn toàn không cần bảng hàm lượng giác và khóa chính xác đáp số <code>18 cm</code>.</p>'
    },

    205: {
      tab: 'Cách 3: Biến thiên từ thông & Công ảo',
      title: 'Phương pháp công ảo điện từ của khung dòng điện không đổi (δA_từ = I·δΦ) không cần dùng quy tắc bàn tay trái',
      bodyHtml:
        '<p><b>Bước 1 (Khép kín mạch dòng điện qua hai dây treo và định hướng từ thông dương bằng quy tắc nắm tay phải):</b></p>' +
        '<ul>' +
        '<li>Hai sợi dây dẫn treo thẳng đứng cùng với thanh đồng nằm ngang (dài <code>ℓ = 40 cm = 0.40 m</code>, khối lượng <code>m = 48 g = 0.048 kg</code>) và nguồn cấp phía trên hợp thành một <b>khung mạch điện kín phẳng</b>. Vì dòng điện <code>I = 1.2 A</code> qua thanh đồng ở cạnh đáy có chiều từ phải sang trái, dòng điện chạy quanh khung dây treo theo chiều <b>thuận kim đồng hồ</b>.</li>' +
        '<li>Dùng duy nhất quy tắc nắm bàn tay phải cho dòng điện kín: nắm các ngón tay theo chiều kim đồng hồ của dòng <code>I</code> thì ngón cái (véc-tơ pháp tuyến dương ' + H.vec('n') + ' của mặt khung) hướng từ ngoài vào trong mặt phẳng hình vẽ (<code>⊗</code>), tức <b>cùng chiều</b> với từ trường đều ' + H.vec('B') + ' (<code>⊗</code>, <code>B = 0.50 T</code>). Do đó từ thông gửi qua khung mạch mang giá trị dương <code>Φ = +B · S</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Khung mạch dây treo nhận từ thông dương <code>Φ = +B · S &gt; 0</code> mà không cần dùng tới quy tắc bàn tay trái dễ nhầm lẫn.</p>' +
        '<p><b>Bước 2 (Tính độ biến thiên từ thông δΦ và công ảo của lực từ δA<sub>từ</sub> = I · δΦ khi dịch ảo thanh xuống δy):</b></p>' +
        '<p>Từ vị trí cân bằng ngang, cho thanh đồng thực hiện độ dịch chuyển ảo vô cùng nhỏ <code>δy &gt; 0</code> thẳng đứng xuống dưới. Khi thanh hạ xuống <code>δy</code>, khung dây treo mở rộng diện tích thêm một dải chữ nhật <code>δS = +ℓ · δy</code>, làm từ thông gửi qua khung tăng thêm <code>δΦ = +B · ℓ · δy</code>. Theo nguyên lý công điện từ với cường độ dòng điện được giữ không đổi (<code>I = const</code>), công ảo do lực từ thực hiện lên thanh dẫn là:</p>' +
        '<div class="math-block">δA<sub>từ</sub> = I · δΦ = +B · I · ℓ · δy &gt; 0 &nbsp;&nbsp;(khi δy &gt; 0 hướng xuống)</div>' +
        '<p>Vì công ảo <code>δA<sub>từ</sub> &gt; 0</code> khi dịch xuống (khung dây mang dòng điện luôn có xu hướng tự dãn rộng diện tích để cực đại hóa từ thông cùng chiều!), lực từ bắt buộc hướng thẳng đứng xuống dưới cùng chiều với trọng lực <code>m g</code>.</p>' +
        '<p>✅ <b>Chốt Bước 2:</b> Định lý công từ thông <code>δA<sub>từ</sub> = I · δΦ</code> tự động chỉ ra cả độ lớn <code>B I ℓ</code> lẫn chiều hướng xuống của lực từ.</p>' +
        '<p><b>Bước 3 (Thiết lập phương trình cân bằng công ảo toàn hệ và tính tổng lực căng hai dây F<sub>căng</sub>):</b></p>' +
        '<p>Trong dịch chuyển ảo <code>δy &gt; 0</code> hướng xuống, trọng lực sinh công ảo <code>+m g · δy</code>, lực từ sinh công ảo <code>+B I ℓ · δy</code>, còn tổng lực căng hai dây treo <code>F<sub>căng</sub></code> hướng thẳng đứng lên trên sinh công ảo âm <code>−F<sub>căng</sub> · δy</code>. Điều kiện cân bằng tĩnh <code>δA<sub>tổng</sub> = 0</code> cho:</p>' +
        '<div class="math-block">(m g + B I ℓ − F<sub>căng</sub>) · δy = 0 &nbsp;&nbsp;⇒&nbsp;&nbsp; F<sub>căng</sub> = m g + ' + H.frac('δA<sub>từ</sub>', 'δy') + ' = m g + I · ' + H.frac('δΦ', 'δy') + ' = m g + B I ℓ</div>' +
        '<div class="math-block">F<sub>căng</sub> = (0.048 × 10) + (0.50 × 1.2 × 0.40) = 0.48 + 0.24 = 0.72 N = 720 mN</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Tổng độ lớn lực căng của cả hai sợi dây treo tác dụng lên thanh đồng bằng <code>720 mN</code> (mỗi dây chịu <code>360 mN</code>).</p>' +
        '<p><b>Bước 4 (Kiểm chứng quy luật đạo hàm thế năng cơ–từ &amp; Trường hợp đảo chiều dòng điện):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán thế năng hiệu dụng:</b> Với hàm thế năng hệ cơ–từ tại dòng không đổi <code>U<sub>eff</sub>(y) = −m g y − I Φ(y)</code> (trục <code>Oy</code> hướng xuống), lực suy rộng hướng xuống là <code>−∂U<sub>eff</sub>/∂y = m g + I (∂Φ/∂y) = 480 mN + 240 mN = 720 mN</code> (khớp 100%).</li>' +
        '<li><b>Dự đoán tức thì khi đảo dòng:</b> Nếu đảo chiều dòng điện qua thanh từ trái sang phải (ngược kim đồng hồ ⇒ ' + H.vec('n') + ' hướng ra <code>⊙</code> ngược chiều ' + H.vec('B') + ' nên <code>Φ = −B · S</code>), khi hạ thanh <code>δΦ = −B ℓ δy &lt; 0</code> làm khung muốn thu hẹp diện tích, cho ngay <code>F<sub>căng</sub> = 480 − 240 = 240 mN</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Nguyên lý công ảo từ thông <code>δA<sub>từ</sub> = I · δΦ</code> thống nhất cơ học với điện từ học và khóa chính xác đáp số <code>720 mN</code>.</p>'
    },

    206: {
      tab: 'Cách 3: Cân bằng công suất nhiệt Joule',
      title: 'Phương pháp kiểm toán cân bằng công suất tiêu tán toàn nhánh (P_nhánh = Pₓ + P_A) độc lập dòng rò qua vôn kế',
      bodyHtml:
        '<p><b>Bước 1 (Cô lập biên năng lượng của nhánh đo trong {Rₓ nối tiếp Ampe kế} và tính tổng công suất cấp vào nhánh):</b></p>' +
        '<ul>' +
        '<li>Trong sơ đồ <b>ampe kế mắc trong</b>, dù vôn kế thực có điện trở nội <code>R<sub>V</sub></code> hữu hạn chưa biết làm phát sinh một dòng điện rò <code>I<sub>V</sub> = U<sub>V</sub> ÷ R<sub>V</sub></code> ở nhánh ngoài, nhưng hai đầu của toàn bộ nhánh nối tiếp bên trong <code>{R<sub>x</sub> + Ampe kế}</code> vẫn được đặt trực tiếp dưới hiệu điện thế thật <code>U<sub>V</sub> = 18.0 V</code> và có chung một cường độ dòng điện duy nhất <code>I<sub>A</sub> = 15.0 mA = 0.015 A</code>.</li>' +
        '<li>Do đó, nếu vẽ một mặt kín năng lượng bao quanh riêng nhánh trong <code>{R<sub>x</sub> + Ampe kế}</code>, công suất điện tổng cộng <code>P<sub>nhánh</sub></code> nạp vào nhánh này hoàn toàn độc lập với dòng rò qua vôn kế và bằng chính tích hai số chỉ đo được:</li>' +
        '</ul>' +
        '<div class="math-block">P<sub>nhánh</sub> = U<sub>V</sub> × I<sub>A</sub> = 18.0 V × 0.015 A = 0.270 W &nbsp;(tức 270 mW)</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Nhánh nối tiếp bên trong tiêu thụ tổng công suất điện chính xác bằng <code>P<sub>nhánh</sub> = 0.270 W</code> (<code>270 mW</code>).</p>' +
        '<p><b>Bước 2 (Tính công suất hao phí nhiệt Joule–Lenz ký sinh trên cuộn dây điện trở nội của ampe kế):</b></p>' +
        '<p>Vì toàn bộ dòng điện đo <code>I<sub>A</sub> = 0.015 A</code> chạy xuyên qua cuộn dây khung quay của ampe kế có điện trở nội <code>R<sub>A</sub> = 40 Ω</code>, phần công suất điện chuyển hóa thành nhiệt lượng ký sinh ngay bên trong ampe kế theo định luật Joule–Lenz là:</p>' +
        '<div class="math-block">P<sub>A</sub> = I<sub>A</sub>² × R<sub>A</sub> = (0.015 A)² × 40 Ω = 0.000225 × 40 = 0.009 W &nbsp;(tức 9.0 mW)</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Ampe kế tự tiêu tán mất một phần công suất ký sinh <code>P<sub>A</sub> = 0.009 W</code> (<code>9.0 mW</code>, chiếm đúng <code>1/30</code> công suất nhánh).</p>' +
        '<p><b>Bước 3 (Bảo toàn năng lượng tìm công suất thực Pₓ và trích xuất giá trị thật của điện trở Rₓ):</b></p>' +
        '<p>Theo định luật bảo toàn năng lượng cho đoạn mạch thuần trở không chứa nguồn, công suất tỏa nhiệt thực tế trên điện trở mẫu <code>R<sub>x</sub></code> bằng hiệu <code>P<sub>x</sub> = P<sub>nhánh</sub> − P<sub>A</sub></code>; chia công suất thực <code>P<sub>x</sub></code> cho bình phương dòng điện <code>I<sub>A</sub>²</code> ta thu được giá trị thật <code>R<sub>x</sub></code>:</p>' +
        '<div class="math-block">P<sub>x</sub> = P<sub>nhánh</sub> − P<sub>A</sub> = 0.270 − 0.009 = 0.261 W &nbsp;(261 mW)</div>' +
        '<div class="math-block">R<sub>x</sub> = ' + H.frac('P<sub>x</sub>', 'I<sub>A</sub>²') + ' = ' + H.frac('0.261 W', '(0.015 A)²') + ' = ' + H.frac('0.261', '0.000225') + ' = ' + H.frac('261000', '225') + ' = 1160 Ω</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Giá trị thật của điện trở mẫu sau khi khử hoàn toàn công suất hao phí trên ampe kế là <code>R<sub>x</sub> = 1160 Ω</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng tỉ phần sai số công suất &amp; Căn cứ năng lượng để chọn sơ đồ đo điện trở lớn):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán năng lượng:</b> Tổng công suất tỏa nhiệt <code>I<sub>A</sub>² R<sub>x</sub> + I<sub>A</sub>² R<sub>A</sub> = 0.000225 × 1160 + 0.000225 × 40 = 0.261 + 0.009 = 0.270 W = U<sub>V</sub> I<sub>A</sub></code> (khớp tuyệt đối 100%).</li>' +
        '<li><b>Tư duy thực nghiệm Olympiad:</b> Nếu học sinh quên trừ công suất <code>P<sub>A</sub></code> mà tính thô <code>R<sub>đo</sub> = P<sub>nhánh</sub> ÷ I<sub>A</sub>² = 0.270 ÷ 0.000225 = 1200 Ω</code> thì mắc sai số hệ thống dương <code>+40 Ω</code> (<code>+3.45%</code>). Nhờ biết rõ <code>R<sub>A</sub> = 40 Ω</code> trong sơ đồ mắc trong, phần công suất ký sinh <code>P<sub>A</sub></code> được khấu trừ sạch 100% mà không hề cần biết giá trị <code>R<sub>V</sub></code> của vôn kế!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Phương pháp kiểm toán công suất nhiệt Joule–Lenz xác nhận rành mạch và chính xác đáp số <code>1160 Ω</code>.</p>'
    },

    207: {
      tab: 'Cách 3: Tổng ngoại lực lên hai mặt đáy',
      title: 'Phương pháp cân bằng ngoại lực thẳng đứng toàn hệ chất lỏng và độ tăng áp suất đáy chung Δp_đáy = mg/(S₁ + S₂)',
      bodyHtml:
        '<p><b>Bước 1 (Cô lập toàn bộ khối chất lỏng nước + dầu trong hai bình hình trụ thành thẳng đứng làm một hệ):</b></p>' +
        '<ul>' +
        '<li>Thay vì xét mặt phân cách dầu – nước ở từng nhánh riêng lẻ, ta xét <b>phương trình cân bằng ngoại lực theo phương thẳng đứng</b> của toàn bộ khối chất lỏng (gồm toàn bộ nước ban đầu cộng với <code>m = 240 g</code> dầu hỏa rót thêm) nằm trong hệ hai bình thông đáy (bỏ qua thể tích ống nối ngang rất mảnh ở đáy và khử áp suất khí quyển <code>p₀</code> đè đều lên hai mặt thoáng).</li>' +
        '<li>Điểm mấu chốt hình học: vì cả hai bình đều là <b>hình trụ thẳng đứng</b> và chất lỏng đứng yên không có lực ma sát tĩnh với thành bình, mọi phản lực của thành bên tác dụng lên khối chất lỏng đều hoàn toàn <b>nằm ngang</b> — không gánh đỡ hay nén thêm bất kỳ lực thẳng đứng nào!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Toàn bộ trọng lượng tăng thêm <code>ΔP = m · g</code> của lượng dầu rót vào bắt buộc phải do tổng áp lực hướng lên của hai mặt đáy phẳng <code>S₁</code> và <code>S₂</code> nâng đỡ trọn vẹn.</p>' +
        '<p><b>Bước 2 (Chứng minh độ tăng áp suất thủy tĩnh tại đáy chung Δp<sub>đáy</sub> trải đều trên tổng tiết diện S₁ + S₂):</b></p>' +
        '<p>Vì đề bài cho khi cân bằng mới nước vẫn còn ở phần dưới của cả hai nhánh (dầu nổi phía trên ở nhánh lớn, không chạm đáy), lớp chất lỏng tiếp xúc trực tiếp với cả hai mặt đáy <code>S₁</code> và <code>S₂</code> đều là cùng một khối nước liên thông trên cùng mặt phẳng đáy ngang. Theo định luật thủy tĩnh, áp suất dư tại hai mặt đáy luôn bằng nhau (<code>p<sub>đáy,1</sub> = p<sub>đáy,2</sub> = p<sub>đáy</sub></code>), nên độ tăng tổng phản lực đáy <code>(S₁ + S₂) · Δp<sub>đáy</sub></code> bằng đúng trọng lượng dầu <code>m · g</code>:</p>' +
        '<div class="math-block">(S₁ + S₂) · Δp<sub>đáy</sub> = m · g &nbsp;&nbsp;⇒&nbsp;&nbsp; Δp<sub>đáy</sub> = ' + H.frac('m · g', 'S₁ + S₂') + ' &nbsp;&nbsp;(độc lập hoàn toàn với D<sub>d</sub>!)</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Áp suất nước tại mặt đáy chung của hệ tăng thêm một lượng chính xác <code>Δp<sub>đáy</sub> = m g ÷ (S₁ + S₂)</code> không phụ thuộc khối lượng riêng của dầu.</p>' +
        '<p><b>Bước 3 (Suy ra trực tiếp độ dâng mực nước x ở nhánh nhỏ S₂ từ độ tăng áp suất đáy Δp<sub>đáy</sub>):</b></p>' +
        '<p>Riêng tại nhánh nhỏ <code>S₂</code> chỉ chứa thuần một cột nước nguyên chất (<code>D<sub>n</sub> = 1.00 g/cm³</code>) từ đáy tới mặt thoáng, độ tăng áp suất ở đáy nhánh nhỏ bằng <code>Δp<sub>đáy</sub> = D<sub>n</sub> · g · x</code> (với <code>x</code> là độ dâng cao thêm của mặt nước nhánh nhỏ). Cho hai biểu thức của <code>Δp<sub>đáy</sub></code> bằng nhau và khử <code>g</code>:</p>' +
        '<div class="math-block">D<sub>n</sub> · g · x = ' + H.frac('m · g', 'S₁ + S₂') + ' &nbsp;&nbsp;⇒&nbsp;&nbsp; x = ' + H.frac('m', 'D<sub>n</sub> · (S₁ + S₂)') + ' = ' + H.frac('240 g', '1.00 g/cm³ × (30 + 10) cm²') + ' = ' + H.frac('240', '40') + ' = 6.0 cm = 6 cm</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Mực nước ở nhánh nhỏ <code>S₂</code> dâng cao thêm đúng <code>6 cm</code> so với vị trí cân bằng ban đầu.</p>' +
        '<p><b>Bước 4 (Kiểm chứng điều kiện biên không tràn dầu &amp; Giới hạn nghịch lý thủy tĩnh khi vách nghiêng):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán cột chất lỏng nhánh lớn:</b> Cột dầu ở nhánh <code>S₁</code> cao <code>h<sub>d</sub> = 240 ÷ (0.80 × 30) = 10.0 cm</code> (tương đương <code>8.0 cm</code> nước); mực nước nhánh <code>S₁</code> hạ xuống <code>y = (10 ÷ 30) × 6.0 = 2.0 cm</code> nên tổng áp suất ở đáy nhánh <code>S₁</code> tăng ròng <code>(8.0 − 2.0) cm nước = +6.0 cm nước</code>, bằng đúng độ dâng <code>+6.0 cm nước</code> ở nhánh <code>S₂</code> (khớp 100%)!</li>' +
        '<li><b>Cảnh báo vật lí sâu sắc:</b> Công thức cân bằng ngoại lực đáy <code>Δp<sub>đáy</sub> = m g ÷ (S₁ + S₂)</code> đúng tuyệt đối là nhờ thành hai bình <b>thẳng đứng</b>; nếu một nhánh có dạng phễu nón loe hoặc thắt cổ chai, thành nghiêng sẽ sinh phản lực thẳng đứng phụ (nghịch lý thủy tĩnh Pascal) và khi đó phải quay về phương trình áp suất mặt phân cách!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Định lý cân bằng tổng ngoại lực lên mặt đáy chung giải thích bản chất cơ học sâu nhất của đáp số <code>6 cm</code>.</p>'
    },

    208: {
      tab: 'Cách 3: Gradient pha không gian & Vận tốc pha',
      title: 'Phương pháp phương trình sóng chạy u(r, t), tổng độ trễ pha không gian Δφ = 12π rad và tỉ số vận tốc pha v = ω/k',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập biểu thức hàm sóng chạy theo tần số góc ω và số sóng góc k dọc tia truyền sóng):</b></p>' +
        '<ul>' +
        '<li>Dọc theo một tia truyền sóng xuyên tâm hướng từ nguồn ra xa trên mặt hồ, dao động thẳng đứng của các phần tử mặt nước tại khoảng cách <code>r</code> và thời điểm <code>t</code> được mô tả bởi phương trình sóng chạy điều hòa <code>u(r, t) = A(r) · cos(ω t − k r + φ₀)</code>.</li>' +
        '<li>Trong đó, hai tham số vi phân đặc trưng cho tính tuần hoàn theo thời gian và không gian là <b>tần số góc</b> <code>ω = 2π f</code> và <b>số sóng góc</b> <code>k = 2π ÷ λ</code> (độ lệch pha trên mỗi đơn vị chiều dài dọc tia sóng). Với tần số cần rung <code>f = 5.0 Hz</code>:</li>' +
        '</ul>' +
        '<div class="math-block">ω = 2π · f = 2π × 5.0 Hz = 10π rad/s</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Xác lập tần số góc thời gian của trường sóng mặt nước là <code>ω = 10π rad/s</code>.</p>' +
        '<p><b>Bước 2 (Xác định tổng độ trễ pha không gian Δφ qua 7 đỉnh sóng liên tiếp để tìm số sóng k):</b></p>' +
        '<p>Phép đặt thước đo khoảng cách giữa các gợn lồi tương ứng với việc khảo sát phân bố pha tức thời tại một thời điểm chụp ảnh cố định <code>t = t₀</code>. Tại cùng thời điểm <code>t₀</code>, hai đỉnh sóng (cực đại lồi <code>cos Φ = +1</code>) kế tiếp nhau luôn lệch pha nhau đúng một góc <code>2π rad</code>. Do đó, đi từ đỉnh sóng thứ <code>1</code> (tại <code>r₁</code>) đến đỉnh sóng thứ <code>7</code> (tại <code>r₇</code>, cách nhau <code>d = r₇ − r₁ = 24.0 cm</code>) trải qua <code>7 − 1 = 6</code> bước nhảy đồng pha <code>2π</code>:</p>' +
        '<div class="math-block">Δφ = k · (r₇ − r₁) = k · d = (7 − 1) × 2π = 12π rad &nbsp;&nbsp;⇒&nbsp;&nbsp; k = ' + H.frac('Δφ', 'd') + ' = ' + H.frac('12π rad', '24.0 cm') + ' = 0.50π rad/cm</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Gradient pha không gian dọc tia truyền sóng (số sóng góc) bằng <code>k = 0.50π rad/cm</code> (tức <code>π/2 rad/cm</code>).</p>' +
        '<p><b>Bước 3 (Tính tốc độ truyền sóng mặt nước từ định nghĩa giải tích của vận tốc pha v = ω ÷ k):</b></p>' +
        '<p>Một mặt đầu sóng (đỉnh gợn lồi) lan truyền đi chính là quỹ tích điểm giữ nguyên giá trị pha toàn phần không đổi theo thời gian: <code>Φ(r, t) = ω t − k r + φ₀ = const</code>. Lấy vi phân toàn phần <code>dΦ = ω dt − k dr = 0</code>, ta thu được hệ thức tổng quát của vận tốc pha <code>v = dr/dt = ω ÷ k</code>:</p>' +
        '<div class="math-block">v = ' + H.frac('ω', 'k') + ' = ' + H.frac('10π rad/s', '0.50π rad/cm') + ' = ' + H.frac('10', '0.50') + ' = 20 cm/s</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Hằng số <code>π</code> tự triệt tiêu ở tử và mẫu, cho tốc độ truyền sóng trên mặt nước bằng <code>20 cm/s</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng bước sóng λ từ số sóng k &amp; Cầu nối lên Vật lí sóng chuyên THPT – IPhO):</b></p>' +
        '<ul>' +
        '<li><b>Đối chiếu ngược bước sóng:</b> Từ <code>k = 0.50π rad/cm</code> suy ra <code>λ = 2π ÷ k = 2π ÷ (0.50π) = 4.0 cm</code>; kiểm tra khoảng cách <code>7</code> đỉnh là <code>6λ = 24.0 cm</code> và <code>v = λ f = 4.0 × 5.0 = 20.0 cm/s</code> (khớp 100%).</li>' +
        '<li><b>Mở rộng năng lực giải toán sóng:</b> Tư duy độ lệch pha không gian <code>Δφ = k · d</code> giúp giải tức thì mọi biến thể nâng cao không nguyên bước sóng — chẳng hạn nếu đo từ đỉnh lồi thứ <code>1</code> tới <b>hõm lõm</b> thứ <code>7</code> phía ngoài thì <code>Δφ = 6 × 2π + π = 13π rad</code> (hoặc hõm lõm thứ <code>6</code> xen giữa là <code>11π rad</code>) mà không bao giờ bị nhầm cộng/trừ nửa bước sóng!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Ngôn ngữ giải tích pha <code>v = ω ÷ k</code> chuẩn hóa trọn vẹn bài toán sóng cơ và khẳng định đáp số <code>20 cm/s</code>.</p>'
    }
  };

  const levelBuckets = [
    window.COMPILED_LEVEL_1,
    window.COMPILED_LEVEL_2
  ];

  for (let b = 0; b < levelBuckets.length; b++) {
    const arr = levelBuckets[b];
    if (!Array.isArray(arr)) continue;

    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      if (!p || !(typeof p === 'object')) continue;

      const way3 = WAY3_SOLUTIONS[p.id];
      if (way3 && Array.isArray(p.solutions) && p.solutions.length < 3) {
        p.solutions.push({
          tab: way3.tab,
          title: way3.title,
          bodyHtml: way3.bodyHtml
        });
      }
    }
  }
})();
