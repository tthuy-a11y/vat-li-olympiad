/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v7.0 — CẤP ĐỘ 1 VARIANT WAY-3 PATCH (101..113)
   Bổ sung Cách 3 (thirdWayTab, thirdWayTitle, thirdWayHtml) độc lập bản chất
   cho toàn bộ 39 bài toán biến thể (exam2, exam3, exam4 của Chuyên đề 101..113)
   ========================================================================== */

(function () {
  var H = {
    frac: function (n, d) {
      return '<span class="m-frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
    }
  };

  var VAR_WAY3_L1 = {
    '101-2': {
      tab: 'Cách 3: Diện tích đồ thị v–t',
      title: 'Quy đổi diện tích hình chữ nhật trên đồ thị vận tốc – thời gian sang trọng số thời gian nguyên (4 : 1 : 1)',
      html:
        '<p><b>Bước 1 (Chuẩn hóa đơn vị thời gian nửa chặng sau trên đồ thị <code>v–t</code>):</b> Không cần dùng công thức trung bình điều hòa lồng nhau hay gán trước độ dài <code>MN</code>, ta gọi <code>τ &gt; 0</code> (giờ) là thời gian của mỗi nửa giai đoạn ở chặng sau. Trên mặt phẳng đồ thị vận tốc – thời gian <code>Otv</code>, diện tích dưới đường biểu diễn chính là quãng đường đi được, nên nửa sau quãng đường <code>MN</code> ứng với tổng diện tích hai hình chữ nhật có cùng đáy <code>τ</code> và chiều cao <code>v₂ = 50 km/h</code>, <code>v₃ = 70 km/h</code>:</p>' +
        '<div class="math-block">S<sub>nửa sau</sub> = v₂ τ + v₃ τ = 50 τ + 70 τ = 120 τ &nbsp; (km)</div>' +
        '<p><b>Bước 2 (Tìm tỉ lệ thời gian đi nửa quãng đường đầu từ điều kiện bằng diện tích):</b> Vì nửa quãng đường đầu có độ dài bằng hệt nửa quãng đường sau (<code>S<sub>nửa đầu</sub> = S<sub>nửa sau</sub> = 120 τ</code>) và xe chạy đều ở mức vận tốc thấp hơn <code>v₁ = 30 km/h</code>, nên độ rộng đáy thời gian <code>t₁</code> của hình chữ nhật chặng đầu trên trục hoành được xác định trực tiếp bằng tỉ số diện tích chia chiều cao:</p>' +
        '<div class="math-block">t₁ = ' + H.frac('S<sub>nửa đầu</sub>', 'v₁') + ' = ' + H.frac('120 τ', '30') + ' = 4 τ</div>' +
        '<p><b>Bước 3 (Tính trung bình cộng có trọng số thời gian trên toàn hành trình):</b> Như vậy tổng thời gian đi hết tuyến <code>MN</code> là <code>T = t₁ + τ + τ = 6 τ</code>, trong đó xe dành đúng <code>4</code> phần thời gian chạy ở <code>30 km/h</code>, <code>1</code> phần ở <code>50 km/h</code> và <code>1</code> phần ở <code>70 km/h</code>. Tốc độ trung bình toàn tuyến là trung bình cộng gia quyền theo tỉ lệ thời gian <code>(4 : 1 : 1)</code>:</p>' +
        '<div class="math-block">v<sub>tb</sub> = ' + H.frac('4 × 30 + 1 × 50 + 1 × 70', '4 + 1 + 1') + ' = ' + H.frac('120 + 50 + 70', '6') + ' = ' + H.frac('240', '6') + ' = 40 km/h</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phân tích diện tích đồ thị <code>v–t</code> quy bài toán hỗn hợp về tỉ lệ thời gian nguyên <code>4 : 1 : 1</code>, khẳng định <code>v<sub>tb</sub> = 40 km/h</code>.</p>'
    },

    '101-3': {
      tab: 'Cách 3: Tỉ lệ thức khử trực tiếp v',
      title: 'Thiết lập tỉ lệ thuận quãng đường – thời gian của mũi tàu để khử ẩn vận tốc v ngay từ đầu',
      html:
        '<p><b>Bước 1 (Biểu diễn độ dời thực của mũi tàu trong hai sự kiện theo ẩn duy nhất <code>L</code>):</b> Đổi tốc độ người đi bộ ngược chiều sang đơn vị SI: <code>v₀ = 5.4 ÷ 3.6 = 1.5 m/s</code>. Thay vì giải tìm tốc độ tàu <code>v</code> trước, ta biểu diễn trực tiếp quãng đường tiến lên đối với mặt đất của điểm mốc đầu tàu trong hai khoảng thời gian theo chiều dài tàu <code>L</code> (m):</p>' +
        '<ul><li>Trong <code>t₁ = 8 s</code> vượt người đi bộ ngược chiều: người đó bước lùi về phía đuôi tàu được đoạn <code>s₀ = v₀ t₁ = 1.5 × 8 = 12 m</code>, nên đầu tàu chỉ cần tiến lên đoạn <code>s₁ = L − 12</code> (m) là đuôi tàu vừa rời qua người đó.</li>' +
        '<li>Trong <code>t₂ = 25 s</code> qua cầu dài <code>L<sub>c</sub> = 328 m</code>: đầu tàu phải tiến lên tổng quãng đường <code>s₂ = L + L<sub>c</sub> = L + 328</code> (m).</li></ul>' +
        '<p><b>Bước 2 (Lập tỉ lệ thức đồng dạng của chuyển động thẳng đều khử hoàn toàn <code>v</code>):</b> Vì đoàn tàu giữ nguyên tốc độ không đổi <code>v</code> trong suốt cả hai giai đoạn, quãng đường đầu tàu đi được tỉ lệ thuận chặt chẽ với thời gian tương ứng (<code>s₁ ÷ t₁ = s₂ ÷ t₂</code>):</p>' +
        '<div class="math-block">' + H.frac('L − 12', '8') + ' = ' + H.frac('L + 328', '25') + '</div>' +
        '<p><b>Bước 3 (Giải phương trình bậc nhất một ẩn <code>L</code> &amp; Kiểm chứng chéo):</b> Nhân chéo khử mẫu số để thu gọn trực tiếp về chiều dài đoàn tàu <code>L</code>:</p>' +
        '<div class="math-block">25 × (L − 12) = 8 × (L + 328) ⇔ 25 L − 300 = 8 L + 2624 ⇔ 17 L = 2924 ⇒ L = ' + H.frac('2924', '17') + ' = 172 m</div>' +
        '<p>Kiểm tra ngược: mỗi bên tỉ lệ thức đều cho tốc độ tàu <code>v = (172 − 12) ÷ 8 = 160 ÷ 8 = 20 m/s</code> và <code>(172 + 328) ÷ 25 = 500 ÷ 25 = 20 m/s</code> khớp tuyệt đối.</p>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phương pháp tỉ lệ thức đồng dạng khử ẩn trung gian <code>v</code> cho nghiệm trực tiếp <code>L = 172 m</code>.</p>'
    },

    '101-4': {
      tab: 'Cách 3: Chuỗi hình học von Neumann',
      title: 'Tổng chuỗi cấp số nhân vô hạn các vòng bay con thoi trừ đi phần đuôi đồng dạng 15 phút cuối',
      html:
        '<p><b>Bước 1 (Tính tỉ số co khoảng cách qua một chu trình bay khứ hồi của drone):</b> Ta giải trực tiếp theo hướng tổng chuỗi con thoi của John von Neumann nếu drone bay tới tận lúc hai xe chạm nhau! Xuất phát từ khoảng cách đầu <code>d₀ = 96 km</code>: ở lượt bay đi từ xe tải (<code>v₁ = 28 km/h</code>) sang xe khách (<code>v₂ = 36 km/h</code>), tốc độ khép là <code>u + v₂ = 60 + 36 = 96 km/h</code> nên lượt đi mất <code>τ₁ = 96 ÷ 96 = 1.0 giờ</code>, lúc đó hai xe còn cách nhau <code>d\' = 96 − (28 + 36) × 1.0 = 32 km</code> (co theo tỉ số <code>1/3</code>). Ở lượt quay về gặp xe tải, tốc độ khép là <code>u + v₁ = 60 + 28 = 88 km/h</code> nên mất <code>τ\'₁ = 32 ÷ 88 = 4/11 giờ</code>, khoảng cách hai xe lại co tiếp còn <code>32 − 64 × (4/11) = 96/11 km</code> (co thêm tỉ số <code>3/11</code>).</p>' +
        '<p><b>Bước 2 (Cộng tổng chuỗi cấp số nhân lùi vô hạn tới điểm gặp):</b> Sau mỗi vòng khứ hồi trọn vẹn, khoảng cách hai xe và quãng đường bay mỗi vòng của drone đều giảm đều theo công bội không đổi <code>q = (1/3) × (3/11) = 1/11 &lt; 1</code>, với quãng đường vòng đầu tiên là <code>s₁ = 60 × (1 + 4/11) = 900/11 km</code>. Tổng chuỗi vô hạn nếu bay tới lúc hai xe chạm mặt là:</p>' +
        '<div class="math-block">S<sub>max</sub> = ' + H.frac('s₁', '1 − q') + ' = ' + H.frac('900 ÷ 11', '1 − 1 ÷ 11') + ' = ' + H.frac('900', '10') + ' = 90 km</div>' +
        '<p><b>Bước 3 (Trừ phần chuỗi đồng dạng trong 15 phút nghỉ cuối cùng):</b> Khi hai xe còn cách thời điểm gặp nhau <code>Δt₀ = 15 phút = 0.25 giờ</code>, khoảng cách giữa chúng là <code>d<sub>cuối</sub> = (28 + 36) × 0.25 = 16 km</code>, bằng đúng tỉ lệ đồng dạng <code>k = d<sub>cuối</sub> ÷ d₀ = 16 ÷ 96 = 1/6</code> so với trạng thái đầu. Vì vậy phần hành trình con thoi mà drone đã bỏ qua sau khi đáp xuống nóc xe tải bằng đúng <code>1/6</code> tổng chuỗi <code>S<sub>max</sub></code>:</p>' +
        '<div class="math-block">S = S<sub>max</sub> − ' + H.frac('1', '6') + ' S<sub>max</sub> = ' + H.frac('5', '6') + ' × 90 km = 75 km</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Cộng tường minh chuỗi cấp số nhân vô hạn <code>q = 1/11</code> kết hợp phép co đồng dạng <code>5/6</code> cho kết quả trùng khít <code>S = 75 km</code>.</p>'
    },

    '102-2': {
      tab: 'Cách 3: Hiệu áp suất mặt đáy',
      title: 'Tích hợp trực tiếp hiệu áp suất thủy tĩnh lên mặt đáy dưới và mặt đáy trên của khối lập phương',
      html:
        '<p><b>Bước 1 (Thiết lập biểu thức áp suất thủy tĩnh tại mặt trên và mặt dưới khối gỗ):</b> Thay vì dùng sẵn công thức lực đẩy Archimedes tách rời, ta xét bản chất gốc của lực nổi từ áp suất chất lỏng đè vuông góc lên các mặt khối lập phương cạnh <code>a = 10 cm = 0.10 m</code> (tiết diện ngang <code>S = a²</code>). Gọi <code>z₀</code> là độ sâu từ mặt thoáng lớp dầu (<code>D₂ = 750 kg/m³</code>) tới mặt trên khối gỗ: áp suất hướng xuống tại mặt trên là <code>p<sub>trên</sub> = p₀ + D₂ g z₀</code>. Đi tiếp xuống mặt đáy dưới qua đoạn <code>(a − h)</code> trong dầu và đoạn <code>h</code> trong nước (<code>D₁ = 1000 kg/m³</code>), áp suất hướng lên tại mặt dưới là:</p>' +
        '<div class="math-block">p<sub>dưới</sub> = p₀ + D₂ g z₀ + D₂ g (a − h) + D₁ g h</div>' +
        '<p><b>Bước 2 (Cân bằng độ chênh áp suất thủy tĩnh với áp suất trọng lượng riêng của gỗ):</b> Các áp lực ép ngang lên 4 mặt bên tự triệt tiêu từng đôi đối xứng. Để khối gỗ đặc (<code>D = 850 kg/m³</code>) nằm cân bằng, hiệu áp suất đẩy lên ròng <code>Δp = p<sub>dưới</sub> − p<sub>trên</sub></code> phải bằng đúng áp suất trọng lượng bản thân khối gỗ <code>p<sub>gỗ</sub> = P ÷ S = D g a</code> (chú ý <code>p₀ + D₂ g z₀</code> tự khử sạch):</p>' +
        '<div class="math-block">D₂ g (a − h) + D₁ g h = D g a ⇔ D₂ a + (D₁ − D₂) h = D a</div>' +
        '<p><b>Bước 3 (Giải theo độ chênh khối lượng riêng vượt mức dầu nền):</b> Rút gọn <code>g</code> và chuyển vế <code>D₂ a</code>, ta thấy phần chiều cao <code>h</code> chìm vào nước đóng vai trò bù đắp đúng phần khối lượng riêng gỗ vượt hơn dầu <code>(D − D₂)</code> nhờ độ chênh <code>(D₁ − D₂)</code>:</p>' +
        '<div class="math-block">h = a × ' + H.frac('D − D₂', 'D₁ − D₂') + ' = 10 cm × ' + H.frac('850 − 750', '1000 − 750') + ' = 10 cm × ' + H.frac('100', '250') + ' = 4 cm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Cân bằng trực tiếp hiệu áp suất thủy tĩnh giữa mặt đáy dưới và mặt đáy trên dẫn tới <code>h = 4 cm</code>.</p>'
    },

    '102-3': {
      tab: 'Cách 3: Nguyên lý công ảo',
      title: 'Áp dụng nguyên lý độ dời ảo và bảo toàn thế năng trọng trường của hệ Quả cầu – Khối nước choán chỗ',
      html:
        '<p><b>Bước 1 (Tính thể tích và khối lượng phần nước bị từng quả cầu chiếm chỗ):</b> Đổi các khối lượng ra gam để tính nhẩm gọn: quả cầu sắt tại <code>A</code> có <code>m₁ = 1560 g</code>, thể tích <code>V₁ = m₁ ÷ D₁ = 1560 ÷ 7.8 = 200 cm³</code> nên chiếm chỗ khối nước nặng <code>m<sub>n1</sub> = D₀ V₁ = 1.0 × 200 = 200 g</code>; quả cầu nhôm tại <code>B</code> có <code>m₂ = 810 g</code>, thể tích <code>V₂ = m₂ ÷ D₂ = 810 ÷ 2.7 = 300 cm³</code> nên chiếm chỗ khối nước nặng <code>m<sub>n2</sub> = 1.0 × 300 = 300 g</code>.</p>' +
        '<p><b>Bước 2 (Cho đòn bẩy thực hiện góc quay ảo vô cùng nhỏ <code>δφ</code> quanh trục <code>O</code>):</b> Tưởng tượng cho thanh cứng nhẹ <code>AB</code> (<code>AB = 55 cm</code>) nghiêng đi một góc ảo rất nhỏ <code>δφ</code> sao cho đầu <code>A</code> hạ thấp xuống đoạn <code>δy<sub>A</sub> = OA · δφ</code> còn đầu <code>B</code> nâng cao lên đoạn <code>δy<sub>B</sub> = OB · δφ</code> (các quả cầu vẫn ngập hoàn toàn trong nước). Khi quả sắt đi xuống đoạn <code>δy<sub>A</sub></code>, nó buộc đúng <code>200 g</code> nước trong cốc trái phải dâng ngược lên đoạn <code>δy<sub>A</sub></code>; đồng thời ở cốc phải, khi quả nhôm đi lên đoạn <code>δy<sub>B</sub></code> thì đúng <code>300 g</code> nước tụt xuống thế chỗ đoạn <code>δy<sub>B</sub></code>!</p>' +
        '<p><b>Bước 3 (Thiết lập điều kiện cực trị thế năng toàn phần <code>δW = 0</code>):</b> Ở vị trí cân bằng bền/phiếm định của hệ cơ học không ma sát, tổng độ biến thiên thế năng trọng trường của cả hai quả cầu lẫn nước trong hai cốc phải bằng không:</p>' +
        '<div class="math-block">δW = −(m₁ − m<sub>n1</sub>) g · δy<sub>A</sub> + (m₂ − m<sub>n2</sub>) g · δy<sub>B</sub> = 0</div>' +
        '<div class="math-block">(1560 − 200) × OA = (810 − 300) × (55 − OA) ⇔ 1360 × OA = 510 × (55 − OA)</div>' +
        '<p>Chia cả hai vế cho ước chung <code>170</code> thu được phương trình rút gọn và nghiệm <code>OA</code>:</p>' +
        '<div class="math-block">8 × OA = 3 × (55 − OA) ⇔ 11 × OA = 165 ⇒ OA = ' + H.frac('165', '11') + ' = 15 cm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Nguyên lý công ảo và thế năng khối nước thế chỗ cho kết quả chính xác <code>OA = 15 cm</code>.</p>'
    },

    '102-4': {
      tab: 'Cách 3: Khoang khí rỗng tương đương',
      title: 'Mô hình gói phức hợp {Bi thép + Khoang khí rỗng trong lòng hộp} có khối lượng riêng bằng nước',
      html:
        '<p><b>Bước 1 (Giải mã cơ chế bi thép nổi nhờ "khoang khí rỗng đi kèm" trong lòng hộp nhựa):</b> Hòn bi thép đặc có khối lượng <code>m = 1.56 kg = 1560 g</code> và khối lượng riêng <code>D = 7.80 g/cm³</code> lớn gấp <code>7.8</code> lần nước (<code>D₀ = 1.00 g/cm³</code>), nên bản thân viên bi chỉ có thể tích đặc <code>V<sub>bi</sub> = m ÷ D = 1560 ÷ 7.80 = 200 cm³</code>. Sở dĩ ban đầu viên bi nổi được cùng chiếc hộp là vì trọng lượng viên bi đã ấn hộp nhựa lún sâu thêm, kéo theo một thể tích <b>khoang không khí rỗng</b> <code>V<sub>khí</sub></code> trong lòng hộp lặn xuống dưới mặt thoáng nước sao cho tổ hợp <code>{bi thép + khoang khí V<sub>khí</sub>}</code> đạt khối lượng riêng trung bình đúng bằng nước <code>D₀ = 1.00 g/cm³</code>!</p>' +
        '<p><b>Bước 2 (Tính trực tiếp thể tích khoang khí rỗng bị xóa sổ khi nhấc bi thả xuống đáy):</b> Để tổ hợp có khối lượng <code>m = 1560 g</code> (khối lượng không khí không đáng kể) đạt khối lượng riêng trung bình <code>D₀ = 1.00 g/cm³</code>, tổng thể tích của gói tổ hợp dưới mặt nước phải là <code>V<sub>gói</sub> = 1560 cm³</code>, tức phần khoang khí rỗng mà riêng viên bi ép chìm xuống dưới mặt nước là:</p>' +
        '<div class="math-block">V<sub>khí</sub> = V<sub>gói</sub> − V<sub>bi</sub> = V<sub>bi</sub> × (' + H.frac('D', 'D₀') + ' − 1) = 200 × (7.80 − 1.00) = 1360 cm³</div>' +
        '<p><b>Bước 3 (Suy ra độ tụt mực nước khi nước tràn lấp chỗ khoang khí trồi lên):</b> Khi nhấc bi thép thả chìm xuống đáy bể, bản thân viên bi thép vẫn chiếm đúng <code>V<sub>bi</sub> = 200 cm³</code> trong lòng nước như cũ, nhưng toàn bộ khoang khí <code>V<sub>khí</sub> = 1360 cm³</code> của hộp nhựa đã trồi hẳn lên khỏi mặt nước! Nước trong bể trụ tiết diện <code>S = 400 cm²</code> lập tức sụt xuống lấp đầy khoảng trống <code>V<sub>khí</sub></code> đó:</p>' +
        '<div class="math-block">Δh = ' + H.frac('V<sub>khí</sub>', 'S') + ' = ' + H.frac('1360 cm³', '400 cm²') + ' = 3.4 cm = 34 mm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Theo dõi trực tiếp thể tích khoang khí rỗng <code>V<sub>khí</sub> = 1360 cm³</code> bị thu hồi khỏi lòng nước cho ngay <code>Δh = 34 mm</code>.</p>'
    },

    '103-2': {
      tab: 'Cách 3: Đòn bẩy khối tâm nhiệt độ',
      title: 'Biểu diễn cân bằng nhiệt bằng quy tắc đòn bẩy khối tâm và tính đối xứng trên trục số nhiệt độ',
      html:
        '<p><b>Bước 1 (Ánh xạ bài toán trộn chất lỏng cùng bản chất lên trục tọa độ nhiệt độ <code>Ot</code>):</b> Vì nước lạnh trong bình (khối lượng <code>M</code>) và mỗi ca nước nóng rót vào (khối lượng <code>m</code>) có cùng nhiệt dung riêng <code>c</code>, phương trình cân bằng nhiệt hoàn toàn tương đương với bài toán tìm <b>tọa độ khối tâm</b> của hệ chất điểm đặt trên trục số nhiệt độ <code>Ot</code> (đơn vị <code>°C</code>).</p>' +
        '<p><b>Bước 2 (Dùng quy tắc cánh tay đòn ở ca thứ nhất để tìm tỉ số khối lượng <code>M ÷ m</code>):</b> Sau khi rót ca nóng đầu tiên (<code>m</code> đặt tại vạch <code>80 °C</code>) vào khối nước lạnh (<code>M</code> đặt tại vạch <code>20 °C</code>), điểm tựa cân bằng nằm tại <code>t₁ = 35 °C</code>. Khoảng cách cánh tay đòn nhiệt độ từ hai đầu tới điểm tựa lần lượt là <code>Δt<sub>lạnh</sub> = 35 − 20 = 15 °C</code> và <code>Δt<sub>nóng</sub> = 80 − 35 = 45 °C</code>. Quy tắc đòn bẩy Archimedes trên trục nhiệt độ cho ngay:</p>' +
        '<div class="math-block">M × (35 − 20) = m × (80 − 35) ⇔ ' + H.frac('M', 'm') + ' = ' + H.frac('45', '15') + ' = 3 ⇒ M = 3 m</div>' +
        '<p><b>Bước 3 (Khai thác đối xứng trung điểm khi rót đủ 3 ca nước nóng):</b> Vì bình cách nhiệt lý tưởng không thất thoát nhiệt, trạng thái cuối cùng sau khi rót tổng cộng <code>3</code> ca nước nóng chỉ phụ thuộc tổng lượng chất đã đưa vào bình: ở đầu vạch <code>20 °C</code> có khối lượng <code>M = 3 m</code>, còn ở đầu vạch <code>80 °C</code> có tổng khối lượng 3 ca cũng đúng bằng <code>m<sub>tổng</sub> = 3 m</code>! Hai khối lượng bằng nhau tuyệt đối đặt tại hai đầu đoạn thẳng <code>[20 °C; 80 °C]</code> có khối tâm rơi đúng vào trung điểm hình học:</p>' +
        '<div class="math-block">t = ' + H.frac('20 °C + 80 °C', '2') + ' = ' + H.frac('100 °C', '2') + ' = 50 °C</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Nhờ đối xứng khối tâm <code>3 m = 3 m</code> trên trục nhiệt độ, ta nhẩm được ngay nhiệt độ cuối <code>t = 50 °C</code>.</p>'
    },

    '103-3': {
      tab: 'Cách 3: Chuẩn độ tăng nhiệt lý tưởng',
      title: 'Đối chiếu độ tăng nhiệt độ thực tế của dòng nước với độ tăng nhiệt độ trần lý tưởng ở hiệu suất 100%',
      html:
        '<p><b>Bước 1 (Tính nhiệt dung dòng chảy mỗi phút &amp; Năng lượng bức xạ tới mỗi phút):</b> Thay vì lập tỉ số năng lượng hay đổi lưu lượng sang <code>kg/s</code>, trong kỹ thuật thẩm định thiết bị nhiệt ta tính mức <b>trần tăng nhiệt độ lý tưởng</b> <code>Δt<sub>max</sub></code> nếu toàn bộ <code>100%</code> bức xạ Mặt Trời được nước hấp thụ. Trong mỗi phút (<code>60 s</code>), khối lượng nước chảy qua dàn ống là <code>m₁ = 1.5 lít × 1.0 kg/lít = 1.5 kg</code>, tương ứng nhiệt dung của lượng nước đi qua mỗi phút là <code>C₁ = m₁ c = 1.5 × 4200 = 6300 J/K</code>, trong khi bức xạ Mặt Trời dội tới năng lượng <code>E₁ = P₀ × 60 = 2100 × 60 = 126 000 J</code>.</p>' +
        '<p><b>Bước 2 (Xác định độ tăng nhiệt độ trần lý tưởng <code>Δt<sub>max</sub></code> khi không có tổn thất):</b> Nếu bộ thu đạt hiệu suất tuyệt đối <code>100%</code>, toàn bộ <code>126 000 J</code> mỗi phút truyền hết vào dòng nước có nhiệt dung <code>6300 J/K</code> sẽ làm dòng nước nóng thêm một khoảng cực đại:</p>' +
        '<div class="math-block">Δt<sub>max</sub> = ' + H.frac('E₁', 'C₁') + ' = ' + H.frac('126 000 J', '6300 J/K') + ' = 20 °C &nbsp; (tức đầu ra lý tưởng đạt 24 + 20 = 44 °C)</div>' +
        '<p><b>Bước 3 (Lập tỉ số độ tăng nhiệt độ thực tế trên độ tăng nhiệt độ lý tưởng):</b> Trên thực tế, cặp nhiệt kế đầu vào và đầu ra ghi nhận độ tăng nhiệt độ thực của cùng dòng chảy đó là <code>Δt<sub>thực</sub> = t₂ − t₁ = 36 − 24 = 12 °C</code>. Vì cùng lưu lượng và cùng nhiệt dung riêng, hiệu suất chuyển hóa quang – nhiệt bằng đúng tỉ số hai độ tăng nhiệt độ:</p>' +
        '<div class="math-block">H = ' + H.frac('Δt<sub>thực</sub>', 'Δt<sub>max</sub>') + ' × 100% = ' + H.frac('12 °C', '20 °C') + ' × 100% = 60%</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> So sánh trực tiếp độ tăng nhiệt thực tế <code>12 °C</code> với mức trần lý tưởng <code>20 °C</code> cho ngay hiệu suất <code>H = 60%</code>.</p>'
    },

    '103-4': {
      tab: 'Cách 3: Tổ hợp lồi hệ số nhớ nhiệt',
      title: 'Khai triển trực tiếp trọng số nhớ nhiệt qua hai tầng trao đổi mà không cần giải nhiệt độ trung gian t₁',
      html:
        '<p><b>Bước 1 (Thiết lập toán tử trung bình trọng số của một bước nhúng túi kín):</b> Ở mỗi lượt trao đổi nhiệt giữa bình <code>A</code> chứa <code>M = 2 kg</code> nước và một túi kín chứa <code>m = 1 kg</code> nước nóng ở <code>t<sub>B0</sub> = 90 °C</code>, nhiệt độ cân bằng mới luôn là một <b>tổ hợp lồi</b> giữa nhiệt độ trước đó của bình <code>A</code> (mang hệ số nhớ nhiệt <code>α = M ÷ (M + m) = 2 ÷ 3</code>) và nhiệt độ nguồn nóng (mang hệ số bơm nhiệt <code>β = m ÷ (M + m) = 1 ÷ 3</code>, với <code>α + β = 1</code>):</p>' +
        '<div class="math-block">t<sub>k</sub> = ' + H.frac('2', '3') + ' t<sub>k−1</sub> + ' + H.frac('1', '3') + ' t<sub>B0</sub></div>' +
        '<p><b>Bước 2 (Thế lồng toán tử hai bước để biểu diễn thẳng <code>t₂</code> theo hai nhiệt độ ban đầu):</b> Không cần dừng lại tính giá trị số của <code>t₁</code>, ta thế trực tiếp biểu thức <code>t₁ = (2/3) t<sub>A0</sub> + (1/3) t<sub>B0</sub></code> vào công thức của bước thứ hai:</p>' +
        '<div class="math-block">t₂ = ' + H.frac('2', '3') + ' × (' + H.frac('2', '3') + ' t<sub>A0</sub> + ' + H.frac('1', '3') + ' t<sub>B0</sub>) + ' + H.frac('1', '3') + ' t<sub>B0</sub> = ' + H.frac('4', '9') + ' t<sub>A0</sub> + ' + H.frac('5', '9') + ' t<sub>B0</sub></div>' +
        '<p><b>Bước 3 (Giải thích ý nghĩa vật lí của bộ trọng số <code>(4/9; 5/9)</code> &amp; Thay số):</b> Công thức chỉ ra rằng sau 2 lượt nhúng phân tầng, bình <code>A</code> chỉ còn giữ lại <code>(2/3)² = 4/9</code> ký ức nhiệt lạnh ban đầu (<code>t<sub>A0</sub> = 18 °C</code>) và đã tiếp nhận tới <code>1 − 4/9 = 5/9</code> trọng số nguồn nóng (<code>t<sub>B0</sub> = 90 °C</code>, vượt xa mức <code>1/2 = 4.5/9</code> nếu trộn gộp một lần!). Thay số trực tiếp:</p>' +
        '<div class="math-block">t₂ = ' + H.frac('4', '9') + ' × 18 °C + ' + H.frac('5', '9') + ' × 90 °C = 8 °C + 50 °C = 58 °C</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Khai triển tổ hợp lồi trọng số nhớ nhiệt <code>(4/9; 5/9)</code> trả về ngay kết quả chính xác <code>t₂ = 58 °C</code>.</p>'
    },

    '104-2': {
      tab: 'Cách 3: Thuận nghịch chiều truyền sáng',
      title: 'Đặt nguồn sáng giả định tại mắt chiếu qua khung gương phản xạ ngược lại mặt phẳng cơ thể người',
      html:
        '<p><b>Bước 1 (Áp dụng Nguyên lý Thuận nghịch Quang học Helmholtz đặt nguồn sáng tại mắt <code>M</code>):</b> Theo nguyên lý thuận nghịch chiều truyền tia sáng, mắt <code>M</code> của học sinh nhìn thấy trọn vẹn toàn thân <code>AB</code> (<code>H = 164 cm</code>) qua tấm gương thẳng đứng chiều cao <code>L</code> khi và chỉ khi: nếu đặt một bóng đèn điểm ngay tại vị trí mắt <code>M</code> chiếu chùm sáng phủ kín khung gương cao <code>L</code>, thì <b>vệt sáng phản xạ từ gương hắt ngược về mặt phẳng đứng của học sinh phải phủ kín từ đỉnh đầu <code>A</code> tới gót chân <code>B</code></b>!</p>' +
        '<p><b>Bước 2 (Theo dõi độ mở dọc tuyến tính của chùm sáng theo tổng hành trình ngang <code>2 d</code>):</b> Xét độ rộng theo phương thẳng đứng của chùm sáng khi lan truyền dọc phương ngang vuông góc mặt gương: từ nguồn điểm <code>M</code> đi ngang đoạn <code>d = 1.5 m</code> tới mặt gương, bề cao chùm sáng nở đều từ <code>0</code> lên <code>L</code>, tức tốc độ nở cao trên mỗi đơn vị chiều ngang là <code>κ = L ÷ d</code>. Khi phản xạ trên mặt gương phẳng thẳng đứng, chùm sáng chỉ đổi chiều vận tốc ngang mà giữ nguyên tốc độ phân kỳ dọc <code>κ = L ÷ d</code>!</p>' +
        '<p><b>Bước 3 (Tính bề cao vệt sáng hắt lên thân người và chốt chiều cao gương tối thiểu):</b> Đi ngược thêm đoạn ngang <code>d</code> từ mặt gương trở về đúng mặt phẳng đứng chứa cơ thể học sinh (tổng quãng đường truyền ngang gấp đôi là <code>x<sub>tổng</sub> = d + d = 2 d</code>), bề cao vệt sáng phủ lên người học sinh là:</p>' +
        '<div class="math-block">H<sub>vệt sáng</sub> = κ × (2 d) = ' + H.frac('L', 'd') + ' × (2 d) = 2 L</div>' +
        '<p>Để vệt sáng này trùm kín chiều cao cơ thể <code>H = 164 cm</code> (khi đặt mép gương đúng tầm), điều kiện cần và đủ là:</p>' +
        '<div class="math-block">2 L ≥ H ⇔ L ≥ ' + H.frac('H', '2') + ' = ' + H.frac('164 cm', '2') + ' = 82 cm ⇒ L<sub>min</sub> = 82 cm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Nguyên lý thuận nghịch tia sáng không cần dựng ảnh ảo hay trục tọa độ vẫn chứng minh gọn <code>L<sub>min</sub> = 82 cm</code>.</p>'
    },

    '104-3': {
      tab: 'Cách 3: Nguyên lý Fermat & Véc-tơ',
      title: 'Cực tiểu hóa hàm quang lộ Fermat L(x) bằng bất đẳng thức cộng độ dài hai véc-tơ Minkowski',
      html:
        '<p><b>Bước 1 (Thiết lập hàm quang lộ <code>L(x)</code> theo nguyên lý thời gian cực tiểu Fermat):</b> Theo nguyên lý Fermat trong môi trường đồng nhất, tia sáng thực truyền từ nguồn <code>S</code> (cao <code>h₁ = 5 cm</code> trên <code>A</code>) tới phản xạ trên gương phẳng tại <code>I</code> rồi vào cảm biến <code>M</code> (cao <code>h₂ = 13 cm</code> trên <code>B</code>, với <code>AB = 24 cm</code>) sẽ chọn vị trí điểm tới <code>I</code> (đặt <code>AI = x</code>, thì <code>IB = 24 − x</code>) sao cho tổng quãng đường truyền <code>L(x)</code> đạt giá trị cực tiểu:</p>' +
        '<div class="math-block">L(x) = SI + IM = √(x² + 5²) + √((24 − x)² + 13²)</div>' +
        '<p><b>Bước 2 (Biểu diễn <code>L(x)</code> thành tổng mô-đun của hai véc-tơ có tổng bất biến):</b> Không cần dựng ảnh đối xứng <code>S\'</code> cũng không cần giải phương trình tìm tọa độ phân số của <code>x</code>, trong mặt phẳng Đề-các phụ ta xét hai véc-tơ thành phần <code><span class="m-vec">u</span> = (x; 5)</code> và <code><span class="m-vec">v</span> = (24 − x; 13)</code>. Độ dài của chúng chính là <code>|<span class="m-vec">u</span>| = √(x² + 5²) = SI</code> và <code>|<span class="m-vec">v</span>| = √((24 − x)² + 13²) = IM</code>, còn véc-tơ tổng của chúng hoàn toàn <b>không phụ thuộc vào <code>x</code></b>:</p>' +
        '<div class="math-block"><span class="m-vec">w</span> = <span class="m-vec">u</span> + <span class="m-vec">v</span> = (x + 24 − x; &nbsp; 5 + 13) = (24; &nbsp; 18)</div>' +
        '<p><b>Bước 3 (Áp dụng bất đẳng thức tam giác véc-tơ Minkowski tìm thẳng cực tiểu <code>L</code>):</b> Với mọi <code>x</code>, ta luôn có <code>L(x) = |<span class="m-vec">u</span>| + |<span class="m-vec">v</span>| ≥ |<span class="m-vec">u</span> + <span class="m-vec">v</span>| = |<span class="m-vec">w</span>|</code>. Dấu bằng cực tiểu Fermat đạt được khi và chỉ khi <code><span class="m-vec">u</span></code> cùng hướng với <code><span class="m-vec">v</span></code> (tức <code>x ÷ 5 = (24 − x) ÷ 13 = 4 ÷ 3</code>, trùng khít định luật góc tới bằng góc phản xạ!), cho ngay tổng quãng đường truyền của tia sáng:</p>' +
        '<div class="math-block">' + H.frac('x', '5') + ' = ' + H.frac('24 − x', '13') + ' = ' + H.frac('4', '3') + ' ⇒ L = L<sub>min</sub> = |<span class="m-vec">w</span>| = √(24² + 18²) = √(576 + 324) = √(900) = 30 cm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Nguyên lý cực trị Fermat kết hợp bất đẳng thức véc-tơ Minkowski chốt trực tiếp <code>L = 30 cm</code>.</p>'
    },

    '104-4': {
      tab: 'Cách 3: Toán tử góc véc-tơ tia sáng',
      title: 'Truy hồi góc phương vị của véc-tơ vận tốc ánh sáng qua phép đối xứng trục θ\' = 2γ − θ',
      html:
        '<p><b>Bước 1 (Thiết lập góc phương vị của tia sáng và toán tử phản xạ đại số):</b> Trong mặt phẳng vuông góc với giao tuyến <code>O</code>, chọn tia gốc <code>Ox</code> xuất phát từ đỉnh <code>O</code> hướng dọc theo mặt gương <code>G₁</code> ra phía miệng mở (góc nghiêng gương <code>G₁</code> là <code>γ₁ = 0°</code>), khi đó mặt gương <code>G₂</code> nằm ở góc cực <code>γ₂ = +18°</code>. Một tia sáng bất kỳ có véc-tơ chỉ phương hợp với <code>Ox</code> góc định hướng <code>θ</code> sẽ ló thoát hẳn ra khỏi nêm gương mà không cắt thêm gương nào nữa ngay khi hướng truyền của nó lọt vào hình quạt mở <code>0° ≤ θ ≤ 18°</code>. Mỗi khi tia sáng phản xạ trên mặt gương nghiêng góc <code>γ</code>, góc hướng véc-tơ vận tốc biến đổi theo công thức đối xứng trục <code>θ\' = 2 γ − θ</code>.</p>' +
        '<p><b>Bước 2 (Tính dãy góc hướng qua các cặp phản xạ chẵn – lẻ trên hai gương):</b> Tia tới ban đầu đi từ ngoài vào song song với <code>G₁</code> (ngược chiều <code>Ox</code>) nên có góc hướng khởi đầu <code>θ₀ = 180°</code>. Các lần phản xạ lẻ xảy ra trên <code>G₂</code> (<code>2 γ₂ = 36° ⇒ θ<sub>2m+1</sub> = 36° − θ<sub>2m</sub></code>) và các lần phản xạ chẵn xảy ra trên <code>G₁</code> (<code>2 γ₁ = 0° ⇒ θ<sub>2m</sub> = −θ<sub>2m−1</sub></code>):</p>' +
        '<div class="math-block">θ₁ = 36° − 180° = −144° (lao xuống G₁) ⇒ θ₂ = +144° (lao lên G₂) ⇒ θ₃ = −108° ⇒ θ₄ = +108°</div>' +
        '<p><b>Bước 3 (Theo dõi điểm đảo chiều vuông góc tại lần 5 cho tới khi lọt vào nón thoát):</b> Tiếp tục áp dụng toán tử từ <code>θ₄ = +108°</code> (mỗi cặp chẵn – lẻ giảm độ lớn góc đi <code>2 α = 36°</code>, chạm vuông góc với <code>G₂</code> ở lần thứ <code>5</code> rồi quay ngược ra):</p>' +
        '<div class="math-block">θ₅ = −72° ⇒ θ₆ = +72° ⇒ θ₇ = −36° ⇒ θ₈ = +36° ⇒ θ₉ = 0° ⇒ N = ' + H.frac('180°', '18°') + ' − 1 = 9 lần</div>' +
        '<p>Tại <code>k = 9</code>, góc hướng đạt <code>θ₉ = 0° ∈ [0°; 18°]</code> (truyền thẳng ra ngoài song song với mặt gương <code>G₁</code>, không cắt cả <code>G₁</code> lẫn <code>G₂</code>), nên quá trình chấm dứt sau đúng <code>N = 9</code> lần phản xạ.</p>' +
        '<p>✅ <b>Chốt Cách 3:</b> Truy hồi toán tử góc véc-tơ chỉ phương từ <code>180°</code> về <code>0°</code> khẳng định tổng số lần phản xạ là <code>9 lần</code>.</p>'
    },

    '105-2': {
      tab: 'Cách 3: Ảnh chụp mặt sóng tụt hậu',
      title: 'Đóng băng thời gian lúc mặt sóng trong thép vừa chạm tai để tính khoảng tụt hậu của sóng không khí',
      html:
        '<p><b>Bước 1 (Chụp ảnh tức thời vị trí hai mặt sóng đúng lúc tiếng gõ đầu tiên đến tai):</b> Gọi <code>t₂</code> là thời điểm mặt sóng âm truyền trong thép (<code>v₂ = 5100 m/s</code>) vừa chạm tới tai người kỹ sư ở đầu ống cách chỗ gõ đoạn <code>L</code>. Ngay tại khoảnh khắc đóng băng thời gian <code>t₂</code> đó, mặt sóng âm truyền trong không khí (<code>v₁ = 340 m/s</code>) vẫn còn đang trên đường đi và phải mất thêm đúng <code>Δt = 2.8 s</code> nữa mới tới được tai người kỹ sư!</p>' +
        '<p><b>Bước 2 (Tính khoảng cách tụt hậu <code>Δs</code> của mặt sóng không khí tại thời điểm <code>t₂</code>):</b> Vì trong <code>Δt = 2.8 s</code> cuối cùng sóng không khí chạy đều với tốc độ <code>v₁ = 340 m/s</code> để đi nốt quãng đường còn thiếu tới tai kỹ sư, nên tại thời điểm chụp ảnh <code>t₂</code> mặt sóng thép đã bỏ xa mặt sóng không khí một khoảng cách không gian đúng bằng:</p>' +
        '<div class="math-block">Δs = v₁ × Δt = 340 m/s × 2.8 s = 952 m</div>' +
        '<p><b>Bước 3 (Chia khoảng cách bỏ xa cho hiệu vận tốc tương đối để suy ra <code>t₂</code> và <code>L</code>):</b> Cả hai mặt sóng cùng xuất phát tại chỗ gõ lúc <code>t = 0</code>; cứ mỗi giây trôi qua, mặt sóng thép lại nới rộng khoảng cách dẫn trước mặt sóng không khí thêm một lượng <code>Δv = v₂ − v₁ = 5100 − 340 = 4760 m/s</code>. Do đó thời gian <code>t₂</code> để tích lũy được khoảng dẫn trước <code>952 m</code> và tổng chiều dài đường ống <code>L</code> là:</p>' +
        '<div class="math-block">t₂ = ' + H.frac('Δs', 'v₂ − v₁') + ' = ' + H.frac('952 m', '4760 m/s') + ' = 0.20 s ⇒ L = v₂ × t₂ = 5100 × 0.20 = 1020 m</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phân tích khoảng tụt hậu không gian <code>Δs = 952 m</code> giữa hai mặt sóng cho kết quả trực quan <code>L = 1020 m</code>.</p>'
    },

    '105-3': {
      tab: 'Cách 3: Hai nguồn ảnh âm học đối xứng',
      title: 'Dựng hai nguồn phát âm ảo đối xứng qua hai vách núi phẳng và áp dụng tính chất đoạn nối trung điểm',
      html:
        '<p><b>Bước 1 (Mô hình hóa hai vách núi đá song song bằng hai gương phẳng âm học):</b> Theo định luật phản xạ sóng âm trên mặt phẳng cứng rộng, hai vách núi thẳng đứng song song <code>G₁</code> (gần <code>M</code> hơn) và <code>G₂</code> (xa <code>M</code> hơn) đóng vai trò hệt như hai gương phẳng. Tiếng vang bậc nhất dội về tai nhà địa chất tại <code>M</code> hoàn toàn tương đương với sóng âm truyền thẳng một chiều trong không gian tự do từ hai <b>nguồn pháo hiệu ảnh ảo</b> <code>M₁</code> (đối xứng với <code>M</code> qua vách <code>G₁</code>) và <code>M₂</code> (đối xứng với <code>M</code> qua vách <code>G₂</code>).</p>' +
        '<p><b>Bước 2 (Tính khoảng cách trực tiếp từ hai nguồn ảnh ảo <code>M₁, M₂</code> tới người nghe <code>M</code>):</b> Tiếng vang thứ nhất từ nguồn ảnh <code>M₁</code> truyền tới <code>M</code> sau <code>t₁ = 1.2 s</code>, còn tiếng vang thứ hai từ nguồn ảnh <code>M₂</code> truyền tới <code>M</code> sau tổng thời gian <code>t₂ = 1.2 + 0.8 = 2.0 s</code>. Với tốc độ âm <code>v = 340 m/s</code>, khoảng cách từ <code>M</code> tới hai nguồn ảnh nằm về hai phía đối diện là:</p>' +
        '<div class="math-block">M₁M = v × t₁ = 340 × 1.2 = 408 m; &nbsp; MM₂ = v × t₂ = 340 × 2.0 = 680 m</div>' +
        '<p><b>Bước 3 (Dùng tính chất hình học trung điểm suy ra khoảng cách hai vách núi <code>D</code>):</b> Trên đường thẳng vuông góc với hai vách núi, bốn điểm sắp xếp theo thứ tự <code>M₁ — G₁ — M — G₂ — M₂</code>, trong đó vách <code>G₁</code> là trung điểm của đoạn <code>M₁M</code> và vách <code>G₂</code> là trung điểm của đoạn <code>MM₂</code>. Do đó đoạn <code>D = G₁G₂</code> luôn bằng đúng một nửa tổng độ dài đoạn nối hai nguồn ảnh <code>M₁M₂</code>:</p>' +
        '<div class="math-block">D = G₁G₂ = ' + H.frac('M₁M + MM₂', '2') + ' = ' + H.frac('408 m + 680 m', '2') + ' = ' + H.frac('1088 m', '2') + ' = 544 m</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phương pháp nguồn ảnh âm học đối xứng và tính chất trung điểm cho ngay khoảng cách hai vách núi <code>D = 544 m</code>.</p>'
    },

    '105-4': {
      tab: 'Cách 3: Hệ quy chiếu gắn với đầu tàu',
      title: 'Giải bài toán xung âm khứ hồi trong hệ quy chiếu gắn với người lái tàu để tách thời gian âm đi và âm về',
      html:
        '<p><b>Bước 1 (Chuyển sang hệ quy chiếu <code>K\'</code> gắn chặt với buồng lái đầu tàu):</b> Đổi tốc độ đoàn tàu sang đơn vị chuẩn SI: <code>u = 72 ÷ 3.6 = 20 m/s</code>. Trong hệ quy chiếu <code>K\'</code> gắn với đầu tàu, người lái tàu luôn đứng yên tại gốc <code>O\'</code>, còn vách núi chuyển động thẳng đều tiến về phía <code>O\'</code> với tốc độ <code>u = 20 m/s</code>. Theo công thức cộng vận tốc đối với đầu tàu, xung tiếng còi truyền từ đầu tàu ra phía vách núi với tốc độ tương đối <code>v\'<sub>đi</sub> = v − u = 340 − 20 = 320 m/s</code>, và sau khi phản xạ sẽ dội ngược về đầu tàu với tốc độ tương đối lớn hơn là <code>v\'<sub>về</sub> = v + u = 340 + 20 = 360 m/s</code>.</p>' +
        '<p><b>Bước 2 (Tìm thời gian sóng âm phản xạ quay về <code>t<sub>về</sub></code> từ bất biến khoảng cách chạm vách):</b> Gọi <code>t<sub>đi</sub></code> là thời gian từ lúc kéo còi đến lúc âm đập vào vách núi, và <code>t<sub>về</sub></code> là thời gian từ lúc đập vách núi đến lúc âm về tới tai lái tàu (<code>t<sub>đi</sub> + t<sub>về</sub> = Δt = 4.0 s</code>). Trong hệ <code>K\'</code>, quãng đường tương đối xung âm đi ra tới điểm chạm vách núi (<code>d\'<sub>chạm</sub> = 320 t<sub>đi</sub></code>) bằng đúng quãng đường tương đối xung âm dội từ điểm đó về lại gốc <code>O\'</code> (<code>d\'<sub>chạm</sub> = 360 t<sub>về</sub></code>):</p>' +
        '<div class="math-block">320 t<sub>đi</sub> = 360 t<sub>về</sub> ⇔ ' + H.frac('t<sub>về</sub>', 't<sub>đi</sub>') + ' = ' + H.frac('320', '360') + ' = ' + H.frac('8', '9') + ' ⇒ t<sub>về</sub> = 4.0 × ' + H.frac('8', '8 + 9') + ' = ' + H.frac('32', '17') + ' s</div>' +
        '<p><b>Bước 3 (Xác định vị trí vách núi tại đúng thời điểm thu nhận tiếng vang):</b> Lúc sóng âm vừa đập vách núi, vách núi cách đầu tàu đoạn <code>d\'<sub>chạm</sub> = 360 × t<sub>về</sub></code>; trong suốt thời gian <code>t<sub>về</sub> = 32/17 s</code> sóng âm quay về, bản thân vách núi lại tiến gần đầu tàu thêm đoạn <code>u × t<sub>về</sub> = 20 × t<sub>về</sub></code>. Vậy khoảng cách còn lại <code>L₁</code> lúc nghe tiếng vang là:</p>' +
        '<div class="math-block">L₁ = d\'<sub>chạm</sub> − u t<sub>về</sub> = (360 − 20) × ' + H.frac('32', '17') + ' = 340 × ' + H.frac('32', '17') + ' = 20 × 32 = 640 m</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Tỉ số thời gian đi – về <code>9 : 8</code> trong hệ quy chiếu đầu tàu dẫn tới kết quả chính xác <code>L₁ = 640 m</code>.</p>'
    },

    '106-2': {
      tab: 'Cách 3: Đồng dư phần lẻ mô-đun 1 mm',
      title: 'Giải mã thước du xích như bộ tách pha không gian bằng điều kiện triệt tiêu phần lẻ thập phân',
      html:
        '<p><b>Bước 1 (Biểu diễn số đo cần tìm dưới dạng phần nguyên cộng phần lẻ thập phân <code>x</code>):</b> Vì vạch <code>0</code> của du xích đã vượt qua vạch <code>24 mm</code> nhưng chưa chạm tới vạch <code>25 mm</code> trên thân thước chính, đường kính ngoài của ống đồng chắc chắn có dạng <code>d = 24 + x</code> (đơn vị <code>mm</code>), với phần lẻ chưa biết <code>0 ≤ x &lt; 1.00 mm</code>. Ta sẽ tìm thẳng <code>x</code> từ cấu trúc hình học tổng thể của du xích mà không cần tính giá trị trung gian <code>0.95 mm</code> của từng khoảng du xích.</p>' +
        '<p><b>Bước 2 (Thiết lập hàm tọa độ vạch khắc thứ <code>k</code> của du xích theo mô-đun <code>1 mm</code>):</b> Toàn bộ <code>N = 20</code> khoảng chia đều trên du xích có tổng độ dài <code>19 mm = (20 − 1) mm</code>, nên mỗi bước nhảy sang vạch kế tiếp trên du xích tương ứng độ dịch chuyển <code>(1 − 1/20) mm</code>. Do đó vạch thứ <code>k</code> của du xích nằm tại tọa độ tuyệt đối trên thước chính là:</p>' +
        '<div class="math-block">X<sub>k</sub> = 24 + x + k × (1 − ' + H.frac('1', '20') + ') = (24 + k) + (x − ' + H.frac('k', '20') + ') &nbsp; (mm)</div>' +
        '<p><b>Bước 3 (Áp dụng điều kiện trùng vạch nguyên tại <code>k = 13</code> để rút ngay <code>x</code>):</b> Trên thân thước chính, các vạch khắc chỉ xuất hiện tại các tọa độ nguyên milimét (<code>a = 1.00 mm</code>). Vì <code>(24 + k)</code> đã là số nguyên và <code>|x − k/20| &lt; 1</code>, nên vạch thứ <code>k = 13</code> của du xích trùng khít với một vạch thước chính khi và chỉ khi phần dư trong ngoặc sau triệt tiêu hoàn toàn bằng không:</p>' +
        '<div class="math-block">x − ' + H.frac('13', '20') + ' = 0 ⇒ x = ' + H.frac('13', '20') + ' = 0.65 mm ⇒ d = 24 + 0.65 = 24.65 mm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Điều kiện đồng dư phần lẻ <code>x = k ÷ N = 13 ÷ 20 mm</code> giải thích trọn vẹn nguyên lý du xích và cho <code>d = 24.65 mm</code>.</p>'
    },

    '106-3': {
      tab: 'Cách 3: Chuẩn tỉ trọng nước nguyên chất',
      title: 'Quy đổi bước hiệu chuẩn quả cân sang độ dãn chuẩn của 200 cm³ nước tinh khiết để lấy tỉ trọng trực tiếp',
      html:
        '<p><b>Bước 1 (Quy đổi hiệu hai quả cân chuẩn thành thể tích nước tinh khiết tương đương):</b> Nước tinh khiết ở điều kiện chuẩn có khối lượng riêng <code>D₀ = 1000 kg/m³ = 1.00 g/cm³</code>. Ở bước hiệu chuẩn lò xo, khi tăng tải treo từ <code>m₁ = 150 g</code> lên <code>m₂ = 400 g</code> (tăng thêm <code>Δm₀ = 250 g</code>), lò xo dãn thêm một đoạn <code>Δℓ₀ = 23.0 − 18.0 = 5.0 cm</code>. Về mặt trọng lực, tải gia tăng <code>250 g</code> này tương đương hệt với việc rót <code>V₀ = 250 cm³</code> nước tinh khiết vào cốc!</p>' +
        '<p><b>Bước 2 (Tính độ dãn tham chiếu <code>Δℓ<sub>nước</sub></code> ứng với đúng <code>V = 200 cm³</code> nước tinh khiết):</b> Vì lò xo tuân theo định luật tuyến tính Hooke, độ dãn thêm của lò xo tỉ lệ thuận với trọng lượng chất lỏng rót vào cốc (bất chấp cốc nhựa rỗng nặng bao nhiêu). Nếu rót đúng thể tích mẫu <code>V = 200 cm³</code> nước tinh khiết vào cốc, lò xo sẽ dãn thêm một đoạn chuẩn:</p>' +
        '<div class="math-block">Δℓ<sub>nước</sub> = Δℓ₀ × ' + H.frac('V', 'V₀') + ' = 5.0 cm × ' + H.frac('200 cm³', '250 cm³') + ' = 4.0 cm</div>' +
        '<p><b>Bước 3 (Lập tỉ số độ dãn cùng thể tích để suy ra tỉ trọng và khối lượng riêng muối):</b> Thực tế khi rót cùng thể tích <code>V = 200 cm³</code> dung dịch muối vào chiếc cốc rỗng (đang ở <code>16.6 cm</code>), lò xo dãn tới <code>21.2 cm</code>, tức dãn thêm <code>Δℓ<sub>muối</sub> = 21.2 − 16.6 = 4.6 cm</code>. Tỉ trọng <code>d</code> của dung dịch muối so với nước bằng đúng tỉ số hai độ dãn ở cùng thể tích <code>200 cm³</code>:</p>' +
        '<div class="math-block">D = D₀ × ' + H.frac('Δℓ<sub>muối</sub>', 'Δℓ<sub>nước</sub>') + ' = 1000 kg/m³ × ' + H.frac('4.6 cm', '4.0 cm') + ' = 1000 × 1.15 = 1150 kg/m³</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Đối chiếu trực tiếp độ dãn <code>4.6 cm</code> của muối với <code>4.0 cm</code> của nước chuẩn cùng thể tích cho ngay <code>D = 1150 kg/m³</code>.</p>'
    },

    '106-4': {
      tab: 'Cách 3: Chu kỳ riêng & Kiểm định Dixon',
      title: 'Quy đổi từng lần bấm sang chu kỳ đơn lẻ, kiểm định sai số thô Dixon Q-test và ghép cặp đối xứng',
      html:
        '<p><b>Bước 1 (Quy đổi bảng số liệu thô sang dãy chu kỳ mẫu từng lần đo <code>T<sub>i</sub> = t<sub>i</sub> ÷ 20</code>):</b> Thay vì cộng gộp tổng thời gian 20 chu kỳ trước, ta chia ngay từng giá trị đo cho <code>N = 20</code> dao động và sắp xếp tăng dần để quan sát cấu trúc phân bố chu kỳ đơn lẻ: <code>T₄ = 28.2 ÷ 20 = 1.410 s</code>; <code>T₁ = 31.8 ÷ 20 = 1.590 s</code>; <code>T₃ = 31.9 ÷ 20 = 1.595 s</code>; <code>T₂ = 32.1 ÷ 20 = 1.605 s</code>; <code>T₅ = 32.2 ÷ 20 = 1.610 s</code>.</p>' +
        '<p><b>Bước 2 (Định lượng tiêu chuẩn loại bỏ điểm dị biệt Dixon Q-test &amp; Chẩn đoán nguyên nhân):</b> Bốn lần đo <code>{T₁, T₃, T₂, T₅}</code> tụ tập cực kỳ sát nhau trong dải hẹp chỉ rộng <code>0.020 s</code>, riêng <code>T₄ = 1.410 s</code> tách biệt hẳn về phía thấp. Chỉ số thống kê Dixon cho mẫu <code>5</code> phần tử đạt:</p>' +
        '<div class="math-block">Q = ' + H.frac('T₁ − T₄', 'T₅ − T₄') + ' = ' + H.frac('1.590 − 1.410', '1.610 − 1.410') + ' = ' + H.frac('0.180', '0.200') + ' = 0.90 &gt; Q<sub>chuẩn 95%</sub> (0.71)</div>' +
        '<p>Độ hụt <code>32.0 − 28.2 = 3.8 s ≈ 2.4</code> chu kỳ xác nhận học sinh đã đếm nhầm số lần vật qua vị trí cân bằng và bấm dừng sớm ở lần thứ 4, nên <code>T₄</code> bắt buộc bị loại khỏi mẫu.</p>' +
        '<p><b>Bước 3 (Ghép cặp bù trừ đối xứng tâm cho 4 chu kỳ hợp lệ):</b> Quan sát 4 chu kỳ hợp lệ còn lại, ta thấy cặp ngoài cùng và cặp giữa tự động đối xứng hoàn hảo quanh tâm <code>1.600 s</code>:</p>' +
        '<div class="math-block">T = ' + H.frac('(T₁ + T₅) + (T₃ + T₂)', '4') + ' = ' + H.frac('3.200 s + 3.200 s', '4') + ' = 1.60 s &nbsp; (hay 1.6 s)</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Kiểm định thống kê Dixon Q-test kết hợp ghép cặp đối xứng chu kỳ mẫu xác lập <code>T = 1.60 s</code> (<code>1.6 s</code>).</p>'
    },

    '107-2': {
      tab: 'Cách 3: Mặt chuẩn đáy khử ẩn phụ h₁',
      title: 'Chọn mặt đẳng áp sâu trong lòng nước ở đáy chữ U để lập phương trình trực tiếp theo độ chênh mặt thoáng Δh',
      html:
        '<p><b>Bước 1 (Chọn mặt chuẩn đẳng áp sâu trong vùng nước thuần ở phần dưới ống chữ U):</b> Thay vì chọn mặt phân cách dầu – nước và phải giải qua ẩn trung gian là chiều cao cột nước đối trọng <code>h₁</code>, ta chọn một mặt phẳng nằm ngang chuẩn <code>(Δ)</code> nằm hoàn toàn trong nước nguyên chất (<code>D₁ = 1000 kg/m³</code>), thấp hơn mặt phân cách dầu – nước ở nhánh trái một đoạn bất kỳ <code>H<sub>trái</sub> &gt; 0</code>.</p>' +
        '<p><b>Bước 2 (Biểu diễn tổng chiều cao hai nhánh trên mặt chuẩn trực tiếp theo ẩn cần tìm <code>Δh</code>):</b> Tính từ mặt chuẩn <code>(Δ)</code> trở lên, nhánh trái gồm đoạn nước <code>H<sub>trái</sub></code> nối tiếp cột dầu hỏa (<code>D₂ = 800 kg/m³</code>) cao <code>h₂ = 25.0 cm</code>, nên mặt thoáng dầu có độ cao tổng cộng là <code>(H<sub>trái</sub> + h₂)</code>. Gọi <code>Δh</code> là độ hạ thấp của mặt thoáng nước ở nhánh phải so với mặt thoáng dầu ở nhánh trái, khi đó cột chất lỏng ở nhánh phải (chứa toàn bộ là nước) có độ cao tính từ mặt chuẩn <code>(Δ)</code> đúng bằng <code>(H<sub>trái</sub> + h₂ − Δh)</code>.</p>' +
        '<p><b>Bước 3 (Cân bằng áp suất thủy tĩnh tại mặt chuẩn <code>(Δ)</code> &amp; Rút thẳng công thức độ hụt tỉ trọng):</b> Hai mặt thoáng đều thông với khí quyển <code>p₀</code> và chất lỏng từ mặt chuẩn <code>(Δ)</code> vòng xuống đáy ống là nước liên thông đồng chất, nên áp suất dư của hai cột đè lên <code>(Δ)</code> bằng nhau (đại lượng <code>D₁ g H<sub>trái</sub></code> tự triệt tiêu ngay lập tức):</p>' +
        '<div class="math-block">D₁ g H<sub>trái</sub> + D₂ g h₂ = D₁ g (H<sub>trái</sub> + h₂ − Δh) ⇔ D₂ h₂ = D₁ h₂ − D₁ Δh</div>' +
        '<div class="math-block">Δh = h₂ × ' + H.frac('D₁ − D₂', 'D₁') + ' = 25.0 cm × ' + H.frac('1000 − 800', '1000') + ' = 25.0 × 0.20 = 5.0 cm &nbsp; (tức 5 cm)</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Lập phương trình trực tiếp từ mặt chuẩn đáy khử ẩn phụ <code>h₁</code> cho ngay <code>Δh = 5.0 cm</code> (<code>5 cm</code>).</p>'
    },

    '107-3': {
      tab: 'Cách 3: Trọng lượng cột nước tương đương',
      title: 'Quy đổi hợp lực ép ròng lên kính tàu lặn thành trọng lượng cột nước biển hình lăng trụ đứng tiết diện S',
      html:
        '<p><b>Bước 1 (Khử cặp áp suất khí quyển đối kháng bằng định luật truyền áp suất Pascal):</b> Theo định luật Pascal, áp suất khí quyển <code>p₀ = 100 kPa</code> đè lên mặt thoáng đại dương được nước biển truyền nguyên vẹn tới mặt ngoài cửa sổ kính ở mọi hướng, nhưng ở mặt trong cửa sổ hệ thống điều áp khoang lái cũng đang đẩy ngược ra với áp suất không khí đúng bằng <code>p<sub>trong</sub> = 100 kPa</code>! Hai thành phần áp lực khí quyển này triệt tiêu hoàn toàn nhau trên diện tích kính <code>S = 0.040 m²</code>.</p>' +
        '<p><b>Bước 2 (Mô hình hóa áp lực ròng bằng khối lượng cột nước biển dựng thẳng trên diện tích <code>S</code>):</b> Khi đã khử sạch áp suất khí quyển và kích thước cửa sổ rất nhỏ so với độ sâu <code>h = 250 m</code>, độ lớn hợp lực ép ròng <code>F</code> vuông góc vào tấm kính (dù kính đặt nghiêng hay thẳng đứng trên vỏ tàu) bằng đúng <b>trọng lượng của một cột nước biển hình lăng trụ đứng</b> có tiết diện đáy <code>S = 0.040 m²</code> và chiều cao <code>h = 250 m</code>! Thể tích và khối lượng của cột nước biển tưởng tượng này là:</p>' +
        '<div class="math-block">V<sub>cột</sub> = S × h = 0.040 m² × 250 m = 10.0 m³ ⇒ M<sub>cột</sub> = ρ × V<sub>cột</sub> = 1020 kg/m³ × 10.0 m³ = 10 200 kg</div>' +
        '<p><b>Bước 3 (Tính trọng lượng cột nước 10.2 tấn mà không cần qua đơn vị trung gian Pascal):</b> Với gia tốc trọng trường <code>g = 10 m/s²</code>, trọng lượng của <code>10 200 kg</code> (<code>10.2 tấn</code>) nước biển đè lên ô cửa sổ nhỏ là:</p>' +
        '<div class="math-block">F = M<sub>cột</sub> × g = 10 200 kg × 10 m/s² = 102 000 N = ' + H.frac('102 000', '1000') + ' kN = 102 kN</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Mô hình cột nước biển tương đương thể tích <code>10.0 m³</code> nặng <code>10.2 tấn</code> cho trực tiếp <code>F = 102 kN</code>.</p>'
    },

    '107-4': {
      tab: 'Cách 3: Hệ số khuếch đại hình học c/a',
      title: 'Khai thác tỉ lệ nghịch diện tích tiếp xúc khi giữ chung cạnh b để nhân hệ số tăng áp suất (c/a − 1)',
      html:
        '<p><b>Bước 1 (Phân tích bất biến áp lực và cạnh tiếp xúc chung trong phép xoay viên gạch):</b> Khi xoay viên gạch đặc khối lượng <code>m = 2.00 kg</code> trên mặt sàn nằm ngang, áp lực vuông góc lên sàn là bất biến và bằng trọng lượng viên gạch <code>P = m g = 2.00 × 10 = 20.0 N</code>. Đặc biệt, so sánh mặt đáy lúc nằm bẹt (<code>S₁ = b × c</code>, với <code>b = 10.0 cm = 0.10 m</code>, <code>c = 20.0 cm = 0.20 m</code>) và mặt đáy lúc dựng đứng (<code>S₂ = a × b</code>, với <code>a = 5.0 cm = 0.05 m</code>), ta thấy cạnh <code>b</code> được giữ nguyên, chỉ có cạnh tiếp xúc còn lại thu hẹp từ <code>c</code> xuống <code>a</code>!</p>' +
        '<p><b>Bước 2 (Thiết lập hệ số khuếch đại áp suất <code>k = c ÷ a</code> mà không cần tính riêng <code>p₂</code> hay <code>D</code>):</b> Với cùng áp lực <code>P</code>, áp suất <code>p = P ÷ S</code> tỉ lệ nghịch với diện tích mặt tiếp xúc. Tỉ số thu hẹp diện tích cũng chính là hệ số nhân áp suất từ trạng thái 1 sang trạng thái 2:</p>' +
        '<div class="math-block">k = ' + H.frac('p₂', 'p₁') + ' = ' + H.frac('S₁', 'S₂') + ' = ' + H.frac('b × c', 'a × b') + ' = ' + H.frac('c', 'a') + ' = ' + H.frac('20.0 cm', '5.0 cm') + ' = 4 ⇒ Δp = p₂ − p₁ = (4 − 1) p₁ = 3 p₁</div>' +
        '<p><b>Bước 3 (Tính áp suất nền lúc nằm bẹt <code>p₁</code> và nhân ba thu ngay độ tăng áp suất):</b> Diện tích mặt lớn nhất lúc nằm bẹt là <code>S₁ = 0.10 m × 0.20 m = 0.020 m²</code>, cho áp suất nền và độ tăng áp suất cần tìm:</p>' +
        '<div class="math-block">p₁ = ' + H.frac('20.0 N', '0.020 m²') + ' = 1000 Pa = 1.0 kPa ⇒ Δp = 3 p₁ = 3 × 1.0 kPa = 3.0 kPa &nbsp; (tức 3 kPa)</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Tỉ số co cạnh đáy <code>c ÷ a = 4</code> khi chung cạnh <code>b</code> giúp nhẩm gọn độ tăng áp suất <code>Δp = 3 p₁ = 3.0 kPa</code> (<code>3 kPa</code>).</p>'
    },

    '108-2': {
      tab: 'Cách 3: Độ dẫn điện & Điện trở đèn R₃',
      title: 'Giải mã độ dẫn điện G = 1/R của cụm song song để xác định điện trở dây tóc R₃ và công suất Joule–Ôm',
      html:
        '<p><b>Bước 1 (Xác định hiệu điện thế cụm song song và khái niệm độ dẫn điện <code>G = I ÷ U</code>):</b> Trong cấu trúc nối tiếp <code>Đ₁ nt (Đ₂ // Đ₃)</code> dưới nguồn <code>U = 12.0 V</code>, biết vôn kế trên <code>Đ₁</code> chỉ <code>U₁ = 7.0 V</code> nên hiệu điện thế chung đặt vào hai nhánh song song là <code>U₂₃ = U − U₁ = 12.0 − 7.0 = 5.0 V</code>. Thay vì trừ dòng điện trực tiếp, trong lý thuyết mạch điện ta xét đại lượng <b>độ dẫn điện</b> <code>G = 1 ÷ R = I ÷ U</code> (đơn vị <code>Ω⁻¹</code> hay Siemens <code>S</code>) đặc trưng cho khả năng dẫn dòng của từng phần tử tại chế độ sáng ổn định.</p>' +
        '<p><b>Bước 2 (Tách độ dẫn điện <code>G₃</code> và điện trở thực <code>R₃</code> của bóng đèn thứ ba):</b> Dòng mạch chính đi vào toàn cụm song song là <code>I₁ = 0.80 A</code>, còn dòng qua nhánh đèn 2 là <code>I₂ = 0.30 A</code>, nên độ dẫn điện tương đương của cả cụm <code>(Đ₂ // Đ₃)</code> và của riêng <code>Đ₂</code> lần lượt là:</p>' +
        '<div class="math-block">G₂₃ = ' + H.frac('I₁', 'U₂₃') + ' = ' + H.frac('0.80 A', '5.0 V') + ' = 0.16 Ω⁻¹; &nbsp; G₂ = ' + H.frac('I₂', 'U₂₃') + ' = ' + H.frac('0.30 A', '5.0 V') + ' = 0.06 Ω⁻¹</div>' +
        '<p>Vì hai nhánh mắc song song có độ dẫn điện cộng tính (<code>G₂₃ = G₂ + G₃</code>), bóng đèn <code>Đ₃</code> có độ dẫn điện <code>G₃ = 0.16 − 0.06 = 0.10 Ω⁻¹</code>, ứng với điện trở dây tóc khi sáng là <code>R₃ = 1 ÷ 0.10 = 10.0 Ω</code>.</p>' +
        '<p><b>Bước 3 (Tính công suất tiêu thụ trên <code>Đ₃</code> theo công thức điện trở):</b> Áp dụng công thức công suất điện theo hiệu điện thế và điện trở cho bóng đèn <code>Đ₃</code>:</p>' +
        '<div class="math-block">P₃ = ' + H.frac('U₂₃²', 'R₃') + ' = ' + H.frac('(5.0 V)²', '10.0 Ω') + ' = ' + H.frac('25.0', '10.0') + ' = 2.5 W</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phương pháp cộng tính độ dẫn điện xác định thêm được điện trở nóng sáng <code>R₃ = 10.0 Ω</code> và chốt <code>P₃ = 2.5 W</code>.</p>'
    },

    '108-3': {
      tab: 'Cách 3: Định mức chi phí theo ngày',
      title: 'Thiết lập đơn giá vận hành mỗi giờ chạy máy và định mức tiền điện từng ngày trước khi nhân chu kỳ tháng',
      html:
        '<p><b>Bước 1 (Tính đơn giá chi phí vận hành cho đúng 1 giờ đun liên tục của ấm):</b> Vì ấm điện định mức <code>220 V – 1500 W</code> được cắm đúng vào mạng điện ổn định <code>220 V</code>, ấm phát huy đúng công suất định mức <code>P = 1500 W = 1.5 kW</code>. Thay vì cộng dồn tổng thời gian cả tháng trước, ta nhân trực tiếp công suất <code>1.5 kW</code> với giá điện <code>2500 đồng/kWh = 2.5 nghìn đồng/kWh</code> để biết ngay số tiền phải trả cho mỗi <b>một giờ</b> ấm hoạt động:</p>' +
        '<div class="math-block">c<sub>giờ</sub> = 1.5 kW × 2.5 nghìn đồng/kWh = 3.75 nghìn đồng/giờ</div>' +
        '<p><b>Bước 2 (Quy đổi ra định mức chi phí điện năng hằng ngày của gia đình):</b> Mỗi ngày chiếc ấm vận hành trung bình <code>τ<sub>ngày</sub> = 40 phút = (40 ÷ 60) giờ = (2 ÷ 3) giờ</code>. Nhân phân số thời gian này với đơn giá giờ vận hành <code>c<sub>giờ</sub></code>, ta phát hiện ra một con số thực tế cực kỳ tròn trịa cho chi phí mỗi ngày:</p>' +
        '<div class="math-block">c<sub>ngày</sub> = ' + H.frac('2', '3') + ' giờ/ngày × 3.75 nghìn đồng/giờ = 2.50 nghìn đồng/ngày &nbsp; (đúng 1.0 kWh/ngày)</div>' +
        '<p><b>Bước 3 (Nhân định mức ngày cho chu kỳ 30 ngày của tháng thanh toán):</b> Duy trì đều đặn mức tiêu thụ <code>2.50 nghìn đồng/ngày</code> suốt <code>N = 30 ngày</code> liên tiếp trong tháng, tổng số tiền điện của riêng chiếc ấm là:</p>' +
        '<div class="math-block">T = 30 ngày × 2.50 nghìn đồng/ngày = 75 nghìn đồng</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Quy chuẩn về chi phí vận hành mỗi ngày (<code>2.50 nghìn đồng/ngày</code>) giúp nhẩm chính xác hóa đơn tháng là <code>75 nghìn đồng</code>.</p>'
    },

    '108-4': {
      tab: 'Cách 3: Điện lượng Coulomb & Joule SI',
      title: 'Giải thuần túy trong hệ đơn vị quốc tế cơ bản SI thông qua tổng điện tích dịch chuyển q (C) và công A (J)',
      html:
        '<p><b>Bước 1 (Quy đổi dung lượng <code>mAh</code> về tổng điện tích dịch chuyển chuẩn SI Coulomb):</b> Bản chất vật lí của thông số <code>Q = 10 000 mAh = 10.0 Ah</code> không phải là năng lượng mà là <b>tổng điện lượng</b> <code>q = I × t</code> mà lõi pin Lithium-ion có thể bơm qua mạch ngoài khi xả cạn từ <code>100%</code> về <code>0%</code>. Đổi sang đơn vị điện tích chuẩn quốc tế Coulomb (<code>1 Ah = 1 A × 3600 s = 3600 C</code>):</p>' +
        '<div class="math-block">q = 10.0 A × 3600 s = 36 000 C = 3.60 × 10⁴ C</div>' +
        '<p><b>Bước 2 (Tính tổng năng lượng hóa – điện dự trữ và công hữu ích theo đơn vị Joule):</b> Khi tổng điện tích <code>q = 36 000 C</code> được lực lạ nguồn pin dịch chuyển qua hiệu điện thế danh định <code>U = 3.70 V</code> (<code>1 V = 1 J/C</code>), công toàn phần của lõi pin là <code>E<sub>pin</sub> = q × U = 36 000 C × 3.70 J/C = 133 200 J</code>. Sau khi đi qua mạch điện tử ổn áp có hiệu suất <code>η = 90% = 0.90</code>, phần điện năng thực sự nuôi bóng đèn LED là:</p>' +
        '<div class="math-block">A<sub>ích</sub> = η × E<sub>pin</sub> = 0.90 × 133 200 J = 119 880 J</div>' +
        '<p><b>Bước 3 (Chia cho công suất chuẩn SI <code>W = J/s</code> để suy ra thời gian sáng tối đa):</b> Bóng đèn LED cắm trại tiêu thụ đều đặn <code>P = 3.33 W = 3.33 J/s</code>, nên tổng thời gian thắp sáng tính bằng giây rồi đổi về giờ là:</p>' +
        '<div class="math-block">τ = ' + H.frac('A<sub>ích</sub>', 'P') + ' = ' + H.frac('119 880 J', '3.33 J/s') + ' = 36 000 s ⇒ t<sub>max</sub> = ' + H.frac('36 000 s', '3600 s/giờ') + ' = 10 giờ</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Đi từ định nghĩa gốc <code>q = 36 000 C</code> và <code>A<sub>ích</sub> = 119 880 J</code> trong hệ SI xác nhận thời gian sáng tối đa là <code>10 giờ</code>.</p>'
    },

    '109-2': {
      tab: 'Cách 3: Ngoại suy giới hạn bước tức thời',
      title: 'Khảo sát hàm tuyến tính số bậc tự bước theo thời gian n(t) và lấy tung độ gốc tại giới hạn t = 0',
      html:
        '<p><b>Bước 1 (Thiết lập hàm bậc nhất giảm dần của số bậc chân bước theo thời gian đi thang):</b> Từ hai lần đo cùng chiều thang cuốn, thời gian học sinh ở trên thang lần lượt là <code>t₁ = n₁ ÷ u₁ = 20 ÷ 1 = 20 s</code> (ứng với <code>n₁ = 20 bậc</code>) và <code>t₂ = n₂ ÷ u₂ = 32 ÷ 2 = 16 s</code> (ứng với <code>n₂ = 32 bậc</code>). Vì tổng số bậc lộ ra <code>N = n + u₀ t</code> là hằng số, nên nếu coi thời gian đi thang <code>t</code> là biến độc lập trên trục hoành thì số bậc người phải tự bước là một hàm bậc nhất theo <code>t</code>:</p>' +
        '<div class="math-block">n(t) = N − u₀ t</div>' +
        '<p><b>Bước 2 (Giải mã ý nghĩa vật lí tuyệt đẹp của giao điểm trục tung tại giới hạn <code>t = 0</code>):</b> Trên đồ thị đường thẳng <code>n(t)</code>, tung độ gốc tại <code>t = 0</code> cho <code>n(0) = N − u₀ × 0 = N</code>! Về mặt vật lí, nếu một người chạy vọt từ chân lên đỉnh thang trong khoảng thời gian cực ngắn tiến tới <code>0 s</code>, động cơ thang cuốn chưa kịp đẩy thêm bất kỳ bậc nào, nên số bậc chân người đó tự bước chính bằng <b>toàn bộ số bậc nhìn thấy <code>N</code></b> khi thang đứng yên!</p>' +
        '<p><b>Bước 3 (Ngoại suy tuyến tính dọc đường thẳng đi qua hai điểm <code>(20 s; 20 bậc)</code> và <code>(16 s; 32 bậc)</code>):</b> Độ dốc của đường thẳng là <code>Δn ÷ Δt = (32 − 20) ÷ (16 − 20) = −3 bậc/s</code> (cứ rút ngắn <code>4 s</code> trên thang thì phải bước bù thêm <code>+12 bậc</code>). Từ mốc <code>t₁ = 20 s</code> lùi đều <code>5</code> nhịp (<code>5 × 4 s = 20 s</code>) về gốc <code>t = 0 s</code>:</p>' +
        '<div class="math-block">N = n(0) = n₁ + ' + H.frac('32 − 20', '20 − 16') + ' × (20 − 0) = 20 + 3 × 20 = 80 bậc</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Ngoại suy đường thẳng thực nghiệm <code>n(t)</code> về giới hạn chạy tức thời <code>t = 0</code> trả về ngay <code>N = 80 bậc</code>.</p>'
    },

    '109-3': {
      tab: 'Cách 3: Đếm tần số gặp trong 600 s',
      title: 'Đếm số vòng nguyên và số lần hội ngộ trong khung thời gian chuẩn 600 giây theo quy luật tần số phách',
      html:
        '<p><b>Bước 1 (Chọn khung thời gian khảo sát chuẩn <code>T₀ = 600 s</code> để quy về số vòng chạy nguyên):</b> Thay vì tính riêng từng chu kỳ gặp nhau hay dùng vận tốc góc radian, ta xét cả hai vận động viên cùng chạy liên tục trong một cửa sổ thời gian chung <code>T₀ = 600 s</code> (<code>10 phút</code>, chọn trùng trị số với chu vi <code>C = 600 m</code>). Trong <code>600 s</code> này, số vòng sân trọn vẹn mà mỗi người hoàn thành lần lượt là hai số nguyên:</p>' +
        '<div class="math-block">N₁ = ' + H.frac('v₁ × T₀', 'C') + ' = ' + H.frac('7.0 × 600', '600') + ' = 7 vòng; &nbsp; N₂ = ' + H.frac('v₂ × T₀', 'C') + ' = ' + H.frac('5.0 × 600', '600') + ' = 5 vòng</div>' +
        '<p><b>Bước 2 (Đếm tổng số lần gặp nhau trong <code>600 s</code> ở hai chế độ cùng chiều và ngược chiều):</b> Giả sử lúc <code>t = 0</code> hai người cùng rời vạch đích:</p>' +
        '<ul><li><b>Khi chạy cùng chiều:</b> Cứ mỗi lần người 1 vượt hơn người 2 thêm đúng <code>1 vòng</code> thì hai người gặp nhau 1 lần. Suốt <code>600 s</code>, hiệu số vòng tích lũy là <code>M<sub>cùng</sub> = N₁ − N₂ = 7 − 5 = 2 lần gặp</code> (quy luật tần số phách <code>f<sub>cùng</sub> = f₁ − f₂</code>).</li>' +
        '<li><b>Khi chạy ngược chiều:</b> Cứ mỗi khi tổng số vòng hai người quét gộp lại tăng thêm <code>1 vòng</code> thì hai người chạm mặt 1 lần. Suốt <code>600 s</code>, tổng số vòng quét được là <code>M<sub>ngược</sub> = N₁ + N₂ = 7 + 5 = 12 lần gặp</code> (tần số đối đầu <code>f<sub>ngược</sub> = f₁ + f₂</code>).</li></ul>' +
        '<p><b>Bước 3 (Suy ra tỉ số khoảng thời gian từ tính tỉ lệ nghịch với số lần gặp):</b> Vì khoảng thời gian giữa hai lần gặp liên tiếp bằng tổng thời gian <code>T₀</code> chia cho số lần gặp (<code>Δt = T₀ ÷ M</code>), tỉ số thời gian nghịch đảo với tỉ số lần gặp:</p>' +
        '<div class="math-block">k = ' + H.frac('Δt<sub>cùng</sub>', 'Δt<sub>ngược</sub>') + ' = ' + H.frac('M<sub>ngược</sub>', 'M<sub>cùng</sub>') + ' = ' + H.frac('12 lần', '2 lần') + ' = 6</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Đếm số lần hội ngộ nguyên trong 10 phút (<code>12 lần</code> ngược chiều so với <code>2 lần</code> cùng chiều) cho ngay <code>k = 6</code>.</p>'
    },

    '109-4': {
      tab: 'Cách 3: Ống nghiêng Bradley & Lượng giác',
      title: 'Dựng thí nghiệm ống thu mưa nghiêng không chạm thành (mô hình quang sai Bradley) và chiếu lượng giác',
      html:
        '<p><b>Bước 1 (Thiết lập góc nghiêng <code>α</code> của ống rỗng gắn trên tàu để hạt mưa lọt thẳng dọc trục ống):</b> Lấy cảm hứng từ thí nghiệm kinh điển của nhà thiên văn James Bradley về hiện tượng quang sai ánh sáng sao, ta gắn cố định bên ngoài cửa sổ toa tàu một ống rỗng thẳng hẹp nghiêng góc <code>α</code> so với phương thẳng đứng (miệng trên hướng về phía đầu tàu). Để hạt mưa rơi thẳng đứng với tốc độ đất <code>v₁ = 8.0 m/s</code> đi lọt từ tâm miệng trên xuống tâm đáy ống (chiều cao đứng <code>H</code>) mà không chạm thành ống, trong thời gian rơi <code>τ = H ÷ v₁</code> toa tàu phải mang đáy ống tiến ngang đúng đoạn độ lệch ngang của ống là <code>L = v₂ τ</code> (với <code>v₂ = 6.0 m/s</code>):</p>' +
        '<div class="math-block">tan α = ' + H.frac('L', 'H') + ' = ' + H.frac('v₂ τ', 'v₁ τ') + ' = ' + H.frac('v₂', 'v₁') + ' = ' + H.frac('6.0', '8.0') + ' = ' + H.frac('3', '4') + ' = 0.75</div>' +
        '<p><b>Bước 2 (Tính hệ số cosin góc nghiêng vệt mưa từ hằng đẳng thức lượng giác):</b> Với góc nhọn <code>α</code> thỏa mãn <code>tan α = 3/4</code>, áp dụng hệ thức <code>1 + tan² α = 1 ÷ cos² α</code>:</p>' +
        '<div class="math-block">' + H.frac('1', 'cos² α') + ' = 1 + (' + H.frac('3', '4') + ')² = 1 + ' + H.frac('9', '16') + ' = ' + H.frac('25', '16') + ' ⇒ cos α = ' + H.frac('4', '5') + ' = 0.80</div>' +
        '<p><b>Bước 3 (Chiếu vận tốc tương đối lên trục thẳng đứng để rút ra tốc độ hạt mưa đối với khách):</b> Vì đoàn tàu chỉ chạy theo phương nằm ngang (không có vận tốc thẳng đứng), hình chiếu vận tốc của hạt mưa lên phương thẳng đứng đối với hành khách trên tàu vẫn giữ nguyên bằng <code>v₁ = 8.0 m/s</code>, đồng thời bằng <code>v₁₂ cos α</code>:</p>' +
        '<div class="math-block">v₁₂ cos α = v₁ ⇒ v₁₂ = ' + H.frac('v₁', 'cos α') + ' = ' + H.frac('8.0 m/s', '0.80') + ' = 10 m/s</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phương pháp góc nghiêng ống thu mưa Bradley (<code>tan α = 3/4, cos α = 0.80</code>) cho cả hướng vệt mưa lẫn tốc độ <code>v₁₂ = 10 m/s</code>.</p>'
    },

    '110-2': {
      tab: 'Cách 3: Phân rã đơn vị lò xo chuẩn',
      title: 'Quy đổi lò xo mềm thành hai lò xo chuẩn đồng chất mắc nối tiếp để đưa hệ về chuỗi 3 đoạn giống hệt nhau',
      html:
        '<p><b>Bước 1 (Nhận diện tỉ số nguyên độ cứng và quy luật cắt ghép lò xo đồng chất):</b> So sánh độ cứng hai lò xo <code>k₁ = 150 N/m</code> và <code>k₂ = 300 N/m</code>, ta thấy <code>k₂</code> cứng gấp đôi <code>k₁</code> (<code>k₂ ÷ k₁ = 300 ÷ 150 = 2</code>). Theo định luật vật lí về cấu tạo lò xo (độ cứng tỉ lệ nghịch với số vòng dây hay chiều dài tự nhiên khi cùng tiết diện và vật liệu), một lò xo có độ cứng <code>k₁ = 150 N/m</code> hoàn toàn tương đương cơ học với <b>hai lò xo chuẩn</b> có độ cứng <code>k₀ = 300 N/m</code> mắc nối tiếp nhau!</p>' +
        '<p><b>Bước 2 (Đưa toàn bộ hệ treo về chuỗi đồng nhất gồm <code>N = 3</code> lò xo chuẩn nối tiếp):</b> Khi mắc nối tiếp lò xo <code>1</code> (tương đương <code>2</code> đoạn chuẩn <code>k₀ = 300 N/m</code>) với lò xo <code>2</code> (chính là <code>1</code> đoạn chuẩn <code>k₀ = 300 N/m</code>), toàn bộ hệ trở thành một chuỗi thẳng đứng gồm <code>N = 2 + 1 = 3</code> lò xo chuẩn giống hệt nhau, mỗi đoạn đều chịu chung lực kéo bằng trọng lượng quả nặng <code>P = m g = 2.0 × 10 = 20 N</code>.</p>' +
        '<p><b>Bước 3 (Tính độ dãn của một đoạn chuẩn rồi nhân ba để khử mẫu số):</b> Dưới lực kéo <code>P = 20 N</code>, mỗi đoạn lò xo chuẩn <code>k₀ = 300 N/m</code> dãn ra một lượng <code>δ</code> như nhau:</p>' +
        '<div class="math-block">δ = ' + H.frac('P', 'k₀') + ' = ' + H.frac('20 N', '300 N/m') + ' = ' + H.frac('1', '15') + ' m = ' + H.frac('100', '15') + ' cm = ' + H.frac('20', '3') + ' cm</div>' +
        '<p>Nhân cho <code>N = 3</code> đoạn chuẩn trong chuỗi nối tiếp, mẫu số <code>3</code> tự rút gọn sạch sẽ:</p>' +
        '<div class="math-block">Δℓ = 3 × δ = 3 × ' + H.frac('20', '3') + ' cm = 20 cm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Quy hệ hai lò xo khác nhau về <code>3</code> đơn vị lò xo chuẩn <code>300 N/m</code> nối tiếp cho ngay tổng độ dãn <code>Δℓ = 20 cm</code>.</p>'
    },

    '110-3': {
      tab: 'Cách 3: Tách lực ma sát & Tỉ lệ nhiệt mất',
      title: 'Xác định tường minh lực ma sát trượt dọc ván và lấy 100% trừ đi tỉ phần năng lượng tiêu tán thành nhiệt',
      html:
        '<p><b>Bước 1 (Phân tích cân bằng lực dọc mặt phẳng nghiêng để tìm lực ma sát trượt <code>F<sub>ms</sub></code>):</b> Trọng lượng thùng thiết bị là <code>P = m g = 50 × 10 = 500 N</code>. Với tấm ván dài <code>L = 6.0 m</code> bắc lên độ cao <code>h = 1.8 m</code> (độ dốc <code>sin α = h ÷ L = 1.8 ÷ 6.0 = 0.30</code>), thành phần trọng lực kéo thùng hàng tụt xuống dọc mặt ván là <code>P<sub>x</sub> = P sin α = 500 × 0.30 = 150 N</code>. Vì người công nhân kéo thùng đi lên <b>thẳng đều</b> (hợp lực dọc ván bằng <code>0</code>) với lực <code>F = 200 N</code>, phần lực vượt trội dùng để thắng lực ma sát trượt của mặt ván nhám là:</p>' +
        '<div class="math-block">F = P<sub>x</sub> + F<sub>ms</sub> ⇒ F<sub>ms</sub> = F − P<sub>x</sub> = 200 N − 150 N = 50 N</div>' +
        '<p><b>Bước 2 (Tính nhiệt lượng hao phí do ma sát và tỉ phần tổn thất cơ năng):</b> Khi thùng trượt hết chiều dài tấm ván <code>L = 6.0 m</code>, lực ma sát trượt sinh công cản chuyển hóa thành nhiệt lượng hao phí <code>Q<sub>mất</sub> = F<sub>ms</sub> × L = 50 × 6.0 = 300 J</code> trên tổng công người thực hiện <code>A<sub>tp</sub> = F × L = 200 × 6.0 = 1200 J</code>. Tỉ phần năng lượng hao phí do ma sát bằng:</p>' +
        '<div class="math-block">η<sub>mất</sub> = ' + H.frac('Q<sub>mất</sub>', 'A<sub>tp</sub>') + ' × 100% = ' + H.frac('F<sub>ms</sub>', 'F') + ' × 100% = ' + H.frac('50 N', '200 N') + ' × 100% = 25%</div>' +
        '<p><b>Bước 3 (Áp dụng định luật bảo toàn năng lượng suy ra hiệu suất cơ học <code>H</code>):</b> Vì thùng chuyển động đều (động năng không đổi), tổng công toàn phần chia trọn vẹn thành thế năng có ích cộng nhiệt năng ma sát (<code>H + η<sub>mất</sub> = 100%</code>):</p>' +
        '<div class="math-block">H = 100% − η<sub>mất</sub> = 100% − 25% = 75%</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Tách trực tiếp lực ma sát trượt <code>F<sub>ms</sub> = 50 N</code> (chiếm <code>25%</code> lực kéo) khẳng định hiệu suất mặt phẳng nghiêng đạt <code>H = 75%</code>.</p>'
    },

    '110-4': {
      tab: 'Cách 3: Cân bằng công suất tức thời',
      title: 'Liên hệ tỉ số tốc độ dài đồng trục v_tay / v_gàu = R / r với phương trình hiệu suất công suất tức thời',
      html:
        '<p><b>Bước 1 (Thiết lập tỉ số vận tốc dài tức thời giữa điểm đặt tay quay và dây kéo gàu):</b> Khác với cách xét công trong 1 vòng quay (<code>2πR</code>) hay cân bằng mômen tĩnh, ta xét động học quay tức thời của trục tời khi đang vận hành ổn định với tốc độ góc <code>ω &gt; 0</code>. Vì trống gỗ cuốn dây (<code>r = 8.0 cm</code>) và tay quay sắt (<code>R = 40.0 cm</code>) gắn cứng đồng trục, tốc độ dài của bàn tay ở đầu mút tay quay (<code>v<sub>tay</sub> = ω R</code>) luôn gấp tốc độ đi lên của gàu nước (<code>v<sub>gàu</sub> = ω r</code>) một hệ số động học cố định:</p>' +
        '<div class="math-block">k<sub>v</sub> = ' + H.frac('v<sub>tay</sub>', 'v<sub>gàu</sub>') + ' = ' + H.frac('ω R', 'ω r') + ' = ' + H.frac('R', 'r') + ' = ' + H.frac('40.0 cm', '8.0 cm') + ' = 5 ⇒ v<sub>tay</sub> = 5 v<sub>gàu</sub></div>' +
        '<p><b>Bước 2 (Viết biểu thức công suất cơ học có ích và công suất phát động tức thời):</b> Gàu nước trọng lượng <code>P = 160 N</code> đi lên thẳng đứng đều nên lực căng dây nâng gàu đúng bằng <code>P</code>, ứng với công suất cơ học có ích <code>𝒫<sub>ích</sub> = P × v<sub>gàu</sub></code>. Tay người tác dụng lực <code>F</code> luôn vuông góc với tay quay (cùng hướng với vận tốc tiếp tuyến <code>v<sub>tay</sub></code>), nên công suất toàn phần đưa vào trục tời là <code>𝒫<sub>tp</sub> = F × v<sub>tay</sub> = 5 F × v<sub>gàu</sub></code>.</p>' +
        '<p><b>Bước 3 (Áp dụng hệ thức hiệu suất công suất để giải lực kéo thực tế <code>F</code>):</b> Với hiệu suất cơ học <code>H = 80% = 0.80</code>, ta có <code>𝒫<sub>ích</sub> = H × 𝒫<sub>tp</sub></code> (tích <code>0.80 × 5 = 4.0</code> chính là hệ số lợi lực thực tế của máy):</p>' +
        '<div class="math-block">P × v<sub>gàu</sub> = H × (5 F × v<sub>gàu</sub>) ⇔ 160 = 0.80 × 5 × F = 4.0 F ⇒ F = ' + H.frac('160 N', '4.0') + ' = 40 N</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phương pháp cân bằng công suất tức thời cho hệ số lợi lực thực tế bằng <code>4.0</code> và chốt lực quay <code>F = 40 N</code>.</p>'
    },

    '111-2': {
      tab: 'Cách 3: Định mức giãn trên 1 km đường sắt',
      title: 'Tính tổng độ dãn nhiệt trên mỗi kilômét tuyến đường sắt rồi chia đều cho mật độ 80 mối nối/km',
      html:
        '<p><b>Bước 1 (Tính suất biến dạng nhiệt tỉ đối trên mỗi mét chiều dài ray thép):</b> Khi nhiệt độ thép ray tăng từ lúc lắp đặt mùa lạnh <code>t₀ = 10 °C</code> lên đỉnh nắng mùa hè <code>t = 60 °C</code> (độ tăng nhiệt độ <code>Δt = 60 − 10 = 50 °C = 50 K</code>), hệ số nở dài <code>α = 1.2 × 10⁻⁵ K⁻¹</code> cho biết mỗi <code>1 m</code> chiều dài thép sẽ nở thêm một lượng biến dạng tỉ đối <code>ε</code>:</p>' +
        '<div class="math-block">ε = α × Δt = (1.2 × 10⁻⁵ K⁻¹) × 50 K = 6.0 × 10⁻⁴ = 0.60 mm/m</div>' +
        '<p><b>Bước 2 (Quy mô hóa lên chuẩn kỹ thuật cầu đường <code>1 km = 1000 m</code> tuyến ray):</b> Trong kỹ thuật đường sắt thực địa, kỹ sư thường kiểm soát tổng lượng dãn nở trên mỗi kilômét lý trình. Với định mức <code>0.60 mm</code> trên mỗi mét, cả đoạn tuyến dài <code>L<sub>tuyến</sub> = 1 km = 1000 m</code> sẽ dãn dài tổng cộng <code>ΔL<sub>1km</sub> = 1000 m × 0.60 mm/m = 600 mm</code> (nửa mét hơn nếu không chừa khe hở!).</p>' +
        '<p><b>Bước 3 (Đếm mật độ số mối nối trên 1 km và chia đều tổng độ dãn):</b> Vì mỗi thanh ray tiêu chuẩn lúc lắp đặt ở <code>10 °C</code> dài <code>L₀ = 12.5 m</code>, trên mỗi <code>1000 m</code> đường ray có đúng <code>N = 1000 ÷ 12.5 = 80</code> thanh ray nối đuôi nhau, đi kèm đúng <code>80</code> khe hở mối nối. Chia đều <code>600 mm</code> độ dãn cho <code>80</code> khe hở trên mỗi kilômét:</p>' +
        '<div class="math-block">ΔL = ' + H.frac('ΔL<sub>1km</sub>', 'N') + ' = ' + H.frac('600 mm', '80') + ' = 7.5 mm</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Quy chiếu về định mức giãn <code>600 mm/km</code> chia cho mật độ <code>80 mối nối/km</code> cho kết quả thực tiễn sắc nét <code>ΔL = 7.5 mm</code>.</p>'
    },

    '111-3': {
      tab: 'Cách 3: Bảo toàn khối lượng & D(t)',
      title: 'Thiết lập bảo toàn khối lượng thủy ngân qua sự suy giảm khối lượng riêng D(t) để chứng minh tính chính xác tuyệt đối ở 100 °C',
      html:
        '<p><b>Bước 1 (Biểu diễn tổng khối lượng thủy ngân ban đầu và khối lượng riêng ở <code>100 °C</code>):</b> Gọi <code>D₀</code> là khối lượng riêng của thủy ngân nguyên chất ở <code>t₀ = 0 °C</code>. Ban đầu bình thủy tinh dung tích <code>V₀ = 100.0 cm³</code> chứa đầy thủy ngân ở <code>0 °C</code>, nên tổng khối lượng thủy ngân là bất biến <code>m₀ = D₀ V₀</code>. Khi đun nóng lên <code>t = 100 °C</code> (<code>Δt = 100 K</code>), một khối thủy ngân cố định bất kỳ nở thể tích theo hệ số <code>1 + β<sub>Hg</sub> Δt = 1 + 1.80 × 10⁻⁴ × 100 = 1.0180</code>, nên khối lượng riêng của thủy ngân ở <code>100 °C</code> giảm xuống còn:</p>' +
        '<div class="math-block">D₁ = ' + H.frac('D₀', '1 + β<sub>Hg</sub> Δt') + ' = ' + H.frac('D₀', '1.0180') + '</div>' +
        '<p><b>Bước 2 (Tính khối lượng thủy ngân còn lại trong bình và khối lượng đã tràn ra ngoài):</b> Ở <code>100 °C</code>, dung tích lòng bình thủy tinh nở thành <code>V<sub>bình</sub> = V₀ (1 + β<sub>tt</sub> Δt) = 100.0 × (1 + 0.30 × 10⁻⁴ × 100) = 100.30 cm³</code>. Lượng thủy ngân nóng lấp đầy lòng bình lúc này chỉ có khối lượng <code>m<sub>còn</sub> = D₁ × V<sub>bình</sub></code>, do đó khối lượng thủy ngân đã trào ra khỏi miệng bình là <code>Δm = m₀ − m<sub>còn</sub> = D₀ V₀ − D₁ V<sub>bình</sub></code>.</p>' +
        '<p><b>Bước 3 (Quy đổi khối lượng tràn sang thể tích đo ở đúng <code>100 °C</code> — Khử sạch xấp xỉ):</b> Đề bài chỉ định rõ đo thể tích giọt thủy ngân tràn ở nhiệt độ <code>100 °C</code> (tức chia <code>Δm</code> cho chính <code>D₁</code> chứ không phải <code>D₀</code>!). Thay <code>D₀ ÷ D₁ = 1 + β<sub>Hg</sub> Δt = 1.0180</code>:</p>' +
        '<div class="math-block">ΔV<sub>100 °C</sub> = ' + H.frac('Δm', 'D₁') + ' = ' + H.frac('D₀', 'D₁') + ' V₀ − V<sub>bình</sub> = 100.0 × 1.0180 − 100.30 = 101.80 − 100.30 = 1.5 cm³</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Định luật bảo toàn khối lượng chứng minh công thức ở <code>100 °C</code> chính xác tuyệt đối (không sai số bậc hai) và bằng <code>1.5 cm³</code>.</p>'
    },

    '111-4': {
      tab: 'Cách 3: Tần số nhịp đếm & Độ hụt mỗi giờ',
      title: 'Khảo sát sự suy giảm tần số đếm răng cưa f ∝ ℓ^(−1/2) để tính độ hụt 0.72 giây mỗi giờ nhân 24 giờ',
      html:
        '<p><b>Bước 1 (Liên hệ số chỉ kim đồng hồ trực tiếp với tần số dao động <code>f = 1 ÷ T</code>):</b> Trong cơ cấu con lắc đồng hồ cơ khí, mỗi dao động toàn phần của quả lắc nhả bánh răng thoát tiến đúng một nấc cố định, nên số giây hiển thị trên mặt đồng hồ sau khoảng thời gian thực <code>τ</code> tỉ lệ thuận trực tiếp với <b>tần số dao động</b> <code>f = 1 ÷ T</code> của thanh lắc: <code>τ<sub>hiển thị</sub> = τ × (f ÷ f₀)</code>.</p>' +
        '<p><b>Bước 2 (Khai triển nhị thức bậc nhất cho tần số theo chiều dài nở nhiệt):</b> Vì chu kỳ <code>T ∝ √(ℓ)</code> nên tần số tỉ lệ nghịch với căn bậc hai chiều dài thanh đồng thau: <code>f ÷ f₀ = (ℓ ÷ ℓ₀)<sup>−1/2</sup> = (1 + α Δt)<sup>−1/2</sup></code>. Khi nhiệt độ phòng tăng từ <code>t₀ = 20 °C</code> lên <code>t = 40 °C</code> (<code>Δt = 20 K</code>, với <code>α = 2.0 × 10⁻⁵ K⁻¹</code>), lượng nở tỉ đối rất nhỏ <code>α Δt = 4.0 × 10⁻⁴ ≪ 1</code> cho phép áp dụng xấp xỉ bậc nhất <code>(1 + ε)<sup>−1/2</sup> ≈ 1 − ½ ε</code>:</p>' +
        '<div class="math-block">' + H.frac('f − f₀', 'f₀') + ' ≈ −' + H.frac('1', '2') + ' α Δt = −' + H.frac('1', '2') + ' × (2.0 × 10⁻⁵) × 20 = −2.0 × 10⁻⁴</div>' +
        '<p><b>Bước 3 (Tính tốc độ chạy chậm theo từng giờ rồi nhân cho 24 giờ một ngày đêm):</b> Hệ số âm <code>−2.0 × 10⁻⁴</code> có nghĩa là cứ mỗi <code>1 giờ = 3600 s</code> thực tế trôi qua, đồng hồ bị chậm mất một lượng đều đặn <code>δτ<sub>1h</sub> = 3600 s × 2.0 × 10⁻⁴ = 0.72 s/giờ</code>. Nhân tốc độ trễ theo giờ này cho <code>24 giờ</code> (<code>86400 s</code>) của một ngày đêm:</p>' +
        '<div class="math-block">Δτ = 24 giờ × 0.72 s/giờ = 17.28 s</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Phân tích độ suy giảm tần số nhịp đếm (trễ <code>0.72 s/giờ</code>) cho kết quả chuẩn xác sau một ngày đêm là <code>17.28 s</code>.</p>'
    },

    '112-2': {
      tab: 'Cách 3: Hiệu điện tích lưỡng cực & Cơ số 2',
      title: 'Áp dụng bảo toàn điện tích cho hệ kín {Nhựa + Lông thú} và rút gọn lũy thừa nhị phân 2⁸ ÷ 2⁵ = 2³',
      html:
        '<p><b>Bước 1 (Thiết lập bảo toàn điện tích cho hệ cô lập và độ chênh điện tích lưỡng cực <code>ΔQ</code>):</b> Xét hệ cô lập gồm quả cầu nhựa ê-bô-nít và mảnh lông thú khô: trước khi cọ xát cả hai trung hòa điện nên tổng điện tích toàn hệ bằng <code>0</code>. Sau khi cọ xát, quả cầu nhựa mang điện tích âm <code>q₁ = −1.28 × 10⁻⁸ C</code> thì theo định luật bảo toàn điện tích, mảnh lông thú bắt buộc tích điện dương đối xứng <code>q₂ = +1.28 × 10⁻⁸ C</code>! Như vậy quá trình cọ xát đã mở ra một khoảng chênh lệch điện tích giữa hai vật là:</p>' +
        '<div class="math-block">ΔQ = q₂ − q₁ = (+1.28 × 10⁻⁸ C) − (−1.28 × 10⁻⁸ C) = 2.56 × 10⁻⁸ C</div>' +
        '<p><b>Bước 2 (Tính bước nhảy hiệu điện tích <code>2 e</code> do mỗi electron di cư tạo ra):</b> Mỗi khi có <code>1</code> hạt electron (<code>q<sub>e</sub> = −e</code>) bứt khỏi mảnh lông thú nhảy sang quả cầu nhựa, điện tích lông thú tăng thêm <code>+e</code> đồng thời điện tích quả cầu nhựa giảm đi <code>−e</code>, làm hiệu điện tích <code>(q₂ − q₁)</code> tăng thêm đúng một lượng tử kép <code>δq = (+e) − (−e) = 2 e = 2 × 1.60 × 10⁻¹⁹ C = 3.20 × 10⁻¹⁹ C/hạt</code>.</p>' +
        '<p><b>Bước 3 (Rút gọn nhẩm siêu tốc nhờ cấu trúc lũy thừa cơ số 2 của 256 và 32):</b> Biểu diễn <code>2.56 × 10⁻⁸ = 256 × 10⁻¹⁰ = 2⁸ × 10⁻¹⁰</code> và <code>3.20 × 10⁻¹⁹ = 32 × 10⁻²⁰ = 2⁵ × 10⁻²⁰</code>:</p>' +
        '<div class="math-block">N = ' + H.frac('ΔQ', '2 e') + ' = ' + H.frac('256 × 10⁻¹⁰ C', '32 × 10⁻²⁰ C/hạt') + ' = ' + H.frac('2⁸', '2⁵') + ' × 10¹⁰ = 2³ × 10¹⁰ = 8 × 10¹⁰ hạt</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Bảo toàn điện tích hệ kín kết hợp phép chia lũy thừa nhị phân <code>2⁸ ÷ 2⁵ = 8</code> cho kết quả <code>8 × 10¹⁰ hạt</code>.</p>'
    },

    '112-3': {
      tab: 'Cách 3: Cực tiểu thế năng lưỡng cực từ',
      title: 'Tổng hợp thế năng tương tác từ W(α) của kim la bàn thành hàm điều hòa để chứng minh vị trí cân bằng bền',
      html:
        '<p><b>Bước 1 (Thiết lập hàm thế năng từ tổng cộng của lưỡng cực kim la bàn theo góc lệch <code>α</code>):</b> Xem kim la bàn như một lưỡng cực từ có mômen từ <code>μ<sub>m</sub> &gt; 0</code> có thể quay không ma sát trong mặt phẳng ngang. Khi kim chỉ lệch khỏi hướng Bắc về phía Đông một góc <code>α</code>, véc-tơ mômen từ hợp góc <code>α</code> với từ trường ngang của Trái Đất hướng Bắc (<code>B<sub>Đ</sub> = 20.0 μT</code>) và hợp góc phụ <code>(90° − α)</code> với từ trường cuộn dây hướng Đông (<code>B<sub>c</sub> = 20.0 × √(3) μT</code>). Theo nguyên lý chồng chập, tổng thế năng từ của kim la bàn là:</p>' +
        '<div class="math-block">W(α) = −μ<sub>m</sub> B<sub>Đ</sub> cos α − μ<sub>m</sub> B<sub>c</sub> cos(90° − α) = −μ<sub>m</sub> (20.0 cos α + 20.0 × √(3) sin α)</div>' +
        '<p><b>Bước 2 (Biến đổi lượng giác đưa hàm thế năng về dạng cosin góc lệch pha duy nhất):</b> Đặt thừa số biên độ <code>B₀ = √(20.0² + (20.0 × √(3))²) = √(400 + 1200) = 40.0 μT</code> ra ngoài ngoặc, nhận ra các giá trị lượng giác đặc biệt <code>20.0 ÷ 40.0 = 1/2 = cos 60°</code> và <code>(20.0 × √(3)) ÷ 40.0 = √(3)/2 = sin 60°</code>:</p>' +
        '<div class="math-block">W(α) = −40.0 μ<sub>m</sub> (' + H.frac('1', '2') + ' cos α + ' + H.frac('√(3)', '2') + ' sin α) = −40.0 μ<sub>m</sub> cos(α − 60°)</div>' +
        '<p><b>Bước 3 (Xác định trạng thái cân bằng ổn định từ điểm cực tiểu tuyệt đối của thế năng):</b> Trong cơ học, hệ đạt <b>cân bằng ổn định</b> (bền) tại điểm thế năng <code>W(α)</code> đạt cực tiểu tuyệt đối <code>W<sub>min</sub> = −40.0 μ<sub>m</sub></code> (loại nghiệm cân bằng không bền <code>α = −120°</code> ứng với <code>W<sub>max</sub></code>), tức khi <code>cos(α − 60°) = 1</code>:</p>' +
        '<div class="math-block">α − 60° = 0° ⇒ α = 60°</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Cực tiểu hóa thế năng từ <code>W(α) = −40.0 μ<sub>m</sub> cos(α − 60°)</code> chứng minh chặt chẽ cả độ lớn lẫn tính bền của góc <code>α = 60°</code>.</p>'
    },

    '112-4': {
      tab: 'Cách 3: Công suất nhiệt & Thế hiệu mỗi vòng',
      title: 'Tính tổng công suất tiêu thụ P = U²/R chia cho độ sụt thế trên một vòng dây đơn lẻ u₁ = U/N',
      html:
        '<p><b>Bước 1 (Tính tổng công suất điện tiêu thụ của cuộn dây rơ-le từ <code>U</code> và <code>R</code>):</b> Thay vì tính dòng điện <code>I</code> hay điện trở một vòng dây trước, trong thiết kế cuộn hút điện từ một chiều người ta kiểm soát trực tiếp công suất nhiệt Joule–Lenz tỏa ra trên cuộn dây khi đóng nguồn <code>U = 12.0 V</code> vào tổng điện trở <code>R = 9.6 Ω</code>:</p>' +
        '<div class="math-block">P = ' + H.frac('U²', 'R') + ' = ' + H.frac('(12.0 V)²', '9.6 Ω') + ' = ' + H.frac('144', '9.6') + ' = 15.0 W</div>' +
        '<p><b>Bước 2 (Xác định độ sụt thế trung bình <code>u₁</code> phân bố trên đúng một vòng dây):</b> Vì cuộn nam châm điện gồm <code>N = 400</code> vòng dây đồng quấn nối tiếp liên tục chịu tổng hiệu điện thế <code>U = 12.0 V</code>, hiệu điện thế trung bình rơi trên mỗi vòng dây đơn lẻ là:</p>' +
        '<div class="math-block">u₁ = ' + H.frac('U', 'N') + ' = ' + H.frac('12.0 V', '400 vòng') + ' = 0.030 V/vòng &nbsp; (tức 30 mV/vòng)</div>' +
        '<p><b>Bước 3 (Thiết lập đẳng thức liên hệ công suất <code>P</code> với sức từ động <code>F<sub>m</sub> = N × I</code>):</b> Thế <code>U = N × u₁</code> vào công thức công suất mạch một chiều <code>P = U × I</code>, ta có hệ thức bất biến của máy điện <code>P = (N × u₁) × I = u₁ × (N × I) = u₁ × F<sub>m</sub></code>, từ đó suy ra thẳng số ampe-vòng:</p>' +
        '<div class="math-block">F<sub>m</sub> = ' + H.frac('P', 'u₁') + ' = ' + H.frac('15.0 W', '0.030 V/vòng') + ' = 500 A·vòng</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Tỉ số giữa công suất cuộn hút <code>15.0 W</code> và thế hiệu mỗi vòng <code>0.030 V/vòng</code> cho ngay sức từ động <code>F<sub>m</sub> = 500 A·vòng</code>.</p>'
    },

    '113-2': {
      tab: 'Cách 3: Chuỗi truy đuổi Zeno thiên văn',
      title: 'Khai triển quá trình Mặt Trăng đuổi theo đường thẳng Mặt Trời – Trái Đất thành chuỗi cấp số nhân hội tụ',
      html:
        '<p><b>Bước 1 (Xác định tỉ phần vòng quỹ đạo mà Trái Đất chạy trốn trong đúng 1 tháng sao):</b> Khởi đầu từ thời điểm Trăng tròn (Mặt Trời, Trái Đất, Mặt Trăng thẳng hàng), sau đúng một chu kỳ sao <code>T₁ = 27.32 ngày</code>, Mặt Trăng quay đủ <code>360°</code> đối với các ngôi sao xa. Nhưng trong <code>27.32 ngày</code> ấy, Trái Đất đã kịp tiến trên quỹ đạo quanh Mặt Trời (chu kỳ <code>T₂ = 365.25 ngày</code>) một tỉ phần vòng tròn là:</p>' +
        '<div class="math-block">q = ' + H.frac('T₁', 'T₂') + ' = ' + H.frac('27.32', '365.25') + ' ≈ 0.074798 &nbsp; (tương ứng góc lệch 360° × q ≈ 26.93°)</div>' +
        '<p><b>Bước 2 (Mô tả chuỗi thời gian đuổi bắt nối tiếp giữa Mặt Trăng và trục đối xứng bóng Trái Đất):</b> Vì Mặt Trăng quay một vòng mất <code>T₁</code>, để bù đắp phần góc hụt <code>q</code> vòng đó, Mặt Trăng cần bay thêm thời gian <code>Δt₁ = q T₁ ≈ 2.0435 ngày</code>. Tuy nhiên trong thời gian <code>q T₁</code> này, Trái Đất lại dịch chuyển thêm <code>(q T₁) ÷ T₂ = q²</code> vòng, buộc Mặt Trăng phải đuổi tiếp <code>Δt₂ = q² T₁ ≈ 0.1529 ngày</code>, rồi <code>Δt₃ = q³ T₁ ≈ 0.0114 ngày</code>,… tạo thành chuỗi cấp số nhân vô hạn công bội <code>q &lt; 1</code>.</p>' +
        '<p><b>Bước 3 (Cộng tổng chuỗi cấp số nhân hội tụ thu về chu kỳ giao hội chính xác):</b> Áp dụng công thức tổng chuỗi hình học <code>1 + q + q² + … = 1 ÷ (1 − q)</code>:</p>' +
        '<div class="math-block">T<sub>gh</sub> = T₁ × (1 + q + q² + …) = ' + H.frac('T₁', '1 − q') + ' = ' + H.frac('27.32', '1 − 27.32 ÷ 365.25') + ' = ' + H.frac('27.32 × 365.25', '337.93') + ' ≈ 29.53 ngày</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Chuỗi truy đuổi thiên văn giải thích trực quan phần bù <code>+2.21 ngày</code> sau tháng sao và hội tụ về <code>29.53 ngày</code>.</p>'
    },

    '113-3': {
      tab: 'Cách 3: Hiệu thời gian khứ hồi nhật tâm',
      title: 'Lấy hiệu hai thời gian truyền sóng khứ hồi chuẩn tính từ tâm Mặt Trời tới Sao Hỏa và tới Trái Đất',
      html:
        '<p><b>Bước 1 (Tính mốc thời gian ánh sáng khứ hồi chuẩn Mặt Trời ↔ Trái Đất khử sạch thừa số 3.00):</b> Tại cấu hình xung đối, ba thiên thể nằm thẳng hàng trên một bán kính hướng từ Mặt Trời ra ngoài theo thứ tự <code>Mặt Trời (S) — Trái Đất (E) — Sao Hỏa (M)</code>. Xét một xung ánh sáng giả định đi khứ hồi từ Mặt Trời tới Trái Đất rồi quay lại Mặt Trời: tổng quãng đường đi – về là <code>2 r₁ = 2 × 1.00 AU = 3.00 × 10⁸ km</code>, chia cho tốc độ ánh sáng <code>c = 3.00 × 10⁵ km/s</code> giúp khử gọn thừa số <code>3.00</code> thành số tròn nghìn tuyệt đẹp:</p>' +
        '<div class="math-block">T<sub>E</sub> = ' + H.frac('2 r₁', 'c') + ' = ' + H.frac('3.00 × 10⁸ km', '3.00 × 10⁵ km/s') + ' = 1000 s</div>' +
        '<p><b>Bước 2 (Suy ra thời gian ánh sáng khứ hồi nhật tâm Mặt Trời ↔ Sao Hỏa bằng phép nhân tỉ lệ):</b> Vì thời gian truyền sóng đều tỉ lệ thuận với bán kính quỹ đạo và Sao Hỏa ở khoảng cách <code>r₂ = 1.52 AU = 1.52 r₁</code>, một xung sóng khứ hồi từ Mặt Trời tới Sao Hỏa rồi về lại Mặt Trời sẽ mất thời gian:</p>' +
        '<div class="math-block">T<sub>M</sub> = ' + H.frac('r₂', 'r₁') + ' × T<sub>E</sub> = 1.52 × 1000 s = 1520 s</div>' +
        '<p><b>Bước 3 (Trừ hai hành trình khứ hồi đồng tuyến để thu được độ trễ Trái Đất ↔ Sao Hỏa):</b> Trên tia thẳng hàng <code>S — E — M</code>, hành trình khứ hồi <code>2 × EM = 2 × SM − 2 × SE</code>, nên thời gian trễ khứ hồi từ trạm mặt đất tới xe tự hành Sao Hỏa chính là hiệu hai thời gian trên:</p>' +
        '<div class="math-block">Δt = T<sub>M</sub> − T<sub>E</sub> = 1520 s − 1000 s = 520 s</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Dùng chuẩn khứ hồi nhật tâm <code>1000 s</code> và <code>1520 s</code> giúp tính nhẩm không sai sót thời gian trễ <code>Δt = 520 s</code>.</p>'
    },

    '113-4': {
      tab: 'Cách 3: Tỉ lệ bản ảnh thiên văn (Plate Scale)',
      title: 'Xác lập hệ số phóng đại vị tự không gian K = R/L và hằng số tỉ lệ bản ảnh (km/mm) của buồng tối',
      html:
        '<p><b>Bước 1 (Tính hệ số phóng đại không gian của phép vị tự tâm lỗ kim <code>O</code> trong hệ chuẩn SI):</b> Về mặt hình học không gian, các tia sáng truyền thẳng qua lỗ kim <code>O</code> thực hiện một phép vị tự xuyên tâm biến đĩa ảnh trên màn mờ (cách lỗ kim <code>L = 2.00 m</code>) thành đĩa thực của Mặt Trời (cách lỗ kim <code>R = 1.50 × 10⁸ km = 1.50 × 10¹¹ m</code>). Độ lớn tỉ số vị tự không thứ nguyên <code>K</code> giữa không gian thiên văn và không gian buồng tối là:</p>' +
        '<div class="math-block">K = ' + H.frac('R', 'L') + ' = ' + H.frac('1.50 × 10¹¹ m', '2.00 m') + ' = 7.50 × 10¹⁰</div>' +
        '<p><b>Bước 2 (Hiệu chuẩn hằng số "Tỉ lệ bản ảnh" <code>s<sub>màn</sub></code> theo đơn vị thiên văn thực hành <code>km/mm</code>):</b> Trong kỹ thuật trắc lượng ảnh thiên văn (<i>astrometry</i>), nhà quan sát đặc trưng mỗi kính buồng tối bằng <b>hệ số tỉ lệ bản ảnh</b> (<i>plate scale</i>) <code>s<sub>màn</sub></code>: cứ <code>1 mm</code> đo được trên màn thu tương ứng với <code>K × 1 mm = 7.50 × 10¹⁰ mm</code> kích thước thực tại khoảng cách Mặt Trời. Đổi sang kilômét (<code>1 km = 10⁶ mm</code>):</p>' +
        '<div class="math-block">s<sub>màn</sub> = ' + H.frac('7.50 × 10¹⁰ mm', '10⁶ mm/km') + ' = 7.50 × 10⁴ km/mm = 0.075 × 10⁶ km/mm</div>' +
        '<p><b>Bước 3 (Nhân hằng số tỉ lệ bản ảnh với đường kính ảnh đo được <code>d = 18.6 mm</code>):</b> Mỗi milimét ảnh trên giấy mờ đại diện cho <code>75 000 km</code> (<code>0.075 × 10⁶ km</code>) trên bề mặt Mặt Trời, nên đường kính thực <code>D</code> của Mặt Trời là:</p>' +
        '<div class="math-block">D = s<sub>màn</sub> × d = (0.075 × 10⁶ km/mm) × 18.6 mm = 1.395 × 10⁶ km</div>' +
        '<p>✅ <b>Chốt Cách 3:</b> Hiệu chuẩn tỉ lệ bản ảnh <code>75 000 km/mm</code> của buồng tối lỗ kim xác định chính xác <code>D = 1.395 × 10⁶ km</code>.</p>'
    }
  };

  window.PHYS_V70_VAR_WAY3_L1 = VAR_WAY3_L1;

  var list = window.COMPILED_LEVEL_1 || [];
  for (var i = 0; i < list.length; i++) {
    var p = list[i];
    if (!p || !p.id) continue;
    var exams = [2, 3, 4];
    for (var j = 0; j < exams.length; j++) {
      var ex = exams[j];
      var sub = p['exam' + ex];
      var entry = VAR_WAY3_L1[p.id + '-' + ex];
      if (sub && entry) {
        sub.thirdWayTab = entry.tab;
        sub.thirdWayTitle = entry.title;
        sub.thirdWayHtml = entry.html;
      }
    }
  }
})();
