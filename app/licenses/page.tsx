import type { Metadata } from "next";
import { InfoPage } from "../legal-page";

export const metadata: Metadata = { title: "Data and licenses", description: "AeroWisp data sources, attribution, and license notes." };
const toc = [
  { id: "en-app", label: "AeroWisp" },
  { id: "en-live", label: "Live airspace data" },
  { id: "en-demo", label: "Recorded Demo" },
  { id: "en-third", label: "Third-party notices" },
];
const tocZh = [
  { id: "zh-app", label: "AeroWisp" },
  { id: "zh-live", label: "实时空域数据" },
  { id: "zh-demo", label: "Recorded Demo" },
  { id: "zh-third", label: "第三方声明" },
];

export default function LicensesPage() {
  return (
    <InfoPage
      eyebrow="AeroWisp data & licenses"
      eyebrowZh="AeroWisp 数据与许可"
      title="Know what you are seeing."
      titleZh="看清你看到的是什么。"
      intro="A clear distinction between AeroWisp’s original instrument, its bounded synthetic demo, offline aviation reference labels, and external live-data providers."
      introZh="清楚区分 AeroWisp 的原创仪表、有边界的合成演示、内置离线航空编码解读，以及外部实时数据提供方。"
      meta="Last updated December 2, 2026"
      metaZh="最后更新：2026 年 12 月 2 日"
      toc={toc}
      tocZh={tocZh}
    >
      <div data-lang="en">
        <div className="callout warning-callout">
          <p>
            <strong>Attribution is not a promise of availability.</strong> Provider coverage, terms, endpoints, and commercial permissions can change. Check the provider’s current official terms before distribution or commercial use.
          </p>
        </div>
        <section aria-labelledby="en-app">
          <h2 id="en-app">1. AeroWisp original work</h2>
          <p>
            AeroWisp’s original code, Glass Avionics interface, visual systems, AR Sky Finder projection engine, Sky Reel renderer, bundled configuration, recorded scene composition, documentation, and brand are © 2026 Xinyu Guo (guogxy), all rights reserved, except where a third-party notice applies. Offline airline callsign prefixes, ICAO aircraft type names, and registration country prefixes are compiled for informational display only.
          </p>
        </section>
        <section aria-labelledby="en-live">
          <h2 id="en-live">2. Live airspace data</h2>
          <p>
            Live aircraft data may be provided by{" "}
            <a href="https://adsb.lol/" target="_blank" rel="noopener noreferrer">
              adsb.lol
            </a>{" "}
            when that source is selected in the app. Information from adsb.lol is made available under the{" "}
            <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener noreferrer">
              Open Database License (ODbL) 1.0
            </a>
            .
          </p>
          <p>
            The app displays source attribution and freshness status in context. Availability, coverage, rate limits, and completeness depend on the active provider and volunteer receiver coverage.
          </p>
        </section>
        <section aria-labelledby="en-demo">
          <h2 id="en-demo">3. Recorded Demo airspace</h2>
          <p>
            Recorded Demo is a small bundled deterministic synthetic scene used for previews, AR Star Dome testing, and offline demonstrations. It is marked <strong>DEMO · RECORDED AIRSPACE · SYNTHETIC</strong>, loops within a bounded duration, and is not current live aircraft traffic.
          </p>
        </section>
        <section aria-labelledby="en-third">
          <h2 id="en-third">4. Platform frameworks and services</h2>
          <p>
            AeroWisp uses Apple platform frameworks, including SwiftUI, MapKit (Apple Maps), Core Location, Core Motion, AVFoundation, WidgetKit, ActivityKit, StoreKit, Photos, and Core Graphics. Apple trademarks and map data notices remain the property of Apple Inc. and its licensors. When you contact a selected data provider or share to an iOS destination, those parties’ terms and privacy policies apply.
          </p>
          <p>
            This page is an attribution and notice page. It is not a license to copy or redistribute the AeroWisp application, interface, brand, or original content.
          </p>
        </section>
      </div>
      <div data-lang="zh">
        <div className="callout warning-callout">
          <p>
            <strong>署名不等于可用性承诺。</strong>数据提供方的覆盖、条款、接口和商业许可可能变化。在发布或商业使用前，请查看提供方当前的官方条款。
          </p>
        </div>
        <section aria-labelledby="zh-app">
          <h2 id="zh-app">一、AeroWisp 原创内容</h2>
          <p>
            AeroWisp 的原创代码、Glass Avionics 航电界面、视觉系统、AR 实景寻机投影引擎、6 秒航迹短片渲染器、内置配置、录制场景编排、文档和品牌均为 © 2026 Xinyu Guo（guogxy），保留所有权利，除非另有第三方声明。内置离线航司呼号前缀、ICAO 机型名称与注册号国籍前缀仅作信息辅助展示。
          </p>
        </section>
        <section aria-labelledby="zh-live">
          <h2 id="zh-live">二、实时空域数据</h2>
          <p>
            当 App 选择该数据源时，实时飞机数据可由{" "}
            <a href="https://adsb.lol/" target="_blank" rel="noopener noreferrer">
              adsb.lol
            </a>{" "}
            提供。adsb.lol 的信息依据{" "}
            <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener noreferrer">
              Open Database License（ODbL）1.0
            </a>{" "}
            提供。
          </p>
          <p>
            App 会在相应位置清晰显示数据源署名与新鲜度状态。覆盖范围、更新频率与完整性取决于所选数据提供方及志愿者接收站信号覆盖。
          </p>
        </section>
        <section aria-labelledby="zh-demo">
          <h2 id="zh-demo">三、Recorded Demo 空域</h2>
          <p>
            Recorded Demo 是内置的小型确定性合成场景，用于预览、星空天幕演示和离线体验。它会明确标记为<strong> DEMO · RECORDED AIRSPACE · SYNTHETIC</strong>，在有限时长内循环，不是当前真实航班数据。
          </p>
        </section>
        <section aria-labelledby="zh-third">
          <h2 id="zh-third">四、平台框架与第三方服务</h2>
          <p>
            AeroWisp 使用 Apple 原生平台框架，包括 SwiftUI、MapKit（Apple 地图）、Core Location、Core Motion、AVFoundation、WidgetKit、ActivityKit、StoreKit、Photos 与 Core Graphics。Apple 相关商标及地图版权声明归 Apple Inc. 及其许可方所有。App 与所选数据提供方或 iOS 分享目的地的交互适用相应方的条款和隐私政策。
          </p>
          <p>
            本页面用于署名和声明，并不授予复制或重新分发 AeroWisp App、界面、品牌或原创内容的许可。
          </p>
        </section>
      </div>
    </InfoPage>
  );
}
