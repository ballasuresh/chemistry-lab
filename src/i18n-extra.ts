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
    hook: L("The same push hurts more on a tiny area.", "ఒకే నెట్టు చిన్న చోట ఎక్కువ నొప్పి.", "वही धक्का छोटे क्षेत्र पर अधिक चुभता है।"),
    job: L("Compare a wide area with a sharp point.", "వెడల్పు తలం, పదును కొన పోల్చండి.", "चौड़े क्षेत्र और नुकीले सिरे की तुलना करें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("The same force on a smaller area makes the pressure", "ఒకే బలం చిన్న వైశాల్యంపై పడితే పీడనం", "समान बल छोटे क्षेत्र पर हो तो दाब"),
    predictNow: L("Pressure = force ÷ area.", "పీడనం = బలం ÷ వైశాల్యం.", "दाब = बल ÷ क्षेत्रफल।"),
    predictGroup: L("What happens to pressure?", "పీడనానికి ఏమవుతుంది?", "दाब का क्या होता है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Slide the area up to a wide foot, then down to a sharp point.", "వైశాల్యాన్ని వెడల్పు పాదం వరకు, తర్వాత పదును కొన వరకు జరపండి.", "क्षेत्रफल को चौड़े पैर तक, फिर नुकीले सिरे तक ले जाएँ।"),
    need: L("Try both a wide area and a tiny area.", "వెడల్పు, చిన్న వైశాల్యాలు రెండూ చూడండి.", "चौड़ा और बहुत छोटा क्षेत्र दोनों आज़माएँ।"),
    proveKicker: L("Small area, large pressure", "చిన్న వైశాల్యం, పెద్ద పీడనం", "छोटा क्षेत्र, बड़ा दाब"),
    proveBody: L(
      "Pressure = Force / Area. The unit is the pascal (N/m²). A camel’s broad feet and a bag’s wide straps spread the force so the pressure falls.",
      "పీడనం = బలం / వైశాల్యం. ప్రమాణం పాస్కల్ (N/m²). ఒంటె వెడల్పు పాదాలు, సంచి వెడల్పు పట్టీలు బలాన్ని విస్తరించి పీడనం తగ్గిస్తాయి.",
      "दाब = बल / क्षेत्रफल। इकाई पास्कल (N/m²) है। ऊँट के चौड़े पैर और बैग की चौड़ी पट्टियाँ बल फैलाकर दाब घटाती हैं।",
    ),
    formula: L("Pressure = Force / Area", "పీడనం = బలం / వైశాల్యం", "दाब = बल / क्षेत्रफल"),
    doneBody: L(
      "A sharp knife cuts because its edge has a tiny area, so the pressure is high. A blunt knife spreads the same force.",
      "పదునైన కత్తి కోసేది దాని అంచు వైశాల్యం చాలా తక్కువ కాబట్టి పీడనం ఎక్కువ. మొద్దు కత్తి అదే బలాన్ని విస్తరిస్తుంది.",
      "तेज़ चाकू इसलिए काटता है क्योंकि उसकी धार का क्षेत्र बहुत छोटा है, दाब अधिक होता है। भोथरा चाकू वही बल फैलाता है।",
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
        ["Pressure equals", "పీడనం సమానం", "दाब बराबर है"],
        [
          ["force × area", "బలం × వైశాల్యం", "बल × क्षेत्रफल"],
          ["area / force", "వైశాల్యం / బలం", "क्षेत्रफल / बल"],
          ["force / area", "బలం / వైశాల్యం", "बल / क्षेत्रफल"],
        ],
        ["Divide the force by the area it acts on.", "బలం పనిచేసే వైశాల్యంతో భాగించండి.", "बल को उस क्षेत्रफल से भाग दें जिस पर वह लगता है।"],
      ),
      q(
        ["A camel’s broad feet", "ఒంటె వెడల్పు పాదాలు", "ऊँट के चौड़े पैर"],
        [
          ["increase the pressure", "పీడనం పెంచుతాయి", "दाब बढ़ाते हैं"],
          ["reduce the pressure", "పీడనం తగ్గిస్తాయి", "दाब घटाते हैं"],
          ["remove the weight", "బరువు తీసేస్తాయి", "भार हटा देते हैं"],
        ],
        ["A larger area makes pressure smaller for the same weight.", "అదే బరువుకు పెద్ద వైశాల్యం పీడనం తగ్గిస్తుంది.", "समान भार पर बड़ा क्षेत्र दाब घटाता है।"],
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
      sharp: L("The point is tiny, so the foam dents deeply.", "కొన చిన్నది, కాబట్టి నురుగు లోతుగా కుంగుతుంది.", "सिरा छोटा है, इसलिए फोम गहरा धँसता है।"),
      wide: L("The same force is spread out, so the dent is shallow.", "అదే బలం విస్తరించింది, కాబట్టి గుంత లోతు తక్కువ.", "वही बल फैल गया, इसलिए गड्ढा उथला है।"),
      mid: L("Pressure falls when area grows, and rises when area shrinks.", "వైశాల్యం పెరిగితే పీడనం తగ్గుతుంది, తగ్గితే పెరుగుతుంది.", "क्षेत्र बढ़ने पर दाब घटता है, घटने पर बढ़ता है।"),
    },
  },
  friction: {
    title: L("Friction", "ఘర్షణ", "घर्षण"),
    chapter: L("Friction", "ఘర్షణ", "घर्षण"),
    hook: L("One push, three surfaces. Rough ground stops the block sooner.", "ఒకే నెట్టు, మూడు తలాలు. గరుకు నేల బ్లాక్‌ను త్వరగా ఆపుతుంది.", "एक धक्का, तीन सतहें। खुरदरी ज़मीन ब्लॉक जल्दी रोकती है।"),
    job: L("Compare ice with sandpaper.", "మంచు, గరుకు కాగితం పోల్చండి.", "बर्फ और सैंडपेपर की तुलना करें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("A box stops quickest on", "ఒక పెట్టె త్వరగా ఆగేది", "एक डिब्बा सबसे जल्दी रुकता है"),
    predictNow: L("Friction opposes the slide.", "ఘర్షణ జారడాన్ని అడ్డుకుంటుంది.", "घर्षण फिसलन का विरोध करता है।"),
    predictGroup: L("Which surface?", "ఏ తలం?", "कौन-सी सतह?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Tap ice, then tap sandpaper. Watch how far the block travels.", "మంచు నొక్కి, తర్వాత గరుకు కాగితం నొక్కండి. బ్లాక్ ఎంత దూరం వెళ్తుందో చూడండి.", "बर्फ दबाएँ, फिर सैंडपेपर। ब्लॉक कितनी दूर जाता है, देखें।"),
    need: L("Try both a smooth surface and a rough one.", "నునుపు తలం, గరుకు తలం రెండూ చూడండి.", "चिकनी और खुरदरी दोनों सतहें आज़माएँ।"),
    proveKicker: L("Rough means more grip", "గరుకు అంటే ఎక్కువ పట్టు", "खुरदरा मतलब अधिक पकड़"),
    proveBody: L(
      "Friction acts opposite to motion. It produces heat. Grooved soles and brakes use it. Oil, wheels, and ball bearings reduce it.",
      "ఘర్షణ చలనానికి వ్యతిరేకంగా పనిచేస్తుంది. అది వేడి పుట్టిస్తుంది. గాడి ఉన్న అరికాళ్లు, బ్రేకులు దీన్ని వాడతాయి. నూనె, చక్రాలు, బాల్ బేరింగ్‌లు దీన్ని తగ్గిస్తాయి.",
      "घर्षण गति के विपरीत लगता है। यह ऊष्मा बनाता है। धारीदार तली और ब्रेक इसे इस्तेमाल करते हैं। तेल, पहिए और बॉल बेयरिंग इसे घटाते हैं।",
    ),
    formula: L("Friction opposes motion", "ఘర్షణ చలనాన్ని అడ్డుకుంటుంది", "घर्षण गति का विरोध करता है"),
    doneBody: L(
      "Ice has little friction, so the block slides far. Sandpaper has a lot, so the block hardly moves.",
      "మంచుకు ఘర్షణ తక్కువ, బ్లాక్ దూరం జారుతుంది. గరుకు కాగితానికి ఎక్కువ, బ్లాక్ కదలదు.",
      "बर्फ पर घर्षण कम है, ब्लॉक दूर फिसलता है। सैंडपेपर पर अधिक है, ब्लॉक मुश्किल से हिलता है।",
    ),
    questions: [
      q(
        ["Friction acts", "ఘర్షణ పనిచేసేది", "घर्षण लगता है"],
        [
          ["along the motion", "చలన దిశలో", "गति की दिशा में"],
          ["opposite to the motion", "చలనానికి వ్యతిరేకంగా", "गति के विपरीत"],
          ["only upward", "పైకి మాత్రమే", "केवल ऊपर"],
        ],
        ["It resists sliding, so its direction is backwards.", "జారడాన్ని అడ్డుకుంటుంది, కాబట్టి దిశ వెనుకకు.", "यह फिसलन रोकता है, इसलिए दिशा पीछे की ओर है।"],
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
        ["Grooved shoe soles", "గాడి ఉన్న బూట్ల అరికాళ్లు", "जूते की धारीदार तली"],
        [
          ["increase grip", "పట్టు పెంచుతాయి", "पकड़ बढ़ाती हैं"],
          ["make the shoe slippery", "బూటును జారుడుగా చేస్తాయి", "जूते को फिसलनदार बनाती हैं"],
          ["remove your weight", "బరువు తీసేస్తాయి", "भार हटा देती हैं"],
        ],
        ["More friction with the ground stops you slipping.", "నేలతో ఎక్కువ ఘర్షణ జారిపోకుండా చూస్తుంది.", "ज़मीन से अधिक घर्षण फिसलने से रोकता है।"],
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
    hook: L("Stretch the wave for loudness. Pack the wave for pitch.", "ధ్వని తీవ్రతకు తరంగం సాగదీయండి. శ్రుతికి తరంగాలు దగ్గర చేయండి.", "प्रबलता के लिए तरंग फैलाएँ। तारत्व के लिए तरंगें पास करें।"),
    job: L("Make a loud sound and a high pitch.", "బిగ్గర ధ్వని, ఎక్కువ శ్రుతి చేయండి.", "तेज़ ध्वनि और ऊँचा तारत्व बनाएँ।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("A louder sound has a", "బిగ్గర ధ్వనికి ఉండేది", "अधिक प्रबल ध्वनि में होता है"),
    predictNow: L("Loudness and pitch are not the same thing.", "ధ్వని తీవ్రత, శ్రుతి ఒకటి కాదు.", "प्रबलता और तारत्व एक चीज़ नहीं हैं।"),
    predictGroup: L("What makes a sound louder?", "ధ్వని బిగ్గర ఎలా?", "ध्वनि तेज़ कैसे होती है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Raise the loudness slider, then raise the pitch slider.", "ధ్వని తీవ్రత స్లైడర్ పెంచండి, తర్వాత శ్రుతి స్లైడర్ పెంచండి.", "प्रबलता स्लाइडर बढ़ाएँ, फिर तारत्व स्लाइडर बढ़ाएँ।"),
    need: L("Make it both loud and high.", "బిగ్గరగా, ఎత్తు శ్రుతిగా చేయండి.", "इसे तेज़ और ऊँचा दोनों बनाएँ।"),
    proveKicker: L("Two knobs, two ideas", "రెండు నాబ్‌లు, రెండు ఆలోచనలు", "दो नॉब, दो विचार"),
    proveBody: L(
      "Amplitude sets loudness. Frequency sets pitch, measured in hertz. Sound needs a medium. It cannot travel through a vacuum.",
      "కంపన పరిమితి ధ్వని తీవ్రతను నిర్ణయిస్తుంది. పౌనఃపున్యం శ్రుతిని నిర్ణయిస్తుంది, ప్రమాణం హెర్ట్జ్. ధ్వనికి యానకం కావాలి. శూన్యంలో ప్రయాణించదు.",
      "आयाम प्रबलता तय करता है। आवृत्ति तारत्व तय करती है, इकाई हर्ट्ज़। ध्वनि को माध्यम चाहिए। निर्वात में यह नहीं चलती।",
    ),
    formula: L("Loudness ← amplitude    Pitch ← frequency", "తీవ్రత ← కంపన పరిమితి    శ్రుతి ← పౌనఃపున్యం", "प्रबलता ← आयाम    तारत्व ← आवृत्ति"),
    doneBody: L(
      "A bigger swing of the vibration is louder. More vibrations each second sound higher.",
      "కంపనం పెద్దదైతే బిగ్గర. సెకనుకు ఎక్కువ కంపనాలు ఎక్కువ శ్రుతి.",
      "कंपन का बड़ा झूला अधिक प्रबल है। हर सेकंड अधिक कंपन ऊँचा स्वर देते हैं।",
    ),
    questions: [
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
        ["Loudness depends on", "ధ్వని తీవ్రత ఆధారపడేది", "प्रबलता निर्भर करती है"],
        [
          ["amplitude", "కంపన పరిమితి", "आयाम"],
          ["frequency only", "పౌనఃపున్యం మాత్రమే", "केवल आवृत्ति"],
          ["the colour of the speaker", "స్పీకర్ రంగు", "स्पीकर का रंग"],
        ],
        ["A larger amplitude moves more air.", "పెద్ద కంపన పరిమితి ఎక్కువ గాలిని కదిలిస్తుంది.", "बड़ा आयाम अधिक हवा हिलाता है।"],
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
        ["The unit of frequency is the", "పౌనఃపున్యం ప్రమాణం", "आवृत्ति की इकाई"],
        [
          ["metre", "మీటరు", "मीटर"],
          ["hertz", "హెర్ట్జ్", "हर्ट्ज़"],
          ["newton", "న్యూటన్", "न्यूटन"],
        ],
        ["1 hertz means one vibration each second.", "1 హెర్ట్జ్ అంటే సెకనుకు ఒక కంపనం.", "1 हर्ट्ज़ का अर्थ है हर सेकंड एक कंपन।"],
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
    title: L("The mirror", "అద్దం", "दर्पण"),
    chapter: L("Light", "కాంతి", "प्रकाश"),
    hook: L("Aim a ray at a mirror. It leaves at the same angle.", "అద్దంపై కిరణం వేయండి. అది అదే కోణంలో బయటకు వెళ్తుంది.", "दर्पण पर किरण डालें। वह उसी कोण पर लौटती है।"),
    job: L("Check a small angle and a large angle.", "చిన్న కోణం, పెద్ద కోణం చూడండి.", "एक छोटा और एक बड़ा कोण जाँचें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("A ray hits a mirror at 40° to the normal. It reflects at", "కిరణం అభిలంబానికి 40° వద్ద అద్దాన్ని తాకుతుంది. పరావర్తనం", "किरण अभिलंब से 40° पर दर्पण से टकराती है। परावर्तन"),
    predictNow: L("Measure both angles from the normal, not from the mirror.", "రెండు కోణాలు అద్దం నుంచి కాదు, అభిలంబం నుంచి కొలవండి.", "दोनों कोण दर्पण से नहीं, अभिलंब से नापें।"),
    predictGroup: L("What is the reflected angle?", "పరావర్తన కోణం ఎంత?", "परावर्तन कोण कितना है?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Slide the angle to 25° or less, then to 65° or more.", "కోణాన్ని 25° లేదా తక్కువకు, తర్వాత 65° లేదా ఎక్కువకు జరపండి.", "कोण को 25° या कम, फिर 65° या अधिक ले जाएँ।"),
    need: L("Try both a small angle and a large angle.", "చిన్న కోణం, పెద్ద కోణం రెండూ చూడండి.", "छोटा और बड़ा दोनों कोण आज़माएँ।"),
    proveKicker: L("The angles match", "కోణాలు సమానం", "कोण बराबर हैं"),
    proveBody: L(
      "Angle of incidence = angle of reflection. The normal is perpendicular to the mirror. A plane-mirror image is virtual and erect. Splitting white light into colours is dispersion.",
      "పతన కోణం = పరావర్తన కోణం. అభిలంబం అద్దానికి లంబం. సమతల అద్దపు ప్రతిబింబం అభాసి, నిటారు. తెల్లని కాంతి రంగులుగా విడిపోవడం విక్షేపణం.",
      "आपतन कोण = परावर्तन कोण। अभिलंब दर्पण पर लंब है। समतल दर्पण का प्रतिबिंब आभासी और सीधा होता है। श्वेत प्रकाश का रंगों में बँटना विक्षेपण है।",
    ),
    formula: L("∠i = ∠r", "∠i = ∠r", "∠i = ∠r"),
    doneBody: L(
      "A 40° ray reflects at 40°. It does not reflect at 50° or 90°.",
      "40° కిరణం 40° వద్ద పరావర్తనం చెందుతుంది. 50° లేదా 90° కాదు.",
      "40° की किरण 40° पर परावर्तित होती है। 50° या 90° पर नहीं।",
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
          ["virtual and erect", "అభాసి, నిటారు", "आभासी और सीधा"],
          ["always smaller", "ఎప్పుడూ చిన్నది", "हमेशा छोटा"],
        ],
        ["You cannot catch a plane-mirror image on a screen.", "సమతల అద్దపు ప్రతిబింబాన్ని తెరపై పట్టలేం.", "समतल दर्पण का प्रतिबिंब पर्दे पर नहीं पकड़ा जा सकता।"],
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
    title: L("Like and unlike", "సజాతి, విజాతి", "सजातीय और विजातीय"),
    chapter: L("Some natural phenomena", "కొన్ని ప్రకృతి దృగ్విషయాలు", "कुछ प्राकृतिक परिघटनाएँ"),
    hook: L("Set two charges. Same signs push apart. Opposite signs pull together.", "రెండు ఆవేశాలు పెట్టండి. ఒకే గుర్తులు దూరం నెడతాయి. వ్యతిరేక గుర్తులు దగ్గరవుతాయి.", "दो आवेश रखें। समान चिह्न दूर हटते हैं। विपरीत चिह्न पास आते हैं।"),
    job: L("See repulsion and attraction.", "వికర్షణ, ఆకర్షణ చూడండి.", "प्रतिकर्षण और आकर्षण देखें।"),
    predictKicker: L("Guess first", "ముందు ఊహ", "पहले अंदाज़"),
    predictBody: L("Two balloons are both positive. They will", "రెండు బెలూన్లు ధనావేశం. అవి", "दो गुब्बारे दोनों धनात्मक हैं। वे"),
    predictNow: L("Like charges do not pull together.", "సజాతి ఆవేశాలు కలవవు.", "सजातीय आवेश पास नहीं आते।"),
    predictGroup: L("What will the balloons do?", "బెలూన్లు ఏమి చేస్తాయి?", "गुब्बारे क्या करेंगे?"),
    choices: {},
    testKicker: L("Try it", "ప్రయత్నం", "करके देखो"),
    testBody: L("Make both charges the same, then make them opposite.", "రెండూ ఒకే ఆవేశం చేయండి, తర్వాత వ్యతిరేకం చేయండి.", "दोनों आवेश समान करें, फिर विपरीत करें।"),
    need: L("Show both repulsion and attraction.", "వికర్షణ, ఆకర్షణ రెండూ చూపించండి.", "प्रतिकर्षण और आकर्षण दोनों दिखाएँ।"),
    proveKicker: L("Same signs push", "ఒకే గుర్తులు నెడతాయి", "समान चिह्न धकेलते हैं"),
    proveBody: L(
      "Like charges repel. Unlike charges attract. Lightning is a huge electric discharge. In a thunderstorm, stay inside a closed building. Do not stand under a tall tree.",
      "సజాతి ఆవేశాలు వికర్షించుకుంటాయి. విజాతి ఆవేశాలు ఆకర్షించుకుంటాయి. మెరుపు పెద్ద విద్యుత్ విసర్జన. ఉరుముల వానలో మూసిన భవనంలో ఉండండి. ఎత్తైన చెట్టు కింద నిలబడకండి.",
      "सजातीय आवेश प्रतिकर्षित होते हैं। विजातीय आकर्षित होते हैं। बिजली एक बड़ा विद्युत विसर्जन है। आँधी में बंद इमारत में रहें। ऊँचे पेड़ के नीचे न खड़े हों।",
    ),
    formula: L("Like charges repel. Unlike charges attract.", "సజాతి వికర్షణ. విజాతి ఆకర్షణ.", "सजातीय प्रतिकर्षण। विजातीय आकर्षण।"),
    doneBody: L(
      "Rubbing can move electrons. The object that gains electrons becomes negative. The object that loses them becomes positive.",
      "రుద్దితే ఎలక్ట్రాన్లు కదులుతాయి. ఎలక్ట్రాన్లు పొందిన వస్తువు ఋణం. కోల్పోయిన వస్తువు ధనం.",
      "रगड़ने से इलेक्ट्रॉन हिलते हैं। इलेक्ट्रॉन पाने वाली वस्तु ऋणात्मक होती है। खोने वाली धनात्मक होती है।",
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
        ["Unlike charges", "విజాతి ఆవేశాలు", "विजातीय आवेश"],
        [
          ["attract", "ఆకర్షించుకుంటాయి", "आकर्षित होते हैं"],
          ["repel", "వికర్షించుకుంటాయి", "प्रतिकर्षित होते हैं"],
          ["feel no force", "బలం ఉండదు", "कोई बल नहीं"],
        ],
        ["+ and − pull toward each other.", "+, − ఒకదాని వైపు లాగుతాయి.", "+ और − एक-दूसरे की ओर खिंचते हैं।"],
      ),
      q(
        ["Lightning is", "మెరుపు అంటే", "बिजली है"],
        [
          ["only a sound", "ధ్వని మాత్రమే", "केवल ध्वनि"],
          ["an electric discharge", "విద్యుత్ విసర్జన", "एक विद्युत विसर्जन"],
          ["only shoe friction", "బూట్ల ఘర్షణ మాత్రమే", "केवल जूते का घर्षण"],
        ],
        ["Charge jumps between a cloud and the ground.", "ఆవేశం మేఘం, నేల మధ్య దూకుతుంది.", "आवेश बादल और ज़मीन के बीच कूदता है।"],
      ),
      q(
        ["During a thunderstorm it is safer to", "ఉరుముల వానలో సురక్షితం", "आँधी-तूफ़ान में सुरक्षित है"],
        [
          ["stand under a tall tree", "ఎత్తైన చెట్టు కింద నిలబడటం", "ऊँचे पेड़ के नीचे खड़े होना"],
          ["stand in an open field", "బయలు మైదానంలో నిలబడటం", "खुले मैदान में खड़े होना"],
          ["stay inside a closed building", "మూసిన భవనంలో ఉండటం", "बंद इमारत में रहना"],
        ],
        ["Tall trees and open fields are dangerous in lightning.", "మెరుపులో ఎత్తైన చెట్లు, బయలు ప్రదేశాలు ప్రమాదం.", "बिजली में ऊँचे पेड़ और खुले स्थान खतरनाक हैं।"],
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
    proveKicker: L("Reflected light, not its own", "ప్రతిబింబ కాంతి, స్వయం కాదు", "परावर्तित प्रकाश, स्वयं का नहीं"),
    proveBody: L(
      "The Moon reflects sunlight. Phases change as the lit face turns toward Earth. Stars make their own light and usually twinkle. Planets shine by reflected light and do not twinkle. Groups of stars form constellations like the Great Bear (Saptarishi).",
      "చంద్రుడు సూర్యకాంతిని ప్రతిబింబిస్తాడు. భూమికి కనిపించే వెలుతురు మారితే కళలు మారతాయి. నక్షత్రాలు స్వయం కాంతి ఇస్తాయి, మిణుకుతాయి. గ్రహాలు ప్రతిబింబ కాంతితో కనిపిస్తాయి, మిణుకవు. నక్షత్ర సమూహాలు సప్తర్షి వంటి నక్షత్రమండలాలు.",
      "चंद्रमा सूर्य का प्रकाश परावर्तित करता है। प्रकाशित भाग के मुड़ने से कलाएँ बदलती हैं। तारे स्वयं प्रकाश देते हैं और टिमटिमाते हैं। ग्रह परावर्तित प्रकाश से चमकते हैं, टिमटिमाते नहीं। तारों के समूह सप्तर्षि जैसे तारामंडल बनाते हैं।",
    ),
    formula: L("Moonlight = reflected sunlight", "చంద్రకాంతి = ప్రతిబింబ సూర్యకాంతి", "चंद्रप्रकाश = परावर्तित सूर्यप्रकाश"),
    doneBody: L(
      "Full moon shows the whole lit disc. New moon hides the lit face from us. The Sun is our nearest star. Jupiter is a planet in the solar system.",
      "పూర్ణిమలో పూర్తి వెలుతురు డిస్క్. అమావాస్యలో వెలుతురు మనకు కనిపించదు. సూర్యుడు మన సమీప నక్షత్రం. బృహస్పతి సౌరకుటుంబంలోని గ్రహం.",
      "पूर्णिमा में पूरा प्रकाशित भाग दिखता है। अमावस्या में प्रकाशित भाग हमसे छिप जाता है। सूर्य हमारा निकटतम तारा है। बृहस्पति सौर मंडल का ग्रह है।",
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
        ["On a new moon day the Moon is", "అమావాస్యనాడు చంద్రుడు", "अमावस्या के दिन चंद्रमा"],
        [
          ["fully lit toward us", "మన వైపు పూర్తిగా వెలుగుతాడు", "हमारी ओर पूरा प्रकाशित होता है"],
          ["not visible as a lit disc", "వెలుతురు డిస్క్‌గా కనిపించడు", "प्रकाशित चक्र के रूप में नहीं दिखता"],
          ["larger than the Sun", "సూర్యుని కంటే పెద్దది", "सूर्य से बड़ा होता है"],
        ],
        ["The lit face is turned away from Earth.", "వెలుతురు ముఖం భూమి నుంచి తిరిగి ఉంటుంది.", "प्रकाशित भाग पृथ्वी से उलटा होता है।"],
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
        ["A constellation is a recognisable group of stars.", "నక్షత్రమండలం అంటే గుర్తించదగిన నక్షత్ర సమూహం.", "तारामंडल तारों का पहचाना जाने वाला समूह है।"],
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
      ursa: L("The Great Bear is a constellation — a pattern of stars.", "సప్తర్షి ఒక నక్షత్రమండలం — నక్షత్రాల ఆకారం.", "सप्तर्षि एक तारामंडल है — तारों का पैटर्न।"),
      planet: L("Jupiter is a planet. It reflects sunlight and does not twinkle like a star.", "బృహస్పతి గ్రహం. సూర్యకాంతిని ప్రతిబింబిస్తుంది, నక్షత్రంలా మిణుకదు.", "बृहस्पति ग्रह है। सूर्यप्रकाश परावर्तित करता है, तारे की तरह नहीं टिमटिमाता।"),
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
  pressure: [1, 2, 1, 1],
  friction: [1, 2, 0, 1],
  sound: [2, 0, 2, 1],
  light: [1, 2, 1, 2],
  charge: [1, 0, 1, 2],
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
