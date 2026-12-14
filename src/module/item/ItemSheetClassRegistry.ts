import { registerSheet, unregisterSheet } from '@util/foundry-api'
import { SkillSheetMythras } from '@item/skill/sheet'
import { ItemSheetBase } from '@item/ItemSheetBase'
import { PhysicalItemSheetMythras } from '@item/physical/sheet'
import { SpellSheetMythras } from '@item/spell/sheet'
import { ArmorSheetMythras } from '@item/armor/sheet'
import { ItemMythras } from './base'
import { EquipmentSheetMythras } from './equipment/sheet'

export class ItemSheetClassRegistry {

  /**
   * If you want to offer alternative item sheets, this would be the place to add them
   */
  static registerSheetClasses() {
    console.log(`Mythras | register item sheet classes from registry`)
    try {
      // The core default sheet is the legacy ItemSheet; remove it so Mythras sheets are the only choice.
      unregisterSheet(Item, 'core', (foundry as any).appv1.sheets.ItemSheet)
    } catch (err) {
      console.warn('Mythras | could not unregister core item sheet', err)
    }
    ItemSheetClassRegistry.doRegister(SkillSheetMythras,
      ["standardSkill", "professionalSkill", "combatStyle", "magicSkill", "passion"], true)
    ItemSheetClassRegistry.doRegister(ItemSheetBase, ["hitLocation", "cultBrotherhood"], true)
    ItemSheetClassRegistry.doRegister(PhysicalItemSheetMythras,
      ["melee-weapon", "ranged-weapon", "currency", "storage"], true)
    ItemSheetClassRegistry.doRegister(EquipmentSheetMythras, ["equipment"], true)
    ItemSheetClassRegistry.doRegister(ArmorSheetMythras, ["armor"], true)
    ItemSheetClassRegistry.doRegister(SpellSheetMythras, ["spell"], true)
    // Todo gun sheet for type "ranged-weapon"?
  }

  private static doRegister(
    documentClass: new (...args: any[]) => ItemSheet<any, any>,
    types: string[],
    isDefault: boolean
  ) {
    registerSheet(Item, 'mythras', documentClass, {
      types: types,
      makeDefault: isDefault
    })
  }
}

