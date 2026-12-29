// Bilingual article comparisons. Only records with a verified reference number have a ref field.
const firstPaper={title:"Exploration of Device-Free Sensing Ability Based on Bluetooth 6.0 Channel Sounding",doi:'10.1145/3714394.3754369'};
const readings=[
{
  "id": "cage",
  "title": "Outdoor Motion Sensing Using Bluetooth Channel Sounding: A Case Study for Cage Monitoring",
  "meta": "Wu, Ikeda & Yomo · IEEE Wireless Communications Letters · Vol. 16, 66–70 (2027)",
  "doi": "10.1109/LWC.2026.3762224",
  "ref": 8,
  "focus": [
    "Outdoor cage monitoring",
    "户外笼舍监测"
  ],
  "method": [
    "Changes in Bluetooth CS phase feed a random forest that decides when movement inside a wildlife cage should trigger a camera. The authors compare false triggers with an RSSI approach.",
    "研究用蓝牙 CS 相位变化训练随机森林，判断野生动物笼舍内有无运动、何时触发相机，并与基于接收信号强度（RSSI）的误触发情况对照。"
  ],
  "difference": [
    "A camera needs an event decision. A gesture study must also preserve the order of motion, pauses and reversals. Our IPT analysis checks those details within one event.",
    "相机触发关注“有没有动”。IPT 手势研究还要保留同一事件内部的运动顺序，才能区分一次推拉、中间停顿和连续折返。"
  ]
},
{
  "id": "falls",
  "title": "Exploring the Feasibility of Fall Detection Using Bluetooth Low Energy Channel Sounding in Residential Environments",
  "meta": "Paulikas & Paulikienė · Sensors · 2026",
  "doi": "10.3390/s26061930",
  "ref": 23,
  "focus": [
    "Residential fall detection",
    "室内跌倒检测"
  ],
  "method": [
    "Two BLE devices produce a time series of distance estimates. A classifier uses features of short windows to separate falls from other activities.",
    "两台蓝牙设备输出连续距离估计，研究者从滑窗中提取时序特征，用分类器区分跌倒与其他活动。"
  ],
  "difference": [
    "We keep complex observations at individual frequencies. The question is whether two movements within the same broad range peak still differ in rhythm or rotation.",
    "我们保留逐频点复数观测，检查两个动作即使位于同一个距离主瓣内，节律或旋向是否仍有差别。"
  ]
},
{
  "id": "hardware",
  "title": "On the Performance and Security of Bluetooth Channel Sounding",
  "meta": "Seo & Joo · IEEE Access · 2026",
  "doi": "10.1109/ACCESS.2026.3711332",
  "ref": 30,
  "focus": [
    "Device and deployment effects",
    "器件与部署条件"
  ],
  "method": [
    "The authors evaluate ranging performance on commercial Bluetooth CS devices and study how implementation and deployment affect distance readings.",
    "作者在多种商用蓝牙 CS 设备上评估测距表现，考察器件实现和部署条件对距离读数的影响。"
  ],
  "difference": [
    "For sensing, the devices stay fixed while a person moves. Our comparisons must still separate changes caused by configuration, such as tone coverage, from those caused by motion.",
    "感知实验固定设备、让人运动。对照硬件时，仍需把采集配置引起的频点覆盖变化与人体运动引起的信道变化分开。"
  ]
},
{
  "id": "nakata25",
  "title": "A Preliminary Study on Estimating Human Respiration Rate with Bluetooth Channel Sounding",
  "meta": "Nakata et al. · IEICE Technical Report CS2025-26 · 2025",
  "url": "https://ken.ieice.org/ken/paper/202507110clj/eng/",
  "focus": [
    "Choosing a channel for rate estimation",
    "选一个频点估计呼吸率"
  ],
  "method": [
    "The authors resample irregular CS phase measurements, rank channels by respiratory energy ratio and locate the spectral peak on a selected channel.",
    "对不等间隔的 CS 相位序列重采样，按呼吸频段能量比选出信道，再用频谱主峰估计呼吸率。"
  ],
  "difference": [
    "BreatheCS uses the energy concentration to weight many tones. It then compares an amplitude candidate with a composite-phase candidate in each window.",
    "BreatheCS 用频带能量集中度为多个频点加权，再逐窗比较幅值和合成相位两个候选。"
  ]
},
{
  "id": "nakata26",
  "title": "Autocorrelation-Based Respiratory Rate Estimation Using Bluetooth Channel Sounding",
  "meta": "Nakata et al. · IEICE Technical Report CS2026-27 · 2026",
  "url": "https://ken.ieice.org/ken/paper/20260710mcwa/eng/",
  "focus": [
    "From two endpoints to one period",
    "由双端观测估计周期"
  ],
  "method": [
    "The follow-up combines initiator and reflector I/Q, removes drift and spikes, selects channels and estimates breathing rate by autocorrelation in a vehicle.",
    "后续研究合并发起端和反射端的 I/Q，抑制漂移与尖峰，筛选信道，在真实车内用自相关估计呼吸率。"
  ],
  "difference": [
    "Both studies use two endpoints. We keep their amplitudes separate alongside composite phase and evaluate waveform recovery against a belt as well as rate error.",
    "双方都使用双端观测。我们另保留两端各自的幅值，与合成相位共同分析，并用呼吸带分别检验波形恢复和频率误差。"
  ]
},
{
  "id": "blue",
  "title": "Bluebreathe: A Bluetooth Based Human Respiration Monitoring System",
  "meta": "Tian et al. · APMC · 2023",
  "doi": "10.1109/APMC57107.2023.10439758",
  "focus": [
    "Bluetooth before CS",
    "CS 出现之前的蓝牙呼吸研究"
  ],
  "method": [
    "Bluebreathe explored human respiration monitoring with Bluetooth before the standardization of Bluetooth 6.0 Channel Sounding.",
    "Bluebreathe 在蓝牙 6.0 信道探测标准推出前就已探索用蓝牙监测人体呼吸。"
  ],
  "difference": [
    "The narrower question in BreatheCS is how to use standard bidirectional, multi-frequency CS measurements for two outputs.",
    "BreatheCS 具体研究如何利用标准 CS 的双向多频点测量，同时获得呼吸率和波形。"
  ]
},
{
  "id": "phasebeat",
  "title": "PhaseBeat: Exploiting CSI Phase Data for Vital Sign Monitoring with Commodity WiFi Devices",
  "meta": "Wang, Yang & Mao · IEEE ICDCS · 2017",
  "doi": "10.1109/ICDCS.2017.206",
  "focus": [
    "Removing phase disturbances",
    "抑制相位扰动"
  ],
  "method": [
    "PhaseBeat takes differences between Wi-Fi channel state information (CSI) phases at two receive antennas to suppress shared phase disturbances.",
    "PhaseBeat 计算两根接收天线之间的 Wi-Fi 信道状态信息（CSI）相位差，以抵消共同的相位扰动。"
  ],
  "difference": [
    "Our phase observations come from opposite directions of an exchange. Multiplying the two complex PCTs cancels opposing oscillator offsets.",
    "我们的相位来自同一次交换的两个方向。两端复数相位校正项（PCT）相乘，可以抵消方向相反的本振偏差。"
  ]
},
{
  "id": "fullbreathe",
  "title": "FullBreathe: Full Human Respiration Detection Exploiting Complementarity of CSI Phase and Amplitude of WiFi Signals",
  "meta": "Zeng et al. · ACM IMWUT · 2018",
  "doi": "10.1145/3264958",
  "focus": [
    "When one observation fades",
    "一个观测变弱时"
  ],
  "method": [
    "FullBreathe uses the conjugate product of two antennas’ CSI. Amplitude and phase can respond differently at the same position, helping cover blind spots.",
    "FullBreathe 将两根天线的 CSI 共轭相乘，借助幅相对同一位置的不同敏感性，缓解感知盲区。"
  ],
  "difference": [
    "Our moving-plate study examines a different set of observations at each frequency, namely the two endpoint amplitudes and the composite phase.",
    "我们的滑轨实验在各频点分别观察两端幅值和合成相位，检查金属板改变起点后哪种观测仍保留节律。"
  ]
},
{
  "id": "farsense",
  "title": "FarSense: Pushing the Range Limit of WiFi-Based Respiration Sensing with CSI Ratio of Two Antennas",
  "meta": "Zeng et al. · ACM IMWUT · 2019",
  "doi": "10.1145/3351279",
  "focus": [
    "Choosing a complex representation",
    "选择复数表示"
  ],
  "method": [
    "FarSense forms a ratio of Wi-Fi CSI from two antennas and analyzes changes in the complex plane to extend breathing detection range.",
    "FarSense 对两根天线的 Wi-Fi CSI 取比值，利用复平面上的变化扩大呼吸感知范围。"
  ],
  "difference": [
    "The ratio and our bidirectional product use different physical references. Their phases cannot be interpreted with the same path-length model without checking the geometry.",
    "天线比值和双向乘积采用不同的物理参考。把复平面上的旋转解释成路径长度变化前，需要分别核对传播几何。"
  ]
},
{
  "id": "sleep",
  "title": "WiFi-Sleep: Sleep Stage Monitoring Using Commodity Wi-Fi Devices",
  "meta": "Yu et al. · IEEE Internet of Things Journal · 2021",
  "doi": "10.1109/JIOT.2021.3068798",
  "focus": [
    "Aligning before summation",
    "相加前如何对齐"
  ],
  "method": [
    "WiFi-Sleep uses quality weights and principal component analysis (PCA) to correct opposite subcarrier polarities when recovering breathing for sleep staging.",
    "WiFi-Sleep 为睡眠分期提取呼吸信号，通过质量加权和主成分分析（PCA）校正不同子载波的极性翻转。"
  ],
  "difference": [
    "A sign flip only compensates a half-cycle shift. Our waveform branch estimates a continuous phase offset per window. The rate branch combines magnitude spectra directly.",
    "符号翻转只能补偿半周期偏移。我们的波形分支逐窗估计连续相位差，呼吸率分支则直接合并幅度谱。"
  ]
},
{
  "id": "posfree",
  "title": "Position-Free Breath Detection During Sleep via Commodity WiFi",
  "meta": "Zhuo et al. · IEEE Sensors Journal · 2023",
  "doi": "10.1109/JSEN.2023.3309839",
  "focus": [
    "Sensitivity to position",
    "睡姿与位置变化"
  ],
  "method": [
    "Position-Free combines amplitude and phase of a CSI ratio with PCA and variational mode decomposition to extract breathing during sleep.",
    "Position-Free 从 CSI 比值提取幅值和相位，结合 PCA 和变分模态分解提取睡眠呼吸信号。"
  ],
  "difference": [
    "Our Pos-Free (PCA) comparison adapts the PCA step to CS data. Its error reflects this implementation on our recordings, not the performance of the original Wi-Fi system.",
    "结果图中的 Pos-Free（PCA）将 PCA 环节适配到 CS 数据。误差仅描述该实现对本批记录的处理效果，不能据此评价原 Wi-Fi 系统。"
  ]
},
{
  "id": "cless",
  "title": "A Contactless Breathing Pattern Recognition System Using Deep Learning and WiFi Signal",
  "meta": "Fan et al. · IEEE Internet of Things Journal · 2024",
  "doi": "10.1109/JIOT.2024.3386645",
  "focus": [
    "Selecting a breathing waveform",
    "选择呼吸波形"
  ],
  "method": [
    "Fan and colleagues combine subcarriers using a breathing-to-noise ratio and choose an amplitude or phase waveform for breathing-pattern recognition.",
    "Fan 等按呼吸信号与噪声之比融合子载波，再选择幅值或相位波形进行呼吸模式识别。"
  ],
  "difference": [
    "Our ClessBreath comparison adapts that weighting idea. We evaluate the waveform against a belt independently of the error in breaths per minute.",
    "我们的 ClessBreath 对照借鉴了这一加权思路。波形单独与呼吸带对照，呼吸率则另算每分钟次数的误差。"
  ]
},
{
  "id": "ipt",
  "title": "Bluetooth Core 6.3 Technical Overview · Inline PCT Transfer",
  "meta": "Bluetooth SIG · Core 6.3 · §3",
  "url": "https://www.bluetooth.com/bluetooth-core-6-3-technical-overview/",
  "focus": [
    "Where the phase comes from",
    "IPT 相位来自哪里"
  ],
  "method": [
    "With Inline PCT Transfer enabled, the reflector aligns the return tone to the incoming phase. The initiator can read the round-trip phase directly.",
    "启用 IPT 后，反射端将回发音调与接收到的相位对齐，发起端可以直接测得往返相位。"
  ],
  "difference": [
    "The standard describes an exchange. Frame timing, tone coverage and phase stability across a moving hand’s trajectory still have to be measured in the actual configuration.",
    "规范解释一次交换如何完成。记录手势时的帧间隔、频点覆盖和跨帧相位稳定性，仍需按具体配置实测。"
  ]
},
{
  "id": "crowd",
  "title": "Outdoor Crowd Monitoring using Bluetooth Channel Sounding",
  "meta": "Wu, Ikeda & Yomo · IEICE RISING · 2025",
  "url": "https://ken.ieice.org/ken/paper/20251120AcQI/",
  "focus": [
    "Counting people outdoors",
    "户外人数估计"
  ],
  "method": [
    "Multiple Bluetooth CS links surround an area. Temporal features of phase and distance feed a random forest that estimates the number of people.",
    "研究者在区域周围部署多对设备，以 CS 相位和距离随时间的变化为特征，通过随机森林估计人数。"
  ],
  "difference": [
    "Our question concerns the time course of one gesture. A count can be useful even when the order of individual movements is lost.",
    "人数估计可以汇总多条链路的变化。我们关心单次手势内部的时序，整段汇总容易丢失停顿和折返。"
  ]
},
{
  "id": "bleselect",
  "title": "BLEselect: Gestural IoT Device Selection via Bluetooth Angle of Arrival Estimation from Smart Glasses",
  "meta": "Zhang et al. · ACM IMWUT · 2022",
  "doi": "10.1145/3569482",
  "focus": [
    "Pointing to a device",
    "用手势选择设备"
  ],
  "method": [
    "BLEselect uses an antenna array on smart glasses and Bluetooth arrival angles to let users select a nearby device by nodding, pointing or drawing a circle.",
    "BLEselect 在智能眼镜上利用天线阵列测量蓝牙到达角，让用户通过点头、指向或画圈选择附近设备。"
  ],
  "difference": [
    "Our radios stay fixed and the hand carries no transmitter. A rotation in I/Q cannot be read as a calibrated arrival angle.",
    "我们的设备固定，手上没有发射机。I/Q 轨迹的旋转不能直接解读成已经标定的到达角。"
  ]
},
{
  "id": "wifinger",
  "title": "WiFinger: Leveraging Commodity WiFi for Fine-Grained Finger Gesture Recognition",
  "meta": "Tan & Yang · ACM MobiHoc · 2016",
  "doi": "10.1145/2942358.2942393",
  "focus": [
    "Keeping the sequence",
    "保留动作先后顺序"
  ],
  "method": [
    "WiFinger selects informative Wi-Fi subcarriers and matches amplitude patterns with multidimensional dynamic time warping, allowing variation in execution speed.",
    "WiFinger 选取有用的 Wi-Fi 子载波，通过多维动态时间规整匹配幅值序列，容许动作执行速度发生变化。"
  ],
  "difference": [
    "A pause is part of the gesture in our trials. Flexible time alignment could erase it. We inspect both elapsed seconds and normalized progress.",
    "我们的推停拉把停顿本身视作动作特征。过度拉伸时间轴可能抹掉停顿，因此同时查看真实秒轴和归一化进度。"
  ]
},
{
  "id": "widar",
  "title": "Widar3.0: Zero-Effort Cross-Domain Gesture Recognition with Wi-Fi",
  "meta": "Zhang et al. · IEEE TPAMI · 2022",
  "doi": "10.1109/TPAMI.2021.3105387",
  "focus": [
    "Interpreting Doppler direction",
    "如何解释多普勒方向"
  ],
  "method": [
    "Widar3.0 uses Doppler information from multiple Wi-Fi links to recover a body-coordinate velocity profile for gesture recognition across environments.",
    "Widar3.0 利用多条 Wi-Fi 链路的多普勒信息，恢复人体坐标系下的速度分布，用于跨环境手势识别。"
  ],
  "difference": [
    "One IPT link gives us a signed rotation in signal coordinates. Mapping it to a physical direction requires geometry and a sign calibration.",
    "目前单条 IPT 链路给出的是信号坐标里的旋向。将它解释为推、拉或左右方向，还需要几何关系和符号标定。"
  ]
},
{
  "id": "amphase",
  "title": "Device-Free Wireless Sensing for Gesture Recognition Based on Complementary CSI Amplitude and Phase",
  "meta": "Cai et al. · Sensors · 2024",
  "doi": "10.3390/s24113414",
  "focus": [
    "Combining amplitude and phase",
    "幅相互补与分类"
  ],
  "method": [
    "This Wi-Fi system selects time and frequency features from both amplitude and phase to distinguish gestures.",
    "该 Wi-Fi 系统从幅值和相位两路提取时域、频域统计量，筛选特征后用于区分手势。"
  ],
  "difference": [
    "Our radial and angular shares describe a step in the complex plane. Moving the origin changes those shares, so their size alone cannot establish recognition value.",
    "我们的径向和角向占比描述复平面上相邻两点间的变化。平移原点就会改变占比，不能按数值大小判断分类价值。"
  ]
},
{
  "id": "sampling",
  "title": "Channel State Information for Human Activity Recognition with Low Sampling Rates",
  "meta": "Klein Brinke et al. · IEEE PerCom Workshops · 2023",
  "doi": "10.1109/PerComWorkshops56833.2023.10150403",
  "focus": [
    "Sampling below the nominal rate",
    "采样率与有效观测"
  ],
  "method": [
    "The authors study Wi-Fi CSI activity recognition when training and test data arrive at lower or different sampling rates.",
    "研究考察降低 Wi-Fi CSI 采样率，以及训练和测试采样率不一致时，活动识别表现如何变化。"
  ],
  "difference": [
    "The IPT frame rate does not tell us how often a particular tone is observed. A fair comparison needs the same tones and time intervals, with gaps recorded.",
    "IPT 每秒帧数无法直接给出每个频点的有效重访率。对照采样率需要固定频点和时间段，同时保留缺测信息。"
  ]
},
{
  "id": "uwb",
  "title": "Hand Gesture Recognition Using an IR-UWB Radar with an Inception Module-Based Classifier",
  "meta": "Ahmed & Cho · Sensors · 2020",
  "doi": "10.3390/s20020564",
  "focus": [
    "What a range image can show",
    "距离图能看见什么"
  ],
  "method": [
    "An impulse-radio ultra-wideband radar supplies gesture measurements to a classifier based on an Inception module.",
    "研究使用脉冲超宽带雷达采集手势，并将测量结果交给基于 Inception 模块的分类器。"
  ],
  "difference": [
    "Our roughly 74 MHz sweep resolves much coarser range structure. Changes inside one lobe can carry timing cues even when we cannot track a hand along the range axis.",
    "我们的扫频带宽约为 74 MHz，距离分辨率较粗。即使无法沿距离轴追踪手，主瓣内的变化仍可能保留节奏信息。"
  ]
}
];

const readingGroups={
 citing:[
   [['Where did the idea go next?','后续研究如何使用 CS？'],['cage','falls','hardware']]
 ],
 respiration:[
   [['How much can Bluetooth recover?','蓝牙能恢复哪些呼吸信息？'],['nakata25','nakata26','blue']],
   [['Which phase is being measured?','测到的相位从哪里来？'],['phasebeat','fullbreathe','farsense']],
   [['How should channels be combined?','如何融合不同频点？'],['sleep','posfree','cless']]
 ],
 motion:[
   [['What does the hardware measure?','设备直接测到了什么？'],['ipt','crowd','bleselect']],
   [['Which gesture details survive?','哪些手势细节会保留下来？'],['wifinger','widar','amphase']],
   [['What limits resolution?','采样与距离分辨率有哪些限制？'],['sampling','uwb']]
 ]
};
const lookup=id=>readings.find(r=>r.id===id);
const tabNames={citing:['Citing our first paper','引用早期工作'],respiration:['Respiration','呼吸监测'],motion:['Motion & IPT','动作与 IPT']};
const gcount=k=>readingGroups[k].reduce((n,g)=>n+g[1].length,0);
const readingLink=(id,txt)=>rowLink('related/'+id,txt);
function originStory(){
 return `<section class="origin"><div class="label">${t('First study','首篇工作')} · UbiComp Companion 2025</div>
 <h2>${firstPaper.title}</h2>
 <div class="bibline">Wang, Cao, Gong &amp; Chang · pp. 90–94</div>
 ${p('Can a ranging link sense someone who carries no device? Our first study examined the stability of Bluetooth 6.0 Channel Sounding in a static room and how a nearby person changes the measured channel. It led to two questions. Can we recover a repeating breath, and can we see the sequence of a single gesture?', '如果人身上不带设备，蓝牙测距链路还能感知到他吗？我们的第一项工作考察蓝牙 6.0 信道探测在静态环境中的稳定性，以及人在附近活动时信道如何变化。由此引出两个问题，能否恢复反复出现的呼吸节律，又能否分辨一次手势中的先后顺序？')}
 <div class="sources">${cite('https://doi.org/'+firstPaper.doi,'ACM · '+firstPaper.doi)}${rowLink('feasibility',tr(topics.feasibility))}${rowLink('timeline',t('Research timeline','研究历程'))}</div></section>`;
}
function readingItem(id){
 const r=lookup(id);
 return `<section id="${id}" class="paper" tabindex="-1">
 <div class="paper-top"><h3>${tr(r.focus)}</h3>${r.ref?`<a class="ref" href="https://api.crossref.org/works/${r.doi}" target="_blank" rel="noopener noreferrer" title="Crossref">${t('Cites our paper','引用本组短文')} · [${r.ref}] ${arrow('diag')}</a>`:''}</div>
 <div class="bibline">${r.meta}</div>
 <div class="contrast"><div><b>${t('In this work','文献做法')}</b>${paragraph(tr(r.method))}</div><div><b>${t('In our studies','与本项目的差别')}</b>${paragraph(tr(r.difference))}</div></div>
 <div class="paper-foot">${cite(r.url||'https://doi.org/'+r.doi,r.title)}<a class="perma" href="${href('related/'+r.id)}" aria-label="${t('Link to this comparison','本条对照链接')} · ${tr(r.focus)}">#</a></div></section>`;
}
function relatedPage(){
 const category=Object.hasOwn(readingGroups,entry)?entry:Object.keys(readingGroups).find(k=>readingGroups[k].some(g=>g[1].includes(entry)))||'citing';
 const resp=category==='respiration',citing=category==='citing';
 const text=citing?t('Each reference number points to the 2025 paper in the citing article’s bibliography. The three articles use CS for different tasks.','下列编号对应各篇论文参考文献表中的本组短文。点击编号可查出版方提交的 Crossref 题录。三篇文章分别关注运动触发、跌倒检测与测距性能。'):
 resp?t('BreatheCS keeps both endpoint amplitudes and a composite phase. A spectral peak gives the rate, while waveform recovery also requires alignment. The final three papers informed adaptations in our experiments.','BreatheCS 保留两端幅值和合成相位。估计频率可以合并幅度谱，恢复波形还要处理相位错位。最后三篇是人体实验中适配对照方法的来源。'):
 t('The IPT study asks what we can infer from one fixed link. The papers below use different hardware and tasks. They help us interpret pauses, rotation and missing samples.','IPT 专题关注一条固定链路能保留哪些动作信息。下列工作使用不同设备和任务，可以帮助解释停顿、旋向与缺测。');
 return `<article class="wrap literature ${category}">
 <div class="chapter">${label(t('Reading guide','文献导读'))}<h1>${tr(pages.related)}</h1></div>
 <div class="reading-tabs">${Object.keys(readingGroups).map(k=>`<a href="${href('related/'+k)}" ${category===k?'aria-current="page"':''}>${tr(tabNames[k])} <span>${gcount(k)}</span></a>`).join('')}</div>
 ${citing?originStory():''}
 <div class="rintro">${paragraph(text)}${citing?'':rowLink(category,tr(topics[category]))}</div>
 ${readingGroups[category].map((g,i)=>`<div class="collection"><div class="group-title"><div class="tag">0${i+1}</div><h2>${tr(g[0])}</h2><div class="source-index">${g[1].map(id=>`<a href="${href('related/'+id)}">${tr(lookup(id).focus)}</a>`).join('')}</div></div><div>${g[1].map(readingItem).join('')}</div></div>`).join('')}
 <div class="block sources">${Object.keys(readingGroups).filter(k=>k!==category).map(k=>readingLink(k,tr(tabNames[k]))).join('')}</div></article>`;
}
function relatedStrip(key){
 const resp=key==='respiration';
 return `<section id="references" class="block related-strip" tabindex="-1"><div class="heading"><h2>${tr(pages.related)}</h2>${readingLink(key,t('All comparisons','全部对照')+' · '+gcount(key))}</div>
 <div class="grid">${(resp?['nakata26','sleep']:['cage','widar']).map(id=>{const r=lookup(id);return `<a class="reading-card" href="${href('related/'+id)}"><span class="category">${r.meta}</span><h3>${tr(r.focus)} ${arrow('diag')}</h3><p>${tr(r.difference)}</p></a>`}).join('')}</div></section>`;
}
function firstEvent(){
 return `<section class="event feasibility"><div><time datetime="2025-10-12">${date('2025-10-12')}</time><br><a class="category" href="${href('feasibility')}">UbiComp Companion</a></div><div><h2><a href="${href('feasibility')}">${t('Our first device-free Bluetooth study','从蓝牙测距到无设备感知')} ${arrow('diag')}</a></h2>${p('With a pair of Bluetooth 6.0 devices we explored how human activity changes Channel Sounding measurements. This was the starting point for our studies of breathing and gestures.', '用一对蓝牙 6.0 设备观察人体活动引起的信道变化。这篇 2025 年的短文是呼吸监测与动作感知两个专题的共同起点。')}${readingLink('citing',t('Read the paper and its citations','查看短文和后续引用'))}</div></section>`;
}
