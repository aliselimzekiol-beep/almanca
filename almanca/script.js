// Level-based Vocabulary Data
const vocabulary = {
    // A1 - Beginner Level
    a1: [
        { german: "Hallo", turkish: "Merhaba", pronunciation: "[ˈhalo]" },
        { german: "Guten Morgen", turkish: "Günaydın", pronunciation: "[ˈɡuːtn̩ ˈmɔʁɡn̩]" },
        { german: "Guten Tag", turkish: "İyi günler", pronunciation: "[ˈɡuːtn̩ taːk]" },
        { german: "Guten Abend", turkish: "İyi akşamlar", pronunciation: "[ˈɡuːtn̩ ˈaːbm̩t]" },
        { german: "Auf Wiedersehen", turkish: "Hoşçakal", pronunciation: "[aʊ̯f ˈviːdɐzeːən]" },
        { german: "Tschüss", turkish: "Hoşçakal", pronunciation: "[tʃʏs]" },
        { german: "Bitte", turkish: "Lütfen / Rica ederim", pronunciation: "[ˈbɪtə]" },
        { german: "Danke", turkish: "Teşekkürler", pronunciation: "[ˈdaŋkə]" },
        { german: "Ja", turkish: "Evet", pronunciation: "[jaː]" },
        { german: "Nein", turkish: "Hayır", pronunciation: "[naɪn]" },
        { german: "Ich", turkish: "Ben", pronunciation: "[ɪç]" },
        { german: "Du", turkish: "Sen", pronunciation: "[duː]" },
        { german: "Er", turkish: "O (erkek)", pronunciation: "[eːɐ̯]" },
        { german: "Sie", turkish: "O (kadın) / Siz", pronunciation: "[ziː]" },
        { german: "Wir", turkish: "Biz", pronunciation: "[viːɐ̯]" },
        { german: "Wasser", turkish: "Su", pronunciation: "[ˈva sɐ]" },
        { german: "Brot", turkish: "Ekmek", pronunciation: "[bʁoːt]" },
        { german: "Milch", turkish: "Süt", pronunciation: "[mɪlç]" },
        { german: "Kaffee", turkish: "Kahve", pronunciation: "[kaˈfeː]" },
        { german: "Freund", turkish: "Arkadaş (erkek)", pronunciation: "[fʁɔʏnt]" },
        { german: "Freundin", turkish: "Arkadaş (kadın)", pronunciation: "[fʁɔʏndɪn]" },
        { german: "Mutter", turkish: "Anne", pronunciation: "[ˈmʊtɐ]" },
        { german: "Vater", turkish: "Baba", pronunciation: "[ˈfaːtɐ]" },
        { german: "Bruder", turkish: "Kardeş (erkek)", pronunciation: "[ˈbʁuːdɐ]" },
        { german: "Schwester", turkish: "Kardeş (kadın)", pronunciation: "[ˈʃvɛstɐ]" },
        { german: "Kind", turkish: "Çocuk", pronunciation: "[kɪnt]" },
        { german: "Haus", turkish: "Ev", pronunciation: "[haʊs]" },
        { german: "Wohnung", turkish: "Daire", pronunciation: "[ˈvoːnʊŋ]" },
        { german: "Tür", turkish: "Kapı", pronunciation: "[tyːɐ̯]" },
        { german: "Fenster", turkish: "Pencere", pronunciation: "[ˈfɛnstɐ]" },
        { german: "Stuhl", turkish: "Sandalye", pronunciation: "[ʃtuːl]" },
        { german: "Tisch", turkish: "Masa", pronunciation: "[tɪʃ]" },
        { german: "Bett", turkish: "Yatak", pronunciation: "[bɛt]" },
        { german: "Buch", turkish: "Kitap", pronunciation: "[buːx]" },
        { german: "Blatt", turkish: "Kâğıt", pronunciation: "[blat]" },
        { german: "Stift", turkish: "Kalem", pronunciation: "[ʃtɪft]" },
        { german: "Auto", turkish: "Araba", pronunciation: "[ˈaʊ̯to]" },
        { german: "Zug", turkish: "Tren", pronunciation: "[tsuːk]" },
        { german: "Flugzeug", turkish: "Uçak", pronunciation: "[ˈfluːkt͡sɔʏk]" },
        { german: "Straße", turkish: "Cadde/Sokak", pronunciation: "[ˈʃtʁaːsə]" },
        { german: "Stadt", turkish: "Şehir", pronunciation: "[ʃtat]" },
        { german: "Land", turkish: "Ülke", pronunciation: "[lant]" }
    ],
    // A2 - Elementary Level
    a2: [
        { german: "Arbeiten", turkish: "Çalışmak", pronunciation: "[aʁˈbaɪtn̩]" },
        { german: "Wohnen", turkish: "Oturmak", pronunciation: "[ˈvoːnən]" },
        { german: "Kaufen", turkish: "Satın almak", pronunciation: "[ˈkaʊ̯fn̩]" },
        { german: "Kochen", turkish: "Pişirmek", pronunciation: "[ˈkɔxn̩]" },
        { german: "Reisen", turkish: "Seyahat etmek", pronunciation: "[ˈʁaɪzn̩]" },
        { german: "Schlafen", turkish: "Uyumak", pronunciation: "[ˈʃlaːfn̩]" },
        { german: "Essen", turkish: "Yemek yemek", pronunciation: "[ˈɛsn̩]" },
        { german: "Trinken", turkish: "İçmek", pronunciation: "[ˈtʁɪŋkn̩]" },
        { german: "Sprechen", turkish: "Konuşmak", pronunciation: "[ˈʃpʁɛçn̩]" },
        { german: "Verstehen", turkish: "Anlamak", pronunciation: "[fɛɐ̯ˈʃteːən]" },
        { german: "Lernen", turkish: "Öğrenmek", pronunciation: "[ˈlɛʁnən]" },
        { german: "Lehren", turkish: "Öğretmek", pronunciation: "[ˈleːʁən]" },
        { german: "Heute", turkish: "Bugün", pronunciation: "[ˈhɔʏtə]" },
        { german: "Morgen", turkish: "Yarın", pronunciation: "[ˈmɔʁɡn̩]" },
        { german: "Gestern", turkish: "Dün", pronunciation: "[ˈɡɛstɐn]" },
        { german: "Jetzt", turkish: "Şimdi", pronunciation: "[jɛtst]" },
        { german: "Später", turkish: "Sonra", pronunciation: "[ˈʃpɛːtɐ]" },
        { german: "Früh", turkish: "Erken", pronunciation: "[fʁyː]" },
        { german: "Schön", turkish: "Güzel", pronunciation: "[ʃøːn]" },
        { german: "Groß", turkish: "Büyük", pronunciation: "[ɡʁoːs]" },
        { german: "Klein", turkish: "Küçük", pronunciation: "[klaɪn]" },
        { german: "Neu", turkish: "Yeni", pronunciation: "[nɔʏ]" },
        { german: "Alt", turkish: "Eski", pronunciation: "[alt]" },
        { german: "Gut", turkish: "İyi", pronunciation: "[ɡuːt]" },
        { german: "Schlecht", turkish: "Kötü", pronunciation: "[ʃlɛçt]" },
        { german: "Schnell", turkish: "Hızlı", pronunciation: "[ʃnɛl]" },
        { german: "Langsam", turkish: "Yavaş", pronunciation: "[ˈlaŋzaːm]" },
        { german: "Teuer", turkish: "Pahalı", pronunciation: "[ˈtɔʏɐ̯]" },
        { german: "Billig", turkish: "Ucuz", pronunciation: "[ˈbɪlɪç]" },
        { german: "Interessant", turkish: "İlginç", pronunciation: "[ɪntəʁɛˈsant]" },
        { german: "Wichtig", turkish: "Önemli", pronunciation: "[ˈvɪçtɪç]" },
        { german: "Schwierig", turkish: "Zor", pronunciation: "[ˈʃviːʁɪç]" },
        { german: "Leicht", turkish: "Kolay", pronunciation: "[laɪçt]" },
        { german: "Müde", turkish: "Yorgun", pronunciation: "[ˈmyːdə]" },
        { german: "Hunger", turkish: "Açlık", pronunciation: "[ˈhʊŋɐ]" },
        { german: "Durst", turkish: "Susuzluk", pronunciation: "[dʊʁst]" },
        { german: "Krank", turkish: "Hasta", pronunciation: "[kʁaŋk]" },
        { german: "Gesund", turkish: "Sağlıklı", pronunciation: "[ɡəˈzʊnt]" },
        { german: "Aufregend", turkish: "Heyecan verici", pronunciation: "[ˈaʊ̯fʁeːɡn̩t]" },
        { german: "Langweilig", turkish: "Sıkıcı", pronunciation: "[ˈlaŋvaɪlɪç]" }
    ],
    // B1 - Intermediate Level
    b1: [
        { german: "Erlauben", turkish: "İzin vermek", pronunciation: "[ɛɐ̯ˈlaʊ̯bn̩]" },
        { german: "Verschwinden", turkish: "Kaybolmak", pronunciation: "[fɛɐ̯ˈʃvɪndn̩]" },
        { german: "Erinnern", turkish: "Hatırlamak", pronunciation: "[ɛɐ̯ˈɪnɐn]" },
        { german: "Erwarten", turkish: "Beklemek", pronunciation: "[ɛɐ̯ˈvaʁtn̩]" },
        { german: "Erklären", turkish: "Açıklamak", pronunciation: "[ɛɐ̯ˈklɛːʁən]" },
        { german: "Entscheiden", turkish: "Karar vermek", pronunciation: "[ɛntˈʃaɪdn̩]" },
        { german: "Erreichen", turkish: "Ulaşmak", pronunciation: "[ɛɐ̯ˈraɪçn̩]" },
        { german: "Erfolgen", turkish: "Başarmak", pronunciation: "[ɛɐ̯ˈfɔlɡn̩]" },
        { german: "Verbessern", turkish: "Geliştirmek", pronunciation: "[vɛɐ̯ˈbɛsɐn]" },
        { german: "Vorbereiten", turkish: "Hazırlamak", pronunciation: "[ˈfoːɐ̯bəˌʁaɪtn̩]" },
        { german: "Allerdings", turkish: "Bununla birlikte", pronunciation: "[alˈdɪŋs]" },
        { german: "Möglicherweiseʁɪ", turkish: "Muhtemelen", pronunciation: "[ˈmøːklɪçɐvaɪzə]" },
        { german: "Trotzdem", turkish: "Buna rağmen", pronunciation: "[ˈtʁɔtsdeːm]" },
        { german: "Zwar", turkish: "Aslında", pronunciation: "[tsvaːɐ̯]" },
        { german: "Jedoch", turkish: "Ancak", pronunciation: "[jeːˈxɔx]" },
        { german: "Darüber hinaus", turkish: "Bunun ötesinde", pronunciation: "[daˈʁyːbɐ haɪˈnaʊs]" },
        { german: "Zunehmend", turkish: "Gittikçe", pronunciation: "[ˈtsuːneːmənt]" },
        { german: "Allmählich", turkish: "Yavaş yavaş", pronunciation: "[alˈmɛːlɪç]" },
        { german: "Grundsätzlich", turkish: "Temel olarak", pronunciation: "[ˈɡʁʏntzɛtslɪç]" },
        { german: "Hauptsächlich", turkish: "Esas olarak", pronunciation: "[ˈhaʊptʃɛçlɪç]" },
        { german: "Eigentlich", turkish: "Aslında", pronunciation: "[aɪ̯ɡn̩tlɪç]" },
        { german: "Wahrscheinlich", turkish: "Muhtemelen", pronunciation: "[vaːˈʃaɪnlɪç]" },
        { german: "Möchte", turkish: "İsterdim", pronunciation: "[ˈmœçtə]" },
        { german: "Würde", turkish: "Olurdu", pronunciation: "[ˈvʏʁdə]" },
        { german: "Könnte", turkish: "Yapabilirdi", pronunciation: "[ˈkœntə]" },
        { german: "Sollte", turkish: "Olmalıydı", pronunciation: "[ˈzɔltə]" },
        { german: "Wäre", turkish: "Olurdu", pronunciation: "[ˈvɛːʁə]" },
        { german: "Hätte", turkish: "Olurdu (varsayımsal)", pronunciation: "[ˈhɛtə]" },
        { german: "Benötigen", turkish: "İhtiyaç duymak", pronunciation: "[bəˈnøːtɪɡn̩]" },
        { german: "Anbieten", turkish: "Sunmak", pronunciation: "[ˈanbiːtn̩]" },
        { german: "Erlauben", turkish: "İzin vermek", pronunciation: "[ɛɐ̯ˈlaʊ̯bn̩]" },
        { german: "Vorstellen", turkish: "Tanıştırmak", pronunciation: "[ˈfoːɐ̯ʃtɛlən]" },
        { german: "Ausdrücken", turkish: "İfade etmek", pronunciation: "[ˈaʊ̯sdʁʏkn̩]" },
        { german: "Beschreiben", turkish: "Tanımlamak", pronunciation: "[bəˈʃʁaɪbn̩]" },
        { german: "Vergleichen", turkish: "Karşılaştırmak", pronunciation: "[fɛɐ̯ˈɡlaɪçn̩]" },
        { german: "Empfehlen", turkish: "Tavsiye etmek", pronunciation: "[ɛmpˈfeːlən]" },
        { german: "Überzeugen", turkish: "İkna etmek", pronunciation: "[yːbɐˈtsɔʏɡn̩]" },
        { german: "Diskutieren", turkish: "Tartışmak", pronunciation: "[dɪskuˈtiːʁən]" },
        { german: "Argumentieren", turkish: "Argüman yürütmek", pronunciation: "[aʁɡumɛnˈtiːʁən]" }
    ],
    // B2 - Upper Intermediate Level
    b2: [
        { german: "Vorausgesetzt", turkish: "Ön koşul olarak", pronunciation: "[foɾaʊ̯ɡəˈzɛtst]" },
        { german: "Infolgedessen", turkish: "Sonuç olarak", pronunciation: "[ˈɪnfɔlɡədɛsn̩]" },
        { german: "Dementsprechend", turkish: "Buna uygun", pronunciation: "[deːmɛntʃpʁɛçn̩t]" },
        { german: "Zugleich", turkish: "Aynı zamanda", pronunciation: "[tsuˈɡlaɪç]" },
        { german: "Im Übrigen", turkish: "Ayrıca", pronunciation: "[ɪm yːbʁɪɡn̩]" },
        { german: "Vornehmlich", turkish: "Özellikle", pronunciation: "[ˈfɔʁneːmlɪç]" },
        { german: "Überhaupt", turkish: "Genel olarak", pronunciation: "[yːbɐˈhaupt]" },
        { german: "Gewöhnlich", turkish: "Genellikle", pronunciation: "[ɡəˈvøːnlɪç]" },
        { german: "Offensichtlich", turkish: "Açıkça", pronunciation: "[ˈɔfn̩tlɪç]" },
        { german: "Wahrscheinlicherweise", turkish: "Muhtemelen", pronunciation: "[vaːˈʃaɪnlɪçɐvaɪzə]" },
        { german: "Beinahe", turkish: "Neredeyse", pronunciation: "[baɪˈnaːə]" },
        { german: "Zweifellos", turkish: "Şüphesiz", pronunciation: "[ˈtsvaɪfəlɔs]" },
        { german: "Unglücklicherweise", turkish: "Maalesef", pronunciation: "[ˈʊnɡlʏklɪçɐvaɪzə]" },
        { german: "Glücklicherweise", turkish: "Neyse ki", pronunciation: "[ˈɡlʏklɪçɐvaɪzə]" },
        { german: "Erstaunlicherweise", turkish: "Şaşırtıcı bir şekilde", pronunciation: "[ɛɐ̯ˈʃtaʊ̯nlɪçɐvaɪzə]" },
        { german: "Abgesehen davon", turkish: "Bundan bağımsız", pronunciation: "[ˈapɡəzeːən daˈfɔn]" },
        { german: "Umso mehr", turkish: "O kadar çok", pronunciation: "[ˈʊmzoː meːɐ̯]" },
        { german: "Je nachdem", turkish: "Bağlı olarak", pronunciation: "[jeː naˈdɛm]" },
        { german: "Angesichts", turkish: "Göz önünde bulundurarak", pronunciation: "[ˈanɡəzɪçts]" },
        { german: "Hinsichtlich", turkish: "ile ilgili", pronunciation: "[ˈhɪnzɪçtlɪç]" },
        { german: "Bezüglich", turkish: "ile ilgili", pronunciation: "[bəˈtsyːklɪç]" },
        { german: "Gemäß", turkish: "Uyarınca", pronunciation: "[ɡəˈmɛːs]" },
        { german: "Zufolge", turkish: "Göre", pronunciation: "[ˈtsuːfɔlɡə]" },
        { german: "Aufgrund", turkish: "Nedeniyle", pronunciation: "[ˈaʊ̯fɡʁʊnt]" },
        { german: "Wegen", turkish: "Yüzünden", pronunciation: "[ˈveːɡn̩]" },
        { german: "Trotz", turkish: "Rağmen", pronunciation: "[tʁɔts]" },
        { german: "Während", turkish: "Sırasında", pronunciation: "[ˈvɛːʁənt]" },
        { german: "Seit", turkish: "Beridir", pronunciation: "[zaɪt]" },
        { german: "Bis", turkish: "Kadar", pronunciation: "[bɪs]" },
        { german: "Falls", turkish: "Eğer", pronunciation: "[fals]" },
        { german: "Sofern", turkish: "Şayet", pronunciation: "[zoˈfɛʁn]" },
        { german: "Voraus", turkish: "Önceden", pronunciation: "[foˈɾaʊs]" },
        { german: "Nachher", turkish: "Sonra", pronunciation: "[ˈnaːxheːɐ̯]" },
        { german: "Bisher", turkish: "Şimdiye kadar", pronunciation: "[bɪˈheːɐ̯]" },
        { german: "Künftig", turkish: "Gelecekte", pronunciation: "[ˈkʏnftɪç]" },
        { german: " Gegenwärtig", turkish: "Şu anda", pronunciation: "[ˈɡeːɡn̩vɛʁtɪç]" },
        { german: "Vorher", turkish: "Önce", pronunciation: "[ˈfoːɐ̯heːɐ̯]" },
        { german: "Mittlerweile", turkish: "Bu arada", pronunciation: "[ˈmɪtlɐvaɪlə]" }
    ],
    // C1 - Advanced Level
    c1: [
        { german: "Wiewohl", turkish: "Her ne kadar", pronunciation: "[viˈvoːl]" },
        { german: "Obwohl", turkish: "Rağmen", pronunciation: "[ɔpˈvoːl]" },
        { german: "Obschon", turkish: "Her ne kadar", pronunciation: "[ɔpˈʃoːn]" },
        { german: "Oder", turkish: "Ya da", pronunciation: "[ˈoːdɐ]" },
        { german: "Weder...noch", turkish: "Ne...ne de", pronunciation: "[ˈveːdɐ nɔx]" },
        { german: "Sowohl...als auch", turkish: "Hem...hem de", pronunciation: "[ˈzoːvoːl als aʊ̯x]" },
        { german: "Entweder...oder", turkish: "Ya...ya da", pronunciation: "[ˈɛntveːdɐ ˈoːdɐ]" },
        { german: "Denn", turkish: "Çünkü", pronunciation: "[dɛn]" },
        { german: "Weil", turkish: "Çünkü", pronunciation: "[vaɪl]" },
        { german: "Damit", turkish: "Böylece", pronunciation: "[daˈmɪt]" },
        { german: "Um...zu", turkish: "-mek için", pronunciation: "[ʊm tsu]" },
        { german: "Statt...zu", turkish: "Yerine", pronunciation: "[ʃtat tsu]" },
        { german: "Ohne...zu", turkish: "-meden", pronunciation: "[ˈoːnə tsu]" },
        { german: "Als", turkish: "Diğer", pronunciation: "[als]" },
        { german: "Wie", turkish: "Nasıl", pronunciation: "[viː]" },
        { german: "Wenn", turkish: "Eğer", pronunciation: "[vɛn]" },
        { german: "Indem", turkish: "Böyle yaparak", pronunciation: "[ɪnˈdeːm]" },
        { german: "Dadurch", turkish: "Bunun sayesinde", pronunciation: "[daˈdʊɾx]" },
        { german: "Daher", turkish: "Bu yüzden", pronunciation: "[daˈheːɐ̯]" },
        { german: "Dort", turkish: "Orada", pronunciation: "[dɔʁt]" },
        { german: "Hier", turkish: "Burada", pronunciation: "[hiːɐ̯]" },
        { german: "Überall", turkish: "Her yerde", pronunciation: "[yːbɐˈʔal]" },
        { german: "Irgendwo", turkish: "Bir yerde", pronunciation: "[ˈɪʁɡn̩tvo]" },
        { german: "Nirgends", turkish: "Hiçbir yerde", pronunciation: "[ˈnɪʁɡn̩ts]" },
        { german: "Überallhin", turkish: "Her yere", pronunciation: "[yːbɐˈʔal.hɪn]" },
        { german: "Wohin", turkish: "Nereye", pronunciation: "[voˈhɪn]" },
        { german: "Woher", turkish: "Nerden", pronunciation: "[voˈheːɐ̯]" },
        { german: "Wann", turkish: "Ne zaman", pronunciation: "[van]" },
        { german: "Immer", turkish: "Her zaman", pronunciation: "[ˈɪmɐ]" },
        { german: "Nie", turkish: "Hiçbir zaman", pronunciation: "[niː]" },
        { german: "Manchmal", turkish: "Bazen", pronunciation: "[ˈmançmaːl]" },
        { german: "Selten", turkish: "Nadiren", pronunciation: "[ˈzɛltn̩]" },
        { german: "Oft", turkish: "Sıklıkla", pronunciation: "[ɔft]" },
        { german: "Kaum", turkish: "Neredeyse", pronunciation: "[kaʊm]" },
        { german: "Beinahe", turkish: "Neredeyse", pronunciation: "[baɪˈnaːə]" },
        { german: "Wahrscheinlich", turkish: "Muhtemelen", pronunciation: "[vaːˈʃaɪnlɪç]" },
        { german: "Möglicherweise", turkish: "Olasılıkla", pronunciation: "[ˈmøːklɪçɐvaɪzə]" },
        { german: "Voraussichtlich", turkish: "Muhtemelen", pronunciation: "[foɾaʊ̯ˈzɛçtlɪç]" }
    ],
    // C2 - Proficient Level
    c2: [
        { german: "Würde", turkish: "Olurdu (şart)", pronunciation: "[ˈvʏʁdə]" },
        { german: "Hätte", turkish: "Olurdu (varsayımsal)", pronunciation: "[ˈhɛtə]" },
        { german: "Wäre", turkish: "Olurdu (varsayımsal)", pronunciation: "[ˈvɛːʁə]" },
        { german: "Passe", turkish: "Uygun", pronunciation: "[ˈpasə]" },
        { german: "Beschaffenheit", turkish: "Nitelik", pronunciation: "[bəˈʃafn̩haɪt]" },
        { german: "Beschaffen", turkish: "Sağlamak", pronunciation: "[bəˈʃafn̩]" },
        { german: "Zunichtemachen", turkish: "Boşa çıkarmak", pronunciation: "[tsuˈnɪçtəmaxn̩]" },
        { german: "Aufrechterhalten", turkish: "Sürdürmek", pronunciation: "[ˈaʊ̯fʁɛçtɐhaltn̩]" },
        { german: "Durchsetzen", turkish: "Uygulamak", pronunciation: "[ˈdʊɾçzɛtsn̩]" },
        { german: "Vorwegnehmen", turkish: "Önceden ele almak", pronunciation: "[ˈfoːɾvɛkneːmən]" },
        { german: "Reklamieren", turkish: "Şikâyet etmek", pronunciation: "[ʁeklaˈmiːʁən]" },
        { german: "Konsumieren", turkish: "Tüketmek", pronunciation: "[kɔnzuˈmiːʁən]" },
        { german: "Profitieren", turkish: "Yararlanmak", pronunciation: "[pʁofiˈtiːʁən]" },
        { german: "Investieren", turkish: "Yatırım yapmak", pronunciation: "[ɪnvɛsˈtiːʁən]" },
        { german: "Innovieren", turkish: "Yenilik yapmak", pronunciation: "[ɪnoˈviːʁən]" },
        { german: "Adaptieren", turkish: "Uyarlamak", pronunciation: "[adapˈtiːʁən]" },
        { german: "Implementieren", turkish: "Uygulamak", pronunciation: "[ɪmplɛmɛnˈtiːʁən]" },
        { german: "Analysieren", turkish: "Analiz etmek", pronunciation: "[analyˈziːʁən]" },
        { german: "Synthetisieren", turkish: "Sentezlemek", pronunciation: "[zɪntheːtiˈziːʁən]" },
        { german: "Differenzieren", turkish: "Farklılaştırmak", pronunciation: "[dɪfɛʁɛnˈtsiːʁən]" },
        { german: "Klassifizieren", turkish: "Sınıflandırmak", pronunciation: "[klasifiˈtsiːʁən]" },
        { german: "Quantifizieren", turkish: "Miktarını belirlemek", pronunciation: "[kvantifiˈtsiːʁən]" },
        { german: "Maximieren", turkish: "Maksimuma çıkarmak", pronunciation: "[maksiˈmiːʁən]" },
        { german: "Minimieren", turkish: "Minimale indirmek", pronunciation: "[miniˈmiːʁən]" },
        { german: "Optimieren", turkish: "İyileştirmek", pronunciation: "[ɔptiˈmiːʁən]" },
        { german: "Restrukturieren", turkish: "Yeniden yapılandırmak", pronunciation: "[ʁestʁuktuˈriːʁən]" },
        { german: "Reorganisieren", turkish: "Yeniden organize etmek", pronunciation: "[ʁeɔʁɡaniˈziːʁən]" },
        { german: "Priorisieren", turkish: "Önceliklendirmek", pronunciation: "[pʁioʁiˈziːʁən]" },
        { german: "Fokussieren", turkish: "Odaklanmak", pronunciation: "[fokuˈsiːʁən]" },
        { german: "Manifestieren", turkish: "Göstermek", pronunciation: "[manifɛsˈtiːʁən]" },
        { german: "Artikulieren", turkish: "Dile getirmek", pronunciation: "[aʁtikuˈliːʁən]" },
        { german: "Konzeptualisieren", turkish: "Kavramsallaştırmak", pronunciation: "[kɔntsɛptualiˈziːʁən]" },
        { german: "Operationalisieren", turkish: "Operasyonelleştirmek", pronunciation: "[ɔpɛʁatsionaliˈziːʁən]" },
        { german: "Verifizieren", turkish: "Doğrulamak", pronunciation: "[vɛʁifiˈtsiːʁən]" },
        { german: "Legitimieren", turkish: "Meşrulaştırmak", pronunciation: "[leɡitiˈmiːʁən]" },
        { german: "Qualifizieren", turkish: "Niteliklendirmek", pronunciation: "[kvalifiˈtsiːʁən]" },
        { german: "Mobilisieren", turkish: "Seferber etmek", pronunciation: "[mobiliˈziːʁən]" },
        { german: "Radikalisieren", turkish: "Radikalleştirmek", pronunciation: "[ʁadikaliˈziːʁən]" },
        { german: "Trivialisieren", turkish: "Basitleştirmek", pronunciation: "[tʁivi̯aliˈziːʁən]" }
    ]
};

// Unknown words (to be learned)
let unknownWords = [];
let knownWords = new Set();

// Phrases Data
const phrases = [
    { german: "Wie geht es dir?", turkish: "Nasılsın?" },
    { german: "Mir geht es gut.", turkish: "İyiyim." },
    { german: "Was machst du?", turkish: "Ne yapıyorsun?" },
    { german: "Ich lerne Deutsch.", turkish: "Almanca öğreniyorum." },
    { german: "Ich verstehe nicht.", turkish: "Anlamıyorum." },
    { german: "Können Sie das wiederholen?", turkish: "Tekrar eder misiniz?" },
    { german: "Wo ist die Toilette?", turkish: "Tuvalet nerede?" },
    { german: "Ich habe Hunger.", turkish: "Açım." },
    { german: "Ich habe Durst.", turkish: "Susadım." },
    { german: "Entschuldigung", turkish: "Affedersiniz" },
    { german: "Willkommen", turkish: "Hoş geldiniz" },
    { german: "Guten Appetit", turkish: "Afiyet olsun" }
];

// Grammar Data
const grammarTopics = [
    {
        title: "Artikel (Artıkeller)",
        content: "Almanca'da 3 tane artikeller vardır: <strong>der</strong> (eril), <strong>die</strong> (dişil), <strong>das</strong> (nötr). <br><br>Örnekler:<br>• der Mann (adam)<br>• die Frau (kadın)<br>• das Kind (çocuk)"
    },
    {
        title: "Fiil Çekimleri (Konjugation)",
        content: "Almanca'da fiiller zamana göre değişir.<br><br>现在时 (Präsens) örnek - spielen (oynamak):<br>• ich spiele (ben oynuyorum)<br>• du spielst (sen oynuyorsun)<br>• er/sie/es spielt (o oynuyor)<br>• wir spielen (biz oynuyoruz)<br>• ihr spielt (siz oynuyorsunuz)<br>• sie spielen (onlar oynuyor)"
    },
    {
        title: "Nominativ (Yalın Hal)",
        content: "Cümlenin öznesi nominativ haldedir.<br><br>Örnek: <strong>Der Mann</strong> liest ein Buch.<br>(Adam kitap okuyor.)<br><br>Bu cümlede 'der Mann' öznedir ve nominativ haldedir."
    },
    {
        title: "Akkusativ (İlgi Halı)",
        content: "Nesne belirli bir article aldığında veya fiil akkusatif gerektirdiğinde kullanılır.<br><br>Article değişimleri:<br>• der → den<br>• das → das<br>• die → die<br><br>Örnek: Ich sehe <strong>den</strong> Mann. (Adamı görüyorum.)"
    },
    {
        title: "Dativ (Veriliş Halı)",
        content: "Bazı fiiller ve preposition'lar dativ gerektirir.<br><br>Article değişimleri:<br>• der → dem<br>• das → dem<br>• die → der<br><br>Örnek: Ich helfe <strong>dem</strong> Mann. (Adama yardım ediyorum.)"
    },
    {
        title: "Zamirler (Pronomen)",
        content: "Şahıs zamirleri:<br><br>• ich (ben)<br>• du (sen)<br>• er/sie/es (o)<br>• wir (biz)<br>• ihr (siz)<br>• sie/Sie (onlar/siz - resmi)"
    }
];

// Game Variables
let currentLevel = 'a1';
let currentCardIndex = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let currentQuizIndex = 0;
let quizAnswered = false;
let gameMode = 'flashcards'; // 'flashcards', 'quiz', 'unknown'

// Level info
const levelInfo = {
    a1: { name: 'A1 - Başlangıç', color: '#28A745', words: vocabulary.a1.length },
    a2: { name: 'A2 - Temel', color: '#17A2B8', words: vocabulary.a2.length },
    b1: { name: 'B1 - Orta', color: '#FFC107', words: vocabulary.b1.length },
    b2: { name: 'B2 - Üst Orta', color: '#FD7E14', words: vocabulary.b2.length },
    c1: { name: 'C1 - İleri', color: '#DC3545', words: vocabulary.c1.length },
    c2: { name: 'C2 - Uzman', color: '#6F42C1', words: vocabulary.c2.length }
};

// DOM Elements
const flashcard = document.getElementById('flashcard');
const germanWord = document.getElementById('german-word');
const turkishWord = document.getElementById('turkish-word');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const flipBtn = document.getElementById('flip-btn');
const currentCardEl = document.getElementById('current-card');
const totalCardsEl = document.getElementById('total-cards');
const progressFill = document.getElementById('progress-fill');
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');
const quizWord = document.getElementById('quiz-word');
const quizOptions = document.querySelectorAll('.quiz-option');
const quizResult = document.getElementById('quiz-result');
const nextQuestionBtn = document.getElementById('next-question-btn');
const correctCount = document.getElementById('correct-count');
const wrongCount = document.getElementById('wrong-count');
const phrasesGrid = document.getElementById('phrases-grid');
const grammarCards = document.getElementById('grammar-cards');

// Initialize
function init() {
    loadGameSection();
    setupNavigation();
    setupFlashcardControls();
    setupQuiz();
    loadPhrases();
    loadGrammar();
    setupLevelSelector();
    setupGameModeSelector();
}

// Load game section with level selector
function loadGameSection() {
    const gameContainer = document.querySelector('.flashcard-container');
    
    // Add level selector
    const levelSelectorHTML = `
        <div class="level-selector">
            <label>Seviye Seçin:</label>
            <div class="level-buttons">
                ${Object.keys(levelInfo).map(level => `
                    <button class="level-btn ${level === currentLevel ? 'active' : ''}" 
                            data-level="${level}" 
                            style="--level-color: ${levelInfo[level].color}">
                        ${levelInfo[level].name} (${levelInfo[level].words})
                    </button>
                `).join('')}
            </div>
        </div>
        <div class="game-mode-selector">
            <button class="mode-btn active" data-mode="flashcards">📚 Kartlar</button>
            <button class="mode-btn" data-mode="quiz">🎯 Quiz</button>
            <button class="mode-btn" data-mode="unknown">❓ Bilinmeyenler (${unknownWords.length})</button>
        </div>
    `;
    
    // Check if elements exist
    if (gameContainer) {
        const existingSelector = gameContainer.querySelector('.level-selector');
        if (!existingSelector) {
            gameContainer.insertAdjacentHTML('afterbegin', levelSelectorHTML);
            setupLevelButtons();
            setupGameModeButtons();
        }
    }
    
    totalCardsEl.textContent = vocabulary[currentLevel].length;
    updateFlashcard();
}

function setupLevelButtons() {
    const levelBtns = document.querySelectorAll('.level-btn');
    levelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentLevel = btn.dataset.level;
            currentCardIndex = 0;
            
            levelBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            totalCardsEl.textContent = vocabulary[currentLevel].length;
            updateFlashcard();
        });
    });
}

function setupGameModeButtons() {
    const modeBtns = document.querySelectorAll('.mode-btn');
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            gameMode = btn.dataset.mode;
            
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Show/hide sections based on mode
            if (gameMode === 'flashcards') {
                document.getElementById('flashcards').classList.add('active');
                document.getElementById('quiz').classList.remove('active');
            } else if (gameMode === 'quiz') {
                document.getElementById('flashcards').classList.remove('active');
                document.getElementById('quiz').classList.add('active');
                loadQuizQuestion();
            } else if (gameMode === 'unknown') {
                if (unknownWords.length === 0) {
                    alert('Henüz bilinmeyen kelime yok! Quiz modunda yanlış cevapladığınız kelimeler buraya eklenecek.');
                    return;
                }
                document.getElementById('flashcards').classList.add('active');
                document.getElementById('quiz').classList.remove('active');
            }
        });
    });
}

function setupLevelSelector() {
    loadGameSection();
}

function setupGameModeSelector() {
    setupGameModeButtons();
}

// Navigation
function setupNavigation() {
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetSection = btn.dataset.section;
            
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetSection) {
                    section.classList.add('active');
                }
            });
        });
    });
}

// Flashcard Functions
function updateFlashcard() {
    let currentVocab;
    if (gameMode === 'unknown' && unknownWords.length > 0) {
        currentVocab = unknownWords;
    } else {
        currentVocab = vocabulary[currentLevel];
    }
    
    const card = currentVocab[currentCardIndex];
    germanWord.textContent = card.german;
    turkishWord.textContent = card.turkish;
    currentCardEl.textContent = currentCardIndex + 1;
    
    const progress = ((currentCardIndex + 1) / currentVocab.length) * 100;
    progressFill.style.width = `${progress}%`;
    
    flashcard.classList.remove('flipped');
}

function setupFlashcardControls() {
    flipBtn.addEventListener('click', () => {
        flashcard.classList.toggle('flipped');
    });
    
    flashcard.addEventListener('click', () => {
        flashcard.classList.toggle('flipped');
    });
    
    prevBtn.addEventListener('click', () => {
        let currentVocab;
        if (gameMode === 'unknown' && unknownWords.length > 0) {
            currentVocab = unknownWords;
        } else {
            currentVocab = vocabulary[currentLevel];
        }
        
        if (currentCardIndex > 0) {
            currentCardIndex--;
            updateFlashcard();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        let currentVocab;
        if (gameMode === 'unknown' && unknownWords.length > 0) {
            currentVocab = unknownWords;
        } else {
            currentVocab = vocabulary[currentLevel];
        }
        
        if (currentCardIndex < currentVocab.length - 1) {
            currentCardIndex++;
        } else {
            currentCardIndex = 0;
        }
        updateFlashcard();
    });
}

// Quiz Functions
function setupQuiz() {
    quizOptions.forEach(option => {
        option.addEventListener('click', () => {
            if (quizAnswered) return;
            
            quizAnswered = true;
            const selectedAnswer = option.dataset.answer;
            
            let currentVocab;
            if (gameMode === 'unknown' && unknownWords.length > 0) {
                currentVocab = unknownWords;
            } else {
                currentVocab = vocabulary[currentLevel];
            }
            
            const correctAnswer = currentVocab[currentQuizIndex].turkish;
            
            if (selectedAnswer === correctAnswer) {
                option.classList.add('correct');
                quizResult.innerHTML = '<p class="correct">✓ Doğru!</p>';
                correctAnswers++;
                correctCount.textContent = correctAnswers;
                
                // Remove from unknown words if answered correctly
                if (gameMode === 'unknown') {
                    unknownWords = unknownWords.filter(w => w.turkish !== correctAnswer);
                    updateUnknownCount();
                }
            } else {
                option.classList.add('wrong');
                quizResult.innerHTML = `<p class="wrong">✗ Yanlış! Doğru cevap: ${correctAnswer}</p>`;
                wrongAnswers++;
                wrongCount.textContent = wrongAnswers;
                
                // Add to unknown words if answered wrong
                const wrongWord = currentVocab[currentQuizIndex];
                if (!unknownWords.find(w => w.german === wrongWord.german)) {
                    unknownWords.push(wrongWord);
                    updateUnknownCount();
                }
                
                quizOptions.forEach(opt => {
                    if (opt.dataset.answer === correctAnswer) {
                        opt.classList.add('correct');
                    }
                });
            }
            
            nextQuestionBtn.style.display = 'block';
        });
    });
    
    nextQuestionBtn.addEventListener('click', () => {
        loadQuizQuestion();
    });
    
    loadQuizQuestion();
}

function updateUnknownCount() {
    const unknownBtn = document.querySelector('[data-mode="unknown"]');
    if (unknownBtn) {
        unknownBtn.textContent = `❓ Bilinmeyenler (${unknownWords.length})`;
    }
}

function loadQuizQuestion() {
    let currentVocab;
    if (gameMode === 'unknown' && unknownWords.length > 0) {
        currentVocab = unknownWords;
    } else {
        currentVocab = vocabulary[currentLevel];
    }
    
    if (currentVocab.length === 0) {
        quizWord.textContent = "Seçili seviyede kelime yok!";
        quizOptions.forEach(opt => {
            opt.style.display = 'none';
        });
        return;
    }
    
    currentQuizIndex = Math.floor(Math.random() * currentVocab.length);
    const card = currentVocab[currentQuizIndex];
    
    quizWord.textContent = card.german;
    
    quizOptions.forEach(opt => {
        opt.style.display = 'block';
        opt.classList.remove('correct', 'wrong');
    });
    
    quizResult.innerHTML = '';
    nextQuestionBtn.style.display = 'none';
    quizAnswered = false;
    
    // Generate random wrong answers from same level
    const answers = [card.turkish];
    const allWords = [...vocabulary[currentLevel]];
    
    while (answers.length < 4 && allWords.length > 1) {
        const randomIndex = Math.floor(Math.random() * allWords.length);
        const randomWord = allWords[randomIndex];
        if (!answers.includes(randomWord.turkish)) {
            answers.push(randomWord.turkish);
        }
    }
    
    // Shuffle answers
    const shuffledAnswers = answers.sort(() => Math.random() - 0.5);
    
    quizOptions.forEach((option, index) => {
        if (shuffledAnswers[index]) {
            option.dataset.answer = shuffledAnswers[index];
            option.textContent = shuffledAnswers[index];
            option.style.display = 'block';
        }
    });
}

// Phrases Functions
function loadPhrases() {
    phrasesGrid.innerHTML = '';
    phrases.forEach(phrase => {
        const card = document.createElement('div');
        card.className = 'phrase-card';
        card.innerHTML = `
            <p class="phrase-german">${phrase.german}</p>
            <p class="phrase-turkish">${phrase.turkish}</p>
        `;
        phrasesGrid.appendChild(card);
    });
}

// Grammar Functions
function loadGrammar() {
    grammarCards.innerHTML = '';
    grammarTopics.forEach(topic => {
        const card = document.createElement('div');
        card.className = 'grammar-card';
        card.innerHTML = `
            <h3 class="grammar-title">${topic.title}</h3>
            <p class="grammar-content">${topic.content}</p>
        `;
        grammarCards.appendChild(card);
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
