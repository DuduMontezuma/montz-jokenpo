# Montz - Jokenpô

<div align="center">
  <a href="https://dudumontezuma.github.io/montz-jokenpo/" target="_blank">
    <img src="https://img.shields.io/badge/Acessar%20Site-4a8b6c?style=for-the-badge&logo=github" alt="Acessar o site">
  </a>
</div>
<br>

![Preview do Projeto](https://github.com/DuduMontezuma/montz-jokenpo/blob/main/assets/jokenpo-02.png?raw=true)

## Demonstração (Deploy)

Você pode testar o jogo funcionando diretamente no seu navegador através do link abaixo:

👉 **[Acesse o Montz Jokenpô aqui](https://dudumontezuma.github.io/montz-jokenpo/)**

## Sobre o projeto

O **Montz Jokenpô** é uma versão web interativa do clássico jogo Pedra, Papel e Tesoura. O usuário joga contra a máquina, com a pontuação de vitórias sendo contabilizada em tempo real na tela.

## Funcionalidades

*   **Lógica de Jogo:** O sistema captura a escolha do jogador (Pedra, Papel ou Tesoura) e a compara com uma jogada aleatória gerada pela máquina utilizando o método `Math.random()`.
*   **Placar Dinâmico:** A aplicação atualiza e exibe instantaneamente a quantidade de vitórias do usuário e da máquina.
*   **Respostas Visuais:** Ao selecionar uma opção, as imagens das mãos do jogador e da máquina surgem na tela, alterando dinamicamente os atributos CSS de `visibility` e `opacity`, além do `src` da imagem.
*   **Design Responsivo:** A interface conta com adaptações específicas (`@media`) para telas menores (600px e 400px), reposicionando os elementos para garantir uma boa experiência em smartphones.

## Tecnologias Utilizadas

*   **HTML5:** Estruturação semântica da página e chamada de funções via evento `onclick` nas imagens.
*   **CSS3:** Importação da fonte externa Montserrat, background com `opacity` ajustada, transições visuais de `hover` (aumentando os ícones clicáveis) e flexibilidade de layout.
*   **JavaScript:** Uso de objetos (`GAME_OPTIONS`) para mapear as constantes do jogo, manipulação do DOM e lógica condicional (`if`/`else if`) para determinar o vencedor da rodada e atualizar as pontuações.
