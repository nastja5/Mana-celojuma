function generateDescriptions(){
    const idElement = document.getElementById("allDiscriptions");

    const allDescriptions = [
    ["images/Yomiuri-Land.webp", "https://www.gltjp.com/en/article/item/11066/", "Yomiuri Land", "Tokijas lielākais atrakciju parks, kas atrodas gleznainajos pakalnos uz Tokijas un Kanagavas prefektūru robežas (apmēram 35–40 minūšu attālumā no centrālā Šindžuku rajona). Šī vieta ir mazāk pārpildīta ar ārzemju tūristiem un ļauj redzēt, kā pašiem japāņiem patīk atpūsties."],
    ["images/Nakameguro.jpg", "https://www.klook.com/activity/156086-meguro-all-you-can-eat-wagyu-shabu-shabu-let-us-naka-meguro-tokyo/", "Rootus Nakameguro", "Atšķirībā no gaļas bufetēm, šajā vietā uzsvars tiek likts uz līdzsvaru: daudz sezonālu zaļumu un dārzeņu, kas pasniegti kopā ar dažādiem gaļas veidiem (tostarp cūkgaļu, liellopu gaļu un wagyu — pasniegšanas formāts ir līdzīgs shabu-shabu / karstā katla ēdienam). Tā ir ērta vieta sātīgām pusdienām vai vakariņām pēc Nakameguro kafejnīcu un veikaliņu apskates."],
    ["images/Shibuya-Sky.webp", "https://www.gltjp.com/en/article/item/20381/", "Shibuya Sky", "Mūsdienu Šibujas augstceltne, kas simbolizē tieši virs lielākā dzelzceļa mezgla un slavenā krustojuma. Kompleksa galvenā atrakcija ir brīvdabas novērošanas klājs Shibuya Sky aptuveni 230 metru augstumā."],
    ["images/Shibuya-109.webp", "https://soranews24.com/2020/03/27/tokyos-iconic-shibuya-109-building-closes-temporarily-to-prevent-spread-of-coronavirus/", "Shibuya 109", "Desmit stāvi ar kompaktiem veikaliņiem, kuros var atrast aktuālu japāņu ielu un modernu apģērbu, aksesuārus, apavus un kosmētiku. Šajā vietā valda ļoti blīva, enerģiska 'meitenīga' un jauneklīga atmosfēra, kur mode mainās ātrāk, nekā jūs varat staigāt pa stāviem."],
    ["images/Shibuya-Parco.jpg", "https://www.timeout.com/tokyo/shopping/parco", "Shibuya Parco", "Standarta tirdzniecības centra vietā šajā daudzslāņainajā telpā atrodas laikmetīgās mākslas galerijas, konceptuālie veikali, tematiski veikali populārām anime un videospēlēm (tostarp Nintendo un Pokémon), un pagrabstāvā atrodas krāsainā gastronomiskā telpa Chaos Kitchen ar bāriem un ielu ēdienu."],
    ["images/Cat-Cafe.jpg", "https://www.klook.com/en-US/activity/190555-cat-cafe-mocha-in-shinjuku/", "Cat Cafe MOCHA Harajuku", "Viesi ienāk plašā telpā ar mīkstām sēdvietām, plauktiem, rotaļlietām un dzērienu automātiem, lai lasītu, strādātu ar klēpjdatoru vai mijiedarbotos ar kaķiem. Barošanas stundas notiek noteiktā laikā, kas ir īpaši iecienīts to vidū, kuri vēlas novērot mājdzīvnieku aktivitātes."],
    ["images/Fleg-Harajuku.png", "https://e.japanticket.com/shops/6739/products/12155/", "Fleg Harajuku", "Kompakta komerciāla ēka Harajuku sirdī, kurā zem viena jumta atrodas nelielas tematiskas telpas un pakalpojumi, tostarp populāri tūristu formāti mijiedarbībai ar neparastiem dzīvniekiem (piemēram, feneklapsām)."],
    ["images/Meiji-Jingu.jpg", "https://www.meijijingu.or.jp/en/whattosee/sanctuary/", "Meiji Jingu", "viens no Japānas šintoistu svētnīcu kompleksiem, kas ietver plašu meža teritoriju un atrodas pašā Tokijas — milzīgās metropoles — sirdī. Ieejot šajā teritorijā, jūs aizmirsīsiet par pilsētas kņadu un, baudot dabas zaļumu, ieraudzīsiet ainas, kas raksturīgas tradicionālajai Japānai. Meidzi Dzingū ir atvērts katru dienu, taču darba laiks mainās atkarībā no gadalaika."],
    ["images/cafe-capyba.avif.avif", "https://cappiness.jp/ru?gad_source=1&gad_campaignid=24187480064&gclid=CjwKCAiAoL_YBhAnEiwADSU8EtC0OOlzvr9QujHsANqyWlHcBgtfjCaDX7xSfZPa4LxZcIHqLbuNRBoCjHsQAvD_BwE", "Cafe capyba", "Formāts ir veidots ap nesteidzīgu novērošanu un mijiedarbību ar šīm draudzīgajām kapibarām mājīgā, viesmīlīgā atmosfērā. Pēc trokšņainajiem Šibujas un Haradžuku rajoniem šis ir pavisam cits pilsētas ritms - lokālāks un relaksētāks."]];

    let descriptions_code = ``;
    let reversedel = 0;
    for(const description of allDescriptions){
        let reversed = "";
        reversedel = 1 - reversedel;
        if(reversedel == 1){
            reversed = "classreversed"
        }
        descriptions_code += `
                <section class="description1 ${reversed}">
                    <div>
                        <img class = "pictureDescrip" src ="${description[0]}">
                        <a class = "avots" href="${description[1]}">More&nbsp;about&nbsp;place</a>
                    </div>
                    <div>
                        <h2 class ="TitleNamePlace">${description[2]}</h2>
                        <p>
                            ${description[3]}
                        </p>
                    </div>
                </section>`
    }

    idElement.innerHTML = descriptions_code;

}