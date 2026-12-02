import type { Metadata } from "next";
import { InfoPage } from "../legal-page";

const supportAddress = "gggxxxyyyy@gmail.com";

export const metadata: Metadata = { title: "Support", description: "Help and contact information for AeroWisp." };
const toc = [
  { id: "en-start", label: "Start here" },
  { id: "en-live", label: "Live and Demo" },
  { id: "en-ar", label: "AR Sky Finder & 3D Map" },
  { id: "en-location", label: "Location & widgets" },
  { id: "en-export", label: "Reels & card exports" },
  { id: "en-purchase", label: "Purchases" },
  { id: "en-contact", label: "Contact" },
];
const tocZh = [
  { id: "zh-start", label: "先尝试这些步骤" },
  { id: "zh-live", label: "Live 与 Demo" },
  { id: "zh-ar", label: "AR 寻机与 3D 地图" },
  { id: "zh-location", label: "位置与小组件" },
  { id: "zh-export", label: "短片与卡片导出" },
  { id: "zh-purchase", label: "购买与恢复" },
  { id: "zh-contact", label: "联系我们" },
];

export default function SupportPage() {
  return (
    <InfoPage
      eyebrow="AeroWisp support"
      eyebrowZh="AeroWisp 技术支持"
      title="Stay in the signal."
      titleZh="让信号保持清晰。"
      intro="Practical checks for live airspace, AR Sky Finder, 3D Apple Map follow, 6-second Sky Reel exports, StandBy widgets, and Radar Studio."
      introZh="这里提供实时空域、AR 实景寻机、苹果地图 3D 跟随、6 秒航迹短片导出、待机小组件与 Radar Studio 的实用指南与排查方法。"
      toc={toc}
      tocZh={tocZh}
    >
      <div data-lang="en">
        <section aria-labelledby="en-start">
          <h2 id="en-start">1. Start here</h2>
          <ol>
            <li>Update AeroWisp and iOS or iPadOS to the latest available versions.</li>
            <li>Confirm network connectivity and optional permission settings (Location, Camera, or Photos), then reopen the app.</li>
            <li>Note your app version, device model, OS version, selected feed (Live or Recorded Demo), and the shortest steps to reproduce the issue.</li>
            <li>If attaching a screenshot, hide private coordinates or personal notes first.</li>
          </ol>
        </section>
        <section aria-labelledby="en-live">
          <h2 id="en-live">2. Live or Demo is empty</h2>
          <p>
            Live airspace depends on public ADS-B provider coverage, network reachability, selected center and range, and provider response. Check the source pill and data age shown on the radar. An empty or stale Live state is honest provider status—it is never silently replaced by simulated traffic.
          </p>
          <p>
            Choose <strong>Offline / Recorded Demo</strong> in Settings → Location &amp; Data whenever you want a repeatable bundled scene. It is explicitly labeled <strong>DEMO · RECORDED AIRSPACE · SYNTHETIC</strong>.
          </p>
        </section>
        <section aria-labelledby="en-ar">
          <h2 id="en-ar">3. AR Sky Finder &amp; 3D Apple Map follow</h2>
          <p>
            Tap the viewfinder icon on the radar or inside an active observation to open <strong>AR Sky Finder</strong>. You can toggle between <strong>Star Dome</strong> (works indoors, on iPad/Simulator, or without Camera permission, with drag-to-pan sky exploration) and <strong>Live Camera</strong> (requires Camera permission in iOS Settings → Privacy &amp; Security → Camera). Move your phone gently in a figure-eight if iOS compass heading needs calibration.
          </p>
          <p>
            During a Sky Observation, tap <strong>Follow on Map</strong> to switch seamlessly between the radar and the built-in Apple Maps view (Overhead, Along Heading, or 3D Follow, including Mainland China map alignment). Pan manually anytime and tap <strong>Resume follow</strong> to lock back onto the aircraft.
          </p>
        </section>
        <section aria-labelledby="en-location">
          <h2 id="en-location">4. Location, StandBy widgets &amp; Live Activities</h2>
          <p>
            Location access is optional (iOS Settings → Privacy &amp; Security → Location Services). Airport search and World Tour work without device location. To add the ambient radar widget to your Home Screen, Lock Screen, or iOS <strong>StandBy Mode</strong>, long-press the widget area, tap <strong>+</strong>, and search for <strong>AeroWisp</strong>. Active Sky Observations also appear on Lock Screen and Dynamic Island when Live Activities are enabled in iOS Settings.
          </p>
        </section>
        <section aria-labelledby="en-export">
          <h2 id="en-export">5. Sky Polaroid, Sky Card &amp; 6s Sky Reel (MP4) export</h2>
          <p>
            Wait for rendering to reach 100% before leaving the preview sheet. Sky Polaroids (3:4 PNG), Airspace Portraits, Boarding-Pass / Star-Chart Sky Cards, and 6-second 1080×1920 vertical Sky Reels (H.264 MP4) can be shared via the system Share Sheet or saved directly to Photos (check iOS Settings → Privacy &amp; Security → Photos → Add Photos Only if saving fails).
          </p>
        </section>
        <section aria-labelledby="en-purchase">
          <h2 id="en-purchase">6. Radar Studio &amp; 24-hour Guest Pass</h2>
          <p>
            You can preview premium themes or claim the one-time complimentary 24-hour Cinematic Pass inside Radar Studio. If you already purchased the lifetime <strong>Radar Studio</strong> unlock, open More → Settings → Radar Studio and tap <strong>Restore Purchases</strong> with the same Apple ID. Apple manages billing and refunds; never send passwords or payment details by email.
          </p>
        </section>
        <section aria-labelledby="en-contact" className="contact-panel">
          <p className="eyebrow">Contact</p>
          <h2 id="en-contact">Still need help?</h2>
          <p>
            Describe what you expected, what happened, and the shortest reproduction steps. Include your app version, device model, and iOS or iPadOS version when relevant.
          </p>
          <a className="button button-primary" href={`mailto:${supportAddress}?subject=AeroWisp%20Support`}>
            Email {supportAddress}
          </a>
          <p className="small-print">Please do not include passwords, payment details, or exact private coordinates.</p>
        </section>
      </div>
      <div data-lang="zh">
        <section aria-labelledby="zh-start">
          <h2 id="zh-start">一、先尝试这些步骤</h2>
          <ol>
            <li>将 AeroWisp 以及 iOS 或 iPadOS 更新至最新版本。</li>
            <li>确认网络连接以及可选权限（定位、相机或照片添加权限）状态，随后重新打开 App。</li>
            <li>记录 App 版本号、设备型号、系统版本、当前数据源（Live 或演示场景）以及最短复现步骤。</li>
            <li>如需附带截图，请先隐去住宅精确坐标或个人备注。</li>
          </ol>
        </section>
        <section aria-labelledby="zh-live">
          <h2 id="zh-live">二、Live 或 Demo 没有目标</h2>
          <p>
            实时空域取决于公开 ADS-B 数据源覆盖范围、网络连通性、所选中心点与半径以及接口响应。请留意雷达顶部的数据源胶囊与数据年龄提示；Live 为空或延迟会如实展示，绝不会在后台静默替换成虚拟飞机。
          </p>
          <p>
            如需随时体验稳定的合成航迹场景，可在「更多 → 设置 → 位置与数据」中切换至离线演示（Recorded Demo），界面会清晰标注 <strong>DEMO · RECORDED AIRSPACE · SYNTHETIC</strong>。
          </p>
        </section>
        <section aria-labelledby="zh-ar">
          <h2 id="zh-ar">三、AR 实景寻机与苹果地图 3D 跟随</h2>
          <p>
            点击雷达主页或观测面板上的取景器按钮即可进入<strong>「AR 实景寻机」</strong>。你可以自由切换<strong>「星空天幕」</strong>（无需相机权限，支持单指拖拽环视天空）与<strong>「实景相机」</strong>（需在 iOS「设置 → 隐私与安全性 → 相机」中开启权限）。若朝向存在偏差，可轻晃手机画「8」字校准电子罗盘。
          </p>
          <p>
            开始单机观察后，点击<strong>「在地图跟随」</strong>即可在雷达与内置 Apple 地图（俯视、沿航向或 3D 真实地形跟随，已适配中国大陆坐标对齐）之间无缝切换；手动拖动地图后点击「恢复跟随」即可重新锁定航班。
          </p>
        </section>
        <section aria-labelledby="zh-location">
          <h2 id="zh-location">四、位置、待机小组件与灵动岛实时活动</h2>
          <p>
            位置权限完全可选；不授予位置权限也可正常搜索全球机场与开启世界巡航。长按主屏幕、锁屏或进入 iOS <strong>待机显示（StandBy）</strong>点击左上角「+」搜索 <strong>AeroWisp</strong> 即可添加荧光雷达小组件；开启系统「实时活动」后，单机天空观察进度会自动同步至锁屏与灵动岛。
          </p>
        </section>
        <section aria-labelledby="zh-export">
          <h2 id="zh-export">五、天空拍立得、纪念卡与 6 秒航迹短片（MP4）导出</h2>
          <p>
            导出 3:4 天空拍立得、空域肖像、登机牌/星图纪念卡或 1080×1920 竖版 6 秒动态航迹短片（MP4）时，请等待进度条完成后再关闭面板。若点击「保存到相册」提示无权限，请前往 iOS「设置 → 隐私与安全性 → 照片」允许 AeroWisp「仅添加照片」，或直接使用系统分享面板导出。
          </p>
        </section>
        <section aria-labelledby="zh-purchase">
          <h2 id="zh-purchase">六、Radar Studio 购买、恢复与 24 小时体验券</h2>
          <p>
            你可以在 Radar Studio 中直接预览全部主题，或免费领取一次性的「24 小时电影感体验券」。若此前已购买终身版 <strong>Radar Studio</strong>，请使用原购买 Apple ID 打开「更多 → 设置 → Radar Studio」点击<strong>「恢复购买」</strong>。付款与退款均由 Apple 处理，切勿在邮件中发送 Apple ID 密码或支付信息。
          </p>
        </section>
        <section aria-labelledby="zh-contact" className="contact-panel">
          <p className="eyebrow">联系我们</p>
          <h2 id="zh-contact">仍需要帮助？</h2>
          <p>
            请说明预期结果、实际现象和最短复现步骤；如相关，请附带 App 版本、设备型号与 iOS / iPadOS 系统版本。
          </p>
          <a className="button button-primary" href={`mailto:${supportAddress}?subject=AeroWisp%20Support`}>
            发送邮件至 {supportAddress}
          </a>
          <p className="small-print">请勿发送密码、付款信息或私人地点的精确坐标。</p>
        </section>
      </div>
    </InfoPage>
  );
}
