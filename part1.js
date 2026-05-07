console.log(getCalculation('area')('circle', 10));

console.log(typeof(getCalculation)); //getCalculation and calculate area is hoisted
console.log(typeof(calculateArea));
//console.log(typeof(calculatePerimeter)); //not hoisted


function calculateArea(shape, value){
    if(shape == "circle") return value**2*3.14;
    else if(shape == "square") return value**2;
    else return 0;
}

console.log(typeof(getCalculation));
console.log(typeof(calculateArea));
//console.log(typeof(calculatePerimeter));

const calculatePerimeter = function (shape, value){
    if(shape == "circle") return value*6.28;
    else if(shape == "square") return value*4;
    else return 0;
}

console.log(typeof(getCalculation));
console.log(typeof(calculateArea));
console.log(typeof(calculatePerimeter));

function getCalculation(type){
    if(type == "area") return calculateArea;
    else if(type == "perimeter") return calculatePerimeter;
    else return 0;
}

console.log(typeof(getCalculation));
console.log(typeof(calculateArea));
console.log(typeof(calculatePerimeter));

console.log(getCalculation('area')('circle', 10));