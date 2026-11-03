import { BattleConstants } from "src/assets/data/constants";
import { Artifact } from "./artifact";
import { DamageFormData } from "./forms";
import { HitType, Skill } from "./skill";

export class Target {

    getDefense(inputValues: DamageFormData, globalDefMult: number) {
      const defMult = globalDefMult + inputValues.targetDefenseIncrease / 100;
      return inputValues.targetDefense * defMult;
    }
  
    getPenetration(skill: Skill, inputValues: DamageFormData, artifact: Artifact, soulburn: boolean, casterAttack: number, casterSpeed: number, hitType: HitType) {
      const base = skill.penetrate(soulburn, inputValues, artifact, casterAttack, casterSpeed);
      const artifactPenetration = artifact.getDefensePenetration(inputValues.artifactLevel, inputValues, skill, soulburn, hitType);
      const set = (skill.isSingle(inputValues, soulburn)) && inputValues.penetrationSet ? BattleConstants.penetrationSet : 0;
      const increasePen = (skill.isSingle(inputValues, soulburn)) && inputValues.casterHasIncreasePenetration ? BattleConstants.casterHasIncreasePenetration : 0;
      const increasePenGreater = (skill.isSingle(inputValues, soulburn)) && inputValues.casterHasIncreasePenetrationGreater ? BattleConstants.casterHasIncreasePenetrationGreater : 0;
      const penResist = skill.id !== 'FixedPenetration' ? inputValues.penetrationResistance / 100 : 0;

      // Each source of penetration is mitigated by pen resist
      const totalPenetration = (1 - (base * (1 - penResist)))
                             * (1 - (set * (1 - penResist)))
                             * (1 - (artifactPenetration * (1 - penResist)))
                             * (1 - (increasePen * (1 - penResist)))
                             * (1 - (increasePenGreater * (1 - penResist)))

      return Math.min(1, totalPenetration);
    }
  
    defensivePower(skill: Skill, inputValues: DamageFormData, globalDefMult: number, artifact: Artifact, soulburn: boolean, casterAttack: number, casterSpeed: number, hitType: HitType, noReduc = false) {
      const dmgReduc = noReduc || skill.ignoreDamageReduction(inputValues) ? 0 : inputValues.damageReduction / 100;
      const dmgTrans = (skill.ignoreDamageTransfer(inputValues) || artifact.ignoreDamageTransfer(inputValues)) ? 0 : inputValues.damageTransfer / 100;
      return ((1 - dmgReduc) * (1 - dmgTrans)) / (((this.getDefense(inputValues, globalDefMult) / 300) * this.getPenetration(skill, inputValues, artifact, soulburn, casterAttack, casterSpeed, hitType)) + 1);
    }
  }