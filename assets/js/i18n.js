/**
 * LOCKED UNIT & PINGADO STUDIOS — ENGINE DE INTERNACIONALIZAÇÃO (PT-BR <-> EN)
 * Gerencia o modal de seleção inicial de idioma, seletor permanente PT | EN,
 * persistência em localStorage, parâmetro ?lang= na URL e localização completa.
 */

(function () {
  const STORAGE_KEY = 'locked_unit_lang';
  const SUPPORTED_LANGS = ['pt', 'en'];

  // Metadados (title e meta description) em Inglês por página
  const PAGE_META_EN = {
    index: {
      title: 'Locked Unit — Pingado Studios | Official Portal & Design System',
      description: 'Official portal for Locked Unit: a first-person Escape Room Horror game developed by Pingado Studios at Senac Santo Amaro. Explore the Design System, Press Kit, and production docs.'
    },
    'locked-unit': {
      title: 'The Game — Locked Unit | Pingado Studios',
      description: 'Discover the story, mechanics, and two-stage Vertical Slice structure of Locked Unit: an Escape Room Horror game developed by Pingado Studios.'
    },
    'design-system': {
      title: 'Design System — Locked Unit | Pingado Studios',
      description: 'Official Design System for Locked Unit: copyable color tokens, typography, core loop verb & effect tables, HUD components, and accessibility guidelines.'
    },
    'press-kit': {
      title: 'Official Press Kit — Locked Unit | Pingado Studios',
      description: 'Official Press Kit for Locked Unit: ready-to-publish press releases, full technical fact sheet, brand guidelines, and high-resolution logo downloads.'
    },
    sobre: {
      title: 'About the Studio — Pingado Studios | Locked Unit',
      description: 'Learn the story of Pingado Studios, meet developers Larissa Kimie and Helen Alves, our academic advisors, and our past projects aligned with UN SDGs.'
    }
  };

  // Textos dinâmicos de interface (JS) em PT-BR e EN
  const UI_STRINGS = {
    pt: {
      copy: 'Copiar',
      copied: 'Copiado!',
      copyText: 'Copiar Texto',
      textCopied: 'Texto Copiado!',
      copiedPrefix: 'Copiado:',
      copiedDefault: 'Copiado para a área de transferência!',
      textCopiedToast: 'Texto copiado para a área de transferência!'
    },
    en: {
      copy: 'Copy',
      copied: 'Copied!',
      copyText: 'Copy Text',
      textCopied: 'Text Copied!',
      copiedPrefix: 'Copied:',
      copiedDefault: 'Copied to clipboard!',
      textCopiedToast: 'Text copied to clipboard!'
    }
  };

  // Dicionário completo de localização em Inglês (EN-US idiomático para games & UX)
  const EN_TRANSLATIONS = {
    // === NAVEGAÇÃO & RODAPÉ COMPARTILHADOS ===
    'nav.home': 'Home',
    'nav.game': 'The Game',
    'nav.ds': 'Design System',
    'nav.press': 'Press Kit',
    'nav.about': 'About',
    'nav.admin': '<span>⚙</span> Admin CMS',
    'nav.brandSub': 'Locked Unit Portal',
    'nav.openMenu': 'Open Menu',
    'footer.copy2025': 'Pingado Studios © 2025 — Locked Unit',
    'footer.copy2026': 'Pingado Studios © 2026 — Locked Unit',
    'footer.university': 'Centro Universitário Senac Santo Amaro • B.A. in Digital Games',
    'footer.advisingPress': 'Advising: Prof. Beatriz Blanco, Prof. Eliana Hdib & Prof. Letícia Dallegrave',
    'footer.advisingMain': 'Advising: Prof. Beatriz Blanco, Prof. Eliana Helena & Prof. Letícia Dallegrave',
    'ui.copy': 'Copy',
    'ui.copyText': 'Copy Text',
    'ui.tableScrollHint': '<span>←</span> Swipe to view all columns <span>→</span>',

    // === PÁGINA 1: INDEX.HTML (INÍCIO) ===
    'home.hero.badge': 'Pingado Studios Presents',
    'home.hero.title': 'FIRST-PERSON HORROR ESCAPE ROOM',
    'home.hero.tagline': "An escape room–obsessed maniac has kidnapped you! You have 30 minutes to crack the puzzles and escape! Oh—and watch out for Mr. Augustinho!",
    'home.hero.ctaGame': 'Explore the Game',
    'home.hero.ctaDS': 'Explore Design System',
    'home.hero.ctaPress': 'Official Press Kit',
    'home.intercom.badge': "Warehouse Transmission • Lucas's Voice",
    'home.intercom.quote': '"Maria! You\'re finally awake... Don\'t worry, you didn\'t black out—even if this place looks a lot like last night\'s party... You have 30 minutes to figure out the safe\'s combination and grab the key! And watch out for Augustinho—don\'t let him catch you... GOOD LUCK!"',
    'home.pillars.badge': 'Project Architecture',
    'home.pillars.title': 'Pillars of Locked Unit',
    'home.pillars.desc': 'Core design principles developed during the 4th Semester of the Digital Games program at Senac Santo Amaro.',
    'home.pillars.c1.badge': 'Psychological Immersion',
    'home.pillars.c1.title': 'Combat-Free Horror',
    'home.pillars.c1.desc': "Tension doesn't come from supernatural monsters, but from isolation, being hunted while solving puzzles under pressure, and the vulnerability of a college student trapped alone.",
    'home.pillars.c2.badge': 'Game Design',
    'home.pillars.c2.title': 'Complete Vertical Slice',
    'home.pillars.c2.desc': 'Two fully playable stages: Stage 1 (3D object inspection, party clues, and cracking the safe) and Stage 2 (a 7-stage Genius Totem puzzle with window-watching vigilance).',
    'home.pillars.c3.badge': 'UX & UI',
    'home.pillars.c3.title': 'DESIGN SYSTEM',
    'home.pillars.c3.desc': 'Standardized color tokens, industrial-shipping typography, and a complete mapping of all 15 core loop verbs alongside their visual and audio feedback.',
    'home.pillars.c4.badge': 'True Inclusion',
    'home.pillars.c4.title': 'Built-In Accessibility',
    'home.pillars.c4.desc': 'Adjustable FOV (60° to 110°), brightness calibration and control (50% to 250%), Comfort Camera Mode (anti–motion sickness), synchronized multimodal puzzle feedback, and manual sensitivity controls.',
    'home.explore.badge': 'Explore the Portal',
    'home.explore.title': 'Available Sections',
    'home.explore.c1.title': 'The Game & Stages',
    'home.explore.c1.desc': 'Discover the full story, character profiles (Maria, Lucas, Augustinho), the flow of both puzzles, and the setting inspired by a Brazilian college party.',
    'home.explore.c1.cta': 'View Game Details →',
    'home.explore.c2.title': 'Design System',
    'home.explore.c2.desc': 'Browse the interface guidelines: one-click copyable Genius color palette, typography hierarchy, and tactile feedback tables.',
    'home.explore.c2.cta': 'Open Design System →',
    'home.explore.c3.title': 'Official Press Kit',
    'home.explore.c3.desc': 'Ready-to-publish press releases, full technical fact sheet, age rating details, and downloadable graphic assets.',
    'home.explore.c3.cta': 'Access Press Kit →',
    'home.explore.c4.title': 'About Pingado Studios',
    'home.explore.c4.desc': "The studio's origin story, profiles of developers Larissa Kimie and Helen Alves, and our portfolio of UN SDG–focused projects.",
    'home.explore.c4.cta': 'Meet the Team →',
    'home.admin.badge': 'Content Management',
    'home.admin.title': 'Studio Admin Panel',
    'home.admin.desc': 'This portal includes a restricted area (/admin/) accessible exclusively to Pingado Studios moderators.',
    'home.admin.cta': 'Open CMS Editor ⚙',

    // === PÁGINA 2: LOCKED-UNIT.HTML (O JOGO) ===
    'game.hero.tagline': 'A first-person Escape Room Horror experience set in an industrial storage yard in Campinas, Brazil. No weapons, no inventories—just quick thinking under panic and a ticking clock.',
    'game.hero.quote': '"Maria... did you really think it was over? Augustinho has already started patrolling the container yard. He\'s not the talking type. If you want to make it back to your apartment in Barão Geraldo, you\'ll have to prove you\'re as smart as you always claimed in the university hallways."',
    'game.synopsis.badge': 'AUTHORIAL VISION',
    'game.synopsis.title': 'Narrative Synopsis',
    'game.synopsis.desc': 'Psychological horror born from familiar, everyday environments of college life.',
    'game.synopsis.p1': "Maria wakes up with a pounding headache. Her last memory is of a college party in Campinas—loud music and laughter with friends. Now, she's trapped inside an abandoned shipping container yard.",
    'game.synopsis.p2': "Through loudspeakers bolted across the facility, an unfamiliar voice echoes—a man who turned his silent obsession with Maria into a sadistic game of logic and escape. He scattered clues, codes, and remnants of last night's party around the yard, daring her to prove her intellect to earn her freedom.",
    'game.synopsis.p3': "To make the threat painfully real, he hired an enforcer: Augustinho, a night guard who patrols the yard. If he spots Maria outside a hiding spot, there is no negotiation—she's caught!",
    'game.specs.badge': 'Production Fact Sheet',
    'game.specs.title': 'Vertical Slice Specifications',
    'game.specs.li1': '<strong style="color: var(--color-primary-cyan);">Engine:</strong> Unity 6 (6000.4.0f1) Universal Render Pipeline (URP)',
    'game.specs.li2': '<strong style="color: var(--color-primary-cyan);">Perspective:</strong> First-Person with stabilized camera',
    'game.specs.li3': '<strong style="color: var(--color-primary-cyan);">Global Time Limit:</strong> 30 Minutes in real time',
    'game.specs.li4': '<strong style="color: var(--color-primary-cyan);">Delivered Scope:</strong> 2 complete, playable stages (Safe &amp; Genius)',
    'game.specs.li5': '<strong style="color: var(--color-primary-cyan);">No Combat:</strong> Stealth, line-of-sight awareness, and Gaze Freeze mechanic',
    'game.specs.li6': 'Accessibility: FOV Slider, Brightness Control, Anti–Motion Sickness, Sensitivity &amp; Full Subtitles',
    'game.chars.badge': 'Diegetic Relationships',
    'game.chars.title': 'Main Characters',
    'game.chars.maria.badge': 'Protagonist',
    'game.chars.maria.title': 'Maria (The Player)',
    'game.chars.maria.desc': 'A 21-year-old college student. Determined and sharp, yet physically vulnerable. She carries no weapons and possesses no special powers. Her survival relies entirely on environmental awareness, piecing together scattered clues, and staying calm as the clock runs down.',
    'game.chars.lucas.badge': 'The Architect',
    'game.chars.lucas.title': 'Lucas (The Voice on the Intercom)',
    'game.chars.lucas.desc': "The psychopath who orchestrated the abduction. Controlling and manipulative, he never shows himself in person, monitoring Maria through security cameras instead. He speaks over the yard's loudspeakers, shifting between cynical encouragement, mockery, and sarcastic hints as time runs out.",
    'game.chars.augusto.badge': 'THE PHYSICAL THREAT',
    'game.chars.augusto.title': 'AUGUSTINHO (THE GUARD)',
    'game.chars.augusto.desc': 'The henchman hired by Lucas to do his dirty work.',
    'game.stages.badge': 'Stage Structure',
    'game.stages.title': 'The Two-Stage Vertical Slice',
    'game.stages.desc': 'Two contrasting puzzle experiences: deductive investigation and rhythmic memory under constant surveillance.',
    'game.stage1.key': 'STAGE 01',
    'game.stage1.title': 'THE CONTAINER YARD & THE SAFE',
    'game.stage1.badge': '3D Investigative Puzzle',
    'game.stage1.desc': 'In Stage 1, Maria must leave the starting room and explore the storage container yard. Her goal is to crack the 7-digit combination of a heavy-duty safe. Using the 360° 3D Inspection system (E), the player examines items left behind by Lucas—drink bottles, disposable cups, flyers, beer cans, and more. Piecing the clues together in chronological order reveals the code, unlocking the key to Room 2.',
    'game.stage2.key': 'STAGE 02',
    'game.stage2.title': 'A SEQUENCE PUZZLE UNDER PRESSURE',
    'game.stage2.badge': 'Memory & Gaze Freeze',
    'game.stage2.p1': 'Maria is locked inside a birthday-themed room and must correctly repeat a sequence of 7 musical lights.',
    'game.stage2.p2': 'The tension twist: as the sequence plays out, Augustinho slowly stalks outside the large glass window. The player must split their attention—staring only at the buttons lets Augustinho reach the window and break in. To hold him back, Maria must use the Gaze Freeze mechanic (looking directly at Augustinho through the glass to temporarily halt his advance), juggling color-pattern memory and external surveillance at the same time.',
    'game.cta.title': 'Want to see how we built our interfaces and game rules?',
    'game.cta.btn': 'View Full Design System',

    // === PÁGINA 3: DESIGN-SYSTEM.HTML ===
    'ds.top.badge': 'Official Interface Engineering Document',
    'ds.top.title': 'Locked Unit <span class="">Design System</span>',
    'ds.top.desc': 'Comprehensive framework of visual, tactile, semantic, and accessibility standards.',
    'ds.side.title': 'System Index',
    'ds.side.s1': '01. Studio & Atmosphere',
    'ds.side.s2': '02. Color Tokens',
    'ds.side.s3': '03. Typography & Scale',
    'ds.side.s4': '04. Verbs & Effects',
    'ds.side.s5': '05. HUD Components',
    'ds.side.s6': '06. Accessibility',
    'ds.side.editorLabel': 'Visual Editor',
    'ds.side.editorLink': 'Edit Tokens in CMS ⚙',

    'ds.s1.badge': 'Section 01',
    'ds.s1.title': 'Studio & Atmosphere',
    'ds.s1.desc': "Pingado Studios' design principles and the visual identity of Locked Unit.",
    'ds.s1.p1': "Locked Unit's visual identity reflects the clash between an industrial logistics yard and the youthful warmth of a college party. Its interface design follows the paradigm of Diegetic Minimalism: graphic elements physically belong to the world or emulate real analog and digital instruments.",
    'ds.s1.c1.title': 'Diegesis & Non-Intrusion',
    'ds.s1.c1.desc': 'The HUD remains invisible most of the time. Menus, readouts, and prompts only appear when the player looks directly at an interactive object.',
    'ds.s1.c2.title': 'Clarity Under Panic',
    'ds.s1.c2.desc': "During Augustinho's chases or the final 5 minutes on the clock, vital information stays immediate and legible in peripheral vision.",
    'ds.s1.c3.title': 'TECHNOLOGICAL',
    'ds.s1.c3.desc': '7-segment LED readouts and richly saturated illuminated buttons.',
    'ds.s1.c4.title': 'Mandatory Multimodality',
    'ds.s1.c4.desc': 'No clue or threat relies solely on a single color or isolated sound. There is always shape, luminance, motion, and audio working together.',

    'ds.s2.badge': 'Section 02',
    'ds.s2.title': 'Color Tokens & Official Palette',
    'ds.s2.desc': 'Hexadecimal values verified in Unity code. Click the button on any card to copy its HEX code.',
    'ds.s2.sub1': 'Interface & Environment Palette',
    'ds.tok.1.name': 'Abyssal Black',
    'ds.tok.1.role': 'Immersive full-screen backdrop, peripheral vignette shadows, and modal overlays.',
    'ds.tok.2.name': 'Steel Plate Gray',
    'ds.tok.2.role': 'Dialogue surfaces, inventory/note boxes, and inactive button frames.',
    'ds.tok.3.name': 'Metallic Border',
    'ds.tok.3.role': 'Divider lines, container outlines, and UI container borders.',
    'ds.tok.4.name': 'Electric Cyan',
    'ds.tok.4.role': 'Resting stamina bar, focused selectors, and tactile interaction highlights.',
    'ds.tok.5.name': 'Industrial Yellow',
    'ds.tok.5.role': 'Global timer accents, chapter titles, and primary action buttons.',
    'ds.tok.6.name': 'Tension Red',
    'ds.tok.6.role': "Augustinho's chase vignette, depleted stamina alert, and final countdown beeps.",
    'ds.tok.7.name': 'Pingado Red',
    'ds.tok.7.role': 'Pingado Studios brand signature and official studio seals.',
    'ds.tok.8.name': 'Titanium White',
    'ds.tok.8.role': 'High-contrast copy, primary subtitles, and luminous HUD digits.',
    'ds.s2.sub2': 'Official Genius Totem Palette (Stage 2)',
    'ds.s2.sub2Desc': "The 5 standardized colors used across the script and Unity programming for the Security Room's rhythmic memory puzzle:",
    'ds.gen.1.key': 'BUTTON 1',
    'ds.gen.1.name': 'Electric Blue (Circle)',
    'ds.gen.1.role': 'Totem Button 0. Low-pitched tone (261.6 Hz — C4).',
    'ds.gen.2.key': 'BUTTON 2',
    'ds.gen.2.name': 'Vibrant Orange (Square)',
    'ds.gen.2.role': 'Totem Button 1. Low-mid tone (329.6 Hz — E4).',
    'ds.gen.3.key': 'BUTTON 3',
    'ds.gen.3.name': 'Deep Vibrant Purple',
    'ds.gen.3.role': 'Totem Button 2. Mid-range tone (392.0 Hz — G4).',
    'ds.gen.4.key': 'BUTTON 4',
    'ds.gen.4.name': 'Intense Yellow (Star)',
    'ds.gen.4.role': 'Totem Button 3. High-mid tone (523.2 Hz — C5).',
    'ds.gen.5.key': 'BUTTON 5',
    'ds.gen.5.name': 'Vibrant Magenta (Diamond)',
    'ds.gen.5.role': 'Totem Button 4. High-pitched tone (659.2 Hz — E5).',

    'ds.s3.badge': 'Section 03',
    'ds.s3.title': 'Typography & Scale',
    'ds.s3.desc': 'Semantic mapping of the type families used in the project and their roles in the player experience.',
    'ds.s3.th1': 'Font Family',
    'ds.s3.th2': 'Weight & Style',
    'ds.s3.th3': 'Base Size',
    'ds.s3.th4': 'Semantic Use',
    'ds.s3.th5': 'Sample',
    'ds.s3.r1.use': 'Official Locked Unit logo and high-impact title screens',
    'ds.s3.r2.use': 'Menu headers, primary buttons, and safe keypad display',
    'ds.s3.r2.sample': 'OPEN SAFE',
    'ds.s3.r3.use': 'Global 30-minute countdown timer on the HUD',
    'ds.s3.r4.use': "Lucas's radio subtitles, body copy, and general UI",
    'ds.s3.r4.sample': '"Look for the keys in the side container."',
    'ds.s3.r5.use': 'Keyboard prompts (<kbd class="badge-key">E</kbd>, <kbd class="badge-key">TAB</kbd>) and terminal panels',
    'ds.s3.r5.sample': '[E] INSPECT ITEM',

    'ds.s4.badge': 'Section 04',
    'ds.s4.title': 'Core Loop: Verbs & Effects Table',
    'ds.s4.desc': "Mapping of the player's 15 core interaction verbs, inputs, visual feedback (Juice), audio cues, and gameplay effects.",
    'ds.s4.th1': 'Verb / Action',
    'ds.s4.th2': 'Input',
    'ds.s4.th3': 'Visual Feedback & Juice',
    'ds.s4.th4': 'Audio Feedback',
    'ds.s4.th5': 'Gameplay Effect',

    'ds.s4.r1.v': 'Walk',
    'ds.s4.r1.vis': 'Subtle head-bob motion (toggleable in Comfort Mode)',
    'ds.s4.r1.aud': 'None',
    'ds.s4.r1.eff': 'Stealth movement without alerting Augustinho',

    'ds.s4.r2.v': 'Sprint',
    'ds.s4.r2.vis': 'Bilateral stamina bar lights up in cyan and contracts inward',
    'ds.s4.r2.aud': 'Heavy panting',
    'ds.s4.r2.eff': 'Increased movement speed at the cost of stamina',

    'ds.s4.r3.v': 'Look / Aim',
    'ds.s4.r3.vis': '4px center reticle reacts to object raycast hits',
    'ds.s4.r3.aud': 'Silent camera pan',
    'ds.s4.r3.eff': 'Angular inspection and 3D spatial orientation',

    'ds.s4.r4.v': 'Interact / Collect',
    'ds.s4.r4.vis': '2px QuickOutline highlights the item in white',
    'ds.s4.r4.aud': 'Metallic key clink or paper rustle',
    'ds.s4.r4.eff': 'Stores collected key or note',

    'ds.s4.r5.v': 'Inspect in 3D',
    'ds.s4.r5.in': '<kbd class="badge-key">E</kbd> on target item',
    'ds.s4.r5.vis': 'Background blur with object centered for 360° rotation',
    'ds.s4.r5.aud': 'None',
    'ds.s4.r5.eff': 'Lets player closely examine objects and engraved digits',

    'ds.s4.r6.v': 'Crack Safe',
    'ds.s4.r6.in': '<kbd class="badge-key">Clicks</kbd> or <kbd class="badge-key">Keyboard</kbd>',
    'ds.s4.r6.vis': 'Digits play a subtle animation and flash red on error',
    'ds.s4.r6.aud': 'Heavy mechanical keypad clicks',
    'ds.s4.r6.eff': 'Unlocks the safe with the 7-digit combination',

    'ds.s4.r7.v': 'Memorize / Press',
    'ds.s4.r7.in': '<kbd class="badge-key">Cursor</kbd> on Genius',
    'ds.s4.r7.vis': 'Button lights up at 100% chromatic emission',
    'ds.s4.r7.aud': 'Dedicated harmonic musical note per button',
    'ds.s4.r7.eff': 'Advances stages 1 through 7 of the Genius Totem',

    'ds.s4.r8.v': 'Watch Window (Gaze Freeze)',
    'ds.s4.r8.in': 'Look at Augustinho',
    'ds.s4.r8.vis': 'External flashlight beam stabilizes',
    'ds.s4.r8.aud': 'Music returns to normal',
    'ds.s4.r8.eff': "Freezes Augustinho's advance",

    'ds.s4.r9.v': 'Check Notes',
    'ds.s4.r9.vis': 'Opens notes panel',
    'ds.s4.r9.aud': 'None',
    'ds.s4.r9.eff': 'Displays all collected clues without pausing the tension',

    'ds.s4.r10.v': 'Proximity Alert',
    'ds.s4.r10.in': 'Enemy &lt; 8 meters',
    'ds.s4.r10.vis': 'Peripheral vignette pulses with heartbeat rhythm',
    'ds.s4.r10.aud': 'Accelerating heartbeat and heavy footsteps',
    'ds.s4.r10.eff': 'Signals imminent danger without requiring direct line of sight',

    'ds.s4.r11.v': 'Stamina Depleted',
    'ds.s4.r11.in': 'Bar at 0%',
    'ds.s4.r11.vis': 'Stamina bar pulses in deep red',
    'ds.s4.r11.aud': 'Maria gasps deeply; out of breath',
    'ds.s4.r11.eff': 'Temporarily locks sprinting for 3 seconds',

    'ds.s4.r12.v': 'Critical Time (&lt; 5 min)',
    'ds.s4.r12.in': 'Global clock',
    'ds.s4.r12.vis': 'Timer transitions from default to flashing red',
    'ds.s4.r12.aud': 'Clock ticking gains reverberation',
    'ds.s4.r12.eff': 'Peak psychological pressure for the final stretch',

    'ds.s4.r13.v': 'Totem Success',
    'ds.s4.r13.in': 'Correct sequence',
    'ds.s4.r13.vis': 'All 5 buttons flash green simultaneously',
    'ds.s4.r13.aud': 'Positive ascending musical chord',
    'ds.s4.r13.eff': 'Unlocks the next stage of the Genius puzzle',

    'ds.s4.r14.v': 'Totem Failure',
    'ds.s4.r14.in': 'Wrong button',
    'ds.s4.r14.vis': 'Panel shakes and casts an instant red flash',
    'ds.s4.r14.aud': 'Dissonant industrial error buzzer and popping balloon',
    'ds.s4.r14.eff': 'Resets the current stage sequence',

    'ds.s5.badge': 'Section 05',
    'ds.s5.title': 'UI & HUD Components',
    'ds.s5.desc': 'Layout standards for on-screen elements, focus states, and diegetic feedback.',
    'ds.s5.c1.title': 'Global Countdown Timer',
    'ds.s5.c1.desc': 'Anchored at top-center of the screen (top: 48px). Barlow Condensed Bold, 36px. White by default; shifts to Tension Red (#FF2A2A) with a rhythmic pulse when 5 minutes remain.',
    'ds.s5.c2.title': 'Reactive Reticle (Crosshair)',
    'ds.s5.c2.desc': '4px center dot at 70% opacity. When the raycast hits an object tagged <code style="color: var(--color-primary-cyan);" class="">Inspectable</code>, the reticle expands into a 14px circle and displays the <kbd class="badge-key">E</kbd> interaction key.',
    'ds.s5.c3.title': 'Intercom Dialogue Box',
    'ds.s5.c3.desc': 'Anchored at bottom-center with crisp white lettering. Inter Medium 22px typography.',
    'ds.s5.c3.quote': '"Oh my god, Maria! What\'s taking so long?"',
    'ds.s5.c4.title': 'Bilateral Stamina Bar',
    'ds.s5.c4.desc': 'Two symmetrical lines beneath the crosshair. Visible only while sprinting. Gradually recharges after 1.5 seconds of inactivity from sprinting.',

    'ds.s6.badge': 'Section 06',
    'ds.s6.title': 'Accessibility & Comfort Guidelines',
    'ds.s6.desc': 'In-engine solutions designed to ensure motor, visual, and cognitive comfort for diverse player profiles.',
    'ds.s6.p1': 'In alignment with the Game Accessibility Guidelines (GAG) and the principles taught in our Interface Design course, Pingado Studios implemented a dedicated <strong class="">Options &amp; Accessibility</strong> panel directly inside the pause menu and the first-launch setup flow:',
    'ds.s6.c1.badge': 'Visual / Exposure',
    'ds.s6.c1.title': 'Wide Brightness Control (50% to 250%)',
    'ds.s6.c1.desc': 'Calibrates the URP EV exposure curve (-1.25 to +2.75 EV). Essential for players with low dark-contrast sensitivity or playing on glossy displays in well-lit rooms.',
    'ds.s6.c2.badge': 'Physiological / Anti–Motion Sickness',
    'ds.s6.c2.title': 'Comfort Camera Mode',
    'ds.s6.c2.desc': 'Disables 100% of head bobbing and smooths abrupt first-person camera rotations, preventing nausea and discomfort for players with vertigo or motion sickness.',
    'ds.s6.c3.badge': 'Visual / Photosensitivity',
    'ds.s6.c3.title': 'Visual Effects Reduction',
    'ds.s6.c3.desc': 'Removes Film Grain, disables lens-edge chromatic aberration, and stabilizes intense jumpscare camera shake.',
    'ds.s6.c4.badge': 'Visual / Field of View',
    'ds.s6.c4.title': 'FOV Slider (60° to 110°)',
    'ds.s6.c4.desc': "Expands the camera's viewing angle, preventing the tunnel-vision effect that frequently causes dizziness in 3D games.",
    'ds.s6.c5.badge': 'Audio / Comprehension',
    'ds.s6.c5.title': 'High-Contrast Subtitles',
    'ds.s6.c5.desc': "All of Lucas's radio lines and critical environmental cues are paired with synchronized subtitles over a high-opacity dark backdrop.",
    'ds.s6.c6.badge': 'Cognitive / Multimodal',
    'ds.s6.c6.title': 'Dual-Coded Puzzles',
    'ds.s6.c6.desc': 'The Genius Totem simultaneously pairs saturated color, physical button placement, an embossed geometric symbol, and a distinct musical pitch—ensuring colorblind and deaf players can solve the challenge without barriers.',

    // === PÁGINA 4: PRESS-KIT.HTML ===
    'press.hero.badge': 'OFFICIAL PRESS KIT',
    'press.hero.title': 'PRESS <span class="">KIT</span>',
    'press.hero.tagline': 'Official information, technical fact sheet, ready-to-publish copy, and one-click visual assets for journalists, content creators, and academic reviewers.',
    'press.fact.badge': 'Official Production Data',
    'press.fact.title': 'Technical Fact Sheet',
    'press.fact.desc': 'Official registration specifications for Locked Unit and developer Pingado Studios.',
    'press.fact.k1': 'Game Title',
    'press.fact.v1': 'Locked Unit: Escape Room Horror',
    'press.fact.k2': 'Developer',
    'press.fact.v2': 'Pingado Studios',
    'press.fact.k3': 'Release Platform',
    'press.fact.v3': 'PC (Windows 10/11 — 64-bit)',
    'press.fact.k4': 'Game Engine',
    'press.fact.v4': 'Unity 6 (6000.4.0f1) Universal Render Pipeline (URP)',
    'press.fact.k5': 'Genre',
    'press.fact.v5': 'First-Person Escape Room Horror / Psychological Suspense',
    'press.fact.k6': 'Age Rating',
    'press.fact.v6': '16+ (Psychological violence, claustrophobic confinement, kidnapping themes, substance references, and tense informal language)',
    'press.fact.k7': 'Estimated Playtime',
    'press.fact.v7': 'Approx. 30 minutes (Vertical Slice with 2 complete stages)',
    'press.fact.k8': 'Language',
    'press.fact.v8': 'Brazilian Portuguese (Full radio voice acting, diegetic text, and subtitles)',
    'press.fact.k9': 'Press Contact',
    'press.fact.k10': 'Official Social Media',

    'press.copy.badge': 'Ready-to-Publish Releases',
    'press.copy.title': 'Synopses & Press Copy',
    'press.copy.desc': 'Click "Copy Text" to copy the formatted release directly to your clipboard.',
    'press.copy.s1.title': '1-Sentence Pitch (Ideal for Social Media)',
    'press.copy.s1.text': 'A first-person horror escape room where a college student must unravel the secrets of a shipping container yard before 30 minutes run out—while being stalked by an enforcer.',
    'press.copy.s2.title': 'Short Release (~50 Words — For Listings & Quick News)',
    'press.copy.s2.text': 'In Locked Unit, you wake up trapped inside an industrial storage yard after a college party. With no weapons to fight back, your only way out is to explore dark containers, inspect clues in 3D, and crack puzzles against a relentless 30-minute clock—while evading the guard, Augustinho.',
    'press.copy.s3.title': 'Full Synopsis (~150 Words — For Reviews & Articles)',
    'press.copy.s3.text': "Locked Unit is a tight, high-tension Escape Room Horror experience developed by Pingado Studios. Stepping into the shoes of Maria, the player awakens disoriented in a shipping container complex meticulously rigged by her abductor, Lucas—a college classmate dangerously obsessed with her. To escape alive, Maria must piece together remnants of last night's party left across the yard, examine 3D items in full 360 degrees, crack a digital safe, and survive a rhythmic memory-and-surveillance challenge against the guard, Augustinho. The project stands out for its Brazilian urban identity, tactile Game Juice mechanics, combat-free suspense atmosphere, and comprehensive built-in accessibility suite featuring anti–motion sickness modes, photosensitivity options, and brightness calibration.",
    'press.copy.s4.title': 'Official Developer Quote',
    'press.copy.s4.text': '"We wanted to prove you can build genuine horror without relying on cheap jumpscares or firearms. In Locked Unit, fear comes from Maria\'s vulnerability and the clock ticking relentlessly against you. Every clue from last night that you turn over in your hands tells part of this unsettling story." — Larissa Kimie and Helen Alves, developers at Pingado Studios.',

    'press.hi.badge': 'Competitive Differentiators',
    'press.hi.title': 'Key Highlights',
    'press.hi.desc': 'Unique characteristics of the project for press coverage and evaluations.',
    'press.hi.c1.title': 'Combat-Free Horror',
    'press.hi.c1.desc': "Survival relies 100% on logical deduction, stealth, and managing the patrolman's line of sight.",
    'press.hi.c2.title': 'Real-Time 30-Minute Pressure',
    'press.hi.c2.desc': 'The countdown timer runs continuously on the HUD, dynamically escalating soundtrack intensity and lighting behavior.',
    'press.hi.c3.title': 'São Paulo College Culture',
    'press.hi.c3.desc': 'Environments, slang, and diegetic props inspired by student housing and university nightlife in Campinas and São Paulo.',
    'press.hi.c4.title': 'Native Accessibility',
    'press.hi.c4.desc': 'Anti–motion sickness Comfort Camera Mode, film grain and chromatic aberration toggles, wide FOV slider, and EV brightness calibrator.',

    'press.gal.badge': 'Official Graphic Assets',
    'press.gal.title': 'Asset Gallery & Downloads',
    'press.gal.desc': 'Original files ready for editorial coverage and promotional posts.',
    'press.gal.c1.title': 'Pingado Studios Logo',
    'press.gal.c1.desc': 'Transparent PNG format • High Resolution',
    'press.gal.c1.btn': 'Download PNG File ↓',
    'press.gal.c2.title': 'Locked Unit Logo',
    'press.gal.c2.desc': 'Official title version • Rubik Dirt typography • PNG',
    'press.gal.c2.btn': 'Download PNG File ↓',
    'press.gal.c3.title': 'OFFICIAL MENU KEY ART',
    'press.gal.c3.desc': 'Main poster featuring Maria and the shipping container yard',
    'press.gal.c3.btn': 'Upload via Admin CMS',

    'press.brand.badge': 'Proper Identity Usage',
    'press.brand.title': 'Brand Guidelines',
    'press.brand.desc': 'Instructions to preserve the legibility and integrity of all logos.',
    'press.brand.c1.title': 'Clear Space',
    'press.brand.c1.desc': "Maintain a minimum margin equal to 50% of the coffee cup emblem's height around the logo in any application.",
    'press.brand.c2.title': 'Approved Backgrounds',
    'press.brand.c2.desc': 'Apply primarily on dark backgrounds (#0A0D12, #141922). On light backgrounds, use the monochrome black version.',
    'press.brand.c3.title': 'Restrictions',
    'press.brand.c3.desc': 'Do not distort letter proportions, alter official brand colors (#F01A12, #F0B604), or apply colored shadows that compromise the silhouette.',

    'press.soc.badge': 'Digital Presence • Community',
    'press.soc.title': 'Official Social Media',
    'press.soc.desc': 'Follow production updates, behind-the-scenes looks, teasers, and announcements from Pingado Studios across our official channels.',
    'press.soc.ig.desc': 'Behind-the-scenes content, quick teasers, team photos, and game updates.',
    'press.soc.ig.cta': 'Visit Instagram ↗',
    'press.soc.li.desc': 'Institutional networking, technical articles, cultural grants, and career updates.',
    'press.soc.li.cta': 'Connect on LinkedIn ↗',
    'press.soc.x.desc': 'Real-time announcements, quick devlogs, and conversations with the gaming community.',
    'press.soc.x.cta': 'Follow on X ↗',
    'press.soc.yt.desc': 'Official Locked Unit trailers, cinematic teasers, and developer diaries.',
    'press.soc.yt.cta': 'Subscribe to Channel ↗',

    'press.team.badge': 'Creation Credits',
    'press.team.title': 'Project Team',
    'press.team.desc': 'Direct contacts for the developers behind the project.',
    'press.team.l.role': 'Lead Game Designer • UI/UX Designer • Systems Programmer',
    'press.team.l.desc': 'Responsible for mechanical design, Design System architecture, accessibility implementation, and programming for Stages 1 and 2.',
    'press.team.h.role': 'Technical Artist • 3D Modeler • AI Programmer',
    'press.team.h.desc': "Responsible for 3D modeling and texturing of containers and props, yard lighting, and the guard Augustinho's patrol AI logic.",

    // === PÁGINA 5: SOBRE.HTML ===
    'about.hero.tagline': 'From neighborhood bakery coffee breaks to crafting atmospheric, creative, and accessible worlds of suspense.',
    'about.story.badge': 'Our Story',
    'about.story.title': 'Pingado',
    'about.story.desc': 'How Brazil\'s classic "pingado" coffee inspired an authorial vision for independent game development.',
    'about.story.p1': 'The name Pingado Studios was born out of games developed during our Digital Games technical course—a blend of distinctly Brazilian inspirations. The "pingado"—hot coffee with just the right splash of milk served in a classic Brazilian glass—is the ultimate symbol of everyday resilience and Brazilian daily life.',
    'about.story.p2': "Formed in the B.A. in Digital Games program at Centro Universitário Senac Santo Amaro, our team is built on a core principle: creating works that resonate with our reality. We believe the most unsettling horror doesn't come from distant gothic mansions, but from familiar environments turned hostile—the comfort of home, a college house party spiraling out of control, and interpersonal relationships crossing the line of consent.",
    'about.story.p3': 'Our mission is to develop digital and tabletop games with a steadfast commitment to accessibility for diverse audiences.',
    'about.story.values': 'Autonomy • Inclusion • Identity',
    'about.story.motto': '"A hot coffee to awaken the mind."',

    'about.devs.badge': 'Creative & Technical Team',
    'about.devs.title': 'The Developers',
    'about.devs.desc': 'The multidisciplinary team that designed and built Locked Unit.',
    'about.devs.l.badge': 'Game Design & Systems',
    'about.devs.l.role': 'Lead Game Designer • UI/UX Designer • Gameplay Programmer & Writer',
    'about.devs.l.desc': "Creator of Locked Unit's interactive systems. Responsible for mechanical design, game design, voice acting, 3D modeling, tech art, textures, Design System architecture, production, accessibility implementation, and programming for Stages 1 and 2.",
    'about.devs.l.contact': 'Contact: Larissa_kimie@hotmail.com',
    'about.devs.h.badge': 'Tech Art & AI',
    'about.devs.h.role': 'Technical Artist • 3D Environment & Prop Modeler • AI Programmer',
    'about.devs.h.desc': "Responsible for concept art, 3D modeling and texturing of props, UI/UX design, and implementing the artificial intelligence state machine for the guard, Augustinho.",
    'about.devs.h.contact': 'Contact: helenrayssaalves@gmail.com',

    'about.adv.badge': 'Mentorship & Evaluation',
    'about.adv.title': 'Faculty Advising',
    'about.adv.desc': 'The project was structured under the methodological guidance of faculty at Senac Santo Amaro.',
    'about.adv.b.badge': 'Interface Design',
    'about.adv.b.name': 'Prof. Beatriz Blanco',
    'about.adv.b.desc': "Specialist in Game UX/UI and Game Culture. Guided Locked Unit's Design System framework, advising on the tone-of-voice matrix, design tokens, verb-and-effect tables (Game Juice), and best practices in accessibility and visual legibility.",
    'about.adv.e.badge': 'Game Production',
    'about.adv.e.name': 'PROF. ELIANA HELENA DIB',
    'about.adv.e.desc': 'Project Coordinator. Oversaw Vertical Slice scope planning, delivery feasibility for the 2 playable stages, and pedagogical alignment with the 5th-semester competencies of the Digital Games program.',
    'about.adv.l.badge': 'Games Market & Strategy',
    'about.adv.l.name': 'Prof. Letícia Dallegrave',
    'about.adv.l.desc': 'Professor, researcher (M.A. in Social Communication, PUCRS), and strategist in the games industry (indie and AAA). Advised on positioning, communication, digital culture, and outreach strategy for Locked Unit and Pingado Studios.',
    'about.adv.l.link': 'View LinkedIn Profile ↗',

    'about.sdg.badge': 'Social Commitment & Track Record',
    'about.sdg.title': 'Journey & Previous Projects (UN SDGs)',
    'about.sdg.desc': "Our team's commitment to the United Nations Sustainable Development Goals throughout our undergraduate journey.",
    'about.sdg.c1.badge': 'SDG 11.4 • Cultural Heritage',
    'about.sdg.c1.title': 'Guardiões da Floresta (Guardians of the Forest)',
    'about.sdg.c1.sub': 'Inclusive Analog Board Game',
    'about.sdg.c1.desc': "Designed to honor the knowledge and cultural preservation of Brazil's Indigenous peoples. Stood out for its tactile wooden components, embossed textured cards, and a rulebook fully transcribed in Braille so visually impaired players can participate fully.",
    'about.sdg.c2.badge': 'SDG 5.2 • Gender Equality',
    'about.sdg.c2.title': 'Gritos de um Passado Silenciado (Cries of a Silenced Past)',
    'about.sdg.c2.sub': 'INVESTIGATIVE VISUAL NOVEL',
    'about.sdg.c2.desc': 'A work centered on critical reflection around femicide, gender-based violence, and human trafficking. The story exposed the tensions and psychological manipulation suffered by confined women, sparking debate on public safety and psychological support for survivors.',
    'about.sdg.c3.badge': 'SDGs 4 & 10 • Inclusion & Education',
    'about.sdg.c3.title': 'Locked Unit',
    'about.sdg.c3.sub': '3D Escape Room Horror (PC)',
    'about.sdg.c3.desc': 'A milestone of technical maturity in our 4th semester: high-density psychological horror with no combat or cheap scares, featuring pioneering built-in anti–motion sickness options and multimodal puzzles accessible to colorblind and deaf players.'
  };

  // Cache interno do conteúdo original PT-BR (preserva edições futuras do CMS!)
  const ptCache = new WeakMap();
  let originalPageTitle = '';
  let originalMetaDesc = '';
  let currentLang = 'pt';

  function isInsideBuilderIframe() {
    try {
      return window.self !== window.top;
    } catch (e) {
      return true;
    }
  }

  function getPageId() {
    const bodyId = document.body && document.body.getAttribute('data-page-id');
    if (bodyId) return bodyId;
    const path = window.location.pathname.toLowerCase();
    if (path.includes('locked-unit')) return 'locked-unit';
    if (path.includes('design-system')) return 'design-system';
    if (path.includes('press-kit')) return 'press-kit';
    if (path.includes('sobre')) return 'sobre';
    return 'index';
  }

  function getUrlLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const lang = (params.get('lang') || '').toLowerCase();
      if (lang === 'en' || lang === 'en-us') return 'en';
      if (lang === 'pt' || lang === 'pt-br') return 'pt';
    } catch (e) {}
    return null;
  }

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (e) {}
    return null;
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function cacheOriginalPortuguese() {
    originalPageTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) originalMetaDesc = metaDesc.getAttribute('content') || '';

    document.querySelectorAll('[data-i18n], [data-i18n-html], [data-i18n-aria]').forEach((el) => {
      if (!ptCache.has(el)) {
        ptCache.set(el, {
          text: el.textContent,
          html: el.innerHTML,
          aria: el.getAttribute('aria-label')
        });
      }
    });
  }

  function applyLanguage(lang, persist = true) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = 'pt';
    currentLang = lang;
    if (persist) saveLang(lang);

    document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'pt-BR');

    // Atualiza <title> e <meta description>
    const pageId = getPageId();
    const metaDesc = document.querySelector('meta[name="description"]');
    if (lang === 'en' && PAGE_META_EN[pageId]) {
      document.title = PAGE_META_EN[pageId].title;
      if (metaDesc) metaDesc.setAttribute('content', PAGE_META_EN[pageId].description);
    } else {
      if (originalPageTitle) document.title = originalPageTitle;
      if (metaDesc && originalMetaDesc) metaDesc.setAttribute('content', originalMetaDesc);
    }

    // Traduz elementos com texto puro [data-i18n]
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const cached = ptCache.get(el);
      if (lang === 'en') {
        if (Object.prototype.hasOwnProperty.call(EN_TRANSLATIONS, key)) {
          el.textContent = EN_TRANSLATIONS[key];
        }
      } else if (cached) {
        el.textContent = cached.text;
      }
    });

    // Traduz elementos com markup interno [data-i18n-html]
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const cached = ptCache.get(el);
      if (lang === 'en') {
        if (Object.prototype.hasOwnProperty.call(EN_TRANSLATIONS, key)) {
          el.innerHTML = EN_TRANSLATIONS[key];
        }
      } else if (cached) {
        el.innerHTML = cached.html;
      }
    });

    // Traduz atributos aria-label [data-i18n-aria]
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const cached = ptCache.get(el);
      if (lang === 'en') {
        if (Object.prototype.hasOwnProperty.call(EN_TRANSLATIONS, key)) {
          el.setAttribute('aria-label', EN_TRANSLATIONS[key]);
        }
      } else if (cached && cached.aria !== null) {
        el.setAttribute('aria-label', cached.aria);
      }
    });

    // Atualiza estado visual dos botões PT | EN
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-set-lang') === lang;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    // Dispara evento global caso outros scripts precisem reagir
    window.dispatchEvent(new CustomEvent('lockedunit:langchange', { detail: { lang } }));
  }

  function bindLanguageSwitchers() {
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const lang = btn.getAttribute('data-set-lang');
        applyLanguage(lang, true);
      });
    });
  }

  function showLanguageGateModal() {
    if (document.getElementById('lang-gate-overlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'lang-gate-overlay';
    overlay.className = 'lang-gate-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'lang-gate-title');

    overlay.innerHTML = `
      <div class="lang-gate-card">
        <div class="lang-gate-logos">
          <img src="assets/img/logo-pingado.png" alt="Pingado Studios" class="lang-gate-studio-logo">
          <img src="assets/img/logo-locked-unit.png" alt="Locked Unit" class="lang-gate-game-logo">
        </div>

        <div class="voice-badge voice-estudio" style="margin-bottom: 12px;">PT-BR • EN-US</div>
        <h2 id="lang-gate-title" class="lang-gate-title">Escolha seu idioma <span>/</span> Choose your language</h2>
        <p class="lang-gate-subtitle">
          Selecione como deseja explorar o portal oficial de Locked Unit.<br>
          <span>Select your preferred language to explore the official Locked Unit portal.</span>
        </p>

        <div class="lang-gate-actions">
          <button type="button" class="lang-choice-btn" data-gate-lang="pt">
            <span class="lang-choice-code">PT-BR</span>
            <span class="lang-choice-name">Português (Brasil)</span>
            <span class="lang-choice-meta">Versão Original</span>
          </button>

          <button type="button" class="lang-choice-btn lang-choice-en" data-gate-lang="en">
            <span class="lang-choice-code">EN</span>
            <span class="lang-choice-name">English</span>
            <span class="lang-choice-meta">International Edition</span>
          </button>
        </div>

        <p class="lang-gate-footnote">
          Você pode alternar o idioma a qualquer momento no menu superior • You can switch languages anytime in the top menu
        </p>
      </div>
    `;

    document.body.appendChild(overlay);
    document.body.classList.add('lang-gate-open');

    // Foco acessível no primeiro botão
    const firstBtn = overlay.querySelector('[data-gate-lang="pt"]');
    if (firstBtn) setTimeout(() => firstBtn.focus(), 60);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeGate('pt');
      }
    };

    function closeGate(selectedLang) {
      document.removeEventListener('keydown', onKeyDown);
      applyLanguage(selectedLang, true);
      overlay.classList.add('closing');
      document.body.classList.remove('lang-gate-open');
      setTimeout(() => {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 280);
    }

    overlay.querySelectorAll('[data-gate-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeGate(btn.getAttribute('data-gate-lang'));
      });
    });

    document.addEventListener('keydown', onKeyDown);
  }

  // API pública para outros scripts (como app.js)
  window.LockedUnitI18n = {
    getLang: () => currentLang,
    setLang: (lang) => applyLanguage(lang, true),
    ui: (key) => {
      const pack = UI_STRINGS[currentLang] || UI_STRINGS.pt;
      return pack[key] || UI_STRINGS.pt[key] || key;
    },
    openSelector: showLanguageGateModal,
    // Exposto para testes automatizados
    _enKeys: EN_TRANSLATIONS
  };

  document.addEventListener('DOMContentLoaded', () => {
    cacheOriginalPortuguese();
    bindLanguageSwitchers();

    // Proteção para o Editor Visual (/admin/): não abre modal nem altera o DOM PT-BR
    if (isInsideBuilderIframe()) {
      currentLang = 'pt';
      return;
    }

    const urlLang = getUrlLang();
    if (urlLang) {
      applyLanguage(urlLang, true);
      return;
    }

    const savedLang = getSavedLang();
    if (savedLang) {
      applyLanguage(savedLang, false);
    } else {
      // Primeira visita: mostra o modal para a pessoa escolher PT-BR ou EN
      showLanguageGateModal();
    }
  });
})();
