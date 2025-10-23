//import * as React from 'react'

export default async function page({params}: {params: { name: [] }}){
    const { name } = await params;
    return (
        <div>
            
            {/* <h1 className="text-2xl font-bold">Category {params.name.join(",")}</h1> */}
            <h1 className="text-2xl font-bold">Categorías</h1>
            <ul>
                {
                    name?.map((el, idx) => (<li key={idx}>{el}</li>))
                }
            </ul>
        </div>
    )
}