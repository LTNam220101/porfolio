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
    { label: { en: "PROJECTS SHIPPED", vi: "DỰ ÁN ĐÃ SHIP" }, value: "3", delta: { en: "2 games · 1 web tool", vi: "2 game · 1 web tool" } },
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
        en: "An endless-run car chase. You play a driver fleeing the police across a map that re-generates every run. Tuned for easy pickup, friendly first-time feel, and a creative layout each playthrough.",
        vi: "Game endless-run kiểu rượt đuổi. Bạn nhập vai tài xế đang chạy trốn cảnh sát trên một bản đồ được sinh lại mỗi lần chơi. Tinh chỉnh để pickup dễ, lần chơi đầu thân thiện, layout sáng tạo mỗi lượt.",
      },
      link: "https://namlt194126.itch.io/driftgame",
      linkLabel: "itch.io/driftgame",
      cover: null, // ← drop e.g. "/okap-cover.png" in /public and set it here
      tag: "GAME",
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
        en: "A survival arena set inside a network. You pilot a binary-glowing core through waves of spiked viruses — move to dodge, auto-fire to clean them out. Speed and density ramp the longer you survive.",
        vi: "Arena survival diễn ra bên trong một mạng dữ liệu. Bạn điều khiển một lõi binary phát sáng, né các đợt virus có gai — di chuyển để né, tự động bắn để diệt. Tốc độ và mật độ tăng dần theo thời gian sống sót.",
      },
      link: null,
      linkLabel: { en: "Demo on request", vi: "Demo theo yêu cầu" },
      cover: "/malware-wide.png",
      coverPortrait: "/malware-cover.png",
      tag: "GAME",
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
        vi: "Công cụ tra cứu giải bài toán build đội hình tối ưu, với input là ấn và tướng bạn muốn chơi. Bạn chọn cái muốn có trên bàn, tool trả về đội hình hiệu quả nhất.",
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
      type: "project",
      period: "2025",
      role: { en: "Ban Pick Tools · Retention Platforms", vi: "Ban Pick Tools · Retention Platforms" },
      org: { en: "Garena", vi: "Garena" },
      desc: {
        en: "Built interactive ban/pick tools for Arena of Valor, Free Fire, and FCO — systematized tournament workflows, cutting stream ops prep time by 40%. Nominated Innovation of the Year 2025. Built event-driven retention platforms integrated into game ecosystems; Seagames Profest reached 600,000 peak concurrent users.",
        vi: "Xây dựng công cụ ban/pick tương tác cho Liên Quân, Free Fire và FCO — chuẩn hóa quy trình giải đấu, giảm 40% thời gian chuẩn bị vận hành stream. Được đề cử Innovation of the Year 2025. Xây dựng các nền tảng retention tích hợp hệ sinh thái game; Seagames Profest đạt 600,000 người dùng đồng thời.",
      },
      tags: ["Game Ecosystem", "Real-time UI", "Tournament Tools"],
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
