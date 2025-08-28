const imagens = [...document.getElementsByClassName("Imagen")]
imagens.forEach(imagen => {
    imagen.addEventListener("click",(evento)=>{
        const imagenSelecionada = evento.currentTarget
        if (imagenSelecionada.classList.contains("Aberta")){

            imagenSelecionada.classList.remove("Abrindo")
            imagenSelecionada.classList.remove("Aberta")
        }else{
            imagenSelecionada.classList.add("Abrindo")
            setTimeout(()=>{
                imagenSelecionada.classList.add("Aberta")
            },200)

        }
    })
});