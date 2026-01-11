import React from 'react';

export enum SpecialCircumstance {
  ANAPHYLAXIS = '过敏反应',
  ASTHMA = '哮喘重症',
  DROWNING = '溺水',
  HYPERKALEMIA = '高钾血症',
  OPIOID_OVERDOSE = '阿片类中毒',
  LOCAL_ANESTHETIC = '局麻药中毒',
  POST_CARDIAC_SURGERY = '心脏手术后',
  LVAD = 'LVAD装置',
  ELECTRIC_SHOCK = '电击伤',
  PREGNANCY = '孕期复苏',
  HYPERTHERMIA = '高体温',
  HYPOTHERMIA = '低体温',
  ORGANOPHOSPHATE = '有机磷中毒',
  TENSION_PNEUMOTHORAX = '张力性气胸',
  PULMONARY_EMBOLISM = '肺栓塞'
}

export interface DrugInfo {
  name: string;
  nameEn: string;
  indication: string;
  dosePerKg: string;
  unit: string;
  maxDose?: string;
  notes?: string;
  isHighAlert?: boolean;
  concentration?: string;
}

export interface GuidelinePoint {
  title: string;
  content: string;
  level?: 'critical' | 'important' | 'info';
}

export interface ResusStats {
  compressionRatio: string;
  ventilationRate: string;
  defibEnergy: string;
}

export interface TheorySection {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  icon: string;
  content: React.ReactNode;
}