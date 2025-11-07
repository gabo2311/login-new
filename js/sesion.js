const usuarios = [
    { user: 'kevinkenk2', password: '9929015' },
    { user: 'luis', password: '123' },  
];

function inicioSesion(){
    //prevenir el envio del formulario si se llama desde sumbit
    if(event)event.preventDefault();
    let usu = document.getElementById('usu').value;
    let pass = document.getElementById('pass').value;

    let verifica = !!usuarios.find
        (e =>e.user==usu && e.password==pass);

    if(verifica){
        alert("Sesion Iniciada");
        window.location.href="pages/inicio.html"
    }
    else{
        alert("ACCESO DENEGADO");
    }
}