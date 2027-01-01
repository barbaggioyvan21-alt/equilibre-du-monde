// Real-world "Past / Present / Future" country intelligence dossiers (5 languages: FR, EN, ES, IT, AR)
// The FUTURE section dynamically adapts in real time to worldBalance and player episode flags.

export const COUNTRY_DOSSIERS = {
  'ep01-marseille': {
    id: 'ep01-marseille',
    past: {
      fr: "Ancien poumon industriel et portuaire de la Méditerranée, Marseille a subi la désindustrialisation des années 1970-1990 : fermetures d'usines, chômage massif dans les quartiers nord et fracture durable entre le littoral rénové et les cités populaires.",
      en: 'Once the industrial and maritime engine of the Mediterranean, Marseille was hit hard by 1970s–1990s deindustrialization: factory closures, structural unemployment in northern districts, and a deep divide between the renovated waterfront and working-class neighborhoods.',
      es: 'Antiguo motor industrial y portuario del Mediterráneo, Marsella sufrió la desindustrialización de los años 70-90: cierre de fábricas, paro estructural en los barrios norte y brecha duradera entre el puerto renovado y las zonas obreras.',
      it: 'Ex cuore industriale e portuale del Mediterraneo, Marsiglia ha subito la deindustrializzazione degli anni 70-90: fabbriche chiuse, disoccupazione nei quartieri nord e frattura tra il porto rinnovato e i rioni popolari.',
      ar: 'كانت مرسيليا القلب الصناعي والملاحي للمتوسط، لكنها تضررت بشدة من تراجع الصناعة بين السبعينيات والتسعينيات: إغلاق المصانع، وبطالة مزمنة في الأحياء الشمالية، وفجوة عميقة بين الميناء المجدد والأحياء الشعبية.'
    },
    present: {
      fr: "Inflation des loyers et de l'énergie, services publics sous tension, saturation hospitalière et lutte féroce pour le contrôle des flux portuaires entre brigades financières et réseaux clandestins.",
      en: 'Rising rent and energy bills, strained public services, overcrowded hospitals, and a fierce battle over harbor trade between financial investigators and underground networks.',
      es: 'Subida de alquileres y energía, servicios públicos al límite, saturación hospitalaria y pugna por los flujos portuarios entre investigadores financieros y redes clandestinas.',
      it: 'Rincaro di affitti ed energia, servizi pubblici sotto pressione, ospedali saturi e scontro sui traffici portuali tra inquirenti finanziari e reti clandestine.',
      ar: 'ارتفاع الإيجارات وفواتير الطاقة، وضغط شديد على الخدمات العامة والمستشفيات، وصراع شرس على تدفقات الميناء بين المحققين الماليين والشبكات السرية.'
    },
    future: {
      good: {
        fr: "Grâce aux dossiers transmis à la justice et au refus de la corruption, les contrôles portuaires se renforcent. Des fonds publics reviennent vers les hôpitaux, les écoles et la réhabilitation des quartiers.",
        en: 'Thanks to clean court filings and resistance to bribery, harbor oversight tightens. Public funds begin returning to hospitals, schools, and neighborhood renewal.',
        es: 'Gracias a las denuncias judiciales y al rechazo del soborno, el control portuario se refuerza y los fondos públicos regresan a hospitales y barrios.',
        it: 'Grazie alle inchieste pulite e al rifiuto della corruzione, i controlli portuali si rafforzano e i fondi pubblici tornano a ospedali e quartieri.',
        ar: 'بفضل الملفات القضائية النزيهة ورفض الرشوة، تتشدد الرقابة على الميناء وتعود الأموال العامة إلى المستشفيات والمدارس وإعادة تأهيل الأحياء.'
      },
      balanced: {
        fr: "La ville reste sur le fil : les brigades honnêtes marquent des points, mais les réseaux portuaires s'adaptent et déplacent déjà leurs circuits vers Naples.",
        en: 'The city remains on a knife edge: honest officers score wins, yet harbor syndicates adapt and shift their corridors toward Naples.',
        es: 'La ciudad sigue en la cuerda floja: los agentes honestos avanzan, pero las redes portuarias se adaptan y desvían sus rutas hacia Nápoles.',
        it: 'La città resta sul filo: gli investigatori onesti segnano punti, ma le reti portuali si adattano spostando i traffici verso Napoli.',
        ar: 'تبقى المدينة على حافة الهاوية: يحقق الشرفاء تقدماً، لكن شبكات الميناء تتكيف وتنقل مساراتها بالفعل نحو نابولي.'
      },
      evil: {
        fr: "L'argent occulte rachète les commerces et achète le silence des tribunaux locaux. Le port devient une plaque tournante verrouillée reliant Marseille aux clans napolitains.",
        en: 'Shadow capital buys out local businesses and silences local courts. The harbor turns into a locked hub linking Marseille to Neapolitan clans.',
        es: 'El dinero oculto compra comercios y silencia tribunales locales. El puerto se convierte en un nodo blindado hacia los clanes napolitanos.',
        it: 'Il denaro occulto compra attività locali e zittisce i tribunali. Il porto diventa un hub blindato collegato ai clan napoletani.',
        ar: 'تستحوذ الأموال المشبوهة على المتاجر وتشتري صمت المحاكم المحلية، فيتحول الميناء إلى محور مغلق يربط مرسيليا بعائلات نابولي.'
      }
    }
  },
  'ep02-naples': {
    id: 'ep02-naples',
    past: {
      fr: "Carrefour maritime millénaire, le sud de l'Italie a souffert d'un sous-investissement chronique après-guerre, laissant des clans locaux s'implanter dans la construction, les déchets et le commerce portuaire.",
      en: 'A millennia-old maritime crossroads, southern Italy suffered chronic postwar underinvestment, letting local clans embed themselves in construction, waste management, and port logistics.',
      es: 'Cruce marítimo milenario, el sur de Italia sufrió décadas de falta de inversión, permitiendo a los clanes arraigarse en la construcción, los residuos y el puerto.',
      it: 'Crocevia marittimo millenario, il Sud Italia ha sofferto decenni di sotto-investimenti, lasciando ai clan spazi in edilizia, rifiuti e logistica portuale.',
      ar: 'كمفترق بحري عريق، عانى جنوب إيطاليا من نقص مزمن في الاستثمار بعد الحرب، مما سمح للعائلات المافيوية بالتغلغل في البناء والنفايات واللوجستيات البحرية.'
    },
    present: {
      fr: "Des millions de conteneurs transitent par la baie de Naples : entre magistrats antimafia menacés, précarité des jeunes diplômés et sociétés écrans européennes, chaque signature pèse des millions.",
      en: 'Millions of containers pass through the Bay of Naples: between threatened anti-mafia prosecutors, youth precarity, and European shell companies, every signature moves millions.',
      es: 'Millones de contenedores cruzan la bahía de Nápoles: entre fiscales antimafia amenazados, precariedad juvenil y empresas pantalla, cada firma mueve millones.',
      it: 'Milioni di container transitano nel golfo di Napoli: tra magistrati antimafia minacciati, precarietà giovanile e società di comodo, ogni firma vale milioni.',
      ar: 'تعبر ملايين الحاويات خليج نابولي: بين قضاة مكافحة المافيا المهددين، وهشاشة فرص الشباب، والشركات الوهمية الأوروبية، يساوي كل توقيع ملايين اليوروهات.'
    },
    future: {
      good: {
        fr: "La coopération judiciaire franco-italienne gèle les sociétés écrans et brise le monopole des docks. La jeunesse napolitaine retrouve une économie maritime transparente.",
        en: 'Franco-Italian judicial cooperation freezes shell companies and breaks the dock monopoly. Naples’s youth regains a transparent maritime economy.',
        es: 'La cooperación judicial franco-italiana congela las sociedades pantalla y rompe el monopolio portuario, abriendo una economía limpia.',
        it: 'La cooperazione giudiziaria italo-francese congela le società schermo e spezza il monopolio dei moli, rilanciando un’economia pulita.',
        ar: 'يجمّد التعاون القضائي الفرنسي الإيطالي الشركات الوهمية ويكسر احتكار الأرصفة، لتستعيد نابولي اقتصاداً بحرياً شفافاً.'
      },
      balanced: {
        fr: "Un traité tacite fige le port : quelques saisies spectaculaires rassurent l'Europe, tandis que les vrais flux financiers glissent déjà vers l'Asie.",
        en: 'A fragile stalemate holds the harbor: headline seizures reassure Europe while real financial flows quietly migrate toward Asia.',
        es: 'Un empate frágil congela el puerto: incautaciones visibles calman a Europa mientras el capital real se traslada a Asia.',
        it: 'Uno stallo fragile congela il porto: sequestri mediatici rassicurano l’Europa mentre i veri flussi migrano verso l’Asia.',
        ar: 'يسود توازن هش في الميناء: مصادرات إعلامية تطمئن أوروبا بينما تنتقل التدفقات المالية الحقيقية بهدوء نحو آسيا.'
      },
      evil: {
        fr: "Le pacte entre Don Salvatore et les stratèges financiers transforme la baie de Naples en porte d'entrée officielle du blanchiment euro-méditerranéen.",
        en: 'The alliance between Don Salvatore and shadow financiers turns the Bay of Naples into the premier gateway for Euro-Mediterranean laundering.',
        es: 'El pacto entre Don Salvatore y los estrategas financieros convierte la bahía de Nápoles en la gran puerta del blanqueo mediterráneo.',
        it: 'Il patto tra Don Salvatore e gli strateghi finanziari trasforma il golfo di Napoli nella porta del riciclaggio euro-mediterraneo.',
        ar: 'يحوّل التحالف بين دون سالفاتوري واستراتيجيي المال خليج نابولي إلى البوابة الرئيسية لغسل الأموال في المتوسط.'
      }
    }
  },
  'ep03-tokyo': {
    id: 'ep03-tokyo',
    past: {
      fr: "Miracle économique suivi de trente ans de stagnation depuis l'éclatement de la bulle des années 1990 : le Japon a bâti une société ultra-sûre mais fragilisée par la dette publique et le vieillissement.",
      en: 'An economic miracle followed by three decades of stagnation since the 1990s bubble burst: Japan built an ultra-safe society now strained by public debt and rapid aging.',
      es: 'Milagro económico seguido de tres décadas de estancamiento desde los 90: Japón es ultrasiguro pero presionado por la deuda y el envejecimiento.',
      it: 'Miracolo economico seguito da trent’anni di stagnazione dagli anni 90: il Giappone è sicurissimo ma pressato da debito e invecchiamento.',
      ar: 'معجزة اقتصادية تلتها ثلاثة عقود من الركود منذ التسعينيات: مجتمع آمن للغاية لكنه مثقل بالدين العام والشيخوخة السكانية.'
    },
    present: {
      fr: "Faiblesse du yen, hausse du coût de la vie et essor de la cyberfinance transfrontalière où des hackers discrets déplacent des fortunes en quelques millisecondes.",
      en: 'A weak yen, rising living costs, and cross-border cyber-finance where quiet hackers move fortunes in milliseconds.',
      es: 'Yen débil, alza del coste de vida y ciberfinanzas transfronterizas donde hackers discretos mueven fortunas en milisegundos.',
      it: 'Yen debole, caro vita e cyberfinanza transfrontaliera dove hacker discreti spostano fortune in millisecondi.',
      ar: 'ضعف الين وارتفاع تكاليف المعيشة وصعود التمويل السيبراني العابر للحدود حيث ينقل المخترقون ثروات في أجزاء من الثانية.'
    },
    future: {
      good: {
        fr: "Les protocoles d'audit internationaux démasquent les serveurs offshore et protègent l'épargne citoyenne.",
        en: 'International audit protocols unmask offshore servers and shield citizen savings.',
        es: 'Los protocolos de auditoría internacional desenmascaran servidores offshore y protegen el ahorro ciudadano.',
        it: 'I protocolli di audit internazionali smascherano i server offshore e proteggono i risparmi.',
        ar: 'تكشف بروتوكولات التدقيق الدولية الخوادم السرية وتحمي مدخرات المواطنين.'
      },
      balanced: {
        fr: "La guerre invisible entre régulateurs et réseaux chiffrés s'intensifie dans les tours de Shinjuku.",
        en: 'The invisible war between regulators and encrypted syndicates intensifies across Shinjuku towers.',
        es: 'La guerra invisible entre reguladores y redes cifradas se intensifica en las torres de Shinjuku.',
        it: 'La guerra invisibile tra regolatori e reti cifrate si intensifica nei grattacieli di Shinjuku.',
        ar: 'تشتد الحرب الخفية بين الجهات الرقابية والشبكات المشفرة في أبراج شينجوكو.'
      },
      evil: {
        fr: "Les flux blanchis depuis la Méditerranée s'évaporent dans des algorithmes opaques hors d'atteinte des États.",
        en: 'Laundered Mediterranean capital vanishes into opaque algorithms beyond any state’s reach.',
        es: 'El capital blanqueado desde el Mediterráneo se diluye en algoritmos opacos fuera del alcance estatal.',
        it: 'I capitali riciclati dal Mediterraneo svaniscono in algoritmi opachi fuori dalla portata degli Stati.',
        ar: 'تتبخر الأموال المغسولة من المتوسط داخل خوارزميات معتمة بعيداً عن متناول الدول.'
      }
    }
  },
  'crisis-redsea': {
    id: 'crisis-redsea',
    past: {
      fr: "Artère vitale reliant l'Europe à l'Asie depuis l'ouverture du canal de Suez en 1869, la Mer Rouge a toujours concentré rivalités navales et dépendances énergétiques mondiales.",
      en: 'A vital artery linking Europe and Asia since the Suez Canal opened in 1869, the Red Sea has long concentrated naval rivalries and global energy dependencies.',
      es: 'Arteria vital entre Europa y Asia desde el canal de Suez en 1869, el Mar Rojo concentra rivalidades navales y dependencia energética.',
      it: 'Arteria vitale tra Europa e Asia dal canale di Suez del 1869, il Mar Rosso concentra rivalità navali e dipendenze energetiche.',
      ar: 'شريان حيوي يربط أوروبا بآسيا منذ افتتاح قناة السويس عام 1869، لطالما كان البحر الأحمر بؤرة للتنافس البحري والاعتماد العالمي على الطاقة.'
    },
    present: {
      fr: "Détournement des cargos, flambée du fret maritime, crise climatique sur les côtes et contrebande profitant des embargos et zones grises.",
      en: 'Rerouted cargo ships, surging freight insurance, coastal climate stress, and smuggling thriving on embargoes and gray zones.',
      es: 'Desvío de cargueros, alza de fletes, estrés climático y contrabando que aprovecha los embargos.',
      it: 'Navi cargo dirottate, impennata dei noli, stress climatico e contrabbando legato agli embarghi.',
      ar: 'تحويل مسار السفن التجارية، وارتفاع تكاليف الشحن، وضغوط مناخية، وتهريب يستغل مناطق التوتر والحظر.'
    },
    future: {
      good: {
        fr: "Des corridors humanitaires et une surveillance maritime internationale stabilisent les prix mondiaux et freinent les trafics.",
        en: 'Humanitarian corridors and international maritime oversight stabilize global prices and curb trafficking.',
        es: 'Corredores humanitarios y vigilancia internacional estabilizan los precios globales y frenan el tráfico.',
        it: 'Corridoi umanitari e sorveglianza internazionale stabilizzano i prezzi globali e frenano i traffici.',
        ar: 'تستقر الأسعار العالمية وتتراجع شبكات التهريب بفضل الممرات الإنسانية والرقابة البحرية الدولية.'
      },
      balanced: {
        fr: "Chaque semaine de tension renchérit l'énergie et l'alimentation jusqu'aux quartiers populaires d'Europe.",
        en: 'Every week of tension drives up energy and food prices all the way to Europe’s working-class streets.',
        es: 'Cada semana de tensión encarece energía y alimentos hasta los barrios populares de Europa.',
        it: 'Ogni settimana di tensione fa salire energia e cibo fino ai quartieri popolari europei.',
        ar: 'كل أسبوع من التوتر يرفع أسعار الطاقة والغذاء وصولاً إلى الأحياء الشعبية في أوروبا.'
      },
      evil: {
        fr: "Les cartels maritimes contrôlent les cargaisons détournées et dictent leurs tarifs sur toute la chaîne d'approvisionnement.",
        en: 'Maritime cartels control diverted cargo and dictate prices across the entire supply chain.',
        es: 'Los cárteles marítimos controlan cargamentos desviados y dictan tarifas en toda la cadena.',
        it: 'I cartelli marittimi controllano i carichi dirottati e dettano i prezzi lungo tutta la filiera.',
        ar: 'تسيطر الكارتلات البحرية على الشحنات المحوّلة وتفرض أسعارها على سلسلة الإمداد العالمية.'
      }
    }
  },
  'ep02-corse': {
    id: 'ep02-corse',
    past: {
      fr: "Carrefour stratégique au cœur de la Méditerranée, la Corse conjugue traditions insulaires, économie touristique saisonnière et rivalités foncières historiques entre clans du littoral et villages du maquis.",
      en: 'A strategic Mediterranean crossroads, Corsica blends island traditions, seasonal tourism, and historic land rivalries between coastal clans and mountain villages.',
      es: 'Encrucijada estratégica del Mediterráneo, Córcega combina tradiciones insulares y rivalidades históricas entre clanes costeros y el maquis.',
      it: 'Crocevia strategico del Mediterraneo, la Corsica unisce tradizioni insulari e rivalità storiche tra clan costieri e villaggi del maquis.',
      ar: 'مفترق استراتيجي في قلب المتوسط، تجمع كورسيكا بين التقاليد الجزيرية والتنافس التاريخي بين عشائر الساحل والجبل.'
    },
    present: {
      fr: "Spéculation immobilière sur les falaises, pression sur les ports de plaisance et bataille frontale entre magistrats antimafia et héritiers des clans.",
      en: 'Coastal real-estate speculation, pressure on marinas, and a direct clash between anti-mafia judges and clan heirs.',
      es: 'Especulación inmobiliaria costera, presión portuaria y choque frontal entre jueces antimafia y clanes.',
      it: 'Speculazione immobiliare costiera, pressione sui porti e scontro frontale tra giudici antimafia e clan.',
      ar: 'مضاربات عقارية ساحلية وضغوط على الموانئ ومواجهة مباشرة بين قضاة مكافحة المافيا والعشائر.'
    },
    future: {
      good: {
        fr: "Les dossiers ouverts au Palais de Justice protègent le littoral et desserrent l'emprise des clans sur l'économie insulaire.",
        en: 'Court files opened at the courthouse shield the coast and loosen clan control over the island economy.',
        es: 'Los expedientes judiciales protegen el litoral y debilitan el control de los clanes.',
        it: 'Le inchieste giudiziarie proteggono la costa e allentano la presa dei clan.',
        ar: 'تحمي التحقيقات القضائية الساحل وتفكك قبضة العشائر على اقتصاد الجزيرة.'
      },
      balanced: {
        fr: "Une trêve fragile maintient le statu quo entre le Vieux Port, le maquis et les juges d'instruction.",
        en: 'A fragile truce holds between the Old Harbor, the maquis, and investigating judges.',
        es: 'Una tregua frágil mantiene el equilibrio entre el puerto, el maquis y los jueces.',
        it: 'Una tregua fragile regge tra il Vecchio Porto, il maquis e i magistrati.',
        ar: 'هدنة هشة تحافظ على التوازن بين الميناء والجبل وقضاة التحقيق.'
      },
      evil: {
        fr: "Le littoral et les routes maritimes corses deviennent le trait d'union verrouillé entre Marseille et Naples.",
        en: 'Corsican harbors become the locked bridge connecting Marseille to Naples.',
        es: 'Los puertos corsos se convierten en el puente blindado entre Marsella y Nápoles.',
        it: 'I porti corsi diventano il ponte blindato tra Marsiglia e Napoli.',
        ar: 'تتحول موانئ كورسيكا إلى جسر مغلق يربط مرسيليا بنابولي.'
      }
    }
  },
  'ep05-usa': {
    id: 'ep05-usa',
    past: {
      fr: "Des docks de New York aux marinas de Miami, les réseaux transatlantiques ont mué vers la finance structurée et l'immobilier de luxe.",
      en: 'From New York docks to Miami marinas, transatlantic networks evolved into structured finance and luxury real estate.',
      es: 'De Nueva York a Miami, las redes transatlánticas evolucionaron hacia las finanzas y el lujo inmobiliario.',
      it: 'Da New York a Miami, le reti transatlantiche si sono trasformate in finanza e immobiliare di lusso.',
      ar: 'من نيويورك إلى ميامي، تحولت الشبكات العابرة للأطلسي إلى التمويل المهيكل والعقارات الفاخرة.'
    },
    present: {
      fr: "Fonds d'investissement opaques à Manhattan, sociétés écrans à Miami et enquêtes fédérales sous haute pression.",
      en: 'Opaque funds in Manhattan, shell companies in Miami, and high-stakes federal investigations.',
      es: 'Fondos opacos en Manhattan, empresas pantalla en Miami e investigaciones federales.',
      it: 'Fondi opachi a Manhattan, società schermo a Miami e inchieste federali.',
      ar: 'صناديق غامضة في مانهاتن وشركات وهمية في ميامي وتحقيقات فيدرالية دقيقة.'
    },
    future: {
      good: { fr: "Le FBI gèle les fonds Moretti-Vance et coupe le financement offshore.", en: 'The FBI freezes Moretti-Vance funds and severs offshore financing.', es: 'El FBI congela los fondos Moretti-Vance.', it: 'L’FBI congela i fondi Moretti-Vance.', ar: 'يجمّد مكتب التحقيقات أموال موريتي-فانس.' },
      balanced: { fr: "Manhattan et Miami restent un champ de bataille silencieux entre régulateurs et avocats d'affaires.", en: 'Manhattan and Miami remain a quiet battleground between regulators and corporate lawyers.', es: 'Manhattan y Miami siguen en pulso silencioso.', it: 'Manhattan e Miami restano in bilico.', ar: 'تبقى مانهاتن وميامي ساحة صراع صامت.' },
      evil: { fr: "Les capitaux blanchis s'ancrent durablement dans la finance nord-américaine.", en: 'Laundered capital embeds deeply into North American finance.', es: 'El capital blanqueado se arraiga en las finanzas.', it: 'I capitali riciclati si radicano nella finanza.', ar: 'تترسخ الأموال المغسولة في التمويل الأمريكي.' }
    }
  },
  'ep06-mexico': {
    id: 'ep06-mexico',
    past: {
      fr: "Couloir terrestre stratégique vers l'Amérique du Nord, le nord du Mexique porte les traces d'inégalités profondes et de luttes de territoire.",
      en: 'A strategic corridor to North America, northern Mexico carries the scars of deep inequality and territorial struggles.',
      es: 'Corredor estratégico hacia Norteamérica, el norte de México refleja desigualdades y pugnas territoriales.',
      it: 'Corridoio strategico verso il Nord America, il Messico del nord porta le ferite di forti disuguaglianze.',
      ar: 'كممر استراتيجي نحو أمريكا الشمالية، يحمل شمال المكسيك آثار التفاوت وصراعات النفوذ.'
    },
    present: {
      fr: "Routes du désert sous surveillance, convois nocturnes et pression constante sur les communautés frontalières.",
      en: 'Desert highways under watch, night convoys, and relentless pressure on border communities.',
      es: 'Rutas del desierto vigiladas, convoyes nocturnos y presión constante en la frontera.',
      it: 'Strade del deserto sorvegliate, convogli notturni e pressione sulle comunità di frontiera.',
      ar: 'طرق صحراوية مراقبة وقوافل ليلية وضغط متواصل على المناطق الحدودية.'
    },
    future: {
      good: { fr: "Les couloirs du Clan Salazar sont démantelés et les routes commerciales sécurisées.", en: 'Salazar Clan corridors are dismantled and trade routes secured.', es: 'Los corredores Salazar son desmantelados.', it: 'I corridoi Salazar vengono smantellati.', ar: 'يتم تفكيك ممرات عشيرة سالازار.' },
      balanced: { fr: "La Route du Nord reste disputée kilomètre par kilomètre dans le désert.", en: 'The Northern Route remains contested mile by mile.', es: 'La Ruta del Norte sigue disputada.', it: 'La Rotta Nord resta contesa.', ar: 'يبقى طريق الشمال محل صراع مستمر.' },
      evil: { fr: "Le Clan Salazar verrouille l'axe transfrontalier vers les marchés du Nord.", en: 'The Salazar Clan locks down the cross-border corridor.', es: 'El Clan Salazar blinda el eje fronterizo.', it: 'Il Clan Salazar blinda l’asse di frontiera.', ar: 'تحكم عشيرة سالازار سيطرتها على المحور الحدودي.' }
    }
  },
  'ep07-hk': {
    id: 'ep07-hk',
    past: {
      fr: "Porte maritime et financière entre Orient et Occident, l'axe Hong Kong–Macao brasse des milliards de flux quotidiens.",
      en: 'A maritime and financial gateway between East and West, the Hong Kong–Macau axis moves billions daily.',
      es: 'Puerta marítima y financiera entre Oriente y Occidente, Hong Kong y Macao mueven miles de millones diarios.',
      it: 'Porta marittima e finanziaria tra Oriente e Occidente, Hong Kong e Macao muovono miliardi ogni giorno.',
      ar: 'بوابة بحرية ومالية بين الشرق والغرب، يحرك محور هونغ كونغ وماكاو مليارات يومياً.'
    },
    present: {
      fr: "Salons VIP de Macao, terminaux à conteneurs géants et guerre silencieuse pour la traçabilité des capitaux.",
      en: 'Macau VIP salons, mega container ports, and a quiet war over capital traceability.',
      es: 'Salones VIP de Macao, megapuertos de contenedores y guerra por la trazabilidad.',
      it: 'Saloni VIP di Macao, mega terminal container e guerra sulla tracciabilità.',
      ar: 'صالونات ماكاو الخاصة ومحطات الحاويات العملاقة وحرب صامتة لتعقب الأموال.'
    },
    future: {
      good: { fr: "Les audits portuaires brisent la couverture de la Triade du Lotus d'Or.", en: 'Port audits shatter the Golden Lotus Triad’s cover.', es: 'Las auditorías rompen la cobertura de la Tríada.', it: 'Gli audit portuali spezzano la copertura della Triade.', ar: 'تكشف التدقيقات غطاء ثلاثية اللوتس الذهبي.' },
      balanced: { fr: "Les jetons de Macao et les conteneurs de Hong Kong poursuivent leur ballet opaque.", en: 'Macau chips and Hong Kong containers continue their opaque dance.', es: 'Macao y Hong Kong mantienen su juego opaco.', it: 'Macao e Hong Kong restano in equilibrio opaco.', ar: 'يستمر التوازن الغامض بين ماكاو وهونغ كونغ.' },
      evil: { fr: "La Triade du Lotus d'Or fusionne ses flux avec les syndicats européens.", en: 'The Golden Lotus Triad merges its flows with European syndicates.', es: 'La Tríada fusiona sus flujos con Europa.', it: 'La Triade fonde i flussi con l’Europa.', ar: 'تدمج الثلاثية تدفقاتها مع الشبكات الأوروبية.' }
    }
  },
  'ep08-east': {
    id: 'ep08-east',
    past: {
      fr: "Héritière des bouleversements post-1991, l'Europe de l'Est a vu émerger des empires logistiques et énergétiques parallèles.",
      en: 'Shaped by post-1991 transitions, Eastern Europe saw parallel logistics and energy empires emerge.',
      es: 'Marcada por la transición post-1991, Europa del Este vio surgir imperios logísticos paralelos.',
      it: 'Segnata dagli anni post-1991, l’Europa dell’Est ha visto nascere imperi logistici paralleli.',
      ar: 'بعد تحولات التسعينيات، برزت في شرق أوروبا إمبراطوريات لوجستية موازية.'
    },
    present: {
      fr: "Entrepôts enneigés hors radar, clubs souterrains et convois transfrontaliers protégés par le silence.",
      en: 'Off-grid snowy warehouses, underground clubs, and cross-border convoys shielded by silence.',
      es: 'Almacenes nevados fuera de radar y clubes subterráneos.',
      it: 'Magazzini innevati fuori radar e club sotterranei.',
      ar: 'مستودعات ثلجية ونوادٍ سرية وقوافل عابرة للحدود.'
    },
    future: {
      good: { fr: "Le réseau Volkov est neutralisé avant l'hiver, coupant les flux d'armement.", en: 'The Volkov syndicate is neutralized before winter.', es: 'La red Volkov es neutralizada.', it: 'La rete Volkov viene neutralizzata.', ar: 'يتم تحييد شبكة فولكوف قبل الشتاء.' },
      balanced: { fr: "Les entrepôts du Nord changent de mains sans que la neige ne révèle leurs secrets.", en: 'Northern warehouses change hands beneath the snow.', es: 'Los almacenes cambian de manos bajo la nieve.', it: 'I magazzini cambiano mano sotto la neve.', ar: 'تتبدل الأيدي على المستودعات تحت الثلج.' },
      evil: { fr: "Viktor Volkov étend son emprise sur les couloirs continentaux.", en: 'Viktor Volkov extends his grip over continental corridors.', es: 'Viktor Volkov amplía su control continental.', it: 'Viktor Volkov estende il controllo continentale.', ar: 'يوسع فيكتور فولكوف سيطرته على الممرات القارية.' }
    }
  },
  'ep09-interpol': {
    id: 'ep09-interpol',
    past: {
      fr: "Fondée pour coordonner les polices au-delà des frontières, la justice internationale affronte aujourd'hui des réseaux mondiaux interconnectés.",
      en: 'Founded to coordinate policing across borders, international justice now confronts interconnected global syndicates.',
      es: 'Creada para coordinar policías más allá de las fronteras, Interpol enfrenta hoy redes globales.',
      it: 'Nata per coordinare le polizie oltre confine, la giustizia internazionale affronta oggi reti globali.',
      ar: 'تأسست لتنسيق الشرطة عبر الحدود، وتواجه العدالة الدولية اليوم شبكات عالمية مترابطة.'
    },
    present: {
      fr: "Salle de Crise en alerte rouge : 195 pays connectés, mandats d'arrêt synchronisés et course contre la montre.",
      en: 'Crisis Room on red alert: 195 nations linked, synchronized warrants, and a race against time.',
      es: 'Sala de Crisis en alerta roja: 195 países conectados.',
      it: 'Sala Crisi in allerta rossa: 195 paesi collegati.',
      ar: 'غرفة الأزمات في حالة تأهب قصوى: 195 دولة متصلة.'
    },
    future: {
      good: { fr: "L'opération mondiale coordonnée par Claire Delacroix rétablit l'État de droit sur 5 continents.", en: 'Claire Delacroix’s global operation restores the rule of law across 5 continents.', es: 'La operación mundial de Claire Delacroix restaura la ley.', it: 'L’operazione globale di Claire Delacroix ristabilisce la legge.', ar: 'تعيد عملية كلير دولاكروا العالمية سيادة القانون.' },
      balanced: { fr: "La Saison 1 s'achève sur un fragile équilibre : les deux camps préparent déjà la riposte.", en: 'Season 1 ends on a razor-thin balance as both sides prepare their next move.', es: 'La Temporada 1 cierra en equilibrio frágil.', it: 'La Stagione 1 si chiude in equilibrio precario.', ar: 'ينتهي الموسم الأول بتوازن هش بين المعسكرين.' },
      evil: { fr: "Les grandes familles mondiales échappent au coup de filet et installent un nouvel ordre occulte.", en: 'Global families slip the net and entrench a new shadow order.', es: 'Las grandes familias escapan y consolidan su orden oculto.', it: 'Le grandi famiglie sfuggono alla rete.', ar: 'تفلت العائلات الكبرى من الشبكة وتفرض نظاماً خفياً جديداً.' }
    }
  },
  'ep10-backlash': {
    past: {
      fr: "Genève abrite depuis des décennies les coffres neutres utilisés par les fondateurs du Conseil d'Obsidienne.",
      en: 'Geneva has sheltered the neutral vaults used by the Obsidian Council’s founders for decades.',
      es: 'Ginebra resguarda desde hace décadas las bóvedas del Consejo de Obsidiana.',
      it: 'Ginevra custodisce da decenni i caveau segreti del Consiglio d’Ossidiana.',
      ar: 'تحتضن جنيف منذ عقود الخزائن السرية لمؤسسي مجلس الأوبسيديان.'
    },
    present: {
      fr: "Saison 3 — L'Équilibre Final : le Retour de Flamme, le Sommet d'Obsidienne et le choix irréversible du Nouveau Monde.",
      en: 'Season 3 — The Final Balance: The Backlash, the Obsidian Summit, and the irreversible choice of the New World.',
      es: 'Temporada 3 — El Equilibrio Final: el desenlace definitivo de la Trilogía.',
      it: "Stagione 3 — L'Equilibrio Finale: lo scontro decisivo della Trilogia.",
      ar: 'الموسم الثالث — التوازن الأخير: المواجهة الحاسمة لإنهاء الثلاثية.'
    },
    future: {
      good: { fr: "Le Conseil d'Obsidienne tombe devant l'humanité : la Justice triomphe enfin.", en: 'The Obsidian Council falls before humanity: Justice triumphs at last.', es: 'El Consejo de Obsidiana cae ante el mundo: triunfa la Justicia.', it: "Il Consiglio d'Ossidiana cade davanti al mondo: vince la Giustizia.", ar: 'يسقط مجلس الأوبسيديان أمام العالم وتنتصر العدالة.' },
      balanced: { fr: "L'agent double efface le Conseil de l'intérieur et ouvre une nouvelle vie libre.", en: 'The double agent erases the Council from within and begins a new free life.', es: 'El agente doble destruye el sistema desde dentro para empezar una nueva vida.', it: "L'agente doppio distrugge il sistema dall'interno per una nuova vita.", ar: 'يدمر العميل المزدوج النظام من الداخل ليبدأ حياة جديدة حرة.' },
      evil: { fr: "Un nouveau souverain de l'ombre s'installe au Sommet d'Obsidienne.", en: 'A new shadow sovereign claims the Obsidian Summit.', es: 'Un nuevo soberano de la sombra ocupa la Cumbre de Obsidiana.', it: "Un nuovo sovrano dell'ombra prende il Vertice d'Ossidiana.", ar: 'يجلس سيد جديد للظل على عرش قمة الأوبسيديان.' }
    }
  }
};

export function getDynamicFutureText(zoneId, save, lang) {
  const dossier = COUNTRY_DOSSIERS[zoneId];
  if (!dossier) return '';
  const balance = save?.worldBalance ?? 50;
  const bucket = balance >= 56 ? 'good' : balance <= 44 ? 'evil' : 'balanced';
  let text = dossier.future[bucket]?.[lang] || dossier.future[bucket]?.fr || '';

  // Add concrete decision-specific echo when player made key Episode 1 / 2 choices
  const flags = save?.flags || {};
  if (zoneId === 'ep01-marseille' && flags.exposedValenti) {
    const addendum = {
      fr: " [Impact : l'enquête sur le Juge Valenti a déjà fissuré la protection judiciaire des réseaux.]",
      en: ' [Impact: the probe into Judge Valenti has already cracked the syndicates’ courtroom shield.]',
      es: ' [Impacto: la investigación al Juez Valenti ya ha agrietado el escudo judicial de las redes.]',
      it: ' [Impatto: l’inchiesta sul Giudice Valenti ha già incrinato lo scudo giudiziario dei clan.]',
      ar: ' [الأثر: التحقيق مع القاضي فالينتي أحدث شرخاً بالفعل في الغطاء القضائي للشبكات.]'
    };
    text += addendum[lang] || addendum.fr;
  } else if (zoneId === 'ep02-naples' && flags.salvatorePact) {
    const addendum = {
      fr: " [Impact : votre pacte avec Don Salvatore ouvre un couloir direct Marseille–Naples.]",
      en: ' [Impact: your pact with Don Salvatore opens a direct Marseille–Naples corridor.]',
      es: ' [Impacto: tu pacto con Don Salvatore abre un corredor directo Marsella–Nápoles.]',
      it: ' [Impatto: il tuo patto con Don Salvatore apre un corridoio diretto Marsiglia–Napoli.]',
      ar: ' [الأثر: اتفاقك مع دون سالفاتوري يفتح ممراً مباشراً بين مرسيليا ونابولي.]'
    };
    text += addendum[lang] || addendum.fr;
  }
  return text;
}
