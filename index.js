let name = prompt("Digite o seu nome");
document.getElementById('textop').innerText = name;

let v = 0;
function modocor(){
    
    if(v==0){
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        v = 1;
    }
    else{
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        v = 0;
    }
}

function conta(){
    let n1, n2, result;   
        n1 = parseInt(document.getElementById("n1").value);
        n2 = parseInt(document.getElementById('n2').value);

        if(isNaN(n1) || isNaN(n2)){
            alert("Preencha as Caixas")
        }
        else{
        result = n1 + n2;
        document.getElementById('final').innerText=result;
        }
}