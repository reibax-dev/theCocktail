// ==== IMPORTS =======
//import {Cocktail} from "../classes/Element.js";

// ===== PARÁMETROS =======
const URL_API = "https://www.thecocktaildb.com/api/json/v1/1/";

// ===== FUNCIONES ========

export async function getCocktailById(idCocktail) {
    return await fetch(URL_API + "lookup.php?i=" + idCocktail + "/")
        .then(res => {
            if (!res.ok) {
                throw new Error(`Error HTTP: ${res.status}`);
            }
            return res.json();
        })
        .then(rtJson => {
            return new Cocktail(rtJson);
        });
}

export async function getCocktailsByName(name) {
    return await fetch(URL_API + "search.php?s=" + name + "/")
        .then(res => {
            if (!res.ok) {
                throw new Error(`Error HTTP: ${res.status}`);
            }
            return res.json();
        }).then(rtJson =>{
            return rtJson.map(e=>new Cocktail(e));
        });
}

export async function getCocktailsByFirstLetter(letter) {
    return await fetch(URL_API + "search.php?f=" + letter + "/")
        .then(res => {
            if (!res.ok) {
                throw new Error(`Error HTTP: ${res.status}`);
            }
            return res.json();
        }).then(rtJson =>{
            return rtJson.map(e=>new Cocktail(e));
        });
}