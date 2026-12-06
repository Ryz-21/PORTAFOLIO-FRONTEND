import { useState, type FormEvent } from 'react'
import { sendMessage } from '../service/MessageService'
import { useLang } from '../context/LangContext'

type Status = 'idle' | 'sending' | 'success' | 'error'

const statusKey = {
	sending: 'contact.sending',
	success: 'contact.success',
	error: 'contact.error',
} as const

export default function Contacto() {
	const { t } = useLang()
	const [name, setName] = useState<string>('')
	const [email, setEmail] = useState<string>('')
	const [message, setMessage] = useState<string>('')
	const [status, setStatus] = useState<Status>('idle')

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		setStatus('sending')
		try {
			const response = await sendMessage({
				name,
				email,
				content: message,
			})
			console.log('Respuesta del servidor:', response)
			setStatus('success')
			setName('')
			setEmail('')
			setMessage('')
		} catch (error) {
			console.error('Error al enviar:', error)
			setStatus('error')
		}
	}

	return (
		<section id="contacto" className="py-24 px-6 animate-reveal">
			<div className="max-w-3xl mx-auto">
				<h2 className="text-5xl font-black uppercase mb-4">
					{t('contact.title')}
				</h2>
				<p className="text-xl font-medium opacity-70 mb-12">
					{t('contact.subtitle')}
				</p>
				<form className="space-y-6" onSubmit={handleSubmit}>
					<input
						className="w-full p-4 border-2 border-black dark:border-white
							bg-transparent font-bold outline-none
							text-black dark:text-gray-400 placeholder-black dark:placeholder-gray-500"
						placeholder={t('contact.name')}
						value={name}
						onChange={(event) => setName(event.target.value)}
						required
					/>
					<input
						type="email"
						className="w-full p-4 border-2 border-black dark:border-white
							bg-transparent font-bold outline-none
							text-black dark:text-gray-400 placeholder-black dark:placeholder-gray-500"
						placeholder={t('contact.email')}
						value={email}
						onChange={(event) => setEmail(event.target.value)}
						required
					/>
					<textarea
						rows={5}
						className="w-full p-4 border-2 border-black dark:border-white
							bg-transparent font-bold outline-none
							text-black dark:text-gray-400 placeholder-black dark:placeholder-gray-500"
						placeholder={t('contact.message')}
						value={message}
						onChange={(event) => setMessage(event.target.value)}
						required
					/>
					<button type="submit" className="btn-alive w-full py-4 text-xl">
						{t('contact.send')}
					</button>
				</form>
				{status !== 'idle' && (
					<p
						className={`mt-4 font-bold ${
							status === 'error' ? 'text-red-500' : 'text-green-500'
						}`}
					>
						{t(statusKey[status])}
					</p>
				)}
			</div>
		</section>
	)
}
