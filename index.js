document.querySelector("button").addEventListener("click",fetchpokemon);

async function fetchpokemon(){
    try{
        const pokemonname=document.querySelector("input").value.toLowerCase();
        const response=await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonname}`);
        if(!response.ok)
        {
            throw new Error("Could not fetch resource");

        }
        const data=await response.json();
        document.querySelector("#pokeimage").src=data.sprites.front_default
    }
    catch(error){
         console.error(error);
    }
}