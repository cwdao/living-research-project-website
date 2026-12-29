// Add one entry per published week. Keep existing date IDs stable.
const reports = [{
  render:()=>decemberGestures(),
  id:'2026-12-23', topic:'motion',
  week:['21–27 Dec 2026','2026年12月21–27日'],
  title:['What can a pause or a reversal tell us?','七类手势中的停顿、折返与方向'],
  note:['In one session of 35 trials, a pause left a visible dip and pushes and pulls showed opposite rotation signs. Different durations and incomplete frequency coverage limit what we can infer from these patterns.','在同一次采集的 35 次动作中，推停拉的中段出现低谷，推和拉的旋向符号相反。动作时长和频点缺测仍会影响判断。'],
  next:['Use the same valid frame pairs within each action, exclude gaps and calibrate the physical direction before interpreting the sign. A second session is needed to check repeatability.','统一两条流程在动作窗内使用的有效帧对，排除跨缺口的数据，标定旋向与实际动作的关系，再用独立采集检验能否复现。']
}].sort((a,b)=>b.id.localeCompare(a.id));
const latestReport=reports[0];
