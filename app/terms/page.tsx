import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "../legal-page";

export const metadata: Metadata = { title: "Terms of use", description: "AeroWisp terms of use." };
const toc = [
  { id: "en-accept", label: "Acceptance" },
  { id: "en-purpose", label: "Purpose and limits" },
  { id: "en-data", label: "Data and availability" },
  { id: "en-purchase", label: "Purchases" },
  { id: "en-content", label: "Your content" },
  { id: "en-liability", label: "Disclaimers" },
];
const tocZh = [
  { id: "zh-accept", label: "接受条款" },
  { id: "zh-purpose", label: "用途与限制" },
  { id: "zh-data", label: "数据与可用性" },
  { id: "zh-purchase", label: "购买" },
  { id: "zh-content", label: "你的内容" },
  { id: "zh-liability", label: "免责声明" },
];

export default function TermsPage() {
  return (
    <InfoPage
      eyebrow="AeroWisp terms"
      eyebrowZh="AeroWisp 使用条款"
      title="Keep the signal honest."
      titleZh="让信号保持诚实。"
      intro="These terms set the boundaries for using AeroWisp, its visual systems, AR and map views, local export studios, and data connections."
      introZh="这些条款说明使用 AeroWisp、视觉系统、AR 与地图视图、本地导出工具及数据连接时的边界。"
      meta="Last updated December 2, 2026"
      metaZh="最后更新：2026 年 12 月 2 日"
      toc={toc}
      tocZh={tocZh}
    >
      <div data-lang="en">
        <div className="callout warning-callout">
          <p>
            <strong>Important use restriction.</strong> AeroWisp is for curiosity, ambient display, and personal observation. Do not use it for navigation, air-traffic control, dispatch, emergency response, flight separation, or any safety-critical decision. Always stay aware of your physical surroundings when holding up your device in AR Sky Finder.
          </p>
        </div>
        <section aria-labelledby="en-accept">
          <h2 id="en-accept">1. Acceptance</h2>
          <p>
            By installing or using AeroWisp, you agree to these terms. If you do not agree, do not use the app. You must follow applicable laws, Apple’s terms, and the terms of any data or map provider accessed through the app.
          </p>
        </section>
        <section aria-labelledby="en-purpose">
          <h2 id="en-purpose">2. Purpose and limits</h2>
          <p>
            AeroWisp is a visual instrument for viewing nearby or selected airspace on radar, in-app 3D maps, widgets, and AR sky overlays. Positions, decoded airline or aircraft names, headings, elevation angles, altitude, speed, interpolated trails, and labels may be delayed, incomplete, approximate, or unavailable. Display Mode and Recorded Demo are designed for observation and atmosphere, not operational decisions.
          </p>
          <p>
            Do not infer that an aircraft has landed, is safe, unsafe, authorized, or on a guaranteed route from the app. Follow official aviation sources and local authorities for any real-world safety or travel decision, and never use AR Sky Finder while walking in traffic, driving, or operating machinery.
          </p>
        </section>
        <section aria-labelledby="en-data">
          <h2 id="en-data">3. Data and availability</h2>
          <p>
            Live data depends on network access, provider coverage, provider terms, and service availability. AeroWisp may show stale, empty, or provider-labeled states. Recorded Demo is synthetic and bounded. We do not promise uninterrupted availability, universal aircraft coverage, or complete start-to-finish flight histories.
          </p>
        </section>
        <section aria-labelledby="en-purchase">
          <h2 id="en-purchase">4. Purchases</h2>
          <p>
            Radar Studio full access is an optional one-time in-app purchase handled by Apple StoreKit (separate from the complimentary one-time 24-hour guest preview). Prices, taxes, payment authorization, refunds, and family/restore rules are controlled by Apple and your App Store storefront.
          </p>
        </section>
        <section aria-labelledby="en-content">
          <h2 id="en-content">5. Your content and sharing</h2>
          <p>
            You keep ownership of the locations, notes, custom themes, Radar Codes, Sky Polaroids, Sky Cards, Airspace Portraits, and 6-second Sky Reel videos you create. You are responsible for reviewing any image or video before sharing to ensure it does not include surroundings or information you wish to keep private. AeroWisp’s original code, design, brand, and bundled content remain protected by intellectual-property law.
          </p>
        </section>
        <section aria-labelledby="en-liability">
          <h2 id="en-liability">6. Disclaimers</h2>
          <p>
            To the extent permitted by law, AeroWisp is provided on an “as available” basis without a guarantee that every feature, provider, location, sensor alignment, or export will be uninterrupted or error-free. We are not responsible for decisions made from the app’s information. Nothing here limits consumer rights that cannot legally be limited.
          </p>
          <p>
            We may update the app or these terms. The current version will be posted on this page. Continued use after an update means you accept the updated terms.
          </p>
        </section>
        <section className="contact-panel">
          <p className="eyebrow">Questions</p>
          <h2>Need clarification?</h2>
          <p>
            Read the <Link href="/support/">support page</Link> for practical help or contact the address listed there.
          </p>
        </section>
      </div>
      <div data-lang="zh">
        <div className="callout warning-callout">
          <p>
            <strong>重要使用限制。</strong>AeroWisp 用于好奇、环境显示和个人观察。不得用于导航、空中交通管制、签派调度、应急响应、飞行间隔或任何安全关键决策。在户外举起手机使用「AR 实景寻机」时，请务必留意脚下与周围环境安全。
          </p>
        </div>
        <section aria-labelledby="zh-accept">
          <h2 id="zh-accept">一、接受条款</h2>
          <p>
            安装或使用 AeroWisp 即表示你同意本条款。如不同意，请不要使用本 App。你还须遵守适用法律法规、Apple 服务条款以及通过 App 访问的数据或地图提供方条款。
          </p>
        </section>
        <section aria-labelledby="zh-purpose">
          <h2 id="zh-purpose">二、用途与限制</h2>
          <p>
            AeroWisp 是用于通过雷达、内置 3D 地图、桌面小组件与 AR 天空叠层查看附近或指定空域的视觉仪表。目标位置、解码的航司或机型名称、航向、仰角、高度、速度、插值轨迹和标签可能存在延迟、缺失、近似偏差或暂不可用。Display Mode 与 Recorded Demo 仅用于观察和氛围，不用于任何运行决策。
          </p>
          <p>
            不得根据 App 推断飞机是否已降落、安全、危险、获准飞行或处于完整航线上。任何现实安全或出行决策均应以官方航空来源和主管部门发布为准；请勿在驾驶、骑行或穿行道路时使用 AR 实景寻机。
          </p>
        </section>
        <section aria-labelledby="zh-data">
          <h2 id="zh-data">三、数据与可用性</h2>
          <p>
            实时数据取决于网络连通性、提供方覆盖、提供方条款与服务可用性。AeroWisp 可能显示过期、空数据或带数据源说明的状态；Recorded Demo 为有边界的合成演示。我们不承诺持续不间断可用、全量航班覆盖或完整起降历史轨迹。
          </p>
        </section>
        <section aria-labelledby="zh-purchase">
          <h2 id="zh-purchase">四、购买</h2>
          <p>
            Radar Studio 完整版为通过 Apple StoreKit 处理的可选一次性 App 内购买（与免费赠送的一次性 24 小时电影感体验券相互独立）。价格、税费、支付授权、恢复与退款政策均由 Apple 及购买所在商店控制。
          </p>
        </section>
        <section aria-labelledby="zh-content">
          <h2 id="zh-content">五、你的内容与分享</h2>
          <p>
            你保留自己创建的保存地点、自定义主题、Radar Code、天空拍立得、天空卡片、空域肖像及 6 秒航迹短片视频的所有权。在分享实景照片或短片前，请自行确认画面中未包含你不希望公开的周边环境或私人信息。App 的原创代码、设计、品牌和内置内容受适用知识产权法律保护。
          </p>
        </section>
        <section aria-labelledby="zh-liability">
          <h2 id="zh-liability">六、免责声明</h2>
          <p>
            在法律允许的范围内，AeroWisp 按「现状」与「可用」方式提供，不保证每项功能、数据源、传感器对齐或导出始终无中断或无误差。我们不对依据 App 信息作出的决定承担责任。本条款不限制法律规定不可免除的消费者权利。
          </p>
          <p>
            我们可能更新 App 或本条款，最新版本会发布在本页面。更新后继续使用即表示接受更新后的条款。
          </p>
        </section>
        <section className="contact-panel">
          <p className="eyebrow">问题</p>
          <h2>需要说明？</h2>
          <p>
            请阅读<Link href="/support/">支持页面</Link>获取实用帮助，或联系页面列出的邮箱。
          </p>
        </section>
      </div>
    </InfoPage>
  );
}
