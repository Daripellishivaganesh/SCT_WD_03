import reactQuestions from './reactQuestions'
import javascriptQuestions from './javascriptQuestions'
import webQuestions from './webQuestions'
import aptitudeQuestions from './aptitudeQuestions'
import scienceQuestions from './scienceQuestions'
import gkQuestions from './gkQuestions'

export const questionBanks = {
  react: reactQuestions,
  javascript: javascriptQuestions,
  web: webQuestions,
  aptitude: aptitudeQuestions,
  science: scienceQuestions,
  gk: gkQuestions,
}

export function getQuestionsForCategory(sourceKey) {
  return questionBanks[sourceKey] || webQuestions
}
