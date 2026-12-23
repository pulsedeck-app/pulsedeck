import AuthForm from './AuthForm.jsx'

export default function LoginScreen() {
  return (
    <main className="pd-login">
      <header className="pd-login-top">
        <h1 className="pd-splash-title">
          PulseDeck<span className="pd-splash-dot">.</span>
        </h1>

        <p className="pd-splash-tagline">
          Social trading on Solana
        </p>
      </header>

      <section className="pd-login-card">
        <AuthForm />
      </section>
    </main>
  )
}
