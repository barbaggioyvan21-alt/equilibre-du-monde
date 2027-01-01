// Timed 3-Decision Job & Field Trials — timer scales with Hunger/Energy bar; real success/failure consequences!
import { pickText, t, escapeHtml } from './i18n.js';
import { interpolateText } from './creator.js';

export const TRIALS = {
  hospital_surgery: {
    id: 'hospital_surgery',
    title: {
      fr: "Épreuve Chirurgie · Bloc d'Urgence",
      en: 'Surgery Trial · Operating Room',
      es: 'Prueba Cirugía · Quirófano',
      it: 'Prova Chirurgia · Sala Operatoria',
      ar: 'اختبار الجراحة · غرفة العمليات'
    },
    steps: [
      {
        prompt: {
          fr: "La tension artérielle chute brutalement à 60/40 pendant l'incision !",
          en: 'Blood pressure plunges to 60/40 mid-incision!',
          es: '¡La presión arterial cae a 60/40 en plena incisión!',
          it: 'La pressione crolla a 60/40 durante l’incisione!',
          ar: 'ينخفض ضغط الدم فجأة إلى 60/40 أثناء العملية!'
        },
        options: [
          { ok: true, label: { fr: 'Clamper l’artère fémorale et transfuser immédiatement', en: 'Clamp the femoral artery and transfuse immediately', es: 'Pinzar la arteria femoral y transfundir', it: 'Clampare l’arteria femorale e trasfondere', ar: 'إغلاق الشريان الفخذي ونقل الدم فوراً' } },
          { ok: false, label: { fr: 'Attendre le retour du moniteur avant d’agir', en: 'Wait for the monitor to stabilize first', es: 'Esperar a que el monitor se estabilice', it: 'Aspettare che il monitor si stabilizzi', ar: 'الانتظار حتى يستقر الجهاز أولاً' } },
          { ok: false, label: { fr: 'Refermer la plaie sans localiser la fuite', en: 'Close the incision without locating the bleed', es: 'Cerrar la herida sin localizar la fuga', it: 'Richiudere senza trovare l’emorragia', ar: 'إغلاق الجرح دون تحديد مصدر النزيف' } }
        ]
      },
      {
        prompt: {
          fr: 'Un éclat métallique frôle la veine cave. La main tremble sous la fatigue.',
          en: 'A metal shard sits millimeters from the vena cava. Fatigue sets in.',
          es: 'Un fragmento metálico roza la vena cava.',
          it: 'Una scheggia metallica sfiora la vena cava.',
          ar: 'شظية معدنية تلامس الوريد الأجوف.'
        },
        options: [
          { ok: false, label: { fr: 'Tirer d’un coup sec avec la pince', en: 'Yank it out quickly with forceps', es: 'Tirar de golpe con la pinza', it: 'Tirare di colpo con la pinza', ar: 'سحبها بقوة وبسرعة بالملقط' } },
          { ok: true, label: { fr: 'Stabiliser le vaisseau puis extraire l’éclat millimètre par millimètre', en: 'Stabilize the vessel and extract millimeter by millimeter', es: 'Estabilizar el vaso y extraer milímetro a milímetro', it: 'Stabilizzare il vaso ed estrarre millimetro per millimetro', ar: 'تثبيت الوريد ثم استخراج الشظية ببطء ودقة' } },
          { ok: false, label: { fr: 'Laisser l’éclat en place et augmenter la sédation', en: 'Leave the shard and raise sedation', es: 'Dejar el fragmento y subir la sedación', it: 'Lasciare la scheggia e aumentare la sedazione', ar: 'ترك الشظية وزيادة التخدير' } }
        ]
      },
      {
        prompt: {
          fr: 'Fibrillation ventriculaire ! Le cœur s’emballe sur le défibrillateur.',
          en: 'Ventricular fibrillation! Heart rhythm goes erratic.',
          es: '¡Fibrilación ventricular! El corazón se descontrola.',
          it: 'Fibrillazione ventricolare! Il cuore impazzisce.',
          ar: 'رجفان بطيني! نبض القلب يضطرب بشدة.'
        },
        options: [
          { ok: true, label: { fr: 'Choc biphasique 200J + massage cardiaque synchronisé', en: '200J biphasic shock + synchronized compressions', es: 'Descarga 200J + masaje cardíaco sincronizado', it: 'Scarica 200J + massaggio cardiaco sincronizzato', ar: 'صدمة كهربائية 200 جول مع إنعاش قلبي منظم' } },
          { ok: false, label: { fr: 'Couper l’oxygène pour ralentir le rythme', en: 'Cut oxygen to slow the pulse', es: 'Cortar el oxígeno para frenar el pulso', it: 'Tagliare l’ossigeno per rallentare', ar: 'قطع الأكسجين لإبطاء النبض' } },
          { ok: false, label: { fr: 'Arrêter la réanimation après 10 secondes', en: 'Stop resuscitation after 10 seconds', es: 'Detener la reanimación tras 10 segundos', it: 'Fermare la rianimazione dopo 10 secondi', ar: 'إيقاف الإنعاش بعد عشر ثوانٍ' } }
        ]
      }
    ],
    success: {
      summary: {
        fr: "Vie sauvée ! Le cœur repart. La famille de la victime vous serre la main en larmes (+240 €, +7 Équilibre).",
        en: 'Life saved! Heartbeat restored. The patient’s family shakes your hand in tears (+€240, +7 Balance).',
        es: '¡Vida salvada! El corazón vuelve a latir. La familia te agradece entre lágrimas (+240 €, +7 Equilibrio).',
        it: 'Vita salvata! Il cuore riparte. La famiglia ti ringrazia in lacrime (+240 €, +7 Equilibrio).',
        ar: 'تم إنقاذ الحياة! عاد النبض وتشكرك عائلة المريض بالدموع (+240 €، +7 توازن).'
      },
      effects: { money: 240, energy: -15, worldBalance: 7, setFlags: { savedPatient: true } }
    },
    failure: {
      summary: {
        fr: "Le moniteur affiche une ligne plate… Vous devez annoncer le décès à la famille dans le couloir. Traumatisme profond (-25% Énergie).",
        en: 'Flatline… You must walk into the corridor and break the news to the family. Deep trauma (-25% Energy).',
        es: 'Línea plana… Debes anunciar la muerte a la familia en el pasillo. Trauma profundo (-25% Energía).',
        it: 'Linea piatta… Devi annunciare il decesso alla famiglia in corridoio. Trauma profondo (-25% Energia).',
        ar: 'توقّف النبض… عليك إبلاغ العائلة بالوفاة في الممر. صدمة نفسية عميقة (-25% طاقة).'
      },
      effects: { money: 60, energy: -25, worldBalance: -2, setFlags: { patientDied: true } }
    }
  },

  fire_rescue: {
    id: 'fire_rescue',
    title: {
      fr: 'Épreuve Secours · Immeuble en Feu',
      en: 'Fire Rescue Trial · Burning Building',
      es: 'Prueba Rescate · Edificio en Llamas',
      it: 'Prova Soccorso · Palazzo in Fiamme',
      ar: 'اختبار الإنقاذ · مبنى يحترق'
    },
    steps: [
      {
        prompt: {
          fr: 'Fumée noire épaisse au 3e étage. Une porte brûlante vibre devant vous.',
          en: 'Thick black smoke on the 3rd floor. A scorching door vibrates ahead.',
          es: 'Humo negro en el 3.er piso. Una puerta ardiendo vibra.',
          it: 'Fumo nero al 3° piano. Una porta rovente vibra.',
          ar: 'دخان أسود كثيف في الطابق الثالث وباب ساخن يهتز أمامك.'
        },
        options: [
          { ok: true, label: { fr: 'Tester la poignée au dos du gant et arroser en brouillard', en: 'Check handle heat and cool with fog spray', es: 'Comprobar calor y enfriar con agua pulverizada', it: 'Controllare il calore e raffreddare a nebbia', ar: 'فحص حرارة المقبض والتبريد برذاذ الماء' } },
          { ok: false, label: { fr: 'Défoncer la porte d’un coup de pied (risque de backdraft)', en: 'Kick the door wide open (backdraft risk)', es: 'Derribar la puerta de golpe', it: 'Sfondare la porta con un calcio', ar: 'ركل الباب وفتحه فجأة رغم خطر الانفجار' } },
          { ok: false, label: { fr: 'Retirer le masque pour mieux entendre', en: 'Remove mask to hear better', es: 'Quitarse la máscara para oír mejor', it: 'Togliere la maschera per sentire meglio', ar: 'نزع القناع لسماع الأصوات بشكل أفضل' } }
        ]
      },
      {
        prompt: {
          fr: 'Une résidente est coincée près de la fenêtre alors que le plafond craque.',
          en: 'A resident is trapped by the window as the ceiling cracks.',
          es: 'Una vecina está atrapada junto a la ventana.',
          it: 'Una residente è bloccata vicino alla finestra.',
          ar: 'مقيمة محاصرة قرب النافذة بينما يتشقق السقف.'
        },
        options: [
          { ok: false, label: { fr: 'Lui dire de sauter dans le vide', en: 'Tell her to jump into the street', es: 'Decirle que salte al vacío', it: 'Dirle di saltare nel vuoto', ar: 'الطلب منها القفز إلى الشارع' } },
          { ok: true, label: { fr: 'Lui mettre la cagoule d’air et la guider sous le mur porteur', en: 'Fit spare air hood and guide along load-bearing wall', es: 'Ponerle la capucha de aire y guiarla por el muro maestro', it: 'Metterle il cappuccio d’aria lungo il muro portante', ar: 'وضع قناع الأكسجين وتوجيهها بمحاذة الجدار الحامل' } },
          { ok: false, label: { fr: 'Chercher d’abord ses papiers dans la chambre', en: 'Search the bedroom for documents first', es: 'Buscar primero sus documentos', it: 'Cercare prima i suoi documenti', ar: 'البحث عن أوراقها أولاً في الغرفة' } }
        ]
      },
      {
        prompt: {
          fr: 'L’escalier principal s’effondre derrière vous !',
          en: 'The main staircase collapses behind you!',
          es: '¡La escalera principal se derrumba detrás!',
          it: 'La scala principale crolla dietro di voi!',
          ar: 'ينهار الدرج الرئيسي خلفكما!'
        },
        options: [
          { ok: true, label: { fr: 'Signaler la position radio et évacuer par la grande échelle', en: 'Radio position and evacuate via aerial ladder', es: 'Avisar por radio y evacuar por la escalera', it: 'Segnalare via radio ed evacuare con l’autoscala', ar: 'الإبلاغ باللاسلكي والإخلاء عبر السلم الهيدروليكي' } },
          { ok: false, label: { fr: 'Prendre l’ascenseur en panne', en: 'Force the elevator doors open', es: 'Forzar el ascensor averiado', it: 'Forzare l’ascensore guasto', ar: 'محاولة استخدام المصعد المعطل' } },
          { ok: false, label: { fr: 'Courir à travers les flammes sans harnais', en: 'Sprint through flames without harness', es: 'Correr entre las llamas sin arnés', it: 'Correre tra le fiamme senza imbracatura', ar: 'الركض وسط النيران دون حزام أمان' } }
        ]
      }
    ],
    success: {
      summary: {
        fr: 'Victime sauvée ! Les habitants applaudissent dans la rue (+230 €, +8 Équilibre).',
        en: 'Victim rescued! The street erupts in relief (+€230, +8 Balance).',
        es: '¡Víctima salvada! El barrio respira aliviado (+230 €, +8 Equilibrio).',
        it: 'Vittima salvata! Il quartiere applaude (+230 €, +8 Equilibrio).',
        ar: 'تم إنقاذ الضحية! يصفّق سكان الحي ارتياحاً (+230 €، +8 توازن).'
      },
      effects: { money: 230, energy: -18, worldBalance: 8 }
    },
    failure: {
      summary: {
        fr: 'Une poutre enflammée vous blesse gravement ! Vous êtes évacué d’urgence vers l’hôpital.',
        en: 'A burning beam strikes you! Emergency medics rush you straight to the hospital.',
        es: '¡Una viga en llamas te hiere gravemente! Te llevan de urgencia al hospital.',
        it: 'Una trave in fiamme ti colpisce gravemente! Trasporto d’urgenza in ospedale.',
        ar: 'تصيبك عارضة مشتعلة بجروح خطيرة! يتم نقلك فوراً إلى المستشفى.'
      },
      effects: { energy: -30, worldBalance: 1 },
      triggerLifeEvent: 'hospital_er'
    }
  },

  police_interrogation: {
    id: 'police_interrogation',
    title: {
      fr: 'Épreuve Justice · Interrogatoire & Preuves',
      en: 'Justice Trial · Interrogation & Evidence',
      es: 'Prueba Justicia · Interrogatorio y Pruebas',
      it: 'Prova Giustizia · Interrogatorio e Prove',
      ar: 'اختبار العدالة · الاستجواب والأدلة'
    },
    steps: [
      {
        prompt: {
          fr: 'Le suspect nie connaître le portail de l’usine mais son reçu de péage date de 21h12.',
          en: 'The suspect denies visiting the factory gate, yet his toll receipt reads 21:12.',
          es: 'El sospechoso niega haber ido a la fábrica, pero su peaje marca 21:12.',
          it: 'Il sospettato nega, ma la ricevuta del casello segna le 21:12.',
          ar: 'ينكر المشتبه به وجوده قرب المصنع لكن إيصال الطريق يثبت الساعة 21:12.'
        },
        options: [
          { ok: true, label: { fr: 'Confronter calmement l’horaire du péage et l’enregistrement', en: 'Calmly cross-check the toll timestamp on record', es: 'Contrastar con calma el recibo en acta', it: 'Contestare con calma l’orario a verbale', ar: 'مواجهته بهدوء بتوقيت الإيصال وتوثيقه رسمياً' } },
          { ok: false, label: { fr: 'Menacer le suspect sans avocat présent (vice de procédure)', en: 'Threaten him without counsel (procedural violation)', es: 'Amenazarle sin abogado (vicio procesal)', it: 'Minacciarlo senza avvocato (vizio di forma)', ar: 'تهديده دون محامٍ (بطلان الإجراءات)' } },
          { ok: false, label: { fr: 'Classer l’interrogatoire sans vérifier le reçu', en: 'Close the interview without checking', es: 'Cerrar el interrogatorio sin verificar', it: 'Chiudere senza verificare', ar: 'إغلاق التحقيق دون التحقق' } }
        ]
      },
      {
        prompt: {
          fr: 'L’avocat du Juge Valenti exige l’annulation de la perquisition portuaire.',
          en: 'Judge Valenti’s lawyer demands the harbor search be thrown out.',
          es: 'El abogado del Juez Valenti exige anular el registro.',
          it: 'L’avvocato del Giudice Valenti chiede di annullare la perquisizione.',
          ar: 'يطالب محامي القاضي فالينتي بإلغاء تفتيش الميناء.'
        },
        options: [
          { ok: false, label: { fr: 'Saisir les caisses sans mandat écrit', en: 'Seize the crates without a signed warrant', es: 'Incautar sin orden firmada', it: 'Sequestrare senza mandato firmato', ar: 'مصادرة الصناديق دون مذكرة موقّعة' } },
          { ok: true, label: { fr: 'Produire le mandat cosigné par le parquet européen', en: 'Present the countersigned European warrant', es: 'Presentar la orden europea refrendada', it: 'Esibire il mandato europeo controfirmato', ar: 'تقديم المذكرة الأوروبية الموقّعة أصولاً' } },
          { ok: false, label: { fr: 'Rendre les documents scellés pour éviter un scandale', en: 'Return sealed files to avoid a scandal', es: 'Devolver los documentos sellados', it: 'Restituire i fascicoli sigillati', ar: 'إعادة الملفات المختومة لتفادي الفضيحة' } }
        ]
      },
      {
        prompt: {
          fr: 'Le complice propose de livrer le nom du financier en échange d’une protection.',
          en: 'The accomplice offers the financier’s name in exchange for protection.',
          es: 'El cómplice ofrece el nombre del financiero a cambio de protección.',
          it: 'Il complice offre il nome del finanziere in cambio di protezione.',
          ar: 'يعرض الشريك كشف اسم المموّل مقابل الحماية.'
        },
        options: [
          { ok: true, label: { fr: 'Enregistrer la déposition sous scellés et lancer l’arrestation', en: 'Seal the deposition and issue the arrest', es: 'Sellar la declaración y ordenar el arresto', it: 'Sigillare la deposizione e procedere all’arresto', ar: 'توثيق الشهادة رسمياً وإصدار أمر التوقيف' } },
          { ok: false, label: { fr: 'Publier son nom immédiatement avant l’interpellation', en: 'Leak his name publicly before the arrest', es: 'Filtrar su nombre antes del arresto', it: 'Diffondere il nome prima dell’arresto', ar: 'نشر اسمه علناً قبل التوقيف' } },
          { ok: false, label: { fr: 'Refuser tout témoignage et libérer le suspect', en: 'Refuse the testimony and release him', es: 'Rechazar el testimonio y liberarlo', it: 'Rifiutare e rilasciarlo', ar: 'رفض الشهادة وإطلاق سراحه' } }
        ]
      }
    ],
    success: {
      summary: {
        fr: 'Arrestation validée sans faille ! Le dossier remonte directement vers Naples (+220 €, +9 Équilibre).',
        en: 'Ironclad arrest! The case advances straight to Naples (+€220, +9 Balance).',
        es: '¡Arresto impecable! El caso avanza hacia Nápoles (+220 €, +9 Equilibrio).',
        it: 'Arresto convalidato! Il fascicolo sale verso Napoli (+220 €, +9 Equilibrio).',
        ar: 'توقيف قانوني محكم! يصعد الملف مباشرة نحو نابولي (+220 €، +9 توازن).'
      },
      effects: { money: 220, energy: -15, worldBalance: 9, setFlags: { exposedValenti: true } }
    },
    failure: {
      summary: {
        fr: 'Vice de procédure ! Le suspect ressort libre et le Juge Valenti vous sanctionne (-80 €, -18% Énergie).',
        en: 'Procedural error! The suspect walks free and Judge Valenti sanctions you (-€80, -18% Energy).',
        es: '¡Vicio procesal! El sospechoso queda libre y Valenti te sanciona (-80 €, -18% Energía).',
        it: 'Vizio di forma! Il sospettato esce libero e Valenti ti sanziona (-80 €, -18% Energia).',
        ar: 'خطأ إجرائي! يخرج المشتبه به حراً ويعاقبك القاضي فالينتي (-80 €، -18% طاقة).'
      },
      effects: { money: -80, energy: -18, worldBalance: -5 }
    }
  },

  mafia_operation: {
    id: 'mafia_operation',
    title: {
      fr: 'Épreuve Mafia · Port, Blanchiment & Traître',
      en: 'Syndicate Trial · Docks, Laundering & Mole',
      es: 'Prueba Mafia · Puerto, Blanqueo y Traidor',
      it: 'Prova Mafia · Porto, Riciclaggio e Talpa',
      ar: 'اختبار المافيا · الميناء وغسل الأموال والخائن'
    },
    steps: [
      {
        prompt: {
          fr: 'Deux comptes offshore affichent un écart de 40 000 € juste avant l’arrivée de la brigade.',
          en: 'Two offshore accounts show a €40,000 mismatch minutes before a police sweep.',
          es: 'Dos cuentas offshore muestran un desfase de 40.000 € antes de la redada.',
          it: 'Due conti offshore mostrano uno scarto di 40.000 € prima del blitz.',
          ar: 'حسابان سريان يُظهران فارقاً بقيمة 40 ألف يورو قبل دقائق من المداهمة.'
        },
        options: [
          { ok: true, label: { fr: 'Fractionner via la société d’import maritime et effacer les logs', en: 'Split through the maritime import shell and wipe logs', es: 'Fraccionar vía empresa marítima y borrar logs', it: 'Frazionare via società marittima e pulire i log', ar: 'تجزئة المبلغ عبر شركة الاستيراد ومسح السجلات' } },
          { ok: false, label: { fr: 'Virer toute la somme sur votre compte personnel', en: 'Wire the full amount to your personal account', es: 'Transferirlo todo a tu cuenta personal', it: 'Bonificare tutto sul tuo conto personale', ar: 'تحويل المبلغ كاملاً إلى حسابك الشخصي' } },
          { ok: false, label: { fr: 'Laisser le fichier ouvert sur l’ordinateur du port', en: 'Leave the ledger open on the dock terminal', es: 'Dejar el archivo abierto en el puerto', it: 'Lasciare il file aperto sul PC del porto', ar: 'ترك الملف مفتوحاً على حاسوب الميناء' } }
        ]
      },
      {
        prompt: {
          fr: 'Un lieutenant du quai pose trop de questions sur l’horaire du bateau pour Naples.',
          en: 'A dockside lieutenant asks too many questions about the Naples boat schedule.',
          es: 'Un lugarteniente hace demasiadas preguntas sobre el barco a Nápoles.',
          it: 'Un luogotenente fa troppe domande sull’orario della nave.',
          ar: 'يطرح أحد رجال الرصيف أسئلة كثيرة حول موعد قارب نابولي.'
        },
        options: [
          { ok: false, label: { fr: 'Lui donner le vrai quai et le code du conteneur', en: 'Give him the real pier and container code', es: 'Darle el muelle real y el código', it: 'Dargli il molo vero e il codice', ar: 'إعطاؤه الرصيف الحقيقي ورمز الحاوية' } },
          { ok: true, label: { fr: 'Lui glisser un faux horaire pour démasquer le traître', en: 'Feed him a fake schedule to expose the mole', es: 'Darle un horario falso para cazar al traidor', it: 'Dargli un orario falso per smascherare la talpa', ar: 'إعطاؤه موعداً مزيفاً لكشف الخائن' } },
          { ok: false, label: { fr: 'Tirer en l’air devant les caméras du port', en: 'Fire a warning shot under harbor cameras', es: 'Disparar al aire frente a las cámaras', it: 'Sparare in aria sotto le telecamere', ar: 'إطلاق النار في الهواء أمام كاميرات الميناء' } }
        ]
      },
      {
        prompt: {
          fr: 'Une patrouille de douane approche du hangar !',
          en: 'A customs patrol approaches the warehouse!',
          es: '¡Una patrulla de aduanas se acerca al almacén!',
          it: 'Una pattuglia doganale si avvicina al magazzino!',
          ar: 'دورية جمارك تقترب من المستودع!'
        },
        options: [
          { ok: true, label: { fr: 'Sortir le faux manifeste tamponné et détourner l’attention', en: 'Present the stamped dummy manifest and stay cool', es: 'Mostrar el manifiesto sellado con calma', it: 'Mostrare la bolla timbrata con calma', ar: 'إبراز بيان الشحن المختوم بهدوء وصرف الانتباه' } },
          { ok: false, label: { fr: 'Foncer en voiture sur le barrage douanier', en: 'Ram the customs checkpoint', es: 'Embestir el control aduanero', it: 'Sfondare il posto di blocco', ar: 'اقتحام حاجز الجمارك بالسيارة' } },
          { ok: false, label: { fr: 'Abandonner la cargaison et crier votre vrai nom', en: 'Drop the cargo and panic in the open', es: 'Abandonar la carga en pánico', it: 'Abbandonare il carico nel panico', ar: 'ترك الشحنة والفرار بذعر' } }
        ]
      }
    ],
    success: {
      summary: {
        fr: 'Opération réussie ! Le traître est démasqué et les fonds sont sécurisés (+360 €, -8 Équilibre).',
        en: 'Operation succeeded! The mole is exposed and funds are secured (+€360, -8 Balance).',
        es: '¡Operación exitosa! Traidor descubierto y fondos asegurados (+360 €, -8 Equilibrio).',
        it: 'Operazione riuscita! Talpa smascherata e fondi al sicuro (+360 €, -8 Equilibrio).',
        ar: 'نجحت العملية! تم كشف الخائن وتأمين الأموال (+360 €، -8 توازن).'
      },
      effects: { money: 360, energy: -18, worldBalance: -8, setFlags: { seizedRoute: true } }
    },
    failure: {
      summary: {
        fr: 'Le piège se referme ! Les sirènes encerclent le hangar : arrestation immédiate et transfert en prison.',
        en: 'The trap snaps shut! Sirens surround the warehouse: you are arrested and taken to prison.',
        es: '¡La trampa se cierra! La policía rodea el almacén: arresto inmediato y traslado a prisión.',
        it: 'La trappola scatta! Le sirene circondano il magazzino: arresto immediato e carcere.',
        ar: 'ينغلق الفخ! تحاصر الشرطة المستودع: يتم اعتقالك ونقلك فوراً إلى السجن.'
      },
      effects: { money: -120, billsDue: 180, energy: -20, worldBalance: 4 },
      triggerLifeEvent: 'prison_cell'
    }
  },

  sanctuary_truce: {
    id: 'sanctuary_truce',
    title: {
      fr: 'Épreuve Humanitaire · Refuge & Trêve',
      en: 'Humanitarian Trial · Sanctuary & Truce',
      es: 'Prueba Humanitaria · Refugio y Tregua',
      it: 'Prova Umanitaria · Rifugio e Tregua',
      ar: 'اختبار إنساني · الملاذ والهدنة'
    },
    steps: [
      {
        prompt: {
          fr: 'Un témoin blessé frappe au refuge alors que des hommes armés encerclent la rue !',
          en: 'An injured witness knocks at the sanctuary while armed men surround the street!',
          es: '¡Un testigo herido llama al refugio mientras hombres armados rodean la calle!',
          it: 'Un testimone ferito bussa al rifugio mentre uomini armati circondano la strada!',
          ar: 'يطرق شاهد جريح باب الملاذ بينما يحاصر مسلحون الشارع!'
        },
        options: [
          { ok: true, label: { fr: 'Mettre le témoin en sécurité dans la salle calme et sortir parler sans arme', en: 'Shelter the witness inside and step out unarmed to talk', es: 'Resguardar al testigo y salir a dialogar sin armas', it: 'Proteggere il testimone e uscire disarmato a parlare', ar: 'إدخال الشاهد إلى غرفة آمنة والخروج للحوار دون سلاح' } },
          { ok: false, label: { fr: 'Fermer la porte et livrer le témoin à la rue', en: 'Lock the door and turn the witness away', es: 'Cerrar la puerta y entregar al testigo', it: 'Chiudere la porta e abbandonarlo', ar: 'إغلاق الباب وترك الشاهد في الشارع' } },
          { ok: false, label: { fr: 'Crier des insultes depuis la fenêtre', en: 'Shout provocations from the window', es: 'Gritar provocaciones desde la ventana', it: 'Urlare provocazioni dalla finestra', ar: 'الصراخ باستفزاز من النافذة' } }
        ]
      },
      {
        prompt: {
          fr: 'Le chef du groupe exige qu’on lui rende le témoin dans 60 secondes.',
          en: 'The crew leader demands the witness be handed over in 60 seconds.',
          es: 'El jefe del grupo exige al testigo en 60 segundos.',
          it: 'Il capo del gruppo esige il testimone entro 60 secondi.',
          ar: 'يطالب زعيم المجموعة بتسليم الشاهد خلال 60 ثانية.'
        },
        options: [
          { ok: false, label: { fr: 'Payer une rançon avec les fonds alimentaires du refuge', en: 'Hand over the shelter’s food funds as ransom', es: 'Entregar los fondos de comida como rescate', it: 'Consegnare i fondi alimentari come riscatto', ar: 'تسليم أموال الطعام في الملاذ كفدية' } },
          { ok: true, label: { fr: 'Invoquer la trêve de quartier devant les familles réunies et apaiser la tension', en: 'Invoke the neighborhood truce before gathered families to de-escalate', es: 'Invocar la tregua vecinal ante las familias para calmar la tensión', it: 'Invocare la tregua di quartiere davanti alle famiglie', ar: 'الدعوة إلى هدنة الحي أمام العائلات المجتمعة لتهدئة التوتر' } },
          { ok: false, label: { fr: 'Fuir par la porte arrière en abandonnant les bénévoles', en: 'Flee out the back leaving volunteers behind', es: 'Huir por atrás abandonando a los voluntarios', it: 'Fuggire abbandonando i volontari', ar: 'الهرب من الباب الخلفي وترك المتطوعين' } }
        ]
      },
      {
        prompt: {
          fr: 'Un média local et la police arrivent au bout de l’avenue.',
          en: 'Local press and police arrive at the end of the avenue.',
          es: 'La prensa local y la policía llegan a la avenida.',
          it: 'Stampa locale e polizia arrivano sul viale.',
          ar: 'تصل الصحافة المحلية والشرطة إلى نهاية الشارع.'
        },
        options: [
          { ok: true, label: { fr: 'Escorter le témoin sous protection officielle sans aucune violence', en: 'Escort the witness into official protection peacefully', es: 'Escoltar al testigo bajo protección sin violencia', it: 'Scortare il testimone sotto protezione senza violenza', ar: 'مرافقة الشاهد تحت الحماية الرسمية بسلام ودون عنف' } },
          { ok: false, label: { fr: 'Détruire les notes médicales du témoin', en: 'Destroy the witness’s medical notes', es: 'Destruir los informes médicos', it: 'Distruggere i referti medici', ar: 'إتلاف التقارير الطبية للشاهد' } },
          { ok: false, label: { fr: 'Déclencher une bousculade dans la cour', en: 'Trigger a stampede in the courtyard', es: 'Provocar una estampida en el patio', it: 'Scatenare il panico nel cortile', ar: 'إثارة الفوضى والتدافع في الساحة' } }
        ]
      }
    ],
    success: {
      summary: {
        fr: 'Trêve obtenue et témoin sauvé ! Le refuge reçoit un don solidaire (+200 €, +9 Équilibre).',
        en: 'Truce secured and witness saved! The sanctuary receives a solidarity grant (+€200, +9 Balance).',
        es: '¡Tregua lograda y testigo a salvo! El refugio recibe apoyo solidario (+200 €, +9 Equilibrio).',
        it: 'Tregua raggiunta e testimone salvo! Il rifugio riceve una donazione (+200 €, +9 Equilibrio).',
        ar: 'نجحت الهدنة وتم إنقاذ الشاهد! يتلقى الملاذ تبرعاً تضامنياً (+200 €، +9 توازن).'
      },
      effects: { money: 200, energy: -14, worldBalance: 9 }
    },
    failure: {
      summary: {
        fr: 'La médiation dégénère : vous êtes bousculé en protégeant la porte et transporté à l’hôpital.',
        en: 'Mediation breaks down: you are injured shielding the doorway and rushed to the hospital.',
        es: 'La mediación fracasa: resultas herido protegiendo la puerta y te llevan al hospital.',
        it: 'La mediazione fallisce: resti ferito proteggendo la porta e vieni portato in ospedale.',
        ar: 'تنهار الوساطة: تُصاب أثناء حماية الباب ويتم نقلك إلى المستشفى.'
      },
      effects: { energy: -24, worldBalance: 2 },
      triggerLifeEvent: 'hospital_er'
    }
  },

  cult_fund_diversion: {
    id: 'cult_fund_diversion',
    title: {
      fr: 'Épreuve Emprise · Fausse Fondation & Collecte',
      en: 'Influence Trial · Shell Foundation & Fundraiser',
      es: 'Prueba Manipulación · Falsa Fundación',
      it: 'Prova Manipolazione · Falsa Fondazione',
      ar: 'اختبار التلاعب · مؤسسة وهمية وتبرعات'
    },
    steps: [
      {
        prompt: {
          fr: 'Un donateur méfiant demande à voir les comptes de votre « fondation caritative » devant 80 personnes.',
          en: 'A skeptical donor asks to see your "charity foundation" ledger in front of 80 people.',
          es: 'Un donante escéptico exige ver las cuentas ante 80 personas.',
          it: 'Un donatore scettico chiede i conti davanti a 80 persone.',
          ar: 'يطلب متبرع متشكك رؤية حسابات «مؤسستك الخيرية» أمام 80 شخصاً.'
        },
        options: [
          { ok: true, label: { fr: 'Retourner la salle par un discours émotionnel et exhiber le bilan maquillé', en: 'Sway the room with an emotional speech and present the doctored audit', es: 'Emocionar a la sala y mostrar el balance maquillado', it: 'Emozionare la sala e mostrare il bilancio truccato', ar: 'التأثير عاطفياً في الحضور وعرض التقرير المالي المزيّف' } },
          { ok: false, label: { fr: 'Reconnaître publiquement que la fondation est fictive', en: 'Admit publicly that the foundation is fake', es: 'Admitir en público que es falsa', it: 'Ammettere in pubblico che è falsa', ar: 'الاعتراف علناً بأن المؤسسة وهمية' } },
          { ok: false, label: { fr: 'Quitter la scène en courant avec la caisse', en: 'Grab the donation box and bolt offstage', es: 'Salir corriendo con la caja', it: 'Scappare dal palco con la cassa', ar: 'الهرب من المسرح مع صندوق التبرعات' } }
        ]
      },
      {
        prompt: {
          fr: 'La journaliste Clara filme la sortie des fonds vers un compte étranger.',
          en: 'Journalist Clara is filming the funds routing to a foreign account.',
          es: 'La periodista Clara graba la salida de fondos al extranjero.',
          it: 'La giornalista Clara filma il trasferimento all’estero.',
          ar: 'تصوّر الصحفية كلارا تحويل الأموال إلى حساب خارجي.'
        },
        options: [
          { ok: false, label: { fr: 'Lui montrer votre vrai passeport face caméra', en: 'Flash your real passport on camera', es: 'Mostrar tu pasaporte a cámara', it: 'Mostrare il passaporto in camera', ar: 'إظهار جواز سفرك الحقيقي أمام الكاميرا' } },
          { ok: true, label: { fr: 'Faire écran avec vos fidèles et transférer la collecte en crypto-bons', en: 'Use loyal followers as a screen and convert funds into vouchers', es: 'Usar a tus fieles de pantalla y mover el dinero en bonos', it: 'Usare i fedeli come scudo e spostare i fondi', ar: 'استخدام الأتباع كستار وتحويل التبرعات بسرعة عبر قسائم مشفّرة' } },
          { ok: false, label: { fr: 'Casser sa caméra devant la police municipale', en: 'Smash her camera in front of local police', es: 'Romper su cámara ante la policía', it: 'Rompere la telecamera davanti alla polizia', ar: 'تحطيم كاميرتها أمام الشرطة' } }
        ]
      },
      {
        prompt: {
          fr: 'Le comptable hésite à signer l’ordre de transfert vers Naples.',
          en: 'The accountant hesitates to sign the transfer order to Naples.',
          es: 'El contable duda antes de firmar el giro a Nápoles.',
          it: 'Il contabile esita a firmare il bonifico verso Napoli.',
          ar: 'يتردد المحاسب قبل توقيع أمر التحويل إلى نابولي.'
        },
        options: [
          { ok: true, label: { fr: 'Jouer sur sa culpabilité et lui promettre une place au cercle intérieur', en: 'Play on his loyalty and promise him a seat in the inner circle', es: 'Apelar a su lealtad y ofrecerle el círculo interno', it: 'Far leva sulla sua fedeltà promettendo il cerchio interno', ar: 'اللعب على ولائه ووعده بمكان في الدائرة المقربة' } },
          { ok: false, label: { fr: 'Signer de votre propre nom en lettres capitales', en: 'Sign your own real name in bold print', es: 'Firmar con tu nombre real', it: 'Firmare col tuo vero nome', ar: 'التوقيع باسمك الحقيقي بوضوح' } },
          { ok: false, label: { fr: 'Annuler toute l’opération et rendre l’argent', en: 'Cancel everything and refund the money', es: 'Cancelar todo y devolver el dinero', it: 'Annullare tutto e restituire i soldi', ar: 'إلغاء العملية بالكامل وإعادة الأموال' } }
        ]
      }
    ],
    success: {
      summary: {
        fr: 'Emprise totale ! La collecte est détournée sans soupçon et la foule vous acclame (+350 €, -9 Équilibre).',
        en: 'Total sway! The fundraiser is quietly diverted and the crowd cheers (+€350, -9 Balance).',
        es: '¡Control total! La colecta se desvía sin sospechas (+350 €, -9 Equilibrio).',
        it: 'Controllo totale! La raccolta viene deviata tra gli applausi (+350 €, -9 Equilibrio).',
        ar: 'سيطرة كاملة! تم تحويل التبرعات دون شبهة والجمهور يهتف لك (+350 €، -9 توازن).'
      },
      effects: { money: 350, energy: -15, worldBalance: -9 }
    },
    failure: {
      summary: {
        fr: 'Escroquerie démasquée en direct ! La brigade financière vous interpelle sur place.',
        en: 'Fraud exposed live! Financial police arrest you on the spot.',
        es: '¡Estafa descubierta en directo! La policía financiera te arresta.',
        it: 'Truffa smascherata dal vivo! La guardia di finanza ti arresta.',
        ar: 'انكشف الاحتيال على الهواء! تعتقلك الشرطة المالية فوراً.'
      },
      effects: { money: -120, energy: -18, worldBalance: 5 },
      triggerLifeEvent: 'prison_cell'
    }
  }
};

export function runTimedTrial({ containerEl, trialId, save, lang, isFilmMode = () => false, onComplete }) {
  const trial = TRIALS[trialId] || TRIALS.fire_rescue;
  const energy = save?.energy ?? 75;
  // Energy directly affects reaction time window
  const secondsPerStep = energy >= 70 ? 12 : energy >= 40 ? 9 : 6.5;

  let stepIdx = 0;
  let score = 0;
  let timerId = null;
  let timeLeft = secondsPerStep;

  function cleanupTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function finishTrial() {
    cleanupTimer();
    const passed = score >= 2;
    const outcome = passed ? trial.success : trial.failure;
    const summaryText = interpolateText(pickText(outcome.summary, lang), save);

    containerEl.innerHTML = `
      <div class="trial-card ${passed ? 'trial-success' : 'trial-fail'}">
        <div class="trial-header">
          <span class="camp-badge ${passed ? 'badge-good' : 'badge-evil'}">${passed ? t('trialPassed', lang) : t('trialFailed', lang)} · ${score}/3</span>
          <h3>${pickText(trial.title, lang)}</h3>
        </div>
        <p class="trial-summary">${escapeHtml(summaryText)}</p>
        <button id="btn-trial-continue" class="btn-primary" type="button">${t('continueGame', lang)}</button>
      </div>
    `;

    containerEl.querySelector('#btn-trial-continue').addEventListener('click', () => {
      onComplete({
        passed,
        score,
        effects: outcome.effects || {},
        triggerLifeEvent: outcome.triggerLifeEvent || null
      });
    });

    if (isFilmMode()) {
      setTimeout(() => {
        if (isFilmMode()) {
          containerEl.querySelector('#btn-trial-continue')?.click();
        }
      }, 1500);
    }
  }

  function renderStep() {
    cleanupTimer();
    if (stepIdx >= trial.steps.length) {
      finishTrial();
      return;
    }

    const step = trial.steps[stepIdx];
    timeLeft = secondsPerStep;

    containerEl.innerHTML = `
      <div class="trial-card">
        <div class="trial-header">
          <span class="episode-badge">${t('trialStep', lang)} ${stepIdx + 1}/3</span>
          <span class="trial-timer" id="trial-timer">${timeLeft.toFixed(1)}s</span>
        </div>
        <h3>${pickText(trial.title, lang)}</h3>
        <div class="trial-progress-track">
          <div id="trial-progress-fill" class="trial-progress-fill" style="width:100%"></div>
        </div>
        <p class="trial-prompt">${escapeHtml(interpolateText(pickText(step.prompt, lang), save))}</p>
        <div class="trial-options">
          ${step.options
            .map(
              (opt, idx) => `
            <button type="button" class="choice-btn trial-opt-btn" data-opt-idx="${idx}">
              <span class="choice-index">0${idx + 1}</span>
              <span class="choice-label">${escapeHtml(pickText(opt.label, lang))}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    const timerEl = containerEl.querySelector('#trial-timer');
    const fillEl = containerEl.querySelector('#trial-progress-fill');

    timerId = setInterval(() => {
      timeLeft = Math.max(0, timeLeft - 0.1);
      if (timerEl) timerEl.textContent = `${timeLeft.toFixed(1)}s`;
      if (fillEl) fillEl.style.width = `${(timeLeft / secondsPerStep) * 100}%`;
      if (timeLeft <= 0) {
        stepIdx += 1;
        renderStep();
      }
    }, 100);

    containerEl.querySelectorAll('.trial-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = step.options[Number(btn.dataset.optIdx)];
        if (chosen?.ok) score += 1;
        stepIdx += 1;
        renderStep();
      });
    });

    if (isFilmMode()) {
      const okIdx = Math.max(0, step.options.findIndex((o) => o.ok));
      const targetBtn = containerEl.querySelector(`[data-opt-idx="${okIdx}"]`);
      if (targetBtn) {
        targetBtn.classList.add('film-auto-target');
        setTimeout(() => {
          if (isFilmMode() && targetBtn.isConnected) targetBtn.click();
        }, 1200);
      }
    }
  }

  renderStep();
}
