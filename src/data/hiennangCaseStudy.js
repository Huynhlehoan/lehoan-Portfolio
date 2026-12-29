// All Hiên Nắng case study copy. Keep `en` and `vi` in the same shape.
export const hiennang = {
  en: {
    lead: 'A room planner that shows how a room will feel, not only where the sofa fits.',
    heroAlt: 'A seaside bedroom at 16:48 with late sun falling across the wooden floor',
    facts: [
      ['My role', 'Solo project: design and development'],
      ['Status', 'First version, works for one person at a time'],
      ['Built with', 'React 19, TypeScript, Three.js, React Three Fiber, Zustand, Vitest'],
      ['3D models', 'Every model and texture is generated in code'],
    ],
    playTitle: 'How it works',
    play: [
      ['Draw', 'Drag corners and walls on a floor plan, or draw a room of any shape. Doors and windows slide along the walls.'],
      ['Furnish', 'Pick from 26 pieces. Sofas and beds turn their back to the nearest wall, and nothing can be dropped on top of something else.'],
      ['Light', 'Move the time of day and the sun moves with it. Lamps come up as it gets dark.'],
      ['Ask', 'Type a request in Vietnamese, such as a 14 m² bedroom in wood tones for 20 million, and choose from three layouts.'],
    ],
    shots: [
      ['/projects/hiennang/night.webp', 'The same room at 20:30, lit by its lamps'],
      ['/projects/hiennang/plan.webp', 'Floor plan with wall lengths and draggable corners'],
      ['/projects/hiennang/walk.webp', 'Walking through the room in first person'],
    ],
    problemsTitle: 'Problems I had to solve',
    problems: [
      ['Furniture can stand at any angle', 'Comparing simple boxes fails once a chair is rotated. Each pair is checked with the separating axis theorem, and dragging and automatic layout both go through that same check.'],
      ['Dragging got stuck on obstacles', 'If a spot is blocked, the piece first tries to line up with the wall, then slides along one direction, so it follows the pointer instead of stopping dead.'],
      ['Near walls hid the room', 'Walls facing the viewer are not painted, but they still cast shadows, so the sunlight inside stays correct.'],
      ['Proving that nothing ever overlaps', 'A stress test makes 7,200 random edits and generates 750 layouts, checking the room after each one. It found no overlaps and nothing over budget.'],
    ],
    limitsTitle: 'What comes next',
    limits: [
      'Several people editing one room at the same time, with share links.',
      'Automatic layout follows rules I wrote. It does not use an AI model.',
      'Prices are sample figures, and the interface is in Vietnamese only.',
    ],
  },
  vi: {
    lead: 'Công cụ xếp phòng cho bạn thấy căn phòng sẽ mang lại cảm giác gì, không chỉ sofa đặt vừa chỗ nào.',
    heroAlt: 'Phòng ngủ bên biển lúc 16:48, nắng chiều trải trên sàn gỗ',
    facts: [
      ['Vai trò', 'Dự án cá nhân: thiết kế và phát triển'],
      ['Tình trạng', 'Phiên bản đầu, một người dùng mỗi lần'],
      ['Công nghệ', 'React 19, TypeScript, Three.js, React Three Fiber, Zustand, Vitest'],
      ['Mô hình 3D', 'Mọi mô hình và chất liệu đều tạo bằng code'],
    ],
    playTitle: 'Cách dùng',
    play: [
      ['Vẽ', 'Kéo góc và tường trên mặt bằng, hoặc vẽ phòng hình bất kỳ. Cửa trượt dọc theo tường.'],
      ['Bày đồ', 'Chọn trong 26 món. Sofa và giường tự quay lưng vào tường gần nhất, không món nào đặt chồng lên món khác được.'],
      ['Chỉnh nắng', 'Kéo giờ trong ngày thì mặt trời đi theo. Trời tối dần thì đèn sáng lên.'],
      ['Ra yêu cầu', 'Gõ một câu như "phòng ngủ 14m², tông gỗ, 20 triệu" rồi chọn một trong ba cách xếp.'],
    ],
    shots: [
      ['/projects/hiennang/night.webp', 'Vẫn căn phòng đó lúc 20:30, sáng bằng đèn trong phòng'],
      ['/projects/hiennang/plan.webp', 'Mặt bằng có số đo tường và các góc kéo được'],
      ['/projects/hiennang/walk.webp', 'Đi dạo trong phòng ở góc nhìn thứ nhất'],
    ],
    problemsTitle: 'Những vấn đề phải giải quyết',
    problems: [
      ['Đồ đạc có thể xoay góc bất kỳ', 'So hai khung chữ nhật thẳng sẽ sai khi ghế bị xoay. Mỗi cặp món được kiểm tra bằng định lý trục tách, và cả kéo thả lẫn xếp tự động đều đi qua đúng một bước kiểm tra đó.'],
      ['Kéo đồ bị kẹt vào vật cản', 'Chỗ bị vướng thì món đồ thử áp vào tường trước, rồi trượt theo một hướng, nên nó đi theo con trỏ thay vì đứng khựng.'],
      ['Tường phía trước che mất phòng', 'Tường quay về phía người xem không được vẽ ra, nhưng vẫn đổ bóng, nên nắng trong phòng vẫn đúng.'],
      ['Chứng minh đồ không bao giờ chồng nhau', 'Một bài test thực hiện 7.200 thao tác ngẫu nhiên và tạo 750 cách xếp, kiểm tra lại phòng sau mỗi lần. Không có món nào chồng nhau, không cách nào vượt ngân sách.'],
    ],
    limitsTitle: 'Việc tiếp theo',
    limits: [
      'Nhiều người cùng sửa một căn phòng, kèm link chia sẻ.',
      'Xếp tự động chạy theo luật mình viết, không dùng mô hình AI.',
      'Giá là số mẫu, giao diện mới chỉ có tiếng Việt.',
    ],
  },
};
