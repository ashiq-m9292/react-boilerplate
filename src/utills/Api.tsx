export const api = async (url: string, method: string, field?: {}) => {
    const response = await fetch(url, {
        method,
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
        body: field ? JSON.stringify(field) : null
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message);
    }
    return data
}