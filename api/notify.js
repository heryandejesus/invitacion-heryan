export default async function handler(req, res) {
    // Solo aceptar POST
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const { nombre, opcion } = req.body;

    if (!nombre || !opcion) {
        return res.status(400).json({ error: "Faltan datos" });
    }

    const emojis = { si: "✅", talvez: "🤔", no: "❌" };
    const textos = {
        si:     "acaba de confirmar que va 🎉",
        talvez: "todavía no sabe si puede ir 🤔",
        no:     "no va a poder ir 😢"
    };

    const mensaje = `${emojis[opcion]} *${nombre}* ${textos[opcion]}`;

    const token  = process.env.TELEGRAM_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    try {
        const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: chatId,
                text: mensaje,
                parse_mode: "Markdown"
            })
        });

        const data = await response.json();

        if (data.ok) {
            return res.status(200).json({ ok: true });
        } else {
            return res.status(500).json({ error: data });
        }
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
}