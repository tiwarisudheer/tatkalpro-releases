// TatkalPro guides — v1.0.8 content. UI labels stay in English (as on screen).
// HOWTO[lang] replaces steps / timing / bonus of the How-To guide.
// INSTALL[lang] replaces steps 13 and 14 of the Installation guide.
window.TP_PATCH = {
STEP8_NOTE: {"en": "Under <b>IRCTC WEBSITE</b> choose <b>Classic</b> (irctc.co.in/nget) or <b>New (beta)</b> (irctc.co.in/eticket). TatkalPro books on the one you pick.", "hi": "<b>IRCTC WEBSITE</b> में <b>Classic</b> (irctc.co.in/nget) या <b>New (beta)</b> (irctc.co.in/eticket) चुनें। TatkalPro आपकी चुनी हुई website पर booking करता है।", "bn": "<b>IRCTC WEBSITE</b>-এ <b>Classic</b> (irctc.co.in/nget) বা <b>New (beta)</b> (irctc.co.in/eticket) বেছে নিন। TatkalPro আপনার বেছে নেওয়া website-এ booking করে।", "te": "<b>IRCTC WEBSITE</b>లో <b>Classic</b> (irctc.co.in/nget) లేదా <b>New (beta)</b> (irctc.co.in/eticket) ఎంచుకోండి. TatkalPro మీరు ఎంచుకున్న websiteలో booking చేస్తుంది.", "mr": "<b>IRCTC WEBSITE</b> मध्ये <b>Classic</b> (irctc.co.in/nget) किंवा <b>New (beta)</b> (irctc.co.in/eticket) निवडा. TatkalPro तुम्ही निवडलेल्या website वर booking करतो.", "ta": "<b>IRCTC WEBSITE</b>-இல் <b>Classic</b> (irctc.co.in/nget) அல்லது <b>New (beta)</b> (irctc.co.in/eticket) தேர்ந்தெடுக்கவும். நீங்கள் தேர்ந்தெடுத்த website-இல் TatkalPro booking செய்யும்.", "gu": "<b>IRCTC WEBSITE</b> માં <b>Classic</b> (irctc.co.in/nget) અથવા <b>New (beta)</b> (irctc.co.in/eticket) પસંદ કરો. TatkalPro તમે પસંદ કરેલી website પર booking કરે છે.", "kn": "<b>IRCTC WEBSITE</b>ನಲ್ಲಿ <b>Classic</b> (irctc.co.in/nget) ಅಥವಾ <b>New (beta)</b> (irctc.co.in/eticket) ಆಯ್ಕೆಮಾಡಿ. ನೀವು ಆರಿಸಿದ websiteನಲ್ಲಿ TatkalPro booking ಮಾಡುತ್ತದೆ.", "ml": "<b>IRCTC WEBSITE</b>-ൽ <b>Classic</b> (irctc.co.in/nget) അല്ലെങ്കിൽ <b>New (beta)</b> (irctc.co.in/eticket) തിരഞ്ഞെടുക്കുക. നിങ്ങൾ തിരഞ്ഞെടുത്ത website-ൽ TatkalPro booking ചെയ്യും.", "pa": "<b>IRCTC WEBSITE</b> ਵਿੱਚ <b>Classic</b> (irctc.co.in/nget) ਜਾਂ <b>New (beta)</b> (irctc.co.in/eticket) ਚੁਣੋ। TatkalPro ਤੁਹਾਡੀ ਚੁਣੀ website 'ਤੇ booking ਕਰਦਾ ਹੈ।", "ur": "<b>IRCTC WEBSITE</b> میں <b>Classic</b> (irctc.co.in/nget) یا <b>New (beta)</b> (irctc.co.in/eticket) منتخب کریں۔ TatkalPro آپ کی منتخب کردہ website پر booking کرتا ہے۔", "or": "<b>IRCTC WEBSITE</b> ରେ <b>Classic</b> (irctc.co.in/nget) କିମ୍ବା <b>New (beta)</b> (irctc.co.in/eticket) ବାଛନ୍ତୁ। TatkalPro ଆପଣ ବାଛିଥିବା website ରେ booking କରେ।", "as": "<b>IRCTC WEBSITE</b> ত <b>Classic</b> (irctc.co.in/nget) বা <b>New (beta)</b> (irctc.co.in/eticket) বাছক। TatkalPro এ আপুনি বছা website ত booking কৰে।"},
HOWTO: {
en: {
 timingAc: "<b>AC Tatkal</b> (1A/2A/3A/3E/CC/EC) opens at <b>10:00 AM</b>, one day before travel. <b>Automatic</b> mode logs in at <b>9:58</b> and clicks Search at <b>10:00:10</b>.",
 timingNonAc: "<b>Sleeper Tatkal</b> (SL/2S) opens at <b>11:00 AM</b>. Automatic mode logs in at <b>10:58</b> and clicks Search at <b>11:00:10</b>.",
 timingGen: "<b>General quota</b> opens at <b>8:00 AM</b>, 60 days before travel (login 7:58, Search 8:00:10). In Automatic mode click <b>SCHEDULE</b> any time before — just keep the PC on.",
 steps: [
  {t:"Open TatkalPro", b:"Double-click the <b>TatkalPro</b> icon on your Desktop. The first time, click <b>\"Continue Free Trial\"</b> (7-day free trial) or paste your License Key and click <b>\"Activate License\"</b>."},
  {t:"Chrome opens by itself — keep it open", b:"TatkalPro opens its own Chrome window on IRCTC, closes the language popup and logs in for you. <b>Do not close this Chrome window</b> while booking.", note:"Works on every screen — even small laptops where IRCTC hides the LOGIN button behind the ☰ menu."},
  {t:"Fill \"1. Journey\"", b:"Enter your IRCTC <b>Username</b> and <b>Password</b>, then From and To <b>station codes</b>, Journey Date, Train Number, Class and Quota (<b>TATKAL</b> or <b>GENERAL</b>). Check the station name shown under each code.", note:"Optional: add <b>Backup classes</b> and <b>Backup trains</b>. If your first choice is not available, TatkalPro switches to them automatically."},
  {t:"Add passengers in \"2. Passengers\"", b:"Click <b>\"Add Passenger\"</b> and enter Full Name, Age, Gender, Berth and Food preference. You can add up to 6 passengers."},
  {t:"Choose payment in \"3. Payment\"", b:"Select how you will pay: Credit/Debit Card, IRCTC E-Wallet, BHIM/UPI, PhonePe, Paytm or Net Banking.", note:"Your payment details are stored only on this computer and are never sent to any server."},
  {t:"Card / bank details (if asked)", b:"For a card, enter Card Number, Expiry and CVV. For Net Banking, choose your bank and enter your User ID and Password. TatkalPro fills these for you — you only approve the payment (OTP / UPI PIN)."},
  {t:"Check your train", b:"Click <b>\"Check Train & Date\"</b> in the left menu. It confirms the train runs on your date and stops at your stations. All your details are saved automatically.", note:"Typed a wrong code (for example KY = Kareli instead of KYN = Kalyan)? TatkalPro warns you and fixes it in one click."},
  {t:"Open \"4. Start Booking\"", b:"Make sure every item in the <b>READY</b> row has a ✓. Then choose <b>Automatic</b> or <b>Manual</b> (see the timing box above)."},
  {t:"Start — and answer if TatkalPro asks", b:"<b>Automatic:</b> click <b>\"SCHEDULE\"</b> — it logs in and searches at the exact time. <b>Manual:</b> click <b>\"START NOW\"</b>. If something needs your decision (no seats, wrong train, payment problem), a popup shows choices — pick one and booking continues. Type the IRCTC <b>OTP</b> sent to your Aadhaar-linked mobile in Chrome, then approve the payment."},
  {t:"Check \"Booking History\"", b:"Your <b>PNR</b> is saved in <b>Booking History</b> with route, class and passengers, along with your success rate."}
 ],
 bonus: [
  {t:"Train Scout (Optional)", b:"Open <b>\"Train Scout\"</b> and click <b>\"SCAN TRAINS\"</b> to see live Tatkal availability for every train on your route — then choose the best train.", img:"train"},
  {t:"Automatic updates", b:"When a new version is ready, TatkalPro tells you when it starts. Install it over the old version — your details and license stay."}
 ]
},
hi: {
 timingAc: "<b>AC Tatkal</b> (1A/2A/3A/3E/CC/EC) यात्रा से एक दिन पहले <b>सुबह 10:00</b> बजे खुलता है। <b>Automatic</b> mode <b>9:58</b> पर login करता है और <b>10:00:10</b> पर Search दबाता है।",
 timingNonAc: "<b>Sleeper Tatkal</b> (SL/2S) <b>सुबह 11:00</b> बजे खुलता है। Automatic mode <b>10:58</b> पर login करता है और <b>11:00:10</b> पर Search दबाता है।",
 timingGen: "<b>General quota</b> यात्रा से 60 दिन पहले <b>सुबह 8:00</b> बजे खुलता है (login 7:58, Search 8:00:10)। Automatic mode में पहले कभी भी <b>SCHEDULE</b> दबा दें — बस PC चालू रखें।",
 steps: [
  {t:"TatkalPro खोलें", b:"Desktop पर <b>TatkalPro</b> icon पर double-click करें। पहली बार <b>\"Continue Free Trial\"</b> (7-day free trial) दबाएं, या अपनी License Key डालकर <b>\"Activate License\"</b> दबाएं।"},
  {t:"Chrome अपने आप खुलेगा — इसे बंद न करें", b:"TatkalPro IRCTC पर अपनी Chrome window खोलता है, भाषा वाला popup बंद करता है और आपके लिए login करता है। Booking के दौरान <b>यह Chrome window बंद न करें</b>।", note:"हर screen पर काम करता है — छोटे laptop पर भी, जहाँ IRCTC LOGIN बटन को ☰ menu में छिपा देता है।"},
  {t:"\"1. Journey\" भरें", b:"अपना IRCTC <b>Username</b> और <b>Password</b> डालें, फिर From और To <b>station code</b>, Journey Date, Train Number, Class और Quota (<b>TATKAL</b> या <b>GENERAL</b>) भरें। हर code के नीचे दिखने वाला station का नाम ज़रूर जाँचें।", note:"चाहें तो <b>Backup classes</b> और <b>Backup trains</b> भी डालें। पहली पसंद उपलब्ध न हो तो TatkalPro अपने आप उन पर चला जाएगा।"},
  {t:"\"2. Passengers\" में यात्री जोड़ें", b:"<b>\"Add Passenger\"</b> दबाएं और पूरा नाम, उम्र, Gender, Berth और खाने की पसंद डालें। आप 6 यात्री तक जोड़ सकते हैं।"},
  {t:"\"3. Payment\" में भुगतान चुनें", b:"भुगतान का तरीका चुनें: Credit/Debit Card, IRCTC E-Wallet, BHIM/UPI, PhonePe, Paytm या Net Banking।", note:"आपकी payment details सिर्फ़ इसी computer में रहती हैं, किसी server पर नहीं भेजी जातीं।"},
  {t:"Card / bank details (अगर पूछे)", b:"Card के लिए Card Number, Expiry और CVV डालें। Net Banking के लिए अपना bank चुनें और User ID व Password डालें। TatkalPro इन्हें खुद भरता है — आपको सिर्फ़ payment approve करना है (OTP / UPI PIN)।"},
  {t:"अपनी train जाँचें", b:"बाएं menu में <b>\"Check Train & Date\"</b> दबाएं। यह पक्का करता है कि train आपकी तारीख पर चलती है और आपके stations पर रुकती है। आपकी सारी details अपने आप save होती हैं।", note:"गलत code डाल दिया (जैसे KYN = Kalyan की जगह KY = Kareli)? TatkalPro चेतावनी देता है और एक click में ठीक कर देता है।"},
  {t:"\"4. Start Booking\" खोलें", b:"देखें कि <b>READY</b> वाली line में हर चीज़ पर ✓ हो। फिर <b>Automatic</b> या <b>Manual</b> चुनें (ऊपर timing box देखें)।"},
  {t:"Start करें — और TatkalPro पूछे तो जवाब दें", b:"<b>Automatic:</b> <b>\"SCHEDULE\"</b> दबाएं — यह सही समय पर login और search करेगा। <b>Manual:</b> <b>\"START NOW\"</b> दबाएं। अगर किसी फ़ैसले की ज़रूरत हो (seat नहीं, गलत train, payment की दिक्कत), तो popup में विकल्प आएंगे — एक चुनें, booking चलती रहेगी। Aadhaar से जुड़े mobile पर आया IRCTC <b>OTP</b> Chrome में डालें, फिर payment approve करें।"},
  {t:"\"Booking History\" देखें", b:"आपका <b>PNR</b> route, class और यात्रियों के साथ <b>Booking History</b> में save होता है, साथ में आपका success rate भी।"}
 ],
 bonus: [
  {t:"Train Scout (वैकल्पिक)", b:"<b>\"Train Scout\"</b> खोलें और <b>\"SCAN TRAINS\"</b> दबाएं — आपके route की हर train की live Tatkal availability दिखेगी, फिर सबसे अच्छी train चुनें।", img:"train"},
  {t:"अपने आप updates", b:"नया version आने पर TatkalPro खुलते ही बताता है। इसे पुराने version के ऊपर install करें — आपकी details और license बने रहते हैं।"}
 ]
},
bn: {
 timingAc: "<b>AC Tatkal</b> (1A/2A/3A/3E/CC/EC) যাত্রার একদিন আগে <b>সকাল 10:00</b>-এ খোলে। <b>Automatic</b> mode <b>9:58</b>-এ login করে এবং <b>10:00:10</b>-এ Search চাপে।",
 timingNonAc: "<b>Sleeper Tatkal</b> (SL/2S) <b>সকাল 11:00</b>-এ খোলে। Automatic mode <b>10:58</b>-এ login করে এবং <b>11:00:10</b>-এ Search চাপে।",
 timingGen: "<b>General quota</b> যাত্রার 60 দিন আগে <b>সকাল 8:00</b>-এ খোলে (login 7:58, Search 8:00:10)। Automatic mode-এ আগে যেকোনো সময় <b>SCHEDULE</b> চাপুন — শুধু PC চালু রাখুন।",
 steps: [
  {t:"TatkalPro খুলুন", b:"Desktop-এ <b>TatkalPro</b> আইকনে ডাবল-ক্লিক করুন। প্রথমবার <b>\"Continue Free Trial\"</b> (7-day free trial) চাপুন, অথবা License Key দিয়ে <b>\"Activate License\"</b> চাপুন।"},
  {t:"Chrome নিজেই খুলবে — বন্ধ করবেন না", b:"TatkalPro IRCTC-তে নিজের Chrome window খোলে, ভাষার popup বন্ধ করে এবং আপনার হয়ে login করে। Booking চলাকালীন <b>এই Chrome window বন্ধ করবেন না</b>।", note:"সব screen-এ কাজ করে — ছোট laptop-এও, যেখানে IRCTC LOGIN বোতামটি ☰ menu-তে লুকিয়ে রাখে।"},
  {t:"\"1. Journey\" পূরণ করুন", b:"আপনার IRCTC <b>Username</b> ও <b>Password</b> দিন, তারপর From ও To <b>station code</b>, Journey Date, Train Number, Class এবং Quota (<b>TATKAL</b> বা <b>GENERAL</b>) দিন। প্রতিটি code-এর নিচে দেখানো station-এর নাম মিলিয়ে নিন।", note:"চাইলে <b>Backup classes</b> ও <b>Backup trains</b> দিন। প্রথম পছন্দ না পেলে TatkalPro নিজে থেকেই সেগুলিতে চলে যাবে।"},
  {t:"\"2. Passengers\"-এ যাত্রী যোগ করুন", b:"<b>\"Add Passenger\"</b> চাপুন এবং পুরো নাম, বয়স, Gender, Berth ও খাবারের পছন্দ দিন। সর্বোচ্চ 6 জন যাত্রী যোগ করা যায়।"},
  {t:"\"3. Payment\"-এ পেমেন্ট বেছে নিন", b:"কীভাবে পেমেন্ট করবেন বেছে নিন: Credit/Debit Card, IRCTC E-Wallet, BHIM/UPI, PhonePe, Paytm বা Net Banking।", note:"আপনার payment details শুধু এই computer-এ থাকে, কোনো server-এ পাঠানো হয় না।"},
  {t:"Card / bank details (চাইলে)", b:"Card-এর জন্য Card Number, Expiry ও CVV দিন। Net Banking-এর জন্য bank বেছে User ID ও Password দিন। TatkalPro এগুলি নিজেই পূরণ করে — আপনাকে শুধু payment approve করতে হবে (OTP / UPI PIN)।"},
  {t:"আপনার ট্রেন যাচাই করুন", b:"বাঁদিকের menu-তে <b>\"Check Train & Date\"</b> চাপুন। এটি নিশ্চিত করে যে ট্রেনটি আপনার তারিখে চলে এবং আপনার station-গুলিতে থামে। সব details নিজে থেকেই save হয়।", note:"ভুল code দিয়েছেন (যেমন KYN = Kalyan-এর বদলে KY = Kareli)? TatkalPro সতর্ক করে এবং এক ক্লিকে ঠিক করে দেয়।"},
  {t:"\"4. Start Booking\" খুলুন", b:"<b>READY</b> সারির প্রতিটি জিনিসে ✓ আছে কিনা দেখুন। তারপর <b>Automatic</b> বা <b>Manual</b> বেছে নিন (উপরের timing box দেখুন)।"},
  {t:"শুরু করুন — TatkalPro জিজ্ঞাসা করলে উত্তর দিন", b:"<b>Automatic:</b> <b>\"SCHEDULE\"</b> চাপুন — ঠিক সময়ে login ও search করবে। <b>Manual:</b> <b>\"START NOW\"</b> চাপুন। কোনো সিদ্ধান্ত দরকার হলে (seat নেই, ভুল ট্রেন, payment সমস্যা) popup-এ বিকল্প আসবে — একটি বেছে নিন, booking চলতে থাকবে। Aadhaar-যুক্ত mobile-এ আসা IRCTC <b>OTP</b> Chrome-এ দিন, তারপর payment approve করুন।"},
  {t:"\"Booking History\" দেখুন", b:"আপনার <b>PNR</b> route, class ও যাত্রীদের সঙ্গে <b>Booking History</b>-তে save হয়, সাথে আপনার success rate-ও।"}
 ],
 bonus: [
  {t:"Train Scout (ঐচ্ছিক)", b:"<b>\"Train Scout\"</b> খুলে <b>\"SCAN TRAINS\"</b> চাপুন — আপনার route-এর প্রতিটি ট্রেনের live Tatkal availability দেখুন, তারপর সেরা ট্রেন বেছে নিন।", img:"train"},
  {t:"নিজে থেকেই updates", b:"নতুন version এলে TatkalPro খোলার সময়ই জানায়। পুরনো version-এর উপরেই install করুন — আপনার details ও license থেকে যায়।"}
 ]
},
te: {
 timingAc: "<b>AC Tatkal</b> (1A/2A/3A/3E/CC/EC) ప్రయాణానికి ఒక రోజు ముందు <b>ఉదయం 10:00</b>కి తెరుచుకుంటుంది. <b>Automatic</b> mode <b>9:58</b>కి login అయ్యి <b>10:00:10</b>కి Search నొక్కుతుంది.",
 timingNonAc: "<b>Sleeper Tatkal</b> (SL/2S) <b>ఉదయం 11:00</b>కి తెరుచుకుంటుంది. Automatic mode <b>10:58</b>కి login అయ్యి <b>11:00:10</b>కి Search నొక్కుతుంది.",
 timingGen: "<b>General quota</b> ప్రయాణానికి 60 రోజుల ముందు <b>ఉదయం 8:00</b>కి తెరుచుకుంటుంది (login 7:58, Search 8:00:10). Automatic modeలో ముందుగా ఎప్పుడైనా <b>SCHEDULE</b> నొక్కండి — PC ఆన్‌లో ఉంచండి చాలు.",
 steps: [
  {t:"TatkalPro తెరవండి", b:"Desktopలో <b>TatkalPro</b> ఐకాన్‌పై డబుల్-క్లిక్ చేయండి. మొదటిసారి <b>\"Continue Free Trial\"</b> (7-day free trial) నొక్కండి, లేదా License Key పెట్టి <b>\"Activate License\"</b> నొక్కండి."},
  {t:"Chrome దానంతట అదే తెరుచుకుంటుంది — మూసేయకండి", b:"TatkalPro IRCTCలో తన సొంత Chrome window తెరుస్తుంది, భాష popupని మూసేసి మీ కోసం login అవుతుంది. Booking జరుగుతున్నప్పుడు <b>ఈ Chrome windowని మూసేయకండి</b>.", note:"ప్రతి screenపై పనిచేస్తుంది — IRCTC LOGIN బటన్‌ను ☰ menuలో దాచే చిన్న laptopలపై కూడా."},
  {t:"\"1. Journey\" నింపండి", b:"మీ IRCTC <b>Username</b>, <b>Password</b> ఇవ్వండి, తర్వాత From, To <b>station codes</b>, Journey Date, Train Number, Class, Quota (<b>TATKAL</b> లేదా <b>GENERAL</b>) నింపండి. ప్రతి code కింద చూపే station పేరును సరిచూసుకోండి.", note:"కావాలంటే <b>Backup classes</b>, <b>Backup trains</b> ఇవ్వండి. మొదటి ఎంపిక లేకపోతే TatkalPro వాటికి ఆటోమేటిక్‌గా మారుతుంది."},
  {t:"\"2. Passengers\"లో ప్రయాణికులను చేర్చండి", b:"<b>\"Add Passenger\"</b> నొక్కి పూర్తి పేరు, వయస్సు, Gender, Berth, ఆహార ఎంపిక ఇవ్వండి. 6 మంది వరకు చేర్చవచ్చు."},
  {t:"\"3. Payment\"లో చెల్లింపు ఎంచుకోండి", b:"ఎలా చెల్లిస్తారో ఎంచుకోండి: Credit/Debit Card, IRCTC E-Wallet, BHIM/UPI, PhonePe, Paytm లేదా Net Banking.", note:"మీ payment details ఈ computerలో మాత్రమే ఉంటాయి, ఏ serverకీ పంపబడవు."},
  {t:"Card / bank details (అడిగితే)", b:"Card అయితే Card Number, Expiry, CVV ఇవ్వండి. Net Banking అయితే మీ bank ఎంచుకుని User ID, Password ఇవ్వండి. TatkalPro వీటిని నింపుతుంది — మీరు payment approve చేస్తే చాలు (OTP / UPI PIN)."},
  {t:"మీ ట్రైన్‌ను తనిఖీ చేయండి", b:"ఎడమ menuలో <b>\"Check Train & Date\"</b> నొక్కండి. ట్రైన్ మీ తేదీన నడుస్తుందా, మీ stationలలో ఆగుతుందా అని నిర్ధారిస్తుంది. మీ details అన్నీ ఆటోమేటిక్‌గా save అవుతాయి.", note:"తప్పు code పెట్టారా (ఉదా: KYN = Kalyan బదులు KY = Kareli)? TatkalPro హెచ్చరించి ఒక్క క్లిక్‌తో సరిచేస్తుంది."},
  {t:"\"4. Start Booking\" తెరవండి", b:"<b>READY</b> వరుసలో ప్రతిదానికీ ✓ ఉందో చూడండి. తర్వాత <b>Automatic</b> లేదా <b>Manual</b> ఎంచుకోండి (పై timing box చూడండి)."},
  {t:"Start చేయండి — TatkalPro అడిగితే జవాబివ్వండి", b:"<b>Automatic:</b> <b>\"SCHEDULE\"</b> నొక్కండి — సరైన సమయానికి login అయ్యి search చేస్తుంది. <b>Manual:</b> <b>\"START NOW\"</b> నొక్కండి. ఏదైనా నిర్ణయం అవసరమైతే (seat లేదు, తప్పు ట్రైన్, payment సమస్య) popupలో ఎంపికలు వస్తాయి — ఒకటి ఎంచుకోండి, booking కొనసాగుతుంది. Aadhaar-లింక్ mobileకి వచ్చిన IRCTC <b>OTP</b>ని Chromeలో ఇవ్వండి, తర్వాత payment approve చేయండి."},
  {t:"\"Booking History\" చూడండి", b:"మీ <b>PNR</b> route, class, ప్రయాణికులతో పాటు <b>Booking History</b>లో save అవుతుంది, మీ success rate కూడా."}
 ],
 bonus: [
  {t:"Train Scout (ఐచ్ఛికం)", b:"<b>\"Train Scout\"</b> తెరిచి <b>\"SCAN TRAINS\"</b> నొక్కండి — మీ routeలోని ప్రతి ట్రైన్ live Tatkal availability చూసి, ఉత్తమ ట్రైన్ ఎంచుకోండి.", img:"train"},
  {t:"ఆటోమేటిక్ updates", b:"కొత్త version వచ్చినప్పుడు TatkalPro తెరవగానే చెబుతుంది. పాత version పైనే install చేయండి — మీ details, license అలాగే ఉంటాయి."}
 ]
},
mr: {
 timingAc: "<b>AC Tatkal</b> (1A/2A/3A/3E/CC/EC) प्रवासाच्या एक दिवस आधी <b>सकाळी 10:00</b> वाजता उघडते. <b>Automatic</b> mode <b>9:58</b> ला login करतो आणि <b>10:00:10</b> ला Search दाबतो.",
 timingNonAc: "<b>Sleeper Tatkal</b> (SL/2S) <b>सकाळी 11:00</b> वाजता उघडते. Automatic mode <b>10:58</b> ला login करतो आणि <b>11:00:10</b> ला Search दाबतो.",
 timingGen: "<b>General quota</b> प्रवासाच्या 60 दिवस आधी <b>सकाळी 8:00</b> वाजता उघडते (login 7:58, Search 8:00:10). Automatic mode मध्ये आधी कधीही <b>SCHEDULE</b> दाबा — फक्त PC चालू ठेवा.",
 steps: [
  {t:"TatkalPro उघडा", b:"Desktop वरील <b>TatkalPro</b> आयकॉनवर डबल-क्लिक करा. पहिल्यांदा <b>\"Continue Free Trial\"</b> (7-day free trial) दाबा, किंवा License Key टाकून <b>\"Activate License\"</b> दाबा."},
  {t:"Chrome आपोआप उघडेल — बंद करू नका", b:"TatkalPro IRCTC वर स्वतःची Chrome window उघडतो, भाषेचा popup बंद करतो आणि तुमच्यासाठी login करतो. Booking चालू असताना <b>ही Chrome window बंद करू नका</b>.", note:"प्रत्येक screen वर चालते — छोट्या laptop वरही, जिथे IRCTC LOGIN बटण ☰ menu मध्ये लपवते."},
  {t:"\"1. Journey\" भरा", b:"तुमचा IRCTC <b>Username</b> आणि <b>Password</b> टाका, मग From आणि To <b>station code</b>, Journey Date, Train Number, Class आणि Quota (<b>TATKAL</b> किंवा <b>GENERAL</b>) भरा. प्रत्येक code खाली दिसणारे station चे नाव तपासा.", note:"हवे असल्यास <b>Backup classes</b> आणि <b>Backup trains</b> टाका. पहिली निवड उपलब्ध नसेल तर TatkalPro आपोआप त्यांच्यावर जातो."},
  {t:"\"2. Passengers\" मध्ये प्रवासी जोडा", b:"<b>\"Add Passenger\"</b> दाबा आणि पूर्ण नाव, वय, Gender, Berth आणि जेवणाची निवड टाका. 6 प्रवासी जोडता येतात."},
  {t:"\"3. Payment\" मध्ये पेमेंट निवडा", b:"पेमेंटची पद्धत निवडा: Credit/Debit Card, IRCTC E-Wallet, BHIM/UPI, PhonePe, Paytm किंवा Net Banking.", note:"तुमचे payment details फक्त याच computer मध्ये राहतात, कोणत्याही server वर पाठवले जात नाहीत."},
  {t:"Card / bank details (विचारल्यास)", b:"Card साठी Card Number, Expiry आणि CVV टाका. Net Banking साठी bank निवडा आणि User ID व Password टाका. TatkalPro हे स्वतः भरतो — तुम्हाला फक्त payment approve करायचे आहे (OTP / UPI PIN)."},
  {t:"तुमची ट्रेन तपासा", b:"डाव्या menu मधील <b>\"Check Train & Date\"</b> दाबा. ट्रेन तुमच्या तारखेला धावते आणि तुमच्या stations वर थांबते याची खात्री होते. तुमचे सर्व details आपोआप save होतात.", note:"चुकीचा code टाकला (उदा. KYN = Kalyan ऐवजी KY = Kareli)? TatkalPro इशारा देतो आणि एका क्लिकमध्ये दुरुस्त करतो."},
  {t:"\"4. Start Booking\" उघडा", b:"<b>READY</b> ओळीतील प्रत्येक गोष्टीवर ✓ आहे का ते पहा. मग <b>Automatic</b> किंवा <b>Manual</b> निवडा (वरचा timing box पहा)."},
  {t:"Start करा — TatkalPro विचारल्यास उत्तर द्या", b:"<b>Automatic:</b> <b>\"SCHEDULE\"</b> दाबा — योग्य वेळी login आणि search करेल. <b>Manual:</b> <b>\"START NOW\"</b> दाबा. निर्णय हवा असल्यास (seat नाही, चुकीची ट्रेन, payment अडचण) popup मध्ये पर्याय येतील — एक निवडा, booking चालू राहील. Aadhaar जोडलेल्या mobile वर आलेला IRCTC <b>OTP</b> Chrome मध्ये टाका, मग payment approve करा."},
  {t:"\"Booking History\" पहा", b:"तुमचा <b>PNR</b> route, class आणि प्रवाशांसह <b>Booking History</b> मध्ये save होतो, सोबत तुमचा success rate ही."}
 ],
 bonus: [
  {t:"Train Scout (पर्यायी)", b:"<b>\"Train Scout\"</b> उघडा आणि <b>\"SCAN TRAINS\"</b> दाबा — तुमच्या route वरील प्रत्येक ट्रेनची live Tatkal availability पहा आणि सर्वोत्तम ट्रेन निवडा.", img:"train"},
  {t:"आपोआप updates", b:"नवीन version तयार झाल्यावर TatkalPro सुरू होताच सांगतो. जुन्या version वरच install करा — तुमचे details आणि license राहतात."}
 ]
},
ta: {
 timingAc: "<b>AC Tatkal</b> (1A/2A/3A/3E/CC/EC) பயணத்திற்கு ஒரு நாள் முன் <b>காலை 10:00</b>-க்கு திறக்கும். <b>Automatic</b> mode <b>9:58</b>-க்கு login செய்து <b>10:00:10</b>-க்கு Search அழுத்தும்.",
 timingNonAc: "<b>Sleeper Tatkal</b> (SL/2S) <b>காலை 11:00</b>-க்கு திறக்கும். Automatic mode <b>10:58</b>-க்கு login செய்து <b>11:00:10</b>-க்கு Search அழுத்தும்.",
 timingGen: "<b>General quota</b> பயணத்திற்கு 60 நாள் முன் <b>காலை 8:00</b>-க்கு திறக்கும் (login 7:58, Search 8:00:10). Automatic mode-இல் முன்பே எப்போது வேண்டுமானாலும் <b>SCHEDULE</b> அழுத்துங்கள் — PC-ஐ ஆன் செய்து வைத்தால் போதும்.",
 steps: [
  {t:"TatkalPro-ஐ திறக்கவும்", b:"Desktop-இல் <b>TatkalPro</b> ஐகானை டபுள்-கிளிக் செய்யவும். முதல் முறை <b>\"Continue Free Trial\"</b> (7-day free trial) அழுத்தவும், அல்லது License Key-ஐ ஒட்டி <b>\"Activate License\"</b> அழுத்தவும்."},
  {t:"Chrome தானாகத் திறக்கும் — மூட வேண்டாம்", b:"TatkalPro IRCTC-இல் தன் சொந்த Chrome window-ஐத் திறந்து, மொழி popup-ஐ மூடி, உங்களுக்காக login செய்கிறது. Booking நடக்கும் போது <b>இந்த Chrome window-ஐ மூட வேண்டாம்</b>.", note:"எல்லா screen-இலும் வேலை செய்யும் — IRCTC LOGIN பட்டனை ☰ menu-இல் மறைக்கும் சிறிய laptop-இலும் கூட."},
  {t:"\"1. Journey\" நிரப்பவும்", b:"உங்கள் IRCTC <b>Username</b>, <b>Password</b> உள்ளிட்டு, From, To <b>station code</b>, Journey Date, Train Number, Class, Quota (<b>TATKAL</b> அல்லது <b>GENERAL</b>) நிரப்பவும். ஒவ்வொரு code-க்கும் கீழே காட்டும் station பெயரைச் சரிபார்க்கவும்.", note:"விருப்பப்பட்டால் <b>Backup classes</b>, <b>Backup trains</b> சேர்க்கவும். முதல் தேர்வு கிடைக்காவிட்டால் TatkalPro தானாக அவற்றுக்கு மாறும்."},
  {t:"\"2. Passengers\"-இல் பயணிகளைச் சேர்க்கவும்", b:"<b>\"Add Passenger\"</b> அழுத்தி முழுப் பெயர், வயது, Gender, Berth, உணவு விருப்பம் உள்ளிடவும். 6 பயணிகள் வரை சேர்க்கலாம்."},
  {t:"\"3. Payment\"-இல் கட்டண முறையைத் தேர்ந்தெடுக்கவும்", b:"எப்படிப் பணம் செலுத்துவீர்கள் எனத் தேர்ந்தெடுக்கவும்: Credit/Debit Card, IRCTC E-Wallet, BHIM/UPI, PhonePe, Paytm அல்லது Net Banking.", note:"உங்கள் payment details இந்த computer-இல் மட்டுமே இருக்கும், எந்த server-க்கும் அனுப்பப்படாது."},
  {t:"Card / bank details (கேட்டால்)", b:"Card என்றால் Card Number, Expiry, CVV உள்ளிடவும். Net Banking என்றால் bank-ஐத் தேர்ந்தெடுத்து User ID, Password உள்ளிடவும். TatkalPro இவற்றை நிரப்பும் — நீங்கள் payment-ஐ approve செய்தால் போதும் (OTP / UPI PIN)."},
  {t:"உங்கள் ரயிலைச் சரிபார்க்கவும்", b:"இடது menu-வில் <b>\"Check Train & Date\"</b> அழுத்தவும். ரயில் உங்கள் தேதியில் ஓடுகிறதா, உங்கள் station-களில் நிற்கிறதா என உறுதி செய்கிறது. உங்கள் details அனைத்தும் தானாக save ஆகும்.", note:"தவறான code போட்டீர்களா (எ.கா. KYN = Kalyan-க்கு பதில் KY = Kareli)? TatkalPro எச்சரித்து ஒரே கிளிக்கில் சரிசெய்யும்."},
  {t:"\"4. Start Booking\" திறக்கவும்", b:"<b>READY</b> வரிசையில் ஒவ்வொன்றிலும் ✓ உள்ளதா எனப் பாருங்கள். பிறகு <b>Automatic</b> அல்லது <b>Manual</b> தேர்ந்தெடுக்கவும் (மேலே உள்ள timing box பார்க்கவும்)."},
  {t:"Start செய்யுங்கள் — TatkalPro கேட்டால் பதில் சொல்லுங்கள்", b:"<b>Automatic:</b> <b>\"SCHEDULE\"</b> அழுத்தவும் — சரியான நேரத்தில் login செய்து search செய்யும். <b>Manual:</b> <b>\"START NOW\"</b> அழுத்தவும். ஏதாவது முடிவு தேவைப்பட்டால் (seat இல்லை, தவறான ரயில், payment பிரச்சினை) popup-இல் தேர்வுகள் வரும் — ஒன்றைத் தேர்ந்தெடுங்கள், booking தொடரும். Aadhaar இணைந்த mobile-க்கு வந்த IRCTC <b>OTP</b>-ஐ Chrome-இல் உள்ளிட்டு, பிறகு payment-ஐ approve செய்யவும்."},
  {t:"\"Booking History\" பார்க்கவும்", b:"உங்கள் <b>PNR</b> route, class, பயணிகளுடன் <b>Booking History</b>-இல் save ஆகும், உங்கள் success rate-உடன்."}
 ],
 bonus: [
  {t:"Train Scout (விருப்பம்)", b:"<b>\"Train Scout\"</b> திறந்து <b>\"SCAN TRAINS\"</b> அழுத்தவும் — உங்கள் route-இல் உள்ள ஒவ்வொரு ரயிலின் live Tatkal availability பார்த்து சிறந்த ரயிலைத் தேர்ந்தெடுக்கவும்.", img:"train"},
  {t:"தானியங்கி updates", b:"புதிய version தயாரானதும் TatkalPro திறக்கும் போதே சொல்லும். பழைய version மீதே install செய்யவும் — உங்கள் details, license அப்படியே இருக்கும்."}
 ]
},
gu: {
 timingAc: "<b>AC Tatkal</b> (1A/2A/3A/3E/CC/EC) મુસાફરીના એક દિવસ પહેલાં <b>સવારે 10:00</b> વાગ્યે ખુલે છે. <b>Automatic</b> mode <b>9:58</b> એ login કરે છે અને <b>10:00:10</b> એ Search દબાવે છે.",
 timingNonAc: "<b>Sleeper Tatkal</b> (SL/2S) <b>સવારે 11:00</b> વાગ્યે ખુલે છે. Automatic mode <b>10:58</b> એ login કરે છે અને <b>11:00:10</b> એ Search દબાવે છે.",
 timingGen: "<b>General quota</b> મુસાફરીના 60 દિવસ પહેલાં <b>સવારે 8:00</b> વાગ્યે ખુલે છે (login 7:58, Search 8:00:10). Automatic mode માં પહેલાં ગમે ત્યારે <b>SCHEDULE</b> દબાવો — બસ PC ચાલુ રાખો.",
 steps: [
  {t:"TatkalPro ખોલો", b:"Desktop પર <b>TatkalPro</b> આઇકોન પર ડબલ-ક્લિક કરો. પહેલી વાર <b>\"Continue Free Trial\"</b> (7-day free trial) દબાવો, અથવા License Key નાખીને <b>\"Activate License\"</b> દબાવો."},
  {t:"Chrome આપમેળે ખુલશે — બંધ ન કરો", b:"TatkalPro IRCTC પર પોતાની Chrome window ખોલે છે, ભાષાનો popup બંધ કરે છે અને તમારા માટે login કરે છે. Booking દરમિયાન <b>આ Chrome window બંધ ન કરો</b>.", note:"દરેક screen પર કામ કરે છે — નાના laptop પર પણ, જ્યાં IRCTC LOGIN બટનને ☰ menu માં છુપાવે છે."},
  {t:"\"1. Journey\" ભરો", b:"તમારું IRCTC <b>Username</b> અને <b>Password</b> નાખો, પછી From અને To <b>station code</b>, Journey Date, Train Number, Class અને Quota (<b>TATKAL</b> અથવા <b>GENERAL</b>) ભરો. દરેક code નીચે દેખાતું station નું નામ તપાસો.", note:"જોઈએ તો <b>Backup classes</b> અને <b>Backup trains</b> નાખો. પહેલી પસંદ ઉપલબ્ધ ન હોય તો TatkalPro આપમેળે તેના પર જશે."},
  {t:"\"2. Passengers\" માં મુસાફરો ઉમેરો", b:"<b>\"Add Passenger\"</b> દબાવો અને પૂરું નામ, ઉંમર, Gender, Berth અને ભોજનની પસંદ નાખો. 6 મુસાફરો સુધી ઉમેરી શકાય."},
  {t:"\"3. Payment\" માં ચુકવણી પસંદ કરો", b:"કેવી રીતે ચૂકવશો તે પસંદ કરો: Credit/Debit Card, IRCTC E-Wallet, BHIM/UPI, PhonePe, Paytm અથવા Net Banking.", note:"તમારી payment details ફક્ત આ computer માં રહે છે, કોઈ server પર મોકલાતી નથી."},
  {t:"Card / bank details (પૂછે તો)", b:"Card માટે Card Number, Expiry અને CVV નાખો. Net Banking માટે bank પસંદ કરી User ID અને Password નાખો. TatkalPro આ જાતે ભરે છે — તમારે ફક્ત payment approve કરવાનું છે (OTP / UPI PIN)."},
  {t:"તમારી ટ્રેન તપાસો", b:"ડાબા menu માં <b>\"Check Train & Date\"</b> દબાવો. ટ્રેન તમારી તારીખે ચાલે છે અને તમારા stations પર ઊભી રહે છે તેની ખાતરી થાય છે. તમારી બધી details આપમેળે save થાય છે.", note:"ખોટો code નાખ્યો (જેમ કે KYN = Kalyan ને બદલે KY = Kareli)? TatkalPro ચેતવે છે અને એક ક્લિકમાં સુધારે છે."},
  {t:"\"4. Start Booking\" ખોલો", b:"<b>READY</b> લાઇનમાં દરેક વસ્તુ પર ✓ છે કે નહીં તે જુઓ. પછી <b>Automatic</b> અથવા <b>Manual</b> પસંદ કરો (ઉપરનું timing box જુઓ)."},
  {t:"Start કરો — TatkalPro પૂછે તો જવાબ આપો", b:"<b>Automatic:</b> <b>\"SCHEDULE\"</b> દબાવો — યોગ્ય સમયે login અને search કરશે. <b>Manual:</b> <b>\"START NOW\"</b> દબાવો. નિર્ણયની જરૂર પડે (seat નથી, ખોટી ટ્રેન, payment ની સમસ્યા) તો popup માં વિકલ્પો આવશે — એક પસંદ કરો, booking ચાલુ રહેશે. Aadhaar સાથે જોડાયેલા mobile પર આવેલો IRCTC <b>OTP</b> Chrome માં નાખો, પછી payment approve કરો."},
  {t:"\"Booking History\" જુઓ", b:"તમારો <b>PNR</b> route, class અને મુસાફરો સાથે <b>Booking History</b> માં save થાય છે, સાથે તમારો success rate પણ."}
 ],
 bonus: [
  {t:"Train Scout (વૈકલ્પિક)", b:"<b>\"Train Scout\"</b> ખોલો અને <b>\"SCAN TRAINS\"</b> દબાવો — તમારા route ની દરેક ટ્રેનની live Tatkal availability જુઓ અને શ્રેષ્ઠ ટ્રેન પસંદ કરો.", img:"train"},
  {t:"આપમેળે updates", b:"નવું version તૈયાર થાય ત્યારે TatkalPro શરૂ થતાં જ જણાવે છે. જૂના version ઉપર જ install કરો — તમારી details અને license રહે છે."}
 ]
},
kn: {
 timingAc: "<b>AC Tatkal</b> (1A/2A/3A/3E/CC/EC) ಪ್ರಯಾಣಕ್ಕೆ ಒಂದು ದಿನ ಮುಂಚೆ <b>ಬೆಳಿಗ್ಗೆ 10:00</b>ಕ್ಕೆ ತೆರೆಯುತ್ತದೆ. <b>Automatic</b> mode <b>9:58</b>ಕ್ಕೆ login ಆಗಿ <b>10:00:10</b>ಕ್ಕೆ Search ಒತ್ತುತ್ತದೆ.",
 timingNonAc: "<b>Sleeper Tatkal</b> (SL/2S) <b>ಬೆಳಿಗ್ಗೆ 11:00</b>ಕ್ಕೆ ತೆರೆಯುತ್ತದೆ. Automatic mode <b>10:58</b>ಕ್ಕೆ login ಆಗಿ <b>11:00:10</b>ಕ್ಕೆ Search ಒತ್ತುತ್ತದೆ.",
 timingGen: "<b>General quota</b> ಪ್ರಯಾಣಕ್ಕೆ 60 ದಿನ ಮುಂಚೆ <b>ಬೆಳಿಗ್ಗೆ 8:00</b>ಕ್ಕೆ ತೆರೆಯುತ್ತದೆ (login 7:58, Search 8:00:10). Automatic modeನಲ್ಲಿ ಮೊದಲೇ ಯಾವಾಗ ಬೇಕಾದರೂ <b>SCHEDULE</b> ಒತ್ತಿ — PC ಆನ್ ಇಟ್ಟರೆ ಸಾಕು.",
 steps: [
  {t:"TatkalPro ತೆರೆಯಿರಿ", b:"Desktop ಮೇಲೆ <b>TatkalPro</b> ಐಕಾನ್ ಮೇಲೆ ಡಬಲ್-ಕ್ಲಿಕ್ ಮಾಡಿ. ಮೊದಲ ಬಾರಿ <b>\"Continue Free Trial\"</b> (7-day free trial) ಒತ್ತಿ, ಅಥವಾ License Key ಹಾಕಿ <b>\"Activate License\"</b> ಒತ್ತಿ."},
  {t:"Chrome ತಾನಾಗಿಯೇ ತೆರೆಯುತ್ತದೆ — ಮುಚ್ಚಬೇಡಿ", b:"TatkalPro IRCTCಯಲ್ಲಿ ತನ್ನದೇ Chrome window ತೆರೆದು, ಭಾಷೆಯ popup ಮುಚ್ಚಿ, ನಿಮ್ಮ ಪರವಾಗಿ login ಆಗುತ್ತದೆ. Booking ನಡೆಯುವಾಗ <b>ಈ Chrome window ಮುಚ್ಚಬೇಡಿ</b>.", note:"ಎಲ್ಲಾ screenಗಳಲ್ಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ — IRCTC LOGIN ಬಟನ್ ಅನ್ನು ☰ menuನಲ್ಲಿ ಮರೆಮಾಡುವ ಸಣ್ಣ laptopಗಳಲ್ಲೂ ಕೂಡ."},
  {t:"\"1. Journey\" ಭರ್ತಿ ಮಾಡಿ", b:"ನಿಮ್ಮ IRCTC <b>Username</b> ಮತ್ತು <b>Password</b> ಹಾಕಿ, ನಂತರ From ಮತ್ತು To <b>station code</b>, Journey Date, Train Number, Class ಮತ್ತು Quota (<b>TATKAL</b> ಅಥವಾ <b>GENERAL</b>) ಭರ್ತಿ ಮಾಡಿ. ಪ್ರತಿ code ಕೆಳಗೆ ಕಾಣುವ station ಹೆಸರನ್ನು ಪರಿಶೀಲಿಸಿ.", note:"ಬೇಕಿದ್ದರೆ <b>Backup classes</b> ಮತ್ತು <b>Backup trains</b> ಸೇರಿಸಿ. ಮೊದಲ ಆಯ್ಕೆ ಲಭ್ಯವಿಲ್ಲದಿದ್ದರೆ TatkalPro ತಾನಾಗಿಯೇ ಅವುಗಳಿಗೆ ಬದಲಾಗುತ್ತದೆ."},
  {t:"\"2. Passengers\"ನಲ್ಲಿ ಪ್ರಯಾಣಿಕರನ್ನು ಸೇರಿಸಿ", b:"<b>\"Add Passenger\"</b> ಒತ್ತಿ ಪೂರ್ಣ ಹೆಸರು, ವಯಸ್ಸು, Gender, Berth ಮತ್ತು ಊಟದ ಆಯ್ಕೆ ಹಾಕಿ. 6 ಪ್ರಯಾಣಿಕರವರೆಗೆ ಸೇರಿಸಬಹುದು."},
  {t:"\"3. Payment\"ನಲ್ಲಿ ಪಾವತಿ ಆಯ್ಕೆಮಾಡಿ", b:"ಹೇಗೆ ಪಾವತಿಸುತ್ತೀರಿ ಎಂದು ಆಯ್ಕೆಮಾಡಿ: Credit/Debit Card, IRCTC E-Wallet, BHIM/UPI, PhonePe, Paytm ಅಥವಾ Net Banking.", note:"ನಿಮ್ಮ payment details ಈ computerನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತವೆ, ಯಾವುದೇ serverಗೆ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ."},
  {t:"Card / bank details (ಕೇಳಿದರೆ)", b:"Card ಆದರೆ Card Number, Expiry ಮತ್ತು CVV ಹಾಕಿ. Net Banking ಆದರೆ bank ಆಯ್ಕೆಮಾಡಿ User ID ಮತ್ತು Password ಹಾಕಿ. TatkalPro ಇವುಗಳನ್ನು ತುಂಬುತ್ತದೆ — ನೀವು payment approve ಮಾಡಿದರೆ ಸಾಕು (OTP / UPI PIN)."},
  {t:"ನಿಮ್ಮ ರೈಲನ್ನು ಪರಿಶೀಲಿಸಿ", b:"ಎಡ menuನಲ್ಲಿ <b>\"Check Train & Date\"</b> ಒತ್ತಿ. ರೈಲು ನಿಮ್ಮ ದಿನಾಂಕದಂದು ಓಡುತ್ತದೆಯೇ, ನಿಮ್ಮ stationಗಳಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸುತ್ತದೆ. ನಿಮ್ಮ ಎಲ್ಲಾ details ತಾನಾಗಿಯೇ save ಆಗುತ್ತವೆ.", note:"ತಪ್ಪು code ಹಾಕಿದಿರಾ (ಉದಾ: KYN = Kalyan ಬದಲು KY = Kareli)? TatkalPro ಎಚ್ಚರಿಸಿ ಒಂದೇ ಕ್ಲಿಕ್‌ನಲ್ಲಿ ಸರಿಪಡಿಸುತ್ತದೆ."},
  {t:"\"4. Start Booking\" ತೆರೆಯಿರಿ", b:"<b>READY</b> ಸಾಲಿನಲ್ಲಿ ಪ್ರತಿಯೊಂದಕ್ಕೂ ✓ ಇದೆಯೇ ನೋಡಿ. ನಂತರ <b>Automatic</b> ಅಥವಾ <b>Manual</b> ಆಯ್ಕೆಮಾಡಿ (ಮೇಲಿನ timing box ನೋಡಿ)."},
  {t:"Start ಮಾಡಿ — TatkalPro ಕೇಳಿದರೆ ಉತ್ತರಿಸಿ", b:"<b>Automatic:</b> <b>\"SCHEDULE\"</b> ಒತ್ತಿ — ಸರಿಯಾದ ಸಮಯಕ್ಕೆ login ಆಗಿ search ಮಾಡುತ್ತದೆ. <b>Manual:</b> <b>\"START NOW\"</b> ಒತ್ತಿ. ನಿರ್ಧಾರ ಬೇಕಾದರೆ (seat ಇಲ್ಲ, ತಪ್ಪು ರೈಲು, payment ಸಮಸ್ಯೆ) popupನಲ್ಲಿ ಆಯ್ಕೆಗಳು ಬರುತ್ತವೆ — ಒಂದನ್ನು ಆರಿಸಿ, booking ಮುಂದುವರಿಯುತ್ತದೆ. Aadhaar ಜೋಡಿತ mobileಗೆ ಬಂದ IRCTC <b>OTP</b> ಅನ್ನು Chromeನಲ್ಲಿ ಹಾಕಿ, ನಂತರ payment approve ಮಾಡಿ."},
  {t:"\"Booking History\" ನೋಡಿ", b:"ನಿಮ್ಮ <b>PNR</b> route, class ಮತ್ತು ಪ್ರಯಾಣಿಕರೊಂದಿಗೆ <b>Booking History</b>ನಲ್ಲಿ save ಆಗುತ್ತದೆ, ನಿಮ್ಮ success rate ಕೂಡ."}
 ],
 bonus: [
  {t:"Train Scout (ಐಚ್ಛಿಕ)", b:"<b>\"Train Scout\"</b> ತೆರೆದು <b>\"SCAN TRAINS\"</b> ಒತ್ತಿ — ನಿಮ್ಮ routeನ ಪ್ರತಿ ರೈಲಿನ live Tatkal availability ನೋಡಿ, ಅತ್ಯುತ್ತಮ ರೈಲನ್ನು ಆರಿಸಿ.", img:"train"},
  {t:"ಸ್ವಯಂಚಾಲಿತ updates", b:"ಹೊಸ version ಸಿದ್ಧವಾದಾಗ TatkalPro ತೆರೆಯುತ್ತಲೇ ತಿಳಿಸುತ್ತದೆ. ಹಳೆಯ version ಮೇಲೆಯೇ install ಮಾಡಿ — ನಿಮ್ಮ details ಮತ್ತು license ಹಾಗೆಯೇ ಇರುತ್ತವೆ."}
 ]
},
ml: {
 timingAc: "<b>AC Tatkal</b> (1A/2A/3A/3E/CC/EC) യാത്രയുടെ ഒരു ദിവസം മുൻപ് <b>രാവിലെ 10:00</b>-ന് തുറക്കും. <b>Automatic</b> mode <b>9:58</b>-ന് login ചെയ്ത് <b>10:00:10</b>-ന് Search അമർത്തും.",
 timingNonAc: "<b>Sleeper Tatkal</b> (SL/2S) <b>രാവിലെ 11:00</b>-ന് തുറക്കും. Automatic mode <b>10:58</b>-ന് login ചെയ്ത് <b>11:00:10</b>-ന് Search അമർത്തും.",
 timingGen: "<b>General quota</b> യാത്രയുടെ 60 ദിവസം മുൻപ് <b>രാവിലെ 8:00</b>-ന് തുറക്കും (login 7:58, Search 8:00:10). Automatic mode-ൽ മുൻപ് എപ്പോൾ വേണമെങ്കിലും <b>SCHEDULE</b> അമർത്തുക — PC ഓൺ ആക്കി വെച്ചാൽ മതി.",
 steps: [
  {t:"TatkalPro തുറക്കുക", b:"Desktop-ലെ <b>TatkalPro</b> ഐക്കണിൽ ഡബിൾ-ക്ലിക്ക് ചെയ്യുക. ആദ്യമായി <b>\"Continue Free Trial\"</b> (7-day free trial) അമർത്തുക, അല്ലെങ്കിൽ License Key നൽകി <b>\"Activate License\"</b> അമർത്തുക."},
  {t:"Chrome സ്വയം തുറക്കും — അടയ്ക്കരുത്", b:"TatkalPro IRCTC-ൽ സ്വന്തം Chrome window തുറന്ന്, ഭാഷ popup അടച്ച്, നിങ്ങൾക്കായി login ചെയ്യുന്നു. Booking നടക്കുമ്പോൾ <b>ഈ Chrome window അടയ്ക്കരുത്</b>.", note:"എല്ലാ screen-ലും പ്രവർത്തിക്കും — IRCTC LOGIN ബട്ടൺ ☰ menu-ൽ ഒളിപ്പിക്കുന്ന ചെറിയ laptop-ലും."},
  {t:"\"1. Journey\" പൂരിപ്പിക്കുക", b:"നിങ്ങളുടെ IRCTC <b>Username</b>, <b>Password</b> നൽകുക, തുടർന്ന് From, To <b>station code</b>, Journey Date, Train Number, Class, Quota (<b>TATKAL</b> അല്ലെങ്കിൽ <b>GENERAL</b>) പൂരിപ്പിക്കുക. ഓരോ code-ന്റെയും താഴെ കാണിക്കുന്ന station പേര് പരിശോധിക്കുക.", note:"വേണമെങ്കിൽ <b>Backup classes</b>, <b>Backup trains</b> ചേർക്കുക. ആദ്യ ചോയ്സ് ലഭ്യമല്ലെങ്കിൽ TatkalPro സ്വയം അവയിലേക്ക് മാറും."},
  {t:"\"2. Passengers\"-ൽ യാത്രക്കാരെ ചേർക്കുക", b:"<b>\"Add Passenger\"</b> അമർത്തി മുഴുവൻ പേര്, വയസ്സ്, Gender, Berth, ഭക്ഷണ മുൻഗണന നൽകുക. 6 യാത്രക്കാരെ വരെ ചേർക്കാം."},
  {t:"\"3. Payment\"-ൽ പേയ്മെന്റ് തിരഞ്ഞെടുക്കുക", b:"എങ്ങനെ പണം അടയ്ക്കുമെന്ന് തിരഞ്ഞെടുക്കുക: Credit/Debit Card, IRCTC E-Wallet, BHIM/UPI, PhonePe, Paytm അല്ലെങ്കിൽ Net Banking.", note:"നിങ്ങളുടെ payment details ഈ computer-ൽ മാത്രമേ ഉണ്ടാകൂ, ഒരു server-ലേക്കും അയയ്ക്കില്ല."},
  {t:"Card / bank details (ചോദിച്ചാൽ)", b:"Card ആണെങ്കിൽ Card Number, Expiry, CVV നൽകുക. Net Banking ആണെങ്കിൽ bank തിരഞ്ഞെടുത്ത് User ID, Password നൽകുക. TatkalPro ഇവ പൂരിപ്പിക്കും — നിങ്ങൾ payment approve ചെയ്താൽ മതി (OTP / UPI PIN)."},
  {t:"നിങ്ങളുടെ ട്രെയിൻ പരിശോധിക്കുക", b:"ഇടത് menu-ൽ <b>\"Check Train & Date\"</b> അമർത്തുക. ട്രെയിൻ നിങ്ങളുടെ തീയതിയിൽ ഓടുന്നുണ്ടോ, നിങ്ങളുടെ station-കളിൽ നിർത്തുന്നുണ്ടോ എന്ന് ഉറപ്പാക്കും. നിങ്ങളുടെ എല്ലാ details-ഉം സ്വയം save ആകും.", note:"തെറ്റായ code നൽകിയോ (ഉദാ: KYN = Kalyan-ന് പകരം KY = Kareli)? TatkalPro മുന്നറിയിപ്പ് നൽകി ഒറ്റ ക്ലിക്കിൽ ശരിയാക്കും."},
  {t:"\"4. Start Booking\" തുറക്കുക", b:"<b>READY</b> വരിയിലെ എല്ലാത്തിനും ✓ ഉണ്ടോ എന്ന് നോക്കുക. തുടർന്ന് <b>Automatic</b> അല്ലെങ്കിൽ <b>Manual</b> തിരഞ്ഞെടുക്കുക (മുകളിലെ timing box കാണുക)."},
  {t:"Start ചെയ്യുക — TatkalPro ചോദിച്ചാൽ മറുപടി നൽകുക", b:"<b>Automatic:</b> <b>\"SCHEDULE\"</b> അമർത്തുക — കൃത്യ സമയത്ത് login ചെയ്ത് search ചെയ്യും. <b>Manual:</b> <b>\"START NOW\"</b> അമർത്തുക. ഒരു തീരുമാനം വേണ്ടിവന്നാൽ (seat ഇല്ല, തെറ്റായ ട്രെയിൻ, payment പ്രശ്നം) popup-ൽ ഓപ്ഷനുകൾ വരും — ഒന്ന് തിരഞ്ഞെടുക്കുക, booking തുടരും. Aadhaar ബന്ധിപ്പിച്ച mobile-ൽ വന്ന IRCTC <b>OTP</b> Chrome-ൽ നൽകി, തുടർന്ന് payment approve ചെയ്യുക."},
  {t:"\"Booking History\" കാണുക", b:"നിങ്ങളുടെ <b>PNR</b> route, class, യാത്രക്കാർ എന്നിവയോടൊപ്പം <b>Booking History</b>-ൽ save ആകും, നിങ്ങളുടെ success rate-ഉം."}
 ],
 bonus: [
  {t:"Train Scout (ഓപ്ഷണൽ)", b:"<b>\"Train Scout\"</b> തുറന്ന് <b>\"SCAN TRAINS\"</b> അമർത്തുക — നിങ്ങളുടെ route-ലെ എല്ലാ ട്രെയിനുകളുടെയും live Tatkal availability കണ്ട് മികച്ച ട്രെയിൻ തിരഞ്ഞെടുക്കുക.", img:"train"},
  {t:"സ്വയം updates", b:"പുതിയ version തയ്യാറാകുമ്പോൾ TatkalPro തുറക്കുമ്പോൾ തന്നെ അറിയിക്കും. പഴയ version-ന് മുകളിൽ install ചെയ്യുക — നിങ്ങളുടെ details-ഉം license-ഉം നിലനിൽക്കും."}
 ]
},
pa: {
 timingAc: "<b>AC Tatkal</b> (1A/2A/3A/3E/CC/EC) ਯਾਤਰਾ ਤੋਂ ਇੱਕ ਦਿਨ ਪਹਿਲਾਂ <b>ਸਵੇਰੇ 10:00</b> ਵਜੇ ਖੁੱਲ੍ਹਦਾ ਹੈ। <b>Automatic</b> mode <b>9:58</b> ਤੇ login ਕਰਦਾ ਹੈ ਅਤੇ <b>10:00:10</b> ਤੇ Search ਦਬਾਉਂਦਾ ਹੈ।",
 timingNonAc: "<b>Sleeper Tatkal</b> (SL/2S) <b>ਸਵੇਰੇ 11:00</b> ਵਜੇ ਖੁੱਲ੍ਹਦਾ ਹੈ। Automatic mode <b>10:58</b> ਤੇ login ਕਰਦਾ ਹੈ ਅਤੇ <b>11:00:10</b> ਤੇ Search ਦਬਾਉਂਦਾ ਹੈ।",
 timingGen: "<b>General quota</b> ਯਾਤਰਾ ਤੋਂ 60 ਦਿਨ ਪਹਿਲਾਂ <b>ਸਵੇਰੇ 8:00</b> ਵਜੇ ਖੁੱਲ੍ਹਦਾ ਹੈ (login 7:58, Search 8:00:10)। Automatic mode ਵਿੱਚ ਪਹਿਲਾਂ ਕਦੇ ਵੀ <b>SCHEDULE</b> ਦਬਾ ਦਿਓ — ਬੱਸ PC ਚਾਲੂ ਰੱਖੋ।",
 steps: [
  {t:"TatkalPro ਖੋਲ੍ਹੋ", b:"Desktop 'ਤੇ <b>TatkalPro</b> ਆਈਕਨ 'ਤੇ ਡਬਲ-ਕਲਿੱਕ ਕਰੋ। ਪਹਿਲੀ ਵਾਰ <b>\"Continue Free Trial\"</b> (7-day free trial) ਦਬਾਓ, ਜਾਂ License Key ਪਾ ਕੇ <b>\"Activate License\"</b> ਦਬਾਓ।"},
  {t:"Chrome ਆਪਣੇ ਆਪ ਖੁੱਲ੍ਹੇਗਾ — ਬੰਦ ਨਾ ਕਰੋ", b:"TatkalPro IRCTC 'ਤੇ ਆਪਣੀ Chrome window ਖੋਲ੍ਹਦਾ ਹੈ, ਭਾਸ਼ਾ ਵਾਲਾ popup ਬੰਦ ਕਰਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਲਈ login ਕਰਦਾ ਹੈ। Booking ਦੌਰਾਨ <b>ਇਹ Chrome window ਬੰਦ ਨਾ ਕਰੋ</b>।", note:"ਹਰ screen 'ਤੇ ਕੰਮ ਕਰਦਾ ਹੈ — ਛੋਟੇ laptop 'ਤੇ ਵੀ, ਜਿੱਥੇ IRCTC LOGIN ਬਟਨ ਨੂੰ ☰ menu ਵਿੱਚ ਲੁਕਾ ਦਿੰਦਾ ਹੈ।"},
  {t:"\"1. Journey\" ਭਰੋ", b:"ਆਪਣਾ IRCTC <b>Username</b> ਅਤੇ <b>Password</b> ਪਾਓ, ਫਿਰ From ਅਤੇ To <b>station code</b>, Journey Date, Train Number, Class ਅਤੇ Quota (<b>TATKAL</b> ਜਾਂ <b>GENERAL</b>) ਭਰੋ। ਹਰ code ਹੇਠਾਂ ਦਿਸਦਾ station ਦਾ ਨਾਮ ਜਾਂਚੋ।", note:"ਚਾਹੋ ਤਾਂ <b>Backup classes</b> ਅਤੇ <b>Backup trains</b> ਪਾਓ। ਪਹਿਲੀ ਪਸੰਦ ਨਾ ਮਿਲੇ ਤਾਂ TatkalPro ਆਪਣੇ ਆਪ ਉਨ੍ਹਾਂ 'ਤੇ ਚਲਾ ਜਾਂਦਾ ਹੈ।"},
  {t:"\"2. Passengers\" ਵਿੱਚ ਯਾਤਰੀ ਜੋੜੋ", b:"<b>\"Add Passenger\"</b> ਦਬਾਓ ਅਤੇ ਪੂਰਾ ਨਾਮ, ਉਮਰ, Gender, Berth ਅਤੇ ਖਾਣੇ ਦੀ ਪਸੰਦ ਪਾਓ। 6 ਯਾਤਰੀ ਤੱਕ ਜੋੜ ਸਕਦੇ ਹੋ।"},
  {t:"\"3. Payment\" ਵਿੱਚ ਭੁਗਤਾਨ ਚੁਣੋ", b:"ਭੁਗਤਾਨ ਦਾ ਤਰੀਕਾ ਚੁਣੋ: Credit/Debit Card, IRCTC E-Wallet, BHIM/UPI, PhonePe, Paytm ਜਾਂ Net Banking।", note:"ਤੁਹਾਡੀ payment details ਸਿਰਫ਼ ਇਸੇ computer ਵਿੱਚ ਰਹਿੰਦੀ ਹੈ, ਕਿਸੇ server 'ਤੇ ਨਹੀਂ ਭੇਜੀ ਜਾਂਦੀ।"},
  {t:"Card / bank details (ਜੇ ਪੁੱਛੇ)", b:"Card ਲਈ Card Number, Expiry ਅਤੇ CVV ਪਾਓ। Net Banking ਲਈ bank ਚੁਣ ਕੇ User ID ਅਤੇ Password ਪਾਓ। TatkalPro ਇਹ ਆਪ ਭਰਦਾ ਹੈ — ਤੁਸੀਂ ਸਿਰਫ਼ payment approve ਕਰਨਾ ਹੈ (OTP / UPI PIN)।"},
  {t:"ਆਪਣੀ ਟ੍ਰੇਨ ਜਾਂਚੋ", b:"ਖੱਬੇ menu ਵਿੱਚ <b>\"Check Train & Date\"</b> ਦਬਾਓ। ਇਹ ਪੱਕਾ ਕਰਦਾ ਹੈ ਕਿ ਟ੍ਰੇਨ ਤੁਹਾਡੀ ਤਾਰੀਖ ਨੂੰ ਚੱਲਦੀ ਹੈ ਅਤੇ ਤੁਹਾਡੇ stations 'ਤੇ ਰੁਕਦੀ ਹੈ। ਤੁਹਾਡੀਆਂ ਸਾਰੀਆਂ details ਆਪਣੇ ਆਪ save ਹੁੰਦੀਆਂ ਹਨ।", note:"ਗਲਤ code ਪਾ ਦਿੱਤਾ (ਜਿਵੇਂ KYN = Kalyan ਦੀ ਥਾਂ KY = Kareli)? TatkalPro ਚੇਤਾਵਨੀ ਦਿੰਦਾ ਹੈ ਅਤੇ ਇੱਕ ਕਲਿੱਕ ਵਿੱਚ ਠੀਕ ਕਰ ਦਿੰਦਾ ਹੈ।"},
  {t:"\"4. Start Booking\" ਖੋਲ੍ਹੋ", b:"ਦੇਖੋ ਕਿ <b>READY</b> ਵਾਲੀ ਲਾਈਨ ਵਿੱਚ ਹਰ ਚੀਜ਼ 'ਤੇ ✓ ਹੈ। ਫਿਰ <b>Automatic</b> ਜਾਂ <b>Manual</b> ਚੁਣੋ (ਉੱਪਰ timing box ਦੇਖੋ)।"},
  {t:"Start ਕਰੋ — TatkalPro ਪੁੱਛੇ ਤਾਂ ਜਵਾਬ ਦਿਓ", b:"<b>Automatic:</b> <b>\"SCHEDULE\"</b> ਦਬਾਓ — ਸਹੀ ਸਮੇਂ 'ਤੇ login ਅਤੇ search ਕਰੇਗਾ। <b>Manual:</b> <b>\"START NOW\"</b> ਦਬਾਓ। ਜੇ ਕਿਸੇ ਫ਼ੈਸਲੇ ਦੀ ਲੋੜ ਹੋਵੇ (seat ਨਹੀਂ, ਗਲਤ ਟ੍ਰੇਨ, payment ਦੀ ਸਮੱਸਿਆ) ਤਾਂ popup ਵਿੱਚ ਵਿਕਲਪ ਆਉਣਗੇ — ਇੱਕ ਚੁਣੋ, booking ਚੱਲਦੀ ਰਹੇਗੀ। Aadhaar ਨਾਲ ਜੁੜੇ mobile 'ਤੇ ਆਇਆ IRCTC <b>OTP</b> Chrome ਵਿੱਚ ਪਾਓ, ਫਿਰ payment approve ਕਰੋ।"},
  {t:"\"Booking History\" ਦੇਖੋ", b:"ਤੁਹਾਡਾ <b>PNR</b> route, class ਅਤੇ ਯਾਤਰੀਆਂ ਸਮੇਤ <b>Booking History</b> ਵਿੱਚ save ਹੁੰਦਾ ਹੈ, ਨਾਲ ਤੁਹਾਡਾ success rate ਵੀ।"}
 ],
 bonus: [
  {t:"Train Scout (ਵਿਕਲਪਿਕ)", b:"<b>\"Train Scout\"</b> ਖੋਲ੍ਹੋ ਅਤੇ <b>\"SCAN TRAINS\"</b> ਦਬਾਓ — ਆਪਣੇ route ਦੀ ਹਰ ਟ੍ਰੇਨ ਦੀ live Tatkal availability ਦੇਖੋ ਅਤੇ ਸਭ ਤੋਂ ਵਧੀਆ ਟ੍ਰੇਨ ਚੁਣੋ।", img:"train"},
  {t:"ਆਪਣੇ ਆਪ updates", b:"ਨਵਾਂ version ਆਉਣ 'ਤੇ TatkalPro ਖੁੱਲ੍ਹਦੇ ਹੀ ਦੱਸਦਾ ਹੈ। ਇਸਨੂੰ ਪੁਰਾਣੇ version ਉੱਪਰ ਹੀ install ਕਰੋ — ਤੁਹਾਡੀਆਂ details ਅਤੇ license ਬਣੇ ਰਹਿੰਦੇ ਹਨ।"}
 ]
},
ur: {
 timingAc: "<b>AC Tatkal</b> (1A/2A/3A/3E/CC/EC) سفر سے ایک دن پہلے <b>صبح 10:00</b> بجے کھلتا ہے۔ <b>Automatic</b> mode <b>9:58</b> پر login کرتا ہے اور <b>10:00:10</b> پر Search دباتا ہے۔",
 timingNonAc: "<b>Sleeper Tatkal</b> (SL/2S) <b>صبح 11:00</b> بجے کھلتا ہے۔ Automatic mode <b>10:58</b> پر login کرتا ہے اور <b>11:00:10</b> پر Search دباتا ہے۔",
 timingGen: "<b>General quota</b> سفر سے 60 دن پہلے <b>صبح 8:00</b> بجے کھلتا ہے (login 7:58، Search 8:00:10)۔ Automatic mode میں پہلے کبھی بھی <b>SCHEDULE</b> دبا دیں — بس PC چالو رکھیں۔",
 steps: [
  {t:"TatkalPro کھولیں", b:"Desktop پر <b>TatkalPro</b> آئیکن پر ڈبل کلک کریں۔ پہلی بار <b>\"Continue Free Trial\"</b> (7-day free trial) دبائیں، یا اپنی License Key ڈال کر <b>\"Activate License\"</b> دبائیں۔"},
  {t:"Chrome خود کھلے گا — اسے بند نہ کریں", b:"TatkalPro IRCTC پر اپنی Chrome window کھولتا ہے، زبان والا popup بند کرتا ہے اور آپ کے لیے login کرتا ہے۔ Booking کے دوران <b>یہ Chrome window بند نہ کریں</b>۔", note:"ہر screen پر کام کرتا ہے — چھوٹے laptop پر بھی، جہاں IRCTC LOGIN بٹن کو ☰ menu میں چھپا دیتا ہے۔"},
  {t:"\"1. Journey\" بھریں", b:"اپنا IRCTC <b>Username</b> اور <b>Password</b> ڈالیں، پھر From اور To <b>station code</b>، Journey Date، Train Number، Class اور Quota (<b>TATKAL</b> یا <b>GENERAL</b>) بھریں۔ ہر code کے نیچے دکھنے والا station کا نام ضرور جانچیں۔", note:"چاہیں تو <b>Backup classes</b> اور <b>Backup trains</b> بھی ڈالیں۔ پہلی پسند دستیاب نہ ہو تو TatkalPro خود ان پر چلا جائے گا۔"},
  {t:"\"2. Passengers\" میں مسافر شامل کریں", b:"<b>\"Add Passenger\"</b> دبائیں اور پورا نام، عمر، Gender، Berth اور کھانے کی پسند ڈالیں۔ آپ 6 مسافر تک شامل کر سکتے ہیں۔"},
  {t:"\"3. Payment\" میں ادائیگی منتخب کریں", b:"ادائیگی کا طریقہ منتخب کریں: Credit/Debit Card، IRCTC E-Wallet، BHIM/UPI، PhonePe، Paytm یا Net Banking۔", note:"آپ کی payment details صرف اسی computer میں رہتی ہیں، کسی server پر نہیں بھیجی جاتیں۔"},
  {t:"Card / bank details (اگر پوچھا جائے)", b:"Card کے لیے Card Number، Expiry اور CVV ڈالیں۔ Net Banking کے لیے bank منتخب کر کے User ID اور Password ڈالیں۔ TatkalPro یہ خود بھرتا ہے — آپ کو صرف payment approve کرنی ہے (OTP / UPI PIN)۔"},
  {t:"اپنی ٹرین جانچیں", b:"بائیں menu میں <b>\"Check Train & Date\"</b> دبائیں۔ یہ یقینی بناتا ہے کہ ٹرین آپ کی تاریخ کو چلتی ہے اور آپ کے stations پر رکتی ہے۔ آپ کی ساری details خود save ہوتی ہیں۔", note:"غلط code ڈال دیا (جیسے KYN = Kalyan کی جگہ KY = Kareli)؟ TatkalPro خبردار کرتا ہے اور ایک کلک میں ٹھیک کر دیتا ہے۔"},
  {t:"\"4. Start Booking\" کھولیں", b:"دیکھیں کہ <b>READY</b> والی لائن میں ہر چیز پر ✓ ہو۔ پھر <b>Automatic</b> یا <b>Manual</b> منتخب کریں (اوپر timing box دیکھیں)۔"},
  {t:"Start کریں — TatkalPro پوچھے تو جواب دیں", b:"<b>Automatic:</b> <b>\"SCHEDULE\"</b> دبائیں — یہ صحیح وقت پر login اور search کرے گا۔ <b>Manual:</b> <b>\"START NOW\"</b> دبائیں۔ اگر کسی فیصلے کی ضرورت ہو (seat نہیں، غلط ٹرین، payment کا مسئلہ) تو popup میں اختیارات آئیں گے — ایک منتخب کریں، booking جاری رہے گی۔ Aadhaar سے جڑے mobile پر آیا IRCTC <b>OTP</b> Chrome میں ڈالیں، پھر payment approve کریں۔"},
  {t:"\"Booking History\" دیکھیں", b:"آپ کا <b>PNR</b> route، class اور مسافروں کے ساتھ <b>Booking History</b> میں save ہوتا ہے، ساتھ میں آپ کا success rate بھی۔"}
 ],
 bonus: [
  {t:"Train Scout (اختیاری)", b:"<b>\"Train Scout\"</b> کھولیں اور <b>\"SCAN TRAINS\"</b> دبائیں — اپنے route کی ہر ٹرین کی live Tatkal availability دیکھیں، پھر سب سے اچھی ٹرین منتخب کریں۔", img:"train"},
  {t:"خودکار updates", b:"نیا version آنے پر TatkalPro کھلتے ہی بتاتا ہے۔ اسے پرانے version کے اوپر ہی install کریں — آپ کی details اور license برقرار رہتے ہیں۔"}
 ]
},
or: {
 timingAc: "<b>AC Tatkal</b> (1A/2A/3A/3E/CC/EC) ଯାତ୍ରାର ଦିନେ ପୂର୍ବରୁ <b>ସକାଳ 10:00</b> ରେ ଖୋଲେ। <b>Automatic</b> mode <b>9:58</b> ରେ login କରେ ଏବଂ <b>10:00:10</b> ରେ Search ଦବାଏ।",
 timingNonAc: "<b>Sleeper Tatkal</b> (SL/2S) <b>ସକାଳ 11:00</b> ରେ ଖୋଲେ। Automatic mode <b>10:58</b> ରେ login କରେ ଏବଂ <b>11:00:10</b> ରେ Search ଦବାଏ।",
 timingGen: "<b>General quota</b> ଯାତ୍ରାର 60 ଦିନ ପୂର୍ବରୁ <b>ସକାଳ 8:00</b> ରେ ଖୋଲେ (login 7:58, Search 8:00:10)। Automatic mode ରେ ପୂର୍ବରୁ ଯେକୌଣସି ସମୟରେ <b>SCHEDULE</b> ଦବାନ୍ତୁ — କେବଳ PC ଚାଲୁ ରଖନ୍ତୁ।",
 steps: [
  {t:"TatkalPro ଖୋଲନ୍ତୁ", b:"Desktop ରେ <b>TatkalPro</b> ଆଇକନ୍ ଉପରେ ଡବଲ୍-କ୍ଲିକ୍ କରନ୍ତୁ। ପ୍ରଥମ ଥର <b>\"Continue Free Trial\"</b> (7-day free trial) ଦବାନ୍ତୁ, କିମ୍ବା License Key ଦେଇ <b>\"Activate License\"</b> ଦବାନ୍ତୁ।"},
  {t:"Chrome ନିଜେ ଖୋଲିବ — ବନ୍ଦ କରନ୍ତୁ ନାହିଁ", b:"TatkalPro IRCTC ରେ ନିଜର Chrome window ଖୋଲେ, ଭାଷା popup ବନ୍ଦ କରେ ଏବଂ ଆପଣଙ୍କ ପାଇଁ login କରେ। Booking ସମୟରେ <b>ଏହି Chrome window ବନ୍ଦ କରନ୍ତୁ ନାହିଁ</b>।", note:"ସବୁ screen ରେ କାମ କରେ — ଛୋଟ laptop ରେ ମଧ୍ୟ, ଯେଉଁଠି IRCTC LOGIN ବଟନ୍‌କୁ ☰ menu ରେ ଲୁଚାଇ ରଖେ।"},
  {t:"\"1. Journey\" ପୂରଣ କରନ୍ତୁ", b:"ଆପଣଙ୍କ IRCTC <b>Username</b> ଓ <b>Password</b> ଦିଅନ୍ତୁ, ତାପରେ From ଓ To <b>station code</b>, Journey Date, Train Number, Class ଓ Quota (<b>TATKAL</b> କିମ୍ବା <b>GENERAL</b>) ପୂରଣ କରନ୍ତୁ। ପ୍ରତ୍ୟେକ code ତଳେ ଦେଖାଯାଉଥିବା station ନାମ ଯାଞ୍ଚ କରନ୍ତୁ।", note:"ଚାହିଁଲେ <b>Backup classes</b> ଓ <b>Backup trains</b> ଦିଅନ୍ତୁ। ପ୍ରଥମ ପସନ୍ଦ ମିଳିନଥିଲେ TatkalPro ନିଜେ ସେଗୁଡ଼ିକୁ ଯିବ।"},
  {t:"\"2. Passengers\" ରେ ଯାତ୍ରୀ ଯୋଡ଼ନ୍ତୁ", b:"<b>\"Add Passenger\"</b> ଦବାଇ ପୂରା ନାମ, ବୟସ, Gender, Berth ଓ ଖାଦ୍ୟ ପସନ୍ଦ ଦିଅନ୍ତୁ। 6 ଜଣ ଯାତ୍ରୀ ପର୍ଯ୍ୟନ୍ତ ଯୋଡ଼ିହେବ।"},
  {t:"\"3. Payment\" ରେ ପେମେଣ୍ଟ ବାଛନ୍ତୁ", b:"କିପରି ପେମେଣ୍ଟ କରିବେ ବାଛନ୍ତୁ: Credit/Debit Card, IRCTC E-Wallet, BHIM/UPI, PhonePe, Paytm କିମ୍ବା Net Banking।", note:"ଆପଣଙ୍କ payment details କେବଳ ଏହି computer ରେ ରହେ, କୌଣସି server କୁ ପଠାଯାଏ ନାହିଁ।"},
  {t:"Card / bank details (ପଚାରିଲେ)", b:"Card ପାଇଁ Card Number, Expiry ଓ CVV ଦିଅନ୍ତୁ। Net Banking ପାଇଁ bank ବାଛି User ID ଓ Password ଦିଅନ୍ତୁ। TatkalPro ଏଗୁଡ଼ିକ ନିଜେ ପୂରଣ କରେ — ଆପଣ କେବଳ payment approve କରିବେ (OTP / UPI PIN)।"},
  {t:"ଆପଣଙ୍କ ଟ୍ରେନ୍ ଯାଞ୍ଚ କରନ୍ତୁ", b:"ବାମ menu ରେ <b>\"Check Train & Date\"</b> ଦବାନ୍ତୁ। ଟ୍ରେନ୍ ଆପଣଙ୍କ ତାରିଖରେ ଚାଲେ ଏବଂ ଆପଣଙ୍କ station ରେ ରହେ ବୋଲି ନିଶ୍ଚିତ କରେ। ଆପଣଙ୍କ ସମସ୍ତ details ନିଜେ save ହୁଏ।", note:"ଭୁଲ code ଦେଲେ (ଯେପରି KYN = Kalyan ବଦଳରେ KY = Kareli)? TatkalPro ସତର୍କ କରେ ଏବଂ ଗୋଟିଏ କ୍ଲିକ୍‌ରେ ଠିକ୍ କରେ।"},
  {t:"\"4. Start Booking\" ଖୋଲନ୍ତୁ", b:"<b>READY</b> ଧାଡ଼ିରେ ପ୍ରତ୍ୟେକ ଜିନିଷରେ ✓ ଅଛି କି ନାହିଁ ଦେଖନ୍ତୁ। ତାପରେ <b>Automatic</b> କିମ୍ବା <b>Manual</b> ବାଛନ୍ତୁ (ଉପର timing box ଦେଖନ୍ତୁ)।"},
  {t:"Start କରନ୍ତୁ — TatkalPro ପଚାରିଲେ ଉତ୍ତର ଦିଅନ୍ତୁ", b:"<b>Automatic:</b> <b>\"SCHEDULE\"</b> ଦବାନ୍ତୁ — ଠିକ୍ ସମୟରେ login ଓ search କରିବ। <b>Manual:</b> <b>\"START NOW\"</b> ଦବାନ୍ତୁ। କୌଣସି ନିଷ୍ପତ୍ତି ଦରକାର ହେଲେ (seat ନାହିଁ, ଭୁଲ ଟ୍ରେନ୍, payment ସମସ୍ୟା) popup ରେ ବିକଳ୍ପ ଆସିବ — ଗୋଟିଏ ବାଛନ୍ତୁ, booking ଜାରି ରହିବ। Aadhaar ଯୋଡ଼ା mobile କୁ ଆସିଥିବା IRCTC <b>OTP</b> Chrome ରେ ଦିଅନ୍ତୁ, ତାପରେ payment approve କରନ୍ତୁ।"},
  {t:"\"Booking History\" ଦେଖନ୍ତୁ", b:"ଆପଣଙ୍କ <b>PNR</b> route, class ଓ ଯାତ୍ରୀଙ୍କ ସହ <b>Booking History</b> ରେ save ହୁଏ, ସହିତ ଆପଣଙ୍କ success rate ମଧ୍ୟ।"}
 ],
 bonus: [
  {t:"Train Scout (ଇଚ୍ଛାଧୀନ)", b:"<b>\"Train Scout\"</b> ଖୋଲି <b>\"SCAN TRAINS\"</b> ଦବାନ୍ତୁ — ଆପଣଙ୍କ route ର ପ୍ରତ୍ୟେକ ଟ୍ରେନ୍‌ର live Tatkal availability ଦେଖି ସବୁଠାରୁ ଭଲ ଟ୍ରେନ୍ ବାଛନ୍ତୁ।", img:"train"},
  {t:"ସ୍ୱୟଂଚାଳିତ updates", b:"ନୂଆ version ପ୍ରସ୍ତୁତ ହେଲେ TatkalPro ଖୋଲିବା ମାତ୍ରେ ଜଣାଏ। ପୁରୁଣା version ଉପରେ install କରନ୍ତୁ — ଆପଣଙ୍କ details ଓ license ରହିବ।"}
 ]
},
as: {
 timingAc: "<b>AC Tatkal</b> (1A/2A/3A/3E/CC/EC) যাত্ৰাৰ এদিন আগতে <b>পুৱা 10:00</b> বজাত খোলে। <b>Automatic</b> mode এ <b>9:58</b> ত login কৰে আৰু <b>10:00:10</b> ত Search টিপে।",
 timingNonAc: "<b>Sleeper Tatkal</b> (SL/2S) <b>পুৱা 11:00</b> বজাত খোলে। Automatic mode এ <b>10:58</b> ত login কৰে আৰু <b>11:00:10</b> ত Search টিপে।",
 timingGen: "<b>General quota</b> যাত্ৰাৰ 60 দিন আগতে <b>পুৱা 8:00</b> বজাত খোলে (login 7:58, Search 8:00:10)। Automatic mode ত আগতে যিকোনো সময়ত <b>SCHEDULE</b> টিপক — কেৱল PC চালু ৰাখক।",
 steps: [
  {t:"TatkalPro খোলক", b:"Desktop ত <b>TatkalPro</b> চিহ্নত ডাবল-ক্লিক কৰক। প্ৰথমবাৰ <b>\"Continue Free Trial\"</b> (7-day free trial) টিপক, নাইবা License Key দি <b>\"Activate License\"</b> টিপক।"},
  {t:"Chrome নিজে খোল খাব — বন্ধ নকৰিব", b:"TatkalPro এ IRCTC ত নিজৰ Chrome window খোলে, ভাষাৰ popup বন্ধ কৰে আৰু আপোনাৰ হৈ login কৰে। Booking চলি থকাৰ সময়ত <b>এই Chrome window বন্ধ নকৰিব</b>।", note:"সকলো screen ত কাম কৰে — সৰু laptop তো, য'ত IRCTC এ LOGIN বুটামটো ☰ menu ত লুকুৱাই ৰাখে।"},
  {t:"\"1. Journey\" পূৰণ কৰক", b:"আপোনাৰ IRCTC <b>Username</b> আৰু <b>Password</b> দিয়ক, তাৰ পিছত From আৰু To <b>station code</b>, Journey Date, Train Number, Class আৰু Quota (<b>TATKAL</b> বা <b>GENERAL</b>) পূৰণ কৰক। প্ৰতিটো code ৰ তলত দেখুওৱা station ৰ নাম পৰীক্ষা কৰক।", note:"বিচাৰিলে <b>Backup classes</b> আৰু <b>Backup trains</b> দিয়ক। প্ৰথম পছন্দ নাপালে TatkalPro নিজে সেইবোৰলৈ যাব।"},
  {t:"\"2. Passengers\" ত যাত্ৰী যোগ কৰক", b:"<b>\"Add Passenger\"</b> টিপি সম্পূৰ্ণ নাম, বয়স, Gender, Berth আৰু খাদ্যৰ পছন্দ দিয়ক। 6 জনলৈকে যাত্ৰী যোগ কৰিব পাৰি।"},
  {t:"\"3. Payment\" ত পেমেণ্ট বাছক", b:"কেনেকৈ পেমেণ্ট কৰিব বাছক: Credit/Debit Card, IRCTC E-Wallet, BHIM/UPI, PhonePe, Paytm বা Net Banking।", note:"আপোনাৰ payment details কেৱল এই computer ত থাকে, কোনো server লৈ পঠিওৱা নহয়।"},
  {t:"Card / bank details (সুধিলে)", b:"Card ৰ বাবে Card Number, Expiry আৰু CVV দিয়ক। Net Banking ৰ বাবে bank বাছি User ID আৰু Password দিয়ক। TatkalPro এ এইবোৰ নিজে পূৰণ কৰে — আপুনি কেৱল payment approve কৰিব লাগে (OTP / UPI PIN)।"},
  {t:"আপোনাৰ ৰেল পৰীক্ষা কৰক", b:"বাওঁফালৰ menu ত <b>\"Check Train & Date\"</b> টিপক। ৰেলখন আপোনাৰ তাৰিখত চলে আৰু আপোনাৰ station ত ৰয় বুলি নিশ্চিত কৰে। আপোনাৰ সকলো details নিজে save হয়।", note:"ভুল code দিলে (যেনে KYN = Kalyan ৰ সলনি KY = Kareli)? TatkalPro এ সতৰ্ক কৰে আৰু এটা ক্লিকতে শুধৰাই দিয়ে।"},
  {t:"\"4. Start Booking\" খোলক", b:"<b>READY</b> শাৰীৰ প্ৰতিটো বস্তুত ✓ আছে নে নাই চাওক। তাৰ পিছত <b>Automatic</b> বা <b>Manual</b> বাছক (ওপৰৰ timing box চাওক)।"},
  {t:"Start কৰক — TatkalPro এ সুধিলে উত্তৰ দিয়ক", b:"<b>Automatic:</b> <b>\"SCHEDULE\"</b> টিপক — সঠিক সময়ত login আৰু search কৰিব। <b>Manual:</b> <b>\"START NOW\"</b> টিপক। কোনো সিদ্ধান্তৰ প্ৰয়োজন হ'লে (seat নাই, ভুল ৰেল, payment সমস্যা) popup ত বিকল্প আহিব — এটা বাছক, booking চলি থাকিব। Aadhaar সংযুক্ত mobile লৈ অহা IRCTC <b>OTP</b> Chrome ত দিয়ক, তাৰ পিছত payment approve কৰক।"},
  {t:"\"Booking History\" চাওক", b:"আপোনাৰ <b>PNR</b> route, class আৰু যাত্ৰীৰ সৈতে <b>Booking History</b> ত save হয়, লগতে আপোনাৰ success rate ও।"}
 ],
 bonus: [
  {t:"Train Scout (ঐচ্ছিক)", b:"<b>\"Train Scout\"</b> খুলি <b>\"SCAN TRAINS\"</b> টিপক — আপোনাৰ route ৰ প্ৰতিখন ৰেলৰ live Tatkal availability চাই আটাইতকৈ ভাল ৰেল বাছক।", img:"train"},
  {t:"স্বয়ংক্ৰিয় updates", b:"নতুন version সাজু হ'লে TatkalPro খোলাৰ লগে লগে জনায়। পুৰণি version ৰ ওপৰতে install কৰক — আপোনাৰ details আৰু license থাকি যায়।"}
 ]
}
},

INSTALL: {
 en: {s13:{t:"No need to open Chrome yourself", b:"TatkalPro opens its own Chrome window on IRCTC and logs in for you. You do <b>not</b> need the \"Launch Chrome (IRCTC)\" shortcut or a manual login.", note:"If the setup message says to use \"Launch Chrome (IRCTC)\" first, you can skip that."},
      s14:{t:"Open TatkalPro", b:"Double-click the <b>\"TatkalPro\"</b> icon on Desktop. Click <b>\"Continue Free Trial\"</b> or activate your license, then follow the <b>How To Use</b> guide."}},
 hi: {s13:{t:"Chrome खुद खोलने की ज़रूरत नहीं", b:"TatkalPro IRCTC पर अपनी Chrome window खोलता है और आपके लिए login करता है। <b>\"Launch Chrome (IRCTC)\"</b> shortcut या हाथ से login की ज़रूरत <b>नहीं</b> है।", note:"अगर setup message में पहले \"Launch Chrome (IRCTC)\" खोलने को कहा गया हो, तो उसे छोड़ दें।"},
      s14:{t:"TatkalPro खोलें", b:"Desktop पर <b>\"TatkalPro\"</b> icon पर double-click करें। <b>\"Continue Free Trial\"</b> दबाएं या अपना license activate करें, फिर <b>How To Use</b> गाइड देखें।"}},
 bn: {s13:{t:"নিজে Chrome খোলার দরকার নেই", b:"TatkalPro IRCTC-তে নিজের Chrome window খোলে এবং আপনার হয়ে login করে। <b>\"Launch Chrome (IRCTC)\"</b> shortcut বা হাতে login করার <b>দরকার নেই</b>।", note:"Setup বার্তায় আগে \"Launch Chrome (IRCTC)\" খুলতে বললে, সেটি বাদ দিন।"},
      s14:{t:"TatkalPro খুলুন", b:"Desktop-এ <b>\"TatkalPro\"</b> আইকনে ডাবল-ক্লিক করুন। <b>\"Continue Free Trial\"</b> চাপুন বা license activate করুন, তারপর <b>How To Use</b> গাইড দেখুন।"}},
 te: {s13:{t:"Chromeని మీరే తెరవాల్సిన అవసరం లేదు", b:"TatkalPro IRCTCలో తన Chrome window తెరిచి మీ కోసం login అవుతుంది. <b>\"Launch Chrome (IRCTC)\"</b> shortcut లేదా చేతితో login <b>అవసరం లేదు</b>.", note:"Setup సందేశంలో ముందుగా \"Launch Chrome (IRCTC)\" తెరవమని ఉంటే, దాన్ని వదిలేయండి."},
      s14:{t:"TatkalPro తెరవండి", b:"Desktopలో <b>\"TatkalPro\"</b> ఐకాన్‌పై డబుల్-క్లిక్ చేయండి. <b>\"Continue Free Trial\"</b> నొక్కండి లేదా license activate చేయండి, తర్వాత <b>How To Use</b> గైడ్ చూడండి."}},
 mr: {s13:{t:"Chrome स्वतः उघडण्याची गरज नाही", b:"TatkalPro IRCTC वर स्वतःची Chrome window उघडतो आणि तुमच्यासाठी login करतो. <b>\"Launch Chrome (IRCTC)\"</b> shortcut किंवा हाताने login करण्याची <b>गरज नाही</b>.", note:"Setup message मध्ये आधी \"Launch Chrome (IRCTC)\" उघडायला सांगितले असल्यास, ते वगळा."},
      s14:{t:"TatkalPro उघडा", b:"Desktop वरील <b>\"TatkalPro\"</b> आयकॉनवर डबल-क्लिक करा. <b>\"Continue Free Trial\"</b> दाबा किंवा license activate करा, मग <b>How To Use</b> मार्गदर्शक पहा."}},
 ta: {s13:{t:"Chrome-ஐ நீங்களே திறக்க வேண்டியதில்லை", b:"TatkalPro IRCTC-இல் தன் Chrome window-ஐத் திறந்து உங்களுக்காக login செய்கிறது. <b>\"Launch Chrome (IRCTC)\"</b> shortcut அல்லது கையால் login <b>தேவையில்லை</b>.", note:"Setup செய்தியில் முதலில் \"Launch Chrome (IRCTC)\" திறக்கச் சொன்னால், அதைத் தவிர்க்கலாம்."},
      s14:{t:"TatkalPro-ஐ திறக்கவும்", b:"Desktop-இல் <b>\"TatkalPro\"</b> ஐகானை டபுள்-கிளிக் செய்யவும். <b>\"Continue Free Trial\"</b> அழுத்தவும் அல்லது license-ஐ activate செய்யவும், பிறகு <b>How To Use</b> வழிகாட்டியைப் பார்க்கவும்."}},
 gu: {s13:{t:"Chrome જાતે ખોલવાની જરૂર નથી", b:"TatkalPro IRCTC પર પોતાની Chrome window ખોલે છે અને તમારા માટે login કરે છે. <b>\"Launch Chrome (IRCTC)\"</b> shortcut કે હાથથી login ની <b>જરૂર નથી</b>.", note:"Setup સંદેશમાં પહેલાં \"Launch Chrome (IRCTC)\" ખોલવાનું કહ્યું હોય, તો તે છોડી દો."},
      s14:{t:"TatkalPro ખોલો", b:"Desktop પર <b>\"TatkalPro\"</b> આઇકોન પર ડબલ-ક્લિક કરો. <b>\"Continue Free Trial\"</b> દબાવો અથવા license activate કરો, પછી <b>How To Use</b> માર્ગદર્શિકા જુઓ."}},
 kn: {s13:{t:"Chrome ಅನ್ನು ನೀವೇ ತೆರೆಯಬೇಕಿಲ್ಲ", b:"TatkalPro IRCTCಯಲ್ಲಿ ತನ್ನ Chrome window ತೆರೆದು ನಿಮ್ಮ ಪರವಾಗಿ login ಆಗುತ್ತದೆ. <b>\"Launch Chrome (IRCTC)\"</b> shortcut ಅಥವಾ ಕೈಯಿಂದ login <b>ಬೇಕಿಲ್ಲ</b>.", note:"Setup ಸಂದೇಶದಲ್ಲಿ ಮೊದಲು \"Launch Chrome (IRCTC)\" ತೆರೆಯಲು ಹೇಳಿದ್ದರೆ, ಅದನ್ನು ಬಿಟ್ಟುಬಿಡಿ."},
      s14:{t:"TatkalPro ತೆರೆಯಿರಿ", b:"Desktop ಮೇಲೆ <b>\"TatkalPro\"</b> ಐಕಾನ್ ಮೇಲೆ ಡಬಲ್-ಕ್ಲಿಕ್ ಮಾಡಿ. <b>\"Continue Free Trial\"</b> ಒತ್ತಿ ಅಥವಾ license activate ಮಾಡಿ, ನಂತರ <b>How To Use</b> ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ."}},
 ml: {s13:{t:"Chrome നിങ്ങൾ തന്നെ തുറക്കേണ്ടതില്ല", b:"TatkalPro IRCTC-ൽ സ്വന്തം Chrome window തുറന്ന് നിങ്ങൾക്കായി login ചെയ്യുന്നു. <b>\"Launch Chrome (IRCTC)\"</b> shortcut-ഓ കൈകൊണ്ടുള്ള login-ഓ <b>ആവശ്യമില്ല</b>.", note:"Setup സന്ദേശത്തിൽ ആദ്യം \"Launch Chrome (IRCTC)\" തുറക്കാൻ പറഞ്ഞാൽ, അത് ഒഴിവാക്കാം."},
      s14:{t:"TatkalPro തുറക്കുക", b:"Desktop-ലെ <b>\"TatkalPro\"</b> ഐക്കണിൽ ഡബിൾ-ക്ലിക്ക് ചെയ്യുക. <b>\"Continue Free Trial\"</b> അമർത്തുക അല്ലെങ്കിൽ license activate ചെയ്യുക, തുടർന്ന് <b>How To Use</b> ഗൈഡ് കാണുക."}},
 pa: {s13:{t:"Chrome ਆਪ ਖੋਲ੍ਹਣ ਦੀ ਲੋੜ ਨਹੀਂ", b:"TatkalPro IRCTC 'ਤੇ ਆਪਣੀ Chrome window ਖੋਲ੍ਹਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਲਈ login ਕਰਦਾ ਹੈ। <b>\"Launch Chrome (IRCTC)\"</b> shortcut ਜਾਂ ਹੱਥ ਨਾਲ login ਦੀ <b>ਲੋੜ ਨਹੀਂ</b>।", note:"ਜੇ setup ਸੁਨੇਹੇ ਵਿੱਚ ਪਹਿਲਾਂ \"Launch Chrome (IRCTC)\" ਖੋਲ੍ਹਣ ਲਈ ਕਿਹਾ ਹੋਵੇ, ਤਾਂ ਉਸਨੂੰ ਛੱਡ ਦਿਓ।"},
      s14:{t:"TatkalPro ਖੋਲ੍ਹੋ", b:"Desktop 'ਤੇ <b>\"TatkalPro\"</b> ਆਈਕਨ 'ਤੇ ਡਬਲ-ਕਲਿੱਕ ਕਰੋ। <b>\"Continue Free Trial\"</b> ਦਬਾਓ ਜਾਂ license activate ਕਰੋ, ਫਿਰ <b>How To Use</b> ਗਾਈਡ ਦੇਖੋ।"}},
 ur: {s13:{t:"Chrome خود کھولنے کی ضرورت نہیں", b:"TatkalPro IRCTC پر اپنی Chrome window کھولتا ہے اور آپ کے لیے login کرتا ہے۔ <b>\"Launch Chrome (IRCTC)\"</b> shortcut یا ہاتھ سے login کی <b>ضرورت نہیں</b>۔", note:"اگر setup پیغام میں پہلے \"Launch Chrome (IRCTC)\" کھولنے کو کہا گیا ہو تو اسے چھوڑ دیں۔"},
      s14:{t:"TatkalPro کھولیں", b:"Desktop پر <b>\"TatkalPro\"</b> آئیکن پر ڈبل کلک کریں۔ <b>\"Continue Free Trial\"</b> دبائیں یا اپنا license activate کریں، پھر <b>How To Use</b> گائیڈ دیکھیں۔"}},
 or: {s13:{t:"Chrome ନିଜେ ଖୋଲିବା ଦରକାର ନାହିଁ", b:"TatkalPro IRCTC ରେ ନିଜର Chrome window ଖୋଲେ ଏବଂ ଆପଣଙ୍କ ପାଇଁ login କରେ। <b>\"Launch Chrome (IRCTC)\"</b> shortcut କିମ୍ବା ହାତରେ login ର <b>ଦରକାର ନାହିଁ</b>।", note:"Setup ବାର୍ତ୍ତାରେ ପ୍ରଥମେ \"Launch Chrome (IRCTC)\" ଖୋଲିବାକୁ କହିଥିଲେ, ତାହା ଛାଡ଼ିଦିଅନ୍ତୁ।"},
      s14:{t:"TatkalPro ଖୋଲନ୍ତୁ", b:"Desktop ରେ <b>\"TatkalPro\"</b> ଆଇକନ୍ ଉପରେ ଡବଲ୍-କ୍ଲିକ୍ କରନ୍ତୁ। <b>\"Continue Free Trial\"</b> ଦବାନ୍ତୁ କିମ୍ବା license activate କରନ୍ତୁ, ତାପରେ <b>How To Use</b> ଗାଇଡ୍ ଦେଖନ୍ତୁ।"}},
 as: {s13:{t:"Chrome নিজে খোলাৰ প্ৰয়োজন নাই", b:"TatkalPro এ IRCTC ত নিজৰ Chrome window খোলে আৰু আপোনাৰ হৈ login কৰে। <b>\"Launch Chrome (IRCTC)\"</b> shortcut বা হাতেৰে login ৰ <b>প্ৰয়োজন নাই</b>।", note:"Setup বাৰ্তাত প্ৰথমে \"Launch Chrome (IRCTC)\" খুলিবলৈ কৈছে যদি, সেইটো বাদ দিয়ক।"},
      s14:{t:"TatkalPro খোলক", b:"Desktop ত <b>\"TatkalPro\"</b> চিহ্নত ডাবল-ক্লিক কৰক। <b>\"Continue Free Trial\"</b> টিপক বা license activate কৰক, তাৰ পিছত <b>How To Use</b> গাইড চাওক।"}}
}
};
