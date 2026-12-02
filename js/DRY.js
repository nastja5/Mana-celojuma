function generateDescriptions(){
    const idElement = document.getElementById("allDiscriptions");

    const allDescriptions = [
    ["путь", "ссылка", "название места", "описание места"],
    ["путь", "ссылка", "название места", "описание места"],
    ["путь", "ссылка", "название места", "описание места"],
    ["путь", "ссылка", "название места", "описание места"],
    ["путь", "ссылка", "название места", "описание места"],
    ["путь", "ссылка", "название места", "описание места"]];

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
                        <a class = "avots" href="${description[1]}">istochnik</a>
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