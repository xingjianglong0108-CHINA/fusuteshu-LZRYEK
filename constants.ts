import { SpecialCircumstance, DrugInfo, GuidelinePoint, ResusStats } from './types';

export const SPECIAL_DRUGS: Record<SpecialCircumstance, DrugInfo[]> = {
  [SpecialCircumstance.ANAPHYLAXIS]: [
    { name: '肾上腺素 (IM)', nameEn: 'Epinephrine IM', indication: '一线首选', dosePerKg: '0.01 mg/kg', unit: 'mg', maxDose: '0.5 mg', notes: '每5-15分钟重复一次；肌注优于皮下' },
    { name: '胰高血糖素 (IV)', nameEn: 'Glucagon', indication: '针对服用β阻滞剂者', dosePerKg: '0.03 mg/kg', unit: 'mg', maxDose: '1 mg', notes: '若肾上腺素无效时使用；不可妨碍标准PALS' },
    { name: '苯海拉明 (IV/IM)', nameEn: 'Diphenhydramine', indication: 'H1受体拮抗', dosePerKg: '1 mg/kg', unit: 'mg', maxDose: '50 mg', notes: '辅助用药，不能替代肾上腺素' },
    { name: '甲强龙 (IV)', nameEn: 'Methylprednisolone', indication: '预防迟发反应', dosePerKg: '2 mg/kg', unit: 'mg', maxDose: '125 mg' }
  ],
  [SpecialCircumstance.ASTHMA]: [
    { name: '硫酸镁 (IV)', nameEn: 'Magnesium Sulfate', indication: '严重支气管痉挛', dosePerKg: '50 mg/kg', unit: 'mg', maxDose: '2 g', notes: '滴注20分钟；警惕低血压' },
    { name: '氯胺酮 (IV)', nameEn: 'Ketamine', indication: '插管前镇静', dosePerKg: '1.5 mg/kg', unit: 'mg', notes: '支气管扩张作用；首选诱导药物' },
    { name: '特布他林 (IV/SC)', nameEn: 'Terbutaline', indication: '快速扩张支气管', dosePerKg: '0.01 mg/kg', unit: 'mg', maxDose: '0.25 mg' }
  ],
  [SpecialCircumstance.DROWNING]: [
    { name: '氧气', nameEn: 'Oxygen', indication: '100% 氧浓度', dosePerKg: '15 L/min', unit: 'L', notes: '早期目标：纠正低氧血症' },
    { name: '白蛋白 (5%)', nameEn: 'Albumin', indication: '容量复苏', dosePerKg: '10 ml/kg', unit: 'ml', notes: '根据灌注情况评估' }
  ],
  [SpecialCircumstance.HYPERKALEMIA]: [
    { name: '10% 葡萄糖酸钙', nameEn: 'Calcium Gluconate', indication: '拮抗钾的心脏毒性', dosePerKg: '60 mg/kg', unit: 'mg', isHighAlert: true, notes: '心电图宽QRS时立即推注' },
    { name: '胰岛素 + 葡萄糖', nameEn: 'Insulin + Glucose', indication: '钾离子向细胞内转移', dosePerKg: '0.1 U/kg', unit: 'U', notes: '葡萄糖 0.5-1g/kg；监测血糖' },
    { name: '碳酸氢钠 (5%)', nameEn: 'Sodium Bicarbonate', indication: '代谢性酸中毒相关', dosePerKg: '1 ml/kg', unit: 'ml', notes: '需保证充分通气' }
  ],
  [SpecialCircumstance.OPIOID_OVERDOSE]: [
    { name: '纳洛酮 (IV/IM/IN)', nameEn: 'Naloxone', indication: '逆转呼吸抑制', dosePerKg: '0.1 mg/kg', unit: 'mg', maxDose: '2 mg', notes: '先维持呼吸，不可因给药延迟CPR' },
    { name: '纳洛酮 (维持量)', nameEn: 'Naloxone Drip', indication: '长效阿片类中毒', dosePerKg: '0.04 mg/kg/hr', unit: 'mg/hr' }
  ],
  [SpecialCircumstance.LOCAL_ANESTHETIC]: [
    { name: '20% 脂肪乳剂 (首剂)', nameEn: 'Lipid Emulsion Bolus', indication: 'LAST中毒抢救', dosePerKg: '1.5 ml/kg', unit: 'ml', notes: '快速推注' },
    { name: '20% 脂肪乳剂 (维持)', nameEn: 'Lipid Drip', indication: '维持循环', dosePerKg: '0.25 ml/kg/min', unit: 'ml/min', notes: '最大量不超过12ml/kg' }
  ],
  [SpecialCircumstance.POST_CARDIAC_SURGERY]: [
    { name: '肾上腺素', nameEn: 'Epinephrine', indication: '标准PALS阶段', dosePerKg: '0.01 mg/kg', unit: 'mg', notes: '仅在1分钟电击/起搏无效后使用' },
    { name: '钙剂', nameEn: 'Calcium', indication: '术后心肌支持', dosePerKg: '20 mg/kg', unit: 'mg', notes: '根据电解质情况' }
  ],
  [SpecialCircumstance.LVAD]: [
    { name: '肝素', nameEn: 'Heparin', indication: '预防血栓', dosePerKg: '50-100 U/kg', unit: 'U', notes: '必须咨询装置专家' }
  ],
  [SpecialCircumstance.ELECTRIC_SHOCK]: [
    { name: '肾上腺素 (IV)', nameEn: 'Epinephrine', indication: '标准PALS给药', dosePerKg: '0.01 mg/kg', unit: 'mg', notes: '遵循标准PALS流程进行心脏骤停抢救' },
    { name: '胺碘酮 (IV)', nameEn: 'Amiodarone', indication: '难治性VF/pVT', dosePerKg: '5 mg/kg', unit: 'mg', maxDose: '300 mg', notes: '电击诱发VF常见，第3次除颤后使用' },
    { name: '乳酸钠林格液', nameEn: 'Ringer Lactate', indication: '大量扩容', dosePerKg: '20 ml/kg', unit: 'ml', notes: '维持尿量1-2ml/kg/hr防止肌红蛋白尿肾损伤' },
    { name: '甘露醇 (20%)', nameEn: 'Mannitol', indication: '渗透性利尿', dosePerKg: '0.5 g/kg', unit: 'g', notes: '预防广泛组织烧伤后的急性肾衰竭' }
  ],
  [SpecialCircumstance.PREGNANCY]: [
    { name: '肾上腺素', nameEn: 'Epinephrine', indication: '启动BLS/ALS', dosePerKg: '0.01 mg/kg', unit: 'mg', notes: '与标准PALS流程同步' }
  ],
  [SpecialCircumstance.HYPERTHERMIA]: [
    { name: '生理盐水 (4°C)', nameEn: 'Cold Saline', indication: '快速降温', dosePerKg: '30 ml/kg', unit: 'ml' },
    { name: '丹曲林 (恶性高热)', nameEn: 'Dantrolene', indication: '特殊中毒/反应', dosePerKg: '2.5 mg/kg', unit: 'mg' }
  ],
  [SpecialCircumstance.HYPOTHERMIA]: [
    { name: '温热晶体液 (42°C)', nameEn: 'Warm Fluids', indication: '核心回温', dosePerKg: '20 ml/kg', unit: 'ml' }
  ],
  [SpecialCircumstance.ORGANOPHOSPHATE]: [
    { name: '阿托品', nameEn: 'Atropine', indication: '解除胆碱能危象', dosePerKg: '0.05 mg/kg', unit: 'mg', notes: '重复至气道分泌物消失' },
    { name: '氯解磷定', nameEn: 'Pralidoxime', indication: '胆碱酯酶复活', dosePerKg: '25 mg/kg', unit: 'mg' }
  ],
  [SpecialCircumstance.TENSION_PNEUMOTHORAX]: [
    { name: '无', nameEn: 'N/A', indication: '立即物理减压', dosePerKg: '0', unit: '', notes: '第2肋间或第4/5肋间' }
  ],
  [SpecialCircumstance.PULMONARY_EMBOLISM]: [
    { name: '阿替普酶 (rtPA)', nameEn: 'rtPA', indication: '大面积肺栓塞溶栓', dosePerKg: '0.6 mg/kg', unit: 'mg', notes: '维持15分钟' }
  ]
};

export const GUIDELINE_TIPS: Record<SpecialCircumstance, GuidelinePoint[]> = {
  [SpecialCircumstance.ANAPHYLAXIS]: [
    { title: '标准PALS衔接', content: '特殊给药（如胰高血糖素）不应妨碍标准的ALS或PALS方案。', level: 'critical' },
    { title: '肌注时机', content: '早期诊断即刻给予IM肾上腺素。', level: 'important' }
  ],
  [SpecialCircumstance.ASTHMA]: [
    { title: '通气策略调整', content: '对于心脏骤停，在标准流程基础上调整通气：8-10次/分，避免自动PEEP及气胸。', level: 'critical' },
    { title: '张力性气胸评估', content: '哮喘引发停搏应高度怀疑张力性气胸，必要时双侧胸腔减压。', level: 'important' }
  ],
  [SpecialCircumstance.OPIOID_OVERDOSE]: [
    { title: '先救命后给药', content: '不应因给予纳洛酮延迟启动标准复苏程序（激活急救或开始CPR）。', level: 'critical' },
    { title: '高质量CPR优先', content: '心脏骤停时，优先进行高质量按压和通气，拮抗剂在无循环时极难起效。', level: 'important' }
  ],
  [SpecialCircumstance.POST_CARDIAC_SURGERY]: [
    { title: '关键转换时机', content: '见证下的VF/停搏：先尝试最多3次叠连电击或立即起搏；若1分钟内未获成功，必须立即转入标准PALS/CPR流程。', level: 'critical' },
    { title: '应急措施', content: '胸外按压可能损害吻合口，但在抢救1分钟后为了有效循环必须执行。', level: 'info' }
  ],
  [SpecialCircumstance.LVAD]: [
    { title: '有效灌注评估', content: '若无有效灌注（肤色异常、CRT延长、PETCO2 < 20 mmHg），应立即进行胸外按压。', level: 'critical' },
    { title: '衔接转换', content: '立即执行标准BLS/ALS流程，同时评估装置功能。', level: 'important' }
  ],
  [SpecialCircumstance.ELECTRIC_SHOCK]: [
    { title: '标准PALS核心', content: '电击伤复苏应严格遵循标准PALS指南。优先进行高质量CPR和快速除颤。', level: 'critical' },
    { title: '脊柱与骨折保护', content: '剧烈肌肉收缩或高空坠落可能导致脊柱损伤，复苏过程中需注意固定。', level: 'important' },
    { title: '多脏器损伤关注', content: '注意防治横纹肌溶解引起的肾衰竭、心肌挫伤及内脏出血。', level: 'info' }
  ],
  [SpecialCircumstance.PREGNANCY]: [
    { title: '启动流程', content: '起始步骤即为“启动 BLS/ALS”，包括高质量 CPR 和除颤。', level: 'critical' },
    { title: '手动左侧移位(LUD)', content: '在标准流程中加入LUD操作，以减轻下腔静脉压迫。', level: 'important' }
  ],
  [SpecialCircumstance.DROWNING]: [
    { title: '先给通气', content: '优先5次通气，随后启动15:2的CPR。', level: 'critical' }
  ],
  [SpecialCircumstance.HYPERKALEMIA]: [
    { title: '心电图宽QRS', content: '只要存在QRS增宽或T波高尖，立即给钙。', level: 'critical' }
  ],
  [SpecialCircumstance.LOCAL_ANESTHETIC]: [
    { title: '脂肪乳优先', content: '避免使用高剂量肾上腺素(>10mcg/kg)，可加重中毒。', level: 'important' }
  ],
  [SpecialCircumstance.HYPERTHERMIA]: [{ title: '环境撤离', content: '撤离高温环境，剪开衣服，蒸发降温。', level: 'critical' }],
  [SpecialCircumstance.HYPOTHERMIA]: [{ title: '给药频率', content: '30-34°C给药间隔延长至标准时间2倍。', level: 'critical' }],
  [SpecialCircumstance.ORGANOPHOSPHATE]: [{ title: '洗胃除污', content: '除污与阿托品化同步，保护医护不被二次污染。', level: 'important' }],
  [SpecialCircumstance.TENSION_PNEUMOTHORAX]: [{ title: '诊断线索', content: '气管移位、患侧呼吸音消失、颈静脉充盈。', level: 'critical' }],
  [SpecialCircumstance.PULMONARY_EMBOLISM]: [{ title: '溶栓禁忌', content: '评估出血风险，若停搏则禁忌相对。', level: 'important' }]
};

export const RESUS_STATS: Record<SpecialCircumstance, ResusStats> = {
  [SpecialCircumstance.ANAPHYLAXIS]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4 J/kg' },
  [SpecialCircumstance.ASTHMA]: { compressionRatio: '15:2', ventilationRate: '8-10 (限速)', defibEnergy: '2-4 J/kg' },
  [SpecialCircumstance.DROWNING]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4 J/kg' },
  [SpecialCircumstance.HYPERKALEMIA]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4 J/kg' },
  [SpecialCircumstance.OPIOID_OVERDOSE]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4 J/kg' },
  [SpecialCircumstance.LOCAL_ANESTHETIC]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4 J/kg' },
  [SpecialCircumstance.POST_CARDIAC_SURGERY]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4 J/kg' },
  [SpecialCircumstance.LVAD]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4 J/kg' },
  [SpecialCircumstance.ELECTRIC_SHOCK]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4-10 J/kg' },
  [SpecialCircumstance.PREGNANCY]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4 J/kg' },
  [SpecialCircumstance.HYPERTHERMIA]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4 J/kg' },
  [SpecialCircumstance.HYPOTHERMIA]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4 J/kg' },
  [SpecialCircumstance.ORGANOPHOSPHATE]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4 J/kg' },
  [SpecialCircumstance.TENSION_PNEUMOTHORAX]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4 J/kg' },
  [SpecialCircumstance.PULMONARY_EMBOLISM]: { compressionRatio: '15:2', ventilationRate: '20-30', defibEnergy: '2-4 J/kg' }
};