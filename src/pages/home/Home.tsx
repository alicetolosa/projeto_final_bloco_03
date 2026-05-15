import React from 'react'
 
function Home() {
    return (
        <>
            <div
                style={{
                    background: "linear-gradient(to right, #7f1d1d, #b91c1c)",
                    display: "flex",
                    justifyContent: "center",
                    minHeight: "80vh"
                }}
            >
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        color: "white",
                        width: "100%",
                        maxWidth: "1280px",
                        alignItems: "center"
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "1rem",
                            justifyContent: "center",
                            padding: "2rem"
                        }}
                    >
                        <h2
                            style={{
                                fontSize: "3rem",
                                fontWeight: "bold"
                            }}
                        >
                            Farmácia Saúde Total
                        </h2>
 
                        <p
                            style={{
                                fontSize: "1.25rem",
                                lineHeight: "1.8rem"
                            }}
                        >
                            Gerencie categorias de medicamentos
                            de forma rápida, prática e segura.
                        </p>
 
                        <div
                            style={{
                                display: "flex",
                                gap: "1rem",
                                marginTop: "1rem"
                            }}
                        >
                            <button
                                style={{
                                    backgroundColor: "#ef4444",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "0.5rem",
                                    padding: "0.75rem 1.5rem",
                                    fontWeight: "bold",
                                    cursor: "pointer"
                                }}
                            >
                                Nova Categoria
                            </button>
                        </div>
                    </div>
 
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            padding: "2rem"
                        }}
                    >
                        <img
                            src="https://i.imgur.com/7Z6wXoO.png"
                            alt="Imagem Farmácia"
                            style={{
                                width: "80%",
                                maxWidth: "500px"
                            }}
                        />
                    </div>
                </div>
            </div>
        </>
    )
}
 
export default Home