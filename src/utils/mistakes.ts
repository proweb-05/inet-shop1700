export function errorMessage(error: any, type?: string) {
    let response = error.response?.data;
    let text = '';
    for (const key in response) {
        if (type == 'login') {
            text += ' ' + response[key]            
        } else {
            text += ' ' + response[key][0]
        }
    }
    return text
}