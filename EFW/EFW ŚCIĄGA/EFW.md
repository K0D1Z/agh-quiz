# Elementy Fizyki Współczesnej — kompletne, poprawione opracowanie

Przejrzałem Twoją notatkę oraz wszystkie trzy kolokwia (28.11.2024, 07.12.2023, 24.11.2022 + dodatkowe) i połączyłem to w jeden spójny dokument. Krótko o tym, co zmieniłem:

**Poprawione błędy merytoryczne** (notatki z wykładu, więc naturalne, że coś się wkradło):
- Promienie X powstają przy hamowaniu elektronów w **anodzie**, nie w katodzie
- Wzór na poziomy energetyczne atomu wodoru: $E_n=-E_0/n^2$ (brakowało kwadratu)
- Wzór Comptona dotyczy **zmiany** długości fali ($\Delta\lambda$), nie samej długości fali
- Energia kinetyczna w zjawisku fotoelektrycznym dotyczy **elektronu**, nie fotonu
- Jeden z czterech nieparzysto-nieparzystych nuklidów to $^{10}_{5}\text{B}$ (bor), nie $^{10}_{5}\text{Be}$ (Z=5 to bor!)
- Kropki kwantowe stosuje się w telewizorach **QLED**, nie plazmowych
- Kilka drobniejszych literówek i niejasności

**Dodane tematy**, których nie było w notatce, a pojawiają się w kolokwiach: promieniowanie tła (CMB), doświadczenie Sterna-Gerlacha, trendy energii jonizacji/promienia atomowego, metale alkaliczne i gazy szlachetne, nadprzewodnictwo I/II rodzaju, budowa reaktora jądrowego, dowód na nierównoległość momentu magnetycznego do pola B, przykład liczbowy rozpadu promieniotwórczego, wzory na studnię potencjału i barierę tunelową.

Wyjaśnienia trudniejszych pojęć są rozszerzone (oznaczone jako *"Intuicyjnie"*) — czytaj je, nawet jeśli formułę już znasz, bo egzaminatorzy pytają właśnie o **rozumienie**, nie tylko wzór.

---

## Spis treści
1. Kwantowa natura promieniowania
2. Dualizm korpuskularno-falowy
3. Model atomu wodoru Bohra
4. Mechanika kwantowa
5. Fizyka atomowa
6. Lasery
7. Wiązania chemiczne
8. Struktura krystaliczna ciał stałych
9. Przewodnictwo elektryczne ciał stałych i półprzewodniki
10. Budowa jądra atomowego

---

## 1. Kwantowa natura promieniowania

### 1.1 Kryzys fizyki klasycznej (koniec XIX w.)

Fizyka klasyczna (mechanika Newtona + elektrodynamika Maxwella) utknęła na trzech problemach:

- **Problem eteru.** Skoro światło to fala EM, to "w czym" się rozchodzi? Zakładano istnienie eteru — ośrodka wypełniającego całą przestrzeń. Nigdy go nie wykryto (m.in. eksperyment Michelsona-Morleya). **Rozwiązanie:** STW Einsteina (1905) — światło nie potrzebuje ośrodka, rozchodzi się w próżni ze stałą prędkością $c$.
- **Niezgodność elektrodynamiki z transformacją Galileusza** — równania Maxwella zmieniają postać przy ruchomym źródle fali, jeśli stosuje się klasyczne przekształcenia układu współrzędnych. **Rozwiązanie:** transformacja Lorentza.
- **Katastrofa w nadfiolecie** — klasyczny wzór na promieniowanie ciała doskonale czarnego (prawo Rayleigha-Jeansa) przewiduje nieskończoną moc promieniowania dla krótkich fal, co jest absurdalne fizycznie. **Rozwiązanie:** hipoteza kwantowa Plancka (patrz 1.5).

**Intuicyjnie:** to właśnie te trzy "dziury" w fizyce klasycznej dały początek dwóm filarom fizyki współczesnej — teorii względności i mechanice kwantowej.

### 1.2 Promieniowanie rentgenowskie (X)

Odkryte w 1895 r. przez Wilhelma Roentgena. Powstaje w lampie próżniowej: elektrony emitowane z rozgrzanego żarnika (katoda) są przyspieszane wysokim napięciem $U$ w stronę anody (tarczy/"targetu"), gdzie gwałtownie hamują.

Powstają dwa rodzaje widma:

1. **Widmo ciągłe (promieniowanie hamowania)** — elektron hamowany w polu elektrycznym jądra atomu anody oddaje część (dowolną) swojej energii jako foton. Ponieważ różne elektrony tracą różne części energii, powstaje ciągły rozkład.
2. **Widmo charakterystyczne (liniowe)** — elektron o odpowiednio dużej energii wybija elektron z wewnętrznej powłoki atomu anody. Powstałą lukę zapełnia elektron z wyższej powłoki, emitując foton o ściśle określonej (charakterystycznej dla pierwiastka) energii.

Minimalna długość fali widma ciągłego:
$$\lambda_{min} = \frac{hc}{eU}$$

**Skąd to się bierze?** Elektron przyspieszony napięciem $U$ ma energię $E_k=eU$. Maksymalna energia fotonu powstaje, gdy elektron odda **całą** tę energię w jednym zderzeniu: $h\nu_{max}=eU$. Ponieważ $E=hc/\lambda$, największej energii odpowiada najmniejsza długość fali.

**Definicje:**
- **Widmo liniowe** — pojedyncze, oddzielne linie; typowe dla rozrzedzonych gazów atomowych (widmo emitują tam pojedyncze, nieoddziałujące atomy).
- **Widmo ciągłe** — obejmuje ciągły zakres częstotliwości; emitowane przez ciała stałe, ciecze i właśnie zjawisko hamowania elektronów.

### 1.3 Odkrycie elektronu — doświadczenie Thomsona

J.J. Thomson (1897) badał promienie katodowe w lampie próżniowej z **prostopadłymi polami E i B** działającymi na odcinku długości $l$, obserwując miejsce trafienia wiązki na ekranie fluorescencyjnym.

Metoda pomiaru stosunku ładunku do masy $q/m$:
1. Dobiera się $E$ i $B$ tak, by siły się zrównoważyły i wiązka leciała prosto (**selektor prędkości**): $qE=qv_0B \Rightarrow v_0=E/B$.
2. Wyłącza się pole $B$ — samo pole $E$ odchyla teraz elektrony o kąt $\theta$.

$$\frac{q}{m} = \frac{v_0^2\tan\theta}{El} = \frac{E\tan\theta}{B^2l}$$

gdzie: $q$ — ładunek, $m$ — masa, $v_0$ — prędkość przed wejściem w pole, $\theta$ — kąt odchylenia toru, $E$ — natężenie pola elektrycznego, $B$ — indukcja magnetyczna, $l$ — długość odcinka w polu.

Thomson wykazał, że promienie katodowe to strumień ujemnie naładowanych cząstek o masie dużo mniejszej niż atom wodoru — tak odkryto elektron. (To inne doświadczenie niż to Rutherforda opisane w sekcji 10 — tam cząstki α odbijały się od jąder atomów, co doprowadziło do odkrycia jądra atomowego, a nie elektronu).

### 1.4 Promieniowanie termiczne i ciało doskonale czarne

- Każde ciało o temperaturze powyżej 0 K emituje promieniowanie termiczne.
- Rozkład tego promieniowania (dla ciała doskonale czarnego) zależy praktycznie **tylko od temperatury**.
- Wraz ze wzrostem temperatury: rośnie **moc** promieniowania, a maksimum widma przesuwa się w stronę **krótszych fal** (barwa żarzącego się ciała zmienia się: czerwona → pomarańczowa → żółta → biała → niebieskawa, w miarę wzrostu T).

**Ciało doskonale czarne** — ciało pochłaniające całe padające na nie promieniowanie, niezależnie od długości fali.

**Spektralna zdolność emisyjna** $S(\lambda)$: emitowana moc na jednostkę powierzchni na jednostkowy przedział długości fali.

### 1.5 Katastrofa w nadfiolecie i hipoteza kwantowa Plancka

Klasyczna **teoria Rayleigha-Jeansa** dawała:
$$S(\lambda) = \frac{2\pi c k_B T}{\lambda^4}$$
(gdzie $k_B$ to stała Boltzmanna — uważaj, żeby nie pomylić jej z liczbą falową $k$ używaną w mechanice kwantowej, sekcja 4!). Wzór ten **rozbiega się** do nieskończoności przy $\lambda\to0$ — to właśnie "katastrofa w nadfiolecie".

**Hipoteza kwantowania Plancka (1900):** każdy oscylator harmoniczny może mieć wyłącznie energię spełniającą warunek:
$$E = nh\nu, \quad n=0,1,2,3,\dots$$

- Energia takich układów jest **skwantowana** — "przeskakuje" po poziomach, a nie zmienia się w sposób ciągły.
- Nie widzimy tej ziarnistości na co dzień, bo $\Delta E/E$ jest astronomicznie małe dla makroskopowych układów.
- $h = 6{,}626\times10^{-34}\ \text{J}\cdot\text{s}$ — stała Plancka.

Pełny wzór Plancka na promieniowanie ciała doskonale czarnego (dla porównania z Rayleighem-Jeansem):
$$S(\lambda,T) = \frac{2\pi hc^2}{\lambda^5}\cdot\frac{1}{e^{hc/(\lambda k_BT)}-1}$$

Dla dużych $\lambda$ wzór ten upraszcza się właśnie do wzoru Rayleigha-Jeansa, ale dla małych $\lambda$ czynnik wykładniczy w mianowniku "gasi" rozbieżność — stąd brak katastrofy.

**Intuicyjnie:** klasyczna fizyka zakładała, że energia to jak woda — można jej mieć dowolnie mało. Planck powiedział: nie, energia przychodzi "paczkami" (kwantami) o wielkości $h\nu$ — jak monety, których nie da się podzielić na mniejsze części.

**Przykład (Słońce):** wysokoenergetyczne fotony γ powstałe we wnętrzu Słońca tracą energię, rozpraszając się na elektronach (rozpraszanie Comptona — patrz 2.4). Docierając do powierzchni, rozgrzewają ją do ok. 5500 K, dając widmo bardzo zbliżone do ciała doskonale czarnego (Słońce nie jest nim idealnie, bo skład jego powierzchni nie jest jednorodny).

### 1.6 Prawo Stefana-Boltzmanna i prawo Wiena

**Całkowita zdolność emisyjna** (moc promieniowania na jednostkę powierzchni, po scałkowaniu po wszystkich długościach fal):
$$R_T = \sigma T^4$$
gdzie $\sigma = 5{,}67\times10^{-8}\ \frac{\text{W}}{\text{m}^2\text{K}^4}$ — stała Stefana-Boltzmanna.

**Prawo przesunięć Wiena** (długość fali odpowiadająca maksimum promieniowania):
$$\lambda_{max} = \frac{b}{T}, \qquad b = 2898\ \mu\text{m}\cdot\text{K}$$

### 1.7 Kosmiczne promieniowanie tła (CMB) — temat spoza notatki, ale pojawia się na kolokwium

**Pytanie z kolokwium: "Jakie jest źródło kosmicznego promieniowania tła i kiedy powstało?"**

Cały Wszechświat jest wypełniony niemal izotropowym promieniowaniem termicznym o temperaturze ok. **2,725 K** — to relikt Wielkiego Wybuchu.

- **Skąd się wzięło?** Ok. 380 000 lat po Wielkim Wybuchu (era zwana **rekombinacją**) Wszechświat ochłodził się na tyle (do ok. 3000 K), że elektrony i protony mogły połączyć się w neutralne atomy wodoru. Wcześniej gorąca plazma (swobodne elektrony i jądra) rozpraszała fotony na każdym kroku — Wszechświat był "nieprzezroczysty". Po rekombinacji fotony przestały oddziaływać z materią (**odsprzężenie**) i od tamtej pory swobodnie podróżują przez przestrzeń.
- Wraz z rozszerzaniem się Wszechświata te fotony uległy **poczerwienieniu** — z promieniowania widzialnego/podczerwonego (T≈3000K) stały się mikrofalami (T≈2,73K dzisiaj).
- **Charakterystyka:** niemal idealne widmo ciała doskonale czarnego, prawie izotropowe (jednakowe we wszystkich kierunkach), z bardzo małymi (rzędu 1 na 100 000) anizotropiami — to właśnie one są "zalążkami", z których uformowały się galaktyki.
- Odkryte przypadkowo w 1965 r. przez Penziasa i Wilsona.

---

## 2. Dualizm korpuskularno-falowy

### 2.1 Cztery zjawiska dowodzące dualizmu — usystematyzowane

To pytanie pojawia się na **każdym** kolokwium, więc uporządkujmy je porządnie:

| Zjawisko | Co dowodzi |
|---|---|
| **Zjawisko fotoelektryczne** | światło (fala) zachowuje się jak cząstka |
| **Efekt Comptona** | światło (fala) zachowuje się jak cząstka (ma pęd!) |
| **Dyfrakcja cząstek** (np. elektronów) | materia (cząstka) zachowuje się jak fala |
| **Interferencja cząstek** | materia (cząstka) zachowuje się jak fala |

- Jeśli trzeba omówić **jedno, w którym fala elektromagnetyczna zachowuje się jak cząstka** → wybierz zjawisko fotoelektryczne albo efekt Comptona (2.3 lub 2.4).
- Jeśli trzeba omówić **jedno, w którym cząstka materialna zachowuje się jak fala** → wybierz dyfrakcję elektronów: doświadczenie Davissona-Germera (1927) — wiązka elektronów odbita od kryształu niklu dała obraz dyfrakcyjny identyczny z tym, jaki dawałaby fala o długości $\lambda=h/p$. To bezpośredni dowód na falową naturę materii.

### 2.2 Fale materii de Broglie'a

Z każdą cząstką materialną związana jest fala o długości:
$$\lambda = \frac{h}{p}$$

- Aby zaobserwować falową naturę materii, na drodze cząstki musi stanąć przeszkoda (np. szczelina) o rozmiarach porównywalnych z $\lambda$.
- Fale obiektów makroskopowych są **absurdalnie małe** — dlatego nigdy nie widzimy dyfrakcji piłki czy samochodu.

**Przykład liczbowy (żeby to poczuć):** człowiek o masie 70 kg idący z prędkością 1 m/s ma:
$$\lambda = \frac{6{,}63\times10^{-34}}{70\times1} \approx 9{,}5\times10^{-36}\ \text{m}$$
To jest $10^{25}$ razy mniejsze niż średnica atomu! Nie ma i nigdy nie będzie szczeliny na tyle małej, by to zaobserwować. Dla porównania — elektron o niskiej energii ma $\lambda$ rzędu $10^{-10}$ m (rozmiar atomowy) — dlatego jego falową naturę **da się** zaobserwować (np. na sieci krystalicznej, gdzie odległości między atomami są właśnie tego rzędu).

### 2.3 Zjawisko fotoelektryczne

Światło padające na powierzchnię metalu wybija z niej elektrony (fotoelektrony).

- Światło rozchodzi się "porcjami" energii (fotonami): $E=h\nu$.
- **Równanie Einsteina** (poprawka — w oryginalnej notatce błędnie napisano "energia kinetyczna fotonu", a chodzi o **elektron**):
$$E_k = h\nu - W$$
gdzie $W$ to **praca wyjścia** (minimalna energia potrzebna, by elektron opuścił powierzchnię metalu).

- **Częstotliwość graniczna** $\nu_0=W/h$ — poniżej niej zjawisko w ogóle nie zachodzi, niezależnie od natężenia światła.

Trzy fakty, których fizyka klasyczna (falowa) nie potrafiła wytłumaczyć, a teoria fotonowa — tak:

1. **$E_{k,max}$ nie zależy od natężenia światła** — bo zmiana natężenia zmienia tylko *liczbę* fotonów (strumień), a nie energię pojedynczego fotonu.
2. **Istnieje częstotliwość graniczna** $\nu_0$ — bo pojedynczy foton musi mieć energię wystarczającą na pokonanie pracy wyjścia; dużo słabych fotonów się nie "sumuje".
3. **Brak opóźnienia w czasie**, nawet przy bardzo słabym świetle — jeden foton wybija jeden elektron natychmiast, energia nie musi się "ładować" jak w modelu falowym.

**Intuicyjnie:** to trochę jak płacenie za bilet monetami zamiast strumieniem wody. Nieważne, jak silny strumień wody puścisz — jeśli monety (fotony) są za małe (niska częstotliwość), i tak nie kupisz biletu. A jeśli monety są odpowiednio duże, jedna wystarczy — natychmiast.

### 2.4 Efekt Comptona

Rozpraszanie fotonów (zwykle rentgenowskich/gamma) na (praktycznie) swobodnych elektronach, połączone ze **zmianą** długości fali fotonu.

**Poprawka:** oryginalny wzór dotyczy *zmiany* długości fali, nie samej długości:
$$\Delta\lambda = \lambda' - \lambda = \frac{h}{m_0c}(1-\cos\theta)$$
gdzie $\theta$ to kąt rozproszenia fotonu względem pierwotnego kierunku.

- $\lambda_C = \dfrac{h}{m_0c} \approx 0{,}0243\ \text{Å}$ — tzw. komptonowska długość fali, stała, niezależna od $\lambda$ padającego fotonu.
- Foton jest traktowany jak **relatywistyczna cząstka** o pędzie $p=h/\lambda$ i masie spoczynkowej równej zero.
- W procesie rozpraszania muszą być spełnione zasady zachowania energii i pędu (dokładnie tak samo, jak przy zderzeniu dwóch bilardowych kul).
- Efekt jest istotny dla fotonów wysokoenergetycznych (porównywalnych z energią spoczynkową elektronu, 511 keV).

**Dlaczego to dowód na "cząstkowość" światła?** Bo tylko traktując foton jako cząstkę z realnym pędem $p=h/\lambda$ można poprawnie policzyć kąty i energie po zderzeniu — czysto falowy opis światła nie przewiduje w ogóle zmiany długości fali przy rozproszeniu.

### 2.5 Kreacja i anihilacja par cząstka-antycząstka

Jeśli wysokoenergetyczny foton zderzy się z jądrem atomowym, mogą powstać dwie nowe cząstki: elektron i pozyton (**kreacja par**).

- Pozyton ma tę samą masę co elektron, ale przeciwny ładunek i moment magnetyczny (to antycząstka elektronu).
- Graniczna energia fotonu: $h\nu_0 = 2m_0c^2 = 1{,}022\ \text{MeV}$ (dwukrotność energii spoczynkowej elektronu — bo trzeba "stworzyć" dwie masy).
- **Dlaczego musi to zajść w polu jądra atomowego?** Sam foton nie może w próżni zamienić się w parę e⁻e⁺ — nie dałoby się jednocześnie zachować energii i pędu. Potrzebny jest ciężki "partner" (jądro), który przejmie nadwyżkę pędu, sam pochłaniając (dzięki dużej masie) znikomo mało energii.
- Proces odwrotny: **anihilacja** — elektron i pozyton zderzają się i znikają, produkując 2 (lub 3) fotony. Zastosowanie: **PET** (pozytonowa tomografia emisyjna) w medycynie.

---

## 3. Model atomu wodoru Bohra

### 3.1 Postulaty Bohra

1. Elektron krąży po orbitach kołowych wokół jądra, utrzymywany siłą Coulomba (klasyczna mechanika opisuje sam ruch po orbicie).
2. Dozwolone są tylko orbity, dla których **moment pędu jest skwantowany**: $L=mvr=n\hbar$ ($n=1,2,3,\dots$). Na tych orbitach ("stanach stacjonarnych") elektron **nie traci energii** przez promieniowanie — mimo że klasycznie przyspieszający ładunek powinien promieniować.
3. Emisja lub absorpcja promieniowania zachodzi **wyłącznie** przy przejściu elektronu między orbitami, z energią fotonu równą różnicy energii poziomów:
$$\Delta E = E_1 - E_2 = h\nu$$

### 3.2 Promienie orbit i poziomy energetyczne

Z warunku, że siłą dośrodkową jest siła Coulomba:
$$\frac{1}{4\pi\epsilon_0}\frac{e^2}{r^2} = \frac{mv^2}{r}$$
w połączeniu z kwantowaniem momentu pędu, otrzymujemy:

$$r_n = a_0n^2, \qquad a_0 = 0{,}53\times10^{-10}\ \text{m (promień Bohra)}$$

**Poprawka (brakujący kwadrat w oryginalnej notatce):**
$$E_n = -\frac{e^2}{8\pi\epsilon_0 r_n} = -\frac{E_0}{n^2}, \qquad E_0 = 13{,}6\ \text{eV}$$

Energia jest **ujemna** — bo elektron jest związany z jądrem (trzeba dostarczyć energię, by go "uwolnić" do $E=0$ przy $n\to\infty$).

### 3.3 Widma emisyjne i absorpcyjne

- **Widmo absorpcyjne** — powstaje, gdy substancja pochłania fotony tylko o określonych długościach fal, zdolnych wzbudzić atom/cząsteczkę do stanu dozwolonego przez mechanikę kwantową.
- **Widmo emisyjne** — powstaje, gdy wzbudzone elektrony (atomy, cząstki) samoistnie przechodzą do stanu o niższej energii, emitując kwant promieniowania o energii równej różnicy poziomów.

Model Bohra świetnie tłumaczy widmo emisyjne wodoru (serie Lymana, Balmera, Paschena — to przejścia na, odpowiednio, $n=1$, $n=2$, $n=3$).

### 3.4 Ograniczenia modelu Bohra

- Działa **tylko** dla atomów jednoelektronowych (H, He⁺, Li²⁺...).
- Ma drobne niezgodności — w rzeczywistości jądro i elektron krążą wokół wspólnego środka masy (potrzebna jest tzw. masa zredukowana).
- **NIE** tłumaczy natężeń linii spektralnych.
- **NIE** tłumaczy rozszczepienia linii pod wpływem pola elektrycznego (efekt Starka) i magnetycznego (efekt Zeemana, sekcja 5.6).
- **NIE** tłumaczy mechanizmu wiązań chemicznych.

Te ograniczenia usuwa dopiero pełna mechanika kwantowa (sekcja 4-5).

---

## 4. Mechanika kwantowa

### 4.1 Równanie Schrödingera zależne od czasu

$$i\hbar\frac{\partial \Psi(x,t)}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi(x,t)}{\partial x^2} + V\Psi(x,t)$$

gdzie:
- $i$ — jednostka urojona
- $\Psi(x,t)$ — funkcja falowa (zespolona funkcja położenia i czasu)
- $\hbar = h/2\pi$ — stała Plancka zredukowana
- $m$ — masa cząstki
- $V$ — energia potencjalna

W 3D (z operatorem Laplace'a $\nabla^2$):
$$i\hbar\frac{\partial \Psi}{\partial t} = -\frac{\hbar^2}{2m}\left(\frac{\partial^2\Psi}{\partial x^2}+\frac{\partial^2\Psi}{\partial y^2}+\frac{\partial^2\Psi}{\partial z^2}\right) + V\Psi = -\frac{\hbar^2}{2m}\nabla^2\Psi + V\Psi$$

**Intuicyjnie:** to jest kwantowy odpowiednik II zasady dynamiki Newtona — nie mówi nam, gdzie *jest* cząstka, tylko jak **ewoluuje w czasie funkcja falowa**, z której (biorąc $|\Psi|^2$) dostajemy *prawdopodobieństwo* znalezienia cząstki w danym miejscu.

### 4.2 Równanie Schrödingera niezależne od czasu

Gdy potencjał nie zależy od czasu, $V=V(x)$, stosujemy metodę **separacji zmiennych**: $\Psi(x,t)=\psi(x)f(t)$. Po podstawieniu do równania zależnego od czasu i podzieleniu obu stron:

$$i\hbar\frac{1}{f(t)}\frac{df}{dt} = -\frac{\hbar^2}{2m}\frac{1}{\psi(x)}\frac{d^2\psi}{dx^2} + V(x) = E$$

Lewa strona zależy tylko od $t$, prawa tylko od $x$ — więc obie muszą być równe tej samej stałej, którą interpretujemy jako **energię cząstki** $E$.

**Kiedy stosować to równanie?** Zawsze, gdy potencjał $V$ **nie zależy od czasu** — to bezpośrednia odpowiedź na częste pytanie testowe.

Część czasowa: $f(t) = e^{-i\omega t}$, gdzie $\omega=E/\hbar$.

Równanie niezależne od czasu (postać, którą trzeba umieć zapisać):
$$-\frac{\hbar^2}{2m}\frac{d^2\psi(x)}{dx^2} + V(x)\psi(x) = E\psi(x)$$

Pełne rozwiązanie: $\Psi(x,t)=\psi(x)e^{-i\omega t}$. Nazywamy to **stanem stacjonarnym**, bo gęstość prawdopodobieństwa $|\Psi|^2=|\psi(x)|^2$ **nie zależy od czasu** (moduł $e^{-i\omega t}$ zawsze wynosi 1).

### 4.3 Warunki na poprawną funkcję falową

Funkcja $\Psi$ musi:
1. Być **wszędzie skończona** — inaczej mielibyśmy nieskończone prawdopodobieństwo.
2. Być **jednowartościowa** — prawdopodobieństwo musi być jednoznaczne (nie może w jednym punkcie mieć dwóch różnych wartości).
3. Mieć **ciągłe** $\Psi$ oraz $\partial\Psi/\partial x$ (dla skończonych potencjałów) — potrzebne, żeby $\partial^2\Psi/\partial x^2$ było jednoznaczne (występuje w równaniu Schrödingera).
4. Dążyć do zera w nieskończoności: $\lim_{x\to\pm\infty}\Psi(x)=0$ — inaczej nie dałoby się jej znormalizować (żeby całkowite prawdopodobieństwo wynosiło 1).

### 4.4 Pakiet falowy

Fala skupiona w ograniczonym obszarze przestrzeni. Swobodny pakiet falowy to superpozycja (złożenie) wielu płaskich fal harmonicznych o różnych częstotliwościach/pędach. To właśnie tak reprezentuje się w mechanice kwantowej **zlokalizowaną** cząstkę (a nie rozciągniętą w nieskończoność falę płaską).

### 4.5 Zasada nieoznaczoności Heisenberga

$$\Delta p_x \Delta x \geq \frac{\hbar}{2} \qquad \Delta E \Delta t \geq \frac{\hbar}{2}$$

- Nie można jednocześnie, z dowolną dokładnością, zmierzyć pędu i położenia cząstki.
- To jest **ograniczenie fizyczne** (wynikające z natury świata), a nie niedoskonałość przyrządów pomiarowych — nie da się go obejść żadną lepszą aparaturą.
- Nie dotyczy różnych składowych — np. $p_x$ i $y$ można zmierzyć jednocześnie z dowolną dokładnością.

**Intuicyjnie:** wyobraź sobie bardzo krótki dźwiękowy "klik". Taki krótki impuls **z definicji** nie ma dobrze określonej wysokości dźwięku (zawiera mieszankę wielu częstotliwości) — żeby usłyszeć czysty ton (dobrze określoną częstotliwość), dźwięk musi trwać długo (wiele okresów). To matematyczna własność fal (transformata Fouriera), a skoro materia ma naturę falową (de Broglie), ten sam kompromis dotyczy pędu i położenia cząstki. To nie kwestia "słabego mikrofonu" — to natura fal jako takich.

### 4.6 Cząstka swobodna

Dla $V=0$ równanie niezależne od czasu przybiera postać oscylatora harmonicznego:
$$\frac{d^2\psi(x)}{dx^2} + k^2\psi(x) = 0, \qquad k^2 = \frac{2mE}{\hbar^2}$$

Rozwiązanie:
$$\psi(x) = Ae^{ikx} + Be^{-ikx}$$

Z uwzględnieniem czasu:
$$\Psi(x,t) = Ae^{i(kx-\omega t)} + Be^{-i(kx-\omega t)}$$

To superpozycja fali biegnącej w prawo i w lewo. Tu $k$ (liczba falowa) wiąże się z pędem: $p=\hbar k$.

### 4.7 Nieskończona studnia potencjału

Cząstka **nie może** znaleźć się poza studnią ($\Psi=0$ tam, bo wymagałoby to nieskończonej energii). Wewnątrz studni ($V=0$) obowiązuje to samo równanie co dla cząstki swobodnej, ale z **warunkami brzegowymi**: $\psi(0)=0$ i $\psi(L)=0$ (dla studni o szerokości $L$).

To wymusza kwantowanie wektora falowego: $k_n = \dfrac{n\pi}{L}$, a stąd (wzór, którego brakowało w oryginalnej notatce):

$$\boxed{E_n = \frac{n^2\pi^2\hbar^2}{2mL^2} = \frac{n^2h^2}{8mL^2}}$$

**Intuicyjnie:** to dokładnie jak fala stojąca na naciągniętej strunie gitary zamocowanej na obu końcach — mogą powstać tylko takie fale, które "pasują" całkowitą liczbę półokresów na długości struny. Tu dzieje się dokładnie to samo, tylko z falą prawdopodobieństwa zamiast fali mechanicznej.

**Kropka kwantowa** — obszar przestrzeni ograniczony w 3 wymiarach barierami potencjału, w którym uwięziona jest cząstka o długości fali porównywalnej z rozmiarem kropki. To fizyczna realizacja studni potencjału. **Poprawka:** kropki kwantowe stosuje się w telewizorach **QLED** (nie plazmowych — to zupełnie inna technologia oparta na zjonizowanym gazie).

### 4.8 Bariera potencjału i zjawisko tunelowe

**Bariera potencjału** — obszar, w którym energia potencjalna cząstki jest większa niż w otoczeniu. Klasycznie cząstka o energii $E<V_0$ nigdy nie przejdzie przez taką barierę. Mechanika kwantowa przewiduje jednak niezerowe prawdopodobieństwo **przejścia** ("przetunelowania") — nazywamy to **zjawiskiem tunelowym**.

Dla szerokiej bariery ($\kappa L \gg 1$) współczynnik transmisji wynosi w przybliżeniu:
$$T \approx 16\frac{E}{V_0}\left(1-\frac{E}{V_0}\right)e^{-2\kappa L}, \qquad \kappa = \sqrt{\frac{2m(V_0-E)}{\hbar^2}}$$

Kluczowy wniosek: prawdopodobieństwo tunelowania **maleje wykładniczo** wraz z szerokością bariery $L$ i z pierwiastkiem z "deficytu energii" $(V_0-E)$ — im grubsza/wyższa bariera względem energii cząstki, tym trudniej przez nią przeniknąć; im lżejsza cząstka, tym łatwiej.

**Intuicyjnie:** wyobraź sobie piłkę rzuconą na wzgórze zbyt słabo, by je przejść — klasycznie zawsze się cofnie. Cząstka kwantowa ma jednak niezerową szansę "przeciec" na drugą stronę, mimo że formalnie nie ma na to energii — jak duch przechodzący przez ścianę, tylko że nie zawsze mu się to uda, a prawdopodobieństwo sukcesu zależy od grubości "ściany".

**Zastosowania (gdzie obserwujemy tunelowanie):**
- **Rozpad promieniotwórczy α** — cząstka α tuneluje przez barierę kulombowską, wydostając się z jądra.
- **Fuzja termojądrowa** — jądra muszą przetunelować przez wzajemne odpychanie kulombowskie, by móc się połączyć (dzieje się to np. we wnętrzu gwiazd).
- **Mikroskopy tunelowe (STM)** — obrazują powierzchnię, wykorzystując ogromną czułość prądu tunelowego na odległość od próbki.
- **Upływ prądu w układach VLSI** — przez coraz cieńsze warstwy izolatora (np. tlenku krzemu) w miniaturyzowanych tranzystorach.
- **Złącze Josephsona w nadprzewodnikach** — pary Coopera tunelują przez cienką barierę izolacyjną między dwoma nadprzewodnikami (podstawa SQUID-ów i elektroniki nadprzewodnikowej).
- **Przewodzenie prądu przez przewody aluminiowe** — mimo naturalnej, izolującej warstewki tlenku glinu na powierzchni, elektrony tunelują przez nią, umożliwiając kontakt elektryczny.

---

## 5. Fizyka atomowa

### 5.1 Liczby kwantowe w atomie wodoru

| Liczba kwantowa | Symbol | Co określa | Dozwolone wartości |
|---|---|---|---|
| główna | $n$ | energię elektronu (w atomie H) | $n=1,2,3,\dots$ |
| orbitalna (poboczna) | $l$ | wielkość orbitalnego momentu pędu $L=\hbar\sqrt{l(l+1)}$ | $l=0,1,\dots,n-1$ |
| magnetyczna | $m_l$ | orientację wektora $L$ względem osi z: $L_z=m_l\hbar$ | $m_l=-l,\dots,0,\dots,l$ |
| spinowa | $s$ | wewnętrzny moment pędu (spin): $S=\hbar\sqrt{s(s+1)}$ | dla elektronu zawsze $s=1/2$ |
| magnetyczna spinowa | $m_s$ | orientację spinu: $S_z=m_s\hbar$ | $m_s=\pm1/2$ |

**Notacja powłok:** liczbie $l=0,1,2,3$ odpowiadają litery $s,p,d,f$ (stąd zapisy typu "2p", "1s" — pierwsza cyfra to $n$, litera to $l$).

### 5.2 Powłoki, podpowłoki i degeneracja poziomów

**Degeneracja** — ile różnych funkcji falowych odpowiada temu samemu poziomowi energii (przy braku pola magnetycznego). Liczba możliwych stanów dla danego $n$ (czynnik 2, bo uwzględniamy spin):

$$2\sum_{l=0}^{n-1}(2l+1) = 2n^2$$

**Przykład (z kolokwium):** ile elektronów maksymalnie zmieści się w 4. powłoce ($n=4$)?
$$2\times4^2 = 32$$

Równanie Schrödingera dla atomu wodoru rozwiązuje się przez separację zmiennych sferycznych:
$$\Psi_{nlm_l}(r,\theta,\phi) = R_{nl}(r)Y_{lm_l}(\theta,\phi)$$

**Ważna pułapka egzaminacyjna:** dla **czystego atomu wodoru** energia zależy **tylko** od $n$ (jest to tzw. "przypadkowa" degeneracja, specyficzna dla potencjału kulombowskiego $\propto 1/r$) — stwierdzenie "energia elektronu zależy od $n$, $l$ i $m_l$" jest więc **fałszywe** dla wodoru! (W atomach wieloelektronowych energia zależy też od $l$, bo elektrony wewnętrzne ekranują ładunek jądra inaczej dla różnych orbitali).

Za to prawdziwe jest: rozkład gęstości prawdopodobieństwa dla elektronów typu $s$ ($l=0$) jest **sferycznie symetryczny**, a im wyższe $n$, tym elektron przebywa (średnio) **dalej** od jądra.

**Uwaga o gęstości prawdopodobieństwa przy jądrze:** dla orbitali $s$ gęstość prawdopodobieństwa $|\psi|^2$ jest maksymalna właśnie **w jądrze** ($r=0$) — nie zeruje się tam! (To, co zeruje się przy $r\to0$, to *radialny* rozkład prawdopodobieństwa $4\pi r^2|\psi|^2$, przez czynnik geometryczny $r^2$ — ale sama gęstość $|\psi(0)|^2\neq0$). Właśnie dlatego możliwy jest **wychwyt elektronu** przez jądro (sekcja 10.5) — gdyby gęstość prawdopodobieństwa w jądrze rzeczywiście wynosiła zero, to zjawisko w ogóle nie mogłoby zachodzić.

### 5.3 Zakaz Pauliego

W atomie żadne dwa elektrony nie mogą mieć **tego samego zestawu** czterech liczb kwantowych $n,l,m_l,m_s$.

- Obowiązuje dla elektronów i wszystkich **fermionów** (cząstek o połówkowym spinie).
- **Nie** obowiązuje **bozonów** (cząstek o spinie całkowitym, np. fotonów).

**Atomy wieloelektronowe:** dodając elektrony do atomu, zapełniamy najniższe dostępne stany, respektując zakaz Pauliego. Elektrony o tej samej liczbie $l$ w obrębie powłoki tworzą podpowłoki. Elektrony o dużym $l$ przebywają statystycznie dalej od jądra.

### 5.4 Spin elektronu

Elektron posiada **wewnętrzny** moment pędu — spin — niezwiązany z jego ruchem orbitalnym. Jest skwantowany i może przyjąć tylko jedną z **dwóch** orientacji ($m_s=\pm1/2$).

Spinowi towarzyszy **spinowy moment magnetyczny**:
$$\vec{\mu}_s = -g_s\frac{e}{2m_e}\vec{S}, \qquad g_s\approx2$$

Wartość momentu magnetycznego elektronu z tabeli (sekcja 10.2): $1{,}00116\ \mu_B$ (w jednostkach magnetonu Bohra) — niemal dokładnie 1, co odpowiada właśnie czynnikowi $g_s\approx2$.

### 5.5 Doświadczenie Sterna-Gerlacha — temat spoza notatki, częsty na kolokwium

Wiązka atomów srebra (Ag) przepuszczona przez **niejednorodne** pole magnetyczne rozszczepia się na **dwie** oddzielne wiązki (a nie na ciągłą, rozmytą plamę, jak przewidywałaby fizyka klasyczna dla przypadkowo zorientowanych momentów magnetycznych).

- Atom srebra ma jeden niesparowany elektron walencyjny w orbitalu $5s$ ($l=0$ — brak orbitalnego momentu pędu!).
- Skoro rozszczepienie jednak zachodzi (i to na dokładnie **dwie** wiązki), musi pochodzić od czegoś innego niż orbitalny moment pędu — od **spinu** ($m_s=\pm1/2$, dwie możliwości).
- **Dlaczego akurat parzysta liczba wiązek jest tak ważna?** Orbitalny moment pędu (całkowite $l$) zawsze daje **nieparzystą** liczbę podpoziomów ($2l+1$). Otrzymanie **dwóch** wiązek jest więc możliwe tylko dzięki spinowi (połówkowemu) — to bezpośredni, jednoznaczny dowód na istnienie spinu elektronu.
- Rozszczepienie obserwuje się **wyłącznie w polu niejednorodnym** — tylko gradient pola $B$ daje niezerową siłę netto działającą na dipol magnetyczny ($F_z\propto\partial B/\partial z$); w polu jednorodnym dipol odczułby tylko moment skręcający, bez wypadkowej siły przesuwającej tor.

### 5.6 Efekt Zeemana

W polu magnetycznym poziomy energetyczne atomu ulegają **rozszczepieniu** (znika degeneracja ze względu na $m_l$).

- **Orbitalny moment magnetyczny:** $\vec{\mu}_L = -\dfrac{e}{2m_e}\vec{L}$
- **Energia potencjalna w polu B:** $V_B = +\mu_Bm_lB$

Np. poziom $2p$ ($l=1$, więc $m_l=-1,0,+1$) rozszczepia się na 3 podpoziomy w obecności pola B, podczas gdy poziom $1s$ ($l=0$, tylko $m_l=0$) się nie rozszczepia. Przejścia $2p\to1s$ dają w polu magnetycznym **3 linie widmowe** zamiast jednej — to tzw. **normalny efekt Zeemana**. Odległości między rozszczepionymi poziomami są niewielkie.

Efekt ten ujawnia **strukturę subtelną** widma (zamiast jednej linii widać kilka) i jest bezpośrednim dowodem na kwantowanie kierunku momentu pędu w przestrzeni.

### 5.7 Dowód: moment magnetyczny nigdy nie jest równoległy do zewnętrznego pola B

To pytanie egzaminacyjne wymaga formalnego dowodu, nie tylko intuicji. Oto on:

Wielkość wektora momentu pędu wynosi $|\vec L|=\hbar\sqrt{l(l+1)}$, natomiast jego maksymalny możliwy rzut na oś z (kierunek pola B) to $L_z^{max}=l\hbar$ (bo $|m_l|\leq l$).

Ponieważ dla każdego $l>0$:
$$l < \sqrt{l(l+1)}$$
(bo $l^2 < l^2+l$), otrzymujemy:
$$L_z^{max} = l\hbar < \hbar\sqrt{l(l+1)} = |\vec{L}|$$

Czyli **nawet w najbardziej "wyrównanym" stanie** ($m_l=l$) rzut momentu pędu na oś pola jest ściśle mniejszy niż jego całkowita długość. Wektor $\vec{L}$ nigdy więc nie może wskazywać dokładnie wzdłuż osi z — zawsze pozostaje jakaś składowa poprzeczna. Ponieważ moment magnetyczny jest proporcjonalny do $\vec{L}$ (lub $\vec{S}$ dla spinu, identyczny argument z $s(s+1)$ zamiast $s$), moment magnetyczny **również nigdy nie jest równoległy** do zewnętrznego pola B.

**Obraz uzupełniający:** składowe $L_x,L_y$ nie są jednocześnie dobrze określone z $L_z$ (nie komutują) — dlatego wektor $\vec L$ efektywnie **precesuje** wokół osi z (precesja Larmora), zamiast nieruchomo w niej "stać".

### 5.8 Atomy wieloelektronowe — energia jonizacji i promień atomowy — temat spoza notatki

**Jak zmieniają się w układzie okresowym wraz ze wzrostem liczby atomowej Z?**

- **Promień atomowy:**
  - **W okresie (wzdłuż wiersza), maleje** — rosnący ładunek jądra silniej przyciąga elektrony walencyjne znajdujące się na tej samej powłoce.
  - **W grupie (w dół kolumny), rośnie** — dochodzą kolejne powłoki elektronowe, coraz dalsze od jądra.

- **Energia jonizacji** (energia potrzebna do oderwania elektronu):
  - **W okresie, rośnie** — silniej związane elektrony (rosnący efektywny ładunek jądra).
  - **W grupie, maleje** — elektron walencyjny jest coraz dalej od jądra i coraz lepiej ekranowany.

**Skrajne przypadki (kluczowe dla zrozumienia całej reguły):**
- **Gazy szlachetne** mają **najwyższą** energię jonizacji w swoim okresie — mają całkowicie zapełnioną powłokę walencyjną (bardzo stabilną konfigurację), więc oderwanie elektronu jest energetycznie bardzo niekorzystne.
- **Metale alkaliczne** mają **najniższą** energię jonizacji — pojedynczy elektron na powłoce walencyjnej jest słabo związany (silnie ekranowany przez elektrony rdzenia), więc łatwo go oderwać.

### 5.9 Metale alkaliczne i gazy szlachetne — temat spoza notatki

**Metale alkaliczne** (grupa 1: Li, Na, K, Rb, Cs, Fr):
- Konfiguracja elektronowa: zamknięty rdzeń + **jeden** elektron na powłoce walencyjnej ($ns^1$).
- Niska energia jonizacji → łatwo oddają ten elektron → wysoka reaktywność chemiczna, chętnie tworzą jony $+1$.
- Dobre przewodniki, miękkie metale, stosunkowo niska temperatura topnienia.

**Gazy szlachetne** (grupa 18: He, Ne, Ar, Kr, Xe, Rn):
- Konfiguracja elektronowa: **całkowicie zapełniona** powłoka walencyjna (oktet, a dla He — dublet).
- Bardzo wysoka energia jonizacji → praktycznie brak reaktywności chemicznej (stąd "szlachetne").
- Występują jako gazy jednoatomowe — między atomami działają tylko bardzo słabe siły van der Waalsa (sekcja 7.4) → wyjątkowo niskie temperatury wrzenia/topnienia.

---

## 6. Lasery

### 6.1 Oddziaływanie światła z atomami

| Proces | Opis | Częstość |
|---|---|---|
| **Emisja spontaniczna** | wzbudzony elektron samorzutnie wraca na niższy poziom, emitując foton | $AN_2$ |
| **Absorpcja wymuszona** | elektron przechodzi na wyższy poziom pod wpływem fotonu inicjującego | $B_{12}N_1u(\nu)$ |
| **Emisja wymuszona** | foton inicjujący "zmusza" wzbudzony elektron do przejścia w dół, emitując **drugi**, identyczny foton | $B_{21}N_2u(\nu)$ |

($N_1,N_2$ — liczba atomów odpowiednio w stanie $E_1,E_2$; $u(\nu)$ — gęstość energii padającego promieniowania; $A,B_{12},B_{21}$ — współczynniki Einsteina).

Kluczowe fakty:
- Jeśli możliwa jest emisja spontaniczna, to musi też występować emisja wymuszona.
- Prawdopodobieństwa emisji wymuszonej i absorpcji są **takie same**.
- Częstość emisji spontanicznej jest zwykle dużo większa niż wymuszonej.
- Fotony z emisji spontanicznej **nie są spójne** (przypadkowe fazy) — z emisji wymuszonej **są spójne** (ta sama faza co foton wymuszający — to właśnie stąd bierze się spójność światła laserowego).

### 6.2 Cechy światła laserowego

Laser jest źródłem światła:
- **spójnego** (koherentnego)
- o **równoległym** biegu promieni
- **monochromatycznego** (jedna długość fali)
- **spolaryzowanego** liniowo
- dającego się **zogniskować** w plamce o rozmiarach rzędu $\lambda$

### 6.3 Zasada działania lasera — dlaczego potrzebne są minimum 3 poziomy?

Schemat 3-poziomowy:
$$E_3\ (\text{krótkożyciowy}) \xrightarrow{\text{szybki spadek}} E_2\ (\text{metastabilny, długożyciowy}) \xrightarrow{\text{przejście laserujące}} E_1\ (\text{stan podstawowy})$$

- Układ pompujący wznosi elektrony z $E_1$ na $E_3$.
- Elektron szybko (samorzutnie) opada z $E_3$ na **metastabilny** $E_2$ o relatywnie długim czasie życia — tu następuje "gromadzenie się" elektronów.
- Foton wymusza emisję elektronu z $E_2$ na $E_1$ — oba fotony (wymuszający i wymuszony) rozchodzą się dalej w ośrodku czynnym.
- Fotony odbijają się od luster, wymuszając lawinowo kolejne emisje.
- Konieczna jest **inwersja obsadzeń** ($N_2>N_1$), zapewniana przez układ pompujący.
- Ok. 1% fotonów wychodzi z wnęki przez lustro półprzezroczyste — to właśnie wiązka lasera.

**Dlaczego dwa poziomy to za mało?** Gdyby pompowanie i emisja laserowa zachodziły na **tym samym** przejściu ($E_1\leftrightarrow E_2$), to — skoro prawdopodobieństwa absorpcji i emisji wymuszonej są identyczne — populacje $N_1$ i $N_2$ co najwyżej by się **wyrównały** ($N_1=N_2$), nigdy nie odwróciły ($N_2>N_1$). Gdy tylko $N_2$ zbliża się do $N_1$, dalsze pompowanie jest "zjadane" przez rosnącą emisję wymuszoną z powrotem w dół. Trzeci poziom rozwiązuje ten problem: pompowanie ($E_1\to E_3$) i akcja laserowa ($E_2\to E_1$) to **dwa różne** przejścia (o różnej energii fotonu), więc pompowanie może trwać niezależnie od tego, co dzieje się na przejściu laserującym — inwersja obsadzeń staje się osiągalna.

### 6.4 Zastosowania laserów

- ultraprecyzyjny druk 3D
- medycyna (np. korekcja wad wzroku — chirurgia refrakcyjna)
- dokładne mikroskopy
- optyczne nośniki danych (CD/DVD/Blu-ray)
- pomiar odległości (dalmierze laserowe)
- cięcie i spawanie laserem w przemyśle

---

## 7. Wiązania chemiczne

### 7.1 Powstawanie cząsteczek

Gdy atomy zbliżają się do siebie, oddziałują na siebie jądra atomowe i chmury elektronowe — obecne jest oddziaływanie elektrostatyczne, zarówno przyciągające, jak i odpychające. Energia potencjalna oddziaływania:
$$V(r) = \frac{A}{r^n} - \frac{B}{r^m}, \qquad n>m$$

Minimum $V(r)$ powstaje w odległości równowagowej — to właśnie ta odległość definiuje typową długość wiązania w cząsteczce.

### 7.2 Wiązanie jonowe

Powstaje, gdy różnica elektroujemności $\Delta E > 1{,}7$. Polega na oddziaływaniu elektrostatycznym między różnoimiennymi jonami, powstającymi wskutek przeniesienia elektronów z atomu mniej elektroujemnego do atomu bardziej elektroujemnego (oba "dążą" do trwałej konfiguracji gazu szlachetnego).

### 7.3 Wiązanie kowalencyjne

- Istotą jest istnienie pary elektronów **współdzielonej** w porównywalnym stopniu przez oba atomy.
- Stan z nieparzystą (antysymetryczną) funkcją falową ma **wyższą** energię — elektron ma małe prawdopodobieństwo przebywania między jądrami, gdzie potencjał jest silnie wiążący.
- W miarę zbliżania atomów ($R$ maleje): energia najpierw spada (przyciąganie kulombowskie), potem gwałtownie rośnie (zakaz Pauliego nie pozwala elektronom "wejść w siebie").
- Minimum energii dla cząsteczki H₂ przy $R\approx1{,}1\times10^{-10}$ m.

### 7.4 Wiązania van der Waalsa

Mają charakter elektrostatyczny, ale dotyczą oddziaływań między **niepolarnymi** cząsteczkami (np. CH₄, Cl₂) lub między niewiążącymi się atomami gazów szlachetnych. Powstają na skutek wzajemnego (chwilowego) oddziaływania jąder i elektronów — nawet w "niepolarnej" cząsteczce w danej chwili mogą powstać przypadkowe, chwilowe dipole indukujące dipole w sąsiedniej cząsteczce.

### 7.5 Wiązanie wodorowe

- Oddziaływanie międzycząsteczkowe między atomem wodoru o cząstkowym ładunku dodatnim ($\delta^+$) a wolną parą elektronową silnie elektroujemnego atomu (N, O, F) o małym promieniu atomowym.
- Zazwyczaj słabe (znacznie słabsze niż wiązania jonowe czy kowalencyjne).
- W ciekłej wodzie każda cząsteczka może związać się z 4 innymi — to właśnie odpowiada za nadzwyczaj wysoką temperaturę wrzenia wody (jak na tak małą cząsteczkę).
- Obecne w strukturze białek (w tym DNA — wiązania wodorowe łączą komplementarne zasady azotowe w podwójnej helisie).

---

## 8. Struktura krystaliczna ciał stałych

### 8.1 Ciała amorficzne i krystaliczne

- **Ciała amorficzne** — brak porządku dalekiego zasięgu w ułożeniu atomów, jest tylko porządek lokalny (bliskiego zasięgu), podobnie jak w cieczy. Przykłady: szkło, większość polimerów.
- **Ciała krystaliczne** — atomy tworzą regularną sieć krystaliczną (istnieje 7 układów krystalograficznych: regularny, tetragonalny, rombowy, heksagonalny, trójskośny, jednoskośny, trygonalny — w 3D dających łącznie 14 typów sieci Bravais).
- **Monokryształ** — materiał będący w całości jednym kryształem, bez znaczących skaz strukturalnych.
- **Polikryształ** — ciało stałe będące zlepkiem wielu monokryształów (tzw. ziaren/domen krystalicznych).
- Strukturę krystaliczną bada się metodą **krystalografii rentgenowskiej** (dyfrakcja promieni X na sieci krystalicznej).

### 8.2 Cztery rodzaje kryształów (ze względu na wiązania)

| Typ kryształu | Rodzaj wiązania | Cechy | Przykłady |
|---|---|---|---|
| **Molekularny** | słabe wiązania van der Waalsa | podatne na odkształcenia, niska temp. topnienia | lód, stały CO₂ (suchy lód), zestalone gazy szlachetne |
| **Jonowy** | wiązanie jonowe (elektrostatyczne, niekierunkowe) | gęsto upakowane, twarde, wysoka temp. topnienia, przezroczyste, absorbują UV | NaCl, CsCl |
| **Atomowy (kowalentny)** | wiązanie kowalencyjne, kierunkowe | brak swobodnych elektronów → słabo przewodzą prąd i ciepło, bardzo twarde | diament, krzem (Si) |
| **Metaliczny** | "gaz elektronowy" (elektrony walencyjne wspólne dla wszystkich jonów) | dobre przewodniki, nieprzezroczyste | miedź, żelazo, sód, aluminium |

*(Uwaga terminologiczna: jeśli pytanie brzmi "wymień **trzy** rodzaje wiązań atomowych w ciałach stałych" — chodzi zwykle o trzy "silne", pierwotne wiązania budujące sieć krystaliczną wprost: jonowe, kowalencyjne, metaliczne — w odróżnieniu od "wtórnych", słabszych oddziaływań van der Waalsa/wodorowych, które wiążą już gotowe cząsteczki w kryształ molekularny.)*

---

## 9. Przewodnictwo elektryczne ciał stałych i półprzewodniki

### 9.1 Model Drudego — skąd bierze się dobre przewodnictwo metali

Metale mają dużą koncentrację elektronów walencyjnych, słabo związanych z jądrem i poruszających się swobodnie (chaotycznie, tym szybciej, im wyższa temperatura). Przyłożone pole elektryczne "nakłada się" na ten chaotyczny ruch, dając niewielki, ale wypadkowy, uporządkowany przepływ ładunku — czyli prąd elektryczny.

### 9.2 Teoria pasmowa

- **Pasma energetyczne** — ciągłe przedziały energii dozwolone dla elektronów w ciele stałym.
- **Przerwy energetyczne** — obszary energii zabronione dla elektronów.

**Skąd biorą się pasma?** Gdy dwa atomy zbliżają się do siebie, funkcje falowe ich elektronów walencyjnych zaczynają się nakładać — funkcja dwuelektronowa staje się kombinacją liniową funkcji jednoelektronowych, przy czym stan symetryczny ma niższą energię niż antysymetryczny. Gdy zbliżamy do siebie $N$ atomów (rzędu $10^{23}$ w kryształku), każdy pojedynczy poziom energetyczny "rozszczepia się" na $N$ bardzo blisko siebie leżących poziomów — praktycznie ciągłe pasmo.

### 9.3 Przewodniki, półprzewodniki, izolatory

- **W metalu** pasmo przewodnictwa i pasmo walencyjne **nakładają się** (lub pasmo przewodnictwa jest częściowo zapełnione) — elektrony mogą swobodnie poruszać się nawet pod wpływem bardzo słabego zewnętrznego pola → dobre przewodnictwo.
- **W półprzewodnikach i izolatorach** elektrony walencyjne są związane wiązaniami kowalencyjnymi, poziom Fermiego leży **wewnątrz przerwy energetycznej**, która utrudnia (półprzewodnik, wąska przerwa) lub praktycznie uniemożliwia (izolator, szeroka przerwa) przewodzenie w niskiej temperaturze.

### 9.4 Półprzewodniki samoistne i domieszkowane

**Półprzewodniki samoistne** — czyste pierwiastki z grupy IV (C, Si, Ge, Sn) lub związki grup III-V (GaN, InN). Mają strukturę diamentu — 4 elektrony walencyjne tworzą wiązania kowalencyjne, dające (w podwyższonej temperaturze) słabe przewodnictwo.

**Półprzewodniki domieszkowane** — zawierają domieszkę pierwiastka z sąsiedniej grupy:
- **typu n** — domieszka z grupy V (np. **fosfor (P), arsen (As)**) ma 5 elektronów walencyjnych; 4 tworzą wiązania z krzemem, a 5-ty jest "nadmiarowy" (słabo związany, łatwo staje się elektronem swobodnym) → nośnikami większościowymi są **elektrony**.
- **typu p** — domieszka z grupy III (np. **gal (Ga), bor (B), ind (In)**) ma tylko 3 elektrony walencyjne — brakuje jednego do pełnego wiązania, powstaje "dziura" (brak elektronu, zachowujący się jak nośnik ładunku dodatniego) → nośnikami większościowymi są **dziury**.

*(Przykład: krzem domieszkowany fosforem → typ n; krzem domieszkowany galem → typ p.)*

### 9.5 Dlaczego przewodnictwo METALI maleje, a PÓŁPRZEWODNIKÓW rośnie z temperaturą?

To dwa **różne** zjawiska, które łatwo pomylić — a pojawiają się w różnych wersjach kolokwium jako osobne pytania:

**Metale — opór rośnie z temperaturą.** W metalu pasma nakładają się, więc liczba dostępnych nośników (elektronów swobodnych) jest ogromna i **praktycznie niezależna** od temperatury. Za to wraz ze wzrostem T rośnie amplitudа drgań termicznych jonów sieci krystalicznej (fononów) — elektrony zderzają się z drgającą siecią **częściej**, co utrudnia im przepływ. Dominuje więc spadek **ruchliwości** nośników → opór rośnie, przewodnictwo maleje.

**Półprzewodniki — przewodnictwo rośnie z temperaturą.** Przy $T=0$ K pasmo walencyjne jest całkowicie zapełnione, a pasmo przewodnictwa całkowicie puste — półprzewodnik zachowuje się jak izolator (brak swobodnych nośników). Wraz ze wzrostem T coraz więcej elektronów zyskuje dość energii cieplnej, by "przeskoczyć" przez przerwę energetyczną z pasma walencyjnego do pasma przewodnictwa (tworząc jednocześnie parę elektron-dziura). Liczba takich nośników rośnie w przybliżeniu **wykładniczo**: $n_i \propto T^{3/2}e^{-E_g/(2k_BT)}$. Ten efekt (lawinowo więcej nośników) zdecydowanie przeważa nad (mniejszym) spadkiem ruchliwości spowodowanym drganiami sieci — dlatego **netto** przewodnictwo rośnie z temperaturą.

**Intuicyjnie:** w metalu "droga" (liczba nośników) jest zawsze szeroko otwarta, zmienia się tylko, jak bardzo jest "zatłoczona" (rozpraszanie na drganiach sieci). W półprzewodniku sama "droga" (liczba nośników) otwiera się dopiero wraz ze wzrostem temperatury — i to dominuje.

### 9.6 Złącze p-n (dioda)

- **Złącze niespolaryzowane** — na granicy p-n zachodzi dyfuzja nośników większościowych; dziury z obszaru p rekombinują z elektronami z obszaru n, tworząc **warstwę zubożoną** (pozbawioną swobodnych nośników) — powstaje tam bariera potencjału.
- **Polaryzacja w kierunku przewodzenia** (+ do p, − do n) — warstwa zubożona **maleje**, nośniki mogą swobodnie płynąć przez złącze.
- **Polaryzacja w kierunku zaporowym** — nośniki są wciskane w głąb obszarów, warstwa zubożona **rośnie**; może płynąć jedynie znikomy prąd unoszenia (nośników mniejszościowych).

**Charakterystyka prądowo-napięciowa I(V)** (opisowo, skoro nie mogę tu narysować wykresu): opisuje ją równanie diody Shockleya
$$I = I_0\left(e^{\frac{eV}{k_BT}}-1\right)$$
- **Kierunek przewodzenia (V>0):** dla małych napięć prąd jest znikomy, po przekroczeniu napięcia progowego (ok. 0,6-0,7 V dla Si, ok. 0,3 V dla Ge) rośnie **gwałtownie, wykładniczo**.
- **Kierunek zaporowy (V<0):** płynie tylko bardzo mały, praktycznie stały prąd nasycenia $-I_0$ (rzędu nA-µA) — aż do napięcia przebicia, po którego przekroczeniu prąd gwałtownie rośnie (przebicie lawinowe/Zenera).

To daje charakterystyczny, silnie **niesymetryczny** kształt krzywej — dioda przewodzi praktycznie "w jedną stronę".

### 9.7 Tranzystor bipolarny

- To dwie diody p-n złączone "plecami" (np. n-p-n lub p-n-p).
- Środkowa warstwa (baza) jest bardzo cienka — dzięki temu prawie cały prąd wpadający do emitera "przeskakuje" bazę i wychodzi kolektorem, a niewielki prąd bazy potrafi sterować dużo większym prądem emiter-kolektor (stąd wzmocnienie sygnału).

### 9.8 Nadprzewodnictwo — temat spoza notatki, częsty na kolokwium

**Nadprzewodnictwo** — zjawisko, w którym pewne materiały poniżej **temperatury krytycznej** $T_c$ tracą **całkowicie** opór elektryczny i wypychają pole magnetyczne ze swojego wnętrza (**efekt Meissnera**).

**Nadprzewodniki I rodzaju:**
- Zwykle czyste metale (Al, Pb, Hg, Sn).
- Wykazują **całkowity** efekt Meissnera (pole magnetyczne w ogóle nie wnika do środka) aż do jednego, ostrego pola krytycznego $H_c$ — powyżej niego nadprzewodnictwo **gwałtownie zanika**.
- Jedno pole krytyczne, przejście skokowe.

**Nadprzewodniki II rodzaju:**
- Zwykle stopy/związki (np. NbTi, YBCO — nadprzewodniki wysokotemperaturowe).
- Mają **dwa** pola krytyczne, $H_{c1}$ i $H_{c2}$. Poniżej $H_{c1}$ zachowują się jak I rodzaju (pełny efekt Meissnera). Między $H_{c1}$ a $H_{c2}$ pole magnetyczne **częściowo** wnika w postaci pojedynczych, skwantowanych "wirów" (stan mieszany), ale materiał **wciąż jest nadprzewodzący** w skali makroskopowej (opór = 0).
- Wytrzymują dużo **wyższe** pola magnetyczne — dlatego to właśnie nadprzewodniki II rodzaju stosuje się do budowy silnych elektromagnesów (np. w rezonansie magnetycznym MRI, akceleratorach cząstek jak LHC).

---

## 10. Budowa jądra atomowego

### 10.1 Podstawowe pojęcia

- $Z$ — liczba atomowa (liczba protonów)
- $A$ — liczba masowa (liczba nukleonów = protony + neutrony)
- **Nuklid** — każde jądro o określonych $Z$ i $A$
- **Izotopy** — ta sama $Z$, różne $A$ (np. $^1$H, $^2$H, $^3$H)
- **Izotony** — ta sama liczba neutronów ($N=A-Z$)
- **Izobary** — ta sama $A$ (np. $^{14}_{6}$C i $^{14}_{7}$N)
- **Promień jądra:** $R=r_0\sqrt[3]{A}, \quad r_0=1{,}2\times10^{-15}\ \text{m}$

*(Kontekst historyczny: odkrycie samego jądra atomowego to zasługa doświadczenia Rutherforda (1909-1911, wykonanego przez Geigera i Marsdena) — wiązka cząstek α skierowana na cienką złotą folię. Większość cząstek przechodziła niemal bez odchylenia, ale niewielka część odbijała się pod bardzo dużymi kątami, a nawet wracała niemal w tę samą stronę, skąd przyleciała — to dowiodło, że cały dodatni ładunek i niemal cała masa atomu skupione są w bardzo małym, gęstym jądrze, a nie rozłożone równomiernie po atomie, jak zakładano wcześniej.)*

### 10.2 Porównanie protonu, neutronu i elektronu

| Cząstka | Symbol | Energia spoczynkowa [MeV] | Ładunek | Masa [u] | Spin | Moment magnet. |
|---|---|---|---|---|---|---|
| Proton | p | 938,272 | $+e$ | 1,0072765 | 1/2 | $2{,}79\ \mu_N$ |
| Neutron | n | 939,566 | 0 | 1,0086649 | 1/2 | $-1{,}91\ \mu_N$ |
| Elektron | e | 0,511 | $-e$ | $5{,}4858\times10^{-4}$ | 1/2 | $1{,}00116\ \mu_B$ |

**Notatki:**
- Dodatni znak momentu magnetycznego oznacza zwrot **zgodny** ze spinem, ujemny — **przeciwny**. Widać więc, że **proton** ma moment magnetyczny zgodny ze spinem, a **elektron i neutron** — przeciwny.
- **Jednostka jądrowego momentu magnetycznego (magneton jądrowy):** $\mu_N = \frac{1}{1836}\mu_B$ (poprawka — oryginalna notatka podawała 1/1823; poprawna wartość to stosunek mas $m_p/m_e\approx1836$).
- **Ważna dodatkowa uwaga (częsty błąd na kolokwium):** ponieważ magneton jądrowy jest ~1836 razy mniejszy od magnetonu Bohra, to mimo że proton ma "duży" moment magnetyczny wyrażony w jednostkach $\mu_N$ (2,79), w przeliczeniu na wspólne jednostki moment magnetyczny **elektronu jest ok. 650-700 razy większy** od momentu magnetycznego protonu — nie odwrotnie!
- Neutron jest elektrycznie obojętny, ale **ma** niezerowy moment magnetyczny — to dowód, że wewnątrz neutronu istnieje struktura naładowanych składników (kwarków).

### 10.3 Oddziaływanie jądrowe i energia wiązania

**Oddziaływanie silne** (jądrowe): krótkozasięgowe, niezależne od ładunku (działa tak samo między p-p, p-n, n-n).

**Energia wiązania jądra** — praca potrzebna do rozbicia jądra na osobne nukleony:
$$\Delta E = (m_{\text{produktów}} - m_{\text{jądra}})c^2$$
gdzie "produkty" to swobodne nukleony po rozbiciu jądra — ich łączna masa jest **większa** niż masa związanego jądra (różnica to właśnie "ubytek masy", zamieniony na energię wiązania przy powstawaniu jądra, zgodnie z $E=mc^2$).

### 10.4 Stabilność jąder

- Dla $A\leq40$: preferowane $N\approx Z$.
- Dla $A>40$: preferowane $N>Z$ — z powodu rosnącego odpychania kulombowskiego między protonami (im więcej protonów, tym korzystniej "rozcieńczyć" je dodatkowymi neutronami, które tylko przyciągają przez siłę silną, nie odpychają elektrycznie).
- Dla $Z>83$: brak w pełni stabilnych nuklidów (najcięższy praktycznie stabilny pierwiastek to **bizmut**, Z=83 — choć w 2003 r. odkryto, że $^{209}$Bi jest **bardzo słabo** promieniotwórczy, rozpada się α z okresem połowicznego rozpadu ok. $2\times10^{19}$ lat — dla celów kolokwium wciąż liczy się jako "stabilny").

**Zakaz Pauliego a parzystość jąder:**
- Większość trwałych nuklidów o parzystej $A$ ma **parzyste** $Z$ i $N$ (pary nukleonów o przeciwnych spinach są energetycznie korzystne).
- Istnieją tylko **4** stabilne nuklidy nieparzysto-nieparzyste (nieparzyste $Z$ i $N$): $^{2}_{1}\text{H}$, $^{6}_{3}\text{Li}$, $^{10}_{5}\text{B}$, $^{14}_{7}\text{N}$ (**poprawka** — w oryginalnej notatce błędnie zapisano $^{10}_5\text{Be}$; pierwiastek o Z=5 to **bor**, nie beryl).

### 10.5 Rozpady promieniotwórcze

| Rodzaj rozpadu | Co emituje jądro | Efekt |
|---|---|---|
| **α** | jądro helu-4 ($^4_2\text{He}$) | $Z\to Z-2$, $A\to A-4$ |
| **β⁻** | elektron + antyneutrino | $Z\to Z+1$, $A$ bez zmian (neutron → proton) |
| **β⁺** | pozyton + neutrino | $Z\to Z-1$, $A$ bez zmian (proton → neutron) |
| **wychwyt elektronu (EC)** | (jądro *pochłania* elektron) | proton + elektron → neutron + neutrino |
| **γ** | wysokoenergetyczny foton | $Z$, $A$ bez zmian — jądro w stanie wzbudzonym (np. po rozpadzie α) oddaje nadmiar energii |

Reguły:
- **Nuklidy z nadmiarem neutronów** rozpadają się przez $\beta^-$.
- **Nuklidy z niedoborem neutronów** rozpadają się przez $\beta^+$.
- **Ciężkie nuklidy** ulegają rozpadowi α albo rozszczepieniu.

**Dlaczego swobodny neutron jest niestabilny?** Masa neutronu (939,566 MeV) jest nieco **większa** niż masa protonu (938,272 MeV) — różnica energii (ok. 1,29 MeV) wystarcza, by swobodny neutron samorzutnie rozpadł się na proton + elektron + antyneutrino ($\beta^-$), z czasem połowicznego rozpadu ok. 10-15 minut. Odwrotnie być nie może — swobodny proton **jest stabilny** (nie ma nadwyżki masy/energii pozwalającej mu rozpaść się na neutron).

**Zdolności przenikania promieniowania (przydatne, by odrzucać błędne odpowiedzi testowe):**
- **α** — bardzo słabo przenikliwe: zatrzymuje je już kartka papieru lub kilka cm powietrza. **Nie** przenika przez folię aluminiową, a tym bardziej ołowianą.
- **β** — średnio przenikliwe: zatrzymuje je cienka (kilkumilimetrowa) płytka aluminium.
- **γ** — bardzo przenikliwe: potrzeba grubej warstwy ołowiu lub betonu, by je znacząco osłabić.

### 10.6 Prawo rozpadu promieniotwórczego — wzory i przykład liczbowy

$$N(t) = N_0e^{-\lambda t}$$

**Aktywność** (liczba rozpadów na jednostkę czasu), jednostka: **bekerel (Bq)**:
$$R(t) = \left|\frac{dN}{dt}\right| = \lambda N(t)$$

**Związek między stałą rozpadu a czasem połowicznego rozpadu** (wzór potrzebny do zadań, którego nie było w oryginalnej notatce):
$$t_{1/2} = \frac{\ln2}{\lambda}$$

**Przykład obliczeniowy** (dokładnie ten typ zadania pojawia się na każdym kolokwium!):

> *W próbce izotopu po czasie $t=10$ h rozpadowi uległo 68,5% początkowej liczby jąder. Znajdź $t_{1/2}$ oraz prawdopodobieństwo rozpadu pojedynczego jądra w ciągu 1 s ($\lambda$).*

**Rozwiązanie krok po kroku:**

1. Skoro rozpadło się 68,5%, to zostało $\dfrac{N(t)}{N_0}=1-0{,}685=0{,}315$ (31,5%).

2. Z prawa rozpadu: $0{,}315 = e^{-\lambda\cdot10\text{h}}$

3. Logarytmujemy: $\lambda = \dfrac{-\ln(0{,}315)}{10\text{ h}} = \dfrac{1{,}1552}{10\text{ h}} \approx 0{,}1155\ \text{h}^{-1}$

4. Przeliczamy na sekundy ($1\text{h}=3600\text{s}$): $\lambda \approx \dfrac{0{,}1155}{3600} \approx 3{,}21\times10^{-5}\ \text{s}^{-1}$

5. Czas połowicznego rozpadu: $t_{1/2}=\dfrac{\ln2}{\lambda}=\dfrac{0{,}693}{0{,}1155\ \text{h}^{-1}} \approx 6{,}0\ \text{h}$

**Wynik: $t_{1/2}\approx6$ godzin, $\lambda\approx3{,}21\times10^{-5}\ \text{s}^{-1}$.**

*(Ta sama metoda działa dla dowolnych liczb — jeśli na kolokwium pojawi się inny procent/czas, po prostu podstaw je w krokach 1-5.)*

### 10.7 Właściwości neutrin

- Bardzo słabo oddziałują z materią (praktycznie swobodnie przenikają przez całe planety).
- Nie działa na nie oddziaływanie silne.
- Są konieczne, by w rozpadzie β zachować zasadę zachowania **pędu** (i energii — bez neutrina widmo energii elektronu w rozpadzie β byłoby zawsze takie samo, a eksperymentalnie jest ciągłe, co historycznie było właśnie przesłanką do "wymyślenia" neutrina przez Pauliego).

### 10.8 Reakcje jądrowe i rozszczepienie

**Reakcje jądrowe** — bombardując jądro wysokoenergetycznymi cząstkami, można stworzyć jądro złożone, które następnie się rozpada:
- **transmutacja** — zamiana jednego pierwiastka w inny.
- **fotodezintegracja** — wzbudzenie jądra wysokoenergetycznym fotonem, prowadzące do rozpadu jądrowego.
- **wychwyt radiacyjny** — jądro wychwytuje neutron(y), formując nowe, cięższe jądro.

**Reakcje rozszczepienia:**
- Zachodzą dla bardzo ciężkich jąder (deformacja kształtu prowadzi do rozpadu na dwie części).
- Samoistne rozszczepienie jest bardzo rzadkie; zwykle jest **wymuszone** — najczęściej przez pochłonięcie neutronu.
- Produkty: dwa nowe, lżejsze jądra + swobodne neutrony + duża ilość energii.
- Możliwa **reakcja łańcuchowa** — uwolnione neutrony wywołują kolejne rozszczepienia.
- **Neutrony termiczne** (w równowadze termicznej z otoczeniem, o niskiej energii) dają **większe** prawdopodobieństwo wywołania rozszczepienia niż neutrony szybkie — bo dłużej "przebywają" w pobliżu jądra, mając większą szansę na wychwyt.
- Do podtrzymania reakcji łańcuchowej potrzebna jest minimalna **masa krytyczna** substancji rozszczepialnej.

*(Jak powstają pierwiastki cięższe od żelaza? Poprzez wychwyt neutronów w jądrze gwiazdy lub podczas wybuchu supernowej, po którym następuje rozpad β⁻.)*

### 10.9 Reaktor jądrowy — temat spoza notatki, częsty na kolokwium

**Podstawowe elementy reaktora jądrowego:**

- **Paliwo jądrowe** — najczęściej wzbogacony uran ($^{235}$U) lub pluton ($^{239}$Pu) — materiał rozszczepialny.
- **Moderator** — spowalnia szybkie neutrony powstałe w rozszczepieniu do prędkości termicznych (bardziej skutecznych w wywoływaniu kolejnych rozszczepień). Przykłady: woda, woda ciężka, grafit.
- **Pręty kontrolne (regulacyjne)** — pochłaniają nadmiar neutronów, pozwalając precyzyjnie kontrolować tempo reakcji. Materiały silnie absorbujące neutrony, np. bor, kadm, hafn.
- **Chłodziwo** — odbiera ciepło wytworzone w reakcji (często ta sama woda, co moderator).
- **Reflektor neutronów** — ogranicza ucieczkę neutronów poza rdzeń reaktora.
- **Osłona biologiczna** — gruba warstwa (np. beton, ołów) chroniąca otoczenie przed promieniowaniem.

**Zasada działania:** neutron zostaje pochłonięty przez jądro paliwa (np. $^{235}$U), tworząc niestabilne jądro złożone, które rozpada się na dwa lżejsze jądra + 2-3 nowe, szybkie neutrony + energię (~200 MeV na pojedyncze rozszczepienie). Moderator spowalnia te neutrony do prędkości termicznych, znacznie zwiększając prawdopodobieństwo wywołania **kolejnych** rozszczepień. Pręty kontrolne pochłaniają część neutronów tak, by reakcja była **samopodtrzymująca się, ale kontrolowana** (współczynnik mnożenia neutronów $k_{eff}=1$ — reaktor "krytyczny"), a nie eksplozywnie narastająca ($k>1$, jak w bombie). Ciepło z reakcji jest odbierane przez chłodziwo, wykorzystywane do wytworzenia pary wodnej, która napędza turbinę połączoną z generatorem prądu — dokładnie tak samo jak w konwencjonalnej elektrowni cieplnej, tylko źródłem ciepła jest rozszczepienie jądrowe zamiast spalania paliwa.

---

To wszystko, co znalazłem w Twojej notatce i we wszystkich trzech kolokwiach, poprawione i uzupełnione. Jeśli chcesz, mogę teraz:
- zrobić z tego **zestaw pytań testowych/fiszek** do samosprawdzenia,
- rozwinąć jeszcze głębiej dowolną sekcję (np. pełne wyprowadzenie promienia Bohra, więcej przykładów liczbowych),
- albo przygotować **skróconą "ściągę"** z samymi wzorami na ostatnią chwilę przed kolokwium.

Daj znać, w którą stronę iść dalej.