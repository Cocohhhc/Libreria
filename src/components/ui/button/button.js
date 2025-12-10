//Imports
import clsx from "clsx"

export default function Button({ value, type }) {
    if (typeof value !== "string" || typeof value !== "number") {
        return (
            <button type={type} className="bg-zinc-200"
            >{value}</button>
        )
    } else {
        throw new Error("El valor del boton debe ser tipo string o number")
    }
}