/* ==========================================================================
   VẬT LÍ OLYMPIAD STUDIO — 8 BỘ ĐỀ THI ĐA ĐỊNH DẠNG (CẤP 1..4) &
   8 MÁY PHÁT BIẾN SỐ THỰC NGHIỆM TỰ ĐỘNG (PARAMETRIC DRILL GENERATORS)
   ========================================================================== */

(function () {
  const F = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const NUC = (a, z, sym) => `<span class="m-nuclide"><span class="az"><span>${a}</span><span>${z}</span></span><span>${sym}</span></span>`;

  window.EXAM_SETS_DATA = [
    /* ======================================================================
       BỘ ĐỀ 1 (CẤP 1 · LỚP 6–7): KHTN NÂNG CAO & VANDA SCIENCE JUNIOR
       ====================================================================== */
    {
      id: 'phys_exam_01',
      level: 1,
      sourceBadge: 'KHTN & Vanda Science Jr',
      title: 'Đề Thi Số 1 (Cấp 1): Khám Phá Vật Lí Thực Nghiệm & Vanda Science Junior',
      description: 'Mô phỏng đề thi KHTN Vật lí nâng cao Lớp 6–7 & Vanda Science Quốc tế: Đồ thị chuyển động, Lực đẩy Archimedes, Cân bằng nhiệt, Gương phẳng, Sonar và Đo lường.',
      durationMinutes: 45,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 101,
          subExam: 1,
          sourceTag: 'Vanda Junior',
          unit: 'km/h',
          acceptedAnswers: ['48', '48.0'],
          tolerance: { value: 48, relTol: 0.005, absTol: 0.1 },
          placeholder: 'Nhập tốc độ trung bình...',
          promptHtml: 'Một xe ô tô đi trên quãng đường thẳng <code>AB</code>: nửa quãng đường đầu xe đi với tốc độ không đổi <code>v₁ = 40 km/h</code>, nửa quãng đường còn lại xe đi với tốc độ không đổi <code>v₂ = 60 km/h</code>. Tính tốc độ trung bình của xe trên toàn bộ quãng đường <code>AB</code> (theo đơn vị km/h).',
          explanationHtml: `Gọi tổng quãng đường là <code>S</code>. Tổng thời gian đi là <code>t = (S/2)/40 + (S/2)/60 = S·(1/80 + 1/120) = S / 48</code>. Suy ra tốc độ trung bình <code>v<sub>tb</sub> = S / t = 2v₁v₂/(v₁ + v₂) = 48 km/h</code> (nhỏ hơn trung bình cộng <code>50 km/h</code> vì xe tốn nhiều thời gian hơn ở đoạn chạy chậm!).`
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mech',
          topicId: 102,
          subExam: 1,
          sourceTag: 'KHTN Chuyên THCS',
          promptHtml: 'Thả một khối gỗ đặc đồng chất vào bể nước ngọt có khối lượng riêng <code>D₀ = 1000 kg/m³</code>. Khi khối gỗ nổi cân bằng trên mặt nước, người ta quan sát thấy có đúng <code>2/5</code> thể tích khối gỗ nhô lên trên mặt thoáng của nước. Khối lượng riêng <code>D</code> của khối gỗ bằng:',
          options: [
            { key: 'A', html: '<code>400 kg/m³</code>' },
            { key: 'B', html: '<code>600 kg/m³</code>' },
            { key: 'C', html: '<code>750 kg/m³</code>' },
            { key: 'D', html: '<code>800 kg/m³</code>' }
          ],
          correctOption: 'B',
          explanationHtml: 'Phần thể tích gỗ chìm dưới mặt nước là <code>V<sub>chìm</sub> = (1 − 2/5)V = (3/5)V</code>. Điều kiện cân bằng nổi <code>P = F<sub>A</sub> ⇔ D·g·V = D₀·g·(3/5)V ⇒ D = (3/5) × 1000 = 600 kg/m³</code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'thermo',
          topicId: 103,
          subExam: 1,
          sourceTag: 'IJSO Junior',
          unit: '°C',
          acceptedAnswers: ['50', '50.0'],
          tolerance: { value: 50, relTol: 0.005, absTol: 0.2 },
          placeholder: 'Nhập nhiệt độ cân bằng...',
          promptHtml: 'Trong một bình nhiệt lượng kế cách nhiệt lý tưởng (bỏ qua nhiệt dung của bình và sự thất thoát nhiệt ra môi trường), người ta đổ <code>m₁ = 2.0 kg</code> nước mát ở nhiệt độ <code>t₁ = 20 °C</code> vào <code>m₂ = 3.0 kg</code> nước nóng ở nhiệt độ <code>t₂ = 70 °C</code>. Tính nhiệt độ của hỗn hợp nước khi đã đạt cân bằng nhiệt (theo đơn vị °C).',
          explanationHtml: 'Hai lượng chất đều là nước có cùng nhiệt dung riêng <code>c</code>. Phương trình cân bằng nhiệt: <code>m₁c(t − t₁) = m₂c(t₂ − t) ⇒ t = (2.0×20 + 3.0×70)/(2.0 + 3.0) = 250 / 5.0 = 50 °C</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 104,
          subExam: 2,
          sourceTag: 'Vanda Science',
          promptHtml: 'Chiếu một tia sáng hẹp tới mặt một gương phẳng sao cho tia tới hợp với <b>mặt gương</b> một góc <code>35°</code>. Góc hợp bởi tia phản xạ và tia tới có giá trị là:',
          options: [
            { key: 'A', html: '<code>35°</code>' },
            { key: 'B', html: '<code>70°</code>' },
            { key: 'C', html: '<code>110°</code>' },
            { key: 'D', html: '<code>145°</code>' }
          ],
          correctOption: 'C',
          explanationHtml: 'Pháp tuyến vuông góc với mặt gương nên góc tới là <code>i = 90° − 35° = 55°</code>. Theo định luật phản xạ ánh sáng <code>i\' = i = 55°</code>, góc giữa tia phản xạ và tia tới là <code>i + i\' = 110°</code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'wave',
          topicId: 105,
          subExam: 1,
          sourceTag: 'SJPO Prep',
          unit: 'm',
          acceptedAnswers: ['1200'],
          tolerance: { value: 1200, relTol: 0.005, absTol: 2 },
          placeholder: 'Nhập độ sâu đáy biển...',
          promptHtml: 'Một tàu khảo sát hải dương học đứng yên trên mặt biển phát một xung siêu âm Sonar hướng thẳng đứng xuống đáy biển và thu được tín hiệu phản xạ trở lại sau khoảng thời gian <code>t = 1.6 s</code>. Biết tốc độ truyền siêu âm trong nước biển là <code>v = 1500 m/s</code>. Tính độ sâu <code>h</code> của đáy biển tại vị trí đó (theo đơn vị m).',
          explanationHtml: 'Trong thời gian <code>t = 1.6 s</code>, xung siêu âm đi cả lượt xuống lẫn lượt lên (tổng quãng đường <code>2h</code>). Do đó độ sâu đáy biển là <code>h = v·t / 2 = 1500 × 1.6 / 2 = 1200 m</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'exp',
          topicId: 106,
          subExam: 1,
          sourceTag: 'BPhO Junior',
          promptHtml: 'Một bình chia độ hình trụ có giới hạn đo <code>100 mL</code>; quan sát trên thành bình thấy khoảng cách giữa vạch ghi <code>20 mL</code> và vạch ghi <code>40 mL</code> được chia đều thành <code>10</code> khoảng nhỏ bằng nhau. Độ chia nhỏ nhất (ĐCNN) của bình chia độ này là:',
          options: [
            { key: 'A', html: '<code>1 mL</code>' },
            { key: 'B', html: '<code>2 mL</code>' },
            { key: 'C', html: '<code>4 mL</code>' },
            { key: 'D', html: '<code>0.5 mL</code>' }
          ],
          correctOption: 'B',
          explanationHtml: 'Hiệu thể tích giữa hai vạch có số là <code>40 − 20 = 20 mL</code> được chia làm <code>10</code> khoảng đều nhau nên mỗi khoảng nhỏ nhất ứng với <code>ĐCNN = 20 / 10 = 2 mL</code>.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'mech',
          topicId: 101,
          subExam: 2,
          sourceTag: 'Đồ Thị Thực Nghiệm GDPT 2018',
          promptHtml: 'Trên cùng một con đường thẳng từ thị trấn O đi về hướng Đông, lúc <code>7 giờ 00</code> sáng bạn An xuất phát từ mốc <code>O (0 km)</code> đạp xe đều với tốc độ <code>15 km/h</code>, cùng lúc đó bạn Bình xuất phát từ vị trí cách <code>O</code> một đoạn <code>10 km</code> về hướng Đông và cũng đạp xe đều về hướng Đông với tốc độ <code>10 km/h</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Sau <code>1 giờ</code> chuyển động, An cách mốc <code>O</code> đoạn <code>15 km</code> còn Bình cách mốc <code>O</code> đoạn <code>20 km</code>.', isTrue: true },
            { html: 'Trên đồ thị tọa độ – thời gian <code>x(t)</code>, đường thẳng biểu diễn chuyển động của Bình có độ dốc lớn hơn đường thẳng của An.', isTrue: false },
            { html: 'An đuổi kịp Bình lúc <code>9 giờ 00</code> sáng tại vị trí cách mốc <code>O</code> đúng <code>30 km</code>.', isTrue: true },
            { html: 'Lúc <code>10 giờ 00</code> sáng (sau <code>3 giờ</code> chuyển động), hai bạn cách nhau một khoảng <code>10 km</code>.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng:</b> Tại <code>t = 1 h</code>, <code>x<sub>An</sub> = 15×1 = 15 km</code>, <code>x<sub>Bình</sub> = 10 + 10×1 = 20 km</code>.<br/><b>b) Sai:</b> Độ dốc trên đồ thị <code>x(t)</code> chính là vận tốc; An chạy nhanh hơn (<code>15 &gt; 10 km/h</code>) nên đường của An dốc hơn.<br/><b>c) Đúng:</b> <code>15t = 10 + 10t ⇒ t = 2 h</code> (lúc <code>9 giờ 00</code>) tại <code>x = 30 km</code>.<br/><b>d) Sai:</b> Tại <code>t = 3 h</code>, <code>x<sub>An</sub> = 45 km</code> và <code>x<sub>Bình</sub> = 40 km</code> nên hai bạn chỉ cách nhau <code>5 km</code>.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'mech',
          topicId: 102,
          subExam: 3,
          sourceTag: 'Tổ Hợp Đòn Bẩy – Archimedes',
          promptHtml: 'Một thanh đòn bẩy cứng rất nhẹ có điểm tựa cố định tại <code>O</code>. Ở đầu trái <code>A</code> (cánh tay đòn <code>OA = 20 cm</code>) treo một quả cầu nhôm đặc có thể tích <code>V = 500 cm³</code> (khối lượng riêng của nhôm là <code>2.7 g/cm³</code>, lấy <code>g = 10 N/kg</code>). Đầu phải của đòn bẩy tại <code>B</code> có cánh tay đòn <code>OB = 30 cm</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Khối lượng của quả cầu nhôm là <code>1.35 kg</code> và trọng lượng của nó ngoài không khí là <code>13.5 N</code>.', isTrue: true },
            { html: 'Khi quả cầu nhôm ở ngoài không khí, muốn đòn bẩy cân bằng nằm ngang cần treo vào đầu <code>B</code> một quả cân có khối lượng <code>1.35 kg</code>.', isTrue: false },
            { html: 'Khi nhúng chìm hoàn toàn quả cầu nhôm vào chậu nước (trọng lượng riêng <code>d<sub>n</sub> = 10000 N/m³</code>, quả cầu không chạm đáy), lực đẩy Archimedes tác dụng lên nó là <code>5.0 N</code>.', isTrue: true },
            { html: 'Khi quả cầu nhôm đang ngập hoàn toàn trong nước, để giữ đòn bẩy cân bằng ngang cần treo tại <code>B</code> quả cân nặng <code>850 g</code>.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng:</b> <code>m = 500 × 2.7 = 1350 g = 1.35 kg ⇒ P = 13.5 N</code>.<br/><b>b) Sai:</b> Cân bằng mô-men <code>13.5 × 20 = P<sub>B</sub> × 30 ⇒ P<sub>B</sub> = 9.0 N</code> (ứng với quả cân <code>0.90 kg</code>).<br/><b>c) Đúng:</b> <code>F<sub>A</sub> = 10000 × (500 × 10⁻⁶) = 5.0 N</code>.<br/><b>d) Sai:</b> Lực căng dây tại <code>A</code> còn <code>13.5 − 5.0 = 8.5 N</code>; cân bằng mô-men tại <code>B</code> cần <code>P\'<sub>B</sub> = 8.5 × (20/30) = 17/3 N ≈ 5.67 N</code> (ứng với <code>566.7 g</code>, còn <code>850 g</code> là bẫy quên tỉ số cánh tay đòn <code>20/30</code>!).'
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 2 (CẤP 1 · LỚP 6–7): KANGAROO SCIENCE & IJSO JUNIOR THỰC NGHIỆM
       ====================================================================== */
    {
      id: 'phys_exam_02',
      level: 1,
      sourceBadge: 'Kangaroo & IJSO Junior',
      title: 'Đề Thi Số 2 (Cấp 1): Thử Thách Kangaroo Science & Thực Nghiệm IJSO Junior',
      description: 'Tập trung rèn tư duy hiện tượng tự nhiên, bóng tối hình học, dòng sông chuyển động tương đối, đòn bẩy cơ học và đọc đồ thị độ dãn lò xo.',
      durationMinutes: 45,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 102,
          subExam: 2,
          sourceTag: 'Kangaroo Science',
          unit: 'N',
          acceptedAnswers: ['150', '150.0'],
          tolerance: { value: 150, relTol: 0.005, absTol: 0.5 },
          placeholder: 'Nhập lực ấn tối thiểu F...',
          promptHtml: 'Người ta dùng một xà beng cứng thẳng nhẹ dài <code>1.2 m</code> làm đòn bẩy để nâng một tảng đá có trọng lượng <code>P = 450 N</code> đặt ở đầu <code>A</code>. Điểm tựa cố định <code>O</code> đặt cách đầu <code>A</code> một khoảng <code>OA = 0.30 m</code> (và cách đầu tay cầm <code>B</code> khoảng <code>OB = 0.90 m</code>). Tính độ lớn lực tối thiểu <code>F</code> tác dụng vuông góc vào đầu <code>B</code> để bắt đầu bẩy được tảng đá lên (theo đơn vị N).',
          explanationHtml: 'Áp dụng quy tắc cân bằng mô-men lực quanh điểm tựa <code>O</code>: <code>P · OA = F · OB ⇒ F = 450 × (0.30 / 0.90) = 150 N</code> (lợi 3 lần về lực).'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'thermo',
          topicId: 103,
          subExam: 2,
          sourceTag: 'KHTN Thực Tiễn',
          promptHtml: 'Thả một chi tiết máy bằng đồng có khối lượng <code>m = 0.50 kg</code> (nhiệt dung riêng của đồng <code>c = 380 J/(kg·K)</code>) đang ở nhiệt độ <code>120 °C</code> vào bể tôi nhiệt làm chi tiết đồng nguội xuống tới <code>20 °C</code>. Nhiệt lượng mà chi tiết đồng đã tỏa ra là:',
          options: [
            { key: 'A', html: '<code>19 kJ</code>' },
            { key: 'B', html: '<code>38 kJ</code>' },
            { key: 'C', html: '<code>1.9 kJ</code>' },
            { key: 'D', html: '<code>22.8 kJ</code>' }
          ],
          correctOption: 'A',
          explanationHtml: 'Nhiệt lượng tỏa ra là <code>Q = m·c·(t₁ − t₂) = 0.50 × 380 × (120 − 20) = 19000 J = 19 kJ</code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'opt',
          topicId: 104,
          subExam: 1,
          sourceTag: 'BPhO Junior Challenge',
          unit: 'cm',
          acceptedAnswers: ['36', '36.0'],
          tolerance: { value: 36, relTol: 0.005, absTol: 0.2 },
          placeholder: 'Nhập đường kính vùng bóng tối...',
          promptHtml: 'Trong buồng tối, một nguồn sáng điểm <code>S</code> đặt cách tâm một đĩa chắn sáng hình tròn đường kính <code>d = 12 cm</code> một khoảng <code>h₁ = 0.50 m</code>. Phía sau đĩa đặt một màn phẳng song song với mặt đĩa và cách đĩa thêm một khoảng <code>1.00 m</code> (trục đi qua <code>S</code> và tâm đĩa vuông góc với đĩa và màn). Tính đường kính <code>D</code> của vùng bóng tối trên màn (theo đơn vị cm).',
          explanationHtml: 'Khoảng cách từ nguồn điểm <code>S</code> tới màn là <code>h₂ = 0.50 + 1.00 = 1.50 m</code>. Theo định lý Thales trong tam giác chóp nón tia sáng biên: <code>D / d = h₂ / h₁ = 1.50 / 0.50 = 3 ⇒ D = 3 × 12 = 36 cm</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'wave',
          topicId: 105,
          subExam: 2,
          sourceTag: 'Vanda Junior',
          promptHtml: 'Khi gảy đàn, dây đàn A thực hiện được <code>1320</code> dao động toàn phần trong <code>3 giây</code>, còn dây đàn B phát ra âm có tần số <code>220 Hz</code>. Phát biểu nào sau đây đúng?',
          options: [
            { key: 'A', html: 'Dây A có tần số <code>3960 Hz</code> và phát ra âm cao hơn dây B.' },
            { key: 'B', html: 'Dây A có tần số <code>440 Hz</code> và phát ra âm trầm hơn dây B.' },
            { key: 'C', html: 'Dây A có tần số <code>440 Hz</code> (nốt La chuẩn, cao hơn dây B đúng một quãng tám).' },
            { key: 'D', html: 'Hai dây phát ra âm có cùng độ cao nhưng khác âm lượng.' }
          ],
          correctOption: 'C',
          explanationHtml: 'Tần số của dây A là <code>f<sub>A</sub> = 1320 / 3 = 440 Hz &gt; f<sub>B</sub> = 220 Hz</code> (gấp đôi tần số nên âm dây A cao hơn âm dây B một quãng tám).'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 101,
          subExam: 3,
          sourceTag: 'Tuyển chọn THCS Nga',
          unit: 'h',
          acceptedAnswers: ['1.5', '3/2'],
          tolerance: { value: 1.5, relTol: 0.005, absTol: 0.01 },
          placeholder: 'Nhập thời gian gặp nhau (giờ)...',
          promptHtml: 'Hai ca nô xuất phát cùng một lúc từ hai bến sông <code>A</code> và <code>B</code> cách nhau <code>42 km</code> để đi ngược chiều tới gặp nhau trên một đoạn sông thẳng. Biết tốc độ của mỗi ca nô so với nước đứng yên đều bằng <code>v₀ = 14 km/h</code>, và nước sông chảy đều theo hướng từ <code>A</code> về <code>B</code> với tốc độ <code>u = 3 km/h</code>. Tính khoảng thời gian từ lúc xuất phát đến khi hai ca nô gặp nhau (theo đơn vị giờ h).',
          explanationHtml: 'Trong hệ quy chiếu gắn với dòng nước (hoặc cộng vận tốc với bờ: <code>v<sub>xuôi</sub> + v<sub>ngược</sub> = (14 + 3) + (14 − 3) = 28 km/h</code>, tốc độ dòng nước tự triệt tiêu hoàn toàn!), thời gian gặp nhau là <code>t = 42 / 28 = 1.5 h</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'exp',
          topicId: 106,
          subExam: 3,
          sourceTag: 'IJSO Experimental Jr',
          promptHtml: 'Khảo sát sự dãn của một lò xo nhẹ trong giới hạn đàn hồi, học sinh thấy đồ thị độ dãn <code>Δl (cm)</code> theo lực kéo <code>F (N)</code> là đường thẳng đi qua gốc tọa độ và điểm <code>(F = 6.0 N; Δl = 4.0 cm)</code>. Khi treo một vật có trọng lượng <code>9.0 N</code> vào lò xo thì đo được tổng chiều dài của lò xo là <code>26.0 cm</code>. Chiều dài tự nhiên <code>l₀</code> của lò xo là:',
          options: [
            { key: 'A', html: '<code>22.0 cm</code>' },
            { key: 'B', html: '<code>17.0 cm</code>' },
            { key: 'C', html: '<code>24.0 cm</code>' },
            { key: 'D', html: '<code>20.0 cm</code>' }
          ],
          correctOption: 'D',
          explanationHtml: 'Độ dãn tỉ lệ thuận với lực kéo: tại <code>F = 9.0 N</code>, <code>Δl = 4.0 × (9.0 / 6.0) = 6.0 cm</code>. Vì tổng chiều dài là <code>l = l₀ + Δl = 26.0 cm</code> nên chiều dài tự nhiên là <code>l₀ = 26.0 − 6.0 = 20.0 cm</code>.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'opt',
          topicId: 104,
          subExam: 4,
          sourceTag: 'Hệ Gương Vuông Góc Corner-Reflector',
          promptHtml: 'Hai gương phẳng <code>G₁</code> và <code>G₂</code> đặt hợp với nhau một góc vuông <code>90°</code> (các mặt phản xạ quay vào nhau). Chiếu một tia sáng nằm trong mặt phẳng vuông góc với giao tuyến hai gương tới gương <code>G₁</code> dưới góc tới <code>i₁ = 30°</code> để tia phản xạ truyền tiếp sang gương <code>G₂</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Tia sáng phản xạ từ gương <code>G₁</code> tới đập vào gương <code>G₂</code> dưới góc tới <code>i₂ = 60°</code>.', isTrue: true },
            { html: 'Tia phản xạ cuối cùng rời khỏi gương <code>G₂</code> có phương song song và ngược chiều với tia tới ban đầu trên <code>G₁</code>.', isTrue: true },
            { html: 'Nếu thay đổi góc tới ban đầu trên <code>G₁</code> thành <code>i₁ = 50°</code> thì tia ló ra khỏi <code>G₂</code> sẽ lệch góc <code>20°</code> so với phương tia tới đầu.', isTrue: false },
            { html: 'Nguyên lý hệ gương vuông góc này được ứng dụng chế tạo tấm phản quang đuôi xe đạp và gương phản xạ laser đặt trên Mặt Trăng.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng:</b> Hai pháp tuyến của hai gương vuông góc nhau nên <code>i₁\' + i₂ = 90° ⇒ i₂ = 90° − 30° = 60°</code>.<br/><b>b) Đúng &amp; c) Sai:</b> Tổng góc quay cùng chiều của tia sáng qua hai gương là <code>(180° − 2i₁) + (180° − 2i₂) = 360° − 2(i₁ + i₂) = 360° − 180° = 180°</code> với <i>mọi</i> góc tới <code>0° &lt; i₁ &lt; 90°</code>!<br/><b>d) Đúng:</b> Bộ phản xạ góc (corner reflector) luôn hắt tia sáng quay ngược về đúng nguồn phát.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'wave',
          topicId: 105,
          subExam: 3,
          sourceTag: 'Âm Học Thực Tiễn',
          promptHtml: 'Một học sinh đứng trước một vách đá phẳng rộng trong không khí (tốc độ truyền âm là <code>v = 340 m/s</code>) và vỗ tay phát ra tiếng động ngắn. Biết tai người chỉ nghe tách biệt được tiếng vang khi âm phản xạ truyền về tới tai chậm hơn âm trực tiếp ít nhất <code>Δt<sub>min</sub> = 1/15 s</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Nếu học sinh đứng cách vách đá <code>8.5 m</code> thì âm phản xạ trở về sau <code>0.05 s</code> nên chỉ nghe thấy âm vang dài hơn chứ chưa tách thành tiếng vang riêng.', isTrue: true },
            { html: 'Khoảng cách ngắn nhất từ học sinh đến vách đá để nghe rõ tiếng vang là <code>34/3 m</code> (xấp xỉ <code>11.33 m</code>).', isTrue: true },
            { html: 'Vào ngày trời lạnh khi tốc độ âm trong không khí giảm xuống <code>330 m/s</code>, khoảng cách tối thiểu để nghe được tiếng vang sẽ lớn hơn <code>11.33 m</code>.', isTrue: false },
            { html: 'Nếu một con dơi phát sóng siêu âm tần số <code>45 kHz</code> trong cùng vùng không khí đó thì sóng siêu âm truyền đi nhanh hơn âm vỗ tay.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng:</b> <code>t = 2 × 8.5 / 340 = 0.05 s &lt; 1/15 s ≈ 0.0667 s</code>.<br/><b>b) Đúng:</b> <code>d<sub>min</sub> = v·Δt<sub>min</sub> / 2 = 340 / 30 = 34/3 ≈ 11.33 m</code>.<br/><b>c) Sai:</b> Khi <code>v = 330 m/s</code> thì <code>d<sub>min</sub> = 330 / 30 = 11.0 m &lt; 11.33 m</code> (giảm đi chứ không tăng!).<br/><b>d) Sai:</b> Trong không khí ở cùng điều kiện nhiệt độ, sóng siêu âm và âm nghe được có cùng tốc độ truyền sóng.'
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 3 (CẤP 2 · LỚP 8–9): TUYỂN SINH VÀO 10 CHUYÊN VẬT LÍ (KHTN, ĐHSP, PTNK)
       ====================================================================== */
    {
      id: 'phys_exam_03',
      level: 2,
      sourceBadge: 'Vào 10 Chuyên Lý',
      title: 'Đề Thi Số 3 (Cấp 2): Tuyển Sinh Vào Lớp 10 Chuyên Vật Lí (KHTN – ĐHSP – PTNK)',
      description: 'Bao quát 6 chuyên đề cốt lõi thi vào 10 Chuyên Vật lí: Hệ ròng rọc pa-lăng, Nhiệt chuyển pha nước đá, Công suất cực đại biến trở – Mạch cầu, Khúc xạ – Thấu kính và Đo điện trở.',
      durationMinutes: 60,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 201,
          subExam: 1,
          sourceTag: 'Chuyên KHTN Hà Nội',
          unit: 'N',
          acceptedAnswers: ['300', '300.0'],
          tolerance: { value: 300, relTol: 0.005, absTol: 1 },
          placeholder: 'Nhập lực kéo dây F...',
          promptHtml: 'Dùng một hệ pa-lăng lý tưởng gồm <code>2</code> ròng rọc động và <code>2</code> ròng rọc cố định (có <code>4</code> nhánh dây song song cùng treo khối ròng rọc động; bỏ qua khối lượng các ròng rọc, dây nối và ma sát) để kéo đều một kiện hàng khối lượng <code>M = 120 kg</code> đi lên thẳng đứng. Lấy <code>g = 10 m/s²</code>. Tính lực kéo <code>F</code> cần tác dụng vào đầu dây tự do (theo đơn vị N).',
          explanationHtml: 'Trọng lượng kiện hàng là <code>P = Mg = 1200 N</code> được chia đều cho <code>4</code> nhánh dây căng song song đỡ cụm ròng rọc động (hoặc theo định luật về công: kéo vật lên <code>h</code> phải rút <code>4h</code> dây), nên <code>F = P / 4 = 300 N</code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'thermo',
          topicId: 202,
          subExam: 1,
          sourceTag: 'Chuyên ĐHSP & PTNK',
          unit: '°C',
          acceptedAnswers: ['12', '12.0'],
          tolerance: { value: 12, relTol: 0.005, absTol: 0.1 },
          placeholder: 'Nhập nhiệt độ cân bằng cuối...',
          promptHtml: 'Thả một thỏi nước đá tinh khiết có khối lượng <code>m₁ = 0.20 kg</code> đang ở nhiệt độ <code>0 °C</code> vào một bình nhiệt lượng kế cách nhiệt lý tưởng chứa <code>m₂ = 0.80 kg</code> nước ở nhiệt độ <code>35 °C</code>. Biết nhiệt nóng chảy riêng của nước đá là <code>λ = 3.36 × 10⁵ J/kg</code> và nhiệt dung riêng của nước là <code>c = 4200 J/(kg·K)</code>. Tính nhiệt độ của hệ khi đạt trạng thái cân bằng nhiệt (theo đơn vị °C).',
          explanationHtml: 'Nhiệt lượng cần để làm tan hết <code>0.20 kg</code> đá ở <code>0 °C</code> là <code>Q<sub>tan</sub> = 0.20 × 3.36×10⁵ = 67200 J</code>. Nhiệt lượng tối đa nước nóng có thể tỏa ra khi hạ về <code>0 °C</code> là <code>0.80 × 4200 × 35 = 117600 J &gt; 67200 J</code> nên nước đá tan hết! Phương trình cân bằng: <code>67200 + (0.20 + 0.80)×4200×(t − 0) = 117600 ⇒ 4200t = 50400 ⇒ t = 12 °C</code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'elec',
          topicId: 203,
          subExam: 2,
          sourceTag: 'Chuyên Hà Nội – Amsterdam',
          unit: 'W',
          acceptedAnswers: ['12', '12.0'],
          tolerance: { value: 12, relTol: 0.005, absTol: 0.1 },
          placeholder: 'Nhập công suất cực đại Pₘₐₓ...',
          promptHtml: 'Đặt hiệu điện thế không đổi <code>U = 12 V</code> vào hai đầu đoạn mạch mắc nối tiếp gồm điện trở định mức bảo vệ <code>R₀ = 3.0 Ω</code> và một biến trở con chạy có điện trở <code>Rₓ</code> thay đổi được từ <code>0</code> đến <code>20 Ω</code>. Điều chỉnh <code>Rₓ</code> để công suất tỏa nhiệt trên biến trở đạt giá trị cực đại <code>P<sub>max</sub></code>. Tính giá trị <code>P<sub>max</sub></code> (theo đơn vị W).',
          explanationHtml: 'Công suất trên biến trở là <code>Pₓ = I²Rₓ = U²Rₓ / (R₀ + Rₓ)² = U² / [√Rₓ + R₀/√Rₓ]²</code>. Theo bất đẳng thức Cauchy, mẫu số đạt cực tiểu bằng <code>4R₀</code> khi <code>Rₓ = R₀ = 3.0 Ω</code>, cho công suất cực đại <code>P<sub>max</sub> = U² / (4R₀) = 12² / (4 × 3.0) = 12 W</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 204,
          subExam: 1,
          sourceTag: 'HSG Tỉnh Lớp 9',
          promptHtml: 'Chiếu một chùm tia sáng hẹp truyền từ khối thủy tinh trong suốt có chiết suất <code>n₁ = 1.50</code> ra ngoài không khí có chiết suất <code>n₂ = 1.00</code>. Giá trị sin của góc giới hạn phản xạ toàn phần <code>sin i<sub>gh</sub></code> ở mặt phân cách này là:',
          options: [
            { key: 'A', html: '<code>1/2</code>' },
            { key: 'B', html: '<code>2/3</code>' },
            { key: 'C', html: '<code>3/4</code>' },
            { key: 'D', html: '<code>√2 / 2</code>' }
          ],
          correctOption: 'B',
          explanationHtml: 'Phản xạ toàn phần xảy ra khi ánh sáng đi từ môi trường chiết quang hơn sang kém chiết quang hơn với <code>sin i<sub>gh</sub> = n₂ / n₁ = 1.00 / 1.50 = 2/3</code> (<code>i<sub>gh</sub> ≈ 41.8°</code>).'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'elec',
          topicId: 205,
          subExam: 2,
          sourceTag: 'Chuyên Phan Bội Châu – Lam Sơn',
          promptHtml: 'Một vòng dây đồng kín, nhẹ được treo tự do bằng sợi chỉ mảnh trong mặt phẳng thẳng đứng. Khi đưa cực Bắc (<code>N</code>) của một thanh nam châm thẳng tiến nhanh theo phương ngang lại gần mặt vòng dây thì hiện tượng nào sau đây xảy ra?',
          options: [
            { key: 'A', html: 'Trong vòng dây xuất hiện dòng cảm ứng tạo ra mặt cực Bắc hướng về phía nam châm và vòng dây bị đẩy lùi ra xa.' },
            { key: 'B', html: 'Trong vòng dây xuất hiện dòng cảm ứng tạo ra mặt cực Nam hướng về phía nam châm và vòng dây bị hút lại gần.' },
            { key: 'C', html: 'Vòng dây đồng không có từ tính như sắt nên đứng yên hoàn toàn, không có dòng điện cảm ứng.' },
            { key: 'D', html: 'Vòng dây chỉ quay tại chỗ quanh trục thẳng đứng mà không bị đẩy hay hút.' }
          ],
          correctOption: 'A',
          explanationHtml: 'Theo quy tắc Lenz, từ thông qua vòng dây tăng lên nên dòng điện cảm ứng sinh ra từ trường ngược chiều chống lại sự tiến lại gần của cực Bắc — tức mặt đối diện của vòng dây trở thành cực Bắc và bị nam châm đẩy lùi ra xa.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'exp',
          topicId: 206,
          subExam: 2,
          sourceTag: 'Thực Hành Chuyên Lý 9',
          promptHtml: 'Cần đo giá trị một điện trở mẫu rất lớn <code>Rₓ ≈ 50 kΩ</code> bằng vôn kế có điện trở nội <code>R<sub>V</sub> = 100 kΩ</code> và ampe kế có điện trở nội <code>R<sub>A</sub> = 2.0 Ω</code>. Để phép đo gián tiếp <code>R<sub>đo</sub> = U / I</code> có sai số hệ thống nhỏ nhất, ta phải chọn sơ đồ mắc nào và kết quả thu được lệch thế nào so với <code>Rₓ</code>?',
          options: [
            { key: 'A', html: 'Mắc vôn kế song song sát <code>Rₓ</code> (ampe kế mắc ngoài); <code>R<sub>đo</sub></code> nhỏ hơn rất nhẹ so với <code>Rₓ</code>.' },
            { key: 'B', html: 'Mắc vôn kế song song sát <code>Rₓ</code> (ampe kế mắc ngoài); <code>R<sub>đo</sub></code> lớn hơn <code>Rₓ</code> đúng <code>2.0 Ω</code>.' },
            { key: 'C', html: 'Mắc ampe kế nối tiếp sát <code>Rₓ</code> (ampe kế mắc trong); <code>R<sub>đo</sub> = Rₓ + R<sub>A</sub></code> lớn hơn rất nhẹ so với <code>Rₓ</code> (sai số chỉ cỡ <code>0.004%</code>).' },
            { key: 'D', html: 'Hai cách mắc trong và mắc ngoài đều cho cùng một sai số hệ thống như nhau.' }
          ],
          correctOption: 'C',
          explanationHtml: 'Vì <code>Rₓ = 50 kΩ</code> khá gần với <code>R<sub>V</sub> = 100 kΩ</code> (nếu mắc vôn kế sát <code>Rₓ</code> sẽ bị rẽ dòng mất 1/3 gây sai số tới 33%!), nhưng lại rất lớn so với <code>R<sub>A</sub> = 2 Ω</code> nên bắt buộc dùng sơ đồ <b>ampe kế mắc trong</b>: <code>U/I = Rₓ + R<sub>A</sub> = 50002 Ω</code> (sai số hệ thống cực nhỏ <code>2/50000 = 0.004%</code>).'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'elec',
          topicId: 203,
          subExam: 1,
          sourceTag: 'Mạch Cầu Điện Trở Kinh Điển',
          promptHtml: 'Cho mạch cầu điện trở nối vào hiệu điện thế không đổi <code>U<sub>AB</sub> = 15 V</code> (<code>V<sub>A</sub> &gt; V<sub>B</sub></code>): nhánh trên từ <code>A</code> qua <code>M</code> tới <code>B</code> gồm <code>R₁ = 6 Ω</code> (nối <code>A–M</code>) và <code>R₃ = 12 Ω</code> (nối <code>M–B</code>); nhánh dưới từ <code>A</code> qua <code>N</code> tới <code>B</code> gồm <code>R₂ = 3 Ω</code> (nối <code>A–N</code>) và biến trở <code>R₄</code> (nối <code>N–B</code>). Giữa <code>M</code> và <code>N</code> mắc một Ampe kế lý tưởng có điện trở không đáng kể (<code>R<sub>A</sub> = 0</code>). Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Khi điều chỉnh biến trở tới giá trị <code>R₄ = 6 Ω</code>, mạch cầu cân bằng nên số chỉ của Ampe kế bằng <code>0 A</code>.', isTrue: true },
            { html: 'Khi <code>R₄ = 6 Ω</code>, điện trở tương đương của toàn mạch <code>R<sub>AB</sub></code> bằng <code>6.0 Ω</code>.', isTrue: true },
            { html: 'Khi giảm biến trở xuống <code>R₄ = 4 Ω</code>, điện trở tương đương của toàn mạch giảm xuống còn <code>5.0 Ω</code>.', isTrue: true },
            { html: 'Khi <code>R₄ = 4 Ω</code>, dòng điện chạy qua Ampe kế có chiều từ <code>N</code> sang <code>M</code> với cường độ <code>0.25 A</code>.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng:</b> Tích chéo <code>R₁R₄ = 6×6 = 36 = R₂R₃ = 3×12</code>.<br/><b>b) Đúng:</b> Cầu cân bằng: <code>(6 + 12) ∥ (3 + 6) = 18×9 / 27 = 6.0 Ω</code>.<br/><b>c) Đúng:</b> Ampe kế lý tưởng chập <code>M ≡ N</code>: <code>R<sub>AB</sub> = (6 ∥ 3) + (12 ∥ 4) = 2.0 + 3.0 = 5.0 Ω</code>.<br/><b>d) Sai về chiều dòng điện!</b> Khi <code>R₄ = 4 Ω</code>, dòng mạch chính là <code>15 / 5.0 = 3.0 A</code>; <code>U<sub>AM</sub> = 3.0×2.0 = 6 V ⇒ I₁ = 6/6 = 1.00 A</code>; <code>U<sub>MB</sub> = 3.0×3.0 = 9 V ⇒ I₃ = 9/12 = 0.75 A</code>. Tại nút <code>M</code> có <code>1.00 A</code> đi vào và <code>0.75 A</code> đi qua <code>R₃</code> nên dòng <code>0.25 A</code> phải đi từ <b>M sang N</b> chứ không phải từ N sang M!'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'opt',
          topicId: 204,
          subExam: 3,
          sourceTag: 'Quang Hình Thấu Kính Chuyên Lý',
          promptHtml: 'Một thấu kính hội tụ mỏng có tiêu cự <code>f = 15 cm</code>. Đặt một vật sáng phẳng nhỏ <code>AB</code> cao <code>4.0 cm</code> vuông góc với trục chính (<code>A</code> nằm trên trục chính) và cách thấu kính một khoảng <code>d</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Khi đặt vật tại <code>d = 30 cm</code>, thấu kính cho ảnh thật ngược chiều vật, cách thấu kính <code>30 cm</code> và cao đúng <code>4.0 cm</code>.', isTrue: true },
            { html: 'Khi đặt vật tại <code>d = 10 cm</code>, thấu kính cho ảnh ảo cùng chiều vật, cách thấu kính <code>30 cm</code> và cao <code>12.0 cm</code>.', isTrue: true },
            { html: 'Khoảng cách ngắn nhất giữa một vật thật và ảnh thật của nó tạo bởi thấu kính này là <code>45 cm</code>.', isTrue: false },
            { html: 'Khi đang thu được ảnh thật rõ nét trên màn ở <code>d = 30 cm</code>, nếu dùng tấm bìa đen che kín nửa trên của thấu kính thì ảnh trên màn bị mất đi một nửa chiều cao.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng:</b> <code>d = 2f = 30 cm ⇒ d\' = 2f = 30 cm</code>, <code>|k| = 1</code>.<br/><b>b) Đúng:</b> <code>d\' = (10×15)/(10 − 15) = −30 cm</code> (ảnh ảo), <code>k = −d\'/d = +3 ⇒ A\'B\' = 12.0 cm</code>.<br/><b>c) Sai:</b> Khoảng cách ngắn nhất giữa vật thật và ảnh thật qua thấu kính hội tụ luôn là <code>D<sub>min</sub> = 4f = 60 cm</code>.<br/><b>d) Sai:</b> Từ mỗi điểm trên vật vẫn có vô số tia sáng đi qua nửa dưới của thấu kính hội tụ về đúng điểm ảnh trên màn, nên ảnh vẫn còn <b>đầy đủ nguyên vẹn kích thước</b> nhưng độ sáng giảm đi một nửa!'
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 4 (CẤP 2 · LỚP 8–9): OLYMPIAD KHOA HỌC TRẺ QUỐC TẾ IJSO & SJPO
       ====================================================================== */
    {
      id: 'phys_exam_04',
      level: 2,
      sourceBadge: 'IJSO & SJPO Quốc Tế',
      title: 'Đề Thi Số 4 (Cấp 2): Olympiad Khoa Học Trẻ Quốc Tế IJSO & SJPO Singapore',
      description: 'Phong cách ra đề tích hợp hiện đại của IJSO và Singapore Junior Physics Olympiad: Hiệu suất cơ – điện, Ngưng tụ hơi nước, Hộp đen Thevenin, Quang học mắt và Lực từ.',
      durationMinutes: 60,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 201,
          subExam: 3,
          sourceTag: 'IJSO World Final',
          unit: '%',
          acceptedAnswers: ['80', '80.0'],
          tolerance: { value: 80, relTol: 0.005, absTol: 0.2 },
          placeholder: 'Nhập hiệu suất H (%)...',
          promptHtml: 'Một động cơ tời điện tiêu thụ công suất điện không đổi <code>P = 2.5 kW</code> để kéo đều một kiện hàng khối lượng <code>m = 400 kg</code> đi lên thẳng đứng đạt độ cao <code>h = 9.0 m</code> trong thời gian <code>t = 18 s</code>. Lấy <code>g = 10 m/s²</code>. Tính hiệu suất <code>H</code> của hệ thống tời điện này (theo đơn vị %).',
          explanationHtml: 'Công cơ học có ích nâng hàng là <code>A<sub>ích</sub> = mgh = 400 × 10 × 9.0 = 36000 J</code>. Điện năng toàn phần động cơ tiêu thụ là <code>A<sub>tp</sub> = P·t = 2500 × 18 = 45000 J</code>. Hiệu suất <code>H = (36000 / 45000) × 100% = 80%</code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'thermo',
          topicId: 202,
          subExam: 3,
          sourceTag: 'SJPO Singapore',
          unit: '°C',
          acceptedAnswers: ['51', '51.0'],
          tolerance: { value: 51, relTol: 0.005, absTol: 0.2 },
          placeholder: 'Nhập nhiệt độ cân bằng cuối...',
          promptHtml: 'Dẫn <code>m₁ = 50 g</code> hơi nước bão hòa khô ở <code>100 °C</code> sục hoàn toàn vào một bình nhiệt lượng kế cách nhiệt chứa <code>m₂ = 950 g</code> nước ở <code>20 °C</code>. Cho nhiệt hóa hơi riêng của nước ở <code>100 °C</code> là <code>L = 2.268 × 10⁶ J/kg</code> và nhiệt dung riêng của nước là <code>c = 4200 J/(kg·K)</code>. Tính nhiệt độ cân bằng cuối cùng của nước trong bình (theo đơn vị °C).',
          explanationHtml: 'Hơi nước ngưng tụ hoàn toàn ở <code>100 °C</code> tỏa ra <code>Q₁ = 0.050 × 2.268×10⁶ = 113400 J</code> (nhỏ hơn lượng nhiệt cần đun nước lên <code>100 °C</code> là <code>0.95 × 4200 × 80 = 319200 J</code>). Phương trình cân bằng: <code>113400 + 0.050×4200×(100 − t) = 0.950×4200×(t − 20)</code>. Chia hai vế cho <code>210</code>: <code>540 + (100 − t) = 19(t − 20) ⇒ 640 − t = 19t − 380 ⇒ 20t = 1020 ⇒ t = 51 °C</code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'exp',
          topicId: 206,
          subExam: 1,
          sourceTag: 'All-Russian Blackbox G9',
          unit: 'A',
          acceptedAnswers: ['3', '3.0'],
          tolerance: { value: 3, relTol: 0.01, absTol: 0.02 },
          placeholder: 'Nhập dòng ngắn mạch Iₙₘ (A)...',
          promptHtml: 'Một hộp đen tích cực có hai chốt đầu ra <code>X, Y</code> bên trong gồm một nguồn điện không đổi có suất điện động <code>E</code> mắc nối tiếp với một điện trở hạn dòng <code>r</code>. Khi mắc vôn kế lý tưởng vào <code>X, Y</code> thì vôn kế chỉ <code>9.0 V</code>; khi mắc điện trở mẫu <code>R = 6.0 Ω</code> vào <code>X, Y</code> thì cường độ dòng điện chạy qua <code>R</code> là <code>1.0 A</code>. Hỏi nếu mắc một Ampe kế lý tưởng (<code>R<sub>A</sub> = 0</code>) trực tiếp vào hai chốt <code>X, Y</code> trong thời gian ngắn thì Ampe kế chỉ bao nhiêu Ampe?',
          explanationHtml: 'Khi mạch hở, số chỉ vôn kế lý tưởng chính là suất điện động <code>E = 9.0 V</code>. Khi nối <code>R = 6.0 Ω</code>: <code>I = E / (R + r) ⇒ 1.0 = 9.0 / (6.0 + r) ⇒ r = 3.0 Ω</code>. Vậy dòng ngắn mạch qua Ampe kế lý tưởng là <code>I<sub>nm</sub> = E / r = 9.0 / 3.0 = 3.0 A</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 204,
          subExam: 4,
          sourceTag: 'IJSO Biophysics Optics',
          promptHtml: 'Một học sinh bị tật cận thị có điểm cực viễn <code>C<sub>V</sub></code> cách mắt chỉ <code>50 cm</code>. Để nhìn rõ các vật ở rất xa (vô cực) mà mắt không phải điều tiết (coi kính đeo sát mắt), học sinh này cần đeo kính thuộc loại nào và có độ tụ <code>D = 1 / f</code> bằng bao nhiêu đi-ốp (<code>dp</code>)?',
          options: [
            { key: 'A', html: 'Thấu kính phân kỳ, độ tụ <code>D = −2.0 dp</code>' },
            { key: 'B', html: 'Thấu kính hội tụ, độ tụ <code>D = +2.0 dp</code>' },
            { key: 'C', html: 'Thấu kính phân kỳ, độ tụ <code>D = −0.5 dp</code>' },
            { key: 'D', html: 'Thấu kính phân kỳ, độ tụ <code>D = −5.0 dp</code>' }
          ],
          correctOption: 'A',
          explanationHtml: 'Kính sửa tật cận thị phải tạo ảnh ảo của vật ở vô cực nằm đúng tại điểm cực viễn <code>C<sub>V</sub></code> của mắt: thấu kính phân kỳ có <code>f = −OC<sub>V</sub> = −50 cm = −0.50 m ⇒ D = 1 / (−0.50) = −2.0 dp</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'elec',
          topicId: 205,
          subExam: 1,
          sourceTag: 'SJPO Electromagnetism',
          promptHtml: 'Một đoạn dây dẫn thẳng cứng dài <code>l = 20 cm</code> mang dòng điện không đổi <code>I = 5.0 A</code> được đặt nằm ngang và vuông góc với các đường sức từ của một từ trường đều có cảm ứng từ <code>B = 0.40 T</code>. Độ lớn lực từ tác dụng lên đoạn dây dẫn đó bằng:',
          options: [
            { key: 'A', html: '<code>40 N</code>' },
            { key: 'B', html: '<code>0.40 N</code>' },
            { key: 'C', html: '<code>2.0 N</code>' },
            { key: 'D', html: '<code>0.04 N</code>' }
          ],
          correctOption: 'B',
          explanationHtml: 'Đổi chiều dài về đơn vị mét chuẩn SI <code>l = 0.20 m</code>: lực từ Ampère <code>F = B·I·l·sin 90° = 0.40 × 5.0 × 0.20 = 0.40 N</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mech',
          topicId: 201,
          subExam: 2,
          sourceTag: 'Savchenko Junior Mechanics',
          promptHtml: 'Trong một cơ hệ lý tưởng (dây nhẹ không dãn, bỏ qua khối lượng ròng rọc và mọi ma sát), vật <code>A</code> nối với đầu dây tự do vắt qua ròng rọc cố định rồi vòng xuống đỡ một ròng rọc động treo vật <code>B</code> (đầu dây kia gắn lên trần) sao cho khi vật <code>A</code> đi xuống đoạn <code>s<sub>A</sub></code> thì vật <code>B</code> đi lên đoạn <code>s<sub>B</sub> = s<sub>A</sub> / 2</code>. Hệ thức liên kết đúng giữa tốc độ tức thời <code>(v<sub>A</sub>, v<sub>B</sub>)</code> và lực kéo dây tác dụng lên hai vật <code>(F<sub>A</sub>, F<sub>B</sub>)</code> là:',
          options: [
            { key: 'A', html: '<code>v<sub>A</sub> = 2v<sub>B</sub></code> và <code>F<sub>A</sub> = 2F<sub>B</sub></code>' },
            { key: 'B', html: '<code>v<sub>B</sub> = 2v<sub>A</sub></code> và <code>F<sub>B</sub> = 2F<sub>A</sub></code>' },
            { key: 'C', html: '<code>v<sub>A</sub> = v<sub>B</sub></code> và <code>F<sub>B</sub> = 2F<sub>A</sub></code>' },
            { key: 'D', html: '<code>v<sub>A</sub> = 2v<sub>B</sub></code> và <code>F<sub>B</sub> = 2F<sub>A</sub></code>' }
          ],
          correctOption: 'D',
          explanationHtml: 'Đạo hàm liên kết quãng đường <code>s<sub>A</sub> = 2s<sub>B</sub></code> cho <code>v<sub>A</sub> = 2v<sub>B</sub></code>; mặt khác ròng rọc động nhẹ được treo bởi 2 nhánh dây cùng sức căng <code>T = F<sub>A</sub></code> nên lực nâng ròng rọc động là <code>F<sub>B</sub> = 2T = 2F<sub>A</sub></code> (khớp bảo toàn công suất tức thời <code>F<sub>A</sub>v<sub>A</sub> = F<sub>B</sub>v<sub>B</sub></code>).'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'thermo',
          topicId: 202,
          subExam: 2,
          sourceTag: 'Đồ Thị Chuyển Pha Thực Nghiệm IJSO',
          promptHtml: 'Đun nóng đều đặn một mẫu chất rắn kết tinh tinh khiết ban đầu ở <code>−20 °C</code> trong bình cách nhiệt bằng dây điện trở có công suất tỏa nhiệt không đổi <code>P = 500 W</code>. Đồ thị nhiệt độ theo thời gian ghi nhận: trong <code>84 giây</code> đầu tiên nhiệt độ mẫu tăng tuyến tính từ <code>−20 °C</code> lên <code>0 °C</code>; tiếp theo nhiệt độ dừng nguyên ở <code>0 °C</code> suốt <code>672 giây</code> (<code>11.2 phút</code>) rồi mới bắt đầu tăng lên trên <code>0 °C</code>. Biết nhiệt nóng chảy riêng của nước đá là <code>λ = 3.36 × 10⁵ J/kg</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Điểm nóng chảy ở <code>0 °C</code> cho thấy mẫu chất khảo sát phù hợp với nước đá tinh khiết ở áp suất tiêu chuẩn.', isTrue: true },
            { html: 'Trong suốt <code>672 giây</code> nhiệt độ giữ ở <code>0 °C</code>, mẫu chất không hấp thụ nhiệt năng và nội năng của mẫu không đổi.', isTrue: false },
            { html: 'Tổng nhiệt lượng mẫu đã hấp thụ trong giai đoạn nóng chảy hoàn toàn ở <code>0 °C</code> là <code>336 kJ</code>, suy ra khối lượng mẫu là <code>1.00 kg</code>.', isTrue: true },
            { html: 'Từ nhánh đồ thị <code>84 giây</code> đầu tiên, nhiệt dung riêng của mẫu ở trạng thái rắn xác định được là <code>2100 J/(kg·K)</code>.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng.</b><br/><b>b) Sai:</b> Dây nung vẫn cấp đều <code>500 W</code> suốt <code>672 s</code> để bẻ gãy liên kết tinh thể, làm thế năng phân tử và <b>nội năng tăng mạnh</b> dù nhiệt độ (động năng nhiệt trung bình) chưa tăng!<br/><b>c) Đúng:</b> <code>Q<sub>nc</sub> = 500 × 672 = 336000 J = 336 kJ ⇒ m = 336000 / 336000 = 1.00 kg</code>.<br/><b>d) Đúng:</b> Giai đoạn rắn nhận <code>Q₁ = 500 × 84 = 42000 J</code> để tăng <code>ΔT = 20 K</code> ⇒ <code>c<sub>đá</sub> = 42000 / (1.00 × 20) = 2100 J/(kg·K)</code>.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'exp',
          topicId: 206,
          subExam: 4,
          sourceTag: 'Hộp Đen 3 Cực Mạng Hình Sao',
          promptHtml: 'Một hộp đen thụ động có 3 đầu dây ra <code>A, B, C</code>; bên trong chứa đúng 3 điện trở thuần <code>r<sub>A</sub>, r<sub>B</sub>, r<sub>C</sub></code> mắc hình sao (chữ <code>Y</code>, mỗi điện trở nối từ một đầu dây vào chung một nút tâm <code>O</code> ở bên trong hộp). Dùng ôm kế chuẩn đo điện trở giữa từng cặp hai đầu (đầu thứ ba để hở) thu được: <code>R<sub>AB</sub> = 5.0 Ω</code>, <code>R<sub>BC</sub> = 7.0 Ω</code> và <code>R<sub>CA</sub> = 6.0 Ω</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Khi để hở đầu <code>C</code> và đo giữa <code>A, B</code>, không có dòng điện qua <code>r<sub>C</sub></code> nên <code>R<sub>AB</sub> = r<sub>A</sub> + r<sub>B</sub> = 5.0 Ω</code>.', isTrue: true },
            { html: 'Giá trị của ba điện trở bên trong hộp đen lần lượt là <code>r<sub>A</sub> = 2.0 Ω</code>, <code>r<sub>B</sub> = 3.0 Ω</code> và <code>r<sub>C</sub> = 4.0 Ω</code>.', isTrue: true },
            { html: 'Nếu dùng dây dẫn nối tắt hai đầu <code>B</code> và <code>C</code> lại với nhau rồi đo điện trở giữa đầu <code>A</code> và cụm <code>(BC)</code> thì ôm kế chỉ <code>4.0 Ω</code>.', isTrue: false },
            { html: 'Nếu đặt hiệu điện thế <code>U<sub>AB</sub> = 10 V</code> vào hai đầu <code>A, B</code> và mắc vôn kế lý tưởng vào hai đầu <code>C, B</code> thì vôn kế chỉ <code>0 V</code> vì đầu <code>C</code> hở mạch.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng.</b><br/><b>b) Đúng:</b> Cộng 3 phương trình được <code>2(r<sub>A</sub> + r<sub>B</sub> + r<sub>C</sub>) = 18 ⇒ r<sub>A</sub> + r<sub>B</sub> + r<sub>C</sub> = 9 Ω</code> ⇒ <code>r<sub>C</sub> = 9 − 5 = 4 Ω</code>, <code>r<sub>A</sub> = 9 − 7 = 2 Ω</code>, <code>r<sub>B</sub> = 9 − 6 = 3 Ω</code>.<br/><b>c) Sai:</b> Khi chập <code>B ≡ C</code>, ta có <code>r<sub>A</sub> + (r<sub>B</sub> ∥ r<sub>C</sub>) = 2 + (3×4)/(3+4) = 26/7 ≈ 3.71 Ω ≠ 4.0 Ω</code>.<br/><b>d) Sai (Bẫy kinh điển!):</b> Không có dòng qua <code>r<sub>C</sub></code> nghĩa là <code>V<sub>C</sub> = V<sub>O</sub></code> (chứ không phải bằng <code>V<sub>B</sub></code>!), nên vôn kế đo đúng hiệu điện thế trên <code>r<sub>B</sub></code>: <code>U<sub>CB</sub> = U<sub>OB</sub> = [10 / (2 + 3)] × 3 = 6.0 V ≠ 0</code>!'
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 5 (CẤP 3 · LỚP 10–11): TUYỂN CHỌN ĐỘI TUYỂN MỸ F=ma & BPhO
       ====================================================================== */
    {
      id: 'phys_exam_05',
      level: 3,
      sourceBadge: 'F=ma (AAPT) & BPhO',
      title: 'Đề Thi Số 5 (Cấp 3): Tuyển Chọn Đội Tuyển Mỹ F=ma & British Physics Olympiad',
      description: 'Đề thi chuẩn quốc tế Khối 10–11 kết hợp tốc độ nhận diện bảo toàn va chạm – dao động đặc trưng của F=ma (Mỹ) với tư duy sai số thực nghiệm và mạch quá độ của BPhO (Anh).',
      durationMinutes: 75,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 301,
          subExam: 3,
          sourceTag: 'F=ma (AAPT USA)',
          unit: 'm/s',
          acceptedAnswers: ['4', '4.0'],
          tolerance: { value: 4, relTol: 0.005, absTol: 0.02 },
          placeholder: 'Nhập tốc độ của quả cầu M...',
          promptHtml: 'Trên mặt bàn nằm ngang hoàn toàn nhẵn, một quả cầu nhỏ khối lượng <code>m = 1.0 kg</code> chuyển động thẳng với tốc độ <code>v₀ = 10 m/s</code> đến va chạm hoàn toàn đàn hồi xuyên tâm vào quả cầu thứ hai có khối lượng <code>M = 4.0 kg</code> đang đứng yên. Tính tốc độ <code>V</code> của quả cầu <code>M</code> ngay sau va chạm (theo đơn vị m/s).',
          explanationHtml: 'Trong va chạm hoàn toàn đàn hồi một chiều với bia <code>M</code> đứng yên, vận tốc khối tâm là <code>V<sub>G</sub> = mv₀/(m + M) = 2.0 m/s</code>, suy ra tốc độ bia sau va chạm là <code>V = 2V<sub>G</sub> = 2mv₀ / (m + M) = (2 × 1.0 × 10) / (1.0 + 4.0) = 4.0 m/s</code> (còn vật <code>m</code> bật ngược lại với vận tốc <code>−6.0 m/s</code>).'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'wave',
          topicId: 305,
          subExam: 1,
          sourceTag: 'Physics Bowl / F=ma',
          unit: 'N',
          acceptedAnswers: ['8.5'],
          tolerance: { value: 8.5, relTol: 0.005, absTol: 0.03 },
          placeholder: 'Nhập lực đàn hồi cực đại (N)...',
          promptHtml: 'Một con lắc lò xo treo thẳng đứng gồm lò xo nhẹ độ cứng <code>k = 100 N/m</code> và vật nhỏ khối lượng <code>m = 0.25 kg</code>. Lấy <code>g = 10 m/s²</code>. Kích thích cho vật dao động điều hòa theo phương thẳng đứng với biên độ <code>A = 6.0 cm</code>. Tính độ lớn cực đại của lực đàn hồi <code>F<sub>đh,max</sub></code> mà lò xo tác dụng lên điểm treo (theo đơn vị N).',
          explanationHtml: 'Tại VTCB lò xo đã dãn tĩnh một đoạn <code>Δl₀ = mg/k = (0.25 × 10)/100 = 0.025 m = 2.5 cm</code>. Ở biên dưới lò xo dãn nhiều nhất <code>Δl<sub>max</sub> = Δl₀ + A = 0.025 + 0.060 = 0.085 m</code>, nên <code>F<sub>đh,max</sub> = k·Δl<sub>max</sub> = 100 × 0.085 = 8.5 N</code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'exp',
          topicId: 306,
          subExam: 3,
          sourceTag: 'BPhO Experimental Round',
          unit: '%',
          acceptedAnswers: ['2', '2.0'],
          tolerance: { value: 2.0, relTol: 0.01, absTol: 0.02 },
          placeholder: 'Nhập sai số tỉ đối cực đại δg (%)...',
          promptHtml: 'Trong thí nghiệm đo gia tốc trọng trường theo công thức <code>g = 4π²L / T²</code>, chiều dài hiệu dụng của con lắc đơn được đo là <code>L = 80.0 ± 0.8 cm</code> và chu kỳ dao động nhỏ được xác định là <code>T = 1.800 ± 0.009 s</code> (bỏ qua sai số của số <code>π</code>). Tính sai số tỉ đối cực đại <code>δg</code> của phép đo <code>g</code> (theo đơn vị %).',
          explanationHtml: 'Ta có <code>δL = 0.8 / 80.0 = 1.0%</code> và <code>δT = 0.009 / 1.800 = 0.5%</code>. Theo công thức truyền sai số cực đại cho thương số lũy thừa: <code>δg = δL + 2·δT = 1.0% + 2 × 0.5% = 2.0%</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'thermo',
          topicId: 302,
          subExam: 4,
          sourceTag: 'Savchenko Thermodynamics',
          promptHtml: 'Một lượng khí lý tưởng đơn nguyên tử (<code>C<sub>V</sub> = 3R/2</code>) thực hiện quá trình dãn nở sao cho áp suất luôn tỉ lệ thuận với thể tích (<code>p = α·V</code> với <code>α</code> là hằng số dương). Nhiệt dung mol <code>C = δQ / (n·dT)</code> của khí trong quá trình này bằng:',
          options: [
            { key: 'A', html: '<code>1.5 R</code>' },
            { key: 'B', html: '<code>2.0 R</code>' },
            { key: 'C', html: '<code>2.5 R</code>' },
            { key: 'D', html: '<code>3.0 R</code>' }
          ],
          correctOption: 'B',
          explanationHtml: 'Từ <code>p = αV</code> và <code>pV = nRT</code> suy ra <code>αV² = nRT ⇒ 2αV·dV = 2p·dV = nR·dT ⇒ δA = p·dV = (1/2)nR·dT</code>. Vậy <code>δQ = dU + δA = (3/2)nR·dT + (1/2)nR·dT = 2nR·dT ⇒ C = 2.0 R</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'elec',
          topicId: 303,
          subExam: 4,
          sourceTag: 'USAPhO / BPhO',
          promptHtml: 'Một tụ điện có điện dung <code>C = 10 μF</code> ban đầu chưa tích điện được mắc nối tiếp với điện trở <code>R = 50 Ω</code> và khóa <code>K</code> vào nguồn điện một chiều lý tưởng có suất điện động <code>E = 10 V</code>. Tổng nhiệt lượng tỏa ra trên điện trở <code>R</code> kể từ lúc đóng khóa <code>K</code> tới khi tụ tích điện hoàn toàn là:',
          options: [
            { key: 'A', html: '<code>0 mJ</code>' },
            { key: 'B', html: '<code>1.00 mJ</code>' },
            { key: 'C', html: '<code>0.50 mJ</code>' },
            { key: 'D', html: '<code>2.00 mJ</code>' }
          ],
          correctOption: 'C',
          explanationHtml: 'Nguồn bơm điện lượng <code>q = CE</code> nên thực hiện công <code>A<sub>nguồn</sub> = CE² = 1.00 mJ</code>. Tụ tích trữ năng lượng tĩnh điện <code>W<sub>C</sub> = ½CE² = 0.50 mJ</code>. Theo bảo toàn năng lượng, đúng một nửa công của nguồn (<code>Q = A<sub>nguồn</sub> − W<sub>C</sub> = ½CE² = 0.50 mJ</code>) luôn tỏa nhiệt trên điện trở <code>R</code> (không phụ thuộc giá trị <code>R</code>!).'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 304,
          subExam: 2,
          sourceTag: 'BPhO Wave Optics',
          promptHtml: 'Trong thí nghiệm giao thoa khe Young với <code>a = 1.5 mm</code>, <code>L = 1.5 m</code> và bước sóng đơn sắc <code>λ = 0.50 μm</code>, trên đoạn trường giao thoa rộng <code>MN = 6.2 mm</code> đối xứng hai bên vân sáng trung tâm có tổng cộng bao nhiêu vân sáng?',
          options: [
            { key: 'A', html: '<code>11</code> vân sáng' },
            { key: 'B', html: '<code>12</code> vân sáng' },
            { key: 'C', html: '<code>14</code> vân sáng' },
            { key: 'D', html: '<code>13</code> vân sáng' }
          ],
          correctOption: 'D',
          explanationHtml: 'Khoảng vân <code>i = λL/a = 0.50 × 1.5 / 1.5 = 0.50 mm</code>. Miền đối xứng <code>[−3.1; +3.1] mm</code> chứa các vân sáng thỏa <code>−3.1 ≤ 0.50k ≤ 3.1 ⇔ −6.2 ≤ k ≤ 6.2 ⇒ k ∈ {−6, −5, ..., 0, ..., 5, 6}</code> gồm <code>2×6 + 1 = 13</code> vân sáng.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'mech',
          topicId: 301,
          subExam: 1,
          sourceTag: 'F=ma Movable Wedge Cluster',
          promptHtml: 'Trên mặt sàn nằm ngang hoàn toàn nhẵn có đặt một chiếc nêm nhẵn khối lượng <code>M = 3.0 kg</code> đang đứng yên (mặt dốc nối tiếp êm với sàn và đủ cao). Một vật nhỏ khối lượng <code>m = 1.0 kg</code> trượt ngang với tốc độ <code>v₀ = 8.0 m/s</code> leo lên nêm rồi lại trượt ngược trở xuống rời khỏi chân nêm. Lấy <code>g = 10 m/s²</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Trong suốt quá trình tương tác, tổng động lượng theo phương ngang của hệ <code>(m + M)</code> luôn bảo toàn và bằng <code>8.0 kg·m/s</code>.', isTrue: true },
            { html: 'Tại thời điểm vật <code>m</code> đạt độ cao lớn nhất trên nêm, cả vật và nêm đều chuyển động ngang cùng tốc độ <code>2.0 m/s</code> đối với sàn.', isTrue: true },
            { html: 'Độ cao cực đại mà vật <code>m</code> leo lên được trên nêm là <code>3.2 m</code>.', isTrue: false },
            { html: 'Sau khi trượt ngược trở xuống và rời hẳn khỏi chân nêm, vật <code>m</code> chuyển động ngược chiều ban đầu với tốc độ <code>4.0 m/s</code> đối với sàn.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng:</b> <code>Pₓ = mv₀ = 1.0 × 8.0 = 8.0 kg·m/s</code>.<br/><b>b) Đúng:</b> Tại đỉnh leo <code>V = 8.0 / (1.0 + 3.0) = 2.0 m/s</code>.<br/><b>c) Sai:</b> <code>h<sub>max</sub> = [M/(m + M)]·v₀²/(2g) = (3/4)×(64/20) = 2.4 m</code> (<code>3.2 m</code> là bẫy nêm gắn cố định!).<br/><b>d) Đúng:</b> Toàn bộ quá trình lên rồi xuống tương đương một va chạm hoàn toàn đàn hồi 1 chiều: <code>v\' = [(m − M)/(m + M)]v₀ = (−2/4)×8.0 = −4.0 m/s</code> (nêm chạy tiếp với <code>V\' = +4.0 m/s</code>).'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'wave',
          topicId: 305,
          subExam: 3,
          sourceTag: 'Sóng Dừng Hai Đầu Cố Định',
          promptHtml: 'Một sợi dây đàn hồi mảnh dài <code>L = 1.20 m</code> căng ngang có <b>hai đầu giữ cố định</b>. Biết tốc độ truyền sóng ngang trên dây không đổi và bằng <code>v = 48 m/s</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Tần số nhỏ nhất (âm cơ bản) tạo ra được sóng dừng ổn định trên sợi dây này là <code>f₀ = 20 Hz</code>.', isTrue: true },
            { html: 'Khi kích thích dây bằng tần số <code>f = 60 Hz</code>, trên dây xuất hiện sóng dừng gồm <code>3</code> bụng sóng và <code>4</code> nút sóng (tính cả hai đầu dây).', isTrue: true },
            { html: 'Nếu điều chỉnh tần số nguồn rung bằng <code>f = 50 Hz</code> thì trên dây vẫn hình thành sóng dừng ổn định.', isTrue: false },
            { html: 'Khi có sóng dừng ở tần số <code>60 Hz</code>, hai phần tử dây thuộc hai bó sóng liền kề nhau luôn dao động cùng pha với nhau.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng:</b> Dây hai đầu cố định có <code>f₀ = v / (2L) = 48 / 2.40 = 20 Hz</code>.<br/><b>b) Đúng:</b> <code>60 Hz = 3f₀</code> (họa âm bậc 3) có <code>3</code> bó sóng (<code>3</code> bụng, <code>3 + 1 = 4</code> nút).<br/><b>c) Sai:</b> Chỉ các bội nguyên của <code>20 Hz</code> (<code>20, 40, 60, 80... Hz</code>) mới cộng hưởng sóng dừng.<br/><b>d) Sai:</b> Trong sóng dừng, các điểm trên cùng một bó dao động cùng pha, còn hai bó liền kề qua một nút luôn dao động <b>ngược pha</b> nhau!'
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 6 (CẤP 3 · LỚP 10–11): OLYMPIC TRUYỀN THỐNG 30/4 & DUYÊN HẢI
       ====================================================================== */
    {
      id: 'phys_exam_06',
      level: 3,
      sourceBadge: 'Olympic 30/4 & Duyên Hải',
      title: 'Đề Thi Số 6 (Cấp 3): Olympic Truyền Thống 30/4 & Trại Hè Duyên Hải Bắc Bộ',
      description: 'Tuyển chọn các dạng toán tự luận & trắc nghiệm nâng cao đặc trưng của khối Chuyên Lý Việt Nam Lớp 10–11: Chu trình p–V, Mạch nhiều nguồn Millman, Lăng kính – Giao thoa hai bức xạ và Tụ điện biến đổi hình học.',
      durationMinutes: 75,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'thermo',
          topicId: 302,
          subExam: 2,
          sourceTag: 'Olympic 30/4 Khối 10',
          unit: 'J',
          acceptedAnswers: ['1200'],
          tolerance: { value: 1200, relTol: 0.005, absTol: 2 },
          placeholder: 'Nhập công chu trình A (J)...',
          promptHtml: 'Một khối khí lý tưởng thực hiện chu trình khép kín <code>1 → 2 → 3 → 1</code> có dạng tam giác vuông trên giản đồ <code>p–V</code>: <code>1(p₀, V₀) → 2(3p₀, V₀)</code> đẳng tích, <code>2(3p₀, V₀) → 3(3p₀, 4V₀)</code> đẳng áp, và <code>3(3p₀, 4V₀) → 1(p₀, V₀)</code> là đoạn thẳng nén giảm áp trở về trạng thái đầu. Biết <code>p₀V₀ = 400 J</code>. Tính công cơ học thuần <code>A</code> mà khối khí sinh ra trong một chu trình (theo đơn vị J).',
          explanationHtml: 'Chu trình đi theo chiều kim đồng hồ trên mặt phẳng <code>p–V</code> nên sinh công dương bằng diện tích tam giác vuông: <code>A = ½ × (3p₀ − p₀) × (4V₀ − V₀) = ½ × 2p₀ × 3V₀ = 3p₀V₀ = 3 × 400 = 1200 J</code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'elec',
          topicId: 303,
          subExam: 1,
          sourceTag: 'Trại hè Duyên Hải Khối 11',
          unit: 'V',
          acceptedAnswers: ['10', '10.0'],
          tolerance: { value: 10, relTol: 0.005, absTol: 0.05 },
          placeholder: 'Nhập hiệu điện thế U(AB) (V)...',
          promptHtml: 'Giữa hai nút mạch <code>A</code> và <code>B</code> có ba nhánh mắc song song: nhánh 1 gồm nguồn điện <code>E₁ = 18 V, r₁ = 2.0 Ω</code> (cực dương nối với <code>A</code>); nhánh 2 gồm nguồn điện <code>E₂ = 12 V, r₂ = 2.0 Ω</code> (cực dương nối với <code>A</code>); nhánh 3 là điện trở thuần <code>R = 2.0 Ω</code>. Tính hiệu điện thế <code>U<sub>AB</sub> = V<sub>A</sub> − V<sub>B</sub></code> (theo đơn vị V).',
          explanationHtml: 'Áp dụng định lý điện thế nút Millman: <code>U<sub>AB</sub> = (E₁/r₁ + E₂/r₂) / (1/r₁ + 1/r₂ + 1/R) = (18/2 + 12/2) / (0.5 + 0.5 + 0.5) = 15 / 1.5 = 10 V</code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'opt',
          topicId: 304,
          subExam: 1,
          sourceTag: 'Olympic 30/4 Quang Học',
          unit: '',
          acceptedAnswers: ['1.73', '1.732', '√3'],
          tolerance: { value: 1.73205, relTol: 0.01, absTol: 0.015 },
          placeholder: 'Nhập chiết suất n (làm tròn 2 chữ số)...',
          promptHtml: 'Một lăng kính thủy tinh có tiết diện thẳng là tam giác đều (góc chiết quang <code>A = 60°</code>) đặt trong không khí. Khi chiếu chùm tia sáng đơn sắc qua lăng kính ở vị trí cho góc lệch cực tiểu thì đo được góc lệch cực tiểu đúng bằng <code>D<sub>min</sub> = 60°</code>. Tính chiết suất <code>n</code> của thủy tinh làm lăng kính đối với ánh sáng đó (làm tròn đến 2 chữ số thập phân).',
          explanationHtml: 'Áp dụng công thức lăng kính ở góc lệch cực tiểu: <code>n = sin[(A + D<sub>min</sub>)/2] / sin(A/2) = sin 60° / sin 30° = (√3 / 2) / (1 / 2) = √3 ≈ 1.73</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'wave',
          topicId: 305,
          subExam: 1,
          sourceTag: 'HSG Tỉnh Chuyên Lý',
          promptHtml: 'Một con lắc lò xo treo thẳng đứng tại vị trí cân bằng lò xo dãn một đoạn <code>Δl₀ = 4.0 cm</code>. Kích thích cho quả nặng dao động điều hòa theo phương thẳng đứng với biên độ <code>A = 8.0 cm</code>. Trong một chu kỳ dao động, tỉ số giữa khoảng thời gian lò xo bị <b>nén</b> và khoảng thời gian lò xo bị <b>dãn</b> bằng:',
          options: [
            { key: 'A', html: '<code>1 / 2</code>' },
            { key: 'B', html: '<code>1 / 3</code>' },
            { key: 'C', html: '<code>1 / 4</code>' },
            { key: 'D', html: '<code>2 / 3</code>' }
          ],
          correctOption: 'A',
          explanationHtml: 'Chọn trục hướng xuống, lò xo bị nén khi <code>x &lt; −Δl₀ = −A/2</code>. Trên đường tròn lượng giác, cung ứng với <code>x &lt; −A/2</code> có góc ở tâm là <code>2·arccos(1/2) = 120°</code> (chiếm <code>T/3</code>), còn thời gian lò xo dãn ứng với <code>240°</code> (chiếm <code>2T/3</code>). Vậy <code>t<sub>nén</sub> / t<sub>dãn</sub> = 1 / 2</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'exp',
          topicId: 306,
          subExam: 1,
          sourceTag: 'EuPhO / BPhO Methodology',
          promptHtml: 'Trong bài thực hành đo <code>g</code> bằng đồ thị <code>T²</code> theo chiều dài <code>L</code> của con lắc đơn, nếu học sinh luôn kéo con lắc lệch tới biên độ góc khá lớn <code>α₀ = 20°</code> ở mọi lần đo mà vẫn dùng công thức góc nhỏ <code>g<sub>đo</sub> = 4π² / a</code> (với <code>a</code> là hệ số góc đồ thị <code>T²–L</code>) thì sai số hệ thống sẽ làm giá trị <code>g<sub>đo</sub></code>:',
          options: [
            { key: 'A', html: 'Lớn hơn nhẹ so với giá trị <code>g</code> thực tế.' },
            { key: 'B', html: 'Nhỏ hơn nhẹ so với giá trị <code>g</code> thực tế (vì chu kỳ thật ở góc lớn dài hơn công thức góc nhỏ làm hệ số góc <code>a</code> bị tăng lên).' },
            { key: 'C', html: 'Không bị ảnh hưởng gì vì phép lấy hệ số góc đã khử được sai số góc lớn.' },
            { key: 'D', html: 'Chỉ làm thay đổi tung độ gốc chứ không làm đổi hệ số góc.' }
          ],
          correctOption: 'B',
          explanationHtml: 'Ở biên độ <code>α₀</code> không đổi, chu kỳ thật tuân theo công thức Bernoulli <code>T ≈ 2π√(L/g)·(1 + α₀²/16)</code> nên <code>T² ≈ [4π²(1 + α₀²/8)/g]·L</code> — hệ số góc <code>a</code> bị <b>nhân lớn lên</b> một thừa số <code>(1 + α₀²/8)</code>, khiến <code>g<sub>đo</sub> = 4π²/a</code> <b>nhỏ hơn</b> giá trị thực khoảng <code>1.5%</code>!'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mech',
          topicId: 301,
          subExam: 4,
          sourceTag: 'Olympic 30/4 Cơ Học',
          promptHtml: 'Một viên đạn khối lượng <code>m = 20 g</code> bay ngang với tốc độ <code>v₀ = 300 m/s</code> xuyên qua một khúc gỗ khối lượng <code>M = 1.00 kg</code> đang nằm yên trên mặt sàn ngang nhẵn, rồi bay ra khỏi khúc gỗ với tốc độ <code>v₁ = 100 m/s</code> theo hướng ban đầu. Tổng phần cơ năng đã chuyển hóa thành nhiệt và công phá hủy gỗ trong quá trình đạn xuyên qua là:',
          options: [
            { key: 'A', html: '<code>800 J</code>' },
            { key: 'B', html: '<code>784 J</code>' },
            { key: 'C', html: '<code>792 J</code>' },
            { key: 'D', html: '<code>892 J</code>' }
          ],
          correctOption: 'C',
          explanationHtml: 'Bảo toàn động lượng ngang: <code>0.020 × 300 = 0.020 × 100 + 1.00 × V ⇒ V = 4.0 m/s</code>. Động năng đầu <code>K₀ = ½×0.020×300² = 900 J</code>; tổng động năng sau <code>K<sub>sau</sub> = ½×0.020×100² + ½×1.00×4.0² = 100 + 8 = 108 J</code>. Năng lượng hao hụt thành nhiệt là <code>ΔK = 900 − 108 = 792 J</code>.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'elec',
          topicId: 303,
          subExam: 3,
          sourceTag: 'Tĩnh Điện Tụ Phẳng Chuyên Lý 11',
          promptHtml: 'Một tụ điện phẳng có lớp điện môi không khí, điện dung ban đầu <code>C₀ = 6.0 μF</code> được nối vào nguồn điện không đổi có hiệu điện thế <code>U₀ = 100 V</code> cho đến khi ổn định. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Ở trạng thái ban đầu, điện tích của tụ là <code>600 μC</code> và năng lượng điện trường trong tụ là <code>30 mJ</code>.', isTrue: true },
            { html: 'Nếu <b>ngắt tụ khỏi nguồn</b> rồi kéo tịnh tiến hai bản tụ ra xa nhau làm khoảng cách giữa hai bản tăng gấp đôi (bỏ qua hiệu ứng bờ) thì hiệu điện thế giữa hai bản tăng lên <code>200 V</code>.', isTrue: true },
            { html: 'Trong thao tác ở ý b (ngắt nguồn rồi kéo hai bản xa gấp đôi), năng lượng điện trường trong tụ giảm xuống còn <code>15 mJ</code>.', isTrue: false },
            { html: 'Nếu <b>giữ tụ luôn nối với nguồn 100 V</b> rồi nhúng ngập hoàn toàn khoảng không gian giữa hai bản tụ vào dầu cách điện có hằng số điện môi <code>ε = 2.5</code> thì điện tích trên tụ tăng lên thành <code>1500 μC</code>.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng:</b> <code>Q₀ = 6×100 = 600 μC</code>; <code>W₀ = ½×6×10⁻⁶×10⁴ = 0.030 J = 30 mJ</code>.<br/><b>b) Đúng:</b> Ngắt nguồn giữ <code>Q₀ = 600 μC</code> không đổi; <code>d</code> tăng 2 lần làm <code>C\' = C₀/2 = 3.0 μF ⇒ U\' = Q₀/C\' = 200 V</code>.<br/><b>c) Sai:</b> <code>W\' = Q₀²/(2C\') = 2W₀ = 60 mJ</code> (năng lượng <b>tăng gấp đôi</b> do ngoại lực tay người phải thực hiện công cơ học <code>+30 mJ</code> để kéo hai bản tích điện trái dấu ra xa nhau!).<br/><b>d) Đúng:</b> Giữ <code>U₀ = 100 V</code>, <code>C\'\' = εC₀ = 15 μF ⇒ Q\'\' = 15 × 100 = 1500 μC</code>.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'opt',
          topicId: 304,
          subExam: 4,
          sourceTag: 'Giao Thoa Hai Bức Xạ Trùng Vân',
          promptHtml: 'Trong thí nghiệm giao thoa khe Young đặt trong không khí với <code>a = 1.0 mm</code>, <code>L = 2.0 m</code>, nguồn sáng phát đồng thời hai bức xạ đơn sắc có bước sóng <code>λ₁ = 0.48 μm</code> (màu lam) và <code>λ₂ = 0.64 μm</code> (màu đỏ cam). Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Khoảng vân riêng của hai bức xạ trên màn quan sát lần lượt là <code>i₁ = 0.96 mm</code> và <code>i₂ = 1.28 mm</code>.', isTrue: true },
            { html: 'Khoảng cách ngắn nhất giữa hai vân sáng liên tiếp có cùng màu với vân sáng trung tâm là <code>3.84 mm</code>.', isTrue: true },
            { html: 'Tại vị trí cách vân sáng trung tâm một khoảng <code>x = 1.92 mm</code> trên màn là một vạch tối hoàn toàn do hai vân tối của hai bức xạ trùng nhau.', isTrue: false },
            { html: 'Trong khoảng giữa hai vân sáng liên tiếp cùng màu với vân trung tâm (không tính hai vân biên đó) có đúng <code>5</code> vân sáng đơn sắc.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng:</b> <code>i₁ = 0.48×2/1 = 0.96 mm</code>; <code>i₂ = 0.64×2/1 = 1.28 mm</code>.<br/><b>b) Đúng:</b> <code>k₁/k₂ = λ₂/λ₁ = 64/48 = 4/3 ⇒ i<sub>trùng</sub> = 4i₁ = 3i₂ = 3.84 mm</code>.<br/><b>c) Sai:</b> Tại <code>x = 1.92 mm</code> ta có <code>1.92 / 0.96 = 2</code> (là <b>vân sáng bậc 2 màu lam</b>!) trùng với <code>1.92 / 1.28 = 1.5</code> (vân tối thứ 2 của đỏ cam) — do tỷ số tối giản <code>4 : 3</code> có một số chẵn và một số lẻ nên hệ này <b>không bao giờ có vị trí trùng hai vân tối</b>!<br/><b>d) Đúng:</b> Trong khoảng <code>(0; 3.84 mm)</code> có <code>3</code> vân lam (<code>k₁ = 1, 2, 3</code>) và <code>2</code> vân đỏ cam (<code>k₂ = 1, 2</code>) đôi một không trùng nhau ⇒ tổng cộng <code>5</code> vân sáng đơn sắc.'
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 7 (CẤP 4 · LỚP 11–12): HSG QUỐC GIA VPhO & TẠP CHÍ KVANT NGA
       ====================================================================== */
    {
      id: 'phys_exam_07',
      level: 4,
      sourceBadge: 'HSG Quốc Gia VPhO & Kvant',
      title: 'Đề Thi Số 7 (Cấp 4): Học Sinh Giỏi Quốc Gia Vật Lí (VPhO) & Tuyển Tập Kvant',
      description: 'Đề thi nâng cao cấp Quốc gia bao quát động lực học vật rắn lăn, bơm lạnh Carnot, cực trị cảm ứng – RLC, vận tốc ảnh dọc trục, phân rã hạt nhân và thứ nguyên giọt chất lỏng.',
      durationMinutes: 90,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'mech',
          topicId: 401,
          subExam: 1,
          sourceTag: 'VPhO Cơ Vật Rắn',
          unit: 'm/s',
          acceptedAnswers: ['6', '6.0'],
          tolerance: { value: 6, relTol: 0.005, absTol: 0.03 },
          placeholder: 'Nhập tốc độ khối tâm v (m/s)...',
          promptHtml: 'Một quả cầu rỗng thành mỏng đồng chất có khối lượng <code>M</code>, bán kính <code>R</code> (mô-men quán tính đối với trục đi qua tâm là <code>I = (2/3)MR²</code>) được thả nhẹ từ trạng thái nghỉ ở độ cao <code>h = 3.00 m</code> để lăn không trượt xuống một mặt phẳng nghiêng cố định. Lấy <code>g = 10 m/s²</code>. Tính tốc độ khối tâm <code>v</code> của quả cầu rỗng khi tới chân mặt phẳng nghiêng (theo đơn vị m/s).',
          explanationHtml: 'Lăn không trượt nên ma sát nghỉ không sinh công và <code>v = ωR</code>. Bảo toàn cơ năng: <code>Mgh = ½Mv² + ½(2/3 MR²)(v/R)² = (5/6)Mv² ⇒ v = √[(6/5)gh] = √[(6/5) × 10 × 3.00] = √36 = 6.0 m/s</code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'thermo',
          topicId: 402,
          subExam: 1,
          sourceTag: 'Kvant Thermodynamics',
          unit: 'J',
          acceptedAnswers: ['240', '240.0'],
          tolerance: { value: 240, relTol: 0.005, absTol: 1 },
          placeholder: 'Nhập công điện tối thiểu A (J)...',
          promptHtml: 'Một máy làm lạnh lý tưởng hoạt động theo chu trình Carnot ngược, lấy nhiệt từ buồng đông lạnh ở nhiệt độ <code>t₂ = −23 °C</code> và nhả nhiệt ra không khí phòng ở nhiệt độ <code>t₁ = 27 °C</code> (lấy <code>T(K) = t(°C) + 273</code>). Để hút được nhiệt lượng <code>Q₂ = 1200 J</code> ra khỏi buồng đông lạnh, máy nén phải tiêu tốn công cơ học tối thiểu <code>A</code> bằng bao nhiêu Joule?',
          explanationHtml: 'Đổi sang Kelvin: <code>T₂ = −23 + 273 = 250 K</code>, <code>T₁ = 27 + 273 = 300 K</code>. Chu trình Carnot thuận nghịch có <code>Q₁ / T₁ = Q₂ / T₂ ⇒ (Q₂ + A) / 300 = Q₂ / 250 ⇒ A = Q₂·(T₁ − T₂)/T₂ = 1200 × (50 / 250) = 240 J</code> (hệ số làm lạnh <code>COP = 1200 / 240 = 5.0</code>).'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'elec',
          topicId: 403,
          subExam: 3,
          sourceTag: 'VPhO Điện Xoay Chiều',
          unit: 'V',
          acceptedAnswers: ['250', '250.0'],
          tolerance: { value: 250, relTol: 0.005, absTol: 1 },
          placeholder: 'Nhập điện áp cực đại U(L,max) (V)...',
          promptHtml: 'Đặt điện áp xoay chiều có giá trị hiệu dụng không đổi <code>U = 150 V</code>, tần số không đổi vào hai đầu đoạn mạch mắc nối tiếp gồm điện trở thuần <code>R = 90 Ω</code>, tụ điện có dung kháng <code>Z<sub>C</sub> = 120 Ω</code> và cuộn cảm thuần có độ tự cảm <code>L</code> thay đổi được. Điều chỉnh <code>L</code> để điện áp hiệu dụng trên cuộn cảm đạt cực đại <code>U<sub>L,max</sub></code>. Tính giá trị <code>U<sub>L,max</sub></code> (theo đơn vị V).',
          explanationHtml: 'Đối ngẫu với bài toán cực đại trên tụ điện, khi biến thiên <code>L</code> thì điện áp trên cuộn cảm đạt cực đại tại <code>Z<sub>L</sub> = (R² + Z<sub>C</sub>²)/Z<sub>C</sub> = (90² + 120²)/120 = 187.5 Ω</code> với giá trị <code>U<sub>L,max</sub> = U·√(R² + Z<sub>C</sub>²) / R = 150 × 150 / 90 = 250 V</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 404,
          subExam: 4,
          sourceTag: 'Savchenko Geometrical Optics',
          promptHtml: 'Một điểm sáng đặt trên trục chính trước một thấu kính phân kỳ có tiêu cự <code>f = −20 cm</code>, dao động điều hòa dọc theo trục chính với biên độ rất nhỏ quanh vị trí cân bằng cách thấu kính <code>d = 20 cm</code>. Biết tốc độ cực đại của điểm sáng là <code>v₀ = 12 cm/s</code>. Tốc độ cực đại của ảnh ảo qua thấu kính là:',
          options: [
            { key: 'A', html: '<code>6.0 cm/s</code>' },
            { key: 'B', html: '<code>3.0 cm/s</code>' },
            { key: 'C', html: '<code>24 cm/s</code>' },
            { key: 'D', html: '<code>48 cm/s</code>' }
          ],
          correctOption: 'B',
          explanationHtml: 'Tại <code>d = +20 cm</code> và <code>f = −20 cm</code>: <code>d\' = (20 × (−20)) / (20 − (−20)) = −10 cm</code> ⇒ độ phóng đại ngang <code>|k| = |d\'/d| = 1/2</code>. Vì dao động nhỏ diễn ra <b>dọc theo trục chính</b> nên tốc độ nhân với bình phương <code>k² = 1/4</code>: <code>v\'<sub>max</sub> = (1/4) × 12 = 3.0 cm/s</code>!'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'wave',
          topicId: 405,
          subExam: 3,
          sourceTag: 'VPhO Vật Lí Hạt Nhân',
          promptHtml: `Một hạt nhân Poloni ${NUC(210, 84, 'Po')} đang đứng yên tự phân rã phóng xạ α (${NUC(4, 2, 'He')}) tạo thành hạt nhân con Chì ${NUC(206, 82, 'Pb')}. Lấy khối lượng các hạt nhân tỉ lệ với số khối của chúng. Hạt α mang đi bao nhiêu phần trăm tổng năng lượng tỏa ra (dưới dạng động năng) của phản ứng phân rã?`,
          options: [
            { key: 'A', html: '<code>1.90%</code>' },
            { key: 'B', html: '<code>96.2%</code>' },
            { key: 'C', html: '<code>50.0%</code>' },
            { key: 'D', html: '<code>98.1%</code>' }
          ],
          correctOption: 'D',
          explanationHtml: 'Hạt mẹ đứng yên nên <code>p<sub>α</sub> = p<sub>Pb</sub></code>. Do <code>K = p²/(2m)</code> nên động năng chia tỉ lệ nghịch với khối lượng: <code>K<sub>α</sub> / (K<sub>α</sub> + K<sub>Pb</sub>) = m<sub>Pb</sub> / (m<sub>α</sub> + m<sub>Pb</sub>) = 206 / (4 + 206) = 206 / 210 ≈ 98.1%</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'exp',
          topicId: 406,
          subExam: 2,
          sourceTag: 'Lord Rayleigh / Buckingham Π',
          promptHtml: 'Trong môi trường vi trọng lực trên trạm vũ trụ quốc tế ISS, một giọt nước hình cầu tự do bán kính <code>R</code>, khối lượng riêng <code>ρ</code> (<code>kg/m³</code>) và hệ số căng bề mặt <code>σ</code> (<code>N/m</code>) khi bị kích thích nhẹ sẽ dao động hình dạng với tần số riêng <code>f</code>. Theo phân tích thứ nguyên Buckingham Π, tần số <code>f</code> tỉ lệ theo quy luật nào?',
          options: [
            { key: 'A', html: '<code>f ∝ √(σ / (ρ·R))</code>' },
            { key: 'B', html: '<code>f ∝ √(σ / (ρ·R²))</code>' },
            { key: 'C', html: '<code>f ∝ √(σ / (ρ·R³))</code>' },
            { key: 'D', html: '<code>f ∝ √(ρ·R³ / σ)</code>' }
          ],
          correctOption: 'C',
          explanationHtml: 'Thứ nguyên <code>[σ] = M·T⁻²</code>, <code>[ρ] = M·L⁻³</code>, <code>[R] = L</code>. Để khử <code>M</code> và <code>L</code> đồng thời thu được <code>[f] = T⁻¹</code>, ta có <code>[σ / (ρ·R³)] = (M·T⁻²) / (M·L⁻³ · L³) = T⁻² ⇒ f ∝ √(σ / (ρ·R³))</code> (dao động giọt cầu Rayleigh!).'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'mech',
          topicId: 401,
          subExam: 2,
          sourceTag: 'Con Lăn Yo-Yo Trọng Trường',
          promptHtml: 'Một sợi dây mảnh rất nhẹ không dãn được quấn nhiều vòng quanh mặt trụ của một khối trụ đặc đồng chất khối lượng <code>M = 2.0 kg</code>, bán kính <code>R</code> (mô-men quán tính đối với trục trụ là <code>I = ½MR²</code>). Giữ cố định đầu tự do của dây lên trần nhà rồi thả nhẹ cho khối trụ rơi thẳng đứng xuống dưới sao cho đoạn dây treo luôn thẳng đứng và không trượt trên mặt trụ. Lấy <code>g = 10 m/s²</code>. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Gia tốc rơi thẳng đứng của khối tâm hình trụ không đổi và bằng <code>(2/3)g ≈ 6.67 m/s²</code>.', isTrue: true },
            { html: 'Lực căng của sợi dây treo trong suốt quá trình khối trụ rơi xuống có độ lớn bằng <code>10.0 N</code>.', isTrue: false },
            { html: 'Khi khối tâm hình trụ rơi xuống được quãng đường <code>h = 1.20 m</code> kể từ lúc thả, tốc độ tịnh tiến của khối tâm đạt đúng <code>4.0 m/s</code>.', isTrue: true },
            { html: 'Ở mọi thời điểm khi đang rơi, động năng quay quanh khối tâm bằng đúng một nửa động năng tịnh tiến của khối tâm.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng &amp; b) Sai:</b> Liên kết không trượt <code>a = γR</code>; phương trình lực <code>Mg − T = Ma</code> và phương trình mô-men <code>T·R = (½MR²)·(a/R) ⇒ T = ½Ma</code>. Thế vào được <code>Mg = (3/2)Ma ⇒ a = (2/3)g</code> và lực căng dây là <code>T = (1/3)Mg = 20/3 ≈ 6.67 N ≠ 10.0 N</code>!<br/><b>c) Đúng:</b> <code>v = √(2ah) = √[2 × (20/3) × 1.20] = √16 = 4.0 m/s</code>.<br/><b>d) Đúng:</b> <code>K<sub>quay</sub> = ½(½MR²)(v/R)² = ¼Mv² = ½·(½Mv²) = ½K<sub>tt</sub></code>.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'thermo',
          topicId: 402,
          subExam: 4,
          sourceTag: 'Dãn Nở Tự Do Joule Vào Chân Không',
          promptHtml: 'Một bình cứng có vỏ cách nhiệt tuyệt đối được chia làm hai ngăn bởi một vách mỏng: ngăn bên trái thể tích <code>V₀</code> chứa <code>n = 1.0 mol</code> khí lý tưởng đơn nguyên tử ở nhiệt độ <code>T₀ = 300 K</code>, áp suất <code>p₀</code>; ngăn bên phải thể tích <code>2V₀</code> được hút <b>chân không</b> hoàn toàn. Người ta chọc thủng vách ngăn để khí dãn nở tự do chiếm toàn bộ thể tích <code>3V₀</code> và chờ đến khi khí cân bằng nhiệt động trở lại. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Trong quá trình dãn nở tự do vào chân không, khối khí không thực hiện công lên môi trường ngoài (<code>A = 0</code>) và không trao đổi nhiệt (<code>Q = 0</code>) nên nội năng không đổi.', isTrue: true },
            { html: 'Theo phương trình đoạn nhiệt Poisson <code>T·V<sup>2/3</sup> = const</code>, nhiệt độ cân bằng cuối của khí hạ xuống còn <code>300 / 3<sup>2/3</sup> ≈ 144 K</code>.', isTrue: false },
            { html: 'Ở trạng thái cân bằng cuối cùng, nhiệt độ khí vẫn bằng <code>300 K</code> và áp suất khí giảm xuống còn <code>p₀ / 3</code>.', isTrue: true },
            { html: 'Vì nhiệt độ đầu và cuối của khối khí bằng nhau nên độ biến thiên entropy của khối khí trong quá trình này bằng <code>0</code>.', isTrue: false }
          ],
          explanationHtml: '<b>a) Đúng &amp; c) Đúng:</b> Bình cứng tổng thể tích cố định và cách nhiệt nên <code>A = 0, Q = 0 ⇒ ΔU = 0</code>. Với khí lý tưởng <code>U</code> chỉ phụ thuộc <code>T</code> nên <code>T<sub>cuối</sub> = T₀ = 300 K</code>; thể tích tăng lên <code>3V₀</code> nên <code>p<sub>cuối</sub> = p₀ / 3</code>.<br/><b>b) Sai:</b> Dãn tự do vào chân không là quá trình <b>bất thuận nghịch</b> hoàn toàn không được phép dùng phương trình Poisson!<br/><b>d) Sai:</b> Entropy là hàm trạng thái; tính qua đường đẳng nhiệt thuận nghịch nối hai trạng thái đầu–cuối cho <code>ΔS = nR·ln(3V₀/V₀) = R·ln 3 &gt; 0</code> (entropy tăng đúng theo Nguyên lý II!).'
        }
      ]
    },

    /* ======================================================================
       BỘ ĐỀ 8 (CẤP 4 · LỚP 11–12): ASIAN PHYSICS OLYMPIAD (APhO) & ĐỈNH CAO IPhO
       ====================================================================== */
    {
      id: 'phys_exam_08',
      level: 4,
      sourceBadge: 'APhO & IPhO Quốc Tế',
      title: 'Đề Thi Số 8 (Cấp 4): Asian Physics Olympiad (APhO) & Đỉnh Cao IPhO Quốc Tế',
      description: 'Thử thách đỉnh cao kết hợp đa mô hình chuẩn đề thi Quốc tế APhO – IPhO: Thanh quay Faraday, Tán xạ Compton 90°, Hồi quy tắt dần, Lò xo từ trường cuộn cảm và Hiệu ứng giật lùi hạt nhân Mössbauer.',
      durationMinutes: 90,
      questions: [
        {
          type: 'short',
          points: 1.0,
          domain: 'elec',
          topicId: 403,
          subExam: 1,
          sourceTag: 'APhO Electromagnetism',
          unit: 'V',
          acceptedAnswers: ['4', '4.0'],
          tolerance: { value: 4, relTol: 0.005, absTol: 0.02 },
          placeholder: 'Nhập suất điện động cảm ứng e (V)...',
          promptHtml: 'Một thanh kim loại thẳng dài <code>L = 0.80 m</code> quay đều với tốc độ góc <code>ω = 25 rad/s</code> quanh một trục cố định đi qua một đầu mút <code>O</code> của thanh, trong một mặt phẳng vuông góc với các đường sức của từ trường đều <code>B = 0.50 T</code>. Tính độ lớn suất điện động cảm ứng xuất hiện giữa hai đầu thanh (theo đơn vị V).',
          explanationHtml: 'Trong thời gian <code>dt</code>, thanh quét diện tích hình quạt <code>dS = ½L²·dφ = ½ωL²·dt</code> (hoặc lấy vận tốc trung bình của thanh <code>v<sub>tb</sub> = ωL / 2</code>): <code>|e| = B·(dS/dt) = ½B·ω·L² = 0.5 × 0.50 × 25 × 0.80² = 4.0 V</code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'wave',
          topicId: 405,
          subExam: 4,
          sourceTag: 'IPhO Quantum & Relativity',
          unit: 'keV',
          acceptedAnswers: ['85', '85.0'],
          tolerance: { value: 85, relTol: 0.005, absTol: 0.5 },
          placeholder: 'Nhập động năng Kₑ của êlectron (keV)...',
          promptHtml: 'Một phôtôn tia X có năng lượng ban đầu <code>ε₀ = 255 keV</code> bay tới tán xạ Compton lên một êlectron tự do đang đứng yên (lấy năng lượng nghỉ của êlectron <code>m<sub>e</sub>c² = 510 keV</code>). Biết phôtôn tán xạ bay ra theo phương vuông góc (<code>θ = 90°</code>) với phương bay tới ban đầu. Tính động năng <code>K<sub>e</sub></code> mà êlectron giật lùi nhận được (theo đơn vị keV).',
          explanationHtml: 'Áp dụng công thức Compton dạng nghịch đảo năng lượng tại <code>θ = 90°</code> (<code>cos 90° = 0</code>): <code>1/ε\' = 1/ε₀ + (1 − cos 90°)/(m<sub>e</sub>c²) = 1/255 + 1/510 = 3/510 = 1/170 ⇒ ε\' = 170 keV</code>. Bảo toàn năng lượng cho <code>K<sub>e</sub> = ε₀ − ε\' = 255 − 170 = 85 keV</code>.'
        },
        {
          type: 'short',
          points: 1.0,
          domain: 'exp',
          topicId: 406,
          subExam: 4,
          sourceTag: 'IPhO Experimental Regression',
          unit: 's⁻¹',
          acceptedAnswers: ['0.04', '1/25'],
          tolerance: { value: 0.04, relTol: 0.01, absTol: 0.0005 },
          placeholder: 'Nhập hệ số tắt dần β (s⁻¹)...',
          promptHtml: 'Trong thí nghiệm khảo sát dao động tắt dần nhớt của một con lắc, biên độ dao động giảm chậm theo quy luật hàm mũ <code>A(t) = A₀·e<sup>−β·t</sup></code>. Khi vẽ đồ thị bán lôgarit biểu diễn <code>Y = ln(A / 1 cm)</code> theo thời gian <code>t</code> (tính bằng giây <code>s</code>), đường thẳng hồi quy đi qua hai điểm chuẩn <code>(t₁ = 5.0 s; Y₁ = 2.40)</code> và <code>(t₂ = 45.0 s; Y₂ = 0.80)</code>. Tính hệ số tắt dần <code>β</code> (theo đơn vị s⁻¹).',
          explanationHtml: 'Lấy lôgarit tự nhiên: <code>Y(t) = ln A₀ − β·t</code>. Hệ số góc của đường thẳng bằng <code>−β = (0.80 − 2.40) / (45.0 − 5.0) = −1.60 / 40.0 = −0.040 s⁻¹ ⇒ β = 0.04 s⁻¹</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'mech',
          topicId: 401,
          subExam: 3,
          sourceTag: 'IPhO Astrophysics',
          promptHtml: 'Hai vệ tinh nhân tạo chuyển động trên hai quỹ đạo tròn quanh cùng một hành tinh với bán kính quỹ đạo lần lượt là <code>r₁</code> và <code>r₂ = 4r₁</code>. Theo Định luật III Kepler, tỉ số giữa chu kỳ quay <code>T₂ / T₁</code> của hai vệ tinh bằng:',
          options: [
            { key: 'A', html: '<code>2</code>' },
            { key: 'B', html: '<code>4</code>' },
            { key: 'C', html: '<code>8</code>' },
            { key: 'D', html: '<code>16</code>' }
          ],
          correctOption: 'C',
          explanationHtml: 'Định luật III Kepler <code>(T₂ / T₁)² = (r₂ / r₁)³ = 4³ = 64 ⇒ T₂ / T₁ = √64 = 8</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'opt',
          topicId: 404,
          subExam: 3,
          sourceTag: 'APhO Optical Instruments',
          promptHtml: 'Một kính thiên văn khúc xạ Kepler gồm vật kính là thấu kính hội tụ có tiêu cự <code>f₁ = 30 cm</code> (hướng về vật ở rất xa) ghép đồng trục với thị kính là thấu kính hội tụ có tiêu cự <code>f₂ = 6.0 cm</code>. Khi điều chỉnh kính ở chế độ vô tiêu (ngắm chừng ở vô cực, khoảng cách hai kính là <code>a = 36 cm</code>), số bội giác góc <code>G<sub>∞</sub></code> của kính bằng:',
          options: [
            { key: 'A', html: '<code>3.0</code>' },
            { key: 'B', html: '<code>5.0</code>' },
            { key: 'C', html: '<code>6.0</code>' },
            { key: 'D', html: '<code>0.20</code>' }
          ],
          correctOption: 'B',
          explanationHtml: 'Khi ngắm chừng ở vô cực, tiêu điểm ảnh của vật kính trùng tiêu điểm vật của thị kính (<code>a = f₁ + f₂ = 36 cm</code>), số bội giác góc là <code>G<sub>∞</sub> = f₁ / f₂ = 30 / 6.0 = 5.0</code>.'
        },
        {
          type: 'mcq',
          points: 1.0,
          domain: 'thermo',
          topicId: 402,
          subExam: 3,
          sourceTag: 'EuPhO Acoustic Thermodynamics',
          promptHtml: 'Sóng âm tần số thông thường lan truyền trong khí lý tưởng (nhiệt độ tuyệt đối <code>T</code>, khối lượng mol phân tử <code>M</code>, hằng số khí <code>R</code>, chỉ số đoạn nhiệt <code>γ = C<sub>p</sub>/C<sub>V</sub></code>) là quá trình nén – dãn đoạn nhiệt nhanh. Tốc độ truyền âm Laplace <code>c<sub>s</sub></code> được xác định bởi công thức nào?',
          options: [
            { key: 'A', html: '<code>c<sub>s</sub> = √(γ·R·T / M)</code>' },
            { key: 'B', html: '<code>c<sub>s</sub> = √(R·T / M)</code>' },
            { key: 'C', html: '<code>c<sub>s</sub> = γ·√(R·T / M)</code>' },
            { key: 'D', html: '<code>c<sub>s</sub> = √(3·R·T / M)</code>' }
          ],
          correctOption: 'A',
          explanationHtml: 'Mô-đun đàn hồi khối đoạn nhiệt của khí lý tưởng là <code>B<sub>ad</sub> = −V(∂p/∂V)<sub>S</sub> = γp</code>, nên tốc độ sóng dọc là <code>c<sub>s</sub> = √(B<sub>ad</sub> / ρ) = √(γp / ρ) = √(γRT / M)</code>.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'elec',
          topicId: 403,
          subExam: 2,
          sourceTag: 'APhO Lò Xo Từ Trường Cuộn Cảm Siêu Dẫn',
          promptHtml: 'Hai thanh ray dẫn điện song song nằm ngang hoàn toàn nhẵn cách nhau <code>L = 1.0 m</code> đặt trong từ trường đều thẳng đứng <code>B = 1.0 T</code>; hai đầu trái của ray nối với một cuộn cảm thuần lý tưởng có độ tự cảm <code>L₀ = 0.25 H</code>. Một thanh dẫn khối lượng <code>m = 0.10 kg</code> đặt vuông góc lên hai ray tại gốc tọa độ <code>x = 0</code> (giả sử mọi điện trở của thanh, ray, cuộn cảm và từ thông ban đầu qua vòng dây đều bằng <code>0</code>). Truyền tức thời cho thanh vận tốc đầu <code>v₀ = 3.0 m/s</code> dọc theo ray về phía phải. Xét tính Đúng/Sai của các nhận định sau:',
          statements: [
            { html: 'Vì mạch kín siêu dẫn có tổng điện trở bằng <code>0</code>, tổng từ thông qua mạch bảo toàn cho dòng điện <code>I = (B·L / L₀)·x = 4.0·x (A)</code> tỉ lệ thuận với li độ <code>x</code>.', isTrue: true },
            { html: 'Lực từ Ampère tác dụng lên thanh là <code>Fₓ = −(B²L² / L₀)·x = −4.0·x (N)</code> làm thanh dao động điều hòa quanh vị trí <code>x = 0</code>.', isTrue: true },
            { html: 'Tần số góc dao động điều hòa của thanh dẫn trên hai ray bằng <code>ω = 20 rad/s</code>.', isTrue: false },
            { html: 'Năng lượng từ trường cực đại tích trữ trong cuộn cảm <code>L₀</code> trong quá trình dao động bằng <code>0.45 J</code>.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng &amp; b) Đúng:</b> Định luật Faraday cho vòng điện trở <code>0</code>: <code>e<sub>c</sub> + e<sub>tc</sub> = 0 ⇔ d(BLx − L₀I)/dt = 0 ⇒ L₀I = BLx ⇒ I = 4.0x</code> và lực kéo về <code>Fₓ = −BIL = −(B²L²/L₀)x = −4.0x</code> (độ cứng lò xo từ <code>k<sub>từ</sub> = 4.0 N/m</code>).<br/><b>c) Sai:</b> <code>ω = √(k<sub>từ</sub> / m) = √(4.0 / 0.10) = √40 = 2√10 ≈ 6.32 rad/s ≠ 20 rad/s</code>!<br/><b>d) Đúng:</b> Không có điện trở tiêu tán nhiệt nên ở biên (<code>v = 0</code>) toàn bộ động năng đầu chuyển vào cuộn cảm: <code>W<sub>L,max</sub> = ½mv₀² = 0.5 × 0.10 × 3.0² = 0.45 J</code>.'
        },
        {
          type: 'tf4',
          points: 2.0,
          domain: 'wave',
          topicId: 405,
          subExam: 4,
          sourceTag: 'IPhO Hiệu Ứng Giật Lùi Hạt Nhân Mössbauer',
          promptHtml: `Một hạt nhân Sắt ${NUC(57, 26, 'Fe')} tự do đang đứng yên ở trạng thái kích thích có năng lượng kích thích <code>E₀ = 14.4 keV</code> (lấy năng lượng nghỉ của hạt nhân <code>M·c² = 53.0 GeV = 5.30 × 10¹⁰ eV</code>) bức xạ một phôtôn tia gamma để chuyển về trạng thái cơ bản. Biết bề rộng năng lượng tự nhiên cực hẹp của mức kích thích này là <code>Γ = 4.7 × 10⁻⁹ eV</code>. Xét tính Đúng/Sai của các nhận định sau:`,
          statements: [
            { html: 'Khi phát phôtôn năng lượng <code>ε ≈ E₀</code>, hạt nhân tự do phải giật lùi ngược chiều phôtôn với động lượng <code>p = ε / c</code>.', isTrue: true },
            { html: 'Động năng giật lùi của hạt nhân tự do <code>K<sub>R</sub> ≈ E₀² / (2M·c²)</code> có giá trị xấp xỉ <code>1.96 × 10⁻³ eV</code>.', isTrue: true },
            { html: 'Vì năng lượng giật lùi <code>1.96 × 10⁻³ eV</code> rất nhỏ so với <code>14.4 keV</code> nên phôtôn phát ra từ hạt nhân tự do này vẫn dễ dàng được một hạt nhân <code>⁵⁷Fe</code> tự do đứng yên khác hấp thụ cộng hưởng.', isTrue: false },
            { html: 'Khi khóa chặt các hạt nhân <code>⁵⁷Fe</code> vào mạng tinh thể rắn ở nhiệt độ thấp (hiệu ứng Mössbauer), cả khối tinh thể vĩ mô cùng nhận xung lượng làm <code>K<sub>R</sub> → 0</code>, khôi phục sự hấp thụ cộng hưởng không giật lùi.', isTrue: true }
          ],
          explanationHtml: '<b>a) Đúng:</b> Bảo toàn động lượng bắt buộc <code>p<sub>hạt nhân</sub> = p<sub>γ</sub> = ε / c</code>.<br/><b>b) Đúng:</b> <code>K<sub>R</sub> = p²/(2M) = (pc)²/(2Mc²) ≈ (14.4×10³ eV)² / (2 × 5.30×10¹⁰ eV) ≈ 1.956 × 10⁻³ eV</code>.<br/><b>c) Sai:</b> Khi phát bị hụt <code>K<sub>R</sub></code> và khi hấp thụ lại cần dư thêm <code>K<sub>R</sub></code>, tổng độ lệch <code>2K<sub>R</sub> ≈ 3.9×10⁻³ eV</code> lớn gấp gần <b>một triệu lần</b> bề rộng cộng hưởng <code>Γ = 4.7×10⁻⁹ eV</code> nên hai hạt nhân tự do hoàn toàn mất cộng hưởng!<br/><b>d) Đúng:</b> Khám phá vĩ đại mang về Giải Nobel Vật lý 1961 cho Rudolf Mössbauer, cho phép kiểm nghiệm cả độ dịch đỏ hấp dẫn thuyết tương đối rộng Einstein ngay trong phòng thí nghiệm mặt đất!'
        }
      ]
    }
  ];

  /* ========================================================================
     8 MÁY PHÁT BIẾN SỐ THỰC NGHIỆM TỰ ĐỘNG (101, 103, 201, 203, 301, 302, 401, 403)
     ======================================================================== */
  window.PARAMETRIC_DRILL_GENERATORS = {
    101: function (rng) {
      const v1 = rng.pick([30, 36, 40, 45, 50]);
      const v2 = rng.pick([40, 54, 60, 75]);
      const tMeet = rng.pick([1.5, 2.0, 2.5, 3.0]);
      const dist = (v1 + v2) * tMeet;
      return {
        title: 'Hai Xe Xuất Phát Ngược Chiều Gặp Nhau (CĐ 101)',
        statementHtml: `<p>Hai xe xuất phát cùng lúc từ hai địa điểm <code>A</code> và <code>B</code> cách nhau <code>S = ${dist} km</code>, chuyển động thẳng đều ngược chiều tới gặp nhau với tốc độ lần lượt là <code>v₁ = ${v1} km/h</code> và <code>v₂ = ${v2} km/h</code>. Tính khoảng thời gian từ lúc xuất phát đến khi hai xe gặp nhau (theo đơn vị h).</p>`,
        unit: 'h',
        acceptedAnswers: [String(tMeet)],
        tolerance: { value: tMeet, relTol: 0.005, absTol: 0.01 },
        answerDisplay: String(tMeet),
        hintHtml: 'Khi hai xe đi ngược chiều lại gần nhau, tốc độ thu hẹp khoảng cách bằng tổng hai tốc độ: <code>t = S / (v₁ + v₂)</code>.',
        solutionHtml: `<p>Tổng tốc độ tiến lại gần nhau của hai xe là <code>v₁ + v₂ = ${v1} + ${v2} = ${v1 + v2} km/h</code>.</p><p>Thời gian hai xe gặp nhau: <code>t = ${F('S', 'v₁ + v₂')} = ${F(dist, v1 + v2)} = <b>${tMeet} h</b></code>.</p>`
      };
    },

    103: function (rng) {
      const m1 = rng.int(1, 4);
      const m2 = rng.int(1, 4);
      const k = rng.int(4, 10);
      const t1 = 15 + rng.int(0, 3) * 5;
      const t2 = t1 + (m1 + m2) * k;
      const tcb = t1 + m2 * k;
      return {
        title: 'Cân Bằng Nhiệt Pha Trộn Hai Lượng Nước (CĐ 103)',
        statementHtml: `<p>Đổ <code>m₁ = ${m1} kg</code> nước lạnh ở nhiệt độ <code>t₁ = ${t1} °C</code> vào bình nhiệt lượng kế cách nhiệt lý tưởng đang chứa <code>m₂ = ${m2} kg</code> nước nóng ở nhiệt độ <code>t₂ = ${t2} °C</code>. Bỏ qua sự trao đổi nhiệt với bình và môi trường. Tính nhiệt độ cân bằng <code>t</code> của hỗn hợp nước (theo đơn vị °C).</p>`,
        unit: '°C',
        acceptedAnswers: [String(tcb)],
        tolerance: { value: tcb, relTol: 0.005, absTol: 0.1 },
        answerDisplay: String(tcb),
        hintHtml: 'Vì cùng là nước nên nhiệt dung riêng <code>c</code> giản ước ở hai vế: <code>m₁(t − t₁) = m₂(t₂ − t) ⇒ t = (m₁t₁ + m₂t₂)/(m₁ + m₂)</code>.',
        solutionHtml: `<p>Áp dụng phương trình cân bằng nhiệt <code>Q<sub>thu</sub> = Q<sub>tỏa</sub></code>:</p><div class="math-block">${m1}·c·(t − ${t1}) = ${m2}·c·(${t2} − t) &nbsp;⇒&nbsp; t = ${F(`${m1}×${t1} + ${m2}×${t2}`, `${m1} + ${m2}`)} = ${F(m1 * t1 + m2 * t2, m1 + m2)} = <b>${tcb} °C</b></div>`
      };
    },

    201: function (rng) {
      const nMov = rng.pick([1, 2, 3]);
      const strands = 2 * nMov;
      const fPull = rng.pick([120, 150, 180, 200, 250]);
      const mass = (fPull * strands) / 10;
      const hLift = rng.pick([2.0, 2.5, 3.0, 4.0]);
      const workJ = mass * 10 * hLift;
      return {
        title: 'Lực Kéo & Công Cơ Học Hệ Pa-Lăng Ròng Rọc Động (CĐ 201)',
        statementHtml: `<p>Dùng một hệ pa-lăng lý tưởng có <code>${strands}</code> nhánh dây song song trực tiếp treo cụm ròng rọc động (bỏ qua ma sát, khối lượng dây và ròng rọc) để nâng đều vật nặng khối lượng <code>M = ${mass} kg</code> lên cao đoạn <code>h = ${hLift} m</code>. Lấy <code>g = 10 m/s²</code>. Tính độ lớn lực kéo <code>F</code> tác dụng vào đầu dây tự do (theo đơn vị N).</p>`,
        unit: 'N',
        acceptedAnswers: [String(fPull)],
        tolerance: { value: fPull, relTol: 0.005, absTol: 0.5 },
        answerDisplay: String(fPull),
        hintHtml: `Trọng lượng vật <code>P = Mg</code> được chia đều cho <code>${strands}</code> nhánh dây song song cùng nâng cụm ròng rọc động: <code>F = Mg / ${strands}</code>.`,
        solutionHtml: `<p>Trọng lượng vật nặng là <code>P = M·g = ${mass} × 10 = ${mass * 10} N</code>.</p><p>Do hệ lý tưởng có <code>${strands}</code> nhánh dây song song đỡ tải nên lực kéo cần thiết ở đầu dây tự do là: <code>F = ${F(mass * 10, strands)} = <b>${fPull} N</b></code> (công thực hiện <code>A = P·h = ${workJ} J</code>, đầu dây rút đi đoạn <code>s = ${strands * hLift} m</code>).</p>`
      };
    },

    203: function (rng) {
      const r0 = rng.pick([2, 3, 4, 5, 6]);
      const rIn = rng.pick([1, 2, 3]);
      const rTot = r0 + rIn;
      const mult = rng.pick([2, 3, 4]);
      const E = 2 * rTot * mult;
      const pMax = (E * E) / (4 * rTot);
      return {
        title: 'Công Suất Cực Đại Trên Biến Trở Toàn Mạch (CĐ 203)',
        statementHtml: `<p>Cho mạch điện kín gồm nguồn điện có suất điện động <code>E = ${E} V</code>, điện trở trong <code>r = ${rIn} Ω</code> mắc nối tiếp với điện trở bảo vệ <code>R₀ = ${r0} Ω</code> và biến trở <code>Rₓ</code>. Điều chỉnh <code>Rₓ</code> để công suất tỏa nhiệt trên biến trở <code>Rₓ</code> đạt giá trị cực đại <code>P<sub>max</sub></code>. Tính <code>P<sub>max</sub></code> (theo đơn vị W).</p>`,
        unit: 'W',
        acceptedAnswers: [String(pMax)],
        tolerance: { value: pMax, relTol: 0.005, absTol: 0.1 },
        answerDisplay: String(pMax),
        hintHtml: 'Gộp điện trở bảo vệ vào điện trở trong thành nguồn tương đương có <code>r<sub>td</sub> = r + R₀</code>: công suất trên biến trở đạt cực đại khi <code>Rₓ = r + R₀</code> với <code>P<sub>max</sub> = E² / [4(r + R₀)]</code>.',
        solutionHtml: `<p>Đặt <code>r<sub>td</sub> = r + R₀ = ${rIn} + ${r0} = ${rTot} Ω</code>. Dòng điện trong mạch là <code>I = E / (r<sub>td</sub> + Rₓ)</code>.</p><p>Theo bất đẳng thức Cauchy, công suất <code>Pₓ = I²Rₓ = E² / [√Rₓ + r<sub>td</sub>/√Rₓ]²</code> đạt cực đại tại điểm phối hợp trở kháng <code>Rₓ = r<sub>td</sub> = ${rTot} Ω</code>:</p><div class="math-block">P<sub>max</sub> = ${F('E²', '4(r + R₀)')} = ${F(`${E}²`, `4 × ${rTot}`)} = <b>${pMax} W</b></div>`
      };
    },

    301: function (rng) {
      const pair = rng.pick([
        { m: 1, M: 3, v0: 8 },
        { m: 1, M: 4, v0: 10 },
        { m: 2, M: 3, v0: 10 },
        { m: 2, M: 6, v0: 8 },
        { m: 1, M: 2, v0: 6 }
      ]);
      const g = 10;
      const V = (pair.m * pair.v0) / (pair.m + pair.M);
      const hMax = +(((pair.M / (pair.m + pair.M)) * (pair.v0 * pair.v0)) / (2 * g)).toFixed(2);
      return {
        title: 'Độ Cao Cực Đại Của Vật Nhỏ Leo Lên Nêm Di Động Nhẵn (CĐ 301)',
        statementHtml: `<p>Một vật nhỏ khối lượng <code>m = ${pair.m} kg</code> trượt trên mặt sàn ngang nhẵn với tốc độ <code>v₀ = ${pair.v0} m/s</code> tiến tới leo lên một chiếc nêm nhẵn khối lượng <code>M = ${pair.M} kg</code> đang đứng yên tự do trên sàn (mặt dốc nối êm với sàn và đủ cao). Lấy <code>g = 10 m/s²</code>. Tính độ cao cực đại <code>h<sub>max</sub></code> vật đạt được trên nêm (theo đơn vị m).</p>`,
        unit: 'm',
        acceptedAnswers: [String(hMax)],
        tolerance: { value: hMax, relTol: 0.008, absTol: 0.01 },
        answerDisplay: String(hMax),
        hintHtml: 'Tại đỉnh leo <code>h<sub>max</sub></code>, cả vật và nêm có cùng vận tốc ngang <code>V = mv₀ / (m + M)</code>; thay vào bảo toàn cơ năng <code>½mv₀² = ½(m + M)V² + mgh<sub>max</sub></code>.',
        solutionHtml: `<p>Bảo toàn động lượng theo phương ngang tại lúc đạt đỉnh: <code>V = ${F(`${pair.m} × ${pair.v0}`, `${pair.m} + ${pair.M}`)} = ${V.toFixed(2)} m/s</code>.</p><p>Bảo toàn cơ năng toàn hệ: <code>h<sub>max</sub> = ${F('M', 'm + M')}·${F('v₀²', '2g')} = ${F(pair.M, pair.m + pair.M)} × ${F(`${pair.v0}²`, '20')} = <b>${hMax} m</b></code>.</p>`
      };
    },

    302: function (rng) {
      const cfg = rng.pick([
        { a: 2, b: 3, c: 1, d: 2 },
        { a: 1, b: 3, c: 1, d: 2 },
        { a: 2, b: 4, c: 1, d: 5 },
        { a: 1, b: 2, c: 1, d: 3 }
      ]);
      const p0v0 = rng.pick([100, 200, 300, 400]);
      const wWork = (cfg.d - cfg.c) * (cfg.b - cfg.a) * p0v0;
      const q12 = 1.5 * cfg.a * (cfg.d - cfg.c) * p0v0;
      const q23 = 2.5 * cfg.d * (cfg.b - cfg.a) * p0v0;
      const qIn = q12 + q23;
      return {
        title: 'Nhiệt Lượng Nhận Vào Trong Chu Trình Chữ Nhật p–V (CĐ 302)',
        statementHtml: `<p>Một lượng khí lý tưởng đơn nguyên tử (<code>i = 3</code>) thực hiện chu trình chữ nhật thuận chiều kim đồng hồ <code>1 → 2 → 3 → 4 → 1</code> trên giản đồ <code>p–V</code> giữa hai mức thể tích <code>V₁ = ${cfg.a}V₀</code>, <code>V₂ = ${cfg.b}V₀</code> và hai mức áp suất <code>p₁ = ${cfg.c}p₀</code>, <code>p₂ = ${cfg.d}p₀</code>. Cho biết <code>p₀V₀ = ${p0v0} J</code>. Tính tổng nhiệt lượng <code>Q<sub>nhận</sub></code> mà khối khí nhận vào từ nguồn nóng trong một chu trình (theo đơn vị J).</p>`,
        unit: 'J',
        acceptedAnswers: [String(qIn)],
        tolerance: { value: qIn, relTol: 0.005, absTol: 1 },
        answerDisplay: String(qIn),
        hintHtml: 'Trong chu trình chữ nhật chỉ có nhánh tăng áp đẳng tích ở <code>V₁</code> (<code>Q₁₂ = 1.5·V₁·Δp</code>) và nhánh dãn đẳng áp ở <code>p₂</code> (<code>Q₂₃ = 2.5·p₂·ΔV</code>) là nhận nhiệt dương!',
        solutionHtml: `<p>Nhánh đun đẳng tích tại <code>${cfg.a}V₀</code> nhận: <code>Q₁₂ = 1.5 × ${cfg.a}V₀ × (${cfg.d} − ${cfg.c})p₀ = ${q12} J</code>.</p><p>Nhánh dãn đẳng áp tại <code>${cfg.d}p₀</code> nhận: <code>Q₂₃ = 2.5 × ${cfg.d}p₀ × (${cfg.b} − ${cfg.a})V₀ = ${q23} J</code>.</p><p>Tổng nhiệt nhận trong 1 chu trình: <code>Q<sub>nhận</sub> = ${q12} + ${q23} = <b>${qIn} J</b></code> (công sinh ra là <code>A = ${wWork} J</code>, hiệu suất <code>${((wWork / qIn) * 100).toFixed(1)}%</code>).</p>`
      };
    },

    401: function (rng) {
      const body = rng.pick([
        { name: 'quả cầu đặc đồng chất', betaStr: '2/5', num1pB: 7, den1pB: 5 },
        { name: 'hình trụ đặc đồng chất', betaStr: '1/2', num1pB: 3, den1pB: 2 },
        { name: 'quả cầu rỗng thành mỏng đồng chất', betaStr: '2/3', num1pB: 5, den1pB: 3 },
        { name: 'vành trụ rỗng mỏng đồng chất', betaStr: '1', num1pB: 2, den1pB: 1 }
      ]);
      const vAns = rng.pick([4, 6, 8, 10]);
      const hVal = +(((vAns * vAns) * body.num1pB) / (2 * 10 * body.den1pB)).toFixed(2);
      return {
        title: 'Vật Rắn Đối Xứng Tròn Xoay Lăn Không Trượt Xuống Dốc (CĐ 401)',
        statementHtml: `<p>Một <b>${body.name}</b> có mô-men quán tính đối với trục qua khối tâm là <code>I = (${body.betaStr})MR²</code> được thả nhẹ từ trạng thái nghỉ ở độ cao <code>h = ${hVal} m</code> để lăn không trượt xuống một mặt phẳng nghiêng cố định. Lấy <code>g = 10 m/s²</code>. Tính tốc độ khối tâm <code>v</code> của vật khi tới chân mặt phẳng nghiêng (theo đơn vị m/s).</p>`,
        unit: 'm/s',
        acceptedAnswers: [String(vAns)],
        tolerance: { value: vAns, relTol: 0.005, absTol: 0.03 },
        answerDisplay: String(vAns),
        hintHtml: `Ma sát nghỉ không sinh công và <code>v = ωR</code> ⇒ <code>Mgh = ½(1 + β)Mv²</code> với <code>β = ${body.betaStr}</code> (tức <code>1 + β = ${body.num1pB}/${body.den1pB}</code>).`,
        solutionHtml: `<p>Bảo toàn cơ năng cho vật rắn lăn không trượt có <code>1 + β = 1 + ${body.betaStr} = ${body.num1pB}/${body.den1pB}</code>:</p><div class="math-block">Mgh = ${F('1', '2')}(${F(body.num1pB, body.den1pB)})Mv² &nbsp;⇒&nbsp; v = √(${F(`2 × ${body.den1pB} × 10 × ${hVal}`, body.num1pB)}) = √${vAns * vAns} = <b>${vAns} m/s</b></div>`
      };
    },

    403: function (rng) {
      const m = rng.pick([0.2, 0.4, 0.5, 0.8]);
      const R = rng.pick([2.0, 4.0, 5.0]);
      const B = rng.pick([1.0, 2.0]);
      const L = rng.pick([0.5, 1.0]);
      const vLim = +((m * 10 * 0.5 * R) / (B * B * L * L)).toFixed(2);
      return {
        title: 'Vận Tốc Giới Hạn Thanh Dẫn Trên Ray Từ Nghiêng 30° (CĐ 403)',
        statementHtml: `<p>Hai thanh ray dẫn điện nhẵn song song cố định trong mặt phẳng nghiêng góc <code>α = 30°</code> so với phương ngang, cách nhau <code>L = ${L} m</code>, hai đầu nối với điện trở <code>R = ${R} Ω</code> (bỏ qua điện trở thanh và ray). Từ trường đều <code>B = ${B} T</code> hướng vuông góc với mặt phẳng chứa hai ray. Thả thanh dẫn khối lượng <code>m = ${m} kg</code> trượt vuông góc không ma sát dọc hai ray. Lấy <code>g = 10 m/s²</code>. Tính tốc độ ổn định cực đại <code>v<sub>max</sub></code> của thanh dẫn (theo đơn vị m/s).</p>`,
        unit: 'm/s',
        acceptedAnswers: [String(vLim)],
        tolerance: { value: vLim, relTol: 0.008, absTol: 0.02 },
        answerDisplay: String(vLim),
        hintHtml: 'Thanh đạt tốc độ giới hạn khi lực hãm từ trường cân bằng với thành phần trọng lực dọc mặt nghiêng: <code>B²L²v<sub>max</sub> / R = mg·sin 30°</code>.',
        solutionHtml: `<p>Cân bằng lực dọc mặt ray tại chế độ dừng (<code>sin 30° = 0.5</code>):</p><div class="math-block">v<sub>max</sub> = ${F('m·g·R·sin 30°', 'B²·L²')} = ${F(`${m} × 10 × ${R} × 0.5`, `${B}² × ${L}²`)} = <b>${vLim} m/s</b></div>`
      };
    }
  };
})();
