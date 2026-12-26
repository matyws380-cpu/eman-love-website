export const START_DATE = new Date(2026, 2, 24, 0, 0, 0); // 24 مارس 2026
export const PASSCODE = '24032026';

const BASE_URL = import.meta.env.BASE_URL;

export const AUDIO_SRC = `${BASE_URL}assets/aistudio/M_cbe797da.mp3`;

export const REAL_MEDIA = {
  emanBacklit: `${BASE_URL}assets/aistudio/2_8d8588f2.jpg`,
  coupleTogether: `${BASE_URL}assets/aistudio/9_c274b5fa.jpg`,
  heartHands: `${BASE_URL}assets/aistudio/10_87a6fcd5.jpg`,
  emanRedFlower: `${BASE_URL}assets/aistudio/1_a3865955.jpg`,
  emanDenimSmile: `${BASE_URL}assets/aistudio/3_ae8b5e83.jpg`,
  emanPinkBows: `${BASE_URL}assets/aistudio/7_8662ec4a.jpg`,
} as const;

export const ART_ASSETS = {
  heroMoonlit: `${BASE_URL}src/assets/images/hero_moonlit_couple_1798233085340.jpg`,
  chibiEmbrace: `${BASE_URL}src/assets/images/chibi_embrace_scene_1798233084449.jpg`,
  roseBridge: `${BASE_URL}src/assets/images/rose_castle_bridge_1798233086132.jpg`,
  chibiLetter: `${BASE_URL}src/assets/images/chibi_letter_scene_1798233087445.jpg`,
  chibiGift: `${BASE_URL}src/assets/images/chibi_gift_scene_1798233087265.jpg`,
  skyLanterns: `${BASE_URL}src/assets/images/enchanted_sky_lanterns_1798233088366.jpg`,
  galleryPier: `${BASE_URL}src/assets/images/gallery_starlit_pier_1798234657781.jpg`,
  galleryArch: `${BASE_URL}src/assets/images/gallery_rose_arch_1798234658585.jpg`,
  galleryCherry: `${BASE_URL}src/assets/images/gallery_cherry_twilight_1798234659952.jpg`,
  galleryTea: `${BASE_URL}src/assets/images/gallery_candle_tea_1798234659860.jpg`,
  galleryPiano: `${BASE_URL}src/assets/images/gallery_music_piano_1798236596144.jpg`,
  gallerySwing: `${BASE_URL}src/assets/images/gallery_starlight_swing_1798236596241.jpg`,
} as const;

export interface PhotoMemory {
  id: number;
  src: string;
  fallbackSrc: string;
  filename: string;
  caption: string;
  whisper: string;
  objectPosition: 'top' | 'center' | 'upper';
  featured?: boolean;
}

export const PHOTO_MEMORIES: PhotoMemory[] = [
  {
    id: 1,
    src: `${BASE_URL}assets/aistudio/9_c274b5fa.jpg`,
    fallbackSrc: ART_ASSETS.heroMoonlit,
    filename: '9.jpg',
    caption: 'أحلى صورة في الدنيا — إحنا سوا',
    whisper: 'لما الدنيا كلها تهدى ويفضل بس وجودنا جنب بعض.',
    objectPosition: 'center',
    featured: true,
  },
  {
    id: 2,
    src: `${BASE_URL}assets/aistudio/2_8d8588f2.jpg`,
    fallbackSrc: ART_ASSETS.galleryPier,
    filename: '2.jpg',
    caption: 'نور القمر في صورتك',
    whisper: 'الضوء اللي حواليكي مفيش أجمل منه غير ضحكتك.',
    objectPosition: 'upper',
  },
  {
    id: 3,
    src: `${BASE_URL}assets/aistudio/10_87a6fcd5.jpg`,
    fallbackSrc: ART_ASSETS.roseBridge,
    filename: '10.jpg',
    caption: 'إيدينا في قلب واحد للأبد',
    whisper: 'وعد صامت بين قلبين ما يفرقهمش أي شيء.',
    objectPosition: 'center',
    featured: true,
  },
  {
    id: 4,
    src: `${BASE_URL}assets/aistudio/1_a3865955.jpg`,
    fallbackSrc: ART_ASSETS.galleryCherry,
    filename: '1.jpg',
    caption: 'وردتي اللي بتنور أي مكان',
    whisper: 'كل تفصيلة صغيرة فيكي بتخلي اليوم أجمل.',
    objectPosition: 'upper',
  },
  {
    id: 5,
    src: `${BASE_URL}assets/aistudio/3_ae8b5e83.jpg`,
    fallbackSrc: ART_ASSETS.galleryArch,
    filename: '3.jpg',
    caption: 'الهدوء اللي قلبي بيرتاح فيه',
    whisper: 'نظرة واحدة منك كفاية تطمن الدنيا كلها جوايا.',
    objectPosition: 'upper',
  },
  {
    id: 6,
    src: `${BASE_URL}assets/aistudio/7_8662ec4a.jpg`,
    fallbackSrc: ART_ASSETS.galleryTea,
    filename: '7.jpg',
    caption: 'يا أحلى فيونكة وأحن قلب',
    whisper: 'براءة وجمال ما يتوصفوش بأي كلام.',
    objectPosition: 'upper',
  },
  {
    id: 7,
    src: `${BASE_URL}assets/aistudio/6_cccb3186.jpg`,
    fallbackSrc: ART_ASSETS.skyLanterns,
    filename: '6.jpg',
    caption: 'شياكة دعسوقتي وروقانها',
    whisper: 'قمر بجد في كل طلة وكل لحظة.',
    objectPosition: 'upper',
  },
  {
    id: 8,
    src: `${BASE_URL}assets/aistudio/8_05b1120c.jpg`,
    fallbackSrc: ART_ASSETS.chibiEmbrace,
    filename: '8.jpg',
    caption: 'أرق ابتسامة في حياتي',
    whisper: 'أول ما تبتسمي كل التعب بيختفي في ثانية.',
    objectPosition: 'upper',
  },
  {
    id: 9,
    src: `${BASE_URL}assets/aistudio/5_8506ffd4.jpg`,
    fallbackSrc: ART_ASSETS.galleryPiano,
    filename: '5.jpg',
    caption: 'جمالك في كل تفصيلة هادية',
    whisper: 'الوردة لايقة عليكي كإنها مرسومة ليكي.',
    objectPosition: 'upper',
  },
  {
    id: 10,
    src: `${BASE_URL}assets/aistudio/4_f2b63a25.jpg`,
    fallbackSrc: ART_ASSETS.gallerySwing,
    filename: '4.jpg',
    caption: 'ذكرى ما بتقدمش في قلبي',
    whisper: 'كل لحظة عشناها بتفضل محفوظة جوا روحي.',
    objectPosition: 'upper',
  },
];

export interface StoryMilestone {
  id: number;
  tag: string;
  title: string;
  description: string;
  image: string;
  objectPosition?: 'top' | 'center' | 'upper';
}

export const STORY_MILESTONES: StoryMilestone[] = [
  {
    id: 1,
    tag: '24 / 03 / 2026',
    title: 'أول صفحة في الحكاية',
    description: 'اليوم اللي بدأت فيه رحلتنا سوا، وتحوّلت التفاصيل العادية لحكاية ليها معنى تاني.',
    image: REAL_MEDIA.emanBacklit,
    objectPosition: 'upper',
  },
  {
    id: 2,
    tag: 'محطة تانية',
    title: 'أول لحظة راحة حقيقية',
    description: 'لما بقيت أستنى كلامك وضحكتك في يومي زي ما بستنى أحلى وقت في اليوم.',
    image: REAL_MEDIA.emanDenimSmile,
    objectPosition: 'upper',
  },
  {
    id: 3,
    tag: 'محطة تالتة',
    title: 'لما اتجمعنا في صورة واحدة',
    description: 'أغلى ذكرى لما ضحكتنا اتجمعت سوا وبقينا عالم كامل خاص بينا لوحدنا.',
    image: REAL_MEDIA.coupleTogether,
    objectPosition: 'center',
  },
  {
    id: 4,
    tag: 'والجاي أحلى',
    title: 'إيدينا في قلب واحد دايمًا',
    description: 'دي مش مجرد ذكرى... دي بداية طريق طويل مليان حب وضحك وذكريات جاية بإذن الله.',
    image: REAL_MEDIA.heartHands,
    objectPosition: 'center',
  },
];

export interface ReasonCard {
  id: number;
  title: string;
  message: string;
  motif: 'smile' | 'voice' | 'sparkle' | 'heart' | 'photo' | 'star' | 'rose' | 'ladybug';
}

export const REASONS_CARDS: ReasonCard[] = [
  {
    id: 1,
    title: 'ضحكتك',
    message: 'أكتر حاجة قادرة تغيّر مودي في ثانية، وتخلّي أي يوم تقيل يعدّي بابتسامة.',
    motif: 'smile',
  },
  {
    id: 2,
    title: 'طريقتك',
    message: 'أسلوبك الهادئ والعفوي في الكلام بيدّي لكل لحظة دفء مختلف ما يتقارنش بأي حاجة تانية.',
    motif: 'voice',
  },
  {
    id: 3,
    title: 'تفاصيلك الصغيرة',
    message: 'الحاجات البسيطة اللي بتعمليها من غير ما تاخدي بالك هي بالظبط اللي بتخلّي وجودك غالي أوي.',
    motif: 'sparkle',
  },
  {
    id: 4,
    title: 'وجودك',
    message: 'مجرد إنك موجودة في يومي بيخلّي كل حاجة أهدى، وأجمل، وليها طعم تاني.',
    motif: 'heart',
  },
  {
    id: 5,
    title: 'ذكرياتنا',
    message: 'كل ذكرى لينا سوا، مهما كانت بسيطة، بقت محفورة في بالي ومستعد أعيدها ألف مرة.',
    motif: 'photo',
  },
  {
    id: 6,
    title: 'طموحك',
    message: 'طريقة سعيك لأحلامك وإصرارك على إنك تكوني أحسن نسخة من نفسك بتلهمني وبتخليني فخور بيكي.',
    motif: 'star',
  },
  {
    id: 7,
    title: 'شخصيتك',
    message: 'طيبة قلبك مع قوتك ووضوحك مزيج نادر، وده اللي بيخلّي احترامي ليكي بيكبر كل يوم.',
    motif: 'rose',
  },
  {
    id: 8,
    title: 'كونك إيمان',
    message: 'مش محتاج أسباب كتير؛ كفاية إنك إنتي... إيمان، دعسوقتي، بنفس روحك وجمالك.',
    motif: 'ladybug',
  },
];

export interface LoveLetterDoc {
  id: string;
  tabLabel: string;
  title: string;
  dateLabel: string;
  paragraphs: string[];
  signature: string;
}

export const LOVE_LETTERS: LoveLetterDoc[] = [
  {
    id: 'letter-1',
    tabLabel: 'الرسالة الأولى',
    title: 'تعرفي إنك أغلى حاجة في حياتي؟',
    dateLabel: 'منذ 24 / 03 / 2026',
    paragraphs: [
      'حبيبتي إيمان... دعسوقتي،',
      'تعرفي إنك أغلى حاجة في حياتي؟ طب تعرفي أنا بحبك إزاي؟ على فكرة إنتِ أطيب حد أنا شوفته في حياتي، إنتِ كل حاجة ليا، أنا لو لفيت الدنيا كلها مش هلاقي حد زيك أصلاً، ربنا يخليكي ليا وميحرمنيش منك أبدًا يا رب.',
      'أيوة أنا بحبك يا أحلى قلب، ربنا يخليكي ليا يا حبيبتي يا دعسوقتي، يا أحن وأطيب إنسانة شوفتها في حياتي، وأنا آسف بجد على أي حاجة عملتها زعلتك وبتمنى إنك تنسي أي زعل مني، والله إنتِ الوحيدة اللي بتفرحني على طول.',
      'عارفة وبفرح جدًا لما بتكوني مبسوطة، ربنا يحقق حلمك يا رب عشان يحقق حلمي أنا كمان، عارفة إنتِ النعمة اللي بدعي ربنا ليل ونهار إنها متروحش مني.',
      'عاوزك تعرفي بس إن يومي مش بيكمل غير بكلامنا وهزارنا مع بعض، بعشق هزارك وغيرتك، مكمل معاكي عشان عارف إنك هتكوني معايا في الوحشة قبل الحلوة، وأنا هكون جنبك ومش هسيبك أبدًا، وجودك في حياتي مطمني، ومش هسمح لأي حاجة تزعلك أبدًا.',
      'إنتِ أحلى حاجة حصلت في حياتي، وربي يقدرني وأخليكي فرحانة على طول. أنا مهما هكتب في الرسالة مش هوفيكي حقك ومش هيعبر عن كل حبي، لا يمكن يعبر عن جزء صغير جدًا من الموجود جوايا ليكي... بحبك يا قلبي يا إيمان.',
    ],
    signature: 'من يوسف إلى دعسوقتي ♡',
  },
  {
    id: 'letter-2',
    tabLabel: 'الرسالة التانية',
    title: 'إنتِ حياتي كلها',
    dateLabel: 'ذكرى بداية حكايتنا · 24 / 03 / 2026',
    paragraphs: [
      'إنتِ مش مجرد بنت في حياتي، ده إنتِ حياتي كلها، وأنا من أول يوم عرفتك فيه يوم 24/03/2026 وأنا حاسس إني لقيت الجزء اللي ناقص مني اللي طول عمري بدور عليه.',
      'إنتِ دخلتي حياتي غيرتي كل حاجة جوايا، خليتيني أحب التفاصيل الصغيرة وأضحك من قلبي لمجرد ما أفتكر إنك جنبي، كل لحظة معاكي بالنسبالي عمر كامل مليان سعادة.',
      'أنا عارف إن الدنيا مش على طول سهلة وبيبقى فيه مشاكل، بس بنتعاتب على طول والزعل مش بيبات بينا عشان مفيش حاجة تستاهل إني أخسرك يا نور عيني، لأن إنتِ أغلى حاجة في حياتي وأجمل من أي كلام ممكن يتقال.',
      'والله أنا بحبك بطريقة يمكن لو قعدت عمر فوق عمري مش هعرف أوصفها، بس كل اللي أقدر أقولهولك إنك سبب راحتي وسبب ابتسامتي وإنك أغلى حلم اتحقق في حياتي يا إيمان.',
      'إنتِ عارفة إن وجودك في حياتي هو أجمل حاجة حصلتلي، من يومها حياتي بقت هادية وبقول أكيد ربنا بعتك ليا عشان تطمني، وإنتِ الراحة اللي بدور عليها طول عمري وحنيتك عليا بتنسيني التعب.',
      'كل ما تبعدي بحس إني ناقصني روحي، وكل ما بتضحكي بحس إن الدنيا ضحكتلي... بحبك في كل حال: في فرحك، وزعلك، وصمتك، وكلامك يا دعسوقتي.',
    ],
    signature: 'دايمًا معاكي، يوسف ♡',
  },
  {
    id: 'letter-3',
    tabLabel: 'الرسالة التالتة',
    title: 'الحلم اللي اتمنيته من سنين',
    dateLabel: 'لكل تفاصيلك الحلوة',
    paragraphs: [
      'عايز أقولك إنك مش مجرد بنت بحبها، إنتِ الحياة اللي اتمنيتها من سنين، إنتِ الحلم اللي صحيت عليه ولقيته قدامي، إنتِ الأمان اللي قلبي ارتاح فيه والدفا اللي حس بيه، إنتِ أجمل من كل الكلام اللي بيتقال وأحن من كل حضن اتخيلته.',
      'إنتِ مش بس حبيبتي، إنتِ دنيتي وأخت روحي وملاكي اللي ربنا بعتهولي. من أول ما عرفتك وأنا مش زي زمان، كل حاجة بقت ليها طعم تاني، الضحكة بقت من القلب والدنيا بقت فيها أمل. بقيت بصحى وأنا مبسوط عشان إنتِ في حياتي.',
      'بقيت بدعي من قلبي إنك تفضلي معايا العمر كله. إنتِ اللي غيرتيني للأحسن، إنتِ اللي خليتيني أعرف يعني إيه حب حقيقي، إنتِ النور اللي دخل قلبي ومفارقنيش. لما بشوفك بضحك من غير ما أحس، لما بسمع صوتك بتهدى كل حاجة جوايا، لما تبعتيلي رسالة قلبي بيرقص، ولما بتقوليلي وحشتني بحس إني أسعد إنسان.',
      'أنا بحب كل تفاصيلك: بحب صوتك، ضحكتك، عصبيتك، طريقتك وإنتِ بتزعلي وبتصالحيني بعدها زي الأطفال، بحب خالص لما بتغيري عليا، وبحب طيبة قلبك وعيونك وخوفك عليا واهتمامك بيا.',
      'إنتِ سبب ضحكتي، سندي في الوجع وكتفي وقت التعب، إنتِ قلبي اللي بيدق عشانك كل ثانية، هدية ربنا ليا اللي كل يوم بشكره عليها. لو الدنيا كلها اتغيرت هتفضلي ثابتة جوا قلبي يا إيمان.',
      'لو عشت ألف سنة مش هيكفيني، إنتِ أجمل من كل الوصف وأجمل من كل الكلمات. بحبك وهفضل أحميكي وأدعي ربنا يجمعني بيكي على طول... بحبك يا نور عيني يا دعسوقتي.',
    ],
    signature: 'بحبك يا نور عيني، يوسف ♡',
  },
  {
    id: 'letter-4',
    tabLabel: 'الرسالة الرابعة',
    title: 'وعد العمر لدعسوقتي',
    dateLabel: 'إلى الأبد · 24 / 03 / 2026',
    paragraphs: [
      'أجمل وأحلى رسالة لأجمل بنت في الدنيا، يا أحلى عوض ربنا ليا يوم ما عرفتك في 24/03/2026 والدنيا بقت ليها طعم تاني. إنتِ مش بس حبيبتي، إنتِ بنتي وسندي، أنا بحبك وهفضل أحبك وهفضل أقولها لحد آخر نفس في حياتي.',
      'إنتِ روحي وقلبي ونور عيني، كل يوم وأنا معاكي بحس إني أكتر إنسان محظوظ في الدنيا. بحبك مش بس عشان جمالك ولا عشان ضحكتك، بحبك لأنك سبب فرحتي وأماني وسعادتي، من أول ما شوفتك وأنا حاسس إن قلبي اختارك تكوني نصي التاني اللي محتاجه.',
      'بحس إن كل حاجة حواليا بقت أجمل، كل ضحكة منك بتخليني أنسى كل هم، كل كلمة منك بتملا قلبي براحة. أنا بصونك وبحس إني شايف مستقبلي كله معاكي: شايف بيتنا، شايف ضحكتنا مع بعض، شايف أحلامنا واحدة بنحققها سوا.',
      'إنتِ حلمي اللي اتحقق، وأنا بغير عليكي يمكن من الهوا نفسه، وده كله نابع من حبي ليكي وخوفي عليكي. نفسي أصحى كل يوم وأشوفك جنبي، نفسي أبقى سبب ابتسامتك، ونفسي أكون حضنك اللي يطمنك في أي وقت.',
      'أوعدك إني هفضل جنبك، هفضل سندك، هفضل اللي بيفرحك ويطبطب عليكي في كل لحظة، وهفضل اللي يخليكي تحسي إن الدنيا كلها ليكي، وإنك أسعد إنسانة على وجه الأرض يا إيمان.',
    ],
    signature: 'إلى الأبد، يوسف ♡ إيمان',
  },
];

export const LETTER_PARAGRAPHS: string[] = LOVE_LETTERS[0].paragraphs;

export const LETTER_IS_PLACEHOLDER = false;

export const LETTER_SIGNATURE = 'من يوسف إلى دعسوقتي ♡';

export const HERO_WELCOME_TEXT =
  'إيمان... يا دعسوقتي، وجودك في حكايتي من أجمل الحاجات اللي حصلتلي.';

export const SURPRISE_TEXT =
  'يا دعسوقتي، أتمنى أيامك تكون مليانة فرحة وراحة ونجاح، وتفضلي دايمًا محققة كل اللي بتحلمي بيه. ولسه عندنا ذكريات كتير حلوة مستنيانا.';

export const FINALE_TITLE = 'إلى إيمان... دعسوقتي الجميلة.';
export const FINALE_BODY =
  'دي مش نهاية الحكاية، دي مجرد صفحة من صفحات كتير لسه هنكتبها.';
export const FINALE_SIGNATURE = 'من يوسف، بكل الحب ♡';

export const CHIBI_QUOTES: string[] = [
  'منوّرة عالمي يا دعسوقتي',
  'بحبك أوي يا إيمان',
  'ضحكتك بتفرح قلبي',
  'أجمل صدفة في عمري',
  'إنتي حكايتي كلها',
];

export interface MoodLetter {
  id: string;
  label: string;
  subtitle: string;
  message: string;
  motif: 'heart' | 'moon' | 'smile' | 'star' | 'rose' | 'ladybug' | 'sparkle';
}

export const MOOD_LETTERS: MoodLetter[] = [
  {
    id: 'miss',
    label: 'لما تشتاقيلي',
    subtitle: 'في لحظة حنين',
    message:
      'افتحي عينك وتنفسي بهدوء... أنا في بالي نفس الفكرة دلوقتي. وجودك مش مرتبط بمسافة ولا وقت؛ إنتي دايمًا أقرب حاجة لقلبي في كل ثانية.',
    motif: 'heart',
  },
  {
    id: 'upset',
    label: 'لما تكوني مضايقة',
    subtitle: 'لما اليوم يبقى تقيل',
    message:
      'هتعدي يا دعسوقتي، وأنا مش هسيبك تشيلي حاجة لوحدك. خدي وقتك، ارتاحي، وافتكري إن فيه قلب بيسمعك من غير أي شروط ودايمًا في صفّك.',
    motif: 'rose',
  },
  {
    id: 'laugh',
    label: 'لما تحتاجي ضحكة',
    subtitle: 'دفعة فرح صغيرة',
    message:
      'بالمناسبة، إنتي عارفة إن ضحكتك بتكسب أي جدال من أول ثانية؟ حتى لو بتحاولي تزعلي شوية، أول ما تضحكي الدنيا كلها بترجع تنوّر تاني.',
    motif: 'smile',
  },
  {
    id: 'sleep',
    label: 'قبل ما تنامي',
    subtitle: 'رسالة أخر الليل',
    message:
      'سيبي أي قلق من اليوم بره، وغمّضي عينك وإنتي مطمّنة. تصبحي على خير يا أجمل تفصيلة في أيامي، ويا رب أحلامك تبقى حلوة وهادية زي قلبك.',
    motif: 'moon',
  },
  {
    id: 'value',
    label: 'لما تحبي تحسّي بقيمتك',
    subtitle: 'تذكير مهم ليكي',
    message:
      'إنتي أغلى بكتير من ما بتتخيلي. طيبتك، طموحك، وقوة شخصيتك حاجات نادرة، وفخري بيكي بيكبر كل يوم أكتر من اللي قبله.',
    motif: 'star',
  },
  {
    id: 'anytime',
    label: 'في أي وقت عادي',
    subtitle: 'من غير سبب معين',
    message:
      'بس حبيت أقولك إنك في بالي... مش محتاج مناسبة ولا تاريخ مميز علشان أختارك، لأنك بالنسبالي كل الأيام الحلوة يا إيمان.',
    motif: 'ladybug',
  },
  {
    id: 'morning',
    label: 'رسالة الصباح',
    subtitle: 'أول ما تصحي',
    message:
      'صباح الخير يا أجمل بداية في يومي. يا رب يومك النهاردة يبقى خفيف ومليان أخبار حلوة وضحكة من القلب زي ما بتستاهلي بالظبط.',
    motif: 'star',
  },
  {
    id: 'support',
    label: 'لما تحتاجي دعم',
    subtitle: 'تشجيع من القلب',
    message:
      'أنا واثق فيكي أكتر مما تتخيلي يا دعسوقتي. كل خطوة بتعمليها بتثبت إنك قدها وقدود، وأنا دايمًا فخور بيكي وجنبك.',
    motif: 'sparkle',
  },
  {
    id: 'gratitude',
    label: 'رسالة امتنان',
    subtitle: 'شكرًا لوجودك',
    message:
      'شكرًا إنك دخلتي حياتي يوم 24/03/2026، وشكرًا على طيبتك وضحكتك وحنيتك... وجودك بجد أغلى نعمة بدعي ربنا يحفظها ليا.',
    motif: 'rose',
  },
  {
    id: 'future',
    label: 'عن المستقبل',
    subtitle: 'أحلامنا الجاية سوا',
    message:
      'كل ما بفكر في بكرة، أول صورة بتيجي في بالي هي إننا سوا... بنحقق أحلامنا خطوة بخطوة وبنحكي حكايتنا بضحكة أوسع.',
    motif: 'heart',
  },
];

export interface PromiseItem {
  id: number;
  title: string;
  text: string;
}

export const PROMISE_ITEMS: PromiseItem[] = [
  {
    id: 1,
    title: 'دايمًا في صفّك',
    text: 'في الفرح قبل الزعل، وفي الحيرة قبل اليقين، هفضل سند وهدوء مش حمل جديد عليكي.',
  },
  {
    id: 2,
    title: 'فخور بأحلامك',
    text: 'كل خطوة بتاخديها ناحية طموحك بتفرحني كإنها خطوتي، ودايمًا هتلاقيني بشجعك من قلبي.',
  },
  {
    id: 3,
    title: 'نهتم بالتفاصيل الصغيرة',
    text: 'أكتر حاجة بتخلي الحكاية تستاهل هي التفاصيل البسيطة، وهحافظ عليها كإنها أول مرة دايمًا.',
  },
  {
    id: 4,
    title: 'مساحة أمان ليكي',
    text: 'تتكلمي براحتك، تغلطي براحتك، وتكوني على طبيعتك الكاملة من غير ما تخافي من أي حكم.',
  },
];

export const LOVE_METER_MESSAGES: Array<{ min: number; text: string }> = [
  { min: 0, text: 'اضغطي على القلب وشوفي حب يوسف ليكي واصل لفين!' },
  { min: 20, text: 'لسه في الأول... زوّدي كمان يا دعسوقتي!' },
  { min: 45, text: 'القلب بدأ ينوّر أكتر... كمّلي!' },
  { min: 70, text: 'قربنا أوي... بس الحقيقة ده أقل بكتير من اللي جوايا!' },
  { min: 95, text: 'المقياس مش مستحمل... اضغطي كمان مرة!' },
  { min: 101, text: '∞ ما لا نهاية... حب يوسف لإيمان ملوش حدود ولا آخر ♡' },
];

export interface WorldRealm {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  targetId: string;
  accent: string;
  guide: string;
  x: number;
  y: number;
}

export const WORLD_REALMS: WorldRealm[] = [
  {
    id: 'love-city',
    number: '٠١',
    name: 'مدينة الحب',
    subtitle: 'شارع الأنوار والبدايات',
    description: 'حيث تبدأ حكاية 24/03/2026، وتضيء كل لفتة وكل كلمة أول طريق بين يوسف وإيمان.',
    targetId: 'story',
    accent: '#FF4F91',
    guide: 'فراشة النور',
    x: 12,
    y: 74,
  },
  {
    id: 'rose-garden',
    number: '٠٢',
    name: 'حديقة الورود',
    subtitle: 'اختاري وردتك السحرية',
    description: 'حديقة مخملية كل وردة فيها تخبئ مشهدًا مختلفًا وكلمة دافئة من يوسف لدعسوقتي.',
    targetId: 'journey',
    accent: '#FF70A6',
    guide: 'أرنب الرسائل',
    x: 24,
    y: 44,
  },
  {
    id: 'dream-castle',
    number: '٠٣',
    name: 'قلعة الأحلام',
    subtitle: 'أبواب الذكريات والوعود',
    description: 'قلعة ذهبية فوق السحاب تحرس أربعة وعود ثابتة وأبوابًا مليئة بالمفاجآت.',
    targetId: 'promises',
    accent: '#F2C77B',
    guide: 'حارس القلعة',
    x: 38,
    y: 22,
  },
  {
    id: 'moon-beach',
    number: '٠٤',
    name: 'شاطئ القمر',
    subtitle: 'فيلم حكايتنا تحت النجوم',
    description: 'أمواج هادئة وقمر قريب يشهدان على الفيلم الكرتوني القصير لحكاية يوسف وإيمان.',
    targetId: 'film',
    accent: '#8CD2FF',
    guide: 'طائر المفتاح',
    x: 52,
    y: 52,
  },
  {
    id: 'wish-forest',
    number: '٠٥',
    name: 'غابة الأمنيات',
    subtitle: 'أشجار النور والفوانيس',
    description: 'أطلقي أمنياتك للسماء وشاهدي فوانيس الضوء تصعد نحو النجوم بأسماءنا.',
    targetId: 'surprise',
    accent: '#F7B267',
    guide: 'الساحرة الصغيرة',
    x: 65,
    y: 28,
  },
  {
    id: 'memories-village',
    number: '٠٦',
    name: 'قرية الذكريات',
    subtitle: 'معرض ١٠ لحظات غالية',
    description: 'بيوت دافئة تحمل صورنا العشرة بثلاث طرق عرض سينمائية فاخرة.',
    targetId: 'gallery',
    accent: '#FF9CBD',
    guide: 'فراشة النور',
    x: 78,
    y: 58,
  },
  {
    id: 'gift-palace',
    number: '٠٧',
    name: 'قصر الهدايا',
    subtitle: 'صناديق وقسائم وحفلات',
    description: 'مفاجآت حقيقية، قسائم حب، وحفلات مضيئة بتتحرك فيها كل الشخصيات.',
    targetId: 'parties',
    accent: '#F2C77B',
    guide: 'الساحرة الصغيرة',
    x: 88,
    y: 30,
  },
  {
    id: 'star-world',
    number: '٠٨',
    name: 'عالم النجوم',
    subtitle: 'حكاياتنا المرئية ومقياس الحب',
    description: 'عشر قصص قصيرة متحركة وقلب بلوري يقيس حب يوسف حتى ما لا نهاية.',
    targetId: 'stories',
    accent: '#C996FF',
    guide: 'راقصة النجوم',
    x: 34,
    y: 78,
  },
  {
    id: 'letters-station',
    number: '٠٩',
    name: 'محطة الرسائل',
    subtitle: '٤ رسائل حقيقية بالقلم الذهبي',
    description: 'ظرف مختوم يفتح أربع رسائل صادقة يكتبها القلم الذهبي أمامك سطرًا بسطر.',
    targetId: 'letter',
    accent: '#FF4F91',
    guide: 'أرنب الرسائل',
    x: 60,
    y: 80,
  },
  {
    id: 'future-garden',
    number: '١٠',
    name: 'حديقة المستقبل',
    subtitle: 'الخاتمة اللي ملهاش نهاية',
    description: 'حيث تتجمع النجوم في قلب واحد وتكتب اسم إيمان ليبقى حيًا إلى الأبد.',
    targetId: 'finale',
    accent: '#FFE099',
    guide: 'طائر المفتاح',
    x: 88,
    y: 78,
  },
];

export type CharacterKey = 'bunny' | 'butterfly' | 'bird' | 'guard' | 'witch' | 'dancer';

export interface SupportingCharacter {
  id: CharacterKey;
  name: string;
  role: string;
  accent: string;
  quotes: string[];
}

export const SUPPORTING_CHARACTERS: SupportingCharacter[] = [
  {
    id: 'bunny',
    name: 'توتو الأرنب',
    role: 'ساعي الرسائل السرية',
    accent: '#FF9CBD',
    quotes: [
      'وصلت لكِ ٤ رسائل مختومة بالشمع من يوسف!',
      'أحلى رسالة شلتها في حياتي كانت باسم إيمان.',
      'افتحي الظرف وشوفي القلم الذهبي بيكتب إزاي!',
    ],
  },
  {
    id: 'butterfly',
    name: 'نور الفراشة',
    role: 'دليلك بين العوالم',
    accent: '#F2C77B',
    quotes: [
      'اتبعيني... كل جناح من أجنحتي شايل نجمة ليكي.',
      'إنتِ منوّرة الخريطة كلها يا دعسوقتي!',
      'اضغطي على أي منطقة على الخريطة نطير ليها فورًا.',
    ],
  },
  {
    id: 'bird',
    name: 'صدى الطائر',
    role: 'حامل المفتاح الذهبي',
    accent: '#8CD2FF',
    quotes: [
      'المفتاح ده ما يفتحش غير قلب إيمان.',
      'غنيت لكل النجوم إن اليوم ده يومكم أنتم الاتنين.',
      'المغامرة الجاية على شاطئ القمر مستنياكم!',
    ],
  },
  {
    id: 'guard',
    name: 'حارس القلعة',
    role: 'حامي الوعود والأحلام',
    accent: '#E8C57B',
    quotes: [
      'القلعة دي مبنية من وعود يوسف الثابتة ليكي.',
      'مفيش زعل مسموح له يدخل أبواب قصر إيمان.',
      'يا مرحبًا بأميرة حكاية 24/03/2026!',
    ],
  },
  {
    id: 'witch',
    name: 'ليلى الساحرة',
    role: 'صانعة المفاجآت والهدايا',
    accent: '#C996FF',
    quotes: [
      'برشة نجوم صغيرة... طلعتلك هدية جديدة!',
      'كل ما تضغطي مطر ورود بضاعف السحر في المكان.',
      'مستعدة لشموع حفلة عيد الميلاد والبالونات؟',
    ],
  },
  {
    id: 'dancer',
    name: 'نجمة الحفلات',
    role: 'راقصة السماء المضيئة',
    accent: '#FF6AA5',
    quotes: [
      'الليل كله بيحتفل بابتسامتك يا إيمان!',
      'الحفلة تحت النجوم مش بتبدأ غير بوجودك.',
      'ضحكتك هي أحلى لحن في كل العوالم.',
    ],
  },
];

export interface StoryScene {
  caption: string;
  speaker: string;
  backdrop: string;
  characters: Array<'yousef' | 'eman' | CharacterKey>;
}

export interface VisualStoryTale {
  id: string;
  number: string;
  title: string;
  accent: string;
  endingMessage: string;
  scenes: StoryScene[];
}

export const STORY_TALES: VisualStoryTale[] = [
  {
    id: 'lost-rose',
    number: '٠١',
    title: 'حكاية الوردة الضائعة',
    accent: '#FF4F91',
    endingMessage: 'كل وردة ضاعت رجعت لقيتها في ابتسامتك يا إيمان.',
    scenes: [
      {
        caption: 'خرج يوسف في حديقة المساء يدوّر على أندر وردة مضيئة تشبه ضحكة دعسوقتي.',
        speaker: 'يوسف',
        backdrop: 'linear-gradient(160deg, #2D0920 0%, #5B123C 58%, #1A0614 100%)',
        characters: ['yousef', 'butterfly'],
      },
      {
        caption: 'دَلّته الفراشة المضيئة على ممر سري من النجوم حتى وصل للوردة المتفتحة.',
        speaker: 'نور الفراشة',
        backdrop: 'linear-gradient(160deg, #2A0D32 0%, #7C1D53 55%, #1D061A 100%)',
        characters: ['yousef', 'eman', 'butterfly'],
      },
      {
        caption: 'قدّم لها الوردة فتفتّح المكان كله ببتلات وردية وضوء دافئ لا ينطفئ.',
        speaker: 'يوسف وإيمان',
        backdrop: 'linear-gradient(160deg, #3F0F2B 0%, #9E2662 52%, #1B0714 100%)',
        characters: ['yousef', 'eman'],
      },
    ],
  },
  {
    id: 'star-letter',
    number: '٠٢',
    title: 'رسالة وصلت مع نجمة',
    accent: '#F2C77B',
    endingMessage: 'الكلام الحقيقي بيوصل للقلب قبل ما يتقال.',
    scenes: [
      {
        caption: 'نزلت نجمة صغيرة من السماء شايلة رسالة مكتوب عليها اسم «إيمان».',
        speaker: 'توتو الأرنب',
        backdrop: 'linear-gradient(160deg, #101032 0%, #2B184B 55%, #100516 100%)',
        characters: ['bunny', 'bird'],
      },
      {
        caption: 'جرى الأرنب الصغير في طرقات المدينة حتى سلّم الظرف المختوم لإيمان.',
        speaker: 'إيمان',
        backdrop: 'linear-gradient(160deg, #1C0D38 0%, #4E1D56 56%, #14061B 100%)',
        characters: ['eman', 'bunny'],
      },
      {
        caption: 'أول ما فتحت الظرف طلعت منه سطور مكتوبة بحبر ذهبي: «إنتِ أغلى حاجة في حياتي».',
        speaker: 'يوسف',
        backdrop: 'linear-gradient(160deg, #2D0C26 0%, #6D214F 58%, #160512 100%)',
        characters: ['yousef', 'eman', 'bunny'],
      },
    ],
  },
  {
    id: 'find-moon',
    number: '٠٣',
    title: 'رحلة البحث عن القمر',
    accent: '#8CD2FF',
    endingMessage: 'لما بصيت في عينيكِ عرفت إن القمر موجود جنبي.',
    scenes: [
      {
        caption: 'في ليلة غيمت فيها السماء، سأل يوسف الطائر حامل المفتاح: فين راح القمر؟',
        speaker: 'يوسف',
        backdrop: 'linear-gradient(160deg, #0D1630 0%, #1F3260 56%, #090C1C 100%)',
        characters: ['yousef', 'bird'],
      },
      {
        caption: 'طار الصديقان فوق شاطئ القمر حتى لاح نور أبيض دافئ قادم من بعيد.',
        speaker: 'صدى الطائر',
        backdrop: 'linear-gradient(160deg, #121E40 0%, #372562 56%, #0B0A1D 100%)',
        characters: ['bird', 'butterfly', 'eman'],
      },
      {
        caption: 'اكتشف يوسف إن النور كان ضحكة إيمان وهي مستنياه عند آخر الموج.',
        speaker: 'إيمان',
        backdrop: 'linear-gradient(160deg, #191B42 0%, #68285F 56%, #110617 100%)',
        characters: ['yousef', 'eman', 'bird'],
      },
    ],
  },
  {
    id: 'castle-secret',
    number: '٠٤',
    title: 'سر القلعة الذهبية',
    accent: '#E8C57B',
    endingMessage: 'سر كل باب بيتفتح هو إننا لبعض دايمًا.',
    scenes: [
      {
        caption: 'حارس القلعة وقف مبتسم قدام بوابة ضخمة ما بتتفتحش غير بوعد صادق.',
        speaker: 'حارس القلعة',
        backdrop: 'linear-gradient(160deg, #2B1A0D 0%, #69411D 56%, #150908 100%)',
        characters: ['guard', 'yousef'],
      },
      {
        caption: 'قال يوسف: «وعدي إن إيمان تفضل أماني وسبب ضحكتي كل يوم».',
        speaker: 'يوسف',
        backdrop: 'linear-gradient(160deg, #35161B 0%, #7B3E2B 55%, #16070E 100%)',
        characters: ['yousef', 'guard', 'eman'],
      },
      {
        caption: 'اتفتحت الأبواب الذهبية وانتشرت الأنوار احتفالًا باسم إيمان في السماء.',
        speaker: 'حارس القلعة',
        backdrop: 'linear-gradient(160deg, #3D1827 0%, #965732 54%, #1A0812 100%)',
        characters: ['yousef', 'eman', 'guard', 'dancer'],
      },
    ],
  },
  {
    id: 'dream-city-day',
    number: '٠٥',
    title: 'يوم في مدينة الأحلام',
    accent: '#FF70A6',
    endingMessage: 'أبسط يوم معاكي بيبقى أجمل من ألف حلم.',
    scenes: [
      {
        caption: 'صباح وردي بدأ في مدينة الحب والأنوار لسه بتتلألأ فوق الشوارع.',
        speaker: 'إيمان',
        backdrop: 'linear-gradient(160deg, #321235 0%, #83295E 55%, #1A071B 100%)',
        characters: ['eman', 'yousef'],
      },
      {
        caption: 'قابلوا راقصة النجوم التي رسمت قلوبًا ضوئية في الهوا حوالينهم.',
        speaker: 'نجمة الحفلات',
        backdrop: 'linear-gradient(160deg, #3A1038 0%, #A1306C 55%, #1A0618 100%)',
        characters: ['yousef', 'eman', 'dancer'],
      },
      {
        caption: 'خلص اليوم وهما ماسكين إيد بعض وبيقولوا: «ده أحلى يوم من 24/03/2026».',
        speaker: 'يوسف وإيمان',
        backdrop: 'linear-gradient(160deg, #270A25 0%, #6D1D4C 55%, #120410 100%)',
        characters: ['yousef', 'eman', 'butterfly'],
      },
    ],
  },
  {
    id: 'bunny-adventure',
    number: '٠٦',
    title: 'مغامرة الأرنب الصغير',
    accent: '#FF9CBD',
    endingMessage: 'كل خطوة صغيرة بتقرب قلوبنا لبعض أكتر.',
    scenes: [
      {
        caption: 'أخذ الأرنب توتو حقيبة فيها ٤ رسائل حب، وقرر يوصلهم مهما كان الطريق طويل.',
        speaker: 'توتو الأرنب',
        backdrop: 'linear-gradient(160deg, #231231 0%, #592659 55%, #120618 100%)',
        characters: ['bunny'],
      },
      {
        caption: 'ساعدته الساحرة الصغيرة بعصا مضيئة فرشت له طريقًا من الورود والنجوم.',
        speaker: 'ليلى الساحرة',
        backdrop: 'linear-gradient(160deg, #291042 0%, #6A2B80 55%, #140620 100%)',
        characters: ['bunny', 'witch'],
      },
      {
        caption: 'وصل توتو سالمًا وسلّم كل الرسائل لإيمان وسط ضحك وفرحة كبيرة.',
        speaker: 'إيمان',
        backdrop: 'linear-gradient(160deg, #361030 0%, #8A2B60 55%, #160513 100%)',
        characters: ['bunny', 'eman', 'yousef'],
      },
    ],
  },
  {
    id: 'secret-gift',
    number: '٠٧',
    title: 'هدية لم يعرف أحد سرها',
    accent: '#C996FF',
    endingMessage: 'أغلى هدية مش جوه صندوق... أغلى هدية إنك في حياتي.',
    scenes: [
      {
        caption: 'كانت الساحرة الصغيرة تخبي صندوقًا بلوريًا بيلمع بلون الورد كل ما يقرب الليل.',
        speaker: 'ليلى الساحرة',
        backdrop: 'linear-gradient(160deg, #1E0E38 0%, #54227A 55%, #0F051E 100%)',
        characters: ['witch'],
      },
      {
        caption: 'لمّا همست إيمان باسم يوسف، فُتح الصندوق وطلعت منه مئات القلوب الذهبية.',
        speaker: 'إيمان',
        backdrop: 'linear-gradient(160deg, #2E1044 0%, #7C2B8A 55%, #14051F 100%)',
        characters: ['witch', 'eman', 'butterfly'],
      },
      {
        caption: 'ظهر جواه وعد بسيط: «قلبي ليكي في كل وقت وكل مكان».',
        speaker: 'يوسف',
        backdrop: 'linear-gradient(160deg, #361032 0%, #992B6E 55%, #150514 100%)',
        characters: ['yousef', 'eman', 'witch'],
      },
    ],
  },
  {
    id: 'memory-beach',
    number: '٠٨',
    title: 'رحلة إلى شاطئ الذكريات',
    accent: '#76C7E8',
    endingMessage: 'كل موجة بتفكرني بضحكتك اللي بتهون الدنيا.',
    scenes: [
      {
        caption: 'على رمل فضي مضيء، ترك يوسف وإيمان خطواتهما جنبًا إلى جنب.',
        speaker: 'يوسف',
        backdrop: 'linear-gradient(160deg, #0E1F38 0%, #1F4E73 56%, #090F1E 100%)',
        characters: ['yousef', 'eman'],
      },
      {
        caption: 'رسمت الفراشات تاريخ 24/03/2026 فوق صفحة الماء بضوء ذهبي ناعم.',
        speaker: 'نور الفراشة',
        backdrop: 'linear-gradient(160deg, #122444 0%, #374880 56%, #0A1022 100%)',
        characters: ['yousef', 'eman', 'butterfly'],
      },
      {
        caption: 'سمعا صوت البحر بيردد: «الحكاية دي لسه في أجمل فصولها».',
        speaker: 'يوسف وإيمان',
        backdrop: 'linear-gradient(160deg, #151B42 0%, #5F2E68 56%, #0C071B 100%)',
        characters: ['yousef', 'eman', 'bird'],
      },
    ],
  },
  {
    id: 'eternal-star',
    number: '٠٩',
    title: 'حكاية النجمة التي لا تنطفئ',
    accent: '#FFE099',
    endingMessage: 'إنتِ النجمة الثابتة اللي بتنور قلبي مهما طال الليل.',
    scenes: [
      {
        caption: 'في أقصى السماء كانت فيه نجمة واحدة ترفض تنام علشان تحرس أحلام إيمان.',
        speaker: 'نجمة الحفلات',
        backdrop: 'linear-gradient(160deg, #140D2A 0%, #3D225C 56%, #090414 100%)',
        characters: ['dancer', 'bird'],
      },
      {
        caption: 'سألها يوسف عن سر نورها، قالت له: «بتنور كل ما تدعي ليكي وتبتسمي».',
        speaker: 'يوسف',
        backdrop: 'linear-gradient(160deg, #241038 0%, #5E2868 56%, #0D0418 100%)',
        characters: ['yousef', 'dancer'],
      },
      {
        caption: 'من يومها فضلت النجمة دي ترسل أمان ودفء فوق عالمهما كله.',
        speaker: 'إيمان',
        backdrop: 'linear-gradient(160deg, #32122E 0%, #7C3C62 56%, #140514 100%)',
        characters: ['yousef', 'eman', 'dancer'],
      },
    ],
  },
  {
    id: 'wish-chest',
    number: '١٠',
    title: 'قصة صندوق الأمنيات',
    accent: '#F7B267',
    endingMessage: 'أجمل أمنية في صندوقي إننا نكبر سوا بسعادة وراحة.',
    scenes: [
      {
        caption: 'جمع الأصدقاء كل أمنيات يوسف وإيمان جوه صندوق خشبي مرصّع بالذهب.',
        speaker: 'الجميع',
        backdrop: 'linear-gradient(160deg, #2B1312 0%, #6E322C 56%, #14070B 100%)',
        characters: ['bunny', 'witch', 'guard'],
      },
      {
        caption: 'كانت الأمنية الأولى: «تفضل ضحكتها من القلب ومفيش حاجة تزعلها».',
        speaker: 'يوسف',
        backdrop: 'linear-gradient(160deg, #331320 0%, #8A3A3A 56%, #15060F 100%)',
        characters: ['yousef', 'eman'],
      },
      {
        caption: 'طارت الأمنيات على شكل فوانيس ذهبية تملأ السماء نورًا وأملًا.',
        speaker: 'إيمان',
        backdrop: 'linear-gradient(160deg, #3A1424 0%, #A65242 56%, #17060F 100%)',
        characters: ['yousef', 'eman', 'butterfly', 'dancer'],
      },
    ],
  },
];

