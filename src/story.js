import { formatCurrency, getLocalePack } from "./i18n.js";

export const INITIAL_STATUS = {
  balance: 0,
  influence: 10,
  risk: 8,
  morality: 0
};

export function getMenuLines(language) {
  return getLocalePack(language).story.menuLines;
}

export function getSessionBootLines(language) {
  return getLocalePack(language).story.sessionBootLines;
}

export function getRefusalEvent(language, count) {
  const events = getLocalePack(language).story.refusalEvents;
  return events[Math.min(count, events.length - 1)];
}

export function getStageCount(language) {
  return getLocalePack(language).story.stages.length;
}

export function getStageDefinition(language, stageIndex) {
  return getLocalePack(language).story.stages[stageIndex] ?? null;
}

export function getStage(language, stageIndex, state) {
  const stage = getStageDefinition(language, stageIndex);
  if (!stage) {
    return null;
  }

  return {
    ...stage,
    prelude: stage.prelude(state, {
      formatCurrency: (value) => formatCurrency(value, language)
    })
  };
}

export function getChoiceRecord(language, stageIndex, choiceIndex) {
  const stage = getStageDefinition(language, stageIndex);
  return stage ? stage.choices[choiceIndex] : null;
}

export function getRecapLine(language, heading, choiceLabel) {
  return getLocalePack(language).story.recapLine({ heading, choiceLabel });
}

export function getInfluenceLabel(language, value) {
  return resolveThresholdLabel(getLocalePack(language).ui.status.influenceLevels, value);
}

export function getRiskLabel(language, value) {
  return resolveThresholdLabel(getLocalePack(language).ui.status.riskLevels, value);
}

function resolveThresholdLabel(levels, value) {
  return levels.find((level) => value >= level.min)?.label ?? levels[levels.length - 1].label;
}
