---
title: Screen Time डेटा CSV फ़ाइल में एक्सपोर्ट कैसे करें?
description: Apple के स्क्रीन टाइम में CSV एक्सपोर्ट नहीं है। Mac पर sqlite3 से knowledgeC.db पढ़कर CSV बनाएँ; iPhone पर स्क्रीनशॉट से आँकड़े लिखने होंगे।
question: Screen Time डेटा को CSV फ़ाइल में कैसे एक्सपोर्ट करें?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Apple के स्क्रीन टाइम से नहीं; उसमें CSV या किसी और तरह का एक्सपोर्ट नहीं है।** Mac पर Terminal को पूर्ण डिस्क ऐक्सेस देकर पहले से मौजूद `sqlite3` टूल से सिस्टम डेटाबेस `knowledgeC.db` पर क्वेरी चलाकर ख़ुद CSV बना सकते हैं। इसमें सिर्फ़ लगभग पिछले चार हफ़्ते होंगे और आँकड़े Apple की रिपोर्ट से बिल्कुल न मिलें। Mac न हो, तो स्क्रीनशॉट देखकर आँकड़े स्प्रेडशीट में टाइप करना ही रास्ता है।

## Mac पर knowledgeC.db से CSV बनाएँ

1. **Apple मेनू > सिस्टम सेटिंग > गोपनीयता और सुरक्षा > पूर्ण डिस्क ऐक्सेस** खोलें और **Terminal** के लिए चालू करें (सूची में न हो तो **+** बटन से जोड़ें)। फिर Terminal बंद करके दोबारा खोलें।
2. काम करने के लिए फ़ोल्डर बनाएँ: `mkdir -p ~/Desktop/screentime-copy`
3. डेटाबेस और साथ की फ़ाइलें कॉपी करें, ताकि मूल फ़ाइल को न छुएँ: `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. देखें कि कॉपी खुली है: `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` से `ZOBJECT` और `ZSOURCE` सहित टेबलों की सूची आनी चाहिए।
5. नीचे दी क्वेरी CSV आउटपुट के साथ चलाएँ और Desktop पर फ़ाइल में भेजें।
6. `screen-time.csv` को Numbers या Excel में खोलें।
7. Terminal को अब पूर्ण डिस्क ऐक्सेस की ज़रूरत न हो, तो वापस बंद कर दें।

क्वेरी हर दिन और हर ऐप का इस्तेमाल जोड़ती है। इस डेटाबेस के टाइमस्टैम्प Mac absolute time में हैं, यानी 1 जनवरी 2001 से बीते सेकंड। 978307200 जोड़ने पर वे सामान्य Unix time बन जाते हैं:

```
sqlite3 -header -csv ~/Desktop/screentime-copy/knowledgeC.db "
SELECT
  date(o.ZSTARTDATE + 978307200, 'unixepoch', 'localtime') AS day,
  o.ZVALUESTRING AS app,
  ROUND(SUM(o.ZENDDATE - o.ZSTARTDATE) / 60.0, 1) AS minutes,
  s.ZDEVICEID AS device
FROM ZOBJECT o
LEFT JOIN ZSOURCE s ON o.ZSOURCE = s.Z_PK
WHERE o.ZSTREAMNAME = '/app/usage'
GROUP BY day, app, device
ORDER BY day, minutes DESC;
" > ~/Desktop/screen-time.csv
```

`app` बंडल आइडेंटिफ़ायर है, जैसे `com.apple.Safari`। दूसरे डिवाइस का डेटा मौजूद होने पर `device` उनकी पंक्तियाँ अलग करता है। वेबसाइट का समय अलग स्ट्रीम `/app/webUsage` में है, जिसे इसी तरह क्वेरी कर सकते हैं।

## नतीजे ध्यान से समझें

- **अवधि छोटी है।** डेटाबेस लगभग रिपोर्ट के साथ ही साफ़ होता है, इसलिए लगभग चार हफ़्ते मिलेंगे। लंबी हिस्ट्री चाहिए, तो नियमित रूप से दोहराएँ और हर CSV रखें।
- **स्क्रीन टाइम से आँकड़े अलग हो सकते हैं।** macOS 13 से Apple बहुत-सा इस्तेमाल Biome (`~/Library/Biome`) नाम के नए स्टोर में भी रिकॉर्ड करता है, जिसके फ़ॉर्मैट का विवरण प्रकाशित नहीं है। आपके macOS संस्करण के हिसाब से `knowledgeC.db` में कुछ इस्तेमाल नहीं होगा। एक साथ हुए या बहुत छोटे सेशन भी Apple की रिपोर्ट से अलग तरह गिने जाते हैं।
- **यह काम करना बंद कर सकता है।** Apple इन टेबलों का विवरण नहीं देता और अपडेट में नाम बदल सकता है या उन्हें ख़ाली कर सकता है। क्वेरी कुछ न लौटाए, तो `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` से देखें कि आपका संस्करण कौन-से स्ट्रीम रखता है।
- **“Operation not permitted”** का मतलब है कि Terminal को अभी पूर्ण डिस्क ऐक्सेस नहीं मिला या अनुमति देने के बाद Terminal दोबारा शुरू नहीं किया।

फ़ाइल के बारे में और जानकारी [knowledgeC.db और Screen Time](/knowledgec-db-screen-time/) में है।

## Mac के बिना: स्क्रीनशॉट और अपना रिकॉर्ड

iPhone पर क्वेरी करने के लिए फ़ाइल नहीं मिलती। इसके बजाय:

- **सेटिंग > स्क्रीन टाइम > दैनिक औसत** खोलें (iOS 26 और पहले: **सभी ऐप और वेबसाइट ऐक्टिविटी देखें**)। हर **सप्ताह** या **दिन** व्यू और **सबसे ज़्यादा इस्तेमाल किए गए ऐप्स** की सूची का स्क्रीनशॉट लें।
- तारीख़, ऐप और मिनट के कॉलम वाली स्प्रेडशीट बनाएँ और आँकड़े टाइप करें। Live Text से स्क्रीनशॉट के आँकड़े सीधे कॉपी कर सकते हैं।
- Numbers (**File > Export To > CSV**) या Google Sheets से फ़ाइल CSV में सहेजें।

रोज़ के हर ऐप के डेटा के लिए यह मेहनत वाला काम है, लेकिन साप्ताहिक कुल समय के लिए व्यावहारिक है। **सभी डिवाइस पर शेयर करें** चालू करके iPhone का इस्तेमाल Mac तक ला सकते हैं और फिर ऊपर वाला तरीक़ा अपना सकते हैं। [iPhone से एक्सपोर्ट करना](/export-screen-time-data-iphone/) देखें।

## Screen Time History कहाँ काम आता है

[Screen Time History](/) एक Mac ऐप है जो पूर्ण डिस्क ऐक्सेस से वही स्क्रीन टाइम डेटा पढ़ता है, इसलिए Terminal या SQL की ज़रूरत नहीं पड़ती। यह इंस्टॉल करने के दिन से हर दिन रखता है, सभी डिवाइस पर शेयर करें चालू हो तो iPhone भी शामिल है, और पूरी हिस्ट्री का रोज़ का ऐप के हिसाब से समय एक्सपोर्ट करता है। इंस्टॉल करने से पहले Apple ने जो दिन हटा दिए, उन्हें यह एक्सपोर्ट नहीं कर सकता।
