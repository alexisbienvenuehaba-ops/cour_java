//Creation de fonction

function dir_boujour(){
    document.write("Bonjour à tous")
}
dir_boujour();
function somme(a,b){
    document.write( a + b) 
}
somme(10,20)

function puissance(a,n){ 
    return a**n
}
document.write("<br>" +puissance(5 , 2) )