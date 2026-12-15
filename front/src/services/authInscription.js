export async function sInscrire(nom, prenom, email, motDePasse){
    const res = await fetch("/auth/inscription", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ nom, prenom, email, motDePasse}),
    })

    if(!res.ok){
        const data = await res.json().catch(() => ({}))
        throw new Error(data.message || "Echec de l'inscription")
    }

    return res.json()
}