// Shared overview and the first study. Figure numbers refer to the 2025 paper.
const csGuide = 'https://www.bluetooth.com/channel-sounding-tech-overview/';
const studyURL = 'https://doi.org/'+firstPaper.doi;
function primerLink(){
 return `<div class="primer-link">${rowLink('home/cs',t('How Bluetooth 6.0 measures distance and senses motion','蓝牙 6.0 CS 如何测距，又如何感知人体？'))}</div>`;
}
function csPrimer(){
 return `<section class="block primer" tabindex="-1" id="cs">
 ${label(t('Background · Bluetooth LE 6.0','原理背景 · 低功耗蓝牙 6.0'))}
 <h2>${t('From distance to device-free sensing','从蓝牙测距到无设备感知')}</h2>
 ${p('Bluetooth 6.0 introduced Channel Sounding (CS). Two radios take turns transmitting and listening. One initiates the exchange, the other responds as the reflector. A person nearby can change the radio paths without carrying either device.',
 '蓝牙 6.0 引入了信道探测（Channel Sounding，CS）。两台设备轮流收发，一台是发起端（Initiator），另一台是应答端（Reflector）。人在附近就能改变无线信号的传播路径，身上无需佩戴设备。这就是这里所说的“无设备”。')}
 ${plate('exchange','1','Read from left to right. A single exchange samples several frequencies. Repeating it reveals how each frequency changes over time.','从左向右看。一次探测依次测量多个频点，重复探测就能看到每个频点的幅值和相位如何随时间变化。',figures.exchange,'UbiComp ’25 · '+t('Fig. ','图 '))}
 <div class="cs-axes">
 <div>${heading('Across frequencies · How far apart?','沿频率看，设备相隔多远？')}
 ${p('In phase-based ranging (PBR), both radios send tones at a series of frequencies. A single phase reading wraps every full turn. Across frequencies, the slope of the unwrapped two-way phase gives a clue to the distance between the radios.',
 '相位测距（PBR）让两台设备在多个频点上互发单音。只看一个频点，相位每转一圈就会重复，无法知道信号一共走了多少圈。把双向相位沿频率展开，曲线的斜率就能提供设备间距离的线索。')}</div>
 <div>${heading('Across time · What moved?','沿时间看，什么在动？')}
 ${p('Keep the radios fixed and watch one frequency. A reflection from the chest travels a slightly different distance with each breath. As it combines with the direct signal, the measured amplitude and phase can change. At another frequency the same motion may be easier to see.',
 '固定两台设备，持续观察同一个频点。呼吸时胸壁起伏，反射路径随之变长或变短。反射波与直达波叠加，接收幅值和相位就可能改变。换一个频点，同样的起伏可能更清楚。')}</div></div>
 ${more('Two ways to estimate range · PBR and RTT','两种测距方法的计算原理 · PBR 与 RTT',
 heading('Phase-based ranging (PBR)','相位测距（PBR）')+
 p('The two directions carry opposite oscillator phase offsets. Combining the two readings with consistent sign conventions cancels that offset. For one reciprocal path, the signal travels twice the device separation d.','两端本振的相位偏差在两个传输方向上符号相反。按一致的符号约定合并两端观测，可以抵消这项偏差。理想单径、往返路径相同时，双程传播距离为设备间距 d 的两倍。')+
 '<div class="equation">d ≈ c / (4π) · |Δφ / Δf|</div>'+
 p('Here φ is unwrapped two-way phase in radians, f is frequency in hertz and c is the speed of light. Multiple reflections can bend the phase curve, so this simple slope need not give the true separation indoors.','φ 是展开后的双向相位（弧度），f 是频率（Hz），c 是光速。室内多条路径叠加时，曲线可能弯曲，直接用斜率估算的距离就会偏离实际间距。')+
 heading('Round-trip timing (RTT)','往返时间测距（RTT）')+
 p('Time the packet exchange, subtract the turnaround time at the responder and divide by two to obtain the one-way propagation time. Multiplying by c gives the ideal range. The studies below use the tone measurements from PBR.','记录数据包从发出到收到回复的总时长，扣除应答端收发之间的等待时间，再除以二，得到单程传播时间。乘以光速即可估算距离。首篇工作和呼吸监测关注的是 PBR 过程中采集的单音观测。'))}
 <div class="sources">${rowLink('feasibility',t('See the first experiments','看首篇可行性实验'))}${rowLink('respiration',t('Follow a breath','看呼吸监测'))}
 ${cite(csGuide,'Bluetooth SIG · Channel Sounding')}${cite(studyURL,'UbiComp Companion ’25')}</div>
 </section>`;
}
function feasibilityStudy(){
 return `<article class="wrap feasibility">
 ${title(t('Research topic','研究专题')+' 01 · UbiComp Companion 2025',tr(topics.feasibility),
 t('If two Bluetooth radios stay still, can we tell when someone moves between three spots nearby? We first measured how much the signal varies on its own, then brought a person into the room.',
 '两台蓝牙设备固定不动，人换个站位，信号能看出差别吗？我们先用线缆测出相位本身的波动，再把实验搬到室内，观察人站在不同位置时信道怎样变化。'))}
 ${primerLink()}
 ${numbers([['16','CS channels','测量信道数'],[t('2 m & 3 m','2 m 和 3 m'),'RF cable lengths','射频线缆长度'],['3 × 20 s','Time at three spots','三个站位各停留 20 秒']])}
 ${chapters([
 ['setup','Setup','实验平台','What does one measurement contain?','一次探测能读到什么？',
 p('We used two Nordic nRF54L15 development kits with SDK 2.9.1. One started the exchange and one responded. For this study we enabled 16 frequencies. The later BreatheCS study uses 72.',
 '实验使用两块 Nordic nRF54L15 开发板和 SDK 2.9.1，一块发起探测，另一块应答。首篇工作启用了 16 个频点，后续 BreatheCS 呼吸监测将观测扩展到 72 个频点。')+
 plate('sequence',2,'The protocol allows multiple events and subevents. This experiment used one event with one subevent per procedure.','协议可容纳多个事件与子事件。实验将每个探测过程简化为一个事件，其中只有一个子事件。')+
 p('Mode 0 establishes timing and frequency synchronization. Mode 2 then exchanges tones on successive channels. Both ends report in-phase and quadrature (I/Q) samples, giving us a pair of complex measurements per channel.',
 '子事件从 Mode 0 开始，先校准两台设备的频率和时序。随后的多个 Mode 2 步骤在不同信道上交换单音。两端分别报告同相和正交分量（I/Q），每个频点就有了一对复数观测。')],
 ['phase','Phase','双向相位','How do the jumps become a slope?','跳变的相位如何连成斜线？',
 p('Read the three panels from top to bottom. Neither radio alone gives a clean phase trend. Combine both directions and the phase repeatedly crosses the edge of the display interval. Unwrap those crossings by whole turns and a nearly straight line appears in this sweep.',
 '从上往下读三幅图。单看任一端的相位，很难找到规律。合并两个方向后，相位会反复跨过显示区间的边界。每次跨界时补回或扣去整圈的相位，图中这次扫频就呈现出接近直线的趋势。')+
 plate('sweep',3,'One subevent, plotted against channel index. Top to bottom are the two endpoint phases, the wrapped result and the unwrapped result.','同一次子事件，横轴为信道编号。从上到下依次为两端相位、合并后折返的相位和展开后的相位。')+
 more('Comparing the phase conventions across papers','首篇与 BreatheCS 的相位写法有何不同？',
 p('The 2025 paper describes a phase difference between peer and local. BreatheCS takes the argument of the product of the two complex phase correction terms (PCTs). Comparing the expressions requires checking I/Q signs and conjugation at each endpoint.',
 '2025 年短文按 peer 与 local 的相位差描述图 3。BreatheCS 对两端复数相位校正项（PCT）的乘积取相位。判断两种写法是否等价，需要先核对各端 I/Q 的符号与取共轭约定。'))],
 ['cables','Cable test','线缆实验','How steady is a fixed path?','路径固定时，相位有多稳？',
 p('We connected the radios by RF cable, first using a 2 m path and then a 3 m path. This kept changes in the room out of the measurement. Compare each trace with itself over time, then compare the two lengths at one frequency.',
 '分别用 2 m 和 3 m 射频线缆连接两端，尽量排除室内环境变化。先沿时间看同一条曲线的起伏，再选定一个频点，比较两种线长下的相位。')+
 plate('cable',4,'Nine of the 16 channels. The middle panel centers each phase trace to show its spread. The bottom panel compares amplitudes at the two ends for the 2 m cable.',
 '图中展示 16 个信道中的 9 个。中图将各相位序列中心化，便于比较波动范围。下图比较 2 m 线缆下两端的幅值。')+
 p('The paper reports that most phase fluctuations stayed within ±0.05 rad under these cable conditions. That describes variation around a fixed value. It gives no bound on indoor ranging error.',
 '论文报告，在这组线缆条件下，相位波动主要落在 ±0.05 rad 内。这个量描述固定路径下相位围绕中心值的起伏，不能用来推断室内测距误差。')],
 ['positions','Indoor test','室内实验','What changes when a person moves?','人换了位置，信号哪里变了？',
 p('We fixed the boards 1.2 m apart, 70 cm above the floor. One person stood at three positions near the line of sight for 20 seconds each. The direct path stayed the same length while the reflected paths changed.',
 '两块开发板相距 1.2 m，离地 70 cm。一名参与者在两板直达路径附近的三个位置依次站立，每处停留 20 秒。两板间的直线距离始终不变，经过人体的反射路径却随站位改变。')+
 plate('positions',5,'Measured traces only. Red dashed lines mark position changes. The panels show local amplitude, unwrapped phase and estimated distance between the boards.',
 '节选实测曲线。红色虚线划分三个站位。上图为本端幅值，中图为展开相位，下图为两块开发板之间的估计距离。')+
 p('At the red boundaries, several channels shift together, but by different amounts. Even the range estimate moves while the boards stay put. The full set of traces retains information that a single distance value can hide.',
 '沿红色虚线对照上下各图，多个信道同时出现变化，变化幅度却不相同。即使两块板始终固定，估计距离也会起伏。保留逐频点的幅值与相位，能看到单个距离数值掩盖的细节。')+
 heading('What the experiment establishes','这组实验能说明什么？')+
 p('Three segments are visible in this recording. The experiment did not test whether a system could locate an unfamiliar person in a new room. It raised a more specific question. With a person standing still, could we also follow the much smaller motion of breathing?',
 '这次记录能看出与三个站位对应的分段。实验没有评估换人、换房间后的定位精度。由此引出的下一个问题是，当人不再换位置，只剩胸壁细微起伏时，蓝牙还能追踪到每一次呼吸吗？')+
 rowLink('respiration',t('Continue to BreatheCS','继续阅读呼吸监测'))]
 ])}
 <section id="references" class="block related-strip" tabindex="-1">
 ${label(t('Original paper & related work','首篇论文与相关工作'))}
 <h2>${firstPaper.title}</h2>
 <p>Cheng Wang, Manjiang Cao, Zijun Gong &amp; Tengfei Chang · UbiComp Companion ’25 · 90–94</p>
 <div class="sources">${cite(studyURL,'ACM · '+firstPaper.doi)}${readingLink('citing',t('Studies citing this paper','引用这篇短文的后续工作'))}${rowLink('motion',tr(topics.motion))}</div>
 </section></article>`;
}
function radioSketch(){
 const lines=Array.from({length:28},(_,i)=>`<path d="M -15 ${160+i*2} C 110 ${160-i*6}, 210 ${25+i*7}, 335 ${65+i*3}"/>`);
 return `<svg class="sketch" viewBox="0 0 310 210" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.15" aria-hidden="true">${lines.join('')}</svg>`;
}
