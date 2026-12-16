# Federirano strojno učenje u web-pregledniku

## Opis projekta

Projekt je izrađen u sklopu diplomskog rada na Prirodoslovno-matematičkom fakultetu Sveučilišta u Zagrebu.

Cilj projekta je implementirati i demonstrirati federirano učenje u web-pregledniku korištenjem biblioteke TensorFlow.js. Više klijenata lokalno trenira model na različitim podskupovima MNIST skupa podataka, dok poslužitelj koordinira komunikacijske runde i agregira lokalne modele primjenom algoritma Federated Averaging (FedAvg).

## Funkcionalnosti

- Lokalno treniranje neuronske mreže u web-pregledniku.
- Agregacija lokalnih modela primjenom FedAvg algoritma.
- IID i non-IID particioniranje podataka.
- Konfiguriranje hiperparametara eksperimenta.
- Deterministička inicijalizacija globalnog modela.
- Automatsko izvršavanje komunikacijskih rundi.
- Evaluacija globalnog modela nakon svake komunikacijske runde.
- Mjerenje komunikacijskih troškova.
- Vizualizacija distribucije lokalnih podataka.
- Grafički prikaz eksperimentalnih rezultata.
- Izvoz rezultata eksperimenta u JSON formatu.

## Korištene tehnologije

- JavaScript
- React
- Vite
- Node.js
- Express.js
- TensorFlow.js
- Recharts
- REST API

## Arhitektura aplikacije

Projekt je podijeljen na tri glavna modula:

- `client/` – korisničko sučelje, priprema lokalnih podataka i lokalno treniranje modela u web-pregledniku.
- `server/` – inicijalizacija globalnog modela, koordinacija komunikacijskih rundi, agregacija lokalnih modela i evaluacija globalnog modela.
- `shared/` – zajednička arhitektura neuronske mreže, konfiguracijske konstante i pomoćne funkcije.

## Skup podataka

Za treniranje i evaluaciju modela koristi se MNIST skup podataka koji sadrži slike rukom pisanih znamenki od 0 do 9.

- Broj trening primjera: 55 000
- Broj testnih primjera: 10 000
- Dimenzije slike: 28 × 28 × 1
- Broj klasa: 10

Implementirana su dva načina particioniranja trening podataka:

- **IID:** podaci se nasumično raspoređuju među klijentima, pri čemu svaki klijent ima približno jednaku distribuciju klasa.
- **Non-IID:** podaci se sortiraju prema oznakama klasa i dijele na segmente (engl. shards) približno jednake veličine. Svakom klijentu nasumično se dodjeljuju dva segmenta.

## Arhitektura modela

Za klasifikaciju rukom pisanih znamenki koristi se konvolucijska neuronska mreža (CNN) koja se sastoji od sljedećih slojeva:

- Dva konvolucijska sloja.
- Dva MaxPooling sloja.
- Flatten sloj.
- Potpuno povezani skriveni sloj.
- Izlazni sloj sa softmax aktivacijskom funkcijom.

Za lokalno treniranje modela koristi se stohastički gradijentni spust (SGD), pri čemu se kao funkcija gubitka koristi categorical cross-entropy.

## Instalacija

Kloniranje repozitorija:

```bash
git clone https://github.com/jelenazaja/federated-learning.git
cd federated-learning
```

Instalacija ovisnosti poslužitelja:

```bash
cd server
npm ci
cp .env.example .env
```

Instalacija ovisnosti klijenta:

```bash
cd ../client
npm ci
cp .env.example .env
```

## Pokretanje aplikacije

Pokretanje poslužitelja iz direktorija `server`:

```bash
npm start
```

Pokretanje klijentske aplikacije iz direktorija `client` u zasebnom terminalu:

```bash
npm run dev
```

Korisničko sučelje dostupno je na adresi:

http://localhost:5173

Bazni URL REST API-ja: `http://localhost:3001/api`

Dostupnost poslužitelja moguće je provjeriti na adresi:
[http://localhost:3001/api/health](http://localhost:3001/api/health).

## Provođenje eksperimenta

1. Otvoriti stranicu Dashboard.
2. Odabrati distribuciju podataka i konfigurirati hiperparametre.
3. Inicijalizirati eksperiment.
4. Otvoriti stranice svih klijenata.
5. Inicijalizirati lokalne podatke svakog klijenta.
6. Pokrenuti lokalno treniranje na svim klijentima.
7. Pratiti napredak komunikacijskih rundi.
8. Na stranici Experiments pregledati grafičke prikaze rezultata.
9. Nakon završetka eksperimenta izvesti rezultate u JSON formatu.

## Parametri eksperimenta

| Parametar | Opis |
|---|---|
| Number of clients | Broj klijenata koji sudjeluju u federiranom učenju |
| Communication rounds | Broj komunikacijskih rundi |
| Local epochs | Broj lokalnih epoha po komunikacijskoj rundi |
| Batch size | Veličina mini-batcha |
| Learning rate | Stopa učenja |
| Scenario | IID ili non-IID distribucija podataka |
| Seed | Sjeme generatora pseudoslučajnih brojeva |

## Evaluacija i eksperimentalni rezultati

Tijekom eksperimenta prate se sljedeće metrike:

- Točnost globalnog modela na testnom skupu.
- Vrijednost funkcije gubitka globalnog modela.
- Lokalna točnost i funkcija gubitka tijekom treniranja.
- Trajanje lokalnog treniranja.
- Trajanje evaluacije globalnog modela.
- Količina podataka poslanih poslužitelju (upload).
- Količina podataka preuzetih s poslužitelja (download).
- Ukupni komunikacijski troškovi.

Komunikacijski troškovi mjere se na aplikacijskoj razini, na temelju veličine JSON sadržaja razmijenjenog tijekom prijenosa modela u završenim komunikacijskim rundama. U mjerenje nisu uključena HTTP zaglavlja, dodatni troškovi transportnih protokola ni zahtjevi za dohvaćanje statusa eksperimenta.

## Testiranje

Jedinični testovi pokreću se iz direktorija `server`:

```bash
npm test
```
