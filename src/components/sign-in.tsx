import { useForm } from "react-hook-form"
import z from "zod"
import { auth } from '../lib/auth'

const signInSchema = z.object({
    email: z.email('Digite um email válido'),
    password: z.string().min(3, 'No mínimo 3 caracteres')
})

type SignInSchema = z.infer<typeof signInSchema>

export function SignIn() {
    const { register, handleSubmit, formState } = useForm<SignInSchema>()

    async function handleSignIn({email, password}: SignInSchema) {
        await auth.signIn.email({
            email,
            password,
            callbackURL: 'http://localhost:5173',
        }, {
            onError(context) {
                if(context.error.message) {
                    alert(context.error.message)
                } else {
                    alert('Falha no processo de login')
                }
            }
        })
    }

    return (
        <form action="" onSubmit={handleSubmit(handleSignIn)} className="flex flex-col gap-4 p-8">
            <h1 className="text-xl font-bold text-white">Login</h1>

            <input type="email" placeholder="Digite seu email" {...register('email')} className="bg-zinc-900 rounded-lg px-4 py-1.5"/>
            <input type="password" placeholder="Digite sua senha" {...register('password')} className="bg-zinc-900 rounded-lg px-4 py-1.5"/>

            <button type="submit" disabled={formState.isSubmitting} className="bg-teal-500 rounded-lg px-4 py-1.5 text-lime-950 font-semibold">Entrar</button>
        </form>
    )
}