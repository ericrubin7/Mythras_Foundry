import { ActorMythras, ActorSheetBase } from '@actor'
import { SkillMythras } from '@module/item/skill'

/**
 * Read a `data-*` attribute the way jQuery's `.data()` did (numbers, booleans and JSON are converted),
 * so values handed to the roller keep the same types they had before the jQuery removal.
 */
function readData(el: HTMLElement | null | undefined, key: string): any {
  const raw = el?.dataset?.[key]
  if (raw === undefined) return undefined
  if (raw === 'true') return true
  if (raw === 'false') return false
  if (raw === 'null') return null
  if (raw !== '' && String(+raw) === raw) return +raw
  if (/^(?:\{[\s\S]*\}|\[[\s\S]*\])$/.test(raw)) {
    try {
      return JSON.parse(raw)
    } catch {
      /* fall through to the raw string */
    }
  }
  return raw
}

export const RenderChatMessage = {
  listen: (): void => {
    // V13 replaced `renderChatMessage` (jQuery) with `renderChatMessageHTML` (native HTMLElement).
    Hooks.on('renderChatMessageHTML', (_message: ChatMessage, html: HTMLElement) => {
      html.querySelectorAll<HTMLElement>('.btn-contested-roll').forEach((button) => {
        button.addEventListener('click', async () => {
          // 1) Ensure there is exactly one controlled token
          const controlled = (game as any).canvas.tokens.controlled
          if (controlled.length !== 1) {
            return ui.notifications.warn(game.i18n.localize('MYTHRAS.MSG_Must_have_token_selected'))
          }
          const actor = controlled[0].actor as ActorMythras
          const actorSheet = actor.sheet as ActorSheetBase<ActorMythras>

          const skill = actor.sortedSkills[0] as SkillMythras

          const contestedActor = game.actors.get(
            readData(html.querySelector<HTMLElement>('[data-roll-actor-id]'), 'rollActorId')
          )
          const contestedSkill = contestedActor?.items.get(
            readData(html.querySelector<HTMLElement>('[data-roll-skill-id]'), 'rollSkillId')
          )
          const contestedScore = readData(html.querySelector<HTMLElement>('[data-roll-value]'), 'rollValue')
          const contestedSuccess = readData(html.querySelector<HTMLElement>('[data-roll-result]'), 'rollResult')
          const contestedRollDifficulty = readData(
            html.querySelector<HTMLElement>('[data-roll-difficulty]'),
            'rollDifficulty'
          )
          const contestedAugmentation = readData(
            html.querySelector<HTMLElement>('[data-roll-augmentation]'),
            'rollAugmentation'
          )

          if (!skill) {
            return ui.notifications.warn(game.i18n.localize('MYTHRAS.MSG_No_selectable_skills_found'))
          }

          if (!contestedActor || !contestedSkill) {
            actorSheet.handleSkillRoll(skill)
          } else {
            actorSheet.handleSkillRoll(skill, {
              contestedSkill: contestedSkill as SkillMythras,
              contestedActor,
              contestedScore: contestedScore,
              contestedSuccess: contestedSuccess,
              contestedRollDifficulty: contestedRollDifficulty,
              contestedRollAugmentation: contestedAugmentation
            })
          }
        })
      })
    })
  }
}
