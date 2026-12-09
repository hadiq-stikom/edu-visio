'use client';

import React, { Suspense } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Navigation';
import { ArrowLeft } from 'lucide-react';
import { SUBJECTS } from '@/lib/data';
import { getPhysics12Content } from '@/lib/physics12-content';
import Physics12LearningShell from '@/components/Physics12LearningShell';
import TrigModule from '@/components/TrigModule';
import HeightMeasurementModule from '@/components/HeightMeasurementModule';
import ExponentialModule from '@/components/ExponentialModule';
import PropertiesModule from '@/components/PropertiesModule';
import SequenceModule from '@/components/SequenceModule';
import SeriesModule from '@/components/SeriesModule';
import InvestmentModule from '@/components/InvestmentModule';
import CharityModule from '@/components/CharityModule';
import SeriesIntroModule from '@/components/SeriesIntroModule';
import ExponentDefinitionModule from '@/components/ExponentDefinitionModule';
import RadicalModule from '@/components/RadicalModule';
import WakafModule from '@/components/WakafModule';
import LinearEquationsModule from '@/components/LinearEquationsModule';
import InequalitiesModule from '@/components/InequalitiesModule';
import EliminationModule from '@/components/EliminationModule';
import QuadraticFactoringModule from '@/components/QuadraticFactoringModule';
import ParabolaModule from '@/components/ParabolaModule';
import BallTrajectoryModule from '@/components/BallTrajectoryModule';
import FactoringAnimationModule from '@/components/FactoringAnimationModule';
import CompleteSquareModule from '@/components/CompleteSquareModule';
import DiscriminantModule from '@/components/DiscriminantModule';
import AlgebraTileSimulator from '@/components/AlgebraTileSimulator';
import ParabolaCharacteristicsModule from '@/components/ParabolaCharacteristicsModule';
import FunctionTransformationModule from '@/components/FunctionTransformationModule';
import ParentFunctionsModule from '@/components/ParentFunctionsModule';
import CircleSectorsModule from '@/components/CircleSectorsModule';
import CombinatoricsModule from '@/components/CombinatoricsModule';
import MultiplicationRuleModule from '@/components/MultiplicationRuleModule';
import ProbabilityModule from '@/components/ProbabilityModule';
import CoulombLawModule from '@/components/CoulombLawModule';
import CapacitorModule from '@/components/CapacitorModule';
import ElectricFieldModule from '@/components/ElectricFieldModule';
import OhmLawModule from '@/components/OhmLawModule';
import ResistorCircuitModule from '@/components/ResistorCircuitModule';
import KirchhoffModule from '@/components/KirchhoffModule';
import LorentzForceModule from '@/components/LorentzForceModule';
import MagneticInductionModule from '@/components/MagneticInductionModule';
import GGLInductionModule from '@/components/GGLInductionModule';
import GeneratorTransformerModule from '@/components/GeneratorTransformerModule';
import ACEquationRModule from '@/components/ACEquationRModule';
import RLCSeriesModule from '@/components/RLCSeriesModule';
import ACResonancePowerModule from '@/components/ACResonancePowerModule';
import EMWaveSpectrumModule from '@/components/EMWaveSpectrumModule';
import EMEnergyRadiationModule from '@/components/EMEnergyRadiationModule';
import EMApplicationsModule from '@/components/EMApplicationsModule';
import SemiconductorBasicsModule from '@/components/SemiconductorBasicsModule';
import LogicGatesModule from '@/components/LogicGatesModule';
import TimeDilationModule from '@/components/TimeDilationModule';
import RelativisticVelocityModule from '@/components/RelativisticVelocityModule';
import BlackbodyRadiationModule from '@/components/BlackbodyRadiationModule';
import PhotoelectricEffectModule from '@/components/PhotoelectricEffectModule';
import ComptonEffectModule from '@/components/ComptonEffectModule';
import AcidBaseModule from '@/components/AcidBaseModule';
import PhStrengthModule from '@/components/PhStrengthModule';
import BufferTitrationModule from '@/components/BufferTitrationModule';
import ColligativeModule from '@/components/ColligativeModule';
import ColloidModule from '@/components/ColloidModule';
import ElectrolyteModule from '@/components/ElectrolyteModule';
import RedoxModule from '@/components/RedoxModule';
import VoltaicCellModule from '@/components/VoltaicCellModule';
import StandardPotentialModule from '@/components/StandardPotentialModule';
import ElectrochemAppModule from '@/components/ElectrochemAppModule';
import FunctionalGroupsModule from '@/components/FunctionalGroupsModule';
import OrganicReactionsModule from '@/components/OrganicReactionsModule';
import CarbonChainModule from '@/components/CarbonChainModule';
import IupacNomenclatureModule from '@/components/IupacNomenclatureModule';
import OrganicImpactModule from '@/components/OrganicImpactModule';
import PolymerizationModule from '@/components/PolymerizationModule';
import PolymerStructureModule from '@/components/PolymerStructureModule';
import PolymerTypesModule from '@/components/PolymerTypesModule';
import PolymerPropertiesModule from '@/components/PolymerPropertiesModule';
import PlasticDegradationModule from '@/components/PlasticDegradationModule';
import NaturalPolymersModule from '@/components/NaturalPolymersModule';
import BiopolymersModule from '@/components/BiopolymersModule';
import XRayModule from '@/components/XRayModule';
import MassDefectModule from '@/components/MassDefectModule';
import RadioactivityModule from '@/components/RadioactivityModule';
import NuclearReactionModule from '@/components/NuclearReactionModule';
import ArabicSportsModule from '@/components/ArabicSportsModule';
import ArabicYouthModule from '@/components/ArabicYouthModule';
import ArabicPoetryModule from '@/components/ArabicPoetryModule';
import IslamicCivModule from '@/components/IslamicCivModule';
import UniversityStudyModule from '@/components/UniversityStudyModule';

function findSubjectBySimType(type: string): { slug: string; name: string } | null {
  for (const subject of SUBJECTS) {
    for (const chapter of subject.chapters) {
      for (const topic of chapter.topics) {
        if (topic.simulationType === type) {
          return { slug: subject.slug, name: subject.name };
        }
      }
    }
  }
  return null;
}

function renderSimulationModule(type: string) {
  switch (type) {
    case 'trigonometry': return <TrigModule />;
    case 'building-height': return <HeightMeasurementModule />;
    case 'exponential': return <ExponentialModule />;
    case 'exponent-properties': return <PropertiesModule />;
    case 'sequence': return <SequenceModule />;
    case 'series': return <SeriesModule />;
    case 'investment': return <InvestmentModule />;
    case 'charity': return <CharityModule />;
    case 'series-intro': return <SeriesIntroModule />;
    case 'exponent-definition': return <ExponentDefinitionModule />;
    case 'radical': return <RadicalModule />;
    case 'wakaf': return <WakafModule />;
    case 'linear-equations': return <LinearEquationsModule />;
    case 'inequalities': return <InequalitiesModule />;
    case 'elimination': return <EliminationModule />;
    case 'quadratic-factoring': return <QuadraticFactoringModule />;
    case 'parabola': return <ParabolaModule />;
    case 'ball-trajectory': return <BallTrajectoryModule />;
    case 'factoring-animation': return <FactoringAnimationModule />;
    case 'complete-square': return <CompleteSquareModule />;
    case 'discriminant': return <DiscriminantModule />;
    case 'algebra-tile-simulator': return <AlgebraTileSimulator />;
    case 'parabola-characteristics': return <ParabolaCharacteristicsModule />;
    case 'parent-functions': return <ParentFunctionsModule />;
    case 'translation-reflection': return <FunctionTransformationModule mode="translation-reflection" />;
    case 'dilation-rotation': return <FunctionTransformationModule mode="dilation-rotation" />;
    case 'combined-transformation': return <FunctionTransformationModule mode="combined-transformation" />;
    case 'circle-arc': return <CircleSectorsModule mode="arc" />;
    case 'circle-sector': return <CircleSectorsModule mode="area" />;
    case 'circle-combined': return <CircleSectorsModule mode="combined" />;
    case 'multiplication-rule': return <MultiplicationRuleModule />;
    case 'combinatorics': return <CombinatoricsModule />;
    case 'probability-basic': return <ProbabilityModule mode="basic" />;
    case 'probability-compound': return <ProbabilityModule mode="compound" />;
    case 'coulomb-law': return <CoulombLawModule />;
    case 'electric-field': return <ElectricFieldModule />;
    case 'capacitor-circuit': return <CapacitorModule mode="circuit" />;
    case 'capacitor-energy': return <CapacitorModule mode="energy" />;
    case 'ohm-law': return <OhmLawModule />;
    case 'resistor-circuit': return <ResistorCircuitModule />;
    case 'kirchhoff-basic': return <KirchhoffModule mode="basic" />;
    case 'kirchhoff-complex': return <KirchhoffModule mode="complex" />;
    case 'lorentz-force': return <LorentzForceModule />;
    case 'magnetic-induction': return <MagneticInductionModule />;
    case 'ggl-induksi': return <GGLInductionModule />;
    case 'generator-transformer': return <GeneratorTransformerModule />;
    case 'ac-equation-r': return <ACEquationRModule />;
    case 'rlc-series': return <RLCSeriesModule />;
    case 'ac-resonance-power': return <ACResonancePowerModule />;
    case 'em-spectrum': return <EMWaveSpectrumModule />;
    case 'em-energy-radiation': return <EMEnergyRadiationModule />;
    case 'em-applications': return <EMApplicationsModule />;
    case 'semiconductor-basics': return <SemiconductorBasicsModule />;
    case 'logic-gates': return <LogicGatesModule />;
    case 'time-dilation': return <TimeDilationModule />;
    case 'relativistic-velocity': return <RelativisticVelocityModule />;
    case 'blackbody-radiation': return <BlackbodyRadiationModule />;
    case 'photoelectric-effect': return <PhotoelectricEffectModule />;
    case 'compton-effect': return <ComptonEffectModule />;
    case 'x-ray-tube': return <XRayModule />;
    case 'mass-defect': return <MassDefectModule />;
    case 'radioactivity': return <RadioactivityModule />;
    case 'nuclear-reaction': return <NuclearReactionModule />;
    case 'acid-base': return <AcidBaseModule />;
    case 'ph-strength': return <PhStrengthModule />;
    case 'buffer-titration': return <BufferTitrationModule />;
    case 'colligative': return <ColligativeModule />;
    case 'colloid': return <ColloidModule />;
    case 'electrolyte': return <ElectrolyteModule />;
    case 'redox': return <RedoxModule />;
    case 'voltaic-cell': return <VoltaicCellModule />;
    case 'standard-potential': return <StandardPotentialModule />;
    case 'electrochem-app': return <ElectrochemAppModule />;
    case 'functional-groups': return <FunctionalGroupsModule />;
    case 'organic-reactions': return <OrganicReactionsModule />;
    case 'carbon-chain': return <CarbonChainModule />;
    case 'iupac-nomenclature': return <IupacNomenclatureModule />;
    case 'organic-impact': return <OrganicImpactModule />;
    case 'polymerization': return <PolymerizationModule />;
    case 'polymer-structure': return <PolymerStructureModule />;
    case 'polymer-types': return <PolymerTypesModule />;
    case 'polymer-properties': return <PolymerPropertiesModule />;
    case 'plastic-degradation': return <PlasticDegradationModule />;
    case 'natural-polymers': return <NaturalPolymersModule />;
    case 'biopolymers': return <BiopolymersModule />;
    case 'arabic-sports': return <ArabicSportsModule />;
    case 'arabic-youth': return <ArabicYouthModule />;
    case 'arabic-poetry': return <ArabicPoetryModule />;
    case 'islamic-civ': return <IslamicCivModule />;
    case 'university-study': return <UniversityStudyModule />;
    default:
      return (
        <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800">
          <h2 className="text-2xl font-bold">Simulasi &ldquo;{type}&rdquo; dalam pengembangan.</h2>
        </div>
      );
  }
}

export default function SimulationPage() {
  const { type } = useParams();
  const simType = (type as string) || '';
  const subject = findSubjectBySimType(simType);
  const physics12Content = getPhysics12Content(simType);
  const moduleElement = renderSimulationModule(simType);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950">
      <Header />
      <main className="flex-1 container mx-auto max-w-6xl px-4 py-8">
        {subject ? (
          <Link
            href={`/subject/${subject.slug}`}
            className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Kembali ke {subject.name}
          </Link>
        ) : (
          <button onClick={() => window.history.back()} className="mb-6 flex items-center gap-2 text-sm text-gray-500 hover:text-emerald-600 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Kembali ke Modul
          </button>
        )}

        {physics12Content ? (
          <Suspense fallback={moduleElement}>
            <Physics12LearningShell content={physics12Content}>
              {moduleElement}
            </Physics12LearningShell>
          </Suspense>
        ) : (
          moduleElement
        )}
      </main>
    </div>
  );
}
