document.write("Bonjour tout le monde");
let nombre=10;
const PI=3.14;
console.log(nombre+" et la valeur de PI est: <br>"+PI)
document.write('<br>'+PI)

//Attribution de plusieur valuer à une valeur se fait avec les tableaux
const Capital=["Conakry","paris","Moscou","Dakar","Madrid"]
const val=[1,2,3,4,5]


document.write('<br>' +Capital[0])
document.write('<br>' +Capital[1])
document.write('<br>' +Capital[2])
document.write('<br>' +Capital[3])
document.write('<br>' +Capital[4])
 

const personne={
    Nom: "Haba",
    Prenom: "Alexis",
    age: 15
}
document.write("<br/>" +personne.Nom+" "+personne.Prenom+" Et je suis agé de :"+personne.age+"ans")

if(personne.Nom=="Haba"){
        document.write("<br>"+"Bienvenue Monsieur Alexis ")
}

else if(personne.Prenom="Alexis"){
    document.write("<br>","Bienvenue")
}
else{
    document.write("<br>  Vous n'avez pas accès")
}
//Les boucles
for(let i=0;i<=10;i++){
    document.write('<br/>'+i)
}