const form = document.getElementById('form');
        const emailInput = document.getElementById('email');
        const senhaInput = document.getElementById('senha');

        // Escuta o envio (submit) do formulário
        form.addEventListener('submit', function(event) {
            // Define o e-mail e senha corretos esperados
            const emailCorreto = "kali@gmail.com";
            const senhaCorreta = "linux";

            // Verifica se o que o usuário digitou está errado
            if (emailInput.value !== emailCorreto || senhaInput.value !== senhaCorreta) {
                // Impede o formulário de ir para "passou.html"
                event.preventDefault(); 
                alert("E-mail ou Senha incorretos! Acesso negado.");
            } else {
                alert("Acesso concedido! Redirecionando...");
            }
        });