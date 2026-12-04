import { L } from "./util";
import type { LabCopy, LabId } from "./types";
import { EXTRA_CHOICES, EXTRA_CORRECT, EXTRA_LABS, EXTRA_QUIZ } from "./i18n-extra";

export type { LabCopy };

export const shell = {
  series: L("Life Simulation Labs", "లైఫ్ సిమ్యులేషన్ ల్యాబ్స్", "लाइफ सिमुलेशन लैब्स"),
  brand: L("Class 8 Labs", "8వ తరగతి ల్యాబ్స్", "कक्षा 8 लैब्स"),
  classBand: L("Class 8", "8వ తరగతి", "कक्षा 8"),
  hubKicker: L("Six labs", "ఆరు ప్రయోగాలు", "छह प्रयोग"),
  hubTitle: L("Class 8 chemistry", "8వ తరగతి రసాయన శాస్త్రం", "कक्षा 8 रसायन"),
  hubLead: L(
    "Pick a lab. Guess, try it, read why, then answer 4 questions.",
    "ఒక ప్రయోగం ఎంచుకోండి. ఊహ, ప్రయత్నం, ఎందుకు, తర్వాత 4 ప్రశ్నలు.",
    "एक प्रयोग चुनें। अंदाज़, करके देखो, क्यों, फिर 4 प्रश्न।",
  ),
  homeTitle: L("Choose a subject", "ఒక సబ్జెక్టు ఎంచుకోండి", "एक विषय चुनें"),
  homeLead: L(
    "Pick a subject. Every lab walks you through Guess, Try it, Why, then a short quiz.",
    "ఒక సబ్జెక్టు ఎంచుకోండి. ప్రతి ప్రయోగం ఊహ, ప్రయత్నం, ఎందుకు, తర్వాత చిన్న క్విజ్.",
    "एक विषय चुनें। हर प्रयोग में अंदाज़, करके देखो, क्यों, फिर छोटी क्विज़।",
  ),
  allSubjects: L("All subjects", "అన్ని సబ్జెక్టులు", "सभी विषय"),
  subjectName: {
    chemistry: L("Chemistry", "రసాయన శాస్త్రం", "रसायन"),
    maths: L("Mathematics", "గణితం", "गणित"),
    physics: L("Physics", "భౌతిక శాస్త్రం", "भौतिकी"),
  },
  subjectLead: {
    chemistry: L(
      "Fibres, rust, metals, fuels, flame, and electric current.",
      "తంతువులు, తుప్పు, లోహాలు, ఇంధనాలు, మంట, విద్యుత్.",
      "रेशे, जंग, धातु, ईंधन, ज्वाला और विद्युत धारा।",
    ),
    maths: L(
      "Profit, interest, proportion, shapes, graphs, and powers.",
      "లాభం, వడ్డీ, అనుపాతం, ఆకారాలు, గ్రాఫులు, ఘాతాలు.",
      "लाभ, ब्याज, समानुपात, आकृतियाँ, ग्राफ और घातांक।",
    ),
    physics: L(
      "Pressure, friction, sound, light, charge, and speed.",
      "పీడనం, ఘర్షణ, ధ్వని, కాంతి, ఆవేశం, వేగం.",
      "दाब, घर्षण, ध्वनि, प्रकाश, आवेश और चाल।",
    ),
  },
  howTitle: L("How every lab works", "ప్రతి ప్రయోగం ఇలా నడుస్తుంది", "हर प्रयोग ऐसे चलता है"),
  how1: L("1. Guess — tap what you think will happen", "1. ఊహ — ఏమవుతుందో ఒకటి నొక్కండి", "1. अंदाज़ — क्या होगा, एक जवाब चुनें"),
  how2: L("2. Try it — press the buttons. Watch the 3D lab", "2. ప్రయత్నం — బటన్లు నొక్కి 3D చూడండి", "2. करके देखो — बटन दबाएँ, 3D देखें"),
  how3: L("3. Why — we explain the Class 8 idea", "3. ఎందుకు — 8వ తరగతి ఆలోచన చెబుతాం", "3. क्यों — कक्षा 8 का विचार समझाएँगे"),
  how4: L("4. Quiz — 4 questions. Then this lab is complete", "4. క్విజ్ — 4 ప్రశ్నలు. అప్పుడు ప్రయోగం complete", "4. क्विज़ — 4 प्रश्न। तब प्रयोग पूरा"),
  labsDone: L("{done} of {total} labs complete", "{total}లో {done} ప్రయోగాలు పూర్తి", "{total} में से {done} प्रयोग पूरे"),
  startHere: L("Start here", "ఇక్కడ మొదలు", "यहाँ से शुरू"),
  doNow: L("Do this now", "ఇప్పుడు ఇది చేయండి", "अभी यह करें"),
  yourJob: L("Your job", "మీ పని", "आपका काम"),
  tryList: L("Do these", "ఇవి చేయండి", "ये करो"),
  proofWait: L("Finish every job. Then the green button turns on.", "ప్రతి పని అయితే ఆకుపచ్చ బటన్ వస్తుంది.", "हर काम पूरा हो तो हरा बटन चलता है।"),
  proofGo: L("Nice! Press the green button to see why.", "బాగుంది! ఎందుకో చూడడానికి ఆకుపచ్చ బటన్ నొక్కండి.", "बहुत अच्छे! क्यों देखने के लिए हरा बटन दबाएँ।"),
  stepOf: L("Step {n} of 4 — {name}", "దశ {n} / 4 — {name}", "चरण {n} / 4 — {name}"),
  coachPredict: L("Tap one answer. Then press the green button.", "ఒక సమాధానం నొక్కి, ఆకుపచ్చ బటన్ నొక్కండి.", "एक जवाब चुनें। फिर हरा बटन दबाएँ।"),
  coachTest: L("Do every job in the list. Watch the 3D picture.", "జాబితాలోని ప్రతి పని చేయండి. 3D చిత్రం చూడండి.", "सूची का हर काम करें। 3D चित्र देखें।"),
  coachProve: L("Read why it happened. Then start 4 questions.", "ఎందుకు జరిగిందో చదవండి. తర్వాత 4 ప్రశ్నలు.", "क्यों हुआ, पढ़ें। फिर 4 प्रश्न शुरू करें।"),
  coachQuiz: L("Tap one answer, then Next. Four questions finish the lab.", "ఒక సమాధానం నొక్కి, తర్వాతి ప్రశ్న. 4 ప్రశ్నలు అయితే ప్రయోగం పూర్తి.", "एक जवाब चुनें, फिर अगला प्रश्न। 4 प्रश्न पूरे तो प्रयोग पूरा।"),
  coachDone: L("You finished all 4 steps. Marks are below. Open another lab.", "4 దశలు అయ్యాయి. మార్కులు కింద. ఇంకో ప్రయోగం తెరవండి.", "चारों चरण पूरे। अंक नीचे हैं। दूसरा प्रयोग खोलें।"),
  todos: {
    soak2: L("Soak cotton, then soak nylon", "పత్తి తడపండి, తర్వాత నైలాన్", "सूती भिगोएँ, फिर नायलॉन"),
    heat1: L("Heat one fibre", "ఒక తంతువు వేడి చేయండి", "एक रेशा गरम करें"),
    week: L("Slide days to 7", "రోజులను 7కి జరపండి", "दिन स्लाइडर 7 तक ले जाएँ"),
    yes: L("Dip zinc in the blue liquid", "నీలి ద్రావణంలో జింకు ముంచండి", "नीले घोल में जस्ता डुबाएँ"),
    no: L("Dip copper or silver in the blue liquid", "నీలిలో రాగి లేదా వెండి ముంచండి", "नीले में ताँबा या चाँदी डुबाएँ"),
    years: L("Slide years to 20", "ఏళ్లను 20కి జరపండి", "वर्ष स्लाइडर 20 तक ले जाएँ"),
    frac: L("Move tower heat to see two oils", "టవర్ వేడి మార్చి రెండు నూనెలు చూడండి", "टावर की गर्मी बदलकर दो तेल देखें"),
    zones: L("Measure inner, middle, and outer flame", "లోపలి, మధ్య, బయటి మంట కొలవండి", "भीतरी, मध्य, बाहरी ज्वाला नापें"),
    smother: L("Cover the flame until it goes out", "మంట ఆరేవరకు గాజు దించండి", "ज्वाला बुझने तक काँच नीचे करें"),
    conduct: L("Turn tester on in salt water", "ఉప్పు నీటిలో టెస్టర్ ఆన్ చేయండి", "नमक पानी में टेस्टर चालू करें"),
    insulate: L("Try oil or sugar water too", "నూనె లేదా చక్కెర నీరు కూడా చూడండి", "तेल या चीनी पानी भी आज़माएँ"),
    profit: L("Make a profit (selling price above cost)", "లాభం చూపించండి (అమ్మకం ధర > కొన్న ధర)", "लाभ दिखाएँ (विक्रय मूल्य > क्रय मूल्य)"),
    loss: L("Make a loss (selling price below cost)", "నష్టం చూపించండి (అమ్మకం ధర < కొన్న ధర)", "हानि दिखाएँ (विक्रय मूल्य < क्रय मूल्य)"),
    years3: L("Set time to 3 years or more", "కాలాన్ని 3 ఏళ్లు లేదా ఎక్కువ పెట్టండి", "समय 3 वर्ष या अधिक रखें"),
    rate8: L("Set the rate to 8% or more", "రేటును 8% లేదా ఎక్కువ పెట్టండి", "दर 8% या अधिक रखें"),
    direct: L("Try direct proportion", "అనులోమానుపాతం చూడండి", "सीधा समानुपात आज़माएँ"),
    inverse: L("Try inverse proportion", "విలోమానుపాతం చూడండి", "प्रतिलोम समानुपात आज़माएँ"),
    cube: L("Make a cube (all edges equal)", "ఘనం చేయండి (అన్ని అంచులు సమానం)", "घन बनाएँ (सभी किनारे बराबर)"),
    cuboid: L("Make a cuboid that is not a cube", "ఘనం కాని దీర్ఘఘనం చేయండి", "ऐसा घनाभ बनाएँ जो घन न हो"),
    slopeUp: L("Make the line climb (positive slope)", "రేఖ పైకి వెళ్లేలా చేయండి", "रेखा को ऊपर चढ़ाएँ (धनात्मक ढाल)"),
    slopeDown: L("Make the line fall (negative slope)", "రేఖ కిందకు వెళ్లేలా చేయండి", "रेखा को नीचे गिराएँ (ऋणात्मक ढाल)"),
    square: L("Make a square (power 2)", "వర్గం చేయండి (ఘాతం 2)", "वर्ग बनाएँ (घात 2)"),
    cubePow: L("Make a cube (power 3)", "ఘనం చేయండి (ఘాతం 3)", "घन बनाएँ (घात 3)"),
    wide: L("Use a wide area", "వెడల్పు వైశాల్యం వాడండి", "चौड़ा क्षेत्रफल चुनें"),
    sharp: L("Use a tiny area", "చిన్న వైశాల్యం వాడండి", "बहुत छोटा क्षेत्रफल चुनें"),
    ice: L("Try the ice surface", "మంచు తలం చూడండి", "बर्फ की सतह आज़माएँ"),
    sand: L("Try the sandpaper surface", "గరుకు కాగితం తలం చూడండి", "सैंडपेपर की सतह आज़माएँ"),
    loud: L("Make a loud sound", "బిగ్గరగా ధ్వని చేయండి", "तेज़ ध्वनि बनाएँ"),
    high: L("Make a high pitch", "ఎక్కువ శ్రుతి చేయండి", "ऊँचा तारत्व बनाएँ"),
    smallAng: L("Try a small angle (25° or less)", "చిన్న కోణం చూడండి (25° లేదా తక్కువ)", "छोटा कोण आज़माएँ (25° या कम)"),
    largeAng: L("Try a large angle (65° or more)", "పెద్ద కోణం చూడండి (65° లేదా ఎక్కువ)", "बड़ा कोण आज़माएँ (65° या अधिक)"),
    repel: L("Make both charges the same", "రెండు ఆవేశాలు ఒకేలా పెట్టండి", "दोनों आवेश एक जैसे करें"),
    attract: L("Make the charges opposite", "ఆవేశాలు వ్యతిరేకంగా పెట్టండి", "आवेश विपरीत करें"),
    fast: L("Make the speed at least 10 m/s", "వేగం కనీసం 10 m/s చేయండి", "चाल कम से कम 10 m/s करें"),
    slow: L("Make the speed 2 m/s or less", "వేగం 2 m/s లేదా తక్కువ చేయండి", "चाल 2 m/s या कम करें"),
  },
  back: L("All labs", "అన్ని ప్రయోగాలు", "सभी प्रयोग"),
  open: L("Start this lab", "ఈ ప్రయోగం మొదలు", "यह प्रयोग शुरू करें"),
  openAgain: L("Open again", "మళ్లీ తెరువు", "फिर खोलें"),
  notStarted: L("Not started", "మొదలుపెట్టలేదు", "शुरू नहीं"),
  inProgress: L("Keep going", "కొనసాగించండి", "जारी रखें"),
  doneBadge: L("Complete", "Complete", "पूरा"),
  steps: {
    predict: L("Guess", "ఊహ", "अंदाज़"),
    test: L("Try it", "ప్రయత్నం", "करके देखो"),
    prove: L("Why", "ఎందుకు", "क्यों"),
    quiz: L("Quiz", "క్విజ్", "प्रश्न"),
  },
  langNames: {
    en: L("EN", "EN", "EN"),
    te: L("తె", "తె", "తె"),
    hi: L("हि", "हि", "हि"),
  },
  langFull: {
    en: L("English", "English", "English"),
    te: L("తెలుగు", "తెలుగు", "తెలుగు"),
    hi: L("हिन्दी", "हिन्दी", "हिन्दी"),
  },
  webgl: L(
    "This browser could not start 3D graphics. The lesson continues with a flat picture.",
    "ఈ బ్రౌజర్‌లో 3D ప్రారంభం కాలేదు. పాఠం సాధారణ చిత్రంతో కొనసాగుతుంది.",
    "इस ब्राउज़र में 3D शुरू नहीं हो सका। पाठ सादे चित्र के साथ चलता है।",
  ),
  dragLook: L("Drag the picture to look around.", "చుట్టూ చూడడానికి చిత్రాన్ని లాగండి.", "चारों ओर देखने के लिए चित्र को खींचें।"),
  a11y: {
    canvas: L("Three-dimensional chemistry apparatus. Drag to look around.", "త్రిమితీయ రసాయన పరికరం. చుట్టూ చూడడానికి లాగండి.", "त्रिआयामी रसायन उपकरण। चारों ओर देखने के लिए खींचें।"),
    language: L("Language", "భాష", "भाषा"),
  },
  lock: L("Lock my guess", "ఊహ లాక్ చేయి", "अंदाज़ लॉक करें"),
  showProof: L("Show me why", "ఎందుకో చూపించు", "क्यों दिखाओ"),
  toQuiz: L("Start 4 questions", "4 ప్రశ్నలు మొదలు", "4 प्रश्न शुरू करें"),
  next: L("Next question", "తర్వాతి ప్రశ్న", "अगला प्रश्न"),
  submit: L("See my marks", "నా మార్కులు చూపించు", "मेरे अंक दिखाओ"),
  reset: L("Reset", "రీసెట్", "रीसेट"),
  retry: L("Try the lesson again", "పాఠం మళ్లీ ప్రయత్నించండి", "पाठ फिर से आज़माएँ"),
  correct: L("Correct", "సరైనది", "सही"),
  incorrect: L("Not quite", "ఇంకా కాదు", "पूरी तरह नहीं"),
  yourAnswer: L("Your answer", "మీ సమాధానం", "आपका उत्तर"),
  youPredicted: L("Your guess: {choice}.", "మీ ఊహ: {choice}.", "आपका अंदाज़: {choice}।"),
  right: L("Yes — your guess matches what you saw.", "అవును — మీ ఊహ చూసినదానితో సరిపోతుంది.", "हाँ — आपका अंदाज़ वही दिखा।"),
  wrong: L("The 3D lab showed something else. Read why below.", "3Dలో వేరే జరిగింది. కింద ఎందుకో చదవండి.", "3D में कुछ और हुआ। नीचे क्यों पढ़ें।"),
  quizKicker: L("Quiz", "క్విజ్", "प्रश्न"),
  quizProgress: L("Question {n} of {total}", "ప్రశ్న {n} / {total}", "प्रश्न {n} / {total}"),
  doneTitle: L("This lab is complete", "ఈ ప్రయోగం పూర్తి", "यह प्रयोग पूरा है"),
  labNum: L("Lab {n}", "ప్రయోగం {n}", "प्रयोग {n}"),
  againHub: L("Back to all labs", "అన్ని ప్రయోగాలకు", "सभी प्रयोगों पर जाएँ"),
};

const chemistryLabs = {
  fibres: {
    title: L("Thread and plastic", "దారం మరియు ప్లాస్టిక్", "धागा और प्लास्टिक"),
    chapter: L("Synthetic fibres and plastics", "సంశ్లేషిత తంతువులు, ప్లాస్టిక్", "संश्लेषित रेशे और प्लास्टिक"),
    hook: L(
      "Soak, stretch, and heat cotton, wool, nylon, and plastic. See which one is made for a rainy day.",
      "పత్తి, ఉన్ని, నైలాన్, ప్లాస్టిక్‌ను తడిపి, లాగి, వేడి చేయండి. వర్షానికి ఏది నిలుస్తుందో చూడండి.",
      "सूती, ऊन, नायलॉन और प्लास्टिक को भिगोएँ, खींचें, गरम करें। बारिश में कौन टिकता है, देखें।",
    ),
    job: L(
      "Find which cloth is best in rain — cotton or nylon.",
      "వర్షంలో ఏ బట్ట మంచిది — పత్తి లేదా నైలాన్.",
      "बारिश में कौन-सा कपड़ा बेहतर — सूती या नायलॉन।",
    ),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L(
      "A student is caught in the rain. Which fabric stays strong when wet and dries fastest?",
      "వర్షంలో తడిసిన విద్యార్థి. తడిగా ఉన్నప్పుడు బలంగా ఉండి త్వరగా ఎండేది ఏది?",
      "बारिश में भीग गया छात्र। गीला होने पर कौन-सा कपड़ा मज़बूत रहता है और जल्दी सूखता है?",
    ),
    predictNow: L(
      "Think of a raincoat. Which cloth still feels strong after rain?",
      "రెయిన్‌కోట్ ఆలోచించండి. వర్షం తర్వాత ఏ బట్ట బలంగా ఉంటుంది?",
      "रेनकोट सोचें। बारिश के बाद कौन-सा कपड़ा मज़बूत रहता है?",
    ),
    predictGroup: L("Which fabric for a rainy day?", "వర్షానికి ఏ వస్త్రం?", "बारिश के लिए कौन-सा कपड़ा?"),
    choices: {
      cotton: L("Cotton", "పత్తి", "सूती"),
      wool: L("Wool", "ఉన్ని", "ऊन"),
      nylon: L("Nylon", "నైలాన్", "नायलॉन"),
      paper: L("Newspaper", "వార్తాపత్రిక", "अखबार"),
      polyester: L("Polyester", "పాలిస్టర్", "पॉलिएस्टर"),
      plastic: L("Plastic", "ప్లాస్టిక్", "प्लास्टिक"),
    },
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L(
      "Do not tap the hanging cloth. Tap the Cotton picture below. Then press Soak in water.",
      "వేలాడే బట్ట నొక్కవద్దు. కింద పత్తి చిత్రం నొక్కండి. తర్వాత నీటిలో తడుపు నొక్కండి.",
      "लटके कपड़े पर न दबाएँ। नीचे सूती चित्र दबाएँ। फिर पानी में भिगोएँ दबाएँ।",
    ),
    need: L(
      "Soak two different fibres and heat-test one of them. The proof opens after that.",
      "రెండు వేరు తంతువులను తడపి ఒకదాన్ని వేడి పరీక్ష చేయండి. అప్పుడు నిరూపణ తెరుచుకుంటుంది.",
      "दो अलग रेशों को भिगोएँ और एक की ऊष्मा जाँच करें। तब प्रमाण खुलेगा।",
    ),
    proveKicker: L("Nylon wins in the rain", "వర్షంలో నైలాన్ గెలుస్తుంది", "बारिश में नायलॉन जीतता है"),
    proveBody: L(
      "Nylon is a synthetic fibre. It absorbs little water, so it stays strong in rain. Cotton soaks, swells, and dries slowly. Plastic is not a fibre — it is moulded, and it does not rot.",
      "నైలాన్ సంశ్లేషిత తంతువు. నీరు తక్కువ పీలుస్తుంది, కాబట్టి వర్షంలో బలంగా ఉంటుంది. పత్తి తడిసి ఉబ్బి నిదానంగా ఎండుతుంది. ప్లాస్టిక్ తంతువు కాదు — అచ్చు వేసినది, కుళ్లదు.",
      "नायलॉन संश्लेषित रेशा है। यह कम पानी सोखता है, इसलिए बारिश में मज़बूत रहता है। सूती भीगकर फूलता है और धीरे सूखता है। प्लास्टिक रेशा नहीं — ढाला जाता है, और सड़ता नहीं।",
    ),
    formula: L("Synthetic fibre ← small molecules joined in a chain", "సంశ్లేషిత తంతువు ← చిన్న అణువుల గొలుసు", "संश्लेषित रेशा ← छोटे अणुओं की शृंखला"),
    doneBody: L(
      "Rayon, nylon, polyester are synthetic. Plastics can be melted and reshaped (thermoplastics) or set hard once (thermosetting). They last — so we reuse and recycle.",
      "రేయాన్, నైలాన్, పాలిస్టర్ సంశ్లేషితం. ప్లాస్టిక్‌లు కరిగి మళ్లీ ఆకారం తీసుకునేవి (థర్మోప్లాస్టిక్) లేదా ఒక్కసారి గట్టిపడేవి (థర్మోసెట్టింగ్). నిలుస్తాయి — కాబట్టి మళ్లీ వాడండి, రీసైకిల్ చేయండి.",
      "रेयॉन, नायलॉन, पॉलिएस्टर संश्लेषित हैं। प्लास्टिक पिघलकर नया रूप ले सकते हैं (थर्मोप्लास्टिक) या एक बार कठोर हो जाते हैं (थर्मोसेटिंग)। ये टिकते हैं — इसलिए पुनः उपयोग और रीसायकल करें।",
    ),
    questions: [
      {
        prompt: L(
          "Which of these is a synthetic fibre?",
          "వీటిలో సంశ్లేషిత తంతువు ఏది?",
          "इनमें से संश्लेषित रेशा कौन-सा है?",
        ),
        options: [
          L("Cotton", "పత్తి", "सूती"),
          L("Wool", "ఉన్ని", "ऊन"),
          L("Nylon", "నైలాన్", "नायलॉन"),
        ],
        why: L(
          "Nylon is made in factories from small molecules. Cotton and wool grow on plants and animals.",
          "నైలాన్ కర్మాగారంలో చిన్న అణువుల నుంచి తయారు. పత్తి, ఉన్ని మొక్కలు, జంతువుల నుంచి వస్తాయి.",
          "नायलॉन कारखाने में छोटे अणुओं से बनता है। सूती और ऊन पौधे व जानवरों से आते हैं।",
        ),
      },
      {
        prompt: L(
          "A thermoplastic is a plastic that",
          "థర్మోప్లాస్టిక్ అంటే",
          "थर्मोप्लास्टिक वह प्लास्टिक है जो",
        ),
        options: [
          L("can be melted and reshaped again", "కరిగించి మళ్లీ ఆకారం ఇవ్వవచ్చు", "पिघलाकर फिर आकार दिया जा सकता है"),
          L("burns but never melts", "కాలుతుంది కానీ కరగదు", "जलता है पर पिघलता नहीं"),
          L("is always a metal", "ఎప్పుడూ లోహం", "हमेशा धातु होता है"),
        ],
        why: L(
          "Polythene and PVC soften on heating so they can be reshaped. Bakelite does not — it is thermosetting.",
          "పాలిథీన్, PVC వేడికి మెత్తబడి మళ్లీ ఆకారం తీసుకుంటాయి. బేకలైట్ కాదు — అది థర్మోసెట్టింగ్.",
          "पॉलीथीन और PVC गरम होने पर नरम होकर नया रूप लेते हैं। बेकेलाइट नहीं — वह थर्मोसेटिंग है।",
        ),
      },
      {
        prompt: L(
          "Why should we not throw plastic in drains and soil?",
          "డ్రైన్లు, మట్టిలో ప్లాస్టిక్ వేయకూడదు ఎందుకు?",
          "नालियों और मिट्टी में प्लास्टिक क्यों न डालें?",
        ),
        options: [
          L("It disappears in one day", "ఒక్క రోజులో మాయమవుతుంది", "एक दिन में गायब हो जाता है"),
          L("It is non-biodegradable, so it stays and clogs", "కుళ్లదు, కాబట్టి నిలిచి అడ్డుపడుతుంది", "यह अजैव-निम्नीकरणीय है, इसलिए रुककर जाम करता है"),
          L("It turns into cotton", "పత్తిగా మారుతుంది", "यह सूती बन जाता है"),
        ],
        why: L(
          "Microbes cannot break most plastics quickly. They stay in soil and water for years.",
          "సూక్ష్మజీవులు చాలా ప్లాస్టిక్‌ను త్వరగా విరగగొట్టలేవు. అవి మట్టి, నీటిలో ఏళ్లు నిలుస్తాయి.",
          "सूक्ष्मजीव अधिकतर प्लास्टिक को जल्दी नहीं तोड़ पाते। वे मिट्टी और पानी में वर्षों रहते हैं।",
        ),
      },
      {
        prompt: L(
          "Which fibre absorbs the most water in this lab?",
          "ఈ ప్రయోగంలో ఎక్కువ నీరు పీల్చేది ఏది?",
          "इस प्रयोग में सबसे अधिक पानी कौन सोखता है?",
        ),
        options: [
          L("Nylon", "నైలాన్", "नायलॉन"),
          L("Cotton", "పత్తి", "सूती"),
          L("Plastic sheet", "ప్లాస్టిక్ షీట్", "प्लास्टिक शीट"),
        ],
        why: L(
          "Cotton fibres are hollow and polar, so water soaks in. Nylon and plastic take very little.",
          "పత్తి తంతువులు బోలుగా, ధ్రువంగా ఉంటాయి కాబట్టి నీరు ఇంటిపోతుంది. నైలాన్, ప్లాస్టిక్ చాలా తక్కువ తీసుకుంటాయి.",
          "सूती रेशे खोखले और ध्रुवीय होते हैं, इसलिए पानी घुसता है। नायलॉन और प्लास्टिक बहुत कम लेते हैं।",
        ),
      },
    ],
    controls: {
      pickCloth: L("1. Tap a cloth name", "1. బట్ట పేరు నొక్కండి", "1. कपड़े का नाम दबाएँ"),
      nowUsing: L("Now using: {name}", "ఇప్పుడు: {name}", "अभी: {name}"),
      soak: L("Soak in water", "నీటిలో తడుపు", "पानी में भिगोएँ"),
      stretch: L("Stretch", "లాగు", "खींचें"),
      heat: L("Heat test", "వేడి పరీక్ష", "ऊष्मा जाँच"),
      dry: L("Drying", "ఎండుతోంది", "सूख रहा है"),
      wet: L("Wet", "తడి", "गीला"),
      melt: L("Melts to a bead", "పూసలా కరుగుతుంది", "मनके की तरह पिघलता है"),
      char: L("Chars / ash", "కాలి / బూడిద", "जलकर राख"),
      safety: L(
        "Heat test is a simulation only. Do not burn fibres at home without a teacher.",
        "వేడి పరీక్ష కేవలం అనుకరణ. టీచర్ లేకుండా ఇంట్లో తంతువులు కాల్చవద్దు.",
        "ऊष्मा जाँच केवल सिमुलेशन है। शिक्षक के बिना घर पर रेशे न जलाएँ।",
      ),
    },
    explains: {
      nylon: L(
        "Nylon took little water and snapped back. That is why raincoats and ropes use it.",
        "నైలాన్ కొద్ది నీరే తీసుకుని తిరిగి ఉంది. రెయిన్‌కోట్లు, తాళ్లు దీన్నే వాడతాయి.",
        "नायलॉन ने कम पानी लिया और वापस तन गया। इसलिए रेनकोट और रस्सियाँ इसे इस्तेमाल करती हैं।",
      ),
      cotton: L(
        "Cotton soaked and felt heavier. Plant fibres hold water in tiny tubes.",
        "పత్తి తడిసి బరువెక్కింది. మొక్క తంతువులు చిన్న గొట్టాల్లో నీరు ఉంచుతాయి.",
        "सूती भीगकर भारी हो गया। पौधे के रेशे छोटी नलियों में पानी रखते हैं।",
      ),
      plastic: L(
        "The plastic sheet did not soak, and on heating it softened. Plastics are not fibres.",
        "ప్లాస్టిక్ షీట్ నీరు పీల్చలేదు, వేడికి మెత్తబడింది. ప్లాస్టిక్ తంతువులు కావు.",
        "प्लास्टिक शीट ने पानी नहीं सोखा, गरम करने पर नरम हुई। प्लास्टिक रेशे नहीं होते।",
      ),
    },
  },
  rusting: {
    title: L("Air, water, rust", "గాలి, నీరు, తుప్పు", "हवा, पानी, जंग"),
    chapter: L("Metals and non-metals", "లోహాలు మరియు అలోహాలు", "धातु और अधातु"),
    hook: L(
      "Three iron nails. Only one rusts. Find which two things rusting cannot do without.",
      "మూడు ఇనుప మేకులు. ఒక్కటే తుప్పు పడుతుంది. తుప్పుకు ఏ రెండు లేకుండా కాదో కనుక్కోండి.",
      "तीन लोहे की कीलें। केवल एक पर जंग लगती है। जंग के बिना कौन सी दो चीजें नहीं चलतीं, खोजें।",
    ),
    job: L(
      "Find out: does rust need air, water, or both?",
      "తుప్పుకు గాలి కావాలా, నీరా, రెండూ కావాలా?",
      "पता करें: जंग को हवा चाहिए, पानी, या दोनों?",
    ),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L(
      "Iron rusts. What must be present for rusting to happen?",
      "ఇనుము తుప్పు పడుతుంది. తుప్పుకు ఏమి ఉండాలి?",
      "लोहे पर जंग लगता है। जंग लगने के लिए क्या होना ज़रूरी है?",
    ),
    predictNow: L(
      "Look at tubes A, B and C in the 3D picture. Only some nails will rust.",
      "3Dలో A, B, C గొట్టాలు చూడండి. కొన్ని మేకులకే తుప్పు.",
      "3D में नलिका A, B, C देखें। कुछ कीलों पर ही जंग लगेगी।",
    ),
    predictGroup: L("What does rusting need?", "తుప్పుకు ఏమి కావాలి?", "जंग को क्या चाहिए?"),
    choices: {
      air: L("Only air", "గాలి మాత్రమే", "केवल हवा"),
      water: L("Only water", "నీరు మాత్రమే", "केवल पानी"),
      both: L("Both air and water", "గాలి మరియు నీరు రెండూ", "हवा और पानी दोनों"),
      neither: L("Neither — rust is just brown dirt", "ఏవీ కావు — తుప్పు కేవలం ధూళి", "कुछ नहीं — जंग सिर्फ़ धूल है"),
    },
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L(
      "Push the Days slider to 7. Watch which nail turns brown.",
      "Days స్లైడర్‌ను 7కి జరపండి. ఏ మేకు గోధుమ అవుతుందో చూడండి.",
      "Days स्लाइडर को 7 तक ले जाएँ। कौन-सी कील भूरी होती है, देखें।",
    ),
    need: L(
      "Run the days to a week. Then the proof opens.",
      "రోజులను ఒక వారం వరకు జరపండి. అప్పుడు నిరూపణ తెరుచుకుంటుంది.",
      "दिनों को एक सप्ताह तक ले जाएँ। तब प्रमाण खुलेगा।",
    ),
    proveKicker: L("Only one nail rusts", "ఒక్క మేకుకే తుప్పు", "केवल एक कील पर जंग"),
    proveBody: L(
      "Rusting needs both air (oxygen) and water. Boiled water under oil has almost no dissolved air. Calcium chloride keeps the air dry. Salt makes the same reaction faster.",
      "తుప్పుకు గాలి (ఆక్సిజన్) మరియు నీరు రెండూ కావాలి. నూనె కింద మరగిన నీటిలో కరిగిన గాలి దాదాపు లేదు. కాల్షియం క్లోరైడ్ గాలిని పొడిగా ఉంచుతుంది. ఉప్పు ఇదే చర్యను వేగవంతం చేస్తుంది.",
      "जंग को हवा (ऑक्सीजन) और पानी दोनों चाहिए। तेल के नीचे उबले पानी में घुली हवा लगभग नहीं। कैल्शियम क्लोराइड हवा सूखी रखता है। नमक यही क्रिया तेज़ करता है।",
    ),
    formula: L("Iron + oxygen + water → rust (hydrated iron oxide)", "ఇనుము + ఆక్సిజన్ + నీరు → తుప్పు", "लोहा + ऑक्सीजन + पानी → जंग (हाइड्रेटेड आयरन ऑक्साइड)"),
    doneBody: L(
      "Painting, oil, grease, and galvanising (zinc coat) keep air and water off the iron. That is how we prevent rust.",
      "పెయింట్, నూనె, కొవ్వు, జింకు పూత (గాల్వనైజింగ్) ఇనుముపై గాలి, నీరు రాకుండా చూస్తాయి. అలా తుప్పు ఆపుతాం.",
      "पेंट, तेल, ग्रीस और जस्ता परत (गैल्वेनाइज़िंग) लोहे से हवा-पानी रोकते हैं। इसी से जंग रुकती है।",
    ),
    questions: [
      {
        prompt: L("Which tube’s nail rusts?", "ఏ గొట్టపు మేకుకు తుప్పు పడుతుంది?", "किस नलिका की कील पर जंग लगती है?"),
        options: [
          L("A — air and water", "A — గాలి మరియు నీరు", "A — हवा और पानी"),
          L("B — boiled water + oil", "B — మరగిన నీరు + నూనె", "B — उबला पानी + तेल"),
          L("C — dry air", "C — పొడి గాలి", "C — सूखी हवा"),
        ],
        why: L(
          "Only tube A gives the nail both oxygen and water at once.",
          "A గొట్టం మాత్రమే మేకుకు ఆక్సిజన్ మరియు నీరు కలిపి ఇస్తుంది.",
          "केवल नलिका A कील को ऑक्सीजन और पानी एक साथ देती है।",
        ),
      },
      {
        prompt: L("Why is oil poured on boiled water in tube B?", "Bలో మరగిన నీటిపై నూనె ఎందుకు?", "नलिका B में उबले पानी पर तेल क्यों?"),
        options: [
          L("To make the nail tasty", "మేకును రుచిగా చేయడానికి", "कील को स्वादिष्ट बनाने"),
          L("To stop air dissolving back into the water", "నీటిలో గాలి మళ్లీ కరగకుండా", "पानी में हवा को फिर घुलने से रोकने"),
          L("To heat the tube", "గొట్టాన్ని వేడి చేయడానికి", "नलिका गरम करने"),
        ],
        why: L(
          "Boiling drives dissolved air out. The oil layer is a lid so oxygen cannot sneak back.",
          "మరగడం కరిగిన గాలిని వెళ్లగొడుతుంది. నూనె పొర మూతలా ఆక్సిజన్ తిరిగి రాకుండా చూస్తుంది.",
          "उबालने से घुली हवा निकलती है। तेल की परत ढक्कन है, ताकि ऑक्सीजन लौट न सके।",
        ),
      },
      {
        prompt: L("Galvanisation protects iron by coating it with", "గాల్వనైజేషన్ ఇనుముపై ఏ పూత?", "गैल्वेनाइज़ेशन लोहे पर कौन-सी परत चढ़ाता है?"),
        options: [
          L("Zinc", "జింకు", "जस्ता"),
          L("Paper", "కాగితం", "कागज़"),
          L("Sugar", "చక్కెర", "चीनी"),
        ],
        why: L(
          "A zinc coat keeps air and water off the iron. Even if scratched, zinc reacts first.",
          "జింకు పూత గాలి, నీరు ఇనుముకు అంటకుండా చూస్తుంది. గీత పడినా ముందు జింకు స్పందిస్తుంది.",
          "जस्ते की परत हवा-पानी लोहे से दूर रखती है। खरोंच लगे तो पहले जस्ता क्रिया करता है।",
        ),
      },
      {
        prompt: L("Salt water makes rusting", "ఉప్పు నీరు తుప్పును", "नमक का पानी जंग को"),
        options: [
          L("slower", "నిదానం చేస్తుంది", "धीमा करता है"),
          L("faster", "వేగవంతం చేస్తుంది", "तेज़ करता है"),
          L("stop completely", "పూర్తిగా ఆపుతుంది", "पूरी तरह रोकता है"),
        ],
        why: L(
          "Ions in salt water help electrons move, so iron oxidises faster. That is why ships rust quickly.",
          "ఉప్పు నీటి అయాన్లు ఎలక్ట్రాన్లు కదలడానికి సాయపడతాయి, కాబట్టి ఇనుము త్వరగా ఆక్సీకరణం చెందుతుంది. ఓడలు త్వరగా తుప్పు పడడానికి ఇదే కారణం.",
          "नमक के आयन इलेक्ट्रॉनों को चलने देते हैं, इसलिए लोहा जल्दी ऑक्सीकृत होता है। जहाज़ इसीलिए तेज़ी से जंग खाते हैं।",
        ),
      },
    ],
    controls: {
      days: L("Days passed", "గడిచిన రోజులు", "बीते दिन"),
      salt: L("Add salt to tube A", "Aలో ఉప్పు కలుపు", "नलिका A में नमक डालें"),
      saltOn: L("Salt water", "ఉప్పు నీరు", "नमक पानी"),
      saltOff: L("Plain water", "సాధారణ నీరు", "सादा पानी"),
      tubeA: L("Tube A", "గొట్టం A", "नलिका A"),
      tubeB: L("Tube B", "గొట్టం B", "नलिका B"),
      tubeC: L("Tube C", "గొట్టం C", "नलिका C"),
    },
    explains: {
      week: L(
        "After a week, only the nail that had air and water is brown with rust.",
        "వారం తర్వాత గాలి మరియు నీరు ఉన్న మేకు మాత్రమే తుప్పుతో గోధుమ రంగులో ఉంది.",
        "एक सप्ताह बाद केवल हवा और पानी वाली कील जंग से भूरी है।",
      ),
      salt: L(
        "Salt did not change the rule. It only sped up the same rusting.",
        "ఉప్పు నియమం మార్చలేదు. అదే తుప్పును వేగవంతం చేసింది.",
        "नमक ने नियम नहीं बदला। उसी जंग को तेज़ किया।",
      ),
    },
  },
  displacement: {
    title: L("The blue solution", "నీలి ద్రావణం", "नीला घोल"),
    chapter: L("Metals and non-metals", "లోహాలు మరియు అలోహాలు", "धातु और अधातु"),
    hook: L(
      "Dip zinc, iron, copper, or silver into coloured salt solutions. Watch which metal kicks another out.",
      "జింకు, ఇనుము, రాగి, వెండిని రంగు లవణ ద్రావణాల్లో ముంచండి. ఏ లోహం మరొకదాన్ని తొలగిస్తుందో చూడండి.",
      "जस्ता, लोहा, ताँबा या चाँदी को रंगीन लवण घोल में डुबाएँ। कौन-सी धातु दूसरी को निकालती है, देखें।",
    ),
    job: L(
      "See which metal can kick copper out of the blue liquid.",
      "నీలి ద్రావణం నుంచి రాగిని ఏ లోహం తొలగిస్తుందో చూడండి.",
      "नीले घोल से ताँबे को कौन-सी धातु निकालती है, देखें।",
    ),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L(
      "A zinc strip is dipped in blue copper sulphate. What will you see?",
      "జింకు పట్టీని నీలి కాపర్ సల్ఫేట్‌లో ముంచారు. ఏమి కనిపిస్తుంది?",
      "जस्ते की पट्टी नीले कॉपर सल्फेट में डुबाई गई। आप क्या देखेंगे?",
    ),
    predictNow: L(
      "Watch the blue liquid. What happens to the zinc strip?",
      "నీలి ద్రావణం చూడండి. జింకు పట్టీకి ఏమవుతుంది?",
      "नीला घोल देखें। जस्ते की पट्टी का क्या होगा?",
    ),
    predictGroup: L("What happens to zinc in copper sulphate?", "కాపర్ సల్ఫేట్‌లో జింకుకు ఏమవుతుంది?", "कॉपर सल्फेट में जस्ते का क्या होता है?"),
    choices: {
      nothing: L("Nothing. The blue stays, the zinc stays shiny.", "ఏమీ కాదు. నీలం ఉంటుంది, జింకు మెరుస్తుంది.", "कुछ नहीं। नीला रहता है, जस्ता चमकता है।"),
      coat: L("Zinc gets a reddish coat and the blue fades.", "జింకుపై ఎరుపు పూత, నీలం మరకతుంది.", "जस्ते पर लाल परत, नीलापन फीका।"),
      green: L("The solution turns bright green at once.", "ద్రావణం వెంటనే పచ్చగా మారుతుంది.", "घोल तुरंत चमकीला हरा हो जाता है।"),
      melt: L("The zinc melts.", "జింకు కరుగుతుంది.", "जस्ता पिघल जाता है।"),
    },
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L(
      "Pick zinc and the blue liquid, press Dip. Then pick copper and the blue liquid, press Dip again.",
      "జింకు + నీలి ద్రావణం ఎంచుకుని Dip. తర్వాత రాగి + నీలి ద్రావణం, మళ్లీ Dip.",
      "जस्ता और नीला घोल चुनकर Dip दबाएँ। फिर ताँबा और नीला घोल, फिर Dip।",
    ),
    need: L(
      "Watch one reaction happen and one that refuses. Then the proof opens.",
      "ఒక చర్య జరగడం, ఒకటి జరగకపోవడం చూడండి. అప్పుడు నిరూపణ తెరుచుకుంటుంది.",
      "एक अभिक्रिया होते देखें और एक जो मना करे। तब प्रमाण खुलेगा।",
    ),
    proveKicker: L("Zinc can push copper out", "జింకు రాగిని తొలగించగలదు", "जस्ता ताँबे को हटा सकता है"),
    proveBody: L(
      "A metal higher on the reactivity series displaces one below it from its salt. Zinc is above copper, so zinc takes the sulphate and copper comes out as a red-brown coat.",
      "చర్యాశీల శ్రేణిలో పైన ఉన్న లోహం కింది లోహాన్ని దాని లవణం నుంచి తొలగిస్తుంది. జింకు రాగి పైన ఉంది, కాబట్టి జింకు సల్ఫేట్ తీసుకుంటుంది, రాగి ఎరుపు-గోధుమ పూతగా వస్తుంది.",
      "अभिक्रियाशीलता श्रेणी में ऊपर की धातु नीचे वाली को उसके लवण से हटाती है। जस्ता ताँबे से ऊपर है, इसलिए जस्ता सल्फेट ले लेता है और ताँबा लाल-भूरे परत के रूप में निकलता है।",
    ),
    formula: L("Zn + CuSO₄ → ZnSO₄ + Cu", "Zn + CuSO₄ → ZnSO₄ + Cu", "Zn + CuSO₄ → ZnSO₄ + Cu"),
    doneBody: L(
      "Reactivity: Zn > Fe > Pb > H > Cu > Ag. Iron can coat itself with copper from CuSO₄. Copper cannot push zinc out of ZnSO₄.",
      "చర్యాశీలత: Zn > Fe > Pb > H > Cu > Ag. ఇనుము CuSO₄ నుంచి రాగి పూత తీసుకోగలదు. రాగి ZnSO₄ నుంచి జింకును తొలగించలేదు.",
      "अभिक्रियाशीलता: Zn > Fe > Pb > H > Cu > Ag. लोहा CuSO₄ से ताँबे की परत ले सकता है। ताँबा ZnSO₄ से जस्ता नहीं हटा सकता।",
    ),
    questions: [
      {
        prompt: L("Zinc in copper sulphate is a", "కాపర్ సల్ఫేట్‌లో జింకు ఏ చర్య?", "कॉपर सल्फेट में जस्ता कौन-सी अभिक्रिया है?"),
        options: [
          L("displacement reaction", "విస్థాపన చర్య", "विस्थापन अभिक्रिया"),
          L("melting", "కరగడం", "पिघलना"),
          L("rusting only", "తుప్పు మాత్రమే", "केवल जंग"),
        ],
        why: L(
          "Zinc displaces copper from copper sulphate. The copper metal appears on the strip.",
          "జింకు కాపర్ సల్ఫేట్ నుంచి రాగిని తొలగిస్తుంది. రాగి లోహం పట్టీపై కనిపిస్తుంది.",
          "जस्ता कॉपर सल्फेट से ताँबे को हटाता है। ताँबा धातु पट्टी पर दिखता है।",
        ),
      },
      {
        prompt: L("Copper in zinc sulphate", "జింకు సల్ఫేట్‌లో రాగి", "ज़िंक सल्फेट में ताँबा"),
        options: [
          L("gives a reaction at once", "వెంటనే చర్య ఇస్తుంది", "तुरंत अभिक्रिया देता है"),
          L("gives no displacement", "విస్థాపన ఇవ్వదు", "कोई विस्थापन नहीं देता"),
          L("turns the solution black", "ద్రావణాన్ని నల్లగా మారుస్తుంది", "घोल को काला कर देता है"),
        ],
        why: L(
          "Copper is less reactive than zinc, so it cannot push zinc out of ZnSO₄.",
          "రాగి జింకు కంటే తక్కువ చర్యాశీలం, కాబట్టి ZnSO₄ నుంచి జింకును తొలగించలేదు.",
          "ताँबा जस्ते से कम अभिक्रियाशील है, इसलिए ZnSO₄ से जस्ता नहीं हटा सकता।",
        ),
      },
      {
        prompt: L("Which metal is more reactive?", "ఏ లోహం ఎక్కువ చర్యాశీలం?", "कौन-सी धातु अधिक अभिक्रियाशील है?"),
        options: [
          L("Silver", "వెండి", "चाँदी"),
          L("Copper", "రాగి", "ताँबा"),
          L("Zinc", "జింకు", "जस्ता"),
        ],
        why: L(
          "Zinc sits above iron, copper, and silver on the Class 8 reactivity series.",
          "8వ తరగతి చర్యాశీల శ్రేణిలో జింకు ఇనుము, రాగి, వెండి పైన ఉంటుంది.",
          "कक्षा 8 की अभिक्रियाशीलता श्रेणी में जस्ता लोहे, ताँबे और चाँदी से ऊपर है।",
        ),
      },
      {
        prompt: L("The blue colour of CuSO₄ comes from", "CuSO₄ నీలి రంగు ఎక్కడి నుంచి?", "CuSO₄ का नीला रंग किससे आता है?"),
        options: [
          L("copper ions in water", "నీటిలో రాగి అయాన్లు", "पानी में ताँबे के आयन"),
          L("the glass beaker", "గాజు బీకర్", "काँच के बीकर से"),
          L("zinc ions", "జింకు అయాన్లు", "जस्ते के आयन"),
        ],
        why: L(
          "As copper ions leave the solution and become metal, the blue fades. Zinc sulphate is colourless.",
          "రాగి అయాన్లు ద్రావణం వదిలి లోహం అయ్యేక నీలం మరకతుంది. జింకు సల్ఫేట్ రంగులేనిది.",
          "जैसे ताँबे के आयन घोल छोड़कर धातु बनते हैं, नीलापन घटता है। ज़िंक सल्फेट रंगहीन है।",
        ),
      },
    ],
    controls: {
      dip: L("Dip the metal", "లోహం ముంచు", "धातु डुबाएँ"),
      pickMetal: L("1. Tap a metal", "1. లోహం నొక్కండి", "1. धातु दबाएँ"),
      pickSolution: L("2. Tap a liquid", "2. ద్రావణం నొక్కండి", "2. घोल दबाएँ"),
      metal: L("Metal strip", "లోహపు పట్టీ", "धातु की पट्टी"),
      solution: L("Solution", "ద్రావణం", "घोल"),
      zn: L("Zinc", "జింకు", "जस्ता"),
      fe: L("Iron", "ఇనుము", "लोहा"),
      cu: L("Copper", "రాగి", "ताँबा"),
      ag: L("Silver", "వెండి", "चाँदी"),
      cuso4: L("Copper sulphate", "కాపర్ సల్ఫేట్", "कॉपर सल्फेट"),
      feso4: L("Iron sulphate", "ఐరన్ సల్ఫేట్", "आयरन सल्फेट"),
      znso4: L("Zinc sulphate", "జింకు సల్ఫేట్", "ज़िंक सल्फेट"),
      rxn: L("Reaction", "చర్య", "अभिक्रिया"),
    },
    explains: {
      yes: L(
        "The more reactive metal is now in the solution. The less reactive metal sits on the strip.",
        "ఎక్కువ చర్యాశీల లోహం ఇప్పుడు ద్రావణంలో ఉంది. తక్కువ చర్యాశీల లోహం పట్టీపై కూర్చుంది.",
        "अधिक अभिक्रियाशील धातु अब घोल में है। कम अभिक्रियाशील धातु पट्टी पर बैठी है।",
      ),
      no: L(
        "No displacement. The metal in the strip is below the metal in the salt.",
        "విస్థాపన లేదు. పట్టీలోని లోహం లవణంలోని లోహం కంటే కింద ఉంది.",
        "कोई विस्थापन नहीं। पट्टी की धातु लवण की धातु से नीचे है।",
      ),
    },
  },
  fuels: {
    title: L("Buried sunlight", "నేలలో దాగిన సూర్యుడు", "दबी हुई धूप"),
    chapter: L("Coal and petroleum", "బొగ్గు మరియు పెట్రోలియం", "कोयला और पेट्रोलियम"),
    hook: L(
      "Watch coal and petroleum form over millions of years — then spend them in a few decades. Distil crude oil into fractions.",
      "బొగ్గు, పెట్రోలియం కోట్ల సంవత్సరాల్లో ఏర్పడటం చూడండి — తర్వాత కొన్ని దశాబ్దాల్లో ఖర్చు. ముడి నూనెను భిన్నాలుగా స్వేదనం చేయండి.",
      "कोयला और पेट्रोलियम लाखों वर्षों में बनते देखें — फिर कुछ दशकों में खर्च। कच्चे तेल को अंशों में आसवित करें।",
    ),
    job: L(
      "See that coal and oil take millions of years to form, but we use them fast.",
      "బొగ్గు, నూనె ఏర్పడేందుకు కోట్ల ఏళ్లు — వాడడం మాత్రం త్వర.",
      "कोयला-तेल बनने में लाखों साल लगते हैं, खर्च कुछ सालों में हो जाता है।",
    ),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L(
      "Coal and petroleum in the ground will",
      "నేలలోని బొగ్గు, పెట్రోలియం",
      "ज़मीन में कोयला और पेट्रोलियम",
    ),
    predictNow: L(
      "Think how long coal takes to form. Can we grow more this year, like a crop?",
      "బొగ్గు ఏర్పడేందుకు ఎంత కాలం? ఈ ఏడాది పంటలా మళ్లీ పెరుగుతుందా?",
      "कोयला बनने में कितना समय लगता है? क्या इसे इस साल फसल की तरह उगा सकते हैं?",
    ),
    predictGroup: L("Will fossil fuels last forever?", "శిలాజ ఇంధనాలు శాశ్వతమా?", "जीवाश्म ईंधन हमेशा रहेंगे?"),
    choices: {
      forever: L("Last forever, like sunlight", "సూర్యరశ్మిలా శాశ్వతం", "धूप की तरह हमेशा रहेंगे"),
      crops: L("Grow back every monsoon, like crops", "పంటల్లా ప్రతి వానాకాలం మళ్లీ పెరుగుతాయి", "फसलों की तरह हर मानसून लौटेंगे"),
      runout: L("Run out, because they took millions of years to form", "అయిపోతాయి, ఏర్పడేందుకు కోట్ల ఏళ్లు పట్టాయి", "खत्म होंगे, बनने में लाखों वर्ष लगे"),
      factory: L("Are made in factories whenever we want", "కావాలనుకుంటే కర్మాగారంలో తయారవుతాయి", "जब चाहें कारखाने में बन जाते हैं"),
    },
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L(
      "Push Years of use to 20. Then move Tower heat and watch two different oils come out.",
      "Years of use ని 20కి జరపండి. తర్వాత Tower heat మార్చి రెండు నూనెలు చూడండి.",
      "Years of use को 20 तक ले जाएँ। फिर Tower heat बदलकर दो तेल देखें।",
    ),
    need: L(
      "Move the years of use, then inspect at least two distillation fractions. The proof opens after that.",
      "వాడకపు ఏళ్లను మార్చి, కనీసం రెండు స్వేదన భిన్నాలు చూడండి. అప్పుడు నిరూపణ తెరుచుకుంటుంది.",
      "उपयोग के वर्ष बदलें, फिर कम से कम दो आसवन अंश देखें। तब प्रमाण खुलेगा।",
    ),
    proveKicker: L("Coal and oil will run out", "బొగ్గు, నూనె అయిపోతాయి", "कोयला और तेल खत्म होंगे"),
    proveBody: L(
      "Coal, petroleum, and natural gas are fossil fuels. They are exhaustible. Sunlight and wind are inexhaustible on a human timescale. Fractional distillation separates petroleum by boiling point.",
      "బొగ్గు, పెట్రోలియం, సహజ వాయువు శిలాజ ఇంధనాలు. అవి అయిపోయేవి. సూర్యుడు, గాలి మన కాలంలో అయిపోవు. భిన్న స్వేదనం పెట్రోలియంను మరుగు స్థానం ప్రకారం వేరు చేస్తుంది.",
      "कोयला, पेट्रोलियम और प्राकृतिक गैस जीवाश्म ईंधन हैं। ये समाप्त होते हैं। सूर्य और हवा मानव समय में नहीं समाप्त। आंशिक आसवन पेट्रोलियम को क्वथनांक से अलग करता है।",
    ),
    formula: L("Dead plants + heat + pressure + time → coal / petroleum", "చనిపోయిన మొక్కలు + వేడి + పీడనం + కాలం → బొగ్గు / పెట్రోలియం", "मृत पौधे + ऊष्मा + दाब + समय → कोयला / पेट्रोलियम"),
    doneBody: L(
      "Petrol, diesel, kerosene, LPG, paraffin wax, and bitumen all come from the same crude oil. Using less, and using them wisely, is part of the Class 8 lesson.",
      "పెట్రోల్, డీజిల్, కిరోసిన్, LPG, పారాఫిన్ మైనం, బిటుమెన్ — అన్నీ అదే ముడి నూనె నుంచి. తక్కువగా, తెలివిగా వాడటం 8వ తరగతి పాఠంలో భాగం.",
      "पेट्रोल, डीज़ल, मिट्टी तेल, LPG, पैराफ़िन मोम और बिटुमेन सब एक ही कच्चे तेल से। कम और समझदारी से उपयोग कक्षा 8 के पाठ का हिस्सा है।",
    ),
    questions: [
      {
        prompt: L("Fossil fuels are", "శిలాజ ఇంధనాలు", "जीवाश्म ईंधन"),
        options: [
          L("inexhaustible", "అయిపోనివి", "अक्षय"),
          L("exhaustible", "అయిపోయేవి", "क्षयशील"),
          L("made of pure oxygen", "శుద్ధ ఆక్సిజన్", "शुद्ध ऑक्सीजन के"),
        ],
        why: L(
          "They took millions of years to form. We spend them far faster than the Earth can replace them.",
          "ఏర్పడేందుకు కోట్ల సంవత్సరాలు పట్టాయి. భూమి మళ్లీ నింపే దానికంటే వేగంగా వాడేస్తున్నాం.",
          "बनने में लाखों वर्ष लगे। पृथ्वी के भरने से कहीं तेज़ हम इन्हें खर्च करते हैं।",
        ),
      },
      {
        prompt: L("Petroleum is separated in a refinery by", "రిఫైనరీలో పెట్రోలియం వేరు ఎలా?", "रिफ़ाइनरी में पेट्रोलियम कैसे अलग होता है?"),
        options: [
          L("fractional distillation", "భిన్న స్వేదనం", "आंशिक आसवन"),
          L("magnet", "అయస్కాంతం", "चुंबक"),
          L("filtering through cloth", "గుడ్డతో వడపోత", "कपड़े से छानना"),
        ],
        why: L(
          "Different fractions boil at different temperatures, so they condense at different heights in the tower.",
          "వేరు భిన్నాలు వేరు ఉష్ణోగ్రతల వద్ద ఉడుకుతాయి, కాబట్టి టవర్‌లో వేరు ఎత్తుల వద్ద ఘనీభవిస్తాయి.",
          "अलग अंश अलग तापमान पर उबलते हैं, इसलिए टावर की अलग ऊँचाइयों पर संघनित होते हैं।",
        ),
      },
      {
        prompt: L("Which fraction is used for surfacing roads?", "రోడ్లకు ఏ భిన్నం?", "सड़कों पर कौन-सा अंश लगता है?"),
        options: [
          L("Bitumen", "బిటుమెన్", "बिटुमेन"),
          L("Petroleum gas", "పెట్రోలియం వాయువు", "पेट्रोलियम गैस"),
          L("Petrol", "పెట్రోల్", "पेट्रोल"),
        ],
        why: L(
          "Bitumen is the heavy leftover. It is sticky and used in road surfacing.",
          "బిటుమెన్ భారీ మిగులు. జిగటగా ఉండి రోడ్లకు వాడతారు.",
          "बिटुमेन भारी अवशेष है। चिपचिपा होता है और सड़क बनाने में लगता है।",
        ),
      },
      {
        prompt: L("Coal was formed mainly from", "బొగ్గు ప్రధానంగా దేని నుంచి?", "कोयला मुख्यतः किससे बना?"),
        options: [
          L("buried forests", "పూడిన అడవులు", "दबे जंगल"),
          L("melted iron", "కరిగిన ఇనుము", "पिघला लोहा"),
          L("ocean salt only", "సముద్రపు ఉప్పు మాత్రమే", "केवल समुद्री नमक"),
        ],
        why: L(
          "Ancient plants were buried, then heat and pressure turned them into coal over a very long time.",
          "పురాతన మొక్కలు పూడి, వేడి మరియు పీడనం చాలా కాలం పాటు వాటిని బొగ్గుగా మార్చాయి.",
          "पुराने पौधे दबे, फिर ऊष्मा और दाब ने उन्हें बहुत समय में कोयला बना दिया।",
        ),
      },
    ],
    controls: {
      years: L("Years of use from today", "ఈ రోజు నుంచి వాడిన ఏళ్లు", "आज से उपयोग के वर्ष"),
      tower: L("Tower temperature", "టవర్ ఉష్ణోగ్రత", "टावर का तापमान"),
      coal: L("Coal", "బొగ్గు", "कोयला"),
      oil: L("Petroleum", "పెట్రోలియం", "पेट्रोलियम"),
      gas: L("Natural gas", "సహజ వాయువు", "प्राकृतिक गैस"),
    },
    explains: {
      deplete: L(
        "The stores fall. New coal and oil are not arriving on a human clock.",
        "నిల్వలు తగ్గుతున్నాయి. కొత్త బొగ్గు, నూనె మన గడియారంలో రావు.",
        "भंडार गिर रहे हैं। नया कोयला और तेल मानव घड़ी पर नहीं आ रहे।",
      ),
      fraction: L(
        "Lighter fractions boil first and rise higher. Heavier ones stay lower in the tower.",
        "తేలిక భిన్నాలు ముందు ఉడికి పైకి లేస్తాయి. భారీవి టవర్ కింద నిలుస్తాయి.",
        "हल्के अंश पहले उबलकर ऊपर जाते हैं। भारी अंश टावर में नीचे रहते हैं।",
      ),
    },
  },
  combustion: {
    title: L("The three zones", "మూడు మంట మండలాలు", "तीन ज्वाला क्षेत्र"),
    chapter: L("Combustion and flame", "దహనం మరియు జ్వాల", "दहन और ज्वाला"),
    hook: L(
      "Light a candle, probe each zone with a thermometer, then starve it of air. Heat, fuel, and oxygen must all be there.",
      "కొవ్వొత్తి వెలిగించి ప్రతి మండలాన్ని థర్మామీటర్‌తో కొలవండి, తర్వాత గాలి ఆపండి. వేడి, ఇంధనం, ఆక్సిజన్ — మూడూ కావాలి.",
      "मोमबत्ती जलाएँ, हर क्षेत्र थर्मामीटर से नापें, फिर हवा रोकें। ऊष्मा, ईंधन, ऑक्सीजन — तीनों चाहिए।",
    ),
    job: L(
      "Find the hottest part of the candle flame. Then cover it so air cannot enter.",
      "కొవ్వొత్తి మంటలో అతి వేడి భాగం ఏది? తర్వాత గాలి ఆపండి.",
      "मोमबत्ती की ज्वाला का सबसे गरम भाग कौन-सा है? फिर हवा बंद करें।",
    ),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L(
      "A candle is burning in still air. Which part of the flame is the hottest?",
      "నిశ్చల గాలిలో కొవ్వొత్తి మండుతోంది. మంటలో అతి వేడి భాగం ఏది?",
      "शांत हवा में मोमबत्ती जल रही है। ज्वाला का सबसे गरम भाग कौन-सा है?",
    ),
    predictNow: L(
      "Look at the candle. Inner, middle, or outer — which part feels hottest?",
      "కొవ్వొత్తి చూడండి. లోపల, మధ్య, బయట — ఏ భాగం అతి వేడి?",
      "मोमबत्ती देखें। अंदर, बीच या बाहर — कौन-सा भाग सबसे गरम?",
    ),
    predictGroup: L("Where is the flame hottest?", "మంట ఎక్కడ వేడిగా ఉంటుంది?", "ज्वाला कहाँ सबसे गरम है?"),
    choices: {
      inner: L("The dark zone around the wick", "వత్తి చుట్టూ ముదురు మండలం", "बत्ती के आसपास का अँधेरा क्षेत्र"),
      middle: L("The bright yellow middle zone", "మెరిసే పసుపు మధ్య మండలం", "चमकदार पीला मध्य क्षेत्र"),
      outer: L("The thin blue zone on the outside", "బయటి పలుచని నీలి మండలం", "बाहर की पतली नीली परत"),
      wax: L("The melted wax at the bottom", "కింద కరిగిన మైనం", "नीचे पिघला मोम"),
    },
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L(
      "Press Light. Measure inner, then middle, then outer. Then lower the glass until the flame goes out.",
      "Light నొక్కండి. లోపల, మధ్య, బయట కొలవండి. తర్వాత గాజు దించి మంట ఆర్పండి.",
      "Light दबाएँ। भीतरी, मध्य, बाहरी नापें। फिर काँच नीचे कर ज्वाला बुझाएँ।",
    ),
    need: L(
      "Measure all three zones, then cover the flame until it goes out. Then the proof opens.",
      "మూడు మండలాలు కొలిచి, మంట ఆరేవరకు గాజు దించండి. అప్పుడు నిరూపణ తెరుచుకుంటుంది.",
      "तीनों क्षेत्र नापें, फिर ज्वाला बुझने तक काँच नीचे करें। तब प्रमाण खुलेगा।",
    ),
    proveKicker: L("Hottest on the outside", "బయటే అతి వేడి", "सबसे गरम बाहर"),
    proveBody: L(
      "The outer blue zone has complete combustion, so it is hottest. The dark inner zone is unburnt wax vapour — coolest. The yellow zone is partial combustion, so it glows with soot.",
      "బయటి నీలి మండలంలో పూర్తి దహనం, కాబట్టి అతి వేడి. ముదురు లోపలి మండలం మండని మైనపు ఆవిరి — చల్లది. పసుపు మండలం పాక్షిక దహనం, కాబట్టి మసితో మెరుస్తుంది.",
      "बाहरी नीले क्षेत्र में पूर्ण दहन है, इसलिए सबसे गरम। अँधेरा भीतरी क्षेत्र बिना जला मोम वाष्प — सबसे ठंडा। पीला क्षेत्र आंशिक दहन है, इसलिए कालिख से चमकता है।",
    ),
    formula: L("Fuel + oxygen → heat + light + gas", "ఇంధనం + ఆక్సిజన్ → వేడి + కాంతి + వాయువు", "ईंधन + ऑक्सीजन → ऊष्मा + प्रकाश + गैस"),
    doneBody: L(
      "Combustion needs fuel, oxygen, and heat above the ignition temperature. A fire extinguisher removes one of those three.",
      "దహనానికి ఇంధనం, ఆక్సిజన్, మండే ఉష్ణోగ్రతకు పైన వేడి కావాలి. అగ్నిమాపకం ఈ మూడిలో ఒకదాన్ని తీసేస్తుంది.",
      "दहन को ईंधन, ऑक्सीजन और ज्वलन तापमान से ऊपर ऊष्मा चाहिए। अग्निशामक इनमें से एक हटा देता है।",
    ),
    questions: [
      {
        prompt: L("The hottest zone of a candle flame is the", "కొవ్వొత్తి మంటలో అతి వేడి మండలం", "मोमबत्ती की ज्वाला में सबसे गरम क्षेत्र"),
        options: [
          L("dark inner zone", "ముదురు లోపలి మండలం", "अँधेरा भीतरी क्षेत्र"),
          L("yellow middle zone", "పసుపు మధ్య మండలం", "पीला मध्य क्षेत्र"),
          L("blue outer zone", "నీలి బయటి మండలం", "नीला बाहरी क्षेत्र"),
        ],
        why: L(
          "Complete combustion happens in the thin outer zone, so that is the hottest part.",
          "పూర్తి దహనం పలుచని బయటి మండలంలో జరుగుతుంది, కాబట్టి అదే అతి వేడి.",
          "पूर्ण दहन पतले बाहरी क्षेत्र में होता है, इसलिए वही सबसे गरम है।",
        ),
      },
      {
        prompt: L("A glass over a candle puts the flame out because", "కొవ్వొత్తిపై గాజు మంటను ఆర్పేస్తుంది ఎందుకు?", "मोमबत्ती पर काँच ज्वाला इसलिए बुझाता है क्योंकि"),
        options: [
          L("the oxygen is used up", "ఆక్సిజన్ అయిపోతుంది", "ऑक्सीजन खत्म हो जाती है"),
          L("the wax becomes water", "మైనం నీరు అవుతుంది", "मोम पानी बन जाता है"),
          L("glass is a fuel", "గాజు ఇంధనం", "काँच ईंधन है"),
        ],
        why: L(
          "Combustion needs oxygen. The glass is a lid. When oxygen inside is gone, the flame dies.",
          "దహనానికి ఆక్సిజన్ కావాలి. గాజు మూత. లోపలి ఆక్సిజన్ అయిపోతే మంట ఆరిపోతుంది.",
          "दहन को ऑक्सीजन चाहिए। काँच ढक्कन है। अंदर की ऑक्सीजन खत्म तो ज्वाला बुझती है।",
        ),
      },
      {
        prompt: L("The three things a fire needs are", "మంటకు కావాల్సిన మూడు", "आग को चाहिए तीन चीजें"),
        options: [
          L("fuel, oxygen, and heat", "ఇంధనం, ఆక్సిజన్, వేడి", "ईंधन, ऑक्सीजन और ऊष्मा"),
          L("only fuel and darkness", "ఇంధనం మరియు చీకటి మాత్రమే", "केवल ईंधन और अँधेरा"),
          L("only nitrogen", "నత్రజని మాత్రమే", "केवल नाइट्रोजन"),
        ],
        why: L(
          "This is the fire triangle. Take away any one side and burning stops.",
          "ఇది అగ్ని త్రిభుజం. ఒక వైపు తీసేస్తే మంట ఆగుతుంది.",
          "यह अग्नि त्रिभुज है। एक भुजा हटाओ तो जलना रुक जाता है।",
        ),
      },
      {
        prompt: L("The yellow zone is luminous because of", "పసుపు మండలం మెరవడానికి కారణం", "पीला क्षेत्र इसलिए चमकता है क्योंकि"),
        options: [
          L("complete combustion", "పూర్తి దహనం", "पूर्ण दहन"),
          L("unburnt carbon particles that glow", "మండని కర్బన కణాలు మెరవడం", "बिना जले कार्बन कण जो चमकते हैं"),
          L("the glass chimney", "గాజు చిమ్నీ", "काँच की चिमनी"),
        ],
        why: L(
          "Partial combustion leaves soot. Hot soot particles make the yellow light.",
          "పాక్షిక దహనం మసిని వదిలేస్తుంది. వేడి మసి కణాలే పసుపు కాంతి.",
          "आंशिक दहन कालिख छोड़ता है। गरम कालिख कण पीला प्रकाश देते हैं।",
        ),
      },
    ],
    controls: {
      light: L("Light the candle", "కొవ్వొత్తి వెలిగించు", "मोमबत्ती जलाएँ"),
      cover: L("Lower the glass", "గాజు దించు", "काँच नीचे करें"),
      uncover: L("Lift the glass", "గాజు ఎత్తు", "काँच उठाएँ"),
      inner: L("Measure inner zone", "లోపలి మండలం కొలువు", "भीतरी क्षेत्र नापें"),
      middle: L("Measure middle zone", "మధ్య మండలం కొలువు", "मध्य क्षेत्र नापें"),
      outer: L("Measure outer zone", "బయటి మండలం కొలువు", "बाहरी क्षेत्र नापें"),
      innerT: L("Inner", "లోపలి", "भीतरी"),
      middleT: L("Middle", "మధ్య", "मध्य"),
      outerT: L("Outer", "బయటి", "बाहरी"),
    },
    explains: {
      zones: L(
        "The thermometer agrees with the book: outer blue is hottest, inner dark is coolest.",
        "థర్మామీటర్ పుస్తకంతో ఏకీభవిస్తుంది: బయటి నీలం అతి వేడి, లోపలి ముదురు చల్లది.",
        "थर्मामीटर किताब से सहमत है: बाहरी नीला सबसे गरम, भीतरी अँधेरा सबसे ठंडा।",
      ),
      smother: L(
        "Oxygen under the glass was used up. Fuel and wick were still there. The flame still died.",
        "గాజు కింద ఆక్సిజన్ అయిపోయింది. ఇంధనం, వత్తి ఇంకా ఉన్నాయి. అయినా మంట ఆరిపోయింది.",
        "काँच के नीचे ऑक्सीजन खत्म हुई। ईंधन और बत्ती अभी थे। फिर भी ज्वाला बुझ गई।",
      ),
    },
  },
  electrolyte: {
    title: L("Will the bulb glow?", "బల్బు వెలుగుతుందా?", "क्या बल्ब जलेगा?"),
    chapter: L("Chemical effects of electric current", "విద్యుత్ ప్రవాహపు రసాయన ప్రభావాలు", "विद्युत धारा के रासायनिक प्रभाव"),
    hook: L(
      "Dip a tester into water, salt, sugar, oil, and lemon. Then plate a dull key with copper.",
      "నీరు, ఉప్పు, చక్కెర, నూనె, నిమ్మకాయలో టెస్టర్ ముంచండి. తర్వాత మసక కీపై రాగి పూత వేయండి.",
      "पानी, नमक, चीनी, तेल और नींबू में टेस्टर डुबाएँ। फिर धुँधली चाबी पर ताँबे की परत चढ़ाएँ।",
    ),
    job: L(
      "Find which liquids make the bulb glow. Salt water should. Oil should not.",
      "ఏ ద్రవాలు బల్బు వెలిగిస్తాయి? ఉప్పు నీరు వెలుగుతుంది. నూనె కాదు.",
      "कौन-से द्रव बल्ब जलाते हैं? नमक पानी जलाएगा। तेल नहीं।",
    ),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L(
      "Which liquid will make the tester bulb glow brightly?",
      "టెస్టర్ బల్బును మెరుపుగా వెలిగించేది ఏ ద్రవం?",
      "कौन-सा द्रव टेस्टर बल्ब को तेज़ जलाएगा?",
    ),
    predictNow: L(
      "Think of salty water vs cooking oil. Which one can carry electricity?",
      "ఉప్పు నీరు vs వంట నూనె. ఏది విద్యుత్‌ను మోస్తుంది?",
      "नमक पानी बनाम खाना पकाने का तेल। कौन बिजली ले जा सकता है?",
    ),
    predictGroup: L("Which liquid lights the bulb?", "ఏ ద్రవం బల్బు వెలిగిస్తుంది?", "कौन-सा द्रव बल्ब जलाता है?"),
    choices: {
      distilled: L("Distilled water", "డిస్టిల్డ్ నీరు", "आसुत जल"),
      sugar: L("Sugar solution", "చక్కెర ద్రావణం", "चीनी का घोल"),
      salt: L("Salt solution", "ఉప్పు ద్రావణం", "नमक का घोल"),
      oil: L("Cooking oil", "వంట నూనె", "खाना पकाने का तेल"),
    },
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L(
      "Pick salt water, press Tester on. Then pick oil or sugar water, press Tester on again.",
      "ఉప్పు నీరు ఎంచుకుని Tester on. తర్వాత నూనె లేదా చక్కెర నీరు, మళ్లీ Tester on.",
      "नमक पानी चुनकर Tester on दबाएँ। फिर तेल या चीनी पानी, फिर Tester on।",
    ),
    need: L(
      "Test one liquid that conducts and one that does not. Then the proof opens.",
      "వాహకమైన ఒక ద్రవం, కానిది ఒకటి పరీక్షించండి. అప్పుడు నిరూపణ తెరుచుకుంటుంది.",
      "एक चालक द्रव और एक अचालक जाँचें। तब प्रमाण खुलेगा।",
    ),
    proveKicker: L("Salt water lights the bulb", "ఉప్పు నీరు బల్బు వెలిగిస్తుంది", "नमक पानी बल्ब जलाता है"),
    proveBody: L(
      "Liquids with ions are electrolytes — salt water, lemon, acids, bases. Distilled water, sugar, and oil are poor conductors. In electroplating, copper ions travel to the key and coat it.",
      "అయాన్లున్న ద్రవాలు విద్యుత్ విశ్లేష్యాలు — ఉప్పు నీరు, నిమ్మ, ఆమ్లాలు, క్షారాలు. డిస్టిల్డ్ నీరు, చక్కెర, నూనె బలహీన వాహకాలు. ఎలక్ట్రోప్లేటింగ్‌లో రాగి అయాన్లు కీకి వెళ్లి పూతగా కూర్చుంటాయి.",
      "आयन वाले द्रव विद्युत-अपघट्य हैं — नमक पानी, नींबू, अम्ल, क्षार। आसुत जल, चीनी, तेल खराब चालक हैं। इलेक्ट्रोप्लेटिंग में ताँबे के आयन चाबी पर जाकर परत बनते हैं।",
    ),
    formula: L("Free ions in liquid → current can pass", "ద్రవంలో స్వేచ్ఛా అయాన్లు → విద్యుత్ వెళ్తుంది", "द्रव में मुक्त आयन → धारा चल सकती है"),
    doneBody: L(
      "LED testers glow when a few ions are present. Bubbles at electrodes show gases from electrolysis. Electroplating is the same idea used to coat a cheap metal with a useful one.",
      "కొన్ని అయాన్లుంటే LED టెస్టర్ వెలుగుతుంది. ఎలక్ట్రోడ్ల వద్ద బుడగలు విద్యుద్విశ్లేషణ వాయువులు. ఎలక్ట్రోప్లేటింగ్ అదే ఆలోచన — చవక లోహంపై ఉపయోగకరమైన పూత.",
      "थोड़े आयन हों तो LED टेस्टर जलता है। इलेक्ट्रोड पर बुलबुले विद्युत-अपघटन की गैसें हैं। इलेक्ट्रोप्लेटिंग वही विचार है — सस्ती धातु पर उपयोगी परत।",
    ),
    questions: [
      {
        prompt: L("Distilled water does not light the bulb because", "డిస్టిల్డ్ నీరు బల్బు వెలిగించదు ఎందుకు?", "आसुत जल बल्ब इसलिए नहीं जलाता क्योंकि"),
        options: [
          L("it has almost no ions", "దాదాపు అయాన్లు లేవు", "लगभग आयन नहीं हैं"),
          L("it is a metal", "అది లోహం", "यह धातु है"),
          L("it is too blue", "మరీ నీలంగా ఉంది", "यह बहुत नीला है"),
        ],
        why: L(
          "Pure water has very few ions. Tap water conducts a little because of dissolved salts.",
          "శుద్ధ నీటిలో అయాన్లు చాలా తక్కువ. కుళాయి నీరు కరిగిన లవణాల వల్ల కొద్దిగా వాహకం.",
          "शुद्ध जल में आयन बहुत कम। नल के पानी में घुले लवणों से थोड़ी चालकता होती है।",
        ),
      },
      {
        prompt: L("An electrolyte is a liquid that", "విద్యుత్ విశ్లేష్యం అంటే", "विद्युत-अपघट्य वह द्रव है जो"),
        options: [
          L("contains ions and can conduct", "అయాన్లుండి వాహకం కాగలదు", "आयन रखता है और चालन कर सकता है"),
          L("is always oil", "ఎప్పుడూ నూనె", "हमेशा तेल होता है"),
          L("never conducts", "ఎప్పుడూ వాహకం కాదు", "कभी चालन नहीं करता"),
        ],
        why: L(
          "Salt solution, acids, and bases are electrolytes. Sugar solution is not, even though it is a solution.",
          "ఉప్పు ద్రావణం, ఆమ్లాలు, క్షారాలు విద్యుత్ విశ్లేష్యాలు. చక్కెర ద్రావణం ద్రావణమైనా కాదు.",
          "नमक घोल, अम्ल और क्षार विद्युत-अपघट्य हैं। चीनी का घोल घोल होते हुए भी नहीं है।",
        ),
      },
      {
        prompt: L("In copper plating, the iron key is the", "రాగి పూతలో ఇనుప కీ", "ताँबा चढ़ाने में लोहे की चाबी"),
        options: [
          L("cathode — it receives copper", "కాథోడ్ — రాగి అందుకుంటుంది", "कैथोड — ताँबा पाती है"),
          L("battery", "బ్యాటరీ", "बैटरी"),
          L("insulator", "ఇన్సులేటర్", "कुचालक"),
        ],
        why: L(
          "Positive copper ions move to the negative electrode (the key) and become copper metal.",
          "ధన రాగి అయాన్లు ఋణ ఎలక్ట్రోడ్ (కీ) వైపు వెళ్లి రాగి లోహం అవుతాయి.",
          "धनात्मक ताँबा आयन ऋणात्मक इलेक्ट्रोड (चाबी) की ओर जाकर ताँबा धातु बनते हैं।",
        ),
      },
      {
        prompt: L("Sugar solution is a poor conductor because sugar", "చక్కెర ద్రావణం బలహీన వాహకం ఎందుకు?", "चीनी का घोल खराब चालक है क्योंकि चीनी"),
        options: [
          L("does not make ions in water", "నీటిలో అయాన్లు ఇవ్వదు", "पानी में आयन नहीं बनाती"),
          L("is a metal", "లోహం", "धातु है"),
          L("blocks all light", "కాంతిని ఆపుతుంది", "सारी रोशनी रोकती है"),
        ],
        why: L(
          "Sugar molecules stay whole. No free charges, no current, no glow.",
          "చక్కెర అణువులు అలాగే ఉంటాయి. స్వేచ్ఛా ఆవేశాలు లేవు, విద్యుత్ లేదు, మెరుపు లేదు.",
          "चीनी के अणु पूरे रहते हैं। मुक्त आवेश नहीं, धारा नहीं, चमक नहीं।",
        ),
      },
    ],
    controls: {
      power: L("Tester on", "టెస్టర్ ఆన్", "टेस्टर चालू"),
      powerOff: L("Tester off", "టెస్టర్ ఆఫ్", "टेस्टर बंद"),
      pickLiquid: L("1. Tap a liquid", "1. ద్రవం నొక్కండి", "1. द्रव दबाएँ"),
      liquid: L("Liquid", "ద్రవం", "द्रव"),
      distilled: L("Distilled water", "డిస్టిల్డ్ నీరు", "आसुत जल"),
      tap: L("Tap water", "కుళాయి నీరు", "नल का पानी"),
      salt: L("Salt water", "ఉప్పు నీరు", "नमक पानी"),
      sugar: L("Sugar water", "చక్కెర నీరు", "चीनी पानी"),
      lemon: L("Lemon juice", "నిమ్మరసం", "नींबू रस"),
      oil: L("Cooking oil", "వంట నూనె", "खाना पकाने का तेल"),
      acid: L("Dilute acid", "పలచని ఆమ్లం", "पतला अम्ल"),
      plate: L("Start copper plating", "రాగి పూత మొదలుపెట్టు", "ताँबा चढ़ाना शुरू"),
      plating: L("Plating the key", "కీపై పూత", "चाबी पर परत"),
    },
    explains: {
      glow: L(
        "The bulb is the proof: ions are moving. Brightness follows how many ions are free.",
        "బల్బే నిరూపణ: అయాన్లు కదులుతున్నాయి. మెరుపు స్వేచ్ఛా అయాన్ల సంఖ్యను అనుసరిస్తుంది.",
        "बल्ब प्रमाण है: आयन चल रहे हैं। चमक मुक्त आयनों की संख्या के साथ है।",
      ),
      dark: L(
        "No glow. This liquid has almost no free ions, so the circuit through the beaker is broken.",
        "మెరుపు లేదు. ఈ ద్రవంలో స్వేచ్ఛా అయాన్లు దాదాపు లేవు, కాబట్టి బీకర్ గుండా సర్క్యూట్ తెగింది.",
        "चमक नहीं। इस द्रव में मुक्त आयन लगभग नहीं, इसलिए बीकर से परिपथ टूटा है।",
      ),
      plate: L(
        "Copper ions from the solution become copper metal on the key. The key looks reddish.",
        "ద్రావణంలోని రాగి అయాన్లు కీపై రాగి లోహం అవుతాయి. కీ ఎరుపుగా కనిపిస్తుంది.",
        "घोल के ताँबा आयन चाबी पर ताँबा धातु बनते हैं। चाबी लाल दिखती है।",
      ),
    },
  },
};

export const labs: Record<LabId, LabCopy> = { ...chemistryLabs, ...EXTRA_LABS };

export const CHOICE_IDS: Record<LabId, string[]> = {
  fibres: ["cotton", "wool", "nylon", "plastic"],
  rusting: ["air", "water", "both", "neither"],
  displacement: ["nothing", "coat", "green", "melt"],
  fuels: ["forever", "crops", "runout", "factory"],
  combustion: ["inner", "middle", "outer", "wax"],
  electrolyte: ["distilled", "sugar", "salt", "oil"],
  ...EXTRA_CHOICES,
};

export const CORRECT: Record<LabId, string> = {
  fibres: "nylon",
  rusting: "both",
  displacement: "coat",
  fuels: "runout",
  combustion: "outer",
  electrolyte: "salt",
  ...EXTRA_CORRECT,
};

export const QUIZ_ANSWERS: Record<LabId, number[]> = {
  fibres: [2, 0, 1, 1],
  rusting: [0, 1, 0, 1],
  displacement: [0, 1, 2, 0],
  fuels: [1, 0, 0, 0],
  combustion: [2, 0, 0, 1],
  electrolyte: [0, 0, 0, 0],
  ...EXTRA_QUIZ,
};
