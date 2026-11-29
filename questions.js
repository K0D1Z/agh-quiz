// Baza pytań — Elementy Fizyki Współczesnej (EFW)
// 500 pytań jednokrotnego i wielokrotnego wyboru z pełnymi wyjaśnieniami (w tym sekcja pytań podchwytliwych i pułapek z wykładu oraz kolokwiów).
const questionDatabase = [
  {
    "id": 1,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych zagadnień należały do głównych problemów fizyki klasycznej pod koniec XIX wieku?",
    "options": [
      {
        "text": "Poszukiwanie hipotetycznego eteru jako ośrodka rozchodzenia się fal świetlnych.",
        "isCorrect": true
      },
      {
        "text": "Katastrofa w nadfiolecie w opisie widma promieniowania ciała doskonale czarnego.",
        "isCorrect": true
      },
      {
        "text": "Brak możliwości opisania ruchu planet przez klasyczne prawa dynamiki Newtona w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Niezgodność drugiej zasady termodynamiki z wynikami kinetycznej teorii gazów.",
        "isCorrect": false
      }
    ],
    "explanation": "Pod koniec XIX wieku kryzys fizyki klasycznej dotyczył problemu eteru, niezgodności równań Maxwella z transformacją Galileusza oraz katastrofy w nadfiolecie. Mechanika Newtona (ruch planet) oraz termodynamika święciły wówczas triumfy i nie były źródłem tego kryzysu."
  },
  {
    "id": 2,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Jaki kluczowy wniosek fizyczny wynikał bezpośrednio z doświadczenia Michelsona-Morleya z 1887 roku?",
    "options": [
      {
        "text": "Hipotetyczny eter nie istnieje, a światło rozchodzi się w próżni bez ośrodka.",
        "isCorrect": true
      },
      {
        "text": "Prędkość światła w próżni zmienia się wyraźnie wraz z kierunkiem ruchu Ziemi.",
        "isCorrect": false
      },
      {
        "text": "Promieniowanie elektromagnetyczne wymaga sprężystego eteru w całej przestrzeni.",
        "isCorrect": false
      },
      {
        "text": "Równania elektrodynamiki Maxwella są niezmiennicze w transformacji Galileusza.",
        "isCorrect": false
      }
    ],
    "explanation": "Doświadczenie Michelsona-Morleya miało wykryć tzw. wiatr eteru, czyli różnicę prędkości światła w różnych kierunkach względem ruchu Ziemi. Wynik negatywny pokazał, że eter nie istnieje, co utorowało drogę Szczególnej Teorii Względności Einsteina (1905), w której prędkość światła w próżni $c$ jest stała we wszystkich układach inercjalnych."
  },
  {
    "id": 3,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych stwierdzeń poprawnie opisują powstawanie promieniowania rentgenowskiego (X) w lampie RTG?",
    "options": [
      {
        "text": "Widmo ciągłe (Bremsstrahlung) powstaje przy hamowaniu elektronów w polu jąder anody.",
        "isCorrect": true
      },
      {
        "text": "Widmo charakterystyczne powstaje przy przeskokach elektronów między powłokami anody.",
        "isCorrect": true
      },
      {
        "text": "Minimalna długość fali widma ciągłego rośnie liniowo wraz ze wzrostem napięcia $U$.",
        "isCorrect": false
      },
      {
        "text": "Promieniowanie X powstaje wskutek rozpadu alfa ciężkich jąder na powierzchni katody.",
        "isCorrect": false
      }
    ],
    "explanation": "W lampie RTG elektrony hamujące na anodzie dają widmo ciągłe (Bremsstrahlung), a przeskoki między powłokami atomów anody dają widmo charakterystyczne. Minimalna długość fali $\\lambda_{\\min} = hc/(eU)$ MALEJE odwrotnie proporcjonalnie do napięcia $U$, a rozpad $\\alpha$ tu nie zachodzi."
  },
  {
    "id": 4,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Czym różni się mechanizm powstawania widma charakterystycznego (liniowego) od widma ciągłego w lampie rentgenowskiej?",
    "options": [
      {
        "text": "Powstaje przy przeskoku elektronu z wyższej powłoki na lukę wybitą w atomie anody.",
        "isCorrect": true
      },
      {
        "text": "Powstaje wyłącznie wskutek hamowania elektronów w polu elektrycznym rozgrzanej katody.",
        "isCorrect": false
      },
      {
        "text": "Powstaje przy całkowitej zamianie energii kinetycznej elektronu w pojedynczy foton.",
        "isCorrect": false
      },
      {
        "text": "Powstaje przy odbiciu termicznych elektronów od szklanej ścianki bańki próżniowej.",
        "isCorrect": false
      }
    ],
    "explanation": "Widmo charakterystyczne (liniowe) promieniowania X powstaje, gdy rozpędzony elektron wybija elektron z wewnętrznej powłoki atomu materiału anody. Na zwolnione miejsce przeskakuje elektron z powłoki wyższej, emitując foton o ściśle określonej energii charakterystycznej dla danego pierwiastka. Całkowita zamiana energii kinetycznej $eU$ w jeden foton wyznacza natomiast krótkofalową granicę widma ciągłego $\\lambda_{\\min}$."
  },
  {
    "id": 5,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Jeżeli napięcie przyspieszające $U$ w lampie rentgenowskiej wzrośnie dwukrotnie, jak zmieni się minimalna długość fali $\\lambda_{\\min}$ widma ciągłego?",
    "options": [
      {
        "text": "Zmaleje dwukrotnie zgodnie ze wzorem granicznym $\\lambda_{\\min} = hc/(eU)$.",
        "isCorrect": true
      },
      {
        "text": "Wzrośnie dwukrotnie zgodnie ze wzorem granicznym $\\lambda_{\\min} = eU/(hc)$.",
        "isCorrect": false
      },
      {
        "text": "Zmaleje czterokrotnie, ponieważ energia fotonu zależy od kwadratu $U$.",
        "isCorrect": false
      },
      {
        "text": "Pozostanie bez zmian, ponieważ zależy wyłącznie od materiału anody.",
        "isCorrect": false
      }
    ],
    "explanation": "Krótkofalowa granica widma ciągłego promieniowania X wynika z warunku zamiany całej energii kinetycznej elektronu $E_k = eU$ w energię jednego fotonu $hc/\\lambda_{\\min}$, skąd $\\lambda_{\\min} = \\frac{hc}{eU}$. Długość $\\lambda_{\\min}$ jest więc odwrotnie proporcjonalna do napięcia $U$ i nie zależy od materiału anody: dwukrotny wzrost $U$ powoduje dwukrotny spadek $\\lambda_{\\min}$."
  },
  {
    "id": 6,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Jaki zakres długości fal $\\lambda$ odpowiada promieniowaniu rentgenowskiemu (X) podanemu na wykładzie?",
    "options": [
      {
        "text": "Od $0{,}1\\text{ nm}$ do $10\\text{ nm}$ (fale znacznie krótsze od widzialnych).",
        "isCorrect": true
      },
      {
        "text": "Od $400\\text{ nm}$ do $700\\text{ nm}$ (fale odpowiadające zakresowi widzialnemu).",
        "isCorrect": false
      },
      {
        "text": "Od $100\\text{ nm}$ do $400\\text{ nm}$ (fale odpowiadające bliskiemu nadfioletowi).",
        "isCorrect": false
      },
      {
        "text": "Od $1\\text{ mm}$ do $10\\text{ cm}$ (fale odpowiadające zakresowi mikrofalowemu).",
        "isCorrect": false
      }
    ],
    "explanation": "Według slajdów wykładowych promieniowanie rentgenowskie (X), odkryte w 1895 roku przez Wilhelma Röntgena, to promieniowanie elektromagnetyczne o długościach fal z przedziału $0{,}1\\text{ nm} < \\lambda < 10\\text{ nm}$. Jest ono znacznie bardziej energetyczne od światła widzialnego ($400$–$700\\text{ nm}$) oraz nadfioletu."
  },
  {
    "id": 7,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które ze stwierdzeń na temat doświadczenia J.J. Thomsona (1897) z promieniami katodowymi są prawdziwe?",
    "options": [
      {
        "text": "Skrzyżowane pola $E$ i $B$ działały jako selektor prędkości spełniający warunek $v_0 = E/B$.",
        "isCorrect": true
      },
      {
        "text": "Pomiar odchylenia wiązki pozwolił wyznaczyć stosunek ładunku elektronu do jego masy ($q/m$).",
        "isCorrect": true
      },
      {
        "text": "Wykazano, że promienie katodowe to ujemne cząstki o masie dużo mniejszej niż atom wodoru.",
        "isCorrect": true
      },
      {
        "text": "W eksperymencie tym odkryto istnienie dodatniego jądra atomowego za pomocą cząstek alfa w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "J.J. Thomson użył skrzyżowanych pól $E$ i $B$ do wyznaczenia prędkości $v_0 = E/B$, a po wyłączeniu pola $B$ zmierzył kąt odchylenia i wyznaczył $q/m$, dowodząc istnienia elektronu. Odkrycie jądra atomowego za pomocą cząstek $\\alpha$ na złotej folii było znacznie późniejszym doświadczeniem Rutherforda (1909–1911)."
  },
  {
    "id": 8,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych stwierdzeń poprawnie opisują widmo liniowe oraz widmo ciągłe?",
    "options": [
      {
        "text": "Widmo liniowe składa się z oddzielnych prążków i jest typowe dla rozrzedzonych gazów w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Widmo ciągłe obejmuje nieprzerwane pasmo fal i emitują je rozgrzane ciała stałe i ciecze.",
        "isCorrect": true
      },
      {
        "text": "Widmo liniowe emitują wyłącznie gęste ciała stałe ogrzane powyżej temperatury topnienia w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Widmo ciągłe powstaje wyłącznie w zimnych gazach jednoatomowych pod niskim ciśnieniem w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Rozrzedzone gazy atomowe (nieoddziałujące atomy) dają widmo liniowe złożone z ostrych, dyskretnych prążków. Natomiast rozgrzane ciała stałe, ciecze, gęste gazy oraz promieniowanie hamowania elektronów dają widmo ciągłe obejmujące szeroki, nieprzerwany zakres długości fal."
  },
  {
    "id": 9,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które stwierdzenia dotyczące promieniowania termicznego i ciała doskonale czarnego (CDC) są prawdziwe?",
    "options": [
      {
        "text": "Ciało doskonale czarne pochłania $100\\%$ padającego promieniowania każdej długości fali.",
        "isCorrect": true
      },
      {
        "text": "Wraz ze wzrostem temperatury rośnie moc emisji, a maksimum przesuwa się ku krótszym falom.",
        "isCorrect": true
      },
      {
        "text": "W temperaturze pokojowej ciało doskonale czarne nie emituje żadnego promieniowania.",
        "isCorrect": false
      },
      {
        "text": "Rozkład widmowy promieniowania CDC zależy głównie od składu chemicznego, a nie temperatury.",
        "isCorrect": false
      }
    ],
    "explanation": "CDC pochłania $100\\%$ padającego promieniowania, a ze wzrostem temperatury rośnie jego moc ($\\propto T^4$) i maleje $\\lambda_{\\max}$ ($\\propto 1/T$). Każde ciało o $T > 0\\text{ K}$ (także w temp. pokojowej — w podczerwieni) emituje promieniowanie termiczne, a widmo CDC zależy wyłącznie od temperatury."
  },
  {
    "id": 10,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które ze stwierdzeń poprawnie opisują prawo Rayleigha-Jeansa oraz hipotezę kwantową Plancka (1900)?",
    "options": [
      {
        "text": "Klasyczny wzór Rayleigha-Jeansa rozbiegał się do nieskończoności dla krótkich fal ($\\lambda \\to 0$).",
        "isCorrect": true
      },
      {
        "text": "Planck założył, że oscylator harmoniczny ma skwantowaną energię $E = nh\\nu$ ($n = 0,1,2,\\dots$).",
        "isCorrect": true
      },
      {
        "text": "Wzór Plancka przechodzi w prawo Rayleigha-Jeansa dla dużych długości fal (daleka podczerwień) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Hipoteza kwantowa Plancka przewidywała nieskończoną moc promieniowania w zakresie nadfioletu UV w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "To klasyczny wzór Rayleigha-Jeansa ($\\propto T/\\lambda^4$) prowadził do katastrofy w nadfiolecie przy $\\lambda \\to 0$. Hipoteza kwantowa Plancka ($E = nh\\nu$) usunęła tę rozbieżność dzięki czynnikowi wykładniczemu w mianowniku, zachowując zgodność ze wzorem klasycznym dla dużych $\\lambda$."
  },
  {
    "id": 11,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Dlaczego w życiu codziennym nie obserwujemy skwantowania (ziarnistości) energii makroskopowych oscylatorów, np. wahadła?",
    "options": [
      {
        "text": "Kwant energii $h\\nu$ jest znikomo mały w porównaniu z całkowitą energią układu.",
        "isCorrect": true
      },
      {
        "text": "Hipoteza kwantowania Plancka obowiązuje wyłącznie dla fotonów, a nie oscylatorów.",
        "isCorrect": false
      },
      {
        "text": "Stała Plancka $h$ maleje do zera, gdy masa drgającego obiektu przekracza $1\\text{ g}$.",
        "isCorrect": false
      },
      {
        "text": "Opór powietrza całkowicie znosi dyskretny charakter poziomów energetycznych wahadła.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie z hipotezą Plancka energia oscylatora harmonicznego wynosi $E = nh\\nu$. Ponieważ stała Plancka $h \\approx 6{,}626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$ jest niezwykle mała, dla układów makroskopowych (jak wahadło z przykładu na wykładzie) stosunek $\\Delta E / E$ jest astronomicznie mały, więc energia wydaje się zmieniać w sposób ciągły."
  },
  {
    "id": 12,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Jeżeli temperatura bezwzględna $T$ ciała doskonale czarnego wzrośnie dwukrotnie, to całkowita zdolność emisyjna $R_T$ według prawa Stefana-Boltzmanna:",
    "options": [
      {
        "text": "Wzrośnie szesnastokrotnie, ponieważ $R_T$ jest proporcjonalna do $T^4$.",
        "isCorrect": true
      },
      {
        "text": "Wzrośnie czterokrotnie, ponieważ $R_T$ jest proporcjonalna do $T^2$.",
        "isCorrect": false
      },
      {
        "text": "Wzrośnie dwukrotnie, ponieważ $R_T$ jest liniowo proporcjonalna do $T$.",
        "isCorrect": false
      },
      {
        "text": "Wzrośnie ośmiokrotnie, ponieważ $R_T$ jest proporcjonalna do $T^3$.",
        "isCorrect": false
      }
    ],
    "explanation": "Prawo Stefana-Boltzmanna głosi, że całkowita zdolność emisyjna ciała doskonale czarnego (moc wypromieniowana z jednostki powierzchni) wynosi $R_T = \\sigma T^4$, gdzie $\\sigma = 5{,}67 \\times 10^{-8}\\text{ W/(m}^2\\text{K}^4)$. Dwukrotny wzrost temperatury bezwzględnej powoduje więc wzrost mocy o czynnik $2^4 = 16$."
  },
  {
    "id": 13,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Jak zgodnie z prawem przesunięć Wiena zmieni się długość fali $\\lambda_{\\max}$ odpowiadająca maksimum promieniowania CDC, gdy jego temperatura wzrośnie trzykrotnie?",
    "options": [
      {
        "text": "Zmaleje trzykrotnie, przesuwając maksimum widma w stronę fal krótszych.",
        "isCorrect": true
      },
      {
        "text": "Wzrośnie trzykrotnie, przesuwając maksimum widma w stronę fal dłuższych.",
        "isCorrect": false
      },
      {
        "text": "Zmaleje dziewięciokrotnie, przesuwając maksimum w stronę fal krótszych.",
        "isCorrect": false
      },
      {
        "text": "Pozostanie stała, ponieważ zmienia się jedynie całkowita moc emisji.",
        "isCorrect": false
      }
    ],
    "explanation": "Prawo przesunięć Wiena ma postać $\\lambda_{\\max} \\cdot T = b$ ($b \\approx 2898\\text{ }\\mu\\text{m}\\cdot\\text{K}$). Długość fali odpowiadająca maksimum emisji jest odwrotnie proporcjonalna do temperatury bezwzględnej, więc przy trzykrotnym wzroście temperatury $\\lambda_{\\max}$ maleje trzykrotnie (barwa rozgrzanego ciała przesuwa się ku krótszym falom: od czerwieni ku niebieskiemu)."
  },
  {
    "id": 14,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych informacji poprawnie opisują Słońce jako ciało w przybliżeniu doskonale czarne?",
    "options": [
      {
        "text": "Fotony $\\gamma$ z syntezy we wnętrzu tracą energię przez rozpraszanie Comptona na elektronach.",
        "isCorrect": true
      },
      {
        "text": "Atmosfera słoneczna zawiera atomy i jony modyfikujące widmo (stąd ciało „prawie” czarne) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Temperatura powierzchni Słońca wynosi zaledwie ok. $2{,}73\\text{ K}$ w zakresie mikrofalowym w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Wnętrze Słońca nie produkuje żadnych fotonów gamma, lecz wyłącznie światło widzialne w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Fotony $\\gamma$ z fuzji w jądrze Słońca tracą energię w zderzeniach Comptona, dając przy powierzchni ($T \\approx 5500\\text{ K}$) widmo CDC, które następnie modyfikuje atmosfera słoneczna. Temperatura $2{,}73\\text{ K}$ dotyczy mikrofalowego promieniowania tła (CMB)."
  },
  {
    "id": 15,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Kiedy i w jakich okolicznościach powstało kosmiczne promieniowanie tła (CMB), które dziś obserwujemy jako widmo CDC o temperaturze ok. $2{,}73\\text{ K}$?",
    "options": [
      {
        "text": "Ok. 380 tys. lat po Wielkim Wybuchu, gdy elektrony i protony utworzyły atomy wodoru.",
        "isCorrect": true
      },
      {
        "text": "W pierwszej sekundzie po Wielkim Wybuchu podczas anihilacji kwarków i antykwarków.",
        "isCorrect": false
      },
      {
        "text": "Około miliarda lat po Wielkim Wybuchu wskutek wybuchów pierwszych gwiazd supernowych.",
        "isCorrect": false
      },
      {
        "text": "Współcześnie w wyniku rozpraszania światła gwiazd na zimnym pyle międzygalaktycznym.",
        "isCorrect": false
      }
    ],
    "explanation": "Kosmiczne promieniowanie tła (CMB) zostało uwolnione w epoce rekombinacji, ok. $370$–$380\\text{ tys.}$ lat po Wielkim Wybuchu, gdy Wszechświat ochłodził się do ok. $3000\\text{ K}$. Wówczas swobodne elektrony i protony połączyły się w neutralne atomy wodoru i Wszechświat stał się przezroczysty dla fotonów. Rozszerzanie przestrzeni wydłużyło te fale do zakresu mikrofalowego ($T \\approx 2{,}728\\text{ K}$)."
  },
  {
    "id": 16,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych stwierdzeń na temat kosmicznego promieniowania tła (CMB) są prawdziwe?",
    "options": [
      {
        "text": "Jest niemal izotropowe i ma widmo ciała doskonale czarnego o $T \\approx 2{,}73\\text{ K}$.",
        "isCorrect": true
      },
      {
        "text": "Zostało odkryte przypadkowo w 1965 roku przez Arno Penziasa i Roberta Wilsona w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Jego długość fali wydłużyła się do mikrofal na skutek rozszerzania Wszechświata.",
        "isCorrect": true
      },
      {
        "text": "Jego maksimum natężenia leży obecnie w zakresie dalekiego promieniowania gamma w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "CMB ma niemal idealne widmo ciała doskonale czarnego o temperaturze $T = 2{,}728\\text{ K}$, jest prawie całkowicie izotropowe (z mikroskopijnymi anizotropiami rzędu $10^{-5}$), a jego fale uległy kosmologicznemu przesunięciu ku czerwieni z podczerwieni/światła widzialnego do mikrofal. Odkryli je w 1965 r. Penzias i Wilson (Nagroda Nobla 1978)."
  },
  {
    "id": 17,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które ze stwierdzeń na temat fal materii Louisa de Broglie'a są prawdziwe?",
    "options": [
      {
        "text": "Każdej cząstce materialnej o pędzie $p$ towarzyszy fala o długości $\\lambda = h/p$.",
        "isCorrect": true
      },
      {
        "text": "Do obserwacji dyfrakcji potrzeba przeszkody o rozmiarze rzędu długości fali $\\lambda$.",
        "isCorrect": true
      },
      {
        "text": "Fale materii dotyczą tylko fotonów, a cząstki o masie spoczynkowej ich nie mają w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Im większa masa oraz pęd cząstki, tym dłuższa jest jej fala de Broglie'a w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Hipoteza de Broglie'a dotyczy cząstek materialnych: $\\lambda = h/p = h/(mv)$. Długość fali maleje ze wzrostem masy i pędu, a obserwacja efektów falowych wymaga przeszkody o rozmiarach porównywalnych z $\\lambda$."
  },
  {
    "id": 18,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Dlaczego w codziennym doświadczeniu nie obserwujemy dyfrakcji obiektów makroskopowych, takich jak lecąca piłka tenisowa?",
    "options": [
      {
        "text": "Ich długość fali de Broglie'a jest skrajnie mała i brak tak małych szczelin.",
        "isCorrect": true
      },
      {
        "text": "Hipoteza fal materii de Broglie'a dotyczy wyłącznie cząstek naładowanych.",
        "isCorrect": false
      },
      {
        "text": "Dla obiektów makroskopowych długość fali rośnie i rozmywa cały obraz prążków.",
        "isCorrect": false
      },
      {
        "text": "Cząstki makroskopowe poruszają się zbyt wolno, by tworzyć fale materii.",
        "isCorrect": false
      }
    ],
    "explanation": "Aby zaobserwować dyfrakcję fali materii, rozmiar przeszkody lub szczeliny musi być porównywalny z długością fali $\\lambda = h/(mv)$. Dla piłki o masie $m = 0{,}057\\text{ kg}$ i prędkości $v = 25\\text{ m/s}$ (przykład z wykładu) długość fali wynosi ok. $4{,}6 \\times 10^{-34}\\text{ m}$ — o kilkanaście rzędów mniej niż rozmiar jądra atomowego, więc nie istnieje szczelina zdolna wywołać jej dyfrakcję."
  },
  {
    "id": 19,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych zjawisk dowodzą KORPUSKULARNEJ (cząstkowej) natury promieniowania elektromagnetycznego?",
    "options": [
      {
        "text": "Zjawisko fotoelektryczne zewnętrzne (wybijanie elektronów z metalu).",
        "isCorrect": true
      },
      {
        "text": "Rozpraszanie Comptona fotonów na swobodnych elektronach w całej objętości.",
        "isCorrect": true
      },
      {
        "text": "Kreacja par elektron–pozyton z wysokoenergetycznego fotonu gamma.",
        "isCorrect": true
      },
      {
        "text": "Dyfrakcja wiązki elektronów na krysztale niklu (Davisson-Germer) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zjawisko fotoelektryczne, efekt Comptona oraz kreacja par dowodzą korpuskularnej natury światła (foton ma energię $h\\nu$ i pęd $h/\\lambda$). Natomiast doświadczenie Davissona-Germera dowodzi odwrotnego aspektu dualizmu — falowej natury cząstek materialnych (elektronów)."
  },
  {
    "id": 20,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych zjawisk bezpośrednio dowodzi, że cząstka materialna (np. elektron) zachowuje się jak fala?",
    "options": [
      {
        "text": "Powstawanie maksimów dyfrakcyjnych wiązki elektronów odbitych od kryształu niklu.",
        "isCorrect": true
      },
      {
        "text": "Wybijanie fotoelektronów z metalu przez światło o częstotliwości powyżej granicznej.",
        "isCorrect": false
      },
      {
        "text": "Wzrost długości fali promieniowania rentgenowskiego po rozproszeniu na elektronach.",
        "isCorrect": false
      },
      {
        "text": "Powstawanie pary elektron-pozyton z fotonu gamma w silnym polu jądra atomowego.",
        "isCorrect": false
      }
    ],
    "explanation": "W doświadczeniu Davissona-Germera (1927) wiązka niskoenergetycznych elektronów padająca na monokryształ niklu utworzyła wyraźny obraz dyfrakcyjny zgodny z prawem Bragga dla długości fali $\\lambda = h/p$. Stanowi to bezpośredni dowód falowej natury materii. Pozostałe trzy zjawiska dowodzą korpuskularnej natury światła."
  },
  {
    "id": 21,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych zjawisk stanowią cztery klasyczne dowody dualizmu korpuskularno-falowego omawiane na kolokwiach z EFW?",
    "options": [
      {
        "text": "Zjawisko fotoelektryczne zewnętrzne wyjaśnione kwantowo przez Einsteina.",
        "isCorrect": true
      },
      {
        "text": "Rozpraszanie Comptona wysokoenergetycznych fotonów X lub $\\gamma$ na elektronach.",
        "isCorrect": true
      },
      {
        "text": "Dyfrakcja i interferencja wiązki elektronów na krysztale lub szczelinach.",
        "isCorrect": true
      },
      {
        "text": "Rozpraszanie cząstek alfa na złotej folii w eksperymencie Rutherforda w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W materiałach wykładowych i kluczach do kolokwiów jako cztery główne zjawiska dowodzące dualizmu wymienia się: zjawisko fotoelektryczne, efekt Comptona, kreację par (lub promieniowanie CDC) jako dowody korpuskularności światła oraz dyfrakcję/interferencję elektronów jako dowód falowości materii. Doświadczenie Rutherforda dowiodło istnienia małego jądra atomowego, a nie dualizmu."
  },
  {
    "id": 22,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które fakty doświadczalne zjawiska fotoelektrycznego wyjaśniła kwantowa teoria Einsteina, a z którymi nie radziła sobie fizyka klasyczna?",
    "options": [
      {
        "text": "Maksymalna energia $E_{k,\\max}$ fotoelektronów nie zależy od natężenia światła, lecz od $\\nu$.",
        "isCorrect": true
      },
      {
        "text": "Istnieje częstotliwość graniczna $\\nu_0 = W/h$, poniżej której zjawisko w ogóle nie zachodzi.",
        "isCorrect": true
      },
      {
        "text": "Emisja fotoelektronów następuje natychmiastowo (brak opóźnienia nawet dla słabego światła).",
        "isCorrect": true
      },
      {
        "text": "Wraz ze wzrostem natężenia światła liniowo rośnie energia kinetyczna pojedynczego fotonu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Teoria Einsteina ($E_{k,\\max} = h\\nu - W$) wyjaśniła wszystkie trzy klasyczne paradoksy: brak zależności $E_{k,\\max}$ od natężenia, istnienie progu $\\nu_0 = W/h$ oraz brak opóźnienia czasowego. Natężenie światła określa liczbę fotonów (strumień), a NIE energię pojedynczego fotonu."
  },
  {
    "id": 23,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Co się stanie w zjawisku fotoelektrycznym (dla $\\nu > \\nu_0$), jeśli dwukrotnie zwiększymy natężenie padającego światła przy stałej częstotliwości $\\nu$?",
    "options": [
      {
        "text": "Wzrośnie liczba wybijanych elektronów, a maksymalna energia $E_{k,\\max}$ nie drgnie.",
        "isCorrect": true
      },
      {
        "text": "Maksymalna energia kinetyczna fotoelektronów $E_{k,\\max}$ wzrośnie dokładnie dwukrotnie.",
        "isCorrect": false
      },
      {
        "text": "Częstotliwość graniczna $\\nu_0$ dla danego metalu zmniejszy się dokładnie o połowę.",
        "isCorrect": false
      },
      {
        "text": "Skróci się dwukrotnie czas opóźnienia między włączeniem światła a emisją elektronów.",
        "isCorrect": false
      }
    ],
    "explanation": "Zwiększenie natężenia światła przy stałej częstotliwości zwiększa strumień (liczbę) padających fotonów, ale nie zmienia energii pojedynczego fotonu $E = h\\nu$. Dlatego wzrasta fotoprąd (liczba wybijanych elektronów), natomiast $E_{k,\\max} = h\\nu - W$ pozostaje bez zmian. Emisja następuje natychmiastowo (bez opóźnienia)."
  },
  {
    "id": 24,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Na powierzchnię metalu o pracy wyjścia $W = 2{,}2\\text{ eV}$ padają fotony o energii $E = 3{,}7\\text{ eV}$. Ile wynosi maksymalna energia kinetyczna wybijanych fotoelektronów?",
    "options": [
      {
        "text": "$E_{k,\\max} = 1{,}5\\text{ eV}$ (z różnicy energii fotonu i pracy wyjścia).",
        "isCorrect": true
      },
      {
        "text": "$E_{k,\\max} = 5{,}9\\text{ eV}$ (z sumy energii fotonu oraz pracy wyjścia).",
        "isCorrect": false
      },
      {
        "text": "$E_{k,\\max} = 2{,}2\\text{ eV}$ (równa dokładnie wartości pracy wyjścia metalu).",
        "isCorrect": false
      },
      {
        "text": "$E_{k,\\max} = 0{,}0\\text{ eV}$ (ponieważ energia fotonu jest zbyt mała do emisji).",
        "isCorrect": false
      }
    ],
    "explanation": "Z równania Einsteina-Millikana dla zjawiska fotoelektrycznego $E_{k,\\max} = h\\nu - W = 3{,}7\\text{ eV} - 2{,}2\\text{ eV} = 1{,}5\\text{ eV}$. Ponieważ $h\\nu > W$, zjawisko zachodzi, a nadwyżka energii fotonu ponad pracę wyjścia zamienia się w energię kinetyczną najszybszych fotoelektronów."
  },
  {
    "id": 25,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które ze stwierdzeń na temat rozpraszania (efektu) Comptona są prawdziwe?",
    "options": [
      {
        "text": "Przesunięcie $\\Delta\\lambda = \\lambda_C(1 - \\cos\\theta)$ nie zależy od początkowej długości fali.",
        "isCorrect": true
      },
      {
        "text": "Foton w zderzeniu zachowuje się jak cząstka relatywistyczna o $m_0 = 0$ oraz pędzie $p = h/\\lambda$.",
        "isCorrect": true
      },
      {
        "text": "Po zderzeniu ze swobodnym elektronem długość fali fotonu zawsze wyraźnie maleje ($\\lambda' < \\lambda$).",
        "isCorrect": false
      },
      {
        "text": "Efekt zmiany długości fali można w pełni wyjaśnić w ramach klasycznej falowej teorii promieniowania.",
        "isCorrect": false
      }
    ],
    "explanation": "W efekcie Comptona foton oddaje energię elektronowi, więc jego długość fali rośnie ($\\lambda' \\ge \\lambda$, $\\Delta\\lambda = \\lambda_C(1 - \\cos\\theta)$ niezależnie od $\\lambda$). Zjawisko dowodzi cząstkowej natury fotonu ($m_0 = 0, p = h/\\lambda$) i nie wynika z klasycznej teorii falowej."
  },
  {
    "id": 26,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Dla jakiego kąta rozproszenia $\\theta$ w efekcie Comptona przyrost długości fali fotonu $\\Delta\\lambda$ jest największy i ile wówczas wynosi?",
    "options": [
      {
        "text": "Dla $\\theta = 180^\\circ$ (rozproszenie wsteczne), wówczas $\\Delta\\lambda = 2\\lambda_C$.",
        "isCorrect": true
      },
      {
        "text": "Dla $\\theta = 90^\\circ$ (rozproszenie prostopadłe), wówczas $\\Delta\\lambda = 2\\lambda_C$.",
        "isCorrect": false
      },
      {
        "text": "Dla $\\theta = 0^\\circ$ (przelot bez odchylenia), wówczas $\\Delta\\lambda = \\lambda_C$.",
        "isCorrect": false
      },
      {
        "text": "Dla $\\theta = 180^\\circ$ (rozproszenie wsteczne), wówczas $\\Delta\\lambda = \\lambda_C/2$.",
        "isCorrect": false
      }
    ],
    "explanation": "Ze wzoru $\\Delta\\lambda = \\lambda_C (1 - \\cos\\theta)$ wynika, że wyrażenie $(1 - \\cos\\theta)$ osiąga maksimum równe $2$ dla $\\cos\\theta = -1$, czyli dla kąta $\\theta = 180^\\circ$ (zderzenie czołowe z odbiciem wstecznym fotonu). Wtedy $\\Delta\\lambda_{\\max} = 2\\lambda_C \\approx 0{,}0486\\text{ Å}$. Dla $\\theta = 90^\\circ$ mamy $\\Delta\\lambda = \\lambda_C$, a dla $\\theta = 0^\\circ$ jest $\\Delta\\lambda = 0$."
  },
  {
    "id": 27,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Dlaczego rozpraszanie Comptona jest zjawiskiem istotnym dla fotonów promieniowania X i $\\gamma$, a praktycznie niezauważalnym dla światła widzialnego?",
    "options": [
      {
        "text": "Ponieważ $\\lambda_C \\approx 0{,}0243\\text{ Å}$ to duży ułamek $\\lambda$ promieni X i $\\gamma$, a znikomy dla światła.",
        "isCorrect": true
      },
      {
        "text": "Ponieważ fotony światła widzialnego nie mają pędu i nie mogą zderzać się ze swobodnymi elektronami w tarczy w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Ponieważ światło widzialne ulega w atomach wyłącznie kreacji par zamiast rozpraszania na elektronach w każdym atomie.",
        "isCorrect": false
      },
      {
        "text": "Ponieważ masa spoczynkowa fotonów światła widzialnego jest znacznie mniejsza niż masa fotonów $\\gamma$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bezwzględna zmiana długości fali jest rzędu $\\lambda_C \\approx 0{,}0243\\text{ Å} = 2{,}43 \\times 10^{-12}\\text{ m}$. Dla fotonów $\\gamma$ o zbliżonej długości fali oznacza to ogromną względną stratę energii (np. $57\\%$ w przykładzie z wykładu), natomiast dla światła widzialnego ($\\lambda \\approx 5000\\text{ Å}$) względna zmiana $\\Delta\\lambda/\\lambda$ jest rzędu $10^{-5}$, czyli praktycznie niemierzalna. Każdy foton ma masę spoczynkową $m_0 = 0$."
  },
  {
    "id": 28,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które stwierdzenia na temat kreacji par elektron–pozyton ($\\gamma \\to e^- + e^+$) są prawdziwe?",
    "options": [
      {
        "text": "Zachodzi wyłącznie w polu jądra atomowego, które przejmuje nadmiar pędu padającego fotonu w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Minimalna (progowa) energia fotonu dla pary $e^- e^+$ wynosi $2m_e c^2 = 1{,}022\\text{ MeV}$.",
        "isCorrect": true
      },
      {
        "text": "Powstały w kreacji pozyton ma dokładnie dwukrotnie większą masę spoczynkową niż elektron w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Proces ten zachodzi swobodnie w idealnej próżni już dla niskoenergetycznych fotonów światła w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Kreacja pary $e^- e^+$ wymaga fotonu o energii co najmniej $2m_e c^2 = 1{,}022\\text{ MeV}$ oraz obecności jądra atomowego (zachowanie energii i pędu). Pozyton ma IDENTYCZNĄ masę co elektron (a przeciwny ładunek i moment magnetyczny)."
  },
  {
    "id": 29,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Ile wynosi minimalna (progowa) energia fotonu potrzebna do zajścia kreacji pary elektron–pozyton?",
    "options": [
      {
        "text": "$1{,}022\\text{ MeV}$, czyli dwukrotność energii spoczynkowej elektronu ($2m_e c^2$).",
        "isCorrect": true
      },
      {
        "text": "$0{,}511\\text{ MeV}$, czyli dokładnie energia spoczynkowa elektronu ($m_e c^2$) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "$13{,}6\\text{ eV}$, czyli dokładnie energia jonizacji atomu wodoru ($E_0$) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "$938{,}3\\text{ MeV}$, czyli dokładnie energia spoczynkowa protonu ($m_p c^2$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Energia spoczynkowa jednego elektronu wynosi $m_e c^2 = 0{,}511\\text{ MeV}$, a pozyton jako jego antycząstka ma identyczną masę. Aby utworzyć parę $e^- + e^+$, foton musi mieć co najmniej energię $h\\nu_{\\min} = 2 m_e c^2 = 1{,}022\\text{ MeV}$. Nadwyżka ponad tę wartość zamienia się w energię kinetyczną powstałych cząstek."
  },
  {
    "id": 30,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które ze stwierdzeń na temat anihilacji pary elektron–pozyton oraz jej zastosowań są prawdziwe?",
    "options": [
      {
        "text": "W wyniku zderzenia elektronu z pozytonem cząstki znikają, tworząc $2$ (lub $3$) fotony $\\gamma$.",
        "isCorrect": true
      },
      {
        "text": "Zjawisko to stanowi fizyczną podstawę medycznego obrazowania PET (tomografii pozytonowej) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W procesie anihilacji powstaje zawsze pojedynczy proton i ciężkie jądro helu-4 ($^4\\text{He}$) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Anihilacja zachodzi wyłącznie wtedy, gdy pozyton zderza się ze swobodnym neutronem w stanie podstawowym.",
        "isCorrect": false
      }
    ],
    "explanation": "Cząstka w kontakcie ze swoją antycząstką (tu $e^-$ i $e^+$) ulega anihilacji, zamieniając całą masę w energię zazwyczaj $2$ (lub $3$) fotonów $\\gamma$ (po $511\\text{ keV}$). Wykorzystuje się to bezpośrednio w pozytonowej tomografii emisyjnej PET."
  },
  {
    "id": 31,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które ze stwierdzeń poprawnie opisują wczesne modele budowy atomu Thomsona i Rutherforda?",
    "options": [
      {
        "text": "Model Thomsona zakładał ciągły ładunek dodatni z elektronami jak rodzynki w cieście.",
        "isCorrect": true
      },
      {
        "text": "Doświadczenie Rutherforda (cząstki $\\alpha$ na folii Au) dowiodło istnienia małego jądra.",
        "isCorrect": true
      },
      {
        "text": "Model planetarny Rutherforda gwarantował pełną stabilność atomu bez promieniowania w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Model Rutherforda poprawnie wyjaśnił serie widmowe wodoru bez postulatów kwantowych w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Model Thomsona („ciasta z rodzynkami”) został obalony przez doświadczenie Rutherforda z cząstkami $\\alpha$ na złotej folii. Model planetarny Rutherforda był jednak klasycznie niestabilny (przyspieszający elektron promieniowałby i spadł na jądro) i nie wyjaśniał widm liniowych."
  },
  {
    "id": 32,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych stwierdzeń należą do postulatów modelu atomu wodoru Nielsa Bohra?",
    "options": [
      {
        "text": "Elektron na dozwolonych orbitach stacjonarnych nie emituje promieniowania.",
        "isCorrect": true
      },
      {
        "text": "Orbitalny moment pędu elektronu na orbicie jest skwantowany: $L = n\\hbar$.",
        "isCorrect": true
      },
      {
        "text": "Emisja lub absorpcja zachodzi przy przeskoku między orbitami ($\\Delta E = h\\nu$).",
        "isCorrect": true
      },
      {
        "text": "Położenie i pęd elektronu spełniają zasadę nieoznaczoności Heisenberga w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Model Bohra (1913) opiera się na trzech postulatach: (1) istnieniu stacjonarnych orbit kołowych bez wypromieniowywania energii, (2) kwantowaniu momentu pędu $L = n\\hbar$ ($n=1,2,3,\\dots$) oraz (3) emisji/absorpcji fotonu $h\\nu = |E_i - E_f|$ wyłącznie przy przeskokach między orbitami. Zasada nieoznaczoności Heisenberga powstała dopiero w pełnej mechanice kwantowej w 1927 r."
  },
  {
    "id": 33,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Jak w modelu Bohra zależą promień dozwolonej orbity $r_n$ i energia elektronu $E_n$ w atomie wodoru od liczby kwantowej $n$?",
    "options": [
      {
        "text": "$r_n = a_0 n^2$ oraz $E_n = -13{,}6\\text{ eV} / n^2$.",
        "isCorrect": true
      },
      {
        "text": "$r_n = a_0 n$ oraz $E_n = -13{,}6\\text{ eV} / n$.",
        "isCorrect": false
      },
      {
        "text": "$r_n = a_0 / n^2$ oraz $E_n = -13{,}6\\text{ eV} \\cdot n^2$.",
        "isCorrect": false
      },
      {
        "text": "$r_n = a_0 n^2$ oraz $E_n = +13{,}6\\text{ eV} / n^2$.",
        "isCorrect": false
      }
    ],
    "explanation": "Z połączenia siły Coulomba jako siły dośrodkowej oraz warunku kwantowania momentu pędu $L=n\\hbar$ otrzymujemy $r_n = a_0 n^2$ (gdzie promień Bohra $a_0 \\approx 0{,}529\\text{ Å}$) oraz $E_n = -\\frac{E_0}{n^2} = -\\frac{13{,}6\\text{ eV}}{n^2}$. Energia jest ujemna, ponieważ elektron znajduje się w stanie związanym z jądrem."
  },
  {
    "id": 34,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Ile wynosi energia elektronu w atomie wodoru w pierwszym stanie wzbudzonym ($n = 2$) oraz jaki jest promień jego orbity względem promienia Bohra $a_0$?",
    "options": [
      {
        "text": "$E_2 = -3{,}4\\text{ eV}$ oraz $r_2 = 4a_0$.",
        "isCorrect": true
      },
      {
        "text": "$E_2 = -6{,}8\\text{ eV}$ oraz $r_2 = 2a_0$.",
        "isCorrect": false
      },
      {
        "text": "$E_2 = -3{,}4\\text{ eV}$ oraz $r_2 = 2a_0$.",
        "isCorrect": false
      },
      {
        "text": "$E_2 = -1{,}5\\text{ eV}$ oraz $r_2 = 9a_0$.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla $n = 2$ podstawiamy do wzorów Bohra: $E_2 = -\\frac{13{,}6\\text{ eV}}{2^2} = -\\frac{13{,}6}{4}\\text{ eV} = -3{,}4\\text{ eV}$ oraz $r_2 = a_0 \\cdot 2^2 = 4a_0$. Wartość $-1{,}5\\text{ eV}$ i $9a_0$ odpowiada trzeciej orbicie ($n=3$)."
  },
  {
    "id": 35,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Dlaczego całkowita energia $E_n$ elektronu w związanym atomie wodoru ma wartość ujemną?",
    "options": [
      {
        "text": "Ponieważ elektron jest związany i trzeba dostarczyć energię, by go uwolnić do $E = 0$.",
        "isCorrect": true
      },
      {
        "text": "Ponieważ elektron ma ujemny ładunek elektryczny i porusza się przeciwnie do osi czasu.",
        "isCorrect": false
      },
      {
        "text": "Ponieważ energia kinetyczna elektronu na orbicie kołowej jest ujemna w skali Bohra.",
        "isCorrect": false
      },
      {
        "text": "Ponieważ siła dośrodkowa działająca na elektron ma zwrot odśrodkowy od jądra atomu.",
        "isCorrect": false
      }
    ],
    "explanation": "Za poziom zerowy energii potencjalnej przyjmuje się stan swobodnego elektronu w nieskończoności ($n \\to \\infty, E = 0$). Ponieważ w stanie związanym energia potencjalna przyciągania ($E_p = -2E_k$) przeważa nad dodatnią energią kinetyczną ($E_k$), całkowita energia $E = E_k + E_p < 0$ jest ujemna — aby zjonizować atom (uwolnić elektron), trzeba dostarczyć energię $|E_n|$."
  },
  {
    "id": 36,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych przyporządkowań serii widmowych atomu wodoru do zakresu widma i poziomu końcowego są poprawne?",
    "options": [
      {
        "text": "Seria Lymana odpowiada przejściom na poziom $n = 1$ i leży w nadfiolecie (UV).",
        "isCorrect": true
      },
      {
        "text": "Seria Balmera odpowiada przejściom na poziom $n = 2$ i leży w świetle widzialnym.",
        "isCorrect": true
      },
      {
        "text": "Seria Paschena odpowiada przejściom na poziom $n = 1$ i leży w promieniach gamma.",
        "isCorrect": false
      },
      {
        "text": "Seria Balmera odpowiada przejściom na poziom $n = 1$ i leży w zakresie promieni X.",
        "isCorrect": false
      }
    ],
    "explanation": "W widmie wodoru seria Lymana to przejścia na $n = 1$ (UV), seria Balmera to przejścia na $n = 2$ (zakres widzialny), natomiast seria Paschena to przejścia na $n = 3$ i leży w podczerwieni (IR), a nie w promieniowaniu gamma."
  },
  {
    "id": 37,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych ograniczeń słusznie dotyczą modelu atomu Bohra?",
    "options": [
      {
        "text": "Działa dobrze tylko dla atomu wodoru i jonów jednoelektronowych (np. $\\text{He}^+, \\text{Li}^{2+}$).",
        "isCorrect": true
      },
      {
        "text": "Nie wyjaśnia względnych natężeń linii spektralnych ani mechanizmu tworzenia wiązań chemicznych.",
        "isCorrect": true
      },
      {
        "text": "Nie tłumaczy rozszczepienia linii widmowych w zewnętrznym polu magnetycznym oraz elektrycznym w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Nie potrafi poprawnie wyznaczyć położeń linii widmowych ani energii jonizacji dla atomu wodoru w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Wielkim sukcesem modelu Bohra było poprawne obliczenie energii jonizacji i położeń linii widmowych atomu wodoru oraz jonów wodoropodobnych. Model zawodzi jednak dla atomów wieloelektronowych, nie wyjaśnia względnych natężeń linii, rozszczepienia w polach zewnętrznych (efekty Zeemana i Starka) ani natury wiązań chemicznych."
  },
  {
    "id": 38,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Jak uwzględnienie ruchu jądra i elektronu wokół wspólnego środka masy (wprowadzenie masy zredukowanej $\\mu_e$) koryguje wyniki prostego modelu Bohra?",
    "options": [
      {
        "text": "Nieznacznie zmniejsza moduły poziomów energetycznych i energie emitowanych fotonów.",
        "isCorrect": true
      },
      {
        "text": "Znosi całkowicie kwantowanie orbitalnego momentu pędu dla wyższych poziomów $n$.",
        "isCorrect": false
      },
      {
        "text": "Powoduje rozszczepienie każdego poziomu energetycznego na trzy podpoziomy Zeemana.",
        "isCorrect": false
      },
      {
        "text": "Dwukrotnie zwiększa energię jonizacji atomu wodoru w stosunku do wartości $13{,}6\\text{ eV}$.",
        "isCorrect": false
      }
    ],
    "explanation": "W najprostszym modelu Bohra zakłada się nieskończenie ciężkie, nieruchome jądro. W rzeczywistości jądro i elektron krążą wokół wspólnego środka masy, co wymaga zastąpienia masy elektronu $m_e$ nieco mniejszą masą zredukowaną $\\mu_e = \\frac{m_e M}{m_e + M}$. Powoduje to drobne obniżenie co do modułu poziomów energetycznych oraz energii emitowanych i absorbowanych fotonów, zapewniając świetną zgodność z pomiarami."
  },
  {
    "id": 39,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "W lampie rentgenowskiej wymieniono metalową anodę z miedzi na wolfram, pozostawiając identyczne napięcie przyspieszające $U$. Jak zmieni się krótkofalowa granica widma ciągłego $\\lambda_{\\min}$?",
    "options": [
      {
        "text": "Pozostanie bez zmian, ponieważ $\\lambda_{\\min} = hc/(eU)$ zależy wyłącznie od napięcia $U$.",
        "isCorrect": true
      },
      {
        "text": "Zmaleje wyraźnie, ponieważ wolfram ma znacznie większą liczbę atomową $Z$ od miedzi w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Wzrośnie wyraźnie, ponieważ wolfram ma wyższą temperaturę topnienia oraz większą masę w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Zniknie całkowicie, ponieważ na anodzie wolframowej powstaje wyłącznie widmo liniowe w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Krótkofalowa granica widma hamowania $\\lambda_{\\min} = \\frac{hc}{eU}$ zależy WYŁĄCZNIE od napięcia przyspieszającego $U$ (cała energia kinetyczna elektronu $eU$ zamienia się w energię jednego fotonu). Zmiana materiału anody przesuwa jedynie położenie linii widma charakterystycznego (liniowego), a nie granicę $\\lambda_{\\min}$."
  },
  {
    "id": 40,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Temperatura pokojowa wynosi $27^\\circ\\text{C}$. Ile wynosi ta temperatura w bezwzględnej skali Kelwina (stosowanej w prawach promieniowania termicznego)?",
    "options": [
      {
        "text": "Około $300{,}15\\text{ K}$ (bo dodajemy $273{,}15$ do wartości w $^\\circ\\text{C}$).",
        "isCorrect": true
      },
      {
        "text": "Około $246{,}15\\text{ K}$ (bo odejmujemy $27$ od wartości $273{,}15$) w całej objętości.",
        "isCorrect": false
      },
      {
        "text": "Około $27{,}00\\text{ K}$ (bo wartości w obu skalach są identyczne) w stanie podstawowym.",
        "isCorrect": false
      },
      {
        "text": "Około $373{,}15\\text{ K}$ (bo zero Celsjusza to dokładnie $346{,}15\\text{ K}$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "We wszystkich prawach promieniowania termicznego (Stefana-Boltzmanna $R_T = \\sigma T^4$, Wiena $\\lambda_{\\max}T = b$, Plancka) należy używać skali bezwzględnej Kelwina: $0^\\circ\\text{C} = 273{,}15\\text{ K}$, więc $27^\\circ\\text{C} = 27 + 273{,}15 = 300{,}15\\text{ K}$ (EFW1 s. 11)."
  },
  {
    "id": 41,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które zależności poprawnie opisują prędkość wyselekcjonowanych elektronów $v_0 = E/B$ w skrzyżowanych polach w doświadczeniu J.J. Thomsona?",
    "options": [
      {
        "text": "Dwukrotne zwiększenie natężenia pola elektrycznego $E$ (przy stałym $B$) podwaja prędkość $v_0$.",
        "isCorrect": true
      },
      {
        "text": "Dwukrotne zwiększenie indukcji pola magnetycznego $B$ (przy stałym $E$) zmniejsza $v_0$ o połowę.",
        "isCorrect": true
      },
      {
        "text": "Prędkość $v_0$ rośnie proporcjonalnie do stosunku ładunku elektronu do jego masy ($q/m$) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Jednoczesne podwojenie obu pól $E$ oraz $B$ powoduje czterokrotny wzrost prędkości $v_0$.",
        "isCorrect": false
      }
    ],
    "explanation": "Z warunku równowagi sił $qE = qv_0 B$ ładunek $q$ i masa $m$ skracają się, dając $v_0 = E/B$. Podwojenie $E$ podwaja $v_0$, podwojenie $B$ zmniejsza $v_0$ dwukrotnie, natomiast jednoczesne podwojenie $E$ i $B$ pozostawia prędkość $v_0$ bez zmian."
  },
  {
    "id": 42,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Gwiazda A ma dwukrotnie wyższą temperaturę powierzchni niż gwiazda B ($T_A = 2 T_B$). Jaki jest stosunek całkowitej zdolności emisyjnej gwiazdy B do gwiazdy A ($R_B / R_A$) według prawa Stefana-Boltzmanna?",
    "options": [
      {
        "text": "$R_B / R_A = 1/16$, ponieważ zdolność emisyjna rośnie jak czwarta potęga $T$.",
        "isCorrect": true
      },
      {
        "text": "$R_B / R_A = 1/4$, ponieważ zdolność emisyjna rośnie jak druga potęga $T$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "$R_B / R_A = 1/2$, ponieważ zdolność emisyjna jest liniowa względem $T$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "$R_B / R_A = 1/8$, ponieważ zdolność emisyjna rośnie jak trzecia potęga $T$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Z prawa Stefana-Boltzmanna $R_T = \\sigma T^4$ otrzymujemy $R_B / R_A = (T_B / T_A)^4 = (1/2)^4 = 1/16$. Gwiazda o dwukrotnie niższej temperaturze wypromieniowuje aż szesnastokrotnie mniej mocy z każdego metra kwadratowego powierzchni."
  },
  {
    "id": 43,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Korzystając z prawa przesunięć Wiena ($\\lambda_{\\max} \\cdot T = b \\approx 2900\\text{ }\\mu\\text{m}\\cdot\\text{K}$), oszacuj długość fali $\\lambda_{\\max}$ dla maksimum emisji włókna żarówki o temperaturze $T = 2900\\text{ K}$.",
    "options": [
      {
        "text": "Około $1{,}0\\text{ }\\mu\\text{m}$ ($1000\\text{ nm}$), czyli w zakresie bliskiej podczerwieni.",
        "isCorrect": true
      },
      {
        "text": "Około $0{,}1\\text{ }\\mu\\text{m}$ ($100\\text{ nm}$), czyli w zakresie dalekiego nadfioletu.",
        "isCorrect": false
      },
      {
        "text": "Około $10\\text{ }\\mu\\text{m}$ ($10\\,000\\text{ nm}$), czyli w zakresie dalekiej podczerwieni.",
        "isCorrect": false
      },
      {
        "text": "Około $0{,}5\\text{ }\\mu\\text{m}$ ($500\\text{ nm}$), czyli dokładnie w środku pasma zielonego.",
        "isCorrect": false
      }
    ],
    "explanation": "Podstawiając do prawa Wiena: $\\lambda_{\\max} = \\frac{b}{T} \\approx \\frac{2900\\text{ }\\mu\\text{m}\\cdot\\text{K}}{2900\\text{ K}} = 1{,}0\\text{ }\\mu\\text{m} = 1000\\text{ nm}$. Dlatego klasyczna żarówka żarowa wypromieniowuje większość energii jako ciepło w podczerwieni (ponad $700\\text{ nm}$), a tylko niewielką część jako światło widzialne."
  },
  {
    "id": 44,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które ze stwierdzeń na temat promieniowania termicznego oraz kamer termowizyjnych (EFW1 s. 10–12) są prawdziwe?",
    "options": [
      {
        "text": "W temperaturze pokojowej większość promieniowania cieplnego przypada na podczerwień.",
        "isCorrect": true
      },
      {
        "text": "Kamery termowizyjne mają zwykle niską rozdzielczość z powodu relacji $\\lambda$ do piksela.",
        "isCorrect": true
      },
      {
        "text": "Termowizja pozwala obserwować źródła ciepła przez dym (np. w akcjach strażackich) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Ciało w temperaturze pokojowej emituje maksimum promieniowania w paśmie widzialnym w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla temperatury pokojowej ($T \\approx 300\\text{ K}$) prawo Wiena daje $\\lambda_{\\max} \\approx 10\\text{ }\\mu\\text{m}$ (podczerwień, fale niewidzialne). Ponieważ ta długość fali jest znacznie większa niż dla światła widzialnego, kamery termowizyjne mają zwykle mniejszą rozdzielczość; dobrze widzą natomiast przez dym (EFW1 s. 12)."
  },
  {
    "id": 45,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które zależności poprawnie porównują klasyczny wzór Rayleigha-Jeansa ze wzorem Plancka dla promieniowania ciała doskonale czarnego?",
    "options": [
      {
        "text": "Dla dużych długości fal ($\\lambda \\to \\infty$) wzór Plancka upraszcza się do wzoru Rayleigha-Jeansa.",
        "isCorrect": true
      },
      {
        "text": "Dla małych długości fal ($\\lambda \\to 0$) czynnik $e^{hc/(\\lambda k_B T)}$ w mianowniku gasi rozbieżność.",
        "isCorrect": true
      },
      {
        "text": "Wzór Rayleigha-Jeansa ($S \\propto T/\\lambda^4$) poprawnie przewiduje spadek emisji do zera przy $\\lambda \\to 0$.",
        "isCorrect": false
      },
      {
        "text": "Wzór Plancka daje nieskończoną moc promieniowania w dalekiej podczerwieni dla niskich temperatur $T$.",
        "isCorrect": false
      }
    ],
    "explanation": "Pełny wzór Plancka $S(\\lambda,T) = \\frac{2\\pi hc^2}{\\lambda^5}\\frac{1}{e^{hc/(\\lambda k_B T)} - 1}$ przechodzi dla dużych $\\lambda$ (gdy $e^x - 1 \\approx x$) dokładnie w klasyczne prawo Rayleigha-Jeansa ($2\\pi c k_B T / \\lambda^4$). Natomiast dla małych $\\lambda$ eksponenta w mianowniku rośnie szybciej niż $1/\\lambda^5$, usuwając katastrofę w nadfiolecie."
  },
  {
    "id": 46,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Zgodnie z hipotezą kwantowania Plancka ($E_n = nh\\nu$), jak zmieni się odstęp energetyczny $\\Delta E$ między dwoma sąsiednimi poziomami oscylatora harmonicznego, gdy jego częstotliwość $\\nu$ wzrośnie trzykrotnie?",
    "options": [
      {
        "text": "Odstęp $\\Delta E = h\\nu$ wzrośnie dokładnie trzykrotnie.",
        "isCorrect": true
      },
      {
        "text": "Odstęp $\\Delta E = h\\nu$ wzrośnie dokładnie dziewięciokrotnie.",
        "isCorrect": false
      },
      {
        "text": "Odstęp $\\Delta E = h\\nu$ zmaleje dokładnie trzykrotnie.",
        "isCorrect": false
      },
      {
        "text": "Odstęp $\\Delta E = h\\nu$ pozostanie dokładnie taki sam.",
        "isCorrect": false
      }
    ],
    "explanation": "Kolejne dozwolone poziomy oscylatora Plancka wynoszą $0, h\\nu, 2h\\nu, 3h\\nu, \\dots$, są więc rozmieszczone równomiernie co $\\Delta E = h\\nu$. Odstęp ten jest liniowo proporcjonalny do częstotliwości $\\nu$, więc przy trzykrotnym wzroście $\\nu$ rośnie trzykrotnie."
  },
  {
    "id": 47,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które zależności poprawnie wiążą energię $E$, pęd $p$, częstotliwość $\\nu$ oraz długość fali $\\lambda$ pojedynczego fotonu w próżni?",
    "options": [
      {
        "text": "Dwukrotne skrócenie długości fali $\\lambda$ powoduje podwojenie energii $E = hc/\\lambda$ fotonu.",
        "isCorrect": true
      },
      {
        "text": "Pęd fotonu wyraża się wzorem $p = E/c = h/\\lambda$ i rośnie wraz ze wzrostem częstotliwości $\\nu$.",
        "isCorrect": true
      },
      {
        "text": "Fotony promieniowania $\\gamma$ mają znacznie większy pęd niż fotony światła widzialnego w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Im dłuższa jest fala elektromagnetyczna $\\lambda$, tym większa jest energia pojedynczego fotonu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla fotonu $E = h\\nu = hc/\\lambda$ oraz $p = E/c = h/\\lambda$. Zarówno energia, jak i pęd fotonu są wprost proporcjonalne do częstotliwości $\\nu$ i odwrotnie proporcjonalne do długości fali $\\lambda$ — krótsza fala (np. $\\gamma$) oznacza większą energię i większy pęd."
  },
  {
    "id": 48,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Prędkość nierelatywistycznego elektronu wzrosła dwukrotnie ($v' = 2v$). Jak zmieni się towarzysząca mu długość fali materii de Broglie'a?",
    "options": [
      {
        "text": "Zmaleje dokładnie dwukrotnie, ponieważ $\\lambda = h/(mv)$ jest odwrotnie proporcjonalna do $v$.",
        "isCorrect": true
      },
      {
        "text": "Zmaleje dokładnie czterokrotnie, ponieważ $\\lambda$ jest odwrotnie proporcjonalna do $v^2$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Wzrośnie dokładnie dwukrotnie, ponieważ $\\lambda$ rośnie liniowo z prędkością cząstki w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Pozostanie bez zmian, ponieważ zależy wyłącznie od masy spoczynkowej elektronu w stanie podstawowym.",
        "isCorrect": false
      }
    ],
    "explanation": "Ze wzoru de Broglie'a $\\lambda = \\frac{h}{p} = \\frac{h}{mv}$ długość fali materii dla ruchu nierelatywistycznego jest odwrotnie proporcjonalna do prędkości $v$. Podwojenie prędkości podwaja pęd, a więc skraca długość fali de Broglie'a dokładnie dwukrotnie."
  },
  {
    "id": 49,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Energia kinetyczna nierelatywistycznego elektronu wzrosła czterokrotnie ($E_k' = 4E_k$). Jak zmieniła się jego długość fali de Broglie'a?",
    "options": [
      {
        "text": "Zmaleje dwukrotnie, ponieważ $\\lambda = h/\\sqrt{2mE_k}$ jest odwrotnie proporcjonalna do $\\sqrt{E_k}$.",
        "isCorrect": true
      },
      {
        "text": "Zmaleje czterokrotnie, ponieważ długość fali $\\lambda$ jest odwrotnie proporcjonalna do $E_k$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Zmaleje szesnastokrotnie, ponieważ długość fali $\\lambda$ jest odwrotnie proporcjonalna do $E_k^2$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Wzrośnie dwukrotnie, ponieważ długość fali $\\lambda$ jest wprost proporcjonalna do $\\sqrt{E_k}$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W mechanice nierelatywistycznej $E_k = p^2/(2m)$, skąd $p = \\sqrt{2mE_k}$ oraz $\\lambda = \\frac{h}{\\sqrt{2mE_k}}$. Czterokrotny wzrost energii kinetycznej (np. czterokrotny wzrost napięcia przyspieszającego $U$) podwaja pęd, więc długość fali de Broglie'a maleje $\\sqrt{4} = 2$ razy."
  },
  {
    "id": 50,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Elektron i proton poruszają się z JEDNAKOWĄ prędkością $v$. Jak ma się długość fali de Broglie'a elektronu ($\\lambda_e$) do długości fali protonu ($\\lambda_p$)?",
    "options": [
      {
        "text": "$\\lambda_e$ jest ok. $1836\\times$ większa od $\\lambda_p$, bo proton ma $1836\\times$ większą masę.",
        "isCorrect": true
      },
      {
        "text": "$\\lambda_p$ jest ok. $1836\\times$ większa od $\\lambda_e$, bo proton ma większą masę i pęd w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "$\\lambda_e$ jest dokładnie równa $\\lambda_p$, bo obie cząstki mają tę samą prędkość $v$ w każdym atomie.",
        "isCorrect": false
      },
      {
        "text": "$\\lambda_e$ jest ok. $43\\times$ większa od $\\lambda_p$, bo długość fali zależy jak $1/\\sqrt{m}$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Przy tej samej prędkości $v$ zachodzi $\\lambda = \\frac{h}{mv}$, więc długość fali jest odwrotnie proporcjonalna do masy cząstki: $\\frac{\\lambda_e}{\\lambda_p} = \\frac{m_p}{m_e} \\approx 1836$. (Natomiast przy tej samej energii kinetycznej stosunek wynosiłby $\\sqrt{m_p/m_e} \\approx 43$!)"
  },
  {
    "id": 51,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które ze stwierdzeń poprawnie opisują przykłady obliczeń długości fali de Broglie'a podane na wykładzie (EFW1 s. 22)?",
    "options": [
      {
        "text": "Niskoenergetyczny elektron ($E_k \\approx 50\\text{ eV}$) ma $\\lambda$ porównywalną z odległością atomów w sieci w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Dla piłki tenisowej ($m = 0{,}057\\text{ kg}, v = 25\\text{ m/s}$) długość $\\lambda$ to ok. $10^{-19}$ rozmiaru jądra $^{16}\\text{O}$.",
        "isCorrect": true
      },
      {
        "text": "Zwiększenie napięcia przyspieszającego $U$ w dziale elektronowym zawsze wydłuża falę materii de Broglie'a w tym doświadczeniu.",
        "isCorrect": false
      },
      {
        "text": "Dla lecącej piłki tenisowej długość fali $\\lambda$ wynosi ok. $1\\text{ mm}$, więc łatwo ulega dyfrakcji na siatce w całej objętości.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie 22 wykładu EFW1 zestawiono dwa przykłady: elektron o $E_k = 50\\text{ eV}$ ma $\\lambda \\approx 1{,}7\\text{ Å}$ (rzędu stałej sieci kryształu — stąd udana dyfrakcja na niklu!), podczas gdy piłka tenisowa ma $\\lambda \\sim 10^{-34}\\text{ m}$ ($\\sim 10^{-19}$ rozmiaru jądra tlenu). Wzrost napięcia $U$ zwiększa pęd i SKRACA $\\lambda$."
  },
  {
    "id": 52,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Na wykresie zależności potencjału hamującego $V_h$ fotoelektronów od częstotliwości światła $\\nu$ (EFW1 s. 23) dla różnych metali otrzymujemy równoległe linie proste. Co wyznacza ich nachylenie oraz punkt przecięcia z osią $\\nu$?",
    "options": [
      {
        "text": "Nachylenie wynosi $h/e$ (jednakowe dla wszystkich metali), a przecięcie z osią $\\nu$ to $\\nu_0 = W/h$.",
        "isCorrect": true
      },
      {
        "text": "Nachylenie wynosi $W/e$ (inne dla każdego metalu), a przecięcie z osią $\\nu$ jest zawsze równe zero w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Nachylenie zależy liniowo od natężenia światła, a przecięcie z osią $\\nu$ od masy elektronu w każdym atomie.",
        "isCorrect": false
      },
      {
        "text": "Nachylenie jest zawsze ujemne i wynosi $-h/e$, a proste zbiegają się w początku układu w stanie podstawowym.",
        "isCorrect": false
      }
    ],
    "explanation": "Z równania Einsteina $eV_h = E_{k,\\max} = h\\nu - W$ po podzieleniu przez $e$ otrzymujemy $V_h(\\nu) = \\frac{h}{e}\\nu - \\frac{W}{e}$. Wszystkie metale dają więc proste o tym samym współczynniku kierunkowym $h/e$ (co pozwoliło Millikanowi precyzyjnie wyznaczyć stałą Plancka $h$), przesunięte w poziomie o częstotliwość graniczną $\\nu_0 = W/h$."
  },
  {
    "id": 53,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Na płytkę metalową o pracy wyjścia $W = 2{,}5\\text{ eV}$ skierowano bardzo silną wiązkę światła złożoną z fotonów o energii $E = 2{,}0\\text{ eV}$. Ile wynosi maksymalna energia kinetyczna fotoelektronów?",
    "options": [
      {
        "text": "Emisja w ogóle nie zachodzi, bo energia jednego fotonu jest mniejsza niż $W$.",
        "isCorrect": true
      },
      {
        "text": "Wynosi $0{,}5\\text{ eV}$, ponieważ nadmiar pracy wyjścia zamienia się w ruch.",
        "isCorrect": false
      },
      {
        "text": "Wynosi $1{,}5\\text{ eV}$, ponieważ elektron pochłania naraz dwa fotony po $2{,}0\\text{ eV}$.",
        "isCorrect": false
      },
      {
        "text": "Wynosi $4{,}5\\text{ eV}$, ponieważ energia kinetyczna to suma energii fotonu i $W$.",
        "isCorrect": false
      }
    ],
    "explanation": "W zjawisku fotoelektrycznym pojedynczy elektron pochłania energię tylko jednego fotonu ($h\\nu$). Skoro $h\\nu = 2{,}0\\text{ eV} < W = 2{,}5\\text{ eV}$, warunek progowy $\\nu \\ge \\nu_0$ nie jest spełniony i żaden elektron nie zostanie wybity niezależnie od natężenia wiązki."
  },
  {
    "id": 54,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które ze stwierdzeń poprawnie opisują wpływ częstotliwości $\\nu$, natężenia światła i pracy wyjścia $W$ w zjawisku fotoelektrycznym (dla $\\nu > \\nu_0$)?",
    "options": [
      {
        "text": "Im mniejsza praca wyjścia $W$ metalu, tym niższa jego częstotliwość graniczna $\\nu_0 = W/h$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Zwiększenie częstotliwości $\\nu$ ponad $\\nu_0$ daje liniowy wzrost maksymalnej energii $E_{k,\\max}$.",
        "isCorrect": true
      },
      {
        "text": "Zwiększenie natężenia światła przy stałym $\\nu$ zwiększa proporcjonalnie energię $E_{k,\\max}$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Elektrony opuszczają metal z mniejszą energią niż $E_{k,\\max}$, bo nie zderzają się w metalu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ $\\nu_0 = W/h$, mniejsza praca wyjścia oznacza niższy próg częstotliwości, a z $E_{k,\\max} = h\\nu - W$ energia maksymalna rośnie liniowo z $\\nu$ (nie zależy od natężenia!). Elektrony z głębszych warstw tracą dodatkową energię $W' > W$ w zderzeniach wewnątrz metalu, stąd ich energia jest mniejsza niż $E_{k,\\max}$."
  },
  {
    "id": 55,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "W doświadczeniu Comptona foton uległ rozproszeniu na swobodnym elektronie pod kątem prostym ($\\theta = 90^\\circ$). Ile wynosi przyrost jego długości fali $\\Delta\\lambda = \\lambda' - \\lambda$?",
    "options": [
      {
        "text": "$\\Delta\\lambda = \\lambda_C \\approx 0{,}0243\\text{ Å}$ (równy dokładnie comptonowskiej długości fali).",
        "isCorrect": true
      },
      {
        "text": "$\\Delta\\lambda = 2\\lambda_C \\approx 0{,}0486\\text{ Å}$ (dwukrotność comptonowskiej długości fali).",
        "isCorrect": false
      },
      {
        "text": "$\\Delta\\lambda = 0\\text{ Å}$ (pod kątem prostym długość fali fotonu nie ulega zmianie) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "$\\Delta\\lambda = \\frac{1}{2}\\lambda_C \\approx 0{,}0121\\text{ Å}$ (połowa comptonowskiej długości fali).",
        "isCorrect": false
      }
    ],
    "explanation": "Ze wzoru Comptona $\\Delta\\lambda = \\lambda_C (1 - \\cos\\theta)$ dla $\\theta = 90^\\circ$ mamy $\\cos 90^\\circ = 0$, więc $\\Delta\\lambda = \\lambda_C (1 - 0) = \\lambda_C = \\frac{h}{m_e c} \\approx 0{,}0243\\text{ Å}$."
  },
  {
    "id": 56,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Ile wynosi przesunięcie długości fali $\\Delta\\lambda$ w efekcie Comptona dla kąta rozproszenia $\\theta = 60^\\circ$ ($\\cos 60^\\circ = 1/2$)?",
    "options": [
      {
        "text": "$\\Delta\\lambda = \\frac{1}{2}\\lambda_C$ (połowa comptonowskiej długości fali).",
        "isCorrect": true
      },
      {
        "text": "$\\Delta\\lambda = \\lambda_C$ (dokładnie comptonowska długość fali).",
        "isCorrect": false
      },
      {
        "text": "$\\Delta\\lambda = \\frac{3}{2}\\lambda_C$ (półtora comptonowskiej długości fali).",
        "isCorrect": false
      },
      {
        "text": "$\\Delta\\lambda = 2\\lambda_C$ (dwukrotność comptonowskiej długości fali).",
        "isCorrect": false
      }
    ],
    "explanation": "Podstawiając $\\cos 60^\\circ = 1/2$ do wzoru Comptona $\\Delta\\lambda = \\lambda_C(1 - \\cos\\theta)$, otrzymujemy $\\Delta\\lambda = \\lambda_C(1 - 1/2) = \\frac{1}{2}\\lambda_C \\approx 0{,}0121\\text{ Å}$."
  },
  {
    "id": 57,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które ze stwierdzeń poprawnie opisują wielkość efektu Comptona oraz zasady zachowania w tym zderzeniu (EFW1 s. 26–27)?",
    "options": [
      {
        "text": "W zderzeniu spełnione są relatywistyczne zasady zachowania energii oraz pędu w tym doświadczeniu.",
        "isCorrect": true
      },
      {
        "text": "Dla kąta $\\theta = 0^\\circ$ przesunięcie wynosi $0$, a dla rozproszenia wstecznego $2\\lambda_C$.",
        "isCorrect": true
      },
      {
        "text": "Względna strata energii fotonu jest większa dla promieni $\\gamma$ niż dla miękkich X w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Comptonowska długość fali $\\lambda_C$ rośnie proporcjonalnie do długości padającej fali w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Stała $\\lambda_C = h/(m_e c) \\approx 0{,}0243\\text{ Å}$ zależy wyłącznie od stałych fundamentalnych (NIE od $\\lambda$ fotonu!). Na slajdzie 27 EFW1 podano przykład dla $\\theta = 90^\\circ$: foton X ($1\\text{ Å}$) traci $2{,}4\\%$ energii, a krótszy foton $\\gamma$ ($0{,}0188\\text{ Å}$) aż $57\\%$."
  },
  {
    "id": 58,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Foton promieniowania $\\gamma$ o energii $E_\\gamma = 2{,}022\\text{ MeV}$ uległ kreacji pary elektron–pozyton w polu ciężkiego jądra atomowego. Ile wynosi w przybliżeniu łączna energia kinetyczna powstałego elektronu i pozytonu?",
    "options": [
      {
        "text": "Około $1{,}000\\text{ MeV}$ (nadwyżka ponad energię progową $2m_e c^2 = 1{,}022\\text{ MeV}$).",
        "isCorrect": true
      },
      {
        "text": "Około $1{,}511\\text{ MeV}$ (nadwyżka ponad energię spoczynkową jednego elektronu) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Około $2{,}022\\text{ MeV}$ (cała energia fotonu zamienia się w energię kinetyczną) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Około $0{,}000\\text{ MeV}$ (całą nadwyżkę energii przejmuje zawsze ciężkie jądro) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Z zasady zachowania energii $E_\\gamma = 2m_e c^2 + E_{k,e^-} + E_{k,e^+}$ (ciężkie jądro przejmuje pęd, ale z racji dużej masy pobiera znikomą energię kinetyczną). Ponieważ $2m_e c^2 = 1{,}022\\text{ MeV}$, łączna energia kinetyczna pary wynosi $2{,}022 - 1{,}022 = 1{,}000\\text{ MeV}$."
  },
  {
    "id": 59,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które ze stwierdzeń na temat obserwacji kreacji par w komorze pęcherzykowej oraz kreacji cięższych par (EFW1 s. 28) są prawdziwe?",
    "options": [
      {
        "text": "W polu magnetycznym $B$ tory elektronu i pozytonu zakrzywiają się w przeciwne strony.",
        "isCorrect": true
      },
      {
        "text": "Możliwa jest kreacja par proton–antyproton, lecz wymaga fotonu o energii ponad $1{,}87\\text{ GeV}$.",
        "isCorrect": true
      },
      {
        "text": "W polu magnetycznym $B$ elektron i pozyton zakrzywiają się zawsze w tę samą stronę w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Kreacja pary proton–antyproton ma identyczny próg energetyczny ($1{,}022\\text{ MeV}$) co $e^- e^+$.",
        "isCorrect": false
      }
    ],
    "explanation": "Na zdjęciu komory pęcherzykowej ze slajdu 28 EFW1 widać charakterystyczne dwie spirale wygięte w przeciwne strony — to skutek przeciwnych znaków ładunku elektronu ($-e$) i pozytonu ($+e$) w polu magnetycznym $B$. Kreacja pary $p\\bar{p}$ jest możliwa, ale próg to $2m_p c^2 \\approx 1876{,}5\\text{ MeV} \\approx 1{,}88\\text{ GeV}$."
  },
  {
    "id": 60,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które ze stwierdzeń poprawnie opisują doświadczenia dowodzące falowej natury elektronów (EFW1 s. 30–31)?",
    "options": [
      {
        "text": "W doświadczeniu Davissona-Germera elektrony ulegały dyfrakcji na sieci krystalicznej niklu w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Wiązka elektronów przechodząca przez podwójną szczelinę tworzy na ekranie prążki interferencyjne.",
        "isCorrect": true
      },
      {
        "text": "W doświadczeniu z podwójną szczeliną elektrony tworzą wyłącznie dwa ostre paski za szczelinami w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Kąty maksimów dyfrakcji elektronów na niklu nie zgadzały się z długością fali de Broglie'a w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zarówno doświadczenie Davissona-Germera (dyfrakcja elektronów na monokrysztale Ni, świetna zgodność z prawem Bragga i $\\lambda = h/p$), jak i interferencja wiązki elektronów na podwójnej szczelinie (EFW1 s. 30–31) stanowią bezpośrednie dowody falowej natury materii."
  },
  {
    "id": 61,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Elektron w atomie wodoru (model Bohra) przechodzi z pierwszego stanu wzbudzonego ($n = 2$, $E_2 = -3{,}4\\text{ eV}$) do stanu podstawowego ($n = 1$, $E_1 = -13{,}6\\text{ eV}$). Jaka jest energia wyemitowanego fotonu?",
    "options": [
      {
        "text": "$h\\nu = 10{,}2\\text{ eV}$ (linia z nadfioletowej serii Lymana).",
        "isCorrect": true
      },
      {
        "text": "$h\\nu = 17{,}0\\text{ eV}$ (suma wartości bezwzględnych obu poziomów).",
        "isCorrect": false
      },
      {
        "text": "$h\\nu = 3{,}4\\text{ eV}$ (równa modułowi energii początkowego poziomu).",
        "isCorrect": false
      },
      {
        "text": "$h\\nu = 13{,}6\\text{ eV}$ (równa pełnej energii jonizacji wodoru).",
        "isCorrect": false
      }
    ],
    "explanation": "Z trzeciego postulatu Bohra energia wyemitowanego fotonu wynosi $h\\nu = E_2 - E_1 = (-3{,}4\\text{ eV}) - (-13{,}6\\text{ eV}) = 10{,}2\\text{ eV}$. Ponieważ przejście kończy się na $n = 1$, jest to pierwsza linia ($K_\\alpha$, $122\\text{ nm}$) nadfioletowej serii Lymana."
  },
  {
    "id": 62,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Ile razy promień czwartej orbity ($n = 4$) elektronu w modelu Bohra atomu wodoru jest większy od promienia drugiej orbity ($n = 2$)?",
    "options": [
      {
        "text": "Dokładnie $4$ razy, ponieważ promień rośnie jak $n^2$ ($16 a_0 / 4 a_0$).",
        "isCorrect": true
      },
      {
        "text": "Dokładnie $2$ razy, ponieważ promień rośnie liniowo z liczbą $n$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $16$ razy, ponieważ promień rośnie jak czwarta potęga $n$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $8$ razy, ponieważ promień rośnie jak sześcian liczby $n$.",
        "isCorrect": false
      }
    ],
    "explanation": "W modelu Bohra $r_n = a_0 n^2$, więc $r_4 = 16 a_0$, a $r_2 = 4 a_0$. Ich stosunek wynosi $r_4 / r_2 = 16 / 4 = 4$."
  },
  {
    "id": 63,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Jak w modelu Bohra atomu wodoru zmieniają się wybrane wielkości fizyczne elektronu wraz ze WZROSTEM głównej liczby kwantowej $n$?",
    "options": [
      {
        "text": "Promień orbity $r_n = a_0 n^2$ oraz moment pędu $L_n = n\\hbar$ rosną wraz z liczbą $n$.",
        "isCorrect": true
      },
      {
        "text": "Energia $E_n = -13{,}6\\text{ eV}/n^2$ rośnie algebraicznie (zbliża się do $0$ od dołu).",
        "isCorrect": true
      },
      {
        "text": "Prędkość elektronu na orbicie $v_n \\propto 1/n$ maleje wraz ze wzrostem numeru orbity.",
        "isCorrect": true
      },
      {
        "text": "Odległość energetyczna sąsiednich poziomów ($E_{n+1} - E_n$) gwałtownie rośnie z $n$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W atomie wodoru ze wzrostem $n$ rośnie promień ($\\propto n^2$) i moment pędu ($\\propto n$), energia zbliża się do zera (rośnie od $-13{,}6\\text{ eV}$ ku $0$, a odstępy między sąsiednimi poziomami MALEJĄ!), zaś z warunku $mvr = n\\hbar$ i $r \\propto n^2$ prędkość elektronu $v_n \\propto 1/n$ maleje."
  },
  {
    "id": 64,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które ze stwierdzeń poprawnie porównują widmo EMISYJNE oraz widmo ABSORPCYJNE gazowego wodoru (EFW1 s. 36)?",
    "options": [
      {
        "text": "Widmo emisyjne to jasne prążki na ciemnym tle z przeskoków elektronów na niższe poziomy w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Widmo absorpcyjne to ciemne linie na tle widma ciągłego w tych samych długościach fal $\\lambda$.",
        "isCorrect": true
      },
      {
        "text": "Położenia linii absorpcyjnych są całkowicie inne niż położenia linii emisyjnych tego atomu w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Widmo absorpcyjne powstaje, gdy wzbudzony gaz samorzutnie emituje fotony w ciemności w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ absorpcja i emisja w tym samym atomie zachodzą między tymi samymi skwantowanymi poziomami energetycznymi ($\\Delta E = h\\nu$), ciemne linie w widmie absorpcyjnym leżą dokładnie w tych samych długościach fal co jasne linie w widmie emisyjnym."
  },
  {
    "id": 65,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Atom wodoru znajduje się w pierwszym stanie wzbudzonym ($n = 2$, $E_2 = -3{,}4\\text{ eV}$). Jaka jest minimalna energia fotonu potrzebna do zjonizowania tego atomu z poziomu $n = 2$?",
    "options": [
      {
        "text": "Dokładnie $3{,}4\\text{ eV}$ (przejście elektronu z $E_2 = -3{,}4\\text{ eV}$ do zera).",
        "isCorrect": true
      },
      {
        "text": "Dokładnie $13{,}6\\text{ eV}$ (energia jonizacji jest stała dla każdego $n$) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $10{,}2\\text{ eV}$ (różnica między poziomem $n = 2$ a poziomem $1$) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $6{,}8\\text{ eV}$ (połowa energii jonizacji stanu podstawowego) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Jonizacja oznacza przeniesienie elektronu do stanu swobodnego ($n \\to \\infty$, gdzie $E_\\infty = 0$). Ze stanu wzbudzonego $n = 2$ ($E_2 = -3{,}4\\text{ eV}$) wystarczy zatem dostarczyć $|E_2| = 3{,}4\\text{ eV}$."
  },
  {
    "id": 66,
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych układów atomowych lub jonowych MOŻNA poprawnie opisać za pomocą modelu Bohra (EFW1 s. 38)?",
    "options": [
      {
        "text": "Neutralny atom wodoru ($\\text{H}$, $Z = 1$, jeden elektron) oraz jego izotop deuter.",
        "isCorrect": true
      },
      {
        "text": "Jednokrotnie zjonizowany hel ($\\text{He}^+$) oraz dwukrotnie zjonizowany lit ($\\text{Li}^{2+}$).",
        "isCorrect": true
      },
      {
        "text": "Neutralny atom helu ($\\text{He}$, $Z = 2$, dwa oddziałujące ze sobą elektrony) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dowolny wieloelektronowy atom metalu przejściowego (np. żelazo $_{26}\\text{Fe}$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Model Bohra działa WYŁĄCZNIE dla układów jednoelektronowych (wodoropodobnych): $\\text{H}, \\text{He}^+, \\text{Li}^{2+}$ (EFW1 s. 38), gdzie nie występuje odpychanie między elektronami. Nie działa nawet dla dwuelektronowego neutralnego atomu helu $\\text{He}$."
  },
  {
    "id": 67,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Który zapis przedstawia poprawne zależne od czasu jednowymiarowe równanie Schrödingera?",
    "options": [
      {
        "text": "$i\\hbar \\frac{\\partial \\Psi(x,t)}{\\partial t} = -\\frac{\\hbar^2}{2m} \\frac{\\partial^2 \\Psi(x,t)}{\\partial x^2} + V(x,t)\\Psi(x,t)$",
        "isCorrect": true
      },
      {
        "text": "$i\\hbar \\frac{\\partial^2 \\Psi(x,t)}{\\partial t^2} = -\\frac{\\hbar^2}{2m} \\frac{\\partial \\Psi(x,t)}{\\partial x} + V(x,t)\\Psi(x,t)$",
        "isCorrect": false
      },
      {
        "text": "$\\hbar \\frac{\\partial \\Psi(x,t)}{\\partial t} = +\\frac{\\hbar^2}{2m} \\frac{\\partial^2 \\Psi(x,t)}{\\partial x^2} - V(x,t)\\Psi(x,t)$",
        "isCorrect": false
      },
      {
        "text": "$i\\hbar \\frac{\\partial \\Psi(x,t)}{\\partial t} = -\\frac{2m}{\\hbar^2} \\frac{\\partial^2 \\Psi(x,t)}{\\partial x^2} + E(x,t)\\Psi(x,t)$",
        "isCorrect": false
      }
    ],
    "explanation": "Zależne od czasu równanie Schrödingera w 1D ma postać $i\\hbar \\frac{\\partial \\Psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\frac{\\partial^2 \\Psi}{\\partial x^2} + V\\Psi$. Zawiera pierwszą pochodną po czasie (z jednostką urojoną $i$) oraz drugą pochodną przestrzenną z czynnikiem $-\\frac{\\hbar^2}{2m}$ (operator energii kinetycznej) i człon energii potencjalnej $+V\\Psi$."
  },
  {
    "id": 68,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Kiedy można stosować niezależne od czasu (stacjonarne) równanie Schrödingera? (pytanie z kolokwium)",
    "options": [
      {
        "text": "Gdy energia potencjalna (potencjał $V$) nie zależy od czasu.",
        "isCorrect": true
      },
      {
        "text": "Gdy prędkość cząstki jest mała w porównaniu z prędkością światła.",
        "isCorrect": false
      },
      {
        "text": "Gdy potencjał $V$ zmienia się harmonicznie w funkcji czasu.",
        "isCorrect": false
      },
      {
        "text": "Zawsze w kartezjańskim układzie współrzędnych dla dowolnego $V$.",
        "isCorrect": false
      }
    ],
    "explanation": "To jedno z najczęstszych pytań na kolokwiach z EFW! Niezależne od czasu równanie Schrödingera $-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2} + V(x)\\psi(x) = E\\psi(x)$ otrzymuje się metodą separacji zmiennych $\\Psi(x,t) = \\psi(x)f(t)$, która jest możliwa wyłącznie wtedy, gdy potencjał $V$ nie zależy jawnie od czasu ($V = V(x)$ lub $V = V(\\vec{r})$)."
  },
  {
    "id": 69,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Który zapis przedstawia poprawne niezależne od czasu równanie Schrödingera w trzech wymiarach (3D)?",
    "options": [
      {
        "text": "$-\\frac{\\hbar^2}{2m} \\nabla^2 \\psi(\\vec{r}) + V(\\vec{r})\\psi(\\vec{r}) = E\\psi(\\vec{r})$",
        "isCorrect": true
      },
      {
        "text": "$+\\frac{\\hbar^2}{2m} \\nabla^2 \\psi(\\vec{r}) + V(\\vec{r})\\psi(\\vec{r}) = i\\hbar\\psi(\\vec{r})$",
        "isCorrect": false
      },
      {
        "text": "$-\\frac{\\hbar}{2m} \\nabla \\psi(\\vec{r}) + E\\psi(\\vec{r}) = V(\\vec{r})\\psi(\\vec{r})$",
        "isCorrect": false
      },
      {
        "text": "$-\\frac{2m}{\\hbar^2} \\nabla^2 \\psi(\\vec{r}) - V(\\vec{r})\\psi(\\vec{r}) = E\\psi(\\vec{r})$",
        "isCorrect": false
      }
    ],
    "explanation": "W trzech wymiarach drugą pochodną $\\frac{d^2}{dx^2}$ zastępuje operator Laplace'a (laplasjan) $\\nabla^2 = \\frac{\\partial^2}{\\partial x^2} + \\frac{\\partial^2}{\\partial y^2} + \\frac{\\partial^2}{\\partial z^2}$. Równanie stacjonarne ma postać $-\\frac{\\hbar^2}{2m}\\nabla^2\\psi + V\\psi = E\\psi$, gdzie $E$ oznacza całkowitą energię cząstki w stanie stacjonarnym."
  },
  {
    "id": 70,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które opisy symboli występujących w zależnym od czasu równaniu Schrödingera są poprawne?",
    "options": [
      {
        "text": "$\\hbar = h/(2\\pi)$ oznacza zredukowaną stałą Plancka (stałą Diraca).",
        "isCorrect": true
      },
      {
        "text": "$\\Psi(x,t)$ oznacza zespoloną funkcję falową cząstki w chwili $t$.",
        "isCorrect": true
      },
      {
        "text": "$V(x,t)$ oznacza prędkość grupową pakietu falowego cząstki w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "$i$ oznacza natężenie prądu elektrycznego w układzie kwantowym w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W zależnym od czasu równaniu Schrödingera $\\hbar = h/(2\\pi)$ to zredukowana stała Plancka, $\\Psi(x,t)$ to zespolona funkcja falowa, $V(x,t)$ to energia potencjalna (nie prędkość!), a $i$ to jednostka urojona ($i^2 = -1$)."
  },
  {
    "id": 71,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Jaką postać ma część czasowa $f(t)$ funkcji falowej w stanie stacjonarnym $\\Psi(x,t) = \\psi(x)f(t)$ o energii $E$?",
    "options": [
      {
        "text": "$f(t) = e^{-iEt/\\hbar}$, więc gęstość $|\\Psi(x,t)|^2$ nie zależy od czasu.",
        "isCorrect": true
      },
      {
        "text": "$f(t) = e^{-Et/\\hbar}$, więc gęstość $|\\Psi(x,t)|^2$ zanika w czasie w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "$f(t) = \\sin(Et/\\hbar)$, więc gęstość $|\\Psi(x,t)|^2$ okresowo drga w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "$f(t) = e^{+Et/\\hbar}$, więc gęstość $|\\Psi(x,t)|^2$ szybko rośnie w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Po separacji zmiennych równanie dla części czasowej daje $f(t) = e^{-i\\omega t} = e^{-iEt/\\hbar}$. Ponieważ dla dowolnej liczby rzeczywistej moduł $|e^{-i\\omega t}|^2 = e^{+i\\omega t}e^{-i\\omega t} = 1$, gęstość prawdopodobieństwa $|\\Psi(x,t)|^2 = |\\psi(x)|^2$ jest stała w czasie — stąd nazwa „stan stacjonarny”."
  },
  {
    "id": 72,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń poprawnie opisują funkcję falową $\\Psi(x,t)$ i interpretację Maxa Borna?",
    "options": [
      {
        "text": "Kwadrat modułu $|\\Psi(x,t)|^2 = \\Psi^*\\Psi$ jest gęstością prawdopodobieństwa cząstki.",
        "isCorrect": true
      },
      {
        "text": "Całka $\\int_{-\\infty}^{+\\infty}|\\Psi|^2 dx = 1$ wyraża warunek normalizacji funkcji falowej.",
        "isCorrect": true
      },
      {
        "text": "Sama funkcja falowa $\\Psi(x,t)$ jest zespolona i nie jest bezpośrednio mierzalna.",
        "isCorrect": true
      },
      {
        "text": "Wielkość $|\\Psi(x,t)|^2$ wyznacza dokładny klasyczny tor ruchu cząstki w czasie w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Według interpretacji statystycznej Borna funkcja falowa $\\Psi$ jest zespolona i niemierzalna bezpośrednio, natomiast $\\rho = |\\Psi|^2 = \\Psi^*\\Psi$ oznacza gęstość prawdopodobieństwa (znormalizowaną do $1$). Mechanika kwantowa nie wyznacza klasycznego toru."
  },
  {
    "id": 73,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Co wyraża warunek normalizacji funkcji falowej $\\int_{-\\infty}^{+\\infty} |\\Psi(x,t)|^2\\,dx = 1$?",
    "options": [
      {
        "text": "Całkowite prawdopodobieństwo znalezienia cząstki gdziekolwiek w przestrzeni wynosi 1.",
        "isCorrect": true
      },
      {
        "text": "Maksymalna wartość amplitudy funkcji falowej w każdym punkcie jest równa dokładnie 1.",
        "isCorrect": false
      },
      {
        "text": "Średnie położenie cząstki w układzie współrzędnych jest zawsze równe jednej jednostce.",
        "isCorrect": false
      },
      {
        "text": "Energia całkowita cząstki w stanie podstawowym musi być zawsze większa lub równa 1.",
        "isCorrect": false
      }
    ],
    "explanation": "Warunek normalizacji oznacza pewność (prawdopodobieństwo równe $1$, czyli $100\\%$), że cząstka istnieje gdzieś w całej przestrzeni. Aby całka była zbieżna i możliwa do znormalizowania, funkcja falowa stanu związanego musi dążyć do zera w nieskończoności ($\\lim_{x\\to\\pm\\infty}\\Psi(x) = 0$)."
  },
  {
    "id": 74,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które z poniższych warunków MUSI spełniać fizycznie poprawna funkcja falowa $\\psi(x)$ (dla skończonego potencjału)?",
    "options": [
      {
        "text": "Musi być wszędzie skończona i jednowartościowa w przestrzeni.",
        "isCorrect": true
      },
      {
        "text": "Musi być ciągła wraz ze swoją pierwszą pochodną $d\\psi/dx$.",
        "isCorrect": true
      },
      {
        "text": "Musi dążyć do zera w nieskończoności dla stanów związanych.",
        "isCorrect": true
      },
      {
        "text": "Musi przyjmować wyłącznie wartości rzeczywiste i dodatnie w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Poprawna fizycznie funkcja falowa jest na ogół funkcją zespoloną (może przyjmować wartości ujemne i zespolone!). Musi natomiast być skończona, jednowartościowa (dla jednoznacznego prawdopodobieństwa), ciągła wraz z pierwszą pochodną dla skończonych potencjałów (aby istniała druga pochodna w równaniu Schrödingera) oraz znikać w nieskończoności."
  },
  {
    "id": 75,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń na temat pakietu falowego w mechanice kwantowej są prawdziwe?",
    "options": [
      {
        "text": "Jest superpozycją (złożeniem) wielu fal płaskich o różnych pędach i częstotliwościach w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Reprezentuje cząstkę zlokalizowaną w ograniczonym obszarze przestrzeni ($\\Delta x < \\infty$).",
        "isCorrect": true
      },
      {
        "text": "Pojedyncza fala płaska o jednym pędzie jest zlokalizowana w jednym punkcie przestrzeni w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Im węższy pakiet w przestrzeni, tym mniejszy jest rozrzut pędów $\\Delta p$ fal składowych w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Pakiet falowy to złożenie wielu fal płaskich skupione w ograniczonym obszarze przestrzeni. Pojedyncza fala płaska rozciąga się w nieskończoność ($\\Delta x = \\infty$), a z zasady Heisenberga im węższy pakiet ($\\Delta x$ małe), tym szerszy zakres pędów ($\\Delta p$ duże) trzeba złożyć."
  },
  {
    "id": 76,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które z poniższych stwierdzeń poprawnie opisują zasadę nieoznaczoności Heisenberga?",
    "options": [
      {
        "text": "Wyraża się nierównościami $\\Delta x\\,\\Delta p_x \\ge \\hbar/2$ oraz $\\Delta E\\,\\Delta t \\ge \\hbar/2$.",
        "isCorrect": true
      },
      {
        "text": "Jest fundamentalnym ograniczeniem fizycznym, którego nie obejdzie żadna lepsza aparatura.",
        "isCorrect": true
      },
      {
        "text": "Zakazuje jednoczesnego dokładnego pomiaru składowej pędu $p_x$ oraz współrzędnej osi $y$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Wynika wyłącznie z technicznej niedokładności współczesnych przyrządów laboratoryjnych w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zasada nieoznaczoności Heisenberga ($\\Delta x\\,\\Delta p_x \\ge \\hbar/2$, $\\Delta E\\,\\Delta t \\ge \\hbar/2$) to fundamentalne prawo natury, a nie błąd aparatury. Nie dotyczy jednak różnych składowych prostopadłych — $p_x$ i $y$ można zmierzyć jednocześnie."
  },
  {
    "id": 77,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które pary wielkości fizycznych SĄ związane zasadą nieoznaczoności Heisenberga (zgodnie ze slajdem wykładowym)?",
    "options": [
      {
        "text": "Położenie wzdłuż osi $x$ ($x$) oraz składowa pędu wzdłuż osi $x$ ($p_x$).",
        "isCorrect": true
      },
      {
        "text": "Energia stanu kwantowego ($E$) oraz czas trwania tego stanu ($t$) w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Moment pędu ($L$) oraz kąt ($\\theta$), a także moment bezwładności ($I$) i $\\omega$.",
        "isCorrect": true
      },
      {
        "text": "Składowa pędu wzdłuż osi $x$ ($p_x$) oraz położenie wzdłuż osi $y$ ($y$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdach 8–9 wykładu EFW2 jako pary związane nieoznaczonością podano: $(x, p_x)$, $(E, t)$, $(L, \\theta)$ oraz $(I, \\omega)$. Zasada nieoznaczoności NIE obowiązuje dla różnych składowych pędu i położenia, takich jak $p_x$ i $y$."
  },
  {
    "id": 78,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Jak zgodnie z zasadą nieoznaczoności wiąże się szerokość przestrzenna pakietu falowego $\\Delta x$ ze składem falowym (rozrzutem pędu $\\Delta p$)?",
    "options": [
      {
        "text": "Im węższy pakiet w przestrzeni (małe $\\Delta x$), tym więcej fal o różnych pędach potrzeba (duże $\\Delta p$).",
        "isCorrect": true
      },
      {
        "text": "Im węższy pakiet w przestrzeni (małe $\\Delta x$), tym mniej fal składowych potrzeba (małe $\\Delta p$) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Pojedyncza fala płaska o jednym pędzie ($\\Delta p = 0$) jest idealnie zlokalizowana w jednym punkcie w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Szerokość pakietu w przestrzeni $\\Delta x$ jest całkowicie niezależna od liczby fal składowych w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Z relacji $\\Delta x \\cdot \\Delta p \\ge \\hbar/2$ wynika odwrotna zależność: pojedyncza fala płaska ma ściśle określony pęd ($\\Delta p \\to 0$), ale jest rozciągnięta w nieskończoność ($\\Delta x \\to \\infty$). Aby mocno zlokalizować cząstkę w małym obszarze $\\Delta x$, trzeba złożyć bardzo wiele fal o szerokim zakresie pędów (duże $\\Delta p$)."
  },
  {
    "id": 79,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń należą do założeń interpretacji kopenhaskiej mechaniki kwantowej?",
    "options": [
      {
        "text": "Opiera się na nieoznaczoności Heisenberga i zasadzie komplementarności Bohra.",
        "isCorrect": true
      },
      {
        "text": "Zawiera statystyczną interpretację kwadratu funkcji falowej Maxa Borna.",
        "isCorrect": true
      },
      {
        "text": "Sam pomiar wybiera jeden konkretny wynik spośród prawdopodobnych możliwości.",
        "isCorrect": true
      },
      {
        "text": "Zakłada, że każda cząstka ma równocześnie ściśle określony tor i naturę fali.",
        "isCorrect": false
      }
    ],
    "explanation": "Interpretacja kopenhaska (EFW2 s. 10) opiera się na trzech filarach: nieoznaczoności Heisenberga, komplementarności Bohra (nie opisuje się zjawisk równocześnie jako cząstek i fal) oraz statystycznej interpretacji Borna; pomiar wybiera wynik spośród możliwych."
  },
  {
    "id": 80,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Co głosi zasada komplementarności Nielsa Bohra w interpretacji kopenhaskiej?",
    "options": [
      {
        "text": "Aspekt falowy i cząsteczkowy uzupełniają się i nie można opisywać obserwabli obiema naraz.",
        "isCorrect": true
      },
      {
        "text": "Każda cząstka elementarna musi posiadać swoją antycząstkę o dokładnie przeciwnym ładunku w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Suma energii kinetycznej i potencjalnej cząstki w studni jest zawsze równa zeru w całej objętości.",
        "isCorrect": false
      },
      {
        "text": "Żadne dwa fermiony w jednym atomie nie mogą mieć tego samego zestawu liczb kwantowych w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zasada komplementarności Bohra mówi, że opisy falowy i korpuskularny są wobec siebie komplementarne (wzajemnie się uzupełniają), a zarazem wykluczają się w pojedynczym eksperymencie — nie można opisywać zjawisk jednocześnie jako cząstek i fal. Ostatnia opcja to zakaz Pauliego."
  },
  {
    "id": 81,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które z poniższych cech opisują cząstkę swobodną ($V = 0$ w całej przestrzeni) w mechanice kwantowej?",
    "options": [
      {
        "text": "Jej widmo energii całkowitej jest ciągłe i nieujemne ($E = p^2/(2m) \\ge 0$).",
        "isCorrect": true
      },
      {
        "text": "Jej równanie stacjonarne ma postać oscylatora: $\\psi''(x) + k^2\\psi(x) = 0$.",
        "isCorrect": true
      },
      {
        "text": "Jej funkcja falowa ma postać fali płaskiej z liczbą falową $k = p/\\hbar$.",
        "isCorrect": true
      },
      {
        "text": "Jej poziomy energetyczne są skwantowane i rosną proporcjonalnie do $n^2$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Cząstka swobodna ($V = 0$) nie ma warunków brzegowych, więc jej widmo energii jest ciągłe ($E \\ge 0$), równanie stacjonarne przyjmuje postać równania oscylatora harmonicznego $\\psi'' + k^2\\psi = 0$ ($k^2 = 2mE/\\hbar^2$), a rozwiązaniem są fale płaskie $Ae^{ikx} + Be^{-ikx}$. Kwantowanie $\\propto n^2$ dotyczy nieskończonej studni potencjału."
  },
  {
    "id": 82,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń poprawnie opisują zachowanie cząstki w jednowymiarowej nieskończonej studni potencjału $[0, L]$?",
    "options": [
      {
        "text": "Poza studnią funkcja falowa wynosi zero, a na jej ściankach $\\psi(0) = \\psi(L) = 0$.",
        "isCorrect": true
      },
      {
        "text": "Wewnątrz studni powstają fale stojące o gęstości $|\\psi_n|^2$ z $n$ maksimami i $n-1$ węzłami.",
        "isCorrect": true
      },
      {
        "text": "Gęstość prawdopodobieństwa jest identyczna i stała w każdym punkcie wewnątrz studni w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Cząstka może swobodnie przenikać przez nieskończoną ścianę na drodze tunelowania w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W nieskończonej studni ($V = \\infty$ na zewnątrz) brak tunelowania: $\\psi = 0$ poza studnią i $\\psi(0) = \\psi(L) = 0$. Wewnątrz powstają fale stojące $\\sqrt{2/L}\\sin(n\\pi x/L)$, więc $|\\psi_n|^2$ ma charakter falowy ($n$ maksimów i $n-1$ węzłów), a nie stały."
  },
  {
    "id": 83,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Jak wyraża się skwantowana energia $E_n$ cząstki o masie $m$ w jednowymiarowej nieskończonej studni potencjału o szerokości $L$?",
    "options": [
      {
        "text": "$E_n = \\frac{n^2 h^2}{8mL^2} = \\frac{n^2 \\pi^2 \\hbar^2}{2mL^2}$ dla $n = 1, 2, 3, \\dots$",
        "isCorrect": true
      },
      {
        "text": "$E_n = \\frac{n h^2}{8mL} = \\frac{n \\pi \\hbar^2}{2mL}$ dla $n = 0, 1, 2, \\dots$",
        "isCorrect": false
      },
      {
        "text": "$E_n = -\\frac{n^2 h^2}{8mL^2} = -\\frac{n^2 \\pi^2 \\hbar^2}{2mL^2}$ dla $n = 1, 2, 3, \\dots$",
        "isCorrect": false
      },
      {
        "text": "$E_n = \\frac{h^2}{8mL^2 n^2} = \\frac{\\pi^2 \\hbar^2}{2mL^2 n^2}$ dla $n = 1, 2, 3, \\dots$",
        "isCorrect": false
      }
    ],
    "explanation": "Warunki brzegowe $\\psi(0) = \\psi(L) = 0$ wymuszają kwantowanie wektora falowego $k_n = n\\pi/L$ ($n = 1, 2, 3, \\dots$). Ponieważ $E = \\frac{\\hbar^2 k^2}{2m}$, otrzymujemy $E_n = \\frac{n^2\\pi^2\\hbar^2}{2mL^2} = \\frac{n^2 h^2}{8mL^2} = n^2 E_1$. Zauważ, że $n = 0$ jest wykluczone (dałoby $\\psi \\equiv 0$, brak cząstki)."
  },
  {
    "id": 84,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń dotyczących energii cząstki w jednowymiarowej nieskończonej studni potencjału są prawdziwe?",
    "options": [
      {
        "text": "Poziomy energii są dyskretne i wyrażają się wzorem $E_n = n^2 h^2 / (8mL^2) = n^2 E_1$.",
        "isCorrect": true
      },
      {
        "text": "Minimalna energia w stanie podstawowym ($n = 1$) jest niezerowa (energia punktu zerowego).",
        "isCorrect": true
      },
      {
        "text": "Poszerzenie studni (wzrost szerokości $L$) powoduje obniżenie poziomów energetycznych.",
        "isCorrect": true
      },
      {
        "text": "Dla $n = 0$ cząstka spoczywa spokojnie na dnie studni z całkowitą energią $E_0 = 0$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla nieskończonej studni $E_n = \\frac{n^2 h^2}{8mL^2}$ dla $n = 1, 2, 3, \\dots$ Wartość $n = 0$ daje $\\psi \\equiv 0$ (brak cząstki) i jest wykluczona — minimalna energia $E_1 > 0$ wynika też z zasady nieoznaczoności Heisenberga. Wzrost szerokości $L$ obniża energię ($\\propto 1/L^2$)."
  },
  {
    "id": 85,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Cząstka w nieskończonej studni potencjału ma energię stanu podstawowego $E_1 = 2\\text{ eV}$. Ile wynosi jej energia w trzecim stanie kwantowym ($n = 3$)?",
    "options": [
      {
        "text": "$E_3 = 18\\text{ eV}$, ponieważ energia rośnie kwadratowo jak $n^2$.",
        "isCorrect": true
      },
      {
        "text": "$E_3 = 6\\text{ eV}$, ponieważ energia rośnie ściśle liniowo jak $n$.",
        "isCorrect": false
      },
      {
        "text": "$E_3 = 8\\text{ eV}$, ponieważ energia rośnie potęgowo jak $2^{n-1}$.",
        "isCorrect": false
      },
      {
        "text": "$E_3 = 0{,}22\\text{ eV}$, ponieważ energia maleje odwrotnie do $n^2$.",
        "isCorrect": false
      }
    ],
    "explanation": "W nieskończonej studni potencjału poziomy energetyczne spełniają zależność $E_n = n^2 E_1$. Dla $n = 3$ otrzymujemy $E_3 = 3^2 \\cdot E_1 = 9 \\cdot 2\\text{ eV} = 18\\text{ eV}$ (kolejne poziomy to $E_1, 4E_1, 9E_1, 16E_1, \\dots$ — dokładnie jak na wykresie z wykładu EFW2)."
  },
  {
    "id": 86,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Jak zmieni się energia stanu podstawowego $E_1$ elektronu w nieskończonej studni potencjału, jeśli dwukrotnie poszerzymy studnię ($L' = 2L$)?",
    "options": [
      {
        "text": "Zmaleje czterokrotnie, ponieważ $E_1$ zależy odwrotnie od $L^2$.",
        "isCorrect": true
      },
      {
        "text": "Zmaleje dwukrotnie, ponieważ $E_1$ zależy odwrotnie liniowo od $L$.",
        "isCorrect": false
      },
      {
        "text": "Wzrośnie czterokrotnie, ponieważ $E_1$ rośnie proporcjonalnie do $L^2$.",
        "isCorrect": false
      },
      {
        "text": "Pozostanie bez zmian, ponieważ zależy wyłącznie od masy cząstki $m$.",
        "isCorrect": false
      }
    ],
    "explanation": "Ze wzoru $E_1 = \\frac{h^2}{8mL^2}$ widać, że energia jest odwrotnie proporcjonalna do kwadratu szerokości studni $L^2$. Dwukrotne zwiększenie $L$ zmniejsza więc $E_1$ o czynnik $2^2 = 4$ (im większy obszar dostępny dla cząstki, tym dłuższa jej fala stojąca i niższa energia kinetyczna)."
  },
  {
    "id": 87,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Ile maksimów oraz ile wewnętrznych węzłów (miejsc zerowych wewnątrz przedziału $0 < x < L$) ma gęstość prawdopodobieństwa $|\\psi_3(x)|^2$ w nieskończonej studni potencjału?",
    "options": [
      {
        "text": "Dokładnie $3$ maksima oraz $2$ węzły wewnątrz studni potencjału.",
        "isCorrect": true
      },
      {
        "text": "Dokładnie $3$ maksima oraz $3$ węzły wewnątrz studni potencjału.",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $2$ maksima oraz $3$ węzły wewnątrz studni potencjału.",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $9$ maksimów oraz $8$ węzłów wewnątrz studni potencjału.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla $n$-tego stanu w nieskończonej studni potencjału funkcja falowa ma postać $\\psi_n(x) = \\sqrt{2/L}\\sin(n\\pi x/L)$. Jej gęstość prawdopodobieństwa $|\\psi_n(x)|^2$ posiada zawsze $n$ maksimów (brzuchów fali stojącej) oraz $(n - 1)$ węzłów (miejsc o zerowym prawdopodobieństwie) wewnątrz przedziału $(0, L)$. Dla $n=3$ są to $3$ maksima i $2$ węzły."
  },
  {
    "id": 88,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń na temat kropek kwantowych (quantum dots) są prawdziwe?",
    "options": [
      {
        "text": "Stanowią trójwymiarową studnię potencjału ograniczającą elektrony w skali nanometrów.",
        "isCorrect": true
      },
      {
        "text": "Znajdują zastosowanie w wyświetlaczach QLED oraz w medycynie do znakowania komórek.",
        "isCorrect": true
      },
      {
        "text": "Ich rozmiar musi być znacznie większy niż jeden centymetr, by zaszło kwantowanie w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Są podstawowym elementem telewizorów plazmowych opartych na wyładowaniach w gazie w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Kropka kwantowa to nanostruktura półprzewodnikowa o rozmiarach rzędu nanometrów (porównywalnych z $\\lambda$ elektronu), działająca jak 3D studnia potencjału. Stosowana w ekranach QLED i medycynie — nie w telewizorach plazmowych."
  },
  {
    "id": 89,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń poprawnie opisują zachowanie cząstki padającej na prostokątną barierę potencjału o wysokości $V_0$ i skończonej szerokości $L$?",
    "options": [
      {
        "text": "Cząstka o energii $E < V_0$ ma niezerowe prawdopodobieństwo przetunelowania przez barierę w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Wewnątrz bariery funkcja falowa cząstki o $E < V_0$ nie znika skokowo, lecz zanika wykładniczo.",
        "isCorrect": true
      },
      {
        "text": "Nawet cząstka o energii większej niż bariera ($E > V_0$) może się od niej odbić kwantowo w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Dla każdej energii $E < V_0$ prawdopodobieństwo przejścia przez skończoną barierę wynosi zero w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W mechanice kwantowej dla bariery o skończonej szerokości $L$: cząstka o $E < V_0$ ma wykładniczo zanikającą funkcję falową w barierze i niezerowe prawdopodobieństwo tunelowania, a ponadto nawet dla $E > V_0$ cząstka może ulec odbiciu (EFW2 s. 18)."
  },
  {
    "id": 90,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Cząstka o energii $E \\le V_0$ pada na prostokątną barierę potencjału o wysokości $V_0$ i szerokości $L$. Dla której energii prawdopodobieństwo tunelowania jest największe? (pytanie z kolokwium)",
    "options": [
      {
        "text": "Dla $E = V_0$ (najmniejszy deficyt energii względem wysokości bariery).",
        "isCorrect": true
      },
      {
        "text": "Dla $E = \\frac{1}{4}V_0$ (największy deficyt energii względem bariery).",
        "isCorrect": false
      },
      {
        "text": "Dla $E = \\frac{1}{2}V_0$ (dokładnie połowa wysokości bariery potencjału).",
        "isCorrect": false
      },
      {
        "text": "Prawdopodobieństwo tunelowania nie zależy w ogóle od energii cząstki.",
        "isCorrect": false
      }
    ],
    "explanation": "To bezpośrednie pytanie z archiwalnego kolokwium (kolos2.pdf)! Prawdopodobieństwo transmisji przez barierę rośnie monotonicznie ze wzrostem stosunku $E/V_0$ (wykładnik tłumienia $\\kappa = \\sqrt{2m(V_0 - E)}/\\hbar$ maleje do zera przy $E \\to V_0$; widać to również wyraźnie na wykresie $T(E/V_0)$ ze slajdu 18 wykładu EFW2). Zatem spośród wartości $E \\le V_0$ największe $T$ występuje dla $E = V_0$."
  },
  {
    "id": 91,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Jakie czynniki ZWIĘKSZAJĄ prawdopodobieństwo tunelowania kwantowego (transmisji $T$) cząstki o energii $E < V_0$ przez prostokątną barierę?",
    "options": [
      {
        "text": "Zmniejszenie szerokości (grubości) prostokątnej bariery potencjału $L$.",
        "isCorrect": true
      },
      {
        "text": "Zmniejszenie masy cząstki $m$ (lżejsze cząstki tunelują znacznie łatwiej).",
        "isCorrect": true
      },
      {
        "text": "Zbliżenie energii cząstki $E$ do wysokości bariery $V_0$ (mniejsze $V_0 - E$).",
        "isCorrect": true
      },
      {
        "text": "Zwiększenie wysokości bariery $V_0$ oraz poszerzenie jej grubości $L$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ $T \\propto e^{-2\\kappa L}$ z $\\kappa = \\sqrt{2m(V_0-E)}/\\hbar$, prawdopodobieństwo tunelowania rośnie wykładniczo przy zmniejszeniu szerokości $L$, masy $m$ oraz deficytu energii $(V_0 - E)$."
  },
  {
    "id": 92,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Co przewiduje mechanika kwantowa dla cząstki o energii większej od wysokości skończonej bariery potencjału ($E > V_0$)?",
    "options": [
      {
        "text": "Cząstka ma niezerowe prawdopodobieństwo odbicia od bariery mimo posiadania $E > V_0$.",
        "isCorrect": true
      },
      {
        "text": "Cząstka zawsze przechodzi przez barierę w $100\\%$ przypadków bez żadnego odbicia w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Cząstka zostaje na stałe uwięziona wewnątrz bariery i traci całą energię kinetyczną w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Cząstka całkowicie zanika, zamieniając się w dwa fotony promieniowania gamma w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie 18 wykładu EFW2 wprost podkreślono jako jeden z wniosków z równania Schrödingera dla bariery potencjału: nie tylko cząstka o $E < V_0$ może przejść (tunelowanie), ale również cząstka o $E > V_0$ może się odbić (współczynnik transmisji $T < 1$ poza szczególnymi rezonansami) — podobnie jak fala świetlna częściowo odbijająca się na granicy dwóch ośrodków."
  },
  {
    "id": 93,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które z poniższych zjawisk i urządzeń wykorzystują kwantowe zjawisko tunelowania?",
    "options": [
      {
        "text": "Skaningowy mikroskop tunelowy (STM) obrazujący powierzchnie z rozdzielczością atomową.",
        "isCorrect": true
      },
      {
        "text": "Rozpad promieniotwórczy $\\alpha$ ciężkich jąder oraz fuzja termojądrowa w gwiazdach.",
        "isCorrect": true
      },
      {
        "text": "Złącze Josephsona w nadprzewodnikach oraz prądy upływu w układach scalonych VLSI.",
        "isCorrect": true
      },
      {
        "text": "Rozpraszanie Comptona wysokoenergetycznych fotonów na swobodnych elektronach w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Wszystkie trzy pierwsze opcje to flagowe przykłady tunelowania kwantowego z wykładu i kolokwiów (STM, rozpad $\\alpha$, synteza termojądrowa w Słońcu, upływ prądu w tranzystorach VLSI, złącze Josephsona, pamięci Flash, przewodzenie przez warstwę tlenku Al). Efekt Comptona to zderzenie relatywistyczne fotonu z elektronem, niezwiązane z tunelowaniem."
  },
  {
    "id": 94,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które stwierdzenia na temat skaningowego mikroskopu tunelowego (STM) oraz innych technicznych skutków tunelowania są prawdziwe?",
    "options": [
      {
        "text": "W STM prąd tunelowy zależy wykładniczo od odległości ostrza od próbki ($I \\propto e^{-\\Delta x}$).",
        "isCorrect": true
      },
      {
        "text": "Tunelowanie wywołuje niepożądane prądy upływu przez cienkie tlenki w układach VLSI.",
        "isCorrect": true
      },
      {
        "text": "Dzięki tunelowaniu prąd płynie przez styki przewodów Al mimo izolującej warstewki tlenku.",
        "isCorrect": true
      },
      {
        "text": "Mikroskop STM wymaga bezpośredniego mechanicznego nacisku ostrza na jądra atomowe w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Wszystkie trzy pierwsze punkty to konkretne przykłady ze slajdów 19–20 wykładu EFW2 (STM obrazuje bez dotykania próbki dzięki czułości $I \\propto e^{-\\Delta x}$, prądy upływu w VLSI, tunelowanie przez warstwę tlenku glinu na przewodach Al, złącze Josephsona, pamięć Flash)."
  },
  {
    "id": 95,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "W jaki sposób zjawisko tunelowania kwantowego ogranicza dalszą miniaturyzację tranzystorów w nowoczesnych układach scalonych (VLSI)?",
    "options": [
      {
        "text": "Przez ultracienkie warstwy izolatora (np. tlenku krzemu) płyną niepożądane prądy upływu.",
        "isCorrect": true
      },
      {
        "text": "Elektrony przestają posiadać spin w kanałach półprzewodnikowych krótszych niż $10\\text{ nm}$.",
        "isCorrect": false
      },
      {
        "text": "Krzem zamienia się w nadprzewodnik pierwszego rodzaju w temperaturze pokojowej.",
        "isCorrect": false
      },
      {
        "text": "Atomy krzemu ulegają samorzutnemu rozpadowi alfa pod wpływem napięcia zasilania.",
        "isCorrect": false
      }
    ],
    "explanation": "W zminiaturyzowanych układach VLSI warstwy izolacyjne (np. tlenek krzemu pod bramką tranzystora) stają się tak cienkie (kilka warstw atomowych), że elektrony zaczynają przez nie tunelować. Powoduje to niepożądane prądy upływu, grzanie układów i straty mocy — to klasyczny przykład efektów kwantowych w elektronice omawiany na wykładzie EFW2."
  },
  {
    "id": 96,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Co łączy równanie Schrödingera z pojęciem funkcji falowej $\\Psi$ z punktu widzenia matematycznego typu tego równania?",
    "options": [
      {
        "text": "Jest liniowym cząstkowym równaniem różniczkowym drugiego rzędu o zespolonych rozwiązaniach.",
        "isCorrect": true
      },
      {
        "text": "Jest nieliniowym równaniem algebraicznym pierwszego stopnia o rozwiązaniach rzeczywistych w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Jest równaniem całkowym czwartego rzędu opisującym klasyczne tory punktów materialnych w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Jest układem czterech równań wektorowych identycznych z równaniami pola Maxwella w całej objętości.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie 2 wykładu EFW2 wprost podano charakterystykę równania Schrödingera: jest to liniowe cząstkowe równanie różniczkowe drugiego rzędu (ze względu na drugą pochodną przestrzenną), a jego rozwiązaniem jest zespolona funkcja falowa $\\Psi(\\vec{r}, t) \\in \\mathbb{C}$. Liniowość równania gwarantuje obowiązywanie zasady superpozycji stanów kwantowych."
  },
  {
    "id": 97,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Przy separacji zmiennych $\\Psi(x,t) = \\psi(x)f(t)$ w równaniu Schrödingera dla potencjału $V(x)$ otrzymujemy stałą separacji $E$. Jaka jest częstość kołowa $\\omega$ części czasowej $f(t) = e^{-i\\omega t}$?",
    "options": [
      {
        "text": "$\\omega = E / \\hbar$, zgodnie z kwantową relacją Plancka $E = \\hbar\\omega$.",
        "isCorrect": true
      },
      {
        "text": "$\\omega = E \\cdot \\hbar$, ponieważ energia maleje liniowo ze wzrostem $\\omega$.",
        "isCorrect": false
      },
      {
        "text": "$\\omega = \\hbar / E$, ponieważ wyższa energia daje wolniejsze drgania fazy.",
        "isCorrect": false
      },
      {
        "text": "$\\omega = 2mE / \\hbar^2$, dokładnie jak kwadrat liczby falowej $k^2$.",
        "isCorrect": false
      }
    ],
    "explanation": "Wstawiając $f(t) = e^{-i\\omega t}$ do równania $i\\hbar \\frac{df}{dt} = E f(t)$, otrzymujemy $i\\hbar(-i\\omega) = \\hbar\\omega = E$, czyli $\\omega = E/\\hbar$ (zgodnie z $E = h\\nu = 2\\pi\\hbar\\nu = \\hbar\\omega$, EFW2 s. 3)."
  },
  {
    "id": 98,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń na temat matematycznych właściwości równania Schrödingera są prawdziwe?",
    "options": [
      {
        "text": "Jest liniowe, więc kombinacja liniowa dwóch rozwiązań także jest rozwiązaniem (superpozycja).",
        "isCorrect": true
      },
      {
        "text": "Zawiera pierwszą pochodną po czasie oraz drugą pochodną po współrzędnych przestrzennych.",
        "isCorrect": true
      },
      {
        "text": "Jest nieliniowe względem $\\Psi$, co wyklucza istnienie superpozycji stanów kwantowych w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Jego rozwiązania dla cząstki w ruchu muszą być zawsze funkcjami wyłącznie rzeczywistymi w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Równanie Schrödingera jest liniowym równaniem różniczkowym cząstkowym 2. rzędu w przestrzeni i 1. rzędu w czasie, a jego rozwiązania są na ogół funkcjami zespolonymi ($\\Psi \\in \\mathbb{C}$). Liniowość równania jest podstawą kwantowej zasady superpozycji."
  },
  {
    "id": 99,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Cząstka znajduje się w stanie stacjonarnym $\\Psi(x,t) = \\psi(x)e^{-iEt/\\hbar}$. Jeśli w chwili $t = 0$ gęstość prawdopodobieństwa w punkcie $x_0$ wynosi $\\rho_0$, ile będzie wynosić w tym samym punkcie po czasie $t = 10\\text{ s}$?",
    "options": [
      {
        "text": "Dokładnie $\\rho_0$, ponieważ $|e^{-iEt/\\hbar}|^2 = 1$ i gęstość jest stała.",
        "isCorrect": true
      },
      {
        "text": "Wyniesie $\\rho_0 e^{-10E/\\hbar}$, ponieważ stan stacjonarny zanika w czasie.",
        "isCorrect": false
      },
      {
        "text": "Wyniesie zero, ponieważ cząstka rozpływa się całkowicie w przestrzeni.",
        "isCorrect": false
      },
      {
        "text": "Będzie oscylować między $0$ a $\\rho_0$ ze stałym okresem równym $T = h/E$.",
        "isCorrect": false
      }
    ],
    "explanation": "W stanie stacjonarnym gęstość prawdopodobieństwa wynosi $|\\Psi(x,t)|^2 = \\psi^*(x)e^{+iEt/\\hbar}\\psi(x)e^{-iEt/\\hbar} = |\\psi(x)|^2$. Czynnik czasowy ma moduł zawsze równy $1$, więc rozkład prawdopodobieństwa nie zmienia się w czasie (EFW2 s. 4)."
  },
  {
    "id": 100,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które uzasadnienia warunków stawianych poprawnej funkcji falowej $\\Psi(x)$ (EFW2 s. 7) są poprawne?",
    "options": [
      {
        "text": "Funkcja musi być wszędzie skończona, aby uniknąć nieskończonej wartości prawdopodobieństwa w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Funkcja musi być jednowartościowa, aby prawdopodobieństwo w danym punkcie było jednoznaczne w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Dla skończonego potencjału $\\Psi$ i $\\partial\\Psi/\\partial x$ są ciągłe, by istniała druga pochodna.",
        "isCorrect": true
      },
      {
        "text": "Funkcja musi być nieciągła na granicach obszarów, aby mogło zajść kwantowe zjawisko tunelowania w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Wszystkie trzy pierwsze uzasadnienia pochodzą wprost ze slajdu 7 wykładu EFW2. Ciągłość funkcji falowej i jej pierwszej pochodnej na granicach skończonej bariery jest właśnie warunkiem zszywania rozwiązań w problemie tunelowania!"
  },
  {
    "id": 101,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Zgodnie z zasadą nieoznaczoności Heisenberga ($\\Delta x \\cdot \\Delta p_x \\ge \\hbar/2$), jak zmieni się minimalna możliwa nieoznaczoność pędu $\\Delta p_x$ cząstki, jeżeli jej położenie zlokalizujemy w obszarze DWUKROTNIE węższym ($\\Delta x' = \\Delta x / 2$)?",
    "options": [
      {
        "text": "Wzrośnie co najmniej dwukrotnie, ponieważ iloczyn $\\Delta x \\cdot \\Delta p_x$ ma dolne ograniczenie.",
        "isCorrect": true
      },
      {
        "text": "Zmaleje dwukrotnie, ponieważ dokładniejsze położenie oznacza również dokładniejszy pęd w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Wzrośnie czterokrotnie, ponieważ nieoznaczoność zależy od kwadratu szerokości $\\Delta x^2$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Pozostanie bez zmian, ponieważ pęd i położenie wzdłuż osi $x$ są całkowicie niezależne w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Z relacji $\\Delta p_x \\ge \\frac{\\hbar}{2\\Delta x}$ wynika odwrotna proporcjonalność: dwukrotne zmniejszenie nieoznaczoności położenia $\\Delta x$ wymusza co najmniej dwukrotny wzrost minimalnej nieoznaczoności pędu $\\Delta p_x$ wzdłuż tej samej osi."
  },
  {
    "id": 102,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Co wynika z relacji nieoznaczoności czas–energia ($\\Delta E \\cdot \\Delta t \\ge \\hbar/2$) dla krótkożyciowego stanu wzbudzonego atomu lub jądra?",
    "options": [
      {
        "text": "Im krótszy czas życia $\\Delta t$ stanu, tym większa naturalna nieoznaczoność (szerokość) jego energii $\\Delta E$.",
        "isCorrect": true
      },
      {
        "text": "Im krótszy czas życia $\\Delta t$ stanu, tym węższa i dokładniej określona jest jego energia $\\Delta E$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Stany o bardzo krótkim czasie życia $\\Delta t$ mają zawsze dokładnie zerową nieoznaczoność energii w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Relacja czas–energia pozwala na dowolnie długie łamanie zasady zachowania energii bez ograniczeń w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ $\\Delta E \\ge \\frac{\\hbar}{2\\Delta t}$, stan o nieskończenie długim czasie życia (np. stan podstawowy) ma ostro określoną energię ($\\Delta E \\to 0$), natomiast stan wzbudzony o bardzo krótkim czasie życia $\\Delta t$ ma nieuchronnie rozmytą energię (naturalne poszerzenie linii widmowej $\\Delta E$)."
  },
  {
    "id": 103,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń poprawnie opisują związek szerokości pakietu falowego $\\Delta x$ ze składem falowym $\\Delta p$ (EFW2 s. 8)?",
    "options": [
      {
        "text": "Bardzo małe $\\Delta p$ odpowiada pojedynczej fali płaskiej rozciągniętej szeroko w przestrzeni.",
        "isCorrect": true
      },
      {
        "text": "Duże $\\Delta p$ odpowiada złożeniu wielu fal, co daje wąski, zlokalizowany pakiet falowy.",
        "isCorrect": true
      },
      {
        "text": "Złożenie coraz większej liczby fal o różnych pędach coraz mocniej rozmywa pakiet falowy.",
        "isCorrect": false
      },
      {
        "text": "Jedna czysta fala sinusoidalna ma jednocześnie $\\Delta x = 0$ oraz dokładnie $\\Delta p = 0$ zawsze.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie 8 wykładu EFW2 zilustrowano tę kluczową własność fal (transformatę Fouriera): jedna fala to małe $\\Delta p$ i wielkie $\\Delta x$; kilka fal to średnie $\\Delta p$; wiele fal o szerokim zakresie pędów ($\\Delta p$ duże) interferuje konstruktywnie w małym obszarze, dając ostre zlokalizowanie ($\\Delta x$ małe)."
  },
  {
    "id": 104,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Dla cząstki swobodnej ($V = 0$) liczba falowa wyraża się wzorem $k = \\sqrt{2mE}/\\hbar$. Jak zmieni się $k$ oraz długość fali $\\lambda = 2\\pi/k$, gdy energia cząstki wzrośnie czterokrotnie ($E' = 4E$)?",
    "options": [
      {
        "text": "Liczba falowa $k$ wzrośnie dwukrotnie, a długość fali $\\lambda$ zmaleje dwukrotnie.",
        "isCorrect": true
      },
      {
        "text": "Liczba falowa $k$ wzrośnie czterokrotnie, a długość fali $\\lambda$ zmaleje czterokrotnie.",
        "isCorrect": false
      },
      {
        "text": "Liczba falowa $k$ zmaleje dwukrotnie, a długość fali $\\lambda$ wzrośnie dwukrotnie.",
        "isCorrect": false
      },
      {
        "text": "Zarówno liczba falowa $k$, jak i długość fali $\\lambda$ wzrosną dokładnie dwukrotnie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ $k = \\frac{\\sqrt{2mE}}{\\hbar} \\propto \\sqrt{E}$, czterokrotny wzrost energii $E$ zwiększa liczbę falową $k$ o czynnik $\\sqrt{4} = 2$. Z kolei długość fali $\\lambda = 2\\pi/k$ jest odwrotnie proporcjonalna do $k$, więc maleje dwukrotnie."
  },
  {
    "id": 105,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń poprawnie interpretują rozwiązanie równania Schrödingera dla cząstki swobodnej $\\Psi(x,t) = A e^{i(kx-\\omega t)} + B e^{-i(kx+\\omega t)}$ (EFW2 s. 12)?",
    "options": [
      {
        "text": "Człon $A e^{i(kx-\\omega t)}$ opisuje falę płaską biegnącą w stronę dodatnich wartości osi $x$ (w prawo).",
        "isCorrect": true
      },
      {
        "text": "Ze wzoru Eulera $e^{ikx} = \\cos kx + i\\sin kx$ rozwiązanie można zapisać też przez funkcje $\\sin$ i $\\cos$.",
        "isCorrect": true
      },
      {
        "text": "Człon $A e^{i(kx-\\omega t)}$ opisuje falę stojącą o zerowej prędkości grupowej w całej przestrzeni w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dla cząstki swobodnej stała $k$ może przyjmować wyłącznie dyskretne wartości $k_n = n\\pi/L$ w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "W rozwiązaniu dla cząstki swobodnej $k$ jest ciągłe (dyskretne $n\\pi/L$ dotyczy dopiero studni potencjału!). Człon z fazą $(kx - \\omega t)$ to fala biegnąca w prawo, a z $(-kx - \\omega t)$ — w lewo; ze wzoru Eulera odpowiada to kombinacji liniowej funkcji $\\sin(kx)$ i $\\cos(kx)$."
  },
  {
    "id": 106,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "W dwóch identycznych jednowymiarowych nieskończonych studniach potencjału o tej samej szerokości $L$ umieszczono osobno cząstkę A o masie $m$ oraz cząstkę B o masie $2m$. Jaki jest stosunek ich energii stanu podstawowego $E_{1,B} / E_{1,A}$?",
    "options": [
      {
        "text": "$E_{1,B} / E_{1,A} = 1/2$, ponieważ $E_1 = h^2/(8mL^2)$ jest odwrotnie proporcjonalna do $m$.",
        "isCorrect": true
      },
      {
        "text": "$E_{1,B} / E_{1,A} = 2$, ponieważ cięższa cząstka ma dwukrotnie wyższą energię punktu zerowego.",
        "isCorrect": false
      },
      {
        "text": "$E_{1,B} / E_{1,A} = 1/4$, ponieważ energia w studni jest odwrotnie proporcjonalna do $m^2$.",
        "isCorrect": false
      },
      {
        "text": "$E_{1,B} / E_{1,A} = 1$, ponieważ poziomy energii w studni zależą wyłącznie od szerokości $L$.",
        "isCorrect": false
      }
    ],
    "explanation": "Ze wzoru $E_n = \\frac{n^2 h^2}{8mL^2}$ energia jest odwrotnie proporcjonalna do pierwszej potęgi masy $m$. Dlatego cięższa cząstka ($2m$) w tej samej studni ma dwukrotnie NIŻSZĄ energię stanu podstawowego ($E_{1,B} = \\frac{1}{2}E_{1,A}$)."
  },
  {
    "id": 107,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Jak zmieniają się odstępy energetyczne $\\Delta E = E_{n+1} - E_n$ między kolejnymi sąsiednimi poziomami w jednowymiarowej nieskończonej studni potencjału wraz ze wzrostem $n$?",
    "options": [
      {
        "text": "Rosną liniowo z $n$ ($3E_1, 5E_1, 7E_1, \\dots$), ponieważ $E_n = n^2 E_1$.",
        "isCorrect": true
      },
      {
        "text": "Są dokładnie stałe i równe $E_1$ dla każdej pary sąsiednich poziomów w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Maleją szybko ku zeru jak $1/n^3$, dokładnie tak jak w atomie wodoru.",
        "isCorrect": false
      },
      {
        "text": "Rosną wykładniczo jak $2^n E_1$, podwajając się z każdym poziomem w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ w nieskończonej studni $E_n = n^2 E_1$ (poziomy $E_1, 4E_1, 9E_1, 16E_1, \\dots$), różnica między sąsiednimi poziomami wynosi $E_{n+1} - E_n = [(n+1)^2 - n^2]E_1 = (2n + 1)E_1$, czyli ROŚNIE z $n$ ($3E_1, 5E_1, 7E_1, \\dots$) — odwrotnie niż w atomie wodoru!"
  },
  {
    "id": 108,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Cząstka w nieskończonej studni potencjału ma energię stanu podstawowego $E_1 = 1\\text{ eV}$. Ile wynosi energia fotonu wyemitowanego przy przejściu ze stanu $n = 3$ na stan $n = 2$?",
    "options": [
      {
        "text": "$\\Delta E = 5\\text{ eV}$, bo $E_3 - E_2 = 9E_1 - 4E_1 = 5E_1$.",
        "isCorrect": true
      },
      {
        "text": "$\\Delta E = 1\\text{ eV}$, bo sąsiednie poziomy różnią się o $E_1$.",
        "isCorrect": false
      },
      {
        "text": "$\\Delta E = 3\\text{ eV}$, bo różnica wynosi $(3^2 - 2^2)/2 \\cdot E_1$.",
        "isCorrect": false
      },
      {
        "text": "$\\Delta E = 8\\text{ eV}$, bo $E_3 - E_1 = 9E_1 - 1E_1 = 8E_1$.",
        "isCorrect": false
      }
    ],
    "explanation": "W nieskończonej studni potencjału $E_n = n^2 E_1$, zatem $E_3 = 9\\text{ eV}$ oraz $E_2 = 4\\text{ eV}$. Przejście $n = 3 \\to n = 2$ uwalnia foton o energii $\\Delta E = E_3 - E_2 = 9 - 4 = 5\\text{ eV}$."
  },
  {
    "id": 109,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Gdzie w jednowymiarowej nieskończonej studni potencjału $[0, L]$ gęstość prawdopodobieństwa $|\\psi_n(x)|^2$ w punkcie środkowym $x = L/2$ wynosi DOKŁADNIE ZERO?",
    "options": [
      {
        "text": "Dla wszystkich stanów o parzystym $n$ ($n = 2, 4, 6, \\dots$), gdyż $\\sin(n\\pi/2) = 0$.",
        "isCorrect": true
      },
      {
        "text": "Dla wszystkich stanów o nieparzystym $n$ ($n = 1, 3, 5, \\dots$), gdyż $\\sin(n\\pi/2) = 0$.",
        "isCorrect": false
      },
      {
        "text": "Wyłącznie w stanie podstawowym ($n = 1$), gdzie cząstka skupia się przy ścianach.",
        "isCorrect": false
      },
      {
        "text": "W środku studni gęstość prawdopodobieństwa nie wynosi zera dla żadnego $n$.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ $\\psi_n(x) = \\sqrt{2/L}\\sin(n\\pi x/L)$, w środku studni ($x = L/2$) mamy $\\psi_n(L/2) = \\sqrt{2/L}\\sin(n\\pi/2)$. Dla parzystych $n = 2, 4, 6, \\dots$ jest $\\sin(k\\pi) = 0$ (węzeł dokładnie w środku!), natomiast dla nieparzystych $n = 1, 3, 5, \\dots$ jest $|\\sin(n\\pi/2)| = 1$ (maksimum w środku!)."
  },
  {
    "id": 110,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń poprawnie porównują widmo energii cząstki w nieskończonej studni potencjału oraz elektronu w atomie wodoru?",
    "options": [
      {
        "text": "Oba układy mają dyskretne (skwantowane) poziomy energetyczne dla stanów związanych w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W studni energie rosną jak $n^2$ (odstępy rosną), a w wodorze jak $-1/n^2$ (odstępy maleją).",
        "isCorrect": true
      },
      {
        "text": "W studni energia jest dodatnia ($E_n > 0$), a w związanym atomie wodoru ujemna ($E_n < 0$).",
        "isCorrect": true
      },
      {
        "text": "W obu układach energia stanu podstawowego $n = 1$ jest dokładnie równa zeru ($E_1 = 0$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W nieskończonej studni $E_n = +n^2 E_1 > 0$ (odstępy rosną z $n$), a w atomie wodoru $E_n = -13{,}6\\text{ eV}/n^2 < 0$ (odstępy maleją ku $0$). W żadnym z tych układów stan podstawowy nie ma energii zerowej!"
  },
  {
    "id": 111,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń poprawnie opisują kwantowanie fali stojącej w jednowymiarowej nieskończonej studni potencjału o szerokości $L$?",
    "options": [
      {
        "text": "Na szerokości studni $L$ mieści się zawsze całkowita liczba półfal: $L = n \\cdot (\\lambda_n / 2)$.",
        "isCorrect": true
      },
      {
        "text": "Dozwolone długości fal wynoszą $\\lambda_n = 2L/n$, a wektory falowe $k_n = n\\pi/L$ ($n=1,2,\\dots$).",
        "isCorrect": true
      },
      {
        "text": "W stanie podstawowym ($n = 1$) na długości studni $L$ mieszczą się dwie pełne długości fali w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Szerokość studni $L$ może być mniejsza niż połowa długości fali $\\lambda_1$ stanu podstawowego w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Analogicznie do drgań struny zamocowanej na obu końcach, warunki $\\psi(0) = \\psi(L) = 0$ wymagają, aby $L = n\\frac{\\lambda_n}{2}$, czyli $\\lambda_n = 2L/n$ i $k_n = 2\\pi/\\lambda_n = n\\pi/L$. W stanie podstawowym ($n = 1$) na szerokości $L$ mieści się dokładnie jedna półfala ($\\lambda_1 = 2L$)."
  },
  {
    "id": 112,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Zgodnie z modelem studni potencjału ($E_n \\propto 1/L^2$), jak zmienia się barwa światła emitowanego przez kropki kwantowe wraz ze ZMNIEJSZANIEM ich rozmiaru $L$?",
    "options": [
      {
        "text": "Przesuwa się ku falom krótszym (od czerwieni ku niebieskiemu), bo rosną odstępy poziomów.",
        "isCorrect": true
      },
      {
        "text": "Przesuwa się ku falom dłuższym (od niebieskiego ku czerwieni), bo maleją odstępy poziomów.",
        "isCorrect": false
      },
      {
        "text": "Pozostaje zawsze dokładnie taka sama, bo barwa zależy wyłącznie od temperatury ekranu.",
        "isCorrect": false
      },
      {
        "text": "Zanika całkowicie w zakresie widzialnym i przechodzi w zakres fal radiowych i mikrofal.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ w studni potencjału $E_n \\propto 1/L^2$, zmniejszenie rozmiaru kropki kwantowej $L$ zwiększa odstęp energetyczny $\\Delta E$ między poziomami. Wyższa energia emitowanego fotonu ($\\Delta E = hc/\\lambda$) oznacza krótszą długość fali — mniejsze kropki świecą na niebiesko, a większe na czerwono!"
  },
  {
    "id": 113,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "W zagadnieniu tunelowania cząstki padającej z lewej strony przez barierę (obszary I, II, III; EFW2 s. 18), dlaczego w obszarze III (za barierą: $\\psi_{III} = Fe^{ikx} + Ge^{-ikx}$) przyjmujemy $G = 0$?",
    "options": [
      {
        "text": "Bo za barierą cząstka nie ma się od czego odbić i nie może biec z prawej strony w lewo.",
        "isCorrect": true
      },
      {
        "text": "Bo w obszarze III potencjał jest nieskończony i funkcja falowa musi tam całkowicie zniknąć.",
        "isCorrect": false
      },
      {
        "text": "Bo stała $G$ reprezentuje falę biegnącą w prawo, która nie może opuścić bariery potencjału.",
        "isCorrect": false
      },
      {
        "text": "Bo w obszarze III energia cząstki spada do zera i jej wektor falowy $k$ staje się urojony.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie 18 wykładu EFW2 wyjaśniono wprost: człon $Fe^{ikx}$ to fala przechodząca biegnąca w prawo, a $Ge^{-ikx}$ to fala biegnąca w lewo. Ponieważ za barierą (w obszarze III) potencjał jest stały ($V=0$) i nie ma żadnej przeszkody odbijającej cząstkę z powrotem, musi być $G = 0$."
  },
  {
    "id": 114,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń poprawnie opisują współczynnik transmisji $T \\approx 16\\frac{E}{V_0}(1 - \\frac{E}{V_0})e^{-2\\kappa L}$ przez szeroką barierę potencjału ($\\kappa L \\gg 1$)?",
    "options": [
      {
        "text": "Definiuje się go jako stosunek gęstości prawdopodobieństwa fali przechodzącej do padającej w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Stała tłumienia $\\kappa = \\sqrt{2m(V_0 - E)} / \\hbar$ rośnie ze wzrostem masy cząstki $m$ oraz $(V_0 - E)$.",
        "isCorrect": true
      },
      {
        "text": "Dwukrotne poszerzenie $L$ zmniejsza transmisję $T$ nie dwukrotnie, lecz wykładniczo ($e^{-2\\kappa L}$).",
        "isCorrect": true
      },
      {
        "text": "Wzór ten pokazuje, że prawdopodobieństwo tunelowania jest identyczne dla elektronu i protonu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Współczynnik transmisji $T = |F|^2 / |A|^2$ to stosunek gęstości prawdopodobieństwa fali przechodzącej do padającej (EFW2 s. 18). Ponieważ $\\kappa \\propto \\sqrt{m(V_0-E)}$, ciężki proton ma wielokrotnie większe $\\kappa$ niż elektron i drastycznie mniejsze $T$."
  },
  {
    "id": 115,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Elektron i proton o TAKIEJ SAMEJ energii kinetycznej $E < V_0$ padają na identyczną prostokątną barierę potencjału o wysokości $V_0$ i szerokości $L$. Która cząstka ma większe prawdopodobieństwo przetunelowania?",
    "options": [
      {
        "text": "Elektron — ma znacznie mniejszą masę $m$, co daje mniejsze $\\kappa$ i dużo większe $e^{-2\\kappa L}$.",
        "isCorrect": true
      },
      {
        "text": "Proton — ma znacznie większą masę $m$ i większy pęd, więc łatwiej przebija barierę potencjału w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Obie mają dokładnie takie samo prawdopodobieństwo, bo ich energia $E$ i wysokość $V_0$ są równe w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Żadna z nich nie może przetunelować, bo obie mają energię mniejszą niż wysokość bariery $V_0$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W wykładniku tłumienia $\\kappa = \\sqrt{2m(V_0 - E)}/\\hbar$ masa $m$ stoi w liczniku. Ponieważ proton jest ok. $1836\\times$ cięższy od elektronu, jego $\\kappa$ jest ok. $43\\times$ większe, a funkcja wykładnicza $e^{-2\\kappa L}$ jest nieporównanie mniejsza niż dla elektronu."
  },
  {
    "id": 116,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które wnioski wynikają bezpośrednio z wykresu zależności współczynnika transmisji $T(E/V_0)$ dla bariery potencjału (EFW2 s. 18)?",
    "options": [
      {
        "text": "W obszarze $E/V_0 < 1$ transmisja $T$ jest niezerowa i rośnie monotonicznie ze wzrostem $E/V_0$.",
        "isCorrect": true
      },
      {
        "text": "Dla $E/V_0 > 1$ transmisja $T$ może być mniejsza od $1$ (cząstka może się odbić mimo $E > V_0$).",
        "isCorrect": true
      },
      {
        "text": "Dokładnie dla $E = V_0$ współczynnik transmisji osiąga skokowo wartość $T = 1$ (100%) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dla dużych wartości parametru $\\sqrt{2mV_0}L/\\hbar$ transmisja $T$ w obszarze $E < V_0$ rośnie ku $1$.",
        "isCorrect": false
      }
    ],
    "explanation": "Wykres $T(E/V_0)$ ze slajdu 18 EFW2 pokazuje: (1) dla $E < V_0$ mamy niezerowe $T$ rosnące z $E/V_0$ i szybko malejące ze wzrostem parametru szerokości/masy $\\sqrt{2mV_0}L/\\hbar$; (2) dla $E = V_0$ transmisja jest wciąż mniejsza od $1$; (3) dla $E > V_0$ widać kwantowe oscylacje z odbiciami ($T < 1$ poza rezonansami)."
  },
  {
    "id": 117,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które z poniższych zjawisk w przyrodzie i technice wymagają efektu tunelowania kwantowego (EFW2 s. 19–20)?",
    "options": [
      {
        "text": "Rozpad promieniotwórczy $\\alpha$ ciężkich jąder atomowych oraz fuzja termojądrowa w gwiazdach.",
        "isCorrect": true
      },
      {
        "text": "Tunelowanie par Coopera przez złącze Josephsona oraz działanie diody tunelowej i Flash w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Działanie mikroskopu STM oraz prądy upływu przez cienkie warstwy izolatora w układach VLSI w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Klasyczne odbicie światła w zwierciadle płaskim oraz załamanie światła w pryzmacie szklanym w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Wszystkie trzy pierwsze punkty to zjawiska i technologie oparte na kwantowym tunelowaniu (EFW2 s. 19–20). Odbicie i załamanie światła w makroskopowych lustrach i pryzmatach to klasyczna optyka geometryczna/falowa."
  },
  {
    "id": 118,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń poprawnie opisują zachowanie przestrzennej funkcji falowej $\\psi(x)$ w obszarze bariery potencjału ($E < V_0$) wobec obszaru swobodnego ($V = 0$)?",
    "options": [
      {
        "text": "Poza barierą ($E > V = 0$) funkcja falowa ma postać oscylującej fali płaskiej ($e^{\\pm ikx}$).",
        "isCorrect": true
      },
      {
        "text": "Wewnątrz bariery ($E < V_0$) funkcja falowa nie oscyluje, lecz zanika wykładniczo ($e^{-\\kappa x}$).",
        "isCorrect": true
      },
      {
        "text": "Wewnątrz bariery ($E < V_0$) amplituda funkcji falowej rośnie wykładniczo do nieskończoności w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Po wyjściu z bariery w obszar III fala ma mniejszą częstotliwość i znacznie dłuższą falę w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Poza barierą (obszary I i III, $V = 0$) cząstka ma tę samą energię $E$ i tę samą liczbę falową $k = \\sqrt{2mE}/\\hbar$ (czyli tę samą $\\lambda$ — maleje jedynie amplituda fali!). Wewnątrz bariery ($E < V_0$) rozwiązanie ma charakter wykładniczego zaniku ($e^{-\\kappa x}$)."
  },
  {
    "id": 119,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Jeżeli energia potencjalna cząstki $V(x, t)$ zmienia się w czasie (np. pod wpływem zmiennego zewnętrznego pola elektrycznego), które równanie należy zastosować do opisu jej ewolucji?",
    "options": [
      {
        "text": "Wyłącznie zależne od czasu równanie Schrödingera, bo separacja nie działa.",
        "isCorrect": true
      },
      {
        "text": "Niezależne od czasu równanie Schrödingera ze stałą wartością początkową $V$.",
        "isCorrect": false
      },
      {
        "text": "Wzór na nieskończoną studnię potencjału $E_n = n^2 h^2/(8mL^2)$ z dowolnym $L$.",
        "isCorrect": false
      },
      {
        "text": "Klasyczne równanie Bohra dla orbit kołowych bez wykorzystania funkcji $\\Psi$.",
        "isCorrect": false
      }
    ],
    "explanation": "Separacja zmiennych $\\Psi(x,t) = \\psi(x)f(t)$ prowadząca do równania niezależnego od czasu działa TYLKO wtedy, gdy potencjał $V$ nie zależy od czasu. Gdy $V = V(x, t)$ zależy od czasu, konieczne jest stosowanie pełnego zależnego od czasu równania Schrödingera."
  },
  {
    "id": 120,
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń poprawnie opisują wynik pomiaru w mechanice kwantowej zgodnie z interpretacją Borna i kopenhaską?",
    "options": [
      {
        "text": "Pojedynczy pomiar położenia daje jeden punkt, a rozkład $|\\Psi|^2$ ujawnia się po wielu powtórzeniach.",
        "isCorrect": true
      },
      {
        "text": "Mechanika kwantowa pozwala precyzyjnie obliczać prawdopodobieństwa wyników eksperymentów w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Znając funkcję falową $\\Psi(x,t)$, możemy dokładnie przewidzieć wynik pojedynczego pomiaru w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Pomiar w mechanice kwantowej nie ma żadnego wpływu na stan mierzonego układu kwantowego w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W interpretacji kopenhaskiej i statystycznej Borna nie da się deterministycznie przewidzieć wyniku pojedynczego pomiaru (poza stanem własnym mierzonej wielkości) — równanie Schrödingera wyznacza prawdopodobieństwa ($|\\Psi|^2$), a sam akt pomiaru wybiera jeden konkretny wynik."
  },
  {
    "id": 121,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Z rozwiązania równania Schrödingera dla atomu wodoru (bez zewnętrznych pól) wynika, że: (pytanie z kolokwium)",
    "options": [
      {
        "text": "Gęstość prawdopodobieństwa dla elektronów $s$ jest sferycznie symetryczna, a wyższe $n$ to średnio większe $r$.",
        "isCorrect": true
      },
      {
        "text": "Energia elektronu w atomie wodoru zależy ściśle od wszystkich trzech liczb kwantowych $n$, $l$ oraz $m_l$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Gęstość prawdopodobieństwa znalezienia dowolnego elektronu dokładnie w jądrze atomowym wynosi zawsze zero w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Rozkłady gęstości prawdopodobieństwa wszystkich orbitali ($s, p, d, f$) mają identyczną symetrię sferyczną w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "To bezpośrednie pytanie z kolokwium (24.11.2022)! Dla atomu wodoru (potencjał $\\propto 1/r$, brak pola $B$) energia zależy WYŁĄCZNIE od głównej liczby kwantowej $n$. Rozkład $|\\psi|^2$ jest sferycznie symetryczny tylko dla stanów typu $s$ ($l=0$), a w samym jądrze ($r=0$) gęstość $|\\psi(0)|^2$ dla elektronów $s$ jest NIEZEROWA (i nawet maksymalna!). Im wyższe $n$, tym elektron przebywa średnio dalej od jądra."
  },
  {
    "id": 122,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń na temat gęstości prawdopodobieństwa $|\\psi|^2$ i rozkładu radialnego $P(r) = 4\\pi r^2 |R_{nl}(r)|^2$ w atomie wodoru są prawdziwe?",
    "options": [
      {
        "text": "Dla stanów typu $s$ ($l = 0$) gęstość $|\\psi(0)|^2$ w samym jądrze jest niezerowa i maksymalna.",
        "isCorrect": true
      },
      {
        "text": "Radialny rozkład $P(r) = 4\\pi r^2 |\\psi|^2$ zeruje się w $r = 0$ przez czynnik objętości $4\\pi r^2$.",
        "isCorrect": true
      },
      {
        "text": "Niezerowa gęstość $|\\psi(0)|^2$ dla elektronów $s$ umożliwia jądrowy wychwyt elektronu (EC).",
        "isCorrect": true
      },
      {
        "text": "Dla wszystkich stanów ($s, p, d, f$) gęstość prawdopodobieństwa w jądrze wynosi zawsze zero w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla orbitali $s$ ($l=0$) funkcja $R_{n0}(0) \\neq 0$, więc gęstość prawdopodobieństwa $|\\psi(0)|^2$ jest w jądrze maksymalna (co umożliwia wychwyt elektronu z powłoki $K$ lub $L$). Natomiast radialny rozkład $4\\pi r^2 |R_{nl}|^2$ dąży do $0$ przy $r \\to 0$ z powodu czynnika geometrycznego $r^2$."
  },
  {
    "id": 123,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które zestawy liczb kwantowych $(n, l, m_l, m_s)$ są DOZWOLONE dla elektronu w atomie?",
    "options": [
      {
        "text": "$(n=3, l=2, m_l=-2, m_s=+1/2)$",
        "isCorrect": true
      },
      {
        "text": "$(n=2, l=0, m_l=0, m_s=-1/2)$",
        "isCorrect": true
      },
      {
        "text": "$(n=2, l=2, m_l=1, m_s=+1/2)$",
        "isCorrect": false
      },
      {
        "text": "$(n=3, l=1, m_l=-2, m_s=-1/2)$",
        "isCorrect": false
      }
    ],
    "explanation": "Dozwolone wartości liczb kwantowych to: $n = 1, 2, 3, \\dots$; $l = 0, 1, \\dots, n-1$; $m_l = -l, \\dots, 0, \\dots, +l$; $m_s = \\pm 1/2$. Zestaw $(2, 2, 1, +1/2)$ jest zabroniony, bo $l$ musi być mniejsze od $n$ ($l \\le n-1$). Zestaw $(3, 1, -2, -1/2)$ jest zabroniony, bo $|m_l|$ nie może przekraczać $l$."
  },
  {
    "id": 124,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które liczby kwantowe opisują stan elektronu oznaczony symbolem $3d$?",
    "options": [
      {
        "text": "Główna liczba kwantowa $n = 3$ oraz orbitalna liczba kwantowa $l = 2$.",
        "isCorrect": true
      },
      {
        "text": "Główna liczba kwantowa $n = 3$ oraz orbitalna liczba kwantowa $l = 3$.",
        "isCorrect": false
      },
      {
        "text": "Główna liczba kwantowa $n = 2$ oraz orbitalna liczba kwantowa $l = 3$.",
        "isCorrect": false
      },
      {
        "text": "Główna liczba kwantowa $n = 3$ oraz orbitalna liczba kwantowa $l = 1$.",
        "isCorrect": false
      }
    ],
    "explanation": "W notacji spektroskopowej cyfra oznacza główną liczbę kwantową $n$, a litera oznacza orbitalną liczbę kwantową $l$ według przyporządkowania: $l = 0 \\to s$, $l = 1 \\to p$, $l = 2 \\to d$, $l = 3 \\to f$, $l = 4 \\to g$. Zatem stan $3d$ odpowiada wartościom $n = 3$ oraz $l = 2$."
  },
  {
    "id": 125,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Ile elektronów może maksymalnie zmieścić się w atomie na czwartej powłoce elektronowej ($n = 4$, powłoka N)? (pytanie z kolokwium)",
    "options": [
      {
        "text": "Maksymalnie $32$ elektrony zgodnie ze wzorem $2n^2$.",
        "isCorrect": true
      },
      {
        "text": "Maksymalnie $16$ elektronów zgodnie ze wzorem $n^2$.",
        "isCorrect": false
      },
      {
        "text": "Maksymalnie $18$ elektronów zgodnie ze wzorem $2(n-1)^2$.",
        "isCorrect": false
      },
      {
        "text": "Maksymalnie $8$ elektronów zgodnie ze wzorem $2n$.",
        "isCorrect": false
      }
    ],
    "explanation": "To bezpośrednie pytanie z archiwalnego kolokwium (kolos2.pdf)! Pojemność powłoki (stopień degeneracji poziomu $n$ z uwzględnieniem dwóch orientacji spinu) wynosi $2\\sum_{l=0}^{n-1}(2l+1) = 2n^2$. Dla $n = 4$ otrzymujemy $2 \\times 4^2 = 2 \\times 16 = 32$ elektrony (podpowłoki $4s^2, 4p^6, 4d^{10}, 4f^{14}$: $2+6+10+14 = 32$)."
  },
  {
    "id": 126,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Ile maksymalnie elektronów może pomieścić pojedyncza podpowłoka typu $d$ ($l = 2$)?",
    "options": [
      {
        "text": "Maksymalnie $10$ elektronów ze wzoru $2(2l+1)$.",
        "isCorrect": true
      },
      {
        "text": "Maksymalnie $6$ elektronów ze wzoru $2(2l-1)$.",
        "isCorrect": false
      },
      {
        "text": "Maksymalnie $14$ elektronów ze wzoru $2(2l+3)$.",
        "isCorrect": false
      },
      {
        "text": "Maksymalnie $5$ elektronów ze wzoru $(2l+1)$.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla ustalonej orbitalnej liczby kwantowej $l$ magnetyczna liczba kwantowa $m_l$ przyjmuje $(2l+1)$ wartości (od $-l$ do $+l$). Ponieważ w każdym stanie orbitalnym mogą znajdować się $2$ elektrony o przeciwnych spinach ($m_s = \\pm 1/2$), pojemność podpowłoki wynosi $2(2l+1)$. Dla podpowłoki $d$ ($l=2$) daje to $2 \\times 5 = 10$ elektronów (dla $s$: 2, $p$: 6, $d$: 10, $f$: 14)."
  },
  {
    "id": 127,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń poprawnie opisują kwantowanie orbitalnego momentu pędu elektronu w atomie wodoru?",
    "options": [
      {
        "text": "Wartość bezwzględna wektora orbitalnego momentu pędu wynosi $L = \\hbar\\sqrt{l(l+1)}$.",
        "isCorrect": true
      },
      {
        "text": "Rzut momentu pędu na wyróżnioną oś $z$ jest skwantowany przestrzennie: $L_z = m_l \\hbar$.",
        "isCorrect": true
      },
      {
        "text": "Dla ustalonej liczby $l$ istnieje zawsze parzysta liczba ($2l$) możliwych wartości $m_l$.",
        "isCorrect": false
      },
      {
        "text": "Orbitalny moment pędu może ustawić się dokładnie równolegle do zewnętrznego pola $\\vec{B}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla orbitalnego momentu pędu $L = \\hbar\\sqrt{l(l+1)}$ oraz $L_z = m_l\\hbar$. Liczba wartości $m_l$ wynosi $(2l + 1)$ — jest więc ZAWSZE NIEPARZYSTA ($1, 3, 5, \\dots$). Ponieważ $l < \\sqrt{l(l+1)}$, wektor $\\vec{L}$ nigdy nie jest równoległy do pola $\\vec{B}$."
  },
  {
    "id": 128,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Dlaczego wektor orbitalnego momentu pędu $\\vec{L}$ (ani momentu magnetycznego $\\vec{\\mu}_L$) elektronu NIGDY nie może być dokładnie równoległy do zewnętrznego pola magnetycznego $\\vec{B}$? (pytanie z kolokwium)",
    "options": [
      {
        "text": "Maksymalny rzut $L_{z,\\max} = l\\hbar$ jest mniejszy niż całkowita długość $L = \\hbar\\sqrt{l(l+1)}$.",
        "isCorrect": true
      },
      {
        "text": "W zewnętrznym polu magnetycznym magnetyczna liczba kwantowa $m_l$ przyjmuje zawsze wartość zero.",
        "isCorrect": false
      },
      {
        "text": "Ujemny ładunek elektronu powoduje całkowite wyzerowanie wektora momentu pędu $\\vec{L}$ w polu $\\vec{B}$.",
        "isCorrect": false
      },
      {
        "text": "Wektor momentu pędu $\\vec{L}$ ustawia się w polu magnetycznym wyłącznie prostopadle do osi pola $\\vec{B}$.",
        "isCorrect": false
      }
    ],
    "explanation": "To klasyczne pytanie dowodowe z kolokwium (kolos2.pdf)! Dla każdego $l > 0$ zachodzi nierówność $l^2 < l^2 + l$, czyli $l < \\sqrt{l(l+1)}$. Dlatego największy możliwy rzut momentu pędu na kierunek pola ($L_{z,\\max} = l\\hbar$) jest ZAWSZE ściśle mniejszy niż długość samego wektora ($|\\vec{L}| = \\hbar\\sqrt{l(l+1)}$). Wektor $\\vec{L}$ nie może więc nigdy pokryć się z osią $z$ — zamiast tego precesuje wokół kierunku pola $\\vec{B}$."
  },
  {
    "id": 129,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń na temat orbitalnego momentu magnetycznego elektronu $\\vec{\\mu}_L$ są prawdziwe?",
    "options": [
      {
        "text": "Wyraża się wzorem $\\vec{\\mu}_L = -\\frac{e}{2m_e}\\vec{L}$ i ma zwrot przeciwny do $\\vec{L}$.",
        "isCorrect": true
      },
      {
        "text": "Przeciwny zwrot wektora $\\vec{\\mu}_L$ wobec $\\vec{L}$ wynika z ujemnego ładunku elektronu.",
        "isCorrect": true
      },
      {
        "text": "Naturalną jednostką momentu magnetycznego elektronu jest magneton Bohra $\\mu_B = e\\hbar/(2m_e)$.",
        "isCorrect": true
      },
      {
        "text": "Wektor momentu magnetycznego $\\vec{\\mu}_L$ ma zwrot zgodny z $\\vec{L}$, tak samo jak dla protonu.",
        "isCorrect": false
      }
    ],
    "explanation": "Elektron ma ładunek ujemny ($-e$), więc jego orbitalny moment magnetyczny $\\vec{\\mu}_L = -\\frac{e}{2m_e}\\vec{L}$ ma zwrot PRZECIWNY do $\\vec{L}$, a jego jednostką jest magneton Bohra $\\mu_B = e\\hbar/(2m_e)$."
  },
  {
    "id": 130,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które z poniższych stwierdzeń poprawnie opisują efekt Zeemana w spektroskopii atomowej?",
    "options": [
      {
        "text": "Pole magnetyczne $B$ znosi degenerację poziomów względem liczby kwantowej $m_l$.",
        "isCorrect": true
      },
      {
        "text": "W normalnym efekcie Zeemana pojedyncza linia widmowa rozszczepia się na $3$ linie.",
        "isCorrect": true
      },
      {
        "text": "Poziom $1s$ ($l = 0$) ulega w polu magnetycznym rozszczepieniu na trzy podpoziomy.",
        "isCorrect": false
      },
      {
        "text": "Model Bohra w pełni i dokładnie przewidywał efekt Zeemana bez mechaniki kwantowej.",
        "isCorrect": false
      }
    ],
    "explanation": "Pole $B$ wnosi energię $V_B = \\mu_B m_l B$, znosząc degenerację względem $m_l$ (normalny efekt Zeemana daje 3 linie). Poziom $1s$ ma $l = 0$ (tylko $m_l = 0$), więc się NIE rozszczepia, a model Bohra nie potrafił wytłumaczyć efektu Zeemana."
  },
  {
    "id": 131,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Na ile podpoziomów energetycznych rozszczepi się w jednorodnym polu magnetycznym poziom $2p$ ($l = 1$) w wyniku efektu Zeemana (pomijając spin)?",
    "options": [
      {
        "text": "Na $3$ podpoziomy odpowiadające wartościom $m_l = -1, 0, +1$.",
        "isCorrect": true
      },
      {
        "text": "Na $2$ podpoziomy odpowiadające wartościom $m_l = -1, +1$.",
        "isCorrect": false
      },
      {
        "text": "Na $5$ podpoziomów odpowiadające wartościom $m_l = -2, \\dots, +2$.",
        "isCorrect": false
      },
      {
        "text": "Poziom $2p$ nie ulega żadnemu rozszczepieniu w polu magnetycznym.",
        "isCorrect": false
      }
    ],
    "explanation": "Liczba podpoziomów w polu magnetycznym dla danego $l$ wynosi $2l + 1$. Dla stanu $2p$ mamy $l = 1$, więc $m_l \\in \\{-1, 0, +1\\}$ — poziom rozszczepia się na $3$ podpoziomy. Natomiast poziom $1s$ ($l = 0$, tylko $m_l = 0$) nie rozszczepia się."
  },
  {
    "id": 132,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Jakie są reguły wyboru dla dozwolonych dipolowych przejść elektronowych w atomie (m.in. w efekcie Zeemana i laserach)?",
    "options": [
      {
        "text": "$\\Delta l = \\pm 1$ oraz $\\Delta m_l = 0, \\pm 1$.",
        "isCorrect": true
      },
      {
        "text": "$\\Delta l = 0$ oraz $\\Delta m_l = 0, \\pm 2$.",
        "isCorrect": false
      },
      {
        "text": "$\\Delta l = \\pm 2$ oraz $\\Delta m_l = 0, \\pm 2$.",
        "isCorrect": false
      },
      {
        "text": "$\\Delta n = \\pm 1$ oraz $\\Delta l = 0, \\pm 2$.",
        "isCorrect": false
      }
    ],
    "explanation": "Ze względu na zachowanie momentu pędu przy emisji lub absorpcji pojedynczego fotonu (który ma spin 1) dozwolone przejścia atomowe spełniają reguły wyboru $\\Delta l = \\pm 1$ oraz $\\Delta m_l = 0, \\pm 1$. Przejścia niespełniające tych reguł są „zabronione” (bardzo mało prawdopodobne) — stąd biorą się długożyciowe poziomy metastabilne w laserach!"
  },
  {
    "id": 133,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Rozszczepienie wiązki atomów srebra na dwie w doświadczeniu Sterna-Gerlacha: (pytanie z kolokwium)",
    "options": [
      {
        "text": "Jest dowodem na istnienie wewnętrznego momentu pędu elektronu zwanego spinem.",
        "isCorrect": true
      },
      {
        "text": "Jest spowodowane wyłącznie orbitalnym momentem pędu elektronów walencyjnych.",
        "isCorrect": false
      },
      {
        "text": "Można zaobserwować zarówno w jednorodnym, jak i w niejednorodnym polu magnetycznym.",
        "isCorrect": false
      },
      {
        "text": "Można zaobserwować wyłącznie w silnym niejednorodnym polu elektrostatycznym.",
        "isCorrect": false
      }
    ],
    "explanation": "To bezpośrednie pytanie z kolokwium (24.11.2022)! Atom srebra ($\\text{Ag}$) ma jeden niesparowany elektron walencyjny w stanie $5s$ ($l = 0$, czyli zerowy orbitalny moment pędu!). Rozszczepienie wiązki w NIEJEDNORODNYM polu magnetycznym ($dB/dz \\neq 0$) na dokładnie dwie (parzysta liczba!) wiązki dowodzi istnienia spinu połówkowego ($s = 1/2, m_s = \\pm 1/2$). W polu jednorodnym wypadkowa siła na dipol wynosi zero."
  },
  {
    "id": 134,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń na temat doświadczenia Sterna-Gerlacha z wiązką atomów srebra są prawdziwe?",
    "options": [
      {
        "text": "Wymaga niejednorodnego pola magnetycznego ($dB/dz \\neq 0$), by na dipol działała wypadkowa siła.",
        "isCorrect": true
      },
      {
        "text": "Atom srebra ma jeden niesparowany elektron walencyjny $5s$ o zerowym orbitalnym momencie ($l=0$).",
        "isCorrect": true
      },
      {
        "text": "Rozszczepienie na parzystą liczbę (dwie) wiązek stanowi bezpośredni dowód na spin $s = 1/2$.",
        "isCorrect": true
      },
      {
        "text": "Rozszczepienie zachodzi tak samo wyraźnie w całkowicie jednorodnym polu magnetycznym w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W jednorodnym polu magnetycznym wypadkowa siła na dipol magnetyczny wynosi zero — niezbędny jest gradient $dB/dz \\neq 0$. Atom Ag ma $l = 0$ i 1 niesparowany elektron $5s$, a parzysta liczba wiązek ($2 = 2s+1$) dowodzi istnienia połówkowego spinu elektronu ($s = 1/2$)."
  },
  {
    "id": 135,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Dlaczego uzyskanie PARZYSTEJ liczby wiązek (dokładnie dwóch) w doświadczeniu Sterna-Gerlacha wykluczało wyjaśnienie tego efektu przez orbitalny moment pędu?",
    "options": [
      {
        "text": "Orbitalny moment pędu o całkowitym $l$ daje zawsze nieparzystą liczbę składowych ($2l + 1$).",
        "isCorrect": true
      },
      {
        "text": "Orbitalny moment pędu daje zawsze co najmniej cztery wiązki dla każdego atomu metalu w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Orbitalny moment pędu nie wytwarza żadnego momentu magnetycznego w atomach srebra w każdym atomie.",
        "isCorrect": false
      },
      {
        "text": "Orbitalny moment pędu występuje wyłącznie w atomie wodoru i nie istnieje w atomach srebra w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Liczba możliwych orientacji wektora momentu pędu o liczbie kwantowej $l$ wynosi $2l + 1$. Ponieważ orbitalna liczba kwantowa $l$ jest zawsze całkowita ($0, 1, 2, \\dots$), liczba $2l + 1$ jest ZAWSZE nieparzysta ($1, 3, 5, \\dots$). Aby otrzymać $2$ wiązki ($2s + 1 = 2$), liczba kwantowa musi być połówkowa ($s = 1/2$). Ponadto niesparowany elektron srebra ($5s$) ma $l = 0$."
  },
  {
    "id": 136,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń poprawnie opisują spin elektronu oraz jego związek z momentem magnetycznym?",
    "options": [
      {
        "text": "Spin jest wewnętrznym momentem pędu elektronu o $s = 1/2$ i rzucie $S_z = \\pm\\hbar/2$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Spinowy moment magnetyczny $\\vec{\\mu}_s = -g_s\\frac{e}{2m_e}\\vec{S}$ jest antyrównoległy do $\\vec{S}$.",
        "isCorrect": true
      },
      {
        "text": "Spinowy czynnik żyromagnetyczny elektronu wynosi $g_s \\approx 2$ (wobec orbitalnego $g_L = 1$).",
        "isCorrect": true
      },
      {
        "text": "Spin elektronu to klasyczny obrót kulki wokół osi z prędkością powierzchni większą od $c$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Spin to fundamentalna cecha kwantowa bez klasycznego odpowiednika wirującej kulki. Dla elektronu $s = 1/2$, $S_z = \\pm\\hbar/2$, $g_s \\approx 2$ (dwukrotnie więcej niż $g_L = 1$), a $\\vec{\\mu}_s$ jest antyrównoległy do $\\vec{S}$."
  },
  {
    "id": 137,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Ile wynosi wartość czynnika żyromagnetycznego (Landégo) dla spinu elektronu $g_s$ w porównaniu z czynnikiem orbitalnym $g_L$?",
    "options": [
      {
        "text": "$g_s \\approx 2$, podczas gdy czynnik orbitalny wynosi $g_L = 1$.",
        "isCorrect": true
      },
      {
        "text": "$g_s \\approx 1$, podczas gdy czynnik orbitalny wynosi $g_L = 2$.",
        "isCorrect": false
      },
      {
        "text": "$g_s \\approx 1/2$, podczas gdy czynnik orbitalny wynosi $g_L = 1$.",
        "isCorrect": false
      },
      {
        "text": "$g_s \\approx 1836$, podczas gdy czynnik orbitalny wynosi $g_L = 1$.",
        "isCorrect": false
      }
    ],
    "explanation": "Jak podkreślono na slajdzie 13 wykładu EFW3, stosunek momentu magnetycznego do momentu pędu dla spinu elektronu jest dwukrotnie większy niż dla ruchu orbitalnego: $g_s \\approx 2$ (dokładniej $2{,}0023$), natomiast $g_L = 1$. Dzięki temu rzut spinowego momentu magnetycznego elektronu wynosi $\\mu_{sz} = -g_s\\mu_B m_s \\approx \\mp 1\\,\\mu_B$."
  },
  {
    "id": 138,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które z poniższych stwierdzeń na temat zakazu Pauliego są prawdziwe?",
    "options": [
      {
        "text": "W atomie żadne dwa elektrony nie mogą mieć tego samego zestawu $(n, l, m_l, m_s)$.",
        "isCorrect": true
      },
      {
        "text": "Obowiązuje dla wszystkich fermionów, czyli cząstek o spinie połówkowym ($1/2$) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Obowiązuje również dla fotonów oraz fononów, blokując zjawisko emisji laserowej w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Zabrania dwóm elektronom w atomie posiadania tej samej głównej liczby $n$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zakaz Pauliego dotyczy wyłącznie fermionów (spin połówkowy) i wyklucza identyczność WSZYSTKICH czterech liczb $(n,l,m_l,m_s)$ — dwa elektrony mogą mieć tę samą liczbę $n$ (powłokę). Bozony (fotony, fonony) nie podlegają zakazowi Pauliego."
  },
  {
    "id": 139,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które z poniższych cząstek lub kwazicząstek są BOZONAMI (nie podlegają zakazowi Pauliego)?",
    "options": [
      {
        "text": "Fotony — kwanty pola elektromagnetycznego (spin całkowity) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Fonony — kwanty drgań sieci krystalicznej (spin całkowity) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Pary Coopera w nadprzewodnikach (elektrony o przeciwnych spinach).",
        "isCorrect": true
      },
      {
        "text": "Elektrony, protony oraz neutrony (spin połówkowy $s = 1/2$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bozonami (spin całkowity, brak zakazu Pauliego) są fotony, fonony (EFW3 s. 14) oraz pary Coopera w nadprzewodnikach (EFW5). Natomiast elektrony, protony i neutrony mają spin $1/2$ i są fermionami."
  },
  {
    "id": 140,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które stwierdzenia poprawnie opisują budowę i energetykę atomów wieloelektronowych?",
    "options": [
      {
        "text": "W atomach wieloelektronowych energia zależy zarówno od liczby $n$, jak i od $l$.",
        "isCorrect": true
      },
      {
        "text": "Elektrony o niskim $l$ ekranują jądro, więc elektrony o wysokim $l$ leżą wyżej.",
        "isCorrect": true
      },
      {
        "text": "Przy dodawaniu elektronów zapełniane są najniższe stany zgodnie z zakazem Pauliego.",
        "isCorrect": true
      },
      {
        "text": "W atomach wieloelektronowych poziomy $3s, 3p$ i $3d$ mają identyczną energię w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W atomach wieloelektronowych elektrony o niskim $l$ wnikają bliżej jądra i ekranują jego ładunek przed elektronami o wysokim $l$ — stąd energia zależy od $n$ oraz $l$ ($E_{3s} < E_{3p} < E_{3d}$), a kolejne elektrony obsadzają najniższe wolne stany według zakazu Pauliego."
  },
  {
    "id": 141,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Który zapis poprawnie przedstawia oznaczenia kolejnych powłok elektronowych odpowiadających wartościom $n = 1, 2, 3, 4$?",
    "options": [
      {
        "text": "Kolejno powłoki: $K, L, M, N$.",
        "isCorrect": true
      },
      {
        "text": "Kolejno powłoki: $s, p, d, f$.",
        "isCorrect": false
      },
      {
        "text": "Kolejno powłoki: $A, B, C, D$.",
        "isCorrect": false
      },
      {
        "text": "Kolejno powłoki: $L, M, N, O$.",
        "isCorrect": false
      }
    ],
    "explanation": "Powłoki odpowiadające głównej liczbie kwantowej $n = 1, 2, 3, 4, \\dots$ oznacza się wielkimi literami $K, L, M, N, \\dots$ (stąd np. nazwa „wychwyt K” przy wychwycie elektronu z powłoki $n=1$). Małe litery $s, p, d, f$ oznaczają podpowłoki (wartości liczby orbitalnej $l = 0, 1, 2, 3$)."
  },
  {
    "id": 142,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze zmian parametrów atomu zachodzą w OBRĘBIE JEDNEGO OKRESU układu okresowego wraz ze wzrostem $Z$ (od lewej do prawej)?",
    "options": [
      {
        "text": "Promień atomowy maleje z powodu rosnącego przyciągania przez większy ładunek jądra.",
        "isCorrect": true
      },
      {
        "text": "Energia jonizacji rośnie, osiągając maksimum w danym okresie dla gazu szlachetnego.",
        "isCorrect": true
      },
      {
        "text": "Wraz ze wzrostem $Z$ w okresie przybywa kolejna nowa powłoka elektronowa o wyższym $n$.",
        "isCorrect": false
      },
      {
        "text": "Promień atomowy gwałtownie rośnie, a energia jonizacji systematycznie spada do zera.",
        "isCorrect": false
      }
    ],
    "explanation": "W obrębie jednego okresu (ze wzrostem $Z$) elektrony zapełniają TĘ SAMĄ powłokę walencyjną (nie przybywa nowych powłok — to dzieje się w dół grupy!). Rosnący ładunek jądra zmniejsza promień atomowy i zwiększa energię jonizacji."
  },
  {
    "id": 143,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze zmian parametrów atomu zachodzą w OBRĘBIE JEDNEJ GRUPY układu okresowego wraz ze wzrostem $Z$ (z góry na dół)?",
    "options": [
      {
        "text": "Promień atomowy rośnie, ponieważ przybywa kolejnych powłok elektronowych o większym $n$.",
        "isCorrect": true
      },
      {
        "text": "Energia jonizacji maleje, ponieważ elektron walencyjny jest dalej i jest lepiej ekranowany.",
        "isCorrect": true
      },
      {
        "text": "Układ elektronów walencyjnych pozostaje taki sam, co daje zbliżone właściwości chemiczne.",
        "isCorrect": true
      },
      {
        "text": "Promień atomowy maleje, a energia jonizacji rośnie aż do maksimum u najcięższego pierwiastka.",
        "isCorrect": false
      }
    ],
    "explanation": "W dół grupy przybywa powłok (rośnie $n$) i ekranowania przez elektrony wewnętrzne, dlatego promień atomowy rośnie, a energia jonizacji maleje. Wspólna konfiguracja walencyjna zapewnia zbliżone właściwości chemiczne pierwiastków w grupie."
  },
  {
    "id": 144,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń na temat energii jonizacji pierwiastków w układzie okresowym jest PRAWDZIWE? (pytanie z kolokwium)",
    "options": [
      {
        "text": "Gazy szlachetne mają wysoką energię jonizacji (pełne powłoki), a metale alkaliczne niską.",
        "isCorrect": true
      },
      {
        "text": "Najmniejszą energię jonizacji spośród wszystkich pierwiastków układu okresowego ma hel.",
        "isCorrect": false
      },
      {
        "text": "Gazy szlachetne mają małą energię jonizacji, bo pełne powłoki słabo oddziałują z jądrem.",
        "isCorrect": false
      },
      {
        "text": "Energia jonizacji atomu jest wielkością stałą i nie zależy wcale od jego liczby atomowej $Z$.",
        "isCorrect": false
      }
    ],
    "explanation": "To bezpośrednie pytanie z kolokwium (24.11.2022)! Gazy szlachetne mają całkowicie zapełnione, niezwykle stabilne powłoki walencyjne — stąd ich bardzo wysoka energia jonizacji (najwyższą ze wszystkich pierwiastków ma hel, $\\text{He}$!). Natomiast metale alkaliczne mają pojedynczy, słabo związany i silnie ekranowany elektron walencyjny $ns^1$, więc ich energia jonizacji jest najniższa w okresie."
  },
  {
    "id": 145,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Który pierwiastek spośród wszystkich w układzie okresowym ma NAJWYŻSZĄ pierwszą energię jonizacji?",
    "options": [
      {
        "text": "Hel ($\\text{He}$) — gaz szlachetny z zapełnioną najbliższą jądru powłoką $1s^2$.",
        "isCorrect": true
      },
      {
        "text": "Wodór ($\\text{H}$) — najlżejszy pierwiastek z jednym elektronem na powłoce $1s^1$.",
        "isCorrect": false
      },
      {
        "text": "Cez ($\\text{Cs}$) — ciężki metal alkaliczny z pojedynczym elektronem na powłoce $6s^1$.",
        "isCorrect": false
      },
      {
        "text": "Radon ($\\text{Rn}$) — najcięższy gaz szlachetny z zapełnioną szóstą powłoką $6p^6$.",
        "isCorrect": false
      }
    ],
    "explanation": "Energia jonizacji rośnie od lewej do prawej w okresie i maleje w dół grupy, więc jej bezwzględne maksimum znajduje się w prawym górnym rogu układu okresowego — u helu ($\\text{He}$, ok. $24{,}6\\text{ eV}$), który ma zapełnioną, nieekranowaną powłokę $1s^2$. Na kolokwium z 2022 r. podchwytliwy dystraktor twierdził błędnie, że hel ma „najmniejszą” energię jonizacji."
  },
  {
    "id": 146,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które z poniższych cech są charakterystyczne dla GAZÓW SZLACHETNYCH (grupa 18)?",
    "options": [
      {
        "text": "Mają całkowicie zapełnione podpowłoki walencyjne oraz bardzo wysoką energię jonizacji.",
        "isCorrect": true
      },
      {
        "text": "Mają zerowy całkowity orbitalny i spinowy moment pędu oraz bardzo niskie temp. wrzenia.",
        "isCorrect": true
      },
      {
        "text": "W temperaturze pokojowej są chemicznie biernymi gazami jednoatomowymi (słabe siły vdW).",
        "isCorrect": true
      },
      {
        "text": "Są bardzo reaktywnymi metalami łatwo oddającymi pojedynczy elektron walencyjny $ns^1$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Wszystkie trzy pierwsze cechy wynikają z zamkniętych powłok gazów szlachetnych (EFW3 s. 17). Ostatnia opcja opisuje metale alkaliczne (grupa 1)."
  },
  {
    "id": 147,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które z poniższych cech są charakterystyczne dla METALI ALKALICZNYCH (grupa 1: Li, Na, K, Rb, Cs)?",
    "options": [
      {
        "text": "Mają zamknięty rdzeń oraz jeden słabo związany elektron walencyjny typu $s$ ($ns^1$).",
        "isCorrect": true
      },
      {
        "text": "Mają najniższą energię jonizacji w okresie i łatwo tworzą jednododatnie kationy ($+1$).",
        "isCorrect": true
      },
      {
        "text": "Cechują się wysoką reaktywnością chemiczną oraz dobrym przewodnictwem elektrycznym.",
        "isCorrect": true
      },
      {
        "text": "Mają całkowicie zapełnioną powłokę walencyjną i nie wchodzą w żadne reakcje z halogenami.",
        "isCorrect": false
      }
    ],
    "explanation": "Metale alkaliczne (grupa 1) mają jeden elektron walencyjny $ns^1$ poza zamkniętym rdzeniem, stąd niska energia jonizacji, wysoka reaktywność (chętnie reagują z halogenami tworząc sole jonowe jak NaCl), kationy $+1$ i dobre przewodnictwo elektryczne."
  },
  {
    "id": 148,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które z poniższych stwierdzeń poprawnie opisują HALOGENY (fluorowce, grupa 17) oraz METALE ZIEM ALKALICZNYCH (grupa 2)?",
    "options": [
      {
        "text": "Halogenom brakuje jednego elektronu do pełnej powłoki i tworzą silne wiązania jonowe.",
        "isCorrect": true
      },
      {
        "text": "Metale ziem alkalicznych mają $2$ elektrony walencyjne, niską energię jonizacji i są reaktywne.",
        "isCorrect": true
      },
      {
        "text": "Halogeny mają całkowicie zamknięte podpowłoki i są biernymi gazami jednoatomowymi w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Metale ziem alkalicznych są izolatorami o najwyższej energii jonizacji w okresie w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Halogeny (grupa 17: F, Cl, Br, I) potrzebują 1 elektronu do zapełnienia powłoki, więc są bardzo reaktywne i łatwo łączą się z metalami alkalicznymi (wiązania jonowe, np. KCl, NaI). Metale ziem alkalicznych (grupa 2) mają 2 łatwo usuwalne elektrony walencyjne, niską energię jonizacji, dobrze przewodzą prąd i są reaktywne (EFW3 s. 17)."
  },
  {
    "id": 149,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń na temat METALI PRZEJŚCIOWYCH oraz LANTANOWCÓW są prawdziwe?",
    "options": [
      {
        "text": "W metalach przejściowych niesparowane elektrony podpowłoki $d$ są źródłem magnetyzmu (Fe, Co, Ni).",
        "isCorrect": true
      },
      {
        "text": "Podobieństwo chemiczne metali przejściowych determinują głównie zewnętrzne elektrony $s$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W lantanowcach niezapełniona podpowłoka $4f$ daje magnetyzm, a zapełniona $6s^2$ zbliżoną chemię.",
        "isCorrect": true
      },
      {
        "text": "Zarówno metale przejściowe, jak i lantanowce są gazami jednoatomowymi w temperaturze pokojowej w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie 17 wykładu EFW3 podkreślono właśnie ten mechanizm: zewnętrzne elektrony $s$ ($6s^2$ u lantanowców) decydują o zbliżonych właściwościach chemicznych, natomiast niesparowane elektrony w wewnętrznych podpowłokach $d$ (Fe, Co, Ni) oraz $4f$ (lantanowce) odpowiadają za silne właściwości magnetyczne."
  },
  {
    "id": 150,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Dlaczego wszystkie lantanowce mają bardzo zbliżone właściwości chemiczne i podobne energie jonizacji, a jednocześnie wykazują silne właściwości magnetyczne?",
    "options": [
      {
        "text": "Mają taką samą zewnętrzną podpowłokę $6s^2$, a wewnątrz stopniowo zapełniają niezapełnioną $4f$.",
        "isCorrect": true
      },
      {
        "text": "Mają całkowicie zapełnioną powłokę $4f^{14}$, a różnią się liczbą elektronów w zewnętrznej $7p$.",
        "isCorrect": false
      },
      {
        "text": "Mają identyczną liczbę atomową $Z$, a różnią się wyłącznie liczbą neutronów w jądrze atomowym.",
        "isCorrect": false
      },
      {
        "text": "Mają zerowy orbitalny i spinowy moment pędu, co czyni je identycznymi z gazami szlachetnymi.",
        "isCorrect": false
      }
    ],
    "explanation": "Jak podano na slajdzie 17 wykładu EFW3, lantanowce mają jednakową, zapełnioną zewnętrzną podpowłokę $6s^2$, co determinuje ich bardzo zbliżone właściwości chemiczne i energie jonizacji. Jednocześnie stopniowo zapełniana głęboka podpowłoka $4f$ zawiera niesparowane elektrony dające silne momenty magnetyczne."
  },
  {
    "id": 151,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które z poniższych stwierdzeń na temat pierwiastków należących do tej samej GRUPY układu okresowego są prawdziwe?",
    "options": [
      {
        "text": "Mają taki sam układ elektronów walencyjnych i zbliżone właściwości chemiczne.",
        "isCorrect": true
      },
      {
        "text": "Ze wzrostem liczby atomowej $Z$ w dół grupy rośnie ich promień atomowy w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Ze wzrostem liczby atomowej $Z$ w dół grupy maleje ich energia jonizacji.",
        "isCorrect": true
      },
      {
        "text": "Mają identyczną liczbę wszystkich powłok elektronowych i identyczną masę w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Pierwiastki w jednej grupie (kolumnie) układu okresowego mają identyczną konfigurację powłoki walencyjnej, co nadaje im podobne właściwości fizyczne i chemiczne. Schodząc w dół grupy, przybywa jednak kolejnych powłok elektronowych (rośnie $n$), więc promień atomowy rośnie, a energia jonizacji maleje."
  },
  {
    "id": 152,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "W jaki sposób matematycznie rozwiązuje się stacjonarne równanie Schrödingera dla atomu wodoru?",
    "options": [
      {
        "text": "Przejście na współrzędne sferyczne $(r,\\theta,\\varphi)$ oraz separacja zmiennych na trzy równania.",
        "isCorrect": true
      },
      {
        "text": "Przyjęcie potencjału $V = 0$ i rozwiązanie jak dla jednowymiarowej cząstki swobodnej w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Użycie współrzędnych kartezjańskich bez jakiejkolwiek separacji zmiennych przestrzennych w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Pominięcie siły Coulomba i zastąpienie jej nieskończoną sześcienną studnią potencjału w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ potencjał kulombowski $V(r) = -\\frac{e^2}{4\\pi\\varepsilon_0 r}$ zależy wyłącznie od odległości od jądra $r$ (symetria sferyczna), przechodzi się na współrzędne sferyczne $(r, \\theta, \\varphi)$ i stosuje separację zmiennych $\\Psi_{nlm_l}(r,\\theta,\\varphi) = R_{nl}(r)Y_{lm_l}(\\theta,\\varphi)$. Otrzymuje się trzy równania: radialne (Laguerre'a), kątowe (Legendre'a) i azymutalne (oscylatora harmonicznego)."
  },
  {
    "id": 153,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Ile różnych stanów kwantowych (z uwzględnieniem spinu) odpowiada poziomowi energetycznemu $n = 3$ w atomie wodoru?",
    "options": [
      {
        "text": "$18$ stanów kwantowych (stopień degeneracji $2n^2 = 2 \\cdot 3^2$).",
        "isCorrect": true
      },
      {
        "text": "$9$ stanów kwantowych (stopień degeneracji $n^2 = 3^2$) w każdym atomie.",
        "isCorrect": false
      },
      {
        "text": "$6$ stanów kwantowych (stopień degeneracji $2n = 2 \\cdot 3$) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "$32$ stany kwantowe (stopień degeneracji $2n^2 = 2 \\cdot 4^2$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla powłoki $n = 3$ dozwolone wartości liczby orbitalnej to $l = 0$ ($3s$: 2 stany), $l = 1$ ($3p$: 6 stanów) oraz $l = 2$ ($3d$: 10 stanów). Łącznie daje to $2 + 6 + 10 = 18 = 2 \\cdot 3^2$ stanów kwantowych o tej samej energii (bez pola magnetycznego)."
  },
  {
    "id": 154,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Jak nazywa się zjawisko rozszczepienia linii widmowych atomu pod wpływem zewnętrznego pola ELEKTRYCZNEGO, którego nie tłumaczył model Bohra?",
    "options": [
      {
        "text": "Zjawisko (efekt) Starka.",
        "isCorrect": true
      },
      {
        "text": "Zjawisko (efekt) Zeemana.",
        "isCorrect": false
      },
      {
        "text": "Zjawisko (efekt) Meissnera.",
        "isCorrect": false
      },
      {
        "text": "Zjawisko (efekt) Comptona.",
        "isCorrect": false
      }
    ],
    "explanation": "Rozszczepienie linii spektralnych pod wpływem zewnętrznego pola elektrycznego nosi nazwę efektu Starka, natomiast w zewnętrznym polu magnetycznym — efektu Zeemana. Oba efekty wymieniono jako ograniczenia modelu Bohra (EFW1 s. 38). Efekt Meissnera dotyczy wypychania pola magnetycznego przez nadprzewodniki."
  },
  {
    "id": 155,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "W rozwiązaniu równania Schrödingera dla atomu wodoru wielomian w części radialnej $R_{nl}(r)$ ma stopień $(n - l - 1)$ i dokładnie tyle dodatnich miejsc zerowych (EFW3 s. 6). Ile dodatnich węzłów radialnych ma orbital $3s$ ($n = 3, l = 0$)?",
    "options": [
      {
        "text": "Dokładnie $2$ węzły radialne (ze wzoru $n - l - 1 = 3 - 0 - 1$).",
        "isCorrect": true
      },
      {
        "text": "Dokładnie $3$ węzły radialne (równo głównej liczbie kwantowej $n$).",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $0$ węzłów radialnych (równo liczbie orbitalnej $l = 0$).",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $1$ węzeł radialny (ponieważ każda powłoka ma jeden węzeł).",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie 6 wykładu EFW3 podkreślono własność stowarzyszonego wielomianu Laguerre'a w funkcji radialnej $R_{nl}(r)$: ma on stopień $(n - l - 1)$ i dokładnie $(n - l - 1)$ dodatnich miejsc zerowych (węzłów radialnych). Dla $3s$ ($n=3, l=0$) daje to $3 - 0 - 1 = 2$ węzły (dla $1s, 2p, 3d$ jest $0$ węzłów!)."
  },
  {
    "id": 156,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Dla głównej liczby kwantowej $n = 3$ (powłoka $M$), jakie wartości może przyjąć orbitalna liczba kwantowa $l$ i jakie podpowłoki im odpowiadają?",
    "options": [
      {
        "text": "$l = 0, 1, 2$, czyli dokładnie trzy podpowłoki: $3s$, $3p$ oraz $3d$.",
        "isCorrect": true
      },
      {
        "text": "$l = 1, 2, 3$, czyli dokładnie trzy podpowłoki: $3p$, $3d$ oraz $3f$.",
        "isCorrect": false
      },
      {
        "text": "$l = 0, 1, 2, 3$, czyli dokładnie cztery podpowłoki: $3s, 3p, 3d, 3f$.",
        "isCorrect": false
      },
      {
        "text": "$l = -2, -1, 0, 1, 2$, czyli pięć podpowłok o różnych kształtach.",
        "isCorrect": false
      }
    ],
    "explanation": "Orbitalna liczba kwantowa $l$ przyjmuje wartości całkowite od $0$ do $n - 1$. Dla $n = 3$ są to $l = 0$ ($3s$), $l = 1$ ($3p$) oraz $l = 2$ ($3d$). Podpowłoka $3f$ nie istnieje (bo wymagałaby $l = 3$, co jest możliwe dopiero od $n = 4$)."
  },
  {
    "id": 157,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Ile wynosi wartość bezwzględna orbitalnego momentu pędu $L = \\hbar\\sqrt{l(l+1)}$ elektronu w stanie $2p$ ($l = 1$) oraz w stanie $1s$ ($l = 0$)?",
    "options": [
      {
        "text": "W stanie $2p$: $L = \\sqrt{2}\\,\\hbar$, natomiast w stanie $1s$: $L = 0$.",
        "isCorrect": true
      },
      {
        "text": "W stanie $2p$: $L = 1\\,\\hbar$, natomiast w stanie $1s$: $L = 1\\,\\hbar$.",
        "isCorrect": false
      },
      {
        "text": "W stanie $2p$: $L = \\sqrt{6}\\,\\hbar$, natomiast w stanie $1s$: $L = \\hbar$.",
        "isCorrect": false
      },
      {
        "text": "W stanie $2p$: $L = 2\\,\\hbar$, natomiast w stanie $1s$: $L = 0$.",
        "isCorrect": false
      }
    ],
    "explanation": "Podstawiając do wzoru $L = \\hbar\\sqrt{l(l+1)}$: dla stanu $1s$ ($l = 0$) mamy $L = \\hbar\\sqrt{0 \\cdot 1} = 0$, a dla stanu $2p$ ($l = 1$) mamy $L = \\hbar\\sqrt{1 \\cdot 2} = \\sqrt{2}\\,\\hbar$. Wartość $\\sqrt{6}\\,\\hbar$ odpowiada stanowi $d$ ($l = 2$)."
  },
  {
    "id": 158,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Dla elektronu na podpowłoce $3d$ ($l = 2$, przykład z EFW3 s. 4), jaka jest długość wektora orbitalnego momentu pędu $L$ oraz ile orientacji przestrzennych ($L_z = m_l\\hbar$) może on przyjąć?",
    "options": [
      {
        "text": "$L = \\sqrt{6}\\,\\hbar$ oraz $5$ orientacji ($L_z$ od $-2\\hbar$ do $+2\\hbar$).",
        "isCorrect": true
      },
      {
        "text": "$L = 2\\,\\hbar$ oraz $4$ orientacje ($L_z = \\pm 2\\hbar, \\pm\\hbar$).",
        "isCorrect": false
      },
      {
        "text": "$L = \\sqrt{2}\\,\\hbar$ oraz $3$ orientacje ($L_z = -\\hbar, 0, +\\hbar$).",
        "isCorrect": false
      },
      {
        "text": "$L = \\sqrt{6}\\,\\hbar$ oraz $6$ orientacji ($L_z$ od $-3\\hbar$ do $+3\\hbar$).",
        "isCorrect": false
      }
    ],
    "explanation": "Dla $l = 2$ mamy $L = \\hbar\\sqrt{2(2+1)} = \\sqrt{6}\\,\\hbar$, a magnetyczna liczba kwantowa $m_l$ przyjmuje $2l + 1 = 5$ wartości: $-2, -1, 0, +1, +2$, dając $5$ możliwych rzutów $L_z = m_l\\hbar$."
  },
  {
    "id": 159,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń poprawnie porównują model Bohra i rozwiązanie równania Schrödingera dla atomu wodoru w stanie podstawowym ($n = 1$)?",
    "options": [
      {
        "text": "Oba modele dają identyczną wartość energii stanu podstawowego $E_1 = -13{,}6\\text{ eV}$.",
        "isCorrect": true
      },
      {
        "text": "Model Bohra daje dla $n=1$ moment pędu $L = \\hbar$, a równanie Schrödingera $L = 0$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Oba opisy zakładają, że elektron krąży zawsze po dokładnie określonej orbicie kołowej w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Równanie Schrödingera daje dwukrotnie większą energię jonizacji wodoru niż Bohr w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Choć oba modele dają ten sam wzór na poziomy energetyczne $E_n = -13{,}6\\text{ eV}/n^2$, różnią się zasadniczo w opisie momentu pędu i ruchu elektronu: w modelu Bohra stan $n=1$ ma $L = \\hbar$ i kołową orbitę, natomiast w mechanice kwantowej stan $1s$ ma $l = 0 \\Rightarrow L = 0$ i sferyczną chmurę prawdopodobieństwa."
  },
  {
    "id": 160,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które przyporządkowania symbolu podpowłoki, liczby $l$ oraz maksymalnej pojemności $2(2l + 1)$ są poprawne?",
    "options": [
      {
        "text": "Podpowłoka $s$: $l = 0$, mieści maksymalnie $2$ elektrony w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Podpowłoka $p$: $l = 1$, mieści maksymalnie $6$ elektronów.",
        "isCorrect": true
      },
      {
        "text": "Podpowłoka $f$: $l = 3$, mieści maksymalnie $14$ elektronów.",
        "isCorrect": true
      },
      {
        "text": "Podpowłoka $d$: $l = 2$, mieści maksymalnie $8$ elektronów w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ze wzoru na pojemność podpowłoki $2(2l+1)$ mamy: $s$ ($l=0$) $\\to 2$, $p$ ($l=1$) $\\to 6$, $d$ ($l=2$) $\\to 2\\cdot 5 = 10$ (nie $8$!), $f$ ($l=3$) $\\to 2\\cdot 7 = 14$ elektronów."
  },
  {
    "id": 161,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Ile łącznie elektronów może pomieścić atom mający całkowicie zapełnione wyłącznie dwie pierwsze powłoki ($K$ oraz $L$, czyli $n = 1$ i $n = 2$)?",
    "options": [
      {
        "text": "Łącznie $10$ elektronów ($2$ na powłoce $K$ oraz $8$ na powłoce $L$ — konfiguracja neonu).",
        "isCorrect": true
      },
      {
        "text": "Łącznie $8$ elektronów ($2$ na powłoce $K$ oraz $6$ na powłoce $L$ — konfiguracja tlenu).",
        "isCorrect": false
      },
      {
        "text": "Łącznie $18$ elektronów ($2$ na powłoce $K$ oraz $16$ na powłoce $L$ — konfiguracja argonu).",
        "isCorrect": false
      },
      {
        "text": "Łącznie $6$ elektronów ($2$ na powłoce $K$ oraz $4$ na powłoce $L$ — konfiguracja węgla).",
        "isCorrect": false
      }
    ],
    "explanation": "Pojemność powłoki wynosi $2n^2$: powłoka $K$ ($n=1$) mieści $2\\cdot 1^2 = 2$ elektrony ($1s^2$), a powłoka $L$ ($n=2$) mieści $2\\cdot 2^2 = 8$ elektronów ($2s^2 2p^6$). Razem $2 + 8 = 10$ elektronów — to właśnie konfiguracja gazu szlachetnego neonu ($_{10}\\text{Ne}$)."
  },
  {
    "id": 162,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Ile wynosi wartość całkowita (długość) wektora spinu elektronu $S = \\hbar\\sqrt{s(s+1)}$ dla $s = 1/2$ oraz jak ma się ona do maksymalnego rzutu $S_z$?",
    "options": [
      {
        "text": "$S = \\frac{\\sqrt{3}}{2}\\hbar$ i jest większa od maksymalnego rzutu $|S_z| = \\frac{1}{2}\\hbar$.",
        "isCorrect": true
      },
      {
        "text": "$S = \\frac{1}{2}\\hbar$ i jest dokładnie równa maksymalnemu rzutowi $|S_z| = \\frac{1}{2}\\hbar$.",
        "isCorrect": false
      },
      {
        "text": "$S = \\sqrt{2}\\,\\hbar$ i jest większa od maksymalnego rzutu $|S_z| = \\frac{\\sqrt{2}}{2}\\hbar$.",
        "isCorrect": false
      },
      {
        "text": "$S = 1\\,\\hbar$ i jest dokładnie równa orbitalnemu momentowi pędu elektronu w stanie podstawowym $1s$.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla elektronu $s = 1/2$, więc $S = \\hbar\\sqrt{\\frac{1}{2}\\cdot\\frac{3}{2}} = \\frac{\\sqrt{3}}{2}\\hbar \\approx 0{,}866\\,\\hbar$, podczas gdy rzut na oś $z$ wynosi $S_z = \\pm\\frac{1}{2}\\hbar = \\pm 0{,}5\\,\\hbar$. Ponieważ $|S_z| < S$, wektor spinu (podobnie jak $\\vec{L}$) nigdy nie jest równoległy do pola $\\vec{B}$."
  },
  {
    "id": 163,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które zależności poprawnie opisują efekt Zeemana w zewnętrznym jednorodnym polu magnetycznym $B$?",
    "options": [
      {
        "text": "Odstęp energetyczny między sąsiednimi podpoziomami ($\\Delta m_l = 1$) rośnie liniowo z $B$ ($\\mu_B B$).",
        "isCorrect": true
      },
      {
        "text": "Poziom $3d$ ($l = 2$) rozszczepia się w polu magnetycznym na dokładnie $5$ podpoziomów w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Poziom $2s$ ($l = 0$) rozszczepia się w polu magnetycznym na $2$ podpoziomy orbitalne $m_l$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Odstęp energetyczny między rozszczepionymi podpoziomami rośnie jak kwadrat pola $B^2$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Energia potencjalna momentu orbitalnego w polu $B$ wynosi $V_B = \\mu_B m_l B$, czyli przesunięcie jest liniowe względem $B$, a liczba podpoziomów wynosi $2l+1$ (dla $3d$: $5$, natomiast dla $2s$ mamy $l=0$, więc tylko $1$ wartość $m_l=0$ — brak orbitalnego rozszczepienia)."
  },
  {
    "id": 164,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Dlaczego w normalnym efekcie Zeemana przejście między poziomami $3d$ ($5$ podpoziomów) a $2p$ ($3$ podpoziomy) daje nadal dokładnie TRZY linie widmowe, a nie piętnaście?",
    "options": [
      {
        "text": "Reguła wyboru dopuszcza tylko $\\Delta m_l = -1, 0, +1$, a przesunięcie zależy wyłącznie od $\\Delta m_l$.",
        "isCorrect": true
      },
      {
        "text": "W polu magnetycznym poziom $3d$ w ogóle nie ulega rozszczepieniu, rozszczepia się tylko $2p$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Zakaz Pauliego blokuje dwanaście z piętnastu możliwych przejść między powłokami $3d$ i $2p$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Wszystkie fotony o $\\Delta m_l \\neq 0$ są pochłaniane przez jądro w procesie fotodezintegracji w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ w normalnym efekcie Zeemana przesunięcie każdego poziomu wynosi $m_l \\mu_B B$, zmiana energii przy przejściu wynosi $\\Delta E = \\Delta E_0 + (m_{l,i} - m_{l,f})\\mu_B B = \\Delta E_0 + \\Delta m_l \\mu_B B$. Reguła wyboru $\\Delta m_l \\in \\{-1, 0, +1\\}$ ogranicza liczbę różnych częstotliwości do dokładnie trzech!"
  },
  {
    "id": 165,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które zależności poprawnie opisują rzuty orbitalnego ($\\mu_{Lz}$) i spinowego ($\\mu_{sz}$) momentu magnetycznego elektronu na oś $z$?",
    "options": [
      {
        "text": "Rzut orbitalnego momentu magnetycznego wynosi $\\mu_{Lz} = -m_l \\mu_B$ (czynnik $g_L = 1$).",
        "isCorrect": true
      },
      {
        "text": "Rzut spinowego momentu magnetycznego wynosi $\\mu_{sz} = -g_s m_s \\mu_B \\approx \\mp 1\\,\\mu_B$.",
        "isCorrect": true
      },
      {
        "text": "W obu przypadkach moment magnetyczny elektronu ma zwrot przeciwny do wektora momentu pędu.",
        "isCorrect": true
      },
      {
        "text": "Rzut spinowego momentu magnetycznego elektronu wynosi dokładnie $\\pm 2\\,\\mu_B$, bo $g_s \\approx 2$.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla spinu elektronu $g_s \\approx 2$ oraz $m_s = \\pm 1/2$, więc iloczyn $g_s m_s \\approx 2 \\cdot (\\pm 1/2) = \\pm 1$ — stąd rzut spinowego momentu magnetycznego ma wartość niemal dokładnie $\\mp 1\\,\\mu_B$ (a nie $\\pm 2\\,\\mu_B$!), z przeciwnym znakiem względem $m_s$."
  },
  {
    "id": 166,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Jaki obraz na ekranie za magnesem zaobserwowaliby Stern i Gerlach w swoim doświadczeniu, gdyby kierunek momentu magnetycznego atomów NIE był skwantowany przestrzennie (przewidywanie klasyczne)?",
    "options": [
      {
        "text": "Jedną ciągłą, rozmytą pionową smugę zamiast dwóch wyraźnie rozdzielonych wiązek.",
        "isCorrect": true
      },
      {
        "text": "Dokładnie trzy ostre plamki odpowiadające klasycznym osiom $x, y$ oraz $z$.",
        "isCorrect": false
      },
      {
        "text": "Jeden punkt dokładnie na środku ekranu bez żadnego odchylenia wiązki atomów.",
        "isCorrect": false
      },
      {
        "text": "Koncentryczne pierścienie dyfrakcyjne identyczne z prawem Bragga dla kryształów.",
        "isCorrect": false
      }
    ],
    "explanation": "W fizyce klasycznej wektory momentów magnetycznych atomów wychodzących z pieca mogą mieć dowolny kąt względem osi pola (ciągły zakres rzutów $\\mu_z$ od $-\\mu$ do $+\\mu$), co dałoby jedną ciągłą, rozmytą plamę. Zaobserwowanie dwóch ostrych wiązek dowiodło kwantowania przestrzennego i istnienia spinu $1/2$."
  },
  {
    "id": 167,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Od jakich dwóch wielkości zależy bezpośrednio siła $F_z$ odchylająca elektrycznie obojętny atom o momencie magnetycznym $\\vec{\\mu}$ w doświadczeniu Sterna-Gerlacha?",
    "options": [
      {
        "text": "Od rzutu momentu magnetycznego $\\mu_z$ oraz gradientu pola magnetycznego $\\partial B / \\partial z$.",
        "isCorrect": true
      },
      {
        "text": "Od ładunku elektrycznego jądra $+Ze$ oraz samej wartości jednorodnej indukcji magnetycznej $B$.",
        "isCorrect": false
      },
      {
        "text": "Od prędkości początkowej atomów $v$ oraz natężenia zewnętrznego jednorodnego pola elektrycznego $E$.",
        "isCorrect": false
      },
      {
        "text": "Od całkowitej masy atomu $M$ oraz odległości między powłokami walencyjnymi w badanym atomie srebra.",
        "isCorrect": false
      }
    ],
    "explanation": "Na dipol magnetyczny w polu $B(z)$ działa siła $F_z = -\\frac{\\partial U}{\\partial z} = \\mu_z \\frac{\\partial B}{\\partial z}$. Siła ta jest proporcjonalna do składowej $\\mu_z$ oraz do niejednorodności (gradientu) pola $\\frac{\\partial B}{\\partial z}$ — w polu jednorodnym ($\\partial B / \\partial z = 0$) siła ta znika."
  },
  {
    "id": 168,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które powody zdecydowały o użyciu elektrycznie obojętnych atomów SREBRA ($\\text{Ag}$) w doświadczeniu Sterna-Gerlacha zamiast wiązki swobodnych elektronów?",
    "options": [
      {
        "text": "Atomy Ag są obojętne elektrycznie, więc nie odchyla ich silna siła Lorentza $q\\vec{v} \\times \\vec{B}$.",
        "isCorrect": true
      },
      {
        "text": "Atom Ag ma zamknięte powłoki wewnętrzne i jeden niesparowany elektron walencyjny $5s$ o $l = 0$.",
        "isCorrect": true
      },
      {
        "text": "Swobodne elektrony w próżni nie posiadają własnego spinu ani spinowego momentu magnetycznego w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Atomy srebra mają spin całkowity $s = 1$, co znacznie ułatwia ich rozszczepienie na dwie wiązki w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na wiązkę swobodnych elektronów w polu magnetycznym działałaby ogromna siła Lorentza ($-e\\vec{v}\\times\\vec{B}$) całkowicie maskująca subtelny efekt gradientowy na spinie. Obojętny atom srebra unika siły Lorentza, a jego 46 elektronów w zamkniętych powłokach znosi się, zostawiając pojedynczy elektron $5s$ ($l = 0$, czysty spin $s = 1/2$)."
  },
  {
    "id": 169,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń poprawnie opisują konfigurację elektronową atomu żelaza podaną na wykładzie: $_{26}\\text{Fe}: 1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6$ (EFW3 s. 15)?",
    "options": [
      {
        "text": "Podpowłoka $4s$ zapełnia się przed $3d$, ponieważ elektrony $4s$ są słabiej ekranowane.",
        "isCorrect": true
      },
      {
        "text": "Niesparowane elektrony niepełnej podpowłoki $3d^6$ dają właściwości magnetyczne żelaza.",
        "isCorrect": true
      },
      {
        "text": "Suma wykładników (liczb elektronów na podpowłokach) równa się dokładnie $Z = 26$.",
        "isCorrect": true
      },
      {
        "text": "Podpowłoka $3d^6$ jest całkowicie zapełniona, bo dla $l = 2$ mieści się $6$ elektronów.",
        "isCorrect": false
      }
    ],
    "explanation": "Podpowłoka $d$ ($l = 2$) mieści maksymalnie $2(2l+1) = 10$ elektronów, więc $3d^6$ jest niepełna i zawiera niesparowane momenty magnetyczne (źródło ferromagnetyzmu Fe). Podpowłoka $4s$ ma niższą energię niż $3d$ i zapełnia się wcześniej; $2+2+6+2+6+2+6 = 26$."
  },
  {
    "id": 170,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Dlaczego w atomach wieloelektronowych podpowłoka $4s$ ($n = 4, l = 0$) zapełnia się przed podpowłoką $3d$ ($n = 3, l = 2$)?",
    "options": [
      {
        "text": "Elektrony $s$ ($l = 0$) wnikają bliżej jądra i są słabiej ekranowane niż elektrony $d$ ($l = 2$).",
        "isCorrect": true
      },
      {
        "text": "Elektrony $d$ ($l = 2$) mają większą masę spoczynkową niż elektrony na podpowłoce $s$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Zakaz Pauliego zabrania obsadzania podpowłoki $3d$ w pierwiastkach o liczbie $Z < 30$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Elektrony $4s$ mają mniejszą główną liczbę kwantową $n$ niż elektrony z podpowłoki $3d$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Elektrony o wysokim $l$ (jak $3d, l=2$) spędzają średnio więcej czasu daleko od jądra i są silnie ekranowane przez powłoki wewnętrzne, więc czują mniejszy efektywny ładunek jądra i leżą wyżej energetycznie niż głęboko wnikające elektrony $4s$ ($l=0$, EFW3 s. 15)."
  },
  {
    "id": 171,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń poprawnie opisują składowe przestrzennej funkcji falowej atomu wodoru $\\Psi_{nlm_l}(r,\\theta,\\varphi) = R_{nl}(r) Y_{lm_l}(\\theta,\\varphi)$ (EFW3 s. 3 i 6)?",
    "options": [
      {
        "text": "Część radialna $R_{nl}(r)$ zależy od liczb kwantowych $n$ oraz $l$ (wielomiany Laguerre'a) w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Harmoniki sferyczne $Y_{lm_l}(\\theta,\\varphi)$ zależą od $l$ oraz $m_l$ i określają kształt orbitalu.",
        "isCorrect": true
      },
      {
        "text": "Część kątowa $Y_{lm_l}(\\theta,\\varphi)$ zależy wyłącznie od głównej liczby kwantowej $n$ w atomie w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dla każdego stanu ($s, p, d, f$) funkcja $Y_{lm_l}$ jest stałą niezależną od kątów niezależnie od warunków.",
        "isCorrect": false
      }
    ],
    "explanation": "Po separacji zmiennych sferycznych część radialna $R_{nl}(r)$ zależy od $n$ i $l$, natomiast część kątowa — harmoniki sferyczne $Y_{lm_l}(\\theta,\\varphi)$ — zależy od $l$ i $m_l$ (jest stała i sferycznie symetryczna wyłącznie dla stanów $s$, gdzie $l = 0$)."
  },
  {
    "id": 172,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które z poniższych przejść elektronowych w atomie wodoru jest DOZWOLONE przez kwantową regułę wyboru $\\Delta l = \\pm 1$?",
    "options": [
      {
        "text": "Przejście $3p \\to 2s$ (zmiana orbitalnej liczby kwantowej $\\Delta l = -1$).",
        "isCorrect": true
      },
      {
        "text": "Przejście $2s \\to 1s$ (zmiana orbitalnej liczby kwantowej $\\Delta l = 0$).",
        "isCorrect": false
      },
      {
        "text": "Przejście $3d \\to 1s$ (zmiana orbitalnej liczby kwantowej $\\Delta l = -2$).",
        "isCorrect": false
      },
      {
        "text": "Przejście $3p \\to 2p$ (zmiana orbitalnej liczby kwantowej $\\Delta l = 0$).",
        "isCorrect": false
      }
    ],
    "explanation": "Przypisując $s \\to l=0, p \\to l=1, d \\to l=2$, wyłącznie przejście $3p \\to 2s$ spełnia warunek $|\\Delta l| = 1$ ($l: 1 \\to 0$). Przejścia $2s \\to 1s$ ($\\Delta l=0$), $3d \\to 1s$ ($\\Delta l=-2$) i $3p \\to 2p$ ($\\Delta l=0$) są dipolowo zabronione (stąd m.in. długi czas życia metastabilnego stanu $2s$)."
  },
  {
    "id": 173,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń poprawnie opisują skrajne wartości pierwszej energii jonizacji w układzie okresowym pierwiastków?",
    "options": [
      {
        "text": "W okresie minimum energii jonizacji ma metal alkaliczny, a maksimum gaz szlachetny.",
        "isCorrect": true
      },
      {
        "text": "W grupie metali alkalicznych cez ($\\text{Cs}$) ma niższą energię jonizacji niż lit ($\\text{Li}$).",
        "isCorrect": true
      },
      {
        "text": "W grupie gazów szlachetnych radon ($\\text{Rn}$) ma wyższą energię jonizacji niż hel ($\\text{He}$).",
        "isCorrect": false
      },
      {
        "text": "Energia jonizacji metali alkalicznych jest zawsze wyższa niż energia jonizacji halogenów.",
        "isCorrect": false
      }
    ],
    "explanation": "Energia jonizacji rośnie w prawo w okresie (min: metale alkaliczne, max: gazy szlachetne) i maleje w dół grupy (powłoki są dalej od jądra i silniej ekranowane). Zatem $\\text{Cs}$ ma niższą energię jonizacji niż $\\text{Li}$, a $\\text{He}$ (góra gr. 18) ma wyższą niż $\\text{Rn}$ (dół gr. 18)."
  },
  {
    "id": 174,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Spośród czterech pierwiastków tego samego okresu ($n = 2$): litu ($\\text{Li}$), węgla ($\\text{C}$), tlenu ($\\text{O}$) oraz neonu ($\\text{Ne}$), który ma NAJMNIEJSZY promień atomowy i NAJWYŻSZĄ energię jonizacji?",
    "options": [
      {
        "text": "Neon ($\\text{Ne}$, $Z = 10$) — ma największy ładunek jądra w tym okresie i pełną powłokę.",
        "isCorrect": true
      },
      {
        "text": "Lit ($\\text{Li}$, $Z = 3$) — ma najmniejszą liczbę elektronów, więc jest najmniejszy w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Węgiel ($\\text{C}$, $Z = 6$) — leży dokładnie w połowie drugiego okresu układu w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Tlen ($\\text{O}$, $Z = 8$) — ma największą liczbę niesparowanych elektronów $p$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W obrębie okresu ze wzrostem liczby atomowej $Z$ (od Li do Ne) rośnie przyciąganie kulombowskie jądra przy tej samej powłoce walencyjnej ($n=2$). Dlatego neon ($Z=10$) ma w tym zestawie najmniejszy promień atomowy i najwyższą energię jonizacji."
  },
  {
    "id": 175,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Spośród czterech metali alkalicznych tej samej grupy 1: litu ($\\text{Li}$), sodu ($\\text{Na}$), potasu ($\\text{K}$) i cezu ($\\text{Cs}$), który ma NAJWIĘKSZY promień atomowy i NAJNIŻSZĄ energię jonizacji?",
    "options": [
      {
        "text": "Cez ($\\text{Cs}$, $Z = 55$) — ma najwięcej powłok elektronowych i najsilniejsze ekranowanie.",
        "isCorrect": true
      },
      {
        "text": "Lit ($\\text{Li}$, $Z = 3$) — ma najmniejszy ładunek jądra, więc najsłabiej trzyma elektron.",
        "isCorrect": false
      },
      {
        "text": "Sód ($\\text{Na}$, $Z = 11$) — ma elektron walencyjny dokładnie na środkowej trzeciej powłoce.",
        "isCorrect": false
      },
      {
        "text": "Wszystkie cztery mają identyczny promień i identyczną energię jonizacji w tej grupie.",
        "isCorrect": false
      }
    ],
    "explanation": "Schodząc w dół grupy 1 ($\\text{Li} \\to \\text{Na} \\to \\text{K} \\to \\text{Cs}$), elektron walencyjny $ns^1$ trafia na coraz dalszą powłokę ($2s \\to 6s$) silniej ekranowaną przez rdzeń. Dlatego cez ma największy promień atomowy i najniższą energię jonizacji."
  },
  {
    "id": 176,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które przyporządkowania zewnętrznej konfiguracji walencyjnej do grupy układu okresowego (EFW3 s. 16–17) są poprawne?",
    "options": [
      {
        "text": "Konfiguracja $ns^1$ (jeden elektron walencyjny $s$) — metale alkaliczne (grupa 1) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Konfiguracja $ns^2$ (dwa elektrony walencyjne $s$) — metale ziem alkalicznych (grupa 2).",
        "isCorrect": true
      },
      {
        "text": "Konfiguracja $ns^2 np^6$ (zapełnione podpowłoki) — gazy szlachetne (grupa 18, od Ne).",
        "isCorrect": true
      },
      {
        "text": "Konfiguracja $ns^2 np^5$ (brak 1 elektronu do oktetu) — metale przejściowe bloku $d$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Konfiguracja $ns^2 np^5$ odpowiada HALOGENOM (fluorowcom, grupa 17), a nie metalom przejściowym (w których zapełniają się podpowłoki $3d, 4d, 5d$). Pozostałe trzy przyporządkowania są całkowicie poprawne."
  },
  {
    "id": 177,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń poprawnie opisują stopień degeneracji poziomów energetycznych atomu wodoru?",
    "options": [
      {
        "text": "Bez pola magnetycznego poziom $n$ ma stopień degeneracji $2n^2$ (np. dla $n = 2$ to $8$ stanów).",
        "isCorrect": true
      },
      {
        "text": "Umieszczenie atomu w zewnętrznym polu magnetycznym $B$ znosi degenerację względem $m_l$.",
        "isCorrect": true
      },
      {
        "text": "Bez uwzględnienia spinu stopień degeneracji poziomu $n$ wynosiłby $2n$ zamiast $n^2$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Poziom podstawowy $n = 1$ ma stopień degeneracji $4$ (po dwa stany na $1s$ oraz $1p$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bez spinu liczba stanów orbitalnych dla danego $n$ wynosi $\\sum_{l=0}^{n-1}(2l+1) = n^2$, a ze spinem $2n^2$ (dla $n=1$: $2$ stany w $1s$, bo $1p$ nie istnieje; dla $n=2$: $8$ stanów). Pole magnetyczne $B$ znosi degenerację względem $m_l$ (efekt Zeemana)."
  },
  {
    "id": 178,
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń poprawnie opisują obsadzenie pojedynczego orbitalu atomowego (ustalone liczby $n, l, m_l$) zgodnie z zakazem Pauliego?",
    "options": [
      {
        "text": "Jeden orbital o ustalonych $(n, l, m_l)$ może pomieścić maksymalnie $2$ elektrony.",
        "isCorrect": true
      },
      {
        "text": "Dwa elektrony na tym samym orbitalu muszą mieć przeciwne spiny ($m_s = +1/2$ i $-1/2$).",
        "isCorrect": true
      },
      {
        "text": "Na jednym orbitalu mogą przebywać nawet $4$ elektrony, jeśli różnią się energią kinetyczną.",
        "isCorrect": false
      },
      {
        "text": "Dwa elektrony na tym samym orbitalu muszą mieć zawsze identyczne liczby spinowe $m_s$.",
        "isCorrect": false
      }
    ],
    "explanation": "Skoro $n, l, m_l$ są już ustalone, jedyną liczbą kwantową mogącą odróżniać elektrony jest $m_s$, która przyjmuje tylko $2$ wartości ($+1/2$ i $-1/2$). Dlatego w jednym orbitalu mieszczą się co najwyżej $2$ elektrony i muszą mieć przeciwne spiny."
  },
  {
    "id": 179,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Co dokładnie oznacza akronim LASER i kto zbudował w 1954 roku jego mikrofalowego poprzednika (MASER)?",
    "options": [
      {
        "text": "Light Amplification through Stimulated Emission of Radiation; MASER zbudował Charles Townes.",
        "isCorrect": true
      },
      {
        "text": "Light Absorption through Spontaneous Emission of Radiation; MASER zbudował Albert Einstein w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Linear Acceleration of Stimulated Electrons by Radiation; MASER zbudował Max Planck w każdym atomie.",
        "isCorrect": false
      },
      {
        "text": "Light Amplification by Superconducting Electronic Resonance; MASER zbudował Niels Bohr w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "LASER to skrót od Light Amplification through Stimulated Emission of Radiation (wzmocnienie światła poprzez wymuszoną emisję promieniowania). Jego poprzednikiem działającym w zakresie mikrofal był MASER skonstruowany przez Charlesa Townesa w 1954 roku (EFW4 s. 4)."
  },
  {
    "id": 180,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które z poniższych procesów należą do trzech elementarnych oddziaływań światła z atomami opisanych przez Einsteina?",
    "options": [
      {
        "text": "Absorpcja wymuszona o częstości proporcjonalnej do $B_{12} N_1 u(\\nu)$.",
        "isCorrect": true
      },
      {
        "text": "Emisja spontaniczna o częstości $A N_2$ (niezależnej od gęstości $u$).",
        "isCorrect": true
      },
      {
        "text": "Emisja wymuszona (stymulowana) o częstości równej $B_{21} N_2 u(\\nu)$.",
        "isCorrect": true
      },
      {
        "text": "Absorpcja spontaniczna zachodząca samorzutnie bez udziału fotonów w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W obecności promieniowania zachodzą trzy procesy: absorpcja wymuszona ($B_{12}N_1 u$), emisja spontaniczna ($AN_2$) oraz emisja wymuszona ($B_{21}N_2 u$). Nie istnieje absorpcja spontaniczna bez padającego fotonu."
  },
  {
    "id": 181,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które cechy charakteryzują foton wyemitowany w procesie EMISJI WYMUSZONEJ w porównaniu z fotonem wymuszającym?",
    "options": [
      {
        "text": "Ma identyczną częstotliwość ($h\\nu = E_2 - E_1$) oraz zgodną fazę (fotony są spójne).",
        "isCorrect": true
      },
      {
        "text": "Ma dokładnie ten sam kierunek propagacji oraz taką samą polaryzację fali w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Ma losową fazę i przypadkowy kierunek ruchu jak w emisji spontanicznej w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Ma zawsze dwukrotnie mniejszą długość fali niż foton inicjujący przejście w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Emisja wymuszona (stymulowana) tworzy foton będący idealną kopią fotonu wymuszającego: o identycznej częstotliwości (długości fali), fazie, kierunku ruchu i polaryzacji — to zapewnia spójność i wzmocnienie wiązki laserowej."
  },
  {
    "id": 182,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Dlaczego światło pochodzące z EMISJI SPONTANICZNEJ (np. w zwykłej żarówce lub lampie gazowej) jest niespójne?",
    "options": [
      {
        "text": "Wzbudzone atomy emitują fotony w losowych chwilach, z przypadkowymi fazami i kierunkami.",
        "isCorrect": true
      },
      {
        "text": "W emisji spontanicznej elektrony nie przeskakują między dyskretnymi poziomami energii.",
        "isCorrect": false
      },
      {
        "text": "Każdy foton z emisji spontanicznej ma zupełnie inną prędkość rozchodzenia się w próżni.",
        "isCorrect": false
      },
      {
        "text": "Emisja spontaniczna zachodzi wyłącznie w obecności silnego zewnętrznego pola magnetycznego.",
        "isCorrect": false
      }
    ],
    "explanation": "W emisji spontanicznej każdy wzbudzony atom samorzutnie i niezależnie od innych wraca na niższy poziom (po typowym czasie ok. $10^{-8}\\text{ s}$), emitując foton o przypadkowej fazie, kierunku i polaryzacji. Dlatego światło z emisji spontanicznej nie jest koherentne."
  },
  {
    "id": 183,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które z poniższych wniosków wynikają z analizy Einsteina równowagi termodynamicznej między absorpcją, emisją spontaniczną i emisją wymuszoną?",
    "options": [
      {
        "text": "Prawdopodobieństwa emisji wymuszonej i absorpcji wymuszonej są identyczne ($B_{12} = B_{21}$).",
        "isCorrect": true
      },
      {
        "text": "Jeśli możliwa jest emisja spontaniczna ($A \\neq 0$), musi też występować emisja wymuszona w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W równowadze termodynamicznej (dla $h\\nu \\gg k_B T$) emisja spontaniczna przeważa nad wymuszoną.",
        "isCorrect": true
      },
      {
        "text": "W równowadze termodynamicznej na poziomie wyższym jest zawsze więcej atomów niż na niższym w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Z prawa rozkładu Boltzmanna $N_2 / N_1 = e^{-(E_2 - E_1)/(k_B T)} < 1$, więc w równowadze termodynamicznej na poziomie niższym ZAWSZE jest więcej atomów niż na wyższym (stąd konieczność sztucznego pompowania dla inwersji obsadzeń!). Pierwsze trzy stwierdzenia to dokładnie trzy wnioski ze slajdu 3 wykładu EFW4."
  },
  {
    "id": 184,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które z poniższych właściwości należą do pięciu podstawowych cech światła laserowego?",
    "options": [
      {
        "text": "Wysoka spójność (koherencja) czasowa i przestrzenna oraz monochromatyczność.",
        "isCorrect": true
      },
      {
        "text": "Równoległy bieg promieni (mała rozbieżność) oraz liniowa polaryzacja wiązki.",
        "isCorrect": true
      },
      {
        "text": "Brak możliwości zogniskowania wiązki w plamce mniejszej niż jeden centymetr.",
        "isCorrect": false
      },
      {
        "text": "Ciągłe, szerokie widmo termiczne zgodne z prawem ciała doskonale czarnego.",
        "isCorrect": false
      }
    ],
    "explanation": "Pięć cech światła laserowego to spójność, monochromatyczność, równoległość wiązki, polaryzacja liniowa oraz możliwość zogniskowania w bardzo małej plamce o średnicy rzędu długości fali $\\lambda$ (a nie $\\ge 1\\text{ cm}$!)."
  },
  {
    "id": 185,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które ze stwierdzeń poprawnie opisują spójność światła laserowego wobec światła z emisji spontanicznej?",
    "options": [
      {
        "text": "Spójność czasowa oznacza stałą różnicę faz fal w kolejnych chwilach czasu.",
        "isCorrect": true
      },
      {
        "text": "Spójność przestrzenna oznacza stałą różnicę faz w przekroju poprzecznym wiązki.",
        "isCorrect": true
      },
      {
        "text": "Fotony z emisji spontanicznej mają przypadkowe fazy i nie są ze sobą spójne.",
        "isCorrect": true
      },
      {
        "text": "Spójność światła laserowego polega na tym, że wiązka składa się z wielu różnych barw.",
        "isCorrect": false
      }
    ],
    "explanation": "Spójność (koherencja) obejmuje zarówno spójność czasową, jak i przestrzenną (EFW4 s. 4) i wynika z emisji wymuszonej, podczas gdy emisja spontaniczna daje losowe fazy. Mieszanka wielu barw (szerokie widmo) niszczy spójność czasową."
  },
  {
    "id": 186,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które elementy są niezbędne do zbudowania i działania klasycznego lasera?",
    "options": [
      {
        "text": "Ośrodek czynny (gaz, ciecz lub ciało stałe) z odpowiednimi poziomami energii w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Układ pompujący dostarczający energię potrzebną do inwersji obsadzeń według tego modelu.",
        "isCorrect": true
      },
      {
        "text": "Rezonator optyczny z lustrem całkowicie odbijającym i lustrem półprzepuszczalnym.",
        "isCorrect": true
      },
      {
        "text": "Moderator spowalniający prędkie neutrony oraz pręty kontrolne z kadmu lub boru w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Każdy laser składa się z trzech kluczowych części: ośrodka czynnego, układu pompującego i rezonatora optycznego (dwóch luster). Moderator i pręty kontrolne to elementy reaktora jądrowego."
  },
  {
    "id": 187,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które ze stwierdzeń na temat inwersji obsadzeń w laserze są prawdziwe?",
    "options": [
      {
        "text": "Oznacza przewagę liczby atomów na wyższym poziomie nad niższym ($N_2 > N_1$).",
        "isCorrect": true
      },
      {
        "text": "Nie występuje samorzutnie w równowadze termicznej (wymaga pompowania).",
        "isCorrect": true
      },
      {
        "text": "W układzie dwupoziomowym można ją uzyskać bez problemu silną lampą błyskową.",
        "isCorrect": false
      },
      {
        "text": "Oznacza przewagę liczby atomów w stanie podstawowym ($N_1 > N_2$) jak u Boltzmanna.",
        "isCorrect": false
      }
    ],
    "explanation": "Inwersja obsadzeń to stan nierównowagowy $N_2 > N_1$ (w równowadze Boltzmanna zawsze $N_1 > N_2$), wymagający pompowania i co najmniej 3 poziomów energetycznych (w układzie 2-poziomowym $B_{12} = B_{21}$ uniemożliwia uzyskanie $N_2 > N_1$)."
  },
  {
    "id": 188,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Dlaczego do uzyskania akcji laserowej i inwersji obsadzeń potrzebne są MINIMUM TRZY poziomy energetyczne (a dwa poziomy nie wystarczą)? (pytanie z kolokwium)",
    "options": [
      {
        "text": "W układzie 2-poziomowym $B_{12}=B_{21}$, więc pompowanie co najwyżej wyrówna obsadzenia ($N_1=N_2$).",
        "isCorrect": true
      },
      {
        "text": "W układzie 2-poziomowym elektrony nie mogą absorbować fotonów ze względu na zakaz Pauliego w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W układzie 2-poziomowym emisja spontaniczna ma zerowe prawdopodobieństwo dla dowolnej energii w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W układzie 2-poziomowym fotony nie odbijają się od półprzepuszczalnego lustra rezonatora w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "To bezpośrednie pytanie z kolokwium (kolos2.pdf)! Gdyby pompowanie i emisja zachodziły na tym samym przejściu $E_1 \\leftrightarrow E_2$, to z równości współczynników Einsteina $B_{12} = B_{21}$ wynika, że po osiągnięciu $N_2 = N_1$ tempo absorpcji zrówna się z tempem emisji wymuszonej — nigdy nie uzyska się $N_2 > N_1$. Trzeci poziom oddziela pompowanie ($E_1 \\to E_3$) od przejścia laserującego ($E_2 \\to E_1$)."
  },
  {
    "id": 189,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które stwierdzenia poprawnie opisują rolę poziomu METASTABILNEGO ($E_2$) w laserze 3-poziomowym?",
    "options": [
      {
        "text": "Ma stosunkowo długi czas życia ($\\sim 10^{-3}\\text{ s}$ wobec $\\sim 10^{-9}\\text{ s}$ dla $E_3$) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Umożliwia gromadzenie wzbudzonych elektronów i uzyskanie koniecznej inwersji obsadzeń $N_2 > N_1$.",
        "isCorrect": true
      },
      {
        "text": "Jego długi czas życia wynika z kwantowych reguł wyboru (np. przejście zakazane przez $\\Delta l = \\pm 1$).",
        "isCorrect": true
      },
      {
        "text": "Służy wyłącznie do natychmiastowej emisji spontanicznej niespójnych fotonów we wszystkie kierunki w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Poziom metastabilny $E_2$ żyje długo ($\\sim 10^{-3}\\text{ s}$, często przez zakaz przejścia spontanicznego regułą wyboru $\\Delta l = \\pm 1$), dzięki czemu gromadzi atomy i buduje inwersję obsadzeń."
  },
  {
    "id": 190,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Dlaczego poziom metastabilny $E_2$ w ośrodku czynnym lasera ma relatywnie długi czas życia (ok. $10^{-3}\\text{ s}$ zamiast $10^{-8}\\text{ s}$)?",
    "options": [
      {
        "text": "Spontaniczne przejście w dół bywa zabronione przez kwantową regułę wyboru ($\\Delta l = \\pm 1$).",
        "isCorrect": true
      },
      {
        "text": "Na poziomie metastabilnym elektrony tracą ładunek elektryczny i nie oddziałują z polem EM w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Układ pompujący stale obniża temperaturę ośrodka czynnego dokładnie do zera bezwzględnego.",
        "isCorrect": false
      },
      {
        "text": "Rezonator optyczny blokuje zasadę nieoznaczoności Heisenberga dla energii tego poziomu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie 5 wykładu EFW4 wskazano wprost: długi czas życia stanu metastabilnego ($\\sim 10^{-3}\\text{ s}$ wobec $\\sim 10^{-9}\\text{ s}$ dla zwykłego poziomu wzbudzonego) wynika np. z tego, że przejście dipolowe na niższy poziom jest zabronione przez regułę wyboru $\\Delta l = \\pm 1$, więc zachodzi spontanicznie z bardzo małym prawdopodobieństwem."
  },
  {
    "id": 191,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które ze stwierdzeń poprawnie opisują działanie rezonatora optycznego (układu luster) w laserze?",
    "options": [
      {
        "text": "Wielokrotne odbicia fotonów wzdłuż osi wywołują lawinową emisję wymuszoną w całej objętości.",
        "isCorrect": true
      },
      {
        "text": "Jedno lustro jest w pełni odbijające, a przez drugie wychodzi ok. $1\\%$–$5\\%$ światła.",
        "isCorrect": true
      },
      {
        "text": "Wyróżnienie osi między lustrami zapewnia znakomitą równoległość wiązki wyjściowej w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Oba lustra muszą być całkowicie nieprzezroczyste, by żaden foton nie opuścił wnęki w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Rezonator optyczny składa się ze zwierciadła całkowicie odbijającego oraz półprzepuszczalnego (przepuszczającego ok. $1\\%$–$5\\%$ fotonów jako wiązkę użytkową). Odbicia wzdłuż osi wzmacniają lawinowo falę i selekcjonują promienie równoległe."
  },
  {
    "id": 192,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Która sekwencja poprawnie opisuje kolejność kroków w działaniu typowego lasera 3-poziomowego?",
    "options": [
      {
        "text": "Pompowanie $E_1 \\to E_3$, szybki spadek $E_3 \\to E_2$, inwersja na $E_2$, emisja wymuszona $E_2 \\to E_1$.",
        "isCorrect": true
      },
      {
        "text": "Pompowanie $E_1 \\to E_2$, szybki spadek $E_2 \\to E_1$, inwersja na $E_3$, emisja spontaniczna $E_3 \\to E_2$.",
        "isCorrect": false
      },
      {
        "text": "Emisja wymuszona $E_1 \\to E_3$, pompowanie $E_3 \\to E_2$, inwersja na $E_1$, absorpcja $E_2 \\to E_1$.",
        "isCorrect": false
      },
      {
        "text": "Szybki spadek $E_1 \\to E_2$, pompowanie $E_2 \\to E_3$, inwersja na $E_1$, emisja wymuszona $E_3 \\to E_2$.",
        "isCorrect": false
      }
    ],
    "explanation": "W laserze 3-poziomowym układ pompujący podnosi elektrony ze stanu podstawowego $E_1$ na krótkożyciowy $E_3$, skąd szybko (zwykle bezpromieniście) opadają na długożyciowy, metastabilny poziom $E_2$. Po osiągnięciu inwersji ($N_2 > N_1$) zachodzi lawinowa emisja wymuszona na przejściu laserującym $E_2 \\to E_1$."
  },
  {
    "id": 193,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Jaką przewagę ma laser 4-poziomowy (taki jak omawiany na wykładzie laser He-Ne) nad laserem 3-poziomowym?",
    "options": [
      {
        "text": "Dolny poziom przejścia laserującego szybko się opróżnia, co ułatwia inwersję i eliminuje reabsorpcję.",
        "isCorrect": true
      },
      {
        "text": "Nie wymaga żadnego układu pompującego ani rezonatora optycznego ze zwierciadłami do emisji wiązki.",
        "isCorrect": false
      },
      {
        "text": "Emituje wyłącznie promieniowanie gamma o długości fali krótszej niż średnica jądra atomowego.",
        "isCorrect": false
      },
      {
        "text": "Pracuje wyłącznie w temperaturze nadprzewodnictwa poniżej $4{,}2\\text{ K}$ w obecności pola magnetycznego.",
        "isCorrect": false
      }
    ],
    "explanation": "W laserze 3-poziomowym dolnym poziomem przejścia laserującego jest stan podstawowy $E_1$, więc trzeba przepompować ponad połowę wszystkich atomów, by uzyskać $N_2 > N_1$. W laserze 4-poziomowym (jak He-Ne) dolny poziom przejścia laserującego leży nad stanem podstawowym i błyskawicznie się opróżnia — dzięki temu niemal nie ma na nim atomów, brak reabsorpcji i znacznie łatwiej utrzymać inwersję obsadzeń."
  },
  {
    "id": 194,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które ze stwierdzeń poprawnie charakteryzują omawiany na wykładzie laser gazowy He-Ne?",
    "options": [
      {
        "text": "Ośrodkiem czynnym jest mieszanina helu i neonu w proporcji około $10:1$.",
        "isCorrect": true
      },
      {
        "text": "Jest to laser 4-poziomowy, co ułatwia inwersję i eliminuje reabsorpcję w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Emituje czerwoną wiązkę o długości fali $\\lambda = 632{,}8\\text{ nm}$ (z przejść w Ne).",
        "isCorrect": true
      },
      {
        "text": "Pompowanie zachodzi wyłącznie przez promieniowanie gamma z reaktora według tego modelu.",
        "isCorrect": false
      }
    ],
    "explanation": "Laser He-Ne (EFW4 s. 6) to laser 4-poziomowy z mieszaniną He:Ne (10:1), pompowany wyładowaniem elektrycznym w gazie i emitujący czerwoną linię $632{,}8\\text{ nm}$ z przejść w atomach neonu."
  },
  {
    "id": 195,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Która długość fali i barwa odpowiadają głównej wiązce klasycznego lasera gazowego He-Ne?",
    "options": [
      {
        "text": "Długość fali $\\lambda \\approx 633\\text{ nm}$ ($632{,}8\\text{ nm}$), czyli światło czerwone.",
        "isCorrect": true
      },
      {
        "text": "Długość fali $\\lambda \\approx 405\\text{ nm}$, czyli światło fioletowe (Blu-ray) według tego modelu.",
        "isCorrect": false
      },
      {
        "text": "Długość fali $\\lambda \\approx 0{,}1\\text{ nm}$, czyli twarde promieniowanie rentgenowskie w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Długość fali $\\lambda \\approx 10\\text{ cm}$, czyli zakres mikrofalowy (MASER) w stanie podstawowym.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie 6 wykładu EFW4 pokazano widmo lasera He-Ne z bardzo wąską, ostrą linią o długości fali $\\lambda = 632{,}8\\text{ nm}$ (ok. $633\\text{ nm}$), leżącą w czerwonej części widma widzialnego."
  },
  {
    "id": 196,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które stwierdzenia dotyczące komunikacji światłowodowej oraz lasera światłowodowego są prawdziwe?",
    "options": [
      {
        "text": "Transmisja w światłowodzie opiera się na całkowitym odbiciu wewnętrznym ($n_1 > n_2$).",
        "isCorrect": true
      },
      {
        "text": "W laserze światłowodowym akcję laserową daje szkło domieszkowane Er lub Yb.",
        "isCorrect": true
      },
      {
        "text": "W laserze światłowodowym wnęką rezonansową musi być wyłącznie zewnętrzna tuba z Ne.",
        "isCorrect": false
      },
      {
        "text": "Współczynnik załamania rdzenia światłowodu musi być mniejszy od płaszcza ($n_1 < n_2$).",
        "isCorrect": false
      }
    ],
    "explanation": "Światłowód prowadzi światło przez całkowite odbicie wewnętrzne ($n_1 > n_2$, rdzeń ma większy współczynnik załamania niż płaszcz). W laserze światłowodowym sam światłowód (szkło z Er/Yb) pełni funkcję wnęki rezonansowej (EFW4 s. 8)."
  },
  {
    "id": 197,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które z poniższych zastosowań laserów były omawiane na wykładzie EFW4 i można podać na kolokwium?",
    "options": [
      {
        "text": "Chirurgia refrakcyjna oka (LASIK) oraz mikroskopia konfokalna (fluorescencyjna).",
        "isCorrect": true
      },
      {
        "text": "Nanolitografia laserowa (druk 3D z absorpcją dwufotonową) oraz cięcie metali.",
        "isCorrect": true
      },
      {
        "text": "Komunikacja światłowodowa, odczyt płyt CD/DVD/Blu-ray i dalmierze (Ziemia-Księżyc).",
        "isCorrect": true
      },
      {
        "text": "Bezpośrednie zasilanie turbin elektrowni jądrowych zamiast prętów paliwowych z uranu.",
        "isCorrect": false
      }
    ],
    "explanation": "Wszystkie trzy pierwsze opcje to konkretne zastosowania laserów ze slajdów 7–11 wykładu EFW4: ultraprecyzyjny druk 3D (nanolitografia), komunikacja światłowodowa, optyczne nośniki danych, chirurgia refrakcyjna LASIK, mikroskopia konfokalna, precyzyjny pomiar odległości Ziemia–Księżyc (z dokładnością 1 mm!), cięcie laserowe i broń laserowa."
  },
  {
    "id": 198,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Co wykorzystuje się w metodzie ultraprecyzyjnego druku 3D (nanolitografii laserowej) omawianej na wykładzie EFW4?",
    "options": [
      {
        "text": "Absorpcję dwufotonową w polimerowym fotorezyście w ognisku zogniskowanej wiązki lasera.",
        "isCorrect": true
      },
      {
        "text": "Rozpraszanie Comptona w ciekłym metalu dające rozdzielczość rzędu kilku centymetrów w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Emisję spontaniczną ze zwykłej diody LED oświetlającej równomiernie całą powierzchnię w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Zjawisko Zeemana zamrażające atomy polimeru w stałym polu magnetycznym nadprzewodnika.",
        "isCorrect": false
      }
    ],
    "explanation": "W nanolitografii laserowej silnie zogniskowana wiązka lasera wywołuje absorpcję dwufotonową wyłącznie w mikroskopijnej objętości (eliptycznym wokselu) polimerowego fotorezystu, co pozwala drukować trójwymiarowe mikrostruktury z rozdzielczością ok. $150\\text{ nm}$ poprzecznie i $450\\text{ nm}$ wzdłuż osi wiązki."
  },
  {
    "id": 199,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Na czym polega laserowy pomiar odległości Ziemia–Księżyc z dokładnością ok. $1\\text{ mm}$?",
    "options": [
      {
        "text": "Na pomiarze czasu przelotu impulsu lasera odbitego od reflektorów z misji Apollo na Księżycu.",
        "isCorrect": true
      },
      {
        "text": "Na pomiarze efektu Zeemana światła słonecznego odbitego od kraterów wulkanicznych Księżyca w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Na analizie dyfrakcji wiązki elektronów wysłanej z Ziemi na powierzchnię srebrnego lustra w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Na obliczeniu temperatury powierzchni Księżyca za pomocą prawa przesunięć Wiena dla CDC w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dzięki skrajnie małej rozbieżności (równoległości) i spójności wiązki laserowej wysyła się impulsy światła w stronę retroreflektorów pozostawionych na Księżycu podczas misji Apollo i mierzy czas przelotu tam i z powrotem. Pozwala to mierzyć dystans z precyzją ok. $1\\text{ mm}$ i wyznaczyć tempo oddalania się Księżyca ($3{,}8\\text{ cm/rok}$)."
  },
  {
    "id": 200,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Co koryguje laserowa chirurgia refrakcyjna oka metodą LASIK omawiana na wykładzie?",
    "options": [
      {
        "text": "Kształt rogówki oka w leczeniu krótkowzroczności, dalekowzroczności i astygmatyzmu.",
        "isCorrect": true
      },
      {
        "text": "Kształt nerwu wzrokowego w leczeniu ślepoty barw oraz zaćmy wrodzonej u noworodków.",
        "isCorrect": false
      },
      {
        "text": "Skład chemiczny płynu w gałce ocznej przez indukcję rozpadów beta w soczewce oka.",
        "isCorrect": false
      },
      {
        "text": "Współczynnik załamania powietrza przed okiem przy użyciu wiązki mikrofalowej masera.",
        "isCorrect": false
      }
    ],
    "explanation": "Jak przedstawiono na slajdzie 9 wykładu EFW4, metoda LASIK polega na precyzyjnej laserowej korekcji kształtu rogówki oka, stosowanej w leczeniu krótkowzroczności, dalekowzroczności oraz astygmatyzmu."
  },
  {
    "id": 201,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Do jak najmniejszego rozmiaru plamki można teoretycznie zogniskować idealną wiązkę światła laserowego?",
    "options": [
      {
        "text": "Do plamki o średnicy rzędu długości fali świetlnej $\\lambda$ (limit dyfrakcyjny).",
        "isCorrect": true
      },
      {
        "text": "Do punktu o średnicy dokładnie równej zeru niezależnie od długości fali.",
        "isCorrect": false
      },
      {
        "text": "Do plamki o średnicy równej promieniowi jądra ($\\sim 10^{-15}\\text{ m}$) dla światła.",
        "isCorrect": false
      },
      {
        "text": "Wyłącznie do średnicy nie mniejszej niż $1\\text{ cm}$ z powodu zakazu Pauliego.",
        "isCorrect": false
      }
    ],
    "explanation": "Jedną z 5 kluczowych cech światła laserowego jest możliwość zogniskowania całej energii wiązki w bardzo małej plamce o rozmiarze rzędu długości fali $\\lambda$ (dlatego krótsza długość fali, np. fioletowy laser w Blu-ray wobec podczerwonego w CD, pozwala upakować znacznie więcej danych na płycie!)."
  },
  {
    "id": 202,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Jakie jest fizyczne źródło powstawania pierwszych fotonów uruchamiających lawinową emisję wymuszoną w laserze?",
    "options": [
      {
        "text": "Emisja spontaniczna pojedynczych fotonów biegnących wzdłuż osi rezonatora optycznego.",
        "isCorrect": true
      },
      {
        "text": "Zewnętrzna wiązka promieniowania rentgenowskiego padająca prostopadle na ośrodek czynny.",
        "isCorrect": false
      },
      {
        "text": "Anihilacja par elektron-pozyton zachodząca samorzutnie na lustrze półprzepuszczalnym.",
        "isCorrect": false
      },
      {
        "text": "Promieniowanie termiczne otoczenia skupiane w ośrodku przez kadmowe pręty kontrolne.",
        "isCorrect": false
      }
    ],
    "explanation": "Po wytworzeniu inwersji obsadzeń pierwsze fotony powstają w wyniku emisji spontanicznej. Te nieliczne fotony, które zostały wyemitowane dokładnie wzdłuż osi rezonatora optycznego, odbijają się wielokrotnie między zwierciadłami, wywołując lawinową (kaskadową) emisję wymuszoną w ośrodku czynnym."
  },
  {
    "id": 203,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "W równowadze termodynamicznej (rozkład Boltzmanna $N_2 / N_1 = e^{-(E_2 - E_1)/(k_B T)}$), jaki jest stosunek obsadzeń poziomów dla typowego przejścia optycznego ($E_2 - E_1 \\gg k_B T$)?",
    "options": [
      {
        "text": "Bardzo mały ($N_2 \\ll N_1$) — prawie wszystkie atomy znajdują się na poziomie niższym $E_1$.",
        "isCorrect": true
      },
      {
        "text": "Bardzo duży ($N_2 \\gg N_1$) — niemal wszystkie atomy gromadzą się samorzutnie na $E_2$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Równy dokładnie jedności ($N_2 = N_1$) niezależnie od temperatury bezwzględnej $T$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Zawsze ujemny ($N_2 < 0$), co uniemożliwia emisję spontaniczną w równowadze cieplnej w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ $E_2 > E_1$, wykładnik $-(E_2 - E_1)/(k_B T)$ jest duży i ujemny, więc $N_2/N_1 \\ll 1$. Dlatego w równowadze termodynamicznej nie istnieje inwersja obsadzeń i absorpcja przeważa nad emisją wymuszoną — konieczne jest zewnętrzne pompowanie."
  },
  {
    "id": 204,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Który z trzech procesów oddziaływania światła z atomami (absorpcja wymuszona, emisja spontaniczna, emisja wymuszona) zachodzi z częstością NIEZALEŻNĄ od gęstości energii padającego promieniowania $u(\\nu)$?",
    "options": [
      {
        "text": "Emisja spontaniczna ($A N_2$), która zachodzi samorzutnie także bez padających fotonów.",
        "isCorrect": true
      },
      {
        "text": "Emisja wymuszona ($B_{21} N_2 u(\\nu)$), która wymaga wyłącznie obecności fotonu $h\\nu$.",
        "isCorrect": false
      },
      {
        "text": "Absorpcja wymuszona ($B_{12} N_1 u(\\nu)$), która zachodzi bez padającego promieniowania.",
        "isCorrect": false
      },
      {
        "text": "Wszystkie trzy procesy zależą liniowo od gęstości energii promieniowania $u(\\nu)$.",
        "isCorrect": false
      }
    ],
    "explanation": "W tabeli ze slajdu 2 wykładu EFW4 tylko emisja spontaniczna ($A N_2$) nie zawiera czynnika $u(\\nu)$ — wzbudzony atom wraca na niższy poziom samorzutnie nawet w idealnej ciemności. Zarówno absorpcja, jak i emisja wymuszona są proporcjonalne do $u(\\nu)$."
  },
  {
    "id": 205,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które wnioski wynikają bezpośrednio z równości współczynników Einsteina $B_{12} = B_{21}$ (EFW4 s. 3 i 5)?",
    "options": [
      {
        "text": "Prawdopodobieństwa absorpcji wymuszonej i emisji wymuszonej są sobie równe w stanie podstawowym.",
        "isCorrect": true
      },
      {
        "text": "Wzmocnienie światła (przewaga emisji wymuszonej nad absorpcją) wymaga warunku $N_2 > N_1$.",
        "isCorrect": true
      },
      {
        "text": "W układzie dwupoziomowym łatwo uzyskać $N_2 = 10 N_1$ przez samo zwiększenie mocy lampy w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Emisja spontaniczna ma dokładnie zerowe prawdopodobieństwo ($A = 0$) w każdym atomie w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Skoro $B_{12} = B_{21}$, stosunek tempa emisji wymuszonej do absorpcji wynosi po prostu $N_2 / N_1$. Wzmocnienie wymaga $N_2 > N_1$, a w układzie dwupoziomowym silne pompowanie może co najwyżej zrównać obsadzenia ($N_2 \\to N_1$)."
  },
  {
    "id": 206,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Dlaczego płyta Blu-ray (laser fioletowy $\\lambda \\approx 405\\text{ nm}$) mieści wielokrotnie więcej danych niż płyta CD (laser podczerwony $\\lambda \\approx 780\\text{ nm}$) tej samej wielkości?",
    "options": [
      {
        "text": "Krótsza fala $\\lambda$ pozwala zogniskować laser w mniejszej plamce ($\\sim\\lambda$) i gęściej upakować dane.",
        "isCorrect": true
      },
      {
        "text": "Laser fioletowy ma mniejszą energię fotonów, dzięki czemu nie topi plastikowej warstwy ochronnej płyty w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Płyta Blu-ray wykorzystuje światło niespójne z emisji spontanicznej zamiast spójnej wiązki laserowej w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Laser podczerwony nie ulega odbiciu od metalicznej warstwy płyty i wymaga znacznie szerszych ścieżek w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Minimalny rozmiar plamki ogniskowania wiązki laserowej jest rzędu długości fali $\\lambda$ (EFW4 s. 4 i 9). Im krótsza długość fali ($780\\text{ nm}$ w CD $\\to 650\\text{ nm}$ w DVD $\\to 405\\text{ nm}$ w Blu-ray), tym mniejsza plamka i gęstszy zapis informacji (proporcjonalnie do $1/\\lambda^2$!)."
  },
  {
    "id": 207,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które fakty dotyczące laserowego pomiaru odległości Ziemia–Księżyc podano na wykładzie EFW4 (s. 11)?",
    "options": [
      {
        "text": "Wiązka odbija się od retroreflektorów ustawionych na Księżycu w misjach Apollo w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Współczesna precyzja laserowego pomiaru tej odległości sięga aż około $1\\text{ mm}$.",
        "isCorrect": true
      },
      {
        "text": "Pomiary wykazały, że Księżyc oddala się od Ziemi w tempie około $3{,}8\\text{ cm/rok}$.",
        "isCorrect": true
      },
      {
        "text": "Pomiar opiera się na przesunięciu Comptona światła odbitego od pyłu księżycowego w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie 11 wykładu EFW4 opisano eksperyment pomiaru czasu przelotu impulsu lasera Ziemia–Księżyc–Ziemia z odbiciem od reflektorów Apollo: precyzja wynosi $1\\text{ mm}$, co ujawniło m.in. oddalanie się Księżyca ($3{,}8\\text{ cm/rok}$) oraz obecność jego płynnego żelaznego jądra."
  },
  {
    "id": 208,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które relacje czasów życia poziomów energetycznych są konieczne w poprawnie działającym laserze 3-poziomowym ($E_1 < E_2 < E_3$)?",
    "options": [
      {
        "text": "Poziom pompujący $E_3$ powinien być krótkożyciowy ($\\sim 10^{-9}\\text{ s}$), by szybko opróżniał się na $E_2$.",
        "isCorrect": true
      },
      {
        "text": "Poziom metastabilny $E_2$ powinien być długożyciowy ($\\sim 10^{-3}\\text{ s}$), by gromadzić na nim elektrony.",
        "isCorrect": true
      },
      {
        "text": "Poziom $E_3$ musi żyć milion razy dłużej niż poziom $E_2$, aby zablokować spadek na $E_2$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Oba poziomy wzbudzone $E_2$ oraz $E_3$ muszą mieć identyczny, nieskończenie krótki czas życia w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Kluczem do inwersji w laserze 3-poziomowym jest różnica czasów życia o kilka rzędów wielkości: szybki spadek z krótkożyciowego $E_3$ ($\\sim 10^{-9}\\text{ s}$) na długożyciowy, metastabilny poziom $E_2$ ($\\sim 10^{-3}\\text{ s}$), gdzie gromadzą się atomy (EFW4 s. 5)."
  },
  {
    "id": 209,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Dlaczego w laserze He-Ne (EFW4 s. 6) mieszanina gazów ma 10-krotną przewagę helu nad neonem (10:1), skoro wiązkę $632{,}8\\text{ nm}$ emitują atomy neonu?",
    "options": [
      {
        "text": "Wyładowanie wzbudza liczne atomy He, które zderzeniowo (bezpromieniście) przekazują energię do Ne.",
        "isCorrect": true
      },
      {
        "text": "Hel pełni funkcję chłodzącego lustra rezonatora, a neon emituje wyłącznie promienie X.",
        "isCorrect": false
      },
      {
        "text": "Atomy helu pochłaniają nadmiar fotonów czerwonych, obniżając moc lasera poniżej progu.",
        "isCorrect": false
      },
      {
        "text": "W laserze He-Ne wiązkę czerwoną $632{,}8\\text{ nm}$ emitują w rzeczywistości atomy helu, a nie neonu.",
        "isCorrect": false
      }
    ],
    "explanation": "W laserze He-Ne elektrony z wyładowania elektrycznego wzbudzają w zderzeniach nieelastycznych atomy helu (których jest 10x więcej), a te bezpromieniście przekazują energię atomom neonu na bliski energetycznie poziom wzbudzony, z którego zachodzi akcja laserowa ($632{,}8\\text{ nm}$)."
  },
  {
    "id": 210,
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które informacje o zastosowaniach laserów w mikroskopii i nanolitografii (EFW4 s. 7 i 10) są prawdziwe?",
    "options": [
      {
        "text": "Mikroskopia konfokalna wykorzystująca laser jest odmianą mikroskopii fluorescencyjnej.",
        "isCorrect": true
      },
      {
        "text": "Nanolitografia laserowa (druk 3D) używa absorpcji dwufotonowej w polimerowym fotorezyście.",
        "isCorrect": true
      },
      {
        "text": "Nanolitografia dwufotonowa pozwala drukować wyłącznie duże elementy powyżej $1\\text{ cm}$.",
        "isCorrect": false
      },
      {
        "text": "Mikroskopia konfokalna wymaga zastąpienia światła laserowego wiązką szybkich neutronów.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdach 7 i 10 wykładu EFW4 pokazano nanolitografię dwufotonową w polimerowym fotorezyście (rozdzielczość rzędu $150\\text{ nm}$ poprzecznie i $450\\text{ nm}$ wzdłuż osi!) oraz laserową mikroskopię konfokalną (odmianę mikroskopii fluorescencyjnej do obrazowania próbek biologicznych)."
  },
  {
    "id": 211,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które stwierdzenia poprawnie opisują krzywą energii potencjalnej $V(r) = \\frac{A}{r^n} - \\frac{B}{r^m}$ ($n > m$) zbliżających się atomów?",
    "options": [
      {
        "text": "Minimum krzywej $V(r)$ wyznacza odległość równowagową (długość wiązania w cząsteczce).",
        "isCorrect": true
      },
      {
        "text": "Przy bardzo małych $r$ energia gwałtownie rośnie przez zakaz Pauliego i odpychanie jąder.",
        "isCorrect": true
      },
      {
        "text": "Głębokość minimum energii potencjalnej poniżej zera odpowiada energii wiązania cząsteczki.",
        "isCorrect": true
      },
      {
        "text": "W odległości równowagowej na atomy działa nieskończenie wielka siła odpychająca w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W minimum $V(r)$ siły przyciągania i odpychania równoważą się (siła wypadkowa $F = -dV/dr = 0$), co wyznacza długość wiązania, a głębokość minimum daje energię wiązania. Gwałtowny wzrost dla małych $r$ wynika z osłabienia ekranowania jąder oraz zakazu Pauliego."
  },
  {
    "id": 212,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń na temat wiązania JONOWEGO są prawdziwe?",
    "options": [
      {
        "text": "Powstaje przy dużej różnicy elektroujemności ($\\Delta EN > 1{,}7$, np. w kryształach $\\text{NaCl}$ i $\\text{KCl}$).",
        "isCorrect": true
      },
      {
        "text": "Polega na przekazaniu elektronu walencyjnego i niekierunkowym przyciąganiu elektrostatycznym jonów w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Polega na równym uwspólnieniu pary elektronów walencyjnych przez dwa identyczne atomy niemetalu w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Jest znacznie słabsze od sił van der Waalsa i daje miękkie kryształy o niskiej temperaturze topnienia w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Wiązanie jonowe tworzy się przy dużej różnicy elektroujemności ($\\Delta EN > 1{,}7$), polega na przekazaniu elektronu i silnym, niekierunkowym przyciąganiu jonów (stąd wysoka $T_t$ kryształów jonowych). Współdzielenie elektronów to wiązanie kowalencyjne."
  },
  {
    "id": 213,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń poprawnie opisują kwantowy mechanizm wiązania KOWALENCYJNEGO (np. w $\\text{H}_2$)?",
    "options": [
      {
        "text": "Istotą jest uwspólnienie pary (lub par) elektronów walencyjnych przez atomy.",
        "isCorrect": true
      },
      {
        "text": "Stan z parzystą (symetryczną) funkcją falową ma niższą energię (stan wiążący).",
        "isCorrect": true
      },
      {
        "text": "W cząsteczce $\\text{H}_2$ dwa wspólne elektrony w stanie podstawowym mają spiny zgodne.",
        "isCorrect": false
      },
      {
        "text": "Stan z nieparzystą (antysymetryczną) funkcją falową ma najniższą energię wiązania.",
        "isCorrect": false
      }
    ],
    "explanation": "W wiązaniu kowalencyjnym atomy współdzielą parę elektronów, a stan wiążący o niższej energii odpowiada symetrycznej (parzystej) funkcji przestrzennej. Zgodnie z zakazem Pauliego dwa elektrony na tym samym orbitalu w $\\text{H}_2$ muszą mieć spiny ANTYRÓWNOLEGŁE (przeciwne), a nie zgodne!"
  },
  {
    "id": 214,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które stwierdzenia poprawnie opisują oddziaływania (wiązania) van der Waalsa?",
    "options": [
      {
        "text": "Mają charakter elektrostatyczny, lecz są znacznie słabsze od wiązań jonowych oraz kowalencyjnych w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Występują między cząsteczkami niepolarnymi (np. $\\text{CH}_4, \\text{Cl}_2$) oraz atomami gazów szlachetnych.",
        "isCorrect": true
      },
      {
        "text": "Wynikają z oddziaływania chwilowych oraz indukowanych dipoli elektrycznych chmur elektronowych w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Odpowiadają za ekstremalną twardość mechaniczną i wysoką temperaturę topnienia diamentu oraz krzemu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Siły van der Waalsa to słabe oddziaływania elektrostatyczne między chwilowymi/indukowanymi dipolami w cząsteczkach niepolarnych i gazach szlachetnych (tworzą miękkie kryształy molekularne o niskiej $T_t$). Diament i krzem zawdzięczają twardość silnym wiązaniom kowalencyjnym."
  },
  {
    "id": 215,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które z poniższych faktów poprawnie opisują wiązanie WODOROWE?",
    "options": [
      {
        "text": "Występuje między wodorem ($\\delta^+$) a silnie elektroujemnym atomem ($\\text{N, O, F}$) z wolną parą.",
        "isCorrect": true
      },
      {
        "text": "W ciekłej wodzie cząsteczka $\\text{H}_2\\text{O}$ może wiązać się z 4 innymi, podnosząc temp. wrzenia.",
        "isCorrect": true
      },
      {
        "text": "Stabilizuje przestrzenną strukturę podwójnej helisy DNA oraz drugorzędową strukturę białek.",
        "isCorrect": true
      },
      {
        "text": "Jest silniejsze niż wiązanie kowalencyjne i odpowiada za bardzo wysoką twardość diamentu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Wiązania wodorowe są zazwyczaj słabe (znacznie słabsze od jonowych i kowalencyjnych; diament ma wyłącznie silne wiązania kowalencyjne). Występują, gdy atom wodoru jest związany z silnie elektroujemnym atomem ($\\text{N, O, F}$), odpowiadając za anomalnie wysoką temperaturę wrzenia wody oraz strukturę DNA i białek."
  },
  {
    "id": 216,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń poprawnie charakteryzują ciała AMORFICZNE w odróżnieniu od ciał KRYSTALICZNYCH?",
    "options": [
      {
        "text": "Ciała amorficzne wykazują jedynie uporządkowanie bliskiego zasięgu (jak w cieczy).",
        "isCorrect": true
      },
      {
        "text": "Typowymi przykładami ciał amorficznych są szkło oraz większość polimerów.",
        "isCorrect": true
      },
      {
        "text": "W ciałach krystalicznych atomy tworzą regularną sieć przestrzenną dalekiego zasięgu.",
        "isCorrect": true
      },
      {
        "text": "Szkło i polimery są typowymi przykładami idealnych monokryształów o sieci regularnej.",
        "isCorrect": false
      }
    ],
    "explanation": "Ciała amorficzne (szkło, większość polimerów) mają tylko porządek lokalny (bliskiego zasięgu), bez powtarzalnej sieci dalekiego zasięgu charakterystycznej dla kryształów."
  },
  {
    "id": 217,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Ile układów krystalograficznych oraz ile typów sieci przestrzennych (Bravais) wyróżnia się w ciałach krystalicznych w 3D?",
    "options": [
      {
        "text": "$7$ układów krystalograficznych i $14$ typów sieci przestrzennych.",
        "isCorrect": true
      },
      {
        "text": "$4$ układy krystalograficzne i $7$ typów sieci przestrzennych.",
        "isCorrect": false
      },
      {
        "text": "$14$ układów krystalograficznych i $28$ typów sieci przestrzennych.",
        "isCorrect": false
      },
      {
        "text": "$3$ układy krystalograficzne i $12$ typów sieci przestrzennych.",
        "isCorrect": false
      }
    ],
    "explanation": "Jak pokazano na slajdzie 7 wykładu EFW5, każda dozwolona trójwymiarowa sieć krystaliczna należy do jednego z $7$ układów krystalograficznych (regularny, tetragonalny, rombowy, heksagonalny, trójskośny, jednoskośny, trygonalny), które w 3D tworzą łącznie $14$ typów sieci przestrzennych (Bravais)."
  },
  {
    "id": 218,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń na temat MONOKRYSZTAŁÓW, POLIKRYSZTAŁÓW oraz badania struktury kryształów są prawdziwe?",
    "options": [
      {
        "text": "Monokryształ posiada jedną jednolitą sieć krystaliczną w całej objętości.",
        "isCorrect": true
      },
      {
        "text": "Polikryształ jest zlepkiem wielu drobnych, różnie zorientowanych ziaren.",
        "isCorrect": true
      },
      {
        "text": "Strukturę kryształów bada się dyfrakcją promieni X (prawo Bragga) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Monokryształ musi składać się wyłącznie z jednego czystego pierwiastka w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Monokryształ ma jednolitą sieć w całej objętości (może być związkiem, np. szafir $\\text{Al}_2\\text{O}_3$, $\\text{NaCl}$), polikryształ to zlepek wielu ziaren (np. mosiądz, poly-Si), a strukturę bada się krystalografią rentgenowską (prawo Bragga)."
  },
  {
    "id": 219,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Jaką metodą eksperymentalną bada się strukturę sieci krystalicznej ciał stałych i jakie prawo ją opisuje?",
    "options": [
      {
        "text": "Krystalografią rentgenowską (dyfrakcją promieni X) opisaną prawem Bragga $2d\\sin\\theta = n\\lambda$.",
        "isCorrect": true
      },
      {
        "text": "Spektroskopią efektu Zeemana opisaną prawem Stefana-Boltzmanna $R_T = \\sigma T^4$ niezależnie od warunków.",
        "isCorrect": false
      },
      {
        "text": "Doświadczeniem Sterna-Gerlacha opisanym wzorem przesunięcia Comptona $\\Delta\\lambda = \\lambda_C(1-\\cos\\theta)$.",
        "isCorrect": false
      },
      {
        "text": "Kamera termowizyjną w podczerwieni opisaną prawem przesunięć Wiena $\\lambda_{\\max}T = b$ w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ długość fali promieniowania rentgenowskiego ($\\sim 0{,}1\\text{ nm}$) jest porównywalna z odległościami między płaszczyznami atomowymi w kryształach, do badania struktury krystalicznej używa się krystalografii rentgenowskiej (dyfrakcji promieni X), gdzie maksima interferencyjne spełniają prawo Bragga $2d\\sin\\theta = n\\lambda$."
  },
  {
    "id": 220,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Który zestaw poprawnie przedstawia cztery rodzaje kryształów (ze względu na wiązania) oraz po dwa przykłady każdego z nich? (pytanie z kolokwium)",
    "options": [
      {
        "text": "Molekularne (lód, $\\text{CO}_2$), jonowe ($\\text{NaCl, KCl}$), atomowe (diament, Si), metaliczne (Cu, Ag).",
        "isCorrect": true
      },
      {
        "text": "Molekularne ($\\text{NaCl}$, Cu), jonowe (diament, Si), atomowe (lód, Ar), metaliczne ($\\text{CO}_2$, KCl).",
        "isCorrect": false
      },
      {
        "text": "Molekularne (diament, Ge), jonowe (lód, $\\text{N}_2$), atomowe (Cu, Fe), metaliczne ($\\text{NaCl, CsCl}$).",
        "isCorrect": false
      },
      {
        "text": "Molekularne (Si, $\\text{Al}$), jonowe (Fe, Au), atomowe ($\\text{NaCl}$, KBr), metaliczne (lód, suchy lód).",
        "isCorrect": false
      }
    ],
    "explanation": "To klasyczne pytanie kolokwialne (24.11.2022)! Cztery rodzaje kryształów to: (1) molekularne/cząsteczkowe (lód, suchy lód $\\text{CO}_2$, stałe $\\text{O}_2, \\text{N}_2, \\text{I}_2$, zestalone gazy szlachetne), (2) jonowe ($\\text{NaCl, KCl, CsCl}$), (3) atomowe/kowalentne (diament, Si, Ge) oraz (4) metaliczne (Cu, Ag, Fe, Al, Na)."
  },
  {
    "id": 221,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które cechy i przykłady dotyczą KRYSZTAŁÓW MOLEKULARNYCH (cząsteczkowych)?",
    "options": [
      {
        "text": "Tworzą je cząsteczki połączone słabymi siłami van der Waalsa lub wiązaniami wodorowymi w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Przykłady to lód ($\\text{H}_2\\text{O}$), suchy lód ($\\text{CO}_2$) oraz zestalone gazy szlachetne.",
        "isCorrect": true
      },
      {
        "text": "Są wyjątkowo twarde, niepodatne na odkształcenia i mają bardzo wysoką temperaturę topnienia w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Przykłady to diament, krzem i miedź, które świetnie przewodzą prąd elektryczny w stanie stałym w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Kryształy molekularne (lód, suchy lód, zestalone $\\text{O}_2, \\text{N}_2$ i gazy szlachetne) wiążą słabe siły van der Waalsa lub wodorowe, dlatego są miękkie, podatne na odkształcenia, mają niską temperaturę topnienia i są izolatorami."
  },
  {
    "id": 222,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które cechy i przykłady poprawnie opisują KRYSZTAŁY JONOWE?",
    "options": [
      {
        "text": "Zbudowane są z naprzemiennie, gęsto upakowanych jonów dodatnich i ujemnych (np. $\\text{NaCl, KCl}$).",
        "isCorrect": true
      },
      {
        "text": "Mają wysoką temperaturę topnienia, są twarde (choć kruche) i mają wiązania niekierunkowe.",
        "isCorrect": true
      },
      {
        "text": "Są przezroczyste dla światła widzialnego, natomiast silnie absorbują nadfiolet (UV) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W stanie stałym przewodzą prąd lepiej niż miedź dzięki swobodnemu gazowi elektronowemu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Kryształy jonowe ($\\text{NaCl, KCl, CsCl}$) w stanie stałym nie mają swobodnych nośników (przewodzą dopiero po stopieniu lub rozpuszczeniu). Są twarde, mają wysoką $T_t$, niekierunkowe wiązania elektrostatyczne, są przezroczyste w widzialnym i absorbują UV (EFW5 s. 8)."
  },
  {
    "id": 223,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które cechy i przykłady poprawnie opisują KRYSZTAŁY ATOMOWE (kowalentne)?",
    "options": [
      {
        "text": "Atomy połączone są silnymi, kierunkowymi wiązaniami kowalencyjnymi w sztywną sieć.",
        "isCorrect": true
      },
      {
        "text": "Są bardzo twarde, niepodatne na odkształcenia i mają wysoką temperaturę topnienia.",
        "isCorrect": true
      },
      {
        "text": "Typowymi przykładami kryształów atomowych są diament (C), krzem (Si) i german (Ge).",
        "isCorrect": true
      },
      {
        "text": "Zawierają gęsty gaz swobodnych elektronów, świetnie przewodząc prąd już w $0\\text{ K}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Kryształy atomowe (diament, Si, Ge) mają silne, kierunkowe wiązania kowalencyjne (duża twardość, wysoka $T_t$), natomiast nie zawierają swobodnego gazu elektronowego i w $T = 0\\text{ K}$ są izolatorami."
  },
  {
    "id": 224,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Dlaczego kryształy METALICZNE (np. miedź, srebro, sód) są nieprzezroczyste dla światła widzialnego?",
    "options": [
      {
        "text": "Swobodne elektrony gazu elektronowego mogą absorbować fotony o praktycznie dowolnej energii.",
        "isCorrect": true
      },
      {
        "text": "Metale posiadają bardzo szeroką przerwę energetyczną ($E_g > 10\\text{ eV}$) odbijającą wszystkie fotony.",
        "isCorrect": false
      },
      {
        "text": "W metalach wszystkie elektrony są sztywno uwięzione w kierunkowych wiązaniach kowalencyjnych.",
        "isCorrect": false
      },
      {
        "text": "Jądra atomów metalu pochłaniają światło widzialne w wyniku jądrowej fotodezintegracji w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie 9 wykładu EFW5 podano wprost: ciała metaliczne są nieprzezroczyste, ponieważ swobodne elektrony w gazie elektronowym (ciągłe pasmo bez przerwy) mogą absorbować (i ponownie wypromieniowywać/odbijać) fotony o dowolnej energii z zakresu widzialnego."
  },
  {
    "id": 225,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń poprawnie wyjaśniają przewodnictwo elektryczne METALI oraz wpływ temperatury na ich opór?",
    "options": [
      {
        "text": "Pasmo walencyjne i pasmo przewodnictwa nakładają się (brak przerwy energetycznej $E_g$) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Koncentracja swobodnych elektronów walencyjnych jest ogromna i niemal niezależna od temperatury.",
        "isCorrect": true
      },
      {
        "text": "Wzrost temperatury wzmaga drgania jonów sieci (fonony), co nasila rozpraszanie i zwiększa opór.",
        "isCorrect": true
      },
      {
        "text": "Wzrost temperatury powoduje spadek oporu metalu wskutek gwałtownego wzrostu liczby elektronów w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W metalach pasma się nakładają (duży, stały gaz elektronowy w modelu Drudego), a wzrost temperatury zwiększa amplitudę drgań sieci (liczbę fononów) — częstsze zderzenia skracają drogę swobodną i ZWIĘKSZAJĄ opór elektryczny metalu (odwrotnie niż w półprzewodnikach!)."
  },
  {
    "id": 226,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń na temat teorii pasmowej ciał stałych są prawdziwe?",
    "options": [
      {
        "text": "Pasma energetyczne powstają z rozszczepienia poziomów atomowych przy zbliżeniu $N$ atomów.",
        "isCorrect": true
      },
      {
        "text": "Energia Fermiego $E_F$ to najwyższa energia obsadzonego stanu elektronowego w $T = 0\\text{ K}$.",
        "isCorrect": true
      },
      {
        "text": "Przerwa energetyczna $E_g$ to przedział energii dozwolonych o największej gęstości stanów w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Obsadzenie stanów elektronowych w krysztale opisuje klasyczny rozkład fal świetlnych w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Pasma powstają przez nakładanie funkcji falowych i rozszczepienie poziomów $N$ atomów, obsadzenie opisuje rozkład Fermiego-Diraca, a $E_F$ to najwyższy zajęty stan w $T = 0\\text{ K}$. Przerwa energetyczna $E_g$ to obszar energii ZABRONIONYCH, a nie dozwolonych!"
  },
  {
    "id": 227,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Czym jest energia Fermiego $E_F$ w teorii pasmowej ciał stałych?",
    "options": [
      {
        "text": "Najwyższą energią stanu elektronowego obsadzonego w temperaturze zera bezwzględnego ($T = 0\\text{ K}$).",
        "isCorrect": true
      },
      {
        "text": "Szerokością przerwy energetycznej między dnem pasma walencyjnego a energią jonizacji atomu w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Minimalną energią kinetyczną fotonu wymaganą do wybicia elektronu z powierzchni metalu ($W$) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Średnią energią drgań cieplnych jednego jonu w sieci krystalicznej w temperaturze pokojowej w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Obsadzenie stanów elektronowych (fermionów) w ciele stałym opisuje rozkład Fermiego-Diraca. Energia Fermiego $E_F$ definiowana jest jako najwyższa energia stanu zajętego przez elektrony w temperaturze $T = 0\\text{ K}$ (w $T = 0\\text{ K}$ wszystkie stany poniżej $E_F$ są zajęte, a powyżej puste). W półprzewodnikach i izolatorach $E_F$ leży wewnątrz przerwy energetycznej."
  },
  {
    "id": 228,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń poprawnie rozróżniają metale, półprzewodniki i izolatory w teorii pasmowej?",
    "options": [
      {
        "text": "W półprzewodnikach i izolatorach poziom Fermiego $E_F$ leży wewnątrz przerwy energetycznej $E_g$ w całej objętości.",
        "isCorrect": true
      },
      {
        "text": "Półprzewodniki mają wąską przerwę (Si $1{,}12\\text{ eV}$, Ge $0{,}67\\text{ eV}$), a izolatory szeroką ($>3\\text{ eV}$).",
        "isCorrect": true
      },
      {
        "text": "W metalach pasmo przewodnictwa jest częściowo zapełnione lub nakłada się z pasmem walencyjnym w stanie podstawowym.",
        "isCorrect": true
      },
      {
        "text": "W izolatorach pasmo walencyjne oraz pasmo przewodnictwa całkowicie się na siebie nakładają w $0\\text{ K}$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Nakładanie się pasm (brak przerwy) jest cechą metali. W półprzewodnikach i izolatorach $E_F$ leży w przerwie energetycznej $E_g$, która w półprzewodnikach jest wąska ($\\sim 0{,}1$–$2\\text{ eV}$), a w izolatorach bardzo szeroka ($> 3$–$4\\text{ eV}$)."
  },
  {
    "id": 229,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które stwierdzenie dotyczące PÓŁPRZEWODNIKÓW SAMOISTNYCH jest prawdziwe? (pytanie z kolokwium)",
    "options": [
      {
        "text": "W temperaturze $T = 0\\text{ K}$ nie posiadają swobodnych nośników ładunku i nie przewodzą prądu.",
        "isCorrect": true
      },
      {
        "text": "Wraz ze wzrostem temperatury rośnie koncentracja dziur, przez co ich przewodnictwo spada w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Niezależnie od temperatury elektrony nie mogą przeskoczyć przez przerwę do pasma przewodnictwa w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W temperaturze pokojowej wykazują zawsze lepsze przewodnictwo niż półprzewodniki domieszkowe w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "To bezpośrednie pytanie z kolokwium (24.11.2022)! W półprzewodniku samoistnym (np. czystym Si lub Ge) w temperaturze $T = 0\\text{ K}$ pasmo walencyjne jest całkowicie zapełnione, a pasmo przewodnictwa puste — zachowuje się jak idealny izolator. W $T > 0\\text{ K}$ elektrony przeskakują przez wąską przerwę, a przewodnictwo rośnie ze wzrostem $T$ (choć wciąż jest niższe niż w półprzewodnikach domieszkowych)."
  },
  {
    "id": 230,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Jak teoria pasmowa tłumaczy fakt, że przewodnictwo elektryczne półprzewodników ROŚNIE ze wzrostem temperatury? (pytanie z kolokwium)",
    "options": [
      {
        "text": "Energia termiczna pozwala elektronom przeskakiwać przerwę $E_g$, dając lawinowy wzrost par elektron-dziura.",
        "isCorrect": true
      },
      {
        "text": "Wzrost temperatury zmniejsza drgania cieplne jonów sieci, dzięki czemu elektrony przestają się zderzać.",
        "isCorrect": false
      },
      {
        "text": "Wzrost temperatury zwęża przerwę energetyczną dokładnie do zera, zamieniając półprzewodnik w nadprzewodnik.",
        "isCorrect": false
      },
      {
        "text": "Energia termiczna uwalnia protony z jąder krzemu, które stają się głównymi nośnikami dodatniego prądu.",
        "isCorrect": false
      }
    ],
    "explanation": "To pytanie z kolokwium (07.12.2023 gr. B)! Wraz ze wzrostem $T$ rośnie energia termiczna $k_B T$, dzięki czemu coraz więcej elektronów przeskakuje przez wąską przerwę $E_g$ z pasma walencyjnego do pasma przewodnictwa, tworząc pary elektron–dziura. Wykładniczy wzrost koncentracji nośników ($\\propto e^{-E_g/(2k_B T)}$) zdecydowanie przeważa nad silniejszym rozpraszaniem na drganiach sieci."
  },
  {
    "id": 231,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń poprawnie opisują półprzewodniki samoistne oraz domieszkowane typu $n$ i typu $p$?",
    "options": [
      {
        "text": "W czystym półprzewodniku samoistnym (Si, Ge) koncentracja elektronów równa się dziurom ($n = p$).",
        "isCorrect": true
      },
      {
        "text": "Półprzewodnik typu $n$ tworzy domieszka z grupy V (P, As — donory, większość elektrony).",
        "isCorrect": true
      },
      {
        "text": "Półprzewodnik typu $p$ tworzy domieszka z grupy III (B, Al, Ga — akceptory, większość dziury).",
        "isCorrect": true
      },
      {
        "text": "W półprzewodniku typu $n$ nośnikami większościowymi ładunku są zawsze dodatnie dziury w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W półprzewodniku samoistnym $n = p$; domieszkowanie grupą V (donory: P, As) daje typ $n$ z większością elektronów, a grupą III (akceptory: B, Al, Ga, In) daje typ $p$ z większością dziur."
  },
  {
    "id": 232,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które stwierdzenie na temat półprzewodników domieszkowych na bazie krzemu (grupa IV) jest PRAWDZIWE? (pytanie z kolokwium)",
    "options": [
      {
        "text": "Krzem domieszkowany fosforem (gr. V) ma typ n, a domieszkowany galem (gr. III) ma typ p.",
        "isCorrect": true
      },
      {
        "text": "Krzem domieszkowany arsenem (gr. V) ma jako nośniki większościowe dziury, a indem elektrony.",
        "isCorrect": false
      },
      {
        "text": "Domieszkowanie krzemu fosforem lub glinem powoduje silny spadek przewodnictwa w $T = 300\\text{ K}$.",
        "isCorrect": false
      },
      {
        "text": "Krzem domieszkowany glinem (gr. III) ma większą koncentrację elektronów niż krzem czysty.",
        "isCorrect": false
      }
    ],
    "explanation": "To bezpośrednie pytanie z archiwalnego kolokwium (kolos2.pdf)! Pierwiastki grupy V (15., np. fosfor P, arsen As) mają 5 elektronów walencyjnych (donory) — oddają 5. nadmiarowy elektron, tworząc półprzewodnik typu $n$ (większość: elektrony). Pierwiastki grupy III (13., np. bor B, glin Al, gal Ga, ind In) mają 3 elektrony walencyjne (akceptory) — tworzą dziury, dając typ $p$ (większość: dziury)."
  },
  {
    "id": 233,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Gdzie na diagramie pasmowym półprzewodnika leżą poziomy DONOROWE (typ $n$) oraz poziomy AKCEPTOROWE (typ $p$)?",
    "options": [
      {
        "text": "Donorowe w przerwie tuż pod pasmem przewodnictwa, a akceptorowe w przerwie tuż nad pasmem walencyjnym.",
        "isCorrect": true
      },
      {
        "text": "Donorowe w przerwie tuż nad pasmem walencyjnym, a akceptorowe w przerwie tuż pod pasmem przewodnictwa.",
        "isCorrect": false
      },
      {
        "text": "Zarówno poziomy donorowe, jak i akceptorowe leżą głęboko poniżej dolnej krawędzi pasma walencyjnego.",
        "isCorrect": false
      },
      {
        "text": "Zarówno poziomy donorowe, jak i akceptorowe leżą wysoko powyżej górnej krawędzi pasma przewodnictwa.",
        "isCorrect": false
      }
    ],
    "explanation": "Dodatkowy, 5. elektron atomu donora (np. P, As) jest słabo związany, więc jego poziom energetyczny (donorowy) leży w przerwie energetycznej bardzo blisko dna pasma przewodnictwa — łatwo tam przeskakuje. Poziom akceptorowy (np. B, Al, Ga) leży w przerwie tuż nad stropem pasma walencyjnego, łatwo przejmując elektron i tworząc ruchomą dziurę w paśmie walencyjnym."
  },
  {
    "id": 234,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń poprawnie opisują złącze $p$–$n$ diody w stanie równowagi (bez przyłożonego napięcia)?",
    "options": [
      {
        "text": "Przez granicę dyfundują nośniki większościowe i rekombinują, tworząc warstwę zubożoną.",
        "isCorrect": true
      },
      {
        "text": "Nieruchome jony w warstwie zubożonej tworzą pole hamujące dalszą dyfuzję (barierę).",
        "isCorrect": true
      },
      {
        "text": "Wewnątrz warstwy zubożonej koncentracja swobodnych nośników jest największa w diodzie.",
        "isCorrect": false
      },
      {
        "text": "Przez niespolaryzowane złącze płynie stale duży prąd przewodzenia rosnący wykładniczo.",
        "isCorrect": false
      }
    ],
    "explanation": "W niespolaryzowanym złączu $p$–$n$ dyfuzja i rekombinacja tworzą warstwę zubożoną (POZBAWIONĄ swobodnych nośników!) z nieruchomymi jonami, których wewnętrzna bariera potencjału równoważy dyfuzję, więc wypadkowy prąd wynosi zero."
  },
  {
    "id": 235,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze zjawisk zachodzą w diodzie półprzewodnikowej przy POLARYZACJI W KIERUNKU PRZEWODZENIA („$+$” do $p$, „$-$” do $n$)?",
    "options": [
      {
        "text": "Zewnętrzne napięcie przeciwdziała wewnętrznej barierze potencjału i zwęża warstwę zubożoną złącza.",
        "isCorrect": true
      },
      {
        "text": "Dziury z $p$ i elektrony z $n$ są wypychane w stronę złącza, dając duży prąd przewodzenia diody.",
        "isCorrect": true
      },
      {
        "text": "Po przekroczeniu napięcia progowego ($\\sim 0{,}7\\text{ V}$ dla Si) prąd rośnie gwałtownie wykładniczo.",
        "isCorrect": true
      },
      {
        "text": "Warstwa zubożona poszerza się i całkowicie blokuje przepływ większościowych nośników ładunku w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Polaryzacja w kierunku przewodzenia („$+$” do $p$, „$-$” do $n$) zwęża warstwę zubożoną, obniża barierę i powyżej napięcia progowego umożliwia wykładniczy wzrost prądu nośników większościowych ($I = I_0(e^{eV/k_BT} - 1)$). Poszerzanie warstwy zachodzi w polaryzacji zaporowej."
  },
  {
    "id": 236,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń dotyczą POLARYZACJI ZAPOROWEJ („$-$” do $p$, „$+$” do $n$) diody półprzewodnikowej oraz diody Zenera?",
    "options": [
      {
        "text": "Warstwa zubożona poszerza się, a bariera potencjału na złączu rośnie, blokując duży prąd.",
        "isCorrect": true
      },
      {
        "text": "Poniżej napięcia przebicia płynie jedynie bardzo mały, niemal stały prąd wsteczny ($-I_0$).",
        "isCorrect": true
      },
      {
        "text": "Dioda Zenera wykorzystuje kontrolowane przebicie wsteczne do stabilizacji napięcia.",
        "isCorrect": true
      },
      {
        "text": "W polaryzacji zaporowej opór złącza spada natychmiast do zera już przy $V = -0{,}1\\text{ V}$.",
        "isCorrect": false
      }
    ],
    "explanation": "W polaryzacji zaporowej warstwa zubożona rośnie i płynie znikomy prąd nośników mniejszościowych ($-I_0$) aż do napięcia przebicia. Kontrolowane przebicie wsteczne wykorzystuje dioda Zenera do regulacji i stabilizacji napięcia (EFW5 s. 17)."
  },
  {
    "id": 237,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Jak wygląda kształt charakterystyki prądowo-napięciowej $I(V)$ diody krzemowej ($U_0 \\approx 0{,}7\\text{ V}$) w I i III ćwiartce układu współrzędnych? (pytanie z kolokwium)",
    "options": [
      {
        "text": "Dla $V > 0{,}7\\text{ V}$ rośnie wykładniczo; dla $V < 0$ płynie mały stały prąd $-I_0$ aż do gwałtownego przebicia.",
        "isCorrect": true
      },
      {
        "text": "Jest linią prostą przechodzącą symetrycznie przez początek układu zgodnie z klasycznym prawem Ohma w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dla $V > 0$ prąd jest równy zero, natomiast dla dowolnego $V < 0$ rośnie wykładniczo do nieskończoności w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Jest idealną parabolą symetryczną względem osi natężenia prądu $I$ bez wyraźnego progu przewodzenia w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Charakterystyka $I(V)$ diody jest silnie niesymetryczna (stąd główne zastosowanie diod jako prostowników): w I ćwiartce ($V > 0$) prąd jest bliski zeru aż do ok. $0{,}7\\text{ V}$ (Si), po czym rośnie gwałtownie wykładniczo; w III ćwiartce ($V < 0$) biegnie płasko tuż pod osią poziomą ($-I_0$), by załamać się pionowo w dół przy napięciu przebicia."
  },
  {
    "id": 238,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Na jakim zjawisku opiera się działanie DIODY ZENERA i jakie jest jej główne zastosowanie w elektronice?",
    "options": [
      {
        "text": "Na kontrolowanym przebiciu przy polaryzacji zaporowej; służy do stabilizacji (regulacji) napięcia.",
        "isCorrect": true
      },
      {
        "text": "Na emisji fotonów w polaryzacji przewodzenia; służy wyłącznie do komunikacji światłowodowej w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Na efekcie Meissnera poniżej temperatury krytycznej; służy do budowy magnesów w skanerach MRI w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Na całkowitym blokowaniu prądu w obu kierunkach; służy jako izolator termiczny w procesorach w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Jak podano na slajdzie 17 wykładu EFW5, dioda Zenera pracuje w obszarze wysokiej polaryzacji wstecznej (zaporowej), wykorzystując przebicie Zenera lub lawinowe, gdzie napięcie na diodzie jest niemal stałe przy dużych zmianach prądu — dzięki temu stosuje się ją do regulacji i stabilizacji napięcia."
  },
  {
    "id": 239,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń poprawnie opisują budowę i zasadę działania tranzystora bipolarnego ($n$–$p$–$n$ lub $p$–$n$–$p$)?",
    "options": [
      {
        "text": "Składa się z dwóch złączy $p$–$n$ połączonych wspólnym, bardzo cienkim obszarem bazy.",
        "isCorrect": true
      },
      {
        "text": "Dzięki cienkiej bazie niemal cały prąd emitera wychodzi kolektorem ($I_E \\approx I_C$).",
        "isCorrect": true
      },
      {
        "text": "Mały prąd wpływający do bazy steruje dużo większym prądem emiter–kolektor w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Baza musi być bardzo gruba, aby całkowicie zablokować przepływ do kolektora w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Tranzystor bipolarny ($n$–$p$–$n$ lub $p$–$n$–$p$) to dwie diody połączone bardzo cienką bazą. Dzięki temu $I_E \\approx I_C$, a niewielki prąd bazy steruje dużym prądem kolektora (wzmacnianie i przełączanie sygnałów)."
  },
  {
    "id": 240,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Na jakim fizycznym mechanizmie opiera się działanie ogniwa fotowoltaicznego (słonecznego)?",
    "options": [
      {
        "text": "Padający foton o $h\\nu \\ge E_g$ przenosi elektron do pasma przewodnictwa, a złącze $p$–$n$ rozdziela ładunki.",
        "isCorrect": true
      },
      {
        "text": "Światło ogrzewa metalowy drut, zwiększając jego opór i generując napięcie na skutek efektu Meissnera w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Padające fotony wywołują rozszczepienie jąder krzemu, uwalniając neutrony termiczne w złączu $p$–$n$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Światło indukuje emisję wymuszoną w lustrach rezonatora, tworząc spójną wiązkę zamiast prądu elektrycznego w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W ogniwie fotowoltaicznym (EFW5 s. 19) padający foton o energii co najmniej równej przerwie energetycznej $E_g$ wybija elektron z pasma walencyjnego do pasma przewodnictwa (tworząc parę elektron–dziura). Wewnętrzne pole elektryczne złącza $p$–$n$ rozdziela nośniki, generując napięcie i prąd elektryczny (ogniwa wielowarstwowe wykorzystują różne $E_g$ dla szerszej części widma Słońca)."
  },
  {
    "id": 241,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń poprawnie opisują zjawisko nadprzewodnictwa i efekt Meissnera?",
    "options": [
      {
        "text": "Zjawisko odkrył H. Kamerlingh Onnes w 1911 r. dla rtęci poniżej $T_c = 4{,}2\\text{ K}$.",
        "isCorrect": true
      },
      {
        "text": "Poniżej $T_c$ opór DC spada do zera, a pole $B$ jest wypychane (efekt Meissnera) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Zniszczenie nadprzewodnictwa silnym polem magnetycznym jest całkowicie nieodwracalne w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Nadprzewodnik poniżej $T_c$ wciąga i wzmacnia pole magnetyczne jak ferromagnetyk w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Onnes odkrył nadprzewodnictwo w 1911 r. dla Hg ($4{,}2\\text{ K}$). Cechuje je $R = 0$ (dla DC) oraz idealny diamagnetyzm (efekt Meissnera, wypychanie pola $B$). Zniszczenie stanu nadprzewodzącego przez pole $B > B_c$ jest ODWRACALNE — po zabraniu pola nadprzewodnictwo wraca."
  },
  {
    "id": 242,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Na czym polega efekt Meissnera w nadprzewodnikach?",
    "options": [
      {
        "text": "Na całkowitym wypychaniu pola magnetycznego z wnętrza nadprzewodnika (idealny diamagnetyk $\\chi = -1$).",
        "isCorrect": true
      },
      {
        "text": "Na gwałtownym wzmacnianiu zewnętrznego pola magnetycznego wewnątrz próbki jak w ferromagnetyku w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Na emisji spójnego promieniowania mikrofalowego po ogrzaniu próbki powyżej temperatury krytycznej w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Na trwałej, nieodwracalnej utracie nadprzewodnictwa nawet po wyłączeniu zewnętrznego pola $B$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Efekt Meissnera odróżnia nadprzewodnik od hipotetycznego „idealnego przewodnika”: nadprzewodnik aktywnie wypycha linie pola magnetycznego ze swojego wnętrza ($B = 0$ w środku, podatność magnetyczna $\\chi = -1$). Ponadto zniszczenie nadprzewodnictwa przez silne pole ($B > B_c$) jest procesem odwracalnym — po usunięciu pola nadprzewodnictwo wraca."
  },
  {
    "id": 243,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Czym są pary Coopera w mikroskopowej teorii nadprzewodnictwa BCS?",
    "options": [
      {
        "text": "Związanymi parami elektronów o przeciwnych spinach i pędach (tworzącymi bozony) za pośrednictwem fononów.",
        "isCorrect": true
      },
      {
        "text": "Parami elektron–pozyton powstającymi z anihilacji fotonów termicznych wewnątrz metalu poniżej $T_c$.",
        "isCorrect": false
      },
      {
        "text": "Parami proton–neutron tworzącymi cząstki alfa, które swobodnie przewodzą prąd przez sieć metalu.",
        "isCorrect": false
      },
      {
        "text": "Parami dziur w półprzewodniku typu $p$, które poruszają się bez oporu wyłącznie w temperaturze pokojowej.",
        "isCorrect": false
      }
    ],
    "explanation": "W teorii BCS za nadprzewodnictwo odpowiada słabe efektywne przyciąganie między dwoma elektronami o przeciwnych spinach i pędach za pośrednictwem drgań sieci krystalicznej (fononów). Tworzą one tzw. pary Coopera — mające spin całkowity ($0$, czyli zachowujące się jak bozony), mogące skondensować w jeden wspólny makroskopowy stan kwantowy i płynąć bez rozpraszania."
  },
  {
    "id": 244,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Czym różnią się nadprzewodniki I rodzaju od nadprzewodników II rodzaju? (pytanie z kolokwium)",
    "options": [
      {
        "text": "I rodzaju mają jedno niskie $H_c$ i nagłe przejście; II rodzaju mają $H_{c1}, H_{c2}$ i stan mieszany z wirami.",
        "isCorrect": true
      },
      {
        "text": "I rodzaju mają dwa wysokie pola $H_{c1}, H_{c2}$; II rodzaju mają jedno niskie $H_c$ bez stanu mieszanego w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "I rodzaju to wyłącznie ceramiki wysokotemperaturowe; II rodzaju to wyłącznie czyste metale (Hg, Pb) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "I rodzaju przewodzą prąd bez efektu Meissnera; II rodzaju wykazują opór elektryczny większy od zera w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "To bardzo częste pytanie kolokwialne (2022 i 2023)! Nadprzewodniki I rodzaju (czyste metale: Hg, Pb, Sn, Al) mają jedno niskie pole krytyczne $H_c$ (dziesiątki mT) i po jego przekroczeniu nagle tracą nadprzewodnictwo. Nadprzewodniki II rodzaju (stopy NbTi, $\\text{Nb}_3\\text{Sn}$, ceramiki YBCO) mają dwa pola $H_{c1}$ i bardzo wysokie $H_{c2}$ (do $\\sim 100\\text{ T}$), a między nimi wchodzą w stan mieszany z wirami (worteksami) skwantowanego strumienia magnetycznego."
  },
  {
    "id": 245,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "W jaki sposób pole magnetyczne wnika do nadprzewodnika II rodzaju w stanie mieszanym (dla $H_{c1} < H < H_{c2}$)?",
    "options": [
      {
        "text": "W postaci wirów (worteksów) o skwantowanym strumieniu, podczas gdy reszta przewodzi bez oporu.",
        "isCorrect": true
      },
      {
        "text": "Równomiernie w całej objętości próbki, powodując natychmiastowy powrót normalnego oporu DC.",
        "isCorrect": false
      },
      {
        "text": "Wyłącznie wzdłuż zewnętrznej warstwy izolacyjnej bez jakiegokolwiek kwantowania strumienia.",
        "isCorrect": false
      },
      {
        "text": "Pole magnetyczne nigdy nie wnika do nadprzewodnika II rodzaju nawet powyżej górnego pola $H_{c2}$.",
        "isCorrect": false
      }
    ],
    "explanation": "W przedziale $H_{c1} < H < H_{c2}$ nadprzewodnik II rodzaju znajduje się w stanie mieszanym (wiry Abrikosowa / worteksy): pole magnetyczne przenika w postaci cienkich, skwantowanych nici strumienia ($\\Phi_0 = h/(2e)$), wokół których materiał nadal pozostaje nadprzewodzący i przewodzi prąd bez oporu aż do osiągnięcia wysokiego $H_{c2}$."
  },
  {
    "id": 246,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Dlaczego do budowy silnych elektromagnesów (np. w skanerach MRI i akceleratorze LHC) wykorzystuje się nadprzewodniki II rodzaju, a nie I rodzaju?",
    "options": [
      {
        "text": "Ponieważ wytrzymują bardzo wysokie pole krytyczne $H_{c2}$ (dziesiątki tesli) bez utraty stanu.",
        "isCorrect": true
      },
      {
        "text": "Ponieważ pracują jako nadprzewodniki w temperaturze pokojowej bez jakiegokolwiek chłodzenia.",
        "isCorrect": false
      },
      {
        "text": "Ponieważ nadprzewodniki I rodzaju mają zbyt duży opór elektryczny dla prądu stałego poniżej $T_c$.",
        "isCorrect": false
      },
      {
        "text": "Ponieważ nadprzewodniki I rodzaju nie wykazują efektu Meissnera nawet w słabych polach $B$.",
        "isCorrect": false
      }
    ],
    "explanation": "Nadprzewodniki I rodzaju mają bardzo niskie pole krytyczne $H_c$ (rzędu kilkudziesięciu mT), więc silny prąd płynący w uzwojeniu magnesu sam wytwarza pole niszczące stan nadprzewodzący. Nadprzewodniki II rodzaju (np. NbTi, $\\text{Nb}_3\\text{Sn}$) mają ogromne $H_{c2}$ (rzędu $20$–$100\\text{ T}$), co pozwala generować potężne pola magnetyczne w MRI, LHC i kolejach Maglev."
  },
  {
    "id": 247,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Który znany nadprzewodnik wysokotemperaturowy (ceramika miedziowa) z wykładu EFW5 ma $T_c \\approx 93\\text{ K}$ (powyżej temperatury wrzenia ciekłego azotu $77\\text{ K}$)?",
    "options": [
      {
        "text": "Ceramika YBCO ($\\text{YBa}_2\\text{Cu}_3\\text{O}_{7-x}$), będąca nadprzewodnikiem II rodzaju.",
        "isCorrect": true
      },
      {
        "text": "Czysta metaliczna rtęć ($\\text{Hg}$), będąca klasycznym niskotemperaturowym nadprzewodnikiem I rodzaju.",
        "isCorrect": false
      },
      {
        "text": "Czysty metaliczny ołów ($\\text{Pb}$), będący klasycznym niskotemperaturowym nadprzewodnikiem I rodzaju.",
        "isCorrect": false
      },
      {
        "text": "Monokrystaliczny krzem ($\\text{Si}$), będący klasycznym półprzewodnikiem samoistnym z grupy czwartej.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie 25 wykładu EFW5 wymieniono nadprzewodniki wysokotemperaturowe: ceramikę YBCO ($T_c = 93\\text{ K}$, możliwą do chłodzenia tanim ciekłym azotem $77\\text{ K}$), BSCCO ($T_c = 33$–$104\\text{ K}$) oraz wodorek $\\text{LaH}_{10}$ ($T_c = 250\\text{ K}$, lecz wymagający gigantycznego ciśnienia $160\\text{ GPa}$!). Rtęć ma $T_c = 4{,}2\\text{ K}$."
  },
  {
    "id": 248,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które z poniższych wielkości lub zjawisk ulegają gwałtownej zmianie w temperaturze krytycznej $T_c$ nadprzewodnika?",
    "options": [
      {
        "text": "Opór elektryczny dla prądu stałego spada skokowo dokładnie do zera.",
        "isCorrect": true
      },
      {
        "text": "Ciepło właściwe materiału wykazuje skokową zmianę (przejście fazowe).",
        "isCorrect": true
      },
      {
        "text": "Materiał wypycha pole magnetyczne ze swego wnętrza (efekt Meissnera).",
        "isCorrect": true
      },
      {
        "text": "Masa atomowa jąder metalu maleje o połowę w wyniku przemiany fazowej.",
        "isCorrect": false
      }
    ],
    "explanation": "Przejście do stanu nadprzewodzącego w temperaturze $T_c$ jest termodynamicznym przejściem fazowym: opór DC spada do zera, pojawia się idealny diamagnetyzm (efekt Meissnera), a ciepło właściwe wykazuje charakterystyczny skok (EFW5 s. 21). Masa jąder oczywiście pozostaje niezmieniona."
  },
  {
    "id": 249,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Jakie jest orientacyjne uporządkowanie oporu właściwego $\\rho$ (w $T = 293\\text{ K}$) dla metali, półprzewodników i izolatorów z tabeli wykładowej?",
    "options": [
      {
        "text": "Metale $\\sim 10^{-8}\\text{ }\\Omega\\cdot\\text{m}$, półprzewodniki $\\sim 10^{-5}$–$10^3\\text{ }\\Omega\\cdot\\text{m}$, izolatory $\\sim 10^8$–$10^{17}\\text{ }\\Omega\\cdot\\text{m}$.",
        "isCorrect": true
      },
      {
        "text": "Izolatory $\\sim 10^{-8}\\text{ }\\Omega\\cdot\\text{m}$, półprzewodniki $\\sim 10^{-2}$–$10^2\\text{ }\\Omega\\cdot\\text{m}$, metale $\\sim 10^8$–$10^{17}\\text{ }\\Omega\\cdot\\text{m}$.",
        "isCorrect": false
      },
      {
        "text": "Metale $\\sim 10^{8}\\text{ }\\Omega\\cdot\\text{m}$, półprzewodniki $\\sim 10^{4}$–$10^6\\text{ }\\Omega\\cdot\\text{m}$, izolatory $\\sim 10^{-8}$–$10^{-5}\\text{ }\\Omega\\cdot\\text{m}$.",
        "isCorrect": false
      },
      {
        "text": "Metale $\\sim 10^{0}\\text{ }\\Omega\\cdot\\text{m}$, półprzewodniki $\\sim 10^{0}$–$10^1\\text{ }\\Omega\\cdot\\text{m}$, izolatory $\\sim 10^{0}$–$10^{2}\\text{ }\\Omega\\cdot\\text{m}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Tabela na slajdzie 12 wykładu EFW5 pokazuje olbrzymią, obejmującą ponad 25 rzędów wielkości rozpiętość oporu właściwego: metale (Ag, Cu, Au) ok. $10^{-8}\\text{ }\\Omega\\cdot\\text{m}$, półprzewodniki (Ge $0{,}46$, Si $640\\text{ }\\Omega\\cdot\\text{m}$) w środku, a izolatory (drewno, szkło, kwarc) $10^8$–$10^{17}\\text{ }\\Omega\\cdot\\text{m}$."
  },
  {
    "id": 250,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Dlaczego nadprzewodnik $\\text{LaH}_{10}$ o bardzo wysokiej temperaturze krytycznej $T_c = 250\\text{ K}$ ($-23^\\circ\\text{C}$) nie zastąpił dotychczas klasycznych kabli w sieci energetycznej?",
    "options": [
      {
        "text": "Wymaga ekstremalnego ciśnienia rzędu $160\\text{ GPa}$ ($1{,}6\\cdot 10^6\\text{ atm}$), by utrzymać nadprzewodnictwo.",
        "isCorrect": true
      },
      {
        "text": "Jest silnie promieniotwórczym izotopem o czasie połowicznego rozpadu poniżej jednej mikrosekundy w każdym atomie.",
        "isCorrect": false
      },
      {
        "text": "Przewodzi prąd bez oporu wyłącznie dla prądu przemiennego, a dla prądu stałego jest izolatorem według tego modelu.",
        "isCorrect": false
      },
      {
        "text": "W temperaturze $250\\text{ K}$ traci całkowicie ładunek elektronów i zamienia się w ciężki gaz szlachetny w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Slajd 25 wykładu EFW5 podaje spektakularny przykład wodorku lantanu $\\text{LaH}_{10}$, który staje się nadprzewodnikiem w $-23^\\circ\\text{C}$ ($250\\text{ K}$), ale wyłącznie pod gigantycznym ciśnieniem $160\\text{ GPa}$ (ponad półtora miliona atmosfer!), co obecnie wyklucza praktyczne zastosowania na masową skalę."
  },
  {
    "id": 251,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "W krystalografii rentgenowskiej obowiązuje prawo Bragga: $2d\\sin\\theta = n\\lambda$. Jak zmieni się $\\sin\\theta$ dla maksimum pierwszego rzędu ($n = 1$), jeśli użyjemy promieniowania X o DWUKROTNIE krótszej długości fali ($\\lambda' = \\lambda / 2$)?",
    "options": [
      {
        "text": "Wartość $\\sin\\theta$ zmaleje dwukrotnie (kąt dyfrakcji $\\theta$ zmniejszy się).",
        "isCorrect": true
      },
      {
        "text": "Wartość $\\sin\\theta$ wzrośnie dwukrotnie (kąt dyfrakcji $\\theta$ zwiększy się).",
        "isCorrect": false
      },
      {
        "text": "Wartość $\\sin\\theta$ zmaleje czterokrotnie (zależność kwadratowa od $\\lambda$).",
        "isCorrect": false
      },
      {
        "text": "Wartość $\\sin\\theta$ pozostanie bez zmian, bo zależy wyłącznie od stałej $d$.",
        "isCorrect": false
      }
    ],
    "explanation": "Z prawa Bragga $\\sin\\theta = \\frac{n\\lambda}{2d}$ wynika, że dla ustalonego rzędu $n = 1$ i kryształu ($d = \\text{const}$) wartość $\\sin\\theta$ jest wprost proporcjonalna do długości fali $\\lambda$. Dwukrotne skrócenie $\\lambda$ zmniejsza więc $\\sin\\theta$ dokładnie dwukrotnie."
  },
  {
    "id": 252,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Dlaczego napięcie progowe (bariera potencjału) w kierunku przewodzenia diody krzemowej ($U_0 \\approx 0{,}7\\text{ V}$) jest większe niż diody germanowej ($U_0 \\approx 0{,}3\\text{ V}$)?",
    "options": [
      {
        "text": "Krzem ma szerszą przerwę energetyczną ($E_g \\approx 1{,}12\\text{ eV}$) niż german ($E_g \\approx 0{,}67\\text{ eV}$).",
        "isCorrect": true
      },
      {
        "text": "Krzem jest metalem z nakładającymi się pasmami, podczas gdy czysty german jest izolatorem o szerokiej przerwie.",
        "isCorrect": false
      },
      {
        "text": "Krzem ma znacznie węższą przerwę energetyczną ($0{,}1\\text{ eV}$) niż kryształ germanu ($E_g \\approx 3{,}5\\text{ eV}$).",
        "isCorrect": false
      },
      {
        "text": "Dioda germanowa przewodzi prąd elektryczny wyłącznie przy ujemnej polaryzacji w kierunku zaporowym w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Wysokość bariery potencjału złącza $p$–$n$ jest bezpośrednio powiązana z szerokością przerwy energetycznej $E_g$ półprzewodnika. Krzem ma szerszą przerwę ($1{,}12\\text{ eV}$) niż german ($0{,}67\\text{ eV}$), stąd wyższe napięcie progowe ($\\sim 0{,}7\\text{ V}$ wobec $\\sim 0{,}3\\text{ V}$)."
  },
  {
    "id": 253,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które zależności poprawnie zestawiają wpływ wzrostu temperatury $T$ na przewodnictwo elektryczne METALI oraz PÓŁPRZEWODNIKÓW samoistnych?",
    "options": [
      {
        "text": "W metalu przewodnictwo maleje (opór rośnie), bo nasilają się drgania sieci (fonony).",
        "isCorrect": true
      },
      {
        "text": "W półprzewodniku przewodnictwo rośnie, bo wykładniczo przybywa par elektron–dziura.",
        "isCorrect": true
      },
      {
        "text": "W metalu wraz ze wzrostem temperatury gwałtownie rośnie liczba swobodnych elektronów.",
        "isCorrect": false
      },
      {
        "text": "W półprzewodniku wzrost temperatury zmniejsza przewodnictwo z powodu zaniku dziur.",
        "isCorrect": false
      }
    ],
    "explanation": "W metalu liczba elektronów swobodnych jest praktycznie stała, a wzrost $T$ zwiększa rozpraszanie na drgających jonach sieci (opór rośnie). W półprzewodniku samoistnym dominuje wykładniczy przyrost koncentracji nośników przeskakujących przerwę $E_g$ (opór maleje, przewodnictwo rośnie)."
  },
  {
    "id": 254,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Koncentracja samoistnych nośników ładunku w półprzewodniku spełnia zależność $n_i \\propto T^{3/2} e^{-E_g / (2k_B T)}$. Jak wpływa większa szerokość przerwy energetycznej $E_g$ na przewodnictwo w temperaturze pokojowej?",
    "options": [
      {
        "text": "Im szersza przerwa $E_g$, tym trudniej elektronom przeskoczyć do pasma przewodnictwa i mniejsze $n_i$.",
        "isCorrect": true
      },
      {
        "text": "Im szersza przerwa $E_g$, tym łatwiej elektronom przeskoczyć do pasma przewodnictwa i większe $n_i$.",
        "isCorrect": false
      },
      {
        "text": "Szerokość przerwy $E_g$ wpływa na przewodnictwo wyłącznie w temperaturze zera bezwzględnego $0\\text{ K}$.",
        "isCorrect": false
      },
      {
        "text": "Koncentracja nośników $n_i$ rośnie liniowo wraz z szerokością przerwy $E_g$ w temperaturze $300\\text{ K}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Wykładnik $-E_g/(2k_B T)$ jest ujemny: większe $E_g$ silnie tłumi wykładniczo liczbę wzbudzonych termicznie elektronów w paśmie przewodnictwa. Gdy $E_g > 3$–$4\\text{ eV}$, materiał praktycznie nie przewodzi w $300\\text{ K}$ i jest izolatorem."
  },
  {
    "id": 255,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń poprawnie opisują skutki domieszkowania czystego krzemu (grupa IV) pierwiastkami z sąsiednich grup układu okresowego?",
    "options": [
      {
        "text": "Domieszka fosforu (P) lub arsenu (As) z grupy V wprowadza donory i daje półprzewodnik typu $n$.",
        "isCorrect": true
      },
      {
        "text": "Domieszka boru (B), glinu (Al) lub galu (Ga) z grupy III wprowadza akceptory i daje typ $p$.",
        "isCorrect": true
      },
      {
        "text": "Domieszkowanie znacznie zwiększa przewodnictwo elektryczne krzemu w temperaturze pokojowej.",
        "isCorrect": true
      },
      {
        "text": "Domieszkowanie pierwiastkami grupy III lub V nie zmienia koncentracji nośników w krzemie w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Niewielka domieszka z grupy V (5 elektronów walencyjnych $\\to$ dodatkowy swobodny elektron, typ $n$) lub grupy III (3 elektrony walencyjne $\\to$ ruchoma dziura, typ $p$) radykalnie podnosi koncentrację nośników i przewodnictwo względem czystego krzemu samoistnego."
  },
  {
    "id": 256,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które zestawienia materiałów oraz własności dla nadprzewodników I i II rodzaju (EFW5 s. 23–25) są poprawne?",
    "options": [
      {
        "text": "Nadprzewodniki I rodzaju to czyste metale (Hg, Pb, Sn, Al) z jednym niskim polem $H_c$ według tego modelu.",
        "isCorrect": true
      },
      {
        "text": "Nadprzewodniki II rodzaju to stopy (NbTi, $\\text{Nb}_3\\text{Sn}$) i ceramiki (YBCO) z dwoma polami.",
        "isCorrect": true
      },
      {
        "text": "Nadprzewodniki I rodzaju wytrzymują pola do $100\\text{ T}$ i stosuje się je w magnesach LHC w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Ceramika wysokotemperaturowa YBCO ($T_c = 93\\text{ K}$) jest nadprzewodnikiem pierwszego rodzaju w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Czyste metale (Hg, Pb, Sn, Al) są nadprzewodnikami I rodzaju o bardzo niskim $H_c$. Natomiast stopy (NbTi, $\\text{Nb}_3\\text{Sn}$) i ceramiki wysokotemperaturowe (YBCO $T_c=93\\text{ K}$, BSCCO) to nadprzewodniki II rodzaju o dwóch polach krytycznych ($H_{c1}, H_{c2}$ nawet do $100\\text{ T}$), stosowane w MRI i LHC."
  },
  {
    "id": 257,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "W stanie mieszanym nadprzewodnika II rodzaju strumień pola magnetycznego wnikającego przez pojedynczy wir (worteks) jest skwantowany i wynosi $\\Phi_0 = \\frac{h}{2e}$. O czym świadczy czynnik $2e$ w mianowniku tego wzoru?",
    "options": [
      {
        "text": "Nośnikami prądu nadprzewodzącego są pary elektronów (pary Coopera o ładunku $2e$).",
        "isCorrect": true
      },
      {
        "text": "W nadprzewodniku II rodzaju prąd przenoszą podwójnie naładowane cząstki $\\alpha$ ($+2e$).",
        "isCorrect": false
      },
      {
        "text": "Nadprzewodnik II rodzaju posiada dokładnie dwa pola krytyczne $H_{c1}$ oraz $H_{c2}$.",
        "isCorrect": false
      },
      {
        "text": "Opór elektryczny w stanie mieszanym rośnie dokładnie dwukrotnie względem normalnego.",
        "isCorrect": false
      }
    ],
    "explanation": "Wartość kwantu strumienia magnetycznego $\\Phi_0 = \\frac{h}{2e}$ stanowi bezpośrednie doświadczalne potwierdzenie teorii BCS: nośnikami nadprądu są związane pary elektronów (pary Coopera) o łącznym ładunku $-2e$!"
  },
  {
    "id": 258,
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które zastosowania urządzeń półprzewodnikowych oraz nadprzewodników omawiano na wykładzie EFW5 (s. 17–26)?",
    "options": [
      {
        "text": "Diody $p$–$n$ służą jako prostowniki prądu, a diody Zenera do stabilizacji napięcia w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Nadprzewodniki stosuje się w skanerach MRI, kolejach Maglev, magnesach LHC i wnękach RF.",
        "isCorrect": true
      },
      {
        "text": "Ogniwa fotowoltaiczne wykorzystują efekt Meissnera do magazynowania pola magnetycznego w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Tranzystor bipolarny służy wyłącznie do spowalniania neutronów w reaktorach jądrowych w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdach EFW5 wymieniono: diody jako prostowniki, diody Zenera w stabilizatorach napięcia, tranzystory jako wzmacniacze, ogniwa PV (złącza $p$–$n$ zamieniające fotony na prąd) oraz nadprzewodniki w MRI, Maglev, przesyle prądu, magnesach i wnękach rezonansowych akceleratorów."
  },
  {
    "id": 259,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które definicje podstawowych pojęć z budowy jądra atomowego są poprawne?",
    "options": [
      {
        "text": "Izotopy to nuklidy o tej samej liczbie protonów $Z$ i różnej liczbie neutronów $N$.",
        "isCorrect": true
      },
      {
        "text": "Izotony mają tę samą liczbę neutronów $N$, a izobary tę samą liczbę masową $A$.",
        "isCorrect": true
      },
      {
        "text": "Liczba masowa $A = Z + N$ oznacza łączną liczbę nukleonów w jądrze atomowym w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Izotopy mają zawsze tę samą liczbę masową $A$, lecz różne liczby protonów $Z$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Izotopy mają to samo $Z$ (różne $N$ i $A$), izotony to samo $N$, a izobary to samo $A$ (różne $Z$). Liczba masowa $A = Z + N$ to łączna liczba nukleonów."
  },
  {
    "id": 260,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń na temat promienia jądra atomowego oraz gęstości materii jądrowej są prawdziwe?",
    "options": [
      {
        "text": "Promień jądra rośnie z liczbą masową według wzoru $R = r_0 A^{1/3}$ ($r_0 \\approx 1{,}2\\text{ fm}$).",
        "isCorrect": true
      },
      {
        "text": "Gęstość materii jądrowej we wnętrzu jądra jest niemal stała i nie zależy od liczby masowej $A$.",
        "isCorrect": true
      },
      {
        "text": "Materia jądrowa jest o około $14$ rzędów wielkości gęstsza niż zwykła materia skondensowana.",
        "isCorrect": true
      },
      {
        "text": "Promień jądra atomowego jest zawsze liniowo proporcjonalny do liczby masowej ($R = r_0 A$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ $R = r_0 A^{1/3}$, objętość jądra $V \\propto R^3 \\propto A$ jest proporcjonalna do liczby nukleonów, co oznacza niemal stałą, gigantyczną gęstość materii jądrowej ($\\sim 10^{14}\\times$ większą niż zwykłej materii — 1 łyżeczka ważyłaby ok. $1{,}2\\cdot 10^{12}\\text{ t}$, EFW6 s. 2)."
  },
  {
    "id": 261,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Jeżeli jądro ma liczbę masową $A = 27$, to ile razy jego promień jest większy od stałej $r_0$ (promienia pojedynczego nukleonu)?",
    "options": [
      {
        "text": "Dokładnie $3$ razy, ponieważ promień wyraża się wzorem $R = r_0 \\sqrt[3]{27}$.",
        "isCorrect": true
      },
      {
        "text": "Dokładnie $27$ razy, ponieważ promień jądra rośnie liniowo z liczbą $A$.",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $9$ razy, ponieważ promień jądra jest proporcjonalny do $A^{2/3}$.",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $5{,}2$ razy, ponieważ promień jądra rośnie jak pierwiastek $\\sqrt{A}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Ze wzoru na promień jądra $R = r_0 A^{1/3}$ podstawiamy $A = 27$: $\\sqrt[3]{27} = 3$, więc $R = 3 r_0 \\approx 3{,}6\\text{ fm}$. Podobnie np. dla $A = 8$ mamy $R = 2 r_0$, a dla $A = 64$ mamy $R = 4 r_0$."
  },
  {
    "id": 262,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które jedno stwierdzenie dotyczące spinów i momentów magnetycznych elektronu, protonu i neutronu jest POPRAWNE? (pytanie z kolokwium)",
    "options": [
      {
        "text": "Spiny elektronu i neutronu są przeciwne do ich momentów magnetycznych, a u protonu są zgodne.",
        "isCorrect": true
      },
      {
        "text": "Elektron ma spin połówkowy ($1/2$), natomiast proton oraz neutron mają spiny całkowite ($1$).",
        "isCorrect": false
      },
      {
        "text": "Neutron nie posiada momentu magnetycznego, ponieważ jest cząstką elektrycznie obojętną.",
        "isCorrect": false
      },
      {
        "text": "Moment magnetyczny protonu jest ok. $1800\\times$ większy od momentu magnetycznego elektronu.",
        "isCorrect": false
      }
    ],
    "explanation": "To jedno z najczęściej powtarzających się pytań na kolokwiach z EFW (2022 i kolos2.pdf)! Wszystkie trzy cząstki mają spin $1/2$ (fermiony). Proton ($+e$) ma moment magnetyczny zgodny ze spinem ($+2{,}79\\,\\mu_N$), elektron ($-e$) przeciwny ($-1{,}001\\,\\mu_B$), a neutron mimo ładunku $0$ ma niezerowy moment magnetyczny przeciwny do spinu ($-1{,}91\\,\\mu_N$) wskutek wewnętrznej struktury kwarkowej. Ponieważ $\\mu_N = \\mu_B / 1836$, to moment magnetyczny ELEKTRONU jest wielokrotnie (~650–1000x) większy niż protonu!"
  },
  {
    "id": 263,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Dlaczego swobodny neutron (poza jądrem atomowym) jest cząstką niestabilną, a swobodny proton jest stabilny? (pytanie z kolokwium)",
    "options": [
      {
        "text": "Masa neutronu jest nieco większa od masy protonu, więc swobodny neutron ulega rozpadowi $\\beta^-$.",
        "isCorrect": true
      },
      {
        "text": "Masa protonu jest nieco większa od masy neutronu, więc swobodny proton ulega rozpadowi $\\beta^+$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Neutron nie posiada spinu ani ładunku, dlatego nie podlega żadnym zasadom zachowania energii w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Proton podlega wyłącznie oddziaływaniu grawitacyjnemu, a neutron ulega zawsze rozpadowi $\\alpha$.",
        "isCorrect": false
      }
    ],
    "explanation": "To kolejne bezpośrednie pytanie z kolokwium (24.11.2022)! Energia spoczynkowa neutronu ($939{,}566\\text{ MeV}$) przewyższa energię spoczynkową protonu ($938{,}272\\text{ MeV}$) o ok. $1{,}29\\text{ MeV}$ — to więcej niż masa spoczynkowa elektronu ($0{,}511\\text{ MeV}$), więc swobodny neutron samorzutnie rozpada się w procesie $\\beta^-$: $n \\to p + e^- + \\bar{\\nu}_e$ (ze średnim czasem życia ok. $15\\text{ min}$)."
  },
  {
    "id": 264,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń na temat właściwości NEUTRONU są prawdziwe?",
    "options": [
      {
        "text": "Jest fermionem o spinie połówkowym $1/2$ i zerowym ładunku elektrycznym.",
        "isCorrect": true
      },
      {
        "text": "Posiada niezerowy moment magnetyczny ($-1{,}91\\,\\mu_N$) przeciwny do spinu.",
        "isCorrect": true
      },
      {
        "text": "Ma masę nieco mniejszą niż proton, dzięki czemu swobodny neutron jest stabilny.",
        "isCorrect": false
      },
      {
        "text": "Nie posiada momentu magnetycznego, bo nie ma wypadkowego ładunku elektrycznego.",
        "isCorrect": false
      }
    ],
    "explanation": "Neutron to fermion ($s = 1/2$) o ładunku $0$, lecz przez wewnętrzną strukturę kwarkową ma niezerowy moment magnetyczny ($-1{,}91\\,\\mu_N$, przeciwny do spinu). Jego masa jest nieco WIĘKSZA niż protonu, dlatego swobodny neutron jest niestabilny ($\\beta^-$)."
  },
  {
    "id": 265,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Jak ma się rząd wielkości momentu magnetycznego elektronu do momentu magnetycznego protonu i neutronu?",
    "options": [
      {
        "text": "Moment magnetyczny elektronu jest ok. $650$–$1000\\times$ większy od momentów nukleonów ($\\mu_N = \\mu_B/1836$).",
        "isCorrect": true
      },
      {
        "text": "Moment magnetyczny protonu jest ok. $1836\\times$ większy od momentu elektronu z powodu większej masy w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Momenty magnetyczne protonu, neutronu oraz elektronu mają dokładnie ten sam rząd wielkości według tego modelu.",
        "isCorrect": false
      },
      {
        "text": "Moment magnetyczny elektronu jest dokładnie równy zeru, a nukleonów wynosi ok. $1\\,\\mu_B$ w tym doświadczeniu.",
        "isCorrect": false
      }
    ],
    "explanation": "Magneton Bohra wynosi $\\mu_B = \\frac{e\\hbar}{2m_e}$, a magneton jądrowy $\\mu_N = \\frac{e\\hbar}{2m_p}$. Ponieważ masa znajduje się w MIANOWNIKU, a proton jest ok. $1836\\times$ cięższy od elektronu, magneton jądrowy jest $1836\\times$ mniejszy od magnetonu Bohra — stąd moment magnetyczny elektronu jest o ok. trzy rzędy wielkości (~650–1000x) większy niż moment magnetyczny protonu i neutronu!"
  },
  {
    "id": 266,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które właściwości charakteryzują ODDZIAŁYWANIE JĄDROWE SILNE utrzymujące nukleony razem w jądrze?",
    "options": [
      {
        "text": "Jest najsilniejszym oddziaływaniem podstawowym i przejawem oddziaływania silnego między kwarkami.",
        "isCorrect": true
      },
      {
        "text": "Ma krótki zasięg ($\\sim 1$–$2\\text{ fm}$) i jest niezależne od ładunku ($p$-$p$, $p$-$n$, $n$-$n$).",
        "isCorrect": true
      },
      {
        "text": "Działa również bardzo silnie na wszystkie neutrina i antyneutrina powstające podczas rozpadów $\\beta$.",
        "isCorrect": false
      },
      {
        "text": "Ma nieskończony zasięg w przestrzeni i przyciąga elektrony krążące na odległych powłokach atomowych.",
        "isCorrect": false
      }
    ],
    "explanation": "Oddziaływanie jądrowe silne jest najsilniejsze, krótkozasięgowe ($\\sim 1$–$2\\text{ fm}$) i niezależne od ładunku ($p$-$p$, $p$-$n$, $n$-$n$). Nie działa w ogóle na elektrony ani neutrina i nie ma nieskończonego zasięgu."
  },
  {
    "id": 267,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń poprawnie opisują energię wiązania jądra atomowego oraz model kroplowy von Weizsäckera?",
    "options": [
      {
        "text": "Energia wiązania to praca rozbicia jądra na osobne nukleony: $\\Delta E = \\Delta m\\,c^2$.",
        "isCorrect": true
      },
      {
        "text": "Masa związanego jądra stabilnego jest mniejsza niż suma mas wolnych nukleonów w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Równanie von Weizsäckera uwzględnia człony objętościowy, powierzchniowy i kulombowski.",
        "isCorrect": true
      },
      {
        "text": "Masa związanego jądra stabilnego jest zawsze większa niż suma mas wolnych nukleonów w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Związane jądro ma mniejszą masę niż suma mas jego swobodnych nukleonów (ubytek masy $\\Delta m$ odpowiada energii wiązania $\\Delta E = \\Delta m c^2$). Model kroplowy von Weizsäckera opisuje ją przez człony objętościowy, powierzchniowy, kulombowski, symetrii i parzystości."
  },
  {
    "id": 268,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Dla jakiego obszaru liczb masowych krzywa energii wiązania w przeliczeniu na jeden nukleon osiąga MAKSIMUM (najtrwalsze jądra)?",
    "options": [
      {
        "text": "W okolicach żelaza $^{56}_{26}\\text{Fe}$ (energia wiązania wynosi ok. $8{,}8\\text{ MeV/nukleon}$).",
        "isCorrect": true
      },
      {
        "text": "Dla ciężkich jąder uranu $^{238}_{92}\\text{U}$ (energia wiązania wynosi ok. $200\\text{ MeV/nukleon}$).",
        "isCorrect": false
      },
      {
        "text": "Dla lekkich jąder deuteru $^2_1\\text{H}$ (energia wiązania wynosi ok. $13{,}6\\text{ eV/nukleon}$).",
        "isCorrect": false
      },
      {
        "text": "Dla najcięższych jąder transuranowców ($Z > 92$, gdzie energia wiązania przekracza $50\\text{ MeV/nukleon}$).",
        "isCorrect": false
      }
    ],
    "explanation": "Krzywa energii wiązania na nukleon szybko rośnie dla małych $A$ (z wyraźnym ostrym pikiem dla wyjątkowo stabilnego $^4\\text{He}$), osiąga maksimum ok. $8{,}8\\text{ MeV/nukleon}$ w okolicach żelaza $^{56}\\text{Fe}$, a następnie powoli spada dla ciężkich jąder. Dlatego energia wyzwala się zarówno przy fuzji lekkich jąder, jak i przy rozszczepieniu ciężkich!"
  },
  {
    "id": 269,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń poprawnie opisują ścieżkę stabilności jąder atomowych?",
    "options": [
      {
        "text": "Dla lekkich jąder ($A \\le 40$) preferowana jest zbliżona liczba neutronów ($N \\approx Z$).",
        "isCorrect": true
      },
      {
        "text": "Dla cięższych jąder ($A > 40$) potrzeba nadmiaru neutronów ($N > Z$) przez odpychanie.",
        "isCorrect": true
      },
      {
        "text": "Powyżej $Z = 83$ (bizmut $^{209}\\text{Bi}$) brak w pełni stabilnych nuklidów w przyrodzie.",
        "isCorrect": true
      },
      {
        "text": "Dla ciężkich jąder ($A > 150$) najtrwalsze są jądra o przewadze protonów ($Z > N$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla $A \\le 40$ stabilne jądra mają $N \\approx Z$, dla $A > 40$ wymagają nadmiaru neutronów ($N > Z$) kompensujących dalekozasięgowe odpychanie kulombowskie protonów, a powyżej $Z = 83$ ($^{209}\\text{Bi}$) brak w pełni stabilnych nuklidów."
  },
  {
    "id": 270,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które stwierdzenia dotyczące parzystości nukleonów i stabilności wybranych lekkich jąder są prawdziwe?",
    "options": [
      {
        "text": "Większość trwałych nuklidów o parzystym $A$ ma parzyste $Z$ oraz parzyste $N$ (parowanie spinów) w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Istnieją tylko cztery stabilne nuklidy nieparzysto-nieparzyste: $^2\\text{H}, ^6\\text{Li}, ^{10}\\text{B}, ^{14}\\text{N}$.",
        "isCorrect": true
      },
      {
        "text": "Wśród lekkich jąder jądro helu $^4_2\\text{He}$ jest szczególnie silnie związane (ostry pik na wykresie) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Jądra parzysto-parzyste są najmniej trwałe w przyrodzie i ulegają natychmiastowemu rozpadowi w próżni w całej objętości.",
        "isCorrect": false
      }
    ],
    "explanation": "Z powodu zakazu Pauliego parowanie nukleonów o przeciwnych spinach jest silnie korzystne: jądra parzysto-parzyste są najbardziej stabilne (w tym ostry pik dla $^4\\text{He}$, dlatego emitowane jest ono w rozpadzie $\\alpha$), a nieparzysto-nieparzystych stabilnych nuklidów jest tylko 4 ($^2\\text{H}, ^6\\text{Li}, ^{10}\\text{B}, ^{14}\\text{N}$)."
  },
  {
    "id": 271,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "W jaki sposób we Wszechświecie powstają pierwiastki cięższe od żelaza ($^{56}\\text{Fe}$), skoro synteza powyżej żelaza nie uwalnia już energii?",
    "options": [
      {
        "text": "Przez wychwyt neutronów w gwiazdach lub supernowych (procesy $r$, $s$) oraz rozpad $\\beta^-$.",
        "isCorrect": true
      },
      {
        "text": "Przez samorzutne rozszczepienie jąder wodoru i helu w chłodnych obłokach pyłu kosmicznego w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Przez wielokrotny rozpad $\\alpha$ jąder węgla i tlenu w ziemskich reaktorach jądrowych mocy w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Przez bezpośrednią kreację ciężkich jąder uranu z fotonów kosmicznego promieniowania tła w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Jak podano na slajdzie 6 wykładu EFW6, pierwiastki cięższe od żelaza powstają przez wychwyt neutronów (które nie pokonują bariery kulombowskiej!) w żelaznym jądrze gwiazd (powolny proces $s$) lub podczas wybuchu supernowej (szybki proces $r$), po którym bogate w neutrony jądra ulegają rozpadom $\\beta^-$, zwiększając $Z$."
  },
  {
    "id": 272,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń poprawnie opisują prawo rozpadu promieniotwórczego oraz aktywność próbki?",
    "options": [
      {
        "text": "Liczba nierozpadniętych jąder maleje wykładniczo: $N(t) = N_0 e^{-\\lambda t}$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Stała rozpadu $\\lambda$ [$\\text{s}^{-1}$] to prawdopodobieństwo rozpadu w ciągu $1\\text{ s}$.",
        "isCorrect": true
      },
      {
        "text": "Aktywność $R = \\lambda N$ wyraża się w bekerelach ($1\\text{ Bq} = 1\\text{ rozpad/s}$).",
        "isCorrect": true
      },
      {
        "text": "Po czasie równym $2\\,t_{1/2}$ rozpadowi ulega dokładnie $100\\%$ wszystkich jąder w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Rozpad promieniotwórczy opisuje funkcja wykładnicza $N(t) = N_0 e^{-\\lambda t}$, gdzie $\\lambda$ [$\\text{s}^{-1}$] to prawdopodobieństwo rozpadu w $1\\text{ s}$, a aktywność $R = \\lambda N$ mierzy się w Bq. Po czasie $2 t_{1/2}$ rozpada się $75\\%$ jąder (pozostaje $25\\%$), a nie $100\\%$."
  },
  {
    "id": 273,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Jaki jest związek między czasem połowicznego rozpadu $t_{1/2}$ izotopu a stałą rozpadu $\\lambda$?",
    "options": [
      {
        "text": "$t_{1/2} = \\frac{\\ln 2}{\\lambda} \\approx \\frac{0{,}693}{\\lambda}$ (im większe $\\lambda$, tym krótszy $t_{1/2}$).",
        "isCorrect": true
      },
      {
        "text": "$t_{1/2} = \\lambda \\cdot \\ln 2 \\approx 0{,}693\\,\\lambda$ (im większe $\\lambda$, tym dłuższy $t_{1/2}$) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "$t_{1/2} = \\frac{1}{2\\lambda} = \\frac{0{,}500}{\\lambda}$ (połowa odwrotności stałej rozpadu $\\lambda$).",
        "isCorrect": false
      },
      {
        "text": "$t_{1/2} = \\frac{e^2}{\\lambda} \\approx \\frac{7{,}389}{\\lambda}$ (zależność od kwadratu liczby Eulera) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Z definicji po czasie $t_{1/2}$ pozostaje połowa początkowej liczby jąder: $N(t_{1/2}) = \\frac{1}{2}N_0 = N_0 e^{-\\lambda t_{1/2}}$. Po zlogarytmowaniu stronami otrzymujemy $\\lambda t_{1/2} = \\ln 2 \\approx 0{,}693$, czyli $t_{1/2} = \\frac{\\ln 2}{\\lambda}$."
  },
  {
    "id": 274,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Izotop promieniotwórczy ma czas połowicznego rozpadu $t_{1/2} = 6\\text{ godzin}$. Jaka część początkowej liczby jąder POZOSTANIE nierozpadnięta po czasie $t = 18\\text{ godzin}$?",
    "options": [
      {
        "text": "Dokładnie $1/8$ ($12{,}5\\%$) początkowej liczby jąder.",
        "isCorrect": true
      },
      {
        "text": "Dokładnie $1/6$ ($16{,}7\\%$) początkowej liczby jąder.",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $1/4$ ($25{,}0\\%$) początkowej liczby jąder.",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $7/8$ ($87{,}5\\%$) początkowej liczby jąder.",
        "isCorrect": false
      }
    ],
    "explanation": "Czas $t = 18\\text{ h}$ to dokładnie $k = 18 / 6 = 3$ okresy połowicznego rozpadu. Po każdym okresie liczba jąder maleje o połowę, więc po $3$ okresach pozostaje $N(t) = N_0 \\cdot (1/2)^3 = \\frac{1}{8} N_0 = 12{,}5\\% N_0$ (natomiast rozpadowi uległo $7/8 = 87{,}5\\%$ jąder — uważaj w pytaniach, czy pytają o to, co ZOSTAŁO, czy co się ROZPADŁO!)."
  },
  {
    "id": 275,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Po czasie $t = 20\\text{ minut}$ rozpadowi uległo $75\\%$ początkowej liczby jąder pewnego izotopu. Ile wynosi jego czas połowicznego rozpadu $t_{1/2}$?",
    "options": [
      {
        "text": "$t_{1/2} = 10\\text{ minut}$ (zostało $25\\% = 1/4$, czyli minęły $2$ okresy).",
        "isCorrect": true
      },
      {
        "text": "$t_{1/2} = 15\\text{ minut}$ (proporcjonalnie $75\\%$ czasu z dwudziestu minut).",
        "isCorrect": false
      },
      {
        "text": "$t_{1/2} = 5\\text{ minut}$ (ponieważ minęły cztery okresy połowicznego rozpadu).",
        "isCorrect": false
      },
      {
        "text": "$t_{1/2} = 40\\text{ minut}$ (dwukrotność czasu podanego w treści zadania).",
        "isCorrect": false
      }
    ],
    "explanation": "Skoro rozpadowi uległo $75\\%$ jąder, to pozostało nierozpadniętych $100\\% - 75\\% = 25\\% = \\frac{1}{4} = (\\frac{1}{2})^2$. Oznacza to, że upłynęły dokładnie $2$ okresy połowicznego rozpadu: $2 \\cdot t_{1/2} = 20\\text{ min} \\Rightarrow t_{1/2} = 10\\text{ min}$."
  },
  {
    "id": 276,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Z jakich cząstek składa się promieniowanie $\\alpha$, $\\beta$ oraz $\\gamma$ powstające w rozpadach promieniotwórczych? (pytanie z kolokwium)",
    "options": [
      {
        "text": "$\\alpha$ — jądra $^4_2\\text{He}$, $\\beta$ — elektrony i pozytony, $\\gamma$ — wysokoenergetyczne fotony.",
        "isCorrect": true
      },
      {
        "text": "$\\alpha$ — elektrony i pozytony, $\\beta$ — jądra $^4_2\\text{He}$, $\\gamma$ — wysokoenergetyczne fotony.",
        "isCorrect": false
      },
      {
        "text": "$\\alpha$ — wysokoenergetyczne fotony, $\\beta$ — elektrony i pozytony, $\\gamma$ — jądra $^4_2\\text{He}$.",
        "isCorrect": false
      },
      {
        "text": "$\\alpha$ — jądra $^4_2\\text{He}$, $\\beta$ — wysokoenergetyczne fotony, $\\gamma$ — elektrony i pozytony.",
        "isCorrect": false
      }
    ],
    "explanation": "To bezpośrednie pytanie z kolokwium (24.11.2022)! Promieniowanie $\\alpha$ to strumień jąder helu-4 ($^4_2\\text{He}$: 2 protony i 2 neutrony), promieniowanie $\\beta$ to elektrony ($\\beta^-$) lub pozytony ($\\beta^+$), a promieniowanie $\\gamma$ to wysokoenergetyczne fotony (fale EM o $E > 100\\text{ keV}$) emitowane przez wzbudzone jądro."
  },
  {
    "id": 277,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń poprawnie charakteryzują przenikliwość promieniowania $\\alpha$, $\\beta$ oraz $\\gamma$?",
    "options": [
      {
        "text": "Promieniowanie $\\alpha$ ma najmniejszą przenikliwość — zatrzymuje je już kartka papieru w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Promieniowanie $\\beta$ ma średnią przenikliwość — zatrzymuje je cienka płyta Al lub pleksi w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Promieniowanie $\\gamma$ jest najbardziej przenikliwe — wymaga grubej warstwy ołowiu lub betonu.",
        "isCorrect": true
      },
      {
        "text": "Cząstki $\\alpha$ z łatwością przechodzą przez grubą płytę ołowianą bez wyraźnego osłabienia w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Przenikliwość rośnie w kolejności $\\alpha < \\beta < \\gamma$: ciężkie i podwójnie naładowane cząstki $\\alpha$ zatrzymuje kartka papieru, cząstki $\\beta$ cienka blacha aluminiowa/pleksi, a wysokoenergetyczne fotony $\\gamma$ dopiero gruba osłona z ołowiu lub betonu."
  },
  {
    "id": 278,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Proszę wybrać JEDNĄ prawdziwą informację o rozpadzie $\\alpha$: (pytanie z kolokwium)",
    "options": [
      {
        "text": "Zachodzi dla ciężkich jąder ($A > 150$, m.in. uranu) przez tunelowanie przez barierę.",
        "isCorrect": true
      },
      {
        "text": "Emitowane cząstki $\\alpha$ z łatwością przenikają przez grubą płytę aluminiową i ołowianą.",
        "isCorrect": false
      },
      {
        "text": "Nie zachodzi w żadnym izotopie uranu, lecz wyłącznie w lekkich jądrach węgla i azotu.",
        "isCorrect": false
      },
      {
        "text": "W odróżnieniu od rozpadów $\\beta$ nie wymaga pokonania przez cząstkę bariery potencjału.",
        "isCorrect": false
      }
    ],
    "explanation": "To bezpośrednie pytanie z kolokwium (24.11.2022)! Rozpad $\\alpha$ zachodzi dla ciężkich jąder (np. uran, rad, polon), obniżając energię odpychania kulombowskiego. Cząstka $\\alpha$ ma energię mniejszą niż wysokość bariery jądrowej ($V \\approx 20\\text{ MeV}$), więc wydostaje się z jądra wyłącznie dzięki kwantowemu tunelowaniu. Zatrzymuje ją już kartka papieru."
  },
  {
    "id": 279,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Jak zmieniają się liczba masowa $A$ i liczba atomowa $Z$ jądra w wyniku pojedynczego rozpadu $\\alpha$ (np. dla $^{238}_{92}\\text{U}$)?",
    "options": [
      {
        "text": "$A$ maleje o $4$, a $Z$ maleje o $2$ (z $^{238}_{92}\\text{U}$ powstaje jądro $^{234}_{90}\\text{Th}$).",
        "isCorrect": true
      },
      {
        "text": "$A$ maleje o $2$, a $Z$ maleje o $4$ (z $^{238}_{92}\\text{U}$ powstaje jądro $^{236}_{88}\\text{Ra}$).",
        "isCorrect": false
      },
      {
        "text": "$A$ pozostaje stałe, a $Z$ rośnie o $1$ (z $^{238}_{92}\\text{U}$ powstaje jądro $^{238}_{93}\\text{Np}$).",
        "isCorrect": false
      },
      {
        "text": "$A$ rośnie o $4$, a $Z$ rośnie o $2$ (z $^{238}_{92}\\text{U}$ powstaje jądro $^{242}_{94}\\text{Pu}$).",
        "isCorrect": false
      }
    ],
    "explanation": "W rozpadzie $\\alpha$ jądro emituje cząstkę $^4_2\\text{He}$ (2 protony i 2 neutrony), więc zgodnie z zasadą zachowania liczby nukleonów i ładunku (reguła przesunięć Soddy'ego-Fajansa): $^A_Z X \\to {}^{A-4}_{Z-2}Y + {}^4_2\\text{He}$. Dla $^{238}_{92}\\text{U}$ otrzymujemy $^{234}_{90}\\text{Th}$."
  },
  {
    "id": 280,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń poprawnie opisują rozpad promieniotwórczy $\\beta$?",
    "options": [
      {
        "text": "Jest przejawem oddziaływania słabego i zachodzi bez zmiany liczby masowej $A$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Jądra z nadmiarem neutronów ulegają rozpadowi $\\beta^-$ (liczba $Z$ rośnie o $1$) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Jądra z nadmiarem protonów ulegają rozpadowi $\\beta^+$ lub EC (liczba $Z$ maleje o $1$).",
        "isCorrect": true
      },
      {
        "text": "W każdym rozpadzie $\\beta$ liczba masowa $A$ jądra maleje zawsze dokładnie o cztery w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Rozpad $\\beta$ zachodzi przez oddziaływanie słabe bez zmiany $A$ ($A$ maleje o 4 w rozpadzie $\\alpha$). Przy nadmiarze neutronów zachodzi $\\beta^-$ ($Z \\to Z+1$), a przy nadmiarze protonów $\\beta^+$ lub wychwyt elektronu ($Z \\to Z-1$)."
  },
  {
    "id": 281,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które równania poprawnie opisują przemiany nukleonów w trzech odmianach rozpadu $\\beta$ ($\\beta^-$, $\\beta^+$ oraz wychwyt elektronu)?",
    "options": [
      {
        "text": "$\\beta^-$: $n \\to p + e^- + \\bar{\\nu}_e$ (w jądrach z nadmiarem neutronów).",
        "isCorrect": true
      },
      {
        "text": "$\\beta^+$: $p \\to n + e^+ + \\nu_e$ (w jądrach z nadmiarem protonów).",
        "isCorrect": true
      },
      {
        "text": "Wychwyt EC: $p + e^- \\to n + \\nu_e$ (z powłoki $K$ lub $L$) w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "$\\beta^-$: $p \\to n + e^- + \\nu_e$ (zmniejsza liczbę protonów $Z$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Wszystkie trzy pierwsze przemiany są poprawne i zachowują ładunek elektryczny oraz liczbę leptonową! Czwarte równanie łamie zasadę zachowania ładunku ($+1 \\neq 0 + (-1)$). Wychwyt elektronu (EC) jest możliwy, ponieważ elektrony wewnętrznych powłok ($K, L$, zwłaszcza stany $s$) mają niezerową gęstość prawdopodobieństwa w jądrze."
  },
  {
    "id": 282,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Która (dokładnie jedna) z poniższych informacji na temat NEUTRIN jest prawdziwa? (pytanie z kolokwium)",
    "options": [
      {
        "text": "Powstają w rozpadach $\\beta$ i bardzo słabo oddziałują z materią (nie działa na nie siła silna).",
        "isCorrect": true
      },
      {
        "text": "Wchodzą w skład wszystkich jąder atomowych obok protonów i neutronów jako trzeci nukleon w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Nie niosą ze sobą pędu ani energii, a ponadto nigdy nie udało się ich zaobserwować na Ziemi w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Ekspozycja człowieka na neutrina słoneczne wywołuje natychmiastowe uszkodzenia i nowotwory w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "To bezpośrednie pytanie z kolokwium (24.11.2022)! Neutrina powstają w rozpadach $\\beta$ (oraz fuzji w Słońcu), są elektrycznie obojętne, nie podlegają oddziaływaniu silnemu i ekstremalnie słabo oddziałują z materią (dlatego są całkowicie nieszkodliwe, a ich detekcja wymaga gigantycznych detektorów, jak japoński Super-Kamiokande). Niosą energię, pęd i spin!"
  },
  {
    "id": 283,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń na temat neutrin oraz historii ich odkrycia są prawdziwe?",
    "options": [
      {
        "text": "Postulował je W. Pauli w 1930 r., aby zachować energię, pęd i moment pędu w rozpadzie $\\beta$.",
        "isCorrect": true
      },
      {
        "text": "Dzielą się energią rozpadu $\\beta$ z elektronem, co tłumaczy ciągłe widmo energii elektronów $\\beta$.",
        "isCorrect": true
      },
      {
        "text": "Nie działa na nie oddziaływanie silne w jądrze i ekstremalnie słabo oddziałują z całą materią.",
        "isCorrect": true
      },
      {
        "text": "Stanowią główny naładowany elektrycznie składnik jąder atomowych obok protonów oraz neutronów w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Neutrina są elektrycznie obojętne, nie wchodzą w skład jąder atomowych i nie podlegają oddziaływaniu silnemu. Pauli postulował je w 1930 r., by ocalić zasady zachowania energii, pędu i spinu oraz wyjaśnić ciągłe widmo elektronów w rozpadzie $\\beta$."
  },
  {
    "id": 284,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń na temat rozpadu (emisji) $\\gamma$ oraz izomerów jądrowych są prawdziwe?",
    "options": [
      {
        "text": "Wzbudzone jądro emituje wysokoenergetyczny foton ($>100\\text{ keV}$) bez zmiany liczb $A$ oraz $Z$ według tego modelu.",
        "isCorrect": true
      },
      {
        "text": "Długożyciowe stany wzbudzone (metastabilne) jąder atomowych nazywamy izomerami jądrowymi w ujęciu mechaniki kwantowej.",
        "isCorrect": true
      },
      {
        "text": "Izomer $^{99m}\\text{Tc}$ ($t_{1/2} = 6\\text{ h}$, $140\\text{ keV}$) jest szeroko używany w medycynie nuklearnej.",
        "isCorrect": true
      },
      {
        "text": "Emisja fotonu $\\gamma$ przez jądro zawsze zmniejsza liczbę atomową $Z$ o dwa oraz liczbę masową $A$ o cztery w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Rozpad $\\gamma$ to deekscytacja wzbudzonego jądra bez zmiany liczb $A$ i $Z$ (zmiana $A-4, Z-2$ to rozpad $\\alpha$). Długożyciowe stany wzbudzone to izomery jądrowe, np. $^{99m}\\text{Tc}$ stosowany w scyntygrafii (EFW6 s. 13 i 20)."
  },
  {
    "id": 285,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń na temat sztucznych reakcji jądrowych (bombardowania jąder) są prawdziwe?",
    "options": [
      {
        "text": "Transmutacja oznacza zamianę jednego pierwiastka w inny wskutek zderzenia z cząstką w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Fotodezintegracja to rozpad jądra wywołany pochłonięciem wysokoenergetycznego fotonu $\\gamma$.",
        "isCorrect": true
      },
      {
        "text": "Po uderzeniu pocisku powstaje pośrednie jądro złożone dające piki rezonansowe przekroju w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Wychwyt radiacyjny polega na wybiciu z atomu zewnętrznego elektronu przez światło widzialne w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Wychwyt radiacyjny to pochłonięcie neutronu lub protonu przez jądro z utworzeniem cięższego jądra (i emisją $\\gamma$) — nie ma nic wspólnego ze zjawiskiem fotoelektrycznym. Pozostałe trzy zdania wiernie opisują reakcje jądrowe z wykładu EFW6 s. 14."
  },
  {
    "id": 286,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Dlaczego NEUTRONY TERMICZNE (powolne, o energii rzędu $0{,}025\\text{ eV}$) znacznie skuteczniej wywołują rozszczepienie jąder $^{235}\\text{U}$ niż neutrony prędkie ($\\sim 2\\text{ MeV}$)?",
    "options": [
      {
        "text": "Wolniejszy neutron dłużej przebywa blisko jądra, co zwiększa prawdopodobieństwo wychwytu.",
        "isCorrect": true
      },
      {
        "text": "Wolniejszy neutron ma dodatni ładunek elektryczny i przyciąga się kulombowsko z uranem w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Wolniejszy neutron niesie znacznie większą energię kinetyczną do rozbicia jądra uranu w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Neutrony prędkie nie podlegają w ogóle oddziaływaniu silnemu z nukleonami w jądrze w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Neutrony są elektrycznie obojętne, więc nie muszą pokonywać bariery kulombowskiej — mogą zbliżyć się do jądra nawet przy bardzo małej energii! Neutrony termiczne (w równowadze termicznej z otoczeniem) poruszają się wolno, więc spędzają znacznie więcej czasu w pobliżu jądra $^{235}\\text{U}$ (mają też dłuższą falę de Broglie'a), co wielokrotnie zwiększa przekrój czynny na ich wychwyt i wywołanie rozszczepienia."
  },
  {
    "id": 287,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń poprawnie opisują reakcję rozszczepienia ciężkich jąder (np. $^{235}_{92}\\text{U}$)?",
    "options": [
      {
        "text": "Jądro dzieli się na dwa nierówne fragmenty, $2$–$3$ prędkie neutrony i ok. $200\\text{ MeV}$.",
        "isCorrect": true
      },
      {
        "text": "Do podtrzymania reakcji łańcuchowej potrzebna jest minimalna masa krytyczna paliwa w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Rozszczepienie wymuszone zachodzi łatwiej pod wpływem prędkich niż termicznych neutronów w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Rozszczepienie samoistne jest szybkie i stanowi główne źródło mocy w elektrowniach w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Rozszczepienie $^{235}\\text{U}$ daje dwa nierówne fragmenty, $2$–$3$ neutrony i ok. $200\\text{ MeV}$, a reakcja łańcuchowa wymaga masy krytycznej. Najskuteczniejsze są jednak powolne neutrony TERMICZNE (nie prędkie!), a rozszczepienie samoistne jest skrajnie rzadkie."
  },
  {
    "id": 288,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Jaką rolę w reaktorze jądrowym pełnią MODERATOR oraz PRĘTY KONTROLNE (regulacyjne)? (pytanie z kolokwium)",
    "options": [
      {
        "text": "Moderator (woda, grafit) spowalnia neutrony do termicznych; pręty (Cd, B) pochłaniają nadmiar neutronów.",
        "isCorrect": true
      },
      {
        "text": "Moderator (kadm, bor) pochłania wszystkie neutrony; pręty (woda, grafit) przyspieszają neutrony w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Moderator stanowi paliwo rozszczepialne ($^{235}\\text{U}$); pręty kontrolne służą do napędzania turbiny parowej.",
        "isCorrect": false
      },
      {
        "text": "Moderator chroni personel przed fotonami gamma; pręty kontrolne odbijają neutrony z powrotem do rdzenia.",
        "isCorrect": false
      }
    ],
    "explanation": "To kluczowe pytanie z kolokwium (07.12.2023 gr. B)! Moderator to substancja o małej masie atomowej (woda lekka $\\text{H}_2\\text{O}$, ciężka $\\text{D}_2\\text{O}$, grafit, beryl), która w zderzeniach sprężystych spowalnia prędkie neutrony do energii termicznych. Pręty kontrolne/regulacyjne z silnych absorberów neutronów (kadm, bor, hafn) sterują mocą, utrzymując stan krytyczny ($k = 1$) lub wygaszając reaktor ($k < 1$)."
  },
  {
    "id": 289,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które z poniższych elementów wchodzą w skład typowego energetycznego reaktora jądrowego (np. PWR lub BWR)?",
    "options": [
      {
        "text": "Paliwo rozszczepialne ($^{235}\\text{U}$ lub $^{239}\\text{Pu}$) oraz moderator spowalniający prędkie neutrony.",
        "isCorrect": true
      },
      {
        "text": "Pręty kontrolne z absorbera neutronów (np. Cd, B) oraz chłodziwo odbierające ciepło z rdzenia.",
        "isCorrect": true
      },
      {
        "text": "Reflektor neutronów ograniczający ich ucieczkę oraz zbiornik ciśnieniowy z osłoną radiacyjną w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Rezonator optyczny z półprzepuszczalnym lustrem wymuszający spójną emisję fotonów laserowych w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Główne elementy reaktora jądrowego (EFW6 s. 17) to: paliwo jądrowe ($^{235}\\text{U}, ^{239}\\text{Pu}$), moderator ($\\text{H}_2\\text{O}, \\text{D}_2\\text{O}$, grafit, Be), pręty kontrolne (Cd, B, Hf), chłodziwo (w PWR/BWR woda pełni obie role: moderatora i chłodziwa), reflektor neutronów oraz zbiornik ciśnieniowy i osłona biologiczna/radiacyjna. Rezonator optyczny to element lasera."
  },
  {
    "id": 290,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Co oznacza stan krytyczny reaktora jądrowego ($k = 1$) oraz jaka jest skala zużycia paliwa uranowego w elektrowni $1\\text{ GW}_e$?",
    "options": [
      {
        "text": "Średnio dokładnie $1$ neutron z rozszczepienia wywołuje kolejne; potrzeba ok. $3\\text{ kg}$ uranu dziennie.",
        "isCorrect": true
      },
      {
        "text": "Reakcja łańcuchowa przyspiesza wybuchowo jak w bombie; potrzeba ok. $8\\cdot 10^6\\text{ kg}$ uranu dziennie.",
        "isCorrect": false
      },
      {
        "text": "Reakcja łańcuchowa gaśnie całkowicie w ułamku sekundy; potrzeba ok. $6400\\text{ m}^3$ uranu dziennie.",
        "isCorrect": false
      },
      {
        "text": "Każde rozszczepienie wywołuje dokładnie trzy kolejne; potrzeba tyle samo masy uranu co węgla.",
        "isCorrect": false
      }
    ],
    "explanation": "W reaktorze pracującym stabilnie utrzymuje się współczynnik powielania neutronów $k = 1$ (stan krytyczny — nie mylić z awarią!): średnio dokładnie jeden neutron z każdego rozszczepienia inicjuje następne. Według tabeli z wykładu EFW6 elektrownia o mocy $1\\text{ GW}_e$ zużywa zaledwie ok. $3\\text{ kg}$ uranu dziennie wobec $8 \\times 10^6\\text{ kg}$ (8000 ton!) węgla."
  },
  {
    "id": 291,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń na temat reakcji syntezy jądrowej (fuzji) w gwiazdach i na Ziemi są prawdziwe?",
    "options": [
      {
        "text": "W gwiazdach energię dają łańcuch protonowy ($>4\\cdot 10^6\\text{ K}$) oraz gorący cykl CNO.",
        "isCorrect": true
      },
      {
        "text": "W fuzji kontrolowanej (D+T) rozwija się uwięzienie magnetyczne (tokamak) i inercyjne w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Połączenie jąder w rdzeniu gwiazdy wymaga tunelowania przez barierę kulombowską w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Fuzja jąder wodoru zachodzi samorzutnie w $300\\text{ K}$ bez żadnej bariery potencjału w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Fuzja w gwiazdach (łańcuch $p$-$p$ i cykl CNO) wymaga wysokich temperatur i kwantowego tunelowania przez barierę kulombowską. Na Ziemi (fuzja D+T) rozwijane są tokamaki (uwięzienie magnetyczne) i lasery NIF (inercyjne)."
  },
  {
    "id": 292,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Na czym polega datowanie radiowęglowe ($^{14}\\text{C}$) omawiane wśród zastosowań metod jądrowych na wykładzie EFW6?",
    "options": [
      {
        "text": "Na pomiarze zaniku izotopu $^{14}\\text{C}$ (rozpad $\\beta^-$, $t_{1/2} = 5730\\text{ lat}$) w martwej materii do $60\\text{ ky}$.",
        "isCorrect": true
      },
      {
        "text": "Na pomiarze rozpadu $\\alpha$ izotopu $^{14}\\text{C}$ ($t_{1/2} = 6\\text{ godzin}$) wyłącznie w litych skałach wulkanicznych w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Na bombardowaniu starych kości neutronami z reaktora w celu wywołania rozszczepienia jąder węgla $^{12}\\text{C}$ w tym doświadczeniu.",
        "isCorrect": false
      },
      {
        "text": "Na pomiarze czasu przelotu fotonów $\\gamma$ przez próbkę z bardzo dobrą dokładnością aż do $10\\text{ miliardów}$ lat w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Datowanie radiowęglowe wykorzystuje promieniotwórczy izotop węgla $^{14}\\text{C}$ ulegający rozpadowi $\\beta^-$ z czasem połowicznego rozpadu $t_{1/2} = 5730\\text{ lat}$. Po śmierci organizmu dopływ $^{14}\\text{C}$ ustaje i jego stężenie maleje wykładniczo — pozwala to datować szczątki organiczne z dobrą dokładnością do ok. $10\\,000\\text{ lat}$, a przy gorszej precyzji do ok. $60\\,000\\text{ lat}$."
  },
  {
    "id": 293,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Promień jądra atomowego wyraża się wzorem $R = r_0 A^{1/3}$. Ile razy promień jądra o liczbie masowej $A_2 = 64$ jest większy od promienia jądra o liczbie masowej $A_1 = 8$?",
    "options": [
      {
        "text": "Dokładnie $2$ razy, ponieważ $R_2 / R_1 = (64/8)^{1/3} = 2$.",
        "isCorrect": true
      },
      {
        "text": "Dokładnie $8$ razy, ponieważ promień rośnie liniowo z $A$.",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $4$ razy, ponieważ $R_2 / R_1 = (64/8)^{2/3} = 4$.",
        "isCorrect": false
      },
      {
        "text": "Dokładnie $2{,}8$ razy, ponieważ $R_2 / R_1 = \\sqrt{64/8}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Z zależności $R = r_0 A^{1/3}$ otrzymujemy $R_1 = 2 r_0$ (dla $A=8$) oraz $R_2 = 4 r_0$ (dla $A=64$), więc stosunek promieni wynosi $R_2 / R_1 = 4/2 = (64/8)^{1/3} = 2$."
  },
  {
    "id": 294,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Izotop A ma DWUKROTNIE krótszy czas połowicznego rozpadu niż izotop B ($t_{1/2,A} = \\frac{1}{2} t_{1/2,B}$). Jak ma się stała rozpadu $\\lambda_A$ do $\\lambda_B$?",
    "options": [
      {
        "text": "$\\lambda_A = 2\\lambda_B$, ponieważ stała rozpadu $\\lambda = \\ln 2 / t_{1/2}$ jest odwrotnie proporcjonalna do $t_{1/2}$.",
        "isCorrect": true
      },
      {
        "text": "$\\lambda_A = \\frac{1}{2}\\lambda_B$, ponieważ stała rozpadu jest wprost proporcjonalna do czasu $t_{1/2}$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "$\\lambda_A = 4\\lambda_B$, ponieważ stała rozpadu jest odwrotnie proporcjonalna do kwadratu $t_{1/2}^2$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "$\\lambda_A = \\lambda_B$, ponieważ stała rozpadu $\\lambda$ jest uniwersalną stałą dla wszystkich izotopów.",
        "isCorrect": false
      }
    ],
    "explanation": "Ze związku $t_{1/2} = \\frac{\\ln 2}{\\lambda}$ wynika $\\lambda = \\frac{\\ln 2}{t_{1/2}}$. Izotop rozpadający się szybciej (dwukrotnie krótszy czas połowicznego rozpadu) ma więc dwukrotnie WIĘKSZE prawdopodobieństwo rozpadu w czasie $1\\text{ s}$ ($\\lambda_A = 2\\lambda_B$)."
  },
  {
    "id": 295,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Próbka promieniotwórcza o czasie połowicznego rozpadu $t_{1/2} = 5\\text{ minut}$ ma początkową aktywność $R_0 = 800\\text{ Bq}$. Ile wyniesie jej aktywność po upływie $t = 15\\text{ minut}$?",
    "options": [
      {
        "text": "$R = 100\\text{ Bq}$, ponieważ minęły $3$ okresy połowicznego rozpadu ($800 / 2^3$).",
        "isCorrect": true
      },
      {
        "text": "$R = 200\\text{ Bq}$, ponieważ minęły $2$ okresy połowicznego rozpadu ($800 / 2^2$).",
        "isCorrect": false
      },
      {
        "text": "$R = 267\\text{ Bq}$, ponieważ aktywność zmalała trzykrotnie ($800 / 3$).",
        "isCorrect": false
      },
      {
        "text": "$R = 50\\text{ Bq}$, ponieważ minęły $4$ okresy połowicznego rozpadu ($800 / 2^4$).",
        "isCorrect": false
      }
    ],
    "explanation": "Aktywność $R(t) = \\lambda N(t) = R_0 e^{-\\lambda t}$ maleje wykładniczo dokładnie tak samo jak liczba jąder $N(t)$. W czasie $15\\text{ min}$ upływają $k = 15/5 = 3$ okresy połowicznego rozpadu, więc $R = 800 / 2^3 = 800 / 8 = 100\\text{ Bq}$."
  },
  {
    "id": 296,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Wykorzystywany w datowaniu radiowęglowym izotop węgla $^{14}_6\\text{C}$ ulega rozpadowi $\\beta^-$. Jakie jądro potomne powstaje w wyniku tego rozpadu?",
    "options": [
      {
        "text": "Jądro azotu $^{14}_7\\text{N}$ (liczba masowa $A = 14$ bez zmian, liczba atomowa $Z$ rośnie o $1$).",
        "isCorrect": true
      },
      {
        "text": "Jądro boru $^{14}_5\\text{B}$ (liczba masowa $A = 14$ bez zmian, liczba atomowa $Z$ maleje o $1$).",
        "isCorrect": false
      },
      {
        "text": "Jądro berylu $^{10}_4\\text{Be}$ (liczba masowa $A$ maleje o $4$, a liczba atomowa $Z$ maleje o $2$).",
        "isCorrect": false
      },
      {
        "text": "Jądro węgla $^{13}_6\\text{C}$ (liczba masowa $A$ maleje o $1$, a liczba atomowa $Z$ bez zmian).",
        "isCorrect": false
      }
    ],
    "explanation": "W rozpadzie $\\beta^-$ jeden neutron zamienia się w proton ($n \\to p + e^- + \\bar{\\nu}_e$), więc $A$ pozostaje stałe ($14$), a $Z$ rośnie z $6$ do $7$: $^{14}_6\\text{C} \\to {}^{14}_7\\text{N} + e^- + \\bar{\\nu}_e$."
  },
  {
    "id": 297,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które fakty z tabeli naturalnej aktywności różnych substancji (EFW6 s. 8) są prawdziwe?",
    "options": [
      {
        "text": "Ciało człowieka ($1\\text{ kg}$) ma aktywność ok. $100\\text{ Bq}$ (głównie izotopy $^{40}\\text{K}$ i $^{14}\\text{C}$).",
        "isCorrect": true
      },
      {
        "text": "Banany ($1\\text{ kg}$) mają aktywność ok. $125\\text{ Bq}$ za sprawą izotopu potasu $^{40}\\text{K}$ ($\\beta^-$).",
        "isCorrect": true
      },
      {
        "text": "Zwykła żywność pochodzenia roślinnego oraz ludzkie ciało mają zawsze aktywność dokładnie równą $0\\text{ Bq}$.",
        "isCorrect": false
      },
      {
        "text": "Jeden kilogram świeżych bananów wykazuje znacznie większą aktywność niż jeden kilogram czystego uranu $^{238}\\text{U}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Według tabeli ze slajdu 8 wykładu EFW6 naturalne źródła promieniotwórczości są wszechobecne: woda pitna ($0{,}4$–$40\\text{ Bq/kg}$, $^{222}\\text{Rn}$), ciało człowieka ($100\\text{ Bq/kg}$, $^{40}\\text{K}, ^{14}\\text{C}$), banany ($125\\text{ Bq/kg}$, $^{40}\\text{K}$), orzechy brazylijskie ($206\\text{ Bq/kg}$), podczas gdy $1\\text{ kg}$ $^{238}\\text{U}$ ma aż $10^7\\text{ Bq}$."
  },
  {
    "id": 298,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń poprawnie opisują mechanizm i energetykę rozpadu $\\alpha$ (EFW6 s. 10)?",
    "options": [
      {
        "text": "Rozpad zachodzi dla ciężkich jąder ($A > 150$), gdy wyzwolona energia rozpadu spełnia $Q > 0$.",
        "isCorrect": true
      },
      {
        "text": "Cząstka $\\alpha$ opuszcza jądro dzięki kwantowemu tunelowaniu przez barierę o wysokości ok. $20\\text{ MeV}$.",
        "isCorrect": true
      },
      {
        "text": "Niewielki wzrost energii $Q$ cząstki $\\alpha$ powoduje dramatyczne skrócenie czasu połowicznego $t_{1/2}$.",
        "isCorrect": true
      },
      {
        "text": "Cząstki $\\alpha$ mają zawsze energię kinetyczną większą niż wysokość bariery potencjału ($> 20\\text{ MeV}$).",
        "isCorrect": false
      }
    ],
    "explanation": "Cząstki $\\alpha$ mają typowo energie $4$–$9\\text{ MeV}$ — MNIEJSZE niż wysokość bariery jądrowej ($\\sim 20\\text{ MeV}$), więc wydostają się z jądra wyłącznie przez tunelowanie kwantowe. Ponieważ transmisja zależy od energii wykładniczo, niewielka zmiana $Q$ zmienia $t_{1/2}$ o wiele rzędów wielkości!"
  },
  {
    "id": 299,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń poprawnie opisują typy reaktorów jądrowych oraz zastosowania metod jądrowych (EFW6 s. 17 i 20)?",
    "options": [
      {
        "text": "Polski reaktor MARIA w Otwocku służy m.in. do produkcji radioizotopów (np. medycznych) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W medycynie stosuje się izomer $^{99m}\\text{Tc}$ do obrazowania oraz emitery $\\gamma$ w brachyterapii.",
        "isCorrect": true
      },
      {
        "text": "Wszystkie reaktory jądrowe na świecie służą wyłącznie do produkcji energii elektrycznej w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Aktywacja neutronowa nie znajduje żadnego zastosowania poza zbrojeniami jądrowymi w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdach 17 i 20 wykładu EFW6 wyróżniono 3 typy reaktorów (mocy: PWR/BWR, badawcze oraz do produkcji radioizotopów jak MARIA w Otwocku) oraz zastosowania: poszukiwania ropy/gazu, medycynę ($^{99m}\\text{Tc}$, brachyterapia $^{125}\\text{I}, ^{103}\\text{Pd}$), konserwację sztuki (aktywacja neutronowa) i datowanie $^{14}\\text{C}$."
  },
  {
    "id": 300,
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które zależności poprawnie porównują masy i energie spoczynkowe ($E_0 = mc^2$) protonu, neutronu i elektronu (EFW6 s. 3)?",
    "options": [
      {
        "text": "Energia spoczynkowa elektronu wynosi $0{,}511\\text{ MeV}$ (jest ok. $1836\\times$ mniejsza niż nukleonów).",
        "isCorrect": true
      },
      {
        "text": "Energia spoczynkowa neutronu ($939{,}57\\text{ MeV}$) jest nieco większa od protonu ($938{,}27\\text{ MeV}$).",
        "isCorrect": true
      },
      {
        "text": "Energia spoczynkowa protonu jest dokładnie równa energii spoczynkowej elektronu ($0{,}511\\text{ MeV}$) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Proton jest cięższy od neutronu o ponad $100\\text{ MeV}$, więc swobodny proton szybko się rozpada w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Z tabeli na slajdzie 3 wykładu EFW6: elektron ma $0{,}511\\text{ MeV}$, proton $938{,}272\\text{ MeV}$, a neutron $939{,}566\\text{ MeV}$. Niewielka przewaga masy neutronu ($\\sim 1{,}29\\text{ MeV}$) sprawia, że swobodny neutron ulega rozpadowi $\\beta^-$, natomiast swobodny proton jest stabilny."
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych stwierdzeń poprawnie opisują stan fizyki oraz poglądy większości fizyków pod sam koniec XIX wieku (EFW1 s. 5–6)?",
    "options": [
      {
        "text": "Triumfy święciły mechanika klasyczna, termodynamika, kinetyczna teoria gazów i elektromagnetyzm.",
        "isCorrect": true
      },
      {
        "text": "Uważano, że wszystkie fundamentalne prawa zostały już odkryte, a struktura materii była mało znana.",
        "isCorrect": true
      },
      {
        "text": "Równania elektrodynamiki Maxwella uznawano za w pełni niezmiennicze względem transformacji Galileusza.",
        "isCorrect": false
      },
      {
        "text": "Powszechnie odrzucano już hipotezę eteru po pierwszych doświadczeniach z promieniowaniem katodowym.",
        "isCorrect": false
      }
    ],
    "explanation": "Pod koniec XIX wieku fizyka klasyczna (mechanika, termodynamika, teoria kinetyczna gazów, równania Maxwella z 1861–1862 r.) odnosiła wielkie sukcesy w świecie makroskopowym. Jak głosił słynny cytat A. Michelsona (1894), sądzono, że przyszłych prawd trzeba będzie szukać na szóstym miejscu po przecinku. Jednocześnie zdawano sobie sprawę, że równania Maxwella zmieniają postać przy transformacji Galileusza, gdy źródło fali się porusza.",
    "id": 301
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "W jakich okolicznościach Wilhelm Röntgen odkrył w 1895 roku promieniowanie X i jakie jego właściwości zaobserwował (EFW1 s. 7–8)?",
    "options": [
      {
        "text": "Badał promienie katodowe i zauważył świecenie ekranu fluorescencyjnego mimo owinięcia rury papierem.",
        "isCorrect": true
      },
      {
        "text": "Ustalił, że w widmie lampy rentgenowskiej ostre linie charakterystyczne nakładają się na widmo ciągłe.",
        "isCorrect": true
      },
      {
        "text": "Badał naturalną promieniotwórczość soli uranu i odkrył ujemnie naładowane cząstki odchylane w polu B.",
        "isCorrect": false
      },
      {
        "text": "Wykazał, że położenie linii widma charakterystycznego zależy wyłącznie od napięcia przyspieszającego U.",
        "isCorrect": false
      }
    ],
    "explanation": "W 1895 r. Röntgen badał promienie katodowe (elektrony) w rurze próżniowej i zauważył, że ekran fluorescencyjny świeci nawet wtedy, gdy rura jest owinięta czarnym papierem. Widmo lampy RTG składa się z ciągłego widma hamowania (zależnego od napięcia $U$ przez $\\lambda_{\\min} = hc/(eU)$) oraz ostrych linii widma charakterystycznego, których położenie zależy od pierwiastka materiału anody, a nie od napięcia $U$.",
    "id": 302
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "W doświadczeniu J.J. Thomsona wiązka elektronów przelatuje przez skrzyżowane pola $E$ i $B$ na odcinku długości $l$. Które zależności są poprawne po wyłączeniu pola magnetycznego $B$?",
    "options": [
      {
        "text": "Stosunek ładunku do masy wyznacza się ze wzoru $q/m = (E \\tan\\theta)/(B^2 l)$ po pomiarze kąta $\\theta$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Tangens kąta odchylenia wiązki w samym polu elektrycznym spełnia zależność $\\tan\\theta = (q E l)/(m v_0^2)$.",
        "isCorrect": true
      },
      {
        "text": "Stosunek ładunku do masy wyznacza się ze wzoru $q/m = (B^2 \\tan\\theta)/(E l)$ po wyłączeniu pola $E$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Kąt odchylenia wiązki $\\theta$ w polu elektrycznym rośnie wraz z kwadratem prędkości początkowej $v_0^2$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Najpierw w skrzyżowanych polach równoważy się siłę elektryczną i magnetyczną ($qE = qv_0B \\Rightarrow v_0 = E/B$). Po wyłączeniu pola $B$ elektron przelatuje odcinek $l$ w czasie $t = l/v_0$, nabywając prędkość poprzeczną $v_y = a_y t = \\frac{qE}{m}\\frac{l}{v_0}$. Stąd $\\tan\\theta = \\frac{v_y}{v_0} = \\frac{qEl}{mv_0^2}$, a po podstawieniu $v_0 = E/B$ otrzymujemy $\\frac{q}{m} = \\frac{E\\tan\\theta}{B^2 l}$.",
    "id": 303
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych układów stanowią dobre praktyczne przybliżenie ciała doskonale czarnego oraz jakie zastosowania kamer termowizyjnych omówiono na wykładzie (EFW1 s. 12–13)?",
    "options": [
      {
        "text": "Mały otwór w ścianie wnęki o stałej temperaturze oraz powierzchnia pokryta sadzą lub czernią bizmutową.",
        "isCorrect": true
      },
      {
        "text": "Kamery termowizyjne mają zwykle niską rozdzielczość przez dużą długość fali IR względem rozmiaru piksela.",
        "isCorrect": true
      },
      {
        "text": "Najlepszym przybliżeniem ciała doskonale czarnego jest wypolerowana srebrna kula odbijająca podczerwień.",
        "isCorrect": false
      },
      {
        "text": "Kamery termowizyjne rejestrują wyłącznie promieniowanie ultrafioletowe emitowane przez obiekty w $300\\text{ K}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Na wykładzie (EFW1 s. 12–13) jako dobre przybliżenia ciała doskonale czarnego podano przedmiot pokryty sadzą lub czernią bizmutową oraz mały otwór we wnęce utrzymywanej w stałej temperaturze $T$. Kamery termowizyjne obrazują podczerwień w fałszywych kolorach i mają zwykle niską rozdzielczość ze względu na dużą długość fali podczerwonej w porównaniu z rozmiarem piksela.",
    "id": 304
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Jak w klasycznym wyprowadzeniu prawa Rayleigha-Jeansa powstawała katastrofa w nadfiolecie i w jaki sposób usunęła ją hipoteza Plancka (EFW1 s. 14–16)?",
    "options": [
      {
        "text": "Klasycznie każdej fali stojącej przypisywano tę samą średnią energię $\\bar{E} = k_B T$ niezależnie od $\\nu$.",
        "isCorrect": true
      },
      {
        "text": "U Plancka średnia energia oscylatora $\\bar{E} = h\\nu / (e^{h\\nu/(k_B T)} - 1)$ dąży do zera dla dużych $\\nu$.",
        "isCorrect": true
      },
      {
        "text": "Katastrofa w nadfiolecie wynikała z założenia, że liczba modów falowych we wnęce maleje do zera dla dużych $\\nu$.",
        "isCorrect": false
      },
      {
        "text": "Planck przyjął, że energia każdego oscylatora wynosi dokładnie $\\bar{E} = k_B T / 2$ tylko dla krótkich fal.",
        "isCorrect": false
      }
    ],
    "explanation": "W teorii klasycznej gęstość modów we wnęce rośnie jak $\\nu^2$ (lub $1/\\lambda^4$), a zgodnie z zasadą ekwipartycji każda fala ma tę samą średnią energię $\\bar{E} = k_B T$, co daje rozbieżność $S(\\lambda) \\propto T/\\lambda^4$ przy $\\lambda \\to 0$. Kwantowanie energii oscylatora ($E_n = nh\\nu$) u Plancka sprawia, że wzbudzenie wysokich częstości ($h\\nu \\gg k_B T$) jest skrajnie mało prawdopodobne i $\\bar{E} \\to 0$.",
    "id": 305
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Na wykładzie (EFW1 s. 15) rozważano wahadło o masie $m = 0{,}01\\text{ kg}$ na nici długości $l = 10\\text{ cm}$ wychylone o kąt $\\theta = 0{,}1\\text{ rad}$. Dlaczego podczas tłumienia drgań oporem powietrza nie widać skokowych zmian jego energii?",
    "options": [
      {
        "text": "Kwant energii $\\Delta E = h\\nu$ ma rząd $10^{-34}\\text{ J}$, podczas gdy energia wahadła to ok. $5\\cdot 10^{-5}\\text{ J}$.",
        "isCorrect": true
      },
      {
        "text": "Stosunek pojedynczego kwantu $\\Delta E$ do energii całkowitej $E$ jest rzędu $10^{-29}$, czyli niemierzalnie mały.",
        "isCorrect": true
      },
      {
        "text": "Dla układów mechanicznych o masie powyżej jednego grama stała Plancka $h$ przyjmuje wartość dokładnie równą zeru w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Częstotliwość drgań takiego wahadła jest zbyt wysoka, by pojedynczy kwant energii $h\\nu$ mógł zostać wyemitowany.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla wahadła z wykładu ($m=0{,}01\\text{ kg}$, $l=0{,}1\\text{ m}$, $\\theta=0{,}1\\text{ rad}$) energia całkowita wynosi $E \\approx mgl\\theta^2/2 \\approx 5\\cdot 10^{-5}\\text{ J}$, a częstotliwość $\\nu = \\frac{1}{2\\pi}\\sqrt{g/l} \\approx 1{,}6\\text{ Hz}$. Pojedynczy kwant energii to $\\Delta E = h\\nu \\approx 10^{-33}\\text{ J}$, więc względny skok energii $\\Delta E / E \\approx 2\\cdot 10^{-29}$ jest zupełnie niewykrywalny.",
    "id": 306
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Porównaj parametry promieniowania Słońca ($T \\approx 5700\\text{ K}$) oraz Gwiazdy Polarnej ($T \\approx 8300\\text{ K}$) omawiane przy prawie Stefana-Boltzmanna i prawie Wiena (EFW1 s. 18–19):",
    "options": [
      {
        "text": "Całkowita zdolność emisyjna $R_T = \\sigma T^4$ Gwiazdy Polarnej jest ponad czterokrotnie większa niż dla Słońca.",
        "isCorrect": true
      },
      {
        "text": "Maksimum emisji Gwiazdy Polarnej przypada na krótszą długość fali (w nadfiolecie) niż maksimum emisji dla Słońca.",
        "isCorrect": true
      },
      {
        "text": "Zdolność emisyjna $R_T$ Gwiazdy Polarnej jest mniejsza niż Słońca, ponieważ temperatura stoi w mianowniku wzoru.",
        "isCorrect": false
      },
      {
        "text": "Zgodnie z prawem Wiena iloczyn $\\lambda_{\\max} T$ dla Gwiazdy Polarnej jest ponad cztery razy większy niż Słońca.",
        "isCorrect": false
      }
    ],
    "explanation": "Z prawa Stefana-Boltzmanna $R_T = \\sigma T^4$ stosunek mocy emitowanej z jednostki powierzchni wynosi $(8300/5700)^4 \\approx (1{,}456)^4 \\approx 4{,}5$ (dla Słońca $R_T \\approx 6{,}0\\cdot 10^7\\text{ W/m}^2$, dla Gwiazdy Polarnej $R_T \\approx 2{,}7\\cdot 10^8\\text{ W/m}^2$). Z prawa Wiena $\\lambda_{\\max} = b/T$, więc wyższa temperatura oznacza krótszą falę $\\lambda_{\\max}$, natomiast iloczyn $\\lambda_{\\max} T = b$ jest stały.",
    "id": 307
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które zależności matematyczne łączące właściwości falowe i korpuskularne posłużyły Louisowi de Broglie'owi do zapostulowania fal materii $\\lambda = h/p$ (EFW1 s. 21)?",
    "options": [
      {
        "text": "Porównanie relatywistycznego wzoru na energię fotonu $E = pc$ z kwantowym wzorem Plancka-Einsteina $E = h\\nu$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Wykorzystanie związku dla fali świetlnej $\\nu = c/\\lambda$, co prowadzi bezpośrednio do relacji $p = E/c = h/\\lambda$.",
        "isCorrect": true
      },
      {
        "text": "Zastosowanie nierelatywistycznego wzoru na energię kinetyczną fotonu $E_k = m_0 c^2 / 2$ o niezerowej masie $m_0$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Wyprowadzenie długości fali bezpośrednio z klasycznego prawa Coulomba dla elektronu spoczywającego w jądrze w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "De Broglie rozumował przez analogię do fotonów: dla fotonu o zerowej masie spoczynkowej ze Szczególnej Teorii Względności $E = pc$, a ze wzoru Plancka $E = h\\nu = hc/\\lambda$. Przyrównanie $pc = hc/\\lambda$ daje $p = h/\\lambda$, czyli $\\lambda = h/p$, co de Broglie uogólnił na cząstki materialne o pędzie $p = mv$.",
    "id": 308
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Dlaczego w aparaturze do badania zjawiska fotoelektrycznego (EFW1 s. 23–24) okienko oświetlające fotokatodę wykonuje się z kwarcu zamiast ze zwykłego szkła oraz jaką rolę pełni napięcie hamujące?",
    "options": [
      {
        "text": "Kwarc przepuszcza promieniowanie ultrafioletowe, które jest niezbędne do przekroczenia $\\nu_0$ dla wielu metali.",
        "isCorrect": true
      },
      {
        "text": "Potencjał hamujący $V_h$ pozwala zmierzyć maksymalną energię kinetyczną fotoelektronów zgodnie z $K_{\\max} = eV_h$.",
        "isCorrect": true
      },
      {
        "text": "Okienko kwarcowe służy do polaryzacji wybijanych fotoelektronów i zwiększania ich masy spoczynkowej w próżni.",
        "isCorrect": false
      },
      {
        "text": "Potencjał hamujący $V_h$ zależy wyłącznie od natężenia padającej wiązki światła, a nie od jej częstotliwości $\\nu$.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla większości metali częstotliwość graniczna $\\nu_0 = W/h$ leży w nadfiolecie (UV), a zwykłe szkło silnie pochłania UV — dlatego w bańce próżniowej stosuje się okienko kwarcowe. Przyłożenie napięcia hamującego $V_h$, przy którym fotoprąd spada do zera, wyznacza $K_{\\max} = eV_h = h\\nu - W$.",
    "id": 309
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "W ogólnym opisie zjawiska fotoelektrycznego na wykładzie (EFW1 s. 24) pojawia się wzór $K = h\\nu - W'$ dla dowolnego wybitego elektronu oraz $K_{\\max} = h\\nu - W$ dla najszybszych elektronów. Skąd bierze się różnica między $W'$ a pracą wyjścia $W$?",
    "options": [
      {
        "text": "Wielkość $W'$ uwzględnia dodatkową energię traconą przez elektron na zderzenia wewnątrz metalu przed samą ucieczką w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Praca wyjścia $W$ to minimalna energia potrzebna na pokonanie bariery powierzchniowej przez elektron przy powierzchni.",
        "isCorrect": true
      },
      {
        "text": "Wielkość $W'$ jest zawsze mniejsza od pracy wyjścia $W$, ponieważ zderzenia wewnątrz metalu przyspieszają elektrony w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Różnica między $W'$ a $W$ wynika z tego, że pojedynczy elektron pochłania jednocześnie dwa lub trzy fotony naraz w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW1 s. 24 elektron wybity z głębi metalu traci część energii na zderzenia i pokonanie oddziaływań w drodze do powierzchni ($W' \\ge W$). Elektrony wybiciu ulegające tuż przy powierzchni z najwyższego obsadzonego poziomu tracą tylko minimalną energię równą pracy wyjścia $W$, osiągając $K_{\\max} = h\\nu - W$.",
    "id": 310
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Na wykładzie (EFW1 s. 27) porównano rozproszenie Comptona pod kątem $\\theta = 90^\\circ$ dla fotonu rentgenowskiego ($\\lambda = 1\\text{ Å}$) oraz fotonu gamma ($\\lambda = 1{,}88\\cdot 10^{-2}\\text{ Å}$). Które wnioski z tego porównania są prawdziwe?",
    "options": [
      {
        "text": "Bezwzględna zmiana długości fali $\\Delta\\lambda = \\lambda_C$ jest w obu przypadkach taka sama (ok. $0{,}0243\\text{ Å}$).",
        "isCorrect": true
      },
      {
        "text": "Względna utrata energii fotonu jest niewielka dla promieni X ($\\sim 2{,}4\\%$), a ogromna dla fotonu gamma ($\\sim 57\\%$).",
        "isCorrect": true
      },
      {
        "text": "Przyrost długości fali $\\Delta\\lambda$ dla fotonu gamma jest ponad pięćdziesięciokrotnie większy niż dla fotonu RTG w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Komptonowska długość fali $\\lambda_C = h/(m_0 c)$ rośnie liniowo wraz z początkową energią padającego na cel fotonu.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla ustalonego kąta $\\theta = 90^\\circ$ przyrost długości fali $\\Delta\\lambda = \\lambda_C(1 - \\cos 90^\\circ) = \\lambda_C \\approx 0{,}0243\\text{ Å}$ jest stały i nie zależy od długości fali padającego fotonu. Jednak dla $\\lambda = 1\\text{ Å}$ stanowi to tylko ok. $2{,}4\\%$ początkowej długości fali, a dla $\\lambda = 0{,}0188\\text{ Å}$ ponad połowę, przez co foton $\\gamma$ traci aż $57\\%$ swojej energii.",
    "id": 311
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Dlaczego w widmie promieniowania rozproszonego w doświadczeniu Comptona (EFW1 s. 26) oprócz linii przesuniętej o $\\Delta\\lambda$ dla każdego kąta $\\theta > 0$ widoczna jest również silna linia na pierwotnej długości fali $\\lambda_0$?",
    "options": [
      {
        "text": "Pochodzi ona od rozpraszania fotonów na elektronach silnie związanych, które reagują z całym ciężkim atomem tarczy w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Gdy w miejsce masy elektronu $m_0$ wstawimy tysiące razy większą masę całego atomu $M$, otrzymujemy $\\Delta\\lambda \\approx 0$.",
        "isCorrect": true
      },
      {
        "text": "Pochodzi ona od fotonów, które w zderzeniu ze swobodnym elektronem zwiększyły swoją energię kosztem spinu tego jądra w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Wynika ona z faktu, że połowa fotonów w wiązce rentgenowskiej posiada niezerową masę spoczynkową i nie niesie pędu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Przesunięta linia $\\lambda' = \\lambda_0 + \\lambda_C(1-\\cos\\theta)$ powstaje przy rozproszeniu na elektronach słabo związanych (traktowanych jako swobodne, masa $m_0$). Jeśli jednak foton rozprasza się na elektronie silnie związanym z jądrem, odrzut przejmuje cały atom o masie $M \\gg m_0$, więc efektywna długość komptonowska $h/(Mc)$ jest znikoma i $\\Delta\\lambda \\approx 0$.",
    "id": 312
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Jak w komorze pęcherzykowej umieszczonej w polu magnetycznym $B$ (EFW1 s. 28) rozpoznaje się proces kreacji pary elektron–pozyton przez wysokoenergetyczny foton $\\gamma$?",
    "options": [
      {
        "text": "Sam foton nie zostawia śladu, a z punktu kreacji wychodzą dwa tory zakrzywione przez pole $B$ w przeciwne strony.",
        "isCorrect": true
      },
      {
        "text": "Przeciwny kierunek zakrzywienia torów wynika z jednakowej masy oraz przeciwnego znaku ładunku elektronu i pozytonu.",
        "isCorrect": true
      },
      {
        "text": "Foton zostawia gruby prostoliniowy ślad pęcherzyków, który rozdwaja się na dwa proste tory niewrażliwe na pole $B$.",
        "isCorrect": false
      },
      {
        "text": "Oba powstałe tory zakrzywiają się w tę samą stronę, ponieważ elektron i pozyton mają identyczny znak ładunku.",
        "isCorrect": false
      }
    ],
    "explanation": "Foton jako cząstka elektrycznie obojętna nie jonizuje ośrodka i nie zostawia śladu w komorze pęcherzykowej. W punkcie kreacji pary w polu jądra pojawiają się nagle dwa spiralne ślady naładowanych cząstek ($e^-$ i $e^+$), które pod wpływem siły Lorentza w polu magnetycznym $\\vec{B}$ skręcają w przeciwne strony.",
    "id": 313
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "W doświadczeniu Davissona-Germera (EFW1 s. 30) elektrony przyspieszane napięciem $U = 54\\text{ V}$ padały na monokryształ niklu, dając wyraźne maksimum dyfrakcyjne pod kątem $\\theta = 50^\\circ$. Co potwierdził ten wynik?",
    "options": [
      {
        "text": "Długość fali wyznaczona z dyfrakcji na sieci Ni ($0{,}165\\text{ nm}$) zgadzała się ze wzorem de Broglie'a $\\lambda = h/p$.",
        "isCorrect": true
      },
      {
        "text": "Doświadczenie to stanowiło pierwszy bezpośredni dowód eksperymentalny na falową naturę badanych cząstek materialnych w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Wykazano, że elektrony przyspieszone napięciem $54\\text{ V}$ zamieniają się wewnątrz niklu w monochromatyczne fotony X w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Kąt maksimum dyfrakcyjnego nie zależał w ogóle od napięcia przyspieszającego $U$ ani od wartości pędu elektronów w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla $U = 54\\text{ V}$ energia kinetyczna elektronów wynosi $E_k = 54\\text{ eV}$, co ze wzoru de Broglie'a $\\lambda = h/\\sqrt{2m_e eU}$ daje $\\lambda = 0{,}167\\text{ nm}$, w znakomitej zgodności z wartością $\\lambda = 0{,}165\\text{ nm}$ wyznaczoną z maksimum interferencyjnego odbicia od płaszczyzn atomowych kryształu niklu pod kątem $50^\\circ$.",
    "id": 314
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Jakie przesłanki doświadczalne na początku XX wieku wskazywały na złożoną strukturę wewnętrzną atomów i jak zweryfikowano wczesne modele Thomsona oraz Rutherforda (EFW1 s. 32–33)?",
    "options": [
      {
        "text": "O istnieniu struktury wewnętrznej świadczyły dyskretne widma liniowe, wartościowość oraz własności elektryczne w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Odbicia cząstek $\\alpha$ pod dużymi kątami od folii złota obaliły model Thomsona na rzecz małego jądra Rutherforda.",
        "isCorrect": true
      },
      {
        "text": "Model planetarny Rutherforda był w pełni stabilny klasycznie, bo krążący elektron nie doznawał przyspieszenia w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W modelu Thomsona cały ładunek ujemny skupiony był w centralnym jądrze, a protony tworzyły rozmyte ciasto wokół w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na strukturę wewnętrzną atomu wskazywały wielość pierwiastków, ich wartościowość, własności elektryczne/magnetyczne oraz dyskretne widma liniowe. Model „ciasta z rodzynkami” Thomsona został sfalsyfikowany przez rozpraszanie cząstek $\\alpha$ na złotej folii (Rutherford), natomiast model planetarny Rutherforda był klasycznie niestabilny, bo krążący z przyspieszeniem dośrodkowym elektron musiałby promieniować falę EM i spaść na jądro.",
    "id": 315
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które zależności poprawnie opisują energię kinetyczną $E_k$, potencjalną $E_p$ oraz całkowitą $E_n = E_k + E_p$ elektronu na $n$-tej orbicie w modelu Bohra atomu wodoru (EFW1 s. 35)?",
    "options": [
      {
        "text": "Energia kinetyczna to $E_k = +e^2/(8\\pi\\varepsilon_0 r_n)$, a potencjalna $E_p = -e^2/(4\\pi\\varepsilon_0 r_n) = -2E_k$.",
        "isCorrect": true
      },
      {
        "text": "Energia całkowita jest ujemna i równa co do wartości bezwzględnej energii kinetycznej: $E_n = -E_k = E_p / 2$.",
        "isCorrect": true
      },
      {
        "text": "Wraz z przejściem elektronu na wyższą orbitę ($n$ rośnie) zarówno energia całkowita $E_n$, jak i kinetyczna $E_k$ rosną.",
        "isCorrect": false
      },
      {
        "text": "Energia potencjalna elektronu w polu jądra jest zawsze dodatnia i dokładnie dwa razy mniejsza od energii kinetycznej.",
        "isCorrect": false
      }
    ],
    "explanation": "Z warunku równowagi siły dośrodkowej i kulombowskiej $\\frac{mv^2}{r_n} = \\frac{e^2}{4\\pi\\varepsilon_0 r_n^2}$ wynika, że $E_k = \\frac{1}{2}mv^2 = \\frac{e^2}{8\\pi\\varepsilon_0 r_n} > 0$, natomiast energia potencjalna $E_p = -\\frac{e^2}{4\\pi\\varepsilon_0 r_n} = -2E_k < 0$. Stąd $E_n = E_k + E_p = -E_k = -\\frac{13{,}6\\text{ eV}}{n^2}$. Gdy $n$ rośnie, $E_n$ oraz $E_p$ rosną (stają się mniej ujemne), ale energia kinetyczna $E_k$ MALEJE!",
    "id": 316
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "Które z poniższych stwierdzeń poprawnie opisują długofalowe i krótkofalowe granice serii widmowych wodoru (Lymana, Balmera, Paschena; EFW1 s. 36)?",
    "options": [
      {
        "text": "Najdłuższa fala w serii Lymana ($n=2 \\to 1$, linia $K_\\alpha$) ma $122\\text{ nm}$, a granica serii to ok. $91\\text{ nm}$.",
        "isCorrect": true
      },
      {
        "text": "Najdłuższa fala w serii Balmera ($n=3 \\to 2$, czerwona linia $L_\\alpha$) ma długość fali równą około $656\\text{ nm}$.",
        "isCorrect": true
      },
      {
        "text": "Wszystkie linie serii Lymana ($n \\to 1$) leżą w podczerwieni, a serie Balmera i Paschena w twardym nadfiolecie UV w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Krótkofalowa granica danej serii odpowiada przejściu elektronu między dwiema bezpośrednio sąsiadującymi orbitami w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W danej serii widmowej najmniejszą energię (czyli NAJDŁUŻSZĄ falę) ma przejście z najbliższego wyższego poziomu: dla serii Lymana ($2\\to 1$) $\\Delta E = 10{,}2\\text{ eV}$ ($\\lambda \\approx 122\\text{ nm}$, UV), dla serii Balmera ($3\\to 2$) $\\Delta E = 1{,}89\\text{ eV}$ ($\\lambda \\approx 656\\text{ nm}$, światło widzialne), dla Paschena ($4\\to 3$) $\\lambda \\approx 1875\\text{ nm}$ (IR). Krótkofalowa granica serii odpowiada przejściu z $n = \\infty$.",
    "id": 317
  },
  {
    "category": "1. Mechanika kwantowa I — podstawy i model Bohra",
    "text": "W jaki sposób model Bohra stosuje się do tzw. jonów wodoropodobnych (np. $\\text{He}^+$ o $Z=2$ lub $\\text{Li}^{2+}$ o $Z=3$) posiadających tylko jeden elektron (EFW1 s. 38)?",
    "options": [
      {
        "text": "Promień $n$-tej orbity maleje z $Z$ jak $r_n = a_0 n^2 / Z$, a energia wiązania rośnie jak $E_n = -13{,}6 Z^2 / n^2\\text{ eV}$.",
        "isCorrect": true
      },
      {
        "text": "Energia jonizacji jonu $\\text{He}^+$ ($Z=2$) z poziomu podstawowego $n=1$ jest czterokrotnie większa niż dla atomu wodoru w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Model Bohra daje poprawne wyniki dla neutralnego atomu helu ($\\text{He}$) oraz litu ($\\text{Li}$) ze wszystkimi elektronami w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Wraz ze wzrostem liczby atomowej $Z$ jonu wodoropodobnego promień pierwszej orbity $r_1$ rośnie proporcjonalnie do $Z^2$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla układu jednoelektronowego z jądrem o ładunku $+Ze$ siła kulombowska jest $Z$ razy większa, co po podstawieniu do równań Bohra daje $r_n = \\frac{a_0 n^2}{Z}$ (silniej przyciągany elektron krąży bliżej jądra) oraz $E_n = -\\frac{Z^2 E_0}{n^2}$. Dla $\\text{He}^+$ ($Z=2$) energia stanu podstawowego wynosi więc $-4 \\cdot 13{,}6\\text{ eV} = -54{,}4\\text{ eV}$.",
    "id": 318
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Porównaj rolę stałej Plancka oraz jednostek energii po obu stronach równania Schrödingera $i\\hbar \\frac{\\partial \\Psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\nabla^2 \\Psi + V\\Psi$ (EFW2 s. 2–4):",
    "options": [
      {
        "text": "Operator $i\\hbar \\frac{\\partial}{\\partial t}$ dla stanu $\\Psi \\propto e^{-iEt/\\hbar}$ daje po zróżniczkowaniu dokładnie $E\\Psi$.",
        "isCorrect": true
      },
      {
        "text": "Składnik $-\\frac{\\hbar^2}{2m}\\nabla^2 \\Psi$ odpowiada za energię kinetyczną, a $V\\Psi$ za energię potencjalną cząstki.",
        "isCorrect": true
      },
      {
        "text": "Jednostka urojona $i$ w równaniu sprawia, że energia całkowita $E$ w stanie stacjonarnym jest liczbą czysto urojoną w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Operator Laplace'a $\\nabla^2$ jest operatorem różniczkowym pierwszego rzędu względem czasu $t$ oraz położenia $x$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla stanu stacjonarnego $\\Psi(\\vec{r},t) = \\psi(\\vec{r})e^{-iEt/\\hbar}$ pochodna czasowa wynosi $\\frac{\\partial\\Psi}{\\partial t} = -\\frac{iE}{\\hbar}\\Psi$, więc mnożąc przez $i\\hbar$ (gdzie $i(-i) = 1$) otrzymujemy po lewej stronie rzeczywistą energię całkowitą $E\\Psi$. Po prawej stronie $-\\frac{\\hbar^2}{2m}\\nabla^2$ to operator energii kinetycznej ($\\hat{p}^2/(2m)$), a $V$ to energia potencjalna.",
    "id": 319
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń poprawnie porównują interpretację natężenia klasycznej fali świetlnej oraz kwantowej funkcji falowej $\\Psi(\\vec{r},t)$ według Maxa Borna (EFW2 s. 5)?",
    "options": [
      {
        "text": "W optyce falowej natężenie światła jest proporcjonalne do kwadratu amplitudy pola elektrycznego: $I(\\vec{r}) \\propto E(\\vec{r})^2$.",
        "isCorrect": true
      },
      {
        "text": "W mechanice kwantowej gęstość prawdopodobieństwa wynosi $\\rho(\\vec{r},t) = \\Psi^*(\\vec{r},t)\\Psi(\\vec{r},t) = |\\Psi(\\vec{r},t)|^2$.",
        "isCorrect": true
      },
      {
        "text": "Prawdopodobieństwo znalezienia cząstki w odcinku $dx$ wyraża się bezpośrednio przez samą funkcję $\\Psi(x,t)\\,dx$ bez modułu w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Ponieważ funkcja falowa $\\Psi$ jest zespolona, gęstość prawdopodobieństwa $\\rho = \\Psi^*\\Psi$ również ma niezerową część urojoną w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Przez analogię do optyki, gdzie gęstość fotonów (natężenie $I$) jest proporcjonalna do kwadratu amplitudy pola $E^2$, Max Born podał interpretację statystyczną: gęstość prawdopodobieństwa znalezienia cząstki w punkcie $\\vec{r}$ jest rzeczywista i nieujemna oraz wynosi $\\rho = \\Psi^*\\Psi = |\\Psi|^2$, a prawdopodobieństwo dla elementu $dx$ to $dP = |\\Psi(x,t)|^2\\,dx$.",
    "id": 320
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Na wykładzie (EFW2 s. 6) przedstawiono superpozycję dwóch fal $\\psi(x) = \\sin(2\\pi x) + \\sin(2{,}5\\pi x)$ jako wstęp do pojęcia pakietu falowego. Co pokazuje ten przykład?",
    "options": [
      {
        "text": "Złożenie fal o różnych długościach fali daje dudnienia, czyli obszary wzmocnień i wygaszeń amplitudy w przestrzeni w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Dodanie bardzo wielu fal harmonicznych o ciągłym zakresie liczb falowych $k$ pozwala zlokalizować pakiet w jednym miejscu.",
        "isCorrect": true
      },
      {
        "text": "Pojedyncza fala sinusoidalna $\\sin(2\\pi x)$ opisuje cząstkę idealnie zlokalizowaną w jednym punkcie przestrzeni $x_0$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Superpozycja dwóch fal harmonicznych o różnych częstościach jest zabroniona, bo równanie Schrödingera jest nieliniowe.",
        "isCorrect": false
      }
    ],
    "explanation": "Pojedyncza fala płaska lub sinusoidalna rozciąga się w całej przestrzeni od $-\\infty$ do $+\\infty$ ($\\Delta x = \\infty$). Złożenie dwóch fal o zbliżonych liczbach falowych daje dudnienia przestrzenne, a złożenie (całka Fouriera) bardzo wielu fal o pewnym rozrzucie $\\Delta k = \\Delta p/\\hbar$ tworzy zlokalizowany w przestrzeni pakiet falowy o skończonej szerokości $\\Delta x$.",
    "id": 321
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które z poniższych funkcji NIE mogą reprezentować fizycznie poprawnej funkcji falowej cząstki w skończonym potencjale na całej osi rzeczywistej $x \\in (-\\infty, +\\infty)$ (EFW2 s. 7)?",
    "options": [
      {
        "text": "Funkcja $\\psi(x) = A e^{+x^2}$, ponieważ rozbiega się do nieskończoności dla $x \\to \\pm\\infty$ i nie jest normalizowalna.",
        "isCorrect": true
      },
      {
        "text": "Funkcja mająca skokową nieciągłość wartości w punkcie $x_0$, gdyż jej pochodna $\\partial\\psi/\\partial x$ nie jest tam ciągła.",
        "isCorrect": true
      },
      {
        "text": "Funkcja Gaussa $\\psi(x) = A e^{-x^2/(2\\sigma^2)}$, która jest wszędzie gładka, jednowartościowa i szybko maleje do zera w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Zespolona funkcja postaci $\\psi(x) = A e^{-\\alpha x^2} e^{ikx}$ ($\\alpha > 0$), której moduł jest całkowalny z kwadratem w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Poprawna funkcja falowa dla skończonego potencjału musi być wszędzie skończona, jednowartościowa, ciągła wraz z pierwszą pochodną $\\partial\\psi/\\partial x$ oraz całkowalna z kwadratem ($\\psi(x) \\to 0$ dla $x \\to \\pm\\infty$). Funkcja $e^{+x^2}$ rośnie nieograniczenie, a funkcja ze skokiem łamie warunek ciągłości.",
    "id": 322
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Na wykładzie (EFW2 s. 9) oprócz relacji $\\Delta x \\Delta p_x \\ge \\hbar/2$ oraz $\\Delta E \\Delta t \\ge \\hbar/2$ podano inne pary wielkości podlegające zasadzie nieoznaczoności. Które zestawienia są poprawne?",
    "options": [
      {
        "text": "Moment pędu $L$ oraz kąt obrotu $\\theta$, a także moment bezwładności $I$ oraz prędkość kątowa obrotu $\\omega$.",
        "isCorrect": true
      },
      {
        "text": "Składowa pędu wzdłuż osi $x$ ($p_x$) oraz odpowiadająca jej współrzędna położenia wzdłuż tej samej osi ($x$).",
        "isCorrect": true
      },
      {
        "text": "Składowa pędu wzdłuż osi $x$ ($p_x$) oraz prostopadła do niej współrzędna położenia wzdłuż osi $y$ albo osi $z$.",
        "isCorrect": false
      },
      {
        "text": "Masa spoczynkowa elektronu $m_e$ oraz dokładna wartość jego ładunku elementarnego $e$ w polu zewnętrznym.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW2 s. 9 zasadzie nieoznaczoności podlegają wielkości kanonicznie sprzężone: $(x, p_x)$, $(E, t)$, moment pędu i kąt $(L, \\theta)$ oraz $(I, \\omega)$. Zasada nieoznaczoności NIE ogranicza natomiast jednoczesnego pomiaru pędu i położenia dla różnych osi (np. $p_x$ oraz $y$ można zmierzyć jednocześnie z dowolną dokładnością).",
    "id": 323
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Na wykładzie (EFW2 s. 9) oszacowano z zasady nieoznaczoności $\\Delta x \\ge \\hbar/(2\\Delta p_x)$ nieoznaczoność położenia dla elektronu w atomie oraz dla makroskopowej kulki. Które wnioski są prawdziwe?",
    "options": [
      {
        "text": "Dla elektronu w atomie nieoznaczoność położenia $\\Delta x$ jest porównywalna z rozmiarem samego atomu ($\\sim 10^{-10}\\text{ m}$).",
        "isCorrect": true
      },
      {
        "text": "Dla ciała makroskopowego graniczna nieoznaczoność $\\Delta x \\sim 10^{-36}\\text{ m}$ jest zupełnie niemierzalna eksperymentalnie.",
        "isCorrect": true
      },
      {
        "text": "Dla elektronu w atomie zasada nieoznaczoności pozwala wyznaczyć klasyczny tor kołowy z dokładnością do $10^{-20}\\text{ m}$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dla obiektów o dużej masie nieoznaczoność położenia $\\Delta x$ rośnie proporcjonalnie do kwadratu ich masy spoczynkowej w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Mała masa elektronu sprawia, że przy typowych prędkościach atomowych $\\Delta x \\sim \\hbar/(m_e \\Delta v) \\sim 10^{-10}\\text{ m}$, co odpowiada średnicy atomu i wyklucza istnienie klasycznego toru (orbity). Dla obiektów makroskopowych duży pęd oznacza $\\Delta x$ rzędu $10^{-36}\\text{ m}$, czyli wartość całkowicie niemierzalną.",
    "id": 324
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Jakie jest znaczenie wzoru Eulera $e^{ikx} = \\cos(kx) + i\\sin(kx)$ przy zapisie funkcji falowej cząstki swobodnej $\\psi(x) = A e^{ikx} + B e^{-ikx}$ (EFW2 s. 12)?",
    "options": [
      {
        "text": "Pokazuje, że zespolone fale biegnące $e^{\\pm ikx}$ są liniowymi kombinacjami rzeczywistych rozwiązań $\\sin(kx)$ i $\\cos(kx)$.",
        "isCorrect": true
      },
      {
        "text": "Dla pojedynczej fali biegnącej $A e^{i(kx-\\omega t)}$ gęstość prawdopodobieństwa $|\\Psi|^2 = |A|^2$ jest stała w przestrzeni.",
        "isCorrect": true
      },
      {
        "text": "Dowodzi, że cząstka swobodna w przestrzeni bez potencjału może przyjmować wyłącznie ujemne i dyskretne wartości energii w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Oznacza, że funkcja $e^{ikx}$ zeruje się na granicach dowolnego skończonego przedziału bez składnika odbitego $e^{-ikx}$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Równanie cząstki swobodnej $\\psi'' + k^2\\psi = 0$ ma tę samą postać co równanie klasycznego oscylatora harmonicznego. Jego ogólne rozwiązanie można zapisać za pomocą funkcji $\\sin(kx)$ i $\\cos(kx)$ albo równoważnie (dzięki wzorowi Eulera $e^{\\pm ikx} = \\cos kx \\pm i\\sin kx$) jako superpozycję fali biegnącej w prawo ($Ae^{ikx}$) i w lewo ($Be^{-ikx}$).",
    "id": 325
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Jak wyznacza się stałą normalizacji $A$ dla funkcji falowej $\\psi_n(x) = A \\sin(n\\pi x / L)$ cząstki w jednowymiarowej nieskończonej studni potencjału o szerokości $L$ (EFW2 s. 14)?",
    "options": [
      {
        "text": "Z warunku $\\int_0^L |\\psi_n(x)|^2\\,dx = 1$, co przy średniej z $\\sin^2$ równej $1/2$ daje $A^2 L / 2 = 1$, czyli $A = \\sqrt{2/L}$.",
        "isCorrect": true
      },
      {
        "text": "Stała normalizacji $A = \\sqrt{2/L}$ ma wymiar $\\text{m}^{-1/2}$ i nie zależy od numeru stanu kwantowego $n = 1, 2, 3, \\dots$.",
        "isCorrect": true
      },
      {
        "text": "Stała normalizacji rośnie liniowo wraz z liczbą kwantową $n$, ponieważ dla wyższych stanów rośnie liczba półfal w studni w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Z warunku $\\int_0^L \\psi_n(x)\\,dx = 1$ bez podnoszenia funkcji falowej do kwadratu, co dla parzystych $n$ daje $A = 0$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ poza przedziałem $[0, L]$ funkcja falowa jest równa zeru, warunek normalizacji przyjmuje postać $\\int_0^L A^2 \\sin^2(n\\pi x/L)\\,dx = 1$. Całka z $\\sin^2(n\\pi x/L)$ po całkowitej liczbie półokresów na odcinku $L$ wynosi zawsze $L/2$ niezależnie od $n$, skąd $A = \\sqrt{2/L}$.",
    "id": 326
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Porównaj rozkład gęstości prawdopodobieństwa $|\\psi_2(x)|^2 = \\frac{2}{L}\\sin^2(2\\pi x / L)$ w pierwszym stanie wzbudzonym ($n=2$) nieskończonej studni potencjału $[0, L]$ z przewidywaniami klasycznymi (EFW2 s. 15):",
    "options": [
      {
        "text": "W stanie $n=2$ cząstka posiada dwa symetryczne maksima prawdopodobieństwa w punktach $x = L/4$ oraz $x = 3L/4$.",
        "isCorrect": true
      },
      {
        "text": "W samym środku studni ($x = L/2$) występuje węzeł funkcji falowej, więc gęstość prawdopodobieństwa wynosi tam zero.",
        "isCorrect": true
      },
      {
        "text": "Zgodnie z mechaniką kwantową w stanie $n=2$ gęstość prawdopodobieństwa jest idealnie stała w całej szerokości studni.",
        "isCorrect": false
      },
      {
        "text": "W stanie $n=2$ jedyne maksimum gęstości prawdopodobieństwa znajduje się dokładnie na ściankach studni $x=0$ i $x=L$.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla $n=2$ funkcja $\\psi_2(x) = \\sqrt{2/L}\\sin(2\\pi x/L)$ mieści w studni pełną długość fali (dwie półfale). Zeruje się na ściankach ($x=0, L$) oraz w środku studni ($x=L/2$, węzeł wewnętrzny), a jej kwadrat $|\\psi_2(x)|^2$ osiąga dwa maksima w $x = L/4$ i $x = 3L/4$. Klasycznie cząstka odbijająca się ze stałą prędkością miałaby stały rozkład $1/L$.",
    "id": 327
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "W jakich granicach kwantowy opis cząstki w jednowymiarowej nieskończonej studni potencjału zbliża się do obrazu klasycznego (zasada korespondencji, EFW2 s. 13–15)?",
    "options": [
      {
        "text": "Dla bardzo dużych liczb kwantowych $n \\gg 1$, gdy gęsto rozmieszczone maksima $|\\psi_n(x)|^2$ zlewają się w średnią $1/L$.",
        "isCorrect": true
      },
      {
        "text": "Gdy szerokość studni $L$ i masa $m$ są makroskopowe, przez co względne odstępy poziomów $\\Delta E / E_n$ dążą do zera w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W stanie podstawowym $n=1$ dla bardzo wąskiej studni ($L \\to 0$), gdyż wtedy energia punktu zerowego $E_1$ całkiem znika w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dla ujemnych wartości liczby kwantowej $n$, dla których cząstka swobodnie opuszcza nieskończoną studnię potencjału w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla $n \\to \\infty$ oscylacje $\\sin^2(n\\pi x/L)$ stają się tak gęste, że każdy przyrząd o skończonej rozdzielczości rejestruje wartość uśrednioną $\\langle|\\psi_n|^2\\rangle = \\frac{2}{L}\\cdot \\frac{1}{2} = \\frac{1}{L}$, identyczną z rozkładem klasycznym, a względna różnica energii sąsiednich stanów $(E_{n+1}-E_n)/E_n \\approx 2/n \\to 0$.",
    "id": 328
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Przeanalizuj dokładny opis funkcji falowej w trzech obszarach prostokątnej bariery potencjału ($V(x) = V_0$ dla $0 < x < L$, zero poza nią) dla cząstki o energii $E < V_0$ padającej z lewej strony (EFW2 s. 17–18):",
    "options": [
      {
        "text": "W obszarze I ($x < 0$) funkcja falowa $\\psi_I = A e^{ikx} + B e^{-ikx}$ jest sumą fali padającej oraz fali odbitej.",
        "isCorrect": true
      },
      {
        "text": "Wewnątrz bariery (obszar II, $0 < x < L$) rozwiązanie ma postać zanikającą $\\psi_{II} = C e^{-\\kappa x} + D e^{+\\kappa x}$.",
        "isCorrect": true
      },
      {
        "text": "Wewnątrz bariery dla $E < V_0$ funkcja falowa jest czysto zero w każdym punkcie, bo pęd klasyczny jest tam urojony w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W obszarze III ($x > L$, za barierą) amplituda fali przeszłej $F e^{ikx}$ ma długość fali większą niż w obszarze I.",
        "isCorrect": false
      }
    ],
    "explanation": "W obszarze I ($V=0$) mamy falę padającą $Ae^{ikx}$ i odbitą $Be^{-ikx}$ o $k=\\sqrt{2mE}/\\hbar$. W barierze (obszar II, $V=V_0 > E$) równanie $\\psi'' - \\kappa^2\\psi = 0$ (gdzie $\\kappa = \\sqrt{2m(V_0-E)}/\\hbar$) ma rozwiązania rzeczywiste wykładnicze $Ce^{-\\kappa x} + De^{\\kappa x}$. W obszarze III ($V=0$) biegnie fala przeszła $Fe^{ikx}$ o dokładnie tym samym wektorze falowym $k$ (i tej samej energii $E$) co fala padająca!",
    "id": 329
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "We wzorze na współczynnik transmisji przez szeroką barierę potencjału $T \\approx 16\\frac{E}{V_0}(1 - \\frac{E}{V_0})e^{-2\\kappa L}$ występuje współczynnik zaniku $\\kappa = \\sqrt{2m(V_0 - E)}/\\hbar$. Jak zmieni się wykładnik $2\\kappa L$, jeśli zarówno masa cząstki $m$, jak i deficyt energii $(V_0 - E)$ wzrosną dwukrotnie?",
    "options": [
      {
        "text": "Współczynnik $\\kappa$ wzrośnie dwukrotnie, więc wykładnik $2\\kappa L$ również podwoi się, a transmisja $T$ gwałtownie spadnie.",
        "isCorrect": true
      },
      {
        "text": "Czynnik eksponencjalny $e^{-2\\kappa L}$ zmieni się do czwartej potęgi swojej pierwotnej wartości: $(e^{-2\\kappa_0 L})^2$.",
        "isCorrect": true
      },
      {
        "text": "Współczynnik $\\kappa$ wzrośnie czterokrotnie, ponieważ masa i energia występują pod pierwiastkiem w drugich potęgach w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Współczynnik transmisji $T$ wzrośnie dwukrotnie, gdyż cięższe cząstki mają większy pęd i łatwiej przebijają barierę w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ $\\kappa = \\sqrt{2m(V_0 - E)}/\\hbar$, dwukrotny wzrost masy ($m' = 2m$) oraz dwukrotny wzrost różnicy energii ($V_0 - E' = 2(V_0 - E)$) zwiększa wyrażenie pod pierwiastkiem $2 \\cdot 2 = 4$ razy, a więc $\\kappa' = \\sqrt{4}\\,\\kappa = 2\\kappa$. Wykładnik $2\\kappa L$ rośnie dwukrotnie, co zmniejsza czynnik wykładniczy z $e^{-2\\kappa L}$ do $(e^{-2\\kappa L})^2$.",
    "id": 330
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które szczegóły dotyczące działania skaningowego mikroskopu tunelowego (STM) oraz obrazowania powierzchni omówiono na wykładzie (EFW2 s. 19)?",
    "options": [
      {
        "text": "Prąd tunelowy między igłą a powierzchnią zależy eksponencjalnie od szerokości szczeliny: $I \\propto e^{-2\\kappa \\Delta x}$.",
        "isCorrect": true
      },
      {
        "text": "Metoda ta pozwala odwzorować pojedyncze atomy, np. rekonstrukcję powierzchni $\\text{Au (100)}$ lub $\\text{Si (111)}$.",
        "isCorrect": true
      },
      {
        "text": "Aby popłynął prąd w mikroskopie STM, metalowa igła pomiarowa musi fizycznie szorować po powierzchni badanej próbki w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Mikroskop STM wykorzystuje soczewki szklane do ogniskowania fotonów rentgenowskich wybitych z powierzchni izolatora w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W mikroskopie STM ostrze igły znajduje się w odległości kilku angstremów nad przewodzącą próbką, a barierą potencjału jest próżnia (lub powietrze) między nimi. Dzięki wykładniczej zależności prądu tunelowego od odległości ($I \\propto e^{-2\\kappa \\Delta x}$) zmiana odległości o ułamek rozmiaru atomu zmienia prąd wielokrotnie, co pozwala obrazować układ atomów, np. na powierzchniach $\\text{Au (100)}$ i $\\text{Si (111)}$.",
    "id": 331
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Dlaczego przewody wykonane z aluminium mogą przewodzić prąd elektryczny w punktach styku (złączach), mimo że aluminium natychmiast pokrywa się na powietrzu warstwą izolującego tlenku $\\text{Al}_2\\text{O}_3$ (EFW2 s. 19)?",
    "options": [
      {
        "text": "Naturalna warstwa tlenku glinu jest bardzo cienka (kilka nanometrów), więc elektrony mogą przez nią przetunelować.",
        "isCorrect": true
      },
      {
        "text": "Jest to przykład kwantowego tunelowania elektronów przez cienką barierę potencjału utworzoną przez dielektryk.",
        "isCorrect": true
      },
      {
        "text": "Tlenek glinu $\\text{Al}_2\\text{O}_3$ jest w temperaturze pokojowej nadprzewodnikiem pierwszego rodzaju o zerowym oporze.",
        "isCorrect": false
      },
      {
        "text": "Przepływ prądu przez warstwę tlenku zachodzi wyłącznie dzięki kreacji par elektron–pozyton przy napięciu $1{,}5\\text{ V}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW2 s. 19 jako pierwszy praktyczny przykład tunelowania podano tunelowanie elektronów przez cienką warstwę tlenku pokrywającą metal (np. w złączach aluminiowych). Klasycznie warstwa izolatora całkowicie zablokowałaby prąd, ale przy grubości rzędu nanometrów elektrony przewodnictwa przenikają przez nią dzięki zjawisku tunelowemu.",
    "id": 332
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Porównaj trzy filary interpretacji kopenhaskiej mechaniki kwantowej (Heisenberg, Bohr, Born; EFW2 s. 10) z deterministyczną mechaniką klasyczną:",
    "options": [
      {
        "text": "Przed wykonaniem pomiaru układ kwantowy opisuje superpozycja możliwości, a sam pomiar wybiera konkretny wynik.",
        "isCorrect": true
      },
      {
        "text": "Zgodnie z zasadą komplementarności Bohra aspekt falowy i korpuskularny uzupełniają się, ale nie występują jednocześnie.",
        "isCorrect": true
      },
      {
        "text": "Interpretacja kopenhaska zakłada, że funkcja falowa opisuje jedynie naszą niewiedzę o dokładnym klasycznym torze cząstki.",
        "isCorrect": false
      },
      {
        "text": "Max Born wykazał, że kwadrat funkcji falowej $|\\Psi|^2$ opisuje rzeczywistą gęstość masy elektronu rozmytego w przestrzeni.",
        "isCorrect": false
      }
    ],
    "explanation": "Interpretacja kopenhaska (EFW2 s. 10) opiera się na zasadzie nieoznaczoności Heisenberga, zasadzie komplementarności Bohra oraz statystycznej interpretacji funkcji falowej Borna. Głosi ona, że fizyka dotyczy wyłącznie wyników pomiarów, a sam akt pomiaru redukuje rozkład prawdopodobieństwa do jednego wyniku (w przeciwieństwie do teorii zmiennych ukrytych np. de Broglie'a-Bohma).",
    "id": 333
  },
  {
    "category": "2. Mechanika kwantowa II — równanie Schrödingera i tunelowanie",
    "text": "Które ze stwierdzeń są prawdziwe dla cząstki o energii $E$ padającej na barierę potencjału o wysokości $V_0$ w przypadku, gdy $E > V_0$ (EFW2 s. 18)?",
    "options": [
      {
        "text": "W przeciwieństwie do mechaniki klasycznej istnieje niezerowe prawdopodobieństwo odbicia cząstki od progu bariery ($T < 1$).",
        "isCorrect": true
      },
      {
        "text": "Na wykresie $T(E/V_0)$ powyżej $E = V_0$ współczynnik transmisji oscyluje, osiągając $T = 1$ tylko dla wybranych energii.",
        "isCorrect": true
      },
      {
        "text": "Dla każdej energii $E > V_0$ współczynnik transmisji wynosi dokładnie $T = 1$, a współczynnik odbicia jest równy zeru w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dla $E > V_0$ cząstka w ogóle nie może wejść w obszar bariery i ulega całkowitemu odbiciu jak od nieskończonej ściany.",
        "isCorrect": false
      }
    ],
    "explanation": "Z wykresu i wniosków na slajdzie EFW2 s. 18 wynika ważna własność falowa: nawet gdy energia cząstki przewyższa barierę ($E > V_0$), cząstka może się od niej odbić ($T < 1$, odbicie nadbarierowe na skutek skoku liczby falowej na granicach bariery). Transmisja osiąga $T = 1$ (rezonans) tylko wtedy, gdy na szerokości bariery $L$ mieści się całkowita liczba półfal.",
    "id": 334
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "W wyniku separacji zmiennych sferycznych $\\Psi(r,\\theta,\\varphi) = R(r)\\Theta(\\theta)\\Phi(\\varphi)$ w równaniu Schrödingera dla atomu wodoru otrzymujemy trzy równania różniczkowe zwyczajne (EFW3 s. 2–3). Które przyporządkowania są poprawne?",
    "options": [
      {
        "text": "Równanie radialne dla $R(r)$ jest stowarzyszonym równaniem Laguerre'a, a jego rozwiązania zawierają wielomiany Laguerre'a.",
        "isCorrect": true
      },
      {
        "text": "Równanie kątowe dla $\\Theta(\\theta)$ to stowarzyszone równanie Legendre'a, a dla $\\Phi(\\varphi)$ to równanie oscylatora.",
        "isCorrect": true
      },
      {
        "text": "Liczby kwantowe $n, l, m_l$ wprowadza się do rozwiązania jako dowolne liczby rzeczywiste niezależne od warunków brzegowych.",
        "isCorrect": false
      },
      {
        "text": "Część kątowa $Y_{lm_l}(\\theta,\\varphi)$ zależy silnie od ładunku jądra $Z$, masy elektronu oraz głównej liczby kwantowej $n$.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW3 s. 3 separacja zmiennych we współrzędnych sferycznych daje trzy równania: azymutalne dla $\\Phi(\\varphi)$ (równanie oscylatora harmonicznego, rozwiązania $e^{im_l\\varphi}$), kątowe dla $\\Theta(\\theta)$ (stowarzyszone równanie Legendre'a) oraz radialne dla $R_{nl}(r)$ (stowarzyszone równanie Laguerre'a). Harmoniki sferyczne $Y_{lm_l}(\\theta,\\varphi) = \\Theta(\\theta)\\Phi(\\varphi)$ zależą tylko od $l$ i $m_l$.",
    "id": 335
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń poprawnie opisują budowę radialnej części funkcji falowej $R_{nl}(r)$ w atomie wodoru (EFW3 s. 6–7)?",
    "options": [
      {
        "text": "Zawiera ona czynnik potęgowy $r^l$, wielomian Laguerre'a stopnia $(n - l - 1)$ oraz czynnik wykładniczy $e^{-r/(n a_0)}$.",
        "isCorrect": true
      },
      {
        "text": "Dla wszystkich stanów o $l > 0$ (orbitale $p, d, f, \\dots$) funkcja falowa w samym środku atomu ($r = 0$) jest równa zeru.",
        "isCorrect": true
      },
      {
        "text": "Dla stanów typu $s$ ($l = 0$) czynnik $r^l$ również zeruje się w punkcie $r = 0$, więc elektron nigdy nie bywa w jądrze w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Liczba dodatnich miejsc zerowych (węzłów radialnych) wielomianu w $R_{nl}(r)$ jest równa dokładnie $n + l + 1$ w całej objętości.",
        "isCorrect": false
      }
    ],
    "explanation": "Ze wzoru na slajdzie EFW3 s. 6 funkcja radialna ma postać $R_{nl}(r) \\propto r^l \\cdot L_{n-l-1}^{2l+1} \\cdot e^{-r/(n a_0)}$. Dla $l = 0$ (orbitale $s$) czynnik $r^0 = 1$, dzięki czemu $R_{n0}(0) \\ne 0$ i gęstość prawdopodobieństwa $|\\Psi(0)|^2$ w jądrze jest niezerowa! Natomiast dla każdego $l \\ge 1$ czynnik $r^l$ zeruje się w $r = 0$. Wielomian ma stopień $(n - l - 1)$ i tyle samo dodatnich miejsc zerowych.",
    "id": 336
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Ile dodatnich miejsc zerowych (węzłów radialnych dla $r > 0$) posiadają odpowiednio funkcje radialne $R_{nl}(r)$ dla stanów $1s$, $2p$, $3p$ oraz $3d$ w atomie wodoru (EFW3 s. 6–7)?",
    "options": [
      {
        "text": "Stany $1s$ ($n=1, l=0$), $2p$ ($n=2, l=1$) i $3d$ ($n=3, l=2$) mają zero dodatnich węzłów radialnych ($n-l-1 = 0$).",
        "isCorrect": true
      },
      {
        "text": "Stan $3p$ ($n=3, l=1$) posiada dokładnie jeden dodatni węzeł radialny, ponieważ wartość $n - l - 1 = 3 - 1 - 1 = 1$.",
        "isCorrect": true
      },
      {
        "text": "Każdy stan o głównej liczbie kwantowej $n = 3$ (czyli $3s, 3p$ oraz $3d$) ma dokładnie trzy dodatnie węzły radialne.",
        "isCorrect": false
      },
      {
        "text": "Stan $2p$ ma dwa dodatnie węzły radialne, a stan podstawowy $1s$ ma jeden dodatni węzeł radialny w odległości $r = a_0$.",
        "isCorrect": false
      }
    ],
    "explanation": "Liczba dodatnich węzłów radialnych wynosi $n - l - 1$. Dla pierwszego stanu każdej podpowłoki ($1s, 2p, 3d, 4f$) mamy $l = n - 1$, więc $n - l - 1 = 0$ (brak węzłów dla $r > 0$). Dla stanu $3p$ ($n=3, l=1$) liczba węzłów wynosi $3 - 1 - 1 = 1$, a dla $3s$ ($n=3, l=0$) wynosi $3 - 0 - 1 = 2$.",
    "id": 337
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Czym różni się trójwymiarowa gęstość prawdopodobieństwa $|\\Psi_{nlm_l}(r,\\theta,\\varphi)|^2$ od radialnej funkcji rozkładu $P_{nl}(r) = r^2 |R_{nl}(r)|^2$ omawianej na wykładzie (EFW3 s. 7–8)?",
    "options": [
      {
        "text": "Funkcja $P_{nl}(r)\\,dr$ określa prawdopodobieństwo znalezienia elektronu w warstwie kulistej o promieniu $r$ i grubości $dr$.",
        "isCorrect": true
      },
      {
        "text": "Dla stanu $1s$ gęstość $|\\Psi_{100}|^2$ jest maksymalna w $r=0$, natomiast rozkład radialny $P_{10}(r)$ ma maksimum w $r=a_0$.",
        "isCorrect": true
      },
      {
        "text": "Radialna funkcja rozkładu $P_{10}(r)$ osiąga wartość maksymalną w punkcie $r = 0$, ponieważ pole powierzchni sfery tam rośnie.",
        "isCorrect": false
      },
      {
        "text": "Obie funkcje są identyczne co do kształtu i mają maksimum w $r = 0$ dla każdego stanu $s, p, d$ niezależnie od liczby $l$.",
        "isCorrect": false
      }
    ],
    "explanation": "Objętość cienkiej czaszy kulistej o promieniu $r$ i grubości $dr$ wynosi $4\\pi r^2\\,dr$. Dlatego prawdopodobieństwo znalezienia elektronu w odległości $r$ od jądra (niezależnie od kątów $\\theta,\\varphi$) jest określone przez radialną funkcję rozkładu $P(r) \\propto r^2 |R_{nl}(r)|^2$, która zawsze zeruje się w $r=0$ (bo $r^2=0$) i dla stanu $1s$ ma maksimum dokładnie w promieniu Bohra $r = a_0$.",
    "id": 338
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Na wykładzie (EFW3 s. 10) wyprowadzono związek między orbitalnym momentem magnetycznym $\\vec{\\mu}_L$ a orbitalnym momentem pędu $\\vec{L}$ z modelu pętli z prądem. Które kroki tego wyprowadzenia są poprawne?",
    "options": [
      {
        "text": "Moment magnetyczny pętli o polu $S = \\pi r^2$ i prądzie $I = -e/T = -ev/(2\\pi r)$ wynosi $\\mu_L = I S = -evr/2$.",
        "isCorrect": true
      },
      {
        "text": "Podstawiając moment pędu $L = m_e v r$, otrzymujemy wektorowo $\\vec{\\mu}_L = -\\frac{e}{2m_e}\\vec{L}$ (zwroty przeciwne).",
        "isCorrect": true
      },
      {
        "text": "Wektor $\\vec{\\mu}_L$ ma dokładnie taki sam zwrot jak wektor orbitalnego momentu pędu $\\vec{L}$ z uwagi na ujemny ładunek $-e$.",
        "isCorrect": false
      },
      {
        "text": "Stosunek $\\mu_L / L$ zależy od promienia orbity $r_n$ i rośnie proporcjonalnie do kwadratu głównej liczby kwantowej $n^2$.",
        "isCorrect": false
      }
    ],
    "explanation": "Elektron o ładunku $-e$ krążący z okresem $T = 2\\pi r / v$ tworzy prąd $I = -e/T = -ev/(2\\pi r)$. Moment dipolowy pętli o powierzchni $S = \\pi r^2$ to $\\mu_L = I S = -\\frac{1}{2}evr$. Ponieważ $L = m_e vr$, mamy $\\vec{\\mu}_L = -\\frac{e}{2m_e}\\vec{L} = -\\frac{\\mu_B}{\\hbar}\\vec{L}$ — stosunek żyromagnetyczny jest niezależny od promienia orbity, a znak minus oznacza zwrot przeciwny do $\\vec{L}$.",
    "id": 339
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Ile wynosi wartość magnetonu Bohra $\\mu_B = \\frac{e\\hbar}{2m_e}$ i jaki jest typowy rząd wielkości rozszczepienia poziomów energetycznych $\\Delta E = \\mu_B B$ w efekcie Zeemana dla pola $B \\sim 1\\text{ T}$ (EFW3 s. 10–11)?",
    "options": [
      {
        "text": "Wartość magnetonu Bohra to $\\mu_B \\approx 9{,}27\\cdot 10^{-24}\\text{ J/T}$ (ok. $5{,}79\\cdot 10^{-5}\\text{ eV/T}$).",
        "isCorrect": true
      },
      {
        "text": "W polu $1\\text{ T}$ rozszczepienie Zeemana jest małe ($\\sim 10^{-4}\\text{ eV}$) wobec przejść optycznych ($2\\text{ eV}$).",
        "isCorrect": true
      },
      {
        "text": "W polu $B = 1\\text{ T}$ rozszczepienie Zeemana przekracza $13{,}6\\text{ eV}$ i powoduje natychmiastową jonizację wodoru.",
        "isCorrect": false
      },
      {
        "text": "Magneton Bohra zależy od głównej liczby kwantowej $n$ i jest o trzy rzędy wielkości mniejszy od magnetonu jądrowego $\\mu_N$.",
        "isCorrect": false
      }
    ],
    "explanation": "Z definicji $\\mu_B = \\frac{e\\hbar}{2m_e} \\approx 9{,}274\\cdot 10^{-24}\\text{ J/T} \\approx 5{,}79\\cdot 10^{-5}\\text{ eV/T}$. Dlatego nawet w silnym polu magnetycznym $B = 1\\text{ T}$ odległość między rozszczepionymi podpoziomami $m_l$ jest rzędu $6\\cdot 10^{-5}\\text{ eV}$, co w spektroskopii objawia się jako bardzo drobne rozszczepienie pojedynczej linii widmowej na blisko położone składowe.",
    "id": 340
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Dla elektronu w stanie $3d$ ($l = 2$, przykład ze slajdu EFW3 s. 4) oblicz stosunek maksymalnego rzutu orbitalnego momentu pędu $L_z^{\\max} = l\\hbar$ do całkowitej długości wektora $|\\vec{L}| = \\hbar\\sqrt{l(l+1)}$ oraz minimalny kąt $\\theta_{\\min}$ tego wektora względem osi $z$:",
    "options": [
      {
        "text": "Całkowita długość wektora wynosi $|\\vec{L}| = \\sqrt{6}\\,\\hbar \\approx 2{,}45\\,\\hbar$, natomiast maksymalny rzut to $L_z^{\\max} = 2\\hbar$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Cosinus minimalnego kąta do osi $z$ wynosi $\\cos\\theta_{\\min} = 2/\\sqrt{6} \\approx 0{,}816$, co odpowiada kątowi $\\theta_{\\min} \\approx 35{,}3^\\circ$.",
        "isCorrect": true
      },
      {
        "text": "Dla stanu $m_l = +2$ długość wektora $|\\vec{L}|$ jest równa dokładnie $2\\hbar$, więc kąt $\\theta_{\\min}$ względem osi $z$ wynosi $0^\\circ$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dla stanu $3d$ możliwe są tylko trzy wartości rzutu $L_z$: $-\\hbar, 0, +\\hbar$, odpowiadające kątom $180^\\circ, 90^\\circ$ oraz $0^\\circ$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla $l = 2$ (podpowłoka $d$) mamy $2l+1 = 5$ możliwych wartości $m_l \\in \\{-2, -1, 0, 1, 2\\}$. Długość wektora $|\\vec{L}| = \\hbar\\sqrt{2(2+1)} = \\sqrt{6}\\,\\hbar \\approx 2{,}45\\,\\hbar$. Nawet dla maksymalnego rzutu $L_z = 2\\hbar$ mamy $\\cos\\theta_{\\min} = L_z / |\\vec{L}| = 2/\\sqrt{6} \\approx 0{,}8165$, więc wektor jest nachylony pod kątem ok. $35{,}3^\\circ$ do osi pola i nigdy nie jest do niej równoległy.",
    "id": 341
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które ze stwierdzeń poprawnie opisują kąt nachylenia wektora spinu elektronu $\\vec{S}$ do osi $z$ zewnętrznego pola magnetycznego dla stanów $m_s = \\pm 1/2$ (EFW3 s. 13)?",
    "options": [
      {
        "text": "Całkowita długość spinu to $|\\vec{S}| = \\frac{\\sqrt{3}}{2}\\hbar$, a rzut $S_z = \\pm\\frac{1}{2}\\hbar$, skąd $\\cos\\theta = \\pm 1/\\sqrt{3}$.",
        "isCorrect": true
      },
      {
        "text": "Wektor spinu elektronu tworzy z osią $z$ zawsze stały kąt około $54{,}7^\\circ$ (dla $m_s = +1/2$) lub $125{,}3^\\circ$ (dla $m_s = -1/2$).",
        "isCorrect": true
      },
      {
        "text": "Ponieważ $m_s = \\pm 1/2$, wektor spinu elektronu ustawia się zawsze dokładnie równolegle ($0^\\circ$) lub antyrównolegle ($180^\\circ$) do pola.",
        "isCorrect": false
      },
      {
        "text": "Dla elektronu w stanie $m_s = +1/2$ obie składowe poprzeczne spinu $S_x$ oraz $S_y$ są jednocześnie ściśle równe dokładnie zeru.",
        "isCorrect": false
      }
    ],
    "explanation": "Analogicznie do orbitalnego momentu pędu, dla spinu $s = 1/2$ długość wektora wynosi $|\\vec{S}| = \\hbar\\sqrt{\\frac{1}{2}(\\frac{1}{2}+1)} = \\frac{\\sqrt{3}}{2}\\hbar \\approx 0{,}866\\,\\hbar$, podczas gdy rzut na oś $z$ to $S_z = \\pm\\frac{1}{2}\\hbar = \\pm 0{,}5\\,\\hbar$. Stąd $\\cos\\theta = S_z / |\\vec{S}| = \\pm 1/\\sqrt{3}$, czyli wektor spinu również nigdy nie jest równoległy do osi $z$ ($\theta \\approx 54{,}7^\\circ$).",
    "id": 342
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Jak nazywają się i jakie maksymalne pojemności elektronowe $2(2l+1)$ mają podpowłoki odpowiadające kolejnym wartościom $l = 3$, $l = 4$ oraz $l = 5$ (EFW3 s. 5 i 15)?",
    "options": [
      {
        "text": "Kolejnym wartościom orbitalnej liczby kwantowej $l = 3, 4, 5$ odpowiadają w spektroskopii oznaczenia literowe $f, g$ oraz $h$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Maksymalne pojemności tych podpowłok wynoszą odpowiednio $14$ elektronów (dla $f$), $18$ (dla $g$) oraz $22$ elektrony (dla $h$).",
        "isCorrect": true
      },
      {
        "text": "Podpowłoka $g$ ($l = 4$) może występować już na trzeciej powłoce elektronowej ($n = 3$) i mieści maksymalnie aż $32$ elektrony w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dla każdej podpowłoki o $l \\ge 3$ pojemność elektronowa jest stała i wynosi zawsze $10$ elektronów ze względu na zakaz Pauliego w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW3 s. 5 kolejnym wartościom $l = 0, 1, 2, 3, 4, 5$ odpowiadają litery $s, p, d, f, g, h$. Pojemność pojedynczej podpowłoki wynosi $2(2l+1)$, co daje: dla $l=3$ ($f$) $2\\cdot 7 = 14$, dla $l=4$ ($g$, dostępnej od $n=5$) $2\\cdot 9 = 18$, a dla $l=5$ ($h$, dostępnej od $n=6$) $2\\cdot 11 = 22$ elektrony.",
    "id": 343
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Wyjaśnij mechanizm ekranowania ładunku jądra w atomach wieloelektronowych oraz jego wpływ na energię podpowłok o tej samej głównej liczbie kwantowej $n$ (EFW3 s. 15):",
    "options": [
      {
        "text": "Elektrony o małym $l$ (np. $s$) silniej wnikają w pobliże jądra i są słabiej ekranowane, przez co mają niższą (bardziej ujemną) energię.",
        "isCorrect": true
      },
      {
        "text": "Elektrony o wysokim $l$ (np. $d, f$) przebywają dalej od jądra, czują mniejszy ładunek efektywny niż $+Ze$ i leżą wyżej energetycznie.",
        "isCorrect": true
      },
      {
        "text": "W atomach wieloelektronowych energia zależy wyłącznie od $n$, więc podpowłoki $3s, 3p$ i $3d$ mają zawsze dokładnie tę samą energię w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Elektrony o największym $l$ przebywają najbliżej jądra i najsilniej ekranują elektrony $1s$ przed przyciąganiem kulombowskim jądra w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W atomie wieloelektronowym wewnętrzne powłoki elektronowe częściowo ekranują dodatni ładunek jądra $+Ze$. Elektrony o niskim $l$ (zwłaszcza $l=0$, dla których $|\\psi(0)|^2 \\ne 0$) głęboko penetrują rdzeń atomowy i czują większy ładunek efektywny jądra, więc są silniej związane (niższa energia $E_{ns} < E_{np} < E_{nd} < E_{nf}$).",
    "id": 344
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Która sekwencja poprawnie przedstawia kolejność zapełniania podpowłok elektronowych w atomach wieloelektronowych wokół trzeciego i czwartego okresu układu okresowego (EFW3 s. 15–16)?",
    "options": [
      {
        "text": "Po zapełnieniu podpowłoki $3p$ zapełnia się najpierw podpowłoka $4s$, a dopiero po niej podpowłoka $3d$ i następnie $4p$.",
        "isCorrect": true
      },
      {
        "text": "Analogicznie w kolejnym okresie po podpowłoce $4p$ zapełnia się najpierw podpowłoka $5s$, następnie $4d$, a potem $5p$.",
        "isCorrect": true
      },
      {
        "text": "Podpowłoki zapełniają się zawsze ściśle według rosnącego $n$, czyli cała powłoka $M$ ($3s, 3p, 3d$) zapełnia się przed $4s$.",
        "isCorrect": false
      },
      {
        "text": "Podpowłoka $4f$ zapełnia się bezpośrednio po podpowłoce $2p$, jeszcze przed rozpoczęciem obsadzania powłoki trzeciej ($3s$).",
        "isCorrect": false
      }
    ],
    "explanation": "Z wykresu poziomów energetycznych i tabeli konfiguracji gazów szlachetnych na slajdach EFW3 s. 15–16 widać, że ze względu na silną zależność energii od $l$ podpowłoka $4s$ ma niższą energię niż $3d$, a $5s$ niższą niż $4d$. Dlatego kolejność zapełniania to: $1s \\to 2s \\to 2p \\to 3s \\to 3p \\to 4s \\to 3d \\to 4p \\to 5s \\to 4d \\to 5p$.",
    "id": 345
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "W atomie żelaza o konfiguracji $_{26}\\text{Fe}: 1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6$ (EFW3 s. 15 i 17) sześć elektronów znajduje się na podpowłoce $3d$ mogącej pomieścić 10 elektronów. Jakie ma to konsekwencje fizyczne?",
    "options": [
      {
        "text": "Niezapełniona podpowłoka $3d$ zawiera niesparowane spiny i momenty magnetyczne, które są źródłem ferromagnetyzmu żelaza.",
        "isCorrect": true
      },
      {
        "text": "Właściwości chemiczne żelaza i innych metali przejściowych są bardzo podobne, bo decydują o nich zewnętrzne elektrony $4s^2$.",
        "isCorrect": true
      },
      {
        "text": "Wszystkie sześć elektronów na podpowłoce $3d$ musi mieć identyczny zestaw liczb kwantowych $m_l$ oraz rzut spinu $m_s = +1/2$.",
        "isCorrect": false
      },
      {
        "text": "Obecność elektronów na podpowłoce $3d$ sprawia, że żelazo ma zerowy wypadkowy moment magnetyczny jak gazy szlachetne.",
        "isCorrect": false
      }
    ],
    "explanation": "W metalach przejściowych (takich jak $\\text{Fe, Co, Ni}$) zapełniają się wewnętrzne podpowłoki $3d$ (lub $4d, 5d$) przy obsadzonej zewnętrznej podpowłoce $ns^2$. Niesparowane elektrony na podpowłoce $3d$ dają duży wypadkowy moment magnetyczny atomu (źródło magnetyzmu), podczas gdy zewnętrzne elektrony $s$ odpowiadają za podobne właściwości chemiczne.",
    "id": 346
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Dlaczego atomy gazów szlachetnych (He, Ne, Ar, Kr, Xe; EFW3 s. 16–17) mają w stanie podstawowym dokładnie zerowy wypadkowy orbitalny ($L=0$) oraz spinowy ($S=0$) moment pędu i są diamagnetykami?",
    "options": [
      {
        "text": "W każdej całkowicie zapełnionej podpowłoce dla każdego elektronu o $+m_l$ istnieje elektron o $-m_l$, więc $\\sum m_l = 0$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Wszystkie elektrony są sparowane na orbitalach ($m_s = +1/2$ oraz $m_s = -1/2$), przez co ich spiny i momenty magnetyczne znoszą się.",
        "isCorrect": true
      },
      {
        "text": "W gazach szlachetnych pojedyncze elektrony w ogóle nie posiadają spinu ani ładunku elektrycznego i nie krążą wokół jądra w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Zerowy moment pędu wynika z faktu, że wszystkie elektrony w argonie i ksenonie znajdują się wyłącznie na jednym orbitalu $1s$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W całkowicie zapełnionej podpowłoce o danej liczbie $l$ obsadzone są wszystkie stany $m_l = -l, \\dots, +l$ po dwa elektrony o przeciwnych spinach $m_s = \\pm 1/2$. Suma rzutów $\\sum m_l = 0$ oraz $\\sum m_s = 0$, więc zamknięte powłoki i podpowłoki mają zerowy wypadkowy orbitalny i spinowy moment pędu oraz zerowy moment magnetyczny.",
    "id": 347
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Porównaj strukturę elektronową i wynikające z niej właściwości chemiczne metali ziem alkalicznych (berylowców, grupa 2) oraz halogenów (fluorowców, grupa 17) na podstawie wykładu (EFW3 s. 16–17):",
    "options": [
      {
        "text": "Berylowce mają 2 elektrony walencyjne ($ns^2$) o niskiej energii jonizacji, są dobrymi przewodnikami i chętnie tworzą kationy $+2$.",
        "isCorrect": true
      },
      {
        "text": "Halogenom ($ns^2 np^5$) brakuje jednego elektronu do zamknięcia powłoki, więc mają wysokie powinowactwo elektronowe i tworzą aniony $-1$.",
        "isCorrect": true
      },
      {
        "text": "Berylowce mają całkowicie zapełnioną powłokę walencyjną oktetem elektronowym i w temperaturze pokojowej są gazami szlachetnymi w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Halogeny mają najniższą energię jonizacji w swoim okresie i najłatwiej ze wszystkich pierwiastków oddają elektrony walencyjne w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW3 s. 17 metale ziem alkalicznych (grupa 2) posiadają 2 łatwo usuwalne elektrony walencyjne $ns^2$, niską energię jonizacji, są reaktywne i dobrze przewodzą prąd. Halogeny (grupa 17) mają konfigurację $ns^2 np^5$ — brakuje im jednego elektronu do konfiguracji gazu szlachetnego, przez co chętnie przyjmują elektron i tworzą z metalami alkalicznymi silne wiązania jonowe (np. $\\text{KCl, NaI}$).",
    "id": 348
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Na wykresach ewolucji energii jonizacji $E_i(Z)$ oraz promienia atomowego $R(Z)$ w funkcji liczby atomowej $Z$ (EFW3 s. 18) widoczne są charakterystyczne ostre piki. Co one przedstawiają?",
    "options": [
      {
        "text": "Na wykresie energii jonizacji ostre maksima przypadają na gazy szlachetne (He, Ne, Ar, Kr, Xe), a minima na metale alkaliczne.",
        "isCorrect": true
      },
      {
        "text": "Na wykresie promienia atomowego ostre maksima przypadają na metale alkaliczne, rozpoczynające obsadzanie nowej powłoki $ns^1$.",
        "isCorrect": true
      },
      {
        "text": "Zarówno energia jonizacji, jak i promień atomowy rosną monotonicznie ze wzrostem $Z$ bez żadnych lokalnych maksimów i minimów.",
        "isCorrect": false
      },
      {
        "text": "Największe promienie atomowe w każdym okresie mają zawsze gazy szlachetne, a najmniejsze promienie mają metale alkaliczne.",
        "isCorrect": false
      }
    ],
    "explanation": "Wykresy na slajdzie EFW3 s. 18 pokazują okresowość właściwości atomów: wzdłuż okresu ładunek jądra rośnie, więc powłoka się kurczy (promień maleje) i energia jonizacji rośnie aż do maksimum dla gazu szlachetnego. Przejście do kolejnego pierwiastka ($Z+1$, metal alkaliczny) otwiera nową, znacznie dalszą powłokę $ns^1$, co daje gwałtowny skok promienia atomowego w górę i spadek energii jonizacji do minimum.",
    "id": 349
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które z poniższych stwierdzeń poprawnie opisują warunki doświadczalne i fizykę eksperymentu Sterna-Gerlacha (EFW3 s. 12)?",
    "options": [
      {
        "text": "Atomy srebra wylatujące z pieca są elektrycznie obojętne, więc nie działa na nie ogromna siła Lorentza $q(\\vec{v}\\times\\vec{B})$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Wypadkowa siła odchylająca tor atomu pojawia się tylko dlatego, że pole magnetyczne ma niezerowy gradient $\\partial B_z / \\partial z \\ne 0$.",
        "isCorrect": true
      },
      {
        "text": "Rozszczepienie wiązki srebra na dwie części wynika z faktu, że dla elektronu walencyjnego $5s$ liczba orbitalna wynosi $l = 1$ w każdym atomie.",
        "isCorrect": false
      },
      {
        "text": "Gdyby użyć jednorodnego pola magnetycznego ($\\partial B_z / \\partial z = 0$), rozszczepienie wiązki na ekranie byłoby jeszcze większe w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W jednorodnym polu magnetycznym na dipol magnetyczny działa wyłącznie moment sił $\\vec{M} = \\vec{\\mu}\\times\\vec{B}$ powodujący precesję, ale wypadkowa siła przesuwająca środek masy wynosi zero. Dopiero w polu niejednorodnym pojawia się siła $F_z = \\mu_z \\frac{\\partial B_z}{\\partial z}$. Ponieważ elektron walencyjny $5s$ srebra ma $l=0$, jedynym źródłem momentu magnetycznego $\\mu_z$ jest jego spin ($m_s = \\pm 1/2$).",
    "id": 350
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Które z poniższych stwierdzeń są zgodne ze wspomnianą na wykładzie (EFW3 s. 9) interpretacją mechaniki kwantowej de Broglie'a-Bohma (teorią fali pilotującej) w porównaniu z interpretacją kopenhaską?",
    "options": [
      {
        "text": "W interpretacji de Broglie'a-Bohma elektron jest traktowany jako punktowa cząstka poruszająca się po dobrze określonej trajektorii.",
        "isCorrect": true
      },
      {
        "text": "Ruch tej cząstki jest prowadzony („pilotowany”) przez pole falowe $\\Psi(\\vec{r},t)$ spełniające równanie Schrödingera w stanie podstawowym.",
        "isCorrect": true
      },
      {
        "text": "Interpretacja de Broglie'a-Bohma całkowicie odrzuca równanie Schrödingera i zastępuje je klasycznym modelem rodzynek Thomsona w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Standardowa interpretacja kopenhaska również przyjmuje, że elektron w stanie $1s$ porusza się po klasycznej kołowej orbicie Bohra w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW3 s. 9 („Jak wyobrazić sobie atom? Interpretacja mechaniki kwantowej de Broglie'a-Bohma”) pokazano alternatywne do kopenhaskiego podejście z falą pilotującą, w którym cząstka ma w każdej chwili określone położenie i trajektorię sterowaną przez funkcję falową $\\Psi$, przy zachowaniu takich samych rozkładów statystycznych $|\\Psi|^2$.",
    "id": 351
  },
  {
    "category": "3. Elementy fizyki atomowej i układ okresowy",
    "text": "Na ile składowych rozszczepia się w zewnętrznym polu magnetycznym $B$ poziom energetyczny $3d$ ($l=2$) w normalnym efekcie Zeemana (pomijając spin) i jakie są energie potencjalne $V_B$ tych podpoziomów (EFW3 s. 11)?",
    "options": [
      {
        "text": "Poziom $3d$ rozszczepia się na $2l+1 = 5$ równoodległych podpoziomów odpowiadających liczbom $m_l = -2, -1, 0, +1, +2$.",
        "isCorrect": true
      },
      {
        "text": "Energie potencjalne tych podpoziomów w polu $B$ wynoszą $V_B = m_l \\mu_B B$, czyli $-2\\mu_B B, -\\mu_B B, 0, +\\mu_B B, +2\\mu_B B$.",
        "isCorrect": true
      },
      {
        "text": "Rozszczepia się na trzy podpoziomy, ponieważ w normalnym efekcie Zeemana każdy poziom niezależnie od $l$ dzieli się na trzy części.",
        "isCorrect": false
      },
      {
        "text": "Odległość energetyczna między sąsiednimi podpoziomami $\\Delta V_B$ zależy kwadratowo od numeru $m_l^2$ oraz od promienia orbity.",
        "isCorrect": false
      }
    ],
    "explanation": "Poziom o orbitalnej liczbie kwantowej $l$ rozszczepia się w polu magnetycznym na $2l+1$ podpoziomów (dla $l=2$ jest ich $5$). Energia każdego podpoziomu przesuwa się o $V_B = -\\vec{\\mu}_L\\cdot\\vec{B} = +m_l \\mu_B B$, więc sąsiednie podpoziomy są zawsze odległe o $\\Delta E = \\mu_B B$. Natomiast trzy linie widmowe w przejściu $3d \\to 2p$ wynikają z reguły wyboru $\\Delta m_l = 0, \\pm 1$!",
    "id": 352
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Jakie równanie bilansu przejść w jednostce czasu między dwoma poziomami $E_1$ i $E_2$ ($E_2 > E_1$) obowiązuje w stanie równowagi termodynamicznej atomów z promieniowaniem o gęstości energii $u(\\nu)$ (EFW4 s. 2–3)?",
    "options": [
      {
        "text": "W równowadze liczba przejść w górę równa się liczbie przejść w dół: $B_{12} N_1 u(\\nu) = A N_2 + B_{21} N_2 u(\\nu)$.",
        "isCorrect": true
      },
      {
        "text": "Stosunek obsadzeń w równowadze termodynamicznej spełnia rozkład Boltzmanna: $N_2 / N_1 = e^{-(E_2 - E_1)/(k_B T)}$.",
        "isCorrect": true
      },
      {
        "text": "W stanie równowagi termodynamicznej w dowolnej dodatniej temperaturze $T > 0$ zawsze zachodzi inwersja obsadzeń $N_2 > N_1$.",
        "isCorrect": false
      },
      {
        "text": "Częstość emisji spontanicznej wyraża się iloczynem $A N_2 u(\\nu)$ i spada do zera, gdy wyłączymy zewnętrzne pole.",
        "isCorrect": false
      }
    ],
    "explanation": "W równowadze termodynamicznej w każdej sekundzie liczba aktów absorpcji wymuszonej ($B_{12}N_1 u(\\nu)$) musi równoważyć sumę aktów emisji spontanicznej ($A N_2$) oraz emisji wymuszonej ($B_{21}N_2 u(\\nu)$). Jednocześnie stosunek populacji w temperaturze $T$ dany jest czynnikiem Boltzmanna $N_2/N_1 = e^{-h\\nu/(k_B T)} < 1$.",
    "id": 353
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "W jaki sposób Albert Einstein wyprowadził związek między współczynnikami emisji spontanicznej $A$ i wymuszonej $B_{21}$ oraz dlaczego w zwykłych warunkach ($h\\nu \\gg k_B T$) dominuje emisja spontaniczna (EFW4 s. 3)?",
    "options": [
      {
        "text": "Porównał wzór na gęstość energii $u(\\nu)$ wyznaczony z równania bilansu przejść ze wzorem Plancka dla ciała doskonale czarnego w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "W równowadze termicznej stosunek częstości emisji wymuszonej do spontanicznej wynosi $B_{21}u(\\nu)/A = 1/(e^{h\\nu/(k_B T)} - 1) \\ll 1$.",
        "isCorrect": true
      },
      {
        "text": "Wykazał, że współczynnik emisji spontanicznej $A$ jest zawsze równy dokładnie zeru dla wszystkich przejść w świetle widzialnym w każdym atomie.",
        "isCorrect": false
      },
      {
        "text": "Udowodnił, że dla bardzo dużych różnic energii ($h\\nu \\gg k_B T$) emisja wymuszona w równowadze jest zawsze częstsza niż spontaniczna w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Z bilansu $B_{12}N_1 u(\\nu) = (A + B_{21}u(\\nu))N_2$ oraz $N_2/N_1 = e^{-h\\nu/(k_B T)}$ po porównaniu ze wzorem Plancka wynika, że $B_{12} = B_{21}$ oraz $u(\\nu) = \\frac{A}{B_{21}}\\frac{1}{e^{h\\nu/(k_B T)}-1}$. Stąd stosunek częstości emisji wymuszonej do spontanicznej w równowadze wynosi $\\frac{B_{21}u(\\nu)}{A} = \\frac{1}{e^{h\\nu/(k_B T)}-1}$, co dla światła widzialnego w $T=300\\text{ K}$ ($h\\nu \\gg k_B T$) jest znikomo małe.",
    "id": 354
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Czym różni się spójność (koherencja) CZASOWA od spójności PRZESTRZENNEJ fali świetlnej przedstawionej na diagramach falowych na wykładzie (EFW4 s. 4)?",
    "options": [
      {
        "text": "Spójność czasowa oznacza stałą długość fali i fazę wzdłuż kierunku propagacji (monochromatyczność wiązki w czasie) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Spójność przestrzenna oznacza zgodność faz i gładkie czoło falowe w przekroju poprzecznym wiązki (równoległość promieni).",
        "isCorrect": true
      },
      {
        "text": "Światło słoneczne oraz światło zwykłej żarówki wykazują pełną spójność czasową i przestrzenną bez użycia rezonatora w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Wiązka laserowa charakteryzuje się wyłącznie spójnością przestrzenną, natomiast jej spójność czasowa jest zawsze zerowa w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW4 s. 4 zestawiono trzy przypadki: pełną spójność przestrzenną i czasową (regularne płaskie czoła falowe w stałych odstępach $\\lambda$ — laser), spójność przestrzenną bez czasowej (płaskie czoła falowe, ale o zmiennej długości fali w czasie) oraz spójność czasową bez przestrzennej (stała długość fali, ale porwane/niezgodne czoło falowe w poprzek wiązki).",
    "id": 355
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Przeanalizuj skale czasowe procesów zachodzących w klasycznym laserze trójpoziomowym ($E_1 < E_2 < E_3$) podane na wykładzie (EFW4 s. 5):",
    "options": [
      {
        "text": "Poziom pompujący $E_3$ jest krótkożyciowy, a elektron opada z niego na poziom $E_2$ bardzo szybko, w czasie rzędu $10^{-9}\\text{ s}$.",
        "isCorrect": true
      },
      {
        "text": "Poziom laserujący $E_2$ jest metastabilny i ma długi czas życia (rzędu $10^{-3}\\text{ s}$), bo przejście $E_2 \\to E_1$ jest wzbronione.",
        "isCorrect": true
      },
      {
        "text": "Poziom metastabilny $E_2$ musi mieć czas życia krótszy niż $10^{-15}\\text{ s}$, aby elektrony nie zdążyły ulec emisji wymuszonej w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Przejście z poziomu $E_3$ na $E_2$ trwa kilka minut i stanowi główne źródło spójnej wiązki wyjściowej w każdym laserze według tego modelu.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW4 s. 5 układ pompujący przenosi elektrony ze stanu podstawowego $E_1$ na krótkożyciowy stan $E_3$, skąd elektron bardzo szybko ($\\sim 10^{-9}\\text{ s}$) opada na poziom metastabilny $E_2$. Poziom $E_2$ ma długi czas życia ($\\sim 10^{-3}\\text{ s}$, przejście dipolowe zabronione przez regułę wyboru $\\Delta l = \\pm 1$), dzięki czemu elektrony gromadzą się na $E_2$, tworząc inwersję obsadzeń $N_2 > N_1$.",
    "id": 356
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które szczegóły techniczne i fizyczne poprawnie opisują działanie lasera helowo-neonowego (He-Ne, $\\lambda = 632{,}8\\text{ nm}$) omawianego na wykładzie (EFW4 s. 6)?",
    "options": [
      {
        "text": "Pompowanie odbywa się przez wyładowanie elektryczne w gazie (prąd $3$–$20\\text{ mA}$) wzbudzające zderzeniowo atomy helu.",
        "isCorrect": true
      },
      {
        "text": "Wzbudzone atomy helu przekazują bezpromieniście (w zderzeniach) energię atomom neonu, których poziom leży bardzo blisko.",
        "isCorrect": true
      },
      {
        "text": "Akcja laserowa o długości fali $632{,}8\\text{ nm}$ zachodzi wewnątrz atomów helu przy ich powrocie do stanu podstawowego $1s^2$.",
        "isCorrect": false
      },
      {
        "text": "Dolny poziom przejścia laserowego ($3p$ w neonie) jest metastabilny i nigdy się nie opróżnia, co ułatwia reabsorpcję fotonów.",
        "isCorrect": false
      }
    ],
    "explanation": "W laserze He-Ne (mieszanina He:Ne w stosunku 10:1) wyładowanie elektryczne ($3$–$20\\text{ mA}$) wzbudza nieelastycznie atomy helu. Hel przekazuje energię w zderzeniach atomom neonu na ich poziom wzbudzony. Przejście laserujące ($632{,}8\\text{ nm}$) zachodzi w neonie na poziom $3p$, który w tym schemacie 4-poziomowym bardzo szybko się opróżnia (na poziom $3s$ i dalej do stanu podstawowego), co zapobiega reabsorpcji i ułatwia utrzymanie inwersji obsadzeń.",
    "id": 357
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Na czym polega zjawisko absorpcji dwufotonowej wykorzystywane w laserowej nanolitografii (ultraprecyzyjnym druku 3D) i jaką rozdzielczość przestrzenną pozwala osiągnąć (EFW4 s. 7)?",
    "options": [
      {
        "text": "Fotorezyst utwardza się tylko w samym ognisku wiązki, gdzie gęstość fotonów wystarcza do jednoczesnej absorpcji dwóch fotonów.",
        "isCorrect": true
      },
      {
        "text": "Utwardzony element objętości (eliptyczny woksel) ma rozdzielczość ok. $150\\text{ nm}$ poprzecznie i ok. $450\\text{ nm}$ wzdłuż osi.",
        "isCorrect": true
      },
      {
        "text": "Polimeryzacja zachodzi równomiernie wzdłuż całej drogi wiązki laserowej od samej powierzchni żywicy aż do dna naczynia w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Metoda ta wymaga stosowania twardego promieniowania gamma i pozwala drukować wyłącznie elementy większe niż $10\\text{ mm}$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W nanolitografii laserowej (EFW4 s. 7) stosuje się laser, którego pojedynczy foton ma za małą energię, by spolimeryzować fotorezyst. Dopiero w samym ognisku zogniskowanej wiązki natężenie światła jest tak ogromne, że zachodzi absorpcja dwufotonowa. Dzięki temu utwardza się tylko mikroskopijny eliptyczny woksel o wymiarach ok. $150\\text{ nm}$ (poprzecznie) na $450\\text{ nm}$ (wzdłuż osi lasera).",
    "id": 358
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które zależności fizyczne i materiałowe warunkują propagację światła w światłowodzie oraz działanie lasera światłowodowego (EFW4 s. 8)?",
    "options": [
      {
        "text": "Światło biegnie w rdzeniu dzięki całkowitemu odbiciu, co wymaga współczynnika rdzenia większego niż płaszcza ($n_1 > n_2$) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Rdzeń wykonuje się np. z $\\text{SiO}_2 + \\text{Ge}$, płaszcz z $\\text{SiO}_2 + \\text{F}$, a w laserze dodaje się $\\text{Er}, \\text{Yb}$.",
        "isCorrect": true
      },
      {
        "text": "Całkowite wewnętrzne odbicie zachodzi tylko wtedy, gdy współczynnik załamania rdzenia $n_1$ jest mniejszy niż płaszcza $n_2$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W laserze światłowodowym ośrodkiem czynnym jest próżnia wewnątrz miedzianej rurki, a światło odbija się od ścianek metalu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW4 s. 8 prowadzenie fali w światłowodzie opiera się na całkowitym wewnętrznym odbiciu na granicy rdzenia ($n_1$, np. $\\text{SiO}_2 + \\text{Ge}$) i płaszcza ($n_2$, np. $\\text{SiO}_2 + \\text{F}$), co bezwzględnie wymaga warunku $n_1 > n_2$. W laserze światłowodowym sam światłowód stanowi wnękę rezonansową, a ośrodkiem czynnym jest szkło rdzenia domieszkowane pierwiastkami ziem rzadkich (erbem $\\text{Er}$ lub iterbem $\\text{Yb}$).",
    "id": 359
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "W jaki sposób laserowa korekcja wzroku metodą LASIK zmienia układ optyczny oka w zależności od rodzaju wady refrakcji (EFW4 s. 9)?",
    "options": [
      {
        "text": "Zabieg polega na precyzyjnym modelowaniu kształtu (krzywizny) rogówki za pomocą wiązki laserowej po odchyleniu cienkiego płatka.",
        "isCorrect": true
      },
      {
        "text": "Stosuje się ją do korekcji krótkowzroczności, dalekowzroczności oraz astygmatyzmu poprzez odpowiednią zmianę krzywizny rogówki.",
        "isCorrect": true
      },
      {
        "text": "Metoda LASIK polega na laserowym wypaleniu nowych fotoreceptorów bezpośrednio na powierzchni nerwu wzrokowego oraz siatkówki w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Zabieg ten zmienia na stałe współczynnik załamania ciała szklistego poprzez domieszkowanie go atomami erbu oraz iterbu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Rogówka odpowiada za większość zdolności skupiającej oka. W metodzie LASIK (EFW4 s. 9) laser impulsowy precyzyjnie odparowuje (abluje) mikroskopijne warstwy tkanki rogówki, zmieniając jej promień krzywizny tak, aby ognisko układu optycznego oka wypadało dokładnie na siatkówce — korygując krótkowzroczność, dalekowzroczność i astygmatyzm.",
    "id": 360
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Na czym polega laserowa mikroskopia konfokalna omawiana wśród zastosowań laserów na wykładzie (EFW4 s. 10)?",
    "options": [
      {
        "text": "Jest to odmiana mikroskopii fluorescencyjnej, w której zogniskowana wiązka lasera pobudza fluorescencję wybranego punktu preparatu.",
        "isCorrect": true
      },
      {
        "text": "Eliminacja światła spoza płaszczyzny ogniska pozwala uzyskiwać ostre przekroje optyczne i trójwymiarowe obrazy tkanek biologicznych.",
        "isCorrect": true
      },
      {
        "text": "Polega ona na prześwietlaniu preparatu wiązką elektronów tunelujących przez próżnię między ostrzem wolframowym a badaną próbką w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Wykorzystuje ona zjawisko dyfrakcji promieni rentgenowskich Bragga do wyznaczania stałej sieciowej metali oraz ich stopów w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Mikroskopia konfokalna (EFW4 s. 10) to technika mikroskopii fluorescencyjnej wykorzystująca zogniskowaną wiązkę laserową oraz przesłonę konfokalną odcinającą światło z warstw położonych powyżej i poniżej ogniska. Pozwala to na wykonywanie ostrych „przekrojów optycznych” preparatów biologicznych (np. komórek, przekroju jelita czy nerki) bez ich fizycznego cięcia.",
    "id": 361
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Jakie konkretne wnioski geofizyczne i selenologiczne uzyskano dzięki laserowym pomiarom odległości Ziemia–Księżyc z użyciem retroreflektorów z misji Apollo (EFW4 s. 11)?",
    "options": [
      {
        "text": "Pomiar czasu przelotu impulsu z precyzją $1\\text{ mm}$ wykazał, że Księżyc oddala się od Ziemi w tempie około $3{,}8\\text{ cm/rok}$.",
        "isCorrect": true
      },
      {
        "text": "Analiza wahań ruchu Księżyca pozwoliła ustalić, że posiada on płynne jądro żelazne ($r \\approx 362\\text{ km}$) wokół sztywnego rdzenia.",
        "isCorrect": true
      },
      {
        "text": "Pomiary czasu przelotu wykazały, że Księżyc zbliża się do Ziemi o $3{,}8\\text{ m/rok}$ na skutek tarcia o kosmiczne promieniowanie tła.",
        "isCorrect": false
      },
      {
        "text": "Wiązka lasera odbija się bezpośrednio od gładkiej powierzchni pyłu księżycowego bez potrzeby używania jakichkolwiek zwierciadeł.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW4 s. 11 podano dokładne wyniki pomiarów czasu przelotu impulsów laserowych odbijanych od zwierciadeł (retroreflektorów) pozostawionych na Księżycu przez misje Apollo: obecna precyzja wynosi $1\\text{ mm}$, Księżyc oddala się od Ziemi o $3{,}8\\text{ cm/rok}$, a także wykryto płynne zewnętrzne jądro Księżyca ($r = 362\\text{ km}$ stopionego $\\text{Fe}$ otaczające sztywny rdzeń z $\\text{Fe}$).",
    "id": 362
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Dlaczego wiązkę laserową można przesłać na odległość Ziemia–Księżyc lub skupić soczewką do plamki o średnicy rzędu długości fali $\\lambda$, podczas gdy ze światłem zwykłej żarówki lub diody LED jest to niemożliwe (EFW4 s. 4 i 11)?",
    "options": [
      {
        "text": "Wiązka laserowa ma bardzo małą rozbieżność kątową (równoległy bieg promieni) wymuszoną przez wielokrotne odbicia we wnęce rezonansowej.",
        "isCorrect": true
      },
      {
        "text": "Dzięki wysokiej spójności przestrzennej i czasowej rozmiar plamki w ognisku jest ograniczony jedynie limitem dyfrakcyjnym rzędu $\\lambda$.",
        "isCorrect": true
      },
      {
        "text": "Fotony emitowane przez laser poruszają się w próżni z prędkością większą niż $c$ i nie podlegają zjawisku dyfrakcji na soczewkach w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Światło żarówki nie daje się zogniskować wyłącznie dlatego, że składa się z fotonów o niezerowej masie spoczynkowej i ładunku $+e$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Rezonator optyczny lasera wzmacnia tylko te fotony, które biegną niemal idealnie równolegle do osi wnęki (wielokrotnie odbijając się między zwierciadłami). Zapewnia to równoległy bieg promieni i spójność przestrzenną (płaskie czoło falowe), co pozwala skupić całą moc wiązki w plamce dyfrakcyjnej o rozmiarze rzędu $\\lambda$.",
    "id": 363
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które ze stwierdzeń poprawnie opisują bilans wzmocnienia światła w ośrodku czynnym lasera podczas pojedynczego przejścia wiązki między zwierciadłami rezonatora (EFW4 s. 2–5)?",
    "options": [
      {
        "text": "Szybkość przyrostu liczby fotonów zależy od różnicy emisji wymuszonej i absorpcji: $(B_{21}N_2 - B_{12}N_1)u(\\nu) = B_{21}(N_2 - N_1)u(\\nu)$.",
        "isCorrect": true
      },
      {
        "text": "Ponieważ $B_{12} = B_{21}$, wzmocnienie netto wiązki zachodzi wyłącznie wtedy, gdy spełniony jest warunek inwersji obsadzeń $N_2 > N_1$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Gdy $N_2 < N_1$, ośrodek nadal wzmacnia wiązkę laserową, ponieważ współczynnik emisji wymuszonej $B_{21}$ jest zawsze większy od $B_{12}$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Zwierciadło wyjściowe wnęki rezonansowej przepuszcza przy każdym odbiciu $99\\%$ fotonów, a tylko $1\\%$ zawraca do ośrodka czynnego w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Każdy akt emisji wymuszonej dodaje jeden spójny foton do wiązki (częstość $B_{21}N_2 u(\\nu)$), a każdy akt absorpcji wymuszonej zabiera jeden foton z wiązki (częstość $B_{12}N_1 u(\\nu)$). Ponieważ $B_{12} = B_{21}$, wypadkowa zmiana liczby fotonów jest proporcjonalna do $(N_2 - N_1)u(\\nu)$: dla $N_2 < N_1$ światło jest tłumione (prawo Beera), a dla $N_2 > N_1$ (inwersja obsadzeń) zachodzi lawinowe wzmocnienie. Przez lustro półprzepuszczalne wychodzi ok. $1\\%$ fotonów.",
    "id": 364
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Porównaj rolę czterech poziomów energetycznych w laserze czteropoziomowym ($E_0 < E_1 < E_2 < E_3$, gdzie $E_0$ to stan podstawowy, a przejście laserujące to $E_2 \\to E_1$) ze schematem trójpoziomowym (EFW4 s. 5–6):",
    "options": [
      {
        "text": "W laserze 3-poziomowym dolnym stanem przejścia laserowego jest stan podstawowy, więc trzeba wzbudzić ponad połowę wszystkich atomów w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W laserze 4-poziomowym dolny stan laserujący leży powyżej stanu podstawowego i szybko się opróżnia, co bardzo ułatwia inwersję $N_2 > N_1$.",
        "isCorrect": true
      },
      {
        "text": "W laserze 4-poziomowym inwersja obsadzeń w ogóle nie jest potrzebna, ponieważ emisja laserowa zachodzi wprost ze stanu podstawowego $E_0$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Laser 3-poziomowy wymaga znacznie mniejszej mocy pompowania niż laser 4-poziomowy, gdyż stan podstawowy jest zawsze całkowicie pusty w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W laserze 3-poziomowym przejście laserowe kończy się bezpośrednio na stanie podstawowym $E_1$, który w równowadze skupia niemal $100\\%$ atomów — aby uzyskać $N_2 > N_1$, układ pompujący musi przepompować ponad $50\\%$ wszystkich atomów do stanu $E_2$. W laserze 4-poziomowym (jak He-Ne) dolny poziom przejścia laserowego jest stanem wzbudzonym, który jest niemal pusty i błyskawicznie się opróżnia, więc inwersja obsadzeń powstaje już przy niewielkim pompowaniu.",
    "id": 365
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które właściwości dotyczą MASERA zbudowanego w 1954 roku przez Charlesa Townesa i jaki jest jego związek z laserem (EFW4 s. 4)?",
    "options": [
      {
        "text": "Maser to historyczny poprzednik lasera, działający na tej samej zasadzie emisji wymuszonej, lecz w zakresie mikrofal zamiast światła w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W zakresie mikrofal ($h\\nu \\ll k_B T$) emisja spontaniczna jest znacznie słabsza względem wymuszonej niż dla światła, co ułatwiło budowę.",
        "isCorrect": true
      },
      {
        "text": "Maser działa wyłącznie w oparciu o emisję spontaniczną promieniowania rentgenowskiego podczas hamowania elektronów na powierzchni anody w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Maser został wynaleziony kilkadziesiąt lat po laserze światłowodowym i służy do rozszczepiania jąder uranu za pomocą fal dźwiękowych w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Charles Townes zbudował w 1954 r. maser (Microwave Amplification by Stimulated Emission of Radiation) — odpowiednik lasera wzmacniający promieniowanie mikrofalowe. Ponieważ stosunek współczynnika emisji spontanicznej do wymuszonej rośnie jak $\\nu^3$, dla mikrofal emisja spontaniczna jest o wiele rzędów wielkości wolniejsza niż dla światła widzialnego, przez co łatwiej było jako pierwszą uzyskać akcję maserową.",
    "id": 366
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Które z poniższych zjawisk decydują o liniowej polaryzacji oraz wysokiej monochromatyczności wiązki wychodzącej z wnęki rezonansowej lasera (EFW4 s. 4–5)?",
    "options": [
      {
        "text": "Foton powstały w emisji wymuszonej przejmuje dokładnie tę samą częstotliwość, fazę oraz stan polaryzacji co foton wymuszający.",
        "isCorrect": true
      },
      {
        "text": "Wnęka rezonansowa o określonej długości podtrzymuje tylko wybrane mody fali stojącej, zawężając szerokość linii widmowej wiązki.",
        "isCorrect": true
      },
      {
        "text": "Polaryzacja liniowa wiązki laserowej wynika z obecności swobodnych pozytonów krążących wokół zewnętrznego lustra półprzepuszczalnego.",
        "isCorrect": false
      },
      {
        "text": "Wiązka lasera obejmuje zawsze ciągłe widmo długości fal od nadfioletu do dalekiej podczerwieni, identyczne z widmem ciała czarnego.",
        "isCorrect": false
      }
    ],
    "explanation": "W akcie emisji wymuszonej nowy foton jest wierną kopią fotonu wymuszającego: ma tę samą energię $h\\nu$ (monochromatyczność), fazę (spójność), kierunek pędu (równoległość) oraz polaryzację. Dodatkowo rezonator optyczny selekcjonuje mody rezonansowe (oraz często polaryzację np. przez okienka Brewstera), dając spójne, monochromatyczne i liniowo spolaryzowane światło.",
    "id": 367
  },
  {
    "category": "4. Lasery — fizyka, zasada działania i zastosowania",
    "text": "Na wykładzie (EFW4 s. 9 i 11) obok zastosowań medycznych i pomiarowych omówiono również przemysłowe, militarne i informatyczne zastosowania laserów. Które ze stwierdzeń są poprawne?",
    "options": [
      {
        "text": "Duża gęstość mocy w małej plamce ogniska umożliwia precyzyjne cięcie i spawanie metali oraz budowę bojowych dział laserowych w tym doświadczeniu.",
        "isCorrect": true
      },
      {
        "text": "W napędach optycznych (CD, DVD, Blu-ray) zogniskowana wiązka laserowa służy do bezkontaktowego odczytu (i zapisu) mikroskopijnych wgłębień.",
        "isCorrect": true
      },
      {
        "text": "Cięcie metali wiązką laserową jest możliwe wyłącznie dlatego, że fotony światła widzialnego wywołują rozpad alfa jąder żelaza według tego modelu.",
        "isCorrect": false
      },
      {
        "text": "W napędach optycznych CD i Blu-ray do odczytu danych używa się niespójnego promieniowania cieplnego z miniaturowego włókna wolframowego w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Możliwość zogniskowania spójnej wiązki laserowej w plamce rzędu długości fali $\\lambda$ daje ogromne natężenie promieniowania (moc na jednostkę powierzchni), co pozwala na lokalne topnienie i odparowanie materiału przy cięciu i spawaniu laserowym oraz w działach laserowych, a w nośnikach CD/DVD/Blu-ray na odczyt submikrometrowych struktur danych.",
    "id": 368
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Na wykładzie (EFW5 s. 3) omówiono bilans energetyczny tworzenia cząsteczki $\\text{NaCl}$ z neutralnych atomów sodu i chloru. Które wartości i wnioski z tego przykładu są prawdziwe?",
    "options": [
      {
        "text": "Energia jonizacji sodu wynosi $5{,}1\\text{ eV}$, a powinowactwo elektronowe chloru $3{,}8\\text{ eV}$, więc utworzenie odległych jonów wymaga $1{,}3\\text{ eV}$.",
        "isCorrect": true
      },
      {
        "text": "Przy zbliżeniu jonów $\\text{Na}^+$ i $\\text{Cl}^-$ na odległość równowagową $2{,}4\\text{ Å}$ przyciąganie kulombowskie obniża energię układu poniżej zera.",
        "isCorrect": true
      },
      {
        "text": "Samo przeniesienie elektronu ze swobodnego atomu sodu na bardzo odległy atom chloru uwalnia netto $8{,}9\\text{ eV}$ energii bez udziału sił Coulomba w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Przy zmniejszaniu odległości poniżej $2{,}4\\text{ Å}$ energia potencjalna spada do $-\\infty$, ponieważ zakaz Pauliego przyciąga jądra do siebie w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW5 s. 3 oderwanie elektronu od atomu $\\text{Na}$ kosztuje $+5{,}1\\text{ eV}$ (energia jonizacji), a przyłączenie go do atomu $\\text{Cl}$ oddaje $3{,}8\\text{ eV}$ (powinowactwo elektronowe). W nieskończonej odległości para jonów $\\text{Na}^+ + \\text{Cl}^-$ ma więc energię o $5{,}1 - 3{,}8 = +1{,}3\\text{ eV}$ wyższą niż para obojętnych atomów. Dopiero przyciąganie elektrostatyczne jonów przy zbliżeniu do $r_0 = 2{,}4\\text{ Å}$ daje głębokie minimum energii (wiązanie jonowe), a dla $r < 2{,}4\\text{ Å}$ energia gwałtownie rośnie wskutek osłabienia ekranowania jąder i zakazu Pauliego.",
    "id": 369
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Porównaj parzystą (symetryczną) i nieparzystą (antysymetryczną) przestrzenne funkcje falowe elektronu w jonie molekularnym $\\text{H}_2^+$ oraz w cząsteczce $\\text{H}_2$ (EFW5 s. 4 i 13):",
    "options": [
      {
        "text": "Dla funkcji parzystej ($\\psi_A + \\psi_B$) gęstość prawdopodobieństwa między jądrami jest duża, co silnie wiąże oba protony (stan wiążący o niższej energii).",
        "isCorrect": true
      },
      {
        "text": "W cząsteczce $\\text{H}_2$ dwa elektrony w przestrzennym stanie symetrycznym muszą mieć zgodnie z zakazem Pauliego antyrównoległe spiny ($\\uparrow\\downarrow$).",
        "isCorrect": true
      },
      {
        "text": "Dla funkcji nieparzystej ($\\psi_A - \\psi_B$) elektron przebywa głównie w samym środku między jądrami, co daje najniższą możliwą energię wiązania w tym doświadczeniu.",
        "isCorrect": false
      },
      {
        "text": "Minimum energii dla wiązania kowalencyjnego w cząsteczce $\\text{H}_2$ występuje dopiero wtedy, gdy oba elektrony mają spiny równoległe ($\\uparrow\\uparrow$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ze względu na symetrię potencjału dwóch protonów funkcja falowa elektronu może być parzysta ($\\psi_A + \\psi_B$) lub nieparzysta ($\\psi_A - \\psi_B$). Funkcja nieparzysta zeruje się w połowie odległości między jądrami — elektron przebywa z dala od środka molekuły, gdzie potencjał jest słabo wiążący, więc stan ten ma wyższą energię (antywiażący). Stan parzysty skupia ładunek ujemny między protonami, dając minimum energii przy $R \\approx 1{,}1\\text{ Å}$ (w $\\text{H}_2^+$) / $0{,}74\\text{ Å}$ (w $\\text{H}_2$ przy antyrównoległych spinach elektronów).",
    "id": 370
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Co przedstawia omawiany na wykładzie (EFW5 s. 5) trójkąt van Arkela-Ketelaara dotyczący wiązań chemicznych w ciałach stałych?",
    "options": [
      {
        "text": "Pokazuje, że czyste wiązania jonowe, kowalencyjne i metaliczne to trzy skrajne przypadki, między którymi istnieje ciągłe przejście.",
        "isCorrect": true
      },
      {
        "text": "Charakter wiązania w danym związku zależy od średniej elektroujemności pierwiastków oraz od różnicy ich wartości elektroujemności.",
        "isCorrect": true
      },
      {
        "text": "Dowodzi, że żaden związek chemiczny w przyrodzie nie może wykazywać jednocześnie cech częściowo jonowych i częściowo kowalencyjnych.",
        "isCorrect": false
      },
      {
        "text": "Przedstawia trzy dozwolone układy krystalograficzne w trójwymiarowej przestrzeni dla kryształów molekularnych i gazów szlachetnych.",
        "isCorrect": false
      }
    ],
    "explanation": "Trójkąt van Arkela-Ketelaara (EFW5 s. 5, „Nie tylko metaliczne, kowalencyjne i jonowe…”) ma w wierzchołkach idealne wiązanie metaliczne (mała elektroujemność, $\\Delta\\chi \\approx 0$), kowalencyjne (duża elektroujemność, $\\Delta\\chi \\approx 0$) oraz jonowe (duża różnica elektroujemności $\\Delta\\chi$). Większość rzeczywistych materiałów leży na bokach lub wewnątrz trójkąta, wykazując charakter pośredni.",
    "id": 371
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które z poniższych nazw należą do siedmiu układów krystalograficznych w przestrzeni trójwymiarowej (3D) wymienionych na wykładzie (EFW5 s. 7)?",
    "options": [
      {
        "text": "Układ regularny, tetragonalny, rombowy oraz heksagonalny (należące do 7 układów w przestrzeni 3D).",
        "isCorrect": true
      },
      {
        "text": "Układ trójskośny, jednoskośny oraz trygonalny (łącznie 7 układów dających 14 typów sieci Bravais).",
        "isCorrect": true
      },
      {
        "text": "Układ amorficzny, polimerowy, izotopowy oraz plazmowy (opisujące ciecze przechłodzone oraz szkła).",
        "isCorrect": false
      },
      {
        "text": "Układ sferyczny, cylindryczny, paraboliczny oraz hiperboliczny (opisujące orbitale atomu wodoru).",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW5 s. 7 wymieniono wszystkie 7 układów krystalograficznych w 3D: regularny, tetragonalny, rombowy, heksagonalny, trójskośny, jednoskośny oraz trygonalny (w których wyróżnia się łącznie 14 typów sieci przestrzennych Bravais). Szkło i polimery są natomiast przykładami ciał amorficznych (bez sieci krystalicznej).",
    "id": 372
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Porównaj strukturę wewnętrzną i przykłady monokryształów oraz polikryształów przedstawione na wykładzie (EFW5 s. 10):",
    "options": [
      {
        "text": "Monokryształ ma jedną ciągłą sieć krystaliczną w całej objętości (np. monokrystaliczny $\\text{Si}$, szafir $\\text{Al}_2\\text{O}_3$, $\\text{NaCl}$).",
        "isCorrect": true
      },
      {
        "text": "Polikryształ składa się z wielu małych, różnie zorientowanych ziaren krystalicznych, jak mosiądz, miedź czy polikrystaliczny $\\text{Si}$.",
        "isCorrect": true
      },
      {
        "text": "Polikryształ nie posiada żadnego uporządkowania sieciowego nawet wewnątrz pojedynczych ziaren i jest synonimem cieczy przechłodzonej w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Typowe metale konstrukcyjne używane w technice (np. drut miedziany lub mosiądz) są zawsze idealnymi monokryształami bez granic ziaren w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W monokrysztale (np. hodowany walec $\\text{Si}$ do procesorów, szafir $\\text{Al}_2\\text{O}_3$, naturalny kryształ $\\text{NaCl}$) porządek sieciowy rozciąga się bez przerw na całą próbkę. W polikrysztale (np. zwykła miedź o ziarnach rzędu $30\\text{ }\\mu\\text{m}$, mosiądz, poly-Si w panelach słonecznych) materiał składa się z mnóstwa drobnych monokryształków (ziaren) przedzielonych granicami ziaren.",
    "id": 373
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które wartości i wnioski z tabeli oporu właściwego $\\rho$ ciał stałych w temperaturze $T = 293\\text{ K}$ (EFW5 s. 12) są prawdziwe?",
    "options": [
      {
        "text": "Najmniejszy opór właściwy w tabeli ma srebro ($1{,}59\\cdot 10^{-8}\\text{ }\\Omega\\cdot\\text{m}$), a zaraz za nim czysta miedź niezależnie od warunków.",
        "isCorrect": true
      },
      {
        "text": "Rozpiętość oporu właściwego między metalami ($10^{-8}\\text{ }\\Omega\\cdot\\text{m}$) a kwarcem ($10^{17}\\text{ }\\Omega\\cdot\\text{m}$) to 25 rzędów.",
        "isCorrect": true
      },
      {
        "text": "Czysty krzem ($\\rho \\approx 640\\text{ }\\Omega\\cdot\\text{m}$) przewodzi prąd elektryczny w temperaturze pokojowej lepiej niż srebro i miedź w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Opór właściwy półprzewodników i izolatorów różni się od oporu metali jedynie o kilkanaście procent i wyjaśnia go sam model Drudego w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Tabela na slajdzie EFW5 s. 12 pokazuje gigantyczną rozpiętość oporu właściwego $\\rho$ w $293\\text{ K}$: metale ($\\text{Ag } 1{,}59\\cdot 10^{-8}$, $\\text{Cu } 1{,}72\\cdot 10^{-8}$, $\\text{Au } 2{,}44\\cdot 10^{-8}$, $\\text{Pb } 2{,}2\\cdot 10^{-7}\\text{ }\\Omega\\cdot\\text{m}$), półprzewodniki ($\\text{C } 3{,}5\\cdot 10^{-5}$, $\\text{Ge } 0{,}46$, $\\text{Si } 640\\text{ }\\Omega\\cdot\\text{m}$) oraz izolatory (drewno $10^8$–$10^{11}$, guma $10^{13}$, szkło $10^{10}$–$10^{14}$, kwarc $7{,}5\\cdot 10^{17}\\text{ }\\Omega\\cdot\\text{m}$). Tak ogromnej różnicy (ponad 25 rzędów wielkości) nie wyjaśnia sama koncentracja elektronów w modelu Drudego — konieczna jest teoria pasmowa.",
    "id": 374
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które ze stwierdzeń poprawnie opisują rozkład Fermiego-Diraca oraz obsadzenie pasm energetycznych w temperaturze zera bezwzględnego ($T = 0\\text{ K}$) i w $T > 0\\text{ K}$ (EFW5 s. 14)?",
    "options": [
      {
        "text": "Rozkład Fermiego-Diraca określa prawdopodobieństwo obsadzenia stanu o energii $E$ przez elektrony podlegające zakazowi Pauliego w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W temperaturze $T = 0\\text{ K}$ wszystkie dozwolone stany poniżej energii Fermiego $E_F$ są zajęte, a wszystkie powyżej $E_F$ są wolne.",
        "isCorrect": true
      },
      {
        "text": "W temperaturze $T = 0\\text{ K}$ wszystkie elektrony w krysztale gromadzą się na jednym najniższym poziomie bez względu na swój spin w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W półprzewodnikach i izolatorach poziom Fermiego $E_F$ leży zawsze głęboko wewnątrz całkowicie zapełnionego pasma walencyjnego w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Elektrony są fermionami (obowiązuje zakaz Pauliego), więc prawdopodobieństwo obsadzenia stanu o energii $E$ opisuje rozkład Fermiego-Diraca $f(E) = \\frac{1}{e^{(E-E_F)/(k_B T)}+1}$. W $T = 0\\text{ K}$ jest to funkcja schodkowa: $f(E) = 1$ dla $E < E_F$ (wszystkie stany zajęte) oraz $f(E) = 0$ dla $E > E_F$ (wszystkie stany puste). W półprzewodnikach i izolatorach $E_F$ leży wewnątrz przerwy energetycznej $E_g$.",
    "id": 375
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Przeanalizuj konfigurację elektronową domieszki donorowej arsenu ($\\text{As}: [\\text{Ar}]4s^2 3d^{10} 4p^3$, grupa V) oraz akceptorowej glinu ($\\text{Al}$, grupa III) wprowadzonych do sieci krzemu ($\\text{Si}: 1s^2 2s^2 2p^6 3s^2 3p^2$, grupa IV; EFW5 s. 15):",
    "options": [
      {
        "text": "Atom arsenu ma 5 elektronów walencyjnych, z których 4 tworzą wiązania z $\\text{Si}$, a piąty tworzy poziom donorowy pod pasmem przewodnictwa.",
        "isCorrect": true
      },
      {
        "text": "Atom glinu ma 3 elektrony walencyjne ($3s^2 3p^1$), więc wprowadza poziom akceptorowy tuż nad pasmem walencyjnym i generuje dziurę w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Po domieszkowaniu krzemu arsenem kryształ staje się naładowany ujemnie jako całość, a po domieszkowaniu glinem ma ładunek dodatni w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Poziom donorowy arsenu leży głęboko w paśmie walencyjnym, przez co domieszkowanie zmniejsza przewodnictwo krzemu w $T = 300\\text{ K}$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Krzem ma 4 elektrony walencyjne ($3s^2 3p^2$) i tworzy 4 wiązania kowalencyjne w strukturze diamentu. Domieszka z grupy V (np. $\\text{As}, \\text{P}$) ma 5 elektronów walencyjnych — piąty elektron jest bardzo słabo związany (poziom donorowy blisko dna pasma przewodnictwa) i w $T=300\\text{ K}$ staje się elektronem przewodnictwa (typ $n$). Domieszka z grupy III (np. $\\text{Al}, \\text{Ga}, \\text{B}, \\text{In}$) ma 3 elektrony walencyjne — jej poziom akceptorowy leży tuż nad wierzchołkiem pasma walencyjnego, łatwo przechwytując elektron z pasma walencyjnego i pozostawiając w nim ruchomą dziurę (typ $p$). Oba kryształy są elektrycznie obojętne jako całość!",
    "id": 376
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Co znajduje się wewnątrz warstwy zubożonej niespolaryzowanego złącza $p$–$n$ i dlaczego dyfuzja elektronów z obszaru $n$ do $p$ oraz dziur z $p$ do $n$ nie trwa w nieskończoność (EFW5 s. 16)?",
    "options": [
      {
        "text": "Po rekombinacji ruchomych nośników przy granicy pozostają odsłonięte, nieruchome jony: dodatnie donory w obszarze $n$ i ujemne akceptory w $p$.",
        "isCorrect": true
      },
      {
        "text": "Wytworzone przez te nieruchome jony wewnętrzne pole elektryczne (zwrócone od $n$ do $p$) tworzy barierę potencjału, która hamuje dalszą dyfuzję.",
        "isCorrect": true
      },
      {
        "text": "W obszarze $p$ warstwy zubożonej gromadzi się nieruchomy ładunek dodatni, a w obszarze $n$ nieruchomy ładunek ujemny jonów sieci według tego modelu.",
        "isCorrect": false
      },
      {
        "text": "Dyfuzja ustaje dopiero wtedy, gdy wszystkie elektrony i dziury w całej objętości diody ulegną całkowitej anihilacji z emisją fotonów gamma w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W obszarze $n$ atomy donorowe po oddaniu elektronu są nieruchomymi jonami dodatnimi, a w obszarze $p$ atomy akceptorowe po przyjęciu elektronu są nieruchomymi jonami ujemnymi. Gdy przy granicy złącza ruchome elektrony i dziury dyfundują i rekombinują ze sobą, odsłaniają te nieruchome jony: dodatnie po stronie $n$ i ujemne po stronie $p$. Powstałe w ten sposób wewnętrzne pole elektryczne w warstwie zubożonej przeciwstawia się dalszej dyfuzji nośników większościowych.",
    "id": 377
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które relacje między prądem emitera $I_E$, bazy $I_B$ oraz kolektora $I_C$ obowiązują w tranzystorze bipolarnym $n$–$p$–$n$ pracującym jako wzmacniacz i dlaczego baza musi być bardzo cienka (EFW5 s. 18)?",
    "options": [
      {
        "text": "Z prawa Kirchhoffa $I_E = I_B + I_C$, przy czym dzięki bardzo cienkiej bazie niemal cały prąd emitera trafia do kolektora ($I_C \\approx I_E$, $I_B \\ll I_C$).",
        "isCorrect": true
      },
      {
        "text": "Niewielkie zmiany małego prądu bazy $I_B$ (lub napięcia baza–emiter) sterują wielokrotnie większym prądem płynącym w obwodzie emiter–kolektor w tym doświadczeniu.",
        "isCorrect": true
      },
      {
        "text": "Warstwa bazy musi być jak najgrubsza, aby wszystkie elektrony wstrzyknięte z emitera zdążyły zrekombinować z dziurami przed dotarciem do kolektora w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W tranzystorze bipolarnym pracującym jako wzmacniacz prąd bazy $I_B$ jest zawsze kilkaset razy większy od prądu kolektora $I_C$ oraz prądu emitera $I_E$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W tranzystorze bipolarnym (EFW5 s. 18) złącze emiter–baza jest spolaryzowane w kierunku przewodzenia, a baza–kolektor w kierunku zaporowym. Ponieważ środkowa warstwa (baza) jest niezwykle cienka i słabo domieszkowana, tylko drobny ułamek ($<1\\%$) nośników wstrzykniętych z emitera rekombinuje w bazie (tworząc mały prąd $I_B$), a reszta przechodzi do kolektora ($I_C \\approx I_E$). Dzięki temu mały prąd $I_B$ steruje dużym prądem $I_C$.",
    "id": 378
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Jaki warunek energetyczny musi spełniać foton padający na ogniwo fotowoltaiczne, aby wygenerować parę elektron–dziura, i w jakim celu buduje się ogniwa wielowarstwowe (wielozłączowe; EFW5 s. 19–20)?",
    "options": [
      {
        "text": "Energia fotonu musi być co najmniej równa przerwie energetycznej ($h\\nu \\ge E_g$), aby przenieść elektron do pasma przewodnictwa.",
        "isCorrect": true
      },
      {
        "text": "Ogniwa wielowarstwowe łączą materiały o różnych przerwach $E_g$, dzięki czemu lepiej wykorzystują widmo słoneczne i mają wyższą sprawność.",
        "isCorrect": true
      },
      {
        "text": "Największy prąd elektryczny w ogniwie fotowoltaicznym generują fotony o energii znacznie mniejszej od przerwy energetycznej ($h\\nu \\ll E_g$).",
        "isCorrect": false
      },
      {
        "text": "Ogniwo fotowoltaiczne działa wyłącznie w oparciu o zewnętrzne zjawisko fotoelektryczne, w którym elektrony uciekają z metalu w próżnię.",
        "isCorrect": false
      }
    ],
    "explanation": "W ogniwie słonecznym (EFW5 s. 19) zachodzi wewnętrzne zjawisko fotoelektryczne: foton o energii $h\\nu \\ge E_g$ przenosi elektron z pasma walencyjnego do pasma przewodnictwa, a pole elektryczne złącza $p$–$n$ rozdziela powstałą parę elektron–dziura. Fotony o $h\\nu < E_g$ nie są absorbowane, a nadwyżka $h\\nu - E_g$ zamienia się w ciepło. Stosując ogniwa wielowarstwowe o malejących przerwach $E_g$ dla kolejnych warstw, można wykorzystać różne części widma słonecznego i osiągnąć sprawność przekraczającą $45\\%$.",
    "id": 379
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Kto, w którym roku i dla jakiego pierwiastka odkrył zjawisko nadprzewodnictwa oraz jakie cechy wykazuje przejście do stanu nadprzewodzącego (EFW5 s. 21)?",
    "options": [
      {
        "text": "Odkrył je Heike Kamerlingh Onnes w 1911 roku, obserwując spadek oporu elektrycznego rtęci ($\\text{Hg}$) do zera w temperaturze ok. $4{,}2\\text{ K}$.",
        "isCorrect": true
      },
      {
        "text": "W temperaturze krytycznej $T_c$ zachodzi przejście fazowe, któremu oprócz zaniku oporu i efektu Meissnera towarzyszy skok ciepła właściwego w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Zjawisko nadprzewodnictwa jest nieodwracalne: po przekroczeniu pola krytycznego $B_c$ materiał traci nadprzewodnictwo na zawsze bez powrotu w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W stanie nadprzewodzącym podatność magnetyczna materiału jest dodatnia i wynosi dokładnie $\\chi = +1$, co odpowiada idealnemu paramagnetykowi w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW5 s. 21 nadprzewodnictwo odkrył H. Kamerlingh Onnes w 1911 r. w rtęci ($\\text{Hg}$) schłodzonej ciekłym helem do ok. $4{,}2\\text{ K}$. Nadprzewodnik ma opór równy dokładnie zeru oraz wypycha pole magnetyczne (efekt Meissnera, idealny diamagnetyk o podatności magnetycznej $\\chi = -1$). Przejście w $T_c$ jest przejściem fazowym (skok ciepła właściwego), a zniszczenie nadprzewodnictwa polem $B > B_c$ jest całkowicie odwracalne po usunięciu pola.",
    "id": 380
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Czym z punktu widzenia zachowania pola magnetycznego różni się idealny przewodnik (o samym zerowym oporze $\\rho = 0$) od prawdziwego nadprzewodnika wykazującego efekt Meissnera (EFW5 s. 21)?",
    "options": [
      {
        "text": "Nadprzewodnik schłodzony poniżej $T_c$ w zewnętrznym polu magnetycznym aktywnie wypycha linie tego pola ze swojego wnętrza ($B = 0$).",
        "isCorrect": true
      },
      {
        "text": "W idealnym przewodniku bez efektu Meissnera prawo indukcji Faradaya jedynie zamrażałoby stan pola obecnego wewnątrz przed schłodzeniem.",
        "isCorrect": true
      },
      {
        "text": "Efekt Meissnera jest zwykłym skutkiem prawa Ohma i zachodzi w każdym metalu natychmiast po obniżeniu jego temperatury poniżej $0^\\circ\\text{C}$.",
        "isCorrect": false
      },
      {
        "text": "Nadprzewodnik w stanie Meissnera silnie przyciąga i zagęszcza linie zewnętrznego pola magnetycznego w swoim geometrycznym środku.",
        "isCorrect": false
      }
    ],
    "explanation": "Sam warunek $\\rho = 0$ (idealny przewodnik) oznaczałby jedynie $\\partial\\vec{B}/\\partial t = 0$ wewnątrz próbki — gdyby więc schłodzić próbkę w zewnętrznym polu magnetycznym, pole pozostałoby uwięzione w środku. Efekt Meissnera dowodzi, że nadprzewodnictwo to stan termodynamiczny (idealny diamagnetyzm, $\\chi = -1$), w którym prądy powierzchniowe aktywnie wypychają pole z wnętrza ($B=0$) niezależnie od kolejności chłodzenia i włączania pola.",
    "id": 381
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Porównaj wykresy namagnesowania oraz zachowanie nadprzewodników I i II rodzaju w rosnącym zewnętrznym polu magnetycznym $H$ w stałej temperaturze $T < T_c$ (EFW5 s. 23):",
    "options": [
      {
        "text": "W nadprzewodniku I rodzaju dla $H < H_c$ zachodzi pełny efekt Meissnera, a w jednym niskim polu krytycznym $H_c$ nadprzewodnictwo zanika.",
        "isCorrect": true
      },
      {
        "text": "W nadprzewodniku II rodzaju pełny efekt Meissnera trwa do $H_{c1}$, a między $H_{c1}$ i wysokim $H_{c2}$ istnieje stan mieszany (opór zero).",
        "isCorrect": true
      },
      {
        "text": "W stanie mieszanym ($H_{c1} < H < H_{c2}$) nadprzewodnik II rodzaju całkowicie traci swój zerowy opór elektryczny i staje się izolatorem.",
        "isCorrect": false
      },
      {
        "text": "Pole krytyczne $H_c$ w czystych metalach I rodzaju osiąga wartości rzędu $100\\text{ T}$, a pole $H_{c2}$ w II rodzaju jest poniżej $0{,}01\\text{ T}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Nadprzewodniki I rodzaju (czyste metale, np. $\\text{Hg, Pb, Al}$) mają jedno niskie pole krytyczne $H_c$ (zwykle ułamek tesli), powyżej którego nadprzewodnictwo skokowo znika. Nadprzewodniki II rodzaju (stopy i ceramiki, np. $\\text{NbTi, YBCO}$) mają dwa pola krytyczne: od $0$ do $H_{c1}$ (stan Meissnera) i od $H_{c1}$ do $H_{c2}$ (stan mieszany, w którym pole przenika w postaci skwantowanych worteksów $\\Phi_0 = h/(2e)$, lecz materiał poza rdzeniami wirów nadal przewodzi prąd bez oporu aż do $H_{c2} \\sim 100\\text{ T}$).",
    "id": 382
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które informacje o nadprzewodnikach wysokotemperaturowych z rodziny miedzianów (YBCO, BSCCO) oraz wodorków ($\\text{LaH}_{10}$) podano na wykładzie (EFW5 s. 25)?",
    "options": [
      {
        "text": "Związek $\\text{YBCO}$ ma temperaturę krytyczną $T_c = 93\\text{ K}$, a rodzina miedzianów $\\text{BSCCO}$ osiąga wartości $T_c = 33$–$104\\text{ K}$.",
        "isCorrect": true
      },
      {
        "text": "Wodorek lantanu $\\text{LaH}_{10}$ osiąga $T_c = 250\\text{ K}$ ($-23^\\circ\\text{C}$), ale tylko pod ogromnym ciśnieniem $p = 160\\text{ GPa}$.",
        "isCorrect": true
      },
      {
        "text": "Wszystkie nadprzewodniki miedzianowe $\\text{YBCO}$ oraz $\\text{BSCCO}$ należą do nadprzewodników I rodzaju i są czystymi metalami alkalicznymi.",
        "isCorrect": false
      },
      {
        "text": "Związek $\\text{LaH}_{10}$ wykazuje stabilne nadprzewodnictwo w temperaturze $+250^\\circ\\text{C}$ przy normalnym ciśnieniu atmosferycznym $1\\text{ atm}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW5 s. 25 zestawiono trzy przykłady nadprzewodników wysokotemperaturowych: ceramiczne miedziany $\\text{YBCO}$ ($T_c = 93\\text{ K}$) i $\\text{BSCCO}$ ($T_c = 33$–$104\\text{ K}$), które działają powyżej temperatury wrzenia ciekłego azotu ($77\\text{ K}$) przy normalnym ciśnieniu, oraz wodorek $\\text{LaH}_{10}$, który ma rekordowo wysokie $T_c = 250\\text{ K}$ ($-23^\\circ\\text{C}$), lecz wyłącznie pod gigantycznym ciśnieniem $160\\text{ GPa}$.",
    "id": 383
  },
  {
    "category": "5. Fizyka materii skondensowanej — wiązania, kryształy, półprzewodniki, nadprzewodniki",
    "text": "Które praktyczne zastosowania nadprzewodników przedstawiono na wykładzie EFW5 (s. 26)?",
    "options": [
      {
        "text": "Elektromagnesy nadprzewodzące w tomografii rezonansu magnetycznego (MRI) oraz w szybkiej kolei magnetycznej Maglev.",
        "isCorrect": true
      },
      {
        "text": "Bezstratny przesył dużych prądów w kablach oraz nadprzewodzące wnęki rezonansowe RF służące do akceleracji cząstek.",
        "isCorrect": true
      },
      {
        "text": "Włókna grzejne w wysokotemperaturowych piecach oporowych wydzielające duże ciepło Joule'a dzięki zerowemu oporowi.",
        "isCorrect": false
      },
      {
        "text": "Warstwy absorbujące pole magnetyczne w rdzeniach klasycznych transformatorów pracujących w temperaturze $+500^\\circ\\text{C}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW5 s. 26 wymieniono główne zastosowania nadprzewodników: pociągi na poduszce magnetycznej (Maglev), skanery rezonansu magnetycznego (MRI), kable do przesyłu dużych prądów bez strat energii, silne magnesy nadprzewodzące oraz nadprzewodzące wnęki rezonansowe służące do przyspieszania cząstek w akceleratorach.",
    "id": 384
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które z poniższych par nuklidów poprawnie ilustrują definicje izotopów ($Z = \\text{const}$), izotonów ($N = A - Z = \\text{const}$) oraz izobarów ($A = \\text{const}$) z wykładu (EFW6 s. 2)?",
    "options": [
      {
        "text": "Nuklidy $^{12}_6\\text{C}$ i $^{14}_6\\text{C}$ są izotopami węgla ($Z=6$), natomiast $^{14}_6\\text{C}$ i $^{14}_7\\text{N}$ są izobarami ($A=14$).",
        "isCorrect": true
      },
      {
        "text": "Nuklidy $^{14}_6\\text{C}$ ($N = 14 - 6 = 8$) oraz $^{16}_8\\text{O}$ ($N = 16 - 8 = 8$) są izotonami, ponieważ mają po $8$ neutronów w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Nuklidy $^{14}_6\\text{C}$ oraz $^{14}_7\\text{N}$ są izotopami tego samego pierwiastka chemicznego, ponieważ mają tę samą liczbę masową $A$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Izotony to jądra o identycznej liczbie protonów $Z$ i różnej liczbie neutronów $N$, mające zawsze takie same własności chemiczne według tego modelu.",
        "isCorrect": false
      }
    ],
    "explanation": "Z definicji (EFW6 s. 2): izotopy mają tę samą liczbę protonów $Z$ (ten sam pierwiastek, np. $^{12}_6\\text{C}$ i $^{14}_6\\text{C}$), izobary mają tę samą liczbę masową $A = Z + N$ (np. $^{14}_6\\text{C}$ i $^{14}_7\\text{N}$), a izotony mają tę samą liczbę neutronów $N = A - Z$ (np. $^{14}_6\\text{C}$ oraz $^{15}_7\\text{N}$ i $^{16}_8\\text{O}$, w których $N = 8$).",
    "id": 385
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Jak wygląda rozkład gęstości ładunku (i materii jądrowej) wewnątrz jądra atomowego w funkcji odległości $r$ od środka oraz jaka jest wartość tej gęstości (EFW6 s. 2)?",
    "options": [
      {
        "text": "Gęstość materii jądrowej jest niemal stała we wnętrzu każdego jądra i wynosi ok. $2\\cdot 10^{17}\\text{ kg/m}^3$ ($14$ rzędów wielkości więcej niż w zwykłej materii).",
        "isCorrect": true
      },
      {
        "text": "Jedna łyżeczka materii jądrowej ważyłaby ok. $1{,}2\\cdot 10^{12}\\text{ ton}$, ponieważ objętość jądra $V \\propto R^3 \\propto A$ rośnie proporcjonalnie do jego masy.",
        "isCorrect": true
      },
      {
        "text": "Gęstość materii jądrowej rośnie proporcjonalnie do trzeciej potęgi liczby masowej $A^3$, więc ciężkie jądra uranu są miliony razy gęstsze od jąder helu w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Cały ładunek jądra jest skupiony w geometrycznym punkcie $r=0$, a poza nim gęstość materii jądrowej jest o cztery rzędy wielkości mniejsza od gęstości wody w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ponieważ promień jądra wyraża się wzorem $R = r_0 A^{1/3}$ ($r_0 = 1{,}2\\text{ fm}$), objętość jądra $V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi r_0^3 A$ jest wprost proporcjonalna do liczby nukleonów $A$. Stąd gęstość materii jądrowej $\\rho = M/V$ jest niezależna od $A$ (taka sama dla lekkich i ciężkich jąder) i wynosi ok. $2\\cdot 10^{17}\\text{ kg/m}^3$ — o 14 rzędów wielkości więcej niż dla zwykłej materii.",
    "id": 386
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Porównaj wykresy potencjału oddziaływania $V(r)$ dla pary neutron–proton oraz pary proton–proton omawiane przy siłach jądrowych na wykładzie (EFW6 s. 4 i 10):",
    "options": [
      {
        "text": "Dla obu par na bardzo małych odległościach ($r \\sim 1$–$2\\text{ fm}$) działa to samo silne przyciąganie jądrowe tworzące studnię potencjału.",
        "isCorrect": true
      },
      {
        "text": "Dla pary proton–proton na większych odległościach występuje dodatkowo dodatnia bariera odpychania kulombowskiego, której nie ma dla neutronu.",
        "isCorrect": true
      },
      {
        "text": "Oddziaływanie silne działa wyłącznie między dwoma neutronami, natomiast proton i neutron przyciągają się w jądrze jedynie siłą grawitacji.",
        "isCorrect": false
      },
      {
        "text": "Dla pary neutron–proton istnieje wysoka bariera kulombowska o wysokości $20\\text{ MeV}$, która uniemożliwia wychwyt powolnych neutronów przez jądra.",
        "isCorrect": false
      }
    ],
    "explanation": "Siły jądrowe (przejaw oddziaływania silnego) są krótkozasięgowe ($\\sim \\text{fm}$) i niezależne od ładunku elektrycznego (działają tak samo dla $p$-$p$, $n$-$p$, $n$-$n$). Jednak dla dwóch protonów (lub cząstki $\\alpha$ i jądra) poza zasięgiem sił jądrowych działa długozasięgowe odpychanie elektrostatyczne Coulomba, które tworzy dodatnią barierę potencjału ($V \\approx 20\\text{ MeV}$ w ciężkich jądrach). Neutron jako cząstka obojętna nie odczuwa bariery kulombowskiej ($V(r) = 0$ poza zasięgiem sił silnych).",
    "id": 387
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń poprawnie interpretują pięć kolejnych wyrazów w półempirycznym wzorze von Weizsäckera (model kroplowy) na energię wiązania jądra $B(A,Z)$ (EFW6 s. 4)?",
    "options": [
      {
        "text": "Wyraz objętościowy $+a_V A$ wynika z wysycenia sił jądrowych, a wyraz powierzchniowy $-a_S A^{2/3}$ zmniejsza wiązanie nukleonów na brzegu.",
        "isCorrect": true
      },
      {
        "text": "Wyraz kulombowski $-a_C Z(Z-1)A^{-1/3}$ opisuje odpychanie protonów, a wyrazy symetrii i parzystości wynikają z zakazu Pauliego.",
        "isCorrect": true
      },
      {
        "text": "Wyraz kulombowski ma znak dodatni i zwiększa energię wiązania ciężkich jąder proporcjonalnie do kwadratu liczby wszystkich neutronów $N^2$.",
        "isCorrect": false
      },
      {
        "text": "Wyraz objętościowy rośnie z kwadratem liczby masowej $A^2$, ponieważ każdy nukleon przyciąga się tak samo ze wszystkimi w całym jądrze.",
        "isCorrect": false
      }
    ],
    "explanation": "W modelu kroplowym von Weizsäckera (EFW6 s. 4) energia wiązania składa się z 5 członów: 1) objętościowego $+a_V A$ (każdy nukleon oddziałuje tylko z najbliższymi sąsiadami), 2) powierzchniowego $-a_S A^{2/3}$ (nukleony na powierzchni mają mniej sąsiadów, analogia do napięcia powierzchniowego), 3) kulombowskiego $-a_C Z(Z-1)/A^{1/3}$ (odpychanie protonów osłabia wiązanie), 4) symetrii $-a_A(A-2Z)^2/A$ (faworyzuje $N \\approx Z$) oraz 5) parzystości (dodatni dla jąder parzysto-parzystych, ujemny dla nieparzysto-nieparzystych).",
    "id": 388
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Na krzywej energii wiązania w przeliczeniu na jeden nukleon $B/A$ w funkcji liczby masowej $A$ (EFW6 s. 6) w obszarze lekkich jąder widoczne są bardzo ostre lokalne maksima (piki). Dla jakich jąder występują i jakie to ma znaczenie?",
    "options": [
      {
        "text": "Występują one dla lekkich jąder parzysto-parzystych jak $^4_2\\text{He}, {}^{12}_6\\text{C}, {}^{16}_8\\text{O}$, w których nukleony tworzą sparowane układy.",
        "isCorrect": true
      },
      {
        "text": "Szczególnie wysoka energia wiązania na nukleon w $^4_2\\text{He}$ ($\\sim 7{,}1\\text{ MeV}$) wyjaśnia, dlaczego ciężkie jądra emitują całe cząstki $\\alpha$.",
        "isCorrect": true
      },
      {
        "text": "Ostre maksima dla małych liczb masowych przypadają wyłącznie na cztery stabilne jądra nieparzysto-nieparzyste ($^2\\text{H}, ^6\\text{Li}, ^{10}\\text{B}, ^{14}\\text{N}$).",
        "isCorrect": false
      },
      {
        "text": "Powyżej liczby masowej $A = 56$ ($^{56}\\text{Fe}$) energia wiązania na jeden nukleon rośnie wykładniczo do ponad $100\\text{ MeV}$ dla izotopów uranu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW6 s. 6 w obszarze małych $A$ na tle gwałtownego wzrostu krzywej $B/A$ widoczne są ostre piki dla jąder parzysto-parzystych ($^4\\text{He}, ^{12}\\text{C}, ^{16}\\text{O}$). Wyjątkowo silne związanie jądra $^4_2\\text{He}$ sprawia, że dla ciężkich jąder ($A > 150$) energetycznie korzystna ($Q > 0$) staje się emisja całej cząstki $\\alpha$ (rozpad $\\alpha$), a nie pojedynczych protonów czy neutronów.",
    "id": 389
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Przeanalizuj energetykę rozpadu $\\alpha$: $^A_Z X \\to {}^{A-4}_{Z-2} Y + {}^4_2\\text{He}$ oraz zjawisko odrzutu jądra potomnego $Y$ (EFW6 s. 10):",
    "options": [
      {
        "text": "Rozpad $\\alpha$ może zajść samorzutnie tylko wtedy, gdy energia rozpadu $Q = (m_X - m_Y - m_{\\text{He}})c^2$ jest dodatnia ($Q > 0$).",
        "isCorrect": true
      },
      {
        "text": "Z zasady zachowania pędu cząstka $\\alpha$ unosi większość energii: $E_\\alpha = Q \\frac{A-4}{A} \\approx Q$, a resztę przejmuje jądro $Y$.",
        "isCorrect": true
      },
      {
        "text": "Cała energia rozpadu $Q$ jest unoszona przez antyneutrino, przez co cząstki $\\alpha$ mają zawsze ciągłe widmo energii od zera do $Q$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Ciężkie jądra o $A > 150$ i $Q > 0$ rozpadają się natychmiast w czasie $10^{-23}\\text{ s}$, gdyż w jądrze nie ma bariery potencjału w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W dwuciałowym rozpadzie spoczywającego jądra $X \\to Y + \\alpha$ pędy produktów mają równe wartości i przeciwne zwroty ($p_\\alpha = p_Y$). Ponieważ energia kinetyczna wyraża się wzorem $E_k = p^2/(2m)$, lżejsza cząstka $\\alpha$ ($m_\\alpha \\approx 4\\text{ u}$) otrzymuje ułamek $\\frac{m_Y}{m_Y + m_\\alpha} \\approx \\frac{A-4}{A}$ całej energii wyzwolonej $Q$ (dyskretne linie energetyczne). Czas życia $t_{1/2}$ jest ograniczony koniecznością przetunelowania cząstki $\\alpha$ przez barierę kulombowską ($V \\approx 20\\text{ MeV}$).",
    "id": 390
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Dlaczego czasy połowicznego rozpadu $t_{1/2}$ różnych emiterów $\\alpha$ różnią się aż o kilkadziesiąt rzędów wielkości (od mikrosekund do miliardów lat), mimo że energie $Q$ emitowanych cząstek $\\alpha$ mieszczą się w wąskim przedziale $4$–$9\\text{ MeV}$ (EFW6 s. 10)?",
    "options": [
      {
        "text": "Cząstka $\\alpha$ wydostaje się z jądra dzięki tunelowaniu kwantowemu przez barierę kulombowską o wysokości sięgającej około $20\\text{ MeV}$.",
        "isCorrect": true
      },
      {
        "text": "Prawdopodobieństwo tunelowania zależy wykładniczo od energii cząstki $\\alpha$, więc niewielka zmiana $Q$ zmienia $t_{1/2}$ o wiele rzędów wielkości.",
        "isCorrect": true
      },
      {
        "text": "Czas połowicznego rozpadu w rozpadzie $\\alpha$ jest zawsze wprost proporcjonalny do temperatury otoczenia oraz ciśnienia atmosferycznego.",
        "isCorrect": false
      },
      {
        "text": "Emitery o najwyższej energii cząstki $\\alpha$ ($Q \\approx 9\\text{ MeV}$) mają zawsze najdłuższe czasy połowicznego rozpadu rzędu $10^{10}\\text{ lat}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Wykres $\\log_{10} t_{1/2}$ w funkcji energii $Q$ na slajdzie EFW6 s. 10 (prawo Geigera-Nuttalla) pokazuje niezwykle silną, wykładniczą zależność: im większa jest energia $Q$ cząstki $\\alpha$, tym niższa i węższa jest dla niej bariera kulombowska ($V_0 - E$ mniejsze), przez co współczynnik transmisji $T \\propto e^{-2\\kappa L}$ rośnie o wiele rzędów wielkości, a czas połowicznego rozpadu $t_{1/2}$ drastycznie się skraca.",
    "id": 391
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń poprawnie opisują położenie nuklidów ulegających rozpadom $\\beta^-$ oraz $\\beta^+$ (i wychwytowi elektronu EC) względem ścieżki stabilności na wykresie $N(Z)$ (EFW6 s. 5, 11–12)?",
    "options": [
      {
        "text": "Nuklidy leżące powyżej ścieżki stabilności mają nadmiar neutronów i ulegają rozpadowi $\\beta^-$ ($n \\to p + e^- + \\bar{\\nu}_e$) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Nuklidy leżące poniżej ścieżki stabilności mają nadmiar protonów i ulegają rozpadowi $\\beta^+$ lub wychwytowi elektronu z powłoki $K, L$.",
        "isCorrect": true
      },
      {
        "text": "Wszystkie trzy odmiany rozpadu $\\beta$ zachodzą za pośrednictwem oddziaływania słabego i nie zmieniają całkowitej liczby nukleonów $A$.",
        "isCorrect": true
      },
      {
        "text": "W wyniku wychwytu elektronu (EC) liczba atomowa jądra $Z$ wzrasta o jeden, a z powłoki $K$ emitowany jest pozyton oraz cząstka alfa w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na wykresie liczby neutronów $N$ od liczby protonów $Z$ (EFW6 s. 5 i 11) jądra powyżej ścieżki stabilności mają zbyt dużo neutronów, więc rozpadają się $\\beta^-$ ($N \\to N-1$, $Z \\to Z+1$). Jądra poniżej ścieżki mają zbyt dużo protonów, więc rozpadają się $\\beta^+$ lub przez wychwyt elektronu EC z wewnętrznych powłok $K, L$, których elektrony spędzają sporo czasu w objętości jądra ($Z \\to Z-1$, $N \\to N+1$). Wszystkie procesy $\\beta$ są przejawem oddziaływania słabego.",
    "id": 392
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Dlaczego podczas emisji fotonu $\\gamma$ przez wzbudzone jądro o energii przejścia $\\Delta E = E_2 - E_1$ energia emitowanego fotonu $h\\nu$ jest nieco mniejsza od $\\Delta E$ oraz czym są izomery jądrowe omawiane na wykładzie (EFW6 s. 13)?",
    "options": [
      {
        "text": "Z zasady zachowania pędu przy emisji fotonu o pędzie $p = h\\nu/c$ samo jądro doznaje odrzutu i przejmuje niewielką energię kinetyczną w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Długożyciowe stany wzbudzone jąder (stany metastabilne oznaczane literą „m”, jak $^{99\\text{m}}\\text{Tc}, {}^{210\\text{m}}\\text{Bi}$) to izomery jądrowe.",
        "isCorrect": true
      },
      {
        "text": "W izomerze $^{210\\text{m}}\\text{Bi}$ ($t_{1/2} = 3\\cdot 10^6\\text{ lat}$) duża różnica spinu między stanem $S=9$ a $S=0,1$ blokuje emisję $\\gamma$.",
        "isCorrect": true
      },
      {
        "text": "W rozpadzie promieniotwórczym $\\gamma$ liczba atomowa jądra $Z$ maleje o jeden, gdyż foton gamma unosi ze sobą ładunek jednego protonu w całej objętości.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW6 s. 13 przy przejściu jądra ze stanu wzbudzonego $E_2$ do $E_1$ wzór $h\\nu \\approx E_2 - E_1$ jest przybliżony, gdyż małą część energii absorbuje samo odrzucone jądro (zasada zachowania pędu). Jeżeli przejście ze stanu wzbudzonego jest silnie wzbronione (np. przez ogromną różnicę spinu jądra, jak w $^{210\\text{m}}\\text{Bi}$ o $S=9$ wobec niższych stanów $S=0,1$), stan wzbudzony staje się długożyciowym stanem metastabilnym (izomerem jądrowym, jak $^{99\\text{m}}\\text{Tc}$ o $t_{1/2}=6\\text{ h}$ stosowany w scyntygrafii medycznej).",
    "id": 393
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń poprawnie opisują sztuczne reakcje jądrowe, pojęcie jądra złożonego oraz funkcję aktywacji omawiane na wykładzie (EFW6 s. 14)?",
    "options": [
      {
        "text": "W reakcji transmutacji Rutherforda cząstka $\\alpha$ uderzająca w azot $^{14}_7\\text{N}$ tworzy jądro złożone, które rozpada się na $^{17}_8\\text{O} + p$.",
        "isCorrect": true
      },
      {
        "text": "Na wykresie przekroju czynnego od energii pocisku (funkcji aktywacji) występują ostre piki (rezonanse) dla poziomów jądra złożonego w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Aby naładowana cząstka ($p, \\alpha$) zderzyła się z jądrem, musi zostać przyspieszona w akceleratorze w celu pokonania bariery Coulomba w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Powstałe po zderzeniu jądro złożone pamięta dokładnie sposób swojego utworzenia i rozpada się wyłącznie z powrotem na cząstki wejściowe w całej objętości.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW6 s. 14 omówiono reakcje wywoływane bombardowaniem jąder cząstkami ($\\gamma, \\alpha, p, n$): transmutację ($\\alpha + {}^{14}_7\\text{N} \\to {}^{18}_9\\text{F}^* \\to {}^{17}_8\\text{O} + p$), fotodezintegrację (pod wpływem fotonu $\\gamma$) i wychwyt radiacyjny. Po zderzeniu powstaje wzbudzone jądro złożone, które może rozpaść się na wiele sposobów. Wykres przekroju czynnego od energii pocisku (funkcja aktywacji) wykazuje ostre rezonanse dokładnie tam, gdzie energia zderzenia trafia w dyskretny poziom energetyczny jądra złożonego!",
    "id": 394
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Jak wygląda typowy rozkład mas dwóch fragmentów powstających w rozszczepieniu jądra $^{235}\\text{U}$ neutronem termicznym i dlaczego fragmenty te są silnie promieniotwórcze (EFW6 s. 15–16)?",
    "options": [
      {
        "text": "Rozszczepienie jest asymetryczne: krzywa wydajności ma dwa maksima dla dwóch nierównych fragmentów (w okolicach $A \\approx 95$ i $A \\approx 140$).",
        "isCorrect": true
      },
      {
        "text": "Oba fragmenty rozszczepienia mają duży nadmiar neutronów, dlatego emitują natychmiast $2$–$3$ swobodne neutrony i ulegają serii rozpadów $\\beta^-$.",
        "isCorrect": true
      },
      {
        "text": "Jądro $^{235}\\text{U}$ po pochłonięciu neutronu dzieli się zawsze na dwa identyczne, całkowicie stabilne jądra żelaza $^{56}\\text{Fe}$ bez emisji neutronów.",
        "isCorrect": false
      },
      {
        "text": "Rozszczepienie samoistne jądra $^{238}\\text{U}$ zachodzi w przyrodzie miliony razy szybciej niż jego rozpad alfa ($t_{1/2} \\approx 10^{-5}\\text{ s}$).",
        "isCorrect": false
      }
    ],
    "explanation": "Wykres rozkładu mas fragmentów rozszczepienia (EFW6 s. 15) ma charakterystyczny kształt dwugarbny: jądro niemal zawsze dzieli się na dwa nierówne fragmenty ($A_1 \\approx 90$–$100$ oraz $A_2 \\approx 135$–$145$). Ciężkie jądro uranu ma $N/Z \\approx 1{,}55$, podczas gdy stabilne jądra o $A \\sim 100$–$140$ mają $N/Z \\approx 1{,}3$–$1{,}4$. Dlatego powstałe fragmenty są silnie przeładowane neutronami: natychmiast odrzucają $2$–$3$ swobodne neutrony (umożliwiające reakcję łańcuchową) oraz przechodzą łańcuch rozpadów $\\beta^-$. Samoistne rozszczepienie $^{238}\\text{U}$ ma ogromny czas połowicznego rozpadu $t_{1/2} = 8{,}2\\cdot 10^{15}\\text{ lat}$.",
    "id": 395
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Czym różni się budowa i obieg chłodziwa w reaktorze wodnym wrzącym (BWR) od reaktora wodnego ciśnieniowego (PWR) przedstawionych na schematach wykładowych (EFW6 s. 17)?",
    "options": [
      {
        "text": "W reaktorze BWR woda wrze bezpośrednio w rdzeniu reaktora, a wytworzona tam para wodna napędza turbinę w jednym obiegu.",
        "isCorrect": true
      },
      {
        "text": "W reaktorze PWR woda pod wysokim ciśnieniem nie wrze w rdzeniu, lecz oddaje ciepło w wytwornicy pary do drugiego obiegu.",
        "isCorrect": true
      },
      {
        "text": "W reaktorach PWR i BWR jako chłodziwa i moderatora używa się wyłącznie ciekłego ołowiu oraz gazowego helu bez udziału wody.",
        "isCorrect": false
      },
      {
        "text": "Polski reaktor Maria w Otwocku-Świerku jest komercyjnym reaktorem energetycznym typu PWR o mocy elektrycznej $5\\text{ GW}_e$.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW6 s. 17 zestawiono dwa główne typy reaktorów energetycznych: BWR (Boiling Water Reactor — jednoobiegowy, woda wrze bezpośrednio w zbiorniku rdzenia i para idzie na turbinę) oraz PWR (Pressurized Water Reactor — dwuobiegowy, właśnie taki typ kupujemy dla polskiej elektrowni jądrowej; wysokie ciśnienie w obiegu pierwotnym zapobiega wrzeniu wody w rdzeniu, a para napędzająca turbinę powstaje w drugim, czystym obiegu w wytwornicy pary). Reaktor Maria w Otwocku to natomiast reaktor badawczy i do produkcji radioizotopów medycznych.",
    "id": 396
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Porównaj dzienne zapotrzebowanie na paliwo dla elektrowni o mocy elektrycznej $1\\text{ GW}_e$ zasilanej węglem, olejem napędowym, metanem oraz uranem na podstawie tabeli z wykładu (EFW6 s. 17):",
    "options": [
      {
        "text": "Elektrownia jądrowa o mocy $1\\text{ GW}_e$ zużywa dziennie zaledwie ok. $3\\text{ kg}$ rozszczepialnego paliwa uranowego ($^{235}\\text{U}$).",
        "isCorrect": true
      },
      {
        "text": "Elektrownia węglowa o tej samej mocy zużywa dziennie ok. $8\\cdot 10^6\\text{ kg}$ ($8000\\text{ ton}$) węgla, czyli miliony razy większą masę.",
        "isCorrect": true
      },
      {
        "text": "Elektrownia jądrowa o mocy $1\\text{ GW}_e$ wymaga dostarczania aż $8000\\text{ ton}$ wzbogaconego uranu na każdą pojedynczą dobę pracy.",
        "isCorrect": false
      },
      {
        "text": "Z pojedynczego aktu rozszczepienia jądra $^{235}\\text{U}$ uwalnia się mniejsza energia niż ze spalenia jednej cząsteczki metanu $\\text{CH}_4$.",
        "isCorrect": false
      }
    ],
    "explanation": "Tabela na slajdzie EFW6 s. 17 zestawia dzienne zużycie paliwa dla bloku $1\\text{ GW}_e$: węgiel — $8\\cdot 10^6\\text{ kg}$ ($8000\\text{ ton}$), olej napędowy — $6400\\text{ m}^3$, metan — $7\\cdot 10^6\\text{ m}^3$, natomiast uran — zaledwie $3\\text{ kg}$! Wynika to z faktu, że reakcja chemiczna spalania uwalnia kilka $\\text{eV}$ na atom, podczas gdy rozszczepienie jednego jądra uranu uwalnia aż ok. $200\\text{ MeV}$ (miliony razy więcej).",
    "id": 397
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które ze stwierdzeń poprawnie opisują procesy syntezy termojądrowej (fuzji) zachodzące we wnętrzu gwiazd takich jak Słońce (EFW6 s. 18)?",
    "options": [
      {
        "text": "W gwiazdach o $T > 4\\cdot 10^6\\text{ K}$ zachodzi łańcuch protonowy, w którym 4 protony łączą się w jądro $^4\\text{He}$, dając $26{,}7\\text{ MeV}$.",
        "isCorrect": true
      },
      {
        "text": "W gorętszych gwiazdach ($T > 15\\cdot 10^6\\text{ K}$) dominuje cykl CNO, w którym jądra węgla, azotu i tlenu pełnią rolę katalizatorów fuzji w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Po wypaleniu lekkiego paliwa w rdzeniu gwiazda ulega zapadaniu, co podnosi temperaturę i uruchamia syntezę cięższych jąder aż do żelaza w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Synteza czterech protonów w jądro $^4\\text{He}$ jest reakcją endotermiczną, która pochłania $26{,}7\\text{ MeV}$ i silnie chłodzi wnętrze Słońca w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW6 s. 18 energia gwiazd pochodzi z fuzji termojądrowej: w łańcuchu protonowo-protonowym ($T > 4\\cdot 10^6\\text{ K}$) cztery protony zamieniają się w jądro $^4\\text{He}$ (z emisją pozytonów, neutrin i fotonów $\\gamma$), wyzwalając $26{,}7\\text{ MeV}$ energii. W temperaturach $T > 15\\cdot 10^6\\text{ K}$ działa też cykl CNO. Gdy paliwo wodorowe się wyczerpuje, rdzeń kurczy się grawitacyjnie, rozgrzewa jeszcze bardziej i uruchamia syntezę kolejnych, cięższych jąder.",
    "id": 398
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Na jakich reakcjach i metodach uwięzienia plazmy opierają się współczesne badania nad kontrolowaną fuzją termojądrową na Ziemi (EFW6 s. 19)?",
    "options": [
      {
        "text": "Najbardziej obiecującą reakcją na Ziemi jest synteza deuteru i trytu: $\\text{D} + \\text{T} \\to {}^4\\text{He} + n$, wyzwalająca $17{,}6\\text{ MeV}$ energii.",
        "isCorrect": true
      },
      {
        "text": "Deuter pozyskuje się z wody morskiej, a tryt wytwarza się z litu w reakcji z neutronem: $^6_3\\text{Li} + n \\to {}^4_2\\text{He} + {}^3_1\\text{H}$.",
        "isCorrect": true
      },
      {
        "text": "Dwie główne metody utrzymania gorącej plazmy to magnetyczne uwięzienie w tokamaku oraz inercyjne uwięzienie wiązkami laserowymi (np. NIF) w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "W tokamaku fuzja deuter–tryt zachodzi w temperaturze ciekłego helu ($4\\text{ K}$) bez udziału pola magnetycznego dzięki moderatorowi grafitowemu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Slajd EFW6 s. 19 omawia kontrolowaną fuzję jądrową: reakcję deuter–tryt ($\\text{D} + \\text{T} \\to {}^4\\text{He} + n + 17{,}6\\text{ MeV}$), pozyskiwanie deuteru z wody morskiej i powielanie trytu przez bombardowanie litu-6 neutronami ($^6\\text{Li} + n \\to {}^4\\text{He} + {}^3\\text{H}$), a także dwie metody uwięzienia plazmy: magnetyczne (tokamaki) oraz inercyjne za pomocą potężnych impulsów laserowych (National Ignition Facility).",
    "id": 399
  },
  {
    "category": "6. Elementy fizyki jądrowej — budowa jądra, rozpady, reaktory",
    "text": "Które praktyczne zastosowania metod i źródeł jądrowych w geologii, medycynie, historii sztuki oraz archeologii przedstawiono na końcowych slajdach wykładu (EFW6 s. 20–21)?",
    "options": [
      {
        "text": "W poszukiwaniach ropy i gazu stosuje się profilowanie odwiertów źródłami neutronów ($\\text{PuBe}, \\text{AmBe}$), a w sztuce aktywację neutronową niezależnie od warunków.",
        "isCorrect": true
      },
      {
        "text": "W medycynie nuklearnej stosuje się izomer $^{99\\text{m}}\\text{Tc}$ w scyntygrafii oraz emitery $\\gamma$ ($^{125}\\text{I}, {}^{103}\\text{Pd}, {}^{131}\\text{Cs}$) w brachyterapii.",
        "isCorrect": true
      },
      {
        "text": "W datowaniu radiowęglowym mierzy się zawartość $^{14}\\text{C}$ ($\\beta^-$, $t_{1/2} = 5730\\text{ lat}$), powstającego w atmosferze z azotu $^{14}\\text{N}$ w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Datowanie radiowęglowe izotopem $^{14}\\text{C}$ pozwala z dokładnością do jednego roku wyznaczać wiek skał księżycowych liczących $4{,}5\\text{ mld lat}$ niezależnie od warunków.",
        "isCorrect": false
      }
    ],
    "explanation": "Slajdy EFW6 s. 20–21 podsumowują zastosowania metod jądrowych: 1) poszukiwania ropy i gazu (źródła neutronowe $\\text{PuBe, AmBe}$), 2) medycyna nuklearna ($^{99\\text{m}}\\text{Tc}$ w diagnostyce oraz $^{125}\\text{I}, {}^{103}\\text{Pd}, {}^{131}\\text{Cs}$ w brachyterapii), 3) badanie dzieł sztuki metodą aktywacji neutronowej (NAA) oraz 4) datowanie radiowęglowe $^{14}\\text{C}$ ($t_{1/2} = 5730\\text{ lat}$, powstaje w reakcji $n + {}^{14}_7\\text{N} \\to {}^{14}_6\\text{C} + p$), skuteczne dla próbek organicznych o wieku do ok. $10\\,000\\text{ lat}$ (dobra dokładność) i maksymalnie do $60\\,000\\text{ lat}$.",
    "id": 400
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń dotyczących znaków, zwrotów i wartości momentów magnetycznych elektronu, protonu oraz neutronu są całkowicie poprawne (kolokwium / EFW6 s. 3)?",
    "options": [
      {
        "text": "Wektor momentu magnetycznego elektronu i neutronu ma zwrot przeciwny do spinu, a dla protonu zgodny ze spinem.",
        "isCorrect": true
      },
      {
        "text": "Choć dla protonu podaje się $2{,}79\\,\\mu_N$, a dla elektronu $1\\,\\mu_B$, to moment elektronu jest ok. $658$ razy większy.",
        "isCorrect": true
      },
      {
        "text": "Moment magnetyczny protonu ($2{,}79\\,\\mu_N$) jest blisko trzy razy większy od momentu magnetycznego elektronu ($1\\,\\mu_B$).",
        "isCorrect": false
      },
      {
        "text": "Neutron jako cząstka o zerowym ładunku całkowitym ma zerowy moment magnetyczny i nie reaguje na gradient pola $B$.",
        "isCorrect": false
      }
    ],
    "explanation": "Najczęstsza pułapka z kolokwium! W tabeli (EFW6 s. 3) moment protonu podany jest w magnetonach jądrowych ($2{,}79\\,\\mu_N$), a elektronu w magnetonach Bohra ($1{,}00116\\,\\mu_B$). Ponieważ $\\mu_N = \\mu_B / 1836$, moment elektronu jest w rzeczywistości $1836 / 2{,}79 \\approx 658$ razy WIĘKSZY niż protonu (i ok. $960$ razy większy niż neutronu). Ponadto tylko dla protonu $\\vec{\\mu}$ jest równoległy do spinu, a dla elektronu i obojętnego elektrycznie neutronu ($-1{,}91\\,\\mu_N$, wewnętrzny rozkład kwarków) — antyrównoległy.",
    "id": 401
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj dokładnie różnicę między trójwymiarową gęstością prawdopodobieństwa $|\\Psi_{nlm_l}(r,\\theta,\\varphi)|^2$ a radialną gęstością prawdopodobieństwa $P_{nl}(r) = 4\\pi r^2 |R_{nl}(r)|^2$ w punkcie $r = 0$ (w jądrze atomu wodoru):",
    "options": [
      {
        "text": "Dla wszystkich orbitali typu $s$ ($l = 0$) gęstość $|\\Psi_{n00}(0)|^2$ osiąga w samym jądrze ($r = 0$) wartość niezerową i maksymalną.",
        "isCorrect": true
      },
      {
        "text": "Radialna funkcja rozkładu $P_{nl}(r)$ zeruje się w $r = 0$ dla każdego stanu wyłącznie przez czynnik powierzchni sfery $4\\pi r^2$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Gęstość prawdopodobieństwa $|\\Psi(0)|^2$ znalezienia dowolnego elektronu w jądrze atomowym wynosi zawsze zero przez odpychanie spinu w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dla orbitali $2p$ oraz $3d$ gęstość $|\\Psi(0)|^2$ w jądrze jest większa od zera, co umożliwia wychwyt elektronu z podpowłoki $3d$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Pułapka z pytania 17 na kolokwium! Na wykresie $P(r) = 4\\pi r^2 |R_{nl}(r)|^2$ (EFW3 s. 7) krzywa dla $1s$ wychodzi z zera w $r=0$, przez co wielu studentów zaznacza, że gęstość prawdopodobieństwa w jądrze wynosi $0$. Tymczasem $P(r=0)=0$ wynika tylko z tego, że pole powierzchni kuli o zerowym promieniu wynosi $0$! Sama gęstość prawdopodobieństwa na jednostkę objętości $|\\Psi(0)|^2$ dla stanów $s$ ($l=0$) jest w jądrze MAKSYMALNA (co umożliwia jądrowy wychwyt elektronu EC z powłoki $K$ lub $L$), a zeruje się w $r=0$ tylko dla $l \\ge 1$ ($p, d, f$).",
    "id": 402
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie rozstrzygają, od jakich liczb kwantowych zależy energia elektronu $E$ w izolowanym atomie wodoru (bez pola zewnętrznego), w atomie wodoru w polu $B$ oraz w atomie wieloelektronowym?",
    "options": [
      {
        "text": "W izolowanym atomie wodoru (potencjał ściśle kulombowski $-e^2/(4\\pi\\varepsilon_0 r)$) energia zależy wyłącznie od głównej liczby kwantowej $n$.",
        "isCorrect": true
      },
      {
        "text": "W atomach wieloelektronowych (bez pola $B$) ekranowanie jądra sprawia, że energia zależy od $n$ oraz $l$, ale nadal nie zależy od $m_l$ ani $m_s$.",
        "isCorrect": true
      },
      {
        "text": "Z rozwiązania równania Schrödingera dla izolowanego atomu wodoru wynika, że energia elektronu zależy równocześnie od liczb $n$, $l$ oraz $m_l$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W zewnętrznym jednorodnym polu magnetycznym $B$ (efekt Zeemana) energia elektronu w atomie wodoru nadal zależy wyłącznie od liczby $n$ w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Klasyczna pułapka z kolokwium („Z rozwiązania równania Schrödingera dla atomu wodoru wynika, że: A. Energia elektronu zależy od liczb kwantowych $n, l$ i $m_l$” — FAŁSZ!). W czystym polu kulombowskim $V(r) \\propto -1/r$ występuje pełna degeneracja względem $l$ oraz $m_l$ i $E_n = -13{,}6\\text{ eV}/n^2$ zależy TYLKO od $n$. W atomach wieloelektronowych ekranowanie znosi degenerację po $l$ ($E = E_{nl}$), a zewnętrzne pole magnetyczne $\\vec{B}$ znosi degenerację po $m_l$ (oraz $m_s$).",
    "id": 403
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Dlaczego wektor orbitalnego momentu pędu $\\vec{L}$ (a także wektor spinu $\\vec{S}$ oraz momentu magnetycznego $\\vec{\\mu}$) elektronu NIGDY nie może ustawić się dokładnie równolegle do kierunku zewnętrznego pola magnetycznego $\\vec{B} = (0,0,B_z)$?",
    "options": [
      {
        "text": "Ponieważ maksymalny rzut na oś pola $L_z^{\\max} = l\\hbar$ jest dla każdego $l > 0$ ściśle mniejszy od długości $|\\vec{L}| = \\hbar\\sqrt{l(l+1)}$.",
        "isCorrect": true
      },
      {
        "text": "Gdyby wektor $\\vec{L}$ był równoległy do osi $z$, składowe $L_x$ i $L_y$ wynosiłyby jednocześnie zero, łamiąc zasadę nieoznaczoności.",
        "isCorrect": true
      },
      {
        "text": "Dla stanu $l = 0$ ($m_l = 0$) zarówno długość wektora $|\\vec{L}|$, jak i jego rzut $L_z$ są równe zeru, więc wektor $\\vec{L}$ znika.",
        "isCorrect": true
      },
      {
        "text": "W dostatecznie silnym polu magnetycznym ($B > 10\\text{ T}$) wektor $\\vec{L}$ pokonuje barierę kwantową i ustawia się pod kątem $\\theta = 0^\\circ$.",
        "isCorrect": false
      }
    ],
    "explanation": "Słynne zadanie dowodowe z kolokwium! Dla każdego $l > 0$ zachodzi nierówność $l^2 < l^2 + l = l(l+1)$, skąd $L_z^{\\max} = l\\hbar < \\hbar\\sqrt{l(l+1)} = |\\vec{L}|$. Cosinus kąta nachylenia $\\cos\\theta = m_l / \\sqrt{l(l+1)}$ jest więc zawsze ostro mniejszy od $1$ ($|\\cos\\theta| < 1$), niezależnie od tego, jak silne jest pole $B$! Fizycznie wynika to z niekomutowania składowych $\\hat{L}_x, \\hat{L}_y, \\hat{L}_z$ (zasady nieoznaczoności).",
    "id": 404
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Cząstka o energii $E \\le V_0$ pada na szeroką prostokątną barierę potencjału o wysokości $V_0$ i szerokości $L$ ($\\kappa L \\gg 1$). Dlaczego w pytaniu z kolokwium o największe prawdopodobieństwo tunelowania poprawną odpowiedzią jest $E = V_0$, mimo że wzór przybliżony $T \\approx 16\\frac{E}{V_0}(1 - \\frac{E}{V_0})e^{-2\\kappa L}$ daje dla $E = V_0$ wartość $0$?",
    "options": [
      {
        "text": "Wzór przybliżony działa tylko dla $\\kappa L \\gg 1$, a przy $E \\to V_0$ mamy $\\kappa = \\sqrt{2m(V_0-E)}/\\hbar \\to 0$ i przybliżenie to zawodzi w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Ścisły współczynnik transmisji $T(E)$ rośnie monotonicznie z energią $E$ (wykres z EFW2 s. 18) i na przedziale $E \\le V_0$ ma maksimum w $E = V_0$.",
        "isCorrect": true
      },
      {
        "text": "Współczynnik transmisji osiąga maksimum dla $E = \\frac{1}{2}V_0$, a przy dalszym wzroście energii cząstki do $E = V_0$ transmisja spada do zera w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Prawdopodobieństwo tunelowania zależy wyłącznie od szerokości bariery $L$ i nie zależy od stosunku energii cząstki $E$ do wysokości bariery $V_0$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Arcypodchwytliwe pytanie nr 6 z kolokwium (`kolos2.pdf`)! W treści pytania podano wzór przybliżony, w którym przed eksponentą stoi czynnik $\\frac{E}{V_0}(1 - \\frac{E}{V_0})$. Studenci podstawiający na ślepo $E = V_0$ do tego przybliżenia otrzymywali $0$ i wybierali błędnie $E = \\frac{1}{2}V_0$ lub $E = \\frac{3}{4}V_0$! Tymczasem wzór przybliżony działa tylko dla $\\kappa L \\gg 1$, co przy $E \\to V_0$ ($\\kappa \\to 0$) jest złamane. Fizycznie (i według ścisłego wykresu $T(E/V_0)$ na slajdzie EFW2 s. 18) im wyższa energia cząstki $E$, tym łatwiej przenika ona przez barierę — maksimum na przedziale $E \\le V_0$ przypada zawsze dla $E = V_0$!",
    "id": 405
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj dwie wersje zadania rachunkowego o rozpadzie promieniotwórczym z grup A i B kolokwium (po czasie $t = 10\\text{ h}$): w grupie A „rozpadowi uległo $68{,}5\\%$ początkowej liczby jąder”, a w grupie B „rozpadowi NIE uległo $31{,}5\\%$ początkowej liczby jąder”. Które wnioski są prawdziwe?",
    "options": [
      {
        "text": "Oba zdania opisują tę samą sytuację fizyczną, w której po czasie $t = 10\\text{ h}$ w próbce pozostało $N(t)/N_0 = 0{,}315$ początkowej liczby jąder w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W obu grupach stała rozpadu wynosi $\\lambda = -\\ln(0{,}315)/(10\\text{ h}) \\approx 3{,}21\\cdot 10^{-5}\\text{ s}^{-1}$, a czas półrozpadu $t_{1/2} = 6{,}0\\text{ h}$.",
        "isCorrect": true
      },
      {
        "text": "Gdyby w zadaniu napisano, że rozpadowi uległo $31{,}5\\%$ jąder, to do wzoru należałoby podstawić ułamek pozostałych $N(t)/N_0 = 1 - 0{,}315 = 0{,}685$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "We wzorze $N(t) = N_0 e^{-\\lambda t}$ wielkość $N(t)$ oznacza zawsze liczbę jąder, które już się rozpadły do chwili $t$, a nie liczbę jąder pozostałych w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Typowa pułapka językowa z kolokwium (`kolos1.pdf` str. 2 vs str. 6): w gr. A napisano „rozpadowi uległo $68{,}5\\%$”, a w gr. B „rozpadowi NIE uległo $31{,}5\\%$”. Ponieważ we wzorze $N(t) = N_0 e^{-\\lambda t}$ symbol $N(t)$ oznacza liczbę jąder NIEROZPADNIĘTYCH (pozostałych w próbce), w obu grupach $N(t)/N_0 = 0{,}315$, co daje $t_{1/2} \\approx 6\\text{ h}$ oraz $\\lambda \\approx 3{,}21\\cdot 10^{-5}\\text{ s}^{-1}$.",
    "id": 406
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które z poniższych warunków decydują o tym, czy w danym zagadnieniu kwantowym można zastosować NIEZALEŻNE od czasu (stacjonarne) równanie Schrödingera $-\\frac{\\hbar^2}{2m}\\nabla^2\\psi + V\\psi = E\\psi$ (kolokwium / EFW2 s. 3–4)?",
    "options": [
      {
        "text": "Warunkiem koniecznym i wystarczającym do separacji czasu $\\Psi(\\vec{r},t) = \\psi(\\vec{r})e^{-iEt/\\hbar}$ jest to, aby potencjał $V$ nie zależał od czasu.",
        "isCorrect": true
      },
      {
        "text": "Równanie niezależne od czasu stosuje się zarówno w układzie kartezjańskim (np. studnia potencjału), jak i we współrzędnych sferycznych (atom wodoru).",
        "isCorrect": true
      },
      {
        "text": "Niezależne od czasu równanie Schrödingera można stosować wyłącznie wtedy, gdy poziomy energii są dyskretne, a dla cząstki swobodnej jest ono błędne w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "To, czy stosujemy równanie zależne czy niezależne od czasu, zależy wyłącznie od stosunku prędkości cząstki $v$ do prędkości światła w próżni $c$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na każdym kolokwium pojawia się pytanie „Kiedy można stosować niezależne od czasu równanie Schrödingera?” z podchwytliwymi dystraktorami: „Gdy prędkość cząstki jest mała w porównaniu z $c$” (to warunek na nierelatywistyczną mechanikę kwantową w ogóle, dla OBU równań Schrödingera!), „Gdy poziomy są skwantowane” (fałsz, cząstka swobodna ma widmo ciągłe, a spełnia równanie niezależne od czasu) oraz „Zawsze w układzie kartezjańskim”. Jedynym warunkiem separacji czasu jest $V \\ne V(t)$ (potencjał nie zależy od czasu).",
    "id": 407
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj podchwytliwe dystraktory z pytania kolokwialnego o doświadczenie Sterna-Gerlacha z wiązką atomów srebra (EFW3 s. 12):",
    "options": [
      {
        "text": "Rozszczepienie wiązki zachodzi wyłącznie w NIEJEDNORODNYM polu MAGNETYCZNYM ($\\partial B_z / \\partial z \\ne 0$), a nie w polu elektrycznym ani jednorodnym $B$.",
        "isCorrect": true
      },
      {
        "text": "Rozszczepienie na dwie wiązki dowodzi istnienia wewnętrznego momentu pędu elektronu (spinu $s = 1/2$), ponieważ elektron walencyjny $5s$ srebra ma $l = 0$.",
        "isCorrect": true
      },
      {
        "text": "W niejednorodnym polu ELEKTRYCZNYM obojętne atomy srebra ulegają identycznemu rozszczepieniu na dwie osobne wiązki ze względu na ładunek elektronu w każdym atomie.",
        "isCorrect": false
      },
      {
        "text": "Gdyby rozszczepienie pochodziło od orbitalnego momentu pędu ($l = 1, 2, 3, \\dots$), liczba powstałych wiązek $2l + 1$ musiałaby być zawsze liczbą parzystą w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W pytaniu 10 na kolokwium (`kolos1.pdf`) dystraktor C mówi o „jednorodnym i niejednorodnym polu magnetycznym” (fałsz: w jednorodnym siła wypadkowa wynosi zero), a dystraktor E mówi: „Można zaobserwować wyłącznie w niejednorodnym polu ELEKTRYCZNYM” (pułapka na czytanie jednego słowa — chodzi o pole MAGNETYCZNE!). Ponadto orbitalny moment pędu ($l$ całkowite) daje zawsze NIEPARZYSTĄ liczbę wiązek $2l+1$.",
    "id": 408
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które z poniższych stwierdzeń na temat półprzewodników samoistnych i domieszkowanych są prawdziwe, a które stanowią typowe pułapki z kolokwiów (EFW5 s. 14–15)?",
    "options": [
      {
        "text": "W temperaturze $T = 0\\text{ K}$ półprzewodnik samoistny ma pełne pasmo walencyjne i puste pasmo przewodnictwa, więc w ogóle nie przewodzi prądu w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Domieszkowanie krzemu zarówno fosforem/arsenem (typ $n$), jak i glinem/galem/indem (typ $p$) radykalnie ZWIĘKSZA przewodnictwo w temperaturze pokojowej.",
        "isCorrect": true
      },
      {
        "text": "W krzemie domieszkowanym glinem (typ $p$) koncentracja swobodnych elektronów w paśmie przewodnictwa jest znacznie MNIEJSZA niż w krzemie samoistnym.",
        "isCorrect": true
      },
      {
        "text": "Wraz ze wzrostem temperatury w półprzewodniku samoistnym rośnie koncentracja dziur, przez co jego wypadkowe przewodnictwo elektryczne szybko spada w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zestawienie pułapek z `kolos1.pdf` (pyt. 5) i `kolos2.pdf` (pyt. 12): 1) Wzrost koncentracji dziur (i elektronów) ze wzrostem $T$ powoduje WZROST, a nie spadek przewodnictwa. 2) Im węższa przerwa $E_g$, tym ŁATWIEJ elektronom przeskoczyć z pasma walencyjnego do przewodnictwa (w dystraktorze na kolosie odwrócono kierunek na „do pasma walencyjnego”!). 3) Domieszkowanie krzemu glinem (grupa III, akceptor) tworzy półprzewodnik typu $p$ (dużo dziur), w którym wskutek rekombinacji ($n \\cdot p = n_i^2$) koncentracja elektronów $n$ jest MNIEJSZA niż w czystym krzemie!",
    "id": 409
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj dokładnie cztery jedyne stabilne nuklidy nieparzysto-nieparzyste (mające jednocześnie nieparzystą liczbę protonów $Z$ i nieparzystą liczbę neutronów $N$) omawiane na wykładzie (EFW6 s. 5):",
    "options": [
      {
        "text": "Są to wyłącznie cztery lekkie jądra o równej liczbie protonów i neutronów: deuter $^2_1\\text{H}$, lit $^6_3\\text{Li}$, bor $^{10}_5\\text{B}$ i azot $^{14}_7\\text{N}$.",
        "isCorrect": true
      },
      {
        "text": "Nuklid o $Z = 5$ i $A = 10$ ($N = 5$) to izotop BORU $^{10}_5\\text{B}$, natomiast beryl-10 ($^{10}_4\\text{Be}$) jest jądrem parzysto-parzystym ($Z=4, N=6$).",
        "isCorrect": true
      },
      {
        "text": "Węgiel-14 ($^{14}_6\\text{C}$) jest jednym z czterech stabilnych nuklidów nieparzysto-nieparzystych, ponieważ ma liczbę masową $A = 14$ równą azotowi w całej objętości.",
        "isCorrect": false
      },
      {
        "text": "Zdecydowana większość stabilnych nuklidów w przyrodzie to jądra nieparzysto-nieparzyste, gdyż zakaz Pauliego zabrania parowania nukleonów w jądrze w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Słynna pułapka z notatek i wykładu (EFW6 s. 5): cztery jedyne stabilne nuklidy nieparzysto-nieparzyste to $^2_1\\text{H}$ ($Z=1, N=1$), $^6_3\\text{Li}$ ($Z=3, N=3$), $^{10}_5\\text{B}$ ($Z=5, N=5$, bor — bardzo często mylony z berylem $\\text{Be}$, który ma $Z=4$!) oraz $^{14}_7\\text{N}$ ($Z=7, N=7$). Natomiast $^{14}_6\\text{C}$ ma parzyste $Z=6$ i parzyste $N=8$ oraz jest promieniotwórczy ($\\beta^-$).",
    "id": 410
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj energie jonizacji oraz promienie atomowe pierwiastków pierwszego i drugiego okresu, zwracając uwagę na podchwytliwe pytania z kolokwium (`kolos1.pdf` pyt. 9):",
    "options": [
      {
        "text": "Największą pierwszą energię jonizacji ze wszystkich pierwiastków układu okresowego ma hel ($\\text{He}$, $E_i \\approx 24{,}6\\text{ eV}$), a najmniejszą ma cez/frans.",
        "isCorrect": true
      },
      {
        "text": "W obrębie każdego okresu energia jonizacji ogólnie rośnie wraz z liczbą atomową $Z$, ponieważ rośnie ładunek jądra przy tej samej powłoce walencyjnej w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Najmniejszą pierwszą energię jonizacji ze wszystkich pierwiastków ma hel, ponieważ posiada on tylko dwa elektrony na pierwszej powłoce elektronowej $K$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Gazy szlachetne mają bardzo małą energię jonizacji, ponieważ zamknięte powłoki elektronowe całkowicie odpychają własne zewnętrzne elektrony walencyjne w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W pytaniu 9 z kolokwium (`kolos1.pdf`) pojawiają się aż trzy pułapki: 1) „Energia jonizacji w obrębie jednego okresu maleje ze wzrostem $Z$” (fałsz — ROŚNIE!), 2) „Najmniejszą energię jonizacji ze wszystkich pierwiastków ma hel” (fałsz — hel ma NAJWIĘKSZĄ ze wszystkich pierwiastków, bo jego dwa elektrony $1s^2$ są najbliżej jądra i tworzą zamknięty dublet!), 3) „Gazy szlachetne mają małą energię jonizacji” (fałsz — mają najwyższą w swoim okresie).",
    "id": 411
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj podchwytliwe opcje z pytania kolokwialnego o rozpad $\\alpha$ (`kolos1.pdf` pyt. 18) i wskaż wszystkie prawdziwe stwierdzenia:",
    "options": [
      {
        "text": "Rozpad $\\alpha$ zachodzi dla ciężkich jąder ($A > 150$, w tym dla uranu $^{235}\\text{U}$ i $^{238}\\text{U}$) i wymaga przetunelowania przez barierę potencjału.",
        "isCorrect": true
      },
      {
        "text": "Cząstki $\\alpha$ mają bardzo małą przenikliwość: zatrzymuje je już zwykła kartka papieru, więc NIE przenikają przez płytę aluminiową ani płytę ołowianą w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W odróżnieniu od rozpadów $\\beta$, w rozpadzie $\\alpha$ emitowana cząstka nie musi pokonywać żadnej bariery potencjału przy opuszczaniu jądra atomowego w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Rozpad $\\alpha$ nie zachodzi w żadnym z naturalnych izotopów uranu, ponieważ uran rozpada się zawsze wyłącznie przez emisję pozytonów w rozpadzie $\\beta^+$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W pytaniu 18 z `kolos1.pdf` cztery błędne odpowiedzi to klasyczne pułapki: A i B twierdzą, że cząstki $\\alpha$ przenikają przez płytę aluminiową lub ołowianą (fałsz: zatrzymuje je nawet kartka papieru!), C twierdzi, że rozpad $\\alpha$ nie zachodzi w żadnym izotopie uranu (fałsz: $^{238}\\text{U}$ i $^{235}\\text{U}$ to sztandarowe emitery $\\alpha$!), a E twierdzi, że cząstka $\\alpha$ nie musi pokonywać bariery potencjału (fałsz: to właśnie w rozpadzie $\\alpha$ cząstka tuneluje przez barierę kulombowską $V \\approx 20\\text{ MeV}$!).",
    "id": 412
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj podchwytliwe opcje z pytania kolokwialnego o właściwości neutrin (`kolos1.pdf` pyt. 8) i wskaż wszystkie prawdziwe stwierdzenia:",
    "options": [
      {
        "text": "Neutrina (i antyneutrina) powstają w rozpadach $\\beta$, nie podlegają oddziaływaniu silnemu i niezwykle słabo oddziałują z materią.",
        "isCorrect": true
      },
      {
        "text": "Mimo skrajnie małego przekroju czynnego neutrina DA SIĘ zaobserwować na Ziemi w ogromnych podziemnych detektorach (np. Super-Kamiokande).",
        "isCorrect": true
      },
      {
        "text": "Neutrina unoszą ze sobą zarówno energię, jak i pęd oraz spin ($1/2$), co zapewnia spełnienie zasad zachowania w rozpadzie $\\beta$.",
        "isCorrect": true
      },
      {
        "text": "Neutrina wchodzą na stałe w skład jąder atomowych obok protonów i neutronów, a ekspozycja na neutrina słoneczne jest główną przyczyną nowotworów.",
        "isCorrect": false
      }
    ],
    "explanation": "W pytaniu 8 z `kolos1.pdf` błędne dystraktory to bardzo częste pułapki: A) „Wchodzą w skład jąder atomowych” (fałsz: powstają dopiero w chwili przemiany słabej nukleonu, tak jak elektron w rozpadzie $\\beta$), B) „Nie da się ich zaobserwować na Ziemi” (fałsz: słabo oddziałują, ale obserwujemy je w detektorach takich jak pokazany na slajdzie EFW6 s. 12 Super-Kamiokande!), C) „Nie niosą ze sobą pędu” (fałsz: mają pęd $p \\approx E/c$ i spin $\\hbar/2$), E) „Ekspozycja na nie wywołuje nowotwory” (fałsz: przenikają przez ciało człowieka bez oddziaływania).",
    "id": 413
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Jak zmieniają się poszczególne wielkości opisujące elektron w modelu Bohra atomu wodoru, gdy elektron przechodzi ze stanu podstawowego ($n = 1$) na wyższą orbitę ($n = 2, 3, \\dots$)? Uważaj na znaki energii!",
    "options": [
      {
        "text": "Promień orbity $r_n \\propto n^2$ i moment pędu $L_n = n\\hbar$ ROSNĄ, a prędkość liniowa $v_n \\propto 1/n$ oraz energia kinetyczna $E_k \\propto 1/n^2$ MALEJĄ.",
        "isCorrect": true
      },
      {
        "text": "Energia potencjalna $E_p$ i całkowita $E_n = -E_0/n^2$ ROSNĄ (stają się mniej ujemne, bliższe zera), natomiast ich wartość bezwzględna $|E_n|$ MALEJE w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Wraz ze wzrostem numeru orbity $n$ prędkość liniowa elektronu $v_n$ oraz jego dodatnia energia kinetyczna $E_k$ rosną proporcjonalnie do kwadratu $n^2$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Energia całkowita elektronu na wyższej orbicie ($n = 3$) jest mniejsza (czyli bardziej ujemna) niż na pierwszej, podstawowej orbicie Bohra ($n = 1$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bardzo częsta pułapka! Ponieważ $E_n = -13{,}6\\text{ eV}/n^2$ ma znak UJEMNY, dla $n=1$ mamy $E_1 = -13{,}6\\text{ eV}$, a dla $n=2$ mamy $E_2 = -3{,}4\\text{ eV}$. Ponieważ $-3{,}4 > -13{,}6$, energia całkowita $E_n$ (oraz potencjalna $E_p = 2E_n$) ROŚNIE ze wzrostem $n$ (dlatego przejście $1 \\to 2$ wymaga pochłonięcia energii!), podczas gdy moduł energii wiązania $|E_n| = E_k$ oraz prędkość $v_n = v_1 / n$ MALEJĄ ze wzrostem $n$!",
    "id": 414
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj zależność odstępów energetycznych $\\Delta E_n = E_{n+1} - E_n$ między sąsiednimi poziomami od liczby kwantowej $n$ dla trzech fundamentalnych układów kwantowych z wykładu:",
    "options": [
      {
        "text": "W jednowymiarowej nieskończonej studni potencjału ($E_n = n^2 E_1$) odstępy między poziomami ROSNĄ liniowo z $n$: $\\Delta E_n = (2n + 1)E_1$.",
        "isCorrect": true
      },
      {
        "text": "W kwantowym oscylatorze harmonicznym Plancka ($E_n = nh\\nu$) odstępy między sąsiednimi poziomami są STAŁE i równe $\\Delta E_n = h\\nu$ niezależnie od $n$.",
        "isCorrect": true
      },
      {
        "text": "W atomie wodoru ($E_n = -E_0 / n^2$) odstępy między kolejnymi poziomami gwałtownie MALEJĄ ze wzrostem $n$ (poziomy zagęszczają się przy $E \\to 0$).",
        "isCorrect": true
      },
      {
        "text": "Zarówno w nieskończonej studni potencjału, jak i w atomie wodoru poziomy energetyczne zagęszczają się coraz bardziej w miarę wzrostu $n$ w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Studenci bardzo często mylą widmo atomu wodoru z widmem nieskończonej studni potencjału! W obu wzorach występuje $n^2$, ale w studni potencjału $n^2$ jest w LICZNIKU ($E_n = n^2 E_1 > 0$, więc kolejne poziomy $E_1, 4E_1, 9E_1, 16E_1$ oddalają się od siebie!), natomiast w atomie wodoru $n^2$ jest w MIANOWNIKU z minusem ($E_n = -E_0/n^2 < 0$, więc kolejne poziomy $-13{,}6; -3{,}4; -1{,}51; -0{,}85\\text{ eV}$ zagęszczają się coraz bardziej!).",
    "id": 415
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "W jaki sposób uwzględnienie skończonej masy jądra $M$ (zastąpienie masy elektronu $m_e$ w modelu Bohra masą zredukowaną $\\mu_e = \\frac{m_e M}{m_e + M} < m_e$) zmienia promienie orbit, poziomy energetyczne i długości fal linii widmowych (EFW1 s. 38)?",
    "options": [
      {
        "text": "Ponieważ masa zredukowana jest mniejsza od masy elektronu ($\\mu_e < m_e$), moduł energii poziomów $|E_n| \\propto \\mu_e$ oraz energia fotonów nieco MALEJĄ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Chociaż parametr $a_0 \\propto 1/\\mu_e$ określający odległość elektron–jądro nieco wzrasta, to promień orbity samego elektronu wokół środka masy maleje w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Dla deuteru ($^2\\text{H}$) masa zredukowana $\\mu_e$ jest odrobinę bliższa $m_e$ niż dla zwykłego wodoru ($^1\\text{H}$), więc linie deuteru mają nieco wyższą energię.",
        "isCorrect": true
      },
      {
        "text": "Masa zredukowana układu elektron–proton jest około $1836$ razy większa od masy spoczynkowej elektronu, co zwiększa energię jonizacji wodoru do $25\\text{ keV}$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW1 s. 38 („Sukcesy i porażki modelu Bohra”): elektron i jądro krążą wokół wspólnego środka masy, a masa zredukowana wynosi $\\mu_e = \\frac{m_e M}{m_e + M} \\approx \\frac{1836}{1837}m_e < m_e$. Ponieważ energia wiązania jest wprost proporcjonalna do masy ($E_0 \\propto \\mu_e$), zastąpienie $m_e$ przez mniejsze $\\mu_e$ powoduje: 1) obniżenie (co do modułu) poziomów energetycznych, 2) zmniejszenie energii emitowanych i absorbowanych fotonów oraz 3) zmniejszenie promienia orbity elektronu wokół środka masy.",
    "id": 416
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Dlaczego na slajdzie wykładowym (EFW1 s. 36) pokazującym zestawienie widma emisyjnego i widma absorpcyjnego chłodnego gazu wodorowego w widmie absorpcyjnym widoczne są wyłącznie ciemne linie serii Lymana (w UV), a brakuje linii serii Balmera (w zakresie widzialnym)?",
    "options": [
      {
        "text": "W temperaturze pokojowej niemal wszystkie atomy wodoru są w stanie podstawowym ($n = 1$), więc pochłaniają tylko fotony wzbudzające je z $n = 1$ (seria Lymana).",
        "isCorrect": true
      },
      {
        "text": "Podczas emisji w gorącym gazie obsadzone są liczne wyższe poziomy ($n = 3, 4, \\dots$), z których elektrony spadają na $n = 2$ (seria Balmera) i $n = 3$ (Paschena).",
        "isCorrect": true
      },
      {
        "text": "Atom wodoru znajdujący się w stanie podstawowym ($n = 1$) nigdy nie może pochłonąć fotonu z zakresu nadfioletu ze względu na ograniczenia zakazu Pauliego w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Przejścia absorpcyjne z poziomu $n = 2$ na poziom $n = 3$ są całkowicie zabronione przez kwantowe reguły wyboru nawet w gorących atmosferach gwiazd w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Warto zwrócić uwagę na rysunek ze slajdu EFW1 s. 36: w widmie emisyjnym widać linie serii Lymana ($n \\to 1$, UV), Balmera ($n \\to 2$, widzialne) i Paschena ($n \\to 3$, IR). Natomiast w widmie absorpcyjnym chłodnego gazu linie pochłaniania odpowiadają wyłącznie serii Lymana ($1 \\to n$)! Wynika to z rozkładu Boltzmanna: przy $E_2 - E_1 = 10{,}2\\text{ eV}$ w niepobudzonym gazie praktycznie żaden atom nie znajduje się w stanie $n = 2$, więc nie ma co absorbować fotonów serii Balmera.",
    "id": 417
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj zmianę długości fali de Broglie'a $\\lambda = h/p$ oraz krótkofalowej granicy widma rentgenowskiego $\\lambda_{\\min} = hc/(eU)$, gdy napięcie przyspieszające elektrony $U$ wzrośnie czterokrotnie ($U' = 4U$):",
    "options": [
      {
        "text": "Krótkofalowa granica widma ciągłego promieniowania rentgenowskiego ($\\lambda_{\\min} = hc/(eU) \\propto 1/U$) zmaleje dokładnie CZTEROKROTNIE.",
        "isCorrect": true
      },
      {
        "text": "Długość fali materii de Broglie'a nierelatywistycznego elektronu ($\\lambda_e = h/\\sqrt{2m_e eU} \\propto 1/\\sqrt{U}$) zmaleje tylko DWUKROTNIE.",
        "isCorrect": true
      },
      {
        "text": "Zarówno długość fali de Broglie'a rozpędzonego elektronu, jak i minimalna długość fali fotonu rentgenowskiego zmaleją dokładnie czterokrotnie.",
        "isCorrect": false
      },
      {
        "text": "Długość fali materii de Broglie'a elektronu nie zależy w ogóle od napięcia przyspieszającego $U$, lecz wyłącznie od materiału tarczy anodowej.",
        "isCorrect": false
      }
    ],
    "explanation": "Bardzo częsta pomyłka w zadaniach rachunkowych! Energia kinetyczna elektronu po przyspieszeniu napięciem $U$ wynosi $E_k = eU$. Dla fotonu rentgenowskiego energia wiąże się z długością fali liniowo: $E_{\\max} = hc/\\lambda_{\\min} = eU \\Rightarrow \\lambda_{\\min} \\propto 1/U$ (4-krotny wzrost $U$ daje 4-krotny spadek $\\lambda_{\\min}$). Natomiast dla nierelatywistycznego elektronu pęd wynosi $p = \\sqrt{2m_e E_k} = \\sqrt{2m_e eU}$, więc fala de Broglie'a $\\lambda_e = h/p \\propto 1/\\sqrt{U}$ (4-krotny wzrost $U$ daje tylko 2-krotny spadek $\\lambda_e$!).",
    "id": 418
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Elektron, proton oraz cząstka $\\alpha$ (jądro $^4_2\\text{He}$ o ładunku $+2e$ i masie $m_\\alpha \\approx 4m_p$) zostały przyspieszone ze stanu spoczynku przez tę samą różnicę potencjałów (napięcie) $U$. Która z tych cząstek ma NAJKRÓTSZĄ, a która NAJDŁUŻSZĄ falę materii de Broglie'a $\\lambda = h/\\sqrt{2mqU}$?",
    "options": [
      {
        "text": "Najdłuższą falę materii de Broglie'a ma elektron, ponieważ posiada najmniejszą masę spoczynkową $m_e$ oraz najmniejszy iloczyn $m \\cdot q$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Najkrótszą falę de Broglie'a ma cząstka $\\alpha$, dla której iloczyn $m_\\alpha q_\\alpha \\approx 8 m_p e$ jest ośmiokrotnie większy niż dla protonu.",
        "isCorrect": true
      },
      {
        "text": "Elektron i proton mają dokładnie taką samą długość fali de Broglie'a, ponieważ po przejściu przez napięcie $U$ uzyskują tę samą energię $eU$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Cząstka $\\alpha$ ma znacznie dłuższą falę de Broglie'a niż proton, ponieważ jej ładunek $+2e$ jest dwukrotnie większy od ładunku protonu $+e$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Po przyspieszeniu napięciem $U$ cząstka o ładunku $q$ i masie $m$ zyskuje energię kinetyczną $E_k = qU$, ale jej pęd wynosi $p = \\sqrt{2mE_k} = \\sqrt{2mqU}$! Choć elektron i proton zyskują tę samą energię kinetyczną $eU$, pęd protonu jest $\\sqrt{m_p/m_e} \\approx 43$ razy większy, więc fala protonu jest $43$ razy krótsza. Dla cząstki $\\alpha$ zarówno masa ($4m_p$), jak i ładunek ($2e$) są większe, więc $p_\\alpha = \\sqrt{8}\\,p_p$ i $\\lambda_\\alpha = \\lambda_p / \\sqrt{8}$ jest najkrótsza.",
    "id": 419
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Dlaczego swobodny elektron znajdujący się w próżni NIE MOŻE całkowicie pochłonąć pojedynczego fotonu (bez wypromieniowania innego fotonu), przez co zjawisko fotoelektryczne wymaga elektronu związanego w metalu/atomie, a kreacja par $e^-e^+$ wymaga obecności jądra atomowego (EFW1 s. 28)?",
    "options": [
      {
        "text": "Dla fotonu o energii $E$ pęd wynosi $p = E/c$, a swobodny elektron po pochłonięciu energii $E$ musiałby osiągnąć prędkość światła $c$, aby przejąć taki pęd.",
        "isCorrect": true
      },
      {
        "text": "W pojedynczym procesie $\\gamma + e^-_{\\text{swob}} \\to e^-$ w próżni nie da się jednocześnie spełnić relatywistycznej zasady zachowania energii oraz pędu.",
        "isCorrect": true
      },
      {
        "text": "W rozpraszaniu Comptona na swobodnym elektronie w stanie końcowym nadal istnieje rozproszony foton $\\gamma'$, dzięki czemu energia i pęd są zachowane.",
        "isCorrect": true
      },
      {
        "text": "Swobodny elektron w próżni bez problemu pochłania w całości pojedynczy foton, zamieniając go na dodatkowy ładunek elektryczny bez zmiany prędkości w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie z wyjaśnieniem ze slajdu EFW1 s. 28: foton niesie bardzo duży pęd w stosunku do swojej energii ($p = E/c$). Gdyby spoczywający swobodny elektron pochłonął całkowicie foton ($E_k = E$), to dla dowolnej prędkości elektronu $v < c$ jego pęd byłby ściśle mniejszy od $E/c$ — zasady zachowania energii i pędu są tu sprzeczne! Dlatego całkowite zniknięcie fotonu (zjawisko fotoelektryczne lub kreacja pary $e^-e^+$) wymaga obecności trzeciego ciała (sieci krystalicznej lub ciężkiego jądra), które przejmie nadmiar pędu. Na swobodnym elektronie możliwe jest tylko rozproszenie Comptona (foton nie znika, lecz zmienia pęd).",
    "id": 420
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Dlaczego podczas anihilacji spoczywającej pary elektron–pozyton ($e^- + e^+ \\to 2\\gamma$ lub $3\\gamma$; EFW1 s. 29) NIGDY nie może powstać pojedynczy foton ($e^- + e^+ \\not\\to 1\\gamma$) w próżni?",
    "options": [
      {
        "text": "W układzie środka masy spoczywającej pary $e^-e^+$ pęd początkowy wynosi zero, a pojedynczy foton o energii $2m_0c^2$ miałby niezerowy pęd $p = E/c \\ne 0$.",
        "isCorrect": true
      },
      {
        "text": "Przy emisji dwóch fotonów po $511\\text{ keV}$ wylatujących w przeciwne strony (pod kątem $180^\\circ$) ich pędy wektorowo się znoszą (co wykorzystuje PET).",
        "isCorrect": true
      },
      {
        "text": "Emisja pojedynczego fotonu podczas anihilacji w próżni jest najczęstszym kanałem rozpadu, zachodzącym w ponad $99\\%$ przypadków w tomografii PET w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W procesie anihilacji elektronu z pozytonem zasada zachowania pędu nie obowiązuje, ponieważ masa spoczynkowa powstałych fotonów gamma wynosi zero w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Proces odwrotny do kreacji pary podlega tym samym prawom zachowania: spoczywający układ $e^- + e^+$ ma energię $E = 2m_0 c^2 = 1{,}022\\text{ MeV}$ i wypadkowy pęd $\\vec{P} = \\vec{0}$. Pojedynczy foton o energii $E > 0$ zawsze ma niezerowy pęd $|\\vec{p}| = E/c > 0$, więc nie może unieść zerowego pędu całkowitego! Muszą powstać minimum dwa fotony (po $511\\text{ keV}$ lecące antyrównolegle pod kątem $180^\\circ$, co rejestrują detektory pierścieniowe w skanerze PET) lub trzy fotony (w zależności od wzajemnej orientacji spinów $e^-$ i $e^+$).",
    "id": 421
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "W zjawisku fotoelektrycznym (dla $\\nu > \\nu_0$) porównujemy dwie wiązki światła padające na ten sam metal: wiązkę A o kolorze fioletowym i bardzo małym natężeniu oraz wiązkę B o kolorze zielonym i dziesięciokrotnie większym natężeniu (obie powyżej $\\nu_0$). Które wnioski są prawdziwe?",
    "options": [
      {
        "text": "Maksymalna energia kinetyczna $K_{\\max}$ oraz potencjał hamujący $V_h$ są WIĘKSZE dla słabej wiązki fioletowej (A), ponieważ ma ona wyższą częstotliwość $\\nu$.",
        "isCorrect": true
      },
      {
        "text": "Natężenie fotoprądu nasycenia (liczba elektronów wybijanych w ciągu sekundy) jest WIĘKSZE dla silnej wiązki zielonej (B), ponieważ zawiera ona więcej fotonów.",
        "isCorrect": true
      },
      {
        "text": "Silna wiązka zielona (B) wybija elektrony o dziesięciokrotnie większej maksymalnej energii kinetycznej $K_{\\max}$ niż słaba wiązka fioletowa (A) w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dla bardzo słabej wiązki fioletowej (A) emisja pierwszego fotoelektronu następuje dopiero po kilku minutach akumulacji energii fali na powierzchni w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Kluczowe rozróżnienie w teorii Einsteina (EFW1 s. 23–24): o maksymalnej energii kinetycznej pojedynczego fotoelektronu ($K_{\\max} = eV_h = h\\nu - W$) decyduje WYŁĄCZNIE częstotliwość $\\nu$ (fiolet ma wyższe $\\nu$ niż zieleń, więc daje wyższe $K_{\\max}$ nawet przy minimalnym natężeniu i bez żadnego opóźnienia czasowego!). Natomiast natężenie światła (dla $\\nu > \\nu_0$) określa strumień fotonów, a więc liczbę wybijanych elektronów na sekundę (natężenie fotoprądu).",
    "id": 422
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie wyjaśniają, dlaczego Słońce jest ciałem jedynie „prawie” doskonale czarnym, a nie idealnym ciałem doskonale czarnym (EFW1 s. 16)?",
    "options": [
      {
        "text": "Na poziomie samej fotosfery ($T \\approx 5500\\text{ K}$), po wielokrotnym rozproszeniu Comptona fotonów z wnętrza, rozkład termiczny jest gładki jak dla CDC.",
        "isCorrect": true
      },
      {
        "text": "Powyżej powierzchni leży chłodniejsza atmosfera słoneczna (atomy, jony, cząsteczki), która pochłania wybrane długości fal, nieco modyfikując widmo w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Słońce nie jest idealnym ciałem doskonale czarnym, ponieważ we wnętrzu Słońca temperatura jest niższa niż na powierzchni i nie ma tam fuzji jądrowej w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Fotony promieniowania gamma powstałe w jądrze Słońca docierają do powierzchni Ziemi bez żadnych zderzeń po drodze i nie ulegają zjawisku Comptona w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dokładnie tak opisuje to slajd EFW1 s. 16 („Słońce jako ciało (prawie) doskonale czarne”): fotony $\\gamma$ powstałe w syntezie termojądrowej we wnętrzu ($T \\approx 15\\cdot 10^6\\text{ K}$) tracą energię w niezliczonych zderzeniach z elektronami (rozpraszanie Comptona) i docierając do powierzchni ($T \\approx 5500\\text{ K}$) mają już gładki rozkład termiczny CDC. Dopiero leżąca wyżej atmosfera słoneczna (atomy, jony, cząsteczki) wycina w tym gładkim widmie linie absorpcyjne (linie Fraunhofera), przez co widmo jest tylko „prawie” jak CDC.",
    "id": 423
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "W jaki sposób powstanie kosmicznego promieniowania tła (CMB) wiąże się z przejściem Wszechświata ze stanu nieprzezroczystego do przezroczystego oraz jak zmieniła się jego długość fali od momentu uwolnienia (EFW1 s. 17)?",
    "options": [
      {
        "text": "Przed epoką rekombinacji ($t < 370\\text{ ky}$, $T > 3000\\text{ K}$) fotony stale rozpraszały się na swobodnych elektronach i protonach (Wszechświat nieprzezroczysty).",
        "isCorrect": true
      },
      {
        "text": "W $T \\approx 3000\\text{ K}$ powstały obojętne atomy wodoru i światło zostało uwolnione, a ekspansja Wszechświata rozciągnęła fale z IR do mikrofal ($T = 2{,}728\\text{ K}$).",
        "isCorrect": true
      },
      {
        "text": "Termin „rekombinacja” w kosmologii oznacza pierwsze w historii połączenie elektronów z protonami w neutralne atomy wodoru, choć wcześniej były one swobodne w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Kosmiczne promieniowanie tła powstało w pierwszych trzech sekundach po Wielkim Wybuchu bezpośrednio z anihilacji ciężkich jąder uranu oraz izotopów ołowiu w całej objętości.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW1 s. 17 wczesny Wszechświat był gorącą plazmą swobodnych elektronów i protonów, na których światło stale się rozpraszało (był nieprzezroczysty jak mgła). W epoce rekombinacji ($\\sim 370$–$380\\text{ ky}$ po Wielkim Wybuchu, $T = 3000\\text{ K}$) powstały neutralne atomy $\\text{H}$ i fotony zaczęły swobodnie podróżować. Ponieważ od tego czasu Wszechświat rozszerzył się ok. $1100$ razy, długość fali wzrosła $1100$-krotnie (z podczerwieni do mikrofal), a temperatura widma CDC spadła z $3000\\text{ K}$ do $2{,}728\\text{ K}$.",
    "id": 424
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Cząstka znajduje się w stanie będącym superpozycją dwóch różnych stanów stacjonarnych nieskończonej studni potencjału: $\\Psi(x,t) = c_1 \\psi_1(x)e^{-iE_1 t/\\hbar} + c_2 \\psi_2(x)e^{-iE_2 t/\\hbar}$, gdzie $E_1 \\ne E_2$ ($c_1, c_2 \\ne 0$). Czy taki stan superpozycji sam jest stanem stacjonarnym?",
    "options": [
      {
        "text": "Nie, ponieważ w kwadracie modułu $|\\Psi(x,t)|^2$ pojawia się wyraz interferencyjny zależny od $\\cos((E_2 - E_1)t/\\hbar)$, więc rozkład oscyluje w czasie.",
        "isCorrect": true
      },
      {
        "text": "Pojedynczy stan własny $\\Psi_n(x,t) = \\psi_n(x)e^{-iE_n t/\\hbar}$ jest stacjonarny, ponieważ czynnik fazowy spełnia $|e^{-iE_n t/\\hbar}|^2 = 1$ i czas znika.",
        "isCorrect": true
      },
      {
        "text": "Każda kombinacja liniowa stanów o dwóch różnych energiach $E_1 \\ne E_2$ ma gęstość prawdopodobieństwa $|\\Psi(x,t)|^2$ całkowicie niezależną od czasu $t$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Superpozycja dwóch rozwiązań równania Schrödingera zależnego od czasu nie jest już rozwiązaniem tego równania, ponieważ równanie to jest nieliniowe w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bardzo pouczająca pułapka! Równanie Schrödingera zależne od czasu jest liniowe, więc superpozycja $\\Psi(x,t) = c_1\\psi_1 e^{-i\\omega_1 t} + c_2\\psi_2 e^{-i\\omega_2 t}$ jest jego pełnoprawnym rozwiązaniem. Jednak dla pojedynczego stanu o ustalonej energii $E_n$ mamy $|\\Psi_n|^2 = |\\psi_n(x)|^2 |e^{-i\\omega_n t}|^2 = |\\psi_n(x)|^2$ (stan stacjonarny, nie zależy od $t$), natomiast dla sumy dwóch stanów o RÓŻNYCH częstościach $\\omega_1 \\ne \\omega_2$ kwadrat modułu zawiera wyraz mieszany $2c_1 c_2 \\psi_1(x)\\psi_2(x)\\cos((\\omega_2-\\omega_1)t)$ — gęstość prawdopodobieństwa „przelewa się” w studni z częstością $(E_2-E_1)/\\hbar$!",
    "id": 425
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Ile wynosi najmniejsza możliwa energia (energia stanu podstawowego $E_1$) cząstki w jednowymiarowej nieskończonej studni potencjału o szerokości $L$ i dlaczego w tym układzie liczba kwantowa $n = 0$ jest fizycznie NIEDOZWOLONA (EFW2 s. 13–14)?",
    "options": [
      {
        "text": "Dla $n = 0$ funkcja falowa $\\psi_0(x) = \\sqrt{2/L}\\sin(0) = 0$ znika w całej studni, co oznaczałoby całkowity brak cząstki ($\\int |\\psi|^2 dx = 0 \\ne 1$).",
        "isCorrect": true
      },
      {
        "text": "Niezerowa energia stanu podstawowego $E_1 = \\frac{\\pi^2\\hbar^2}{2mL^2} > 0$ wynika bezpośrednio z zasady nieoznaczoności Heisenberga dla $\\Delta x \\le L$.",
        "isCorrect": true
      },
      {
        "text": "W odróżnieniu od studni potencjału ($n = 1, 2, 3, \\dots$), we wzorze dla oscylatora Plancka na wykładzie (EFW1 s. 15) podano wartości $n = 0, 1, 2, \\dots$.",
        "isCorrect": true
      },
      {
        "text": "W nieskończonej studni potencjału w temperaturze $T = 0\\text{ K}$ cząstka zatrzymuje się całkowicie i przyjmuje stan $n = 0$ o energii kinetycznej równej zeru.",
        "isCorrect": false
      }
    ],
    "explanation": "W nieskończonej studni potencjału rozwiązanie ma postać $\\psi_n(x) = \\sqrt{2/L}\\sin(n\\pi x/L)$. Podstawienie $n = 0$ daje $\\psi(x) \\equiv 0$ w całej przestrzeni, czego nie da się znormalizować do $1$ (brak cząstki). Ponadto gdyby $E = 0$, to pęd cząstki byłby dokładnie znany ($p_x = 0$, $\\Delta p_x = 0$) przy skończonym $\\Delta x \\le L$, co łamałoby zasadę nieoznaczoności $\\Delta x \\Delta p_x \\ge \\hbar/2$. Dlatego w studni potencjału (i w modelu Bohra) $n$ zaczyna się od $1$ ($E_1 > 0$).",
    "id": 426
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie opisują zachowanie funkcji falowej $\\psi(x)$ i jej pochodnej $\\frac{d\\psi}{dx}$ na ściankach nieskończonej studni potencjału ($x = 0$ i $x = L$) w porównaniu ze skończoną barierą potencjału (EFW2 s. 7, 13–18)?",
    "options": [
      {
        "text": "Dla skończonego potencjału (np. na granicach bariery o wysokości $V_0 < \\infty$) ciągłe muszą być zarówno funkcja $\\psi(x)$, jak i jej pochodna $d\\psi/dx$.",
        "isCorrect": true
      },
      {
        "text": "Na ściankach NIESKOŃCZONEJ studni ($V = \\infty$) sama funkcja $\\psi(x)$ jest ciągła ($\\psi = 0$), ale pochodna $d\\psi/dx$ ma skok przez nieskończony skok $V$.",
        "isCorrect": true
      },
      {
        "text": "Wewnątrz skończonej bariery potencjału ($E < V_0$) funkcja falowa od razu na granicy $x = 0$ skacze do zera, dokładnie tak samo jak w studni nieskończonej w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Na ściankach nieskończonej studni potencjału funkcja $\\psi_n(x) = \\sqrt{2/L}\\sin(n\\pi x/L)$ ma pierwszą pochodną równą zeru, aby wygładzić przejście w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zwróć uwagę na precyzyjne sformułowanie ze slajdu EFW2 s. 7: „Dla SKOŃCZONYCH potencjałów $\\Psi$ oraz $\\partial\\Psi/\\partial x$ muszą być ciągłe”. W nieskończonej studni potencjału potencjał na ściankach skacze do $\\infty$, przez co druga pochodna $\\psi'' = \\frac{2m}{\\hbar^2}(V-E)\\psi$ jest osobliwa w $x=0$ i $x=L$: sama funkcja $\\psi_n(x) = \\sqrt{2/L}\\sin(n\\pi x/L)$ jest ciągła (równa $0$ na ściance), ale jej pochodna $\\psi_n'(0) = \\frac{n\\pi}{L}\\sqrt{\\frac{2}{L}} \\ne 0$ ma skok na granicy!",
    "id": 427
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj węzły (miejsca zerowe) funkcji falowej $\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)$ cząstki w jednowymiarowej nieskończonej studni potencjału $[0, L]$ dla różnych wartości $n$ (EFW2 s. 14–15):",
    "options": [
      {
        "text": "W stanie $n$-tym funkcja falowa ma dokładnie $n - 1$ węzłów WEWNĘTRZNYCH (dla $0 < x < L$) oraz dwa węzły brzegowe na ściankach ($x = 0$ oraz $x = L$).",
        "isCorrect": true
      },
      {
        "text": "Środek studni ($x = L/2$) jest węzłem ($|\\psi_n|^2 = 0$) dla każdego PARZYSTEGO stanu ($n = 2, 4, \\dots$), a maksimum dla każdego NIEPARZYSTEGO stanu w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Liczba maksimów gęstości $|\\psi_n(x)|^2$ wewnątrz studni jest zawsze równa liczbie kwantowej $n$, a odległość sąsiednich węzłów wynosi $\\lambda/2 = L/n$.",
        "isCorrect": true
      },
      {
        "text": "Stan podstawowy $n = 1$ posiada jeden węzeł wewnętrzny dokładnie w środku studni ($x = L/2$), natomiast na obu ściankach $x = 0$ i $x = L$ ma maksimum w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W $n$-tym stanie w studni o szerokości $L$ mieści się dokładnie $n$ półfal ($L = n \\cdot \\frac{\\lambda_n}{2}$). Każda półfala ma jedno maksimum (więc jest $n$ maksimów $|\\psi_n|^2$). Punkty zerowe $\\sin(n\\pi x/L) = 0$ wypadają w $x_k = k\\frac{L}{n}$ dla $k = 0, 1, \\dots, n$: dwa z nich ($k=0$ i $k=n$) leżą na ściankach, a pozostałe $n - 1$ ($k = 1, \\dots, n-1$) to węzły wewnętrzne. Dla $x = L/2$ mamy $\\sin(n\\pi/2)$, co wynosi $0$ dla parzystych $n$ oraz $\\pm 1$ dla nieparzystych $n$.",
    "id": 428
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które z poniższych stwierdzeń poprawnie porównują energię i długość fali de Broglie'a cząstki PRZED barierą potencjału (obszar I, $V = 0$) oraz PO przetunelowaniu na drugą stronę bariery (obszar III, $V = 0$; EFW2 s. 17–18)?",
    "options": [
      {
        "text": "Cząstka, której udało się przetunelować do obszaru III, ma po przejściu przez barierę DOKŁADNIE taką samą energię całkowitą $E$, pęd $p$ i długość fali $\\lambda$ jak przed barierą.",
        "isCorrect": true
      },
      {
        "text": "W zjawisku tunelowania maleje jedynie AMPLITUDA fali prawdopodobieństwa ($|F| < |A|$, czyli odsetek cząstek przechodzących na drugą stronę), a nie energia pojedynczej cząstki.",
        "isCorrect": true
      },
      {
        "text": "Podczas tunelowania przez barierę potencjału cząstka zużywa swoją energię kinetyczną na tarcie o barierę i wylatuje w obszarze III z mniejszą prędkością oraz dłuższą falą w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W obszarze III za barierą liczba falowa $k_{III}$ jest urojona, przez co cząstka po wyjściu z bariery zatrzymuje się w odległości kilku nanometrów od jej krawędzi w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bardzo częsty błąd pojęciowy! Ponieważ potencjał bariery $V(x)$ nie zależy od czasu, tunelowanie opisujemy stacjonarnym równaniem Schrödingera o jednej, ściśle ustalonej energii $E$ w całej przestrzeni (w obszarach I, II i III). W obszarze I ($V=0$) i w obszarze III ($V=0$) wektor falowy jest identyczny: $k = \\sqrt{2mE}/\\hbar$. Wewnątrz bariery (obszar II) amplituda funkcji falowej maleje wykładniczo ($e^{-\\kappa x}$), co zmniejsza prawdopodobieństwo znalezienia cząstki po prawej stronie ($T = |F/A|^2 < 1$), ale każda cząstka, która przejdzie, ma pełną energię $E$!",
    "id": 429
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "W jakich technologiach wyświetlaczy stosuje się omawiane na wykładzie kropki kwantowe (trójwymiarowe studnie potencjału) i jak ich rozmiar wpływa na widmo emitowanego światła (EFW2 / EFW.md)?",
    "options": [
      {
        "text": "Kropki kwantowe stosuje się w nowoczesnych wyświetlaczach i telewizorach QLED (Quantum Dot LED), a nie w telewizorach plazmowych ani kineskopowych w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Ponieważ odstępy poziomów energii zależą od rozmiaru jak $\\Delta E \\propto 1/L^2$, mniejsze kropki emitują światło niebieskie, a większe światło czerwone.",
        "isCorrect": true
      },
      {
        "text": "Wraz ze zwiększaniem średnicy kropki kwantowej $L$ energia emitowanych fotonów rośnie proporcjonalnie do $L^2$, przesuwając barwę w stronę nadfioletu w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Kropka kwantowa to swobodny elektron poruszający się w nieograniczonej przestrzeni bez żadnych barier potencjału we wszystkich trzech wymiarach w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Kropka kwantowa to nanokryształ półprzewodnikowy ograniczający ruch nośników we wszystkich 3 wymiarach barierami potencjału (fizyczna realizacja 3D studni potencjału, stosowana m.in. w telewizorach QLED — poprawka typowego błędu z notatek studenckich mówiących o plazmach). Ze wzoru $E_n \\propto 1/L^2$ im mniejszy rozmiar kropki $L$, tym większa różnica poziomów $\\Delta E = hc/\\lambda$ i tym krótsza długość fali (barwa przesuwa się od czerwonej dla dużych kropek do niebieskiej dla małych).",
    "id": 430
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj dokładnie kwantowe reguły wyboru dla dipolowych przejść optycznych w atomie ($\\Delta l = \\pm 1$ oraz $\\Delta m_l = 0, \\pm 1$; EFW3 s. 11 i EFW4 s. 5). Które wnioski są prawdziwe?",
    "options": [
      {
        "text": "W przejściach dipolowych liczba główna $n$ może zmieniać się dowolnie, natomiast liczba orbitalna $l$ MUSI zmienić się dokładnie o jeden ($\\Delta l = \\pm 1$).",
        "isCorrect": true
      },
      {
        "text": "Przejścia bez zmiany liczby orbitalnej ($\\Delta l = 0$, np. $2s \\to 1s$) oraz o zmianie $|\\Delta l| \\ge 2$ (np. $3d \\to 1s$) są dipolowo WZBRONIONE.",
        "isCorrect": true
      },
      {
        "text": "Gdy przejście ze stanu wzbudzonego w dół jest wzbronione przez regułę wyboru $\\Delta l = \\pm 1$, stan ten staje się długożyciowym stanem METASTABILNYM.",
        "isCorrect": true
      },
      {
        "text": "Zgodnie z regułą wyboru $\\Delta m_l = 0, \\pm 1$ najbardziej prawdopodobne są przejścia optyczne, w których liczba magnetyczna zmienia się o $\\Delta m_l = \\pm 2$.",
        "isCorrect": false
      }
    ],
    "explanation": "Foton unosi własny moment pędu (spin fotonu wynosi $1\\hbar$). Dlatego w elektrycznym przejściu dipolowym z emisją lub absorpcją jednego fotonu orbitalna liczba kwantowa elektronu musi zmienić się o $\\Delta l = \\pm 1$, a magnetyczna o $\\Delta m_l = 0, \\pm 1$ (EFW3 s. 11). Przejścia takie jak $2s \\to 1s$ ($\\Delta l = 0$) lub $3d \\to 2s$ ($\\Delta l = -2$) są wzbronione; jak wprost napisano na slajdzie EFW4 s. 5, takie wzbronione przejście daje poziom metastabilny o długim czasie życia ($\\sim 10^{-3}\\text{ s}$).",
    "id": 431
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "W normalnym efekcie Zeemana (bez uwzględnienia spinu) rozważamy przejście między poziomem $3d$ ($l = 2$, który w polu $B$ dzieli się na $5$ podpoziomów $m_l = -2,-1,0,1,2$) a poziomem $2p$ ($l = 1$, który dzieli się na $3$ podpoziomy $m_l = -1,0,1$; EFW3 s. 11). Ile dozwolonych przejść zachodzi między tymi podpoziomami i na ile linii widmowych o różnych częstotliwościach rozszczepia się linia $3d \\to 2p$?",
    "options": [
      {
        "text": "Reguła $\\Delta m_l = 0, \\pm 1$ dopuszcza $9$ przejść między podpoziomami, ale dają one dokładnie TRZY różne energie (trzy linie: $\\nu_0 - \\Delta\\nu, \\nu_0, \\nu_0 + \\Delta\\nu$).",
        "isCorrect": true
      },
      {
        "text": "Wynika to stąd, że krok rozszczepienia $\\Delta V_B = \\mu_B B$ jest taki sam w stanie $3d$ i $2p$, więc energia fotonu zależy tylko od $\\Delta m_l \\in \\{-1, 0, +1\\}$.",
        "isCorrect": true
      },
      {
        "text": "Ponieważ poziom $3d$ ma $5$ podpoziomów, a poziom $2p$ ma $3$ podpoziomy, w widmie normalnego efektu Zeemana obserwuje się zawsze $5 \\cdot 3 = 15$ osobnych linii w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W zewnętrznym polu magnetycznym poziom $2p$ w ogóle się nie rozszczepia, a poziom $3d$ dzieli się na dwie linie widmowe odpowiadające dwóm rzutom spinu elektronu.",
        "isCorrect": false
      }
    ],
    "explanation": "To znakomite pytanie sprawdzające prawdziwe zrozumienie slajdu EFW3 s. 11! Energia podpoziomu w polu $B$ wynosi $E(n,l,m_l) = E_{nl} + m_l \\mu_B B$. Przy przejściu $(n_2, l_2, m_{l2}) \\to (n_1, l_1, m_{l1})$ energia wyemitowanego fotonu wynosi $h\\nu = (E_{n_2 l_2} - E_{n_1 l_1}) + (m_{l2} - m_{l1})\\mu_B B = h\\nu_0 + \\Delta m_l \\mu_B B$. Chociaż dla $3d \\to 2p$ jest aż $9$ przejść spełniających $\\Delta m_l \\in \\{-1, 0, +1\\}$ (po trzy dla każdego $\\Delta m_l$), to wszystkie przejścia o tym samym $\\Delta m_l$ mają DOKŁADNIE tę samą energię! Stąd w normalnym efekcie Zeemana zawsze powstaje tryplet ($3$ linie widmowe).",
    "id": 432
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj orbitalny oraz spinowy czynnik żyromagnetyczny elektronu ($g_L = 1$ oraz $g_s \\approx 2$; EFW3 s. 10 i 13). Jaka jest wartość rzutu momentu magnetycznego na oś $z$ dla jednego kwantu orbitalnego momentu pędu ($L_z = \\hbar$, $m_l = 1$) w porównaniu z rzutem dla połówkowego spinu elektronu ($S_z = \\frac{1}{2}\\hbar$, $m_s = 1/2$)?",
    "options": [
      {
        "text": "Obie wartości bezwzględne rzutów momentu magnetycznego na oś $z$ są niemal IDENTYCZNE i równe jednemu magnetonowi Bohra $\\mu_B$ ($\\approx 1{,}00116\\,\\mu_B$ dla spinu).",
        "isCorrect": true
      },
      {
        "text": "Dla spinu połówkowa wartość $m_s = \\pm 1/2$ kompensuje się z dwukrotnie większym czynnikiem żyromagnetycznym $g_s \\approx 2$: $|\\mu_{sz}| = g_s \\mu_B |m_s| \\approx \\mu_B$.",
        "isCorrect": true
      },
      {
        "text": "Spinowy moment magnetyczny elektronu ($s = 1/2$) wynosi dokładnie pół magnetonu Bohra ($0{,}5\\,\\mu_B$), ponieważ czynnik żyromagnetyczny spinu jest równy $g_s = 1$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Dla stanu podstawowego $1s$ ($l = 0, s = 1/2$) całkowity moment magnetyczny elektronu w atomie wodoru wynosi dokładnie zero, ponieważ liczba magnetyczna $m_l = 0$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bardzo podchwytliwy szczegół ze slajdów EFW3 s. 10, 13 oraz tabeli z EFW6 s. 3! Dla ruchu orbitalnego $g_L = 1$, więc $\\mu_{Lz} = -g_L \\mu_B m_l = -m_l \\mu_B$ (dla $m_l = 1$ wartość wynosi $1\\,\\mu_B$). Dla spinu elektronu rzut momentu pędu jest wprawdzie dwa razy mniejszy ($S_z = \\pm \\frac{1}{2}\\hbar$), ale czynnik żyromagnetyczny jest dwa razy większy ($g_s \\approx 2{,}00232$)! W rezultacie rzut spinowego momentu magnetycznego wynosi $\\mu_{sz} = -g_s \\frac{e}{2m_e} S_z = \\mp g_s \\frac{1}{2} \\mu_B \\approx \\mp 1{,}00116\\,\\mu_B$, czyli również jeden magneton Bohra!",
    "id": 433
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które z poniższych cząstek, jąder atomowych lub kwazicząstek są FERMIONAMI (podlegają zakazowi Pauliego), a które są BOZONAMI (nie podlegają zakazowi Pauliego; EFW3 s. 14, EFW5 i EFW6)?",
    "options": [
      {
        "text": "Elektron ($s=1/2$), pozyton ($s=1/2$), proton ($s=1/2$), neutron ($s=1/2$) oraz neutrino ($s=1/2$) mają spin połówkowy, więc wszystkie są fermionami w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Foton ($s=1$), fonon, para Coopera dwóch elektronów ($S=0$) oraz cząstka $\\alpha$ (jądro $^4_2\\text{He}$ o $S=0$) mają spin całkowity, więc są bozonami.",
        "isCorrect": true
      },
      {
        "text": "Każde jądro atomowe w przyrodzie jest bozonem, niezależnie od tego, czy składa się z parzystej, czy też z nieparzystej liczby wszystkich nukleonów $A$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Neutron oraz neutrino nie posiadają ładunku elektrycznego, dlatego mają spin równy zeru i są bozonami niepodlegającymi kwantowemu zakazowi Pauliego w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "O tym, czy cząstka (lub układ złożony) jest fermionem czy bozonem, decyduje WYŁĄCZNIE jej spin, a nie ładunek elektryczny! Cząstki o spinie połówkowym ($1/2, 3/2, \\dots$) to fermiony (elektron, pozyton, proton, neutron, neutrino oraz jądra o NIEPARZYSTEJ liczbie nukleonów $A$, np. $^1\\text{H}, ^3\\text{He}, ^{235}\\text{U}$) — obowiązuje dla nich zakaz Pauliego. Cząstki i układy o spinie całkowitym ($0, 1, 2, \\dots$) to bozony (fotony, fonony, pary Coopera w nadprzewodniku, cząstki $\\alpha$ $^4_2\\text{He}$, deuteron $^2_1\\text{H}$ o $S=1$) — nie podlegają zakazowi Pauliego i mogą gromadzić się w jednym stanie kwantowym.",
    "id": 434
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj fizyczną przyczynę tego, że metale przejściowe (np. $\\text{Fe, Co, Ni}$) oraz lantanowce (pierwiastki ziem rzadkich) mają w obrębie swojej serii bardzo podobne właściwości chemiczne, a jednocześnie wykazują silne właściwości magnetyczne (EFW3 s. 16–17):",
    "options": [
      {
        "text": "W metalach przejściowych rozbudowuje się wewnętrzna podpowłoka $d$, a w lantanowcach głęboka podpowłoka $4f$, przy tej samej zewnętrznej podpowłoce $ns^2$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "O właściwościach chemicznych i energii jonizacji decydują zewnętrzne elektrony $s$, a niesparowane elektrony na wewnętrznych podpowłokach $d$ lub $4f$ dają magnetyzm.",
        "isCorrect": true
      },
      {
        "text": "Lantanowce zawdzięczają swój silny magnetyzm temu, że mają całkowicie zapełnioną podpowłokę $4f^{14}$ oraz pojedynczy niesparowany elektron na podpowłoce $6s^1$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Metale przejściowe w ogóle nie przewodzą prądu elektrycznego, ponieważ ich elektrony z podpowłoki $4s^2$ ulegają całkowitemu wychwytowi przez jądro atomowe w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Slajd EFW3 s. 17 precyzyjnie zestawia te dwie grupy: 1) w metalach przejściowych zapełniają się podpowłoki $3d, 4d, 5d$ przy obsadzonej zewnętrznej podpowłoce $ns^2$ — elektrony $s$ determinują podobne właściwości chemiczne, a niesparowane momenty magnetyczne na podpowłoce $d$ są źródłem magnetyzmu ($\\text{Fe, Ni, Co}$); 2) jeszcze wyraźniej działa to w lantanowcach, gdzie zewnętrzna podpowłoka $6s^2$ jest zapełniona (stąd niemal identyczne właściwości chemiczne i energie jonizacji), a niesparowane elektrony na głęboko ukrytej, niezapełnionej podpowłoce $4f$ dają silne właściwości magnetyczne.",
    "id": 435
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Na wykładzie (EFW4 s. 3 i 5) podkreślono trzy fundamentalne wnioski dotyczące współczynników Einsteina $A$ (emisja spontaniczna), $B_{12}$ (absorpcja wymuszona) oraz $B_{21}$ (emisja wymuszona). Które ze stwierdzeń są prawdziwe, a które stanowią pułapkę?",
    "options": [
      {
        "text": "Współczynniki emisji wymuszonej i absorpcji są równe ($B_{21} = B_{12}$), dlatego w układzie 2-poziomowym pompowanie daje najwyżej $N_2 = N_1$, a nigdy $N_2 > N_1$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Współczynnik $B_{21}$ jest proporcjonalny do $A$, więc jeśli dla danego przejścia możliwa jest emisja spontaniczna ($A > 0$), to wymuszona ($B_{21} > 0$) też występuje.",
        "isCorrect": true
      },
      {
        "text": "Na poziomie metastabilnym $E_2$ długi czas życia daje duże $N_2$, a rezonator daje duże $u(\\nu)$, dzięki czemu emisja wymuszona $B_{21} N_2 u(\\nu)$ zdecydowanie dominuje.",
        "isCorrect": true
      },
      {
        "text": "Poziom metastabilny w laserze wybiera się tak, aby współczynnik emisji spontanicznej wynosił $A = 0$, przy nieskończenie dużej wartości współczynnika $B_{21} = \\infty$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bardzo głęboka pułapka z fizyki laserów (EFW4 s. 3 i 5)! Ze stosunku Einsteina $A / B_{21} = 8\\pi h\\nu^3 / c^3$ wynika, że $A$ oraz $B_{21}$ są do siebie ŚCIŚLE PROPORCJONALNE! Gdyby przejście $E_2 \\to E_1$ było całkowicie zabronione ($A = 0$), to również $B_{21}$ wynosiłoby $0$ i emisja wymuszona w ogóle by nie zachodziła! Poziom metastabilny ma małą (lecz niezerową!) wartość $A$ (i proporcjonalnie małe $B_{21}$), co daje długi czas życia $\\tau = 1/A \\sim 10^{-3}\\text{ s}$ pozwalający uzyskać dużą inwersję obsadzeń $N_2 > N_1$, a wielokrotne odbicia między lustrami budują ogromne $u(\\nu)$, tak że częstość emisji wymuszonej $B_{21}N_2 u(\\nu)$ wielokrotnie przewyższa emisję spontaniczną $A N_2$.",
    "id": 436
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj rolę helu i neonu w laserze He-Ne ($\\lambda = 632{,}8\\text{ nm}$; EFW4 s. 6) i wskaż, które stwierdzenia są prawdziwe, a które są typowymi błędami egzaminacyjnymi:",
    "options": [
      {
        "text": "Wyładowanie elektryczne w rurze wzbudza głównie atomy helu (jest ich 10 razy więcej niż neonu), które w zderzeniach przekazują energię atomom neonu w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Sama akcja laserowa (emisja czerwonych fotonów o $\\lambda = 632{,}8\\text{ nm}$) zachodzi wyłącznie między poziomami atomów NEONU w układzie 4-poziomowym.",
        "isCorrect": true
      },
      {
        "text": "Wiązka laserowa o długości $632{,}8\\text{ nm}$ powstaje podczas rekombinacji jonów helu z jonami neonu w cząsteczki chemiczne $\\text{HeNe}$ o wiązaniu kowalencyjnym.",
        "isCorrect": false
      },
      {
        "text": "W laserze He-Ne połowę fotonów wiązki wyjściowej emitują bezpośrednio atomy helu, a drugą połowę atomy neonu, co daje dwie różne długości fali w wiązce.",
        "isCorrect": false
      }
    ],
    "explanation": "W laserze He-Ne (mieszanina 10:1) gazy szlachetne nie tworzą związków chemicznych! Hel pełni rolę „pośrednika pompowania”: elektrony wyładowania jarzeniowego ($3$–$20\\text{ mA}$) zderzają się z licznymi atomami helu, wzbudzając je do długożyciowych stanów metastabilnych, których energia idealnie pokrywa się z górnymi poziomami laserowymi neonu. W zderzeniach $\\text{He}^* + \\text{Ne} \\to \\text{He} + \\text{Ne}^*$ energia przechodzi bezpromieniście na neon, a przejście laserowe ($632{,}8\\text{ nm}$ na poziom $3p$ neonu, który szybko się opróżnia) zachodzi wyłącznie w atomach neonu.",
    "id": 437
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "We wzorze na energię potencjalną oddziaływania dwóch zbliżających się atomów $V(r) = \\frac{A}{r^n} - \\frac{B}{r^m}$ ($A, B > 0$; EFW5 s. 2–4) występuje warunek na wykładniki $n > m$. Dlaczego wykładnik członu odpychającego $n$ musi być większy od wykładnika członu przyciągającego $m$ i jakie zjawisko kwantowe odpowiada za tak gwałtowny wzrost odpychania na małych odległościach?",
    "options": [
      {
        "text": "Gdyby $n \\le m$, człon odpychający $+A/r^n$ nie dominowałby dla małych odległości ($r \\to 0$) nad przyciąganiem $-B/r^m$ i nie powstałoby minimum w $r_0$.",
        "isCorrect": true
      },
      {
        "text": "Gwałtowny wzrost energii dla małych $r$ wynika z osłabienia ekranowania jąder oraz z ZAKAZU PAULIEGO, który nie pozwala chmurom elektronowym przenikać się.",
        "isCorrect": true
      },
      {
        "text": "W punkcie minimum energii potencjalnej ($r = r_0$) siła wypadkowa między atomami wynosi zero ($F = -dV/dr = 0$), a głębokość minimum określa energię wiązania.",
        "isCorrect": true
      },
      {
        "text": "Warunek na wykładniki $n > m$ oznacza, że na bardzo dużych odległościach ($r \\to \\infty$) siła odpychania między atomami jest zawsze większa od siły przyciągania.",
        "isCorrect": false
      }
    ],
    "explanation": "Dla $n > m$ (np. w potencjale Lennarda-Jonesa $n=12, m=6$) na dużych odległościach ($r > r_0$) wolniej maleje wyraz o mniejszym wykładniku $-B/r^m$, więc dominuje przyciąganie. Natomiast na bardzo małych odległościach ($r < r_0$, $r \\to 0$) znacznie szybciej rośnie wyraz o większym wykładniku $+A/r^n$, więc dominuje odpychanie (wynikające z zakazu Pauliego i odpychania nieekranowanych jąder, EFW5 s. 3–4). Dzięki temu na wykresie $V(r)$ powstaje studnia z minimum w odległości równowagowej $r_0$.",
    "id": 438
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Która odpowiedź na pytanie z kolokwium zależy od tego, czy pytanie brzmi: „Proszę wymienić CZTERY rodzaje kryształów ze względu na wiązania i podać po 2 przykłady” (`kolos1.pdf` pyt. 11), czy: „Proszę wymienić TRZY rodzaje wiązań atomowych występujących w ciałach stałych” (`kolos2.pdf` pyt. 14)?",
    "options": [
      {
        "text": "Cztery rodzaje kryształów to: 1) molekularne (lód, stałe $\\text{O}_2, \\text{N}_2$), 2) jonowe ($\\text{NaCl, KCl}$), 3) kowalentne (diament, $\\text{Si}$) i 4) metaliczne ($\\text{Cu, Ag}$).",
        "isCorrect": true
      },
      {
        "text": "Trzy główne (pierwotne) wiązania atomowe budujące sieć krystaliczną (trójkąt van Arkela-Ketelaara) to: JONOWE, KOWALENCYJNE i METALICZNE (+ van der Waalsa i wodorowe) w całej objętości.",
        "isCorrect": true
      },
      {
        "text": "Lód ($\\text{H}_2\\text{O}$) oraz zestalony argon należą do kryształów kowalencyjnych (atomowych) o bardzo wysokiej temperaturze topnienia przekraczającej zawsze $3000\\text{ K}$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Diament, krzem ($\\text{Si}$) oraz german ($\\text{Ge}$) są kryształami jonowymi zbudowanymi z naprzemiennych kationów oraz anionów bez żadnych wiązań kierunkowych w sieci w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bardzo ważne rozróżnienie między dwoma pytaniami z różnych lat kolokwiów (opisane też w `EFW.md` sekcja 8.2): gdy pytanie dotyczy **czterech rodzajów kryształów** (EFW5 s. 8–9), wymieniamy: cząsteczkowe (molekularne — wiązania van der Waalsa/wodorowe, np. lód, stałe $\\text{O}_2, \\text{N}_2$, gazy szlachetne), jonowe ($\\text{NaCl, KCl}$), kowalentne/atomowe ($\\text{Si, Ge}$, diament) i metaliczne ($\\text{Li, Na, K, Ag, Cu}$). Gdy pytanie prosi o **trzy rodzaje wiązań atomowych** w ciałach stałych, chodzi o trzy silne wiązania pierwotne z trójkąta van Arkela-Ketelaara (EFW5 s. 5): jonowe, kowalencyjne i metaliczne (warto dopisać też wtórne: van der Waalsa i wodorowe).",
    "id": 439
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Dlaczego kryształy JONOWE (np. $\\text{NaCl, KCl}$) są przezroczyste dla światła widzialnego, a silnie absorbują nadfiolet (UV), natomiast kryształy METALICZNE (np. $\\text{Ag, Cu, Na}$) są całkowicie nieprzezroczyste już dla światła widzialnego i podczerwieni (EFW5 s. 8–9 i 14)?",
    "options": [
      {
        "text": "W metalu pasma nakładają się (brak przerwy $E_g$), więc elektrony gazu elektronowego mają dostęp do wolnych stanów tuż nad $E_F$ i pochłaniają fotony o dowolnej energii.",
        "isCorrect": true
      },
      {
        "text": "W krysztale jonowym pełne pasmo walencyjne oddziela szeroka przerwa $E_g$ (kilka $\\text{eV}$): fotony widzialne ($h\\nu < E_g$) przechodzą, a absorbowany jest dopiero nadfiolet UV.",
        "isCorrect": true
      },
      {
        "text": "Kryształy jonowe są przezroczyste dla światła widzialnego, ponieważ w ogóle nie zawierają w swojej sieci elektronów, lecz same obojętne elektrycznie neutrony jądrowe w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Metale są całkowicie nieprzezroczyste, ponieważ posiadają gigantyczną przerwę energetyczną $E_g > 20\\text{ eV}$, która odbija wyłącznie wysokoenergetyczne fotony gamma w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Slajdy EFW5 s. 8–9 wprost wiążą właściwości optyczne kryształów ze strukturą elektronową: w metalach swobodne elektrony (gaz elektronowy w częściowo zapełnionym paśmie bez przerwy energetycznej) mogą przejść na wyższy poziom pochłaniając foton o dowolnej energii z zakresu IR, widzialnego i UV — stąd nieprzezroczystość i metaliczny połysk. W kryształach jonowych (i izolatorach takich jak diament czy kwarc) szeroka przerwa zabroniona $E_g > 3{,}1\\text{ eV}$ sprawia, że fotony światła widzialnego ($1{,}6$–$3{,}1\\text{ eV}$) nie mogą wzbudzić elektronów przez przerwę, więc kryształ jest przezroczysty w świetle widzialnym, a absorbuje dopiero fotony UV ($h\\nu \\ge E_g$).",
    "id": 440
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj dokładnie fizyczny mechanizm wpływu wzrostu temperatury $T$ na przewodnictwo elektryczne $\\sigma$ (oraz opór właściwy $\\rho = 1/\\sigma$) w METALACH i w PÓŁPRZEWODNIKACH samoistnych (dwa osobne pytania z kolokwiów 2023/2024; EFW5 s. 12–14):",
    "options": [
      {
        "text": "W metalach koncentracja elektronów $n$ jest stała, a wzrost $T$ zwiększa drgania jonów sieci (fononów), co nasila rozpraszanie elektronów i powoduje WZROST oporu $\\rho$.",
        "isCorrect": true
      },
      {
        "text": "W półprzewodnikach ze wzrostem $T$ wykładniczo rośnie koncentracja elektronów i dziur wzbudzanych przez przerwę $E_g$, co dominuje i daje WZROST przewodnictwa $\\sigma$.",
        "isCorrect": true
      },
      {
        "text": "W półprzewodnikach samoistnych wzrost temperatury zmniejsza amplitudę drgań sieci krystalicznej do zera, dzięki czemu elektrony przestają zderzać się z jonami sieci w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W czystych metalach wzrost temperatury poszerza przerwę energetyczną $E_g$ między pasmem walencyjnym a przewodnictwa, zmniejszając liczbę elektronów w całym krysztale w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Te dwa pytania („Dlaczego opór metali rośnie ze wzrostem temperatury?” — gr. A, oraz „Jak teoria pasmowa półprzewodników tłumaczy fakt, że ich przewodnictwo rośnie ze wzrostem temperatury?” — gr. B) występują naprzemiennie na każdym kolokwium! Przewodnictwo to $\\sigma = n e \\mu$ (iloczyn koncentracji nośników $n$ i ich ruchliwości $\\mu$). W obu materiałach ruchliwość $\\mu$ maleje z temperaturą przez częstsze zderzenia z drgającą siecią krystaliczną. W metalach $n = \\text{const}$, więc spadek $\\mu$ daje spadek $\\sigma$ (wzrost oporu $\\rho$). W półprzewodnikach koncentracja nośników $n_i \\propto e^{-E_g/(2k_B T)}$ rośnie z temperaturą lawinowo (wykładniczo!), co całkowicie dominuje nad spadkiem ruchliwości i daje gwałtowny wzrost przewodnictwa $\\sigma$.",
    "id": 441
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Spójrz na opis i rysunek poziomów domieszkowych na slajdzie wykładowym EFW5 s. 15 (gdzie w tekście pod rysunkiem dla typu $n$ wkradła się literówka „Blisko pasma walencyjnego…”, podczas gdy rysunek nad tekstem pokazuje strzałkę tuż pod górnym pasmem przewodnictwa). Które położenie poziomów domieszkowych w przerwie energetycznej $E_g$ jest fizycznie poprawne?",
    "options": [
      {
        "text": "W półprzewodniku typu $n$ (domieszka grupy V: $\\text{P, As}$) poziomy DONOROWE leżą w przerwie tuż POD dnem pasma PRZEWODNICTWA, skąd piąty elektron łatwo wchodzi do pasma.",
        "isCorrect": true
      },
      {
        "text": "W półprzewodniku typu $p$ (domieszka grupy III: $\\text{B, Al, Ga, In}$) poziomy AKCEPTOROWE leżą tuż NAD wierzchołkiem pasma WALENCYJNEGO, dokąd wskakują elektrony, tworząc dziury.",
        "isCorrect": true
      },
      {
        "text": "Gdyby poziom donorowy leżał tuż nad pasmem walencyjnym, do wzbudzenia jego elektronu do pasma przewodnictwa trzeba by prawie całej energii $E_g$ (w podpisie na slajdzie jest literówka).",
        "isCorrect": true
      },
      {
        "text": "Poziomy donorowe leżą zawsze głęboko wewnątrz pasma walencyjnego, natomiast poziomy akceptorowe leżą zawsze wysoko powyżej górnej krawędzi pasma przewodnictwa w krysztale w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bardzo ważna uwaga do slajdu EFW5 s. 15! Na samym rysunku pasmowym na tym slajdzie poziom donorowy (typ $n$) jest narysowany poprawnie tuż pod górnym pasmem (pasmem przewodnictwa, ze strzałką w górę do pasma przewodnictwa), a poziom akceptorowy (typ $p$) tuż nad dolnym pasmem (pasmem walencyjnym, ze strzałką z pasma walencyjnego na poziom akceptorowy). W podpisie pod poziomem donorowym na slajdzie jest natomiast oczywiste przejęzyczenie („Blisko pasma walencyjnego…” zamiast „przewodnictwa”) — nadmiarowy elektron donora ma bardzo małą energię jonizacji ($\\sim 0{,}01$–$0{,}05\\text{ eV}$), więc jego poziom leży właśnie tuż pod dnem pasma przewodnictwa!",
    "id": 442
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie opisują kierunek przepływu nośników, szerokość warstwy zubożonej oraz wysokość bariery potencjału na złączu $p$–$n$ przy polaryzacji w kierunku przewodzenia i przy polaryzacji zaporowej (EFW5 s. 16–17)?",
    "options": [
      {
        "text": "Kierunek przewodzenia ($+$ do $p$, $-$ do $n$): warstwa zubożona zwęża się, bariera maleje, a nośniki większościowe są wstrzykiwane przez złącze i prąd rośnie wykładniczo.",
        "isCorrect": true
      },
      {
        "text": "Kierunek zaporowy ($-$ do $p$, $+$ do $n$): warstwa zubożona poszerza się, bariera rośnie i płynie tylko znikomy prąd wsteczny nośników mniejszościowych (aż do przebicia).",
        "isCorrect": true
      },
      {
        "text": "Podłączenie bieguna dodatniego ($+$) do obszaru $n$ oraz ujemnego ($-$) do obszaru $p$ powoduje całkowity zanik warstwy zubożonej i przepływ ogromnego prądu przewodzenia w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W niespolaryzowanym złączu $p$–$n$ (bez podłączonej baterii) wewnętrzne pole elektryczne warstwy zubożonej wymusza ciągły przepływ dużego prądu w obwodzie zewnętrznym w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Kolejne stałe pytanie z kolokwiów (2023 i 2024 gr. A: „Proszę omówić zasadę działania diody półprzewodnikowej i naszkicować jej charakterystykę $I(V)$”): 1) bez napięcia dyfuzja większościowych dziur ($p\\to n$) i elektronów ($n\\to p$) tworzy warstwę zubożoną z barierą potencjału równoważącą dyfuzję ($I=0$); 2) kierunek przewodzenia ($+$ do $p$, $-$ do $n$) zwęża warstwę zubożoną i obniża barierę, dając po przekroczeniu progu ($\\sim 0{,}7\\text{ V}$ dla Si) wykładniczy wzrost prądu w I ćwiartce; 3) kierunek zaporowy ($-$ do $p$, $+$ do $n$) poszerza warstwę zubożoną i blokuje nośniki większościowe — w III ćwiartce płynie tylko znikomy prąd wsteczny nośników mniejszościowych aż do gwałtownego przebicia (Zenera lub lawinowego) przy dużym ujemnym napięciu.",
    "id": 443
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj wykres zależności energii wiązania na jeden nukleon $B/A$ od liczby masowej $A$ (EFW6 s. 6) i wyjaśnij, dlaczego energię jądrową można wyzwolić zarówno przez ROZSZCZEPIENIE bardzo ciężkich jąder ($A \\approx 235$), jak i przez SYNTEZĘ (fuzję) bardzo lekkich jąder ($A \\le 4$):",
    "options": [
      {
        "text": "Krzywa $B/A$ ma maksimum dla żelaza $^{56}\\text{Fe}$ ($\\sim 8{,}8\\text{ MeV}$), a opada zarówno w stronę bardzo lekkich jąder, jak i bardzo ciężkich jąder uranu ($\\sim 7{,}6\\text{ MeV}$).",
        "isCorrect": true
      },
      {
        "text": "Każda przemiana prowadząca od jąder o MNIEJSZYM $B/A$ do produktów o WIĘKSZYM $B/A$ (w stronę $^{56}\\text{Fe}$, przez fuzję lekkich lub rozszczepienie ciężkich) wyzwala energię $Q > 0$.",
        "isCorrect": true
      },
      {
        "text": "Ponieważ energia wiązania odpowiada ubytkowi masy $\\Delta m c^2$, silniej związane jądra potomne mają MNIEJSZĄ masę spoczynkową na nukleon niż słabiej związane jądra wyjściowe w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Najwięcej energii jądrowej wyzwala się podczas rozszczepienia jądra żelaza $^{56}\\text{Fe}$ na pojedyncze protony i neutrony, gdyż $^{56}\\text{Fe}$ leży na szczycie krzywej $B/A$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "To fundamentalna pułapka pojęciowa! Energia wiązania $B = (Z m_p + N m_n - m_{\\text{jądra}})c^2 > 0$ to energia, którą trzeba DOSTARCZYĆ, aby rozbić jądro (czyli o ile masa związanego jądra jest MNIEJSZA od sumy mas nukleonów). Dlatego im WYŻSZA jest energia wiązania na nukleon $B/A$, tym bardziej stabilne i LŻEJSZE (w przeliczeniu na nukleon) jest jądro! Zarówno łączenie lekkich jąder (fuzja $\\text{H} \\to \\text{He}$, lewe zbocze krzywej w górę), jak i podział ciężkich jąder (rozszczepienie $^{235}\\text{U}$ na dwa średnie jądra o $A \\sim 95$ i $140$, prawe zbocze krzywej w górę) zwiększa $B/A$ z ok. $7{,}6$ do $8{,}5\\text{ MeV}$, uwalniając ok. $0{,}9\\text{ MeV}$ na nukleon (łącznie $\\sim 200\\text{ MeV}$ dla $^{235}\\text{U}$). Natomiast z $^{56}\\text{Fe}$ nie da się uzyskać energii ani przez fuzję, ani przez rozszczepienie!",
    "id": 444
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Dlaczego we wnętrzu stabilnego jądra atomowego (np. helu $^4_2\\text{He}$ lub węgla $^{12}_6\\text{C}$) neutrony NIE ulegają samorzutnemu rozpadowi $\\beta^-$ ($n \\to p + e^- + \\bar{\\nu}_e$), mimo że swobodny neutron poza jądrem rozpada się ze średnim czasem połowicznego rozpadu ok. $10$ minut (EFW6 s. 3, 5 i 11)?",
    "options": [
      {
        "text": "W stabilnym jądrze niskie poziomy protonowe są zajęte, więc według zakazu Pauliego nowy proton z rozpadu neutronu musiałby zająć wyższy poziom energetyczny ($Q < 0$).",
        "isCorrect": true
      },
      {
        "text": "W jądrach z nadmiarem protonów (poniżej ścieżki stabilności) poziom Fermiego protonów leży wysoko i zachodzi rozpad $\\beta^+$ ($p \\to n + e^+ + \\nu_e$) wewnątrz jądra.",
        "isCorrect": true
      },
      {
        "text": "Wewnątrz każdego jądra atomowego masa spoczynkowa neutronu spada dokładnie do zera, przez co oddziaływanie słabe przestaje istnieć dla wszystkich izotopów w przyrodzie.",
        "isCorrect": false
      },
      {
        "text": "Swobodny proton w próżni również ulega samorzutnemu rozpadowi $\\beta^+$ na neutron, pozyton i neutrino, ponieważ masa spoczynkowa protonu jest większa od masy neutronu.",
        "isCorrect": false
      }
    ],
    "explanation": "Rewelacyjne połączenie trzech slajdów z wykładu EFW6 (s. 3, 5 i 11)! 1) W próżni $m_n c^2 = 939{,}566\\text{ MeV} > m_p c^2 + m_e c^2 = 938{,}272 + 0{,}511 = 938{,}783\\text{ MeV}$, dlatego swobodny neutron jest niestabilny i rozpada się $\\beta^-$, a swobodny proton jest lżejszy od neutronu i NIGDY nie może ulec rozpadowi $\\beta^+$ w próżni! 2) Wewnątrz jądra nukleony są jednak fermionami obsadzającymi osobne studnie potencjału (protonową i neutronową) zgodnie z zakazem Pauliego. W stabilnym jądrze zamiana neutronu w proton wymagałaby umieszczenia protonu na wyższym poziomie (oraz pokonania dodatkowego odpychania kulombowskiego), co wymagałoby dostarczenia energii ($Q < 0$). Z kolei w jądrze przeładowanym protonami zamiana wysokoenergetycznego protonu w niskoenergetyczny neutron obniża całkowitą energię jądra o więcej niż $1{,}80\\text{ MeV}$, umożliwiając rozpad $\\beta^+$ wewnątrz jądra!",
    "id": 445
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które szczegóły dotyczące jądrowego wychwytu elektronu (EC: $p + e^- \\to n + \\nu_e$) oraz towarzyszącej mu emisji promieniowania są prawdziwe (EFW6 s. 11–12 oraz EFW1 s. 7–8)?",
    "options": [
      {
        "text": "Wychwytowi ulegają głównie elektrony z wewnętrznych powłok $K$ ($n=1$) lub $L$ ($n=2$), gdyż ich funkcje falowe typu $s$ mają największą gęstość $|\\psi(0)|^2$ w jądrze w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Po wychwycie elektronu z powłoki $K$, na powstałą lukę przeskakuje elektron z wyższej powłoki, emitując foton charakterystycznego promieniowania X nowego pierwiastka ($Z-1$).",
        "isCorrect": true
      },
      {
        "text": "W samym akcie wychwytu elektronu z jądra wylatuje jedno monoenergetyczne neutrino $\\nu_e$, a liczba atomowa $Z$ maleje o $1$ bez zmiany $A$ (tak samo jak w rozpadzie $\\beta^+$).",
        "isCorrect": true
      },
      {
        "text": "Podczas wychwytu elektronu z powłoki $K$ jądro atomowe zwiększa swoją liczbę atomową z $Z$ do $Z + 1$ oraz emituje cząstkę alfa wraz z dwoma wysokoenergetycznymi pozytonami w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Wychwyt elektronu (EC, EFW6 s. 12) to trzecia odmiana przemiany $\\beta$ (obok $\\beta^-$ i $\\beta^+$), zachodząca dla jąder z nadmiarem protonów: proton w jądrze wychwytuje elektron z własnej powłoki $K$ lub $L$ ($1s$ lub $2s$, bo $|\\psi_{ns}(0)|^2 \\ne 0$!), zamieniając się w neutron i emitując neutrino: $^A_Z X + e^- \\to {}^A_{Z-1} Y + \\nu_e$. Ponieważ w wewnętrznej powłoce $K$ atomu potomnego $Y$ pozostaje dziura (wakans), zapełnienie jej przez elektron z wyższej powłoki daje dokładnie opisane w EFW1 s. 7–8 charakterystyczne promieniowanie rentgenowskie!",
    "id": 446
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj rozszczepialność dwóch głównych izotopów uranu ($^{235}_{92}\\text{U}$ oraz $^{238}_{92}\\text{U}$) pod wpływem neutronów termicznych i prędkich oraz rolę moderatora i prętów kontrolnych w reaktorze jądrowym (EFW6 s. 15–17):",
    "options": [
      {
        "text": "Neutrony termiczne ($\\sim 0{,}025\\text{ eV}$) mają duży przekrój czynny na rozszczepienie $^{235}\\text{U}$, bo jako powolne cząstki spędzają dłuższy czas w pobliżu jądra.",
        "isCorrect": true
      },
      {
        "text": "Moderator (woda $\\text{H}_2\\text{O}$, ciężka woda, grafit, beryl) SPOWALNIA prędkie neutrony, natomiast pręty kontrolne (kadm $\\text{Cd}$, bor) POCHŁANIAJĄ neutrony, regulując moc.",
        "isCorrect": true
      },
      {
        "text": "Przy utracie moderatora w reaktorze termicznym prędkie neutrony nie byłyby spowalniane i łańcuchowa reakcja rozszczepienia $^{235}\\text{U}$ uległaby zahamowaniu, a nie przyspieszeniu.",
        "isCorrect": true
      },
      {
        "text": "Zadaniem moderatora w reaktorze jądrowym jest całkowite pochłanianie nadmiarowych neutronów w celu wygaszenia reakcji, a pręty kadmowe służą do spowalniania neutronów w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Najczęstsza pułapka na kolokwium przy pytaniu o budowę reaktora jądrowego (EFW6 s. 16–17): studenci bardzo często mylą funkcję MODERATORA z funkcją PRĘTÓW KONTROLNYCH! Moderator (woda, grafit, beryl) NIE pochłania neutronów, tylko je SPOWALNIA (moderuje) w zderzeniach sprężystych od energii $\\sim 2\\text{ MeV}$ do energii termicznej $\\sim 0{,}025\\text{ eV}$, co zwiększa prawdopodobieństwo rozszczepienia $^{235}\\text{U}$ setki razy (bo powolny neutron dłużej przebywa w pobliżu jądra). Dopiero pręty kontrolne (kadm, bor) są absorbentami POCHŁANIAJĄCYMI neutrony!",
    "id": 447
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Dlaczego pierwiastki cięższe od żelaza ($^{56}\\text{Fe}$, np. złoto, ołów, uran) w ogóle istnieją we Wszechświecie, skoro powyżej liczby masowej $A = 56$ synteza termojądrowa w gwiazdach przestaje uwalniać energię i wymagałaby jej dostarczania (EFW6 s. 6 i 18)?",
    "options": [
      {
        "text": "Powstają one przez wychwyt neutronów (w żelaznym jądrze gwiazdy — proces $s$, lub w wybuchu supernowej — proces $r$), po którym zachodzi rozpad $\\beta^-$ podnoszący $Z$ do $Z + 1$.",
        "isCorrect": true
      },
      {
        "text": "Neutron jako cząstka elektrycznie obojętna nie odczuwa bariery odpychania kulombowskiego nawet dla dużych $Z$, więc łatwo wnika do ciężkich jąder bez bariery elektrostatycznej.",
        "isCorrect": true
      },
      {
        "text": "Wszystkie pierwiastki cięższe od żelaza aż do uranu powstają we wnętrzu Słońca bezpośrednio w cyklu protonowo-protonowym w temperaturze wynoszącej około $4\\cdot 10^6\\text{ K}$.",
        "isCorrect": false
      },
      {
        "text": "Pierwiastki cięższe od żelaza powstały w całości w epoce rekombinacji ($370\\text{ tys. lat}$ po Wielkim Wybuchu) przez bezpośrednie łączenie trzech jąder żelaza $^{56}\\text{Fe}$ naraz.",
        "isCorrect": false
      }
    ],
    "explanation": "Dokładnie tak wyjaśnia to slajd EFW6 s. 6 („Jak powstają pierwiastki cięższe niż Fe? $\\to$ wychwyt neutronu w żelaznym jądrze gwiazdy lub w trakcie wybuchu supernowej (proces r lub s) i rozpad $\\beta^-$”). Dla jąder o $Z \\ge 26$ bariera kulombowska dla kolejnych protonów lub jąder helu jest ogromna, a sama fuzja endotermiczna ($B/A$ maleje powyżej $^{56}\\text{Fe}$). Obojętny elektrycznie neutron wnika jednak do jądra bez bariery kulombowskiej ($^A_Z X + n \\to {}^{A+1}_Z X$), a gdy po wychwycie jednego lub wielu neutronów jądro znajdzie się powyżej ścieżki stabilności, ulega samorzutnemu rozpadowi $\\beta^-$ ($n \\to p + e^- + \\bar{\\nu}_e$), tworząc nowy, cięższy pierwiastek o $Z + 1$!",
    "id": 448
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "W metodzie datowania radiowęglowego ($^{14}\\text{C}$, rozpad $\\beta^-$, $t_{1/2} = 5730\\text{ lat}$; EFW6 s. 21) skąd w ogóle bierze się dziś w żywych organizmach promieniotwórczy węgiel $^{14}\\text{C}$, skoro wiek Ziemi wynosi około $4{,}5\\text{ miliarda lat}$ (czyli prawie milion okresów połowicznego rozpadu $^{14}\\text{C}$)?",
    "options": [
      {
        "text": "Izotop $^{14}\\text{C}$ powstaje stale w atmosferze, gdzie neutrony z promieniowania kosmicznego uderzają w jądra azotu w reakcji transmutacji: $n + {}^{14}_7\\text{N} \\to {}^{14}_6\\text{C} + p$.",
        "isCorrect": true
      },
      {
        "text": "Żywy organizm wymienia węgiel z otoczeniem i utrzymuje stały stosunek $^{14}\\text{C}/^{12}\\text{C}$; po śmierci dopływ ustaje i ilość $^{14}\\text{C}$ maleje zgodnie z $N(t) = N_0 e^{-\\lambda t}$.",
        "isCorrect": true
      },
      {
        "text": "Ponieważ czas półrozpadu wynosi $t_{1/2} = 5730\\text{ lat}$, metoda ta daje dobrą dokładność dla próbek o wieku do ok. $10\\,000\\text{ lat}$ i graniczną do maksymalnie $60\\,000\\text{ lat}$.",
        "isCorrect": true
      },
      {
        "text": "Cały obecny na Ziemi promieniotwórczy węgiel $^{14}\\text{C}$ pochodzi z pierwotnej mgławicy słonecznej sprzed $4{,}5\\text{ miliarda lat}$ i nigdy nie jest odnawiany w atmosferze w całej objętości.",
        "isCorrect": false
      }
    ],
    "explanation": "Zgodnie ze slajdem EFW6 s. 21 pierwotny $^{14}\\text{C}$ z czasów powstania Ziemi rozpadł się już dawno temu. Jego stałe stężenie w biosferze utrzymuje się dzięki ciągłej reakcji transmutacji wywoływanej w atmosferze przez wtórne neutrony promieniowania kosmicznego na azocie-14 ($n + {}^{14}_7\\text{N} \\to {}^{14}_6\\text{C} + {}^1_1\\text{H}$). Po śmierci organizmu wymiana węgla ustaje, a $^{14}_6\\text{C}$ wraca przez rozpad $\\beta^-$ z powrotem w azot $^{14}_7\\text{N}$ z czasem połowicznego rozpadu $t_{1/2} = 5730\\text{ lat}$.",
    "id": 449
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj aktywność $R(t) = \\lambda N(t)$ dwóch próbek promieniotwórczych zawierających w chwili $t = 0$ dokładnie taką samą liczbę jąder $N_0$: próbki A o czasie połowicznego rozpadu $t_{1/2,A} = 1\\text{ godzina}$ oraz próbki B o czasie połowicznego rozpadu $t_{1/2,B} = 1000\\text{ lat}$ (EFW6 s. 7–8):",
    "options": [
      {
        "text": "W chwili początkowej ($t = 0$) krótkożyciowa próbka A ma miliony razy WIĘKSZĄ aktywność początkową $R_0 = (\\ln 2 / t_{1/2}) N_0$ niż długożyciowa próbka B o tym samym $N_0$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Po jednej dobie ($t = 24\\,t_{1/2,A}$) próbka A ulegnie niemal całkowitemu rozpadowi ($2^{-24} N_0$), więc jej aktywność spadnie poniżej niemal stałej aktywności próbki B w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Z tabeli wykładowej (EFW6 s. 8) $1\\text{ kg}$ krócej żyjącego plutonu $^{239}\\text{Pu}$ ($2\\cdot 10^{12}\\text{ Bq}$) ma o $5$ rzędów większą aktywność niż $1\\text{ kg}$ uranu $^{238}\\text{U}$.",
        "isCorrect": true
      },
      {
        "text": "Im dłuższy jest czas połowicznego rozpadu $t_{1/2}$ danego izotopu, tym większa jest stała rozpadu $\\lambda$ oraz tym większa początkowa aktywność $R_0$ jednego kilograma próbki w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Częsta pułapka intuicyjna: studenci myślą, że „długi czas półrozpadu = silnie promieniotwórczy”. Tymczasem aktywność to szybkość rozpadów $R = |dN/dt| = \\lambda N = \\frac{\\ln 2}{t_{1/2}} N$. Przy tej samej liczbie jąder $N$ (lub tej samej masie $1\\text{ kg}$) izotop o KRÓTSZYM $t_{1/2}$ ma proporcjonalnie WIĘKSZĄ stałą rozpadu $\\lambda$ i świeci znacznie intensywniej (ma dużo większą aktywność w bekerelach, jak $^{239}\\text{Pu}$: $2\\cdot 10^{12}\\text{ Bq/kg}$ wobec $^{238}\\text{U}$: $10^7\\text{ Bq/kg}$ na slajdzie EFW6 s. 8), ale też znacznie szybciej się wyczerpuje!",
    "id": 450
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj widmo energetyczne cząstek emitowanych w dwuciałowym rozpadzie $\\alpha$ ($X \\to Y + \\alpha$) z widmem energetycznym elektronów (lub pozytonów) emitowanych w rozpadzie $\\beta$ ($X \\to Y + e^- + \\bar{\\nu}_e$; EFW6 s. 10–12). Dlaczego te dwa widma mają zupełnie inny charakter?",
    "options": [
      {
        "text": "W rozpadzie $\\alpha$ powstają tylko dwa ciała ($Y$ oraz $\\alpha$), więc zasady zachowania energii i pędu jednoznacznie wyznaczają dyskretną energię cząstki $\\alpha$ ($E_\\alpha \\approx Q \\frac{A-4}{A}$).",
        "isCorrect": true
      },
      {
        "text": "W rozpadzie $\\beta$ energia $Q$ dzieli się w sposób ciągły między trzy cząstki końcowe (jądro $Y$, elektron i antyneutrino), dlatego widmo energii elektronów jest CIĄGŁE od $0$ do $Q$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Ciągły rozkład energii elektronów z rozpadu $\\beta$ oraz pozorne łamanie zasady zachowania spinu były głównym powodem zapostulowania przez W. Pauliego istnienia trzeciej cząstki — neutrina w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W rozpadzie promieniotwórczym $\\beta^-$ wszystkie emitowane elektrony mają zawsze jedną, ściśle określoną energię kinetyczną równą dokładnie połowie energii spoczynkowej swobodnego neutronu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Kiedy spoczywające jądro rozpada się na DWA ciała (jak w rozpadzie $\\alpha$ lub przy wychwycie elektronu EC: $Y + \\nu_e$), zasada zachowania pędu ($p_1 = p_2$) i energii ($E_{k1} + E_{k2} = Q$) sztywno ustala jedną energię kinetyczną dla każdego produktu (widmo liniowe/dyskretne). Natomiast w rozpadzie $\\beta^-$ i $\\beta^+$ w stanie końcowym są TRZY ciała (jądro, elektron/pozyton i antyneutrino/neutrino), które mogą dzielić pęd i energię $Q$ na nieskończenie wiele sposobów, dając ciągłe widmo energii elektronów aż do $E_{\\max} = Q$.",
    "id": 451
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj zasadę zachowania momentu pędu (spinu) w rozpadzie swobodnego neutronu $n \\to p + e^- + \\bar{\\nu}_e$ (EFW6 s. 3 i 12). Dlaczego bez udziału antyneutrina $\\bar{\\nu}_e$ rozpad $n \\to p + e^-$ byłby kategorycznie NIEMOŻLIWY w mechanice kwantowej?",
    "options": [
      {
        "text": "Neutron ma spin połówkowy ($1/2$), a para złożona tylko z protonu ($1/2$) i elektronu ($1/2$) przy dowolnym całkowitym $l$ ma zawsze CAŁKOWITY wypadkowy moment pędu ($0, 1, 2, \\dots$).",
        "isCorrect": true
      },
      {
        "text": "Dopiero obecność trzeciego fermionu o spinie połówkowym — antyneutrina ($s = 1/2$) — pozwala złożyć trzy spiny połówkowe w wypadkowy spin połówkowy ($1/2$) równy spinowi neutronu.",
        "isCorrect": true
      },
      {
        "text": "Bez udziału antyneutrina w rozpadzie $n \\to p + e^-$ zostałaby złamana zasada zachowania ładunku elektrycznego, ponieważ każde antyneutrino niesie ze sobą dodatni ładunek $+e$.",
        "isCorrect": false
      },
      {
        "text": "Swobodny neutron posiada spin całkowity równy dokładnie $1\\hbar$, który podczas rozpadu beta dzieli się zawsze po połowie na spin powstałego protonu ($1/2$) oraz spin elektronu ($1/2$).",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW6 s. 12 wprost zaznaczono przy właściwościach neutrin: „Konieczne, aby spełniona była zasada zachowania momentu pędu w rozpadzie beta”! Neutron, proton i elektron mają wszystkie spin połówkowy ($s = 1/2$). Z reguł dodawania momentów pędu złożenie dwóch spinów $1/2$ daje spin całkowity ($1/2 - 1/2 = 0$ lub $1/2 + 1/2 = 1$), a dodanie dowolnego całkowitego orbitalnego momentu pędu $l = 0, 1, 2, \\dots$ nadal daje liczbę całkowitą, która nigdy nie może równać się początkowemu spinowi neutronu $1/2$! Trzeci fermion (neutrino o $s = 1/2$) jest więc bezwzględnie konieczny do zachowania momentu pędu.",
    "id": 452
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie porównują właściwości fizyczne i mechanizm powstawania promieniowania rentgenowskiego (X) oraz promieniowania gamma ($\\gamma$; EFW1 s. 7–8 oraz EFW6 s. 9 i 13)?",
    "options": [
      {
        "text": "Zarówno promieniowanie X, jak i promieniowanie $\\gamma$ to fale elektromagnetyczne (strumienie fotonów o zerowej masie i zerowym ładunku), nieodchylane przez pola $E$ oraz $B$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Fundamentalna różnica dotyczy ich POCHODZENIA: promieniowanie X powstaje w procesach elektronowych (hamowanie lub powłoki atomowe), a promieniowanie $\\gamma$ jest emitowane z JĄDRA.",
        "isCorrect": true
      },
      {
        "text": "Typowe fotony $\\gamma$ mają energie powyżej $\\sim 100\\text{ keV}$ ($\\lambda < 10^{-11}\\text{ m}$), czyli zwykle wyższe od fotonów X ($0{,}1$–$10\\text{ nm}$), choć ich zakresy się nakładają.",
        "isCorrect": true
      },
      {
        "text": "Promieniowanie rentgenowskie (X) składa się z ujemnie naładowanych elektronów wybitych z powłoki $K$, natomiast promieniowanie gamma składa się z obojętnych elektrycznie neutronów w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Częsta pułapka: studenci zapominają, że zarówno promieniowanie X, jak i $\\gamma$ to dokładnie ten sam rodzaj cząstek — fotony (fale EM)! Rozróżnia się je po miejscu narodzin: fotony emitowane przy przeskokach elektronów w powłokach atomowych lub przy hamowaniu elektronów na anodzie to promieniowanie X (EFW1 s. 7), natomiast fotony emitowane przy przejściach nukleonów między kwantowymi stanami wzbudzonymi wewnątrz jądra atomowego to promieniowanie $\\gamma$ (EFW6 s. 9 i 13).",
    "id": 453
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj dokładnie prawo Bragga $2d\\sin\\theta = n\\lambda$ stosowane w krystalografii rentgenowskiej (EFW5 s. 11). Które warunki geometryczne i falowe muszą być spełnione, aby można było w ogóle zaobserwować jakiekolwiek maksimum dyfrakcyjne ($n \\ge 1$)?",
    "options": [
      {
        "text": "Ponieważ $\\sin\\theta \\le 1$, istnienie pierwszego maksimum ($n = 1$) wymaga $\\lambda \\le 2d$, dlatego w krystalografii stosuje się promienie X lub elektrony, a nie światło widzialne w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "We wzorze Bragga kąt $\\theta$ oznacza kąt połysku między wiązką a PŁASZCZYZNĄ sieciową (nie do normalnej!), a różnica dróg optycznych fal odbitych od sąsiednich płaszczyzn wynosi $2d\\sin\\theta$.",
        "isCorrect": true
      },
      {
        "text": "Gdy przy stałej odległości międzypłaszczyznowej $d$ zmniejszymy długość fali $\\lambda$ promieniowania X, kąt $\\theta$ pierwszego maksimum również ZMALEJE, a rząd dyfrakcji $n_{\\max}$ wzrośnie.",
        "isCorrect": true
      },
      {
        "text": "Do wyznaczania odległości między atomami w kryształach ($d \\sim 0{,}2\\text{ nm}$) metodą dyfrakcji Bragga najlepiej nadaje się światło czerwonego lasera He-Ne o długości fali $\\lambda = 632{,}8\\text{ nm}$.",
        "isCorrect": false
      }
    ],
    "explanation": "W prawie Bragga $2d\\sin\\theta = n\\lambda$ (EFW5 s. 11) kryją się dwie ważne pułapki: 1) kąt $\\theta$ jest mierzony między promieniem a samą płaszczyzną atomową (kąt między promieniem padającym a ugiętym wynosi $2\\theta$); 2) ponieważ $\\sin\\theta \\le 1$, dla $n=1$ musi być $\\lambda = 2d\\sin\\theta \\le 2d$. Odległości międzyatomowe w kryształach wynoszą $d \\sim 0{,}1$–$0{,}3\\text{ nm}$, więc dla światła widzialnego ($\\lambda \\sim 500\\text{ nm} \\gg 2d$) mielibyśmy $\\sin\\theta > 1000$ — dyfrakcja Bragga na sieci krystalicznej dla światła widzialnego w ogóle NIE ZACHODZI! Konieczne są promienie X lub elektrony o $E_k \\sim 50$–$100\\text{ eV}$.",
    "id": 454
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj fizyczne właściwości i strukturę krystaliczną LUDU ($\\text{H}_2\\text{O}$ w fazie stałej) oraz SUCHYCH KRYSZTAŁÓW GAZÓW SZLACHETNYCH (np. zestalonego argonu) z kryształami jonowymi i kowalencyjnymi (EFW5 s. 6 i 8):",
    "options": [
      {
        "text": "Zarówno lód, jak i zestalone gazy szlachetne oraz stałe $\\text{O}_2, \\text{N}_2, \\text{CO}_2$ zaliczamy na wykładzie do kryształów CZĄSTECZKOWYCH (molekularnych) o stosunkowo niskiej temperaturze topnienia.",
        "isCorrect": true
      },
      {
        "text": "Wewnątrz cząsteczki $\\text{H}_2\\text{O}$ działa silne wiązanie kowalencyjne, natomiast w sieć lodu cząsteczki $\\text{H}_2\\text{O}$ łączą słabsze międzycząsteczkowe wiązania wodorowe (każda z $4$ sąsiadami).",
        "isCorrect": true
      },
      {
        "text": "Podczas topnienia lodu w $0^\\circ\\text{C}$ lub wrzenia wody w $100^\\circ\\text{C}$ zrywane są jedynie międzycząsteczkowe wiązania wodorowe, a nie wiązania kowalencyjne $\\text{O–H}$ wewnątrz cząsteczek.",
        "isCorrect": true
      },
      {
        "text": "Krystaliczny lód jest kryształem jonowym oraz metalicznym zbudowanym ze swobodnych jonów $\\text{H}^+$ oraz $\\text{O}^{2-}$ tworzących gaz elektronowy o doskonałym przewodnictwie elektrycznym w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Częste pytanie podchwytliwe łączące slajdy EFW5 s. 6 i s. 8: dlaczego lód ma niski punkt topnienia ($0^\\circ\\text{C}$) jako kryształ molekularny, ale jednocześnie woda ma anomalnie wysoką temperaturę wrzenia ($100^\\circ\\text{C}$) jak na tak lekką cząsteczkę (w porównaniu np. z $\\text{CH}_4, \\text{N}_2, \\text{O}_2$)? Bo o strukturze lodu i cieczy decydują wiązania WODOROWE (każda dipolowa cząsteczka $\\text{H}_2\\text{O}$ wiąże się z $4$ sąsiadami): są one znacznie słabsze od wiązań jonowych ($\\text{NaCl}$) czy kowalencyjnych sieciowych (diament), ale znacznie silniejsze od czystych sił van der Waalsa między niepolarnymi cząsteczkami $\\text{O}_2$ czy $\\text{N}_2$!",
    "id": 455
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Dlaczego we wzorze na kwant strumienia magnetycznego $\\Phi_0 = \\frac{h}{2e} \\approx 2{,}07\\cdot 10^{-15}\\text{ Wb}$ wnikającego w postaci pojedynczego wiru (worteksu Abrikosowa) do nadprzewodnika II rodzaju w stanie mieszanym ($H_{c1} < H < H_{c2}$; EFW5 s. 23) w mianowniku stoi ładunek $2e$, a nie pojedynczy ładunek elementarny $e$?",
    "options": [
      {
        "text": "Ponieważ nośnikami prądu nadprzewodzącego są PARY COOPERA złożone z dwóch elektronów o przeciwnych pędach i spinach, posiadające wypadkowy ładunek elektryczny równy dokładnie $-2e$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Pomiar wartości kwantu strumienia magnetycznego $\\Phi_0 = h/(2e)$ stanowił bezpośredni eksperymentalny dowód na to, że elektrony przewodnictwa w nadprzewodniku łączą się w pary o ładunku $2e$.",
        "isCorrect": true
      },
      {
        "text": "W stanie mieszanym nadprzewodnika II rodzaju ($H_{c1} < H < H_{c2}$) pole magnetyczne przenika przez rdzenie worteksów, a otaczający je nadprzewodnik wciąż ma opór równy dokładnie zeru.",
        "isCorrect": true
      },
      {
        "text": "Czynnik $2e$ w mianowniku wzoru $\\Phi_0 = h/(2e)$ wynika z faktu, że w stanie nadprzewodzącym każdy pojedynczy proton znajdujący się w jądrze atomowym podwaja swój ładunek elektryczny w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW5 s. 23 podano wzór na skwantowany strumień pola magnetycznego pojedynczego worteksu w nadprzewodniku II rodzaju: $\\Phi_0 = \\frac{h}{2e}$. Obecność dokładnie podwójnego ładunku elementarnego $2e$ w mianowniku jest bezpośrednią manifestacją teorii BCS: nośnikami nadprądu nie są pojedyncze elektrony (fermiony o ładunku $-e$), lecz związane za pośrednictwem fononów pary Coopera (bozony o ładunku $-2e$ i spinie $0$).",
    "id": 456
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie wyjaśniają rolę zjawiska tunelowania kwantowego zarówno w fuzji termojądrowej we wnętrzu Słońca ($T \\approx 1{,}5\\cdot 10^7\\text{ K}$), jak i w ograniczaniu miniaturyzacji współczesnych procesorów komputerowych VLSI (EFW2 s. 20, EFW6 s. 18)?",
    "options": [
      {
        "text": "Średnia energia termiczna protonów w jądrze Słońca ($k_B T \\approx 1{,}3\\text{ keV}$) jest około tysiąc razy MNIEJSZA od bariery kulombowskiej ($\\sim 1\\text{ MeV}$), więc fuzja zachodzi dzięki tunelowaniu.",
        "isCorrect": true
      },
      {
        "text": "W nowoczesnych układach VLSI warstwa izolatora bramki ($\\text{SiO}_2$) ma grubość kilku nanometrów, przez co elektrony tunelują przez nią, powodując pasożytniczy prąd upływu i grzanie układu w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Gdyby wyłączyć zjawisko tunelowania kwantowego, zarówno rozpad $\\alpha$ ciężkich jąder, fuzja w gwiazdach, jak i działanie złączy Josephsona oraz mikroskopu STM przestałyby zachodzić w przyrodzie w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "We wnętrzu Słońca temperatura $15\\cdot 10^6\\text{ K}$ zapewnia każdemu protonowi klasyczną energię kinetyczną rzędu $50\\text{ MeV}$, co pozwala im przeskakiwać ponad barierą bez udziału tunelowania w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "To piękny przykład łączący działy EFW1, EFW2, EFW5 i EFW6! W temperaturze $T = 15\\cdot 10^6\\text{ K}$ średnia energia kinetyczna protonów wynosi $\\frac{3}{2}k_B T \\approx 2\\text{ keV}$, podczas gdy bariera odpychania kulombowskiego dwóch stykających się protonów wynosi ok. $1\\text{ MeV}$ ($500$ razy więcej!). Klasycznie fuzja w Słońcu byłaby absolutnie niemożliwa — zachodzi wyłącznie dzięki tunelowaniu kwantowemu przez barierę kulombowską (EFW2 s. 20). Z kolei w mikroelektronice (VLSI) to samo tunelowanie przez cienki tlenek bramki jest zjawiskiem niepożądanym, powodującym upływ prądu.",
    "id": 457
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj dokładnie różnicę między czterema zjawiskami dowodzącymi dualizmu korpuskularno-falowego w pytaniach z kolokwiów 2023/2024 (gr. A vs gr. B): które zjawisko należy omówić, gdy pytanie prosi o przypadek, w którym „CZĄSTKA MATERIALNA zachowuje się jak fala”, a które, gdy „FALA ELEKTROMAGNETYCZNA zachowuje się jak cząstka”?",
    "options": [
      {
        "text": "Dowodem na to, że cząstka materialna zachowuje się jak fala, jest DYFRAKCJA lub INTERFERENCJA elektronów (np. doświadczenie Davissona-Germera na niklu lub podwójna szczelina dla elektronów).",
        "isCorrect": true
      },
      {
        "text": "Dowodem na to, że fala elektromagnetyczna zachowuje się jak strumień cząstek (fotonów o energii $h\\nu$ i pędzie $h/\\lambda$), jest ZJAWISKO FOTOELEKTRYCZNE lub ROZPRASZANIE COMPTONA (oraz kreacja par).",
        "isCorrect": true
      },
      {
        "text": "Opisywanie zjawiska fotoelektrycznego lub efektu Comptona jako przykładu, w którym „cząstka materialna zachowuje się jak fala”, jest błędem powodującym utratę punktów na kolokwium (gr. A vs B).",
        "isCorrect": true
      },
      {
        "text": "Efekt Comptona dowodzi wyłącznie falowej natury elektronu, ponieważ w klasycznym obrazie falowym fala świetlna po odbiciu od spoczywającego elektronu zawsze zmienia swoją częstotliwość w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bardzo częsty powód utraty punktów na kolokwium (por. zdjęcia kolokwiów 2023 i 2024 gr. A i gr. B w folderze `KOLOSY EFW`)! Pytanie nr 2 zaczyna się w obu grupach tak samo („Proszę wymienić cztery zjawiska dowodzące dualizmu korpuskularno-falowego i omówić jedno z nich…”), ale końcówka różni się między grupami: w gr. A jest „w którym CZĄSTKA MATERIALNA zachowuje się jak fala” (tu MUSISZ opisać dyfrakcję elektronów Davissona-Germera na niklu lub interferencję elektronów na dwóch szczelinach!), natomiast w gr. B jest „w którym FALA ELEKTROMAGNETYCZNA zachowuje się jak cząstka” (tu MUSISZ opisać zjawisko fotoelektryczne lub efekt Comptona!).",
    "id": 458
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Na kolokwium (`kolos2.pdf` pyt. 3) student wymienił wśród czterech zjawisk dualizmu korpuskularno-falowego: zjawisko fotoelektryczne, efekt Comptona, promieniowanie ciała doskonale czarnego, dyfrakcję i interferencję. Które z poniższych uporządkowań wszystkich zjawisk z wykładu EFW1 (s. 15, 23–31) na „cechę cząstki dla fali EM” oraz „cechę fali dla cząstki materialnej” jest w pełni poprawne?",
    "options": [
      {
        "text": "Fala EM zachowuje się jak cząstka (foton): 1) zjawisko fotoelektryczne, 2) rozpraszanie Comptona, 3) kreacja i anihilacja par $e^-e^+$, 4) kwantowanie promieniowania ciała doskonale czarnego (Planck).",
        "isCorrect": true
      },
      {
        "text": "Cząstka materialna (np. elektron) zachowuje się jak fala materii de Broglie'a ($\\lambda = h/p$): 1) dyfrakcja elektronów na sieci krystalicznej niklu (Davisson-Germer), 2) interferencja na dwóch szczelinach.",
        "isCorrect": true
      },
      {
        "text": "W doświadczeniu z podwójną szczeliną każdy pojedynczy elektron uderza w ekran punktowo jak cząstka, ale statystyczny rozkład wielu elektronów tworzy prążki interferencyjne fali prawdopodobieństwa.",
        "isCorrect": true
      },
      {
        "text": "Kreacja pary elektron–pozyton przez wysokoenergetyczny foton gamma w polu jądra atomowego dowodzi, że foton jest klasyczną falą ciągłą pozbawioną pędu relatywistycznego oraz punktowej lokalizacji w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW1 s. 28 wprost napisano o kreacji par: „Wyjaśnienie zjawiska możliwe tylko przy założeniu, że foton jest cząstką, obdarzoną energią i pędem”. Zatem w dziale I.6 wykładu mamy komplet dowodów obu stron dualizmu: korpuskularną naturę promieniowania EM wykazują promieniowanie CDC, efekt fotoelektryczny, efekt Comptona oraz kreacja/anihilacja par, natomiast falową naturę materii wykazują dyfrakcja elektronów na krysztale niklu (Davisson-Germer) oraz interferencja elektronów na podwójnej szczelinie.",
    "id": 459
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj dokładnie postać ZALEŻNEGO od czasu oraz NIEZALEŻNEGO od czasu równania Schrödingera w 1D i w 3D (pytanie nr 1 na każdym kolokwium z lat 2022–2024; EFW2 s. 2–4). Które szczegóły zapisu są kluczowe, by nie stracić punktów?",
    "options": [
      {
        "text": "W równaniu ZALEŻNYM od czasu: $i\\hbar\\frac{\\partial\\Psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\nabla^2\\Psi + V\\Psi$ po lewej stronie stoi $i\\hbar$ i pierwsza pochodna po czasie $\\frac{\\partial\\Psi}{\\partial t}$ (bez stałej $E$!).",
        "isCorrect": true
      },
      {
        "text": "W równaniu NIEZALEŻNYM od czasu: $-\\frac{\\hbar^2}{2m}\\nabla^2\\psi + V\\psi = E\\psi$ są tylko pochodne przestrzenne, NIE ma jednostki urojonej $i$ ani czasu $t$, a po prawej stronie stoi energia całkowita $E\\psi$ w tym doświadczeniu.",
        "isCorrect": true
      },
      {
        "text": "W obu równaniach przed energią kinetyczną stoi MINUS ($-\\frac{\\hbar^2}{2m}\\nabla^2$), a przed potencjalną PLUS ($+V\\Psi$), przy czym $V$ to energia potencjalna cząstki (w $\\text{J}$ lub $\\text{eV}$, a nie napięcie!) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W równaniu niezależnym od czasu po lewej stronie występuje druga pochodna po czasie $-\\hbar^2\\frac{\\partial^2\\psi}{\\partial t^2}$, a w równaniu zależnym od czasu po prawej stronie stoi pierwsza pochodna $\\frac{\\partial\\Psi}{\\partial x}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Pytanie nr 1 na wszystkich kolokwiach (gr. A: zależne od czasu, gr. B: niezależne od czasu + opis symboli) jest najczęściej oceniane zero-jedynkowo za poprawność wzoru! Najczęstsze błędy studentów to: 1) pomylenie wersji zależnej z niezależną od czasu (wpisanie $E\\Psi$ zamiast $i\\hbar\\partial\\Psi/\\partial t$ lub na odwrót), 2) zapomnienie znaku minus przed $\\frac{\\hbar^2}{2m}$, 3) zapomnienie kwadratu przy $\\hbar^2$ lub drugiej pochodnej przy $\\partial^2\\Psi/\\partial x^2$, 4) zapomnienie pomnożenia potencjału $V$ przez funkcję falową $\\Psi$ ($+V$ zamiast $+V\\Psi$), 5) opisanie $V$ jako „prędkości” lub „napięcia” zamiast **energii potencjalnej** cząstki!",
    "id": 460
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie opisują związek między liniową częstością $\\nu$, częstością kołową $\\omega = 2\\pi\\nu$, stałą Plancka $h$ oraz zredukowaną stałą Plancka $\\hbar = h/(2\\pi)$ we wzorach mechaniki kwantowej (EFW2 s. 3 i 12)?",
    "options": [
      {
        "text": "Energia kwantu wyraża się równoważnie jako $E = h\\nu = \\hbar\\omega$, ponieważ czynnik $2\\pi$ w $\\omega = 2\\pi\\nu$ skraca się z czynnikiem $2\\pi$ w mianowniku $\\hbar = h/(2\\pi)$ w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Wartość pędu cząstki lub fotonu wyraża się przez długość fali $\\lambda$ oraz liczbę falową $k = 2\\pi/\\lambda$ równoważnie jako $p = h/\\lambda = \\hbar k$ (w 3D: $\\vec{p} = \\hbar\\vec{k}$).",
        "isCorrect": true
      },
      {
        "text": "W części czasowej stanu stacjonarnego $f(t) = e^{-i\\omega t} = e^{-iEt/\\hbar}$ w wykładniku przy iloczynie $E t$ w mianowniku stoi zawsze zredukowana stała $\\hbar$, a nie zwykłe $h$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Zredukowana stała Plancka wyraża się wzorem $\\hbar = 2\\pi h$, dlatego energia pojedynczego fotonu wynosi zawsze $E = \\hbar\\nu = h\\omega / (4\\pi^2)$, a jego pęd wynosi $p = 2\\pi h / k$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW2 s. 3 pokazano przejście: $E = h\\nu = \\frac{h}{2\\pi}\\cdot 2\\pi\\nu = \\hbar\\omega$, skąd $\\omega = E/\\hbar$ i część czasowa ma postać $f(t) = e^{-i\\omega t} = e^{-iEt/\\hbar}$. Podobnie dla przestrzeni: $k = \\frac{2\\pi}{\\lambda}$, więc $p = \\frac{h}{\\lambda} = \\frac{h}{2\\pi}\\cdot\\frac{2\\pi}{\\lambda} = \\hbar k$. Mylenie $h$ z $\\hbar$ daje błąd o czynnik $2\\pi \\approx 6{,}28$ (lub $4\\pi^2 \\approx 39{,}5$ we wzorze na energię w studni potencjału: $E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2mL^2} = \\frac{n^2 h^2}{8mL^2}$!).",
    "id": 461
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj dwie równoważne postacie wzoru na poziomy energetyczne $E_n$ w jednowymiarowej nieskończonej studni potencjału o szerokości $L$ — zapisaną za pomocą $\\hbar$ oraz zapisaną za pomocą zwykłej stałej Plancka $h$ (EFW2 s. 13):",
    "options": [
      {
        "text": "Ze zredukowaną stałą Plancka $\\hbar$ wzór na poziomy w studni ma postać $E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2 m L^2}$ (w liczniku jest $\\pi^2 \\hbar^2$, a w mianowniku stoi $2 m L^2$).",
        "isCorrect": true
      },
      {
        "text": "Ze zwykłą stałą Plancka $h = 2\\pi\\hbar$ (gdzie $\\pi^2 \\hbar^2 = h^2 / 4$) wzór ma postać $E_n = \\frac{n^2 h^2}{8 m L^2}$ (bez $\\pi^2$ w liczniku i z ósemką $8 m L^2$ w mianowniku!).",
        "isCorrect": true
      },
      {
        "text": "We wzorze zapisanym ze zwykłą stałą Plancka $h$ w liczniku nadal pozostaje czynnik $\\pi^2$ przy dwójce w mianowniku: $E_n = \\frac{n^2 \\pi^2 h^2}{2 m L^2} = \\frac{2 n^2 \\pi^4 \\hbar^2}{m L^2}$.",
        "isCorrect": false
      },
      {
        "text": "Poziomy energetyczne w jednowymiarowej nieskończonej studni potencjału są zawsze ujemne i odwrotnie proporcjonalne do kwadratu liczby kwantowej: $E_n = -\\frac{h^2}{8 m L^2 n^2}$.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW2 s. 13 pokazano wyprowadzenie z obu stron: $E = \\frac{p^2}{2m} = \\frac{\\hbar^2 k^2}{2m}$. Ponieważ w studni $k_n = \\frac{n\\pi}{L}$ (co odpowiada $\\lambda_n = \\frac{2L}{n}$), podstawienie do $\\frac{\\hbar^2 k_n^2}{2m}$ daje $E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2mL^2}$, natomiast podstawienie $p_n = \\frac{h}{\\lambda_n} = \\frac{nh}{2L}$ do $\\frac{p_n^2}{2m}$ daje $E_n = \\frac{n^2 h^2}{8mL^2}$. Na kolokwium pomieszanie tych dwóch zapisów (np. napisanie $\\frac{n^2 h^2}{2mL^2}$ albo $\\frac{n^2\\pi^2\\hbar^2}{8mL^2}$) to klasyczny błąd!",
    "id": 462
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Rozważ elektron uwięziony w trójwymiarowej kubicznej (sześciennej) nieskończonej studni potencjału o boku $L$ (model kropki kwantowej 3D), gdzie energia wyraża się wzorem $E_{n_x,n_y,n_z} = \\frac{\\pi^2\\hbar^2}{2mL^2}(n_x^2 + n_y^2 + n_z^2)$ dla $n_x, n_y, n_z \\in \\{1, 2, 3, \\dots\\}$. Które wnioski o stanie podstawowym i pierwszym stanie wzbudzonym są prawdziwe?",
    "options": [
      {
        "text": "Stan podstawowy w sześcianie 3D odpowiada $(n_x, n_y, n_z) = (1, 1, 1)$ i ma energię $E_{1,1,1} = 3 E_1$, czyli TRZYKROTNIE wyższą niż w studni jednowymiarowej o tej samej szerokości $L$.",
        "isCorrect": true
      },
      {
        "text": "Pierwszy stan wzbudzony o energii $E = (1^2 + 1^2 + 2^2)E_1 = 6 E_1$ jest w 3D TRZYKROTNIE zdegenerowany przestrzennie, bo dają go trzy stany: $(2,1,1)$, $(1,2,1)$ oraz $(1,1,2)$ w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "W jednowymiarowej (1D) nieskończonej studni potencjału poziomy $E_n = n^2 E_1$ NIE wykazują degeneracji przestrzennej (każdemu $n$ odpowiada tylko jedna funkcja przestrzenna $\\psi_n(x)$).",
        "isCorrect": true
      },
      {
        "text": "W trójwymiarowej kubicznej studni potencjału energia stanu podstawowego wynosi dokładnie zero, ponieważ dla trzech wymiarów można przyjąć liczby kwantowe $n_x = 1, n_y = -1$ i $n_z = 0$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Warto rozumieć, skąd bierze się pojęcie degeneracji (EFW3 s. 5) już na poziomie studni potencjału i kropki kwantowej (EFW2 s. 13–16): w 1D energia zależy tylko od jednej liczby kwantowej $n \\ge 1$, więc różnym funkcjom $\\psi_n(x)$ odpowiadają różne energie $n^2 E_1$. W symetrycznym układzie 3D (jak sześcian lub sferycznie symetryczny atom wodoru) energia zależy od trzech liczb kwantowych, przez co różne kombinacje liczb kwantowych mogą dawać dokładnie tę samą wartość energii — to właśnie degeneracja poziomu energetycznego!",
    "id": 463
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie odpowiadają na podchwytliwe pytania o liczby kwantowe i degenerację w atomie wodoru (EFW3 s. 4–5, 14–15)?",
    "options": [
      {
        "text": "Dla ustalonego $n$ istnieje dokładnie $n$ podpowłok ($l = 0, \\dots, n-1$), $n^2$ orbitali przestrzennych $(n, l, m_l)$ oraz $2n^2$ stanów kwantowych z uwzględnieniem spinu $m_s = \\pm 1/2$.",
        "isCorrect": true
      },
      {
        "text": "Dla ustalonej podpowłoki $(n, l)$ istnieje dokładnie $2l + 1$ różnych orbitali przestrzennych ($m_l = -l, \\dots, +l$) oraz maksymalnie $2(2l + 1)$ elektronów zgodnie z zakazem Pauliego.",
        "isCorrect": true
      },
      {
        "text": "Stany o oznaczeniach $1p$, $2d$, $3f$ lub $4g$ NIE ISTNIEJĄ w żadnym atomie, ponieważ łamią warunek $l \\le n - 1$ (np. dla $2d$ mamy $n = 2$ oraz $l = 2$, co jest niedozwolone!) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Na drugiej powłoce elektronowej ($n = 2$, powłoka $L$) znajdują się trzy podpowłoki: $2s, 2p$ oraz $2d$, które mogą pomieścić w atomie wieloelektronowym łącznie aż $18$ elektronów w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bardzo częsta pułapka w pytaniach wielokrotnego wyboru: podanie w opcjach pozornie normalnie wyglądającego symbolu takiego jak $2d$, $1p$ czy $3f$! Pamiętaj: litery $s, p, d, f, g$ oznaczają $l = 0, 1, 2, 3, 4$, a ponieważ maksymalna wartość $l$ to $n - 1$, musi zachodzić $n \\ge l + 1$. Dlatego: podpowłoka $s$ ($l=0$) istnieje od $n=1$ ($1s$), podpowłoka $p$ ($l=1$) dopiero od $n=2$ ($2p$ — nie ma $1p$!), podpowłoka $d$ ($l=2$) dopiero od $n=3$ ($3d$ — nie ma $2d$!), podpowłoka $f$ ($l=3$) dopiero od $n=4$ ($4f$ — nie ma $3f$!), a $g$ ($l=4$) od $n=5$ ($5g$).",
    "id": 464
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Sprawdź, ile elektronów w atomie żelaza o konfiguracji stanu podstawowego $_{26}\\text{Fe}: 1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6$ (przykład z wykładu EFW3 s. 15) znajduje się na poszczególnych powłokach ($K, L, M, N$) oraz ile elektronów ma orbitalną liczbę kwantową $l = 0$:",
    "options": [
      {
        "text": "Na powłoce $K$ ($n=1$) są $2$ elektrony, na $L$ ($n=2$) jest $8$, na $M$ ($n=3$: $3s^2 3p^6 3d^6$) jest $14$ elektronów, a na $N$ ($n=4$: $4s^2$) są $2$ elektrony ($2+8+14+2 = 26$) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Łączna liczba elektronów o orbitalnej liczbie kwantowej $l = 0$ (czyli znajdujących się na czterech kolejnych podpowłokach $1s^2, 2s^2, 3s^2$ oraz $4s^2$) wynosi dokładnie $8$ elektronów.",
        "isCorrect": true
      },
      {
        "text": "Na podpowłoce $3d^6$ (mieszczącej maksymalnie $10$ elektronów na $5$ orbitalach $m_l = -2,-1,0,1,2$) znajdują się $4$ niesparowane elektrony oraz jedna para elektronów o przeciwnych spinach.",
        "isCorrect": true
      },
      {
        "text": "W stanie podstawowym atomu żelaza $_{26}\\text{Fe}$ trzecia powłoka $M$ ($n = 3$) jest już całkowicie zapełniona i zawiera maksymalną dozwoloną liczbę $2n^2 = 18$ elektronów walencyjnych w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Przykład $_{26}\\text{Fe}: 1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6$ bezpośrednio ze slajdu EFW3 s. 15 pokazuje ważną pułapkę: chociaż czwarta powłoka ($4s^2$) zaczęła się już zapełniać, to trzecia powłoka ($n = 3$) NIE jest jeszcze pełna! Ma zapełnione podpowłoki $3s^2$ i $3p^6$, ale na $3d^6$ ma tylko $6$ z $10$ możliwych elektronów (łącznie na $n=3$ jest $2+6+6=14$ elektronów zamiast maksymalnych $18$). Te $4$ niesparowane elektrony na $3d^6$ odpowiadają za duży moment magnetyczny atomu $\\text{Fe}$.",
    "id": 465
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj zachowanie wiązki różnych cząstek przepuszczonych przez aparaturę Sterna-Gerlacha z niejednorodnym polem magnetycznym $\\partial B_z / \\partial z \\ne 0$ (EFW3 s. 12–13 i 17):",
    "options": [
      {
        "text": "Wiązka obojętnych atomów srebra ($\\text{Ag}$), wodoru lub metali alkalicznych w stanie podstawowym ($l = 0$, jeden niesparowany elektron o $s = 1/2$) dzieli się na DWIE wiązki ($m_s = \\pm 1/2$).",
        "isCorrect": true
      },
      {
        "text": "Wiązka atomów gazów szlachetnych (np. helu lub neonu w stanie podstawowym, gdzie podpowłoki są zamknięte, więc $L = 0$ i $S = 0$) nie rozszczepia się i tworzy JEDNĄ nieodchyloną plamę.",
        "isCorrect": true
      },
      {
        "text": "Gdyby badany atom miał wypadkowy spin $S = 0$ oraz niezerowy orbitalny moment pędu $l = 1$, wiązka rozszczepiłaby się w polu Sterna-Gerlacha na TRZY składowe ($2l + 1 = 3$: $m_l = -1, 0, +1$).",
        "isCorrect": true
      },
      {
        "text": "Wiązka obojętnych atomów argonu lub neonu w stanie podstawowym rozszczepia się w doświadczeniu Sterna-Gerlacha na osiem oddzielnych wiązek odpowiadających ośmiu elektronom walencyjnym w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zestawienie slajdów EFW3 s. 12 i s. 17: w gazach szlachetnych podpowłoki są całkowicie zapełnione, więc wypadkowy orbitalny i spinowy moment pędu wynosi zero ($L=0, S=0$) — atom nie ma elektronowego momentu magnetycznego i nie rozszczepia się w polu Sterna-Gerlacha. W atomach z jednym elektronem $s$ poza zamkniętymi podpowłokami ($\\text{H, Li, Na, K, Ag}$) mamy $L=0$ i $S=1/2$, co daje zawsze $2S+1 = 2$ wiązki.",
    "id": 466
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "W jaki sposób wiąże się szerokość naturalna linii widmowej $\\Delta\\nu$ (lub rozmycie energii poziomu wzbudzonego $\\Delta E$) z czasem życia tego poziomu $\\tau$ poprzez zasadę nieoznaczoności Heisenberga $\\Delta E \\cdot \\Delta t \\ge \\hbar/2$ (EFW2 s. 8 i EFW4 s. 5)?",
    "options": [
      {
        "text": "Im krótszy jest czas życia stanu wzbudzonego $\\Delta t = \\tau$, tym WIĘKSZA jest nieoznaczoność jego energii $\\Delta E \\approx \\hbar/(2\\tau)$ i tym szersza jest linia widmowa $\\Delta\\nu = \\Delta E / h$.",
        "isCorrect": true
      },
      {
        "text": "Poziom metastabilny w laserze ($\\tau \\sim 10^{-3}\\text{ s}$) żyje milion razy dłużej niż zwykły stan wzbudzony ($\\tau \\sim 10^{-9}\\text{ s}$), więc ma milion razy MNIEJSZE rozmycie energii $\\Delta E$.",
        "isCorrect": true
      },
      {
        "text": "Tylko stan podstawowy stabilnego atomu (o nieskończenie długim czasie życia $\\tau = \\infty$) posiada idealnie ostro określoną energię bez naturalnego rozmycia kwantowego ($\\Delta E = 0$) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Zgodnie z relacją nieoznaczoności $\\Delta E \\cdot \\Delta t \\ge \\hbar/2$ skrócenie czasu życia stanu wzbudzonego $\\Delta t$ powoduje zwężenie linii widmowej do idealnie zerowej szerokości $\\Delta\\nu = 0$.",
        "isCorrect": false
      }
    ],
    "explanation": "To kluczowe zastosowanie relacji nieoznaczoności czas–energia $\\Delta E \\Delta t \\ge \\hbar/2$ (EFW2 s. 8): stan wzbudzony żyjący przez skończony czas $\\Delta t = \\tau$ nie ma idealnie punktowej energii, lecz pasmo o szerokości $\\Delta E \\sim \\hbar/\\tau$. Dla stanu krótkożyciowego ($\\tau \\sim 10^{-9}\\text{ s}$, jak poziom $E_3$ w laserze) rozmycie $\\Delta E$ jest milion razy większe niż dla stanu metastabilnego ($\\tau \\sim 10^{-3}\\text{ s}$, poziom $E_2$ w laserze) — jeszcze jeden powód, dla którego przejście laserowe z poziomu metastabilnego jest tak niezwykle monochromatyczne!",
    "id": 467
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj dokładnie zachowanie światła w ośrodku o temperaturze ujemnej w sensie rozkładu Boltzmanna (tzw. stan inwersji obsadzeń $N_2 > N_1$ w laserze) w porównaniu z ośrodkiem w równowadze termodynamicznej w dowolnej temperaturze dodatniej $T > 0$ (EFW4 s. 3 i 5):",
    "options": [
      {
        "text": "Ponieważ w równowadze cieplnej $N_2 / N_1 = e^{-(E_2 - E_1)/(k_B T)}$, dla każdego $T > 0$ i $E_2 > E_1$ wykładnik jest ujemny, więc ZAWSZE $N_2 < N_1$ (nawet dla $T \\to \\infty$ granicą jest $N_2 = N_1$).",
        "isCorrect": true
      },
      {
        "text": "Inwersji obsadzeń ($N_2 > N_1$) NIGDY nie da się więc uzyskać przez zwykłe ogrzewanie ośrodka w równowadze termodynamicznej — konieczne jest selektywne pompowanie w układzie min. 3-poziomowym w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Gdyby samo podgrzanie ciała do wysokiej temperatury $T$ wystarczało do uzyskania inwersji obsadzeń $N_2 > N_1$, zwykłe włókno gorącej żarówki lub Słońce świeciłoby spójnym światłem laserowym w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Zgodnie z rozkładem Boltzmanna po przekroczeniu temperatury $T = (E_2 - E_1)/k_B$ w stanie równowagi cieplnej liczba atomów na poziomie wyższym $N_2$ staje się większa niż na poziomie dolnym $N_1$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Doskonała pułapka matematyczno-fizyczna ze wzoru Boltzmanna na slajdzie EFW4 s. 3: $\\frac{N_2}{N_1} = e^{-(E_2-E_1)/(k_B T)}$. Studenci często myślą, że gdy temperatura $T$ przekroczy $(E_2-E_1)/k_B$, to $N_2$ stanie się większe od $N_1$. To nieprawda! Dla $T = (E_2-E_1)/k_B$ mamy $N_2/N_1 = e^{-1} \\approx 0{,}37 < 1$, a nawet gdy $T \\to +\\infty$, ułamek $-(E_2-E_1)/(k_B T) \\to 0^-$, więc $N_2/N_1 \\to e^0 = 1$ od dołu! W równowadze termodynamicznej w żadnej temperaturze $T > 0$ nie można uzyskać $N_2 > N_1$ — dlatego laser wymaga stanu silnie nierównowagowego utrzymywanego przez pompowanie w układzie co najmniej 3-poziomowym.",
    "id": 468
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie opisują powstawanie pasm i przerw energetycznych podczas zbliżania do siebie dużej liczby $N$ atomów przy tworzeniu kryształu (EFW5 s. 13)?",
    "options": [
      {
        "text": "Dopóki $N$ atomów jest daleko od siebie, ich funkcje falowe się nie przekrywają i każdy poziom atomowy jest $N$-krotnie zdegenerowany (wszystkie atomy mają te same dyskretne energie).",
        "isCorrect": true
      },
      {
        "text": "Gdy $N$ atomów zbliża się w sieć, funkcje falowe elektronów walencyjnych przekrywają się i każdy poziom rozszczepia się na $N$ podpoziomów (od symetrycznego do antysymetrycznego), tworząc PASMO.",
        "isCorrect": true
      },
      {
        "text": "Szerokość pasma zależy od stopnia przekrywania funkcji falowych (odległości międzyatomowej), a nie od liczby atomów $N$ w próbce — większe $N$ daje tylko gęstsze upakowanie stanów w paśmie.",
        "isCorrect": true
      },
      {
        "text": "Przerwy energetyczne powstają wyłącznie w rozrzedzonych gazach jednoatomowych, a w ciałach krystalicznych elektrony mogą przyjmować każdą dowolną energię od zera do nieskończoności w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Slajd EFW5 s. 13 wyjaśnia genezę pasm energetycznych: dla $2$ atomów przekrywanie funkcji falowych rozszczepia poziom na $2$ stany (wiążący symetryczny $\\psi_A + \\psi_B$ o niższej energii i antywiążący antysymetryczny $\\psi_A - \\psi_B$ o wyższej energii). Dla $N \\sim 10^{23}$ atomów w krysztale poziom rozszczepia się na $N$ podpoziomów rozmieszczonych w skończonym przedziale energii $\\Delta E \\sim$ kilku $\\text{eV}$ (odstęp sąsiednich poziomów w paśmie to $\\sim 10^{-22}\\text{ eV}$, stąd pasmo traktujemy jako ciągłe), a między kolejnymi pasmami mogą pozostawać zabronione przedziały energii — przerwy energetyczne $E_g$.",
    "id": 469
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj zachowanie czterech pierwiastków z grupy IV (14.) układu okresowego: węgla (w postaci diamentu, $\\text{C}$), krzemu ($\\text{Si}$), germanu ($\\text{Ge}$) oraz cyny ($\\text{Sn}$). Dlaczego wszystkie mają tę samą konfigurację walencyjną $ns^2 np^2$ (4 elektrony walencyjne), a wykazują diametralnie różne właściwości elektryczne (EFW5 s. 12–15)?",
    "options": [
      {
        "text": "Wraz ze wzrostem liczby atomowej $Z$ w dół grupy IV rośnie promień atomowy i długość wiązań kowalencyjnych, przez co słabnie przekrywanie orbitali i MALEJE szerokość przerwy energetycznej $E_g$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Diament ma bardzo szeroką przerwę ($E_g \\approx 5{,}5\\text{ eV}$) i jest izolatorem, krzem ($1{,}1\\text{ eV}$) oraz german ($0{,}67\\text{ eV}$) są półprzewodnikami, a zwykła cyna $\\beta$ jest już metalem.",
        "isCorrect": true
      },
      {
        "text": "Z tabeli oporu właściwego na wykładzie (EFW5 s. 12) german ($0{,}46\\text{ }\\Omega\\cdot\\text{m}$) ma w $293\\text{ K}$ ponad tysiąc razy MNIEJSZY opór właściwy niż czysty krzem ($640\\text{ }\\Omega\\cdot\\text{m}$).",
        "isCorrect": true
      },
      {
        "text": "Wszystkie pierwiastki grupy IV układu okresowego mają dokładnie taką samą szerokość przerwy energetycznej $E_g = 1{,}1\\text{ eV}$ oraz identyczny opór właściwy w temperaturze pokojowej $293\\text{ K}$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "To świetne pytanie łączące fizykę atomową (EFW3 s. 18) z fizyką ciała stałego (EFW5 s. 12–15)! W dół grupy IV ($\\text{C} \\to \\text{Si} \\to \\text{Ge} \\to \\text{Sn} \\to \\text{Pb}$) dochodzą kolejne powłoki elektronowe, atomy są coraz większe, wiązania kowalencyjne w strukturze diamentu coraz dłuższe i słabsze, więc przerwa energetyczna $E_g$ systematycznie maleje: od izolatora (diament), przez półprzewodnik o szerszej przerwie ($\\text{Si}$, $\\rho = 640\\text{ }\\Omega\\cdot\\text{m}$), półprzewodnik o węższej przerwie ($\\text{Ge}$, $\\rho = 0{,}46\\text{ }\\Omega\\cdot\\text{m}$), aż do metalu ($\\text{Sn, Pb}$).",
    "id": 470
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "W jaki sposób za pomocą domieszkowania krzemionki ($\\text{SiO}_2$) kształtuje się profil współczynnika załamania światła w światłowodzie telekomunikacyjnym oraz dlaczego domieszka germanu i fluoru daje przeciwne efekty (EFW4 s. 8)?",
    "options": [
      {
        "text": "Domieszkowanie krzemionki $\\text{SiO}_2$ germanem ($\\text{SiO}_2 + \\text{Ge}$) ZWIĘKSZA współczynnik załamania światła, dlatego stosuje się je w RDZENIU światłowodu ($n_1$).",
        "isCorrect": true
      },
      {
        "text": "Domieszkowanie $\\text{SiO}_2$ fluorem ($\\text{SiO}_2 + \\text{F}$) ZMNIEJSZA współczynnik załamania, więc stosuje się je w PŁASZCZU ($n_2$), zapewniając warunek odbicia $n_1 > n_2$.",
        "isCorrect": true
      },
      {
        "text": "Gdyby rdzeń wykonano z $\\text{SiO}_2 + \\text{F}$ ($n_1$), a płaszcz z $\\text{SiO}_2 + \\text{Ge}$ ($n_2 > n_1$), światło uciekałoby do płaszcza i całkowite odbicie by nie zachodziło.",
        "isCorrect": true
      },
      {
        "text": "Domieszkowanie szkła krzemionkowego germanem oraz fluorem ma na celu przekształcenie światłowodu w nadprzewodnik pierwszego rodzaju przewodzący stały prąd elektryczny w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bezpośrednie odwołanie do rysunku na slajdzie EFW4 s. 8: rdzeń światłowodu ($n_1$) jest oznaczony jako „np. $\\text{SiO}_2 + \\text{Ge}$”, a otaczający go płaszcz ($n_2$) jako „np. $\\text{SiO}_2 + \\text{F}$” z warunkiem $n_1 > n_2$. Z prawa Snella ($n_1\\sin\\theta_1 = n_2\\sin\\theta_2$) kąt graniczny całkowitego wewnętrznego odbicia $\\sin\\theta_{\\text{gr}} = n_2 / n_1$ istnieje wyłącznie wtedy, gdy ośrodek, w którym biegnie światło (rdzeń, $n_1$), jest optycznie gęstszy od płaszcza ($n_2 < n_1$).",
    "id": 471
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj dokładnie kształt charakterystyki prądowo-napięciowej $I(V)$ diody krzemowej oraz diody Zenera (EFW5 s. 17). Które stwierdzenia o tej charakterystyce są prawdziwe?",
    "options": [
      {
        "text": "Charakterystyka $I(V)$ diody jest silnie NIELINIOWA i ASYMETRYCZNA (nie spełnia prawa Ohma), dzięki czemu dioda przewodzi prąd praktycznie tylko w jedną stronę (prostowniki).",
        "isCorrect": true
      },
      {
        "text": "W I ćwiartce ($V > 0$, kierunek przewodzenia) prąd początkowo jest mały, a po przekroczeniu napięcia progowego ($\\sim 0{,}7\\text{ V}$ dla Si) rośnie gwałtownie (wykładniczo).",
        "isCorrect": true
      },
      {
        "text": "W III ćwiartce ($V < 0$, kierunek zaporowy) płynie znikomy prąd wsteczny, a przy napięciu przebicia Zenera prąd rośnie stromo przy niemal stałym napięciu (stabilizacja napięcia).",
        "isCorrect": true
      },
      {
        "text": "Dioda Zenera w układach stabilizacji napięcia pracuje zawsze przy polaryzacji w kierunku przewodzenia ($V > 0$), gdyż w kierunku zaporowym nigdy nie przewodzi żadnego prądu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW5 s. 17 zestawiono zwykłą diodę prostowniczą oraz diodę Zenera: w I ćwiartce ($V>0$) obie zachowują się podobnie (przewodzenie powyżej progu $\\sim 0{,}7\\text{ V}$). Różnica dotyczy pracy w III ćwiartce ($V<0$, polaryzacja wsteczna/zaporowa!): dioda Zenera jest celowo zaprojektowana (silnie domieszkowana) tak, aby przy ściśle określonym napięciu wstecznym $-V_Z$ zachodziło odwracalne, nieniszczące przebicie Zenera (tunelowe) lub lawinowe, w którym bardzo dużym zmianom prądu towarzyszy niemal stałe napięcie — dlatego dioda Zenera pracuje jako stabilizator napięcia właśnie przy polaryzacji ZAPOROWEJ!",
    "id": 472
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie porównują proces rozpadu $\\beta^-$ ($^A_Z X \\to {}^A_{Z+1} Y + e^- + \\bar{\\nu}_e$) oraz rozpadu $\\beta^+$ ($^A_Z X \\to {}^A_{Z-1} Y + e^+ + \\nu_e$) pod kątem bilansu masy atomowej i progu energetycznego (EFW6 s. 3 i 11)?",
    "options": [
      {
        "text": "W rozpadzie $\\beta^-$ neutron zamienia się w lżejszy od niego proton ($m_n > m_p + m_e$), dlatego proces ten może zachodzić samorzutnie nawet dla swobodnego neutronu w próżni.",
        "isCorrect": true
      },
      {
        "text": "W rozpadzie $\\beta^+$ proton zamienia się w cięższy neutron i pozyton ($p \\to n + e^+ + \\nu_e$), co może zajść wyłącznie wewnątrz jądra bogatego w protony kosztem energii jądra.",
        "isCorrect": true
      },
      {
        "text": "Gdy różnica energii jądra $(Z,A)$ i $(Z-1,A)$ jest za mała na utworzenie masy pozytonu w $\\beta^+$, jądro może wciąż ulec wychwytowi elektronu (EC) z powłoki $K$ bez kreacji $e^+$.",
        "isCorrect": true
      },
      {
        "text": "Rozpad promieniotwórczy $\\beta^+$ zachodzi wyłącznie dla jąder leżących powyżej ścieżki stabilności, w których liczba neutronów $N$ jest ponad dwa razy większa od liczby protonów $Z$.",
        "isCorrect": false
      }
    ],
    "explanation": "Zwróć uwagę na wzory energii rozpadu na slajdach EFW6 s. 11–12: aby zaszedł rozpad $\\beta^+$, jądro musi „wyprodukować” cięższy neutron z lżejszego protonu ORAZ stworzyć pozyton o masie $m_e c^2 = 0{,}511\\text{ MeV}$ (w przeliczeniu na masy neutralnych atomów różnica mas atomowych musi przekraczać $2 m_e c^2 = 1{,}022\\text{ MeV}$). Natomiast w konkurencyjnym wychwycie elektronu (EC: $p + e^- \\to n + \\nu_e$) jądro zamiast tworzyć pozyton POCHŁANIA gotowy elektron z własnej powłoki $K$, co jest energetycznie o $2 m_e c^2 = 1{,}022\\text{ MeV}$ łatwiejsze!",
    "id": 473
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Dlaczego na wykresie ścieżki stabilności jąder atomowych $N(Z)$ (EFW6 s. 5) dla lekkich jąder ($A \\le 40$) linia stabilności biegnie wzdłuż prostej $N = Z$, natomiast dla cięższych jąder ($A > 40$) odchyla się coraz bardziej w górę ($N > Z$, np. dla $^{209}_{83}\\text{Bi}$ jest $N = 126$ wobec $Z = 83$), a powyżej $Z = 83$ stabilne jądra w ogóle nie istnieją?",
    "options": [
      {
        "text": "Bez odpychania kulombowskiego zakaz Pauliego (wyraz symetrii we wzorze Weizsäckera) faworyzowałby w każdym jądrze równe zapełnianie poziomów protonowych i neutronowych ($N = Z$).",
        "isCorrect": true
      },
      {
        "text": "Ponieważ siły jądrowe są krótkozasięgowe ($\\propto A$), a odpychanie kulombowskie protonów długozasięgowe ($\\propto Z^2/R$), ciężkie jądra wymagają nadmiaru neutronów ($N > Z$) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Dla $Z > 83$ (powyżej bizmutu $^{209}\\text{Bi}$) odpychanie kulombowskie protonów jest już zbyt silne, by istniały jądra stabilne — ulegają one rozpadowi $\\alpha$ lub rozszczepieniu.",
        "isCorrect": true
      },
      {
        "text": "Dla ciężkich jąder o liczbie masowej $A > 40$ ścieżka stabilności odpowiada warunkowi $Z > 2N$, ponieważ w dużych jądrach obojętne neutrony odpychają się wzajemnie siłą Lorentza w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "To kompletne wyjaśnienie kształtu ścieżki stabilności ze slajdów EFW6 s. 4–5! Dla małych $A \\le 40$ odpychanie kulombowskie jest jeszcze niewielkie, więc dominuje wyraz symetrii (zakaz Pauliego dla dwóch osobnych studni: protonowej i neutronowej), wymuszający $N \\approx Z$. Dla dużych $A$ liczba par odpychających się protonów rośnie jak $Z^2$, podczas gdy przyciąganie silne rośnie tylko liniowo z $A$ (zasięg $\\sim 1\\text{ fm}$). Aby utrzymać jądro w całości, potrzeba nadmiaru neutronów ($N > Z$), a powyżej $Z = 83$ ($^{209}\\text{Bi}$) nawet nadmiar neutronów nie wystarcza do pełnej stabilności.",
    "id": 474
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie wyjaśniają rolę tzw. masy krytycznej oraz reflektora neutronów w procesie łańcuchowej reakcji rozszczepienia (np. na przykładzie historycznego „Demon core” w Los Alamos z wykładu EFW6 s. 16–17)?",
    "options": [
      {
        "text": "W zbyt małej bryle paliwa (poniżej masy krytycznej) stosunek powierzchni do objętości ($\\propto 1/R$) jest duży, więc zbyt wiele neutronów ucieka na zewnątrz przed kolejnym rozszczepieniem.",
        "isCorrect": true
      },
      {
        "text": "Otoczenie rdzenia reflektorem neutronów (np. z berylu lub wody, jak przy „Demon core”) zawraca uciekające neutrony do rdzenia, co zmniejsza masę krytyczną i ułatwia osiągnięcie $k \\ge 1$.",
        "isCorrect": true
      },
      {
        "text": "Masa krytyczna jest uniwersalną stałą równą dokładnie $1000\\text{ kg}$ niezależnie od rodzaju izotopu, jego gęstości, kształtu geometrycznego oraz obecności reflektora neutronów w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "Pojedyncze izolowane jądro uranu $^{235}\\text{U}$ nie może ulec rozszczepieniu po trafieniu neutronem termicznym, dopóki w jego otoczeniu nie zgromadzi się pełna masa krytyczna w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Ważna pułapka pojęciowa (EFW6 s. 16–17): pojedyncze jądro $^{235}\\text{U}$ jak najbardziej ulega rozszczepieniu po pochłonięciu jednego neutronu termicznego nawet w próbce mikrogramowej! Masa krytyczna jest potrzebna nie do pojedynczego aktu rozszczepienia, lecz do samopodtrzymującej się REAKCJI ŁAŃCUCHOWEJ ($k_{\\text{eff}} \\ge 1$). Ponieważ produkcja neutronów zachodzi w objętości ($\\propto R^3$), a ucieczka przez powierzchnię ($\\propto R^2$), dopiero powyżej pewnego rozmiaru/masy (zależnej od kształtu — najmniejsza dla kuli — oraz od obecności reflektora neutronów!) średnio co najmniej jeden neutron z każdego rozszczepienia wywołuje kolejne rozszczepienie.",
    "id": 475
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj wymagania temperaturowe oraz rolę tunelowania kwantowego dla dwóch gwiezdnych cykli syntezy wodoru w hel: łańcucha protonowo-protonowego ($p$-$p$) oraz cyklu węglowo-azotowo-tlenowego (CNO; EFW6 s. 18):",
    "options": [
      {
        "text": "Łańcuch protonowy ($p$-$p$) uruchamia się w gwiazdach już w temperaturze $T > 4\\cdot 10^6\\text{ K}$, natomiast cykl CNO wymaga znacznie wyższej temperatury $T > 15\\cdot 10^6\\text{ K}$.",
        "isCorrect": true
      },
      {
        "text": "Cykl CNO wymaga wyższej temperatury, ponieważ protony muszą w nim przetunelować przez barierę kulombowską jąder węgla ($Z=6$), azotu ($Z=7$) i tlenu ($Z=8$), wyższą niż dla $Z=1$.",
        "isCorrect": true
      },
      {
        "text": "W obu cyklach ($p$-$p$ oraz CNO) efektem netto jest przemiana czterech protonów w jedno jądro helu $^4_2\\text{He}$ (z emisją pozytonów, neutrin i fotonów) oraz wyzwolenie $26{,}7\\text{ MeV}$.",
        "isCorrect": true
      },
      {
        "text": "W cyklu CNO jądra węgla $^{12}\\text{C}$ ulegają całkowitemu rozszczepieniu na swobodne neutrony, dlatego ilość węgla w gwieździe spada do zera już po pierwszym obiegu tego cyklu w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Slajd EFW6 s. 18 podaje progi temperaturowe obu procesów: łańcuch protonowy ($T > 4\\cdot 10^6\\text{ K}$, $4p \\to {}^4\\text{He} + 2e^+ + 2\\nu_e + 26{,}7\\text{ MeV}$) oraz cykl CNO ($T > 15\\cdot 10^6\\text{ K}$). Dlaczego cykl CNO potrzebuje blisko czterokrotnie wyższej temperatury? Ponieważ energia odpychania kulombowskiego między protonem ($+e$) a jądrem węgla ($+6e$) czy azotu ($+7e$) jest $6$–$7$ razy wyższa niż między dwoma protonami! Aby prawdopodobieństwo tunelowania $T \\propto e^{-2\\kappa L}$ było wystarczające, protony muszą mieć znacznie wyższą energię termiczną $k_B T$. Jądro $^{12}\\text{C}$ na końcu pętli CNO odtwarza się (działa jak katalizator).",
    "id": 476
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj dwie reakcje jądrowe kontrolowanej fuzji na Ziemi ze slajdu EFW6 s. 19: reakcję syntezy $\\text{D} + \\text{T} \\to {}^4_2\\text{He} + n$ ($+17{,}6\\text{ MeV}$) oraz reakcję powielania trytu $^6_3\\text{Li} + n \\to {}^4_2\\text{He} + {}^3_1\\text{H}$. Jak dzielona jest wyzwolona energia kinetyczna między produktami i jak obie reakcje łączą się w jeden zamknięty cykl paliwowy?",
    "options": [
      {
        "text": "W reakcji $\\text{D} + \\text{T} \\to {}^4_2\\text{He} + n$ stosunek mas produktów wynosi $4 : 1$, więc z zasady zachowania pędu aż $4/5$ energii ($14{,}1\\text{ MeV}$) unosi lżejszy neutron.",
        "isCorrect": true
      },
      {
        "text": "Ponieważ tryt ($^3_1\\text{H}$) jest niestabilny, neutron wyemitowany z fuzji $\\text{D–T}$ wykorzystuje się do wytwarzania nowego trytu z litu: $^6_3\\text{Li} + n \\to {}^4_2\\text{He} + {}^3_1\\text{H}$.",
        "isCorrect": true
      },
      {
        "text": "W obu tych reakcjach bezwzględnie zachowane są zarówno całkowita liczba ładunków elementarnych (suma dolnych indeksów $Z$), jak i całkowita liczba nukleonów (suma górnych indeksów $A$) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W reakcji syntezy deuteru z trytem niemal całą energię kinetyczną ($99\\%$) unosi czterokrotnie cięższe jądro helu $^4_2\\text{He}$, natomiast wyemitowany neutron pozostaje w spoczynku w całej objętości.",
        "isCorrect": false
      }
    ],
    "explanation": "W każdym dwuciałowym rozpadzie lub reakcji $A + B \\to C + D$ w układzie środka masy pędy obu produktów mają równą wartość: $p_C = p_D$. Ponieważ energia kinetyczna to $E_k = \\frac{p^2}{2m}$, energia dzieli się ODWROTNIE proporcjonalnie do mas produktów! W fuzji $\\text{D} + \\text{T} \\to {}^4\\text{He} (m \\approx 4\\text{ u}) + n (m \\approx 1\\text{ u})$ lżejszy neutron zabiera $\\frac{4}{4+1} = 80\\%$ energii ($14{,}1\\text{ MeV}$), a cząstka $\\alpha$ tylko $20\\%$ ($3{,}5\\text{ MeV}$). Ten właśnie neutron po opuszczeniu plazmy uderza w płaszcz z litem $^6_3\\text{Li}$ ($Z: 3+0 = 2+1$, $A: 6+1 = 4+3$), wytwarzając paliwo trytowe na miejscu (EFW6 s. 19).",
    "id": 477
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie identyfikują źródła naturalnej promieniotwórczości w otaczającym nas środowisku i w organizmie człowieka na podstawie tabeli z wykładu (EFW6 s. 8)?",
    "options": [
      {
        "text": "W ciele człowieka ($\\sim 100\\text{ Bq/kg}$) głównymi naturalnymi źródłami promieniotwórczości są potas $^{40}\\text{K}$ i węgiel $^{14}\\text{C}$, a w bananach ($125\\text{ Bq/kg}$) potas $^{40}\\text{K}$.",
        "isCorrect": true
      },
      {
        "text": "W wodzie pitnej ($0{,}4$–$40\\text{ Bq/kg}$) źródłem aktywności jest gazowy radon $^{222}\\text{Rn}$, a orzechy brazylijskie ($206\\text{ Bq/kg}$) akumulują $^{40}\\text{K}$ oraz izotopy radu $^{226,228}\\text{Ra}$.",
        "isCorrect": true
      },
      {
        "text": "Typowe zamknięte źródło laboratoryjne cezu $^{137}\\text{Cs}$ ($\\beta^-, \\gamma$) ma aktywność $10^3$–$10^5\\text{ Bq}$, czyli dużo mniejszą niż $1\\text{ kg}$ plutonu $^{239}\\text{Pu}$ ($2\\cdot 10^{12}\\text{ Bq}$).",
        "isCorrect": true
      },
      {
        "text": "Zgodnie z tabelą wykładową żywność pochodzenia roślinnego (banany, orzechy) oraz ciało ludzkie mają aktywność równą dokładnie $0\\text{ Bq}$, gdyż promieniotwórczość występuje tylko w reaktorach w całej objętości.",
        "isCorrect": false
      }
    ],
    "explanation": "Tabela ze slajdu EFW6 s. 8 („Przykładowe aktywności różnych substancji”) pokazuje, że naturalna promieniotwórczość jest wszechobecna: woda pitna ($0{,}4$–$40\\text{ Bq/kg}$ od $^{222}\\text{Rn}$), ciało człowieka ($100\\text{ Bq/kg}$ od $^{40}\\text{K}$ i $^{14}\\text{C}$, co dla osoby o masie $70\\text{ kg}$ daje $7000$ rozpadów w każdej sekundzie!), banany ($125\\text{ Bq/kg}$ od $^{40}\\text{K}$), orzechy brazylijskie ($206\\text{ Bq/kg}$ od $^{40}\\text{K}, {}^{226}\\text{Ra}, {}^{228}\\text{Ra}$).",
    "id": 478
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Sprawdź, które z poniższych reakcji jądrowych i rozpadów są zapisane całkowicie POPRAWNIE (z zachowaniem liczby masowej $A$, liczby atomowej/ładunku $Z$ oraz liczby leptonowej dla neutrin i antyneutrin; EFW6 s. 9–19):",
    "options": [
      {
        "text": "Rozpad $\\alpha$ uranu-238: $^{238}_{92}\\text{U} \\to {}^{234}_{90}\\text{Th} + {}^4_2\\text{He}$ (zachowana suma liczb masowych $A$: $234 + 4 = 238$ oraz liczb atomowych $Z$: $90 + 2 = 92$).",
        "isCorrect": true
      },
      {
        "text": "Rozpad $\\beta^-$ węgla-14: $^{14}_6\\text{C} \\to {}^{14}_7\\text{N} + e^- + \\bar{\\nu}_e$ (przemiana $n \\to p$; emisji elektronu $e^-$ towarzyszy zawsze ANTYNEUTRINO elektronowe $\\bar{\\nu}_e$).",
        "isCorrect": true
      },
      {
        "text": "Rozpad $\\beta^+$ węgla-11: $^{11}_6\\text{C} \\to {}^{11}_5\\text{B} + e^+ + \\nu_e$ (przemiana $p \\to n$; emisji pozytonu $e^+$ lub wychwytowi elektronu towarzyszy zawsze NEUTRINO $\\nu_e$).",
        "isCorrect": true
      },
      {
        "text": "Fotodezintegracja berylu-9 fotonem gamma: $^9_4\\text{Be} + \\gamma \\to {}^8_4\\text{Be} + {}^4_2\\text{He}$ (gdzie foton gamma wnosi do jądra trzy dodatkowe nukleony i dwa ładunki $+2e$) w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W każdej reakcji jądrowej suma liczb masowych $A$ (górnych indeksów) oraz suma ładunków $Z$ (dolnych indeksów, gdzie dla $p$: $A=1, Z=1$; dla $n$: $A=1, Z=0$; dla $e^-$: $A=0, Z=-1$; dla $e^+$: $A=0, Z=+1$; dla $\\gamma, \\nu_e, \\bar{\\nu}_e$: $A=0, Z=0$) po lewej i po prawej stronie MUSI być identyczna! Ponadto w rozpadzie $\\beta^-$ obok elektronu ($L=+1$) powstaje zawsze antyneutrino $\\bar{\\nu}_e$ ($L=-1$), a w rozpadzie $\\beta^+$ obok pozytonu ($L=-1$) lub przy wychwycie elektronu powstaje neutrino $\\nu_e$ ($L=+1$).",
    "id": 479
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "W próbce promieniotwórczej znajdują się początkowo $N_0$ jąder izotopu o czasie połowicznego rozpadu $t_{1/2}$. Które ze stwierdzeń na temat statystycznego charakteru prawa rozpadu $N(t) = N_0 e^{-\\lambda t}$ oraz średniego czasu życia $\\tau = 1/\\lambda$ są prawdziwe (EFW6 s. 7)?",
    "options": [
      {
        "text": "Po jednym okresie połowicznego rozpadu ($t = t_{1/2}$) w próbce pozostaje połowa jąder ($50\\%$), a po DWÓCH okresach ($t = 2 t_{1/2}$) pozostaje $25\\%$ początkowej liczby jąder (a NIE zero!) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Stała rozpadu $\\lambda$ określa prawdopodobieństwo rozpadu pojedynczego jądra na sekundę i NIE zależy od tego, jak długo dane jądro już istnieje („jądro się nie starzeje”, proces bez pamięci) w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Ponieważ $\\ln 2 \\approx 0{,}693 < 1$, czas połowicznego rozpadu $t_{1/2} = \\ln 2 / \\lambda$ jest krótszy od średniego czasu życia $\\tau = 1/\\lambda$ (po czasie $\\tau$ zostaje $1/e \\approx 36{,}8\\%$ jąder).",
        "isCorrect": true
      },
      {
        "text": "Jeżeli w próbce znajdują się dokładnie dwa jądra o okresie półrozpadu $t_{1/2} = 10\\text{ min}$, to mechanika kwantowa gwarantuje, że jedno rozpadnie się dokładnie w $10$. minucie, a drugie w $20$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Prawo rozpadu promieniotwórczego $N(t) = N_0 e^{-\\lambda t}$ (EFW6 s. 7) wynika z faktu, że w każdej sekundzie każde istniejące jądro ma to samo stałe prawdopodobieństwo $\\lambda$ przetunelowania lub przemiany słabej ($dN = -\\lambda N\\,dt$). Jądro nie ma „zegara wewnętrznego” i się nie starzeje, a prawo wykładnicze jest prawem statystycznym dla dużej liczby jąder $N \\gg 1$: po $k$ okresach $t_{1/2}$ zostaje $(1/2)^k$ początkowej liczby jąder.",
    "id": 480
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj energię spoczynkową elektronu ($m_e c^2 = 0{,}511\\text{ MeV}$), protonu ($m_p c^2 = 938{,}272\\text{ MeV}$), neutronu ($m_n c^2 = 939{,}566\\text{ MeV}$) oraz zjednoczonej jednostki masy atomowej ($1\\text{ u} \\cdot c^2 \\approx 931{,}494\\text{ MeV}$, zdefiniowanej jako $1/12$ masy atomu $^{12}_6\\text{C}$; EFW6 s. 3–4). Dlaczego $1\\text{ u}$ jest wyraźnie MNIEJSZA zarówno od masy protonu ($1{,}00728\\text{ u}$), jak i od masy neutronu ($1{,}00866\\text{ u}$)?",
    "options": [
      {
        "text": "Atom węgla $^{12}_6\\text{C}$ jest silnie związany, więc jego masa jest o deficyt masy $\\Delta m = B / c^2$ ($\\sim 7{,}7\\text{ MeV}/c^2$ na nukleon) MNIEJSZA od sumy mas swobodnych składników.",
        "isCorrect": true
      },
      {
        "text": "Z powodu tego ubytku masy w jądrze $^{12}_6\\text{C}$ jednostka $1\\text{ u} = \\frac{1}{12}m(^{12}\\text{C}) \\approx 931{,}5\\text{ MeV}/c^2$ jest mniejsza od masy swobodnego protonu i neutronu.",
        "isCorrect": true
      },
      {
        "text": "Różnica masy spoczynkowej swobodnego neutronu i protonu ($939{,}566 - 938{,}272 = 1{,}294\\text{ MeV}$) przewyższa masę elektronu ($0{,}511\\text{ MeV}$), co umożliwia rozpad $n \\to p + e^- + \\bar{\\nu}_e$.",
        "isCorrect": true
      },
      {
        "text": "Masa spoczynkowa związanego jądra węgla $^{12}_6\\text{C}$ jest większa od sumy mas sześciu swobodnych protonów i sześciu swobodnych neutronów dokładnie o wartość energii wiązania $B / c^2$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Spójrz na tabelę na slajdzie EFW6 s. 3: masa swobodnego protonu to $1{,}0072765\\text{ u}$, a swobodnego neutronu to $1{,}0086649\\text{ u}$ — obie są większe od $1\\text{ u}$! Dlaczego? Bo jednostka $1\\text{ u}$ to $1/12$ masy związanego atomu $^{12}_6\\text{C}$ ($m(^{12}\\text{C}) = 12{,}000000\\text{ u}$), w którym nukleony straciły przy wiązaniu ok. $7{,}68\\text{ MeV}/c^2 \\approx 0{,}00825\\text{ u}$ masy na każdy nukleon (deficyt masy $\\Delta m = B/c^2$). Gdy rozbijamy stabilne jądro na swobodne nukleony, musimy tę energię wiązania $B > 0$ dostarczyć z zewnątrz, dlatego suma mas swobodnych nukleonów jest zawsze WIĘKSZA niż masa jądra!",
    "id": 481
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj zależność całkowitej zdolności emisyjnej $R_T = \\sigma T^4$ oraz długości fali maksimum emisji $\\lambda_{\\max} = b / T$ dla ciała doskonale czarnego przy zmianach temperatury wyrażonej w stopniach Celsjusza vs w kelwinach (EFW1 s. 11, 18–19):",
    "options": [
      {
        "text": "We wszystkich prawach promieniowania termicznego (Plancka, Stefana-Boltzmanna, Wiena) oraz rozkładach statystycznych występować MUSI temperatura bezwzględna w kelwinach ($T = t + 273{,}15$) w ujęciu mechaniki kwantowej.",
        "isCorrect": true
      },
      {
        "text": "Wzrost temperatury z $27^\\circ\\text{C}$ ($300\\text{ K}$) do $327^\\circ\\text{C}$ ($600\\text{ K}$) to w skali Kelwina wzrost DWUKROTNY, więc moc $R_T = \\sigma T^4$ rośnie $16$ razy, a $\\lambda_{\\max}$ maleje $2$ razy.",
        "isCorrect": true
      },
      {
        "text": "W temperaturze pokojowej ($T \\approx 300\\text{ K}$) maksimum promieniowania termicznego ciała człowieka wypada według prawa Wiena przy $\\lambda_{\\max} \\approx 9{,}7\\text{ }\\mu\\text{m}$ (daleka podczerwień, termowizja).",
        "isCorrect": true
      },
      {
        "text": "Ciało o temperaturze $0^\\circ\\text{C}$ nie emituje już żadnego promieniowania termicznego, ponieważ we wzorze prawa Stefana-Boltzmanna $R_T = \\sigma t^4$ podstawia się zawsze temperaturę w stopniach Celsjusza w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Dlatego właśnie na slajdzie EFW1 s. 11 wykładowca zamieścił specjalną ramkę „Przypomnienie: bezwzględna skala temperatur (skala Kelwina): $0\\text{ K} \\to -273{,}15^\\circ\\text{C}$, $0^\\circ\\text{C} \\to 273{,}15\\text{ K}$”! Podstawienie temperatury w stopniach Celsjusza do $R_T = \\sigma T^4$ lub $\\lambda_{\\max} = b/T$ to klasyczna pułapka. W $0^\\circ\\text{C}$ ($273{,}15\\text{ K}$) ciało intensywnie promieniuje w podczerwieni ($\\lambda_{\\max} \\approx 10{,}6\\text{ }\\mu\\text{m}$), a emisja termiczna ustaje dopiero w zerze bezwzględnym $0\\text{ K}$.",
    "id": 482
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Spójrz na dwie formy zapisu prawa Wiena na slajdzie wykładowym EFW1 s. 19: dla długości fali $\\lambda_{\\max} = \\frac{b}{T}$ ($b \\approx 2{,}898\\cdot 10^{-3}\\text{ m}\\cdot\\text{K}$) oraz dla częstotliwości $\\nu_{\\max} = 5{,}879\\cdot 10^{10}\\,\\frac{\\text{Hz}}{\\text{K}} \\cdot T$. Które zależności wynikają z tych wzorów?",
    "options": [
      {
        "text": "Wraz ze wzrostem temperatury bezwzględnej $T$ długość fali maksimum emisji $\\lambda_{\\max} = b/T$ MALEJE odwrotnie proporcjonalnie do $T$, a częstotliwość maksimum $\\nu_{\\max} \\propto T$ ROŚNIE liniowo z $T$.",
        "isCorrect": true
      },
      {
        "text": "Ponieważ gęstość spektralna względem długości fali $S(\\lambda)$ (na $d\\lambda$) i częstotliwości $S(\\nu)$ (na $d\\nu$) różni się jakobianem $|d\\lambda/d\\nu| = c/\\nu^2$, iloczyn $\\lambda_{\\max} \\nu_{\\max} \\ne c$.",
        "isCorrect": true
      },
      {
        "text": "Wraz ze wzrostem temperatury rozgrzanego ciała barwa emitowanego światła widzialnego przesuwa się w stronę fal krótszych: od ciemnoczerwonej, przez pomarańczową, żółtą i białą, do niebieskobiałej w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "Z prawa przesunięć Wiena wynika bezpośrednio, że wraz ze wzrostem temperatury ciała doskonale czarnego częstotliwość maksimum emisji $\\nu_{\\max}$ maleje odwrotnie proporcjonalnie do czwartej potęgi $T^4$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW1 s. 19 podano oba wzory prawa Wiena: $\\nu_{\\max} = 5{,}879\\cdot 10^{10}\\cdot T\\text{ [Hz]}$ (rośnie liniowo z $T$) oraz $\\lambda_{\\max} = \\frac{2{,}898\\cdot 10^{-3}}{T}\\text{ [m]}$ (maleje odwrotnie proporcjonalnie do $T$). Zauważ przy okazji ciekawostkę fizyczną widoczną z liczb na tym slajdzie: $\\lambda_{\\max} \\cdot \\nu_{\\max} = 2{,}898\\cdot 10^{-3} \\times 5{,}879\\cdot 10^{10} \\approx 1{,}704\\cdot 10^8\\text{ m/s} \\ne 3\\cdot 10^8\\text{ m/s}$, ponieważ maksimum gęstości spektralnej liczonej na jednostkę długości fali ($d\\lambda$) wypada w nieco innym punkcie widma niż maksimum gęstości liczonej na jednostkę częstotliwości ($d\\nu = -(c/\\lambda^2)d\\lambda$).",
    "id": 483
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj zależności opisujące selektor prędkości i odchylenie elektronu w doświadczeniu J.J. Thomsona (EFW1 s. 9) przy zmianie parametrów wiązki lub pól $E$ i $B$:",
    "options": [
      {
        "text": "W skrzyżowanych, prostopadłych polach $\\vec{E}$ i $\\vec{B}$ warunek prostoliniowego przelotu bez odchylenia ($qE = qv_0 B \\Rightarrow v_0 = E/B$) NIE zależy ani od masy cząstki $m$, ani od jej ładunku $q$.",
        "isCorrect": true
      },
      {
        "text": "Dopiero po wyłączeniu pola magnetycznego $B$ kąt odchylenia w samym polu elektrycznym ($\\tan\\theta = \\frac{qEl}{mv_0^2}$) pozwala wyznaczyć stosunek ładunku do masy $q/m$ oraz sam znak ładunku.",
        "isCorrect": true
      },
      {
        "text": "Gdyby w selektorze prędkości ($v_0 = E/B$) jednocześnie podwoić wartości $E$ oraz $B$, wyselekcjonowana prędkość $v_0$ nie zmieniłaby się, ale kąt odchylenia po wyłączeniu pola $B$ wzrósłby w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Prędkość wyselekcjonowana w skrzyżowanych polach wyraża się zawsze wzorem $v_0 = B / E$ i jest odwrotnie proporcjonalna do kwadratu masy spoczynkowej elektronu oraz jego ładunku elementarnego w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "W selektorze prędkości Thomsona (EFW1 s. 9) z równowagi siły elektrycznej $F_e = qE$ i magnetycznej siły Lorentza $F_m = qv_0 B$ ładunek $q$ skraca się po obu stronach, a masa $m$ w ogóle nie występuje: $v_0 = E/B$. Dlatego sam selektor przepuszcza prosto każdą cząstkę (elektron, proton, jon) byle miała prędkość $v_0 = E/B$. Dopiero drugi etap — pomiar odchylenia w samym polu elektrycznym (lub samym polu magnetycznym) — ujawnia stosunek $q/m = \\frac{E\\tan\\theta}{B^2 l}$.",
    "id": 484
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj dokładnie przykłady obliczeniowe długości fali de Broglie'a $\\lambda = h/p$ z wykładu EFW1 s. 22: dla piłki tenisowej ($m = 0{,}057\\text{ kg}$, $v = 25\\text{ m/s}$) oraz dla elektronu o energii kinetycznej $E_k = 50\\text{ eV}$:",
    "options": [
      {
        "text": "Dla piłki tenisowej ($m = 0{,}057\\text{ kg}, v = 25\\text{ m/s}$) fala de Broglie'a ma długość $\\lambda \\approx 4{,}6\\cdot 10^{-34}\\text{ m}$ ($\\sim 10^{-19}$ rozmiaru jądra $^{16}\\text{O}$), więc dyfrakcja nie zachodzi.",
        "isCorrect": true
      },
      {
        "text": "Dla elektronu o energii $E_k = 50\\text{ eV}$ długość fali de Broglie'a wynosi $\\lambda \\approx 1{,}7\\text{ Å} = 0{,}17\\text{ nm}$, co odpowiada odległościom w kryształach i umożliwia dyfrakcję na sieci w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Aby elektron miał falę de Broglie'a o tej samej długości $\\lambda = 0{,}17\\text{ nm}$ co foton rentgenowski, energia kinetyczna elektronu ($50\\text{ eV}$) musi być dużo mniejsza od energii fotonu ($7{,}3\\text{ keV}$).",
        "isCorrect": true
      },
      {
        "text": "Nierelatywistyczny elektron o energii kinetycznej $50\\text{ eV}$ ma w próżni dokładnie taką samą długość fali materii de Broglie'a jak foton promieniowania elektromagnetycznego o energii $50\\text{ eV}$ w całej objętości.",
        "isCorrect": false
      }
    ],
    "explanation": "Bardzo ważne porównanie ze slajdu EFW1 s. 22 (i s. 30): elektron o energii kinetycznej zaledwie $E_k = 50\\text{ eV}$ ma już pęd odpowiadający fali de Broglie'a $\\lambda = h/\\sqrt{2m_e E_k} \\approx 0{,}17\\text{ nm} = 1{,}7\\text{ Å}$ (idealnej do dyfrakcji na krysztale niklu w doświadczeniu Davissona-Germera). Zauważ przy tym pułapkę: foton o tej samej długości fali $\\lambda = 0{,}17\\text{ nm}$ ma ten sam pęd $p = h/\\lambda$, ale zupełnie inną energię! Dla fotonu $E_\\gamma = pc \\approx 7{,}3\\text{ keV}$, a dla nierelatywistycznego elektronu $E_k = p^2/(2m_e) = E_\\gamma^2 / (2 m_e c^2) \\approx 50\\text{ eV}$!",
    "id": 485
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie opisują zależność kąta rozproszenia fotonu $\\theta$ i kąta odrzutu elektronu $\\varphi$ oraz zmianę długości fali $\\Delta\\lambda = \\lambda' - \\lambda = \\lambda_C(1 - \\cos\\theta)$ w zjawisku Comptona (EFW1 s. 26–27)?",
    "options": [
      {
        "text": "W zderzeniu ze spoczywającym elektronem foton oddaje mu część energii ($E' \\le E$), więc długość fali rozproszonego fotonu jest ZAWSZE większa (lub dla $\\theta = 0^\\circ$ równa) od początkowej: $\\lambda' \\ge \\lambda$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Dla $\\theta = 0^\\circ$ mamy $\\Delta\\lambda = 0$; dla $\\theta = 90^\\circ$ mamy $\\Delta\\lambda = \\lambda_C \\approx 0{,}0243\\text{ Å}$; a dla $\\theta = 180^\\circ$ ($\\cos 180^\\circ = -1$) maksimum: $\\Delta\\lambda_{\\max} = 2\\lambda_C$.",
        "isCorrect": true
      },
      {
        "text": "Nawet przy czołowym odbiciu fotonu wstecz ($\\theta = 180^\\circ$) foton NIGDY nie oddaje spoczywającemu swobodnemu elektronowi $100\\%$ swojej energii (zawsze pozostaje foton o długości fali $\\lambda' = \\lambda + 2\\lambda_C$).",
        "isCorrect": true
      },
      {
        "text": "Dla kątów rozproszenia z przedziału $90^\\circ < \\theta \\le 180^\\circ$ wartość $\\cos\\theta$ jest ujemna, przez co długość fali rozproszonego fotonu $\\lambda'$ staje się krótsza od początkowej długości fali $\\lambda$ w całej objętości.",
        "isCorrect": false
      }
    ],
    "explanation": "Częsta pułapka rachunkowa ze znakiem cosinusa we wzorze Comptona $\\Delta\\lambda = \\lambda' - \\lambda = \\frac{h}{m_0 c}(1 - \\cos\\theta)$: dla kątów rozwartych ($90^\\circ < \\theta \\le 180^\\circ$) wartość $\\cos\\theta$ jest UJEMNA (np. $\\cos 180^\\circ = -1$), ale we wzorze stoi $(1 - \\cos\\theta)$, więc minus razy minus daje PLUS: $1 - (-1) = 2$! Zatem wyrażenie $(1 - \\cos\\theta)$ przyjmuje wartości z przedziału $[0, 2]$ i nigdy nie jest ujemne ($\\lambda' \\ge \\lambda$). Ponadto $\\lambda' = \\lambda + 2\\lambda_C < \\infty$, co jeszcze raz potwierdza, że swobodny elektron nigdy nie może pochłonąć fotonu w całości!",
    "id": 486
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj dokładnie wyprowadzenie promienia $n$-tej orbity Bohra $r_n = \\frac{4\\pi\\varepsilon_0 \\hbar^2}{m_e e^2} n^2 = a_0 n^2$ oraz prędkości elektronu $v_n$ z dwóch równań na slajdzie wykładowym EFW1 s. 35:",
    "options": [
      {
        "text": "Z postulatu kwantowania momentu pędu $L = m_e v r = n\\hbar$ mamy $v^2 = n^2\\hbar^2/(m_e^2 r^2)$, a z równowagi siły dośrodkowej i kulombowskiej mamy drugie równanie $v^2 = e^2/(4\\pi\\varepsilon_0 m_e r)$ w całej objętości.",
        "isCorrect": true
      },
      {
        "text": "Przyrównując do siebie oba wyrażenia na $v^2$, po skróceniu promienia $r$ otrzymujemy skwantowany promień orbity Bohra $r_n = \\frac{4\\pi\\varepsilon_0 \\hbar^2}{m_e e^2} n^2 = a_0 n^2$ ($a_0 \\approx 0{,}53\\text{ Å}$).",
        "isCorrect": true
      },
      {
        "text": "Warunek kwantowania momentu pędu Bohra $m_e v r_n = n\\hbar$ jest matematycznie równoważny warunkowi de Broglie'a, że na obwodzie orbity mieści się całkowita liczba długości fal elektronu: $2\\pi r_n = n\\lambda$ w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Zgodnie z postulatami modelu Bohra orbitalny moment pędu elektronu na $n$-tej orbicie stacjonarnej rośnie proporcjonalnie do kwadratu głównej liczby kwantowej: $L_n = n^2 \\hbar$, a promień liniowo: $r_n = n a_0$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Na kolokwiach 2023 gr. A i B pytanie nr 3 brzmi: „Wymienić postulaty modelu Bohra. Podać kwantowanie energii elektronu ($E_n$) i promienia orbity ($r_n$)”. Zwróć uwagę na pułapkę: moment pędu w postulacie Bohra zależy od $n$ LINIOWO ($L_n = m_e v_n r_n = n\\hbar$), podczas gdy promień orbity zależy od $n$ KWADRATOWO ($r_n = a_0 n^2$, bo $v_n \\propto 1/n$, więc w iloczynie $v_n r_n \\propto (1/n)\\cdot n^2 = n$). Co więcej, zapisanie $L = mvr = n\\frac{h}{2\\pi}$ po przekształceniu daje $2\\pi r = n\\frac{h}{mv} = n\\lambda$ — dozwolona orbita Bohra to taka, na której obwodzie fala materii de Broglie'a zamyka się w falę stojącą bez wygaszania!",
    "id": 487
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj opis stanu podstawowego atomu wodoru ($n = 1$) w półklasycznym modelu Bohra (EFW1 s. 34–35) oraz w pełnej mechanice kwantowej opartej na równaniu Schrödingera (EFW3 s. 4–8). Które wielkości są w obu modelach takie same, a w którym punkcie model Bohra daje wynik całkowicie BŁĘDNY?",
    "options": [
      {
        "text": "Oba modele dają ten sam wzór na energie $E_n = -13{,}6\\text{ eV}/n^2$, a maksimum radialnego rozkładu prawdopodobieństwa $P_{10}(r) = 4\\pi r^2 |R_{10}(r)|^2$ w stanie $1s$ wypada dokładnie w promieniu Bohra $r = a_0$.",
        "isCorrect": true
      },
      {
        "text": "Kluczowa różnica dotyczy MOMENTU PĘDU w stanie podstawowym ($n = 1$): model Bohra zakładał $L = 1\\hbar$, natomiast z równania Schrödingera dla stanu podstawowego $1s$ ($l = 0$) wynika dokładnie ZEROWY moment pędu $L = 0$.",
        "isCorrect": true
      },
      {
        "text": "W opisie Schrödingera elektron w stanie $1s$ nie krąży po płaskim okręgu o promieniu $a_0$, lecz tworzy trójwymiarową, sferycznie symetryczną chmurę prawdopodobieństwa wokół jądra ($|\\Psi_{100}(r)|^2 \\propto e^{-2r/a_0}$).",
        "isCorrect": true
      },
      {
        "text": "Z rozwiązania równania Schrödingera dla stanu podstawowego atomu wodoru ($1s$) wynika, że orbitalna liczba kwantowa wynosi $l = 1$, a długość wektora orbitalnego momentu pędu wynosi dokładnie $L = \\sqrt{2}\\,\\hbar$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "To jedna z najważniejszych różnic między modelem Bohra a mechaniką kwantową (EFW3 s. 4)! W modelu Bohra w stanie podstawowym ($n=1$) elektron krąży po płaskiej orbicie z momentem pędu $L = n\\hbar = 1\\hbar$ (co dawałoby niezerowy orbitalny moment magnetyczny $\\mu_L = 1\\,\\mu_B$). W pełnej mechanice kwantowej (równanie Schrödingera) dla $n=1$ jedyną dozwoloną wartością liczby orbitalnej jest $l = 0$ (stan $1s$), więc orbitalny moment pędu w stanie podstawowym wynosi $L = \\hbar\\sqrt{l(l+1)} = 0$ (sferycznie symetryczna chmura bez wyróżnionej płaszczyzny obrotu!).",
    "id": 488
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie rozstrzygają właściwości symetrii przestrzennej gęstości prawdopodobieństwa $|\\Psi_{nlm_l}(r,\\theta,\\varphi)|^2$ dla różnych orbitali ($s, p, d, f$) w atomie wodoru (EFW3 s. 6–8, `kolos1.pdf` pyt. 17)?",
    "options": [
      {
        "text": "Pełną symetrię sferyczną (brak zależności od kątów $\\theta$ i $\\varphi$) mają WYŁĄCZNIE stany typu $s$ ($l = 0$: $1s, 2s, 3s, \\dots$), złożone dla $n \\ge 2$ z koncentrycznych kulistych warstw przedzielonych sferami węzłowymi.",
        "isCorrect": true
      },
      {
        "text": "Stany o $l > 0$ (orbitale $p, d, f$) NIE są sferycznie symetryczne, ponieważ ich część kątowa $|Y_{lm_l}(\\theta,\\varphi)|^2$ zależy od kąta $\\theta$ i tworzy kierunkowe bryły (np. dwupłatowe „hantle” dla orbitali $p$).",
        "isCorrect": true
      },
      {
        "text": "Kąt azymutalny $\\varphi$ wchodzi do funkcji własnej $\\Psi_{nlm_l}$ przez czynnik $e^{im_l\\varphi}$, którego moduł wynosi $|e^{im_l\\varphi}|^2 = 1$, więc gęstość $|\\Psi_{nlm_l}|^2$ ma symetrię obrotową wokół osi $z$.",
        "isCorrect": true
      },
      {
        "text": "Z rozwiązania równania Schrödingera wynika, że rozkłady gęstości prawdopodobieństwa wszystkich elektronów w atomie wodoru (zarówno $s$, jak i $p, d, f$) mają pełną symetrię sferyczną niezależnie od liczby $l$ w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "W pytaniu 17 na kolokwium (`kolos1.pdf`) dystraktor E brzmi: „Rozkłady gęstości prawdopodobieństwa wszystkich elektronów mają symetrię sferyczną” — to klasyczna pułapka! Symetrię sferyczną mają TYLKO orbitale $s$ ($l = 0$, np. $1s, 2s, 3s$, jak widać na pięknych przekrojach na slajdzie EFW3 s. 8). Orbitale $p$ ($l=1$), $d$ ($l=2$) oraz $f$ ($l=3$) mają wyraźną zależność kątową od $\\theta$ (stąd kierunkowość wiązań kowalencyjnych w chemii i kryształach atomowych!).",
    "id": 489
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Dlaczego wiązania KOWALENCYJNE (i kryształy atomowe takie jak diament czy krzem) są silnie KIERUNKOWE (sztywne kąty między wiązaniami, twardość, kruchość), natomiast wiązania JONOWE (np. $\\text{NaCl}$) oraz METALICZNE (np. $\\text{Cu, Au}$) są NIEKIERUNKOWE (EFW5 s. 3–5, 8–9)?",
    "options": [
      {
        "text": "W wiązaniu kowalencyjnym atomy dzielą pary elektronów w obszarze przekrywania kierunkowych orbitali walencyjnych (np. czterech wiązań w kierunku naroży czworościanu w diamencie i krzemie), co daje wysoką twardość w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "W wiązaniu jonowym sferyczne jony $+$ i $-$ przyciągają się kulombowsko jednakowo w każdym kierunku, a w metalu jony zanurzone są we wspólnym gazie elektronowym, co odpowiada za plastyczność i kowalność metali w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Kryształy kowalencyjne (atomowe, takie jak diament oraz krzem) są miękkie i plastyczne jak ołów, ponieważ nie posiadają żadnych wiązań kierunkowych między atomami, a za ich spójność odpowiadają siły van der Waalsa.",
        "isCorrect": false
      },
      {
        "text": "W kryształach jonowych ($\\text{NaCl, KCl}$) wiązanie ma charakter ściśle kierunkowy i kowalencyjny, ponieważ każdy kation $\\text{Na}^+$ przyciąga elektrostatycznie wyłącznie jeden wybrany anion $\\text{Cl}^-$ pod kątem $45^\\circ$.",
        "isCorrect": false
      }
    ],
    "explanation": "Slajdy EFW5 s. 8–9 wyraźnie przeciwstawiają te cechy: w kryształach jonowych ($\\text{NaCl, KCl}$) wiązanie elektrostatyczne jest **niekierunkowe** (każdy jon otacza się jak największą liczbą jonów przeciwnego znaku, gęste upakowanie kulek). W kryształach kowalentnych/atomowych ($\\text{Si, Ge}$, diament) wiązania są **kierunkowe** (pary wspólnych elektronów w określonych kierunkach w przestrzeni), co wyznacza kształt sieci i sprawia, że są one bardzo twarde i niepodatne na odkształcenia plastyczne.",
    "id": 490
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj strukturę pasmową METALU (przewodnika) w dwóch możliwych wariantach przedstawionych na wykładzie i w literaturze (EFW5 s. 14). Dlaczego nie tylko litowce ($\\text{Li, Na, K}$ o nieparzystej liczbie elektronów i jednym elektronie $ns^1$), ale również berylowce ($\\text{Be, Mg, Ca}$ o parzystej liczbie elektronów i zapełnionej podpowłoce atomowej $ns^2$) są dobrymi metalami?",
    "options": [
      {
        "text": "W metalach alkalicznych ($ns^1$) pasmo walencyjne utworzone z $N$ orbitali $s$ (mieszczące $2N$ elektronów) jest zapełnione tylko do połowy ($N$ elektronów), więc tuż nad poziomem Fermiego $E_F$ są wolne stany.",
        "isCorrect": true
      },
      {
        "text": "W berylowcach ($ns^2$) pasmo utworzone z orbitali $ns$ rozszerza się w krysztale tak bardzo, że PRZEKRYWA SIĘ (nakłada energetycznie) z pustym pasmem $np$, co daje metaliczne przewodnictwo bez przerwy zabronionej.",
        "isCorrect": true
      },
      {
        "text": "W obu przypadkach w metalu brak jest przerwy energetycznej oddzielającej najwyższe stany zajęte ($E_F$) od najniższych stanów wolnych, dlatego nawet dowolnie słabe pole elektryczne wywołuje uporządkowany prąd.",
        "isCorrect": true
      },
      {
        "text": "Metale ziem alkalicznych (berylowce: $\\text{Be, Mg, Ca}$) są w temperaturze pokojowej doskonałymi izolatorami o przerwie energetycznej $E_g = 10\\text{ eV}$, ponieważ mają parzystą liczbę elektronów walencyjnych $ns^2$.",
        "isCorrect": false
      }
    ],
    "explanation": "Na slajdzie EFW5 s. 14 napisano: „W metalu pasmo przewodnictwa i walencyjne przekrywają się — elektrony mogą poruszać się swobodnie, również pod wpływem zewnętrznego pola elektrycznego”. To właśnie przekrywanie się pasm (np. pasma $s$ i pasma $p$) wyjaśnia, dlaczego pierwiastki grupy 2 (metale ziem alkalicznych, $ns^2$, EFW3 s. 17) oraz wiele innych metali o parzystej liczbie elektronów ma dobre przewodnictwo metaliczne zamiast być izolatorami!",
    "id": 491
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie opisują naturę „dziury” w paśmie walencyjnym półprzewodnika oraz udział elektronów i dziur w przewodzeniu prądu w półprzewodniku samoistnym, typu $n$ oraz typu $p$ (EFW5 s. 14–16)?",
    "options": [
      {
        "text": "Pełne pasmo walencyjne nie przewodzi prądu; gdy jednak jeden elektron opuści to pasmo, ruch pozostałych elektronów w paśmie walencyjnym odpowiada ruchowi pojedynczego nośnika o ładunku DODATNIM $+e$ — dziury w każdym atomie.",
        "isCorrect": true
      },
      {
        "text": "W polu elektrycznym $\\vec{E}$ elektrony w paśmie przewodnictwa dryfują przeciwnie do $\\vec{E}$, a dziury w paśmie walencyjnym zgodnie z $\\vec{E}$, lecz OBA strumienie dają prąd o tym samym zwrocie (ich wkłady się SUMUJĄ).",
        "isCorrect": true
      },
      {
        "text": "W półprzewodniku samoistnym koncentracje elektronów i dziur są równe ($n = p = n_i$), w domieszkowanym typu $n$ większość stanowią elektrony ($n \\gg p$), a w domieszkowanym typu $p$ większość stanowią dziury ($p \\gg n$).",
        "isCorrect": true
      },
      {
        "text": "Dziura w paśmie walencyjnym półprzewodnika typu $p$ jest relatywistyczną antycząstką elektronu (pozytonem $e^+$) wyemitowaną bezpośrednio z jądra atomu krzemu w wyniku jądrowego rozpadu promieniotwórczego $\\beta^+$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Warto pamiętać: dziura w półprzewodniku to NIE pozyton z fizyki jądrowej, lecz kwazicząstka opisująca brak elektronu (nieobsadzony stan kwantowy) w prawie pełnym paśmie walencyjnym (EFW5 s. 14–15). Ponieważ dziura zachowuje się jak ładunek $+e$ poruszający się zgodnie z polem $\\vec{E}$, a elektron w paśmie przewodnictwa ma ładunek $-e$ i porusza się przeciwnie do pola $\\vec{E}$, prądy obu rodzajów nośników mają TEN SAM zwrot i dodają się: $j = (n\\mu_n + p\\mu_p)eE$.",
    "id": 492
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj dokładnie przykłady izomerów jądrowych (długożyciowych stanów metastabilnych jąder oznaczanych literą „m”) podane na slajdzie wykładowym EFW6 s. 13: $^{210\\text{m}}\\text{Bi}$, $^{93\\text{m}}\\text{Nb}$ oraz $^{99\\text{m}}\\text{Tc}$. Które informacje z tego slajdu są prawdziwe?",
    "options": [
      {
        "text": "Izomer technetu $^{99\\text{m}}\\text{Tc}$ ($t_{1/2} = 6\\text{ h}$) przechodzi do stanu podstawowego emitując czysty foton $\\gamma$ o energii $140\\text{ keV}$, dzięki czemu służy jako znacznik w scyntygrafii medycznej w tym procesie.",
        "isCorrect": true
      },
      {
        "text": "Izomer bizmutu $^{210\\text{m}}\\text{Bi}$ ($t_{1/2} = 3\\cdot 10^6\\text{ lat}$) ma bardzo wysoki spin $S = 9$ wobec niższych stanów $S = 0, 1$, co blokuje emisję fotonu $\\gamma$ i wymusza rozpad tego stanu przez emisję $\\alpha$.",
        "isCorrect": true
      },
      {
        "text": "Izomer niobu $^{93\\text{m}}\\text{Nb}$ jest długożyciowym jądrowym stanem metastabilnym o czasie połowicznego rozpadu $t_{1/2} = 13{,}6\\text{ lat}$, który przechodzi do stanu podstawowego przez emisję fotonu $\\gamma$ ($30\\text{ keV}$).",
        "isCorrect": true
      },
      {
        "text": "Wszystkie kwantowe stany wzbudzone jąder atomowych rozpadają się zawsze w czasie krótszym niż $10^{-15}\\text{ s}$ i żaden wzbudzony izomer jądrowy nie może nigdy ulec rozpadowi alfa ani znaleźć zastosowania w medycynie w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Slajd EFW6 s. 13 podaje bardzo ciekawy wyjątek: zazwyczaj wzbudzone jądro oddaje energię przez emisję fotonu $\\gamma$ (jak $^{99\\text{m}}\\text{Tc}$ o $t_{1/2} = 6\\text{ h}$, $E_\\gamma = 140\\text{ keV}$ lub $^{93\\text{m}}\\text{Nb}$ o $t_{1/2} = 13{,}6\\text{ lat}$, $E_\\gamma = 30\\text{ keV}$). Jednak w izomerze $^{210\\text{m}}\\text{Bi}$ ($t_{1/2} = 3\\cdot 10^6\\text{ lat}$) stan wzbudzony ma spin $S = 9$, a niższe stany jądra mają $S = 0$ lub $1$ — emisja pojedynczego fotonu $\\gamma$ wymagająca zmiany spinu o $\\Delta S = 8$ lub $9$ jest tak silnie zakazana, że $\\gamma$ nie występuje i wzbudzone jądro rozpada się drogą rozpadu $\\alpha$!",
    "id": 493
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj metody obrazowania medycznego i terapii omawiane w różnych częściach wykładu: pozytonową tomografię emisyjną (PET; EFW1 s. 29), scyntygrafię izotopową ($^{99\\text{m}}\\text{Tc}$; EFW6 s. 13 i 20), tomografię rezonansu magnetycznego (MRI; EFW5 s. 26) oraz brachyterapię (EFW6 s. 20):",
    "options": [
      {
        "text": "W badaniu PET pacjentowi podaje się znacznik emitujący pozytony ($\\beta^+$), a skaner rejestruje w koincydencji pary fotonów ($2 \\times 511\\text{ keV}$) pochodzące z ANIHILACJI pozytonów z elektronami w tkankach.",
        "isCorrect": true
      },
      {
        "text": "W scyntygrafii stosuje się izomer $^{99\\text{m}}\\text{Tc}$ emitujący fotony $\\gamma$ ($140\\text{ keV}$), a w brachyterapii raka prostaty wprowadza się źródła $\\gamma$ ($^{125}\\text{I}, {}^{103}\\text{Pd}, {}^{131}\\text{Cs}$).",
        "isCorrect": true
      },
      {
        "text": "Skaner MRI (rezonans magnetyczny) NIE używa promieniotwórczości ani promieni X/$\\gamma$, lecz silne pole magnetyczne z cewek NADPRZEWODZĄCYCH II rodzaju oraz fale radiowe oddziałujące z momentami magnetycznymi jąder.",
        "isCorrect": true
      },
      {
        "text": "W tomografii rezonansu magnetycznego (MRI) obraz diagnostyczny uzyskuje się dzięki kontrolowanej reakcji łańcuchowej rozszczepienia jąder uranu $^{235}\\text{U}$ wstrzykiwanych bezpośrednio do krwiobiegu pacjenta w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Zestawienie zastosowań medycznych z trzech wykładów (EFW1, EFW5, EFW6): 1) PET = anihilacja par $e^+e^- \\to 2\\gamma$ (EFW1 s. 29), 2) MRI = elektromagnesy nadprzewodzące i jądrowy rezonans magnetyczny bez promieniowania jonizującego (EFW5 s. 26), 3) scyntygrafia = izomer jądrowy $^{99\\text{m}}\\text{Tc}$ emitujący $\\gamma$ $140\\text{ keV}$ (EFW6 s. 13 i 20), 4) brachyterapia = lokalne naświetlanie guza emiterami $\\gamma$: $^{125}\\text{I}, {}^{103}\\text{Pd}, {}^{131}\\text{Cs}$ (EFW6 s. 20).",
    "id": 494
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Które ze stwierdzeń poprawnie opisują trzy historyczne problemy fizyki klasycznej z końca XIX wieku i przyporządkowują każdemu z nich dokładne doświadczenie lub teorię, która go rozwiązała (EFW1 s. 6)?",
    "options": [
      {
        "text": "Problem 1 (w czym rozchodzi się fala EM — hipoteza eteru): rozwiązany przez negatywny wynik doświadczenia Michelsona-Morleya (wykazujący brak eteru!) oraz Szczególną Teorię Względności Einsteina (1905 r.).",
        "isCorrect": true
      },
      {
        "text": "Problem 2 (zmiana postaci równań Maxwella przy ruchu źródła pod działaniem transformacji Galileusza): rozwiązany przez zastąpienie jej transformacją Lorentza w STW Einsteina (kontrakcja przestrzeni, dylatacja czasu).",
        "isCorrect": true
      },
      {
        "text": "Problem 3 (katastrofa w nadfiolecie we wzorze Rayleigha-Jeansa dla promieniowania ciała doskonale czarnego): rozwiązany przez hipotezę kwantowania energii oscylatorów Maxa Plancka ($E_n = nh\\nu$, 1900 r.).",
        "isCorrect": true
      },
      {
        "text": "Wszystkie trzy główne problemy kryzysu fizyki klasycznej z końca XIX wieku zostały w pełni rozwiązane przez klasyczny model Drudego gazu elektronowego w metalach oraz klasyczną zasadę ekwipartycji energii w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Schemat blokowy na slajdzie EFW1 s. 6 („Kwestie wymagające wyjaśnienia”) porządkuje dokładnie te trzy punkty: dwa pierwsze (problem eteru + niezgodność równań Maxwella z transformacją Galileusza) doprowadziły przez doświadczenie Michelsona-Morleya i transformację Lorentza do Szczególnej Teorii Względności Einsteina, natomiast trzeci (katastrofa w nadfiolecie dla ciała doskonale czarnego) doprowadził do teorii kwantowania Plancka i narodzin mechaniki kwantowej.",
    "id": 495
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "W jaki sposób zasada nieoznaczoności Heisenberga $\\Delta x \\cdot \\Delta p_x \\ge \\hbar/2$ tłumaczy fakt, że elektron przyciągany przez dodatnie jądro atomowe nie spada na jądro i nie zatrzymuje się w punkcie $r = 0$, gdzie energia potencjalna Coulomba $V(r) = -e^2/(4\\pi\\varepsilon_0 r)$ osiąga $-\\infty$?",
    "options": [
      {
        "text": "Ściśnięcie elektronu do małego promienia $\\Delta r \\to 0$ wokół jądra wymusza z zasady nieoznaczoności duży rozrzut pędu $\\Delta p \\sim \\hbar / \\Delta r$, a więc wzrost energii kinetycznej $E_k \\propto 1/(\\Delta r)^2$.",
        "isCorrect": true
      },
      {
        "text": "Ponieważ przy $\\Delta r \\to 0$ dodatnia energia kinetyczna z nieoznaczoności pędu rośnie jak $+1/(\\Delta r)^2$, czyli szybciej niż maleje potencjał Coulomba ($-1/\\Delta r$), suma $E_k + E_p$ ma minimum przy $r \\approx a_0$.",
        "isCorrect": true
      },
      {
        "text": "Z tego samego powodu znacznie cięższy nukleon ($m_p \\approx 1836\\,m_e$) może być zlokalizowany w dużo mniejszym obszarze jądra atomowego ($R \\sim 10^{-15}\\text{ m}$) przy energii kinetycznej rzędu kilkudziesięciu $\\text{MeV}$.",
        "isCorrect": true
      },
      {
        "text": "Zasada nieoznaczoności Heisenberga przewiduje, że przy zmniejszaniu promienia lokalizacji elektronu $\\Delta r \\to 0$ wokół jądra jego nieoznaczoność pędu oraz energia kinetyczna również dążą monotonicznie do zera w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "To jedno z najgłębszych zastosowań zasady nieoznaczoności Heisenberga (EFW2 s. 8–9): dlaczego atomy mają rozmiar $\\sim 10^{-10}\\text{ m}$ i nie zapadają się pod wpływem przyciągania Coulomba? Bo lokalizacja elektronu w promieniu $r$ kosztuje energię kinetyczną $E_k \\sim \\frac{\\hbar^2}{2m_e r^2}$, podczas gdy zysk z energii potencjalnej Coulomba to $E_p = -\\frac{e^2}{4\\pi\\varepsilon_0 r}$. Szukając minimum sumy $E(r) = \\frac{\\hbar^2}{2m_e r^2} - \\frac{e^2}{4\\pi\\varepsilon_0 r}$ względem $r$ ($dE/dr = 0$), otrzymujemy dokładnie promień Bohra $r_{\\min} = \\frac{4\\pi\\varepsilon_0\\hbar^2}{m_e e^2} = a_0$ oraz energię stanu podstawowego $E_{\\min} = -13{,}6\\text{ eV}$!",
    "id": 496
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Porównaj zachowanie cząstki w czterech różnych potencjałach $V(x)$ omawianych na wykładzie: kiedy widmo dozwolonych energii $E$ cząstki jest DYSKRETNE (skwantowane), a kiedy jest CIĄGŁE (EFW1–EFW3)?",
    "options": [
      {
        "text": "Dyskretne (skwantowane) poziomy energii powstają zawsze wtedy, gdy cząstka jest w STANIE ZWIĄZANYM (ruch ograniczony barierami potencjału, fala stojąca): w studni potencjału, oscylatorze i dla $E < 0$ w atomie wodoru.",
        "isCorrect": true
      },
      {
        "text": "Ciągłe widmo energii występuje wtedy, gdy cząstka NIE jest związana i jej ruch nie jest ograniczony z obu stron: dla cząstki swobodnej ($V = 0$), przy pojedynczej barierze potencjału oraz dla elektronu o $E > 0$ po jonizacji.",
        "isCorrect": true
      },
      {
        "text": "W mechanice kwantowej energia każdej cząstki w każdym układzie fizycznym jest zawsze dyskretna, dlatego swobodny elektron poruszający się w próżni może mieć wyłącznie energie będące wielokrotnością $13{,}6\\text{ eV}$ w tym procesie.",
        "isCorrect": false
      },
      {
        "text": "W jednowymiarowej nieskończonej studni potencjału o szerokości $L$ widmo dozwolonych energii cząstki jest w pełni ciągłe od $E = 0$ do $E = \\infty$, ponieważ wewnątrz studni potencjał wynosi dokładnie $V = 0$ w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "Bardzo ważne uogólnienie z wykładów EFW1–EFW3 (i pułapka z pytania kolokwialnego o równanie Schrödingera): kwantowanie (dyskretność) energii nie bierze się z samego równania Schrödingera, lecz z WARUNKÓW BRZEGOWYCH nakładanych na funkcję falową w stanach związanych (ograniczonych w przestrzeni, jak fala stojąca na strunie: $\\psi(0)=\\psi(L)=0$ w studni potencjału lub $\\psi(r\\to\\infty)\\to 0$ dla $E<0$ w atomie). Gdy ruch nie jest ograniczony (cząstka swobodna $V=0$ lub elektron padający na barierę potencjału), warunki brzegowe są spełnione dla każdego dodatniego $k = \\sqrt{2mE}/\\hbar$, więc widmo energii $E > 0$ jest całkowicie CIĄGŁE!",
    "id": 497
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Sprawdź podchwytliwe zależności liczbowe dla promienia jądra $R = r_0 A^{1/3}$ ($r_0 = 1{,}2\\text{ fm}$), pola przekroju jądra $\\pi R^2$, objętości jądra $V = \\frac{4}{3}\\pi R^3$ oraz energii kulombowskiej $\\propto Z^2 / R$ przy zmianie liczby masowej $A$ (EFW6 s. 2–5):",
    "options": [
      {
        "text": "Gdy liczba masowa $A$ rośnie $8$-krotnie (np. z $A_1 = 27$ do $A_2 = 216$), promień jądra $R = r_0 A^{1/3}$ rośnie tylko $2$-krotnie, pole przekroju $\\propto A^{2/3}$ rośnie $4$-krotnie, a objętość $V \\propto A$ rośnie $8$-krotnie.",
        "isCorrect": true
      },
      {
        "text": "We wzorze kroplowym von Weizsäckera energia powierzchniowa jądra jest proporcjonalna do pola powierzchni sfery $4\\pi R^2 \\propto A^{2/3}$, natomiast energia odpychania kulombowskiego $\\propto Z(Z-1)/R$ skaluje się jak $A^{-1/3}$.",
        "isCorrect": true
      },
      {
        "text": "Nawet dla najcięższego naturalnego jądra uranu $^{238}\\text{U}$ ($\\sqrt[3]{238} \\approx 6{,}2$) jego promień ($R \\approx 7{,}4\\text{ fm}$) jest tylko około sześć razy większy od stałej $r_0 = 1{,}2\\text{ fm}$, a gęstość pozostaje stała.",
        "isCorrect": true
      },
      {
        "text": "Promień jądra uranu $^{238}_{92}\\text{U}$ jest dokładnie $238$ razy większy od promienia pojedynczego nukleonu $r_0$, ponieważ promień każdego jądra atomowego rośnie liniowo z liczbą masową $A$, a objętość rośnie jak $A^3$ w tym procesie.",
        "isCorrect": false
      }
    ],
    "explanation": "Klasyczna pułapka rachunkowa z fizyki jądrowej (EFW6 s. 2 i 4): promień jądra rośnie z liczbą masową bardzo wolno — jak pierwiastek SZEŚCIENNY $R = r_0 \\sqrt[3]{A}$! Dlatego nawet dla najcięższego jądra uranu ($A = 238$) mamy $\\sqrt[3]{238} \\approx 6{,}2$, więc promień jądra uranu ($R \\approx 7{,}4\\text{ fm}$) jest tylko ok. $6$ razy większy od promienia pojedynczego nukleonu ($r_0 = 1{,}2\\text{ fm}$), a nie $238$ razy większy! To właśnie z $R \\propto A^{1/3}$ wynikają wszystkie potęgi w modelu kroplowym Weizsäckera: objętość $R^3 \\propto A$, powierzchnia $R^2 \\propto A^{2/3}$ oraz energia Coulomba $1/R \\propto A^{-1/3}$.",
    "id": 498
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Przeanalizuj dokładnie zachowanie elektronu w doświadczeniu z podwójną szczeliną (EFW1 s. 31 oraz EFW2 s. 10), gdy wysyłamy elektrony pojedynczo (jeden po drugim) oraz gdy próbujemy za pomocą detektora przy szczelinach sprawdzić, przez którą dokładnie szczelinę przeszedł każdy elektron:",
    "options": [
      {
        "text": "Gdy nie sprawdzamy, przez którą szczelinę leci elektron, funkcja falowa każdego pojedynczego elektronu przechodzi przez OBIE szczeliny i interferuje sama ze sobą, tworząc po wielu trafieniach prążki interferencyjne.",
        "isCorrect": true
      },
      {
        "text": "Gdy przy szczelinach umieścimy detektor ustalający, przez którą szczelinę przeszedł elektron (pomiar położenia), pomiar niszczy superpozycję i prążki interferencyjne ZNIKAJĄ (zgodnie z zasadą komplementarności Bohra).",
        "isCorrect": true
      },
      {
        "text": "Obraz prążków interferencyjnych dla wiązki elektronów powstaje wyłącznie wtedy, gdy przez obie szczeliny przelatują w tej samej chwili dwa różne elektrony i odpychają się od siebie w locie siłą elektrostatyczną.",
        "isCorrect": false
      },
      {
        "text": "Zasada komplementarności Nielsa Bohra pozwala w jednym i tym samym pomiarze zaobserwować jednocześnie pełny obraz prążków interferencyjnych na ekranie oraz dokładną trajektorię elektronu przez jedną wybraną szczelinę.",
        "isCorrect": false
      }
    ],
    "explanation": "To kwintesencja dualizmu korpuskularno-falowego i zasady komplementarności Bohra (EFW1 s. 31, EFW2 s. 10): prążki interferencyjne na ekranie za dwiema szczelinami powstają nawet wtedy, gdy w aparaturze w każdej chwili znajduje się tylko JEDEN elektron (każdy elektron interferuje sam ze sobą jako fala prawdopodobieństwa $\\Psi = \\psi_1 + \\psi_2$, $|\\Psi|^2 = |\\psi_1|^2 + |\\psi_2|^2 + 2\\text{Re}(\\psi_1^*\\psi_2)$). Jeżeli jednak wykonamy pomiar „przez którą szczelinę przeszedł elektron?” (aspekt korpuskularny), redukujemy funkcję falową do jednej szczeliny (znika człon interferencyjny $2\\text{Re}(\\psi_1^*\\psi_2)$) i aspekt falowy (prążki) zanika!",
    "id": 499
  },
  {
    "category": "7. Pytania podchwytliwe i pułapki z wykładu oraz kolokwiów (Hardcore)",
    "text": "Wielkie podsumowanie pułapek ze wszystkich 6 wykładów EFW: które z poniższych zestawień „częsty błąd studencki vs prawda fizyczna z wykładu” są całkowicie poprawne?",
    "options": [
      {
        "text": "Promienie X powstają przy hamowaniu elektronów na ANODZIE (nie katodzie); we wzorze $E_k = h\\nu - W$ symbol $E_k$ to energia kinetyczna fotoelektronu (nie fotonu); a wzór Comptona daje ZMIANĘ długości fali $\\Delta\\lambda$.",
        "isCorrect": true
      },
      {
        "text": "W atomie wodoru $E_n = -13{,}6\\text{ eV}/n^2$ zależy tylko od $n$ (z kwadratem w mianowniku), w studni potencjału $E_n \\propto n^2/L^2$ rośnie z $n^2$, a dla orbitali $s$ ($l=0$) gęstość $|\\psi(0)|^2$ w jądrze jest NIEZEROWA.",
        "isCorrect": true
      },
      {
        "text": "Moment magnetyczny elektronu ($\\sim 1\\,\\mu_B$) jest ok. $658$ razy WIĘKSZY niż protonu ($2{,}79\\,\\mu_N$); swobodny neutron rozpada się $\\beta^-$ ($m_n > m_p$); a czwarty stabilny nuklid nieparzysto-nieparzysty to $^{10}_5\\text{B}$.",
        "isCorrect": true
      },
      {
        "text": "W reaktorze jądrowym pręty kontrolne z kadmu służą do spowalniania prędkich neutronów do energii termicznych, natomiast moderator z wody lub grafitu służy do całkowitego pochłaniania neutronów i wygaszania reaktora w każdym atomie.",
        "isCorrect": false
      }
    ],
    "explanation": "To pytanie zbiera najważniejsze pułapki z całej ściągi `EFW.md`, wszystkich slajdów `EFW1`–`EFW6` oraz wszystkich arkuszy kolokwiów: 1) lampa RTG = hamowanie na anodzie; efekt fotoelektryczny = $E_k$ elektronu; Compton = $\\Delta\\lambda$; 2) wodór $E_n = -E_0/n^2$ (tylko od $n$), studnia $E_n \\propto n^2/L^2$, w jądrze $|\\psi_{ns}(0)|^2 \\ne 0$; 3) $\\mu_e \\gg \\mu_p$, $m_n > m_p$ (neutron niestabilny $\\beta^-$), stabilne nieparzysto-nieparzyste to $^2_1\\text{H}, ^6_3\\text{Li}, ^{10}_5\\text{B}, ^{14}_7\\text{N}$; 4) w reaktorze MODERATOR spowalnia neutrony, a PRĘTY KONTROLNE je pochłaniają (nigdy odwrotnie!).",
    "id": 500
  }
];
