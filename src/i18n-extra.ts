import { L } from "./util";
import type { LabCopy, MathPhysicsLabId, QuestionCopy, Text } from "./types";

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

export const EXTRA_LABS: Record<MathPhysicsLabId, LabCopy> = {
  percent: {
    title: L("Profit and loss", "లాభం మరియు నష్టం", "लाभ और हानि"),
    chapter: L("Comparing quantities", "రాశుల పోలిక", "राशियों की तुलना"),
    hook: L("Move cost and selling price. Watch profit turn into loss.", "కొన్న ధర, అమ్మిన ధర మార్చండి. లాభం నష్టం అవ్వడం చూడండి.", "क्रय और विक्रय मूल्य बदलें। लाभ को हानि बनते देखें।"),
    job: L("Find the profit percent on the cost price.", "కొన్న ధరపై లాభ శాతం కనుక్కోండి.", "क्रय मूल्य पर लाभ प्रतिशत निकालें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("A pen costs ₹80 and is sold for ₹100. What is this?", "ఒక పెన్ను ₹80కి కొని ₹100కి అమ్మారు. ఇది ఏమిటి?", "एक पेन ₹80 का है और ₹100 में बिका। यह क्या है?"),
    predictNow: L("Profit percent is always worked on the cost price.", "లాభ శాతం ఎప్పుడూ కొన్న ధరపై లెక్క.", "लाभ प्रतिशत हमेशा क्रय मूल्य पर निकलता है।"),
    predictGroup: L("What is the result?", "ఫలితం ఏమిటి?", "परिणाम क्या है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Slide the selling price above the cost, then below the cost.", "అమ్మిన ధరను కొన్న ధర కంటే పైకి, తర్వాత కిందకు జరపండి.", "विक्रय मूल्य को क्रय मूल्य से ऊपर, फिर नीचे ले जाएँ।"),
    need: L("Show one profit and one loss.", "ఒక లాభం, ఒక నష్టం చూపించండి.", "एक लाभ और एक हानि दिखाएँ।"),
    proveKicker: L("Percent is on the cost", "శాతం కొన్న ధరపై", "प्रतिशत क्रय मूल्य पर"),
    proveBody: L(
      "Profit = SP − CP. Profit % = (Profit / CP) × 100. If SP is below CP, the same formula gives a loss.",
      "లాభం = అమ్మిన ధర − కొన్న ధర. లాభ % = (లాభం / కొన్న ధర) × 100. అమ్మిన ధర తక్కువైతే అదే నష్టం.",
      "लाभ = विक्रय − क्रय। लाभ % = (लाभ / क्रय) × 100। विक्रय कम हो तो वही हानि है।",
    ),
    formula: L("Profit % = ((SP − CP) / CP) × 100", "లాభ % = ((SP − CP) / CP) × 100", "लाभ % = ((SP − CP) / CP) × 100"),
    doneBody: L(
      "A 25% profit on ₹80 is ₹20, so the selling price is ₹100. Loss percent uses the cost price in the same way.",
      "₹80పై 25% లాభం ₹20, కాబట్టి అమ్మకం ₹100. నష్ట శాతం కూడా కొన్న ధరపైనే.",
      "₹80 पर 25% लाभ ₹20 है, इसलिए विक्रय ₹100। हानि प्रतिशत भी क्रय मूल्य पर ही है।",
    ),
    questions: [
      q(
        ["CP is ₹50 and SP is ₹60. The profit percent is", "CP ₹50, SP ₹60. లాభ శాతం", "CP ₹50, SP ₹60। लाभ प्रतिशत"],
        [
          ["20%", "20%", "20%"],
          ["10%", "10%", "10%"],
          ["60%", "60%", "60%"],
        ],
        ["Profit is ₹10. 10/50 × 100 = 20%.", "లాభం ₹10. 10/50 × 100 = 20%.", "लाभ ₹10 है। 10/50 × 100 = 20%।"],
      ),
      q(
        ["If the selling price is less than the cost price, it is a", "అమ్మిన ధర కొన్న ధర కంటే తక్కువైతే అది", "विक्रय मूल्य क्रय मूल्य से कम हो तो यह"],
        [
          ["loss", "నష్టం", "हानि"],
          ["profit", "లాభం", "लाभ"],
          ["discount only", "డిస్కౌంట్ మాత్రమే", "केवल छूट"],
        ],
        ["SP < CP means the shop received less than it paid.", "SP < CP అంటే కొన్న దానికంటే తక్కువ వచ్చింది.", "SP < CP का अर्थ है दुकान को कम पैसा मिला।"],
      ),
      q(
        ["Profit percent is calculated on the", "లాభ శాతం దేనిపై లెక్క?", "लाभ प्रतिशत किस पर निकलता है?"],
        [
          ["cost price", "కొన్న ధర", "क्रय मूल्य"],
          ["selling price", "అమ్మిన ధర", "विक्रय मूल्य"],
          ["profit amount only", "లాభం మొత్తం మాత్రమే", "केवल लाभ राशि"],
        ],
        ["Class 8 uses CP as the base unless a question says otherwise.", "8వ తరగతిలో ఆధారం CP, ప్రశ్న వేరే చెబితే తప్ప.", "कक्षा 8 में आधार CP है, जब तक प्रश्न कुछ और न कहे।"],
      ),
      q(
        ["A loss of 10% on a CP of ₹200. The SP is", "₹200 CPపై 10% నష్టం. SP ఎంత?", "₹200 के CP पर 10% हानि। SP कितना?"],
        [
          ["₹180", "₹180", "₹180"],
          ["₹220", "₹220", "₹220"],
          ["₹20", "₹20", "₹20"],
        ],
        ["Loss is ₹20, so SP = 200 − 20 = 180.", "నష్టం ₹20, కాబట్టి SP = 200 − 20 = 180.", "हानि ₹20 है, इसलिए SP = 200 − 20 = 180।"],
      ),
    ],
    controls: {
      cp: L("Cost price ₹", "కొన్న ధర ₹", "क्रय मूल्य ₹"),
      sp: L("Selling price ₹", "అమ్మిన ధర ₹", "विक्रय मूल्य ₹"),
      result: L("Result", "ఫలితం", "परिणाम"),
    },
    explains: {
      gain: L("Selling price is above cost. The green bar is the profit.", "అమ్మిన ధర ఎక్కువ. ఆకుపచ్చ భాగం లాభం.", "विक्रय मूल्य अधिक है। हरा भाग लाभ है।"),
      drop: L("Selling price is below cost. The same shop made a loss.", "అమ్మిన ధర తక్కువ. అదే దుకాణానికి నష్టం.", "विक्रय मूल्य कम है। उसी दुकान को हानि हुई।"),
      even: L("The two prices match. Profit and loss are both zero.", "రెండు ధరలు సమానం. లాభం, నష్టం రెండూ సున్నా.", "दोनों मूल्य बराबर हैं। लाभ और हानि दोनों शून्य।"),
    },
  },
  interest: {
    title: L("Simple interest", "సాధారణ వడ్డీ", "साधारण ब्याज"),
    chapter: L("Comparing quantities", "రాశుల పోలిక", "राशियों की तुलना"),
    hook: L("Grow a deposit with rate and time. The interest stays a straight line.", "రేటు, కాలంతో డిపాజిట్ పెరగడం చూడండి. వడ్డీ సరళ రేఖ.", "दर और समय से जमा बढ़ते देखें। ब्याज सीधी रेखा रहता है।"),
    job: L("Find the simple interest and the final amount.", "సాధారణ వడ్డీ మరియు చివరి మొత్తం కనుక్కోండి.", "साधारण ब्याज और अंतिम मिश्रधन निकालें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("₹1000 at 10% per year for 2 years. The simple interest is", "₹1000, సంవత్సరానికి 10%, 2 ఏళ్లు. సాధారణ వడ్డీ", "₹1000, 10% प्रति वर्ष, 2 वर्ष। साधारण ब्याज"),
    predictNow: L("Interest here does not earn interest on itself.", "ఇక్కడ వడ్డీపై మళ్లీ వడ్డీ రాదు.", "यहाँ ब्याज पर फिर ब्याज नहीं लगता।"),
    predictGroup: L("How much interest?", "వడ్డీ ఎంత?", "ब्याज कितना?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Set the time to at least 3 years, and the rate to at least 8%.", "కాలం కనీసం 3 ఏళ్లు, రేటు కనీసం 8% పెట్టండి.", "समय कम से कम 3 वर्ष और दर कम से कम 8% रखें।"),
    need: L("Change both the years and the rate.", "ఏళ్లు మరియు రేటు రెండూ మార్చండి.", "वर्ष और दर दोनों बदलें।"),
    proveKicker: L("Interest grows evenly", "వడ్డీ సమంగా పెరుగుతుంది", "ब्याज समान रूप से बढ़ता है"),
    proveBody: L(
      "Simple interest = (P × R × T) / 100. Amount = Principal + Interest. Double the time and the interest doubles.",
      "సాధారణ వడ్డీ = (P × R × T) / 100. మొత్తం = అసలు + వడ్డీ. కాలం రెట్టింపు అయితే వడ్డీ రెట్టింపు.",
      "साधारण ब्याज = (P × R × T) / 100। मिश्रधन = मूलधन + ब्याज। समय दुगुना हो तो ब्याज दुगुना।",
    ),
    formula: L("SI = (P × R × T) / 100", "SI = (P × R × T) / 100", "SI = (P × R × T) / 100"),
    doneBody: L(
      "₹1000 at 10% for 2 years gives SI = 200, so the amount is ₹1200. This is not compound interest.",
      "₹1000, 10%, 2 ఏళ్లకు SI = 200, మొత్తం ₹1200. ఇది చక్రవడ్డీ కాదు.",
      "₹1000 पर 10% से 2 वर्ष में SI = 200, मिश्रधन ₹1200। यह चक्रवृद्धि ब्याज नहीं है।",
    ),
    questions: [
      q(
        ["The formula for simple interest is", "సాధారణ వడ్డీ సూత్రం", "साधारण ब्याज का सूत्र"],
        [
          ["P + R + T", "P + R + T", "P + R + T"],
          ["(P × R × T) / 100", "(P × R × T) / 100", "(P × R × T) / 100"],
          ["(P × R) / T", "(P × R) / T", "(P × R) / T"],
        ],
        ["P is principal, R is rate percent per year, T is time in years.", "P అసలు, R సంవత్సర రేటు, T ఏళ్లు.", "P मूलधन, R वार्षिक दर, T वर्षों में समय।"],
      ),
      q(
        ["Amount equals", "మొత్తం అంటే", "मिश्रधन बराबर है"],
        [
          ["principal − interest", "అసలు − వడ్డీ", "मूलधन − ब्याज"],
          ["interest only", "వడ్డీ మాత్రమే", "केवल ब्याज"],
          ["principal + interest", "అసలు + వడ్డీ", "मूलधन + ब्याज"],
        ],
        ["The bank returns your principal and the interest.", "బ్యాంకు అసలు మరియు వడ్డీ ఇస్తుంది.", "बैंक मूलधन और ब्याज लौटाता है।"],
      ),
      q(
        ["If the time is doubled, simple interest", "కాలం రెట్టింపు అయితే సాధారణ వడ్డీ", "समय दुगुना हो तो साधारण ब्याज"],
        [
          ["halves", "సగమవుతుంది", "आधा होता है"],
          ["doubles", "రెట్టింపు అవుతుంది", "दुगुना होता है"],
          ["stays the same", "అలాగే ఉంటుంది", "वही रहता है"],
        ],
        ["SI is directly proportional to time.", "SI కాలానికి అనులోమంగా ఉంటుంది.", "SI समय के समानुपाती है।"],
      ),
      q(
        ["5% of ₹2000 is", "₹2000లో 5%", "₹2000 का 5%"],
        [
          ["₹500", "₹500", "₹500"],
          ["₹20", "₹20", "₹20"],
          ["₹100", "₹100", "₹100"],
        ],
        ["5/100 × 2000 = 100.", "5/100 × 2000 = 100.", "5/100 × 2000 = 100।"],
      ),
    ],
    controls: {
      principal: L("Principal ₹", "అసలు ₹", "मूलधन ₹"),
      rate: L("Rate % per year", "సంవత్సర రేటు %", "वार्षिक दर %"),
      time: L("Time in years", "కాలం (ఏళ్లు)", "समय (वर्ष)"),
      si: L("Simple interest", "సాధారణ వడ్డీ", "साधारण ब्याज"),
      amount: L("Amount", "మొత్తం", "मिश्रधन"),
    },
    explains: {
      line: L(
        "Each extra year adds the same interest. The stack grows in equal steps.",
        "ప్రతి ఏడాది ఒకే వడ్డీ కలుస్తుంది. కుప్ప సమాన మెట్లలో పెరుగుతుంది.",
        "हर अतिरिक्त वर्ष उतना ही ब्याज जोड़ता है। ढेर बराबर चरणों में बढ़ता है।",
      ),
    },
  },
  proportion: {
    title: L("Direct and inverse", "అనులోమం మరియు విలోమం", "सीधा और प्रतिलोम"),
    chapter: L("Direct and inverse proportions", "అనులోమ విలోమ అనుపాతాలు", "सीधा और प्रतिलोम समानुपात"),
    hook: L("More notebooks cost more. More workers finish sooner.", "ఎక్కువ నోటు పుస్తకాలకు ఎక్కువ డబ్బు. ఎక్కువ కార్మికులు త్వరగా పూర్తి చేస్తారు.", "अधिक कॉपी का अधिक दाम। अधिक मज़दूर जल्दी पूरा करते हैं।"),
    job: L("See both kinds of proportion.", "రెండు రకాల అనుపాతాలు చూడండి.", "दोनों तरह का समानुपात देखें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("6 workers finish a wall in 4 days. 12 workers take", "6 కార్మికులు గోడను 4 రోజుల్లో పూర్తి చేస్తారు. 12 కార్మికులకు", "6 मज़दूर दीवार 4 दिन में पूरी करते हैं। 12 मज़दूरों को"),
    predictNow: L("The amount of work stays the same, so this is inverse.", "పని మొత్తం అలాగే ఉంటుంది, కాబట్టి ఇది విలోమం.", "काम उतना ही है, इसलिए यह प्रतिलोम है।"),
    predictGroup: L("How many days?", "ఎన్ని రోజులు?", "कितने दिन?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Tap Direct, then tap Inverse. Move the slider in each one.", "అనులోమం నొక్కి, తర్వాత విలోమం నొక్కండి. రెండింటిలో స్లైడర్ జరపండి.", "सीधा दबाएँ, फिर प्रतिलोम। दोनों में स्लाइडर चलाएँ।"),
    need: L("Open both modes.", "రెండు మోడ్‌లు తెరవండి.", "दोनों मोड खोलें।"),
    proveKicker: L("Two different patterns", "రెండు వేరు నమూనాలు", "दो अलग पैटर्न"),
    proveBody: L(
      "Direct: y/x stays constant, so more items cost more. Inverse: x × y stays constant, so more workers mean fewer days.",
      "అనులోమం: y/x స్థిరం, ఎక్కువ వస్తువులకు ఎక్కువ ధర. విలోమం: x × y స్థిరం, ఎక్కువ కార్మికులంటే తక్కువ రోజులు.",
      "सीधा: y/x स्थिर, अधिक वस्तु का अधिक दाम। प्रतिलोम: x × y स्थिर, अधिक मज़दूर का अर्थ कम दिन।",
    ),
    formula: L("Direct: y/x = k    Inverse: x × y = k", "అనులోమం: y/x = k    విలోమం: x × y = k", "सीधा: y/x = k    प्रतिलोम: x × y = k"),
    doneBody: L(
      "12 workers × 2 days = 6 workers × 4 days = 24 worker-days. One notebook at ₹20 means 5 notebooks cost ₹100.",
      "12 × 2 = 6 × 4 = 24 కార్మిక-రోజులు. ₹20 నోటు పుస్తకం 5 అయితే ₹100.",
      "12 × 2 = 6 × 4 = 24 मज़दूर-दिन। ₹20 की कॉपी हो तो 5 का दाम ₹100।",
    ),
    questions: [
      q(
        ["If more workers do the same job, the days", "అదే పనికి ఎక్కువ కార్మికులైతే రోజులు", "उसी काम पर अधिक मज़दूर हों तो दिन"],
        [
          ["decrease", "తగ్గుతాయి", "घटते हैं"],
          ["increase", "పెరుగుతాయి", "बढ़ते हैं"],
          ["stay the same", "అలాగే ఉంటాయి", "वही रहते हैं"],
        ],
        ["Workers and days are in inverse proportion.", "కార్మికులు, రోజులు విలోమానుపాతంలో ఉంటాయి.", "मज़दूर और दिन प्रतिलोम समानुपात में हैं।"],
      ),
      q(
        ["If you buy more notebooks at the same price each, the cost", "ఒకే ధరకు ఎక్కువ నోటు పుస్తకాలు కొంటే ఖర్చు", "समान दाम पर अधिक कॉपी लें तो लागत"],
        [
          ["decreases", "తగ్గుతుంది", "घटती है"],
          ["increases", "పెరుగుతుంది", "बढ़ती है"],
          ["stays the same", "అలాగే ఉంటుంది", "वही रहती है"],
        ],
        ["Cost and number of notebooks are in direct proportion.", "ఖర్చు, సంఖ్య అనులోమానుపాతంలో ఉంటాయి.", "लागत और संख्या सीधा समानुपात में हैं।"],
      ),
      q(
        ["If x × y is constant, the proportion is", "x × y స్థిరం అయితే అనుపాతం", "x × y स्थिर हो तो समानुपात"],
        [
          ["direct", "అనులోమం", "सीधा"],
          ["inverse", "విలోమం", "प्रतिलोम"],
          ["neither", "రెండూ కావు", "कोई नहीं"],
        ],
        ["A constant product is the test for inverse proportion.", "లబ్ధం స్థిరం అయితే విలోమం.", "गुणनफल स्थिर हो तो प्रतिलोम।"],
      ),
      q(
        ["If y/x is constant, the proportion is", "y/x స్థిరం అయితే అనుపాతం", "y/x स्थिर हो तो समानुपात"],
        [
          ["direct", "అనులోమం", "सीधा"],
          ["inverse", "విలోమం", "प्रतिलोम"],
          ["zero", "సున్నా", "शून्य"],
        ],
        ["A constant ratio is the test for direct proportion.", "నిష్పత్తి స్థిరం అయితే అనులోమం.", "अनुपात स्थिर हो तो सीधा।"],
      ),
    ],
    controls: {
      direct: L("Direct — notebooks", "అనులోమం — నోటు పుస్తకాలు", "सीधा — कॉपियाँ"),
      inverse: L("Inverse — workers", "విలోమం — కార్మికులు", "प्रतिलोम — मज़दूर"),
      count: L("How many", "ఎన్ని", "कितने"),
      result: L("Result", "ఫలితం", "परिणाम"),
    },
    explains: {
      direct: L("Each notebook adds ₹20. The cost climbs with the count.", "ప్రతి నోటు పుస్తకం ₹20. సంఖ్యతో ఖర్చు పెరుగుతుంది.", "हर कॉपी ₹20 जोड़ती है। संख्या के साथ लागत बढ़ती है।"),
      inverse: L("24 worker-days stay fixed. More people, fewer days.", "24 కార్మిక-రోజులు స్థిరం. ఎక్కువ మంది, తక్కువ రోజులు.", "24 मज़दूर-दिन स्थिर हैं। अधिक लोग, कम दिन।"),
    },
  },
  mensuration: {
    title: L("Cube and cuboid", "ఘనం మరియు దీర్ఘఘనం", "घन और घनाभ"),
    chapter: L("Mensuration", "క్షేత్రగణితం", "क्षेत्रमिति"),
    hook: L("Stretch a box. Volume and surface area both change.", "పెట్టెను సాగదీయండి. ఘనపరిమాణం, ఉపరితలం రెండూ మారతాయి.", "डिब्बे को खींचें। आयतन और पृष्ठ दोनों बदलते हैं।"),
    job: L("Build a cube and a cuboid that is not a cube.", "ఒక ఘనం, ఘనం కాని దీర్ఘఘనం చేయండి.", "एक घन और एक ऐसा घनाभ बनाएँ जो घन न हो।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("A cube has side 2 cm. Its volume is", "ఘనం భుజం 2 cm. ఘనపరిమాణం", "घन की भुजा 2 cm है। आयतन"),
    predictNow: L("Volume of a cube is side × side × side.", "ఘనం ఘనపరిమాణం = భుజం × భుజం × భుజం.", "घन का आयतन = भुजा × भुजा × भुजा।"),
    predictGroup: L("Which volume?", "ఏ ఘనపరిమాణం?", "कौन-सा आयतन?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Make all three edges equal, then make them different.", "మూడు అంచులు సమానం చేయండి, తర్వాత వేరు వేరు చేయండి.", "तीनों किनारे बराबर करें, फिर अलग-अलग करें।"),
    need: L("Show both a cube and a non-cube cuboid.", "ఘనం మరియు ఘనం కాని దీర్ఘఘనం చూపించండి.", "घन और गैर-घन घनाभ दोनों दिखाएँ।"),
    proveKicker: L("A cube is a special cuboid", "ఘనం ప్రత్యేక దీర్ఘఘనం", "घन एक खास घनाभ है"),
    proveBody: L(
      "Volume = l × b × h. Total surface area = 2(lb + bh + hl). For a cube of side a, volume is a³ and total surface area is 6a².",
      "ఘనపరిమాణం = l × b × h. మొత్తం ఉపరితలం = 2(lb + bh + hl). భుజం a ఘనానికి ఘనపరిమాణం a³, ఉపరితలం 6a².",
      "आयतन = l × b × h। कुल पृष्ठ = 2(lb + bh + hl)। भुजा a के घन का आयतन a³ और कुल पृष्ठ 6a²।",
    ),
    formula: L("V = l × b × h    TSA = 2(lb + bh + hl)", "V = l × b × h    TSA = 2(lb + bh + hl)", "V = l × b × h    TSA = 2(lb + bh + hl)"),
    doneBody: L(
      "1 m³ = 1000 litres. A cube of side 2 cm has volume 8 cm³, not 4 and not 6.",
      "1 m³ = 1000 లీటర్లు. భుజం 2 cm ఘనం ఘనపరిమాణం 8 cm³.",
      "1 m³ = 1000 लीटर। भुजा 2 cm वाले घन का आयतन 8 cm³ है।",
    ),
    questions: [
      q(
        ["The volume of a cuboid is", "దీర్ఘఘనం ఘనపరిమాణం", "घनाभ का आयतन"],
        [
          ["l + b + h", "l + b + h", "l + b + h"],
          ["2(lb + bh + hl)", "2(lb + bh + hl)", "2(lb + bh + hl)"],
          ["l × b × h", "l × b × h", "l × b × h"],
        ],
        ["Multiply the three edges. Adding them is not volume.", "మూడు అంచుల లబ్ధం. కూడిక ఘనపరిమాణం కాదు.", "तीनों किनारों का गुणन। जोड़ आयतन नहीं है।"],
      ),
      q(
        ["A cube of side 3 cm has volume", "భుజం 3 cm ఘనం ఘనపరిమాణం", "भुजा 3 cm वाले घन का आयतन"],
        [
          ["9 cm³", "9 cm³", "9 cm³"],
          ["18 cm³", "18 cm³", "18 cm³"],
          ["27 cm³", "27 cm³", "27 cm³"],
        ],
        ["3 × 3 × 3 = 27.", "3 × 3 × 3 = 27.", "3 × 3 × 3 = 27।"],
      ),
      q(
        ["Total surface area of a cube of side a is", "భుజం a ఘనం మొత్తం ఉపరితలం", "भुजा a वाले घन का कुल पृष्ठ"],
        [
          ["6a²", "6a²", "6a²"],
          ["a³", "a³", "a³"],
          ["4a²", "4a²", "4a²"],
        ],
        ["Six square faces, each of area a².", "ఆరు చతురస్ర ముఖాలు, ఒక్కొక్కటి a².", "छह वर्गाकार फलक, प्रत्येक का क्षेत्रफल a²।"],
      ),
      q(
        ["1 m³ equals", "1 m³ అంటే", "1 m³ बराबर है"],
        [
          ["100 litres", "100 లీటర్లు", "100 लीटर"],
          ["1000 litres", "1000 లీటర్లు", "1000 लीटर"],
          ["10 litres", "10 లీటర్లు", "10 लीटर"],
        ],
        ["A 1 m × 1 m × 1 m tank holds 1000 litres.", "1 m పొడవు, వెడల్పు, ఎత్తు ట్యాంకు 1000 లీటర్లు పడుతుంది.", "1 m × 1 m × 1 m टंकी में 1000 लीटर आता है।"],
      ),
    ],
    controls: {
      length: L("Length", "పొడవు", "लंबाई"),
      breadth: L("Breadth", "వెడల్పు", "चौड़ाई"),
      height: L("Height", "ఎత్తు", "ऊँचाई"),
      volume: L("Volume", "ఘనపరిమాణం", "आयतन"),
      tsa: L("Total surface", "మొత్తం ఉపరితలం", "कुल पृष्ठ"),
    },
    explains: {
      cube: L("All three edges match, so this box is a cube.", "మూడు అంచులు సమానం, కాబట్టి ఇది ఘనం.", "तीनों किनारे बराबर हैं, इसलिए यह घन है।"),
      cuboid: L("The edges differ, so this is a cuboid that is not a cube.", "అంచులు వేరు, కాబట్టి ఇది ఘనం కాని దీర్ఘఘనం.", "किनारे अलग हैं, इसलिए यह घन नहीं, घनाभ है।"),
    },
  },
  graph: {
    title: L("The straight line", "సరళ రేఖ", "सरल रेखा"),
    chapter: L("Introduction to graphs", "గ్రాఫుల పరిచయం", "आलेखों का परिचय"),
    hook: L("Tilt a line. Positive slope climbs. Negative slope falls.", "రేఖను వంచండి. ధన వాలు పైకి. ఋణ వాలు కిందకు.", "रेखा को झुकाएँ। धनात्मक ढाल ऊपर। ऋणात्मक ढाल नीचे।"),
    job: L("See a line climb and a line fall.", "పైకి వెళ్లే రేఖ, కిందకు వెళ్లే రేఖ చూడండి.", "चढ़ती और गिरती रेखा देखें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("The line y = x passes through", "y = x రేఖ దేని గుండా వెళ్తుంది?", "रेखा y = x किससे गुजरती है?"),
    predictNow: L("Put x = 0. Then y = 0 as well.", "x = 0 పెట్టండి. అప్పుడు y కూడా 0.", "x = 0 रखें। तब y भी 0 है।"),
    predictGroup: L("Which point is on y = x?", "y = xపై ఏ బిందువు?", "y = x पर कौन-सा बिंदु है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Slide the slope above 0, then below 0.", "వాలును 0 కంటే పైకి, తర్వాత 0 కంటే కిందకు జరపండి.", "ढाल को 0 से ऊपर, फिर 0 से नीचे ले जाएँ।"),
    need: L("Show both a rising line and a falling line.", "ఎగసే రేఖ, దిగే రేఖ రెండూ చూపించండి.", "चढ़ती और गिरती दोनों रेखाएँ दिखाएँ।"),
    proveKicker: L("Slope tells the tilt", "వాలు వంపును చెబుతుంది", "ढाल झुकाव बताता है"),
    proveBody: L(
      "For y = mx + c, m is the slope and c is the y-intercept. The x-axis is horizontal. The point (2, 3) means x = 2 and y = 3.",
      "y = mx + c లో m వాలు, c y-అక్షం ఖండన. x-అక్షం అడ్డం. (2, 3) అంటే x = 2, y = 3.",
      "y = mx + c में m ढाल है और c y-अंतःखंड। x-अक्ष क्षैतिज है। (2, 3) का अर्थ x = 2 और y = 3।",
    ),
    formula: L("y = mx + c", "y = mx + c", "y = mx + c"),
    doneBody: L(
      "y = 2x + 1 meets the y-axis at (0, 1). A negative m means y falls as x grows.",
      "y = 2x + 1 y-అక్షాన్ని (0, 1) వద్ద కలుస్తుంది. m ఋణం అయితే x పెరిగేకొద్దీ y తగ్గుతుంది.",
      "y = 2x + 1, y-अक्ष को (0, 1) पर काटती है। m ऋणात्मक हो तो x बढ़ने पर y घटता है।",
    ),
    questions: [
      q(
        ["The x-axis on a graph is", "గ్రాఫ్‌లో x-అక్షం", "आलेख पर x-अक्ष"],
        [
          ["vertical", "నిలువు", "ऊर्ध्वाधर"],
          ["horizontal", "అడ్డం", "क्षैतिज"],
          ["a single point", "ఒక బిందువు", "एक बिंदु"],
        ],
        ["The x-axis runs left to right. The y-axis runs up.", "x-అక్షం ఎడమ నుంచి కుడికి. y-అక్షం పైకి.", "x-अक्ष बाएँ से दाएँ जाता है। y-अक्ष ऊपर जाता है।"],
      ),
      q(
        ["The point (2, 3) means", "(2, 3) బిందువు అంటే", "बिंदु (2, 3) का अर्थ"],
        [
          ["x = 3 and y = 2", "x = 3, y = 2", "x = 3 और y = 2"],
          ["x = 2 and y = 3", "x = 2, y = 3", "x = 2 और y = 3"],
          ["the origin only", "మూల బిందువు మాత్రమే", "केवल मूल बिंदु"],
        ],
        ["Coordinates are written (x, y), x first.", "నిరూపకాలు (x, y), ముందు x.", "निर्देशांक (x, y) हैं, पहले x।"],
      ),
      q(
        ["For y = 2x + 1, when x = 0, y is", "y = 2x + 1 లో x = 0 అయితే y", "y = 2x + 1 में x = 0 हो तो y"],
        [
          ["0", "0", "0"],
          ["2", "2", "2"],
          ["1", "1", "1"],
        ],
        ["2 × 0 + 1 = 1. That is the y-intercept.", "2 × 0 + 1 = 1. అది y-ఖండన.", "2 × 0 + 1 = 1। यही y-अंतःखंड है।"],
      ),
      q(
        ["A negative slope means that as x increases, y", "ఋణ వాలు అంటే x పెరిగితే y", "ऋणात्मक ढाल का अर्थ है x बढ़ने पर y"],
        [
          ["increases", "పెరుగుతుంది", "बढ़ता है"],
          ["decreases", "తగ్గుతుంది", "घटता है"],
          ["stays fixed", "అలాగే ఉంటుంది", "स्थिर रहता है"],
        ],
        ["Negative slope falls as you move right.", "ఋణ వాలు కుడివైపు వెళ్తే దిగుతుంది.", "ऋणात्मक ढाल दाईं ओर जाने पर गिरता है।"],
      ),
    ],
    controls: {
      slope: L("Slope m", "వాలు m", "ढाल m"),
      intercept: L("Intercept c", "ఖండన c", "अंतःखंड c"),
      line: L("At x = 1, y =", "x = 1 అయితే y =", "x = 1 पर y ="),
    },
    explains: {
      up: L("m is positive, so the line climbs as x increases.", "m ధనం, కాబట్టి x పెరిగితే రేఖ పైకి వెళ్తుంది.", "m धनात्मक है, इसलिए x बढ़ने पर रेखा चढ़ती है।"),
      down: L("m is negative, so the line falls as x increases.", "m ఋణం, కాబట్టి x పెరిగితే రేఖ కిందకు వెళ్తుంది.", "m ऋणात्मक है, इसलिए x बढ़ने पर रेखा गिरती है।"),
      flat: L("m is 0, so the line is horizontal. y stays equal to c.", "m = 0, రేఖ అడ్డంగా ఉంటుంది. y = c.", "m = 0, रेखा क्षैतिज है। y = c रहता है।"),
    },
  },
  exponents: {
    title: L("Powers", "ఘాతాలు", "घातांक"),
    chapter: L("Exponents and powers", "ఘాతాలు మరియు ఘాతాంకాలు", "घातांक और घात"),
    hook: L("Stack equal groups. A square is power 2. A cube is power 3.", "సమాన గుంపులు పేర్చండి. వర్గం ఘాతం 2. ఘనం ఘాతం 3.", "बराबर समूह सजाएँ। वर्ग घात 2 है। घन घात 3।"),
    job: L("Make a square and a cube.", "ఒక వర్గం, ఒక ఘనం చేయండి.", "एक वर्ग और एक घन बनाएँ।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("2³ equals", "2³ సమానం", "2³ बराबर है"),
    predictNow: L("The small 3 means three factors of 2, not 2 × 3.", "చిన్న 3 అంటే 2 మూడు సార్లు కారణాంకం, 2 × 3 కాదు.", "छोटी 3 का अर्थ 2 के तीन गुणनखंड, 2 × 3 नहीं।"),
    predictGroup: L("What is 2³?", "2³ ఎంత?", "2³ क्या है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Set the power to 2, then set the power to 3.", "ఘాతాన్ని 2 పెట్టండి, తర్వాత 3 పెట్టండి.", "घात को 2 रखें, फिर 3 रखें।"),
    need: L("Show both a square and a cube.", "వర్గం మరియు ఘనం రెండూ చూపించండి.", "वर्ग और घन दोनों दिखाएँ।"),
    proveKicker: L("Multiply, do not add", "గుణించండి, కూడవద్దు", "गुणा करें, जोड़ नहीं"),
    proveBody: L(
      "aⁿ means a multiplied by itself n times. a^m × a^n = a^(m+n). Any non-zero number to the power 0 is 1.",
      "aⁿ అంటే a ను n సార్లు గుణించడం. a^m × a^n = a^(m+n). సున్నా కాని సంఖ్యకు ఘాతం 0 అయితే 1.",
      "aⁿ का अर्थ a को n बार गुणा करना। a^m × a^n = a^(m+n)। शून्येतर संख्या की घात 0, 1 होती है।",
    ),
    formula: L("a^m × a^n = a^(m+n)", "a^m × a^n = a^(m+n)", "a^m × a^n = a^(m+n)"),
    doneBody: L(
      "2³ = 8, 5² = 25, and 10³ = 1000. 2³ is not 6.",
      "2³ = 8, 5² = 25, 10³ = 1000. 2³ అంటే 6 కాదు.",
      "2³ = 8, 5² = 25, और 10³ = 1000। 2³, 6 नहीं है।",
    ),
    questions: [
      q(
        ["5² equals", "5² సమానం", "5² बराबर है"],
        [
          ["10", "10", "10"],
          ["25", "25", "25"],
          ["7", "7", "7"],
        ],
        ["5 × 5 = 25. It is not 5 + 5.", "5 × 5 = 25. 5 + 5 కాదు.", "5 × 5 = 25। यह 5 + 5 नहीं है।"],
      ),
      q(
        ["10³ equals", "10³ సమానం", "10³ बराबर है"],
        [
          ["30", "30", "30"],
          ["100", "100", "100"],
          ["1000", "1000", "1000"],
        ],
        ["10 × 10 × 10 = 1000.", "10 × 10 × 10 = 1000.", "10 × 10 × 10 = 1000।"],
      ),
      q(
        ["a^m × a^n equals", "a^m × a^n సమానం", "a^m × a^n बराबर है"],
        [
          ["a^(m×n)", "a^(m×n)", "a^(m×n)"],
          ["a^(m+n)", "a^(m+n)", "a^(m+n)"],
          ["a^(m−n)", "a^(m−n)", "a^(m−n)"],
        ],
        ["Same base, multiply: add the powers.", "ఒకే ఆధారం గుణకం: ఘాతాలు కలపండి.", "समान आधार का गुणा: घातों को जोड़ें।"],
      ),
      q(
        ["For a ≠ 0, a⁰ equals", "a ≠ 0 అయితే a⁰", "a ≠ 0 हो तो a⁰"],
        [
          ["0", "0", "0"],
          ["a", "a", "a"],
          ["1", "1", "1"],
        ],
        ["Any non-zero number to the power 0 is 1.", "సున్నా కాని ఏ సంఖ్యైనా ఘాతం 0 అయితే 1.", "किसी भी शून्येतर संख्या की घात 0, 1 होती है।"],
      ),
    ],
    controls: {
      base: L("Base a", "ఆధారం a", "आधार a"),
      power: L("Power n", "ఘాతం n", "घात n"),
      value: L("Value", "విలువ", "मान"),
    },
    explains: {
      square: L("Power 2 is a square: a × a.", "ఘాతం 2 వర్గం: a × a.", "घात 2 वर्ग है: a × a।"),
      cube: L("Power 3 is a cube: a × a × a.", "ఘాతం 3 ఘనం: a × a × a.", "घात 3 घन है: a × a × a।"),
      other: L("The power counts how many times the base is a factor.", "ఘాతం ఆధారం ఎన్ని సార్లు కారణాంకమో చెబుతుంది.", "घात बताती है कि आधार कितनी बार गुणनखंड है।"),
    },
  },
  pressure: {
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
};

const CHOICE_TEXT: Record<MathPhysicsLabId, Array<[string, Trio]>> = {
  percent: [
    ["profit25", ["Profit of 25%", "25% లాభం", "25% लाभ"]],
    ["loss25", ["Loss of 25%", "25% నష్టం", "25% हानि"]],
    ["profit20", ["Profit of 20%", "20% లాభం", "20% लाभ"]],
    ["same", ["No profit, no loss", "లాభం లేదు, నష్టం లేదు", "न लाभ न हानि"]],
  ],
  interest: [
    ["i200", ["₹200", "₹200", "₹200"]],
    ["i100", ["₹100", "₹100", "₹100"]],
    ["i1200", ["₹1200", "₹1200", "₹1200"]],
    ["i20", ["₹20", "₹20", "₹20"]],
  ],
  proportion: [
    ["days2", ["2 days", "2 రోజులు", "2 दिन"]],
    ["days8", ["8 days", "8 రోజులు", "8 दिन"]],
    ["days4", ["4 days", "4 రోజులు", "4 दिन"]],
    ["days12", ["12 days", "12 రోజులు", "12 दिन"]],
  ],
  mensuration: [
    ["v8", ["8 cm³", "8 cm³", "8 cm³"]],
    ["v4", ["4 cm³", "4 cm³", "4 cm³"]],
    ["v6", ["6 cm³", "6 cm³", "6 cm³"]],
    ["v12", ["12 cm³", "12 cm³", "12 cm³"]],
  ],
  graph: [
    ["origin", ["The origin (0, 0)", "మూల బిందువు (0, 0)", "मूल बिंदु (0, 0)"]],
    ["up", ["Only (0, 1)", "(0, 1) మాత్రమే", "केवल (0, 1)"]],
    ["xaxis", ["Only (2, 0)", "(2, 0) మాత్రమే", "केवल (2, 0)"]],
    ["none", ["No point at all", "ఏ బిందువూ లేదు", "कोई बिंदु नहीं"]],
  ],
  exponents: [
    ["eight", ["8", "8", "8"]],
    ["six", ["6", "6", "6"]],
    ["nine", ["9", "9", "9"]],
    ["five", ["5", "5", "5"]],
  ],
  pressure: [
    ["larger", ["larger", "పెద్దది", "अधिक"]],
    ["smaller", ["smaller", "చిన్నది", "कम"]],
    ["zero", ["zero", "సున్నా", "शून्य"]],
    ["same", ["the same", "అలాగే", "उतना ही"]],
  ],
  friction: [
    ["sand", ["sandpaper", "గరుకు కాగితం", "सैंडपेपर"]],
    ["ice", ["ice", "మంచు", "बर्फ"]],
    ["glass", ["smooth glass", "నునుపు గాజు", "चिकना काँच"]],
    ["oil", ["a pool of oil", "నూనె మడుగు", "तेल का गड्ढा"]],
  ],
  sound: [
    ["amp", ["larger amplitude", "పెద్ద కంపన పరిమితి", "बड़ा आयाम"]],
    ["freq", ["higher frequency only", "ఎక్కువ పౌనఃపున్యం మాత్రమే", "केवल अधिक आवृत्ति"]],
    ["zero", ["zero frequency", "సున్నా పౌనఃపున్యం", "शून्य आवृत्ति"]],
    ["small", ["smaller amplitude", "చిన్న కంపన పరిమితి", "छोटा आयाम"]],
  ],
  light: [
    ["a40", ["40°", "40°", "40°"]],
    ["a50", ["50°", "50°", "50°"]],
    ["a90", ["90°", "90°", "90°"]],
    ["a0", ["0°", "0°", "0°"]],
  ],
  charge: [
    ["repel", ["push apart", "దూరం అవుతాయి", "दूर हटेंगे"]],
    ["attract", ["pull together", "దగ్గరవుతాయి", "पास आएँगे"]],
    ["still", ["stay still forever", "ఎప్పటికీ కదలవు", "हमेशा स्थिर रहेंगे"]],
    ["melt", ["melt", "కరుగుతాయి", "पिघलेंगे"]],
  ],
  stars: [
    ["reflect", ["reflects sunlight", "సూర్యకాంతిని ప్రతిబింబిస్తాడు", "सूर्य का प्रकाश परावर्तित करता है"]],
    ["own", ["makes its own light", "తనంతట తాను కాంతి ఇస్తాడు", "अपना प्रकाश बनाता है"]],
    ["burn", ["burns like coal", "బొగ్గులా మండుతాడు", "कोयले की तरह जलता है"]],
    ["glowEarth", ["glows from Earth’s heat", "భూమి వేడి నుంచి మెరుస్తాడు", "पृथ्वी की गर्मी से चमकता है"]],
  ],
};

for (const id of Object.keys(CHOICE_TEXT) as MathPhysicsLabId[]) {
  for (const [key, text] of CHOICE_TEXT[id]) choice(key, text, EXTRA_LABS[id].choices);
}

export const EXTRA_CHOICES: Record<MathPhysicsLabId, string[]> = {
  percent: ["profit25", "loss25", "profit20", "same"],
  interest: ["i200", "i100", "i1200", "i20"],
  proportion: ["days2", "days8", "days4", "days12"],
  mensuration: ["v8", "v4", "v6", "v12"],
  graph: ["origin", "up", "xaxis", "none"],
  exponents: ["eight", "six", "nine", "five"],
  pressure: ["larger", "smaller", "zero", "same"],
  friction: ["sand", "ice", "glass", "oil"],
  sound: ["amp", "freq", "zero", "small"],
  light: ["a40", "a50", "a90", "a0"],
  charge: ["repel", "attract", "still", "melt"],
  stars: ["reflect", "own", "burn", "glowEarth"],
};

export const EXTRA_CORRECT: Record<MathPhysicsLabId, string> = {
  percent: "profit25",
  interest: "i200",
  proportion: "days2",
  mensuration: "v8",
  graph: "origin",
  exponents: "eight",
  pressure: "larger",
  friction: "sand",
  sound: "amp",
  light: "a40",
  charge: "repel",
  stars: "reflect",
};

export const EXTRA_QUIZ: Record<MathPhysicsLabId, number[]> = {
  percent: [0, 0, 0, 0],
  interest: [1, 2, 1, 2],
  proportion: [0, 1, 1, 0],
  mensuration: [2, 2, 0, 1],
  graph: [1, 1, 2, 1],
  exponents: [1, 2, 1, 2],
  pressure: [1, 1, 1, 1],
  friction: [1, 2, 2, 1],
  sound: [1, 2, 2, 1],
  light: [1, 2, 1, 2],
  charge: [1, 1, 1, 1],
  stars: [1, 1, 1, 1],
};

export const EXTRA_POSTERS: Record<MathPhysicsLabId, string> = {
  percent: "/images/poster-percent.svg",
  interest: "/images/poster-interest.svg",
  proportion: "/images/poster-proportion.svg",
  mensuration: "/images/poster-mensuration.svg",
  graph: "/images/poster-graph.svg",
  exponents: "/images/poster-exponents.svg",
  pressure: "/images/poster-pressure.svg",
  friction: "/images/poster-friction.svg",
  sound: "/images/poster-sound.svg",
  light: "/images/poster-light.svg",
  charge: "/images/poster-charge.svg",
  stars: "/images/poster-stars.svg",
};
