import { useState} from 'react'


function DataTable<T extends {id:number}>(props: {
    datos: T[]; 
    columnas:{
        clave:keyof T & string
        titulo:string 
        editar?: (texto:string)=>Partial<T>
        }[]
    guardar:(idFila:number, cambios:Partial<T>)=>void}){
            const [edicion, setEdicion] = useState<{
            idFila: number
            cambios: Partial<T>
            } | null>(null)    


    return(
    <table>
        <thead>
            <tr>
                {props.columnas.map(columna=>(
                    <th key={columna.clave}>{columna.titulo}</th>
                ))}
            </tr>
        </thead>
        <tbody>
            {props.datos.map(estudiante => (
                <tr key={estudiante.id}>
                    {props.columnas.map(columna=>(
                        <td key={columna.clave}>
                            {edicion?.idFila === estudiante.id && columna.editar ? <input defaultValue={String(estudiante[columna.clave])} onChange={evento => {
                                const texto=evento.currentTarget.value
                                const cambio=columna.editar?.(texto)
                                
                                if(cambio===undefined) return
                                
                                setEdicion(anterior =>{
                                    if(anterior ===null|| anterior.idFila!==estudiante.id){
                                        return anterior
                                    }
                                    return {
                                        idFila:anterior.idFila,
                                        cambios:{...anterior.cambios, ...cambio},
                                    }
                                })
                            }}/>
                            : String(estudiante[columna.clave])}
                            </td>
                        ))}
                        <td>
                            <button type="button" onClick={() =>{
                                if(edicion?.idFila === estudiante.id){
                                    setEdicion(null)
                                }else{
                                    setEdicion({idFila:estudiante.id, cambios:{}})
                                }
                                }}>
                                {edicion?.idFila === estudiante.id ? "Cancelar" : "Editar"}
                            </button>
                            {edicion?.idFila===estudiante.id &&(
                                <button type="button" onClick={()=>{
                                    if(edicion===null) return
                                    props.guardar(edicion.idFila, edicion.cambios)
                                    setEdicion(null)
                                }}>
                                    Guardar
                                    </button>
                            )}
                            </td>
                    
                </tr>
            ))}
            </tbody>
    </table>
    )
}


export default DataTable;