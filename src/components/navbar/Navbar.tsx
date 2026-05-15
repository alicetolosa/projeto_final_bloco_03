import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <>
            <div className='w-full flex justify-center py-4 bg-red-800 text-white shadow-md'>

                <div className='container flex justify-between items-center text-lg px-8'>

                    <Link to='/home' className='font-bold text-2xl hover:text-red-200 transition-all'>
                        Farmácia Saúde Total
                    </Link>

                    <div className='flex gap-6 items-center'>
                        <Link to='/medicamentos' className='hover:underline'>Medicamentos</Link>
                        <Link to='/categorias' className='hover:underline'>Categorias</Link>
                        <Link to='/cadastrar-categoria' className='hover:underline'>Cadastrar Categoria</Link>
                        <Link to='/login' className='hover:underline'>Sair</Link>
                    </div>

                </div>

            </div>
        </>
    )
}

export default Navbar;