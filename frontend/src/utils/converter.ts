
class Converter {

    /**
     * Конвертирует файл в base64 формат
     * @param file File
     * @returns Promise
     */
    public static fileToBase64 = (file: File) => {
        return new Promise<string>(resolve => {
            let baseURL = ""
            let reader = new FileReader()
            reader.readAsDataURL(file)
            reader.onload = () => {
                baseURL = reader.result as string
                resolve(baseURL)
            }
        })
    }
}

export default Converter