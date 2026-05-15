import { useEffect, useState } from "react"
import type Categoria from "../../models/Categoria"
import CardCategorias from "../../components/categoria/cardcategoria/CardCategorias"
import { buscar } from "../../services/Service"

function ListarCategorias() {
 
    const [categorias, setCategorias] = useState<Categoria[]>([])
 
    async function buscarCategorias() {
 
        try {
 
            await buscar('/categorias', setCategorias)
 
        } catch (error: any) {
 
            alert('Erro ao buscar categorias')
 
        }
 
    }
 
    useEffect(() => {
 
        buscarCategorias()
 
    }, [])
 
    return (
 
        <div className="min-h-screen bg-slate-100 py-10">
 
            <div className="container mx-auto flex flex-col items-center">
 
                <h1 className="text-4xl font-bold text-slate-900 mb-10">
 
                    Categorias de Medicamentos
 
                </h1>
 
                {categorias.length === 0 && (
 
                    <p className="text-xl text-slate-600">
                        Nenhuma categoria cadastrada
                    </p>
 
                )}
 
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full px-4">
 
                    {categorias.map((categoria) => (
 
                        <CardCategorias
                            key={categoria.id}
                            categoria={categoria}
                        />
 
                    ))}
 
                </div>
 
            </div>
 
        </div>
    )
}
 
export default ListarCategorias