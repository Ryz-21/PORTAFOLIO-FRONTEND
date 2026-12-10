import { environment } from '../environments'
import type { MessagePayload } from '../models/MessagePayload'

const SEND_EMAIL_PATH = '/api/send-email'

const apiBaseUrl = environment.apiUrl.replace(/\/+$/, '')

export const sendMessage = async (message: MessagePayload): Promise<unknown> => {
	const response = await fetch(`${apiBaseUrl}${SEND_EMAIL_PATH}`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(message),
	})

	if (!response.ok) {
		throw new Error(`Error al enviar mensaje: ${response.status}`)
	}

	return response.json()
}
