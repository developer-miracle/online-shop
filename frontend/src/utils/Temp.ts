
export default function Temp() {
    type EmptyObject = Record<string, never>

    let a: EmptyObject = {}

    a = {}

    const array = Array.from({ length: 10 }, (_, i) => i * 2)

    console.log(array)


}