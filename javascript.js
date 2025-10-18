/*
const botao = document.querySelector('#botao')

botao.addEventListener('click', () => {
    const valor = Number(document.querySelector('input#amount').value)

    const moeda = (document.querySelector('select#currency'))

    const result = (document.querySelector('footer#resultado'))

    const description = (document.querySelector('span#description'))

    const convert = (document.querySelector('h1#convert'))



    if (moeda.value == "USD") {
        description.textContent = "USD$ 1 = R$ 5,41"
        convert.textContent = (valor*5.41).toFixed(2) + " Reais"
    } else if (moeda.value == "EUR") {
        description.textContent = "EUR$ 1 = R$ 6,29"
        convert.textContent = (valor*6.29).toFixed(2) + " Reais"
    } else if (moeda.value == "GBP") {
        description.textContent = "GBP$ 1 = R$ 7,23"
        convert.textContent = (valor*7.23).toFixed(2) + " Reais"
    }

    result.style.display = 'block'  
})
*/

    const amount = document.querySelector('input#amount')
    const currency = document.querySelector('selector#currency')


    amount.addEventListener("input", () => {
    const hasCharactersRegex = /\D+/
    console.log(amount.value)
    amount.value = amount.value.replace(hasCharactersRegex, "")
    })