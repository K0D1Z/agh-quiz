// Baza pytań — Metody Numeryczne (AGH)
// Struktura kategorii:
// 1. "Pytania z kolokwiów" — dosłowne pytania ze wszystkich archiwalnych kolokwiów i kartkówek
// 2. "Pytania od studentów" — kategoria na pytania zaproponowane przez studentów (do uzupełnienia)
// 3. "Pytania autorskie" — 100 pytań opartych na wykładach, labach, algebrze i algorytmie QR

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
      { text: "rozwiązujemy drugi raz ten sam układ równań, otrzymujemy drugie rozwiązanie $\\hat{x}_1$ i obliczamy błąd $\\Delta = \\|\\hat{x}_2 - \\hat{x}_1\\|_2$.", isCorrect: false },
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
  // KATEGORIA 3: PYTANIA AUTORSKIE (100 pytań — intuicja, łączenie faktów, Kangur)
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
  }
];

