// TODO: don't have separate entries for target and caster for the same condition
export const BattleConstants: Record<string, number> = {
  'damageConstant': 1.871,
  'elementalAdvantage': 1.1,
  'decreasedAttack': 0.5, 
  'targetAttackDown': 0.5, 
  'attackUp': 1.5, 
  'targetAttackUp': 1.5,
  'casterHasDemonBladeUnleashed': 3,
  'targetHasDemonBladeUnleashed': 3,
  'attackUpGreat': 1.75,
  'casterHasOffenseMission': 1.1,
  'targetAttackUpGreat': 1.75, 
  'targetArchdemonsMight': 1.3, 
  'casterVigor': 1.3,
  'targetVigor': 0.3,
  'increasedCritDamage': 0.7,
  'rageSet': 0.3,
  'superhumanization': 1,
  'torrentSet': 0.1,
  'fervorSet': 0.2,
  'penetrationSet': 0.15,
  'casterHasIncreasePenetration': 0.25,
  'casterHasIncreasePenetrationGreater': 0.35,
  'targetDefenseUp': 0.6,
  'targetDefenseDown': -0.7,
  'target': 1.15,
  'caster-fury': 1.3,
  'spdUp': 1.3, 
  'casterEnraged': 1.2,
  'targetEnraged': 1.2,
  'perception': 0.15,
  'rampage': 0.2,
  'casterPromotionStack': 0.05,
  'casterHasStarsBlessing': 1.15,
  'trauma': -0.7,
  'targetHasTrauma': -0.7,
  'casterHasPossession': 1.25,
  'casterSpoilsStack': 0.2,
  'pilfer': -0.2,
  'targetPilfered': -0.2,
  'casterPilfered': 0.8,
  'fractureAttack': 0.2,
  'fractureDefense': 0.05,
  'targetLaceration': 1.15,
  'casterOverload': 1.5,
  'casterEnergyDepletion': 0.5,
  'casterHasGodOfBattle': 2,
  'casterHasDefenseMission': 1.1,
  'casterHasIndomitable': 0.3,
  'casterHasMorale': 0.1,
  'casterHasDetermination': 1.3,
  'lingeringFragrance': 0.05,
  'divinity': 0.2,
};

export const HeroConstants = {
  'beehooBurnMult': 1.3
};

// Used for the caster_has_buff field
export const CasterBuffs = [
  'atk-up', 'vigor', 'atk-up-great', 'crit-dmg-up', 'caster-defense-up', 'caster-speed-up',
  'caster-has-flame-alchemist', 'caster-has-multilayer-barrier', 'caster-invincible',
  'caster-perception', 'caster-enrage', 'caster-fury', 'caster-stealth'
];

export const DisplayConstants = {
  'font-family': '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Noto Sans",sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji"'
};
