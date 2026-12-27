//exportar usando CommonJs

// function sum(a,b){
//     return a+b
// }

// function sub(a,b){
//     return a-b
// }

//método 1
// module.exports = {sum, sub}

//método 2
// module.exports = 
// {
//     sum(a,b){
//     return a+b
//     }, 
//     sub(a,b){
//     return a-b
//     }
// }

//exportar usando Modules


export function sum(a,b){
    return a+b
}

export function sub(a,b){
    return a-b
}

function potency (a,b){
    return a**b
}


function mult (a,b){
    return a*b
}

export {potency, mult}