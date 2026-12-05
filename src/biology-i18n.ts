import { L } from "./util";
import type { BiologyLabId, LabCopy, QuestionCopy, Text } from "./types";

type Trio = [string, string, string];

function q(prompt: Trio, options: Trio[], why: Trio): QuestionCopy {
  return {
    prompt: L(prompt[0], prompt[1], prompt[2]),
    options: options.map((item) => L(item[0], item[1], item[2])),
    why: L(why[0], why[1], why[2]),
  };
}

function choice(id: string, text: Trio, bag: Record<string, Text>): void {
  bag[id] = L(text[0], text[1], text[2]);
}

export const BIOLOGY_LABS_COPY: Record<BiologyLabId, LabCopy> = {
  cell: {
    title: L("Inside the brick", "ఇటుక లోపల", "ईंट के अंदर"),
    chapter: L("Cell — structure and functions", "కణం — నిర్మాణం, పనులు", "कोशिका — संरचना और कार्य"),
    hook: L("Compare a plant cell and an animal cell side by side.", "మొక్క కణం, జంతు కణం పక్కపక్కన చూడండి.", "पौधे और जंतु की कोशिका साथ में देखें।"),
    job: L("Find which parts are only in plant cells.", "మొక్క కణంలోనే ఉన్న భాగాలు కనుక్కోండి.", "केवल पादप कोशिका में मौजूद भाग खोजें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("Which part is present in plant cells but absent in animal cells?", "మొక్క కణంలో ఉండి జంతు కణంలో లేనిది ఏది?", "कौन-सा भाग पौधे में है पर जंतु कोशिका में नहीं?"),
    predictNow: L("Cells are the basic units of living things — like bricks in a wall.", "కణాలు జీవుల మూల యూనిట్లు — గోడలోని ఇటుకల్లా.", "कोशिकाएँ जीवों की मूल इकाई हैं — दीवार की ईंटों जैसी।"),
    predictGroup: L("Which part is plant-only?", "మొక్కకు మాత్రమే ఉన్నది ఏది?", "पौधे वाला भाग कौन सा है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Tap Plant, then Animal. Watch the wall and the green chloroplasts.", "మొక్క నొక్కండి, తర్వాత జంతువు. గోడ, ఆకుపచ్చ క్లోరోప్లాస్ట్ చూడండి.", "Plant दबाएँ, फिर Animal। दीवार और हरे क्लोरोप्लास्ट देखें।"),
    need: L("Open both a plant cell and an animal cell.", "మొక్క కణం, జంతు కణం రెండూ తెరవండి.", "पादप और जंतु दोनों कोशिकाएँ खोलें।"),
    proveKicker: L("Plant wall, animal soft", "మొక్క గోడ, జంతువు మెత్తగా", "पौधे की दीवार, जंतु नरम"),
    proveBody: L(
      "Both cells have a membrane, cytoplasm, and nucleus. Plant cells also have a firm cell wall and green chloroplasts for food making.",
      "రెండింటిలోనూ పొర, సైటోప్లాజం, కేంద్రకం ఉన్నాయి. మొక్క కణంలో గట్టి కణగోడ, ఆకుపచ్చ క్లోరోప్లాస్ట్ కూడా ఉంటాయి.",
      "दोनों में झिल्ली, कोशिकाद्रव्य और केंद्रक हैं। पादप कोशिका में कठोर भित्ति और हरे क्लोरोप्लास्ट भी होते हैं।",
    ),
    formula: L("Plant cell = wall + chloroplast + membrane", "మొక్క కణం = గోడ + క్లోరోప్లాస్ట్ + పొర", "पादप कोशिका = भित्ति + क्लोरोप्लास्ट + झिल्ली"),
    doneBody: L(
      "Onion peel cells have walls. Cheek cells do not. That is a Class 8 plant–animal cell difference.",
      "ఉల్లిపాయ తొక్క కణాలకు గోడ ఉంది. చెంప కణాలకు లేదు. ఇది 8వ తరగతి తేడా.",
      "प्याज छिलके की कोशिकाओं में भित्ति है। गाल की कोशिकाओं में नहीं। यही कक्षा 8 का अंतर है।",
    ),
    questions: [
      q(
        ["The basic structural unit of living organisms is the", "జీవుల మూల నిర్మాణ యూనిట్", "जीवों की मूल संरचना इकाई"],
        [
          ["cell", "కణం", "कोशिका"],
          ["tissue only", "కణజాలం మాత్రమే", "केवल ऊतक"],
          ["organ only", "అవయవం మాత్రమే", "केवल अंग"],
        ],
        ["Cells assemble like bricks to build the body.", "కణాలు ఇటుకల్లా కలిసి శరీరం నిర్మిస్తాయి.", "कोशिकाएँ ईंटों की तरह जुड़कर शरीर बनाती हैं।"],
      ),
      q(
        ["A cell wall is present in", "కణగోడ ఉండేది", "कोशिका भित्ति होती है"],
        [
          ["plant cells", "మొక్క కణాల్లో", "पादप कोशिकाओं में"],
          ["animal cells only", "జంతు కణాల్లో మాత్రమే", "केवल जंतु कोशिकाओं में"],
          ["neither", "ఏదీ కాదు", "किसी में नहीं"],
        ],
        ["Plant cells have a rigid wall outside the membrane.", "మొక్క కణాలకు పొర బయట గట్టి గోడ ఉంది.", "पादप कोशिका में झिल्ली के बाहर कठोर भित्ति होती है।"],
      ),
      q(
        ["Chloroplasts help plants to", "క్లోరోప్లాస్ట్‌లు మొక్కలకు సహాయం", "क्लोरोप्लास्ट पौधों की मदद करते हैं"],
        [
          ["make food", "ఆహారం తయారు చేయడం", "भोजन बनाना"],
          ["walk", "నడవడం", "चलना"],
          ["hear sound", "ధ్వని వినడం", "आवाज़ सुनना"],
        ],
        ["Chloroplasts hold chlorophyll for photosynthesis.", "క్లోరోప్లాస్ట్‌ల్లో క్లోరోఫిల్ ఉంది.", "क्लोरोप्लास्ट में प्रकाश-संश्लेषण के लिए क्लोरोफिल होता है।"],
      ),
      q(
        ["Both plant and animal cells have a", "మొక్క, జంతు కణాలకు ఉన్నది", "पादप और जंतु दोनों में होता है"],
        [
          ["nucleus", "కేంద్రకం", "केंद्रक"],
          ["cell wall", "కణగోడ", "कोशिका भित्ति"],
          ["chloroplast", "క్లోరోప్లాస్ట్", "क्लोरोप्लास्ट"],
        ],
        ["The nucleus controls the cell in both types.", "రెండింటిలోనూ కేంద్రకం నియంత్రిస్తుంది.", "दोनों में केंद्रक कोशिका को नियंत्रित करता है।"],
      ),
    ],
    controls: {
      plant: L("Plant cell", "మొక్క కణం", "पादप कोशिका"),
      animal: L("Animal cell", "జంతు కణం", "जंतु कोशिका"),
      wall: L("Cell wall", "కణగోడ", "कोशिका भित्ति"),
      membrane: L("Cell membrane", "కణపొర", "कोशिका झिल्ली"),
      nucleus: L("Nucleus", "కేంద్రకం", "केंद्रक"),
      chloro: L("Chloroplast", "క్లోరోప్లాస్ట్", "क्लोरोप्लास्ट"),
      kind: L("Cell type", "కణ రకం", "कोशिका प्रकार"),
    },
    explains: {
      plant: L("Green chloroplasts and a firm wall show a plant cell.", "ఆకుపచ్చ క్లోరోప్లాస్ట్, గట్టి గోడ = మొక్క కణం.", "हरे क्लोरोप्लास्ट और कठोर भित्ति = पादप कोशिका।"),
      animal: L("No wall and no chloroplasts — this is an animal cell.", "గోడ లేదు, క్లోరోప్లాస్ట్ లేవు — జంతు కణం.", "भित्ति और क्लोरोप्लास्ट नहीं — जंतु कोशिका।"),
    },
  },
  microbes: {
    title: L("Tiny friends and foes", "చిన్న మిత్రులు, శత్రువులు", "छोटे मित्र और शत्रु"),
    chapter: L("Microorganisms: friend and foe", "సూక్ష్మజీవులు: మిత్రులు, శత్రువులు", "सूक्ष्मजीव: मित्र और शत्रु"),
    hook: L("Some microbes help us. Some make us sick.", "కొన్ని సూక్ష్మజీవులు సహాయం. కొన్ని జబ్బు.", "कुछ सूक्ष्मजीव मदद करते हैं। कुछ बीमार करते हैं।"),
    job: L("Sort useful microbes from harmful ones.", "ఉపయోగకరమైనవి, హానికరమైనవి వేరు చేయండి.", "उपयोगी और हानिकारक सूक्ष्मजीव अलग करें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("Curd setting uses which helpful microbe idea?", "పెరుగు పెట్టడంలో సహాయపడే ఆలోచన ఏది?", "दही जमाने में कौन-सा उपयोगी सूक्ष्मजीव विचार है?"),
    predictNow: L("Microbes are too small to see without a microscope.", "సూక్ష్మజీవులు సూక్ష్మదర్శిని లేకుండా కనిపించవు.", "सूक्ष्मजीव सूक्ष्मदर्शी बिना दिखते नहीं।"),
    predictGroup: L("Which is a useful microbe use?", "ఉపయోగకరమైన ఉపయోగం ఏది?", "उपयोगी उपयोग कौन सा है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Tap a friend microbe, then a foe microbe. Watch the labels change.", "మిత్రుడు సూక్ష్మజీవి నొక్కండి, తర్వాత శత్రువు. లేబుళ్లు మారడం చూడండి.", "मित्र सूक्ष्मजीव दबाएँ, फिर शत्रु। लेबल बदलते देखें।"),
    need: L("Explore one friend and one foe.", "ఒక మిత్రుడు, ఒక శత్రువు చూడండి.", "एक मित्र और एक शत्रु देखें।"),
    proveKicker: L("Friends cook. Foes infect.", "మిత్రులు వంట. శత్రువులు అంటు.", "मित्र पकाते हैं। शत्रु संक्रमण करते हैं।"),
    proveBody: L(
      "Lactobacillus helps set curd. Yeast helps bread rise. Pathogens like some bacteria and viruses cause diseases. Clean water and vaccines protect us.",
      "లాక్టోబాసిల్లస్ పెరుగు పెట్టుతుంది. ఈస్ట్ రొట్టె పొంగిస్తుంది. కొన్ని బ్యాక్టీరియా, వైరస్‌లు జబ్బు చేస్తాయి. శుభ్రమైన నీరు, టీకాలు రక్షిస్తాయి.",
      "लैक्टोबैसिलस दही जमाता है। यीस्ट रोटी फूलती है। कुछ जीवाणु और विषाणु रोग करते हैं। स्वच्छ जल और टीके बचाते हैं।",
    ),
    formula: L("Useful microbes → food · Harmful microbes → disease", "ఉపయోగం → ఆహారం · హాని → జబ్బు", "उपयोगी → भोजन · हानिकारक → रोग"),
    doneBody: L(
      "Microbes can be friends in food and medicine, or foes when they spread infection.",
      "సూక్ష్మజీవులు ఆహారం, మందుల్లో మిత్రులు కావచ్చు; అంటువ్యాధుల్లో శత్రువులు.",
      "सूक्ष्मजीव भोजन और दवा में मित्र हो सकते हैं; संक्रमण में शत्रु।",
    ),
    questions: [
      q(
        ["Curd is set with the help of", "పెరుగు పెట్టడానికి సహాయం", "दही जमाने में मदद"],
        [
          ["Lactobacillus", "లాక్టోబాసిల్లస్", "लैक्टोबैसिलस"],
          ["mosquitoes", "దోమలు", "मच्छर"],
          ["plastic", "ప్లాస్టిక్", "प्लास्टिक"],
        ],
        ["Lactobacillus is a useful bacterium in milk.", "లాక్టోబాసిల్లస్ పాల్లో ఉపయోగకరం.", "लैक्टोबैसिलस दूध में उपयोगी जीवाणु है।"],
      ),
      q(
        ["Yeast is used to", "ఈస్ట్ ఉపయోగం", "यीस्ट का उपयोग"],
        [
          ["make bread rise", "రొట్టె పొంగించడం", "रोटी फूलाना"],
          ["make iron", "ఇనుము తయారు", "लोहा बनाना"],
          ["make glass", "గాజు తయారు", "काँच बनाना"],
        ],
        ["Yeast releases gas that makes dough swell.", "ఈస్ట్ వాయువు విడుదల చేసి పిండి పొంగిస్తుంది.", "यीस्ट गैस छोड़कर आटा फुलाती है।"],
      ),
      q(
        ["Harmful microbes that cause disease are called", "జబ్బు చేసే సూక్ష్మజీవులు", "रोग करने वाले सूक्ष्मजीव"],
        [
          ["pathogens", "వ్యాధికారకాలు", "रोगजनक"],
          ["fertilisers", "ఎరువులు", "उर्वरक"],
          ["mirrors", "అద్దాలు", "दर्पण"],
        ],
        ["Pathogens invade the body and cause infection.", "వ్యాధికారకాలు శరీరంలోకి వచ్చి అంటు చేస్తాయి.", "रोगजनक शरीर में घुसकर संक्रमण करते हैं।"],
      ),
      q(
        ["A way to stop harmful microbes in drinking water is", "తాగునీటిలో హానికర సూక్ష్మజీవులను ఆపే మార్గం", "पेयजल में हानिकारक सूक्ष्मजीव रोकने का तरीका"],
        [
          ["boil or purify water", "నీరు మరగబెట్టడం / శుద్ధి", "पानी उबालना / शुद्ध करना"],
          ["add dust", "దుమ్ము కలపడం", "धूल मिलाना"],
          ["keep it open always", "ఎప్పుడూ తెరిచి ఉంచడం", "हमेशा खुला रखना"],
        ],
        ["Heat and clean filters kill or remove many microbes.", "వేడి, శుభ్రమైన ఫిల్టర్లు చాలా సూక్ష్మజీవులను తొలగిస్తాయి.", "गर्मी और साफ फिल्टर कई सूक्ष्मजीव हटाते हैं।"],
      ),
    ],
    controls: {
      yogurt: L("Curd / Lactobacillus", "పెరుగు / లాక్టోబాసిల్లస్", "दही / लैक्टोबैसिलस"),
      yeast: L("Yeast / bread", "ఈస్ట్ / రొట్టె", "यीस्ट / रोटी"),
      flu: L("Disease germ", "జబ్బు కారకం", "रोगाणु"),
      friend: L("Friend", "మిత్రుడు", "मित्र"),
      foe: L("Foe", "శత్రువు", "शत्रु"),
      role: L("Role", "పాత్ర", "भूमिका"),
    },
    explains: {
      friend: L("This microbe helps make food or medicine.", "ఈ సూక్ష్మజీవి ఆహారం లేదా మందులకు సహాయం.", "यह सूक्ष्मजीव भोजन या दवा में मदद करता है।"),
      foe: L("This microbe can cause disease if it spreads.", "ఇది వ్యాపిస్తే జబ్బు చేయవచ్చు.", "यह फैलकर रोग कर सकता है।"),
    },
  },
  crops: {
    title: L("From seed to store", "విత్తనం నుంచి నిల్వ వరకు", "बीज से भंडार तक"),
    chapter: L("Crop production and management", "పంట ఉత్పత్తి, నిర్వహణ", "फसल उत्पादन और प्रबंधन"),
    hook: L("Crops need care in steps — prepare, sow, water, protect, harvest.", "పంటకు దశలు — సిద్ధం, విత్తు, నీరు, రక్షణ, కోత.", "फसल के चरण — तैयारी, बुआई, पानी, सुरक्षा, कटाई।"),
    job: L("Walk through the main crop care steps in order.", "పంట సంరక్షణ దశలను క్రమంలో చూడండి.", "फसल देखभाल के चरण क्रम से देखें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("Before sowing seeds, farmers usually", "విత్తనాలు వేయడానికి ముందు రైతులు సాధారణంగా", "बीज बोने से पहले किसान आमतौर पर"),
    predictNow: L("Food grains come from carefully managed crops.", "ఆహార ధాన్యాలు జాగ్రత్తగా పెంచిన పంటల నుంచి.", "अनाज सावधानी से उगाई फसलों से आता है।"),
    predictGroup: L("What comes first?", "ముందు ఏమి?", "पहले क्या आता है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Move the crop step slider from soil prep to harvest.", "పంట దశ స్లైడర్‌ను నేల సిద్ధం నుంచి కోత వరకు జరపండి.", "फसल चरण स्लाइडर को मिट्टी तैयारी से कटाई तक ले जाएँ।"),
    need: L("Visit early steps and the harvest step.", "మొదటి దశలు, కోత దశ చూడండి.", "शुरुआती चरण और कटाई चरण देखें।"),
    proveKicker: L("Order matters", "క్రమం ముఖ్యం", "क्रम ज़रूरी है"),
    proveBody: L(
      "Soil is prepared, seeds are sown, crops are irrigated and protected from weeds and pests, then harvested and stored safely.",
      "నేల సిద్ధం, విత్తనాలు, నీరు, కలుపు/పురుగు రక్షణ, తర్వాత కోత, సురక్షిత నిల్వ.",
      "मिट्टी तैयार, बीज बोए, सिंचाई व खरपतवार/कीट सुरक्षा, फिर कटाई और सुरक्षित भंडारण।",
    ),
    formula: L("Prepare → Sow → Water → Protect → Harvest → Store", "సిద్ధం → విత్తు → నీరు → రక్షణ → కోత → నిల్వ", "तैयारी → बुआई → पानी → सुरक्षा → कटाई → भंडार"),
    doneBody: L(
      "Skipping irrigation or pest care lowers yield. Good storage stops grain loss.",
      "నీరు లేదా పురుగు సంరక్షణ వదిలితే దిగుబడి తగ్గుతుంది. మంచి నిల్వ నష్టం ఆపుతుంది.",
      "सिंचाई या कीट सुरक्षा छोड़ने से पैदावार गिरती है। अच्छा भंडारण नुकसान रोकता है।",
    ),
    questions: [
      q(
        ["Ploughing mainly helps to", "దున్నడం ప్రధానంగా సహాయం", "जुताई मुख्यतः मदद करती है"],
        [
          ["loosen and aerate the soil", "నేలను సడలించి గాలి ఇవ్వడం", "मिट्टी ढीली और हवादार बनाना"],
          ["make plastic", "ప్లాస్టిక్ తయారు", "प्लास्टिक बनाना"],
          ["stop sunlight", "సూర్యకాంతి ఆపడం", "धूप रोकना"],
        ],
        ["Loose soil helps roots grow and water soak in.", "సడలిన నేల వేర్లు, నీరు సాయపడతాయి.", "ढीली मिट्टी जड़ों और पानी में मदद करती है।"],
      ),
      q(
        ["Irrigation means", "నీటిపారుదల అంటే", "सिंचाई का अर्थ"],
        [
          ["supplying water to crops", "పంటలకు నీరు ఇవ్వడం", "फसलों को पानी देना"],
          ["cutting all plants", "అన్ని మొక్కలు కోయడం", "सभी पौधे काटना"],
          ["removing soil", "నేల తొలగించడం", "मिट्टी हटाना"],
        ],
        ["Crops need water at the right times.", "పంటలకు సరైన సమయంలో నీరు కావాలి.", "फसलों को सही समय पर पानी चाहिए।"],
      ),
      q(
        ["Weeds are unwanted plants that", "కలుపు మొక్కలు", "खरपतवार वे अवांछित पौधे हैं जो"],
        [
          ["compete with crops for food, water, light", "పంటతో ఆహారం, నీరు, కాంతి కోసం పోటీ", "फसल से भोजन, पानी, प्रकाश के लिए स्पर्धा करते हैं"],
          ["always help the crop", "ఎప్పుడూ పంటకు సహాయం", "हमेशा फसल की मदद करते हैं"],
          ["are made of metal", "లోహంతో తయారు", "धातु के बने होते हैं"],
        ],
        ["Weeding removes competitors so the crop grows better.", "కలుపు తీయడం పంటకు స్థలం ఇస్తుంది.", "निराई से फसल को जगह मिलती है।"],
      ),
      q(
        ["After harvest, grain is stored to", "కోత తర్వాత ధాన్యం నిల్వ", "कटाई के बाद अनाज भंडारण"],
        [
          ["protect it from moisture, pests, and spoilage", "తేమ, పురుగులు, చెడిపోవడం నుంచి రక్షణ", "नमी, कीट और खराब होने से बचाना"],
          ["make it wetter", "మరింత తడి చేయడం", "और गीला करना"],
          ["throw it away", "పారేయడం", "फेंक देना"],
        ],
        ["Dry, clean storage keeps food safe for months.", "పొడి, శుభ్ర నిల్వ ఆహారం నెలలు సురక్షితం.", "सूखा साफ भंडारण भोजन महीनों सुरक्षित रखता है।"],
      ),
    ],
    controls: {
      step: L("Crop step", "పంట దశ", "फसल चरण"),
      prepare: L("Prepare soil", "నేల సిద్ధం", "मिट्टी तैयार"),
      sow: L("Sow seeds", "విత్తనాలు", "बीज बोना"),
      water: L("Irrigate", "నీటిపారుదల", "सिंचाई"),
      protect: L("Protect crop", "పంట రక్షణ", "फसल सुरक्षा"),
      harvest: L("Harvest", "కోత", "कटाई"),
      store: L("Store", "నిల్వ", "भंडारण"),
    },
    explains: {
      early: L("Early steps get the field ready for strong growth.", "మొదటి దశలు పొలాన్ని బలమైన పెరుగుదలకు సిద్ధం చేస్తాయి.", "शुरुआती चरण खेत को मजबूत वृद्धि के लिए तैयार करते हैं।"),
      late: L("Harvest and store carefully so food is not lost.", "కోత, నిల్వ జాగ్రత్తగా — ఆహారం వృధా కాకుండా.", "कटाई और भंडारण सावधानी से — भोजन बर्बाद न हो।"),
    },
  },
  reproduce: {
    title: L("Egg to frog", "గుడ్డు నుంచి కప్ప", "अंडे से मेंढक"),
    chapter: L("Reproduction in animals", "జంతువుల్లో ప్రత్యుత్పత్తి", "जंतुओं में जनन"),
    hook: L("Many animals grow through life stages after fertilisation.", "ఫలదీకరణ తర్వాత చాలా జంతువులు దశల్లో పెరుగుతాయి.", "निषेचन के बाद कई जंतु चरणों में बढ़ते हैं।"),
    job: L("Move through the frog life cycle stages.", "కప్ప జీవిత చక్ర దశలు చూడండి.", "मेंढक जीवन चक्र के चरण देखें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("A tadpole grows into a", "టాడ్‌పోల్ పెరిగి అవుతుంది", "टैडपोल बढ़कर बनता है"),
    predictNow: L("Reproduction creates new individuals of the same kind.", "ప్రత్యుత్పత్తి అదే జాతి కొత్త జీవులను సృష్టిస్తుంది.", "जनन उसी प्रकार के नए जीव बनाता है।"),
    predictGroup: L("What comes after the tadpole?", "టాడ్‌పోల్ తర్వాత ఏమి?", "टैडपोल के बाद क्या?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Slide from eggs to tadpole to young frog to adult.", "గుడ్లు → టాడ్‌పోల్ → చిన్న కప్ప → పెద్ద కప్ప స్లైడ్ చేయండి.", "अंडे → टैडपोल → छोटा मेंढक → वयस्क स्लाइड करें।"),
    need: L("See the egg stage and the adult frog stage.", "గుడ్డు దశ, పెద్ద కప్ప దశ చూడండి.", "अंडा चरण और वयस्क मेंढक चरण देखें।"),
    proveKicker: L("Life cycle", "జీవిత చక్రం", "जीवन चक्र"),
    proveBody: L(
      "In frogs, fertilised eggs hatch into tadpoles that live in water, then grow legs and lungs to become frogs that can live on land.",
      "కప్పల్లో ఫలదీకరణ గుడ్లు టాడ్‌పోల్‌లుగా పొదుగుతాయి; తర్వాత కాళ్లు, ఊపిరితిత్తులు వచ్చి నేలపైనా బతికే కప్పలు అవుతాయి.",
      "मेंढकों में निषेचित अंडे टैडपोल बनते हैं; फिर पैर और फेफड़े आकर स्थल पर रहने वाले मेंढक बनते हैं।",
    ),
    formula: L("Eggs → Tadpole → Young frog → Adult", "గుడ్లు → టాడ్‌పోల్ → చిన్న కప్ప → పెద్ద కప్ప", "अंडे → टैडपोल → छोटा मेंढक → वयस्क"),
    doneBody: L(
      "Sexual reproduction joins male and female gametes. The frog cycle shows growth after that.",
      "లైంగిక ప్రత్యుత్పత్తిలో మగ, ఆడ గామేట్లు కలుస్తాయి. కప్ప చక్రం ఆ తర్వాతి పెరుగుదల చూపుతుంది.",
      "लैंगिक जनन में नर और मादा युग्मक मिलते हैं। मेंढक चक्र उसके बाद की वृद्धि दिखाता है।",
    ),
    questions: [
      q(
        ["Fertilisation is the joining of", "ఫలదీకరణ అంటే కలవడం", "निषेचन का अर्थ है मिलना"],
        [
          ["male and female gametes", "మగ, ఆడ గామేట్లు", "नर और मादा युग्मक"],
          ["two rocks", "రెండు రాళ్లు", "दो पत्थर"],
          ["two metals", "రెండు లోహాలు", "दो धातुएँ"],
        ],
        ["A zygote forms when gametes fuse.", "గామేట్లు కలిస్తే జైగోట్ ఏర్పడుతుంది.", "युग्मक मिलने पर युग्मनज बनता है।"],
      ),
      q(
        ["A tadpole usually lives in", "టాడ్‌పోల్ సాధారణంగా ఉండేది", "टैडपोल आमतौर पर रहता है"],
        [
          ["water", "నీటిలో", "पानी में"],
          ["dry desert sand only", "పొడి ఎడారి ఇసుకలో మాత్రమే", "केवल सूखी रेत में"],
          ["inside a rock", "రాయి లోపల", "पत्थर के अंदर"],
        ],
        ["Early frog stages are aquatic.", "కప్ప మొదటి దశలు నీటిలో ఉంటాయి.", "मेंढक के प्रारंभिक चरण जलीय होते हैं।"],
      ),
      q(
        ["Animals that lay eggs are called", "గుడ్లు పెట్టే జంతువులు", "अंडे देने वाले जंतु"],
        [
          ["oviparous", "అండజాలు", "अंडप्रजक"],
          ["only plants", "మొక్కలు మాత్రమే", "केवल पौधे"],
          ["machines", "యంత్రాలు", "मशीनें"],
        ],
        ["Frogs and many birds are oviparous.", "కప్పలు, చాలా పక్షులు అండజాలు.", "मेंढक और कई पक्षी अंडप्रजक हैं।"],
      ),
      q(
        ["The young of a frog that looks different from the adult is a", "పెద్ద కప్ప కంటే వేరుగా కనిపించే చిన్నది", "वयस्क से अलग दिखने वाला मेंढक का बच्चा"],
        [
          ["tadpole", "టాడ్‌పోల్", "टैडपोल"],
          ["seed", "విత్తనం", "बीज"],
          ["leaf", "ఆకు", "पत्ती"],
        ],
        ["Metamorphosis changes the tadpole into a frog.", "మెటామార్ఫోసిస్ టాడ్‌పోల్‌ను కప్పగా మార్చుతుంది.", "रूपांतरण टैडपोल को मेंढक बनाता है।"],
      ),
    ],
    controls: {
      stage: L("Life stage", "జీవిత దశ", "जीवन चरण"),
      eggs: L("Eggs", "గుడ్లు", "अंडे"),
      tadpole: L("Tadpole", "టాడ్‌పోల్", "टैडपोल"),
      young: L("Young frog", "చిన్న కప్ప", "छोटा मेंढक"),
      adult: L("Adult frog", "పెద్ద కప్ప", "वयस्क मेंढक"),
    },
    explains: {
      water: L("Eggs and tadpoles need water.", "గుడ్లు, టాడ్‌పోల్‌లకు నీరు కావాలి.", "अंडे और टैडपोल को पानी चाहिए।"),
      land: L("Adult frogs can live on land and in water.", "పెద్ద కప్పలు నేలపైనా నీటిలోనూ ఉంటాయి.", "वयस्क मेंढक स्थल और जल दोनों में रह सकते हैं।"),
    },
  },
  conserve: {
    title: L("Save the green", "పచ్చదనం కాపాడండి", "हरियाली बचाएँ"),
    chapter: L("Conservation of plants and animals", "మొక్కలు, జంతువుల సంరక్షణ", "पौधों और जंतुओं का संरक्षण"),
    hook: L("Forests and wildlife need protection from cutting and hunting.", "అడవులు, వన్యప్రాణులు నరికివేత, వేట నుంచి రక్షణ కావాలి.", "वन और वन्यजीव कटाई व शिकार से सुरक्षा चाहते हैं।"),
    job: L("Raise forest cover and wildlife safety.", "అటవీ కవర్, వన్యప్రాణి రక్షణ పెంచండి.", "वन आवरण और वन्य सुरक्षा बढ़ाएँ।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("A protected forest area for wildlife is called a", "వన్యప్రాణుల కోసం రక్షిత అడవి ప్రాంతం", "वन्यजीवों के लिए सुरक्षित वन क्षेत्र कहलाता है"),
    predictNow: L("Biodiversity means many kinds of plants and animals living together.", "జీవవైవిధ్యం అంటే అనేక రకాల మొక్కలు, జంతువులు కలిసి ఉండటం.", "जैव विविधता का अर्थ है कई प्रकार के पौधे और जंतु साथ रहना।"),
    predictGroup: L("What protects wild animals?", "అడవి జంతువులను ఏది కాపాడుతుంది?", "जंगली जानवरों की रक्षा क्या करती है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करకే देखो"),
    testBody: L("Increase trees and protection. Watch animals return to the forest.", "చెట్లు, రక్షణ పెంచండి. జంతువులు అడవికి తిరిగి రావడం చూడండి.", "पेड़ और सुरक्षा बढ़ाएँ। जानवर जंगल लौटते देखें।"),
    need: L("Make a weak forest, then a strong protected forest.", "బలహీన అడవి, తర్వాత బలమైన రక్షిత అడవి చూపించండి.", "कमजोर जंगल, फिर मजबूत सुरक्षित जंगल दिखाएँ।"),
    proveKicker: L("Protect = keep life", "రక్షణ = జీవం ఉంచడం", "सुरक्षा = जीवन बचाना"),
    proveBody: L(
      "Deforestation removes homes for animals and plants. Sanctuaries, national parks, and planting trees help conserve biodiversity.",
      "అటవీ నిర్మూలన జంతువులు, మొక్కల నివాసాలు తీసేస్తుంది. అభయారణ్యాలు, జాతీయ ఉద్యానవనాలు, చెట్లు నాటడం జీవవైవిధ్యం కాపాడతాయి.",
      "वन कटाई पौधों-जंतुओं के घर मिटाती है। अभयारण्य, राष्ट्रीय उद्यान और वृक्षारोपण जैव विविधता बचाते हैं।",
    ),
    formula: L("More trees + protection → safer wildlife", "ఎక్కువ చెట్లు + రక్షణ → సురక్షిత వన్యప్రాణులు", "अधिक पेड़ + सुरक्षा → सुरक्षित वन्यजीव"),
    doneBody: L(
      "Red Data Book lists threatened species. Our care keeps ecosystems alive.",
      "రెడ్ డేటా బుక్ ప్రమాదంలో ఉన్న జాతులను జాబితా చేస్తుంది. మన జాగ్రత్త పర్యావరణ వ్యవస్థను బతికిస్తుంది.",
      "रेड डेटा बुक संकटग्रस्त प्रजातियाँ सूचीबद्ध करती है। हमारी देखभाल पारिस्थितिकी तंत्र बचाती है।",
    ),
    questions: [
      q(
        ["Cutting forests on a large scale is called", "అడవులు పెద్ద ఎత్తున నరకడం", "बड़े पैमाने पर वन काटना"],
        [
          ["deforestation", "అటవీ నిర్మూలన", "वनोन्मूलन"],
          ["irrigation", "నీటిపారుదల", "सिंचाई"],
          ["evaporation", "ఆవిరి", "वाष्पीकरण"],
        ],
        ["Deforestation harms climate, soil, and wildlife.", "అటవీ నిర్మూలన వాతావరణం, నేల, వన్యప్రాణులకు హాని.", "वनोन्मूलन जलवायु, मिट्टी और वन्यजीवों को नुकसान पहुँचाता है।"],
      ),
      q(
        ["A place where wild animals are protected is a", "అడవి జంతువులు రక్షించబడే స్థలం", "जहाँ जंगली जानवर सुरक्षित रहते हैं वह"],
        [
          ["wildlife sanctuary / national park", "అభయారణ్యం / జాతీయ ఉద్యానవనం", "वन्यजीव अभयारण्य / राष्ट्रीय उद्यान"],
          ["factory only", "ఫ్యాక్టరీ మాత్రమే", "केवल कारखाना"],
          ["parking lot", "పార్కింగ్", "पार्किंग"],
        ],
        ["Protected areas limit hunting and habitat loss.", "రక్షిత ప్రాంతాలు వేట, నివాస నష్టం తగ్గిస్తాయి.", "सुरक्षित क्षेत्र शिकार और आवास नुकसान घटाते हैं।"],
      ),
      q(
        ["Biodiversity means", "జీవవైవిధ్యం అంటే", "जैव विविधता का अर्थ"],
        [
          ["variety of living organisms", "జీవుల వైవిధ్యం", "जीवों की विविधता"],
          ["only one plant type", "ఒకే మొక్క రకం", "केवल एक पौधा प्रकार"],
          ["only rocks", "రాళ్లు మాత్రమే", "केवल पत्थर"],
        ],
        ["Many species together make a rich ecosystem.", "అనేక జాతులు కలిసి సమృద్ధి పర్యావరణం.", "कई प्रजातियाँ मिलकर समृद्ध पारिस्थितिकी तंत्र बनाती हैं।"],
      ),
      q(
        ["Planting trees helps conservation by", "చెట్లు నాటడం సంరక్షణకు సహాయం", "पेड़ लगाने से संरक्षण में मदद"],
        [
          ["restoring habitat and green cover", "నివాసం, పచ్చదనం తిరిగి తేవడం", "आवास और हरियाली वापस लाना"],
          ["removing all animals", "అన్ని జంతువులు తొలగించడం", "सभी जानवर हटाना"],
          ["increasing smoke", "పొగ పెంచడం", "धुआँ बढ़ाना"],
        ],
        ["Reforestation gives homes and cleaner air.", "పునరాటవీకరణ నివాసాలు, శుభ్రమైన గాలి ఇస్తుంది.", "पुनर्वनन घर और स्वच्छ हवा देता है।"],
      ),
    ],
    controls: {
      trees: L("Trees", "చెట్లు", "पेड़"),
      protect: L("Protection", "రక్షణ", "सुरक्षा"),
      wildlife: L("Wildlife", "వన్యప్రాణులు", "वन्यजीव"),
      cover: L("Forest cover", "అటవీ కవర్", "वन आवरण"),
    },
    explains: {
      weak: L("Few trees and low protection — animals leave.", "తక్కువ చెట్లు, తక్కువ రక్షణ — జంతువులు వెళ్తాయి.", "कम पेड़, कम सुरक्षा — जानवर चले जाते हैं।"),
      strong: L("Dense trees and high protection — wildlife stays.", "ఎక్కువ చెట్లు, ఎక్కువ రక్షణ — వన్యప్రాణులు ఉంటాయి.", "घने पेड़ और ऊँची सुरक्षा — वन्यजीव रहते हैं।"),
    },
  },
  pollution: {
    title: L("Dirty air, dirty water", "మురికి గాలి, మురికి నీరు", "गंदी हवा, गंदा पानी"),
    chapter: L("Pollution of air and water", "గాలి, నీటి కాలుష్యం", "वायु और जल प्रदूषण"),
    hook: L("Smoke and dirty drains make air and water unsafe.", "పొగ, మురికి కాలువలు గాలి, నీరు అసురక్షితం చేస్తాయి.", "धुआँ और गंदे नाले हवा-पानी असुरक्षित बनाते हैं।"),
    job: L("Raise and lower pollution. Watch health risk change.", "కాలుష్యం పెంచి తగ్గించండి. ఆరోగ్య ప్రమాదం మారడం చూడండి.", "प्रदूषण बढ़ाएँ-घटाएँ। स्वास्थ्य जोखिम बदलता देखें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("Burning too many fuels in cities mainly increases", "నగరాల్లో ఎక్కువ ఇంధనం కాల్చడం ప్రధానంగా పెంచేది", "शहरों में अधिक ईंधन जलाने से मुख्यतः बढ़ता है"),
    predictNow: L("Pollution is adding harmful substances to air or water.", "కాలుష్యం అంటే గాలి లేదా నీటికి హానికర పదార్థాలు చేరడం.", "प्रदूषण का अर्थ है हवा या पानी में हानिकारक पदार्थ मिलना।"),
    predictGroup: L("What gets dirtier?", "ఏది మరింత మురికవుతుంది?", "क्या और गंदा होता है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Slide air smoke and water dirt up, then bring both down with clean actions.", "గాలి పొగ, నీటి మురికి పైకి జరపండి; తర్వాత శుభ్ర చర్యలతో రెండూ తగ్గించండి.", "हवा का धुआँ और पानी की गंदगी ऊपर ले जाएँ; फिर साफ कार्यों से दोनों घटाएँ।"),
    need: L("Show high pollution, then cleaner air and water.", "ఎక్కువ కాలుష్యం, తర్వాత శుభ్రమైన గాలి, నీరు చూపించండి.", "अधिक प्रदूषण, फिर स्वच्छ हवा-पानी दिखाएँ।"),
    proveKicker: L("Clean choices help", "శుభ్ర ఎంపికలు సహాయం", "साफ विकल्प मदद करते हैं"),
    proveBody: L(
      "Vehicle smoke, factory gases, and burning waste dirty the air. Sewage and chemicals dirty water. Filters, less smoke, and treating waste make them safer.",
      "వాహన పొగ, కర్మాగార వాయువులు, చెత్త కాల్చడం గాలిని మురికి చేస్తాయి. మురుగు, రసాయనాలు నీటిని మురికి చేస్తాయి. ఫిల్టర్లు, తక్కువ పొగ, శుద్ధి సురక్షితం చేస్తాయి.",
      "वाहन धुआँ, कारखाने की गैसें और कचरा जलाना हवा गंदा करते हैं। सीवेज और रसायन पानी गंदा करते हैं। फिल्टर, कम धुआँ और उपचार सुरक्षित बनाते हैं।",
    ),
    formula: L("Less smoke + treated water → healthier life", "తక్కువ పొగ + శుద్ధి నీరు → ఆరోగ్యం", "कम धुआँ + शोधित जल → स्वस्थ जीवन"),
    doneBody: L(
      "We share one air and one water cycle. Clean habits protect everyone.",
      "గాలి, నీటి చక్రం అందరి సొంతం. శుభ్ర అలవాట్లు అందరినీ కాపాడతాయి.",
      "हवा और जल चक्र सबके हैं। साफ आदतें सबकी रक्षा करती हैं।",
    ),
    questions: [
      q(
        ["Air pollution can cause", "గాలి కాలుష్యం వల్ల", "वायु प्रदूषण से हो सकता है"],
        [
          ["breathing problems", "ఊపిరి సమస్యలు", "साँस की समस्याएँ"],
          ["cleaner lungs always", "ఎప్పుడూ శుభ్రమైన ఊపిరితిత్తులు", "हमेशा साफ फेफड़े"],
          ["more oxygen automatically", "ఆటోమేటిక్‌గా ఎక్కువ ఆక్సిజన్", "अपने आप अधिक ऑक्सीजन"],
        ],
        ["Smoke and dust irritate the lungs.", "పొగ, దుమ్ము ఊపిరితిత్తులను బాధిస్తాయి.", "धुआँ और धूल फेफड़ों को परेशान करते हैं।"],
      ),
      q(
        ["Water polluted with sewage is unsafe because", "మురుగు కలిసిన నీరు అసురక్షితం ఎందుకంటే", "सीवेज मिला पानी असुरक्षित है क्योंकि"],
        [
          ["it can carry disease germs", "వ్యాధి కారకాలు ఉండవచ్చు", "उसमें रोगाणु हो सकते हैं"],
          ["it is always sweeter", "ఎప్పుడూ తీపి", "वह हमेशा मीठा होता है"],
          ["it makes stronger bones only", "ఎముకలు బలపడతాయి మాత్రమే", "केवल हड्डियाँ मजबूत करता है"],
        ],
        ["Pathogens in dirty water cause illness.", "మురికి నీటిలోని వ్యాధికారకాలు జబ్బు చేస్తాయి.", "गंदे पानी के रोगाणु बीमारी करते हैं।"],
      ),
      q(
        ["A way to reduce air pollution is", "గాలి కాలుష్యం తగ్గించే మార్గం", "वायु प्रदूषण घटाने का तरीका"],
        [
          ["use cleaner fuels / plant trees / less smoke", "శుభ్ర ఇంధనాలు / చెట్లు / తక్కువ పొగ", "स्वच्छ ईंधन / पेड़ / कम धुआँ"],
          ["burn more plastic", "ఎక్కువ ప్లాస్టిక్ కాల్చడం", "अधिक प्लास्टिक जलाना"],
          ["cut all trees", "అన్ని చెట్లు నరకడం", "सभी पेड़ काटना"],
        ],
        ["Less burning and more greenery clean the air.", "తక్కువ కాల్చడం, ఎక్కువ పచ్చదనం గాలిని శుభ్రం చేస్తాయి.", "कम जलाना और अधिक हरियाली हवा साफ करती है।"],
      ),
      q(
        ["Treating dirty water before releasing it is called", "మురికి నీటిని వదలడానికి ముందు శుద్ధి", "गंदा पानी छोड़ने से पहले शोधित करना"],
        [
          ["water treatment / purification", "నీటి శుద్ధి", "जल उपचार / शुद्धिकरण"],
          ["deforestation", "అటవీ నిర్మూలన", "वनोन्मूलन"],
          ["evaporation only", "ఆవిరి మాత్రమే", "केवल वाष्पीकरण"],
        ],
        ["Treatment removes many harmful substances.", "శుద్ధి చాలా హానికర పదార్థాలను తొలగిస్తుంది.", "उपचार कई हानिकारक पदार्थ हटाता है।"],
      ),
    ],
    controls: {
      smoke: L("Air smoke", "గాలి పొగ", "हवा का धुआँ"),
      dirty: L("Water dirt", "నీటి మురికి", "पानी की गंदगी"),
      risk: L("Health risk", "ఆరోగ్య ప్రమాదం", "स्वास्थ्य जोखिम"),
      air: L("Air", "గాలి", "हवा"),
      water: L("Water", "నీరు", "पानी"),
    },
    explains: {
      dirty: L("High smoke and dirty water raise health risk.", "ఎక్కువ పొగ, మురికి నీరు ఆరోగ్య ప్రమాదం పెంచుతాయి.", "अधिक धुआँ और गंदा पानी स्वास्थ्य जोखिम बढ़ाते हैं।"),
      clean: L("Cleaner air and water protect lungs and stomach.", "శుభ్రమైన గాలి, నీరు ఊపిరి, కడుపు కాపాడతాయి.", "स्वच्छ हवा-पानी फेफड़े और पेट बचाते हैं।"),
    },
  },
};

const CHOICE_TEXT: Record<BiologyLabId, [string, Trio][]> = {
  cell: [
    ["wall", ["cell wall", "కణగోడ", "कोशिका भित्ति"]],
    ["legs", ["legs", "కాళ్లు", "पैर"]],
    ["wings", ["wings", "రెక్కలు", "पंख"]],
    ["rootsOnly", ["only roots outside", "బయట వేర్లు మాత్రమే", "केवल बाहर जड़ें"]],
  ],
  microbes: [
    ["curd", ["making curd", "పెరుగు పెట్టడం", "दही जमाना"]],
    ["rustIron", ["rusting iron pots for fun", "సరదాగా ఇనుప కుండలు తుప్పు పట్టించడం", "मज़े के लिए लोहे के बर्तन जंग लगाना"]],
    ["breakGlass", ["breaking glass", "గాజు పగలగొట్టడం", "काँच तोड़ना"]],
    ["paintSky", ["painting the sky", "ఆకాశం పెయింట్ చేయడం", "आसमान रंगना"]],
  ],
  crops: [
    ["prepare", ["prepare the soil", "నేల సిద్ధం చేయడం", "मिट्टी तैयार करना"]],
    ["harvestFirst", ["harvest before sowing", "విత్తకముందే కోయడం", "बुआई से पहले कटाई"]],
    ["ignore", ["ignore the field forever", "పొలాన్ని ఎప్పటికీ విస్మరించడం", "खेत को हमेशा नज़रअंदाज़ करना"]],
    ["burnOnly", ["only burn the seeds", "విత్తనాలు కాల్చడం మాత్రమే", "केवल बीज जलाना"]],
  ],
  reproduce: [
    ["frog", ["frog", "కప్ప", "मेंढक"]],
    ["tree", ["tree", "చెట్టు", "पेड़"]],
    ["car", ["car", "కారు", "कार"]],
    ["stone", ["stone", "రాయి", "पत्थर"]],
  ],
  conserve: [
    ["sanctuary", ["wildlife sanctuary / national park", "అభయారణ్యం / జాతీయ ఉద్యానవనం", "वन्यजीव अभयारण्य / राष्ट्रीय उद्यान"]],
    ["market", ["busy market only", "రద్దీ మార్కెట్ మాత్రమే", "केवल व्यस्त बाज़ार"]],
    ["garage", ["car garage", "కారు గ్యారేజ్", "कार गैराज"]],
    ["kitchen", ["kitchen sink", "వంటగది సింక్", "रसोई सिंक"]],
  ],
  pollution: [
    ["air", ["air pollution", "గాలి కాలుష్యం", "वायु प्रदूषण"]],
    ["silence", ["complete silence forever", "శాశ్వత నిశ్శబ్దం", "हमेशा की खामोशी"]],
    ["gravity", ["gravity disappearing", "గురుత్వాకర్షణ మాయం", "गुरुत्वाकर्षण गायब"]],
    ["colours", ["all colours vanishing", "అన్ని రంగులు మాయం", "सभी रंग गायब"]],
  ],
};

for (const id of Object.keys(CHOICE_TEXT) as BiologyLabId[]) {
  for (const [key, text] of CHOICE_TEXT[id]) choice(key, text, BIOLOGY_LABS_COPY[id].choices);
}

export const BIOLOGY_CHOICES: Record<BiologyLabId, string[]> = {
  cell: ["wall", "legs", "wings", "rootsOnly"],
  microbes: ["curd", "rustIron", "breakGlass", "paintSky"],
  crops: ["prepare", "harvestFirst", "ignore", "burnOnly"],
  reproduce: ["frog", "tree", "car", "stone"],
  conserve: ["sanctuary", "market", "garage", "kitchen"],
  pollution: ["air", "silence", "gravity", "colours"],
};

export const BIOLOGY_CORRECT: Record<BiologyLabId, string> = {
  cell: "wall",
  microbes: "curd",
  crops: "prepare",
  reproduce: "frog",
  conserve: "sanctuary",
  pollution: "air",
};

export const BIOLOGY_QUIZ: Record<BiologyLabId, number[]> = {
  cell: [0, 0, 0, 0],
  microbes: [0, 0, 0, 0],
  crops: [0, 0, 0, 0],
  reproduce: [0, 0, 0, 0],
  conserve: [0, 0, 0, 0],
  pollution: [0, 0, 0, 0],
};

export const BIOLOGY_POSTERS: Record<BiologyLabId, string> = {
  cell: "/images/poster-cell.svg",
  microbes: "/images/poster-microbes.svg",
  crops: "/images/poster-crops.svg",
  reproduce: "/images/poster-reproduce.svg",
  conserve: "/images/poster-conserve.svg",
  pollution: "/images/poster-pollution.svg",
};
