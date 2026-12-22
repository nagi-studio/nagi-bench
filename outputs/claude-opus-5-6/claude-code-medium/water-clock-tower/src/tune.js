// 物理调参(SI 单位);数值由 tools/sim.mjs 反复试验得到
export const TUNE = {
  flow: 13,        // 出水口流量 kg/s(恒定)
  wheelDamp: 13,   // 枢轮:轴承与水的阻力
  freq: 22,        // 接触刚度(固有频率)
  iters: 4,        // 每步约束求解迭代
  forkM: 5.0,      // 枢权质量,决定"多满才放行"
  forkMax: 0.33,   // 格叉最大下摆(弧度)
  slack: 0.004,    // 天条余量
  beamM: 6,        // 天衡质量
  beamBias: 0.09,  // 天衡偏重(使天关自然落下)
  selfLock: 0.03, // 天关自锁角
  bite: 0.026,     // 天关扣入深度
  armDamp: 5, armI: 0.004, // 木人手臂
  jackDamp: 30,    // 机轮轴承阻力
};
