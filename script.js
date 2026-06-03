
function enviarWhats(e){
e.preventDefault();
const nome=document.getElementById('nome').value;
const msg=document.getElementById('msg').value;
const texto=`Olá, meu nome é ${nome}. ${msg}`;
window.open(`https://wa.me/5524988338395?text=${encodeURIComponent(texto)}`,'_blank');
}
