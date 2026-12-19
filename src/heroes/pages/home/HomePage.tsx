import { use, useMemo } from 'react'
import { useSearchParams } from "react-router"
import useHeroSummary from '@/heroes/hooks/useHeroSummary'
import usePaginatedHero from '@/heroes/hooks/usePaginatedHero'

import {
  Heart,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CustomJumbotron from "@/components/custom/CustomJumbotron"
import HeroStats from "@/heroes/components/HeroStats"
import HeroGrid from "@/heroes/components/HeroGrid"
import CustomPagination from "@/components/custom/CustomPagination"
import CustomBreadcrumbs from "@/components/custom/CustomBreadcrumbs"
import { FavoriteHeroContext } from '@/heroes/context/FavoriteHeroContext'

const HomePage =() => {

  //Uso de Contexto FavoriteHeroContext

    const {favorites, favoritesCount} = use(FavoriteHeroContext)

  // useSearchParams (react router para query parameters)

    const [searchParams, setSearchParams] = useSearchParams();

    //--Atrapar searchParam de la URL
        const activeTab = searchParams.get("tab")  || "all"
        //Clase 198 paginación
          const page = searchParams.get("page")  || "1"
          const limit = searchParams.get("limit") || "6"
        //Clase 202 Paginar por categoría
          const category = searchParams.get("category") || "all"

    //--Validaciones
      //-----Validar que el searchParam "tab" sea un valor válido (si esque se manipula la URL)
        const selectedTab = useMemo(()=>{
          const validTabs = ['all','favorites','heroes','villains'];
          //Validar
          return validTabs.includes(activeTab)? activeTab:'all' ;
         },[activeTab])

      //-----Validar que el searchParam "category" sea un valor válido (si esque se manipula la URL)

         const selectedCat = useMemo(()=>{

            const validCategories = ['all','hero','villain'];

            return validCategories.includes(category)?category:'all'

         },[category])
      
    //--Método para cambiar la searchParam necesaria solamente

        // const handleSearchParams = ( serachParam:string, newValue:string) =>{
        //   setSearchParams((searchParams) => {
        //     searchParams.set(serachParam, newValue);
        //   return searchParams;
        //   });
        // }

  // Consumir datos de API con useQuery de Tanstack 
  
    //CONSUMO 1: Data de héroes (a través de customHook usePaginatedHero )
      const {data:heroesResponse} = usePaginatedHero(page, limit, selectedCat);
      
    //CONSUMO 2: Data de resumen de héroes (a través de customHook useHeroSummary)
      const {data:summary}  = useHeroSummary();
 
  return (
    <>

        {/* Header */}
          <CustomJumbotron
            title="Universo de Superheroes"
            description="Descubre, explora y administra tus superheroes y villanos favoritos"
          />

        {/* BreadCrumb */}
          <CustomBreadcrumbs
            currentPage="Super Héroes"
          />

        {/* Stats Dashboard */}  
          <HeroStats/>
        
        {/* Tabs */}
          <Tabs value={selectedTab} className="mb-8">
            {/* Pastillas */}

            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger 
                value="all" 
                  onClick={()=>setSearchParams((prevParam)=>{
                    prevParam.set("tab", "all")
                    prevParam.set("category", "all")
                    prevParam.set("page","1")
                    return prevParam
                })}                
                > 
                All Characters ({summary?.totalHeroes}) 
              </TabsTrigger>
              
              <TabsTrigger 
                value="favorites" className="flex items-center gap-2" 
                  onClick={()=>setSearchParams((prevParam)=>{
                    prevParam.set("tab", "favorites")
                    return prevParam
                  })}
              >
                <Heart className="h-4 w-4" />
                Favorites ({favoritesCount})
              </TabsTrigger>

              <TabsTrigger value="heroes" 
                  onClick={()=>setSearchParams((prevParam)=>{
                    prevParam.set("tab", "heroes")
                    prevParam.set("category", "hero")
                    prevParam.set("page","1")
                    return prevParam
                })}
                  
                  >
                    Heroes ({summary?.heroCount})
                  </TabsTrigger>
              
              <TabsTrigger value="villains" 
                  onClick={()=>setSearchParams((prevParam)=>{
                    prevParam.set("tab", "villains")
                    prevParam.set("category", "villain")
                    prevParam.set("page","1")
                    return prevParam
                })}
                  
              >
                Villains ({summary?.villainCount})
              </TabsTrigger>
            </TabsList>

            {/* Contenido */}

              {/* Tab 1 */}
                <TabsContent value="all">
                  {/* Mostrar todos los personajes */}
                    <HeroGrid heroesArray={heroesResponse?.heroes ?? []}/>
                </TabsContent>

              {/* Tab 2 */}
                <TabsContent value="favorites">
                  {/* Mostrar todos los personajes favoritos */}
                    <h1> Personajes Favoritos</h1>
                    <HeroGrid heroesArray={favorites}/>
                </TabsContent>

              {/* Tab 3 */}
                <TabsContent value="heroes">
                  {/* Mostrar todos los héroes */}
                    <HeroGrid heroesArray={heroesResponse?.heroes ?? []}/>
                    <HeroGrid/>
                </TabsContent>

              {/* Tab 4 */}
                <TabsContent value="villains">
                  {/* Mostrar todos los villanos */}
                    <HeroGrid heroesArray={heroesResponse?.heroes ?? []}/>
                    <HeroGrid/>
                </TabsContent>
          </Tabs>

        {/* Results info */}
        {/*
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <p className="text-gray-600">Showing 6 of 16 characters</p>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Filter className="h-3 w-3" />
              Filtered
            </Badge>
          </div>
        </div>
        */}

        {/* Pagination */}


        {
          selectedTab!=="favorites" && 
            (
            
              <CustomPagination totalPages={heroesResponse?.pages ?? 0}/>

            )
        }  
       
        

    </>
    
  )
}

export default HomePage