function Navbar() {
    return (
        <>
            <div className='w-full flex justify-center py-4 bg-red-800 text-white'>

                <div className='container flex justify-between text-lg mx-8'>

                    <h1 className='font-bold text-2xl'>
                        Farmácia Saúde Total
                    </h1>

                    <div className='flex gap-4'>

                        <span>Medicamentos</span>

                        <span>Categorias</span>

                        <span>Cadastrar Categoria</span>

                        <span>Sobre</span>

                        <span>Contato</span>

                        <span>Sair</span>

                    </div>

                </div>

            </div>
        </>
    )
}

export default Navbar