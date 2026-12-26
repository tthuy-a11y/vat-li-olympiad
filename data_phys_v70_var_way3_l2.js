/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v7.0 — LEVEL 2 VARIANT WAY-3 PATCH (45 VARIANTS: 201..215)
   ========================================================================== */
(function () {
  'use strict';

  const VAR_WAY3_L2 = {
    '201-2': {
      tab: 'Cách 3: Nguyên lý công ảo & Độ rút dây tương đối',
      title: 'Truy vết quãng đường kéo dây tương đối của tay người khi sàn nâng lên đoạn Δh',
      html: [
        '<p><b>Bước 1 (Xét độ tăng thế năng trọng trường trong dịch chuyển ảo Δh):</b> Cho hệ gồm người thợ (<code>M = 60 kg</code>) đứng yên tương đối trên tấm sàn công tác (<code>m<sub>s</sub> = 24 kg</code>, gắn ròng rọc động nhẹ <code>R₂</code>) dịch chuyển thẳng đều lên cao thêm một đoạn nhỏ <code>Δh</code> so với mặt đất. Vì động năng của hệ không đổi và bỏ qua mọi ma sát, toàn bộ công cơ học do cơ bắp người thợ sinh ra chuyển hóa thành độ tăng thế năng trọng trường của hệ:</p>',
        '<div class="math-block">ΔW<sub>t</sub> = (M + m<sub>s</sub>) × g × Δh = (60 + 24) × 10 × Δh = 840 · Δh &nbsp; (J)</div>',
        '<p><b>Bước 2 (Xác định quãng đường kéo dây thực tế Δs đối với tay người):</b> Khi trục ròng rọc động <code>R₂</code> đi lên đoạn <code>Δh</code>, cả hai nhánh dây thẳng đứng vòng dưới <code>R₂</code> mỗi nhánh đều ngắn đi một đoạn <code>Δh</code> (do một đầu dây buộc cố định vào khung <code>R₁</code> trên trần), nên một đoạn dây dài <code>2 · Δh</code> được đẩy vắt qua ròng rọc cố định <code>R₁</code> buông xuống phía tay người (hạ thấp <code>2 · Δh</code> so với mặt đất). Đồng thời, chính bản thân người thợ đứng trên sàn lại đi lên cao <code>Δh</code> so với mặt đất! Do đó độ dài sợi dây mà tay người thực sự phải thu kéo qua khỏi vị trí bàn tay là <code>Δs = 2 · Δh + Δh = 3 · Δh</code>.</p>',
        '<p><b>Bước 3 (Áp dụng định luật bảo toàn công cơ học):</b> Cân bằng công kéo cơ học <code>A = F × Δs</code> của tay người với độ tăng thế năng <code>ΔW<sub>t</sub></code> của toàn hệ và rút gọn nhân tử <code>Δh ≠ 0</code>:</p>',
        '<div class="math-block">F × (3 · Δh) = 840 · Δh &nbsp; ⇒ &nbsp; F = <span class="m-frac"><span class="num">840</span><span class="den">3</span></span> = 280 N</div>',
        '<p>Kiểm tra nhanh áp lực chân người lên sàn <code>N = M · g − F = 600 − 280 = 320 N &gt; 0</code>, chứng tỏ người đứng hoàn toàn vững chắc trên sàn trong suốt quá trình kéo.</p>',
        '<p>✅ <b>Chốt Cách 3:</b> Độ lớn lực kéo dây cần thiết của người thợ sơn là <code>F = 280 N</code>.</p>'
      ].join('\n')
    },

    '201-3': {
      tab: 'Cách 3: Cân bằng dòng công suất tức thời toàn hệ',
      title: 'Tổng hợp trực tiếp công suất nâng trọng trường và công suất ma sát không qua lực căng cáp',
      html: [
        '<p><b>Bước 1 (Liên kết vận tốc ròng rọc động và tốc độ nâng độ cao thẳng đứng):</b> Một đầu cáp neo cố định ở đỉnh dốc, đầu kia thu vào tang cuốn động cơ với tốc độ <code>v<sub>d</sub> = 1.2 m/s</code>, nên trục ròng rọc động gắn trên xe goòng tiến lên dọc mặt dốc với tốc độ bằng một nửa tốc độ thu cáp: <code>v<sub>xe</sub> = v<sub>d</sub> ÷ 2 = 1.2 ÷ 2 = 0.60 m/s</code>. Vì mặt phẳng nghiêng có <code>sin α = h ÷ L = 3 ÷ 5 = 0.60</code>, thành phần vận tốc nâng thẳng đứng của xe theo phương trọng trường là:</p>',
        '<div class="math-block">v<sub>y</sub> = v<sub>xe</sub> × sin α = 0.60 × <span class="m-frac"><span class="num">3</span><span class="den">5</span></span> = 0.36 m/s</div>',
        '<p><b>Bước 2 (Thiết lập phương trình bảo toàn công suất cơ học tức thời):</b> Vì xe chuyển động thẳng đều (động năng không đổi theo thời gian) và sợi cáp cùng ròng rọc động là lý tưởng (nhẹ, không dãn, không ma sát trục), ròng rọc động không tích trữ cũng không tiêu tán năng lượng. Tại mọi thời điểm, công suất cơ học <code>P</code> do động cơ phát ra bằng tổng tốc độ tăng thế năng trọng trường của xe và công suất tỏa nhiệt do ma sát cản dọc mặt dốc:</p>',
        '<div class="math-block">P = P<sub>trọng</sub> + P<sub>ms</sub> = m · g · v<sub>y</sub> + F<sub>ms</sub> · v<sub>xe</sub></div>',
        '<p><b>Bước 3 (Thay số chuẩn SI và kiểm chứng độc lập):</b> Thay trực tiếp <code>m = 50 kg</code>, <code>g = 10 m/s²</code>, <code>v<sub>y</sub> = 0.36 m/s</code>, <code>F<sub>ms</sub> = 50 N</code> và <code>v<sub>xe</sub> = 0.60 m/s</code> mà không cần giải lực căng cáp trung gian:</p>',
        '<div class="math-block">P = 50 × 10 × 0.36 + 50 × 0.60 = 180 + 30 = 210 W</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Công suất cơ học mà động cơ phát ra để kéo dây cáp là <code>P = 210 W</code>.</p>'
      ].join('\n')
    },

    '201-4': {
      tab: 'Cách 3: Mặt cắt ngang dưới trần & Tổng phản lực treo',
      title: 'Cắt mặt phẳng ngang tách cụm ròng rọc trần với toàn bộ khối treo để khử nội lực móc dây',
      html: [
        '<p><b>Bước 1 (Tạo mặt cắt ngang phẳng tách cụm cố định trên trần khỏi hệ treo):</b> Vì toàn bộ hệ chỉ dùng một sợi dây mảnh, nhẹ, không dãn duy nhất luồn không ma sát qua các ròng rọc, lực căng tại mọi tiết diện của sợi dây đều có cùng độ lớn <code>T</code>. Tưởng tượng cắt hệ bởi một mặt phẳng nằm ngang đi qua khoảng không gian ngay phía dưới hai ròng rọc cố định <code>C₁, C₂</code> và phía trên hai ròng rọc động <code>D₁, D₂</code> để gom toàn bộ cụm động <code>{D₁, vật A, D₂, vật B}</code> vào một hộp kín duy nhất.</p>',
        '<p><b>Bước 2 (Đếm số nhánh dây thẳng đứng xuyên qua mặt cắt ngang):</b> Theo dõi hành trình sợi dây xuyên qua mặt cắt ngang từ trái sang phải: <code>(1)</code> nhánh từ móc trần xuống mép trái <code>D₁</code>; <code>(2)</code> nhánh từ mép phải <code>D₁</code> lên <code>C₁</code>; <code>(3)</code> nhánh từ <code>C₁</code> xuống mép trái <code>D₂</code>; <code>(4)</code> nhánh từ mép phải <code>D₂</code> lên <code>C₂</code>; và <code>(5)</code> nhánh cuối từ <code>C₂</code> đi xuống buộc vào trục <code>D₁</code>. Có tất cả <code>5</code> nhánh dây thẳng đứng hướng lên cùng nâng tổng trọng lượng cụm treo (trong khi nút buộc cuối vào trục <code>D₁</code> nằm hoàn toàn bên trong hộp kín nên trở thành nội lực!):</p>',
        '<div class="math-block">5 · T = (m<sub>A</sub> + m<sub>B</sub>) · g</div>',
        '<p><b>Bước 3 (Kết hợp ròng rọc động đơn D₂ và giải tỉ số khối lượng):</b> Xét riêng cụm ròng rọc động <code>D₂</code> chỉ có đúng một vòng dây chữ U luồn dưới vành (gồm nhánh <code>3</code> và nhánh <code>4</code>) nên <code>2 · T = m<sub>B</sub> · g</code>. Lập tỉ số hai phương trình để khử đồng thời <code>T</code> và <code>g</code>:</p>',
        '<div class="math-block"><span class="m-frac"><span class="num">m<sub>B</sub></span><span class="den">m<sub>A</sub> + m<sub>B</sub></span></span> = <span class="m-frac"><span class="num">2 · T</span><span class="den">5 · T</span></span> = <span class="m-frac"><span class="num">2</span><span class="den">5</span></span> &nbsp; ⇒ &nbsp; 3 · m<sub>B</sub> = 2 · m<sub>A</sub> &nbsp; ⇒ &nbsp; m<sub>B</sub> = <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> × 21 = 14 kg</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Khối lượng của vật B để hệ thống nằm cân bằng là <code>m<sub>B</sub> = 14 kg</code>.</p>'
      ].join('\n')
    },

    '202-2': {
      tab: 'Cách 3: Quy chiếu điểm sôi 100 °C & Độ hụt nhiệt lượng',
      title: 'Đưa toàn bộ hệ về trạng thái ảo Nước sôi 100 °C rồi tính mức hạ nhiệt đồng nhất',
      html: [
        '<p><b>Bước 1 (Chọn trạng thái tham chiếu ảo là Nước lỏng ở điểm sôi 100 °C):</b> Thay vì quy mọi thành phần về mốc <code>0 °C</code>, ta chọn mốc tham chiếu tại <code>t* = 100 °C</code> (toàn bộ hệ ở thể nước lỏng <code>100 °C</code>). Tại mốc này, lượng hơi nước bão hòa <code>m₃ = 0.050 kg</code> ở <code>100 °C</code> chỉ cần ngưng tụ hoàn toàn thành nước lỏng ở <code>100 °C</code> và giải phóng nhiệt lượng hóa hơi mà chưa phải hạ nhiệt độ:</p>',
        '<div class="math-block">Q<sub>ngưng(100)</sub> = m₃ × L = 0.050 × 2.268 × 10⁶ = 113400 J</div>',
        '<p><b>Bước 2 (Tính nhiệt lượng cần thiết để nâng hỗn hợp đầu từ 0 °C lên nước lỏng 100 °C):</b> Muốn đưa toàn bộ hỗn hợp ban đầu gồm <code>m₁ = 0.300 kg</code> nước lỏng ở <code>0 °C</code> và <code>m₂ = 0.150 kg</code> nước đá ở <code>0 °C</code> lên trạng thái nước lỏng <code>100 °C</code>, ta cần cấp nhiệt làm nóng chảy hết đá rồi đun nóng tổng khối lượng <code>m₁ + m₂ = 0.450 kg</code> nước thêm <code>100 K</code>:</p>',
        '<div class="math-block">Q<sub>cần(100)</sub> = m₂ · λ + (m₁ + m₂) · c · 100 = 0.150 × 3.36 × 10⁵ + 0.450 × 4200 × 100 = 50400 + 189000 = 239400 J</div>',
        '<p><b>Bước 3 (Tính độ hụt nhiệt và hạ nhiệt độ đồng nhất từ 100 °C):</b> Vì <code>Q<sub>ngưng(100)</sub> = 113400 J &lt; Q<sub>cần(100)</sub> = 239400 J</code> nên không còn hơi nước dư; hệ thiếu hụt một lượng nhiệt <code>ΔQ<sub>hụt</sub> = 239400 − 113400 = 126000 J</code> so với trạng thái toàn bộ <code>M = m₁ + m₂ + m₃ = 0.500 kg</code> nước lỏng ở <code>100 °C</code>. Trích khoản nhiệt hụt này từ tổng khối nước <code>0.500 kg</code>, nhiệt độ cân bằng thực tế hạ xuống từ <code>100 °C</code>:</p>',
        '<div class="math-block">t = 100 − <span class="m-frac"><span class="num">ΔQ<sub>hụt</sub></span><span class="den">M · c</span></span> = 100 − <span class="m-frac"><span class="num">126000</span><span class="den">0.500 × 4200</span></span> = 100 − 60 = 40 °C</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Nhiệt độ cân bằng của hệ trong bình khi ổn định là <code>t = 40 °C</code>.</p>'
      ].join('\n')
    },

    '202-3': {
      tab: 'Cách 3: Lượng tử nhiệt 1 phút đun & Nhiệt dung toàn khối',
      title: 'Chuẩn hóa theo đơn vị năng lượng 1 phút đun E₀ và đối chiếu nhiệt dung vĩ mô hai pha',
      html: [
        '<p><b>Bước 1 (Định nghĩa lượng tử nhiệt 1 phút đun E₀ và tìm nhiệt dung toàn khối pha rắn):</b> Vì dây điện trở tỏa nhiệt đều với công suất không đổi <code>P</code>, ta chọn năng lượng cấp trong mỗi phút <code>E₀ = P × (1 phút)</code> làm đơn vị năng lượng chuẩn. Trong <code>τ₁ = 2 phút</code> đầu, khối nước đá hấp thụ nhiệt lượng <code>Q₁ = 2 · E₀</code> để tăng nhiệt độ thêm <code>ΔT₁ = 0 − (−20) = 20 K</code>, nên nhiệt dung tổng cộng của toàn khối nước đá là:</p>',
        '<div class="math-block">C<sub>đá</sub> = m · c<sub>đ</sub> = <span class="m-frac"><span class="num">Q₁</span><span class="den">ΔT₁</span></span> = <span class="m-frac"><span class="num">2 · E₀</span><span class="den">20 K</span></span> = 0.10 · <span class="m-frac"><span class="num">E₀</span><span class="den">K</span></span></div>',
        '<p>(Kiểm chứng chéo đoạn phẳng nóng chảy <code>τ₂ = 16 phút</code>: khối đá nhận <code>Q₂ = 16 · E₀ = 160 · C<sub>đá</sub> · (1 K)</code>, ứng với tỉ số chuẩn <code>λ ÷ c<sub>đ</sub> = 160 K</code> của nước đá tinh khiết!)</p>',
        '<p><b>Bước 2 (Suy ra nhiệt dung toàn khối ở pha nước lỏng):</b> Khi toàn bộ khối đá nóng chảy hết ở phút thứ <code>18</code>, khối lượng <code>m</code> của mẫu bảo toàn hoàn toàn nhưng nhiệt dung riêng tăng gấp đôi từ <code>c<sub>đ</sub> = 2100 J/(kg·K)</code> lên <code>c<sub>n</sub> = 4200 J/(kg·K)</code>. Do đó nhiệt dung vĩ mô của khối nước lỏng gấp đúng <code>2</code> lần pha rắn: <code>C<sub>nước</sub> = m · c<sub>n</sub> = 2 · C<sub>đá</sub> = 0.20 · E₀ / K</code>.</p>',
        '<p><b>Bước 3 (Tính độ tăng nhiệt độ trong 10 phút đun pha lỏng):</b> Từ phút thứ <code>18</code> đến phút thứ <code>28</code> (<code>τ₃ = 10 phút</code>), khối nước lỏng ở <code>0 °C</code> nhận thêm nhiệt lượng <code>Q₃ = 10 · E₀</code>, nên nhiệt độ cuối đạt được là:</p>',
        '<div class="math-block">t = 0 + <span class="m-frac"><span class="num">Q₃</span><span class="den">C<sub>nước</sub></span></span> = <span class="m-frac"><span class="num">10 · E₀</span><span class="den">0.20 · (E₀ ÷ K)</span></span> = 50 °C</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Nhiệt độ của nước trong bình khi kết thúc 10 phút đun thêm là <code>t = 50 °C</code>.</p>'
      ].join('\n')
    },

    '202-4': {
      tab: 'Cách 3: Cân bằng áp lực thủy tĩnh lên đáy bình trụ',
      title: 'Liên hệ trực tiếp độ giảm áp suất nước ở đáy bình với phản lực tiếp xúc của viên bi bạc',
      html: [
        '<p><b>Bước 1 (Xét tổng lực thẳng đứng nén lên đáy bình hình trụ trước và sau khi đá tan):</b> Vì bình có thành hình trụ thẳng đứng nhẵn tiết diện <code>S = 100 cm²</code>, thành bên chỉ tác dụng phản lực nằm ngang nên đáy bình luôn phải đỡ toàn bộ trọng lượng <code>P<sub>hệ</sub></code> không đổi của hệ <code>{Nước ban đầu + Khối đá + Viên bi bạc}</code>. Lúc đầu khối <code>{đá + bạc}</code> nổi lơ lửng không chạm đáy, nên riêng áp lực thủy tĩnh của nước gánh trọn vẹn trọng lượng hệ: <code>F<sub>nước,đầu</sub> = (D<sub>n</sub> · g · h<sub>đầu</sub>) · S = P<sub>hệ</sub></code>.</p>',
        '<p><b>Bước 2 (Tính phản lực tiếp xúc rắn giữa viên bi bạc chìm và đáy bình):</b> Thể tích của viên bi bạc đặc là <code>V<sub>b</sub> = m<sub>b</sub> ÷ D<sub>b</sub> = 210 g ÷ (10.5 g/cm³) = 20.0 cm³</code>. Khi đá tan hết ở <code>0 °C</code>, viên bi bạc chìm xuống tì trực tiếp lên đáy bình một phản lực tiếp xúc rắn <code>N<sub>b</sub></code> bằng hiệu giữa trọng lượng viên bi và lực đẩy Archimedes của nước lên viên bi:</p>',
        '<div class="math-block">N<sub>b</sub> = (m<sub>b</sub> − D<sub>n</sub> · V<sub>b</sub>) · g = (210 − 1.0 × 20.0) · g = (190 g) · g</div>',
        '<p><b>Bước 3 (Khử gia tốc trọng trường g để suy ra độ hạ mực nước Δh):</b> Ở trạng thái cuối, đáy bình đỡ hệ thông qua tổng <code>F<sub>nước,cuối</sub> + N<sub>b</sub> = P<sub>hệ</sub> = F<sub>nước,đầu</sub></code>. Suy ra áp lực thủy tĩnh của nước lên đáy đã giảm đi một lượng đúng bằng <code>N<sub>b</sub></code>:</p>',
        '<div class="math-block">(D<sub>n</sub> · g · Δh) · S = N<sub>b</sub> = (190 g) · g &nbsp; ⇒ &nbsp; Δh = <span class="m-frac"><span class="num">190 g</span><span class="den">1.0 g/cm³ × 100 cm²</span></span> = 1.90 cm = 19 mm</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Mực nước trong bình hạ xuống một đoạn <code>Δh = 19 mm</code> (không phụ thuộc vào khối lượng tảng đá <code>m<sub>đ</sub></code>).</p>'
      ].join('\n')
    },

    '203-2': {
      tab: 'Cách 3: Định lý máy phát tương đương Thévenin tại cầu',
      title: 'Tháo nhánh cầu R₅ để quy hai nhánh phân áp về nguồn tương đương Thévenin (E_Th, R_Th)',
      html: [
        '<p><b>Bước 1 (Tính hiệu điện thế hở mạch E_Th giữa hai nút cầu M và N):</b> Tạm thời tháo điện trở cầu <code>R₅ = 2 Ω</code> ra khỏi hai nút <code>M, N</code>. Chọn mốc điện thế <code>V<sub>B</sub> = 0 V</code> (suy ra <code>V<sub>A</sub> = 30 V</code>), mạch ngoài trở thành hai cầu phân áp độc lập mắc song song vào <code>U<sub>AB</sub> = 30 V</code>. Điện thế hở mạch tại <code>M</code> và <code>N</code> cùng suất điện động tương đương Thévenin là:</p>',
        '<div class="math-block">V<sub>M0</sub> = 30 × <span class="m-frac"><span class="num">R₂</span><span class="den">R₁ + R₂</span></span> = 30 × <span class="m-frac"><span class="num">6</span><span class="den">2 + 6</span></span> = 22.5 V; &nbsp; V<sub>N0</sub> = 30 × <span class="m-frac"><span class="num">R₄</span><span class="den">R₃ + R₄</span></span> = 30 × <span class="m-frac"><span class="num">2</span><span class="den">6 + 2</span></span> = 7.5 V</div>',
        '<div class="math-block">E<sub>Th</sub> = V<sub>M0</sub> − V<sub>N0</sub> = 22.5 − 7.5 = 15.0 V</div>',
        '<p><b>Bước 2 (Tính điện trở trong tương đương R_Th nhìn từ hai cực M, N):</b> Nối tắt nguồn áp lý tưởng <code>U<sub>AB</sub></code> bằng cách chập hai cực <code>A</code> và <code>B</code> thành một nút chung <code>(AB)</code>. Nhìn từ hai đầu hở <code>M</code> và <code>N</code>, nút <code>M</code> nối vào <code>(AB)</code> qua cụm <code>R₁ // R₂</code>, nối tiếp qua nút <code>(AB)</code> sang nút <code>N</code> qua cụm <code>R₃ // R₄</code>:</p>',
        '<div class="math-block">R<sub>Th</sub> = <span class="m-frac"><span class="num">R₁ · R₂</span><span class="den">R₁ + R₂</span></span> + <span class="m-frac"><span class="num">R₃ · R₄</span><span class="den">R₃ + R₄</span></span> = <span class="m-frac"><span class="num">2 × 6</span><span class="den">2 + 6</span></span> + <span class="m-frac"><span class="num">6 × 2</span><span class="den">6 + 2</span></span> = 1.5 + 1.5 = 3.0 Ω</div>',
        '<p><b>Bước 3 (Đóng nhánh cầu R₅ vào nguồn tương đương Thévenin):</b> Mắc trả lại điện trở <code>R₅ = 2 Ω</code> vào hai cực <code>M, N</code> của nguồn Thévenin <code>(E<sub>Th</sub> = 15.0 V, R<sub>Th</sub> = 3.0 Ω)</code>, dòng điện chạy qua cầu từ <code>M</code> xuống <code>N</code> là:</p>',
        '<div class="math-block">I₅ = <span class="m-frac"><span class="num">E<sub>Th</sub></span><span class="den">R<sub>Th</sub> + R₅</span></span> = <span class="m-frac"><span class="num">15.0</span><span class="den">3.0 + 2.0</span></span> = 3 A</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Cường độ dòng điện chạy qua điện trở cầu <code>R₅</code> bằng <code>I₅ = 3 A</code>.</p>'
      ].join('\n')
    },

    '203-3': {
      tab: 'Cách 3: Tham số hóa theo điện áp nhánh & Đỉnh Parabol',
      title: 'Đổi biến độc lập sang hiệu điện thế nhánh song song u = U_x để đưa công suất về tam thức bậc hai',
      html: [
        '<p><b>Bước 1 (Biểu diễn dòng điện qua biến trở I_x trực tiếp theo điện áp nhánh u):</b> Thay vì viết công suất theo biến trở <code>R<sub>x</sub></code> (chứa phân thức và căn bậc hai), ta chọn chính hiệu điện thế trên cụm song song <code>u = U<sub>x</sub></code> làm biến số độc lập. Khi đó điện áp trên <code>R₀ = 6 Ω</code> là <code>U − u = 30 − u</code>, dòng mạch chính là <code>I₀ = (30 − u) ÷ 6</code> và dòng rẽ qua <code>R₁ = 12 Ω</code> là <code>I₁ = u ÷ 12</code>. Theo Định luật I Kirchhoff tại nút rẽ nhánh, dòng điện đi qua biến trở <code>R<sub>x</sub></code> bằng:</p>',
        '<div class="math-block">I<sub>x</sub> = I₀ − I₁ = <span class="m-frac"><span class="num">30 − u</span><span class="den">6</span></span> − <span class="m-frac"><span class="num">u</span><span class="den">12</span></span> = <span class="m-frac"><span class="num">60 − 3u</span><span class="den">12</span></span> = <span class="m-frac"><span class="num">20 − u</span><span class="den">4</span></span> &nbsp; (A)</div>',
        '<p>Vì <code>R<sub>x</sub> ≥ 0</code> nên <code>u ≥ 0</code> và <code>I<sub>x</sub> ≥ 0</code>, tức miền biến thiên vật lí của điện áp nhánh là <code>0 ≤ u ≤ 20 V</code>.</p>',
        '<p><b>Bước 2 (Đưa công suất biến trở về dạng bình phương hoàn chỉnh):</b> Nhân trực tiếp hiệu điện thế <code>u</code> với dòng điện <code>I<sub>x</sub></code>, ta thu được hàm bậc hai theo <code>u</code> có hệ số bậc cao âm:</p>',
        '<div class="math-block">P<sub>x</sub>(u) = u × I<sub>x</sub> = <span class="m-frac"><span class="num">20u − u²</span><span class="den">4</span></span> = <span class="m-frac"><span class="num">100 − (u − 10)²</span><span class="den">4</span></span> &nbsp; (W)</div>',
        '<p><b>Bước 3 (Xác định cực đại tại đỉnh Parabol):</b> Do <code>(u − 10)² ≥ 0</code> với mọi <code>u</code> thuộc đoạn <code>[0; 20] V</code>, công suất đạt giá trị lớn nhất khi dấu bằng xảy ra tại <code>u = 10 V</code> (ứng với <code>I<sub>x</sub> = 2.5 A</code> và <code>R<sub>x</sub> = u ÷ I<sub>x</sub> = 4 Ω</code>), cho <code>P<sub>max</sub> = 100 ÷ 4 = 25 W</code>.</p>',
        '<p>✅ <b>Chốt Cách 3:</b> Công suất tỏa nhiệt cực đại trên biến trở là <code>P<sub>max</sub> = 25 W</code>.</p>'
      ].join('\n')
    },

    '203-4': {
      tab: 'Cách 3: Dựng đường tải U–I qua cặp điểm đồng công suất',
      title: 'Giải trực tiếp tọa độ (I₁, U₁), (I₂, U₂) từ công suất P₀ = 32 W rồi lấy trung điểm đường tải nguồn',
      html: [
        '<p><b>Bước 1 (Xác định tọa độ dòng điện – điện áp tại hai trạng thái đo):</b> Không cần lập phương trình bậc hai theo <code>R</code> hay dùng định lý Viète, từ giá trị công suất <code>P₀ = I² · R = 32 W</code> ở mỗi vị trí con chạy, ta tìm trực tiếp cặp cường độ dòng điện và hiệu điện thế hai đầu biến trở:</p>',
        '<div class="math-block">R₁ = 2 Ω &nbsp; ⇒ &nbsp; I₁ = √(32 ÷ 2) = 4.0 A, &nbsp; U₁ = I₁ · R₁ = 4.0 × 2 = 8.0 V</div>',
        '<div class="math-block">R₂ = 8 Ω &nbsp; ⇒ &nbsp; I₂ = √(32 ÷ 8) = 2.0 A, &nbsp; U₂ = I₂ · R₂ = 2.0 × 8 = 16.0 V</div>',
        '<p><b>Bước 2 (Khôi phục phương trình đường tải thẳng U_x = U − I · r của mạch nguồn):</b> Vì cả hai điểm làm việc <code>M₁(4.0 A; 8.0 V)</code> và <code>M₂(2.0 A; 16.0 V)</code> đều thuộc đường đặc tuyến ngoài bậc nhất <code>U<sub>x</sub> = U − I · r</code>, hệ số góc của đoạn thẳng <code>M₁M₂</code> cho ngay điện trở hạn dòng <code>r</code> và tung độ gốc <code>U</code>:</p>',
        '<div class="math-block">r = <span class="m-frac"><span class="num">U₂ − U₁</span><span class="den">I₁ − I₂</span></span> = <span class="m-frac"><span class="num">16.0 − 8.0</span><span class="den">4.0 − 2.0</span></span> = 4.0 Ω; &nbsp; U = U₁ + I₁ · r = 8.0 + 4.0 × 4.0 = 24.0 V</div>',
        '<p><b>Bước 3 (Tính diện tích hình chữ nhật cực đại dưới đường tải thẳng):</b> Trên đường thẳng <code>U<sub>x</sub> + 4 · I = 24.0</code> cắt hai trục tại <code>U = 24.0 V</code> và <code>I<sub>nm</sub> = 6.0 A</code> (nhận thấy trung điểm của chính đoạn <code>M₁M₂</code> cũng là trung điểm đoạn chắn hai trục!), điểm công suất tối ưu nằm tại <code>I<sub>opt</sub> = (4.0 + 2.0) ÷ 2 = 3.0 A</code> và <code>U<sub>opt</sub> = (8.0 + 16.0) ÷ 2 = 12.0 V</code>, cho <code>P<sub>max</sub> = 12.0 × 3.0 = 36 W</code>.</p>',
        '<p>✅ <b>Chốt Cách 3:</b> Công suất tỏa nhiệt cực đại đạt được trên biến trở là <code>P<sub>max</sub> = 36 W</code>.</p>'
      ].join('\n')
    },
    '204-2': {
      tab: 'Cách 3: Hệ thức Newton x · x\' = f² tại hai tiêu điểm',
      title: 'Dời gốc tọa độ về hai tiêu điểm chính F, F\' để khử số hạng bậc hai f²',
      html: [
        '<p><b>Bước 1 (Đặt tọa độ vật và màn theo khoảng cách tới hai tiêu điểm chính):</b> Gọi <code>x = d − f &gt; 0</code> là khoảng cách từ vật sáng cố định tới tiêu điểm vật chính <code>F</code> và <code>x\' = d\' − f &gt; 0</code> là khoảng cách từ màn cố định tới tiêu điểm ảnh chính <code>F\'</code>. Tổng khoảng cách từ vật đến màn luôn không đổi bằng:</p>',
        '<div class="math-block">L = d + d\' = (x + f) + (x\' + f) = x + x\' + 2f = 90 cm &nbsp; ⇒ &nbsp; x + x\' = 90 − 2f</div>',
        '<p><b>Bước 2 (Khai thác tính đối xứng hoán vị hai vị trí liên hợp và hệ thức Newton):</b> Giữa hai vị trí thấu kính cho ảnh rõ nét cách nhau <code>ℓ = 30 cm</code>, cặp khoảng cách tiêu chỉ hoán đổi giá trị cho nhau (<code>x₂ = x₁\'</code>, <code>x₂\' = x₁</code>), nên độ dịch chuyển của thấu kính bằng đúng hiệu hai tọa độ tiêu ở vị trí đầu: <code>x₁\' − x₁ = d₁\' − d₁ = ℓ = 30 cm</code>. Kết hợp với tổng <code>x₁\' + x₁ = 90 − 2f</code>, ta giải ngay theo <code>f</code>:</p>',
        '<div class="math-block">x₁\' = <span class="m-frac"><span class="num">(90 − 2f) + 30</span><span class="den">2</span></span> = 60 − f; &nbsp; x₁ = <span class="m-frac"><span class="num">(90 − 2f) − 30</span><span class="den">2</span></span> = 30 − f</div>',
        '<p><b>Bước 3 (Thay vào phương trình Newton x₁ · x₁\' = f² triệt tiêu bậc hai):</b> Theo hệ thức Newton cho thấu kính mỏng, tích hai khoảng cách tính từ hai tiêu điểm luôn bằng bình phương tiêu cự:</p>',
        '<div class="math-block">(30 − f) × (60 − f) = f² &nbsp; ⇒ &nbsp; 1800 − 90f + f² = f² &nbsp; ⇒ &nbsp; 90f = 1800 &nbsp; ⇒ &nbsp; f = 20 cm</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Tiêu cự của thấu kính hội tụ là <code>f = 20 cm</code>.</p>'
      ].join('\n')
    },

    '204-3': {
      tab: 'Cách 3: Đẳng thức khoảng cách hai ảnh & Khử ẩn 1/D',
      title: 'Chứng minh ảnh thật đầu và ảnh ảo sau cách đều quang tâm rồi cộng vế khử ẩn khoảng cách ảnh',
      html: [
        '<p><b>Bước 1 (Liên hệ hai khoảng cách ảnh qua tỉ số đồng dạng tia đi qua quang tâm O):</b> Gọi <code>h₀</code> là chiều cao vật <code>AB</code>, <code>D₁ &gt; 0</code> là khoảng cách từ ảnh thật <code>A₁B₁</code> (cao <code>h₁</code>) tới quang tâm khi <code>d₁ = 24 cm</code>, và <code>D₂ &gt; 0</code> là khoảng cách từ ảnh ảo <code>A₂B₂</code> (cao <code>h₂</code>) tới quang tâm khi vật tiến lại gần còn <code>d₂ = 24 − 12 = 12 cm</code>. Xét tia sáng đi thẳng qua quang tâm <code>O</code> tạo các cặp tam giác vuông đồng dạng:</p>',
        '<div class="math-block"><span class="m-frac"><span class="num">h₁</span><span class="den">h₀</span></span> = <span class="m-frac"><span class="num">D₁</span><span class="den">24</span></span>; &nbsp; &nbsp; <span class="m-frac"><span class="num">h₂</span><span class="den">h₀</span></span> = <span class="m-frac"><span class="num">D₂</span><span class="den">12</span></span></div>',
        '<p><b>Bước 2 (Chứng minh hai ảnh cách đều quang tâm từ dữ kiện h₂ = 2h₁):</b> Thay điều kiện <code>h₂ = 2 · h₁</code> vào tỉ số hai biểu thức trên, ta phát hiện một bất biến hình học đẹp mắt mà chưa cần dùng tiêu cự <code>f</code>:</p>',
        '<div class="math-block"><span class="m-frac"><span class="num">D₂</span><span class="den">12</span></span> = 2 × <span class="m-frac"><span class="num">D₁</span><span class="den">24</span></span> = <span class="m-frac"><span class="num">D₁</span><span class="den">12</span></span> &nbsp; ⇒ &nbsp; D₂ = D₁ = D</div>',
        '<p><b>Bước 3 (Cộng vế phương trình ảnh thật và ảnh ảo để triệt tiêu 1/D):</b> Viết phương trình thấu kính hội tụ cho lần tạo ảnh thật (<code>1 ÷ f = 1 ÷ 24 + 1 ÷ D</code>) và lần tạo ảnh ảo (<code>1 ÷ f = 1 ÷ 12 − 1 ÷ D</code>), sau đó cộng trực tiếp hai vế:</p>',
        '<div class="math-block"><span class="m-frac"><span class="num">2</span><span class="den">f</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">24</span></span> + <span class="m-frac"><span class="num">1</span><span class="den">12</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">24</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">8</span></span> &nbsp; ⇒ &nbsp; f = 16 cm</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Tiêu cự của thấu kính hội tụ đó là <code>f = 16 cm</code> (với <code>D = 48 cm</code>).</p>'
      ].join('\n')
    },

    '204-4': {
      tab: 'Cách 3: Phương pháp truy vết độ hội tụ chùm tia (Đi-ốp)',
      title: 'Biến đổi độ cong mặt sóng V (dp) liên tiếp qua hai thấu kính theo chuẩn quang học BPhO',
      html: [
        '<p><b>Bước 1 (Quy đổi thông số quang hệ sang hệ mét và độ tụ Đi-ốp):</b> Trong phương pháp độ hội tụ mặt sóng (vergence tracking, đơn vị <code>1 dp = 1 m⁻¹</code>), độ tụ của thấu kính hội tụ <code>L₁</code> (<code>f₁ = +0.20 m</code>) là <code>D₁ = +1 ÷ 0.20 = +5.0 dp</code>, độ tụ của thấu kính phân kỳ <code>L₂</code> (<code>f₂ = −0.30 m</code>) là <code>D₂ = −1 ÷ 0.30 = −10 ÷ 3 dp</code>, khoảng cách hai kính <code>a = 0.80 m</code>. Chùm tia phân kỳ từ vật đặt cách <code>L₁</code> đoạn <code>d₁ = 0.30 m</code> đi tới mặt trước <code>L₁</code> mang độ hội tụ đầu vào <code>V<sub>1,vào</sub> = −1 ÷ 0.30 = −10 ÷ 3 dp</code>.</p>',
        '<p><b>Bước 2 (Cập nhật độ hội tụ sau L₁ và sau khi truyền qua khoảng không khí a):</b> Ngay sau khi khúc xạ qua <code>L₁</code>, độ hội tụ chùm tia tăng thêm <code>D₁</code> thành:</p>',
        '<div class="math-block">V<sub>1,ra</sub> = V<sub>1,vào</sub> + D₁ = −<span class="m-frac"><span class="num">10</span><span class="den">3</span></span> + 5.0 = +<span class="m-frac"><span class="num">5</span><span class="den">3</span></span> dp &nbsp; ⇒ &nbsp; x₁ = <span class="m-frac"><span class="num">1</span><span class="den">V<sub>1,ra</sub></span></span> = +0.60 m</div>',
        '<p>Chùm sáng hội tụ tại điểm cách <code>O₁</code> đoạn <code>0.60 m</code> rồi tiếp tục truyền thêm <code>0.80 − 0.60 = 0.20 m</code> dưới dạng chùm phân kỳ trước khi chạm mặt <code>L₂</code>, nên độ hội tụ ngay trước <code>L₂</code> là <code>V<sub>2,vào</sub> = −1 ÷ 0.20 = −5.0 dp</code>.</p>',
        '<p><b>Bước 3 (Tính độ hội tụ chùm tia ló sau L₂ và suy ra vị trí ảnh cuối):</b> Qua thấu kính phân kỳ <code>L₂</code>, độ hội tụ ló cuối cùng bằng:</p>',
        '<div class="math-block">V<sub>2,ra</sub> = V<sub>2,vào</sub> + D₂ = −5.0 − <span class="m-frac"><span class="num">10</span><span class="den">3</span></span> = −<span class="m-frac"><span class="num">25</span><span class="den">3</span></span> dp &nbsp; ⇒ &nbsp; |d₂\'| = <span class="m-frac"><span class="num">1</span><span class="den">|V<sub>2,ra</sub>|</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">25</span></span> m = 12 cm</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Khoảng cách từ ảnh cuối cùng <code>A₂B₂</code> đến quang tâm <code>O₂</code> bằng <code>12 cm</code>.</p>'
      ].join('\n')
    },

    '205-2': {
      tab: 'Cách 3: Định luật điện lượng từ thông & Hệ số cản nhớt từ',
      title: 'Kết hợp bất biến điện lượng Δq = ΔΦ ÷ R_tp với xung lượng lực từ để lập hệ số hãm nhớt k_từ',
      html: [
        '<p><b>Bước 1 (Thiết lập điện lượng cảm ứng Δq theo diện tích quét từ thông):</b> Xét thanh <code>MN</code> (<code>ℓ = 0.50 m</code>, <code>r = 0.2 Ω</code>) trượt đều với tốc độ <code>v = 8.0 m/s</code> trong thời gian <code>Δt</code> bất kỳ trên mạch kín có tổng điện trở <code>R<sub>tp</sub> = R + r = 0.3 + 0.2 = 0.50 Ω</code>. Thanh quét thêm diện tích <code>ΔS = ℓ · v · Δt</code> vuông góc với <code>B = 1.0 T</code>, tạo độ biến thiên từ thông <code>ΔΦ = B · ℓ · v · Δt</code>. Theo định luật điện lượng cảm ứng Faraday, lượng điện tích <code>Δq</code> chuyển qua tiết diện thanh trong thời gian <code>Δt</code> bằng:</p>',
        '<div class="math-block">Δq = <span class="m-frac"><span class="num">ΔΦ</span><span class="den">R + r</span></span> = <span class="m-frac"><span class="num">B · ℓ · v · Δt</span><span class="den">R + r</span></span></div>',
        '<p><b>Bước 2 (Cân bằng xung lượng ngoại lực với xung lượng lực từ trong thời gian Δt):</b> Vì thanh chuyển động thẳng đều (động lượng không đổi), xung lượng của lực kéo <code>F · Δt</code> cân bằng độ lớn với xung lượng lực cản từ <code>F<sub>từ</sub> · Δt = B · ℓ · (I<sub>c</sub> · Δt) = B · ℓ · Δq</code>. Thay <code>Δq</code> vào và khử <code>Δt ≠ 0</code>, ta thu được quy luật lực cản nhớt từ tỉ lệ bậc nhất với vận tốc <code>F = k<sub>từ</sub> · v</code>:</p>',
        '<div class="math-block">k<sub>từ</sub> = <span class="m-frac"><span class="num">B² · ℓ²</span><span class="den">R + r</span></span> = <span class="m-frac"><span class="num">1.0² × 0.50²</span><span class="den">0.3 + 0.2</span></span> = <span class="m-frac"><span class="num">0.25</span><span class="den">0.50</span></span> = 0.50 N·s/m</div>',
        '<p><b>Bước 3 (Tính lực kéo ngang ứng với tốc độ trượt đều v = 8.0 m/s):</b> Nhân hệ số cản nhớt điện từ <code>k<sub>từ</sub></code> với tốc độ trượt ổn định <code>v</code>:</p>',
        '<div class="math-block">F = k<sub>từ</sub> × v = 0.50 × 8.0 = 4 N</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Độ lớn lực kéo ngang không đổi cần tác dụng lên thanh là <code>F = 4 N</code>.</p>'
      ].join('\n')
    },

    '205-3': {
      tab: 'Cách 3: Phép quy đổi trở kháng đường dây về cuộn sơ cấp',
      title: 'Giữ cố định dòng sơ cấp I₁ = 50 A và quy đổi điện trở đường dây R_d qua bình phương tỉ số biến thế',
      html: [
        '<p><b>Bước 1 (Tính cường độ dòng điện cố định tại đầu vào cuộn sơ cấp):</b> Tại đầu ra nhà máy đặt vào cuộn sơ cấp của máy biến thế lý tưởng, công suất phát luôn giữ cố định <code>P = 110 kW = 110000 W</code> ở điện áp <code>U₁ = 2.2 kV = 2200 V</code>. Do đó cường độ dòng điện hiệu dụng chạy trong cuộn sơ cấp không phụ thuộc vào tỉ số vòng dây của máy biến thế và luôn bằng:</p>',
        '<div class="math-block">I₁ = <span class="m-frac"><span class="num">P</span><span class="den">U₁</span></span> = <span class="m-frac"><span class="num">110000</span><span class="den">2200</span></span> = 50 A</div>',
        '<p><b>Bước 2 (Quy đổi điện trở đường dây R_d về mạch sơ cấp theo tỉ số biến thế k):</b> Gọi <code>k = N₂ ÷ N₁</code> là hệ số tăng áp của máy biến thế lý tưởng. Vì dòng điện thứ cấp trên đường dây giảm đi <code>k</code> lần so với dòng sơ cấp (<code>I₂ = I₁ ÷ k</code>), công suất tỏa nhiệt hao phí trên đường dây <code>R<sub>d</sub> = 20 Ω</code> nhìn từ phía sơ cấp tương đương với một điện trở hao phí quy đổi <code>R<sub>qđ</sub> = R<sub>d</sub> ÷ k²</code> đặt trên dòng sơ cấp <code>I₁ = 50 A</code>:</p>',
        '<div class="math-block">ΔP₂ = I₂² · R<sub>d</sub> = I₁² · <span class="m-frac"><span class="num">R<sub>d</sub></span><span class="den">k²</span></span> = I₁² · R<sub>qđ</sub></div>',
        '<p><b>Bước 3 (Giải điện trở quy đổi R_qđ và tìm số vòng thứ cấp N₂):</b> Để công suất hao phí chỉ còn <code>ΔP₂ = 500 W</code> ở dòng sơ cấp <code>I₁ = 50 A</code>, điện trở quy đổi về sơ cấp phải giảm xuống còn <code>R<sub>qđ</sub> = 500 ÷ 50² = 0.20 Ω</code>:</p>',
        '<div class="math-block">k = √<span class="m-frac"><span class="num">R<sub>d</sub></span><span class="den">R<sub>qđ</sub></span></span> = √<span class="m-frac"><span class="num">20</span><span class="den">0.20</span></span> = √100 = 10 &nbsp; ⇒ &nbsp; N₂ = k × N₁ = 10 × 400 = 4000 vòng</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Số vòng dây của cuộn thứ cấp máy biến thế là <code>N₂ = 4000 vòng</code>.</p>'
      ].join('\n')
    },

    '205-4': {
      tab: 'Cách 3: Hệ quy chiếu rơi cùng nam châm & Trọng trường hiệu dụng',
      title: 'Xét cân bằng tĩnh của nam châm trong trọng trường hiệu dụng g_eff = g − a để suy ra số chỉ cân',
      html: [
        '<p><b>Bước 1 (Chuyển sang hệ quy chiếu phi quán tính gắn với thanh nam châm):</b> Tại thời điểm khảo sát, thanh nam châm (<code>m<sub>nc</sub> = 50 g = 0.050 kg</code>) đang rơi thẳng đứng xuống dưới với gia tốc <code>a = 6.4 m/s²</code>. Trong hệ quy chiếu gắn với nam châm, mọi vật chịu thêm lực quán tính hướng thẳng đứng lên trên <code>F<sub>qt</sub> = m · a</code>, tương đương như cả hệ đặt trong một trọng trường hiệu dụng suy giảm:</p>',
        '<div class="math-block">g<sub>eff</sub> = g − a = 10.0 − 6.4 = 3.6 m/s²</div>',
        '<p><b>Bước 2 (Xác định lực đẩy từ Lenz từ trạng thái đứng yên tương đối của nam châm):</b> Trong hệ quy chiếu này, thanh nam châm đứng yên tương đối nên lực từ đẩy lên <code>F<sub>từ</sub></code> của dòng cảm ứng trong vòng dây đồng cân bằng tĩnh hoàn toàn với trọng lượng hiệu dụng của nam châm: <code>F<sub>từ</sub> = m<sub>nc</sub> × g<sub>eff</sub> = 0.050 × 3.6 = 0.180 N = 180 mN</code>.</p>',
        '<p><b>Bước 3 (Viết phương trình động lực học cho vòng dây đồng chuyển động đi lên tương đối):</b> Đối với hệ quy chiếu nam châm, mặt đĩa cân và vòng dây đồng (<code>m<sub>v</sub> = 0.060 kg</code>) có gia tốc tương đối hướng thẳng đứng lên trên bằng <code>a = 6.4 m/s²</code> dưới tác dụng của phản lực mặt cân <code>N</code> hướng lên, lực từ phản tác dụng <code>F<sub>từ</sub> = 180 mN</code> hướng xuống và trọng lực hiệu dụng <code>m<sub>v</sub> · g<sub>eff</sub></code> hướng xuống:</p>',
        '<div class="math-block">N − F<sub>từ</sub> − m<sub>v</sub> · g<sub>eff</sub> = m<sub>v</sub> · a &nbsp; ⇒ &nbsp; N = 180 + 0.060 × (3.6 + 6.4) × 1000 = 180 + 600 = 780 mN</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Số chỉ của cân điện tử đỡ vòng dây ngay tại thời điểm đó là <code>780 mN</code>.</p>'
      ].join('\n')
    },

    '206-2': {
      tab: 'Cách 3: Phương pháp bảo toàn công suất điện trên cụm đo',
      title: 'Khử sai số công suất tiêu thụ nội tại của vôn kế P_V để tìm trực tiếp R_x = U_V² ÷ P_x',
      html: [
        '<p><b>Bước 1 (Tính tổng công suất điện cấp vào hộp hai cực song song {R_x // Vôn kế}):</b> Tách riêng cụm đo song song gồm điện trở cần đo <code>R<sub>x</sub></code> và vôn kế thực (<code>R<sub>V</sub> = 1200 Ω</code>). Dòng điện tổng đi vào cụm này chính là dòng qua ampe kế <code>I<sub>A</sub> = 50.0 mA = 0.050 A</code> và hiệu điện thế trực tiếp hai đầu cụm là số chỉ vôn kế <code>U<sub>V</sub> = 12.0 V</code> (điện trở <code>R<sub>A</sub> = 2.5 Ω</code> nằm ngoài cụm nên không gây sai số điện áp cụm). Tổng công suất tiêu thụ của cụm song song là:</p>',
        '<div class="math-block">P<sub>cụm</sub> = U<sub>V</sub> × I<sub>A</sub> = 12.0 × 0.050 = 0.600 W</div>',
        '<p><b>Bước 2 (Tính phần công suất hao phí tỏa nhiệt bên trong cuộn dây vôn kế):</b> Bản thân vôn kế có điện trở hữu hạn <code>R<sub>V</sub> = 1200 Ω</code> đặt dưới hiệu điện thế <code>U<sub>V</sub> = 12.0 V</code> nên tự tiêu thụ một công suất điện nội tại:</p>',
        '<div class="math-block">P<sub>V</sub> = <span class="m-frac"><span class="num">U<sub>V</sub>²</span><span class="den">R<sub>V</sub></span></span> = <span class="m-frac"><span class="num">12.0²</span><span class="den">1200</span></span> = <span class="m-frac"><span class="num">144</span><span class="den">1200</span></span> = 0.120 W</div>',
        '<p><b>Bước 3 (Trừ công suất hao phí vôn kế để suy ra giá trị thật của R_x):</b> Theo định luật bảo toàn năng lượng điện, công suất tỏa nhiệt thực sự trên <code>R<sub>x</sub></code> là <code>P<sub>x</sub> = P<sub>cụm</sub> − P<sub>V</sub> = 0.600 − 0.120 = 0.480 W</code>. Vì hai đầu <code>R<sub>x</sub></code> chịu đúng điện áp <code>U<sub>V</sub> = 12.0 V</code>, ta tìm ngay <code>R<sub>x</sub></code> mà không cần tính dòng nhánh hay nghịch đảo điện trở song song:</p>',
        '<div class="math-block">R<sub>x</sub> = <span class="m-frac"><span class="num">U<sub>V</sub>²</span><span class="den">P<sub>x</sub></span></span> = <span class="m-frac"><span class="num">144</span><span class="den">0.480</span></span> = 300 Ω</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Giá trị thật của điện trở cần đo là <code>R<sub>x</sub> = 300 Ω</code>.</p>'
      ].join('\n')
    },

    '206-3': {
      tab: 'Cách 3: Ma trận trở kháng mạng hai cửa Z (đất chung tại B)',
      title: 'Chọn chốt B làm đất chung để khử cửa thứ hai bằng công thức rút gọn Schur Z₁₁ − Z₁₂² ÷ Z₂₂',
      html: [
        '<p><b>Bước 1 (Mô hình hóa hộp đen 3 chốt thành mạng hai cửa tuyến tính lấy B làm cực chung):</b> Chọn chốt <code>B</code> làm mốc điện thế chuẩn (<code>V<sub>B</sub> = 0 V</code>), xem cặp <code>(A, B)</code> là Cửa 1 (<code>U₁ = V<sub>A</sub></code>, dòng vào <code>I₁</code>) và cặp <code>(C, B)</code> là Cửa 2 (<code>U₂ = V<sub>C</sub></code>, dòng vào <code>I₂</code>). Mọi mạng điện trở tuyến tính thuận nghịch đều được mô tả hoàn toàn bởi hệ phương trình ma trận trở kháng: <code>U₁ = Z₁₁ · I₁ + Z₁₂ · I₂</code> và <code>U₂ = Z₁₂ · I₁ + Z₂₂ · I₂</code>.</p>',
        '<p><b>Bước 2 (Xác định 3 tham số ma trận Z trực tiếp từ 3 số chỉ ôm kế mà không mở hộp):</b> Khi hở Cửa 2 (<code>I₂ = 0</code>) thì <code>Z₁₁ = R<sub>AB</sub> = 11 Ω</code>; khi hở Cửa 1 (<code>I₁ = 0</code>) thì <code>Z₂₂ = R<sub>BC</sub> = 18 Ω</code>. Khi đo <code>R<sub>CA</sub> = 17 Ω</code> (hở <code>B</code> nên dòng đi vào <code>A</code> và ra ở <code>C</code>: <code>I₁ = +I, I₂ = −I</code>), hiệu điện thế <code>U₁ − U₂ = (Z₁₁ + Z₂₂ − 2 · Z₁₂) · I</code> cho ngay trở kháng truyền đạt:</p>',
        '<div class="math-block">Z₁₂ = <span class="m-frac"><span class="num">Z₁₁ + Z₂₂ − R<sub>CA</sub></span><span class="den">2</span></span> = <span class="m-frac"><span class="num">11 + 18 − 17</span><span class="den">2</span></span> = 6 Ω</div>',
        '<p><b>Bước 3 (Áp điều kiện nối tắt B với C tương đương U₂ = 0 để rút gọn cửa):</b> Khi nối tắt chốt <code>C</code> vào chốt đất <code>B</code>, phương trình cửa 2 trở thành <code>0 = Z₁₂ · I₁ + Z₂₂ · I₂</code>, suy ra <code>I₂ = −(Z₁₂ ÷ Z₂₂) · I₁</code>. Thế vào phương trình cửa 1 ta được điện trở tương đương cần tìm cho mọi cấu trúc hộp đen bất kỳ:</p>',
        '<div class="math-block">R<sub>A,(BC)</sub> = <span class="m-frac"><span class="num">U₁</span><span class="den">I₁</span></span> = Z₁₁ − <span class="m-frac"><span class="num">Z₁₂²</span><span class="den">Z₂₂</span></span> = 11 − <span class="m-frac"><span class="num">6²</span><span class="den">18</span></span> = 11 − 2 = 9 Ω</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Giá trị điện trở mà ôm kế chỉ khi nối tắt B với C là <code>9 Ω</code>.</p>'
      ].join('\n')
    },

    '206-4': {
      tab: 'Cách 3: Mô hình nguồn dòng Norton & Giải theo ẩn √U',
      title: 'Quy đổi hộp nguồn về nguồn dòng song song Norton (I_N, G_N) để giải trực tiếp theo căn bậc hai điện áp',
      html: [
        '<p><b>Bước 1 (Nhận diện hộp nguồn bằng sơ đồ Nguồn dòng tương đương Norton):</b> Thay vì mô hình nối tiếp Thévenin, ta biểu diễn hộp nguồn hai cực bằng nguồn dòng ngắn mạch không đổi <code>I<sub>N</sub></code> mắc song song với nội dẫn nạp <code>G<sub>N</sub></code> (đơn vị <code>S = Ω⁻¹</code>), thỏa mãn phương trình dòng nút đầu ra <code>I = I<sub>N</sub> − G<sub>N</sub> · U</code>. Thay hai cặp số liệu đo <code>(0.5 A; 10.0 V)</code> và <code>(2.5 A; 2.0 V)</code> vào phương trình để xác định cặp tham số Norton:</p>',
        '<div class="math-block">G<sub>N</sub> = <span class="m-frac"><span class="num">I₂ − I₁</span><span class="den">U₁ − U₂</span></span> = <span class="m-frac"><span class="num">2.5 − 0.5</span><span class="den">10.0 − 2.0</span></span> = 0.25 S; &nbsp; I<sub>N</sub> = I₂ + G<sub>N</sub> · U₂ = 2.5 + 0.25 × 2.0 = 3.0 A</div>',
        '<p><b>Bước 2 (Cân bằng dòng nút Norton với linh kiện phi tuyến theo biến x = √U):</b> Với linh kiện bán dẫn có đặc tuyến <code>U = I²</code> (<code>I ≥ 0</code>), dòng điện qua linh kiện biểu diễn theo điện áp là <code>I = √U</code>. Đặt ẩn phụ <code>x = √U ≥ 0</code> (suy ra <code>U = x²</code>), phương trình cân bằng dòng tại nút ra <code>I + G<sub>N</sub> · U = I<sub>N</sub></code> trở thành:</p>',
        '<div class="math-block">x + 0.25 · x² = 3.0 &nbsp; ⇔ &nbsp; x² + 4x − 12 = 0 &nbsp; ⇔ &nbsp; (x − 2)(x + 6) = 0</div>',
        '<p><b>Bước 3 (Xác định điểm làm việc ổn định và tính công suất tiêu thụ):</b> Vì <code>x = √U ≥ 0</code>, nghiệm vật lí duy nhất là <code>x = 2.0</code>, cho ngay <code>U = x² = 4.0 V</code> và <code>I = x = 2.0 A</code> (nằm ngay điểm chia trong đoạn đo <code>[2.0 V; 10.0 V]</code> theo tỉ lệ <code>1 : 3</code>). Công suất điện tiêu thụ trên linh kiện phi tuyến bằng:</p>',
        '<div class="math-block">P = U × I = x³ = 2.0³ = 8 W</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Công suất điện tiêu thụ trên linh kiện phi tuyến tại chế độ ổn định là <code>P = 8 W</code>.</p>'
      ].join('\n')
    },
    '207-2': {
      tab: 'Cách 3: Thay quả cân bằng cột nước đệm đẳng trọng',
      title: 'Quy đổi quả cân trên pít-tông nhẹ thành cột nước tương đương 30 cm và giải độ lún – dâng từng nhánh',
      html: [
        '<p><b>Bước 1 (Thay thế quả cân m bằng cột nước đệm có cùng trọng lượng trong nhánh S₁):</b> Vì pít-tông 1 mỏng, khối lượng không đáng kể và trượt không ma sát trong nhánh trụ tiết diện <code>S₁ = 40 cm²</code>, tác dụng nén thẳng đứng của quả cân <code>m = 1.20 kg = 1200 g</code> lên mặt nước hoàn toàn tương đương với việc nhấc quả cân ra rồi rót lên phía trên màng pít-tông 1 một lượng nước nguyên chất (<code>D = 1.00 g/cm³</code>) nặng đúng <code>1200 g</code> (thể tích <code>V<sub>đệm</sub> = 1200 cm³</code>), tạo thành cột nước đệm cao:</p>',
        '<div class="math-block">h<sub>đệm</sub> = <span class="m-frac"><span class="num">V<sub>đệm</sub></span><span class="den">S₁</span></span> = <span class="m-frac"><span class="num">1200 cm³</span><span class="den">40 cm²</span></span> = 30 cm</div>',
        '<p><b>Bước 2 (Áp dụng tính chất mặt thoáng ngang bằng của bình thông nhau đồng chất):</b> Khi đó toàn bộ hai nhánh đều chỉ chứa duy nhất nước nguyên chất có mặt trên thông với khí quyển (hai pít-tông không trọng lượng đóng vai trò vách màng mỏng tự do). Ở trạng thái cân bằng tĩnh, mặt thoáng trên cùng của cột nước đệm nhánh 1 bắt buộc phải nằm trên cùng một mặt phẳng ngang với pít-tông nhẹ ở nhánh 2.</p>',
        '<p><b>Bước 3 (Kiểm chứng tường minh độ lún x₁, độ dâng x₂ và chốt hiệu độ cao Δh):</b> Gọi <code>x₁</code> là độ hạ thấp của pít-tông 1 và <code>x₂</code> là độ dâng lên của pít-tông 2 so với mức ngang ban đầu. Bảo toàn thể tích nước dưới màng (<code>40 · x₁ = 60 · x₂</code>) kết hợp với điều kiện hai mặt thoáng ngang nhau (<code>−x₁ + 30 = +x₂</code>) cho tường minh <code>x₁ = 18 cm</code> và <code>x₂ = 12 cm</code>, nên khoảng cách thẳng đứng giữa hai pít-tông là:</p>',
        '<div class="math-block">Δh = x₁ + x₂ = 18 + 12 = h<sub>đệm</sub> = 30 cm</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Khi cân bằng tĩnh trở lại, hai pít-tông chênh lệch độ cao một đoạn <code>Δh = 30 cm</code>.</p>'
      ].join('\n')
    },

    '207-3': {
      tab: 'Cách 3: Quan điểm Lagrange kéo dãn nút trụ nước màu',
      title: 'Theo dõi độ kéo dãn chiều dài đẳng tích của một nút trụ nước nhuộm màu khi đi qua chỗ thắt',
      html: [
        '<p><b>Bước 1 (Tính chiều dài kéo dãn của một nút trụ nước nhuộm màu không nén được):</b> Thay vì xét lưu lượng qua mặt cắt cố định, ta theo dõi một lượng nước xác định được nhuộm màu có dạng hình trụ ngắn chiều dài <code>ℓ₁ = 10.0 cm = 0.100 m</code> nằm lấp đầy đoạn ống rộng (<code>d₁ = 6.0 cm</code>). Khi toàn bộ lượng nước màu này trôi hết sang đoạn vòi hẹp (<code>d₂ = 2.0 cm</code>), thể tích hình trụ của nó bảo toàn nguyên vẹn nên chiều dài dọc trục của khối nước màu bị kéo dãn thành <code>ℓ₂</code>:</p>',
        '<div class="math-block"><span class="m-frac"><span class="num">π · d₁²</span><span class="den">4</span></span> × ℓ₁ = <span class="m-frac"><span class="num">π · d₂²</span><span class="den">4</span></span> × ℓ₂ &nbsp; ⇒ &nbsp; ℓ₂ = ℓ₁ × <span class="m-frac"><span class="num">d₁²</span><span class="den">d₂²</span></span> = 0.100 × <span class="m-frac"><span class="num">6.0²</span><span class="den">2.0²</span></span> = 0.900 m</div>',
        '<p><b>Bước 2 (Xác định khoảng thời gian chuyển tiếp chung Δt qua vùng thu hẹp):</b> Bắt đầu tính giờ khi mặt đầu của nút nước màu vừa chạm miệng vòi hẹp cho tới khi mặt đuôi của nó ở ống rộng vừa lọt hết qua vùng thu hẹp. Mặt đuôi đi hết quãng đường <code>ℓ₁ = 0.100 m</code> với tốc độ <code>v₁ = 0.80 m/s</code> trong khoảng thời gian <code>Δt = ℓ₁ ÷ v₁ = 0.100 ÷ 0.80 = 0.125 s</code>.</p>',
        '<p><b>Bước 3 (Suy ra tốc độ dòng chảy v₂ trong đoạn vòi hẹp):</b> Trong đúng khoảng thời gian <code>Δt = 0.125 s</code> đó, mặt đầu của khối nước màu ở trong vòi hẹp đã phải chạy tiến về phía trước trọn vẹn chiều dài dãn <code>ℓ₂ = 0.900 m</code>:</p>',
        '<div class="math-block">v₂ = <span class="m-frac"><span class="num">ℓ₂</span><span class="den">Δt</span></span> = <span class="m-frac"><span class="num">0.900 m</span><span class="den">0.125 s</span></span> = 7.2 m/s</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Tốc độ trung bình của dòng nước qua đoạn vòi hẹp là <code>v₂ = 7.2 m/s</code>.</p>'
      ].join('\n')
    },

    '207-4': {
      tab: 'Cách 3: Phương pháp tách phao băng lơ lửng 100% ôm bi',
      title: 'Chia ảo tảng đá thành phần tự nổi trung hòa mực nước và phần phao băng ngập 100% giữ viên bi lơ lửng',
      html: [
        '<p><b>Bước 1 (Phân tách ảo khối nước đá thành Phao cứu hộ A và Đá tự nổi B):</b> Thể tích của viên bi hợp kim là <code>V<sub>k</sub> = m<sub>k</sub> ÷ D<sub>k</sub> = 160 g ÷ (8.00 g/cm³) = 20.0 cm³</code>. Trước khi đá tan, ta tưởng tượng chia khối nước đá thành hai phần: Phần <code>A</code> là lượng đá tối thiểu ôm chặt viên bi sao cho cụm <code>{Phao A + Viên bi}</code> có khối lượng riêng trung bình đúng bằng nước ngọt (<code>D<sub>n</sub> = 1.00 g/cm³</code>) và nằm lơ lửng ngập <code>100%</code> ngay dưới mặt nước; Phần <code>B</code> là phần đá dư còn lại tự nổi độc lập trên mặt nước.</p>',
        '<p><b>Bước 2 (Loại bỏ Phần B và lập đẳng thức thể tích của cụm lơ lửng A):</b> Phần đá nguyên chất <code>B</code> tự nổi khi tan thành nước sẽ có thể tích đúng bằng phần chìm ban đầu của chính nó nên không làm mực nước thay đổi. Với cụm <code>{Phao A (khối lượng m<sub>A</sub>, thể tích V<sub>A</sub>) + Viên bi}</code> ngập hoàn toàn ở trạng thái lơ lửng, điều kiện cân bằng Archimedes cho:</p>',
        '<div class="math-block">D<sub>n</sub> · (V<sub>A</sub> + V<sub>k</sub>) = m<sub>A</sub> + m<sub>k</sub> &nbsp; ⇒ &nbsp; V<sub>A</sub> + V<sub>k</sub> = <span class="m-frac"><span class="num">m<sub>A</sub></span><span class="den">D<sub>n</sub></span></span> + <span class="m-frac"><span class="num">160 g</span><span class="den">1.00 g/cm³</span></span> = V<sub>nước,A</sub> + 160.0 cm³</div>',
        '<p><b>Bước 3 (Tính độ hụt thể tích chiếm chỗ dưới mặt nước và độ hạ ΔH):</b> Trước khi tan, cụm <code>A</code> chiếm chỗ trong lòng nước là <code>V<sub>trước</sub> = V<sub>A</sub> + V<sub>k</sub> = V<sub>nước,A</sub> + 160.0 cm³</code>; sau khi tan, phao <code>A</code> biến thành <code>V<sub>nước,A</sub></code> còn viên bi chìm dưới đáy chỉ chiếm <code>V<sub>k</sub> = 20.0 cm³</code>. Độ giảm thể tích tổng cộng dưới mặt nước chia cho tiết diện bình <code>S = 70 cm²</code> cho ngay:</p>',
        '<div class="math-block">ΔV = 160.0 − 20.0 = 140.0 cm³ &nbsp; ⇒ &nbsp; ΔH = <span class="m-frac"><span class="num">140.0 cm³</span><span class="den">70 cm²</span></span> = 2.0 cm = 20 mm</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Mực nước trong bình hạ xuống một đoạn <code>ΔH = 20 mm</code>.</p>'
      ].join('\n')
    },

    '208-2': {
      tab: 'Cách 3: Bảo toàn công suất nguồn âm tuyệt đối qua mặt cầu',
      title: 'Giải tường minh cường độ âm (W/m²) và tổng công suất nguồn điểm P_âm qua mặt cầu Gauss 4πr²',
      html: [
        '<p><b>Bước 1 (Xác định giá trị tuyệt đối của cường độ âm tại A và tại B theo W/m²):</b> Từ định nghĩa mức cường độ âm <code>L = 10 · log₁₀(I ÷ I₀)</code> với cường độ âm chuẩn <code>I₀ = 1.0 × 10⁻¹² W/m²</code>, ta tính trực tiếp mật độ dòng năng lượng sóng âm tại điểm <code>A</code> (<code>L<sub>A</sub> = 80 dB</code>) và mật độ mục tiêu tại điểm <code>B</code> (<code>L<sub>B</sub> = 60 dB</code>):</p>',
        '<div class="math-block">I<sub>A</sub> = 1.0 × 10⁻¹² × 10⁸ = 1.0 × 10⁻⁴ W/m²; &nbsp; I<sub>B</sub> = 1.0 × 10⁻¹² × 10⁶ = 1.0 × 10⁻⁶ W/m²</div>',
        '<p><b>Bước 2 (Tính công suất phát âm toàn phần P_âm của nguồn qua mặt cầu bán kính r_A):</b> Vì nguồn phát đẳng hướng trong môi trường không hấp thụ âm, toàn bộ công suất cơ học <code>P<sub>âm</sub></code> của nguồn truyền đều qua mặt cầu tâm nguồn bán kính <code>r<sub>A</sub> = 3.0 m</code> (diện tích mặt cầu <code>S<sub>A</sub> = 4π · r<sub>A</sub>² = 36π m²</code>):</p>',
        '<div class="math-block">P<sub>âm</sub> = I<sub>A</sub> × S<sub>A</sub> = (1.0 × 10⁻⁴) × 36π = 3.6π × 10⁻³ W</div>',
        '<p><b>Bước 3 (Tìm bán kính mặt cầu r_B từ diện tích phân bố S_B):</b> Tại khoảng cách <code>r<sub>B</sub></code>, cùng công suất nguồn <code>P<sub>âm</sub> = 3.6π × 10⁻³ W</code> trải đều trên diện tích mặt cầu <code>S<sub>B</sub> = 4π · r<sub>B</sub>²</code> tạo nên cường độ <code>I<sub>B</sub> = 1.0 × 10⁻⁶ W/m²</code>:</p>',
        '<div class="math-block">4π · r<sub>B</sub>² = <span class="m-frac"><span class="num">P<sub>âm</sub></span><span class="den">I<sub>B</sub></span></span> = <span class="m-frac"><span class="num">3.6π × 10⁻³</span><span class="den">1.0 × 10⁻⁶</span></span> = 3600π m² &nbsp; ⇒ &nbsp; r<sub>B</sub> = √900 = 30 m</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Người quan sát phải lùi ra tới vị trí cách nguồn âm <code>r<sub>B</sub> = 30 m</code>.</p>'
      ].join('\n')
    },

    '208-3': {
      tab: 'Cách 3: Phương trình giao thoa lượng giác & Tốc độ pha ω/k',
      title: 'Tổng hợp hàm sóng tới – sóng phản xạ từ điều kiện biên cứng u(0, t) = 0 để giải số sóng k',
      html: [
        '<p><b>Bước 1 (Thiết lập hàm biên độ giao thoa từ điều kiện biên cứng tại mặt nước):</b> Chọn gốc tọa độ <code>x = 0</code> tại mặt nước đáy cột khí và trục <code>Ox</code> hướng thẳng đứng lên miệng ống (<code>x = ℓ₁ = 0.200 m</code>). Với âm thoa tần số <code>f = 425 Hz</code>, tần số góc của sóng là <code>ω = 2π · f = 850π rad/s</code> và số sóng góc là <code>k = ω ÷ v</code>. Vì lớp khí sát mặt nước bị chặn đứng yên (<code>u(0, t) = 0</code> với mọi <code>t</code>), chồng chập sóng tới <code>A · cos(ωt + kx)</code> và sóng phản xạ ngược pha <code>−A · cos(ωt − kx)</code> cho phương trình dao động phần tử khí:</p>',
        '<div class="math-block">u(x, t) = −2A · sin(k · x) · sin(ω · t) &nbsp; ⇒ &nbsp; A<sub>bđ</sub>(x) = 2A · |sin(k · x)|</div>',
        '<p><b>Bước 2 (Tìm số sóng góc k từ cực đại cộng hưởng đầu tiên tại miệng ống):</b> Khi nâng ống tăng dần chiều dài <code>ℓ</code> từ <code>0</code>, âm cộng hưởng vang to nhất lần đầu tiên khi miệng hở (<code>x = ℓ₁ = 0.200 m</code>) đạt bụng dao động đầu tiên ứng với nghiệm dương nhỏ nhất của <code>|sin(k · ℓ₁)| = 1</code>:</p>',
        '<div class="math-block">k · ℓ₁ = <span class="m-frac"><span class="num">π</span><span class="den">2</span></span> &nbsp; ⇒ &nbsp; k = <span class="m-frac"><span class="num">π</span><span class="den">2 × 0.200</span></span> = 2.50π rad/m</div>',
        '<p><b>Bước 3 (Xác định tốc độ truyền âm từ hệ thức tán sắc v = ω ÷ k):</b> Chia tần số góc <code>ω</code> cho số sóng góc <code>k</code> để thu được tốc độ pha của sóng âm trong không khí:</p>',
        '<div class="math-block">v = <span class="m-frac"><span class="num">ω</span><span class="den">k</span></span> = <span class="m-frac"><span class="num">850π rad/s</span><span class="den">2.50π rad/m</span></span> = 340 m/s</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Tốc độ truyền âm trong không khí đo được là <code>v = 340 m/s</code>.</p>'
      ].join('\n')
    },

    '208-4': {
      tab: 'Cách 3: Hình học nén – giãn khoảng cách hai mặt sóng cầu',
      title: 'Tính trực tiếp bước sóng thực trong không khí phía trước và phía sau xe để suy ra độ hụt Δf',
      html: [
        '<p><b>Bước 1 (Tính quãng đường mặt sóng lan truyền và độ dời xe trong một chu kỳ còi T₀):</b> Xét hai đỉnh sóng âm liên tiếp được còi xe phát ra cách nhau một chu kỳ riêng <code>T₀ = 1 ÷ f₀ = 1 ÷ 864 s</code>. Trong khoảng thời gian <code>T₀</code> này, mặt cầu đỉnh sóng thứ nhất lan rộng trong không khí với bán kính <code>λ₀ = v · T₀ = 340 ÷ 864 m</code>, đồng thời xe cứu thương chạy tiến về phía trước một đoạn <code>Δx = v<sub>s</sub> · T₀ = 20 ÷ 864 m</code> rồi mới phát mặt sóng thứ hai.</p>',
        '<p><b>Bước 2 (Xác định bước sóng không gian thực tế ở phía trước mũi xe và sau đuôi xe):</b> Sự lệch tâm giữa hai mặt cầu sóng làm khoảng cách vật lí giữa hai đỉnh sóng liên tiếp trong không khí bị nén ngắn lại ở phía trước xe (<code>λ<sub>tiến</sub></code>) và kéo giãn ra ở phía sau xe (<code>λ<sub>lùi</sub></code>):</p>',
        '<div class="math-block">λ<sub>tiến</sub> = λ₀ − Δx = <span class="m-frac"><span class="num">340 − 20</span><span class="den">864</span></span> = <span class="m-frac"><span class="num">10</span><span class="den">27</span></span> m; &nbsp; λ<sub>lùi</sub> = λ₀ + Δx = <span class="m-frac"><span class="num">340 + 20</span><span class="den">864</span></span> = <span class="m-frac"><span class="num">5</span><span class="den">12</span></span> m</div>',
        '<p><b>Bước 3 (Tính trực tiếp độ giảm số đỉnh sóng đập vào tai người đứng yên mỗi giây):</b> Vì cả hai đoàn sóng đều trôi qua tai người đứng yên với cùng tốc độ âm <code>v = 340 m/s</code>, độ chênh bước sóng <code>λ<sub>lùi</sub> − λ<sub>tiến</sub> = 5 ÷ 12 − 10 ÷ 27 = 5 ÷ 108 m</code> tạo ra độ nhảy giảm tần số:</p>',
        '<div class="math-block">Δf = v × <span class="m-frac"><span class="num">λ<sub>lùi</sub> − λ<sub>tiến</sub></span><span class="den">λ<sub>tiến</sub> · λ<sub>lùi</sub></span></span> = 340 × <span class="m-frac"><span class="num">5 ÷ 108</span><span class="den">(10 ÷ 27) × (5 ÷ 12)</span></span> = 340 × <span class="m-frac"><span class="num">3</span><span class="den">10</span></span> = 102 Hz</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Độ giảm tần số âm thanh khi xe cứu thương vượt qua người quan sát là <code>Δf = 102 Hz</code>.</p>'
      ].join('\n')
    },

    '209-2': {
      tab: 'Cách 3: Cân bằng mômen dương quanh tiếp điểm mép đĩa K',
      title: 'Chọn trục quay tại tiếp điểm trong K trên vành đĩa để mọi cánh tay đòn đều dương cùng chiều',
      html: [
        '<p><b>Bước 1 (Thiết lập tỉ lệ trọng lượng theo diện tích và đặt trục mômen tại tiếp điểm K):</b> Gọi <code>K</code> là tiếp điểm trong giữa đường tròn lỗ khoét (bán kính <code>r = 12.0 cm</code>, tâm <code>O₁</code>) và vành đĩa tròn lớn (bán kính <code>R = 24.0 cm = 2r</code>, tâm <code>O</code>). Vì bản mỏng đồng chất và có bề dày đều nên trọng lượng tỉ lệ thuận với bình phương bán kính: nếu gọi trọng lượng miếng tròn nhỏ bị khoét là <code>p</code> thì trọng lượng đĩa tròn lớn nguyên vẹn là <code>4p</code>, và trọng lượng phần hình trăng khuyết còn lại là <code>4p − p = 3p</code>.</p>',
        '<p><b>Bước 2 (Viết phương trình bảo toàn mômen trọng lực đối với tiếp điểm vành K):</b> Khi đặt đĩa nằm ngang và lấy mômen đối với trục đi qua tiếp điểm <code>K</code> ở mép phải, cả ba trọng tâm <code>O₁</code> (cách <code>K</code> đoạn <code>KO₁ = r = 12.0 cm</code>), <code>O</code> (cách <code>K</code> đoạn <code>KO = R = 24.0 cm</code>) và <code>G</code> (cách <code>K</code> đoạn <code>KG</code>) đều nằm về cùng một phía trên tia đối xứng <code>KO</code> nên không cần dùng dấu âm:</p>',
        '<div class="math-block">(4p) × KO = (3p) × KG + p × KO₁ &nbsp; ⇒ &nbsp; 4 × 24.0 = 3 · KG + 1 × 12.0</div>',
        '<p><b>Bước 3 (Giải khoảng cách KG và trừ đoạn KO để thu được OG):</b> Chia hai vế cho trọng lượng đơn vị <code>p</code> rồi giải trực tiếp khoảng cách từ tiếp điểm mép tới trọng tâm mới:</p>',
        '<div class="math-block">KG = <span class="m-frac"><span class="num">96.0 − 12.0</span><span class="den">3</span></span> = 28.0 cm &nbsp; ⇒ &nbsp; OG = KG − KO = 28.0 − 24.0 = 4 cm</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Khoảng cách từ tâm hình học ban đầu <code>O</code> đến trọng tâm <code>G</code> của phần còn lại là <code>OG = 4 cm</code>.</p>'
      ].join('\n')
    },

    '209-3': {
      tab: 'Cách 3: Nguyên lý công ảo & Ngưỡng thế năng khởi điểm lật',
      title: 'So sánh công vi phân của lực đẩy ngang với độ tăng thế năng khối tâm khi thùng xoay góc nhỏ δφ',
      html: [
        '<p><b>Bước 1 (Xác định vi phân quỹ đạo tròn của khối tâm G và mép trên A quanh gờ đáy K):</b> Chọn gốc tọa độ tại gờ chặn cố định <code>K</code> ở mép đáy trước. Khi thùng gỗ đặc đồng chất (<code>m = 40 kg</code>, bề rộng đáy <code>b = 0.60 m</code>, chiều cao <code>h = 1.20 m</code>) còn đứng yên trên sàn, khối tâm <code>G</code> cách mặt phẳng thẳng đứng qua <code>K</code> một khoảng ngang <code>x<sub>G</sub> = b ÷ 2 = 0.30 m</code>, còn điểm đặt lực đẩy ngang <code>A</code> ở mép trên sau nằm ở độ cao <code>y<sub>A</sub> = h = 1.20 m</code>.</p>',
        '<p><b>Bước 2 (Tính độ tăng thế năng trọng trường và công của lực đẩy trong góc xoay vô cùng bé δφ):</b> Giả sử thùng bắt đầu nhấc khỏi mặt sàn và xoay quanh trục gờ <code>K</code> một góc cực nhỏ <code>δφ &gt; 0</code> (rad). Do <code>G</code> dịch chuyển vuông góc với bán kính <code>KG</code>, độ nâng cao thẳng đứng bậc nhất của khối tâm là <code>δy<sub>G</sub> = x<sub>G</sub> · δφ = 0.30 · δφ</code>, đòi hỏi cung cấp thế năng trọng trường <code>δW<sub>t</sub> = m · g · δy<sub>G</sub> = 40 × 10 × 0.30 · δφ = 120 · δφ</code> (J). Cùng lúc đó, mép trên <code>A</code> dịch chuyển theo phương ngang của lực <code>F</code> một đoạn <code>δx<sub>A</sub> = y<sub>A</sub> · δφ = 1.20 · δφ</code>, nhận công cơ học <code>δA<sub>F</sub> = F · δx<sub>A</sub> = 1.20 · F · δφ</code> (J).</p>',
        '<p><b>Bước 3 (Áp điều kiện năng lượng vượt rào khởi điểm lật δA_F ≥ δW_t):</b> Để thùng gỗ bắt đầu tự nhấc rời mặt sàn từ trạng thái nghỉ, công của lực đẩy phải đủ bù đắp độ tăng thế năng ngay từ góc mở đầu tiên:</p>',
        '<div class="math-block">1.20 · F · δφ ≥ 120 · δφ &nbsp; ⇒ &nbsp; F ≥ <span class="m-frac"><span class="num">120</span><span class="den">1.20</span></span> = 100 N &nbsp; ⇒ &nbsp; F<sub>min</sub> = 100 N</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Giá trị tối thiểu của lực đẩy ngang để bắt đầu làm lật thùng gỗ là <code>F<sub>min</sub> = 100 N</code>.</p>'
      ].join('\n')
    },

    '209-4': {
      tab: 'Cách 3: Bảo toàn công nâng khối tâm qua hai thao tác kê gối',
      title: 'Kê nâng lần lượt đầu A rồi đầu B lên cùng độ cao nhỏ Δh để tính vị trí trọng tâm từ thế năng',
      html: [
        '<p><b>Bước 1 (Thực hiện tưởng tượng hai thao tác nâng nối tiếp hai đầu cây lên độ cao nhỏ Δh):</b> Từ mặt đất nằm ngang, xét quy trình nâng đều thân cây dài <code>L = 3.00 m</code> qua hai bước nhỏ liên tiếp với độ cao <code>Δh ≪ L</code>: ở Bước I, giữ đầu <code>B</code> trên đất và dùng lực <code>F<sub>A</sub> = 360 N</code> nâng đầu <code>A</code> lên độ cao <code>Δh</code> (sinh công <code>A₁ = 360 · Δh</code>); ở Bước II, giữ đầu <code>A</code> ở độ cao <code>Δh</code> và dùng lực <code>F<sub>B</sub> = 240 N</code> nâng nốt đầu <code>B</code> từ đất lên độ cao <code>Δh</code> (sinh công <code>A₂ = 240 · Δh</code>).</p>',
        '<p><b>Bước 2 (Tìm trọng lượng toàn phần P từ độ nâng tịnh tiến cả thân cây sau hai bước):</b> Kết thúc cả hai bước, toàn bộ thân cây đã trở lại phương nằm ngang nhưng cao hơn mặt đất đúng đoạn <code>Δh</code> (trọng tâm <code>G</code> được nâng lên <code>Δh</code>). Bảo toàn công cơ học toàn trình <code>A₁ + A₂ = P · Δh</code> cho ngay trọng lượng cây <code>P = 360 + 240 = 600 N</code>.</p>',
        '<p><b>Bước 3 (Đối chiếu thế năng riêng ở Bước I bằng tam giác đồng dạng để tìm AG):</b> Ngay khi kết thúc riêng Bước I (đầu <code>B</code> ở độ cao <code>0</code>, đầu <code>A</code> ở độ cao <code>Δh</code>), theo định lý Thales trên trục thân cây thẳng, trọng tâm <code>G</code> đã được nâng lên độ cao <code>y<sub>G1</sub> = Δh × (BG ÷ L) = Δh × (3.00 − AG) ÷ 3.00</code>. Cân bằng công Bước I với độ tăng thế năng <code>A₁ = P · y<sub>G1</sub></code>:</p>',
        '<div class="math-block">360 · Δh = 600 × Δh × <span class="m-frac"><span class="num">3.00 − AG</span><span class="den">3.00</span></span> &nbsp; ⇒ &nbsp; 3.00 − AG = <span class="m-frac"><span class="num">360</span><span class="den">200</span></span> = 1.80 m &nbsp; ⇒ &nbsp; AG = 1.2 m</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Khoảng cách từ đầu A đến trọng tâm G của thân gỗ là <code>AG = 1.2 m</code>.</p>'
      ].join('\n')
    },
    '210-2': {
      tab: 'Cách 3: Hệ quy chiếu gắn với người đi bộ & Chồng chập dời chỗ',
      title: 'Xét tốc độ lao tới gấp đôi của ảnh đối với người rồi cộng vận tốc kéo theo về hệ quy chiếu mặt đất',
      html: [
        '<p><b>Bước 1 (Xác định tốc độ tiến lại gần của gương trong hệ quy chiếu gắn với người):</b> Chọn hệ quy chiếu gắn chặt với người đi bộ. Vì người đi về phía gương với tốc độ <code>v₁ = 1.5 m/s</code> còn gương tịnh tiến ngược lại về phía người với tốc độ <code>v₂ = 0.5 m/s</code> đối với mặt đất, nên đối với người đi bộ, tấm gương đang tiến thẳng lại gần với tốc độ tương đối:</p>',
        '<div class="math-block">v<sub>G/ng</sub> = v₁ + v₂ = 1.5 + 0.5 = 2.0 m/s</div>',
        '<p><b>Bước 2 (Suy ra tốc độ lao tới của ảnh đối với người từ tính đối xứng gương phẳng):</b> Tại mọi thời điểm, khoảng cách từ người đến ảnh ảo của chính mình luôn gấp đôi khoảng cách từ người đến mặt gương (<code>d<sub>ảnh/ng</sub> = 2 · d<sub>G/ng</sub></code>). Do đó khi mặt gương thu ngắn khoảng cách tới người <code>2.0 m</code> trong mỗi giây, ảnh ảo phải lao thẳng về phía người với tốc độ gấp đôi <code>v<sub>ảnh/ng</sub> = 2 × 2.0 = 4.0 m/s</code> (ngược chiều chuyển động của người).</p>',
        '<p><b>Bước 3 (Chuyển vận tốc ảnh về hệ quy chiếu mặt đất):</b> Vì ảnh lao ngược chiều người đi với tốc độ <code>4.0 m/s</code> so với người, trong khi bản thân người đang tiến về phía trước với tốc độ <code>v₁ = 1.5 m/s</code> so với mặt đất, tốc độ thực của ảnh đối với mặt đất bằng hiệu hai độ lớn ngược chiều:</p>',
        '<div class="math-block">v<sub>ảnh/đất</sub> = v<sub>ảnh/ng</sub> − v₁ = 4.0 − 1.5 = 2.5 m/s</div>',
        '<p>(Kiểm chứng chồng chập trong <code>1 s</code>: riêng người tiến <code>1.5 m</code> làm ảnh lùi <code>1.5 m</code>; riêng gương lùi <code>0.5 m</code> làm ảnh lùi thêm <code>2 × 0.5 = 1.0 m</code>, cộng gộp đúng <code>2.5 m/s</code>!)</p>',
        '<p>✅ <b>Chốt Cách 3:</b> Tốc độ của ảnh người đó qua gương đối với mặt đất là <code>2.5 m/s</code>.</p>'
      ].join('\n')
    },

    '210-3': {
      tab: 'Cách 3: Đếm số họ chùm tia phản xạ thực lọt vào mắt M',
      title: 'Đặt mắt quan sát tổng quát M(30° + ε) trong nêm gương để đếm số đường tia phản xạ hợp lệ Δφ < 180°',
      html: [
        '<p><b>Bước 1 (Định nghĩa thực nghiệm của số ảnh ảo qua số chùm tia phản xạ tới đồng tử mắt):</b> Đặt mắt người quan sát tại vị trí tổng quát <code>M</code> có góc cực <code>φ<sub>M</sub> = 30° + ε</code> (với <code>0° &lt; ε &lt; 30°</code>, tính từ gương <code>G₁</code> ở <code>0°</code> tới gương <code>G₂</code> ở <code>60°</code>). Mỗi ảnh ảo mà mắt nhìn thấy tương ứng 1–1 với đúng một tia sáng thực xuất phát từ <code>S(30°)</code>, phản xạ luân phiên <code>m ≥ 1</code> lần trên hai gương rồi lọt vào mắt <code>M</code>. Khi trải phẳng đường đi của tia, điều kiện để tia cắt mặt trước các vách gương mà không vòng qua sau lưng đỉnh <code>O</code> là hiệu góc cực giữa vị trí trải <code>S<sub>m</sub></code> và mắt <code>M</code> phải nhỏ hơn <code>180°</code>.</p>',
        '<p><b>Bước 2 (Đếm số tia hợp lệ của họ phản xạ lần cuối trên gương G₁):</b> Các vị trí trải của chuỗi phản xạ kết thúc trên gương <code>G₁</code> nằm ở các góc âm <code>φ₁(1) = −30°</code>, <code>φ₁(2) = −90°</code>, <code>φ₁(3) = −150°</code>... Điều kiện nhìn thấy <code>φ<sub>M</sub> − φ₁(m) &lt; 180°</code> (tức <code>30° + ε − φ₁(m) &lt; 180° ⇔ φ₁(m) &gt; −150° + ε</code>) chỉ thỏa mãn với <code>m = 1</code> (<code>−30°</code>) và <code>m = 2</code> (<code>−90°</code>), cho đúng <code>2</code> chùm tia tới mắt (riêng bậc <code>3</code> tại <code>−150°</code> có hiệu góc <code>180° + ε &gt; 180°</code> nên bị khuất sau đỉnh <code>O</code>).</p>',
        '<p><b>Bước 3 (Đếm số tia hợp lệ của họ phản xạ lần cuối trên gương G₂ và cộng tổng):</b> Các vị trí trải kết thúc trên gương <code>G₂</code> nằm ở các góc dương <code>φ₂(1) = +90°</code>, <code>φ₂(2) = +150°</code>, <code>φ₂(3) = +210°</code>, <code>φ₂(4) = +270°</code>... Điều kiện <code>φ₂(m) − (30° + ε) &lt; 180° ⇔ φ₂(m) &lt; 210° + ε</code> nhận trọn vẹn <code>3</code> nghiệm là <code>m = 1</code> (<code>+90°</code>), <code>m = 2</code> (<code>+150°</code>) và cả <code>m = 3</code> (<code>+210°</code>, hiệu góc <code>180° − ε &lt; 180°</code>!):</p>',
        '<div class="math-block">N = N<sub>họ G₁</sub> + N<sub>họ G₂</sub> = 2 + 3 = 5 ảnh</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Hệ hai gương phẳng hợp góc <code>60°</code> tạo ra tổng cộng <code>5</code> ảnh ảo phân biệt của điểm sáng <code>S</code>.</p>'
      ].join('\n')
    },

    '210-4': {
      tab: 'Cách 3: Giải tích tọa độ Đề-các & Đồng nhất thức Lagrange',
      title: 'Gắn hệ trục vuông góc Oxy và chứng minh các số hạng chéo x₀y₀ tự triệt tiêu tuyệt đối trong L²',
      html: [
        '<p><b>Bước 1 (Thiết lập hệ trục tọa độ vuông góc Oxy và tọa độ điểm sáng S bất kỳ):</b> Chọn gốc tọa độ tại giao tuyến <code>O(0; 0)</code>, trục hoành <code>Ox</code> nằm dọc theo mặt gương <code>G₁</code> (góc <code>0°</code>), còn mặt gương <code>G₂</code> nằm trên tia tạo với <code>Ox</code> góc <code>α = 30°</code>. Giả sử điểm sáng đặt tại tọa độ tổng quát <code>S(x₀; y₀)</code> ở giữa hai gương, thỏa mãn hệ thức bán kính:</p>',
        '<div class="math-block">x₀² + y₀² = OS² = 18.0² = 324 cm²</div>',
        '<p><b>Bước 2 (Xác định tọa độ Đề-các của cặp điểm đối xứng S₁ qua Ox và S₂ qua tia 30°):</b> Phép đối xứng qua trục <code>Ox</code> biến <code>S</code> thành <code>S₁(x₀; −y₀)</code> (bảo toàn <code>SM = S₁M</code> với <code>M ∈ G₁</code>). Phép đối xứng qua đường thẳng nghiêng góc <code>30°</code> (góc quay cực gấp đôi <code>2 × 30° = 60°</code> với <code>cos 60° = 1 ÷ 2</code>, <code>sin 60° = √3 ÷ 2</code>) biến <code>S</code> thành <code>S₂</code> (bảo toàn <code>NS = NS₂</code> với <code>N ∈ G₂</code>) có tọa độ:</p>',
        '<div class="math-block">x₂ = <span class="m-frac"><span class="num">x₀ + √3 · y₀</span><span class="den">2</span></span>; &nbsp; &nbsp; y₂ = <span class="m-frac"><span class="num">√3 · x₀ − y₀</span><span class="den">2</span></span></div>',
        '<p><b>Bước 3 (Tính bình phương khoảng cách thẳng S₁S₂² khi tia sáng truyền thẳng hàng):</b> Tia phản xạ khép kín có<code>M, N</code> nằm trên đoạn thẳng nối <code>S₁</code> với <code>S₂</code>, nên tổng chiều dài <code>L = S₁S₂</code> có hiệu tọa độ <code>Δx = x₀ − x₂ = (x₀ − √3 · y₀) ÷ 2</code> và <code>Δy = y₂ − (−y₀) = (√3 · x₀ + y₀) ÷ 2</code>. Bình phương và cộng vế làm hai số hạng chéo <code>±2√3 · x₀y₀</code> triệt tiêu sạch:</p>',
        '<div class="math-block">L² = Δx² + Δy² = <span class="m-frac"><span class="num">(x₀ − √3 · y₀)² + (√3 · x₀ + y₀)²</span><span class="den">4</span></span> = <span class="m-frac"><span class="num">4x₀² + 4y₀²</span><span class="den">4</span></span> = x₀² + y₀² = 18.0² &nbsp; ⇒ &nbsp; L = 18 cm</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Tổng chiều dài đường truyền khép kín của tia sáng là <code>L = 18 cm</code>.</p>'
      ].join('\n')
    },

    '211-2': {
      tab: 'Cách 3: Nguồn tương đương Thévenin của chiết áp có tải',
      title: 'Quy bộ phân áp biến trở về nguồn Thévenin (E_Th, r_Th) để giải độ sụt áp khi mắc tải bóng đèn',
      html: [
        '<p><b>Bước 1 (Xác định suất điện động không tải E_Th của chiết áp tại vị trí x = R_AC):</b> Đặt <code>x = R<sub>AC</sub></code> (<code>0 &lt; x &lt; 18.0 Ω</code>), phần biến trở còn lại là <code>R<sub>CB</sub> = 18.0 − x</code>. Tạm tháo bóng đèn ra khỏi hai chốt <code>A, C</code>: chiết áp trở thành mạch phân áp không tải dưới nguồn <code>U = 12.0 V</code>, cho hiệu điện thế hở mạch (suất điện động Thévenin) tỉ lệ thuận với <code>x</code>:</p>',
        '<div class="math-block">E<sub>Th</sub> = U × <span class="m-frac"><span class="num">x</span><span class="den">R<sub>AB</sub></span></span> = 12.0 × <span class="m-frac"><span class="num">x</span><span class="den">18.0</span></span> = <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> · x &nbsp; (V)</div>',
        '<p><b>Bước 2 (Tính điện trở trong tương đương r_Th của chiết áp nhìn từ hai đầu đèn):</b> Nối tắt nguồn lý tưởng <code>U = 12.0 V</code> (chập cực <code>B</code> trùng với cực <code>A</code>), hai nhánh biến trở <code>R<sub>AC</sub> = x</code> và <code>R<sub>CB</sub> = 18.0 − x</code> mắc song song nhau giữa hai chốt <code>A, C</code>, tạo nên điện trở trong của nguồn phân áp: <code>r<sub>Th</sub> = x · (18.0 − x) ÷ 18.0</code> (Ω).</p>',
        '<p><b>Bước 3 (Áp phương trình sụt áp dưới dòng tải định mức I_đm = 0.50 A của bóng đèn):</b> Khi mắc bóng đèn <code>(6 V – 3 W)</code> hoạt động đúng định mức (<code>U<sub>đm</sub> = 6.0 V</code>, dòng tải <code>I<sub>đm</sub> = 3.0 ÷ 6.0 = 0.50 A</code>) vào nguồn Thévenin, độ sụt áp nội <code>E<sub>Th</sub> − U<sub>đm</sub> = I<sub>đm</sub> · r<sub>Th</sub></code> cho phương trình:</p>',
        '<div class="math-block"><span class="m-frac"><span class="num">2</span><span class="den">3</span></span> · x − 6.0 = 0.50 × <span class="m-frac"><span class="num">x · (18.0 − x)</span><span class="den">18.0</span></span> &nbsp; ⇔ &nbsp; x² + 6x − 216 = 0 &nbsp; ⇒ &nbsp; x = 12 Ω</div>',
        '<p>(Ý nghĩa vật lí: chiết áp hở mạch có áp <code>8.0 V</code> và nội trở <code>4.0 Ω</code>, khi gánh dòng đèn <code>0.50 A</code> bị sụt mất <code>2.0 V</code> còn đúng <code>6.0 V</code>!)</p>',
        '<p>✅ <b>Chốt Cách 3:</b> Điện trở phần <code>R<sub>AC</sub></code> của biến trở cần đặt là <code>12 Ω</code>.</p>'
      ].join('\n')
    },

    '211-3': {
      tab: 'Cách 3: Tuyến tính hóa tốc độ đun 1/t & Ngoại suy điểm chết',
      title: 'Khảo sát hàm bậc nhất tốc độ đun sôi u = 1 ÷ t theo công suất bếp P để ngoại suy ngưỡng u = 0',
      html: [
        '<p><b>Bước 1 (Thiết lập quy luật bậc nhất của tốc độ đun sôi u = 1 ÷ t theo công suất P):</b> Gọi <code>Q₀</code> là nhiệt lượng có ích cố định cần thiết để đun ấm nước từ nhiệt độ phòng tới sôi. Định nghĩa tốc độ đun sôi <code>u = 1 ÷ t</code> (phần ấm nước đun được trong mỗi phút, đơn vị <code>phút⁻¹</code>): từ <code>Q₀ = (P − P<sub>hp</sub>) · t</code> suy ra <code>u(P) = (P − P<sub>hp</sub>) ÷ Q₀</code> là một hàm bậc nhất tuyến tính theo công suất bếp <code>P</code>. Đặc biệt, công suất hao phí <code>P<sub>hp</sub></code> chính là hoành độ ngưỡng chết nơi tốc độ đun bằng không (<code>u = 0</code>, đun vô hạn thời gian ấm vẫn không thể sôi).</p>',
        '<p><b>Bước 2 (Tính tốc độ đun sôi thực nghiệm ứng với hai bếp điện):</b> Từ hai lần đo thực nghiệm trên cùng ấm nước, ta xác định hai điểm thẳng hàng trên đồ thị <code>(P, u)</code>:</p>',
        '<div class="math-block">P₁ = 1000 W &nbsp; ⇒ &nbsp; u₁ = <span class="m-frac"><span class="num">1</span><span class="den">10.0</span></span> = 0.100 phút⁻¹; &nbsp; &nbsp; P₂ = 600 W &nbsp; ⇒ &nbsp; u₂ = <span class="m-frac"><span class="num">1</span><span class="den">20.0</span></span> = 0.050 phút⁻¹</div>',
        '<p><b>Bước 3 (Ngoại suy tuyến tính lùi một bậc đều về ngưỡng u = 0):</b> Nhận thấy khi công suất bếp giảm một bước <code>ΔP = 1000 − 600 = 400 W</code> thì tốc độ đun sôi giảm đúng một nửa từ <code>0.100</code> xuống <code>0.050 phút⁻¹</code> (bước giảm <code>Δu = 0.050 phút⁻¹</code>). Do tính tuyến tính đều, muốn tốc độ đun giảm nốt một bước <code>0.050 phút⁻¹</code> nữa về đúng <code>u = 0</code>, công suất bếp giảm tiếp một bước <code>400 W</code> tính từ <code>600 W</code>:</p>',
        '<div class="math-block">P<sub>hp</sub> = P₂ − ΔP = 600 − 400 = 200 W</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Công suất tỏa nhiệt hao phí trung bình ra môi trường là <code>P<sub>hp</sub> = 200 W</code>.</p>'
      ].join('\n')
    },

    '211-4': {
      tab: 'Cách 3: Duyệt vét cạn miền nguyên hữu hạn của số đèn nối tiếp n',
      title: 'Chặn chặt miền nguyên dương 1 ≤ n ≤ 3 từ điều kiện 6n < 24 V để lập bảng toàn bộ cấu hình khả dĩ',
      html: [
        '<p><b>Bước 1 (Chặn miền giá trị nguyên hữu hạn của số bóng nối tiếp n trên mỗi dãy):</b> Mỗi bóng đèn <code>(6 V – 3 W)</code> sáng bình thường cần điện áp định mức <code>U₀ = 6.0 V</code> và dòng điện định mức <code>I₀ = P₀ ÷ U₀ = 3.0 ÷ 6.0 = 0.50 A</code>. Vì mạng có <code>n</code> bóng đèn ghép nối tiếp trên mỗi nhánh (<code>n</code> nguyên dương) mắc vào nguồn thực <code>E = 24.0 V, r = 2.0 Ω</code> có dòng điện dương (<code>I &gt; 0</code>), hiệu điện thế mạch ngoài bắt buộc thỏa mãn <code>0 &lt; U = 6.0 · n &lt; 24.0 V</code>, suy ra <code>n</code> chỉ có đúng <b>3 giá trị nguyên khả dĩ</b> là <code>n ∈ {1; 2; 3}</code>!</p>',
        '<p><b>Bước 2 (Tính trực tiếp số dãy m và tổng số bóng N = m × n cho cả 3 cấu hình):</b> Với mỗi giá trị <code>n</code>, cường độ dòng mạch chính là <code>I = (24.0 − 6.0 · n) ÷ 2.0 = 12.0 − 3.0 · n</code> (A), kéo theo số nhánh song song nguyên dương <code>m = I ÷ 0.50 = 24 − 6n</code>:</p>',
        '<div class="math-block">n = 1 &nbsp; (U = 6 V, I = 9 A) &nbsp; ⇒ &nbsp; m = 18 dãy &nbsp; ⇒ &nbsp; N₁ = 18 × 1 = 18 bóng</div>',
        '<div class="math-block">n = 2 &nbsp; (U = 12 V, I = 6 A) &nbsp; ⇒ &nbsp; m = 12 dãy &nbsp; ⇒ &nbsp; N₂ = 12 × 2 = 24 bóng</div>',
        '<div class="math-block">n = 3 &nbsp; (U = 18 V, I = 3 A) &nbsp; ⇒ &nbsp; m = 6 dãy &nbsp; ⇒ &nbsp; N₃ = 6 × 3 = 18 bóng</div>',
        '<p><b>Bước 3 (So sánh tập nghiệm rời rạc và kết luận):</b> Phương pháp phân hoạch rời rạc kiểm soát trọn vẹn điều kiện nguyên của cả <code>m</code> và <code>n</code> (kể cả trong các bài toán bẫy không đạt cực trị liên tục), cho thấy cấu hình <code>12</code> dãy × <code>2</code> bóng đạt cực đại tuyệt đối <code>N<sub>max</sub> = 24</code> bóng.</p>',
        '<p>✅ <b>Chốt Cách 3:</b> Nguồn điện có thể thắp sáng bình thường tối đa <code>24</code> bóng đèn.</p>'
      ].join('\n')
    },

    '212-2': {
      tab: 'Cách 3: Phép dựng nửa đường tròn hình học Torricelli (1644)',
      title: 'Dựng nửa đường tròn đường kính H trên thành bình để quy tầm xa về hai lần đường cao tam giác vuông',
      html: [
        '<p><b>Bước 1 (Thiết lập hệ thức nhân hình học giữa độ cao lỗ y và độ sâu lỗ H − y):</b> Tia nước phun ngang từ lỗ ở độ cao <code>y</code> (độ sâu dưới mặt thoáng <code>H − y</code>) có tốc độ đầu Torricelli <code>v₀ = √[2g · (H − y)]</code> và thời gian rơi tự do chạm sàn <code>t = √(2y ÷ g)</code>. Nhân hai đại lượng khử hoàn toàn gia tốc trọng trường <code>g</code>, ta đưa nửa tầm xa ngang <code>x ÷ 2</code> về trung bình nhân hình học:</p>',
        '<div class="math-block"><span class="m-frac"><span class="num">x</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">v₀ · t</span><span class="den">2</span></span> = √[y · (H − y)] &nbsp; ⇔ &nbsp; <span class="m-frac"><span class="num">x</span><span class="den">2</span></span>² = y × (H − y)</div>',
        '<p><b>Bước 2 (Ánh xạ lên đường cao tam giác vuông nội tiếp nửa đường tròn đường kính H):</b> Trên đoạn thẳng thành bình <code>AB = H = 100 cm</code> (chân bình <code>A</code> tại sàn, mặt nước <code>B</code> tại độ cao <code>H</code>), dựng nửa đường tròn tâm <code>I</code> đường kính <code>AB</code> (bán kính <code>R = H ÷ 2 = 50 cm</code>). Từ lỗ phun <code>M</code> (với <code>AM = y</code>, <code>MB = H − y</code>), kẻ tia vuông góc với <code>AB</code> cắt nửa đường tròn tại <code>P</code>. Trong tam giác vuông <code>△APB</code> nội tiếp đường tròn đường kính <code>AB</code>, hệ thức lượng đường cao cho <code>MP² = AM × MB = y · (H − y)</code>, suy ra <code>x = 2 · MP</code>!</p>',
        '<p><b>Bước 3 (Cực đại hóa dây vuông góc MP bằng bán kính R của nửa đường tròn):</b> Mọi đoạn vuông góc <code>MP</code> hạ từ cung nửa đường tròn xuống đường kính đều không vượt quá bán kính <code>R = 50 cm</code> (đạt dấu bằng khi <code>M</code> trùng tâm <code>I</code> ở <code>y = 50 cm</code>):</p>',
        '<div class="math-block">x<sub>max</sub> = 2 · R = H = 100 cm</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Tầm phun xa nằm ngang cực đại trên mặt sàn là <code>x<sub>max</sub> = 100 cm</code>.</p>'
      ].join('\n')
    },

    '212-3': {
      tab: 'Cách 3: Định lý động năng trực tiếp trên phần tử khối lượng Δm',
      title: 'Cân bằng công của hiệu lực áp suất với độ biến thiên động năng của lượng nước Δm không qua Bernoulli',
      html: [
        '<p><b>Bước 1 (Tính độ tăng động năng của một phần tử nước khối lượng Δm khi qua chỗ thắt):</b> Xét một lượng nước nhỏ khối lượng <code>Δm</code> (thể tích không nén được <code>ΔV = Δm ÷ ρ</code> với <code>ρ = 1000 kg/m³</code>) di chuyển từ đoạn ống rộng (<code>S₁ = 20.0 cm²</code>, tốc độ <code>v₁</code>) sang đoạn cổ hẹp nằm ngang (<code>S₂ = 10.0 cm²</code>, tốc độ <code>v₂</code>). Do lưu lượng thể tích bảo toàn nên <code>v₂ = (S₁ ÷ S₂) · v₁ = (20.0 ÷ 10.0) · v₁ = 2 · v₁</code>, kéo theo độ tăng động năng của phần tử <code>Δm</code> (thế năng không đổi trên ống ngang) là:</p>',
        '<div class="math-block">ΔW<sub>đ</sub> = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> · Δm · (v₂² − v₁²) = <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> · Δm · (4v₁² − v₁²) = 1.50 · Δm · v₁²</div>',
        '<p><b>Bước 2 (Tính tổng công cơ học của lực áp suất đẩy phần tử ΔV):</b> Hai ống đo áp hở khí quyển chênh nhau <code>Δh = 15.0 cm = 0.150 m</code> cho biết áp suất tĩnh ở đoạn rộng lớn hơn ở cổ hẹp một lượng <code>Δp = p₁ − p₂ = ρ · g · Δh = 1000 × 10 × 0.150 = 1500 Pa</code>. Khi thể tích <code>ΔV</code> tiến vào vùng rộng (quãng đường <code>Δx₁ = ΔV ÷ S₁</code>) và lùi ra vùng hẹp (<code>Δx₂ = ΔV ÷ S₂</code>), tổng công lực áp suất thực hiện là:</p>',
        '<div class="math-block">A<sub>áp</sub> = (p₁ · S₁) · Δx₁ − (p₂ · S₂) · Δx₂ = (p₁ − p₂) · ΔV = 1500 × <span class="m-frac"><span class="num">Δm</span><span class="den">1000</span></span> = 1.50 · Δm &nbsp; (J)</div>',
        '<p><b>Bước 3 (Áp dụng định lý động năng A_áp = ΔW_đ và khử Δm):</b> Cho hai biểu thức bằng nhau và giản ước <code>1.50 · Δm ≠ 0</code>:</p>',
        '<div class="math-block">1.50 · Δm · v₁² = 1.50 · Δm &nbsp; ⇒ &nbsp; v₁ = 1 m/s</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Tốc độ dòng chảy tại đoạn ống rộng là <code>v₁ = 1 m/s</code>.</p>'
      ].join('\n')
    },

    '212-4': {
      tab: 'Cách 3: Gradien áp suất tuyến tính trong ống tiết diện đều (a_s = 0)',
      title: 'Khai thác gia tốc tiếp tuyến bằng không dọc lòng ống tiết diện đều để truy ngược cột áp 10 kPa/m từ miệng xả',
      html: [
        '<p><b>Bước 1 (Chứng minh áp suất trong lòng ống xi-phông biến thiên thuần túy tuyến tính theo cao độ z):</b> Vì toàn bộ ống xi-phông có tiết diện lòng ống không đổi và dòng nước không nén được chảy dừng ổn định, tốc độ <code>v</code> của mọi hạt nước bên trong suốt chiều dài lòng ống đều bằng nhau (gia tốc tiếp tuyến dọc trục ống bằng không: <code>a<sub>s</sub> = dv ÷ dt = 0</code>!). Theo phương trình động lực học Newton chiếu dọc đường dòng trong ống không ma sát, độ biến thiên áp suất bên trong ống chỉ còn phụ thuộc bậc nhất vào độ cao <code>z</code> với suất giảm cố định <code>γ = ρ · g = 1000 × 10 = 10.0 kPa/m</code> (cứ lên cao <code>1 m</code> trong ống thì áp suất giảm đúng <code>10.0 kPa</code>).</p>',
        '<p><b>Bước 2 (Truy ngược áp suất nội ống từ miệng xả tự do lên mức mặt hồ z = 0):</b> Chọn mốc cao độ <code>z = 0</code> tại mặt hồ. Tại miệng xả tự do ngoài không khí ở <code>z₃ = −3.20 m</code>, áp suất dòng nước bằng áp suất khí quyển <code>p₃ = p₀ = 100 kPa</code>. Đi ngược dọc trong lòng ống lên ngang mức mặt hồ <code>z = 0</code> (cao hơn miệng xả <code>H = 3.20 m</code>), áp suất bên trong lòng ống ở mức <code>z = 0</code> đã hạ xuống còn:</p>',
        '<div class="math-block">p<sub>ống</sub>(0) = p₀ − γ · H = 100 − 10.0 × 3.20 = 68.0 kPa</div>',
        '<p>(Độ hụt <code>32.0 kPa</code> so với mặt hồ ngoài ống chính là phần áp suất đã tiêu tốn ngay tại cửa hút để tăng tốc nước từ đứng yên lên tốc độ <code>v</code>!)</p>',
        '<p><b>Bước 3 (Tính chiều cao leo tối đa lên đỉnh ống trước khi chạm chân không p_min = 0):</b> Từ mức <code>z = 0</code> với quỹ áp suất dư còn lại <code>68.0 kPa</code>, ống chỉ có thể vươn cao thêm tối đa tới khi áp suất giảm hết về <code>0 kPa</code> với tốc độ <code>10.0 kPa/m</code>:</p>',
        '<div class="math-block">h<sub>max</sub> = <span class="m-frac"><span class="num">p<sub>ống</sub>(0) − 0</span><span class="den">γ</span></span> = <span class="m-frac"><span class="num">68.0 kPa</span><span class="den">10.0 kPa/m</span></span> = 6.8 m</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Đỉnh ống xi-phông chỉ được cao hơn mặt hồ tối đa <code>h<sub>max</sub> = 6.8 m</code>.</p>'
      ].join('\n')
    },
    '213-2': {
      tab: 'Cách 3: Hiệu số độ tụ Đi-ốp của hệ ghép sát {Kính + Mắt}',
      title: 'Lập độ tụ tổng trên võng mạc L_vm khi đeo kính trừ độ tụ điều tiết cực đại của mắt viễn để khử 1/L_vm',
      html: [
        '<p><b>Bước 1 (Biểu diễn độ tụ điều tiết tối đa của riêng mắt theo khoảng cách trục nhãn cầu L_vm):</b> Gọi <code>L<sub>vm</sub></code> (m) là khoảng cách cố định từ thủy tinh thể đến võng mạc. Khi chưa đeo kính và mắt điều tiết tối đa để nhìn rõ vật ở điểm cực cận thực <code>OC<sub>C</sub> = 50.0 cm = 0.50 m</code> (tạo ảnh thật rõ nét trên võng mạc cách <code>L<sub>vm</sub></code>), công thức thấu kính cho độ tụ tối đa của riêng thủy tinh thể là:</p>',
        '<div class="math-block">D<sub>mắt,max</sub> = <span class="m-frac"><span class="num">1</span><span class="den">0.50</span></span> + <span class="m-frac"><span class="num">1</span><span class="den">L<sub>vm</sub></span></span> = 2.0 + <span class="m-frac"><span class="num">1</span><span class="den">L<sub>vm</sub></span></span> &nbsp; (dp)</div>',
        '<p><b>Bước 2 (Tính tổng độ tụ yêu cầu để nhìn rõ trang sách ở 25.0 cm trên cùng võng mạc):</b> Khi đeo kính hội tụ sát mắt (<code>ℓ = 0</code>), kính và thủy tinh thể lập thành hệ hai thấu kính mỏng ghép sát có độ tụ tổng <code>D<sub>tổng</sub> = D<sub>kính</sub> + D<sub>mắt,max</sub></code>. Để trang sách ở <code>d = 25.0 cm = 0.25 m</code> hiện ảnh thật đúng trên võng mạc <code>L<sub>vm</sub></code> ở trạng thái điều tiết tối đa, tổng độ tụ cần đạt <code>D<sub>tổng</sub> = (1 ÷ 0.25) + (1 ÷ L<sub>vm</sub>) = 4.0 + (1 ÷ L<sub>vm</sub>)</code> (dp).</p>',
        '<p><b>Bước 3 (Trừ hai biểu thức độ tụ khử 1/L_vm và đổi ra tiêu cự cm):</b> Lấy hiệu hai phương trình trên, khoảng cách giải phẫu <code>1 ÷ L<sub>vm</sub></code> tự triệt tiêu hoàn toàn:</p>',
        '<div class="math-block">D<sub>kính</sub> = D<sub>tổng</sub> − D<sub>mắt,max</sub> = 4.0 − 2.0 = +2.0 dp &nbsp; ⇒ &nbsp; f = <span class="m-frac"><span class="num">100 cm</span><span class="den">2.0</span></span> = 50 cm</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Tiêu cự của thấu kính hội tụ đọc sách cần đeo sát mắt là <code>f = 50 cm</code>.</p>'
      ].join('\n')
    },

    '213-3': {
      tab: 'Cách 3: Giải trực tiếp tọa độ vật d₁ & Tỉ số góc tan α / tan α₀',
      title: 'Xác định tường minh vị trí đặt tiêu bản d₁ = 31/60 cm và lập tỉ số góc trông từ định nghĩa gốc',
      html: [
        '<p><b>Bước 1 (Tìm vị trí ảnh thật trung gian A₁B₁ và vị trí đặt vật d₁ trước vật kính):</b> Khi ngắm chừng ở vô cực, ảnh thật trung gian <code>A₁B₁</code> tạo bởi vật kính (<code>f₁ = 0.50 cm</code>) phải nằm trùng đúng tại tiêu điểm vật <code>F₂</code> của thị kính (<code>f₂ = 2.50 cm</code>), tức cách quang tâm vật kính <code>O₁</code> một đoạn <code>d₁\' = f₁ + δ = 0.50 + 15.0 = 15.50 cm</code>. Công thức thấu kính hội tụ cho tọa độ đặt tiêu bản vật trước vật kính:</p>',
        '<div class="math-block">d₁ = <span class="m-frac"><span class="num">d₁\' × f₁</span><span class="den">d₁\' − f₁</span></span> = <span class="m-frac"><span class="num">15.50 × 0.50</span><span class="den">15.50 − 0.50</span></span> = <span class="m-frac"><span class="num">7.75</span><span class="den">15.00</span></span> = <span class="m-frac"><span class="num">31</span><span class="den">60</span></span> cm</div>',
        '<p><b>Bước 2 (Biểu diễn chiều cao ảnh trung gian h₁ và góc trông ảnh tan α qua thị kính):</b> Với tiêu bản có chiều cao nhỏ bất kỳ <code>h₀</code> (cm), ảnh thật trung gian đặt tại <code>F₂</code> có chiều cao <code>h₁ = h₀ × (d₁\' ÷ d₁) = h₀ × [15.50 ÷ (31 ÷ 60)] = 30 · h₀</code>. Nhìn ảnh này qua thị kính <code>f₂ = 2.50 cm</code>, chùm sáng song song ló vào mắt hợp với trục chính góc <code>α</code> thỏa mãn <code>tan α = h₁ ÷ f₂ = (30 · h₀) ÷ 2.50 = 12 · h₀</code>.</p>',
        '<p><b>Bước 3 (Lập tỉ số với góc trông cực đại mắt trần tại điểm cực cận Đ = 25.0 cm):</b> Khi quan sát trực tiếp tiêu bản bằng mắt trần ở vị trí gần nhất <code>Đ = 25.0 cm</code>, góc trông chuẩn là <code>tan α₀ = h₀ ÷ 25.0 = 0.040 · h₀</code>. Theo định nghĩa gốc của số bội giác:</p>',
        '<div class="math-block">G<sub>∞</sub> = <span class="m-frac"><span class="num">tan α</span><span class="den">tan α₀</span></span> = <span class="m-frac"><span class="num">12 · h₀</span><span class="den">0.040 · h₀</span></span> = 300</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Số bội giác của kính hiển vi khi ngắm chừng ở vô cực là <code>G<sub>∞</sub> = 300</code>.</p>'
      ].join('\n')
    },

    '213-4': {
      tab: 'Cách 3: Tính đường kính đĩa ảnh thật Mặt Trăng tại tiêu diện chung',
      title: 'Xác định kích thước thực π/4 cm của đĩa ảnh Mặt Trăng trong lòng ống kính theo radian rồi chiếu qua thị kính',
      html: [
        '<p><b>Bước 1 (Đổi góc trông tự nhiên sang radian và tính đường kính thực của ảnh Mặt Trăng qua vật kính):</b> Đổi đường kính góc của Mặt Trăng đối với mắt trần sang radian: <code>α₀ = 0.50° = 0.50 × (π ÷ 180) = (π ÷ 360) rad</code>. Hai tia sáng từ hai mép đối diện của Mặt Trăng truyền thẳng qua quang tâm <code>O₁</code> của vật kính (<code>f₁ = 90.0 cm</code>) tạo nên một đĩa ảnh thật tròn nằm ngay trên tiêu diện ảnh <code>F\'₁</code>, có đường kính dài thực tế trong lòng ống kính là:</p>',
        '<div class="math-block">d<sub>ảnh</sub> = f₁ × α₀(rad) = 90.0 × <span class="m-frac"><span class="num">π</span><span class="den">360</span></span> = <span class="m-frac"><span class="num">π</span><span class="den">4</span></span> cm &nbsp; (≈ 0.785 cm)</div>',
        '<p><b>Bước 2 (Xác định góc mở chùm tia ló qua quang tâm thị kính O₂ ở cấu hình vô tiêu):</b> Khi kính thiên văn ngắm chừng ở vô cực, tiêu điểm vật <code>F₂</code> của thị kính trùng khít với tiêu điểm ảnh <code>F\'₁</code> của vật kính, nên đĩa ảnh thật đường kính <code>d<sub>ảnh</sub> = (π ÷ 4) cm</code> nằm cách quang tâm thị kính <code>O₂</code> đúng một khoảng <code>f₂ = 3.0 cm</code>. Trong phép xấp xỉ góc nhỏ, góc trông ảnh Mặt Trăng tính bằng radian qua thị kính là:</p>',
        '<div class="math-block">α(rad) = <span class="m-frac"><span class="num">d<sub>ảnh</sub></span><span class="den">f₂</span></span> = <span class="m-frac"><span class="num">π ÷ 4 cm</span><span class="den">3.0 cm</span></span> = <span class="m-frac"><span class="num">π</span><span class="den">12</span></span> rad</div>',
        '<p><b>Bước 3 (Chuyển đổi góc trông ảnh từ radian về đơn vị độ):</b> Nhân với hệ số quy đổi <code>180° ÷ π</code> (hằng số <code>π</code> tự giản ước tuyệt đối): <code>α = (π ÷ 12) × (180° ÷ π) = 15°</code>.</p>',
        '<p>✅ <b>Chốt Cách 3:</b> Góc trông ảnh của Mặt Trăng qua kính thiên văn là <code>α = 15°</code>.</p>'
      ].join('\n')
    },

    '214-2': {
      tab: 'Cách 3: Cân bằng công suất tức thời & Lưu lượng phun xăng',
      title: 'Thiết lập lưu lượng khối lượng phun nhiên liệu dm/dt tại tốc độ hành trình v rồi tích phân trên thời gian chạy',
      html: [
        '<p><b>Bước 1 (Thiết lập công suất cơ học kéo xe và công suất nhiệt buồng đốt ở tốc độ v):</b> Gọi <code>v &gt; 0</code> (m/s) là tốc độ chạy thẳng đều của ô tô trên đường cao tốc và <code>μ<sub>t</sub> = m ÷ t</code> (kg/s) là lưu lượng khối lượng xăng đốt cháy trong mỗi giây. Để thắng lực cản <code>F<sub>c</sub> = 690 N</code>, công suất cơ học tại bánh xe là <code>P<sub>cơ</sub> = F<sub>c</sub> · v = 690 · v</code> (W), trong khi công suất nhiệt toàn phần do nhiên liệu tỏa ra là <code>P<sub>nhiệt</sub> = q · μ<sub>t</sub> = (4.60 × 10⁷) · μ<sub>t</sub></code> (W).</p>',
        '<p><b>Bước 2 (Giải lưu lượng tiêu thụ nhiên liệu tức thời theo tốc độ xe v):</b> Từ hiệu suất nhiệt tổng thể <code>H = 30% = 0.30</code>, phương trình cân bằng công suất <code>P<sub>cơ</sub> = H · P<sub>nhiệt</sub></code> cho lưu lượng đốt xăng tỉ lệ thuận với tốc độ <code>v</code>:</p>',
        '<div class="math-block">690 · v = 0.30 × (4.60 × 10⁷) · μ<sub>t</sub> &nbsp; ⇒ &nbsp; μ<sub>t</sub> = <span class="m-frac"><span class="num">690</span><span class="den">1.38 × 10⁷</span></span> · v = (5.0 × 10⁻⁵ kg/m) · v</div>',
        '<p><b>Bước 3 (Nhân với tổng thời gian hành trình t = S ÷ v để khử vận tốc v):</b> Trên chặng cao tốc <code>S = 100 km = 1.00 × 10⁵ m</code>, thời gian xe chạy đều là <code>t = S ÷ v</code>. Khối lượng xăng tiêu thụ toàn chặng không phụ thuộc vào giá trị cụ thể của <code>v</code>:</p>',
        '<div class="math-block">m = μ<sub>t</sub> × t = (5.0 × 10⁻⁵ · v) × <span class="m-frac"><span class="num">1.00 × 10⁵</span><span class="den">v</span></span> = 5 kg</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Khối lượng xăng đã tiêu thụ trên chặng đường cao tốc là <code>m = 5 kg</code>.</p>'
      ].join('\n')
    },

    '214-3': {
      tab: 'Cách 3: Tính tự đồng dạng hàm mũ tại chu kỳ bán rã nhiệt',
      title: 'Tích phân hàm mũ suy giảm nhiệt độ dư θ(τ) = θ₁ · e^(−τ/τ₀) và đạo hàm tại mốc bán rã 30 °C',
      html: [
        '<p><b>Bước 1 (Nghiệm giải tích hàm mũ của phương trình vi phân làm nguội Newton):</b> Đặt biến độ dư nhiệt độ so với phòng <code>θ(τ) = t(τ) − t<sub>p</sub></code> (với <code>t<sub>p</sub> = 20.0 °C</code>, tại gốc thời gian <code>τ = 0</code> có <code>θ₁ = 80.0 − 20.0 = 60.0 °C</code>). Phương trình vi phân làm nguội Newton <code>dθ ÷ dτ = −θ ÷ τ₀</code> có nghiệm hàm mũ suy giảm theo thời gian, kéo theo hàm tốc độ giảm nhiệt tức thời <code>r(τ) = −dθ ÷ dτ</code> cũng có cùng quy luật hàm mũ:</p>',
        '<div class="math-block">θ(τ) = θ₁ · e<sup>−τ/τ₀</sup>; &nbsp; &nbsp; r(τ) = <span class="m-frac"><span class="num">θ₁</span><span class="den">τ₀</span></span> · e<sup>−τ/τ₀</sup> = r₁ · e<sup>−τ/τ₀</sup></div>',
        '<p><b>Bước 2 (Xác định thừa số suy giảm mũ tại thời điểm bán rã nhiệt τ*):</b> Khi tách chất lỏng hạ xuống tới <code>t₂ = 50.0 °C</code> ở thời điểm <code>τ*</code>, độ dư nhiệt độ chỉ còn <code>θ(τ*) = 50.0 − 20.0 = 30.0 °C</code>, tức thời điểm <code>τ*</code> chính là một <b>chu kỳ bán rã nhiệt độ dư</b> với thừa số mũ <code>e<sup>−τ*/τ₀</sup> = θ(τ*) ÷ θ₁ = 30.0 ÷ 60.0 = 0.50</code>.</p>',
        '<p><b>Bước 3 (Suy ra tốc độ nguội tức thời tại mốc bán rã):</b> Do tính tự đồng dạng giữa hàm mũ và đạo hàm bậc nhất của chính nó, tốc độ nguội tại <code>τ*</code> cũng giảm đi đúng thừa số <code>0.50</code> so với <code>r₁ = 2.4 °C/phút</code>:</p>',
        '<div class="math-block">r₂ = r(τ*) = r₁ × e<sup>−τ*/τ₀</sup> = 2.4 × 0.50 = 1.2 °C/phút</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Khi nhiệt độ tách chất lỏng xuống tới <code>50.0 °C</code>, tốc độ nguội tức thời là <code>1.2 °C/phút</code>.</p>'
      ].join('\n')
    },

    '214-4': {
      tab: 'Cách 3: Phương pháp nhiệt trở 1 m² & Định mức 1 mm băng',
      title: 'Chia nhiệt lượng thoát qua nhiệt trở 1 m² mặt hồ trong 1 giờ cho ẩn nhiệt đông đặc của lớp băng chuẩn dày 1 mm',
      html: [
        '<p><b>Bước 1 (Tính nhiệt trở dẫn nhiệt của 1 m² mặt băng và lượng nhiệt thoát trong 1 giờ):</b> Xét một ô diện tích chuẩn <code>S = 1.00 m²</code> trên mặt hồ khi lớp băng đang dày <code>x = 8.0 cm = 0.080 m</code> (<code>k = 2.20 W/(m·K)</code>). Nhiệt trở dẫn nhiệt của tấm băng <code>1.00 m²</code> là <code>R<sub>th</sub> = x ÷ (k · S) = 0.080 ÷ 2.20 = 2 ÷ 55 K/W</code>. Dưới hiệu nhiệt độ <code>ΔT = 0 − (−12.0) = 12.0 K</code>, công suất dòng nhiệt truyền lên không khí là <code>P₁ = ΔT ÷ R<sub>th</sub> = 12.0 × 55 ÷ 2 = 330 W</code>, tức tốc độ rút nhiệt tính trên mỗi giờ (<code>3600 s</code>) đạt:</p>',
        '<div class="math-block">Q<sub>giờ</sub> = 330 W × 3600 s/giờ = 1.188 × 10⁶ J/giờ</div>',
        '<p><b>Bước 2 (Tính định mức ẩn nhiệt cần rút để tạo thêm 1.0 mm băng trên diện tích 1 m²):</b> Một lớp băng mới rộng <code>1.00 m²</code> và dày đúng <code>1.0 mm = 1.0 × 10⁻³ m</code> có thể tích <code>V₀ = 1.0 × 10⁻³ m³</code> và khối lượng <code>m₀ = ρ · V₀ = 900 × 10⁻³ = 0.900 kg</code>. Ẩn nhiệt đông đặc phải giải phóng cho mỗi <code>1.0 mm</code> dày thêm là:</p>',
        '<div class="math-block">q<sub>1mm</sub> = m₀ × λ = 0.900 kg × 3.30 × 10⁵ J/kg = 2.97 × 10⁵ J/mm</div>',
        '<p><b>Bước 3 (Chia tốc độ rút nhiệt theo giờ cho định mức nhiệt mỗi milimét băng):</b> Thương số hai đại lượng trên cho ngay tốc độ dày thêm tức thời theo <code>mm/giờ</code>:</p>',
        '<div class="math-block">v<sub>đông</sub> = <span class="m-frac"><span class="num">Q<sub>giờ</sub></span><span class="den">q<sub>1mm</sub></span></span> = <span class="m-frac"><span class="num">1.188 × 10⁶ J/giờ</span><span class="den">2.97 × 10⁵ J/mm</span></span> = 4 mm/giờ</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Tốc độ dày thêm tức thời của lớp băng tại thời điểm đó là <code>4 mm/giờ</code>.</p>'
      ].join('\n')
    },
    '215-2': {
      tab: 'Cách 3: Phân bố dòng nguyên Kirchhoff trên 12 cạnh không chập nút',
      title: 'Gán dòng điện nhánh theo đối xứng hoán vị hai mặt bên và giải hai vòng lưới Kirchhoff cơ sở',
      html: [
        '<p><b>Bước 1 (Phân rã dòng nhánh theo tính đối xứng hoán vị hai mặt chứa cạnh AB):</b> Không cần cắt hay chập nút khối lập phương, xét dòng tổng <code>I</code> đi vào <code>A</code> và đi ra ở <code>B</code>. Cạnh trực tiếp <code>AB</code> mang dòng <code>I₀</code>. Do phép đối xứng qua mặt chéo đi qua cạnh <code>AB</code> hoán vị mặt đáy <code>ABCD</code> với mặt đứng <code>ABB\'A\'</code>, các cặp cạnh đối xứng mang dòng bằng nhau: <code>I<sub>AD</sub> = I<sub>AA\'</sub> = I<sub>CB</sub> = I<sub>B\'B</sub> = i₁</code> và <code>I<sub>DC</sub> = I<sub>A\'B\'</sub> = i₂</code>. Bảo toàn dòng tại <code>D</code> và <code>A\'</code> cho các nhánh nối <code>I<sub>DD\'</sub> = I<sub>A\'D\'</sub> = i₁ − i₂</code>, hai dòng này hợp lại tại <code>D\'</code> tạo dòng <code>I<sub>D\'C\'</sub> = 2 · (i₁ − i₂)</code> rồi chia đều về <code>C</code> và <code>B\'</code>.</p>',
        '<p><b>Bước 2 (Viết Định luật II Kirchhoff cho hai mắt lưới vuông để chốt tỉ lệ dòng nguyên):</b> Vì mọi cạnh đều có cùng <code>R = 12.0 Ω</code>, khử <code>R</code> trên mắt lưới xa <code>D – D\' – C\' – C – D</code> và mắt lưới đáy <code>A – D – C – B – A</code>:</p>',
        '<div class="math-block">(i₁ − i₂) + 2 · (i₁ − i₂) + (i₁ − i₂) − i₂ = 0 &nbsp; ⇒ &nbsp; 4 · i₁ = 5 · i₂</div>',
        '<div class="math-block">I₀ = i₁ + i₂ + i₁ = 2 · i₁ + i₂</div>',
        '<p>Chọn bộ nghiệm chuẩn hóa số nguyên nhỏ nhất <code>i₁ = 5 A</code>, <code>i₂ = 4 A</code>, suy ra ngay dòng qua cạnh trực tiếp là <code>I₀ = 2 × 5 + 4 = 14 A</code> (cạnh đáy xa <code>D\'C\'</code> mang <code>2 A</code>, bốn cạnh nối mang <code>1 A</code>).</p>',
        '<p><b>Bước 3 (Tính tổng dòng tại đỉnh A và suy ra điện trở tương đương R_AB):</b> Tổng dòng đi vào cực <code>A</code> là <code>I = I₀ + 2 · i₁ = 14 + 10 = 24 A</code> ứng với hiệu điện thế <code>U<sub>AB</sub> = I₀ · R = 14 × 12.0 = 168 V</code>:</p>',
        '<div class="math-block">R<sub>AB</sub> = <span class="m-frac"><span class="num">U<sub>AB</sub></span><span class="den">I</span></span> = <span class="m-frac"><span class="num">14 · R</span><span class="den">24</span></span> = <span class="m-frac"><span class="num">7</span><span class="den">12</span></span> × 12.0 = 7 Ω</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Điện trở tương đương của khối lập phương giữa hai đỉnh kề nhau là <code>R<sub>AB</sub> = 7 Ω</code>.</p>'
      ].join('\n')
    },

    '215-3': {
      tab: 'Cách 3: Quy tắc trung bình cộng điện thế điều hòa Laplace',
      title: 'Đặt điện thế phản xứng V_A = +6 V, V_C = −6 V và giải thế 8 đỉnh bằng trung bình cộng 3 lân cận',
      html: [
        '<p><b>Bước 1 (Đặt thế nguồn phản xứng và thiết lập quy tắc trung bình cộng điều hòa tại nút tự do):</b> Gán điện thế đối xứng dấu cho hai cực nguồn tại hai đỉnh đường chéo mặt đáy là <code>V<sub>A</sub> = +6.0 V</code> và <code>V<sub>C</sub> = −6.0 V</code> (hiệu điện thế nguồn <code>U<sub>AC</sub> = 12.0 V</code>). Vì tất cả 12 cạnh đều có cùng điện trở <code>R = 12.0 Ω</code>, phương trình dòng nút Kirchhoff tại mọi đỉnh tự do <code>X</code> (không nối nguồn) rút gọn thành định lý giá trị trung bình Laplace: điện thế tại <code>X</code> bằng trung bình cộng điện thế của 3 đỉnh lân cận nối trực tiếp với nó.</p>',
        '<p><b>Bước 2 (Xác định điện thế của toàn bộ 6 đỉnh tự do còn lại):</b> Phép đổi dấu phản xứng khi hoán vị <code>A ↔ C</code> giữ bất biến mặt phẳng trung trực đi qua <code>B, D, B\', D\'</code>, nên bốn đỉnh này có điện thế bằng không: <code>V<sub>B</sub> = V<sub>D</sub> = V<sub>B\'</sub> = V<sub>D\'</sub> = 0 V</code>. Áp dụng quy tắc trung bình cộng 3 lân cận ngay tại đỉnh <code>A\'</code> (nối với <code>A, B\', D\'</code>):</p>',
        '<div class="math-block">V<sub>A\'</sub> = <span class="m-frac"><span class="num">V<sub>A</sub> + V<sub>B\'</sub> + V<sub>D\'</sub></span><span class="den">3</span></span> = <span class="m-frac"><span class="num">6.0 + 0 + 0</span><span class="den">3</span></span> = +2.0 V &nbsp; (và &nbsp; V<sub>C\'</sub> = −2.0 V)</div>',
        '<p><b>Bước 3 (Tính tổng dòng điện xuất phát từ cực A và suy ra R_AC):</b> Cộng dòng điện chảy ra khỏi cực <code>A</code> trên 3 cạnh <code>AB</code>, <code>AD</code> và <code>AA\'</code> (mỗi cạnh có <code>R = 12.0 Ω</code>):</p>',
        '<div class="math-block">I<sub>A</sub> = <span class="m-frac"><span class="num">6.0 − 0</span><span class="den">12.0</span></span> + <span class="m-frac"><span class="num">6.0 − 0</span><span class="den">12.0</span></span> + <span class="m-frac"><span class="num">6.0 − 2.0</span><span class="den">12.0</span></span> = <span class="m-frac"><span class="num">16.0</span><span class="den">12.0</span></span> = <span class="m-frac"><span class="num">4</span><span class="den">3</span></span> A &nbsp; ⇒ &nbsp; R<sub>AC</sub> = <span class="m-frac"><span class="num">12.0 V</span><span class="den">4 ÷ 3 A</span></span> = 9 Ω</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Điện trở tương đương theo đường chéo mặt bên của khối lập phương là <code>R<sub>AC</sub> = 9 Ω</code>.</p>'
      ].join('\n')
    },

    '215-4': {
      tab: 'Cách 3: Phương pháp dòng điện vòng mắt lưới Maxwell',
      title: 'Thiết lập 2 phương trình thế vòng kín trên hai mắt lưới tam giác △ACD và △CBD để giải trực tiếp dòng chính I',
      html: [
        '<p><b>Bước 1 (Đặt hệ 3 dòng điện vòng độc lập bảo toàn tự động Định luật I Kirchhoff):</b> Gọi <code>I</code> là dòng mạch chính đi từ nguồn <code>U<sub>AB</sub> = 14.0 V</code> vào nút <code>A</code>, <code>J₁</code> là dòng nhánh trên qua <code>R₁ = 6.0 Ω</code> (từ <code>A</code> tới <code>C</code>) và <code>J₂</code> là dòng nhánh trên bên phải qua <code>R₃ = 10.5 Ω</code> (từ <code>C</code> tới <code>B</code>). Khi đó bảo toàn dòng tại mọi nút tự động thỏa mãn với dòng qua cầu <code>I<sub>CD</sub> = J₁ − J₂</code> (qua <code>R₅ = 6.0 Ω</code>), dòng qua <code>R₂ = 12.0 Ω</code> là <code>I − J₁</code> và dòng qua <code>R₄ = 3.0 Ω</code> là <code>I − J₂</code>.</p>',
        '<p><b>Bước 2 (Viết Định luật II Kirchhoff cho hai vòng tam giác kín không nguồn △ACD và △CBD):</b> Tổng độ giảm thế theo chiều kim đồng hồ quanh vòng <code>A – C – D – A</code> và vòng <code>C – B – D – C</code> đều bằng <code>0</code>:</p>',
        '<div class="math-block">6.0 · J₁ + 6.0 · (J₁ − J₂) − 12.0 · (I − J₁) = 0 &nbsp; ⇒ &nbsp; 4 · J₁ − J₂ = 2 · I &nbsp; ⇒ &nbsp; J₂ = 4 · J₁ − 2 · I</div>',
        '<div class="math-block">10.5 · J₂ − 3.0 · (I − J₂) − 6.0 · (J₁ − J₂) = 0 &nbsp; ⇒ &nbsp; −4 · J₁ + 13 · J₂ = 2 · I</div>',
        '<p>Thế <code>J₂ = 4 · J₁ − 2 · I</code> vào phương trình thứ hai được <code>48 · J₁ = 28 · I</code>, suy ra tỉ lệ dòng <code>J₁ = (7 ÷ 12) · I</code> và <code>J₂ = (1 ÷ 3) · I</code>.</p>',
        '<p><b>Bước 3 (Cân bằng hiệu điện thế dọc đường biên dưới A – D – B để tìm I):</b> Tổng độ sụt áp trên <code>R₂</code> và <code>R₄</code> bằng đúng hiệu điện thế nguồn <code>U<sub>AB</sub> = 14.0 V</code>:</p>',
        '<div class="math-block">U<sub>AB</sub> = 12.0 × (I − <span class="m-frac"><span class="num">7</span><span class="den">12</span></span> · I) + 3.0 × (I − <span class="m-frac"><span class="num">1</span><span class="den">3</span></span> · I) = 5.0 · I + 2.0 · I = 7.0 · I = 14.0 V &nbsp; ⇒ &nbsp; I = 2 A</div>',
        '<p>✅ <b>Chốt Cách 3:</b> Cường độ dòng điện chính chạy đi vào nút A là <code>I = 2 A</code>.</p>'
      ].join('\n')
    }
  };

  const list = window.COMPILED_LEVEL_2 || [];
  const slots = [
    ['exam2', 2],
    ['exam3', 3],
    ['exam4', 4]
  ];

  for (let i = 0; i < list.length; i += 1) {
    const p = list[i];
    if (!p || !p.id) continue;
    for (let j = 0; j < slots.length; j += 1) {
      const prop = slots[j][0];
      const idx = slots[j][1];
      const sub = p[prop];
      const entry = VAR_WAY3_L2[String(p.id) + '-' + String(idx)];
      if (sub && entry) {
        sub.thirdWayTab = entry.tab;
        sub.thirdWayTitle = entry.title;
        sub.thirdWayHtml = entry.html;
      }
    }
  }
})();
