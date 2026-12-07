import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Language = "en" | "zh-CN";
type Values = Record<string, string | number>;

// Only interface messages belong here. Never pass calendar/source content to t().
export const chinese: Record<string, string> = {
  Month: "月",
  Week: "周",
  Day: "日",
  Agenda: "日程",
  "Work week": "工作周",
  Year: "年",
  Today: "今天",
  Busy: "忙碌",
  Available: "空闲",
  Tentative: "暂定",
  "All day": "全天",
  to: "至",
  ", all day": "，全天",
  ", tentative": "，暂定",
  Calendar: "日历",
  "Skip to calendar": "跳转到日历",
  "{title}, home": "{title}，首页",
  "Calendar access": "日历访问",
  Owner: "所有者",
  "Availability only": "仅显示忙闲状态",
  "Details unlocked": "已解锁详情",
  "Keyboard shortcuts": "键盘快捷键",
  "Owner calendar settings": "所有者日历设置",
  "Sign out": "退出登录",
  "Lock calendar": "锁定日历",
  "View details": "查看详情",
  "The owner has not enabled detailed viewing.": "所有者尚未开启详情访问。",
  "The calendar is unavailable.": "日历暂时无法使用。",
  "Try again": "重试",
  "Opening calendar…": "正在打开日历…",
  "You’re previewing public availability.": "正在预览公开的忙闲状态。",
  "Return to owner view": "返回所有者视图",
  "Calendar overview": "日历概览",
  "A shared view of my time": "查看我的日程安排",
  "A closer look at the calendar": "查看完整日程详情",
  "Previous period": "上一时段",
  "Next period": "下一时段",
  "Jump to date": "跳转到日期",
  "{view} calendar": "{view}日历",
  "Calendar view": "日历视图",
  "More calendar views": "更多日历视图",
  More: "更多",
  "Calendar zoom": "日历缩放",
  "Zoom out calendar": "缩小日历",
  "Zoom out (-)": "缩小（-）",
  "Reset calendar zoom ({zoom}%)": "重置日历缩放（{zoom}%）",
  "Reset zoom (0)": "重置缩放（0）",
  "Zoom in calendar": "放大日历",
  "Zoom in (+)": "放大（+）",
  Options: "选项",
  "Calendar options": "日历选项",
  "Display preferences": "显示偏好",
  "Print calendar": "打印日历",
  "Busy times": "忙碌时段",
  "Events & availability": "日程与忙闲状态",
  "Event details are private": "日程详情不公开",
  "Reload calendar": "重新加载日历",
  "Search events": "搜索日程",
  "Search names, places, or people": "搜索名称、地点或人员",
  "Filter events": "筛选日程",
  "All events": "全部日程",
  "Detailed events are unavailable. Showing public availability.":
    "日程详情暂不可用，正在显示公开的忙闲状态。",
  "Updates are delayed. Showing the last successful calendar snapshot.":
    "更新延迟，正在显示上次成功同步的日历。",
  "Swipe sideways for more days. Pinch to stretch events.":
    "左右滑动查看其他日期，双指缩放以展开日程。",
  "Scrollable week calendar": "可横向滚动的周日历",
  "Loading calendar…": "正在加载日历…",
  "The calendar is taking shape.": "日历正在准备中。",
  "Calendar data is unavailable.": "日历数据暂不可用。",
  "No matching events.": "没有匹配的日程。",
  "A little room in the schedule.": "这段时间暂无日程。",
  "The owner hasn’t connected this calendar source yet.":
    "所有者尚未连接此日历源。",
  "The source has not completed a successful sync.": "此日历源尚未成功同步。",
  "Try a different search or filter.": "请尝试其他搜索词或筛选条件。",
  "There are no events in this date range.": "此日期范围内没有日程。",
  "Waiting for the calendar.": "正在等待日历。",
  "A source hasn’t been connected yet.": "尚未连接日历源。",
  "Availability will appear after a successful sync.":
    "成功同步后将显示忙闲状态。",
  "Connect a calendar": "连接日历",
  "Owner sign-in": "所有者登录",
  "No events match this search or filter.": "没有符合搜索或筛选条件的日程。",
  "No events in this date range.": "此日期范围内没有日程。",
  "Clear filters": "清除筛选",
  "Updated {time}": "更新于 {time}",
  "Waiting for the first calendar sync": "等待首次日历同步",
  "Updates delayed": "更新延迟",
  "Read-only calendar": "只读日历",
  "Manage calendar": "管理日历",
  "Go to date": "前往日期",
  "Pinch the calendar to stretch events, or use the zoom buttons below.":
    "双指缩放日历以展开日程，也可使用下方的缩放按钮。",
  "Gestures & keyboard shortcuts": "手势与键盘快捷键",
  "Make yourself at home": "日历使用指南",
  "A few shortcuts for finding your way around.": "使用这些快捷键浏览日历。",
  "Go to today": "跳转到今天",
  "Previous / next period": "上一 / 下一时段",
  "Month / week / day": "月 / 周 / 日",
  "Agenda / year": "日程 / 年",
  "Search detailed events": "搜索日程详情",
  "Close event details": "关闭日程详情",
  "Open this guide": "打开使用指南",
  "Zoom calendar in / out": "放大 / 缩小日历",
  "Reset calendar zoom": "重置日历缩放",
  "Pinch over the calendar, or hold Ctrl/Cmd while scrolling, to zoom.":
    "在日历上双指缩放，或按住 Ctrl/Cmd 并滚动进行缩放。",
  "Events are managed in the original calendars. This website is a shared, read-only view.":
    "请在原始日历中管理日程。此网站提供共享的只读视图。",
  "Your calendar view": "日历显示设置",
  "These display preferences stay in this browser.":
    "这些显示偏好仅保存在此浏览器中。",
  "Display time zone": "显示时区",
  "Calendar time ({zone})": "日历时区（{zone}）",
  "Your local time ({zone})": "本地时区（{zone}）",
  "Week starts on": "每周起始日",
  Sunday: "星期日",
  Monday: "星期一",
  Tuesday: "星期二",
  Wednesday: "星期三",
  Thursday: "星期四",
  Friday: "星期五",
  Saturday: "星期六",
  "Use 12-hour time": "使用 12 小时制",
  "Show weekends": "显示周末",
  "Reset display preferences": "重置显示偏好",
  "Switch to Chinese": "切换为中文",
  "Switch to English": "切换为英文",
  "Close dialog": "关闭对话框",
  "A closer look": "查看日程详情",
  "Sign in to manage calendar sources, access, and preferences.":
    "登录以管理日历源、访问权限和偏好设置。",
  "Enter the shared password to see event names, places, and details. Private events stay private.":
    "输入共享密码以查看日程名称、地点和详情。私人日程仍不公开。",
  "Owner password": "所有者密码",
  "Calendar password": "日历密码",
  "Hide password": "隐藏密码",
  "Show password": "显示密码",
  "Keep me signed in": "保持登录",
  "Opening…": "正在打开…",
  "Sign in": "登录",
  "Read-only access. Remember this browser for 30 days.":
    "只读访问。此浏览器将保持登录 30 天。",
  "Read-only access. This session lasts up to 12 hours.":
    "只读访问。此次会话最长持续 12 小时。",
  "Event details": "日程详情",
  "Copy is unavailable in this browser. Select the event text to copy it.":
    "此浏览器无法直接复制。请选择日程文字进行复制。",
  "Time reserved. Other event information is private.":
    "此时段已被占用，其他日程信息不公开。",
  "View calendar details": "查看日历详情",
  "Private event. Visible only to the owner.": "私人日程，仅所有者可见。",
  Organizer: "组织者",
  Attendees: "参与者",
  "Open event link": "打开日程链接",
  "Copied event": "已复制日程",
  "Copy event summary": "复制日程摘要",
  "Calendar settings": "日历设置",
  "Settings sections": "设置分类",
  "Calendar sources": "日历源",
  Preferences: "偏好设置",
  "Access & security": "访问与安全",
  "Loading settings…": "正在加载设置…",
  "Two sources. One shared calendar.": "两个日历源，一个共享日历。",
  "The website switches sources when a visitor opens details.":
    "访客解锁详情时，网站会切换日历源。",
  "Public availability": "公开忙闲状态",
  "Detailed calendar": "详细日历",
  Connected: "已连接",
  "Not configured": "未配置",
  "Your busy-only ICS subscription. Visitors receive anonymous busy intervals, even if this source includes extra information.":
    "仅显示忙闲状态的 ICS 订阅。即使日历源包含更多信息，访客也只能看到匿名的忙碌时段。",
  "Your full ICS subscription. Details are available after the website password; upstream private events remain hidden from visitors.":
    "完整的 ICS 订阅。输入网站密码后可查看详情；原始日历中的私人日程仍对访客隐藏。",
  "ICS subscription URL": "ICS 订阅链接",
  "HTTPS, HTTP, and webcal links are supported. URLs are stored encrypted.":
    "支持 HTTPS、HTTP 和 webcal 链接。链接将加密存储。",
  "Upstream HTTP Basic authentication": "日历源 HTTP Basic 身份验证",
  Optional: "可选",
  "Upstream username": "日历源用户名",
  "Upstream password": "日历源密码",
  "Saved; leave blank to keep": "已保存，留空以保留",
  "Optional password": "密码（可选）",
  "Saving…": "正在保存…",
  "Save source": "保存日历源",
  "Testing…": "正在测试…",
  "Test connection": "测试连接",
  "Refresh source": "刷新日历源",
  "Remove source": "移除日历源",
  "Refresh {kind} source": "刷新{kind}日历源",
  "Remove {kind} source": "移除{kind}日历源",
  "busy-only": "忙闲",
  detailed: "详细",
  "Remove the {kind} source and its cached events?":
    "移除{kind}日历源及其缓存日程？",
  "No successful sync yet": "尚未成功同步",
  "Last synced {time}": "上次同步于 {time}",
  "{count} calendar records": "{count} 条日历记录",
  "{message} {count} calendar records.": "{message} 共 {count} 条日历记录。",
  "The source returned a valid calendar.": "此日历源返回了有效的日历。",
  "Source removed.": "已移除日历源。",
  "Source refreshed.": "已刷新日历源。",
  "Source saved and synchronized.": "日历源已保存并同步。",
  "Preview public view": "预览公开视图",
  "Calendar title": "日历标题",
  "Calendar time zone": "日历时区",
  "Used for floating event times and default display. Visitors can choose their own zone.":
    "用于未指定时区的日程和默认显示。访客可选择自己的时区。",
  "Refresh interval (minutes)": "刷新间隔（分钟）",
  "Working hours start": "工作时间开始",
  "Working hours end": "工作时间结束",
  "Save preferences": "保存偏好设置",
  "Calendar settings saved.": "日历设置已保存。",
  "Visitor access": "访客访问",
  Enabled: "已开启",
  Disabled: "已关闭",
  "Anyone can see busy times. Share this password with people who may see details. Changing it ends existing viewer sessions.":
    "任何人都能查看忙碌时段。请将此密码分享给有权查看详情的人。修改密码将结束现有访客会话。",
  "New shared calendar password": "新的日历共享密码",
  "No minimum length. Separate from upstream feed credentials.":
    "无最短长度要求。此密码独立于日历源的登录凭据。",
  "Set viewer password": "设置访客密码",
  "Disable detailed viewing": "关闭详情访问",
  "Disable detailed viewing and revoke all visitor sessions?":
    "关闭详情访问并撤销所有访客会话？",
  "Detailed viewing disabled.": "已关闭详情访问。",
  "Changing your password signs out all owner sessions, including this one.":
    "修改密码将退出所有所有者会话，包括当前会话。",
  "Current owner password": "当前所有者密码",
  "New owner password": "新的所有者密码",
  "Change owner password": "修改所有者密码",
  "Viewer password changed. Previous viewer sessions have been revoked.":
    "访客密码已修改，之前的访客会话已撤销。",
  "Detailed viewing disabled. Viewer sessions have been revoked.":
    "详情访问已关闭，访客会话已撤销。",
  "The request could not be completed.": "请求未能完成。",
  "The request could not be completed. Please try again.":
    "请求未能完成，请重试。",
  "Too many attempts. Please wait before trying again.":
    "尝试次数过多，请稍后再试。",
  "Check the form fields.": "请检查表单内容。",
  "Incorrect password.": "密码不正确。",
  "The password is incorrect.": "密码不正确。",
  "Your current owner password is incorrect.": "当前所有者密码不正确。",
  "Owner password changed. Sign in again.": "所有者密码已修改，请重新登录。",
  "Refresh the page before trying again.": "请刷新页面后重试。",
  "Enter a visitor password.": "请输入访客密码。",
  "Sign in to continue.": "请先登录。",
  "Owner access is required.": "需要所有者权限。",
  "Owner sign-in is required.": "请先以所有者身份登录。",
  "The request could not be accepted. Check the input and try again.":
    "请求未被接受，请检查输入内容后重试。",
  "The source could not be reached.": "无法连接日历源。",
  "The source could not be fetched.": "无法获取日历源。",
  "The source is not a valid ICS calendar.": "此日历源不是有效的 ICS 日历。",
  "Use an HTTPS, HTTP, or webcal calendar URL.":
    "请使用 HTTPS、HTTP 或 webcal 日历链接。",
  "Enter the upstream password for this username.":
    "请输入此日历源用户名对应的密码。",
  "HTTP Basic credentials require an HTTPS source.":
    "HTTP Basic 登录凭据需要使用 HTTPS 日历源。",
  "Failed to fetch": "网络请求失败。",
  "The calendar could not open.": "无法打开日历。",
  "Reload the page to try again.": "请重新加载页面后重试。",
};

export function translate(
  language: Language,
  message: string,
  values?: Values,
) {
  const template =
    language === "zh-CN" && Object.hasOwn(chinese, message)
      ? chinese[message]
      : message;
  return template.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    String(values?.[key] ?? placeholder),
  );
}

function readLanguage(): Language {
  try {
    return localStorage.getItem("calendar-language") === "zh-CN"
      ? "zh-CN"
      : "en";
  } catch {
    return "en";
  }
}

const I18nContext = createContext<{
  language: Language;
  locale: string;
  t: (message: string, values?: Values) => string;
  toggleLanguage: () => void;
} | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(readLanguage);
  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem("calendar-language", language);
    } catch {
      /* Language switching still works without browser storage. */
    }
  }, [language]);
  const t = useCallback(
    (message: string, values?: Values) => translate(language, message, values),
    [language],
  );
  const value = useMemo(
    () => ({
      language,
      locale: language,
      t,
      toggleLanguage: () =>
        setLanguage((current) => (current === "en" ? "zh-CN" : "en")),
    }),
    [language, t],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n requires I18nProvider");
  return value;
}
