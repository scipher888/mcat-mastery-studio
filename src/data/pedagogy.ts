import { DifferentialCase, Flashcard, MicroCheck } from '../types';

/**
 * 25 Active-Recall Micro-Checks (1 per Teaching Brief section across Modules 1–5)
 * Designed specifically for First-Pass Learners to verify understanding immediately
 * after each bite-sized concept block.
 */
export const MICRO_CHECKS: MicroCheck[] = [
  // MODULE 1
  {
    moduleId: 1,
    sectionId: 'absorption',
    prompt: 'A patient has flattened villi limited to the duodenum and proximal jejunum. Which nutrient deficiency appears earliest?',
    options: [
      'Vitamin B12 and bile salts (absorbed in terminal ileum)',
      'Iron (via DMT1) and calcium (absorbed mainly in duodenum)',
      'Water and Na+ via aldosterone-sensitive ENaC (distal colon)',
      'Chylomicron export via portal venous capillaries',
    ],
    correctIndex: 1,
    explanation: 'Location predicts deficit: Iron (DMT1) and calcium are absorbed predominantly in the duodenum, folate in the jejunum, and B12/bile salts in the terminal ileum.',
  },
  {
    moduleId: 1,
    sectionId: 'immune',
    prompt: 'A skeletal muscle fiber (a nucleated non-APC) presents an endogenous peptide to cytotoxic T cells. Which pairing is correct?',
    options: [
      'MHC Class II → CD4+ helper T cell',
      'MHC Class I → CD8+ cytotoxic T cell (perforin/granzymes)',
      'MHC Class II → CD8+ cytotoxic T cell',
      'Toll-like receptor → B-cell plasma differentiation',
    ],
    correctIndex: 1,
    explanation: 'Rule of 8: MHC I (1×8) pairs with CD8+ T cells on ALL nucleated cells for endogenous antigens; MHC II (2×4) pairs with CD4+ T cells on professional APCs for exogenous antigens.',
  },
  {
    moduleId: 1,
    sectionId: 'autoimmune',
    prompt: 'In celiac disease, why does tissue transglutaminase (tTG) make gliadin dramatically more immunogenic?',
    options: [
      'It cleaves gliadin into tiny toxic fragments that lyse enterocytes directly',
      'It deamidates glutamine to negatively charged glutamate, increasing affinity for HLA-DQ2/DQ8',
      'It fixes complement directly onto the brush border',
      'It blocks thymic AIRE expression in adult enterocytes',
    ],
    correctIndex: 1,
    explanation: 'Deamidated (negatively charged) gliadin binds tightly inside positively charged pockets of HLA-DQ2/DQ8 on APCs, activating CD4+ Th1 cells and cytotoxic IELs.',
  },
  {
    moduleId: 1,
    sectionId: 'muscle',
    prompt: 'In skeletal muscle excitation–contraction coupling, what directly detaches the myosin head from actin at the end of a power stroke?',
    options: [
      'Release of inorganic phosphate (Pi)',
      'Binding of a new ATP molecule to the myosin head',
      'Ca2+ binding to calmodulin and activating MLCK',
      'SERCA pumping Ca2+ out of the sarcoplasmic reticulum',
    ],
    correctIndex: 1,
    explanation: 'Pi release drives the power stroke; binding of a NEW ATP detaches myosin from actin (without ATP, muscle locks in rigor/contracture). Smooth muscle—not skeletal—uses Ca2+-calmodulin/MLCK.',
  },
  {
    moduleId: 1,
    sectionId: 'myopathy',
    prompt: 'Symmetric proximal limb weakness, preserved sensation and reflexes, and CK of 4,800 U/L localize to which site?',
    options: [
      'Peripheral sensory-motor nerve (neuropathy)',
      'Neuromuscular junction (myasthenia gravis)',
      'Primary skeletal muscle fiber (myopathy)',
      'Upper motor neuron corticospinal tract',
    ],
    correctIndex: 2,
    explanation: 'Primary myopathies produce symmetric proximal weakness with intact sensation/reflexes and high CK from sarcolemmal injury. NMJ disorders show fatigable weakness with normal CK; neuropathies are distal with sensory loss.',
  },

  // MODULE 2
  {
    moduleId: 2,
    sectionId: 'absorption',
    prompt: 'After a 60-cm terminal ileal resection, bile salts spill into the colon rather than being reclaimed via ASBT. What happens in the colon?',
    options: [
      'Colonic CFTR Cl- secretion increases, driving secretory bile-acid diarrhea',
      'Vitamin B12 absorption increases compensatorily in the colon',
      'Pancreatic lipase stops binding colipase in the duodenum',
      'Glucose absorption via SGLT1 ceases completely',
    ],
    correctIndex: 0,
    explanation: 'Unabsorbed bile salts irritate the colonic mucosa and act as secretagogues, stimulating Cl- secretion via CFTR with osmotic water loss (bile acid diarrhea). Loss of cubilin receptors also causes B12 deficiency.',
  },
  {
    moduleId: 2,
    sectionId: 'immune',
    prompt: 'Which CD4+ T-helper subset recruits neutrophils to mucosal surfaces and is maintained by IL-23?',
    options: [
      'Th1 (IFN-gamma, macrophages/granulomas)',
      'Th2 (IL-4/5/13, IgE/eosinophils)',
      'Th17 (IL-17, neutrophil recruitment)',
      'FOXP3+ Treg (IL-10/TGF-beta suppression)',
    ],
    correctIndex: 2,
    explanation: 'Th17 cells (sustained by IL-23, secreting IL-17) recruit neutrophils at mucosal barriers; alongside Th1 cells (IL-12/IFN-γ), they drive Crohn disease inflammation.',
  },
  {
    moduleId: 2,
    sectionId: 'autoimmune',
    prompt: 'Before starting an anti-TNF biologic (e.g., infliximab) for Crohn disease, what must be screened first and why?',
    options: [
      'Celiac anti-tTG IgA, because TNF suppresses gluten digestion',
      'Latent tuberculosis (and Hep B), because TNF-alpha maintains granuloma integrity',
      'Serum CK, because anti-TNF causes myophosphorylase deficiency',
      'TSH receptor antibodies, because anti-TNF triggers Graves disease',
    ],
    correctIndex: 1,
    explanation: 'Macrophage TNF-α is essential to maintain granulomas walling off latent M. tuberculosis. Blocking TNF risks disseminated TB reactivation.',
  },
  {
    moduleId: 2,
    sectionId: 'muscle',
    prompt: 'During a 45-second all-out sprint, which muscle fiber type and primary ATP fuel dominate?',
    options: [
      'Type I slow oxidative fibers burning long-chain fatty acids',
      'Type IIx fast glycolytic fibers breaking down muscle glycogen anaerobically',
      'Smooth muscle fibers using calmodulin',
      'Type I fibers relying solely on liver ketogenesis',
    ],
    correctIndex: 1,
    explanation: 'Match the trigger to the fuel: 0–10 sec = phosphocreatine; 10 sec–2 min intense burst = anaerobic glycogenolysis in fast Type IIx fibers; prolonged endurance = oxidative phosphorylation of blood glucose and fatty acids.',
  },
  {
    moduleId: 2,
    sectionId: 'myopathy',
    prompt: 'Why does a patient with McArdle disease (myophosphorylase deficiency) experience a "second wind" after ~10 minutes of slower exercise?',
    options: [
      'Myophosphorylase regenerates spontaneously during warm-up',
      'Increased muscle blood flow delivers blood-borne glucose and free fatty acids, bypassing muscle glycogenolysis',
      'Skeletal muscle switches from troponin C to calmodulin',
      'Lactate accumulation relieves muscle contracture',
    ],
    correctIndex: 1,
    explanation: 'McArdle blocks glycogen breakdown (glycogen → G1P), so lactate stays flat on forearm exercise testing. Once blood flow rises, circulating glucose (entering via GLUT4 → hexokinase) and fatty acids restore ATP supply!',
  },

  // MODULE 3
  {
    moduleId: 3,
    sectionId: 'absorption',
    prompt: 'Why does failure of the fasting migrating motor complex (MMC) lead to Small Intestinal Bacterial Overgrowth (SIBO)?',
    options: [
      'Starch is no longer digested by pancreatic amylase',
      'Without the ~90-minute motilin-driven housekeeping sweep, bacteria stagnate and multiply in the small bowel',
      'SGLT1 reverses direction and pumps bacteria into the lumen',
      'Bile salts are over-absorbed in the duodenum',
    ],
    correctIndex: 1,
    explanation: 'Absorption requires BOTH transporters and motility. When the fasting MMC fails, bacteria colonize the small bowel, consume B12 (low B12), synthesize folate (high folate!), and ferment glucose early on breath testing.',
  },
  {
    moduleId: 3,
    sectionId: 'immune',
    prompt: 'Why does IgG have a ~21-day half-life (much longer than IgA or IgM)?',
    options: [
      'IgG is a giant pentamer too large to be filtered by the kidney',
      'The neonatal Fc receptor (FcRn) binds IgG in acidic endosomes and recycles it away from lysosomal degradation',
      'IgG is covalently bound to serum albumin',
      'IgG lacks an Fc region so macrophages ignore it',
    ],
    correctIndex: 1,
    explanation: 'FcRn rescues pinocytosed IgG (and albumin) from lysosomal breakdown and returns it to circulation. Speeding IgG catabolism (e.g., via FcRn blockers—or in DM1!) selectively drops IgG while leaving IgA/IgM normal.',
  },
  {
    moduleId: 3,
    sectionId: 'autoimmune',
    prompt: 'In Type II hypersensitivity disorders (like myasthenia gravis or Graves disease), how do FcRn blockers reduce disease severity?',
    options: [
      'They destroy CD8+ cytotoxic T cells in the thymus',
      'They prevent IgG recycling, accelerating breakdown of pathogenic IgG autoantibodies',
      'They block IgE binding to mast cells',
      'They increase complement C5b-9 pore assembly',
    ],
    correctIndex: 1,
    explanation: 'Blocking FcRn stops endosomal rescue of IgG, rapidly lowering circulating pathogenic IgG levels without wiping out B cells.',
  },
  {
    moduleId: 3,
    sectionId: 'muscle',
    prompt: 'Skeletal muscle has an unusually high resting Cl- conductance (~80% of resting conductance). What happens when Cl- channels are lost?',
    options: [
      'The fiber hyperpolarizes permanently and cannot contract',
      'K+ buildup in T-tubules during firing is unbuffered, letting the membrane drift to threshold and fire repetitively (myotonia)',
      'Ca2+ can no longer bind troponin C',
      'Acetylcholine stops releasing at the neuromuscular junction',
    ],
    correctIndex: 1,
    explanation: 'Resting Cl- conductance acts as an electrical "brake" stabilizing the sarcolemma against T-tubule K+ accumulation. Losing ClC-1 channels causes after-depolarizations and delayed relaxation (myotonia).',
  },
  {
    moduleId: 3,
    sectionId: 'myopathy',
    prompt: 'How does the expanded CTG repeat in the 3\' UTR of DMPK cause multi-organ disease in Myotonic Dystrophy Type 1 (DM1)?',
    options: [
      'It causes complete deletion of the dystrophin protein',
      'The expanded CUG-repeat RNA is toxic—sequestering splicing regulator MBNL1 so tissues revert to fetal splice isoforms',
      'It directly mutates the active site of myophosphorylase',
      'It destroys motor neurons in the anterior horn of the spinal cord',
    ],
    correctIndex: 1,
    explanation: 'DM1 is an RNA gain-of-function (toxic RNA) disorder! Sequestration of MBNL1 mis-splices ClC-1 (myotonia), insulin receptor (insulin resistance), cardiac channels (PR prolongation), and smooth muscle proteins.',
  },

  // MODULE 4
  {
    moduleId: 4,
    sectionId: 'absorption',
    prompt: 'How does potassium (K+) handling in the colon differ from the small intestine, and how does aldosterone modify it?',
    options: [
      'Small bowel secretes K+; colon absorbs K+ via SGLT1',
      'Small bowel absorbs K+ passively; colon SECRETES K+ via apical BK channels, enhanced by aldosterone',
      'Both segments absorb K+ strictly via H+/K+-ATPase',
      'Aldosterone blocks ENaC and stops colonic K+ secretion',
    ],
    correctIndex: 1,
    explanation: 'Aldosterone upregulates distal colonic ENaC (Na+ uptake, making the lumen negative) and apical BK channels, driving K+ secretion into stool.',
  },
  {
    moduleId: 4,
    sectionId: 'immune',
    prompt: 'Inside germinal centers, what enzyme is required for B cells to perform both class switching (e.g., IgM → IgG) and somatic hypermutation?',
    options: [
      'Tissue transglutaminase (tTG)',
      'Activation-induced cytidine deaminase (AID), with CD40L–CD40 help from Tfh cells',
      'Perforin and granzyme B',
      'HMG-CoA reductase',
    ],
    correctIndex: 1,
    explanation: 'Tfh CD4+ cells signal via CD40L–CD40 and IL-21, triggering AID-dependent class-switch recombination and somatic hypermutation for high-affinity IgG plasma cells.',
  },
  {
    moduleId: 4,
    sectionId: 'autoimmune',
    prompt: 'Why is Graves disease classified as a non-cytotoxic Type II hypersensitivity reaction?',
    options: [
      'Immune complexes deposit in the glomerular basement membrane',
      'IgG autoantibodies (TRAb) bind and STIMULATE the TSH receptor on thyroid cells without destroying the gland',
      'CD8+ T cells infiltrate the thyroid and lyse follicles',
      'Mast cells release histamine inside thyroid follicles',
    ],
    correctIndex: 1,
    explanation: 'Type II antibodies don\'t always destroy cells—they can modulate receptor signaling: blocking receptors (myasthenia gravis) OR stimulating them (Graves disease TRAb mimicking TSH).',
  },
  {
    moduleId: 4,
    sectionId: 'muscle',
    prompt: 'In thyrotoxic hypokalemic periodic paralysis, what is the immediate cellular mechanism that makes skeletal muscle unexcitable (paralyzed)?',
    options: [
      'Complete depletion of intracellular ATP causing rigor',
      'Paradoxical sustained depolarization inactivating voltage-gated Na+ channels (depolarization block)',
      'Antibody blockade of nicotinic acetylcholine receptors',
      'Destruction of the sarcoplasmic reticulum by complement',
    ],
    correctIndex: 1,
    explanation: 'Crucial physiology nuance: sustained membrane depolarization traps voltage-gated Na+ channels in their inactivated state, preventing action potential firing—so no Ca2+ is released and muscles go flaccid!',
  },
  {
    moduleId: 4,
    sectionId: 'myopathy',
    prompt: 'Why must potassium replacement in thyrotoxic periodic paralysis use SMALL doses while monitoring closely?',
    options: [
      'Because total body K+ is severely depleted and takes weeks to correct',
      'Because K+ shifted INTO cells rather than being lost; as the attack resolves, K+ exits cells and large doses trigger dangerous rebound hyperkalemia',
      'Because oral K+ cannot be absorbed in hyperthyroidism',
      'Because KCl blocks beta-adrenergic receptors',
    ],
    correctIndex: 1,
    explanation: 'Low urine K+/creatinine proves the kidney is conserving K+—the hypokalemia is a transcellular SHIFT (driven by thyroid hormone + insulin + β2 adrenergic stimulation of Na+/K+-ATPase). Over-repleting causes rebound hyperkalemia!',
  },

  // MODULE 5
  {
    moduleId: 5,
    sectionId: 'absorption',
    prompt: 'A patient who cannot tolerate statins is started on ezetimibe. Which exact step of intestinal cholesterol absorption does ezetimibe block?',
    options: [
      'Pancreatic lipase breakdown of triglycerides in the lumen',
      'Brush-border cholesterol uptake into enterocytes via NPC1L1',
      'Chylomicron assembly onto apoB-48 via MTP',
      'Enterohepatic bile salt reclamation via ASBT in the ileum',
    ],
    correctIndex: 1,
    explanation: 'Cholesterol pathway: micelles → NPC1L1 (blocked by ezetimibe) → ACAT2 esterification → MTP loads apoB-48 → chylomicrons to lacteals. (Orlistat blocks pancreatic lipase; sequestrants bind bile acids.)',
  },
  {
    moduleId: 5,
    sectionId: 'immune',
    prompt: 'In the classical complement pathway, what directly triggers activation and what final structure punches pores in target membranes?',
    options: [
      'C3b binds directly to DNA; C4b forms the pore',
      'C1q binds clustered IgG/IgM Fc regions; C5b-9 (Membrane Attack Complex) forms the lytic pore',
      'CD59 initiates cleavage of C1s; C3a forms the pore',
      'IgE binds C1q; histamine opens membrane pores',
    ],
    correctIndex: 1,
    explanation: 'Classical cascade: clustered IgG/IgM Fc → C1q/r/s → C3 convertase (C4b2a) → C3b opsonization & C5b-9 MAC pore. Host cells protect themselves with CD55 (DAF) and CD59.',
  },
  {
    moduleId: 5,
    sectionId: 'autoimmune',
    prompt: 'Why can anti-HMGCR myopathy worsen even AFTER the statin is discontinued?',
    options: [
      'Statins remain permanently bound to muscle DNA for years',
      'Statin-induced HMGCR upregulation broke self-tolerance in an HLA-DRB1*11:01 host, creating a self-sustaining IgG autoimmune attack on regenerating muscle',
      'Stopping statins causes acute cholesterol deficiency in the sarcolemma',
      'HMGCR is only expressed after statins are withdrawn',
    ],
    correctIndex: 1,
    explanation: 'A myopathy that worsens AFTER stopping the offending drug is autoimmune, not toxic! Regenerating muscle fibers express high HMGCR, feeding the persistent anti-HMGCR IgG + complement cycle until treated with immunosuppression/IVIG.',
  },
  {
    moduleId: 5,
    sectionId: 'muscle',
    prompt: 'A patient with severe muscle injury has AST 310, ALT 245, CK 9,800, and normal GGT (28) and bilirubin (0.6). What does this lab pattern tell you?',
    options: [
      'Acute statin hepatotoxicity requiring immediate liver transplant',
      'Transaminases are leaking from injured skeletal muscle (not liver), proven by normal GGT and bilirubin',
      'Biliary obstruction from gallstones',
      'Purely cardiac ischemia with no skeletal muscle involvement',
    ],
    correctIndex: 1,
    explanation: 'Skeletal muscle contains abundant AST and ALT (and aldolase/CK), but NOT GGT! Normal GGT + normal bilirubin separates muscle-derived transaminase elevation from true liver injury.',
  },
  {
    moduleId: 5,
    sectionId: 'myopathy',
    prompt: 'How does adult skeletal muscle regenerate fibers after sarcolemmal necrosis?',
    options: [
      'Mature multinucleated myofibers undergo rapid mitosis',
      'Pax7+ satellite cells beneath the basal lamina proliferate, differentiate into myoblasts, and fuse into regenerating fibers with central nuclei',
      'Macrophages transdifferentiate directly into sarcomeres',
      'Cardiac pacemaker cells migrate to skeletal muscle',
    ],
    correctIndex: 1,
    explanation: 'Mature myofibers are post-mitotic; repair relies on Pax7+ satellite stem cells sitting under the basal lamina, which fuse to form regenerating fibers recognizable by central nuclei and fetal myosin.',
  },
];

/**
 * Interactive Key-Term Glossary for First-Pass Hover/Tap Explanations inside Briefs
 */
export const GLOSSARY_TERMS: Record<string, { short: string; detail: string; system: 'Gut' | 'Immune' | 'Muscle' }> = {
  SGLT1: {
    short: 'Apical Na⁺-Glucose/Galactose Cotransporter',
    detail: 'Secondary active transport driven by the basolateral Na⁺/K⁺-ATPase gradient. Basis of Oral Rehydration Solutions (ORS): glucose pulls Na⁺ and water in even during secretory diarrhea.',
    system: 'Gut',
  },
  GLUT5: {
    short: 'Apical Fructose Transporter',
    detail: 'Facilitated diffusion transporter on the enterocyte brush border specific for fructose (all 3 monosaccharides—glucose, galactose, fructose—exit basolaterally via GLUT2).',
    system: 'Gut',
  },
  GLUT2: {
    short: 'Basolateral Monosaccharide Exporter',
    detail: 'Facilitated diffusion exit channel sending glucose, galactose, and fructose out of the enterocyte into portal blood.',
    system: 'Gut',
  },
  PepT1: {
    short: 'H⁺-Coupled Di-/Tripeptide Transporter',
    detail: 'Absorbs intact di- and tripeptides across the enterocyte brush border using an inward H⁺ gradient.',
    system: 'Gut',
  },
  DMT1: {
    short: 'Divalent Metal Transporter 1 (Duodenum)',
    detail: 'Absorbs non-heme Fe²⁺ across the apical membrane primarily in the duodenum. Early target lost in celiac villous atrophy → microcytic anemia.',
    system: 'Gut',
  },
  ASBT: {
    short: 'Apical Sodium-Dependent Bile Acid Transporter',
    detail: 'Located exclusively in the terminal ileum; reclaims ~95% of conjugated bile salts for enterohepatic recycling back to the liver.',
    system: 'Gut',
  },
  cubilin: {
    short: 'Ileal Intrinsic Factor–B12 Receptor',
    detail: 'Receptor in the terminal ileum that internalizes the IF–Vitamin B12 complex. Lost in Crohn ileal resection → megaloblastic anemia + high MMA & homocysteine.',
    system: 'Gut',
  },
  NPC1L1: {
    short: 'Brush-Border Cholesterol Importer',
    detail: 'Imports micellar cholesterol into enterocytes. Directly blocked by ezetimibe to lower LDL without a statin.',
    system: 'Gut',
  },
  'ABCG5/G8': {
    short: 'Sterol Efflux Pump',
    detail: 'Pumps plant sterols and excess cholesterol from enterocytes back out into the intestinal lumen.',
    system: 'Gut',
  },
  MTP: {
    short: 'Microsomal Triglyceride Transfer Protein',
    detail: 'Loads triglycerides and cholesteryl esters onto apoB-48 inside enterocytes to assemble chylomicrons for export to lacteals.',
    system: 'Gut',
  },
  CFTR: {
    short: 'Apical Cl⁻ Channel (Secretory Diarrhea)',
    detail: 'In colonic crypts, luminal secretagogues (including unabsorbed bile acids or cholera toxin) open CFTR, secreting Cl⁻ with water following osmotically.',
    system: 'Gut',
  },
  ENaC: {
    short: 'Aldosterone-Regulated Na⁺ Channel (Distal Colon)',
    detail: 'Absorbs Na⁺ in the distal colon, creating a lumen-negative charge that promotes K⁺ secretion through apical BK channels.',
    system: 'Gut',
  },
  'BK channels': {
    short: 'Apical Colonic K⁺ Secretion Channels',
    detail: 'Unlike the small intestine (passive K⁺ absorption), the colon SECRETES K⁺ through apical BK channels—enhanced by aldosterone.',
    system: 'Gut',
  },
  'migrating motor complex': {
    short: 'Fasting Housekeeping Peristalsis (MMC)',
    detail: 'Motilin-driven sweeps occurring every ~90 minutes during fasting to clear bacteria and debris into the colon. Failure causes SIBO.',
    system: 'Gut',
  },
  'MHC class I': {
    short: 'Endogenous Antigen Presenter → CD8⁺ T Cells',
    detail: 'Expressed on all nucleated cells. Presents intracellular peptides to CD8⁺ cytotoxic T cells (perforin/granzymes). Upregulated on muscle in polymyositis.',
    system: 'Immune',
  },
  'MHC class II': {
    short: 'Exogenous Antigen Presenter → CD4⁺ T Cells',
    detail: 'Expressed on professional APCs (dendritic cells, macrophages, B cells). Presents exogenous peptides (like deamidated gliadin on HLA-DQ2/DQ8) to CD4⁺ T cells.',
    system: 'Immune',
  },
  'tissue transglutaminase': {
    short: 'Gliadin-Deamidating Enzyme (tTG)',
    detail: 'Converts neutral glutamine in gliadin to negatively charged glutamate, markedly raising binding affinity for positively charged HLA-DQ2/DQ8 grooves.',
    system: 'Immune',
  },
  FcRn: {
    short: 'Neonatal Fc Receptor (IgG Recycler)',
    detail: 'Rescues IgG from lysosomal degradation inside acidic endosomes, giving IgG its ~21-day half-life (and mediating placental transfer).',
    system: 'Immune',
  },
  'C5b-9': {
    short: 'Membrane Attack Complex (MAC)',
    detail: 'Terminal complement pore that lets extracellular Ca²⁺ and water flood target cells, driving necrosis (anti-HMGCR myopathy) or capillary injury (dermatomyositis).',
    system: 'Immune',
  },
  'troponin C': {
    short: 'Skeletal Muscle Ca²⁺ Sensor',
    detail: 'SR Ca²⁺ binds troponin C → shifts tropomyosin off actin\'s myosin-binding sites → cross-bridge cycling begins.',
    system: 'Muscle',
  },
  SERCA: {
    short: 'SR Ca²⁺-ATPase Pump',
    detail: 'Actively pumps cytosolic Ca²⁺ back into the sarcoplasmic reticulum using ATP so skeletal muscle can relax.',
    system: 'Muscle',
  },
  MBNL1: {
    short: 'RNA Splicing Regulator Sequestered in DM1',
    detail: 'Trapped by expanded CUG RNA repeats in DMPK, forcing adult muscle, heart, and gut tissues to express fetal splice isoforms (e.g., defective ClC-1 channels).',
    system: 'Muscle',
  },
  'satellite cells': {
    short: 'Pax7⁺ Skeletal Muscle Stem Cells',
    detail: 'Quiescent stem cells tucked under the basal lamina that proliferate and fuse into regenerating myofibers (with central nuclei) after necrosis.',
    system: 'Muscle',
  },
};

/**
 * 5-Patient Master Cross-Case Comparison Matrix
 */
export interface MasterMatrixRow {
  moduleId: number;
  syndrome: string;
  gutMechanism: string;
  immuneMechanism: string;
  muscleMechanism: string;
  hallmarkLabs: string;
  classicTrap: string;
}

export const MASTER_MATRIX: MasterMatrixRow[] = [
  {
    moduleId: 1,
    syndrome: 'Celiac + Polymyositis',
    gutMechanism: 'Duodenal villous atrophy (~15–20% SA) → Fe (DMT1), Ca²⁺, Vit D loss; abnormal D-xylose',
    immuneMechanism: 'tTG deamidates gliadin → HLA-DQ2/DQ8 (MHC II → CD4⁺ Th1); Endomysial CD8⁺ T cells on MHC I muscle (Type IV)',
    muscleMechanism: 'Sarcolemmal lysis (CK 4,800) + low extracellular Ca²⁺ lowers Na⁺ threshold → Chvostek tetany',
    hallmarkLabs: 'MCV 72, Ferritin 6, Ca 7.4, PTH 142, D-xylose 2.1g, tTG-IgA 128, CK 4,800, Jo-1+',
    classicTrap: 'Confusing polymyositis (endomysial CD8⁺, normal RNS) with MG (decremental RNS, normal CK) or dermatomyositis (perifascicular C5b-9)',
  },
  {
    moduleId: 2,
    syndrome: 'Crohn (Ileal Resection) + McArdle',
    gutMechanism: 'Terminal ileum lost → no ASBT (bile acids trigger colonic CFTR diarrhea) & no cubilin (B12 loss)',
    immuneMechanism: 'Transmural Th1 (IFN-γ) / Th17 (IL-17) granulomatous response; anti-TNF risks TB reactivation',
    muscleMechanism: 'Myophosphorylase (PYGM) deficiency → Type IIx sprint ATP crash, flat lactate, high NH₃, "second wind"',
    hallmarkLabs: 'MCV 112, B12 110, High MMA & Homocysteine (normal folate), low SeHCAT, CK 1,900, Heme 3+ / 0-2 RBC',
    classicTrap: 'Blaming folate for neuropathy (folate has normal MMA & no neuropathy) or confusing McArdle (brief sprints) with CPT II (prolonged fasting)',
  },
  {
    moduleId: 3,
    syndrome: 'Myotonic Dystrophy 1 + SIBO + Low IgG',
    gutMechanism: 'Smooth muscle dysmotility → weak fasting MMC → SIBO (bacteria eat B12, make folate, ferment early H₂)',
    immuneMechanism: 'Accelerated IgG catabolism (FcRn-related) → isolated low IgG with normal IgA/IgM',
    muscleMechanism: 'DMPK CTG toxic RNA traps MBNL1 → fetal splicing loses ClC-1 Cl⁻ brake → myotonia; PR 240 ms',
    hallmarkLabs: 'IgG 480 (IgA/IgM normal), Low B12 + HIGH folate (26!), early H₂ rise (<90 min), PR 240 ms, maternal anticipation',
    classicTrap: 'Treating high folate as "no gut problem" (SIBO bacteria synthesize folate!) or giving succinylcholine (triggers lethal myotonic spasm)',
  },
  {
    moduleId: 4,
    syndrome: 'Graves + Thyrotoxic Periodic Paralysis',
    gutMechanism: 'Hyperthyroidism speeds transit → hyperdefecation, mild steatorrhea; colon secretes K⁺ via BK',
    immuneMechanism: 'Non-cytotoxic Type II stimulating IgG (TRAb) activates TSH receptor (germinal center / AID class switch)',
    muscleMechanism: 'T4 + post-carb insulin + β2 drive Na⁺/K⁺-ATPase → K⁺ shifts INTO muscle → sustained depolarization inactivates Na⁺ channels',
    hallmarkLabs: 'K⁺ 1.9, low PO₄ 1.8, normal pH/HCO₃⁻, TSH <0.01, Free T4 4.1, TRAb 18, normal CK 140, low urine K⁺/Cr',
    classicTrap: 'Giving massive IV KCl (causes fatal rebound hyperkalemia once K⁺ shifts back out!) or thinking hypokalemia causes pure hyperpolarization block',
  },
  {
    moduleId: 5,
    syndrome: 'Statin Anti-HMGCR IMNM',
    gutMechanism: 'Non-statin lipid rescue: ezetimibe blocks NPC1L1 cholesterol uptake; PCSK9 inhibitor preserves LDL-R',
    immuneMechanism: 'Statin upregulates HMGCR → HLA-DRB1*11:01 breaks tolerance → anti-HMGCR IgG fixes classical C1q → C5b-9 MAC',
    muscleMechanism: 'MAC pores flood fiber with Ca²⁺ → calpain necrosis (few lymphocytes); Pax7⁺ satellite cell repair; pharyngeal dysphagia',
    hallmarkLabs: 'CK 9,800 (keeps RISING off statin!), AST 310/ALT 245 with NORMAL GGT 28, Aldolase 38, Anti-HMGCR >200',
    classicTrap: 'Calling AST/ALT elevation "statin liver failure" (normal GGT proves muscle source!) or expecting CK to normalize simply by stopping the statin',
  },
];

/**
 * 15 Interleaved Differential Blitz Vignettes
 * Mixes all 5 syndromes + key exam mimics so students stop relying on chapter headers!
 */
export const DIFFERENTIAL_BLITZ: DifferentialCase[] = [
  {
    id: 'db1',
    vignette: 'A 31-year-old woman has symmetric proximal weakness, CK 4,800 U/L, intact sensation, no decremental response on repetitive nerve stimulation, and facial twitching when tapping the cheek.',
    clues: ['CK 4,800', 'No RNS decrement', 'Positive Chvostek', 'Microcytic anemia'],
    options: [
      'Myasthenia gravis + ulcerative colitis',
      'Polymyositis (Type IV CD8⁺) + Celiac malabsorption (hypocalcemia)',
      'Thyrotoxic hypokalemic periodic paralysis',
      'McArdle disease + Crohn ileal resection',
    ],
    correctIndex: 1,
    explanation: 'High CK + normal RNS rules out myasthenia gravis and points to myopathy (polymyositis). Positive Chvostek = low extracellular Ca²⁺ lowering peripheral nerve Na⁺ channel threshold due to duodenal celiac malabsorption.',
    systemTag: 'Integrated',
    moduleIds: [1],
  },
  {
    id: 'db2',
    vignette: 'A 26-year-old man wakes up at 3 a.m. unable to move his legs after a heavy pasta meal and gym session. Serum K⁺ is 1.9 mEq/L, CK is normal (140 U/L), arterial pH is 7.41, and spot urine K⁺/creatinine is very low.',
    clues: ['Post-carb + exercise', 'K⁺ 1.9, normal pH', 'Low urine K⁺/Cr', 'Normal CK'],
    options: [
      'Thyrotoxic hypokalemic periodic paralysis (transcellular K⁺ shift)',
      'Severe diarrhea causing colonic BK-channel K⁺ loss',
      'Polymyositis causing muscle breakdown',
      'Primary hyperaldosteronism causing renal K⁺ wasting',
    ],
    correctIndex: 0,
    explanation: 'Low urine K⁺/Cr excludes renal wasting; normal pH excludes lower GI diarrhea (which causes metabolic acidosis). Insulin + catecholamines + thyroid hormone drove K⁺ INTO cells → depolarization block of Na⁺ channels.',
    systemTag: 'Muscle',
    moduleIds: [4],
  },
  {
    id: 'db3',
    vignette: 'A patient with chronic bloating and mild diarrhea undergoes a glucose hydrogen breath test. Breath H₂ jumps by 35 ppm at 45 minutes. Labs show LOW serum B12 (160) and HIGH serum folate (26).',
    clues: ['Early H₂ rise (<90 min)', 'Low B12', 'HIGH Folate'],
    options: [
      'Lactase deficiency (colonic fermentation)',
      'Terminal ileal resection (Crohn disease)',
      'Small intestinal bacterial overgrowth (SIBO) from failed migrating motor complex',
      'Celiac disease limited to the duodenum',
    ],
    correctIndex: 2,
    explanation: 'Classic SIBO fingerprint! Glucose is normally absorbed in the proximal small bowel and never reaches the colon—an early (<90 min) H₂ spike means bacteria are already in the small bowel, consuming B12 while synthesizing extra folate.',
    systemTag: 'Gut',
    moduleIds: [3],
  },
  {
    id: 'db4',
    vignette: 'A 64-year-old man on atorvastatin develops proximal weakness and CK 9,800 U/L. The statin is stopped, yet 4 weeks later his weakness worsens and CK climbs to 12,400 U/L. AST is 310, ALT 245, and GGT is 28 (normal).',
    clues: ['Worsens AFTER stopping statin', 'CK > 9,000', 'High AST/ALT, Normal GGT'],
    options: [
      'Simple toxic statin myopathy + statin-induced hepatitis',
      'Anti-HMGCR immune-mediated necrotizing myopathy (muscle-source transaminases)',
      'Dermatomyositis with cholestatic liver injury',
      'McArdle disease unmasked by lipid lowering',
    ],
    correctIndex: 1,
    explanation: 'Core Principle: A myopathy that WORSENS after stopping the drug is autoimmune (anti-HMGCR IgG + complement MAC necrosis), not toxic. Normal GGT proves AST/ALT came from skeletal muscle, not liver!',
    systemTag: 'Integrated',
    moduleIds: [5],
  },
  {
    id: 'db5',
    vignette: 'A 19-year-old man experiences painful forearm cramping 40 seconds into maximal handgrip, followed by dark red urine (dipstick heme 3+, 0–2 RBC/hpf). Venous lactate fails to rise, while venous ammonia spikes sharply.',
    clues: ['40 sec intense effort', 'Flat lactate + high NH₃', 'Heme 3+, 0-2 RBCs'],
    options: [
      'CPT II deficiency (fatty acid oxidation defect)',
      'McArdle disease (myophosphorylase deficiency / glycogenolysis block)',
      'Mitochondrial myopathy (ragged red fibers)',
      'Myotonic dystrophy type 1 (Cl⁻ channel loss)',
    ],
    correctIndex: 1,
    explanation: 'Brief intense effort relies on muscle glycogenolysis. Blocking myophosphorylase yields flat lactate + compensatory high ammonia (AMP deaminase purine nucleotide cycle) + ATP-depletion contracture + myoglobinuria.',
    systemTag: 'Muscle',
    moduleIds: [2],
  },
  {
    id: 'db6',
    vignette: 'Two patients both have steatorrhea. Patient X has an ABNORMAL 5-hour urinary D-xylose test (2.1 g); Patient Y has a NORMAL D-xylose test (5.4 g). Which pairing fits best?',
    clues: ['D-xylose needs intact mucosa', 'Does NOT need pancreatic enzymes'],
    options: [
      'Patient X = Chronic pancreatitis; Patient Y = Celiac disease',
      'Patient X = Celiac mucosal villous atrophy; Patient Y = Exocrine pancreatic insufficiency',
      'Patient X = Terminal ileal resection; Patient Y = Duodenal ulcer',
      'Patient X = Bile salt deficiency; Patient Y = Lactase deficiency',
    ],
    correctIndex: 1,
    explanation: 'D-xylose is a pentose absorbed passively WITHOUT pancreatic enzymes or bile salts. Low D-xylose points to mucosal surface-area loss (celiac) or SIBO; normal D-xylose with steatorrhea points to luminal/pancreatic insufficiency.',
    systemTag: 'Gut',
    moduleIds: [1],
  },
  {
    id: 'db7',
    vignette: 'A patient with macrocytic anemia (MCV 112) and tingling in both feet has HIGH methylmalonic acid (1.8) and HIGH homocysteine (32), with normal serum folate (12). Which gut segment and receptor failed?',
    clues: ['MCV 112', 'High MMA + High Homocysteine', 'Foot paresthesias'],
    options: [
      'Duodenum — DMT1 transporter',
      'Jejunum — reduced folate carrier',
      'Terminal ileum — cubilin receptor for IF–B12 complex',
      'Distal colon — ENaC channel',
    ],
    correctIndex: 2,
    explanation: 'Elevated MMA + homocysteine + neurologic symptoms is uniquely Vitamin B12 deficiency (folate deficiency raises homocysteine ONLY and spares myelin). B12–IF is absorbed exclusively via cubilin in the terminal ileum.',
    systemTag: 'Gut',
    moduleIds: [2],
  },
  {
    id: 'db8',
    vignette: 'Compare the immune effector mechanism of Polymyositis, Dermatomyositis, Graves disease, and Anti-HMGCR IMNM. Which one is a NON-cytotoxic Type II receptor-stimulating antibody?',
    clues: ['Type II hypersensitivity', 'Stimulates receptor', 'Non-cytotoxic'],
    options: [
      'Polymyositis (CD8⁺ T cells on MHC I)',
      'Dermatomyositis (perifascicular capillary C5b-9)',
      'Graves disease (TRAb stimulating TSH receptor)',
      'Anti-HMGCR IMNM (IgG fixing C1q → MAC pore on sarcolemma)',
    ],
    correctIndex: 2,
    explanation: 'Graves TRAb is the textbook non-cytotoxic Type II reaction—it mimics TSH to hyper-stimulate the gland. Polymyositis is Type IV (CD8⁺); Dermatomyositis and Anti-HMGCR both fix complement C5b-9 to injure capillaries or myofibers.',
    systemTag: 'Immune',
    moduleIds: [1, 4, 5],
  },
  {
    id: 'db9',
    vignette: 'A 34-year-old woman cannot release her grip after shaking hands, has a PR interval of 240 ms, cataracts, and isolated low serum IgG (480) with normal IgA and IgM. Her newborn son has severe hypotonia.',
    clues: ['Grip myotonia', 'Maternal anticipation', 'Isolated low IgG', 'PR 240 ms'],
    options: [
      'Duchenne muscular dystrophy (X-linked frameshift)',
      'Myotonic dystrophy type 1 (DMPK CTG toxic RNA → MBNL1 sequestration)',
      'Myasthenia gravis (anti-AChR IgG)',
      'McArdle disease (autosomal recessive PYGM)',
    ],
    correctIndex: 1,
    explanation: 'Every single feature maps to DM1: toxic CUG RNA traps MBNL1 → mis-spliced ClC-1 (myotonia), cardiac conduction (PR 240 ms), maternal anticipation (congenital DM1 in son), and accelerated IgG catabolism (isolated low IgG).',
    systemTag: 'Integrated',
    moduleIds: [3],
  },
  {
    id: 'db10',
    vignette: 'A patient with Crohn disease has 50 cm of terminal ileum resected (<100 cm) vs. another with 150 cm resected (>100 cm). How do their diarrheas and treatments differ?',
    clues: ['ASBT loss', 'Liver synthesis compensation limit (~100 cm)'],
    options: [
      'Both have pure steatorrhea treated with pancreatic lipase',
      '<100 cm: liver compensates bile pool → bile acid diarrhea (treat with cholestyramine); >100 cm: bile pool depleted → steatorrhea (cholestyramine worsens fat loss!)',
      '<100 cm causes steatorrhea; >100 cm causes constipation',
      'Ileal resection only affects carbohydrate absorption via SGLT1',
    ],
    correctIndex: 1,
    explanation: 'High-yield clinical distinction from Module 2! Under 100 cm resected, the liver replaces lost bile salts so fat micelles survive, while excess colonic bile salts drive CFTR diarrhea (bind them with cholestyramine). Over 100 cm, synthesis is overwhelmed → micelle failure & steatorrhea.',
    systemTag: 'Gut',
    moduleIds: [2, 5],
  },
  {
    id: 'db11',
    vignette: 'Why does Oral Rehydration Solution (glucose + Na⁺ + water) still hydrate a patient who has active CFTR-driven secretory diarrhea?',
    clues: ['Intact apical cotransport', 'Secondary active transport'],
    options: [
      'Glucose directly blocks the CFTR Cl⁻ pore',
      'SGLT1 glucose-coupled Na⁺ absorption remains intact and pulls water osmotically despite active Cl⁻ secretion',
      'Fructose via GLUT5 reverses colonic motility',
      'Glucose inhibits aldosterone-driven ENaC',
    ],
    correctIndex: 1,
    explanation: 'Secretory diarrhea hyperactivates crypt CFTR Cl⁻ secretion, but villus SGLT1 remains intact! Pairing Na⁺ with glucose lets the basolateral Na⁺/K⁺-ATPase drive net Na⁺ and osmotic water absorption.',
    systemTag: 'Gut',
    moduleIds: [3, 4],
  },
  {
    id: 'db12',
    vignette: 'A patient who cannot tolerate statins due to anti-HMGCR myopathy achieves an LDL of 46 mg/dL using ezetimibe plus a PCSK9 monoclonal antibody. What two complementary mechanisms lowered LDL?',
    clues: ['Cholesterol balance = absorption + synthesis + clearance'],
    options: [
      'Blocked pancreatic lipase + blocked hepatic HMGCR',
      'Blocked enterocyte NPC1L1 cholesterol uptake (ezetimibe) + prevented hepatic LDL-receptor lysosomal degradation (PCSK9 inhibitor)',
      'Blocked ileal ASBT + inhibited MTP apoB-48 loading',
      'Activated ABCG5/G8 + blocked FcRn recycling',
    ],
    correctIndex: 1,
    explanation: 'Because statins (HMGCR synthesis block) are contraindicated, therapy combines blocking intestinal absorption (ezetimibe at NPC1L1) with maximizing hepatic clearance (PCSK9 blockade keeps LDL receptors recycling to the hepatocyte surface).',
    systemTag: 'Gut',
    moduleIds: [5],
  },
];

/**
 * 40 High-Yield Curated Mechanism Flashcards (Spaced Repetition + One-Click Anki Export)
 */
export const CURATED_FLASHCARDS: Flashcard[] = [
  // Gut Absorption (14)
  { id: 'fc_g1', moduleId: 1, system: 'Gut', tag: 'mcat::gut::absorption', front: 'Which transporters move glucose, galactose, and fructose across the enterocyte apical and basolateral membranes?', back: 'Apical: Glucose & galactose via SGLT1 (Na⁺-coupled secondary active); Fructose via GLUT5 (facilitated). Basolateral: ALL THREE exit via GLUT2.' },
  { id: 'fc_g2', moduleId: 1, system: 'Gut', tag: 'mcat::gut::regional', front: 'Regional Absorption Rule: Where in the small intestine are Iron, Calcium, Folate, Vitamin B12, and Bile Salts primarily absorbed?', back: 'Duodenum: Iron (DMT1) & Calcium. Jejunum: Folate. Terminal Ileum: Vitamin B12 (cubilin) & Bile Salts (ASBT).' },
  { id: 'fc_g3', moduleId: 1, system: 'Gut', tag: 'mcat::gut::diagnostics', front: 'How does the urinary D-xylose test distinguish celiac disease from chronic pancreatitis?', back: 'D-xylose is absorbed passively WITHOUT pancreatic enzymes or bile. Abnormal (low) D-xylose = mucosal surface-area loss (celiac) or SIBO. Normal D-xylose + steatorrhea = pancreatic insufficiency.' },
  { id: 'fc_g4', moduleId: 2, system: 'Gut', tag: 'mcat::gut::b12', front: 'Trace the 3-protein Vitamin B12 absorption relay from stomach to terminal ileum.', back: '1) Salivary/gastric haptocorrin protects B12 in acid stomach → 2) Pancreatic proteases cleave haptocorrin in duodenum → 3) Parietal-cell Intrinsic Factor binds B12 and delivers it to cubilin receptors in the terminal ileum.' },
  { id: 'fc_g5', moduleId: 2, system: 'Gut', tag: 'mcat::gut::bile', front: 'What is the clinical difference between <100 cm vs. >100 cm terminal ileal resection?', back: '<100 cm: Liver compensates bile synthesis; spilled colonic bile salts trigger CFTR Cl⁻ secretory diarrhea (treat with bile acid sequestrant). >100 cm: Bile pool depleted → impaired micelles & steatorrhea (sequestrants worsen it).' },
  { id: 'fc_g6', moduleId: 2, system: 'Gut', tag: 'mcat::gut::b12', front: 'How do MMA and homocysteine levels distinguish Vitamin B12 deficiency from Folate deficiency?', back: 'B12 deficiency: HIGH methylmalonic acid (MMA) AND HIGH homocysteine (+ neurologic deficits). Folate deficiency: HIGH homocysteine ONLY (normal MMA, no neuropathy).' },
  { id: 'fc_g7', moduleId: 3, system: 'Gut', tag: 'mcat::gut::motility', front: 'What drives the fasting Migrating Motor Complex (MMC), how often does it fire, and what happens when it fails?', back: 'Driven by motilin every ~90 minutes during fasting to sweep bacteria/debris into the colon. Failure causes SIBO: early (<90 min) H₂ breath spike, LOW B12, and HIGH folate.' },
  { id: 'fc_g8', moduleId: 3, system: 'Gut', tag: 'mcat::gut::ors', front: 'Why do Oral Rehydration Solutions (ORS) pair glucose with sodium during secretory diarrhea?', back: 'Apical SGLT1 remains intact even when CFTR Cl⁻ secretion is hyperactive; glucose-coupled Na⁺ uptake (powered by basolateral Na⁺/K⁺-ATPase) pulls water osmotically back into the body.' },
  { id: 'fc_g9', moduleId: 4, system: 'Gut', tag: 'mcat::gut::electrolytes', front: 'Contrast K⁺ handling in the small intestine vs. the colon, and state aldosterone\'s effect.', back: 'Small intestine absorbs K⁺ passively. Colon SECRETES K⁺ through apical BK channels—enhanced by aldosterone (which also upregulates distal colonic ENaC).' },
  { id: 'fc_g10', moduleId: 5, system: 'Gut', tag: 'mcat::gut::cholesterol', front: 'Trace the enterocyte cholesterol absorption pathway (4 key proteins) and where ezetimibe acts.', back: 'Micelles → NPC1L1 uptake (BLOCKED by ezetimibe) → ACAT2 esterification → MTP loads lipids onto apoB-48 → chylomicrons exported to lacteals. (ABCG5/G8 pumps excess sterols back to lumen.)' },
  { id: 'fc_g11', moduleId: 5, system: 'Gut', tag: 'mcat::gut::drugs', front: 'Why can bile acid sequestrants and orlistat cause deficiencies of vitamins A, D, E, and K?', back: 'Fat-soluble vitamins (A, D, E, K) require intact triglyceride hydrolysis (blocked by orlistat) and bile salt micelles (depleted by sequestrants) to cross the unstirred water layer.' },

  // Immune & Autoimmune (13)
  { id: 'fc_i1', moduleId: 1, system: 'Immune', tag: 'mcat::immune::mhc', front: 'MHC Class I vs. MHC Class II: Which cells express each, what antigen source do they load, and which T cell responds?', back: 'MHC I: ALL nucleated cells, endogenous peptides → CD8⁺ CTLs (perforin/granzymes). MHC II: Professional APCs (DCs, macrophages, B cells), exogenous peptides → CD4⁺ helper T cells.' },
  { id: 'fc_i2', moduleId: 1, system: 'Immune', tag: 'mcat::immune::celiac', front: 'Why does checking total serum IgA matter when ordering anti-tTG IgA for celiac disease?', back: 'Selective IgA deficiency is 10–15× more common in celiac patients and produces a false-negative anti-tTG IgA; use deamidated gliadin peptide IgG instead.' },
  { id: 'fc_i3', moduleId: 1, system: 'Immune', tag: 'mcat::immune::hypersensitivity', front: 'Match Hypersensitivity Types I, II, III, and IV to their primary effector and one classic example.', back: 'Type I: IgE/mast cells (anaphylaxis). Type II: IgG/IgM to cell-surface antigen (MG block, Graves stimulation). Type III: Immune complexes (SLE). Type IV: T cells (polymyositis, celiac, T1DM).' },
  { id: 'fc_i4', moduleId: 2, system: 'Immune', tag: 'mcat::immune::thelper', front: 'Match Th1, Th2, Th17, and Treg to their signature cytokines and target immune roles.', back: 'Th1: IL-12→IFN-γ (macrophages/granulomas). Th2: IL-4/5/13 (IgE/eosinophils). Th17: IL-23→IL-17 (mucosal neutrophils). Treg: FOXP3⁺, IL-10/TGF-β (suppression).' },
  { id: 'fc_i5', moduleId: 2, system: 'Immune', tag: 'mcat::immune::ibd', front: 'Compare Crohn disease vs. Ulcerative Colitis (location, wall depth, histology) and the key risk of anti-TNF therapy.', back: 'Crohn: mouth-to-anus (favors terminal ileum), skip lesions, TRANSMURAL, non-caseating granulomas. UC: continuous from rectum, mucosal/submucosal only. Anti-TNF risks latent TB & Hep B reactivation.' },
  { id: 'fc_i6', moduleId: 3, system: 'Immune', tag: 'mcat::immune::fcrn', front: 'How does the neonatal Fc receptor (FcRn) give IgG its ~21-day half-life—and why is it an autoimmune drug target?', back: 'FcRn binds pinocytosed IgG in acidic endosomes and recycles it to the surface, sparing it from lysosomes. FcRn blockers speed IgG catabolism to clear pathogenic IgG in Type II autoimmunity.' },
  { id: 'fc_i7', moduleId: 3, system: 'Immune', tag: 'mcat::immune::ig', front: 'Which antibody class guards mucosal surfaces without causing inflammation, and what structural features stabilize it?', back: 'Secretory IgA: dimer linked by a J chain plus an epithelial secretory component that resists luminal proteolysis and neutralizes microbes without fixing complement.' },
  { id: 'fc_i8', moduleId: 4, system: 'Immune', tag: 'mcat::immune::germinal', front: 'What two signals from follicular CD4⁺ T cells drive germinal center B-cell class switching and somatic hypermutation?', back: 'CD40L–CD40 interaction + IL-21 induce activation-induced cytidine deaminase (AID), enabling class switching (IgM→IgG) and affinity maturation.' },
  { id: 'fc_i9', moduleId: 4, system: 'Immune', tag: 'mcat::immune::thyroid', front: 'Contrast the autoimmune mechanisms of Graves disease vs. Hashimoto thyroiditis.', back: 'Graves: Non-cytotoxic Type II stimulating IgG (TRAb) activates TSH receptor → hyperthyroidism. Hashimoto: Destructive anti-TPO/anti-Tg antibodies + CD8⁺ T cells (Type IV) → hypothyroidism.' },
  { id: 'fc_i10', moduleId: 5, system: 'Immune', tag: 'mcat::immune::complement', front: 'Trace the classical complement pathway from antibody to cell lysis, and name the two host regulators.', back: 'Clustered IgG/IgM Fc → C1q/r/s → C3 convertase (C4b2a) → C3b (opsonin), C3a/C5a (phagocyte recruitment), C5b-9 (MAC pore). Host inhibitors: CD55 (DAF) & CD59 (blocks MAC; lost in PNH).' },
  { id: 'fc_i11', moduleId: 5, system: 'Immune', tag: 'mcat::immune::complement', front: 'Which specific infections result from C3 deficiency vs. terminal C5–C9 (MAC) deficiency?', back: 'C3 deficiency: severe recurrent pyogenic (encapsulated bacterial) infections (loss of opsonization). C5–C9 deficiency: recurrent Neisseria (meningococcal/gonococcal) infections.' },

  // Muscle & Primary Myopathies (16)
  { id: 'fc_m1', moduleId: 1, system: 'Muscle', tag: 'mcat::muscle::ecc', front: 'Trace skeletal muscle excitation–contraction coupling from T-tubule to relaxation.', back: 'T-tubule AP → DHPR mechanically opens RyR1 → SR releases Ca²⁺ → binds troponin C → shifts tropomyosin → myosin binds actin → Pi release = power stroke → NEW ATP = detachment → SERCA pumps Ca²⁺ back.' },
  { id: 'fc_m2', moduleId: 1, system: 'Muscle', tag: 'mcat::muscle::calcium', front: 'Why does hypocalcemia cause peripheral nerve hyperexcitability (Chvostek/Trousseau tetany) instead of weakness?', back: 'Extracellular Ca²⁺ screens negative surface charges on voltage-gated Na⁺ channels. When ionized Ca²⁺ falls, threshold shifts closer to resting potential so nerves fire spontaneously.' },
  { id: 'fc_m3', moduleId: 1, system: 'Muscle', tag: 'mcat::muscle::localize', front: 'How do you localize weakness between Myopathy, NMJ Disorder (MG), and Peripheral Neuropathy?', back: 'Myopathy: symmetric proximal, intact sensation/reflexes, HIGH CK. NMJ (MG): ocular/bulbar/proximal, fatigable, decremental RNS, normal CK. Neuropathy: distal, sensory loss, reduced reflexes.' },
  { id: 'fc_m4', moduleId: 2, system: 'Muscle', tag: 'mcat::muscle::energetics', front: 'What are the 3 sequential ATP systems in exercising skeletal muscle and their time windows?', back: '1) Phosphocreatine: 0–10 seconds. 2) Anaerobic glycolysis from muscle glycogen (Type IIx): ~10 sec to 2 min. 3) Oxidative phosphorylation of blood glucose & fatty acids (Type I): sustained endurance.' },
  { id: 'fc_m5', moduleId: 2, system: 'Muscle', tag: 'mcat::muscle::mcardle', front: 'What is the diagnostic forearm exercise test pattern in McArdle disease (GSD V), and what is the "second wind"?', back: 'Flat venous lactate + exaggerated venous ammonia (NH₃) spike (glycogenolysis blocked at myophosphorylase). "Second wind" occurs ~10 min in as hyperemia delivers blood glucose & fatty acids.' },
  { id: 'fc_m6', moduleId: 2, system: 'Muscle', tag: 'mcat::muscle::myoglobin', front: 'What urinalysis finding signals myoglobinuria (rhabdomyolysis), and what is its major organ complication?', back: 'Urine dipstick strongly positive for heme (3+) with ZERO/minimal RBCs on microscopy (0–2 RBC/hpf). Major risk: acute tubular necrosis / acute kidney injury (AKI).' },
  { id: 'fc_m7', moduleId: 3, system: 'Muscle', tag: 'mcat::muscle::myotonia', front: 'Why does loss of skeletal muscle Cl⁻ channels (ClC-1) cause myotonia (delayed relaxation)?', back: 'Resting Cl⁻ conductance (~80% of total) buffers K⁺ buildup in T-tubules during repetitive firing. Losing ClC-1 lets the sarcolemma drift to threshold and fire spontaneous after-discharges.' },
  { id: 'fc_m8', moduleId: 3, system: 'Muscle', tag: 'mcat::muscle::dm1', front: 'What is the molecular mechanism of Myotonic Dystrophy Type 1 (DM1) and why does it worsen across generations?', back: 'Autosomal dominant CTG expansion in DMPK 3\' UTR produces toxic CUG RNA that traps splicing factor MBNL1 → fetal splice isoforms. Repeat expands during meiosis (anticipation; severe congenital form via maternal transmission).' },
  { id: 'fc_m9', moduleId: 4, system: 'Muscle', tag: 'mcat::muscle::rmp', front: 'Which 3 hormones/stimuli drive extracellular K⁺ INTO skeletal muscle cells via Na⁺/K⁺-ATPase?', back: '1) Insulin (after high-carb meals), 2) β2-adrenergic catecholamines (after exercise/stress), and 3) Thyroid hormone (upregulates Na⁺/K⁺-ATPase & β-receptors).' },
  { id: 'fc_m10', moduleId: 4, system: 'Muscle', tag: 'mcat::muscle::block', front: 'What is "depolarization block" in thyrotoxic periodic paralysis (and succinylcholine)?', back: 'Sustained membrane depolarization traps voltage-gated Na⁺ channels in the inactivated state, making the sarcolemma electrically silent so no action potential or Ca²⁺ release can occur.' },
  { id: 'fc_m11', moduleId: 4, system: 'Muscle', tag: 'mcat::muscle::ecg', front: 'What are the classic ECG changes of severe hypokalemia, and which ion must be checked alongside K⁺?', back: 'Flattened T waves, ST depression, prominent U waves, prolonged QU interval (risk of torsades de pointes). Always check Mg²⁺ (hypomagnesemia makes hypokalemia refractory).' },
  { id: 'fc_m12', moduleId: 5, system: 'Muscle', tag: 'mcat::muscle::imnm', front: 'How do you distinguish toxic statin myopathy from anti-HMGCR immune-mediated necrotizing myopathy (IMNM)?', back: 'Toxic statin myopathy resolves after stopping the statin (mild-moderate CK). Anti-HMGCR IMNM has very high CK (>5,000), WORSENS after stopping the statin, has anti-HMGCR IgG, and requires immunosuppression/IVIG.' },
  { id: 'fc_m13', moduleId: 5, system: 'Muscle', tag: 'mcat::muscle::repair', front: 'How does skeletal muscle repair necrotic fibers, and what histology confirms regeneration?', back: 'Pax7⁺ satellite cells under the basal lamina proliferate, differentiate into myoblasts, and fuse to form regenerating myofibers characterized by CENTRAL nuclei and fetal myosin.' },
  { id: 'fc_m14', moduleId: 5, system: 'Muscle', tag: 'mcat::muscle::labs', front: 'Why are AST and ALT elevated in severe myositis, and which lab proves the liver is NOT injured?', back: 'Skeletal muscle contains high levels of AST and ALT (plus CK and aldolase). A NORMAL GGT (and normal bilirubin) proves the transaminases leaked from muscle rather than liver.' },
];
