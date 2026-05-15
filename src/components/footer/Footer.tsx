import { FacebookLogo, InstagramLogo, LinkedinLogo } from "@phosphor-icons/react"

function Footer() {

    let data = new Date().getFullYear()

    return (
        <>
            <div className="flex justify-center bg-red-800 text-white border-t-4 border-red-900">
                <div className="container flex flex-col items-center py-4">

                    <p className='text-xl font-bold'>
                        Farmácia Saúde Total | Copyright: {data}
                    </p>

                    <p className='text-lg'>Acesse nossas redes sociais</p>

                    <div className='flex gap-4 mt-2'>
                        <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="hover:text-red-200 transition-colors">
                            <LinkedinLogo size={48} weight='bold' />
                        </a>
                        
                        <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="hover:text-red-200 transition-colors">
                            <InstagramLogo size={48} weight='bold' />
                        </a>

                        <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="hover:text-red-200 transition-colors">
                            <FacebookLogo size={48} weight='bold' />
                        </a>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Footer