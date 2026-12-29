// Add one entry per published week. Keep existing date IDs stable.
const reports = [{
  render:()=>decemberClassification(),
  id:'2026-12-30', topic:'motion',
  week:['28 Dec 2026 – 3 Jan 2027','2026年12月28日–2027年1月3日'],
  title:['Can 20 time bins distinguish 15 gestures?','把一次动作分成 20 格，还能分清 15 类手势吗？'],
  note:['Across 75 trials, matching 20-bin I/Q sequences scored as well as matching individual frames to three decimal places. Both averaged 0.991 macro F1. Each class came from just one file, shared between training and validation.','75 次动作中，用 20 格 I/Q 和用原帧 I/Q 做序列匹配，平均宏 F1 保留三位小数均为 0.991。每类只有一份文件，训练和验证都用了这份文件中的不同重复。'],
  next:['Mix the target gestures in each new recording and vary the pace so that durations overlap. Reserve complete sessions and days for validation. Compare I/Q matching with amplitude classification, then check how much continuous frequency coverage and the choice of spectrogram input affect the result.','增加独立采集，每次混合录制各类手势，调整速度让不同动作的时长范围交叠。按完整会话和日期留出验证，比较 I/Q 匹配与幅值分类，再分别检查频点连续覆盖和时频图输入方式的影响。']
},{
  render:()=>decemberGestures(),
  id:'2026-12-23', topic:'motion',
  week:['21–27 Dec 2026','2026年12月21–27日'],
  title:['What can a pause or a reversal tell us?','七类手势中的停顿、折返与方向'],
  note:['In one session of 35 trials, a pause left a visible dip and pushes and pulls showed opposite rotation signs. Different durations and incomplete frequency coverage limit what we can infer from these patterns.','在同一次采集的 35 次动作中，推停拉的中段出现低谷，推和拉的旋向符号相反。动作时长和频点缺测仍会影响判断。'],
  next:['Use the same valid frame pairs within each action, exclude gaps and calibrate the physical direction before interpreting the sign. A second session is needed to check repeatability.','统一两条流程在动作窗内使用的有效帧对，排除跨缺口的数据，标定旋向与实际动作的关系，再用独立采集检验能否复现。']
}].sort((a,b)=>b.id.localeCompare(a.id));
const latestReport=reports[0];
