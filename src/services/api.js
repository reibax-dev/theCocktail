// ==== IMPORTS =======
import {Cocktail} from "../classes/Cocktail.js";

// ===== PARÁMETROS =======
const URL_API = "https://www.thecocktaildb.com/api/json/v1/1/";

// ===== FUNCIONES ========
/**
 * Solicita un cóctel por su id
 * @param {number} idCocktail 
 * @param {AbortSignal} signal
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
 * @param {AbortSignal} signal
 * @returns {Promise<Cocktail[]>}
 */
export async function getCocktailsByName(name, signal) {
    return await fetch(URL_API + "search.php?s=" + name, {signal:signal})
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
 * @param {AbortSignal} signal
 * @returns {Promise<Cocktail[]>}
 */
export async function getCocktailsByFirstLetter(letter, signal) {
    return await fetch(URL_API + "search.php?f=" + letter, {signal:signal})
        .then(res => {
            if (!res.ok) {
                throw new Error(`Error HTTP: ${res.status}`);
            }
            return res.json();
        }).then(rtJson =>{
            return (rtJson.drinks || []).map(e=>new Cocktail(e));
        });
}
