import { useState } from 'react'
import './App.css'
import DataTable from './DataTable'
import { calcularDiferencia } from './fechas'

function App() {
  const [estudiantes, setEstudiantes] = useState([
    {id:1, nombre:"Pepito"},
    {id:2, nombre:"Lucía"}
  ])
  const [fechaInicio, setFechaInicio] = useState("")
  const [fechaFin, setFechaFin] = useState("")

  const columnas: {clave:"id"| "nombre"; titulo:string; editar?: (texto:string)=>{nombre:string}}[] = [
    {clave:"nombre", titulo:"Nombre", editar: (texto)=>({nombre:texto})},
    {clave:"id", titulo:"Número"}
  ]

  function guardarEstudiantes(
    idFila: number,
    cambios: Partial<{id:number; nombre:string}>
  ){
    setEstudiantes(actuales=>{
      return actuales.map(estudiante =>{
        if(estudiante.id === idFila){
          return {...estudiante,...cambios}
        }

        return estudiante
      })
    })
  }

  const diferencia = fechaInicio && fechaFin
    ? calcularDiferencia(
        new Date(`${fechaInicio}T00:00:00`),
        new Date(`${fechaFin}T00:00:00`)
      )
    : null

  return (
    <main className="pagina">
      <section className="tarjeta" aria-labelledby="titulo-tabla">
        <h1 id="titulo-tabla">Tabla de estudiantes</h1>
        <div className="tabla">
          <DataTable datos={estudiantes} columnas={columnas} guardar={guardarEstudiantes} />
        </div>
      </section>

      <section className="tarjeta" aria-labelledby="titulo-fechas">
        <h2 id="titulo-fechas">Diferencia entre fechas</h2>

        <div className="campos-fecha">
          <label>
            Fecha de inicio
            <input
              type="date"
              value={fechaInicio}
              onChange={evento => setFechaInicio(evento.currentTarget.value)}
            />
          </label>

          <label>
            Fecha de fin
            <input
              type="date"
              value={fechaFin}
              onChange={evento => setFechaFin(evento.currentTarget.value)}
            />
          </label>
        </div>

        <div role="status">
          {diferencia !== null && (
            <p className="resultado">
              Diferencia
              <strong>{diferencia} {Math.abs(diferencia) === 1 ? "día" : "días"}</strong>
            </p>
          )}
        </div>
      </section>
    </main>
  )
}

export default App