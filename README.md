# SteamPoint

Kompletní statický vícestránkový web připravený pro Cloudflare Pages. Nepotřebuje databázi, instalaci balíčků ani build.

## Nejdřív uprav obsah

Veškerý měnitelný obsah je v jediném souboru:

**assets/js/content.js**

V horní části souboru najdeš stručný popis formátů. Na jednom místě lze upravit:

- Discord pozvánku v **site.discordUrl**,
- texty Homepage v **homepage**,
- kategorie Marketu v **productCategories**,
- produkty, ceny, obrázky a informace v **products**,
- kategorie souborů v **downloadCategories**,
- soubory, velikosti a externí odkazy v **downloads**.

Každá položka musí mít unikátní **id**. Hodnota **categoryId** musí přesně odpovídat **id** existující kategorie. Cena je číslo bez měny, například 349. Pro řazení souborů se používá číselné **sizeBytes**, návštěvníkům se zobrazuje **sizeLabel**.

## Obrázky

Ukázkové obrázky jsou ve složce **assets/images**. Vlastní obrázek zkopíruj do této složky a v **content.js** změň hodnotu **image**, například:

**image: "assets/images/muj-produkt.webp"**

Doporučený poměr stran náhledů je přibližně 800 × 540 px. Formáty SVG, WebP, PNG a JPG fungují bez dalších úprav.

Aktuální karta Downloads používá neutrální obrázek **assets/images/placeholder-download.svg**. Až bude připravený finální obrázek, stačí v položce **Coming Soon** změnit hodnotu **image**.

## Aktuální stav nabídky

- Market obsahuje jednu kategorii **Accounts** a nedostupný produkt **Steam Account**.
- Downloads obsahuje 18 herních kategorií a jednu nedostupnou kartu **Coming Soon**.
- Pole **available: false** deaktivuje otevření, nákup nebo stažení položky.
- Pro budoucí zveřejnění nastav **available: true** a doplň platnou cenu nebo **downloadUrl**.

## Nasazení na Cloudflare Pages

### Přímé nahrání

1. V Cloudflare otevři **Workers & Pages**.
2. Zvol **Create application → Get started → Drag and drop your files**.
3. Zadej název projektu a nahraj tuto složku nebo připravený ZIP archiv.
4. Zvol **Deploy site**.

Soubor **index.html** je už v kořeni, takže není potřeba nastavovat build command.

Pozor: projekt založený přes Direct Upload nelze později přepnout na Git integration. Pro automatické nasazování z Gitu by bylo potřeba založit nový Pages projekt.

### Nasazení z Git repozitáře

- Framework preset: **None**
- Build command: nechat prázdný
- Build output directory: **/** (kořen této složky)

## Důležité poznámky

- Košík se ukládá do LocalStorage prohlížeče.
- Checkout je záměrně demonstrační. Neprovádí skutečnou platbu ani nic neposílá na server.
- Pro reálný prodej je potřeba doplnit platební bránu, ověřování objednávek a bezpečné doručení souborů.
- Velké soubory se na Pages nenahrávají. Do **downloadUrl** vlož HTTPS odkaz na externí úložiště.
- Nedostupný obsah nemá aktivní nákupní ani download odkaz.
- SteamPoint používá vlastní logo a není spojený s platformou Steam.

## Stránky

- **index.html** – Homepage
- **market.html** – kategorie a produkty
- **product.html?id=...** – detail produktu
- **downloads.html** – vyhledávání, filtry a soubory
- **file.html?id=...** – detail souboru
- **cart.html** – košík
- **checkout.html** – demo objednávka
- **404.html** – chybová stránka
