import axios from 'axios'

export const http = axios.create({
    baseURL: '/api',
    timeout: 15_000,
})

function errorMessage(error: unknown) {
    if (axios.isAxiosError<{ message?: unknown }>(error)) {
        const message = error.response?.data?.message
        const reason: unknown = Array.isArray(message) ? message[0] : message

        if (typeof reason === 'string') {
            return reason
        }
    }

    return 'Нет связи с сервером. Повторите попытку.'
}

http.interceptors.response.use(
    response => response,
    (error: unknown) => Promise.reject(new Error(errorMessage(error))),
)
