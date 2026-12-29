// Bilingual reading chapters. Figure numbers follow the manuscript.
const figures = {
  exchange:[1964,550],sequence:[1051,440],sweep:[1051,919],cable:[1056,1106],positions:[1045,1128],
  bench:[1300,515],rail:[1140,452],position:[2200,455],alignment:[1127,1140],pipeline:[2200,824],
  rate:[1140,536],posture:[1140,732],wave:[1140,459],fusion:[1140,665],quality:[1140,463],movement:[1627,1013]
};
const figurl=k=>'assets/'+(Object.hasOwn(weekFigures,k)?'week/':k==='movement'?'':'paper/')+k+'.png';
const p=(en,zh)=>paragraph(t(en,zh));
const cite=(url,name)=>`<a class="cite" href="${url}" target="_blank" rel="noopener noreferrer">${name} ${arrow('diag')}</a>`;
function plate(k,n,en,zh,size=figures[k],prefix=t('Fig. ','论文图 ')){
 const [w,h]=size, caption=t(en,zh), ref=k==='movement'?t('Fig. 1 · Field recording','图 1 · 单次实测'):prefix+n;
 return `<figure class="plate ${k}"><button type="button" data-zoom aria-label="${t('Enlarge','放大')} ${ref}"><img src="${figurl(k)}" width="${w}" height="${h}" loading="lazy" alt="${caption}"><span aria-hidden="true">⤢</span></button><figcaption><b>${ref}</b>${caption}</figcaption></figure>`;
}
function chapters(items){
 return `<div class="contents">${items.map(([id,en,zh],i)=>`<a href="${href(page+'/'+id)}"><span>0${i+1}</span> ${t(en,zh)}</a>`).join('')}<a href="${href(page+'/references')}">${t('Related work','相关工作')} ${arrow('down')}</a></div>`+
 items.map(([id,en,zh,titleEN,titleZH,body],i)=>`<section class="part" id="${id}" tabindex="-1"><div><div class="tag">0${i+1} &nbsp; / &nbsp; ${t(en,zh)}</div><h2>${t(titleEN,titleZH)}</h2></div><div class="text">${body}</div></section>`).join('');
}
const heading=(en,zh)=>`<h3>${t(en,zh)}</h3>`;
const numbers=items=>`<dl class="numbers">${items.map(([v,en,zh])=>`<div><dt>${t(en,zh)}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const more=(en,zh,content)=>`<details><summary>${t(en,zh)}</summary>${content}</details>`;
function respiration(){
 return numbers([['8 × 3','Participants × settings','参与者 × 场景'],['0.371 BPM','Mean absolute rate error','呼吸率平均绝对误差'],['0.937','Normalized waveform RMSE','归一化波形均方根误差']])+chapters([
 ['context','Background','背景','What can a fixed link measure?','设备不动，信号为何变化？',
 p('Two Bluetooth Low Energy devices stay still. One radio path goes directly between them. Another reflects off the chest. As the chest moves, the reflected path changes length. At one frequency the two signals may reinforce each other, while at another they may nearly cancel. A single distance between the devices hides this variation.','两台蓝牙设备固定不动。一路信号直接抵达对端，另一路经胸廓反射后抵达。呼吸让反射路径忽长忽短，两路信号可能在一个频点相互增强，在另一个频点几乎抵消。如果只看设备间的一个距离值，就很难看到这种差异。')+
 p('Earlier Wi-Fi work such as FarSense (Zeng et al., 2019) used the ratio of channel measurements at two antennas. Nakata and colleagues studied breathing rate with Bluetooth Channel Sounding (CS), first using spectral analysis and later autocorrelation. BreatheCS asks a second question. Can the same measurements also recover the shape of each breath?','早期 Wi-Fi 研究如 FarSense（Zeng 等，2019） 利用了两根天线的信道信息比值。Nakata 等人用蓝牙信道探测（CS）估计呼吸率，先研究频谱分析，随后探索自相关。BreatheCS 进一步追问，同一组观测还能否还原每一次呼吸的波形？')+
 `<div class="sources">${rowLink('feasibility/positions',t('Early indoor experiment','回看早期室内实验'))}${readingLink('respiration',t('Compare respiratory sensing methods','比较呼吸感知方法'))}${cite('https://ken.ieice.org/ken/paper/202507110clj/eng/','Nakata et al. · 2025')}${cite('https://ken.ieice.org/ken/paper/20260710mcwa/eng/','Nakata et al. · 2026')}</div>`],
 ['bench','Mechanism','原理验证','Move the plate by one centimetre','让金属板换个位置',
 p('We mounted a metal plate on a rail next to a one-metre radio link. Starting one metre from the direct path, the plate travels back and forth over a 1 cm stroke. After six cycles, we shift the starting point by 1 cm and repeat. This isolates the effect of position while keeping the motion repeatable.','两台设备间隔 1 米。先把金属板放在距两机连线 1 米处，让它沿滑轨往复运动，总行程 1 厘米。每完成六个周期，就把起始位置移动 1 厘米，再重复同样的运动。这样可以单独观察位置对信号的影响。')+
 `<div class="duo">${plate('bench','2a','Radios and motorized rail.','两端设备和电动滑轨。')}${plate('rail','2b','Stroke and starting positions.','往复行程和各次起点。')}</div>`+
 p('At each of 72 frequencies we keep the amplitude at each end and the phase of the product of the two complex phase correction terms (PCTs). The product cancels opposing oscillator offsets. The two ends have equivalent roles, but the room can make their signals look different.','每个频点保留三种观测。两端各有一条幅值，两个复数相位校正项（PCT）相乘后得到合成相位，抵消方向相反的本振相位偏差。两端物理上对等，但在不同多径环境下，信号质量会发生变化。')+
 plate('position','3','At different positions the same periodic motion leaves different patterns in the two amplitudes and the composite phase.','运动节律相同，只改变起点，两端幅值和合成相位的响应就发生了变化。')+
 p('The plate reveals a second problem. Two frequencies can agree on the period but disagree on the timing of a peak. Averaging their raw traces can flatten the very rhythm we want to preserve.','还有一个容易忽略的问题。两个频点可以给出相同的周期，但一个频点出现波峰时，另一个可能正处在波谷。直接把波形相加，反而会削弱呼吸起伏。')],
 ['method','Method','方案','One measurement, two outputs','同一组信号，两条处理路径',
 p('BreatheCS analyzes 20-second windows, advancing one second at a time. It removes slow drift and examines the 0.1–0.35 Hz band. Two clues guide the fusion in each window. η measures the share of energy in the breathing band and ρ describes how prominent the spectral peak is.','BreatheCS 每次分析 20 秒信号，每秒更新一次。先去除缓慢漂移，再关注 0.1–0.35 Hz 的呼吸频段。每个窗口都看两条线索，η 表示呼吸频段能量占比，ρ 描述谱峰的突出程度。')+
 plate('pipeline','11','The spectral branch estimates breaths per minute. The reconstruction branch preserves a time series for comparison with a respiratory belt.','频谱分支输出每分钟呼吸次数。波形分支保留时序起伏，用于和呼吸带对照。')+
 heading('Rate · combine spectra','估计频率时，先合并频谱')+
 p('Within each measurement type, we weight the magnitude spectra across 72 frequencies by η. We combine the two endpoint amplitude spectra and keep the composite-phase spectrum as a separate candidate. The peak of the candidate with higher η gives the frequency in hertz. Multiplying by 60 gives breaths per minute. Opposite waveform polarities no longer cancel.','先在每个模态内用 η 对 72 个频点的幅度谱加权。把两端的幅值谱合成一个候选，合成相位谱作为另一个候选。取 η 较高者的主峰频率，乘以 60 得到每分钟呼吸次数。这样可以避开时域波形反向抵消的问题。')+
 heading('Waveform · align before adding','恢复波形时，先对齐再叠加')+
 p('A sign flip corrects an inversion but cannot correct an arbitrary phase offset. We use the Hilbert transform to form analytic signals, rotate them into alignment and weight them by η × ρ. We align channels within each modality, then the two endpoint amplitudes. Window quality guides the final choice between the amplitude and composite-phase waveforms.','翻转正负号只能纠正反向，无法消除任意角度的相位差。我们用希尔伯特变换构造解析信号，旋转对齐后按 η × ρ 加权。先对齐各模态内部的频点，再对齐两端幅值，最后依据当前窗口的质量在幅值与合成相位波形之间选择。')+
 plate('alignment','7','From top to bottom, the same channels before alignment, after sign correction and after continuous phase alignment. Compare the timing of the green peaks.','从上到下分别是原始带通波形、符号校正和连续相位对齐。观察绿色曲线的波峰与其他波峰如何逐渐重合。')],
 ['results','Results','人体实验','How close to the belt?','与呼吸带相差多少？',
 p('Eight participants each sat in a living room, lay on their back in a bedroom and lay on their side in a bedroom. Two Nordic nRF54L15 radios with 6 dBi antennas recorded the channel. An HKH-11C respiratory belt provided the reference for all 24 recordings.','8 名参与者分别完成客厅坐姿、卧室仰卧和卧室侧卧，共 24 份记录。两台 Nordic nRF54L15 各配一根 6 dBi 天线，采集无线信道。参与者佩戴 HKH-11C 呼吸带，提供对照波形。')+
 heading('Rate error · breaths per minute','呼吸率误差 · 次/分钟')+
 p('Mean absolute error was 0.371 ± 0.128 BPM from the spectrum and 0.385 ± 0.118 BPM from the reconstructed waveform. The nearest adapted external methods were Pos-Free (PCA) at 0.435 and WiFi-Sleep (MRC–PCA) at 0.505 BPM. We adapted each method to the same recordings, so these errors describe the algorithms on this dataset.','频谱分支的平均绝对误差为 0.371 ± 0.128 BPM，从重建波形再估频率为 0.385 ± 0.118 BPM。外部对照中表现较好的 Pos-Free（PCA）和 WiFi-Sleep（MRC–PCA）分别为 0.435 和 0.505 BPM。这里把各方法适配到同一批记录上比较，不能据此判断无线硬件的优劣。')+
 plate('rate','13','Dots mark means. BreatheCS-Wave estimates rate from our own reconstructed waveform. Lower errors are better.','黑点表示均值，越靠左误差越小。BreatheCS-Wave 来自同一系统的波形分支。')+
 more('Compare all three settings','按姿态查看三组结果',plate('posture','14','Spectral MAE was 0.356 BPM seated, 0.412 supine and 0.344 side-lying. Room and posture vary together, so this comparison cannot isolate posture.','频谱分支坐姿、仰卧、侧卧的误差依次为 0.356、0.412、0.344 BPM。房间和姿态同时改变，无法把差异单独归因于姿态。'))+
 heading('Waveform · agreement with the belt','波形误差 · 与参考波形的一致性')+
 p('The normalized waveform root mean square error was 0.937 ± 0.209, compared with 1.025 for the closest adapted external baseline, ClessBreath with linear η weighting. Using remote amplitude alone gave 0.941. The small gap of 0.004 is important when deciding whether the extra processing is worthwhile.','归一化波形均方根误差为 0.937 ± 0.209，最接近的外部对照 ClessBreath（η 线性加权）为 1.025。只用远端幅值时为 0.941，与完整方案仅差 0.004。判断额外处理是否值得时，这个差距同样重要。')+
 plate('wave','15','Waveform RMSE measures shape error on the evaluation scale. It has no BPM or percentage interpretation. Values after ± in the text are standard deviations.','波形 RMSE 描述评估尺度上的波形误差，不能读作呼吸率或百分比。正文中 ± 后的数值为标准差。')],
 ['findings','Contributions','贡献与边界','Where did fusion help?','融合的收益来自哪一步？',
 p('For rate estimation, channel diversity accounts for most of the improvement. Starting from 1.640 BPM without fusion, combining frequencies alone brought the error to 0.381 BPM. Combining measurement types alone gave 0.655 BPM. Using both brought it to 0.371 BPM.','呼吸率估计的大部分收益来自跨频点融合。没有融合时误差为 1.640 BPM，仅融合频点降至 0.381 BPM，仅融合模态为 0.655 BPM，两级都做时为 0.371 BPM。')+
 plate('fusion','16','Read blue and orange against the left axis and green against the right. For the rate derived from a waveform, the large drop comes when both stages operate together.','蓝色和橙色读左轴，绿色读右轴。从重建波形估计呼吸率时，两级处理配合后才出现明显下降。')+
 more('When does phase add information?','相位何时能提供补充信息？',plate('quality','18','In 1,730 windows, amplitude had the higher η in 94.5% and composite phase in 5.5%. These percentages describe energy concentration, not accuracy or how often the algorithm chose each signal.','1,730 个窗口中，幅值的 η 更高占 94.5%，合成相位更高占 5.5%。这里比较的是能量集中度，不能解读为准确率或算法实际选择比例。'))+
 p('The plate experiment explains why a single frequency can fail. The human study shows why we evaluate rate and shape separately. These three indoor settings do not establish performance during large body movements. What if the movement itself is the signal of interest?','可控实验解释了单个频点为什么会失效，人体实验则说明了为何要分开评价频率和波形。这三个室内场景还无法回答大幅体动下的表现。进一步看，如果动作本身就是研究对象，该保留哪些信息？')+
 rowLink('motion',t('Continue to motion sensing','继续阅读动作感知'))]
 ]);
}

function phaseSketch(){
 return `<figure class="phase">
 <div class="phase-header"><span>${t('Initiator','发起端')}</span><span>${t('Reflector','反射端')}</span></div>
 ${[false,true].map(ipt=>`<div class="exchange">
 <b>${ipt?t('IPT enabled','启用 IPT'):t('Conventional CS','常规 CS')}</b>
 <div class="paths"><div>${t('Probe tone','探测音调')}</div><div>${ipt?t('Phase-aligned reply','相位对齐后回发'):t('Independent reply','独立回发')}</div></div>
 <div class="eq">${ipt?'2φ':'(φ + δ) + (φ − δ) = 2φ'}</div>
 <small>${ipt?t('Read the round-trip phase at the initiator.','发起端直接测得往返相位。'):t('Combine phase readings from both ends.','汇合两端读数后抵消本振偏差。')}</small></div>`).join('')}
 <figcaption>${t('Simplified reciprocal path at one frequency. φ is the one-way channel phase and δ the relative oscillator offset. Both exchanges use two active radios.','同频互易路径的简化示意。φ 为单程信道相位，δ 为相对本振相位偏差。两种模式都需要两台设备主动收发。')}</figcaption></figure>`;
}
function motion(){
 return chapters([
 ['ipt','Bluetooth 6.3','蓝牙 6.3','What changes with IPT?','IPT 改变了哪一步？',
 p('Bluetooth Core 6.3 introduced Inline PCT Transfer (IPT), an optional feature of Channel Sounding for phase-based ranging. PCT stands for Phase Correction Term. Both radios must support and enable the feature. The key change is what the reflector does before it sends a tone back.','蓝牙核心规范 6.3 为信道探测的相位测距引入了一项可选功能，Inline PCT Transfer（IPT）。PCT 指相位校正项。两端都要支持并启用这项功能。关键变化发生在反射端回发音调之前。')+
 phaseSketch()+
 p('In the breathing study, we collected complex measurements from both ends and combined them in software. With IPT, the reflector aligns its outgoing tone to the one it received. The initiator can obtain the round-trip phase without waiting for a separate complex PCT from the reflector. This can shorten the delay between measurements. It does not guarantee phase stability between frames.','呼吸研究中，我们收集两端的复数观测，再通过软件合成相位。启用 IPT 后，反射端先把回发音调的相位与收到的音调对齐。发起端无需等待对端另行上报完整复数 PCT，就能得到往返相位。这有助于缩短测量间隔，但不能保证不同帧之间相位稳定。')+
 cite('https://www.bluetooth.com/bluetooth-core-6-3-technical-overview/',t('Bluetooth SIG · Core 6.3 technical overview, `3','蓝牙技术联盟 · 核心规范 6.3 技术概览，第 3 节'))],
 ['sampling','Acquisition','采集条件','Can we catch a brief gesture?','能捕捉短手势吗？',
 p('A breathing cycle lasts seconds. A hand can reverse direction within a fraction of that time. BLEselect used arrival angles from smart glasses for device selection. Here the radios stay fixed. We ask whether reflections from a moving hand leave a repeatable pattern in successive radio measurements.','一次呼吸持续数秒，手却能在很短时间内改变方向。已有研究 BLEselect 用智能眼镜测量蓝牙到达角，完成设备选择。我们的设备保持固定，关注手部反射能否在连续测量中留下可重复的变化。')+
 `<div class="sources">${cite('https://doi.org/10.1145/3569482','Zhang et al. · BLEselect, IMWUT 2022')}${readingLink('motion',t('Compare motion sensing methods','比较动作感知方法'))}</div>`+
 numbers([['6,199','Frames in 186 s','186 秒内帧数'],['30 ms','Median interval','帧间隔中位数'],['51 / 72','Median valid tones','每帧有效频点中位数']])+
 p('One IPT recording averaged 33.31 frames per second. Three earlier CS recordings averaged about 1.8 each. The setups differed, so this is a comparison of available recordings. It cannot tell us how much of the difference IPT caused or what rate another device will deliver.','这条 IPT 记录平均每秒采到 33.31 帧。早期三条常规 CS 记录各约每秒 1.8 帧。两批采集配置不同，无法从这个对照中分离 IPT 本身的提速幅度，也不能据此推断其他设备的帧率。')],
 ['range','Processing','信号处理','From radio tones to a range profile','从频点到距离剖面',
 p('Each frame contains a local complex observation H(f) = I + jQ at each valid frequency. The remote amplitude field in this file contains only zeros, so we exclude it. We place the tones on a 1 MHz grid and fill short gaps over time. Filling every missing tone with zero would imprint the pattern of missing frequencies on the image.','每帧在有效频点上记录本地复数观测 H(f) = I + jQ。这份文件的远端幅值字段全为零，因此不参与分析。先把频点放回 1 MHz 的规则栅格，沿时间补短缺口。若简单把所有缺测填零，缺频图案本身就会出现在距离图中。')+
 p('For each 16-second segment we subtract the complex mean at each frequency to suppress stationary paths. An inverse Fourier transform across frequencies gives delay τ. We label the vertical axis with the equivalent round-trip range R = cτ/2, then stack frames from left to right.','每段取 16 秒，对各频点减去本段复数均值，削弱静止路径。沿频率轴做逆傅里叶变换得到时延 τ，按往返传播换算等效距离 R = cτ/2，再把每帧的距离剖面从左到右排开。')+
 p('With about 74 MHz of bandwidth the nominal range resolution is roughly two metres. A moving hand may change the strength and phase of a return while remaining inside one broad peak.','约 74 MHz 的带宽对应约 2 米的标称距离分辨率。手在一个宽主瓣内移动时，回波强弱和相位可以明显改变，主峰却未必移动。')],
 ['evidence','Observations','实测观察','Three movements, one broad peak','三种动作，同一个主瓣',
 plate('movement','','Left to right, slow breathing, waving and jumping. Each column covers 16 s. The top row shares one colour scale. The bottom row rescales each segment separately. Cyan marks the static peak near 2.7 m.','从左到右为慢速呼吸、上下挥手和上下跳跃，每列 16 秒。上排共用色标，下排各自归一化。青线标出约 2.7 米处的静态主峰。')+
 p('Read the top row first. Jumping produces strong bursts near the same range as breathing. Breathing and waving look more alike in strength, but their dominant phase-derived displacement frequencies differ, at 0.19 Hz and 1.69 Hz respectively. The estimated displacement describes a mixture of paths, not the actual travel of a hand.','先看上排。跳跃在呼吸所在的距离附近留下几团强亮斑。呼吸和挥手的残余幅度接近，但由相位换算的等效位移谱峰分别为 0.19 Hz 和 1.69 Hz。这里的位移混合了多条路径的影响，不能读作手的真实行程。')+
 p('The surprise is the 0.31 Hz peak during jumping. It falls inside the breathing band used in the first study. A check for energy in that band alone would miss the distinction in this recording. That led us to inspect how a gesture starts, unfolds and stops.','值得注意的是，跳跃的谱峰为 0.31 Hz，恰好落在第一个专题使用的呼吸频段内。这条记录说明，仅靠频段很难区分两者。因此我们转向观察动作如何开始、展开和结束。')],
 ['gestures','Gestures','手势对照','Which details survive filtering?','滤波后还留下什么？',gestureGallery()],
 ['limits','Open questions','研究边界','Can we infer direction?','能从中判断运动方向吗？',
 p('These measurements give us two ways to inspect an event. Mean subtraction retains more of its duration. Frame differences highlight abrupt changes. So far the images support a comparison of timing and texture. We have no cross-day recognition score.','目前得到两种互补的观察方式。减均值便于看动作持续的过程，帧间差分突出突变。现阶段图像支持对时序和形态的比较，尚无跨日识别准确率。')+
 p('In a separate set of 35 trials across seven gestures we examined whether the complex signal rotates in opposite directions for a push and a pull. We first need to match action boundaries, exclude pairs that cross gaps and calibrate the sign against known motion. Until then we cannot assign a physical direction to a rotation.','另一批数据包含七类手势、共 35 次试验。我们检查推与拉时复信号的旋向是否相反。还需统一动作起止边界、排除跨缺口的帧对，并用已知运动方向标定正负号。在此之前，无法由旋向判断实际运动方向。')+
 rowLink('updates/'+latestReport.id,t('Read the seven-gesture weekly review','阅读七类手势实验周报'))]
 ]);
}
function setupFigures(){
 const box=$('#viewer');
 if(box.open)box.close();
 document.querySelectorAll('[data-zoom]').forEach(btn=>btn.onclick=()=>{
   const img=btn.querySelector('img');
   box.innerHTML=`<div class="tools"><a class="link" href="${img.src}" target="_blank" rel="noopener">${t('Original size','原始尺寸')} ${arrow('diag')}</a><button autofocus>${t('Close','关闭')} ×</button></div><img src="${img.src}" alt=""><p id="caption"></p>`;
   box.querySelector('p').textContent=img.alt;
   box.querySelector('button').onclick=()=>box.close();
   box.onclick=e=>{if(e.target===box)box.close()};
   box.showModal();
 });
}
