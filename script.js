//variables
const input = document.getElementById("search-input");
const btn = document.getElementById("search-button");
// battle stats
const hp = document.getElementById("hp");
const atk = document.getElementById("attack");
const def = document.getElementById("defense");
const spAtk = document.getElementById("special-attack");
const spDef = document.getElementById("special-defense");
const spd = document.getElementById("speed");
//other stats
const pokeId = document.getElementById('pokemon-id');
const pokeName = document.getElementById('pokemon-name');
const icon = document.getElementById('icon'); //sprites in the API doc; has "front_default"and "back_default"
const pokeTypes = document.getElementById('types');
const pokeHeight = document.getElementById('height');
const pokeWeight = document.getElementById('weight');
//API link
const pokeData = "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/";

// async to get data list
const usePokedex = async() => {
    try{
        const resp = await fetch(`${pokeData}${input.value.toLowerCase()}`);
        const data = await resp.json();
        const {
            name,
            id,
            height,
            weight,
            sprites,
            stats,
            types
        } = data;
        //first screen data
        pokeName.innerHTML = name.toUpperCase();
        pokeId.innerHTML = `#${id}`;
        pokeHeight.innerHTML = `Height: ${height}`;
        pokeWeight.innerHTML = `Weight: ${weight}`;
        icon.innerHTML = `<img id="sprite" width="150" src="${sprites.front_default}">`;
        pokeTypes.innerHTML = types.map(type => `<span class="${type.type.name.toLowerCase()}">${type.type.name.toUpperCase()}</span>`).join(" ");//it's an array
        //second screen data
        hp.innerHTML = stats[0].base_stat;
        atk.innerHTML = stats[1].base_stat;
        def.innerHTML = stats[2].base_stat;
        spAtk.innerHTML = stats[3].base_stat;
        spDef.innerHTML = stats[4].base_stat;
        spd.innerHTML = stats[5].base_stat;

        console.log(data);
    }
    catch(err) {
        alert("Pokémon not found");
        console.log(err.message);
    }
};

btn.addEventListener('click', usePokedex);
input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        btn.click();
    }
})

/*
// Full Reset
const reset = () => {
    pokeName.innerHTML = "";
    pokeId.innerHTML = "";
    icon.innerHTML = "";
    weight.innerHTML = "";
    height.innerHTML = "";
    types.innerHTML = "";
    //2st screen
    document.getElementById("info-screen").innerHTML = "";
};



// async to get A pokemon data
const aPokemonStats = async (pokemon) => {
    //to process that we have to receive a Name or ID of the Pokemon
    const resp = await fetch(`${pokeDataURL}/${pokemon}`);
    const data = await resp.json();

    //pokemon object destructuring


      return (filteredData = {
        name,
        id,
        height,
        weight,
        icon: front_default, //img
        stats,
        types
    });
}; // aPokemonStats END

//setting stats for a Pokemon
const setStats = (stats) => {
    stats.forEach((obj) => {
        const aStat = document.querySelector(`#${obj.stat.name}`);
        aStat.innerText = obj.base_stat;
    });
};

// type name eg fire, water etc
const typeNames = (types) => types.map((obj) => obj.type.name);

//Capitalization of the first letter
const firstLetterUP = (str) => str.charAt(0).toUpperCase() + str.slice(1);

// Check if input matches to the data
//The startsWith() method of String values determines whether this string begins with the characters of a specified string, returning true or false as appropriate.
const checkMatches = (input, dataList) => {
    let matches = dataList.filter((obj) => obj.name.startsWith(input) || obj.id === Number(input));
    return matches;
};

// input value check
const selectItem = (e) => {
    reset();
    input.value = firstLetterUP(e.target.getAttribute("data-value"));
};

// match options
const showMatches = (matches) => {
 }
    */