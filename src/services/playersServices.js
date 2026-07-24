import { validateApiErrors } from "../utils/validateApiErrors";
import { formatMessageError } from "../utils/formatMessage";

async function getPlayers() {
  try {
    const response = await fetch('https://v3.football.api-sports.io/players/topscorers?league=1&season=2022', {
        headers: {
          'x-apisports-key': import.meta.env.VITE_API_KEY || ''
        }
    });

    let data = await response.json();
    const error = validateApiErrors(data);

    if (error) {
      return formatMessageError(error)
    }

    return data.response
  } catch (error) {
    return formatMessageError("Algo salio mal al obtener jugadores, intente de nuevo")
  }
}

export default getPlayers