const weekFigures={timing:[2018,1035],range:[2018,1035],complex:[1781,2025],double:[1599,996]};
function decemberGestures(){
 const chart=(key,n,en,zh)=>plate(key,n,en,zh,weekFigures[key],t('Fig. ','图 '));
 const section=(n,en,zh,content)=>`<section class="week-section"><div class="label">${n}</div><h2>${t(en,zh)}</h2>${content}</section>`;
 const table=(headers,rows,caption)=>`<figure class="week-data"><table><thead><tr>${headers.map(v=>`<th scope="col">${v}</th>`).join('')}</tr></thead><tbody>${rows.map(([name,...cells])=>`<tr><th scope="row">${name}</th>${cells.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table><figcaption>${caption}</figcaption></figure>`;
 const groups=[
 [t('Push','推'),[1,1,1,1,1]],
 [t('Pull','拉'),[-1,-1,-1,-1,-1]],
 [t('Left to right','左 → 右'),[-1,-1,-1,1,1]],
 [t('Right to left','右 → 左'),[1,1,1,1,1]]];
 const signs=table([t('Motion','动作'),1,2,3,4,5],groups.map(([label,vals])=>[label,...vals.map(x=>`<span class="sign ${x>0?'positive':'negative'}">${x>0?'+':'−'}</span>`)]),
 t('Sign of mean signed rotation across tones in raw I/Q (H), by repetition. Both original analyses agree on these signs. The symbols show neither magnitude nor a classification score.','每列对应一次重复。对原始 I/Q（H）逐频点计算有符号旋向，再等权平均取正负号。两份初版分析在这些符号上一致。符号不表示强度或识别得分。'));
 return `<div class="weekly">${section('01', 'Separate rhythm from direction','把节奏和方向分开看',
 p('The earlier nine-gesture recordings mixed changes in duration, direction and motion. For the new session we kept the hand on one side of the radio link and repeated each of seven gestures five times. Each group asks a different question.','早期九类手势同时改变了动作时长、方向和运动方式。这次让手始终位于两台设备连线的同一侧，七类动作各做五次，共 35 次。我们把问题拆成两组。')+
 `<div class="contrast"><div><b>${t('Timing · 3 patterns','时间结构 · 三类')}</b>${p('One round trip, one with a pause, then two in succession. Can we see the pause and the extra reversal?','一次推拉、推停拉、连续两次推拉。能否看见中间的停顿和多出来的折返？')}</div><div><b>${t('Direction · 4 movements','方向 · 四类')}</b>${p('Push, pull and two opposite swipes. Does reversing a movement also reverse the rotation of the signal?','单推、单拉、从左向右和从右向左。动作反过来，复信号的旋向也会反过来吗？')}</div></div>`+
 rowLink('motion/gestures',t('Earlier nine-gesture comparison','回看前一批九类手势的滤波对照')))}
 ${section('02','The pause shows up in time','停顿在时间轴上留下了什么？',
 chart('timing','1','Time runs horizontally and Doppler frequency vertically. Read the first three panels from left to right for one trip, a paused trip and two trips. The fourth is a push. The lower row shows a pull and the two swipes.','横轴为时间，纵轴为多普勒频率。上排依次是一次推拉、推停拉、连续两次推拉、推。下排是拉、左到右和右到左。')+
 p('In the second panel the bright band comes back toward zero between the two movements. In the third it alternates twice. But the three groups also had very different median durations of 6.18, 10.38 and 15.01 seconds. The durations did not overlap, and the pauses had no independent time labels. A longer trial alone could give away the gesture.','第二格中，两段运动之间的亮带回到零频附近。第三格中，亮带出现两组交替起伏。但三类动作的时长中位数分别为 6.18、10.38 和 15.01 秒，时长范围互不重叠。仅凭动作长短就可能区分这批样本，而且停顿起止没有独立标注。')+
 more('Compare the same trials in range and Doppler','切换视角，查看同一组动作的距离–多普勒图',chart('range','2','Here the horizontal axis is Doppler frequency and the vertical axis is range. Near the main range lobe, the push and pull lean toward opposite sides of zero. This view combines the whole interval and loses the order of events.','横轴改为多普勒频率，纵轴为距离。距离主瓣附近，推与拉的能量分别偏向零频两侧。整段汇总后，动作发生的先后顺序就看不到了。'))+
 `<small>${t('Both galleries show repetition 3 of 5 with an extra half-second on each side. Panels use individual peak scales. Window boundaries and gaps can affect the spectra.','两张图集都取每类第 3 次重复，动作前后各多取 0.5 秒，每格按自身峰值归一化。截窗和缺测都可能影响频谱。')}</small>`)}
 ${section('03','Push and pull have opposite signs','推和拉的旋向符号相反',
 signs+
 p('All five pushes were positive and all five pulls negative. The left-to-right swipe changed sign across repeats. A right-to-left swipe also gave five positive signs, just like a push. Sign alone cannot identify the gesture.','5 次推均为正，5 次拉均为负。左到右的横划出现了两种符号，右到左则与推一样，5 次全为正。可见仅凭正负号还无法确定是哪种动作。')+
 p('These signs refer to rotation in the measured I/Q plane. The two analyses use different rules at action boundaries and produce slightly different scores. Neither the I/Q convention nor the physical direction has been calibrated.','这些正负号描述的是 I/Q 平面上的旋转。两条分析流程在动作边界取帧的规则不同，所得数值略有差异。I/Q 符号与真实运动方向之间的关系仍待标定。')+
 more('Inspect the I/Q trajectories','展开七类动作的 I/Q 轨迹',chart('complex','3','The columns show raw I/Q (H), trial mean subtraction (M), a shared static reference for the recording (Z_file) and frame differences (D). Green marks the start. Selected frequencies can differ by column. Loops alone cannot establish a phase winding or count amplitude peaks.','从左到右是原始观测 H、减去本次动作均值 M、减去同一文件共用静态参考 Z_file、相邻帧复差分 D。绿色标记起点。各列可能选取不同频点，不能靠目测圈数确定累计相位或幅值峰数。')))}
 ${section('04','How much depends on the origin?','换一个原点，幅相占比会变吗？',
 p('The squared distance between adjacent complex samples splits into a radial term and an angular term weighted by both amplitudes. At the raw origin, the angular shares for one trip, a paused trip and two trips were 81.6%, 79.2% and 61.3% respectively. These are medians across five trials after averaging tone shares equally.','把相邻两个复数样本间的距离平方拆成径向项和角向项。角向项也受两帧幅值影响。以原始零点为参考，一次推拉、推停拉、连续两次推拉的角向占比分别为 81.6%、79.2% 和 61.3%。先对各频点的占比等权平均，再取五次重复的中位数。')+
 chart('double','4','Two successive round trips. Blue shows the radial component and orange the angular component. The right column rescales elapsed time to progress. The vertical scales differ.','连续两次推拉。蓝色为径向项，橙色为角向项。左列按秒显示，右列按动作进度对齐。上下两行纵轴刻度不同。')+
 p('For a push, changing the origin from raw zero to the recording’s static reference raised the median radial share from 10.6% to 42.0%. Translating both points preserves their distance but changes how much of the step looks radial. A larger angular share cannot tell us whether phase improves recognition.','以单推为例，从原始零点改用文件静态参考后，径向占比中位数从 10.6% 升至 42.0%。平移原点不改变两点间距离，却改变了其中有多少看起来沿径向运动。角向占比更大，不能推出相位对识别更有用。'))}
 ${section('05','Frame rate and frequency coverage','帧率和频点覆盖要分开看',
 p('The seven gesture files ran at about 33.3 frames per second, with a median frame interval of 30 ms. A given frequency was present in roughly 71% of frames. The table below uses separate recordings to compare acquisition settings.','本批七份动作记录约为每秒 33.3 帧，帧间隔中位数为 30 毫秒。单个频点的出现率中位数约为 71%。下表另取历史记录，对照几种采集配置。')+
 table([t('Recording','历史记录'),t('Frames/s','帧/秒'),t('Tones/frame¹','频点/帧¹'),t('Full frames','满 72 频点帧占比')],[[t('IPT · 1 file','IPT · 1 份'),'33.31','51','0%'],[t('CS · 3 plate files','CS 金属板 · 3 份'),'1.79–1.82','63–64','10.3–21.3%'],[t('CS · 12 belt files','CS 呼吸带 · 12 份'),'2.40','72','81.9%']],t('¹ Median valid tones per frame. The plate row gives ranges across three files. The belt row gives medians across 12 recordings with updated host software.','¹ 每帧有效频点数取中位数。金属板组列出三份文件的范围。呼吸带组使用更新后的上位机协议，列出十二份记录的中位数。'))+
 p('The IPT recording sampled more frequently but covered fewer frequencies per frame. The equipment and software configurations differed. These observations do not establish an IPT limit of 51 tones or a universal frame rate for either mode.','这些记录中，IPT 帧间隔更短，每帧覆盖的频点更少。采集配置并不相同，不能把 51 个频点写成 IPT 的上限，也不能把这些帧率当成协议规定的固定值。'))}
 </div>
 <div class="sources">${readingLink('widar',t('Doppler and direction','多普勒与方向'))}${readingLink('amphase',t('Amplitude and phase','幅值与相位'))}${readingLink('sampling',t('Sampling rate','采样率'))}</div>`;
}

function decemberClassification(){
 const section=(n,en,zh,content)=>`<section class="week-section"><div class="label">${n}</div><h2>${t(en,zh)}</h2>${content}</section>`;
 const table=(head,rows,caption)=>`<figure class="week-data"><table><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([name,...cells])=>`<tr><th scope="row">${name}</th>${cells.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table><figcaption>${caption}</figcaption></figure>`;
 const iq=t('20-bin I/Q','20 格 I/Q'), amp=t('20-bin amplitude','20 格幅值'), spectrum=t('Doppler spectrum','双边多普勒谱');
 const linear=t('Linear SVM','线性 SVM'), dtw=t('DTW + 1-NN','DTW 最近邻'), forest=t('Random forest','随机森林');
 const score=v=>`<span class="gesture-score"><span class="gesture-track" aria-hidden="true"><i style="width:${v*100}%"></i></span>${v.toFixed(3)}</span>`;
 const mainRows=[
  [t('Frame-level I/Q','原帧 I/Q'),dtw,0.991],[iq,dtw,0.991],[amp,linear,0.952],
  [iq,forest,0.930],[iq,linear,0.906],[iq,'1D CNN',0.861],[spectrum,linear,0.208],[spectrum,'2D CNN',0.139]
 ];
 const planeRows=[
  [t('Four-part statistics','四段统计'),linear,'0.910','0.922'],[iq,linear,'1.000','0.987'],
  [iq,'RBF SVM','0.987','0.933'],[iq,forest,'1.000','1.000'],[iq,dtw,'1.000','1.000'],
  [iq,'1D CNN','0.964','0.947'],[amp,'1D CNN','0.863','0.915'],[spectrum,'2D CNN','0.211','0.214']
 ];
 const bins=(label,peak)=>`<div><span>${label}</span><span class="gesture-bins" aria-hidden="true">${Array.from({length:20},(_,i)=>`<i${i+1===peak?' class="peak"':''}></i>`).join('')}</span></div>`;
 const align=`<figure class="gesture-example">${bins(t('Trial A','动作 A'),7)}${bins(t('Trial B','动作 B'),9)}<figcaption>${t('Illustration · Each bin spans 5% of a trial. A change in bin 7 of A can match a similar change in bin 9 of B.','示意图 · 每格占总时长的 5%。A 的第 7 格可以与 B 的第 9 格中相似的信号变化对齐。')}</figcaption></figure>`;
 return `<div class="weekly">
 ${section('01','From seven gestures to fifteen','从七类动作到十五类手势',
 p('Last week we looked for pauses and changes of direction. This week we asked whether standard classifiers could distinguish whole gestures recorded with Bluetooth IPT. We combined the seven gestures from 23 December with eight new classes recorded on 29 December.','上周我们观察了停顿、折返和运动方向在信号里留下的变化。这周我们想知道，常用分类方法能否从蓝牙 IPT 信号中区分完整手势。我们合并了 12 月 23 日的七类动作和 12 月 29 日新增的八类。')+
 p('The new gestures were clockwise and counterclockwise circles, a forward Z and a reverse Z, each in a horizontal or vertical plane. A reverse Z did not exactly retrace the forward path. In the 15-class task each plane counted separately.','新增轨迹包括顺时针画圈、逆时针画圈、正向画 Z 和反向画 Z。每种轨迹都在水平和垂直两个平面上完成，分别计类。反向 Z 没有严格沿原路径回描。')+
 p('Each class had five repetitions. We used three for training and two for validation, giving 45 training and 30 validation trials. We tried all ten ways to hold out the same two repetition numbers across classes. These splits reuse the same 75 trials, and the two dates contain different gestures.','每类重复五次，三次训练、两次验证，共 45 次训练、30 次验证。各类同步留出相同的两个重复序号，共十种划分。十种划分反复使用这 75 次动作，两个日期的手势类别没有交集。')+
 rowLink('updates/2026-12-23',t('Read the seven-gesture report','回看七类手势周报')))}
 ${section('02','What does one time bin contain?','一格里保留了什么？',
 p('For each trial we subtracted the mean of the two signal components, I and Q, separately at each of 72 frequencies. We split the elapsed time into 20 equal intervals and averaged valid I and Q readings in each interval. A three-second trial gives 0.15 seconds per bin and a six-second trial gives 0.30.','每次动作有 72 个频点。我们先对各频点的 I、Q 两个分量分别减去本次动作的均值，再把动作总时长等分为 20 格，在每格内按频点计算有效 I、Q 的均值。举例来说，3 秒的动作每格 0.15 秒，6 秒的动作每格 0.30 秒。')+
 align+
 p('A turn can occur earlier in one repetition. Dynamic time warping (DTW) matches similar parts in sequence while allowing local timing differences. We allowed a shift of up to 20% of the trial and assigned the label of the closest training example.','同一个转折在两次动作中可能出现得一早一晚。动态时间规整（DTW）保留先后顺序，允许相似的局部变化在时间上错开。本次最多相差总进度的 20%，再用匹配代价最低的训练样本的类别作为预测。'))}
 ${section('03','Comparing signals on the same 15 classes','同一批十五类手势，哪种输入得分高？',
 table([t('Input','输入'),t('Classifier','分类方法'),t('Mean macro F1','平均宏 F1')],mainRows.map(([x,y,v])=>[x,y,score(v)]),
 t('Each class contributes equally. Bars run from 0 to 1. Scores are means over ten splits. Random forests and convolutional neural networks (CNNs) average three seeds per split. SVM stands for support vector machine.','各类 F1 等权平均，条形范围为 0 到 1。表中报告十种划分的均值。随机森林和卷积神经网络（CNN）在每种划分内先平均三个种子。SVM 指支持向量机。'))+
 p('Both I/Q inputs with DTW classified every trial correctly on nine splits. When we held out repetitions four and five together, both methods mistook those two left-to-right swipes for Z gestures. With the same 20-bin I/Q, the 1D CNN beat the linear SVM on only one split.','两种 I/Q 输入配合 DTW，都在九种划分中全部判对。只有同时留出第 4、5 次时，两种方法都把这两次从左到右的横划判成了画 Z。固定使用 20 格 I/Q 时，一维 CNN 只在一种划分中超过线性 SVM。'))}
 ${section('04','Does the plane matter?','水平和垂直，哪个平面更容易分辨？',
 p('For this separate test we used only the 40 circle and Z trials. Within each plane we classified four trajectories. With 20-bin I/Q and a linear SVM, the two planes tied on nine of ten splits. Neither plane had a consistent advantage across methods.','这项对照只使用画圈和画 Z 的 40 次记录，在每个平面内分别做四分类。20 格 I/Q 配合线性 SVM 时，十种划分中有九种持平。综合各方法，未见某个平面稳定领先。')+
 more('Compare eight methods within each plane','展开八种方法的平面内结果',table([t('Input','输入'),t('Classifier','分类方法'),t('Horizontal','水平'),t('Vertical','垂直')],planeRows,
 t('Mean macro F1 over ten splits. Each plane had 20 trials, with 12 for training and 8 for validation per split.','表中为十种划分的平均宏 F1。每个平面各 20 次动作，每种划分 12 次训练、8 次验证。')))+
 p('Training on one plane and testing on the other gave a very different result. The same linear I/Q classifier got 2 of 20 correct from horizontal to vertical and 4 of 20 in reverse. Both the files and the plane changed, so we cannot separate their effects.','换到另一个平面验证时，同一套 I/Q 线性分类器从水平到垂直只判对 2/20，反向为 4/20。这个测试同时更换了文件和平面，无法单独判断两者各自的影响。'))}
 ${section('05','Elapsed seconds or relative time?','按秒划分和按进度划分，结果差多少？',
 table([t('I/Q with linear SVM','I/Q 配合线性 SVM'),t('Horizontal','水平'),t('Vertical','垂直')],
 [[t('Fixed 0.25 s bins','固定每格 0.25 秒'),'0.913','0.933'],[t('20 equal intervals per trial','按总时长等分 20 格'),'1.000','0.987']],
 t('Four trajectories within each plane, mean macro F1 across ten splits.','平面内四分类，十种划分的平均宏 F1。'))+
 p('Relative time scored higher on average in both planes. Fixed time bins leave empty positions after a short gesture. Timing can also reveal the label: forward and reverse horizontal Z gestures lasted 3.00–3.45 and 3.57–4.11 seconds. Equal bin counts alone cannot rule out duration cues.','两个平面内，按进度划分的平均分都更高。按秒划分时，短动作结束后会留下空格。水平正向 Z 用时 3.00–3.45 秒，反向 Z 用时 3.57–4.11 秒，两个范围没有交叠。统一格数仍无法排除时长线索。'))}
 ${section('06','How much of the Doppler spectrum was measured?','多普勒谱里有多少连续观测？',
 p('In the 15-class test, the linear SVM averaged 0.906 with 20-bin I/Q and 0.208 with the Doppler spectrum. Of 3,614 candidate half-second windows, only 445 had continuous observations at any frequency. In 426 of those, just one frequency qualified. The low score alone cannot tell us how much sparse coverage contributed.','回到十五类测试，同用线性 SVM，20 格 I/Q 得到 0.906，双边多普勒谱得到 0.208。3,614 个候选半秒窗中，只有 445 个窗存在满足连续观测要求的频点，其中 426 个窗只有一个频点可用。覆盖稀疏对低分的影响还需单独检验。')+
 p('In the WiFi study RFBoost, Doppler spectrograms outperformed raw channel measurements for most models tested on Widar3. Our Bluetooth experiment used different recordings and sampling conditions. Our 2D CNN already received a 9 × 10 spectrogram matrix. A future comparison could test how rendering that same matrix as an image changes the result.','WiFi 研究 RFBoost 在 Widar3 数据上的对照中，多数受测模型使用多普勒时频谱时优于原始信道信息。这里的蓝牙数据和采样条件不同。本轮二维 CNN 已经接收了 9 × 10 的时频谱矩阵，后续可比较把同一矩阵转为图片后输入的效果。')+
 cite('https://arxiv.org/html/2410.07230v1','RFBoost: Understanding and Boosting Deep WiFi Sensing via Physical Data Augmentation'))}
 </div><div class="sources">${readingLink('sampling',t('Sampling rate','采样率'))}${readingLink('widar',t('Doppler and direction','多普勒与方向'))}</div>`;
}
