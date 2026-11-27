//   abyssal_yufine_old: new Hero({
//     name: 'Abyssal Yufine',
//     element: HeroElement.dark,
//     class: HeroClass.knight,
//     baseAttack: 830,
//     baseHP: 6619,
//     baseDef: 713,
//     heroSpecific: ['casterDefense', 'casterHasTrauma'],
//     attackIncrease: (inputValues: DamageFormData) => {
//       let boost = 1;
// 
//       if (inputValues.casterHasTrauma) {
//         boost += 1
// 
//         const defenseBeforeTrauma = Number(inputValues.casterDefense)
//                                       * (1 + (inputValues.casterDefenseUp ? BattleConstants.targetDefenseUp : 0)
//                                       + (inputValues.casterVigor ? BattleConstants.casterVigor - 1 : 0)
//                                       + (inputValues.casterFury ? BattleConstants['caster-fury'] - 1 : 0)
//                                       + (inputValues.casterDefenseDown ? BattleConstants.targetDefenseDown : 0));
//         if (defenseBeforeTrauma >= 2000) {
//           boost += 1;
//         }
//       }
// 
//       return boost;
//     },
//     skills: {
//       s1: new Skill({
//         id: 's1',
//         defenseScaling: true,
//         rate: (soulburn: boolean) => soulburn ? 0.9 : 0.7,
//         pow: () => 1,
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => {
//           return inputValues.casterFinalDefense(artifact) * (soulburn ? 1.1 : 0.9)
//         },
//         flatTip: (soulburn: boolean) => ({caster_defense: soulburn ? 110 : 90}),
//         enhance: [0.05, 0, 0.05, 0.05, 0, 0.15],
//         isAOE: () => true,
//         soulburn: true
//       }),
//       s1_bis: new Skill({
//         name: 'abyssalYufineUnbridledOutburst',
//         id: 's1_bis',
//         rate: () => 0.8,
//         pow: () => 0.9,
//         penetrate: () => 0.7,
//         enhanceFrom: 's1',
//         s1Benefits: true,
//         isSingle: () => true,
//         canCounter: true
//       }),
//       s1_bis_soulburn: new Skill({
//         name: 'abyssalYufineUnbridledOutburstSoulburn',
//         id: 's1_bis_soulburn',
//         rate: () => 1.25,
//         pow: () => 0.9,
//         penetrate: () => 0.7,
//         enhanceFrom: 's1',
//         s1Benefits: true,
//         isSingle: () => true,
//       }),
//       s3: new Skill({
//         id: 's3',
//         rate: () => 1.1,
//         pow: () => 1,
//         enhance: [0.05, 0.05, 0, 0.05, 0.05, 0.1],
//         isAOE: () => true,
//       })
//     }
//   }),
//   aki_old: new Hero({
//     element: HeroElement.fire,
//     class: HeroClass.warrior,
//     baseAttack: 1304,
//     baseHP: 5663,
//     baseDefense: 668,
//     heroSpecific: ['targetBurnDetonate'],
//     dot: [DoT.burn],
//     innateAttackIncrease: (inputValues: DamageFormData) => {
//       let boost = 0.35;
//       for (let i = 0; i < inputValues.molagoras2; i++) {
//         boost += Heroes.aki.skills.s2.enhance[i];
//       }
//       return boost;
//     },
//     skills: {
//       s1: new Skill({
//         id: 's1',
//         rate: () => 0.5,
//         pow: () => 1,
//         detonate: DoT.burn,
//         detonation: () => 1.3,
//         enhance: [0.05, 0, 0.1, 0, 0.15],
//         isSingle: () => true,
//       }),
//       s2: new Skill({
//         id: 's2',
//         enhance: [0.02, 0.03, 0.03, 0.03, 0.04],
//       }),
//       s3: new Skill({
//         id: 's3',
//         rate: () => 0.7,
//         pow: () => 1.1,
//         detonate: DoT.burn,
//         detonation: () => 1.3,
//         enhance: [0.05, 0, 0, 0, 0.15],
//         isSingle: () => true,
//       })
//     }
//   }),
//   blooming_lidica_old: new Hero({
//     element: HeroElement.earth,
//     class: HeroClass.thief,
//     heroSpecific: ['casterSpeed', 'casterMaxHP', 'enemyNumberOfDebuffs', 'targetSpeed', 'exclusiveEquipment3'],
//     baseAttack: 1057,
//     baseHP: 5542,
//     baseDefense: 532,
//     speedIncrease: (inputValues: DamageFormData) => 1 + Math.min(inputValues.enemyNumberOfDebuffs, 10) * 0.07,
//     skills: {
//       s1: new Skill({
//         id: 's1',
//         hpScaling: true,
//         rate: () => 0.5,
//         pow: () => 1,
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => inputValues.casterFinalMaxHP(artifact) * 0.12,
//         flatTip: () => ({ casterMaxHP: 12 }),
//         enhance: [0.05, 0.05, 0, 0.1, 0.1],
//         isSingle: () => true,
//       }),
//       s2: new Skill({
//         id: 's2',
//         // name: 'belianIncursion',
//         hpScaling: true,
//         rate: () => 0.5,
//         pow: () => 1,
//         enhance: [0.05, 0.05, 0.05, 0.05, 0.1],
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => inputValues.casterFinalMaxHP(artifact) * 0.07,
//         flatTip: () => ({ casterMaxHP: 7 }),
//         isExtra: true,
//         isAOE: () => true,
//       }),
//       s3: new Skill({
//         id: 's3',
//         hpScaling: true,
//         rate: () => 0.5,
//         pow: () => 1,
//         enhance: [0.05, 0.05, 0, 0.1, 0.1],
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => inputValues.casterFinalMaxHP(artifact) * 0.3,
//         flatTip: () => ({ casterMaxHP: 30 }),
//         exclusiveEquipmentMultiplier: (inputValues: DamageFormData) => inputValues.exclusiveEquipment3 ? 0.1 : 0,
//         penetrate: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact, casterAttack: number, casterSpeed: number) => {
//           const penetration = 0.5;
//           let penDiff = 0;
//           const targetSpeed = inputValues.targetFinalSpeed();
// 
//           if (targetSpeed < casterSpeed) {
//             penDiff = (casterSpeed - targetSpeed) * 0.00296;
//           }
// 
//           return Math.min(Math.max(0, penDiff + penetration), 1);
//         },
//         penetrateTip: () => ({caster_target_spd_diff: 0.00296}),
//         isSingle: () => true,
//         noCrit: true,
//       })
//     }
//   }),
//   celestial_mercedes_old: new Hero({
//     element: HeroElement.dark,
//     class: HeroClass.mage,
//     baseAttack: 1187,
//     baseHP: 4491,
//     baseDefense: 627,
//     heroSpecific: ['targetMaxHP'],
//     skills: {
//       s1: new Skill({
//         id: 's1',
//         rate: () => 1,
//         pow: () => 1,
//         enhance: [0.05, 0.1, 0, 0, 0.15],
//         isSingle: () => true,
//       }),
//       s2: new Skill({
//         id: 's2',
//         rate: () => 0.9,
//         pow: () => 0.9,
//         flat: (soulburn: boolean, inputValues: DamageFormData, _artifact: Artifact) => inputValues.targetFinalMaxHP() * 0.04,
//         flatTip: () => ({ targetMaxHP: 4 }),
//         enhance: [0.05, 0.05, 0.1, 0.1, 0.1],
//         isAOE: () => true,
//       }),
//       s3: new Skill({
//         id: 's3',
//         rate: () => 1.2,
//         pow: () => 0.8,
//         enhance: [0.1, 0.1, 0, 0.15, 0.15],
//         isAOE: () => true,
//       })
//     }
//   }),
//   chaos_sect_axe_old: new Hero({
//     element: HeroElement.dark,
//     class: HeroClass.warrior,
//     baseAttack: 1144,
//     baseHP: 4895,
//     baseDefense: 543,
//     heroSpecific: ['casterMaxHP', 'skillTreeCompleted'],
//     skills: {
//       s1: new Skill({
//         id: 's1',
//         hpScaling: true,
//         rate: () => 0.7,
//         pow: () => 0.95,
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => inputValues.casterFinalMaxHP(artifact) * 0.06,
//         flatTip: () => ({ casterMaxHP: 6 }),
//         enhance: [0.05, 0.05, 0.1, 0.15],
//         isSingle: () => true,
//       }),
//       s2: new Skill({
//         id: 's2',
//         hpScaling: true,
//         rate: () => 0.7,
//         pow: () => 0.95,
//         mult: (soulburn: boolean, inputValues: DamageFormData, _artifact: Artifact) => inputValues.skillTreeCompleted ? 1.1 : 1,
//         multTip: (inputValues: DamageFormData) => (inputValues.skillTreeCompleted ? { skill_tree: 10 } : null),
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => inputValues.casterFinalMaxHP(artifact) * 0.08,
//         flatTip: () => ({ casterMaxHP: 8 }),
//         enhance: [0.05, 0.05, 0.1, 0.15],
//         isAOE: () => true,
//         canCounter: true,
//       }),
//       s3: new Skill({
//         id: 's3',
//         hpScaling: true,
//         rate: () => 1,
//         pow: () => 0.9,
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => inputValues.casterFinalMaxHP(artifact) * 0.2,
//         flatTip: () => ({ casterMaxHP: 20 }),
//         penetrate: (soulburn: boolean, inputValues: DamageFormData) => inputValues.elementalAdvantage ? 0.4 : 0,
//         enhance: [0.05, 0.05, 0.05, 0, 0, 0.1, 0.15],
//         isSingle: () => true,
//       })
//     }
//   }),
//   church_of_ilryos_axe_old: new Hero({
//     element: HeroElement.dark,
//     class: HeroClass.warrior,
//     baseAttack: 1144,
//     baseHP: 4895,
//     baseDefense: 543,
//     heroSpecific: ['casterMaxHP'],
//     dot: [DoT.bleed],
//     skills: {
//       s1: new Skill({
//         id: 's1',
//         hpScaling: true,
//         rate: () => 0.85,
//         pow: () => 0.95,
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => inputValues.casterFinalMaxHP(artifact) * 0.04,
//         flatTip: () => ({ casterMaxHP: 4 }),
//         enhance: [0.05, 0.05, 0.1, 0.15],
//         isSingle: () => true,
//       }),
//       s2: new Skill({
//         id: 's2',
//         hpScaling: true,
//         rate: () => 0.75,
//         pow: () => 0.95,
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => inputValues.casterFinalMaxHP(artifact) * 0.05,
//         flatTip: () => ({ casterMaxHP: 5 }),
//         enhance: [0.05, 0.05, 0.1, 0.15],
//         isAOE: () => true,
//       }),
//       s3: new Skill({
//         id: 's3',
//         hpScaling: true,
//         rate: () => 1.2,
//         pow: () => 0.9,
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => inputValues.casterFinalMaxHP(artifact) * 0.1,
//         flatTip: () => ({ casterMaxHP: 10 }),
//         enhance: [0.05, 0.05, 0.05, 0, 0, 0.1, 0.15],
//         isSingle: () => true,
//       })
//     }
//   }),
//   dark_corvus_old: new Hero({
//     element: HeroElement.dark,
//     class: HeroClass.warrior,
//     baseAttack: 966,
//     baseHP: 7323,
//     baseDefense: 657,
//     heroSpecific: ['casterMaxHP'],
//     skills: {
//       s1: new Skill({
//         id: 's1',
//         hpScaling: true,
//         rate: () => 0.7,
//         pow: () => 1,
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => inputValues.casterFinalMaxHP(artifact) * 0.07,
//         flatTip: () => ({ casterMaxHP: 7 }),
//         enhance: [0.05, 0, 0, 0.1, 0, 0.15],
//         isSingle: () => true,
//       }),
//       s3: new Skill({
//         id: 's3',
//         hpScaling: true,
//         noCrit: true,
//         soulburn: true,
//         rate: () => 0,
//         pow: () => 0.95,
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => inputValues.casterFinalMaxHP(artifact) * (soulburn ? 0.375 : 0.25),
//         flatTip: (soulburn: boolean) => ({ casterMaxHP: soulburn ? 37.5 : 25 }),
//         penetrate: () => 1.0,
//         enhance: [0.05, 0.05, 0, 0.05, 0.1, 0.1],
//         isSingle: () => true,
//       })
//     }
//   }),
//   kawerik_old: new Hero({
//     element: HeroElement.fire,
//     class: HeroClass.mage,
//     baseAttack: 1306,
//     baseHP: 4248,
//     baseDefense: 652,
//     heroSpecific: ['exclusiveEquipment3', 'casterSpeed', 'targetSpeed'],
//     skills: {
//       s1: new Skill({
//         id: 's1',
//         speedScaling: true,
//         rate: () => 0.9,
//         pow: () => 1,
//         mult: (soulburn: boolean, inputValues: DamageFormData, _artifact: Artifact) => 1 + inputValues.casterFinalSpeed() * 0.00075,
//         multTip: () => ({ casterSpeed: 0.075 }),
//         enhance: [0.05, 0, 0.1, 0, 0.15],
//         isSingle: () => true,
//       }),
//       s2: new Skill({
//         id: 's2',
//         rate: () => 1.4,
//         pow: () => 1,
//         mult: (soulburn: boolean, inputValues: DamageFormData, _artifact: Artifact) => 1 + inputValues.targetFinalSpeed() * 0.003,
//         multTip: () => ({ targetSpeed: 0.3 }),
//         enhance: [0.05, 0, 0.1, 0, 0.15],
//         isSingle: () => true,
//       }),
//       s3: new Skill({
//         id: 's3',
//         speedScaling: true,
//         rate: () => 0.8,
//         pow: () => 0.95,
//         mult: (soulburn: boolean, inputValues: DamageFormData, _artifact: Artifact) => 1 + inputValues.casterFinalSpeed() * 0.00075,
//         multTip: () => ({ casterSpeed: 0.075 }),
//         penetrate: () => 0.3,
//         exclusiveEquipmentMultiplier: (inputValues: DamageFormData) => inputValues.exclusiveEquipment3 ? 0.2 : 0,
//         enhance: [0.05, 0.05, 0, 0.1, 0.15],
//         isAOE: () => true,
//       })
//     }
//   }),
//   little_queen_charlotte_old: new Hero({
//     element: HeroElement.light,
//     class: HeroClass.warrior,
//     baseAttack: 1119,
//     baseHP: 6266,
//     baseDefense: 627,
//     heroSpecific: ['targetDefenseDownAftermath'],
//     skills: {
//       s1: new Skill({
//         id: 's1',
//         rate: () => 1.2,
//         pow: () => 1,
//         enhance: [0.05, 0.05, 0.05, 0.05, 0.1],
//         isSingle: () => true,
//       }),
//       s3: new Skill({
//         id: 's3',
//         rate: () => 1.5,
//         pow: () => 1,
//         mult: (soulburn: boolean, inputValues: DamageFormData, _artifact: Artifact) => inputValues.elementalAdvantage ? 1.5 : 1,
//         multTip: () => ({ elementalAdvantage: 50 }),
//         penetrate: () => 0.5,
//         enhance: [0.05, 0.05, 0, 0.05, 0.15],
//         isSingle: () => true,
//       }),
//       s3_splash: new Skill({
//         id: 's3_splash',
//         name: 's3_splash',
//         rate: () => 0,
//         pow: () => 0,
//         afterMath: () => new AftermathSkill({ attackPercent: 1.2 }),
//         noCrit: true,
//         noMiss: true,
//       })
//     }
//   }),
//   schniel_old: new Hero({
//     element: HeroElement.earth,
//     class: HeroClass.soul_weaver,
//     baseAttack: 694,
//     baseHP: 4855,
//     baseDefense: 655,
//     heroSpecific: ['skill3Stack'],
//     heroSpecificMaximums: {'skill3Stack': 2},
//     skills: {
//       s1: new Skill({
//         id: 's1',
//         rate: () => 1,
//         pow: () => 0.9,
//         enhance: [0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.1],
//         isSingle: () => true,
//       }),
//       s3: new Skill({
//         id: 's3',
//         rate: () => 1,
//         pow: () => 1,
//         fixed: (hitType: HitType, inputValues: DamageFormData) => (hitType !== HitType.miss) ? 4000 * (inputValues.skill3Stack + 1)  : 0,
//         fixedTip: () => ({fixed: 4000, fixed_per_stack: 4000 }),
//         enhance: [0.05, 0.05, 0.05, 0, 0.1, 0.1, 0.1],
//         isAOE: () => true,
//       }),
//     }
//   }),
//   shadow_rose_old: new Hero({
//     element: HeroElement.dark,
//     class: HeroClass.knight,
//     baseAttack: 889,
//     baseHP: 5784,
//     baseDefense: 610,
//     skills: {
//       s1: new Skill({
//         id: 's1',
//         rate: () => 1,
//         pow: () => 1,
//         enhance: [0.05, 0.1, 0, 0, 0.15],
//         isSingle: () => true,
//       }),
//       s2: new Skill({
//         id: 's2',
//         rate: () => 1.5,
//         pow: () => 0.9,
//         enhance: [0.05, 0.05, 0.1, 0.1, 0.1],
//         isSingle: () => true,
//       }),
//       s3: new Skill({
//         id: 's3',
//         rate: () => 1.05,
//         pow: () => 0.8,
//         enhance: [0.1, 0.1, 0, 0.15, 0.15],
//         isAOE: () => true,
//       }),
//     }
//   }),
//   urban_shadow_choux_old: new Hero({
//     name: 'Urban Shadow Choux', // TODO: translate when available
//     element: HeroElement.dark,
//     class: HeroClass.warrior,
//     baseAttack: 984,
//     baseHP: 6266,
//     baseDefense: 637,
//     heroSpecific: ['casterMaxHP', 'casterHasBzzt', 'targetInjuries'],
//     skills: {
//       s1: new Skill({
//         id: 's1',
//         hpScaling: true,
//         soulburn: true,
//         rate: (soulburn: boolean) => (soulburn ? 0.8 : 0.5),
//         pow: () => 1,
//         fixed: (hitType: HitType, inputValues: DamageFormData) => inputValues.casterHasBzzt ? 2000 : 0,
//         fixedTip: () => ({ caster_has_bzzt: 2000 }),
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => inputValues.casterFinalMaxHP(artifact) * (soulburn ? 0.16 : 0.1),
//         flatTip: (soulburn: boolean) => ({ casterMaxHP: soulburn ? 16 : 10 }),
//         enhance: [0.05, 0.05, 0.05, 0.05, 0.1],
//         isSingle: () => true,
//       }),
//       s3: new Skill({
//         id: 's3',
//         hpScaling: true,
//         rate: () => 0.5,
//         pow: () => 1,
//         fixed: (hitType: HitType, inputValues: DamageFormData) => inputValues.casterHasBzzt ? 2000 : 0,
//         fixedTip: () => ({ caster_has_bzzt: 2000 }),
//         fixed2: (hitType: HitType, inputValues: DamageFormData) => inputValues.targetInjuries * 0.6,
//         flat: (soulburn: boolean, inputValues: DamageFormData, artifact: Artifact) => inputValues.casterFinalMaxHP(artifact) * 0.25,
//         flatTip: () => ({ casterMaxHP: 25 }),
//         enhance: [0.05, 0.05, 0, 0.1, 0.1],
//         isSingle: () => true,
//       }),
//     }
//   }),
