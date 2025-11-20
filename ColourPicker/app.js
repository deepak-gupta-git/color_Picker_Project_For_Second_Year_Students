//colorPicker
function changeColor(color){
    document.getElementById("display").style.backgroundColor = color;
}


// randomColorGenerator
function randomColourGenerator(){
    let randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
    document.getElementById("randomDisplay").style.backgroundColor = randomColor;
}

