import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import type { Hero } from "../types/hero.interface";

// 1° Interface del contexto

    interface FavoriteHeroContextProps{
        //State
        favorites: Hero[];
        favoritesCount: number;
        //Methods
        isFavorite: (hero:Hero) => boolean;
        toggleFavorite: (hero: Hero) => void
    }

// 2° Creación de contexto
    // eslint-disable-next-line react-refresh/only-export-components
    export const FavoriteHeroContext = createContext( {} as FavoriteHeroContextProps)

// 4° Traer el array de favoritos del Local Storage

    const getFavoritesFromLocalStorage = ():Hero[]=>{

        const favorites = localStorage.getItem('favorites')

        return favorites ? JSON.parse(favorites) : [];
    }

// 3° Componente provider

    export const FavoriteHeroProvider = ({children}:PropsWithChildren) => {
        //Estado 
            const [favorites, setFavorites] = useState<Hero[]>(getFavoritesFromLocalStorage())
        //Métodos
            const toggleFavorite = (hero:Hero)=>{

                const heroExist = favorites.find((h)=> h.id === hero.id)

                if (heroExist) {  
                    //Eliminar heroe del array
                      const newFavorites = favorites.filter((h)=> h.id !== heroExist.id)   
                    //Actualizar la variable de estado   
                      setFavorites(newFavorites)
                      console.log(`Se eliminó a ${hero.alias} a lista de Fav`)
                }
                else{
                    //Agregar heroe al array (actualizando variable de estado)
                      setFavorites(
                        prev => [...prev, hero]
                      )
                      console.log(`Se agregó a ${hero.alias} a lista de Fav`)

                }
            }

            const isFavorite = (hero:Hero):boolean=>{
                const heroExist = favorites.some((h)=> h.id === hero.id)
                return heroExist  
            }

        //Actualizar Local Storage

            useEffect(()=>{

                //Guardar en local storage
                  localStorage.setItem('favorites',JSON.stringify(favorites) )

            },[favorites])


    return (
        <FavoriteHeroContext value={  //valores que va a compartir el contexto
            {
               //State
                 favorites: favorites,
                 favoritesCount: favorites.length,
               //Methods
                 isFavorite: isFavorite,
                 toggleFavorite: toggleFavorite
            }
        }>
            {children}
        </FavoriteHeroContext>
    )
    }
