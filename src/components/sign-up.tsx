import { useForm } from "react-hook-form"
import z from "zod"
import { auth } from '../lib/auth'

const signUpSchema = z.object({
    name: z.string(),
    email: z.email('Digite um email válido'),
    password: z.string().min(3, 'No mínimo 3 caracteres')
})

type SignUpSchema = z.infer<typeof signUpSchema>

export function SignUp() {
    const { register, handleSubmit, formState } = useForm<SignUpSchema>()

    async function handleSignUp({name, email, password}: SignUpSchema) {
        await auth.signUp.email({
            name,
            email,
            password,
            callbackURL: 'http://localhost:5173',
        }, {
            onError(context) {
                if(context.error.message) {
                    alert(context.error.message)
                } else {
                    alert('Falha no processo de criação de conta')
                }
            }
        })
    }

    return (
        <form action="" onSubmit={handleSubmit(handleSignUp)} className="flex flex-col gap-4 p-8">
            <h1 className="text-xl font-bold text-white">Cadastro</h1>

            <input type="text" placeholder="Digite seu nome" {...register('name')} className="bg-zinc-900 rounded-lg px-4 py-1.5"/>
            <input type="email" placeholder="Digite seu email" {...register('email')} className="bg-zinc-900 rounded-lg px-4 py-1.5"/>
            <input type="password" placeholder="Digite sua senha" {...register('password')} className="bg-zinc-900 rounded-lg px-4 py-1.5"/>

            <button type="submit" disabled={formState.isSubmitting} className="bg-teal-500 rounded-lg px-4 py-1.5 text-lime-950 font-semibold">Cadastrar</button>
        </form>
    )
}