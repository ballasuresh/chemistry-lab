# -*- coding: utf-8 -*-
from pathlib import Path

PHYSICS = r'''  pressure: {
    title: L("Force and pressure", "బలం మరియు పీడనం", "बल और दाब"),
    chapter: L("Force and pressure", "బలం మరియు పీడనం", "बल और दाब"),
    hook: L("A force is a push or a pull. The same force on a tiny area means large pressure.", "బలం అంటే నెట్టు లేదా లాగడం. ఒకే బలం చిన్న వైశాల్యంపై పెద్ద పీడనం.", "बल धक्का या खिंचाव है। समान बल छोटे क्षेत्र पर बड़ा दाब देता है।"),
    job: L("Compare a wide area with a sharp point.", "వెడల్పు తలం, పదును కొన పోల్చండి.", "चौड़े क्षेत्र और नुकीले सिरे की तुलना करें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("The same force on a smaller area makes the pressure", "ఒకే బలం చిన్న వైశాల్యంపై పడితే పీడనం", "समान बल छोटे क्षेत्र पर हो तो दाब"),
    predictNow: L("Pressure = force ÷ area. Force also has a direction.", "పీడనం = బలం ÷ వైశాల్యం. బలానికి దిశ కూడా ఉంటుంది.", "दाब = बल ÷ क्षेत्रफल। बल की दिशा भी होती है।"),
    predictGroup: L("What happens to pressure?", "పీడనానికి ఏమవుతుంది?", "दाब का क्या होता है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Slide the area up to a wide foot, then down to a sharp point.", "వైశాల్యాన్ని వెడల్పు పాదం వరకు, తర్వాత పదును కొన వరకు జరపండి.", "क्षेत्रफल को चौड़े पैर तक, फिर नुकीले सिरे तक ले जाएँ।"),
    need: L("Try both a wide area and a tiny area.", "వెడల్పు, చిన్న వైశాల్యాలు రెండూ చూడండి.", "चौड़ा और बहुत छोटा क्षेत्र दोनों आज़माएँ।"),
    proveKicker: L("Force, area, and air", "బలం, వైశాల్యం, గాలి", "बल, क्षेत्रफल और हवा"),
    proveBody: L(
      "Force is a push or a pull. It can change speed or direction. Contact forces need touch (muscular force, friction). Non-contact forces act at a distance (magnetic, electrostatic, gravity). Pressure = Force / Area; unit pascal (N/m²). Liquids exert pressure on the walls and bottom; at the same depth the pressure is equal. Atmospheric pressure is the weight of air on unit area.",
      "బలం నెట్టు లేదా లాగడం. వేగం లేదా దిశ మార్చవచ్చు. స్పర్శ బలాలు తాకి పనిచేస్తాయి (కండర బలం, ఘర్షణ). అస్పర్శ బలాలు దూరం నుంచి (అయస్కాంత, స్థిరవిద్యుత్, గురుత్వం). పీడనం = బలం / వైశాల్యం; పాస్కల్. ద్రవాలు గోడలు, అడుగుపై పీడనం ఇస్తాయి; ఒకే లోతులో సమానం. వాతావరణ పీడనం గాలి బరువు.",
      "बल धक्का या खिंचाव है। गति या दिशा बदल सकता है। संपर्क बल छूकर लगते हैं (पेशीय बल, घर्षण)। अ-संपर्क बल दूर से लगते हैं (चुंबकीय, स्थिरवैद्युत, गुरुत्व)। दाब = बल / क्षेत्रफल; पास्कल। द्रव दीवारों और तल पर दाब डालते हैं; समान गहराई पर बराबर। वायुमंडलीय दाब हवा का भार है।",
    ),
    formula: L("Pressure = Force / Area", "పీడనం = బలం / వైశాల్యం", "दाब = बल / क्षेत्रफल"),
    doneBody: L(
      "A sharp knife cuts because its edge has a tiny area, so the pressure is high. Broad camel feet and bag straps lower pressure. Inside us, body fluids balance atmospheric pressure.",
      "పదునైన కత్తి అంచు చిన్న వైశాల్యం కాబట్టి పీడనం ఎక్కువ. ఒంటె పాదాలు, సంచి పట్టీలు పీడనం తగ్గిస్తాయి. శరీర ద్రవాలు వాతావరణ పీడనాన్ని సమతుల్యం చేస్తాయి.",
      "तेज़ चाकू की धार का क्षेत्र छोटा है, दाब अधिक। ऊँट के पैर और पट्टियाँ दाब घटाती हैं। शरीर के द्रव वायुमंडलीय दाब संतुलित करते हैं।",
    ),
    questions: [
      q(
        ["The SI unit of pressure is the", "పీడనం SI ప్రమాణం", "दाब की SI इकाई"],
        [
          ["newton", "న్యూటన్", "न्यूटन"],
          ["pascal", "పాస్కల్", "पास्कल"],
          ["metre", "మీటరు", "मीटर"],
        ],
        ["1 pascal = 1 newton per square metre.", "1 పాస్కల్ = 1 న్యూటన్ / చదరపు మీటరు.", "1 पास्कल = 1 न्यूटन प्रति वर्ग मीटर।"],
      ),
      q(
        ["Gravity is an example of a", "గురుత్వం ఉదాహరణ", "गुरुत्व उदाहरण है"],
        [
          ["contact force only", "స్పర్శ బలం మాత్రమే", "केवल संपर्क बल"],
          ["non-contact force", "అస్పర్శ బలం", "अ-संपर्क बल"],
          ["sound wave", "ధ్వని తరంగం", "ध्वनि तरंग"],
        ],
        ["Gravity pulls without touching the object.", "గురుత్వం తాకకుండా లాగుతుంది.", "गुरुत्व बिना छुए खींचता है।"],
      ),
      q(
        ["Liquids at the same depth exert", "ఒకే లోతులో ద్రవాలు ఇచ్చేది", "समान गहराई पर द्रव देते हैं"],
        [
          ["zero pressure", "సున్నా పీడనం", "शून्य दाब"],
          ["equal pressure", "సమాన పీడనం", "समान दाब"],
          ["pressure only upward", "పైకి మాత్రమే పీడనం", "केवल ऊपर दाब"],
        ],
        ["Liquid pressure depends on depth, not on the container’s shape.", "ద్రవ పీడనం లోతుపై ఆధారపడుతుంది, పాత్ర ఆకారంపై కాదు.", "द्रव दाब गहराई पर निर्भर करता है, बर्तन के आकार पर नहीं।"],
      ),
      q(
        ["A sharp knife cuts well because of", "పదునైన కత్తి బాగా కోసేది ఎందుకంటే", "तेज़ चाकू इसलिए अच्छा काटता है क्योंकि"],
        [
          ["a large area", "పెద్ద వైశాల్యం", "बड़ा क्षेत्रफल"],
          ["a small area and high pressure", "చిన్న వైశాల్యం, ఎక్కువ పీడనం", "छोटा क्षेत्र और अधिक दाब"],
          ["zero force", "బలం సున్నా", "शून्य बल"],
        ],
        ["The edge concentrates the force.", "అంచు బలాన్ని ఒక చోట పెడుతుంది.", "धार बल को एक जगह समेटती है।"],
      ),
    ],
    controls: {
      force: L("Force (N)", "బలం (N)", "बल (N)"),
      area: L("Area (cm²)", "వైశాల్యం (cm²)", "क्षेत्रफल (cm²)"),
      pressure: L("Pressure", "పీడనం", "दाब"),
    },
    explains: {
      sharp: L("The point is tiny, so the foam dents deeply. High pressure.", "కొన చిన్నది, నురుగు లోతుగా కుంగుతుంది. ఎక్కువ పీడనం.", "सिरा छोटा है, फोम गहरा धँसता है। अधिक दाब।"),
      wide: L("The same force is spread out, so the dent is shallow. Low pressure.", "అదే బలం విస్తరించింది, గుంత లోతు తక్కువ. తక్కువ పీడనం.", "वही बल फैल गया, गड्ढा उथला। कम दाब।"),
      mid: L("Pressure falls when area grows, and rises when area shrinks.", "వైశాల్యం పెరిగితే పీడనం తగ్గుతుంది, తగ్గితే పెరుగుతుంది.", "क्षेत्र बढ़ने पर दाब घटता है, घटने पर बढ़ता है।"),
    },
  },
  friction: {
    title: L("Friction", "ఘర్షణ", "घर्षण"),
    chapter: L("Friction", "ఘర్షణ", "घर्षण"),
    hook: L("Friction opposes relative motion. Rough ground stops the block sooner.", "ఘర్షణ సాపేక్ష చలనాన్ని అడ్డుకుంటుంది. గరుకు నేల బ్లాక్‌ను త్వరగా ఆపుతుంది.", "घर्षण आपेक्षिक गति का विरोध करता है। खुरदरी ज़मीन ब्लॉक जल्दी रोकती है।"),
    job: L("Compare ice with sandpaper.", "మంచు, గరుకు కాగితం పోల్చండి.", "बर्फ और सैंडपेपर की तुलना करें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("A box stops quickest on", "ఒక పెట్టె త్వరగా ఆగేది", "एक डिब्बा सबसे जल्दी रुकता है"),
    predictNow: L("Friction is greater on a rough surface.", "గరుకు తలంపై ఘర్షణ ఎక్కువ.", "खुरदरी सतह पर घर्षण अधिक होता है।"),
    predictGroup: L("Which surface?", "ఏ తలం?", "कौन-सी सतह?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Tap ice, then tap sandpaper. Watch how far the block travels.", "మంచు నొక్కి, తర్వాత గరుకు కాగితం నొక్కండి. బ్లాక్ ఎంత దూరం వెళ్తుందో చూడండి.", "बर्फ दबाएँ, फिर सैंडपेपर। ब्लॉक कितनी दूर जाता है, देखें।"),
    need: L("Try both a smooth surface and a rough one.", "నునుపు తలం, గరుకు తలం రెండూ చూడండి.", "चिकनी और खुरदरी दोनों सतहें आज़माएँ।"),
    proveKicker: L("Friend and foe", "స్నేహితుడు, శత్రువు", "मित्र और शत्रु"),
    proveBody: L(
      "Friction opposes relative motion between surfaces in contact. It depends on roughness and how hard the surfaces press. Static friction > sliding friction > rolling friction. We need friction to walk and write. Lubricants, wheels, and ball bearings reduce it. Fluids also cause friction; streamlined shapes cut fluid friction.",
      "ఘర్షణ స్పర్శ తలాల సాపేక్ష చలనాన్ని అడ్డుకుంటుంది. గరుకుదనం, ఒత్తిడిపై ఆధారపడుతుంది. స్థిర ఘర్షణ > జారు ఘర్షణ > దొర్లు ఘర్షణ. నడవడానికి, రాయడానికి కావాలి. నూనె, చక్రాలు, బాల్ బేరింగ్‌లు తగ్గిస్తాయి. ద్రవాల్లో కూడా ఘర్షణ; స్ట్రీమ్‌లైన్ ఆకారం తగ్గిస్తుంది.",
      "घर्षण संपर्क सतहों की आपेक्षिक गति का विरोध करता है। खुरदरापन और दबाव पर निर्भर। स्थैतिक > सर्पी > लोटन घर्षण। चलने-लिखने के लिए ज़रूरी। स्नेहक, पहिए, बॉल बेयरिंग घटाते हैं। तरल घर्षण भी होता है; धारारेखित आकार इसे घटाता है।",
    ),
    formula: L("Friction opposes relative motion", "ఘర్షణ సాపేక్ష చలనాన్ని అడ్డుకుంటుంది", "घर्षण आपेक्षिक गति का विरोध करता है"),
    doneBody: L(
      "Ice has little friction, so the block slides far. Sandpaper has a lot, so the block hardly moves. Powder on a carrom board reduces friction.",
      "మంచుకు ఘర్షణ తక్కువ, బ్లాక్ దూరం జారుతుంది. గరుకు కాగితానికి ఎక్కువ. క్యారమ్ బోర్డుపై పొడి ఘర్షణ తగ్గిస్తుంది.",
      "बर्फ पर घर्षण कम, ब्लॉक दूर फिसलता है। सैंडपेपर पर अधिक। कैरम बोर्ड पर पाउडर घर्षण घटाता है।",
    ),
    questions: [
      q(
        ["Friction acts", "ఘర్షణ పనిచేసేది", "घर्षण लगता है"],
        [
          ["along the motion", "చలన దిశలో", "गति की दिशा में"],
          ["opposite to relative motion", "సాపేక్ష చలనానికి వ్యతిరేకంగా", "आपेक्षिक गति के विपरीत"],
          ["only upward", "పైకి మాత్రమే", "केवल ऊपर"],
        ],
        ["It always opposes the relative motion of the surfaces.", "తలాల సాపేక్ష చలనాన్ని ఎప్పుడూ అడ్డుకుంటుంది.", "यह सतहों की आपेक्षिक गति का सदैव विरोध करता है।"],
      ),
      q(
        ["Which is usually the smallest?", "సాధారణంగా అతి చిన్నది", "आमतौर पर सबसे छोटा"],
        [
          ["static friction", "స్థిర ఘర్షణ", "स्थैतिक घर्षण"],
          ["sliding friction", "జారు ఘర్షణ", "सर्पी घर्षण"],
          ["rolling friction", "దొర్లు ఘర్షణ", "लोटन घर्षण"],
        ],
        ["Rolling friction is smaller than sliding friction.", "దొర్లు ఘర్షణ జారు ఘర్షణ కంటే తక్కువ.", "लोटन घर्षण सर्पी घर्षण से कम होता है।"],
      ),
      q(
        ["Ball bearings are used to", "బాల్ బేరింగ్‌లు వాడేది", "बॉल बेयरिंग इसलिए लगते हैं ताकि"],
        [
          ["increase friction", "ఘర్షణ పెంచేందుకు", "घर्षण बढ़े"],
          ["remove gravity", "గురుత్వం తీసేందుకు", "गुरुत्व हट जाए"],
          ["reduce friction", "ఘర్షణ తగ్గించేందుకు", "घर्षण घटे"],
        ],
        ["Rolling replaces a hard slide.", "దొర్లడం కఠినమైన జారుడును మారుస్తుంది.", "लुढ़कना कठिन फिसलन की जगह लेता है।"],
      ),
      q(
        ["Friction produces", "ఘర్షణ పుట్టించేది", "घर्षण उत्पन्न करता है"],
        [
          ["only cold", "చలి మాత్రమే", "केवल ठंड"],
          ["heat", "వేడి", "ऊष्मा"],
          ["a vacuum", "శూన్యం", "निर्वात"],
        ],
        ["Rubbing your hands makes them warm.", "చేతులు రుద్దితే వేడెక్కుతాయి.", "हाथ रगड़ने पर गर्म होते हैं।"],
      ),
    ],
    controls: {
      ice: L("Ice", "మంచు", "बर्फ"),
      wood: L("Wood", "కలప", "लकड़ी"),
      sand: L("Sandpaper", "గరుకు కాగితం", "सैंडपेपर"),
      push: L("Push", "నెట్టు", "धक्का"),
      travel: L("How far it slides", "ఎంత దూరం జారుతుంది", "कितनी दूर फिसलता है"),
    },
    explains: {
      rough: L("Sandpaper grips the block. Most of the push is used up at once.", "గరుకు కాగితం బ్లాక్‌ను పట్టుకుంటుంది. నెట్టు వెంటనే అయిపోతుంది.", "सैंडपेपर ब्लॉक को पकड़ता है। धक्का तुरंत खत्म हो जाता है।"),
      smooth: L("Ice has little grip, so the same push carries the block farther.", "మంచుకు పట్టు తక్కువ, అదే నెట్టు బ్లాక్‌ను దూరం తీసుకెళ్తుంది.", "बर्फ पर पकड़ कम है, वही धक्का ब्लॉक को दूर ले जाता है।"),
      mid: L("Wood sits between ice and sandpaper.", "కలప మంచు, గరుకు కాగితం మధ్యలో ఉంటుంది.", "लकड़ी बर्फ और सैंडपेपर के बीच है।"),
    },
  },
  sound: {
    title: L("Sound", "ధ్వని", "ध्वनि"),
    chapter: L("Sound", "ధ్వని", "ध्वनि"),
    hook: L("Sound is produced by vibration. Loudness and pitch are different.", "ధ్వని కంపనం వల్ల పుడుతుంది. తీవ్రత, శ్రుతి వేరు.", "ध्वनि कंपन से पैदा होती है। प्रबलता और तारत्व अलग हैं।"),
    job: L("Make a loud sound and a high pitch.", "బిగ్గర ధ్వని, ఎక్కువ శ్రుతి చేయండి.", "तेज़ ध्वनि और ऊँचा तारत्व बनाएँ।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("A louder sound has a", "బిగ్గర ధ్వనికి ఉండేది", "अधिक प्रबल ध्वनि में होता है"),
    predictNow: L("Loudness comes from amplitude. Pitch comes from frequency.", "తీవ్రత కంపన పరిమితి నుంచి. శ్రుతి పౌనఃపున్యం నుంచి.", "प्रबलता आयाम से। तारत्व आवृत्ति से।"),
    predictGroup: L("What makes a sound louder?", "ధ్వని బిగ్గర ఎలా?", "ध्वनि तेज़ कैसे होती है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Raise the loudness slider, then raise the pitch slider.", "ధ్వని తీవ్రత స్లైడర్ పెంచండి, తర్వాత శ్రుతి స్లైడర్ పెంచండి.", "प्रबलता स्लाइडर बढ़ाएँ, फिर तारत्व स्लाइडर बढ़ाएँ।"),
    need: L("Make it both loud and high.", "బిగ్గరగా, ఎత్తు శ్రుతిగా చేయండి.", "इसे तेज़ और ऊँचा दोनों बनाएँ।"),
    proveKicker: L("Vibration needs a medium", "కంపనానికి యానకం కావాలి", "कंपन को माध्यम चाहिए"),
    proveBody: L(
      "Sound is produced by vibration — a rapid to-and-fro motion. Amplitude sets loudness. Frequency sets pitch (unit hertz). We speak with the larynx (voice box); vocal cords vibrate. Sound needs a medium such as air, water, or a solid. It cannot travel through a vacuum.",
      "ధ్వని కంపనం వల్ల — వేగంగా ముందు వెనుక కదలిక. కంపన పరిమితి తీవ్రత. పౌనఃపున్యం శ్రుతి (హెర్ట్జ్). మనం కంఠం (లారింక్స్)తో మాట్లాడతాం; స్వరతంతువులు కంపిస్తాయి. ధ్వనికి గాలి, నీరు లేదా ఘన యానకం కావాలి. శూన్యంలో ప్రయాణించదు.",
      "ध्वनि कंपन से पैदा होती है — तेज़ आगे-पीछे गति। आयाम प्रबलता तय करता है। आवृत्ति तारत्व (हर्ट्ज़)। हम स्वरयंत्र से बोलते हैं; स्वर रज्जु कंपन करती हैं। ध्वनि को वायु, जल या ठोस माध्यम चाहिए। निर्वात में नहीं चलती।",
    ),
    formula: L("Loudness ← amplitude    Pitch ← frequency", "తీవ్రత ← కంపన పరిమితి    శ్రుతి ← పౌనఃపున్యం", "प्रबलता ← आयाम    तारत्व ← आवृत्ति"),
    doneBody: L(
      "A bigger swing of the vibration is louder. More vibrations each second sound higher. Tight, thin vocal cords give a higher voice.",
      "కంపనం పెద్దదైతే బిగ్గర. సెకనుకు ఎక్కువ కంపనాలు ఎక్కువ శ్రుతి. బిగుసుగా, సన్నగా ఉన్న స్వరతంతువులు ఎక్కువ శ్రుతి.",
      "कंपन का बड़ा झूला अधिक प्रबल। हर सेकंड अधिक कंपन ऊँचा स्वर। कसी, पतली स्वर रज्जु ऊँची आवाज़ देती हैं।",
    ),
    questions: [
      q(
        ["Sound is produced by", "ధ్వని పుట్టేది", "ध्वनि पैदा होती है"],
        [
          ["only colour change", "రంగు మార్పు మాత్రమే", "केवल रंग बदलने से"],
          ["vibration", "కంపనం", "कंपन से"],
          ["gravity alone", "గురుత్వం మాత్రమే", "केवल गुरुत्व से"],
        ],
        ["A vibrating object pushes the medium again and again.", "కంపిస్తున్న వస్తువు యానకాన్ని మళ్లీ మళ్లీ నెడుతుంది.", "कंपन करती वस्तु माध्यम को बार-बार धकेलती है।"],
      ),
      q(
        ["Pitch depends on", "శ్రుతి ఆధారపడేది", "तारत्व निर्भर करता है"],
        [
          ["amplitude", "కంపన పరిమితి", "आयाम"],
          ["colour", "రంగు", "रंग"],
          ["frequency", "పౌనఃపున్యం", "आवृत्ति"],
        ],
        ["Frequency is how many vibrations happen each second.", "పౌనఃపున్యం అంటే సెకనుకు ఎన్ని కంపనాలు.", "आवृत्ति हर सेकंड के कंपनों की संख्या है।"],
      ),
      q(
        ["Sound cannot travel through", "ధ్వని ప్రయాణించలేనిది", "ध्वनि नहीं चल सकती"],
        [
          ["air", "గాలి", "हवा"],
          ["water", "నీరు", "पानी"],
          ["a vacuum", "శూన్యం", "निर्वात"],
        ],
        ["There are no particles in a vacuum to pass the vibration on.", "శూన్యంలో కంపనం మోసే కణాలు లేవు.", "निर्वात में कंपन आगे बढ़ाने वाले कण नहीं हैं।"],
      ),
      q(
        ["We produce speech mainly with the", "మాట ప్రధానంగా పుట్టేది", "बोलने की आवाज़ मुख्यतः बनती है"],
        [
          ["stomach only", "కడుపు మాత్రమే", "केवल पेट से"],
          ["larynx (voice box)", "కంఠం (లారింక్స్)", "स्वरयंत्र से"],
          ["ear drum alone", "చెవి పొర మాత్రమే", "केवल कान के पर्दे से"],
        ],
        ["Vocal cords in the larynx vibrate to make voice.", "కంఠంలోని స్వరతంతువులు కంపించి స్వరం ఇస్తాయి.", "स्वरयंत्र की स्वर रज्जु कंपन कर आवाज़ बनाती हैं।"],
      ),
    ],
    controls: {
      amp: L("Loudness", "ధ్వని తీవ్రత", "प्रबलता"),
      freq: L("Pitch (Hz)", "శ్రుతి (Hz)", "तारत्व (Hz)"),
      wave: L("Wave", "తరంగం", "तरंग"),
    },
    explains: {
      both: L("Tall waves are loud. Waves packed close together are high.", "ఎత్తు తరంగాలు బిగ్గర. దగ్గరగా ఉన్న తరంగాలు ఎక్కువ శ్రుతి.", "ऊँची तरंगें तेज़ हैं। पास-पास तरंगें ऊँचा स्वर हैं।"),
      loud: L("The waves are tall. That is a large amplitude.", "తరంగాలు ఎత్తుగా ఉన్నాయి. అది పెద్ద కంపన పరిమితి.", "तरंगें ऊँची हैं। यह बड़ा आयाम है।"),
      high: L("The waves are close together. That is a high frequency.", "తరంగాలు దగ్గరగా ఉన్నాయి. అది ఎక్కువ పౌనఃపున్యం.", "तरंगें पास हैं। यह अधिक आवृत्ति है।"),
      quiet: L("Short, spread-out waves are soft and low.", "పొట్టి, విడివిడి తరంగాలు మెత్తగా, తక్కువ శ్రుతిగా ఉంటాయి.", "छोटी, फैली तरंगें धीमी और नीची हैं।"),
    },
  },
  light: {
    title: L("Light", "కాంతి", "प्रकाश"),
    chapter: L("Light", "కాంతి", "प्रकाश"),
    hook: L("Aim a ray at a mirror. Angle of incidence equals angle of reflection.", "అద్దంపై కిరణం వేయండి. పతన కోణం = పరావర్తన కోణం.", "दर्पण पर किरण डालें। आपतन कोण = परावर्तन कोण।"),
    job: L("Check a small angle and a large angle.", "చిన్న కోణం, పెద్ద కోణం చూడండి.", "एक छोटा और एक बड़ा कोण जाँचें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("A ray hits a mirror at 40° to the normal. It reflects at", "కిరణం అభిలంబానికి 40° వద్ద అద్దాన్ని తాకుతుంది. పరావర్తనం", "किरण अभिलंब से 40° पर दर्पण से टकराती है। परावर्तन"),
    predictNow: L("Measure both angles from the normal, not from the mirror.", "రెండు కోణాలు అద్దం నుంచి కాదు, అభిలంబం నుంచి కొలవండి.", "दोनों कोण दर्पण से नहीं, अभिलंब से नापें।"),
    predictGroup: L("What is the reflected angle?", "పరావర్తన కోణం ఎంత?", "परावर्तन कोण कितना है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Slide the angle to 25° or less, then to 65° or more.", "కోణాన్ని 25° లేదా తక్కువకు, తర్వాత 65° లేదా ఎక్కువకు జరపండి.", "कोण को 25° या कम, फिर 65° या अधिक ले जाएँ।"),
    need: L("Try both a small angle and a large angle.", "చిన్న కోణం, పెద్ద కోణం రెండూ చూడండి.", "छोटा और बड़ा दोनों कोण आज़माएँ।"),
    proveKicker: L("Laws of reflection", "పరావర్తన నియమాలు", "परावर्तन के नियम"),
    proveBody: L(
      "Angle of incidence = angle of reflection. The normal is perpendicular to the mirror. A plane-mirror image is virtual, erect, laterally inverted, and the same size. Smooth surfaces give regular reflection; rough surfaces give diffused reflection. A prism disperses white sunlight into a spectrum of colours.",
      "పతన కోణం = పరావర్తన కోణం. అభిలంబం అద్దానికి లంబం. సమతల అద్దపు ప్రతిబింబం అభాసి, నిటారు, పార్శ్వ విలోమం, అదే పరిమాణం. నునుపు తలం నియమిత పరావర్తనం; గరుకు తలం వికీర్ణ పరావర్తనం. ప్రిజం తెల్లని సూర్యకాంతిని వర్ణపటంగా విడదీస్తుంది.",
      "आपतन कोण = परावर्तन कोण। अभिलंब दर्पण पर लंब। समतल दर्पण का प्रतिबिंब आभासी, सीधा, पार्श्व व्युत्क्रम और समान आकार। चिकनी सतह नियमित परावर्तन; खुरदरी विसरित। प्रिज़्म श्वेत सूर्यप्रकाश को वर्णक्रम में बाँटता है।",
    ),
    formula: L("∠i = ∠r", "∠i = ∠r", "∠i = ∠r"),
    doneBody: L(
      "A 40° ray reflects at 40°. We see most objects by reflected light. The Moon also shines by reflecting sunlight. Take care of your eyes — never look directly at the Sun.",
      "40° కిరణం 40° వద్ద పరావర్తనం. చాలా వస్తువులు ప్రతిబింబ కాంతితో కనిపిస్తాయి. చంద్రుడు కూడా సూర్యకాంతిని ప్రతిబింబిస్తాడు. కళ్లు జాగ్రత్త — సూర్యుణ్ణి నేరుగా చూడకండి.",
      "40° की किरण 40° पर परावर्तित होती है। अधिकतर वस्तुएँ परावर्तित प्रकाश से दिखती हैं। चंद्रमा भी सूर्यप्रकाश परावर्तित करता है। आँखों का ध्यान रखें — सूर्य को सीधे न देखें।",
    ),
    questions: [
      q(
        ["The law of reflection says", "పరావర్తన నియమం", "परावर्तन का नियम"],
        [
          ["i + r = 90°", "i + r = 90°", "i + r = 90°"],
          ["i = r", "i = r", "i = r"],
          ["i = 2r", "i = 2r", "i = 2r"],
        ],
        ["The two angles, measured from the normal, are equal.", "అభిలంబం నుంచి కొలిచిన రెండు కోణాలు సమానం.", "अभिलंब से नापे दोनों कोण बराबर हैं।"],
      ),
      q(
        ["The normal is", "అభిలంబం", "अभिलंब"],
        [
          ["parallel to the mirror", "అద్దానికి సమాంతరం", "दर्पण के समांतर"],
          ["the same as the ray", "కిరణం లాగే", "किरण के समान"],
          ["perpendicular to the mirror", "అద్దానికి లంబం", "दर्पण पर लंब"],
        ],
        ["The normal stands at 90° to the surface.", "అభిలంబం తలానికి 90° వద్ద నిలుస్తుంది.", "अभिलंब सतह पर 90° पर खड़ा है।"],
      ),
      q(
        ["The image in a plane mirror is", "సమతల అద్దంలో ప్రతిబింబం", "समतल दर्पण में प्रतिबिंब"],
        [
          ["real and inverted", "నిజం, తలక్రిందులు", "वास्तविक और उलटा"],
          ["virtual, erect, laterally inverted", "అభాసి, నిటారు, పార్శ్వ విలోమం", "आभासी, सीधा, पार्श्व व्युत्क्रम"],
          ["always smaller", "ఎప్పుడూ చిన్నది", "हमेशा छोटा"],
        ],
        ["Left and right swap. You cannot catch it on a screen.", "ఎడమ-కుడి మారతాయి. తెరపై పట్టలేం.", "बाएँ-दाएँ बदल जाते हैं। पर्दे पर नहीं पकड़ा जा सकता।"],
      ),
      q(
        ["Splitting white light into colours is called", "తెల్లని కాంతి రంగులుగా విడిపోవడం", "श्वेत प्रकाश का रंगों में बँटना"],
        [
          ["reflection", "పరావర్తనం", "परावर्तन"],
          ["friction", "ఘర్షణ", "घर्षण"],
          ["dispersion", "విక్షేపణం", "विक्षेपण"],
        ],
        ["A prism disperses white light into a spectrum.", "ప్రిజం తెల్లని కాంతిని వర్ణపటంగా విడదీస్తుంది.", "प्रिज़्म श्वेत प्रकाश को वर्णक्रम में बाँटता है।"],
      ),
    ],
    controls: {
      angle: L("Angle to the normal", "అభిలంబానికి కోణం", "अभिलंब से कोण"),
      incidence: L("Incidence", "పతనం", "आपतन"),
      reflection: L("Reflection", "పరావర్తనం", "परावर्तन"),
    },
    explains: {
      law: L("The blue ray and the orange ray make the same angle with the normal.", "నీలి కిరణం, నారింజ కిరణం అభిలంబంతో ఒకే కోణం చేస్తాయి.", "नीली और नारंगी किरण अभिलंब से समान कोण बनाती हैं।"),
    },
  },
  charge: {
    title: L("Some natural phenomena", "కొన్ని ప్రకృతి దృగ్విషయాలు", "कुछ प्राकृतिक परिघटनाएँ"),
    chapter: L("Some natural phenomena", "కొన్ని ప్రకృతి దృగ్విషయాలు", "कुछ प्राकृतिक परिघटनाएँ"),
    hook: L("Like charges repel. Unlike charges attract. Lightning is a huge discharge.", "సజాతి వికర్షణ. విజాతి ఆకర్షణ. మెరుపు పెద్ద విసర్జన.", "सजातीय प्रतिकर्षण। विजातीय आकर्षण। बिजली बड़ा विसर्जन है।"),
    job: L("See repulsion and attraction.", "వికర్షణ, ఆకర్షణ చూడండి.", "प्रतिकर्षण और आकर्षण देखें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("Two balloons are both positive. They will", "రెండు బెలూన్లు ధనావేశం. అవి", "दो गुब्बारे दोनों धनात्मक हैं। वे"),
    predictNow: L("Like charges do not pull together.", "సజాతి ఆవేశాలు కలవవు.", "सजातीय आवेश पास नहीं आते।"),
    predictGroup: L("What will the balloons do?", "బెలూన్లు ఏమి చేస్తాయి?", "गुब्बारे क्या करेंगे?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Make both charges the same, then make them opposite.", "రెండూ ఒకే ఆవేశం చేయండి, తర్వాత వ్యతిరేకం చేయండి.", "दोनों आवेश समान करें, फिर विपरीत करें।"),
    need: L("Show both repulsion and attraction.", "వికర్షణ, ఆకర్షణ రెండూ చూపించండి.", "प्रतिकर्षण और आकर्षण दोनों दिखाएँ।"),
    proveKicker: L("Charge, lightning, earth", "ఆవేశం, మెరుపు, భూమి", "आवेश, बिजली, पृथ्वी"),
    proveBody: L(
      "Objects can be charged by rubbing. Like charges repel; unlike charges attract. Transfer of charge to the earth is earthing. Lightning is electric discharge between clouds or cloud and ground. A lightning conductor protects buildings. An earthquake is a sudden shaking from deep disturbance; strength is measured on the Richter scale.",
      "రుద్దితే ఆవేశం పుడుతుంది. సజాతి వికర్షణ; విజాతి ఆకర్షణ. భూమికి ఆవేశం పంపడం ఎర్తింగ్. మెరుపు మేఘాల మధ్య లేదా మేఘం-నేల విద్యుత్ విసర్జన. లైట్నింగ్ కండక్టర్ భవనాలను రక్షిస్తుంది. భూకంపం లోతు కలకలం; రిక్టర్ స్కేల్‌పై కొలుస్తారు.",
      "रगड़ से आवेश आता है। सजातीय प्रतिकर्षण; विजातीय आकर्षण। पृथ्वी को आवेश देना अर्थिंग। बिजली बादलों या बादल-ज़मीन के बीच विसर्जन। लाइटनिंग कंडक्टर इमारत बचाता है। भूकंप गहरा कंपन है; रिक्टर पैमाने पर मापा जाता है।",
    ),
    formula: L("Like charges repel. Unlike charges attract.", "సజాతి వికర్షణ. విజాతి ఆకర్షణ.", "सजातीय प्रतिकर्षण। विजातीय आकर्षण।"),
    doneBody: L(
      "In a thunderstorm stay inside a closed building. Do not stand under a tall tree. Lightning conductors and earthing keep charge paths safe.",
      "ఉరుముల వానలో మూసిన భవనంలో ఉండండి. ఎత్తైన చెట్టు కింద నిలబడకండి. లైట్నింగ్ కండక్టర్, ఎర్తింగ్ ఆవేశ మార్గాలను సురక్షితం చేస్తాయి.",
      "आँधी में बंद इमारत में रहें। ऊँचे पेड़ के नीचे न खड़े हों। लाइटनिंग कंडक्टर और अर्थिंग आवेश पथ सुरक्षित रखते हैं।",
    ),
    questions: [
      q(
        ["Like charges", "సజాతి ఆవేశాలు", "सजातीय आवेश"],
        [
          ["attract", "ఆకర్షించుకుంటాయి", "आकर्षित होते हैं"],
          ["repel", "వికర్షించుకుంటాయి", "प्रतिकर्षित होते हैं"],
          ["vanish", "మాయమవుతాయి", "गायब हो जाते हैं"],
        ],
        ["+ and + push apart. − and − also push apart.", "+,+ దూరం. −,− కూడా దూరం.", "+ और + दूर होते हैं। − और − भी दूर होते हैं।"],
      ),
      q(
        ["Transfer of charge to the earth is called", "భూమికి ఆవేశం పంపడం", "पृथ्वी को आवेश देना कहलाता है"],
        [
          ["dispersion", "విక్షేపణం", "विक्षेपण"],
          ["earthing", "ఎర్తింగ్", "अर्थिंग"],
          ["reflection", "పరావర్తనం", "परावर्तन"],
        ],
        ["Buildings use earthing for safety.", "భవనాలు సురక్ష కోసం ఎర్తింగ్ వాడతాయి.", "इमारतें सुरक्षा के लिए अर्थिंग का उपयोग करती हैं।"],
      ),
      q(
        ["Lightning is", "మెరుపు అంటే", "बिजली है"],
        [
          ["only a sound", "ధ్వని మాత్రమే", "केवल ध्वनि"],
          ["an electric discharge", "విద్యుత్ విసర్జన", "एक विद्युत विसर्जन"],
          ["only shoe friction", "బూట్ల ఘర్షణ మాత్రమే", "केवल जूते का घर्षण"],
        ],
        ["Charge jumps between a cloud and the ground or between clouds.", "ఆవేశం మేఘం-నేల లేదా మేఘాల మధ్య దూకుతుంది.", "आवेश बादल-ज़मीन या बादलों के बीच कूदता है।"],
      ),
      q(
        ["Earthquake strength is measured on the", "భూకంప బలం కొలిచేది", "भूकंप की शक्ति मापी जाती है"],
        [
          ["pascal scale", "పాస్కల్ స్కేల్", "पास्कल पैमाने पर"],
          ["Richter scale", "రిక్టర్ స్కేల్", "रिक्टर पैमाने पर"],
          ["mirror scale", "అద్దం స్కేల్", "दर्पण पैमाने पर"],
        ],
        ["A higher Richter number means far more destructive energy.", "ఎక్కువ రిక్టర్ సంఖ్య అంటే చాలా ఎక్కువ నాశన శక్తి.", "बड़ी रिक्टर संख्या का अर्थ कहीं अधिक विनाशकारी ऊर्जा।"],
      ),
    ],
    controls: {
      left: L("Left charge", "ఎడమ ఆవేశం", "बायाँ आवेश"),
      right: L("Right charge", "కుడి ఆవేశం", "दायाँ आवेश"),
      positive: L("Positive +", "ధనం +", "धनात्मक +"),
      negative: L("Negative −", "ఋణం −", "ऋणात्मक −"),
      pair: L("The pair", "జంట", "जोड़ी"),
    },
    explains: {
      repel: L("The signs match, so the spheres push apart.", "గుర్తులు ఒకటే, కాబట్టి గోళాలు దూరం అవుతాయి.", "चिह्न समान हैं, इसलिए गोले दूर हटते हैं।"),
      attract: L("The signs differ, so the spheres pull together.", "గుర్తులు వేరు, కాబట్టి గోళాలు దగ్గరవుతాయి.", "चिह्न अलग हैं, इसलिए गोले पास आते हैं।"),
      wait: L("Tap the charge buttons to move the spheres.", "గోళాలు కదిలేందుకు ఆవేశ బటన్లు నొక్కండి.", "गोलों को हिलाने के लिए आवेश बटन दबाएँ।"),
    },
  },
  stars: {
    title: L("Stars and the solar system", "నక్షత్రాలు, సౌరకుటుంబం", "तारे और सौर मंडल"),
    chapter: L("Stars and the solar system", "నక్షత్రాలు మరియు సౌరకుటుంబం", "तारे और सौर मंडल"),
    hook: L("Watch Moon phases, then compare the Sun, a planet, and a constellation.", "చంద్ర కళలు చూడండి. తర్వాత సూర్యుడు, గ్రహం, నక్షత్రమండలం పోల్చండి.", "चंद्र कलाएँ देखें। फिर सूर्य, ग्रह और तारामंडल की तुलना करें।"),
    job: L("Study Moon phases and compare celestial objects.", "చంద్ర కళలు, ఆకాశ వస్తువులు పోల్చండి.", "चंद्र कलाएँ देखें और खगोलीय वस्तुओं की तुलना करें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("We see the Moon because it", "మనం చంద్రుణ్ణి చూసేది ఎందుకంటే అది", "हम चंद्रमा को इसलिए देखते हैं क्योंकि वह"),
    predictNow: L("The Moon does not make its own light.", "చంద్రుడు తనంతట తాను కాంతి ఇవ్వడు.", "चंद्रमा अपनी रोशनी नहीं बनाता।"),
    predictGroup: L("How do we see the Moon?", "చంద్రుణ్ణి ఎలా చూస్తాం?", "चंद्रमा कैसे दिखता है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Slide Moon phases, then open the Sun, Jupiter, and the Great Bear.", "చంద్ర కళలు జరపండి. తర్వాత సూర్యుడు, బృహస్పతి, సప్తర్షి చూడండి.", "चंद्र कलाएँ घुमाएँ। फिर सूर्य, बृहस्पति और सप्तर्षि खोलें।"),
    need: L("See Moon phases, then a star and a planet.", "చంద్ర కళలు, నక్షత్రం, గ్రహం చూడండి.", "चंद्र कलाएँ, एक तारा और एक ग्रह देखें।"),
    proveKicker: L("Sky, Moon, solar system", "ఆకాశం, చంద్రుడు, సౌరకుటుంబం", "आकाश, चंद्रमा, सौर मंडल"),
    proveBody: L(
      "Celestial objects include stars, planets, and the Moon. The Moon reflects sunlight; phases change as the lit face turns. Stars make their own light and usually twinkle; planets do not. Constellations such as Ursa Major (Saptarishi) help find the Pole Star. The solar system has the Sun and planets Mercury to Neptune. The Moon is Earth’s natural satellite; Jupiter is the largest planet.",
      "ఆకాశ వస్తువులు: నక్షత్రాలు, గ్రహాలు, చంద్రుడు. చంద్రుడు సూర్యకాంతిని ప్రతిబింబిస్తాడు; కళలు మారతాయి. నక్షత్రాలు స్వయం కాంతి, మిణుకుతాయి; గ్రహాలు మిణుకవు. సప్తర్షి ధ్రువనక్షత్రం కనుక్కోవడానికి సహాయం. సౌరకుటుంబంలో సూర్యుడు, బుధుడు నుంచి నెప్ట్యూన్. చంద్రుడు భూమి ఉపగ్రహం; బృహస్పతి అతి పెద్ద గ్రహం.",
      "खगोलीय वस्तुएँ: तारे, ग्रह, चंद्रमा। चंद्रमा सूर्यप्रकाश परावर्तित करता है; कलाएँ बदलती हैं। तारे स्वयं प्रकाश देते हैं और टिमटिमाते हैं; ग्रह नहीं। सप्तर्षि ध्रुव तारा ढूँढने में मदद करता है। सौर मंडल में सूर्य और बुध से नेपच्यून तक ग्रह। चंद्रमा पृथ्वी का उपग्रह; बृहस्पति सबसे बड़ा ग्रह।",
    ),
    formula: L("Moonlight = reflected sunlight", "చంద్రకాంతి = ప్రతిబింబ సూర్యకాంతి", "चंद्रप्रकाश = परावर्तित सूर्यप्रकाश"),
    doneBody: L(
      "Full moon shows the whole lit disc. New moon hides it. Astronomy is the study of celestial objects. Artificial satellites are man-made.",
      "పూర్ణిమలో పూర్తి వెలుతురు. అమావాస్యలో దాగుతుంది. ఖగోళ శాస్త్రం ఆకాశ వస్తువుల అధ్యయనం. కృత్రిమ ఉపగ్రహాలు మనిషి తయారు.",
      "पूर्णिमा में पूरा प्रकाशित भाग। अमावस्या में छिप जाता है। खगोल विज्ञान खगोलीय वस्तुओं का अध्ययन है। कृत्रिम उपग्रह मानव-निर्मित हैं।",
    ),
    questions: [
      q(
        ["The Moon shines mainly because it", "చంద్రుడు ప్రకాశించేది ప్రధానంగా ఎందుకంటే", "चंद्रमा मुख्यतः इसलिए चमकता है क्योंकि वह"],
        [
          ["makes its own light", "తనంతట తాను కాంతి ఇస్తాడు", "अपना प्रकाश बनाता है"],
          ["reflects sunlight", "సూర్యకాంతిని ప్రతిబింబిస్తాడు", "सूर्य का प्रकाश परावर्तित करता है"],
          ["burns like a candle", "కొవ్వొత్తిలా మండుతాడు", "मोमबत्ती की तरह जलता है"],
        ],
        ["Sunlight falling on the Moon is reflected toward Earth.", "చంద్రునిపై పడిన సూర్యకాంతి భూమి వైపు ప్రతిబింబిస్తుంది.", "चंद्रमा पर पड़ा सूर्यप्रकाश पृथ्वी की ओर परावर्तित होता है।"],
      ),
      q(
        ["Which usually does not twinkle?", "సాధారణంగా మిణుకనిది", "आमतौर पर नहीं टिमटिमाता"],
        [
          ["a distant star", "దూరపు నక్షత్రం", "दूर का तारा"],
          ["a planet", "ఒక గ్రహం", "एक ग्रह"],
          ["every constellation", "ప్రతి నక్షత్రమండలం", "हर तारामंडल"],
        ],
        ["Planets are closer discs of reflected light, so they look steadier.", "గ్రహాలు దగ్గర ప్రతిబింబ డిస్క్‌లు, కాబట్టి స్థిరంగా కనిపిస్తాయి.", "ग्रह निकट के परावर्तित चक्र हैं, इसलिए स्थिर दिखते हैं।"],
      ),
      q(
        ["The Great Bear (Saptarishi) is", "సప్తర్షి (Great Bear)", "सप्तर्षि (Great Bear)"],
        [
          ["one planet only", "ఒక్క గ్రహం మాత్రమే", "केवल एक ग्रह"],
          ["a constellation", "ఒక నక్షత్రమండలం", "एक तारामंडल"],
          ["the Sun’s surface", "సూర్యుని ఉపరితలం", "सूर्य की सतह"],
        ],
        ["It also helps locate the Pole Star.", "ధ్రువనక్షత్రం కనుక్కోవడానికి కూడా సహాయం.", "इससे ध्रुव तारा भी ढूँढा जाता है।"],
      ),
      q(
        ["The largest planet in the solar system is", "సౌరకుటుంబంలో అతి పెద్ద గ్రహం", "सौर मंडल का सबसे बड़ा ग्रह"],
        [
          ["Mars", "అంగారకుడు", "मंगल"],
          ["Jupiter", "బృహస్పతి", "बृहस्पति"],
          ["Mercury", "బుధుడు", "बुध"],
        ],
        ["Jupiter is a giant planet with many moons.", "బృహస్పతి అనేక ఉపగ్రహాలున్న భారీ గ్రహం.", "बृहस्पति कई चंद्रमाओं वाला विशाल ग्रह है।"],
      ),
    ],
    controls: {
      focus: L("Look at", "చూడండి", "देखें"),
      moon: L("Moon", "చంద్రుడు", "चंद्रमा"),
      sun: L("Sun", "సూర్యుడు", "सूर्य"),
      ursa: L("Great Bear", "సప్తర్షి", "सप्तर्षि"),
      jupiter: L("Jupiter", "బృహస్పతి", "बृहस्पति"),
      phase: L("Moon phase", "చంద్ర కళ", "चंद्र कला"),
      lit: L("Lit part", "వెలుతురు భాగం", "प्रकाशित भाग"),
      lightKind: L("Light", "కాంతి", "प्रकाश"),
      ownLight: L("own light", "స్వయం కాంతి", "स्वयं का प्रकाश"),
      reflectLight: L("reflected light", "ప్రతిబింబ కాంతి", "परावर्तित प्रकाश"),
    },
    explains: {
      newMoon: L("New moon: the lit face is away from us, so the Moon looks dark.", "అమావాస్య: వెలుతురు ముఖం మన నుంచి దూరం, చంద్రుడు చీకటి.", "अमावस्या: प्रकाशित भाग हमसे दूर है, चंद्रमा अँधेरा लगता है।"),
      fullMoon: L("Full moon: the whole lit face faces Earth.", "పూర్ణిమ: పూర్తి వెలుతురు ముఖం భూమి వైపు.", "पूर्णिमा: पूरा प्रकाशित भाग पृथ्वी की ओर है।"),
      phase: L("As the Moon moves, we see more or less of the sunlit side.", "చంద్రుడు కదిలితే సూర్యకాంతి వైపు ఎక్కువ లేదా తక్కువ కనిపిస్తుంది.", "चंद्रमा के घूमने से प्रकाशित भाग कम-अधिक दिखता है।"),
      sun: L("The Sun is a star. It makes its own light and heat.", "సూర్యుడు ఒక నక్షత్రం. తనంతట తాను కాంతి, వేడి ఇస్తాడు.", "सूर्य एक तारा है। वह स्वयं प्रकाश और ऊष्मा देता है।"),
      ursa: L("The Great Bear is a constellation — a pattern of stars. It helps find the Pole Star.", "సప్తర్షి నక్షత్రమండలం. ధ్రువనక్షత్రం కనుక్కోవడానికి సహాయం.", "सप्तर्षि तारामंडल है। ध्रुव तारा ढूँढने में मदद करता है।"),
      planet: L("Jupiter is the largest planet. It reflects sunlight and does not twinkle like a star.", "బృహస్పతి అతి పెద్ద గ్రహం. సూర్యకాంతిని ప్రతిబింబిస్తుంది, మిణుకదు.", "बृहस्पति सबसे बड़ा ग्रह है। सूर्यप्रकाश परावर्तित करता है, नहीं टिमटिमाता।"),
    },
  },
'''

path = Path("src/i18n-extra.ts")
text = path.read_text(encoding="utf-8")
start = text.index("  pressure: {")
end = text.index("};\n\nconst CHOICE_TEXT")
# keep the closing of EXTRA_LABS
new_text = text[:start] + PHYSICS.rstrip() + "\n" + text[end:]
path.write_text(new_text, encoding="utf-8")

# Update quiz answer keys for changed question orders
# pressure: was [1,2,1,1] -> pascal(1), non-contact(1), equal pressure(1), sharp(1) => [1,1,1,1]
# friction: was [1,2,0,1] -> opposite(1), rolling(2), reduce(2), heat(1) => [1,2,2,1]
# sound: was [2,0,2,1] -> vibration(1), frequency(2), vacuum(2), larynx(1) => [1,2,2,1]
# light: was [1,2,1,2] -> i=r(1), perp(2), virtual laterally(1), dispersion(2) => [1,2,1,2]
# charge: was [1,0,1,2] -> repel(1), earthing(1), discharge(1), Richter(1) => [1,1,1,1]
# stars: was [1,1,1,1] -> reflect(1), planet(1), constellation(1), Jupiter(1) => [1,1,1,1]

text = path.read_text(encoding="utf-8")
text = text.replace(
    "  pressure: [1, 2, 1, 1],\n  friction: [1, 2, 0, 1],\n  sound: [2, 0, 2, 1],\n  light: [1, 2, 1, 2],\n  charge: [1, 0, 1, 2],\n  stars: [1, 0, 1, 1],",
    "  pressure: [1, 1, 1, 1],\n  friction: [1, 2, 2, 1],\n  sound: [1, 2, 2, 1],\n  light: [1, 2, 1, 2],\n  charge: [1, 1, 1, 1],\n  stars: [1, 1, 1, 1],",
)
# current stars key might already be [1,1,1,1]
text2 = text.replace(
    "  pressure: [1, 2, 1, 1],\n  friction: [1, 2, 0, 1],\n  sound: [2, 0, 2, 1],\n  light: [1, 2, 1, 2],\n  charge: [1, 0, 1, 2],\n  stars: [1, 1, 1, 1],",
    "  pressure: [1, 1, 1, 1],\n  friction: [1, 2, 2, 1],\n  sound: [1, 2, 2, 1],\n  light: [1, 2, 1, 2],\n  charge: [1, 1, 1, 1],\n  stars: [1, 1, 1, 1],",
)
path.write_text(text2, encoding="utf-8")
print("patched ok")
