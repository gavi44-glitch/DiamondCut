var index = 1;
slides(index);

function nextSlides(x){
    slides(index += x);
}

function currSlides(x){
    slides(index = x);
}

function slides(x){
    var slider = document.getElementsByClassName("slider");
    var dots = document.getElementsByClassName("dot");

    if(x > slider.length) index = 1;
    if(x < 1) index = slider.length;
    
    for(var i = 0; i < slider.length; i++){
        slider[i].style.display ="none";
    }

    for(var i = 0; i < dots.length; i++){
        dots[i].className = dots[i].className.replace(" active","");
    }

    slider[index-1].style.display = "block";  
    dots[index-1].className += " active";
}

var indexex = 0;
slidess();

function slidess() {
    var slider = document.getElementsByClassName("slider");
    var dots = document.getElementsByClassName("dot");
    for (var i = 0; i < slider.length; i++) {
        slider[i].style.display = "none";  
    }
    indexex++;
    if (indexex > slider.length) {indexex = 1;}    
    for (var i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    slider[indexex-1].style.display = "block";  
    dots[indexex-1].className += " active";
    setTimeout(slidess, 2500);
}



