import { CuratedCollection, GlossaryTerm, HeritageDomain, HeritageRegion } from '../types';

export const HERITAGE_DOMAINS: HeritageDomain[] = [
  'Architecture',
  'Textiles & Craft',
  'Performing Arts',
  'Scripts & Epigraphy',
  'Rituals & Gastronomy',
  'Conservation',
];

export const HERITAGE_REGIONS: HeritageRegion[] = [
  'Middle East & North Africa',
  'East Asia',
  'South & Southeast Asia',
  'Europe & Mediterranean',
  'Sub-Saharan Africa',
  'Americas',
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'muqarnas',
    term: 'Muqarnas',
    nativeScript: 'مقرنص',
    phonetic: 'moo-KAR-nas',
    domain: 'Architecture',
    region: 'Middle East & North Africa',
    era: '10th–11th Century CE',
    eraSortYear: 1000,
    status: 'World Heritage',
    shortSummary: 'Honeycomb-like tiered vaulting that bridges square rooms into circular domes.',
    definition:
      'Muqarnas is a signature architectural vaulting system composed of stacked, three-dimensional geometric niches, squinches, and stalactite-like corbels. It dissolves the harsh transition between load-bearing walls and a curved dome into a cascading canopy of light and shadow.',
    etymology:
      'Derived from the Arabic root qarnasa, likely connected to the Greek korōnis ("cornice" or "curved molding"), referring to projecting tiered ornament.',
    culturalSignificance:
      'Developing independently in northeastern Iran and North Africa before flourishing across Andalusia, Anatolia, and the Levant, muqarnas embodies cosmological order—turning stone, brick, or stucco into a shimmering celestial vault.',
    craftContext:
      'Master masons draft muqarnas using planar 2D projection scrolls (such as the 15th-century Topkapı Scroll) that encode exact radial geometry for each tier.',
    relatedIds: ['mashrabiya', 'thuluth', 'anastylosis'],
  },
  {
    id: 'kintsugi',
    term: 'Kintsugi',
    nativeScript: '金継ぎ',
    phonetic: 'keen-TSOO-gee',
    domain: 'Textiles & Craft',
    region: 'East Asia',
    era: 'Late 15th Century CE',
    eraSortYear: 1480,
    status: 'Living Tradition',
    shortSummary: 'Japanese lacquer repair that honors ceramic fractures with seams of powdered gold.',
    definition:
      'Kintsugi ("golden joinery") is the traditional art of repairing broken pottery using natural urushi tree-sap lacquer dusted with gold, silver, or platinum powder. Rather than disguising damage, the restoration illuminates the object’s history of breakage and survival.',
    etymology:
      'From Japanese kin (金, "gold") and tsugi (継ぎ, "joinery" or "patching"), closely linked to kintsukuroi ("golden repair").',
    culturalSignificance:
      'Rooted in wabi-sabi aesthetics and Zen philosophy, kintsugi treats impermanence, wear, and recovery as sources of dignity and singular beauty, elevating repaired tea bowls into cherished heirlooms.',
    craftContext:
      'Authentic kintsugi relies on raw urushi sap cured in a humid muro chamber over weeks; modern synthetic epoxy substitutes lack food-safe archival longevity.',
    relatedIds: ['chanoyu', 'patina', 'provenance'],
  },
  {
    id: 'kathakali',
    term: 'Kathakali',
    nativeScript: 'കഥകളി',
    phonetic: 'kuh-thuh-KUH-lee',
    domain: 'Performing Arts',
    region: 'South & Southeast Asia',
    era: '17th Century CE',
    eraSortYear: 1650,
    status: 'Intangible Heritage',
    shortSummary: 'Classical Keralan dance-drama blending coded hand mudras, eye choreography, and vivid crowns.',
    definition:
      'Kathakali is an all-night classical dance-theatre tradition from Kerala, India. Performers enact epics without speaking, communicating dialogue exclusively through 24 foundational mudras (hand gestures), stylized facial musculature, and rapid eye movements accompanied by percussion and vocalists.',
    etymology:
      'From Malayalam katha ("story") and kali ("play" or "performance"), literally translating to "story-play."',
    culturalSignificance:
      'Recognized for its synthesis of temple ritual, martial discipline (kalaripayattu), and literary Sanskritized Malayalam, Kathakali preserves centuries-old dramaturgical training lineages.',
    craftContext:
      'Elaborate chutti facial ridges are sculpted directly onto the actor’s skin using rice paste and layered paper cutouts over three hours prior to curtain.',
    relatedIds: ['wayang-kulit', 'ikat', 'griot'],
  },
  {
    id: 'anastylosis',
    term: 'Anastylosis',
    nativeScript: 'ἀναστήλωσις',
    phonetic: 'an-uh-sty-LOH-sis',
    domain: 'Conservation',
    region: 'Europe & Mediterranean',
    era: 'Codified 1964 CE (Venice Charter)',
    eraSortYear: 1964,
    status: 'Archival & Museum',
    shortSummary: 'Archaeological reconstruction of ruined monuments using their original fallen elements.',
    definition:
      'Anastylosis is a strict architectural conservation method in which a collapsed historic structure is reassembled primarily from its surviving original blocks, columns, and fragments, with minimal, visually distinguishable modern infill added only where structurally indispensable.',
    etymology:
      'From Ancient Greek anastēlōsis, meaning "re-erection of columns" or "setting up again," from ana- ("up again") and stēlē ("upright slab").',
    culturalSignificance:
      'Ensures historical honesty at sites like the Athenian Acropolis and Angkor Wat, preventing speculative Disneyfication while stabilizing fragile monuments against seismic collapse.',
    craftContext:
      'Modern interventions typically use non-corrosive titanium dowels and reversible lime mortars tinted slightly differently from original marble or sandstone.',
    relatedIds: ['provenance', 'patina', 'palimpsest'],
  },
  {
    id: 'griot',
    term: 'Griot',
    nativeScript: 'Jali / Gewel',
    phonetic: 'GREE-oh',
    domain: 'Performing Arts',
    region: 'Sub-Saharan Africa',
    era: '13th Century CE (Mali Empire)',
    eraSortYear: 1235,
    status: 'Intangible Heritage',
    shortSummary: 'West African hereditary oral historian, praise singer, diplomat, and master musician.',
    definition:
      'A griot (or jali in Mande languages) is a custodian of West African oral history, genealogy, and communal law. Performing with instruments such as the 21-string kora, balafon, or ngoni, griots recite multi-century lineages, mediate disputes, and chronicle contemporary society.',
    etymology:
      'Recorded in French colonial orthography as griot, possibly related to Portuguese criado or Wolof gewel; indigenous practitioners often prefer jali (Mande) or iggio.',
    culturalSignificance:
      'In societies where oral transmission carries constitutional weight, griots serve as living archives—preserving the Epic of Sundiata and reinforcing social cohesion across generations.',
    craftContext:
      'Lineage training occurs within hereditary families from childhood, combining complex polyrhythmic kora accompaniment with extemporaneous poetic improvisation.',
    relatedIds: ['kente', 'kathakali', 'quipu'],
  },
  {
    id: 'quipu',
    term: 'Quipu',
    nativeScript: 'Khipu',
    phonetic: 'KEE-poo',
    domain: 'Scripts & Epigraphy',
    region: 'Americas',
    era: 'c. 2600 BCE – 16th Century CE',
    eraSortYear: -2600,
    status: 'Archival & Museum',
    shortSummary: 'Andean knotted-cord recording system encoding censuses, calendars, and narratives.',
    definition:
      'A quipu is a tactile recording device composed of spun cotton or camelid-fiber cords suspended from a primary cord. Information is encoded through knot type, vertical position, decimal tiering, spin direction, and dye color.',
    etymology:
      'From Quechua khipu, meaning "knot" or "to tie."',
    culturalSignificance:
      'Serving as the administrative backbone of the Inca Empire (Tawantinsuyu), quipus tracked tribute, agricultural stores, and demographic data across the Andes without alphabetic writing.',
    craftContext:
      'Specialist keepers called quipucamayocs ("knot-makers") curated regional cords; textile fragility makes humidity-controlled museum storage essential.',
    relatedIds: ['cuneiform', 'ikat', 'griot'],
  },
  {
    id: 'ikat',
    term: 'Ikat',
    nativeScript: 'Mengikat',
    phonetic: 'EE-kaht',
    domain: 'Textiles & Craft',
    region: 'South & Southeast Asia',
    era: 'Ancient • Flourished 10th–19th Century CE',
    eraSortYear: 950,
    status: 'Living Tradition',
    shortSummary: 'Resist-dyeing technique where yarns are bound and dyed prior to weaving.',
    definition:
      'Ikat is a textile patterning method in which bundles of warp threads, weft threads, or both (double ikat) are tightly wrapped with waterproof fibers and dyed in sequential baths before ever touching the loom, producing signature feathered motifs.',
    etymology:
      'From Indonesian/Malay mengikat, meaning "to tie" or "to bind."',
    culturalSignificance:
      'Practiced along maritime and overland trade routes from Indonesia and India (Patola) to Central Asia (Abrbandi) and Guatemala, ikat patterns signify clan lineage, status, and sacred cosmology.',
    craftContext:
      'Double ikat—requiring simultaneous precision alignment of both warp and weft—survives in only a handful of weaving centers worldwide, such as Tenganan in Bali and Patan in Gujarat.',
    relatedIds: ['kente', 'boteh', 'quipu'],
  },
  {
    id: 'mashrabiya',
    term: 'Mashrabiya',
    nativeScript: 'مشربية',
    phonetic: 'mash-rah-BEE-yah',
    domain: 'Architecture',
    region: 'Middle East & North Africa',
    era: '12th–19th Century CE',
    eraSortYear: 1150,
    status: 'Living Tradition',
    shortSummary: 'Carved wooden lattice bay window engineered for passive cooling, shade, and privacy.',
    definition:
      'A mashrabiya is a projecting wooden lattice screen crafted from interlocking turned-wood bobbins (khirata). It tempers harsh desert glare into soft dappled light, accelerates cooling airflow over porous water jars, and permits outward views while preserving domestic privacy.',
    etymology:
      'From Arabic shariba ("to drink"), originally denoting the shaded niche where clay drinking vessels (qulla) cooled in the breeze.',
    culturalSignificance:
      'An enduring exemplar of vernacular sustainable architecture from Cairo and Jeddah to Baghdad, inspiring contemporary bioclimatic facades worldwide.',
    craftContext:
      'Traditional screens join hundreds of small turned cedar or beechwood pieces without nails or glue, allowing the wood to expand and contract seasonally.',
    relatedIds: ['muqarnas', 'stepwell', 'thuluth'],
  },
  {
    id: 'kente',
    term: 'Kente',
    nativeScript: 'Nwentoma',
    phonetic: 'KEN-tay',
    domain: 'Textiles & Craft',
    region: 'Sub-Saharan Africa',
    era: '17th Century CE',
    eraSortYear: 1680,
    status: 'Living Tradition',
    shortSummary: 'Handwoven Ashanti and Ewe silk-and-cotton strip cloth rich with proverbial geometry.',
    definition:
      'Kente is a royal ceremonial cloth woven on narrow horizontal strip looms by Ashanti and Ewe weavers in Ghana and Togo. Narrow four-inch bands of vibrant geometric patterns are stitched edge-to-edge into sweeping draped garments.',
    etymology:
      'Derived from Akan kenten ("basket"), evoking the woven basket-like texture of the interlaced strips; locally called nwentoma ("woven cloth").',
    culturalSignificance:
      'Every motif and color carries specific proverbs, historical commemorations, and moral philosophy—gold denotes royalty and serenity, while deep burgundy/maroon evokes ancestral bloodline and earth.',
    craftContext:
      'Weavers manipulate double-heddle treadles with both feet and hands simultaneously, historically unraveling imported silk threads to weave alongside handspun cotton.',
    relatedIds: ['griot', 'ikat', 'boteh'],
  },
  {
    id: 'thuluth',
    term: 'Thuluth',
    nativeScript: 'خط الثلث',
    phonetic: 'THOO-looth',
    domain: 'Scripts & Epigraphy',
    region: 'Middle East & North Africa',
    era: '10th–11th Century CE',
    eraSortYear: 980,
    status: 'Intangible Heritage',
    shortSummary: 'Monumental cursive Arabic calligraphy defined by sweeping one-third straight-to-curved proportions.',
    definition:
      'Thuluth is one of the grandest classical scripts of Islamic calligraphy, celebrated for its soaring verticals, deeply curved bowls, and rhythmic interlocking ligatures. It dominates architectural friezes, mosque domes, and illuminated Quranic chapter headings.',
    etymology:
      'From Arabic thuluth (ثلث, "one-third"), referring either to the proportion of straight lines to curves or to the reed pen nib width relative to earlier tumar script.',
    culturalSignificance:
      'Codified by Vizier Ibn Muqla and refined by Ibn al-Bawwab and Ottoman master Şeyh Hamdullah, Thuluth remains the premier monumental script of Islamic visual culture.',
    craftContext:
      'Written with an obliquely cut qalam (dried reed pen) on starch-sized, agate-burnished paper (ahar) using soot-based ink.',
    relatedIds: ['muqarnas', 'illuminated-manuscript', 'cuneiform'],
  },
  {
    id: 'chanoyu',
    term: 'Chanoyu',
    nativeScript: '茶の湯',
    phonetic: 'chah-NO-yoo',
    domain: 'Rituals & Gastronomy',
    region: 'East Asia',
    era: '16th Century CE (Sen no Rikyū)',
    eraSortYear: 1570,
    status: 'Living Tradition',
    shortSummary: 'Japanese Way of Tea uniting architecture, ceramics, seasonality, and mindful hospitality.',
    definition:
      'Chanoyu ("hot water for tea")—also known as chadō or sadō—is the ritualized preparation and sharing of powdered matcha green tea. Every element, from the garden path and hanging scroll to the handmade tea bowl and seasonal sweets, orchestrates a singular unrepeatable encounter.',
    etymology:
      'Literally Japanese cha ("tea") + no ("of") + yu ("hot water").',
    culturalSignificance:
      'Guided by the four principles wa (harmony), kei (respect), sei (purity), and jaku (tranquility), chanoyu shaped Japanese ceramics, garden design, kaiseki cuisine, and minimalist woodwork.',
    craftContext:
      'Master hosts select utensils to match the season and guest lineage, frequently treasuring kintsugi-repaired Raku bowls for their tactile warmth.',
    relatedIds: ['kintsugi', 'noh', 'kimjang'],
  },
  {
    id: 'stepwell',
    term: 'Stepwell (Baori)',
    nativeScript: 'बावड़ी / વાવ',
    phonetic: 'BOW-ree',
    domain: 'Architecture',
    region: 'South & Southeast Asia',
    era: '7th–18th Century CE',
    eraSortYear: 1050,
    status: 'World Heritage',
    shortSummary: 'Subterranean civic water temples descended via geometric flights of stone steps.',
    definition:
      'A stepwell (known as baori, bawdi, or vav) is a monumental subterranean cistern engineered to reach deep monsoon-fed aquifers in arid western India. Hundreds of symmetrical steps crisscross down cool stone pavilions toward a shaded water shaft.',
    etymology:
      'From Sanskrit vāpī ("pond" or "reservoir"), evolving into regional terms such as vav (Gujarat) and baori/baoli (Rajasthan and Delhi).',
    culturalSignificance:
      'Beyond water security, stepwells functioned as cool summer sanctuaries, neighborhood gathering halls, and sacred shrines adorned with finely carved sculptures, exemplified by Rani ki Vav.',
    craftContext:
      'Constructed with dry-jointed sandstone blocks and subterranean retaining arches designed to withstand monsoon hydrostatic pressure.',
    relatedIds: ['mashrabiya', 'stupa', 'anastylosis'],
  },
  {
    id: 'wayang-kulit',
    term: 'Wayang Kulit',
    nativeScript: 'ꦮꦪꦁꦏ kulit',
    phonetic: 'WAH-yahng KOO-lit',
    domain: 'Performing Arts',
    region: 'South & Southeast Asia',
    era: '10th Century CE – Present',
    eraSortYear: 930,
    status: 'Intangible Heritage',
    shortSummary: 'Indonesian shadow-puppet theatre guided overnight by a master dalang and gamelan orchestra.',
    definition:
      'Wayang Kulit is a shadow-theatre art form of Java and Bali in which intricately perforated buffalo-hide puppets cast shifting silhouettes onto a backlit cotton screen. A single master puppeteer (dalang) voices dozens of characters while conducting a bronze gamelan ensemble.',
    etymology:
      'From Javanese wayang ("shadow" or "spirit") and kulit ("skin" or "leather").',
    culturalSignificance:
      'Blending Hindu epics with Javanese mysticism, comedy, and civic commentary, performances run from dusk until dawn as moral reflection and communal rite.',
    craftContext:
      'Each puppet takes weeks to chisel from cured water-buffalo parchment, painted with mineral pigments, gilded, and mounted on carved horn rods.',
    relatedIds: ['kathakali', 'noh', 'ikat'],
  },
  {
    id: 'provenance',
    term: 'Provenance',
    nativeScript: 'Provenire',
    phonetic: 'PRAH-veh-nuhns',
    domain: 'Conservation',
    region: 'Europe & Mediterranean',
    era: 'Modern Archival Standard • 19th–21st Century',
    eraSortYear: 1890,
    status: 'Archival & Museum',
    shortSummary: 'Documented chain of custody tracing an artifact from creation or excavation to the present.',
    definition:
      'Provenance is the complete chronological record of ownership, excavation context, transfers, and exhibition history for a cultural artifact, manuscript, or artwork. Rigorous provenance research verifies authenticity and identifies illicit trafficking or colonial-era displacement.',
    etymology:
      'From French provenance, derived from Latin provenire ("to come forth" or "originate").',
    culturalSignificance:
      'Forms the legal and ethical foundation for museum restitution, repatriation dialogues, and compliance with the 1970 UNESCO Convention against illicit cultural property trade.',
    craftContext:
      'Researchers cross-examine archival bills of sale, customs stamps, collector wax seals, and find-spot stratigraphy against global restitution registries.',
    relatedIds: ['anastylosis', 'palimpsest', 'patina'],
  },
  {
    id: 'palimpsest',
    term: 'Palimpsest',
    nativeScript: 'παλίμψηστος',
    phonetic: 'PAL-imp-sest',
    domain: 'Scripts & Epigraphy',
    region: 'Europe & Mediterranean',
    era: 'Antiquity – Late Middle Ages',
    eraSortYear: 500,
    status: 'Archival & Museum',
    shortSummary: 'Recycled parchment manuscript whose erased earlier text survives beneath newer writing.',
    definition:
      'A palimpsest is a vellum or parchment folio from which an original script was scraped or washed away so the costly animal skin could be overwritten. Over centuries, iron-gall residues oxidize and faintly re-emerge as "ghost text" beneath the upper layer.',
    etymology:
      'From Ancient Greek palímpsēstos, combining palin ("again") and psēstos ("rubbed smooth" or "scraped").',
    culturalSignificance:
      'Palimpsests have preserved lost works of antiquity—most famously the Archimedes Palimpsest—making them invaluable layered witnesses to intellectual transmission.',
    craftContext:
      'Non-invasive multispectral imaging and X-ray fluorescence allow conservators to read erased undertexts without chemically harming the manuscript.',
    relatedIds: ['illuminated-manuscript', 'provenance', 'cuneiform'],
  },
  {
    id: 'cuneiform',
    term: 'Cuneiform',
    nativeScript: '𒆠𒂊𒄭',
    phonetic: 'kyoo-NEE-ih-form',
    domain: 'Scripts & Epigraphy',
    region: 'Middle East & North Africa',
    era: 'c. 3200 BCE – 1st Century CE',
    eraSortYear: -3200,
    status: 'Archival & Museum',
    shortSummary: 'Wedge-shaped reed impressions on clay tablets marking humanity’s earliest writing system.',
    definition:
      'Cuneiform is an ancient logo-syllabic writing script created by pressing a triangular-tipped reed stylus into damp river clay. Originating in Sumer for temple accounting, it was adapted across Akkadian, Babylonian, Hittite, and Elamite civilizations for over three millennia.',
    etymology:
      'Coined in the 17th–18th century from Latin cuneus ("wedge") + forma ("shape").',
    culturalSignificance:
      'Preserved the Epic of Gilgamesh, Hammurabi’s legal stelae, astronomical diaries, and diplomatic letters—creating the deepest continuous written record of human urban life.',
    craftContext:
      'Sun-dried or accidentally kiln-fired clay tablets withstand fire and soil moisture remarkably well, though soluble salts require careful museum desalination.',
    relatedIds: ['quipu', 'palimpsest', 'thuluth'],
  },
  {
    id: 'patina',
    term: 'Patina',
    nativeScript: 'Patina',
    phonetic: 'pah-TEE-nah',
    domain: 'Conservation',
    region: 'Europe & Mediterranean',
    era: 'Renaissance – Present',
    eraSortYear: 1620,
    status: 'Archival & Museum',
    shortSummary: 'Protective chemical tarnish or tactile sheen accrued naturally through age, handling, and climate.',
    definition:
      'Patina is the thin surface layer—such as emerald verdigris on bronze, silver sulfide mellowing, or oiled lustre on carved wood—formed by prolonged atmospheric exposure and human touch. Conservators distinguish stabilizing noble patina from destructive corrosion.',
    etymology:
      'From Latin patina ("shallow dish"), referring by the 17th century to the dark greenish glaze seen on buried Roman bronze vessels.',
    culturalSignificance:
      'Stripping an object’s patina erases material evidence of its age and use; modern conservation ethics prioritize preserving authentic surface history.',
    craftContext:
      'Japanese bronze artisans also induce controlled patination (irogane) using rokushō mineral baths to achieve deep plum, charcoal, and burgundy-brown hues.',
    relatedIds: ['kintsugi', 'anastylosis', 'provenance'],
  },
  {
    id: 'kimjang',
    term: 'Kimjang',
    nativeScript: '김장',
    phonetic: 'KEEM-jahng',
    domain: 'Rituals & Gastronomy',
    region: 'East Asia',
    era: 'Joseon Era – Present',
    eraSortYear: 1500,
    status: 'Intangible Heritage',
    shortSummary: 'Communal late-autumn ritual of preparing and burying spiced kimchi for the Korean winter.',
    definition:
      'Kimjang is the seasonal collective practice in which families and neighbors gather in late autumn to salt, season, and pack winter stores of kimchi—historically buried in breathable earthenware onggi crocks to ferment slowly underground.',
    etymology:
      'From Korean kim (referring to kimchi) and jang ("preparation" or "making").',
    culturalSignificance:
      'Inscribed by UNESCO as Intangible Cultural Heritage, Kimjang strengthens intergenerational kinship, neighborhood solidarity, and culinary biodiversity across regional recipes.',
    craftContext:
      'Porous unglazed onggi clay vessels permit micro-oxygenation that sustains lacto-fermentation throughout freezing winter months.',
    relatedIds: ['chanoyu', 'terroir', 'nowruz'],
  },
  {
    id: 'terroir',
    term: 'Terroir',
    nativeScript: 'Terroir',
    phonetic: 'tehr-WAHR',
    domain: 'Rituals & Gastronomy',
    region: 'Europe & Mediterranean',
    era: 'Medieval Monastic – Present',
    eraSortYear: 1350,
    status: 'Living Tradition',
    shortSummary: 'Interplay of soil, microclimate, topography, and local craft shaping agricultural heritage.',
    definition:
      'Terroir describes how a specific landscape’s geology, elevation, rainfall, native microbes, and centuries of human stewardship impart an irreproducible sensory signature to wine, olive oil, cheese, tea, or cacao.',
    etymology:
      'From Old French tieroir, stemming from Latin territorium ("land" or "territory").',
    culturalSignificance:
      'Underpins geographical indication (GI) protections worldwide, defending rural biodiversity and traditional agronomic knowledge against industrial homogenization.',
    craftContext:
      'Preserving terroir requires safeguarding heirloom cultivars, dry-stone terrace walls, and indigenous fermentation starters.',
    relatedIds: ['kimjang', 'chanoyu', 'nowruz'],
  },
  {
    id: 'noh',
    term: 'Noh Theatre',
    nativeScript: '能',
    phonetic: 'NOH',
    domain: 'Performing Arts',
    region: 'East Asia',
    era: '14th Century CE (Zeami)',
    eraSortYear: 1374,
    status: 'Intangible Heritage',
    shortSummary: 'Masked Japanese classical musical drama balancing austere stillness and ghostly grace.',
    definition:
      'Noh is the oldest continuously performed major theatrical art in the world, integrating chanted poetry, measured sliding-step movement (suriashi), flute and drum ensembles, and expressive carved wooden masks whose expression shifts with the tilt of the actor’s head.',
    etymology:
      'From Sino-Japanese nō (能), meaning "skill," "craft," or "talent."',
    culturalSignificance:
      'Theorized by playwright Zeami Motokiyo around the ideal of yūgen (profound, subtle beauty), Noh preserves medieval court aesthetics and living artisan lineages of mask carving and silk brocade weaving.',
    craftContext:
      'Principal masks (omote) are carved from Japanese cypress (hinoki) and painted with crushed shell gesso and natural pigments.',
    relatedIds: ['chanoyu', 'kathakali', 'wayang-kulit'],
  },
  {
    id: 'boteh',
    term: 'Boteh (Paisley Motif)',
    nativeScript: 'بته جقه',
    phonetic: 'boh-TEH',
    domain: 'Textiles & Craft',
    region: 'Middle East & North Africa',
    era: 'Safavid & Mughal Era • 16th–18th Century CE',
    eraSortYear: 1600,
    status: 'Living Tradition',
    shortSummary: 'Teardrop-curved cypress and floral motif woven across Persian termeh and Kashmiri shawls.',
    definition:
      'The boteh is a curved, droplet-shaped botanical motif combining a stylized floral spray with a wind-bent cypress tree. Originating in Iranian and South Asian textiles, it traveled via Kashmiri pashmina shawls to Scotland, becoming globally known as Paisley.',
    etymology:
      'From Persian boteh (بته, "bush" or "cluster of leaves").',
    culturalSignificance:
      'Symbolizing eternity, life, and humility before nature, the boteh exemplifies centuries of transcontinental artistic exchange along silk and maritime textile routes.',
    craftContext:
      'In traditional Persian termeh and Kashmiri kani weaving, hundreds of tiny wooden bobbins interlock silk and fine goat wool into densely patterned brocades.',
    relatedIds: ['ikat', 'kente', 'muqarnas'],
  },
  {
    id: 'stupa',
    term: 'Stupa',
    nativeScript: 'स्तूप / 塔',
    phonetic: 'STOO-pah',
    domain: 'Architecture',
    region: 'South & Southeast Asia',
    era: '3rd Century BCE – Present',
    eraSortYear: -250,
    status: 'World Heritage',
    shortSummary: 'Hemispherical reliquary mound serving as a monumental focus of circumambulation.',
    definition:
      'A stupa is a sacred dome-shaped monument housing Buddhist relics or commemorating pivotal events. Its vertical axis—ascending from a square terrace through a hemispherical anda dome to a crowned harmika and tiered parasol spire—maps cosmic geography in stone.',
    etymology:
      'From Sanskrit stūpa ("heap," "mound," or "crest").',
    culturalSignificance:
      'As Buddhism spread across Asia, the stupa evolved regionally into the Tibetan chorten, Sri Lankan dagoba, Burmese zedi, and East Asian multi-eaved pagoda.',
    craftContext:
      'Early monuments such as Sanchi combined rubble cores with finely dressed ashlar casing and carved stone torana gateways.',
    relatedIds: ['stepwell', 'anastylosis', 'muqarnas'],
  },
  {
    id: 'illuminated-manuscript',
    term: 'Illuminated Manuscript',
    nativeScript: 'Codex Illuminatus',
    phonetic: 'ih-LOO-mih-nay-ted MAN-yoo-skript',
    domain: 'Scripts & Epigraphy',
    region: 'Europe & Mediterranean',
    era: '5th–16th Century CE',
    eraSortYear: 800,
    status: 'Archival & Museum',
    shortSummary: 'Hand-copied codex embellished with burnished gold leaf, lapis lazuli, and miniature painting.',
    definition:
      'An illuminated manuscript is a handwritten book literally "lit up" by metallic gold or silver leaf alongside rich mineral pigments, decorated initials, and marginalia. Created in monastic scriptoria, royal ateliers, and urban workshops, these codices unified text and visual commentary.',
    etymology:
      'From Latin illuminare ("to light up" or "adorn"), referring to the gleaming reflection of burnished gold leaf on the page.',
    culturalSignificance:
      'Served as portable vessels of literature, liturgy, natural history, and music notation across medieval Europe, Armenia, Ethiopia, and the Islamic world.',
    craftContext:
      'Illuminators grounded gold leaf on raised gesso cushions and mixed crushed lapis lazuli, vermilion, and cochineal carmine with egg-white glaire binder.',
    relatedIds: ['palimpsest', 'thuluth', 'provenance'],
  },
  {
    id: 'nowruz',
    term: 'Nowruz',
    nativeScript: 'نوروز',
    phonetic: 'no-ROOZ',
    domain: 'Rituals & Gastronomy',
    region: 'Middle East & North Africa',
    era: 'Ancient • Over 3,000 Years Old',
    eraSortYear: -1000,
    status: 'Intangible Heritage',
    shortSummary: 'Vernal equinox New Year festival celebrating renewal, hospitality, and cosmic harmony.',
    definition:
      'Nowruz marks the exact astronomical moment of the spring equinox, celebrated for over three millennia across Iran, Central Asia, the Caucasus, Anatolia, and South Asia. Households set symbolic tables such as the Haft-Sin, leap over bonfires, mend strained relationships, and share seasonal dishes.',
    etymology:
      'From Persian now ("new") and rūz ("day"), literally "New Day."',
    culturalSignificance:
      'Inscribed on the UNESCO Representative List of the Intangible Cultural Heritage of Humanity, Nowruz transcends linguistic and religious boundaries as a shared celebration of rebirth and peace.',
    craftContext:
      'Preparations cultivate sprouting wheatgrass (sabzeh), hand-painted eggs, and saffron-infused pastries shared during thirteen days of neighborhood visiting.',
    relatedIds: ['kimjang', 'terroir', 'boteh'],
  },
];

export const CURATED_COLLECTIONS: CuratedCollection[] = [
  {
    id: 'silk-road-craft',
    title: 'Silk Road & Loom',
    subtitle: 'Woven proverbs, resist-dyed yarns, and transcontinental motifs',
    tag: '4 Entries',
    termIds: ['ikat', 'boteh', 'kente', 'quipu'],
  },
  {
    id: 'sacred-geometry',
    title: 'Stone, Light & Vault',
    subtitle: 'Bioclimatic architecture and sacred spatial engineering',
    tag: '4 Entries',
    termIds: ['muqarnas', 'mashrabiya', 'stepwell', 'stupa'],
  },
  {
    id: 'living-archives',
    title: 'Living Archives',
    subtitle: 'Oral lineages, coded gestures, and seasonal rites',
    tag: '5 Entries',
    termIds: ['griot', 'kathakali', 'wayang-kulit', 'chanoyu', 'nowruz'],
  },
  {
    id: 'museum-ethics',
    title: 'Curator’s Bench',
    subtitle: 'Provenance, material memory, and preservation ethics',
    tag: '4 Entries',
    termIds: ['provenance', 'anastylosis', 'palimpsest', 'patina'],
  },
];
