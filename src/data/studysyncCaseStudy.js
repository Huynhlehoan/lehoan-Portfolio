export const studysync = {
  meta: {
    figmaDesign: 'https://www.figma.com/design/456mRK3dGzsSqc4tPR1GH4/Nhom14_%E1%BB%A8ng-d%E1%BB%A5ng-qu%E1%BA%A3n-l%C3%BD-l%E1%BB%8Bch-h%E1%BB%8Dc-v%C3%A0-b%C3%A0i-t%E1%BA%ADp-v%E1%BB%81-nh%C3%A0?node-id=0-1&p=f',
    prototype: 'https://www.figma.com/proto/456mRK3dGzsSqc4tPR1GH4/Nhom14_%E1%BB%A8ng-d%E1%BB%A5ng-qu%E1%BA%A3n-l%C3%BD-l%E1%BB%8Bch-h%E1%BB%8Dc-v%C3%A0-b%C3%A0i-t%E1%BA%ADp-v%E1%BB%81-nh%C3%A0?node-id=110-3&p=f&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=110%3A3',
  },
  en: {
    kicker: 'UX Case Study',
    title: 'StudySync',
    subtitle: 'A study & task-management app for students juggling too many deadlines',
    role: 'Lead UX Designer',
    team: 'Team of 3',
    duration: '12 weeks',
    tools: 'Figma · Google Forms · User Interviews',
    myRole:
      'I led the UX direction: framing the research plan, synthesizing personas and problem statements, designing the core user flows and information architecture, and running both rounds of usability testing that shaped the final UI.',

    overviewTitle: 'Overview',
    problemTitle: 'The problem',
    problem:
      "Students and working professionals juggle deadlines scattered across an LMS, group chats, and handwritten notes. Nothing pulls it into one place — so people miss assignments, can't tell what's actually finished, and existing tools like Google Calendar or Notion are either too rigid or too heavy to set up.",
    goalTitle: 'The goal',
    goal:
      'Design an app that lets students build a task list, track progress, and manage subject deadlines visually — helping them categorize work, mark it done, and see their own progress at a glance, so they feel more in control and less stressed.',

    understandTitle: 'Understand',
    understandIntro:
      "I started with user research instead of jumping to screens: interviews and a survey across people who actually live with this problem daily, to find out where existing tools were failing them.",
    painPointsTitle: 'Four recurring pain points',
    painPointsCaption: 'Synthesized from interviews and survey responses across all three user segments.',
    personasTitle: 'Three personas, three different relationships with deadlines',
    personasIntro:
      "The research surfaced three distinct groups, each with a different reason the same problem ('too many deadlines, no single source of truth') was hurting them.",
    persona1: {
      name: 'Nguyễn Thị Nga', segment: 'Busy student with a part-time job',
      quote: '"Every deadline sneaks up, and Google Calendar never tells me if I\'ve actually finished the assignment or not."',
      age: '22', role: '4th-year IT student', location: 'Ho Chi Minh City',
      goals: ['Manage class schedule and multiple project deadlines easily', 'Get reminders at the right time, per subject', 'See which tasks are done vs. still pending'],
      frustrations: ['Hard to track several tasks running in parallel', "Google Calendar has no way to mark a task's completion state", 'Stress spikes when a deadline is close but she isn\'t ready'],
    },
    persona2: {
      name: 'Lê Văn Huy', segment: 'High-school student / parent-monitored',
      quote: '"I keep forgetting my Math homework, and my mom has to ask me every day if I have any."',
      age: '16', role: '11th grade, Lê Quý Đôn High School', location: 'Da Nang',
      goals: ['See homework organized clearly by subject', 'Share his schedule with a parent', 'Get reminders before class or a due date'],
      frustrations: ['Google Calendar and Notion feel too complex for a high-schooler', 'No easy way for a parent to follow along', 'Frequently forgets pop quizzes 15 minutes before class'],
    },
    persona3: {
      name: 'Trần Hoàng Nam', segment: 'Working professional, self-studying after hours',
      quote: "\"After work it's easy to forget I even have studying to do. I need something light that reminds me at the right time and keeps work and study clearly separate.\"",
      age: '27', role: 'Office worker (full-time)', location: 'Vung Tau',
      goals: ['Balance a day job with after-hours study', 'Track study progress to stay motivated', 'Separate work items from study items with color/tags'],
      frustrations: ['Tired after work → easy to postpone studying', 'Notion/Trello felt heavy to set up and maintain', 'Work deadlines and study deadlines collided, causing missed sessions'],
    },

    defineTitle: 'Define',
    defineIntro:
      "I turned the research into a goal statement the whole team could design against, plus problem statements that kept each persona's specific need concrete rather than generic.",
    goalStatement: {
      product: 'A study-management app',
      action: 'will let users build a task list, track progress, and manage subject deadlines',
      benefit: 'which will affect their sense of ownership over their own study time and their day-to-day stress level',
      measure: "we'll measure effectiveness by task completion rate, self-reported stress reduction, and positive user feedback",
    },
    problemStatements: [
      "Nga needs a simple app to manage group-project deadlines because coordinating tasks across Messenger, Zalo, and Excel makes collaboration hard to follow.",
      "Huy needs a way to share his schedule and homework status with a parent because his mom wants to follow his progress and help him stay on track.",
      "Nam needs a way to clearly separate work and study schedules by color because current tools don't distinguish between the two, causing missed study sessions.",
    ],
    userStoriesTitle: 'A sample of the user stories that guided scope',
    userStories: [
      { as: 'A student juggling several subjects', want: 'a color-coded calendar split by subject', so: "I can tell each subject's deadlines apart at a glance" },
      { as: 'Someone who forgets deadlines when things pile up', want: 'a smart reminder before a deadline (e.g. 1 day or 1 hour out)', so: "I don't miss submitting something important" },
      { as: 'A student who frequently works in groups', want: 'to share my task list with teammates', so: 'I can track everyone\'s progress, not just my own' },
    ],

    ideateTitle: 'Ideate',
    ideateIntro:
      'From the personas and stories, I mapped the information architecture and the core user flows for the four modules the app needed: Schedule, Tasks, Group, and Statistics.',
    iaCaption: 'Information architecture — four modules branching from a single home screen.',
    flowCaption: 'User flow for the Schedule module — from login to adding, editing, and sharing an event.',

    designTitle: 'Design',
    designIntro:
      "I started on paper to move fast, then moved to Figma once the core screens felt right, going from grayscale low-fidelity frames to a connected clickable prototype.",
    storyboardCaption: "A storyboard grounding the whole flow in one user's day — from overwhelmed to organized.",
    paperCaption: 'Paper wireframes — working out the home screen and navigation before touching Figma.',
    digitalCaption: 'Digital wireframes v2.0 — Login, Home, and Group screens with a fixed bottom nav bar.',
    lowfiCaption: 'The full low-fidelity prototype, linked end to end in Figma.',

    testTitle: 'Test',
    testIntro:
      'I ran two rounds of usability testing — an online survey plus follow-up interviews — and used the findings to revise the UI before moving to high fidelity.',
    round1Title: 'Round 1 findings',
    round1: ['Splitting start time and end time onto two separate lines made it hard to estimate how long an event would run.'],
    round2Title: 'Round 2 findings',
    round2: [
      'A single shared color picker for both events and tags confused users about which one they were setting.',
      'Inviting teammates by username felt clunky — people expected to share a link, the way they already do on Zalo or Messenger.',
      'Students wanted an AI-generated summary of their progress instead of having to read raw numbers themselves.',
      '"Analyst" as a screen name was confusing — users expected something like "Statistics" or "Progress."',
      'Seeing only a task name with no completion indicator left people unsure how close they were to finishing.',
    ],
    mockupTagsTitle: 'Fixing color ambiguity between events and tags',
    mockupTagsBefore: "Before: one color picker, unclear whether it set the event's color or the tag's color; start/end time split across two rows made durations hard to read.",
    mockupTagsAfter: 'After: color ownership moved to tags — an event inherits a lighter shade of its first tag automatically. Start and end time were merged onto one row.',
    mockupShareTitle: 'Making group invites actually match how students share things',
    mockupShareBefore: 'Before: the only way to add a teammate was searching their username one by one.',
    mockupShareAfter: 'After: added a copyable invite link and a group code, so a group could be started with a single share to Zalo or Messenger.',
    mockupAnalyticsTitle: 'From a vague progress chart to something students actually act on',
    mockupAnalyticsBefore: "Before: a chart with no percentage breakdown and an unclear name (\"Analyst\") that didn't tell users what it was for.",
    mockupAnalyticsAfter: "After: renamed to \"Thống kê\" (Statistics), added a completion-percentage bar, and introduced an AI-generated \"Improvement Proposal\" that suggests where to focus next.",

    refineTitle: 'Refine',
    hifiCaption: 'The high-fidelity prototype after two rounds of usability revisions.',
    accessibilityTitle: 'Accessibility considerations',
    accessibilityIntro: 'Three principles I kept front of mind while refining the UI:',
    accessibilityPoints: [
      { title: 'Dual identification', body: "Color never carries meaning alone — every tag and event also has a text label, so color-blind users aren't left guessing." },
      { title: 'Consistent navigation', body: 'A persistent bottom nav bar pairs an icon with a text label, so users of any tech comfort level always know where they are.' },
      { title: 'Cognitive support', body: "Breaking a big task into subtasks helps users who experience anxiety or attention difficulties start without feeling overwhelmed by a giant, undivided project." },
    ],

    reflectTitle: 'Reflect',
    impactTitle: 'Impact',
    impact:
      "By unifying class schedules and personal tasks into one minimal interface with smart reminders and color-coded categorization, the app is designed to cut missed deadlines and reduce the anxiety of juggling overlapping work. The group feature adds visibility into teammates' progress, removing a common source of last-minute group-project friction.",
    learnedTitle: 'What I learned',
    learned:
      "Simplicity is the real retention lever. Notion and Trello are powerful but expensive to set up; a design built around speed and light automation fits a busy student far better. I also learned to treat data visualization as motivation design, not just reporting — turning a progress chart into something that nudges the next action, not just a record of the past.",
    nextStepsTitle: 'Next steps',
    nextSteps: [
      'Iterate the design further using real usage data once a beta is live',
      'Build automatic sync with an LMS or class group chat, instead of manual entry',
      'Explore personalization and light gamification to sustain long-term motivation',
    ],
    backToPortfolio: 'Back to portfolio',
    viewPrototype: 'View interactive prototype',
    viewDesignFile: 'Open Figma design file',
  },
  vi: {
    kicker: 'Case Study UX',
    title: 'StudySync',
    subtitle: 'Ứng dụng quản lý lịch học & bài tập cho sinh viên đang quá tải deadline',
    role: 'Lead UX Designer',
    team: 'Nhóm 3 người',
    duration: '12 tuần',
    tools: 'Figma · Google Forms · Phỏng vấn người dùng',
    myRole:
      'Mình dẫn dắt phần UX: lên kế hoạch nghiên cứu, tổng hợp persona và problem statement, thiết kế user flow chính và information architecture, và trực tiếp chạy 2 vòng usability testing định hình giao diện cuối cùng.',

    overviewTitle: 'Tổng quan',
    problemTitle: 'Vấn đề',
    problem:
      'Sinh viên và người đi làm phải quản lý deadline rải rác trên LMS, nhóm chat và sổ tay viết tay. Không có nơi nào gom hết lại — nên dễ bỏ sót bài tập, không biết bài nào đã xong, còn các công cụ như Google Calendar hay Notion thì hoặc quá cứng nhắc, hoặc quá cồng kềnh để bắt đầu dùng.',
    goalTitle: 'Mục tiêu',
    goal:
      'Thiết kế một ứng dụng cho phép sinh viên lập danh sách công việc, theo dõi tiến độ và quản lý deadline từng môn học một cách trực quan — giúp họ phân loại công việc, đánh dấu hoàn thành, và nhìn thấy tiến độ của chính mình, từ đó chủ động hơn và bớt căng thẳng.',

    understandTitle: 'Tìm hiểu',
    understandIntro:
      'Mình bắt đầu bằng nghiên cứu người dùng thay vì vẽ giao diện ngay: phỏng vấn và khảo sát những người thực sự sống với vấn đề này hàng ngày, để tìm ra chỗ các công cụ hiện tại đang thất bại với họ.',
    painPointsTitle: 'Bốn pain point lặp đi lặp lại',
    painPointsCaption: 'Tổng hợp từ phỏng vấn và khảo sát trên cả 3 nhóm người dùng.',
    personasTitle: 'Ba persona, ba mối quan hệ khác nhau với deadline',
    personasIntro:
      'Nghiên cứu cho ra 3 nhóm người dùng rõ rệt, mỗi nhóm bị "quá nhiều deadline, không có nơi tập trung" làm khó theo một cách riêng.',
    persona1: {
      name: 'Nguyễn Thị Nga', segment: 'Sinh viên bận rộn, có làm thêm',
      quote: '"Deadline nào cũng dí, mà Google Calendar không giúp mình biết bài nào đã xong hay chưa."',
      age: '22', role: 'Sinh viên năm 4 – Công nghệ Thông tin', location: 'TP. Hồ Chí Minh',
      goals: ['Quản lý lịch học và nhiều deadline dự án dễ dàng', 'Có thông báo nhắc nhở đúng thời điểm, riêng cho từng môn', 'Theo dõi được trạng thái bài tập (đã làm / chưa làm)'],
      frustrations: ['Khó quản lý nhiều nhiệm vụ song song', 'Google Calendar không có tính năng theo dõi trạng thái bài tập', 'Hay stress khi deadline gần kề nhưng chưa chuẩn bị kịp'],
    },
    persona2: {
      name: 'Lê Văn Huy', segment: 'Học sinh THPT, được phụ huynh theo dõi',
      quote: '"Em hay quên bài tập Toán, mẹ em cứ phải hỏi suốt hôm nay có bài gì không."',
      age: '16', role: 'Học sinh lớp 11 – THPT Lê Quý Đôn', location: 'Đà Nẵng',
      goals: ['Quản lý bài tập theo từng môn học dễ hiểu', 'Có thể chia sẻ lịch học cho phụ huynh', 'Nhận nhắc nhở trước giờ học hoặc hạn nộp'],
      frustrations: ['Google Calendar, Notion quá phức tạp cho học sinh cấp 3', 'Không có công cụ nào giúp phụ huynh theo dõi cùng', 'Hay quên lịch kiểm tra miệng, 15 phút'],
    },
    persona3: {
      name: 'Trần Hoàng Nam', segment: 'Người đi làm, tự học ngoài giờ',
      quote: '"Sau giờ làm rất dễ quên lịch học. Mình cần một ứng dụng gọn nhẹ, nhắc đúng lúc, phân biệt rõ lịch làm – lịch học và theo dõi tiến độ để không bỏ dở."',
      age: '27', role: 'Nhân viên văn phòng (full-time)', location: 'Vũng Tàu',
      goals: ['Cân bằng giữa công việc và học tập ngoài giờ', 'Theo dõi tiến độ học, thấy được thành quả để duy trì động lực', 'Phân loại rõ ràng (màu/tag) giữa việc công ty và việc học'],
      frustrations: ['Mệt sau giờ làm → dễ trì hoãn, bỏ dở khoá học', 'Notion/Trello rườm rà, phải nhập tay nhiều', 'Deadline công việc và bài/quiz học chồng chéo → quên hạn'],
    },

    defineTitle: 'Định hình',
    defineIntro:
      'Mình chuyển kết quả nghiên cứu thành một goal statement để cả nhóm cùng thiết kế theo, cộng với các problem statement giữ cho nhu cầu của từng persona luôn cụ thể, không bị chung chung.',
    goalStatement: {
      product: 'Một ứng dụng quản lý học tập',
      action: 'giúp người dùng dễ dàng lập danh sách công việc, theo dõi tiến độ và quản lý deadline các môn học',
      benefit: 'từ đó tác động đến sự chủ động trong học tập và mức độ căng thẳng hàng ngày của họ',
      measure: 'đo lường hiệu quả qua số lượng task hoàn thành, mức độ giảm stress tự báo cáo, và phản hồi tích cực từ người dùng',
    },
    problemStatements: [
      'Nga cần một ứng dụng đơn giản để quản lý deadline dự án nhóm bởi vì phối hợp công việc qua nhiều kênh rời rạc (Messenger, Zalo, Excel) khiến việc theo dõi rất khó.',
      'Huy cần cách chia sẻ lịch học và tình trạng bài tập với phụ huynh bởi vì mẹ muốn theo dõi tiến độ của Huy để kịp thời hỗ trợ.',
      'Nam cần cách phân tách rõ lịch làm việc và lịch học bằng màu sắc bởi vì công cụ hiện tại không phân biệt được, khiến anh bỏ lỡ buổi tự học.',
    ],
    userStoriesTitle: 'Một vài user story định hình phạm vi sản phẩm',
    userStories: [
      { as: 'Sinh viên học nhiều môn cùng lúc', want: 'lịch được tô màu phân biệt theo từng môn', so: 'có thể phân biệt deadline của các môn chỉ bằng một cái nhìn' },
      { as: 'Người hay quên deadline khi quá nhiều việc dồn lại', want: 'được nhắc nhở thông minh trước hạn (vd. 1 ngày hoặc 1 giờ)', so: 'không bị bỏ lỡ việc nộp bài quan trọng' },
      { as: 'Sinh viên thường xuyên làm việc nhóm', want: 'chia sẻ danh sách công việc với đồng đội', so: 'theo dõi được tiến độ của cả nhóm, không chỉ của riêng mình' },
    ],

    ideateTitle: 'Lên ý tưởng',
    ideateIntro:
      'Từ persona và user story, mình vẽ information architecture và user flow chính cho 4 module cốt lõi của app: Lịch, Task, Nhóm, và Thống kê.',
    iaCaption: 'Information architecture — 4 module tách nhánh từ một màn hình chính duy nhất.',
    flowCaption: 'User flow module Lịch — từ đăng nhập đến thêm, sửa, và chia sẻ một sự kiện.',

    designTitle: 'Thiết kế',
    designIntro:
      'Mình bắt đầu bằng vẽ tay để đi nhanh, rồi chuyển sang Figma khi các màn hình chính đã ổn, từ khung low-fidelity đơn sắc đến một prototype có thể bấm thử liền mạch.',
    storyboardCaption: 'Một storyboard đặt toàn bộ flow vào một ngày cụ thể của người dùng — từ quá tải đến có tổ chức.',
    paperCaption: 'Wireframe giấy — phác thảo màn hình chính và điều hướng trước khi mở Figma.',
    digitalCaption: 'Digital wireframe ver 2.0 — màn hình Login, Home, Group với thanh điều hướng cố định ở đáy.',
    lowfiCaption: 'Prototype low-fidelity đầy đủ, liên kết xuyên suốt trong Figma.',

    testTitle: 'Kiểm thử',
    testIntro:
      'Mình chạy 2 vòng usability testing — khảo sát online kèm phỏng vấn — và dùng kết quả để chỉnh sửa UI trước khi chuyển sang hi-fi.',
    round1Title: 'Kết quả vòng 1',
    round1: ['Tách Start Time và End Time thành hai dòng riêng khiến người dùng khó ước lượng thời lượng sự kiện.'],
    round2Title: 'Kết quả vòng 2',
    round2: [
      'Một dải chọn màu dùng chung cho cả Event và Tag khiến người dùng bối rối không biết đang chỉnh màu cho cái nào.',
      'Mời thành viên qua username cảm thấy bất tiện — người dùng mong đợi được chia sẻ link, giống cách họ vẫn làm trên Zalo hay Messenger.',
      'Sinh viên muốn có bản tóm tắt tiến độ do AI tạo ra thay vì phải tự đọc số liệu thô.',
      'Tên gọi "Analyst" cho màn hình gây khó hiểu — người dùng mong đợi tên như "Thống kê" hoặc "Tiến độ".',
      'Chỉ thấy tên task mà không có chỉ báo hoàn thành khiến người dùng không chắc mình đã gần xong đến đâu.',
    ],
    mockupTagsTitle: 'Giải quyết xung đột màu giữa Event và Tag',
    mockupTagsBefore: 'Trước: một dải chọn màu duy nhất, không rõ là màu của Event hay Tag; Start/End Time tách hai dòng khiến khó đọc thời lượng.',
    mockupTagsAfter: 'Sau: quyền quyết định màu chuyển sang Tag — Event tự động nhận màu nhạt hơn từ Tag đầu tiên. Start và End Time được gộp về cùng một hàng.',
    mockupShareTitle: 'Chỉnh luồng mời nhóm khớp với cách sinh viên vẫn chia sẻ',
    mockupShareBefore: 'Trước: cách duy nhất để thêm thành viên là tìm từng username một.',
    mockupShareAfter: 'Sau: thêm link mời có thể copy và mã nhóm, giúp tạo nhóm chỉ bằng một lần chia sẻ qua Zalo hay Messenger.',
    mockupAnalyticsTitle: 'Từ biểu đồ tiến độ mơ hồ đến thứ sinh viên thực sự hành động theo',
    mockupAnalyticsBefore: 'Trước: biểu đồ không có tỉ lệ phần trăm và tên gọi không rõ ràng ("Analyst") khiến người dùng không hiểu tính năng dùng để làm gì.',
    mockupAnalyticsAfter: 'Sau: đổi tên thành "Thống kê", thêm thanh phần trăm hoàn thành, và bổ sung "Improvement Proposal" do AI gợi ý nên tập trung vào đâu tiếp theo.',

    refineTitle: 'Hoàn thiện',
    hifiCaption: 'Prototype high-fidelity sau hai vòng chỉnh sửa từ usability testing.',
    accessibilityTitle: 'Cân nhắc về Accessibility',
    accessibilityIntro: 'Ba nguyên tắc mình luôn giữ trong đầu khi hoàn thiện UI:',
    accessibilityPoints: [
      { title: 'Định danh kép', body: 'Màu sắc không bao giờ mang ý nghĩa một mình — mỗi tag và event đều có nhãn chữ đi kèm, để người mù màu không phải đoán.' },
      { title: 'Điều hướng nhất quán', body: 'Thanh điều hướng cố định ở đáy kết hợp icon với nhãn chữ, giúp người dùng ở mọi trình độ công nghệ luôn biết mình đang ở đâu.' },
      { title: 'Hỗ trợ nhận thức', body: 'Chia nhỏ một task lớn thành các subtask giúp người dùng có lo âu hoặc khó tập trung bắt đầu dễ dàng hơn, thay vì bị "đơ" trước một dự án lớn không được chia nhỏ.' },
    ],

    reflectTitle: 'Nhìn lại',
    impactTitle: 'Tác động',
    impact:
      'Bằng cách hợp nhất lịch học và công việc cá nhân vào một giao diện tối giản, kèm nhắc nhở thông minh và phân loại màu trực quan, ứng dụng được thiết kế để giảm tình trạng trễ deadline và giảm áp lực khi phải xử lý nhiều việc chồng chéo. Tính năng nhóm giúp minh bạch tiến độ của đồng đội, xoá bỏ một nguồn ma sát phổ biến trong các dự án nhóm sát giờ.',
    learnedTitle: 'Điều mình học được',
    learned:
      'Sự đơn giản mới là đòn bẩy giữ chân người dùng thật sự. Notion và Trello rất mạnh nhưng tốn công thiết lập; một thiết kế xoay quanh tốc độ và tự động hoá nhẹ phù hợp hơn nhiều với một sinh viên bận rộn. Mình cũng học được cách xem trực quan hoá dữ liệu như một công cụ tạo động lực, không chỉ để báo cáo — biến biểu đồ tiến độ thành thứ thúc đẩy hành động tiếp theo, chứ không chỉ là bản ghi của quá khứ.',
    nextStepsTitle: 'Bước tiếp theo',
    nextSteps: [
      'Tiếp tục cải tiến thiết kế dựa trên dữ liệu sử dụng thực tế khi có bản beta',
      'Xây dựng đồng bộ tự động với LMS hoặc nhóm chat lớp học, thay vì nhập tay',
      'Khám phá cá nhân hoá và gamification nhẹ để duy trì động lực lâu dài',
    ],
    backToPortfolio: 'Về trang portfolio',
    viewPrototype: 'Xem prototype tương tác',
    viewDesignFile: 'Mở file thiết kế Figma',
  },
};

export const images = {
  painPoints: '/projects/studysync/pain-points.webp',
  personaNga: '/projects/studysync/persona-nga.webp',
  personaHuy: '/projects/studysync/persona-huy.webp',
  personaNam: '/projects/studysync/persona-nam.webp',
  informationArchitecture: '/projects/studysync/information-architecture.webp',
  userFlow: '/projects/studysync/user-flow-schedule.webp',
  storyboard: '/projects/studysync/storyboard.webp',
  paperWireframes: '/projects/studysync/paper-wireframes.webp',
  digitalWireframes: '/projects/studysync/digital-wireframes.webp',
  lowFiPrototype: '/projects/studysync/low-fi-prototype.webp',
  mockupTags: '/projects/studysync/mockup-tags.webp',
  mockupShare: '/projects/studysync/mockup-share.webp',
  mockupAnalytics: '/projects/studysync/mockup-analytics.webp',
  hiFiPrototype: '/projects/studysync/hi-fi-prototype.webp',
  accessibility: '/projects/studysync/accessibility.webp',
};

// The 2026 build of the app, shown at the end of the case study.
export const app = {
  en: {
    title: 'From prototype to working app',
    intro: 'In 2026 I rebuilt StudySync as a real web app with React, TypeScript and Supabase. The Figma design stayed the reference, and one new idea came in: a corner that makes you want to sit down and study.',
    shots: [
      ['/projects/studysync.webp', 'Study corner with a running timer and a list of background scenes', 'Study corner: pick a scene, a sound and a task, then start the timer.'],
      ['/projects/studysync/app-today.webp', 'Today page with schedule, tasks, habits and calendar', 'Today: only the schedule and tasks that need attention.'],
      ['/projects/studysync/app-schedule.webp', 'Week view with color-coded events', 'Schedule: each event takes its color from its subject, the fix that came out of usability testing.'],
      ['/projects/studysync/app-stats.webp', 'Monthly statistics with suggestions and charts', 'Statistics: suggestions come first because testers were tired of reading raw numbers.'],
    ],
    notes: [
      'Group members share one timer. When it ends, each device works out the next step from the same data, so nobody drifts.',
      'Who can see or edit what is enforced in the database. Nine tests run the real schema on an in-memory Postgres to check it.',
      'Scenes are drawn on canvas and sounds are generated with Web Audio, so there are no large video or audio files to download.',
      'Reminders only work while the site is open. Closed-tab reminders would need a push server.',
    ],
  },
  vi: {
    title: 'Từ prototype đến app thật',
    intro: 'Năm 2026 mình làm lại StudySync thành web app thật với React, TypeScript và Supabase. Thiết kế Figma vẫn là chuẩn, thêm một ý tưởng mới: một góc khiến người ta muốn ngồi xuống học.',
    shots: [
      ['/projects/studysync.webp', 'Góc học với đồng hồ đang chạy và danh sách cảnh nền', 'Góc học: chọn cảnh, âm thanh và việc cần học rồi bấm giờ.'],
      ['/projects/studysync/app-today.webp', 'Trang Hôm nay với lịch, task, thói quen và lịch tháng', 'Hôm nay: chỉ hiện lịch và task cần để ý.'],
      ['/projects/studysync/app-schedule.webp', 'Lịch tuần với sự kiện tô màu theo môn', 'Lịch: màu sự kiện lấy theo môn học, đúng chỗ usability testing chỉ ra cần sửa.'],
      ['/projects/studysync/app-stats.webp', 'Thống kê tháng với gợi ý và biểu đồ', 'Thống kê: gợi ý đặt lên đầu vì người dùng thử mệt khi phải tự đọc số liệu.'],
    ],
    notes: [
      'Cả nhóm dùng chung một đồng hồ. Hết giờ, mỗi máy tự tính bước kế từ cùng dữ liệu nên không ai bị lệch.',
      'Ai được xem hay sửa gì được chặn ngay ở database. Chín test chạy schema thật trên Postgres trong bộ nhớ để kiểm tra.',
      'Cảnh nền vẽ bằng canvas, âm thanh tạo bằng Web Audio, nên không phải tải file video hay nhạc nặng.',
      'Nhắc lịch chỉ chạy khi web đang mở. Muốn nhắc cả khi đã đóng tab thì cần push server.',
    ],
  },
};
