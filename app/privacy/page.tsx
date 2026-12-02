import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "../legal-page";

export const metadata: Metadata = { title: "Privacy policy", description: "AeroWisp privacy policy." };
const toc = [
  { id: "en-collect", label: "Information we use" },
  { id: "en-location", label: "Location" },
  { id: "en-camera", label: "Camera & sensors" },
  { id: "en-data", label: "Airspace data" },
  { id: "en-storage", label: "On-device storage" },
  { id: "en-share", label: "Sharing" },
  { id: "en-contact", label: "Contact" },
];
const tocZh = [
  { id: "zh-collect", label: "我们使用的信息" },
  { id: "zh-location", label: "位置" },
  { id: "zh-camera", label: "相机与传感器" },
  { id: "zh-data", label: "空域数据" },
  { id: "zh-storage", label: "设备内存储" },
  { id: "zh-share", label: "分享" },
  { id: "zh-contact", label: "联系" },
];

export default function PrivacyPage() {
  return (
    <InfoPage
      eyebrow="AeroWisp privacy"
      eyebrowZh="AeroWisp 隐私政策"
      title="Quiet by design."
      titleZh="安静地保护隐私。"
      intro="AeroWisp is designed around observation, not advertising profiles. This policy explains what the app uses, where it stays, and what it does not do."
      introZh="AeroWisp 围绕观察而设计，而不是广告画像。本政策说明 App 使用哪些信息、它们保存在哪里，以及它不会做什么。"
      meta="Last updated December 2, 2026"
      metaZh="最后更新：2026 年 12 月 2 日"
      toc={toc}
      tocZh={tocZh}
    >
      <div data-lang="en">
        <div className="callout warning-callout">
          <p>
            <strong>In brief.</strong> AeroWisp has no advertising trackers and does not sell personal information. Location, Camera (for AR Sky Finder), and Photo Library Add-Only permissions are strictly optional and used only when you trigger those features. Camera frames never leave your device. The app is not a navigation, air-traffic-control, or safety-decision service.
          </p>
        </div>
        <section aria-labelledby="en-collect">
          <h2 id="en-collect">1. Information we use</h2>
          <p>
            AeroWisp uses only the information needed to provide the feature you select: a chosen radar or map center, a saved airspace name or airport code, display preferences, locally observed aircraft history, saved Sky Cards and local Sky Atlas counts, widget/Live Activity state, and StoreKit purchase entitlements supplied by Apple. No user account or login is required.
          </p>
          <p>
            We do not use advertising identifiers, cross-app tracking, or behavioral advertising profiles. We do not collect precise location, camera imagery, or exported keepsakes in any remote account database.
          </p>
        </section>
        <section aria-labelledby="en-location">
          <h2 id="en-location">2. Location access</h2>
          <p>
            Location access is optional. If you choose <em>Use My Sky</em>, <em>Follow Me</em>, or local elevation calculations, iOS provides device coordinates to center the radar and compute relative bearing and elevation angles to nearby aircraft. You can deny or revoke permission anytime in iOS Settings; airport search, World Tour, and manually chosen airspaces remain available without location access.
          </p>
          <p>
            AeroWisp does not use location for advertising, background tracking, or navigation. If Live is selected, the radar center and radius (or a followed aircraft identifier) needed to answer the request are sent to the configured airspace data provider. Standard network infrastructure and the selected provider may also process technical request metadata such as IP address, timestamp, and URL under their own policies.
          </p>
        </section>
        <section aria-labelledby="en-camera">
          <h2 id="en-camera">3. Camera, motion sensors, and Photo Library</h2>
          <p>
            <strong>Camera access (optional):</strong> Requested only when you switch <em>AR Sky Finder</em> to Live Camera mode so live sky video can appear behind on-screen aircraft HUD markers, or be composited into a local Sky Polaroid snapshot when you tap Capture. Camera video is processed exclusively in memory on your device and is never uploaded, recorded to servers, or analyzed for facial/biometric recognition. If you decline Camera access, AR Sky Finder remains fully usable in interactive Star Dome mode.
          </p>
          <p>
            <strong>Motion &amp; compass sensors:</strong> When using Sky Sight or AR Sky Finder, on-device Core Motion attitude and compass heading orient the horizon and aircraft callouts locally on your device. Sensor readings are never transmitted off-device.
          </p>
          <p>
            <strong>Photo Library Add-Only access (optional):</strong> Requested only when you tap <em>Save to Photos</em> on an exported Sky Polaroid, Airspace Portrait, Sky Card, or 6-second Sky Reel MP4 video. AeroWisp uses write-only permission and cannot read or browse your existing photo library.
          </p>
        </section>
        <section aria-labelledby="en-data">
          <h2 id="en-data">4. Airspace and network data</h2>
          <p>
            When Live is selected, AeroWisp requests nearby aircraft telemetry from the configured provider and displays provider attribution and freshness in the app, widgets, and built-in Apple Maps view. Availability, coverage, retention, and terms depend on that provider and Apple Maps services where map tiles are displayed.
          </p>
          <p>
            Recorded Demo is bundled deterministic synthetic data. It is not a claim about current aircraft or current airspace. AeroWisp never silently replaces a failed Live feed with simulated aircraft.
          </p>
        </section>
        <section aria-labelledby="en-storage">
          <h2 id="en-storage">5. On-device storage and retention</h2>
          <p>
            Saved airspaces, settings, themes, Sky Cards in <em>My Sky</em>, the local <em>Sky Atlas</em> summary, Airspace Diary summaries, widget/Live Activity state, and temporary exported images or 6-second MP4 reels stay on your device unless you explicitly share or save them. Temporary portrait and Sky Reel export files are automatically pruned under a bounded seven-day, twelve-file, 48 MiB maintenance policy; URL caches and Diary histories also enforce strict retention and size caps.
          </p>
          <p>
            Removing the app or deleting saved items clears local content. iOS may include local app files in your standard device backups according to your iOS settings; AeroWisp does not operate a separate cloud sync server.
          </p>
        </section>
        <section aria-labelledby="en-share">
          <h2 id="en-share">6. Sharing and purchases</h2>
          <p>
            Shared Sky Cards and reels use relative flight trails and omit your exact private device coordinates by default. When you export via the iOS Share Sheet or save to Photos, the rendered PNG, MP4, or Radar Code goes only to the destination you select. Purchases and restores for the optional Radar Studio unlock are processed entirely by Apple StoreKit; AeroWisp receives only the verified entitlement state.
          </p>
        </section>
        <section aria-labelledby="en-contact" className="contact-panel">
          <h2 id="en-contact">7. Questions</h2>
          <p>
            For privacy questions or requests, reach us at the address listed on the Support page. Please do not send passwords, payment details, or private home coordinates in email.
          </p>
          <Link className="button button-primary" href="/support/">
            Open support
          </Link>
        </section>
        <p className="small-print">
          When you visit this website, GitHub Pages may process basic HTTP request logs and technical metadata under GitHub’s privacy policy. This site uses no advertising scripts or third-party tracking cookies.
        </p>
      </div>
      <div data-lang="zh">
        <div className="callout warning-callout">
          <p>
            <strong>简要说明。</strong>AeroWisp 不含广告跟踪器，也不出售个人信息。位置、相机（用于 AR 实景寻机）与仅写入相册权限均完全可选，仅在你主动触发对应功能时请求；相机画面绝不离开你的设备。本 App 不是导航、空中交通管制或安全决策服务。
          </p>
        </div>
        <section aria-labelledby="zh-collect">
          <h2 id="zh-collect">一、我们使用的信息</h2>
          <p>
            AeroWisp 仅使用完成你所选功能所需的信息：选定的雷达或地图中心、保存的空域名称或机场代码、显示偏好、本地观察历史、「我的天空」中保存的天空卡片与本地机型图鉴统计、小组件/实时活动状态，以及 Apple StoreKit 提供的购买权益状态。使用本 App 无需注册或登录任何账户。
          </p>
          <p>
            我们不使用广告标识符、跨 App 跟踪或行为广告画像，也不会将你的精确位置、相机画面或导出的纪念内容上传至任何远程账户数据库。
          </p>
        </section>
        <section aria-labelledby="zh-location">
          <h2 id="zh-location">二、位置权限</h2>
          <p>
            位置权限是可选的。当你选择「使用我的天空」、「Follow Me」或本地仰角罗盘计算时，iOS 会向 App 提供设备位置，用于居中本地雷达并计算附近飞机相对你的方位角与仰角。你可以随时在 iOS「设置」中拒绝或撤销权限；机场搜索、世界巡航与手动选择空域无需位置权限即可正常使用。
          </p>
          <p>
            AeroWisp 不把位置用于广告、后台持续跟踪或导航。选择 Live 实时数据源时，请求所需的中心坐标、半径（或正在跟随的飞机标识）会发送给所配置的数据提供方；提供方与常规网络基础设施可能依据各自政策处理 IP、时间与 URL 等技术请求元数据。
          </p>
        </section>
        <section aria-labelledby="zh-camera">
          <h2 id="zh-camera">三、相机、运动传感器与相册权限</h2>
          <p>
            <strong>相机权限（可选）：</strong>仅当你在「AR 实景寻机」中主动切换至实景相机模式时请求，用于在屏幕飞机 HUD 标记后方实时预览天空画面，或在你点击快门时于本机合成「天空拍立得」静态卡片。相机视频帧全程仅在设备内存中本地渲染，绝不上传服务器、不做后台录制，也不进行任何人脸或生物特征识别。若拒绝相机权限，仍可完整使用交互式「星空天幕」模式。
          </p>
          <p>
            <strong>运动与罗盘传感器：</strong>在使用仰角寻机仪或 AR 实景寻机时，App 会在设备本地读取姿态与电子罗盘朝向以对齐地平线和飞机方位，传感器数据绝不外传。
          </p>
          <p>
            <strong>仅写入相册权限（可选）：</strong>仅当你点击将导出的天空拍立得、空域肖像、天空卡片或 6 秒航迹短片（MP4）保存到系统「照片」时请求。AeroWisp 仅申请写入权限，无法读取或浏览你相册中的原有照片与视频。
          </p>
        </section>
        <section aria-labelledby="zh-data">
          <h2 id="zh-data">四、空域与网络数据</h2>
          <p>
            选择 Live 时，AeroWisp 会向配置的数据提供方请求附近飞机遥测数据，并在雷达、小组件及内置 Apple 地图视图中展示数据源署名与新鲜度状态。数据可用性、覆盖范围与条款取决于对应提供方及提供地图瓦片的 Apple 地图服务。
          </p>
          <p>
            Recorded Demo 为内置的确定性合成演示数据，不代表真实实时航班。当实时数据不可用时，AeroWisp 绝不会静默替换成模拟飞机。
          </p>
        </section>
        <section aria-labelledby="zh-storage">
          <h2 id="zh-storage">五、设备内存储与保留期限</h2>
          <p>
            保存的空域、设置、主题、「我的天空」中的天空卡片、本地天空机型图鉴、空域日记摘要、小组件快照，以及导出的临时图像与 6 秒 MP4 短片均保存在本机，除非你主动通过系统面板分享或保存到相册。临时导出文件（PNG / MP4）统一受 7 天、最多 12 个文件、48 MiB 上限策略自动清理；网络缓存与日记摘要同样设有严格的容量上限。
          </p>
          <p>
            删除已保存项目或卸载 App 可清除本地数据。iOS 可能会依据你的设备备份设置包含本地应用文件；AeroWisp 不运营独立的云同步账户。
          </p>
        </section>
        <section aria-labelledby="zh-share">
          <h2 id="zh-share">六、分享与购买</h2>
          <p>
            默认导出的天空卡片与航迹短片采用相对轨迹绘制，不暴露你的私人精确坐标。通过 iOS 分享面板导出图片、MP4 视频或 Radar Code 时，内容仅发送给你所选的目标应用。可选一次性内购项目 Radar Studio 的购买、恢复与退款均由 Apple StoreKit 处理，AeroWisp 仅接收解锁所需的验证权益状态。
          </p>
        </section>
        <section aria-labelledby="zh-contact" className="contact-panel">
          <h2 id="zh-contact">七、问题与联系</h2>
          <p>
            如有任何隐私疑问或协助请求，请通过「技术支持」页面公布的邮箱联系我们。请勿在邮件中发送密码、支付信息或住宅精确坐标。
          </p>
          <Link className="button button-primary" href="/support/">
            打开支持页面
          </Link>
        </section>
        <p className="small-print">
          访问本官网时，GitHub Pages 可能依据 GitHub 隐私政策处理基础请求日志与技术元数据；本网站未部署任何独立广告跟踪脚本或第三方营销 Cookie。
        </p>
      </div>
    </InfoPage>
  );
}
