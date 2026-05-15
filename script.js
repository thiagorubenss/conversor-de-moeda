
function converter(){

    let input = document.querySelector("#inpnum")
    let res = document.querySelector("#res")

    let valor = Number(input.value)

    if(input.value === "" || valor <= 0) {
        alert("Digite um valor válido")
        return
    }
    
    let dolar = valor / 5.01

    res.innerHTML = `
    <p>Convertendo R$ ${valor.toFixed(2)}</p>
    <p>O valor em dólar é US$ ${dolar.toFixed(2)}</p>
    `
}