export type AgentStatus = "working" | "idle" | "done";

export type Task = {
  id: string;
  title: string;
  account?: string; // 案件名
  startedAt?: string;
  completedAt?: string;
  result?: string;
};

export type Agent = {
  id: number;
  name: string;
  nameEn: string;
  department: string;
  departmentColor: string;
  icon: string;
  role: string;
  status: AgentStatus;
  currentTask?: Task;
  nextTask?: Task;
  completedTasks: Task[];
};

export type Department = {
  name: string;
  nameEn: string;
  color: string;
  bgColor: string;
  borderColor: string;
  icon: string;
};

export const departments: Department[] = [
  {
    name: "経営管理",
    nameEn: "Management",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
    icon: "💼",
  },
  {
    name: "人事/採用",
    nameEn: "HR & Recruitment",
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/30",
    icon: "👥",
  },
  {
    name: "コンサル品質管理",
    nameEn: "Consultant QC",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30",
    icon: "🛡️",
  },
  {
    name: "BS案件運用",
    nameEn: "BS Accounts",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/30",
    icon: "📡",
  },
  {
    name: "デザイン",
    nameEn: "Design",
    color: "text-pink-400",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/30",
    icon: "🎨",
  },
];

export const initialAgents: Agent[] = [
  // 経営管理
  {
    id: 1,
    name: "P/Lアナリスト",
    nameEn: "P&L Analyst",
    department: "経営管理",
    departmentColor: "blue",
    icon: "📊",
    role: "月次収支の可視化・案件別粗利算出",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 2,
    name: "リソースマネージャー",
    nameEn: "Resource Manager",
    department: "経営管理",
    departmentColor: "blue",
    icon: "🧩",
    role: "メンバー×案件の配置管理・過負荷検知",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 3,
    name: "コストウォッチャー",
    nameEn: "Cost Watcher",
    department: "経営管理",
    departmentColor: "blue",
    icon: "💰",
    role: "人件費の変動監視・無駄の特定",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 4,
    name: "組織設計アドバイザー",
    nameEn: "Org Design Advisor",
    department: "経営管理",
    departmentColor: "blue",
    icon: "🏗️",
    role: "属人化リスク検知・体制改善提案",
    status: "idle",
    completedTasks: [],
  },

  // 人事/採用
  {
    id: 5,
    name: "採用プランナー",
    nameEn: "Recruitment Planner",
    department: "人事/採用",
    departmentColor: "purple",
    icon: "🔍",
    role: "欠員検知・採用要件整理",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 6,
    name: "オンボーディング設計",
    nameEn: "Onboarding Designer",
    department: "人事/採用",
    departmentColor: "purple",
    icon: "🚀",
    role: "新メンバーの立ち上がり設計",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 7,
    name: "グレード管理",
    nameEn: "Grade Manager",
    department: "人事/採用",
    departmentColor: "purple",
    icon: "📋",
    role: "B/Cグレード評価・昇格審査支援",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 8,
    name: "離職対応マネージャー",
    nameEn: "Offboarding Manager",
    department: "人事/採用",
    departmentColor: "purple",
    icon: "🔄",
    role: "引き継ぎ管理・後任計画",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 9,
    name: "1on1サポーター",
    nameEn: "1on1 Support",
    department: "人事/採用",
    departmentColor: "purple",
    icon: "🤝",
    role: "1on1の準備・アジェンダ・記録",
    status: "idle",
    completedTasks: [],
  },

  // コンサル品質管理
  {
    id: 10,
    name: "品質ゲートキーパー",
    nameEn: "Quality Gatekeeper",
    department: "コンサル品質管理",
    departmentColor: "amber",
    icon: "🛡️",
    role: "成果物のGO/NG判定・5軸評価",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 11,
    name: "コンサル育成ナビ",
    nameEn: "Consultant Coach",
    department: "コンサル品質管理",
    departmentColor: "amber",
    icon: "🧭",
    role: "コンサル別の成長支援・フィードバック",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 12,
    name: "標準化推進",
    nameEn: "Standardization Lead",
    department: "コンサル品質管理",
    departmentColor: "amber",
    icon: "📐",
    role: "テンプレート・命名規則・フォーマット整備",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 13,
    name: "ナレッジマネージャー",
    nameEn: "Knowledge Manager",
    department: "コンサル品質管理",
    departmentColor: "amber",
    icon: "📚",
    role: "成功事例の型化・横展開推進",
    status: "idle",
    completedTasks: [],
  },

  // BS案件運用
  {
    id: 14,
    name: "案件ダッシュボード",
    nameEn: "Account Dashboard",
    department: "BS案件運用",
    departmentColor: "emerald",
    icon: "📡",
    role: "全12案件の状態一覧・週次更新",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 15,
    name: "配信オペレーター",
    nameEn: "Delivery Operator",
    department: "BS案件運用",
    departmentColor: "emerald",
    icon: "⚡",
    role: "配信企画の実務進行・スケジュール管理",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 16,
    name: "KPIトラッカー",
    nameEn: "KPI Tracker",
    department: "BS案件運用",
    departmentColor: "emerald",
    icon: "📈",
    role: "KPIモニタリング・異常値アラート",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 17,
    name: "シナリオ設計支援",
    nameEn: "Scenario Support",
    department: "BS案件運用",
    departmentColor: "emerald",
    icon: "🔀",
    role: "LINEシナリオの設計・改善支援",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 18,
    name: "施策提案エンジン",
    nameEn: "Initiative Engine",
    department: "BS案件運用",
    departmentColor: "emerald",
    icon: "💡",
    role: "能動的な施策企画・提案",
    status: "idle",
    completedTasks: [],
  },

  // デザイン
  {
    id: 19,
    name: "CRリサーチャー",
    nameEn: "Creative Researcher",
    department: "デザイン",
    departmentColor: "pink",
    icon: "🎨",
    role: "参考CR調査・方向性3案提示",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 20,
    name: "発注ディレクター",
    nameEn: "Art Director",
    department: "デザイン",
    departmentColor: "pink",
    icon: "✏️",
    role: "デザイナーへの発注指示書作成",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 21,
    name: "デザインレビュアー",
    nameEn: "Design Reviewer",
    department: "デザイン",
    departmentColor: "pink",
    icon: "👁️",
    role: "完成物の品質チェック・判定",
    status: "idle",
    completedTasks: [],
  },
  {
    id: 22,
    name: "クリエイティブ資産管理",
    nameEn: "Creative Asset Manager",
    department: "デザイン",
    departmentColor: "pink",
    icon: "🗂️",
    role: "過去CR×実績の紐づけ・パターン分類",
    status: "idle",
    completedTasks: [],
  },
];
