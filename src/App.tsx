import { useState } from 'react';
import { 
  Presentation, Keyboard, Cpu, Smartphone, 
  ArrowRight, AlertTriangle, CheckCircle, Search,
  FileText, Eye, Zap,
  Lightbulb, ChevronRight, Monitor, LayoutDashboard, 
  List, Settings, Users, Shield, FileKey, Activity, LogOut
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type DesignHighlightProps = {
  title: string;
  points: string[];
  colorClass: string;
  bgColorClass: string;
  borderColorClass: string;
};

const HongmeiSystemDemo = () => {
  // 视图状态：false 为前端原型演示，true 为后台管理系统
  const [isAdminView, setIsAdminView] = useState(false);
  
  // 前端原型 Tab
  const [activeTab, setActiveTab] = useState(0);
  // 后台管理 Tab
  const [adminTab, setAdminTab] = useState('dashboard');

  const tabs = [
    { id: 0, name: '需求与背景 (PPT)', icon: Presentation },
    { id: 1, name: '一阶段：半自动工作台', icon: Keyboard },
    { id: 2, name: '二阶段：AI 智能审单', icon: Cpu },
    { id: 3, name: '终局：C端自助小程序', icon: Smartphone },
  ];

  // --- 前端原型页面组件 (保持原有逻辑) ---
  const renderPPT = () => (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50 px-4 py-3 sm:px-6 sm:py-4 xl:px-8 xl:py-5">
      <div className="mb-3 shrink-0 text-center xl:mb-5">
        <h1 className="mb-2 text-3xl font-bold leading-tight text-slate-800 xl:mb-3 xl:text-4xl">红梅镜片：下沉市场订单数字化转型</h1>
        <h2 className="text-base text-slate-600 xl:text-xl">从“人工翻译官”到“智能制造引擎”</h2>
      </div>
      
      <div className="mx-auto flex w-full max-w-7xl flex-1 min-h-0 flex-col items-stretch justify-center gap-3 lg:flex-row xl:gap-5">
        {/* 左侧：痛点 */}
        <div className="flex flex-1 flex-col gap-3 xl:gap-4">
          <div className="mb-1 flex items-center justify-center">
            <AlertTriangle className="mr-2 h-6 w-6 text-red-500 xl:mr-3 xl:h-8 xl:w-8" />
            <h3 className="text-xl font-bold text-slate-800 xl:text-2xl">当前痛点 (输入端)</h3>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-center shadow-sm transition hover:shadow-md xl:px-4 xl:py-3">
            <h4 className="mb-1 text-base font-bold text-red-700 xl:text-lg">数据极度非标</h4>
            <p className="text-xs text-red-600 xl:text-sm">手写单、热敏纸、微信语音，介质混乱</p>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-center shadow-sm transition hover:shadow-md xl:px-4 xl:py-3">
            <h4 className="mb-1 text-base font-bold text-red-700 xl:text-lg">格式千奇百怪</h4>
            <p className="text-xs text-red-600 xl:text-sm">不同门店参数代号不一致，缺乏统一标准</p>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-center shadow-sm transition hover:shadow-md xl:px-4 xl:py-3">
            <h4 className="mb-1 text-base font-bold text-red-700 xl:text-lg">纯人工审单/计算</h4>
            <div className="flex flex-col gap-1 text-xs text-red-600 xl:text-sm">
              <span>易出错 (正负号/轴位)</span>
              <span>定制片报废成本高</span>
              <span>效率低下，产能受限</span>
            </div>
          </div>
        </div>

        {/* 转化枢纽 */}
        <div className="flex shrink-0 flex-col items-center justify-center px-1 lg:px-2 xl:px-4">
          <div className="flex cursor-default flex-col items-center gap-2 rounded-full bg-slate-800 px-4 py-4 text-sm font-bold text-white shadow-xl transition-transform hover:scale-105 xl:gap-3 xl:px-6 xl:py-5 xl:text-base">
            <span className="tracking-widest">系统赋能</span>
            <ArrowRight className="h-6 w-6 text-blue-400 xl:h-8 xl:w-8" />
            <span className="tracking-widest">数据转化</span>
          </div>
        </div>

        {/* 右侧：目标 */}
        <div className="flex flex-1 flex-col gap-3 xl:gap-4">
          <div className="mb-1 flex items-center justify-center">
            <CheckCircle className="mr-2 h-6 w-6 text-blue-500 xl:mr-3 xl:h-8 xl:w-8" />
            <h3 className="text-xl font-bold text-slate-800 xl:text-2xl">系统目标 (输出端)</h3>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-blue-200 bg-blue-50 px-3 py-2.5 text-center shadow-sm transition hover:shadow-md xl:px-4 xl:py-3">
            <h4 className="mb-1 text-base font-bold text-blue-700 xl:text-lg">极度标准化</h4>
            <p className="text-xs text-blue-600 xl:text-sm">清洗非标数据，直接对接 MES 生产线</p>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-blue-200 bg-blue-50 px-3 py-2.5 text-center shadow-sm transition hover:shadow-md xl:px-4 xl:py-3">
            <h4 className="mb-1 text-base font-bold text-blue-700 xl:text-lg">零错误率</h4>
            <p className="text-xs text-blue-600 xl:text-sm">引入规则引擎防呆防错，降低定制片报废率</p>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-blue-200 bg-blue-50 px-3 py-2.5 text-center shadow-sm transition hover:shadow-md xl:px-4 xl:py-3">
            <h4 className="mb-1 text-base font-bold text-blue-700 xl:text-lg">降本增效</h4>
            <p className="text-xs text-blue-600 xl:text-sm">释放客服产能，提升工厂整体订单吞吐量</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-3 w-full max-w-6xl shrink-0 rounded-2xl border border-slate-100 bg-white px-3 py-3 shadow-lg xl:mt-5 xl:px-4 xl:py-4">
        <h4 className="mb-2 text-center text-xs font-bold uppercase tracking-widest text-slate-400 xl:mb-3 xl:text-sm">系统演进路线图</h4>
        <div className="flex flex-col items-stretch justify-between gap-3 lg:flex-row lg:gap-0">
          <div className="relative flex-1 rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-3 text-center xl:px-4 xl:py-3">
            <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-slate-200 text-slate-600 text-xs px-2 py-1 rounded-full font-bold">Phase 1</span>
            <h5 className="font-bold text-slate-700">一阶段：半自动化</h5>
            <p className="text-xs text-slate-500 mt-1">标准化录入 + 规则引擎转化</p>
          </div>
          <ChevronRight className="mx-auto h-6 w-6 shrink-0 rotate-90 text-slate-300 lg:mx-4 lg:h-8 lg:w-8 lg:rotate-0" />
          <div className="relative flex-1 rounded-xl border-2 border-purple-200 bg-purple-50 px-3 py-3 text-center xl:px-4 xl:py-3">
            <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-200 text-purple-700 text-xs px-2 py-1 rounded-full font-bold">Phase 2</span>
            <h5 className="font-bold text-purple-700">二阶段：全自动化</h5>
            <p className="text-xs text-purple-600 mt-1">OCR + AI 介入 + 人机协同复核</p>
          </div>
          <ChevronRight className="mx-auto h-6 w-6 shrink-0 rotate-90 text-slate-300 lg:mx-4 lg:h-8 lg:w-8 lg:rotate-0" />
          <div className="relative flex-1 rounded-xl border-2 border-blue-200 bg-blue-50 px-3 py-3 text-center xl:px-4 xl:py-3">
            <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-200 text-blue-700 text-xs px-2 py-1 rounded-full font-bold">Phase 3</span>
            <h5 className="font-bold text-blue-700">运营策略小程序</h5>
            <p className="text-xs text-blue-600 mt-1">利益驱动，倒逼门店前端标准化</p>
          </div>
        </div>
      </div>
    </div>
  );

  const DesignHighlight = ({
    title,
    points,
    colorClass,
    bgColorClass,
    borderColorClass,
  }: DesignHighlightProps) => (
    <div className={`${bgColorClass} ${borderColorClass} mb-3 flex shrink-0 items-start rounded-r-lg border-l-4 p-3 shadow-sm xl:mb-4 xl:p-4`}>
      <Lightbulb className={`${colorClass} mr-2 mt-0.5 h-5 w-5 shrink-0 xl:mr-3 xl:h-6 xl:w-6`} />
      <div>
        <h4 className={`mb-1 text-sm font-bold xl:text-base ${colorClass}`}>{title}</h4>
        <ul className={`space-y-1 text-xs opacity-90 xl:text-sm ${colorClass}`}>
          {points.map((point, idx) => (
            <li key={idx}>• {point}</li>
          ))}
        </ul>
      </div>
    </div>
  );

  const renderPhase1 = () => (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-slate-100 px-4 py-4 sm:px-6 sm:py-5 xl:px-6 xl:py-6">
      <DesignHighlight 
        title="模块设计要点 (一阶段：半自动化)"
        points={[
          "左图右表分屏设计：左侧查看非标凭证，右侧进行标准化录入。",
          "个性化字典映射：选择客户后自动加载其专属规则引擎（如 a 自动转化为 A'）。",
          "实时防呆校验：拦截不合理的视光参数，确认后自动生成工厂标准 JSON 数据。"
        ]}
        colorClass="text-blue-800" bgColorClass="bg-blue-50" borderColorClass="border-blue-500"
      />
      <div className="flex min-h-0 flex-1 flex-col gap-4 xl:flex-row xl:gap-6">
        <div className="flex w-full min-h-0 flex-col rounded-xl bg-white p-3 shadow-sm xl:w-1/2 xl:p-4">
          <div className="mb-3 flex items-center justify-between border-b pb-2 xl:mb-4">
            <h3 className="flex items-center text-sm font-bold text-slate-700 xl:text-base"><FileText className="mr-2 h-5 w-5"/> 原始凭证 (客户A)</h3>
          </div>
          <div className="flex-1 bg-slate-200 rounded-lg flex items-center justify-center relative overflow-hidden border-2 border-dashed border-slate-300">
            <div className="w-[82%] rotate-[-2deg] rounded bg-yellow-50 p-4 shadow-md xl:w-3/4 xl:p-6">
              <p className="mb-2 border-b border-slate-300 pb-1 font-serif text-base xl:text-lg">张三 男 25岁</p>
              <p className="font-serif text-lg xl:text-xl">R: -300 / -100 x 175</p>
              <p className="font-serif text-lg xl:text-xl">L: -250 / -050 x 10</p>
              <p className="mt-2 font-serif text-base xl:text-lg">PD: 64</p>
            </div>
          </div>
        </div>
        <div className="flex w-full min-h-0 flex-col rounded-xl bg-white p-3 shadow-sm xl:w-1/2 xl:p-4">
          <div className="mb-3 flex flex-col gap-2 border-b pb-2 sm:flex-row sm:items-center sm:justify-between xl:mb-4">
            <h3 className="flex items-center text-sm font-bold text-blue-600 xl:text-base"><Zap className="mr-2 h-5 w-5"/> 标准化录入台</h3>
            <span className="rounded bg-blue-100 px-2 py-1 text-[11px] text-blue-700 xl:text-xs">规则引擎已加载: 客户A</span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-4">
            <div className="overflow-x-auto">
              <div className="min-w-[520px] space-y-3">
                <div className="grid grid-cols-5 gap-2 text-center text-xs font-bold text-slate-500 xl:text-sm">
                  <div>眼别</div><div>球镜 (Sph)</div><div>柱镜 (Cyl)</div><div>轴位 (Axis)</div><div>瞳距 (PD)</div>
                </div>
                <div className="grid grid-cols-5 items-center gap-2">
                  <div className="text-center text-sm font-bold text-slate-700">右眼 (OD)</div>
                  <input type="text" defaultValue="-3.00" className="rounded border p-2 text-center text-sm" />
                  <input type="text" defaultValue="-1.00" className="rounded border p-2 text-center text-sm" />
                  <input type="text" defaultValue="175" className="rounded border p-2 text-center text-sm" />
                  <input type="text" defaultValue="32" className="rounded border p-2 text-center text-sm" />
                </div>
                <div className="grid grid-cols-5 items-center gap-2">
                  <div className="text-center text-sm font-bold text-slate-700">左眼 (OS)</div>
                  <input type="text" defaultValue="-2.50" className="rounded border p-2 text-center text-sm" />
                  <input type="text" defaultValue="-0.50" className="rounded border p-2 text-center text-sm" />
                  <input type="text" defaultValue="10" className="rounded border p-2 text-center text-sm" />
                  <input type="text" defaultValue="32" className="rounded border p-2 text-center text-sm" />
                </div>
              </div>
            </div>
            <button className="mt-auto w-full shrink-0 rounded-lg bg-blue-600 py-3 text-sm font-bold text-white transition hover:bg-blue-700 xl:text-base">
              确认并生成生产单
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPhase2 = () => (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-slate-100 px-4 py-4 sm:px-6 sm:py-5 xl:px-6 xl:py-6">
      <DesignHighlight 
        title="模块设计要点 (二阶段：AI 介入自动)"
        points={[
          "多模态数据解析：接入惟爱眼视光大模型，秒级解析图片/文档中的验配参数。",
          "置信度高亮预警：高置信度字段标绿，低置信度字段标黄，强制人工介入。",
          "Human-in-the-loop (人机协同)：AI 负责 90% 繁琐提取，人工负责 10% 关键复核。"
        ]}
        colorClass="text-purple-800" bgColorClass="bg-purple-50" borderColorClass="border-purple-500"
      />
      <div className="flex min-h-0 flex-1 flex-col gap-4 xl:flex-row xl:gap-6">
        <div className="relative flex w-full min-h-0 flex-col rounded-xl bg-white p-3 shadow-sm xl:w-1/2 xl:p-4">
          <div className="mb-3 flex items-center justify-between border-b pb-2 xl:mb-4">
            <h3 className="flex items-center text-sm font-bold text-slate-700 xl:text-base"><Eye className="mr-2 h-5 w-5"/> 智能视觉解析</h3>
          </div>
          <div className="flex-1 bg-slate-800 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="relative w-[82%] rounded bg-white p-4 shadow-md xl:w-3/4 xl:p-6">
              <div className="absolute top-12 left-4 right-4 h-8 border-2 border-green-400 bg-green-400/20 rounded"></div>
              <div className="absolute top-20 left-4 right-4 h-8 border-2 border-yellow-400 bg-yellow-400/20 rounded"></div>
              <p className="mb-2 border-b border-slate-300 pb-1 font-serif text-base xl:text-lg">李四 女 30岁</p>
              <p className="font-serif text-lg xl:text-xl">R: -4.00DS / -1.25DC x 180</p>
              <p className="font-serif text-lg xl:text-xl">L: -3.75DS / -0.75DC x 17</p>
              <p className="mt-2 font-serif text-base xl:text-lg">PD: 62</p>
            </div>
          </div>
        </div>
        <div className="flex w-full min-h-0 flex-col rounded-xl bg-white p-3 shadow-sm xl:w-1/2 xl:p-4">
          <div className="mb-3 flex items-center justify-between border-b pb-2 xl:mb-4">
            <h3 className="flex items-center text-sm font-bold text-purple-600 xl:text-base"><Cpu className="mr-2 h-5 w-5"/> AI 智能填单 (人机协同)</h3>
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-4">
            <div className="overflow-x-auto">
              <div className="min-w-[540px] space-y-3">
                <div className="grid grid-cols-5 gap-2 text-center text-xs font-bold text-slate-500 xl:text-sm">
                  <div>眼别</div><div>球镜 (Sph)</div><div>柱镜 (Cyl)</div><div>轴位 (Axis)</div><div>瞳距 (PD)</div>
                </div>
                <div className="grid grid-cols-5 items-center gap-2">
                  <div className="text-center text-sm font-bold text-slate-700">右眼 (OD)</div>
                  <input type="text" readOnly value="-4.00" className="rounded border-2 border-green-400 bg-green-50 p-2 text-center text-sm font-bold text-green-700" />
                  <input type="text" readOnly value="-1.25" className="rounded border-2 border-green-400 bg-green-50 p-2 text-center text-sm font-bold text-green-700" />
                  <input type="text" readOnly value="180" className="rounded border-2 border-green-400 bg-green-50 p-2 text-center text-sm font-bold text-green-700" />
                  <input type="text" readOnly value="31" className="rounded border-2 border-green-400 bg-green-50 p-2 text-center text-sm font-bold text-green-700" />
                </div>
                <div className="grid grid-cols-5 items-center gap-2">
                  <div className="text-center text-sm font-bold text-slate-700">左眼 (OS)</div>
                  <input type="text" readOnly value="-3.75" className="rounded border-2 border-green-400 bg-green-50 p-2 text-center text-sm font-bold text-green-700" />
                  <input type="text" readOnly value="-0.75" className="rounded border-2 border-green-400 bg-green-50 p-2 text-center text-sm font-bold text-green-700" />
                  <div className="relative">
                    <input type="text" defaultValue="17" className="w-full rounded border-2 border-yellow-400 bg-yellow-50 p-2 text-center text-sm font-bold text-yellow-700 outline-none" />
                  </div>
                  <input type="text" readOnly value="31" className="rounded border-2 border-green-400 bg-green-50 p-2 text-center text-sm font-bold text-green-700" />
                </div>
              </div>
            </div>
            <div className="mt-auto flex shrink-0 gap-4 pt-2 xl:pt-4">
              <button className="flex w-full items-center justify-center rounded-lg bg-purple-600 py-3 text-sm font-bold text-white transition hover:bg-purple-700 xl:text-base">
                <CheckCircle className="mr-2 h-5 w-5" /> 人工复核无误，下发生产
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPhase3 = () => (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-slate-100 px-4 py-4 sm:px-6 sm:py-5 xl:px-6 xl:py-6">
      <DesignHighlight 
        title="模块设计要点 (C端小程序运营)"
        points={[
          "利益驱动标准化：通过“标准表单下单立减”等运营策略，倒逼门店老板改变习惯。",
          "自助与透明化：门店可全天候自助录入，并实时追踪车房加工、发货等订单状态。"
        ]}
        colorClass="text-teal-800" bgColorClass="bg-teal-50" borderColorClass="border-teal-500"
      />
      <div className="flex flex-1 min-h-0 items-center justify-center p-2 sm:p-4">
        <div className="relative flex h-full max-h-[650px] w-full max-w-[375px] min-h-0 shrink-0 flex-col overflow-hidden rounded-[3rem] border-[10px] border-slate-800 bg-white shadow-2xl xl:border-[12px]">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-10"></div>
          <div className="bg-teal-600 text-white pt-12 pb-4 px-4 flex justify-between items-center">
            <span className="font-bold text-lg">红梅镜片直供</span>
            <Search className="w-5 h-5" />
          </div>
          <div className="flex-1 bg-slate-50 overflow-y-auto p-4">
            <div className="bg-white rounded-xl p-4 shadow-sm mb-4 flex items-center justify-between border border-teal-100">
              <div>
                <h4 className="font-bold text-slate-800">标准参数自助下单</h4>
                <p className="text-xs text-slate-500 mt-1">使用标准表单，每单立减 2 元</p>
              </div>
              <button className="bg-teal-600 text-white px-4 py-2 rounded-full text-sm font-bold">去下单</button>
            </div>
            <h4 className="font-bold text-slate-700 mb-3">我的订单状态</h4>
            <div className="space-y-3">
              <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
                <div className="flex justify-between items-center border-b pb-2 mb-2">
                  <span className="text-xs text-slate-500">单号: HM260727092</span>
                  <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded">生产中 (车房)</span>
                </div>
                <div className="text-sm text-slate-700 mb-2">
                  <p>顾客：王五 (1.60 自由曲面单光)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // --- 后台管理系统组件 ---
  
  const chartData = [
    { name: '周一', orders: 120 },
    { name: '周二', orders: 150 },
    { name: '周三', orders: 180 },
    { name: '周四', orders: 140 },
    { name: '周五', orders: 210 },
    { name: '周六', orders: 250 },
    { name: '周日', orders: 290 },
  ];

  const renderAdminDashboard = () => (
    <div className="animate-in space-y-4 fade-in duration-300 lg:space-y-6">
      <h2 className="text-xl font-bold text-slate-800 lg:text-2xl">数据大盘 (Dashboard)</h2>
      {/* 核心指标卡片 */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-4">
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4 shadow-sm lg:p-5">
          <div>
            <p className="text-sm text-slate-500 mb-1">待审核订单</p>
            <p className="text-2xl font-bold text-yellow-600 lg:text-3xl">34</p>
          </div>
          <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center text-yellow-600"><AlertTriangle /></div>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4 shadow-sm lg:p-5">
          <div>
            <p className="text-sm text-slate-500 mb-1">待制作 (车房)</p>
            <p className="text-2xl font-bold text-blue-600 lg:text-3xl">128</p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600"><Settings /></div>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4 shadow-sm lg:p-5">
          <div>
            <p className="text-sm text-slate-500 mb-1">今日已制作</p>
            <p className="text-2xl font-bold text-green-600 lg:text-3xl">452</p>
          </div>
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600"><CheckCircle /></div>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4 shadow-sm lg:p-5">
          <div>
            <p className="text-sm text-slate-500 mb-1">对接门店总数</p>
            <p className="text-2xl font-bold text-purple-600 lg:text-3xl">1,024</p>
          </div>
          <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600"><Users /></div>
        </div>
      </div>

      {/* 图表区 */}
      <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm lg:p-6">
        <h3 className="mb-4 text-base font-bold text-slate-700 lg:text-lg">近7日订单趋势</h3>
        <div className="h-[240px] w-full lg:h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
              <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
              <Line type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderAdminLens = () => (
    <div className="animate-in flex h-full flex-col space-y-4 fade-in duration-300 lg:space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="text-xl font-bold text-slate-800 lg:text-2xl">镜片管理 (状态流转)</h2>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input type="text" placeholder="搜索单号/门店..." className="rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none focus:border-blue-500" />
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white">导出报表</button>
        </div>
      </div>
      
      <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
        <div className="flex-1 overflow-auto">
        <table className="w-full min-w-[860px] border-collapse text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-200">
              <th className="p-4 font-medium">订单编号</th>
              <th className="p-4 font-medium">来源门店</th>
              <th className="p-4 font-medium">镜片类型</th>
              <th className="p-4 font-medium">光度参数 (R / L)</th>
              <th className="p-4 font-medium">当前状态</th>
              <th className="p-4 font-medium">操作</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <tr className="border-b border-slate-100 hover:bg-slate-50">
              <td className="p-4 font-mono text-slate-700">HM-260727-001</td>
              <td className="p-4">光明眼镜 (朝阳店)</td>
              <td className="p-4">1.60 自由曲面单光</td>
              <td className="p-4 text-slate-500 text-xs">
                R: -3.00/-1.00x175<br/>L: -2.50/-0.50x10
              </td>
              <td className="p-4"><span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-bold">待审核 (AI预警)</span></td>
              <td className="p-4"><button className="text-blue-600 hover:underline">人工介入</button></td>
            </tr>
            <tr className="border-b border-slate-100 hover:bg-slate-50">
              <td className="p-4 font-mono text-slate-700">HM-260727-002</td>
              <td className="p-4">视界视光中心</td>
              <td className="p-4">1.67 防蓝光非球面</td>
              <td className="p-4 text-slate-500 text-xs">
                R: -5.00/-0.00x0<br/>L: -4.50/-0.75x180
              </td>
              <td className="p-4"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">车房制作中</span></td>
              <td className="p-4"><button className="text-slate-400 hover:text-slate-600">查看详情</button></td>
            </tr>
            <tr className="border-b border-slate-100 hover:bg-slate-50">
              <td className="p-4 font-mono text-slate-700">HM-260727-003</td>
              <td className="p-4">大光明眼镜 (县城店)</td>
              <td className="p-4">1.56 变色渐进片</td>
              <td className="p-4 text-slate-500 text-xs">
                R: +1.00 ADD +2.00<br/>L: +1.25 ADD +2.00
              </td>
              <td className="p-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">已发货</span></td>
              <td className="p-4"><button className="text-slate-400 hover:text-slate-600">物流追踪</button></td>
            </tr>
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );

  const renderAdminSystem = () => (
    <div className="animate-in space-y-4 fade-in duration-300 lg:space-y-6">
      <h2 className="text-xl font-bold text-slate-800 lg:text-2xl">系统管理</h2>
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2 xl:gap-6">
        <div className="flex cursor-pointer items-start rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md lg:p-6">
          <div className="mr-4 rounded-lg bg-blue-50 p-3"><Users className="h-6 w-6 text-blue-600" /></div>
          <div>
            <h3 className="font-bold text-slate-700 mb-1">用户管理</h3>
            <p className="text-sm text-slate-500">管理工厂客服、车房技师、管理员等账号，分配基础信息。</p>
          </div>
        </div>
        <div className="flex cursor-pointer items-start rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md lg:p-6">
          <div className="mr-4 rounded-lg bg-purple-50 p-3"><Shield className="h-6 w-6 text-purple-600" /></div>
          <div>
            <h3 className="font-bold text-slate-700 mb-1">角色管理</h3>
            <p className="text-sm text-slate-500">定义不同角色的职能范围，如“初审员”、“复核员”、“厂长”。</p>
          </div>
        </div>
        <div className="flex cursor-pointer items-start rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md lg:p-6">
          <div className="mr-4 rounded-lg bg-green-50 p-3"><FileKey className="h-6 w-6 text-green-600" /></div>
          <div>
            <h3 className="font-bold text-slate-700 mb-1">权限管理</h3>
            <p className="text-sm text-slate-500">细粒度的菜单与操作权限控制，确保数据安全与隔离。</p>
          </div>
        </div>
        <div className="flex cursor-pointer items-start rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md lg:p-6">
          <div className="mr-4 rounded-lg bg-slate-100 p-3"><Activity className="h-6 w-6 text-slate-600" /></div>
          <div>
            <h3 className="font-bold text-slate-700 mb-1">系统日志</h3>
            <p className="text-sm text-slate-500">记录所有订单修改、状态流转及登录行为，便于追溯问责。</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden border border-slate-200 bg-slate-50 font-sans">
      
      {/* 顶部全局导航 */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-2 sm:h-15 sm:px-4">
        {/* 左侧区域：根据视图状态显示不同内容 */}
        <div className="flex h-full min-w-0 flex-1">
          {!isAdminView ? (
            // 前端原型 Tabs
            <div className="flex h-full min-w-0 overflow-x-auto">
              <div className="flex h-full min-w-max space-x-1 pr-3">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex h-full items-center px-2 text-xs font-medium whitespace-nowrap border-b-2 transition-colors sm:px-3 sm:text-sm xl:px-4 ${
                        isActive ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <Icon className={`mr-1 h-4 w-4 sm:mr-2 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                      {tab.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            // 后台管理系统标识
            <div className="flex h-full items-center px-2 text-base font-bold text-slate-800 sm:px-4 lg:text-lg">
              <Monitor className="mr-2 h-5 w-5 text-blue-600" />
              红梅镜片后台管理系统
            </div>
          )}
        </div>

        {/* 右侧区域：版本号与后台入口 */}
        <div className="ml-3 flex shrink-0 items-center gap-2 sm:gap-4">
          <span className="hidden font-mono text-xs text-slate-400 lg:block">Hongmei Lens System v1.0</span>
          <button 
            onClick={() => setIsAdminView(!isAdminView)}
            className={`flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-bold transition-colors sm:px-3 sm:text-sm ${
              isAdminView ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
            }`}
            title={isAdminView ? "退出后台管理" : "进入后台管理系统"}
          >
            {isAdminView ? <LogOut className="w-4 h-4" /> : <Monitor className="w-4 h-4" />}
            {isAdminView ? "退出后台" : "进入后台"}
          </button>
        </div>
      </div>

      {/* 主内容区 */}
      <div className="relative flex flex-1 min-h-0 overflow-hidden">
        {!isAdminView ? (
          // 前端原型内容
          <div className="h-full w-full flex-1 overflow-y-auto">
            {activeTab === 0 && renderPPT()}
            {activeTab === 1 && renderPhase1()}
            {activeTab === 2 && renderPhase2()}
            {activeTab === 3 && renderPhase3()}
          </div>
        ) : (
          // 后台管理系统布局 (侧边栏 + 内容区)
          <div className="flex h-full w-full flex-1 min-h-0 flex-col lg:flex-row">
            {/* 侧边栏 */}
            <div className="flex w-full shrink-0 flex-col bg-slate-800 text-slate-300 lg:w-64">
              <div className="mb-2 p-4 text-xs font-bold uppercase tracking-wider text-slate-500">主菜单</div>
              <nav className="flex-1 overflow-x-auto px-2 pb-3 lg:overflow-visible">
                <div className="flex gap-2 lg:block lg:space-y-1">
                <button 
                  onClick={() => setAdminTab('dashboard')}
                  className={`flex shrink-0 items-center rounded-lg px-3 py-3 text-sm transition-colors lg:w-full ${adminTab === 'dashboard' ? 'bg-blue-600 font-bold text-white' : 'hover:bg-slate-700 hover:text-white'}`}
                >
                  <LayoutDashboard className="mr-3 h-5 w-5" /> Dashboard
                </button>
                <button 
                  onClick={() => setAdminTab('lens')}
                  className={`flex shrink-0 items-center rounded-lg px-3 py-3 text-sm transition-colors lg:w-full ${adminTab === 'lens' ? 'bg-blue-600 font-bold text-white' : 'hover:bg-slate-700 hover:text-white'}`}
                >
                  <List className="mr-3 h-5 w-5" /> 镜片管理
                </button>
                <button 
                  onClick={() => setAdminTab('system')}
                  className={`flex shrink-0 items-center rounded-lg px-3 py-3 text-sm transition-colors lg:w-full ${adminTab === 'system' ? 'bg-blue-600 font-bold text-white' : 'hover:bg-slate-700 hover:text-white'}`}
                >
                  <Settings className="mr-3 h-5 w-5" /> 系统管理
                </button>
                </div>
              </nav>
              <div className="hidden border-t border-slate-700 p-4 lg:block">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xs mr-3">Admin</div>
                  <div className="text-sm">
                    <p className="text-white font-bold">超级管理员</p>
                    <p className="text-xs text-slate-400">admin@hongmei.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 后台主内容区 */}
            <div className="min-w-0 flex-1 overflow-auto bg-slate-50 p-4 lg:p-6 xl:p-8">
              {adminTab === 'dashboard' && renderAdminDashboard()}
              {adminTab === 'lens' && renderAdminLens()}
              {adminTab === 'system' && renderAdminSystem()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HongmeiSystemDemo;
