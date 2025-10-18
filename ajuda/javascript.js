    //Cotação de moedas do dia
    const USD = 4.87
    const EUR = 5.32
    const GBP = 6.08
    
    //Obtendo os elementos
    const form = document.querySelector("form")
    const amount = document.querySelector('input#amount')
    const currency = document.getElementById("currency")
    const footer = document.querySelector('footer')
    const description = document.querySelector('span#description')
    const convert = document.querySelector('h1#convert')


    //Manipulando o input amount para receber somente números.
    amount.addEventListener("input", () => {
    const hasCharactersRegex = /\D+/
    amount.value = amount.value.replace(hasCharactersRegex, "")
    })

    //Capturando o evento do submit no formulário
    form.onsubmit = (event) => {
        event.preventDefault()

        switch (currency.value){
            case "USD":
                convertCurrency(amount.value, USD, "US$")
                break
            case "EUR":
                convertCurrency(amount.value, EUR, "€")
                break
            case "GBP":
                convertCurrency(amount.value, GBP, "£")
        }
    }

    //Função para converter a moeda.
    function convertCurrency(amount, price, symbol){
        try{
            //Exibindo a cotação e resultado da moeda selecionada
            description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}` 
            let tot = price * amount
            tot = formatCurrencyBRL(tot).replace("R$","")
            convert.textContent = `${tot}`

            // Aplica a classe que exibe o footer para mostrar o resultado.
            footer.classList.add("show-result")
        } catch (error) {
            // Caso dê erro, remove a classe do footer
            console.log(error)
            footer.classList.remove("show-result")
            alert("Não foi possível converter. Tente novamente mais tarde.")
        }
    }

    //Formata a moeda em real brasileiro
    function formatCurrencyBRL(value) {
        return Number(value).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })
    }