import { createContext, useState, type PropsWithChildren } from "react";
import type { Hero } from "../types/hero.interface";

// Interface del contexto

    interface FavoriteHeroContext{
        //State
        favorites: Hero[];
        favoritesCount: number;
        //Methods
        isFavorite: (hero:Hero) => boolean;
        toggleFavorite: (hero: Hero) => void
    }

// Creación de contexto
    export const FavoriteHeroContext = createContext( {} as FavoriteHeroContext)

// Componente

export const FavoriteHeroProvider = ({children}:PropsWithChildren) => {

    //Estado 
        const [favorites, setFavorites] = useState<Hero[]>([])

    //Métodos

        const toggleFavorite = (hero:Hero)=>{

            const heroExist = favorites.find((h)=> h.id === hero.id)

            if (heroExist) {  
                const newFavorites = favorites.filter((h)=> h.id != heroExist.id)
                
                setFavorites(newFavorites)
            }
            else{
                setFavorites(
                    prev => [...prev, hero]
                )
            }

        }


  return (
    <FavoriteHeroContext>

        {children}

    </FavoriteHeroContext>
  )
}
