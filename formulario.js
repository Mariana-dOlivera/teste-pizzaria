document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("pizzaForm");

    // Div para mostrar a mensagem
    const preview = document.createElement("div");
    preview.style.background = "#fff8f0";
    preview.style.padding = "15px";
    preview.style.borderRadius = "10px";
    preview.style.marginTop = "20px";
    preview.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
    form.parentNode.insertBefore(preview, form.nextSibling);

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const nome = formData.get("nome")?.trim() || "";
        const email = formData.get("email")?.trim() || "";
        const tamanho = formData.get("tamanho") || "";
        const entrega = formData.get("entrega") || "";

        // Validação
        if (!nome) {
            return alert("Por favor, preencha o nome.");
        }
        if (!email.includes("@")) {
            return alert("Digite um e-mail válido.");
        }
        if (!tamanho) {
            return alert("Escolha um tamanho de pizza.");
        }
        if (entrega && new Date(entrega) < new Date()) {
            return alert("Você não pode pedir pizza no passado, né?");
        }

        // Mensagem de pedido enviado
        preview.innerHTML = `
            <h2 style="color: green;">✅ Pedido confirmado!</h2>
            <p>Obrigado, ${nome}! Sua pizza está a caminho 🚀🍕</p>
        `;

        // Resetar formulário
        form.reset();
    });
});
