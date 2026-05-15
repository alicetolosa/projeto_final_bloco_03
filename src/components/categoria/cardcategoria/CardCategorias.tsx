import { Link } from "react-router-dom";
import type Categoria from "../../../models/Categoria";

interface CardCategoriaProps {
  categoria: Categoria;
}

function CardCategorias({ categoria }: CardCategoriaProps) {
  return (
    <div className="border flex flex-col rounded-2xl overflow-hidden justify-between shadow-md">
      <header className="py-2 px-6 bg-red-800 text-white font-bold text-2xl">
        Categoria
      </header>

      <p className="p-8 text-3xl bg-slate-200 h-full">{categoria.nome}</p>

      <div className="flex">
        
        <Link
          to={`/editarcategoria/${categoria.id}`}
          className="w-full text-slate-100 bg-red-400 hover:bg-red-700 flex items-center justify-center py-2 transition-colors cursor-pointer"
        >
          Editar
        </Link>

        <Link
          to={`/deletarcategoria/${categoria.id}`}
          className="text-slate-100 bg-red-900 hover:bg-red-950 w-full flex items-center justify-center transition-colors cursor-pointer"
        >
          Deletar
        </Link>
      </div>
    </div>
  );
}

export default CardCategorias;
