export function validateApiErrors(data) {
    if (data.errors.length > 0 && data.errors.rateLimit) {
      return "Demasiados request, espera un momento antes de reintentar";
    }

    if (data.errors.length > 0 && data.errors.requests.includes('request limit')) {
        return "Alcanzaste el limite de uso diario";
    }

    if (!data.response.length) {
      return "Algo salio mal, intente de nuevo";
    }

    return null;
}