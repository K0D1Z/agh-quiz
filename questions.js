// Baza pytań — Metody Numeryczne (AGH)
// Struktura kategorii:
// 1. "Pytania z kolokwiów" — dosłowne pytania ze wszystkich archiwalnych kolokwiów i kartkówek
// 2. "Pytania od studentów" — 33 pytania zaproponowane przez studentów (oczyszczone i uzupełnione o wyjaśnienia)
// 3. "Pytania autorskie" — 264 pytania (w tym 40 dedykowanych Wykładowi 9: teoria + styl kolokwium)

const QUIZ_CATEGORIES = [
  "Pytania z kolokwiów",
  "Pytania od studentów",
  "Pytania autorskie"
];

const questionDatabase = [
  // =========================================================================
  // ŹRÓDŁO 1: NAJWAŻNIEJSZY KOLOS z ostatniego roku (45 pytań UPEL)
  // =========================================================================
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Liczby dualne są jednym ze sposobów implementacji",
    options: [
      { text: "metod różniczkowania numerycznego.", isCorrect: false },
      { text: "metod różniczkowania symbolicznego.", isCorrect: false },
      { text: "metod różniczkowania za pomocą ilorazów różnicowych.", isCorrect: false },
      { text: "metody różniczkowania automatycznego w przód.", isCorrect: true }
    ],
    explanation: "Liczby dualne postaci $a + b\\varepsilon$ (gdzie $\\varepsilon^2 = 0$) pozwalają jednocześnie propagować wartość funkcji i jej pochodną: $f(a + b\\varepsilon) = f(a) + f'(a)b\\varepsilon$. To klasyczna implementacja różniczkowania automatycznego w przód (forward-mode AD), bez błędu obcięcia typowego dla ilorazów różnicowych."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Jednym z wektorów własnych macierzy $A = \\begin{bmatrix} 2 & 0 & 0 \\\\ 0 & 0 & -4 \\\\ 0 & -1 & 0 \\end{bmatrix}$ jest wektor $v_1 = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\end{bmatrix}$. Wartość własna $\\lambda_1$ odpowiadająca temu wektorowi jest równa",
    options: [
      { text: "$1$", isCorrect: false },
      { text: "$-1$", isCorrect: false },
      { text: "Żadna spośród wymienionych.", isCorrect: false },
      { text: "$2$", isCorrect: true }
    ],
    explanation: "Z definicji $Av_1 = \\lambda_1 v_1$. Mnożenie macierzy $A$ przez wektor $[1, 0, 0]^T$ po prostu wybiera pierwszą kolumnę macierzy $A$, czyli $[2, 0, 0]^T = 2 \\cdot v_1$, więc $\\lambda_1 = 2$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Zaznacz prawidłowe wnioski z twierdzenia Gerszgorina.",
    options: [
      { text: "Błąd przybliżenia położenia wartości własnych na płaszczyźnie zespolonej jest tym mniejszy, im moduł jednej wartości własnej mocniej dominuje nad pozostałymi.", isCorrect: false },
      { text: "Błąd przybliżenia położenia wartości własnych na płaszczyźnie zespolonej jest tym mniejszy, im macierz jest mocniej zdominowana przekątniowo.", isCorrect: true },
      { text: "Załóżmy, że macierz ma wartości własne $|\\lambda_1| > |\\lambda_2| > |\\lambda_3|$. Informacja o przybliżonym położeniu wartości własnych umożliwia (po przesunięciu widma macierzy) obliczenie $\\lambda_2$ odwrotną metodą potęgową.", isCorrect: true },
      { text: "Załóżmy, że macierz ma wartości własne $|\\lambda_1| > |\\lambda_2| > |\\lambda_3|$. Informacja o przybliżonym położeniu wartości własnych umożliwia (po przesunięciu widma macierzy) obliczenie $\\lambda_2$ metodą potęgową.", isCorrect: false },
      { text: "Wartości własne macierzy diagonalnej są równe elementom leżącym na głównej przekątnej.", isCorrect: true }
    ],
    explanation: "Koła Gerszgorina mają środki w elementach przekątnej $a_{ii}$ i promienie równe sumie modułów elementów pozaprzekątnych. Im mniejsze elementy poza przekątną (silniejsza dominacja przekątniowa), tym mniejsze promienie kół; dla macierzy diagonalnej promienie wynoszą $0$, więc $\\lambda_i = a_{ii}$. Przybliżenie $\\lambda_2$ pozwala użyć przesunięcia widma $q \\approx \\lambda_2$ w odwrotnej metodzie potęgowej (która szuka wartości najbliższej $q$), ale zwykła metoda potęgowa szuka wartości najdalszej od $q$, więc środkowej $\\lambda_2$ nie wyznaczy."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Wybierz prawdziwe stwierdzenia dotyczące metod różniczkowania symbolicznego",
    options: [
      { text: "dają gorsze wyniki niż różniczkowanie automatyczne.", isCorrect: false },
      { text: "cechuje je niewielka złożoność obliczeniowa.", isCorrect: false },
      { text: "dają najbardziej dokładne wyniki.", isCorrect: true },
      { text: "cechuje je duża złożoność obliczeniowa.", isCorrect: true }
    ],
    explanation: "Różniczkowanie symboliczne wyznacza dokładny wzór analityczny pochodnej, więc daje najdokładniejsze wyniki. Jednak dla złożonych wyrażeń prowadzi do gwałtownego rozrostu wyrażeń (expression swell), przez co ma dużą złożoność obliczeniową i pamięciową."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Rozwiązywanie nieosobliwego układu równań. Po przekształceniu (metodą rozkładu QR) układu równań $Ax = b$ do postaci $QRx = b$, aby wyznaczyć rozwiązanie $x$ wystarczy tylko",
    options: [
      { text: "wykonać tylko algorytm podstawiania wstecz.", isCorrect: false },
      { text: "wykonać dwa etapy: podstawiania wstecz, a później podstawiania w przód.", isCorrect: false },
      { text: "pomnożyć obie strony równania lewostronnie przez $Q^T$, a następnie rozwiązać powstały układ równań metodą podstawiania wstecz.", isCorrect: true },
      { text: "najpierw wykonać podstawiania wstecz, a potem pomnożyć obie strony równania przez $Q^T$.", isCorrect: false },
      { text: "rozwiązać układ równań $Qy = b$, a później, metodą podstawiania wstecz, rozwiązać układ równań z macierzą trójkątną $Rx = y$.", isCorrect: true }
    ],
    explanation: "Ponieważ $Q$ jest macierzą ortogonalną ($Q^{-1} = Q^T$), równanie $QRx = b$ równoważnie przekształcamy do $Rx = Q^T b$ (czyli rozwiązanie $Qy = b$ to właśnie $y = Q^T b$). Macierz $R$ jest górnotrójkątna, więc $Rx = y$ rozwiązujemy podstawianiem wstecz."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Algorytm bisekcji dla obliczania miejsca zerowego funkcji $f(x)$ rozpoczęto od wyznaczenia przedziału $(a, b)$, w którym jest miejsce zerowe. $h = b - a$ jest długością tego przedziału. Wybierz wszystkie poprawne:",
    options: [
      { text: "Po drugiej iteracji został wyznaczony przedział $(c, d)$, w którym jest miejsce zerowe. Dla każdej funkcji $f(x)$ będą prawdziwe nierówności $a < c$ i $d < b$.", isCorrect: false },
      { text: "Minimalny błąd bezwzględny z jakim można wyznaczyć miejsce zerowe po pierwszej iteracji jest równy $0$.", isCorrect: true },
      { text: "Minimalny błąd bezwzględny z jakim można wyznaczyć miejsce zerowe po pierwszej iteracji jest równy $h/2$.", isCorrect: false },
      { text: "Po 10 iteracjach długość najkrótszego wyznaczonego przedziału, w którym jest miejsce zerowe jest równa $\\frac{h}{2^{10}}$.", isCorrect: true }
    ],
    explanation: "W bisekcji w każdej iteracji długość przedziału maleje dokładnie 2-krotnie, więc po 10 iteracjach wynosi $h/2^{10}$. Jeśli miejsce zerowe leży dokładnie w środku przedziału, błąd po 1. iteracji wynosi $0$ (minimalny błąd = $0$, natomiast $h/2$ to błąd maksymalny przy niefortunnym położeniu zera). Jeśli w obu pierwszych iteracjach wybierzemy np. lewą połówkę, lewy koniec pozostanie równy $a$ ($c = a$, nie $a < c$)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Macierze $U, \\Sigma, V$ rozkładu SVD macierzy (rozkładu według wartości szczególnych) są macierzami przekształceń elementarnych",
    options: [
      { text: "jednokładności (skalowania) i translacji (przesunięcia).", isCorrect: false },
      { text: "obrotów i skalowania (jednokładności).", isCorrect: true },
      { text: "obrotu, jednokładności (skalowania) i translacji (przesunięcia).", isCorrect: false },
      { text: "obrotu i translacji (przesunięcia).", isCorrect: false }
    ],
    explanation: "Przekształcenie liniowe $y = Ax = U\\Sigma V^T x$ nie zawiera translacji (zawsze $A \\cdot 0 = 0$). Ortogonalne macierze $V^T$ i $U$ odpowiadają za obroty (ew. z odbiciem), a diagonalna macierz $\\Sigma$ za skalowanie wzdłuż osi."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Wartości szczególne macierzy $A$ to",
    options: [
      { text: "pierwiastki wartości własnych macierzy $A^T A$ oraz $AA^T$.", isCorrect: true },
      { text: "wartości znajdujące się na przekątnej macierzy $\\Sigma$ z rozkładu SVD.", isCorrect: true },
      { text: "elementy wektorów osobliwych.", isCorrect: false },
      { text: "wartości obliczane w rozkładzie QR.", isCorrect: false },
      { text: "promienie spektralne widm lewo- i prawostronnych macierzy wektorów osobliwych.", isCorrect: false }
    ],
    explanation: "Z rozkładu $A = U\\Sigma V^T$ wynika $A^T A = V\\Sigma^2 V^T$ oraz $AA^T = U\\Sigma^2 U^T$, zatem wartości szczególne $\\sigma_i$ leżą na przekątnej $\\Sigma$ i są pierwiastkami wartości własnych macierzy $A^T A$ i $AA^T$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Gdy $m > n > 1$ to dla dwóch niezerowych, pionowych (kolumnowych) wektorów $\\mathbf{a} = \\begin{bmatrix} a_1 \\\\ a_2 \\\\ \\vdots \\\\ a_m \\end{bmatrix}$ i $\\mathbf{b} = \\begin{bmatrix} b_1 \\\\ b_2 \\\\ \\vdots \\\\ b_n \\end{bmatrix}$ możemy obliczyć iloczyn. Wybierz wszystkie poprawne:",
    options: [
      { text: "$\\mathbf{c} = \\mathbf{a}^T \\mathbf{b}$ i $\\mathbf{c}$ jest liczbą (iloczynem skalarnym).", isCorrect: false },
      { text: "$\\mathbf{c} = \\mathbf{a}\\mathbf{b}^T$ i $\\mathbf{c}$ jest macierzą o wymiarach $m \\times n$.", isCorrect: true },
      { text: "$\\mathbf{c} = \\mathbf{a}\\mathbf{b}^T$ i $\\mathbf{c}$ jest macierzą i jej rząd jest równy $\\min(m, n)$ i większy od $1$.", isCorrect: false },
      { text: "$\\mathbf{c} = \\mathbf{a}\\mathbf{b}$ i $\\mathbf{c}$ jest liczbą (iloczynem skalarnym).", isCorrect: false },
      { text: "$\\mathbf{c} = \\mathbf{a}\\mathbf{b}^T$ i $\\mathbf{c}$ jest macierzą i jej rząd jest równy $1$.", isCorrect: true }
    ],
    explanation: "Wektory mają różne długości ($m > n$), więc iloczyn skalarny $\\mathbf{a}^T\\mathbf{b}$ nie istnieje (niezgodne wymiary $1\\times m$ i $n\\times 1$). Natomiast iloczyn zewnętrzny (diadyczny) $\\mathbf{a}\\mathbf{b}^T$ ma wymiar $(m\\times 1)(1\\times n) = m\\times n$, a każda jego kolumna jest wielokrotnością wektora $\\mathbf{a}$, więc jego rząd wynosi zawsze $1$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Podręcznikowym przykładem macierzy źle uwarunkowanej jest",
    options: [
      { text: "Macierz jednostkowa.", isCorrect: false },
      { text: "Macierz Hilberta.", isCorrect: true },
      { text: "Macierz Voldemorta.", isCorrect: false },
      { text: "Macierz Van der Waalsa.", isCorrect: false },
      { text: "Macierz Gilberta.", isCorrect: false },
      { text: "Macierz obrotu o kąt $\\pi/2$.", isCorrect: false }
    ],
    explanation: "Macierz Hilberta ($H_{ij} = \\frac{1}{i+j-1}$) ma wykładniczo rosnący wskaźnik uwarunkowania wraz z rozmiarem. Macierz jednostkowa i macierz obrotu są ortogonalne, więc mają idealny wskaźnik uwarunkowania $\\kappa_2 = 1$. Pozostałe nazwy to pułapki słowne (zamiast macierzy Vandermonde'a)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Wartości szczególne każdej macierzy rzeczywistej",
    options: [
      { text: "są liczbami rzeczywistymi nieujemnymi.", isCorrect: true },
      { text: "mogą być dowolnymi liczbami zespolonymi, ale parami sprzężonymi.", isCorrect: false },
      { text: "mogą być dowolnymi liczbami zespolonymi.", isCorrect: false },
      { text: "mogą być liczbami rzeczywistymi dodatnimi lub ujemnymi.", isCorrect: false }
    ],
    explanation: "Macierz $A^T A$ dla dowolnej macierzy rzeczywistej $A$ jest symetryczna i półdodatnio określona, więc jej wartości własne są rzeczywiste i nieujemne. Wartości szczególne $\\sigma_i = \\sqrt{\\lambda_i(A^T A)}$ są zatem zawsze rzeczywiste i nieujemne (w przeciwieństwie do wartości własnych, które mogą być ujemne lub zespolone)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Rozwiązanie zadania najmniejszych kwadratów można sprowadzić do postaci $a = X^+ y$, gdzie $X^+$ jest macierzą pseudoodwrotną w sensie Moore'a - Penrose'a. W przypadku aproksymacji 20 danych (20 pomiarów położenia pojazdu w ruchu jednostajnie przyspieszonym prostoliniowym — funkcja kwadratowa — w 20 momentach czasu) macierze (lub wektory) powyższej równości mają wymiary:",
    options: [
      { text: "$a_{3 \\times 1}$.", isCorrect: true },
      { text: "$X^+_{3 \\times 20}$.", isCorrect: true },
      { text: "$a_{1 \\times 3}$.", isCorrect: false },
      { text: "$y_{3 \\times 20}$.", isCorrect: false }
    ],
    explanation: "Funkcja kwadratowa $s(t) = a_0 + a_1 t + a_2 t^2$ ma 3 parametry, więc szukany wektor $a$ ma wymiar $3 \\times 1$. Mamy 20 pomiarów, więc $y$ ma wymiar $20 \\times 1$, a macierz układu $X$ ma wymiar $20 \\times 3$. Macierz pseudoodwrotna $X^+ = (X^T X)^{-1} X^T$ ma wymiar odwrotny do $X$, czyli $3 \\times 20$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "W których algorytmach (metodach) **nie stosuje się** (tj. nie ma sensu stosować) kryterium stopu, które sprawdza czy liczba wykonanych już iteracji nie przekracza zadanej wartości granicznej? Wybierz wszystkie poprawne:",
    options: [
      { text: "W metodach SOR, np. Younga, rozwiązywania układów równań liniowych.", isCorrect: false },
      { text: "W procesie ortogonalizacji Grama-Schmidta.", isCorrect: true },
      { text: "W algorytmie QR dla wartości własnych.", isCorrect: false },
      { text: "W metodzie Gaussa rozwiązywania układów równań liniowych (algorytmie eliminacji Gaussa).", isCorrect: true }
    ],
    explanation: "Limit maksymalnej liczby iteracji jest zabezpieczeniem przed zapętleniem w nieskończonych metodach iteracyjnych (SOR, algorytm QR dla wartości własnych). Eliminacja Gaussa i ortogonalizacja Grama-Schmidta są metodami bezpośrednimi — wykonują z góry znaną, skończoną liczbę kroków zależną wyłącznie od rozmiaru macierzy."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Na dwóch niezerowych, pionowych (kolumnowych) wektorach $\\mathbf{a} = \\begin{bmatrix} a_1 \\\\ a_2 \\\\ a_3 \\\\ a_4 \\end{bmatrix}$ i $\\mathbf{b} = \\begin{bmatrix} b_1 \\\\ b_2 \\\\ b_3 \\\\ b_4 \\end{bmatrix}$ można wykonać operację. Wybierz wszystkie poprawne:",
    options: [
      { text: "mnożenia $\\mathbf{a}\\mathbf{b}$", isCorrect: false },
      { text: "dodawania $\\mathbf{a} + \\mathbf{b}^T$", isCorrect: false },
      { text: "mnożenia $\\mathbf{a}^T\\mathbf{b}$", isCorrect: true },
      { text: "mnożenia $\\mathbf{a}\\mathbf{b}^T$", isCorrect: true },
      { text: "dodawania $\\mathbf{a} + \\mathbf{b}$", isCorrect: true }
    ],
    explanation: "Oba wektory mają wymiar $4 \\times 1$. Można je dodać ($4\\times 1 + 4\\times 1$), obliczyć iloczyn skalarny $\\mathbf{a}^T\\mathbf{b}$ ($(1\\times 4)(4\\times 1) = 1\\times 1$) oraz iloczyn zewnętrzny $\\mathbf{a}\\mathbf{b}^T$ ($(4\\times 1)(1\\times 4) = 4\\times 4$). Operacje $\\mathbf{a}\\mathbf{b}$ i $\\mathbf{a}+\\mathbf{b}^T$ mają niezgodne wymiary."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "W którym algorytmie iteracyjnym wszystkie iteracje są wykonywane z tą samą macierzą $A$ — o tych samych elementach (w postaci jednej macierzy lub iloczynu lub sumy kilku macierzy)? Wybierz wszystkie poprawne:",
    options: [
      { text: "Iteracyjne metody rozwiązywania układów równań liniowych, np. relaksacyjne.", isCorrect: true },
      { text: "Algorytm iteracyjnego poprawiania rozwiązania układu równań liniowych.", isCorrect: true },
      { text: "Algorytm QR dla wartości własnych.", isCorrect: false },
      { text: "Metoda potęgowa.", isCorrect: true }
    ],
    explanation: "W metodach relaksacyjnych ($A = L+D+U$), w iteracyjnym poprawianiu rozwiązania (gdzie liczymy residuum $r = b - A\\hat{x}$ i rozwiązujemy układ z tym samym $A$) oraz w metodzie potęgowej ($v_{k+1} = Av_k / \\|Av_k\\|$) macierz $A$ pozostaje stała. Jedynie w algorytmie QR w każdej iteracji powstaje nowa macierz $A_{k+1} = R_k Q_k$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Które metody (spośród wymienionych niżej) znajdują minimum globalne dowolnej funkcji $F(x), x \\in \\mathbb{R}^n$? Należy zaznaczyć wszystkie poprawne odpowiedzi.",
    options: [
      { text: "gradientu prostego.", isCorrect: false },
      { text: "gradientu sprzężonego.", isCorrect: false },
      { text: "żadna z wymienionych.", isCorrect: true },
      { text: "najszybszego spadku.", isCorrect: false },
      { text: "Newtona.", isCorrect: false }
    ],
    explanation: "Wszystkie wymienione deterministyczne metody spadku (gradient prosty, najszybszy spadek, gradient sprzężony, Newton) są metodami lokalnymi — dla funkcji niewypukłej mogą utknąć w minimum lokalnym lub punkcie siodłowym. Żadna nie gwarantuje znalezienia minimum globalnego dowolnej funkcji."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "W których problemach numerycznych pojawiają się iloczyny zewnętrzne (diadyczne) wektorów? Wybierz wszystkie poprawne:",
    options: [
      { text: "Aproksymacja macierzy (redukcja wymiarowości macierzy). Macierz $A = U\\Sigma V^T$ jest sumą iloczynów diadycznych wektorów $\\sigma_i u_i v_i^T$.", isCorrect: true },
      { text: "Aproksymacja OLS – w obliczaniu macierzy pseudoodwrotnej Moore'a-Penrose'a. Macierz $X X^T$ jest sumą iloczynów diadycznych wektorów danych.", isCorrect: false },
      { text: "Obliczanie wskaźnika uwarunkowania macierzy. Wartość wskaźnika $\\kappa$ jest sumą iloczynów diadycznych wektorów (kolumn) macierzy.", isCorrect: false },
      { text: "Ortogonalizacja metodą odbić zwierciadlanych Householdera. Ortogonalna macierz $Q$ (odbicia) wykorzystuje iloczyny diadyczne wektorów wyznaczających podprzestrzenie odbić.", isCorrect: true }
    ],
    explanation: "Iloczyn zewnętrzny $uv^T$ pojawia się w rozkładzie SVD ($A = \\sum_{i=1}^r \\sigma_i u_i v_i^T$, twierdzenie Eckarta-Younga-Mirskiego) oraz w macierzach odbić Householdera $H = I - 2\\frac{vv^T}{v^T v}$. Wskaźnik uwarunkowania $\\kappa$ jest pojedynczą liczbą (nie macierzą), a w OLS dla nadokreślonego układu używamy $X^T X$, nie $XX^T$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Nie znamy dokładnego rozwiązania układu równań liniowych $Ax = b$. Obliczone numerycznie oznaczmy symbolem $\\hat{x}$. Aby sprawdzić, czy błąd $\\Delta$ rozwiązania jest dostatecznie mały wybieramy normę $\\| \\cdot \\|_2$ i. Wybierz wszystkie poprawne:",
    options: [
      { text: "obliczamy iloczyn $\\hat{b} = A\\hat{x}$ oraz błąd $\\Delta = \\|\\hat{b} - b\\|_2$.", isCorrect: true },
      { text: "rozwiązujemy drugi raz ten sam układ równań, otrzymujemy drugie rozwiązanie $\\hat{x}_2$ i obliczamy błąd $\\Delta = \\|\\hat{x}_2 - \\hat{x}\\|_2$.", isCorrect: false },
      { text: "obliczamy błąd $\\Delta = \\|\\hat{x} - b\\|_2$.", isCorrect: false },
      { text: "obliczamy błąd $\\Delta = \\|\\hat{x}\\|_2$.", isCorrect: false }
    ],
    explanation: "Nie znając dokładnego $x$, jakość przybliżenia $\\hat{x}$ oceniamy przez normę wektora residuum $r = A\\hat{x} - b = \\hat{b} - b$. Ponowne uruchomienie tego samego deterministycznego algorytmu dałoby identyczny wynik (różnica 0), a odejmowanie $\\hat{x} - b$ nie ma sensu."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Macierz $A_{5 \\times 5}$ ma wartości własne: $\\lambda_1 = 10, \\lambda_2 = 5, \\lambda_3 = 2, \\lambda_4 = 0.5, \\lambda_5 = 0.1$. Stosujemy odwrotną metodę potęgową z przesunięciem widma $q = 1$. Wybierz wszystkie poprawne:",
    options: [
      { text: "Granice ciągów iteracyjnych to: wektor własny przynależny do $\\lambda_5 = 0.1$ i liczba $10$. Obliczona wartość własna to $\\lambda_5$.", isCorrect: false },
      { text: "Granice ciągów iteracyjnych to: wektor własny przynależny do $\\lambda_4 = 0.5$ i liczba $0.5$. Obliczona wartość własna to $\\lambda_4$.", isCorrect: false },
      { text: "Granice ciągów iteracyjnych to: wektor własny przynależny do $\\lambda_3 = 2$ i liczba $2$. Obliczona wartość własna to $\\lambda_3$.", isCorrect: false },
      { text: "Granice ciągów iteracyjnych to: wektor własny przynależny do $\\lambda_4 = 0.5$ i liczba $-2$. Obliczona wartość własna to $\\lambda_4$.", isCorrect: true }
    ],
    explanation: "Odwrotna metoda potęgowa z przesunięciem $q = 1$ stosuje metodę potęgową do $(A - I)^{-1}$, której wartości własne to $\\mu_i = \\frac{1}{\\lambda_i - 1}$. Najbliżej $q = 1$ leży $\\lambda_4 = 0.5$ ($|0.5 - 1| = 0.5$, podczas gdy $|2 - 1| = 1$ i $|0.1 - 1| = 0.9$). Dlatego dominującą wartością własną $(A - I)^{-1}$ jest $\\mu_4 = \\frac{1}{0.5 - 1} = -2$, a odpowiadający wektor własny należy do $\\lambda_4 = 0.5$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Która z niżej wymienionych metod rozwiązywania równań nieliniowych wymaga znajomości pochodnej?",
    options: [
      { text: "Metoda punktu stałego.", isCorrect: false },
      { text: "Metoda Bisekcji.", isCorrect: false },
      { text: "Metoda Newtona (Newtona-Raphsona).", isCorrect: true },
      { text: "Metoda Siecznych.", isCorrect: false }
    ],
    explanation: "Metoda Newtona-Raphsona korzysta ze wzoru $x_{n+1} = x_n - f(x_n)/f'(x_n)$, więc w każdej iteracji wymaga obliczenia pochodnej $f'(x_n)$. Metoda siecznych zastępuje ją ilorazem różnicowym, a bisekcja i metoda punktu stałego w ogóle pochodnej nie używają."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Zaznacz prawdziwe zdania o metodzie potęgowej i odwrotnej potęgowej dla zagadnienia własnego. Wybierz wszystkie poprawne:",
    options: [
      { text: "Obie metody potęgowe (podstawowa i odwrotna bez przesunięć widma) są równocześnie zbieżne do tej samej wartości własnej tylko w przypadku, gdy wszystkie ($>1$) wartości własne macierzy są sobie równe.", isCorrect: false },
      { text: "Zbieżność odwrotnej metody potęgowej można przyspieszyć stosując odpowiednie przesunięcie widma.", isCorrect: true },
      { text: "Metoda potęgowa w wersji podstawowej jest zbieżna dla macierzy osobliwej (o ile macierz ta ma co najmniej jedną pojedynczą i dodatnią wartość własną).", isCorrect: true },
      { text: "Wartość własną dowolnej macierzy $A$ spełniającej warunki stawiane w metodzie potęgowej można wyznaczyć dokładnie (w arytmetyce dokładnej, czyli bez błędów numerycznych) w $n$ krokach ($n$ - liczba kolumn macierzy $A$).", isCorrect: false },
      { text: "Odwrotna metoda potęgowa w wersji podstawowej jest zbieżna dla macierzy osobliwej.", isCorrect: false }
    ],
    explanation: "Przesunięcie widma $q$ bliskie szukanej $\\lambda_k$ drastycznie powiększa iloraz dominacji i przyspiesza zbieżność odwrotnej metody potęgowej. Dla macierzy osobliwej ($\\det A = 0$, istnieje $\\lambda = 0$) odwrotność $A^{-1}$ nie istnieje, więc zwykła odwrotna metoda potęgowa nie działa — ale podstawowa metoda potęgowa szuka największej $|\\lambda_1|$ i zerowa wartość własna w niczym jej nie przeszkadza. Metoda potęgowa jest nieskończonym procesem iteracyjnym, nie kończy się dokładnie w $n$ krokach."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Nie znamy wyrażenia matematycznego opisującego funkcję jednej zmiennej $y = f(x)$, ale możemy obliczać (lub raczej mierzyć) jej wartości dla dowolnego $x$. Nie wiedząc, że funkcja ta nie ma miejsca zerowego i w miejscu nieciągłości zmienia znak (tj. funkcja jest dodatnia dla $x \\le q$ i ujemna dla $x > q$), chcemy zastosować metodę bisekcji. Wybierz wszystkie poprawne:",
    options: [
      { text: "Jeżeli kryterium stopu nie zawiera warunku ograniczającego liczbę iteracji, to algorytm metody bisekcji będzie wykonywany nieskończenie wiele razy.", isCorrect: false },
      { text: "Metoda bisekcji nie może być stosowana dla funkcji nieciągłych.", isCorrect: false },
      { text: "Dla tej funkcji metoda bisekcji jest zbieżna do punktu nieciągłości (pod warunkiem odpowiedniego wyboru przybliżeń początkowych, np. $x_a < q, x_b > q$).", isCorrect: true },
      { text: "Dla każdej funkcji nieciągłej metoda bisekcji nie jest zbieżna do miejsca zerowego - nawet w przypadku, gdy miejsce zerowe istnieje.", isCorrect: false }
    ],
    explanation: "Metoda bisekcji sprawdza wyłącznie znak funkcji na końcach przedziału. Skoro po lewej od $q$ funkcja jest dodatnia, a po prawej ujemna, przedział będzie się zawężał dokładnie wokół punktu nieciągłości $q$. Kryterium stopu na długość przedziału $|b - a| < \\text{tol}$ (oraz skończona precyzja zmiennoprzecinkowa) i tak zakończy algorytm w skończonej liczbie kroków."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Niech $x_1$ będzie liczbą różnych liczb rzeczywistych z przedziału $(1, 2]$ reprezentowanych w formacie zmiennoprzecinkowym dokładnie (tj. z zerowym błędem zaokrąglenia), a $x_2$ – analogiczną liczbą liczb dokładnych z przedziału $(2, 4]$. Spośród poniższych wybierz wszystkie poprawne relacje.",
    options: [
      { text: "$x_1 > x_2$", isCorrect: false },
      { text: "$x_1 = x_2 = 2^{p-1}$, gdzie $p$ jest liczbą bitów w polu mantysy", isCorrect: false },
      { text: "$x_1 = x_2 = 2^p$, gdzie $p$ jest liczbą bitów w polu mantysy", isCorrect: true },
      { text: "$x_1 = x_2 = 2^{p+1}$, gdzie $p$ jest liczbą bitów w polu mantysy", isCorrect: false },
      { text: "$x_2 = 2x_1$", isCorrect: false }
    ],
    explanation: "W standardzie IEEE 754 przedziały $[2^k, 2^{k+1})$ (a także $(2^k, 2^{k+1}]$) odpowiadają jednej stałej wartości cechy (wykładnika), a rozróżnia je wyłącznie $p$ bitów mantysy. Dlatego w każdym takim przedziale leży dokładnie $2^p$ liczb maszynowych — niezależnie od szerokości przedziału."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Błąd numerycznego wyznaczania przybliżenia pochodnej funkcji $f(x)$ w punkcie $x_0$ metodą ilorazów różnicowych z krokiem rzeczywistym $h$ (np. wg formuły dwupunktowej)",
    options: [
      { text: "jest tym mniejszy im krótszy jest krok $h$ (ale taki, że $x_0 + h \\ne x_0$).", isCorrect: false },
      { text: "maleje gdy zmniejszamy długość kroku $h$ do pewnej wartości minimalnej (w okolicy pierwiastka z dokładności maszynowej) i rośnie przy dalszym zmniejszaniu długości $h$.", isCorrect: true },
      { text: "zależy od długości kroku $h$ w sposób nieregularny w całym zakresie długości $h$.", isCorrect: false },
      { text: "nie zależy od długości kroku $h$.", isCorrect: false }
    ],
    explanation: "Błąd całkowity to suma błędu obcięcia (rośnie jak $O(h)$) oraz błędu zaokrąglenia z odejmowania bliskich wartości $f(x_0+h)-f(x_0)$ i dzielenia przez małe $h$ (rośnie jak $O(\\varepsilon / h)$). Minimum błędu wypada dla $h_{\\text{opt}} \\approx \\sqrt{\\varepsilon} \\approx 10^{-8}$ dla typu double — dalsze zmniejszanie $h$ powoduje wzrost błędu."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Porównaj algorytm QR dla zagadnienia własnego z podstawową metodą potęgową (dla symetrycznej macierzy $A$ spełniającej warunki zbieżności obydwu metod). Wybierz wszystkie poprawne:",
    options: [
      { text: "W każdej iteracji algorytmu QR elementy macierzy $A_k$ zmieniają się, ale wszystkie macierze (w kolejnych iteracjach) są do siebie podobne, czyli mają te same wartości i wektory własne.", isCorrect: true },
      { text: "Wynikiem rozkładu QR w ostatniej iteracji algorytmu QR są macierze $Q_k$ i $R_k$. Macierz $R_k$ zawiera przybliżenia wartości własnych, a kolumny macierzy $Q_k$ są przybliżeniami wektorów własnych.", isCorrect: false },
      { text: "W każdej iteracji podstawowej metody potęgowej jest wykonywane mnożenie wektora (zmieniającego się w każdej iteracji) przez tą samą macierz $A$.", isCorrect: true },
      { text: "Ostatnia iteracja podstawowej metody potęgowej: Wynikiem mnożenia wektora przez macierz jest przybliżenie nieunormowanego wektora własnego, a jego długość jest przybliżeniem wartości własnej.", isCorrect: true }
    ],
    explanation: "W algorytmie QR kolejne macierze $A_{k+1} = R_k Q_k = Q_k^T A_k Q_k$ są do siebie podobne (mają dokładnie te same wartości własne — uwaga: w kluczu kolosa zdanie a) uznano za prawdziwe mimo skrótu myślowego z wektorami własnymi). Zdanie b) jest fałszywe, ponieważ przybliżenia wektorów własnych to kolumny iloczynu wszystkich macierzy $Q_1 Q_2 \\cdots Q_k$, a sama ostatnia $Q_k$ zbiega do macierzy jednostkowej $I$. W metodzie potęgowej zawsze mnożymy przez stałą macierz $A$, a z $\\|Av\\| = |\\lambda|\\|v\\| = |\\lambda|$ długość daje przybliżenie $|\\lambda|$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Wybierz poprawne zdania odnoszące się do zmodyfikowanego procesu ortogonalizacji Grama-Schmidta. Wybierz wszystkie poprawne:",
    options: [
      { text: "Modyfikacja polega na rozszerzeniu zastosowania procesu dla macierzy zespolonych.", isCorrect: false },
      { text: "Celem modyfikacji jest zmniejszenie błędu numerycznego wyniku ortogonalizacji.", isCorrect: true },
      { text: "Celem modyfikacji jest zmniejszenie kosztu obliczeniowego procesu ortogonalizacji.", isCorrect: false },
      { text: "Modyfikacja polega na wstępnej permutacji kolumn macierzy (przed pierwszą iteracją procesu).", isCorrect: false }
    ],
    explanation: "Klasyczny Gram-Schmidt traci ortogonalność przez błędy zaokrągleń. Zmodyfikowany Gram-Schmidt (MGS) wykonuje tę samą liczbę operacji, ale natychmiast aktualizuje pozostałe wektory względem każdego nowo wyznaczonego wektora ortonormalnego, co znacząco zmniejsza błąd numeryczny."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Dla przypomnienia: Dokładność maszynowa $\\varepsilon \\approx 2.22 \\cdot 10^{-16}$, $\\text{realmin} \\approx 2.22 \\cdot 10^{-308}$. $a, b, c$ są zmiennymi typu double. $a \\in [1, 2]$, $b \\in [-2, -1]$. Obliczono $c = a + b$. Zmienna $c$ może mieć wartość:",
    options: [
      { text: "$\\sim 10^{-100}$", isCorrect: false },
      { text: "$0.5$", isCorrect: true },
      { text: "$\\varepsilon / 16$", isCorrect: false },
      { text: "$\\varepsilon$", isCorrect: true },
      { text: "$10\\varepsilon$", isCorrect: true },
      { text: "$0$", isCorrect: true }
    ],
    explanation: "W przedziałach $[1, 2]$ oraz $[-2, -1]$ odstęp między sąsiednimi liczbami typu double wynosi dokładnie $\\varepsilon = 2^{-52}$. Każda taka liczba jest więc wielokrotnością $\\varepsilon$, więc ich suma $c = a + b$ musi być całkowitą wielokrotnością $\\varepsilon$ (np. $0, \\varepsilon, 10\\varepsilon, 0.5$). Nie da się uzyskać wartości niezerowej mniejszej niż $\\varepsilon$ (jak $\\varepsilon/16$ czy $10^{-100}$)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Zadanie numeryczne: dla zadanych wartości liczbowych współczynników należy obliczyć numerycznie pierwiastki wielomianu stopnia $n > 1$. Wybierz wszystkie poprawne:",
    options: [
      { text: "Każdy numeryczny algorytm dla stopnia $n \\le 4$ da wynik z dokładnie takim samym błędem numerycznym.", isCorrect: false },
      { text: "Różne algorytmy zastosowane do tego samego zadania numerycznego mogą powodować różne błędy numeryczne.", isCorrect: true },
      { text: "Wyniki numerycznych obliczeń pierwiastków każdego wielomianu stopnia $n \\le 4$ są dokładne.", isCorrect: false },
      { text: "Na numeryczny błąd wyniku nie ma wpływu wybór algorytmu, jeżeli tylko algorytm jest poprawny.", isCorrect: false }
    ],
    explanation: "Już dla wielomianu stopnia $n = 2$ (równanie kwadratowe) klasyczny wzór z deltą może powodować katastrofalną utratę cyfr znaczących, podczas gdy wariant ze wzorami Viète'a unika tego błędu. Dwa matematycznie równoważne algorytmy mogą mieć zupełnie inną stabilność i różne błędy numeryczne."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Algorytm Cholesky'ego rozkładu macierzy $A$ na iloczyn $LL^T$ można stosować dla dowolnych, rzeczywistych macierzy",
    options: [
      { text: "kwadratowych", isCorrect: false },
      { text: "symetrycznych, dodatnio określonych", isCorrect: true },
      { text: "kwadratowych, nieosobliwych", isCorrect: false },
      { text: "symetrycznych (niedodatnio określonych)", isCorrect: false }
    ],
    explanation: "Rozkład Cholesky'ego $A = LL^T$ (z rzeczywistą macierzą trójkątną dolną $L$) wymaga, aby elementy pod pierwiastkami były dodatnie — gwarantuje to dokładnie symetria i dodatnia określoność macierzy $A$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Należy zaznaczyć liczby (ew. wartości podanych literałów), które są reprezentowane w formacie zmiennoprzecinkowym (liczby typu float lub double) bez błędu zaokrąglenia.",
    options: [
      { text: "$17.5$.", isCorrect: true },
      { text: "$0.2$.", isCorrect: false },
      { text: "$2/3$.", isCorrect: false },
      { text: "$3/8$.", isCorrect: true },
      { text: "$1.25$.", isCorrect: true }
    ],
    explanation: "Bez błędu zaokrąglenia w systemie dwójkowym (IEEE 754) zapisujemy wyłącznie ułamki dwójkowe (sumy skończenie wielu potęg dwójki, czyli ułamki o mianowniku będącym potęgą $2$): $17.5 = 35/2$, $3/8 = 3/2^3$, $1.25 = 5/4$. Natomiast $0.2 = 1/5$ i $2/3$ mają nieskończone rozwinięcia binarne."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "$n+1$ par współrzędnych $(x_i, y_i)$, $i = 0, 1, \\dots, n$ są węzłami zadanymi w zadaniu interpolacji funkcją jednej zmiennej. Muszą być spełnione warunki:",
    options: [
      { text: "$y_i \\ne y_j$ dla $i, j \\in [0, n], i \\ne j$.", isCorrect: false },
      { text: "$x_0 < x_1 < x_2 < \\dots < x_n$.", isCorrect: true },
      { text: "$x_0 \\le x_1 \\le x_2 \\le \\dots \\le x_n$.", isCorrect: false },
      { text: "Jeżeli wynik interpolacji ma być jednoznaczny i funkcją interpolującą ma być wielomian, to jego stopień musi być nie większy niż $n$.", isCorrect: true },
      { text: "$0 \\le x_0 \\le x_1 \\le x_2 \\le \\dots \\le x_n$.", isCorrect: false }
    ],
    explanation: "W interpolacji funkcją jednej zmiennej węzły $x_i$ muszą być parami różne (możliwe jest ścisłe uporządkowanie $x_0 < x_1 < \\dots < x_n$), natomiast wartości $y_i$ mogą się powtarzać. Przez $n+1$ węzłów przechodzi dokładnie jeden wielomian stopnia co najwyżej $n$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "W metodzie odbić Householdera mamy możliwość wyboru jednego z dwóch różnych odbić zwierciadlanych. Wybierz wszystkie poprawne:",
    options: [
      { text: "Obrazy tych dwóch odbić różnią się od siebie tylko zwrotem.", isCorrect: true },
      { text: "Wybór jednego z nich gwarantuje uniknięcie numerycznego błędu utraty cyfr znaczących przy obliczaniu różnicy wektorów odbijanego i odbitego.", isCorrect: true },
      { text: "Wybór jednego z nich gwarantuje uniknięcie operacji odejmowania wektorów.", isCorrect: false },
      { text: "Obydwa odbicia pierwszego wektora są odbiciami względem tej samej hiperpłaszczyzny.", isCorrect: false }
    ],
    explanation: "Wektor kolumnowy $x$ możemy odbić na $+\\|x\\|_2 e_1$ albo na $-\\|x\\|_2 e_1$ — obrazy różnią się tylko zwrotem, a odpowiadają im dwie różne (wzajemnie prostopadłe) hiperpłaszczyzny. Wybieramy znak przeciwny do $x_1$, aby w pierwszej składowej wektora normalnego $v = x \\pm \\|x\\|_2 e_1$ dodawać liczby tego samego znaku i uniknąć katastrofalnej utraty cyfr znaczących."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Wśród danych dla zwyczajnej aproksymacji (OLS) funkcją $y = f(x)$ — par zmiennej niezależnej $x$ i zależnej $y$ — mogą być: Wybierz wszystkie poprawne:",
    options: [
      { text: "dwie pary z tą samą wartością zmiennej niezależnej $x$.", isCorrect: true },
      { text: "dwie pary z tą samą wartością zmiennej zależnej $y$.", isCorrect: true },
      { text: "dwie pary z tymi samymi wartościami zmiennej niezależnej $x$ i zmiennej zależnej $y$.", isCorrect: true },
      { text: "Dane dla aproksymacji OLS muszą spełniać takie same warunki jak dane dla interpolacji.", isCorrect: false }
    ],
    explanation: "W aproksymacji (w przeciwieństwie do interpolacji!) funkcja nie musi przechodzić dokładnie przez punkty — minimalizujemy sumę kwadratów błędów. Dlatego dopuszczalne są powtarzające się wartości $x$ (np. różne pomiary dla tego samego wzrostu), powtarzające się $y$, a nawet identyczne pary $(x, y)$ (które zwiększają wagę tego punktu)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Pary liczb $(x_i, y_i)$, $x_i \\ne x_j, i \\ne j, i, j = 0, 1, \\dots, n$ są współrzędnymi zadanych węzłów w interpolacji wielomianem potęgowym (wielomian potęgowy to wielomian $a_n x^n + a_{n-1} x^{n-1} + \\dots + a_0$). Zaznacz zdania prawdziwe. Wybierz wszystkie poprawne:",
    options: [
      { text: "Jeżeli wielomian potęgowy $W_m(x)$ stopnia $m < n$ spełnia wszystkie warunki zgodności $W_m(x_i) = y_i$, $i = 0, 1, \\dots, n$, to jest on wielomianem interpolacyjnym Lagrange'a.", isCorrect: true },
      { text: "Istnieje nieskończenie wiele wielomianów potęgowych $W_m(x)$ stopnia $m > n$, spełniających wszystkie warunki zgodności $W_m(x_i) = y_i$, $i = 0, 1, \\dots, n$.", isCorrect: true },
      { text: "Błąd interpolacji wielomianem Lagrange'a jest miarą błędu niespełnienia warunków zgodności w węzłach.", isCorrect: false },
      { text: "Numerycznie obliczone współczynniki wielomianu interpolacyjnego Lagrange'a $L_n(x)$ spełniają **dokładnie** warunki zgodności $L_n(x_i) = y_i$, $i = 0, 1, \\dots, n$.", isCorrect: false }
    ],
    explanation: "Przez $n+1$ węzłów przechodzi dokładnie jeden wielomian stopnia $\\le n$ — jeśli więc stopień $m < n$ już spełnia warunki zgodności, jest to ten sam jedyny wielomian Lagrange'a (z zerowymi wyższymi współczynnikami). Dla $m > n$ możemy dodać dowolną wielokrotność $\\prod (x - x_i)$, otrzymując nieskończenie wiele wielomianów. Błąd interpolacji mierzy odchyłkę MIĘDZY węzłami, a numeryczne obliczenia zawsze obarczone są błędem zaokrągleń."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Zaznacz te zadania numeryczne, w których jest (lub powinno być) zastosowane skalowanie. Wybierz wszystkie poprawne:",
    options: [
      { text: "Obliczanie wskaźnika uwarunkowania macierzy.", isCorrect: true },
      { text: "Interpolacja.", isCorrect: false },
      { text: "Aproksymacja.", isCorrect: true },
      { text: "Żadne z wymienionych.", isCorrect: false }
    ],
    explanation: "Skalowanie (równoważenie wierszy/kolumn lub standaryzacja zmiennych o różnych jednostkach/rzędach wielkości) stosuje się przy analizie uwarunkowania układów/macierzy oraz w aproksymacji (szczególnie TLS lub wielomianowej/wielowymiarowej z różnymi skalami cech)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Załóżmy, że macierz $A_{n \\times n}$ ma $n$ ortonormalnych wektorów własnych. Stwierdzenie, że „kierunek pierwszego wersora tworzonej nowej bazy jest kierunkiem tego kolumnowego wektora macierzy $A$, który był użyty w pierwszej iteracji procesu” jest prawdziwe dla:",
    options: [
      { text: "procesu ortogonalizacji metodą obrotów Givensa.", isCorrect: false },
      { text: "procesu ortogonalizacji metodą odbić zwierciadlanych Householdera.", isCorrect: false },
      { text: "zmodyfikowanego procesu ortogonalizacji Grama-Schmidta.", isCorrect: true },
      { text: "procesu ortogonalizacji Grama-Schmidta.", isCorrect: true }
    ],
    explanation: "Zarówno w klasycznej, jak i zmodyfikowanej metodzie Grama-Schmidta pierwszy wektor ortonormalnej bazy powstaje przez zwykłe unormowanie pierwszej kolumny $q_1 = a_1 / \\|a_1\\|_2$, więc ma dokładnie jej kierunek. Metody Householdera i Givensa działają na przestrzeni przez odbicia/obroty do układu kanonicznego."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Poniższe zdania odnoszą się do metod eliminacyjnych rozwiązywania nieosobliwych układów równań liniowych. Zaznacz wszystkie prawdziwe.",
    options: [
      { text: "Wybór elementu głównego jest stosowany w celu zmniejszenia kosztu obliczeniowego rozwiązywania układu równań.", isCorrect: false },
      { text: "Uzupełnienie algorytmu eliminacyjnego o wybór elementu głównego może zmniejszyć numeryczny błąd rozwiązania.", isCorrect: true },
      { text: "Jeżeli skalowanie układu równań zmniejszy wskaźnik uwarunkowania 3-krotnie, to numeryczny błąd rozwiązania metodami eliminacyjnymi też zmaleje 3-krotnie.", isCorrect: false },
      { text: "Stosowanie algorytmu z wyborem elementu głównego wyklucza konieczność usuwania zerowego elementu na przekątnej macierzy przed etapem zerowania elementów kolumny pod przekątną.", isCorrect: true }
    ],
    explanation: "Wybór elementu głównego (pivoting) nie zmniejsza kosztu obliczeniowego, ale poprawia stabilność (zmniejsza błąd numeryczny) i automatycznie przenosi na przekątną największy co do modułu element (więc dla macierzy nieosobliwej niezerowy — eliminuje dzielenie przez 0). Zmniejszenie wskaźnika uwarunkowania zmniejsza jedynie górne oszacowanie błędu, nie sam błąd proporcjonalnie."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Zaznacz algorytmy, które można zaliczyć do grupy metod fixed-point. Wybierz wszystkie poprawne:",
    options: [
      { text: "Rozkład Cholesky'ego $LL^T$.", isCorrect: false },
      { text: "Algorytmy iteracyjnego rozwiązywania układów równań liniowych, np. Jacobiego, Gaussa-Seidela.", isCorrect: true },
      { text: "Metoda bisekcji szukania miejsca zerowego funkcji jednej zmiennej.", isCorrect: false },
      { text: "Proces ortogonalizacji macierzy metodą Grama-Schmidta.", isCorrect: false },
      { text: "Metoda potęgowa wyznaczania wartości i wektora własnego.", isCorrect: true },
      { text: "Algorytm QR dla wartości i wektorów własnych.", isCorrect: true }
    ],
    explanation: "Metody fixed-point (iteracji prostej) generują ciąg postaci $x_{k+1} = \\Phi(x_k)$, którego granica jest punktem stałym przekształcenia. Należą do nich: iteracyjne metody rozwiązywania układów równań (Jacobi, Gauss-Seidel, SOR), metoda potęgowa oraz algorytm QR dla zagadnienia własnego. Bisekcja zawęża przedział, a Cholesky i Gram-Schmidt są algorytmami bezpośrednimi."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Metoda ilorazów różnicowych. Zależność błędu przybliżania wartości pochodnej funkcji analitycznej $f$ w punkcie $x, x \\in \\mathbb{R}$ metodą ilorazów różnicowych według formuły dwupunktowej od kroku $h$ można zapisać wzorem $e(h) = \\left|\\frac{f(x+h) - f(x)}{h} - f'(x)\\right|$.",
    options: [
      { text: "W algorytmie obliczania przybliżenia wartości pochodnej funkcji $f$ w punkcie $x$ metodą ilorazów z urojonym krokiem $ih$, ($i$ jest jednostką urojoną) **nie** jest wykonywana operacja odejmowania dwóch wartości funkcji $f$ (obliczanych dla dwóch różnych wartości argumentu).", isCorrect: true },
      { text: "Metody ilorazów różnicowych wymagają znajomości wzoru (przepisu, formuły) funkcji pochodnej.", isCorrect: false },
      { text: "Minimalny błąd $e(h)$ przybliżenia pochodnej funkcji otrzymany numeryczną metodą ilorazów różnicowych z krokiem urojonym jest mniejszy od minimalnego błędu analogicznej metody z krokiem rzeczywistym (czyli: użycie kroku urojonego umożliwia obniżenie błędu poniżej poziomu osiągalnego z krokiem rzeczywistym).", isCorrect: true },
      { text: "Gdy $h$ jest liczbą rzeczywistą i $h \\to 0$, to numerycznie obliczany błąd $e(h)$ metody ilorazów różnicowych z krokiem rzeczywistym monotonicznie dąży do zera.", isCorrect: false }
    ],
    explanation: "Metoda kroku urojonego (complex-step) korzysta ze wzoru $f'(x) \\approx \\operatorname{Im}(f(x + ih))/h$. Brak odejmowania dwóch bliskich wartości całkowicie eliminuje katastrofalną utratę cyfr znaczących, dzięki czemu można brać ekstremalnie małe $h$ (np. $10^{-100}$) i osiągnąć dokładność maszynową — nieosiągalną dla kroku rzeczywistego."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Który algorytm (metoda) wykonywany na liczbach dokładnych (bez błędów numerycznych) wymaga wykonania nieskończenie wielu iteracji aby otrzymać wynik dokładny? Wybierz wszystkie poprawne:",
    options: [
      { text: "Rozkład LU macierzy.", isCorrect: false },
      { text: "Metoda potęgowa obliczania wartości i wektorów własnych.", isCorrect: true },
      { text: "Metody nadrelaksacyjne (np. Younga) rozwiązywania układów równań liniowych.", isCorrect: true },
      { text: "Algorytm QR dla wartości i wektorów własnych.", isCorrect: true },
      { text: "Rozkład QR macierzy.", isCorrect: false }
    ],
    explanation: "Rozkład LU i rozkład QR macierzy to algorytmy bezpośrednie (skończona liczba operacji). Natomiast metoda potęgowa, metody nadrelaksacyjne (SOR/Younga) oraz iteracyjny algorytm QR dla zagadnienia własnego generują nieskończone ciągi zbieżne do rozwiązania w granicy."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Zebrano dane 1000 dzieci ($t_i$ - wiek, $h_i$ - wysokość i $m_i$ - masa ciała) w celu wyznaczenia afinicznej aproksymacji zależności współczynnika masy ciała BMI od wieku dziecka (BMI to iloraz masy przez kwadrat wysokości). Dane dla układu równań $Xa = y$ w aproksymacji OLS należy zapisać w macierzy $X$ i wektorze $y$. Wybierz zdania prawdziwe:",
    options: [
      { text: "Macierz $X$ ma kolumnę z elementami $m_i$ i kolumnę z $1/h_i^2$, a wektor $y$ ma elementy $t_i$.", isCorrect: false },
      { text: "Aproksymacja OLS w tym przypadku nie jest możliwa, bo zależność BMI od $h$ nie jest liniowa.", isCorrect: false },
      { text: "Macierz $X$ ma kolumnę z wszystkimi elementami równymi $1$ i kolumnę z $t_i$, a wektor $y$ ma elementy o wartościach $m_i/h_i^2$.", isCorrect: true },
      { text: "Macierz $X$ ma kolumnę z elementami $m_i$ i kolumnę z $h_i$, a wektor $y$ ma elementy $t_i$.", isCorrect: false },
      { text: "Macierz $X$ ma kolumnę z wszystkimi elementami równymi $1$, kolumnę z elementami $m_i$ i kolumnę z $h_i$, a wektor $y$ ma elementy $t_i$.", isCorrect: false }
    ],
    explanation: "Szukamy funkcji afinicznej $\\text{BMI}(t) = a_0 \\cdot 1 + a_1 \\cdot t$. Zmienną zależną (wektor $y$) jest $\\text{BMI}_i = m_i / h_i^2$, natomiast macierz $X$ zawiera kolumnę jedynek (dla wyrazu wolnego $a_0$) oraz kolumnę z wiekiem $t_i$ (dla współczynnika $a_1$). Liniowość w OLS dotyczy parametrów $a_0, a_1$, a nie sposobu obliczenia zmiennej $y$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Wskaż poprawną (niezależnie od postaci funkcji $f$) zależność pomiędzy problemem minimalizacji i maksymalizacji",
    options: [
      { text: "$\\max f(x) = \\min f(-x)$", isCorrect: false },
      { text: "$\\max f(x) = \\min -f(x)$", isCorrect: true },
      { text: "$\\max f(x) = \\max f(-x)$", isCorrect: false },
      { text: "$\\max f(x) = -\\max f(x)$", isCorrect: false },
      { text: "$\\max f(x) = -\\min f(x)$", isCorrect: false }
    ],
    explanation: "W optymalizacji maksymalizację funkcji $f(x)$ sprowadzamy do minimalizacji funkcji $-f(x)$ (dokładniej $\\arg\\max f(x) = \\arg\\min (-f(x))$ oraz $\\max f(x) = -\\min (-f(x))$). W zapisie zadania z kolosa odpowiedź $\\max f(x) = \\min -f(x)$ oznacza równoważność problemów optymalizacyjnych."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Zaznacz macierze ortogonalne (rozumiane jako ortonormalne)",
    options: [
      { text: "$\\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix}$", isCorrect: true },
      { text: "$\\begin{bmatrix} 2 & 0 \\\\ 0 & 0.5 \\end{bmatrix}$", isCorrect: false },
      { text: "$\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$", isCorrect: true },
      { text: "$\\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}$", isCorrect: false },
      { text: "$\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$", isCorrect: true }
    ],
    explanation: "Macierz ortogonalna (ortonormalna) spełnia $Q^T Q = I$: jej kolumny są wzajemnie prostopadłe i mają długość równą $1$. W macierzy $\\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}$ kolumny są prostopadłe, ale mają długość $\\sqrt{2} \\ne 1$, a w $\\begin{bmatrix} 2 & 0 \\\\ 0 & 0.5 \\end{bmatrix}$ długości to $2$ i $0.5$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Zaznacz wszystkie prawdziwe dokończenia zdania (które odnosi się do procesu ortogonalizacji macierzy $A_{n \\times n}$ metodą odbić zwierciadlanych Householdera). „Podprzestrzeń (dla $n = 2$ — prosta), względem której jest wyznaczane odbicie w pierwszej iteracji ...”",
    options: [
      { text: "jest wyznaczana przez wektor pierwszej kolumny macierzy $A$ i pierwszy wersor zadanej bazy.", isCorrect: true },
      { text: "nie jest wyznaczana jednoznacznie, czyli są dwie możliwości, z których wybiera się tę, która powoduje mniejszy błąd numeryczny.", isCorrect: true },
      { text: "ortogonalna względem pierwszej kolumny macierzy $A$.", isCorrect: false },
      { text: "jest ortogonalna względem pierwszego wersora zadanej bazy.", isCorrect: false }
    ],
    explanation: "Hiperpłaszczyzna odbicia w pierwszej iteracji jest dwusieczną (symetralną) między pierwszą kolumną macierzy $A$ a pierwszym wersorem bazy ($+e_1$ lub $-e_1$). Zależnie od wybranego zwrotu ($\\pm \\|a_1\\|e_1$) otrzymujemy dwie możliwe hiperpłaszczyzny i wybieramy tę, która unika utraty cyfr znaczących."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium z ostatniego roku",
    text: "Zadania najmniejszych kwadratów można sprowadzić do rozwiązania układu równań postaci $X^T X a = X^T y$. Jest to układ równań",
    options: [
      { text: "nadokreślony.", isCorrect: false },
      { text: "z kwadratową macierzą współczynników.", isCorrect: true },
      { text: "z symetryczną macierzą współczynników.", isCorrect: true },
      { text: "z prostokątną (niekwadratową) macierzą współczynników.", isCorrect: false }
    ],
    explanation: "Układ pierwotny $Xa = y$ jest nadokreślony (prostokątny $m \\times n$), ale układ równań normalnych $X^T X a = X^T y$ ma macierz $X^T X$ o wymiarach $n \\times n$ — zawsze kwadratową i symetryczną (bo $(X^T X)^T = X^T X$)."
  },

  // =========================================================================
  // ŹRÓDŁO 2: numeryczne_kolos_2024.pdf (unikalne pytania z 2024)
  // =========================================================================
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Dla przypomnienia: Dokładność maszynowa $\\varepsilon = 2^{-52} \\approx 2.22 \\cdot 10^{-16}$, $\\text{realmax} \\approx 1.8 \\cdot 10^{308}$. Wszystkie liczby całkowite z przedziału $P$ są reprezentowane (w formacie zmiennoprzecinkowym dla typu double) bez błędu zaokrąglenia. To zdanie jest prawdziwe, gdy $P$ jest przedziałem: (zaznacz wszystkie prawidłowe odpowiedzi, uwaga: tu jest implikacja, a nie równoważność)",
    options: [
      { text: "$[-1.7 \\cdot 10^{308}, 1.7 \\cdot 10^{308}]$.", isCorrect: false },
      { text: "$[0, 2^{308}]$.", isCorrect: false },
      { text: "$[0, 10^{308}]$.", isCorrect: false },
      { text: "$[0, 1.7 \\cdot 10^{308}]$.", isCorrect: false },
      { text: "$[0, 2^{50}]$.", isCorrect: true },
      { text: "$[-308, 308]$.", isCorrect: true }
    ],
    explanation: "Typ double (52 bity mantysy + 1 bit niejawny = 53 bity) reprezentuje dokładnie wszystkie liczby całkowite w przedziale $[-2^{53}, 2^{53}]$. Ponieważ tu mamy implikację, każdy podprzedział tego zakresu (jak $[0, 2^{50}]$ i $[-308, 308]$) ma tę własność. Powyżej $2^{53}$ odstępy między liczbami są $\\ge 2$, więc pojawiają się nieparzyste liczby całkowite niereprezentowalne dokładnie."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Znając rozkład SVD macierzy $A_{m \\times n}$ można tę macierz zapisać jako sumę niezerowych skalowalnych iloczynów zewnętrznych (diadycznych). Liczba składników tej sumy konieczna do uzyskania równości macierzy i tej sumy (pomijając błąd obliczeń numerycznych)",
    options: [
      { text: "jest dla macierzy $A_{m \\times n}$ zawsze równa $n$.", isCorrect: false },
      { text: "jest dla macierzy $A_{m \\times n}$ zawsze równa $\\min\\{m, n\\}$.", isCorrect: false },
      { text: "jest dla macierzy $A_{m \\times n}$ zawsze równa $m$.", isCorrect: false },
      { text: "jest zawsze równa rzędowi macierzy $A$.", isCorrect: true }
    ],
    explanation: "Macierz $A = \\sum_{i=1}^r \\sigma_i u_i v_i^T$, gdzie $r = \\operatorname{rank}(A)$ to liczba niezerowych wartości szczególnych $\\sigma_i > 0$. Składniki z $\\sigma_i = 0$ nic nie wnoszą, więc liczba niezerowych iloczynów diadycznych jest zawsze równa rzędowi macierzy $A$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Dane jest $n+1$ niewspółliniowych węzłów interpolacji. Ile różnych wielomianów interpolacyjnych Lagrange'a co najwyżej $n$-tego stopnia można przeprowadzić przez te węzły w przypadku ogólnym?",
    options: [
      { text: "$1$.", isCorrect: true },
      { text: "$n-1$.", isCorrect: false },
      { text: "nieskończenie wiele.", isCorrect: false },
      { text: "$n$.", isCorrect: false }
    ],
    explanation: "Z twierdzenia o jednoznaczności interpolacji wielomianowej przez $n+1$ punktów o parami różnych odciętych $x_i$ przechodzi dokładnie jeden (jedyny) wielomian stopnia co najwyżej $n$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Dwie liczby: $x = 0.25$ oraz $y = 8$ są pamiętane w formacie zmiennoprzecinkowym. Po wykonaniu mnożenia, wynik $z = x \\cdot y$ zapisano także w tym formacie. Przyjmujemy, że wartość dokładna iloczynu $z$ jest równa $2$. Wybierz wszystkie poprawne:",
    options: [
      { text: "Błąd względny wyniku $z$ jest dokładnie taki sam, jak błąd względny zaokrąglenia liczby $8$.", isCorrect: true },
      { text: "Żadne z tych zdań nie jest prawdziwe.", isCorrect: false },
      { text: "Błąd względny wyniku $z$ może być większy od błędu względnego zaokrąglenia liczby $0.25$.", isCorrect: false },
      { text: "Błąd względny wyniku $z$ jest dokładnie taki sam, jak błąd względny zaokrąglenia liczby $0.25$.", isCorrect: true },
      { text: "Błąd bezwzględny wyniku $z$ jest dokładnie taki sam, jak błąd bezwzględny zaokrąglenia liczby $0.25$.", isCorrect: true }
    ],
    explanation: "Wszystkie trzy liczby to dokładne potęgi dwójki: $0.25 = 2^{-2}$, $8 = 2^3$, $2 = 2^1$. Każda z nich jest reprezentowana bez błędu — wszystkie wymienione błędy (względne i bezwzględne) są równe dokładnie $0$, więc są sobie równe!"
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Dla każdej macierzy $A_{n \\times n}$ o skończonych elementach $-\\infty < a_{ij} < \\infty, \\; i, j \\in [1, n]$",
    options: [
      { text: "$0 \\le \\|A\\| < \\infty$.", isCorrect: true },
      { text: "$1 \\le \\|A\\| < \\infty$.", isCorrect: false },
      { text: "$\\|A\\|_\\infty \\ge 1$.", isCorrect: false },
      { text: "$\\|A\\|_1 \\le 1$.", isCorrect: false }
    ],
    explanation: "Z aksjomatów normy każda norma macierzowa jest nieujemna ($\\|A\\| \\ge 0$, przy czym dla macierzy zerowej wynosi $0$), a dla macierzy o skończonych elementach przyjmuje skończoną wartość (zawsze $< \\infty$, ale może być dowolnie duża lub mniejsza od $1$)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Stosując różne metody iteracyjne otrzymano cztery ciągi błędów kolejnych przybliżeń wartości dokładnej. Zaznacz ciąg (ciągi) zbieżne z wykładnikiem $2$.",
    options: [
      { text: "$1.0, \\; 0.1, \\; 0.01, \\; 0.001, \\; 0.0001, \\; \\dots$", isCorrect: false },
      { text: "$1.0, \\; 1\\text{e-}2, \\; 1\\text{e-}4, \\; 1\\text{e-}6, \\; 1\\text{e-}8, \\; 1\\text{e-}10, \\; \\dots$", isCorrect: false },
      { text: "$1.0, \\; 1\\text{e-}1, \\; 1\\text{e-}2, \\; 1\\text{e-}4, \\; 1\\text{e-}8, \\; 1\\text{e-}16, \\; \\dots$", isCorrect: true },
      { text: "$1.0, \\; 0.9, \\; 0.8, \\; 0.7, \\; 0.6, \\; 0.5, \\; \\dots$", isCorrect: false },
      { text: "$1.0, \\; 0.5, \\; 0.25, \\; 0.125, \\; 0.0625, \\; \\dots$", isCorrect: false }
    ],
    explanation: "Zbieżność kwadratowa (wykładnik $p = 2$) oznacza $|e_{n+1}| \\approx K |e_n|^2$ — czyli liczba poprawnych cyfr podwaja się w każdym kroku ($10^{-1} \\to 10^{-2} \\to 10^{-4} \\to 10^{-8} \\to 10^{-16}$). Ciągi o stałym ilorazie ($\\times 0.1$, $\\times 0.01$, $\\times 0.5$) są zbieżne tylko liniowo ($p = 1$)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Rozwiązanie którego układu równań liniowych $Ax = b$ wymaga wykonania najmniejszej liczby operacji arytmetycznych? Gdy $A$ jest macierzą:",
    options: [
      { text: "ortogonalną.", isCorrect: false },
      { text: "pełną (każdy element macierzy jest różny od $0$).", isCorrect: false },
      { text: "trójkątną.", isCorrect: false },
      { text: "diagonalną.", isCorrect: true }
    ],
    explanation: "Dla macierzy diagonalnej wystarczy $n$ dzieleniń $x_i = b_i / a_{ii}$ — złożoność $O(n)$. Dla trójkątnej i ortogonalnej ($x = A^T b$) potrzeba $O(n^2)$ operacji, a dla pełnej $O(n^3)$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "W reprezentacji zmiennoprzecinkowej zgodnej ze standardem IEEE754:",
    options: [
      { text: "jeden z bitów mantysy reprezentuje jej znak.", isCorrect: false },
      { text: "można zapisać bez błędu wszystkie liczby rzeczywiste.", isCorrect: false },
      { text: "maksymalny błąd względny reprezentacji liczby jest stały.", isCorrect: true },
      { text: "można zapisać bez błędu wszystkie liczby wymierne.", isCorrect: false },
      { text: "można zapisać bez błędu wszystkie liczby całkowite z pewnego ograniczonego przedziału (tj. istnieje taki przedział).", isCorrect: true },
      { text: "występują dwa zera (dodatnie i ujemne).", isCorrect: true },
      { text: "jeden z bitów cechy reprezentuje jej znak.", isCorrect: false },
      { text: "maksymalny błąd bezwzględny reprezentacji liczby jest stały.", isCorrect: false }
    ],
    explanation: "W IEEE 754 znak liczby to osobny bit (nie bit mantysy), cecha jest kodowana ze stałym przesunięciem (bias, bez bitu znaku), istnieją $+0$ i $-0$, wszystkie liczby całkowite w $[-2^{p+1}, 2^{p+1}]$ są dokładne, a maksymalny błąd względny jest stały ($\\frac{1}{2}\\varepsilon = 2^{-p-1}$, dla liczb znormalizowanych), podczas gdy błąd bezwzględny rośnie proporcjonalnie do wartości liczby."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Jak w standardowej reprezentacji zmiennoprzecinkowej wzrost wartości cechy wpływa na odległości pomiędzy kolejnymi dokładnie reprezentowanymi liczbami? (Odległość rozumianą jako bezwzględną wartość różnicy).",
    options: [
      { text: "zwiększa dla liczb dodatnich i zmniejsza dla ujemnych.", isCorrect: false },
      { text: "zmniejsza je.", isCorrect: false },
      { text: "nie wpływa.", isCorrect: false },
      { text: "zwiększa dla liczb ujemnych i zmniejsza dla dodatnich.", isCorrect: false },
      { text: "zwiększa je.", isCorrect: true }
    ],
    explanation: "Liczby zmiennoprzecinkowe są symetryczne względem zera. W przedziale $[2^e, 2^{e+1})$ (oraz $(-2^{e+1}, -2^e]$) odstęp między sąsiednimi liczbami wynosi $2^{e - p}$, więc wzrost cechy $e$ o $1$ zawsze podwaja bezwzględną odległość między kolejnymi liczbami."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Wektor $\\mathbf{x} = [1/4, \\; \\sqrt{2}/2, \\; 1/4]^T$ jest wektorem jednostkowym gdy przyjmiemy normę:",
    options: [
      { text: "$\\|\\cdot\\|_\\infty$.", isCorrect: false },
      { text: "Dla każdej z wymienionych norm nie jest wektorem jednostkowym.", isCorrect: true },
      { text: "$\\|\\cdot\\|_1$.", isCorrect: false },
      { text: "$\\|\\cdot\\|_2$.", isCorrect: false }
    ],
    explanation: "Sprawdzamy po kolei: $\\|\\mathbf{x}\\|_\\infty = \\sqrt{2}/2 \\approx 0.707 \\ne 1$; $\\|\\mathbf{x}\\|_1 = 1/4 + \\sqrt{2}/2 + 1/4 = 0.5 + 0.707 \\approx 1.207 \\ne 1$; $\\|\\mathbf{x}\\|_2 = \\sqrt{1/16 + 1/2 + 1/16} = \\sqrt{10/16} \\ne 1$. W żadnej z tych norm wektor nie ma długości $1$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Co oznacza OLS w kontekście aproksymacji?",
    options: [
      { text: "Optimal Linear System.", isCorrect: false },
      { text: "Ordinary Linear Squares.", isCorrect: false },
      { text: "Ordinary Least Squares.", isCorrect: true },
      { text: "Optimal Least Squares.", isCorrect: false }
    ],
    explanation: "OLS to skrót od Ordinary Least Squares (zwyczajna metoda najmniejszych kwadratów), w odróżnieniu od TLS (Total Least Squares)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Czym charakteryzuje się dominująca wartość własna?",
    options: [
      { text: "Jest największa co do modułu spośród wszystkich wartości własnych macierzy.", isCorrect: true },
      { text: "Jest to największa wartość spośród wszystkich wartości własnych macierzy.", isCorrect: false },
      { text: "Jest pierwszą wartością własną znajdowaną w metodzie potęgowej.", isCorrect: true },
      { text: "Może mieć dowolną krotność algebraiczną.", isCorrect: false }
    ],
    explanation: "Dominująca wartość własna spełnia $|\\lambda_1| > |\\lambda_2| \\ge \\dots \\ge |\\lambda_n|$ — liczy się moduł (np. $-10$ dominuje nad $+5$), musi być ściśle większa co do modułu (więc nie może mieć dowolnej krotności) i jest właśnie tą wartością, do której zbiega podstawowa metoda potęgowa."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Czym charakteryzuje się każda macierz diagonalnie dominująca?",
    options: [
      { text: "Jest symetryczna i dodatnio określona.", isCorrect: false },
      { text: "Wartość $i$-tego elementu głównej przekątnej jest większa od sumy wartości pozostałych elementów $i$-tego wiersza.", isCorrect: false },
      { text: "Jest macierzą dobrze uwarunkowaną.", isCorrect: false },
      { text: "Wartość bezwzględna $i$-tego elementu głównej przekątnej jest większa od sumy wartości bezwzględnych pozostałych elementów $i$-tego wiersza.", isCorrect: true },
      { text: "Jest symetryczna i półdodatnio określona.", isCorrect: false },
      { text: "Wartości własne są wyłącznie dodatnie.", isCorrect: false }
    ],
    explanation: "Z definicji (ścisłej) dominacji przekątniowej $|a_{ii}| > \\sum_{j \\ne i} |a_{ij}|$ (kluczowe są wartości bezwzględne!). Nie musi być symetryczna, może mieć ujemne wartości własne (np. $-I$), a nawet być źle uwarunkowana (np. $\\operatorname{diag}(10^9, 10^{-9})$ jest diagonalnie dominująca, ale ma $\\kappa = 10^{18}$!)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Jaki jest wpływ zwiększania stopnia wielomianu aproksymującego na błąd aproksymacji?",
    options: [
      { text: "Błąd aproksymacji jest niezależny od stopnia wielomianu.", isCorrect: false },
      { text: "Zbyt duży stopień wielomianu może prowadzić do overfittingu (nadmiernego dopasowania).", isCorrect: true },
      { text: "Błąd aproksymacji w zbiorze uczącym zawsze maleje monotonicznie.", isCorrect: false },
      { text: "Błąd w zbiorze testowym może wzrosnąć względem błędu w zbiorze uczącym.", isCorrect: true }
    ],
    explanation: "Zwiększanie stopnia wielomianu zwiększa elastyczność modelu, co grozi przeuczeniem (overfittingiem) i wzrostem błędu na zbiorze testowym. Błąd na zbiorze uczącym nie musi zawsze *ściśle* maleć — może pozostać taki sam (gdy nowy wyraz ma współczynnik $0$, np. przy funkcji nieparzystej), a numerycznie przy wysokich stopniach może wręcz wzrosnąć przez złe uwarunkowanie."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Jakie czynności wykonuje się podczas wykorzystania SVD do redukcji wymiarowości danych?",
    options: [
      { text: "Wykorzystanie rozkładu LU w roli bazy nowej przestrzeni macierzowej.", isCorrect: false },
      { text: "Pominięcie najmniejszych wartości szczególnych.", isCorrect: true },
      { text: "Minimalizacja normy Frobeniusa w celu znalezienia sigma-ciała przestrzeni ortogonalnej.", isCorrect: false },
      { text: "Wykorzystanie iloczynów diadycznych do przybliżenia danych macierzą niższego rzędu.", isCorrect: true },
      { text: "Wybór największych wartości szczególnych i odpowiadających im wektorów osobliwych.", isCorrect: true }
    ],
    explanation: "Redukcja wymiarowości za pomocą SVD (twierdzenie Eckarta-Younga-Mirskiego) polega na zachowaniu $k$ największych wartości szczególnych i odpowiadających im wektorów osobliwych, pominięciu najmniejszych wartości szczególnych (szum/mała wariancja) i rekonstrukcji macierzy niższego rzędu jako sumy $k$ iloczynów diadycznych $\\sum_{i=1}^k \\sigma_i u_i v_i^T$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Jakie warunki muszą być spełnione, aby macierz mogła być rozłożona na LU?",
    options: [
      { text: "Macierz musi być diagonalnie dominująca.", isCorrect: false },
      { text: "Macierz musi być symetryczna.", isCorrect: false },
      { text: "Musi istnieć macierz do niej odwrotna.", isCorrect: true },
      { text: "Macierz musi być kwadratowa.", isCorrect: true },
      { text: "Macierz musi być trójkątna.", isCorrect: false },
      { text: "Macierz musi być dodatnio określona.", isCorrect: false }
    ],
    explanation: "W standardowym ujęciu kursu rozkład LU (z ew. permutacją wierszy $PA = LU$) stosuje się dla kwadratowych macierzy nieosobliwych (odwracalnych). Symetria, dodatnia określoność (to wymaganie Cholesky'ego) ani dominacja przekątniowa nie są konieczne."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Którą/Które z norm macierzowych można wykorzystać do obliczenia wskaźnika uwarunkowania?",
    options: [
      { text: "Norma euklidesowa.", isCorrect: true },
      { text: "Norma nieskończoności (maksimum).", isCorrect: true },
      { text: "Norma Frobeniusa.", isCorrect: true },
      { text: "Norma spektralna.", isCorrect: true },
      { text: "Norma kolumnowa.", isCorrect: true }
    ],
    explanation: "Wskaźnik uwarunkowania $\\kappa(A) = \\|A\\| \\cdot \\|A^{-1}\\|$ można zdefiniować dla dowolnej normy macierzowej (kolumnowej $\\|\\cdot\\|_1$, spektralnej/euklidesowej $\\|\\cdot\\|_2$, wierszowej/maksimum $\\|\\cdot\\|_\\infty$, Frobeniusa $\\|\\cdot\\|_F$). Wartość liczbowa $\\kappa$ zależy od wybranej normy, ale wszystkie normy są równoważne co do rzędu wielkości."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Które z poniższych metod/macierzy można wykorzystać podczas rozwiązania układu równań liniowych (jako jeden lub więcej kroków w algorytmie)?",
    options: [
      { text: "Rozkład LU.", isCorrect: true },
      { text: "Pseudoodwrotność Moore'a-Penrose'a.", isCorrect: true },
      { text: "Metodę bisekcji.", isCorrect: false },
      { text: "Rozkład QR.", isCorrect: true },
      { text: "Dwupunktowy iloraz różnicowy.", isCorrect: false },
      { text: "Metodę gradientów sprzężonych.", isCorrect: true },
      { text: "Metodę Rungego-Kutty.", isCorrect: false }
    ],
    explanation: "Do układów równań liniowych służą m.in. rozkład LU, rozkład QR, pseudoodwrotność Moore'a-Penrose'a (dla układów prostokątnych/nadokreślonych) oraz metoda gradientów sprzężonych (dla dużych macierzy symetrycznych dodatnio określonych). Bisekcja służy do równań nieliniowych 1D, iloraz różnicowy do pochodnych, a Runge-Kutta do równań różniczkowych."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Które z poniższych stwierdzeń opisują wartości i wektory własne macierzy symetrycznych dodatnio określonych?",
    options: [
      { text: "Wektory własne mogą tworzyć bazę przestrzeni.", isCorrect: true },
      { text: "Wszystkie wartości własne są ujemne.", isCorrect: false },
      { text: "Wektory własne tej macierzy są ortogonalne (o ile ma ona różne parami wartości własne).", isCorrect: true },
      { text: "Wszystkie wartości własne są rzeczywiste.", isCorrect: true }
    ],
    explanation: "Każda rzeczywista macierz symetryczna ma wyłącznie rzeczywiste wartości własne (a przy dodatniej określoności wręcz ściśle dodatnie), jej wektory własne rozpinają bazę przestrzeni, a wektory odpowiadające różnym wartościom własnym są automatycznie ortogonalne. (Uwaga: dla powtarzających się wartości własnych można wybrać bazę ortogonalną, ale nie każda para wektorów z tej samej podprzestrzeni własnej musi być ortogonalna — stąd doprecyzowanie w nawiasie!)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Które z poniższych stwierdzeń opisują własności macierzy ortogonalnej (rozumianej jako ortonormalna)?",
    options: [
      { text: "Każda macierz ortogonalna jest symetryczna.", isCorrect: false },
      { text: "Iloczyn skalarny dwóch różnych wierszy macierzy jest równy zero.", isCorrect: true },
      { text: "Każda kolumna macierzy jest liniowo niezależna od pozostałych.", isCorrect: true },
      { text: "Transpozycja macierzy ortogonalnej jest równa jej macierzy odwrotnej.", isCorrect: true },
      { text: "W każdej macierzy ortogonalnej wszystkie elementy leżące poza przekątną są równe zeru.", isCorrect: false },
      { text: "Iloczyn macierzy z jej transpozycją daje macierz zerową.", isCorrect: false }
    ],
    explanation: "Dla macierzy ortogonalnej $Q^T Q = Q Q^T = I$, więc $Q^{-1} = Q^T$, wiersze (i kolumny) są wzajemnie prostopadłe (iloczyn skalarny różnych wierszy = $0$) oraz liniowo niezależne (tworzą bazę ortonormalną). Macierz obrotu pokazuje, że macierz ortogonalna nie musi być ani symetryczna, ani diagonalna."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Które z poniższych warunków można wykorzystać jako kryteria stopu w metodach iteracyjnych? ($\\text{tol}$ jest wartością zadanej tolerancji).",
    options: [
      { text: "Liczba wykonanych iteracji przekracza zadaną wartość maksymalną.", isCorrect: true },
      { text: "Wartość funkcji $|f(x_n)| < \\text{tol}$.", isCorrect: true },
      { text: "Zmiana wartości zmiennej niezależnej $x_n$ w kolejnych iteracjach jest mniejsza od zadanej tolerancji $|x_n - x_{n-1}| < \\text{tol}$.", isCorrect: true },
      { text: "Wartość funkcji $f(x_n) < \\text{tol}$.", isCorrect: false }
    ],
    explanation: "Poprawne kryteria stopu to limit iteracji, mała wartość bezwzględna $|f(x_n)| < \\text{tol}$ oraz mała długość kroku $|x_n - x_{n-1}| < \\text{tol}$. Warunek $f(x_n) < \\text{tol}$ bez modułu jest błędny — każda ujemna wartość np. $f(x_n) = -1000$ natychmiast by go spełniła!"
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Macierz $A_{n \\times n}$ jest operatorem przekształcenia przestrzeni $\\mathbb{R}^n$ w przestrzeń $\\mathbb{R}^n$. Rozkład SVD pokazuje, że jest to przekształcenie złożone obrotów w jednej przestrzeni (dziedzinie), skalowania i obrotów w przestrzeni obrazu. Liczba możliwych, niezależnych obrotów w jednej przestrzeni dla $n = 2$ jest równa $1$, dla $n = 3$ wynosi ona $3$. Wybierz poprawną odpowiedź.",
    options: [
      { text: "Dla $n = 4$ liczba obrotów to $6$, dla $n = 5$ liczba obrotów to $10$.", isCorrect: true },
      { text: "Dla $n = 4$ liczba obrotów to $5$, dla $n = 5$ liczba obrotów to $7$.", isCorrect: false },
      { text: "Dla $n = 4$ liczba obrotów to $6$, dla $n = 5$ liczba obrotów to $12$.", isCorrect: false },
      { text: "Dla $n = 4$ liczba obrotów to $4$, dla $n = 5$ liczba obrotów to $5$.", isCorrect: false }
    ],
    explanation: "Niezależny obrót w $\\mathbb{R}^n$ odbywa się w płaszczyźnie wyznaczonej przez parę osi — takich par jest $\\binom{n}{2} = \\frac{n(n-1)}{2}$ (co zgadza się z liczbą stopni swobody: dwa obroty $2 \\cdot \\frac{n(n-1)}{2}$ + $n$ skalowań = $n^2$ elementów macierzy!). Dla $n=4$: $\\frac{4\\cdot 3}{2} = 6$, dla $n=5$: $\\frac{5\\cdot 4}{2} = 10$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Ortogonalizacja metodą odbić zwierciadlanych Householdera. Zaznacz prawdziwe zdania odnoszące się do tej metody.",
    options: [
      { text: "Odbicia zwierciadlane Householdera są odbiciami względem odpowiednich wersorów układu współrzędnych.", isCorrect: false },
      { text: "Jest numerycznie stabilna.", isCorrect: true },
      { text: "Umożliwia paralelizację – równoległe zerowanie elementów kilku kolumn macierzy.", isCorrect: false },
      { text: "Unika niebezpieczeństwa utraty cyfr znaczących w operacji dodawania lub odejmowania.", isCorrect: true }
    ],
    explanation: "Metoda Householdera jest bezwarunkowo stabilna numerycznie i poprzez dobór znaku w wektorze odbicia unika utraty cyfr znaczących. Odbicia wykonuje się względem hiperpłaszczyzn (nie wersorów), a zerowanie kolejnych kolumn jest sekwencyjne (w przeciwieństwie do obrotów Givensa, które łatwiej zrównoleglić na macierzach rzadkich)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Rozkład Cholesky'ego istnieje dla wszystkich",
    options: [
      { text: "Macierzy rzadkich.", isCorrect: false },
      { text: "Macierzy trójkątnych dolnych.", isCorrect: false },
      { text: "Każdej macierzy postaci $A^T A$, gdzie $A$ jest macierzą nieosobliwą.", isCorrect: true },
      { text: "Macierzy symetrycznych i dodatnio określonych.", isCorrect: true },
      { text: "Każdej macierzy postaci $AA^T$, gdzie $A$ jest macierzą nieosobliwą.", isCorrect: true },
      { text: "Macierzy ortogonalnych.", isCorrect: false }
    ],
    explanation: "Rozkład Cholesky'ego istnieje dla każdej macierzy symetrycznej i dodatnio określonej. Jeśli $A$ jest nieosobliwa, to zarówno $A^T A$, jak i $AA^T$ są symetryczne oraz dodatnio określone ($x^T A^T A x = \\|Ax\\|_2^2 > 0$ dla $x \\ne 0$), więc rozkład Cholesky'ego dla nich zawsze istnieje."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "W którym przypadku metoda Newtona-Raphsona (stycznych) z pewnością zbiega do rozwiązania?",
    options: [
      { text: "Gdy funkcja jest ciągła.", isCorrect: false },
      { text: "Gdy funkcja jest kwadratowa.", isCorrect: false },
      { text: "Gdy funkcja jest kombinacją liniową funkcji trygonometrycznych.", isCorrect: false },
      { text: "Gdy funkcja jest liniowa.", isCorrect: true },
      { text: "Gdy funkcja jest różniczkowalna.", isCorrect: false }
    ],
    explanation: "Dla (niestałej) funkcji liniowej styczna pokrywa się z wykresem samej funkcji, więc metoda Newtona-Raphsona trafia dokładnie w miejsce zerowe już w 1. kroku niezależnie od punktu startowego. Sama ciągłość, różniczkowalność czy bycie funkcją kwadratową ($x^2+1$ nie ma nawet zera rzeczywistego, a w wierzchołku $f'=0$) nie gwarantują zbieżności."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Zagadnienie własne. Zaznacz zdania prawdziwe.",
    options: [
      { text: "Koszt obliczeniowy jednej iteracji metody potęgowej i jednej iteracji odwrotnej metody potęgowej jest taki sam.", isCorrect: false },
      { text: "Koszt obliczeniowy jednej iteracji algorytmu QR sprowadza się do jednego mnożenia macierzy przez macierz $R \\cdot Q$.", isCorrect: false },
      { text: "W każdej iteracji odwrotnej metody potęgowej konieczne jest rozwiązanie układu równań liniowych z tą samą w każdej iteracji macierzą współczynników.", isCorrect: true },
      { text: "Obie metody – potęgowa i algorytm QR wyznaczania wartości i wektorów własnych – są metodami iteracyjnymi typu fixed-point.", isCorrect: true },
      { text: "Koszt obliczeniowy jednej iteracji metody potęgowej sprowadza się do jednego mnożenia wektora przez macierz i normalizacji jednego wektora.", isCorrect: true }
    ],
    explanation: "Jedna iteracja metody potęgowej to tylko mnożenie macierzy przez wektor i normalizacja ($O(n^2)$). W odwrotnej metodzie potęgowej rozwiązujemy układ $(A - qI)y = x_k$ z tą samą macierzą w każdej iteracji (po rozkładzie LU to dwa podstawiania trójkątne — inny koszt niż zwykłe mnożenie). W algorytmie QR w każdej iteracji trzeba najpierw wykonać cały rozkład QR ($O(n^3)$), a dopiero potem mnożyć $RQ$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2024",
    text: "Metody iteracyjne rozwiązywania układu równań liniowych $Ax = b$.",
    options: [
      { text: "Jeżeli dla danego układu równań liniowych metoda Jacobiego jest zbieżna, to metoda Gaussa-Seidela też jest zbieżna.", isCorrect: true },
      { text: "Wartości elementów wektora $b$ nie mają wpływu na to, czy ciąg iteracyjny będzie / nie będzie zbieżny.", isCorrect: true },
      { text: "O tym, czy ciąg iteracyjny będzie / nie będzie zbieżny decyduje wybór punktu startowego.", isCorrect: false },
      { text: "Dla każdej wartości współczynnika relaksacji $\\omega$ metoda relaksacyjna jest szybciej zbieżna niż metoda Jacobiego.", isCorrect: false },
      { text: "Punktem startowym nie może być wektor zerowy (wszystkie elementy wektora równe zeru).", isCorrect: false }
    ],
    explanation: "Zbieżność metod iteracyjnych dla $Ax = b$ zależy wyłącznie od macierzy iteracji (jej promienia spektralnego $\\rho(M) < 1$), czyli od macierzy $A$ — nie zależy ani od wektora $b$, ani od punktu startowego (którym śmiało może być wektor zerowy). Metoda SOR wymaga $0 < \\omega < 2$ (poza tym zakresem jest rozbieżna). Zgodnie z kluczem kursu (twierdzenie Steina-Rosenberga dla typowych macierzy) zbieżność Jacobiego pociąga za sobą zbieżność Gaussa-Seidela."
  },

  // =========================================================================
  // ŹRÓDŁO 3: numeryczne2026-2027.pdf (unikalne pytania)
  // =========================================================================
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Zaznacz prawdziwe zdania odnoszące się do stabilności procesu ortogonalizacji. Wybierz wszystkie poprawne:",
    options: [
      { text: "Stabilność algorytmu ortogonalizacji Householdera osiąga się przez wykonanie w każdej iteracji dwóch odbić zwierciadlanych względem tej samej hiperpłaszczyzny.", isCorrect: false },
      { text: "Algorytm ortogonalizacji Householdera jest numerycznie stabilny dla dowolnych danych.", isCorrect: true },
      { text: "Algorytm ortogonalizacji Grama-Schmidta jest numerycznie stabilny dla dowolnych danych.", isCorrect: false },
      { text: "W każdej iteracji procesu Grama-Schmidta odbicie zwierciadlane kolejnego wektora jest wykonywane względem hiperpłaszczyzny prostopadłej do tego wektora.", isCorrect: false }
    ],
    explanation: "Ortogonalizacja Householdera jest bezwarunkowo stabilna numerycznie (a dwa odbicia względem tej samej hiperpłaszczyzny dałyby identyczność!). Klasyczny Gram-Schmidt jest niestabilny numerycznie (dla prawie liniowo zależnych wektorów gubi ortogonalność) i używa rzutowania, a nie odbić zwierciadlanych."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Zadanie najmniejszych kwadratów. Przyjmijmy, że zmienną niezależną jest $x$, a zmienną zależną $y$. Funkcja aproksymująca ma postać $f(x) = a_0 + a_1 x$. Odległość każdego punktu danych od funkcji aproksymującej jest liczona. Wybierz wszystkie poprawne:",
    options: [
      { text: "wzdłuż kierunku osi zmiennej niezależnej.", isCorrect: false },
      { text: "w kierunku prostopadłym do prostej będącej wykresem funkcji aproksymującej.", isCorrect: false },
      { text: "wzdłuż dowolnie wybranego kierunku.", isCorrect: false },
      { text: "wzdłuż kierunku osi zmiennej zależnej.", isCorrect: true }
    ],
    explanation: "W zwyczajnej metodzie najmniejszych kwadratów (OLS) minimalizujemy $\\sum (y_i - f(x_i))^2$, czyli pionowe odległości punktów od wykresu funkcji — mierzone wzdłuż osi zmiennej zależnej $y$. Odległości prostopadłe minimalizuje dopiero TLS (Total Least Squares)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Zaznacz macierze ortogonalne",
    options: [
      { text: "$\\begin{bmatrix} \\alpha & -\\alpha \\\\ \\alpha & \\alpha \\end{bmatrix}$ dla dowolnego kąta $\\alpha$", isCorrect: false },
      { text: "macierz permutacji tj. macierz kwadratowa $n \\times n$, w której każdy wiersz ma dokładnie $1$ element równy $1$ i jednocześnie każda kolumna ma dokładnie jeden element równy $1$. Pozostałe elementy macierzy są zerami.", isCorrect: true },
      { text: "$\\begin{bmatrix} \\cos \\alpha & -\\sin \\alpha \\\\ \\sin \\alpha & \\cos \\alpha \\end{bmatrix}$ dla dowolnego kąta $\\alpha$", isCorrect: true },
      { text: "$\\begin{bmatrix} \\cos^2(\\alpha) & -\\sin^2(\\alpha) \\\\ \\sin^2(\\alpha) & \\cos^2(\\alpha) \\end{bmatrix}$ dla dowolnego kąta $\\alpha$", isCorrect: false }
    ],
    explanation: "Macierz permutacji ma w kolumnach różne wersory bazy kanonicznej, więc $P^T P = I$. Macierz obrotu spełnia $\\cos^2\\alpha + \\sin^2\\alpha = 1$ oraz $\\cos\\alpha(-\\sin\\alpha) + \\sin\\alpha\\cos\\alpha = 0$, więc jest ortogonalna dla każdego $\\alpha$. Macierz z $\\alpha$ ma długość kolumn $\\sqrt{2}|\\alpha|$ (jednostkowa tylko dla $|\\alpha| = \\sqrt{2}/2$), a w ostatniej $\\cos^4\\alpha + \\sin^4\\alpha \\ne 1$ w ogólności."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Które z wymienionych wektorów są wektorami jednostkowymi, jeżeli w przestrzeni $\\mathbb{R}^2$ przyjmujemy normę $\\|\\cdot\\|_\\infty$?",
    options: [
      { text: "Wektor o współrzędnych $[0.6, \\; 0.8]$.", isCorrect: false },
      { text: "Wektor o współrzędnych $[1, \\; -1]$.", isCorrect: true },
      { text: "Wektor o współrzędnych $[-1, \\; 0]$.", isCorrect: true },
      { text: "Wektor o współrzędnych $[1.5, \\; -0.5]$.", isCorrect: false }
    ],
    explanation: "Norma nieskończoność (maksimum) to $\\|x\\|_\\infty = \\max_i |x_i|$. Dla $[1, -1]$ daje $\\max(1, 1) = 1$, dla $[-1, 0]$ daje $\\max(1, 0) = 1$. Dla $[0.6, 0.8]$ wynosi $0.8$ (to wektor jednostkowy w normie $\\|\\cdot\\|_2$, nie $\\|\\cdot\\|_\\infty$!), a dla $[1.5, -0.5]$ wynosi $1.5$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Które z poniższych metod są metodami gradientowymi pierwszego rzędu?",
    options: [
      { text: "metoda RMSProp", isCorrect: true },
      { text: "metoda BFGS", isCorrect: false },
      { text: "metoda Adam", isCorrect: true },
      { text: "metoda z pędem Nesterowa", isCorrect: true },
      { text: "metoda gradientu prostego", isCorrect: true },
      { text: "metoda Newtona", isCorrect: false }
    ],
    explanation: "Gradient prosty, metoda z pędem Nesterowa, RMSProp i Adam wykorzystują wyłącznie pierwsze pochodne (gradient) — są metodami pierwszego rzędu. Metoda Newtona używa drugich pochodnych (hesjanu), a BFGS to metoda quasi-Newtonowska (drugiego rzędu / superliniowa, przybliżająca odwrotność hesjanu)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "W przypadku aproksymacji liniowej algorytm wyznaczania wartości parametrów funkcji aproksymującej wymaga wcześniejszego wyboru:",
    options: [
      { text: "Klasy funkcji aproksymującej.", isCorrect: true },
      { text: "Punktu startowego (początkowych wartości parametrów funkcji aproksymującej).", isCorrect: false },
      { text: "Liczby iteracji algorytmu.", isCorrect: false },
      { text: "Liczby parametrów funkcji aproksymującej.", isCorrect: true }
    ],
    explanation: "Aproksymacja liniowa sprowadza się do bezpośredniego rozwiązania układu równań liniowych (np. $X^T X a = X^T y$ lub przez QR), więc NIE wymaga punktu startowego ani liczby iteracji. Trzeba jedynie wybrać klasę funkcji bazowych i liczbę parametrów (np. stopień wielomianu)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Zaznacz, które określenia wartości i wektorów macierzy są tożsame (można używać zamiennie)",
    options: [
      { text: "osobliwe $\\equiv$ szczególne $\\equiv$ singularne", isCorrect: true },
      { text: "osobliwe $\\equiv$ szczególne", isCorrect: true },
      { text: "szczególne $\\equiv$ własne", isCorrect: false },
      { text: "własne $\\equiv$ osobliwe", isCorrect: false }
    ],
    explanation: "W polskiej terminologii angielskie 'singular values/vectors' tłumaczy się zamiennie jako wartości/wektory szczególne, osobliwe lub singularne. Natomiast wartości własne (eigenvalues) to inne pojęcie — istnieją tylko dla macierzy kwadratowych i mogą być ujemne lub zespolone."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Zaznacz zdania **fałszywe**.",
    options: [
      { text: "W totalnej aproksymacji najmniejszych kwadratów (TLS) minimalizowana jest suma kwadratów odległości danych aproksymowanych od funkcji aproksymującej (w interpretacji graficznej - odległości danych aproksymowanych od wykresu funkcji aproksymującej mierzonej wzdłuż prostopadłej do wykresu funkcji).", isCorrect: false },
      { text: "W standardowej aproksymacji najmniejszych kwadratów (OLS) minimalizowana jest suma kwadratów różnicy wartości aproksymowanych i aproksymujących.", isCorrect: false },
      { text: "W totalnej aproksymacji najmniejszych kwadratów (TLS) minimalizowana jest suma kwadratów różnicy wartości aproksymowanych i aproksymujących.", isCorrect: true },
      { text: "W standardowej aproksymacji najmniejszych kwadratów (OLS) minimalizowana jest suma kwadratów odległości danych aproksymowanych od funkcji aproksymującej (w interpretacji graficznej - odległości danych aproksymowanych od wykresu funkcji aproksymującej mierzonej wzdłuż prostopadłej do wykresu funkcji).", isCorrect: true }
    ],
    explanation: "Uwaga na polecenie: szukamy zdań FAŁSZYWYCH! W OLS minimalizujemy pionowe różnice wartości $y_i - f(x_i)$, a w TLS odległości prostopadłe do wykresu. Zdania C i D zamieniają te definicje miejscami, więc oba są fałszywe (czyli są poprawnymi odpowiedziami w tym pytaniu)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Sposobem na zminimalizowanie efektu Rungego w interpolacji danych postaci $(x_i, y_i)$ jest:",
    options: [
      { text: "Wybór węzłów interpolacji w taki sposób, aby współrzędne $x_i$ były zerami wielomianu Czebyszewa.", isCorrect: true },
      { text: "Zwiększenie liczby węzłów (punktów danych).", isCorrect: false },
      { text: "Wybór węzłów interpolacji w taki sposób, aby były rozmieszczone równomiernie w przedziale interpolacji.", isCorrect: false },
      { text: "Zastosowanie wielomianu interpolacyjnego Lagrange'a.", isCorrect: false }
    ],
    explanation: "Efekt Rungego polega na gwałtownych oscylacjach na krańcach przedziału przy zwiększaniu liczby równoodległych węzłów (niezależnie od postaci wzoru — Lagrange daje ten sam wielomian!). Zagęszczenie węzłów przy końcach przedziału (zera wielomianu Czebyszewa) skutecznie tłumi te oscylacje."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Dla dowolnej rzeczywistej macierzy $A_{m \\times n}, \\; m \\ne n$ tworzymy dwie macierze: $B_1 = AA^T$ oraz $B_2 = A^T A$. Zaznacz zdanie prawdziwe.",
    options: [
      { text: "Macierze $B_1$ i $B_2$ mają te same wymiary.", isCorrect: false },
      { text: "Wektory własne tych macierzy związane z niezerowymi wartościami własnymi tworzą zbiór ortogonalny.", isCorrect: true },
      { text: "Wartości własne macierzy $B_1$ i $B_2$ są kwadratami wartości szczególnych macierzy $A$.", isCorrect: true },
      { text: "Macierze $B_1$ i $B_2$ zawsze mają takie same niezerowe wartości własne.", isCorrect: true },
      { text: "Wartości własne macierzy $B_1$ i $B_2$ nie istnieją, bo nie są to macierze kwadratowe.", isCorrect: false },
      { text: "Wartości szczególne macierzy $B_1$ i $B_2$ mogą mieć różne wartości szczególne.", isCorrect: false }
    ],
    explanation: "Macierz $B_1 = AA^T$ ma wymiar $m \\times m$, a $B_2 = A^T A$ ma wymiar $n \\times n$ — obie są kwadratowe i symetryczne, ale dla $m \\ne n$ mają różne wymiary. Ich niezerowe wartości własne są identyczne i równe $\\sigma_i^2$, a odpowiadające im wektory własne (kolumny $U$ i $V$ z SVD) tworzą układy ortogonalne."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Wybierz wszystkie poprawne zdania na temat metody Grama-Schmidta.",
    options: [
      { text: "Liczba iteracji algorytmu jest równa liczbie kolumn macierzy $A$.", isCorrect: true },
      { text: "Liczba iteracji algorytmu nie zależy od rozmiaru macierzy.", isCorrect: false },
      { text: "Metoda ta prowadzi do przedstawienia macierzy w postaci iloczynu macierzy ortogonalnej i macierzy trójkątnej.", isCorrect: true },
      { text: "Klasyczny algorytm jest stabilny numerycznie.", isCorrect: false }
    ],
    explanation: "Ortogonalizacja Grama-Schmidta przetwarza po kolei każdą kolumnę macierzy $A$ (liczba kroków = liczba kolumn) i prowadzi do rozkładu $A = QR$ (ortogonalna $\\times$ górnotrójkątna). Jej klasyczna wersja nie jest jednak stabilna numerycznie."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Ze zjawiskiem nadmiernego dopasowania (overfitting) mamy do czynienia, gdy:",
    options: [
      { text: "Błąd w zbiorze uczącym/treningowym jest duży, a błąd w zbiorze testowym jest niewielki.", isCorrect: false },
      { text: "Błąd w zbiorze uczącym/treningowym oraz testowym jest niewielki.", isCorrect: false },
      { text: "Błąd w zbiorze uczącym/treningowym jest niewielki, a błąd w zbiorze testowym jest duży.", isCorrect: true },
      { text: "Błąd w zbiorze uczącym/treningowym oraz testowym jest duży.", isCorrect: false }
    ],
    explanation: "Przeuczenie (overfitting) oznacza, że model „wykuł na pamięć” dane treningowe wraz z ich szumem (bardzo mały błąd treningowy), przez co traci zdolność uogólniania i ma duży błąd na nowych danych (zbiorze testowym)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Należy zaznaczyć zdania prawdziwe.",
    options: [
      { text: "Istnieją algorytmy wyznaczania dokładnych (pomijając błędy numeryczne) wartości własnych macierzy $A_{n \\times n}$ (dla dowolnego naturalnego $n$) w skończonej liczbie kroków.", isCorrect: false },
      { text: "Każda rzeczywista, symetryczna macierz $A_{n \\times n}$ ma $n$ nieujemnych wartości własnych.", isCorrect: false },
      { text: "Rozkład SVD macierzy $A$ można wyznaczyć stosując algorytmy wyznaczania wartości i wektorów własnych macierzy $AA^T$ i $A^T A$.", isCorrect: true },
      { text: "Istnieją algorytmy wyznaczania dokładnych (pomijając błędy numeryczne) wartości szczególnych macierzy $A_{n \\times n}$ (dla dowolnego naturalnego $n$) w skończonej liczbie kroków.", isCorrect: false },
      { text: "Rozkład SVD macierzy $A_{m \\times n}$ można wyznaczyć rozwiązując układ $m$ równań liniowych z $n$ niewiadomymi.", isCorrect: false }
    ],
    explanation: "Z twierdzenia Abela-Ruffiniego dla $n \\ge 5$ nie istnieje żaden skończony algorytm wyznaczający dokładne pierwiastki wielomianu charakterystycznego, a więc ani dokładnych wartości własnych, ani wartości szczególnych (każda metoda musi być iteracyjna!). Symetryczna macierz rzeczywista ma rzeczywiste wartości własne, ale mogą być ujemne (np. $-I$). Natomiast SVD można wyznaczyć przez zagadnienie własne dla $AA^T$ i $A^T A$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Węzły interpolacji. Zaznacz zdania prawdziwe. Wybierz wszystkie poprawne:",
    options: [
      { text: "Węzły interpolacji mają wartości takie, aby było możliwe uporządkowanie $x_0 < x_1 < \\dots < x_n$.", isCorrect: true },
      { text: "Odległości między sąsiednimi węzłami w sześciennej interpolacji sklejanej nie muszą być takie same.", isCorrect: true },
      { text: "Wartości węzłów są dozwolone, jeżeli spełniają warunek $x_0 \\le x_1 \\le \\dots \\le x_n$.", isCorrect: false },
      { text: "Każdy z $n-1$ węzłów $x_1, x_2, \\dots, x_{n-1}$ leżących wewnątrz przedziału interpolacji $[x_0, x_n]$ może mieć dowolną wartość z przedziału otwartego $(x_0, x_n)$.", isCorrect: false }
    ],
    explanation: "Węzły interpolacji muszą być parami różne ($x_0 < x_1 < \\dots < x_n$), więc ani warunek $\\le$, ani „dowolna wartość” (pozwalająca na pokrycie się dwóch węzłów) nie są poprawne. Funkcje sklejane (splajny sześcienne) działają bez problemu na nierównoodległych węzłach."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Które z poniższych funkcji **nie mogą** być funkcjami aproksymującymi w problemie aproksymacji liniowej. Zaznacz **wszystkie** poprawne odpowiedzi",
    options: [
      { text: "$f(x) = a_0 + a_1 x + a_2 x^2 + \\dots + a_n x^n$", isCorrect: false },
      { text: "$f(x) = \\sum_{n=0}^{N} a_n (\\sin(nx) + \\cos(nx))$", isCorrect: false },
      { text: "$f(x) = \\sum_{n=0}^{N} \\sin(a_n) x^n + \\cos(a_n) x^n$", isCorrect: true },
      { text: "$f(x) = \\sum_{n=0}^{N} a_n \\sin(nx)$", isCorrect: false },
      { text: "$f(x) = \\sum_{n=0}^{N} a_n (e^{a_n x} + \\cos(nx))$", isCorrect: true },
      { text: "$f(x) = a_0 a_1 x + a_1 a_2 x + a_2 a_3 x + \\dots + a_{n-1} a_n x$", isCorrect: true },
      { text: "$f(x) = \\sum_{n=0}^{N} a_n \\frac{e^{-nx}}{x^2}$", isCorrect: false }
    ],
    explanation: "Aproksymacja liniowa oznacza liniowość względem SZUKANYCH PARAMETRÓW $a_n$ (funkcje bazowe od $x$ mogą być dowolnie nieliniowe, jak $x^n$, $\\sin(nx)$, $e^{-nx}/x^2$). Funkcje zawierające $\\sin(a_n)$, $e^{a_n x}$ lub iloczyny parametrów $a_k a_{k+1}$ są nieliniowe względem parametrów, więc nie nadają się do aproksymacji liniowej."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Podane poniżej pary liczb — $(x_i, y_i)$, (wartości zmiennej niezależnej $x$ i zależnej $y$) są danymi dla aproksymacji OLS. Zaznacz te zbiory par, które są prawidłowe i wystarczające dla jednoznacznego rozwiązania zadania aproksymacji funkcją $y = a_0 + a_1 x + a_2 x^2$. Wybierz wszystkie poprawne:",
    options: [
      { text: "$\\{(0.0, 0.0), \\; (2.0, 3.0), \\; (2.0, 2.5), \\; (-4.0, 7.0)\\}$", isCorrect: true },
      { text: "$\\{(0.0, 0.0), \\; (2.0, 3.0)\\}$", isCorrect: false },
      { text: "$\\{(0.0, 0.0), \\; (2.0, 3.0), \\; (2.0, 3.0), \\; (4.0, 7.0), \\; (5.0, 12.5)\\}$", isCorrect: true },
      { text: "$\\{(0.0, 0.0), \\; (2.0, 3.0), \\; (2.5, 2.5), \\; (4.0, 7.0)\\}$", isCorrect: true }
    ],
    explanation: "Aby jednoznacznie wyznaczyć 3 parametry paraboli ($a_0, a_1, a_2$) metodą OLS, macierz $X$ musi mieć pełny rząd kolumnowy równy $3$ — co dla wielomianu stopnia $2$ oznacza co najmniej $3$ różne wartości $x_i$. W OLS powtórzenia $x_i$ (nawet identycznych par) są dozwolone, o ile różnych wartości $x_i$ jest $\\ge 3$. Zbiór b) ma tylko 2 punkty, więc nie wyznacza paraboli jednoznacznie."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Wektor $\\mathbf{x} = [0, \\; 1, \\; 0]^T$ **nie** jest wektorem jednostkowym gdy przyjmiemy normę:",
    options: [
      { text: "$\\|\\cdot\\|_2$", isCorrect: false },
      { text: "$\\|\\cdot\\|_1$", isCorrect: false },
      { text: "$\\|\\cdot\\|_\\infty$", isCorrect: false },
      { text: "Dla każdej z wymienionych norm jest wektorem jednostkowym", isCorrect: true }
    ],
    explanation: "Wektor wersorowy $[0, 1, 0]^T$ ma dokładnie jedną niezerową współrzędną równą $1$, więc w każdej z norm $\\|\\cdot\\|_1, \\|\\cdot\\|_2, \\|\\cdot\\|_\\infty$ (i ogólnie w każdej normie $L_p$) jego długość wynosi dokładnie $1$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium 2026/27",
    text: "Efekt Rungego to",
    options: [
      { text: "Pogorszenie jakości interpolacji wielomianowej wraz ze spadkiem liczby węzłów.", isCorrect: false },
      { text: "Poprawa jakości interpolacji będąca efektem większej liczby węzłów (mamy więcej danych, więc możemy dokładniej interpolować daną funkcję).", isCorrect: false },
      { text: "Pogorszenie jakości interpolacji wielomianowej wraz ze wzrostem liczby węzłów.", isCorrect: true },
      { text: "Zjawisko związane z działaniem metody Rungego-Kutty czwartego rzędu (ode45).", isCorrect: false }
    ],
    explanation: "Efekt Rungego to paradoksalne pogorszenie jakości interpolacji wielomianowej (silne oscylacje przy krańcach przedziału) wraz ze zwiększaniem liczby równoodległych węzłów i stopnia wielomianu."
  },

  // =========================================================================
  // ŹRÓDŁO 4: numeryczne_kartkowki_2024.pdf (unikalne pytania)
  // =========================================================================
  {
    category: "Pytania z kolokwiów",
    source: "Kartkówki 2024",
    text: "Załóżmy, że: (1) Algorytm obliczania wartości funkcji $f$ dostarcza wynik z dokładnością do tylko dwóch cyfr znaczących, np. $23, -40, -0.023, 1.9$ itp. W miejscu zerowym $\\bar{x}$, tj. gdy $f(\\bar{x}) = 0$, algorytm zwraca wartość $0.0$. (2) Spełnione są warunki początkowe zastosowanej metody. (3) Miejsce zerowe funkcji $f$ leży poza przedziałem $[-1, 1]$. Zaznacz metody, które dla dowolnej funkcji $f$ (spełniającej ww. założenia) pozwalają obliczyć jej miejsce zerowe $\\bar{x}$ z błędem względnym mniejszym od $10^{-8}$. Wybierz wszystkie poprawne:",
    options: [
      { text: "Stycznych (Newtona-Raphsona)", isCorrect: false },
      { text: "Żadna z wymienionych", isCorrect: false },
      { text: "Regula falsi (domniemanego położenia zera)", isCorrect: false },
      { text: "Bisekcji (połowienia)", isCorrect: true }
    ],
    explanation: "Bisekcja korzysta WYŁĄCZNIE ze znaku funkcji $f(x)$ (a przy 2 cyfrach znaczących znak niezerowej liczby jest zawsze dokładny!). Dzięki temu przedział można zawężać dowolnie daleko (aż do błędu $< 10^{-8}$). Metody stycznych, siecznych i regula falsi używają samych wartości liczbowych $f(x)$ w ilorazach, więc błąd 2 cyfr znaczących zablokuje osiągnięcie dokładności $10^{-8}$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kartkówki 2024",
    text: "Zaznacz zdania prawdziwe. Wybierz wszystkie poprawne:",
    options: [
      { text: "Pivoting w $i$-tym etapie algorytmu Gaussa polega na takiej permutacji wierszy $i, i+1, \\dots, n$ lub kolumn $i, i+1, \\dots, n$ macierzy $A$, aby wartość bezwzględna $i$-tego elementu na przekątnej głównej macierzy była największa.", isCorrect: true },
      { text: "Celem pivotingu jest zmniejszenie wskaźnika uwarunkowania macierzy.", isCorrect: false },
      { text: "W rozwiązywaniu osobliwego układu równań liniowych $Ax = b$ (gdy wyznacznik macierzy $A$ jest równy $0$) pivoting umożliwia znalezienie jednoznacznego rozwiązania tego układu równań.", isCorrect: false },
      { text: "Celem pivotingu jest zmniejszenie błędu numerycznego rozwiązania nieosobliwego układu równań liniowych $Ax = b$.", isCorrect: true }
    ],
    explanation: "Pivoting (wybór elementu głównego) przestawia wiersze/kolumny, by dzielić przez możliwie największy co do modułu element i tym samym minimalizować błędy zaokrągleń. Permutacja wierszy/kolumn jest przekształceniem ortogonalnym, więc NIE zmienia wskaźnika uwarunkowania macierzy, ani nie naprawia układu osobliwego."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kartkówki 2024",
    text: "Rozkład $QR$ rzeczywistej macierzy $A_{n \\times n}$ jest możliwy",
    options: [
      { text: "tylko dla macierzy symetrycznych, dodatnio określonych.", isCorrect: false },
      { text: "tylko dla macierzy ortogonalnych.", isCorrect: false },
      { text: "tylko dla macierzy symetrycznych.", isCorrect: false },
      { text: "dla każdej macierzy kwadratowej.", isCorrect: true }
    ],
    explanation: "Rozkład $QR$ (a w szczególności poprzez odbicia Householdera lub obroty Givensa) istnieje dla każdej macierzy rzeczywistej (kwadratowej, a nawet prostokątnej) — nie wymaga ani symetrii, ani dodatniej określoności, ani nawet nieosobliwości."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kartkówki 2024",
    text: "Podział na „lewe i prawe” definiuje się w kontekście:",
    options: [
      { text: "wartości własnych", isCorrect: false },
      { text: "wektorów własnych", isCorrect: false },
      { text: "wektorów szczególnych", isCorrect: true },
      { text: "wartości szczególnych", isCorrect: false }
    ],
    explanation: "W rozkładzie SVD $A_{m\\times n} = U\\Sigma V^T$ kolumny macierzy $U$ to lewostronne wektory szczególne (w $\\mathbb{R}^m$), a kolumny macierzy $V$ to prawostronne wektory szczególne (w $\\mathbb{R}^n$). Wartości szczególne są skalarami i nie dzielą się na lewe i prawe."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kartkówki 2024",
    text: "Dla jakich macierzy mówimy o wartościach i wektorach własnych?",
    options: [
      { text: "Tylko dla macierzy kwadratowych.", isCorrect: true },
      { text: "Tylko dla macierzy kwadratowych symetrycznych.", isCorrect: false },
      { text: "Dla dowolnych macierzy $m \\times n$.", isCorrect: false },
      { text: "Dla macierzy $m \\times n$, gdzie $m > n$.", isCorrect: false }
    ],
    explanation: "Równanie własne $Ax = \\lambda x$ wymaga, aby wektor $Ax$ należał do tej samej przestrzeni co $x$, co ma sens wyłącznie dla macierzy kwadratowych. Symetria nie jest wymagana (dla niesymetrycznych wartości własne mogą po prostu być zespolone)."
  },

  // =========================================================================
  // ŹRÓDŁO 5: kolos1_numeryczne_22.pdf (unikalne pytania z 2022)
  // =========================================================================
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Metoda $\\Delta^2$ Aitkena",
    options: [
      { text: "może wykorzystać (jako dane wejściowe) ciąg iteracyjny zbieżny liniowo, ale o stałej zbieżności $> 1$.", isCorrect: false },
      { text: "generuje ciąg (przybliżeń rozwiązania), którego wykładnik zbieżności jest równy $2$.", isCorrect: false },
      { text: "zwiększa dwukrotnie stałą zbieżności ciągu przybliżeń.", isCorrect: false },
      { text: "wymaga obliczenia ciągu przybliżeń rozwiązania, który jest zbieżny liniowo.", isCorrect: true }
    ],
    explanation: "Ekstrapolacja $\\Delta^2$ Aitkena służy do przyspieszania zbieżności ciągu zbieżnego liniowo (dla ciągu zbieżnego liniowo stała zbieżności musi spełniać $0 < K < 1$, nigdy $> 1$!). Sama metoda Aitkena przyspiesza zbieżność (daje mniejszy błąd niż oryginalny ciąg), ale w ogólności nie podnosi wykładnika do $2$ (to robi dopiero metoda Steffensena, wplatająca Aitkena z powrotem w iterację)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Która z niżej wymienionych metod ma w ogólnym przypadku najniższy współczynnik zbieżności (jest najwolniej zbieżna)?",
    options: [
      { text: "Metoda Brenta-Dekkera", isCorrect: false },
      { text: "Metoda Newtona (Newtona-Raphsona)", isCorrect: false },
      { text: "Metoda siecznych", isCorrect: false },
      { text: "Metoda Stycznych", isCorrect: false },
      { text: "Metoda bisekcji", isCorrect: true }
    ],
    explanation: "Bisekcja ma zbieżność liniową ($p = 1$, stała $K = 1/2$). Metoda siecznych ma rząd $p \\approx 1.618$, Newtona/stycznych $p = 2$, a hybrydowa metoda Brenta-Dekkera w pobliżu pierwiastka korzysta z odwrotnej interpolacji kwadratowej ($p \\approx 1.84$) lub siecznych."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Metoda rozwiązywania układu równań liniowych z rozkładem macierzy współczynników $A$ na iloczyn macierzy $QR$ wymaga wykonania (po obliczeniu macierzy $Q$ i $R$)",
    options: [
      { text: "najpierw mnożenia $Q^T b$, a następnie podstawiania wstecz.", isCorrect: true },
      { text: "najpierw etapu podstawiania wstecz, a następnie mnożenia przez $Q^T$.", isCorrect: false },
      { text: "etapu podstawiania wstecz i etapu podstawiania w przód - w dowolnej kolejności.", isCorrect: false },
      { text: "jednego etapu podstawiania - albo wstecz albo w przód.", isCorrect: false }
    ],
    explanation: "Z $QRx = b$ mnożymy najpierw lewostronnie przez $Q^T$ (otrzymując $Rx = Q^T b$), a potem rozwiązujemy układ górnotrójkątny metodą podstawiania wstecz. (Na oryginalnym screenie z 2022 była literówka $Q^t x$ zamiast $Q^T b$)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Dla macierzy $m \\times n$ wzór $\\|A\\| = \\max_{i=1,\\dots,m} \\sum_{j=1}^{n} |a_{i,j}|$ opisuje normę",
    options: [
      { text: "$\\infty$", isCorrect: true },
      { text: "$1$", isCorrect: false },
      { text: "$2$", isCorrect: false },
      { text: "$0$", isCorrect: false }
    ],
    explanation: "Maksymalna suma modułów w wierszu (sumowanie po $j$ przy ustalonym wierszu $i$) to norma wierszowa, czyli norma $\\|\\cdot\\|_\\infty$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Postaci liczb w formacie zmiennoprzecinkowym (IEEE 754 double, szesnastkowo): `001 0000000000000` – kod liczby `realmin`, `3ff 0000000000000` – kod liczby $1$, `3ff fffffffffffff` – kod liczby $2 - \\varepsilon$, `400 0000000000000` – kod liczby $2$, `7fe fffffffffffff` – kod liczby `realmax`. Przyjmijmy oznaczenie: $L[a, b]$ – liczba kodów przeznaczonych dla liczb z przedziału $[a, b]$. Należy zaznaczyć wszystkie prawdziwe zdania.",
    options: [
      { text: "$L[\\text{realmin}, 1] = L[1, 2]$", isCorrect: false },
      { text: "$L[\\text{realmin}, 2] = L[2 - \\varepsilon, \\text{realmin}]$", isCorrect: false },
      { text: "Kod liczby $8 - \\varepsilon$ w formacie zmiennoprzecinkowym: `401 fffffffffffff`", isCorrect: false },
      { text: "Kod liczby $8 - \\varepsilon$ w formacie zmiennoprzecinkowym: `402 0000000000000`", isCorrect: true }
    ],
    explanation: "W przedziale $[4, 8)$ (cecha `401`) odstęp między kolejnymi liczbami wynosi $4\\varepsilon$, więc największą liczbą mniejszą od $8$ jest `401 fffffffffffff` $= 8 - 4\\varepsilon$. Liczba $8 - \\varepsilon$ leży znacznie bliżej $8$ niż $8 - 4\\varepsilon$, więc po zaokrągleniu ma dokładnie kod liczby $8$, czyli `402 0000000000000`!"
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Wzór $\\|A\\| = \\sqrt{\\max\\{\\sigma(A^T A)\\}}$ opisuje normę",
    options: [
      { text: "$0$", isCorrect: false },
      { text: "$\\infty$", isCorrect: false },
      { text: "$1$", isCorrect: false },
      { text: "$2$", isCorrect: true }
    ],
    explanation: "Pierwiastek z największej wartości własnej macierzy $A^T A$ (czyli największa wartość szczególna $\\sigma_{\\max}(A)$) to definicja normy spektralnej, czyli macierzowej normy $\\|\\cdot\\|_2$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Niech `realmax` oznacza maksymalną liczbę wymierną, mniejszą od reprezentowanych przez symbol INF. Należy wskazać przedział, z którego wszystkie liczby całkowite są zapisywane w formacie zmiennoprzecinkowym bez błędu zaokrąglenia.",
    options: [
      { text: "Każda liczba całkowita jest reprezentowana bez błędu zaokrąglenia.", isCorrect: false },
      { text: "$[0, \\text{realmax}]$", isCorrect: false },
      { text: "$[-2^{p+1}, 2^{p+1}]$, $p$ - liczba bitów mantysy", isCorrect: true },
      { text: "$[-2^{c+1}, 2^{c+1}]$, $c$ - liczba bitów cechy", isCorrect: false },
      { text: "$[-\\text{realmax}, \\text{realmax}]$", isCorrect: false }
    ],
    explanation: "Dzięki niejawnemu bitowi wiodącemu mantysa $p$-bitowa ma $p+1$ bitów precyzji. Dopóki odstęp między kolejnymi liczbami wynosi $\\le 1$ (czyli aż do $2^{p+1}$), każda liczba całkowita jest reprezentowana dokładnie (dla double $p=52 \\implies [-2^{53}, 2^{53}]$)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Wektor $\\mathbf{x} = [-1, \\; \\sqrt{2}/2, \\; 1/4]^T$ jest wektorem jednostkowym gdy przyjmiemy normę:",
    options: [
      { text: "$\\|\\cdot\\|_\\infty$", isCorrect: true },
      { text: "Dla każdej z wymienionych norm nie jest wektorem jednostkowym", isCorrect: false },
      { text: "$\\|\\cdot\\|_1$", isCorrect: false },
      { text: "$\\|\\cdot\\|_2$", isCorrect: false }
    ],
    explanation: "$\\|\\mathbf{x}\\|_\\infty = \\max(|-1|, \\sqrt{2}/2, 1/4) = 1$, więc w normie maksimum jest to wektor jednostkowy. W normach $\\|\\cdot\\|_1$ i $\\|\\cdot\\|_2$ jego norma przekracza $1$ (sama pierwsza współrzędna daje już $1$, a pozostałe są niezerowe)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Modyfikacja metody stycznych prowadząca do metody nazywanej „Uproszczoną metodą Newtona” odróżnia się od oryginalnej metody stycznych tym, że ...",
    options: [
      { text: "nie wymaga obliczania pochodnej funkcji.", isCorrect: false },
      { text: "obliczanie wartości pochodnej $f'(x_i)$ jest zastąpione przyjęciem, że $f'(x_i) = f'(x_0)$.", isCorrect: true },
      { text: "iteracje są kończone gdy funkcja pierwszy raz zmieni znak, tj. gdy $f(x_{i-1}) \\cdot f(x_i) \\le 0$.", isCorrect: false },
      { text: "w każdej iteracji wartość pochodnej funkcji jest przybliżana skończonym ilorazem różnicowym.", isCorrect: false }
    ],
    explanation: "W uproszczonej metodzie Newtona pochodną $f'(x_0)$ liczy się tylko raz w punkcie startowym i używa stałego nachylenia we wszystkich iteracjach ($x_{i+1} = x_i - f(x_i)/f'(x_0)$). Zyskuje się na koszcie iteracji kosztem spadku zbieżności z kwadratowej do liniowej."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Dla macierzy $m \\times n$ wzór $\\|A\\| = \\max_{j=1,\\dots,n} \\sum_{i=1}^{m} |a_{i,j}|$ opisuje normę",
    options: [
      { text: "$1$", isCorrect: true },
      { text: "$0$", isCorrect: false },
      { text: "$2$", isCorrect: false },
      { text: "$\\infty$", isCorrect: false }
    ],
    explanation: "Maksymalna suma modułów w kolumnie (sumowanie po wierszach $i$ przy ustalonej kolumnie $j$) to norma kolumnowa, czyli norma $\\|\\cdot\\|_1$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Wektor $\\mathbf{x} = [-1/2, \\; 1/4, \\; -1/4]^T$ jest wektorem jednostkowym gdy przyjmiemy normę:",
    options: [
      { text: "$\\|\\cdot\\|_\\infty$", isCorrect: false },
      { text: "Dla każdej z wymienionych norm nie jest wektorem jednostkowym", isCorrect: false },
      { text: "$\\|\\cdot\\|_2$", isCorrect: false },
      { text: "$\\|\\cdot\\|_1$", isCorrect: true }
    ],
    explanation: "$\\|\\mathbf{x}\\|_1 = |-1/2| + |1/4| + |-1/4| = 1/2 + 1/4 + 1/4 = 1$. W normie $\\|\\cdot\\|_\\infty$ wynosi $1/2$, a w $\\|\\cdot\\|_2$ wynosi $\\sqrt{6}/4 \\ne 1$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Za pomocą metody przekształceń elementarnych Gaussa możemy:",
    options: [
      { text: "Znaleźć odwrotność dowolnej macierzy osobliwej $A$", isCorrect: false },
      { text: "Rozwiązać w skończonym czasie dowolny układ równań liniowych $Ax = b$ z osobliwą macierzą $A$", isCorrect: false },
      { text: "Rozwiązać w skończonym czasie dowolny układ równań liniowych $Ax = b$ z nieosobliwą macierzą kwadratową $A$", isCorrect: true },
      { text: "Znaleźć odwrotność dowolnej macierzy nieosobliwej $A$", isCorrect: true }
    ],
    explanation: "Eliminacja Gaussa (i Gaussa-Jordana na macierzy rozszerzonej $[A|I]$) jest metodą bezpośrednią — w skończonej liczbie kroków rozwiązuje każdy nieosobliwy układ $Ax = b$ i wyznacza odwrotność $A^{-1}$ dowolnej macierzy nieosobliwej. Macierz osobliwa nie ma odwrotności."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Załóżmy, że mantysa jest zapisywana w polu o długości $p$ bitów. Wtedy maksymalny **względny** błąd zaokrąglenia liczby z przedziału $[4, 8)$ wynosi:",
    options: [
      { text: "$2^{-p}$", isCorrect: false },
      { text: "$2^{-p+1}$", isCorrect: false },
      { text: "$2^{-p-1}$", isCorrect: true },
      { text: "$0.5 \\cdot 2^p$", isCorrect: false }
    ],
    explanation: "W przedziale $[4, 8)$ odstęp między liczbami to $4 \\cdot 2^{-p}$, więc maksymalny błąd bezwzględny (połowa odstępu) to $2 \\cdot 2^{-p} = 2^{-p+1}$. Dzieląc go przez najmniejszą liczbę z przedziału ($x = 4 = 2^2$), otrzymujemy maksymalny błąd względny: $\\frac{2^{-p+1}}{4} = 2^{-p-1}$ (stały dla wszystkich przedziałów znormalizowanych!)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Metodę Steffensena rozwiązywania równania nieliniowego można interpretować jako modyfikację metody siecznych lub stycznych. Modyfikacja ta prowadzi do (należy zaznaczyć wszystkie prawdziwe opcje):",
    options: [
      { text: "zwiększenia rzędu (wykładnika) zbieżności w stosunku do rzędu metody siecznych.", isCorrect: true },
      { text: "uzyskania gwarancji zbieżności ciągu iteracyjnego.", isCorrect: false },
      { text: "zwiększenia kosztu obliczeniowego jednej iteracji - w stosunku do metody siecznych.", isCorrect: true },
      { text: "zmniejszenia kosztu obliczeniowego jednej iteracji - w stosunku do metody stycznych.", isCorrect: false }
    ],
    explanation: "Metoda Steffensena zastępuje pochodną ilorazem $(f(x+f(x)) - f(x))/f(x)$, osiągając zbieżność kwadratową $p = 2$ (wyższą niż $1.618$ w metodzie siecznych) bez konieczności znajomości wzoru pochodnej. Wymaga jednak 2 obliczeń funkcji $f$ na iterację (więcej niż 1 w siecznych), nie daje gwarancji zbieżności, a względem metody stycznych nie zawsze zmniejsza koszt (bo $f$ może być droższe niż $f'$, choć w kluczu 2022 bywało rozważane w kontekście braku pochodnej — pamiętaj tę różnicę!)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Standard IEEE 754 dotyczy",
    options: [
      { text: "reprezentacji liczb stałoprzecinkowych", isCorrect: false },
      { text: "realizacji operacji matematycznych w procesorze x86", isCorrect: false },
      { text: "reprezentacji liczb zmiennoprzecinkowych", isCorrect: true },
      { text: "reprezentacji liczb typu int", isCorrect: false }
    ],
    explanation: "IEEE 754 to powszechny standard reprezentacji i arytmetyki liczb zmiennoprzecinkowych (m.in. float32 / single i float64 / double)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Macierz źle uwarunkowana to macierz o",
    options: [
      { text: "dużej liczbie wymiarów", isCorrect: false },
      { text: "dużej normie", isCorrect: false },
      { text: "wysokim wskaźniku uwarunkowania", isCorrect: true }
    ],
    explanation: "O uwarunkowaniu decyduje wskaźnik uwarunkowania $\\kappa(A) = \\|A\\|\\|A^{-1}\\|$, nie sam rozmiar ani sama norma (np. $10^9 I$ ma wielką normę, ale $\\kappa = 1$, czyli jest idealnie uwarunkowana!)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Podręcznikowym przykładem macierzy źle uwarunkowanej jest (wersja z macierzą Vandermonde'a)",
    options: [
      { text: "Macierz Hilberta", isCorrect: true },
      { text: "Macierz Gilberta", isCorrect: false },
      { text: "Macierz jednostkowa", isCorrect: false },
      { text: "Macierz Vandermonde'a", isCorrect: true },
      { text: "Macierz van der Waalsa", isCorrect: false }
    ],
    explanation: "Oba klasyczne podręcznikowe przykłady macierzy źle uwarunkowanych w metodach numerycznych to macierz Hilberta oraz macierz Vandermonde'a (pojawiająca się w interpolacji i aproksymacji wielomianowej w bazie potęgowej)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Miejsca zerowe funkcji $f(x) = \\operatorname{tg}(1 - x) - x$ są punktami stałymi funkcji iteracji prostej $\\Phi(x)$ gdy — (należy zaznaczyć wszystkie prawidłowe możliwości)",
    options: [
      { text: "$\\phi(x) = \\operatorname{tg}(1 - x) - 2x$", isCorrect: false },
      { text: "$\\phi(x) = 2x - \\operatorname{tg}(1 - x)$", isCorrect: true },
      { text: "$\\phi(x) = 1 - \\operatorname{arctg}(x)$", isCorrect: true },
      { text: "$\\phi(x) = \\operatorname{tg}(1 - x) + x$", isCorrect: false },
      { text: "$\\phi(x) = \\operatorname{tg}(1 - x)$", isCorrect: true }
    ],
    explanation: "Sprawdzamy równoważność $\\phi(x) = x \\iff \\operatorname{tg}(1-x) = x$: dla $2x - \\operatorname{tg}(1-x) = x$ dostajemy $x = \\operatorname{tg}(1-x)$ (PRAWDA); dla $1 - \\operatorname{arctg}(x) = x$ dostajemy $1 - x = \\operatorname{arctg}(x) \\implies \\operatorname{tg}(1-x) = x$ (PRAWDA); dla $\\operatorname{tg}(1-x) = x$ (PRAWDA). Pozostałe dają $\\operatorname{tg}(1-x) = 3x$ i $\\operatorname{tg}(1-x) = 0$ (FAŁSZ)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Jeżeli w metodzie siecznych $x^{(k)}, x^{(k+1)}$ oznaczają 2 kolejne przybliżenia wartości miejsca zerowego funkcji $f(x)$, to dobrym kryterium stopu jest warunek:",
    options: [
      { text: "$x^{(k+1)} == x^{(k)}$ (Jeżeli zachodzi równość to stop?)", isCorrect: false },
      { text: "Jeżeli $f(x^{(k+1)}) \\cdot f(x^{(k)}) < 0$ to stop", isCorrect: false },
      { text: "Jeżeli $x^{(k+1)}$ jest przeciwnego znaku niż $x^{(k)}$, to stop", isCorrect: false },
      { text: "Jeżeli $|x^{(k+1)} - x^{(k)}| < \\text{AbsTol}$ to stop (gdzie $\\text{AbsTol}$ jest dopuszczalnym błędem bezwzględnym)", isCorrect: true }
    ],
    explanation: "Standardowym kryterium stopu dla metody siecznych jest sprawdzenie, czy różnica kolejnych przybliżeń $|x^{(k+1)} - x^{(k)}|$ spadła poniżej zadanej tolerancji. Równość dokładna `==` w arytmetyce zmiennoprzecinkowej może nigdy nie zajść (oscylacje na ostatnim bicie)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Jeżeli funkcją iteracji prostej $\\Phi(x)$ (dla metody „Fixed point”) jest funkcja $\\Phi(x) = 1 - \\operatorname{arctg}(x)$, to ... (należy wybrać jedno, „najmocniejsze”, ale prawdziwe twierdzenie).",
    options: [
      { text: "ciąg iteracyjny nie będzie zbieżny.", isCorrect: false },
      { text: "warunek wystarczający zbieżności tej metody nie rozstrzyga o zbieżności ciągu – będzie zbieżny albo niezbieżny, w zależności od wyboru punktu startowego. Jeżeli ciąg będzie zbieżny, to zbieżność będzie liniowa.", isCorrect: false },
      { text: "warunek wystarczający zbieżności tej metody nie rozstrzyga o zbieżności ciągu – będzie zbieżny albo niezbieżny, w zależności od wyboru punktu startowego. Jeżeli ciąg będzie zbieżny, to rząd zbieżności będzie większy od $1$ ale mniejszy od $2$.", isCorrect: false },
      { text: "warunek wystarczający zbieżności tej metody gwarantuje, że otrzymany ciąg iteracyjny na pewno będzie zbieżny (niezależnie od wyboru punktu startowego), rząd (wykładnik) zbieżności $= 1$.", isCorrect: true }
    ],
    explanation: "Pochodna wynosi $|\\Phi'(x)| = \\frac{1}{1+x^2}$, co jest $< 1$ dla każdego $x \\ne 0$ (i równe $1$ tylko w pojedynczym punkcie $0$), a wartości funkcji wpadają do ograniczonego przedziału $(1-\\pi/2, 1+\\pi/2)$. Ciąg zbiega zawsze z dowolnego punktu startowego $x_0$, z rzędem liniowym $p = 1$ (bo $\\Phi'(\\bar{x}) \\ne 0$)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Jeżeli funkcją iteracji prostej $\\Phi(x)$ (dla metody „Fixed point”) jest funkcja $\\Phi(x) = 2 - e^x$, to ... (należy wybrać jedno, „najmocniejsze”, ale prawdziwe twierdzenie).",
    options: [
      { text: "warunek wystarczający zbieżności tej metody nie rozstrzyga o zbieżności ciągu. Jeżeli ciąg będzie zbieżny, to zbieżność będzie liniowa.", isCorrect: true },
      { text: "warunek wystarczający zbieżności tej metody gwarantuje, że otrzymany ciąg iteracyjny na pewno będzie zbieżny (niezależnie od wyboru punktu startowego), rząd (wykładnik) zbieżności $= 1$.", isCorrect: false },
      { text: "wiedząc, że punkt stały tej funkcji jest $> 0$, można znaleźć punkt startowy, dla którego warunek wystarczający zbieżności ciągu jest spełniony.", isCorrect: false },
      { text: "warunek wystarczający zbieżności tej metody nie rozstrzyga o zbieżności ciągu. Jeżeli ciąg będzie zbieżny, to rząd zbieżności będzie większy od $1$ ale mniejszy od $2$.", isCorrect: false }
    ],
    explanation: "Pochodna $|\\Phi'(x)| = e^x$. Ponieważ punkt stały $\\bar{x} \\approx 0.443 > 0$, w samym punkcie stałym mamy $|\\Phi'(\\bar{x})| = e^{\\bar{x}} > 1$, więc warunek wystarczający ($|\\Phi'(x)| < 1$ w otoczeniu $\\bar{x}$) NIE jest spełniony dla żadnego otoczenia $\\bar{x}$. Warunek wystarczający nie gwarantuje tu zbieżności (nie rozstrzyga), a dla iteracji prostej przy $\\Phi'(\\bar{x}) \\ne 0$ ewentualna zbieżność jest liniowa."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Niech $x$ oznacza najlepsze (możliwe w danej maszynie) przybliżenie wartości liczby $\\pi$. Załóżmy, że błąd **bezwzględny** tego przybliżenia wynosi $\\delta$. Błąd **bezwzględny** wyniku operacji dzielenia $x/8$ jest (proszę wybrać dobrą, ale najbardziej precyzyjną odpowiedź):",
    options: [
      { text: "$= \\delta$", isCorrect: false },
      { text: "$= \\delta / 8$", isCorrect: true },
      { text: "$= 8\\delta$", isCorrect: false },
      { text: "$> \\delta$", isCorrect: false }
    ],
    explanation: "Dzielenie przez $8 = 2^3$ w systemie binarnym (IEEE 754) polega wyłącznie na zmniejszeniu cechy (wykładnika) o $3$ — mantysa nie zmienia się i nie powstaje żaden nowy błąd zaokrąglenia! Stąd $|x/8 - \\pi/8| = |x - \\pi|/8 = \\delta/8$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Niech $x$ oznacza najlepsze (możliwe w danej maszynie) przybliżenie wartości liczby niewymiernej np. $\\pi$. Załóżmy, że błąd **względny** tego przybliżenia wynosi $\\delta$. Błąd **względny** wyniku operacji mnożenia $8 \\cdot x$ jest (proszę wybrać dobrą, ale najbardziej precyzyjną odpowiedź):",
    options: [
      { text: "$= \\delta$", isCorrect: true },
      { text: "$= 8 \\cdot \\delta$", isCorrect: false },
      { text: "$> \\delta$", isCorrect: false },
      { text: "$= \\delta / 8$", isCorrect: false }
    ],
    explanation: "Mnożenie przez $8 = 2^3$ jedynie zwiększa wykładnik o $3$, bez zaokrąglania mantysy. Błąd bezwzględny rośnie 8-krotnie, ale sama liczba też rośnie 8-krotnie — zatem ich iloraz (błąd względny) pozostaje dokładnie równy $\\delta$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Które metody (spośród wymienionych w odpowiedziach) można zastosować do obliczania zer dwukrotnych funkcji (tj. takich, w których gdy $f(\\bar{x}) = 0$, to $f'(\\bar{x}) = 0$ i $f''(\\bar{x}) \\ne 0$)?",
    options: [
      { text: "Stycznych.", isCorrect: true },
      { text: "Bisekcji (połowienia).", isCorrect: false },
      { text: "Siecznych.", isCorrect: true },
      { text: "Reguła falsi.", isCorrect: false }
    ],
    explanation: "W zerze parzystokrotnym (np. $f(x) = x^2$) wykres tylko dotyka osi $OX$ i NIE zmienia znaku. Metody przedziałowe (bisekcja, regula falsi) wymagają $f(a)\\cdot f(b) < 0$, więc nie da się ich zastosować. Metody stycznych i siecznych działają nadal (choć ich rząd zbieżności spada do liniowego)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Przedstawienie macierzy $A$ w postaci $L + D + U$ jest",
    options: [
      { text: "łatwe", isCorrect: true },
      { text: "wymaga obliczeń", isCorrect: false },
      { text: "przebiega wolniej niż rozkład algorytmem LU lub QR", isCorrect: false },
      { text: "trudne", isCorrect: false }
    ],
    explanation: "Rozbicie addytywne $A = L + D + U$ (używane w metodach Jacobiego i Gaussa-Seidela) nie wymaga żadnych obliczeń arytmetycznych — polega tylko na podziale istniejących elementów macierzy $A$ na część pod przekątną, na przekątnej i nad przekątną."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Wiadomo, że transponowanie macierzy kwadratowej nie zmienia jej wartości własnych. Dana jest ortogonalna i ortonormalna macierz $A$. Ile wynosi jej współczynnik uwarunkowania?",
    options: [
      { text: "dodatni, mniejszy od $1$", isCorrect: false },
      { text: "może być większy od $1$", isCorrect: false },
      { text: "$1$", isCorrect: true },
      { text: "$0$", isCorrect: false }
    ],
    explanation: "Dla macierzy ortonormalnej $A^T A = I$, więc wszystkie wartości szczególne wynoszą $1$, a w normie spektralnej $\\kappa_2(A) = \\|A\\|_2 \\|A^T\\|_2 = 1 \\cdot 1 = 1$. To najmniejsza możliwa wartość wskaźnika uwarunkowania (zawsze $\\kappa(A) \\ge 1$)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Iteracyjne poprawianie rozwiązania układu równań liniowych",
    options: [
      { text: "jest stosowane jako dodatkowa iteracja w metodach iteracyjnych.", isCorrect: false },
      { text: "jest stosowane po otrzymaniu wyniku metody bezpośredniej.", isCorrect: true },
      { text: "jest stosowane po etapie triangularyzacji, a przed etapem podstawiania wstecznego.", isCorrect: false },
      { text: "nie wymaga znajomości rozwiązania dokładnego.", isCorrect: true },
      { text: "wymaga wykonania (w każdej iteracji poprawiania) etapu triangularyzacji macierzy współczynników układu równań.", isCorrect: false }
    ],
    explanation: "Iteracyjne poprawianie (iterative refinement) stosuje się po rozwiązaniu układu metodą bezpośrednią (np. LU): obliczamy residuum $r = b - A\\hat{x}$ (bez znajomości dokładnego $x$!), rozwiązujemy $A\\Delta x = r$ korzystając z JUŻ policzonego rozkładu LU (bez ponownej triangularyzacji!) i korygujemy $\\hat{x} \\leftarrow \\hat{x} + \\Delta x$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Jak nazywa się błąd powstający na skutek przybliżenia sumy szeregu nieskończonego sumą skończoną?",
    options: [
      { text: "Błąd obcięcia", isCorrect: true },
      { text: "Błąd niedomiaru", isCorrect: false },
      { text: "Błąd zaokrąglenia", isCorrect: false },
      { text: "Błąd niedoszacowania", isCorrect: false }
    ],
    explanation: "Zastąpienie nieskończonego procesu matematycznego (szeregu, granicy, całki) skończonym przybliżeniem powoduje błąd obcięcia (truncation error). Błąd zaokrąglenia wynika natomiast ze skończonej precyzji reprezentacji liczb w komputerze."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Która/e metoda/y (spośród wymienionych w odpowiedziach) wyznaczają w każdej iteracji przedział, w którym istnieje co najmniej jedno miejsce zerowe?",
    options: [
      { text: "stycznych", isCorrect: false },
      { text: "reguła falsi", isCorrect: true },
      { text: "siecznych", isCorrect: false },
      { text: "bisekcji", isCorrect: true }
    ],
    explanation: "Zarówno bisekcja, jak i reguła falsi są metodami przedziałowymi (bracketing) — w każdym kroku utrzymują przedział $[a_k, b_k]$, na końcach którego funkcja ciągła ma przeciwne znaki ($f(a_k)f(b_k) < 0$), gwarantując istnienie miejsca zerowego wewnątrz."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Metoda bisekcji. Niech $a_n, b_n$ ($a_n < b_n$) oznaczają granice przedziału obliczonego w $n$-tej iteracji (start od $[a_0, b_0]$, $f(a_0)f(b_0) < 0$), $x_n$ oznacza środek w $n$-tej iteracji, $\\bar{x}$ szukane miejsce zerowe, a $\\Delta_n = |x_n - \\bar{x}|$ błąd bezwzględny w $n$-tej iteracji. Należy zaznaczyć wszystkie prawidłowe odpowiedzi.",
    options: [
      { text: "$\\Delta_n < 2^{-n-1}(a_n + b_n)$", isCorrect: false },
      { text: "$\\Delta_0 < \\frac{b_0 - a_0}{2}$", isCorrect: true },
      { text: "$\\Delta_n < 2^{-n-1}(b_0 - a_0)$", isCorrect: true },
      { text: "$\\Delta_n < \\frac{b_n + a_n}{n+1}$", isCorrect: false }
    ],
    explanation: "W zerowej iteracji $x_0$ jest środkiem $[a_0, b_0]$, więc odległość do dowolnego punktu wewnątrz wynosi $< \\frac{b_0 - a_0}{2}$. Każda kolejna iteracja zmniejsza długość przedziału dwukrotnie, dając oszacowanie $\\Delta_n < \\frac{b_0 - a_0}{2^{n+1}} = 2^{-n-1}(b_0 - a_0)$. (Uwaga: na screenie z 2022 w opcji C była literówka indeksu $b_n - a_n$ zamiast $b_0 - a_0$, ale klucz traktował ją jako ten wzór)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Rozwiązanie którego układu równań liniowych $Ax = b$ sprowadza się do wykonania tylko algorytmu podstawiania wstecz? Gdy $A$ jest macierzą:",
    options: [
      { text: "trójkątną", isCorrect: true },
      { text: "ortogonalną", isCorrect: false },
      { text: "pełną (każdy element macierzy jest różny od $0$)", isCorrect: false },
      { text: "pełną (każdy element macierzy jest różny od $0$) ale przekątniowo dominującą", isCorrect: false }
    ],
    explanation: "Algorytm podstawiania wstecz (back substitution) rozwiązuje bezpośrednio układy z macierzą (górno)trójkątną, bez etapu eliminacji."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "W których metodach (spośród wymienionych w odpowiedziach) wyznaczenie kolejnego przybliżenia $x^{(k+1)}$ miejsca zerowego (czyli wykonanie $(k+1)$-go kroku) może okazać się niemożliwe (nawet przy spełnieniu warunków nałożonych na punkty startowe i warunku ciągłości i ewentualnie różniczkowalności funkcji dla $x \\in (-\\infty, +\\infty)$)?",
    options: [
      { text: "tylko w siecznych i regule falsi", isCorrect: false },
      { text: "tylko w stycznych i regule falsi", isCorrect: false },
      { text: "tylko w stycznych", isCorrect: false },
      { text: "tylko w siecznych i stycznych", isCorrect: true }
    ],
    explanation: "W metodzie stycznych możemy trafić w punkt, gdzie $f'(x_k) = 0$, a w metodzie siecznych w dwa punkty o tej samej wartości $f(x_k) = f(x_{k-1})$ — w obu przypadkach następuje dzielenie przez zero! W bisekcji i regule falsi końce przedziału mają zawsze przeciwne znaki, więc mianownik $f(b) - f(a)$ nigdy się nie zeruje."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Załóżmy, że mantysa jest zapisywana w polu o długości $p$ bitów. Wtedy maksymalny **bezwzględny** błąd zaokrąglenia liczby z przedziału $[4, 8)$ wynosi:",
    options: [
      { text: "$2^{-p}$", isCorrect: false },
      { text: "$0.5 \\cdot 2^p$", isCorrect: false },
      { text: "$2^{-p-1}$", isCorrect: false },
      { text: "$2^{-p+1}$", isCorrect: true }
    ],
    explanation: "W przedziale $[2^2, 2^3) = [4, 8)$ odległość między sąsiednimi liczbami maszynowymi (ULP) to $2^2 \\cdot 2^{-p} = 2^{2-p}$. Maksymalny błąd bezwzględny przy zaokrąglaniu do najbliższej to połowa odstępu, czyli $\\frac{1}{2} \\cdot 2^{2-p} = 2^{-p+1}$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Należy zaznaczyć wszystkie zdania prawdziwe (skalowanie i wyważanie macierzy).",
    options: [
      { text: "Spośród wszystkich macierzy powstających z danej macierzy $A$ przez skalowanie wierszami, macierz wyważona wierszami ma najmniejszy wskaźnik uwarunkowania w normie $\\|\\cdot\\|_\\infty$.", isCorrect: true },
      { text: "Zmniejszenie wartości wskaźnika uwarunkowania macierzy poprzez odpowiednie skalowanie prowadzi do zmniejszenia błędu numerycznego rozwiązania układu równań liniowych z tą macierzą.", isCorrect: false },
      { text: "Zmniejszenie wartości wskaźnika uwarunkowania macierzy poprzez odpowiednie skalowanie prowadzi do zmniejszenia górnego oszacowania błędu numerycznego rozwiązania układu równań liniowych z tą macierzą.", isCorrect: true },
      { text: "W macierzy wyważonej wierszami sumy modułów elementów każdego wiersza są równe sobie.", isCorrect: true },
      { text: "W macierzy wyważonej wierszami sumy elementów każdego wiersza są równe sobie.", isCorrect: false }
    ],
    explanation: "Macierz wyważona wierszami (row-equilibrated) ma w każdym wierszu tę samą sumę MODUŁÓW elementów i minimalizuje $\\kappa_\\infty(DA)$ spośród wszystkich skalowań wierszowych (twierdzenie van der Sluisa). Mniejsze $\\kappa$ zmniejsza jednak wyłącznie GÓRNE OSZACOWANIE błędu (nie gwarantuje zmniejszenia konkretnego błędu)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I 2022",
    text: "Wektor $\\mathbf{x} = [-1/2, \\; \\sqrt{2}/2, \\; -1/2]^T$ jest wektorem jednostkowym gdy przyjmiemy normę:",
    options: [
      { text: "$\\|\\cdot\\|_1$", isCorrect: false },
      { text: "$\\|\\cdot\\|_2$", isCorrect: true },
      { text: "$\\|\\cdot\\|_\\infty$", isCorrect: false },
      { text: "Dla każdej z wymienionych norm nie jest wektorem jednostkowym", isCorrect: false }
    ],
    explanation: "$\\|\\mathbf{x}\\|_2 = \\sqrt{(-1/2)^2 + (\\sqrt{2}/2)^2 + (-1/2)^2} = \\sqrt{1/4 + 2/4 + 1/4} = \\sqrt{1} = 1$. W normie $\\|\\cdot\\|_\\infty$ wynosi $\\sqrt{2}/2$, a w $\\|\\cdot\\|_1$ wynosi $1 + \\sqrt{2}/2$."
  },

  // =========================================================================
  // ŹRÓDŁO 6: kolos_numeryczne_2_a.pdf (Kolokwium II 2022, Grupa A)
  // =========================================================================
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. A)",
    text: "Zadanie znalezienia punktu, w którym funkcja ma minimum jest sprowadzane do zadania znalezienia punktu, w którym wszystkie pochodne cząstkowe funkcji względem jej zmiennych są równe zeru",
    options: [
      { text: "nie dotyczy metod bezpośrednich ani pośrednich.", isCorrect: false },
      { text: "w metodach pośrednich.", isCorrect: true },
      { text: "w metodach zarówno pośrednich jak i bezpośrednich.", isCorrect: false },
      { text: "w metodach bezpośrednich.", isCorrect: false }
    ],
    explanation: "Metody pośrednie szukają minimum pośrednio poprzez rozwiązanie układu równań warunku koniecznego $\\nabla f(x) = 0$. Metody bezpośrednie (np. spadku) minimalizują wartość funkcji celu bezpośrednio w kolejnych krokach."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. A)",
    text: "Należy zaznaczyć wszystkie prawdziwe zdania na temat aproksymacji.",
    options: [
      { text: "Jeżeli miarą jakości aproksymacji jest $\\sum_i (y_i - f(x_i))^2$ oraz zależność funkcji aproksymującej od $p$ parametrów jest liniowa, a od $q$ parametrów – nieliniowa, to algorytm szukania optymalnych wartości parametrów wymaga zastosowania algorytmu szukania minimum funkcji nieliniowej w przestrzeni co najmniej $p+q$ wymiarowej.", isCorrect: false },
      { text: "W każdym przypadku aproksymacji liniowej liczba argumentów funkcji aproksymującej musi być równa liczbie danych (punktów o współrzędnych $(x_i, y_i)$, gdzie $y_i$ są wartościami funkcji aproksymowanej).", isCorrect: false },
      { text: "Jeżeli miarą jakości aproksymacji jest $\\sum_i (y_i - f(x_i))^2$ oraz zależność funkcji aproksymującej od $p$ parametrów jest liniowa, a od $q$ parametrów – nieliniowa, to algorytm szukania optymalnych wartości parametrów można zbudować z algorytmu szukania minimum funkcji nieliniowej w przestrzeni tylko $q$ wymiarowej z obliczaniem wartości $p$ parametrów z układu $p$ równań liniowych.", isCorrect: true },
      { text: "Jeżeli miarą jakości aproksymacji nieliniowej jest $\\sum_i |y_i - f(x_i)|$ to algorytmem szukania optymalnych wartości parametrów $a$ funkcji aproksymującej $f(x; a)$ nie powinien być algorytm gradientowy.", isCorrect: true }
    ],
    explanation: "Dla problemu częściowo liniowego ($p$ parametrów liniowych i $q$ nieliniowych) można zastosować separację zmiennych (Variable Projection): optymalizujemy nieliniowo tylko $q$ parametrów, a dla każdych ich wartości wyznaczamy dokładnie $p$ parametrów liniowych układem równań. Z kolei norma $L_1$ ($\\sum |y_i - f(x_i)|$) jest nieróżniczkowalna w miejscach zerowania się reszt, więc klasyczne metody gradientowe są do niej nieodpowiednie."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. A)",
    text: "Każda macierz $A \\in \\mathbb{R}^{m \\times n}$ ma wartości szczególne $\\sigma_i, \\; i = 1, 2, \\dots, r$ takie, że",
    options: [
      { text: "$\\sigma_i \\le 0, \\; r = \\min\\{m, n\\}$", isCorrect: false },
      { text: "$\\sigma_i \\ge 0, \\; r = \\min\\{m, n\\}$", isCorrect: true },
      { text: "$\\sigma_i > 0, \\; r \\le \\min\\{m, n\\}$", isCorrect: false },
      { text: "$\\sigma_i > 0, \\; r = \\max\\{m, n\\}$", isCorrect: false }
    ],
    explanation: "Na przekątnej macierzy $\\Sigma_{m\\times n}$ mieści się dokładnie $\\min\\{m, n\\}$ wartości szczególnych, przy czym wszystkie są nieujemne ($\\sigma_i \\ge 0$ — dla macierzy niepełnego rzędu część z nich wynosi $0$, więc w ogólności nie wszystkie są ściśle dodatnie)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. A)",
    text: "Dodanie jednego parametru do funkcji aproksymującej (jej dotychczasowego zbioru parametrów) spowoduje",
    options: [
      { text: "nie zwiększy błędu aproksymacji", isCorrect: true },
      { text: "nie wpłynie na wielkość błędu aproksymacji", isCorrect: false },
      { text: "zwiększenie błędu aproksymacji", isCorrect: false },
      { text: "zwiększenie lub zmniejszenie błędu aproksymacji", isCorrect: false }
    ],
    explanation: "Rozszerzenie zbioru parametrów (np. dodanie wyższej potęgi wielomianu) powiększa przestrzeń dopuszczalnych rozwiązań — dotychczasowe optimum nadal w niej leży (przy nowym parametrze $= 0$), więc minimalny błąd aproksymacji na tych samych danych nigdy nie wzrośnie (może zmaleć albo pozostać równy)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. A)",
    text: "Dysponujemy zbiorem $n$ punktów danych. Wskaż poprawne sformułowanie.",
    options: [
      { text: "Interpolacja tych danych za pomocą wielomianu interpolacyjnego Lagrange'a i wielomianu interpolacyjnego tego samego stopnia z bazy standardowej przestrzeni wielomianów da różne wyniki. Wielomian z bazy standardowej będzie dokładniejszy (mniejszy błąd interpolacji).", isCorrect: false },
      { text: "Wielomian interpolacyjny Lagrange'a i wielomian tego samego stopnia z bazy standardowej będą takie same i różne od wielomianu interpolacyjnego Newtona.", isCorrect: false },
      { text: "Interpolacja tych danych za pomocą wielomianu interpolacyjnego Lagrange'a i wielomianu interpolacyjnego tego samego stopnia z bazy standardowej przestrzeni wielomianów da różne wyniki. Wielomian Lagrange'a będzie dokładniejszy (mniejszy błąd interpolacji).", isCorrect: false },
      { text: "Interpolacja tych danych za pomocą wielomianu interpolacyjnego Lagrange'a i wielomianu interpolacyjnego tego samego stopnia z bazy standardowej przestrzeni wielomianów da ten sam wynik.", isCorrect: true }
    ],
    explanation: "Wielomian interpolacyjny stopnia co najwyżej $n-1$ przechodzący przez $n$ węzłów jest JEDYNY. Postać Lagrange'a, Newtona i potęgowa (baza standardowa) to różne zapisy dokładnie tego samego wielomianu matematycznego!"
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. A)",
    text: "Wybierz prawidłowe stwierdzenie",
    options: [
      { text: "Kwadratury pozwalają przybliżać wartości całek oznaczonych i nieoznaczonych", isCorrect: false },
      { text: "Kwadratury pozwalają przybliżać wartości całek nieoznaczonych", isCorrect: false },
      { text: "Kwadratury pozwalają przybliżać wartości całek oznaczonych, nieoznaczonych i krzywoliniowych", isCorrect: false },
      { text: "Kwadratury pozwalają przybliżać wartości całek oznaczonych", isCorrect: true }
    ],
    explanation: "Kwadratura numeryczna to wzór $\\int_a^b f(x)\\,dx \\approx \\sum w_i f(x_i)$, czyli przybliżenie liczbowej wartości całki OZNACZONEJ (całka nieoznaczona to rodzina funkcji pierwotnych — tu potrzeba całkowania symbolicznego)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. A)",
    text: "Metodą optymalizacji stosowaną w rozwiązywaniu problemów „zaszumionych” (ang. noisy) jest",
    options: [
      { text: "trust-region (ograniczonej wiarygodności).", isCorrect: false },
      { text: "simpleksu Neldera-Meada.", isCorrect: true },
      { text: "Newtona.", isCorrect: false },
      { text: "najszybszego spadku.", isCorrect: false },
      { text: "żadna z wymienionych.", isCorrect: false }
    ],
    explanation: "Metody korzystające z gradientów i hesjanów (Newtona, najszybszego spadku, trust-region) są bardzo wrażliwe na szum w funkcji celu, bo różniczkowanie potęguje szum. Metoda simpleksu Neldera-Meada jest metodą bezgradientową (porównuje wyłącznie wartości funkcji), dlatego dobrze sprawdza się przy funkcjach zaszumionych."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. A)",
    text: "Algorytmy numerycznego obliczania całki. Należy wskazać zdanie **fałszywe**.",
    options: [
      { text: "Algorytmy adaptacyjne wymagają podania jako dane wejściowe (oprócz funkcji podcałkowej i granic przedziału całkowania) wartości maksymalnego dopuszczalnego błędu przybliżenia.", isCorrect: false },
      { text: "Algorytmy adaptacyjne muszą zawierać metodę szacowania błędu kwadratury (błędu przybliżenia wartości obliczanej całki).", isCorrect: false },
      { text: "Algorytmy adaptacyjne wymagają podania jako dane wejściowe (oprócz funkcji podcałkowej i granic przedziału całkowania) liczby podprzedziałów albo ich długości.", isCorrect: true },
      { text: "Algorytmy adaptacyjne skracają długości podprzedziałów aż do zmniejszenia oszacowanego błędu do wymaganego poziomu.", isCorrect: false }
    ],
    explanation: "Sens kwadratur adaptacyjnych polega na tym, że to algorytm sam decyduje, gdzie i jak gęsto dzielić przedział, aby spełnić zadaną tolerancję błędu — użytkownik NIE podaje liczby podprzedziałów ani ich długości."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. A)",
    text: "Należy zaznaczyć zdanie odnoszące się do metody potęgowej dla zagadnienia własnego macierzy $A$, które **nie** jest prawdziwe.",
    options: [
      { text: "Wartość własna, która jest granicą ciągu iteracyjnego metody potęgowej, jest tą wartością własną, której moduł jest największy.", isCorrect: false },
      { text: "Metoda potęgowa jest zbieżna dla każdej macierzy rzeczywistej.", isCorrect: true },
      { text: "Podstawowymi etapami każdej iteracji (poza sprawdzeniem kryterium stopu) jest mnożenie przez macierz $A$ wektora wyznaczonego w poprzedniej iteracji oraz normalizacja wyniku tego iloczynu.", isCorrect: false },
      { text: "Granicami ciągów iteracyjnych metody potęgowej jest wartość własna i wektor własny macierzy.", isCorrect: false }
    ],
    explanation: "Metoda potęgowa NIE zbiega dla każdej macierzy rzeczywistej — wymaga istnienia pojedynczej dominującej wartości własnej ($|\\lambda_1| > |\\lambda_2|$). Dla np. macierzy obrotu (zespolone sprzężone $\\lambda$ o tym samym module) lub macierzy z $\\lambda_1 = -\\lambda_2$ ciąg nie zbiega."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. A)",
    text: "Które z poniższych funkcji **mogą** być funkcjami aproksymującymi w problemie aproksymacji liniowej. Zaznacz **wszystkie** poprawne odpowiedzi",
    options: [
      { text: "$f(x) = a_0 a_1 x + a_1 a_2 x + a_2 a_3 x + \\dots + a_{n-1} a_n x$", isCorrect: false },
      { text: "$f(x) = \\sum_{n=0}^{N} a_n \\frac{e^{-nx}}{x^2}$", isCorrect: true },
      { text: "$f(x) = ax + b$", isCorrect: true },
      { text: "$f(x) = a_0 + a_1 x + a_2 x^2 + \\dots + a_n x^n$", isCorrect: true },
      { text: "$f(x) = \\prod_{n=0}^{N} a_n x + a_N, \\; N > 0$", isCorrect: false },
      { text: "$f(x) = a_0 a_1 x + a_1 a_2 x^2 + a_2 a_3 x^3 + \\dots + a_{n-1} a_n x^n$", isCorrect: false }
    ],
    explanation: "W aproksymacji liniowej funkcja musi być kombinacją liniową funkcji bazowych względem szukanych parametrów: $\\sum a_k \\varphi_k(x)$. Warunek ten spełniają $\\sum a_n \\frac{e^{-nx}}{x^2}$, $ax+b$ oraz wielomian potęgowy. Wszelkie iloczyny parametrów (jak $a_0 a_1$ czy $\\prod a_n$) czynią zadanie nieliniowym."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. A)",
    text: "Jeżeli funkcja, której minimum należy znaleźć, jest „funkcją kwadratową”, a dokładniej – ma postać formy kwadratowej $F(x) = x^T A x + b^T x + c, \\; x \\in \\mathbb{R}^n$ i macierz $A$ jest dowolną macierzą dodatnio określoną, czyli funkcja jest wypukła, to liczba koniecznych iteracji metody Newtona jest",
    options: [
      { text: "większa od $n$", isCorrect: false },
      { text: "równa $1$", isCorrect: true },
      { text: "większa od $1$ i mniejsza od $n$", isCorrect: false },
      { text: "równa $n$", isCorrect: false }
    ],
    explanation: "Metoda Newtona w każdym kroku przybliża funkcję lokalną paraboloidą (rozwinięciem Taylora 2. rzędu) i przeskakuje do jej wierzchołka. Jeśli sama funkcja już jest formą kwadratową, to przybliżenie jest DOKŁADNE, więc metoda trafia w minimum w dokładnie $1$ kroku."
  },

  // =========================================================================
  // ŹRÓDŁO 7: kolos_numeryczne_2_b.pdf (Kolokwium II 2022, Grupa B)
  // =========================================================================
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. B)",
    text: "W każdej iteracji metod optymalizacji jest etap wyboru kierunku szukania minimum i długości kroku. Kolejność tych etapów: najpierw decyzja o długości kroku, a później o kierunku poszukiwania jest cechą metody",
    options: [
      { text: "Newtona", isCorrect: false },
      { text: "gradientu sprzężonego.", isCorrect: false },
      { text: "najszybszego spadku.", isCorrect: false },
      { text: "trust-region (obszaru wiarygodności).", isCorrect: true }
    ],
    explanation: "Metody poszukiwań kierunkowych (line search: najszybszy spadek, gradient sprzężony, Newton) najpierw wybierają kierunek $d_k$, a potem długość kroku $\\alpha_k$. Metoda obszaru wiarygodności (trust-region) robi dokładnie odwrotnie: najpierw ustala promień (maksymalną długość kroku), w którym ufa modelowi kwadratowemu, a dopiero potem znajduje optymalny kierunek wewnątrz tej kuli."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. B)",
    text: "Czy wśród danych dla interpolacji funkcją $f(x)$ lub aproksymacji funkcją $F(x)$ może być kilka punktów o tej samej wartości współrzędnej niezależnej $x$?",
    options: [
      { text: "Może - w przypadku interpolacji oraz aproksymacji", isCorrect: false },
      { text: "Nie może - ani w przypadku interpolacji, ani aproksymacji", isCorrect: false },
      { text: "Może, ale tylko w przypadku interpolacji", isCorrect: false },
      { text: "Może, ale tylko w przypadku aproksymacji", isCorrect: true }
    ],
    explanation: "Funkcja interpolująca musi przejść przez wszystkie punkty, a funkcja nie może przypisywać jednemu argumentowi $x$ dwóch różnych wartości $y$ (i węzły muszą być różne). W aproksymacji wielokrotne pomiary dla tego samego $x$ są całkowicie naturalne i dozwolone."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. B)",
    text: "Kwadratury złożone",
    options: [
      { text: "w stosunku do kwadratur prostych - zmniejszają koszt obliczeniowy bez powiększania błędu przybliżenia.", isCorrect: false },
      { text: "w stosunku do kwadratur prostych - umożliwiają zmniejszenie błędu przybliżenia, ale zwiększają koszt obliczeniowy.", isCorrect: true },
      { text: "wymagają użycia bardziej złożonego wzoru niż ważona suma wartości funkcji podcałkowej.", isCorrect: false },
      { text: "są złożeniem różnych kwadratur w różnych podprzedziałach przedziału całkowania.", isCorrect: false }
    ],
    explanation: "Kwadratura złożona dzieli przedział $[a, b]$ na mniejsze podprzedziały i na każdym stosuje tę samą kwadraturę prostą (np. złożony wzór trapezów lub Simpsona). Zmniejsza to błąd przybliżenia kosztem większej liczby wywołań funkcji podcałkowej, a wynik nadal jest zwykłą ważoną sumą jej wartości."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. B)",
    text: "Jeżeli znamy wartości funkcji podcałkowej obliczone w 3 punktach $f(x_0 - h), f(x_0), f(x_0 + h)$, to dla małej wartości $h$ przybliżoną wartość całki w przedziale $[x_0 - h, x_0 + h]$ obliczymy (mając do wyboru metody wymienione poniżej)",
    options: [
      { text: "z najmniejszym błędem - złożoną metodą trapezów", isCorrect: false },
      { text: "z najmniejszym błędem - złożoną metodą prostokątów wstecz", isCorrect: false },
      { text: "każdą z tych metod z tą samą dokładnością", isCorrect: false },
      { text: "z najmniejszym błędem - złożoną metodą prostokątów w przód", isCorrect: false },
      { text: "z najmniejszym błędem - metodą Simpsona", isCorrect: true }
    ],
    explanation: "Mając 3 równoodległe węzły, metoda Simpsona interpoluje funkcję parabolą (i jest dokładna nawet dla wielomianów 3. stopnia!), osiągając rząd błędu $O(h^5)$ na przedziale $[x_0-h, x_0+h]$ — nieporównywalnie mniejszy niż trapezów ($O(h^3)$) czy prostokątów ($O(h^2)$)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. B)",
    text: "Należy wskazać zdania prawdziwe (aproksymacja nieparametryczna).",
    options: [
      { text: "W aproksymacji nieparametrycznej są stosowane algorytmy aproksymacji nieliniowej.", isCorrect: false },
      { text: "Rozwiązanie zadania aproksymacji nieparametrycznej polega na znalezieniu wartości funkcji aproksymującej $f(\\bar{x})$ na podstawie danych wartości funkcji aproksymowanej tylko w kilku punktach $(x_i, y_i)$ w sąsiedztwie zadanej wartości $\\bar{x}$.", isCorrect: true },
      { text: "Rozwiązanie zadania aproksymacji nieparametrycznej polega na znalezieniu funkcji aproksymującej na podstawie wszystkich danych wartości funkcji aproksymowanej, a następnie obliczeniu jej wartości dla zadanej wartości $\\bar{x}$.", isCorrect: false },
      { text: "Jednym z etapów aproksymacji nieparametrycznej jest parametryczna aproksymacja liniowa z małą liczbą danych i parametrów.", isCorrect: true }
    ],
    explanation: "Aproksymacja nieparametryczna (np. regresja lokalna LOESS) nie buduje jednego globalnego wzoru ze wszystkich danych — dla konkretnego punktu $\\bar{x}$ bierze tylko kilka punktów z jego lokalnego sąsiedztwa i wykonuje na nich prostą, lokalną parametryczną aproksymację liniową (np. prostą lub parabolą)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. B)",
    text: "Jeżeli funkcja, której minimum należy znaleźć, jest „funkcją kwadratową”, a dokładniej – ma postać formy kwadratowej $F(x) = x^T A x + b^T x + c, \\; x \\in \\mathbb{R}^n$ i macierz $A$ jest dowolną macierzą dodatnio określoną, czyli funkcja jest wypukła, to liczba koniecznych iteracji metody gradientu sprzężonego jest",
    options: [
      { text: "równa $n$", isCorrect: true },
      { text: "większa od $n$", isCorrect: false },
      { text: "większa od $1$ i mniejsza od $n$", isCorrect: false },
      { text: "$1$", isCorrect: false }
    ],
    explanation: "Metoda gradientu sprzężonego minimalizuje funkcję wzdłuż wzajemnie $A$-sprzężonych kierunków, więc w przestrzeni $n$-wymiarowej dla formy kwadratowej (w arytmetyce dokładnej) znajduje dokładne minimum w co najwyżej $n$ krokach (w ogólnym przypadku — w $n$ iteracjach)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. B)",
    text: "W przypadku aproksymacji nieliniowej algorytm wyznaczania wartości parametrów funkcji aproksymującej wymaga wcześniejszego wyboru:",
    options: [
      { text: "Punktu startowego (początkowych wartości parametrów funkcji aproksymującej).", isCorrect: true },
      { text: "Klasy funkcji aproksymującej.", isCorrect: true },
      { text: "Miary błędu aproksymacji.", isCorrect: true },
      { text: "Liczby parametrów funkcji aproksymującej.", isCorrect: true }
    ],
    explanation: "Aproksymacja nieliniowa jest iteracyjnym zadaniem optymalizacji nieliniowej, więc oprócz klasy funkcji, liczby parametrów i miary błędu (funkcji celu) wymaga także wyboru punktu startowego dla procedury optymalizacyjnej."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. B)",
    text: "Metoda wyznaczania wartości własnych z rozkładem QR macierzy. Należy zaznaczyć zdanie prawdziwe.",
    options: [
      { text: "W każdej iteracji algorytmu QR (wyznaczania wartości i wektorów własnych macierzy $A$) jest obliczona jedna wartość własna macierzy i odpowiadający jej wektor własny (odczytywany odpowiednio z przekątnej macierzy $R$ i kolumny macierzy ortogonalnej $Q$). Dlatego liczba iteracji jest równa rzędowi macierzy $A$.", isCorrect: false },
      { text: "Pojedyncza iteracja wymaga rozkładu macierzy $A$ na macierze $Q$ i $R$, a następnie obliczenia iloczynu $A = R \\cdot Q$.", isCorrect: true },
      { text: "Pojedyncza iteracja wymaga rozkładu macierzy $A$ na macierze $Q$ i $R$, a następnie obliczenia iloczynu $A = Q \\cdot R$.", isCorrect: false },
      { text: "Metoda ta pozwala obliczyć tylko jedną wartość własną (tę o maksymalnym module).", isCorrect: false }
    ],
    explanation: "Kluczowy trik algorytmu QR to odwrócenie kolejności mnożenia: rozkładamy $A_k = Q_k R_k$, a następnie tworzymy $A_{k+1} = R_k Q_k$ (gdybyśmy policzyli $Q_k R_k$, wrócilibyśmy do $A_k$!). Algorytm wyznacza jednocześnie WSZYSTKIE wartości własne i jest procesem nieskończonym."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. B)",
    text: "Do metod optymalizacji, które tworzą przybliżenie funkcji (której minimum szukamy) funkcją drugiego stopnia (np. obliczając w tym celu hesjan) należą: Uwaga: Należy zaznaczyć **wszystkie** prawidłowe odpowiedzi.",
    options: [
      { text: "metoda trust-region (obszaru wiarygodności)", isCorrect: true },
      { text: "metoda najszybszego spadku", isCorrect: false },
      { text: "metoda gradientu sprzężonego", isCorrect: false },
      { text: "metoda Newtona", isCorrect: true },
      { text: "metoda minimalizacji wzdłuż współrzędnych (Gaussa-Seidela)", isCorrect: false },
      { text: "metoda simpleksów Neldera-Meada", isCorrect: false }
    ],
    explanation: "Lokalny model kwadratowy funkcji celu (z użyciem macierzy Hessego lub jej przybliżenia) budują metoda Newtona oraz metoda obszaru wiarygodności (trust-region). Najszybszy spadek i gradient sprzężony to metody 1. rzędu, a Gaussa-Seidela i Neldera-Meada są bezgradientowe."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium II 2022 (Gr. B)",
    text: "Należy wskazać te funkcje aproksymujące, dla których liczba rozwiązań optymalnych (parametrów minimalizujących wartość wskaźnika jakości) **nie jest skończona**:",
    options: [
      { text: "$f(x; a_1, b_1, b_2) = \\frac{1 + a_1 x}{b_1 + b_2 x}$", isCorrect: false },
      { text: "$f(x; a_1, b_1, b_2) = \\frac{a_1}{b_1 x + b_2}$", isCorrect: true },
      { text: "$f(x; a_1, a_2, a_3) = a_1 e^{a_2 x + a_3}$", isCorrect: true },
      { text: "$f(x; a_1, a_2, a_3, a_4) = e^{a_1 x + a_2} + a_3 x + a_4$", isCorrect: false }
    ],
    explanation: "Nieskończenie wiele optymalnych zestawów parametrów pojawia się przy nadmiarowej parametryzacji: w $\\frac{a_1}{b_1 x + b_2}$ pomnożenie wszystkich trzech parametrów przez dowolne $c \\ne 0$ daje tę samą funkcję; w $a_1 e^{a_2 x + a_3} = (a_1 e^{a_3}) e^{a_2 x}$ parametry $a_1$ i $a_3$ można zmieniać tak, aby iloczyn $a_1 e^{a_3}$ był stały. W a) stała $1$ w liczniku blokuje skalowanie, a w d) wszystkie 4 parametry są niezależne."
  },

  // =========================================================================
  // ŹRÓDŁO 8: metody_numeryczne_kolokwium_i.pdf (unikalne pytania zamknięte)
  // =========================================================================
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I (archiwum)",
    text: "Aproksymacja (wskazać wszystkie prawdziwe zdania):",
    options: [
      { text: "Aproksymacja jest problemem optymalizacyjnym", isCorrect: true },
      { text: "Aproksymacja polega na przeprowadzeniu krzywej zadanego stopnia przez wszystkie zadane punkty", isCorrect: false },
      { text: "Do oszacowania błędu aproksymacji można zastosować sumę kwadratów różnic pomiędzy wartościami zadanymi, a osiągniętymi przez funkcję aproksymującą", isCorrect: true },
      { text: "Do aproksymacji można zastosować funkcję `polyfit` z pakietu `numpy`", isCorrect: true }
    ],
    explanation: "Aproksymacja polega na minimalizacji błędu dopasowania (np. sumy kwadratów reszt) — jest więc zadaniem optymalizacji, a w Pythonie realizuje ją m.in. `numpy.polyfit`. Przeprowadzenie krzywej dokładnie przez wszystkie punkty to interpolacja, nie aproksymacja."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I (archiwum)",
    text: "Wskaż prawdziwe stwierdzenia dotyczące rozkładu $QR$:",
    options: [
      { text: "Macierz $R$ jest macierzą trójkątną", isCorrect: true },
      { text: "Macierz $R$ jest macierzą diagonalną", isCorrect: false },
      { text: "$Q^T Q$ to macierz jednostkowa", isCorrect: true },
      { text: "Odwrotność macierzy $Q$ równa się macierzy $Q^T$", isCorrect: true },
      { text: "Macierz $Q$ jest macierzą ortogonalną", isCorrect: true }
    ],
    explanation: "W rozkładzie $A = QR$ macierz $Q$ jest ortogonalna (więc $Q^T Q = I$ oraz $Q^{-1} = Q^T$), a macierz $R$ jest górnotrójkątna (w ogólności nie diagonalna)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I (archiwum)",
    text: "Dana jest nieosobliwa macierz $A$. Które z poniższych stwierdzeń jest **nieprawdziwe**?",
    options: [
      { text: "Współczynnik uwarunkowania macierzy $A$ jest nieujemny", isCorrect: false },
      { text: "Współczynnik uwarunkowania macierzy $A$ jest dowolną liczbą rzeczywistą.", isCorrect: true },
      { text: "Dla macierzy $A$ istnieje norma kolumnowa, spektralna i wierszowa.", isCorrect: false },
      { text: "Istnieje macierz odwrotna do macierzy $A$.", isCorrect: false }
    ],
    explanation: "Współczynnik uwarunkowania nie może być dowolną liczbą rzeczywistą — dla każdej normy podmultiplikatywnej spełnia $\\kappa(A) = \\|A\\|\\|A^{-1}\\| \\ge \\|AA^{-1}\\| = \\|I\\| \\ge 1$, więc nigdy nie jest mniejszy od $1$ (a tym bardziej ujemny)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I (archiwum)",
    text: "Która z poniższych metod **nie** jest metodą rozwiązywania układów równań liniowych?",
    options: [
      { text: "metoda Gaussa-Seidela", isCorrect: false },
      { text: "metoda Jacobiego", isCorrect: false },
      { text: "metoda Newtona", isCorrect: true },
      { text: "metoda Gaussa", isCorrect: false }
    ],
    explanation: "Metoda Gaussa (bezpośrednia) oraz Jacobiego i Gaussa-Seidela (iteracyjne) służą do układów równań liniowych. Metoda Newtona służy do równań nieliniowych (lub optymalizacji)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I (archiwum)",
    text: "Stefan zsumował 128 liczb na dwa sposoby: iterując od początku i od końca tablicy:",
    options: [
      { text: "Obydwa sposoby dadzą ten sam wynik", isCorrect: false },
      { text: "Mogą dać różny wynik dla reprezentacji stałoprzecinkowej", isCorrect: false },
      { text: "Mogą dać różny wynik dla reprezentacji zmiennoprzecinkowej", isCorrect: true },
      { text: "Mogą dać różny wynik niezależnie od reprezentacji", isCorrect: false }
    ],
    explanation: "Dodawanie zmiennoprzecinkowe NIE jest łączne: $(a + b) + c$ może różnić się od $a + (b + c)$ przez zaokrąglenia (np. dodawanie małych liczb do dużej powoduje ich „zjadanie”, a zsumowanie najpierw małych daje inny wynik). W arytmetyce stałoprzecinkowej (bez przepełnienia) dodawanie jest łączne."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I (archiwum)",
    text: "Pewna ściśle monotoniczna funkcja $f(x)$ ma własność $f(-x) = -f(x)$. Utworzono 30 węzłów, takich że $x_i = -x_{31-i}, \\; i = 1, 2, \\dots, 30$. Wybierz zdanie prawdziwe:",
    options: [
      { text: "Zadanie interpolacji $f$ wielomianem 30. stopnia ma jednoznaczne rozwiązanie", isCorrect: false },
      { text: "Aproksymując wielomianami 3-go i 4-go stopnia otrzymamy ten sam wynik", isCorrect: true },
      { text: "Wielomian aproksymujący $f$ będzie ściśle monotoniczny niezależnie od stopnia", isCorrect: false },
      { text: "Zadanie interpolacji $f$ jest dobrze uwarunkowane tylko w przypadku kiedy węzły są równoodległe", isCorrect: false }
    ],
    explanation: "Ponieważ zarówno funkcja $f$, jak i zbiór węzłów są symetryczne (nieparzyste), w aproksymacji średniokwadratowej wszystkie współczynniki przy parzystych potęgach ($a_0, a_2, a_4, \\dots$) zerują się! Dlatego wielomian aproksymujący stopnia 4 redukuje się do dokładnie tego samego wielomianu co dla stopnia 3. (Uwaga: dla 30 węzłów jednoznaczny wielomian interpolacyjny ma stopień $\\le 29$, nie $30$)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Kolokwium I (archiwum)",
    text: "Justin Bieber siedzi na Facebooku i rysuje swoją popularność interpolacją wielomianową, ale ma efekt Rungego — jak może tego uniknąć?",
    options: [
      { text: "obliczenia na liczbach większej precyzji żeby uniknąć błędów zaokr./repr.", isCorrect: false },
      { text: "więcej węzłów", isCorrect: false },
      { text: "Wykorzystując aproksymację wielomianem niskiego stopnia", isCorrect: true },
      { text: "Inny algorytm do interpolacji", isCorrect: false }
    ],
    explanation: "Efekt Rungego jest zjawiskiem matematycznym (nie błędem zaokrągleń i nie zależy od algorytmu wyznaczania tego samego wielomianu!), a zwiększenie liczby równoodległych węzłów tylko go nasila. Zastąpienie wysokostopniowej interpolacji aproksymacją wielomianem niskiego stopnia (albo splajnami / węzłami Czebyszewa) rozwiązuje problem."
  },

  // =========================================================================
  // ŹRÓDŁO 9: ostatni kolos.pdf (Kartkówka 3 — 2 unikalne pytania; pozostałe 3 są już w Źródle 1)
  // =========================================================================
  {
    category: "Pytania z kolokwiów",
    source: "Ostatni kolos (Kartkówka 3)",
    text: "W wyniku mnożenia dwóch macierzy kwadratowych otrzymano następującą macierz:<svg viewBox=\"0 0 260 198\" style=\"max-width:260px;width:100%;height:auto;display:block;margin:12px 0;\" role=\"img\" aria-label=\"Macierz 5 na 5 z jedynkami na głównej przekątnej i zerami poza nią\"><defs><linearGradient id=\"mn-id-cbar\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#f4f4f4\"/><stop offset=\"100%\" stop-color=\"#595959\"/></linearGradient></defs><rect x=\"28\" y=\"10\" width=\"160\" height=\"160\" fill=\"#595959\" stroke=\"currentColor\" stroke-opacity=\"0.45\" stroke-width=\"1\"/><rect x=\"28\" y=\"10\" width=\"32\" height=\"32\" fill=\"#f4f4f4\"/><rect x=\"60\" y=\"42\" width=\"32\" height=\"32\" fill=\"#f4f4f4\"/><rect x=\"92\" y=\"74\" width=\"32\" height=\"32\" fill=\"#f4f4f4\"/><rect x=\"124\" y=\"106\" width=\"32\" height=\"32\" fill=\"#f4f4f4\"/><rect x=\"156\" y=\"138\" width=\"32\" height=\"32\" fill=\"#f4f4f4\"/><g fill=\"currentColor\" font-size=\"11\" font-family=\"sans-serif\"><text x=\"21\" y=\"30\" text-anchor=\"end\">0</text><text x=\"21\" y=\"62\" text-anchor=\"end\">1</text><text x=\"21\" y=\"94\" text-anchor=\"end\">2</text><text x=\"21\" y=\"126\" text-anchor=\"end\">3</text><text x=\"21\" y=\"158\" text-anchor=\"end\">4</text><text x=\"44\" y=\"186\" text-anchor=\"middle\">0</text><text x=\"76\" y=\"186\" text-anchor=\"middle\">1</text><text x=\"108\" y=\"186\" text-anchor=\"middle\">2</text><text x=\"140\" y=\"186\" text-anchor=\"middle\">3</text><text x=\"172\" y=\"186\" text-anchor=\"middle\">4</text></g><rect x=\"204\" y=\"10\" width=\"14\" height=\"160\" fill=\"url(#mn-id-cbar)\" stroke=\"currentColor\" stroke-opacity=\"0.45\" stroke-width=\"1\"/><g fill=\"currentColor\" font-size=\"10\" font-family=\"sans-serif\"><text x=\"224\" y=\"14\">1.0</text><text x=\"224\" y=\"46\">0.8</text><text x=\"224\" y=\"78\">0.6</text><text x=\"224\" y=\"110\">0.4</text><text x=\"224\" y=\"142\">0.2</text><text x=\"224\" y=\"173\">0.0</text></g></svg>Mnożonymi macierzami były:",
    options: [
      { text: "dowolna macierz i jej odwrotność", isCorrect: true },
      { text: "Dwie dowolne macierze nieosobliwe", isCorrect: false },
      { text: "Dwie dowolne osobliwe macierze kwadratowe", isCorrect: false },
      { text: "macierz Hilberta z macierzą Voldemorta", isCorrect: false },
      { text: "dowolna macierz ortogonalna i dowolna macierz trójkątna górna", isCorrect: false }
    ],
    explanation: "Wykres przedstawia macierz jednostkową $I_5$ (wartości $1{,}0$ na głównej przekątnej i $0{,}0$ wszędzie poza nią). Z definicji macierzy odwrotnej iloczyn macierzy (nieosobliwej) $A$ oraz jej odwrotności $A^{-1}$ daje macierz jednostkową: $A A^{-1} = A^{-1} A = I$. (Uwaga na typowy żart prowadzącego w dystraktorze: „macierz Voldemorta” zamiast macierzy Vandermonde'a)."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Ostatni kolos (Kartkówka 3)",
    text: "Za pomocą prostego wzoru Trapezów oblicz całkę $\\int_4^5 \\frac{1}{3} x^2 \\, dx$ w granicach $a = 4$, $b = 5$. Wybierz poprawną wartość (z dokładnością do dwóch miejsc po przecinku):",
    options: [
      { text: "$6{,}83$", isCorrect: true },
      { text: "$6{,}78$", isCorrect: false },
      { text: "$6{,}75$", isCorrect: false },
      { text: "$5{,}33$", isCorrect: false },
      { text: "$8{,}33$", isCorrect: false }
    ],
    explanation: "Prosty wzór trapezów ma postać $I_T = \\frac{b - a}{2}\\bigl(f(a) + f(b)\\bigr)$. Dla $f(x) = \\frac{1}{3}x^2$, $a = 4$, $b = 5$ otrzymujemy $f(4) = \\frac{16}{3}$, $f(5) = \\frac{25}{3}$, więc $I_T = \\frac{5 - 4}{2}\\left(\\frac{16}{3} + \\frac{25}{3}\\right) = \\frac{41}{6} \\approx 6{,}83$. Uwaga na pułapkę: wartość dokładna całki wynosi $\\left[\\frac{1}{9}x^3\\right]_4^5 = \\frac{61}{9} \\approx 6{,}78$ — wzór trapezów lekko ją zawyża, ponieważ funkcja $f(x) = \\frac{1}{3}x^2$ jest wypukła ($f''(x) = \\frac{2}{3} > 0$)."
  },

  // =========================================================================
  // ŹRÓDŁO 10: naprawde ostatni kolos.pdf (Kartkówka 3, wtorek 15:00 — 2 nowe pytania; pozostałe 3 były już w bazie)
  // =========================================================================
  {
    category: "Pytania z kolokwiów",
    source: "Naprawdę ostatni kolos (Kartkówka 3)",
    text: "Ile wynosi maksymalny błąd względny przybliżania całki z funkcji liniowej prostym wzorem trapezów?",
    options: [
      { text: "$\\frac{1}{2}(b - a)$, gdzie $a$ i $b$ to granice przedziału całkowania", isCorrect: false },
      { text: "$1$", isCorrect: false },
      { text: "$\\sqrt{b - a}$, gdzie $a$ i $b$ to granice przedziału całkowania", isCorrect: false },
      { text: "$\\sqrt{b^2 - a^2}$, gdzie $a$ i $b$ to granice przedziału całkowania", isCorrect: false },
      { text: "$0$", isCorrect: true }
    ],
    explanation: "Prosty wzór trapezów zastępuje funkcję podcałkową odcinkiem (wielomianem stopnia 1) łączącym punkty $(a, f(a))$ i $(b, f(b))$. Jeśli $f(x)$ sama jest funkcją liniową, to trapez pokrywa się dokładnie z obszarem pod wykresem ($f''(x) \\equiv 0$, więc reszta $R_T = -\\frac{(b-a)^3}{12} f''(\\xi) = 0$). Kwadratura trapezów ma rząd dokładności 1, czyli jest dokładna dla wszystkich wielomianów stopnia $\\le 1$."
  },
  {
    category: "Pytania z kolokwiów",
    source: "Naprawdę ostatni kolos (Kartkówka 3 — odtworzone)",
    text: "Zaznacz, które z poniższych macierzy są symetryczne:",
    options: [
      { text: "$\\begin{bmatrix} 2 & -1 & 4 \\\\ -1 & 0 & 3 \\\\ 4 & 3 & 5 \\end{bmatrix}$", isCorrect: true },
      { text: "$\\begin{bmatrix} 3 & 0 & 0 \\\\ 0 & -2 & 0 \\\\ 0 & 0 & 7 \\end{bmatrix}$", isCorrect: true },
      { text: "$\\begin{bmatrix} 0 & 2 & -3 \\\\ -2 & 0 & 5 \\\\ 3 & -5 & 0 \\end{bmatrix}$", isCorrect: false },
      { text: "$\\begin{bmatrix} 1 & 2 & 1 \\\\ 2 & 1 & 2 \\end{bmatrix}$", isCorrect: false },
      { text: "$\\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 6 \\end{bmatrix}$", isCorrect: false }
    ],
    explanation: "Macierz $A$ jest symetryczna wtedy i tylko wtedy, gdy jest kwadratowa i spełnia $A = A^T$ (czyli $a_{ij} = a_{ji}$ dla wszystkich $i, j$). Pierwsza macierz spełnia ten warunek, a druga jest macierzą diagonalną — każda macierz diagonalna jest automatycznie symetryczna! Trzecia macierz jest antysymetryczna ($A^T = -A$, przeciwne znaki poza przekątną), czwarta jest prostokątna ($2 \\times 3$, więc w ogóle nie może być równa swojej transpozycji $3 \\times 2$), a piąta jest trójkątna górna ($a_{12} = 2 \\ne 0 = a_{21}$)."
  },

  // =========================================================================
  // KATEGORIA 3: PYTANIA AUTORSKIE (264 pytania — przekrojowo z całego kursu)
  // =========================================================================

  // --- A. Iteracyjne wyznaczanie wartości i wektorów własnych + algorytm QR (12 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Dlaczego w praktyce numerycznej dla większych macierzy ($n \\ge 5$) wartości własnych nie wyznacza się przez wyznaczenie współczynników wielomianu charakterystycznego $\\det(A - \\lambda I) = 0$ i znalezienie jego pierwiastków?",
    options: [
      { text: "Samo zbudowanie wielomianu charakterystycznego dla $n \\ge 5$ jest niewykonalne w skończonej liczbie operacji.", isCorrect: false },
      { text: "Szukanie pierwiastków wielomianu bywa skrajnie źle uwarunkowane nawet dla dobrze uwarunkowanych macierzy (efekt wielomianu Wilkinsona).", isCorrect: true },
      { text: "Z twierdzenia Abela-Ruffiniego dla $n \\ge 5$ nie istnieje ogólny wzór dokładny na pierwiastki, więc metoda i tak musi być iteracyjna.", isCorrect: true },
      { text: "Wielomian charakterystyczny ma wyłącznie pierwiastki zespolone, co blokuje arytmetykę rzeczywistą.", isCorrect: false },
      { text: "Dla macierzy symetrycznych wielomian charakterystyczny ma zawsze pierwiastki wielokrotne.", isCorrect: false }
    ],
    explanation: "Dla $n \\ge 5$ z twierdzenia Abela-Ruffiniego nie istnieje skończony wzór dokładny na pierwiastki, więc każda ogólna metoda wyznaczania wartości własnych musi być iteracyjna. Co gorsza, przejście do wielomianu charakterystycznego zamienia często świetnie uwarunkowany problem (np. macierzy symetrycznej!) w skrajnie źle uwarunkowane szukanie pierwiastków wielomianu (przykład Wilkinsona). Uwaga: samo wyznaczenie współczynników wielomianu jest skończone (choć numerycznie fatalne), a macierz symetryczna ma wyłącznie pierwiastki rzeczywiste."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Rozważmy podstawową metodę potęgową $v_{k+1} = \\frac{Av_k}{\\|Av_k\\|}$ dla macierzy $A$ o rzeczywistych wartościach własnych $|\\lambda_1| > |\\lambda_2| \\ge \\dots \\ge |\\lambda_n|$. Które stwierdzenia są prawdziwe?",
    options: [
      { text: "Szybkość zbieżności zależy od $|\\lambda_2 / \\lambda_1|$ — im bliżej jedynki ten iloraz, tym wolniejsza zbieżność.", isCorrect: true },
      { text: "Normalizacja wektora w każdym kroku zapobiega przepełnieniu (overflow) oraz niedomiarowi (underflow).", isCorrect: true },
      { text: "Jeżeli $\\lambda_1 < 0$, metoda potęgowa staje się rozbieżna i wymaga zamiany $A$ na $-A$.", isCorrect: false },
      { text: "Zbieżność metody jest w ogólnym przypadku kwadratowa, bo w każdym kroku aktualizujemy wszystkie składowe wektora.", isCorrect: false },
      { text: "W arytmetyce dokładnej start z wektora ortogonalnego do $v_1$ uniemożliwi zbieżność do $\\lambda_1$.", isCorrect: true }
    ],
    explanation: "Błąd kierunku maleje liniowo jak $|\\lambda_2 / \\lambda_1|^k$, bardzo wolno gdy $|\\lambda_2| \\approx |\\lambda_1|$. Normalizacja utrzymuje długość wektora i chroni przed overflow/underflow. Ujemne $\\lambda_1$ nie psuje zbieżności (wektor tylko zmienia znak co iterację, a iloraz Rayleigha zwraca ujemne $\\lambda_1$). W dokładnej arytmetyce zerowa składowa wzdłuż $v_1$ nigdy nie urośnie (w arytmetyce zmiennoprzecinkowej zwykle wzbudzą ją błędy zaokrągleń)."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "W odwrotnej metodzie potęgowej z przesunięciem widma $q$ rozwiązujemy w każdej iteracji układ $(A - qI) y_{k+1} = x_k$ i normalizujemy $x_{k+1} = y_{k+1} / \\|y_{k+1}\\|$. Wybierz zdania prawdziwe:",
    options: [
      { text: "Algorytm zbiega do wektora własnego odpowiadającego wartości własnej leżącej najbliżej liczby $q$.", isCorrect: true },
      { text: "Przed pętlą można raz wyznaczyć rozkład LU macierzy $(A - qI)$ i w kolejnych iteracjach wykonywać tylko podstawiania.", isCorrect: true },
      { text: "Aby zachować dobrą stabilność numeryczną, przesunięcie $q$ należy wybierać możliwie najdalej od szukanej wartości własnej, aby macierz $(A - qI)$ była świetnie uwarunkowana.", isCorrect: false },
      { text: "Gdy $q$ leży bardzo blisko szukanej wartości własnej, metoda traci zbieżność przez wzrost normy $y_{k+1}$.", isCorrect: false },
      { text: "Odwrotna metoda potęgowa dla $q = 0$ wyznacza największą co do modułu wartość własną $A$.", isCorrect: false }
    ],
    explanation: "Dla $(A - qI)^{-1}$ wartości własne to $\\frac{1}{\\lambda_i - q}$, więc dominuje ta o najmniejszym $|\\lambda_i - q|$ (dla $q=0$: najmniejsza co do modułu!). Co zaskakujące i piękne intuicyjnie: gdy $q$ jest bardzo blisko $\\lambda_i$, macierz $(A - qI)$ jest niemal osobliwa, ale ogromny wzrost wektora $y_{k+1}$ następuje niemal wyłącznie w kierunku szukanego wektora własnego, więc po normalizacji daje to błyskawiczną zbieżność! Stałość macierzy $(A-qI)$ pozwala wyznaczyć jej rozkład LU tylko raz."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Porównaj odwrotną metodę potęgową ze stałym przesunięciem $q$ z iteracją ilorazu Rayleigha (gdzie $q_k = \\frac{x_k^T A x_k}{x_k^T x_k}$). Zaznacz wszystkie poprawne stwierdzenia:",
    options: [
      { text: "Dla macierzy symetrycznej iteracja ilorazu Rayleigha osiąga zbieżność sześcienną ($p = 3$).", isCorrect: true },
      { text: "Iteracja ilorazu Rayleigha pozwala użyć jednej faktoryzacji LU dla wszystkich iteracji.", isCorrect: false },
      { text: "Pojedynczy krok iteracji ilorazu Rayleigha jest droższy, bo zmiana $q_k$ wymaga ponownego rozwiązywania układu z nową macierzą.", isCorrect: true },
      { text: "Iloraz Rayleigha daje dla dowolnego wektora niezerowego dokładną wartość własną bez iteracji.", isCorrect: false },
      { text: "Dla macierzy symetrycznej wartość ilorazu Rayleigha leży zawsze w przedziale $[\\lambda_{\\min}, \\lambda_{\\max}]$.", isCorrect: true }
    ],
    explanation: "Iloraz Rayleigha $R(x) = \\frac{x^T A x}{x^T x}$ dla macierzy symetrycznej leży zawsze między $\\lambda_{\\min}$ a $\\lambda_{\\max}$ i daje błąd $O(\\|e\\|^2)$ zamiast $O(\\|e\\|)$. Aktualizowanie $q_k = R(x_k)$ w każdej iteracji daje zbieżność sześcienną ($p = 3$), ale uniemożliwia ponowne użycie jednego rozkładu LU, bo macierz $(A - q_k I)$ zmienia się co krok."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "W algorytmie QR wyznaczania wartości własnych wykonujemy kolejne iteracje $A_k = Q_k R_k$, $A_{k+1} = R_k Q_k$. Które własności zachodzą dla ciągu macierzy $A_k$?",
    options: [
      { text: "Macierz $A_{k+1}$ jest podobna ortogonalnie do $A_k$ ($A_{k+1} = Q_k^T A_k Q_k$), więc widmo nie ulega zmianie.", isCorrect: true },
      { text: "Dla symetrycznej macierzy $A_0$ wszystkie kolejne $A_k$ pozostają symetryczne i zbiegają do postaci diagonalnej.", isCorrect: true },
      { text: "Dla niesymetrycznej macierzy rzeczywistej o zespolonych wartościach własnych ciąg $A_k$ w arytmetyce rzeczywistej zbiega również do macierzy czysto diagonalnej.", isCorrect: false },
      { text: "Wyznacznik kolejnych macierzy $A_k$ maleje wykładniczo do zera aż do uzyskania postaci trójkątnej górnej.", isCorrect: false },
      { text: "Dla macierzy symetrycznej skumulowany iloczyn macierzy ortogonalnych $Q_0 Q_1 \\cdots Q_k$ przybliża w kolumnach wektory własne macierzy $A_0$.", isCorrect: true }
    ],
    explanation: "Ponieważ $R_k = Q_k^T A_k$, mamy $A_{k+1} = Q_k^T A_k Q_k$ — podobieństwo ortogonalne zachowuje wartości własne, wyznacznik, ślad i symetrię. Dla symetrycznej $A_0$ macierze $A_k$ zbiegają do postaci diagonalnej, a iloczyn $Q_0 Q_1 \\cdots Q_k$ zbiera wektory własne. Dla niesymetrycznej macierzy z zespolonymi wartościami własnymi rzeczywisty algorytm QR zbiega do rzeczywistej postaci Schura z blokami $2\\times 2$ na przekątnej."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Dlaczego przed uruchomieniem właściwego algorytmu QR macierz sprowadza się najpierw do postaci górnej Hessenberga (a dla macierzy symetrycznej — trójdiagonalnej)?",
    options: [
      { text: "Struktura Hessenberga i trójdiagonalna jest zachowywana przez kolejne kroki algorytmu QR.", isCorrect: true },
      { text: "Bezpośrednie sprowadzenie dowolnej macierzy do postaci diagonalnej odbiciami Householdera jest tańsze, lecz obarczone większym błędem zaokrągleń niż redukcja do Hessenberga.", isCorrect: false },
      { text: "Koszt pojedynczej iteracji QR spada z $O(n^3)$ dla macierzy pełnej do $O(n^2)$ (lub $O(n)$ dla trójdiagonalnej).", isCorrect: true },
      { text: "Sprowadzenie do postaci Hessenberga za pomocą odbić Householdera wymaga nieskończenie wielu iteracji, ale przyspiesza późniejsze wyznaczanie wektorów własnych.", isCorrect: false },
      { text: "Redukcja do postaci Hessenberga automatycznie usuwa wszystkie zespolone wartości własne macierzy, zamieniając je na ich części rzeczywiste.", isCorrect: false }
    ],
    explanation: "Sprowadzenie do postaci Hessenberga (lub trójdiagonalnej dla symetrycznych) przez podobieństwo ortogonalne odbiciami Householdera wymaga SKOŃCZONEJ liczby kroków ($O(n^3)$ raz na start) i nie zmienia wartości własnych. Ponieważ krok QR zachowuje postać Hessenberga/trójdiagonalną, koszt każdej kolejnej iteracji spada z $O(n^3)$ do $O(n^2)$ (lub aż $O(n)$ dla symetrycznej trójdiagonalnej!). Bezpośrednie skończone diagonalizowanie dowolnej macierzy ($n \\ge 5$) jest matematycznie niemożliwe (Abel-Ruffini)."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Rozważmy algorytm QR z przesunięciami widma (shifted QR): $A_k - \\mu_k I = Q_k R_k$, $A_{k+1} = R_k Q_k + \\mu_k I$. Wybierz prawdziwe stwierdzenia:",
    options: [
      { text: "Dodanie z powrotem $\\mu_k I$ gwarantuje, że $A_{k+1}$ pozostaje podobna do $A_k$ i ma identyczne wartości własne.", isCorrect: true },
      { text: "Dobór przesunięć (np. Rayleigha lub Wilkinsona) przyspiesza zbieżność z liniowej do kwadratowej lub sześciennej.", isCorrect: true },
      { text: "Zastosowanie przesunięć widma ogranicza algorytm QR do wyznaczenia wyłącznie jednej wartości własnej najbliższej $\\mu_0$, jak w odwrotnej metodzie potęgowej.", isCorrect: false },
      { text: "Gdy element podprzekątny spadnie do zera maszynowego, ostatni wiersz i kolumnę można odciąć (deflacja) i kontynuować na mniejszej podmacierzy.", isCorrect: true },
      { text: "Przesunięcie $\\mu_k$ musi być zerowe dla macierzy symetrycznych, inaczej tracą one symetrię.", isCorrect: false }
    ],
    explanation: "Mamy $A_{k+1} = Q_k^T (A_k - \\mu_k I) Q_k + \\mu_k I = Q_k^T A_k Q_k$, więc podobieństwo (i symetria!) są w pełni zachowane. Przesunięcia (np. ostatni element diagonalny lub przesunięcie Wilkinsona z dolnego bloku $2\\times 2$) błyskawicznie zerują element podprzekątny, co pozwala odciąć już znalezioną wartość własną (deflacja) i znaleźć kolejno CAŁE widmo."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Rozważmy twierdzenie Gerszgorina dla dowolnej macierzy kwadratowej $A_{n \\times n}$. Które z poniższych wniosków są zawsze prawdziwe?",
    options: [
      { text: "Wartości własne $A$ leżą w części wspólnej sumy kół wierszowych oraz sumy kół kolumnowych.", isCorrect: true },
      { text: "Pojedyncze koło Gerszgorina całkowicie rozłączne z pozostałymi zawiera dokładnie jedną wartość własną.", isCorrect: true },
      { text: "Każde koło Gerszgorina zawiera co najmniej jedną wartość własną macierzy, niezależnie od tego, czy koła są rozłączne, czy częściowo na siebie nachodzą.", isCorrect: false },
      { text: "Jeśli macierz $A$ jest ściśle diagonalnie dominująca (zero nie leży w żadnym kole), to jest nieosobliwa.", isCorrect: true },
      { text: "Dla macierzy symetrycznej promienie kół Gerszgorina są zawsze zerowe.", isCorrect: false }
    ],
    explanation: "Ponieważ $A$ i $A^T$ mają te same wartości własne, wszystkie $\\lambda_i$ leżą w części wspólnej sumy kół wierszowych i kolumnowych. Rozłączna spójna składowa złożona z $k$ kół zawiera dokładnie $k$ wartości własnych (więc 1 rozłączne koło ma dokładnie 1 wartość własną, ale spośród nachodzących na siebie kół jedno może być puste!). Brak zera w sumie kół (ścisła dominacja przekątniowa) wyklucza $\\lambda = 0$, więc $\\det(A) \\ne 0$."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Macierz $A_{3 \\times 3}$ ma pojedynczą wartość własną $\\lambda_1 = 5$ i podwójną $\\lambda_2 = \\lambda_3 = -5$ (czyli $|\\lambda_1| = |\\lambda_2|$). Co można powiedzieć o działaniu metody potęgowej dla macierzy $A$?",
    options: [
      { text: "Podstawowa metoda potęgowa dla ogólnego wektora startowego nie zbiega do stałego kierunku, lecz oscyluje.", isCorrect: true },
      { text: "Przesunięcie widma do $A + 2I$ rozdziela moduły ($|7| > |-3|$) i przywraca zbieżność do wektora własnego dla $\\lambda_1 = 5$.", isCorrect: true },
      { text: "Zastosowanie metody potęgowej do $A^2$ natychmiast rozróżnia wartości własne $+5$ i $-5$.", isCorrect: false },
      { text: "Metoda potęgowa zawsze zbiegnie do $+5$, bo ma ona większą wartość algebraiczną niż $-5$.", isCorrect: false },
      { text: "Z powodu podwójnej wartości własnej $-5$ macierz $A$ jest osobliwa i nie ma rozkładu QR.", isCorrect: false }
    ],
    explanation: "Metoda potęgowa porównuje MODUŁY wartości własnych. Gdy $\\lambda_1 = 5$ i $\\lambda_2 = -5$, oba składniki rosną jednakowo szybko ($5^k$ vs $(-5)^k$) i wektor oscyluje. Przesunięcie $A + 2I$ daje widmo $\\{7, -3, -3\\}$, więc $|7| > |-3|$ i zbieżność wraca! Podniesienie do $A^2$ dałoby samo $25$ i zupełnie zatarło różnicę. Macierz o wartościach $\\{5, -5, -5\\}$ ma $\\det(A) = 125 \\ne 0$, więc jest w pełni nieosobliwa."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "W celu wyznaczenia kolejnych wartości własnych symetrycznej macierzy metodą potęgową stosuje się czasem deflację Hotellinga: $A_1 = A - \\lambda_1 v_1 v_1^T$ (dla unormowanego $v_1$). Jakie są konsekwencje tego podejścia?",
    options: [
      { text: "Wartość własna dla $v_1$ zostaje wyzerowana, a pozostałe pary własne nie ulegają zmianie.", isCorrect: true },
      { text: "Błąd numeryczny pierwszej pary $(\\lambda_1, v_1)$ przenosi się na kolejne macierze i kumuluje przy wyznaczaniu dalszych wartości własnych.", isCorrect: true },
      { text: "Deflacja Hotellinga zamienia macierz $A$ w jednym kroku w macierz trójkątną górną.", isCorrect: false },
      { text: "Po odjęciu $\\lambda_1 v_1 v_1^T$ macierz $A_1$ zawsze staje się dodatnio określona.", isCorrect: false },
      { text: "Wyznaczenie całego widma deflacją ma zawsze koszt poniżej $O(n^2)$.", isCorrect: false }
    ],
    explanation: "Dla symetrycznej macierzy z ortonormalnymi wektorami własnymi odjęcie $\\lambda_1 v_1 v_1^T$ zeruje składową wzdłuż $v_1$ ($A_1 v_1 = 0$), zachowując pozostałe $(\\lambda_i, v_i)$. Ponieważ $\\lambda_1$ i $v_1$ są obarczone błędem, błędy kumulują się w kolejnych krokach — dlatego do pełnego widma w praktyce wygrywa stabilniejszy algorytm QR."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Mamy bardzo dużą, rzadką macierz symetryczną $A$ rozmiaru $100\\,000 \\times 100\\,000$ i chcemy znaleźć wyłącznie jej dominującą wartość własną (np. do normy spektralnej lub PageRank). Które stwierdzenia są prawdziwe?",
    options: [
      { text: "Metoda potęgowa wykorzystuje tylko mnożenie macierzy przez wektor i nie niszczy jej rzadkości.", isCorrect: true },
      { text: "Gęsty algorytm QR jest tu niepraktyczny ze względu na koszt $O(n^3)$ i pamięć $O(n^2)$.", isCorrect: true },
      { text: "Aby uruchomić podstawową metodę potęgową, trzeba wcześniej jawnie wyznaczyć macierz odwrotną $A^{-1}$ oraz wykonać pełny rozkład SVD macierzy wejściowej.", isCorrect: false },
      { text: "Koszt pojedynczej iteracji metody potęgowej jest proporcjonalny do liczby niezerowych elementów macierzy.", isCorrect: true },
      { text: "Metoda potęgowa jest z definicji ograniczona do macierzy o wymiarach mniejszych niż $1000 \\times 1000$, ponieważ przy większych rozmiarach traci własność zbieżności.", isCorrect: false }
    ],
    explanation: "Dla ogromnych macierzy rzadkich metody oparte na samym mnożeniu macierz-wektor (metoda potęgowa, Lanczos, Arnoldi) są niezastąpione: zachowują rzadkość, koszt jednej iteracji to $O(\\text{nnz}(A))$ i nie trzeba alokować gęstej macierzy $10^5 \\times 10^5$ (ok. 80 GB w `double`!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Zaznacz wszystkie prawdziwe stwierdzenia porównujące rozkład QR macierzy z algorytmem QR dla zagadnienia własnego:",
    options: [
      { text: "Rozkład QR jest skończoną metodą bezpośrednią, a algorytm QR dla widma jest procesem iteracyjnym.", isCorrect: true },
      { text: "Po pojedynczym rozkładzie $A = QR$ przekątna macierzy $R$ zawiera już wszystkie wartości własne macierzy $A$.", isCorrect: false },
      { text: "Zarówno rozkład QR, jak i algorytm QR wymagają macierzy symetrycznej i dodatnio określonej.", isCorrect: false },
      { text: "W iteracji algorytmu QR mnoży się czynniki w kolejności $A_{k+1} = Q_k R_k$, zmieniając znaki podprzekątnej.", isCorrect: false },
      { text: "Algorytm QR nie używa rozkładu QR, lecz iteracyjnych rozkładów LU bez pivotingu.", isCorrect: false }
    ],
    explanation: "Prowadzący wyraźnie odróżnia „rozkład QR” (jednorazowa, skończona faktoryzacja $A = QR$, gdzie przekątna $R$ NIE jest zbiorem wartości własnych!) od „algorytmu QR” (nieskończony proces iteracyjny $A_k = Q_k R_k$, a następnie odwrócone mnożenie $A_{k+1} = R_k Q_k$ do wyznaczania widma). Żaden z nich nie wymaga symetrii ani dodatniej określoności."
  },

  // --- B. Algebra liniowa — Sylabus Algebra 1 (7 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Dwie macierze kwadratowe $A$ i $B$ są do siebie podobne, czyli istnieje nieosobliwa macierz $P$ taka, że $B = P^{-1} A P$. Które wielkości są zawsze identyczne dla $A$ i $B$?",
    options: [
      { text: "Wielomian charakterystyczny i zbiór wartości własnych (z krotnościami).", isCorrect: true },
      { text: "Wyznacznik, ślad oraz rząd macierzy.", isCorrect: true },
      { text: "Zbiór wszystkich wektorów własnych — każdy wektor własny macierzy $A$ pozostaje dokładnym wektorem własnym macierzy $B$ w oryginalnej bazie.", isCorrect: false },
      { text: "Wskaźnik uwarunkowania w normie spektralnej oraz wszystkie wartości szczególne, niezależnie od tego, jak źle uwarunkowana jest nieosobliwa macierz przejścia $P$.", isCorrect: false },
      { text: "Wartości szczególne macierzy, pod warunkiem że $P$ jest ortogonalna ($P^{-1} = P^T$).", isCorrect: true }
    ],
    explanation: "Podobieństwo $B = P^{-1} A P$ to ten sam operator w innej bazie — zachowuje wyznacznik, ślad, rząd, wielomian charakterystyczny i wartości własne. Wektory własne transformują się ($v_B = P^{-1} v_A$). Ogólne podobieństwo może drastycznie zmienić normy, $\\kappa_2$ i wartości szczególne — dopiero podobieństwo ORTOGONALNE (izometria!) zachowuje również wartości szczególne i normę spektralną."
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Rozważmy symetryczną macierz rzeczywistą $A_{n \\times n}$ i związaną z nią formę kwadratową $f(x) = x^T A x$. Kiedy macierz $A$ jest dodatnio określona?",
    options: [
      { text: "Gdy wszystkie wartości własne macierzy $A$ są ściśle dodatnie ($\\lambda_i > 0$).", isCorrect: true },
      { text: "Gdy dla każdego niezerowego wektora $x \\in \\mathbb{R}^n$ zachodzi $x^T A x > 0$.", isCorrect: true },
      { text: "Gdy każdy element macierzy $A$ (zarówno na przekątnej, jak i poza nią) jest liczbą ściśle dodatnią.", isCorrect: false },
      { text: "Gdy wszystkie wiodące minory główne macierzy $A$ są ściśle dodatnie (kryterium Sylvestera).", isCorrect: true },
      { text: "Gdy wyznacznik macierzy $A$ oraz jej ślad są dodatnie (bez sprawdzania pozostałych minorów głównych).", isCorrect: false }
    ],
    explanation: "Dodatnia określoność symetrycznej $A$ jest równoważna: $x^T A x > 0$ dla $x \\ne 0$, wszystkim $\\lambda_i > 0$ oraz kryterium Sylvestera (dodatnie wszystkie wiodące minory główne). Pułapki: $\\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ ma same dodatnie elementy, ale $\\lambda = -1, 3$; a macierz $3\\times 3$ o wartościach własnych $\\{-1, -1, 10\\}$ ma zarówno $\\det = 10 > 0$, jak i ślad $8 > 0$, mimo że NIE jest dodatnio określona!"
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Dana jest macierz prostokątna $A \\in \\mathbb{R}^{m \\times n}$ oraz macierz Grama $G = A^T A$. Zaznacz wszystkie zdania prawdziwe:",
    options: [
      { text: "Macierz $G = A^T A$ jest kwadratowa ($n \\times n$), symetryczna i co najmniej półdodatnio określona.", isCorrect: true },
      { text: "Macierz $G$ jest odwracalna wtedy i tylko wtedy, gdy kolumny macierzy $A$ są liniowo niezależne.", isCorrect: true },
      { text: "Rząd macierzy $A^T A$ jest zawsze ściśle mniejszy niż rząd macierzy $A$, ilekroć macierz $A$ ma więcej wierszy niż kolumn ($m > n$).", isCorrect: false },
      { text: "Wskaźnik uwarunkowania $A^T A$ w normie spektralnej równa się pierwiastkowi ze wskaźnika uwarunkowania $A$, co poprawia dokładność równań normalnych.", isCorrect: false },
      { text: "Jeżeli $m > n$, to macierz $G = A^T A$ jest również prostokątna i zachowuje dokładnie te same wymiary $m \\times n$ co macierz $A$.", isCorrect: false }
    ],
    explanation: "Zawsze $x^T (A^T A) x = \\|Ax\\|_2^2 \\ge 0$ (stąd symetria, półdodatnia określoność oraz $\\operatorname{rank}(A^T A) = \\operatorname{rank}(A)$). Wymiar $A^T A$ to zawsze kwadratowe $n \\times n$. Kluczowa pułapka numeryczna: $\\kappa_2(A^T A) = (\\kappa_2(A))^2$ (kwadrat, a nie pierwiastek!), dlatego równania normalne psują uwarunkowanie względem QR i SVD."
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Rozważmy układ równań liniowych $Ax = b$ z macierzą $A_{m \\times n}$ oraz układ jednorodny $Ax = 0$. Które zdania wynikają z algebry liniowej (m.in. twierdzenia Kroneckera-Capelliego)?",
    options: [
      { text: "Układ $Ax = b$ ma rozwiązanie wtedy i tylko wtedy, gdy $\\operatorname{rank}(A) = \\operatorname{rank}([A|b])$.", isCorrect: true },
      { text: "Kwadratowy układ jednorodny $Ax = 0$ ma niezerowe rozwiązanie dokładnie wtedy, gdy $\\det(A) = 0$.", isCorrect: true },
      { text: "Każdy układ kwadratowy o zerowym wyznaczniku ($\\det(A) = 0$) jest układem sprzecznym i nigdy nie posiada żadnego rozwiązania w $\\mathbb{R}^n$.", isCorrect: false },
      { text: "Różnica dwóch dowolnych rozwiązań $x_1 - x_2$ układu $Ax = b$ spełnia układ jednorodny $A(x_1 - x_2) = 0$.", isCorrect: true },
      { text: "Zbiór rozwiązań dowolnego układu niejednorodnego $Ax = b$ (dla $b \\ne 0$) tworzy zawsze podprzestrzeń liniową przestrzeni $\\mathbb{R}^n$, ponieważ jest zamknięty na dodawanie.", isCorrect: false }
    ],
    explanation: "Z tw. Kroneckera-Capelliego układ ma rozwiązanie $\\iff \\operatorname{rank}(A) = \\operatorname{rank}([A|b])$. Gdy $\\det(A) = 0$, układ może być sprzeczny LUB mieć nieskończenie wiele rozwiązań. Dla $b \\ne 0$ zbiór rozwiązań $Ax = b$ nie zawiera wektora zerowego i nie jest zamknięty na dodawanie — to podprzestrzeń AFINICZNA, nie liniowa."
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Które z poniższych własności opisują przekształcenie liniowe zadane rzeczywistą macierzą ortogonalną $Q \\in \\mathbb{R}^{n \\times n}$?",
    options: [
      { text: "Zachowuje długość euklidesową i iloczyn skalarny dowolnych wektorów: $\\|Qx\\|_2 = \\|x\\|_2$ oraz $(Qx)^T(Qy) = x^T y$.", isCorrect: true },
      { text: "Jej wyznacznik może przyjmować wyłącznie wartość $+1$ albo $-1$.", isCorrect: true },
      { text: "Wszystkie jej wartości własne są rzeczywiste i równe $+1$ albo $-1$.", isCorrect: false },
      { text: "Zachowuje również normę maksimum każdego wektora: $\\|Qx\\|_\\infty = \\|x\\|_\\infty$.", isCorrect: false },
      { text: "Każda macierz ortogonalna jest symetryczna ($Q^T = Q$).", isCorrect: false }
    ],
    explanation: "Macierz ortogonalna jest izometrią euklidesową: zachowuje $\\|\\cdot\\|_2$, iloczyn skalarny i kąty, a $\\det(Q) = \\pm 1$. Pułapki: obrót o $90^\\circ$ nie jest symetryczny, ma zespolone wartości własne $\\pm i$ (o module $1$, nie rzeczywiste!), a obrót o $45^\\circ$ zmienia normę $\\|\\cdot\\|_\\infty$ wektora $[1, 0]^T$ z $1$ na $\\sqrt{2}/2$."
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Jakie są geometryczne i algebraiczne właściwości formy kwadratowej $F(x) = \\frac{1}{2} x^T A x + b^T x + c$ dla symetrycznej macierzy $A_{n \\times n}$ w zadaniu optymalizacji?",
    options: [
      { text: "Gdy $A$ jest dodatnio określona, funkcja $F$ jest ściśle wypukła i ma dokładnie jedno minimum globalne.", isCorrect: true },
      { text: "Gdy $A$ ma zarówno dodatnie, jak i ujemne wartości własne, punkt stacjonarny $\\nabla F(x) = 0$ jest punktem siodłowym.", isCorrect: true },
      { text: "Iloraz $\\lambda_{\\max} / \\lambda_{\\min}$ dodatnio określonej macierzy $A$ opisuje wydłużenie poziomic (elipsoid) — im większy, tym węższa dolina.", isCorrect: true },
      { text: "Gradient funkcji wynosi $\\nabla F(x) = Ax + b$, natomiast jej hesjan zależy liniowo od wektora $b$.", isCorrect: false },
      { text: "Dla ujemnie określonej macierzy $A$ funkcja $F$ ma nieskończenie wiele minimów lokalnych wzdłuż wektorów własnych.", isCorrect: false }
    ],
    explanation: "Dla $F(x) = \\frac{1}{2} x^T A x + b^T x + c$ mamy $\\nabla F(x) = Ax + b$ oraz stały hesjan $\\nabla^2 F(x) = A$ (nie zależy od $b$!). Gdy $A > 0$, poziomice to elipsoidy o półosiach $\\propto 1/\\sqrt{\\lambda_i}$, więc duże $\\kappa_2(A) = \\lambda_{\\max}/\\lambda_{\\min}$ tworzy wąską dolinę. Mieszane znaki $\\lambda_i$ oznaczają siodło, a $A < 0$ oznacza maksimum globalne."
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Rozważmy dowolną macierz kwadratową $A_{n \\times n}$ i jej rząd $\\operatorname{rank}(A)$. Zaznacz wszystkie zawsze prawdziwe stwierdzenia:",
    options: [
      { text: "Rząd macierzy $A$ jest zawsze dokładnie równy liczbie jej niezerowych wartości szczególnych $\\sigma_i > 0$.", isCorrect: true },
      { text: "Rząd macierzy $A$ jest równy liczbie jej niezerowych wartości własnych (także dla niediagonalizowalnych).", isCorrect: false },
      { text: "Rząd sumy dwóch macierzy o rzędzie $1$ wynosi zawsze dokładnie $1$.", isCorrect: false },
      { text: "Jeśli $\\det(A) = 0$, to rząd macierzy kwadratowej $A$ wynosi dokładnie $0$.", isCorrect: false },
      { text: "Rząd iloczynu spełnia zawsze równość $\\operatorname{rank}(AB) = \\min(\\operatorname{rank}(A), \\operatorname{rank}(B))$.", isCorrect: false }
    ],
    explanation: "Jedynie pierwsza odpowiedź jest zawsze prawdziwa: $\\operatorname{rank}(A)$ to liczba niezerowych wartości SZCZEGÓLNYCH! Pułapki: macierz nilpotentna $\\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ ma rząd $1$ i wszystkie wartości własne równe $0$; suma dwóch macierzy rzędu $1$ może mieć rząd $0, 1$ lub $2$; $\\det(A)=0$ oznacza jedynie $\\operatorname{rank}(A) < n$ (nie $0$!); a dla iloczynu zachodzi nierówność $\\le$, nie równość (np. kwadrat macierzy $\\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ daje macierz zerową o rzędzie $0 < \\min(1,1)$!)."
  },

  // --- C. IEEE 754, błędy numeryczne i równania nieliniowe (6 pytań) ---
  {
    category: "Pytania autorskie",
    source: "IEEE 754 i błędy numeryczne",
    text: "Mamy obliczyć wartość wyrażenia $x^2 - y^2$ dla dwóch bardzo bliskich dużych liczb zmiennoprzecinkowych $x \\approx y$ oraz pierwiastki równania $ax^2 + bx + c = 0$ dla $b^2 \\gg |4ac|$. Wybierz zdania prawdziwe:",
    options: [
      { text: "Postać $(x - y)(x + y)$ unika wcześniejszego zaokrąglania kwadratów i ogranicza utratę cyfr znaczących.", isCorrect: true },
      { text: "Dla $b > 0$ i $b^2 \\gg |4ac|$ wzór $x_2 = \\frac{-b + \\sqrt{b^2 - 4ac}}{2a}$ cierpi na katastrofalne skracanie cyfr.", isCorrect: true },
      { text: "Stabilny algorytm wyznacza pierwiastek bez odejmowania, a drugi ze wzoru Viète'a $x_1 x_2 = c/a$.", isCorrect: true },
      { text: "Dwa algebraicznie równoważne wzory zaimplementowane w tym samym typie `double` standardu IEEE 754 generują zawsze identyczny błąd względny obliczeń.", isCorrect: false },
      { text: "Katastrofalna utrata cyfr znaczących zachodzi przede wszystkim przy mnożeniu oraz dzieleniu liczb zmiennoprzecinkowych o dużych wykładnikach.", isCorrect: false }
    ],
    explanation: "Katastrofalna utrata cyfr znaczących (cancellation) powstaje przy ODEJMOWANIU niemal równych liczb przybliżonych (nie przy mnożeniu czy dzieleniu!). Dlatego algebraicznie równoważne wzory mogą mieć drastycznie różną dokładność: $(x-y)(x+y)$ wygrywa z $x^2-y^2$, a w równaniu kwadratowym drugi pierwiastek bezpiecznie wyznaczamy ze wzoru Viète'a $c/(a x_1)$."
  },
  {
    category: "Pytania autorskie",
    source: "IEEE 754 i błędy numeryczne",
    text: "Wykładowca omówił obliczanie całki $I_n = \\int_0^1 x^n e^{x-1} dx$ za pomocą dokładnej rekurencji $I_n = 1 - n I_{n-1}$ (w przód) albo $I_{n-1} = \\frac{1 - I_n}{n}$ (wstecz, startując od $I_M = 0$ dla dużego $M > N$). Zaznacz prawdziwe wnioski:",
    options: [
      { text: "Rekurencja w przód jest numerycznie niestabilna, bo błąd zaokrąglenia jest co krok mnożony przez $n$ (rośnie jak $n!$).", isCorrect: true },
      { text: "Rekurencja wstecz jest numerycznie stabilna, bo początkowy błąd przybliżenia $I_M = 0$ dzieli się co krok przez $n$ i szybko zanika.", isCorrect: true },
      { text: "Algorytm wstecz musi dać gorszy wynik niż w przód, bo startuje z fałszywego $I_M = 0$.", isCorrect: false },
      { text: "Oba warianty mają takie samo tempo wzrostu błędu, bo używają tej samej rekurencji.", isCorrect: false },
      { text: "Niestabilność algorytmu w przód dowodzi, że sama całka $I_n$ jest źle uwarunkowana.", isCorrect: false }
    ],
    explanation: "Klasyk z Wykładu 2! Sama całka $I_n$ jest świetnie uwarunkowana, ale algorytm w przód mnoży błąd przez $n!$ (eksplozja ok. $n = 20$), natomiast algorytm wstecz dzieli błąd przez $M, M-1, \\dots$, więc nawet zgrubny start $I_M = 0$ po kilku krokach daje pełną dokładność maszynową! To dowodzi, że stabilność jest cechą algorytmu, nie problemu."
  },
  {
    category: "Pytania autorskie",
    source: "IEEE 754 i błędy numeryczne",
    text: "Które z poniższych stwierdzeń prawidłowo opisują relację między uwarunkowaniem zadania a stabilnością algorytmu?",
    options: [
      { text: "Uwarunkowanie jest cechą problemu matematycznego (wrażliwość dokładnego rozwiązania na zaburzenia danych), a stabilność cechą algorytmu.", isCorrect: true },
      { text: "Zastosowanie stabilnego numerycznie algorytmu (np. rozkładu QR Householdera) do źle uwarunkowanego zadania gwarantuje zawsze uzyskanie małego błędu wyniku.", isCorrect: false },
      { text: "Dla dobrze uwarunkowanego zadania mogą istnieć zarówno algorytmy stabilne, jak i niestabilne numerycznie.", isCorrect: true },
      { text: "Jeśli macierz ma $\\kappa(A) = 10^{15}$, to włączenie pełnego wyboru elementu głównego (full pivoting) obniża jej wskaźnik uwarunkowania do bezpiecznego poziomu.", isCorrect: false },
      { text: "Uwarunkowanie zadania zależy bezpośrednio od wybranego języka programowania i tego, czy obliczenia prowadzimy w pojedynczej, czy podwójnej precyzji.", isCorrect: false }
    ],
    explanation: "Uwarunkowanie zależy wyłącznie od zadania matematycznego (nie od algorytmu, pivotingu ani precyzji maszyny!). Stabilny algorytm nie naprawi źle uwarunkowanego zadania (już zaokrąglenie danych wejściowych niszczy dokładny wynik), natomiast dla dobrze uwarunkowanego zadania można wybrać algorytm stabilny (np. Householder, rekurencja wstecz) albo niestabilny (np. klasyczny Gram-Schmidt, rekurencja w przód)."
  },
  {
    category: "Pytania autorskie",
    source: "Równania nieliniowe",
    text: "Metoda Brenta-Dekkera jest standardową metodą poszukiwania miejsc zerowych w bibliotekach numerycznych (np. `scipy.optimize.brentq`). Co ją charakteryzuje?",
    options: [
      { text: "Łączy gwarancję metod przedziałowych z szybkością metod interpolacyjnych (odwrotnej interpolacji kwadratowej / siecznych).", isCorrect: true },
      { text: "Gwarantuje zbieżność dla funkcji ciągłej zmieniającej znak na końcach przedziału startowego.", isCorrect: true },
      { text: "Wymaga podania przez użytkownika jawnego wzoru analitycznego na pierwszą oraz drugą pochodną funkcji $f(x)$, aby zbudować aproksymację kwadratową.", isCorrect: false },
      { text: "Gdy szybki krok wypada poza przedział lub zbyt wolno go zawęża, wraca awaryjnie do kroku bisekcji.", isCorrect: true },
      { text: "Jest ograniczona wyłącznie do wielomianów nieparzystego stopnia oraz funkcji ściśle wypukłych na zadanym przedziale.", isCorrect: false }
    ],
    explanation: "Brent-Dekker nie wymaga żadnych pochodnych! Startuje z przedziału o przeciwnych znakach $f(a)f(b) < 0$ (co gwarantuje zbieżność jak w bisekcji), próbuje szybkich kroków odwrotnej interpolacji kwadratowej lub siecznych, a w razie kłopotów bezpiecznie wykonuje krok bisekcji."
  },
  {
    category: "Pytania autorskie",
    source: "Równania nieliniowe",
    text: "Oceniamy kryteria stopu w iteracyjnych metodach poszukiwania miejsca zerowego $f(x) = 0$. Zaznacz wszystkie prawdziwe uwagi praktyczne:",
    options: [
      { text: "Spełnienie samego warunku $|x_n - x_{n-1}| < \\text{Tol}_x$ nie gwarantuje bliskości prawdziwego miejsca zerowego.", isCorrect: true },
      { text: "Spełnienie samego warunku $|f(x_n)| < \\text{Tol}_f$ może zajść daleko od zera, gdy funkcja jest tam bardzo płaska.", isCorrect: true },
      { text: "Ustawienie $\\text{Tol}_x = 10^{-30}$ w `double` wokół $x \\approx 1$ daje $30$ dokładnych cyfr.", isCorrect: false },
      { text: "Przy podwójnym zerze ($f = f' = 0$) zmiana znaku wokół pierwiastka zachodzi zawsze łatwo.", isCorrect: false },
      { text: "Warunek $|f(x_n)| < 10^{-8}$ zawsze gwarantuje, że $|x_n - \\bar{x}| < 10^{-8}$.", isCorrect: false }
    ],
    explanation: "Mały krok $|x_n - x_{n-1}|$ nie wyklucza powolnego dryfu z dala od pierwiastka, a małe $|f(x_n)|$ może zajść daleko od zera przy małej pochodnej (płaska funkcja). W `double` $\\varepsilon \\approx 2.22 \\cdot 10^{-16}$, więc żądanie $\\text{Tol}_x = 10^{-30}$ dla $x \\approx 1$ jest fizycznie nieosiągalne. Przy podwójnym zerze (np. $(x-1)^2$) funkcja dotyka osi bez zmiany znaku!"
  },
  {
    category: "Pytania autorskie",
    source: "IEEE 754 i błędy numeryczne",
    text: "W arytmetyce IEEE 754 `double` (1 bit znaku, 11 bitów cechy, 52 bity mantysy) rozważamy reprezentację liczb na osi rzeczywistej. Zaznacz wszystkie zdania prawdziwe:",
    options: [
      { text: "Około połowa wszystkich dodatnich liczb znormalizowanych leży w $[\\text{realmin}, 1)$, a druga połowa w $[1, \\text{realmax}]$.", isCorrect: true },
      { text: "Dodanie $10^{20} + 1.0$ zwraca dokładnie $10^{20}$, bo $1.0$ leży poniżej rozdzielczości mantysy dla $10^{20}$.", isCorrect: true },
      { text: "Wszystkie ułamki dziesiętne z jedną cyfrą po przecinku ($0.1, 0.2, \\dots, 0.9$) mają w zapisie binarnym IEEE 754 reprezentację dokładną bez żadnego błędu zaokrąglenia.", isCorrect: false },
      { text: "Liczby zdenormalizowane (subnormal) wypełniają lukę tuż przy zerze, dając łagodny niedomiar (gradual underflow).", isCorrect: true },
      { text: "Odległość między kolejnymi reprezentowalnymi liczbami (krok ULP) jest stała na całej osi rzeczywistej od $-\\text{realmax}$ do $+\\text{realmax}$.", isCorrect: false }
    ],
    explanation: "Cecha z biasem $1023$ daje 1022 wykładniki ujemne (przedział $[\\text{realmin}, 1)$) i 1024 nieujemne ($[1, \\text{realmax}]$), więc gęstość liczb maleje wykładniczo wraz z oddalaniem się od zera (krok ULP rośnie z każdą potęgą dwójki!). Dla $10^{20}$ krok ULP jest rzędu $10^4$, więc $10^{20} + 1.0 == 10^{20}$. Z ułamków $0.1..0.9$ dokładne binarnie jest tylko $0.5$."
  },

  // --- D. Układy równań liniowych, LU, Cholesky, QR (6 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Układy liniowe i rozkłady LU/QR",
    text: "Rozwiązano układ $Ax = b$ numerycznie i uzyskano przybliżenie $\\hat{x}$ o bardzo małej normie residuum $\\|A\\hat{x} - b\\|_2 \\approx 10^{-14}$. Co można z tego wywnioskować?",
    options: [
      { text: "Dla dobrze uwarunkowanej macierzy ($\\kappa(A) \\approx 1$) błąd samego rozwiązania $\\|\\hat{x} - x\\|_2$ jest mały.", isCorrect: true },
      { text: "Dla silnie źle uwarunkowanej macierzy ($\\kappa(A) = 10^{13}$) wektor $\\hat{x}$ może mimo małego residuum mieć ogromny błąd.", isCorrect: true },
      { text: "Małe residuum gwarantuje zawsze zgodność $\\hat{x}$ z $x$ na co najmniej 12 cyfrach.", isCorrect: false },
      { text: "Pomnożenie układu przez $10^{-10}$ poprawia wskaźnik uwarunkowania $\\kappa(A)$.", isCorrect: false },
      { text: "Skoro residuum wynosi $10^{-14}$, to $\\hat{x}$ jest dokładnym rozwiązaniem $Ax = b$.", isCorrect: false }
    ],
    explanation: "Z podstawowego oszacowania $\\frac{\\|\\hat{x}-x\\|}{\\|x\\|} \\le \\kappa(A) \\frac{\\|r\\|}{\\|b\\|}$ wynika, że małe residuum gwarantuje mały błąd rozwiązania TYLKO przy małym $\\kappa(A)$. Dla $\\kappa(A) = 10^{13}$ nawet residuum $10^{-14}$ pozwala na błąd względny rzędu $10\\%$ (a czasem jeszcze większy!). Przeskalowanie obu stron równania tą samą stałą nie zmienia wskaźnika uwarunkowania $\\kappa(A)$."
  },
  {
    category: "Pytania autorskie",
    source: "Układy liniowe i rozkłady LU/QR",
    text: "Mamy rozwiązać $k = 500$ układów równań liniowych $Ax^{(i)} = b^{(i)}$ z tą samą nieosobliwą macierzą $A_{n \\times n}$, ale różnymi prawymi stronami $b^{(i)}$. Jakie podejście jest uzasadnione?",
    options: [
      { text: "Wyznaczenie raz rozkładu $PA = LU$ ($O(n^3)$), a potem dla każdego $b^{(i)}$ wykonanie podstawiania w przód i wstecz ($O(n^2)$).", isCorrect: true },
      { text: "Dla symetrycznej i dodatnio określonej macierzy $A$ rozkład Cholesky'ego $A = LL^T$ obniża koszt faktoryzacji ok. dwukrotnie względem LU.", isCorrect: true },
      { text: "Uruchamianie eliminacji Gaussa od zera dla każdego $b^{(i)}$ ma identyczną złożoność jak jeden rozkład LU.", isCorrect: false },
      { text: "Rozkład Cholesky'ego wymaga w każdym kroku pełnego wyboru elementu głównego, inaczej traci stabilność.", isCorrect: false },
      { text: "Warianty Doolittle'a ($l_{kk} = 1$) oraz Crout'a ($u_{kk} = 1$) różnią się tym, która macierz trójkątna ma jedynki na przekątnej.", isCorrect: true }
    ],
    explanation: "Rozdzielenie kosztownej faktoryzacji $O(n^3)$ (wykonywanej raz dla $A$) od podstawiania $O(n^2)$ dla każdego $b^{(i)}$ daje koszt $O(n^3 + k n^2)$ zamiast $O(k n^3)$. Cholesky jest 2× szybszy od LU i stabilny nawet BEZ pivotingu! Doolittle ma jedynki na przekątnej $L$, Crout na przekątnej $U$."
  },
  {
    category: "Pytania autorskie",
    source: "Układy liniowe i rozkłady LU/QR",
    text: "Porównaj trzy metody wyznaczania rozkładu $QR$: zmodyfikowany Gram-Schmidt (MGS), odbicia Householdera i obroty Givensa. Wybierz wszystkie zdania prawdziwe:",
    options: [
      { text: "Pojedyncze odbicie Householdera zeruje wszystkie elementy pod przekątną w bieżącej kolumnie naraz.", isCorrect: true },
      { text: "Pojedynczy obrót Givensa zeruje tylko jeden wybrany element, co faworyzuje go dla macierzy rzadkich i trójdiagonalnych.", isCorrect: true },
      { text: "Dla pełnej macierzy gęstej obroty Givensa są około dwukrotnie szybsze od odbić Householdera i wymagają mniejszej liczby operacji zmiennoprzecinkowych.", isCorrect: false },
      { text: "Zmodyfikowany Gram-Schmidt (MGS) poprawia stabilność klasycznego Grama-Schmidta kosztem czterokrotnego zwiększenia liczby operacji arytmetycznych.", isCorrect: false },
      { text: "Metoda odbić Householdera zrównolegla się znacznie łatwiej niż metoda obrotów Givensa, ponieważ każda kolumna modyfikuje tylko dwa niezależne wiersze macierzy.", isCorrect: false }
    ],
    explanation: "Householder zeruje całą kolumnę naraz i wygrywa szybkością na macierzach gęstych (jest ok. 2× szybszy od Givensa). Givens operuje na parze wierszy, zerując po jednym elemencie — dzięki temu świetnie działa na macierzach rzadkich/trójdiagonalnych i bardzo dobrze się zrównolegla! MGS ma dokładnie TEN SAM koszt obliczeniowy co klasyczny GS (zmienia tylko kolejność ortogonalizacji)."
  },
  {
    category: "Pytania autorskie",
    source: "Układy liniowe i rozkłady LU/QR",
    text: "Czy rozkład $QR$ rzeczywistej macierzy kwadratowej $A_{n \\times n}$ jest jednoznaczny? Zaznacz wszystkie prawdziwe stwierdzenia:",
    options: [
      { text: "Jednoznaczność rozkładu $QR$ dla nieosobliwej macierzy rzeczywistej uzyskuje się przez wymuszenie $r_{ii} > 0$ na przekątnej $R$.", isCorrect: true },
      { text: "Rozkład $QR$ nieosobliwej macierzy ma zawsze tylko jedną parę $(Q, R)$ bez dodatkowych warunków.", isCorrect: false },
      { text: "Dla nieosobliwej macierzy istnieje $n!$ par $(Q, R)$ z permutacji kolumn macierzy $Q$.", isCorrect: false },
      { text: "Dla macierzy osobliwej liczba par $(Q, R)$ jest skończona i równa co najwyżej $2^n$.", isCorrect: false },
      { text: "Zmiana znaku pierwszej kolumny $Q$ bez zmian w $R$ zachowuje równość $A = QR$.", isCorrect: false }
    ],
    explanation: "Z Wykładu 4 (slajd 48): dla rzeczywistej macierzy pełnego rzędu można wstawić macierz znaków $D = \\operatorname{diag}(\\pm 1)$: $A = (QD)(DR)$, co daje dokładnie $2^n$ par (nie $n!$ i nie $1$!). Narzucenie dodatniej przekątnej $r_{ii} > 0$ czyni rozkład jednoznacznym. Przy niepełnym rzędzie (osobliwej $A$) istnieje NIESKOŃCZENIE wiele par $(Q, R)$. Zmiana znaku w $Q$ bez kompensacji w $R$ psuje równość $A = QR$."
  },
  {
    category: "Pytania autorskie",
    source: "Układy liniowe i rozkłady LU/QR",
    text: "Rozważmy iteracyjne metody rozwiązywania układu $Ax = b$: Jacobiego, Gaussa-Seidela i SOR (z parametrem $\\omega$). Które stwierdzenia są prawdziwe?",
    options: [
      { text: "Gauss-Seidel natychmiast wykorzystuje już wyznaczone w bieżącej iteracji składowe $x_1^{(k+1)}, \\dots, x_{i-1}^{(k+1)}$.", isCorrect: true },
      { text: "Ścisła dominacja przekątniowa macierzy $A$ jest warunkiem wystarczającym zbieżności metody Jacobiego i Gaussa-Seidela.", isCorrect: true },
      { text: "Metoda SOR dla $\\omega = 1$ redukuje się dokładnie do metody Gaussa-Seidela.", isCorrect: true },
      { text: "Brak dominacji przekątniowej gwarantuje rozbieżność zarówno metody Jacobiego, jak i Gaussa-Seidela.", isCorrect: false },
      { text: "Metoda Gaussa-Seidela wymaga przechowywania dwóch pełnych kopii wektora $x$ w pamięci, inaczej niż metoda Jacobiego.", isCorrect: false }
    ],
    explanation: "Gauss-Seidel aktualizuje wektor „w miejscu” (to Jacobi wymaga dwóch kopii wektora $x^{(k)}$ i $x^{(k+1)}$!). Ścisła dominacja przekątniowa jest warunkiem WYSTARCZAJĄCYM, ale nie koniecznym (np. dla symetrycznej dodatnio określonej macierzy Gauss-Seidel zbiega bez dominacji). Dla $\\omega = 1$ metoda SOR to dokładnie Gauss-Seidel."
  },
  {
    category: "Pytania autorskie",
    source: "Układy liniowe i rozkłady LU/QR",
    text: "Rozważmy macierz odbicia Householdera $H = I - 2 u u^T$, gdzie $u \\in \\mathbb{R}^n$ spełnia $\\|u\\|_2 = 1$. Jakie własności ma macierz $H$?",
    options: [
      { text: "Jest jednocześnie symetryczna ($H^T = H$) oraz ortogonalna ($H^T H = I$).", isCorrect: true },
      { text: "Jest swoją własną odwrotnością: $H^2 = I$, czyli $H^{-1} = H$.", isCorrect: true },
      { text: "Mnożenie $Hx = x - 2u(u^T x)$ pozwala uniknąć jawnego budowania gęstej macierzy $H$.", isCorrect: true },
      { text: "Jej wyznacznik wynosi dokładnie $-1$, a wskaźnik uwarunkowania $\\kappa_2(H) = 1$.", isCorrect: true },
      { text: "Jest zawsze macierzą trójkątną górną o wskaźniku uwarunkowania rosnącym liniowo wraz z rozmiarem macierzy $n$ i liczbą zerowanych kolumn.", isCorrect: false }
    ],
    explanation: "Macierz odbicia lustrzanego względem hiperpłaszczyzny prostopadłej do $u$ spełnia $Hu = -u$ oraz $Hv = v$ dla $v \\perp u$ (stąd wartości własne to jedno $-1$ i $n-1$ jedynek, czyli $\\det(H) = -1$). Jest symetryczna, ortogonalna ($\\kappa_2(H)=1$) i inwolutywna ($H^2 = I$). W praktyce nigdy nie formuje się pełnej macierzy $H$, tylko stosuje wzór $x - 2(u^T x)u$ w czasie $O(n)$."
  },

  // --- E. Interpolacja i aproksymacja OLS/TLS (5 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Interpolacja i splajny",
    text: "Rozważmy sześcienną funkcję sklejaną (cubic spline) $S(x)$ interpolującą $n+1$ węzłów $x_0 < x_1 < \\dots < x_n$ ($n$ podprzedziałów). Zaznacz wszystkie prawdziwe zdania:",
    options: [
      { text: "Na każdym podprzedziale $S_i(x)$ jest wielomianem stopnia $\\le 3$, co daje $4n$ nieznanych współczynników.", isCorrect: true },
      { text: "Zgodność w węzłach oraz ciągłość $S'$ i $S''$ w węzłach wewnętrznych dają $4n - 2$ równań, więc brakuje $2$ warunków brzegowych.", isCorrect: true },
      { text: "Układ równań dla naturalnego splajnu ($S''(x_0) = S''(x_n) = 0$) jest trójdiagonalny i diagonalnie dominujący.", isCorrect: true },
      { text: "Warunek brzegowy „not-a-knot” wymusza zerowanie się pierwszych pochodnych funkcji sklejanej na obu końcach przedziału interpolacji.", isCorrect: false },
      { text: "Zwiększanie liczby równoodległych węzłów w sześciennej interpolacji sklejanej wywołuje silny efekt Rungego, identyczny jak dla pojedynczego wielomianu Lagrange'a wysokiego stopnia.", isCorrect: false }
    ],
    explanation: "Splajny sześcienne są odporne na efekt Rungego. Mają $4n$ niewiadomych i $4n - 2$ równań ciągłości/zgodności, więc wymagają 2 warunków brzegowych (np. naturalny: $S''=0$, zamknięty: zadane $S'$, not-a-knot: ciągłość $S'''$ w $x_1$ i $x_{n-1}$). Układ naturalnego splajnu jest trójdiagonalny i ściśle diagonalnie dominujący — rozwiązuje się w czasie $O(n)$!"
  },
  {
    category: "Pytania autorskie",
    source: "Aproksymacja OLS i TLS",
    text: "W zadaniu z Wykładu 5 dla zbioru pomiarów wzrostu $h$ (w metrach) i masy ciała $m$ (w kilogramach) dopasowano metodą OLS dwie proste: $m = f(h) = a_0 + a_1 h$ oraz $h = g(m) = b_0 + b_1 m$. Wybierz zdania prawdziwe:",
    options: [
      { text: "Funkcja $g(m)$ nie jest w ogólnym przypadku dokładną funkcją odwrotną do $f(h)$, bo minimalizuje błędy wzdłuż innej osi.", isCorrect: true },
      { text: "Aby sensownie zastosować metodę TLS (odległości prostopadłe), należy najpierw przeskalować/ustandaryzować $h$ i $m$ z uwagi na różne jednostki.", isCorrect: true },
      { text: "Powtórzenie punktu $(h_k, m_k)$ dziesięć razy nie wpływa na położenie prostej OLS.", isCorrect: false },
      { text: "Dopasowanie $m = a_0 + a_1 h + a_2 h^2$ wymaga optymalizacji nieliniowej, bo mamy $h^2$.", isCorrect: false },
      { text: "Proste $f(h)$ i $g^{-1}(h)$ pokrywają się zawsze dla parzystej liczby pomiarów $N$.", isCorrect: false }
    ],
    explanation: "OLS minimalizuje pionowe reszty dla $m(h)$ albo poziome dla $h(m)$ — obie proste pokrywają się dopiero wtedy, gdy wszystkie punkty leżą dokładnie na jednej prostej ($|r|=1$). W TLS prostopadłość zależy od skali osi, więc różne jednostki (m vs kg) wymagają standaryzacji. Powtórzenie punktu 10× zwiększa jego wagę 10-krotnie, a wielomian $a_0 + a_1 h + a_2 h^2$ jest nadal aproksymacją LINIOWĄ względem parametrów $a_i$."
  },
  {
    category: "Pytania autorskie",
    source: "Aproksymacja OLS i TLS",
    text: "Rozważmy układ równań z prostokątną macierzą $A_{m \\times n}$ o liniowo niezależnych wierszach/kolumnach. Porównaj przypadki $m < n$ oraz $m > n$:",
    options: [
      { text: "Dla $m < n$ (układ podokreślony) istnieje nieskończenie wiele rozwiązań — można wybrać to o minimalnej normie $\\|x\\|_2$.", isCorrect: true },
      { text: "Dla $m > n$ (układ nadokreślony) układ bywa sprzeczny, więc szuka się wektora minimalizującego $\\|Ax - b\\|_2$.", isCorrect: true },
      { text: "W zadaniach aproksymacji na podstawie wielu pomiarów mamy zwykle układ nadokreślony ($m > n$).", isCorrect: true },
      { text: "Macierz pseudoodwrotna Moore'a-Penrose'a $A^+$ istnieje wyłącznie dla układów nadokreślonych ($m > n$) i nie daje się zdefiniować dla układów podokreślonych ($m < n$).", isCorrect: false },
      { text: "Dla układu podokreślonego ($m < n$) macierz $A^T A$ jest zawsze nieosobliwa i pozwala bezpośrednio wyznaczyć jedyne rozwiązanie ze wzoru $x = (A^T A)^{-1} A^T b$.", isCorrect: false }
    ],
    explanation: "Dla $m < n$ jest mniej równań niż niewiadomych (nieskończenie wiele rozwiązań; macierz $A^T A$ rozmiaru $n \\times n$ ma rząd $\\le m < n$, więc jest OSOBLIWA! Rozwiązanie minimalnej normy daje $A^+ b = A^T (A A^T)^{-1} b$). Dla $m > n$ mamy typowy układ nadokreślony (aproksymacja). Pseudoodwrotność $A^+$ istnieje dla KAŻDEJ macierzy (przez SVD)."
  },
  {
    category: "Pytania autorskie",
    source: "Interpolacja i aproksymacja",
    text: "Porównaj ekstrapolację, interpolację oraz aproksymację na podstawie doświadczeń z wykładów i laboratoriów (dobór stopnia wielomianu na zbiorze uczącym i testowym). Zaznacz zdania prawdziwe:",
    options: [
      { text: "Ekstrapolacja poza zakres danych jest zwykle znacznie bardziej wrażliwa na wybór modelu niż interpolacja.", isCorrect: true },
      { text: "Podział na zbiór uczący i testowy pozwala wykryć moment przeuczenia (overfitting), gdy rośnie błąd generalizacji.", isCorrect: true },
      { text: "Zerowy błąd RMSE na zbiorze uczącym gwarantuje zawsze, że błąd RMSE na zbiorze testowym oraz przy ekstrapolacji również będzie bliski zera.", isCorrect: false },
      { text: "Interpolacja wielomianowa wysokiego stopnia jest bezpieczniejszym narzędziem do przewidywania trendów z zaszumionych danych pomiarowych niż aproksymacja niskiego stopnia.", isCorrect: false },
      { text: "Zwiększanie stopnia wielomianu aproksymującego na ustalonym zbiorze uczącym zawsze zwiększa błąd na zbiorze uczącym, ale zmniejsza błąd na zbiorze testowym.", isCorrect: false }
    ],
    explanation: "Na laboratoriach (lab 6–7) widać, że zwiększanie stopnia wielomianu ZMNIEJSZA błąd treningowy aż do zera (interpolacja), ale dramatycznie POGARSZA błąd testowy i ekstrapolację (przeuczenie / oscylacje). Do zaszumionych danych zawsze wybieramy aproksymację o umiarkowanej złożoności."
  },
  {
    category: "Pytania autorskie",
    source: "Interpolacja i aproksymacja",
    text: "Chcemy zinterpolować $n$ punktów $(x_0, y_0), \\dots, (x_{n-1}, y_{n-1})$ funkcją $\\Phi(x) = \\sum_{i=0}^{n-1} a_i \\varphi_i(x)$ o zadanych funkcjach bazowych $\\varphi_i$. Wybierz prawdziwe stwierdzenia:",
    options: [
      { text: "Funkcje bazowe $\\varphi_i(x)$ mogą być nieliniowe względem $x$ (np. $\\sin(ix)$, $e^{-ix}$), a układ wyznaczający $a_i$ pozostaje układem równań liniowych.", isCorrect: true },
      { text: "Dla bazy potęgowej $\\varphi_i(x) = x^i$ otrzymujemy macierz Vandermonde'a, której wskaźnik uwarunkowania rośnie bardzo szybko wraz z $n$.", isCorrect: true },
      { text: "Błąd interpolacji Lagrange'a $f(x) - L_n(x)$ osiąga swoje największe wartości dokładnie w węzłach interpolacji $x_i$.", isCorrect: false },
      { text: "Gdy funkcje bazowe $\\varphi_i$ są liniowo zależne, macierz układu ma pełny rząd i gwarantuje jednoznaczność $a_i$.", isCorrect: false },
      { text: "Jeśli punkty pochodzą z wielomianu stopnia $3$, a mamy $10$ węzłów, to wielomian interpolacyjny stopnia $\\le 9$ nie odtworzy go dokładnie.", isCorrect: false }
    ],
    explanation: "Układ na współczynniki $a_i$ jest liniowy niezależnie od postaci funkcji $\\varphi_i(x)$. Baza potęgowa daje źle uwarunkowaną macierz Vandermonde'a. W samych węzłach błąd interpolacji wynosi dokładnie $0$, liniowo zależna baza psuje jednoznaczność, a wielomian Lagrange'a stopnia $\\le 9$ (jedyny!) dokładnie odtworzy każdy wielomian stopnia $\\le 9$ (więc i stopnia $3$)."
  },

  // --- F. SVD, PCA, normy i pseudoodwrotność (4 pytania) ---
  {
    category: "Pytania autorskie",
    source: "Rozkład SVD i zastosowania",
    text: "Porównaj pełny rozkład SVD, Thin SVD oraz Compact SVD dla macierzy $A_{m \\times n}$ o rzędzie $r < \\min(m, n)$. Zaznacz prawdziwe zdania:",
    options: [
      { text: "W Thin SVD ($k = \\min(m, n)$) odrzuca się zera wynikające wyłącznie z prostokątności ($m \\ne n$).", isCorrect: true },
      { text: "W Compact SVD ($r = \\operatorname{rank}(A)$) usuwa się wszystkie zerowe wartości osobliwe bez utraty informacji o $A$.", isCorrect: true },
      { text: "Compact SVD jest zawsze kompresją stratną, bo usuwa zerowe wartości osobliwe.", isCorrect: false },
      { text: "Rozkład SVD istnieje tylko dla macierzy nieosobliwych lub o pełnym rzędzie kolumnowym.", isCorrect: false },
      { text: "W pełnym SVD macierze $U$ i $V$ mają wymiary $m \\times r$ oraz $n \\times r$.", isCorrect: false }
    ],
    explanation: "SVD istnieje dla KAŻDEJ macierzy. W pełnym SVD macierze $U_{m \\times m}$ i $V_{n \\times n}$ są kwadratowe i ortogonalne; Thin SVD redukuje wymiar do $k = \\min(m, n)$; Compact SVD usuwa wszystkie $\\sigma_i = 0$ (co NIE zmienia iloczynu $\\sum \\sigma_i u_i v_i^T$, więc rekonstrukcja jest bezstratna!). Stratna kompresja (Truncated SVD) zaczyna się dopiero dla $k < r$."
  },
  {
    category: "Pytania autorskie",
    source: "Rozkład SVD i zastosowania",
    text: "Które z poniższych związków pomiędzy rozkładem SVD macierzy $A = U \\Sigma V^T$ a normami macierzowymi i pseudoodwrotnością Moore'a-Penrose'a są prawdziwe?",
    options: [
      { text: "Norma spektralna macierzy $A$ wynosi $\\|A\\|_2 = \\sigma_1$ (największa wartość szczególna).", isCorrect: true },
      { text: "Norma Frobeniusa wyraża się przez wartości szczególne jako $\\|A\\|_F = \\sqrt{\\sum \\sigma_i^2}$.", isCorrect: true },
      { text: "Macierz pseudoodwrotna wynosi $A^+ = V \\Sigma^+ U^T$, gdzie $\\Sigma^+$ powstaje przez transpozycję $\\Sigma$ i odwrócenie niezerowych $\\sigma_i$.", isCorrect: true },
      { text: "Wskaźnik uwarunkowania macierzy nieosobliwej wynosi $\\kappa_2(A) = \\sigma_{\\min} / \\sigma_{\\max}$.", isCorrect: false },
      { text: "Wyznaczanie $A^+$ przez SVD jest mniej stabilne niż obliczanie $(A^T A)^{-1} A^T$, ale za to szybsze.", isCorrect: false }
    ],
    explanation: "Mamy $\\|A\\|_2 = \\sigma_{\\max}$, $\\|A\\|_F = \\sqrt{\\sum \\sigma_i^2}$ oraz $A^+ = V \\Sigma^+ U^T$. Pułapki: wskaźnik uwarunkowania to $\\kappa_2(A) = \\sigma_{\\max} / \\sigma_{\\min} \\ge 1$ (odwrócony ułamek!), a SVD jest wolniejsze niż równania normalne, lecz ZNACZNIE stabilniejsze numerycznie."
  },
  {
    category: "Pytania autorskie",
    source: "Rozkład SVD i zastosowania",
    text: "Analiza głównych składowych (PCA) oraz filtracja szumu obrazu za pomocą rozkładu SVD. Zaznacz zdania prawdziwe:",
    options: [
      { text: "Dla wycentrowanej macierzy danych kolumny $V$ wyznaczają ortonormalne kierunki największej wariancji.", isCorrect: true },
      { text: "Kwadrat wartości osobliwej $\\sigma_i^2$ jest proporcjonalny do wariancji wzdłuż $i$-tej głównej składowej.", isCorrect: true },
      { text: "Odszumianie przez SVD zeruje najmniejsze wartości osobliwe i rekonstruuje $\\bar{A} = U_k \\Sigma_k V_k^T$.", isCorrect: true },
      { text: "Główne składowe otrzymane z PCA są wzajemnie silnie skorelowane, co pozwala odtworzyć wszystkie zależności liniowe między oryginalnymi kolumnami bez utraty wymiaru.", isCorrect: false },
      { text: "Z twierdzenia Eckarta-Younga-Mirskiego obcięte SVD daje optymalną aproksymację rzędu $k$ w normie Frobeniusa i spektralnej.", isCorrect: true }
    ],
    explanation: "Po wycentrowaniu danych kolumny $V$ są wzajemnie ortogonalne i NIESKORELOWANE (dlatego redukują redundancję!), a $\\sigma_i^2$ odpowiada wariancji wzdłuż $i$-tej składowej. Z twierdzenia Eckarta-Younga-Mirskiego obcięte SVD daje najlepsze przybliżenie macierzy rzędu $k$."
  },
  {
    category: "Pytania autorskie",
    source: "Rozkład SVD i zastosowania",
    text: "Mamy niezerową macierz kwadratową $A_{n \\times n}$. Zaznacz wszystkie prawdziwe stwierdzenia o relacji jej wartości własnych $\\lambda_i$ i wartości szczególnych $\\sigma_i$:",
    options: [
      { text: "Dla macierzy symetrycznej jej wartości szczególne są równe modułom wartości własnych: $\\sigma_i = |\\lambda_i|$.", isCorrect: true },
      { text: "Iloczyn wszystkich wartości szczególnych równa się modułowi wyznacznika: $\\prod \\sigma_i = |\\det(A)|$.", isCorrect: true },
      { text: "Dla każdej macierzy kwadratowej (też niesymetrycznej) zachodzi $\\sigma_i = |\\lambda_i|$.", isCorrect: false },
      { text: "Jeśli wszystkie wartości własne $A$ wynoszą $0$, to wszystkie $\\sigma_i$ też wynoszą $0$.", isCorrect: false },
      { text: "Każdy wektor własny jest automatycznie lewym i prawym wektorem osobliwym.", isCorrect: false }
    ],
    explanation: "Dla symetrycznej macierzy zachodzi $\\sigma_i = |\\lambda_i|$ (i wektory własne są osobliwymi). Dla ogólnej macierzy kwadratowej zachodzi zawsze $\\prod \\sigma_i = |\\det(A)|$, ale $\\sigma_i$ może się całkowicie różnić od $|\\lambda_i|$! Kontrprzykład: $\\begin{bmatrix} 0 & 5 \\\\ 0 & 0 \\end{bmatrix}$ ma wszystkie $\\lambda_i = 0$, a mimo to $\\sigma_1 = 5$!"
  },

  // --- G. Optymalizacja (5 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Optymalizacja",
    text: "Porównaj problem optymalizacji wypukłej (convex) z problemem niewypukłym (non-convex). Wybierz wszystkie poprawne stwierdzenia:",
    options: [
      { text: "W problemie wypukłym każde minimum lokalne jest jednocześnie minimum globalnym.", isCorrect: true },
      { text: "Regresja liniowa OLS jest problemem wypukłym, natomiast uczenie głębokich sieci neuronowych jest niewypukłe.", isCorrect: true },
      { text: "W problemie niewypukłym spełnienie warunku $\\nabla f(x^*) = 0$ stanowi warunek wystarczający do stwierdzenia, że punkt $x^*$ jest minimum globalnym funkcji celu.", isCorrect: false },
      { text: "Metod gradientowych nie można w ogóle stosować do problemów niewypukłych, ponieważ funkcje niewypukłe nigdy nie są różniczkowalne.", isCorrect: false },
      { text: "Dla gładkiej funkcji bez ograniczeń samo zerowanie się gradientu $\\nabla f(x^*) = 0$ wyklucza istnienie w $x^*$ punktu siodłowego lub maksimum lokalnego.", isCorrect: false }
    ],
    explanation: "W optymalizacji wypukłej minimum lokalne = globalne (np. OLS). W problemach niewypukłych (jak głębokie sieci neuronowe) metody gradientowe są powszechnie używane, ale $\\nabla f(x^*) = 0$ jest tylko warunkiem koniecznym — może oznaczać minimum lokalne, maksimum lub punkt siodłowy (do rozstrzygnięcia potrzebny jest m.in. hesjan)."
  },
  {
    category: "Pytania autorskie",
    source: "Optymalizacja",
    text: "Porównaj metodę gradientu prostego (gradient descent), metodę najszybszego spadku (steepest descent) oraz metodę gradientów sprzężonych (conjugate gradient):",
    options: [
      { text: "W metodzie najszybszego spadku dobór optymalnego kroku $\\alpha_k$ sprawia, że kolejne kierunki są prostopadłe („zygzak”).", isCorrect: true },
      { text: "Metoda gradientów sprzężonych dobiera kierunki $H$-sprzężone, dzięki czemu nowy krok nie psuje minimalizacji wzdłuż poprzednich.", isCorrect: true },
      { text: "Pojedyncza iteracja gradientu prostego ze stałym krokiem jest tańsza niż w metodzie najszybszego spadku.", isCorrect: true },
      { text: "Metoda gradientów sprzężonych wymaga obliczania i odwracania pełnego hesjanu w każdym kroku ($O(n^2)$ pamięci).", isCorrect: false },
      { text: "W wąskiej, źle uwarunkowanej dolinie metoda najszybszego spadku zbiega zawsze w dokładnie dwóch iteracjach.", isCorrect: false }
    ],
    explanation: "Najszybszy spadek optymalizuje długość kroku $\\alpha_k$ w każdym kroku, co powoduje prostopadłość kolejnych kierunków i wolny „zygzak” w wąskich dolinach. Gradienty sprzężone usuwają ten problem, osiągając minimum formy kwadratowej w $\\le n$ krokach przy pamięci $O(n)$ (bez przechowywania i odwracania hesjanu!)."
  },
  {
    category: "Pytania autorskie",
    source: "Optymalizacja",
    text: "Rozważmy popularne optymalizatory pierwszego rzędu w uczeniu maszynowym: SGD, Momentum, Nesterov, AdaGrad, RMSProp i Adam. Zaznacz wszystkie poprawne opisy:",
    options: [
      { text: "Szum stochastyczny z próbkowania mini-batchy w SGD pomaga czasem wydostać się z płytkich minimów lokalnych.", isCorrect: true },
      { text: "Wadą AdaGrad jest monotoniczny wzrost sumy kwadratów gradientów, co potrafi przedwcześnie wygasić krok.", isCorrect: true },
      { text: "RMSProp naprawia wygaszanie z AdaGrad, zastępując sumę kwadratów wykładniczą średnią ruchomą.", isCorrect: true },
      { text: "Adam łączy pęd (średnia gradientów) ze skalowaniem jak w RMSProp oraz korektą obciążenia.", isCorrect: true },
      { text: "Metoda z pędem Nesterowa wyznacza w każdym kroku pełną macierz drugich pochodnych (hesjan), aby z wyprzedzeniem przewidzieć przyszłe położenie minimum funkcji straty.", isCorrect: false }
    ],
    explanation: "Wszystkie te optymalizatory są metodami 1. rzędu — Nesterov nie używa hesjanu, lecz liczy zwykły gradient w punkcie „wyprzedzonym” o bieżący pęd ($x_k - \\beta v_k$). Ewolucja pomysłów: SGD $\\to$ Momentum/Nesterov (tłumienie oscylacji) + AdaGrad $\\to$ RMSProp (naprawa wygaszania kroku) $\\to$ Adam (połączenie obu + bias correction)."
  },
  {
    category: "Pytania autorskie",
    source: "Optymalizacja",
    text: "Porównaj metody drugiego rzędu i quasi-Newtonowskie (Newton, BFGS, L-BFGS, Gauss-Newton, Levenberg-Marquardt). Wybierz zdania prawdziwe:",
    options: [
      { text: "L-BFGS redukuje pamięć z $O(n^2)$ do $O(mn)$, przechowując tylko kilka ostatnich wektorów zmian zamiast pełnej macierzy przybliżającej hesjan.", isCorrect: true },
      { text: "Metoda Levenberga-Marquardta płynnie łączy metodę Gaussa-Newtona (małe $\\lambda$) z metodą gradientu prostego (duże $\\lambda$).", isCorrect: true },
      { text: "Metody drugiego rzędu są domyślnym wyborem przy trenowaniu głębokich sieci neuronowych na małych mini-batchach, gdyż hesjan jest odporny na szum.", isCorrect: false },
      { text: "Metoda Gaussa-Newtona wymaga wyznaczania wszystkich drugich pochodnych cząstkowych funkcji celu, inaczej niż klasyczna metoda Newtona.", isCorrect: false },
      { text: "Metoda BFGS ma wyższy koszt pojedynczej iteracji ($O(n^3)$) niż pełna metoda Newtona, ponieważ w każdym kroku odwraca dokładny hesjan.", isCorrect: false }
    ],
    explanation: "BFGS aktualizuje przybliżenie odwrotności hesjanu w koszcie $O(n^2)$ (taniej niż $O(n^3)$ w Newtonie), a L-BFGS obniża jeszcze pamięć do $O(mn)$. Gauss-Newton aproksymuje hesjan przez $J_r^T J_r$ (tylko pierwsze pochodne!), a Levenberg-Marquardt dodaje tłumienie $+\\lambda I$. W deep learningu na mini-batchach hesjan jest zbyt kosztowny i bardzo wrażliwy na szum."
  },
  {
    category: "Pytania autorskie",
    source: "Optymalizacja",
    text: "W testach algorytmów optymalizacji (m.in. na laboratoriach) wykorzystuje się funkcję Rosenbrocka (zakrzywiona dolina bananowa) oraz funkcję Rastrigina (wiele minimów lokalnych jak wytłoczka na jajka). Które stwierdzenie jest prawdziwe?",
    options: [
      { text: "Funkcja Rastrigina testuje wielomodalność — deterministyczne metody lokalne z losowego startu zazwyczaj utkną w minimum lokalnym.", isCorrect: true },
      { text: "Funkcja Rosenbrocka ma okresowo rozmieszczone minima lokalne (test wielomodalności).", isCorrect: false },
      { text: "Metody bezgradientowe (Nelder-Mead) skalują się lepiej niż gradientowe do milionów zmiennych.", isCorrect: false },
      { text: "Metoda Newtona na funkcji Rastrigina znajduje minimum globalne w jednej iteracji.", isCorrect: false },
      { text: "Na funkcji Rosenbrocka najszybszy spadek jest szybszy niż metody drugiego rzędu.", isCorrect: false }
    ],
    explanation: "Rosenbrock ma tylko JEDNO minimum globalne (nie jest wielomodalny!), ale leży ono w wąskiej, zakrzywionej, źle uwarunkowanej dolinie, gdzie najszybszy spadek grzęźnie w zygzakowaniu. Rastrigin jest silnie wielomodalny — każda metoda lokalna (w tym Newton!) utknie w pobliskiej dolince. Metody bezgradientowe (Nelder-Mead) sprawdzają się tylko w małej liczbie wymiarów."
  },

  // --- H. Całkowanie i różniczkowanie numeryczne (5 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Całkowanie numeryczne",
    text: "Zaznacz prawdziwe stwierdzenia dotyczące rzędu dokładności kwadratur Newtona-Cotesa (najwyższy stopień $p$ wielomianu całkowanego dokładnie):",
    options: [
      { text: "Wzór punktu środkowego ($1$ węzeł) ma rząd $p = 1$, bo błędy po obu stronach środka wzajemnie się znoszą.", isCorrect: true },
      { text: "Prosty wzór trapezów ($2$ węzły) ma również rząd $p = 1$, lecz jego błąd główny jest dwukrotnie większy niż w punkcie środkowym.", isCorrect: true },
      { text: "Kwadratura Simpsona opiera się na paraboli ($3$ węzły), ale dzięki symetrii osiąga rząd $p = 3$ (dokładna dla wielomianów st. 3).", isCorrect: true },
      { text: "Podnoszenie stopnia pojedynczej kwadratury Newtona-Cotesa ($n \\to \\infty$) na równoodległych węzłach gwarantuje zawsze mniejszy błąd.", isCorrect: false },
      { text: "Kwadratura otwarta wykorzystuje końce przedziału $[a, b]$, a zamknięta wyłącznie punkty wewnętrzne $(a, b)$.", isCorrect: false }
    ],
    explanation: "Symetria daje „bonus +1” dla parzystych $n$: punkt środkowy ma rząd $1$ (błąd $\\frac{(b-a)^3}{24}f''$, 2× mniejszy niż trapezy $-\\frac{(b-a)^3}{12}f''$!), a Simpson ma rząd $3$. Dla dużych $n$ pojedyncza kwadratura Newtona-Cotesa zawodzi (efekt Rungego i ujemne wagi). Zamknięta korzysta z końców przedziału, otwarta nie."
  },
  {
    category: "Pytania autorskie",
    source: "Całkowanie numeryczne",
    text: "Porównaj kwadratury Gaussa (np. Gaussa-Legendre'a), metodę Romberga oraz całkowanie Monte Carlo. Zaznacz zdania prawdziwe:",
    options: [
      { text: "Kwadratura Gaussa na $n+1$ węzłach osiąga rząd $p = 2n + 1$, bo dobiera optymalnie wagi i położenia węzłów.", isCorrect: true },
      { text: "Kwadratur Gaussa nie da się użyć wprost, gdy mamy jedynie pomiary w z góry zadanych równoodległych punktach.", isCorrect: true },
      { text: "Metoda Romberga łączy złożony wzór trapezów z ekstrapolacją Richardsona w celu podnoszenia dokładności.", isCorrect: true },
      { text: "Monte Carlo wygrywa dla całek wielowymiarowych, bo omija przekleństwo wymiarowości kwadratur siatkowych.", isCorrect: true },
      { text: "Dla całki jednowymiarowej z gładkiej funkcji metoda Monte Carlo zbiega znacznie szybciej niż kwadratura Gaussa czy złożony wzór Simpsona, osiągając błąd wykładniczy.", isCorrect: false }
    ],
    explanation: "Kwadratura Gaussa osiąga maksymalny rząd $2n+1$ na $n+1$ węzłach, ale wymaga wyznaczania $f(x)$ w konkretnych (zwykle niewymiernych) węzłach. W 1D Monte Carlo zbiega bardzo wolno ($O(1/\\sqrt{N})$), lecz tempo to NIE zależy od wymiaru $d$ — dlatego wygrywa w wysokich wymiarach, gdzie siatki $m^d$ wybuchają."
  },
  {
    category: "Pytania autorskie",
    source: "Różniczkowanie numeryczne",
    text: "Porównaj trzypunktowe formuły różniczkowania rzędu $p = 2$: centralną $\\frac{f(x_0+h) - f(x_0-h)}{2h}$ oraz progresywną $\\frac{-3f(x_0) + 4f(x_0+h) - f(x_0+2h)}{2h}$. Wybierz prawdziwe stwierdzenia:",
    options: [
      { text: "Formuła centralna nie liczy $f(x_0)$, więc jej koszt jest o $1/3$ mniejszy niż formuły progresywnej.", isCorrect: true },
      { text: "Główny błąd obcięcia formuły centralnej jest dwukrotnie mniejszy niż w formule progresywnej.", isCorrect: true },
      { text: "Formuła centralna eliminuje błąd zaokrągleń, więc można w niej brać $h = 10^{-16}$.", isCorrect: false },
      { text: "Formuła centralna jest rzędu $p = 1$, a trzypunktowa progresywna rzędu $p = 3$.", isCorrect: false },
      { text: "Formuła progresywna jest zbędna, bo na brzegach dziedziny zawsze wolno wyliczyć $f(x_0 - h)$.", isCorrect: false }
    ],
    explanation: "Z Wykładu 8 (slajd 17): obie formuły są rzędu $p=2$, ale centralna wymaga tylko 2 wywołań $f$ (o $1/3$ taniej) i ma 2× mniejszy błąd obcięcia ($\\frac{h^2}{6}|f'''|$ vs $\\frac{h^2}{3}|f'''|$). Nadal jednak odejmuje bliskie liczby, więc dla $h = 10^{-16}$ dominuje błąd zaokrągleń! Formuła progresywna/regresywna pozostaje niezbędna na brzegach dziedziny."
  },
  {
    category: "Pytania autorskie",
    source: "Różniczkowanie automatyczne",
    text: "Rozważmy różniczkowanie automatyczne (AD) dla funkcji $f: \\mathbb{R}^n \\to \\mathbb{R}^m$ w wariancie w przód (forward mode) oraz wstecz (reverse mode). Wybierz zdania prawdziwe:",
    options: [
      { text: "Przejście w przód daje jedną kolumnę macierzy Jacobiego, więc wygrywa, gdy $m \\gg n$ (mało wejść, dużo wyjść).", isCorrect: true },
      { text: "Przejście wstecz daje jeden wiersz macierzy Jacobiego (pełny gradient funkcji skalarnej), więc dominuje dla $n \\gg m$.", isCorrect: true },
      { text: "Wariant wstecz wymaga zapamiętania wartości pośrednich z przejścia w przód, co zwiększa zużycie pamięci.", isCorrect: true },
      { text: "Różniczkowanie automatyczne wprowadza błąd obcięcia rzędu $O(h)$, podobnie jak dwupunktowe ilorazy różnicowe.", isCorrect: false },
      { text: "Dla dowolnej formuły matematycznej istnieje zawsze dokładnie jeden unikalny graf obliczeniowy.", isCorrect: false }
    ],
    explanation: "Wykład 8 (slajdy 32, 38–40): AD stosuje regułę łańcuchową z dokładnością maszynową (bez błędu obcięcia!). Forward mode potrzebuje $n$ przejść (świetny dla $m \\gg n$), reverse mode $m$ przejść (świetny dla $n \\gg m$, np. backpropagation w sieciach neuronowych!), kosztem zapamiętania wartości pośrednich z forward passu. Jedną formułę można zapisać wieloma różnymi grafami obliczeniowymi."
  },
  {
    category: "Pytania autorskie",
    source: "Różniczkowanie numeryczne i AD",
    text: "Porównaj iloraz z krokiem zespolonym $f'(x_0) \\approx \\frac{\\operatorname{Im}(f(x_0 + ih))}{h}$ z liczbami dualnymi $z = v + \\epsilon v'$ ($\\epsilon^2 = 0, \\epsilon \\ne 0$). Zaznacz wszystkie poprawne stwierdzenia:",
    options: [
      { text: "W kroku zespolonym nie ma odejmowania bliskich wartości, co usuwa katastrofalną utratę cyfr przy małym $h$.", isCorrect: true },
      { text: "Krok zespolony wymaga funkcji holomorficznej i kodu obsługującego arytmetykę liczb zespolonych.", isCorrect: true },
      { text: "Dla liczb dualnych szereg Taylora $f(a + \\epsilon a') = f(a) + \\epsilon a' f'(a)$ ucina się dokładnie po wyrazie liniowym.", isCorrect: true },
      { text: "Mnożenie liczb dualnych $(a, a') \\cdot (b, b') = (ab, ab' + a'b)$ realizuje regułę pochodnej iloczynu.", isCorrect: true },
      { text: "Liczby dualne są algebraicznie identyczne z liczbami zespolonymi, ponieważ w obu strukturach jednostka $\\epsilon$ spełnia identyczną tożsamość $\\epsilon^2 = -1$ zamiast $\\epsilon^2 = 0$.", isCorrect: false }
    ],
    explanation: "Krok zespolony omija odejmowanie (stąd świetna dokładność dla małych $h$), ale wymaga analityczności funkcji i wsparcia dla liczb zespolonych. Liczby dualne opierają się na warunku $\\epsilon^2 = 0$ (nie $-1$!), dzięki czemu ich arytmetyka dokładnie realizuje różniczkowanie automatyczne w przód."
  },

  // --- I. Dodatkowe: wartości własne, algorytm QR, Kryłow, Jacobi (10 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Rozważmy iterację podprzestrzenną (jednoczesną metodę potęgową dla $k$ wektorów: $Z_m = A Q_{m-1}$, a następnie ortogonalizacja $Z_m = Q_m R_m$). Które stwierdzenia są prawdziwe?",
    options: [
      { text: "Ortogonalizacja QR w każdym kroku zapobiega zapadaniu się wszystkich $k$ wektorów do jednego kierunku dominującego $v_1$.", isCorrect: true },
      { text: "Dla $k = n$ (pełna macierz kwadratowa $Q_0 = I$) iteracja podprzestrzenna generuje dokładnie te same podprzestrzenie co klasyczny algorytm QR.", isCorrect: true },
      { text: "Bez kroku ortogonalizacji wszystkie losowe kolumny macierzy $Z_m$ dążyłyby niezależnie do $k$ wzajemnie prostopadłych wektorów własnych.", isCorrect: false },
      { text: "Iteracja podprzestrzenna wyznacza wyłącznie najmniejsze co do modułu wartości własne bez użycia odwrotności $A^{-1}$.", isCorrect: false },
      { text: "W iteracji podprzestrzennej dla $k = 2$ nie da się wyznaczyć drugiej wartości własnej, jeśli $\\lambda_2 < 0$.", isCorrect: false }
    ],
    explanation: "To piękna intuicja stojąca za algorytmem QR! Gdybyśmy mnożyli $k$ wektorów przez $A$ bez ortogonalizacji, wszystkie zbiegłyby do tego samego dominującego wektora $v_1$. Dopiero ortogonalizacja QR po każdym mnożeniu zmusza drugą kolumnę, by szukała $v_2$, trzecią $v_3$ itd. — a dla $k=n$ jest to matematycznie równoważne algorytmowi QR!"
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Metoda Jacobiego wyznaczania wartości własnych symetrycznej macierzy $A$ polega na iteracyjnym zerowaniu elementów pozaprzekątnych obrotami Givensa $A_{k+1} = G_k^T A_k G_k$. Zaznacz prawdziwe własności:",
    options: [
      { text: "Każdy obrót Givensa zachowuje symetrię macierzy, jej wartości własne oraz normę Frobeniusa.", isCorrect: true },
      { text: "Suma kwadratów elementów pozaprzekątnych maleje w każdym kroku, choć wcześniej wyzerowane elementy mogą znów stać się niezerowe.", isCorrect: true },
      { text: "Raz wyzerowany przez obrót Givensa element pozaprzekątny pozostaje już na zawsze zerem, więc metoda kończy się po dokładnie $n(n-1)/2$ obrotach.", isCorrect: false },
      { text: "Metodę Jacobiego można stosować bez żadnych zmian również do dowolnej macierzy niesymetrycznej o zespolonych wartościach własnych.", isCorrect: false },
      { text: "Iloczyn wszystkich użytych macierzy obrotów $G_0 G_1 \\cdots G_m$ zbiega w kolumnach do ortonormalnych wektorów własnych $A$.", isCorrect: true }
    ],
    explanation: "Metoda Jacobiego działa na macierzach symetrycznych: każdy obrót $G^T A G$ jest podobieństwem ortogonalnym, więc zachowuje $\\|A\\|_F^2 = \\sum a_{ii}^2 + \\sum_{i \\ne j} a_{ij}^2$ i przerzuca masę z elementu $(p,q)$ na przekątną! Choć kolejne obroty psują stare zera, suma kwadratów poza przekątną monotonicznie dąży do zera (w pobliżu rozwiązania wręcz kwadratowo!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "W praktyce dla bardzo dużych macierzy rzadkich (np. $n = 10^6$) do znalezienia kilku skrajnych wartości własnych używa się metod Kryłowa (Lanczosa dla macierzy symetrycznych, Arnoldiego dla ogólnych). Co je wyróżnia?",
    options: [
      { text: "Korzystają z macierzy $A$ wyłącznie poprzez operację mnożenia macierzy przez wektor $Av$.", isCorrect: true },
      { text: "Metoda Lanczosa rzutuje wielką macierz symetryczną na małą macierz trójdiagonalną rozmiaru $m \\times m$ ($m \\ll n$).", isCorrect: true },
      { text: "Podprzestrzeń Kryłowa $\\mathcal{K}_m(A, v) = \\operatorname{span}\\{v, Av, \\dots, A^{m-1}v\\}$ wykorzystuje historię iteracji znacznie efektywniej niż zwykła metoda potęgowa.", isCorrect: true },
      { text: "Metoda Lanczosa wymaga najpierw pełnego gęstego rozkładu LU macierzy $A$, zanim zbuduje podprzestrzeń Kryłowa.", isCorrect: false },
      { text: "W arytmetyce zmiennoprzecinkowej wektory bazowe Lanczosa zachowują zawsze idealną ortogonalność bez potrzeby reortogonalizacji.", isCorrect: false }
    ],
    explanation: "Zwykła metoda potęgowa wyrzuca poprzednie wektory $v, Av, A^2 v, \\dots$ i patrzy tylko na ostatni! Metody Kryłowa (Lanczos/Arnoldi) używają CAŁEJ podprzestrzeni $\\mathcal{K}_m(A, v)$, redukując ogromną macierz rzadką do malutkiej trójdiagonalnej (Lanczos) lub Hessenberga (Arnoldi). W arytmetyce `double` wektory Lanczosa potrafią stopniowo tracić ortogonalność, co wymaga reortogonalizacji."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Jak wrażliwe są wartości własne macierzy $A$ na niewielkie zaburzenie $A + E$ (o normie $\\|E\\|_2 = \\varepsilon$)? Zaznacz wszystkie prawdziwe stwierdzenia:",
    options: [
      { text: "Dla macierzy symetrycznej wartości własne są świetnie uwarunkowane — zaburzenie $\\varepsilon$ przesuwa każdą z nich o co najwyżej $\\varepsilon$.", isCorrect: true },
      { text: "Dla macierzy niesymetrycznej z blokiem Jordana (niediagonalizowalnej) zaburzenie rzędu $\\varepsilon$ może zmienić wartość własną aż o rząd $\\varepsilon^{1/k}$.", isCorrect: true },
      { text: "Wrażliwość wartości własnych dowolnej macierzy diagonalizowalnej $A = V\\Lambda V^{-1}$ jest niezależna od wskaźnika uwarunkowania macierzy wektorów własnych $\\kappa_2(V)$.", isCorrect: false },
      { text: "Dla każdej macierzy kwadratowej błąd wartości własnych nie może nigdy przekroczyć normy zaburzenia $\\|E\\|_2$, niezależnie od jej symetrii.", isCorrect: false },
      { text: "Im wyższy wskaźnik uwarunkowania macierzy wektorów własnych $\\kappa_2(V)$, tym mniejsza wrażliwość wartości własnych na zaburzenia macierzy $A$.", isCorrect: false }
    ],
    explanation: "Z twierdzenia Bauera-Fike'a przesunięcie wartości własnej jest ograniczone przez $\\kappa_2(V)\\|E\\|_2$. Dla macierzy symetrycznej (i ogólniej normalnej) $V$ jest ortogonalna, więc $\\kappa_2(V) = 1$ i wartości własne są znakomicie uwarunkowane! Natomiast dla bloku Jordana (np. $n \\times n$ z jedynkami nad przekątną) wpisanie $\\varepsilon = 10^{-16}$ w lewym dolnym rogu daje wartości własne rzędu $(10^{-16})^{1/n}$ — dla $n=16$ to aż $0.1$!"
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Porównaj wybór przesunięcia Rayleigha ($\\mu_k = a_{nn}^{(k)}$) oraz przesunięcia Wilkinsona (wartość własna dolnego bloku $2 \\times 2$ leżąca bliżej $a_{nn}^{(k)}$) w symetrycznym algorytmie QR. Wybierz zdania prawdziwe:",
    options: [
      { text: "Przesunięcie Rayleigha może zawieść (brak zbieżności) np. dla prostej macierzy symetrycznej $\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$, gdzie $\\mu_k = 0$ nie zmienia macierzy.", isCorrect: true },
      { text: "Przesunięcie Wilkinsona gwarantuje globalną zbieżność symetrycznego algorytmu QR dla każdej symetrycznej macierzy trójdiagonalnej.", isCorrect: true },
      { text: "Przesunięcie Wilkinsona wymaga w każdej iteracji wyznaczenia wszystkich $n$ wartości własnych całej macierzy $A_k$, przez co jest wolniejsze niż metoda potęgowa.", isCorrect: false },
      { text: "Przesunięcie Rayleigha daje wyłącznie zbieżność liniową, gorszą niż w algorytmie QR bez jakichkolwiek przesunięć.", isCorrect: false },
      { text: "W obu strategiach przesunięcie zmienia wartości własne macierzy wynikowej, więc na końcu trzeba je wszystkie ręcznie skorygować.", isCorrect: false }
    ],
    explanation: "Dla $\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$ ostatni element przekątnej to $0$, więc przesunięcie Rayleigha daje $\\mu = 0$ i macierz stoi w miejscu! Przesunięcie Wilkinsona rozwiązuje proste równanie kwadratowe dla małego dolnego bloku $2\\times 2$ (koszt $O(1)$!), wybiera pierwiastek bliższy $a_{nn}$ i gwarantuje globalną zbieżność (zwykle sześcienną!). Przesunięcia NIE zmieniają końcowych wartości własnych dzięki $+\\mu_k I$."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Jak rzeczywisty algorytm QR radzi sobie z niesymetryczną macierzą rzeczywistą $A$, która posiada zespolone sprzężone pary wartości własnych $\\alpha \\pm i\\beta$ ($\\beta \\ne 0$)?",
    options: [
      { text: "Zamiast czysto trójkątnej macierzy zbiega do rzeczywistej postaci Schura z blokami $2 \\times 2$ na przekątnej odpowiadającymi parom $\\alpha \\pm i\\beta$.", isCorrect: true },
      { text: "Stosuje się tzw. podwójne przesunięcie Francisa, które łączy dwa sprzężone przesunięcia zespolone bez opuszczania arytmetyki rzeczywistej.", isCorrect: true },
      { text: "W rzeczywistym algorytmie QR wszystkie zespolone wartości własne są automatycznie odrzucane, a macierz zbiega wyłącznie do wartości rzeczywistych.", isCorrect: false },
      { text: "Wartości własne każdego końcowego bloku $2 \\times 2$ na przekątnej wyznacza się po zbieżności ze zwykłego równania kwadratowego.", isCorrect: true },
      { text: "Macierz o rzeczywistych elementach może posiadać tylko pojedynczą wartość zespoloną bez jej sprzężenia, co wymaga bloków $3 \\times 3$.", isCorrect: false }
    ],
    explanation: "Dla macierzy rzeczywistej zespolone wartości własne występują ZAWSZE w parach sprzężonych $\\alpha \\pm i\\beta$. Rzeczywisty algorytm QR (z podwójnym przesunięciem Francisa, gdzie suma i iloczyn pary sprzężonej są rzeczywiste!) zbiega do rzeczywistej postaci Schura: ma na przekątnej liczby $1\\times 1$ (rzeczywiste $\\lambda$) oraz bloki $2\\times 2$ (z których równaniem kwadratowym odczytujemy pary $\\alpha \\pm i\\beta$)."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Macierz kwadratowa $A$ ma wartość własną $\\lambda \\ne 0$ oraz odpowiadający jej wektor własny $v$. Zaznacz wszystkie prawdziwe stwierdzenia o przekształconych macierzach:",
    options: [
      { text: "Dla macierzy przesuniętej $A - qI$ wartością własną jest $\\lambda - q$ dla tego samego wektora własnego $v$.", isCorrect: true },
      { text: "Dla potęgi $A^k$ ($k \\in \\mathbb{N}$) wartością własną jest $\\lambda^k$ dla tego samego wektora własnego $v$.", isCorrect: true },
      { text: "Dla macierzy odwrotnej $A^{-1}$ (gdy istnieje) wartością własną jest $1/\\lambda$ dla tego samego wektora własnego $v$.", isCorrect: true },
      { text: "Dla macierzy transponowanej $A^T$ zbiór wartości własnych jest identyczny z $A$, ale wektory własne mogą być inne (gdy $A \\ne A^T$).", isCorrect: true },
      { text: "Dodanie macierzy $qI$ do $A$ zmienia zarówno wszystkie wartości własne, jak i obraca każdy wektor własny macierzy $A$ o kąt zależny od $q$.", isCorrect: false }
    ],
    explanation: "Te 4 proste tożsamości to fundament wszystkich metod iteracyjnych dla wartości własnych! Przesunięcie $A - qI$ zachowuje dokładnie te same wektory własne i przesuwa widmo o $-q$; $A^k$ podnosi $\\lambda$ do potęgi $k$ (metoda potęgowa!); $A^{-1}$ odwraca $\\lambda$ na $1/\\lambda$ (odwrotna metoda potęgowa!). Z kolei $\\det(A^T - \\lambda I) = \\det(A - \\lambda I)$, więc $A$ i $A^T$ mają to samo widmo, lecz dla niesymetrycznej $A$ inne wektory własne (lewe vs prawe)."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Załóżmy, że wyznaczyliśmy już bardzo dokładne przybliżenie pewnej prostej wartości własnej $\\tilde{\\lambda}$ macierzy $A$ i chcemy teraz stabilnie obliczyć jej wektor własny $v$. Które podejście jest właściwe?",
    options: [
      { text: "Wykonanie 1–2 kroków odwrotnej metody potęgowej z przesunięciem $q = \\tilde{\\lambda}$ i losowym wektorem startowym (z normalizacją).", isCorrect: true },
      { text: "Rozwiązanie jednorodnego układu $(A - \\tilde{\\lambda} I)v = 0$ zwykłą metodą Cramera z wyznacznikami, co gwarantuje zerowy błąd zaokrągleń.", isCorrect: false },
      { text: "Ponieważ $A - \\tilde{\\lambda} I$ jest niemal osobliwa, nie wolno nigdy używać jej w odwrotnej metodzie potęgowej — trzeba zastąpić $q$ liczbą $0$.", isCorrect: false },
      { text: "Zastosowanie klasycznej metody potęgowej bez przesunięcia bezpośrednio na macierzy $A$, która zbiegnie dokładnie do wektora dla $\\tilde{\\lambda}$.", isCorrect: false },
      { text: "Przyjęcie za wektor własny dowolnej kolumny macierzy $A - \\tilde{\\lambda} I$ bez wykonywania jakichkolwiek dalszych obliczeń.", isCorrect: false }
    ],
    explanation: "Jedynie pierwsza odpowiedź jest poprawna! Odwrotna metoda potęgowa z przesunięciem $q = \\tilde{\\lambda}$ jest standardowym, błyskawicznym i stabilnym sposobem na odzyskanie wektora własnego: mimo że $A - \\tilde{\\lambda}I$ jest prawie osobliwa, rozwiązanie $(A - \\tilde{\\lambda}I)y = x$ wzmacnia kierunek szukanego wektora własnego o czynnik $\\sim 1/(\\lambda - \\tilde{\\lambda})$, więc już po 1–2 iteracjach i normalizacji dostajemy dokładny wektor własny!"
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Rozważmy promień spektralny macierzy kwadratowej $\\rho(A) = \\max_i |\\lambda_i|$. Zaznacz wszystkie prawdziwe stwierdzenia:",
    options: [
      { text: "Ciąg potęg macierzy $A^k$ dąży do macierzy zerowej wtedy i tylko wtedy, gdy $\\rho(A) < 1$.", isCorrect: true },
      { text: "Dla dowolnej indukowanej normy macierzowej zachodzi nierówność $\\rho(A) \\le \\|A\\|$.", isCorrect: true },
      { text: "Promień spektralny $\\rho(A)$ spełnia wszystkie aksjomaty normy macierzowej na przestrzeni wszystkich macierzy kwadratowych.", isCorrect: false },
      { text: "Metoda iteracyjna $x^{(k+1)} = M x^{(k)} + c$ zbiega dla każdego wektora startowego wtedy i tylko wtedy, gdy $\\rho(M) < 1$.", isCorrect: true },
      { text: "Jeśli $\\|A\\|_\\infty > 1$, to ciąg potęg $A^k$ nie może zbiegać do zera, ponieważ przekroczona została norma jednostkowa.", isCorrect: false }
    ],
    explanation: "Warunkiem koniecznym i wystarczającym dla $A^k \\to 0$ (i zbieżności stacjonarnych metod iteracyjnych Jacobiego/Gaussa-Seidela) jest $\\rho(M) < 1$. Zawsze $\\rho(A) \\le \\|A\\|$ dla każdej normy indukowanej, więc $\\|M\\| < 1$ jest warunkiem WYSTARCZAJĄCYM, ale NIE koniecznym (można mieć $\\|M\\|_\\infty = 10$ i $\\rho(M) = 0$!). Promień spektralny NIE jest normą, bo dla niezerowej $\\begin{bmatrix}0 & 1 \\\\ 0 & 0\\end{bmatrix}$ wynosi $0$!"
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Rozważmy twierdzenie spektralne dla rzeczywistej macierzy symetrycznej $A = A^T \\in \\mathbb{R}^{n \\times n}$. Jakie własności gwarantuje ono zawsze?",
    options: [
      { text: "Wszystkie wartości własne macierzy $A$ są liczbami rzeczywistymi.", isCorrect: true },
      { text: "Wektory własne odpowiadające różnym wartościom własnym są zawsze wzajemnie ortogonalne.", isCorrect: true },
      { text: "Macierz $A$ da się zdiagonalizować macierzą ortogonalną: $A = Q \\Lambda Q^T$.", isCorrect: true },
      { text: "Wszystkie wartości własne rzeczywistej macierzy symetrycznej muszą być dodatkowo liczbami nieujemnymi ($\\lambda_i \\ge 0$).", isCorrect: false },
      { text: "Rzeczywista macierz symetryczna o podwójnej wartości własnej jest zawsze niediagonalizowalna i wymaga postaci Jordana.", isCorrect: false }
    ],
    explanation: "Każda rzeczywista macierz symetryczna jest diagonalizowalna ortogonalnie ($A = Q\\Lambda Q^T$), nawet jeśli ma wielokrotne wartości własne (np. macierz jednostkowa $I$ ma $n$-krotną wartość $1$ i jest już diagonalna!). Wszystkie $\\lambda_i$ są rzeczywiste (choć mogą być ujemne, jak dla $-I$), a wektory własne dla różnych $\\lambda_i$ są zawsze prostopadłe."
  },

  // --- J. Dodatkowe: Algebra liniowa — Sylabus Algebra 1 (8 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Porównaj popularne normy wektorowe w $\\mathbb{R}^n$: $\\|x\\|_1$, $\\|x\\|_2$ oraz $\\|x\\|_\\infty$. Zaznacz wszystkie prawdziwe stwierdzenia:",
    options: [
      { text: "Dla każdego wektora $x \\in \\mathbb{R}^n$ zachodzi uporządkowanie $\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1$.", isCorrect: true },
      { text: "Wszystkie normy w skończenie wymiarowej przestrzeni $\\mathbb{R}^n$ są sobie równoważne (zbieżność ciągu nie zależy od wyboru normy).", isCorrect: true },
      { text: "Wzór $(\\sum |x_i|^p)^{1/p}$ dla $p = 0.5$ definiuje poprawną normę, której kulą jednostkową jest gładka elipsa.", isCorrect: false },
      { text: "Kula jednostkowa w $\\mathbb{R}^2$ dla normy $\\|\\cdot\\|_1$ jest kwadratem równoległym do osi, a dla $\\|\\cdot\\|_\\infty$ rombem o wierzchołkach na osiach.", isCorrect: false },
      { text: "Norma $\\|x\\|_\\infty$ jest z definicji zawsze większa od $\\|x\\|_1$, ponieważ bierze nieskończoną potęgę współrzędnych.", isCorrect: false }
    ],
    explanation: "Dla $p \\ge 1$ dostajemy poprawne normy (w $\\mathbb{R}^2$: $\\ell_1$ to romb, $\\ell_2$ koło, $\\ell_\\infty$ kwadrat), spełniające $\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1$. Dla $0 < p < 1$ (np. $p = 0.5$) zbiór jednostkowy jest niewypukły i łamie nierówność trójkąta — to NIE jest norma! W $\\mathbb{R}^n$ wszystkie normy są równoważne (różnią się co najwyżej stałymi czynnikami zależnymi od $n$)."
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Porównaj normy macierzowe indukowane ($\\|A\\|_1, \\|A\\|_2, \\|A\\|_\\infty$) z normą Frobeniusa $\\|A\\|_F = \\sqrt{\\sum_{i,j} a_{ij}^2}$. Które zdania są prawdziwe?",
    options: [
      { text: "Norma $\\|A\\|_1$ to maksymalna suma modułów w kolumnach, a $\\|A\\|_\\infty$ to maksymalna suma modułów w wierszach.", isCorrect: true },
      { text: "Norma Frobeniusa jest podmultyplikatywna ($\\|AB\\|_F \\le \\|A\\|_F \\|B\\|_F$), lecz dla $n \\ge 2$ nie jest indukowana przez żadną normę wektorową.", isCorrect: true },
      { text: "Dla macierzy jednostkowej $I_n$ wszystkie normy indukowane dają $\\|I_n\\| = 1$, natomiast $\\|I_n\\|_F = \\sqrt{n}$.", isCorrect: true },
      { text: "Normę spektralną $\\|A\\|_2$ wyznacza się najszybciej ze wszystkich norm, bo wystarczy zsumować kwadraty elementów w pierwszym wierszu.", isCorrect: false },
      { text: "Norma Frobeniusa zmienia swoją wartość po pomnożeniu macierzy $A$ przez macierz ortogonalną $Q$ (czyli $\\|QA\\|_F \\ne \\|A\\|_F$).", isCorrect: false }
    ],
    explanation: "Dla każdej normy indukowanej $\\|I_n\\| = 1$, tymczasem $\\|I_n\\|_F = \\sqrt{n} > 1$ dla $n \\ge 2$ — stąd prosty dowód, że norma Frobeniusa NIE jest indukowana (choć jest podmultyplikatywna i niezmiennicza względem mnożenia przez macierze ortogonalne: $\\|QA\\|_F = \\|A\\|_F$!). Najtaniej liczy się $\\|A\\|_1$ (kolumny), $\\|A\\|_\\infty$ (wiersze) i $\\|A\\|_F$, a najdrożej $\\|A\\|_2 = \\sigma_{\\max}$."
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Rozważmy jądro $\\ker(A) = \\{x : Ax = 0\\}$ oraz obraz $\\operatorname{Im}(A) = \\{Ax : x \\in \\mathbb{R}^n\\}$ dla macierzy $A \\in \\mathbb{R}^{m \\times n}$. Wybierz prawdziwe stwierdzenia:",
    options: [
      { text: "Zachodzi twierdzenie o rzędzie i wymiarze jądra: $\\dim(\\ker A) + \\operatorname{rank}(A) = n$.", isCorrect: true },
      { text: "Każdy wektor z jądra $\\ker(A)$ jest prostopadły do wszystkich wierszy macierzy $A$ (czyli $\\ker(A) \\perp \\operatorname{Im}(A^T)$).", isCorrect: true },
      { text: "Jądro macierzy $A$ składa się wyłącznie z wektora zerowego wtedy i tylko wtedy, gdy kolumny $A$ są liniowo niezależne.", isCorrect: true },
      { text: "Wymiar obrazu $\\operatorname{Im}(A)$ może przekraczać liczbę wierszy $m$, jeżeli macierz ma znacznie więcej kolumn niż wierszy ($n \\gg m$).", isCorrect: false },
      { text: "Jeśli macierz prostokątna ma więcej kolumn niż wierszy ($n > m$), to jej jądro musi być trywialne ($\\ker(A) = \\{0\\}$).", isCorrect: false }
    ],
    explanation: "Z warunku $Ax = 0$ iloczyn skalarny każdego wiersza $A$ z wektorem $x$ wynosi $0$, więc $\\ker(A) = (\\operatorname{Im} A^T)^\\perp$. Ponadto $\\operatorname{rank}(A) = \\dim(\\operatorname{Im} A) \\le \\min(m, n)$, więc dla $n > m$ mamy $\\dim(\\ker A) = n - \\operatorname{rank}(A) \\ge n - m > 0$ — jądro jest ZAWSZE nietrywialne!"
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "W zadaniu najmniejszych kwadratów $\\min_x \\|Ax - b\\|_2$ wektor dopasowany $\\hat{b} = A\\hat{x} = Pb$ jest rzutem ortogonalnym wektora $b$ na przestrzeń kolumn $\\operatorname{Im}(A)$. Jakie własności ma macierz rzutu ortogonalnego $P$?",
    options: [
      { text: "Jest idempotentna ($P^2 = P$) — dwukrotne zrzutowanie na tę samą podprzestrzeń nie zmienia już wektora.", isCorrect: true },
      { text: "Jest symetryczna ($P^T = P$), a wektor reszt $r = b - Pb$ jest prostopadły do wszystkich kolumn macierzy $A$.", isCorrect: true },
      { text: "Wszystkie wartości własne macierzy rzutu $P$ mogą być równe wyłącznie $0$ albo $1$.", isCorrect: true },
      { text: "Jeżeli mamy ortonormalną bazę kolumn $Q$ ($Q^T Q = I$), to macierz rzutu wyraża się prosto jako $P = Q Q^T$.", isCorrect: true },
      { text: "Macierz rzutu ortogonalnego na właściwą podprzestrzeń ($\\operatorname{rank}(P) < m$) jest zawsze macierzą nieosobliwą o wyznaczniku równym $1$.", isCorrect: false }
    ],
    explanation: "Rzut ortogonalny zostawia wektory z podprzestrzeni bez zmian ($Pv = v$, stąd $\\lambda = 1$) i zeruje składowe prostopadłe ($Pw = 0$, stąd $\\lambda = 0$ — więc dla podprzestrzeni właściwej $\\det(P) = 0$, macierz rzutu jest OSOBLIWA!). Jeśli $Q$ ma ortonormalne kolumny (np. z Thin QR!), rzut to po prostu $P = QQ^T$, a reszta $b - A\\hat{x}$ jest prostopadła do $\\operatorname{Im}(A)$ (stąd $A^T(b - A\\hat{x}) = 0$!)."
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Zaznacz wszystkie prawdziwe stwierdzenia na temat wyznacznika macierzy kwadratowej $A_{n \\times n}$ i jego roli w metodach numerycznych:",
    options: [
      { text: "Dla dowolnej liczby rzeczywistej $c$ zachodzi $\\det(cA) = c^n \\det(A)$, a nie $c \\det(A)$.", isCorrect: true },
      { text: "Wartość $|\\det(A)|$ nie jest dobrą miarą uwarunkowania macierzy — macierz $0.1 \\cdot I_{100}$ ma $\\det = 10^{-100}$, a mimo to idealne $\\kappa_2 = 1$.", isCorrect: true },
      { text: "Wyznaczanie wyznacznika macierzy $50 \\times 50$ z rozwinięcia Laplace'a ma koszt $O(n^3)$, zbliżony do rozkładu LU.", isCorrect: false },
      { text: "Dla dowolnych macierzy kwadratowych $A$ i $B$ tego samego rozmiaru zachodzi zawsze $\\det(A + B) = \\det(A) + \\det(B)$.", isCorrect: false },
      { text: "Jeśli $\\det(A) = 1$, to wskaźnik uwarunkowania $\\kappa_2(A)$ musi wynosić dokładnie $1$.", isCorrect: false }
    ],
    explanation: "To ulubiona pułapka numeryczna: wyznacznik fatalnie nadaje się do oceny uwarunkowania! Macierz $0.1 I_{100}$ ma $\\det = 10^{-100}$ i idealne $\\kappa_2 = 1$, a macierz $\\operatorname{diag}(10^8, 10^{-8})$ ma $\\det = 1$ i okropne $\\kappa_2 = 10^{16}$! Rozwinięcie Laplace'a kosztuje absurdalne $O(n!)$ (w praktyce wyznacznik liczy się z przekątnych $LU$ w $O(n^3)$). Oczywiście $\\det(A+B) \\ne \\det(A) + \\det(B)$."
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Rozważmy ślad macierzy $\\operatorname{tr}(A) = \\sum_{i=1}^n a_{ii}$. Które z poniższych własności są zawsze prawdziwe?",
    options: [
      { text: "Ślad macierzy kwadratowej równa się sumie wszystkich jej wartości własnych (z uwzględnieniem krotności).", isCorrect: true },
      { text: "Dla macierzy $A_{m \\times n}$ i $B_{n \\times m}$ zachodzi cykliczność śladu: $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$.", isCorrect: true },
      { text: "Kwadrat normy Frobeniusa dowolnej rzeczywistej macierzy $A$ wynosi $\\|A\\|_F^2 = \\operatorname{tr}(A^T A)$.", isCorrect: true },
      { text: "Dla dowolnych macierzy kwadratowych $A$ i $B$ zachodzi zawsze równość $\\operatorname{tr}(AB) = \\operatorname{tr}(A) \\cdot \\operatorname{tr}(B)$.", isCorrect: false },
      { text: "Jeżeli ślad macierzy kwadratowej wynosi $0$, to macierz ta musi być osobliwa ($\\det(A) = 0$).", isCorrect: false }
    ],
    explanation: "Ślad jest sumą wartości własnych, spełnia $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$ (co od razu dowodzi niezmienniczości przy podobieństwie: $\\operatorname{tr}(P^{-1}AP) = \\operatorname{tr}(A)$!) oraz $\\operatorname{tr}(A^T A) = \\sum a_{ij}^2 = \\|A\\|_F^2$. Pułapki: $\\operatorname{tr}(AB) \\ne \\operatorname{tr}(A)\\operatorname{tr}(B)$, a macierz $\\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix}$ ma ślad $0$, lecz $\\det = -1 \\ne 0$!"
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Jak własności algebry liniowej uogólniają się na przestrzenie zespolone $\\mathbb{C}^n$ i macierze zespolone (hermitowskie $A^* = A$, unitarne $U^* U = I$, gdzie $A^* = \\bar{A}^T$)?",
    options: [
      { text: "Macierz hermitowska ($A^* = A$) ma zawsze wyłącznie rzeczywiste wartości własne, podobnie jak rzeczywista macierz symetryczna.", isCorrect: true },
      { text: "Rzeczywista macierz kwadratowa może mieć zespolone wartości własne, ale występują one zawsze w parach sprzężonych $\\alpha \\pm i\\beta$.", isCorrect: true },
      { text: "Dla macierzy zespolonej iloczyn skalarny $x^T x$ zawsze definiuje kwadrat długości wektora i jest nieujemny dla każdego $x \\in \\mathbb{C}^n$.", isCorrect: false },
      { text: "Każda macierz kwadratowa o wyrazach rzeczywistych ma co najmniej jedną rzeczywistą wartość własną, jeśli jej wymiar $n$ jest nieparzysty.", isCorrect: true },
      { text: "Wyznacznik macierzy unitarnej $U$ musi być zawsze równy dokładnie $+1$ lub $-1$.", isCorrect: false }
    ],
    explanation: "W $\\mathbb{C}^n$ długość definiuje $x^* x = \\sum |x_k|^2 \\ge 0$ — natomiast bez sprzężenia dla $x = [1, i]^T$ mamy $x^T x = 1 + i^2 = 0$! Macierze hermitowskie mają rzeczywiste $\\lambda_i$, a macierz rzeczywista nieparzystego wymiaru ma wielomian charakterystyczny nieparzystego stopnia (więc co najmniej 1 pierwiastek rzeczywisty!). Dla macierzy unitarnej $|\\det U| = 1$, więc $\\det(U) = e^{i\\theta}$ może być dowolną liczbą zespoloną na okręgu jednostkowym."
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Rozważmy bazy przestrzeni $\\mathbb{R}^n$ oraz rozkład dowolnego wektora $x \\in \\mathbb{R}^n$ w zadanej bazie. Zaznacz wszystkie prawdziwe stwierdzenia:",
    options: [
      { text: "W bazie ortonormalnej $\\{q_1, \\dots, q_n\\}$ współrzędne wektora $x$ wynoszą po prostu $c_i = q_i^T x$ (bez rozwiązywania układu równań).", isCorrect: true },
      { text: "Dowolny układ $n+1$ wektorów w przestrzeni $\\mathbb{R}^n$ jest zawsze liniowo zależny.", isCorrect: true },
      { text: "Jeżeli kolumny macierzy $B_{n \\times n}$ są liniowo niezależne, ale nieortogonalne, to rozkład wektora $x = Bc$ wymaga rozwiązania układu równań liniowych.", isCorrect: true },
      { text: "Dwa różne zbiory bazowe tej samej przestrzeni $\\mathbb{R}^n$ mogą mieć różną liczbę wektorów, zależnie od tego, czy są ortogonalne.", isCorrect: false },
      { text: "Każdy zbiór $n$ niezerowych wektorów w $\\mathbb{R}^n$ stanowi automatycznie bazę tej przestrzeni.", isCorrect: false }
    ],
    explanation: "Każda baza $\\mathbb{R}^n$ ma dokładnie $n$ liniowo niezależnych wektorów ($n+1$ wektorów jest zawsze zależnych, a $n$ niezerowych wektorów nie wystarcza, jeśli są zależne!). Wielka zaleta baz ortonormalnych (jak kolumny $Q$ w QR/SVD/Fourierze): ponieważ $Q^{-1} = Q^T$, współrzędne $c = Q^T x$ dostajemy tanimi iloczynami skalarnymi bez odwracania macierzy!"
  },

  // --- K. Dodatkowe: IEEE 754 i analiza błędów (6 pytań) ---
  {
    category: "Pytania autorskie",
    source: "IEEE 754 i błędy numeryczne",
    text: "Rozważmy sumowanie długiej tablicy dodatnich liczb zmiennoprzecinkowych o bardzo różnych rzędach wielkości w IEEE 754. Zaznacz prawdziwe wnioski:",
    options: [
      { text: "Dodawanie zmiennoprzecinkowe nie jest łączne — zmiana kolejności sumowania potrafi zmienić wynik końcowy.", isCorrect: true },
      { text: "Sumowanie od najmniejszych liczb do największych daje zwykle mniejszy błąd niż sumowanie od największych do najmniejszych.", isCorrect: true },
      { text: "Algorytm sumowania Kahana redukuje błąd przez śledzenie w dodatkowej zmiennej utraconych dolnych bitów zaokrągleń.", isCorrect: true },
      { text: "Sumowanie od największych do najmniejszych jest dokładniejsze, ponieważ akumulator od razu ustala właściwy wykładnik cechy dla pozostałych składników.", isCorrect: false },
      { text: "W arytmetyce IEEE 754 `double` dodawanie jest zawsze łączne, a jedynie mnożenie może tracić łączność przy dużych wykładnikach.", isCorrect: false }
    ],
    explanation: "Gdy zaczynamy sumę od wielkiej liczby (np. $10^{16}$) i dodajemy milion razy $0.1$, każde $0.1$ może zostać po prostu pochłonięte i utracone w zaokrągleniu! Sumując od najmniejszych, małe liczby najpierw „urosną” razem do zauważalnej wielkości, zanim dodamy je do dużej. Jeszcze lepiej działa sumowanie skompensowane Kahana."
  },
  {
    category: "Pytania autorskie",
    source: "IEEE 754 i błędy numeryczne",
    text: "Jak działają wartości specjalne standardu IEEE 754 (`Inf`, `-Inf`, `NaN`, `-0.0`) w obliczeniach numerycznych? Wybierz prawdziwe stwierdzenia:",
    options: [
      { text: "Dzielenie $1.0 / 0.0$ daje w IEEE 754 `+Inf`, natomiast wyrażenia nieoznaczone typu $0.0 / 0.0$ oraz $\\text{Inf} - \\text{Inf}$ dają `NaN`.", isCorrect: true },
      { text: "Wartość `NaN` nie jest równa samej sobie (`NaN == NaN` zwraca `false`) i propaguje się przez większość operacji arytmetycznych.", isCorrect: true },
      { text: "Wyrażenie `Inf - Inf` zwraca w standardzie IEEE 754 dokładnie `0.0`, ponieważ obie nieskończoności są sobie równe.", isCorrect: false },
      { text: "Zera ze znakiem `+0.0` oraz `-0.0` są traktowane w porównaniu `==` jako równe, lecz dzielenie $1.0 / (-0.0)$ daje `-Inf`.", isCorrect: true },
      { text: "W standardzie IEEE 754 nie istnieje bitowa reprezentacja nieskończoności — każde przepełnienie natychmiast przerywa program z wyjątkiem sprzętowym.", isCorrect: false }
    ],
    explanation: "IEEE 754 rezerwuje wszystkie bity cechy równe $1$ dla `Inf` (mantysa = 0) i `NaN` (mantysa $\\ne 0$). Dzięki temu $1.0/0.0 = +\\infty$, $1.0/(-0.0) = -\\infty$, a działania nieoznaczone ($0/0, \\infty - \\infty, \\sqrt{-1}$) produkują `NaN`, który spełnia `NaN != NaN` i bezpiecznie sygnalizuje błąd w obliczeniach."
  },
  {
    category: "Pytania autorskie",
    source: "IEEE 754 i błędy numeryczne",
    text: "Porównaj epsilon maszynowy $\\varepsilon_{\\text{mach}}$ z najmniejszą dodatnią liczbą znormalizowaną `realmin` w IEEE 754 `double` (64-bit). Które stwierdzenie jest prawdziwe?",
    options: [
      { text: "Epsilon maszynowy ($\\approx 2.22 \\cdot 10^{-16}$) określa precyzję względną wokół jedynki, a `realmin` ($\\approx 2.23 \\cdot 10^{-308}$) zakres wykładników.", isCorrect: true },
      { text: "Epsilon maszynowy jest dokładnie najmniejszą dodatnią liczbą, jaką da się zapisać w typie `double` — mniejsze dodatnie liczby zaokrąglają się od razu do zera.", isCorrect: false },
      { text: "W typie `double` wartość `realmin` jest rzędu $10^{-16}$, natomiast epsilon maszynowy jest znacznie mniejszy i wynosi około $10^{-308}$.", isCorrect: false },
      { text: "Liczba bitów mantysy wyznacza wartość `realmin`, natomiast liczba bitów cechy (wykładnika) wyznacza wartość epsilona maszynowego.", isCorrect: false },
      { text: "Zwiększenie precyzji z `single` (32-bit) do `double` (64-bit) zmniejsza epsilon maszynowy zaledwie dwukrotnie, bo podwajamy rozmiar słowa.", isCorrect: false }
    ],
    explanation: "Klasyczna pułapka z wykładu! Mantysa (52 bity) odpowiada za precyzję względną — stąd $\\varepsilon_{\\text{mach}} = 2^{-52} \\approx 2.22 \\cdot 10^{-16}$ (ok. 15–16 cyfr znaczących; w `single` $2^{-23} \\approx 1.19 \\cdot 10^{-7}$). Cecha (11 bitów) odpowiada za ZAKRES wykładników — stąd `realmin` $= 2^{-1022} \\approx 2.23 \\cdot 10^{-308}$. Liczba $10^{-100}$ mieści się w `double` z pełnymi 16 cyframi precyzji!"
  },
  {
    category: "Pytania autorskie",
    source: "IEEE 754 i błędy numeryczne",
    text: "Wyjaśnij pojęcie stabilności wstecznej (backward stability) algorytmu numerycznego obliczającego funkcję $y = f(x)$. Zaznacz prawdziwe zdania:",
    options: [
      { text: "Algorytm jest wstecznie stabilny, jeśli jego wynik $\\hat{y}$ jest dokładnym rozwiązaniem $f(x + \\delta x)$ dla niewielkiego zaburzenia danych wejściowych $\\delta x$.", isCorrect: true },
      { text: "Wsteczna stabilność plus dobre uwarunkowanie zadania gwarantują mały błąd w przód $|\\hat{y} - f(x)|$.", isCorrect: true },
      { text: "Jeżeli algorytm jest wstecznie stabilny, to jego błąd w przód $|\\hat{y} - f(x)|$ musi być bliski $\\varepsilon_{\\text{mach}}$ nawet dla skrajnie źle uwarunkowanego zadania.", isCorrect: false },
      { text: "Każdy algorytm o małym błędzie w przód na jednym wybranym punkcie testowym jest automatycznie wstecznie stabilny dla całej dziedziny.", isCorrect: false },
      { text: "Wsteczna stabilność wymaga, aby wynik końcowy $\\hat{y}$ był zawsze zaokrąglany w dół, nigdy w górę.", isCorrect: false }
    ],
    explanation: "Koncepcja Wilkinsona: algorytm wstecznie stabilny zwraca „dokładną odpowiedź na prawie identyczne pytanie” ($\\hat{y} = f(x + \\delta x)$ z małym $\\delta x$). To najlepsze, na co w ogóle możemy liczyć w arytmetyce skończonej! Jeśli problem ma małe uwarunkowanie $\\kappa$, daje to od razu mały błąd wyniku $\\sim \\kappa \\cdot \\varepsilon_{\\text{mach}}$ (ale dla dużego $\\kappa$ błąd wyniku i tak będzie duży!)."
  },
  {
    category: "Pytania autorskie",
    source: "IEEE 754 i błędy numeryczne",
    text: "Porównaj obliczanie wartości wielomianu $p(x) = a_n x^n + \\dots + a_1 x + a_0$ schematem Hornera $(((a_n x + a_{n-1})x + \\dots)x + a_0)$ z naiwnym wyliczaniem kolejnych potęg $x^k$. Zaznacz zdania prawdziwe:",
    options: [
      { text: "Schemat Hornera wymaga jedynie $n$ mnożeń i $n$ dodawań, czyli ma złożoność $O(n)$.", isCorrect: true },
      { text: "Naiwne wyliczanie kolejnych potęg $x^k$ od zera wymaga $O(n^2)$ mnożeń i gromadzi więcej błędów zaokrągleń.", isCorrect: true },
      { text: "Schemat Hornera nie pozwala w żaden sposób wyznaczyć wartości pochodnej $p'(x)$ — trzeba najpierw zbudować osobny wielomian pochodny.", isCorrect: false },
      { text: "Schemat Hornera działa wyłącznie wtedy, gdy wszystkie współczynniki $a_k$ są dodatnie i argument $x$ spełnia $|x| < 1$.", isCorrect: false },
      { text: "Schemat Hornera całkowicie usuwa złe uwarunkowanie wielomianu Wilkinsona w pobliżu jego miejsc zerowych.", isCorrect: false }
    ],
    explanation: "Schemat Hornera to optymalny sposób ewaluacji wielomianu: $n$ mnożeń + $n$ dodawań (i od razu daje pochodną $p'(x)$ przy kolejnym przejściu!). Działa dla dowolnych $a_k$ i $x$. Nie naprawi jednak złego uwarunkowania samego problemu (jak wielomian Wilkinsona) — jak żaden algorytm, nie zmienia uwarunkowania zadania!"
  },
  {
    category: "Pytania autorskie",
    source: "IEEE 754 i błędy numeryczne",
    text: "Chcemy obliczyć normę euklidesową wektora $\\|x\\|_2 = \\sqrt{\\sum_{i=1}^n x_i^2}$ w IEEE 754 `double` dla wektora, którego wszystkie składowe są rzędu $10^{200}$ albo $10^{-200}$. Co się stanie i jak temu zapobiec?",
    options: [
      { text: "Naiwne podnoszenie do kwadratu $x_i^2$ dla $x_i = 10^{200}$ wywoła przepełnienie (`Inf`), mimo że sama norma $\\|x\\|_2$ bez problemu mieści się w `double`.", isCorrect: true },
      { text: "Dla $x_i = 10^{-200}$ naiwne kwadraty $x_i^2$ ulegną niedomiarowi do `0.0`, zwracając fałszywy wynik $\\|x\\|_2 = 0$.", isCorrect: true },
      { text: "Wyciągnięcie przed pierwiastek czynnika skalującego $M = \\max_i |x_i|$ (wzór $M \\sqrt{\\sum (x_i/M)^2}$) rozwiązuje oba problemy naraz.", isCorrect: true },
      { text: "W arytmetyce `double` zakres liczb sięga $10^{1000}$, więc kwadrat $10^{200}$ mieści się bezpiecznie bez żadnego skalowania.", isCorrect: false },
      { text: "Skalowanie przez $M = \\max_i |x_i|$ zmienia wartość matematyczną normy euklidesowej i wprowadza duży błąd systematyczny.", isCorrect: false }
    ],
    explanation: "Zakres `double` to ok. $[10^{-308}, 10^{+308}]$. Kwadrat liczby $10^{200}$ to $10^{400}$ (overflow $\\to$ `Inf`), a kwadrat $10^{-200}$ to $10^{-400}$ (underflow $\\to 0.0$)! Tymczasem proste przeskalowanie $M \\sqrt{\\sum (x_i/M)^2}$ gwarantuje, że wszystkie ilorazy $|x_i / M| \\le 1$ (co najmniej jeden wynosi dokładnie $1$), więc nic się nie przepełni ani nie wyzeruje!"
  },

  // --- L. Dodatkowe: Równania nieliniowe (4 pytania) ---
  {
    category: "Pytania autorskie",
    source: "Równania nieliniowe",
    text: "Rozważmy metodę iteracji punktu stałego $x_{k+1} = g(x_k)$ do rozwiązywania równania $x = g(x)$ (równoważnego $f(x) = 0$). Które stwierdzenia są prawdziwe?",
    options: [
      { text: "Jeżeli w punkcie stałym $\\bar{x}$ zachodzi $|g'(\\bar{x})| < 1$, to iteracja jest lokalnie zbieżna dla punktów startowych dostatecznie bliskich $\\bar{x}$.", isCorrect: true },
      { text: "To samo równanie $f(x) = 0$ można zapisać na wiele sposobów jako $x = g(x)$ — jedne dadzą zbieżność, a inne rozbieżność.", isCorrect: true },
      { text: "Jeśli dodatkowo $g'(\\bar{x}) = 0$ (i $g''$ istnieje), zbieżność metody punktu stałego przyspiesza z liniowej do co najmniej kwadratowej.", isCorrect: true },
      { text: "Jeżeli $|g'(\\bar{x})| > 1$, to iteracja zbiega szybciej, ponieważ kolejne kroki odsuwają się gwałtownie od punktu startowego.", isCorrect: false },
      { text: "Metoda Newtona-Raphsona nie może być zapisana jako przypadek szczególny metody punktu stałego.", isCorrect: false }
    ],
    explanation: "Błąd iteracji punktu stałego spełnia $e_{k+1} \\approx g'(\\bar{x}) e_k$ — więc do zbieżności trzeba $|g'(\\bar{x})| < 1$, a gdy $|g'(\\bar{x})| > 1$, iteracja się oddala! Co więcej, metoda Newtona to właśnie sprytna metoda punktu stałego $g(x) = x - f(x)/f'(x)$, dobrana tak, by w jednokrotnym zerze zachodziło $g'(\\bar{x}) = 0$ (stąd zbieżność kwadratowa!)."
  },
  {
    category: "Pytania autorskie",
    source: "Równania nieliniowe",
    text: "Porównaj metodę Newtona-Raphsona oraz metodę siecznych w zadaniu szukania jednokrotnego miejsca zerowego funkcji $f(x) = 0$. Wybierz zdania prawdziwe:",
    options: [
      { text: "Metoda Newtona ma rząd zbieżności $p = 2$, natomiast metoda siecznych ma rząd równy złotej liczbie $p \\approx 1.618$.", isCorrect: true },
      { text: "Metoda siecznych nie wymaga znajomości pochodnej $f'(x)$ i wykonuje tylko jedną nową ewaluację funkcji $f$ w każdej iteracji.", isCorrect: true },
      { text: "Metoda siecznych wymaga dwóch punktów startowych $x_0, x_1$, ale nie wymaga, by funkcja zmieniała między nimi znak.", isCorrect: true },
      { text: "Metoda siecznych zawsze gwarantuje globalną zbieżność dla każdej funkcji ciągłej, nawet jeśli funkcja nie zmienia znaku na przedziale.", isCorrect: false },
      { text: "Metoda Newtona ma w każdym zadaniu mniejszy całkowity koszt obliczeniowy niż metoda siecznych, nawet gdy obliczenie $f'(x)$ jest dziesięciokrotnie droższe od $f(x)$.", isCorrect: false }
    ],
    explanation: "Newton ma rząd $2$ przy koszcie ewaluacji $f$ i $f'$ (2 funkcje na krok), podczas gdy sieczne mają rząd $\\phi \\approx 1.618$ przy koszcie tylko 1 nowej ewaluacji $f$ na krok (dwa kroki siecznych dają rząd $\\phi^2 \\approx 2.618 > 2$!). Gdy koszt $f'$ jest porównywalny lub większy od $f$, metoda siecznych bywa efektywniejsza czasowo! Ani Newton, ani sieczne nie mają gwarancji globalnej zbieżności."
  },
  {
    category: "Pytania autorskie",
    source: "Równania nieliniowe",
    text: "Kiedy klasyczna metoda Newtona-Raphsona napotyka problemy ze zbieżnością lub traci swój kwadratowy rząd? Zaznacz wszystkie prawdziwe sytuacje:",
    options: [
      { text: "Dla wielokrotnego miejsca zerowego ($f(\\bar{x}) = f'(\\bar{x}) = 0$) jej zbieżność spada z kwadratowej do zaledwie liniowej.", isCorrect: true },
      { text: "Gdy bieżące przybliżenie trafi blisko ekstremum lokalnego ($f'(x_k) \\approx 0$), styczna jest niemal pozioma i krok wyrzuca punkt bardzo daleko.", isCorrect: true },
      { text: "Dla źle dobranego punktu startowego iteracja może wpaść w nieskończony cykl okresowy albo uciec do nieskończoności.", isCorrect: true },
      { text: "W układzie wielu równań nieliniowych $F(x) = 0$ krok Newtona rozwiązuje układ $J(x_k)\\Delta x_k = -F(x_k)$, zamiast jawnie odwracać jakobian $J^{-1}$.", isCorrect: true },
      { text: "Dla wielokrotnego miejsca zerowego metoda Newtona przyspiesza jeszcze bardziej i osiąga zbieżność sześcienną ($p = 3$).", isCorrect: false }
    ],
    explanation: "Wszystkie 4 pierwsze punkty to klasyka analizy numerycznej! Przy podwójnym zerze (np. $f(x) = x^2$) krok Newtona daje $x_{k+1} = x_k / 2$ — zbieżność spada do liniowej (ze współczynnikiem $1 - 1/m$ dla krotności $m$). Blisko ekstremum dzielimy przez $f'(x_k) \\approx 0$ i odlatujemy, a w $\\mathbb{R}^n$ zawsze rozwiązujemy układ liniowy z jakobianem $J(x_k)$ zamiast liczyć $J^{-1}$."
  },
  {
    category: "Pytania autorskie",
    source: "Równania nieliniowe",
    text: "Porównaj metodę bisekcji z klasyczną metodą regula falsi (metodą fałszywej linii) dla funkcji ciągłej ze zmianą znaku $f(a)f(b) < 0$. Które obserwacje są trafne?",
    options: [
      { text: "Metoda bisekcji zawsze zmniejsza długość przedziału dokładnie o połowę w każdym kroku, niezależnie od kształtu funkcji.", isCorrect: true },
      { text: "W klasycznej metodzie regula falsi dla funkcji silnie wypukłej jeden koniec przedziału może zostać nieruchomy przez wszystkie iteracje.", isCorrect: true },
      { text: "Z powodu zatrzymania jednego końca przedziału klasyczna regula falsi nigdy nie może być wolniejsza od bisekcji na tym samym przedziale.", isCorrect: false },
      { text: "Metoda regula falsi zawsze gwarantuje zbieżność kwadratową, ponieważ zastępuje funkcję sieczną zamiast dzielić przedział na pół.", isCorrect: false },
      { text: "Metoda bisekcji wymaga, aby funkcja $f(x)$ była co najmniej dwukrotnie różniczkowalna na przedziale $[a, b]$.", isCorrect: false }
    ],
    explanation: "Mimo że regula falsi używa wartości funkcji do wyznaczenia przecięcia siecznej z osią OX, dla funkcji wypukłej (lub wklęsłej) wszystkie kolejne sieczne przecinają oś po tej samej stronie zera! Drugi koniec nigdy się nie rusza, szerokość przedziału NIE dąży do $0$, a zbieżność bywa gorsza niż w niezawodnej bisekcji (stąd poprawki typu Illinois lub przejście na metodę Brenta)."
  },

  // --- M. Dodatkowe: Układy liniowe i faktoryzacje (5 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Układy liniowe i rozkłady LU/QR",
    text: "Dlaczego w eliminacji Gaussa i rozkładzie LU stosuje się wybór elementu głównego (pivoting), nawet gdy żaden element przekątny nie jest dokładnie równy zeru?",
    options: [
      { text: "Dzielenie przez bardzo mały element przekątny generuje wielkie mnożniki w $L$, co prowadzi do katastrofalnej utraty cyfr znaczących.", isCorrect: true },
      { text: "Częściowy wybór elementu głównego (partial pivoting) zamienia wyłącznie wiersze ($PA = LU$) i ma niewielki narzut obliczeniowy $O(n^2)$.", isCorrect: true },
      { text: "Pivoting całkowicie zmienia sam problem matematyczny i obniża wskaźnik uwarunkowania macierzy $\\kappa(A)$ dla macierzy źle uwarunkowanych.", isCorrect: false },
      { text: "Pełny wybór elementu głównego (full pivoting) zamienia wiersze oraz kolumny ($PAQ = LU$), co wymaga dodatkowego przestawienia składowych wektora $x$.", isCorrect: true },
      { text: "Dla macierzy symetrycznej dodatnio określonej (np. w rozkładzie Cholesky'ego) partial pivoting jest zawsze absolutnie niezbędny do zachowania stabilności.", isCorrect: false }
    ],
    explanation: "Bez pivotingu macierz $\\begin{bmatrix} 10^{-20} & 1 \\\\ 1 & 1 \\end{bmatrix}$ (świetnie uwarunkowana, $\\kappa \\approx 2.6$!) daje w `double` kompletnie błędny wynik, bo mnożnik $10^{20}$ połyka jedynkę! Partial pivoting ($PA = LU$) gwarantuje $|l_{ij}| \\le 1$ i w praktyce stabilizuje eliminację. Pamiętaj: pivoting poprawia stabilność algorytmu, NIE zmienia $\\kappa(A)$, a Cholesky (macierz SPD) jest stabilny nawet bez pivotingu!"
  },
  {
    category: "Pytania autorskie",
    source: "Układy liniowe i rozkłady LU/QR",
    text: "Dlaczego w praktyce numerycznej rozwiązując układ $Ax = b$ unika się jawnego obliczania macierzy odwrotnej $A^{-1}$ i mnożenia $x = A^{-1} b$?",
    options: [
      { text: "Jawne wyznaczenie $A^{-1}$ wymaga około trzy razy więcej operacji zmiennoprzecinkowych niż pojedynczy rozkład LU z podstawianiem.", isCorrect: true },
      { text: "Rozwiązanie przez $A^{-1} b$ ma zazwyczaj gorszą stabilność numeryczną i większy błąd zaokrągleń niż rozkład LU.", isCorrect: true },
      { text: "Odwrotność dużej macierzy rzadkiej jest niemal zawsze macierzą całkowicie gęstą, co niszczy oszczędność pamięci.", isCorrect: true },
      { text: "Jawna macierz odwrotna $A^{-1}$ nie istnieje dla żadnej macierzy niesymetrycznej o ujemnym wyznaczniku.", isCorrect: false },
      { text: "Mnożenie $A^{-1} b$ ma złożoność $O(n^4)$, co czyni je asymptotycznie wolniejszym od rozkładu LU.", isCorrect: false }
    ],
    explanation: "Złota zasada algebry numerycznej: „nigdy nie odwracaj macierzy, jeśli wystarczy rozwiązać układ liniowy”! Liczenie $A^{-1}$ to odpowiednik rozwiązania układu dla $n$ prawych stron ($I$), czyli ok. 3× drożej niż samo LU, z gorszą stabilnością wsteczną, a dla macierzy rzadkich (np. trójdiagonalnej!) odwrotność jest zupełnie pełna ($O(n^2)$ pamięci zamiast $O(n)$!)."
  },
  {
    category: "Pytania autorskie",
    source: "Układy liniowe i rozkłady LU/QR",
    text: "Rozważmy rozwiązywanie układów z macierzami trójdiagonalnymi (np. algorytm Thomasa) oraz ogólnymi macierzami rzadkimi. Które stwierdzenia są prawdziwe?",
    options: [
      { text: "Układ z macierzą trójdiagonalną $n \\times n$ można rozwiązać bezpośrednio w złożoności czasowej i pamięciowej $O(n)$.", isCorrect: true },
      { text: "Podczas rozkładu LU ogólnej macierzy rzadkiej pojawiają się często nowe niezerowe elementy (tzw. fill-in), zwiększające zużycie pamięci.", isCorrect: true },
      { text: "Algorytm Thomasa jest wyspecjalizowaną wersją eliminacji Gaussa wykorzystującą zera poza trzema przekątnymi.", isCorrect: true },
      { text: "Dla dowolnej macierzy rzadkiej jej czynniki $L$ i $U$ zachowują zawsze dokładnie tę samą liczbę niezerowych elementów co $A$.", isCorrect: false },
      { text: "Rozwiązanie układu trójdiagonalnego wymaga zawsze co najmniej $O(n^2)$ operacji, ponieważ trzeba zapisać całą macierz w pamięci.", isCorrect: false }
    ],
    explanation: "Algorytm Thomasa (LU dla macierzy trójdiagonalnej) przechowuje tylko 3 wektory przekątnych i działa w czasie oraz pamięci $O(n)$ (stąd szybkość naturalnych splajnów sześciennych!). Dla ogólnych macierzy rzadkich bezpośredni rozkład LU potrafi wywołać silne wypełnienie (fill-in) — nowe niezerowe wpisy w $L$ i $U$."
  },
  {
    category: "Pytania autorskie",
    source: "Układy liniowe i rozkłady LU/QR",
    text: "Na czym polega iteracyjne poprawianie rozwiązania (iterative refinement) dla układu $Ax = b$, gdy dysponujemy już obliczonym rozkładem $PA = LU$ oraz przybliżeniem $x_0$?",
    options: [
      { text: "Liczy się residuum $r_0 = b - A x_0$ (najlepiej w wyższej precyzji), rozwiązuje $A \\delta_0 = r_0$ z użyciem starego rozkładu LU i aktualizuje $x_1 = x_0 + \\delta_0$.", isCorrect: true },
      { text: "Koszt pojedynczego kroku poprawiania wynosi tylko $O(n^2)$, bo nie trzeba od nowa wyznaczać faktoryzacji macierzy $A$.", isCorrect: true },
      { text: "W każdym kroku poprawiania trzeba ponownie wykonać pełną eliminację Gaussa o koszcie $O(n^3)$, inaczej poprawka $\\delta_0$ będzie zawsze równa zero.", isCorrect: false },
      { text: "Jeżeli residuum $r_0 = b - Ax_0$ obliczymy w tej samej niskiej precyzji z silnym skracaniem cyfr, zysk z poprawiania jest znacznie słabszy.", isCorrect: true },
      { text: "Iteracyjne poprawianie potrafi wyznaczyć dokładne rozwiązanie nawet dla macierzy całkowicie osobliwej ($\\det(A) = 0$) o nieskończonym $\\kappa(A)$.", isCorrect: false }
    ],
    explanation: "Ponieważ $A(x - x_0) = b - Ax_0 = r_0$, dokładna poprawka spełnia $A\\delta = r_0$. Dzięki ponownemu użyciu gotowego rozkładu $PA = LU$ jej koszt to zaledwie $O(n^2)$! Kluczowe jest dokładne obliczenie residuum $r_0 = b - Ax_0$ (gdzie odejmujemy bardzo bliskie wektory — stąd użycie wyższej precyzji np. w mieszanej precyzji `float32`/`float64`!)."
  },
  {
    category: "Pytania autorskie",
    source: "Układy liniowe i rozkłady LU/QR",
    text: "Metoda gradientów sprzężonych (Conjugate Gradient, CG) jest jedną z najważniejszych metod iteracyjnych rozwiązywania dużych, rzadkich układów $Ax = b$. Zaznacz prawdziwe warunki i własności:",
    options: [
      { text: "Klasyczna metoda CG wymaga, aby macierz $A$ była symetryczna i dodatnio określona (SPD).", isCorrect: true },
      { text: "Rozwiązanie $Ax = b$ dla macierzy SPD jest równoważne znalezieniu minimum wypukłej formy kwadratowej $\\frac{1}{2}x^T A x - b^T x$.", isCorrect: true },
      { text: "Szybkość zbieżności metody CG zależy od $\\sqrt{\\kappa_2(A)}$, a prekondycjonowanie (preconditioning) przyspiesza ją przez zmniejszenie wskaźnika uwarunkowania.", isCorrect: true },
      { text: "Klasyczna metoda CG działa bez modyfikacji dla dowolnej niesymetrycznej i nieokreślonej macierzy kwadratowej $A$.", isCorrect: false },
      { text: "W dokładnej arytmetyce metoda CG wymaga $n^2$ iteracji, aby osiągnąć dokładne rozwiązanie układu rozmiaru $n \\times n$.", isCorrect: false }
    ],
    explanation: "CG łączy optymalizację i algebrę liniową! Dla symetrycznej dodatnio określonej $A$ (SPD) minimum $\\frac{1}{2}x^T A x - b^T x$ spełnia $Ax - b = 0$. W dokładnej arytmetyce CG znajduje rozwiązanie w co najwyżej $n$ krokach, a w praktyce jako metoda iteracyjna (z dobrym prekondycjonerem zmniejszającym $\\kappa$) wystarcza znacznie mniej niż $n$ kroków! Dla macierzy niesymetrycznych używa się innych metod (np. GMRES, BiCGSTAB)."
  },

  // --- N. Dodatkowe: Interpolacja i aproksymacja (6 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Interpolacja i aproksymacja",
    text: "Jak węzły Czebyszewa (rzuty równomiernych punktów na półokręgu na odcinek $[-1, 1]$) rozwiązują problem efektu Rungego w interpolacji wielomianowej?",
    options: [
      { text: "Zagęszczają węzły przy krańcach przedziału, co tłumi silne oscylacje na brzegach i minimalizuje maksimum iloczynu węzłowego $\\prod |x - x_i|$.", isCorrect: true },
      { text: "Dla gładkiej funkcji (np. funkcji Rungego $1/(1+25x^2)$) interpolacja wielomianowa w węzłach Czebyszewa zbiega jednostajnie wraz ze wzrostem $n$.", isCorrect: true },
      { text: "Węzły Czebyszewa zagęszczają punkty wyłącznie w samym środku przedziału, a na końcach zostawiają największe odstępy.", isCorrect: false },
      { text: "Użycie węzłów Czebyszewa zastępuje pojedynczy wielomian funkcją sklejaną klasy $C^2$ złożoną z kawałków sześciennych.", isCorrect: false },
      { text: "Węzły Czebyszewa da się zastosować nawet wtedy, gdy mamy już z góry narzuconą tabelę pomiarów w równoodległych punktach i nie możemy wykonać nowych pomiarów.", isCorrect: false }
    ],
    explanation: "Węzły Czebyszewa $x_k = \\cos\\left(\\frac{2k+1}{2n}\\pi\\right)$ są gęstsze przy końcach $-1$ i $+1$, gdzie właśnie powstają oscylacje Rungego! To wciąż JEDEN wielomian stopnia $n-1$ (nie splajn), który tym razem świetnie zbiega. Ograniczenie praktyczne: musimy mieć wpływ na wybór punktów pomiaru $x_k$ (nie zadziała na gotowych, sztywnych pomiarach z równomiernej siatki!)."
  },
  {
    category: "Pytania autorskie",
    source: "Interpolacja i aproksymacja",
    text: "Porównaj postać Lagrange'a oraz postać Newtona (z ilorazami różnicowymi) dla interpolacji wielomianowej tego samego zbioru $n$ punktów $(x_i, y_i)$ o parami różnych $x_i$. Wybierz prawdziwe stwierdzenia:",
    options: [
      { text: "Obie metody wyznaczają matematycznie dokładnie ten sam, jedyny wielomian interpolacyjny stopnia $\\le n-1$.", isCorrect: true },
      { text: "Postać Newtona pozwala dopisać nowy punkt $(x_n, y_n)$ przez dołożenie jednego składnika, bez przeliczania wcześniejszych współczynników.", isCorrect: true },
      { text: "Wielomian w postaci Newtona generuje wyraźnie słabszy efekt Rungego na równoodległych węzłach niż wielomian w postaci Lagrange'a.", isCorrect: false },
      { text: "W postaci Lagrange'a dopisanie nowego węzła nie zmienia istniejących wielomianów bazowych $L_i(x)$ i wymaga tylko jednego dodania.", isCorrect: false },
      { text: "Postać Lagrange'a zawsze daje wielomian niższego stopnia niż postać Newtona dla tych samych danych.", isCorrect: false }
    ],
    explanation: "Z jednoznaczności interpolacji wielomianowej Lagrange, Newton i układ z macierzą Vandermonde'a opisują TEN SAM wielomian (więc efekt Rungego jest identyczny — zależy od węzłów, nie od postaci!). Różnica jest czysto algorytmiczna: Newton jest inkrementalny (dodanie węzła to jeden nowy iloraz różnicowy i łatwa ewaluacja uogólnionym Hornerem), a w Lagrange'u trzeba przeliczać wszystkie bazy."
  },
  {
    category: "Pytania autorskie",
    source: "Interpolacja i splajny",
    text: "Porównaj interpolację wielomianową Hermite'a z sześcienną interpolacją sklejaną (cubic spline). Zaznacz prawdziwe zdania:",
    options: [
      { text: "Interpolacja Hermite'a wymaga znajomości nie tylko wartości funkcji $f(x_i)$, lecz również wartości jej pochodnych $f'(x_i)$ w węzłach.", isCorrect: true },
      { text: "Naturalny splajn sześcienny wymaga samych wartości $f(x_i)$ (bez pochodnych w węzłach) i automatycznie zapewnia ciągłość $S'$ oraz $S''$.", isCorrect: true },
      { text: "Kawałkowy splajn Hermite'a (PCHIP) gwarantuje zawsze ciągłość drugiej pochodnej $S''$ w każdym węźle wewnętrznym.", isCorrect: false },
      { text: "Dla $n$ węzłów globalny wielomian interpolacyjny Hermite'a (zgodność $f$ i $f'$) ma stopień co najwyżej $2n - 1$.", isCorrect: true },
      { text: "Splajn sześcienny ma na całej dziedzinie tę samą, stałą trzecią pochodną, identyczną na wszystkich podprzedziałach.", isCorrect: false }
    ],
    explanation: "Globalna interpolacja Hermite'a narzuca $2n$ warunków ($f$ i $f'$ w $n$ węzłach), więc daje wielomian stopnia $\\le 2n-1$. Kawałkowy splajn Hermite'a jest tylko klasy $C^1$ (nie $C^2$!), podczas gdy splajn sześcienny wyznacza gładkie połączenie klasy $C^2$ z samych punktów $(x_i, y_i)$ — ale jego trzecia pochodna może skakać w węzłach wewnętrznych."
  },
  {
    category: "Pytania autorskie",
    source: "Aproksymacja OLS i TLS",
    text: "W źle uwarunkowanych problemach aproksymacji (np. wielomian wysokiego stopnia lub współliniowe cechy) stosuje się regularyzację grzbietową (Ridge / Tichonowa): $\\min_x \\|Ax - b\\|_2^2 + \\lambda \\|x\\|_2^2$ dla $\\lambda > 0$. Co ona powoduje?",
    options: [
      { text: "Równania normalne dla Ridge przyjmują postać $(A^T A + \\lambda I)x = A^T b$, dzięki czemu macierz jest dodatnio określona nawet dla osobliwego $A^T A$.", isCorrect: true },
      { text: "Dodanie $+\\lambda I$ przesuwa wszystkie wartości własne macierzy $A^T A$ o $+\\lambda$, poprawiając jej wskaźnik uwarunkowania.", isCorrect: true },
      { text: "Kara $\\lambda \\|x\\|_2^2$ wymusza wzrost normy współczynników modelu, co zawsze eliminuje obciążenie (bias) na zbiorze uczącym.", isCorrect: false },
      { text: "Regularyzacja Ridge zmniejsza błąd dopasowania na zbiorze uczącym poniżej wyniku zwykłej metody OLS bez regularyzacji.", isCorrect: false },
      { text: "Dla $\\lambda \\to \\infty$ rozwiązanie Ridge dąży do rozwiązania interpolacyjnego o nieskończenie dużej normie $\\|x\\|_2$.", isCorrect: false }
    ],
    explanation: "Dodanie $+\\lambda I$ do półdodatnio określonej $A^T A$ podnosi każdą wartość własną z $\\sigma_i^2$ na $\\sigma_i^2 + \\lambda > 0$ — macierz staje się ściśle dodatnio określona, a jej uwarunkowanie spada! Błąd na zbiorze uczącym jest nieco większy niż w czystym OLS (bo dodajemy karę za normę $x$), ale często dramatycznie poprawia się generalizacja. Dla $\\lambda \\to \\infty$ kara wymusza $x \\to 0$."
  },
  {
    category: "Pytania autorskie",
    source: "Interpolacja i aproksymacja",
    text: "Dlaczego w aproksymacji średniokwadratowej na przedziale $[-1, 1]$ zastąpienie zwykłej bazy potęgowej $\\{1, x, x^2, \\dots, x^n\\}$ bazą wielomianów ortogonalnych (np. Legendre'a) jest tak korzystne numerycznie?",
    options: [
      { text: "Dla bazy potęgowej macierz układu normalnego jest macierzą Hilberta, której wskaźnik uwarunkowania rośnie wykładniczo wraz z $n$.", isCorrect: true },
      { text: "Dla bazy wielomianów ortogonalnych macierz układu normalnego staje się diagonalna, dzięki czemu każdy współczynnik liczy się niezależnie.", isCorrect: true },
      { text: "Zwiększenie stopnia aproksymacji o $1$ w bazie ortogonalnej nie zmienia już wcześniej wyznaczonych współczynników niższych stopni.", isCorrect: true },
      { text: "Wielomiany Legendre'a rozpinają szerszą przestrzeń funkcji niż baza potęgowa $\\{1, x, \\dots, x^n\\}$, pozwalając aproksymować funkcje nieciągłe bez błędu.", isCorrect: false },
      { text: "Dla bazy ortogonalnej macierz Grama ma wszystkie elementy poza przekątną równe $1$, a na przekątnej same zera.", isCorrect: false }
    ],
    explanation: "Baza potęgowa i baza wielomianów Legendre'a stopnia $\\le n$ rozpinają DOKŁADNIE TĘ SAMĄ przestrzeń wielomianów! Jednak w bazie potęgowej macierz Grama (macierz Hilberta $h_{ij} = \\int x^{i+j} dx$) jest koszmarnie źle uwarunkowana, podczas gdy w bazie ortogonalnej iloczyny skalarne $\\langle P_i, P_j \\rangle = 0$ dla $i \\ne j$ — macierz staje się DIAGONALNA, a dodanie $P_{n+1}$ nie zmienia starych współczynników!"
  },
  {
    category: "Pytania autorskie",
    source: "Aproksymacja OLS i TLS",
    text: "W zbiorze danych pomiarowych znajduje się kilka silnych wartości odstających (outliers — grubych błędów pomiarowych). Jak reagują na nie różne kryteria aproksymacji?",
    options: [
      { text: "Klasyczna metoda najmniejszych kwadratów (norma $\\ell_2$) jest bardzo wrażliwa na outliery, bo podnosi duże reszty do kwadratu.", isCorrect: true },
      { text: "Minimalizacja sumy modułów błędów (norma $\\ell_1$) jest znacznie bardziej odporna na pojedyncze wartości odstające niż OLS.", isCorrect: true },
      { text: "Minimalizacja błędu maksymalnego (norma Czebyszewa $\\ell_\\infty$) jest najbardziej odporna na pojedynczy gruby błąd pomiarowy ze wszystkich norm.", isCorrect: false },
      { text: "Funkcja straty Hubera łączy zachowanie kwadratowe dla małych reszt (gładkość) z liniowym dla dużych reszt (odporność na outliery).", isCorrect: true },
      { text: "Zwiększenie stopnia wielomianu aproksymującego w metodzie OLS automatycznie uodparnia dopasowanie na pojedyncze outliery.", isCorrect: false }
    ],
    explanation: "Im wyższe $p$ w normie $\\ell_p$, tym większą wagę dostaje pojedynczy outlier! Dlatego $\\ell_\\infty$ (minimax) jest NAJBARDZIEJ wrażliwa na pojedynczy błąd (cała prosta ciągnie do jednego złego punktu!), $\\ell_2$ (OLS) też mocno reaguje przez kwadraty, a $\\ell_1$ i strata Hubera są odporne (robust regression)."
  },

  // --- O. Dodatkowe: Rozkład SVD (3 pytania) ---
  {
    category: "Pytania autorskie",
    source: "Rozkład SVD i zastosowania",
    text: "Rozważmy geometryczną interpretację rozkładu SVD rzeczywistej macierzy $A = U \\Sigma V^T \\in \\mathbb{R}^{2 \\times 2}$ o wartościach szczególnych $\\sigma_1 > \\sigma_2 > 0$. Zaznacz wszystkie prawdziwe zdania:",
    options: [
      { text: "Obrazem okręgu jednostkowego $\\{\\|x\\|_2 = 1\\}$ pod działaniem macierzy $A$ jest elipsa o półosiach długości $\\sigma_1$ oraz $\\sigma_2$.", isCorrect: true },
      { text: "Kierunki głównych półosi tej elipsy wyznaczają lewostronne wektory osobliwe (kolumny macierzy $U$).", isCorrect: true },
      { text: "Działanie $Ax = U(\\Sigma(V^T x))$ można rozłożyć kolejno na: obrót/odbicie ($V^T$), skalowanie wzdłuż osi ($\\Sigma$) i drugi obrót/odbicie ($U$).", isCorrect: true },
      { text: "Prawostronne wektory osobliwe (kolumny $V$) są wektorami na okręgu jednostkowym, które przechodzą dokładnie na półosie elipsy ($A v_i = \\sigma_i u_i$).", isCorrect: true },
      { text: "Dla dowolnej macierzy niesymetrycznej $A$ obrazem okręgu jednostkowego może być kwadrat lub wielokąt o ostrych narożnikach.", isCorrect: false }
    ],
    explanation: "Każde przekształcenie liniowe w $\\mathbb{R}^2$ (nawet niesymetryczne!) zamienia okrąg jednostkowy w elipsę (lub odcinek/punkt, gdy jest osobliwe). Kolumny $V$ to ortogonalne kierunki na okręgu wejściowym, które przechodzą w ortogonalne półosie elipsy wyjściowej $\\sigma_i u_i$ — to najlepsza wizualna intuicja rozkładu SVD!"
  },
  {
    category: "Pytania autorskie",
    source: "Rozkład SVD i zastosowania",
    text: "Chcemy numerycznie wyznaczyć rząd macierzy $A_{m \\times n}$ z zaszumionymi danymi pomiarowymi w arytmetyce `double`. Jak należy to zrobić i dlaczego?",
    options: [
      { text: "Najbardziej wiarygodną metodą jest SVD i zliczenie wartości szczególnych większych od ustalonego progu (tolerancji).", isCorrect: true },
      { text: "W arytmetyce `double` macierz niepełnego rzędu ma zwykle najmniejsze $\\sigma_i \\approx 10^{-16}$ zamiast dokładnego $0$.", isCorrect: true },
      { text: "Obliczenie wyznacznika $\\det(A)$ i sprawdzenie warunku $\\det(A) == 0$ jest najbardziej niezawodnym testem numerycznym na rząd macierzy kwadratowej.", isCorrect: false },
      { text: "Najmniejsza wartość szczególna $\\sigma_n$ mierzy wyłącznie sumę błędów zaokrągleń i nie ma związku z odległością $A$ od macierzy osobliwych.", isCorrect: false },
      { text: "Próg odcięcia zerowych wartości szczególnych powinien wynosić zawsze dokładnie $1.0$, niezależnie od skali elementów macierzy $A$.", isCorrect: false }
    ],
    explanation: "Wyznacznik jest fatalnym testem osobliwości (bo zależy od skali jak $c^n$!), podczas gdy SVD mówi nam wprost: $\\sigma_n$ to dokładna odległość $A$ od najbliższej macierzy osobliwej w normie $\\|\\cdot\\|_2$! Dlatego `numpy.linalg.matrix_rank` używa SVD z relatywnym progiem proporcjonalnym do $\\sigma_1 \\cdot \\max(m,n) \\cdot \\varepsilon_{\\text{mach}}$."
  },
  {
    category: "Pytania autorskie",
    source: "Rozkład SVD i zastosowania",
    text: "Porównaj trzy standardowe metody rozwiązywania liniowego zadania najmniejszych kwadratów $\\min_x \\|Ax - b\\|_2$ dla macierzy $A_{m \\times n}$ ($m > n$): równania normalne (Cholesky na $A^T A$), rozkład QR oraz rozkład SVD.",
    options: [
      { text: "Równania normalne są najszybsze, ale podnoszą wskaźnik uwarunkowania do kwadratu ($\\kappa(A^T A) = \\kappa(A)^2$).", isCorrect: true },
      { text: "Rozkład QR (np. Householdera) jest wolniejszy niż równania normalne, ale unika kwadratowania $\\kappa(A)$ i jest dużo stabilniejszy.", isCorrect: true },
      { text: "Rozkład SVD jest najdroższy obliczeniowo, lecz najstabilniejszy i jako jedyny naturalnie obsługuje macierze o niepełnym rzędzie kolumnowym.", isCorrect: true },
      { text: "Równania normalne są zawsze najdokładniejsze ze wszystkich trzech metod, ponieważ mnożenie $A^T A$ uśrednia błędy zaokrągleń w wierszach.", isCorrect: false },
      { text: "Rozkład QR daje mniejszy błąd tylko dla macierzy kwadratowych ($m = n$), a dla macierzy prostokątnych nie można go zastosować.", isCorrect: false }
    ],
    explanation: "Piękne podsumowanie trzech wykładów (LU/Cholesky, QR, SVD) w jednym pytaniu! Spektrum kompromisu szybkość vs stabilność: równania normalne (najtańsze, ale $\\kappa^2$ i wymaga pełnego rzędu) $\\to$ QR (złoty środek, pracuje w $\\kappa$) $\\to$ SVD (najdroższe, ale bezkonkurencyjne numerycznie i daje rozwiązanie minimalnej normy nawet dla niepełnego rzędu!)."
  },

  // --- P. Dodatkowe: Optymalizacja (4 pytania) ---
  {
    category: "Pytania autorskie",
    source: "Optymalizacja",
    text: "Rozważmy dobór długości kroku $\\alpha$ (learning rate / line search) w metodach gradientowych $x_{k+1} = x_k - \\alpha \\nabla f(x_k)$. Zaznacz wszystkie prawdziwe stwierdzenia:",
    options: [
      { text: "Zbyt duży stały krok $\\alpha$ może spowodować przeskakiwanie nad minimum, oscylacje, a nawet rozbieżność algorytmu.", isCorrect: true },
      { text: "Zbyt mały krok $\\alpha$ gwarantuje bezpieczniejszy spadek, ale sprawia, że zbieżność jest bardzo powolna.", isCorrect: true },
      { text: "Przeszukiwanie liniowe z cofaniem (backtracking / warunek Armijo) zmniejsza krok tak długo, aż zapewni wystarczający spadek wartości funkcji celu.", isCorrect: true },
      { text: "Zwiększanie stałego kroku $\\alpha$ w nieskończoność zawsze przyspiesza zbieżność metody gradientu prostego dla funkcji kwadratowej.", isCorrect: false },
      { text: "W metodzie Newtona z przeszukiwaniem liniowym nigdy nie wolno sprawdzać pełnego kroku $\\alpha = 1$, bo powoduje to utratę zbieżności kwadratowej.", isCorrect: false }
    ],
    explanation: "Dla funkcji kwadratowej z hesjanem $H$ gradient prosty zbiega wyłącznie dla $0 < \\alpha < 2/\\lambda_{\\max}$ — powyżej tego progu wybucha! Backtracking (warunek Armijo) startuje w Newtonie właśnie od pełnego kroku $\\alpha = 1$ (aby zachować zbieżność kwadratową blisko rozwiązania!) i skraca go tylko wtedy, gdy funkcja nie spada wystarczająco."
  },
  {
    category: "Pytania autorskie",
    source: "Optymalizacja",
    text: "Rozważmy zadanie optymalizacji z ograniczeniem równościowym: $\\min_x f(x)$ przy warunku $g(x) = 0$. Jakie są główne intuicje metod rozwiązywania tego problemu?",
    options: [
      { text: "W punkcie ekstremum warunkowego gradient funkcji celu jest równoległy do gradientu warunku ($\\nabla f = \\lambda \\nabla g$).", isCorrect: true },
      { text: "Geometrycznie oznacza to, że poziomica funkcji celu $f$ jest styczna do krzywej ograniczenia $g(x) = 0$.", isCorrect: true },
      { text: "Metoda funkcji kary wymaga jawnego wyznaczenia wszystkich mnożników Lagrange'a jeszcze przed rozpoczęciem optymalizacji bez ograniczeń.", isCorrect: false },
      { text: "W punkcie minimum warunkowego musi zawsze zachodzić $\\nabla f(x^*) = 0$, dokładnie tak jak w optymalizacji bez ograniczeń.", isCorrect: false },
      { text: "Zwiększanie parametru kary $\\rho \\to \\infty$ w metodzie funkcji kary poprawia uwarunkowanie hesjanu zadania pomocniczego.", isCorrect: false }
    ],
    explanation: "Na krzywej $g(x)=0$ nie możemy poruszać się w dowolnym kierunku, lecz tylko stycznie do $g=0$ — dlatego w minimum pochodna kierunkowa wzdłuż stycznej wynosi $0$, czyli $\\nabla f \\parallel \\nabla g$ (a samo $\\nabla f$ zwykle NIE jest zerowe!). Metoda funkcji kary upraszcza zadanie, ale przy dużym $\\rho$ tworzy bardzo wąską dolinę i POGARSZA uwarunkowanie hesjanu."
  },
  {
    category: "Pytania autorskie",
    source: "Optymalizacja",
    text: "Rozważmy niedeterministyczne metody optymalizacji globalnej (np. symulowane wyżarzanie, algorytmy ewolucyjne) w problemach z wieloma minimami lokalnymi. Które zdania są prawdziwe?",
    options: [
      { text: "Symulowane wyżarzanie dopuszcza z pewnym prawdopodobieństwem przyjęcie gorszego rozwiązania, co umożliwia wyjście z minimum lokalnego.", isCorrect: true },
      { text: "W miarę spadku parametru „temperatury” $T$ symulowane wyżarzanie stopniowo przechodzi od szerokiej eksploracji do lokalnej eksploatacji.", isCorrect: true },
      { text: "Algorytmy ewolucyjne i symulowane wyżarzanie gwarantują znalezienie dokładnego minimum globalnego w skończonej, małej liczbie iteracji dla każdej funkcji.", isCorrect: false },
      { text: "Zaletą metod metaheurystycznych jest brak wymogu różniczkowalności funkcji celu (działają też dla funkcji nieciągłych lub dyskretnych).", isCorrect: true },
      { text: "Symulowane wyżarzanie akceptuje wyłącznie kroki ściśle zmniejszające wartość funkcji celu, odrzucając wszystkie ruchy pogarszające.", isCorrect: false }
    ],
    explanation: "Cały sekret symulowanego wyżarzania to kryterium Metropolisa: przyjmuje czasem krok POD GÓRĘ z prawdopodobieństwem $e^{-\\Delta f / T}$, co na początku (wysokie $T$) pozwala wyskakiwać z pułapek lokalnych, a pod koniec (niskie $T$) stabilizuje się w dolinie. Metody te nie wymagają pochodnych, ale w skończonym czasie NIE dają matematycznej gwarancji znalezienia globalnego optimum."
  },
  {
    category: "Pytania autorskie",
    source: "Optymalizacja",
    text: "Porównaj klasy metod optymalizacji: 0. rzędu (np. złoty podział, Nelder-Mead), 1. rzędu (np. GD, Adam, CG) oraz 2. rzędu (np. Newton). Wybierz prawdziwe stwierdzenia:",
    options: [
      { text: "Metody 0. rzędu korzystają wyłącznie z wartości funkcji celu $f(x)$, co czyni je przydatnymi dla zaszumionych lub nieróżniczkowalnych „czarnych skrzynek”.", isCorrect: true },
      { text: "Metody 2. rzędu wykorzystują krzywiznę (hesjan), przez co w pobliżu minimum zbiegają znacznie szybciej (kwadratowo) niż metody 1. rzędu.", isCorrect: true },
      { text: "W zagadnieniach wielowymiarowych (miliony parametrów) metody 1. rzędu dominują nad metodą Newtona ze względu na pamięć $O(n)$ zamiast $O(n^2)$.", isCorrect: true },
      { text: "Metoda złotego podziału wymaga obliczania pierwszej i drugiej pochodnej funkcji, ale nie potrzebuje znajomości jej wartości.", isCorrect: false },
      { text: "Metoda Newtona jest zawsze bezpieczniejsza globalnie od metody złotego podziału dla funkcji unimodalnej na zadanym przedziale $[a, b]$.", isCorrect: false }
    ],
    explanation: "Podział rzędów metod: 0. rząd (tylko $f(x)$ — złoty podział dla 1D unimodalnych, Nelder-Mead dla małego $n$), 1. rząd ($f$ i $\\nabla f$ — pamięć $O(n)$, król dużych wymiarów), 2. rząd ($f, \\nabla f, \\nabla^2 f$ — lokalnie błyskawiczny, ale kosztowny pamięciowo $O(n^2)$ i czasowo $O(n^3)$)."
  },

  // --- Q. Dodatkowe: Całkowanie i różniczkowanie numeryczne (4 pytania) ---
  {
    category: "Pytania autorskie",
    source: "Całkowanie numeryczne",
    text: "Rozważmy złożony wzór trapezów (błąd $O(h^2)$) oraz złożony wzór Simpsona (błąd $O(h^4)$) dla gładkiej funkcji $f(x)$ na przedziale $[a, b]$. Co się dzieje przy dwukrotnym zagęszczeniu siatki ($h \\to h/2$)?",
    options: [
      { text: "W złożonym wzorze trapezów błąd maleje w przybliżeniu $4$-krotnie, a w złożonym wzorze Simpsona aż $16$-krotnie.", isCorrect: true },
      { text: "Złożone kwadratury niskiego stopnia są bezpieczniejsze niż jedna kwadratura Newtona-Cotesa bardzo wysokiego stopnia na całym $[a, b]$.", isCorrect: true },
      { text: "W złożonym wzorze Simpsona liczba podprzedziałów musi być parzysta, aby każdy segment obejmował trzy węzły (parabolę).", isCorrect: true },
      { text: "W złożonym wzorze trapezów dwukrotne zmniejszenie kroku $h$ zmniejsza błąd dokładnie $2$-krotnie, ponieważ wzór ma rząd $p = 1$.", isCorrect: false },
      { text: "W złożonym wzorze Simpsona wagi wewnętrznych węzłów są identyczne dla wszystkich punktów — wynoszą zawsze dokładnie $1$.", isCorrect: false }
    ],
    explanation: "Uwaga na podchwytliwą różnicę: prosty wzór trapezów ma rząd wielomianowy $p=1$ (dokładny dla funkcji liniowych), ale jego błąd złożony skaluje się jak $O(h^2)$ — więc zmniejszenie $h$ dwa razy zmniejsza błąd $2^2 = 4$-krotnie! Analogicznie złożony Simpson ma błąd $O(h^4)$ (z wagami $1, 4, 2, 4, \\dots, 4, 1$ i parzystą liczbą przedziałów), więc przy $h/2$ błąd spada aż $2^4 = 16$-krotnie!"
  },
  {
    category: "Pytania autorskie",
    source: "Całkowanie numeryczne",
    text: "Jak działają adaptacyjne metody całkowania numerycznego (np. adaptacyjny Simpson lub `scipy.integrate.quad`) w porównaniu do kwadratur na stałej siatce równomiernej?",
    options: [
      { text: "Szacują lokalny błąd na podprzedziale (porównując wynik zgrubny z dokładniejszym) i dzielą dalej wyłącznie podprzedziały o zbyt dużym błędzie.", isCorrect: true },
      { text: "Pozwalają osiągnąć zadaną tolerancję znacznie mniejszą liczbą wywołań funkcji $f(x)$, gdy funkcja ma lokalne ostre piki i szerokie płaskie obszary.", isCorrect: true },
      { text: "Adaptacyjna kwadratura gwarantuje wykrycie nieskończenie wąskiego piku funkcji nawet wtedy, gdy żaden z początkowych węzłów w niego nie trafi.", isCorrect: false },
      { text: "Na płaskim fragmencie przedziału kwadratura adaptacyjna zagęszcza siatkę najbardziej, aby wyrównać liczbę punktów względem obszarów stromych.", isCorrect: false },
      { text: "Całkowanie adaptacyjne wymaga, aby użytkownik znał z góry dokładną wartość analityczną całki do oceny błędu.", isCorrect: false }
    ],
    explanation: "Adaptacja zagęszcza węzły tam, gdzie krzywizna/zmienność jest duża, a oszczędza ewaluacje na gładkich fragmentach. Ma jednak słaby punkt wspólny wszystkim kwadraturom próbkowym: jeśli bardzo wąski pik leży między początkowymi węzłami (gdzie funkcja jest płaska), algorytm może go przeoczyć i przedwcześnie zaakceptować podprzedział!"
  },
  {
    category: "Pytania autorskie",
    source: "Różniczkowanie numeryczne",
    text: "Analizujemy całkowity błąd różniczkowania numerycznego (suma błędu obcięcia i błędu zaokrągleń) jako funkcję kroku $h$ dla ilorazu w przód ($O(h)$) oraz centralnego ($O(h^2)$) w `double` ($\\varepsilon \\approx 10^{-16}$). Wybierz zdania prawdziwe:",
    options: [
      { text: "Wykres błędu w skali log-log przypomina literę „V”: dla dużych $h$ dominuje błąd obcięcia, a dla małych błąd zaokrągleń ($\\sim \\varepsilon/h$).", isCorrect: true },
      { text: "Optymalny krok dla różnicy w przód to $h \\sim \\varepsilon^{1/2} \\approx 10^{-8}$, a dla różnicy centralnej jest większy: $h \\sim \\varepsilon^{1/3} \\approx 10^{-5}$.", isCorrect: true },
      { text: "Przy optymalnym kroku różnica centralna daje mniejszy błąd ($\\sim 10^{-11}$) niż różnica w przód ($\\sim 10^{-8}$).", isCorrect: true },
      { text: "Aby uzyskać najlepszą dokładność różnicy centralnej w `double`, należy użyć mniejszego kroku $h$ niż dla różnicy w przód (np. $h = 10^{-12}$).", isCorrect: false },
      { text: "Zmniejszanie kroku $h$ aż do `realmin` ($10^{-308}$) monotonicznie redukuje błąd końcowy dowolnego ilorazu różnicowego w arytmetyce rzeczywistej.", isCorrect: false }
    ],
    explanation: "Przepiękna, kontrintuicyjna własność z Wykładu 8! Dla różnicy w przód minimalizujemy $c_1 h + c_2 \\varepsilon/h \\implies h_{\\text{opt}} \\sim \\varepsilon^{1/2} \\approx 10^{-8}$ (błąd $\\sim 10^{-8}$). Dla różnicy centralnej minimalizujemy $c_1 h^2 + c_2 \\varepsilon/h \\implies h_{\\text{opt}} \\sim \\varepsilon^{1/3} \\approx 10^{-5}$ — krok jest WIĘKSZY o 3 rzędy wielkości, a mimo to błąd końcowy $\\sim \\varepsilon^{2/3} \\approx 10^{-11}$ jest aż 1000× MNIEJSZY!"
  },
  {
    category: "Pytania autorskie",
    source: "Całkowanie i różniczkowanie numeryczne",
    text: "Na czym polega idea ekstrapolacji Richardsona, wykorzystywana m.in. w metodzie Romberga oraz do podnoszenia rzędu ilorazów różnicowych?",
    options: [
      { text: "Łączy liniowo przybliżenia dla dwóch kroków (np. $h$ i $h/2$), aby wyzerować wiodący wyraz błędu obcięcia.", isCorrect: true },
      { text: "Podnosi rząd dokładności (np. z $O(h^2)$ do $O(h^4)$) bez znajomości stałej przy $h^p$ ani wzoru na wyższe pochodne.", isCorrect: true },
      { text: "Wymaga znajomości dokładnej wartości analitycznej pochodnej wyższego rzędu, inaczej nie usuwa wiodącego błędu.", isCorrect: false },
      { text: "Ekstrapolacja Richardsona całkowicie eliminuje błędy zaokrągleń, dlatego można ją powtarzać w nieskończoność przy malejącym $h$.", isCorrect: false },
      { text: "Działa wyłącznie w całkowaniu numerycznym i nie można jej zastosować do formuł różniczkowania numerycznego.", isCorrect: false }
    ],
    explanation: "Jeżeli $A(h) = A + C h^p + O(h^q)$, to $A(h/2) = A + C (h/2)^p + O(h^q)$ — odpowiednia kombinacja $\\frac{2^p A(h/2) - A(h)}{2^p - 1}$ całkowicie kasuje nieznany składnik $C h^p$! Działa tak samo w całkowaniu (złożone trapezy $\\to$ Simpson $\\to$ metoda Romberga!) jak w różniczkowaniu, ale dla bardzo małych $h$ nie usuwa błędów zaokrągleń."
  },

  // =========================================================================
  // CZĘŚĆ II: KOMPLEKSOWE PYTANIA W STYLU PROWADZĄCEGO — WYKŁADY I LABY (120 pytań)
  // =========================================================================

  // --- R. Wykład 1 & Lab 1–2: Wstęp, błędy numeryczne, IEEE 754, Python/NumPy (18 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Wykład 1: Wstęp i błędy",
    text: "Czym różnią się metody numeryczne od obliczeń symbolicznych (Wykład 1)? Zaznacz wszystkie prawdziwe stwierdzenia:",
    options: [
      { text: "Metody numeryczne operują na konkretnych liczbach, a obliczenia symboliczne na wyrażeniach algebraicznych.", isCorrect: true },
      { text: "Metody numeryczne pozwalają rozwiązywać zadania bez wzorów ogólnych (np. równania stopnia $> 4$).", isCorrect: true },
      { text: "Podstawowymi kryteriami oceny algorytmu numerycznego są koszt (czas) obliczeń oraz dokładność wyniku.", isCorrect: true },
      { text: "Obliczenia symboliczne potrafią zawsze wyznaczyć zwarty wzór algebraiczny dla każdej całki oznaczonej.", isCorrect: false },
      { text: "Metody numeryczne nie są używane w uczeniu maszynowym.", isCorrect: false }
    ],
    explanation: "Z Wykładu 1: metody numeryczne rozwiązują zadania za pomocą operacji na liczbach (oceniane przez koszt i dokładność) i stanowią fundament współczesnych algorytmów analizy danych oraz uczenia maszynowego. Pozwalają rozwiązywać zadania, dla których nie istnieje ogólny wzór symboliczny (np. równania stopnia $\\ge 5$ z tw. Abela-Ruffiniego)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 1: Wstęp i błędy",
    text: "Jak na Wykładzie 1 zdefiniowano zadanie numeryczne oraz algorytm numeryczny?",
    options: [
      { text: "Zadanie numeryczne opisuje jednoznacznie związek między danymi wejściowymi a wynikami.", isCorrect: true },
      { text: "Algorytm to jednoznaczny opis skończonej sekwencji operacji przekształcających wejście w wyjście.", isCorrect: true },
      { text: "Algorytm numeryczny może z definicji składać się z nieskończonej liczby kroków bez żadnego kryterium zakończenia obliczeń i warunku stopu.", isCorrect: false },
      { text: "Zadanie numeryczne oraz algorytm numeryczny to pojęcia tożsame — każdy problem matematyczny ma wyłącznie jeden algorytm rozwiązania.", isCorrect: false },
      { text: "W analizie błędów dodawanie i mnożenie liczb całkowitych (bez przepełnienia) zawsze generuje błąd zaokrąglenia mantysy.", isCorrect: false }
    ],
    explanation: "Zadanie (problem) opisuje relację wejście $\\to$ wyjście, natomiast algorytm to konkretna, skończona procedura obliczeniowa (dla jednego zadania istnieje wiele algorytmów o różnej stabilności i koszcie!). Dodawanie i mnożenie liczb całkowitych nie wprowadza błędów zaokrągleń, o ile wynik mieści się w zakresie typu."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 1: Wstęp i błędy",
    text: "Jakie są trzy główne źródła błędów w obliczeniach numerycznych omówione na Wykładzie 1?",
    options: [
      { text: "Dane wejściowe: błędy pomiarowe oraz błędy reprezentacji przy zapisie w pamięci.", isCorrect: true },
      { text: "Operacje arytmetyczne: przenoszenie wcześniejszych błędów oraz nowe błędy zaokrągleń.", isCorrect: true },
      { text: "Algorytm: błąd obcięcia wynikający z przerwania nieskończonego procesu po skończonej liczbie kroków.", isCorrect: true },
      { text: "Wyłącznie błędy składniowe kodu oraz taktowanie procesora.", isCorrect: false },
      { text: "Błąd zaokrąglenia występuje wyłącznie przy wczytywaniu danych z pliku, a operacje arytmetyczne są zawsze bezbłędne.", isCorrect: false }
    ],
    explanation: "Wykład 1 wyróżnia 3 źródła: (1) dane wejściowe (błąd pomiaru + reprezentacji), (2) operacje arytmetyczne (propagacja + zaokrąglenia — nawet działanie na dokładnie zapisanych liczbach może wymagać zaokrąglenia wyniku!), (3) algorytm (błąd obcięcia / truncation error)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 1: Wstęp i błędy",
    text: "Porównaj błąd bezwzględny $\\Delta = |x_0 - x|$ oraz błąd względny $\\delta = \\frac{|x_0 - x|}{|x_0|}$ (Wykład 1). Które stwierdzenia są prawdziwe?",
    options: [
      { text: "Błąd bezwzględny $1\\text{ mm}$ ma inne znaczenie dla odległości między miastami niż dla grubości włosa.", isCorrect: true },
      { text: "Błędu względnego nie należy stosować, gdy dokładna wartość $x_0$ jest równa lub bliska zeru.", isCorrect: true },
      { text: "Błąd względny jest zawsze dobrze określony dla $x_0 = 0$.", isCorrect: false },
      { text: "Błąd bezwzględny i względny przyjmują zawsze tę samą wartość dla $x_0 > 0$.", isCorrect: false },
      { text: "Błąd względny ma tę samą jednostkę co mierzone dane (np. metry).", isCorrect: false }
    ],
    explanation: "Błąd bezwzględny zależy od skali zjawiska ($1\\text{ mm}$ to ogromny błąd dla mikroskopu i znikomy dla dystansu 100 km). Błąd względny uniezależnia ocenę od skali, ale traci sens (lub wybucha) dla $x_0 \\approx 0$."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 1: IEEE 754",
    text: "Jak na Wykładzie 1 określono dokładność maszynową $\\varepsilon$ oraz maksymalny względny błąd zaokrąglenia w IEEE 754?",
    options: [
      { text: "Dokładność maszynowa $\\varepsilon$ to odległość między $1$ a najmniejszą reprezentowalną liczbą większą od $1$.", isCorrect: true },
      { text: "Dla liczb znormalizowanych maksymalny względny błąd zaokrąglenia wynosi $\\varepsilon / 2$.", isCorrect: true },
      { text: "Dla liczb nieznormalizowanych (subnormal) maksymalny względny błąd zaokrąglenia przekracza $\\varepsilon / 2$.", isCorrect: true },
      { text: "Dokładność maszynowa $\\varepsilon$ jest równa maksymalnemu błędowi bezwzględnemu dla dowolnie dużej liczby zmiennoprzecinkowej w formacie `double`.", isCorrect: false },
      { text: "Dla liczb nieznormalizowanych błąd względny zaokrąglenia wynosi zawsze zero.", isCorrect: false }
    ],
    explanation: "Slajdy 21 i 23 Wykładu 1: dla liczb znormalizowanych ($1.m_1 m_2 \\dots \\cdot 2^c$) maksymalny względny błąd zaokrąglenia to dokładnie $\\varepsilon/2$ (w `double`: $2^{-53} \\approx 1.11 \\cdot 10^{-16}$). Dla liczb nieznormalizowanych ($0.m_1 m_2 \\dots \\cdot 2^{-1022}$) tracimy wiodące cyfry znaczące, więc błąd względny rośnie powyżej $\\varepsilon/2$."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 1: IEEE 754",
    text: "W jaki sposób kodowana jest cecha (wykładnik) oraz wartości specjalne w formacie IEEE 754 `double` (1 bit znaku, 11 bitów cechy, 52 bity mantysy)?",
    options: [
      { text: "Cecha jest kodowana z przesunięciem (bias) równym $1023$, a nie w kodzie uzupełnieniowym U2.", isCorrect: true },
      { text: "Zakres wykładników znormalizowanych to $[-1022, 1023]$, bo kody `000` i `7ff` (hex) są specjalne.", isCorrect: true },
      { text: "Cecha `000` z niezerową mantysą oznacza liczby subnormal z niejawnym bitem `0` zamiast `1`.", isCorrect: true },
      { text: "Cecha `7ff` z zerową mantysą koduje `Inf`, a z niezerową mantysą koduje wartość `NaN`.", isCorrect: true },
      { text: "Wszystkie $2^{11} = 2048$ kombinacji bitów cechy służą wyłącznie do zapisu liczb znormalizowanych o niejawnym bicie równym `1`.", isCorrect: false }
    ],
    explanation: "Kodowanie z przesunięciem $+1023$ ułatwia sprzętowe porównywanie liczb jak zwykłych intów! Skrajne wartości cechy (`000` i `7ff`) obsługują zero (`+0`, `-0`), liczby subnormal (do $\\approx 4.94 \\cdot 10^{-324}$), `±Inf` oraz `NaN`."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 2: IEEE 754",
    text: "Na Laboratorium 2 badano w zapisie szesnastkowym, które liczby `float64` mają tę samą mantysę, a które tę samą cechę $c$. Zaznacz wszystkie poprawne wnioski:",
    options: [
      { text: "Tę samą mantysę mają liczby różniące się mnożeniem lub dzieleniem przez całkowitą potęgę dwójki ($x_1 \\cdot 2^k$).", isCorrect: true },
      { text: "W każdym przedziale $[2^c, 2^{c+1})$ dla ustalonej cechy $c$ znajduje się dokładnie $2^{52}$ liczb dokładnie reprezentowanych.", isCorrect: true },
      { text: "Odległość między sąsiednimi liczbami (krok ULP) w przedziale $[2^c, 2^{c+1})$ maleje dwukrotnie wraz z każdym wzrostem cechy $c$ o $1$.", isCorrect: false },
      { text: "W przedziale $[1024, 2048)$ znajduje się dokładnie tysiąc razy więcej liczb reprezentowanych w `double` niż w przedziale $[1, 2)$.", isCorrect: false },
      { text: "Liczby znormalizowane o ustalonej cesze $c$ zajmują zawsze przedział o stałej długości $1$, niezależnie od wartości wykładnika $c$.", isCorrect: false }
    ],
    explanation: "Każdy przedział $[2^c, 2^{c+1})$ ma dokładnie $2^{52}$ liczb (tyle, ile kombinacji bitów mantysy!). Ponieważ długość przedziału $2^c$ podwaja się co każdą cechę, krok ULP rośnie dwukrotnie ($2^{c-52}$), dzięki czemu maksymalny błąd względny pozostaje stały ($\\varepsilon/2$)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 1: Analiza błędów",
    text: "Co wynika z różniczkowej analizy błędu pojedynczych operacji arytmetycznych omówionej na Wykładzie 1 (gdzie dodawanie i odejmowanie rozważamy dla argumentów tego samego znaku)?",
    options: [
      { text: "Mnożenie liczby zaburzonej przez dokładną stałą $y = a \\cdot x$ nie zmienia jej błędu względnego ($\\Delta y / y \\approx \\Delta x / x$).", isCorrect: true },
      { text: "Przy mnożeniu dwóch zaburzonych liczb $y = x_1 \\cdot x_2$ błąd względny wyniku jest w przybliżeniu sumą błędów względnych czynników.", isCorrect: true },
      { text: "Przy dodawaniu dwóch liczb tego samego znaku błąd względny wyniku nie przekracza sumy błędów względnych składników.", isCorrect: true },
      { text: "Jedynie operacja odejmowania dwóch bliskich sobie liczb tego samego znaku może drastycznie wzmocnić błąd względny danych wejściowych.", isCorrect: true },
      { text: "Mnożenie dwóch liczb tego samego znaku wzmacnia błąd względny znacznie silniej niż odejmowanie dwóch niemal równych liczb.", isCorrect: false }
    ],
    explanation: "Z Wykładu 1 (slajdy 29–33): dla $ax$ błąd względny się zachowuje, dla $x_1 x_2$ błędy względne się sumują, dla $x_1 + x_2$ (ten sam znak) błąd względny nie rośnie ponad $\\delta_1 + \\delta_2$. Natomiast w $x_1 - x_2$ mianownik $x_1 - x_2 \\approx 0$ powoduje eksplozję błędu względnego (utratę cyfr znaczących)!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 1: IEEE 754",
    text: "Jakie alternatywne podejścia do klasycznej arytmetyki zmiennoprzecinkowej IEEE 754 wymieniono na zakończenie Wykładu 1?",
    options: [
      { text: "Arytmetyka mieszanej precyzji (mixed-precision arithmetic), łącząca różne formaty (np. `float16`, `float32`, `float64`) dla przyspieszenia obliczeń.", isCorrect: true },
      { text: "Arytmetyka przedziałowa (interval arithmetic), w której każdą liczbę zastępuje się przedziałem gwarantującym zawieranie dokładnej wartości.", isCorrect: true },
      { text: "Format Universal numbers (Posits / Unum) o zmiennej liczbie bitów przeznaczanych na cechę i mantysę.", isCorrect: true },
      { text: "Zapis wszystkich liczb rzeczywistych wyłącznie w kodzie rzymskim, który eliminuje błąd reprezentacji ułamków okresowych.", isCorrect: false },
      { text: "Zastąpienie wszystkich obliczeń zmiennoprzecinkowych typem `bool`, co redukuje błąd zaokrągleń do zera.", isCorrect: false }
    ],
    explanation: "Na slajdzie 35 Wykładu 1 prowadzący wskazuje trzy główne kierunki alternatywne/uzupełniające dla klasycznego IEEE 754: mixed-precision (szeroko używane m.in. na GPU w AI!), arytmetykę przedziałową (gwarantowane oszacowania błędów) oraz Posits (Unum)."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 1: Python i NumPy",
    text: "Jakie dobre praktyki pracy z biblioteką NumPy omówiono na Laboratorium 1?",
    options: [
      { text: "Tablica `numpy.ndarray` jest homogeniczna (wszystkie elementy mają jeden typ danych), co zapewnia wydajność.", isCorrect: true },
      { text: "Typ `numpy.matrix` jest przestarzały (deprecated) — zamiast niego należy używać 2D `ndarray` i operatora `@`.", isCorrect: true },
      { text: "Do przechowywania danych heterogenicznych (różnych typów w kolumnach) służy w NumPy wyłącznie przestarzały typ `np.matrix`.", isCorrect: false },
      { text: "Funkcja `reshape()` pozwala zmienić kształt tablicy na dowolne wymiary, nawet gdy łączna liczba elementów nie zgadza się ze starą tablicą.", isCorrect: false },
      { text: "Funkcja `math.sqrt` jest w obliczeniach wektorowych lepsza od `np.sqrt`, ponieważ działa bezpośrednio na wielowymiarowych tablicach `ndarray`.", isCorrect: false }
    ],
    explanation: "Z Lab 1: `ndarray` jest homogeniczna (do danych heterogenicznych używa się np. `pandas.DataFrame`), `np.matrix` jest deprecated, funkcje `numpy` działają na całych tablicach, a `reshape()` wymaga zachowania łącznej liczby elementów."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 1: Python i NumPy",
    text: "W jaki sposób w obliczeniach numerycznych (Lab 1) sensownie porównuje się dwie macierze $A$ i $B$ pod kątem równości lub podobieństwa?",
    options: [
      { text: "Poprzez obliczenie normy ich różnicy $\\|A - B\\|$ (np. Frobeniusa lub maksimum) i porównanie jej z zadaną tolerancją.", isCorrect: true },
      { text: "Za pomocą funkcji `np.allclose(A, B)`, która porównuje elementy z uwzględnieniem tolerancji względnej i bezwzględnej.", isCorrect: true },
      { text: "Wizualnie, wyświetlając macierz różnicy $|A - B|$ w postaci mapy kolorów (heatmapy) z odpowiednią skalą barw (`cmap`).", isCorrect: true },
      { text: "Wyłącznie za pomocą operatora dokładnej równości `==` dla wszystkich par liczb zmiennoprzecinkowych, bez żadnej tolerancji.", isCorrect: false },
      { text: "Poprzez porównanie samych wyznaczników $\\det(A) == \\det(B)$, co jednoznacznie dowodzi identyczności wszystkich elementów obu macierzy.", isCorrect: false }
    ],
    explanation: "W arytmetyce zmiennoprzecinkowej bezpośrednie `==` niemal zawsze zawodzi przez błędy rzędu $10^{-16}$. Zamiast tego używamy `np.allclose`, normy macierzy różnicy $\\|A - B\\|$ lub wizualizacji graficznej (heatmapy)!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 2: Błędy numeryczne",
    text: "Na Laboratorium 2 przybliżano liczbę $e = \\sum_{n=0}^\\infty \\frac{1}{n!}$ sumami skończonymi dla $k = 5$ oraz $k = 10$. Które stwierdzenia poprawnie opisują występujące tam błędy?",
    options: [
      { text: "Zastąpienie nieskończonego szeregu skończoną sumą do $k$ wprowadza błąd obcięcia (truncation error), równy odrzuconemu ogonowi szeregu.", isCorrect: true },
      { text: "Wraz ze wzrostem $k$ (np. z $5$ do $10$) błąd obcięcia bardzo szybko maleje dzięki silni $n!$ w mianowniku.", isCorrect: true },
      { text: "Obok błędu obcięcia w obliczeniach komputerowych występuje równolegle błąd zaokrąglenia dzielenia i dodawania w `float64`.", isCorrect: true },
      { text: "Dla $k = 5$ głównym źródłem błędu przybliżenia liczby $e$ jest błąd reprezentacji cyfry $1$, a błąd obcięcia wynosi dokładnie zero.", isCorrect: false },
      { text: "Zwiększenie $k$ z $10$ do $1000$ w arytmetyce `double` pozwala wyznaczyć liczbę $e$ dokładnie na 500 miejscach po przecinku.", isCorrect: false }
    ],
    explanation: "Dla małych $k$ (jak $k=5$) dominuje błąd obcięcia szeregu ($\\approx 1.6\\cdot 10^{-3}$). Dla $k \\approx 17$–$18$ wyrazy $1/k!$ spadają poniżej dokładności maszynowej `double` ($\\approx 10^{-16}$), więc dalsze zwiększanie $k$ nie poprawi już wyniku ponad ~16 cyfr znaczących!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 2: IEEE 754",
    text: "Na Laboratorium 2 porównywano zapis szesnastkowy `0.1`, `0.2`, `0.3` oraz `0.1 + 0.2`. Jakie są praktyczne wnioski z tego eksperymentu?",
    options: [
      { text: "Liczby `0.1`, `0.2` i `0.3` mają nieskończone rozwinięcia dwójkowe, więc ich zapis w `float64` jest przybliżony.", isCorrect: true },
      { text: "Suma `0.1 + 0.2` różni się od `0.3` o $1$ ULP, dlatego porównanie `0.1 + 0.2 == 0.3` zwraca `False`.", isCorrect: true },
      { text: "W pętlach na floatach bezpieczniej używać nierówności lub tolerancji niż ścisłego `==`.", isCorrect: true },
      { text: "Zjawisko `0.1 + 0.2 != 0.3` jest specyficznym błędem interpretera Pythona i nie występuje w językach kompilowanych takich jak C czy C++.", isCorrect: false },
      { text: "Liczby `0.1` i `0.2` mają w IEEE 754 zupełnie inne mantysy.", isCorrect: false }
    ],
    explanation: "Uwaga na fajny szczegół z Lab 2: `0.1` (`0x1.999...ap-4`) i `0.2` (`0x1.999...ap-3`) mają DOKŁADNIE TĘ SAMĄ mantysę (różnią się wykładnikiem o 1)! Natomiast `0.1 + 0.2` różni się od `0.3` o 1 ULP w każdym języku zgodnym z IEEE 754, dlatego w pętlach nie używamy ścisłego `==` na floatach."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 2: Błędy numeryczne",
    text: "W Zadaniu 3 z Laboratorium 2 rozważano dodanie `a = 1.0` oraz `b = 1e-25` w `float64`, które zwraca dokładnie `1.0`. Jak należy zaklasyfikować ten błąd?",
    options: [
      { text: "To błąd zaokrąglenia operacji dodawania: wyrównanie wykładników spycha bity `1e-25` poza mantysę.", isCorrect: true },
      { text: "Obie liczby osobno mieszczą się w `float64` — problem pojawia się dopiero przy dodawaniu różnych skal.", isCorrect: true },
      { text: "Jest to klasyczny błąd obcięcia (truncation error), ponieważ liczba `1e-25` leży poniżej `realmin` i w ogóle nie daje się zapisać w `float64`.", isCorrect: false },
      { text: "Wynik `1.0 + 1e-25 == 1.0` oznacza, że `1e-25` nie mieści się osobno w `float64`.", isCorrect: false },
      { text: "Zamiana kolejności na `1e-25 + 1.0` usuwa problem skali.", isCorrect: false }
    ],
    explanation: "Dodawanie w IEEE 754 JEST przemienne (`a + b == b + a`), choć nie jest łączne! Liczba $10^{-25}$ mieści się doskonale w `float64` (`realmin` $\\approx 2.23 \\cdot 10^{-308}$), więc utrata $10^{-25}$ przy dodaniu do $1.0$ to czysty błąd zaokrąglenia operacji dodawania (wyrównanie wykładników o $25$ rzędów dziesiętnych, podczas gdy mantysa mieści ok. 16 cyfr)."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 2: Błędy numeryczne",
    text: "Na Laboratorium 2 obliczano wyznacznik macierzy $A = \\begin{bmatrix} \\sqrt{2} & 1/113 \\\\ e\\sqrt{2} & e/113 \\end{bmatrix}$ analitycznie oraz funkcją `np.linalg.det(A)`. Co pokazał ten eksperyment?",
    options: [
      { text: "Analitycznie drugi wiersz jest $e$-krotnością pierwszego, więc macierz $A$ jest osobliwa i jej dokładny wyznacznik wynosi $0$.", isCorrect: true },
      { text: "Numerycznie `np.linalg.det(A)` zwraca małą wartość niezerową (rzędu $10^{-18}$), ponieważ $\\sqrt{2}$, $e$ i $1/113$ uległy zaokrągleniu przy zapisie.", isCorrect: true },
      { text: "Bezpośrednie sprawdzanie osobliwości macierzy warunkiem `np.linalg.det(A) == 0` prowadzi w praktyce do fałszywego wniosku, że macierz jest nieosobliwa.", isCorrect: true },
      { text: "Funkcja `np.linalg.det(A)` zwraca zawsze dokładne `0.0` dla każdej macierzy, której wiersze są analitycznie proporcjonalne.", isCorrect: false },
      { text: "Niezerowy wyznacznik numeryczny dowodzi, że w arytmetyce `double` macierz $A$ jest świetnie uwarunkowana i bezpieczna do odwracania.", isCorrect: false }
    ],
    explanation: "Przez zaokrąglenie liczb niewymiernych i ułamka $1/113$ w pamięci komputera zapisana macierz jest minimalnie zaburzoną wersją macierzy osobliwej — ma więc minimalnie niezerowy wyznacznik i astronomiczny wskaźnik uwarunkowania!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 2: Błędy numeryczne",
    text: "W Zadaniu 6 z Laboratorium 2 analizowano metodę Newtona dla $\\cos(x) - x = 0$ z naiwnym warunkiem stopu `abs(x_n - x_prev) == 0`. Dlaczego pętla zatrzymała się dla tego przykładu, lecz ogólnie taki warunek jest ryzykowny?",
    options: [
      { text: "Pętla zatrzymała się, bo w pobliżu rozwiązania poprawka $\\Delta x$ spadła poniżej połowy ULP, więc $x - \\Delta x$ zwróciło identyczną liczbę maszynową.", isCorrect: true },
      { text: "W ogólnym przypadku warunek `== 0` grozi nieskończoną pętlą, gdy iteracje zaczną oscylować między dwoma sąsiednimi liczbami maszynowymi.", isCorrect: true },
      { text: "Poprawna implementacja metody iteracyjnej powinna używać dodatniej tolerancji `eps` oraz zabezpieczenia maksymalną liczbą iteracji `max_iter`.", isCorrect: true },
      { text: "Zatrzymanie przy `x_n == x_prev` oznacza, że komputer znalazł dokładne rozwiązanie analityczne bez żadnego błędu reprezentacji.", isCorrect: false },
      { text: "Warunek `abs(x_n - x_prev) == 0` gwarantuje zatrzymanie w skończonej liczbie kroków dla dowolnej funkcji i dowolnego punktu startowego.", isCorrect: false }
    ],
    explanation: "Kiedy $\\Delta x$ jest mniejsze niż połowa kroku ULP w punkcie $x_n$, wynik $x_n - \\Delta x$ zaokrągla się z powrotem do $x_n$ — stąd zatrzymanie. W wielu funkcjach jednak zaokrąglenie przeskakuje w kółko między dwiema sąsiednimi liczbami (cykl 2-elementowy) i pętla bez `eps` i `max_iter` wisi w nieskończoność!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 2: Błędy numeryczne",
    text: "W zadaniu domowym z Laboratorium 2 obliczano ciąg $G(p) = \\frac{1}{p}\\left[10^p(1 + p\\pi^* \\cdot 10^{-p}) - 10^p\\right]$ dla $p = 1, 2, \\dots, 20$. Co zaobserwowano?",
    options: [
      { text: "Analitycznie wyrażenie $G(p)$ nie zależy od $p$ i dla każdego $p$ wynosi dokładnie stałą $\\pi^*$.", isCorrect: true },
      { text: "Numerycznie wraz ze wzrostem $p$ liczba cyfr znaczących gwałtownie maleje (przez dodawanie małego składnika do $1$ i odejmowanie wielkich $10^p$).", isCorrect: true },
      { text: "Dla $p \\ge 16$ składnik $p\\pi^* \\cdot 10^{-p}$ ginie całkowicie w zaokrągleniu przy dodawaniu do $1$, przez co wynik spada do zera (100% błędu).", isCorrect: true },
      { text: "Błąd maleje wraz ze wzrostem $p$, ponieważ mnożenie przez coraz większe $10^p$ zwiększa rozdzielczość mantysy.", isCorrect: false },
      { text: "Błąd w tym przykładzie jest wyłącznie błędem obcięcia, ponieważ nie da się obliczyć $10^p$ dokładnie dla $p \\le 20$.", isCorrect: false }
    ],
    explanation: "To świetna ilustracja kombinacji „problemu skali” (dodawanie $p\\pi^* 10^{-p}$ do $1$ ucina kolejne cyfry $\\pi^*$) i katastrofalnego odejmowania ($10^p(\\dots) - 10^p$). Z każdym wzrostem $p$ o $1$ tracimy jedną cyfrę dziesiętną $\\pi^*$, aż ok. $p=16$ wynik staje się dokładnym zerem!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 2: Błędy numeryczne",
    text: "W Zadaniu 4 z Laboratorium 2 obliczano kolejno `a = 0.3`, `b = 1e-13`, `c = a - b`, `d = a - c`. Dlaczego zmienna `d` nie jest numerycznie równa `b`?",
    options: [
      { text: "Analitycznie $d = b$, ale w $c = 0.3 - 10^{-13}$ większość bitów mantysy zajmuje $0.3$, obcinając dolne bity $b$.", isCorrect: true },
      { text: "W kroku $a - c$ odejmujemy dwie niemal równe liczby, więc w `d` zostaje wiarygodnych tylko kilka cyfr.", isCorrect: true },
      { text: "Zmienna `d` jest zawsze numerycznie równa `b`, ponieważ dwie kolejne operacje odejmowania dokładnie znoszą wzajemnie swoje błędy zaokrągleń.", isCorrect: false },
      { text: "Rozbieżność wynika z tego, że liczba `1e-13` leży poniżej `realmin` i przekracza zakres liczb znormalizowanych w `float64`.", isCorrect: false },
      { text: "W arytmetyce `double` wszystkie 16 cyfr dziesiętnych zmiennej `d` pozostają wiarygodne, a różnica pojawia się dopiero na 30. miejscu.", isCorrect: false }
    ],
    explanation: "Różnica rzędów między $0.3$ ($10^{-1}$) a $10^{-13}$ wynosi $12$ rzędów dziesiętnych. Po odjęciu $0.3 - 10^{-13}$ w 16-cyfrowym `double` mieści się tylko ok. $16 - 12 = 4$ cyfr informacji o $b$ — pozostałe zostały bezpowrotnie ucięte!"
  },

  // --- S. Wykład 2 & Lab 3: Równania nieliniowe i zbieżność (10 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Wykład 2: Równania nieliniowe",
    text: "Co oznacza rząd zbieżności $p$ metody iteracyjnej ($|e_{k+1}| \\le C |e_k|^p$) w praktyce obliczeniowej?",
    options: [
      { text: "Przy zbieżności liniowej ($p = 1$) błąd maleje co krok o stały czynnik (np. o połowę w bisekcji).", isCorrect: true },
      { text: "Przy zbieżności kwadratowej ($p = 2$) blisko rozwiązania liczba poprawnych cyfr z grubsza podwaja się co krok.", isCorrect: true },
      { text: "Wyższy rząd zbieżności $p$ gwarantuje automatycznie, że metoda zbiega globalnie z dowolnego punktu startowego bez dodatkowych założeń.", isCorrect: false },
      { text: "Zbieżność kwadratowa ($p = 2$) oznacza, że metoda wymaga zawsze $n^2$ razy więcej iteracji niż metoda liniowa dla tej samej tolerancji.", isCorrect: false },
      { text: "Metoda siecznych ma zbieżność liniową ($p = 1$), wolniejszą od bisekcji, ponieważ używa aż dwóch punktów startowych.", isCorrect: false }
    ],
    explanation: "Rząd zbieżności opisuje tempo malenia błędu LOKALNIE w pobliżu rozwiązania: $p=1$ (stały przyrost cyfr na krok), $p=2$ (podwajanie liczby cyfr co krok — np. $10^{-2} \\to 10^{-4} \\to 10^{-8} \\to 10^{-16}$!), $p=3$ (potrajanie). Wyższy rząd NIE daje jednak gwarancji globalnej zbieżności!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 2: Równania nieliniowe",
    text: "Jak klasyfikuje się metody rozwiązywania równań nieliniowych $f(x) = 0$ na przedziałowe (zamknięte), otwarte i hybrydowe?",
    options: [
      { text: "Metody przedziałowe (bisekcja, regula falsi) utrzymują rozwiązanie wewnątrz przedziału ze zmianą znaku $f(a)f(b) < 0$.", isCorrect: true },
      { text: "Metody otwarte (Newtona-Raphsona, siecznych, punktu stałego) startują z jednego lub dwóch punktów i mogą zbiegać bardzo szybko, ale mogą też być rozbieżne.", isCorrect: true },
      { text: "Metody hybrydowe (np. Brenta-Dekkera) łączą szybkość metod otwartych z gwarancją zbieżności metod przedziałowych.", isCorrect: true },
      { text: "Metoda Newtona-Raphsona jest klasycznym przykładem metody przedziałowej, bo zawsze utrzymuje pierwiastek między $a$ i $b$.", isCorrect: false },
      { text: "Metody otwarte nigdy nie wymagają punktu startowego, ponieważ same przeszukują całą oś rzeczywistą $(-\\infty, +\\infty)$.", isCorrect: false }
    ],
    explanation: "Podział ten porządkuje cały wykład o równaniach nieliniowych: przedziałowe (bezpieczne, wolniejsze) vs otwarte (szybkie lokalnie, bez gwarancji globalnej) vs hybrydowe jak Brent-Dekker (standard biblioteczny)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 2: Równania nieliniowe",
    text: "Które stwierdzenia poprawnie opisują metodę bisekcji dla równania $f(x) = 0$ na przedziale $[a, b]$?",
    options: [
      { text: "Wymaga jedynie ciągłości funkcji $f$ oraz przeciwnych znaków na końcach przedziału ($f(a) \\cdot f(b) < 0$).", isCorrect: true },
      { text: "Liczbę iteracji potrzebnych do osiągnięcia zadanej szerokości przedziału $\\varepsilon$ można dokładnie wyznaczyć z góry przed uruchomieniem pętli.", isCorrect: true },
      { text: "Nie wymaga obliczania pochodnych funkcji i jest odporna na jej lokalne nieregularności (byle była ciągła).", isCorrect: true },
      { text: "Potrafi bez problemu wykryć podwójne miejsce zerowe funkcji $(x - 2)^2 = 0$, ponieważ funkcja przyjmuje tam wartość zero.", isCorrect: false },
      { text: "Zbiega kwadratowo ($p = 2$), ponieważ w każdym kroku mnoży przedział przez połowę jego poprzedniej długości.", isCorrect: false }
    ],
    explanation: "Po $k$ krokach bisekcji szerokość przedziału wynosi $(b-a)/2^k$ — stąd liniowa zbieżność ($p=1$, nie kwadratowa!) i możliwość wyznaczenia dokładnej liczby kroków $k \\ge \\log_2((b-a)/\\varepsilon)$ jeszcze przed startem. Bisekcja nie widzi zer parzystej krotności, bo funkcja nie zmienia tam znaku."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 2: Równania nieliniowe",
    text: "Jaka jest geometryczna interpretacja kroku w metodzie Newtona-Raphsona oraz w metodzie siecznych?",
    options: [
      { text: "W metodzie Newtona prowadzimy styczną w $x_k$ i jako $x_{k+1}$ bierzemy jej przecięcie z osią $OX$.", isCorrect: true },
      { text: "W metodzie siecznych prowadzimy prostą przez dwa ostatnie punkty $(x_{k-1}, f(x_{k-1}))$ i $(x_k, f(x_k))$.", isCorrect: true },
      { text: "Metodę siecznych można rozumieć jako Newtona z pochodną zastąpioną ilorazem różnicowym.", isCorrect: true },
      { text: "W metodzie Newtona zawsze wyznaczamy środek odcinka łączącego dwa ostatnie przybliżenia, całkowicie ignorując nachylenie wykresu funkcji.", isCorrect: false },
      { text: "W metodzie siecznych prowadzimy zawsze poziomą prostą równoległą do osi $OX$ przez punkt $(x_k, f(x_k))$, co eliminuje dzielenie.", isCorrect: false }
    ],
    explanation: "Newton aproksymuje funkcję lokalnie liniowo za pomocą stycznej ($x_{k+1} = x_k - f(x_k)/f'(x_k)$). Metoda siecznych zastępuje $f'(x_k)$ ilorazem $\\frac{f(x_k) - f(x_{k-1})}{x_k - x_{k-1}}$, czyli prowadzi sieczną przez dwa ostatnie punkty."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 3: Wielomian Wilkinsona",
    text: "Na Laboratorium 3 badano wielomian Wilkinsona $W(x) = \\prod_{k=1}^{20} (x - k)$ po minimalnym zaburzeniu jednego ze współczynników. Co wykazał ten eksperyment?",
    options: [
      { text: "Bardzo małe zaburzenie współczynnika (rzędu $10^{-7}$ lub mniejsze) powoduje dramatyczne przesunięcie pierwiastków, a część z nich staje się zespolona.", isCorrect: true },
      { text: "Przykład ten ilustruje skrajnie złe uwarunkowanie problemu wyznaczania pierwiastków wielomianu z jego współczynników w bazie potęgowej.", isCorrect: true },
      { text: "Zjawisko to wynika z samego problemu matematycznego, więc nie znika nawet przy użyciu dokładniejszego algorytmu szukania pierwiastków.", isCorrect: true },
      { text: "Pierwiastki wielomianu Wilkinsona zmieniły się wyłącznie dlatego, że zaburzony wielomian miał niższy stopień niż wyjściowy.", isCorrect: false },
      { text: "Eksperyment pokazał, że dla wielomianu o dobrze rozdzielonych pierwiastkach $1, 2, \\dots, 20$ zadanie jest zawsze świetnie uwarunkowane.", isCorrect: false }
    ],
    explanation: "To najsłynniejszy przykład złego uwarunkowania w historii analizy numerycznej! Mimo że pierwiastki $1, 2, \\dots, 20$ są ładnie rozdzielone, zmiana współczynnika przy $x^{19}$ o $-2^{-23}$ całkowicie demoluje większe pierwiastki (przesuwając je w głąb płaszczyzny zespolonej!)."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 3: Równania nieliniowe",
    text: "W Zadaniu 3–4 z Laboratorium 3 porównywano bisekcję, Newtona-Raphsona i sieczne na funkcji $f(x) = e^{-2x} + x^2 - 1$. Jakie obserwacje uzyskano na wykresach trajektorii iteracji?",
    options: [
      { text: "Metoda Newtona-Raphsona najszybciej (zwykle w kilku iteracjach) zbiegała do pierwiastków, tworząc płaską linię asymptotyczną.", isCorrect: true },
      { text: "W metodzie siecznych zdarzały się gwałtowne wyskoki wartości daleko poza obszar pierwiastków, gdy sieczna przez dwa punkty miała bardzo małe nachylenie.", isCorrect: true },
      { text: "Metoda bisekcji wymagała najwięcej iteracji, ale poruszała się bezpiecznie wewnątrz przedziału bez niekontrolowanych wyskoków.", isCorrect: true },
      { text: "Metoda bisekcji wymagała najmniej iteracji ze wszystkich trzech metod, bo nie potrzebowała obliczania pochodnej.", isCorrect: false },
      { text: "Dobór przedziału lub punktów startowych nie miał żadnego wpływu na to, do którego z pierwiastków zbiegła metoda Newtona.", isCorrect: false }
    ],
    explanation: "Na Lab 3 świetnie widać klasyczny kompromis: Newton wygrywa liczbą kroków (3–8 iteracji), bisekcja jest najwolniejsza ale niezawodna, a sieczne potrafią mocno „wystrzelić”, gdy dwa kolejne punkty leżą po przeciwnych stronach minimum (niemal pozioma sieczna!). Punkt startowy decyduje, do którego z dwóch pierwiastków ($x=0$ czy $x \\approx 0.916$) zbiegnie metoda."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 2: Równania nieliniowe",
    text: "Dlaczego w praktycznych implementacjach solverów równań nieliniowych (Lab 3) łączy się tolerancję (np. $|x_n - x_{n-1}| < \\text{tol}$ lub $|f(x_n)| < \\text{tol}$) z parametrem `max_iter`?",
    options: [
      { text: "Parametr `max_iter` chroni przed nieskończoną pętlą przy rozbieżności, cyklu lub zbyt małej tolerancji.", isCorrect: true },
      { text: "Po zakończeniu pętli trzeba sprawdzić, czy warunek zbieżności został spełniony, a nie tylko limit kroków.", isCorrect: true },
      { text: "Parametr `max_iter` przyspiesza zbieżność kwadratową metody Newtona do sześciennej, redukując liczbę operacji w każdej iteracji.", isCorrect: false },
      { text: "Dla metody bisekcji nie wolno ustawiać limitu `max_iter`, ponieważ metoda zawsze musi dotrzeć do dokładnego zera maszynowego $f(x) = 0$.", isCorrect: false },
      { text: "W arytmetyce `double` każda dodatnia tolerancja (nawet $10^{-50}$) jest zawsze osiągalna dla dowolnego $x \\approx 1$.", isCorrect: false }
    ],
    explanation: "Zabezpieczenie `max_iter` to absolutna podstawa każdej metody iteracyjnej (również w `scipy.optimize` — stąd pole `res.success` informujące, czy algorytm naprawdę zbiegł, czy tylko wyczerpał limit kroków!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 2: Równania nieliniowe",
    text: "Jak uogólnia się metodę Newtona na układ $n$ równań nieliniowych $F(x) = 0$, gdzie $F: \\mathbb{R}^n \\to \\mathbb{R}^n$?",
    options: [
      { text: "Pochodną $f'(x_k)$ zastępuje macierz pierwszych pochodnych cząstkowych — macierz Jacobiego $J(x_k)$.", isCorrect: true },
      { text: "W każdej iteracji wyznaczamy wektor poprawki $\\Delta x_k$ z układu równań liniowych $J(x_k) \\Delta x_k = -F(x_k)$ i aktualizujemy $x_{k+1} = x_k + \\Delta x_k$.", isCorrect: true },
      { text: "W pobliżu prostego rozwiązania (gdy $J(x^*)$ jest nieosobliwa) wielowymiarowa metoda Newtona zachowuje zbieżność kwadratową.", isCorrect: true },
      { text: "W wielowymiarowej metodzie Newtona każdą zmienną $x_i$ aktualizuje się niezależnie, dzieląc $F_i(x)$ przez $x_i$ bez użycia macierzy Jacobiego.", isCorrect: false },
      { text: "Układ nieliniowy $F(x) = 0$ można zawsze rozwiązać w dokładnie jednej iteracji wielowymiarowej metody Newtona, nawet dla funkcji wykładniczych.", isCorrect: false }
    ],
    explanation: "Wielowymiarowy Newton linearyzuje $F(x_k + \\Delta x) \\approx F(x_k) + J(x_k)\\Delta x = 0$, skąd w każdym kroku rozwiązujemy układ liniowy $J(x_k)\\Delta x_k = -F(x_k)$ (przez LU/QR, nie przez odwracanie $J^{-1}$!)."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 5: Łączenie metod",
    text: "W Zadaniu 4 z Laboratorium 5 znano położenie hamującego samochodu z nawigacji $s(t)$ w czterech chwilach czasu i szukano chwili $t^*$, gdy kierowca minął fotoradar na $79.6\\text{ m}$. Jak rozwiązano to zadanie?",
    options: [
      { text: "Najpierw wyznaczono wielomian interpolacyjny $s(t)$ przechodzący przez znane punkty pomiarowe czasu i drogi.", isCorrect: true },
      { text: "Następnie zdefiniowano funkcję $g(t) = s(t) - 79.6$ i znaleziono jej miejsce zerowe metodą bisekcji (lub inną metodą szukania pierwiastków).", isCorrect: true },
      { text: "Zadanie to pokazuje typowy w metodach numerycznych schemat składania kilku algorytmów (interpolacja + równanie nieliniowe).", isCorrect: true },
      { text: "Zamiast równania $s(t) - 79.6 = 0$ wystarczyło obliczyć wyznacznik macierzy pomiarów, który równa się bezpośrednio czasowi $t^*$.", isCorrect: false },
      { text: "Do rozwiązania tego zadania niezbędne było użycie rozkładu SVD macierzy $4 \\times 4$ oraz całkowania Monte Carlo.", isCorrect: false }
    ],
    explanation: "Prowadzący bardzo lubi zadania łączące narzędzia: mając dyskretną tabelę $(t_i, s_i)$, najpierw budujemy ciągły model $s(t)$ (interpolacja), a potem rozwiązujemy równanie $s(t) - 79.6 = 0$ metodą szukania miejsc zerowych!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 10: Łączenie metod",
    text: "W Zadaniu 2 z Laboratorium 10 rozwiązywano metodą Newtona równanie $\\int_0^x \\frac{1}{\\sqrt{2\\pi}} e^{-t^2/2} dt = 0.45$. Jak wyznaczono funkcję $F(x)$ i jej pochodną $F'(x)$ w każdym kroku Newtona?",
    options: [
      { text: "Wartość $F(x)$ wyznaczono numerycznie kwadraturą (złożonymi trapezami lub Simpsonem).", isCorrect: true },
      { text: "Pochodna $F'(x)$ wynika z tw. Newtona-Leibniza: to dokładnie sama funkcja podcałkowa $\\frac{1}{\\sqrt{2\\pi}} e^{-x^2/2}$.", isCorrect: true },
      { text: "Złożony Simpson dał dokładniejszy wynik niż złożone trapezy przy tej samej liczbie podprzedziałów.", isCorrect: true },
      { text: "Aby zastosować metodę Newtona, konieczne było najpierw wyznaczenie elementarnej funkcji pierwotnej dla funkcji podcałkowej $e^{-t^2/2}$.", isCorrect: false },
      { text: "Pochodna całki względem górnej granicy całkowania $x$ jest zawsze równa zero, więc nie można tu zastosować metody Newtona.", isCorrect: false }
    ],
    explanation: "Funkcja $e^{-t^2/2}$ nie ma elementarnej funkcji pierwotnej, ale z twierdzenia Newtona-Leibniza $\\frac{d}{dx} \\int_0^x \\varphi(t) dt = \\varphi(x)$! Dzięki temu Newton ma dokładną pochodną $F'(x) = \\varphi(x)$, a wartość całki liczy kwadratura (gdzie Simpson z błędem $O(h^4)$ miażdży trapezy $O(h^2)$)."
  },

  // --- T. Wykład 3 & Lab 4: Układy liniowe, uwarunkowanie, skalowanie, iteracje (15 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Układy liniowe",
    text: "Jak zdefiniowany jest wskaźnik uwarunkowania macierzy $\\operatorname{cond}(A)$ (Wykład 3) i jaka jest jego najmniejsza możliwa wartość?",
    options: [
      { text: "Dla wybranej normy indukowanej $\\operatorname{cond}(A) = \\|A\\| \\cdot \\|A^{-1}\\|$.", isCorrect: true },
      { text: "Najmniejsza możliwa wartość wskaźnika uwarunkowania to $1$ (ponieważ $1 = \\|I\\| = \\|A A^{-1}\\| \\le \\|A\\|\\|A^{-1}\\|$).", isCorrect: true },
      { text: "Idealny wskaźnik uwarunkowania $\\operatorname{cond}_2(A) = 1$ mają m.in. macierz jednostkowa oraz każda macierz ortogonalna.", isCorrect: true },
      { text: "Wskaźnik uwarunkowania może przyjmować wartości z przedziału $(0, 1)$, co oznacza układ jeszcze lepiej uwarunkowany niż macierz jednostkowa.", isCorrect: false },
      { text: "Wskaźnik uwarunkowania macierzy nie zależy od wyboru normy — dla każdego $A$ zachodzi zawsze $\\operatorname{cond}_1(A) = \\operatorname{cond}_2(A) = \\operatorname{cond}_\\infty(A)$.", isCorrect: false }
    ],
    explanation: "Wykład 3 (slajd 11): $\\operatorname{cond}(A) = \\|A\\|_n \\cdot \\|A^{-1}\\|_n \\ge 1$ zawsze! Wartość może zależeć od wybranej normy ($1, 2, \\infty$), choć rzędy wielkości są zwykle zbliżone. Najlepsza wartość to $1$ (np. macierze ortogonalne i $cI$)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Układy liniowe",
    text: "Jaką rolę pełni wskaźnik uwarunkowania $\\operatorname{cond}(A)$ w oszacowaniu błędu rozwiązania układu $Ax = b$ przy zaburzeniu wektora prawej strony $b^* = b + \\delta b$?",
    options: [
      { text: "Określa maksymalne możliwe wzmocnienie błędu względnego: $\\frac{\\|\\delta x\\|}{\\|x\\|} \\le \\operatorname{cond}(A) \\cdot \\frac{\\|\\delta b\\|}{\\|b\\|}$.", isCorrect: true },
      { text: "Jeśli $\\operatorname{cond}(A) \\approx 10^8$, to przy zaburzeniu danych rzędu $10^{-16}$ można stracić nawet do $8$ cyfr znaczących w rozwiązaniu.", isCorrect: true },
      { text: "Oszacowanie to jest ograniczeniem górnym — dla konkretnego wektora $b$ rzeczywisty błąd bywa mniejszy niż ten limit.", isCorrect: true },
      { text: "Wskaźnik $\\operatorname{cond}(A)$ mierzy błąd bezwzględny $\\|\\delta x\\|$ niezależnie od wielkości zaburzenia $\\delta b$.", isCorrect: false },
      { text: "Duży wskaźnik $\\operatorname{cond}(A)$ oznacza, że rozwiązanie jest wyjątkowo odporne na błędy pomiarowe w wektorze $b$.", isCorrect: false }
    ],
    explanation: "Slajd 12 Wykładu 3: $\\operatorname{cond}(A)$ to mnożnik maksymalnego powiększenia błędu względnego. Intuicyjna zasada kciuka: gdy $\\operatorname{cond}(A) \\approx 10^k$, tracimy do $k$ cyfr dziesiętnych dokładności względem precyzji danych!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Układy liniowe",
    text: "Jak wyraża się wskaźnik uwarunkowania $\\operatorname{cond}_2(A)$ w normie euklidesowej (spektralnej) dla nieosobliwej macierzy $A$ (Wykład 3)?",
    options: [
      { text: "Dla nieosobliwej macierzy $A$: $\\operatorname{cond}_2(A) = \\frac{\\sigma_{\\max}(A)}{\\sigma_{\\min}(A)}$.", isCorrect: true },
      { text: "Dla symetrycznej nieosobliwej $A$: $\\operatorname{cond}_2(A) = \\frac{|\\lambda_{\\max}(A)|}{|\\lambda_{\\min}(A)|}$.", isCorrect: true },
      { text: "Dla dowolnej niesymetrycznej macierzy wzór $\\frac{|\\lambda_{\\max}(A)|}{|\\lambda_{\\min}(A)|}$ jest zawsze dokładnym wzorem na wskaźnik uwarunkowania $\\operatorname{cond}_2(A)$.", isCorrect: false },
      { text: "Wskaźnik $\\operatorname{cond}_2(A)$ jest równy różnicy największej i najmniejszej wartości szczególnej $\\sigma_{\\max}(A) - \\sigma_{\\min}(A)$.", isCorrect: false },
      { text: "Dla macierzy osobliwej ($\\sigma_{\\min} = 0$) wskaźnik uwarunkowania wynosi $0$.", isCorrect: false }
    ],
    explanation: "Slajd 11 Wykładu 3: ogólnie $\\operatorname{cond}_2(A) = \\sqrt{\\lambda_{\\max}(A^T A) / \\lambda_{\\min}(A^T A)} = \\sigma_{\\max}/\\sigma_{\\min}$. Dopiero dla macierzy symetrycznej (i normalnej) sprowadza się to do $|\\lambda_{\\max}|/|\\lambda_{\\min}|$!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 4: Normy i uwarunkowanie",
    text: "Na Laboratorium 4 porównywano normy $1, 2, \\infty$ oraz wskaźniki uwarunkowania dla macierzy Hilberta, Vandermonde'a i losowej ($5 \\times 5$ oraz $15 \\times 15$). Co pokazał ten eksperyment?",
    options: [
      { text: "Macierz Hilberta $15 \\times 15$ ma małą normę ($< 4$), lecz ogromny $\\operatorname{cond}$ (bo ogromna jest $\\|H^{-1}\\|$).", isCorrect: true },
      { text: "Sama wielkość normy $\\|A\\|$ nie pozwala ocenić, czy macierz jest dobrze, czy źle uwarunkowana.", isCorrect: true },
      { text: "Macierz losowa $15 \\times 15$ o elementach z $[0, 1)$ okazała się w eksperymencie gorzej uwarunkowana niż macierz Hilberta $15 \\times 15$.", isCorrect: false },
      { text: "Wskaźnik uwarunkowania macierzy Hilberta maleje wykładniczo do $1$ wraz ze wzrostem jej rozmiaru $n$ z $5$ do $15$.", isCorrect: false },
      { text: "Wskaźnik uwarunkowania macierzy Vandermonde'a nie zależy od rozmiaru $n$ i pozostaje stały dla $5\\times 5$ oraz $15\\times 15$.", isCorrect: false }
    ],
    explanation: "Świetna obserwacja z Lab 4: `cond(A) = ||A|| * ||A^{-1}||`! Macierz Hilberta ma małe elementy ($1/(i+j-1)$), więc jej własna norma jest mała, ale jest prawie osobliwa (ogromna $\\|H^{-1}\\|$). Z kolei losowe macierze gęste są statystycznie świetnie uwarunkowane!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Skalowanie macierzy",
    text: "Na czym polega skalowanie macierzy układu $Ax = b$ oraz czym jest „macierz wyważona wierszami” (Wykład 3, Lab 4)?",
    options: [
      { text: "Macierz wyważona wierszami ma równe sumy modułów elementów w każdym wierszu i minimalizuje $\\operatorname{cond}_\\infty(A)$ wśród skalowań wierszami.", isCorrect: true },
      { text: "Pomnożenie całej macierzy $A$ przez stałą $c \\ne 0$ zmienia $\\operatorname{cond}(A)$ dokładnie $c$-krotnie.", isCorrect: false },
      { text: "Macierz wyważona wierszami musi być diagonalna.", isCorrect: false },
      { text: "Skalowanie wierszy i kolumn zmienia zbiór rozwiązań pierwotnego układu i uniemożliwia odzyskanie $x$.", isCorrect: false },
      { text: "Wyważenie wierszami minimalizuje normę Frobeniusa macierzy odwrotnej $A^{-1}$ do zera.", isCorrect: false }
    ],
    explanation: "Slajdy 13–14 Wykładu 3 (oraz zadanie domowe Lab 4!): równanie z wierszami różniącymi się skalą o $10^5$ sztucznie zawyża $\\operatorname{cond}(A)$. Wyrównanie sum modułów wierszy (wyważenie wierszami) minimalizuje $\\operatorname{cond}_\\infty$! Natomiast pomnożenie CAŁEJ macierzy przez jedną stałą $c$ w ogóle nie zmienia $\\operatorname{cond}(cA) = \\operatorname{cond}(A)$."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Układy liniowe",
    text: "Z jakich trzech głównych etapów składa się kompletny algorytm rozwiązywania nieosobliwego układu równań liniowych przedstawiony na Wykładzie 3?",
    options: [
      { text: "Krok 1: sprawdzenie wskaźnika uwarunkowania macierzy $A$ (i ostrzeżenie o możliwym dużym błędzie).", isCorrect: true },
      { text: "Krok 2: wybór i uruchomienie algorytmu rozwiązania dopasowanego do typu (np. symetria, rzadkość, trójkątność) i rozmiaru macierzy $A$.", isCorrect: true },
      { text: "Krok 3 (opcjonalnie): iteracyjne poprawianie wyznaczonego rozwiązania na podstawie wektora reszt $r = b - Ax$.", isCorrect: true },
      { text: "Krok 1: zawsze jawne wyznaczenie $A^{-1}$ metodą dopełnień algebraicznych, a dopiero potem sprawdzenie wymiaru macierzy.", isCorrect: false },
      { text: "Krok 2: obowiązkowe sprowadzenie każdej macierzy do macierzy Hilberta, aby przyspieszyć podstawianie wsteczne.", isCorrect: false }
    ],
    explanation: "Slajd 17 Wykładu 3: profesjonalne solvery (jak `mldivide` / `\\` w Matlabie czy LAPACK) sprawdzają strukturę i uwarunkowanie macierzy, dobierają najlepszy algorytm (np. Cholesky dla SPD, LU dla ogólnej, algorytm pasmowy dla trójdiagonalnej) i opcjonalnie stosują iteracyjne poprawianie."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Układy liniowe",
    text: "Na Wykładzie 3 omówiono ostrzeżenie środowiska obliczeniowego dotyczące wartości `RCOND` (odwrotność wskaźnika uwarunkowania). Kiedy pojawia się to ostrzeżenie i co oznacza?",
    options: [
      { text: "Pojawia się, gdy $\\text{RCOND} = 1 / \\operatorname{cond}(A) < \\varepsilon_{\\text{mach}}$ (w `double` ok. $2.22 \\cdot 10^{-16}$).", isCorrect: true },
      { text: "Oznacza, że macierz jest bliska osobliwej lub źle wyskalowana, a wynik może być niedokładny.", isCorrect: true },
      { text: "Ostrzeżenie `RCOND` pojawia się przede wszystkim wtedy, gdy macierz jest idealnie uwarunkowana i jej wskaźnik $\\operatorname{cond}(A)$ wynosi $1$.", isCorrect: false },
      { text: "Wartość `RCOND` przekracza zawsze $10^{16}$ dla wszystkich macierzy symetrycznych i dodatnio określonych.", isCorrect: false },
      { text: "Dla dobrze uwarunkowanej macierzy ortogonalnej `RCOND` wynosi $0$.", isCorrect: false }
    ],
    explanation: "Slajd 18 Wykładu 3: $\\text{RCOND} = 1/\\operatorname{cond}(A) \\in [0, 1]$. Gdy $\\text{RCOND} < \\varepsilon_{\\text{mach}}$, to $\\operatorname{cond}(A) > 1/\\varepsilon_{\\text{mach}} \\approx 4.5 \\cdot 10^{15}$, więc błędy zaokrągleń mogą zjeść wszystkie 16 cyfr znaczących rozwiązania!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Eliminacja Gaussa",
    text: "Jakie są etapy i koszty podstawowego algorytmu eliminacji Gaussa dla gęstej macierzy $n \\times n$ (Wykład 3)?",
    options: [
      { text: "Etap eliminacji sprowadza macierz do trójkątnej górnej kosztem ok. $n^3 / 3$ par operacji (opms).", isCorrect: true },
      { text: "Podstawianie wsteczne wyznacza wektor $x$ kosztem ok. $n^2 / 2$ opms, a rozkład błędów w $x$ jest nierównomierny.", isCorrect: true },
      { text: "Etap podstawiania wstecznego jest znacznie droższy niż etap eliminacji, ponieważ ma złożoność obliczeniową rzędu $O(n^4)$.", isCorrect: false },
      { text: "Eliminacja Gaussa gwarantuje zawsze dokładnie identyczny błąd bezwzględny dla każdej ze składowych wektora wynikowego $x_1, \\dots, x_n$.", isCorrect: false },
      { text: "W podstawowym algorytmie eliminacji Gaussa macierz $A$ jest najpierw sprowadzana do postaci diagonalnej w czasie $O(n)$.", isCorrect: false }
    ],
    explanation: "Slajd 21 Wykładu 3: eliminacja kosztuje $\\sim n^3/3$ par mnożeń i dodawań (czyli $\\sim \\frac{2}{3}n^3$ FLOPs), a podstawianie wsteczne tylko $\\sim n^2/2$ par — ponadto błędy kumulują się w trakcie podstawiania wstecznego, więc ich rozkład w wektorze $x$ nie jest równomierny."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Eliminacja Gaussa",
    text: "Jakie strategie wyboru elementu głównego (pivoting) w eliminacji Gaussa wyróżniono na Wykładzie 3?",
    options: [
      { text: "Maximal Column Pivoting (częściowy wybór w $k$-tej kolumnie przez zamianę wierszy) — najczęściej stosowana w praktyce.", isCorrect: true },
      { text: "Maximal Row Pivoting (wybór w $k$-tym wierszu przez zamianę kolumn) oraz Scaled Column Pivoting (z uwzględnieniem skali wierszy).", isCorrect: true },
      { text: "Maximal / Total Pivoting (pełny wybór w całej pozostałej podmacierzy przez zamianę wierszy i kolumn).", isCorrect: true },
      { text: "Random Pivoting — losowe przestawianie wierszy w celu celowego umieszczenia najmniejszego elementu na przekątnej.", isCorrect: false },
      { text: "Diagonal Zeroing Pivoting — strategia polegająca na przestawieniu wierszy tak, by na przekątnej zawsze stały zera.", isCorrect: false }
    ],
    explanation: "Slajd 22 Wykładu 3 wymienia dokładnie cztery strategie: Maximal Column Pivoting (standard — tani i bardzo skuteczny), Maximal Row Pivoting, Scaled Column Pivoting oraz Maximal (Total) Pivoting."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Układy liniowe",
    text: "Dlaczego wzory Cramera nie są stosowane w metodach numerycznych do rozwiązywania większych układów równań liniowych (Wykład 3)?",
    options: [
      { text: "Wymagają obliczenia $n + 1$ wyznaczników macierzy $n \\times n$, co przy definicji z rozwinięcia Laplace'a ma złożoność silniową $O((n+1)!)$.", isCorrect: true },
      { text: "Już dla niewielkiego układu $n = 14$ wzory Cramera (liczone z definicji) wymagają rzędu $10^{13}$ mnożeń i dodawań.", isCorrect: true },
      { text: "Wzory Cramera są poprawne matematycznie wyłącznie dla macierzy o wymiarze $n \\le 3$, a dla $n = 4$ dają zły wynik.", isCorrect: false },
      { text: "Metody takie jak eliminacja Gaussa lub rozkład LU rozwiązują układ w czasie $O(n^3)$, co dla $n = 14$ oznacza zaledwie kilka tysięcy operacji.", isCorrect: true },
      { text: "Wzory Cramera wymagają, aby macierz współczynników $A$ była symetryczna i dodatnio określona.", isCorrect: false }
    ],
    explanation: "Slajd 9 Wykładu 3: wzory Cramera są matematycznie poprawne dla każdego nieosobliwego układu dowolnego wymiaru $n$, ale są kompletnie bezużyteczne obliczeniowo ($n=14 \\implies \\approx 1.7 \\cdot 10^{13}$ operacji, a dla $n=25$ dłużej niż wiek Wszechświata!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Metody iteracyjne",
    text: "Jakie czynniki decydują o wyborze między metodą bezpośrednią a iteracyjną przy rozwiązywaniu układu $Ax = b$ (Wykład 3)?",
    options: [
      { text: "Rozmiar problemu $n$ oraz rodzaj macierzy (gęsta vs rzadka) — dla wielkich macierzy rzadkich wygrywają metody iteracyjne.", isCorrect: true },
      { text: "Metody bezpośrednie pozwalają łatwo oszacować czas obliczeń, ale nie dają żadnego przybliżenia rozwiązania przed całkowitym zakończeniem algorytmu.", isCorrect: true },
      { text: "Metody iteracyjne wymagają spełnienia warunków zbieżności, ale pozwalają przerwać obliczenia w dowolnej chwili z gotowym przybliżeniem.", isCorrect: true },
      { text: "Metody bezpośrednie zawsze zużywają mniej pamięci niż metody iteracyjne dla macierzy rzadkich rozmiaru $10^6 \\times 10^6$.", isCorrect: false },
      { text: "Metody iteracyjne gwarantują zbieżność dla absolutnie każdej nieosobliwej macierzy bez żadnych dodatkowych warunków.", isCorrect: false }
    ],
    explanation: "Slajd 23 Wykładu 3: bezpośrednie (przewidywalny czas, brak wyników pośrednich, duże zużycie pamięci na rzadkich macierzach przez fill-in) vs iteracyjne (idealne dla ogromnych macierzy rzadkich, dają kolejne przybliżenia, ale wymagają spełnienia warunków zbieżności)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Metody iteracyjne",
    text: "Na Wykładzie 3 podkreślono różnicę między zapisem $A = L + D + U$ (w metodach Jacobiego, Gaussa-Seidela, SOR) a rozkładami $A = LU$ czy $A = QR$. Na czym ona polega?",
    options: [
      { text: "Podział addytywny $A = L + D + U$ polega wyłącznie na rozdzieleniu elementów pod przekątną, na przekątnej i nad przekątną — nie wymaga żadnych obliczeń.", isCorrect: true },
      { text: "Rozkłady iloczynowe (jak $A = LU$ czy $A = QR$) wymagają kosztownych przekształceń macierzy o złożoności $O(n^3)$ dla macierzy gęstej.", isCorrect: true },
      { text: "W metodach iteracyjnych zakłada się, że elementy przekątne macierzy $D$ są niezerowe ($a_{ii} \\ne 0$).", isCorrect: true },
      { text: "Podział $A = L + D + U$ jest dwukrotnie droższy obliczeniowo niż rozkład LU, bo tworzy aż trzy macierze zamiast dwóch.", isCorrect: false },
      { text: "Macierze $L$ i $U$ w podziale $A = L + D + U$ są zawsze identyczne z czynnikami $L$ i $U$ z rozkładu iloczynowego $A = LU$.", isCorrect: false }
    ],
    explanation: "Slajd 26 Wykładu 3: podział $A = L + D + U$ to po prostu wycięcie odpowiednich trójkątów z gotowej macierzy $A$ (koszt $0$ operacji arytmetycznych!), w przeciwieństwie do iloczynowych faktoryzacji $LU$ i $QR$!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Metody iteracyjne",
    text: "Rozważmy ogólną postać stacjonarnej metody iteracyjnej $x^{(k+1)} = T x^{(k)} + c$ dla układu $Ax = b$ (Wykład 3). Jakie wnioski wynikają z zależności błędu $e^{(k+1)} = T^k e^{(0)}$?",
    options: [
      { text: "Do zbieżności metody wystarcza, aby dowolna norma indukowana macierzy iteracji spełniała $\\|T\\|_p < 1$.", isCorrect: true },
      { text: "Jeśli metoda jest zbieżna ($\\rho(T) < 1$), to zbiega do rozwiązania niezależnie od wyboru wektora startowego $x^{(0)}$.", isCorrect: true },
      { text: "Zbieżność stacjonarnej metody liniowej (Jacobiego / Gaussa-Seidela) zależy krytycznie od tego, czy $x^{(0)}$ wybrano bardzo blisko dokładnego rozwiązania.", isCorrect: false },
      { text: "Błąd maleje tym szybciej, im mniejszy jest promień spektralny (lub norma) macierzy iteracji $T$.", isCorrect: true },
      { text: "Jeśli dla jakiejkolwiek jednej normy zachodzi $\\|T\\|_1 > 1$, to metoda musi być rozbieżna dla każdego wektora startowego.", isCorrect: false }
    ],
    explanation: "Slajd 25 Wykładu 3: warunek $\\|T\\|_p < 1$ jest WYSTARCZAJĄCY (nie konieczny — decydujące jest $\\rho(T) < 1$), a gdy metoda jest zbieżna, zbiega dla KAŻDEGO wektora startowego $x^{(0)}$ (w przeciwieństwie do równań nieliniowych jak Newton!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Metody iteracyjne",
    text: "Jakie właściwości techniczne i teoretyczne ma metoda Gaussa-Seidela $x^{(k+1)} = -(L+D)^{-1} U x^{(k)} + (L+D)^{-1} b$ (Wykład 3)?",
    options: [
      { text: "Macierz odwrotna $(L + D)^{-1}$ do macierzy trójkątnej dolnej jest również macierzą trójkątną dolną.", isCorrect: true },
      { text: "Z twierdzenia Steina-Rosenberga: gdy $a_{ii} > 0$ i $a_{ij} < 0$ ($i \\ne j$), zbieżność metody Jacobiego pociąga zbieżność Gaussa-Seidela — i to szybszą.", isCorrect: true },
      { text: "W praktycznej implementacji nie trzeba jawnie odwracać $(L+D)$, bo kolejne składowe $x_i^{(k+1)}$ wyznacza się sekwencyjnie w pętli (podstawianie w przód).", isCorrect: true },
      { text: "Macierz iteracji $T_G = -(L+D)^{-1} U$ zmienia się w każdej iteracji i trzeba ją przeliczać od zera w każdym kroku.", isCorrect: false },
      { text: "Dla macierzy dodatnio określonej i trójdiagonalnej metoda Gaussa-Seidela zbiega dwukrotnie wolniej niż metoda Jacobiego.", isCorrect: false }
    ],
    explanation: "Slajdy 28–33 Wykładu 3: $(L+D)^{-1}$ jest trójkątna, macierz $T_G$ jest stała między iteracjami, z tw. Steina-Rosenberga Gauss-Seidel bije Jacobiego, a dla macierzy SPD trójdiagonalnej zachodzi wręcz $\\rho(T_G) = [\\rho(T_J)]^2$ (dwukrotnie mniej iteracji niż Jacobi!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 3: Metoda SOR",
    text: "Jak działa metoda relaksacyjna SOR (Successive Over-Relaxation / Younga) z parametrem $\\omega$ (Wykład 3, Lab 4)?",
    options: [
      { text: "Nowe przybliżenie jest średnią ważoną (z wagą $\\omega$) kroku Gaussa-Seidela oraz poprzedniego przybliżenia $x^{(k)}$.", isCorrect: true },
      { text: "Dla $0 < \\omega < 1$ mamy metody podrelaksacyjne, dla $\\omega = 1$ metodę Gaussa-Seidela, a dla $\\omega > 1$ metody nadrelaksacyjne.", isCorrect: true },
      { text: "Z twierdzenia Kahana koniecznym warunkiem zbieżności metody SOR ($\\rho(T_\\omega) < 1$) jest spełnienie nierówności $0 < \\omega < 2$.", isCorrect: true },
      { text: "Dla $\\omega = 3$ metoda SOR przyspiesza trzykrotnie względem Gaussa-Seidela dla każdej macierzy z niezerową przekątną.", isCorrect: false },
      { text: "Optymalny parametr $\\omega$ w metodzie SOR wynosi zawsze dokładnie $1.5$ dla dowolnego układu równań.", isCorrect: false }
    ],
    explanation: "Slajdy 31–33 Wykładu 3: dla $\\omega \\notin (0, 2)$ metoda SOR nie może być zbieżna (tw. Kahana!). Dobry wybór $\\omega \\in (1, 2)$ potrafi drastycznie obniżyć promień spektralny $\\rho(T_\\omega)$ względem Gaussa-Seidela, lecz optymalna wartość zależy od konkretnej macierzy."
  },

  // --- U. Wykład 4 (LU i QR) & Lab 5: Faktoryzacje macierzy (11 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Rozkład LU",
    text: "W jaki sposób rozwiązuje się układ równań $Ax = b$ po wyznaczeniu rozkładu $PA = LU$ (gdzie $P$ to macierz permutacji, $L$ trójkątna dolna, $U$ trójkątna górna)?",
    options: [
      { text: "Najpierw rozwiązuje się układ trójkątny dolny $Ly = Pb$ za pomocą podstawiania w przód ($O(n^2)$).", isCorrect: true },
      { text: "Następnie rozwiązuje się układ trójkątny górny $Ux = y$ za pomocą podstawiania wstecz ($O(n^2)$).", isCorrect: true },
      { text: "Wyznaczenie macierzy $L$ i $U$ w rozkładzie LU zapisuje w uporządkowanej formie mnożniki i wynik eliminacji Gaussa.", isCorrect: true },
      { text: "Rozwiązanie wymaga najpierw jawnego wyznaczenia macierzy odwrotnych $L^{-1}$ oraz $U^{-1}$ w koszcie $O(n^3)$ dla każdego nowego wektora $b$.", isCorrect: false },
      { text: "Macierz permutacji $P$ może zostać pominięta przy prawej stronie $b$, ponieważ zamiana wierszy w $A$ nie wymaga zamiany wierszy w $b$.", isCorrect: false }
    ],
    explanation: "Z $PA = LU$ mnożymy $Ax = b$ lewostronnie przez $P$: $LUx = Pb$. Podstawiamy $y = Ux$, rozwiązujemy $Ly = Pb$ w przód, potem $Ux = y$ wstecz — bez żadnego odwracania macierzy!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Rozkład LU",
    text: "Porównaj trzy klasyczne warianty faktoryzacji trójkątnej macierzy kwadratowej: Doolittle'a, Crouta oraz Cholesky'ego. Zaznacz prawdziwe zdania:",
    options: [
      { text: "W rozkładzie Doolittle'a macierz $L$ ma jedynki na głównej przekątnej ($l_{ii} = 1$).", isCorrect: true },
      { text: "W rozkładzie Crouta macierz $U$ ma jedynki na głównej przekątnej ($u_{ii} = 1$).", isCorrect: true },
      { text: "W rozkładzie Cholesky'ego ($A = LL^T$) oba czynniki są nawzajem swoimi transpozycjami, co wymaga macierzy symetrycznej i dodatnio określonej.", isCorrect: true },
      { text: "Rozkład Cholesky'ego działa dla każdej macierzy niesymetrycznej, o ile ma ona same dodatnie elementy na przekątnej.", isCorrect: false },
      { text: "W rozkładach Doolittle'a i Crouta obie macierze $L$ oraz $U$ muszą mieć jedynki na głównej przekątnej jednocześnie.", isCorrect: false }
    ],
    explanation: "Wymuszenie jedynek na przekątnej jednej z macierzy ($L$ w Doolittle'u lub $U$ w Croucie) usuwa nadmiarowość $n$ stopni swobody i zapewnia jednoznaczność rozkładu LU (o ile wiodące minory są niezerowe). Cholesky wymaga symetrii i dodatniej określoności ($A = LL^T$)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Rozkład LU",
    text: "Jak wykorzystuje się rozkład $PA = LU$ do efektywnego obliczenia wyznacznika macierzy kwadratowej $A_{n \\times n}$?",
    options: [
      { text: "Rozkład LU liczy wyznacznik w czasie $O(n^3)$ z przekątnej $U$ i parzystości permutacji $P$.", isCorrect: true },
      { text: "Wyznacznik macierzy $A$ równa się sumie elementów na przekątnej $U$ niezależnie od $P$.", isCorrect: false },
      { text: "Zamiana dwóch wierszy w $P$ nie zmienia znaku wyznacznika.", isCorrect: false },
      { text: "Rozkład LU pozwala obliczyć wyznacznik wyłącznie dla macierzy o wymiarze $n \\le 5$.", isCorrect: false },
      { text: "Obliczenie wyznacznika przez rozkład LU wymaga więcej operacji niż rozwinięcie Laplace'a.", isCorrect: false }
    ],
    explanation: "Każda zamiana dwóch wierszy zmienia znak wyznacznika, więc $\\det(P) = (-1)^s$. Ponieważ $L$ i $U$ są trójkątne, ich wyznaczniki to iloczyny przekątnych ($\\det L = 1$ dla Doolittle'a), stąd $\\det(A) = (-1)^s \\prod u_{ii}$ w czasie $O(n^3)$!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Rozkład Cholesky'ego",
    text: "Jakie korzyści daje zastosowanie rozkładu Cholesky'ego $A = LL^T$ zamiast ogólnego rozkładu LU, gdy macierz $A$ jest symetryczna i dodatnio określona (SPD)?",
    options: [
      { text: "Koszt obliczeniowy jest ok. dwukrotnie niższy niż w LU ($\\sim \\frac{1}{3}n^3$ zamiast $\\sim \\frac{2}{3}n^3$ FLOPs).", isCorrect: true },
      { text: "Wymaga o połowę mniej pamięci (wystarczy przechowywać jedną macierz trójkątną $L$).", isCorrect: true },
      { text: "Jest stabilny numerycznie bez pivotingu, a napotkanie liczby $\\le 0$ pod pierwiastkiem wykrywa brak SPD.", isCorrect: true },
      { text: "Rozkład Cholesky'ego obniża wskaźnik uwarunkowania macierzy $A$ o połowę względem macierzy wyjściowej, poprawiając dokładność danych wejściowych.", isCorrect: false },
      { text: "Rozkład Cholesky'ego jest zawsze wolniejszy od eliminacji Gaussa, bo wymaga wielokrotnego wyznaczania wyznaczników pomocniczych.", isCorrect: false }
    ],
    explanation: "Cholesky jest najlepszym testem numerycznym dodatniej określoności (próba pierwiastkowania liczby $\\le 0$ natychmiast wykrywa brak SPD!) oraz najszybszą metodą bezpośrednią dla układów SPD: $2\\times$ mniej czasu, $2\\times$ mniej pamięci i pełna stabilność bez pivotingu!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Rozkład QR",
    text: "Jak wykorzystuje się rozkład $A = QR$ (gdzie $Q$ jest ortogonalna, a $R$ trójkątna górna) do rozwiązania nieosobliwego układu równań liniowych $Ax = b$?",
    options: [
      { text: "Mnożąc $QRx = b$ lewostronnie przez $Q^T$ (ponieważ $Q^{-1} = Q^T$), otrzymujemy układ trójkątny $Rx = Q^T b$.", isCorrect: true },
      { text: "Mnożenie $Q^T b$ nie psuje uwarunkowania zadania, bo macierz ortogonalna $Q^T$ zachowuje normę euklidesową.", isCorrect: true },
      { text: "Ostatnim etapem jest podstawianie wstecz dla macierzy trójkątnej górnej $R$ o koszcie $O(n^2)$.", isCorrect: true },
      { text: "Po wyznaczeniu rozkładu QR trzeba jeszcze odwrócić macierz $Q$ metodą eliminacji Gaussa o koszcie $O(n^3)$.", isCorrect: false },
      { text: "Rozwiązanie układu za pomocą rozkładu QR wymaga zawsze wcześniejszej permutacji wierszy macierzy $A$.", isCorrect: false }
    ],
    explanation: "Cała magia $Q$ polega na tym, że $Q^{-1} = Q^T$ (bez żadnych obliczeń!) i mnożenie przez $Q^T$ jest izometrią (nie wzmacnia błędów!). Następnie rozwiązujemy tylko trójkątny układ $Rx = Q^T b$ podstawianiem wstecz."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Rozkład QR",
    text: "Porównaj klasyczny algorytm Grama-Schmidta (CGS) ze zmodyfikowanym algorytmem Grama-Schmidta (MGS) przy wyznaczaniu rozkładu QR:",
    options: [
      { text: "W arytmetyce dokładnej oba algorytmy są matematycznie równoważne i dają ten sam wynik.", isCorrect: true },
      { text: "W arytmetyce zmiennoprzecinkowej CGS może silnie tracić ortogonalność kolumn $Q$, a MGS (odejmując rzuty na bieżąco od zaktualizowanego wektora) jest znacznie stabilniejszy.", isCorrect: true },
      { text: "Oba algorytmy mają identyczną złożoność obliczeniową ($O(mn^2)$ dla macierzy $m \\times n$).", isCorrect: true },
      { text: "MGS gwarantuje zawsze idealną ortogonalność rzędu $\\varepsilon_{\\text{mach}}$ nawet dla macierzy skrajnie źle uwarunkowanych, przewyższając odbicia Householdera.", isCorrect: false },
      { text: "Klasyczny Gram-Schmidt nie wymaga wykonywania żadnych iloczynów skalarnych wektorów.", isCorrect: false }
    ],
    explanation: "MGS ma ten sam koszt co CGS i dużo lepszą stabilność (utrata ortogonalności $\\sim \\kappa(A)\\varepsilon$ zamiast $\\kappa(A)^2\\varepsilon$ w CGS), jednak nadal ustępuje pod względem ortogonalności odbiciom Householdera i obrotom Givensa (gdzie błąd ortogonalności wynosi $\\sim \\varepsilon$ niezależnie od $\\kappa(A)$!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Rozkład QR",
    text: "Jak działa metoda odbić Householdera podczas wyznaczania rozkładu QR macierzy $A_{m \\times n}$?",
    options: [
      { text: "W kolejnych kolumnach konstruuje macierze odbić $H_k = I - 2u_k u_k^T$, zerujące wszystkie elementy pod główną przekątną w $k$-tej kolumnie naraz.", isCorrect: true },
      { text: "Po serii odbić otrzymujemy macierz trójkątną górną $R = H_k \\cdots H_1 A$, a $Q = H_1 \\cdots H_k$ jest iloczynem macierzy ortogonalnych.", isCorrect: true },
      { text: "Wybór znaku w wektorze odbicia $u_k$ (zgodny ze znakiem pierwszego elementu kolumny) zapobiega katastrofalnej utracie cyfr znaczących.", isCorrect: true },
      { text: "Metoda Householdera wymaga około $n^2$ oddzielnych odbić, bo każde odbicie zeruje tylko jeden element macierzy.", isCorrect: false },
      { text: "Iloczyn macierzy odbić Householdera $Q$ nie jest macierzą ortogonalną i wymaga dodatkowej ortogonalizacji Grama-Schmidta.", isCorrect: false }
    ],
    explanation: "Householder potrzebuje co najwyżej $n$ odbić (po jednym na kolumnę!). Znak przy $\\pm \\|x\\|_2 e_1$ wybiera się tak, by dodawać liczby tego samego znaku (unikanie cancellation!). Iloczyn macierzy ortogonalnych jest zawsze ortogonalny (z błędem rzędu $\\varepsilon_{\\text{mach}}$)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Rozkład QR",
    text: "Jakie cechy wyróżniają metodę obrotów Givensa w rozkładzie QR?",
    options: [
      { text: "Macierz $G(i, j, \\theta)$ modyfikuje tylko 4 elementy w wierszach i kolumnach $i, j$ ($\\cos\\theta, \\pm\\sin\\theta$).", isCorrect: true },
      { text: "Mnożenie $G^T A$ zmienia tylko dwa wiersze macierzy $A$ i zeruje pojedynczy wybrany element.", isCorrect: true },
      { text: "Świetnie nadaje się do macierzy rzadkich, trójdiagonalnych i obliczeń równoległych.", isCorrect: true },
      { text: "Macierz obrotu Givensa ma zawsze wyznacznik równy $-1$, nie jest ortogonalna i modyfikuje jednocześnie wszystkie wiersze macierzy $A$.", isCorrect: false },
      { text: "Obroty Givensa są dwukrotnie szybsze od odbić Householdera dla całkowicie gęstych macierzy pełnych bez zer.", isCorrect: false }
    ],
    explanation: "Obrót płaski Givensa ma $\\det(G) = \\cos^2\\theta + \\sin^2\\theta = +1$ (w przeciwieństwie do odbicia Householdera, które ma $\\det = -1$!) i jest oczywiście ortogonalny. Działa lokalnie na dwóch wierszach, stąd jego potęga na macierzach rzadkich i w przetwarzaniu równoległym."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 5: Benchmark LU/QR",
    text: "W Zadaniu 1 z Laboratorium 5 porównywano czasy i dokładność rozwiązywania $Ax = b$ różnymi sposobami (`np.linalg.solve`, LU z podstawianiem, LU z `inv`, QR z podstawianiem, `inv(A) @ b`) dla rosnących rozmiarów macierzy. Jakie wnioski wypłynęły z eksperymentu?",
    options: [
      { text: "Najszybsze dla gęstych macierzy są `np.linalg.solve()` oraz rozkład LU z podstawianiem w przód i wstecz.", isCorrect: true },
      { text: "Rozwiązywanie przez jawne odwracanie macierzy (`inv(A) @ b` lub `inv(U) @ inv(L) @ b`) jest wolniejsze i obarczone większym błędem.", isCorrect: true },
      { text: "Próba utworzenia gęstej macierzy $10^6 \\times 10^6$ w `float64` kończy się błędem pamięci (wymagałaby ok. $8\\text{ TB}$ RAM).", isCorrect: true },
      { text: "Rozkład QR z podstawianiem wstecznym jest zawsze dwukrotnie szybszy od rozkładu LU na gęstych macierzach kwadratowych.", isCorrect: false },
      { text: "Dla macierzy $1000 \\times 1000$ wyznaczenie `np.linalg.inv(A) @ b` było najdokładniejszą ze wszystkich przetestowanych metod.", isCorrect: false }
    ],
    explanation: "Na Lab 5 widać wyraźnie hierarchię czasów dla gęstej macierzy $N\\times N$: LU / `solve` ($\\sim \\frac{2}{3}N^3$) wygrywa z QR ($\\sim \\frac{4}{3}N^3$) i jawnym `inv` ($\\sim 2N^3$). A gęsta tablica $10^6 \\times 10^6 \\times 8\\text{ B} = 8 \\cdot 10^{12}\\text{ B} \\approx 8\\text{ TB}$ nie zmieści się w żadnym zwykłym komputerze!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Rozkład QR",
    text: "Czym różni się pełny rozkład QR od zredukowanego (Thin / Economy) rozkładu QR dla prostokątnej macierzy $A_{m \\times n}$ o $m > n$?",
    options: [
      { text: "W pełnym QR macierz $Q$ jest $m \\times m$, a $R$ ma wymiar $m \\times n$ z zerami w dolnych $m - n$ wierszach.", isCorrect: true },
      { text: "Thin QR obcina zerowe wiersze $R$ i zbędne kolumny $Q$ (dając $Q_1$ rozmiaru $m \\times n$ i $R_1$ rozmiaru $n \\times n$) bez straty dokładności.", isCorrect: true },
      { text: "Zredukowany rozkład QR jest aproksymacją stratną i nie pozwala dokładnie odtworzyć wyjściowej macierzy $A$ przez iloczyn $Q_1 R_1$.", isCorrect: false },
      { text: "Rozkład QR nie istnieje dla macierzy prostokątnych ($m > n$), a wyłącznie dla macierzy kwadratowych nieosobliwych ($m = n$).", isCorrect: false },
      { text: "W Thin QR iloczyn $Q_1 Q_1^T$ jest zawsze równy macierzy jednostkowej $I_m$ dla dowolnego $m > n$.", isCorrect: false }
    ],
    explanation: "Ponieważ dolne $m-n$ wierszy macierzy $R$ w pełnym QR to same zera, mnożenie $QR$ daje dokładnie ten sam wynik co $Q_1 R_1$ (Thin QR jest w 100% BEZSTRATNY i znacznie oszczędza pamięć, gdy $m \\gg n$, np. w OLS!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: LU i QR",
    text: "Porównaj rozkład LU (z partial pivotingiem) z rozkładem QR (Householdera) przy rozwiązywaniu pojedynczego gęstego, nieosobliwego układu $Ax = b$:",
    options: [
      { text: "Rozkład LU jest około dwukrotnie szybszy od rozkładu QR Householdera, dlatego stanowi domyślny wybór w funkcjach typu `np.linalg.solve`.", isCorrect: true },
      { text: "Rozkład QR jest bezwarunkowo stabilny wstecznie nawet bez wyboru elementu głównego (pivotingu).", isCorrect: true },
      { text: "Rozkład QR łatwo uogólnia się bezpośrednio na prostokątne układy nadokreślone (najmniejsze kwadraty), inaczej niż standardowe LU.", isCorrect: true },
      { text: "Rozkład LU wymaga zawsze macierzy symetrycznej, podczas gdy rozkład QR działa wyłącznie dla macierzy niesymetrycznych.", isCorrect: false },
      { text: "Rozkład QR ma złożoność $O(n^2)$, a rozkład LU złożoność $O(n^3)$ dla macierzy gęstej $n \\times n$.", isCorrect: false }
    ],
    explanation: "Oba rozkłady mają złożoność $O(n^3)$, przy czym LU jest ok. $2\\times$ szybsze (dlatego `solve` używa LAPACK-owego LU `dgesv`!), a QR wygrywa bezwarunkową stabilnością i zastosowaniem w zadaniach najmniejszych kwadratów."
  },

  // --- V. Wykład 4 (Interpolacja) & Lab 5–6: Interpolacja i funkcje sklejane (10 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Interpolacja",
    text: "Jaka jest podstawowa różnica między interpolacją a aproksymacją zbioru punktów $(x_i, y_i)$ (Wykład 4 i 5, Lab 6)?",
    options: [
      { text: "Funkcja interpolująca musi przejść dokładnie przez każdy zadany węzeł ($\\Phi(x_i) = y_i$), co sprawdza się dla danych dokładnych (bez szumu).", isCorrect: true },
      { text: "Funkcja aproksymująca nie musi przechodzić przez punkty pomiarowe, lecz minimalizuje łączny błąd dopasowania (np. sumę kwadratów reszt), dzięki czemu wygładza szum.", isCorrect: true },
      { text: "Przy zaszumionych danych pomiarowych interpolacja „goni” losowy szum, co prowadzi do nadmiernych oscylacji między węzłami.", isCorrect: true },
      { text: "Interpolacja jest zawsze metodą przybliżoną o niezerowym błędzie w węzłach, natomiast aproksymacja wymusza dokładną zgodność w każdym punkcie.", isCorrect: false },
      { text: "Aproksymacja może być stosowana wyłącznie wtedy, gdy liczba punktów pomiarowych wynosi dokładnie $2$.", isCorrect: false }
    ],
    explanation: "Złota zasada z wykładów i Lab 6: dane dokładne (np. tablice funkcji, trajektoria z modelu) $\\to$ interpolacja; dane zaszumione (pomiary fizyczne, statystyka, ML) $\\to$ aproksymacja!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Interpolacja",
    text: "Co mówi twierdzenie o istnieniu i jednoznaczności interpolacji wielomianowej dla $n + 1$ punktów $(x_0, y_0), \\dots, (x_n, y_n)$?",
    options: [
      { text: "Jeżeli wszystkie węzły $x_0, \\dots, x_n$ są parami różne, istnieje dokładnie jeden wielomian stopnia co najwyżej $n$ spełniający $P(x_i) = y_i$.", isCorrect: true },
      { text: "Różne metody wyznaczania (Lagrange, Newton, układ Vandermonde'a) prowadzą matematycznie do tego samego wielomianu.", isCorrect: true },
      { text: "Jeżeli dwa węzły mają identyczną współrzędną $x_i = x_j$, lecz różne wartości $y_i \\ne y_j$, to funkcja interpolująca nie istnieje.", isCorrect: true },
      { text: "Dla $n + 1$ różnych punktów istnieje zawsze nieskończenie wiele różnych wielomianów stopnia $\\le n$ przechodzących przez te punkty.", isCorrect: false },
      { text: "Stopień wielomianu interpolacyjnego przez $n + 1$ punktów musi być zawsze dokładnie równy $n$ (nigdy mniejszy).", isCorrect: false }
    ],
    explanation: "Twierdzenie gwarantuje stopień CO NAJWYŻEJ $n$ (np. dla 10 punktów leżących na prostej jedyny wielomian stopnia $\\le 9$ ma stopień $1$!). Jednoznaczność wynika z faktu, że macierz Vandermonde'a dla parami różnych $x_i$ jest nieosobliwa."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Interpolacja",
    text: "Jak skonstruowane są wielomiany bazowe Lagrange'a $L_i(x)$ w wielomianie interpolacyjnym $P(x) = \\sum_{i=0}^n y_i L_i(x)$?",
    options: [
      { text: "Każdy wielomian bazowy $L_i(x)$ ma wartość $1$ w węźle $x_i$ oraz wartość $0$ we wszystkich pozostałych węzłach $x_j$ ($j \\ne i$).", isCorrect: true },
      { text: "Zaletą postaci Lagrange'a jest brak konieczności rozwiązywania układu równań liniowych w celu wyznaczenia współczynników.", isCorrect: true },
      { text: "Dodanie nowego węzła $(x_{n+1}, y_{n+1})$ wymaga przeliczenia od nowa wszystkich wielomianów bazowych $L_i(x)$.", isCorrect: true },
      { text: "Każdy wielomian bazowy $L_i(x)$ jest funkcją liniową stopnia $1$, niezależnie od liczby węzłów $n$.", isCorrect: false },
      { text: "W wielomianie Lagrange'a suma wszystkich wielomianów bazowych $\\sum_{i=0}^n L_i(x)$ jest zawsze równa zeru.", isCorrect: false }
    ],
    explanation: "Każde $L_i(x) = \\prod_{j \\ne i} \\frac{x - x_j}{x_i - x_j}$ ma stopień $n$ i spełnia własność delty Kroneckera ($1$ w $x_i$, $0$ w pozostałych), a ich suma $\\sum L_i(x) \\equiv 1$ (bo interpoluje funkcję stałą $y \\equiv 1$!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Interpolacja",
    text: "Na czym polega postać Newtona wielomianu interpolacyjnego z wykorzystaniem ilorazów różnicowych?",
    options: [
      { text: "Współczynniki przy iloczynach $(x - x_0)(x - x_1)\\cdots(x - x_{k-1})$ wyznacza się rekurencyjnie w trójkątnej tablicy ilorazów różnicowych.", isCorrect: true },
      { text: "Dopisanie kolejnego węzła wymaga jedynie dopisania nowej przekątnej w tablicy ilorazów różnicowych, bez niszczenia wcześniejszych współczynników.", isCorrect: true },
      { text: "Wartość wielomianu w postaci Newtona można szybko i stabilnie obliczać za pomocą uogólnionego schematu Hornera w czasie $O(n)$.", isCorrect: true },
      { text: "Postać Newtona wymaga podania dokładnych wartości wszystkich pochodnych $f'(x_i), f''(x_i), \\dots, f^{(n)}(x_i)$ w każdym węźle.", isCorrect: false },
      { text: "Postać Newtona jest zawsze lepiej uwarunkowana od postaci Lagrange'a w tym sensie, że usuwa efekt Rungego na równoodległych węzłach.", isCorrect: false }
    ],
    explanation: "Postać Newtona korzysta wyłącznie z wartości $y_i$ (nie wymaga pochodnych!), daje się łatwo rozszerzać o nowe węzły i efektywnie wyliczać Hornerem — ale tworzy dokładnie ten sam wielomian co Lagrange (więc na równoodległych węzłach ma ten sam efekt Rungego!)."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 5: Efekt Rungego",
    text: "W Zadaniu 3 z Laboratorium 5 interpolowano funkcję Rungego $f(x) = \\frac{1}{25x^2 + 1}$ na $[-2, 2]$ w $21$ węzłach równoodległych oraz $21$ węzłach Czebyszewa. Co zaobserwowano?",
    options: [
      { text: "Wielomian Lagrange'a w 21 węzłach równoodległych wykazywał ogromne oscylacje na krańcach przedziału $[-2, 2]$ (efekt Rungego).", isCorrect: true },
      { text: "Zastąpienie węzłów równoodległych węzłami Czebyszewa (gęstszymi przy końcach przedziału) skutecznie stłumiło oscylacje wielomianu Lagrange'a.", isCorrect: true },
      { text: "Interpolacja funkcjami sklejanymi 3. stopnia (cubic splines) dała gładkie, bardzo dokładne przybliżenie nawet na 21 węzłach równoodległych.", isCorrect: true },
      { text: "Zwiększenie liczby równoodległych węzłów z 11 do 21 całkowicie zlikwidowało oscylacje wielomianu Lagrange'a na końcach przedziału.", isCorrect: false },
      { text: "Dla funkcji Rungego splajn sześcienny miał większe oscylacje na końcach przedziału niż wielomian Lagrange'a 20. stopnia.", isCorrect: false }
    ],
    explanation: "Lab 5 Zadanie 3 to klasyczna demonstracja efektu Rungego: zwiększanie liczby równoodległych węzłów w jednym wielomianie POGARSZA błąd na krańcach! Lekarstwem są węzły Czebyszewa albo splajny sześcienne."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Splajny",
    text: "Dlaczego w praktyce inżynierskiej i grafice komputerowej spośród funkcji sklejanych najczęściej wybiera się splajny sześcienne (stopnia 3)?",
    options: [
      { text: "Łączą gładkość klasy $C^2$ (ciągłość funkcji, stycznej i krzywizny — gładkie dla ludzkiego oka) z niskim stopniem wielomianu na każdym podprzedziale.", isCorrect: true },
      { text: "Unikają efektu Rungego, a układ równań na ich współczynniki jest rzadki (trójdiagonalny) i rozwiązuje się w czasie liniowym $O(n)$.", isCorrect: true },
      { text: "Splajn liniowy ($C^0$) ma załamania w węzłach (nieciągła pochodna), a kwadratowy ($C^1$) ma nieciągłą krzywiznę ($S''$).", isCorrect: true },
      { text: "Splajn sześcienny wymaga mniejszej liczby warunków brzegowych niż łamana liniowa (splajn stopnia 1).", isCorrect: false },
      { text: "Splajn sześcienny jest zawsze jednym globalnym wielomianem stopnia $3$ dopasowanym do wszystkich węzłów naraz.", isCorrect: false }
    ],
    explanation: "Splajn sześcienny to sklejka osobnych wielomianów stopnia $\\le 3$ na każdym z $n$ podprzedziałów (nie jeden wielomian!). Daje klasę $C^2$ (ciągłość $S, S', S''$), szybkie rozwiązanie $O(n)$ i brak efektu Rungego."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Splajny",
    text: "Jakie są trzy najczęściej stosowane zestawy dwóch dodatkowych warunków brzegowych dla sześciennej funkcji sklejanej $S(x)$ na przedziale $[x_0, x_n]$?",
    options: [
      { text: "Splajn naturalny: $S''(x_0) = S''(x_n) = 0$ na obu końcach przedziału.", isCorrect: true },
      { text: "Splajn zamknięty (clamped): narzucenie wartości pierwszych pochodnych $S'(x_0), S'(x_n)$.", isCorrect: true },
      { text: "Warunek „not-a-knot”: ciągłość trzeciej pochodnej $S'''$ w węzłach $x_1$ i $x_{n-1}$.", isCorrect: true },
      { text: "Warunek naturalny wymusza zerowanie samej funkcji sklejanej na obu końcach przedziału interpolacji ($S(x_0) = S(x_n) = 0$).", isCorrect: false },
      { text: "Warunek „not-a-knot” polega na usunięciu połowy węzłów ze środka tabeli pomiarowej przed zbudowaniem układu równań.", isCorrect: false }
    ],
    explanation: "Mamy $4n$ współczynników i $4n-2$ równań zgodności oraz ciągłości $S, S', S''$, więc potrzebujemy dokładnie 2 warunków brzegowych: naturalny ($S''=0$), clamped (zadane $S'$) lub not-a-knot (ciągłość $S'''$ w $x_1, x_{n-1}$)."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 6: Profil stoku",
    text: "W Zadaniu 1 z Laboratorium 6 („Profil stoku”) ratownicy chcieli poznać nachylenie (pochodną) stoku na podstawie zaszumionych pomiarów wysokości $z(x)$. Dlaczego splajn sześcienny (`CubicSpline`) okazał się tu znacznie gorszy od aproksymacji wielomianem niskiego stopnia (`np.polyfit`)?",
    options: [
      { text: "Splajn musi przejść przez każdy zaszumiony pomiar, a różniczkowanie dodatkowo wzmacnia pofalowanie, dając absurdalne nachylenia.", isCorrect: true },
      { text: "Aproksymacja wielomianem niskiego stopnia wygładziła szum wysokościomierza i dała sensowne nachylenie.", isCorrect: true },
      { text: "Funkcja `CubicSpline` w SciPy nie jest różniczkowalna w żadnym punkcie między węzłami, dlatego nie można policzyć z niej nachylenia.", isCorrect: false },
      { text: "Wielomian aproksymacyjny niskiego stopnia zawsze przechodzi dokładnie przez każdy zaszumiony pomiar wysokości, usuwając w ten sposób szum.", isCorrect: false },
      { text: "Pochodna wielomianu niskiego stopnia jest zawsze większa od pochodnej splajnu w każdym punkcie trasy narciarskiej.", isCorrect: false }
    ],
    explanation: "To genialna lekcja praktyczna z Lab 6: interpolacja zaszumionych danych wygląda źle na wartościach, a na POCHODNYCH (nachyleniu stoku!) jest kompletną katastrofą! Aproksymacja niskiego stopnia odfiltrowuje szum i daje sensowną pochodną."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Interpolacja",
    text: "Dlaczego ekstrapolacja za pomocą wielomianu wysokiego stopnia jest szczególnie ryzykowna (Wykład 4, Lab 6–7)?",
    options: [
      { text: "Poza przedziałem danych składnik $a_n x^n$ szybko dominuje i wielomian potrafi błyskawicznie uciekać do $+\\infty$ lub $-\\infty$.", isCorrect: true },
      { text: "Nawet niewielkie błędy pomiarowe lub zaokrągleń wewnątrz przedziału ulegają silnemu wzmocnieniu przy ekstrapolacji poza węzły.", isCorrect: true },
      { text: "Dobre dopasowanie (niskie RMSE) wewnątrz przedziału danych nie gwarantuje poprawnego zachowania modelu poza tym przedziałem.", isCorrect: true },
      { text: "Im wyższy stopień wielomianu, tym dokładniejsze prognozy daje on daleko poza zakresem danych uczących.", isCorrect: false },
      { text: "Ekstrapolacja jest zawsze dokładniejsza niż interpolacja, ponieważ nie ogranicza jej odległość między węzłami.", isCorrect: false }
    ],
    explanation: "Na Lab 6 (prognoza obserwujących na dzień 90 z 60 dni) i Lab 7 (moc na rowerze dla $v > 9\\text{ m/s}$) widać wprost, jak wielomiany niedopasowane do fizyki zjawiska kompletnie rozjeżdżają się przy ekstrapolacji!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 4: Interpolacja",
    text: "Jak powstaje macierz Vandermonde'a przy wyznaczaniu wielomianu interpolacyjnego $P(x) = a_0 + a_1 x + \\dots + a_{n-1} x^{n-1}$ i jakie ma właściwości numeryczne?",
    options: [
      { text: "Wiersze zawierają potęgi węzłów $[1, x_i, x_i^2, \\dots, x_i^{n-1}]$, a macierz jest nieosobliwa dla parami różnych $x_i$.", isCorrect: true },
      { text: "Wskaźnik uwarunkowania macierzy Vandermonde'a rośnie bardzo szybko wraz z liczbą węzłów $n$.", isCorrect: true },
      { text: "Macierz Vandermonde'a jest zawsze macierzą ortogonalną o wskaźniku uwarunkowania równym dokładnie $1$ dla dowolnych węzłów.", isCorrect: false },
      { text: "Rozwiązanie układu z macierzą Vandermonde'a daje w dokładnej arytmetyce inny wielomian niż wzór interpolacyjny Lagrange'a dla tych samych węzłów.", isCorrect: false },
      { text: "Macierz Vandermonde'a jest zawsze macierzą trójdiagonalną, dlatego układ rozwiązuje się w czasie liniowym $O(n)$.", isCorrect: false }
    ],
    explanation: "Kolumny $[1, x, x^2, \\dots, x^{n-1}]$ stają się dla dużych $n$ niemal liniowo zależne (wysokie potęgi wyglądają podobnie!), stąd koszmarny wskaźnik uwarunkowania macierzy Vandermonde'a (badany na Lab 4!)."
  },

  // --- W. Wykład 5, TLS & Lab 6–7: Aproksymacja liniowa, OLS, TLS, nieliniowa (12 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Wykład 5: Aproksymacja liniowa",
    text: "Kiedy zadanie aproksymacji (dopasowania modelu do danych) nazywamy „aproksymacją liniową” (Wykład 5, Lab 6–7)?",
    options: [
      { text: "Gdy model jest kombinacją liniową zadanych funkcji bazowych względem szukanych parametrów: $f(x; a) = \\sum_{j} a_j \\varphi_j(x)$.", isCorrect: true },
      { text: "Modele takie jak $a_0 + a_1 x + a_2 x^2$, $c_1 v + c_3 v^3$ czy $a_1 \\sin(x) + a_2 e^{-x}$ są przykładami aproksymacji liniowej.", isCorrect: true },
      { text: "Wyłącznie wtedy, gdy dopasowywana krzywa jest geometrycznie linią prostą $y = a_0 + a_1 x$, bez wyższych potęg zmiennej $x$.", isCorrect: false },
      { text: "Aproksymacja funkcją $f(x; c, \\lambda) = c e^{-\\lambda x}$ z nieznanym $\\lambda$ w wykładniku jest również aproksymacją liniową wprost bez przekształceń.", isCorrect: false },
      { text: "Aproksymacja liniowa wymaga zawsze równości liczby pomiarów i liczby parametrów modelu ($m = n$).", isCorrect: false }
    ],
    explanation: "Słowo „liniowa” dotyczy zależności od SZUKANYCH PARAMETRÓW $a_j$ (nie od zmiennej $x$!). Dlatego wielomian dowolnego stopnia albo model $c_1 v + c_3 v^3$ (Lab 7) to aproksymacja liniowa, natomiast $c e^{-\\lambda x}$ z szukanym $\\lambda$ w wykładniku to aproksymacja nieliniowa."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 5: Metoda OLS",
    text: "Jak sformułowana jest klasyczna metoda najmniejszych kwadratów (OLS) dla modelu liniowego $Xa \\approx y$ ($m > n$)?",
    options: [
      { text: "Minimalizuje sumę kwadratów pionowych reszt (odchyleń w zmiennej zależnej $y$): $\\min_a \\|Xa - y\\|_2^2$.", isCorrect: true },
      { text: "Warunek zerowania gradientu funkcji błędu prowadzi do układu równań normalnych $X^T X a = X^T y$.", isCorrect: true },
      { text: "Zakłada, że błędy pomiarowe występują przede wszystkim w zmiennej zależnej $y$, a wartości w macierzy $X$ są znane dokładnie.", isCorrect: true },
      { text: "Minimalizuje odległości prostopadłe od krzywej w obu osiach $x$ oraz $y$ jednocześnie (tak samo jak TLS).", isCorrect: false },
      { text: "Wymaga rozwiązania równania nieliniowego metodą Newtona, ponieważ funkcja celu $\\|Xa - y\\|_2^2$ ma wiele minimów lokalnych.", isCorrect: false }
    ],
    explanation: "Funkcja celu $\\|Xa - y\\|_2^2$ jest ściśle wypukłą formą kwadratową (dla $X$ o pełnym rzędzie kolumnowym), więc ma jedno minimum globalne dane wprost przez równania normalne $X^T X a = X^T y$ (lub stabilniej przez QR/SVD!)."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 6: Metryka RMSE",
    text: "W Laboratoriach 6–8 jako główną miarę jakości dopasowania stosowano błąd RMSE $= \\sqrt{\\frac{1}{m}\\sum_{k=1}^m (y_k - \\hat{y}_k)^2}$. Jakie są jego właściwości?",
    options: [
      { text: "Ma tę samą jednostkę fizyczną co mierzone dane $y$ (np. metry, waty, obserwujących), dzięki czemu jest łatwo interpretowalny.", isCorrect: true },
      { text: "Minimalizacja RMSE jest równoważna minimalizacji sumy kwadratów reszt (OLS), bo pierwiastek i dzielenie przez $m$ są monotoniczne.", isCorrect: true },
      { text: "Z powodu podnoszenia reszt do kwadratu silniej karze duże pojedyncze błędy niż średni błąd bezwzględny (MAE).", isCorrect: true },
      { text: "Wartość RMSE może przyjmować liczby ujemne, gdy model systematycznie zaniża przewidywane wartości względem pomiarów.", isCorrect: false },
      { text: "Wartość RMSE wyrażona jest zawsze w kwadratach jednostek zmiennej $y$ (np. $\\text{m}^2$ dla pomiaru wysokości w metrach).", isCorrect: false }
    ],
    explanation: "Pierwiastek w RMSE (Root Mean Squared Error) przywraca oryginalną jednostkę danych (w przeciwieństwie do MSE, które jest w jednostkach kwadratowych!), a RMSE jest zawsze nieujemne ($\\ge 0$)."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 6: Zbiór uczący i testowy",
    text: "Dlaczego na Laboratorium 6 przy doborze stopnia wielomianu aproksymującego dane dzielono na zbiór uczący (`train`) oraz zbiór testowy (`test`)?",
    options: [
      { text: "Zwiększanie stopnia wielomianu obniża błąd na zbiorze uczącym, ale od pewnego stopnia model zaczyna dopasowywać losowy szum (przeuczenie).", isCorrect: true },
      { text: "Wzrost błędu RMSE na zbiorze testowym przy malejącym błędzie na zbiorze uczącym jest sygnałem przeuczenia (overfitting).", isCorrect: true },
      { text: "Optymalny stopień modelu to ten, dla którego błąd na nieznanych wcześniej danych testowych jest najmniejszy (lub przestaje istotnie spadać).", isCorrect: true },
      { text: "Podział na zbiór uczący i testowy służy wyłącznie do przyspieszenia działania funkcji `np.polyfit` poprzez zmniejszenie rozmiaru macierzy.", isCorrect: false },
      { text: "Współczynniki wielomianu wyznacza się zawsze na zbiorze testowym, a błąd generalizacji ocenia się na zbiorze uczącym.", isCorrect: false }
    ],
    explanation: "Współczynniki zawsze uczymy na zbiorze uczącym, a zdolność uogólniania (generalizację) oceniamy na zbiorze testowym, którego model nie widział podczas wyznaczania parametrów!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 6: Linearyzacja modelu",
    text: "W Zadaniu 2 z Laboratorium 6 („Rolki i obserwujący”) liczba obserwujących rosła wykładniczo: $N(t) = c e^{kt}$. Jak dopasowano ten model metodą regresji liniowej (`np.polyfit`)?",
    options: [
      { text: "Zlogarytmowano obie strony równania, uzyskując zależność liniową $\\ln N(t) = \\ln c + k \\cdot t$, i dopasowano prostą do $(t, \\ln N)$.", isCorrect: true },
      { text: "Po wyznaczeniu współczynników prostej $a_0 = \\ln c$ oraz $a_1 = k$ odzyskano oryginalny parametr przez $c = e^{a_0}$.", isCorrect: true },
      { text: "Taka linearyzacja pozwala dobrze przewidywać ekstrapolację (np. na dzień 90), w przeciwieństwie do zwykłej prostej czy paraboli.", isCorrect: true },
      { text: "Linearyzacja przez logarytmowanie działa również wtedy, gdy dane $N(t)$ zawierają wiele wartości ujemnych lub równych zero.", isCorrect: false },
      { text: "Dopasowanie prostej do $(t, \\ln N)$ minimalizuje dokładnie tę samą sumę kwadratów reszt co nieliniowe dopasowanie $c e^{kt}$ bezpośrednio do $(t, N)$.", isCorrect: false }
    ],
    explanation: "Logarytmowanie $\\ln(N)$ wymaga $N > 0$ i zamienia problem na łatwą regresję liniową (minimalizującą błędy względne / logarytmiczne, co przy szumie multiplikatywnym z Lab 6 jest wręcz idealne — choć formalnie to inna funkcja celu niż bezpośrednie $\\sum (N - ce^{kt})^2$!)."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 7: Model fizyczny vs wielomian",
    text: "W Zadaniu 1 z Laboratorium 7 („Zdążyć na wykład”) modelowano moc na rowerze $P(v)$ na danych $v \\le 9\\text{ m/s}$ i testowano ekstrapolację dla $v > 9\\text{ m/s}$. Dlaczego model fizyczny $P = c_1 v + c_3 v^3$ wygrał z ogólnym wielomianem 3. stopnia?",
    options: [
      { text: "Model fizyczny ma tylko $2$ parametry ($c_1, c_3$) wynikające z oporu toczenia i oporu powietrza, więc nie dopasowuje szumu w zbędnych wyrazach $1$ i $v^2$.", isCorrect: true },
      { text: "Do wyznaczenia parametrów $c_1, c_3$ zbudowano macierz projektu $X = [v, v^3]$ i rozwiązano układ nadokreślony przez `np.linalg.lstsq`.", isCorrect: true },
      { text: "Ogólny wielomian 3. stopnia ma więcej stopni swobody, dlatego lepiej ekstrapoluje dla dowolnie dużych prędkości niż model fizyczny.", isCorrect: false },
      { text: "Model $P = c_1 v + c_3 v^3$ wymagał użycia optymalizacji nieliniowej, ponieważ prędkość występuje w trzeciej potędze.", isCorrect: false },
      { text: "Wartość RMSE na danych treningowych ($v \\le 9$) była wyższa dla ogólnego wielomianu 3. stopnia niż dla modelu $c_1 v + c_3 v^3$.", isCorrect: false }
    ],
    explanation: "Mniejszy zestaw właściwych fizycznie cech ($[v, v^3]$) daje nieco wyższy lub podobny błąd treningowy, ale DRASTYCZNIE lepszą ekstrapolację (mniejsza wariancja estymacji!). I wciąż jest to czysta aproksymacja liniowa rozwiązywana przez `np.linalg.lstsq`!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 7: Aproksymacja nieliniowa",
    text: "W Zadaniu 2–3 z Laboratorium 7 (fala powodziowa na rzece Rabie) dopasowywano model nieliniowy $f(x; c, \\lambda, d) = c e^{-\\lambda x} + d$. Co charakteryzuje aproksymację nieliniową?",
    options: [
      { text: "Gdy parametry występują nieliniowo (np. $\\lambda$ w wykładniku z $+d$), zadanie rozwiązuje się iteracyjnie.", isCorrect: true },
      { text: "Wymaga podania rozsądnego punktu startowego `p0` dla solverów `curve_fit` lub `minimize`.", isCorrect: true },
      { text: "W aproksymacji nieliniowej zawsze istnieje jednoznaczny wzór jawny $p = (X^T X)^{-1} X^T y$ całkowicie niezależny od punktu startowego `p0`.", isCorrect: false },
      { text: "Funkcja `scipy.optimize.curve_fit` działa wyłącznie dla wielomianów stopnia co najwyżej $2$ i nie obsługuje funkcji wykładniczych.", isCorrect: false },
      { text: "Model $c e^{-\\lambda x} + d$ (z $d > 0$) daje się sprowadzić do zwykłej regresji liniowej przez samo zlogarytmowanie $\\ln y$.", isCorrect: false }
    ],
    explanation: "Obecność stałej $+d$ (przepływ bazowy rzeki) sprawia, że nie możemy po prostu zlogarytmować równania — potrzebujemy nieliniowych najmniejszych kwadratów (`curve_fit` / Levenberg-Marquardt albo `minimize` na sumie kwadratów reszt) z dobrym startem `p0`!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 7: Analiza reszt",
    text: "Co zdradził wykres reszt $r_k = y_k - \\hat{y}_k$ w Zadaniu 3 z Laboratorium 7, gdy do opadającej fali na rzece Rabie dopasowano najpierw prostszy model $f(x) = c e^{-\\lambda x}$ bez stałej $d$?",
    options: [
      { text: "Reszty układały się w wyraźny systematyczny wzór (kształt U/S) zamiast losowego szumu wokół zera, co wskazywało na brakujący element w modelu.", isCorrect: true },
      { text: "Dodanie parametru bazowego $+d$ (naturalny przepływ rzeki po opadnięciu fali) usunęło systematyczny trend w resztach i wyraźnie obniżyło RMSE.", isCorrect: true },
      { text: "Dla dobrze dobranego modelu wykres reszt powinien przypominać bezstrukturalny szum o średniej bliskiej zeru.", isCorrect: true },
      { text: "Wyraźny kształt paraboli lub litery S na wykresie reszt dowodzi, że model jest idealnie dopasowany do fizyki zjawiska.", isCorrect: false },
      { text: "Analiza reszt jest nieprzydatna w aproksymacji, bo sama wartość RMSE mówi zawsze wszystko o poprawności kształtu modelu.", isCorrect: false }
    ],
    explanation: "Wykres reszt to jedno z najważniejszych narzędzi diagnostycznych: niska wartość RMSE nie zawsze wystarcza! Systematyczny kształt reszt (np. wszystkie ujemne w środku, dodatnie na końcach) natychmiast zdradza, że brakuje składnika w modelu (tu przepływu bazowego $+d$)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 5: Total Least Squares",
    text: "Czym różni się sformułowanie problemu Total Least Squares (TLS) od Ordinary Least Squares (OLS) (Wykład 5, materiały `TotalLeastSquares.pdf`)?",
    options: [
      { text: "TLS dopuszcza błędy pomiarowe zarówno w wektorze $y$, jak i w macierzy $X$: $(X + \\tilde{X})a = y + \\tilde{y}$.", isCorrect: true },
      { text: "Celem TLS jest minimalizacja normy Frobeniusa łącznej macierzy zaburzeń $\\|[\\tilde{X}\\ \\tilde{y}]\\|_F^2$.", isCorrect: true },
      { text: "W przypadku dopasowania prostej w 2D (przy porównywalnych skalach osi) TLS minimalizuje sumę kwadratów odległości prostopadłych punktów od prostej.", isCorrect: true },
      { text: "TLS zakłada, że kolumny macierzy $X$ są całkowicie bezbłędne, a błędy dotyczą wyłącznie wektora $y$.", isCorrect: false },
      { text: "Rozwiązanie TLS i rozwiązanie OLS dają zawsze identyczne współczynniki $a$, niezależnie od poziomu szumu w danych.", isCorrect: false }
    ],
    explanation: "OLS koryguje tylko $y$ (odległości pionowe), natomiast TLS szuka najmniejszego zaburzenia $[\\tilde{X}\\ \\tilde{y}]$ (w normie Frobeniusa), by zaburzone dane leżały dokładnie w podprzestrzeni modelu (dla prostej 2D: odległości prostopadłe!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 5: Total Least Squares",
    text: "W jaki sposób wyznacza się rozwiązanie Total Least Squares (TLS) za pomocą rozkładu SVD rozszerzonej macierzy $[X\\ y]$ (`TotalLeastSquares.pdf`)?",
    options: [
      { text: "Wyznacza się SVD macierzy $[X\\ y]$ i zeruje najmniejszą wartość szczególną $\\sigma_{n+1}$ (aproksymacja rzędu $n$).", isCorrect: true },
      { text: "Parametry $a_{\\text{tls}}^*$ odczytuje się z ostatniej kolumny macierzy $V$: $a_{\\text{tls}}^* = -v_{pq} / v_{qq}$.", isCorrect: true },
      { text: "Do rozwiązania TLS wystarczy wyznaczyć największą wartość szczególną $\\sigma_1$ oraz pierwszą kolumnę macierzy $U$, pomijając całą macierz $V$.", isCorrect: false },
      { text: "Metoda TLS nie korzysta w ogóle z rozkładu SVD, lecz wyłącznie z eliminacji Gaussa bez wyboru elementu głównego na macierzy $[X\\ y]$.", isCorrect: false },
      { text: "Rozwiązanie TLS jest jednoznaczne również wtedy, gdy $\\sigma_{n+1} = \\sigma_n$ oraz ostatni element $v_{qq} = 0$.", isCorrect: false }
    ],
    explanation: "Ponieważ $[X + \\tilde{X},\\ y + \\tilde{y}] [a^T, -1]^T = 0$, wektor $[a^T, -1]^T$ leży w jądrze najlepszej aproksymacji rzędu $n$ macierzy $[X\\ y]$ (tw. Eckarta-Younga!) — a to jądro rozpina dokładnie ostatnia kolumna macierzy $V$ z SVD!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 5: Total Least Squares",
    text: "Jakie są praktyczne zastrzeżenia dotyczące metody Total Least Squares (TLS) omówione w materiałach `TotalLeastSquares.pdf`?",
    options: [
      { text: "Uwarunkowanie zadania TLS jest zawsze gorsze niż odpowiadającego mu zadania OLS (Golub i Van Loan określają TLS jako „deregularyzację” OLS).", isCorrect: true },
      { text: "Jeśli zmienne $X$ i $y$ mają różne jednostki lub poziomy niepewności, konieczne jest ich wcześniejsze przeskalowanie (ważenie).", isCorrect: true },
      { text: "TLS jest zawsze lepiej uwarunkowane niż OLS, ponieważ pozwala swobodnie modyfikować macierz $X$ podczas obliczeń.", isCorrect: false },
      { text: "Różnica między rozwiązaniami OLS i TLS rośnie gwałtownie, gdy dwie ostatnie wartości szczególne $\\sigma_n$ i $\\sigma_{n+1}$ macierzy $[X\\ y]$ są sobie bliskie.", isCorrect: true },
      { text: "W TLS nie trzeba przejmować się jednostkami pomiarowymi, bo zmiana metrów na milimetry nie zmienia położenia prostej TLS.", isCorrect: false }
    ],
    explanation: "Z `TotalLeastSquares.pdf` (str. 2 i 7): TLS wymaga spójnej skali (ważenia) kolumn $X$ i $y$, a jej uwarunkowanie jest gorsze niż OLS (różnica rośnie jak $1/(\\sigma_n - \\sigma_{n+1})$). Ponadto dopasowanie $\\hat{y}_{\\text{tls}} = [X + \\tilde{X}] a^*_{\\text{tls}}$ odnosi się do zaburzonej bazy!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 6–7: Narzędzia NumPy/SciPy",
    text: "Które funkcje Pythona (`NumPy` / `SciPy`) najlepiej dopasować do konkretnych zadań aproksymacji poznanych na Laboratoriach 6 i 7?",
    options: [
      { text: "`np.polyfit(x, y, deg)` dopasowuje wielomian metodą OLS, a `np.polyval` / `np.poly1d` liczy jego wartości.", isCorrect: true },
      { text: "`np.linalg.lstsq(X, y)` rozwiązuje liniowe najmniejsze kwadraty dla dowolnej bazy cech $X$.", isCorrect: true },
      { text: "`scipy.optimize.curve_fit(f, x, y, p0=...)` dopasowuje model nieliniowy metodą iteracyjną.", isCorrect: true },
      { text: "`np.polyfit` służy wyłącznie do dopasowania funkcji wykładniczych $c e^{-\\lambda x} + d$ bez żadnego wcześniejszego przekształcenia danych.", isCorrect: false },
      { text: "`np.linalg.lstsq` wymaga, aby macierz cech $X$ była zawsze kwadratowa, nieosobliwa oraz symetryczna dodatnio określona.", isCorrect: false }
    ],
    explanation: "Z Lab 6–7: `np.polyfit` (wielomiany), `np.linalg.lstsq` (dowolna liniowa baza cech, także prostokątne układy!), `scipy.optimize.curve_fit` (modele nieliniowe z punktem startowym `p0`)."
  },

  // --- X. Wykład 6 & Lab 8: Rozkład SVD i zastosowania (10 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Wykład 6: Rozkład SVD",
    text: "Jakie są wymiary i własności trzech macierzy w pełnym rozkładzie SVD dowolnej rzeczywistej macierzy $A \\in \\mathbb{R}^{m \\times n}$: $A = U \\Sigma V^T$?",
    options: [
      { text: "Macierze $U_{m \\times m}$ i $V_{n \\times n}$ są kwadratowe i ortogonalne ($U^T U = I_m$, $V^T V = I_n$).", isCorrect: true },
      { text: "Macierz $\\Sigma_{m \\times n}$ ma na przekątnej rzeczywiste, nieujemne wartości $\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge 0$.", isCorrect: true },
      { text: "Wartości szczególne $\\sigma_i$ mogą być liczbami ujemnymi lub zespolonymi, jeśli wyjściowa macierz $A$ jest niesymetryczna.", isCorrect: false },
      { text: "Macierz $\\Sigma$ w pełnym SVD jest zawsze kwadratowa o wymiarze $m \\times m$, nawet wtedy gdy macierz $A$ jest prostokątna ($m \\ne n$).", isCorrect: false },
      { text: "W pełnym rozkładzie SVD kolumny macierzy $U$ nie muszą być ortogonalne — wystarczy, by miały długość równą $1$.", isCorrect: false }
    ],
    explanation: "W pełnym SVD: $U$ jest $m\\times m$ (ortogonalna), $\\Sigma$ jest $m\\times n$ (pseudodiagonalna z nieujemnymi $\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge 0$), $V^T$ jest $n\\times n$ (ortogonalna). Wartości szczególne to $\\sqrt{\\lambda_i(A^T A)} \\ge 0$ — zawsze rzeczywiste i nieujemne!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 6 & Lab 8: SVD",
    text: "Jak interpretuje się przedstawienie rozkładu SVD w postaci sumy diadycznej $A = \\sum_{i=1}^{r} \\sigma_i u_i v_i^T$ (Wykład 6, Lab 8)?",
    options: [
      { text: "Każdy składnik $u_i v_i^T$ (`np.outer(u_i, v_i)`) jest macierzą rzędu dokładnie $1$.", isCorrect: true },
      { text: "Pierwsze składniki (największe $\\sigma_i$) niosą najwięcej informacji o obrazie; pojedynczy składnik tworzy układ pasków.", isCorrect: true },
      { text: "Każdy pojedynczy iloczyn diadyczny $u_i v_i^T$ ma pełny rząd równy $\\min(m, n)$, dzięki czemu sam w sobie odtwarza wszystkie szczegóły obrazu.", isCorrect: false },
      { text: "Ostatni składnik $\\sigma_r u_r v_r^T$ (dla najmniejszej wartości osobliwej $\\sigma_r$) wnosi zawsze największy wkład w rekonstrukcję obrazu.", isCorrect: false },
      { text: "Sumowanie składników SVD wymaga zawsze równej liczby wierszy i kolumn macierzy ($m = n$).", isCorrect: false }
    ],
    explanation: "To serce Lab 8: obraz $A$ rozkładamy na sumę „klocków” rzędu 1 ($\\sigma_i u_i v_i^T$) posortowanych od najważniejszego ($\\sigma_1$) do najmniej istotnego ($\\sigma_r$)!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 6 & Lab 8: SVD",
    text: "Co oznacza parametr `full_matrices=False` w funkcji `np.linalg.svd(A, full_matrices=False)` stosowanej na Laboratorium 8 oraz czym jest Truncated SVD?",
    options: [
      { text: "`full_matrices=False` zwraca Thin SVD ($U$ rozmiaru $m \\times k$, wektor $k$ wartości `s`, $V^T$ rozmiaru $k \\times n$ dla $k = \\min(m, n)$), dokładnie odtwarzając $A$.", isCorrect: true },
      { text: "Truncated SVD polega na świadomym obcięciu sumy do $k < \\operatorname{rank}(A)$ największych wartości osobliwych, co realizuje stratną kompresję macierzy.", isCorrect: true },
      { text: "Parametr `compute_uv=False` pozwala szybko wyznaczyć same wartości osobliwe `s` bez kosztownego budowania macierzy $U$ i $V^T$.", isCorrect: true },
      { text: "`full_matrices=False` odrzuca losową połowę wartości osobliwych, więc `U @ np.diag(s) @ Vt` nie może dokładnie odtworzyć macierzy $A$.", isCorrect: false },
      { text: "W NumPy funkcja `np.linalg.svd` zwraca trzecią macierz jako $V$ (nie transponowaną), więc rekonstrukcja wymaga `U @ np.diag(s) @ V.T`.", isCorrect: false }
    ],
    explanation: "Uwaga na częsty detal z Lab 8: `np.linalg.svd` zwraca już transponowane `Vt` ($V^T$), więc rekonstrukcja to `U @ np.diag(s) @ Vt`! `full_matrices=False` to bezstratny Thin SVD, a dopiero ręczne obcięcie do `U[:, :k] @ np.diag(s[:k]) @ Vt[:k, :]` daje stratną kompresję (Truncated SVD)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 6 & Lab 8: Eckart-Young",
    text: "W Zadaniu 3 z Laboratorium 8 sprawdzano numerycznie twierdzenie Eckarta-Younga-Mirskiego dla aproksymacji obrazu $A_k = \\sum_{i=1}^k \\sigma_i u_i v_i^T$. Jakie wzory na błąd aproksymacji z niego wynikają?",
    options: [
      { text: "Błąd w normie Frobeniusa wynosi $\\|A - A_k\\|_F = \\sqrt{\\sum_{i=k+1}^r \\sigma_i^2}$.", isCorrect: true },
      { text: "Błąd w normie spektralnej równa się pierwszej odrzuconej wartości osobliwej: $\\|A - A_k\\|_2 = \\sigma_{k+1}$.", isCorrect: true },
      { text: "Błąd $\\|A - A_k\\|_F$ jest równy sumie wszystkich zachowanych wartości osobliwych $\\sum_{i=1}^k \\sigma_i$ bez podnoszenia do kwadratu.", isCorrect: false },
      { text: "Istnieje inna macierz rzędu $k$, która daje ściśle mniejszy błąd w normie Frobeniusa niż obcięty rozkład SVD $A_k$.", isCorrect: false },
      { text: "Aby obliczyć błąd względny $\\|A - A_k\\|_F / \\|A\\|_F$, trzeba zawsze jawnie zrekonstruować całą macierz $A_k$ i odjąć ją od $A$.", isCorrect: false }
    ],
    explanation: "To niesamowita praktyczna zaleta SVD (sprawdzona na Lab 8 przez `np.isclose`): znając same wartości osobliwe `s`, od razu wiemy, jakie minimalne $k$ wybrać, aby osiągnąć np. $99\\%$ zachowanej energii lub błąd względny poniżej $5\\%$, bez rekonstruowania macierzy $A_k$!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 8: Kompresja obrazu SVD",
    text: "W Zadaniu 1 z Laboratorium 8 kompresowano obraz w skali szarości rozmiaru $m \\times n$ za pomocą $k$ pierwszych składowych SVD. Ile liczb trzeba przesłać lub zapisać?",
    options: [
      { text: "Zamiast $m \\cdot n$ pikseli wystarczy zapisać $k(m + n + 1)$ liczb ($k$ kolumn $U$ długości $m$, $k$ wierszy $V^T$ długości $n$ oraz $k$ wartości osobliwych $\\sigma_i$).", isCorrect: true },
      { text: "Kompresja przynosi realną oszczędność pamięci tylko wtedy, gdy $k(m + n + 1) < m \\cdot n$.", isCorrect: true },
      { text: "Dla obrazu kolorowego RGB rozkład SVD stosuje się niezależnie dla każdego z trzech kanałów (R, G, B).", isCorrect: true },
      { text: "Przechowywanie $k$ składowych SVD wymaga zawsze dokładnie $k^2$ liczb, niezależnie od rozdzielczości obrazu $m \\times n$.", isCorrect: false },
      { text: "Im większe $k$ wybierzemy (nawet $k = \\min(m, n)$), tym wyższy stopień kompresji i mniejszy rozmiar pliku uzyskamy.", isCorrect: false }
    ],
    explanation: "Każdy składnik $i$ to wektor $u_i$ ($m$ liczb), wektor $v_i$ ($n$ liczb) i skalar $\\sigma_i$ ($1$ liczba), więc razem $k(m+n+1)$. Dla dużych $k$ (bliskich $\\min(m,n)$) zapis SVD zajmuje wręcz WIĘCEJ miejsca niż oryginalny obraz!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 8: Widmo wartości osobliwych",
    text: "W Zadaniu 2 z Laboratorium 8 porównywano w skali logarytmicznej (`plt.semilogy`) widma wartości osobliwych trzech obrazów: szachownicy $8 \\times 8$ (z drobnym szumem), naturalnego zdjęcia oraz losowego białego szumu. Co pokazały wykresy?",
    options: [
      { text: "Szachownica ma zaledwie kilka dużych wartości osobliwych, po których następuje gwałtowny spadek do poziomu szumu — kompresuje się znakomicie (bardzo niskie $k$).", isCorrect: true },
      { text: "Zdjęcie naturalne ma płynny, stopniowy spadek wartości osobliwych, więc wymaga umiarkowanego $k$ do dobrej jakości rekonstrukcji.", isCorrect: true },
      { text: "Losowy biały szum ma niemal płaskie widmo (brak struktury i korelacji między pikselami), więc praktycznie nie poddaje się kompresji SVD.", isCorrect: true },
      { text: "Losowy biały szum kompresuje się najlepiej ze wszystkich trzech obrazów, bo ma dokładnie jedną niezerową wartość osobliwą.", isCorrect: false },
      { text: "Szachownica $8 \\times 8$ bez szumu ma pełny rząd równy rozdzielczości w pikselach (np. $512$), przez co nie da się jej skompresować.", isCorrect: false }
    ],
    explanation: "Idealna szachownica składa się z tylko 2 różnych typów wierszy (białe-czarne i czarne-białe), więc ma rząd dokładnie $2$! Dodanie drobnego szumu tworzy niski „ogonek” małych wartości osobliwych. Biały szum nie ma żadnej redundancji — jego widmo jest płaskie."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 8: PSNR i ocena obrazu",
    text: "W Zadaniu 3 z Laboratorium 8 do ilościowej oceny jakości skompresowanego obrazu (o pikselach w $[0, 1]$) użyto miary PSNR $= -20 \\log_{10}(\\text{RMSE})$. Jakie są jej cechy?",
    options: [
      { text: "Im mniejsze RMSE rekonstrukcji, tym wyższe PSNR (w decybelach, dB).", isCorrect: true },
      { text: "PSNR jest miarą obiektywną, lecz uśrednia błąd globalnie i może przeoczyć lokalne zniekształcenia (np. napisów).", isCorrect: true },
      { text: "Im wyższa wartość PSNR w decybelach, tym gorsza jakość zrekonstruowanego obrazu i tym większy błąd średniokwadratowy.", isCorrect: false },
      { text: "Dla idealnej rekonstrukcji ($\\text{RMSE} = 0$) wartość PSNR wynosi $0\\text{ dB}$.", isCorrect: false },
      { text: "Wartość PSNR zależy od rozmiaru monitora i oświetlenia pokoju.", isCorrect: false }
    ],
    explanation: "Gdy $\\text{RMSE} \\to 0$, to $-20\\log_{10}(\\text{RMSE}) \\to +\\infty$ (im wyższe PSNR, tym lepiej — np. powyżej $30$–$35\\text{ dB}$ obraz wygląda już bardzo dobrze). Mimo to PSNR uśrednia błąd globalnie i nie oddaje w pełni percepcji ludzkiego oka."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 8: Odszumianie przez SVD",
    text: "W Zadaniu 3c z Laboratorium 8 do zdjęcia dodano szum gaussowski (`A_szum`), policzono jego SVD i mierzono błąd RMSE rekonstrukcji `A_k` względem CZYSTEGO oryginału `A` w funkcji $k$. Jaki kształt miał ten wykres?",
    options: [
      { text: "Błąd względem czystego obrazu spada do minimum dla pośredniego $k^*$, a dla większych $k$ rośnie przez odtwarzanie szumu.", isCorrect: true },
      { text: "Błąd względem czystego obrazu `A` spadał monotonicznie aż do zera przy $k = \\min(m, n)$.", isCorrect: false },
      { text: "Najlepsze odszumianie uzyskano dla pełnego $k = \\min(m, n)$.", isCorrect: false },
      { text: "Rozkład SVD nie usuwa szumu, bo szum koncentruje się wyłącznie w $\\sigma_1$.", isCorrect: false },
      { text: "Usunięcie pierwszej, największej wartości osobliwej $\\sigma_1$ przy zachowaniu najmniejszych daje najlepszy czysty obraz.", isCorrect: false }
    ],
    explanation: "To kapitalna obserwacja z Lab 8! Gdy mierzymy błąd wobec zaszumionego `A_szum`, maleje on monotonicznie do $0$. Ale gdy mierzymy błąd wobec prawdziwego czystego `A`, krzywa ma wyraźne minimum w punkcie $k^*$ — zachowanie kolejnych składowych ponad $k^*$ tylko przywraca szum!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 6: Pseudoodwrotność",
    text: "Jak działa pseudoodwrotność Moore'a-Penrose'a $A^+ = V \\Sigma^+ U^T$ w rozwiązywaniu układów liniowych $Ax = b$ o dowolnym kształcie (Wykład 6)?",
    options: [
      { text: "Dla kwadratowej macierzy nieosobliwej $A$ pokrywa się ze zwykłą odwrotnością: $A^+ = A^{-1}$.", isCorrect: true },
      { text: "Dla układu nadokreślonego ($m > n$) wektor $x = A^+ b$ minimalizuje normę residuum $\\|Ax - b\\|_2$ (rozwiązanie OLS).", isCorrect: true },
      { text: "Dla układu podokreślonego ($m < n$) lub o niepełnym rzędzie wektor $x = A^+ b$ spośród wszystkich rozwiązań minimalizujących residuum wybiera to o najmniejszej normie $\\|x\\|_2$.", isCorrect: true },
      { text: "Macierz $\\Sigma^+$ powstaje przez odwrócenie wszystkich wartości szczególnych, łącznie z zamianą zer $\\sigma_i = 0$ na $\\infty$.", isCorrect: false },
      { text: "Pseudoodwrotność $A^+$ istnieje wyłącznie dla macierzy symetrycznych dodatnio określonych.", isCorrect: false }
    ],
    explanation: "W $\\Sigma^+$ odwracamy WYŁĄCZNIE niezerowe wartości szczególne ($1/\\sigma_i$), a zera pozostają zerami! Dzięki temu $A^+$ istnieje dla absolutnie każdej macierzy i rozwiązuje jednolicie układy kwadratowe, nadokreślone, podokreślone i osobliwe."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 6: SVD i PCA",
    text: "W jaki sposób analiza głównych składowych (PCA) wykorzystuje rozkład SVD w redukcji wymiarowości danych (Wykład 6)?",
    options: [
      { text: "Najpierw centruje się dane (odejmuje średnią w każdej kolumnie/cesze), aby główny kierunek nie wskazywał po prostu średniej zbioru.", isCorrect: true },
      { text: "Kolumny macierzy $V$ odpowiadające największym wartościom osobliwym wyznaczają kierunki (osie), wzdłuż których dane mają największą wariancję.", isCorrect: true },
      { text: "Rzutując dane na pierwsze $k$ głównych składowych ($A V_k$), redukujemy wymiarowość z $n$ do $k$ przy minimalnej utracie wariancji.", isCorrect: true },
      { text: "PCA usuwa pierwsze $k$ największych wartości osobliwych, zachowując wyłącznie najmniejsze, bo niosą one najwięcej wariancji.", isCorrect: false },
      { text: "PCA nie wymaga centrowania danych, ponieważ przesunięcie całego zbioru o wektor stały nigdy nie wpływa na kierunek pierwszego wektora $v_1$.", isCorrect: false }
    ],
    explanation: "Dla wycentrowanej macierzy danych $A$ macierz kowariancji jest proporcjonalna do $A^T A = V \\Sigma^2 V^T$. Kolumny $V$ są więc dokładnie wektorami własnymi macierzy kowariancji, a rzut $A V_k = U_k \\Sigma_k$ przenosi dane w nową, $k$-wymiarową bazę nieskorelowanych cech!"
  },

  // --- Y. Wykład 7 & Lab 9 / 9_1: Optymalizacja (10 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Wykład 7: Wstęp do optymalizacji",
    text: "Jakie podstawowe pojęcia definiuje się w zadaniach optymalizacji (Wykład 7, Lab 9_1)? Zaznacz wszystkie prawdziwe zdania:",
    options: [
      { text: "Funkcja celu (w uczeniu maszynowym: funkcja straty) to wielkość skalarna $f(x)$, którą minimalizujemy lub maksymalizujemy.", isCorrect: true },
      { text: "Maksymalizację funkcji $f(x)$ można zawsze sprowadzić do minimalizacji funkcji $-f(x)$.", isCorrect: true },
      { text: "Punkt siodłowy to punkt stacjonarny ($\\nabla f = 0$), w którym w pewnych kierunkach funkcja rośnie, a w innych maleje.", isCorrect: true },
      { text: "Każde minimum lokalne dowolnej gładkiej funkcji jest automatycznie jej minimum globalnym.", isCorrect: false },
      { text: "Zadanie optymalizacji z ograniczeniami nie różni się w żaden sposób od zadania bez ograniczeń — rozwiązanie leży zawsze wewnątrz dziedziny z $\\nabla f = 0$.", isCorrect: false }
    ],
    explanation: "W optymalizacji bez ograniczeń punkty stacjonarne ($\\nabla f = 0$) mogą być minimami, maksimami albo punktami siodłowymi. W zadaniach z ograniczeniami minimum leży bardzo często na BRZEGU obszaru dopuszczalnego (gdzie $\\nabla f \\ne 0$!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 7: Warunki optymalności",
    text: "Jakie warunki dotyczące gradientu $\\nabla f(x^*)$ i macierzy Hessego $H(x^*) = \\nabla^2 f(x^*)$ charakteryzują minimum lokalne dwukrotnie różniczkowalnej funkcji $f: \\mathbb{R}^n \\to \\mathbb{R}$ bez ograniczeń?",
    options: [
      { text: "Warunkiem koniecznym 1. rzędu jest zerowanie się gradientu: $\\nabla f(x^*) = 0$.", isCorrect: true },
      { text: "Warunkiem koniecznym 2. rzędu jest półdodatnia określoność hesjanu w punkcie $x^*$ (wszystkie jego wartości własne $\\lambda_i \\ge 0$).", isCorrect: true },
      { text: "Warunkiem wystarczającym istnienia ścisłego minimum lokalnego jest $\\nabla f(x^*) = 0$ oraz dodatnia określoność hesjanu (wszystkie $\\lambda_i > 0$).", isCorrect: true },
      { text: "Jeżeli w punkcie stacjonarnym $\\nabla f(x^*) = 0$ wszystkie wartości własne hesjanu są ujemne ($\\lambda_i < 0$), to $x^*$ jest ścisłym minimum lokalnym.", isCorrect: false },
      { text: "Warunek $\\nabla f(x^*) = 0$ bez sprawdzania hesjanu zawsze wystarcza do rozstrzygnięcia, że punkt $x^*$ jest minimum.", isCorrect: false }
    ],
    explanation: "Pamiętaj prostą analogię z 1D ($f'(x^*)=0$ i $f''(x^*) > 0$ dla minimum!): w $n$ wymiarach rolę $f'$ przejmuje gradient $\\nabla f$, a rolę $f''$ macierz drugich pochodnych — hesjan $H$ (dodatnio określony $\\implies$ minimum, ujemnie określony $\\implies$ maksimum, nieokreślony $\\implies$ siodło!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 7: Metody gradientowe",
    text: "Czym różnią się trzy podstawowe metody gradientowe: spadek gradientowy (GD), metoda najszybszego spadku (steepest descent) oraz metoda gradientów sprzężonych (CG)?",
    options: [
      { text: "Antygradient $-\\nabla f(x_k)$ wskazuje lokalnie kierunek najszybszego spadku wartości funkcji celu.", isCorrect: true },
      { text: "W spadku gradientowym ze stałym krokiem $\\eta$ nie rozwiązuje się zadania 1D w każdym kroku, natomiast w najszybszym spadku dobiera się optymalne $\\alpha_k$ wzdłuż antygradientu.", isCorrect: true },
      { text: "Metoda gradientów sprzężonych poprawia kierunek ruchu (dodając składową poprzedniego kierunku), unikając „zygzakowania” w wąskich dolinach.", isCorrect: true },
      { text: "W metodzie gradientu prostego ruch odbywa się zawsze w kierunku $+\\nabla f(x_k)$ (zgodnie z gradientem), aby minimalizować funkcję.", isCorrect: false },
      { text: "Metoda najszybszego spadku znajduje zawsze minimum dowolnej formy kwadratowej w dokładnie $1$ kroku, nawet w silnie wydłużonej dolinie.", isCorrect: false }
    ],
    explanation: "Gradient $+\\nabla f$ wskazuje kierunek najszybszego WZROSTU, więc przy minimalizacji idziemy w kierunku $-\\nabla f$! Najszybszy spadek „zygzakuje” pod kątami prostymi w wąskich dolinach (w 1 kroku trafia tylko dla idealnie okrągłych poziomic $\\kappa = 1$!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 7: Optymalizatory w ML",
    text: "Jak działają i czym się różnią metody optymalizacji 1. rzędu używane w uczeniu maszynowym (Wykład 7)? Zaznacz wszystkie poprawne stwierdzenia:",
    options: [
      { text: "SGD liczy przybliżony gradient na losowym mini-batchu zamiast na całym zbiorze uczącym.", isCorrect: true },
      { text: "Momentum uśrednia historyczne gradienty, tłumiąc oscylacje w wąskich dolinach.", isCorrect: true },
      { text: "AdaGrad i RMSProp skalują krok osobno dla każdego parametru na podstawie historii kwadratów gradientów.", isCorrect: true },
      { text: "Adam łączy ideę pędu (Momentum) z adaptacyjnym skalowaniem kroku jak w RMSProp.", isCorrect: true },
      { text: "SGD oraz Adam wymagają w każdej iteracji obliczenia i odwrócenia pełnej macierzy drugich pochodnych (hesjanu) na całym zbiorze uczącym.", isCorrect: false }
    ],
    explanation: "Cała ta rodzina (SGD $\\to$ Momentum/Nesterov $\\to$ AdaGrad $\\to$ RMSProp $\\to$ Adam) to metody wyłącznie 1. rzędu (pamięć $O(n)$, brak hesjanu!), stworzone z myślą o ogromnych zbiorach danych i milionach parametrów."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 7: Metoda Newtona",
    text: "Jakie są zalety oraz ograniczenia klasycznej metody Newtona w optymalizacji wielowymiarowej ($x_{k+1} = x_k - [\\nabla^2 f(x_k)]^{-1} \\nabla f(x_k)$)?",
    options: [
      { text: "Blisko minimum zbiega kwadratowo (dla wypukłej formy kwadratowej trafia w minimum w 1 kroku).", isCorrect: true },
      { text: "Wymaga pamięci $O(n^2)$ na hesjan oraz kosztu $O(n^3)$ na rozwiązanie układu w każdym kroku.", isCorrect: true },
      { text: "Dla dowolnej funkcji niewypukłej z dowolnego startu czysta metoda Newtona gwarantuje zawsze spadek wartości funkcji w każdej iteracji.", isCorrect: false },
      { text: "Metoda Newtona w optymalizacji nie wymaga obliczania gradientu ani drugich pochodnych funkcji celu, korzysta wyłącznie z wartości $f(x)$.", isCorrect: false },
      { text: "Nawet gdy hesjan jest ujemnie określony, krok Newtona kieruje się zawsze w stronę minimum lokalnego funkcji celu.", isCorrect: false }
    ],
    explanation: "Newton aproksymuje funkcję lokalnie paraboloidą (rozwinięcie Taylora 2. rzędu) i skacze w jej wierzchołek — stąd 1 krok dla formy kwadratowej i kwadratowa zbieżność! Ale jeśli lokalna paraboloida jest „do góry nogami” (nieokreślony/ujemny hesjan), Newton skoczy w stronę siodła lub maksimum!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 7: BFGS i L-BFGS",
    text: "Dlaczego metody quasi-Newtonowskie (BFGS oraz L-BFGS) są tak często wybieranymi solverami w `scipy.optimize.minimize` (Wykład 7, Lab 9)?",
    options: [
      { text: "Nie wymagają jawnego obliczania macierzy Hessego — przybliżają ją (lub jej odwrotność) iteracyjnie wyłącznie na podstawie kolejnych zmian położenia i gradientu.", isCorrect: true },
      { text: "Osiągają zbieżność superliniową (znacznie szybszą niż zwykły gradient prosty) kosztem $O(n^2)$ na krok zamiast $O(n^3)$ w metodzie Newtona.", isCorrect: true },
      { text: "Wariant L-BFGS (Limited-memory BFGS) przechowuje jedynie kilka ostatnich par wektorów zmian, redukując pamięć z $O(n^2)$ do $O(mn)$.", isCorrect: true },
      { text: "BFGS jest metodą bezgradientową (0. rzędu), która w ogóle nie używa informacji o gradiencie funkcji celu.", isCorrect: false },
      { text: "L-BFGS wymaga wielokrotnie więcej pamięci niż klasyczny BFGS, ponieważ przechowuje pełne hesjany z wszystkich dotychczasowych iteracji.", isCorrect: false }
    ],
    explanation: "BFGS to złoty standard dla gładkich problemów średniej skali (koszt $O(n^2)$ zamiast $O(n^3)$ w Newtonie), a L-BFGS (i wersja z ograniczeniami pudełkowymi `L-BFGS-B`) skaluje tę ideę na duże wymiary dzięki pamięci liniowej $O(mn)$!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 7: Gauss-Newton i LM",
    text: "Do jakich zadań służą metody Gaussa-Newtona oraz Levenberga-Marquardta i jaka jest między nimi relacja?",
    options: [
      { text: "Są wyspecjalizowane do zadań nieliniowych najmniejszych kwadratów: $\\min_p \\frac{1}{2} \\sum_k (r_k(p))^2$.", isCorrect: true },
      { text: "Metoda Gaussa-Newtona przybliża hesjan za pomocą samych pierwszych pochodnych reszt (macierzy Jacobiego $J$): $H \\approx J^T J$.", isCorrect: true },
      { text: "Metoda Levenberga-Marquardta dodaje człon tłumiący $+\\lambda I$ do $J^T J$, płynnie przechodząc między krokiem gradientowym (duże $\\lambda$) a krokiem Gaussa-Newtona (małe $\\lambda$).", isCorrect: true },
      { text: "Metoda Levenberga-Marquardta stanowi jeden z domyślnych algorytmów pod spodem funkcji `scipy.optimize.curve_fit`.", isCorrect: true },
      { text: "Metoda Gaussa-Newtona może być stosowana wyłącznie wtedy, gdy funkcja $r_k(p)$ jest liniowa względem parametrów $p$.", isCorrect: false }
    ],
    explanation: "W nieliniowych najmniejszych kwadratach pełny hesjan to $J^T J + \\sum r_k \\nabla^2 r_k$. Pominięcie trudnego drugiego składnika daje metodę Gaussa-Newtona, a dodanie regularyzacji $+\\lambda I$ daje niezawodnego Levenberga-Marquardta (chroniącego przed osobliwym $J^T J$ i zapewniającego zbieżność!)."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 9 & 9_1: Funkcje testowe",
    text: "Jakie właściwości mają dwie klasyczne funkcje testowe optymalizacji z Laboratoriów 9 i 9_1: funkcja Rosenbrocka oraz funkcja Rastrigina?",
    options: [
      { text: "Rosenbrock ma jedno minimum globalne w $(1, 1)$ ($f = 0$) w wąskiej zakrzywionej dolinie, którą ujawnia skala logarytmiczna.", isCorrect: true },
      { text: "Rastrigin ma minimum globalne w $(0, 0)$ ($f = 0$) oraz gęstą kratę minimów lokalnych przez wyraz $-A\\cos(2\\pi x_i)$.", isCorrect: true },
      { text: "Minimum globalne dwuwymiarowej funkcji Rosenbrocka znajduje się w punkcie $(0, 0)$, a funkcji Rastrigina w punkcie $(1, 1)$.", isCorrect: false },
      { text: "Funkcja Rastrigina jest funkcją ściśle wypukłą, więc posiada wyłącznie jedno minimum lokalne równe minimum globalnemu.", isCorrect: false },
      { text: "Skala liniowa pokazuje dno doliny Rosenbrocka znacznie wyraźniej niż skala logarytmiczna, ponieważ nie kompresuje dużych wartości na zboczach.", isCorrect: false }
    ],
    explanation: "Z Lab 9 i 9_1: Rosenbrock (minimum w $(1,1)$, $f=0$) testuje radzenie sobie ze źle uwarunkowaną, zakrzywioną doliną (stąd skala logarytmiczna na wykresie!); Rastrigin (minimum w $(0,0)$, $f=0$) testuje wielomodalność (setki lokalnych dołków!)."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 9_1: Wyścig solverów",
    text: "W Zadaniu 3 z Laboratorium 9_1 uruchamiano solvery `scipy.optimize.minimize` (CG, BFGS, L-BFGS-B) na funkcji Rosenbrocka najpierw BEZ podanego gradientu, a potem Z jawnym gradientem (`jac=rosen_grad`). Co zaobserwowano?",
    options: [
      { text: "Minimalizacja w `scipy.optimize.minimize` z jawnym gradientem (`jac=...`) zużywa znacznie mniej wywołań `nfev` i unika błędu `precision loss` w BFGS.", isCorrect: true },
      { text: "Podanie dokładnego gradientu spowalnia BFGS i CG na funkcji Rosenbrocka.", isCorrect: false },
      { text: "Metoda Nelder-Mead używa parametru `jac` do obliczania dokładnego hesjanu.", isCorrect: false },
      { text: "Różnice skończone w `minimize` dają zawsze tę samą precyzję i liczbę wywołań co dokładny gradient.", isCorrect: false },
      { text: "Bez podanego `jac` solver `minimize` zawsze rzuca wyjątek i nie uruchamia żadnej metody gradientowej.", isCorrect: false }
    ],
    explanation: "To ważna lekcja inżynierska z Lab 9_1: metody gradientowe (CG, BFGS, L-BFGS-B) z dokładnym gradientem (analitycznym lub z AD!) są o niebo szybsze i dokładniejsze niż z domyślnym gradientem z różnic skończonych (który potrafi zmylić line search i dać `precision loss`!). Nelder-Mead jest metodą bezgradientową i w ogóle nie korzysta z `jac`."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 9_1: Optymalizacja globalna",
    text: "Na Laboratorium 9_1 do znalezienia minimum globalnego wielomodalnej funkcji Rastrigina zastosowano globalne solvery z `scipy.optimize`: `differential_evolution` oraz `dual_annealing`. Co je charakteryzuje?",
    options: [
      { text: "Są to metody globalne (ewolucyjna i symulowane wyżarzanie), które potrafią skutecznie omijać lokalne minima funkcji Rastrigina.", isCorrect: true },
      { text: "Wymagają podania ograniczonego obszaru poszukiwań (`bounds`) oraz — w celu powtarzalności eksperymentów — ziarna generatora losowego (`seed`).", isCorrect: true },
      { text: "Zużywają znacznie więcej wywołań funkcji celu (`nfev`) niż metody lokalne, co jest ceną za przeszukiwanie całego obszaru.", isCorrect: true },
      { text: "Działają całkowicie deterministycznie bez użycia liczb losowych i znajdują minimum Rastrigina w mniej niż 5 wywołaniach funkcji.", isCorrect: false },
      { text: "Wymagają, aby użytkownik podał dokładny analityczny hesjan funkcji celu.", isCorrect: false }
    ],
    explanation: "Na Rastriginie lokalne solvery (Nelder-Mead, BFGS, CG) niemal zawsze wpadają w najbliższy dołek, podczas gdy `differential_evolution` i `dual_annealing` przeszukują obszar `bounds` globalnie (kosztem tysięcy `nfev`, bez wymogu pochodnych!)."
  },

  // --- Z. Wykład 8 & Lab 10: Całkowanie, różniczkowanie i AD (10 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Wykład 8: Całkowanie numeryczne",
    text: "Na czym polega ogólna postać kwadratury numerycznej $\\int_a^b f(x) dx \\approx \\sum_{i=0}^n w_i f(x_i)$ oraz jak definiuje się jej rząd dokładności (Wykład 8)?",
    options: [
      { text: "Kwadratura przybliża całkę sumą ważoną wartości funkcji w wybranych węzłach: $\\sum w_i f(x_i)$.", isCorrect: true },
      { text: "Rząd dokładności $p$ to najwyższy stopień wielomianu całkowanego przez kwadraturę dokładnie.", isCorrect: true },
      { text: "Rząd dokładności kwadratury określa zawsze liczbę iteracji pętli `for` potrzebną do zsumowania wag i węzłów.", isCorrect: false },
      { text: "Każda kwadratura numeryczna wymaga najpierw symbolicznego wyznaczenia elementarnej funkcji pierwotnej $F(x)$ na przedziale $[a, b]$.", isCorrect: false },
      { text: "Kwadratury Newtona-Cotesa wybierają węzły losowo z rozkładu jednostajnego zamiast na siatce równoodległej.", isCorrect: false }
    ],
    explanation: "Kwadratury numeryczne liczą całkę oznaczoną wyłącznie z wartości funkcji w węzłach $\\sum w_i f(x_i)$ (bez funkcji pierwotnej!). Rząd dokładności $p$ mówi, że wszystkie wielomiany stopnia $\\le p$ są całkowane dokładnie."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 8 & Lab 10: Newton-Cotes",
    text: "Porównaj trzy podstawowe proste kwadratury Newtona-Cotesa na przedziale $[a, b]$ (Wykład 8, Lab 10): prostokątów (punktu środkowego), trapezów i Simpsona.",
    options: [
      { text: "Wzór punktu środkowego używa 1 węzła w środku przedziału $(a+b)/2$ (kwadratura otwarta) i całkuje dokładnie wielomiany stopnia $\\le 1$.", isCorrect: true },
      { text: "Wzór trapezów używa 2 węzłów na końcach $a, b$ (kwadratura zamknięta), przybliża funkcję odcinkiem i ma rząd $p = 1$.", isCorrect: true },
      { text: "Wzór Simpsona używa 3 węzłów ($a, \\frac{a+b}{2}, b$), przybliża funkcję parabolą i osiąga rząd aż $p = 3$.", isCorrect: true },
      { text: "Wzór trapezów jest kwadraturą otwartą, ponieważ nie korzysta z wartości funkcji na końcach przedziału $a$ oraz $b$.", isCorrect: false },
      { text: "Prosty wzór Simpsona ma rząd dokładności $p = 2$, więc dla funkcji $f(x) = x^3$ daje już duży błąd.", isCorrect: false }
    ],
    explanation: "Dla $f(x) = x^3$ prosty wzór Simpsona daje błąd dokładnie ZERO (bonus symetrii: parabola ma stopień 2, ale kwadratura Simpsona ma rząd $p = 3$)! Wzór trapezów i Simpsona to kwadratury zamknięte (używają końców $a, b$), a punktu środkowego — otwarta."
  },
  {
    category: "Pytania autorskie",
    source: "Lab 10: Kwadratury złożone",
    text: "W Zadaniu 1 z Laboratorium 10 obliczano całkę $\\int_0^1 e^{-2x} dx$ prostymi i złożonymi (10 podprzedziałów) metodami prostokątów, trapezów i Simpsona. Co wykazało porównanie?",
    options: [
      { text: "Złożony wzór Simpsona (10 podprzedziałów) uzyskał najwyższą dokładność (ok. 6 poprawnych miejsc po przecinku) dzięki rzędowi błędu $O(h^4)$.", isCorrect: true },
      { text: "Złożony wzór trapezów (błąd $O(h^2)$) okazał się znacznie dokładniejszy od prostego wzoru trapezów na całym przedziale $[0, 1]$.", isCorrect: true },
      { text: "Podział przedziału $[a, b]$ na wiele krótkich podprzedziałów (kwadratury złożone) unika problemów numerycznych wysokostopniowych kwadratur Newtona-Cotesa.", isCorrect: true },
      { text: "Prosty wzór prostokątów na całym $[0, 1]$ był dokładniejszy niż złożony wzór Simpsona na 10 podprzedziałach.", isCorrect: false },
      { text: "Złożony wzór Simpsona nie może być stosowany do funkcji wykładniczych takich jak $e^{-2x}$, a wyłącznie do wielomianów.", isCorrect: false }
    ],
    explanation: "Na Lab 10 dla $e^{-2x}$ i $n=10$ ($h = 0.1$) błąd $h^4 = 10^{-4}$ (z dzielnikiem $180$ we wzorze na błąd!) daje od razu dokładność rzędu $10^{-6}$ — podczas gdy złożone trapezy ($O(h^2)$) dają dopiero ok. $10^{-3}$."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 8: Kwadratury Gaussa",
    text: "Czym kwadratury Gaussa (np. Gaussa-Legendre'a) różnią się od kwadratur Newtona-Cotesa (Wykład 8)?",
    options: [
      { text: "W kwadraturach Gaussa dobiera się optymalnie zarówno wagi, jak i położenia węzłów.", isCorrect: true },
      { text: "Na $n + 1$ węzłach kwadratura Gaussa osiąga maksymalny rząd $2n + 1$, a jej wagi są dodatnie.", isCorrect: true },
      { text: "Kwadratury Gaussa-Legendre'a mają wszystkie węzły rozmieszczone równoodlegle, włącznie z obydwoma końcami przedziału $-1$ oraz $+1$.", isCorrect: false },
      { text: "Dla tej samej liczby węzłów kwadratury Gaussa osiągają zawsze niższy rząd dokładności niż otwarte i zamknięte kwadratury Newtona-Cotesa.", isCorrect: false },
      { text: "Węzły kwadratury Gaussa-Legendre'a są liczbami całkowitymi.", isCorrect: false }
    ],
    explanation: "Węzły Gaussa-Legendre'a leżą WEWNĄTRZ przedziału $(-1, 1)$ (kwadratura otwarta!), są niewymiernymi zerami wielomianów Legendre'a, wszystkie wagi są dodatnie (świetna stabilność!), a rząd $2n+1$ jest maksymalny możliwy dla $n+1$ węzłów!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 8: Romberg i Monte Carlo",
    text: "Kiedy warto sięgnąć po metodę Romberga, a kiedy po całkowanie metodą Monte Carlo (Wykład 8)?",
    options: [
      { text: "Metoda Romberga dla gładkich funkcji 1D systematycznie poprawia złożony wzór trapezów za pomocą ekstrapolacji Richardsona, osiągając bardzo wysoką dokładność.", isCorrect: true },
      { text: "Metoda Monte Carlo szacuje całkę przez uśrednianie wartości funkcji w $N$ losowych punktach dziedziny i ma błąd malejący jak $O(1/\\sqrt{N})$.", isCorrect: true },
      { text: "Największą zaletą Monte Carlo jest brak „przekleństwa wymiarowości” — tempo $O(1/\\sqrt{N})$ nie pogarsza się ze wzrostem wymiaru całki $d$.", isCorrect: true },
      { text: "Klasyczne kwadratury siatkowe (np. produktowy Simpson) wymagają $m^d$ węzłów w $d$ wymiarach, co czyni je niewykonalnymi już dla kilkunastu wymiarów.", isCorrect: true },
      { text: "Aby zmniejszyć błąd całkowania Monte Carlo $10$-krotnie, wystarczy zwiększyć liczbę losowanych punktów $N$ zaledwie dwukrotnie.", isCorrect: false }
    ],
    explanation: "Ponieważ błąd Monte Carlo maleje jak $1/\\sqrt{N}$, zmniejszenie błędu $10$-krotnie wymaga aż $100$-krotnie więcej próbek $N$! W 1D to wolne, ale w $20$ wymiarach siatka po $10$ punktów na oś wymagałaby $10^{20}$ ewaluacji — tam Monte Carlo nie ma konkurencji!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 8: Różniczkowanie numeryczne",
    text: "Porównaj podstawowe ilorazy różnicowe wyznaczania pierwszej pochodnej $f'(x_0)$ (Wykład 8): 2-punktowy w przód/wstecz oraz 3-punktowy centralny.",
    options: [
      { text: "Dwupunktowy iloraz w przód $\\frac{f(x_0+h) - f(x_0)}{h}$ oraz wstecz $\\frac{f(x_0) - f(x_0-h)}{h}$ mają błąd obcięcia rzędu $O(h)$.", isCorrect: true },
      { text: "Iloraz centralny $\\frac{f(x_0+h) - f(x_0-h)}{2h}$ dzięki symetrycznemu zniesieniu wyrazu z $f''$ osiąga wyższy rząd dokładności $O(h^2)$.", isCorrect: true },
      { text: "Wszystkie rzeczywiste ilorazy różnicowe dzielą różnicę bliskich wartości przez małe $h$, więc dla zbyt małego $h$ ulegają katastrofalnej utracie cyfr znaczących.", isCorrect: true },
      { text: "Iloraz centralny wymaga wyznaczenia trzech wartości funkcji ($f(x_0-h), f(x_0), f(x_0+h)$), więc jest droższy od ilorazu w przód.", isCorrect: false },
      { text: "Dwupunktowy iloraz w przód ma błąd obcięcia rzędu $O(h^4)$, ponieważ korzysta z rozwinięcia Taylora.", isCorrect: false }
    ],
    explanation: "Iloraz centralny $\\frac{f(x_0+h) - f(x_0-h)}{2h}$ NIE używa $f(x_0)$ (tylko 2 wywołania $f$, dokładnie tyle samo co iloraz w przód!), a przy tym daje o rząd lepszą dokładność $O(h^2)$ zamiast $O(h)$!"
  },
  {
    category: "Pytania autorskie",
    source: "Lab 10: Różniczkowanie przy asymptocie",
    text: "W Zadaniu 1–2 z Laboratorium 10 różniczkowano numerycznie funkcję $f(x) = \\sqrt{\\tan^2(x) + 1} - \\tan(x)$ w pobliżu asymptot $\\frac{\\pi}{2} + k\\pi$. Co pokazało badanie błędu względnego po obu stronach asymptoty?",
    options: [
      { text: "Dla $\\tan(x) \\to +\\infty$ odejmowanie dwóch wielkich, niemal równych liczb powoduje utratę cyfr znaczących.", isCorrect: true },
      { text: "Dla $\\tan(x) \\to -\\infty$ wyrażenie staje się dodawaniem dwóch dużych liczb dodatnich bez utraty cyfr.", isCorrect: true },
      { text: "Błąd względny obliczeń był idealnie symetryczny i identyczny po lewej oraz po prawej stronie każdej asymptoty $x = \\frac{\\pi}{2} + k\\pi$.", isCorrect: false },
      { text: "W pobliżu asymptoty funkcja $f(x)$ jest dokładnie stała i równa $1$, dzięki czemu wszystkie ilorazy różnicowe dają błąd równy zero.", isCorrect: false },
      { text: "Utrata cyfr znaczących w tym przykładzie występuje wyłącznie po stronie $\\tan(x) \\to -\\infty$ przy dodawaniu dwóch liczb dodatnich.", isCorrect: false }
    ],
    explanation: "Piękny przykład z Lab 10 łączący Wykład 1 (utrata cyfr przy odejmowaniu!) z Wykładem 8 (różniczkowanie): gdy $\\tan x \\gg 0$, mamy $\\sqrt{t^2+1} - t \\approx 0$ (catastrophic cancellation!), natomiast gdy $\\tan x \\ll 0$, mamy $\\sqrt{t^2+1} + |t|$ (bezpieczne dodawanie!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 8: Krok zespolony",
    text: "Jak działa metoda różniczkowania z krokiem zespolonym $f'(x_0) \\approx \\frac{\\operatorname{Im}(f(x_0 + ih))}{h}$ (Wykład 8) i dlaczego jest tak dokładna?",
    options: [
      { text: "Z rozwinięcia Taylora $f(x_0 + ih) = f(x_0) + i h f'(x_0) - \\frac{h^2}{2} f''(x_0) - i\\frac{h^3}{6} f'''(x_0) + \\dots$ część urojona podzielona przez $h$ daje $f'(x_0) + O(h^2)$.", isCorrect: true },
      { text: "We wzorze nie ma odejmowania dwóch bliskich liczb, więc nie zachodzi utrata cyfr znaczących i można brać bardzo małe $h$ (np. $h = 10^{-30}$).", isCorrect: true },
      { text: "Działa tylko dla funkcji holomorficznych (analitycznych), których kod w programie poprawnie obsługuje liczby zespolone.", isCorrect: true },
      { text: "Metoda z krokiem zespolonym daje zawsze błąd rzędu $O(h)$ — gorszy niż iloraz centralny — przy każdym kroku $h$.", isCorrect: false },
      { text: "Krok zespolony można stosować bez ograniczeń do funkcji nieróżniczkowalnych i zawierających operacje nieanalityczne jak `abs(x)` lub `max(0, x)`.", isCorrect: false }
    ],
    explanation: "Brak odejmowania usuwa gałąź błędów zaokrągleń $\\varepsilon/h$ z wykresu „V” — można więc zejść z $h$ do $10^{-30}$ i uzyskać pełną dokładność maszynową $16$ cyfr! Wymaga jednak funkcji analitycznej i obsługi arytmetyki zespolonej."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 8: Metody różniczkowania",
    text: "Porównaj trzy podejścia do obliczania pochodnych na komputerze omówione na Wykładzie 8: różniczkowanie numeryczne (ilorazy), symboliczne (np. SymPy) oraz automatyczne (AD).",
    options: [
      { text: "Różniczkowanie numeryczne (ilorazy) działa na „czarnej skrzynce”, ale ma błąd obcięcia i zaokrągleń.", isCorrect: true },
      { text: "Różniczkowanie symboliczne buduje wzór pochodnej, ale dla złożonych funkcji grozi rozrostem wyrażeń.", isCorrect: true },
      { text: "Różniczkowanie automatyczne (AD) stosuje regułę łańcuchową w programie i daje dokładność maszynową bez błędu obcięcia.", isCorrect: true },
      { text: "Różniczkowanie automatyczne (AD) jest po prostu inną nazwą dla ilorazu różnicowego centralnego z małym krokiem $h = 10^{-8}$ w arytmetyce `double`.", isCorrect: false },
      { text: "Różniczkowanie symboliczne jest najszybszym i najoszczędniejszym pamięciowo sposobem wyznaczania gradientu głębokiej sieci neuronowej o miliardzie wag.", isCorrect: false }
    ],
    explanation: "Prowadzący bardzo pilnuje tego rozróżnienia! AD to NIE różniczkowanie numeryczne (brak kroku $h$, brak błędu obcięcia!) i NIE różniczkowanie symboliczne (nie buduje gigantycznego wzoru algebraicznego, tylko propaguje liczby przez graf obliczeniowy regułą łańcuchową!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 8 & Lab 10: Różniczkowanie automatyczne",
    text: "Na Laboratorium 10 zaimplementowano różniczkowanie automatyczne w przód (Forward Mode AD) za pomocą klasy liczb dualnych w Pythonie. Które stwierdzenia poprawnie opisują forward vs reverse mode AD?",
    options: [
      { text: "Liczby dualne ($v + \\varepsilon v'$, $\\varepsilon^2 = 0$) z przeciążeniem operatorów liczą jednocześnie wartość i pochodną.", isCorrect: true },
      { text: "Forward mode AD wygrywa przy małej liczbie wejść i wielu wyjściach ($m \\gg n$).", isCorrect: true },
      { text: "Reverse mode AD (backpropagation) wygrywa przy wielu wejściach i jednym wyjściu ($n \\gg m$).", isCorrect: true },
      { text: "Forward mode AD jest wielokrotnie szybszy od reverse mode AD przy obliczaniu gradientu jednej funkcji straty względem miliona wag sieci neuronowej.", isCorrect: false },
      { text: "Implementacja liczb dualnych wymaga dobrania małego kroku przyrostowego $h = 10^{-6}$ w metodach `__add__` oraz `__mul__`.", isCorrect: false }
    ],
    explanation: "Dla funkcji straty $L: \\mathbb{R}^{10^6} \\to \\mathbb{R}$ forward mode potrzebowałby miliona przejść, a reverse mode (backprop) wyznacza WSZYSTKIE milion pochodnych cząstkowych w JEDNYM przejściu wstecz (kosztem zapamiętania wartości pośrednich z forward passu)!"
  },

  // --- AA. Wykład 9 (nadchodzący) + Algebra 1: Wartości własne, algorytm QR, podstawy algebry (14 pytań) ---
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Co oznacza równanie $Av = \\lambda v$ (dla kwadratowej macierzy $A$ oraz niezerowego wektora $v \\ne 0$) w sensie algebraicznym i geometrycznym?",
    options: [
      { text: "Geometrycznie wektor własny $v$ wyznacza kierunek niezmienniczy przekształcenia $A$ — macierz $A$ jedynie rozciąga, kurczy lub odwraca ten wektor o czynnik $\\lambda$, bez obracania go z jego prostej.", isCorrect: true },
      { text: "Każda niezerowa wielokrotność $c \\cdot v$ ($c \\ne 0$) wektora własnego $v$ jest również wektorem własnym dla tej samej wartości własnej $\\lambda$.", isCorrect: true },
      { text: "Wektor zerowy $v = 0$ jest zawsze uznawany za najważniejszy wektor własny odpowiadający każdej liczbie $\\lambda \\in \\mathbb{C}$.", isCorrect: false },
      { text: "Wartość własna $\\lambda = 0$ występuje wtedy i tylko wtedy, gdy macierz $A$ jest osobliwa ($\\det(A) = 0$).", isCorrect: true },
      { text: "Wektor własny $v$ jest zawsze jednoznaczny co do długości — jego norma musi być z definicji równa dokładnie $|\\lambda|$.", isCorrect: false }
    ],
    explanation: "Wektor zerowy jest z definicji wykluczony (bo $A\\cdot 0 = \\lambda \\cdot 0$ zachodzi trywialnie dla każdego $\\lambda$!). Wektory własne są określone z dokładnością do niezerowego skalara (w numeryce zwykle normujemy je do $\\|v\\|_2 = 1$). Gdy $\\lambda = 0$, mamy $Av = 0$ dla $v \\ne 0$, czyli $A$ jest osobliwa!"
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Jakie związki łączą wielomian charakterystyczny $p(\\lambda) = \\det(A - \\lambda I)$ macierzy $A_{n \\times n}$ z jej wartościami własnymi $\\lambda_1, \\dots, \\lambda_n$?",
    options: [
      { text: "Wielomian charakterystyczny ma stopień $n$, dając $n$ wartości własnych w $\\mathbb{C}$ (z krotnościami).", isCorrect: true },
      { text: "Suma wartości własnych to ślad $\\operatorname{tr}(A)$, a ich iloczyn to wyznacznik $\\det(A)$.", isCorrect: true },
      { text: "Dla macierzy trójkątnej i diagonalnej wartości własne stoją bezpośrednio na głównej przekątnej.", isCorrect: true },
      { text: "Dla dowolnej pełnej macierzy kwadratowej $A$ wszystkie jej wartości własne są zawsze dokładnie równe elementom stojącym na głównej przekątnej $a_{ii}$.", isCorrect: false },
      { text: "Suma wszystkich wartości własnych macierzy kwadratowej jest równa jej wyznacznikowi, a ich iloczyn równa się śladowi macierzy.", isCorrect: false }
    ],
    explanation: "Dla macierzy trójkątnej $\\det(A - \\lambda I) = \\prod (a_{ii} - \\lambda)$, więc wartości własne stoją wprost na przekątnej — to właśnie dlatego algorytm QR dąży do sprowadzenia macierzy do postaci trójkątnej (lub diagonalnej)! Dla ogólnej pełnej macierzy przekątna NIE jest zbiorem wartości własnych, ale jej suma (ślad) równa się sumie $\\lambda_i$."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Kiedy macierz kwadratowa $A_{n \\times n}$ jest diagonalizowalna (istnieje rozkład $A = V \\Lambda V^{-1}$)? Zaznacz prawdziwe stwierdzenia:",
    options: [
      { text: "Macierz $A_{n \\times n}$ jest diagonalizowalna dokładnie wtedy, gdy ma $n$ liniowo niezależnych wektorów własnych.", isCorrect: true },
      { text: "Każda rzeczywista macierz symetryczna jest diagonalizowalna macierzą ortogonalną ($A = Q\\Lambda Q^T$).", isCorrect: true },
      { text: "Każda macierz kwadratowa o niezerowym wyznaczniku ($\\det(A) \\ne 0$) jest automatycznie diagonalizowalna w bazie swoich wektorów własnych.", isCorrect: false },
      { text: "Jeżeli macierz ma wielokrotną wartość własną (jak macierz jednostkowa $I_n$), to nigdy nie może być diagonalizowalna.", isCorrect: false },
      { text: "Macierz $A_{n \\times n}$ o $n$ parami różnych wartościach własnych może nie posiadać $n$ liniowo niezależnych wektorów własnych.", isCorrect: false }
    ],
    explanation: "Kontrprzykład na pułapkę 4: $\\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$ ma $\\det = 1 \\ne 0$, lecz ma tylko 1 kierunek własny (niediagonalizowalna!). Z kolei macierz jednostkowa $I_n$ ma $n$-krotną wartość własną $1$, a mimo to jest trywialnie diagonalna (krotność geometryczna = algebraiczna)!"
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Z jakich kroków składa się pojedyncza iteracja podstawowej metody potęgowej dla macierzy $A$?",
    options: [
      { text: "Pomnożenie bieżącego wektora przez macierz: $w_k = A v_k$.", isCorrect: true },
      { text: "Normalizacja otrzymanego wektora do długości jednostkowej: $v_{k+1} = w_k / \\|w_k\\|$.", isCorrect: true },
      { text: "Oszacowanie bieżącej wartości własnej np. za pomocą ilorazu Rayleigha $\\lambda^{(k)} = \\frac{v_{k+1}^T A v_{k+1}}{v_{k+1}^T v_{k+1}}$ (lub ilorazu składowych).", isCorrect: true },
      { text: "Wyznaczenie w każdym kroku pełnego rozkładu QR macierzy $A$ oraz jej wyznacznika.", isCorrect: false },
      { text: "Odwrócenie macierzy $A$ w każdej iteracji w celu utrzymania normy wektora równej $1$.", isCorrect: false }
    ],
    explanation: "Prostota metody potęgowej jest jej największym atutem: w każdej iteracji wykonujemy tylko JEDNO mnożenie macierz-wektor $Av_k$ i normalizację wektora!"
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Jakie warunki zapewniają zbieżność podstawowej metody potęgowej do dominującej wartości własnej $\\lambda_1$ oraz od czego zależy liczba potrzebnych iteracji?",
    options: [
      { text: "Musi istnieć jedna ściśle dominująca co do modułu wartość własna: $|\\lambda_1| > |\\lambda_2| \\ge \\dots \\ge |\\lambda_n|$.", isCorrect: true },
      { text: "Wektor startowy $v_0$ musi mieć niezerową składową w kierunku dominującego wektora własnego $u_1$.", isCorrect: true },
      { text: "Błąd maleje liniowo jak $|\\lambda_2 / \\lambda_1|^k$ — im większa przerwa spektralna między $|\\lambda_1|$ a $|\\lambda_2|$, tym szybsza zbieżność.", isCorrect: true },
      { text: "Metoda potęgowa zbiega tym szybciej, im bliższy jedynki jest stosunek $|\\lambda_2 / \\lambda_1|$.", isCorrect: false },
      { text: "Metoda potęgowa zawsze zbiega do najmniejszej co do modułu wartości własnej $\\lambda_n$.", isCorrect: false }
    ],
    explanation: "Gdy $|\\lambda_2 / \\lambda_1| = 0.1$, w każdym kroku zyskujemy całą cyfrę dziesiętną (błyskawicznie!). Gdy $|\\lambda_2 / \\lambda_1| = 0.999$, potrzeba tysięcy iteracji! Podstawowa metoda potęgowa szuka NAJWIĘKSZEJ co do modułu $\\lambda_1$ (do najmniejszej służy odwrotna metoda potęgowa)."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Czym różni się odwrotna metoda potęgowa (z przesunięciem $q$ lub bez przesunięcia $q = 0$) od zwykłej metody potęgowej?",
    options: [
      { text: "Zamiast mnożyć przez $A$, w każdym kroku rozwiązujemy układ liniowy $(A - qI)y_{k+1} = x_k$ (bez jawnego wyznaczania macierzy odwrotnej) i normalizujemy $y_{k+1}$.", isCorrect: true },
      { text: "Dla $q = 0$ (gdy $A$ nieosobliwa) wyznacza wartość własną najmniejszą co do modułu (bo $1/\\lambda_n$ jest największą wartością własną $A^{-1}$).", isCorrect: true },
      { text: "Dla dowolnego $q$ wyznacza wartość własną najbliższą $q$, a szybkość zbieżności rośnie tym bardziej, im bliżej szukanej wartości własnej leży $q$.", isCorrect: true },
      { text: "Odwrotna metoda potęgowa jest zawsze szybsza od zwykłej metody potęgowej na pojedynczą iterację, bo nie wymaga rozwiązywania układu liniowego.", isCorrect: false },
      { text: "Dla stałego przesunięcia $q$ nie można użyć rozkładu LU przed pętlą, bo macierz $(A - qI)$ zmienia się w każdej iteracji.", isCorrect: false }
    ],
    explanation: "Dla stałego $q$ macierz $(A - qI)$ jest STAŁA — raz robimy rozkład LU ($O(n^3)$), a każda iteracja to tylko tanie podstawianie w przód i wstecz ($O(n^2)$). Pozwala to precyzyjnie „wycelować” w dowolną wartość własną w środku widma!"
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Jaką rolę pełni iloraz Rayleigha $R(x) = \\frac{x^T A x}{x^T x}$ w metodach wyznaczania wartości własnych?",
    options: [
      { text: "Jeśli $x$ jest dokładnym wektorem własnym macierzy $A$, to $R(x)$ zwraca dokładnie odpowiadającą mu wartość własną $\\lambda$.", isCorrect: true },
      { text: "Dla macierzy symetrycznej, jeśli przybliżenie wektora własnego ma błąd rzędu $\\delta$, to iloraz Rayleigha daje przybliżenie wartości własnej z błędem aż rzędu $\\delta^2$!", isCorrect: true },
      { text: "Użycie $q_k = R(x_k)$ jako zmiennego przesunięcia w odwrotnej metodzie potęgowej (iteracja ilorazu Rayleigha) daje zbieżność sześcienną dla macierzy symetrycznych.", isCorrect: true },
      { text: "Iloraz Rayleigha działa wyłącznie dla wektorów $x$, których wszystkie współrzędne są dodatnimi liczbami całkowitymi.", isCorrect: false },
      { text: "Dla macierzy symetrycznej wartość ilorazu Rayleigha może być dowolnie duża (większa od $\\lambda_{\\max}$), jeśli wydłużymy wektor $x$.", isCorrect: false }
    ],
    explanation: "Ponieważ $R(cx) = R(x)$, iloraz Rayleigha nie zależy od długości wektora $x$ i dla symetrycznej $A$ leży zawsze w $[\\lambda_{\\min}, \\lambda_{\\max}]$. Z powodu stacjonarności $R(x)$ w wektorach własnych symetrycznej $A$, błąd $\\delta$ w wektorze daje błąd zaledwie $O(\\delta^2)$ w wartości własnej!"
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Na czym polega podstawowy krok algorytmu QR ($A_0 = A$, dla $k = 0, 1, \\dots$: $A_k = Q_k R_k$, $A_{k+1} = R_k Q_k$) i do jakiej postaci zbiega ciąg $A_k$?",
    options: [
      { text: "Każda kolejna macierz $A_{k+1} = Q_k^T A_k Q_k$ jest podobna ortogonalnie do $A$ i zachowuje jej widmo.", isCorrect: true },
      { text: "Dla macierzy symetrycznej ciąg $A_k$ zbiega do postaci diagonalnej z wartościami własnymi na przekątnej.", isCorrect: true },
      { text: "Algorytm QR wyznacza zawsze wyłącznie jedną, największą co do modułu wartość własną macierzy $A$, podobnie jak zwykła metoda potęgowa.", isCorrect: false },
      { text: "Algorytm QR wymaga tylko jednego kroku $A_1 = R_0 Q_0$, by zdiagonalizować macierz.", isCorrect: false },
      { text: "Dla niesymetrycznej macierzy rzeczywistej z zespolonymi wartościami własnymi ciąg $A_k$ w arytmetyce rzeczywistej zbiega zawsze do macierzy czysto diagonalnej.", isCorrect: false }
    ],
    explanation: "Algorytm QR jest najważniejszym standardowym algorytmem wyznaczania CAŁEGO widma gęstej macierzy (używanym w LAPACK / `np.linalg.eig` / `eigh`!). Jest procesem iteracyjnym, w którym kolejne podobieństwa ortogonalne stopniowo zerują elementy pod przekątną."
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Jakie dwa kluczowe usprawnienia sprawiają, że współczesny praktyczny algorytm QR jest tak szybki (całkowity koszt $O(n^3)$ zamiast $O(n^4)$)?",
    options: [
      { text: "Wstępna redukcja do postaci Hessenberga (lub trójdiagonalnej), którą zachowuje krok QR.", isCorrect: true },
      { text: "Przesunięcia widma ($A_k - \\mu_k I = Q_k R_k$, $A_{k+1} = R_k Q_k + \\mu_k I$) oraz deflacja po wyzerowaniu podprzekątnej.", isCorrect: true },
      { text: "Zastąpienie rozkładu QR w każdej iteracji jawnym stosowaniem wzorów Cramera i rozwijaniem wyznacznika według pierwszego wiersza.", isCorrect: false },
      { text: "Dodawanie losowego szumu do macierzy $A_k$ w każdej iteracji w celu zniszczenia jej postaci trójdiagonalnej przed rozkładem QR.", isCorrect: false },
      { text: "Rezygnacja z podobieństwa ortogonalnego na rzecz mnożenia w każdej iteracji przez jawnie odwróconą macierz $A_k^{-1}$.", isCorrect: false }
    ],
    explanation: "Te dwa filary (redukcja Hessenberga/trójdiagonalna $\\implies$ tania iteracja $O(n^2)$/$O(n)$ + przesunięcia widma z deflacją $\\implies$ zaledwie ok. 2–3 iteracje na jedną wartość własną!) sprawiają, że wyznaczenie WSZYSTKICH wartości własnych kosztuje łącznie tylko $O(n^3)$!"
  },
  {
    category: "Pytania autorskie",
    source: "Wartości własne i algorytm QR",
    text: "Jak wyznacza się koła (dyski) Gerszgorina dla kwadratowej macierzy $A_{n \\times n}$ i do czego służy twierdzenie Gerszgorina?",
    options: [
      { text: "Środek $i$-tego koła wierszowego to $a_{ii}$, a promień to suma modułów poza przekątną: $R_i = \\sum_{j \\ne i} |a_{ij}|$.", isCorrect: true },
      { text: "Wszystkie wartości własne $A$ leżą w sumie jej kół Gerszgorina (i pozwalają szybko oszacować widmo w $O(n^2)$).", isCorrect: true },
      { text: "Promieniem $i$-tego koła Gerszgorina jest moduł elementu diagonalnego $|a_{ii}|$, a środkiem suma elementów pozaprzekątnych w wierszu.", isCorrect: false },
      { text: "Twierdzenie Gerszgorina wyznacza dokładne wartości własne dowolnej macierzy kwadratowej z precyzją maszynową bez żadnych iteracji.", isCorrect: false },
      { text: "Dla macierzy niesymetrycznej koła Gerszgorina dotyczą wyłącznie wierszy i nie można ich zbudować dla kolumn macierzy.", isCorrect: false }
    ],
    explanation: "Środek koła = element na przekątnej $a_{ii}$, promień = suma modułów poza przekątną w wierszu (lub kolumnie). Dla macierzy diagonalnej promienie wynoszą $0$, więc koła kurczą się do punktów $a_{ii}$ — dokładnych wartości własnych!"
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Przypomnij podstawowe reguły algebry macierzy (Sylabus Algebra 1). Zaznacz wszystkie zawsze prawdziwe równości (przy założeniu odpowiednich wymiarów i odwracalności):",
    options: [
      { text: "Transpozycja iloczynu odwraca kolejność czynników: $(AB)^T = B^T A^T$.", isCorrect: true },
      { text: "Odwrotność iloczynu dwóch nieosobliwych macierzy odwraca kolejność czynników: $(AB)^{-1} = B^{-1} A^{-1}$.", isCorrect: true },
      { text: "Mnożenie macierzy jest łączne ($(AB)C = A(BC)$), ale w ogólności nie jest przemienne ($AB \\ne BA$).", isCorrect: true },
      { text: "Dla dowolnych nieosobliwych macierzy $A$ i $B$ zachodzi zawsze $(A + B)^{-1} = A^{-1} + B^{-1}$.", isCorrect: false },
      { text: "Transpozycja iloczynu zachowuje kolejność czynników: $(AB)^T = A^T B^T$.", isCorrect: false }
    ],
    explanation: "Zasada „butów i skarpetek”: zarówno transpozycja $(AB)^T = B^T A^T$, jak i odwracanie $(AB)^{-1} = B^{-1} A^{-1}$ odwracają kolejność czynników! Natomiast $(A+B)^{-1}$ praktycznie nigdy nie równa się $A^{-1} + B^{-1}$."
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Jak operacje elementarne na wierszach (sprowadzanie do postaci schodkowej w eliminacji Gaussa) wpływają na wyznacznik, rząd oraz zbiór rozwiązań układu $Ax = b$ (Algebra 1)?",
    options: [
      { text: "Dodanie do jednego wiersza wielokrotności innego wiersza nie zmienia wyznacznika, rzędu ani zbioru rozwiązań układu.", isCorrect: true },
      { text: "Zamiana miejscami dwóch wierszy zmienia znak wyznacznika na przeciwny, lecz nie zmienia rzędu ani zbioru rozwiązań układu.", isCorrect: true },
      { text: "Rząd macierzy jest równy liczbie niezerowych wierszy (liczbie schodków / pivotów) w jej postaci schodkowej.", isCorrect: true },
      { text: "Pomnożenie jednego wiersza macierzy przez stałą $c \\ne 0$ nie zmienia wartości jej wyznacznika.", isCorrect: false },
      { text: "Zamiana miejscami dwóch wierszy macierzy $A$ (wraz z odpowiednimi elementami wektora $b$) zmienia rozwiązanie $x$ układu $Ax = b$.", isCorrect: false }
    ],
    explanation: "Wszystkie trzy operacje elementarne na wierszach (wraz z wektorem $b$) zachowują zbiór rozwiązań i rząd macierzy. Na wyznacznik wpływają jasno: dodanie wielokrotności wiersza $\\to$ bez zmian; zamiana dwóch wierszy $\\to$ zmiana znaku; pomnożenie wiersza przez $c$ $\\to$ pomnożenie wyznacznika przez $c$."
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Rozważmy standardowy iloczyn skalarny $x^T y = \\sum_{i=1}^n x_i y_i$ w przestrzeni $\\mathbb{R}^n$ (Algebra 1). Zaznacz wszystkie prawdziwe stwierdzenia:",
    options: [
      { text: "Nierówność Cauchy'ego-Schwarza: $|x^T y| \\le \\|x\\|_2 \\|y\\|_2$ (równość dla wektorów liniowo zależnych).", isCorrect: true },
      { text: "Wektory niezerowe są ortogonalne wtedy i tylko wtedy, gdy $x^T y = 0$.", isCorrect: true },
      { text: "Kosinus kąta między wektorami wynosi $\\cos\\theta = \\frac{x^T y}{\\|x\\|_2 \\|y\\|_2}$.", isCorrect: true },
      { text: "Dla ortogonalnych wektorów zachodzi twierdzenie Pitagorasa: $\\|x + y\\|_2^2 = \\|x\\|_2^2 + \\|y\\|_2^2$.", isCorrect: true },
      { text: "Iloczyn skalarny dwóch prostopadłych wektorów jednostkowych w przestrzeni $\\mathbb{R}^n$ wynosi zawsze dokładnie $1$, a wektorów równoległych $0$.", isCorrect: false }
    ],
    explanation: "Dla wektorów prostopadłych $\\cos 90^\\circ = 0$, więc $x^T y = 0$ (jedynkę daje iloczyn wektora jednostkowego z samym sobą!). Z $x^T y = 0$ natychmiast wynika twierdzenie Pitagorasa $\\|x+y\\|_2^2 = \\|x\\|_2^2 + 2x^T y + \\|y\\|_2^2 = \\|x\\|_2^2 + \\|y\\|_2^2$."
  },
  {
    category: "Pytania autorskie",
    source: "Algebra liniowa",
    text: "Jak klasyfikuje się rzeczywistą symetryczną macierz $A$ (i związaną z nią formę kwadratową $x^T A x$) na podstawie znaków jej wartości własnych $\\lambda_1, \\dots, \\lambda_n$ (Algebra 1)?",
    options: [
      { text: "Dodatnio określona: wszystkie $\\lambda_i > 0$; dodatnio półokreślona: wszystkie $\\lambda_i \\ge 0$.", isCorrect: true },
      { text: "Ujemnie określona: wszystkie $\\lambda_i < 0$; ujemnie półokreślona: wszystkie $\\lambda_i \\le 0$.", isCorrect: true },
      { text: "Nieokreślona: macierz ma co najmniej jedną wartość własną ściśle dodatnią i co najmniej jedną ściśle ujemną.", isCorrect: true },
      { text: "Macierz dodatnio półokreślona z jedną wartością własną $\\lambda = 0$ jest zawsze nieosobliwa i posiada rozkład Cholesky'ego z dodatnią przekątną.", isCorrect: false },
      { text: "Macierz symetryczna mająca wartości własne $\\{2, -3, 5\\}$ jest dodatnio określona, ponieważ większość jej wartości własnych jest dodatnia.", isCorrect: false }
    ],
    explanation: "Ta klasyfikacja łączy bezpośrednio Algebrę 1 z optymalizacją (klasyfikacja hesjanu: minimum / maksimum / punkt siodłowy!) oraz rozkładem Cholesky'ego (wymaga ścisłej dodatniej określoności, czyli wszystkich $\\lambda_i > 0$ — przy $\\lambda = 0$ macierz jest osobliwa!)."
  },

  // --- AB. Uzupełnienie detali z SVD Overview.pdf i IEEE754v.2.0.pdf (4 pytania) ---
  {
    category: "Pytania autorskie",
    source: "Wykład 6: SVD (Golub-Kahan)",
    text: "W materiałach `SVD Overview.pdf` wyjaśniono, jak biblioteki numeryczne (np. LAPACK / NumPy) faktycznie wyznaczają rozkład SVD macierzy $A$. Które stwierdzenia są prawdziwe?",
    options: [
      { text: "Komputer nie liczy SVD przez jawne utworzenie $A^T A$, bo podnosi to $\\kappa(A)$ do kwadratu i niszczy małe wartości szczególne.", isCorrect: true },
      { text: "Algorytm Goluba-Kahana sprowadza najpierw macierz odbiciami Householdera do postaci dwudiagonalnej, a potem stosuje wariant algorytmu QR.", isCorrect: true },
      { text: "Wszystkie kroki algorytmu Goluba-Kahana opierają się na przekształceniach ortogonalnych, dzięki czemu błędy zaokrągleń się nie wzmacniają.", isCorrect: true },
      { text: "Biblioteka NumPy liczy SVD zawsze poprzez wyznaczenie wielomianu charakterystycznego macierzy $A^T A$ i znalezienie jego pierwiastków metodą Newtona.", isCorrect: false },
      { text: "Sprowadzenie macierzy do postaci dwudiagonalnej wymaga odwrócenia macierzy $A$, więc działa wyłącznie dla macierzy kwadratowych nieosobliwych.", isCorrect: false }
    ],
    explanation: "Przepis przez wartości własne $A^T A$ jest świetny do ręcznego liczenia na kartce (np. dla $2\\times 2$), ale zły dla komputera: jeśli $\\kappa(A) = 10^8$, to $\\kappa(A^T A) = 10^{16}$ i małe $\\sigma_i$ giną w `double`! Dlatego LAPACK używa dwuetapowego algorytmu Goluba-Kahana: redukcja Householdera do postaci dwudiagonalnej + iteracje QR."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 6: SVD vs JPEG",
    text: "W materiałach `SVD Overview.pdf` porównano kompresję obrazów za pomocą SVD z formatem JPEG (dyskretna transformata kosinusowa DCT na kafelkach $8 \\times 8$). Dlaczego w praktyce JPEG kompresuje zdjęcia lepiej niż SVD?",
    options: [
      { text: "W kompresji SVD wektory bazowe $u_i$ i $v_i$ zależą od konkretnego zdjęcia, więc muszą zostać zapisane razem z obrazem, podczas gdy baza DCT w JPEG jest stała i znana z góry.", isCorrect: true },
      { text: "Mimo twierdzenia Eckarta-Younga (najlepsza macierz rzędu $k$) JPEG nie musi przechowywać macierzy bazy $U$ i $V^T$ w pliku, lecz jedynie skwantowane współczynniki.", isCorrect: true },
      { text: "JPEG kompresuje lepiej wyłącznie dlatego, że dla każdej macierzy daje mniejszy błąd rzędu $k$ w normie Frobeniusa niż rozkład SVD.", isCorrect: false },
      { text: "Rozkład SVD nie działa na obrazach w skali szarości ani na kanałach RGB, ponieważ wymaga macierzy kwadratowych o rozmiarze będącym potęgą dwójki.", isCorrect: false },
      { text: "Format JPEG oblicza pełny globalny rozkład SVD całego zdjęcia i zapisuje w pliku wszystkie kolumny macierzy $U$ oraz wiersze macierzy $V^T$.", isCorrect: false }
    ],
    explanation: "Twierdzenie Eckarta-Younga mówi, że $A_k$ z SVD jest optymalną macierzą rzędu $k$, ALE w SVD za każdy „klocek” płacimy zapisaniem $m + n + 1$ liczb (własne $u_i, v_i$ dla każdego zdjęcia!). W JPEG baza kosinusowa (DCT na blokach $8\\times 8$) jest z góry ustalona przez standard, więc dekoder już ją zna i nie trzeba jej przesyłać w pliku."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 6: Diagonalizacja a SVD",
    text: "Porównaj diagonalizację $A = P D P^{-1}$ z rozkładem SVD $A = U \\Sigma V^T$ (na podstawie `SVD Overview.pdf`, w tym przykładu macierzy $A = \\begin{bmatrix} 1 & 1000 \\\\ 0 & 1 \\end{bmatrix}$). Zaznacz prawdziwe zdania:",
    options: [
      { text: "Diagonalizacja używa jednej bazy $P$ (która bywa nieortogonalna lub nie istnieje), a SVD dwóch zawsze ortogonalnych baz ($V$ na wejściu, $U$ na wyjściu) i istnieje dla każdej macierzy.", isCorrect: true },
      { text: "Dla $A = \\begin{bmatrix} 1 & 1000 \\\\ 0 & 1 \\end{bmatrix}$ obie wartości własne wynoszą $1$, lecz wartości szczególne to ok. $1000$ i $0.001$ ($\\kappa_2 \\approx 10^6$) — o wzmacnianiu błędów mówią $\\sigma_i$, nie $\\lambda_i$.", isCorrect: true },
      { text: "Diagonalizacja odpowiada na pytanie o wielokrotne działanie $A^k$ (np. układy dynamiczne, PageRank), a SVD o jednorazowe wzmacnianie, kompresję i uwarunkowanie.", isCorrect: true },
      { text: "Skoro macierz $A = \\begin{bmatrix} 1 & 1000 \\\\ 0 & 1 \\end{bmatrix}$ ma obie wartości własne równe $1$, to jej wskaźnik uwarunkowania $\\kappa_2(A)$ wynosi dokładnie $1$.", isCorrect: false },
      { text: "Macierz obrotu o $90^\\circ$ ma zerowe wartości szczególne, ponieważ jej wartości własne $\\pm i$ nie są liczbami rzeczywistymi.", isCorrect: false }
    ],
    explanation: "Znakomite porównanie ze str. 6 `SVD Overview.pdf`: macierz $\\begin{bmatrix} 1 & 1000 \\\\ 0 & 1 \\end{bmatrix}$ wygląda niewinnie przez $\\lambda = 1, 1$, ale jest skrajnie źle uwarunkowana ($\\kappa_2 \\approx 10^6$)! Z kolei obrót o $90^\\circ$ ma zespolone wartości własne $\\pm i$, ale obie wartości szczególne równe $1$ (bo niczego nie rozciąga)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 1: IEEE 754 (detale)",
    text: "Jakie kompromisy projektowe i wartości specjalne opisano w materiałach `IEEE754v.2.0.pdf`?",
    options: [
      { text: "Przy ustalonej liczbie bitów (np. 64 bity) zachodzi kompromis między zakresem/skalą (bity cechy) a dokładnością względną (bity mantysy).", isCorrect: true },
      { text: "Pominięcie wiodącej jedynki w znormalizowanej mantysie $M \\in [1, 2)$ daje dodatkowy bit precyzji bez zwiększania rozmiaru liczby.", isCorrect: true },
      { text: "W ramach `NaN` standard wyróżnia m.in. `qNaN` (quiet NaN — pierwszy bit mantysy `1`) oraz `sNaN` (signaling NaN — pierwszy bit mantysy `0`, reszta niezerowa).", isCorrect: true },
      { text: "Przeznaczenie większej liczby bitów na cechę przy stałym rozmiarze słowa 64-bitowego zwiększa jednocześnie zakres liczb oraz liczbę cyfr znaczących mantysy.", isCorrect: false },
      { text: "W standardzie IEEE 754 liczba zero może być zapisana bezpośrednio przy użyciu znormalizowanej mantysy z przedziału $[1, 2)$ bez specjalnego kodu cechy.", isCorrect: false }
    ],
    explanation: "W formacie o stałej liczbie bitów (np. `float16` vs `bfloat16`, `float32`, `float64`) więcej bitów cechy = większy zakres kosztem mniejszej precyzji mantysy! Ponieważ $1.m \\cdot 2^c$ nigdy nie daje zera, zero (oraz liczby subnormal) wymaga specjalnego kodu cechy `000...0`."
  },

  // =========================================================================
  // CZĘŚĆ III: WYKŁAD 9 — WARTOŚCI I WEKTORY WŁASNE, ALGORYTM QR (40 pytań)
  // A. 20 prostszych pytań do nauki i zrozumienia teorii ze slajdów
  // =========================================================================
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Dla jakich macierzy definiuje się wartości i wektory własne, a dla jakich wyłącznie wartości i wektory szczególne (Wykład 9, slajd 4)?",
    options: [
      { text: "Wartości i wektory własne definiuje się wyłącznie dla macierzy kwadratowych $A_{n \\times n}$.", isCorrect: true },
      { text: "Macierze prostokątne ($n \\ne m$) mają wyłącznie wartości i wektory szczególne.", isCorrect: true },
      { text: "Każda macierz prostokątna $m \\times n$ posiada dokładnie $\\max(m, n)$ wartości własnych wyznaczanych z równania $\\det(A - \\lambda I) = 0$.", isCorrect: false },
      { text: "Dla macierzy kwadratowych nie można definiować wartości szczególnych — istnieją dla nich wyłącznie wartości własne.", isCorrect: false },
      { text: "Wartości własne definiuje się wyłącznie dla macierzy, których wszystkie elementy są dodatnimi liczbami całkowitymi.", isCorrect: false }
    ],
    explanation: "W równaniu $Av = \\lambda v$ wektor wejściowy $v$ i wyjściowy $Av$ muszą leżeć w tej samej przestrzeni (mieć ten sam wymiar $n$), więc $A$ MUSI być kwadratowa! Macierze prostokątne mają wyłącznie wartości i wektory szczególne (SVD), natomiast macierze kwadratowe mają zarówno własne, jak i szczególne."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Na Wykładzie 9 (slajdy 6–8) pokazano na płaszczyźnie 2D okrąg jednostkowy, jego obraz (elipsę), wektor $x$ oraz jego obraz $Ax$. Jak na takim rysunku od razu rozpoznać, że $x$ jest wektorem własnym macierzy $A$?",
    options: [
      { text: "Wektor $Ax$ leży na tej samej prostej co $x$ (z tym samym albo przeciwnym zwrotem).", isCorrect: true },
      { text: "Wektor $Ax$ jest prostopadły do wektora $x$ i tworzy z nim dokładnie kąt $90^\\circ$ na płaszczyźnie.", isCorrect: false },
      { text: "Wektor $Ax$ musi mieć zawsze dokładnie taką samą długość jak wektor jednostkowy $x$ (czyli kończyć się na okręgu).", isCorrect: false },
      { text: "Wektor $x$ musi leżeć dokładnie wzdłuż osi poziomej $OX$ albo pionowej $OY$ układu współrzędnych.", isCorrect: false },
      { text: "Obraz $Ax$ musi być wektorem zerowym, niezależnie od wartości własnej $\\lambda$ macierzy $A$.", isCorrect: false }
    ],
    explanation: "Definicja $Ax = \\lambda x$ oznacza geometrycznie, że $Ax$ jest wielokrotnością skalarną $x$, czyli leży dokładnie na tej samej prostej (nie ulega obrotowi!). Jego długość skaluje się o $|\\lambda|$ (może wyjść poza okrąg lub do środka okręgu), a przy $\\lambda < 0$ zmienia się tylko zwrot na przeciwny."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Co mówią podstawowe twierdzenia o liczbie wartości własnych macierzy kwadratowej $A_{n \\times n}$ (Wykład 9, slajd 9)?",
    options: [
      { text: "Licząc z krotnościami algebraicznymi, liczba wartości własnych jest równa stopniowi wielomianu charakterystycznego, czyli dokładnie $n$.", isCorrect: true },
      { text: "Liczba parami różnych wartości własnych macierzy $A_{n \\times n}$ wynosi co najwyżej $n$ (może być mniejsza, jeśli występują pierwiastki wielokrotne).", isCorrect: true },
      { text: "Wszystkie wartości własne rzeczywistej macierzy symetrycznej są liczbami rzeczywistymi.", isCorrect: true },
      { text: "Każda macierz rozmiaru $n \\times n$ musi mieć zawsze dokładnie $n$ parami różnych wartości własnych bez żadnych pierwiastków wielokrotnych.", isCorrect: false },
      { text: "Macierz symetryczna o rzeczywistych elementach może mieć pary sprzężonych zespolonych wartości własnych o niezerowej części urojonej.", isCorrect: false }
    ],
    explanation: "Wielomian charakterystyczny $\\det(A - \\lambda I) = 0$ ma stopień $n$, więc w $\\mathbb{C}$ ma zawsze $n$ pierwiastków licząc z krotnościami (i $\\le n$ różnych). Dla rzeczywistej macierzy symetrycznej wszystkie wartości własne są zawsze rzeczywiste!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Jak na Wykładzie 9 (slajd 11) zdefiniowano krotność algebraiczną $\\mu$ oraz krotność geometryczną $\\gamma$ wartości własnej $\\lambda$?",
    options: [
      { text: "Krotność algebraiczna $\\mu$ to krotność liczby $\\lambda$ jako pierwiastka wielomianu charakterystycznego $|A - \\lambda I| = 0$.", isCorrect: true },
      { text: "Krotność geometryczna $\\gamma$ to maksymalna liczba liniowo niezależnych wektorów własnych dla $\\lambda$ (wymiar przestrzeni rozwiązań $(A - \\lambda I)v = 0$).", isCorrect: true },
      { text: "Dla każdej wartości własnej zachodzi zawsze nierówność $1 \\le \\gamma \\le \\mu$.", isCorrect: true },
      { text: "Krotność geometryczna $\\gamma$ może być większa od krotności algebraicznej $\\mu$, jeżeli macierz ma dużą liczbę zer.", isCorrect: false },
      { text: "Dla każdej macierzy niesymetrycznej zachodzi zawsze $\\gamma = 0$, ponieważ brak jest rzeczywistych wektorów własnych.", isCorrect: false }
    ],
    explanation: "Każda wartość własna ma co najmniej jeden niezerowy wektor własny ($\\gamma \\ge 1$) i nigdy nie ma więcej liniowo niezależnych wektorów własnych niż jej krotność jako pierwiastka wielomianu charakterystycznego ($\\gamma \\le \\mu$). Stąd uniwersalna nierówność $1 \\le \\gamma \\le \\mu$."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Co wynika z twierdzenia Kiełbasińskiego (1.2.3) przywołanego na Wykładzie 9 (slajd 12) dla rzeczywistych macierzy symetrycznych?",
    options: [
      { text: "Dla rzeczywistej macierzy symetrycznej krotność geometryczna równa się algebraicznej ($\\gamma = \\mu$).", isCorrect: true },
      { text: "Dla $1 < \\gamma = \\mu$ każda niezerowa kombinacja liniowa krotnych wektorów własnych też jest wektorem własnym.", isCorrect: true },
      { text: "Przy krotnej wartości własnej baza ortonormalna wektorów własnych nie jest jednoznaczna.", isCorrect: true },
      { text: "Dla macierzy symetrycznej o wielokrotnej wartości własnej krotność geometryczna jest zawsze ściśle mniejsza niż algebraiczna ($\\gamma < \\mu$).", isCorrect: false },
      { text: "Dla każdej macierzy symetrycznej istnieje dokładnie jedna, w pełni jednoznaczna baza ortonormalna wektorów własnych (nawet dla macierzy jednostkowej $I$).", isCorrect: false }
    ],
    explanation: "Dla rzeczywistej macierzy symetrycznej zawsze $\\gamma = \\mu$, więc ZAWSZE istnieje pełna baza $n$ ortonormalnych wektorów własnych (stąd $A = U\\Lambda U^T$). Przy $\\mu > 1$ (np. dla $I_2$, gdzie $\\lambda=1$ ma $\\mu=\\gamma=2$) dowolny obrót w tej podprzestrzeni daje inną poprawną bazę ortonormalną!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Na Wykładzie 9 (slajd 13) zapisano rozkład spektralny symetrycznej macierzy $A \\in \\mathbb{S}^{n,n}$ jako $A = U \\Lambda U^T = \\sum_{i=1}^n u_i \\lambda_i u_i^T$. Co oznaczają poszczególne symbole w tym wzorze?",
    options: [
      { text: "$U \\in \\mathbb{R}^{n \\times n}$ to macierz ortogonalna, której kolumnami są ortonormalne wektory własne $u_i$ macierzy $A$.", isCorrect: true },
      { text: "$\\Lambda = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n)$ to macierz diagonalna zawierająca na przekątnej wartości własne macierzy $A$.", isCorrect: true },
      { text: "Wzór ten powstaje z zapisu macierzowego $AU = U\\Lambda$ po prawostronnym pomnożeniu przez $U^{-1} = U^T$.", isCorrect: true },
      { text: "Każdy składnik $u_i \\lambda_i u_i^T$ jest skalarem, a ich suma daje wyznacznik macierzy $A$.", isCorrect: false },
      { text: "Macierz $U$ w rozkładzie spektralnym jest zawsze macierzą trójkątną górną o zerach pod przekątną.", isCorrect: false }
    ],
    explanation: "Zauważ piękny związek z SVD (podkreślony na slajdzie 13!): w SVD mamy $A = U\\Sigma V^T = \\sum \\sigma_i u_i v_i^T$ (dwie różne macierze ortogonalne), a dla symetrycznej $A$ w rozkładzie spektralnym mamy jedną macierz ortogonalną $U$ po obu stronach: $A = U\\Lambda U^T = \\sum \\lambda_i u_i u_i^T$ (każdy składnik to macierz rzędu $1$!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Jakie cztery główne rodziny numerycznych algorytmów wyznaczania wartości własnych wymieniono w planie Wykładu 9 (slajd 14)?",
    options: [
      { text: "Metoda potęgowa (oraz jej rozszerzenie przez deflację).", isCorrect: true },
      { text: "Metody z przesunięciem widma oraz odwrotna metoda potęgowa.", isCorrect: true },
      { text: "Algorytm z rozkładem QR (algorytm QR).", isCorrect: true },
      { text: "Metoda wzorów Cramera z jawnym wyznaczaniem wielomianu charakterystycznego stopnia $n$.", isCorrect: false },
      { text: "Interpolacja wielomianowa Lagrange'a oraz kwadratury Gaussa-Legendre'a na węzłach równoodległych.", isCorrect: false }
    ],
    explanation: "Slajd 14 Wykładu 9 wymienia dokładnie cztery elementy: (1) Metoda potęgowa, (2) Metody z przesunięciem widma, (3) Odwrotna metoda potęgowa, (4) Algorytm z rozkładem QR."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "W wyprowadzeniu metody potęgowej (Wykład 9, slajdy 15–17) wektor początkowy zapisujemy jako $x_0 = \\sum_{j=1}^n \\alpha_j v_j$, a po $k$ mnożeniach otrzymujemy $x_k = A^k x_0 = \\sum_{j=1}^n \\alpha_j \\lambda_j^k v_j$. Co wynika z wyciągnięcia przed nawias $\\lambda_1^k$?",
    options: [
      { text: "Otrzymujemy $x_k = \\lambda_1^k (\\alpha_1 v_1 + \\sum_{j=2}^n \\alpha_j (\\lambda_j/\\lambda_1)^k v_j)$, gdzie ułamki dążą do $0$.", isCorrect: true },
      { text: "Dla dużych $k$ kierunek wektora $x_k$ zbiega do kierunku $v_1$ (gdy $\\alpha_1 \\ne 0$).", isCorrect: true },
      { text: "Normalizacja w każdym kroku chroni przed przepełnieniem lub niedomiarem czynnika $\\lambda_1^k$.", isCorrect: true },
      { text: "Po wyciągnięciu $\\lambda_1^k$ wszystkie wyrazy dla $j \\ge 2$ rosną szybciej niż wyraz pierwszy, więc wektor zbiega do $v_n$.", isCorrect: false },
      { text: "Wyprowadzenie to pokazuje, że kierunek $x_k$ zbiega do $v_1$ wyłącznie wtedy, gdy $|\\lambda_1| > 1$ — dla $|\\lambda_1| < 1$ metoda nie działa.", isCorrect: false }
    ],
    explanation: "Kluczem jest stosunek $|\\lambda_j / \\lambda_1| < 1$! Nawet gdy $|\\lambda_1| < 1$ (np. $\\lambda_1 = 0.5, \\lambda_2 = 0.1$), ułamek $(0.1/0.5)^k = (0.2)^k \\to 0$ — składnik przy $v_1$ po prostu NAJWOLNIEJ maleje, więc po normalizacji w każdej iteracji kierunek nadal zbiega do $v_1$!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Jak na Wykładzie 9 (slajdy 18–19) wyprowadzono wzór na przybliżenie wartości własnej $\\lambda_1$ z przybliżenia wektora własnego $x_{k+1}$ (iloraz Rayleigha)?",
    options: [
      { text: "Mnożąc $Av_1 = \\lambda_1 v_1$ lewostronnie przez $v_1^T$ i dzieląc przez $v_1^T v_1 = \\|v_1\\|_2^2 \\ne 0$, dostajemy $\\lambda_1 = \\frac{v_1^T A v_1}{v_1^T v_1}$.", isCorrect: true },
      { text: "Dla znormalizowanego wektora ($\\|x_{k+1}\\|_2 = 1$) mianownik wynosi $1$, więc wzór upraszcza się do $\\lambda_1 \\approx x_{k+1}^T A x_{k+1}$.", isCorrect: true },
      { text: "Skalowanie wektora $x_{k+1} \\to c x_{k+1}$ ($c \\ne 0$) zmienia wartość ilorazu $\\frac{x^T A x}{x^T x}$ proporcjonalnie do $c^2$.", isCorrect: false },
      { text: "Iloraz Rayleigha wymaga wcześniejszego wyznaczenia macierzy odwrotnej $A^{-1}$ w celu podzielenia przez $x^T x$.", isCorrect: false },
      { text: "We wzorze $\\lambda_1 \\approx x_{k+1}^T A x_{k+1}$ wektor $x_{k+1}$ nie musi być unormowany, bo mianownik $x^T x$ nigdy nie ma wpływu na wynik.", isCorrect: false }
    ],
    explanation: "W ilorazie $\\frac{(cx)^T A (cx)}{(cx)^T (cx)}$ czynnik $c^2$ skraca się całkowicie! Dopiero gdy specjalnie unormujemy wektor ($\\|x_{k+1}\\|_2 = 1$), mianownik staje się równy $1$ i możemy pisać krótko $\\lambda_1 \\approx x_{k+1}^T A x_{k+1}$."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "W jakiej kolejności wykonuje się kroki pętli w szkicu algorytmu metody potęgowej ze slajdu 20 Wykładu 9 (traktowanego jako metoda punktu stałego)?",
    options: [
      { text: "Start z unormowanego $x$, dalej $y := Ax$, $y_p := \\|y\\|$, normalizacja $x := y / y_p$ oraz warunek stopu.", isCorrect: true },
      { text: "Najpierw wyznacza się pełny rozkład QR macierzy $A$, następnie odwraca macierz $R$, a na końcu mnoży wektor $x$ przez $R^{-1}$.", isCorrect: false },
      { text: "Najpierw oblicza się normę $\\|x\\|$, potem dzieli całą macierz $A$ przez tę normę, a wektor $x$ pozostaje bez zmian w pętli.", isCorrect: false },
      { text: "W każdym kroku wyznacza się najpierw wyznacznik macierzy $A$, a następnie odejmuje go od wektora $x$ bez mnożenia $Ax$.", isCorrect: false },
      { text: "W każdej iteracji najpierw sumuje się wszystkie wiersze macierzy $A$, a potem szuka miejsc zerowych wielomianu metodą bisekcji.", isCorrect: false }
    ],
    explanation: "Szkic ze slajdu 20 jest prosty jak drut: (1) ustal unormowany $x$, (2) $y := Ax$, (3) $y_p := \\|y\\|$, (4) $x := y / y_p$, (5) warunek stopu (albo powrót do kroku 2). Na końcu $x$ przybliża wektor własny, a $y_p$ przybliża $|\\lambda_1|$ (znak sprawdzamy np. przez $x^T A x$)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Na czym polega deflacja Hotellinga dla macierzy symetrycznej (Wykład 9, slajd 22) po wyznaczeniu pierwszej pary $(\\lambda_1, v_1)$ z $\\|v_1\\|_2 = 1$?",
    options: [
      { text: "Tworzy się macierz $A_1 = A - \\lambda_1 v_1 v_1^T$, w której wartość dla $v_1$ zostaje wyzerowana.", isCorrect: true },
      { text: "Pozostałe pary $(\\lambda_j, v_j)$ ($j \\ge 2$) pozostają niezmienione, bo dla symetrycznej $A$ mamy $v_1^T v_j = 0$.", isCorrect: true },
      { text: "Kolejna metoda potęgowa na $A_1$ wyznacza następną dominującą parę $(\\lambda_2, v_2)$.", isCorrect: true },
      { text: "Główną zaletą wielokrotnej deflacji jest całkowite zerowanie błędów z poprzednich kroków, więc ostatnie wartości własne są najdokładniejsze.", isCorrect: false },
      { text: "W deflacji Hotellinga macierz $A_1$ powstaje przez odjęcie skalarnej wielokrotności macierzy jednostkowej $A - \\lambda_1 I$.", isCorrect: false }
    ],
    explanation: "Z symetrii $v_1^T v_j = 0$ dla $j \\ge 2$, więc $A_1 v_j = A v_j - \\lambda_1 v_1 (v_1^T v_j) = \\lambda_j v_j$, podczas gdy $A_1 v_1 = \\lambda_1 v_1 - \\lambda_1 v_1 (v_1^T v_1) = 0$. Wada: błąd przybliżenia $(\\lambda_1, v_1)$ przenosi się na $A_1$ i narasta w kolejnych krokach!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Jak zmienia się widmo (zbiór wartości własnych) oraz zbiór wektorów własnych nieosobliwej macierzy $A$ po przejściu do macierzy $A^{-1}$ oraz macierzy przesuniętej $A - qI$ (Wykład 9, slajd 29)?",
    options: [
      { text: "Widmo macierzy $A^{-1}$ składa się z odwrotności wartości własnych: $\\{1/\\lambda_1, \\dots, 1/\\lambda_n\\}$.", isCorrect: true },
      { text: "Widmo macierzy $A - qI$ jest przesunięte o $-q$: $\\{\\lambda_1 - q, \\dots, \\lambda_n - q\\}$.", isCorrect: true },
      { text: "Wszystkie trzy macierze $A$, $A^{-1}$ oraz $A - qI$ mają dokładnie te same wektory własne $v_i$.", isCorrect: true },
      { text: "Przejście od $A$ do $A - qI$ zmienia kierunki wszystkich wektorów własnych o kąt proporcjonalny do $q$.", isCorrect: false },
      { text: "Widmo macierzy $A^{-1}$ powstaje przez zmianę znaku wszystkich wartości własnych na $\\{-\\lambda_1, \\dots, -\\lambda_n\\}$.", isCorrect: false }
    ],
    explanation: "Slajd 29: z $Av_i = \\lambda_i v_i$ natychmiast mamy $(A - qI)v_i = (\\lambda_i - q)v_i$ oraz $A^{-1} v_i = \\frac{1}{\\lambda_i} v_i$ — wektory własne $v_i$ pozostają w 100% niezmienione!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Jak brzmi twierdzenie Gerszgorina o lokalizacji wartości własnych macierzy $A \\in \\mathbb{C}^{n \\times n}$ na płaszczyźnie zespolonej (Wykład 9, slajd 30)?",
    options: [
      { text: "Każda wartość własna leży w co najmniej jednym kole $|\\lambda - a_{ii}| \\le \\sum_{j \\ne i} |a_{ij}|$.", isCorrect: true },
      { text: "Środkiem $i$-tego koła jest $a_{ii}$, a promieniem suma modułów pozostałych elementów $i$-tego wiersza.", isCorrect: true },
      { text: "Pozwala szybko oszacować widmo (np. do wyboru $q$), zwłaszcza gdy koła są rozłączne.", isCorrect: true },
      { text: "Środkiem $i$-tego koła jest zawsze punkt $(0, 0)$ na płaszczyźnie zespolonej, a promieniem wartość bezwzględna $|a_{ii}|$.", isCorrect: false },
      { text: "Twierdzenie Gerszgorina stosuje się wyłącznie do macierzy rzeczywistych o samych dodatnich elementach poza przekątną.", isCorrect: false }
    ],
    explanation: "Twierdzenie Gerszgorina działa dla dowolnej macierzy zespolonej $A \\in \\mathbb{C}^{n,n}$: środki kół to elementy diagonalne $a_{ii}$, a promienie to sumy modułów pozaprzekątnych w wierszach (lub kolumnach). Uwaga: na slajdzie 30 jest drobna literówka w tekście „Promienie kolejnych kół to wartość na diagonali”, natomiast sam wzór $K_i = \\{|\\lambda - a_{ii}| \\le r_i\\}$ i slajd 31 pokazują jasno, że $a_{ii}$ to ŚRODKI kół, a $r_i$ to PROMIENIE!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Do czego służy odwrotna metoda potęgowa z przesunięciem $q$ i jaką macierz wykorzystuje (Wykład 9, slajdy 32–33)?",
    options: [
      { text: "Służy do znalezienia wartości własnej leżącej najbliżej zadanej liczby $q$ (oraz jej wektora własnego).", isCorrect: true },
      { text: "Opiera się na zastosowaniu idei metody potęgowej do macierzy $(A - qI)^{-1}$, której wartości własne to $\\frac{1}{\\lambda_i - q}$.", isCorrect: true },
      { text: "Dla $q = 0$ zbiega do najmniejszej co do modułu wartości własnej macierzy $A$.", isCorrect: true },
      { text: "Zamiast wyznaczać jawnie $(A - qI)^{-1}$, w każdej iteracji rozwiązuje się układ równań liniowych $(A - qI) x_{n+1} = x_n$.", isCorrect: true },
      { text: "Odwrotna metoda potęgowa wymaga najpierw wyznaczenia wszystkich pozostałych wartości własnych algorytmem QR.", isCorrect: false }
    ],
    explanation: "Wartości własne $(A - qI)^{-1}$ to $\\frac{1}{\\lambda_i - q}$ — największy moduł ma ta, dla której $|\\lambda_i - q|$ jest NAJMNIEJSZE! A zamiast kosztownego i niestabilnego odwracania $(A - qI)^{-1}$ w każdej iteracji rozwiązujemy układ $(A - qI)x_{n+1} = x_n$ (najlepiej z jednym wcześniejszym rozkładem LU)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Kiedy dwie macierze kwadratowe $A$ i $B$ nazywamy podobnymi ($A \\sim B$) i jak transformują się ich wektory własne (Wykład 9, slajd 34)?",
    options: [
      { text: "Gdy istnieje macierz nieosobliwa $P$ taka, że $B = P^{-1} A P$ — opisują one to samo przekształcenie liniowe w różnych bazach.", isCorrect: true },
      { text: "Macierze podobne mają identyczne wartości własne, ślad, wyznacznik oraz wielomian charakterystyczny.", isCorrect: true },
      { text: "Jeżeli $Av = \\lambda v$, to wektorem własnym macierzy podobnej $B = P^{-1}AP$ jest wektor $w = P^{-1} v$.", isCorrect: true },
      { text: "Jeżeli $Av = \\lambda v$, to ten sam wektor $v$ bez żadnej transformacji jest zawsze wektorem własnym macierzy $B = P^{-1}AP$.", isCorrect: false },
      { text: "Macierze $A$ i $B$ są podobne wtedy i tylko wtedy, gdy mają identyczną sumę wszystkich elementów w każdym wierszu.", isCorrect: false }
    ],
    explanation: "Sprawdzenie z definicji ze slajdu 34: $Bw = (P^{-1}AP)(P^{-1}v) = P^{-1}Av = P^{-1}(\\lambda v) = \\lambda(P^{-1}v) = \\lambda w$! Wartości własne są identyczne, a wektory własne przechodzą w $w = P^{-1}v$."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Czym jest podobieństwo ortogonalne $B = Q^T A Q$ i dlaczego stanowi fundament algorytmu QR (Wykład 9, slajd 35)?",
    options: [
      { text: "To przypadek szczególny podobieństwa $B = P^{-1} A P$, w którym macierz przejścia $P = Q$ jest ortogonalna ($Q^{-1} = Q^T$).", isCorrect: true },
      { text: "Geometrycznie zmiana bazy odbywa się wyłącznie przez obroty i odbicia, co czyni to przekształcenie numerycznie stabilnym.", isCorrect: true },
      { text: "W podobieństwie ortogonalnym trzeba rozwiązywać kosztowny układ liniowy, aby wyznaczyć macierz odwrotną $Q^{-1}$.", isCorrect: false },
      { text: "Podobieństwo ortogonalne zmienia wartości własne macierzy $A$, ale zachowuje wszystkie elementy spoza głównej przekątnej.", isCorrect: false },
      { text: "Podobieństwo ortogonalne zachowuje wyłącznie wyznacznik macierzy, natomiast zmienia jej ślad oraz wielomian charakterystyczny.", isCorrect: false }
    ],
    explanation: "Dla macierzy ortogonalnej $Q$ mamy $Q^{-1} = Q^T$ oraz $\\kappa_2(Q) = 1$ (same obroty i odbicia!), więc przekształcenie $Q^T A Q$ nie wzmacnia błędów zaokrągleń i zachowuje zarówno widmo, jak i symetrię macierzy!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Jak przebiega podstawowy algorytm QR wyznaczania wartości własnych (Wykład 9, slajd 37)?",
    options: [
      { text: "Startujemy od $A_0 = A$, a w każdym kroku $k$ wyznaczamy rozkład $A_k = Q_k R_k$ i budujemy $A_{k+1} = R_k Q_k$.", isCorrect: true },
      { text: "Ponieważ $R_k = Q_k^T A_k$, mamy $A_{k+1} = Q_k^T A_k Q_k$, czyli w każdym kroku wykonujemy podobieństwo ortogonalne.", isCorrect: true },
      { text: "Iteracje powtarza się aż do uzyskania (z zadaną tolerancją) macierzy trójkątnej górnej lub diagonalnej.", isCorrect: true },
      { text: "W każdym kroku $k$ mnoży się czynniki w oryginalnej kolejności $A_{k+1} = Q_k R_k$, co w jednej iteracji zeruje elementy pod przekątną.", isCorrect: false },
      { text: "W każdym kroku $k$ dodaje się do siebie czynniki $A_{k+1} = Q_k + R_k$ aż do wyzerowania wyznacznika.", isCorrect: false }
    ],
    explanation: "Sercem algorytmu QR jest „odwrócenie kolejności mnożenia”: rozkładamy $A_k = Q_k R_k$, a następnie mnożymy $A_{k+1} = R_k Q_k$ (co jest identyczne z $Q_k^T A_k Q_k$!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Do jakiej postaci zbiega ciąg macierzy $A_k$ w algorytmie QR i jak wyznacza się wektory własne (Wykład 9, slajd 38)?",
    options: [
      { text: "Ciąg $A_k$ zbiega (dla rzeczywistych $\\lambda_i$) do trójkątnej górnej postaci Schura $T$ z $\\lambda_i$ na przekątnej.", isCorrect: true },
      { text: "Dla symetrycznej $A$ macierz $T$ jest diagonalna ($\\Lambda$), a kolumny $Q = Q_0\\cdots Q_m$ są wektorami własnymi $A$.", isCorrect: true },
      { text: "Dla niesymetrycznej $A$ kolumny $Q$ to wektory Schura, a wektory własne $A$ daje wzór $v_i = Q y_i$.", isCorrect: true },
      { text: "Dla dowolnej macierzy niesymetrycznej kolumny $Q = Q_0 Q_1 \\cdots Q_m$ są zawsze bezpośrednio wektorami własnymi macierzy $A$ bez żadnych dodatkowych obliczeń.", isCorrect: false },
      { text: "Algorytm QR pozwala wyznaczyć wyłącznie wartości własne i z definicji nie daje żadnej informacji o wektorach własnych ani wektorach Schura.", isCorrect: false }
    ],
    explanation: "Slajd 38 Wykładu 9 — bardzo ważne rozróżnienie! Ponieważ $A Q = Q T$, dla symetrycznej $A$ mamy $T = \\Lambda$, więc $A Q = Q \\Lambda$ (kolumny $Q$ to wprost wektory własne!). Dla niesymetrycznej $A$ macierz $T$ jest tylko trójkątna górna (nie diagonalna), więc kolumny $Q$ to wektory Schura, a wektory własne $A$ dostajemy z $v_i = Q y_i$, gdzie $T y_i = \\lambda_i y_i$!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Jakie dwie praktyczne modyfikacje algorytmu QR wymieniono na Wykładzie 9 (slajd 39), aby obniżyć złożoność i przyspieszyć zbieżność?",
    options: [
      { text: "Wstępna redukcja macierzy $A$ do postaci Hessenberga (zmniejsza złożoność pojedynczego kroku QR).", isCorrect: true },
      { text: "Zastosowanie przesunięć Wilkinsona (przyspiesza zbieżność elementów podprzekątnych).", isCorrect: true },
      { text: "Zastąpienie rozkładu QR w każdej iteracji metodą eliminacji Gaussa bez pivotingu.", isCorrect: false },
      { text: "Pominięcie warunku ortogonalności macierzy $Q_k$ w celu przyspieszenia mnożenia $R_k Q_k$.", isCorrect: false },
      { text: "Sprowadzenie macierzy $A$ najpierw do macierzy Vandermonde'a o wysokim wskaźniku uwarunkowania.", isCorrect: false }
    ],
    explanation: "Slajd 39 wskazuje wprost dwa filary praktycznego algorytmu QR: redukcja do postaci Hessenberga (mniejsza złożoność) oraz przesunięcia Wilkinsona (znacznie szybsza zbieżność)!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (podstawy)",
    text: "Porównaj metodę potęgową z metodą (algorytmem) QR na podstawie tabeli podsumowującej z Wykładu 9 (slajd 40). Zaznacz wszystkie prawdziwe stwierdzenia:",
    options: [
      { text: "Metoda potęgowa szuka jednej dominującej wartości, ma niski koszt kroku i świetnie działa na macierzach rzadkich.", isCorrect: true },
      { text: "Metoda QR wyznacza wszystkie wartości naraz, jest stabilna i uniwersalna, lecz droższa w pojedynczej iteracji.", isCorrect: true },
      { text: "Metoda potęgowa zbiega słabo, gdy dwie największe co do modułu wartości są bliskie ($|\\lambda_1| \\approx |\\lambda_2|$).", isCorrect: true },
      { text: "Metoda potęgowa wyznacza zawsze wszystkie $n$ wartości własnych naraz, natomiast metoda QR potrafi znaleźć wyłącznie jedną dominującą wartość własną.", isCorrect: false },
      { text: "Metoda QR ma niższy koszt pojedynczej iteracji niż metoda potęgowa i najlepiej nadaje się do szukania jednej wartości własnej w ogromnej macierzy rzadkiej.", isCorrect: false }
    ],
    explanation: "Tabela ze slajdu 40 podsumowuje intuicję doboru algorytmu: 1 dominująca wartość w wielkiej rzadkiej macierzy $\\to$ metoda potęgowa; pełne widmo w mniejszej/gęstej macierzy $\\to$ algorytm QR!"
  },

  // =========================================================================
  // B. 20 trudniejszych pytań z Wykładu 9 w stylu prowadzącego (intuicja, łączenie faktów)
  // =========================================================================
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Na slajdzie 3 Wykładu 9 prowadzący porównał podejście do macierzy w rozkładzie QR dla układu $Ax = b$ z zagadnieniem własnym. Które różnice dobrze oddają to porównanie?",
    options: [
      { text: "W rozkładzie QR dla $Ax = b$ liczy się struktura (trójkątność, rzadkość), nieosobliwość i ortogonalność — bez wnikania w wartości elementów.", isCorrect: true },
      { text: "W zagadnieniu własnym traktujemy kwadratową $A$ jako operator $x \\to Ax$ i szukamy jego kierunków niezmienniczych.", isCorrect: true },
      { text: "Rozkład QR dla $Ax = b$ znajduje wszystkie wartości własne macierzy $A$ już na przekątnej czynnika $R$ w jednym przebiegu.", isCorrect: false },
      { text: "W zagadnieniu własnym wartości niezerowych elementów macierzy nie mają żadnego wpływu na wartości własne — liczy się wyłącznie to, czy macierz jest rzadka czy gęsta.", isCorrect: false },
      { text: "Zarówno w rozwiązywaniu $Ax = b$ przez QR, jak i w zagadnieniu własnym macierz $A$ może być dowolną macierzą prostokątną $m \\times n$ ($m \\ne n$).", isCorrect: false }
    ],
    explanation: "Świetne spostrzeżenie ze slajdu 3: w faktoryzacji dla $Ax=b$ ważna jest struktura i osobliwość/ortogonalność (i QR działa też dla prostokątnych macierzy!), podczas gdy w zagadnieniu własnym $A$ musi być kwadratowa i interesują nas jej wewnętrzne kierunki niezmiennicze ($Av = \\lambda v$)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Macierz symetryczna $A_{4 \\times 4}$ ma dwie wartości własne: $\\lambda_1 = 3$ o krotności algebraicznej $\\mu_1 = 1$ oraz $\\lambda_2 = -2$ o krotności algebraicznej $\\mu_2 = 3$. Co można z pewnością powiedzieć o jej wektorach własnych?",
    options: [
      { text: "Z symetrii dla $\\lambda_2 = -2$ mamy $\\gamma_2 = 3$ liniowo niezależne wektory własne (możliwe do wyboru ortonormalnie).", isCorrect: true },
      { text: "Wektor własny dla $\\lambda_1 = 3$ jest automatycznie prostopadły do całej podprzestrzeni własnej dla $\\lambda_2 = -2$.", isCorrect: true },
      { text: "Każda niezerowa kombinacja liniowa wektorów własnych dla $\\lambda_2 = -2$ jest też wektorem własnym dla $-2$.", isCorrect: true },
      { text: "Ponieważ $\\lambda_2 = -2$ jest wartością potrójną, macierz $A$ ma maksymalnie dwa liniowo niezależne wektory własne i nie da się jej zdiagonalizować.", isCorrect: false },
      { text: "Baza ortonormalna wektorów własnych macierzy $A$ jest wyznaczona całkowicie jednoznacznie (z dokładnością do znaków $\\pm 1$).", isCorrect: false }
    ],
    explanation: "Dla symetrycznej macierzy zawsze $\\gamma = \\mu$ (tutaj $\\gamma_2 = 3$), wektory dla różnych $\\lambda$ ($3$ i $-2$) są zawsze prostopadłe, a w 3-wymiarowej podprzestrzeni dla $\\lambda_2 = -2$ dowolna baza ortonormalna tej podprzestrzeni jest poprawna — więc baza wektorów własnych NIE jest jednoznaczna!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Rozważmy symetryczną macierz $A_{3 \\times 3}$ o wartościach własnych $\\lambda_1 = 10$, $\\lambda_2 = 8$, $\\lambda_3 = 1$. Po znalezieniu $\\lambda_1 = 10$ metodą potęgową uruchamiamy zwykłą metodę potęgową na macierzy przesuniętej $B = A - 10 I$ (zgodnie ze slajdem 21 Wykładu 9). Do której wartości własnej macierzy $A$ zbiegnie metoda?",
    options: [
      { text: "Do najmniejszej wartości $\\lambda_3 = 1$, bo w $B = A - 10I$ daje ona największy moduł $|1 - 10| = 9$.", isCorrect: true },
      { text: "Do drugiej największej wartości własnej $\\lambda_2 = 8$, ponieważ po wyzerowaniu $\\lambda_1 = 10$ zostaje ona kolejną największą wartością własną $A$.", isCorrect: false },
      { text: "Do wartości $\\lambda_1 = 10$, ponieważ przesunięcie $A - 10I$ nie zmienia wartości własnych macierzy $A$.", isCorrect: false },
      { text: "Metoda będzie rozbieżna, ponieważ wszystkie niezerowe wartości własne macierzy $B = A - 10I$ są ujemne ($-2$ oraz $-9$).", isCorrect: false },
      { text: "Zbiegnie do średniej arytmetycznej pozostałych wartości własnych, czyli do $\\frac{8 + 1}{2} = 4.5$.", isCorrect: false }
    ],
    explanation: "KLASYK ze slajdu 21 Wykładu 9! Widmo $B = A - 10I$ to $\\{0, -2, -9\\}$. Metoda potęgowa szuka wartości o NAJWIĘKSZYM MODULE, czyli $-9$ — co odpowiada najmniejszej wartości własnej $\\lambda_3 = 1$ macierzy $A$ (a NIE drugiej największej $\\lambda_2 = 8$)! Aby dostać kolejno $\\lambda_2 = 8$, stosuje się deflację Hotellinga $A - \\lambda_1 v_1 v_1^T$!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Rozważmy macierz $A_{3 \\times 3}$ o wartościach własnych $\\lambda_1 = 0.6$, $\\lambda_2 = 0.2$, $\\lambda_3 = 0.1$ (wszystkie mają moduł mniejszy od $1$). Jak zachowają się potęgi $A^k x_0$ bez normalizacji oraz z normalizacją w metodzie potęgowej?",
    options: [
      { text: "Bez normalizacji długość wektora $A^k x_0$ maleje wykładniczo do zera (ryzyko underflow), przy czym składowa wzdłuż $v_1$ maleje najwolniej.", isCorrect: true },
      { text: "Z normalizacją w każdym kroku metoda potęgowa zbiega normalnie do kierunku $v_1$ i wartości $\\lambda_1 = 0.6$ w tempie $(0.2/0.6)^k = (1/3)^k$.", isCorrect: true },
      { text: "Ponieważ $|\\lambda_1| < 1$, metoda potęgowa z normalizacją nie zbiega do $\\lambda_1 = 0.6$, lecz ucieka do najmniejszej wartości $\\lambda_3 = 0.1$.", isCorrect: false },
      { text: "Bez normalizacji długość wektora $A^k x_0$ rośnie wykładniczo do nieskończoności, prowadząc szybko do przepełnienia (`Inf`).", isCorrect: false },
      { text: "Dla macierzy o wszystkich $|\\lambda_i| < 1$ normalizacja w metodzie potęgowej jest zbędna, bo wektor $A^k x_0$ zachowuje stałą długość $1$.", isCorrect: false }
    ],
    explanation: "Slajd 16 pięknie zwraca na to uwagę: szukamy składnika, który „najszybciej wzrasta (ew. najwolniej maleje)”! Gdy $|\\lambda_1| < 1$, wszystkie składniki maleją, więc bez normalizacji nastąpi niedomiar (underflow do zera!), ale z normalizacją $(1/3)^k \\to 0$ i metoda bezbłędnie znajduje $v_1$ i $\\lambda_1 = 0.6$."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "W szkicu algorytmu metody potęgowej ze slajdu 20 Wykładu 9 jako przybliżenie wartości własnej podano normę $y_p = \\|Ax\\|$. Co się stanie, gdy dominująca wartość własna macierzy $A$ jest UJEMNA (np. $\\lambda_1 = -7$, $\\lambda_2 = 2$)?",
    options: [
      { text: "Sama norma $y_p = \\|Ax\\|$ daje moduł $7$ zamiast $-7$ — znak należy odczytać z ilorazu Rayleigha $x^T A x$.", isCorrect: true },
      { text: "Wektor $x_k$ po normalizacji przez $y_p > 0$ będzie zmieniał zwrot co krok ($+v_1, -v_1, \\dots$), choć kierunek zbiega.", isCorrect: true },
      { text: "Prosty warunek $\\|x_{k+1} - x_k\\| < \\varepsilon$ zawiedzie przy zmianie zwrotu — lepiej sprawdzać $x^T Ax$ lub kierunek.", isCorrect: true },
      { text: "Ujemna dominująca wartość własna $\\lambda_1 = -7$ sprawia, że iloraz Rayleigha $x^T A x$ zwraca zawsze wartość dodatnią $+7$.", isCorrect: false },
      { text: "Dla $\\lambda_1 = -7$ metoda potęgowa zbiega zamiast do $-7$ do dodatniej wartości $\\lambda_2 = 2$.", isCorrect: false }
    ],
    explanation: "Świetna pułapka implementacyjna prosto ze slajdu 20! Norma $y_p = \\|y\\|$ jest ZAWSZE $\\ge 0$, więc gubi znak minus i powoduje naprzemienne odwracanie zwrotu $x_k$ (przez co naiwny warunek stopu $\\|x_{k+1} - x_k\\| < \\varepsilon$ się nie zatrzyma!). Iloraz Rayleigha $x^T A x$ od razu zwraca dokładne $-7$ z poprawnym znakiem!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Dlaczego w deflacji Hotellinga $A_1 = A - \\lambda_1 v_1 v_1^T$ (slajd 22) kluczowe jest założenie, że macierz $A$ jest SYMETRYCZNA?",
    options: [
      { text: "Dla macierzy symetrycznej wektory własne dla różnych wartości własnych są ortogonalne ($v_1^T v_j = 0$), dzięki czemu składnik $-\\lambda_1 v_1 v_1^T$ nie narusza pozostałych par $(\\lambda_j, v_j)$.", isCorrect: true },
      { text: "Dla macierzy niesymetrycznej $v_1^T v_j$ bywa różne od zera, więc proste odjęcie $\\lambda_1 v_1 v_1^T$ potrafi zaburzyć pozostałe wektory własne macierzy.", isCorrect: true },
      { text: "Wektor $v_1$ we wzorze $A_1 = A - \\lambda_1 v_1 v_1^T$ musi być znormalizowany ($\\|v_1\\|_2 = 1$), inaczej $A_1 v_1$ nie wyzeruje się dokładnie.", isCorrect: true },
      { text: "Dla macierzy symetrycznej iloczyn $v_1 v_1^T$ jest równy macierzy jednostkowej $I$, co upraszcza odejmowanie.", isCorrect: false },
      { text: "Dla macierzy niesymetrycznej nie można pomnożyć wektora kolumnowego $v_1$ przez wierszowy $v_1^T$, bo wymiary się nie zgadzają.", isCorrect: false }
    ],
    explanation: "Sprawdź rachunek ze slajdu 22: $A_1 v_j = Av_j - \\lambda_1 v_1 (v_1^T v_j)$. Żeby ten drugi wyraz zniknął dla $j \\ge 2$, MUSI zachodzić $v_1^T v_j = 0$ (ortogonalność gwarantowana przez symetrię!). A żeby zniknęło $A_1 v_1$, musi zachodzić $v_1^T v_1 = 1$ (normalizacja!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Rozważmy przykład z twierdzenia Gerszgorina ze slajdu 31 Wykładu 9: $A = \\begin{pmatrix} 2.5 & -1 & 0.5 \\\\ 1 & -1 + 1.5i & 1 \\\\ 0 & i & -2 - i \\end{pmatrix}$. Które wnioski o jej kołach Gerszgorina są poprawne?",
    options: [
      { text: "Koło $D_1$ ma środek w $2.5$ i promień $R_1 = |-1| + |0.5| = 1.5$, więc leży w przedziale $[1, 4]$ na osi rzeczywistej (nie zawiera zera).", isCorrect: true },
      { text: "Koło $D_2$ ma środek w $-1 + 1.5i$ i promień $R_2 = |1| + |1| = 2$, a koło $D_3$ środek w $-2 - i$ i promień $R_3 = |0| + |i| = 1$.", isCorrect: true },
      { text: "Ponieważ $D_1$ jest rozłączne z $D_2 \\cup D_3$, koło $D_1$ zawiera dokładnie jedną wartość własną, a nachodząca na siebie suma $D_2 \\cup D_3$ dokładnie dwie wartości własne.", isCorrect: true },
      { text: "Ponieważ w trzecim wierszu stoi liczba urojona $i$, promień koła $D_3$ wynosi $R_3 = i$ (jest liczbą urojoną).", isCorrect: false },
      { text: "Koło $D_1$ ma promień $R_1 = 2.5$ i środek w punkcie $-1 + 0.5 = -0.5$.", isCorrect: false }
    ],
    explanation: "Pamiętaj o MODULE liczby zespolonej w promieniu: $|i| = 1$ (promień jest ZAWSZE nieujemną liczbą rzeczywistą!). W pierwszym wierszu środek to $2.5$, promień $|-1|+|0.5|=1.5$; w drugim środek $-1+1.5i$, promień $2$; w trzecim środek $-2-i$, promień $|i|=1$. $D_1$ jest odseparowane, więc zawiera dokładnie $1$ wartość własną!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Jak na Wykładzie 9 (slajd 32) powiązano twierdzenie Gerszgorina z odwrotną metodą potęgową?",
    options: [
      { text: "Koła Gerszgorina tanio szacują położenie widma, pomagając dobrać przesunięcia $q$ dla odwrotnej metody potęgowej.", isCorrect: true },
      { text: "Wybór $q$ blisko środka rozłącznego koła pozwala szybko wyizolować konkretną wartość własną z tego koła.", isCorrect: true },
      { text: "Twierdzenie Gerszgorina służy wyłącznie do wyznaczania macierzy odwrotnej $(A - qI)^{-1}$ bez użycia rozkładu LU.", isCorrect: false },
      { text: "Odwrotna metoda potęgowa działa wyłącznie wtedy, gdy przesunięcie $q$ leży ściśle POZA wszystkimi kołami Gerszgorina macierzy $A$.", isCorrect: false },
      { text: "Jeżeli wszystkie koła Gerszgorina nachodzą na siebie, to odwrotna metoda potęgowa nie może zbiegać dla żadnego wyboru przesunięcia $q$.", isCorrect: false }
    ],
    explanation: "Piękne łączenie narzędzi ze slajdu 32! Odwrotna metoda potęgowa potrzebuje dobrego „strzału” $q$ blisko szukanej wartości własnej — a twierdzenie Gerszgorina dostarcza taniego przybliżenia obszarów, w których siedzą wartości własne!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Rozważmy dwie macierze podobne $B = P^{-1} A P$ (slajd 34). Załóżmy, że rozwiązaliśmy zagadnienie własne dla prostszej macierzy $B$ i znaleźliśmy jej wartość własną $\\lambda = 5$ oraz wektor własny $w$. Jak wyznaczyć odpowiadający wektor własny $v$ oryginalnej macierzy $A$?",
    options: [
      { text: "Wektorem własnym macierzy $A$ dla tej samej wartości własnej $\\lambda = 5$ jest $v = P w$.", isCorrect: true },
      { text: "Wektorem własnym macierzy $A$ dla $\\lambda = 5$ jest $v = P^{-1} w$.", isCorrect: false },
      { text: "Wartość własna macierzy $A$ zmienia się z $5$ na $5 \\cdot \\det(P)$, a wektor $w$ pozostaje taki sam.", isCorrect: false },
      { text: "Dla dowolnej nieosobliwej macierzy $P$ wektor $v = w$ jest od razu wektorem własnym macierzy $A$ bez mnożenia przez $P$.", isCorrect: false },
      { text: "Wektor $v$ można odzyskać wyłącznie wtedy, gdy macierz $P$ jest macierzą diagonalną.", isCorrect: false }
    ],
    explanation: "Uwaga na kierunek transformacji! Skoro $B = P^{-1} A P$ i $w = P^{-1} v$, to mnożąc lewostronnie przez $P$ dostajemy $v = P w$! Łatwo sprawdzić: $A(Pw) = P(P^{-1}AP)w = PBw = P(\\lambda w) = \\lambda(Pw)$. W algorytmie QR mamy $T = Q^T A Q$, więc wektor własny $y$ macierzy $T$ zamienia się na wektor własny $A$ przez $v = Q y$ (dokładnie slajd 38!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "W algorytmie QR dla niesymetrycznej macierzy $A$ (o rzeczywistych wartościach własnych) otrzymaliśmy po zbieżności trójkątną górną macierz Schura $T = Q^T A Q$ (gdzie $Q = Q_0 Q_1 \\cdots Q_m$). Jakie stwierdzenia są prawdziwe (slajd 38)?",
    options: [
      { text: "Wartości własne $A$ stoją wprost na głównej przekątnej trójkątnej macierzy $T$.", isCorrect: true },
      { text: "Kolumny $Q$ to wektory Schura — w ogólnym przypadku nie są one jeszcze wektorami własnymi $A$.", isCorrect: true },
      { text: "Wektory własne $A$ dostajemy z $v_i = Q y_i$, gdzie $y_i$ to wektory własne trójkątnej $T$ (podstawianie wstecz).", isCorrect: true },
      { text: "Ponieważ $T$ jest trójkątna górna, nie można z jej przekątnej odczytać wartości własnych — trzeba jeszcze zdiagonalizować $T$ metodą potęgową.", isCorrect: false },
      { text: "Wyznaczenie wektorów własnych $y_i$ macierzy trójkątnej górnej $T$ wymaga pełnej eliminacji Gaussa o koszcie $O(n^3)$ dla każdego wektora.", isCorrect: false }
    ],
    explanation: "Dla macierzy trójkątnej górnej $T$ wartości własne stoją wprost na przekątnej, a układ $(T - \\lambda_i I) y_i = 0$ jest już trójkątny — rozwiązuje się błyskawicznie podstawianiem wstecz w czasie $O(n^2)$! Następnie $v_i = Q y_i$ przenosi wektor własny z bazy Schura z powrotem do oryginalnej bazy $A$!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Co się stanie w algorytmie QR, jeżeli jako macierz startową $A_0$ podamy macierz, która jest już macierzą diagonalną (np. $A_0 = \\operatorname{diag}(5, 2, -1)$)?",
    options: [
      { text: "Rozkład QR daje $Q_0 = I$ (ew. ze znakami $\\pm 1$) oraz $R_0 = A_0$ (ew. ze znakami $\\pm 1$), więc $A_1 = R_0 Q_0 = A_0$ — algorytm stoi już w punkcie stałym.", isCorrect: true },
      { text: "Kryterium stopu (zerowe elementy pod przekątną) jest spełnione natychmiast, a przekątna zawiera dokładne wartości własne.", isCorrect: true },
      { text: "Algorytm QR rozbiegnie się z powodu obecności ujemnej wartości własnej $-1$ na przekątnej.", isCorrect: false },
      { text: "Po pierwszym kroku $A_1 = R_0 Q_0$ zera spoza przekątnej zamienią się na niezerowe elementy, niszcząc postać diagonalną.", isCorrect: false },
      { text: "Algorytm QR nie potrafi wykonać rozkładu $A_0 = Q_0 R_0$, jeśli macierz ma zera poza główną przekątną.", isCorrect: false }
    ],
    explanation: "Dla macierzy diagonalnej $D$: $Q = \\operatorname{diag}(\\operatorname{sgn}(d_{ii}))$, $R = \\operatorname{diag}(|d_{ii}|)$, więc $RQ = \\operatorname{diag}(|d_{ii}| \\cdot \\operatorname{sgn}(d_{ii})) = D$! Znak ujemny wraca na swoje miejsce i macierz diagonalna jest punktem stałym algorytmu QR."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Macierz $A$ ma wartości własne $\\{10, 9.99, 1, 0.5\\}$. Które stwierdzenia trafnie opisują zachowanie metody potęgowej oraz odwrotnej metody potęgowej na tej macierzy?",
    options: [
      { text: "Podstawowa metoda potęgowa będzie zbiegać bardzo wolno, bo stosunek $|\\lambda_2 / \\lambda_1| = 9.99 / 10 = 0.999$ jest bardzo bliski $1$.", isCorrect: true },
      { text: "Odwrotna metoda potęgowa bez przesunięcia ($q = 0$) zbiegnie szybko do $\\lambda_4 = 0.5$, bo $|0.5 / 1| = 0.5$ daje dobrą separację najmniejszej wartości własnej.", isCorrect: true },
      { text: "Odwrotna metoda potęgowa z przesunięciem $q = 10.001$ drastycznie przyspieszy wyznaczenie $\\lambda_1 = 10$, bo $|10 - 10.001| / |9.99 - 10.001| \\approx 0.09$.", isCorrect: true },
      { text: "Podstawowa metoda potęgowa zbiegnie w maksymalnie 3 iteracjach, ponieważ największa wartość własna $10$ jest dużo większa od $0.5$.", isCorrect: false },
      { text: "Przesunięcie $q = 9.995$ sprawi, że odwrotna metoda potęgowa zbiegnie błyskawicznie do $\\lambda_1 = 10$, ponieważ leży dokładnie w połowie między $9.99$ a $10$.", isCorrect: false }
    ],
    explanation: "Świetny test intuicji! W zwykłej metodzie potęgowej decyduje $|\\lambda_2/\\lambda_1| = 0.999$ (bardzo wolno!). Przy $q = 9.995$ odległości do $10$ i $9.99$ są IDENTYCZNE ($0.005$ — remis modułów, brak zbieżności!). Natomiast $q = 10.001$ rozbija remis ($0.001$ vs $0.011$) i przyspiesza zbieżność ponad $100$-krotnie!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Porównaj rozkład spektralny macierzy symetrycznej $A = U \\Lambda U^T = \\sum_{i=1}^n \\lambda_i u_i u_i^T$ (Wykład 9, slajd 13) z rozkładem SVD $A = U \\Sigma V^T = \\sum_{i=1}^r \\sigma_i u_i v_i^T$ (Wykład 6). Kiedy oba rozkłady są DOKŁADNIE identyczne ($U = V$ oraz $\\Lambda = \\Sigma$)?",
    options: [
      { text: "Gdy $A$ jest rzeczywistą macierzą symetryczną i co najmniej półdodatnio określoną (wszystkie $\\lambda_i \\ge 0$, uporządkowane nierosnąco).", isCorrect: true },
      { text: "Dla dowolnej macierzy symetrycznej, nawet jeśli wszystkie jej wartości własne są ujemne (np. $A = -I$).", isCorrect: false },
      { text: "Dla dowolnej macierzy kwadratowej nieosobliwej, w tym macierzy niesymetrycznych o zespolonych wartościach własnych.", isCorrect: false },
      { text: "Dla każdej macierzy prostokątnej o pełnym rzędzie kolumnowym ($m > n$).", isCorrect: false },
      { text: "Nigdy — rozkład spektralny i rozkład SVD dają zawsze różne wartości na przekątnej nawet dla macierzy jednostkowej $I$.", isCorrect: false }
    ],
    explanation: "Dla macierzy symetrycznej z ujemną wartością własną (np. $A = -I$) w rozkładzie spektralnym mamy $\\lambda = -1$ i $U = I$, natomiast w SVD wartości szczególne MUSZĄ być nieujemne ($\\sigma = +1$), więc znak minus wchodzi do jednej z macierzy ortogonalnych ($U = I, V = -I$, czyli $U \\ne V$!). Pełna identyczność zachodzi dla macierzy symetrycznych półdodatnio określonych!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Rozważmy symetryczną macierz $A$ o widmie $\\{6, 3, -5\\}$. Jeżeli w arytmetyce zmiennoprzecinkowej (`double`) wystartujemy metodę potęgową od wektora $x_0$ dokładnie prostopadłego do dominującego wektora własnego $v_1$ (czyli $\\alpha_1 = 0$), co najczęściej wydarzy się w praktyce na komputerze po wielu iteracjach?",
    options: [
      { text: "W arytmetyce dokładnej metoda zbiegłaby do kolejnej dominującej co do modułu wartości własnej $\\lambda_2 = -5$.", isCorrect: true },
      { text: "W `double` zaokrąglenia zwykle wzbudzą małą składową $v_1$, która urośnie i ostatecznie przejmie zbieżność do $6$.", isCorrect: true },
      { text: "Metoda potęgowa zawsze wykryje w pierwszej iteracji, że $\\alpha_1 = 0$, i rzuci wyjątek dzielenia przez zero.", isCorrect: false },
      { text: "W arytmetyce dokładnej dla $\\alpha_1 = 0$ metoda zbiegnie do $\\lambda = 3$, ponieważ $3 > -5$ w sensie algebraicznym.", isCorrect: false },
      { text: "W arytmetyce `double` błędy zaokrągleń nigdy nie mogą wzbudzić składowej wzdłuż $v_1$, więc wynik na komputerze jest identyczny jak w arytmetyce dokładnej.", isCorrect: false }
    ],
    explanation: "Klasyczne zjawisko numeryczne: w arytmetyce dokładnej $x_0 \\perp v_1$ powoduje zbieżność do kolejnej największej CO DO MODUŁU wartości własnej ($|-5| > |3|$!). Ale na komputerze zaokrąglenia rzędu $10^{-16}$ wprowadzają mikroskopijną domieszkę $v_1$, która co krok rośnie jak $(6/5)^k$ i po ~200 krokach całkowicie przejmuje wynik!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Chcemy wyznaczyć wszystkie wartości własne macierzy $A_{1000 \\times 1000}$ oraz wyłącznie dominującą wartość własną rzadkiej macierzy $B_{500\\,000 \\times 500\\,000}$ (np. grafu stron WWW). Który dobór metod jest najbardziej uzasadniony?",
    options: [
      { text: "Dla gęstej macierzy $A_{1000 \\times 1000}$ (pełne widmo): algorytm QR (poprzedzony redukcją do postaci Hessenberga / trójdiagonalnej i z przesunięciami).", isCorrect: true },
      { text: "Dla ogromnej rzadkiej macierzy $B_{500\\,000 \\times 500\\,000}$ (jedna dominująca wartość): metoda potęgowa, bo wymaga tylko mnożeń rzadka macierz × wektor.", isCorrect: true },
      { text: "Dla obu macierzy najlepiej zbudować wielomian charakterystyczny i znaleźć jego pierwiastki metodą bisekcji.", isCorrect: false },
      { text: "Dla gęstej $A_{1000 \\times 1000}$ lepiej wykonać 1000 razy deflację Hotellinga niż algorytm QR, bo deflacja nie kumuluje błędów zaokrągleń.", isCorrect: false },
      { text: "Dla rzadkiej $B_{500\\,000 \\times 500\\,000}$ najlepiej użyć pełnego gęstego algorytmu QR, ponieważ zachowuje on pamięć $O(n)$.", isCorrect: false }
    ],
    explanation: "Zastosowanie tabeli ze slajdu 40 w praktyce: $1000 \\times 1000$ z pełnym widmem to idealne pole dla algorytmu QR (Hessenberg + przesunięcia); $500\\,000 \\times 500\\,000$ rzadka z jedną dominującą wartością to klasyczne zastosowanie metody potęgowej (jak PageRank!)."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Na Wykładzie 9 (slajd 33) w odwrotnej metodzie potęgowej zamiast mnożyć przez $(A - qI)^{-1}$ rozwiązujemy w każdym kroku układ $(A - qI) x_{k+1} = x_k$. Dlaczego to podejście jest lepsze i jak je zoptymalizować dla stałego $q$?",
    options: [
      { text: "Unika jawnego wyznaczania $A^{-1}$ (mniejszy koszt i lepsza stabilność numeryczna, podobnie jak w rozwiązywaniu zwykłych układów $Ax = b$).", isCorrect: true },
      { text: "Ponieważ macierz $(A - qI)$ jest stała we wszystkich iteracjach, wystarczy raz wyznaczyć jej rozkład $PA = LU$ ($O(n^3)$), a każdą iterację wykonać w czasie $O(n^2)$.", isCorrect: true },
      { text: "Gdy $q$ leży bardzo blisko szukanej wartości własnej, macierz $(A - qI)$ jest bliska osobliwej, ale błąd wzmocnienia idzie w kierunku szukanego wektora własnego i znika po normalizacji.", isCorrect: true },
      { text: "Rozwiązanie układu $(A - qI)x_{k+1} = x_k$ ma w każdej iteracji dokładnie taki sam koszt $O(n^3)$ nawet po wcześniejszym zapisaniu rozkładu LU.", isCorrect: false },
      { text: "Aby uniknąć błędu przy $q$ bliskim $\\lambda_i$, należy w każdej iteracji dodać do macierzy $(A - qI)$ czynnik $1000 I$.", isCorrect: false }
    ],
    explanation: "Łączymy Wykład 4 (LU dla wielu prawych stron!) z Wykładem 9 (odwrotna metoda potęgowa!): rozkład $LU$ macierzy $(A - qI)$ robimy RAZ przed pętlą ($O(n^3)$), a każda iteracja to tylko dwa tanie podstawiania ($O(n^2)$) + normalizacja!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Dana jest rzeczywista macierz symetryczna $A = \\begin{bmatrix} 4 & 1 & 0 \\\\ 1 & 4 & 1 \\\\ 0 & 1 & 4 \\end{bmatrix}$. Co można o niej natychmiast wywnioskować BEZ obliczania jej wartości własnych (tylko z twierdzenia Gerszgorina i własności macierzy symetrycznych)?",
    options: [
      { text: "Wszystkie jej wartości własne są rzeczywiste i leżą w przedziale $[2, 6]$ (środki $4$, maks. promień $2$).", isCorrect: true },
      { text: "Skoro wszystkie $\\lambda_i \\ge 2 > 0$, to macierz $A$ jest dodatnio określona, nieosobliwa i ma rozkład Cholesky'ego.", isCorrect: true },
      { text: "Jej wskaźnik uwarunkowania w normie spektralnej spełnia $\\kappa_2(A) \\le 6 / 2 = 3$.", isCorrect: true },
      { text: "Macierz $A$ ma co najmniej jedną ujemną wartość własną, ponieważ jej promień Gerszgorina w drugim wierszu wynosi $2$.", isCorrect: false },
      { text: "Macierz $A$ musi być osobliwa, ponieważ ma dwa zera w narożnikach poza przekątną.", isCorrect: false }
    ],
    explanation: "To jest KWINTESENCJA „łączenia faktów” w stylu prowadzącego! Z samej symetrii wiemy $\\lambda_i \\in \\mathbb{R}$; z Gerszgorina $|\\lambda - 4| \\le 2 \\implies \\lambda_i \\in [2, 6]$! Z tego od razu bez liczenia ani jednego pierwiastka wiemy: $\\lambda_i > 0$ (dodatnio określona $\\implies$ ma Cholesky'ego i $\\det \\ne 0$!) oraz $\\kappa_2(A) = \\lambda_{\\max}/\\lambda_{\\min} \\le 6/2 = 3$!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Jak zachowują się wartości własne, ślad oraz wyznacznik kolejnych macierzy $A_0, A_1, A_2, \\dots$ generowanych przez algorytm QR ($A_k = Q_k R_k$, $A_{k+1} = R_k Q_k$)?",
    options: [
      { text: "Wszystkie $A_k$ są ortogonalnie podobne, więc zachowują wartości własne, ślad, wyznacznik i normę Frobeniusa.", isCorrect: true },
      { text: "Elementy pod przekątną maleją do zera, a dla macierzy symetrycznej cała masa skupia się na przekątnej.", isCorrect: true },
      { text: "Norma Frobeniusa $\\|A_k\\|_F$ rośnie wykładniczo wraz z każdą iteracją algorytmu QR, dlatego wymaga ręcznej normalizacji co krok.", isCorrect: false },
      { text: "Ślad macierzy $\\operatorname{tr}(A_k)$ zmienia się co iterację aż do osiągnięcia wartości równej $\\lambda_1$.", isCorrect: false },
      { text: "Wyznacznik $\\det(A_k)$ dąży do zera, gdy elementy pod przekątną zbliżają się do zera.", isCorrect: false }
    ],
    explanation: "Podobieństwo ortogonalne $A_{k+1} = Q_k^T A_k Q_k$ zachowuje nie tylko wartości własne, ślad i wyznacznik, ale też normę Frobeniusa ($\\|Q^T A Q\\|_F = \\|A\\|_F$) i normę spektralną! Dzięki temu algorytm QR nie wymaga żadnej normalizacji macierzy i jest znakomicie stabilny."
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Na Wykładzie 9 (slajd 24–28) pokazano kolejne iteracje metody potęgowej dla niesymetrycznej macierzy 2D: wektor startowy $x_0 = [1, 0]^T$ obraca się z iteracji na iterację w stronę wektora własnego $v_1$. Co się stanie, jeśli wystartujemy od przeciwnego wektora $-x_0 = [-1, 0]^T$?",
    options: [
      { text: "Ciąg zbiegnie dokładnie do tej samej prostej własnej (tylko ze zwrotem $-v_1$) i da dokładnie tę samą wartość własną $\\lambda_1$.", isCorrect: true },
      { text: "Metoda potęgowa przestanie zbiegać i zacznie oscylować wokół środka elipsy.", isCorrect: false },
      { text: "Metoda zbiegnie do innej wartości własnej (drugiej co do modułu $\\lambda_2$) zamiast do $\\lambda_1$.", isCorrect: false },
      { text: "Wartość ilorazu Rayleigha $x^T A x$ zmieni swój znak z dodatniego na ujemny po zamianie $x_0$ na $-x_0$.", isCorrect: false },
      { text: "Liczba iteracji potrzebnych do osiągnięcia tej samej dokładności wzrośnie dwukrotnie.", isCorrect: false }
    ],
    explanation: "Ponieważ $A(-x_0) = -Ax_0$, cała trajektoria jest po prostu odbiciem centralnym oryginału! Zarówno $+v_1$, jak i $-v_1$ są równie dobrymi unormowanymi wektorami własnymi dla tej samej wartości $\\lambda_1$, a w ilorazie Rayleigha $(-x)^T A (-x) = (-1)^2 x^T A x = x^T A x$ znak w ogóle się nie zmienia!"
  },
  {
    category: "Pytania autorskie",
    source: "Wykład 9 (styl kolokwium)",
    text: "Podsumowując cały Wykład 9: dlaczego w praktyce do szukania wartości własnych NIE używamy wzoru $\\det(A - \\lambda I) = 0$ bezpośrednio, choć właśnie od niego zaczynamy definicję na algebrze liniowej?",
    options: [
      { text: "Bo dla $n \\ge 5$ nie istnieją ogólne skończone wzory na pierwiastki wielomianu (tw. Abela-Ruffiniego), więc i tak potrzebujemy algorytmów iteracyjnych.", isCorrect: true },
      { text: "Bo wyznaczanie pierwiastków wielomianu wysokiego stopnia ze współczynników jest skrajnie źle uwarunkowane (przykład Wilkinsona), w przeciwieństwie do stabilnych przekształceń ortogonalnych (QR).", isCorrect: true },
      { text: "Bo równanie $\\det(A - \\lambda I) = 0$ jest matematycznie błędne dla macierzy symetrycznych o wymiarze $n \\ge 5$.", isCorrect: false },
      { text: "Bo równanie charakterystyczne daje wyłącznie wartości szczególne $\\sigma_i$, a nie wartości własne $\\lambda_i$.", isCorrect: false },
      { text: "Bo wyznacznik $\\det(A - \\lambda I)$ dla macierzy $n \\times n$ jest zawsze funkcją liniową zmiennej $\\lambda$ niezależnie od rozmiaru $n$.", isCorrect: false }
    ],
    explanation: "Dokładna odpowiedź na dwa pytania otwierające ze slajdu 5 Wykładu 9: równanie $\\det(A - \\lambda I) = 0$ jest w 100% poprawne matematycznie, ale numerycznie bezużyteczne dla dużych $n$ — z powodu braku wzorów (Abel-Ruffini) oraz tragicznego uwarunkowania pierwiastków wielomianu (Wilkinson)!"
  },

  // =========================================================================
  // KATEGORIA 2: PYTANIA OD STUDENTÓW (33 pytania)
  // =========================================================================

  // --- Błędy numeryczne (5 pytań) ---
  {
    category: "Pytania od studentów",
    source: "Błędy numeryczne",
    text: "Które stwierdzenia dotyczące obliczeń numerycznych i miar błędu są prawdziwe?",
    options: [
      { text: "Koszt obliczeń oraz dokładność wyniku stanowią podstawowe kryteria oceny algorytmu.", isCorrect: true },
      { text: "Błąd bezwzględny $\\Delta = |x_0 - x|$ określa odległość między wartością dokładną $x_0$ a wartością przybliżoną $x$.", isCorrect: true },
      { text: "Błąd względny stosujemy bezpiecznie dla dokładnej wartości $x_0 = 0$.", isCorrect: false },
      { text: "Metody symboliczne rozwiązują każdy wielomian dowolnego stopnia.", isCorrect: false }
    ],
    explanation: "Podstawowe kryteria oceny algorytmu numerycznego to koszt (czas) i dokładność (Wykład 1). Błąd względny $\\delta = |x_0 - x|/|x_0|$ nie jest określony dla $x_0 = 0$ (dzielenie przez zero!), a z twierdzenia Abela-Ruffiniego nie istnieją ogólne wzory symboliczne na pierwiastki wielomianów stopnia $\\ge 5$."
  },
  {
    category: "Pytania od studentów",
    source: "Błędy numeryczne",
    text: "Które stwierdzenie dotyczące źródeł błędów w obliczeniach numerycznych jest prawdziwe?",
    options: [
      { text: "Błąd obcięcia powstaje przez przerwanie obliczeń przed osiągnięciem dokładnego wyniku.", isCorrect: true },
      { text: "Ułamek dziesiętny $0.2_{(10)}$ ma zawsze skończone rozwinięcie w systemie dwójkowym.", isCorrect: false },
      { text: "Operacje arytmetyczne na bezbłędnych liczbach maszynowych nie generują błędów.", isCorrect: false }
    ],
    explanation: "Błąd obcięcia (truncation error) pochodzi z przerwania nieskończonego procesu (np. szeregu lub metody iteracyjnej). Ułamek $0.2_{(10)} = 0.00110011(0011)_2$ ma nieskończone okresowe rozwinięcie dwójkowe, a wynik operacji arytmetycznej nawet na dokładnie zapisanych liczbach może wymagać zaokrąglenia (błąd zaokrąglenia)."
  },
  {
    category: "Pytania od studentów",
    source: "Błędy numeryczne",
    text: "Które stwierdzenia opisujące format podwójnej precyzji w standardzie IEEE 754 są prawdziwe?",
    options: [
      { text: "Pole mantysy zajmuje dokładnie 52 bity pamięci.", isCorrect: true },
      { text: "Cecha zajmuje 11 bitów oraz wykorzystuje kodowanie nadmiarowe (z przesunięciem).", isCorrect: true },
      { text: "W tym formacie istnieją dwie reprezentacje zera: $+0$ oraz $-0$.", isCorrect: true },
      { text: "Cecha jest kodowana w klasycznym kodzie uzupełnieniowym (U2).", isCorrect: false }
    ],
    explanation: "W formacie IEEE 754 `double` (64 bity) mamy: 1 bit znaku, 11 bitów cechy (kodowanej z przesunięciem/nadmiarem $+1023$, NIE w kodzie uzupełnieniowym U2!) oraz 52 bity mantysy. Z osobnego bitu znaku wynikają dwie reprezentacje zera: $+0$ i $-0$."
  },
  {
    category: "Pytania od studentów",
    source: "Błędy numeryczne",
    text: "Które stwierdzenia dotyczące dokładności maszynowej $\\varepsilon$ oraz liczb nieznormalizowanych są prawdziwe?",
    options: [
      { text: "Dokładność maszynowa $\\varepsilon$ oznacza odległość między jedynką a kolejną reprezentowalną liczbą maszynową większą od $1$.", isCorrect: true },
      { text: "Maksymalny względny błąd zaokrąglenia liczb znormalizowanych wynosi dokładnie $\\varepsilon/2$.", isCorrect: true },
      { text: "Dla liczb nieznormalizowanych maksymalny względny błąd zaokrąglenia również wynosi $\\varepsilon/2$.", isCorrect: false }
    ],
    explanation: "Dla liczb znormalizowanych maksymalny względny błąd zaokrąglenia to $\\varepsilon/2$. Dla liczb nieznormalizowanych (subnormal) tracimy kolejne wiodące bity znaczące (niejawny bit to `0` zamiast `1`), więc ich maksymalny względny błąd zaokrąglenia jest WIĘKSZY niż $\\varepsilon/2$."
  },
  {
    category: "Pytania od studentów",
    source: "Błędy numeryczne",
    text: "Które stwierdzenia dotyczące przenoszenia błędów w operacjach arytmetycznych są prawdziwe?",
    options: [
      { text: "Odejmowanie dwóch liczb o bliskich wartościach może znacząco wzmocnić błąd względny.", isCorrect: true },
      { text: "Gwałtowny wzrost błędu względnego przy odejmowaniu nazywamy utratą cyfr znaczących.", isCorrect: true },
      { text: "Dodawanie dwóch liczb dodatnich wywołuje katastrofalną utratę cyfr znaczących.", isCorrect: false },
      { text: "Błąd względny iloczynu dwóch zaburzonych czynników wynosi dokładnie zero.", isCorrect: false }
    ],
    explanation: "Katastrofalna utrata cyfr znaczących (catastrophic cancellation) zachodzi przy odejmowaniu dwóch bliskich sobie liczb tego samego znaku. Dodawanie dwóch liczb dodatnich jest bezpieczne (nie wzmacnia błędu względnego ponad sumę błędów składników), a błąd względny iloczynu jest w przybliżeniu sumą błędów względnych czynników."
  },

  // --- Uwarunkowanie, metody iteracyjne (8 pytań) ---
  {
    category: "Pytania od studentów",
    source: "Uwarunkowanie i metody iteracyjne",
    text: "Wskaż przykłady algorytmów bezpośrednich:",
    options: [
      { text: "Klasyczna metoda eliminacji Gaussa.", isCorrect: true },
      { text: "Wzór na miejsca zerowe równania kwadratowego z deltą.", isCorrect: true },
      { text: "Metoda bisekcji.", isCorrect: false },
      { text: "Iteracyjna metoda stycznych (Newtona-Raphsona).", isCorrect: false }
    ],
    explanation: "Algorytm bezpośredni daje rozwiązanie (z dokładnością do błędów zaokrągleń) po z góry znanej, skończonej liczbie operacji (eliminacja Gaussa, wzory na pierwiastki trójmianu kwadratowego). Bisekcja i metoda stycznych to metody iteracyjne."
  },
  {
    category: "Pytania od studentów",
    source: "Uwarunkowanie i metody iteracyjne",
    text: "Kiedy zatrzymuje się algorytm iteracyjny z kryterium stopu?",
    options: [
      { text: "Gdy zostanie osiągnięty dopuszczalny poziom błędu (tolerancja).", isCorrect: true },
      { text: "Gdy zostanie osiągnięta dokładna wartość analityczna.", isCorrect: false },
      { text: "Gdy kolejne przybliżenie dojdzie dokładnie do zera.", isCorrect: false },
      { text: "Gdy algorytm wykona maksymalną dopuszczalną liczbę kroków (limit iteracji).", isCorrect: true }
    ],
    explanation: "W praktyce algorytm iteracyjny przerywa pracę, gdy spełniona zostanie zadana tolerancja błędu ALBO gdy wyczerpie limit maksymalnej liczby iteracji (`max_iter`, zabezpieczenie przed nieskończoną pętlą)."
  },
  {
    category: "Pytania od studentów",
    source: "Uwarunkowanie i metody iteracyjne",
    text: "Jakie są wymagane informacje dla algorytmu szukającego miejsc zerowych funkcji?",
    options: [
      { text: "Algorytm obliczania wartości funkcji $f(x)$.", isCorrect: true },
      { text: "Kryterium stopu.", isCorrect: true },
      { text: "Funkcja licząca całkę z $f(x)$.", isCorrect: false },
      { text: "Dokładna wartość całki oznaczonej.", isCorrect: false },
      { text: "Minimum globalne funkcji.", isCorrect: false },
      { text: "Liczba wszystkich miejsc zerowych funkcji.", isCorrect: false }
    ],
    explanation: "Do iteracyjnego szukania miejsc zerowych potrzebujemy sposobu wyliczania $f(x)$ (ew. pochodnej w Newtonie), danych startowych (przedział/punkt) oraz kryterium stopu — nie potrzebujemy całek, minimów globalnych ani znajomości liczby wszystkich pierwiastków."
  },
  {
    category: "Pytania od studentów",
    source: "Uwarunkowanie i metody iteracyjne",
    text: "Które algorytmy w swojej implementacji wymagają znania wartości pochodnej funkcji w punkcie?",
    options: [
      { text: "Klasyczna metoda stycznych Newtona.", isCorrect: true },
      { text: "Metoda bisekcji.", isCorrect: false },
      { text: "Klasyczna metoda siecznych.", isCorrect: false },
      { text: "Iteracyjny algorytm odwrotnej interpolacji kwadratowej.", isCorrect: false },
      { text: "Hybrydowa metoda Brenta.", isCorrect: false }
    ],
    explanation: "Spośród wymienionych wyłącznie klasyczna metoda stycznych Newtona-Raphsona ($x_{k+1} = x_k - f(x_k)/f'(x_k)$) wymaga znajomości pochodnej $f'(x)$! Bisekcja, sieczne, odwrotna interpolacja kwadratowa i Brent korzystają wyłącznie z wartości samej funkcji $f(x)$."
  },
  {
    category: "Pytania od studentów",
    source: "Uwarunkowanie i metody iteracyjne",
    text: "Które warunki stopu (w połączeniu z innymi) są sensowne i bezpieczne w praktyce?",
    options: [
      { text: "$|f(x_k)| < \\text{tol}$", isCorrect: true },
      { text: "$|x_{k+1} - x_k| < \\text{tol}$", isCorrect: true },
      { text: "Limit maksymalnej liczby iteracji.", isCorrect: true },
      { text: "$x_k == x_{k+1}$ (ścisła równość bez tolerancji).", isCorrect: false }
    ],
    explanation: "Łączenie tolerancji na wartość funkcji $|f(x_k)| < \\text{tol}$, tolerancji na zmianę kroku $|x_{k+1} - x_k| < \\text{tol}$ oraz limitu `max_iter` to bezpieczny standard. Ścisła równość `x_k == x_{k+1}` na liczbach zmiennoprzecinkowych grozi nieskończoną pętlą przy oscylacji między sąsiednimi liczbami maszynowymi."
  },
  {
    category: "Pytania od studentów",
    source: "Uwarunkowanie i metody iteracyjne",
    text: "Uwarunkowanie dotyczy …, a stabilność dotyczy …:",
    options: [
      { text: "rozwiązywanego problemu, użytego algorytmu.", isCorrect: true },
      { text: "nas, wszystkich innych.", isCorrect: false },
      { text: "użytego algorytmu, rozwiązywanego problemu.", isCorrect: false },
      { text: "danych wejściowych, rozwiązywanego problemu.", isCorrect: false }
    ],
    explanation: "Fundamentalna zasada z Wykładu 2 i 3: uwarunkowanie jest właściwością samego PROBLEMU matematycznego (wrażliwość dokładnego wyniku na zaburzenia danych), a stabilność jest właściwością konkretnego ALGORYTMU (propagacja błędów zaokrągleń podczas obliczeń)."
  },
  {
    category: "Pytania od studentów",
    source: "Uwarunkowanie i metody iteracyjne",
    text: "Zakładając, że warunki działania wszystkich poniższych algorytmów są spełnione, który z nich ma największy rząd zbieżności (najszybciej znajdzie jednokrotne miejsce zerowe)?",
    options: [
      { text: "Klasyczna metoda stycznych Newtona.", isCorrect: true },
      { text: "Klasyczna metoda siecznych.", isCorrect: false },
      { text: "Iteracyjna metoda odwrotnej interpolacji kwadratowej.", isCorrect: false },
      { text: "Metoda bisekcji.", isCorrect: false }
    ],
    explanation: "Porównanie rzędów zbieżności dla jednokrotnego pierwiastka: bisekcja ($p = 1$) < sieczne ($p \\approx 1.618$) < odwrotna interpolacja kwadratowa ($p \\approx 1.839$) < metoda stycznych Newtona ($p = 2$, zbieżność kwadratowa)!"
  },
  {
    category: "Pytania od studentów",
    source: "Uwarunkowanie i metody iteracyjne",
    text: "Zakładając, że warunki działania wszystkich poniższych algorytmów są spełnione, który z nich wymaga znajomości wartości funkcji (wraz z pochodną) wyłącznie w jednym punkcie startowym?",
    options: [
      { text: "Klasyczna metoda stycznych Newtona.", isCorrect: true },
      { text: "Klasyczna metoda siecznych.", isCorrect: false },
      { text: "Iteracyjna metoda odwrotnej interpolacji kwadratowej.", isCorrect: false },
      { text: "Metoda bisekcji.", isCorrect: false }
    ],
    explanation: "Metoda Newtona startuje z JEDNEGO punktu $x_0$ (licząc w nim $f(x_0)$ i $f'(x_0)$). Bisekcja oraz sieczne wymagają dwóch punktów ($x_0, x_1$), a odwrotna interpolacja kwadratowa aż trzech punktów."
  },

  // --- Nieosobliwe układy równań liniowych (1 pytanie) ---
  {
    category: "Pytania od studentów",
    source: "Układy równań liniowych",
    text: "Metoda SOR ze współczynnikiem relaksacji $\\omega = 1$ to:",
    options: [
      { text: "Klasyczna metoda Gaussa-Seidela.", isCorrect: true },
      { text: "Klasyczna metoda Jacobiego.", isCorrect: false },
      { text: "Iteracyjna metoda odwrotnej interpolacji kwadratowej.", isCorrect: false },
      { text: "Metoda stycznych Newtona.", isCorrect: false },
      { text: "Metoda najmniejszych kwadratów.", isCorrect: false }
    ],
    explanation: "W metodzie SOR ($0 < \\omega < 2$) nowe przybliżenie jest średnią ważoną kroku Gaussa-Seidela (z wagą $\\omega$) i poprzedniego przybliżenia (z wagą $1 - \\omega$). Dla $\\omega = 1$ składnik $(1 - \\omega)$ znika i dostajemy dokładnie klasyczną metodę Gaussa-Seidela."
  },

  // --- Interpolacja (3 pytania) ---
  {
    category: "Pytania od studentów",
    source: "Interpolacja",
    text: "Jak nazywa się macierz układu równań, która w bazie potęgowej opisuje warunek zgodności wielomianu interpolującego z wartościami funkcji w węzłach?",
    options: [
      { text: "Macierz Vandermonde'a.", isCorrect: true },
      { text: "Macierz Hilberta.", isCorrect: false },
      { text: "Macierz diagonalnie dominująca.", isCorrect: false },
      { text: "Macierz jednostkowa.", isCorrect: false }
    ],
    explanation: "Wstawienie węzłów $x_0, \\dots, x_{n-1}$ do wielomianu $a_0 + a_1 x + \\dots + a_{n-1} x^{n-1}$ tworzy układ liniowy z macierzą Vandermonde'a o wierszach $[1, x_i, x_i^2, \\dots, x_i^{n-1}]$, której wskaźnik uwarunkowania bardzo szybko rośnie z $n$."
  },
  {
    category: "Pytania od studentów",
    source: "Interpolacja",
    text: "W efekcie Rungego gdzie najbardziej spada dokładność wielomianu interpolacyjnego?",
    options: [
      { text: "Na krańcach zadanego przedziału interpolacji.", isCorrect: true },
      { text: "W samym środku badanego przedziału.", isCorrect: false },
      { text: "Wyłącznie dokładnie w węzłach interpolacji.", isCorrect: false },
      { text: "Równomiernie na całym przedziale.", isCorrect: false }
    ],
    explanation: "Przy równoodległych węzłach wielomian wysokiego stopnia (np. dla $f(x) = \\frac{1}{1+25x^2}$) zaczyna gwałtownie oscylować przede wszystkim przy krańcach przedziału (w samych węzłach błąd wynosi zawsze dokładnie $0$!)."
  },
  {
    category: "Pytania od studentów",
    source: "Interpolacja",
    text: "Które z poniższych należą do metod interpolacji?",
    options: [
      { text: "Interpolacja wielomianowa Lagrange'a.", isCorrect: true },
      { text: "Interpolacja funkcjami sklejanymi (splajnami).", isCorrect: true },
      { text: "Interpolacja funkcjami bazowymi liniowo niezależnymi.", isCorrect: true },
      { text: "Eliminacja Gaussa z wyborem elementu głównego.", isCorrect: false },
      { text: "Metoda bisekcji.", isCorrect: false }
    ],
    explanation: "Interpolację można realizować za pomocą wielomianów Lagrange'a/Newtona, funkcji sklejanych (splajnów) albo ogólnych kombinacji liniowo niezależnych funkcji bazowych $\\Phi(x) = \\sum a_i \\varphi_i(x)$. Eliminacja Gaussa służy do układów liniowych, a bisekcja do miejsc zerowych."
  },

  // --- Rozkład LU i QR (2 pytania) ---
  {
    category: "Pytania od studentów",
    source: "Rozkład LU i QR",
    text: "Czym charakteryzują się obroty Givensa w wyznaczaniu rozkładu QR?",
    options: [
      { text: "W jednym kroku zerują pojedynczy wybrany element macierzy.", isCorrect: true },
      { text: "Są łatwe do zrównoleglenia (paralelizacji).", isCorrect: true },
      { text: "Są szybsze od odbić Householdera dla gęstych macierzy pełnych.", isCorrect: false },
      { text: "W jednym kroku zerują wszystkie elementy pod przekątną w danej kolumnie.", isCorrect: false },
      { text: "Wymagają, aby macierz $A$ była symetryczna i dodatnio określona.", isCorrect: false }
    ],
    explanation: "Każdy obrót Givensa zeruje dokładnie jeden wybrany element (modyfikując tylko 2 wiersze), dzięki czemu łatwo się zrównolegla i świetnie działa na macierzach rzadkich/trójdiagonalnych. Dla gęstych macierzy pełnych ok. $2\\times$ szybsze są odbicia Householdera (zerujące całą kolumnę naraz)."
  },
  {
    category: "Pytania od studentów",
    source: "Rozkład LU i QR",
    text: "Dlaczego rozkład LU opłaca się przy rozwiązywaniu układu $Ax = b$ dla wielu różnych wektorów prawej strony $b$?",
    options: [
      { text: "Kosztowną faktoryzację $O(n^3)$ wykonuje się tylko raz, a dla każdego kolejnego wektora $b$ rozwiązanie kosztuje $O(n^2)$.", isCorrect: true },
      { text: "Pozwala uniknąć kosztownego i mniej stabilnego jawnego wyznaczania macierzy odwrotnej $A^{-1}$.", isCorrect: true },
      { text: "Dla każdego wektora $b$ skraca koszt rozwiązania układu trójkątnego do $O(n)$.", isCorrect: false },
      { text: "Eliminuje konieczność stosowania podstawiania wstecz.", isCorrect: false },
      { text: "Działa tylko wtedy, gdy wektory $b$ są wzajemnie ortogonalne.", isCorrect: false }
    ],
    explanation: "Po jednorazowym wyznaczeniu $PA = LU$ (koszt $O(n^3)$) dla każdego kolejnego $b^{(i)}$ wykonujemy jedynie podstawianie w przód ($Ly = Pb$) i wstecz ($Ux = y$) w czasie $O(n^2)$ (nie $O(n)$!) — bez odwracania macierzy $A$."
  },

  // --- Aproksymacja liniowa (2 pytania) ---
  {
    category: "Pytania od studentów",
    source: "Aproksymacja liniowa",
    text: "Które z poniższych to metody (podejścia) stosowane w aproksymacji?",
    options: [
      { text: "OLS (Ordinary Least Squares).", isCorrect: true },
      { text: "TLS (Total Least Squares).", isCorrect: true },
      { text: "Metoda bisekcji.", isCorrect: false },
      { text: "Metoda siecznych.", isCorrect: false },
      { text: "Wzór interpolacyjny Lagrange'a.", isCorrect: false }
    ],
    explanation: "OLS (minimalizacja pionowych kwadratów błędów w $y$) oraz TLS (minimalizacja błędów w obu zmiennych $X$ i $y$) to główne podejścia aproksymacji liniowej. Bisekcja i sieczne służą do równań nieliniowych, a wzór Lagrange'a do interpolacji."
  },
  {
    category: "Pytania od studentów",
    source: "Aproksymacja liniowa",
    text: "Co oznacza słowo „liniowa” w pojęciu aproksymacja liniowa?",
    options: [
      { text: "Funkcja aproksymująca jest liniowa względem szukanych parametrów (współczynników).", isCorrect: true },
      { text: "Funkcje bazowe mogą być nieliniowe względem zmiennej $x$ (np. $x^2$, $\\sin(x)$).", isCorrect: true },
      { text: "Funkcja aproksymująca musi być zawsze linią prostą $y = ax + b$.", isCorrect: false },
      { text: "Punkty pomiarowe $(x_i, y_i)$ muszą leżeć na jednej prostej.", isCorrect: false },
      { text: "Liczba pomiarów musi być równa liczbie szukanych parametrów.", isCorrect: false }
    ],
    explanation: "W aproksymacji liniowej $f(x; a) = \\sum a_j \\varphi_j(x)$ liniowość dotyczy wyłącznie szukanych parametrów $a_j$, dzięki czemu wyznaczamy je z układu liniowego (np. wielomian $a_0 + a_1 x + a_2 x^2$ czy $a_1 \\sin x + a_2 e^x$ są nadal aproksymacją liniową!)."
  },

  // --- SVD (5 pytań) ---
  {
    category: "Pytania od studentów",
    source: "Rozkład SVD",
    text: "Mamy rzeczywistą macierz $A$ i jej rozkład SVD ($A = U\\Sigma V^T$). Które stwierdzenia o lewych i prawych wektorach szczególnych są prawdziwe?",
    options: [
      { text: "Wektory własne macierzy $AA^T$ to lewe wektory szczególne (kolumny macierzy $U$).", isCorrect: true },
      { text: "Wektory własne macierzy $A^T A$ to prawe wektory szczególne (kolumny macierzy $V$).", isCorrect: true },
      { text: "Wektory własne macierzy $A^T A$ to lewe wektory szczególne (kolumny macierzy $U$).", isCorrect: false },
      { text: "Wektory własne macierzy $AA^T$ to prawe wektory szczególne (kolumny macierzy $V$).", isCorrect: false }
    ],
    explanation: "Z $A = U\\Sigma V^T$ mamy $AA^T = U (\\Sigma \\Sigma^T) U^T$ (więc kolumny $U$ to wektory własne $AA^T$) oraz $A^T A = V (\\Sigma^T \\Sigma) V^T$ (więc kolumny $V$ to wektory własne $A^T A$). Łatwa mnemotechnika po wymiarach: $AA^T$ ma rozmiar $m \\times m$ (jak $U$), a $A^T A$ ma rozmiar $n \\times n$ (jak $V$)!"
  },
  {
    category: "Pytania od studentów",
    source: "Rozkład SVD",
    text: "Dla jakich macierzy rzeczywistych istnieje rozkład spektralny w postaci $A = Q\\Lambda Q^T$ (gdzie $Q$ jest ortogonalna, a $\\Lambda$ diagonalna)?",
    options: [
      { text: "Dla każdej macierzy kwadratowej symetrycznej ($A = A^T$).", isCorrect: true },
      { text: "Dla dowolnej macierzy prostokątnej.", isCorrect: false },
      { text: "Dla każdej macierzy kwadratowej nieosobliwej.", isCorrect: false },
      { text: "Wyłącznie dla macierzy trójkątnych górnych.", isCorrect: false }
    ],
    explanation: "Z twierdzenia spektralnego każda rzeczywista macierz symetryczna ($A = A^T$) jest diagonalizowalna ortogonalnie: $A = Q\\Lambda Q^T$. Dla macierzy niesymetrycznych (lub prostokątnych) ten rozkład w ogólnym przypadku nie istnieje — zamiast niego używa się rozkładu SVD ($U\\Sigma V^T$)."
  },
  {
    category: "Pytania od studentów",
    source: "Rozkład SVD",
    text: "W rozkładzie SVD ($A = U\\Sigma V^T$) otrzymujemy trzy macierze. Które opisy poprawnie je nazywają?",
    options: [
      { text: "$U$ — macierz lewych wektorów osobliwych (szczególnych).", isCorrect: true },
      { text: "$\\Sigma$ — macierz diagonalna (pseudodiagonalna) wartości szczególnych.", isCorrect: true },
      { text: "$V^T$ — transponowana macierz prawych wektorów szczególnych.", isCorrect: true },
      { text: "$U$ — macierz trójkątna górna.", isCorrect: false },
      { text: "$\\Sigma$ — macierz permutacji wierszy.", isCorrect: false },
      { text: "$V^T$ — macierz odwrotna do macierzy $A$.", isCorrect: false }
    ],
    explanation: "W rozkładzie $A = U\\Sigma V^T$: kolumny $U$ to lewe wektory szczególne, przekątna $\\Sigma$ zawiera nieujemne wartości szczególne $\\sigma_i$, a wiersze $V^T$ (czyli kolumny $V$) to prawe wektory szczególne."
  },
  {
    category: "Pytania od studentów",
    source: "Rozkład SVD",
    text: "Mając pełny (lub Thin) rozkład SVD macierzy $A$ o wymiarach $m \\times n$, ile mamy wartości osobliwych na przekątnej $\\Sigma$?",
    options: [
      { text: "Dokładnie $\\min(m, n)$ (przy czym część z nich może być równa zero, gdy rząd macierzy jest mniejszy niż $\\min(m, n)$).", isCorrect: true },
      { text: "Zawsze tyle samo, ile wszystkich elementów macierzy ($m \\cdot n$).", isCorrect: false },
      { text: "Dokładnie tyle, ile wynosi suma liczby wierszy i kolumn ($m + n$).", isCorrect: false },
      { text: "Zawsze dokładnie tyle, ile wierszy ma macierz ($m$), nawet gdy $m > n$.", isCorrect: false }
    ],
    explanation: "Główna przekątna macierzy $\\Sigma_{m \\times n}$ ma długość dokładnie $\\min(m, n)$, więc w Full i Thin SVD mamy $\\min(m, n)$ wartości osobliwych $\\sigma_1 \\ge \\dots \\ge \\sigma_{\\min(m,n)} \\ge 0$ (z czego dokładnie $\\operatorname{rank}(A)$ jest ściśle dodatnich)."
  },
  {
    category: "Pytania od studentów",
    source: "Rozkład SVD",
    text: "Co jest prawdą o rozkładzie SVD ($A = U\\Sigma V^T$) rzeczywistej macierzy $A$?",
    options: [
      { text: "Istnieje dla każdej macierzy prostokątnej (i kwadratowej).", isCorrect: true },
      { text: "Macierze $U$ i $V$ są ortogonalne, a wartości szczególne na przekątnej $\\Sigma$ są nieujemne i uporządkowane nierosnąco.", isCorrect: true },
      { text: "Istnieje wyłącznie dla macierzy symetrycznych dodatnio określonych.", isCorrect: false },
      { text: "Macierz $\\Sigma$ może zawierać ujemne wartości na głównej przekątnej.", isCorrect: false },
      { text: "Wymaga, aby macierz $A$ była odwracalna ($\\det(A) \\ne 0$).", isCorrect: false }
    ],
    explanation: "Największą potęgą SVD jest jego uniwersalność: istnieje dla KAŻDEJ macierzy (prostokątnej, osobliwej, niesymetrycznej, nawet zerowej!), bazy $U$ i $V$ są zawsze ortogonalne, a wartości szczególne spełniają $\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge 0$."
  },

  // --- Optymalizacja (3 pytania) ---
  {
    category: "Pytania od studentów",
    source: "Optymalizacja",
    text: "Czym jest programowanie matematyczne?",
    options: [
      { text: "Poszukiwaniem optymalnego ekstremum (minimum lub maksimum) funkcji celu przy zadanych ograniczeniach.", isCorrect: true },
      { text: "Tworzeniem prostych skryptów obliczeniowych w środowisku Matlab.", isCorrect: false },
      { text: "Automatycznym dowodzeniem twierdzeń algebraicznych za pomocą komputera.", isCorrect: false },
      { text: "Numerycznym rozwiązywaniem wyłącznie liniowych układów równań różniczkowych.", isCorrect: false }
    ],
    explanation: "Historyczna nazwa „programowanie matematyczne” (np. programowanie liniowe, kwadratowe, nieliniowe) to po prostu synonim optymalizacji — szukania ekstremum funkcji celu w zbiorze dopuszczalnym opisanym ograniczeniami."
  },
  {
    category: "Pytania od studentów",
    source: "Optymalizacja",
    text: "Która z poniższych metod optymalizacji automatycznie dopasowuje rozmiar kroku (learning rate) dla każdego parametru i wykorzystuje pęd (momentum)?",
    options: [
      { text: "Adam.", isCorrect: true },
      { text: "Metoda Newtona.", isCorrect: false },
      { text: "BFGS (quasi-Newtona).", isCorrect: false },
      { text: "Metoda gradientów sprzężonych.", isCorrect: false },
      { text: "Metoda gradientu prostego (gradient descent).", isCorrect: false }
    ],
    explanation: "Adam (Adaptive Moment Estimation) łączy średnią ruchomą gradientów (Momentum — pęd) ze średnią ruchomą kwadratów gradientów (RMSProp — adaptacyjny krok na każdą współrzędną) oraz korektą obciążenia na starcie."
  },
  {
    category: "Pytania od studentów",
    source: "Optymalizacja",
    text: "Co jest prawdą o metodzie gradientu prostego (gradient descent) w zadaniu minimalizacji funkcji $f(x)$?",
    options: [
      { text: "Kolejny krok wykonywany jest w kierunku przeciwnym do gradientu ($-\\nabla f(x_k)$).", isCorrect: true },
      { text: "Zbyt duży rozmiar kroku (learning rate) może spowodować oscylacje i rozbieżność algorytmu.", isCorrect: true },
      { text: "Kolejny krok wykonywany jest w kierunku zgodnym z gradientem ($+\\nabla f(x_k)$).", isCorrect: false },
      { text: "Nie wymaga obliczania pochodnych funkcji $f(x)$.", isCorrect: false },
      { text: "Zawsze gwarantuje znalezienie minimum globalnego dla dowolnej funkcji niewypukłej.", isCorrect: false }
    ],
    explanation: "Gradient wskazuje kierunek najszybszego wzrostu, więc przy minimalizacji idziemy w stronę antygradientu ($-\\nabla f$). Zbyt duży krok powoduje przeskakiwanie nad doliną i rozbieżność, a na funkcjach niewypukłych metoda może utknąć w minimum lokalnym lub punkcie siodłowym."
  },

  // --- Całkowanie i różniczkowanie (4 pytania) ---
  {
    category: "Pytania od studentów",
    source: "Całkowanie i różniczkowanie",
    text: "Czemu zwiększenie liczby węzłów w pojedynczej kwadraturze Newtona-Cotesa na równoodległych węzłach powoduje zwiększenie błędu numerycznego?",
    options: [
      { text: "Pojawiają się silne oscylacje wielomianu interpolacyjnego (efekt Rungego) oraz ujemne wagi kwadratury.", isCorrect: true },
      { text: "Wzrasta niestabilność numeryczna przez bardzo duże wartości wag całkowania o przeciwnych znakach (utrata cyfr znaczących).", isCorrect: true },
      { text: "Funkcja podcałkowa traci wtedy swoją ciągłość w każdym punkcie przedziału.", isCorrect: false },
      { text: "Wszystkie wagi kwadratury stają się wtedy równe dokładnemu zeru.", isCorrect: false },
      { text: "Przedział całkowania rozszerza się automatycznie aż do nieskończoności.", isCorrect: false }
    ],
    explanation: "Dla wysokiego stopnia $n$ (już od $n = 8$ dla kwadratur zamkniętych!) w pojedynczej kwadraturze Newtona-Cotesa pojawiają się duże wagi o przeciwnych znakach, co powoduje silną utratę cyfr znaczących przy sumowaniu i efekt Rungego. Dlatego w praktyce stosuje się kwadratury ZŁOŻONE (np. złożony Simpson) albo kwadratury Gaussa!"
  },
  {
    category: "Pytania od studentów",
    source: "Całkowanie i różniczkowanie",
    text: "Mamy funkcję złożoną $f = \\sin(\\cos(2x))$. Względem których zmiennych / wyrażeń pośrednich możemy ją zróżniczkować (np. stosując regułę łańcuchową w grafie obliczeniowym)?",
    options: [
      { text: "Względem $x$.", isCorrect: true },
      { text: "Względem $2x$ (np. $u = 2x \\implies \\frac{d}{du} \\sin(\\cos u)$).", isCorrect: true },
      { text: "Względem $\\cos(2x)$ (np. $v = \\cos(2x) \\implies \\frac{d}{dv} \\sin(v) = \\cos(v)$).", isCorrect: true },
      { text: "Nie da się jej zróżniczkować względem żadnego wyrażenia pośredniego, bo jest funkcją złożoną.", isCorrect: false }
    ],
    explanation: "W oryginalnym pytaniu studenckim odpowiedź brzmiała „po wszystkim” — funkcję złożoną $\\sin(\\cos(2x))$ można różniczkować względem dowolnego węzła grafu obliczeniowego: po $x$, po $u = 2x$ oraz po $v = \\cos(2x)$! Właśnie na składaniu takich prostych pochodnych cząstkowych regułą łańcuchową opiera się różniczkowanie automatyczne (AD)."
  },
  {
    category: "Pytania od studentów",
    source: "Całkowanie i różniczkowanie",
    text: "Czym różni się kwadratura zamknięta od kwadratury otwartej?",
    options: [
      { text: "Kwadratura zamknięta wykorzystuje oba krańce przedziału całkowania $[a, b]$ jako węzły (np. wzór trapezów, Simpsona).", isCorrect: true },
      { text: "Kwadratura otwarta używa wyłącznie węzłów leżących ściśle wewnątrz przedziału $(a, b)$ (np. punkt środkowy, kwadratury Gaussa).", isCorrect: true },
      { text: "Kwadratura otwarta nie potrafi przybliżać żadnych funkcji ciągłych.", isCorrect: false },
      { text: "Kwadratura zamknięta nie wymaga znajomości wartości całkowanej funkcji w żadnym punkcie.", isCorrect: false },
      { text: "Kwadratura otwarta stosuje zawsze dokładnie dwa węzły na samych krańcach przedziału.", isCorrect: false }
    ],
    explanation: "Kwadratura zamknięta korzysta z wartości na końcach $a$ i $b$ (trapezy, Simpson), natomiast otwarta bierze wyłącznie punkty z wnętrza $(a, b)$ — dzięki czemu otwarta działa nawet wtedy, gdy na krańcu przedziału funkcja ma osobliwość (np. $1/\\sqrt{x}$ dla $x=0$)!"
  },
  {
    category: "Pytania od studentów",
    source: "Całkowanie i różniczkowanie",
    text: "Kiedy w różniczkowaniu automatycznym (AD) dla funkcji $f: \\mathbb{R}^n \\to \\mathbb{R}^m$ stosujemy propagację w przód (forward mode), a kiedy propagację wstecz (reverse mode) w zależności od $n$ i $m$?",
    options: [
      { text: "Propagację w przód stosujemy, gdy liczba wejść $n$ jest znacznie mniejsza od liczby wyjść $m$ ($n \\ll m$).", isCorrect: true },
      { text: "Propagację wstecz stosujemy, gdy liczba wejść $n$ jest znacznie większa od liczby wyjść $m$ ($n \\gg m$, np. funkcja straty sieci neuronowej).", isCorrect: true },
      { text: "Propagację w przód wybieramy zawsze wtedy, gdy funkcja ma tylko jedno wyjście ($m = 1$) oraz miliony wejść.", isCorrect: false },
      { text: "Propagację wstecz stosujemy wyłącznie dla funkcji stałych bez żadnych zmiennych wejściowych.", isCorrect: false }
    ],
    explanation: "Forward mode wyznacza jedną kolumnę macierzy Jacobiego na przejście (więc koszt to $n$ przejść — świetny dla $n \\ll m$). Reverse mode (backpropagation) wyznacza jeden wiersz Jacobiego na przejście (koszt $m$ przejść — niezastąpiony dla $n \\gg m$, gdy mamy np. $1$ funkcję straty i miliony parametrów!)."
  }
];

