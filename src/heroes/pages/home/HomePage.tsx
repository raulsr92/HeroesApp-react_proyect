import { useMemo } from 'react'
import { useQuery}  from '@tanstack/react-query'
import { useSearchParams } from "react-router"

import {
  Heart,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CustomJumbotron from "@/components/custom/CustomJumbotron"
import HeroStats from "@/heroes/components/HeroStats"
import HeroGrid from "@/heroes/components/HeroGrid"
import CustomPagination from "@/components/custom/CustomPagination"
import CustomBreadcrumbs from "@/components/custom/CustomBreadcrumbs"
import { getHeroesByPageAction } from "@/heroes/actions/get-heroes-by-page.action"
import { getSummaryAction } from '@/heroes/actions/get-summary.action'

const HomePage =() => {

  // useSearchParams (react router para query parameters)

    const [searchParams, setSearchParams] = useSearchParams();

    //--Atrapar searchParam de la URL
        const activeTab = searchParams.get("tab")  || "all"

        //Clase 198 paginación
        const page = searchParams.get("page")  || "1"

        const limit = searchParams.get("limit") || "6"

    //--Validaciones

      //-----Validar que el searchParam "tab" sea un valor válido (si esque se manipula la URL)
        const selectedTab = useMemo(()=>{
          const validTabs = ['all','favorites','heroes','villains'];
          //Validar
          return validTabs.includes(activeTab)? activeTab:'all' ;
         },[activeTab])

      
    //--Método para cambiar la searchParam necesaria solamente

        const handleSearchParams = ( serachParam:string, newValue:string) =>{

          setSearchParams((searchParams) => {
            searchParams.set(serachParam, newValue);
          return searchParams;
          });
        }

  // Consumir datos de API con useQuery de Tanstack 

    //Consumo 1 : Data de héroes
      const {data:heroesResponse} = useQuery({
          queryKey:['heroes', {page, limit} ],

          queryFn: ()=> getHeroesByPageAction(Number(page), Number(limit)),
          staleTime: 1000 * 60 * 5 //5 minutos
      })
      //console.log(heroesResponse)

    //Consumo 2 : Data de resumen de héroes

      const {data:summary} = useQuery(
        {
          queryKey:['summary-information'],
          queryFn: ()=> getSummaryAction(),
          staleTime: 1000*60*5 //  5 minutos

        }
      )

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
                value="all" onClick={()=>{ handleSearchParams("tab", "all") }}> 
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
                Favorites (3)
              </TabsTrigger>

              <TabsTrigger value="heroes" onClick={()=>{ handleSearchParams("tab", "heroes")}}>Heroes ({summary?.totalHeroes})</TabsTrigger>
              <TabsTrigger value="villains" onClick={()=>{ handleSearchParams("tab", "villains") }}>Villains ({summary?.villainCount})</TabsTrigger>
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
                    <HeroGrid/>
                </TabsContent>

              {/* Tab 3 */}
                <TabsContent value="heroes">
                  {/* Mostrar todos los héroes */}
                    <h1> Mis héroes</h1>
                    <HeroGrid/>
                </TabsContent>

              {/* Tab 4 */}
                <TabsContent value="villains">
                  {/* Mostrar todos los villanos */}
                    <h1> Mis Villanos</h1>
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

        <CustomPagination totalPages={heroesResponse?.pages ?? 0}/>

    </>
    
  )
}

export default HomePage