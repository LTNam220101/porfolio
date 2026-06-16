import type { BilingualString, ExperienceType } from "./types";

export const UI = {
  nav: {
    links: [
      { id: "hero",       label: { en: "Home",       vi: "Trang chủ"   } },
      { id: "highlight",  label: { en: "Highlights", vi: "Nổi bật"     } },
      { id: "about",      label: { en: "About",      vi: "Giới thiệu"  } },
      { id: "projects",   label: { en: "Projects",   vi: "Dự án"       } },
      { id: "experience", label: { en: "Experience", vi: "Kinh nghiệm" } },
      { id: "contact",    label: { en: "Contact",    vi: "Liên hệ"     } },
    ] as { id: string; label: BilingualString }[],
    viewCV: { en: "View CV", vi: "Xem CV" },
  },

  hero: {
    tagline: {
      en: "I design and build <b>games</b> and <b>web tools</b> end-to-end — from the first prototype to the public release.",
      vi: "Tôi thiết kế và xây dựng <b>game</b> cùng <b>web tool</b> từ A đến Z — từ prototype đầu tiên đến bản phát hành công khai.",
    },
    viewWork:        { en: "View work",         vi: "Xem dự án"        },
    getInTouch:      { en: "Get in touch",      vi: "Liên hệ"          },
    scrollToExplore: { en: "Scroll to explore", vi: "Cuộn để khám phá" },
  },

  about: {
    kicker:    { en: "About",                      vi: "Giới thiệu"                },
    heading:   { en: "The maker\nbehind the work", vi: "Người đứng sau\ncác sản phẩm" },
    sectionNo: { en: "ABOUT",                      vi: "GIỚI THIỆU"                },
    lead: {
      en: 'Solo maker. I build things that are <span class="accent">small, scrappy & complete</span> — then put them out.',
      vi: 'Solo maker. Tôi xây những thứ <span class="accent">nhỏ, scrappy và hoàn chỉnh</span> — rồi đưa lên public.',
    },
  },

  feature: {
    kicker:      { en: "Featured",         vi: "Nổi bật"         },
    heading:     { en: "Featured project", vi: "Dự án tiêu biểu" },
    sectionNo:   { en: "HIGHLIGHT",        vi: "NỔI BẬT"         },
    openPreview: { en: "Open preview",     vi: "Mở preview"      },
    role:        { en: "Role",             vi: "Vai trò"         },
    livePreview: { en: "Live preview",     vi: "Xem preview"     },
  },

  projects: {
    kicker:    { en: "Selected work",     vi: "Dự án"                    },
    heading:   { en: "Shipped\nprojects", vi: "Các dự án\nđã phát triển" },
    sectionNo: { en: "PROJECTS",          vi: "DỰ ÁN"                    },
    preview:   { en: "Preview",           vi: "Xem preview"              },
  },

  experience: {
    kicker:    { en: "Journey",                 vi: "Hành trình"              },
    heading:   { en: "Experience\n& education", vi: "Kinh nghiệm\n& học vấn"  },
    sectionNo: { en: "EXPERIENCE",              vi: "KINH NGHIỆM"             },
    toFill:    { en: "To fill",                 vi: "Cần điền"                },
    typeLabels: {
      work:      { en: "Work",      vi: "Công việc" },
      project:   { en: "Projects",  vi: "Dự án"     },
      education: { en: "Education", vi: "Học vấn"   },
    } as Record<ExperienceType, BilingualString>,
  },

  contact: {
    kicker:      { en: "Contact",                                           vi: "Liên hệ"                                           },
    sectionNo:   { en: "CONTACT",                                           vi: "LIÊN HỆ"                                           },
    heading:     { en: "Let's build\nsomething.",                           vi: "Cùng làm\nđiều gì đó."                             },
    tbc:         { en: "TBC",                                               vi: "Cần điền"                                          },
    formName:    { en: "Name",                                              vi: "Tên"                                               },
    formNamePh:  { en: "Your name",                                         vi: "Tên của bạn"                                       },
    formMsg:     { en: "Message",                                           vi: "Lời nhắn"                                          },
    formMsgPh:   { en: "Write something...",                                vi: "Viết gì đó..."                                     },
    formSend:    { en: "Send message",                                      vi: "Gửi lời nhắn"                                      },
    formOpening: { en: "Opening email...",                                  vi: "Đang mở email..."                                  },
    formNote:    { en: "Form opens your email app — no backend wired yet.", vi: "Form mở app email của bạn — chưa kết nối backend." },
  },

  modal: {
    open:          { en: "Open",             vi: "Mở"                 },
    close:         { en: "Close",            vi: "Đóng"               },
    reload:        { en: "Reload",           vi: "Tải lại"            },
    playLive:      { en: "Play / open live", vi: "Chơi / mở bản thật" },
    demoOnRequest: { en: "Demo on request",  vi: "Demo theo yêu cầu"  },
  },

  footer: {
    builtBy:   { en: "Designed & built by me", vi: "Thiết kế & xây dựng bởi namluong" },
    backToTop: { en: "Back to top ↑",          vi: "Lên đầu trang ↑"                   },
  },
};
