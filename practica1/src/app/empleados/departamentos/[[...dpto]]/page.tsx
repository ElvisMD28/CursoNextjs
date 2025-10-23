export default async function page({params}: {params: { dpto: [] }}) {
    const { dpto } = await params;
    return (
        <div>

            <h1 className="text-2xl font-bold">Departamentos</h1>
            <ul>
                {
                    dpto?.map((el, idx) => (<li key={idx}>{el}</li>))
                }
            </ul>
        </div>        
    )
}