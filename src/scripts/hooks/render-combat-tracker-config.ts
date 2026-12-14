import { renderTemplate } from '@util/foundry-api'

/**
 * Adds the Mythras "Automatically reduce AP" option to the core Combat Tracker settings dialog.
 *
 * Since V13 that dialog is an ApplicationV2: the hook receives a plain HTMLElement (not jQuery), and
 * the element itself may be the <form>. The checkbox saves straight to the world setting, so it does not
 * depend on how the core form gets submitted.
 */
export const RenderCombatTrackerConfig = {
  listen: (): void => {
    Hooks.on('renderCombatTrackerConfig', async (_app: any, element: HTMLElement) => {
      if (element.querySelector('.mythras-reduce-ap')) return

      const markup = await renderTemplate('systems/mythras/templates/combat/combat-config.hbs', {
        value: { reduceAp: game.settings.get('mythras', 'combat.reduceAp') }
      })
      const wrapper = document.createElement('div')
      wrapper.innerHTML = markup.trim()
      const group = wrapper.firstElementChild as HTMLElement | null
      if (!group) return

      // Re-check after the await: the application may have re-rendered while the template loaded.
      if (element.querySelector('.mythras-reduce-ap')) return

      const form = element instanceof HTMLFormElement ? element : element.querySelector('form') ?? element
      const groups = form.querySelectorAll<HTMLElement>('.form-group')
      const lastGroup = groups[groups.length - 1]
      const footer = form.querySelector<HTMLElement>('footer')
      if (lastGroup) lastGroup.after(group)
      else if (footer) footer.before(group)
      else form.append(group)

      group.querySelector<HTMLInputElement>('input[type="checkbox"]')?.addEventListener('change', (event) => {
        game.settings.set('mythras', 'combat.reduceAp', (event.currentTarget as HTMLInputElement).checked)
      })
    })
  }
}
