import type { PortfolioData } from "@/lib/types";

export const data: PortfolioData = {
  identity: {
    name: "Nam.LuongThai",
    handle: "@namlt194126",
    role: { en: "Software Engineer & Game Developer", vi: "Software Engineer & Game Developer" },
    location: { en: "Vietnam", vi: "Việt Nam" },
    status: { en: "Open to opportunities", vi: "Sẵn sàng cơ hội mới" },
  },

  stats: [
    { label: { en: "PROJECTS SHIPPED", vi: "DỰ ÁN ĐÃ SHIP" }, value: "4", delta: { en: "3 games · 1 web tool", vi: "3 game · 1 web tool" } },
    { label: { en: "PRIMARY STACK", vi: "STACK CHÍNH" }, value: "Unity", delta: { en: "+ React, JavaScript", vi: "+ React, JavaScript" } },
    { label: { en: "DOMAINS", vi: "LĨNH VỰC" }, value: "2", delta: { en: "Games · Web tools", vi: "Game · Web tools" } },
    { label: { en: "AVAILABILITY", vi: "TÌNH TRẠNG" }, value: { en: "Open", vi: "Mở" }, delta: { en: "Reach out anytime", vi: "Liên hệ bất cứ lúc nào" }, tone: "good" },
  ],

  about: {
    en: "Engineer and game maker. I build small, scrappy things end-to-end — design, code, level layout, polish — and ship them to the public. Comfortable across Unity (C#) for games and React/JavaScript for the web. Curious about systems that turn rules into play, and tools that make decisions faster.",
    vi: "Kỹ sư phần mềm và game maker. Tôi xây những sản phẩm nhỏ, gọn và hoàn chỉnh — từ design, code, level layout, polish — rồi đưa lên public. Quen tay với Unity (C#) cho game và React/JavaScript cho web. Thích các hệ thống biến luật chơi thành trải nghiệm, và những công cụ giúp ra quyết định nhanh hơn.",
  },

  skills: [
    { name: "Unity", level: "Primary", domain: "Games" },
    { name: "C#", level: "Primary", domain: "Games" },
    { name: "React", level: "Working", domain: "Web" },
    { name: "JavaScript", level: "Working", domain: "Web" },
    { name: "Level Design", level: "Working", domain: "Games" },
    { name: "Game Design", level: "Working", domain: "Games" },
  ],

  projects: [
    {
      id: "okap",
      title: "Okap Forever",
      sub: { en: "Endless car-chase runner", vi: "Game đua xe né cảnh sát endless" },
      status: { en: "LIVE", vi: "ĐÃ RA MẮT" },
      role: { en: "Solo · Dev / Design / Levels", vi: "Solo · Dev / Design / Levels" },
      stack: ["Unity", "C#"],
      year: "2024",
      summary: {
        en: "Endless driving arcade set in a procedurally generated forest. You're a driver fleeing an ever-growing police chase — drift between trees, use the environment to your advantage, and survive as long as you can. One perfect drift saves you; one mistake ends your run.",
        vi: "Arcade lái xe endless trên khu rừng ngẫu nhiên mỗi lần chơi. Bạn nhập vai tài xế chạy trốn cuộc truy đuổi của cảnh sát ngày càng khốc liệt — drift qua cây cối, tận dụng môi trường để khiến xe cảnh sát tự va chạm, và kéo dài thời gian sinh tồn. Một cú drift hoàn hảo có thể cứu bạn; một sai lầm nhỏ là kết thúc hành trình.",
      },
      link: "https://namlt194126.itch.io/driftgame",
      linkLabel: "itch.io/driftgame",
      cover: null,
      tag: "GAME",
      media: [
        { type: "image", src: "/drift.jpeg" },
        { type: "vimeo", src: "https://vimeo.com/1200111259?share=copy&fl=sv&fe=ci" },
        { type: "vimeo", src: "https://vimeo.com/1200111260?share=copy&fl=sv&fe=ci" },
        { type: "vimeo", src: "https://vimeo.com/1200111261?share=copy&fl=sv&fe=ci" },
        { type: "vimeo", src: "https://vimeo.com/1200111258?share=copy&fl=sv&fe=ci" },
      ],
    },
    {
      id: "malware",
      title: "Malware",
      sub: { en: "Cyberspace virus survival", vi: "Survival né virus trong không gian số" },
      status: { en: "LIVE", vi: "ĐÃ RA MẮT" },
      role: { en: "Solo · Dev / Design", vi: "Solo · Dev / Design" },
      stack: ["Unity", "C#"],
      year: "2024",
      summary: {
        en: "Roguelite survival inside a corrupted computer network. You're a Data Packet fighting endless waves of malware — viruses, ransomware, massive bosses. Collect Data Fragments, level up, and build unique combos of security tools. Procedurally generated upgrades make every run different.",
        vi: "Roguelite survival trong mạng máy tính bị nhiễm mã độc. Bạn là một Data Packet chiến đấu chống lại các đợt malware không hồi kết — từ virus thông thường đến ransomware và boss khổng lồ. Thu thập Data Fragment, lên cấp, và xây dựng combo công cụ bảo mật độc đáo. Upgrade ngẫu nhiên mỗi run, không lần nào giống lần nào.",
      },
      link: "https://namlt194126.itch.io/malwaresuvivor",
      linkLabel: "itch.io/malwaresuvivor",
      cover: "/malware-wide.png",
      coverPortrait: "/malware-cover.png",
      tag: "GAME",
      media: [
        { type: "image", src: "/malware-wide.png" },
        { type: "image", src: "/malware-cover.png" },
        { type: "vimeo", src: "https://vimeo.com/1200153620?share=copy&fl=sv&fe=ci" },
        { type: "vimeo", src: "https://vimeo.com/1200153621?share=copy&fl=sv&fe=ci" },
        { type: "vimeo", src: "https://vimeo.com/1200153622?share=copy&fl=sv&fe=ci" },
      ],
    },
    {
      id: "climb",
      title: "Climb",
      sub: { en: "Physics-based climbing", vi: "Game leo trèo vật lý" },
      status: { en: "LIVE", vi: "ĐÃ RA MẮT" },
      role: { en: "Solo · Dev / Design", vi: "Solo · Dev / Design" },
      stack: ["Unity", "C#"],
      year: "2024",
      summary: {
        en: "Physics-based climbing game on a procedurally generated wall. Carefully place each hand and foot, keep your balance, and find the best route to the top. Every wall is different — race to the summit and beat your personal best.",
        vi: "Game leo trèo dựa trên vật lý với bức tường được tạo ngẫu nhiên mỗi lần chơi. Đặt từng tay và chân cẩn thận, giữ thăng bằng, và tìm đường lên đỉnh. Mỗi lần leo là một thử thách mới — lên đỉnh nhanh nhất và phá kỷ lục cá nhân.",
      },
      link: "https://namlt194126.itch.io/climb",
      linkLabel: "itch.io/climb",
      cover: null,
      tag: "GAME",
      media: [
        { type: "image", src: "/climb.jpeg" },
        { type: "vimeo", src: "https://vimeo.com/1200165182?share=copy&fl=sv&fe=ci" },
      ],
    },
    {
      id: "tflext",
      title: "TFLext",
      sub: { en: "Team-comp optimizer", vi: "Công cụ tối ưu đội hình" },
      status: { en: "LIVE", vi: "ĐANG CHẠY" },
      role: { en: "Solo · Dev / Design", vi: "Solo · Dev / Design" },
      stack: ["React", "JavaScript"],
      year: "2025",
      summary: {
        en: "A lookup tool that solves for the optimal team build given the units and traits you want to play. Pick what you want on the board, get the most efficient comp that fits.",
        vi: "Công cụ tra cứu hỗ trợ build đội hình tối ưu, với đầu vào là ấn và tướng bạn muốn có trong đội hình, tool trả về đội hình hiệu quả nhất.",
      },
      link: "https://tflext.gnoulman.com/",
      linkLabel: "tflext.gnoulman.com",
      cover: null,
      tag: "WEB",
    },
  ],

  contact: [
    { kind: "Email", value: "[email protected]", href: "mailto:namluong220101@gmail.com", placeholder: true },
    { kind: "GitHub", value: "github.com/namluongthai", href: "https://github.com/LTNam220101", placeholder: true },
    { kind: "LinkedIn", value: "linkedin.com/in/namluongthai", href: "https://www.linkedin.com/in/namluong220101/", placeholder: true },
    { kind: "itch.io", value: "namlt194126.itch.io", href: "https://namlt194126.itch.io/", placeholder: false },
  ],

  tagline: {
    en: "I design and build games and web tools end-to-end — from the first prototype to the public release.",
    vi: "Tôi thiết kế và xây dựng game cùng web tool từ A đến Z — từ prototype đầu tiên đến bản phát hành công khai.",
  },

  cvUrl: "https://drive.google.com/file/d/11a7WAYOQjMpMjO3CgTPaiAIYL2Ja1L7C/view?usp=drive_link", // ← paste a Google Drive / PDF link

  experience: [
    {
      type: "project",
      period: "2024 — Present",
      role: { en: "Solo Developer — Games & Web Tools", vi: "Solo Developer — Game & Web Tool" },
      org: { en: "Independent", vi: "Độc lập" },
      desc: {
        en: "Designed and shipped 3 Unity games and 1 React web tool end-to-end — game design, code, level layout, and polish. Published on itch.io and the web.",
        vi: "Thiết kế và ship 3 game Unity cùng 1 web tool React từ A đến Z — game design, code, level layout và polish. Phát hành trên itch.io và web.",
      },
      tags: ["Unity", "C#", "React", "Game Design"],
    },
    {
      type: "work",
      period: "May 2025 — Present",
      role: { en: "Frontend Engineer", vi: "Frontend Engineer" },
      org: { en: "Garena", vi: "Garena" },
      desc: {
        en: "Building large-scale ReactJS apps with real-time WebSocket features supporting hundreds of thousands of concurrent users. Developed internal tools (short-link system, staff center) that streamlined team workflows. Led frontend initiatives, performed code reviews, and mentored junior developers.",
        vi: "Xây dựng ứng dụng ReactJS quy mô lớn với tính năng realtime qua WebSocket, hỗ trợ hàng trăm nghìn người dùng đồng thời. Phát triển công cụ nội bộ (short-link system, staff center) tối ưu quy trình nhóm. Dẫn dắt frontend initiatives, review code và mentor junior developers.",
      },
      tags: ["React", "TypeScript", "WebSocket", "Next.js"],
    },
    {
      type: "work",
      period: "Jul 2023 — Apr 2025",
      role: { en: "Frontend Engineer", vi: "Frontend Engineer" },
      org: { en: "One Mount Group", vi: "One Mount Group" },
      desc: {
        en: "Built scalable web apps with ReactJS and TypeScript. Integrated Plasmic.io, enabling non-technical teams to launch campaigns 3× faster and reducing engineering workload by 40%. Optimized performance, cutting page load time by 30%. Improved CI pipeline from 30 min → 15 min.",
        vi: "Xây dựng web app scalable với ReactJS và TypeScript. Tích hợp Plasmic.io giúp non-technical teams ra mắt campaign nhanh gấp 3 lần, giảm 40% khối lượng engineering. Tối ưu hiệu năng, giảm 30% page load time. Cải thiện CI pipeline từ 30 phút xuống 15 phút.",
      },
      tags: ["React", "TypeScript", "Zustand", "Plasmic.io", "Performance"],
    },
    {
      type: "work",
      period: "Apr 2022 — Sep 2022",
      role: { en: "Frontend Intern", vi: "Frontend Intern" },
      org: { en: "Mirae Asset", vi: "Mirae Asset" },
      desc: {
        en: "Developed reusable React components for real-time financial dashboards. Improved accessibility and cross-device compatibility.",
        vi: "Phát triển React component tái sử dụng cho dashboard tài chính realtime. Cải thiện accessibility và khả năng tương thích đa thiết bị.",
      },
      tags: ["React", "Financial Dashboard"],
    },
    {
      type: "education",
      period: "Sep 2019 — Sep 2024",
      role: { en: "Bachelor of Engineering in Computer Science", vi: "Kỹ sư Khoa học Máy tính" },
      org: { en: "Hanoi University of Science and Technology", vi: "Đại học Bách khoa Hà Nội" },
      desc: {
        en: "GPA: 3.49. Volunteer at VIT - HUST. Yody Hackathon 2022 — built an omnichannel e-commerce system.",
        vi: "GPA: 3.49. Tình nguyện viên tại VIT - HUST. Yody Hackathon 2022 — xây dựng hệ thống thương mại điện tử đa kênh.",
      },
      tags: ["Computer Science", "GPA 3.49"],
    },
  ],
};
