import { exercises } from '../src/data/index.js'

const EXPECTED = [
  {
    id: 'pushup',
    name: '俯卧撑',
    nameEn: 'PUSHUP',
    focus: '胸、肩、肱三头肌',
    perSide: [7, 8, 9, 10],
    timed: [],
    names: [
      '墙壁俯卧撑',
      '上斜俯卧撑',
      '膝盖俯卧撑',
      '半俯卧撑',
      '标准俯卧撑',
      '窄距俯卧撑',
      '偏重俯卧撑',
      '单臂半俯卧撑',
      '杠杆俯卧撑',
      '单臂俯卧撑',
    ],
  },
  {
    id: 'squat',
    name: '深蹲',
    nameEn: 'SQUAT',
    focus: '大腿、臀部',
    perSide: [7, 8, 9, 10],
    timed: [],
    names: [
      '肩倒立深蹲',
      '折刀深蹲',
      '支撑深蹲',
      '半深蹲',
      '标准深蹲',
      '窄距深蹲',
      '偏重深蹲',
      '单腿半深蹲',
      '单腿辅助深蹲',
      '单腿深蹲',
    ],
  },
  {
    id: 'pullup',
    name: '引体向上',
    nameEn: 'PULLUP',
    focus: '背阔肌、肱二头肌、前臂',
    perSide: [7, 8, 9, 10],
    timed: [],
    names: [
      '垂直引体',
      '水平引体向上',
      '折刀引体向上',
      '半引体向上',
      '标准引体向上',
      '窄距引体向上',
      '偏重引体向上',
      '单臂半引体向上',
      '单臂辅助引体向上',
      '单臂引体向上',
    ],
  },
  {
    id: 'legRaise',
    name: '举腿',
    nameEn: 'LEG RAISE',
    focus: '腹肌、髋屈肌',
    perSide: [],
    timed: [],
    names: [
      '坐姿屈膝',
      '平卧抬膝',
      '平卧屈举腿',
      '平卧蛙举腿',
      '平卧直举腿',
      '悬垂屈膝',
      '悬垂屈举腿',
      '悬垂蛙举腿',
      '悬垂半举腿',
      '悬垂直举腿',
    ],
  },
  {
    id: 'bridge',
    name: '桥',
    nameEn: 'BRIDGE',
    focus: '脊柱、臀部、大腿后侧',
    perSide: [],
    timed: [],
    names: [
      '短桥',
      '直桥',
      '高低桥',
      '顶桥',
      '半桥',
      '标准桥',
      '下行桥',
      '上行桥',
      '合桥',
      '铁板桥',
    ],
  },
  {
    id: 'handstandPushup',
    name: '倒立撑',
    nameEn: 'HANDSTAND PUSHUP',
    focus: '肩、肱三头肌、斜方肌',
    perSide: [7, 8, 9, 10],
    timed: [1, 2, 3],
    names: [
      '靠墙顶立',
      '乌鸦式',
      '靠墙倒立',
      '半倒立撑',
      '标准倒立撑',
      '窄距倒立撑',
      '偏重倒立撑',
      '单臂半倒立撑',
      '杠杆倒立撑',
      '单臂倒立撑',
    ],
  },
]

const errors = []
const fail = (message) => errors.push(message)

if (exercises.length !== EXPECTED.length) {
  fail(`应有 ${EXPECTED.length} 艺，实际 ${exercises.length} 艺`)
}

EXPECTED.forEach((spec, exerciseIndex) => {
  const exercise = exercises[exerciseIndex]
  if (!exercise) {
    fail(`缺少训练项目：${spec.name}`)
    return
  }

  if (exercise.id !== spec.id) {
    fail(`${spec.name}：id 应为 ${spec.id}，实际 ${exercise.id}`)
  }
  if (exercise.name !== spec.name) {
    fail(`${spec.name}：中文名不符，实际 ${exercise.name}`)
  }
  if (exercise.nameEn !== spec.nameEn) {
    fail(`${spec.name}：英文名不符，实际 ${exercise.nameEn}`)
  }
  if (exercise.focus !== spec.focus) {
    fail(`${spec.name}：主练部位不符，实际 ${exercise.focus}`)
  }
  if (!Array.isArray(exercise.levels) || exercise.levels.length !== 10) {
    fail(`${spec.name}：应有 10 式`)
    return
  }

  exercise.levels.forEach((level, index) => {
    const step = index + 1
    const where = `${spec.name}第 ${step} 式`

    if (level.step !== step) {
      fail(`${where}：step 应为 ${step}，实际 ${level.step}`)
    }
    if (level.name !== spec.names[index]) {
      fail(`${where}：名称应为 ${spec.names[index]}，实际 ${level.name}`)
    }
    if (typeof level.nameEn !== 'string' || !level.nameEn.trim()) {
      fail(`${where}：缺少英文名`)
    }

    if (
      typeof level.summary !== 'string' ||
      !level.summary.trim() ||
      level.summary.length > 36 ||
      /[。！？.!?]$/.test(level.summary)
    ) {
      fail(`${where}：概要需为非空、不超过 36 字、句末不带标点`)
    }

    if (
      !Array.isArray(level.steps) ||
      level.steps.length < 3 ||
      level.steps.length > 5
    ) {
      fail(`${where}：动作步骤应为 3–5 条`)
    } else if (
      level.steps.some(
        (step) => typeof step !== 'string' || !step.endsWith('。'),
      )
    ) {
      fail(`${where}：每条动作步骤都应以“。”结尾`)
    }

    if (
      !Array.isArray(level.cues) ||
      level.cues.length < 2 ||
      level.cues.length > 4
    ) {
      fail(`${where}：要点应为 2–4 条`)
    } else if (
      level.cues.some((cue) => typeof cue !== 'string' || !cue.endsWith('。'))
    ) {
      fail(`${where}：每条要点都应以“。”结尾`)
    }

    if (!Array.isArray(level.targets) || level.targets.length !== 3) {
      fail(`${where}：训练目标应为 3 项`)
    } else {
      if (level.targets[0].label !== '初级') {
        fail(`${where}：第一项训练目标应为“初级”`)
      }
      if (level.targets[1].label !== '中级') {
        fail(`${where}：第二项训练目标应为“中级”`)
      }

      const finalLabel = step === 10 ? '精英' : '升级'
      if (level.targets[2].label !== finalLabel) {
        fail(`${where}：第三项训练目标应为“${finalLabel}”`)
      }

      const valuePattern = spec.timed.includes(step)
        ? /^\d+ 秒$/
        : /^\d+ 组 × \d+ 次$/
      if (!level.targets.every((target) => valuePattern.test(target.value))) {
        fail(`${where}：训练目标的数值格式不正确`)
      }
    }

    const shouldBePerSide = spec.perSide.includes(step)
    if (Boolean(level.perSide) !== shouldBePerSide) {
      fail(
        `${where}：perSide 应为 ${shouldBePerSide}，实际 ${Boolean(
          level.perSide,
        )}`,
      )
    }

    if (
      level.needs !== undefined &&
      (typeof level.needs !== 'string' || !level.needs.trim())
    ) {
      fail(`${where}：needs 存在时必须是非空字符串`)
    }
  })
})

if (errors.length > 0) {
  console.error(`内容校验失败，共 ${errors.length} 项：`)
  errors.forEach((message) => console.error(`- ${message}`))
  process.exitCode = 1
} else {
  const levelTotal = exercises.reduce(
    (total, exercise) => total + exercise.levels.length,
    0,
  )
  console.log(`内容校验通过：${exercises.length} 艺，共 ${levelTotal} 式。`)
}
