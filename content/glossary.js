/* =====================================================================
 * satcom-lab · content/glossary.js
 * 卫星通信术语卡：纯静态数据，UMD 两用（浏览器 window.SatGlossary /
 * Node module.exports 同一对象），零外部依赖。
 *
 * 公式与单位口径统一来自 js/physics.js 与 CONTRACT.md 第 0、2 节；
 * related 只引用 8 个教学模块 id。本文件不查 DOM、不注册事件、不引任何库。
 * ===================================================================== */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  if (root) { root.SatGlossary = api; }   // 浏览器全局名：SatGlossary
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var api = {
    title: '卫星通信术语卡',
    intro: '把链路预算、传播、轨道、载荷、调制、天线与测控里最容易混淆的量和概念，一张卡讲清「是什么、怎么算、哪儿容易错」。公式口径与 js/physics.js 一致，单位统一用 dB 系。',

    groups: [
      { id: 'link',    name: '链路与预算' },
      { id: 'prop',    name: '传播与损耗' },
      { id: 'orbit',   name: '轨道与星座' },
      { id: 'payload', name: '星上载荷与转发' },
      { id: 'mod',     name: '调制编码与多址' },
      { id: 'ant',     name: '天线与波束' },
      { id: 'ops',     name: '测控与运维' }
    ],

    cards: [
      /* ---------------- link · 链路与预算 ---------------- */
      {
        id: 'eirp',
        term: 'EIRP 等效全向辐射功率',
        en: 'Equivalent Isotropically Radiated Power',
        group: 'link',
        def: '发射机送进天线的功率经天线增益聚焦后、沿主瓣方向等效的「全向点源功率」，等于发射功率加天线增益减馈线损耗。',
        unit: 'dBW',
        formula: 'EIRP = Pt + Gt − L_feed',
        pitfall: 'Pt 用 dBW、Gt 用 dBi、损耗用 dB，三者都是对数域，直接相加减即可；最易错的是把发射功率当 dBm 代进去却按 dBW 记账，整条链路会平白差 30 dB。',
        related: ['link', 'system'],
        extra: '直觉：EIRP 就像手电筒的「亮度标称」——灯泡功率一样，聚光罩越好射得越远；它描述的是发射端，不含路径损耗。'
      },
      {
        id: 'gt',
        term: 'G/T 接收品质因数',
        en: 'Gain-to-Noise-Temperature Ratio',
        group: 'link',
        def: '接收天线增益与系统等效噪声温度之比，衡量接收站「收得进信号、又少带进噪声」的能力。',
        unit: 'dB/K',
        formula: 'G/T = G_rx(dBi) − 10log₁₀(T_sys)',
        pitfall: 'T_sys 必须用开尔文取对数，不是摄氏度，也不是 dBm；有人把 G/T 写成 G − T 直接相减，漏掉 10log₁₀，量纲就错了。',
        related: ['link', 'beam', 'system'],
        extra: '工程上常说「把 G/T 做上去」：要么加大天线口径，要么降低 LNB 噪声温度，两条路都贵。'
      },
      {
        id: 'cn0',
        term: 'C/N₀ 载波噪声密度比',
        en: 'Carrier-to-Noise Density Ratio',
        group: 'link',
        def: '接收载波功率与噪声功率谱密度之比，是链路预算里承上启下的核心量，单位用 dB-Hz。',
        unit: 'dB-Hz',
        formula: 'C/N₀ = EIRP − FSPL − L_atm + G/T + 228.6',
        pitfall: '末尾的 +228.6 是 −k（玻尔兹曼常数 −228.6 dBW/K/Hz）取负，很多资料写 −228.6 让人以为要减；另外 C/N₀ 与带宽无关，别把它和 C/N 混。',
        related: ['link', 'loss', 'system'],
        extra: 'C/N₀ 是「每赫兹」的信噪比；把它除以比特率才得到每比特能量，见 Eb/N0。'
      },
      {
        id: 'ebn0',
        term: 'Eb/N0 每比特信噪比',
        en: 'Energy per Bit to Noise Density Ratio',
        group: 'link',
        def: '每个信息比特的能量与噪声功率谱密度之比，是判断能否解调、比较不同编码调制方案的统一标尺。',
        unit: 'dB',
        formula: 'Eb/N0 = C/N₀ − 10log₁₀(Rb)',
        pitfall: 'Rb 必须用比特每秒（bps）取对数，不是 Mbps 的数值直接代，也不是符号率 Rs；把 Mbps 当 Rb 会少算 60 dB。',
        related: ['link', 'mod', 'system'],
        extra: '同一条链路提高码速率，Eb/N0 会按 10log₁₀ 下降——速率翻倍约掉 3 dB，这是「带宽换功率」的代价。'
      },
      {
        id: 'link_margin',
        term: '链路余量',
        en: 'Link Margin',
        group: 'link',
        def: '实际 Eb/N0 超出解调门限的分贝数，是留给雨衰、指向误差、设备老化与模型误差的缓冲。',
        unit: 'dB',
        formula: 'Margin = Eb/N0 − Threshold',
        pitfall: '门限 Threshold 不是固定常数，它随调制阶数与编码率变（16QAM 比 QPSK 高好几 dB）；拿一个门限套所有模式会误判「链路够用」。',
        related: ['link', 'loss', 'mod'],
        extra: '工程习惯留 3~6 dB 余量；余量为负意味着晴天勉强、一下雨就断。'
      },
      {
        id: 'noise_temp',
        term: '等效噪声温度 T_sys',
        en: 'Equivalent System Noise Temperature',
        group: 'link',
        def: '把天线噪声、馈线损耗、LNB 内部噪声等全部折算到接收机输入端的等效热力学温度。',
        unit: 'K',
        formula: 'T_sys = T_ant + T_feed + T_LNB/(G_feed) …（级联折算）',
        pitfall: '噪声温度能直接相加的前提是都折算到同一参考点；把 LNB 的噪声系数 F 当温度用、或忘了馈线损耗会同时衰减信号并抬高等效温度，都会低估噪声。',
        related: ['link', 'beam', 'system'],
        extra: '冷天空 + 低噪放能做到几十 K；天线对着热地面时会升到几百 K，仰角越低越吃亏。'
      },
      {
        id: 'feed_loss',
        term: '馈线损耗 L_feed',
        en: 'Feeder / Waveguide Loss',
        group: 'link',
        def: '发射机到天线、或天线到 LNB 之间波导/电缆/接头带来的插入损耗，同时削弱信号并按其物理温度贡献噪声。',
        unit: 'dB',
        formula: 'EIRP = Pt + Gt − L_feed ; C/N₀ 中经 G/T 与 T_sys 间接体现',
        pitfall: '发射侧馈线损耗只减 EIRP，接收侧馈线损耗却「双杀」——既减 G 又因损耗电阻自己发热抬高 T_sys；只扣一次 G 是常见漏算。',
        related: ['link', 'system'],
        extra: '所以高功率发射机常把 HPA 尽量靠近天线馈源，用短波导把这段损耗压到最小。'
      },
      {
        id: 'noise_bw',
        term: '等效噪声带宽',
        en: 'Equivalent Noise Bandwidth',
        group: 'link',
        def: '把实际滤波器非矩形响应折算成一个「等高矩形」的带宽，用来把噪声谱密度 N₀ 换成总噪声功率 N。',
        unit: 'Hz',
        formula: 'N = N₀ · B_eq ; C/N = C/N₀ − 10log₁₀(B_eq)',
        pitfall: '把符号率、占用带宽或 3 dB 带宽直接当 B_eq 会差一个形状因子；升余弦滚降滤波器的等效噪声带宽与标称带宽并不相等。',
        related: ['link', 'mod'],
        extra: '它解释了为什么 C/N₀ 与带宽无关、C/N 却随带宽变——差的就是这个 10log₁₀(B)。'
      },

      /* ---------------- prop · 传播与损耗 ---------------- */
      {
        id: 'fspl',
        term: 'FSPL 自由空间路径损耗',
        en: 'Free-Space Path Loss',
        group: 'prop',
        def: '电磁波在自由空间扩散造成的几何损耗，随频率与距离的对数线性增长，是星地链路里最大的一项。',
        unit: 'dB',
        formula: 'FSPL = 92.45 + 20log₁₀(f_GHz) + 20log₁₀(d_km)',
        pitfall: '92.45 这个常数只对「f 用 GHz、d 用 km」成立；换成 MHz/m 要换常数（32.45）。也有人误以为它是大气吸收，其实纯几何扩散，真空里照样存在。',
        related: ['loss', 'link', 'system'],
        extra: 'GEO 的 Ku 频段 FSPL 约 206 dB，Ka 约 210 dB——发射几十瓦到接收端只剩皮瓦量级。'
      },
      {
        id: 'rain',
        term: '雨衰',
        en: 'Rain Attenuation',
        group: 'prop',
        def: '降雨对 Ku/Ka 频段信号的吸收与散射造成的附加损耗，随频率、降雨率与雨区路径长度增长。',
        unit: 'dB',
        formula: 'A = k(f) · R^α · L · 0.5 ; k(f)=0.0001·f^2.2, α=1.05（教学简化 ITU 幂律）',
        pitfall: '雨衰不是把 FSPL 改大，而是在 FSPL 之外再叠加一项；且频率越高越重——C 频段几乎可忽略，Ka 频段一场暴雨可掉十几 dB，所以高频段必须留余量或做自适应编码。',
        related: ['loss', 'link', 'mod'],
        extra: '直觉：雨滴尺寸和 Ka 波长（约 1 cm）接近，进入 Mie 散射区，散射明显；C 波段波长远大于雨滴，几乎不理它。'
      },
      {
        id: 'slant_range',
        term: '斜距与传播时延',
        en: 'Slant Range and Propagation Delay',
        group: 'prop',
        def: '地面站到卫星的视线距离；除以光速即单程传播时延，低仰角时斜距显著大于轨道高度。',
        unit: 'km / ms',
        formula: 'd = √((R_E+h)² − (R_E·cos E)²) − R_E·sin E ; τ = d/c × 1000 × hops',
        pitfall: '天顶时斜距才等于轨道高度 h；仰角降到 10° 斜距会拉长很多，时延和 FSPL 都跟着涨。把「35786 km」直接当代所有情况的 d 是典型错误。',
        related: ['delay', 'loss', 'scene3d'],
        extra: 'GEO 天顶单程约 119 ms，一次「请求 + 应答」四跳约 477 ms——打电话那半秒延迟就来自这里，不是设备慢。'
      },
      {
        id: 'doppler',
        term: '多普勒频移',
        en: 'Doppler Shift',
        group: 'prop',
        def: '卫星与地面站径向相对运动引起的接收频率偏移，接近时偏高、远离时偏低，过顶时穿过零。',
        unit: 'kHz',
        formula: 'f_d = −f · v_r / c ; v_r,max = v · R_E/(R_E+h)',
        pitfall: '不能直接拿轨道速度 v 当代入，最大视线径向速度要乘几何因子 R_E/(R_E+h)；LEO 600 km / 2 GHz 约 ±46 kHz，而 GEO 因与地面相对静止几乎为零——这是低轨接收机必须做频偏跟踪、高轨却不用太操心的根因。',
        related: ['doppler', 'scene3d', 'mod'],
        extra: '一次过境画出的是 S 形频移曲线：入境正峰、过顶归零、出境负峰，斜率最陡处在过顶附近。'
      },
      {
        id: 'polarization',
        term: '极化',
        en: 'Polarization',
        group: 'prop',
        def: '电场矢量的取向与旋向（线极化垂直/水平、圆极化左旋/右旋），是频率之外可复用的一个隔离维度。',
        unit: '—',
        formula: '交叉极化鉴别度 XPD 以 dB 计；线极化需做馈源旋转角对齐',
        pitfall: '收发极化不匹配会造成很大损耗甚至收不到；圆极化过电离层会受法拉第旋转影响，线极化则需机械调角。把「同频」当成「同信道」而忽略极化复用，会漏算一半容量。',
        related: ['system', 'beam', 'loss'],
        extra: '同一频率用左旋/右旋（或垂直/水平）各传一路，是卫星转发器常用的频率复用手段。'
      },

      /* ---------------- orbit · 轨道与星座 ---------------- */
      {
        id: 'orbit_classes',
        term: 'GEO / MEO / LEO 轨道',
        en: 'Geostationary / Medium / Low Earth Orbit',
        group: 'orbit',
        def: '按高度划分的三类轨道：LEO 约 600~1500 km、MEO 约 20000 km、GEO 35786 km 且倾角为零、位于赤道面。',
        unit: 'km',
        formula: 'T = 2π√((R_E+h)³/μ) / 60 [min] ; v = √(μ/(R_E+h))',
        pitfall: 'GEO 的「静止」是相对地面，条件是周期等于恒星日且倾角为零、轨道圆；把 24 小时太阳日当代入会算出约 35870 km 而不是 35786 km。LEO 单星覆盖小、时延低但多普勒大，GEO 覆盖广却时延高，三者没有「谁更好」，只有取舍。',
        related: ['scene3d', 'delay', 'doppler'],
        extra: '三颗 GEO 星按 120° 分布几乎能覆盖全球（除高纬极区），这也是最早商用卫星通信的骨架。'
      },
      {
        id: 'sidereal_day',
        term: '恒星日',
        en: 'Sidereal Day',
        group: 'orbit',
        def: '地球相对遥远恒星自转一周的时间，86164.0905 秒（23 小时 56 分 4 秒），是 GEO 周期必须对齐的基准。',
        unit: 's',
        formula: 'T_sidereal = 86164.0905 s ≈ 1436.07 min',
        pitfall: '它不是 24 小时（86400 s）太阳日，两者差约 236 秒、0.27%；用 86400 s 反解 GEO 半径会偏高约 80 km，周期看着「差不多」但天线就得天天追星。',
        related: ['scene3d', 'delay'],
        extra: '差的那 4 分钟是地球一边自转一边公转、每天要多转一点才能重新对准太阳造成的。'
      },
      {
        id: 'footprint',
        term: '覆盖区与最小仰角',
        en: 'Footprint and Minimum Elevation',
        group: 'orbit',
        def: '卫星在地面能服务的区域；由允许的最小仰角 E_min 决定，地心张角换算成覆盖半径。',
        unit: 'km / deg',
        formula: 'α = acos(R_E·cos E_min/(R_E+h)) − E_min ; r = R_E · α',
        pitfall: 'E_min 不是装饰参数：把它从 5° 提到 10°，覆盖圈会明显缩小但低仰角的雨衰与遮挡也好得多。有人直接用轨道高度当覆盖半径，忽略了球面几何。',
        related: ['scene3d', 'loss', 'system'],
        extra: '3D 场景里那个半透明锥体就是覆盖锥，锥底圆即地面覆盖区，锥半角来自最小仰角。'
      },

      /* ---------------- payload · 星上载荷与转发 ---------------- */
      {
        id: 'transponder',
        term: '转发器（透明 / 处理）',
        en: 'Transparent vs Regenerative Transponder',
        group: 'payload',
        def: '卫星上接收上行、变频、放大再发下行的核心载荷；透明转发只做频谱搬移与放大，处理转发会解调再生比特。',
        unit: '—',
        formula: '透明：f_down = f_up − f_LO（本振下变频，带宽与调制不变）',
        pitfall: '透明转发器把上行链路带进来的噪声一并放大下发，上行噪声在星上救不回来；因此上行要特意做足 EIRP。处理转发器能隔断上行噪声、再生干净比特，但星上复杂度与功耗高得多。',
        related: ['system', 'link'],
        extra: '这就是「上行比下行更金贵」的原因：下行可以靠加大星上 EIRP 补，上行噪声却已成定局。'
      },
      {
        id: 'hpa',
        term: 'HPA 高功率放大器',
        en: 'High Power Amplifier',
        group: 'payload',
        def: '把上行/下行射频信号放大到足以跨越几万公里链路的末级功放（星上常用 TWTA 或 SSPA）。',
        unit: 'dBW',
        formula: 'EIRP = Pt(HPA 输出) + Gt − L_feed',
        pitfall: 'HPA 接近饱和时非线性会失真、产生互调，多载波尤其明显，工程上要「回退」（output back-off）；把额定饱和功率直接当代入算 EIRP 会偏乐观。',
        related: ['system', 'link'],
        extra: '星上电力和散热都有限，HPA 往往是整星功耗大户，也是转发器 EIRP 的天花板。'
      },
      {
        id: 'lnb',
        term: 'LNB 低噪声放大下变频器',
        en: 'Low-Noise Block Downconverter',
        group: 'payload',
        def: '接收天线馈源后第一级：在尽量少引入自身噪声的前提下把微弱信号放大，并把高频下变频到便于馈线与接收机处理的中频。',
        unit: 'K / dB',
        formula: 'T_sys ≈ T_ant + T_feed + T_LNB ; G/T = G_rx − 10log₁₀(T_sys)',
        pitfall: '整机噪声系数几乎由第一级决定（Friis 公式），所以 LNB 必须放在馈源最近处；先把信号用长电缆拉下来再放大，电缆损耗会直接变成噪声温度，后面再好的放大器也补不回来。',
        related: ['system', 'beam', 'link'],
        extra: '家用「小锅」上那个挂在焦点的小盒子就是 LNB，噪声温度常标成 0.3 dB / 0.7 dB 噪声系数。'
      },
      {
        id: 'uplink_downlink',
        term: '上行 / 下行链路',
        en: 'Uplink / Downlink',
        group: 'payload',
        def: '上行是地面站发往卫星、下行是卫星发往地面站；为避免星上收发自扰，两者用不同频段且上行频率通常更高。',
        unit: 'GHz',
        formula: 'f_down = f_up − f_LO（转发器本振固定差值，如 C/Ku/Ka 各频段成对）',
        pitfall: '上下行频率不同，FSPL 也就不同（上行略大）；做链路预算必须分两段各自算，不能只算一条「平均距离」。把两段的噪声贡献混在一起，是透明转发器链路最容易算错的地方。',
        related: ['system', 'link', 'loss'],
        extra: '上行高、下行低还有个工程理由：地面站功放便宜、星上功放贵，让地面多扛一点高频损耗。'
      },

      /* ---------------- mod · 调制编码与多址 ---------------- */
      {
        id: 'fec_gain',
        term: 'FEC 编码增益',
        en: 'Forward Error Correction Coding Gain',
        group: 'mod',
        def: '信道编码在同样误码率下所节省的 Eb/N0，用冗余比特换取更低的解调门限。',
        unit: 'dB',
        formula: '所需 Eb/N0 = 未编码门限 − 编码增益（约 3~7 dB，视码型与码率）',
        pitfall: '编码增益不是白来的：码率 r<1 意味着要传更多比特，占用带宽按 1/r 增加，净信息速率不变时等效 Eb/N0 会被摊薄。只说「省了 5 dB」不提带宽代价是误读。',
        related: ['mod', 'link', 'system'],
        extra: '直觉：给每句话加几遍冗余，对方听不清也能猜回来；代价是同样时间说得更多。'
      },
      {
        id: 'shannon',
        term: '香农容量限',
        en: 'Shannon Capacity Limit',
        group: 'mod',
        def: '给定带宽与信噪比下无差错传输的理论上限，任何实际调制编码方案都只能逼近、不能越过。',
        unit: 'bps',
        formula: 'C = B · log₂(1 + S/N)',
        pitfall: '式中的 S/N 是线性比值，不是 dB；把 dB 直接代进 log₂ 会得到荒唐结果。另外它只给上限、不给实现方案，别拿它当成「这个调制能跑多快」的承诺。',
        related: ['mod', 'link'],
        extra: '把 Eb/N0 换算成频谱效率 C/B 后，能直观看到高阶调制离香农限还差几 dB，这就是编码调制设计的空间。'
      },
      {
        id: 'mod_order',
        term: '调制阶数 M',
        en: 'Modulation Order (QPSK / 8PSK / 16QAM)',
        group: 'mod',
        def: '每个符号携带的比特数 log₂M；M 越大频谱效率越高，但星座点越密、抗噪声越差。',
        unit: 'bit/symbol',
        formula: '频谱效率 η = r · log₂(M) [bps/Hz]，r 为编码码率',
        pitfall: '高阶调制不是「免费提速」：16QAM 比 QPSK 每层多 2 bit，却需要高出好几 dB 的 Eb/N0 才能维持同样误码率。链路余量不够时盲目上高阶调制，一遇雨衰就掉线。',
        related: ['mod', 'link', 'loss'],
        extra: '这也是自适应编码调制（ACM）的思路：晴天用 16QAM 冲速率，下雨自动退回 QPSK 保链路。'
      },
      {
        id: 'multiple_access',
        term: '多址 FDMA / TDMA / CDMA',
        en: 'Multiple Access (FDMA / TDMA / CDMA)',
        group: 'mod',
        def: '多个地面站共享同一转发器带宽的三种基本方式：按频率切、按时隙切、按扩频码切。',
        unit: '—',
        formula: 'FDMA：B = ΣB_i + 保护带 ; TDMA：一帧 = Σ时隙 + 保护间隔 ; CDMA：各站用正交/准正交扩频码叠加',
        pitfall: '多址解决的是「多个站共享上行」这一段，不是调制也不是复用；FDMA 要留保护带且多载波经 HPA 易生互调，TDMA 要求精确同步、有保护间隔开销，CDMA 则有远近问题需功率控制。把三者当同一个维度挑「最好」是错的。',
        related: ['delay', 'system', 'mod'],
        extra: '3D 全景图里多址标注带指向上行传播与转发器入口，就是因为它作用在多站共享那一段。'
      },

      /* ---------------- ant · 天线与波束 ---------------- */
      {
        id: 'antenna_gain',
        term: '口径增益 G',
        en: 'Parabolic Antenna Gain',
        group: 'ant',
        def: '抛物面天线把能量聚到窄波束的能力，由口径 D、波长 λ 与照射效率 η 决定。',
        unit: 'dBi',
        formula: 'G = η(πD/λ)² ; G(dBi) = 10log₁₀[η(πD/λ)²]',
        pitfall: '增益随 (D/λ)² 增长，所以频率翻倍（λ 减半）增益涨 6 dB，而不是 3 dB；η（常取 0.6 左右）代表口径照射与遮挡损失，漏掉它会高估 2 dB 以上。',
        related: ['beam', 'link'],
        extra: '同一面 1.2 m 天线，Ku 频段比 C 频段增益高约 9 dB，这就是「锅不用做很大」的原因。'
      },
      {
        id: 'beamwidth',
        term: '半功率波束宽度 θ',
        en: 'Half-Power Beamwidth',
        group: 'ant',
        def: '方向图主瓣增益下降 3 dB 处的全宽度，近似与 λ/D 成正比。',
        unit: 'deg',
        formula: 'θ ≈ 70λ/D [deg，λ 与 D 同单位]',
        pitfall: '口径越大波束越窄，增益与波束宽度由同一个 (D/λ) 决定，存在 G·θ²≈常数的取舍；波束变窄意味着指向精度要求更高，GEO 天线差 0.1° 就可能有明显指向损耗。',
        related: ['beam', 'scene3d'],
        extra: '直觉：手电筒聚得越窄、照得越远，但也越要对准——增益和「瞄准难度」是一枚硬币的两面。'
      },

      /* ---------------- ops · 测控与运维 ---------------- */
      {
        id: 'ttc',
        term: 'TT&C 测控',
        en: 'Tracking, Telemetry and Command',
        group: 'ops',
        def: '控制段对卫星做跟踪测轨、接收遥测（状态/温度/功耗）、上注遥控指令的专用链路与地面站。',
        unit: '—',
        formula: '独立于业务链路，常用单独频段与全向/宽波束天线以保证任何姿态下都通',
        pitfall: 'TT&C 是「旁挂」在业务信号链之外的控制段，不承载用户数据；把它算进端到端业务时延或容量是错的。但它一旦失效，卫星就失控，重要性不在业务链路之下。',
        related: ['system', 'scene3d'],
        extra: '3D 全景图里 TT&C 与网管中心画在控制段分区、挂在主链旁边，就是因为它不参与信源到信宿那一路。'
      },
      {
        id: 'db_pitfall',
        term: 'dB 与「3 dB 是不是 2 倍」',
        en: 'Decibel Arithmetic Pitfall',
        group: 'link',
        def: 'dB 是对数域单位，功率相加必须先回线性域；3 dB 只是 2 倍的常用近似，不是精确值。',
        unit: 'dB',
        formula: 'dbSum(3,3) = 10log₁₀(10^0.3 + 10^0.3) = 6.0103 dB ; 10log₁₀(2) = 3.0103 dB',
        pitfall: '10^0.3 = 1.9953 而不是精确 2，所以「两个 3 dB 加起来是 6 dB」只是近似；写成 6.0206 是把 3 dB 当精确 2 倍后的 20log₁₀(2)（幅度域），口径不同。功率域合路必须用 10log₁₀(Σ10^(a/10))，不能把 dB 数直接相加。',
        related: ['link', 'loss', 'mod'],
        extra: '物理核算里 dbSum(3,3) 取精确值 6.01029995664 dB，测试注释里把两种口径都写明了。'
      },

      /* ---------------- 扩充：星间/馈电链路与轨道（link / orbit） ---------------- */
      {
        id: 'isl',
        term: 'ISL 星间链路',
        en: 'Inter-Satellite Link',
        group: 'link',
        def: '星座内卫星之间直接建立的通信链路，可走激光或射频，让数据不落地就能跨星转发。',
        unit: 'Gbps / km',
        formula: '单跳时延 τ = d_ISL / c；相邻轨道面星间距随几何起伏',
        pitfall: '容易把它想成「永远比地面路由快」：星间链路要过轨道面交界处的对准与捕获，拓扑周期变化，路由切换反而可能增加抖动；只有和地面段一起规划才真的省时延。',
        related: ['link', 'delay', 'system'],
        extra: '低轨星座用它把远端数据接力到有关口站可见的卫星，减少对全球地面站的依赖。'
      },
      {
        id: 'laser_isl',
        term: '激光星间链路',
        en: 'Optical / Laser Inter-Satellite Link',
        group: 'link',
        def: '用窄束激光在星间传数据的 ISL，波长常在 1550 nm 附近，靠精密瞄准捕获跟踪建立链路。',
        unit: 'Gbps',
        formula: '波束发散角 θ ≈ λ/D_tx，比射频窄 3~4 个数量级；链路余量受指向误差主导',
        pitfall: '容易以为「束越窄越省功率所以更好」：束越窄，星间相对运动下的捕获与跟踪就越难，一点微振动就可能丢链；它省的是功率和频谱，代价是 ATP（捕获跟踪瞄准）复杂度。',
        related: ['link', 'beam', 'system'],
        extra: '窄波束还天生抗截获，这也是军事与高安全链路偏爱激光的原因之一。'
      },
      {
        id: 'feeder_link',
        term: '馈电链路',
        en: 'Feeder Link',
        group: 'link',
        def: '关口站与卫星之间承载用户业务汇聚上下的链路，区别于用户链路（用户终端到星）。',
        unit: 'GHz',
        formula: '关口站 EIRP 与 G/T 通常远高于用户终端，是全网预算里最「富裕」的一段',
        pitfall: '容易把它和用户链路混算成同一条：馈电链路一般用更高频段、更大天线、更宽带宽，两端预算完全不同；把它当用户终端的预算会高估终端能力。',
        related: ['link', 'system'],
        extra: '直觉：用户链路像「最后一公里」到手机，馈电链路像「 backbone 光缆」把流量搬回核心网。'
      },
      {
        id: 'walker',
        term: 'Walker 星座',
        en: 'Walker Constellation',
        group: 'orbit',
        def: '用「总星数/轨道面数/相位因子」三个参数描述的规则卫星星座，能保证地面覆盖均匀。',
        unit: '—',
        formula: '记法 T/P/F：T 总星数、P 轨道面数、F 相邻面相位差因子（0~P−1）',
        pitfall: '容易只数「多少颗星」就以为覆盖够：同样总星数，P 和 F 选得不同，地面间隙与最小仰角差别很大；星座设计调的是三维参数，不是一个数。',
        related: ['scene3d', 'system'],
        extra: 'GPS、Galileo 以及不少低轨宽带星座都是 Walker 或其变体，好处是覆盖随地球自转仍保持规则图样。'
      },
      {
        id: 'orbital_elements',
        term: '轨道根数',
        en: 'Orbital Elements (Keplerian Elements)',
        group: 'orbit',
        def: '六个数（半长轴、偏心率、倾角、升交点赤经、近地点幅角、真近点角）唯一确定卫星在轨道上的位置与形状。',
        unit: 'km / deg',
        formula: 'a, e, i, Ω, ω, ν；由 a 定周期 T = 2π√(a³/μ)',
        pitfall: '容易以为「高度」就能代替根数：同样高度若偏心率、倾角不同，星下点轨迹完全不同；而且根数随时刻变（ν 随时间推进），必须带历元才有意义。',
        related: ['scene3d', 'system'],
        extra: 'TLE 两行根数就是这套根数的工程编码，3D 场景里根据它推出星下点与覆盖锥。'
      },
      {
        id: 'ephemeris',
        term: '星历',
        en: 'Ephemeris',
        group: 'orbit',
        def: '按时间序列给出的卫星精确位置（有时含速度）表，供地面站算指向、多普勒与斜距。',
        unit: 'km',
        formula: '由轨道根数积分得到 r(t)；广播星历含时钟改正，精密星历精度可达厘米级',
        pitfall: '容易把「星历」和「轨道根数」当一回事：根数是参数、星历是随时间展开的位置序列；用错历元或时间系统（UTC 与 GPST 差闰秒）会让定位偏差几百米。',
        related: ['scene3d', 'doppler', 'delay'],
        extra: '导航接收机开机先解广播星历，才能把「我到几颗星的距离」解成「我在哪」。'
      },
      {
        id: 'pass_elevation_azimuth',
        term: '过境与仰角/方位角',
        en: 'Satellite Pass, Elevation and Azimuth',
        group: 'ops',
        def: '过境是卫星从升出地平面到落下的可见弧段；仰角是视线与地平面夹角，方位角是其在水平面的投影方向。',
        unit: 'deg',
        formula: 'E = asin[(r_sat·r_obs方向差)/(|r|)]；低仰角 E 小则斜距长、大气损耗大',
        pitfall: '容易用「卫星在地平线上就算可见」：E 太低时大气与遮挡损耗剧增，工程上设最小仰角 E_min；方位角随过境连续转动，地面站天线要跟踪而不只是指向固定角。',
        related: ['scene3d', 'loss', 'system'],
        extra: '3D 场景里拖动观察点，能看到过境时仰角先升后降、星下点划过一条弧，这就是过境。'
      },
      {
        id: 'station_keeping',
        term: '轨道保持与退役',
        en: 'Station Keeping and Deorbit',
        group: 'ops',
        def: '用推进器持续修正轨道以维持在标称位置（定点），寿命末期把卫星移出工作轨道或受控再入。',
        unit: 'm/s / year',
        formula: '年速度增量 Δv 预算决定推进剂装量，进而决定卫星寿命',
        pitfall: '容易以为「入轨就一劳永逸」：日月引力、地球扁率（J2）会不断摄动，GEO 星若不南北保持会漂移、倾角变大；推进剂耗尽才是寿命的真正终点，而不是设备坏了。',
        related: ['scene3d', 'system'],
        extra: '退役时把 GEO 星抬到高出几百公里的「坟墓轨道」，是给后来者腾出宝贵的轨位。'
      },
      {
        id: 'space_debris',
        term: '空间碎片',
        en: 'Space Debris',
        group: 'ops',
        def: '在轨失效卫星、火箭残骸与碰撞碎片等无控物体，是低轨与 GEO 带上的碰撞风险源。',
        unit: '个 / km²',
        formula: '碰撞风险随通量Φ×截面积×暴露时间增长（Kessler 综合征）',
        pitfall: '容易只担心「大碎片」：厘米级碎片就足以击穿太阳能板、毫米级会打坏设备，而它们小到无法追踪规避；风险是「数量 × 相对速度」，不是单看大小。',
        related: ['scene3d', 'system'],
        extra: '一次在轨碰撞会制造更多碎片、再引发更多碰撞，这就是会自我放大的 Kessler 效应。'
      },

      /* ---------------- 扩充：传播与可用（prop） ---------------- */
      {
        id: 'xpd',
        term: 'XPD 交叉极化鉴别度',
        en: 'Cross-Polarization Discrimination',
        group: 'prop',
        def: '同频正交极化两路信号间，主极化功率与泄漏过来的交叉极化功率之比，衡量极化复用隔离好坏。',
        unit: 'dB',
        formula: 'XPD = 10log₁₀(P_主极化 / P_交叉极化)',
        pitfall: '容易觉得「极化正交就完全隔离」：天线 imperfections、雨滴的非球形散射、法拉第旋转都会把能量漏到正交极化，XPD 有限的；雨衰越重 XPD 越差，所以复用容量在暴雨时会缩水。',
        related: ['beam', 'loss', 'link'],
        extra: '极化复用能让同一频带传两路，容量接近翻倍，代价就是接收端要靠 XPD 把它们分开。'
      },
      {
        id: 'faraday_rotation',
        term: '法拉第旋转',
        en: 'Faraday Rotation',
        group: 'prop',
        def: '线极化波穿过电离层时，在地磁场作用下极化面发生的旋转，低频段（L/S）尤其明显。',
        unit: 'deg',
        formula: '旋转角 ∝ 电子总含量 TEC × 地磁场 / f²，随频率平方反比衰减',
        pitfall: '容易以为「所有频段都要担心」：它按 1/f² 衰减，L 波段能转几十度、Ku/Ka 几乎可忽略；因此低频星地链路常改用圆极化来免疫，而不是硬去补偿旋转角。',
        related: ['loss', 'link'],
        extra: '直觉：电离层像一块随磁场扭转的「偏振糖纸」，线极化的方向被拧动，圆极化却不受影响。'
      },
      {
        id: 'scintillation',
        term: '电离层闪烁',
        en: 'Ionospheric Scintillation',
        group: 'prop',
        def: '电离层电子密度不规则体使信号幅度与相位快速起伏的现象，赤道与高纬地区、傍晚后更常见。',
        unit: 'dB',
        formula: '幅度闪烁常用 S4 指数（0~1）度量，S4 越大起伏越剧烈',
        pitfall: '容易把它当「另一种雨衰」慢慢补：闪烁是秒级到分钟级的快起伏，靠固定链路余量补不住，且低频、低仰角更严重；工程上要靠交织、分集和自适应机制扛。',
        related: ['loss', 'link', 'mod'],
        extra: '它和雨衰叠加时才最棘手——一个快、一个慢，链路预算要分别留账。'
      },
      {
        id: 'tropo_iono',
        term: '对流层与电离层影响',
        en: 'Tropospheric and Ionospheric Effects',
        group: 'prop',
        def: '对流层（约 0~12 km）带来气体吸收、雨衰与折射，电离层（约 60~1000 km）带来色散、延迟与闪烁。',
        unit: 'dB / ns',
        formula: '对流层：气体 + 云雨衰减；电离层：群时延 ∝ TEC/f²（一阶色散项）',
        pitfall: '容易把两者混为一谈：对流层损耗随频率升高而增（雨衰主导高频），电离层色散却随频率升高而减；一个补余量、一个靠双频校正，对策完全不同。',
        related: ['loss', 'delay', 'link'],
        extra: '低频看电离层脸色、高频看天气脸色，中间 Ku/Ka 频段则两头都要兼顾。'
      },
      {
        id: 'availability_diversity',
        term: '链路可用性与分集',
        en: 'Link Availability and Diversity',
        group: 'prop',
        def: '可用性是链路满足门限的时间占比；分集用多条独立路径（站点/频率/极化）降低同时失效的概率。',
        unit: '%',
        formula: '不可用度 ≈ 各独立路径不可用度之积；站点分集要求两站降雨事件不相关（相距数十 km）',
        pitfall: '容易把「99.9%」当「全年不停」：0.1% 不可用就是一年约 8.8 小时中断；而且两站挨太近会同时下雨，分集形同虚设，必须拉开到降雨不相关的距离。',
        related: ['loss', 'link', 'system'],
        extra: '电信级常要 99.99%（约 53 分钟/年），光靠加功率补不了雨衰，得靠站点分集。'
      },
      {
        id: 'sun_outage',
        term: '日凌',
        en: 'Sun Outage / Sun Transit',
        group: 'prop',
        def: '春分、秋分前后太阳、卫星、地面站排成一线，太阳强噪声淹没卫星信号造成短时中断。',
        unit: '天 / 次',
        formula: '发生在太阳赤纬与星下点纬度一致的几天，每天持续数分钟到十余分钟',
        pitfall: '容易以为是设备故障去排查：日凌是每年可预报的天文现象，同频段的地面站会同时受影响；它不损坏硬件，等太阳移开角距就恢复。',
        related: ['loss', 'link', 'system'],
        extra: '可以提前算出窗口，提前切换备用星或备站，把影响安排在低话务时段。'
      },

      /* ---------------- 扩充：链路预算与增益（link） ---------------- */
      {
        id: 'upc',
        term: 'UPC 上行功率控制',
        en: 'Uplink Power Control',
        group: 'link',
        def: '地面站根据上行链路衰耗（主要是雨衰）动态提高发射功率，以维持卫星接收端电平稳定。',
        unit: 'dB',
        formula: '补偿量 ≈ 上行雨衰增量，受地面站最大 EIRP 与功放回退限制',
        pitfall: '容易以为「衰多少补多少、无限补」：功放有饱和上限，越接近饱和非线性互调越严重，回退又吃掉功率；补过头还会对其他用户造成干扰，必须闭环且有限幅。',
        related: ['link', 'loss', 'system'],
        extra: '因为透明转发器救不回上行噪声，把上行在地面上「补够」比事后补救划算得多，这是 UPC 的意义。'
      },
      {
        id: 'bdp',
        term: 'BDP 时延带宽积',
        en: 'Bandwidth-Delay Product',
        group: 'link',
        def: '链路在往返时延窗口内可容纳的未确认数据量，决定「管道」里能同时塞多少比特。',
        unit: 'bit',
        formula: 'BDP = 带宽(Bbps) × 往返时延 RTT(s)',
        pitfall: '容易只盯带宽以为「带宽大就快」：GEO 单程约 119 ms，RTT 约 240 ms，1 Gbps 链路的 BDP 约 30 MB；TCP 发送窗小于 BDP 时管道填不满，带宽再高也跑不满。',
        related: ['delay', 'link', 'system'],
        extra: '高时延卫星网要调大 TCP 窗口或做 PEP（协议加速），就是为了让飞行中的数据量匹配 BDP。'
      },

      /* ---------------- 扩充：调制编码与多址（mod） ---------------- */
      {
        id: 'acm',
        term: 'ACM 自适应编码调制',
        en: 'Adaptive Coding and Modulation',
        group: 'mod',
        def: '接收端把信道质量反馈给发送端，实时切换调制阶数与编码率，在链路变化时尽量保持连通与吞吐。',
        unit: '—',
        formula: '按实测 C/N₀ 选 MODCOD：晴天高阶高速率、雨天低阶低速率',
        pitfall: '容易以为 ACM 能「消灭雨衰」：它只是牺牲速率换连通，速率会随天气掉下来；而且反馈回路有时延，快衰落（如闪烁）下来不及跟上。',
        related: ['mod', 'link', 'loss'],
        extra: 'DVB-S2X 的卖点之一就是把 ACM 粒度做细，让每一档信噪比都有合适模式可用。'
      },
      {
        id: 'modcod',
        term: 'MODCOD 调制编码组合',
        en: 'Modulation and Coding Combination',
        group: 'mod',
        def: '一对确定的「调制阶数 + 前向纠错码率」，是 DVB-S2/S2X 里调度链路的基本模式单元。',
        unit: '—',
        formula: '频谱效率 η = r · log₂(M)；不同 MODCOD 对应不同 Eb/N0 门限',
        pitfall: '容易只看调制阶数就判断好坏：同一个 16QAM 配 1/2 还是 3/4 码率，门限与速率差很多；真正决定性能的是 MODCOD 这一整对，不是单独的 M。',
        related: ['mod', 'link'],
        extra: 'ACM 切换时，本质上就是在预定义的一张 MODCOD 表里按信噪比挑一行。'
      },
      {
        id: 'ldpc_turbo_polar',
        term: 'LDPC / Turbo / Polar 码',
        en: 'LDPC / Turbo / Polar Codes',
        group: 'mod',
        def: '三类逼近香农限的现代纠错码：LDPC 靠稀疏校验矩阵、Turbo 靠并行级联、Polar 靠信道极化。',
        unit: 'dB',
        formula: '同码率下编码增益约 5~7 dB；DVB-S2 用 LDPC+BCH，5G 控制信道用 Polar',
        pitfall: '容易觉得「码越新越好、能无限逼近香农限」：越接近限，译码迭代次数和时延越大，存在纠错性能与实现复杂度的取舍；选码要看标准场景而非单看 gain。',
        related: ['mod', 'link'],
        extra: 'LDPC 已成为卫星通信主流（DVB-S2/X、CCSDS 都采用），Polar 则在 5G 控制面大放异彩。'
      },
      {
        id: 'interleave_soft',
        term: '交织与软判决',
        en: 'Interleaving and Soft Decision',
        group: 'mod',
        def: '交织把相邻比特打散以对抗突发错误；软判决把「可信度」而非硬 0/1 交给译码器。',
        unit: '—',
        formula: '软判决相对硬判决可多约 2 dB 增益；交织深度换突发容错与附加时延',
        pitfall: '容易只加纠错码却不交织：遇到雨衰造成的成片突发错误，码字会集中超纠错能力；但交织越深时延越大，实时业务不能无限加深。软判决的关键「为什么强」是保留了可信度信息，硬判决把它扔掉了。',
        related: ['mod', 'delay'],
        extra: '直觉：把鸡蛋分到不同篮子（交织），再告诉接收端「这个蛋有几成把握」（软判决），译码就稳得多。'
      },
      {
        id: 'ber_fer',
        term: 'BER 与 FER',
        en: 'Bit Error Rate / Frame Error Rate',
        group: 'mod',
        def: 'BER 是出错比特占比，FER 是出错帧占比；FER 通常远大于 BER，因为一帧里错一个比特就算坏帧。',
        unit: '—',
        formula: 'FER ≈ 1 − (1 − BER)^N_frame；一帧 N 比特越多，FER 越高',
        pitfall: '容易把 BER=10⁻⁶ 当成「几乎不丢包」：若一帧 1500 字节，FER ≈ 1.2%，视频仍会花屏；衡量业务质量要看 FER/PER，而不是只看 BER。',
        related: ['mod', 'link'],
        extra: '所以链路设计常给 BER 定很严的目标，就是为了把上层 FER 压到可接受。'
      },
      {
        id: 'sync_acquisition',
        term: '捕获与同步',
        en: 'Acquisition and Synchronization',
        group: 'mod',
        def: '接收机先从未知频偏/相位中捕获信号，再维持载波、定时与帧同步，才能正确解调。',
        unit: 's / Hz',
        formula: '捕获时间随搜索频偏范围与积分时间增长；锁相环带宽决定跟踪与噪声的取舍',
        pitfall: '容易以为「有信号就能解」：低轨多普勒频偏达 ±几十 kHz，若捕获范围不够或扫频太慢，过境期间根本锁不上；环带宽太宽噪声大、太窄又跟不上变化。',
        related: ['doppler', 'mod'],
        extra: '前导序列（preamble）就是给捕获用的「握手信号」，先对齐再传真正数据。'
      },
      {
        id: 'near_far',
        term: '远近效应',
        en: 'Near-Far Effect',
        group: 'mod',
        def: 'CDMA 中近处强用户的信号会淹没远处弱用户，因为扩频码不完全正交，需精确功率控制才能共存。',
        unit: 'dB',
        formula: '要求各用户到达接收机的功率近似相等；功率控制精度直接决定系统容量',
        pitfall: '容易以为「扩频码正交就互不干扰」：上行异步到达时码不再严格正交，近端大功率用户的泄漏就成了远端用户的噪声；这正是 CDMA 必须做闭环功控的原因。',
        related: ['mod', 'system'],
        extra: '它解释了为什么 CDMA 系统「功率控制就是容量」——控不好，一个手机就能压垮一整个小区。'
      },
      {
        id: 'guard_intervals',
        term: '保护间隔与保护带',
        en: 'Guard Interval / Guard Band',
        group: 'mod',
        def: 'TDMA 时隙之间留的时间空隙、FDMA 载波之间留的频率空隙，用来吸收定时误差与滤波滚降。',
        unit: 'ms / kHz',
        formula: 'TDMA 保护间隔 ≥ 传播时延差 + 同步抖动；FDMA 保护带 ≥ 滤波器过渡带',
        pitfall: '容易把保护间隔当「纯浪费」想删掉：没有它，相邻时隙的突发信号因传播时延不同会重叠、相邻载波会因滤波器滚降互相串扰；它是可靠性的必要开销。',
        related: ['mod', 'delay'],
        extra: 'OFDM 里的循环前缀也是一种保护间隔，用来对抗多径造成的符号间干扰。'
      },
      {
        id: 'dvb_s2x',
        term: 'DVB-S2X',
        en: 'Digital Video Broadcasting — Satellite 2 Extensions',
        group: 'mod',
        def: 'DVB-S2 的扩展标准，加入更细的 MODCOD、更高阶调制与更好的滚降，提升卫星链路频谱效率。',
        unit: '—',
        formula: '支持 0.05~0.35 滚降系数；MODCOD 更密集便于 ACM 精细适配',
        pitfall: '容易把它当「又发明了一套新调制」：S2X 是 S2 的增强而非替代，核心仍是 LDPC+BCH 与 ACM，主要提升在更细的模式粒度和更窄的滚降；别把回退兼容当成零成本升级。',
        related: ['mod', 'link'],
        extra: '更细的 MODCOD 阶梯让 ACM 在雨衰变化时能「小步快跑」，而不是大档位跳变浪费容量。'
      },
      {
        id: 'ccsds',
        term: 'CCSDS',
        en: 'Consultative Committee for Space Data Systems',
        group: 'mod',
        def: '空间数据系统咨询委员会制定的一套星地数据传输与帧格式标准，广泛用于深空与航天任务。',
        unit: '—',
        formula: '规定包头、纠错（如 LDPC）、帧结构与信道编码，保证不同机构设备互操作',
        pitfall: '容易把它和 DVB-S2 当成同一体系的两套「 competitor」：CCSDS 面向航天/深空、强调互操作与远距离低信噪比，DVB-S2 面向广播宽带；帧格式和场景不同，不能混用。',
        related: ['mod', 'system'],
        extra: '深空探测器动辄几亿公里，CCSDS 的强纠错与小帧格式正是为那种极端链路设计的。'
      },

      /* ---------------- 扩充：天线与波束（ant） ---------------- */
      {
        id: 'phased_array',
        term: '相控阵与波束赋形',
        en: 'Phased Array and Beamforming',
        group: 'ant',
        def: '用大量小阵元按特定相位叠加，无需机械转动就能把波束指向任意方向或塑形成所需覆盖。',
        unit: 'deg / dBi',
        formula: '阵元间距 d ≈ λ/2 避免栅瓣；指向角由相邻阵元相位差 Δφ = 2πd·sinθ/λ 决定',
        pitfall: '容易以为「移相就能指哪打哪、没有代价」：阵元间距超过 λ/2 会出现栅瓣（把能量射到错误方向），而且波束扫描越偏离法线增益越低、波束越宽；扫描范围是有限的。',
        related: ['beam', 'scene3d'],
        extra: '低轨用户终端要在卫星快速移动中保持对准，相控阵电子扫描比机械转盘快得多。'
      },
      {
        id: 'digital_beamforming',
        term: '数字波束形成 DBF',
        en: 'Digital Beamforming',
        group: 'ant',
        def: '在每个阵元（或子阵）后接独立接收通道并数字化，再用数字加权合成多个可同时指向的波束。',
        unit: '—',
        formula: '各阵元采样乘复权重 w_i 后求和：y = Σ w_i·x_i；权重决定指向与零陷',
        pitfall: '容易觉得「数字波束就是多接几个天线」：真正的 DBF 要求通道间幅相校准一致，否则旁瓣抬高、零陷变浅；每通道一套 ADC 也带来功耗与数据量，星上资源有限。',
        related: ['beam', 'system'],
        extra: 'DBF 能「一边跟踪多个用户、一边在干扰方向形成零陷」，这是模拟波束很难做到的。'
      },
      {
        id: 'multi_beam_reuse',
        term: '多波束与频率复用',
        en: 'Multi-Beam and Frequency Reuse',
        group: 'ant',
        def: '用多个窄波束分别覆盖不同区域，并在空间隔离的波束间重复使用同一频段以提升系统容量。',
        unit: '—',
        formula: '系统容量 ≈ 单波束容量 × 频率复用次数；复用距离由波束间隔离（旁瓣/XPD）决定',
        pitfall: '容易以为「波束越多容量线性涨」：波束间旁瓣重叠会造成同频干扰，复用越密隔离越差；容量提升有上限，要靠波束间隔离与极化复用共同保证。',
        related: ['beam', 'link'],
        extra: '高通量卫星（HTS）就是靠几十上百个多波束 + 多次频率复用，把容量做到传统广域波束的几十倍。'
      },

      /* ---------------- 扩充：星上载荷与转发（payload） ---------------- */
      {
        id: 'obo_papr',
        term: 'OBO 回退与 PAPR 峰均比',
        en: 'Output Back-Off and Peak-to-Average Power Ratio',
        group: 'payload',
        def: 'PAPR 是信号峰值功率与平均功率之比；OBO 是为避免功放非线性失真，把工作点从饱和点退回的分贝数。',
        unit: 'dB',
        formula: 'OBO = P_sat − P_out；高峰均比（OFDM 可达 10 dB+）要求更大回退',
        pitfall: '容易把「回退越多越安全」当好事：回退越大功放效率越低、星上又费电又发热；但回退不足会让峰值进饱和、产生互调与频谱再生。关键「为什么」是多载波信号峰值叠加强，平均功率不高但瞬时很高。',
        related: ['system', 'link'],
        extra: '直觉：功放像水管，平时细流、偶尔洪峰；管子得按洪峰留余量，否则溢出来（失真）就串到别的频道。'
      },
      {
        id: 'local_oscillator',
        term: '本振与变频',
        en: 'Local Oscillator and Frequency Conversion',
        group: 'payload',
        def: '本振提供稳定参考频率，与输入信号混频把频谱搬移（下变频到中频或上变频到射频）。',
        unit: 'GHz',
        formula: 'f_IF = |f_RF − f_LO|；镜像频率 f_RF ± 2f_IF 需用滤波或镜像抑制',
        pitfall: '容易以为「变频只是挪个频率、信号不变」：本振的相位噪声会叠加到信号上，镜频干扰若不抑制会一起混进中频；本振不稳还会造成频偏，低轨多普勒本就大，雪上加霜。',
        related: ['system', 'mod'],
        extra: '转发器本振固定差值决定上下行频 pairing（如 Ku 上行 14 GHz、下行 12 GHz），这是频段成对出现的根因。'
      },
      {
        id: 'diplexer',
        term: '双工器',
        en: 'Diplexer / Duplexer',
        group: 'payload',
        def: '让收发共用一副天线的器件，靠频率选择性把发射与接收通路隔开，防止高功率发射灌进灵敏接收机。',
        unit: 'dB / MHz',
        formula: '收发隔离度 = 发射端到接收端的抑制，通常需数十 dB',
        pitfall: '容易把它当「简单的三通接头」：隔离度不够时，发射机的强信号会阻塞甚至烧毁 LNB；而且它插损会同时影响收发预算，隔离、插损、带宽三者要一起权衡。',
        related: ['system', 'link'],
        extra: 'FDD 系统靠双工器实现「同一时刻收和发」，与 TDD 靠时间错开是两种不同思路。'
      },
      {
        id: 'waveguide_feed',
        term: '波导与馈源',
        en: 'Waveguide and Feed Horn',
        group: 'ant',
        def: '波导是约束高频电磁波沿路径传输的金属管；馈源（喇叭）在天线焦点处把波照射到反射面并收集回波。',
        unit: 'dB / cm',
        formula: '波导尺寸决定可传模式与截止频率；馈源照射效率影响天线增益 η',
        pitfall: '容易觉得「馈线只是根管子、损耗可忽略」：频率越高波导越小、加工与接头精度要求越苛刻，一点间隙就漏能、进水更糟；馈源没对准焦点会显著降低增益并抬高旁瓣。',
        related: ['beam', 'link'],
        extra: '高频段常说「馈源是天线的心脏」——它决定能量能不能高效地送上反射面、再聚成波束。'
      },

      /* ---------------- 扩充：时延与其他（delay / ops） ---------------- */
      {
        id: 'g114',
        term: 'G.114 时延标准',
        en: 'ITU-T G.114 Delay Recommendation',
        group: 'ops',
        def: 'ITU-T 关于语音单向时延的建议：150 ms 以内通常可接受，超过 400 ms 通话体验明显变差。',
        unit: 'ms',
        formula: 'GEO 单程传播约 119 ms，一跳已接近 150 ms 门限；四跳约 477 ms 远超 400 ms',
        pitfall: '容易把「GEO 一跳 119 ms」当成全部时延：它只是传播时延，加上编码、排队、处理才是一向时延；GEO 打电话的「可感知延迟」正是传播时延已吃掉大半预算，加上处理就超标。',
        related: ['delay', 'system'],
        extra: '这就是为什么低轨星座对实时语音/游戏有吸引力——把传播时延从百毫级降到几十毫级。'
      },
      {
        id: 'doppler_search',
        term: '多普勒搜索',
        en: 'Doppler Search / Frequency Acquisition',
        group: 'ops',
        def: '接收机在未知频偏范围内分段试探、找到并锁定实际多普勒频偏的捕获过程。',
        unit: 'kHz',
        formula: 'LEO 过境频偏约 ±几十 kHz；搜索步长需小于捕获环带宽',
        pitfall: '容易以为「搜得越快越好」：积分时间太短 detects不到弱信号、太长又跟不上频率变化率（多普勒变化率大）；步长过大直接漏锁，过境只有几分钟，搜索策略直接决定能否用上这颗星。',
        related: ['doppler', 'mod'],
        extra: '有星历的话可以预判频移曲线、缩小搜索范围，所以星历越准，捕获越快。'
      },
      {
        id: 'vsat',
        term: 'VSAT 甚小口径终端',
        en: 'Very Small Aperture Terminal',
        group: 'ops',
        def: '用约 0.6~2.4 米小天线的卫星地面终端，广泛部署在银行、加油站、偏远站点。',
        unit: 'm',
        formula: '天线小 → G/T 低 → 常靠较高 EIRP 的星与低效但稳健的 MODCOD 补偿',
        pitfall: '容易把 VSAT 当「便宜就能到处用」：小天线增益与 G/T 都低、波束宽易受干扰，链路余量天生紧张；它适合低速率、广覆盖场景，不是高速主干的替代。',
        related: ['system', 'link'],
        extra: 'VSAT 网络的星形拓扑（大量小站对一个 Hub）正是靠中心站的大天线与大功率把小站的短板补起来。'
      },
      {
        id: 'gateway',
        term: '关口站 / 网关',
        en: 'Gateway / Hub Earth Station',
        group: 'ops',
        def: '连接卫星网络与地面核心网的大型地面站，负责用户业务的汇聚、馈电链路收发与协议转换。',
        unit: '—',
        formula: '关口站 EIRP 与 G/T 高，常配大天线、多功放与站点分集',
        pitfall: '容易把关口站和用户终端画成同一类节点：关口站是网络侧枢纽、能力远高于终端；同一颗星下，用户走用户链路、关口走馈电链路，两段预算和频段都不同。',
        related: ['system', 'link'],
        extra: '低轨星座要在全球布不少关口站，还要考虑用户星可见时是否恰好也有关口可见——这直接影响服务可用性。'
      },
      {
        id: 'pingpong',
        term: '乒乓切换',
        en: 'Ping-Pong Handover',
        group: 'ops',
        def: '终端在两颗星（或两个波束）覆盖边界因信号波动反复来回切换的现象。',
        unit: '次 / s',
        formula: '由切换门限与迟滞（hysteresis）决定：迟滞太小易抖，太大则切得晚',
        pitfall: '容易以为「信号一差就立刻切最好」：没有迟滞和驻留时间，边界处的快衰落会让终端在两星间来回横跳，反而增加中断与信令开销；切太晚又会掉链，需要权衡。',
        related: ['beam', 'delay', 'system'],
        extra: '直觉：像进电梯时手机在两家运营商间反复跳——设个「黏住当前」的迟滞就稳了。'
      }
    ]
  };

  return api;
});
