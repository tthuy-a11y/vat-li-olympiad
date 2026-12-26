/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO v6.0 — EXTENSION MODULE 2 (SUBAGENT 2B)
   4 Chuyên Đề Mới: [113] (Cấp độ 1) & [209, 210, 211] (Cấp độ 2) = 16 Bài Phân Bậc
   Kèm Bách Khoa Định Luật (ENCYCLOPEDIA) & Sư Phạm Sâu (DEEP_PEDAGOGY)
   ========================================================================== */

(function () {
  var TOPIC_113 = {
    id: 113,
    grade: 1,
    domain: 'mech',
    curriculumRank: 13,
    traditions: ['intl', 'eu_cont', 'us'],
    topic: 'Chuyên đề 13: Thiên Văn Thiếu Niên: Thí Nghiệm Eratosthenes, Chu Kỳ Tuần Trăng, Tín Hiệu Sao Hỏa & Buồng Tối Mặt Trời',
    shortTitle: 'Thiên Văn Thiếu Niên: Eratosthenes, Tuần Trăng, Sao Hỏa & Buồng Tối',
    title: 'Đo Chu Vi Trái Đất Bằng Bóng Cọc Ngày Hạ Chí Theo Phương Pháp Eratosthenes',
    exam: 'IJSO Junior Astronomy, Vanda International & European Junior Olympiad Prep',
    stars: 3,
    vizId: 'phys_113_astro_time',
    vizTitle: 'Phòng Thí Nghiệm Thiên Văn Học Đo Đạc: Kinh Tuyến Eratosthenes, Tuần Trăng & Buồng Tối',
    vizGuideHtml: 'Điều chỉnh góc lệch bóng nắng <code>α</code> trên cung kinh tuyến Syene – Alexandria để quan sát mối liên hệ hình học giữa tia sáng Mặt Trời song song, góc ở tâm Trái Đất và chu vi hành tinh.',
    answerUnit: 'km',
    answerTolerance: { value: 40000, relTol: 0.005, absTol: 20 },
    answerPlaceholder: 'Nhập chu vi C của Trái Đất (km)...',
    acceptedAnswers: ['40000', '40000.0', '40000,0'],
    statementHtml: `<p>Vào đúng buổi trưa ngày Hạ chí tại thành phố cổ Syene (nay là Aswan, Ai Cập), ánh nắng Mặt Trời chiếu thẳng đứng xuống tận đáy một giếng nước sâu (góc hợp bởi tia nắng và phương thẳng đứng bằng <code>0°</code>).</p>
      <p>Cùng thời điểm đó tại thành phố Alexandria nằm trên cùng một đường kinh tuyến và cách Syene quãng đường <code>s = 800 km</code> về phía Bắc, nhà bác học Eratosthenes đo được tia nắng Mặt Trời hợp với chiếc cọc dựng thẳng đứng một góc <code>α = 7.2°</code>. Coi Trái Đất là hình cầu tròn đều và chùm tia sáng từ Mặt Trời chiếu tới Trái Đất là chùm sáng song song.</p>
      <p>Tính chu vi <code>C</code> của đường kinh tuyến Trái Đất theo số liệu thí nghiệm Eratosthenes (theo đơn vị km).</p>`,
    hints: [
      'Phương thẳng đứng của giếng sâu tại Syene và của chiếc cọc tại Alexandria đều hướng thẳng về tâm O của hình cầu Trái Đất.',
      'Vì chùm sáng Mặt Trời chiếu tới hai thành phố là song song, tia sáng đi thẳng qua Syene xuống tâm O song song với tia sáng chiếu vào đỉnh cọc ở Alexandria; hãy tìm mối quan hệ giữa góc bóng α = 7.2° và góc ở tâm ∠SOA.',
      'Cung kinh tuyến s = 800 km chắn góc ở tâm α = 7.2°, còn toàn bộ vòng tròn kinh tuyến chu vi C chắn góc đầy 360°. Lập tỉ số C ÷ s = 360° ÷ α.'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Thành tựu vĩ đại năm 240 TCN của Eratosthenes chứng minh con người có thể đo kích thước cả hành tinh chỉ bằng một chiếc gậy và quy tắc hình học phẳng – cầu. Điểm mấu chốt nằm ở sự kết hợp hai sự kiện vật lí: (1) <b>Phương dây dọi thẳng đứng</b> tại mọi nơi trên mặt cầu Trái Đất đều đi qua tâm <code>O</code>; (2) Mặt Trời ở quá xa (<code>1.50 × 10⁸ km</code> lớn gấp hơn hai vạn lần bán kính Trái Đất) nên <b>mọi tia nắng tới mặt đất đều song song với nhau</b>. Nhờ đó, độ lệch góc <code>α</code> của bóng cọc trên mặt đất chính là số đo trực tiếp độ cong của bề mặt hành tinh giữa hai thành phố!</p>
      <ol>
        <li><b>Mở khóa 1 (Thiết lập mặt phẳng kinh tuyến &amp; phương tâm cầu):</b> Cắt Trái Đất bởi mặt phẳng kinh tuyến chứa tâm <code>O</code>, thành phố Syene <code>S</code> và thành phố Alexandria <code>A</code>; hai bán kính <code>OS</code> và <code>OA</code> xác định phương thẳng đứng tại hai nơi.</li>
        <li><b>Mở khóa 2 (Chuyển góc bóng nắng thành góc ở tâm nhờ tia song song):</b> Tia nắng tại Syene chiếu thẳng đáy giếng nên trùng với đường thẳng <code>OS</code>; tia nắng tại Alexandria song song với <code>OS</code> và cắt cát tuyến <code>OA</code> tạo cặp góc đồng vị (hoặc so le trong với bóng cọc) bằng nhau <code>∠SOA = α = 7.2°</code>.</li>
        <li><b>Mở khóa 3 (Quy nạp tỉ lệ cung tròn lên toàn vòng kinh tuyến <code>360°</code>):</b> Trên cùng một đường tròn lớn, độ dài cung tỉ lệ thuận với số đo góc ở tâm, cho phép nhân tỉ lệ từ cung <code>800 km</code> lên trọn chu vi <code>C</code>.</li>
      </ol>`,
    solutions: [
      {
        tab: 'Cách 1: Tỉ lệ cung tròn & Góc ở tâm ★',
        title: 'Chứng minh góc ở tâm bằng góc lệch tia nắng và lập tỉ số cung tròn 360° ÷ 7.2°',
        bodyHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị &amp; Dựng mô hình mặt cắt kinh tuyến):</b> Các đại lượng hình học đã cho đồng bộ gồm độ dài cung mặt đất <code>s = 800 km</code> (đơn vị chuẩn <code>km</code> trùng với đơn vị chu vi đề yêu cầu) và góc đo bằng độ <code>α = 7.2°</code> trên thang vòng tròn <code>360°</code>:</p>
          <ul>
            <li>Gọi <code>O</code> là tâm hình cầu Trái Đất, <code>S</code> là vị trí giếng nước tại Syene, <code>A</code> là chân cọc thẳng đứng <code>AH</code> dựng tại Alexandria trên cùng đường tròn lớn kinh tuyến (độ dài cung <code>s = cung SA = 800 km</code>).</li>
            <li>Tại Syene: phương thẳng đứng của thành giếng đi qua tâm <code>O</code>. Vì ánh nắng chiếu thẳng xuống đáy giếng không tạo bóng (<code>0°</code>) nên tia sáng Mặt Trời đi qua Syene nằm trùng ngay trên đường thẳng nối <code>O – S</code>.</li>
            <li>Tại Alexandria: chiếc cọc <code>AH</code> dựng thẳng đứng theo phương dây dọi nên đường kéo dài của cọc <code>OA</code> cũng đi qua tâm <code>O</code>; tia nắng chiếu qua đỉnh cọc <code>H</code> hợp với thân cọc <code>AH</code> một góc nhọn <code>α = 7.2°</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã đưa bài toán thiên văn thực địa về mặt phẳng hình học chứa đường tròn kinh tuyến tâm <code>O</code> với hai bán kính thẳng đứng <code>OS</code>, <code>OA</code> và cung tròn <code>SA = 800 km</code>.</p>
          <p><b>Bước 2 (Chứng minh định lý góc đồng vị tia sáng song song &amp; Lập hệ thức cung tròn):</b> Do khoảng cách Trái Đất – Mặt Trời rất lớn so với kích thước Trái Đất, tia nắng chiếu tới đỉnh cọc <code>H</code> tại Alexandria song song tuyệt đối với tia nắng chiếu dọc trục <code>OS</code> tại Syene:</p>
          <div class="math-block">Tia nắng tại A ∥ Đường thẳng OS &nbsp; (cắt cát tuyến thẳng đứng O – A – H)</div>
          <p>Theo tính chất hai đường thẳng song song bị cắt bởi cát tuyến <code>OH</code>, góc nhọn hợp bởi tia nắng tại <code>H</code> với cọc thẳng đứng <code>AH</code> và góc ở tâm Trái Đất <code>∠SOA</code> là hai góc đồng vị (hoặc so le trong nếu xét từ đỉnh cọc xuống mặt đất) nên bằng nhau:</p>
          <div class="math-block">∠SOA = α = 7.2°</div>
          <p>Trên đường tròn kinh tuyến tâm <code>O</code> chu vi <code>C</code>, độ dài cung tròn tỉ lệ thuận với góc ở tâm chắn cung đó (cung <code>s</code> chắn góc <code>α</code>, toàn bộ đường tròn <code>C</code> chắn góc đầy <code>360°</code>):</p>
          <div class="math-block"><span class="m-frac"><span class="num">C</span><span class="den">s</span></span> = <span class="m-frac"><span class="num">360°</span><span class="den">α</span></span> ⇒ C = s × <span class="m-frac"><span class="num">360°</span><span class="den">α</span></span></div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong công thức gốc của Eratosthenes <code>C = s × (360° ÷ α)</code> dựa chặt chẽ trên tính song song của chùm bức xạ Mặt Trời.</p>
          <p><b>Bước 3 (Biến đổi đại số tuần tự &amp; Thay số kèm đơn vị):</b> Tính tỉ số khuếch đại góc giữa toàn vòng kinh tuyến và góc lệch đo được tại Alexandria:</p>
          <div class="math-block">k = <span class="m-frac"><span class="num">360°</span><span class="den">7.2°</span></span> = <span class="m-frac"><span class="num">3600</span><span class="den">72</span></span> = 50 &nbsp; (không thứ nguyên: cung SA bằng đúng 1/50 vòng kinh tuyến)</div>
          <p>Nhân hệ số <code>k = 50</code> với độ dài cung đường bộ <code>s = 800 km</code> giữa hai thành phố:</p>
          <div class="math-block">C = 50 × 800 km = 40000 km</div>
          <p>✅ <b>Chốt Bước 3:</b> Chu vi đường kinh tuyến Trái Đất xác định được là <code>C = 40000 km</code>.</p>
          <p><b>Bước 4 (Đối chiếu thực tế trắc địa hiện đại, Kiểm tra thứ nguyên &amp; Kết luận):</b></p>
          <ul>
            <li><b>Đối chiếu giá trị vệ tinh hiện đại:</b> Chu vi kinh tuyến thực tế của Trái Đất theo hệ quy chiếu trắc địa WGS-84 là <code>40007.86 km</code> (vốn chính là nguồn gốc lịch sử định nghĩa <code>1 mét = 1 ÷ 40000000</code> vòng kinh tuyến năm 1791!), sai lệch của phép tính trên nhỏ hơn <code>0.02%</code>!</li>
            <li><b>Kiểm tra thứ nguyên:</b> <code>[C] = [km] × ([độ] ÷ [độ]) = [km]</code> hoàn toàn chuẩn xác.</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Kiểm chứng trắc địa và thứ nguyên khớp tuyệt đối; kết luận chu vi Trái Đất là <code>40000 km</code>.</p>`
      },
      {
        tab: 'Cách 2: Giải tích Radian & Bán kính R',
        title: 'Đổi góc sang đơn vị radian chuẩn SI để tìm bán kính R rồi suy ra chu vi 2πR',
        bodyHtml: `<p><b>Bước 1 (Thiết lập hệ thức độ dài cung theo đơn vị góc radian chuẩn toán – lí):</b> Trong hình học giải tích và cơ học thiên thể, mọi công thức liên hệ trực tiếp giữa độ dài cung tròn <code>s</code> và bán kính quỹ đạo/hành tinh <code>R</code> đều được viết qua số đo góc ở tâm <code>θ</code> tính bằng <b>radian</b> (<code>rad</code>), trong đó một vòng tròn đầy ứng với góc <code>2π rad</code> ứng với <code>360°</code>.</p>
          <p>✅ <b>Chốt Bước 1:</b> Chọn biến trung gian là bán kính Trái Đất <code>R</code> (km) và góc ở tâm <code>θ</code> (rad) với quy tắc đổi chuẩn <code>θ = α × (π ÷ 180°)</code>.</p>
          <p><b>Bước 2 (Đổi chính xác góc <code>α = 7.2°</code> sang phân số của <code>π</code> không làm tròn sớm):</b> Như đã biết tia nắng song song tạo góc ở tâm giữa Syene và Alexandria bằng <code>α = 7.2°</code>. Giữ nguyên hằng số <code>π</code> dưới dạng phân số tối giản để tránh sai số làm tròn trung gian:</p>
          <div class="math-block">θ = 7.2° × <span class="m-frac"><span class="num">π</span><span class="den">180°</span></span> = <span class="m-frac"><span class="num">72 π</span><span class="den">1800</span></span> = <span class="m-frac"><span class="num">π</span><span class="den">25</span></span> rad &nbsp; (≈ 0.125664 rad)</div>
          <p>Áp dụng định nghĩa radian <code>s = R · θ</code> để biểu diễn bán kính Trái Đất <code>R</code> theo <code>s</code> và <code>π</code>:</p>
          <div class="math-block">R = <span class="m-frac"><span class="num">s</span><span class="den">θ</span></span> = <span class="m-frac"><span class="num">800 km</span><span class="den">π ÷ 25</span></span> = <span class="m-frac"><span class="num">20000</span><span class="den">π</span></span> km &nbsp; (≈ 6366.20 km)</div>
          <p>✅ <b>Chốt Bước 2:</b> Tìm được biểu thức giải tích chính xác của bán kính hành tinh <code>R = 20000 ÷ π km</code> (rất sát bán kính trung bình thực tế của Trái Đất <code>6371 km</code>!).</p>
          <p><b>Bước 3 (Tính chu vi vòng tròn lớn kinh tuyến &amp; Triệt tiêu hằng số vô tỉ <code>π</code>):</b> Thay biểu thức <code>R = 20000 ÷ π km</code> vào công thức chu vi đường tròn <code>C = 2π R</code>:</p>
          <div class="math-block">C = 2π × R = 2π × (<span class="m-frac"><span class="num">20000</span><span class="den">π</span></span> km) = 2 × 20000 km = 40000 km</div>
          <p>Nhận xét đắt giá: hằng số vô tỉ <code>π</code> ở tử số và mẫu số tự động giản ước sạch sẽ, bảo toàn độ chính xác tuyệt đối mà không phụ thuộc việc lấy <code>π ≈ 3.14</code> hay <code>3.1416</code>!</p>
          <p>✅ <b>Chốt Bước 3:</b> Thu được chu vi chính xác <code>C = 40000 km</code> đồng thời biết thêm bán kính Trái Đất <code>R ≈ 6366 km</code>.</p>
          <p><b>Bước 4 (Kiểm chứng sai số nếu làm tròn sớm &amp; Giá trị sư phạm của Cách 2):</b> Nếu học sinh vội chia gần đúng <code>R ≈ 800 ÷ 0.1256 = 6369.4 km</code> rồi nhân <code>2 × 3.14 = 6.28</code> sẽ bị lệch thành <code>40000 ± 20 km</code>. Kỷ luật giữ chữ <code>π</code> đến bước cuối cùng trong Cách 2 là kỹ năng cốt lõi khi giải các bài cơ học thiên thể Kepler và giao thoa sóng Olympic.</p>
          <p>✅ <b>Chốt Bước 4:</b> Đối chiếu Cách 2 hoàn toàn thống nhất với Cách 1 ở kết quả <code>40000 km</code> và cung cấp trực tiếp bán kính <code>R</code> cho các bài toán vệ tinh kế tiếp.</p>`
      },
      {
        tab: 'Cách 3: Mật độ cung kinh tuyến & Bác bỏ đất phẳng',
        title: 'Quy chuẩn hệ số độ dài 1° vĩ tuyến (km/độ) và kiểm chứng bác bỏ giả thuyết Mặt Trời gần',
        bodyHtml: `<p><b>Bước 1 (Định nghĩa đại lượng trắc địa "Độ dài của 1 độ vĩ tuyến" <code>κ</code>):</b> Trong hàng hải và bản đồ học thiên văn, vì kinh tuyến nối hai thành phố Bắc – Nam (cùng kinh độ) đo trực tiếp sự thay đổi <b>vĩ độ địa lý</b> <code>Δφ = φ<sub>A</sub> − φ<sub>S</sub></code>, độ cao góc cực đại của Mặt Trời lúc chính ngọ giảm đi bao nhiêu độ khi đi về phía Bắc thì vĩ độ của người quan sát tăng lên đúng bấy nhiêu độ: <code>Δφ = α − 0° = 7.2°</code>.</p>
          <p>✅ <b>Chốt Bước 1:</b> Quy đổi phép đo bóng nắng của Eratosthenes sang hiệu vĩ độ địa lý giữa Alexandria và Syene là <code>Δφ = 7.2°</code> trên cung Bắc – Nam dài <code>s = 800 km</code>.</p>
          <p><b>Bước 2 (Tính mật độ kilômét trên mỗi độ vĩ tuyến <code>κ</code>):</b> Vì Trái Đất được coi là mặt cầu đồng đều, mỗi độ dịch chuyển dọc kinh tuyến từ Xích đạo lên Cực đều tương ứng với một quãng đường mặt đất không đổi gọi là hằng số cung độ <code>κ</code>:</p>
          <div class="math-block">κ = <span class="m-frac"><span class="num">s</span><span class="den">Δφ</span></span> = <span class="m-frac"><span class="num">800 km</span><span class="den">7.2°</span></span> = <span class="m-frac"><span class="num">8000</span><span class="den">72</span></span> = <span class="m-frac"><span class="num">1000</span><span class="den">9</span></span> km/độ &nbsp; (≈ 111.11 km/độ)</div>
          <p>(Chú ý thực tế hàng hải: <code>1° vĩ tuyến = 60 hải lý</code>, nên <code>1 hải lý quốc tế = 111.11 ÷ 60 ≈ 1.852 km</code> xuất phát chính từ con số này!)</p>
          <p>✅ <b>Chốt Bước 2:</b> Xác lập hằng số trắc địa <code>κ = 1000 ÷ 9 km/độ</code> (mỗi độ vĩ tuyến dài <code>111.11 km</code>).</p>
          <p><b>Bước 3 (Nhân mở rộng cho toàn vòng tròn vĩ độ <code>360°</code>):</b> Một vòng kinh tuyến khép kín đi từ Bắc Cực qua Xích đạo xuống Nam Cực rồi vòng về Bắc Cực quét trọn <code>Δφ<sub>toàn vòng</sub> = 360°</code>. Nhân hằng số <code>κ</code> với <code>360°</code>:</p>
          <div class="math-block">C = 360° × κ = 360 × (<span class="m-frac"><span class="num">1000</span><span class="den">9</span></span> km) = 40 × 1000 km = 40000 km</div>
          <p>✅ <b>Chốt Bước 3:</b> Từ tốc độ biến thiên vĩ độ <code>1000 ÷ 9 km/độ</code> suy ra ngay chu vi toàn cầu <code>C = 40000 km</code>.</p>
          <p><b>Bước 4 (Phản biện khoa học bác bỏ mô hình "Trái Đất phẳng – Mặt Trời gần"):</b> Nếu ai đó cãi rằng mặt đất phẳng còn Mặt Trời là điểm sáng nhỏ ở độ cao <code>H = 800 ÷ tan 7.2° ≈ 6333 km</code> ngay trên đỉnh Syene, mô hình giả đó sẽ sụp đổ ngay lập tức khi đo tại thành phố thứ ba cách Syene <code>2400 km</code> (mô hình cầu dự đoán đúng <code>α₃ = 21.6°</code>, còn mô hình phẳng cho <code>arctan(2400 ÷ 6333) = 20.75°</code> sai lệch hẳn, đồng thời đường kính góc Mặt Trời ở Alexandria phải nhỏ hơn ở Syene trong khi thực tế luôn không đổi <code>0.53°</code>!).</p>
          <p>✅ <b>Chốt Bước 4:</b> Cách 3 không chỉ cho đáp số <code>40000 km</code> mà còn giải thích cội nguồn đơn vị hải lý và tính khả bác bỏ thực nghiệm của thiên văn học cổ đại.</p>`
      }
    ],
    finalAnswerHtml: 'Chu vi đường kinh tuyến Trái Đất theo phép đo Eratosthenes là <code>C = 40000 km</code> (ứng với bán kính <code>R ≈ 6366 km</code>).',
    answerCalcHtml: 'Tia sáng song song ⇒ góc ở tâm <code>∠SOA = α = 7.2°</code> ⇒ <code>C = s × (360° ÷ α) = 800 × (360 ÷ 7.2) = 800 × 50 = 40000 km</code>.',
    answerVerifyHtml: 'Thử lại ngược: với chu vi <code>C = 40000 km</code>, mỗi độ kinh tuyến dài <code>40000 ÷ 360 = 1000 ÷ 9 km</code>; đi về phía Bắc <code>7.2°</code> quét đúng cung <code>7.2 × (1000 ÷ 9) = 800 km</code> khớp 100% đề gốc.',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
      <ul>
        <li><b>Bẫy 1 (Nhầm chu vi <code>C</code> với bán kính <code>R</code> của Trái Đất):</b> Đổi <code>7.2° = π ÷ 25 rad</code> rồi lấy <code>800 ÷ (π ÷ 25)</code> và điền luôn đáp số sai <code>6366 km</code> (đó là bán kính <code>R</code>, quên nhân <code>2π</code> để ra chu vi <code>C</code>!).</li>
        <li><b>Bẫy 2 (Dùng nửa vòng tròn <code>180°</code> thay vì toàn vòng tròn <code>360°</code>):</b> Nhầm tổng góc một vòng kinh tuyến với tổng ba góc tam giác <code>180°</code>, tính <code>800 × (180 ÷ 7.2)</code> dẫn tới đáp số sai một nửa là <code>20000 km</code>.</li>
        <li><b>Bẫy 3 (Quên đổi độ sang radian khi dùng công thức <code>s = R · α</code>):</b> Viết trực tiếp <code>R = 800 ÷ 7.2 = 111.11 km</code> rồi nhân <code>2π</code>, dẫn tới đáp số phi vật lí <code>698.1 km</code> (nhỏ hơn cả khoảng cách giữa hai thành phố!).</li>
      </ul>`,
    mindsetHtml: `<p><b>Tư duy cốt lõi:</b> Khi vật thể quá lớn không thể ôm thước đo trực tiếp (Trái Đất, quỹ đạo hành tinh), hãy kết hợp một <b>chuẩn phương hướng bất biến từ xa</b> (chùm tia sáng song song của Mặt Trời/ngôi sao) với một <b>phép đo cục bộ</b> (khoảng cách <code>800 km</code> và góc bóng <code>7.2°</code>) để ngoại suy hình học toàn cục.</p>`,
    exam2: {
      title: 'Chu Kỳ Tuần Trăng Giao Hội Từ Chu Kỳ Sao Của Mặt Trăng Và Trái Đất',
      exam: 'International Junior Science Olympiad (IJSO) & USAAAO Prep',
      twistSummary: 'Phân biệt chu kỳ quay thực đối với các sao cố định (chu kỳ sao 27.32 ngày) với chu kỳ lặp lại pha Trăng tròn nhìn từ Trái Đất đang tự chuyển động quanh Mặt Trời (chu kỳ giao hội).',
      answerUnit: 'ngày',
      answerTolerance: { value: 29.53, relTol: 0.003, absTol: 0.04 },
      answerPlaceholder: 'Nhập chu kỳ tuần trăng giao hội (làm tròn 2 chữ số thập phân)...',
      acceptedAnswers: ['29.53', '29,53', '29.5', '29,5'],
      statementHtml: `<p>Coi quỹ đạo của Mặt Trăng quanh Trái Đất và quỹ đạo của Trái Đất quanh Mặt Trời là các đường tròn đồng phẳng có cùng chiều quay. Biết Mặt Trăng quay một vòng trọn vẹn quanh Trái Đất đối với các ngôi sao cố định ở xa (chu kỳ sao) mất <code>T₁ = 27.32 ngày</code>, còn Trái Đất quay một vòng quanh Mặt Trời mất <code>T₂ = 365.25 ngày</code>.</p>
        <p>Tính chu kỳ tuần trăng (chu kỳ giao hội <code>T<sub>gh</sub></code> — khoảng thời gian giữa hai lần Trăng tròn liên tiếp nhìn từ Trái Đất, theo đơn vị ngày, làm tròn đến 2 chữ số thập phân).</p>`,
      hints: [
        'Trăng tròn xảy ra khi Mặt Trời – Trái Đất – Mặt Trăng thẳng hàng theo thứ tự đó. Sau 27.32 ngày, Mặt Trăng đã quay đủ 360° so với các sao xa, nhưng Trái Đất đã kịp dịch chuyển thêm một góc trên quỹ đạo quanh Mặt Trời!',
        'Tính tốc độ góc của Mặt Trăng quanh Trái Đất ω₁ = 360° ÷ T₁ và tốc độ góc của đường nối Mặt Trời – Trái Đất ω₂ = 360° ÷ T₂.',
        'Vì quay cùng chiều, giữa hai lần Trăng tròn liên tiếp góc quét của Mặt Trăng phải lớn hơn góc quét của Trái Đất đúng 1 vòng (360° hay 2π rad): 1 ÷ T_gh = 1 ÷ T₁ − 1 ÷ T₂.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Nhiều người thắc mắc vì sao Mặt Trăng quay quanh Trái Đất chỉ mất <code>27.32 ngày</code> mà lịch Âm giữa hai ngày Rằm (Trăng tròn) lại dài tới gần <code>29.5 ngày</code>! Nguyên nhân là vì "đích đến" để tạo Trăng tròn (đường thẳng nối Mặt Trời – Trái Đất kéo dài) không đứng yên mà cũng đang quay cùng chiều với tốc độ góc <code>ω₂</code> do Trái Đất chuyển động quanh Mặt Trời. Đây chính là bài toán <b>hai kim đồng hồ chạy đuổi cùng chiều trên vòng tròn</b>!</p>
        <ol>
          <li><b>Mở khóa 1 (Định nghĩa hình học trạng thái Trăng tròn):</b> Gắn hệ trục phương hướng vào các ngôi sao xa cố định; Trăng tròn lặp lại khi véc-tơ vị trí Mặt Trăng đối với Trái Đất đuổi kịp và vượt đường thẳng Mặt Trời – Trái Đất đúng <code>1 vòng (2π rad)</code>.</li>
          <li><b>Mở khóa 2 (Lập phương trình tốc độ góc tương đối cùng chiều):</b> Hiệu góc quét <code>(ω₁ − ω₂) T<sub>gh</sub> = 2π</code> dẫn trực tiếp tới công thức nghịch đảo chu kỳ giao hội <code>1 ÷ T<sub>gh</sub> = 1 ÷ T₁ − 1 ÷ T₂</code>.</li>
          <li><b>Mở khóa 3 (Biến đổi phân số chữ &amp; Kiểm tra giới hạn):</b> Rút gọn <code>T<sub>gh</sub> = (T₁ T₂) ÷ (T₂ − T₁)</code> và kiểm chứng bắt buộc <code>T<sub>gh</sub> &gt; T₁</code> khi quay cùng chiều.</li>
        </ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Đồng bộ đơn vị &amp; Chọn hệ quy chiếu định hướng sao xa):</b> Cả hai chu kỳ quỹ đạo đều được cho theo cùng đơn vị <b>ngày</b> (<code>1 ngày = 86400 s</code>; giữ đồng bộ đơn vị ngày giúp tính trực tiếp <code>T<sub>gh</sub></code> theo ngày):</p>
        <ul>
          <li>Chu kỳ sao của Mặt Trăng quanh Trái Đất: <code>T₁ = 27.32 ngày</code> ⇒ Tốc độ góc trung bình của đường nối Trái Đất – Mặt Trăng so với các sao xa là <code>ω₁ = 2π ÷ T₁</code> (rad/ngày).</li>
          <li>Chu kỳ sao của Trái Đất quanh Mặt Trời: <code>T₂ = 365.25 ngày</code> ⇒ Tốc độ góc trung bình của hướng nối Mặt Trời – Trái Đất so với các sao xa cũng bằng <code>ω₂ = 2π ÷ T₂</code> (rad/ngày), quay <b>cùng chiều</b> với <code>ω₁</code> (<code>ω₁ &gt; ω₂</code>).</li>
        </ul>
        <p>✅ <b>Chốt Bước 1:</b> Đã biểu diễn chuyển động góc của hai thiên thể trong hệ quy chiếu sao cố định thông qua cặp tốc độ góc cùng chiều <code>ω₁ = 2π ÷ T₁</code> và <code>ω₂ = 2π ÷ T₂</code>.</p>
        <p><b>Bước 2 (Thiết lập điều kiện động học góc giữa hai lần Trăng tròn liên tiếp):</b> Chọn gốc thời gian <code>t = 0</code> tại thời điểm Trăng tròn lần thứ nhất (Mặt Trời – Trái Đất – Mặt Trăng thẳng hàng). Gọi <code>T<sub>gh</sub></code> là thời điểm Trăng tròn kế tiếp. Trong khoảng thời gian <code>T<sub>gh</sub></code>, đường nối Mặt Trời – Trái Đất đã quay đi một góc <code>φ₂ = ω₂ T<sub>gh</sub></code>, còn Mặt Trăng phải quay trọn một vòng cộng thêm đúng góc <code>φ₂</code> đó để thẳng hàng trở lại (<code>φ₁ = ω₁ T<sub>gh</sub> = φ₂ + 2π</code>):</p>
        <div class="math-block">(ω₁ − ω₂) × T<sub>gh</sub> = 2π ⇔ (<span class="m-frac"><span class="num">2π</span><span class="den">T₁</span></span> − <span class="m-frac"><span class="num">2π</span><span class="den">T₂</span></span>) × T<sub>gh</sub> = 2π</div>
        <p>Chia cả hai vế cho <code>2π ≠ 0</code>, ta thu được phương trình giao hội Copernicus nổi tiếng của thiên văn học:</p>
        <div class="math-block"><span class="m-frac"><span class="num">1</span><span class="den">T<sub>gh</sub></span></span> = <span class="m-frac"><span class="num">1</span><span class="den">T₁</span></span> − <span class="m-frac"><span class="num">1</span><span class="den">T₂</span></span> = <span class="m-frac"><span class="num">T₂ − T₁</span><span class="den">T₁ × T₂</span></span> ⇒ T<sub>gh</sub> = <span class="m-frac"><span class="num">T₁ × T₂</span><span class="den">T₂ − T₁</span></span></div>
        <p>✅ <b>Chốt Bước 2:</b> Chứng minh xong hệ thức chu kỳ giao hội <code>T<sub>gh</sub> = (T₁ × T₂) ÷ (T₂ − T₁)</code> cho hai chuyển động quay cùng chiều.</p>
        <p><b>Bước 3 (Thay số chi tiết từng phép tính &amp; Làm tròn theo yêu cầu):</b> Thay <code>T₁ = 27.32 ngày</code> và <code>T₂ = 365.25 ngày</code> vào tử số và mẫu số:</p>
        <div class="math-block">T₂ − T₁ = 365.25 ngày − 27.32 ngày = 337.93 ngày</div>
        <div class="math-block">T₁ × T₂ = 27.32 × 365.25 = 9978.63 ngày²</div>
        <div class="math-block">T<sub>gh</sub> = <span class="m-frac"><span class="num">9978.63 ngày²</span><span class="den">337.93 ngày</span></span> ≈ 29.528689 ngày ≈ 29.53 ngày</div>
        <p>✅ <b>Chốt Bước 3:</b> Chu kỳ tuần trăng giao hội tính được là <code>T<sub>gh</sub> = 29.53 ngày</code>.</p>
        <p><b>Bước 4 (Kiểm chứng ý nghĩa lịch pháp Âm – Dương &amp; Thứ nguyên):</b></p>
        <ul>
          <li><b>Ý nghĩa lịch Âm truyền thống:</b> Giá trị <code>29.53 ngày</code> giải thích hoàn hảo vì sao trong Âm lịch Việt Nam và Á Đông, các tháng luôn xen kẽ giữa <b>tháng thiếu 29 ngày</b> và <b>tháng đủ 30 ngày</b> (trung bình cộng <code>(29 + 30) ÷ 2 = 29.5 ngày</code>, thêm tháng nhuận theo chu kỳ Meton <code>19 năm Dương lịch ≈ 235 tuần trăng</code>: <code>19 × 365.25 ÷ 29.53 = 235.007</code> khớp tới chữ số thứ năm!).</li>
          <li><b>Kiểm tra thứ nguyên &amp; giới hạn:</b> <code>[ngày²] ÷ [ngày] = [ngày]</code>, và <code>29.53 ngày &gt; 27.32 ngày</code> đúng quy luật đuổi cùng chiều.</li>
        </ul>
        <p>✅ <b>Chốt Bước 4:</b> Phép kiểm chứng chu kỳ Meton lịch pháp khẳng định đáp số <code>29.53 ngày</code> hoàn toàn chính xác.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Đếm số vòng sao và số tuần trăng trọn vẹn trong 1 năm Trái Đất):</b> Xét khoảng thời gian chuẩn đúng bằng <code>1 năm thiên văn</code> của Trái Đất <code>T₂ = 365.25 ngày</code>. Trong <code>1 năm</code> này, đối với các ngôi sao cố định, Mặt Trăng quay quanh Trái Đất được tổng số vòng là <code>N₁ = T₂ ÷ T₁ = 365.25 ÷ 27.32 ≈ 13.3693265 vòng</code>, trong khi đường nối Mặt Trời – Trái Đất quay cùng chiều đúng <code>N₂ = 1.0000000 vòng</code>.</p>
        <p><b>Bước 2 (Trừ đi 1 vòng cuốn theo của Trái Đất để ra số tuần trăng trong năm):</b> Vì Trái Đất quay cùng chiều <code>1 vòng</code> nên số lần Mặt Trăng thực sự vượt qua đường nối Mặt Trời – Trái Đất (số tháng Âm lịch trong 1 năm Dương lịch) bị hụt đi đúng <code>1</code> lần: <code>N<sub>gh</sub> = N₁ − 1 = 13.3693265 − 1 = 12.3693265 tuần trăng</code>. Chia độ dài năm cho số tuần trăng:</p>
        <div class="math-block">T<sub>gh</sub> = <span class="m-frac"><span class="num">365.25 ngày</span><span class="den">12.3693265</span></span> ≈ 29.5287 ngày ≈ 29.53 ngày</div>
        <p><b>Bước 3 (Đối chiếu Cách 1 &amp; Ưu thế tư duy đếm vòng):</b> Hai cách cho cùng đáp số <code>29.53 ngày</code>. Cách 2 giúp học sinh nhìn thấy ngay vì sao một năm Dương lịch dài hơn <code>12 tháng Âm lịch</code> khoảng <code>0.3693 × 29.53 ≈ 10.9 ngày</code> (cứ 3 năm dư khoảng 33 ngày nên phải có 1 năm Âm lịch nhuận 13 tháng!).</p>`,
      finalAnswerHtml: 'Chu kỳ tuần trăng (chu kỳ giao hội giữa hai lần Trăng tròn liên tiếp) là <code>T<sub>gh</sub> = 29.53 ngày</code>.',
      answerCalcHtml: '<code>1 ÷ T<sub>gh</sub> = 1 ÷ T₁ − 1 ÷ T₂ ⇒ T<sub>gh</sub> = (27.32 × 365.25) ÷ (365.25 − 27.32) = 9978.63 ÷ 337.93 ≈ 29.53 ngày</code>.',
      answerVerifyHtml: 'Trong <code>29.53 ngày</code>, Mặt Trăng quét góc <code>360° × (29.53 ÷ 27.32) = 389.12°</code>, còn Trái Đất quét <code>360° × (29.53 ÷ 365.25) = 29.11°</code>; hiệu hai góc bằng <code>360.01°</code> (đúng 1 vòng giao hội!).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Dấu cộng/trừ giao hội và phép trừ trực tiếp chu kỳ</div>
        <ul>
          <li><b>Bẫy 1 (Dùng nhầm dấu cộng <code>1 ÷ T₁ + 1 ÷ T₂</code> như chuyển động ngược chiều):</b> Tính <code>(27.32 × 365.25) ÷ (365.25 + 27.32)</code> ra đáp số sai <code>25.42 ngày</code> (nhỏ hơn cả chu kỳ sao <code>27.32 ngày</code> — chỉ xảy ra nếu Mặt Trăng quay giật lùi ngược chiều Trái Đất!).</li>
          <li><b>Bẫy 2 (Cộng thêm tỉ lệ ngây thơ <code>T₁ + T₁² ÷ T₂</code> chỉ lấy xấp xỉ bậc nhất):</b> Ước lượng thô <code>27.32 + 27.32 × (27.32 ÷ 365.25) = 27.32 + 2.04 = 29.36 ngày</code> (bỏ sót chuỗi cấp số nhân đuổi tiếp theo trong 2 ngày đó!), bị lệch khỏi đáp số chuẩn <code>29.53 ngày</code>.</li>
          <li><b>Bẫy 3 (Lấy <code>365.25 ÷ 12</code> theo 12 tháng Dương lịch):</b> Nhầm tuần trăng với tháng Dương lịch trung bình, ghi đáp số sai <code>30.44 ngày</code>.</li>
        </ul>`
    },
    exam3: {
      title: 'Độ Trễ Khứ Hồi Tín Hiệu Vô Tuyến Điều Khiển Xe Tự Hành Sao Hỏa Khi Xung Đối',
      exam: 'British Physics Olympiad Junior Challenge (BPhO JPC) & NASA Space Math',
      twistSummary: 'Xác định cấu hình hình học Mặt Trời – Trái Đất – Sao Hỏa thẳng hàng cùng phía khi xung đối, đổi đơn vị thiên văn AU sang km và nhớ nhân đôi quãng đường cho tín hiệu khứ hồi.',
      answerUnit: 's',
      answerTolerance: { value: 520, relTol: 0.005, absTol: 1 },
      answerPlaceholder: 'Nhập thời gian trễ khứ hồi Δt (s)...',
      acceptedAnswers: ['520', '520.0', '520,0'],
      statementHtml: `<p>Coi quỹ đạo của Trái Đất và Sao Hỏa quanh Mặt Trời là hai đường tròn đồng tâm và đồng phẳng có bán kính lần lượt là <code>r₁ = 1.00 AU</code> và <code>r₂ = 1.52 AU</code>, với đơn vị thiên văn <code>1 AU = 1.50 × 10⁸ km</code>. Tại thời điểm Sao Hỏa ở vị trí <b>xung đối</b> gần Trái Đất nhất (Mặt Trời, Trái Đất và Sao Hỏa nằm thẳng hàng theo đúng thứ tự đó về cùng một phía của Mặt Trời), trung tâm điều khiển trên Trái Đất phát một xung lệnh vô tuyến tới xe tự hành trên Sao Hỏa.</p>
        <p>Ngay lập tức khi nhận được lệnh, máy phát của xe tự hành gửi tín hiệu xác nhận quay ngược về Trái Đất. Biết sóng vô tuyến truyền trong không gian với tốc độ ánh sáng <code>c = 3.00 × 10⁵ km/s</code> (bỏ qua kích thước bán kính hai hành tinh và thời gian xử lý vi mạch). Tính thời gian trễ khứ hồi <code>Δt</code> từ lúc phát lệnh đến lúc nhận được phản hồi (theo đơn vị giây).</p>`,
      hints: [
        'Vẽ sơ đồ 3 thiên thể thẳng hàng cùng phía Mặt Trời: Mặt Trời → Trái Đất (1.00 AU) → Sao Hỏa (1.52 AU). Khoảng cách một chiều d giữa Trái Đất và Sao Hỏa bằng bao nhiêu AU?',
        'Đổi khoảng cách d sang kilômét bằng cách nhân với 1 AU = 1.50 × 10⁸ km.',
        'Tín hiệu đi từ Trái Đất lên Sao Hỏa rồi quay về Trái Đất (khứ hồi 2 chiều), nên tổng quãng đường sóng vô tuyến đi được là 2d! Chia 2d cho c = 3.00 × 10⁵ km/s.'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Đây là lý do vật lí bắt buộc mọi robot thăm dò Sao Hỏa (như <i>Curiosity</i> hay <i>Perseverance</i>) phải được trang bị trí tuệ nhân tạo tự lái tránh đá thay vì điều khiển bằng cần gạt thời gian thực từ Trái Đất! Dù sóng vô tuyến truyền với tốc độ giới hạn tối thượng của vũ trụ <code>c = 3.00 × 10⁵ km/s</code>, khoảng cách liên hành tinh hàng chục triệu kilômét vẫn tạo ra độ trễ truyền thông hàng trăm giây không thể xóa bỏ.</p>
        <ol>
          <li><b>Mở khóa 1 (Giải mã thuật ngữ thiên văn "vị trí xung đối"):</b> Nhìn từ Trái Đất, Sao Hỏa ở đối diện Mặt Trời trên bầu trời nghĩa là Trái Đất nằm chính giữa Mặt Trời và Sao Hỏa, cho khoảng cách cực tiểu <code>d = r₂ − r₁</code>.</li>
          <li><b>Mở khóa 2 (Đồng bộ hệ đơn vị thiên văn sang hệ mét/kilômét):</b> Đổi <code>d</code> từ <code>AU</code> sang <code>km</code> để khớp hoàn toàn với đơn vị tốc độ sóng điện từ <code>c (km/s)</code>.</li>
          <li><b>Mở khóa 3 (Mô hình khứ hồi Radar / Liên lạc hai chiều):</b> Nhân đôi quãng đường <code>S = 2d</code> (lượt đi + lượt về) rồi chia cho <code>c</code> để tìm tổng thời gian chờ <code>Δt</code>.</li>
        </ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị &amp; Xác định cấu hình thẳng hàng xung đối):</b> Ta kiểm tra và đồng bộ các đại lượng về hệ đơn vị <code>(km, s, km/s)</code>:</p>
        <ul>
          <li>Bán kính quỹ đạo Trái Đất: <code>r₁ = 1.00 AU</code>; bán kính quỹ đạo Sao Hỏa: <code>r₂ = 1.52 AU</code>, với hệ số quy đổi <code>1 AU = 1.50 × 10⁸ km</code>.</li>
          <li>Tốc độ lan truyền của sóng vô tuyến (bức xạ điện từ trong chân không): <code>c = 3.00 × 10⁵ km/s</code> (tương đương <code>3.00 × 10⁸ m/s</code>).</li>
          <li>Ở vị trí xung đối (<i>opposition</i>): Mặt Trời – Trái Đất – Sao Hỏa nằm trên cùng một nửa đường thẳng xuất phát từ Mặt Trời, trong đó Trái Đất nằm ở giữa.</li>
        </ul>
        <p>✅ <b>Chốt Bước 1:</b> Đã xác lập sơ đồ hình học thẳng hàng cùng phía Mặt Trời và thống nhất hệ đơn vị tính toán <code>(km, s, km/s)</code>.</p>
        <p><b>Bước 2 (Thiết lập công thức khoảng cách một chiều &amp; phương trình truyền sóng khứ hồi):</b> Khoảng cách một chiều <code>d</code> giữa Trái Đất và Sao Hỏa lúc xung đối bằng hiệu hai bán kính quỹ đạo:</p>
        <div class="math-block">d = r₂ − r₁</div>
        <p>Vì trong khoảng thời gian truyền sóng vài phút, quãng đường dịch chuyển quỹ đạo của hai hành tinh rất nhỏ so với <code>d</code>, tổng quãng đường <code>S</code> mà xung lệnh đi lên và xung xác nhận quay về đã truyền qua bằng hai lần khoảng cách <code>d</code>:</p>
        <div class="math-block">S = 2d = 2(r₂ − r₁) ⇒ Δt = <span class="m-frac"><span class="num">S</span><span class="den">c</span></span> = <span class="m-frac"><span class="num">2(r₂ − r₁)</span><span class="den">c</span></span></div>
        <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong biểu thức thời gian trễ khứ hồi <code>Δt = 2(r₂ − r₁) ÷ c</code>.</p>
        <p><b>Bước 3 (Biến đổi số học lũy thừa cơ số 10 tuần tự &amp; Thay số kèm đơn vị):</b> Tính khoảng cách một chiều <code>d</code> theo <code>AU</code> rồi đổi sang <code>km</code>:</p>
        <div class="math-block">d = 1.52 AU − 1.00 AU = 0.52 AU = 0.52 × (1.50 × 10⁸ km) = 0.78 × 10⁸ km = 7.80 × 10⁷ km</div>
        <p>Tính tổng quãng đường khứ hồi hai lượt <code>S = 2d</code> và chia cho tốc độ sóng vô tuyến <code>c = 3.00 × 10⁵ km/s</code>:</p>
        <div class="math-block">S = 2 × (7.80 × 10⁷ km) = 15.60 × 10⁷ km = 1.56 × 10⁸ km</div>
        <div class="math-block">Δt = <span class="m-frac"><span class="num">1.56 × 10⁸ km</span><span class="den">3.00 × 10⁵ km/s</span></span> = 0.52 × 10³ s = 520 s</div>
        <p>✅ <b>Chốt Bước 3:</b> Thời gian trễ khứ hồi của tín hiệu điều khiển là <code>Δt = 520 s</code> (tức <code>8 phút 40 giây</code>).</p>
        <p><b>Bước 4 (Kiểm chứng thực tế vận hành tàu vũ trụ &amp; Thứ nguyên):</b></p>
        <ul>
          <li><b>Kiểm tra chiều vật lí:</b> Ánh sáng từ Mặt Trời tới Trái Đất (<code>1.00 AU</code> một chiều) mất đúng <code>500 s</code> (<code>8 phút 20 giây</code>). Quãng đường khứ hồi tới Sao Hỏa là <code>2 × 0.52 = 1.04 AU</code> — chỉ nhỉnh hơn <code>1.00 AU</code> đúng <code>4%</code> nên thời gian phải nhỉnh hơn <code>500 s</code> đúng <code>4%</code> (<code>500 × 1.04 = 520 s</code>), khớp tuyệt đối!</li>
          <li><b>Kiểm tra thứ nguyên:</b> <code>[Δt] = [km] ÷ [km/s] = [s]</code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 4:</b> Đối chiếu chuẩn <code>500 s/AU</code> xác nhận đáp số <code>520 s</code> chính xác 100%.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Chuẩn hóa hằng số thời gian ánh sáng của 1 Đơn vị Thiên văn <code>τ<sub>AU</sub></code>):</b> Thay vì nhân ra hàng trăm triệu kilômét, nhà thiên văn quy đổi trực tiếp <code>1 AU</code> sang đơn vị "giây ánh sáng": thời gian sóng điện từ đi hết <code>1.00 AU</code> là <code>τ<sub>AU</sub> = (1.50 × 10⁸ km) ÷ (3.00 × 10⁵ km/s) = 0.50 × 10³ s = 500 s/AU</code>.</p>
        <p><b>Bước 2 (Tính tổng số AU khứ hồi và nhân trực tiếp với <code>500 s/AU</code>):</b> Lượt đi từ Trái Đất tới Sao Hỏa lúc xung đối dài <code>0.52 AU</code>, lượt phản hồi quay về dài thêm <code>0.52 AU</code>, tổng hành trình sóng vô tuyến là <code>S<sub>AU</sub> = 2 × 0.52 = 1.04 AU</code>. Nhân với <code>τ<sub>AU</sub></code>:</p>
        <div class="math-block">Δt = 1.04 AU × (500 s/AU) = 520 s</div>
        <p><b>Bước 3 (Đối chiếu Cách 1 &amp; Khi nào ưu tiên Cách 2):</b> Cách 2 loại bỏ hoàn toàn nguy cơ bấm nhầm số mũ <code>10⁸</code> hay <code>10⁵</code> trên máy tính bỏ túi! Trong mọi đề thi thiên văn có nhiều hành tinh (Sao Mộc <code>5.2 AU</code>, Sao Thổ <code>9.5 AU</code>), chỉ cần nhớ mốc vàng <code>1 AU = 500 giây ánh sáng</code> là giải nhẩm trong 5 giây.</p>`,
      finalAnswerHtml: 'Thời gian trễ khứ hồi của tín hiệu vô tuyến tới xe tự hành Sao Hỏa là <code>Δt = 520 s</code> (<code>8 phút 40 giây</code>).',
      answerCalcHtml: '<code>d = (1.52 − 1.00) × 1.50 × 10⁸ = 7.80 × 10⁷ km</code> ⇒ Khứ hồi <code>Δt = 2d ÷ c = (1.56 × 10⁸) ÷ (3.00 × 10⁵) = 520 s</code>.',
      answerVerifyHtml: 'Kiểm tra một chiều: tín hiệu đi lên mất <code>260 s</code> (<code>4 phút 20 giây</code>) cho <code>78 triệu km</code> ⇒ tốc độ <code>7.80 × 10⁷ ÷ 260 = 3.00 × 10⁵ km/s = c</code>; hai chiều hết <code>2 × 260 = 520 s</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên nhân đôi khứ hồi và nhầm vị trí xung đối với giao hội trên</div>
        <ul>
          <li><b>Bẫy 1 (Quên nhân 2 cho hành trình khứ hồi đi và về):</b> Chỉ tính thời gian lệnh truyền một chiều từ Trái Đất lên Sao Hỏa <code>d ÷ c = 7.80 × 10⁷ ÷ (3.00 × 10⁵)</code>, điền đáp số sai một nửa là <code>260 s</code>.</li>
          <li><b>Bẫy 2 (Cộng hai bán kính quỹ đạo <code>1.52 + 1.00 = 2.52 AU</code>):</b> Nhầm vị trí xung đối gần nhất với vị trí giao hội phía bên kia Mặt Trời, tính <code>2 × 2.52 × 500</code> ra đáp số sai <code>2520 s</code>.</li>
          <li><b>Bẫy 3 (Nhầm lẫn đơn vị <code>c = 3.00 × 10⁸ m/s</code> với <code>km</code>):</b> Lấy <code>1.56 × 10⁸ km</code> chia cho <code>3.00 × 10⁸</code> mà quên đổi <code>km → m</code>, dẫn tới đáp số vô lý <code>0.52 s</code>!</li>
        </ul>`
    },
    exam4: {
      title: 'Đo Đường Kính Mặt Trời Bằng Buồng Tối Lỗ Kim (Camera Obscura)',
      exam: 'European Junior Science Olympiad & KHTN 7 Thực Nghiệm Quang – Thiên Văn',
      twistSummary: 'Ứng dụng truyền thẳng ánh sáng và hai tam giác cân đồng dạng đối đỉnh qua lỗ kim nhỏ để đo đường kính thực hàng triệu kilômét của Mặt Trời ngay trong sân trường.',
      answerUnit: '×10⁶ km',
      answerTolerance: { value: 1.395, relTol: 0.006, absTol: 0.01 },
      answerPlaceholder: 'Nhập đường kính D của Mặt Trời (×10⁶ km)...',
      acceptedAnswers: ['1.395', '1.4', '1.40', '1,395', '1,4', '1,40'],
      statementHtml: `<p>Trong một buổi thực hành thiên văn an toàn (không nhìn trực tiếp Mặt Trời), học sinh dùng một ống buồng tối lỗ kim (<i>camera obscura</i>) dài <code>L = 2.00 m</code> hướng thẳng trục ống về phía Mặt Trời: đầu trước bịt giấy bạc châm một lỗ kim rất nhỏ <code>O</code>, đầu sau là màn giấy mờ vuông góc với trục ống.</p>
        <p>Trên màn mờ thu được ảnh thật hình tròn sáng rõ của đĩa Mặt Trời có đường kính <code>d = 18.6 mm</code>. Biết khoảng cách từ Trái Đất tới Mặt Trời là <code>R = 1.50 × 10⁸ km</code>. Tính đường kính thực <code>D</code> của Mặt Trời (theo đơn vị <code>×10⁶ km</code>).</p>`,
      hints: [
        'Vẽ hai tia sáng truyền thẳng từ mép trên và mép dưới của đĩa Mặt Trời (đường kính D, cách lỗ kim đoạn R) đi xuyên qua đúng lỗ kim O tới hai mép ảnh tròn (đường kính d, cách lỗ kim đoạn L).',
        'Hai hình nón/tam giác cân có chung đỉnh đối đỉnh tại lỗ kim O là hai tam giác đồng dạng: tỉ số đường kính chia chiều cao của chúng bằng nhau (D ÷ R = d ÷ L).',
        'Đổi d = 18.6 mm và L = 2.00 m về cùng đơn vị (ví dụ mm hoặc m) để tỉ số d ÷ L triệt tiêu thứ nguyên trước khi nhân với R = 150 × 10⁶ km!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao đốm sáng qua một lỗ kim tròn (hoặc thậm chí lỗ kim hình tam giác nhỏ!) chiếu từ Mặt Trời lên màn ở xa lại luôn có hình tròn? Bởi mỗi điểm trên bề mặt Mặt Trời phát ra một tia sáng truyền thẳng đi qua lỗ kim <code>O</code> tới một điểm tương ứng ngược chiều trên màn, tạo thành <b>ảnh thật lộn ngược của đĩa Mặt Trời</b>! Hai nón ánh sáng đối đỉnh tại lỗ kim <code>O</code> có cùng góc mở ở đỉnh (chính là đường kính góc biểu kiến <code>θ ≈ 0.53°</code> của Mặt Trời), biến chiếc ống giấy <code>2 mét</code> thành cây thước đo ngôi sao khổng lồ!</p>
        <ol>
          <li><b>Mở khóa 1 (Thiết lập tam giác đồng dạng đối đỉnh qua lỗ kim <code>O</code>):</b> Tỉ số kích thước ngang chia khoảng cách dọc trục được bảo toàn <code>D ÷ R = d ÷ L</code>.</li>
          <li><b>Mở khóa 2 (Khử thứ nguyên tỉ số <code>d ÷ L</code> ở vế buồng tối):</b> Đồng bộ <code>d = 18.6 mm</code> và <code>L = 2000 mm</code> để lấy tỉ số thuần túy không thứ nguyên <code>θ = d ÷ L</code>.</li>
          <li><b>Mở khóa 3 (Quy đổi chuẩn lũy thừa <code>×10⁶ km</code> của đáp số):</b> Nhân với <code>R = 1.50 × 10⁸ km = 150 × 10⁶ km</code> để đọc thẳng hệ số trước <code>×10⁶ km</code> không nhầm bậc mũ.</li>
        </ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Đồng bộ đơn vị từng cặp tỉ số &amp; Vẽ quang hình buồng tối):</b> Bài toán chứa 4 độ dài trải rộng trên 14 bậc độ lớn từ milimét tới trăm triệu kilômét, nên kỷ luật số 1 là đồng bộ theo <b>hai cặp cùng đơn vị</b>:</p>
        <ul>
          <li>Cặp kích thước trong buồng tối (cùng đổi về <code>mm</code> hoặc <code>m</code>): chiều dài buồng tối <code>L = 2.00 m = 2000 mm</code>; đường kính ảnh Mặt Trời trên màn <code>d = 18.6 mm</code> (hoặc <code>0.0186 m</code>).</li>
          <li>Cặp kích thước vũ trụ (cùng quy về bội số <code>×10⁶ km</code> theo yêu cầu đề): khoảng cách từ lỗ kim trên Trái Đất tới Mặt Trời <code>R = 1.50 × 10⁸ km = 150 × 10⁶ km</code>; đường kính Mặt Trời cần tìm là <code>D</code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 1:</b> Đã tách và đồng bộ hóa cặp kích thước buồng tối <code>(d = 18.6 mm, L = 2000 mm)</code> và cặp vũ trụ <code>(D, R = 150 × 10⁶ km)</code>.</p>
        <p><b>Bước 2 (Áp dụng định luật truyền thẳng ánh sáng &amp; Tam giác đồng dạng đối đỉnh):</b> Theo định luật truyền thẳng của ánh sáng trong môi trường đồng tính, tia sáng từ mép trên <code>M</code> và mép dưới <code>N</code> của đĩa Mặt Trời (<code>MN = D</code>) đi xuyên qua lỗ kim nhỏ <code>O</code> cắt màn phẳng vuông góc quang trục tại hai điểm giới hạn ảnh <code>M'</code> và <code>N'</code> (<code>M'N' = d</code>). Xét hai tam giác cân <code>△OMN</code> (chiều cao <code>R</code>) và <code>△OM'N'</code> (chiều cao <code>L</code>) có hai góc ở đỉnh đối đỉnh bằng nhau (<code>∠MON = ∠M'ON'</code>), nên hai tam giác đồng dạng:</p>
        <div class="math-block">△OMN ∽ △OM'N' ⇒ <span class="m-frac"><span class="num">D</span><span class="den">R</span></span> = <span class="m-frac"><span class="num">d</span><span class="den">L</span></span> ⇒ D = R × <span class="m-frac"><span class="num">d</span><span class="den">L</span></span></div>
        <p>✅ <b>Chốt Bước 2:</b> Chứng minh xong công thức phóng đại buồng tối lỗ kim <code>D = R × (d ÷ L)</code>.</p>
        <p><b>Bước 3 (Thay số tính tỉ số không thứ nguyên &amp; Rút ra hệ số đơn vị <code>×10⁶ km</code>):</b> Tính tỉ số mở của chùm nón sáng trong buồng tối:</p>
        <div class="math-block"><span class="m-frac"><span class="num">d</span><span class="den">L</span></span> = <span class="m-frac"><span class="num">18.6 mm</span><span class="den">2000 mm</span></span> = 0.0093 = 9.30 × 10⁻³ &nbsp; (không thứ nguyên)</div>
        <p>Nhân tỉ số <code>0.0093</code> với khoảng cách <code>R = 150 × 10⁶ km</code>:</p>
        <div class="math-block">D = (150 × 10⁶ km) × 0.0093 = (150 × 0.0093) × 10⁶ km = 1.395 × 10⁶ km</div>
        <p>✅ <b>Chốt Bước 3:</b> Đường kính thực của Mặt Trời đo được là <code>D = 1.395 × 10⁶ km</code> (khoảng <code>1.4 triệu km</code>, gấp khoảng <code>109 lần</code> đường kính Trái Đất!).</p>
        <p><b>Bước 4 (Đối chiếu số liệu vật lí Mặt Trời chuẩn IAU &amp; Kiểm tra độ lớn lỗ kim):</b></p>
        <ul>
          <li><b>Đối chiếu chuẩn thiên văn quốc tế (IAU):</b> Đường kính quang cầu thực tế của Mặt Trời là <code>1.3927 × 10⁶ km</code> — phép đo ống giấy <code>2 m</code> đơn giản cho kết quả sát tới <code>99.8%</code>!</li>
          <li><b>Kiểm tra thứ nguyên:</b> <code>[D] = [×10⁶ km] × ([mm] ÷ [mm]) = [×10⁶ km]</code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 4:</b> Giá trị <code>1.395</code> (theo đơn vị <code>×10⁶ km</code>) hoàn toàn khớp chuẩn thiên văn học và đúng thứ nguyên.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Tính đường kính góc biểu kiến <code>θ</code> của Mặt Trời trên bầu trời theo radian):</b> Đứng từ lỗ kim <code>O</code> nhìn màn ảnh cách <code>L = 2000 mm</code>, ảnh đĩa Mặt Trời rộng <code>d = 18.6 mm</code> trương một góc rất nhỏ <code>θ ≈ tan θ = d ÷ L = 18.6 ÷ 2000 = 9.30 × 10⁻³ rad</code> (đổi ra độ: <code>9.30 × 10⁻³ × 180° ÷ π ≈ 0.533° ≈ 32 phút góc</code> — đúng bằng góc trông Mặt Trăng rằm, giải thích vì sao Mặt Trăng che vừa khít Mặt Trời khi nhật thực toàn phần!).</p>
        <p><b>Bước 2 (Dùng công thức cung chắn góc nhỏ ở khoảng cách <code>R</code>):</b> Với góc rất nhỏ <code>θ = 9.30 × 10⁻³ rad ≪ 1</code>, đường kính tuyến tính <code>D</code> ở khoảng cách <code>R = 1.50 × 10⁸ km</code> bằng tích độ dài cung <code>D ≈ R · θ</code>:</p>
        <div class="math-block">D = (1.50 × 10⁸ km) × (9.30 × 10⁻³ rad) = 13.95 × 10⁵ km = 1.395 × 10⁶ km</div>
        <p><b>Bước 3 (Đối chiếu Cách 1 &amp; Lợi ích của khái niệm Đường kính góc):</b> Hai cách hội tụ chính xác tại <code>1.395 × 10⁶ km</code>. Cách 2 trang bị cho học sinh khái niệm <b>đường kính góc thiên thể</b> <code>θ ≈ 0.53° ≈ 1/108 rad</code> cực kỳ hữu dụng khi giải các bài nhật thực, nguyệt thực và kính thiên văn.</p>`,
      finalAnswerHtml: 'Đường kính thực của Mặt Trời xác định được là <code>D = 1.395 × 10⁶ km</code> (xấp xỉ <code>1.40 triệu km</code>).',
      answerCalcHtml: '<code>D ÷ R = d ÷ L ⇒ D = (1.50 × 10⁸ km) × (18.6 mm ÷ 2000 mm) = (150 × 10⁶) × 0.0093 = 1.395 × 10⁶ km</code>.',
      answerVerifyHtml: 'Thử lại tỉ số khoảng cách chia đường kính Mặt Trời: <code>R ÷ D = 150 ÷ 1.395 ≈ 107.53</code>, đúng bằng <code>L ÷ d = 2000 ÷ 18.6 ≈ 107.53</code> (khớp 100%).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên đổi mm sang m và ghi nhầm bậc lũy thừa của đơn vị đáp số</div>
        <ul>
          <li><b>Bẫy 1 (Quên đổi <code>d = 18.6 mm</code> và <code>L = 2.00 m</code> về cùng đơn vị):</b> Chia thẳng <code>18.6 ÷ 2.00 = 9.3</code> rồi nhân với <code>150</code>, ra kết quả sai gấp 1000 lần là <code>1395 × 10⁶ km</code>!</li>
          <li><b>Bẫy 2 (Đổi nhầm bậc từ <code>10⁸ km</code> về đơn vị <code>×10⁶ km</code>):</b> Tính đúng <code>D = 1.395 × 10⁶ km</code> hoặc <code>13.95 × 10⁵ km</code> nhưng lại nhìn mũ <code>10⁸ × 10⁻³ = 10⁵</code> rồi điền sai hệ số thành <code>13.95</code> hoặc <code>0.1395</code>!</li>
          <li><b>Bẫy 3 (Chia đôi thành bán kính Mặt Trời):</b> Nhầm đường kính <code>D</code> đề hỏi với bán kính <code>R<sub>MT</sub> = D ÷ 2</code>, điền đáp số sai <code>0.6975</code> (tức <code>697500 km</code>).</li>
        </ul>`
    }
  };

  var TOPIC_209 = {
    id: 209,
    grade: 2,
    domain: 'mech',
    curriculumRank: 9,
    traditions: ['vn', 'ru_eu', 'us'],
    topic: 'Chuyên đề 09: Cân Bằng Mômen Vật Rắn: Thang Tựa Tường, Đĩa Khoét Lỗ (Khối Lượng Âm) & Điều Kiện Lật Khối Hộp',
    shortTitle: 'Cân Bằng Mômen Vật Rắn: Thang Tựa Tường, Khối Lượng Âm & Lật Khối',
    title: 'Hệ Số Ma Sát Nghỉ Cực Tiểu Giữ Thang Đồng Chất Tựa Tường Nhẵn Không Trượt Ngã',
    exam: 'Tuyển sinh vào 10 Chuyên Lý, Kvant Junior Mechanics & USA F=ma Prep',
    stars: 4,
    vizId: 'phys_209_torque_ladder',
    vizTitle: 'Phòng Thí Nghiệm Tĩnh Học Vật Rắn: Thang Tựa Tường, Khối Lượng Âm & Mômen Lật',
    vizGuideHtml: 'Thay đổi góc nghiêng <code>α</code> của chiếc thang hoặc vị trí lực tác dụng để quan sát véc-tơ phản lực sàn, điểm đồng quy ba lực <code>I</code>, nón ma sát giới hạn và mômen quay quanh tâm trục.',
    answerUnit: '',
    answerTolerance: { value: 0.4, relTol: 0.005, absTol: 0.005 },
    answerPlaceholder: 'Nhập hệ số ma sát nghỉ cực tiểu μ_min...',
    acceptedAnswers: ['0.4', '0.40', '2/5', '0,4', '0,40'],
    statementHtml: `<p>Một chiếc thang thẳng đồng chất có chiều dài <code>L</code> và khối lượng <code>m</code> tựa đầu trên <code>B</code> vào một bức tường thẳng đứng hoàn toàn nhẵn (hệ số ma sát tại tường bằng <code>0</code>), còn chân thang <code>A</code> đặt trên mặt sàn nằm ngang có nhám.</p>
      <p>Biết ở trạng thái cân bằng trong mặt phẳng thẳng đứng vuông góc với tường, thân thang hợp với mặt sàn ngang một góc nhọn <code>α</code> thỏa mãn <code>tan α = 1.25</code>. Tìm giá trị nhỏ nhất của hệ số ma sát nghỉ <code>μ<sub>min</sub></code> giữa chân thang và sàn ngang để chiếc thang đứng yên không bị trượt ngã.</p>`,
    hints: [
      'Phân tích đầy đủ 4 lực tác dụng lên thang: tại tường nhẵn B chỉ có phản lực pháp tuyến N_B vuông góc với tường (nằm ngang); tại sàn nhám A có phản lực pháp tuyến N_A (thẳng đứng lên) và lực ma sát nghỉ f_msn (hướng ngang vào chân tường); tại trung điểm G có trọng lực P = mg.',
      'Chọn trục quay tại chân thang A để khử đồng thời hai ẩn N_A và f_msn! Viết phương trình cân bằng mômen quanh A để tính N_B theo mg và tan α.',
      'Dùng điều kiện cân bằng lực ngang f_msn = N_B và cân bằng lực đứng N_A = mg, rồi áp vào bất đẳng thức ma sát nghỉ f_msn ≤ μ N_A.'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao chiếc thang tựa tường càng choãi thấp (góc <code>α</code> càng nhỏ) thì càng dễ xoạc chân trượt sập, và đặc biệt vì sao ngưỡng trượt của thang không người leo lại <b>độc lập hoàn toàn với chiều dài <code>L</code> và khối lượng <code>m</code></b>? Bởi bức tường nhẵn không thể đỡ bớt trọng lực thẳng đứng (toàn bộ <code>mg</code> do sàn đỡ: <code>N<sub>A</sub> = mg</code>), nhưng bức tường lại phải đẩy ngang <code>N<sub>B</sub></code> để tạo mômen ngược chiều kim đồng hồ chống lại mômen làm ngã thang của trọng lực quanh chân <code>A</code>. Lực đẩy ngang <code>N<sub>B</sub></code> của tường truyền xuống chân thang chỉ có duy nhất lực ma sát nghỉ <code>f<sub>msn</sub></code> của sàn giữ lại!</p>
      <ol>
        <li><b>Mở khóa 1 (Sơ đồ giải phóng liên kết 4 lực phẳng):</b> Nhận diện tường nhẵn chỉ sinh phản lực vuông góc nằm ngang <code>N<sub>B</sub></code>, sàn nhám sinh cặp thành phần vuông góc <code>(N<sub>A</sub>, f<sub>msn</sub>)</code> và thang đồng chất đặt trọng lực <code>mg</code> tại trung điểm <code>G</code>.</li>
        <li><b>Mở khóa 2 (Chọn tâm mômen chiến lược tại chân thang <code>A</code>):</b> Cánh tay đòn của <code>N<sub>A</sub></code> và <code>f<sub>msn</sub></code> đối với <code>A</code> đều bằng <code>0</code>, cho phép giải trực tiếp <code>N<sub>B</sub> = mg ÷ (2 tan α)</code> chỉ trong một dòng.</li>
        <li><b>Mở khóa 3 (Áp điều kiện biên trượt giới hạn Coulomb – Amontons):</b> Kết hợp <code>f<sub>msn</sub> = N<sub>B</sub></code> và <code>N<sub>A</sub> = mg</code> vào <code>f<sub>msn</sub> ≤ μ N<sub>A</sub></code> để khử sạch <code>mg</code> và <code>L</code>.</li>
      </ol>`,
    solutions: [
      {
        tab: 'Cách 1: Cân bằng Lực & Mômen quanh A ★',
        title: 'Thiết lập hệ điều kiện cân bằng tĩnh học tổng quát của vật rắn phẳng với trục quay tại chân thang A',
        bodyHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Chọn hệ trục tọa độ &amp; Phân tích lực tác dụng lên thang):</b> Bài toán cho hệ số góc không thứ nguyên <code>tan α = 1.25 = 5 ÷ 4</code> và yêu cầu tìm hệ số ma sát nghỉ cực tiểu <code>μ<sub>min</sub></code> (đại lượng vô hướng không thứ nguyên). Chọn mặt phẳng khảo sát <code>Oxy</code> vuông góc với tường và sàn (gốc tại giao tuyến chân tường <code>O</code>, <code>Ox</code> nằm ngang ra xa tường, <code>Oy</code> thẳng đứng hướng lên). Các ngoại lực tác dụng lên thang rắn <code>AB</code> (dài <code>L</code>, khối lượng <code>m</code>) gồm:</p>
          <ul>
            <li>Trọng lực <code>P = m g</code> đặt tại trung điểm <code>G</code> của thang đồng chất (<code>AG = L ÷ 2</code>), phương thẳng đứng hướng xuống.</li>
            <li>Tại đầu trên <code>B</code> tựa tường nhẵn (<code>μ<sub>tường</sub> = 0</code>): không có ma sát dọc tường, chỉ có phản lực pháp tuyến <code>N<sub>B</sub></code> hướng nằm ngang ra xa tường (<code>+Ox</code>).</li>
            <li>Tại chân thang <code>A</code> trên sàn nhám: có phản lực pháp tuyến <code>N<sub>A</sub></code> thẳng đứng hướng lên (<code>+Oy</code>) và lực ma sát nghỉ <code>f<sub>msn</sub></code> hướng nằm ngang vào chân tường (<code>−Ox</code>) chống lại xu hướng chân thang trượt ra xa tường.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã xác định đủ 4 lực đồng phẳng <code>(P, N<sub>B</sub>, N<sub>A</sub>, f<sub>msn</sub>)</code> với điểm đặt và phương chiều chặt chẽ.</p>
          <p><b>Bước 2 (Viết hệ phương trình cân bằng lực tịnh tiến &amp; cân bằng mômen quanh chân thang <code>A</code>):</b> Để vật rắn đứng yên cân bằng tĩnh, tổng hình chiếu các lực lên hai trục <code>Ox, Oy</code> và tổng đại số mômen lực đối với trục quay đi qua chân thang <code>A</code> phải đồng thời bằng <code>0</code>:</p>
          <ul>
            <li>Chiếu lên trục đứng <code>Oy</code>: <code>N<sub>A</sub> − m g = 0 ⇒ N<sub>A</sub> = m g</code>.</li>
            <li>Chiếu lên trục ngang <code>Ox</code>: <code>N<sub>B</sub> − f<sub>msn</sub> = 0 ⇒ f<sub>msn</sub> = N<sub>B</sub></code>.</li>
            <li>Xét mômen đối với trục quay qua <code>A</code>: hai lực <code>N<sub>A</sub></code> và <code>f<sub>msn</sub></code> đi qua <code>A</code> có mômen bằng <code>0</code>; trọng lực <code>m g</code> có cánh tay đòn là khoảng cách ngang từ <code>A</code> tới giá thẳng đứng qua <code>G</code> bằng <code>d<sub>P</sub> = (L ÷ 2) cos α</code>; phản lực <code>N<sub>B</sub></code> có cánh tay đòn là độ cao của đầu <code>B</code> so với sàn bằng <code>d<sub>B</sub> = L sin α</code>:</li>
          </ul>
          <div class="math-block">M<sub>N_B/A</sub> = M<sub>P/A</sub> ⇔ N<sub>B</sub> × (L sin α) = m g × (<span class="m-frac"><span class="num">L</span><span class="den">2</span></span> cos α)</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập trọn vẹn hệ 3 phương trình tĩnh học phẳng và biểu thức mômen đối với chân thang <code>A</code>.</p>
          <p><b>Bước 3 (Biến đổi đại số khử <code>m, g, L</code> &amp; Áp bất đẳng thức ma sát nghỉ giới hạn):</b> Chia cả hai vế của phương trình mômen cho <code>L sin α &gt; 0</code> (với <code>cot α = cos α ÷ sin α = 1 ÷ tan α</code>):</p>
          <div class="math-block">N<sub>B</sub> = <span class="m-frac"><span class="num">m g cos α</span><span class="den">2 sin α</span></span> = <span class="m-frac"><span class="num">m g</span><span class="den">2 tan α</span></span> ⇒ f<sub>msn</sub> = N<sub>B</sub> = <span class="m-frac"><span class="num">m g</span><span class="den">2 tan α</span></span></div>
          <p>Điều kiện cần và đủ để chân thang <code>A</code> không trượt trên sàn ngang là lực ma sát nghỉ không vượt quá giá trị ma sát nghỉ cực đại <code>μ N<sub>A</sub></code>:</p>
          <div class="math-block">f<sub>msn</sub> ≤ μ N<sub>A</sub> ⇔ <span class="m-frac"><span class="num">m g</span><span class="den">2 tan α</span></span> ≤ μ (m g) ⇔ μ ≥ <span class="m-frac"><span class="num">1</span><span class="den">2 tan α</span></span></div>
          <p>Thay giá trị <code>tan α = 1.25</code> vào biểu thức ngưỡng cực tiểu:</p>
          <div class="math-block">μ<sub>min</sub> = <span class="m-frac"><span class="num">1</span><span class="den">2 × 1.25</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">2.50</span></span> = 0.4</div>
          <p>✅ <b>Chốt Bước 3:</b> Hệ số ma sát nghỉ cực tiểu giữa chân thang và sàn là <code>μ<sub>min</sub> = 0.4</code>.</p>
          <p><b>Bước 4 (Kiểm tra các giới hạn vật lí cực đoan &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra giới hạn góc dựng đứng (<code>α → 90°, tan α → ∞</code>):</b> Công thức cho <code>μ<sub>min</sub> → 0</code> (thang dựng thẳng đứng áp sát tường không cần ma sát sàn vẫn không trượt — hoàn toàn đúng vật lí!).</li>
            <li><b>Kiểm tra giới hạn thang nằm bẹt (<code>α → 0°, tan α → 0</code>):</b> <code>μ<sub>min</sub> → ∞</code> (không có ma sát nào giữ nổi chiếc thang đặt quá choãi gần song song mặt đất!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Cả hai giới hạn tiệm cận đều khớp trực giác thực nghiệm; đáp số chuẩn là <code>0.4</code>.</p>`
      },
      {
        tab: 'Cách 2: Định lý Ba lực đồng quy & Nón ma sát',
        title: 'Gộp phản lực toàn phần tại sàn R_A và dùng định lý ba lực không song song đồng quy tại điểm I',
        bodyHtml: `<p><b>Bước 1 (Gộp cặp phản lực thành phần tại sàn thành một véc-tơ phản lực toàn phần <code>R<sub>A</sub></code>):</b> Thay vì tách rời phản lực pháp tuyến <code>N<sub>A</sub></code> và lực ma sát nghỉ <code>f<sub>msn</sub></code>, ta tổng hợp chúng thành một lực duy nhất là <b>phản lực toàn phần của sàn</b> <code><span class="m-vec">R</span><sub>A</sub> = <span class="m-vec">N</span><sub>A</sub> + <span class="m-vec">f</span><sub>msn</sub></code> đặt tại <code>A</code>, hợp với phương thẳng đứng một góc lệch ma sát <code>φ</code> sao cho <code>tan φ = f<sub>msn</sub> ÷ N<sub>A</sub></code>. Theo lý thuyết nón ma sát, điều kiện không trượt tương đương với <code>tan φ ≤ μ</code>.</p>
          <p>✅ <b>Chốt Bước 1:</b> Đưa chiếc thang về bài toán vật rắn cân bằng dưới tác dụng của đúng <b>3 lực</b>: trọng lực <code><span class="m-vec">P</span></code>, phản lực tường nhẵn <code><span class="m-vec">N</span><sub>B</sub></code> và phản lực toàn phần của sàn <code><span class="m-vec">R</span><sub>A</sub></code>.</p>
          <p><b>Bước 2 (Áp dụng Định lý Ba lực đồng phẳng không song song đồng quy):</b> Vì giá của trọng lực <code>P</code> (thẳng đứng đi qua trung điểm <code>G</code> của thang) và giá của phản lực tường nhẵn <code>N<sub>B</sub></code> (nằm ngang đi qua đầu trên <code>B</code> của thang) vuông góc với nhau và cắt nhau tại một điểm xác định <code>I</code>, nên để tổng mômen đối với điểm <code>I</code> bằng <code>0</code>, <b>giá của lực thứ ba <code>R<sub>A</sub></code> bắt buộc cũng phải đi qua đúng giao điểm <code>I</code></b>!</p>
          <p>Xác định tọa độ hình học của điểm đồng quy <code>I</code> so với chân thang <code>A</code>:</p>
          <ul>
            <li>Độ cao thẳng đứng của điểm <code>I</code> so với mặt sàn đúng bằng độ cao đầu thang <code>B</code>: <code>y<sub>I</sub> = L sin α</code>.</li>
            <li>Độ lệch ngang từ chân thang <code>A</code> đến đường thẳng đứng qua trung điểm <code>G</code> (chứa điểm <code>I</code>) bằng một nửa hình chiếu ngang của thang: <code>x<sub>I</sub> = (L ÷ 2) cos α</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Dựng được tam giác vuông định hướng phản lực <code>△AHI</code> (với <code>H</code> là hình chiếu của <code>G</code> và <code>I</code> xuống sàn: <code>AH = (L ÷ 2) cos α</code>, <code>HI = L sin α</code>).</p>
          <p><b>Bước 3 (Tính trực tiếp góc nghiêng của phản lực <code>R<sub>A</sub></code> bằng lượng giác sơ cấp):</b> Vì giá của <code>R<sub>A</sub></code> trùng với đường thẳng <code>AI</code>, góc hợp bởi <code>R<sub>A</sub></code> với phương thẳng đứng <code>HI</code> chính là góc <code>φ = ∠AIH</code> trong tam giác vuông <code>△AHI</code>:</p>
          <div class="math-block">tan φ = <span class="m-frac"><span class="num">AH</span><span class="den">HI</span></span> = <span class="m-frac"><span class="num">(L ÷ 2) cos α</span><span class="den">L sin α</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">2 tan α</span></span></div>
          <p>Áp dụng điều kiện phản lực toàn phần nằm trong hoặc trên mặt nón ma sát giới hạn <code>tan φ ≤ μ</code> với <code>tan α = 1.25</code>:</p>
          <div class="math-block">μ ≥ tan φ = <span class="m-frac"><span class="num">1</span><span class="den">2 × 1.25</span></span> = 0.4 ⇒ μ<sub>min</sub> = 0.4</div>
          <p>✅ <b>Chốt Bước 3:</b> Không cần viết bất kỳ phương trình chiếu lực hay mômen nào, thuần túy hình học đồng quy cho ngay <code>μ<sub>min</sub> = 0.4</code>.</p>
          <p><b>Bước 4 (Đối chiếu Cách 1 &amp; Sức mạnh Olympic của Định lý Ba lực đồng quy):</b> Cách 2 hoàn toàn trùng khít Cách 1 và là "vũ khí bí mật" của trường phái Olympic Nga (Kvant / Savchenko): trong các bài thanh tựa vào góc tường nghiêng, lòng bán cầu nhẵn hoặc treo hai dây lệch góc, vẽ giao điểm <code>I</code> giúp giải bài toán tĩnh học chỉ bằng 2 dòng lượng giác!</p>
          <p>✅ <b>Chốt Bước 4:</b> Kiểm chứng hình học nón ma sát xác nhận <code>μ<sub>min</sub> = 0.4</code> chính xác tuyệt đối.</p>`
      },
      {
        tab: 'Cách 3: Nguyên lý Công ảo Lagrange',
        title: 'Khảo sát dịch chuyển trượt ảo vô cùng nhỏ giữ nguyên liên kết tường – sàn và cân bằng tổng công ảo',
        bodyHtml: `<p><b>Bước 1 (Thiết lập bậc tự do góc <code>α</code> và cho hệ thực hiện một dịch chuyển ảo khả dĩ):</b> Giả sử chiếc thang trượt rất chậm vô cùng nhỏ nhưng vẫn luôn giữ tiếp xúc hình học với bức tường thẳng đứng tại <code>B</code> và mặt sàn ngang tại <code>A</code> sao cho góc nghiêng giảm đi một lượng vi phân dương rất nhỏ <code>δα &gt; 0</code> (tức <code>dα = −δα</code>). Chọn gốc tọa độ <code>O(0, 0)</code> tại góc chân tường:</p>
          <ul>
            <li>Hoành độ chân thang <code>A</code> trên sàn là <code>x<sub>A</sub> = L cos α</code>; tung độ khối tâm <code>G</code> của thang là <code>y<sub>G</sub> = (L ÷ 2) sin α</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Tham số hóa hoàn toàn vị trí điểm đặt các lực hoạt động qua một tọa độ suy rộng duy nhất là góc nghiêng <code>α</code>.</p>
          <p><b>Bước 2 (Tính vi phân độ dịch chuyển ảo của chân thang <code>A</code> và khối tâm <code>G</code>):</b> Khi góc nghiêng giảm một lượng vô cùng bé <code>δα &gt; 0</code> (lấy vi phân bậc nhất theo quy tắc đạo hàm lượng giác <code>d(cos α) = −sin α dα</code> và <code>d(sin α) = cos α dα</code>):</p>
          <ul>
            <li>Chân thang <code>A</code> trượt ra xa chân tường một đoạn ngang dương: <code>δx<sub>A</sub> = −L sin α (−δα) = +L sin α · δα</code>.</li>
            <li>Trọng tâm <code>G</code> hạ thấp thẳng đứng xuống dưới một đoạn: <code>δy<sub>G</sub> = (L ÷ 2) cos α (−δα) = −(L ÷ 2) cos α · δα</code>.</li>
            <li>Hai phản lực pháp tuyến liên kết lý tưởng <code>N<sub>B</sub></code> (vuông góc với phương trượt dọc tường của <code>B</code>) và <code>N<sub>A</sub></code> (vuông góc với phương trượt dọc sàn của <code>A</code>) đều <b>không sinh công ảo</b> (<code>δA<sub>NB</sub> = 0</code>, <code>δA<sub>NA</sub> = 0</code>)!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Loại bỏ tự động cả hai ẩn phản lực liên kết <code>N<sub>A</sub>, N<sub>B</sub></code> ra khỏi phương trình công ảo.</p>
          <p><b>Bước 3 (Áp dụng Nguyên lý Công ảo d'Alembert – Lagrange tìm <code>f<sub>msn</sub></code> và <code>μ<sub>min</sub></code>):</b> Ở vị trí cân bằng tĩnh, tổng công ảo của trọng lực <code>P = mg</code> (cùng chiều độ hạ thấp của <code>G</code>, sinh công dương) và lực ma sát giữ chân thang <code>f<sub>msn</sub></code> (ngược chiều độ trượt ra <code>δx<sub>A</sub></code>, sinh công âm) phải triệt tiêu nhau:</p>
          <div class="math-block">δA = +m g × (<span class="m-frac"><span class="num">L</span><span class="den">2</span></span> cos α · δα) − f<sub>msn</sub> × (L sin α · δα) = 0</div>
          <p>Chia hai vế cho <code>L sin α · δα ≠ 0</code> được <code>f<sub>msn</sub> = m g ÷ (2 tan α)</code>. Mặt khác xét dịch chuyển tịnh tiến đứng ảo (hoặc cân bằng trục đứng) có <code>N<sub>A</sub> = m g</code>, nên điều kiện không trượt <code>f<sub>msn</sub> ≤ μ N<sub>A</sub></code> cho ngay:</p>
          <div class="math-block">μ<sub>min</sub> = <span class="m-frac"><span class="num">f<sub>msn</sub></span><span class="den">N<sub>A</sub></span></span> = <span class="m-frac"><span class="num">1</span><span class="den">2 tan α</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">2 × 1.25</span></span> = 0.4</div>
          <p>✅ <b>Chốt Bước 3:</b> Nguyên lý thế năng – công ảo dẫn trực tiếp tới <code>μ<sub>min</sub> = 0.4</code>.</p>
          <p><b>Bước 4 (Ý nghĩa cơ học giải tích bậc cao của Cách 3):</b> Công thức <code>m g |δy<sub>G</sub>| = f<sub>msn</sub> δx<sub>A</sub></code> phơi bày bản chất năng lượng của sự sập thang: thang chỉ không sập khi công cản tối đa của ma sát chân sàn đủ lớn để khóa không cho thế năng trọng trường <code>U = m g y<sub>G</sub></code> giải phóng khi góc <code>α</code> giảm!</p>
          <p>✅ <b>Chốt Bước 4:</b> Ba phương pháp (Mômen tĩnh học, Hình học đồng quy, Công ảo giải tích) thống nhất tuyệt đối tại đáp số <code>0.4</code>.</p>`
      }
    ],
    finalAnswerHtml: 'Hệ số ma sát nghỉ cực tiểu giữa chân thang và sàn ngang để thang không trượt là <code>μ<sub>min</sub> = 0.4</code>.',
    answerCalcHtml: 'Mômen quanh chân thang <code>A</code>: <code>N<sub>B</sub> L sin α = mg (½ L cos α) ⇒ f<sub>msn</sub> = N<sub>B</sub> = mg ÷ (2 tan α)</code>; với <code>N<sub>A</sub> = mg</code> ⇒ <code>μ<sub>min</sub> = 1 ÷ (2 × 1.25) = 0.4</code>.',
    answerVerifyHtml: 'Thử lại với thang dài <code>L = 4.0 m</code>, nặng <code>P = 100 N</code>, <code>tan α = 5/4</code>: mômen trọng lực quanh <code>A</code> là <code>100 × 2.0 cos α</code>; với <code>μ = 0.4</code> có <code>N<sub>B</sub> = f<sub>msn,max</sub> = 40 N</code> tạo mômen giữ <code>40 × 4.0 sin α = 160 sin α</code>. Tỉ số <code>160 sin α ÷ (200 cos α) = 0.8 × 1.25 = 1.00</code> cân bằng vừa khít!',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
      <ul>
        <li><b>Bẫy 1 (Quên hệ số <code>1/2</code> của trung điểm trọng tâm <code>G</code>):</b> Lấy cánh tay đòn của trọng lực bằng cả hình chiếu thang <code>L cos α</code> thay vì <code>(L ÷ 2) cos α</code>, tính <code>μ<sub>min</sub> = 1 ÷ tan α = 1 ÷ 1.25</code> dẫn tới đáp số sai gấp đôi là <code>0.8</code>!</li>
        <li><b>Bẫy 2 (Đảo ngược tỉ số lượng giác <code>tan α</code> thành <code>cot α</code> trong cánh tay đòn):</b> Nhầm cánh tay đòn của <code>N<sub>B</sub></code> là <code>L cos α</code> còn của trọng lực là <code>(L ÷ 2) sin α</code>, tính <code>μ<sub>min</sub> = (tan α) ÷ 2 = 1.25 ÷ 2</code> ra đáp số sai <code>0.625</code>!</li>
        <li><b>Bẫy 3 (Áp nhầm công thức khối gỗ trượt trên mặt phẳng nghiêng <code>μ = tan α</code>):</b> Nhầm thang tựa tường với vật đặt trên dốc nghiêng góc <code>α</code>, điền luôn đáp số sai <code>1.25</code>.</li>
      </ul>`,
    mindsetHtml: `<p><b>Tư duy cốt lõi:</b> Trong mọi bài toán tĩnh học vật rắn có nhiều phản lực chưa biết, hãy <b>đặt trục quay ngay tại điểm tiếp xúc có nhiều ẩn lực nhất</b> (như bản lề hoặc điểm tựa có ma sát) — mọi lực đi qua trục quay đều bị xóa sạch mômen, giải phóng ẩn còn lại ngay lập tức!</p>`,
    exam2: {
      title: 'Tìm Trọng Tâm Đĩa Tròn Đồng Chất Bị Khoét Lỗ Lệch Tâm Bằng Phương Pháp Khối Lượng Âm',
      exam: 'Tuyển sinh vào 10 Chuyên Lý KHTN – ĐHQG Hà Nội & Kvant Olympiad',
      twistSummary: 'Biến một hình phẳng khuyết phức tạp thành phép cộng đại số hai hình tròn đặc hoàn hảo bằng kỹ thuật gán "diện tích âm / khối lượng âm" cho phần bị khoét bỏ.',
      answerUnit: 'cm',
      answerTolerance: { value: 4, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập khoảng cách OG từ tâm O tới trọng tâm mới (cm)...',
      acceptedAnswers: ['4', '4.0', '4,0'],
      statementHtml: `<p>Từ một bản mỏng phẳng, cứng, đồng chất và có bề dày đều dạng hình tròn tâm <code>O</code> bán kính <code>R = 24.0 cm</code>, người ta khoét bỏ đi một miếng hình tròn nhỏ có bán kính <code>r = 12.0 cm</code> sao cho đường tròn lỗ khoét tiếp xúc trong với mép đĩa lớn và đi qua đúng tâm <code>O</code> của đĩa lớn.</p>
        <p>Tính khoảng cách <code>OG</code> từ tâm hình học <code>O</code> ban đầu đến trọng tâm <code>G</code> của phần bản mỏng hình trăng khuyết còn lại (theo đơn vị cm).</p>`,
      hints: [
        'Vẽ trục đối xứng Ox đi qua tâm đĩa lớn O và tâm lỗ khoét O₁ (chọn O làm gốc tọa độ x₀ = 0, chiều dương từ O sang O₁). Vì r = 12.0 cm và lỗ đi qua O tiếp xúc mép đĩa R = 24.0 cm nên tọa độ tâm lỗ khoét là x₁ = OO₁ = 12.0 cm.',
        'Vì bản mỏng đồng chất bề dày đều, khối lượng mỗi phần tỉ lệ thuận với diện tích phần đó: diện tích đĩa nguyên S₀ = πR² và diện tích lỗ khoét S₁ = πr² = S₀ ÷ 4.',
        'Áp dụng công thức trọng tâm khối lượng âm (hoặc cân bằng mômen khi lắp trả miếng khoét vào phần còn lại): x_G = (S₀ x₀ − S₁ x₁) ÷ (S₀ − S₁).'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Phần đĩa còn lại sau khi khoét có hình lưỡi liềm khuyết không thể chia thành các đa giác sơ cấp để tìm trọng tâm trực tiếp. Tuy nhiên, nếu ta đem <b>miếng tròn nhỏ vừa khoét ra lắp khít trở lại</b> vào lỗ trống, hai phần đó hợp thành chiếc đĩa tròn nguyên vẹn có trọng tâm chắc chắn nằm ngay tại tâm <code>O</code>! Điều này có nghĩa là mômen trọng lực của phần còn lại và mômen trọng lực của miếng bị khoét đối với tâm <code>O</code> phải cân bằng tuyệt đối — hay trong ngôn ngữ đại số véc-tơ, việc khoét bỏ một lỗ tròn tương đương với việc dán đè lên đĩa nguyên một hình tròn mang <b>khối lượng âm <code>−m₁</code></b>!</p>
        <ol>
          <li><b>Mở khóa 1 (Khai thác trục đối xứng để đưa về bài toán tọa độ 1 chiều <code>Ox</code>):</b> Đường thẳng <code>OO₁</code> là trục đối xứng hình học của cả đĩa lớn lẫn lỗ khoét nên trọng tâm <code>G</code> bắt buộc nằm trên trục <code>OO₁</code> (về phía đối diện lỗ khoét).</li>
          <li><b>Mở khóa 2 (Tỉ số diện tích bình phương bán kính):</b> Với <code>r = R ÷ 2</code>, diện tích lỗ khoét bằng đúng <code>1/4</code> đĩa nguyên (<code>S₁ = S₀ ÷ 4</code>), nên phần còn lại chiếm <code>3/4</code> đĩa nguyên (nặng gấp <code>3</code> lần miếng bị khoét!).</li>
          <li><b>Mở khóa 3 (Công thức tọa độ khối tâm hiệu / Cân bằng đòn bẩy tại <code>O</code>):</b> Phần còn lại nặng gấp <code>3</code> lần miếng khoét ở cách <code>O</code> đoạn <code>12.0 cm</code> nên trọng tâm của nó chỉ lệch khỏi <code>O</code> đoạn <code>12.0 ÷ 3 = 4.0 cm</code>.</li>
        </ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị &amp; Gắn trục tọa độ trên trục đối xứng):</b> Các kích thước hình học đều cho theo đơn vị <code>cm</code> đồng bộ với đáp số yêu cầu:</p>
        <ul>
          <li>Đĩa tròn nguyên ban đầu: tâm <code>O</code>, bán kính <code>R = 24.0 cm</code>, diện tích <code>S₀ = π R²</code>.</li>
          <li>Lỗ tròn bị khoét bỏ: tâm <code>O₁</code>, bán kính <code>r = 12.0 cm = R ÷ 2</code>, diện tích <code>S₁ = π r² = π (R ÷ 2)² = S₀ ÷ 4</code>.</li>
          <li>Chọn trục tọa độ <code>Ox</code> đi qua <code>O</code> và <code>O₁</code> với gốc tọa độ tại <code>O</code> (<code>x₀ = 0</code>), chiều dương hướng từ <code>O</code> tới <code>O₁</code>. Vì lỗ khoét đi qua <code>O</code> và tiếp xúc trong với vành đĩa lớn (<code>R = 24.0 cm = 2r</code>), tâm <code>O₁</code> nằm tại trung điểm bán kính đĩa lớn nên có tọa độ <code>x₁ = +OO₁ = +(R − r) = +12.0 cm</code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 1:</b> Đã định vị chính xác tọa độ hai tâm đối xứng <code>x₀ = 0</code>, <code>x₁ = +12.0 cm</code> và tỉ lệ diện tích <code>S₁ = S₀ ÷ 4</code> trên trục <code>Ox</code>.</p>
        <p><b>Bước 2 (Thiết lập công thức tọa độ trọng tâm theo phương pháp Khối lượng âm):</b> Với bản phẳng đồng chất có mật độ khối lượng mặt <code>σ</code> (kg/m²) không đổi, khối lượng tỉ lệ thuận với diện tích (<code>m = σ S</code>). Coi phần đĩa còn lại (diện tích <code>S₂ = S₀ − S₁</code>, tọa độ trọng tâm <code>x<sub>G</sub></code>) là tổ hợp của đĩa đặc nguyên vẹn diện tích dương <code>+S₀</code> (tâm tại <code>x₀</code>) và một bản tròn chồng khít lên lỗ khoét mang diện tích âm <code>−S₁</code> (tâm tại <code>x₁</code>):</p>
        <div class="math-block">x<sub>G</sub> = <span class="m-frac"><span class="num">S₀ x₀ + (−S₁) x₁</span><span class="den">S₀ + (−S₁)</span></span> = <span class="m-frac"><span class="num">S₀ x₀ − S₁ x₁</span><span class="den">S₀ − S₁</span></span></div>
        <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong công thức trọng tâm vật thể khoét rỗng tổng quát <code>x<sub>G</sub> = (S₀ x₀ − S₁ x₁) ÷ (S₀ − S₁)</code>.</p>
        <p><b>Bước 3 (Thay tỉ số diện tích và tọa độ để tìm <code>x<sub>G</sub></code> và khoảng cách <code>OG</code>):</b> Thay <code>x₀ = 0</code>, <code>S₁ = S₀ ÷ 4</code> (suy ra diện tích phần còn lại <code>S₀ − S₁ = (3 ÷ 4) S₀ = 3 S₁</code>) và <code>x₁ = +12.0 cm</code> vào biểu thức:</p>
        <div class="math-block">x<sub>G</sub> = <span class="m-frac"><span class="num">0 − S₁ × (12.0 cm)</span><span class="den">3 S₁</span></span> = −<span class="m-frac"><span class="num">12.0 cm</span><span class="den">3</span></span> = −4.0 cm</div>
        <p>Dấu trừ (<code>−</code>) có ý nghĩa vật lí rất rõ ràng: khi khoét bớt vật chất ở phía bên phải tâm <code>O</code> (<code>x &gt; 0</code>), trọng tâm của phần còn lại dịch chuyển sang phía đặc bên trái tâm <code>O</code> (<code>x &lt; 0</code>). Khoảng cách hình học <code>OG</code> luôn không âm:</p>
        <div class="math-block">OG = |x<sub>G</sub>| = 4.0 cm = 4 cm</div>
        <p>✅ <b>Chốt Bước 3:</b> Trọng tâm <code>G</code> của phần đĩa còn lại nằm trên đường thẳng <code>O₁O</code> (phía đối diện lỗ khoét qua <code>O</code>) và cách <code>O</code> một khoảng <code>OG = 4 cm</code>.</p>
        <p><b>Bước 4 (Kiểm tra vị trí vật chất thực &amp; Thứ nguyên):</b></p>
        <ul>
          <li><b>Kiểm tra miền chứa trọng tâm:</b> Ở phía bên trái tâm <code>O</code> (từ <code>x = 0</code> đến mép trái <code>x = −24.0 cm</code>) bản kim loại hoàn toàn đặc, nên điểm <code>x<sub>G</sub> = −4.0 cm</code> nằm sâu bên trong phần thịt kim loại (nếu treo hoặc đặt đầu kim nhọn đúng tại điểm <code>G</code> này, cả tấm đĩa khoét sẽ nằm ngang cân bằng tuyệt đối!).</li>
          <li><b>Kiểm tra thứ nguyên:</b> <code>[OG] = ([cm²] × [cm]) ÷ [cm²] = [cm]</code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 4:</b> Kiểm chứng hình học và cân bằng tĩnh học khớp 100%; đáp số là <code>4 cm</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Tư duy Ghép bù hoàn nguyên và quy tắc đòn bẩy tại điểm tựa <code>O</code>):</b> Tưởng tượng ta đặt phần đĩa khuyết còn lại (trọng lượng <code>P₂</code>, đặt tại <code>G</code> bên trái <code>O</code>) và miếng tròn nhỏ vừa khoét ra (trọng lượng <code>P₁</code>, đặt tại tâm <code>O₁</code> bên phải <code>O</code> cách <code>O</code> đoạn <code>OO₁ = 12.0 cm</code>) ghép khít lại trên một lưỡi dao kê đúng dưới tâm <code>O</code>. Vì hai miếng ghép lại thành chiếc đĩa tròn nguyên vẹn đối xứng tâm <code>O</code> nên hệ nằm cân bằng hoàn hảo trên lưỡi dao tại <code>O</code>!</p>
        <p><b>Bước 2 (Viết phương trình cân bằng mômen hai nửa quanh <code>O</code>):</b> Tỉ số trọng lượng bằng tỉ số diện tích: <code>P₀ ÷ P₁ = (R ÷ r)² = (24 ÷ 12)² = 4 ⇒ P₀ = 4 P₁</code>, do đó phần còn lại nặng <code>P₂ = P₀ − P₁ = 3 P₁</code>. Cân bằng mômen quanh lưỡi dao <code>O</code>:</p>
        <div class="math-block">P₂ × OG = P₁ × OO₁ ⇔ (3 P₁) × OG = P₁ × 12.0 cm ⇒ OG = <span class="m-frac"><span class="num">12.0 cm</span><span class="den">3</span></span> = 4 cm</div>
        <p><b>Bước 3 (Đối chiếu Cách 1 &amp; Ưu thế phòng thi):</b> Cách 2 biến công thức tọa độ trừu tượng thành bài toán <b>bập bênh hai quả cân <code>3P₁</code> và <code>P₁</code></b> quanh điểm tựa <code>O</code>, triệt tiêu hoàn toàn nguy cơ nhầm dấu cộng/trừ dưới áp lực thời gian thi Chuyên Lý!</p>`,
      finalAnswerHtml: 'Khoảng cách từ tâm <code>O</code> đến trọng tâm <code>G</code> của phần đĩa còn lại là <code>OG = 4 cm</code> (lệch về phía đối diện lỗ khoét).',
      answerCalcHtml: '<code>S₁ = S₀ ÷ 4 ⇒ S<sub>còn</sub> = 3 S₁</code>, <code>OO₁ = 24.0 − 12.0 = 12.0 cm</code> ⇒ <code>OG = (S₁ × OO₁) ÷ S<sub>còn</sub> = 12.0 ÷ 3 = 4 cm</code>.',
      answerVerifyHtml: 'Kiểm tra khối tâm hệ ghép lại: <code>x<sub>hệ</sub> = [3m₁ × (−4.0) + 1m₁ × (+12.0)] ÷ (4m₁) = (−12.0 + 12.0) ÷ 4 = 0</code> (trùng khít tâm <code>O</code> của đĩa nguyên!).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Tỉ lệ bán kính bậc nhất thay vì bậc hai và chia nhầm mẫu số S₀</div>
        <ul>
          <li><b>Bẫy 1 (Chia cho tổng diện tích đĩa nguyên <code>S₀ = 4 S₁</code> thay vì phần còn lại <code>S₀ − S₁ = 3 S₁</code>):</b> Viết sai mẫu số thành <code>S₀</code>, tính <code>OG = 12.0 ÷ 4</code> dẫn tới đáp số sai <code>3 cm</code>!</li>
          <li><b>Bẫy 2 (Lấy khối lượng tỉ lệ bậc nhất với bán kính <code>R ÷ r = 2</code> thay vì diện tích <code>R² ÷ r² = 4</code>):</b> Tưởng nhầm <code>S₀ = 2 S₁</code> nên phần còn lại bằng <code>S₁</code>, suy ra <code>OG = 12.0 ÷ 1</code> ra đáp số sai gấp ba lần là <code>12 cm</code>!</li>
          <li><b>Bẫy 3 (Cộng mẫu số <code>S₀ + S₁ = 5 S₁</code> như gắn đè thêm vật nặng thay vì khoét bỏ):</b> Áp công thức cộng khối lượng dương <code>12.0 ÷ 5</code>, ra đáp số sai <code>2.4 cm</code>.</li>
        </ul>`
    },
    exam3: {
      title: 'Lực Đẩy Ngang Tối Thiểu Ở Mép Trên Để Làm Lật Thùng Gỗ Hình Hộp Quanh Mép Đáy',
      exam: 'British Physics Olympiad Intermediate Challenge (BPhO IPC) & Chuyên Lý TP.HCM',
      twistSummary: 'Nhận diện trạng thái giới hạn bắt đầu lật: toàn bộ mặt đáy nhấc nhẹ khỏi sàn nên phản lực pháp tuyến của sàn dịch chuyển dồn 100% về đúng đường mép lật K.',
      answerUnit: 'N',
      answerTolerance: { value: 100, relTol: 0.005, absTol: 0.5 },
      answerPlaceholder: 'Nhập lực đẩy ngang tối thiểu F_min để thùng bắt đầu lật (N)...',
      acceptedAnswers: ['100', '100.0', '100,0'],
      statementHtml: `<p>Một thùng gỗ đặc đồng chất dạng hình hộp chữ nhật có khối lượng <code>m = 40 kg</code>, chiều cao <code>h = 1.20 m</code> và đáy hình vuông có bề rộng cạnh <code>b = 0.60 m</code> đặt đứng yên trên mặt sàn nằm ngang rất nhám (có gờ nhỏ mảnh sát mặt đất chặn mép đáy phía trước để thùng không bị trượt tịnh tiến trước khi lật).</p>
        <p>Người ta tác dụng một lực đẩy theo phương nằm ngang có độ lớn <code>F</code> vuông góc vào chính giữa mép trên phía sau của thùng (ở độ cao <code>h = 1.20 m</code> so với sàn). Lấy <code>g = 10 m/s²</code>. Tính giá trị tối thiểu <code>F<sub>min</sub></code> của lực đẩy để bắt đầu làm thùng gỗ lật quanh mép đáy phía trước (theo đơn vị N).</p>`,
      hints: [
        'Khi thùng bắt đầu nhấc đáy để lật quanh mép đáy phía trước K, toàn bộ phần mặt đáy còn lại vừa tách rời khỏi mặt sàn nên phản lực và lực chặn của sàn đều đặt đúng tại trục quay K!',
        'Xét trục quay cố định nằm ngang trùng với mép đáy phía trước K: lực đẩy ngang F ở độ cao h = 1.20 m có cánh tay đòn bằng bao nhiêu đối với K?',
        'Trọng lực P = mg = 400 N đặt tại tâm đối xứng G của hình hộp đồng chất có giá thẳng đứng cách mép đáy K một cánh tay đòn bằng nửa bề rộng đáy (b ÷ 2 = 0.30 m). Cho hai mômen bằng nhau!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Khi chưa đẩy (<code>F = 0</code>), phản lực pháp tuyến <code>N</code> của sàn phân bố đều khắp mặt đáy nên điểm đặt tương đương của <code>N</code> nằm chính giữa đáy, thẳng hàng với trọng tâm <code>G</code>. Khi ta tăng dần lực đẩy ngang <code>F</code> ở mép trên, để bù lại mômen gây lật của <code>F</code>, điểm đặt của phản lực pháp tuyến <code>N</code> trên mặt đáy phải <b>dịch chuyển dần về phía mép đáy trước <code>K</code></b>! Tuy nhiên, điểm đặt của <code>N</code> không thể đi ra ngoài phạm vi vật chất của đáy hộp: khoảnh khắc <code>N</code> chạm tới đúng mép <code>K</code> chính là ngưỡng giới hạn <code>F<sub>min</sub></code> mà thùng bắt đầu kênh đáy lật nhào!</p>
        <ol>
          <li><b>Mở khóa 1 (Định vị điểm đặt phản lực sàn tại ngưỡng kênh lật):</b> Ngay khi bắt đầu lật, thùng chỉ còn tiếp xúc với sàn dọc theo cạnh mép <code>K</code>, nên cả phản lực pháp tuyến <code>N</code> lẫn lực giữ ngang của gờ/ma sát đều đi qua trục <code>K</code> (mômen quanh <code>K</code> bằng <code>0</code>).</li>
          <li><b>Mở khóa 2 (Xác định cặp cánh tay đòn vuông góc đối với trục mép <code>K</code>):</b> Lực ngang <code>F</code> cách sàn độ cao <code>d<sub>F</sub> = h = 1.20 m</code>; trọng lực thẳng đứng <code>P = mg</code> đi qua tâm hộp cách mép <code>K</code> đoạn ngang <code>d<sub>P</sub> = b ÷ 2 = 0.30 m</code>.</li>
          <li><b>Mở khóa 3 (Phương trình cân bằng mômen giới hạn):</b> <code>F<sub>min</sub> h = m g (b ÷ 2)</code> cho ngay tỉ số đòn bẩy <code>(b ÷ 2) ÷ h = 1 ÷ 4</code>.</li>
        </ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị SI &amp; Xác định trục quay lật giới hạn):</b> Tất cả dữ kiện đã ở chuẩn SI đồng bộ <code>(kg, m, m/s², N)</code>:</p>
        <ul>
          <li>Khối lượng thùng gỗ đồng chất: <code>m = 40 kg</code>; gia tốc trọng trường <code>g = 10 m/s²</code> ⇒ Trọng lượng của thùng là <code>P = m g = 40 × 10 = 400 N</code>, đặt tại tâm hình học <code>G</code> của khối hộp chữ nhật.</li>
          <li>Kích thước mặt cắt dọc theo phương đẩy: chiều cao <code>h = 1.20 m</code>, chiều rộng mặt đáy <code>b = 0.60 m</code>.</li>
          <li>Gọi <code>K</code> là đường mép đáy phía trước (trục nằm ngang vuông góc với lực đẩy <code>F</code>). Khi <code>F</code> đạt ngưỡng bắt đầu làm thùng lật (<code>F = F<sub>min</sub></code>), mặt đáy thùng vừa tách nhẹ khỏi sàn trừ cạnh mép <code>K</code>, nên toàn bộ phản lực pháp tuyến <code>N</code> và phản lực ngang của sàn/gờ chặn đều có giá đi qua trục <code>K</code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 1:</b> Đã khóa điểm đặt của mọi phản lực liên kết sàn về đúng trục mép lật <code>K</code> với trọng lực <code>P = 400 N</code>.</p>
        <p><b>Bước 2 (Xác định cánh tay đòn và thiết lập điều kiện mômen bắt đầu lật quanh trục <code>K</code>):</b> Chọn trục quay cố định tại mép <code>K</code>:</p>
        <ul>
          <li>Phản lực sàn và lực gờ chặn đi qua <code>K</code> nên có cánh tay đòn bằng <code>0</code> (tổng mômen bằng <code>0</code>).</li>
          <li>Lực đẩy <code>F</code> có phương nằm ngang ở mép trên cùng nên khoảng cách vuông góc từ trục <code>K</code> tới giá nằm ngang của <code>F</code> chính là chiều cao thùng: <code>d<sub>F</sub> = h = 1.20 m</code> (gây mômen làm lật thùng).</li>
          <li>Trọng lực <code>P = m g</code> có phương thẳng đứng đi qua tâm đối xứng <code>G</code> của hộp đồng chất nên khoảng cách vuông góc từ trục <code>K</code> tới giá thẳng đứng của <code>P</code> bằng một nửa bề rộng đáy: <code>d<sub>P</sub> = b ÷ 2 = 0.60 ÷ 2 = 0.30 m</code> (gây mômen giữ ổn định chống lật).</li>
        </ul>
        <p>Để thùng bắt đầu lật quanh <code>K</code>, mômen gây lật phải đạt tối thiểu bằng mômen giữ ổn định của trọng lực:</p>
        <div class="math-block">M<sub>lật/K</sub> ≥ M<sub>giữ/K</sub> ⇔ F × h ≥ m g × <span class="m-frac"><span class="num">b</span><span class="den">2</span></span> ⇒ F<sub>min</sub> = m g × <span class="m-frac"><span class="num">b</span><span class="den">2h</span></span></div>
        <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong công thức lực lật giới hạn <code>F<sub>min</sub> = m g b ÷ (2h)</code>.</p>
        <p><b>Bước 3 (Thay số kèm đơn vị chuẩn SI):</b> Thay <code>m g = 400 N</code>, <code>b = 0.60 m</code> và <code>h = 1.20 m</code> vào biểu thức:</p>
        <div class="math-block">F<sub>min</sub> = 400 N × <span class="m-frac"><span class="num">0.60 m</span><span class="den">2 × 1.20 m</span></span> = 400 N × <span class="m-frac"><span class="num">0.60</span><span class="den">2.40</span></span> = 400 N × <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> = 100 N</div>
        <p>✅ <b>Chốt Bước 3:</b> Giá trị tối thiểu của lực đẩy ngang ở mép trên để bắt đầu làm lật thùng là <code>F<sub>min</sub> = 100 N</code>.</p>
        <p><b>Bước 4 (Kiểm tra điều kiện "lật trước khi trượt" &amp; Thứ nguyên):</b></p>
        <ul>
          <li><b>Điều kiện thực tế không có gờ chặn:</b> Nếu sàn không có gờ chặn mà chỉ nhờ ma sát nghỉ hệ số <code>μ</code>, để thùng lật được ở <code>F<sub>min</sub> = 100 N</code> trước khi trượt (<code>F<sub>trượt</sub> = μ N = 400 μ</code>), chỉ cần <code>400 μ &gt; 100 ⇔ μ &gt; 0.25 = b ÷ (2h)</code> — một mặt sàn bê tông – gỗ thông thường (<code>μ ≈ 0.5</code>) dư sức làm thùng cao hẹp này lật nhào trước khi trượt!</li>
          <li><b>Kiểm tra thứ nguyên:</b> <code>[F<sub>min</sub>] = [N] × ([m] ÷ [m]) = [N]</code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 4:</b> Phân tích điều kiện ma sát <code>μ &gt; 0.25</code> và thứ nguyên khẳng định đáp số <code>100 N</code> hoàn toàn chặt chẽ.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Gộp lực đẩy <code>F</code> và trọng lực <code>P</code> tại giao điểm đỉnh giữa mặt trên <code>M</code>):</b> Giá nằm ngang của lực đẩy <code>F</code> (dọc theo mặt trên của hộp ở độ cao <code>h = 1.20 m</code>) và giá thẳng đứng của trọng lực <code>P = 400 N</code> (dọc trục đối xứng đứng cách mép trước đoạn <code>b ÷ 2 = 0.30 m</code>) cắt nhau tại điểm chính giữa mặt trên <code>M</code>. Ta trượt hai lực về đồng quy tại <code>M</code> thành hợp lực hoạt động <code><span class="m-vec">R</span> = <span class="m-vec">P</span> + <span class="m-vec">F</span></code> hướng xiên xuống dưới về phía trước.</p>
        <p><b>Bước 2 (Điều kiện chống lật: Giá của hợp lực <code>R</code> phải cắt trong diện tích chân đế):</b> Thùng chỉ đứng vững khi giá của hợp lực <code>R</code> xuất phát từ <code>M</code> cắt mặt sàn ở bên trong đoạn đáy; ngưỡng bắt đầu lật ứng với giá của <code>R</code> đi qua đúng mép trước <code>K</code>! Tam giác lực vuông <code>(P, F<sub>min</sub>)</code> đồng dạng với tam giác kích thước vuông <code>(h, b ÷ 2)</code>:</p>
        <div class="math-block"><span class="m-frac"><span class="num">F<sub>min</sub></span><span class="den">P</span></span> = <span class="m-frac"><span class="num">b ÷ 2</span><span class="den">h</span></span> = <span class="m-frac"><span class="num">0.30 m</span><span class="den">1.20 m</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> ⇒ F<sub>min</sub> = <span class="m-frac"><span class="num">400 N</span><span class="den">4</span></span> = 100 N</div>
        <p><b>Bước 3 (Đối chiếu Cách 1 &amp; Nguyên lý thiết kế an toàn chân đế):</b> Quy tắc "hợp lực đi qua mép đa giác chân đế" ở Cách 2 chính là nguyên lý kỹ thuật tính ổn định chống lật cho cần cẩu tháp, tháp nghiêng Pisa và xe tải vào cua tốc độ cao.</p>`,
      finalAnswerHtml: 'Lực đẩy nằm ngang tối thiểu ở mép trên để bắt đầu làm thùng gỗ lật quanh mép đáy là <code>F<sub>min</sub> = 100 N</code>.',
      answerCalcHtml: '<code>P = mg = 400 N</code>; cân bằng mômen quanh mép đáy <code>K</code>: <code>F<sub>min</sub> × 1.20 = 400 × (0.60 ÷ 2) = 120 N·m ⇒ F<sub>min</sub> = 120 ÷ 1.20 = 100 N</code>.',
      answerVerifyHtml: 'Thử lại mômen quanh mép <code>K</code>: mômen gây lật <code>100 N × 1.20 m = 120 N·m</code>; mômen giữ của trọng lực <code>400 N × 0.30 m = 120 N·m</code> (cân bằng vừa chạm ngưỡng lật 100%).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Lấy cả bề rộng b làm cánh tay đòn trọng lực hoặc đặt lực F ở độ cao G</div>
        <ul>
          <li><b>Bẫy 1 (Lấy cánh tay đòn của trọng lực bằng cả bề rộng đáy <code>b = 0.60 m</code> thay vì <code>b ÷ 2 = 0.30 m</code>):</b> Tính <code>F<sub>min</sub> = 400 × 0.60 ÷ 1.20</code>, dẫn tới đáp số sai gấp đôi là <code>200 N</code>!</li>
          <li><b>Bẫy 2 (Tưởng lực <code>F</code> đặt ngang tâm <code>G</code> ở độ cao <code>h ÷ 2 = 0.60 m</code> thay vì mép trên <code>h = 1.20 m</code>):</b> Viết <code>F × 0.60 = 400 × 0.30</code>, cũng dẫn tới đáp số sai <code>200 N</code>.</li>
          <li><b>Bẫy 3 (Quên nhân gia tốc trọng trường <code>g = 10 m/s²</code> khi đổi từ khối lượng <code>40 kg</code> sang trọng lực):</b> Thay trực tiếp <code>40</code> thay vì <code>400 N</code> vào phương trình mômen, điền đáp số sai <code>10 N</code>!</li>
        </ul>`
    },
    exam4: {
      title: 'Xác Định Vị Trí Trọng Tâm Thân Cây Gỗ Không Đồng Đều Bằng Hai Phép Cân Đầu Cây',
      exam: 'HSG Vật Lí 9 Cấp Tỉnh, Olympic Thực Nghiệm EOES & IJSO Prep',
      twistSummary: 'Dùng hai phép nâng nhẹ vừa nhấc từng đầu cây gỗ khỏi mặt đất để xác lập đồng thời cả trọng lượng toàn bộ cây gỗ chưa biết lẫn khoảng cách chính xác tới trọng tâm G.',
      answerUnit: 'm',
      answerTolerance: { value: 1.2, relTol: 0.005, absTol: 0.02 },
      answerPlaceholder: 'Nhập khoảng cách AG từ đầu A đến trọng tâm G (m)...',
      acceptedAnswers: ['1.2', '1.20', '1,2', '1,20'],
      statementHtml: `<p>Một thân cây gỗ thẳng dài <code>L = 3.00 m</code> có tiết diện giảm dần từ gốc tới ngọn (không đồng đều nên trọng tâm <code>G</code> không nằm ở trung điểm và trọng lượng toàn phần <code>P</code> cũng chưa biết) đang nằm ngang trên mặt đất phẳng.</p>
        <p>Để xác định vị trí trọng tâm <code>G</code> trên trục thân gỗ, học sinh móc lực kế thẳng đứng vào đầu <code>A</code> và kéo nhẹ cho đầu <code>A</code> <b>vừa nhấc rời khỏi mặt đất</b> (đầu <code>B</code> vẫn tựa trên đất, thân gỗ hầu như vẫn nằm ngang) thì lực kế chỉ <code>F<sub>A</sub> = 360 N</code>. Lặp lại thí nghiệm bằng cách nâng nhẹ đầu <code>B</code> vừa nhấc khỏi mặt đất (đầu <code>A</code> tựa trên đất) thì lực kế chỉ <code>F<sub>B</sub> = 240 N</code>. Tính khoảng cách <code>AG</code> từ đầu <code>A</code> đến trọng tâm <code>G</code> của thân gỗ (theo đơn vị m).</p>`,
      hints: [
        'Gọi P là trọng lượng chưa biết của thân gỗ và x = AG là khoảng cách từ đầu A đến trọng tâm G (suy ra khoảng cách từ đầu B đến G là BG = L − x = 3.00 − x).',
        'Khi vừa nhấc nhẹ đầu A khỏi đất, toàn bộ phần thân gỗ chỉ còn tựa đất tại đầu B! Chọn B làm trục quay để viết phương trình cân bằng mômen: F_A × L = P × (L − x).',
        'Tương tự, khi vừa nhấc nhẹ đầu B khỏi đất (đầu A làm trục quay): F_B × L = P × x. Cộng hai phương trình lại để tìm ngay P = F_A + F_B rồi rút ra x!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Đây chính là phương pháp thực tế mà các kỹ sư cầu đường và hàng không dùng để cân một chiếc máy bay, ô tô hay dầm cầu quá nặng vượt quá giới hạn của một chiếc cân đơn lẻ! Trực giác vật lí cho ta chốt chặn kiểm tra dấu ngay lập tức: nhấc đầu <code>A</code> tốn lực lớn hơn nhấc đầu <code>B</code> (<code>360 N &gt; 240 N</code>), chứng tỏ đầu <code>A</code> là phần <b>gốc cây to và nặng hơn</b>, do đó trọng tâm <code>G</code> bắt buộc phải nằm <b>gần đầu <code>A</code> hơn đầu <code>B</code></b> (tức <code>AG &lt; 1.50 m</code>)!</p>
        <ol>
          <li><b>Mở khóa 1 (Mô hình hóa trạng thái "vừa nhấc nhẹ khỏi đất"):</b> Thân cây vẫn nằm ngang (các lực thẳng đứng đều vuông góc với thân cây dài <code>L</code>) nhưng chỉ còn duy nhất đầu kia tiếp đất đóng vai trò bản lề trục quay.</li>
          <li><b>Mở khóa 2 (Lập cặp phương trình mômen đối xứng quanh <code>B</code> và quanh <code>A</code>):</b> Lần 1 cho <code>F<sub>A</sub> L = P · BG</code>; lần 2 cho <code>F<sub>B</sub> L = P · AG</code>.</li>
          <li><b>Mở khóa 3 (Khử ẩn trọng lượng <code>P</code> bằng tổng độ dài <code>AG + BG = L</code>):</b> Cộng hai vế thu được định luật bảo toàn lực nâng <code>P = F<sub>A</sub> + F<sub>B</sub> = 600 N</code>, suy ra ngay <code>AG = (F<sub>B</sub> ÷ P) L</code>.</li>
        </ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị SI &amp; Đặt ẩn hình học trên trục thân cây):</b> Tất cả đại lượng đã đồng bộ trong hệ SI chuẩn <code>(m, N)</code>:</p>
        <ul>
          <li>Chiều dài toàn bộ thân gỗ thẳng: <code>AB = L = 3.00 m</code>.</li>
          <li>Gọi <code>P</code> (N) là trọng lượng toàn phần của thân gỗ đặt tại trọng tâm <code>G</code> nằm trên đoạn <code>AB</code>.</li>
          <li>Đặt khoảng cách cần tìm từ đầu <code>A</code> tới trọng tâm <code>G</code> là <code>x = AG</code> (<code>0 &lt; x &lt; L</code>, đơn vị <code>m</code>) ⇒ Khoảng cách từ trọng tâm <code>G</code> tới đầu <code>B</code> là <code>BG = L − x</code>.</li>
          <li>Lực thẳng đứng vừa nhấc đầu <code>A</code> (đầu <code>B</code> tựa đất): <code>F<sub>A</sub> = 360 N</code>; lực thẳng đứng vừa nhấc đầu <code>B</code> (đầu <code>A</code> tựa đất): <code>F<sub>B</sub> = 240 N</code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 1:</b> Đã biểu diễn hai cánh tay đòn <code>AG = x</code> và <code>BG = L − x</code> với hai ẩn độc lập <code>(P, x)</code> ứng với hai phép đo thực nghiệm.</p>
        <p><b>Bước 2 (Thiết lập hệ hai phương trình cân bằng mômen khi thân cây nằm ngang):</b> Vì đầu được nâng chỉ vừa tách nhẹ khỏi mặt đất nên thân cây vẫn nằm ngang, các lực thẳng đứng <code>F<sub>A</sub>, F<sub>B</sub>, P</code> đều vuông góc với trục cây <code>AB</code>:</p>
        <ul>
          <li><b>Thí nghiệm 1 (Nhấc đầu <code>A</code>, chọn điểm tựa <code>B</code> làm trục quay):</b> Phản lực đất tại <code>B</code> đi qua trục quay có mômen bằng <code>0</code>. Cân bằng mômen của <code>F<sub>A</sub></code> và <code>P</code> đối với <code>B</code> cho:</li>
        </ul>
        <div class="math-block">F<sub>A</sub> × L = P × BG = P × (L − x) &nbsp; (1)</div>
        <ul>
          <li><b>Thí nghiệm 2 (Nhấc đầu <code>B</code>, chọn điểm tựa <code>A</code> làm trục quay):</b> Phản lực đất tại <code>A</code> đi qua trục quay có mômen bằng <code>0</code>. Cân bằng mômen của <code>F<sub>B</sub></code> và <code>P</code> đối với <code>A</code> cho:</li>
        </ul>
        <div class="math-block">F<sub>B</sub> × L = P × AG = P × x &nbsp; (2)</div>
        <p>✅ <b>Chốt Bước 2:</b> Thu được hệ hai phương trình đại số <code>F<sub>A</sub> L = P(L − x)</code> và <code>F<sub>B</sub> L = P x</code>.</p>
        <p><b>Bước 3 (Giải hệ phương trình tìm trọng lượng <code>P</code> và khoảng cách <code>AG = x</code>):</b> Cộng từng vế của phương trình <code>(1)</code> và phương trình <code>(2)</code> rồi chia cả hai vế cho <code>L &gt; 0</code>:</p>
        <div class="math-block">(F<sub>A</sub> + F<sub>B</sub>) × L = P × (L − x + x) = P × L ⇒ P = F<sub>A</sub> + F<sub>B</sub> = 360 N + 240 N = 600 N</div>
        <p>Thay giá trị <code>P = 600 N</code>, <code>F<sub>B</sub> = 240 N</code> và <code>L = 3.00 m</code> vào phương trình <code>(2)</code> để tính <code>x = AG</code>:</p>
        <div class="math-block">AG = x = <span class="m-frac"><span class="num">F<sub>B</sub></span><span class="den">P</span></span> × L = <span class="m-frac"><span class="num">240 N</span><span class="den">600 N</span></span> × 3.00 m = 0.40 × 3.00 m = 1.20 m = 1.2 m</div>
        <p>✅ <b>Chốt Bước 3:</b> Trọng lượng thân gỗ là <code>600 N</code> (khối lượng <code>60 kg</code>) và trọng tâm <code>G</code> cách đầu <code>A</code> một khoảng <code>AG = 1.2 m</code>.</p>
        <p><b>Bước 4 (Kiểm chứng chiều bất đối xứng gốc – ngọn &amp; Thử lại vào phương trình 1):</b></p>
        <ul>
          <li><b>Thử lại độc lập vào phương trình (1):</b> Với <code>AG = 1.2 m</code> thì <code>BG = 3.00 − 1.2 = 1.8 m</code>; mômen quanh <code>B</code> là <code>P × BG = 600 × 1.8 = 1080 N·m</code>, đúng bằng <code>F<sub>A</sub> × L = 360 × 3.00 = 1080 N·m</code>!</li>
          <li><b>Kiểm tra trực giác vật lí:</b> <code>AG = 1.2 m &lt; BG = 1.8 m</code> hoàn toàn hợp lý vì đầu <code>A</code> nặng hơn (<code>F<sub>A</sub> = 360 N &gt; F<sub>B</sub> = 240 N</code>).</li>
        </ul>
        <p>✅ <b>Chốt Bước 4:</b> Thử lại chéo và kiểm tra bất đẳng thức gốc – ngọn khớp 100%; kết luận <code>AG = 1.2 m</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Tương đương bài toán cây gỗ đặt nằm ngang trên hai bàn cân tại <code>A</code> và <code>B</code>):</b> Nhận xét rằng khi nâng nhẹ đầu <code>A</code> bằng lực <code>F<sub>A</sub> = 360 N</code>, đất tại <code>B</code> phải đỡ phần còn lại bằng phản lực <code>N<sub>B</sub> = P − F<sub>A</sub></code>; mà lực này chính bằng <code>F<sub>B</sub> = 240 N</code> ở lần đo thứ hai! Như vậy nếu kê đồng thời hai chiếc cân dưới hai đầu <code>A</code> và <code>B</code>, hai cân sẽ chỉ đúng <code>N<sub>A</sub> = 360 N</code> và <code>N<sub>B</sub> = 240 N</code> để cùng cân bằng với trọng lực <code>P</code> đặt tại <code>G</code>.</p>
        <p><b>Bước 2 (Áp dụng quy tắc chia trong của hai lực song song cùng chiều):</b> Điểm đặt hợp lực <code>G</code> của hai lực song song cùng chiều <code>(360 N tại A; 240 N tại B)</code> chia trong đoạn <code>AB</code> theo tỉ lệ nghịch với độ lớn hai lực:</p>
        <div class="math-block"><span class="m-frac"><span class="num">AG</span><span class="den">BG</span></span> = <span class="m-frac"><span class="num">F<sub>B</sub></span><span class="den">F<sub>A</sub></span></span> = <span class="m-frac"><span class="num">240</span><span class="den">360</span></span> = <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> ⇒ AG = <span class="m-frac"><span class="num">2</span><span class="den">2 + 3</span></span> × 3.00 m = 1.2 m</div>
        <p><b>Bước 3 (Đối chiếu Cách 1 &amp; Mẹo chống nhầm đầu):</b> Quy tắc tỉ lệ nghịch <code>AG ÷ BG = F<sub>B</sub> ÷ F<sub>A</sub> = 2 ÷ 3</code> ở Cách 2 cho kết quả trong 10 giây và nhắc nhở trực quan: <i>đầu nào tốn lực nâng lớn hơn thì trọng tâm nằm gần đầu đó hơn</i>!</p>`,
      finalAnswerHtml: 'Khoảng cách từ đầu <code>A</code> tới trọng tâm <code>G</code> của thân cây gỗ là <code>AG = 1.2 m</code> (và trọng lượng cây là <code>600 N</code>).',
      answerCalcHtml: '<code>P = F<sub>A</sub> + F<sub>B</sub> = 360 + 240 = 600 N</code>; mômen quanh <code>A</code>: <code>F<sub>B</sub> L = P · AG ⇒ AG = (240 ÷ 600) × 3.00 = 1.2 m</code>.',
      answerVerifyHtml: 'Kiểm tra tỉ số đòn bẩy quanh trọng tâm <code>G</code>: <code>F<sub>A</sub> × AG = 360 × 1.2 = 432 N·m</code> và <code>F<sub>B</sub> × BG = 240 × (3.0 − 1.2) = 240 × 1.8 = 432 N·m</code> (bằng nhau tuyệt đối!).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Ghép nhầm F_A với AG (tỉ lệ thuận thay vì tỉ lệ nghịch)</div>
        <ul>
          <li><b>Bẫy 1 (Ghép nhầm <code>AG = [F<sub>A</sub> ÷ (F<sub>A</sub> + F<sub>B</sub>)] × L</code>):</b> Quên rằng khi nhấc đầu <code>A</code> thì trục quay nằm ở <code>B</code> (cánh tay đòn là <code>BG</code> chứ không phải <code>AG</code>!), tính <code>(360 ÷ 600) × 3.00</code> dẫn tới đáp số sai <code>1.8 m</code> (đó là đoạn <code>BG</code>!).</li>
          <li><b>Bẫy 2 (Lấy trọng lượng cây gỗ bằng trung bình cộng <code>(360 + 240) ÷ 2 = 300 N</code>):</b> Tưởng nhầm mỗi lần nâng cả cây rồi lấy trung bình, tính <code>AG = (240 ÷ 300) × 3.00</code> ra đáp số sai <code>2.4 m</code>!</li>
          <li><b>Bẫy 3 (Lập tỉ số <code>AG = (F<sub>B</sub> ÷ F<sub>A</sub>) × L</code> quên cộng tổng số phần <code>2 + 3 = 5</code>):</b> Lấy thẳng <code>(240 ÷ 360) × 3.00</code> ra đáp số sai <code>2.0 m</code>.</li>
        </ul>`
    }
  };

  var TOPIC_210 = {
    id: 210,
    grade: 2,
    domain: 'opt',
    curriculumRank: 10,
    traditions: ['vn', 'ru_eu', 'asia'],
    topic: 'Chuyên đề 10: Hệ Hai Gương Phẳng Hợp Góc, Gương Quay, Vận Tốc Ảnh Động & Đường Đi Ngắn Nhất Fermat',
    shortTitle: 'Hệ Hai Gương Phẳng Hợp Góc, Gương Quay, Ảnh Động & Tia Fermat',
    title: 'Độ Dịch Chuyển Vệt Tia Laser Trên Màn Khi Quay Gương Phẳng (Đòn Bẩy Quang Học)',
    exam: 'Tuyển sinh vào 10 Chuyên Lý Амsterdam – KHTN, SJPO & Kvant Optics',
    stars: 4,
    vizId: 'phys_210_mirror_rot',
    vizTitle: 'Phòng Thí Nghiệm Quang Hình Học Gương Phẳng: Gương Quay 2φ, Ảnh Động & Kính Vạn Hoa',
    vizGuideHtml: 'Quay gương phẳng góc <code>φ</code> quanh trục <code>O</code> hoặc thay đổi góc nhị diện <code>α</code> giữa hai gương để quan sát tia phản xạ quay gấp đôi góc <code>2φ</code> và vòng tròn quỹ tích ảnh ảo.',
    answerUnit: 'cm',
    answerTolerance: { value: 120, relTol: 0.005, absTol: 0.5 },
    answerPlaceholder: 'Nhập độ dịch chuyển x của vệt sáng trên màn (cm)...',
    acceptedAnswers: ['120', '120.0', '120,0'],
    statementHtml: `<p>Một chùm tia laser hẹp cố định chiếu vuông góc tới tâm <code>O</code> của một gương phẳng nhỏ. Ban đầu tia phản xạ đi ngược trở lại dọc theo tia tới và tạo ra một điểm sáng tại đúng vị trí <code>A</code> trên một màn quan sát phẳng đặt song song với mặt gương ban đầu, cách gương một khoảng <code>D = OA = 120 cm</code> (chùm laser đi qua một lỗ nhỏ sát điểm <code>A</code> trên màn).</p>
      <p>Giữ nguyên chùm tia laser tới và màn quan sát cố định, người ta quay gương phẳng quanh trục đi qua <code>O</code> (vuông góc với mặt phẳng chứa tia tới và pháp tuyến) một góc <code>φ = 22.5°</code>. Tính độ dịch chuyển <code>x</code> của vệt sáng laser trên màn kể từ điểm <code>A</code> ban đầu (theo đơn vị cm).</p>`,
    hints: [
      'Khi giữ cố định tia tới và quay gương phẳng một góc φ quanh điểm tới O, pháp tuyến của gương cũng quay góc φ, dẫn tới tia phản xạ quay đi một góc gấp đôi θ = 2φ!',
      'Với φ = 22.5°, tia phản xạ mới OB hợp với tia phản xạ cũ OA một góc ∠AOB = 2 × 22.5° = 45°.',
      'Vì OA vuông góc với màn phẳng tại A (OA = D = 120 cm), tam giác OAB vuông tại A có góc nhọn 45°: dùng x = AB = D × tan(2φ).'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Đây chính là nguyên lý <b>"Đòn bẩy quang học" (Optical Lever)</b> do Gauss và Poggendorff phát minh — kỹ thuật đã giúp Cavendish cân Trái Đất bằng cân xoắn và hiện vẫn dùng trong kính hiển vi lực nguyên tử (AFM)! Một cánh tay đòn bằng ánh sáng không có khối lượng, không chịu ma sát, dài <code>D = 120 cm</code> và tuyệt vời hơn cả là <b>nhân đôi góc quay</b>: gương chỉ nhúc nhích góc <code>φ</code> nhưng tia phản xạ quét góc <code>2φ</code> (vì góc tới tăng thêm <code>φ</code> kéo theo góc phản xạ cũng tăng thêm <code>φ</code> về phía bên kia pháp tuyến mới!).</p>
      <ol>
        <li><b>Mở khóa 1 (Định lý nhân đôi góc quay của gương phẳng):</b> Tia tới cố định + gương quay góc <code>φ</code> ⇒ pháp tuyến quay góc <code>φ</code> ⇒ tia phản xạ quay cùng chiều một góc <code>θ = 2φ = 45°</code>.</li>
        <li><b>Mở khóa 2 (Thiết lập tam giác vuông đo đạc giữa gương và màn phẳng):</b> Đoạn <code>OA = D = 120 cm</code> là đường vuông góc hạ từ tâm gương <code>O</code> xuống màn phẳng, còn vệt sáng mới <code>B</code> nằm trên màn nên <code>△OAB</code> vuông tại <code>A</code>.</li>
        <li><b>Mở khóa 3 (Giải tam giác vuông cân đặc biệt <code>45°</code>):</b> <code>x = AB = OA · tan 45° = D</code>.</li>
      </ol>`,
    solutions: [
      {
        tab: 'Cách 1: Định lý Gương quay góc 2φ ★',
        title: 'Chứng minh định lý tia phản xạ quay góc 2φ và giải tam giác vuông đòn bẩy quang học OAB',
        bodyHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị &amp; Xác lập hình học ban đầu):</b> Khoảng cách từ gương đến màn đã cho theo <code>cm</code> trùng với đơn vị đáp số yêu cầu:</p>
          <ul>
            <li>Khoảng cách vuông góc từ điểm tới <code>O</code> trên gương đến điểm sáng ban đầu <code>A</code> trên màn phẳng: <code>OA = D = 120 cm</code>, với <code>OA ⊥ màn</code> tại <code>A</code>.</li>
            <li>Ban đầu mặt gương song song với màn nên tia tới <code>AO</code> vuông góc với mặt gương: góc tới ban đầu <code>i₀ = 0°</code>, góc phản xạ ban đầu <code>i'₀ = 0°</code>, tia phản xạ đầu tiên đi theo hướng <code>OA</code>.</li>
            <li>Góc quay của gương phẳng quanh trục qua <code>O</code> (vuông góc mặt phẳng hình vẽ): <code>φ = 22.5°</code>. Gọi <code>B</code> là vị trí vệt sáng mới trên màn; độ dịch chuyển cần tìm là <code>x = AB</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã xác định tam giác quang học <code>△OAB</code> vuông tại <code>A</code> với cạnh góc vuông cố định <code>OA = D = 120 cm</code>.</p>
          <p><b>Bước 2 (Chứng minh tổng quát Định lý Gương quay &amp; Tính góc lệch tia phản xạ <code>θ</code>):</b> Xét trong mặt phẳng tới bất kỳ: nếu tia tới hợp với pháp tuyến cũ góc <code>i</code> thì góc giữa tia tới và tia phản xạ là <code>2i</code>. Khi giữ tia tới cố định và quay gương góc <code>φ</code>, pháp tuyến gắn chặt với gương cũng quay đi góc <code>φ</code> làm góc tới đổi thành <code>i ± φ</code>; theo định luật phản xạ ánh sáng (<code>i' = i</code>), góc giữa tia tới và tia phản xạ mới trở thành <code>2(i ± φ) = 2i ± 2φ</code>. Vậy độ biến thiên góc của tia phản xạ luôn gấp đôi góc quay của gương:</p>
          <div class="math-block">θ = ∠AOB = 2φ</div>
          <p>Áp dụng cho tam giác <code>△OAB</code> vuông tại <code>A</code> (vì <code>OA</code> vuông góc với mặt màn chứa đoạn <code>AB</code>):</p>
          <div class="math-block">tan θ = <span class="m-frac"><span class="num">AB</span><span class="den">OA</span></span> ⇒ x = AB = D × tan(2φ)</div>
          <p>✅ <b>Chốt Bước 2:</b> Chứng minh chặt chẽ định lý đòn bẩy quang học <code>θ = 2φ</code> và công thức độ lệch vệt sáng trên màn phẳng <code>x = D tan(2φ)</code>.</p>
          <p><b>Bước 3 (Thay số cụ thể &amp; Tính độ dịch chuyển <code>x</code>):</b> Thay <code>φ = 22.5°</code> và <code>D = 120 cm</code> vào biểu thức vừa lập:</p>
          <div class="math-block">θ = 2 × 22.5° = 45.0° ⇒ tan θ = tan 45° = 1</div>
          <div class="math-block">x = 120 cm × 1 = 120 cm</div>
          <p>✅ <b>Chốt Bước 3:</b> Vệt sáng laser trên màn dịch chuyển khỏi vị trí <code>A</code> ban đầu một đoạn <code>x = 120 cm</code>.</p>
          <p><b>Bước 4 (Kiểm tra giới hạn góc quay <code>φ → 45°</code> &amp; Thứ nguyên):</b></p>
          <ul>
            <li><b>Kiểm tra giới hạn vật lí cực hạn:</b> Nếu tiếp tục quay gương tới góc <code>φ = 45°</code> thì tia phản xạ quay góc <code>2φ = 90°</code> — lúc đó tia phản xạ đi song song với mặt màn (<code>tan 90° → ∞</code>) và không bao giờ cắt màn nữa! Với <code>φ = 22.5° &lt; 45°</code>, tia phản xạ hợp với màn góc <code>45°</code> cắt màn hữu hạn tại <code>x = 120 cm</code> hoàn toàn hợp lý.</li>
            <li><b>Kiểm tra thứ nguyên:</b> <code>[x] = [cm] × [1] = [cm]</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Kiểm chứng giới hạn song song màn ở <code>φ = 45°</code> và thứ nguyên khẳng định đáp số <code>120 cm</code> chuẩn xác 100%.</p>`
      },
      {
        tab: 'Cách 2: Dựng trực tiếp Pháp tuyến mới ON′',
        title: 'Truy vết trực tiếp góc tới mới i₁ = 22.5° và góc phản xạ i′₁ = 22.5° không cần thuộc sẵn công thức 2φ',
        bodyHtml: `<p><b>Bước 1 (Dựng pháp tuyến ban đầu <code>ON</code> và pháp tuyến mới <code>ON'</code> sau khi gương quay):</b> Ban đầu mặt gương đặt vuông góc với tia tới <code>AO</code> tại <code>O</code>, nên pháp tuyến ban đầu <code>ON</code> của gương nằm trùng khít trên tia <code>OA</code> hướng từ gương về phía điểm <code>A</code> trên màn. Khi quay tấm gương quanh <code>O</code> một góc <code>22.5°</code> (giả sử theo chiều kim đồng hồ), đường pháp tuyến luôn vuông góc với mặt gương nên pháp tuyến mới <code>ON'</code> cũng quay theo chiều kim đồng hồ khỏi <code>OA</code> đúng một góc:</p>
          <div class="math-block">∠AON' = 22.5°</div>
          <p>✅ <b>Chốt Bước 1:</b> Xác định trực tiếp vị trí pháp tuyến mới <code>ON'</code> hợp với tia tới cố định <code>AO</code> góc <code>22.5°</code>.</p>
          <p><b>Bước 2 (Áp dụng Định luật Phản xạ Ánh sáng tại mặt gương mới):</b> Theo định luật phản xạ ánh sáng:</p>
          <ul>
            <li>Góc tới mới là góc hợp bởi tia tới <code>AO</code> và pháp tuyến mới <code>ON'</code>: <code>i₁ = ∠AON' = 22.5°</code>.</li>
            <li>Tia phản xạ mới <code>OB</code> nằm trong cùng mặt phẳng tới, ở <b>phía bên kia pháp tuyến <code>ON'</code></b> so với tia tới <code>AO</code>, và có góc phản xạ bằng góc tới: <code>i'₁ = ∠N'OB = i₁ = 22.5°</code>.</li>
          </ul>
          <p>Vì tia <code>ON'</code> nằm giữa hai tia <code>OA</code> và <code>OB</code>, góc hợp bởi đoạn vuông góc <code>OA</code> và tia phản xạ <code>OB</code> bằng tổng hai góc kề nhau:</p>
          <div class="math-block">∠AOB = ∠AON' + ∠N'OB = 22.5° + 22.5° = 45°</div>
          <p>✅ <b>Chốt Bước 2:</b> Cộng trực tiếp hai góc hai bên pháp tuyến <code>ON'</code> thu được <code>∠AOB = 45°</code> mà không lo nhầm quy tắc nhân đôi hay chia đôi.</p>
          <p><b>Bước 3 (Chứng minh tam giác vuông cân <code>△OAB</code> trên màn quan sát):</b> Xét tam giác <code>△OAB</code> tạo bởi tâm gương <code>O</code>, điểm sáng cũ <code>A</code> và điểm sáng mới <code>B</code> trên màn:</p>
          <ul>
            <li>Màn phẳng vuông góc với tia ban đầu <code>OA</code> nên <code>∠OAB = 90°</code>.</li>
            <li>Góc ở đỉnh gương <code>∠AOB = 45°</code> ⇒ Góc nhọn còn lại tại <code>B</code> là <code>∠OBA = 90° − 45° = 45° = ∠AOB</code>.</li>
          </ul>
          <p>Tam giác <code>△OAB</code> vừa vuông tại <code>A</code> vừa có hai góc đáy bằng <code>45°</code> nên là <b>tam giác vuông cân tại <code>A</code></b>:</p>
          <div class="math-block">x = AB = OA = 120 cm</div>
          <p>✅ <b>Chốt Bước 3:</b> Tính chất tam giác vuông cân tại <code>A</code> cho ngay <code>x = AB = 120 cm</code> không cần dùng bảng lượng giác.</p>
          <p><b>Bước 4 (Kiểm chứng độ dài đường truyền tia phản xạ tới màn):</b> Lúc này quãng đường ánh sáng đi từ gương <code>O</code> tới điểm <code>B</code> trên màn đã tăng từ <code>120 cm</code> lên cạnh huyền <code>OB = 120√2 ≈ 169.7 cm</code> (thỏa mãn <code>OB² = OA² + AB² = 120² + 120²</code>), hoàn toàn nhất quán hình học Euclid.</p>
          <p>✅ <b>Chốt Bước 4:</b> Phép dựng pháp tuyến trực tiếp đơn giản, minh bạch và khẳng định chắc chắn <code>x = 120 cm</code>.</p>`
      },
      {
        tab: 'Cách 3: Quỹ tích Ảnh ảo A′ trên Đường tròn tâm O',
        title: 'Xem điểm lỗ nguồn A là vật sáng và dựng quỹ tích ảnh ảo A′ trượt trên đường tròn bán kính D',
        bodyHtml: `<p><b>Bước 1 (Đặt bài toán dưới góc nhìn Ảnh ảo đối xứng qua mặt phẳng gương):</b> Coi lỗ nhỏ tại <code>A</code> trên màn (nơi tia laser chiếu thẳng góc tới <code>O</code>) là một điểm vật sáng cố định cách trục quay <code>O</code> của gương khoảng <code>OA = D = 120 cm</code>. Theo tính chất ảnh tạo bởi gương phẳng, với mọi hướng nghiêng của mặt gương đi qua <code>O</code>, ảnh ảo <code>A'</code> của <code>A</code> luôn đối xứng với <code>A</code> qua mặt phẳng gương và mọi tia phản xạ từ gương đều có <b>đường kéo dài đi qua ảnh ảo <code>A'</code></b>!</p>
          <p>✅ <b>Chốt Bước 1:</b> Tia phản xạ <code>OB</code> thực chất chính là tia kéo dài của đường thẳng nối từ ảnh ảo <code>A'</code> xuyên qua tâm gương <code>O</code> tới màn (<code>A' – O – B</code> thẳng hàng!).</p>
          <p><b>Bước 2 (Xác định quỹ tích hình tròn của ảnh ảo <code>A'</code> khi gương quay quanh <code>O</code>):</b> Vì mặt gương luôn đi qua trục quay <code>O</code> nên mặt gương là đường trung trực của đoạn <code>AA'</code>, suy ra khoảng cách từ <code>O</code> tới ảnh ảo <code>A'</code> là một đại lượng bất biến không đổi:</p>
          <div class="math-block">OA' = OA = D = 120 cm = hằng số</div>
          <p>Nghĩa là khi gương quay quanh <code>O</code>, ảnh ảo <code>A'</code> chuyển động trên <b>đường tròn tâm <code>O</code> bán kính <code>D = 120 cm</code></b>! Ở vị trí mới sau khi gương nghiêng góc <code>φ = 22.5°</code> khỏi phương vuông góc với <code>OA</code>, mặt gương hợp với đoạn <code>OA</code> một góc bằng <code>90° − φ = 90° − 22.5° = 67.5°</code>. Do đối xứng gương, đoạn <code>OA'</code> cũng hợp với mặt gương góc <code>67.5°</code> ở phía sau gương, tức là góc mở tù <code>∠AOA' = 2 × 67.5° = 135°</code>.</p>
          <p>✅ <b>Chốt Bước 2:</b> Định vị được ảnh ảo <code>A'</code> trên đường tròn bán kính <code>120 cm</code> tại góc <code>∠AOA' = 135°</code>.</p>
          <p><b>Bước 3 (Kéo dài tia <code>A'O</code> cắt màn tại <code>B</code> bằng góc kề bù):</b> Vì ba điểm <code>A' – O – B</code> thẳng hàng (tia phản xạ <code>OB</code> là tia đối của tia <code>OA'</code>), hai góc <code>∠AOA'</code> và <code>∠AOB</code> là hai góc kề bù có tổng bằng <code>180°</code>:</p>
          <div class="math-block">∠AOB = 180° − ∠AOA' = 180° − 135° = 45°</div>
          <p>Từ tam giác vuông <code>△OAB</code> vuông tại <code>A</code> với <code>OA = 120 cm</code> và <code>∠AOB = 45°</code>, ta thu được ngay:</p>
          <div class="math-block">x = AB = OA × tan 45° = 120 cm × 1 = 120 cm</div>
          <p>✅ <b>Chốt Bước 3:</b> Phương pháp quỹ tích ảnh ảo cho kết quả trùng khít <code>x = 120 cm</code>.</p>
          <p><b>Bước 4 (Giá trị mở rộng của phương pháp Quỹ tích Ảnh ảo):</b> Trong các đề thi Olympic nâng cao khi tia laser <b>không chiếu tới trục quay <code>O</code></b> mà chiếu tới một điểm lệch khỏi trục quay, Cách 1 và Cách 2 dễ làm học sinh lúng túng về điểm gốc của tia phản xạ, trong khi Cách 3 (quỹ tích ảnh <code>A'</code> luôn quay tròn quanh trục bản lề <code>O</code> một góc <code>2φ</code>!) giải quyết gọn gàng mọi vị trí tia tới bất kỳ!</p>
          <p>✅ <b>Chốt Bước 4:</b> Cả ba cách tiếp cận quang hình học đều hội tụ chặt chẽ tại đáp số <code>120 cm</code>.</p>`
      }
    ],
    finalAnswerHtml: 'Vệt sáng laser trên màn dịch chuyển khỏi điểm <code>A</code> một đoạn <code>x = 120 cm</code>.',
    answerCalcHtml: 'Gương quay <code>φ = 22.5°</code> ⇒ tia phản xạ quay <code>2φ = 45°</code> ⇒ trong tam giác vuông <code>△OAB</code>: <code>x = D tan 45° = 120 × 1 = 120 cm</code>.',
    answerVerifyHtml: `Thử lại bằng định luật phản xạ: tại vị trí mới pháp tuyến nghiêng <code>22.5°</code> so với <code>OA</code> nên góc tới <code>i = 22.5°</code>; vệt sáng tại <code>B</code> cách <code>A</code> đoạn <code>120 cm</code> tạo góc <code>arctan(120 ÷ 120) = 45°</code> so với <code>OA</code>, tức lệch khỏi pháp tuyến đúng <code>45° − 22.5° = 22.5° = i'</code> (khớp 100%).`,
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
      <ul>
        <li><b>Bẫy 1 (Quên nhân đôi góc quay <code>2φ</code>, tưởng tia phản xạ cũng chỉ quay <code>22.5°</code>):</b> Tính sai <code>x = 120 × tan 22.5° = 120 × (√2 − 1)</code>, dẫn tới đáp số sai <code>49.7 cm</code>!</li>
        <li><b>Bẫy 2 (Áp dụng nhầm công thức cung tròn <code>s = D × 2φ</code> thay vì cạnh màn phẳng <code>D × tan 2φ</code>):</b> Nhầm màn quan sát phẳng với màn cong hình trụ tâm <code>O</code>, lấy <code>120 × (π ÷ 4)</code> ra đáp số sai <code>94.25 cm</code>!</li>
        <li><b>Bẫy 3 (Dùng hàm <code>sin 45°</code> thay vì <code>tan 45°</code>):</b> Nhầm cạnh cố định <code>D = 120 cm</code> là cạnh huyền <code>OB</code> thay vì cạnh góc vuông <code>OA</code>, tính <code>120 × sin 45°</code> dẫn tới đáp số sai <code>84.85 cm</code>.</li>
      </ul>`,
    mindsetHtml: `<p><b>Tư duy cốt lõi:</b> Mọi phép phản xạ qua gương phẳng đều bảo toàn khoảng cách tới trục bản lề của gương và <b>nhân đôi tốc độ góc quay</b> (<code>ω<sub>tia px</sub> = 2 ω<sub>gương</sub></code>) — đây là nền tảng của cả máy quét mã vạch laser lẫn cảm biến LIDAR ô tô tự hành.</p>`,
    exam2: {
      title: 'Tốc Độ Của Ảnh Qua Gương Phẳng Đối Với Đất Khi Cả Người Lẫn Gương Đều Chuyển Động',
      exam: 'Tuyển sinh vào 10 Chuyên Lý ĐHSP, PTNK & Olympic Vật Lí Trẻ',
      twistSummary: 'Phá vỡ thói quen "gương đứng yên (v_ảnh = v_vật)" bằng chuyển động đồng thời ngược chiều của cả người và gương, kiểm tra điều kiện trung điểm tọa độ tức thời.',
      answerUnit: 'm/s',
      answerTolerance: { value: 2.5, relTol: 0.005, absTol: 0.02 },
      answerPlaceholder: 'Nhập tốc độ của ảnh đối với mặt đất (m/s)...',
      acceptedAnswers: ['2.5', '2,5', '2.50', '2,50'],
      statementHtml: `<p>Trên mặt sàn nằm ngang, một người đi bộ thẳng đều theo phương vuông góc với mặt một tấm gương phẳng lớn thẳng đứng để tiến lại gần gương với tốc độ <code>v₁ = 1.5 m/s</code> đối với mặt đất.</p>
        <p>Đồng thời, tấm gương phẳng đó cũng được đặt trên một xe đẩy chuyển động tịnh tiến thẳng đều (giữ mặt gương luôn thẳng đứng song song ban đầu) tiến lại gần người đó với tốc độ <code>v₂ = 0.5 m/s</code> đối với mặt đất. Tính tốc độ của ảnh người đó qua gương đối với mặt đất (theo đơn vị m/s).</p>`,
      hints: [
        'Chọn trục tọa độ Ox nằm ngang vuông góc với mặt gương, gắn cố định với mặt đất, chiều dương là chiều người đi tới gương (vận tốc đại số của người là +1.5 m/s, còn của gương đi ngược lại là −0.5 m/s).',
        'Tại mọi thời điểm t, mặt gương x_G(t) luôn là TRUNG ĐIỂM của đoạn thẳng nối vật x_ng(t) và ảnh x_ảnh(t): x_G = (x_ng + x_ảnh) ÷ 2 ⇒ x_ảnh = 2 x_G − x_ng!',
        'Lấy độ biến thiên tọa độ chia cho thời gian Δt để suy ra hệ thức vận tốc đại số v_ảnh = 2 v_G − v_ng (chú ý giữ đúng dấu âm/dương của v_G và v_ng!).'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Sai lầm kinh điển nhất của học sinh là chỉ nhớ máy móc "ảnh tiến lại gần gương nhanh bằng vật nên đáp số là <code>1.5 + 0.5 = 2.0 m/s</code>"! Hãy cẩn thận: <code>2.0 m/s</code> chỉ là tốc độ của ảnh <b>đối với gương</b>, còn đề hỏi tốc độ của ảnh <b>đối với mặt đất</b>! Bản thân chiếc gương còn đang lao thêm <code>0.5 m/s</code> về phía người, kéo theo ảnh lao nhanh gấp đôi phần dịch chuyển của gương (gương lùi/tiến <code>1 m</code> đã tự làm ảnh dịch <code>2 m</code> rồi!), nên hai hiệu ứng cộng hưởng đẩy tốc độ ảnh đối với đất lên tới <code>1.5 + 2 × 0.5 = 2.5 m/s</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Thiết lập trục tọa độ gắn với Mặt Đất <code>Ox</code> và quy ước dấu đại số):</b> Cho người đi theo chiều dương <code>v<sub>ng</sub> = +1.5 m/s</code>, gương đi ngược chiều tiến lại gần người nên có vận tốc đại số <code>v<sub>G</sub> = −0.5 m/s</code>.</li>
          <li><b>Mở khóa 2 (Bất biến đối xứng gương phẳng ở dạng tọa độ trung điểm):</b> <code>x<sub>G</sub>(t) = [x<sub>ng</sub>(t) + x<sub>ảnh</sub>(t)] ÷ 2 ⇔ x<sub>ảnh</sub>(t) = 2 x<sub>G</sub>(t) − x<sub>ng</sub>(t)</code>.</li>
          <li><b>Mở khóa 3 (Chuyển sang phương trình vận tốc đại số &amp; Lấy độ lớn tốc độ):</b> <code>v<sub>ảnh</sub> = 2 v<sub>G</sub> − v<sub>ng</sub></code> đảm bảo không bao giờ nhầm dấu trong mọi trường hợp cùng chiều hay ngược chiều.</li>
        </ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị SI &amp; Chọn hệ quy chiếu mặt đất):</b> Tất cả tốc độ đều cho theo đơn vị chuẩn SI <code>m/s</code>. Chọn trục tọa độ <code>Ox</code> nằm ngang gắn cố định với mặt đất, vuông góc với mặt gương, chiều dương hướng từ vị trí người về phía tấm gương:</p>
        <ul>
          <li>Người tiến lại gần gương theo chiều dương <code>+Ox</code> nên vận tốc đại số đối với đất là: <code>v<sub>ng</sub> = +v₁ = +1.5 m/s</code>.</li>
          <li>Tấm gương được đẩy tiến lại gần người (ngược chiều dương <code>Ox</code>) nên vận tốc đại số của gương đối với đất là: <code>v<sub>G</sub> = −v₂ = −0.5 m/s</code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 1:</b> Đã mã hóa chính xác chiều chuyển động ngược nhau thành dấu đại số <code>v<sub>ng</sub> = +1.5 m/s</code> và <code>v<sub>G</sub> = −0.5 m/s</code> trên trục <code>Ox</code> gắn với đất.</p>
        <p><b>Bước 2 (Thiết lập phương trình liên kết tọa độ Vật – Gương – Ảnh tại thời điểm <code>t</code> bất kỳ):</b> Tại mọi thời điểm <code>t</code>, ảnh ảo của người qua gương phẳng luôn đối xứng với người qua mặt gương; nói cách khác, tọa độ mặt gương <code>x<sub>G</sub>(t)</code> luôn là trung bình cộng (trung điểm) của tọa độ người <code>x<sub>ng</sub>(t)</code> và tọa độ ảnh <code>x<sub>ảnh</sub>(t)</code>:</p>
        <div class="math-block">x<sub>G</sub>(t) = <span class="m-frac"><span class="num">x<sub>ng</sub>(t) + x<sub>ảnh</sub>(t)</span><span class="den">2</span></span> ⇔ x<sub>ảnh</sub>(t) = 2 x<sub>G</sub>(t) − x<sub>ng</sub>(t)</div>
        <p>Xét trong một khoảng thời gian bất kỳ <code>Δt &gt; 0</code>, lấy độ dịch chuyển <code>Δx = x(t + Δt) − x(t)</code> của hai vế rồi chia cho <code>Δt</code>, ta thu được định lý vận tốc đại số tổng quát của gương phẳng chuyển động:</p>
        <div class="math-block"><span class="m-frac"><span class="num">Δx<sub>ảnh</sub></span><span class="den">Δt</span></span> = 2 <span class="m-frac"><span class="num">Δx<sub>G</sub></span><span class="den">Δt</span></span> − <span class="m-frac"><span class="num">Δx<sub>ng</sub></span><span class="den">Δt</span></span> ⇔ v<sub>ảnh</sub> = 2 v<sub>G</sub> − v<sub>ng</sub></div>
        <p>✅ <b>Chốt Bước 2:</b> Chứng minh xong hệ thức vận tốc đại số vạn năng <code>v<sub>ảnh</sub> = 2 v<sub>G</sub> − v<sub>ng</sub></code> đối với mặt đất.</p>
        <p><b>Bước 3 (Thay giá trị đại số có dấu &amp; Xác định tốc độ của ảnh):</b> Thay <code>v<sub>G</sub> = −0.5 m/s</code> và <code>v<sub>ng</sub> = +1.5 m/s</code> vào công thức:</p>
        <div class="math-block">v<sub>ảnh</sub> = 2 × (−0.5 m/s) − (+1.5 m/s) = −1.0 m/s − 1.5 m/s = −2.5 m/s</div>
        <p>Dấu trừ (<code>−</code>) cho biết ảnh chuyển động theo chiều âm của trục <code>Ox</code> (tức là lao ngược chiều lại phía người). Tốc độ (độ lớn vận tốc) của ảnh đối với mặt đất là:</p>
        <div class="math-block">|v<sub>ảnh</sub>| = 2.5 m/s</div>
        <p>✅ <b>Chốt Bước 3:</b> Tốc độ của ảnh người đó đối với mặt đất là <code>2.5 m/s</code>.</p>
        <p><b>Bước 4 (Thử lại bằng dịch chuyển tọa độ cụ thể sau <code>1 giây</code> &amp; Kiểm tra thứ nguyên):</b></p>
        <ul>
          <li><b>Thử nghiệm số cụ thể dễ nhìn nhất:</b> Giả sử lúc <code>t = 0</code> người ở <code>x<sub>ng</sub>(0) = 0 m</code>, gương ở <code>x<sub>G</sub>(0) = 10.0 m</code> ⇒ ảnh ban đầu ở <code>x<sub>ảnh</sub>(0) = 20.0 m</code>. Sau <code>Δt = 1.0 s</code>, người tiến lên <code>x<sub>ng</sub>(1) = 1.5 m</code>, gương lùi về <code>x<sub>G</sub>(1) = 10.0 − 0.5 = 9.5 m</code> (khoảng cách người – gương còn <code>9.5 − 1.5 = 8.0 m</code>) ⇒ ảnh mới nằm sau gương <code>8.0 m</code> tại <code>x<sub>ảnh</sub>(1) = 9.5 + 8.0 = 17.5 m</code>! Trong <code>1.0 s</code> ảnh đã đi từ <code>20.0 m</code> về <code>17.5 m</code>, tức quãng đường <code>2.5 m</code> với tốc độ <code>2.5 m/s</code>!</li>
          <li><b>Kiểm tra thứ nguyên:</b> <code>[v<sub>ảnh</sub>] = [m/s]</code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 4:</b> Phép thử tọa độ sau <code>1 giây</code> (<code>20.0 m → 17.5 m</code>) kiểm chứng hoàn hảo đáp số <code>2.5 m/s</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Chuyển sang Hệ quy chiếu gắn chặt với Tấm gương):</b> Trong hệ quy chiếu gắn với gương (coi gương đứng yên), người và gương chuyển động ngược chiều tiến vào nhau nên vận tốc tương đối của người đối với gương là <code>u<sub>ng/G</sub> = v<sub>ng</sub> − v<sub>G</sub> = 1.5 − (−0.5) = +2.0 m/s</code>. Vì trong hệ này gương đứng yên, ảnh phải tiến về gương theo chiều ngược lại với đúng độ lớn đó: <code>u<sub>ảnh/G</sub> = −u<sub>ng/G</sub> = −2.0 m/s</code>.</p>
        <p><b>Bước 2 (Áp dụng công thức cộng vận tốc Galileo để chuyển từ Gương về Mặt đất):</b> Vận tốc của ảnh đối với đất bằng tổng đại số vận tốc của ảnh đối với gương cộng với vận tốc kéo theo của gương đối với đất:</p>
        <div class="math-block">v<sub>ảnh/Đ</sub> = u<sub>ảnh/G</sub> + v<sub>G/Đ</sub> = (−2.0 m/s) + (−0.5 m/s) = −2.5 m/s ⇒ |v<sub>ảnh/Đ</sub>| = 2.5 m/s</div>
        <p><b>Bước 3 (Đối chiếu Cách 1 &amp; Cảnh báo phân biệt hai câu hỏi khác nhau):</b> Cách 2 tách bạch cực kỳ sáng sủa hai con số: ảnh tiến về gương với tốc độ <code>2.0 m/s</code>, tiến về đất với tốc độ <code>2.5 m/s</code>, và tiến lại gần chính người đó với tốc độ <code>2.5 + 1.5 = 4.0 m/s</code>!</p>`,
      finalAnswerHtml: 'Tốc độ của ảnh người đó qua gương đối với mặt đất là <code>2.5 m/s</code> (chuyển động hướng về phía người).',
      answerCalcHtml: 'Trục <code>Ox</code> theo chiều người đi: <code>v<sub>ng</sub> = +1.5 m/s, v<sub>G</sub> = −0.5 m/s</code> ⇒ <code>v<sub>ảnh</sub> = 2 v<sub>G</sub> − v<sub>ng</sub> = 2(−0.5) − 1.5 = −2.5 m/s</code> ⇒ tốc độ <code>2.5 m/s</code>.',
      answerVerifyHtml: 'Lúc <code>t = 0</code> cho người ở <code>0 m</code>, gương ở <code>10 m</code> (ảnh ở <code>20 m</code>); lúc <code>t = 1 s</code> người ở <code>1.5 m</code>, gương ở <code>9.5 m</code> (cách nhau <code>8.0 m</code> ⇒ ảnh ở <code>9.5 + 8.0 = 17.5 m</code>), quãng đường ảnh đi trong <code>1 s</code> là <code>20 − 17.5 = 2.5 m</code> ⇒ tốc độ <code>2.5 m/s</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên nhân đôi vận tốc gương hoặc trả lời nhầm hệ quy chiếu</div>
        <ul>
          <li><b>Bẫy 1 (Trả lời nhầm tốc độ của ảnh đối với gương thay vì đối với mặt đất):</b> Chỉ cộng tốc độ tiếp cận người – gương <code>1.5 + 0.5</code> rồi điền đáp số sai <code>2.0 m/s</code>!</li>
          <li><b>Bẫy 2 (Nhầm dấu cùng chiều thay vì ngược chiều trong <code>2 v<sub>G</sub> − v<sub>ng</sub></code>):</b> Thay nhầm <code>v<sub>G</sub> = +0.5 m/s</code> (như thể gương chạy trốn khỏi người!), tính <code>|2 × 0.5 − 1.5|</code> ra đáp số sai <code>0.5 m/s</code>!</li>
          <li><b>Bẫy 3 (Trả lời nhầm tốc độ tương đối giữa ảnh và người):</b> Nhân đôi tốc độ tiếp cận <code>2 × (1.5 + 0.5)</code> ra đáp số sai <code>4.0 m/s</code> (đó là tốc độ của ảnh đối với người, không phải đối với đất!).</li>
        </ul>`
    },
    exam3: {
      title: 'Đếm Số Ảnh Ảo Phân Biệt Trong Hệ Hai Gương Phẳng Hợp Góc Nhị Diện α = 60°',
      exam: 'HSG Vật Lí 9 Cấp Thành Phố, IJSO & Asian Physics Olympiad Junior',
      twistSummary: 'Hiểu bản chất sự kết thúc chuỗi phản xạ liên tiếp khi ảnh rơi vào "góc chết phía sau cả hai gương" và hiện tượng hai nhánh ảnh đời thứ 3 trùng khít lên nhau.',
      answerUnit: 'ảnh',
      answerTolerance: { value: 5, relTol: 0, absTol: 0 },
      answerPlaceholder: 'Nhập tổng số ảnh ảo phân biệt của điểm sáng S...',
      acceptedAnswers: ['5'],
      statementHtml: `<p>Hai gương phẳng lớn <code>G₁</code> và <code>G₂</code> có mặt phản xạ quay vào nhau và ghép chung một cạnh giao tuyến <code>O</code> sao cho góc nhị diện hợp bởi hai mặt gương là <code>α = 60°</code>.</p>
        <p>Đặt một điểm sáng nhỏ <code>S</code> nằm trên mặt phẳng phân giác của góc nhị diện <code>60°</code> giữa hai gương (cách giao tuyến <code>O</code> một khoảng <code>R &gt; 0</code>). Hỏi hệ hai gương phẳng này tạo ra tổng cộng bao nhiêu ảnh ảo phân biệt của điểm sáng <code>S</code>?</p>`,
      hints: [
        'Mọi ảnh qua gương phẳng đều cách giao tuyến O một khoảng không đổi bằng OS = R, tức là tất cả các ảnh đều nằm trên cùng đường tròn tâm O bán kính R (trong mặt phẳng vuông góc giao tuyến O)!',
        'Truy vết từng đời ảnh theo góc hợp với G₁ và G₂: từ S (cách mỗi gương 30°) tạo 2 ảnh đời 1 là S₁ (30° sau G₁, tức cách G₂ góc 90°) và S₂ (30° sau G₂, cách G₁ góc 90°). Một ảnh chỉ tiếp tục tạo ảnh qua gương kia nếu góc từ nó tới mặt phản xạ của gương kia nhỏ hơn 180°!',
        'Ở đời thứ 3, hãy kiểm tra vị trí của S₁₂₁ (150° sau G₁) và S₂₁₂ (150° sau G₂) trên vòng tròn 360°: tổng 150° + 60° + 150° = 360° nói lên điều gì?'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao hai gương song song tạo ra vô số ảnh, còn hai gương hợp góc <code>α = 60°</code> lại dừng đúng ở một số hữu hạn ảnh? Có hai cơ chế vật lí quyết định con số này: (1) <b>Điều kiện vùng chết <code>≥ 180°</code>:</b> khi một ảnh trung gian đã nằm lọt vào vùng góc đối đỉnh phía sau lưng của cả hai mặt gương (góc tính từ mỗi mặt gương đều lớn hơn hoặc bằng <code>180°</code>), không một tia phản xạ nào từ gương này có thể đập tới mặt trước của gương kia được nữa nên chuỗi phản xạ chấm dứt; (2) <b>Sự trùng chập hình học trên vòng tròn <code>360°</code>:</b> khi <code>360° ÷ α</code> là số chẵn (<code>360° ÷ 60° = 6</code>), hai ảnh cuối cùng từ hai nhánh trái – phải sẽ gặp nhau tại đúng một điểm duy nhất đối xứng qua tâm <code>O</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Định lý đường tròn đồng tâm <code>(O, R)</code>):</b> Cắt hệ bởi mặt phẳng vuông góc giao tuyến tại <code>O</code>; vật <code>S</code> và mọi thế hệ ảnh đều nằm trên đường tròn tâm <code>O</code> bán kính <code>R = OS</code>.</li>
          <li><b>Mở khóa 2 (Lập bảng góc thế hệ phản xạ với điều kiện sinh ảnh <code>θ &lt; 180°</code>):</b> Theo dõi góc từ ảnh tới hai gương qua từng đời <code>1 → 2 → 3</code> cho đến khi vượt ngưỡng <code>180°</code>.</li>
          <li><b>Mở khóa 3 (Kiểm định trùng ảnh bằng tổng góc vòng tròn <code>360°</code>):</b> Khấu trừ cặp ảnh trùng khít ở đỉnh đối tâm để chốt đúng số ảnh phân biệt.</li>
        </ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện &amp; Thiết lập đường tròn quỹ tích ảnh trên mặt phẳng vuông góc giao tuyến):</b> Cắt hai gương bởi mặt phẳng vuông góc với cạnh giao tuyến tại điểm <code>O</code>. Hai gương biểu diễn bởi hai nửa đường thẳng <code>OG₁</code> và <code>OG₂</code> hợp với nhau góc <code>α = ∠G₁OG₂ = 60°</code>; điểm sáng <code>S</code> nằm trên tia phân giác nên hợp với mỗi gương góc ban đầu:</p>
        <div class="math-block">β₁ = ∠SOG₁ = 30°; &nbsp; β₂ = ∠SOG₂ = 30°</div>
        <p>Vì phép đối xứng trục qua bất kỳ đường thẳng nào đi qua <code>O</code> cũng bảo toàn khoảng cách tới <code>O</code>, nên <b>tất cả các ảnh ảo các cấp đều nằm trên đường tròn tâm <code>O</code> bán kính <code>R = OS</code></b>. Một điểm ảnh chỉ làm vật ảo cho gương <code>Gᵢ</code> nếu nó nằm ở nửa mặt phẳng phía trước mặt phản xạ của <code>Gᵢ</code> (tức góc quét từ tia <code>OGᵢ</code> qua vùng trước gương tới nó nhỏ hơn <code>180°</code>).</p>
        <p>✅ <b>Chốt Bước 1:</b> Đã đưa bài toán đếm ảnh 3D về phép truy vết góc trên đường tròn <code>(O, R)</code> với tiêu chuẩn dừng phản xạ <code>góc ≥ 180°</code>.</p>
        <p><b>Bước 2 (Truy vết tuần tự các thế hệ ảnh phản xạ trên hai nhánh <code>G₁</code> và <code>G₂</code>):</b></p>
        <ul>
          <li><b>Thế hệ 1 (Phản xạ 1 lần từ <code>S</code>):</b>
            <ul>
              <li>Ảnh <code>S₁</code> của <code>S</code> qua <code>G₁</code>: nằm phía sau <code>G₁</code> góc <code>30°</code> ⇒ cách mặt phản xạ của <code>G₂</code> một góc <code>60° + 30° = 90° &lt; 180°</code> (còn sinh tiếp ảnh qua <code>G₂</code>).</li>
              <li>Ảnh <code>S₂</code> của <code>S</code> qua <code>G₂</code>: nằm phía sau <code>G₂</code> góc <code>30°</code> ⇒ cách mặt phản xạ của <code>G₁</code> một góc <code>60° + 30° = 90° &lt; 180°</code> (còn sinh tiếp ảnh qua <code>G₁</code>).</li>
            </ul>
          </li>
          <li><b>Thế hệ 2 (Phản xạ 2 lần liên tiếp):</b>
            <ul>
              <li>Ảnh <code>S₁₂</code> (của <code>S₁</code> qua <code>G₂</code>): nằm phía sau <code>G₂</code> góc <code>90°</code> ⇒ cách mặt phản xạ của <code>G₁</code> một góc <code>60° + 90° = 150° &lt; 180°</code> (vẫn còn sinh tiếp ảnh qua <code>G₁</code>!).</li>
              <li>Ảnh <code>S₂₁</code> (của <code>S₂</code> qua <code>G₁</code>): nằm phía sau <code>G₁</code> góc <code>90°</code> ⇒ cách mặt phản xạ của <code>G₂</code> một góc <code>60° + 90° = 150° &lt; 180°</code> (vẫn còn sinh tiếp ảnh qua <code>G₂</code>!).</li>
            </ul>
          </li>
          <li><b>Thế hệ 3 (Phản xạ 3 lần liên tiếp &amp; Chấm dứt phản xạ):</b>
            <ul>
              <li>Ảnh <code>S₁₂₁</code> (của <code>S₁₂</code> qua <code>G₁</code>): nằm phía sau <code>G₁</code> góc <code>150°</code> ⇒ cách mặt trước của <code>G₂</code> góc <code>60° + 150° = 210° &gt; 180°</code> (rơi vào vùng chết sau lưng cả hai gương, dừng hẳn!).</li>
              <li>Ảnh <code>S₂₁₂</code> (của <code>S₂₁</code> qua <code>G₂</code>): nằm phía sau <code>G₂</code> góc <code>150°</code> ⇒ cách mặt trước của <code>G₁</code> góc <code>60° + 150° = 210° &gt; 180°</code> (dừng hẳn!).</li>
            </ul>
          </li>
        </ul>
        <p>✅ <b>Chốt Bước 2:</b> Truy vết hoàn tất toàn bộ cây phản xạ dừng ở thế hệ 3 với danh sách 6 ký hiệu ảnh <code>{S₁, S₂, S₁₂, S₂₁, S₁₂₁, S₂₁₂}</code>.</p>
        <p><b>Bước 3 (Kiểm tra điều kiện trùng khít trên vòng tròn <code>360°</code> &amp; Đếm số ảnh phân biệt):</b> Xét hai ảnh thế hệ 3 là <code>S₁₂₁</code> (lệch sau <code>G₁</code> góc <code>150°</code>) và <code>S₂₁₂</code> (lệch sau <code>G₂</code> góc <code>150°</code>). Cộng tổng góc mở giữa hai gương và hai góc lệch sau lưng gương:</p>
        <div class="math-block">150° + α + 150° = 150° + 60° + 150° = 360°</div>
        <p>Tổng bằng đúng <code>360°</code> chứng tỏ hai điểm <code>S₁₂₁</code> và <code>S₂₁₂</code> <b>trùng khít hoàn toàn làm một ảnh duy nhất</b> (nằm đối tâm với <code>S</code> qua <code>O</code>)! Các ảnh còn lại nằm ở các góc phân biệt hoàn toàn trên vòng tròn (đặt <code>OG₁</code> ở <code>0°</code>, <code>S</code> ở <code>+30°</code>, <code>OG₂</code> ở <code>+60°</code> thì 5 ảnh nằm tại <code>−30°, +90°, +150°, −90° (hay +270°), +210°</code>). Vậy tổng số ảnh ảo phân biệt là:</p>
        <div class="math-block">N = 2 + 2 + 1 = 5 ảnh</div>
        <p>✅ <b>Chốt Bước 3:</b> Hệ hai gương hợp góc <code>60°</code> tạo ra đúng <code>5 ảnh</code> ảo phân biệt của điểm sáng <code>S</code>.</p>
        <p><b>Bước 4 (Đối chiếu công thức tổng quát <code>360° ÷ α</code> chẵn &amp; Kiểm chứng lục giác đều):</b></p>
        <ul>
          <li>Khi thương số <code>k = 360° ÷ α</code> là một <b>số nguyên chẵn</b> (ở đây <code>k = 360° ÷ 60° = 6</code> chẵn), công thức kính vạn hoa tổng quát luôn cho số ảnh bất biến <code>N = k − 1 = 6 − 1 = 5 ảnh</code> đối với mọi vị trí điểm <code>S</code> nằm giữa hai gương!</li>
          <li>Vật <code>S</code> cùng với <code>5</code> ảnh ảo tạo thành <code>6</code> đỉnh của một <b>lục giác đều</b> tâm <code>O</code> tuyệt đẹp trong kính vạn hoa!</li>
        </ul>
        <p>✅ <b>Chốt Bước 4:</b> Đối chiếu hình học lục giác đều khẳng định chắc chắn đáp số là <code>5</code> (<code>5 ảnh</code>).</p>`,
      secondWayHtml: `<p><b>Bước 1 (Phương pháp Chia ngăn đối xứng Kính vạn hoa — Kaleidoscope Tiling):</b> Toàn bộ mặt phẳng góc đầy <code>360°</code> quanh giao tuyến <code>O</code> được chia khít không chồng lấp bởi các hình quạt góc mở <code>α = 60°</code> thành đúng <code>k = 360° ÷ 60° = 6</code> ngăn quạt bằng nhau: <code>1</code> ngăn thực chứa vật sáng <code>S</code> ở giữa hai gương và <code>5</code> ngăn không gian ảo nằm phía sau các mặt gương.</p>
        <p><b>Bước 2 (Ánh xạ 1–1 mỗi ngăn ảo chứa đúng 1 ảnh):</b> Do <code>k = 6</code> là số chẵn, các phép lấy đối xứng liên tiếp qua các vách ngăn <code>0°, 60°, 120°, 180°, 240°, 300°</code> khép kín hoàn toàn nhóm đối xứng nhị diện <code>D₃</code> mà không sinh ra bất kỳ điểm dư nào: mỗi ngăn trong <code>5</code> ngăn ảo chứa đúng <code>1</code> ảnh ảo của <code>S</code>:</p>
        <div class="math-block">N = <span class="m-frac"><span class="num">360°</span><span class="den">α</span></span> − 1 = <span class="m-frac"><span class="num">360°</span><span class="den">60°</span></span> − 1 = 6 − 1 = 5 ảnh</div>
        <p><b>Bước 3 (Đối chiếu Cách 1 &amp; Phạm vi áp dụng):</b> Cách 2 giải nhẩm trong 3 giây khi <code>360° ÷ α</code> là số chẵn (như <code>90° → 3 ảnh</code>, <code>60° → 5 ảnh</code>, <code>45° → 7 ảnh</code>); còn khi <code>360° ÷ α</code> là số lẻ hoặc không nguyên thì phải dùng bảng truy vết góc của Cách 1 để tránh bẫy!</p>`,
      finalAnswerHtml: 'Tổng số ảnh ảo phân biệt của điểm sáng <code>S</code> tạo bởi hệ hai gương hợp góc <code>60°</code> là <code>5</code> (<code>5 ảnh</code>).',
      answerCalcHtml: '<code>k = 360° ÷ 60° = 6</code> (chẵn, hai ảnh đời 3 trùng nhau tại góc <code>150° + 60° + 150° = 360°</code>) ⇒ <code>N = 6 − 1 = 5 ảnh</code>.',
      answerVerifyHtml: 'Liệt kê tọa độ góc cực của vật và 5 ảnh trên đường tròn <code>(O, R)</code> (lấy <code>G₁</code> ở <code>0°</code>, <code>G₂</code> ở <code>60°</code>, vật <code>S</code> ở <code>30°</code>): 5 ảnh nằm tại <code>{90°, 150°, 210°, 270°, 330°}</code> — đủ 5 điểm phân biệt cách đều nhau <code>60°</code>!',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên trừ 1 (đếm cả vật thật) hoặc quên khử cặp ảnh trùng ở đời thứ 3</div>
        <ul>
          <li><b>Bẫy 1 (Quên trừ 1 trong công thức <code>360° ÷ α − 1</code> hoặc đếm trùng <code>S₁₂₁</code> và <code>S₂₁₂</code> thành 2 ảnh riêng):</b> Lấy thẳng <code>360° ÷ 60°</code> (hoặc cộng <code>2 + 2 + 2</code>), điền đáp số sai <code>6 ảnh</code>!</li>
          <li><b>Bẫy 2 (Dừng quá sớm ở thế hệ 2, bỏ sót ảnh đối tâm thế hệ 3):</b> Chỉ đếm hai ảnh đầu <code>(S₁, S₂)</code> và hai ảnh thứ cấp <code>(S₁₂, S₂₁)</code>, điền đáp số sai <code>4 ảnh</code>!</li>
          <li><b>Bẫy 3 (Áp nhầm kết quả của hệ hai gương vuông góc <code>90°</code>):</b> Nhớ mang máng bài hai gương vuông góc cho 3 ảnh nên điền bừa đáp số sai <code>3 ảnh</code>.</li>
        </ul>`
    },
    exam4: {
      title: 'Chu Trình Tia Sáng Phản Xạ Khép Kín Quay Về Điểm Xuất Phát Trong Nêm Hai Gương α = 30°',
      exam: 'Olympic Vật Lí Chuyên KHTN, All-Russian Olympiad Grade 9 & Kvant',
      twistSummary: 'Trải thẳng chu trình tia sáng tam giác SMN thành một đoạn thẳng duy nhất S₁S₂ nối hai ảnh đối xứng bậc nhất để khử hoàn toàn vị trí điểm tới M, N và góc đặt vật!',
      answerUnit: 'cm',
      answerTolerance: { value: 18, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập tổng độ dài đường truyền L = SM + MN + NS (cm)...',
      acceptedAnswers: ['18', '18.0', '18,0'],
      statementHtml: `<p>Hai gương phẳng <code>G₁</code> và <code>G₂</code> quay mặt phản xạ vào nhau, hợp với nhau một góc nhọn <code>α = 30°</code> có cạnh giao tuyến là <code>O</code>. Một điểm sáng nhỏ <code>S</code> đặt trong khoảng không gian giữa hai gương (trong mặt phẳng vuông góc với giao tuyến tại <code>O</code>) và cách <code>O</code> một khoảng <code>OS = 18.0 cm</code>.</p>
        <p>Xét một tia sáng hẹp xuất phát từ <code>S</code>, tới phản xạ trên gương <code>G₁</code> tại điểm <code>M</code>, tiếp tục truyền tới phản xạ trên gương <code>G₂</code> tại điểm <code>N</code> rồi đi thẳng quay trở về đúng điểm xuất phát <code>S</code>. Tính tổng chiều dài đường truyền khép kín của tia sáng <code>L = SM + MN + NS</code> (theo đơn vị cm).</p>`,
      hints: [
        'Đừng cố tìm tọa độ từng điểm M và N bằng lượng giác phức tạp! Hãy lấy ảnh đối xứng S₁ của S qua gương G₁ (suy ra SM = S₁M và OS₁ = OS = 18.0 cm) và lấy ảnh đối xứng S₂ của S qua gương G₂ (suy ra NS = NS₂ và OS₂ = OS = 18.0 cm).',
        'Vì tia sáng tuân theo định luật phản xạ tại M (trên G₁) và tại N (trên G₂), bốn điểm S₁ – M – N – S₂ bắt buộc phải nằm trên CÙNG MỘT ĐƯỜNG THẲNG! Do đó L = S₁M + MN + NS₂ = S₁S₂!',
        'Tính góc ở đỉnh ∠S₁OS₂ = ∠S₁OG₁ + ∠G₁OG₂ + ∠G₂OS₂ theo α = 30°, rồi xét tam giác cân △OS₁S₂ có cạnh bên 18.0 cm và góc ở đỉnh 60°!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Thoạt nhìn đề bài có vẻ "thiếu dữ kiện" vì không hề cho điểm <code>S</code> cách gương <code>G₁</code> bao nhiêu độ (nằm trên phân giác hay lệch sát một gương)! Chính sự "thiếu dữ kiện" đó là gợi ý vàng của đề thi Olympic: đáp số <code>L</code> phải là một <b>bất biến hình học độc lập với góc đặt điểm <code>S</code></b>! Khi ta "lật mở" (trải phẳng) đường gấp khúc <code>S → M → N → S</code> qua hai gương phẳng: nhánh <code>SM</code> lật qua <code>G₁</code> thành <code>S₁M</code> thẳng hàng với <code>MN</code>, nhánh <code>NS</code> lật qua <code>G₂</code> thành <code>NS₂</code> cũng thẳng hàng với <code>MN</code>. Cả chu trình tam giác biến thành đoạn thẳng duy nhất <code>S₁S₂</code> chắn góc ở tâm <code>2α = 60°</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Kỹ thuật trải thẳng đường truyền tia sáng bằng cặp ảnh bậc nhất <code>S₁, S₂</code>):</b> Dựng <code>S₁</code> đối xứng <code>S</code> qua <code>G₁</code> và <code>S₂</code> đối xứng <code>S</code> qua <code>G₂</code> để biến <code>L = SM + MN + NS</code> thành đoạn thẳng <code>S₁S₂</code>.</li>
          <li><b>Mở khóa 2 (Chứng minh bất biến góc mở gấp đôi <code>∠S₁OS₂ = 2α</code>):</b> Dù <code>S</code> chia góc <code>α</code> thành hai phần bất kỳ <code>β</code> và <code>(α − β)</code>, tổng góc <code>∠S₁OS₂ = 2β + 2(α − β) = 2α = 60°</code> tự động khử sạch <code>β</code>!</li>
          <li><b>Mở khóa 3 (Nhận diện tam giác đều <code>△OS₁S₂</code>):</b> Tam giác cân có hai cạnh <code>OS₁ = OS₂ = 18.0 cm</code> kèm góc xen giữa <code>60°</code> là tam giác đều, suy ra ngay <code>S₁S₂ = 18.0 cm</code>.</li>
        </ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị &amp; Đặt góc vị trí bất kỳ của điểm sáng <code>S</code>):</b> Khoảng cách <code>OS = 18.0 cm</code> đã cùng đơn vị <code>cm</code> với đáp số yêu cầu. Xét mặt phẳng truyền tia sáng vuông góc với giao tuyến hai gương tại <code>O</code>:</p>
        <ul>
          <li>Hai tia gương <code>OG₁</code> và <code>OG₂</code> hợp với nhau góc nhọn <code>α = ∠G₁OG₂ = 30°</code>.</li>
          <li>Điểm sáng <code>S</code> nằm bên trong góc giữa hai gương với <code>OS = 18.0 cm</code>. Gọi góc hợp bởi <code>OS</code> với gương <code>G₁</code> là <code>β = ∠SOG₁</code> (<code>0° &lt; β &lt; 30°</code>), suy ra góc hợp bởi <code>OS</code> với gương <code>G₂</code> là <code>∠SOG₂ = α − β = 30° − β</code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 1:</b> Đã tham số hóa vị trí tổng quát của <code>S</code> bởi <code>OS = 18.0 cm</code> và góc tùy ý <code>β ∈ (0°, 30°)</code>.</p>
        <p><b>Bước 2 (Dựng cặp ảnh đối xứng <code>S₁, S₂</code> và chứng minh <code>S₁, M, N, S₂</code> thẳng hàng):</b></p>
        <ul>
          <li>Gọi <code>S₁</code> là ảnh ảo của <code>S</code> qua gương <code>G₁</code> (tức <code>S₁</code> đối xứng với <code>S</code> qua đường thẳng <code>OG₁</code>): theo tính chất đường trung trực <code>OG₁</code>, ta có <code>OS₁ = OS = 18.0 cm</code>, <code>∠S₁OG₁ = ∠SOG₁ = β</code>, và với điểm tới <code>M</code> trên <code>G₁</code> luôn có <code>S₁M = SM</code>. Mặt khác tia phản xạ <code>MN</code> có đường kéo dài đi qua ảnh ảo <code>S₁</code> nên ba điểm <code>S₁ – M – N</code> thẳng hàng!</li>
          <li>Gọi <code>S₂</code> là ảnh ảo của <code>S</code> qua gương <code>G₂</code> (đối xứng với <code>S</code> qua <code>OG₂</code>): tương tự ta có <code>OS₂ = OS = 18.0 cm</code>, <code>∠G₂OS₂ = ∠G₂OS = α − β</code>, và <code>NS₂ = NS</code>. Theo tính thuận nghịch chiều truyền ánh sáng, nếu đảo chiều tia sáng từ <code>S</code> tới <code>N</code> phản xạ về <code>M</code> thì đường kéo dài của <code>MN</code> phải đi qua ảnh ảo <code>S₂</code>, tức ba điểm <code>M – N – S₂</code> cũng thẳng hàng!</li>
        </ul>
        <p>Vì <code>M</code> và <code>N</code> phân biệt nên bốn điểm <code>S₁ – M – N – S₂</code> cùng nằm trên <b>một đường thẳng duy nhất</b> (với <code>M, N</code> nằm trên đoạn thẳng <code>S₁S₂</code> cắt hai tia <code>OG₁, OG₂</code>):</p>
        <div class="math-block">L = SM + MN + NS = S₁M + MN + NS₂ = S₁S₂</div>
        <p>✅ <b>Chốt Bước 2:</b> Đã trải phẳng hoàn toàn chu trình gấp khúc <code>SMNS</code> thành độ dài đoạn thẳng <code>L = S₁S₂</code>.</p>
        <p><b>Bước 3 (Tính góc ở đỉnh <code>∠S₁OS₂</code> và giải tam giác <code>△OS₁S₂</code>):</b> Cộng bốn góc kề nhau quanh đỉnh <code>O</code> từ tia <code>OS₁</code> qua <code>OG₁</code>, <code>OS</code>, <code>OG₂</code> tới <code>OS₂</code>:</p>
        <div class="math-block">∠S₁OS₂ = ∠S₁OG₁ + ∠G₁OS + ∠SOG₂ + ∠G₂OS₂ = β + β + (α − β) + (α − β) = 2α</div>
        <p>Thay <code>α = 30°</code> được <code>∠S₁OS₂ = 2 × 30° = 60°</code> (hoàn toàn không phụ thuộc <code>β</code>!). Xét tam giác <code>△OS₁S₂</code> có hai cạnh bên bằng nhau <code>OS₁ = OS₂ = OS = 18.0 cm</code> và góc xen giữa bằng <code>60°</code>, nên <code>△OS₁S₂</code> là <b>tam giác đều</b>:</p>
        <div class="math-block">L = S₁S₂ = OS = 18.0 cm = 18 cm</div>
        <p>✅ <b>Chốt Bước 3:</b> Tổng chiều dài chu trình đường truyền tia sáng là <code>L = 18 cm</code>.</p>
        <p><b>Bước 4 (Kiểm tra điều kiện tồn tại giao điểm thực <code>M, N</code> trên hai gương &amp; Công thức tổng quát):</b></p>
        <ul>
          <li><b>Điều kiện tồn tại tia khép kín:</b> Trong công thức tổng quát <code>L = 2 OS sin α</code>, đoạn thẳng <code>S₁S₂</code> thực sự cắt cả hai nửa đường thẳng <code>OG₁</code> và <code>OG₂</code> tại các điểm dương <code>M, N</code> khi và chỉ khi <code>2α &lt; 180°</code> và góc tới từng gương thỏa điều kiện hình tam giác nhọn (với <code>α = 30°</code>, tại <code>β = 15°</code> trên phân giác ta có <code>∠OS₁S₂ = 60°</code>, tia <code>S₁S₂</code> cắt <code>OG₁</code> tại góc <code>180° − (15° + 60°) = 105°</code> dương hoàn toàn hợp lệ!).</li>
          <li><b>Kiểm tra thứ nguyên:</b> <code>[L] = [cm]</code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 4:</b> Điều kiện cắt thực trên hai mặt gương thỏa mãn nghiêm ngặt; đáp số chính xác là <code>18 cm</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Nhóm đối xứng: Tích hai phép đối xứng trục <code>G₁, G₂</code> là một Phép quay góc <code>2α</code> quanh <code>O</code>):</b> Thay vì mở sang hai phía, ta trải phẳng liên tiếp về một phía theo đúng chiều tia sáng đi: phản xạ cả nêm gương qua <code>G₁</code> rồi qua ảnh của <code>G₂</code>. Tích của hai phép đối xứng qua hai đường thẳng cắt nhau góc <code>α = 30°</code> biến điểm đích <code>S</code> thành ảnh bậc hai <code>S₁₂</code> bằng một <b>phép quay tâm <code>O</code> góc <code>2α = 60°</code></b>!</p>
        <p><b>Bước 2 (Tính độ dài dây cung <code>SS₁₂</code> theo công thức lượng giác Fermat):</b> Theo nguyên lý Fermat về quang lộ cực trị, tia sáng đi từ <code>S</code> qua hai gương về lại <code>S</code> ứng với đường thẳng nối <code>S</code> tới ảnh quay <code>S₁₂</code> (dây cung của đường tròn bán kính <code>R = OS = 18.0 cm</code> chắn góc ở tâm <code>2α = 60°</code>):</p>
        <div class="math-block">L = 2 × OS × sin α = 2 × 18.0 cm × sin 30° = 2 × 18.0 cm × 0.5 = 18 cm</div>
        <p><b>Bước 3 (Đối chiếu Cách 1 &amp; Sức mạnh tổng quát hóa lên <code>k</code> lần phản xạ):</b> Với công thức phép quay ở Cách 2, nếu đề Olympic hỏi tia sáng phản xạ <code>3</code> hay <code>4</code> lần rồi quay về <code>S</code> trong góc gương nhỏ hơn, ta viết được ngay <code>L<sub>k</sub> = 2 OS sin(kα ÷ 2)</code> (với <code>k</code> chẵn) chỉ trong 5 giây!</p>`,
      finalAnswerHtml: 'Tổng chiều dài chu trình đường truyền tia sáng khép kín là <code>L = SM + MN + NS = 18 cm</code>.',
      answerCalcHtml: 'Trải phẳng qua hai gương: <code>L = S₁S₂</code> với <code>OS₁ = OS₂ = 18.0 cm</code> và <code>∠S₁OS₂ = 2α = 60°</code> (tam giác đều) ⇒ <code>L = 2 × 18.0 × sin 30° = 18 cm</code>.',
      answerVerifyHtml: 'Kiểm tra riêng khi <code>S</code> nằm trên phân giác (<code>β = 15°</code>): dùng định lý sin trong <code>△OSM</code> (<code>∠SOM = 15°, ∠OS₁M = 60° ⇒ ∠OMS = 105°</code>) cho <code>OM = 18 sin 60° ÷ sin 105° = 16.13 cm</code>, <code>SM = NS = 18 sin 15° ÷ sin 105° = 4.823 cm</code>, <code>MN = 2 OM sin 15° = 8.354 cm</code> ⇒ <code>L = 2 × 4.823 + 8.354 = 18.000 cm</code> (khớp tuyệt đối!).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên nhân đôi góc α thành 2α hoặc tưởng tia đi từ S tới O rồi quay về</div>
        <ul>
          <li><b>Bẫy 1 (Nhầm tia sáng đi từ <code>S</code> thẳng xuống đỉnh <code>O</code> rồi bật ngược về <code>S</code>):</b> Lấy <code>2 × OS = 2 × 18.0</code>, dẫn tới đáp số sai gấp đôi là <code>36 cm</code>!</li>
          <li><b>Bẫy 2 (Quên nhân 2 trong công thức dây cung <code>L = 2 OS sin α</code>, chỉ lấy <code>OS sin 30°</code>):</b> Tính <code>18.0 × 0.5</code>, dẫn tới đáp số sai một nửa là <code>9 cm</code>!</li>
          <li><b>Bẫy 3 (Dùng nhầm <code>cos 30°</code> hoặc <code>2 OS sin 60°</code> thay vì <code>2 OS sin 30°</code>):</b> Nhân đôi góc <code>2α = 60°</code> rồi lại thay tiếp vào <code>2 OS sin(2α) = 2 × 18 × (√3 ÷ 2)</code>, ra đáp số sai <code>31.18 cm</code>!</li>
        </ul>`
    }
  };

  var TOPIC_211 = {
    id: 211,
    grade: 2,
    domain: 'elec',
    curriculumRank: 11,
    traditions: ['vn', 'ru_eu', 'uk_eu'],
    topic: 'Chuyên đề 11: Ấm Điện Đa Dây Đốt, Chiết Áp Phân Áp Có Tải, Đun Nước Hao Phí Tuyến Tính & Ghép Đèn Cực Đại',
    shortTitle: 'Ấm Điện Đa Dây Đốt, Chiết Áp Có Tải, Hao Phí Nhiệt & Ghép Đèn Cực Đại',
    title: 'Thời Gian Đun Sôi Nước Khi Ghép Song Song Hai Dây Đốt Của Ấm Điện Đa Nấc',
    exam: 'Tuyển sinh vào 10 Chuyên Lý Toàn Quốc, BPhO IPC & Kvant Electricity',
    stars: 4,
    vizId: 'phys_211_nonlinear_heater',
    vizTitle: 'Phòng Thí Nghiệm Nhiệt – Điện Hỗn Hợp: Ấm Đa Dây Đốt, Chiết Áp Tải & Ghép Nguồn – Đèn',
    vizGuideHtml: 'Chuyển đổi chế độ ghép dây đốt (<code>R₁</code>, <code>R₂</code>, nối tiếp, song song), kéo con chạy chiết áp <code>C</code> hoặc quét cấu hình mạng đèn <code>(m, n)</code> để quan sát phân bố công suất thực tế.',
    answerUnit: 'phút',
    answerTolerance: { value: 8, relTol: 0.005, absTol: 0.05 },
    answerPlaceholder: 'Nhập thời gian đun sôi khi mắc song song hai dây đốt (phút)...',
    acceptedAnswers: ['8', '8.0', '8,0'],
    statementHtml: `<p>Một ấm điện đa nấc có hai dây đốt nóng bằng hợp kim điện trở <code>R₁</code> và <code>R₂</code> (coi điện trở không phụ thuộc nhiệt độ) được cấp điện từ cùng một ổ cắm có hiệu điện thế không đổi <code>U</code>. Bỏ qua sự trao đổi nhiệt hao phí ra môi trường ngoài.</p>
      <p>Nếu chỉ bật riêng dây đốt <code>R₁</code> thì đun sôi một ấm nước đầy mất thời gian <code>t₁ = 12.0 phút</code>; nếu chỉ bật riêng dây đốt <code>R₂</code> thì đun sôi cùng một lượng nước đó (từ cùng nhiệt độ đầu) mất thời gian <code>t₂ = 24.0 phút</code>. Hỏi nếu mắc <b>song song</b> cả hai dây đốt <code>R₁</code> và <code>R₂</code> vào ổ cắm hiệu điện thế <code>U</code> trên thì đun sôi lượng nước đó mất bao nhiêu phút?</p>`,
    hints: [
      'Cùng đun sôi một lượng nước từ cùng nhiệt độ đầu (bỏ qua hao phí) nghĩa là tổng nhiệt lượng Q cần cung cấp cho nước trong cả 3 trường hợp là hoàn toàn như nhau!',
      'Khi mắc SONG SONG hai dây đốt vào cùng nguồn hiệu điện thế U không đổi, hiệu điện thế đặt lên mỗi dây vẫn giữ nguyên là U nên công suất tỏa nhiệt của cả bộ bằng tổng công suất từng dây: P_∥ = P₁ + P₂.',
      'Thay P₁ = Q ÷ t₁, P₂ = Q ÷ t₂ và P_∥ = Q ÷ t_∥ vào P_∥ = P₁ + P₂ để khử Q và rút ra công thức nghịch đảo thời gian 1 ÷ t_∥ = 1 ÷ t₁ + 1 ÷ t₂!'
    ],
    thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Cái bẫy lớn nhất khiến hàng loạt thí sinh mất điểm ở bài toán kinh điển này là sự <b>đánh tráo hình thức giữa công thức điện trở và công thức thời gian</b>! Học sinh nhớ mang máng "mắc nối tiếp thì cộng, mắc song song thì nghịch đảo", nhưng lại không tự hỏi: <i>thời gian đun <code>t</code> tỉ lệ thuận hay tỉ lệ nghịch với điện trở <code>R</code>?</i> Dưới hiệu điện thế ổ cắm <code>U</code> cố định, định luật Joule–Lenz viết dưới dạng <code>Q = (U² ÷ R) t</code> cho thấy <code>t = (Q ÷ U²) R</code> — <b>thời gian đun tỉ lệ thuận bậc nhất với điện trở</b>! Do đó khi mắc song song làm điện trở giảm xuống (<code>1 ÷ R<sub>∥</sub> = 1 ÷ R₁ + 1 ÷ R₂</code>), công suất tăng vọt và thời gian đun cũng giảm theo đúng quy luật nghịch đảo <code>1 ÷ t<sub>∥</sub> = 1 ÷ t₁ + 1 ÷ t₂</code>!</p>
      <ol>
        <li><b>Mở khóa 1 (Nhận diện hai đại lượng bất biến của bài toán):</b> Hiệu điện thế nguồn cấp <code>U = const</code> và nhiệt lượng cần đun sôi ấm nước <code>Q = mcΔT = const</code>.</li>
        <li><b>Mở khóa 2 (Tính cộng tính của công suất trên mạng điện trở song song đẳng áp):</b> Mỗi dây đốt mắc song song vẫn nhận trọn vẹn hiệu điện thế <code>U</code> như lúc chạy độc lập nên <code>P<sub>∥</sub> = P₁ + P₂</code>.</li>
        <li><b>Mở khóa 3 (Chuyển từ công suất <code>P = Q ÷ t</code> sang phương trình thời gian):</b> Khử hằng số <code>Q</code> để thu được trung bình điều hòa nửa tích chia tổng <code>t<sub>∥</sub> = (t₁ t₂) ÷ (t₁ + t₂)</code>.</li>
      </ol>`,
    solutions: [
      {
        tab: 'Cách 1: Cộng công suất mạng song song ★',
        title: 'Khai thác tính độc lập công suất các nhánh song song dưới nguồn áp U không đổi (P_∥ = P₁ + P₂)',
        bodyHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị &amp; Xác lập các đại lượng bất biến):</b> Hai thời gian thành phần <code>t₁ = 12.0 phút</code> và <code>t₂ = 24.0 phút</code> đã đồng bộ theo đơn vị <code>phút</code> trùng với đơn vị đề hỏi (không cần đổi ra giây vì tỉ số thời gian tự đồng bậc):</p>
          <ul>
            <li>Gọi <code>U</code> (V) là hiệu điện thế không đổi của ổ cắm điện trong cả ba lần đun.</li>
            <li>Gọi <code>Q</code> (J) là nhiệt lượng cần thiết để đun sôi lượng nước xác định trong ấm từ cùng nhiệt độ ban đầu. Vì bỏ qua hao phí nhiệt ra môi trường nên toàn bộ điện năng tỏa nhiệt trên dây đốt đều chuyển thành <code>Q</code> không đổi trong mọi trường hợp.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Khóa chặt hai bất biến xuyên suốt ba thí nghiệm là hiệu điện thế nguồn <code>U</code> và gói nhiệt lượng đun sôi nước <code>Q</code>.</p>
          <p><b>Bước 2 (Biểu diễn công suất tỏa nhiệt riêng lẻ và công suất khi ghép song song):</b></p>
          <ul>
            <li>Khi chỉ dùng dây đốt <code>R₁</code> dưới hiệu điện thế <code>U</code>: công suất tỏa nhiệt là <code>P₁ = U² ÷ R₁</code>, đun sôi nước trong thời gian <code>t₁</code> nên <code>Q = P₁ t₁ ⇒ P₁ = Q ÷ t₁</code>.</li>
            <li>Khi chỉ dùng dây đốt <code>R₂</code> dưới hiệu điện thế <code>U</code>: công suất tỏa nhiệt là <code>P₂ = U² ÷ R₂</code>, đun sôi nước trong thời gian <code>t₂</code> nên <code>Q = P₂ t₂ ⇒ P₂ = Q ÷ t₂</code>.</li>
            <li>Khi ghép <b>song song</b> <code>(R₁ ∥ R₂)</code> vào cùng nguồn <code>U</code> không đổi: hiệu điện thế hai đầu mỗi dây đốt vẫn chính bằng <code>U</code>, nên dây 1 vẫn phát công suất <code>U² ÷ R₁ = P₁</code> và dây 2 vẫn phát công suất <code>U² ÷ R₂ = P₂</code>. Tổng công suất nhiệt cấp cho ấm nước là:</li>
          </ul>
          <div class="math-block">P<sub>∥</sub> = <span class="m-frac"><span class="num">U²</span><span class="den">R₁</span></span> + <span class="m-frac"><span class="num">U²</span><span class="den">R₂</span></span> = P₁ + P₂</div>
          <p>Thay <code>P<sub>∥</sub> = Q ÷ t<sub>∥</sub></code>, <code>P₁ = Q ÷ t₁</code> và <code>P₂ = Q ÷ t₂</code> vào hệ thức trên rồi chia cả hai vế cho <code>Q &gt; 0</code>:</p>
          <div class="math-block"><span class="m-frac"><span class="num">Q</span><span class="den">t<sub>∥</sub></span></span> = <span class="m-frac"><span class="num">Q</span><span class="den">t₁</span></span> + <span class="m-frac"><span class="num">Q</span><span class="den">t₂</span></span> ⇔ <span class="m-frac"><span class="num">1</span><span class="den">t<sub>∥</sub></span></span> = <span class="m-frac"><span class="num">1</span><span class="den">t₁</span></span> + <span class="m-frac"><span class="num">1</span><span class="den">t₂</span></span> ⇒ t<sub>∥</sub> = <span class="m-frac"><span class="num">t₁ × t₂</span><span class="den">t₁ + t₂</span></span></div>
          <p>✅ <b>Chốt Bước 2:</b> Chứng minh xong hệ thức cộng tốc độ cấp nhiệt <code>t<sub>∥</sub> = (t₁ × t₂) ÷ (t₁ + t₂)</code> khi mắc song song.</p>
          <p><b>Bước 3 (Thay số cụ thể kèm đơn vị):</b> Thay <code>t₁ = 12.0 phút</code> và <code>t₂ = 24.0 phút</code> vào biểu thức:</p>
          <div class="math-block">t<sub>∥</sub> = <span class="m-frac"><span class="num">12.0 phút × 24.0 phút</span><span class="den">12.0 phút + 24.0 phút</span></span> = <span class="m-frac"><span class="num">288 phút²</span><span class="den">36.0 phút</span></span> = 8.0 phút = 8 phút</div>
          <p>✅ <b>Chốt Bước 3:</b> Thời gian đun sôi ấm nước khi ghép song song hai dây đốt là <code>t<sub>∥</sub> = 8 phút</code>.</p>
          <p><b>Bước 4 (Kiểm tra bất đẳng thức giới hạn vật lí &amp; Đối chiếu nấc nối tiếp):</b></p>
          <ul>
            <li><b>Kiểm tra giới hạn hợp lý:</b> Khi bật cùng lúc cả hai dây đốt ở chế độ song song ("nấc đun siêu tốc" trên ấm điện thực tế!), nước bắt buộc phải sôi <b>nhanh hơn</b> khi chỉ dùng dây mạnh nhất một mình: <code>t<sub>∥</sub> = 8 phút &lt; min(t₁, t₂) = 12.0 phút</code>! (Ngược lại, nấc "giữ ấm" mắc nối tiếp sẽ tốn <code>t<sub>nt</sub> = t₁ + t₂ = 36.0 phút</code>).</li>
            <li><b>Kiểm tra thứ nguyên:</b> <code>[phút²] ÷ [phút] = [phút]</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Kiểm chứng giới hạn công suất cực đại và thứ nguyên khẳng định đáp số <code>8 phút</code> chính xác tuyệt đối.</p>`
      },
      {
        tab: 'Cách 2: Biểu diễn Điện trở tương đương R_∥',
        title: 'Giải tường minh từng điện trở R₁, R₂ theo định luật Joule–Lenz rồi thay vào công thức R_∥',
        bodyHtml: `<p><b>Bước 1 (Viết định luật Joule–Lenz theo biến điện trở <code>R</code> và hiệu điện thế nguồn <code>U</code>):</b> Khi đặt hiệu điện thế không đổi <code>U</code> vào hai đầu một dây đốt thuần trở <code>R</code> trong thời gian <code>t</code>, cường độ dòng điện là <code>I = U ÷ R</code> nên nhiệt lượng tỏa ra được tính bằng công thức:</p>
          <div class="math-block">Q = I² R t = <span class="m-frac"><span class="num">U²</span><span class="den">R</span></span> × t ⇒ R = <span class="m-frac"><span class="num">U²</span><span class="den">Q</span></span> × t</div>
          <p>Đặt hằng số tỉ lệ chung của hệ ổ cắm – ấm nước là <code>k = U² ÷ Q</code> (đơn vị <code>Ω/phút</code>, dương và không đổi). Khi đó điện trở của một bộ dây đốt bất kỳ tỉ lệ thuận trực tiếp với thời gian đun sôi nước của bộ đó (<code>R = k · t</code>).</p>
          <p>✅ <b>Chốt Bước 1:</b> Thiết lập ánh xạ tuyến tính một–một giữa điện trở và thời gian đun dưới nguồn áp cố định: <code>R = k · t</code>.</p>
          <p><b>Bước 2 (Tính điện trở từng dây đốt <code>R₁, R₂</code> và điện trở tương đương khi ghép song song <code>R<sub>∥</sub></code>):</b> Áp dụng cho hai thí nghiệm đun riêng lẻ ban đầu:</p>
          <div class="math-block">R₁ = k × t₁ = 12.0 k; &nbsp; R₂ = k × t₂ = 24.0 k &nbsp; (tức dây 2 có điện trở gấp đôi dây 1: R₂ = 2 R₁)</div>
          <p>Khi mắc song song hai dây đốt <code>R₁</code> và <code>R₂</code>, điện trở tương đương <code>R<sub>∥</sub></code> của bộ dây đốt là:</p>
          <div class="math-block">R<sub>∥</sub> = <span class="m-frac"><span class="num">R₁ × R₂</span><span class="den">R₁ + R₂</span></span> = <span class="m-frac"><span class="num">(12.0 k) × (24.0 k)</span><span class="den">12.0 k + 24.0 k</span></span> = <span class="m-frac"><span class="num">288 k²</span><span class="den">36.0 k</span></span> = 8.0 k</div>
          <p>✅ <b>Chốt Bước 2:</b> Tìm được điện trở tương đương của mạng song song theo hằng số <code>k</code> là <code>R<sub>∥</sub> = 8.0 k</code> (bằng <code>2/3</code> điện trở <code>R₁</code>).</p>
          <p><b>Bước 3 (Thay ngược <code>R<sub>∥</sub></code> vào định luật Joule–Lenz để suy ra thời gian đun <code>t<sub>∥</sub></code>):</b> Đem bộ điện trở tương đương <code>R<sub>∥</sub> = 8.0 k</code> mắc vào chính ổ cắm <code>U</code> để đun sôi lượng nước cần nhiệt lượng <code>Q</code> (với <code>Q ÷ U² = 1 ÷ k</code>):</p>
          <div class="math-block">t<sub>∥</sub> = <span class="m-frac"><span class="num">Q</span><span class="den">U²</span></span> × R<sub>∥</sub> = <span class="m-frac"><span class="num">1</span><span class="den">k</span></span> × (8.0 k) = 8.0 phút = 8 phút</div>
          <p>✅ <b>Chốt Bước 3:</b> Hằng số trung gian <code>k = U² ÷ Q</code> tự triệt tiêu hoàn toàn, cho đáp số <code>t<sub>∥</sub> = 8 phút</code>.</p>
          <p><b>Bước 4 (Giá trị mở rộng của Cách 2 cho mạch hỗn hợp nhiều dây đốt hoặc nguồn có điện trở trong):</b> Khi đề thi Chuyên Lý nâng cấp lên 3 dây đốt mắc hỗn hợp <code>R₁ nt (R₂ ∥ R₃)</code> (hoặc dây ổ cắm có điện trở đường dây <code>r ≠ 0</code>!), học sinh dùng Cách 1 dễ lúng túng vì hiệu điện thế trên mỗi dây không còn bằng <code>U</code> nữa, trong khi kỹ thuật đặt <code>Rᵢ = k tᵢ</code> của Cách 2 biến mọi sơ đồ dây đốt phức tạp thành bài toán tính <code>R<sub>tđ</sub></code> quen thuộc trong chớp mắt!</p>
          <p>✅ <b>Chốt Bước 4:</b> Phương pháp ánh xạ điện trở <code>R = k t</code> vừa cho kết quả <code>8 phút</code> vừa mở khóa toàn bộ họ bài tập mạng dây đốt phức hợp.</p>`
      },
      {
        tab: 'Cách 3: Chuẩn hóa Năng suất "Ấm nước/phút"',
        title: 'Quy chuẩn nhiệt lượng cần đun sôi Q = 1 đơn vị ấm nước và cộng lưu lượng nhiệt mỗi phút',
        bodyHtml: `<p><b>Bước 1 (Chuẩn hóa đại lượng nhiệt lượng <code>Q = 1</code> "đơn vị ấm sôi"):</b> Vì kết quả thời gian hoàn toàn không phụ thuộc ấm nước lớn hay nhỏ (miễn là cùng một ấm nước trong cả 3 lần đun), ta chọn gói nhiệt lượng cần thiết để đưa ấm nước từ nhiệt độ đầu tới sôi làm đơn vị năng lượng chuẩn: <code>Q = 1 (ấm sôi)</code>.</p>
          <p>✅ <b>Chốt Bước 1:</b> Quy bài toán vật lí nhiệt – điện về bài toán năng suất truyền năng lượng trên thang chuẩn hóa <code>Q = 1</code>.</p>
          <p><b>Bước 2 (Tính "năng suất đun" trong <code>1 phút</code> của từng dây đốt khi cắm vào nguồn <code>U</code>):</b></p>
          <ul>
            <li>Dây đốt <code>R₁</code> đun trọn <code>1 ấm sôi</code> trong <code>12.0 phút</code> ⇒ Trong mỗi <code>1 phút</code>, dây <code>R₁</code> cung cấp được một phần nhiệt lượng là: <code>η₁ = 1 ÷ 12 (ấm sôi/phút)</code>.</li>
            <li>Dây đốt <code>R₂</code> đun trọn <code>1 ấm sôi</code> trong <code>24.0 phút</code> ⇒ Trong mỗi <code>1 phút</code>, dây <code>R₂</code> cung cấp được một phần nhiệt lượng là: <code>η₂ = 1 ÷ 24 (ấm sôi/phút)</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Xác định tốc độ cấp nhiệt chuẩn hóa của hai dây là <code>1/12</code> và <code>1/24</code> ấm sôi trên mỗi phút.</p>
          <p><b>Bước 3 (Cộng năng suất khi hai dây cùng làm việc song song độc lập dưới hiệu điện thế <code>U</code>):</b> Khi mắc song song vào ổ cắm lý tưởng hiệu điện thế <code>U</code>, dòng điện qua dây này không làm sụt áp dây kia, nên cả hai dây đồng thời bơm nhiệt vào nước đúng bằng năng suất riêng của từng dây (giống hệt bài toán hai vòi nước cùng chảy vào một bể!). Tổng phần nhiệt lượng ấm nước nhận được trong mỗi <code>1 phút</code> là:</p>
          <div class="math-block">η<sub>∥</sub> = η₁ + η₂ = <span class="m-frac"><span class="num">1</span><span class="den">12</span></span> + <span class="m-frac"><span class="num">1</span><span class="den">24</span></span> = <span class="m-frac"><span class="num">2 + 1</span><span class="den">24</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">24</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">8</span></span> (ấm sôi/phút)</div>
          <p>Mỗi phút hai dây đun được <code>1/8</code> ấm sôi, vậy để đun đủ <code>1</code> ấm sôi trọn vẹn cần thời gian:</p>
          <div class="math-block">t<sub>∥</sub> = <span class="m-frac"><span class="num">1</span><span class="den">1 ÷ 8</span></span> = 8 phút</div>
          <p>✅ <b>Chốt Bước 3:</b> Tương tự hai vòi nước chảy chung vào bể, tổng thời gian đun sôi chính xác là <code>8 phút</code>.</p>
          <p><b>Bước 4 (Cảnh báo ranh giới vật lí của phép tương tự "hai vòi nước"):</b> Phép cộng năng suất <code>1/12 + 1/24 = 1/8</code> chỉ đúng khi hai dây mắc <b>song song</b> vào nguồn áp <code>U = const</code>! (Nếu nguồn là <i>nguồn dòng không đổi <code>I = const</code></i> thay vì nguồn áp <code>U = const</code>, thì mắc nối tiếp mới giữ nguyên dòng <code>I</code> qua mỗi dây!). Việc hiểu rõ điều kiện biên <code>U = const</code> giúp học sinh không bao giờ áp dụng máy móc.</p>
          <p>✅ <b>Chốt Bước 4:</b> Cả ba cách giải đều nhất quán tuyệt đối tại đáp số <code>8 phút</code>.</p>`
      }
    ],
    finalAnswerHtml: 'Thời gian đun sôi ấm nước khi mắc song song hai dây đốt vào nguồn <code>U</code> là <code>t<sub>∥</sub> = 8 phút</code>.',
    answerCalcHtml: '<code>1 ÷ t<sub>∥</sub> = 1 ÷ t₁ + 1 ÷ t₂ = 1 ÷ 12.0 + 1 ÷ 24.0 = 3 ÷ 24.0 = 1 ÷ 8.0 ⇒ t<sub>∥</sub> = 8 phút</code>.',
    answerVerifyHtml: 'Thử lại bằng số mẫu: chọn <code>U = 120 V</code>, <code>Q = 720 kJ</code> ⇒ <code>P₁ = 720000 ÷ 720 = 1000 W</code> (<code>R₁ = 14.4 Ω</code>), <code>P₂ = 720000 ÷ 1440 = 500 W</code> (<code>R₂ = 28.8 Ω</code>); mắc song song cho <code>R<sub>∥</sub> = 9.6 Ω</code>, <code>P<sub>∥</sub> = 120² ÷ 9.6 = 1500 W</code> ⇒ <code>t<sub>∥</sub> = 720000 ÷ 1500 = 480 s = 8 phút</code> (khớp 100%).',
    trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
      <ul>
        <li><b>Bẫy 1 (Áp nhầm công thức mắc nối tiếp <code>t = t₁ + t₂</code> cho trường hợp mắc song song):</b> Cộng thẳng <code>12.0 + 24.0</code>, dẫn tới đáp số sai <code>36 phút</code> (đun bằng hai dây cùng lúc mà lại lâu hơn đun một dây!).</li>
        <li><b>Bẫy 2 (Lấy trung bình cộng hai thời gian <code>(t₁ + t₂) ÷ 2</code>):</b> Tính ngây thơ <code>(12.0 + 24.0) ÷ 2</code> ra đáp số sai <code>18 phút</code> (vẫn vô lý vì <code>18 phút &gt; 12 phút</code> của riêng dây 1!).</li>
        <li><b>Bẫy 3 (Tính đúng <code>1 ÷ t<sub>∥</sub> = 1 ÷ 8</code> nhưng quên lấy nghịch đảo cuối cùng hoặc trừ nhầm <code>1/12 − 1/24</code>):</b> Nếu trừ nhầm <code>1/12 − 1/24 = 1/24</code> sẽ ra đáp số sai <code>24 phút</code>.</li>
      </ul>`,
    mindsetHtml: `<p><b>Tư duy cốt lõi:</b> Trên lưới điện dân dụng hiệu điện thế <code>U = const</code>, thời gian đun <code>t</code> tỉ lệ thuận với điện trở bộ dây đốt (<code>t ∝ R</code>): <b>ghép nối tiếp cộng thời gian</b> (<code>t<sub>nt</sub> = t₁ + t₂</code>), <b>ghép song song cộng nghịch đảo thời gian</b> (<code>1 ÷ t<sub>∥</sub> = 1 ÷ t₁ + 1 ÷ t₂</code>).</p>`,
    exam2: {
      title: 'Định Vị Con Chạy Biến Trở Mắc Phân Áp (Chiết Áp Có Tải) Để Đèn Sáng Bình Thường',
      exam: 'Tuyển sinh vào 10 Chuyên Lý KHTN, ĐHSP & All-Russian Grade 9',
      twistSummary: 'Phân biệt hoàn toàn biến trở mắc nối tiếp (2 chốt) với biến trở mắc phân áp / chiết áp (3 chốt): dòng điện tải bóng đèn làm biến dạng tỉ lệ chia áp tuyến tính!',
      answerUnit: 'Ω',
      answerTolerance: { value: 12, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập điện trở phần R_AC của biến trở (Ω)...',
      acceptedAnswers: ['12', '12.0', '12,0'],
      statementHtml: `<p>Một biến trở con chạy có điện trở toàn phần <code>R<sub>AB</sub> = 18.0 Ω</code> được mắc theo sơ đồ <b>phân áp (chiết áp)</b> vào nguồn điện không đổi có hiệu điện thế <code>U = 12.0 V</code> (hai đầu cố định <code>A</code> và <code>B</code> của biến trở nối trực tiếp vào hai cực của nguồn điện).</p>
        <p>Giữa đầu <code>A</code> và con chạy <code>C</code> của biến trở, người ta mắc song song một bóng đèn dây tóc có ghi định mức <code>(6 V – 3 W)</code> (coi điện trở dây tóc bóng đèn không đổi theo nhiệt độ, bỏ qua điện trở dây nối). Tìm giá trị điện trở phần <code>R<sub>AC</sub></code> của biến trở để bóng đèn sáng bình thường đúng định mức (theo đơn vị Ω).</p>`,
      hints: [
        'Vẽ lại sơ đồ tương đương tường minh: con chạy C chia biến trở thành hai đoạn R_AC = x và R_CB = 18.0 − x. Bóng đèn R_đ mắc song song với R_AC, rồi cả cụm (R_AC ∥ R_đ) mắc nối tiếp với phần còn lại R_CB vào nguồn U = 12.0 V!',
        'Từ thông số định mức (6 V – 3 W), tính điện trở bóng đèn R_đ = U_đm² ÷ P_đm = 6² ÷ 3 = 12.0 Ω và cường độ dòng định mức I_đm = 0.50 A.',
        'Đèn sáng bình thường khi U_AC = 6.0 V ⇒ hiệu điện thế trên phần còn lại R_CB là U_CB = U − U_AC = 12.0 − 6.0 = 6.0 V! Vì U_AC = U_CB nên điện trở tương đương cụm (R_AC ∥ R_đ) phải bằng đúng R_CB!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Nếu chưa mắc bóng đèn (chiết áp không tải), để lấy ra <code>6.0 V</code> từ nguồn <code>12.0 V</code> ta chỉ việc kéo con chạy <code>C</code> ra đúng chính giữa biến trở (<code>R<sub>AC</sub> = 9.0 Ω</code>). Nhưng ngay khi mắc bóng đèn <code>R<sub>đ</sub> = 12.0 Ω</code> song song vào đoạn <code>AC</code>, bóng đèn "hút" thêm dòng điện và kéo điện trở tương đương của nhánh <code>AC</code> tụt xuống thấp hơn <code>R<sub>AC</sub></code> (hiện tượng <b>sụt áp chiết áp khi mang tải</b> — <i>loaded voltage divider</i>)! Muốn kéo hiệu điện thế <code>U<sub>AC</sub></code> tăng trở lại mức <code>6.0 V</code>, ta bắt buộc phải dịch con chạy <code>C</code> về phía <code>B</code> để <code>R<sub>AC</sub> &gt; 9.0 Ω</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Giải mã cấu trúc mạch hỗn hợp 3 chốt của chiết áp):</b> Đặt <code>R<sub>AC</sub> = x</code> (<code>0 &lt; x ≤ 18.0 Ω</code>) ⇒ <code>R<sub>CB</sub> = 18.0 − x</code>; cấu trúc mạch là <code>(R<sub>AC</sub> ∥ R<sub>đ</sub>) nt R<sub>CB</sub></code>.</li>
          <li><b>Mở khóa 2 (Khai thác sự đối xứng điện áp <code>6 V + 6 V = 12 V</code>):</b> Đèn sáng bình thường đòi hỏi <code>U<sub>AC</sub> = 6.0 V</code>, kéo theo <code>U<sub>CB</sub> = 12.0 − 6.0 = 6.0 V = U<sub>AC</sub></code>, suy ra ngay hai khối nối tiếp phải có điện trở bằng nhau <code>R<sub>AC∥đ</sub> = R<sub>CB</sub></code>!</li>
          <li><b>Mở khóa 3 (Giải phương trình bậc hai chọn nghiệm vật lí <code>0 &lt; x ≤ 18</code>):</b> Phương trình <code>12x ÷ (12 + x) = 18 − x</code> đưa về <code>x² + 6x − 216 = 0</code> có nghiệm nguyên đẹp <code>x = 12 Ω</code>.</li>
        </ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Tính thông số định mức của đèn &amp; Vẽ cấu trúc mạch chiết áp):</b> Tất cả đại lượng đã ở đơn vị chuẩn SI <code>(V, W, A, Ω)</code>:</p>
        <ul>
          <li>Thông số bóng đèn <code>(6 V – 3 W)</code> có điện trở không đổi: hiệu điện thế định mức <code>U<sub>đm</sub> = 6.0 V</code>, dòng điện định mức <code>I<sub>đm</sub> = P<sub>đm</sub> ÷ U<sub>đm</sub> = 3.0 ÷ 6.0 = 0.50 A</code>, và điện trở bóng đèn:</li>
        </ul>
        <div class="math-block">R<sub>đ</sub> = <span class="m-frac"><span class="num">U<sub>đm</sub>²</span><span class="den">P<sub>đm</sub></span></span> = <span class="m-frac"><span class="num">(6.0 V)²</span><span class="den">3.0 W</span></span> = 12.0 Ω</div>
        <ul>
          <li>Đặt điện trở phần biến trở giữa <code>A</code> và <code>C</code> là <code>R<sub>AC</sub> = x</code> (điều kiện vật lí: <code>0 &lt; x ≤ 18.0 Ω</code>). Phần biến trở còn lại giữa <code>C</code> và <code>B</code> có điện trở <code>R<sub>CB</sub> = R<sub>AB</sub> − x = 18.0 − x</code> (Ω).</li>
          <li>Sơ đồ mạch điện tương đương giữa hai cực nguồn <code>U = 12.0 V</code> là: <code>(R<sub>AC</sub> ∥ R<sub>đ</sub>) nt R<sub>CB</sub></code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 1:</b> Đã xác định <code>R<sub>đ</sub> = 12.0 Ω</code> và cấu trúc mạch phân áp có tải <code>(x ∥ 12.0) nt (18.0 − x)</code>.</p>
        <p><b>Bước 2 (Thiết lập điều kiện đèn sáng bình thường &amp; Phương trình cân bằng điện trở hai nửa áp):</b> Để bóng đèn mắc giữa <code>A</code> và <code>C</code> sáng bình thường đúng định mức, hiệu điện thế giữa <code>A</code> và <code>C</code> phải bằng hiệu điện thế định mức của đèn:</p>
        <div class="math-block">U<sub>AC</sub> = U<sub>đm</sub> = 6.0 V ⇒ U<sub>CB</sub> = U − U<sub>AC</sub> = 12.0 V − 6.0 V = 6.0 V</div>
        <p>Vì cụm song song <code>(R<sub>AC</sub> ∥ R<sub>đ</sub>)</code> mắc nối tiếp với đoạn <code>R<sub>CB</sub></code> (cùng dòng điện chính <code>I<sub>CB</sub></code> đi qua) mà hiệu điện thế trên chúng bằng nhau (<code>U<sub>AC</sub> = U<sub>CB</sub> = 6.0 V</code>), nên điện trở tương đương của cụm <code>(R<sub>AC</sub> ∥ R<sub>đ</sub>)</code> phải bằng đúng <code>R<sub>CB</sub></code>:</p>
        <div class="math-block">R<sub>AC∥đ</sub> = R<sub>CB</sub> ⇔ <span class="m-frac"><span class="num">R<sub>đ</sub> × x</span><span class="den">R<sub>đ</sub> + x</span></span> = 18.0 − x ⇔ <span class="m-frac"><span class="num">12 x</span><span class="den">12 + x</span></span> = 18 − x</div>
        <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong phương trình đại số xác định vị trí con chạy <code>12x ÷ (12 + x) = 18 − x</code>.</p>
        <p><b>Bước 3 (Biến đổi giải phương trình bậc hai &amp; Kiểm tra điều kiện miền <code>x</code>):</b> Quy đồng mẫu số với <code>12 + x &gt; 0</code> và khai triển tuần tự:</p>
        <div class="math-block">12 x = (12 + x)(18 − x) ⇔ 12 x = 216 + 6 x − x² ⇔ x² + 6 x − 216 = 0</div>
        <p>Phân tích đa thức thành nhân tử (hoặc tính biệt thức <code>Δ' = 3² − (−216) = 9 + 216 = 225 = 15²</code>):</p>
        <div class="math-block">(x − 12)(x + 18) = 0 ⇒ x₁ = 12.0 Ω &nbsp; (nhận, vì 0 &lt; 12.0 ≤ 18.0 Ω) &nbsp; hoặc &nbsp; x₂ = −18.0 Ω &nbsp; (loại, vì x &gt; 0)</div>
        <p>✅ <b>Chốt Bước 3:</b> Giá trị điện trở phần <code>R<sub>AC</sub></code> để bóng đèn sáng bình thường là <code>R<sub>AC</sub> = 12 Ω</code>.</p>
        <p><b>Bước 4 (Thử lại toàn bộ dòng – áp từng nhánh &amp; Kiểm tra thứ nguyên):</b></p>
        <ul>
          <li><b>Kiểm tra trực tiếp trên mạch:</b> Với <code>R<sub>AC</sub> = 12 Ω</code> và <code>R<sub>CB</sub> = 18 − 12 = 6 Ω</code>: cụm <code>R<sub>AC</sub> ∥ R<sub>đ</sub> = (12 × 12) ÷ (12 + 12) = 6 Ω</code>; điện trở toàn mạch là <code>6 + 6 = 12 Ω</code>; dòng mạch chính qua đoạn <code>CB</code> là <code>I<sub>CB</sub> = 12 V ÷ 12 Ω = 1.0 A</code>, chia đều tại nút <code>C</code> thành <code>I<sub>AC</sub> = 0.5 A</code> và <code>I<sub>đ</sub> = 0.5 A = I<sub>đm</sub></code> (<code>U<sub>AC</sub> = 6.0 V</code>)!</li>
          <li><b>So với chiết áp không tải:</b> Đúng như dự đoán vật lí, <code>R<sub>AC</sub> = 12 Ω &gt; 9 Ω</code> để bù sụt áp do tải bóng đèn gây ra.</li>
        </ul>
        <p>✅ <b>Chốt Bước 4:</b> Dòng và áp tại mọi nút khớp định luật Kirchhoff 100%; đáp số là <code>12 Ω</code>.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Áp dụng trực tiếp Định luật I Kirchhoff cho dòng điện tại nút con chạy <code>C</code>):</b> Khi đèn sáng bình thường (<code>U<sub>AC</sub> = 6.0 V</code>, <code>I<sub>đm</sub> = 0.50 A</code>), hiệu điện thế trên nhánh <code>CB</code> là <code>U<sub>CB</sub> = 12.0 − 6.0 = 6.0 V</code>. Tại nút con chạy <code>C</code>, dòng điện đi qua đoạn <code>CB</code> rẽ thành hai nhánh song song đi qua đoạn biến trở <code>AC</code> và qua bóng đèn: <code>I<sub>CB</sub> = I<sub>AC</sub> + I<sub>đm</sub></code>.</p>
        <p><b>Bước 2 (Thay biểu thức Ohm <code>I = U ÷ R</code> cho từng nhánh theo <code>x = R<sub>AC</sub></code>):</b></p>
        <div class="math-block"><span class="m-frac"><span class="num">6.0</span><span class="den">18 − x</span></span> = <span class="m-frac"><span class="num">6.0</span><span class="den">x</span></span> + 0.50 ⇔ <span class="m-frac"><span class="num">12</span><span class="den">18 − x</span></span> − <span class="m-frac"><span class="num">12</span><span class="den">x</span></span> = 1 ⇔ 12(2x − 18) = x(18 − x)</div>
        <div class="math-block">x² + 6x − 216 = 0 ⇒ x = R<sub>AC</sub> = 12 Ω</div>
        <p><b>Bước 3 (Đối chiếu Cách 1 &amp; Lợi thế khi đèn chỉ biết <code>(U<sub>đm</sub>, I<sub>đm</sub>)</code> phi tuyến):</b> Ngay cả khi bóng đèn là linh kiện phi tuyến (LED hoặc đèn sợi đốt không tuân theo định luật Ohm ở điện áp thấp, chỉ biết tại <code>6.0 V</code> đèn ăn dòng <code>0.50 A</code>), phương trình nút dòng Cách 2 vẫn đúng tuyệt đối mà không cần giả thiết điện trở đèn là hằng số!</p>`,
      finalAnswerHtml: 'Giá trị phần điện trở <code>R<sub>AC</sub></code> của biến trở để bóng đèn sáng bình thường là <code>R<sub>AC</sub> = 12 Ω</code>.',
      answerCalcHtml: '<code>R<sub>đ</sub> = 6² ÷ 3 = 12 Ω</code>; đèn sáng chuẩn ⇒ <code>U<sub>AC</sub> = U<sub>CB</sub> = 6 V ⇒ (12 R<sub>AC</sub>) ÷ (12 + R<sub>AC</sub>) = 18 − R<sub>AC</sub> ⇒ R<sub>AC</sub>² + 6 R<sub>AC</sub> − 216 = 0 ⇒ R<sub>AC</sub> = 12 Ω</code>.',
      answerVerifyHtml: 'Với <code>R<sub>AC</sub> = 12 Ω</code> thì <code>R<sub>CB</sub> = 6 Ω</code> và <code>R<sub>AC∥đ</sub> = (12 × 12) ÷ 24 = 6 Ω</code> ⇒ <code>U<sub>AC</sub> = 12.0 × 6 ÷ (6 + 6) = 6.0 V = U<sub>đm</sub></code> (đèn sáng bình thường 100%).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Dùng công thức chia áp không tải hoặc nhầm biến trở phân áp với biến trở nối tiếp</div>
        <ul>
          <li><b>Bẫy 1 (Áp công thức chia áp không tải <code>U<sub>AC</sub> ÷ U = R<sub>AC</sub> ÷ R<sub>AB</sub></code> quên dòng rẽ qua đèn):</b> Lấy <code>R<sub>AC</sub> = (6 ÷ 12) × 18.0</code>, điền đáp số sai <code>9 Ω</code> (thực tế ở <code>9 Ω</code> đèn chỉ nhận được <code>4.8 V</code> nên sáng lờ mờ!).</li>
          <li><b>Bẫy 2 (Trả lời nhầm đoạn biến trở còn lại <code>R<sub>CB</sub></code> thay vì <code>R<sub>AC</sub></code>):</b> Tính ra một đoạn <code>12 Ω</code> và một đoạn <code>6 Ω</code> nhưng ghi nhầm giá trị của <code>R<sub>CB</sub></code> thành đáp số sai <code>6 Ω</code>!</li>
          <li><b>Bẫy 3 (Vẽ nhầm sơ đồ thành biến trở 2 chốt mắc nối tiếp đơn thuần với bóng đèn):</b> Tưởng chỉ có <code>R<sub>x</sub> nt R<sub>đ</sub></code> vào <code>12 V</code> nên cho <code>R<sub>x</sub> = R<sub>đ</sub> = 12 Ω</code> vì tình cờ trùng số, hoặc lấy <code>18 − 12 = 6 Ω</code> sai bản chất hoàn toàn (nếu <code>R<sub>AB</sub> = 20 Ω</code> sẽ sai ngay!).</li>
        </ul>`
    },
    exam3: {
      title: 'Xác Định Công Suất Tỏa Nhiệt Hao Phí Ra Môi Trường Khi Đun Nước Bằng Hai Bếp Điện Khác Nhau',
      exam: 'HSG Vật Lí 9 Cấp Tỉnh, Tuyển Sinh Chuyên Lý & Russian Olympiad',
      twistSummary: 'Đưa công suất thất thoát nhiệt không đổi P_hp vào bài toán đun nước để giải thích vì sao bếp công suất giảm chưa tới một nửa (1000 W → 600 W) mà thời gian đun lại tăng gấp đôi!',
      answerUnit: 'W',
      answerTolerance: { value: 200, relTol: 0.005, absTol: 1 },
      answerPlaceholder: 'Nhập công suất hao phí nhiệt P_hp (W)...',
      acceptedAnswers: ['200', '200.0', '200,0'],
      statementHtml: `<p>Người ta đun sôi cùng một ấm nước (cùng khối lượng nước và cùng nhiệt độ phòng ban đầu) trong một căn phòng mà công suất tỏa nhiệt hao phí trung bình từ ấm nước ra không khí xung quanh giữ không đổi và bằng <code>P<sub>hp</sub></code>.</p>
        <p>Nếu dùng bếp điện thứ nhất có công suất cấp nhiệt <code>P₁ = 1000 W</code> thì đun sôi ấm nước mất thời gian <code>t₁ = 10.0 phút</code>; nếu dùng bếp điện thứ hai có công suất cấp nhiệt <code>P₂ = 600 W</code> thì đun sôi ấm nước đó mất thời gian <code>t₂ = 20.0 phút</code>. Tính công suất hao phí nhiệt <code>P<sub>hp</sub></code> (theo đơn vị W).</p>`,
      hints: [
        'Trong mỗi giây, bếp điện cung cấp năng lượng Pᵢ nhưng môi trường lấy mất P_hp, nên công suất thực sự làm nóng nước (công suất có ích) chỉ còn lại là (Pᵢ − P_hp)!',
        'Vì đun sôi cùng một lượng nước từ cùng nhiệt độ đầu nên nhiệt lượng có ích nước thu vào là như nhau ở cả hai lần: Q_ích = (P₁ − P_hp) × t₁ = (P₂ − P_hp) × t₂.',
        'Lập tỉ số t₂ ÷ t₁ = 20.0 ÷ 10.0 = 2 để giải phương trình bậc nhất cực gọn theo P_hp!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Hãy quan sát nghịch lý thú vị trong số liệu thực nghiệm: bếp 2 có công suất <code>600 W</code> lớn hơn một nửa của bếp 1 (<code>1000 W</code>), nếu không có hao phí thì bếp 2 chỉ mất <code>1000 × 10 ÷ 600 = 16.67 phút</code>, thế nhưng thực tế nó mất tới <code>20.0 phút</code>! Phần thời gian bị đội lên chính là do <b>"thuế hao phí nhiệt theo thời gian"</b> <code>P<sub>hp</sub></code>: đun càng lâu thì ấm nước phơi nóng trong không khí càng dài, tổng nhiệt lượng rò rỉ ra phòng <code>P<sub>hp</sub> · t</code> càng phình to! Thậm chí nếu dùng một chiếc bếp có <code>P ≤ P<sub>hp</sub></code>, đun suốt cả ngày nước cũng không bao giờ sôi nổi!</p>
        <ol>
          <li><b>Mở khóa 1 (Phân tách dòng công suất tức thời <code>P<sub>ích</sub> = P − P<sub>hp</sub></code>):</b> Tốc độ tăng nội năng của nước bằng công suất bếp trừ đi công suất thất thoát ra không khí.</li>
          <li><b>Mở khóa 2 (Bất biến nhiệt lượng hữu ích làm sôi nước <code>Q<sub>ích</sub></code>):</b> Cùng khối lượng nước <code>m</code> và cùng độ tăng nhiệt độ <code>ΔT</code> nên <code>Q<sub>ích</sub> = (P₁ − P<sub>hp</sub>) t₁ = (P₂ − P<sub>hp</sub>) t₂</code>.</li>
          <li><b>Mở khóa 3 (Khử đơn vị thời gian qua tỉ số <code>t₂ ÷ t₁ = 2</code>):</b> Giải phương trình tuyến tính <code>1000 − P<sub>hp</sub> = 2(600 − P<sub>hp</sub>)</code> tìm ngay <code>P<sub>hp</sub></code>.</li>
        </ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị &amp; Xác định quan hệ công suất tức thời):</b> Hai công suất bếp đã cho theo đơn vị chuẩn SI <code>W</code> (<code>J/s</code>), hai thời gian đun cho theo cùng đơn vị <code>phút</code> (<code>t₁ = 10.0 phút = 600 s</code>, <code>t₂ = 20.0 phút = 1200 s</code>):</p>
        <ul>
          <li>Bếp 1: công suất toàn phần <code>P₁ = 1000 W</code>, thời gian đun sôi <code>t₁ = 10.0 phút = 600 s</code>.</li>
          <li>Bếp 2: công suất toàn phần <code>P₂ = 600 W</code>, thời gian đun sôi <code>t₂ = 20.0 phút = 1200 s</code>.</li>
          <li>Công suất nhiệt hao phí trung bình ra môi trường không đổi trong cả hai lần đun là <code>P<sub>hp</sub></code> (điều kiện vật lí để nước sôi được: <code>0 ≤ P<sub>hp</sub> &lt; P₂ = 600 W</code>).</li>
        </ul>
        <p>✅ <b>Chốt Bước 1:</b> Đã chuẩn hóa toàn bộ dữ kiện về hệ SI <code>(W, s, J)</code> và khóa điều kiện tồn tại nghiệm sôi <code>P<sub>hp</sub> &lt; 600 W</code>.</p>
        <p><b>Bước 2 (Thiết lập phương trình bảo toàn năng lượng nhiệt cho hai lần đun):</b> Theo định luật bảo toàn năng lượng, trong thời gian đun <code>t</code>, tổng nhiệt lượng bếp cung cấp (<code>P · t</code>) bằng tổng nhiệt lượng có ích nước thu vào để tăng nhiệt độ tới sôi (<code>Q<sub>ích</sub></code>) cộng với nhiệt lượng thất thoát ra không khí (<code>P<sub>hp</sub> · t</code>):</p>
        <div class="math-block">P × t = Q<sub>ích</sub> + P<sub>hp</sub> × t ⇒ Q<sub>ích</sub> = (P − P<sub>hp</sub>) × t</div>
        <p>Vì cả hai lần đều đun sôi cùng một lượng nước từ cùng nhiệt độ phòng nên <code>Q<sub>ích</sub></code> ở hai lần hoàn toàn bằng nhau:</p>
        <div class="math-block">(P₁ − P<sub>hp</sub>) × t₁ = (P₂ − P<sub>hp</sub>) × t₂</div>
        <p>✅ <b>Chốt Bước 2:</b> Thiết lập xong phương trình cân bằng nhiệt lượng hữu ích <code>(P₁ − P<sub>hp</sub>) t₁ = (P₂ − P<sub>hp</sub>) t₂</code>.</p>
        <p><b>Bước 3 (Biến đổi đại số tuần tự &amp; Thay số tìm <code>P<sub>hp</sub></code>):</b> Chia cả hai vế của phương trình cho <code>t₁ &gt; 0</code> với tỉ số thời gian <code>t₂ ÷ t₁ = 20.0 phút ÷ 10.0 phút = 2</code>:</p>
        <div class="math-block">P₁ − P<sub>hp</sub> = <span class="m-frac"><span class="num">t₂</span><span class="den">t₁</span></span> × (P₂ − P<sub>hp</sub>) = 2 × (P₂ − P<sub>hp</sub>) = 2 P₂ − 2 P<sub>hp</sub></div>
        <p>Chuyển <code>−2 P<sub>hp</sub></code> sang vế trái và chuyển <code>P₁</code> sang vế phải:</p>
        <div class="math-block">2 P<sub>hp</sub> − P<sub>hp</sub> = 2 P₂ − P₁ ⇒ P<sub>hp</sub> = 2 × 600 W − 1000 W = 1200 W − 1000 W = 200 W</div>
        <p>✅ <b>Chốt Bước 3:</b> Công suất tỏa nhiệt hao phí ra môi trường là <code>P<sub>hp</sub> = 200 W</code> (thỏa mãn chặt chẽ <code>200 W &lt; 600 W</code>).</p>
        <p><b>Bước 4 (Tính kiểm chứng nhiệt lượng thực của nước <code>Q<sub>ích</sub></code> &amp; Hiệu suất từng bếp):</b></p>
        <ul>
          <li><b>Kiểm tra nhiệt lượng <code>Q<sub>ích</sub></code> theo hai nhánh độc lập:</b> Ở lần 1: <code>Q<sub>ích</sub> = (1000 − 200) W × 600 s = 480000 J = 480 kJ</code> (tương đương đun sôi khoảng <code>1.43 lít</code> nước từ <code>20 °C</code> lên <code>100 °C</code> — con số cực kỳ thực tế!). Ở lần 2: <code>Q<sub>ích</sub> = (600 − 200) W × 1200 s = 480000 J = 480 kJ</code> — khớp tuyệt đối!</li>
          <li><b>Hiệu suất đun:</b> Bếp mạnh đạt hiệu suất <code>800 ÷ 1000 = 80%</code>, trong khi bếp yếu đun lâu chỉ đạt hiệu suất <code>400 ÷ 600 = 66.7%</code> (tiết lộ bài học tiết kiệm điện: đun bếp công suất cao giúp giảm thời gian thất thoát nhiệt và tốn ít điện năng kWh hơn!).</li>
        </ul>
        <p>✅ <b>Chốt Bước 4:</b> Đối chiếu năng lượng <code>480 kJ</code> ở cả hai lần đun khẳng định đáp số <code>200 W</code> chính xác 100%.</p>`,
      secondWayHtml: `<p><b>Bước 1 (Tính tổng điện năng tiêu thụ của hai bếp ra Jun và lấy hiệu vi sai <code>ΔA = A₂ − A₁</code>):</b> Đổi <code>t₁ = 600 s</code> và <code>t₂ = 1200 s</code>. Tổng điện năng bếp 1 đã phát ra là <code>A₁ = P₁ t₁ = 1000 W × 600 s = 600000 J</code>; tổng điện năng bếp 2 đã phát ra là <code>A₂ = P₂ t₂ = 600 W × 1200 s = 720000 J</code>.</p>
        <p><b>Bước 2 (Giải mã ý nghĩa vật lí của phần điện năng tốn thêm <code>ΔA = 120000 J</code>):</b> Vì nước nhận cùng một nhiệt lượng <code>Q<sub>ích</sub></code> trong cả hai lần (<code>A₁ = Q<sub>ích</sub> + P<sub>hp</sub> t₁</code> và <code>A₂ = Q<sub>ích</sub> + P<sub>hp</sub> t₂</code>), nên khi lấy <code>A₂ − A₁</code>, phần <code>Q<sub>ích</sub></code> tự triệt tiêu! Toàn bộ <code>120000 J</code> điện năng mà bếp 2 tiêu tốn nhiều hơn bếp 1 chính là <b>nhiệt lượng rò rỉ ra không khí trong khoảng thời gian đun kéo dài thêm <code>Δt = t₂ − t₁ = 1200 − 600 = 600 s</code></b>:</p>
        <div class="math-block">P<sub>hp</sub> = <span class="m-frac"><span class="num">A₂ − A₁</span><span class="den">t₂ − t₁</span></span> = <span class="m-frac"><span class="num">720000 J − 600000 J</span><span class="den">1200 s − 600 s</span></span> = <span class="m-frac"><span class="num">120000 J</span><span class="den">600 s</span></span> = 200 W</div>
        <p><b>Bước 3 (Đối chiếu Cách 1 &amp; Vẻ đẹp vi sai thực nghiệm):</b> Công thức <code>P<sub>hp</sub> = ΔA ÷ Δt</code> ở Cách 2 chính là hệ số góc của đường thẳng thực nghiệm <code>A(t) = Q<sub>ích</sub> + P<sub>hp</sub> t</code> trong các bài thi thực hành Olympic Vật lí!</p>`,
      finalAnswerHtml: 'Công suất tỏa nhiệt hao phí từ ấm nước ra môi trường là <code>P<sub>hp</sub> = 200 W</code>.',
      answerCalcHtml: '<code>(P₁ − P<sub>hp</sub>) t₁ = (P₂ − P<sub>hp</sub>) t₂</code> với <code>t₂ = 2 t₁</code> ⇒ <code>1000 − P<sub>hp</sub> = 2(600 − P<sub>hp</sub>) ⇒ P<sub>hp</sub> = 1200 − 1000 = 200 W</code>.',
      answerVerifyHtml: 'Thử lại nhiệt lượng có ích: lần 1 thu <code>(1000 − 200) × 10 = 8000 W·phút</code>; lần 2 thu <code>(600 − 200) × 20 = 8000 W·phút</code> (bằng nhau tuyệt đối!).',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhầm công suất có ích với công suất hao phí hoặc lấy hiệu P₁ − P₂</div>
        <ul>
          <li><b>Bẫy 1 (Lấy hiệu hai công suất bếp <code>P₁ − P₂</code> làm công suất hao phí):</b> Trừ thẳng <code>1000 − 600</code>, điền đáp số sai <code>400 W</code> (vô tình trùng với công suất có ích ở lần đun thứ hai!).</li>
          <li><b>Bẫy 2 (Trả lời nhầm công suất có ích ở lần đun thứ nhất <code>P₁ − P<sub>hp</sub></code>):</b> Giải ra <code>P<sub>hp</sub> = 200 W</code> nhưng lại điền <code>1000 − 200</code> thành đáp số sai <code>800 W</code>.</li>
          <li><b>Bẫy 3 (Cộng dấu <code>P + P<sub>hp</sub></code> thay vì trừ <code>P − P<sub>hp</sub></code> trong phương trình nhiệt):</b> Viết sai <code>(1000 + P<sub>hp</sub>) × 10 = (600 + P<sub>hp</sub>) × 20</code> ra giá trị âm <code>−200 W</code> rồi bỏ dấu trừ, hoặc chia đôi sai thành <code>100 W</code>!</li>
        </ul>`
    },
    exam4: {
      title: 'Số Bóng Đèn Tối Đa Thắp Sáng Bình Thường Từ Một Nguồn Điện Thực Có Điện Trở Trong',
      exam: 'Tuyển sinh vào 10 Chuyên Lý KHTN, Chuyên Phan Bội Châu & Kvant',
      twistSummary: 'Kết hợp định lý cực đại công suất mạch ngoài P_max = E² ÷ (4r) với bài toán kiểm định nghiệm nguyên dương (m dãy × n đèn) bắt buộc của mạng đèn đối xứng.',
      answerUnit: 'bóng',
      answerTolerance: { value: 24, relTol: 0, absTol: 0 },
      answerPlaceholder: 'Nhập số bóng đèn tối đa thắp sáng bình thường...',
      acceptedAnswers: ['24'],
      statementHtml: `<p>Cho một nguồn điện một chiều có suất điện động không đổi <code>E = 24.0 V</code> và điện trở trong <code>r = 2.0 Ω</code>. Người ta dùng nguồn điện này để thắp sáng một bộ gồm các bóng đèn dây tóc giống hệt nhau, mỗi bóng có ghi định mức <code>(6 V – 3 W)</code>, được mắc thành mạng đối xứng gồm <code>m</code> dãy song song, mỗi dãy có <code>n</code> bóng đèn ghép nối tiếp (tổng số bóng đèn là <code>N = m × n</code>, với <code>m, n</code> là các số nguyên dương).</p>
        <p>Bỏ qua điện trở các dây nối. Hỏi nguồn điện này có thể thắp sáng <b>bình thường đúng định mức</b> tối đa bao nhiêu bóng đèn?</p>`,
      hints: [
        'Mỗi bóng đèn sáng bình thường tiêu thụ đúng công suất định mức P₀ = 3.0 W (với U₀ = 6.0 V, I₀ = 0.50 A, R₀ = 12.0 Ω), nên N bóng đèn sáng bình thường tiêu thụ tổng công suất mạch ngoài P_ngoài = N × 3.0 W!',
        'Công suất mạch ngoài cực đại mà nguồn điện (E = 24.0 V, r = 2.0 Ω) có thể cung cấp là P_ngoài,max = E² ÷ (4r) = 24² ÷ (4 × 2) = 72.0 W ⇒ chặn trên N ≤ 72.0 ÷ 3.0 = 24 bóng!',
        'CẨN THẬN: Chặn trên N ≤ 24 mới chỉ là điều kiện cần! Bạn bắt buộc phải kiểm tra xem tại điểm cực đại (R_ngoài = r = 2.0 Ω, U_ngoài = E ÷ 2 = 12.0 V, I = 6.0 A) có tồn tại cặp số NGUYÊN DƯƠNG (m, n) thỏa mãn hay không!'
      ],
      thinkingHtml: `<p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao nguồn có suất điện động <code>24 V</code> mà không thể thắp sáng 100 bóng đèn <code>6 V</code> mắc song song? Bởi mỗi dãy đèn mắc thêm sẽ hút thêm dòng điện <code>0.5 A</code> chạy qua điện trở trong <code>r = 2.0 Ω</code> của nguồn, gây sụt áp nội bộ <code>I · r</code> làm điện áp hai cực nguồn <code>U = E − I r</code> tụt giảm! Vật lí của nguồn điện thực có một giới hạn trần tuyệt đối: công suất lớn nhất mà nguồn có thể truyền ra mạch ngoài đạt được khi phối hợp trở kháng <code>R<sub>ngoài</sub> = r</code> (lúc đó <code>U<sub>ngoài</sub> = E ÷ 2 = 12.0 V</code> và <code>P<sub>max</sub> = E² ÷ (4r) = 72.0 W</code>). Trong các bài thi Olympic, bước quyết định điểm tối đa là <b>kiểm định tính nguyên của <code>(m, n)</code></b>: nếu <code>E ÷ 2</code> không chia hết cho <code>U₀</code> thì cực đại lý thuyết không đạt được và phải lùi về nghiệm nguyên lân cận!</p>
        <ol>
          <li><b>Mở khóa 1 (Liên hệ số bóng đèn sáng bình thường với công suất mạch ngoài):</b> Vì không có biến trở phụ hao phí ở mạch ngoài, <code>P<sub>ngoài</sub> = N · P₀ = 3 N (W)</code>.</li>
          <li><b>Mở khóa 2 (Đánh giá chặn trên bằng định lý công suất cực đại của nguồn):</b> <code>P<sub>ngoài</sub> = E I − I² r ≤ E² ÷ (4r) = 72.0 W ⇒ N ≤ 24</code>.</li>
          <li><b>Mở khóa 3 (Kiểm định nghiệm nguyên dương <code>m, n ∈ ℕ*</code> tại điểm phối hợp trở kháng):</b> Kiểm tra <code>n = U<sub>ngoài</sub> ÷ U₀ = 12 ÷ 6 = 2</code> và <code>m = I ÷ I₀ = 6 ÷ 0.5 = 12</code> đều nguyên dương hoàn hảo!</li>
        </ol>`,
      solutionHtml: `<p><b>Bước 1 (Tóm tắt dữ kiện, Tính thông số định mức mỗi bóng đèn &amp; Điều kiện mạng đối xứng):</b> Tất cả đại lượng đã cho theo đơn vị chuẩn SI <code>(V, W, A, Ω)</code>:</p>
        <ul>
          <li>Nguồn điện thực: suất điện động <code>E = 24.0 V</code>, điện trở trong <code>r = 2.0 Ω</code>.</li>
          <li>Mỗi bóng đèn <code>(6 V – 3 W)</code> khi sáng bình thường có: hiệu điện thế <code>U₀ = 6.0 V</code>, công suất <code>P₀ = 3.0 W</code>, cường độ dòng điện <code>I₀ = P₀ ÷ U₀ = 3.0 ÷ 6.0 = 0.50 A</code> và điện trở <code>R₀ = U₀ ÷ I₀ = 12.0 Ω</code>.</li>
          <li>Mạng đối xứng gồm <code>m</code> dãy song song, mỗi dãy có <code>n</code> bóng nối tiếp (<code>m, n ∈ ℕ*</code>): tổng số đèn là <code>N = m × n</code>. Để tất cả <code>N</code> bóng đều sáng bình thường đúng định mức, hiệu điện thế mạch ngoài phải bằng <code>U = n U₀ = 6.0 n (V)</code> và cường độ dòng điện mạch chính phải bằng <code>I = m I₀ = 0.50 m (A)</code>.</li>
        </ul>
        <p>✅ <b>Chốt Bước 1:</b> Đã xác lập thông số từng đèn <code>(U₀ = 6 V, I₀ = 0.5 A, P₀ = 3 W)</code> và điều kiện biên nguyên dương của mạng <code>N = m × n</code>.</p>
        <p><b>Bước 2 (Chứng minh bất đẳng thức cực đại công suất mạch ngoài &amp; Tìm chặn trên của <code>N</code>):</b> Tổng công suất điện tiêu thụ ở mạch ngoài chính là tổng công suất định mức của <code>N</code> bóng đèn sáng bình thường: <code>P<sub>ngoài</sub> = N × P₀</code>. Mặt khác, theo định luật bảo toàn năng lượng trên toàn mạch (<code>E = U + I r ⇒ U = E − I r</code>), công suất mạch ngoài biểu diễn theo dòng điện chính <code>I</code> là tam thức bậc hai:</p>
        <div class="math-block">P<sub>ngoài</sub> = U × I = E I − r I² = <span class="m-frac"><span class="num">E²</span><span class="den">4r</span></span> − r × (I − <span class="m-frac"><span class="num">E</span><span class="den">2r</span></span>)² ≤ <span class="m-frac"><span class="num">E²</span><span class="den">4r</span></span></div>
        <p>Thay <code>E = 24.0 V</code> và <code>r = 2.0 Ω</code> để tính công suất mạch ngoài cực đại mà nguồn có thể cung cấp:</p>
        <div class="math-block">P<sub>ngoài,max</sub> = <span class="m-frac"><span class="num">(24.0 V)²</span><span class="den">4 × 2.0 Ω</span></span> = <span class="m-frac"><span class="num">576</span><span class="den">8.0</span></span> = 72.0 W</div>
        <p>Từ <code>N × P₀ ≤ P<sub>ngoài,max</sub></code> với <code>P₀ = 3.0 W</code>, ta suy ra chặn trên lý thuyết cho tổng số bóng đèn:</p>
        <div class="math-block">N ≤ <span class="m-frac"><span class="num">72.0 W</span><span class="den">3.0 W/bóng</span></span> = 24 bóng</div>
        <p>✅ <b>Chốt Bước 2:</b> Đánh giá được chặn trên tuyệt đối <code>N ≤ 24 bóng</code>, dấu bằng xảy ra khi và chỉ khi <code>I = E ÷ (2r) = 6.0 A</code> và <code>U = E ÷ 2 = 12.0 V</code> (phối hợp trở kháng <code>R<sub>ngoài</sub> = r = 2.0 Ω</code>).</p>
        <p><b>Bước 3 (Kiểm định sự tồn tại của nghiệm nguyên dương <code>(m, n)</code> đạt dấu bằng):</b> Tại trạng thái công suất cực đại (<code>U = 12.0 V</code> và <code>I = 6.0 A</code>), ta giải tìm số đèn nối tiếp trên mỗi dãy <code>n</code> và số dãy song song <code>m</code>:</p>
        <div class="math-block">n = <span class="m-frac"><span class="num">U</span><span class="den">U₀</span></span> = <span class="m-frac"><span class="num">12.0 V</span><span class="den">6.0 V</span></span> = 2 &nbsp; (số nguyên dương hợp lệ!)</div>
        <div class="math-block">m = <span class="m-frac"><span class="num">I</span><span class="den">I₀</span></span> = <span class="m-frac"><span class="num">6.0 A</span><span class="den">0.50 A</span></span> = 12 &nbsp; (số nguyên dương hợp lệ!)</div>
        <p>Vì cả <code>n = 2</code> và <code>m = 12</code> đều là các số nguyên dương nên dấu bằng thực sự đạt được với cấu hình <code>12 dãy song song, mỗi dãy gồm 2 bóng nối tiếp</code>:</p>
        <div class="math-block">N<sub>max</sub> = m × n = 12 × 2 = 24 bóng</div>
        <p>✅ <b>Chốt Bước 3:</b> Số bóng đèn tối đa thắp sáng bình thường được là <code>24</code> (<code>24 bóng</code>).</p>
        <p><b>Bước 4 (Thử lại bằng Định luật Ohm cho toàn mạch trên cấu hình <code>12 × 2</code>):</b></p>
        <ul>
          <li>Mỗi dãy gồm <code>2</code> đèn nối tiếp có điện trở <code>R<sub>dãy</sub> = 2 × 12.0 = 24.0 Ω</code>; gồm <code>12</code> dãy song song nên điện trở tương đương mạch ngoài là <code>R<sub>ngoài</sub> = 24.0 ÷ 12 = 2.0 Ω</code> (trùng khít <code>r = 2.0 Ω</code>!).</li>
          <li>Dòng điện mạch chính: <code>I = E ÷ (R<sub>ngoài</sub> + r) = 24.0 ÷ (2.0 + 2.0) = 6.0 A</code> ⇒ Dòng qua mỗi dãy đèn là <code>6.0 ÷ 12 = 0.50 A = I₀</code>, mọi bóng đèn đều sáng chuẩn định mức!</li>
        </ul>
        <p>✅ <b>Chốt Bước 4:</b> Phép thử toàn mạch <code>R<sub>ngoài</sub> = r = 2.0 Ω</code> khớp hoàn hảo; đáp số chuẩn là <code>24</code> (<code>24 bóng</code>).</p>`,
      secondWayHtml: `<p><b>Bước 1 (Thiết lập phương trình nghiệm nguyên trực tiếp từ Định luật Ohm toàn mạch <code>E = U + I r</code>):</b> Thay trực tiếp điều kiện sáng bình thường của mạng đối xứng <code>U = n U₀ = 6 n</code> và <code>I = m I₀ = 0.5 m</code> vào phương trình <code>E = U + I r</code> (với <code>E = 24 V, r = 2 Ω</code>):</p>
        <div class="math-block">24 = 6 n + (0.5 m) × 2 ⇔ 6 n + m = 24 ⇒ m = 24 − 6 n = 6(4 − n)</div>
        <p><b>Bước 2 (Quét trọn vẹn tập nghiệm nguyên dương hữu hạn <code>n ∈ {1, 2, 3}</code>):</b> Vì <code>m ≥ 1</code> và <code>n ≥ 1</code> là các số nguyên dương nên <code>4 − n ≥ 1 ⇔ 1 ≤ n ≤ 3</code>! Toàn bộ bài toán chỉ có duy nhất <b>3 cách mắc khả dĩ</b> trên đời để đèn sáng bình thường:</p>
        <ul>
          <li><code>n = 1</code> đèn/dãy ⇒ <code>m = 18</code> dãy ⇒ <code>N = 1 × 18 = 18 bóng</code>;</li>
          <li><code>n = 2</code> đèn/dãy ⇒ <code>m = 12</code> dãy ⇒ <code>N = 2 × 12 = 24 bóng</code> (<b>cực đại!</b>);</li>
          <li><code>n = 3</code> đèn/dãy ⇒ <code>m = 6</code> dãy ⇒ <code>N = 3 × 6 = 18 bóng</code>.</li>
        </ul>
        <p><b>Bước 3 (Đối chiếu Cách 1 &amp; Sự tổng quát tuyệt đối của Cách 2):</b> Nếu đề đổi suất điện động thành <code>E = 20 V</code> (lúc đó <code>P<sub>max</sub> ÷ P₀ = 50 ÷ 3 = 16.67</code> không nguyên và <code>U = 10 V</code> không chia hết cho <code>6 V</code>!), Cách 2 với phương trình nguyên <code>6n + m = 20</code> vẫn liệt kê chính xác tuyệt đối nghiệm tối ưu (<code>n = 2, m = 8 ⇒ N = 16 bóng</code>) mà không bao giờ mắc bẫy làm tròn sai!</p>`,
      finalAnswerHtml: 'Nguồn điện có thể thắp sáng bình thường tối đa <code>24</code> bóng đèn (<code>24 bóng</code>, mắc thành <code>12</code> dãy song song, mỗi dãy <code>2</code> bóng nối tiếp).',
      answerCalcHtml: '<code>P<sub>ngoài,max</sub> = E² ÷ (4r) = 24² ÷ (4 × 2) = 72 W ⇒ N<sub>max</sub> = 72 ÷ 3 = 24 bóng</code> (đạt được tại <code>n = 12 ÷ 6 = 2</code>, <code>m = 6 ÷ 0.5 = 12</code>).',
      answerVerifyHtml: 'Kiểm tra trọn 3 nghiệm nguyên của <code>6n + m = 24</code>: <code>(n=1, m=18 → 18 bóng)</code>, <code>(n=2, m=12 → 24 bóng)</code>, <code>(n=3, m=6 → 18 bóng)</code> ⇒ giá trị lớn nhất chắc chắn là <code>24 bóng</code>.',
      altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Bỏ quên sụt áp trên điện trở trong r hoặc nhầm số dãy m với tổng số đèn N</div>
        <ul>
          <li><b>Bẫy 1 (Nhầm công suất cực đại mạch ngoài <code>E² ÷ (4r)</code> thành <code>E² ÷ (2r)</code> hoặc <code>E² ÷ r</code>):</b> Tính sai <code>P<sub>max</sub> = 24² ÷ 4 = 144 W</code> rồi chia <code>3 W</code>, dẫn tới đáp số sai gấp đôi là <code>48 bóng</code>!</li>
          <li><b>Bẫy 2 (Chọn ngây thơ mỗi dãy nối tiếp <code>n = E ÷ U₀ = 24 ÷ 6 = 4 bóng</code> như nguồn lý tưởng <code>r = 0</code>):</b> Với <code>n = 4</code> thì <code>U = 24 V = E ⇒ I = 0 ⇒ m = 0</code> (không thắp sáng được bóng nào!), hoặc lùi đại về <code>n = 3, m = 6</code> điền đáp số chưa tối ưu là <code>18 bóng</code>!</li>
          <li><b>Bẫy 3 (Trả lời nhầm số dãy song song <code>m = 12</code> thay vì tổng số bóng đèn <code>N = m × n</code>):</b> Giải đúng <code>m = 12, n = 2</code> nhưng lại điền <code>12 bóng</code> vào ô đáp số!</li>
        </ul>`
    }
  };

  /* ========================================================================
     BÁCH KHOA ĐỊNH LUẬT (ENCYCLOPEDIA) CHO CHUYÊN ĐỀ 113 (L1) & 209..211 (L2)
     ======================================================================== */
  var ENCYC_L1 = {
    '113': {
      name: 'Thiên Văn Đo Đạc Cổ Điển – Hiện Đại: Cung Kinh Tuyến Eratosthenes, Giao Hội Tuần Trăng & Buồng Tối',
      formulaHtml: 'C = s × <span class="m-frac"><span class="num">360°</span><span class="den">α</span></span> &nbsp; • &nbsp; <span class="m-frac"><span class="num">1</span><span class="den">T<sub>gh</sub></span></span> = <span class="m-frac"><span class="num">1</span><span class="den">T₁</span></span> − <span class="m-frac"><span class="num">1</span><span class="den">T₂</span></span> &nbsp; • &nbsp; Δt = <span class="m-frac"><span class="num">2d</span><span class="den">c</span></span> &nbsp; • &nbsp; <span class="m-frac"><span class="num">D</span><span class="den">R</span></span> = <span class="m-frac"><span class="num">d</span><span class="den">L</span></span>',
      symbolsHtml: '<code>C</code>: chu vi kinh tuyến Trái Đất (km); <code>s</code>: độ dài cung Bắc – Nam (km); <code>α</code>: độ chênh góc bóng nắng đồng thời (°); <code>T₁, T₂</code>: chu kỳ sao của thiên thể trong và ngoài (<code>T₁ &lt; T₂</code>); <code>T<sub>gh</sub></code>: chu kỳ giao hội; <code>1 AU = 1.50 × 10⁸ km</code>; <code>c = 3.00 × 10⁵ km/s</code>.',
      operationHtml: 'Nhờ khoảng cách Mặt Trời rất lớn so với bán kính hành tinh, chùm tia sáng tới Trái Đất là chùm song song tạo chuẩn phương hướng tuyệt đối để đo độ cong mặt cầu. Trong hệ nhiều thiên thể quay đồng phẳng cùng chiều, chu kỳ lặp lại cấu hình thẳng hàng phụ thuộc vào hiệu tốc độ góc tương đối <code>(ω₁ − ω₂)</code>, còn kích thước tuyến tính ngôi sao được đo gián tiếp qua đường kính góc biểu kiến <code>θ = d ÷ L = D ÷ R</code>.',
      applicationsHtml: 'Trắc địa vệ tinh GPS và định nghĩa lịch sử của đơn vị mét, biên soạn lịch Âm – Dương (chu kỳ tuần trăng và nhật/nguyệt thực), định vị – điều khiển tự hành tàu thăm dò không gian sâu (Mars Rovers) và kính thiên văn quang học.',
      examFormulas: {
        '1': '<b>Bài 1:</b> Thí nghiệm Eratosthenes: tia nắng song song biến góc lệch bóng cọc <code>α</code> thành góc ở tâm <code>∠SOA = α</code>, suy ra <code>C = s × (360° ÷ α)</code>.',
        '2': '<b>Bài 2:</b> Chu kỳ giao hội tuần trăng (hai thiên thể quay cùng chiều): <code>1 ÷ T<sub>gh</sub> = 1 ÷ T₁ − 1 ÷ T₂ ⇒ T<sub>gh</sub> = (T₁ T₂) ÷ (T₂ − T₁)</code>.',
        '3': '<b>Bài 3:</b> Liên lạc vô tuyến khứ hồi lúc xung đối gần nhất: <code>d = r₂ − r₁</code> (đổi <code>AU → km</code>) và nhân đôi quãng đường <code>Δt = 2d ÷ c</code>.',
        '4': '<b>Bài 4:</b> Buồng tối lỗ kim (camera obscura): tam giác đồng dạng đối đỉnh qua lỗ kim cho <code>D = R × (d ÷ L)</code> (nhớ đồng bộ đơn vị của <code>d</code> và <code>L</code>).'
      }
    }
  };

  var ENCYC_L2 = {
    '209': {
      name: 'Cân Bằng Tĩnh Học Vật Rắn Phẳng: Quy Tắc Mômen, Định Lý Ba Lực Đồng Quy & Khối Lượng Âm',
      formulaHtml: '∑<span class="m-vec">F</span> = <span class="m-vec">0</span> &nbsp; • &nbsp; ∑M<sub>/O</sub> = 0 &nbsp; • &nbsp; x<sub>G</sub> = <span class="m-frac"><span class="num">S₀ x₀ − S₁ x₁</span><span class="den">S₀ − S₁</span></span> &nbsp; • &nbsp; F<sub>lật,min</sub> = m g <span class="m-frac"><span class="num">b</span><span class="den">2h</span></span>',
      symbolsHtml: '<code>M = F · d</code>: mômen lực đối với trục quay (N·m), với <code>d</code> là cánh tay đòn vuông góc từ trục quay tới giá của lực (m); <code>μ</code>: hệ số ma sát nghỉ; <code>S₀, S₁</code>: diện tích bản nguyên và phần bị khoét; <code>x₀, x₁</code>: tọa độ trọng tâm từng phần trên trục đối xứng.',
      operationHtml: 'Một vật rắn phẳng đứng yên cân bằng khi tổng hình chiếu lực lên hai trục vuông góc bằng không và tổng đại số mômen lực quanh một trục bất kỳ bằng không (nếu chỉ chịu 3 lực không song song thì giá của chúng phải đồng quy tại một điểm). Ở ngưỡng bắt đầu lật khối hộp, phản lực mặt sàn dồn hết về cạnh mép lật; với vật thể khoét lỗ, phần rỗng tương đương một vật chồng khít mang khối lượng âm.',
      applicationsHtml: 'Tính toán an toàn chống trượt thang công trình, thiết kế chân đế chống lật cho cần cẩu tháp và ô tô tải, cân tải trọng máy bay/dầm cầu bằng kích đa điểm và cân bằng động chi tiết cơ khí khoét lỗ nhẹ hóa.',
      examFormulas: {
        '1': '<b>Bài 1:</b> Thang đồng chất tựa tường nhẵn: lấy mômen quanh chân thang <code>A</code> cho <code>N<sub>B</sub> = mg ÷ (2 tan α)</code>, kết hợp <code>f<sub>msn</sub> = N<sub>B</sub> ≤ μ mg ⇒ μ<sub>min</sub> = 1 ÷ (2 tan α)</code>.',
        '2': '<b>Bài 2:</b> Bản phẳng đồng chất khoét lỗ: gắn trục dọc đường nối hai tâm, áp công thức diện tích âm <code>OG = |S₀ x₀ − S₁ x₁| ÷ (S₀ − S₁)</code>.',
        '3': '<b>Bài 3:</b> Lật khối hộp chữ nhật quanh mép đáy <code>K</code>: dồn phản lực sàn về <code>K</code>, cân bằng mômen <code>F<sub>min</sub> h = mg (b ÷ 2)</code>.',
        '4': '<b>Bài 4:</b> Nâng nhẹ lần lượt hai đầu thanh không đồng chất: cộng hai phương trình mômen cho <code>P = F<sub>A</sub> + F<sub>B</sub></code> và tỉ lệ nghịch <code>AG = (F<sub>B</sub> ÷ P) L</code>.'
      }
    },
    '210': {
      name: 'Quang Hình Học Hệ Gương Phẳng: Đòn Bẩy Quang Học 2φ, Vận Tốc Ảnh Động & Trải Phẳng Tia Fermat',
      formulaHtml: 'θ<sub>px</sub> = 2φ &nbsp; • &nbsp; v<sub>ảnh</sub> = 2 v<sub>G</sub> − v<sub>vật</sub> &nbsp; • &nbsp; N = <span class="m-frac"><span class="num">360°</span><span class="den">α</span></span> − 1 &nbsp; • &nbsp; L<sub>khép kín</sub> = 2 OS sin α',
      symbolsHtml: '<code>φ</code>: góc quay gương phẳng; <code>θ<sub>px</sub></code>: góc quay tia phản xạ khi tia tới cố định; <code>v<sub>vật</sub>, v<sub>G</sub>, v<sub>ảnh</sub></code>: vận tốc đại số vuông góc mặt gương đối với đất; <code>α</code>: góc nhị diện giữa hai gương; <code>OS</code>: khoảng cách từ điểm sáng đến giao tuyến hai gương.',
      operationHtml: 'Gương phẳng tạo ảnh ảo đối xứng hoàn toàn với vật qua mặt phẳng gương. Do mặt gương luôn là trung điểm đoạn vật – ảnh và pháp tuyến gắn cứng với gương, mọi góc quay của gương được nhân đôi trên tia phản xạ và vận tốc pháp tuyến của gương được nhân đôi trong biểu thức vận tốc ảnh. Với hệ nhiều gương cắt nhau tại <code>O</code>, mọi thế hệ ảnh đều nằm trên đường tròn tâm <code>O</code> bán kính <code>OS</code>, cho phép trải thẳng đường gấp khúc tia sáng thành một đoạn thẳng duy nhất.',
      applicationsHtml: 'Cân xoắn Cavendish và kính hiển vi lực nguyên tử AFM (đòn bẩy quang học), hệ quét laser LIDAR xe tự hành, kính tiềm vọng, kính vạn hoa và buồng cộng hưởng quang học đa gương.',
      examFormulas: {
        '1': '<b>Bài 1:</b> Tia tới cố định vuông góc màn cách gương đoạn <code>D</code>: gương quay góc <code>φ</code> làm tia phản xạ quay góc <code>2φ</code>, vệt sáng dịch trên màn phẳng <code>x = D tan(2φ)</code>.',
        '2': '<b>Bài 2:</b> Gương và vật cùng chuyển động vuông góc mặt gương: gắn trục đại số với đất (lưu ý dấu ngược chiều!) dùng <code>v<sub>ảnh</sub> = 2 v<sub>G</sub> − v<sub>vật</sub></code>.',
        '3': '<b>Bài 3:</b> Hai gương hợp góc <code>α</code> với <code>k = 360° ÷ α</code> nguyên chẵn: cặp ảnh cuối trùng nhau ở vùng chết sau hai gương nên luôn có <code>N = k − 1</code> ảnh phân biệt.',
        '4': '<b>Bài 4:</b> Tia sáng từ <code>S</code> phản xạ qua <code>G₁, G₂</code> quay về <code>S</code>: trải thẳng thành <code>L = S₁S₂</code> trong tam giác cân cạnh <code>OS</code> góc đỉnh <code>2α</code> cho <code>L = 2 OS sin α</code>.'
      }
    },
    '211': {
      name: 'Nhiệt – Điện Mạch Hỗn Hợp: Ghép Dây Đốt, Chiết Áp Có Tải, Hao Phí Tuyến Tính & Phối Hợp Nguồn – Đèn',
      formulaHtml: '<span class="m-frac"><span class="num">1</span><span class="den">t<sub>∥</sub></span></span> = <span class="m-frac"><span class="num">1</span><span class="den">t₁</span></span> + <span class="m-frac"><span class="num">1</span><span class="den">t₂</span></span> &nbsp; • &nbsp; Q<sub>ích</sub> = (P − P<sub>hp</sub>) t &nbsp; • &nbsp; P<sub>ngoài,max</sub> = <span class="m-frac"><span class="num">E²</span><span class="den">4r</span></span> &nbsp; (khi R<sub>ngoài</sub> = r)',
      symbolsHtml: '<code>t₁, t₂, t<sub>∥</sub>, t<sub>nt</sub></code>: thời gian đun sôi cùng lượng nước dưới nguồn áp <code>U</code> không đổi; <code>R<sub>AC</sub>, R<sub>CB</sub></code>: hai phần biến trở chiết áp; <code>P<sub>hp</sub></code>: công suất tỏa nhiệt hao phí ra môi trường (W); <code>E, r</code>: suất điện động (V) và điện trở trong (Ω) của nguồn.',
      operationHtml: 'Dưới nguồn áp <code>U</code> cố định, công suất tỉ lệ nghịch với điện trở nên thời gian đun nước tỉ lệ thuận với điện trở tương đương. Trong mạch chiết áp 3 chốt mang tải, dòng rẽ qua tải làm điện trở nhánh chia áp giảm thấp hơn biến trở không tải. Khi nguồn thực <code>(E, r)</code> cấp điện cho mạng đèn đối xứng <code>(m × n)</code>, công suất mạch ngoài không vượt quá <code>E² ÷ (4r)</code> và bắt buộc phải thỏa mãn nghiệm nguyên dương từ <code>E = n U₀ + m I₀ r</code>.',
      applicationsHtml: 'Thiết kế bếp từ – ấm siêu tốc đa mức công suất, mạch chiết áp điều chỉnh độ sáng/âm lượng tương tự, kiểm toán thất thoát nhiệt lò đun công nghiệp và phối hợp trở kháng tấm pin mặt trời (MPPT).',
      examFormulas: {
        '1': '<b>Bài 1:</b> Hai dây đốt trên cùng ổ cắm <code>U</code>: mắc nối tiếp cộng thời gian <code>t<sub>nt</sub> = t₁ + t₂</code>; mắc song song cộng công suất <code>1 ÷ t<sub>∥</sub> = 1 ÷ t₁ + 1 ÷ t₂</code>.',
        '2': '<b>Bài 2:</b> Chiết áp có tải bóng đèn: vẽ tường minh <code>(R<sub>AC</sub> ∥ R<sub>đ</sub>) nt (R<sub>AB</sub> − R<sub>AC</sub>)</code>, giải từ điện áp và dòng định mức của đèn.',
        '3': '<b>Bài 3:</b> Đun nước có công suất thất thoát <code>P<sub>hp</sub></code> không đổi: lập bất biến <code>(P₁ − P<sub>hp</sub>) t₁ = (P₂ − P<sub>hp</sub>) t₂</code> (hoặc <code>P<sub>hp</sub> = ΔA ÷ Δt</code>).',
        '4': '<b>Bài 4:</b> Tối đa hóa số đèn sáng bình thường <code>N = m n</code>: chặn trên <code>N ≤ E² ÷ (4 r P₀)</code> kết hợp kiểm tra trực tiếp nghiệm nguyên dương của <code>E = n U₀ + m I₀ r</code>.'
      }
    }
  };

  /* ========================================================================
     SƯ PHẠM SÂU (DEEP PEDAGOGY) CẤP ĐỘ 1 — CHUYÊN ĐỀ 113
     ======================================================================== */
  var PEDAGOGY_L1 = {
    '113': {
      theoryConditionsHtml: 'Phương pháp Eratosthenes đòi hỏi hai phép đo góc bóng nắng phải thực hiện ở <b>cùng thời điểm chính ngọ thực</b> (hoặc biết chính xác độ cao cực đại Mặt Trời khi qua kinh tuyến địa phương) và khoảng cách Mặt Trời rất lớn so với bán kính hành tinh (<code>R<sub>MT–Đ</sub> ≫ R<sub>Đ</sub></code>, sai số thị sai Mặt Trời chỉ khoảng <code>8.8 giây góc ≈ 0.0024°</code> hoàn toàn không đáng kể). Công thức giao hội <code>1 ÷ T<sub>gh</sub> = |1 ÷ T₁ − 1 ÷ T₂|</code> nghiệm đúng cho các quỹ đạo tròn đều đồng phẳng cùng chiều quay; nếu hai thiên thể quay ngược chiều nhau thì dấu trừ phải đổi thành dấu cộng!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Ngày nay nguyên lý giao hội và trễ pha sóng điện từ khứ hồi của Chuyên đề 113 được nâng cấp thành kỹ thuật <i>Đo xa Laser Mặt Trăng (Lunar Laser Ranging)</i> bắn xung laser lên gương phản xạ Apollo đo khoảng cách Trái Đất – Mặt Trăng chính xác tới từng milimét, và mạng ăng-ten không gian sâu <i>NASA Deep Space Network</i> dẫn đường cho tàu thăm dò Sao Hỏa!',
      problems: {
        '1': {
          howToThinkHtml: 'Khi đọc bài toán đo bóng cọc ở hai thành phố cách xa nhau trên mặt đất, đừng vẽ mặt đất nằm ngang như bài toán bóng cột đèn sân trường! Hãy vẽ ngay <b>một đường tròn tâm <code>O</code></b>, kéo dài cả giếng nước lẫn chiếc cọc thẳng về tâm <code>O</code>, rồi vẽ hai tia nắng song song để thấy ngay góc bóng <code>7.2°</code> chính là góc ở tâm chắn cung <code>800 km</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa hình học cầu Eratosthenes:</b> Syene và Alexandria nằm trên cùng kinh tuyến của Trái Đất hình cầu và chùm tia Mặt Trời song song; tại Syene tia sáng trùng bán kính <code>OS</code>, tại Alexandria tia sáng hợp với bán kính kéo dài <code>OA</code> góc <code>α = 7.2°</code> nên góc so le trong/đồng vị ở tâm bằng <code>∠SOA = 7.2°</code>, chiếm đúng <code>7.2° ÷ 360° = 1 ÷ 50</code> vòng tròn, cho chu vi <code>C = 50 × 800 = 40000 km</code>. <b>Kiểm tra biên thị sai:</b> Thị sai thực của Mặt Trời ở <code>1.5 × 10⁸ km</code> chỉ làm lệch tia sáng chưa tới <code>0.0003°</code> trên đoạn <code>800 km</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Giữ nguyên chu vi Trái Đất <code>C = 40000 km</code> vào đúng buổi trưa Hạ chí của thí nghiệm Bài 1, xét thành phố thứ ba <code>M</code> nằm trên cùng kinh tuyến đó và tiếp tục ở về phía Bắc Alexandria thêm một quãng đường <code>s₂ = 1200 km</code> (tức cách Syene <code>2000 km</code> về phía Bắc). Nếu dựng tại <code>M</code> một cây cột thẳng đứng cao <code>H = 2.00 m</code> thì tia nắng hợp với cột góc <code>α<sub>M</sub></code> bằng bao nhiêu độ và bóng cột trên mặt đất ngang dài bao nhiêu xentimét (biết <code>tan 18° ≈ 0.325</code>)?',
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Khoảng cách cung kinh tuyến từ Syene tới <code>M</code> là <code>s<sub>M</sub> = 800 + 1200 = 2000 km</code>. Góc lệch tia nắng tại <code>M</code> bằng góc ở tâm <code>α<sub>M</sub> = 360° × (s<sub>M</sub> ÷ C)</code>; chiều dài bóng cột trên mặt phẳng tiếp diện ngang là <code>b<sub>M</sub> = H × tan α<sub>M</sub></code>.</li><li><b>Thay số &amp; Biến đổi:</b> <code>α<sub>M</sub> = 360° × (2000 ÷ 40000) = 360° ÷ 20 = 18.0°</code>; <code>b<sub>M</sub> = 2.00 m × 0.325 = 0.650 m = 65.0 cm</code>.</li></ul><div class="math-block">α<sub>M</sub> = <b>18.0°</b>; &nbsp; b<sub>M</sub> ≈ <b>65.0 cm</b></div><p><b>Kiểm chứng vật lí:</b> Đi xa gấp <code>2.5</code> lần đoạn Syene – Alexandria (<code>2000 ÷ 800 = 2.5</code>) làm góc nghiêng tia nắng tăng đúng <code>2.5</code> lần (<code>2.5 × 7.2° = 18.0°</code>).</p>`
        },
        '2': {
          howToThinkHtml: 'Hễ gặp hai vật thể (hai hành tinh, Mặt Trăng – Trái Đất, hai kim đồng hồ) cùng quay tròn quanh một tâm hoặc hai hệ lồng nhau cùng chiều, hãy quy ngay về <b>hiệu tốc độ góc</b> <code>ω<sub>tương đối</sub> = ω₁ − ω₂</code>: một chu kỳ lặp lại pha thẳng hàng đòi hỏi vật nhanh hơn phải quét nhiều hơn vật chậm đúng <code>1 vòng</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phương trình giao hội Copernicus:</b> Quỹ đạo Mặt Trăng quanh Trái Đất (<code>T₁ = 27.32 ngày</code>) và Trái Đất quanh Mặt Trời (<code>T₂ = 365.25 ngày</code>) coi như tròn đều đồng phẳng quay cùng chiều; hiệu tần số quay <code>1 ÷ T<sub>gh</sub> = 1 ÷ T₁ − 1 ÷ T₂</code> cho <code>T<sub>gh</sub> = (27.32 × 365.25) ÷ (365.25 − 27.32) = 9978.63 ÷ 337.93 ≈ 29.53 ngày</code>. <b>Kiểm tra biên dừng quỹ đạo:</b> Nếu <code>T₂ → ∞</code> (Trái Đất không chuyển động quanh Mặt Trời), công thức suy biến về đúng <code>T<sub>gh</sub> → T₁ = 27.32 ngày</code>!',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Áp dụng chính phương trình chu kỳ giao hội của Bài 2 cho Trái Đất (chu kỳ quanh Mặt Trời <code>T<sub>Đ</sub> = 365.25 ngày</code>) và Sao Hỏa (chu kỳ quanh Mặt Trời <code>T<sub>H</sub> = 687.0 ngày</code>, quay cùng chiều): hãy tính khoảng thời gian <code>T<sub>gh,Hỏa</sub></code> giữa hai lần Sao Hỏa ở vị trí xung đối gần Trái Đất nhất liên tiếp (theo đơn vị ngày, làm tròn 1 chữ số thập phân) để giải thích vì sao các cơ quan vũ trụ chỉ phóng tàu đi Sao Hỏa khoảng 26 tháng một lần!',
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Trái Đất ở quỹ đạo trong chạy nhanh hơn Sao Hỏa (<code>T<sub>Đ</sub> &lt; T<sub>H</sub></code>) nên giữa hai lần xung đối liên tiếp Trái Đất phải vượt Sao Hỏa đúng 1 vòng: <code>1 ÷ T<sub>gh,Hỏa</sub> = 1 ÷ T<sub>Đ</sub> − 1 ÷ T<sub>H</sub> ⇒ T<sub>gh,Hỏa</sub> = (T<sub>Đ</sub> × T<sub>H</sub>) ÷ (T<sub>H</sub> − T<sub>Đ</sub>)</code>.</li><li><b>Thay số &amp; Biến đổi:</b> <code>T<sub>gh,Hỏa</sub> = (365.25 × 687.0) ÷ (687.0 − 365.25) = 250926.75 ÷ 321.75 ≈ 779.88 ngày</code>.</li></ul><div class="math-block">T<sub>gh,Hỏa</sub> ≈ <b>779.9 ngày</b> &nbsp; (≈ <b>25.6 tháng</b> hay <b>2.14 năm</b>)</div><p><b>Kiểm chứng vật lí:</b> Chu kỳ giao hội <code>~26 tháng</code> chính là "cửa sổ phóng Hohmann" nổi tiếng trong du hành vũ trụ liên hành tinh!</p>`
        },
        '3': {
          howToThinkHtml: 'Trong mọi bài toán tín hiệu Radar, Sonar hay liên lạc xác nhận tàu vũ trụ, hai chữ <b>"phản hồi / khứ hồi"</b> phải bật ngay chuông cảnh báo nhân đôi quãng đường <code>S = 2d</code>! Đồng thời nhớ neo mốc chuẩn <code>1 AU ÷ c = 500 s</code> để nhẩm kiểm tra bậc độ lớn ngay lập tức.',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa truyền sóng điện từ liên hành tinh:</b> Ở cấu hình xung đối cùng phía Mặt Trời, khoảng cách Trái Đất – Sao Hỏa đạt cực tiểu <code>d = r₂ − r₁ = 0.52 AU = 7.80 × 10⁷ km</code>; trong vài phút truyền sóng tốc độ dịch chuyển hành tinh (<code>~24 – 30 km/s ≪ c = 3.00 × 10⁵ km/s</code>) gây sai lệch dưới <code>0.01%</code> nên coi khoảng cách tĩnh, cho độ trễ khứ hồi <code>Δt = 2d ÷ c = 520 s</code>. <b>Kiểm tra biên tốc độ ánh sáng:</b> Một chiều mất <code>260 s = 4 phút 20 giây</code>, hoàn toàn khớp nhật ký điều khiển tàu Perseverance của NASA.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Với cùng các bán kính quỹ đạo <code>r₁ = 1.00 AU</code> và <code>r₂ = 1.52 AU</code> (<code>1 AU = 1.50 × 10⁸ km</code>, <code>c = 3.00 × 10⁵ km/s</code>), khi Sao Hỏa chuyển động tới vị trí ở phía bên kia Mặt Trời gần điểm giao hội trên (giả sử lệch nhẹ khỏi đĩa Mặt Trời để tín hiệu không bị Mặt Trời che khuất, khoảng cách <code>d<sub>max</sub> ≈ r₁ + r₂</code>), thời gian trễ khứ hồi <code>Δt<sub>max</sub></code> tăng lên tới bao nhiêu giây (và bao nhiêu phút)?',
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Khi hai hành tinh nằm ở hai phía đối diện qua Mặt Trời, khoảng cách xa nhất là <code>d<sub>max</sub> = r₁ + r₂ = 1.00 + 1.52 = 2.52 AU</code>; tổng quãng đường khứ hồi <code>S<sub>max</sub> = 2 d<sub>max</sub> = 5.04 AU</code>.</li><li><b>Thay số &amp; Biến đổi:</b> Với <code>1 AU = 1.50 × 10⁸ km</code> và <code>c = 3.00 × 10⁵ km/s</code> (tức <code>500 s/AU</code>): <code>Δt<sub>max</sub> = (5.04 × 1.50 × 10⁸) ÷ (3.00 × 10⁵) = 5.04 × 500 = 2520 s</code>.</li></ul><div class="math-block">Δt<sub>max</sub> = <b>2520 s</b> &nbsp; (đúng bằng <b>42.0 phút</b>!)</div><p><b>Kiểm chứng vật lí:</b> Khoảng cách xa nhất gấp <code>2.52 ÷ 0.52 ≈ 4.846</code> lần lúc xung đối nên độ trễ tăng từ <code>8.67 phút</code> lên tới <code>42 phút</code>.</p>`
        },
        '4': {
          howToThinkHtml: 'Khi giải bài toán buồng tối lỗ kim <code>D ÷ R = d ÷ L</code> có các đơn vị chênh nhau từ milimét (<code>10⁻³ m</code>) tới trăm triệu kilômét (<code>10¹¹ m</code>), tuyệt đối không đổi tất cả 4 số ra mét cho rối mắt! Hãy <b>ghép cặp không thứ nguyên</b>: đổi <code>(d, L)</code> về cùng <code>mm</code> để triệt tiêu đơn vị ở vế buồng tối, còn vế thiên văn giữ nguyên đơn vị đề yêu cầu!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa tạo ảnh buồng tối lỗ kim:</b> Đường kính lỗ kim phải đủ nhỏ so với ảnh (<code>a ≪ d = 18.6 mm</code>) để ảnh sắc nét không nhòe hình học nhưng vẫn đủ lớn hơn bước sóng ánh sáng (<code>a ~ 0.5 mm ≫ λ = 0.5 μm</code>) để không bị nhiễu xạ nhòe; lúc đó truyền thẳng ánh sáng tạo hai nón đồng dạng đối đỉnh cho <code>D = R × (d ÷ L) = (150 × 10⁶ km) × (18.6 ÷ 2000) = 1.395 × 10⁶ km</code>. <b>Kiểm tra biên góc mở:</b> Đường kính góc <code>θ = 0.0093 rad ≈ 0.533°</code> trùng khớp đĩa Mặt Trời thực tế.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Vào một đêm Trăng rằm, học sinh dùng chính chiếc buồng tối dài <code>L = 2.00 m</code> ở Bài 4 hướng vào Mặt Trăng (biết khoảng cách Trái Đất – Mặt Trăng lúc đó là <code>r<sub>T</sub> = 3.84 × 10⁵ km</code> và đường kính thực của Mặt Trăng là <code>D<sub>T</sub> = 3476 km</code>). Hãy tính đường kính <code>d<sub>T</sub></code> của ảnh Mặt Trăng trên màn (theo đơn vị mm, làm tròn 2 chữ số thập phân) và giải thích hiện tượng nhật thực toàn phần từ kết quả đó!',
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Từ hai tam giác cân đồng dạng qua lỗ kim <code>d<sub>T</sub> ÷ L = D<sub>T</sub> ÷ r<sub>T</sub> ⇒ d<sub>T</sub> = L × (D<sub>T</sub> ÷ r<sub>T</sub>)</code> với <code>L = 2.00 m = 2000 mm</code>.</li><li><b>Thay số &amp; Biến đổi:</b> <code>d<sub>T</sub> = 2000 mm × (3476 km ÷ 384000 km) = 2000 × 0.0090521 mm ≈ 18.10 mm</code>.</li></ul><div class="math-block">d<sub>T</sub> ≈ <b>18.10 mm</b></div><p><b>Kiểm chứng vật lí:</b> Tuy Mặt Trời lớn gấp <code>~400 lần</code> Mặt Trăng nhưng cũng ở xa gấp <code>~400 lần</code>, khiến hai ảnh trên màn gần như bằng nhau (<code>18.1 mm</code> và <code>18.6 mm</code>; khi Mặt Trăng ở cận điểm quỹ đạo <code>3.57 × 10⁵ km</code> ảnh tăng lên <code>19.5 mm &gt; 18.6 mm</code> che kín hoàn toàn Mặt Trời tạo nhật thực toàn phần!).</p>`
        }
      }
    }
  };

  /* ========================================================================
     SƯ PHẠM SÂU (DEEP PEDAGOGY) CẤP ĐỘ 2 — CHUYÊN ĐỀ 209, 210, 211
     ======================================================================== */
  var PEDAGOGY_L2 = {
    '209': {
      theoryConditionsHtml: 'Hệ phương trình cân bằng tĩnh học phẳng (<code>∑Fₓ = 0, ∑Fᵧ = 0, ∑M<sub>/O</sub> = 0</code>) chứa tối đa <b>3 phương trình độc lập</b> (nếu viết thêm phương trình mômen quanh tâm thứ hai thì chỉ là tổ hợp tuyến tính của 3 phương trình đầu!). Công thức ma sát nghỉ <code>f<sub>msn</sub> = μ N</code> <b>chỉ đúng tại trạng thái giới hạn sắp trượt</b>; khi vật chưa chạm ngưỡng trượt thì <code>f<sub>msn</sub> &lt; μ N</code> và phải tìm <code>f<sub>msn</sub></code> từ phương trình cân bằng lực/mômen!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong robot hai chân hình người (như <i>Boston Dynamics Atlas</i>), bộ vi xử lý giải bài toán mômen chống lật và nón ma sát của Chuyên đề 209 hàng nghìn lần mỗi giây qua tiêu chuẩn <i>Zero Moment Point (ZMP)</i>: robot chỉ không ngã khi giao điểm của hợp lực trọng trường – quán tính với mặt đất nằm gọn bên trong đa giác bàn chân!',
      problems: {
        '1': {
          howToThinkHtml: 'Khi gặp thanh/thang tựa vào hai mặt phẳng, câu hỏi đầu tiên luôn là: <b>mặt nào nhẵn, mặt nào nhám?</b> Mặt nhẵn chỉ có 1 phản lực vuông góc với mặt tiếp xúc, còn mặt nhám có 2 thành phần (<code>N</code> và <code>f<sub>msn</sub></code>) — hãy đặt ngay tâm quay mômen tại điểm tiếp xúc nhám để triệt tiêu cùng lúc cả 2 ẩn đó!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng thang tựa tường nhẵn:</b> Tường thẳng đứng hoàn toàn nhẵn (<code>f<sub>B</sub> = 0</code>, nếu tường cũng nhám bài toán sẽ siêu tĩnh khi chưa tới ngưỡng trượt đồng thời!), thang cứng đồng chất có trọng tâm chính giữa <code>AG = L ÷ 2</code>; lấy mômen quanh <code>A</code> cho <code>N<sub>B</sub> = mg ÷ (2 tan α)</code>, kết hợp <code>f<sub>msn</sub> = N<sub>B</sub></code> và <code>N<sub>A</sub> = mg</code> dẫn tới <code>μ<sub>min</sub> = 1 ÷ (2 tan α) = 1 ÷ 2.50 = 0.4</code>. <b>Kiểm tra biên đồng quy:</b> Giao điểm của <code>P</code> và <code>N<sub>B</sub></code> nằm ở <code>(½ L cos α; L sin α)</code> tạo góc lệch nón ma sát <code>tan φ = 0.4</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Giữ nguyên chiếc thang đồng chất dài <code>L</code>, khối lượng <code>m = 20 kg</code> tựa tường thẳng đứng nhẵn ở góc <code>tan α = 1.25</code> như Bài 1, nhưng đặt trên sàn ngang có hệ số ma sát nghỉ <code>μ = 0.60</code> (lớn hơn <code>0.40</code> nên thang không người rất vững). Bây giờ một thợ điện khối lượng <code>M = 60 kg</code> leo chậm từ chân thang <code>A</code> đi lên; hỏi người thợ leo được tối đa tới phân số chiều dài thang <code>k<sub>max</sub> = s<sub>max</sub> ÷ L</code> bằng bao nhiêu (tính từ chân thang <code>A</code>) trước khi chân thang bắt đầu trượt?',
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Khi người đứng cách <code>A</code> đoạn <code>s = k L</code>: <code>N<sub>A</sub> = (m + M) g = 80 g</code>; cân bằng mômen quanh <code>A</code> cho <code>N<sub>B</sub> L sin α = m g (½ L cos α) + M g (k L cos α) ⇒ f<sub>msn</sub> = N<sub>B</sub> = (½ m + k M) g ÷ tan α</code>. Điều kiện không trượt <code>f<sub>msn</sub> ≤ μ N<sub>A</sub></code>.</li><li><b>Thay số &amp; Biến đổi:</b> <code>(10 + 60 k) ÷ 1.25 ≤ 0.60 × 80 = 48 ⇔ 10 + 60 k ≤ 60 ⇔ 60 k ≤ 50 ⇒ k<sub>max</sub> = 5 ÷ 6</code>.</li></ul><div class="math-block">k<sub>max</sub> = <span class="m-frac"><span class="num">5</span><span class="den">6</span></span> ≈ <b>0.833</b> &nbsp; (leo được tối đa <b>83.3%</b> chiều dài thang!)</div><p><b>Kiểm chứng vật lí:</b> Càng leo lên cao (<code>k</code> tăng) cánh tay đòn trọng lượng người quanh <code>A</code> càng lớn làm lực đẩy tường <code>N<sub>B</sub></code> tăng vọt; vì thế luôn cần người thứ hai giữ chân thang khi leo gần đỉnh!</p>`
        },
        '2': {
          howToThinkHtml: 'Hễ thấy vật thể đối xứng (đĩa tròn, hình vuông, quả cầu) bị <b>khoét bỏ</b> một phần hình học quen thuộc, tuyệt đối đừng chia nhỏ phần khuyết còn lại! Hãy giữ nguyên vật đặc <code>(+S₀ tại x₀)</code> và cộng thêm một vật ảo chồng khít lỗ khoét mang <b>diện tích âm <code>(−S₁ tại x₁)</code></b> trên trục nối hai tâm!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa nguyên lý cộng tính mômen khối lượng âm:</b> Bản mỏng phẳng đồng chất có mật độ mặt <code>σ = const</code> nên trọng lượng tỉ lệ với diện tích <code>S = π r²</code> (với vật thể 3D như quả cầu khoét hốc cầu phải dùng thể tích <code>V ∝ r³</code>!); do <code>r = R ÷ 2 = 12.0 cm</code> và <code>OO₁ = 12.0 cm</code> nên <code>S₁ = S₀ ÷ 4</code>, cho <code>x<sub>G</sub> = −S₁ × 12.0 ÷ (3 S₁) = −4.0 cm ⇒ OG = 4 cm</code>. <b>Kiểm tra biên chiều dịch chuyển:</b> Trọng tâm luôn dịch chuyển ngược chiều với phía bị khoét rỗng.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Giả sử phần bản mỏng hình trăng khuyết còn lại sau khi khoét ở Bài 2 (<code>R = 24.0 cm, r = 12.0 cm, OG = 4.0 cm</code>) có khối lượng thực tế là <code>M<sub>còn</sub> = 1.80 kg</code>. Để đưa trọng tâm của hệ quay trở về đúng tâm hình học <code>O</code> ban đầu (nhằm lắp đĩa vào trục quay tốc độ cao không bị rung lệch tâm), kỹ sư gắn một vật nặng đối trọng nhỏ coi như chất điểm vào sát mép ngoài cùng của lỗ khoét (tại điểm tiếp xúc hai đường tròn <code>x<sub>đ</sub> = +24.0 cm</code>). Tính khối lượng <code>m<sub>đ</sub></code> của đối trọng cần gắn (theo gam)!',
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Phần đĩa còn lại nặng <code>M<sub>còn</sub> = 1.80 kg = 1800 g</code> có trọng tâm tại <code>x<sub>G</sub> = −4.0 cm</code>; đối trọng <code>m<sub>đ</sub></code> đặt tại mép phải <code>x<sub>đ</sub> = +24.0 cm</code>. Để trọng tâm chung nằm tại <code>O (x = 0)</code>, mômen khối lượng hai phía quanh <code>O</code> phải bằng nhau: <code>M<sub>còn</sub> × |x<sub>G</sub>| = m<sub>đ</sub> × x<sub>đ</sub></code>.</li><li><b>Thay số &amp; Biến đổi:</b> <code>m<sub>đ</sub> = 1800 g × (4.0 cm ÷ 24.0 cm) = 1800 ÷ 6 = 300 g</code>.</li></ul><div class="math-block">m<sub>đ</sub> = <b>300 g</b> &nbsp; (<b>0.30 kg</b>)</div><p><b>Kiểm chứng vật lí:</b> Miếng bị khoét nặng <code>1800 ÷ 3 = 600 g</code> có tâm ở <code>+12.0 cm</code>; đặt đối trọng ở khoảng cách gấp đôi (<code>+24.0 cm</code>) nên chỉ cần khối lượng bằng một nửa (<code>300 g</code>) là cân bằng hoàn hảo!</p>`
        },
        '3': {
          howToThinkHtml: 'Trong bài toán làm lật khối hộp, chìa khóa vàng là: <b>ngay khoảnh khắc bắt đầu lật, phản lực pháp tuyến <code>N</code> của sàn không còn nằm ở giữa đáy nữa mà nhảy ra nằm sát mép lật <code>K</code>!</b> Nhờ đó, chọn <code>K</code> làm trục quay sẽ xóa sổ hoàn toàn cả phản lực <code>N</code> lẫn lực ma sát nghỉ khỏi phương trình mômen!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa ngưỡng lật trước khi trượt:</b> Thùng gỗ cứng đặc đồng chất (<code>m = 40 kg, P = 400 N</code>) có gờ chặn nhỏ sát mép trước <code>K</code> (hoặc hệ số ma sát sàn <code>μ &gt; b ÷ (2h) = 0.25</code>); cân bằng mômen giới hạn quanh trục mép <code>K</code> giữa lực ngang ở đỉnh <code>F<sub>min</sub></code> (tay đòn <code>h = 1.20 m</code>) và trọng lực <code>P</code> qua tâm hộp (tay đòn <code>b ÷ 2 = 0.30 m</code>) cho <code>F<sub>min</sub> = 400 × 0.30 ÷ 1.20 = 100 N</code>. <b>Kiểm tra biên ổn định:</b> Hộp càng thấp rộng (<code>b ÷ h</code> lớn) thì <code>F<sub>min</sub></code> càng lớn.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Với cùng thùng gỗ <code>m = 40 kg, h = 1.20 m, b = 0.60 m</code> (<code>g = 10 m/s²</code>, có gờ nhỏ chặn mép đáy trước <code>K</code>), nếu người công nhân được phép chọn <b>hướng kéo/đẩy xiên tối ưu bất kỳ</b> đặt vào mép trên phía sau <code>D</code> của thùng (thay vì đẩy nằm ngang như Bài 3) để tốn ít sức nhất, hãy tính độ lớn lực tối thiểu tuyệt đối <code>F<sub>min,tối ưu</sub></code> để bắt đầu làm thùng lật quanh mép <code>K</code> (làm tròn 2 chữ số thập phân)!',
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Mômen giữ của trọng lực quanh trục mép <code>K</code> không đổi bằng <code>M<sub>P</sub> = m g (b ÷ 2) = 400 × 0.30 = 120 N·m</code>. Với điểm đặt lực tại mép trên sau <code>D</code>, lực <code>F</code> nhỏ nhất khi cánh tay đòn từ <code>K</code> tới giá của <code>F</code> đạt cực đại bằng đúng đường chéo mặt bên <code>d<sub>max</sub> = KD = √(b² + h²)</code> (tức đẩy vuông góc với đường chéo <code>KD</code>!).</li><li><b>Thay số &amp; Biến đổi:</b> <code>KD = √(0.60² + 1.20²) = √(0.36 + 1.44) = √1.80 = 0.60√5 m ≈ 1.3416 m</code>; <code>F<sub>min,tối ưu</sub> = 120 ÷ (0.60√5) = 200 ÷ √5 = 40√5 N</code>.</li></ul><div class="math-block">F<sub>min,tối ưu</sub> = <b>40√5 N</b> ≈ <b>89.44 N</b></div><p><b>Kiểm chứng vật lí:</b> Đẩy xiên hướng lên vuông góc với đường chéo <code>KD</code> tận dụng tối đa cánh tay đòn <code>1.34 m &gt; 1.20 m</code> nên giảm lực cần thiết từ <code>100 N</code> xuống chỉ còn <code>89.44 N</code>!</p>`
        },
        '4': {
          howToThinkHtml: 'Khi nâng lần lượt hai đầu thanh không đồng chất <code>A</code> và <code>B</code>, hãy tránh xa sai lầm ghép nhầm lực với đoạn thẳng bằng câu thần chú: <b>"Nhấc đầu nào thì đầu KIA là bản lề!"</b> — nhấc đầu <code>A</code> thì trục quay ở <code>B</code> nên <code>F<sub>A</sub> L = P · BG</code>; nhấc đầu <code>B</code> thì trục quay ở <code>A</code> nên <code>F<sub>B</sub> L = P · AG</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cân hai đầu thanh tiết diện thay đổi:</b> Trong cả hai lần đo đầu thanh chỉ vừa nhấc khẽ khỏi mặt đất (góc nghiêng <code>θ ≈ 0°</code>; thực tế ngay cả khi nghiêng góc nhỏ <code>θ</code> thì cả hai vế đều nhân cùng thừa số <code>cos θ</code> nên tự giản ước nếu trọng tâm nằm trên trục thanh!); cộng hai phương trình mômen cho <code>P = F<sub>A</sub> + F<sub>B</sub> = 600 N</code> và <code>AG = (F<sub>B</sub> ÷ P) L = (240 ÷ 600) × 3.00 = 1.2 m</code>. <b>Kiểm tra biên đồng chất:</b> Nếu <code>F<sub>A</sub> = F<sub>B</sub></code> thì công thức cho đúng trung điểm <code>AG = L ÷ 2 = 1.5 m</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Hai công nhân cần khiêng chính thân cây gỗ ở Bài 4 (dài <code>L = 3.00 m</code>, trọng lượng <code>P = 600 N</code>, trọng tâm <code>G</code> cách gốc <code>A</code> đoạn <code>AG = 1.20 m</code>) đi nằm ngang. Người thứ nhất ghé vai đỡ ngay tại đầu gốc <code>A</code>; hỏi người thứ hai phải luồn đòn gánh đỡ ở vị trí cách đầu ngọn <code>B</code> một đoạn <code>d</code> bằng bao nhiêu mét để <b>hai người chịu lực đè lên vai hoàn toàn bằng nhau</b> (mỗi người chịu <code>300 N</code>)?',
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Gọi <code>B'</code> là vị trí vai người thứ hai (cách đầu <code>B</code> đoạn <code>d = B'B</code>). Để hai lực đỡ song song <code>N₁ = N₂ = P ÷ 2 = 300 N</code> cân bằng với trọng lực <code>P = 600 N</code> đặt tại <code>G</code>, trọng tâm <code>G</code> phải là trung điểm của đoạn <code>AB'</code>: <code>GB' = AG</code>.</li><li><b>Thay số &amp; Biến đổi:</b> <code>GB' = AG = 1.20 m ⇒ AB' = 2 × 1.20 = 2.40 m ⇒ d = L − AB' = 3.00 − 2.40 = 0.60 m</code>.</li></ul><div class="math-block">d = <b>0.60 m</b> &nbsp; (đỡ lùi vào <b>60 cm</b> tính từ đầu ngọn <code>B</code>)</div><p><b>Kiểm chứng vật lí:</b> Nếu người thứ hai đỡ ở tận mút ngọn <code>B</code> thì chỉ chịu <code>240 N</code> để người ở gốc <code>A</code> gánh nặng <code>360 N</code>; bước lùi vào trong <code>0.60 m</code> chia đều gánh nặng <code>300 N – 300 N</code> cho hai người!</p>`
        }
      }
    },
    '210': {
      theoryConditionsHtml: 'Định lý gương quay <code>θ<sub>px</sub> = 2φ</code> yêu cầu <b>tia sáng tới giữ cố định</b> và trục quay của gương nằm vuông góc với mặt phẳng tới (nếu tia tới quay còn gương cố định thì tia phản xạ chỉ quay góc <code>1φ</code> ngược chiều!). Công thức vận tốc <code>v<sub>ảnh</sub> = 2 v<sub>G</sub> − v<sub>vật</sub></code> áp dụng cho <b>thành phần vận tốc vuông góc với mặt gương</b>; còn với thành phần song song mặt gương thì vận tốc của gương không gây ảnh hưởng nào (<code>v<sub>ảnh,∥</sub> = v<sub>vật,∥</sub></code>)!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Toàn bộ hệ gương lăng trụ đa giác quay tốc độ cao bên trong máy in laser văn phòng và đầu quét LIDAR 3D của robot tự hành đều vận hành dựa trên hệ thức quét góc nhân đôi <code>ω<sub>tia</sub> = 2 ω<sub>gương</sub></code> và phép trải phẳng đa gương Fermat của Chuyên đề 210!',
      problems: {
        '1': {
          howToThinkHtml: 'Trong bài toán đòn bẩy quang học gương quay chiếu lên màn phẳng, sau khi nhân đôi góc quay <code>θ = 2φ</code>, hãy kiểm tra thật kỹ <b>màn quan sát là màn phẳng hay màn trụ tròn</b>: với màn phẳng vuông góc tia đầu <code>OA = D</code>, độ dịch vệt sáng là hàm tang <code>x = D tan(2φ)</code> chứ không phải cung tròn <code>D · 2φ</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa đòn bẩy quang học màn phẳng:</b> Chùm laser tới cố định đi qua trục quay <code>O</code> của gương và vuông góc với màn phẳng cách <code>O</code> đoạn <code>D = 120 cm</code>; khi gương quay <code>φ = 22.5° &lt; 45°</code>, pháp tuyến quay <code>22.5°</code> kéo tia phản xạ quay <code>2φ = 45°</code>, tạo tam giác vuông cân <code>△OAB</code> trên màn cho <code>x = 120 tan 45° = 120 cm</code>. <b>Kiểm tra biên mất vệt sáng:</b> Mọi góc quay phải thỏa <code>|2φ| &lt; 90° ⇔ |φ| &lt; 45°</code> để tia phản xạ còn hướng về phía màn.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Giữ nguyên bố trí gương phẳng và màn quan sát phẳng cách gương <code>D = 120 cm</code> như Bài 1, nhưng cho gương quay đều liên tục quanh trục <code>O</code> với tốc độ góc không đổi <code>ω = 0.25 rad/s</code>. Hãy tính tốc độ dài tức thời <code>v<sub>vệt</sub></code> của vệt sáng laser chạy dọc trên màn phẳng ngay tại thời điểm gương đi qua góc quay <code>φ = 22.5°</code> (gợi ý: dùng đạo hàm <code>d(tan u)/dt = (du/dt) ÷ cos² u</code> hoặc chiếu vận tốc ngang vuông góc tia phản xạ <code>OB</code> lên mặt màn)!',
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Tia phản xạ quay với tốc độ góc gấp đôi gương <code>ω<sub>px</sub> = 2ω = 0.50 rad/s</code>. Tại <code>2φ = 45°</code>, khoảng cách từ gương tới vệt sáng <code>B</code> là <code>OB = D ÷ cos(2φ)</code>; thành phần vận tốc vuông góc với tia <code>OB</code> là <code>v<sub>⊥</sub> = ω<sub>px</sub> · OB</code>, chiếu lên màn phẳng (hợp góc <code>2φ</code>) cho <code>v<sub>vệt</sub> = v<sub>⊥</sub> ÷ cos(2φ) = 2ω D ÷ cos²(2φ)</code>.</li><li><b>Thay số &amp; Biến đổi:</b> Với <code>cos² 45° = 0.5</code>: <code>v<sub>vệt</sub> = (2 × 0.25 rad/s × 120 cm) ÷ 0.5 = 60 ÷ 0.5 = 120 cm/s = 1.20 m/s</code>.</li></ul><div class="math-block">v<sub>vệt</sub> = <b>120 cm/s</b> &nbsp; (<b>1.20 m/s</b>)</div><p><b>Kiểm chứng vật lí:</b> Ở vị trí đầu <code>φ = 0°</code> vệt sáng chỉ chạy với tốc độ <code>2ωD = 60 cm/s</code>; khi ra tới <code>2φ = 45°</code> vệt sáng vừa ở xa gương hơn (<code>√2</code> lần) vừa chiếu xiên lên màn (<code>√2</code> lần) nên tốc độ quét trên màn tăng gấp đôi thành <code>120 cm/s</code>!</p>`
        },
        '2': {
          howToThinkHtml: 'Đừng bao giờ cộng trừ nhẩm độ lớn tốc độ khi cả vật lẫn gương cùng chuyển động! Chỉ tốn 5 giây để vẽ một mũi tên trục <code>Ox</code> gắn với mặt đất, gán dấu <code>(+)</code> và <code>(−)</code> rõ ràng cho <code>v<sub>vật</sub></code> và <code>v<sub>G</sub></code> rồi thả vào phương trình bất biến trung điểm <code>v<sub>ảnh</sub> = 2 v<sub>G</sub> − v<sub>vật</sub></code> — đúng 100% trong mọi kịch bản!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa động học ảnh qua gương phẳng tịnh tiến:</b> Gương chuyển động tịnh tiến thẳng giữ nguyên phương pháp tuyến <code>Ox</code>; chọn chiều dương theo hướng người tiến tới gương (<code>v<sub>ng</sub> = +1.5 m/s</code>), gương tiến ngược lại (<code>v<sub>G</sub> = −0.5 m/s</code>) nên <code>v<sub>ảnh</sub> = 2(−0.5) − 1.5 = −2.5 m/s</code>, cho tốc độ đối với đất <code>2.5 m/s</code>. <b>Kiểm tra biên gương đứng yên:</b> Khi <code>v<sub>G</sub> = 0</code>, công thức trả về <code>v<sub>ảnh</sub> = −v<sub>ng</sub> = −1.5 m/s</code> quen thuộc.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Giữ nguyên chuyển động của xe đẩy gương tiến về phía người theo phương vuông góc mặt gương với tốc độ <code>v₂ = 0.5 m/s</code> đối với đất, nhưng người đó đi trượt ván xiên góc sao cho vận tốc đối với đất có đồng thời hai thành phần: thành phần vuông góc tiến về gương là <code>v<sub>1x</sub> = 1.5 m/s</code> và thành phần <b>song song với mặt gương</b> là <code>v<sub>1y</sub> = 6.0 m/s</code>. Tính tốc độ toàn phần của ảnh người đó qua gương đối với mặt đất!',
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Tách chuyển động lên hai trục vuông góc gắn với đất (<code>Ox</code> vuông góc mặt gương, <code>Oy</code> song song mặt gương): theo <code>Ox</code> có <code>v<sub>ảnh,x</sub> = 2 v<sub>G,x</sub> − v<sub>ng,x</sub> = −2.5 m/s</code>; theo <code>Oy</code> phép đối xứng qua gương bảo toàn tung độ (<code>y<sub>ảnh</sub> = y<sub>ng</sub></code>) nên <code>v<sub>ảnh,y</sub> = v<sub>ng,y</sub> = +6.0 m/s</code>.</li><li><b>Thay số &amp; Biến đổi:</b> Độ lớn vận tốc toàn phần theo Pythagore: <code>v<sub>ảnh</sub> = √(v<sub>ảnh,x</sub>² + v<sub>ảnh,y</sub>²) = √((−2.5)² + 6.0²) = √(6.25 + 36.00) = √42.25 = 6.5 m/s</code>.</li></ul><div class="math-block">v<sub>ảnh</sub> = <b>6.5 m/s</b></div><p><b>Kiểm chứng vật lí:</b> Bộ ba Pythagore <code>(5, 12, 13) × 0.5 = (2.5; 6.0; 6.5 m/s)</code> minh họa rõ ràng rằng chuyển động song song mặt gương hoàn toàn không bị gương biến đổi!</p>`
        },
        '3': {
          howToThinkHtml: 'Khi đếm số ảnh tạo bởi hai gương hợp góc <code>α</code>, hãy tính ngay thương số <code>k = 360° ÷ α</code>: nếu <code>k</code> là <b>số nguyên chẵn</b> thì yên tâm kết luận ngay <code>N = k − 1</code> cho mọi vị trí đặt vật; nhưng nếu <code>k</code> là <b>số nguyên lẻ</b> hoặc số thập phân thì bắt buộc phải kẻ bảng cộng góc hai nhánh <code>(β₁, β₂)</code> dừng ở <code>180°</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa đếm ảnh hệ hai gương phẳng nhị diện:</b> Hai gương đủ rộng từ giao tuyến <code>O</code> và điểm sáng <code>S</code> kích thước không đáng kể; với <code>α = 60°</code> có <code>k = 360° ÷ 60° = 6</code> chẵn, hai chuỗi góc từ <code>(30°, 30°) → (90°, 90°) → (150°, 150°)</code> dừng lại vì <code>150° + 60° = 210° &gt; 180°</code> và hai ảnh cuối gặp nhau tại <code>150° + 60° + 150° = 360°</code>, cho đúng <code>5 ảnh</code>. <b>Kiểm tra biên vuông góc:</b> Với <code>α = 90° (k = 4)</code> cho <code>3 ảnh</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu mở rộng góc nhị diện giữa hai gương phẳng lên <code>α = 72°</code> (lúc này <code>k = 360° ÷ 72° = 5</code> là một <b>số nguyên lẻ</b>!), hãy dùng phương pháp truy vết góc trên đường tròn <code>360°</code> để tìm số ảnh ảo phân biệt trong hai trường hợp: (a) Điểm sáng <code>S</code> nằm chính giữa trên mặt phẳng phân giác (<code>36° – 36°</code>); (b) Điểm sáng <code>S</code> đặt lệch không đối xứng cách <code>G₁</code> góc <code>20°</code> và cách <code>G₂</code> góc <code>52°</code>!',
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Từ góc đầu <code>(β₁, β₂)</code> với <code>β₁ + β₂ = 72°</code>, mỗi bước phản xạ cộng thêm <code>72°</code> cho đến khi <code>≥ 180°</code> và kiểm tra trùng ảnh khi tổng hai góc sau gương cộng <code>72°</code> bằng <code>360°</code>.</li><li><b>Thay số &amp; Biến đổi:</b> (a) Phân giác <code>(36°, 36°)</code>: đời 1 <code>(36°, 36°)</code>, đời 2 <code>(108°, 108°)</code>; bước kế <code>108° + 72° = 180°</code> chạm đúng mặt phẳng gương kéo dài nên không tạo đời 3, và <code>108° + 72° + 108° = 288° ≠ 360°</code> không trùng ⇒ có <code>2 + 2 = 4 ảnh</code>. (b) Đặt lệch <code>(20°, 52°)</code>: đời 1 <code>(20°, 52°)</code>, đời 2 <code>(124° sau G₁; 92° sau G₂)</code>; nhánh <code>124° + 72° = 196° &gt; 180°</code> dừng, nhưng nhánh <code>92° + 72° = 164° &lt; 180°</code> sinh thêm 1 ảnh đời 3 tại <code>164° sau G₁</code> (không trùng ảnh nào vì <code>164° + 72° + 92° = 328° ≠ 360°</code>) ⇒ có <code>2 + 2 + 1 = 5 ảnh</code>!</li></ul><div class="math-block">(a) Trên phân giác: <b>4 ảnh</b> (= k − 1); &nbsp; (b) Lệch phân giác: <b>5 ảnh</b> (= k)</div><p><b>Kiểm chứng vật lí:</b> Định lý cổ điển của hệ hai gương khi <code>k = 360° ÷ α</code> lẻ được chứng minh trọn vẹn: trên phân giác có <code>k − 1</code> ảnh, lệch phân giác có <code>k</code> ảnh!</p>`
        },
        '4': {
          howToThinkHtml: 'Mỗi khi đề bài hỏi <b>tổng chiều dài đường đi gấp khúc của tia sáng phản xạ qua nhiều gương phẳng</b> (hoặc tìm đường đi ngắn nhất từ <code>A</code> qua các gương tới <code>B</code>), tuyệt đối không đặt ẩn tọa độ điểm tới để lấy đạo hàm! Hãy <b>lật đối xứng điểm đầu/điểm cuối qua các mặt gương</b> để biến cả đường gấp khúc thành một đoạn thẳng căng chỉ duy nhất!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa trải phẳng chu trình Fermat trong nêm hai gương:</b> Góc nêm gương phải nhọn (<code>α &lt; 90°</code>, cụ thể với chu trình 2 lần phản xạ quay về <code>S</code> cần <code>2α &lt; 180°</code> và đoạn <code>S₁S₂</code> cắt thực hai nửa mặt phẳng gương); với <code>α = 30°</code> và <code>OS = 18.0 cm</code>, tam giác <code>△OS₁S₂</code> cân tại <code>O</code> có góc đỉnh <code>2α = 60°</code> là tam giác đều cho <code>L = 2 OS sin 30° = 18 cm</code> độc lập với góc <code>β</code>. <b>Kiểm tra biên <code>α → 0°</code>:</b> Khi hai gương khép sát <code>α → 0°</code> thì <code>L → 0</code> hợp lý.',
          extensionHtml: `<b>Bài toán mở rộng từ Bài 4:</b> Vẫn giữ điểm sáng <code>S</code> cách giao tuyến hai gương một khoảng <code>OS = 18.0 cm</code> (đặt gần mặt phẳng phân giác), nhưng thu hẹp góc giữa hai gương xuống còn <code>α' = 15°</code>. Xét một tia sáng xuất phát từ <code>S</code>, phản xạ liên tiếp <b>4 lần</b> luân phiên trên hai gương (<code>S → G₁ → G₂ → G₁ → G₂ → S</code>) rồi quay về đúng <code>S</code>. Hãy dùng phương pháp trải phẳng quạt gương để tính tổng chiều dài <code>L₄</code> của chu trình 4 lần phản xạ này!`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Trải phẳng liên tiếp 4 lần nêm gương góc <code>α' = 15°</code> theo một chiều quanh tâm <code>O</code> (tương đương tích 2 cặp đối xứng trục = phép quay tâm <code>O</code> một góc <code>θ₄ = 4 α'</code>) biến điểm đích <code>S</code> thành ảnh bậc bốn <code>S⁽⁴⁾</code> cách <code>O</code> đoạn <code>OS⁽⁴⁾ = OS = 18.0 cm</code>. Tổng đường gấp khúc 5 đoạn bằng đúng dây cung <code>SS⁽⁴⁾ = 2 OS sin(2α')</code>.</li><li><b>Thay số &amp; Biến đổi:</b> Góc ở tâm <code>θ₄ = 4 × 15° = 60°</code> ⇒ tam giác <code>△OSS⁽⁴⁾</code> là tam giác đều cạnh <code>18.0 cm</code>: <code>L₄ = 2 × 18.0 cm × sin 30° = 18.0 cm</code>.</li></ul><div class="math-block">L₄ = <b>18.0 cm</b> &nbsp; (<b>18 cm</b>)</div><p><b>Kiểm chứng vật lí:</b> Với <code>S</code> ở phân giác <code>7.5°</code>, đoạn thẳng nối từ góc <code>7.5°</code> tới góc <code>67.5°</code> cắt lần lượt cả 4 lá gương ảo ở <code>15°, 30°, 45°, 60°</code> tạo đủ 4 điểm phản xạ thực!</p>`
        }
      }
    },
    '211': {
      theoryConditionsHtml: 'Các công thức tỉ lệ thời gian đun <code>t<sub>nt</sub> = t₁ + t₂</code> và <code>1 ÷ t<sub>∥</sub> = 1 ÷ t₁ + 1 ÷ t₂</code> đòi hỏi <b>3 giả thiết ngầm</b>: (1) Hiệu điện thế nguồn cấp giữ không đổi <code>U = const</code> (bỏ qua điện trở đường dây dẫn từ trạm biến áp vào nhà); (2) Điện trở dây đốt ít biến thiên theo nhiệt độ trong dải làm việc; và (3) Bỏ qua công suất tỏa nhiệt hao phí ra môi trường (nếu <code>P<sub>hp</sub> &gt; 0</code> như Bài 3 thì bắt buộc phải trừ <code>P<sub>hp</sub></code> khỏi công suất điện trước khi nhân thời gian!).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Định lý phối hợp trở kháng công suất cực đại <code>R<sub>ngoài</sub> = r</code> trong Bài 4 của Chuyên đề 211 chính là trái tim của thuật toán <i>MPPT (Maximum Power Point Tracking)</i> bên trong mọi bộ biến tần điện mặt trời áp mái và mạch thu sóng ăng-ten 5G hiện đại!',
      problems: {
        '1': {
          howToThinkHtml: 'Để không bao giờ nhầm giữa cộng thẳng và cộng nghịch đảo ở bài ấm điện hai dây đốt, hãy suy nghĩ qua trung gian <b>Công suất <code>P</code></b> thay vì Điện trở <code>R</code>: mắc song song vào ổ cắm <code>220 V</code> thì hai dây cùng nóng mạnh nên công suất phải CỘNG (<code>P<sub>∥</sub> = P₁ + P₂</code>), mà <code>P = Q ÷ t</code> có <code>t</code> nằm dưới mẫu số nên phải là <code>1 ÷ t<sub>∥</sub> = 1 ÷ t₁ + 1 ÷ t₂</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa ghép song song dây đốt đẳng áp:</b> Hiệu điện thế ổ cắm <code>U</code> không sụt áp khi tăng dòng, nhiệt lượng cần đun sôi <code>Q</code> cố định và <code>P<sub>hp</sub> = 0</code>; từ <code>P<sub>∥</sub> = P₁ + P₂</code> rút ra <code>t<sub>∥</sub> = (12.0 × 24.0) ÷ (12.0 + 24.0) = 8 phút</code>. <b>Kiểm tra biên hai dây giống nhau:</b> Nếu <code>t₁ = t₂ = 12 phút</code> thì mắc song song giảm một nửa thời gian còn <code>6 phút</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Với cùng chiếc ấm điện có hai dây đốt <code>R₁</code> (đun một mình mất <code>t₁ = 12.0 phút</code>) và <code>R₂</code> (đun một mình mất <code>t₂ = 24.0 phút</code>) dùng trên nguồn <code>U</code> không đổi, nếu người sử dụng gạt công tắc sang chế độ <b>mắc nối tiếp</b> hai dây đốt (<code>R₁ nt R₂</code>) thì đun sôi cùng ấm nước đó mất thời gian <code>t<sub>nt</sub></code> bằng bao nhiêu phút, và tỉ số công suất giữa nấc đun nhanh (song song) và nấc đun chậm (nối tiếp) bằng bao nhiêu lần?',
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Khi mắc nối tiếp <code>R<sub>nt</sub> = R₁ + R₂</code> dưới nguồn áp <code>U</code> không đổi, vì <code>t = (Q ÷ U²) R</code> tỉ lệ thuận bậc nhất với điện trở nên <code>t<sub>nt</sub> = t₁ + t₂</code>. Tỉ số công suất <code>P<sub>∥</sub> ÷ P<sub>nt</sub> = t<sub>nt</sub> ÷ t<sub>∥</sub></code>.</li><li><b>Thay số &amp; Biến đổi:</b> <code>t<sub>nt</sub> = 12.0 + 24.0 = 36.0 phút</code>; với <code>t<sub>∥</sub> = 8.0 phút</code> ở Bài 1, tỉ số công suất là <code>36.0 ÷ 8.0 = 4.5 lần</code>.</li></ul><div class="math-block">t<sub>nt</sub> = <b>36.0 phút</b>; &nbsp; <span class="m-frac"><span class="num">P<sub>∥</sub></span><span class="den">P<sub>nt</sub></span></span> = <b>4.5 lần</b></div><p><b>Kiểm chứng vật lí:</b> Với <code>R₂ = 2 R₁</code>, ta có <code>R<sub>nt</sub> = 3 R₁</code> và <code>R<sub>∥</sub> = (2/3) R₁</code> ⇒ <code>R<sub>nt</sub> ÷ R<sub>∥</sub> = 9 ÷ 2 = 4.5</code> khớp tuyệt đối!</p>`
        },
        '2': {
          howToThinkHtml: 'Hễ đọc thấy cụm từ <b>"biến trở mắc phân áp / chiết áp"</b> (hai đầu cố định <code>A, B</code> nối thẳng hai cực nguồn, tải nối từ <code>A</code> tới con chạy <code>C</code>), phản xạ đầu tiên là vẽ ngay mạch hỗn hợp <code>(R<sub>AC</sub> ∥ R<sub>tải</sub>) nt R<sub>CB</sub></code> với ràng buộc tổng <code>R<sub>AC</sub> + R<sub>CB</sub> = R<sub>AB</sub></code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa mạch phân áp có tải thuần trở:</b> Dây tóc đèn <code>(6 V – 3 W)</code> có điện trở <code>R<sub>đ</sub> = 12.0 Ω</code> coi không đổi; tại điểm làm việc định mức <code>U<sub>AC</sub> = 6.0 V</code> và <code>U<sub>CB</sub> = 12.0 − 6.0 = 6.0 V</code> nên <code>(12 x) ÷ (12 + x) = 18 − x ⇒ x² + 6x − 216 = 0 ⇒ R<sub>AC</sub> = 12 Ω</code>. <b>Kiểm tra biên hai đầu mút con chạy:</b> Khi <code>C ≡ A (x = 0)</code> thì <code>U<sub>đ</sub> = 0 V</code>; khi <code>C ≡ B (x = 18 Ω)</code> thì <code>U<sub>đ</sub> = 12 V</code> (cháy đèn!).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Tại đúng vị trí con chạy <code>R<sub>AC</sub> = 12.0 Ω</code> (giúp bóng đèn <code>6 V – 3 W</code> sáng bình thường trên nguồn <code>U = 12.0 V</code> với biến trở <code>R<sub>AB</sub> = 18.0 Ω</code>) ở Bài 2, hãy tính tổng công suất <code>P<sub>nguồn</sub></code> mà nguồn điện phải cung cấp và hiệu suất điện <code>H</code> của mạch chiết áp (coi công suất tiêu thụ trên bóng đèn là có ích), sau đó so sánh với phương án chỉ dùng một biến trở mắc nối tiếp đơn giản!',
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Với <code>R<sub>AC</sub> = 12.0 Ω, R<sub>đ</sub> = 12.0 Ω, R<sub>CB</sub> = 6.0 Ω</code>, điện trở toàn mạch là <code>R<sub>tm</sub> = (12 ∥ 12) + 6 = 6 + 6 = 12.0 Ω</code>; dòng mạch chính <code>I = U ÷ R<sub>tm</sub></code>, công suất nguồn <code>P<sub>nguồn</sub> = U × I</code> và hiệu suất <code>H = (P<sub>đ</sub> ÷ P<sub>nguồn</sub>) × 100%</code>.</li><li><b>Thay số &amp; Biến đổi:</b> <code>I = 12.0 V ÷ 12.0 Ω = 1.0 A ⇒ P<sub>nguồn</sub> = 12.0 V × 1.0 A = 12.0 W</code>; <code>H = (3.0 W ÷ 12.0 W) × 100% = 25.0%</code>.</li></ul><div class="math-block">P<sub>nguồn</sub> = <b>12.0 W</b>; &nbsp; H = <b>25.0%</b></div><p><b>Kiểm chứng vật lí:</b> Nếu mắc biến trở nối tiếp đơn giản (<code>12 Ω nt đèn 12 Ω</code>) chỉ tốn <code>P<sub>nguồn</sub> = 6.0 W</code> (<code>H = 50%</code>), nhưng chiết áp có ưu điểm độc nhất là điều chỉnh trơn được điện áp trên đèn giảm xuống tận <code>0 V</code>!</p>`
        },
        '3': {
          howToThinkHtml: 'Trong mọi bài toán đun nước có thất thoát nhiệt ra môi trường với công suất trung bình không đổi <code>P<sub>hp</sub></code>, đừng bao giờ lập tỉ số nghịch đảo <code>P₁ t₁ = P₂ t₂</code>! Phải trừ ngay phần "rò rỉ" khỏi công suất bếp để viết đúng phương trình bảo toàn <code>Q<sub>ích</sub> = (P₁ − P<sub>hp</sub>) t₁ = (P₂ − P<sub>hp</sub>) t₂</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa mô hình hao phí nhiệt công suất trung bình hằng định:</b> Hai lần đun xuất phát từ cùng nhiệt độ đầu tới cùng điểm sôi <code>100 °C</code> trong cùng điều kiện phòng nên công suất tỏa nhiệt trung bình theo quy luật Newton <code>P<sub>hp</sub></code> giữ như nhau; với <code>t₂ ÷ t₁ = 2</code> ta có <code>1000 − P<sub>hp</sub> = 2(600 − P<sub>hp</sub>) ⇒ P<sub>hp</sub> = 200 W</code> (và <code>Q<sub>ích</sub> = 480 kJ</code>). <b>Kiểm tra biên công suất ngưỡng:</b> Mọi bếp có <code>P ≤ 200 W</code> đều cho <code>t → ∞</code> (không thể đun sôi nước!).',
          extensionHtml: `<b>Bài toán mở rộng từ Bài 3:</b> Dùng lại chiếc ấm nước và bếp điện thứ nhất của Bài 3 (công suất định mức <code>P₁ = 1000 W</code> ở điện áp chuẩn <code>U₀</code>, công suất hao phí nhiệt không đổi <code>P<sub>hp</sub> = 200 W</code>, nhiệt lượng có ích cần đun sôi nước <code>Q<sub>ích</sub> = 480 kJ</code>). Vào giờ cao điểm buổi tối, điện áp lưới điện sụt giảm <code>20%</code> (chỉ còn <code>U' = 0.80 U₀</code>, coi điện trở dây bếp không đổi). Hỏi lúc này đun sôi ấm nước đó bằng bếp 1 phải mất bao nhiêu phút (làm tròn 2 chữ số thập phân)?`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Vì <code>P = U² ÷ R ∝ U²</code> nên khi <code>U' = 0.80 U₀</code>, công suất bếp 1 giảm còn <code>P'₁ = 0.80² P₁</code>. Thời gian đun mới <code>t'₁ = Q<sub>ích</sub> ÷ (P'₁ − P<sub>hp</sub>)</code>.</li><li><b>Thay số &amp; Biến đổi:</b> <code>P'₁ = 0.64 × 1000 W = 640 W</code>; công suất có ích còn lại <code>P'<sub>ích</sub> = 640 − 200 = 440 W</code>; <code>t'₁ = 480000 J ÷ 440 W = 12000 ÷ 11 s ≈ 1090.91 s = 200 ÷ 11 phút ≈ 18.18 phút</code>.</li></ul><div class="math-block">t'₁ = <span class="m-frac"><span class="num">200</span><span class="den">11</span></span> phút ≈ <b>18.18 phút</b> &nbsp; (<b>18 phút 11 giây</b>)</div><p><b>Kiểm chứng vật lí:</b> Điện áp chỉ sụt <code>20%</code> nhưng làm công suất bếp giảm <code>36%</code> và cộng hưởng với hao phí <code>200 W</code> khiến thời gian đun tăng vọt gần gấp đôi từ <code>10.0 phút</code> lên <code>18.18 phút</code>!</p>`
        },
        '4': {
          howToThinkHtml: 'Khi tìm số bóng đèn tối đa <code>N<sub>max</sub></code> mắc đối xứng vào nguồn thực <code>(E, r)</code>, tuyệt đối không dừng bút sau khi tính <code>E² ÷ (4 r P₀)</code>! Luôn phải làm bước chốt hạ sống còn: viết phương trình nguyên <code>E = n U₀ + m I₀ r</code> để kiểm tra tồn tại cặp số nguyên dương <code>(m, n)</code> — nếu không chia hết thì chỉ có danh sách nghiệm nguyên mới cứu bạn khỏi bẫy!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phối hợp trở kháng rời rạc mạng đèn đối xứng:</b> Các đèn giống hệt nhau <code>(U₀ = 6 V, I₀ = 0.5 A, P₀ = 3 W)</code> mắc thành <code>m</code> dãy song song × <code>n</code> đèn nối tiếp không dùng thêm điện trở phụ; từ <code>E = 24 V, r = 2 Ω</code> có phương trình nguyên <code>24 = 6n + m</code>, đạt cực đại <code>N = mn = 24 bóng</code> tại <code>(n = 2, m = 12)</code> trùng khít điểm phối hợp trở kháng liên tục <code>R<sub>ngoài</sub> = r = 2.0 Ω</code>. <b>Kiểm tra biên hiệu suất nguồn:</b> Tại <code>N<sub>max</sub> = 24</code>, hiệu suất của nguồn là <code>U ÷ E = 12 ÷ 24 = 50%</code>.',
          extensionHtml: `<b>Bài toán mở rộng từ Bài 4 (Bẫy nghiệm không chia hết Olympic!):</b> Giữ nguyên điện trở trong <code>r = 2.0 Ω</code> và loại bóng đèn <code>(6 V – 3 W)</code>, nhưng thay nguồn điện bằng một ắc-quy có suất điện động <code>E' = 20.0 V</code> (lưu ý lúc này <code>E' ÷ 2 = 10.0 V</code> không chia hết cho <code>6 V</code>!). Hỏi nguồn <code>20.0 V</code> này có thể thắp sáng bình thường tối đa bao nhiêu bóng đèn khi ghép thành mạng đối xứng <code>(m</code> dãy song song × <code>n</code> bóng nối tiếp<code>)</code>?`,
          extensionAnswerHtml: `<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập hệ thức:</b> Chặn trên liên tục cho <code>P'<sub>max</sub> ÷ P₀ = [20² ÷ (4 × 2)] ÷ 3 = 50 ÷ 3 = 16.67 bóng</code>. Viết phương trình Định luật Ohm toàn mạch cho nghiệm nguyên dương <code>(m, n ∈ ℕ*)</code>: <code>E' = n U₀ + (m I₀) r ⇔ 20 = 6 n + 0.5 m × 2 ⇔ m = 20 − 6 n</code>.</li><li><b>Thay số &amp; Biến đổi:</b> Điều kiện <code>m ≥ 1 ⇒ 1 ≤ n ≤ 3</code> cho đúng 3 nghiệm nguyên: (1) <code>n = 1 ⇒ m = 14 ⇒ N = 14 bóng</code>; (2) <code>n = 2 ⇒ m = 8 ⇒ N = 2 × 8 = 16 bóng</code>; (3) <code>n = 3 ⇒ m = 2 ⇒ N = 3 × 2 = 6 bóng</code>.</li></ul><div class="math-block">N'<sub>max</sub> = <b>16 bóng</b> &nbsp; (mắc <b>8 dãy song song</b>, mỗi dãy <b>2 bóng nối tiếp</b>)</div><p><b>Kiểm chứng vật lí:</b> Ở cấu hình <code>8 × 2</code>, điện trở ngoài <code>R<sub>ngoài</sub> = 24 ÷ 8 = 3.0 Ω</code> gần <code>r = 2.0 Ω</code> nhất trong các nghiệm nguyên và đạt công suất <code>48.0 W</code> (sát trần lý thuyết <code>50.0 W</code>)!</p>`
        }
      }
    }
  };

  /* ========================================================================
     ĐĂNG KÝ VÀO GLOBAL THEO ĐÚNG CẤP ĐỘ (L1: 113 | L2: 209, 210, 211)
     ======================================================================== */
  window.COMPILED_LEVEL_1 = (window.COMPILED_LEVEL_1 || []).concat([TOPIC_113]);
  window.ENCYCLOPEDIA_LEVEL_1 = Object.assign(window.ENCYCLOPEDIA_LEVEL_1 || {}, ENCYC_L1);
  window.DEEP_PEDAGOGY_LEVEL_1 = Object.assign(window.DEEP_PEDAGOGY_LEVEL_1 || {}, PEDAGOGY_L1);

  window.COMPILED_LEVEL_2 = (window.COMPILED_LEVEL_2 || []).concat([TOPIC_209, TOPIC_210, TOPIC_211]);
  window.ENCYCLOPEDIA_LEVEL_2 = Object.assign(window.ENCYCLOPEDIA_LEVEL_2 || {}, ENCYC_L2);
  window.DEEP_PEDAGOGY_LEVEL_2 = Object.assign(window.DEEP_PEDAGOGY_LEVEL_2 || {}, PEDAGOGY_L2);
})();
