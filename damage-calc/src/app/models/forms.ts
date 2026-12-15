import * as _ from 'lodash-es'
import { DefensePreset, ReductionPreset } from './target-presets';
import { BattleConstants } from 'src/assets/data/constants';
import { Artifact, ArtifactDamageType } from './artifact';

// The | null here is to suppress a warning when using ?. in the html to check for a value in FormDefaults
// TODO: this should probably be moved out of here since it's just a large amount data
export const FormDefaults: Record<string, {max?: number, min?: number, defaultValue?: number, default?: boolean, step?: number, hint?: string, icon?: string, svgIcon?: boolean} | null> = {
    attack: {
        max: 10000,
        min: 200,
        defaultValue: 2500
    },
    casterEffectiveness: {
        max: 500,
        min: 0,
        defaultValue: 100
    },
    effectResistance: {
        max: 400,
        min: 0,
        defaultValue: 200
    },
    heroLevel: {
        max: 60,
        min: 1,
        defaultValue: 60
    },
    artifactLevel: {
        max: 30,
        min: 0,
        defaultValue: 30
    },
    artifactProc: {
        icon: 'icons/artifact.png',
        default: true
    },
    critDamage: {
        max: 350,
        min: 150,
        defaultValue: 250
    },
    targetDefense: {
        max: 5000,
        min: 200,
        defaultValue: 1000
    },
    targetDefenseDownAftermath: {
        icon: 'debuffs/defense-debuff.png',
        hint: 'targetDefenseDownAftermathHint',
        default: false
    },
    casterMaxHP: {
        max: 50000,
        min: 1000,
        defaultValue: 10000
    },
    casterMaxHPIncrease: {
        max: 10,
        min: 0,
        defaultValue: 0
    },
    casterLingeringFragranceStack: {
        max: 5,
        min: 0,
        defaultValue: 0,
        icon: 'buffs/lingering-fragrance-buff.png'
    },
    casterDivinityStack: {
        max: 4,
        min: 0,
        defaultValue: 0,
        icon: 'buffs/divinity-buff.png'
    },
    casterHasMorale: {
        icon: 'buffs/morale-buff.png',
        default: false
    },
    casterHasMoraleStack: {
        max: 10,
        min: 0,
        defaultValue: 0,
    },
    casterDirgeBulletStack: {
        max: 10,
        min: 0,
        defaultValue: 0,
    },
    casterZealStack: {
        max: 2,
        min: 0,
        defaultValue: 0,
    },
    casterPoisonMistStack: {
        max: 20,
        min: 0,
        defaultValue: 0,
    },
    casterInjury: {
        max: 25000,
        min: 0,
        defaultValue: 0
    },
    allyMaxHP: {
        max: 50000,
        min: 1000,
        defaultValue: 10000
    },
    casterDefenseUp: {
        icon: 'buffs/defense-buff.png'
    },
    casterHasIndomitable: {
        icon: 'buffs/indomitable-buff.png',
        default: false
    },
    casterDefenseDown: {
        icon: 'debuffs/defense-debuff.png'
    },
    casterHasStarsBlessing: {
        icon: 'buffs/stars-blessing-buff.png'
    },
    casterHasWarGod: {
        icon: 'buffs/war-god-buff.png'
    },
    casterHasSpecialFriendship: {
        icon: 'buffs/special-friendship-buff.png'
    },
    casterHasSuperhumanization: {
        icon: 'buffs/superhumanization-buff.png'
    },
    targetHasSuperhumanization: {
        icon: 'buffs/superhumanization-buff.png'
    },
    casterHasPossession: {
        icon: 'buffs/possession-buff.png'
    },
    casterHasTrauma: {
        icon: 'debuffs/trauma-debuff.png'
    },
    targetHasTrauma: {
        icon: 'debuffs/trauma-debuff.png'
    },
    exclusiveEquipment1: {
        icon: 'icons/one.png'
    },
    exclusiveEquipment2: {
        icon: 'icons/two.png'
    },
    exclusiveEquipment3: {
        icon: 'icons/three.png'
    },
    extraDualOrCounter: {
        icon: 'buffs/dual-attack-buff.png'
    },
    skillTreeCompleted: {
        default: true,
        icon: 'icons/skill_tree.png'
    },
    casterSpeedUp: {
        icon: 'buffs/speed-buff.png'
    },
    casterRampage: {
        icon: 'buffs/rampage-buff.png'
    },
    targetHasRampage: {
        icon: 'buffs/rampage-buff.png'
    },
    targetSpeedUp: {
        icon: 'buffs/speed-buff.png'
    },
    casterSpeedDown: {
        icon: 'debuffs/speed-debuff.png'
    },
    targetSpeedDown: {
        icon: 'debuffs/speed-debuff.png'
    },
    casterEnraged: {
        icon: 'buffs/rage-buff.png'
    },
    targetEnraged: {
        icon: 'buffs/rage-buff.png'
    },
    casterFury: {
        icon: 'buffs/rage-buff.png'
    },
    beehooPassive: {
        icon: 'heroes/beehoo-icon.png'
    },
    casterFullFocus: {
        icon: 'icons/full-charge.svg',
        svgIcon: true
    },
    casterFullFightingSpirit: {
        icon: 'icons/full-charge.svg',
        svgIcon: true
    },
    casterHasBarrier: {
        icon: 'buffs/barrier-buff.png',
        default: true
    },
    targetHasBarrier: {
        icon: 'buffs/barrier-buff.png'
    },
    casterHasStealth: {
        icon: 'buffs/stealth-buff.png'
    },
    targetHasDebuff: {
        icon: 'icons/e7-chevron-down.png'
    },
    targetHasBuff: {
        icon: 'icons/e7-chevron-up.png'
    },
    casterHasMultilayerBarrier: {
        icon: 'buffs/multilayer-barrier-buff.png'
    },
    casterDebuffed: {
        icon: 'icons/e7-chevron-down.png'
    },
    casterPerception: {
        icon: 'buffs/perception-buff.png'
    },
    targetMagicNailed: {
        icon: 'debuffs/nail-debuff.png'
    },
    targetAttackUp: {
        icon: 'buffs/attack-buff.png'
    },
    targetAttackDown: {
        icon: 'debuffs/attack-debuff.png'
    },
    targetAttackUpGreat: {
        icon: 'buffs/greater-attack-buff.png'
    },
    targetArchdemonsMight: {
        icon: 'buffs/archdemons-might-buff.png'
    },
    targetAsleep: {
        icon: 'debuffs/sleep-debuff.png'
    },
    targetProvoked: {
        icon: 'debuffs/provoke-debuff.png'
    },
    targetStunned: {
        icon: 'debuffs/stun-debuff.png'
    },
    targetSilenced: {
        icon: 'debuffs/silence-debuff.png'
    },
    casterHasNeoPhantomSword: {
        icon: 'buffs/neo-phantom-sword-buff.png'
    },
    casterHasDemonBladeUnleashed: {
        icon: 'buffs/demon_blade_unleashed-buff.png',
        default: true
    },
    targetHasDemonBladeUnleashed: {
        icon: 'buffs/demon_blade_unleashed-buff.png'
    },
    casterInvincible: {
        icon: 'buffs/invincible-buff.png'
    },
    casterAboveHalfHP: {
        icon: 'icons/half-hp.png',
        default: true
    },
    casterBelow30PercentHP: {
        icon: 'icons/30-hp.png',
        default: false
    },
    casterHasImmensePower: {
        icon: 'buffs/immense-power-buff.png',
        default: true
    },
    casterHasFlameAlchemist: {
        icon: 'buffs/flame-alchemist-buff.png',
        default: true
    },
    casterHasArchdemonsMight: {
        icon: 'buffs/archdemons-might-buff.png',
    },
    targetIsHighestMaxHP: {
        icon: 'icons/highest-hp.png',
    },
    targetIsHighestDefense: {
        icon: 'icons/highest-def.png',
    },
    casterHasBzzt: {
        icon: 'buffs/bzzt-buff.png',
        default: true
    },
    casterHasGodOfBattle: {
        icon: 'buffs/god-of-battle-buff.png',
    },
    casterHasCollapse: {
        icon: 'debuffs/collapse-debuff.png',
        default: false
    },
    casterHasDefenseMission: {
        icon: 'buffs/defense-mission-buff.png',
        default: false
    },
    casterHasDetermination: {
        icon: 'buffs/determination-buff.png',
        default: false
    },
    casterOverload: {
        icon: 'buffs/overload-buff.png',
        default: false
    },
    casterEnergyDepletion: {
        icon: 'debuffs/energy-depletion-debuff.png',
        default: false
    },
    targetHasCollapse: {
        icon: 'debuffs/collapse-debuff.png',
        default: false
    },
    casterHasCascade: {
        icon: 'buffs/cascade-buff.png',
        default: false
    },
    casterHasAbundance: {
        icon: 'buffs/abundance-buff.png',
        default: false
    },
    casterHasChallenge: {
        icon: 'buffs/challenge-buff.png',
        default: false
    },
    casterHasExplosives: {
        icon: 'buffs/explosives-buff.png',
        default: false
    },
    casterHasOathOfPunishment: {
        icon: 'buffs/oath-of-punishment.png',
        default: false
    },
    casterHasBloodAura: {
        icon: 'buffs/blood-aura-buff.png',
        default: false
    },
    casterHasKnowledgeOfTheStars: {
        icon: 'buffs/knowledge-of-the-stars-buff.png',
        default: false
    },
    casterHasOffenseMission: {
        icon: 'buffs/offense-mission-buff.png',
        default: false
    },
    casterHasIncreasePenetration: {
        icon: 'buffs/increase-penetration-buff.png',
        default: false
    },
    casterHasIncreasePenetrationGreater: {
        icon: 'buffs/increase-penetration-greater-buff.png',
        default: false
    },
    numberOfTargets: {
        max: 9,
        min: 1,
        defaultValue: 4
    },
    numberOfHits: {
        max: 3,
        min: 1,
        defaultValue: 1
    },
    targetAttack: {
        max: 10000,
        min: 200,
        defaultValue: 2000
    },
    targetCurrentHP: {
        max: 50000,
        min: 1,
        defaultValue: 10000
    },
    targetMaxHP: {
        max: 50000,
        min: 1000,
        defaultValue: 10000
    },
    targetInjuries: {
        max: 25000,
        min: 0,
        defaultValue: 0
    },
    targetCurrentHPPercent: {
        max: 100,
        min: 1,
        defaultValue: 100
    },
    targetSpeed: {
        max: 350,
        min: 70,
        defaultValue: 150
    },
    targetNumberOfBuffs: {
        max: 10,
        min: 0,
        defaultValue: 0
    },
    targetNumberOfDebuffs: {
        max: 10,
        min: 0,
        defaultValue: 0
    },
    enemyNumberOfDebuffs: {
        max: 10,
        min: 0,
        defaultValue: 0
    },
    targetNumberOfBleeds: {
        max: 10,
        min: 0,
        defaultValue: 0
    },
    targetBleedDetonate: {
        max: 10,
        min: 0,
        defaultValue: 0
    },
    targetBurnDetonate: {
        max: 10,
        min: 0,
        defaultValue: 0
    },
    targetBombDetonate: {
        max: 10,
        min: 0,
        defaultValue: 0
    },
    targetAboveHalfHP: {
        icon: 'icons/half-hp.png',
        default: true
    },
    casterCurrentHPPercent: {
        max: 100,
        min: 1,
        defaultValue: 100
    },
    casterCurrentHP: {
        max: 50000,
        min: 1,
        defaultValue: 10000
    },
    casterDefense: {
        max: 5000,
        min: 200,
        defaultValue: 750
    },
    casterSpeed: {
        max: 350,
        min: 70,
        defaultValue: 150
    },
    casterNumberOfBuffs: {
        max: 10,
        min: 0,
        defaultValue: 0
    },
    alliesNumberOfBuffs: {
        max: 40,
        min: 0,
        defaultValue: 0
    },
    casterTurn: {
        default: true,
        icon: 'icons/alarm.svg',
        svgIcon: true
    },
    // TODO: default of casterBuffed depending on other buff boxes
    casterBuffed: {
        icon: 'icons/e7-chevron-up.png',
        default: true,
    },
    // TODO: caster has bzzt (and other unique buffs from passive) default to true? Check on queryparams stuff w/ that
    casterFocus: {
        max: 5,
        min: 0,
        defaultValue: 0
    },
    casterSpoilsStack: {
        max: 4,
        min: 0,
        defaultValue: 0
    },
    targetFractureStack: {
        max: 10,
        min: 0,
        defaultValue: 0
    },
    casterFractureStack: {
        max: 10,
        min: 0,
        defaultValue: 0
    },
    casterFightingSpirit: {
        max: 100,
        min: 0,
        defaultValue: 0,
        step: 5
    },
    casterElementalWisdomStack: {
        max: 3,
        min: 0,
        defaultValue: 0,
        step: 1
    },
    casterPromotionStack: {
        max: 6,
        min: 0,
        defaultValue: 0,
        step: 1
    },
    criticalHitStack: {
        max: 50,
        min: 0,
        defaultValue: 0
    },
    nonAttackSkillStack: {
        max: 10,
        min: 0,
        defaultValue: 0
    },
    singleAttackStack: {
        max: 3,
        min: 0,
        defaultValue: 0
    },
    dualAttackStack: {
        max: 5,
        min: 0,
        defaultValue: 0
    },
    attackSkillStack: {
        max: 3,
        min: 0,
        defaultValue: 0
    },
    turnStack: {
        max: 20,
        min: 0,
        defaultValue: 0
    },
    AOEStack: {
        max: 5,
        min: 0,
        defaultValue: 0
    },
    casterAttackedStack: {
        max: 3,
        min: 0,
        defaultValue: 0
    },
    numberOfDeaths: {
        max: 8,
        min: 0,
        defaultValue: 0
    },
    enemyCounterStack: {
        max: 5,
        min: 0,
        defaultValue: 0
    },
    highestAllyAttack: {
        max: 10000,
        min: 200,
        defaultValue: 4000
    },
    highestAllyAttackUp: {
        icon: 'buffs/attack-buff.png'
    },
    highestAllyAttackUpGreat: {
        icon: 'buffs/greater-attack-buff.png'
    },
    highestAllyAttackDown: {
        icon: 'debuffs/attack-debuff.png'
    },
    S3OnCooldown: {
        default: true,
        icon: 'icons/battery-low.svg',
        svgIcon: true
    },
    skill3Stack: {
        max: 3,
        min: 0,
        defaultValue: 0
    },
    skill1Stack: {
        max: 3,
        min: 0,
        defaultValue: 0
    },
    enemyDefeated: {
        icon: 'icons/skull.svg',
        svgIcon: true,
        default: true
    },
    inBattleHP: {
        default: false,
        hint: 'inBattleHPHint',
        icon: 'icons/full-hp.png'
    },
    soulburnStack: {
        max: 2,
        min: 0,
        defaultValue: 0
    },
    numberOfSouls: {
        max: 80,
        min: 0,
        defaultValue: 0
    },
}

export const TargetAttackModifiers = [
    'targetAttackDown', 'targetAttackUp', 'targetAttackUpGreat', 'targetVigor', 'targetEnraged', 'targetArchdemonsMight', 'targetHasDemonBladeUnleashed'
]

export class DamageFormData {
    // Make sure to periodically comment the next line to ensure functions are being passed the right params
    [key: string]: string | number | boolean | DefensePreset | ReductionPreset | undefined | ((artifact: Artifact) => number) | ((heroMultiplier: number) => number) | Record<string, number>;
    AOEStack: number;
    heroLevel: number;
    artifactLevel: number;
    artifactProc: boolean;
    attack: number;
    attackImprint: number;
    attackIncreasePercent: number;
    beehooPassive: boolean;
    damageIncrease: number;
    decreasedAttack: boolean;
    casterAboveHalfHP: boolean;
    casterBelow30PercentHP: boolean;
    casterAttackedStack: number;
    casterCurrentHP: number;
    casterCurrentHPPercent: number;
    casterDebuffed: boolean;
    casterDefense: number;
    casterDefenseUp: boolean;
    casterDefenseDown: boolean;
    casterHasIndomitable: boolean;
    casterElementalWisdomStack: number;
    casterEffectiveness: number;
    casterPromotionStack: number;
    casterEnraged: boolean;
    casterFocus: number;
    casterFullFightingSpirit: boolean;
    casterHasBarrier: boolean;
    casterFightingSpirit: number;
    casterSpoilsStack: number;
    casterFractureStack: number;
    casterFullFocus: boolean;
    casterFury: boolean;
    casterBuffed: boolean;
    casterHasBzzt: boolean;
    casterHasGodOfBattle: boolean;
    casterHasCollapse: boolean;
    casterHasDefenseMission: boolean;
    casterHasDetermination: boolean;
    casterOverload: boolean;
    casterEnergyDepletion: boolean;
    targetHasCollapse: boolean;
    casterHasAbundance: boolean;
    casterHasChallenge: boolean;
    casterHasExplosives: boolean;
    casterHasOathOfPunishment: boolean;
    casterHasBloodAura: boolean;
    casterHasKnowledgeOfTheStars: boolean;
    casterHasOffenseMission: boolean;
    casterHasIncreasePenetration: boolean;
    casterHasIncreasePenetrationGreater: boolean;
    casterHasFlameAlchemist: boolean;
    casterHasArchdemonsMight: boolean;
    casterHasImmensePower: boolean;
    casterHasMultilayerBarrier: boolean;
    casterHasNeoPhantomSword: boolean;
    casterHasDemonBladeUnleashed: boolean;
    targetHasDemonBladeUnleashed: boolean;
    casterHasStealth: boolean;
    casterHasTrauma: boolean;
    casterPilfered: boolean;
    targetRuptured: boolean;
    casterHasStarsBlessing: boolean;
    casterHasWarGod: boolean;
    casterHasSpecialFriendship: boolean;
    casterHasSuperhumanization: boolean;
    targetHasSuperhumanization: boolean;
    casterHasPossession: boolean;
    casterInjury: number;
    casterInvincible: boolean;
    casterMaxHP: number;
    casterMaxHPIncrease: number;
    casterLingeringFragranceStack: number;
    casterDivinityStack: number;
    casterHasMorale: boolean;
    casterHasMoraleStack: number;
    casterDirgeBulletStack: number;
    casterZealStack: number;
    casterPoisonMistStack: number;
    casterTurn: boolean;
    allyMaxHP: number;
    casterNumberOfBuffs: number;
    alliesNumberOfBuffs: number;
    casterPerception: boolean;
    casterSpeed: number;
    casterSpeedUp: boolean;
    casterRampage: boolean;
    casterSpeedDown: boolean;
    casterVigor: boolean;
    critDamage: number;
    increasedCritDamage: boolean;
    criticalHitStack: number;
    damageReduction: number;
    additionalDamageReduction: number;
    damageTransfer: number
    penetrationResistance: number
    defensePercentUp: number;
    defensePreset?: DefensePreset;
    dualAttackStack: number;
    elementalAdvantage: boolean;
    enemyCounterStack: number;
    enemyNumberOfDebuffs: number;
    enemyDefeated: boolean;
    effectResistance: number;
    exclusiveEquipment1: boolean;
    exclusiveEquipment2: boolean;
    exclusiveEquipment3: boolean;
    extraDualOrCounter: boolean;
    heroID: string;
    highestAllyAttack: number;
    highestAllyAttackUp: boolean;
    highestAllyAttackUpGreat: boolean;
    highestAllyAttackDown: boolean;
    inBattleHP: boolean;
    attackUp: boolean;
    attackUpGreat: boolean;
    molagoras1: number;
    molagoras2: number;
    molagoras3: number;
    nonAttackSkillStack: number;
    attackSkillStack: number;
    numberOfDeaths: number;
    numberOfHits: number;
    numberOfTargets: number;
    fervorSet: boolean;
    penetrationSet: boolean;
    pursuitSet: boolean;
    rageSet: boolean;
    reductionPreset?: ReductionPreset;
    S3OnCooldown: boolean;
    singleAttackStack: number;
    skill3Stack: number;
    skill1Stack: number;
    skillTreeCompleted: boolean;
    soulburnStack: number;
    numberOfSouls: number;
    targetAsleep: boolean;
    targetAttack: number;
    targetBleedDetonate: number;
    targetBombDetonate: number;
    targetBurnDetonate: number;
    targetAboveHalfHP: boolean;
    targetCurrentHP: number;
    targetCurrentHPPercent: number;
    targetDefense: number;
    targetDefenseIncrease: number;
    targetDefenseDown: boolean;
    targetFractured: boolean;
    targetFractureStack: number;
    targetLaceration: boolean;
    targetPilfered: boolean;
    targetDefenseDownAftermath: boolean;
    targetDefenseUp: boolean;
    targetEnraged: boolean;
    targetFury: boolean;
    targetHasBarrier: boolean;
    targetHasBuff: boolean;
    targetHasDebuff: boolean;
    targetHasTrauma: boolean;
    targetInjuries: number;
    targetIsHighestMaxHP: boolean;
    targetIsHighestDefense: boolean;
    targetMagicNailed: boolean;
    targetMaxHP: number;
    targetNumberOfBleeds: number;
    targetNumberOfDebuffs: number;
    targetProvoked: boolean;
    targetSilenced: boolean;
    targetVigor: boolean;
    targetSpeed: number;
    targetSpeedUp: boolean;
    targetSpeedDown: boolean;
    targetStunned: boolean;
    targetTargeted: boolean;
    torrentSetStack: number;
    turnStack: number;

    inputOverrides: Record<string, number>;

    // These two functions are mostly used for the damage graph
    get casterFinalAttack() {
        return this.inputOverrides['attack'] ? this.inputOverrides['attack'] : this.attack;
    }

    get casterFinalCritDamage() {
        return this.inputOverrides['critDamage'] ? this.inputOverrides['critDamage'] : this.critDamage;
    }

    constructor(data: any) {
        this.AOEStack = _.get(data, 'AOEStack', 0);
        this.artifactLevel = _.get(data, 'artifactLevel', 30);
        this.heroLevel = _.get(data, 'heroLevel', 60);
        this.artifactProc = _.get(data, 'artifactProc', true);
        this.attack = _.get(data, 'attack', 2500);
        this.attackImprint = _.get(data, 'attackImprint', 0);
        this.attackIncreasePercent = _.get(data, 'attackIncreasePercent', 0);
        this.beehooPassive = _.get(data, 'beehooPassive', false);
        this.damageIncrease = _.get(data, 'damageIncrease', 0);
        this.decreasedAttack = _.get(data, 'decreasedAttack', false);
        this.casterAboveHalfHP = _.get(data, 'casterAboveHalfHP', true);
        this.casterBelow30PercentHP = _.get(data, 'casterBelow30PercentHP', false);
        this.casterAttackedStack = _.get(data, 'casterAttackedStack', 0);
        this.casterCurrentHP = _.get(data, 'casterCurrentHP', 10000);
        this.casterCurrentHPPercent = _.get(data, 'casterCurrentHPPercent', 100);
        this.casterDebuffed = _.get(data, 'casterDebuffed', false);
        this.casterDefense = _.get(data, 'casterDefense', 750);
        this.casterDefenseUp = _.get(data, 'casterDefenseUp', false);
        this.casterDefenseDown = _.get(data, 'casterDefenseDown', false);
        this.casterHasIndomitable = _.get(data, 'casterHasIndomitable', false);
        this.casterEnraged = _.get(data, 'casterEnraged', false);
        this.casterEffectiveness = _.get(data, 'casterEffectiveness', 100);
        this.casterElementalWisdomStack = _.get(data, 'casterElementalWisdomStack', 0);
        this.casterPromotionStack = _.get(data, 'casterPromotionStack', 0);
        this.casterFocus = _.get(data, 'casterFocus', 0);
        this.casterFullFightingSpirit = _.get(data, 'casterFullFightingSpirit', false);
        this.casterHasBarrier = _.get(data, 'casterHasBarrier', true);
        this.casterFightingSpirit = _.get(data, 'casterFightingSpirit', 0);
        this.casterSpoilsStack = _.get(data, 'casterSpoilsStack', 0);
        this.casterFractureStack = _.get(data, 'casterFractureStack', 0);
        this.casterFullFocus = _.get(data, 'casterFullFocus', false);
        this.casterFury = _.get(data, 'casterFury', false);
        this.casterBuffed = _.get(data, 'casterBuffed', true);
        this.casterHasBzzt = _.get(data, 'casterHasBzzt', true);
        this.casterHasGodOfBattle = _.get(data, 'casterHasGodOfBattle', false);
        this.casterHasCascade = _.get(data, 'casterHasCascade', false);
        this.casterOverload = _.get(data, 'casterOverload', false);
        this.casterEnergyDepletion = _.get(data, 'casterEnergyDepletion', false);
        this.casterHasCollapse = _.get(data, 'casterHasCollapse', false);
        this.casterHasDefenseMission = _.get(data, 'casterHasDefenseMission', false);
        this.casterHasDetermination = _.get(data, 'casterHasDetermination', false);
        this.targetHasCollapse = _.get(data, 'targetHasCollapse', false);
        this.casterHasAbundance = _.get(data, 'casterHasAbundance', false);
        this.casterHasChallenge = _.get(data, 'casterHasChallenge', false);
        this.casterHasExplosives = _.get(data, 'casterHasExplosives', false);
        this.casterHasOathOfPunishment = _.get(data, 'casterHasOathOfPunishment', false);
        this.casterHasBloodAura = _.get(data, 'casterHasBloodAura', false);
        this.casterHasKnowledgeOfTheStars = _.get(data, 'casterHasKnowledgeOfTheStars', false);
        this.casterHasOffenseMission = _.get(data, 'casterHasOffenseMission', false);
        this.casterHasIncreasePenetration = _.get(data, 'casterHasIncreasePenetration', false);
        this.casterHasIncreasePenetrationGreater = _.get(data, 'casterHasIncreasePenetrationGreater', false);
        this.casterHasFlameAlchemist = _.get(data, 'casterHasFlameAlchemist', true);
        this.casterHasArchdemonsMight = _.get(data, 'casterHasArchdemonsMight', false);
        this.casterHasImmensePower = _.get(data, 'casterHasImmensePower', true);
        this.casterHasMultilayerBarrier = _.get(data, 'casterHasMultilayerBarrier', false);
        this.casterHasNeoPhantomSword = _.get(data, 'casterHasNeoPhantomSword', false);
        this.casterHasDemonBladeUnleashed = _.get(data, 'casterHasDemonBladeUnleashed', false);
        this.targetHasDemonBladeUnleashed = _.get(data, 'targetHasDemonBladeUnleashed', false);
        this.casterHasStealth = _.get(data, 'casterHasStealth', false);
        this.casterHasTrauma = _.get(data, 'casterHasTrauma', false);
        this.casterHasStarsBlessing = _.get(data, 'casterHasStarsBlessing', false);
        this.casterHasWarGod = _.get(data, 'casterHasWarGod', false);
        this.casterHasSpecialFriendship = _.get(data, 'casterHasSpecialFriendship', false);
        this.casterHasSuperhumanization = _.get(data, 'casterHasSuperhumanization', false);
        this.targetHasSuperhumanization = _.get(data, 'targetHasSuperhumanization', false);
        this.casterHasPossession = _.get(data, 'casterHasPossession', false);
        this.casterInvincible = _.get(data, 'casterInvincible', false);
        this.casterInjury = _.get(data, 'casterInjury', 0);
        this.casterMaxHP = _.get(data, 'casterMaxHP', 10000);
        this.casterMaxHPIncrease = _.get(data, 'casterMaxHPIncrease', 0);
        this.casterLingeringFragranceStack = _.get(data, 'casterLingeringFragranceStack', 0);
        this.casterDivinityStack = _.get(data, 'casterDivinityStack', 0);
        this.casterHasMorale = _.get(data, 'casterHasMorale', false);
        this.casterHasMoraleStack = _.get(data, 'casterHasMoraleStack', 0);
        this.casterDirgeBulletStack = _.get(data, 'casterDirgeBulletStack', 0);
        this.casterZealStack = _.get(data, 'casterZealStack', 0);
        this.casterPoisonMistStack = _.get(data, 'casterPoisonMistStack', 0);
        this.allyMaxHP = _.get(data, 'allyMaxHP', 10000);
        this.casterNumberOfBuffs = _.get(data, 'casterNumberOfBuffs', 0)
        this.alliesNumberOfBuffs = _.get(data, 'alliesNumberOfBuffs', 0)
        this.casterPerception = _.get(data, 'casterPerception', false);
        this.casterTurn = _.get(data, 'casterTurn', true);
        this.casterPilfered= _.get(data, 'casterPilfered', false);
        this.targetRuptured= _.get(data, 'targetRuptured', false);
        this.casterSpeed = _.get(data, 'casterSpeed', 150);
        this.casterSpeedUp = _.get(data, 'casterSpeedUp', false);
        this.casterSpeedDown = _.get(data, 'casterSpeedDown', false);
        this.casterRampage = _.get(data, 'casterRampage', false);
        this.casterVigor = _.get(data, 'casterVigor', false);
        this.critDamage = _.get(data, 'critDamage', 250);
        this.increasedCritDamage = _.get(data, 'increasedCritDamage', false);
        this.criticalHitStack = _.get(data, 'criticalHitStack', 0)
        this.damageReduction = _.get(data, 'damageReduction', 0);
        this.additionalDamageReduction = _.get(data, 'additionalDamageReduction', 0);
        this.damageTransfer = _.get(data, 'damageTransfer', 0);
        this.penetrationResistance = _.get(data, 'penetrationResistance', 0);
        this.defensePercentUp = _.get(data, 'defensePercentUp', 0);
        this.defensePreset = _.get(data, 'defensePreset', null);
        this.dualAttackStack = _.get(data, 'dualAttackStack', 0)
        this.elementalAdvantage = _.get(data, 'elementalAdvantage', false);
        this.enemyCounterStack = _.get(data, 'enemyCounterStack', 0)
        this.enemyNumberOfDebuffs = _.get(data, 'enemyNumberOfDebuffs', 0);
        this.enemyDefeated = _.get(data, 'enemyDefeated', true);
        this.exclusiveEquipment1 = _.get(data, 'exclusiveEquipment1', false);
        this.exclusiveEquipment2 = _.get(data, 'exclusiveEquipment2', false);
        this.exclusiveEquipment3 = _.get(data, 'exclusiveEquipment3', false);
        this.extraDualOrCounter = _.get(data, 'extraDualOrCounter', false);
        this.heroID = _.get(data, 'heroID', 'abigail');
        this.highestAllyAttack = _.get(data, 'highestAllyAttack', 4000);
        this.highestAllyAttackUp = _.get(data, 'highestAllyAttackUp', false);
        this.highestAllyAttackUpGreat = _.get(data, 'highestAllyAttackUpGreat', false);
        this.highestAllyAttackDown = _.get(data, 'highestAllyAttackDown', false);
        this.inBattleHP = _.get(data, 'inBattleHP', false);
        this.attackUp = _.get(data, 'attackUp', false);
        this.attackUpGreat = _.get(data, 'attackUpGreat', false);
        this.molagoras1 = _.get(data, 'molagoraS1', 0);
        this.molagoras2 = _.get(data, 'molagoraS2', 0);
        this.molagoras3 = _.get(data, 'molagoraS3', 0);
        this.nonAttackSkillStack = _.get(data, 'nonAttackSkillStack', 0);
        this.attackSkillStack = _.get(data, 'attackSkillStack', 0);
        this.numberOfDeaths = _.get(data, 'numberOfDeaths', 0);
        this.numberOfHits = _.get(data, 'numberOfHits', 1);
        this.numberOfTargets = _.get(data, 'numberOfTargets', 4);
        this.fervorSet = _.get(data, 'fervorSet', false);
        this.penetrationSet = _.get(data, 'penetrationSet', false);
        this.pursuitSet = _.get(data, 'pursuitSet', false);
        this.rageSet = _.get(data, 'rageSet', false);
        this.reductionPreset = _.get(data, 'reductionPreset', null);
        this.S3OnCooldown = _.get(data, 'S3OnCooldown', true);
        this.singleAttackStack = _.get(data, 'singleAttackStack', 0);
        this.effectResistance = _.get(data, 'effectResistance', 200);
        this.skill3Stack = _.get(data, 'skill3Stack', 0);
        this.skill1Stack = _.get(data, 'skill1Stack', 0);
        this.skillTreeCompleted = _.get(data, 'skillTreeCompleted', true);
        this.soulburnStack = _.get(data, 'soulburnStack', 0);
        this.numberOfSouls = _.get(data, 'numberOfSouls', 0);
        this.targetAsleep = _.get(data, 'targetAsleep', false);
        this.targetAttack = _.get(data, 'targetAttack', 2000);
        this.targetBleedDetonate = _.get(data, 'targetBleedDetonate', 0);
        this.targetBombDetonate = _.get(data, 'targetBombDetonate', 0);
        this.targetBurnDetonate = _.get(data, 'targetBurnDetonate', 0);
        this.targetAboveHalfHP = _.get(data, 'targetAboveHalfHP', true);
        this.targetCurrentHP = _.get(data, 'targetCurrentHP', 10000);
        this.targetCurrentHPPercent = _.get(data, 'targetCurrentHPPercent', 100);
        this.targetDefense = _.get(data, 'targetDefense', 1000);
        this.targetDefenseIncrease = _.get(data, 'targetDefenseIncrease', 0);
        this.targetDefenseDown = _.get(data, 'targetDefenseDown', false);
        this.targetFractured = _.get(data, 'targetFractured', false);
        this.targetFractureStack = _.get(data, 'targetFractureStack', 0);
        this.targetLaceration = _.get(data, 'targetLaceration', false);
        this.targetPilfered= _.get(data, 'targetPilfered', false);
        this.targetDefenseDownAftermath = _.get(data, 'targetDefenseDownAftermath', false);
        this.targetDefenseUp = _.get(data, 'targetDefenseUp', false);
        this.targetEnraged = _.get(data, 'targetEnraged', false);
        this.targetFury = _.get(data, 'targetFury', false);
        this.targetHasBarrier = _.get(data, 'targetHasBarrier', false);
        this.targetHasBuff = _.get(data, 'targetHasBuff', false);
        this.targetHasDebuff = _.get(data, 'targetHasDebuff', false);
        this.targetHasTrauma = _.get(data, 'targetHasTrauma', false);
        this.targetInjuries = _.get(data, 'targetInjuries', 0);
        this.targetIsHighestMaxHP = _.get(data, 'targetIsHighestMaxHP', false);
        this.targetIsHighestDefense = _.get(data, 'targetIsHighestDefense', false);
        this.targetMagicNailed = _.get(data, 'targetMagicNailed', false);
        this.targetMaxHP = _.get(data, 'targetMaxHP', 10000);
        this.targetNumberOfBleeds = _.get(data, 'targetNumberOfBleeds', 0);
        this.targetNumberOfDebuffs = _.get(data, 'targetNumberOfDebuffs', 0);
        this.targetProvoked = _.get(data, 'targetProvoked', false);
        this.targetSilenced = _.get(data, 'targetSilenced', false);
        this.targetSpeed = _.get(data, 'targetSpeed', 150);
        this.targetSpeedUp = _.get(data, 'targetSpeedUp', false);
        this.targetSpeedDown = _.get(data, 'targetSpeedDown', false);
        this.targetHasRampage = _.get(data, 'targetHasRampage', false);
        this.targetStunned = _.get(data, 'targetStunned', false);
        this.targetTargeted = _.get(data, 'targetTargeted', false);
        this.targetVigor = _.get(data, 'targetVigor', false);
        this.torrentSetStack = _.get(data, 'torrentSetStack', 0);
        this.turnStack = _.get(data, 'turnStack', 0);
        this.inputOverrides = _.get(data, 'inputOverrides', {});
    }

    // Get the caster's final speed after modifiers
    casterFinalSpeed = (heroSpeedMultiplier: number = 0, artifact?: Artifact) => {
        return Math.floor((this.inputOverrides['casterSpeed'] ? this.inputOverrides['casterSpeed'] : this.casterSpeed) * (1 + (this.casterSpeedUp ? BattleConstants.spdUp - 1 : 0)
           + (this.casterSpeedDown ? 1 - BattleConstants.spdUp : 0)
           + (this.casterEnraged ? BattleConstants.casterEnraged - 1 : 0)
           + (this.casterRampage ? BattleConstants.rampage : 0)
           + (this.casterHasSuperhumanization ? BattleConstants.superhumanization : 0)
           + (this.casterOverload ? BattleConstants.casterOverload - 1 : 0)
           + (this.casterEnergyDepletion ? -1 * BattleConstants.casterEnergyDepletion : 0)
           + heroSpeedMultiplier
           + (artifact ? artifact.getSpeedBoost(this) : 0)));
    }

    // Get the target's final speed after modifiers
    targetFinalSpeed = () => {
        return Math.floor(this.targetSpeed * (1 + (this.targetSpeedUp ? BattleConstants.spdUp - 1 : 0)
           + (this.targetSpeedDown ? 1 - BattleConstants.spdUp : 0)
           + (this.targetEnraged ? BattleConstants.targetEnraged - 1 : 0)
           + (this.targetHasRampage ? BattleConstants.rampage : 0)));
    }

    // Get the caster's final defense after modifiers
    // TODO: Make sure the targetdefense... get replaced when constants are renamed
    casterFinalDefense = (artifact: Artifact, heroMultiplier = 0) => {
        const artifactDefenseMultiplier = (artifact.type === ArtifactDamageType.defense ? artifact.value(artifact.getScale(this.artifactLevel), this) : 0);

        let defenseMultiplier = (1
        + artifactDefenseMultiplier
        + (this.casterDefenseUp ? BattleConstants.targetDefenseUp : 0)
        + (this.casterDefenseDown ? BattleConstants.targetDefenseDown : 0)
        + (this.casterHasIndomitable ? BattleConstants.casterHasIndomitable : 0)
        + (this.casterDivinityStack * BattleConstants.divinity)
        + (this.casterPilfered ? BattleConstants.pilfer : 0)
        + (this.casterHasTrauma ? BattleConstants.trauma : 0)
        + (this.casterVigor ? BattleConstants.casterVigor - 1 : 0)
        + (this.casterFury ? BattleConstants['caster-fury'] - 1 : 0)
        + heroMultiplier);

        if (this.casterHasTrauma && this.casterDefenseDown) {
            defenseMultiplier -= BattleConstants.trauma;
            defenseMultiplier *= BattleConstants.trauma * -1;
        }

        return Math.floor((this.inputOverrides['casterDefense'] ? this.inputOverrides['casterDefense'] : this.casterDefense) * defenseMultiplier);
        
        // return Math.floor((this.inputOverrides['casterDefense'] ? this.inputOverrides['casterDefense'] : this.casterDefense) * defenseMultiplier);
    }

    // Get the target's final defense after modifiers
    // TODO: add indomitable for peacemaker. Also just fix peacemaker lol
    targetFinalDefense = () => {
        let defenseMultiplier = (1 + (this.targetDefenseUp ? BattleConstants.targetDefenseUp : 0)
        + (this.targetDefenseDown ? BattleConstants.targetDefenseDown : 0)
        + (this.targetPilfered ? BattleConstants.pilfer : 0)
        + (this.targetHasTrauma ? BattleConstants.trauma : 0)
        + (this.targetVigor ? BattleConstants.casterVigor - 1 : 0)
        + (this.targetFury ? BattleConstants['caster-fury'] - 1 : 0));

        if (this.targetHasTrauma && this.targetDefenseDown) {
            defenseMultiplier -= BattleConstants.trauma;
            defenseMultiplier *= BattleConstants.trauma * -1;
        }

        return Math.floor(this.targetDefense * defenseMultiplier);
    }

    // Get the caster's final max HP after modifiers
    casterFinalMaxHP = (artifact: Artifact) => {
        const artifactHP = 
              (artifact.type === ArtifactDamageType.health_only && artifact.scale?.length)
            ? artifact.scale[Math.floor(this.artifactLevel/3)]
            : artifact.maxHP;

        return (this.casterHasCollapse ? 0.5 : 1) 
                * ((this.inputOverrides['casterMaxHP'] ? this.inputOverrides['casterMaxHP'] : this.casterMaxHP)
                * ((this.inBattleHP ? 1 : artifactHP) + this.casterMaxHPIncrease / 100)
                * (!this.inBattleHP && this.casterPilfered ? BattleConstants.casterPilfered : 1)
                * (!this.inBattleHP && this.casterHasSuperhumanization ? BattleConstants.superhumanization + 1 : 1)
                * (!this.inBattleHP && this.casterHasGodOfBattle ? BattleConstants.casterHasGodOfBattle : 1)
                * (!this.inBattleHP && this.casterHasDefenseMission ? BattleConstants.casterHasDefenseMission : 1)
                * (!this.inBattleHP && this.casterHasDetermination ? BattleConstants.casterHasDetermination : 1)
                * (!this.inBattleHP && this.casterLingeringFragranceStack ? (1 + this.casterLingeringFragranceStack * BattleConstants.lingeringFragrance) : 1)
                * (!this.inBattleHP && this.casterDivinityStack ? (1 + this.casterDivinityStack * BattleConstants.divinity) : 1)
               );
    }

    // Get the target's final max HP after modifiers
    targetFinalMaxHP = () => {
        return (this.targetHasCollapse ? 0.5 : 1)
             * ((this.inputOverrides['targetMaxHP'] ? this.inputOverrides['targetMaxHP'] : this.targetMaxHP
                * (this.defensePreset?.hpDamageMultiplier ? this.defensePreset.hpDamageMultiplier : 1))
                * (this.targetHasSuperhumanization ? BattleConstants.superhumanization + 1 : 1)
               );
    }

    // Get the target's final attack after modifiers
    targetFinalAttack = () => {
        let targetAttackModifier = 1
        TargetAttackModifiers.forEach((mod) => {
            let modValue = BattleConstants[mod] - 1
            if (mod === 'targetVigor') {
                modValue += 1
            }

            targetAttackModifier += this[mod as keyof DamageFormData] ? modValue : 0.0;
        });
        return this.targetAttack * targetAttackModifier
    }
}