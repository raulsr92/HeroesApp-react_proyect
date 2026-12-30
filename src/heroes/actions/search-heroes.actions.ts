import { heroApi } from "../api/hero.api"
import type { Hero } from "../types/hero.interface"

const BASE_URL = import.meta.env.VITE_API_URL

//Interface que define los query parameters que puede recibir

 interface Options {
    name?: string,
    team?:string,
    category?: string,
    universe?: string,
    status?:string,
    strength?: string
 }

export const searchHeroesAction = async(options:Options = {}):Promise<Hero[]>=>{

    //Validación de options

        const {name, team, category, universe, status, strength} = options;

        if (!name && !team && !category && !universe && !status && !strength) {
            
            return []
        }

    //Invocar al método GET 

        const {data} = await heroApi.get<Hero[]>('/search',
            {
                params:{
                    name,
                    team,
                    category,
                    universe,
                    status,
                    strength
                }
            }
        )

    //Modificar la propiedad "image" de cada objeto héroe

        const dataMappeada = data.map((hero)=>(
                {
                    ...hero,
                    image: `${BASE_URL}/images/${hero.image}`
                }
            )
        )

        return dataMappeada
}