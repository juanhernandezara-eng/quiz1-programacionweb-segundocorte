function consumirAPI() {
    var url = 'https://api.jikan.moe/v4/seasons/2011/all?sfw'

    fetch(url)
        .then(respuesta => respuesta.json())
        .then(data => poblarPersonajes(data.items))
}


function consumirAPIConID(mal_id) {
    var url = 'https://api.jikan.moe/v4/anime/' + mal_id

    fetch(url)
        .then(respuesta => respuesta.json())
        .then(data => poblarTablas(data.mal_id))
}
function tituloIngles(title_english) {
    var url = 'https://api.jikan.moe/v4/anime/' + title_english

    fetch(url)
        .then(respuesta => respuesta.json())
        .then(data => poblarTablas(data.mal_id))
}


function poblarTablas(mal_id, title_english, synopsis, year, images) {
    var tabla = document.getElementById('tablaPersonaje')
    var fila = crearElemento('tr')
    var celdaId = crearElementoTexto('td', mal_id)
    var celdaTitulo = crearElementoTexto('td', title_english)
    var celdaSynopsis = crearElementoTexto('td', synopsis)
    var celdaYear = crearElementoTexto('td', year)
    var celdaImagenes = crearElementoImagen(images, title_english)

    adicionarElementoAContenedor(celdaId, fila)
    adicionarElementoAContenedor(celdaTitulo, fila)
    adicionarElementoAContenedor(celdaSynopsis, fila)
    adicionarElementoAContenedor(celdaYear, fila)
    adicionarElementoAContenedor(celdaImagenes, fila)

    adicionarElementoAContenedor(fila, tabla)
    
}return consumirAnime()



