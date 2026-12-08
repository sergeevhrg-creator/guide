import type { Lang } from "@/lib/i18n/lang";

export type ReturnContent = (typeof returnContent)[Lang];

export const returnContent = {
  en: {
    nav: {
      home: "Madeira Mosaic",
      tours: "Tours",
      guide: "Guide",
      pavel: "About Pavel",
      week: "The week",
      activities: "Activities",
      formats: "For whom",
      inquiry: "Ask about dates",
    },
    languages: "Russian · English · Belarusian",
    hero: {
      eyebrow: "A joyful seven-day family adventure on Madeira",
      title: "Madeira. A Return to What Matters",
      subtitle: "Seven days of joy, ocean, games and discoveries for the whole family",
      cta: "Ask about dates and the programme",
    },
    facts: [
      "Vivid impressions for children",
      "Adventures the whole family shares",
      "Swimming and the ocean every few days",
      "A comfortable pace for any age",
      "Real time for parents to rest",
      "A backup plan for rainy days, so no day is lost",
    ],
    host: {
      label: "Author and host",
      title: "Pavel Sergeev",
      paragraphs: [
        "Pavel lives on Madeira and leads the journey in Russian, Belarusian, English, French or Portuguese. He adapts each day to the family, the children’s energy and the island’s weather.",
        "The week is built for families with one or two children, including younger kids: swimming, games, gentle hikes and plenty of unhurried time.",
        "Age limits and any restrictions depend on the specific activity chosen and are always confirmed with the licensed partner before booking.",
      ],
    },
    week: {
      label: "The route",
      title: "Seven distinct days. One island story.",
      intro: "Open each day for its route, the family fun and a rainy-day alternative.",
    },
    days: [
      {
        title: "Meet the island",
        place: "Machico · the ocean · old town",
        body: "We walk through the old town and bay, share our first table, meet the group and start a family quest map with the first sticker.",
        joy: "Children paddle at the bay, chase the first sticker for the quest map, and everyone shares ice cream on the promenade.",
        weather:
          "If it rains, we swap the walk for the covered market in Funchal and a cosy welcome lunch.",
      },
      {
        title: "Feel the living ocean",
        place: "Machico or Caniçal · Atlantic",
        body: "A boat trip with a licensed partner to look for dolphins, whales, turtles and seabirds. Wild encounters are never guaranteed and depend entirely on the ocean.",
        joy: "The thrill of scanning the waves for dolphins, wind in your hair on deck, and a new stamp for the quest map.",
        weather:
          "In rough seas, the partner reschedules the trip and we visit the aquarium-style tide pools at Porto Moniz instead.",
      },
      {
        title: "Hear the ancient forest",
        place: "Ribeiro Frio · Laurissilva · Balcões",
        body: "We follow an easy levada path through the laurel forest, reach the Balcões viewpoint and visit the trout farm. Kids can lead the way and spot lizards, streams and hidden bridges.",
        joy: "Feeding the trout, spotting the best hiding places along the levada, and racing to the viewpoint first.",
        weather:
          "In heavy rain we shorten the walk and add extra time at the covered trout farm and a games café stop.",
      },
      {
        title: "Touch craftsmanship",
        place: "North coast · village workshop",
        body: "We visit a north-coast village, meet a local maker and try a hands-on craft together. The specific artisan and workshop are confirmed in advance by the partner.",
        joy: "Making something with your own hands to take home, plus a snack stop at a village café with an ocean view.",
        weather:
          "The workshop is indoors, so this day works well whatever the weather — we simply add a cosy board-game break.",
      },
      {
        title: "Choose your own adventure",
        place: "Madeira’s mountain paths and toboggan run",
        body: "We pick a family-friendly walk, a viewpoint picnic, or the famous wicker toboggan ride down from Monte, depending on the weather, official trail status and the group’s energy that morning.",
        joy: "Whooshing down the hill on the wicker toboggan and a picnic with a view over Funchal.",
        weather:
          "In poor weather we swap the toboggan and viewpoints for the Monte Palace Tropical Garden, which is largely sheltered.",
      },
      {
        title: "Taste the island’s history",
        place: "Porto da Cruz · Engenhos do Norte",
        body: "We trace sugar-cane history at the old mill. Partner permitting, adults taste Madeira rum or poncha while children enjoy citrus with honey. Then it’s beach time, optional surfing and a café stop.",
        joy: "Splashing in the waves at Porto da Cruz beach and trying a first surf lesson with soft boards for kids.",
        weather:
          "If the sea is too rough for the beach, we linger longer at the mill and finish the day at a heated pool.",
      },
      {
        title: "Gather the week’s harvest",
        place: "Vineyards above the Atlantic",
        body: "We learn how grapes are grown and Madeira wine is made. Vineyard and cellar visits require advance confirmation. Adults taste wine; children get grape juice and finish their sticker book together.",
        joy: "Picking grapes if the season allows, sipping grape juice like a toast, and completing the last page of the quest map with a final gold sticker.",
        weather:
          "If the vineyard is closed by weather, we do a wine-tasting-for-grown-ups and juice-tasting-for-kids at a covered cellar in Funchal.",
      },
    ],
    activities: {
      label: "Optional activities",
      title: "Pick your own family adventures",
      intro:
        "Beyond the daily programme, families can add age-appropriate activities. Age and safety requirements always depend on the specific activity and are confirmed with the licensed partner beforehand.",
      items: [
        {
          title: "Aquaparque Madeira",
          body: "Water slides and pools for a full day of family fun, suitable for most ages with lifeguards on site.",
        },
        {
          title: "Introduction to yachting",
          body: "A gentle sail with an experienced captain, a lovely way to see the coastline together as a family.",
        },
        {
          title: "Surfing",
          body: "Beginner lessons with soft boards and instructors used to teaching children and parents alike.",
        },
        {
          title: "SUP and paddleboarding",
          body: "Calm-water paddling sessions, a relaxed way for kids and adults to get out on the ocean.",
        },
        {
          title: "Golf at Santo da Serra",
          body: "A scenic course above the clouds, with options for a taster session for older children and parents.",
        },
        {
          title: "Canyoning",
          body: "An exciting descent through waterfalls and pools — offered strictly only once age, height and skill level are confirmed by the licensed partner.",
        },
      ],
    },
    parentsCorner: {
      label: "Time for parents",
      title: "Places to swim, breathe and simply sit down",
      body: "Parents remain responsible for their children at all times, and calm pauses are simply built into the natural rhythm of the family day — a swim together at Porto da Cruz or Ponta Delgada, a slow lunch by the ocean in Machico, a quiet coffee on a village terrace with a view. Parents remain responsible for their children throughout the journey. Pavel curates and coordinates a comfortable family itinerary, while specialized activities are conducted by licensed partners according to their safety protocols.",
    },
    formats: {
      label: "Family variations",
      title: "The same island, tailored to your family",
      items: [
        {
          title: "A family with a small child",
          body: "Shorter walks, more beach and pool time, and a pace that leaves room for naps and unplanned discoveries.",
        },
        {
          title: "A family with two children of different ages",
          body: "Activities that flex between them — an older child can try surfing while a younger one paddles nearby, and everyone regroups for meals and the quest map.",
        },
        {
          title: "Parents who need a proper rest",
          body: "Unhurried stretches of the day — beach time, a long lunch, a short easy walk — planned so parents can swim, read or do nothing while staying with their children.",
        },
      ],
    },
    keepsakes: {
      label: "After the journey",
      title: "What you take home",
      body: "A playful family memory map fills up with photos, stickers and stamps collected each day — a children’s quest as much as a keepsake. On the final day, everyone adds their last sticker and picks a favourite memory to keep.",
    },
    boundaries: {
      label: "Care",
      title: "Your pace and your comfort",
      body: "Choose a calmer pace on any day, skip an activity, or ask for a longer rest stop — the programme flexes to the family. Photos and video are made only with consent. Family time and downtime are always respected.",
    },
    notice: {
      title: "Important before you inquire",
      body: "This is a preliminary description of an author-led programme, not an automatic booking. Accommodation, flights, meals, tastings, tickets, sea trips and third-party services are not included unless explicitly stated. Every activity depends on weather, official trail access and partner confirmation. Age limits and safety restrictions for specific activities are set and confirmed by the licensed partner before booking.",
    },
    form: {
      label: "Inquiry only",
      title: "Ask about dates and the programme",
      intro:
        "Tell Pavel who is travelling and when. This form does not take payment or confirm a booking.",
      fields: {
        name: "Name",
        contact: "Email, WhatsApp or Telegram",
        dates: "Preferred dates",
        guests: "Who is travelling?",
        note: "What matters to you on this journey?",
      },
      placeholders: {
        name: "Your name",
        contact: "How Pavel can reach you",
        dates: "For example, 12–19 October",
        guests: "Family; children’s ages",
        note: "A few sentences are enough",
      },
      submit: "Send an inquiry",
      successTitle: "Your inquiry is noted",
      successBody:
        "This is a visual prototype, so nothing has been sent. The final site will let Pavel reply personally.",
      reset: "Write another inquiry",
    },
    footer: "Madeira Mosaic · Private tours and journeys across Madeira",
  },
  de: {
    nav: {
      home: "Madeira Mosaic",
      tours: "Touren",
      guide: "Reiseführer",
      pavel: "Über Pavel",
      week: "Die Woche",
      activities: "Aktivitäten",
      formats: "Für wen",
      inquiry: "Nach Terminen fragen",
    },
    languages: "Englisch · Russisch · Belarussisch",
    hero: {
      eyebrow: "Ein fröhliches siebentägiges Familienabenteuer auf Madeira",
      title: "Madeira. Zurück zum Wesentlichen",
      subtitle: "Sieben Tage voller Freude, Ozean, Spiele und Entdeckungen für die ganze Familie",
      cta: "Nach Terminen und Programm fragen",
    },
    facts: [
      "Lebhafte Eindrücke für Kinder",
      "Abenteuer, die die ganze Familie teilt",
      "Alle paar Tage Baden und Ozean",
      "Ein angenehmes Tempo für jedes Alter",
      "Echte Erholung für die Eltern",
      "Ein Plan B für Regentage, damit kein Tag verloren geht",
    ],
    host: {
      label: "Autor und Gastgeber",
      title: "Pavel Sergeev",
      paragraphs: [
        "Pavel lebt auf Madeira und begleitet die Reise auf Englisch, Französisch, Portugiesisch, Russisch oder Belarussisch; deutschsprachige Familien begleitet er auf Englisch. Er passt jeden Tag an die Familie, die Energie der Kinder und das Wetter auf der Insel an.",
        "Die Woche ist für Familien mit einem oder zwei Kindern gedacht, auch mit jüngeren: Baden, Spiele, leichte Wanderungen und viel Zeit ohne Eile.",
        "Altersgrenzen und Einschränkungen hängen von der jeweiligen Aktivität ab und werden vor der Buchung immer mit dem lizenzierten Partner bestätigt.",
      ],
    },
    week: {
      label: "Die Route",
      title: "Sieben verschiedene Tage. Eine Inselgeschichte.",
      intro: "Öffnen Sie jeden Tag für die Route, den Familienspaß und eine Alternative bei Regen.",
    },
    days: [
      {
        title: "Die Insel kennenlernen",
        place: "Machico · der Ozean · Altstadt",
        body: "Wir spazieren durch Altstadt und Bucht, sitzen zum ersten Mal gemeinsam am Tisch, lernen die Gruppe kennen und beginnen eine Familien-Schatzkarte mit dem ersten Sticker.",
        joy: "Die Kinder planschen in der Bucht, jagen den ersten Sticker für die Schatzkarte, und alle teilen sich ein Eis auf der Promenade.",
        weather:
          "Bei Regen tauschen wir den Spaziergang gegen die Markthalle in Funchal und ein gemütliches Willkommensessen.",
      },
      {
        title: "Den lebendigen Ozean spüren",
        place: "Machico oder Caniçal · Atlantik",
        body: "Eine Bootsfahrt mit einem lizenzierten Partner auf der Suche nach Delfinen, Walen, Schildkröten und Seevögeln. Begegnungen mit Wildtieren sind nie garantiert und hängen ganz vom Ozean ab.",
        joy: "Die Spannung beim Absuchen der Wellen nach Delfinen, Wind in den Haaren an Deck und ein neuer Stempel für die Schatzkarte.",
        weather:
          "Bei rauer See verschiebt der Partner die Fahrt, und wir besuchen stattdessen die aquariumartigen Gezeitenbecken in Porto Moniz.",
      },
      {
        title: "Den uralten Wald hören",
        place: "Ribeiro Frio · Laurissilva · Balcões",
        body: "Wir folgen einem leichten Levada-Weg durch den Lorbeerwald, erreichen den Aussichtspunkt Balcões und besuchen die Forellenzucht. Die Kinder dürfen vorangehen und Eidechsen, Bäche und versteckte Brücken entdecken.",
        joy: "Die Forellen füttern, die besten Verstecke entlang der Levada finden und um die Wette zum Aussichtspunkt laufen.",
        weather:
          "Bei starkem Regen verkürzen wir den Weg und bleiben länger bei der überdachten Forellenzucht, dazu ein Halt in einem Spielecafé.",
      },
      {
        title: "Handwerk berühren",
        place: "Nordküste · Dorfwerkstatt",
        body: "Wir besuchen ein Dorf an der Nordküste, lernen einen Handwerker kennen und probieren gemeinsam ein Handwerk aus. Handwerker und Werkstatt werden vom Partner im Voraus bestätigt.",
        joy: "Etwas mit eigenen Händen machen und mit nach Hause nehmen, dazu ein Snack in einem Dorfcafé mit Meerblick.",
        weather:
          "Die Werkstatt ist drinnen, dieser Tag funktioniert also bei jedem Wetter — wir ergänzen einfach eine gemütliche Brettspielpause.",
      },
      {
        title: "Das eigene Abenteuer wählen",
        place: "Madeiras Bergpfade und die Korbschlittenfahrt",
        body: "Je nach Wetter, offiziellem Wegstatus und Energie der Gruppe an diesem Morgen wählen wir eine familienfreundliche Wanderung, ein Picknick am Aussichtspunkt oder die berühmte Korbschlittenfahrt vom Monte hinunter.",
        joy: "Im Korbschlitten den Hang hinuntersausen und ein Picknick mit Blick über Funchal.",
        weather:
          "Bei schlechtem Wetter tauschen wir Schlitten und Aussichtspunkte gegen den Tropengarten Monte Palace, der größtenteils geschützt ist.",
      },
      {
        title: "Die Geschichte der Insel schmecken",
        place: "Porto da Cruz · Engenhos do Norte",
        body: "Wir verfolgen die Geschichte des Zuckerrohrs in der alten Mühle. Wenn der Partner es erlaubt, probieren Erwachsene Madeira-Rum oder Poncha, Kinder Zitrusfrüchte mit Honig. Dann ist Strandzeit, auf Wunsch Surfen und ein Café-Stopp.",
        joy: "In den Wellen am Strand von Porto da Cruz planschen und eine erste Surfstunde mit Softboards für Kinder.",
        weather:
          "Ist das Meer zu rau für den Strand, bleiben wir länger in der Mühle und beenden den Tag in einem beheizten Pool.",
      },
      {
        title: "Die Ernte der Woche einbringen",
        place: "Weinberge über dem Atlantik",
        body: "Wir erfahren, wie Trauben angebaut werden und Madeirawein entsteht. Besuche in Weinberg und Keller müssen im Voraus bestätigt werden. Erwachsene probieren Wein; Kinder bekommen Traubensaft und füllen gemeinsam ihr Stickerheft fertig.",
        joy: "Trauben pflücken, wenn die Saison es erlaubt, mit Traubensaft anstoßen und die letzte Seite der Schatzkarte mit einem goldenen Sticker abschließen.",
        weather:
          "Ist der Weinberg wegen des Wetters geschlossen, gibt es eine Weinprobe für Erwachsene und eine Saftprobe für Kinder in einem überdachten Keller in Funchal.",
      },
    ],
    activities: {
      label: "Optionale Aktivitäten",
      title: "Wählen Sie Ihre eigenen Familienabenteuer",
      intro:
        "Über das Tagesprogramm hinaus können Familien altersgerechte Aktivitäten hinzufügen. Alters- und Sicherheitsvoraussetzungen hängen immer von der jeweiligen Aktivität ab und werden vorab mit dem lizenzierten Partner bestätigt.",
      items: [
        {
          title: "Aquaparque Madeira",
          body: "Wasserrutschen und Becken für einen ganzen Tag Familienspaß, für die meisten Altersstufen geeignet, mit Rettungsschwimmern vor Ort.",
        },
        {
          title: "Einführung ins Segeln",
          body: "Ein sanfter Segeltörn mit einem erfahrenen Kapitän — eine schöne Art, die Küste gemeinsam als Familie zu sehen.",
        },
        {
          title: "Surfen",
          body: "Anfängerstunden mit Softboards und Lehrern, die es gewohnt sind, Kinder wie Eltern zu unterrichten.",
        },
        {
          title: "SUP und Stand-up-Paddling",
          body: "Paddeln auf ruhigem Wasser — eine entspannte Art für Kinder und Erwachsene, aufs Meer hinauszukommen.",
        },
        {
          title: "Golf in Santo da Serra",
          body: "Ein malerischer Platz über den Wolken, mit Schnupperstunden für ältere Kinder und Eltern.",
        },
        {
          title: "Canyoning",
          body: "Ein spannender Abstieg durch Wasserfälle und Becken — nur angeboten, wenn Alter, Größe und Können vom lizenzierten Partner bestätigt sind.",
        },
      ],
    },
    parentsCorner: {
      label: "Zeit für Eltern",
      title: "Orte zum Schwimmen, Durchatmen und einfach Sitzen",
      body: "Eltern bleiben jederzeit für ihre Kinder verantwortlich, und ruhige Pausen sind einfach in den natürlichen Rhythmus des Familientages eingebaut — gemeinsam baden in Porto da Cruz oder Ponta Delgada, ein langes Mittagessen am Meer in Machico, ein ruhiger Kaffee auf einer Dorfterrasse mit Aussicht. Eltern bleiben während der ganzen Reise für ihre Kinder verantwortlich. Pavel stellt einen angenehmen Familienplan zusammen und koordiniert ihn, spezielle Aktivitäten führen lizenzierte Partner nach ihren Sicherheitsregeln durch.",
    },
    formats: {
      label: "Familienvarianten",
      title: "Dieselbe Insel, zugeschnitten auf Ihre Familie",
      items: [
        {
          title: "Eine Familie mit kleinem Kind",
          body: "Kürzere Wege, mehr Zeit an Strand und Pool und ein Tempo, das Raum für Mittagsschlaf und ungeplante Entdeckungen lässt.",
        },
        {
          title: "Eine Familie mit zwei Kindern unterschiedlichen Alters",
          body: "Aktivitäten, die sich anpassen — das ältere Kind probiert Surfen, während das jüngere in der Nähe planscht, und alle treffen sich zum Essen und zur Schatzkarte.",
        },
        {
          title: "Eltern, die echte Erholung brauchen",
          body: "Ruhige Abschnitte des Tages — Strandzeit, ein langes Mittagessen, ein kurzer leichter Spaziergang — so geplant, dass Eltern schwimmen, lesen oder nichts tun können und trotzdem bei ihren Kindern sind.",
        },
      ],
    },
    keepsakes: {
      label: "Nach der Reise",
      title: "Was Sie mit nach Hause nehmen",
      body: "Eine verspielte Familien-Erinnerungskarte füllt sich mit Fotos, Stickern und Stempeln aus jedem Tag — eine Schatzsuche für Kinder und zugleich ein Andenken. Am letzten Tag klebt jeder seinen letzten Sticker ein und wählt eine Lieblingserinnerung.",
    },
    boundaries: {
      label: "Fürsorge",
      title: "Ihr Tempo und Ihr Wohlbefinden",
      body: "Wählen Sie an jedem Tag ein ruhigeres Tempo, lassen Sie eine Aktivität aus oder bitten Sie um eine längere Pause — das Programm passt sich der Familie an. Fotos und Videos entstehen nur mit Zustimmung. Familienzeit und Ruhezeiten werden immer respektiert.",
    },
    notice: {
      title: "Wichtig vor Ihrer Anfrage",
      body: "Dies ist eine vorläufige Beschreibung eines Autorenprogramms, keine automatische Buchung. Unterkunft, Flüge, Mahlzeiten, Verkostungen, Tickets, Bootsfahrten und Leistungen Dritter sind nicht enthalten, sofern nicht ausdrücklich angegeben. Jede Aktivität hängt von Wetter, offiziellem Wegzugang und der Bestätigung durch Partner ab. Altersgrenzen und Sicherheitsauflagen für einzelne Aktivitäten legt der lizenzierte Partner fest und bestätigt sie vor der Buchung.",
    },
    form: {
      label: "Nur Anfrage",
      title: "Nach Terminen und Programm fragen",
      intro:
        "Sagen Sie Pavel, wer wann reist. Dieses Formular nimmt keine Zahlung entgegen und bestätigt keine Buchung.",
      fields: {
        name: "Name",
        contact: "E-Mail, WhatsApp oder Telegram",
        dates: "Wunschtermine",
        guests: "Wer reist?",
        note: "Was ist Ihnen bei dieser Reise wichtig?",
      },
      placeholders: {
        name: "Ihr Name",
        contact: "Wie Pavel Sie erreichen kann",
        dates: "Zum Beispiel 12.–19. Oktober",
        guests: "Familie; Alter der Kinder",
        note: "Ein paar Sätze genügen",
      },
      submit: "Anfrage senden",
      successTitle: "Ihre Anfrage ist notiert",
      successBody:
        "Dies ist ein visueller Prototyp, es wurde also nichts gesendet. Auf der fertigen Website antwortet Pavel persönlich.",
      reset: "Weitere Anfrage schreiben",
    },
    footer: "Madeira Mosaic · Private Touren und Reisen auf Madeira",
  },
  fr: {
    nav: {
      home: "Madeira Mosaic",
      tours: "Excursions",
      guide: "Guide",
      pavel: "À propos de Pavel",
      week: "La semaine",
      activities: "Activités",
      formats: "Pour qui",
      inquiry: "Demander les dates",
    },
    languages: "Français · Anglais · Russe · Biélorusse",
    hero: {
      eyebrow: "Une joyeuse aventure familiale de sept jours à Madère",
      title: "Madère. Revenir à l’essentiel",
      subtitle: "Sept jours de joie, d’océan, de jeux et de découvertes pour toute la famille",
      cta: "Demander les dates et le programme",
    },
    facts: [
      "Des impressions fortes pour les enfants",
      "Des aventures partagées par toute la famille",
      "Baignade et océan tous les deux ou trois jours",
      "Un rythme confortable pour tous les âges",
      "Un vrai repos pour les parents",
      "Un plan B pour les jours de pluie, pour ne perdre aucune journée",
    ],
    host: {
      label: "Auteur et hôte",
      title: "Pavel Sergeev",
      paragraphs: [
        "Pavel vit à Madère et accompagne le voyage en français, anglais, portugais, russe ou biélorusse. Il adapte chaque journée à la famille, à l’énergie des enfants et à la météo de l’île.",
        "La semaine est pensée pour les familles avec un ou deux enfants, y compris les plus jeunes : baignade, jeux, randonnées faciles et beaucoup de temps sans se presser.",
        "Les limites d’âge et les éventuelles restrictions dépendent de l’activité choisie et sont toujours confirmées avec le partenaire agréé avant la réservation.",
      ],
    },
    week: {
      label: "L’itinéraire",
      title: "Sept journées différentes. Une seule histoire de l’île.",
      intro:
        "Ouvrez chaque journée pour voir l’itinéraire, les plaisirs en famille et l’alternative en cas de pluie.",
    },
    days: [
      {
        title: "Faire connaissance avec l’île",
        place: "Machico · l’océan · vieille ville",
        body: "Nous flânons dans la vieille ville et la baie, partageons notre premier repas, faisons connaissance avec le groupe et commençons une carte de quête familiale avec le premier autocollant.",
        joy: "Les enfants barbotent dans la baie, courent après le premier autocollant de la carte, et tout le monde partage une glace sur la promenade.",
        weather:
          "S’il pleut, nous remplaçons la promenade par le marché couvert de Funchal et un déjeuner d’accueil chaleureux.",
      },
      {
        title: "Sentir l’océan vivant",
        place: "Machico ou Caniçal · Atlantique",
        body: "Une sortie en bateau avec un partenaire agréé à la recherche de dauphins, de baleines, de tortues et d’oiseaux marins. Les rencontres ne sont jamais garanties et dépendent entièrement de l’océan.",
        joy: "Le frisson de scruter les vagues à la recherche des dauphins, le vent dans les cheveux sur le pont, et un nouveau tampon pour la carte.",
        weather:
          "Par mer agitée, le partenaire reporte la sortie et nous visitons plutôt les bassins naturels de Porto Moniz, comme un aquarium à ciel ouvert.",
      },
      {
        title: "Écouter la forêt ancienne",
        place: "Ribeiro Frio · Laurissilva · Balcões",
        body: "Nous suivons un sentier de levada facile à travers la forêt de lauriers, atteignons le belvédère de Balcões et visitons la pisciculture de truites. Les enfants peuvent ouvrir la marche et repérer lézards, ruisseaux et ponts cachés.",
        joy: "Nourrir les truites, dénicher les meilleures cachettes le long de la levada et faire la course jusqu’au belvédère.",
        weather:
          "Sous une forte pluie, nous raccourcissons la marche et restons plus longtemps à la pisciculture couverte, avec une halte dans un café-jeux.",
      },
      {
        title: "Toucher l’artisanat",
        place: "Côte nord · atelier de village",
        body: "Nous visitons un village de la côte nord, rencontrons un artisan local et essayons ensemble un savoir-faire. L’artisan et l’atelier sont confirmés à l’avance par le partenaire.",
        joy: "Fabriquer quelque chose de ses mains à rapporter à la maison, avec un goûter dans un café de village avec vue sur l’océan.",
        weather:
          "L’atelier est en intérieur : cette journée fonctionne par tous les temps — nous ajoutons simplement une pause jeux de société.",
      },
      {
        title: "Choisir son aventure",
        place: "Sentiers de montagne et luge en osier de Madère",
        body: "Selon la météo, le statut officiel des sentiers et l’énergie du groupe ce matin-là, nous choisissons une marche adaptée aux familles, un pique-nique au belvédère ou la célèbre descente en luge d’osier depuis le Monte.",
        joy: "Dévaler la colline dans la luge en osier et pique-niquer avec vue sur Funchal.",
        weather:
          "Par mauvais temps, nous remplaçons la luge et les belvédères par le jardin tropical du Monte Palace, en grande partie abrité.",
      },
      {
        title: "Goûter l’histoire de l’île",
        place: "Porto da Cruz · Engenhos do Norte",
        body: "Nous retraçons l’histoire de la canne à sucre à l’ancienne distillerie. Si le partenaire le permet, les adultes goûtent le rhum de Madère ou la poncha, et les enfants des agrumes au miel. Ensuite, plage, surf facultatif et pause café.",
        joy: "S’éclabousser dans les vagues de la plage de Porto da Cruz et essayer un premier cours de surf avec des planches en mousse pour les enfants.",
        weather:
          "Si la mer est trop agitée pour la plage, nous restons plus longtemps à la distillerie et terminons la journée dans une piscine chauffée.",
      },
      {
        title: "Récolter les fruits de la semaine",
        place: "Vignobles au-dessus de l’Atlantique",
        body: "Nous découvrons comment on cultive le raisin et comment naît le vin de Madère. Les visites du vignoble et du chai doivent être confirmées à l’avance. Les adultes dégustent le vin ; les enfants ont du jus de raisin et terminent ensemble leur cahier d’autocollants.",
        joy: "Cueillir du raisin si la saison le permet, trinquer au jus de raisin et compléter la dernière page de la carte avec un autocollant doré.",
        weather:
          "Si le vignoble est fermé à cause de la météo, nous faisons une dégustation de vin pour les grands et de jus pour les petits dans un chai couvert à Funchal.",
      },
    ],
    activities: {
      label: "Activités facultatives",
      title: "Choisissez vos propres aventures en famille",
      intro:
        "En plus du programme quotidien, les familles peuvent ajouter des activités adaptées à l’âge des enfants. Les conditions d’âge et de sécurité dépendent toujours de l’activité et sont confirmées au préalable avec le partenaire agréé.",
      items: [
        {
          title: "Aquaparque Madeira",
          body: "Toboggans et piscines pour une journée complète de plaisir en famille, adaptés à la plupart des âges, avec maîtres-nageurs sur place.",
        },
        {
          title: "Initiation à la voile",
          body: "Une navigation douce avec un capitaine expérimenté, une belle façon de découvrir la côte en famille.",
        },
        {
          title: "Surf",
          body: "Cours pour débutants avec planches en mousse et moniteurs habitués à enseigner aux enfants comme aux parents.",
        },
        {
          title: "SUP et paddle",
          body: "Des sessions de paddle en eau calme, une façon détendue pour petits et grands d’aller sur l’océan.",
        },
        {
          title: "Golf à Santo da Serra",
          body: "Un parcours panoramique au-dessus des nuages, avec des séances d’initiation pour les grands enfants et les parents.",
        },
        {
          title: "Canyoning",
          body: "Une descente palpitante entre cascades et vasques — proposée uniquement une fois l’âge, la taille et le niveau confirmés par le partenaire agréé.",
        },
      ],
    },
    parentsCorner: {
      label: "Du temps pour les parents",
      title: "Des lieux pour nager, respirer et simplement s’asseoir",
      body: "Les parents restent responsables de leurs enfants à tout moment, et les pauses au calme font simplement partie du rythme naturel de la journée en famille — une baignade ensemble à Porto da Cruz ou à Ponta Delgada, un long déjeuner au bord de l’océan à Machico, un café tranquille sur une terrasse de village avec vue. Les parents restent responsables de leurs enfants pendant tout le voyage. Pavel conçoit et coordonne un itinéraire familial confortable, tandis que les activités spécialisées sont encadrées par des partenaires agréés selon leurs règles de sécurité.",
    },
    formats: {
      label: "Variantes en famille",
      title: "La même île, adaptée à votre famille",
      items: [
        {
          title: "Une famille avec un jeune enfant",
          body: "Des marches plus courtes, plus de temps à la plage et à la piscine, et un rythme qui laisse place à la sieste et aux découvertes imprévues.",
        },
        {
          title: "Une famille avec deux enfants d’âges différents",
          body: "Des activités qui s’adaptent — l’aîné peut essayer le surf pendant que le plus jeune barbote à côté, et tout le monde se retrouve pour les repas et la carte de quête.",
        },
        {
          title: "Des parents qui ont besoin d’un vrai repos",
          body: "Des moments sans hâte — plage, long déjeuner, courte marche facile — prévus pour que les parents puissent nager, lire ou ne rien faire tout en restant avec leurs enfants.",
        },
      ],
    },
    keepsakes: {
      label: "Après le voyage",
      title: "Ce que vous rapportez",
      body: "Une carte-souvenir ludique se remplit chaque jour de photos, d’autocollants et de tampons — une chasse au trésor pour les enfants autant qu’un souvenir. Le dernier jour, chacun colle son dernier autocollant et choisit son souvenir préféré.",
    },
    boundaries: {
      label: "Attention",
      title: "Votre rythme et votre confort",
      body: "Choisissez un rythme plus calme n’importe quel jour, sautez une activité ou demandez une pause plus longue — le programme s’adapte à la famille. Photos et vidéos uniquement avec votre accord. Le temps en famille et les moments de repos sont toujours respectés.",
    },
    notice: {
      title: "Important avant votre demande",
      body: "Il s’agit d’une description préliminaire d’un programme d’auteur, et non d’une réservation automatique. Hébergement, vols, repas, dégustations, billets, sorties en mer et services de tiers ne sont pas inclus sauf mention expresse. Chaque activité dépend de la météo, de l’accès officiel aux sentiers et de la confirmation des partenaires. Les limites d’âge et les règles de sécurité des activités sont fixées et confirmées par le partenaire agréé avant la réservation.",
    },
    form: {
      label: "Demande uniquement",
      title: "Demander les dates et le programme",
      intro:
        "Dites à Pavel qui voyage et quand. Ce formulaire ne prend aucun paiement et ne confirme aucune réservation.",
      fields: {
        name: "Nom",
        contact: "E-mail, WhatsApp ou Telegram",
        dates: "Dates souhaitées",
        guests: "Qui voyage ?",
        note: "Qu’est-ce qui compte pour vous dans ce voyage ?",
      },
      placeholders: {
        name: "Votre nom",
        contact: "Comment Pavel peut vous joindre",
        dates: "Par exemple, 12–19 octobre",
        guests: "Famille ; âge des enfants",
        note: "Quelques phrases suffisent",
      },
      submit: "Envoyer une demande",
      successTitle: "Votre demande est notée",
      successBody:
        "Ceci est un prototype visuel, rien n’a donc été envoyé. Sur le site final, Pavel répondra personnellement.",
      reset: "Écrire une autre demande",
    },
    footer: "Madeira Mosaic · Excursions et voyages privés à Madère",
  },
  ru: {
    nav: {
      home: "Мозаика Мадейры",
      tours: "Экскурсии",
      guide: "Гид",
      pavel: "О Павле",
      week: "Семь дней",
      activities: "Активности",
      formats: "Для кого",
      inquiry: "Узнать даты",
    },
    languages: "Русский · English · Беларуская",
    hero: {
      eyebrow: "Радостное семейное приключение на Мадейре на семь дней",
      title: "Мадейра. Вернуться к главному",
      subtitle: "Семь дней радости, океана, игр и открытий для всей семьи",
      cta: "Узнать даты и программу",
    },
    facts: [
      "Яркие впечатления для детей",
      "Приключения, которые семья переживает вместе",
      "Купание и океан почти каждый день",
      "Комфортный темп для любого возраста",
      "Настоящее время для отдыха родителей",
      "Запасной план на случай дождя — ни один день не пропадёт",
    ],
    host: {
      label: "Автор и ведущий",
      title: "Павел Сергеев",
      paragraphs: [
        "Павел живёт на Мадейре и проводит путешествие на русском, белорусском, английском, французском или португальском. Каждый день он адаптирует под семью, силы детей и погоду на острове.",
        "Неделя создана для семей с одним или двумя детьми, включая совсем маленьких: купание, игры, лёгкие прогулки и много неспешного времени.",
        "Возрастные ограничения и требования зависят от конкретной активности и всегда подтверждаются лицензированным партнёром до бронирования.",
      ],
    },
    week: {
      label: "Маршрут",
      title: "Семь разных дней. Одна история острова.",
      intro:
        "Откройте день, чтобы увидеть маршрут, семейную радость дня и запасной план на случай дождя.",
    },
    days: [
      {
        title: "Встретиться с островом",
        place: "Машику · океан · старый город",
        body: "Гуляем по старинному городу и бухте, собираемся за первым общим столом, знакомимся с группой и начинаем семейную карту квеста с первым стикером.",
        joy: "Дети плещутся у бухты, ловят первый стикер для карты квеста, а вечером всей семьёй едим мороженое на набережной.",
        weather:
          "Если пойдёт дождь, гуляем по крытому рынку в Фуншале и устраиваем уютный приветственный обед.",
      },
      {
        title: "Почувствовать живой океан",
        place: "Машику или Канисал · Атлантика",
        body: "Выходим в море с лицензированным партнёром и наблюдаем за дельфинами, китами, черепахами и морскими птицами. Встреча с дикими животными не гарантируется и полностью зависит от океана.",
        joy: "Азарт высматривать дельфинов среди волн, ветер на палубе и новый штамп для карты квеста.",
        weather:
          "Если море неспокойно, партнёр переносит выход, а мы едем к природным бассейнам Порту-Мониш.",
      },
      {
        title: "Услышать древний лес",
        place: "Рибейру-Фриу · лаурисильва · Балкойш",
        body: "Идём по несложной леваде через лавровый лес, выходим к смотровой Балкойш и заходим на форелевое хозяйство. Дети сами могут вести маршрут и искать ящериц, ручьи и спрятанные мостики.",
        joy: "Кормить форель, искать лучшие укрытия вдоль левады и наперегонки бежать к смотровой площадке.",
        weather:
          "В сильный дождь сокращаем прогулку и добавляем время на крытом форелевом хозяйстве и в кафе с настольными играми.",
      },
      {
        title: "Прикоснуться к мастерству",
        place: "Север острова · деревенская мастерская",
        body: "Заезжаем в деревню на севере острова, встречаемся с местным мастером и вместе пробуем ремесло своими руками. Конкретный мастер и формат мастер-класса заранее подтверждаются партнёром.",
        joy: "Сделать своими руками что-то на память и перекусить в деревенском кафе с видом на океан.",
        weather:
          "Мастерская находится в помещении, поэтому день проходит в любую погоду — просто добавляем уютную паузу с настольными играми.",
      },
      {
        title: "Выбрать своё приключение",
        place: "Горные тропы Мадейры и знаменитые санки-корзины",
        body: "Выбираем семейную прогулку, пикник со смотровой площадки или спуск на плетёных санках от Монте — в зависимости от погоды, официального статуса троп и сил группы этим утром.",
        joy: "Прокатиться с ветерком на плетёных санках и устроить пикник с видом на Фуншал.",
        weather:
          "В плохую погоду заменяем санки и смотровые на тропический сад Монте Палас, который в основном защищён от дождя.",
      },
      {
        title: "Попробовать историю острова",
        place: "Порту-да-Круш · Engenhos do Norte",
        body: "Знакомимся с историей сахарного тростника на старой фабрике. При подтверждении партнёром взрослые пробуют мадейрский ром или поншу, дети — цитрус с мёдом. Затем пляж, серфинг по желанию и время в кафе.",
        joy: "Плескаться в волнах на пляже Порту-да-Круш и попробовать первый урок сёрфинга на мягкой доске для детей.",
        weather:
          "Если море слишком неспокойно для пляжа, дольше остаёмся на фабрике и завершаем день в бассейне с подогревом.",
      },
      {
        title: "Собрать урожай недели",
        place: "Виноградники над Атлантикой",
        body: "Узнаём, как выращивают виноград и производят мадеру. Посещение виноградника и погреба требует предварительного подтверждения. Взрослым — дегустация, детям — виноградный сок, и вместе заполняем последнюю страницу карты квеста.",
        joy: "Собрать гроздь винограда, если позволит сезон, чокнуться виноградным соком как взрослые и наклеить финальный золотой стикер на карту квеста.",
        weather:
          "Если виноградник закрыт из-за погоды, устраиваем дегустацию вина для взрослых и сока для детей в крытом погребе в Фуншале.",
      },
    ],
    activities: {
      label: "Дополнительные активности",
      title: "Выберите свои семейные приключения",
      intro:
        "Помимо ежедневной программы, семьи могут добавить активности по возрасту. Возрастные и требования безопасности всегда зависят от конкретной активности и подтверждаются лицензированным партнёром заранее.",
      items: [
        {
          title: "Аквапарк Мадейры",
          body: "Горки и бассейны для целого дня семейного веселья, подходит большинству возрастов, на месте есть спасатели.",
        },
        {
          title: "Знакомство с яхтингом",
          body: "Спокойный выход под парусом с опытным капитаном — приятный способ вместе увидеть побережье.",
        },
        {
          title: "Сёрфинг",
          body: "Уроки для начинающих на мягких досках с инструкторами, привыкшими работать и с детьми, и со взрослыми.",
        },
        {
          title: "SUP и гребля на доске",
          body: "Спокойное катание на воде — расслабленный способ для детей и взрослых выйти в океан.",
        },
        {
          title: "Гольф в Санту-да-Серра",
          body: "Живописное поле над облаками, с пробным занятием для детей постарше и родителей.",
        },
        {
          title: "Каньонинг",
          body: "Захватывающий спуск через водопады и природные бассейны — только после подтверждения возраста, роста и уровня подготовки лицензированным партнёром.",
        },
      ],
    },
    parentsCorner: {
      label: "Время для родителей",
      title: "Места, где можно поплавать, выдохнуть и просто присесть",
      body: "Родители несут постоянную ответственность за своих детей, а паузы и спокойный отдых встроены в естественный ритм семейного дня — совместное купание в Порту-да-Круш или Понта-Делгада, неспешный обед у океана в Машику, тихий кофе на террасе деревенского кафе с видом. Родители остаются ответственными за детей на протяжении всей поездки. Павел продумывает и координирует комфортный семейный маршрут, а специализированные занятия проводят лицензированные партнёры по своим протоколам безопасности.",
    },
    formats: {
      label: "Семейные варианты",
      title: "Один остров — под вашу семью",
      items: [
        {
          title: "Семья с маленьким ребёнком",
          body: "Более короткие прогулки, больше времени у пляжа и бассейна, темп, оставляющий место для сна и незапланированных открытий.",
        },
        {
          title: "Семья с двумя детьми разного возраста",
          body: "Активности гибко подстраиваются: старший ребёнок пробует сёрфинг, младший плещется рядом, а на обедах и в карте квеста снова собираются все вместе.",
        },
        {
          title: "Родителям, которым нужен настоящий отдых",
          body: "Неспешные отрезки дня — пляж, долгий обед, лёгкая прогулка — спланированы так, чтобы родители могли поплавать, почитать или ничего не делать, оставаясь рядом с детьми.",
        },
      ],
    },
    keepsakes: {
      label: "После путешествия",
      title: "Что останется с вами",
      body: "Игровая семейная карта памяти заполняется фотографиями, стикерами и штампами каждый день — это детский квест не меньше, чем сувенир. В последний день каждый добавляет финальный стикер и выбирает любимое воспоминание недели.",
    },
    boundaries: {
      label: "Забота",
      title: "Ваш темп и ваш комфорт",
      body: "В любой день можно выбрать более спокойный темп, пропустить активность или попросить более долгую остановку на отдых — программа подстраивается под семью. Фото и видео — только с согласия. Семейное время и паузы всегда уважаются.",
    },
    notice: {
      title: "Важно до отправки запроса",
      body: "Это предварительное описание авторской программы, а не автоматическое бронирование. Проживание, перелёты, питание, дегустации, билеты, морские прогулки и услуги сторонних партнёров не входят в стоимость, если не указано иное. Все активности зависят от погоды, открытости троп и подтверждения партнёров. Возрастные ограничения и требования безопасности для конкретных активностей устанавливает и подтверждает лицензированный партнёр до бронирования.",
    },
    form: {
      label: "Только запрос",
      title: "Узнать даты и программу",
      intro:
        "Расскажите Павлу, кто едет и когда. Форма не принимает оплату и не подтверждает бронирование.",
      fields: {
        name: "Имя",
        contact: "Email, WhatsApp или Telegram",
        dates: "Желаемые даты",
        guests: "Кто путешествует?",
        note: "Что для вас важно в этом путешествии?",
      },
      placeholders: {
        name: "Ваше имя",
        contact: "Как Павлу с вами связаться",
        dates: "Например, 12–19 октября",
        guests: "Семья; возраст детей",
        note: "Достаточно нескольких предложений",
      },
      submit: "Отправить запрос",
      successTitle: "Ваш запрос принят",
      successBody:
        "Это визуальный прототип, поэтому ничего не отправлено. На готовом сайте Павел ответит лично.",
      reset: "Написать ещё один запрос",
    },
    footer: "Madeira Mosaic · Приватные экскурсии и путешествия по Мадейре",
  },
  be: {
    nav: {
      home: "Мазаіка Мадэйры",
      tours: "Экскурсіі",
      guide: "Гід",
      pavel: "Пра Паўла",
      week: "Сем дзён",
      activities: "Актыўнасці",
      formats: "Для каго",
      inquiry: "Даведацца даты",
    },
    languages: "Беларуская · English · Руская",
    hero: {
      eyebrow: "Радасная сямідзённая сямейная прыгода на Мадэйры",
      title: "Мадэйра. Вярнуцца да галоўнага",
      subtitle: "Сем дзён радасці, акіяна, гульняў і адкрыццяў для ўсёй сям'і",
      cta: "Даведацца даты і праграму",
    },
    facts: [
      "Яркія ўражанні для дзяцей",
      "Прыгоды, якія сям'я перажывае разам",
      "Купанне і акіян амаль кожны дзень",
      "Камфортны тэмп для любога ўзросту",
      "Сапраўдны час на адпачынак для бацькоў",
      "Запасны план на выпадак дажджу — ніводны дзень не прападзе",
    ],
    host: {
      label: "Аўтар і вядучы",
      title: "Павел Сергееў",
      paragraphs: [
        "Павел жыве на Мадэйры і вядзе падарожжа па-руску, па-беларуску, па-англійску, па-французску ці па-партугальску. Кожны дзень ён падладжвае пад сям’ю, сілы дзяцей і надвор’е.",
        "Тыдзень створаны для сем'яў з адным ці двума дзецьмі, у тым ліку зусім маленькімі: купанне, гульні, лёгкія прагулкі і шмат нетаропкага часу.",
        "Узроставыя абмежаванні і патрабаванні залежаць ад канкрэтнай актыўнасці і заўсёды пацвярджаюцца ліцэнзаваным партнёрам да браніравання.",
      ],
    },
    week: {
      label: "Маршрут",
      title: "Сем розных дзён. Адна гісторыя выспы.",
      intro:
        "Адкрыйце дзень, каб убачыць маршрут, сямейную радасць дня і запасны план на выпадак дажджу.",
    },
    days: [
      {
        title: "Сустрэцца з выспай",
        place: "Машыку · акіян · стары горад",
        body: "Гуляем па старым горадзе і бухце, збіраемся за першым агульным сталом, знаёмімся з групай і пачынаем сямейную карту квэсту з першым стыкерам.",
        joy: "Дзеці плёскаюцца ля бухты, лоўяць першы стыкер для карты квэсту, а ўвечары ўсёй сям'ёй ямо марозіва на набярэжнай.",
        weather:
          "Калі пойдзе дождж, гуляем па крытым рынку ў Фуншале і ладзім утульны прывітальны абед.",
      },
      {
        title: "Адчуць жывы акіян",
        place: "Машыку ці Канісал · Атлантыка",
        body: "Выходзім у мора з ліцэнзаваным партнёрам і назіраем за дэльфінамі, кітамі, чарапахамі і марскімі птушкамі. Сустрэча з дзікімі жывёламі не гарантуецца і цалкам залежыць ад акіяна.",
        joy: "Азарт шукаць дэльфінаў сярод хваль, вецер на палубе і новы штамп для карты квэсту.",
        weather:
          "Калі мора неспакойнае, партнёр пераносіць выхад, а мы едзем да прыродных басейнаў Порту-Моніш.",
      },
      {
        title: "Пачуць старажытны лес",
        place: "Рыбейру-Фрыу · лаўрысільва · Балкойш",
        body: "Ідзем па нескладанай леваде праз лаўровы лес, выходзім да пункта агляду Балкойш і заходзім на фарэлевую гаспадарку. Дзеці самі могуць весці маршрут і шукаць яшчарак, ручаі і схаваныя масткі.",
        joy: "Карміць фарэль, шукаць лепшыя схованкі ўздоўж левады і наперагонкі бегчы да пункта агляду.",
        weather:
          "У моцны дождж скарачаем прагулку і дадаём час на крытай фарэлевай гаспадарцы і ў кавярні з настольнымі гульнямі.",
      },
      {
        title: "Дакрануцца да майстэрства",
        place: "Поўнач выспы · вясковая майстэрня",
        body: "Заязджаем у вёску на поўначы, сустракаемся з мясцовым майстрам і разам пробуем рамяство сваімі рукамі. Канкрэтны майстар і фармат майстар-класа загадзя пацвярджаюцца партнёрам.",
        joy: "Зрабіць сваімі рукамі нешта на памяць і перакусіць у вясковай кавярні з відам на акіян.",
        weather:
          "Майстэрня знаходзіцца ў памяшканні, таму дзень праходзіць у любое надвор'е — проста дадаём утульную паўзу з настольнымі гульнямі.",
      },
      {
        title: "Выбраць сваю прыгоду",
        place: "Горныя сцежкі Мадэйры і слынныя плеценыя санкі",
        body: "Выбіраем сямейную прагулку, пікнік з пункта агляду ці спуск на плеценых санках ад Монтэ — у залежнасці ад надвор'я, афіцыйнага статусу сцежак і сіл групы гэтай раніцай.",
        joy: "Пракаціцца з ветрыкам на плеценых санках і ўладзіць пікнік з відам на Фуншал.",
        weather:
          "У дрэннае надвор'е замяняем санкі і пункты агляду на трапічны сад Монтэ Паласа, які ў асноўным абаронены ад дажджу.",
      },
      {
        title: "Паспрабаваць гісторыю выспы",
        place: "Порту-да-Круш · Engenhos do Norte",
        body: "Знаёмімся з гісторыяй цукровага трыснягу на старой фабрыцы. Пры пацвярджэнні партнёрам дарослыя каштуюць мадэйрскі ром ці пончу, дзеці — цытрус з мёдам. Потым пляж, сёрфінг па жаданні і час у кавярні.",
        joy: "Плёскацца ў хвалях на пляжы Порту-да-Круш і паспрабаваць першы ўрок сёрфінгу на мяккай дошцы для дзяцей.",
        weather:
          "Калі мора занадта неспакойнае для пляжу, даўжэй застаемся на фабрыцы і завяршаем дзень у падагрэтым басейне.",
      },
      {
        title: "Сабраць ураджай тыдня",
        place: "Вінаграднікі над Атлантыкай",
        body: "Даведваемся, як вырошчваюць вінаград і робяць мадэру. Наведванне вінаградніка і склепа патрабуе папярэдняга пацвярджэння. Дарослым — дэгустацыя, дзецям — вінаградны сок, і разам запаўняем апошнюю старонку карты квэсту.",
        joy: "Сарваць гронку вінаграду, калі дазволіць сезон, чокнуцца вінаградным сокам, як дарослыя, і наклеіць фінальны залаты стыкер на карту квэсту.",
        weather:
          "Калі вінаграднік зачынены праз надвор'е, ладзім дэгустацыю віна для дарослых і соку для дзяцей у крытым склепе ў Фуншале.",
      },
    ],
    activities: {
      label: "Дадатковыя актыўнасці",
      title: "Выберыце свае сямейныя прыгоды",
      intro:
        "Акрамя штодзённай праграмы, сем'і могуць дадаць актыўнасці па ўзросце. Узроставыя і патрабаванні бяспекі заўсёды залежаць ад канкрэтнай актыўнасці і пацвярджаюцца ліцэнзаваным партнёрам загадзя.",
      items: [
        {
          title: "Аквапарк Мадэйры",
          body: "Горкі і басейны для цэлага дня сямейнага весялосці, падыходзіць большасці ўзростаў, на месцы ёсць ратавальнікі.",
        },
        {
          title: "Знаёмства з яхтынгам",
          body: "Спакойны выхад пад ветразем з дасведчаным капітанам — прыемны спосаб разам убачыць узбярэжжа.",
        },
        {
          title: "Сёрфінг",
          body: "Урокі для пачаткоўцаў на мяккіх дошках з інструктарамі, якія прызвычаіліся працаваць і з дзецьмі, і з дарослымі.",
        },
        {
          title: "SUP і веславанне на дошцы",
          body: "Спакойнае катанне на вадзе — расслаблены спосаб для дзяцей і дарослых выйсці ў акіян.",
        },
        {
          title: "Гольф у Санту-да-Серра",
          body: "Маляўнічае поле над воблакамі, з пробным заняткам для дзяцей старэйшага ўзросту і бацькоў.",
        },
        {
          title: "Каньянінг",
          body: "Захапляльны спуск праз вадаспады і прыродныя басейны — толькі пасля пацвярджэння ўзросту, росту і ўзроўню падрыхтоўкі ліцэнзаваным партнёрам.",
        },
      ],
    },
    parentsCorner: {
      label: "Час для бацькоў",
      title: "Месцы, дзе можна паплаваць, выдыхнуць і проста прысесці",
      body: "Бацькі нясуць пастаянную адказнасць за сваіх дзяцей, а паўзы і спакойны адпачынак убудаваны ў натуральны рытм сямейнага дня — сумеснае купанне ў Порту-да-Круш ці Понта-Дэлгада, нетаропкі абед ля акіяна ў Машыку, ціхая кава на тэрасе вясковай кавярні з відам. Бацькі застаюцца адказнымі за дзяцей на працягу ўсёй вандроўкі. Павел прадумвае і каардынуе камфортны сямейны маршрут, а спецыялізаваныя заняткі праводзяць ліцэнзаваныя партнёры па сваіх правілах бяспекі.",
    },
    formats: {
      label: "Сямейныя варыянты",
      title: "Адна выспа — пад вашу сям'ю",
      items: [
        {
          title: "Сям'я з маленькім дзіцем",
          body: "Больш кароткія прагулкі, больш часу ля пляжу і басейна, тэмп, які пакідае месца для сну і незапланаваных адкрыццяў.",
        },
        {
          title: "Сям'я з двума дзецьмі рознага ўзросту",
          body: "Актыўнасці гнутка падладжваюцца: старэйшае дзіця пробуе сёрфінг, малодшае плёскаецца побач, а на абедах і ў карце квэсту зноў збіраюцца ўсе разам.",
        },
        {
          title: "Бацькам, якім патрэбны сапраўдны адпачынак",
          body: "Нетаропкія адрэзкі дня — пляж, доўгі абед, лёгкая прагулка — спланаваныя так, каб бацькі маглі паплаваць, пачытаць ці нічога не рабіць, застаючыся побач з дзецьмі.",
        },
      ],
    },
    keepsakes: {
      label: "Пасля падарожжа",
      title: "Што застанецца з вамі",
      body: "Гульнявая сямейная карта памяці запаўняецца фотаздымкамі, стыкерамі і штампамі кожны дзень — гэта дзіцячы квэст не менш, чым сувенір. У апошні дзень кожны дадае фінальны стыкер і выбірае любімы ўспамін тыдня.",
    },
    boundaries: {
      label: "Клопат",
      title: "Ваш тэмп і ваш камфорт",
      body: "У любы дзень можна выбраць больш спакойны тэмп, прапусціць актыўнасць ці папрасіць больш доўгую спыненне на адпачынак — праграма падладжваецца пад сям'ю. Фота і відэа — толькі са згоды. Сямейны час і паўзы заўсёды паважаюцца.",
    },
    notice: {
      title: "Важна да адпраўкі запыту",
      body: "Гэта папярэдняе апісанне аўтарскай праграмы, а не аўтаматычнае браніраванне. Жыллё, пералёты, харчаванне, дэгустацыі, білеты, марскія прагулкі і паслугі партнёраў не ўваходзяць у кошт, калі не пазначана іншае. Усе актыўнасці залежаць ад надвор'я, адкрытасці сцежак і пацвярджэння партнёраў. Узроставыя абмежаванні і патрабаванні бяспекі для канкрэтных актыўнасцей вызначае і пацвярджае ліцэнзаваны партнёр да браніравання.",
    },
    form: {
      label: "Толькі запыт",
      title: "Даведацца даты і праграму",
      intro:
        "Раскажыце Паўлу, хто едзе і калі. Форма не прымае аплату і не пацвярджае браніраванне.",
      fields: {
        name: "Імя",
        contact: "Email, WhatsApp ці Telegram",
        dates: "Пажаданыя даты",
        guests: "Хто падарожнічае?",
        note: "Што для вас важна ў гэтым падарожжы?",
      },
      placeholders: {
        name: "Ваша імя",
        contact: "Як Паўлу з вамі звязацца",
        dates: "Напрыклад, 12–19 кастрычніка",
        guests: "Сям'я; узрост дзяцей",
        note: "Дастаткова некалькіх сказаў",
      },
      submit: "Адправіць запыт",
      successTitle: "Ваш запыт прыняты",
      successBody:
        "Гэта візуальны прататып, таму нічога не адпраўлена. На гатовым сайце Павел адкажа асабіста.",
      reset: "Напісаць яшчэ адзін запыт",
    },
    footer: "Madeira Mosaic · Прыватныя экскурсіі і падарожжы па Мадэйры",
  },
  uk: {
    nav: {
      home: "Мозаїка Мадейри",
      tours: "Екскурсії",
      guide: "Гід",
      pavel: "Про Павла",
      week: "Сім днів",
      activities: "Активності",
      formats: "Для кого",
      inquiry: "Дізнатися дати",
    },
    languages: "Українська · English · Русская",
    hero: {
      eyebrow: "Радісна семиденна сімейна пригода на Мадейрі",
      title: "Мадейра. Повернутися до головного",
      subtitle: "Сім днів радості, океану, ігор і відкриттів для всієї родини",
      cta: "Дізнатися дати і програму",
    },
    facts: [
      "Яскраві враження для дітей",
      "Пригоди, які родина переживає разом",
      "Купання і океан майже щодня",
      "Комфортний темп для будь-якого віку",
      "Справжній час на відпочинок для батьків",
      "Запасний план на випадок дощу — жоден день не пропаде",
    ],
    host: {
      label: "Автор і ведучий",
      title: "Павло Сергеєв",
      paragraphs: [
        "Павло живе на Мадейрі й веде подорож російською, білоруською, англійською, французькою або португальською. Кожен день він підлаштовує під родину, сили дітей і погоду.",
        "Тиждень створений для родин з однією або двома дітьми, зокрема зовсім маленькими: купання, ігри, легкі прогулянки і багато неквапливого часу.",
        "Вікові обмеження та вимоги залежать від конкретної активності і завжди підтверджуються ліцензованим партнером до бронювання.",
      ],
    },
    week: {
      label: "Маршрут",
      title: "Сім різних днів. Одна історія острова.",
      intro:
        "Відкрийте день, щоб побачити маршрут, сімейну радість дня і запасний план на випадок дощу.",
    },
    days: [
      {
        title: "Зустрітися з островом",
        place: "Машику · океан · старе місто",
        body: "Гуляємо старим містом і бухтою, збираємось за першим спільним столом, знайомимось із групою і починаємо сімейну карту квесту з першою наліпкою.",
        joy: "Діти хлюпаються біля бухти, ловлять першу наліпку для карти квесту, а ввечері всією родиною їдять морозиво на набережній.",
        weather:
          "Якщо піде дощ, гуляємо критим ринком у Фуншалі та влаштовуємо затишний вітальний обід.",
      },
      {
        title: "Відчути живий океан",
        place: "Машику або Канісал · Атлантика",
        body: "Виходимо в море з ліцензованим партнером і спостерігаємо за дельфінами, китами, черепахами і морськими птахами. Зустріч із дикими тваринами не гарантується і цілком залежить від океану.",
        joy: "Азарт шукати дельфінів серед хвиль, вітер на палубі та новий штамп для карти квесту.",
        weather:
          "Якщо море неспокійне, партнер переносить вихід, а ми їдемо до природних басейнів Порту-Моніш.",
      },
      {
        title: "Почути давній ліс",
        place: "Рібейру-Фріу · лаурисильва · Балкойш",
        body: "Ідемо неважкою левадою крізь лавровий ліс, виходимо до оглядового майданчика Балкойш і заходимо на форелеве господарство. Діти можуть самі вести маршрут і шукати ящірок, струмки й приховані містки.",
        joy: "Годувати форель, шукати найкращі схованки вздовж левади й наввипередки бігти до оглядового майданчика.",
        weather:
          "У сильний дощ скорочуємо прогулянку і додаємо час на критому форелевому господарстві та в кав'ярні з настільними іграми.",
      },
      {
        title: "Доторкнутися до майстерності",
        place: "Північ острова · сільська майстерня",
        body: "Заїжджаємо в село на півночі, зустрічаємось із місцевим майстром і разом пробуємо ремесло власними руками. Конкретний майстер і формат майстер-класу заздалегідь підтверджуються партнером.",
        joy: "Зробити власними руками щось на пам'ять і перекусити в сільській кав'ярні з видом на океан.",
        weather:
          "Майстерня в приміщенні, тож день проходить за будь-якої погоди — просто додаємо затишну паузу з настільними іграми.",
      },
      {
        title: "Обрати свою пригоду",
        place: "Гірські стежки Мадейри і знамениті кошикові санчата",
        body: "Обираємо родинну прогулянку, пікнік з оглядового майданчика або спуск на плетених санчатах від Монте — залежно від погоди, офіційного статусу стежок і сил групи цього ранку.",
        joy: "Прокотитися з вітерцем на плетених санчатах і влаштувати пікнік з видом на Фуншал.",
        weather:
          "У погану погоду замінюємо санчата й оглядові майданчики на тропічний сад Монте Палас, здебільшого захищений від дощу.",
      },
      {
        title: "Скуштувати історію острова",
        place: "Порту-да-Круш · Engenhos do Norte",
        body: "Знайомимось з історією цукрової тростини на старій фабриці. За підтвердження партнера дорослі куштують мадейрський ром або пончу, діти — цитрус із медом. Потім пляж, серфінг за бажанням і час у кав'ярні.",
        joy: "Хлюпатися в хвилях на пляжі Порту-да-Круш і спробувати перший урок серфінгу на м'якій дошці для дітей.",
        weather:
          "Якщо море надто неспокійне для пляжу, довше залишаємось на фабриці і завершуємо день у підігрітому басейні.",
      },
      {
        title: "Зібрати врожай тижня",
        place: "Виноградники над Атлантикою",
        body: "Дізнаємось, як вирощують виноград і роблять мадеру. Відвідування виноградника і льоху потребує попереднього підтвердження. Дорослим — дегустація, дітям — виноградний сік, і разом заповнюємо останню сторінку карти квесту.",
        joy: "Зірвати грона винограду, якщо дозволить сезон, цокнутися виноградним соком, як дорослі, і наклеїти фінальну золоту наліпку на карту квесту.",
        weather:
          "Якщо виноградник зачинений через погоду, влаштовуємо дегустацію вина для дорослих і соку для дітей у критому льоху у Фуншалі.",
      },
    ],
    activities: {
      label: "Додаткові активності",
      title: "Оберіть свої родинні пригоди",
      intro:
        "Окрім щоденної програми, родини можуть додати активності за віком. Вікові вимоги та вимоги безпеки завжди залежать від конкретної активності і підтверджуються ліцензованим партнером заздалегідь.",
      items: [
        {
          title: "Аквапарк Мадейри",
          body: "Гірки й басейни для цілого дня родинного веселощів, підходить більшості віків, на місці є рятувальники.",
        },
        {
          title: "Знайомство з яхтингом",
          body: "Спокійний вихід під вітрилом з досвідченим капітаном — приємний спосіб разом побачити узбережжя.",
        },
        {
          title: "Серфінг",
          body: "Уроки для початківців на м'яких дошках з інструкторами, які звикли працювати і з дітьми, і з дорослими.",
        },
        {
          title: "SUP і веслування на дошці",
          body: "Спокійне катання на воді — розслаблений спосіб для дітей і дорослих вийти в океан.",
        },
        {
          title: "Гольф у Санту-да-Серра",
          body: "Мальовниче поле над хмарами, з пробним заняттям для старших дітей і батьків.",
        },
        {
          title: "Каньйонінг",
          body: "Захопливий спуск через водоспади і природні басейни — тільки після підтвердження віку, зросту і рівня підготовки ліцензованим партнером.",
        },
      ],
    },
    parentsCorner: {
      label: "Час для батьків",
      title: "Місця, де можна поплавати, видихнути і просто присісти",
      body: "Батьки несуть постійну відповідальність за своїх дітей, а паузи та спокійний відпочинок вбудовані в природний ритм родинного дня — спільне купання у Порту-да-Круш чи Понта-Делгада, неквапливий обід біля океану в Машику, тиха кава на терасі сільської кав'ярні з видом. Батьки залишаються відповідальними за дітей протягом усієї подорожі. Павло продумує та координує комфортний сімейний маршрут, а спеціалізовані заняття проводять ліцензовані партнери за своїми правилами безпеки.",
    },
    formats: {
      label: "Родинні варіанти",
      title: "Один острів — під вашу родину",
      items: [
        {
          title: "Родина з маленькою дитиною",
          body: "Коротші прогулянки, більше часу біля пляжу й басейну, темп, що залишає місце для сну й незапланованих відкриттів.",
        },
        {
          title: "Родина з двома дітьми різного віку",
          body: "Активності гнучко підлаштовуються: старша дитина пробує серфінг, молодша хлюпається поруч, а на обідах і в карті квесту знову збираються всі разом.",
        },
        {
          title: "Батькам, яким потрібен справжній відпочинок",
          body: "Неквапливі відрізки дня — пляж, довгий обід, легка прогулянка — сплановані так, щоб батьки могли поплавати, почитати чи нічого не робити, залишаючись поруч із дітьми.",
        },
      ],
    },
    keepsakes: {
      label: "Після подорожі",
      title: "Що залишиться з вами",
      body: "Ігрова родинна карта пам'яті заповнюється фотографіями, наліпками і штампами щодня — це дитячий квест не менше, ніж сувенір. Останнього дня кожен додає фінальну наліпку і обирає улюблений спогад тижня.",
    },
    boundaries: {
      label: "Турбота",
      title: "Ваш темп і ваш комфорт",
      body: "Будь-якого дня можна обрати спокійніший темп, пропустити активність або попросити довшу зупинку на відпочинок — програма підлаштовується під родину. Фото і відео — лише за згодою. Родинний час і паузи завжди поважаються.",
    },
    notice: {
      title: "Важливо до надсилання запиту",
      body: "Це попередній опис авторської програми, а не автоматичне бронювання. Житло, переліт, харчування, дегустації, квитки, морські прогулянки і послуги партнерів не входять у вартість, якщо не вказано інше. Усі активності залежать від погоди, відкритості стежок і підтвердження партнерів. Вікові обмеження та вимоги безпеки для конкретних активностей встановлює і підтверджує ліцензований партнер до бронювання.",
    },
    form: {
      label: "Тільки запит",
      title: "Дізнатися дати і програму",
      intro:
        "Розкажіть Павлу, хто їде і коли. Форма не приймає оплату і не підтверджує бронювання.",
      fields: {
        name: "Ім'я",
        contact: "Email, WhatsApp або Telegram",
        dates: "Бажані дати",
        guests: "Хто подорожує?",
        note: "Що для вас важливо в цій подорожі?",
      },
      placeholders: {
        name: "Ваше ім'я",
        contact: "Як Павлу з вами зв'язатися",
        dates: "Наприклад, 12–19 жовтня",
        guests: "Родина; вік дітей",
        note: "Достатньо кількох речень",
      },
      submit: "Надіслати запит",
      successTitle: "Ваш запит прийнято",
      successBody:
        "Це візуальний прототип, тому нічого не надіслано. На готовому сайті Павло відповість особисто.",
      reset: "Написати ще один запит",
    },
    footer: "Madeira Mosaic · Приватні екскурсії та подорожі Мадейрою",
  },
} as const;
