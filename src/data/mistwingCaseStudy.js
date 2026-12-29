// All Mistwing case study copy. Keep `en` and `vi` in the same shape.
export const mistwing = {
  en: {
    lead: 'A 3D game in the browser where English is how you get your plane back in the air.',
    heroAlt: 'Dialogue with Tom, the word "hurt" is underlined and can be tapped',
    facts: [
      ['My role', 'Solo project: game design, story, development'],
      ['Status', 'First island playable from crash to take-off'],
      ['Built with', 'React 19, TypeScript, Three.js, React Three Fiber, Web Audio'],
      ['3D models', 'Quaternius asset packs. The plane and goggles are built in code'],
    ],
    playTitle: 'How it plays',
    play: [
      ['Listen', 'Villagers explain what they need in short A2 English. Tap a new word to see its meaning, or play the line aloud.'],
      ['Jump', 'Parachute to an island where the mist closes in three times in about six minutes. Leave the safe circle and your oxygen runs out.'],
      ['Decide', 'The backpack has six slots and repairs need seven parts, so one trip is never enough. Fall in the mist and you lose the load.'],
      ['Prove it', 'Healing takes a vocabulary question answered in 8 seconds. Each chapter ends with 3 questions before the next one opens.'],
    ],
    shots: [
      ['/projects/mistwing/village.webp', 'Village square with a well, market stalls and a stone tower'],
      ['/projects/mistwing/island.webp', 'Island run with minimap, oxygen and health bars, and the timer for the mist'],
      ['/projects/mistwing/pilot.webp', 'Pilot with goggles from the character creator'],
    ],
    problemsTitle: 'Problems I had to solve',
    problems: [
      ['The game froze for seconds when a light appeared', 'Adding or removing a light makes Three.js recompile every shader. Now all lights exist from the start, and unused ones sit at zero brightness.'],
      ['The first step into the village stuttered', 'Hidden objects are not ready on the graphics card. While the intro plays, the game quietly prepares the village behind it.'],
      ['Too many things to draw', 'Buildings are merged by material, plants are drawn in batches by area, and areas already lost in the mist are skipped.'],
      ['A run could be impossible to finish', 'The last safe circle is always placed close enough to the exit gate that the gate stays inside it.'],
    ],
    limitsTitle: 'What comes next',
    limits: [
      'The game saves the words you meet, but there is no screen to review them yet.',
      'It needs a keyboard and mouse. There are no touch controls.',
      'Obstacles, enemies and a second island are planned.',
    ],
  },
  vi: {
    lead: 'Game 3D trên trình duyệt, nơi tiếng Anh là cách để đưa máy bay của bạn bay trở lại.',
    heroAlt: 'Hội thoại với Tom, từ "hurt" được gạch chân và bấm vào được',
    facts: [
      ['Vai trò', 'Dự án cá nhân: thiết kế game, cốt truyện, phát triển'],
      ['Tình trạng', 'Chơi được trọn đảo đầu tiên, từ lúc rơi đến lúc cất cánh'],
      ['Công nghệ', 'React 19, TypeScript, Three.js, React Three Fiber, Web Audio'],
      ['Mô hình 3D', 'Bộ asset Quaternius. Máy bay và kính phi công dựng bằng code'],
    ],
    playTitle: 'Cách chơi',
    play: [
      ['Nghe', 'Dân làng nói điều họ cần bằng tiếng Anh A2 ngắn gọn. Bấm vào từ mới để xem nghĩa, hoặc nghe đọc cả câu.'],
      ['Nhảy dù', 'Xuống một hòn đảo nơi sương thu hẹp ba đợt trong khoảng sáu phút. Ra khỏi vòng an toàn thì hết dưỡng khí.'],
      ['Tính toán', 'Balo có sáu ô mà sửa cánh cần bảy linh kiện, nên một chuyến không bao giờ đủ. Gục trong sương là mất hết đồ.'],
      ['Chứng minh', 'Muốn hồi máu phải trả lời từ vựng trong 8 giây. Cuối mỗi chapter có 3 câu hỏi mới mở chapter sau.'],
    ],
    shots: [
      ['/projects/mistwing/village.webp', 'Quảng trường làng với giếng, sạp chợ và tháp đá'],
      ['/projects/mistwing/island.webp', 'Lượt chơi trên đảo với bản đồ nhỏ, thanh oxy, thanh máu và đồng hồ sương'],
      ['/projects/mistwing/pilot.webp', 'Phi công đeo kính trong màn tạo nhân vật'],
    ],
    problemsTitle: 'Những vấn đề phải giải quyết',
    problems: [
      ['Game đứng hình vài giây khi có đèn mới', 'Thêm hay bớt một đèn khiến Three.js biên dịch lại mọi shader. Giờ mọi đèn có mặt từ đầu, đèn chưa dùng để độ sáng bằng 0.'],
      ['Lần đầu vào làng bị khựng', 'Vật đang ẩn thì chưa sẵn sàng trên card đồ họa. Trong lúc chiếu intro, game âm thầm chuẩn bị ngôi làng phía sau.'],
      ['Quá nhiều thứ phải vẽ', 'Nhà được gộp theo vật liệu, cây cỏ vẽ theo cụm từng khu, khu nào đã chìm trong sương thì bỏ qua.'],
      ['Có lượt không thể thắng', 'Vòng an toàn cuối luôn đặt đủ gần cổng ra để cổng nằm trong vòng.'],
    ],
    limitsTitle: 'Việc tiếp theo',
    limits: [
      'Game đã lưu các từ bạn gặp, nhưng chưa có màn hình để ôn lại.',
      'Cần bàn phím và chuột, chưa có điều khiển cảm ứng.',
      'Dự kiến thêm chướng ngại, quái và hòn đảo thứ hai.',
    ],
  },
};
