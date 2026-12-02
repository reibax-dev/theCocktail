// ==== IMPORTS =======
import {Cocktail} from "../classes/Cocktail.js";

// ===== PARÁMETROS =======
const URL_API = "https://www.thecocktaildb.com/api/json/v1/1/";

// ===== FUNCIONES ========
/**
 * Solicita un cóctel por su id
 * @param {number} idCocktail 
 * @returns {Promise<Cocktail>}
 */
export async function getCocktailById(idCocktail) {
    return await fetch(URL_API + "lookup.php?i=" + idCocktail)
        .then(res => {
            if (!res.ok) {
                throw new Error(`Error HTTP: ${res.status}`);
            }
            return res.json();
        })
        .then(rtJson => {
            return new Cocktail(rtJson.drinks[0]);
        });
}
/**
 * Devuelve todos los cócteles que tenga el string name en su nombre
 * @param {string} name 
 * @returns {Promise<Cocktail[]>}
 */
export async function getCocktailsByName(name) {
    return await fetch(URL_API + "search.php?s=" + name)
        .then(res => {
            if (!res.ok) {
                throw new Error(`Error HTTP: ${res.status}`);
            }
            return res.json();
        }).then(rtJson =>{
            return (rtJson.drinks || []).map(e=>new Cocktail(e));
        });
}
/**
 * Devuelve todos los cócteles que empiezan con la letra letter
 * @param {string} letter 
 * @returns {Promise<Cocktail[]>}
 */
export async function getCocktailsByFirstLetter(letter) {
    return await fetch(URL_API + "search.php?f=" + letter)
        .then(res => {
            if (!res.ok) {
                throw new Error(`Error HTTP: ${res.status}`);
            }
            return res.json();
        }).then(rtJson =>{
            return (rtJson.drinks || []).map(e=>new Cocktail(e));
        });
}
