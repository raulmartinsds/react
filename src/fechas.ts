import { differenceInCalendarDays} from "date-fns"

export function calcularDiferencia(inicio: Date, fin: Date):number{
    const result = differenceInCalendarDays(fin,inicio)
    return result
}