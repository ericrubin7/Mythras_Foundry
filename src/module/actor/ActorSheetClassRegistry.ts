import { CharacterSheetMythras } from "@actor/character/sheet";
import { registerSheet, unregisterSheet } from "@util/foundry-api";
import { ActorMythras } from "./base";

export class ActorSheetClassRegistry {
  /**
   * If you want to offer alternative actor sheets, this would be the place to add them
   */
  static registerSheetClasses() {
    console.log(`Mythras | register actor sheet classes from registry`)
    try {
      // The core default sheet is the legacy ActorSheet; remove it so Mythras sheets are the only choice.
      unregisterSheet(Actor, 'core', (foundry as any).appv1.sheets.ActorSheet)
    } catch (err) {
      console.warn('Mythras | could not unregister core actor sheet', err)
    }
    ActorSheetClassRegistry.doRegister(CharacterSheetMythras, ["character"], true)
    // ToDo create vehicle, starship actors?
  }

  private static doRegister(documentClass: ConstructorOf<ActorSheet<ActorMythras>>, types: string[], isDefault: boolean) {
    registerSheet(Actor, 'mythras', documentClass, {
      types: types,
      makeDefault: isDefault
    })
  }
}
