const subjects = [
    {
        id: "math",
        name: "Matemática",
        icon: "📐",
        description: "Conteúdos organizados por módulos, aulas e exercícios.",

        modules: [
            {
                id: "axioms",
                title: "A Matemática e os Axiomas",
                description: "Módulo sobre os fundamentos da matemática.",

                lessons: [
                    {
                        id: "axioms-1",
                        title: "Aula 01 — As Regras do Jogo",

                        content: `
                            <h2>O que é um axioma?</h2>
                            <p>
                                É uma premissa indemonstrável, porém, necessariamente evidente e verdadeira.
                            </p>

                            <p>
                                Ninguém se pergunta porque o cavalo se move em L no xadrez, apenas sabemos que é assim, esta é uma regra que nós mesmos colocamos no jogo e, a partir daí, que nós desdobramos o conceito do jogo. Isto é um axioma.
                            </p>

                            <p>
                                Os axiomas são princípios inatos da conciência. É como se você já tivesse nascido sabendo os princípios matemáticos e para você ficar bom é preciso se aprofundar no conteúdo, assim como no xadrez.
                            </p>

                            <p>
                                Os axiomas são regras do jogo matemática. Tudo que for feito em matemática deve respeitar os axiomas. Cada área da matemática possui seus próprios axiomas.
                            </p>

                            <h2>As Noções Comuns de Euclides</h2>

                            <p>
                                Euclides era um matemático Grego, da cidade de Alexandria, que viveu por volta de 300 a.C.
                                Ele escreveu o livro <strong>"Os Elementos"</strong>, onde consta os elementos de geometria.
                            </p>

                            <p>
                                Neste livro tem um dos tratados gregos mais antigos, um tratado sobre geometria plana. Ao enunciar os axiomas ele separa alguns, as <strong>"noções comuns"</strong> (que, como vimos, são axiomas).
                            </p>

                            <h2>Noções Comuns</h2>

                            <h3>Coisas iguais às mesmas coisas são iguais entre si.</h3>

                            <p>
                                Imagine que você tem 3 camisas a camisa A, a camisa B e a camisa C. Se a camisa A for idêntica a camisa B e a camisa B for idêntica, logo, você presume que a camisa A é idêndica a camisa C. Ou seja, se A = B e B = C, então, A = C.
                            </p>

                            <h3>Coisas iguais adicionadas a coisas iguais formam coisas iguais.</h3>

                            <p>
                                Voltando para os exemplos das camisas. Se a camisa A e a camisa B forem brancas, se você pintar as mangas da camisa A de verde, ela fica claramente diferente da camisa B, porém, se você pintar as mangas da camisa B de verde também, elas continuam sendo iguais. Ou seja, se A = B, então, A + 1 = B + 1.
                            </p>

                            <h3>Coisas iguais subtraídas de coisas iguais formam coisas iguais.</h3>

                            <p>
                                É o mesmo conceito das cores, se você tirar as mangas das duas camisas elas continuarão sendo iguais. Ou seja, se A = B, então A - 1 = B - 1.
                            </p>

                            <h2>Aplicação: Equações do primeiro grau</h2>

                            <p>
                                <strong>Exemplo #1</strong>:<br>
                                Calcule o valor de x:   4x + 3 = 11
                            </p>

                            <p>
                                Para começar você pode subtrair 3 dos dois lado:<br>
                                4x + 3 - 3 = 11 - 3<br>
                                4x = 8
                            </p>

                            <p>
                                E depois, para terminar, podemos dividir os dois lados por 4:<br>
                                <sup>4x</sup>&frasl;<sub>4</sub> = <sup>8</sup>&frasl;<sub>4</sub><br>
                                x = 2
                            </p>

                            <p>
                                Este é o conceito da igualdade nas equações.
                            </p>

                            <p>
                                <strong>Exemplo #2</strong>:<br>
                                Calcule o valor de x:   12x - 4 = 7x + 6
                            </p>

                            <p>
                                Podemos aplicar a igualdade nos dois lados também, adicionando 4 e subtraindo 7x:<br>
                                12x - 4 + 4 - 7x = 7x + 6 + 4 - 7x<br>
                                12x - 7x = 7x + 10 - 7x<br>
                                5x = 10
                            </p>

                            <p>
                                E para finalizar dividimos os dois lados por 5:<br>
                                <sup>5x</sup>&frasl;<sub>5</sub> = <sup>10</sup>&frasl;<sub>5</sub><br>
                                x = 2
                            </p>

                            <p>
                                <strong>Exemplo #3</strong>:<br>
                                Calcule o valor de x:   5x - 1 = 2 - x
                            </p>

                            <p>
                                Primeiro adicionamos 1 e 1x aos dois lados, com o intúito de manter um lado apenas com um múltiplo de x e um lado com apenas um número:<br>
                                5x - 1 + 1 + x = 2 - x + 1 + x<br>
                                5x + x = 3 - x + x<br>
                                6x = 3
                            </p>

                            <p>
                                E chegamos novamente na etapa final, a divisão dos dois lados pelo mesmo número:
                                <sup>6x</sup>&frasl;<sub>6</sub> = <sup>3</sup>&frasl;<sub>6</sub><br>
                                x = <sup>3</sup>&frasl;<sub>6</sub><br>
                                x = <sup>1</sup>&frasl;<sub>2</sub>
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "axioms-2",
                        title: "Aula 02 — O Papiro de Rhind e a Matemática do Egito Antigo",

                        content: `
                            <h2>O Papiro</h2>

                            <p>
                                O Papiro de Ahmes (Rhind) é de 1605 a.C. e foi encontrado no Egito.
                            </p>

                            <h2>Exemplos de Problemas Matemáticos do Papiro</h2>

                            <h3><strong>#1</strong> Qual é o número que somado à sua terça parte da 8?</h3>

                            <p>
                                Para resolver esse problema eles usavam a <strong>regra da falsa posição</strong>.
                            </p>

                            <p>
                                <strong>Passo 1</strong>: chutar um resposta (vamos chutar 3)<br>
                                Teste: 3 + <sup>3</sup>&frasl;<sub>3</sub> = 3 + 1 = 4 (ou seja, está errado)
                            </p>

                            <p>
                                <strong>Passo 2</strong>: ver se a resposta chutada está muito distante<br>
                                Se a resposta não for algo muito absurda eles partiam para o próximo passo.
                            </p>

                            <p>
                                <strong>Passo 3</strong>: chutar uma resposta mais realista<br>
                                Como no nosso teste conseguimos como resposta o número 4 que, é metade do desejado, podemos chudar um número duas vezes maior também, ou seja, o 6.<br>
                                Teste: 6 + <sup>6</sup>&frasl;<sub>3</sub> = 6 + 2 = 8
                            </p>

                            <p>
                                Assim descobrimos que a resposta é, de fato, 6.
                            </p>

                            <h3>Em notação matemática atual:</h3>

                            <p>
                                x + <sup>x</sup>&frasl;<sub>3</sub> = 8
                            </p>

                            <p>
                                Vimos na aula passada como utilizar o princípio da igualdade, então, podemos multiplicar os dois lados por 3:<br>
                                3 * (x + <sup>x</sup>&frasl;<sub>3</sub>) = 3 * 8<br>
                                3x + x = 24<br>
                                4x = 24
                            </p>

                            <p>
                                Mais uma vez usando o princípio da igualdade, dividimos os dois lados por 4:<br>
                                <sup>4x</sup>&frasl;<sub>4</sub> = <sup>24</sup>&frasl;<sub>4</sub><br>
                                x = 6
                            </p>

                            <h3><strong>#2</strong> Qual é o número que somado ao seu triplo da 24?</h3>

                            <p>
                                Resolvendo com a <strong>regra da falsa posição</strong>
                            </p>

                            <p>
                                <strong>Passo 1</strong>: chutar um resposta (vamos chutar 2 desta vez)<br>
                                Teste: 2 + 2 * 3 = 2 + 6 = 8 (ou seja, está errado novamente)
                            </p>

                            <p>
                                <strong>Passo 2</strong>: ver se a resposta chutada está muito distante<br>
                            </p>

                            <p>
                                <strong>Passo 3</strong>: chutar uma resposta mais realista<br>
                                No teste conseguimos 8 que, é 3 vezes menor que 24, podemos chutar então o número 6.<br>
                                Teste: 6 + 6 * 3 = 6 + 18 = 24
                            </p>

                            <p>
                                Chegamos mais uma vez no resultado correto.
                            </p>

                            <h3>Em notação matemática atual:</h3>

                            <p>
                                x + 3x = 24
                            </p>

                            <p>
                                Neste caso é ainda mais rápido, pois podemos juntar o x com o 3x:<br>
                                4x = 24
                            </p>

                            <p>
                                E dividindo novamente os dois lados por 4:<br>
                                <sup>4x</sup>&frasl;<sub>4</sub> = <sup>24</sup>&frasl;<sub>4</sub><br>
                                x = 6
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "axioms-3",
                        title: "Aula 03 — Frações: Uma intuição",

                        content: `
                            <h2>O que é uma fração?</h2>

                            <p>
                                Uma fração é representação de uma parte de algo.<br>
                                Por exemplo, um bolo, se você partir o bolo ao meio duas vezes, você terá 4 fatias. Cada fatia representa uma fração de <sup>1</sup>&frasl;<sub>4</sub> (um quarto) do bolo.
                            </p>

                            <h2>Frações são números da forma:</h2>

                            <p class="equation">
                                a → numerador &nbsp<br>
                                — &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                b → denominador
                            </p>

                            <p>
                                No caso do exemplo do bolo:
                            </p>

                            <p class="equation">
                                1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                — = 0.25 = 25% do bolo<br>
                                4 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Se o bolo for dividio ao meio 4 vezes você terá 8 fatias, se você pegar 3 fatias terá:
                            </p>

                            <p class="equation">
                                3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                — = 0,375 = 37,5% do bolo<br>
                                8 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "axioms-4",
                        title: "Aula 04 — Frações: Soma e Subtração",

                        content: `
                            <h2>Soma/Subtração de Frações</h2>

                            <p>
                                Vamos começar com um exemplo símples. Se você tem metade de um bolo e adicionar mais uma metade de um bolo igual, o que você tem?<br>
                                Nesse cenário teremos o equivalente a <strong>um</strong> bolo inteiro.
                            </p>

                            <p class="equation">
                                1&nbsp &nbsp1 &nbsp&nbsp&nbsp<br>
                                — + — = 1<br>
                                2&nbsp &nbsp2 &nbsp&nbsp&nbsp
                            </p>

                            <h2 style='color: #FF0000'>Alerta:</h2>

                            <p style='color: #FF0000' class="equation">
                                a &nbsp&nbspc &nbsp&nbspa + c<br>
                                — + — ≠ —————<br>
                                b &nbsp&nbspd &nbsp&nbspb + d
                            </p>

                            <h2>Como fazer a soma de frações?</h2>

                            <p>
                                Colocando ambas as bases na mesma <strong>base</strong> (denominador)<br>
                                Vamos usar esse exemplo:
                            </p>

                            <p class="equation">
                                1&nbsp &nbsp1<br>
                                — + —<br>
                                2&nbsp &nbsp3
                            </p>

                            <p>
                                Não podemos somar as duas frações diretamente, pois elas tem bases diferentes. Precisamos encontrar uma base que mantenhas as proporções. Neste exemplo simples conseguimos usar a base 6.<br>
                                Teremos a primeira fração assim:
                            </p>

                            <p class="equation">
                                1&nbsp &nbsp3<br>
                                — = —<br>
                                2&nbsp &nbsp6
                            </p>

                            <p>
                                Perceba que <sup>3</sup>&frasl;<sub>6</sub> continua sendo a mesma coisa que <sup>1</sup>&frasl;<sub>2</sub>.<br>
                                Agora a segunda fração ficará assim:
                            </p>

                            <p class="equation">
                                1&nbsp &nbsp2<br>
                                — = —<br>
                                3&nbsp &nbsp6
                            </p>

                            <p>
                                Nessa situação o <sup>1</sup>&frasl;<sub>3</sub> também continua sendo igual a <sup>2</sup>&frasl;<sub>6</sub>.<br>
                                Depois das bases estarem igualadas, basta somar o topo das frações:
                            </p>

                            <p class="equation result">
                                3&nbsp &nbsp2 &nbsp&nbsp3 + 2 &nbsp&nbsp5<br>
                                — + — = ————— = —<br>
                                6&nbsp &nbsp6 &nbsp&nbsp&nbsp&nbsp6 &nbsp&nbsp&nbsp&nbsp6
                            </p>

                            <p>
                                Podemos usar o princípio da igualdade nas frações.
                            </p>

                            <h2>Principio: <i>a</i> * 1 = <i>a</i></h2>

                            <p>
                                Ou seja:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp5 &nbsp&nbsp&nbsp<br>
                                a * — = a<br>
                                &nbsp&nbsp&nbsp&nbsp5 &nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Então podemos multiplicar as frações por frações inteiras da outra base que queremos somar:
                            </p>

                            <p class="equation">
                                1 &nbsp&nbsp1 &nbsp&nbsp1 &nbsp&nbsp<span style="color: #FFFF00;">3</span> &nbsp&nbsp1 &nbsp&nbsp<span style="color: #00FF00;">2</span> &nbsp&nbsp3 &nbsp&nbsp2<br>
                                — + — = — * <span style="color: #FFFF00;">—</span> + — * <span style="color: #00FF00;">—</span> = — + —<br>
                                2 &nbsp&nbsp3 &nbsp&nbsp<span style="color: #00FF00;">2</span> &nbsp&nbsp<span style="color: #FFFF00;">3</span> &nbsp&nbsp<span style="color: #FFFF00;">3</span> &nbsp&nbsp<span style="color: #00FF00;">2</span> &nbsp&nbsp6 &nbsp&nbsp6
                            </p>

                            <h2>Exemplo #01</h2>

                            <p class="equation">
                                3 &nbsp&nbsp7 &nbsp&nbsp3 &nbsp&nbsp<span style="color: #FFFF00;">2</span> &nbsp&nbsp7 &nbsp&nbsp<span style="color: #00FF00;">5</span> &nbsp&nbsp&nbsp6 &nbsp&nbsp35 &nbsp&nbsp41<br>
                                — + — = — * <span style="color: #FFFF00;">—</span> + — * <span style="color: #00FF00;">—</span> = —— + —— = ——<br>
                                5 &nbsp&nbsp2 &nbsp&nbsp<span style="color: #00FF00;">5</span> &nbsp&nbsp<span style="color: #FFFF00;">2</span> &nbsp&nbsp<span style="color: #FFFF00;">2</span> &nbsp&nbsp<span style="color: #00FF00;">5</span> &nbsp&nbsp10 &nbsp&nbsp10 &nbsp&nbsp10
                            </p>

                            <h2>Exemplo #02</h2>

                            <p class="equation">
                                1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp<span style="color: #0000FF;">2</span> &nbsp&nbsp2 &nbsp&nbsp<span style="color: #FF00FF;">14</span> &nbsp&nbsp1 &nbsp&nbsp<span style="color: #FF0000;">7</span> &nbsp&nbsp2 + 28 + 7 &nbsp&nbsp37<br>
                                — + 2 + 0,5 = — * <span style="color: #0000FF;">—</span> + — * <span style="color: #FF00FF;">——</span> + — * <span style="color: #FF0000;">—</span> = —————————— = ——<br>
                                7 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<span style="color: #FF0000;">7</span> &nbsp&nbsp<span style="color: #0000FF;">2</span> &nbsp&nbsp1 &nbsp&nbsp<span style="color: #FF00FF;">14</span> &nbsp&nbsp<span style="color: #0000FF;">2</span> &nbsp&nbsp<span style="color: #FF0000;">7</span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp14 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp14
                            </p>

                            <p>
                                Nesta situação, o que fizemos foi transformar o 2 em uma fração de <sup>2</sup>&frasl;<sub>1</sub> e o nosso 0,5 em uma fração de <sup>1</sup>&frasl;<sub>2</sub>.<br>
                                Como a base de <sup>2</sup>&frasl;<sub>1</sub> não modifica o número, podemo só multiplicar as outras entre si e, depois, multiplicar o <sup>2</sup>&frasl;<sub>1</sub> pela fração do resultado, neste caso: <strong>7 * 2 = 14</strong>
                            </p>

                            <h2>Exemplo #03</h2>

                            <p>
                                Agora faremos com uma subtração, que utiliza exatamente o mesmo conseito de igualar as bases.
                            </p>

                            <p class="equation">
                                4 &nbsp&nbsp1 &nbsp&nbsp4 &nbsp&nbsp<span style="color: #FFFF00;">3</span> &nbsp&nbsp1 &nbsp&nbsp<span style="color: #00FF00;">5</span> &nbsp&nbsp12 - 5 &nbsp&nbsp&nbsp7<br>
                                — - — = — * <span style="color: #FFFF00;">—</span> - — * <span style="color: #00FF00;">—</span> = —————— = ——<br>
                                5 &nbsp&nbsp3 &nbsp&nbsp<span style="color: #00FF00;">5</span> &nbsp&nbsp<span style="color: #FFFF00;">3</span> &nbsp&nbsp<span style="color: #FFFF00;">3</span> &nbsp&nbsp<span style="color: #00FF00;">5</span> &nbsp&nbsp&nbsp&nbsp15 &nbsp&nbsp&nbsp&nbsp15
                            </p>

                            <p>
                                Vimos então que o conceito do "<strong><i>a</i> * 1 = <i>a</i></strong>" é muito útil, pois podemos escrever <strong>1</strong> da forma que nos beneficiar mais.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "axioms-5",
                        title: "Aula 05 — Alerta",
                        
                        content: `
                            <h2 style="color: #FF0000">Alerta:</h2>

                            <p style="color: #FF0000" class="equation">
                                &nbsp&nbsp&nbsp&nbspx &nbsp&nbsp&nbsp<br>
                                x + — = 3<br>
                                &nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp&nbsp
                            </p>

                            <h2>Caminho 1:</h2>

                            <p>
                                Como temos uma base de número 2 podemos usar o princípio de igualdade e multiplicar os dois lados da equação por 2.
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2 * x &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                2 * x + ————— = 2 * 3 &nbsp→ &nbsp2x + x = 6<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h2>Caminho 2:</h2>

                            <p>
                                Podemos usar o principio da igualdade nas frações e multiplicar o x por 1, porem, 1 na forma de <sup>2</sup>&frasl;<sub>2</sub>.
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp2 &nbsp&nbspx &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp3x &nbsp&nbsp&nbsp<br>
                                x * — + — = 3 &nbsp→ &nbsp—— = 3<br>
                                &nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h2>Conclusão</h2>

                            <p>
                                Podemos usar qualquer um dos métodos para resolver uma equação, foque em utilizar o que for mais simples para você.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "axioms-6",
                        title: "Aula 06 — Frações: Multiplicação e Divisão",
                        
                        content: `
                            <h2>Multiplicação/Divisão de frasões</h2>

                            <p>
                                Exemplo:
                            </p>

                            <p style="color: #00FF00" class="equation">
                                8 &nbsp&nbsp15<br>
                                — * ——<br>
                                2 &nbsp&nbsp&nbsp5
                            </p>

                            <p>
                                Podemos fazer simplificando as frações, <sup>8</sup>&frasl;<sub>2</sub> é igual a 4 e <sup>15</sup>&frasl;<sub>5</sub> é igual a 3:
                            </p>

                            <p class="equation">
                                8 &nbsp&nbsp15 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                — * —— = 4 * 3 = 12<br>
                                2 &nbsp&nbsp&nbsp5 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Podemos também multiplicar as frações como já aviamos feito antes, multiplicamos as duas partes de cima entre si e as partes da base entre si:
                            </p>

                            <p class="equation">
                                8 * 15 &nbsp&nbsp120 &nbsp&nbsp&nbsp&nbsp<br>
                                —————— = ——— = 12<br>
                                &nbsp2 * 5 &nbsp&nbsp&nbsp10 &nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h2>A regra das Multiplicações:</h2>

                            <p class="equation">
                                a &nbsp&nbspc &nbsp&nbspa * c<br>
                                — * — = —————<br>
                                b &nbsp&nbspd &nbsp&nbspb * d
                            </p>

                            <p>
                                O motivo disso é que por que uma fração é uma divisão.<br>
                                <strong style="color: #00FF00">Divisões</strong> e <strong style="color: #00FF00">Multiplicações</strong> são operações inversas, então não importa a ordem que são feitas, por exemplo:
                            </p>

                            <p class="equation">
                                8 / 2 * 15 / 5 = 4 * 15 / 5 = 60 / 5 = 12<br>
                                <br>
                                ou<br>
                                <br>
                                8 * 15 / 2 / 5 = 120 / 2 / 5 = 60 / 5 = 12
                            </p>

                            <p>
                                Operações de <strong style="color: #00FF00">Adição</strong> e <strong style="color: #00FF00">Subtração</strong> também são inversas, então também não importa a ordem em que são calculadas. Por exemplo:
                            </p>

                            <p class="equation">
                                4 + 6 - 2 = 10 - 2 = 8<br>
                                <br>
                                ou<br>
                                <br>
                                4 - 2 + 6 = 2 + 6 = 8
                            </p>

                            <h2>A regra das Divisões:</h2>

                            <p class="equation">
                                &nbspa &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbsp— &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbspb &nbsp&nbsp&nbspa &nbsp&nbspc &nbsp&nbspa &nbsp&nbspd<br>
                                ——— = — / — = — * —<br>
                                &nbspc &nbsp&nbsp&nbspb &nbsp&nbspd &nbsp&nbspb &nbsp&nbspc<br>
                                &nbsp— &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbspd &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Prova:
                            </p>

                            <p class="equation">
                                &nbsp3 &nbsp&nbsp&nbsp&nbsp&nbsp3 &nbsp&nbsp11 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbsp— &nbsp&nbsp&nbsp&nbsp&nbsp— * —— &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbsp7 &nbsp&nbsp&nbsp&nbsp&nbsp7 &nbsp&nbsp5 &nbsp&nbsp&nbsp&nbsp&nbsp3 &nbsp&nbsp11<br>
                                ———— = ————————— = — * ——<br>
                                &nbsp5 &nbsp&nbsp&nbsp&nbsp&nbsp5 &nbsp&nbsp&nbsp11 &nbsp&nbsp&nbsp7 &nbsp&nbsp5&nbsp<br>
                                &nbsp—— &nbsp&nbsp&nbsp&nbsp—— * —— &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbsp11 &nbsp&nbsp&nbsp&nbsp11 &nbsp&nbsp5 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                No exemplo a cima usamos o princípio da igualdade nas fração, multiplicamos o topo e a base por <sup>11</sup>&frasl;<sub>5</sub>, como <sup>11</sup>&frasl;<sub>5</sub> dividido por <sup>11</sup>&frasl;<sub>5</sub> é 1, a expressão continua igual. Porém <sup>5</sup>&frasl;<sub>11</sub> vezes <sup>11</sup>&frasl;<sub>5</sub>, também é 1, então a parte de baixo da equação é simplificada, todo número dividido por 1 é igual a ele mesmo, restando assim só a multiplicação do topo pela base inversa.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "axioms-7",
                        title: "Aula 07 — Multiplicar Cruzado",
                        
                        content: `
                            <h2>Observação:</h2>

                            <p>
                                Multiplicar uma equação "cruzado":
                            </p>

                            <p class="equation">
                                x &nbsp&nbsp3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbspx &nbsp&nbsp3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                — = — &nbsp&nbsp→ &nbsp&nbsp— ⤨ — &nbsp&nbsp→ &nbsp&nbsp2x = 12<br>
                                4 &nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp4 &nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                            </p>

                            <p>
                                Mas multiplicar cruzado não é uma das regras do jogo da matemática, e sim a consequência.<br>
                                Uma das regras é que tudo que fazemos da mesma forma dos dois lados da equação não altera o seu resultado, ou seja, podemos multiplicar ambos os lados por 4:
                            </p>

                            <p class="equation result">
                                x * 4 &nbsp&nbsp3 * 4 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp12<br>
                                ————— = ————— &nbsp&nbsp→ &nbsp&nbspx = ——<br>
                                &nbsp&nbsp4 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2
                            </p>

                            <p>
                                Como podemos ver, o resultado é exatamente o mesmo, ou seja, uma forma que resolver esses tipos de equações pode ser multiplicando as bases das frações pelos dois lado, dando assim o mesmo resultado que a multiplicação cruzada.<br>
                                Perceba que se multiplicarmos ambos os lados do resultado por 2, teremos o mesmo resultado da multiplicação cruzada:
                            </p>

                            <p class="equation result">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp12 * 2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                x * 2 = —————— &nbsp&nbsp→ &nbsp&nbsp2x = 12<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "axioms-8",
                        title: "Aula 08 — Aplicação Questão do ENEM",
                        
                        content: `
                            <h2 style="color: #FF0000">ENEM 2026: Questão 150</h2>

                            <p>
                                O técnico de um time de voleibol registra o número de jogadas e de acertos, por atleta, em cada fundamento, para verificar os desempenhos dos jogadores. Para que o time tenha um melhor aproveitamento no fundamento bloqueio, ele decide substituir um dos jogadores em quadra por um dos que estão no banco de reservas. O critério a ser adotado é o de escolher o atleta que, no fundamento bloqueio, tenha apresentado o maior número de acertos em relação ao número de jogadas de que tenha participado. Os registros dos cinco atletas que se encontram no banco de reservas, nesse fundamento, estão apresentados no quadro.
                            </p>

                            <div class="table-container">
                                <table class="study-table">
                                    <thead>
                                        <tr>
                                            <th rowspan="2">Atleta</th>
                                            <th colspan="2">Participação em bloqueios</th>
                                        </tr>
                                        <tr>
                                            <th>Número de acertos</th>
                                            <th>Número de jogadas</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        <tr>
                                            <td>I</td>
                                            <td>20</td>
                                            <td>30</td>
                                        </tr>
                                        <tr>
                                            <td>II</td>
                                            <td>10</td>
                                            <td>34</td>
                                        </tr>
                                        <tr>
                                            <td>III</td>
                                            <td>19</td>
                                            <td>32</td>
                                        </tr>
                                        <tr>
                                            <td>IV</td>
                                            <td>3</td>
                                            <td>4</td>
                                        </tr>
                                        <tr>
                                            <td>V</td>
                                            <td>8</td>
                                            <td>10</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <p>
                                Qual dos atletas do banco de reservas o treinador deve colocar em quadra?<br>
                                a) I<br>
                                b) II<br>
                                c) III<br>
                                d) IV<br>
                                e) V
                            </p>

                            <h2 style="color: #00FF00">Resolução:</h2>

                            <p>
                                Vamos começar analizando os atletas:
                            </p>

                            <h2>
                                Atleta 1:
                            </h2>

                            <p class="equation">
                                20<br>
                                ——<br>
                                30
                            </p>

                            <h2>
                                Atleta 2:
                            </h2>

                            <p class="equation">
                                10<br>
                                ——<br>
                                34
                            </p>

                            <p>
                                Ele jogou mais que o Atleta 1 e fez menos bloqueios, então descartamos.
                            </p>

                            <h2>
                                Atleta 3:
                            </h2>

                            <p class="equation">
                                19<br>
                                ——<br>
                                32
                            </p>

                            <p>
                                Também jogou mais que o Atleta 1 e fez menos bloqueios, então descartamos.
                            </p>

                            <h2>
                                Atleta 4:
                            </h2>

                            <p class="equation">
                                3<br>
                                —<br>
                                4
                            </p>

                            <p>
                                Vamos usar o princípio da igualdade para ver se ele é melhor que o primeiro.<br>
                                Primeiro o atleta 1:
                            </p>

                            <p class="equation">
                                20 &nbsp&nbsp4 &nbsp&nbsp&nbsp80<br>
                                —— * — = ———<br>
                                30 &nbsp&nbsp4 &nbsp&nbsp120
                            </p>

                            <p>
                                E agora o atleta 4:
                            </p>

                            <p class="equation">
                                3 &nbsp&nbsp30 &nbsp&nbsp&nbsp90<br>
                                — * —— = ———<br>
                                4 &nbsp&nbsp30 &nbsp&nbsp120<br>
                            </p>

                            <p>
                                Vimos que o atleta 4 tem mais aproveitamento que o atleta 1, logo, descartamos o atleta 1.
                            </p>

                            <h2>
                                Atleta 5:
                            </h2>

                            <p class="equation">
                                8 <br>
                                ——<br>
                                10
                            </p>

                            <p>
                                Agora precisamos comparar da mesma forma os atletas 4 e 5.<br>
                                O atleta 4:
                            </p>

                            <p class="equation">
                                3 &nbsp&nbsp10 &nbsp&nbsp30<br>
                                — * —— = ——<br>
                                4 &nbsp&nbsp10 &nbsp&nbsp40
                            </p>

                            <p>
                                O atleta 5:
                            </p>

                            <p class="equation">
                                8 &nbsp&nbsp&nbsp4 &nbsp&nbsp32<br>
                                —— * — = ——<br>
                                10 &nbsp&nbsp4 &nbsp&nbsp40<br>
                            </p>

                            <p>
                                Assim vimos que o atleta 5 é o que tem o melhor aproveitamento em bloqueios.
                            </p>

                            <h2 style="color: #0000FF">Resposta:</h2>

                            <p>
                                O atleta 5 tem o maior aproveitamento.<br>
                                A opçãos correta é a alternativa "e) V".
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "axioms-9",
                        title: "Aula 09 — Aprofundamento: O problema das torneiras",
                        
                        content: `
                            <h2>O problema das torneiras</h2>

                            <h3>Exemplo #01:</h3>

                            <p>
                                Torneira A: Leva 6 horas para encher o tanque<br>
                                Torneira B: Leva 8 horas para encher o tanque<br>
                                Quanto tempo leva com as duas ligadas?
                            </p>

                            <p>
                                Para começar, vamos supor um valor em litros para o tanque, já que o exercício não nos da um valor específico.<br>
                                O ideal é usar um valor que facilite as contas, um valor que seja divisível, tanto por 6, quanto por 8. A multiplicação dos dois é 48, mas como ambos são multiplos de 2, podemos usar a metade disso, ou seja, 24.<br>
                            </p>

                            <p>
                                Depois que estipulamos um valor vamos calcular o quanto cada torneira enche por hora.
                                A Torneira A enche 24 litros em 6 horas:
                            </p>

                            <p class="equation">
                                24 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                —— = 4 L/h<br>
                                6 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                A Torneira B enche 24 litros em 8 horas:
                            </p>

                            <p class="equation">
                                24 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                —— = 3 L/h<br>
                                8 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Com isso descobrimos a vazão das duas torneiras, então sabemos que a vazão das duas juntas é 3 + 4, ou seja, 7 L/h. A partir disso podemos usar a proporção:
                            </p>

                            <p class="equation">
                                7L &nbsp&nbsp14L &nbsp&nbsp21L &nbsp&nbsp24L<br>
                                —— = ——— = ——— = ———<br>
                                1h &nbsp&nbsp&nbsp2h &nbsp&nbsp&nbsp3h &nbsp&nbsp&nbspxh
                            </p>

                            <p>
                                Agora usamos as regras do jogo para determinar o quanto x vale:
                            </p>

                            <p class="equation">
                                7 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp24 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp7x &nbsp&nbsp24 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                — * x = —— * x &nbsp&nbsp→ &nbsp&nbsp7x = 24 &nbsp&nbsp→ &nbsp&nbsp—— = —— &nbsp&nbsp→ &nbsp&nbspx ≃ 3,4h<br>
                                1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbspx &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp7 &nbsp&nbsp&nbsp7 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>
                        `,

                        exercises: []
                    }
                ]
            },

            {
                id: "decimals",
                title: "Decimais e Porcentagem: Uma Linguagem Diferente",
                description: "Módulo sobre números decimais e porcentagem.",

                lessons: [
                    {
                        id: "decimals-1",
                        title: "Aula 01 — Decimais: Soma e Subtração",
                        
                        content: `
                            <h2>Números Decimais</h2>

                            <h3>Soma/Subtração</h3>

                            <p>
                                É sempre possível interpretar com uma soma de frações.
                            </p>

                            <h3>Exemplo #01:</h3>

                            <p>
                                Você pode separar a vírgula do número inteiro:
                            </p>

                            <p class="equation">
                                4,5 + 2,5 = 4 + 2 + 0,5 + 0,5 = 6 + 1 = 7
                            </p>

                            <p>
                                Você também pode utilizar o princípio da igualdade de frações para tirar a vírgula:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp10 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp10 &nbsp&nbsp45 &nbsp&nbsp25 &nbsp&nbsp70 &nbsp&nbsp&nbsp<br>
                                4,5 * —— + 2,5 * —— = —— + —— = —— = 7<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp10 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp10 &nbsp&nbsp10 &nbsp&nbsp10 &nbsp&nbsp10 &nbsp&nbsp&nbsp
                            </p>

                            <h3>Exemplo #02:</h3>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp451 - 212 &nbsp&nbsp239 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                4,51 - 2,12 = 4,51 * ——— - 2,12 * ——— = ————————— = ——— = 2,39<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h3>Exemplo #03:</h3>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp738 + 110 &nbsp&nbsp848 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                7,38 + 1,1 = 7,38 * ——— + 1,1 * ——— = ————————— = ——— = 8,48<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "decimals-2",
                        title: "Aula 02 — Decimais: Multiplicação e Divisão",
                        
                        content: `
                            <h2>Números Decimais</h2>

                            <h3>Multiplicação/Divisão</h3>

                            <p>
                                Se interpretarmos como frações é basicamente multiplicar e dividir frações.
                            </p>

                            <h3>Exemplo #01:</h3>

                            <p class="equation">
                                15,2<br>
                                ————<br>
                                &nbsp&nbsp5&nbsp
                            </p>

                            <p>
                                Caminho 1:
                            </p>

                            <p class="equation">
                                15 + 0,2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp0,2 &nbsp&nbsp<strong style="color: #00FF00">2</strong> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp0,4 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                ———————— = 3 + ——— * <strong style="color: #00FF00">—</strong> = 3 + ——— = 3 + 0,04 = 3,04<br>
                                &nbsp&nbsp&nbsp&nbsp5 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp5 &nbsp&nbsp&nbsp<strong style="color: #00FF00">2</strong> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp10 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Caminho 2:
                            </p>

                            <p class="equation">
                                15,2 &nbsp&nbsp<strong style="color: #00FF00">2</strong> &nbsp&nbsp30,4 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                ———— * <strong style="color: #00FF00">—</strong> = ———— = 3,04<br>
                                &nbsp&nbsp5 &nbsp&nbsp&nbsp<strong style="color: #00FF00">2</strong> &nbsp&nbsp&nbsp10 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Como podemos ver, podemos usar as "regras do jogo" que aprendemos para manipular qualquer conta, do melhor jeito possível que facilite para nós.
                            </p>

                            <h3>Exemplo #02:</h3>

                            <p class="equation">
                                2,08<br>
                                ————<br>
                                &nbsp0,4
                            </p>

                            <p>
                                Caminho 1:
                            </p>

                            <p class="equation">
                                2,08 &nbsp&nbsp100 &nbsp&nbsp208 &nbsp&nbsp200 + 8 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp8 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                ———— * ——— = ——— = ——————— = 5 + —————— = 5 + 0,2 = 5,2<br>
                                &nbsp0,4 &nbsp&nbsp100 &nbsp&nbsp&nbsp40 &nbsp&nbsp&nbsp&nbsp&nbsp40 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp4 * 10 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Caminho 2:
                            </p>

                            <p class="equation">
                                2,08 &nbsp&nbsp5 &nbsp&nbsp10,4 &nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                ———— * — = ———— = 5,2<br>
                                &nbsp0,4 &nbsp&nbsp5 &nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h3>Exemplo #03:</h3>

                            <p class="equation">
                                4,13 * 0,2
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #00FF00">100</strong> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #00FF00">10</strong> &nbsp&nbsp413 &nbsp&nbsp2 &nbsp&nbsp&nbsp826 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                4,13 * <strong style="color: #00FF00">———</strong> * 0,2 * <strong style="color: #00FF00">——</strong> = ——— * —— = ———— = 0,826<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #00FF00">100</strong> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #00FF00">10</strong> &nbsp&nbsp100 &nbsp&nbsp10 &nbsp&nbsp1000 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h3>Exemplo #04:</h3>

                            <p class="equation">
                                18,06<br>
                                —————<br>
                                &nbsp0,03
                            </p>

                            <p class="equation">
                                18,06 &nbsp&nbsp<strong style="color: #00FF00">100</strong> &nbsp&nbsp1806 &nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                ————— * <strong style="color: #00FF00">———</strong> = ———— = 602<br>
                                &nbsp0,03 &nbsp&nbsp<strong style="color: #00FF00">100</strong> &nbsp&nbsp&nbsp&nbsp3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h3>Exemplo #05:</h3>

                            <p class="equation">
                                22,5 &nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                ———— * 1,4<br>
                                0,15 &nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p class="equation">
                                &nbsp225 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbsp——— &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbsp&nbsp15 &nbsp&nbsp&nbsp14 &nbsp&nbsp225 &nbsp&nbsp100 &nbsp&nbsp14 &nbsp&nbsp225 * 14 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                ————— * —— = ——— * ——— * —— = ———————— = 15 * 14 = 210<br>
                                &nbsp15 &nbsp&nbsp&nbsp&nbsp10 &nbsp&nbsp&nbsp10 &nbsp&nbsp&nbsp15 &nbsp&nbsp10 &nbsp&nbsp&nbsp&nbsp&nbsp15 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbsp——— &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "decimals-3",
                        title: "Aula 03 — Porcentagem",
                        
                        content: `
                            <h2>Porcentagem</h2>

                            <p>
                                Apenas um linguagem diferente!
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp20 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                20% = ——— = 0,2<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h3>Exemplo:</h3>

                            <p>
                                <b>Fábrica A:</b> 83 relógios com defeito a cada 415 relógios feitos.<br>
                                <b>Fábrica B:</b> 105 relógios com defeito a cada 625 relógios feitos.
                            </p>

                            <p class="equation">
                                <strong style="color: #00FF00">Fábrica A</strong><br>
                                <br>
                                83 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp20 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                ——— = 0,2 = ——— = 20%<br>
                                415 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p class="equation">
                                <strong style="color: #00FF00">Fábrica B</strong><br>
                                <br>
                                105 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp16,8 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                ——— = 0,168 = ———— = 16,8%<br>
                                625 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Desta forma vimos que a Fábrica B tem uma melhor produção, pois tem uma porcentagem menor de falhas.<br>
                                Usamos a porcentagem como uma análise de fração em base de 100.
                            </p>

                            <h3>Exemplo #01:</h3>

                            <p>
                                Metade de 24:
                            </p>

                            <p>
                                Método 1:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp&nbsp&nbsp<br>
                                24 * — = 24<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Método 2:
                            </p>

                            <p class="equation">
                                24 * 0,5 = 12
                            </p>

                            <p>
                                Método 3:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp50 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                24 * ——— = 24 * 50% = 12<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Note que todos os multiplicadores que usamos são a mesma coisa:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp50 &nbsp&nbsp&nbsp1 &nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                50% = ——— = — = 0,5<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp100 &nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h3>Exemplo #02:</h3>

                            <p>
                                32% * 400 = ?
                            </p>

                            <p class="equation">
                                32 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp32 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                ——— * 400 = —— * 4 = 128<br>
                                100 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h3>Exemplo #03:</h3>

                            <p>
                                10% * 50% = ?
                            </p>

                            <p class="equation">
                                10 &nbsp&nbsp&nbsp50 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp500 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp5 &nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                ——— * ——— = ————————— = ——— = 5%<br>
                                100 &nbsp&nbsp100 &nbsp&nbsp100 * 100 &nbsp&nbsp100 &nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h3>Exemplo #04:</h3>

                            <p>
                                40% * <sup>120,5</sup>&frasl;<sub>0,1</sub> = ?
                            </p>

                            <p class="equation">
                                4 &nbsp&nbsp&nbsp1205 &nbsp&nbsp4820 &nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                —— * ———— = ———— = 482<br>
                                10 &nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp&nbsp&nbsp10 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h3>Exemplo #05:</h3>

                            <p>
                                <sup>20%</sup>&frasl;<sub>60%</sub> * 70% = ?
                            </p>

                            <p class="equation">
                                20 &nbsp&nbsp&nbsp100 &nbsp&nbsp70 &nbsp&nbsp&nbsp20 &nbsp&nbsp70 &nbsp&nbsp&nbsp1 &nbsp&nbsp70 &nbsp&nbsp&nbsp70 &nbsp&nbsp&nbsp7&nbsp<br>
                                ——— * ——— * ——— = —— * ——— = — * ——— = ——— = ——<br>
                                100 &nbsp&nbsp&nbsp60 &nbsp&nbsp100 &nbsp&nbsp60 &nbsp&nbsp100 &nbsp&nbsp3 &nbsp&nbsp100 &nbsp&nbsp300 &nbsp&nbsp30
                            </p>

                            <h3>Exemplo #06:</h3>

                            <p>
                                10% * 1500 = ?
                            </p>

                            <p class="equation">
                                10 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp1500 &nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                ——— * 1500 = —— * 1500 = ———— = 150<br>
                                100 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp10 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp10 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h3>Exemplo #07:</h3>

                            <p>
                                20% * 1500 = ?
                            </p>

                            <p class="equation">
                                2 * 10% * 1500 = 2 * 150 = 300
                            </p>

                            <h3>Exemplo #08:</h3>

                            <p>
                                25% * 1500 = ?
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp150 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                (20% + 5%) * 1500 = 300 + ——— = 300 + 75 = 375<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "decimals-4",
                        title: "Aula 04 — Porcentagem: Vestibular",
                        
                        content: `
                            <h2>Vestibulares e Concursos</h2>

                            <h3>ENEM</h3>

                            <p>
                                Um contribuinte que vende mais de R$ 20 mil de ações em Bolsa de Valores em um mês deverá pagar Imposto de Renda. O pagamento para a Receita Federal consistirá em 15% do lucro obtido com a venda das ações.<br>
                                Um contribuinte que vende por R$ 34 mil um lote de ações que custou R$ 26 mil terá de pagar de Imposto de Renda à Receita Federal o valor de:<br>
                                <br>
                                a) R$ 900,00<br>
                                b) R$ 1200,00<br>
                                c) R$ 2100,00<br>
                                d) R$ 3900,00<br>
                                e) R$ 5100,00
                            </p>

                            <p>
                                Primeiro calculamos o lucro:
                            </p>

                            <p class="equation">
                                L = 34K - 26K = 8K = 8000
                            </p>

                            <p>
                                Agora calculamos os 15% do lucro, podemos calcular 10% e depois adicionar a metade.
                            </p>

                            <p class="equation">
                                8000 * 10% + 8000 / 2 * 10% = 800 + 400 = 1200
                            </p>

                            <p>
                                Ou seja, resposta "b) R$ 1200,00".
                            </p>

                            <h3>ENEM</h3>

                            <p>
                                Uma organização não governamental divulgou um levantamento de dados realizado em algumas cidades brasileiras sobre saneamento básico. Os resultados indicam que somente 36% do esgoto gerado nessas cidades é tratado, o que mostra que 8 bilhões de litros de esgoto sem nenhum tratamento são lançados todos os dias nas águas.<br>
                                Uma campanha para melhorar o saneamento básico nessas cidades tem como meta a redução da quantidade de esgoto lançado nas águas diariamente, sem tratamento para 4 bilhões de litros nos próximos meses.<br>
                                Se o volume de esgoto gerado permanecer o mesmo e a meta dessa campanha se concretizar, o percentual de esgoto tratado passará a ser:<br>
                                <br>
                                a) 72%<br>
                                b) 68%<br>
                                c) 64%<br>
                                d) 54%<br>
                                e) 18%<br>
                            </p>

                            <p>
                                Primeiro pegamos qual a porcentagem de esgoto não tratado:
                            </p>

                            <p class="equation">
                                100% - 36% = 64%
                            </p>

                            <p>
                                Depois vimos qual a nova porcentagem desejada:
                            </p>

                            <p class="equation">
                                4 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                — * 64% = 0,5 * 64% = 32%<br>
                                8 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Por fim, calculamos a porcentagem de esgoto que será tratado:
                            </p>

                            <p class="equation">
                                100% - 32% = 68%
                            </p>

                            <p>
                                Ou seja, a resposta correta é "b) 68%".
                            </p>
                        `,

                        exercises: []
                    }
                ]
            },

            {
                id: "factorization",
                title: "Fatoração: As Regras da Multiplicação",
                description: "Módulo sobre fatoração.",

                lessons: [
                    {
                        id: "factorization-1",
                        title: "Aula 01 — Os Axiomas: Soma e Subtração",
                        
                        content: `
                            <h2>Fatoração: As Regras da Multiplicação</h2>

                            <h2>1. Os axiomas da aritimética</h2>

                            <h3>Adição/Subtração</h3>

                            <p>
                                a) <strong style="color: #0000FF">a</strong> + <strong style="color: #FF0000">b</strong> = <strong style="color: #FF0000">b</strong> + <strong style="color: #0000FF">a</strong> (Comutatividade)<br>
                                Exemplo: <strong style="color: #0000FF">7</strong> + <strong style="color: #FF0000">11</strong> = 18 = <strong style="color: #FF0000">11</strong> + <strong style="color: #0000FF">7</strong>
                            </p>

                            <p>
                                b) <strong style="color: #0000FF">a</strong> + (<strong style="color: #FF0000">b</strong> + <strong style="color: #00FF00">c</strong>) = (<strong style="color: #0000FF">a</strong> + <strong style="color: #FF0000">b</strong>) + <strong style="color: #00FF00">c</strong> (Associatividade)<br>
                                Exemplo: <strong style="color: #0000FF">7</strong> + <strong style="color: #FF0000">11</strong> + <strong style="color: #00FF00">2</strong> = 18 + <strong style="color: #00FF00">2</strong> = <strong style="color: #0000FF">7</strong> + 13 = 9 + <strong style="color: #FF0000">11</strong> = 20
                            </p>

                            <p>
                                c) <strong style="color: #0000FF">a</strong> + 0 = 0 + <strong style="color: #0000FF">a</strong> = <strong style="color: #0000FF">a</strong> (Existência do Elemento Neutro)<br>
                                Exemplo: <strong style="color: #0000FF">17</strong> + 0 = <strong style="color: #0000FF">17</strong>
                            </p>

                            <p>
                                d) <strong style="color: #0000FF">a</strong> + (<strong style="color: #0000FF">-a</strong>) = 0 (Existência do Elemento Oposto)<br>
                                Exemplo: <strong style="color: #0000FF">7</strong> + (<strong style="color: #0000FF">-7</strong>) = 0
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "factorization-2",
                        title: "Aula 02 — Os Axiomas: Multiplicação e Divisão",
                        
                        content: `
                            <h2>Multiplicação/Divisão</h2>

                            <h3><i style="color: #0000FF">a</i> * <i style="color: #FF0000">b</i> = <i style="color: #FF0000">b</i> * <i style="color: #0000FF">a</i> (Comutatividade)</h3>

                            <p>
                                Exemplo: <strong style="color: #0000FF">7</strong> * <strong style="color: #FF0000">3</strong> = <strong style="color: #FF0000">3</strong> * <strong style="color: #0000FF">7</strong> = 21
                            </p>

                            <h3><i style="color: #0000FF">a</i> * (<i style="color: #FF0000">b</i> * <i style="color: #00FF00">c</i>) = (<i style="color: #0000FF">a</i> * <i style="color: #FF0000">b</i>) * <i style="color: #00FF00">c</i> (Associatividade)</h3>

                            <p>
                                Exemplo: <i style="color: #0000FF">5</i> * <i style="color: #FF0000">2</i> * <i style="color: #00FF00">3</i> = 10 * <i style="color: #00FF00">3</i> = 15 * <i style="color: #FF0000">2</i> = <i style="color: #0000FF">5</i> * 6 = 30
                            </p>

                            <h3><i style="color: #0000FF">a</i> * 1 = <i style="color: #0000FF">a</i> (Existência do Elemento Neutro)</h3>

                            <p>
                                Exemplo: <strong style="color: #0000FF">17,2</strong> * 1 = <strong style="color: #0000FF">17,2</strong>
                            </p>

                            <h3><i style="color: #0000FF">a</i> * ( <i style="color: #0000FF">a</i><strong style="color: #FF0000"><sup>-1</sup></strong> ) = <i style="color: #0000FF">a</i> * <strong style="color: #FF0000"><sup>1</sup>&frasl;</strong><i style="color: #0000FF"><sub>a</sub></i> = <strong style="color: #FF0000">1</strong> (Existência do Elemento Inverso)</h3>

                            <p>
                                Exemplo: <strong style="color: #0000FF">7</strong> * <strong style="color: #0000FF">7</strong><strong style="color: #FF0000"><sup>-1</sup></strong> = <strong style="color: #0000FF">7</strong> * <strong style="color: #FF0000"><sup>1</sup>&frasl;</strong><strong style="color: #0000FF"><sub>7</sub></strong> = <strong style="color: #FF0000">1</strong><br>
                                Todo <strong style="color: #0000FF">número</strong>, <i style="color: #00FF00">exeto o zero</i>, possui <strong style="color: #FF0000">inverso</strong>.
                            </p>

                            <h3><i style="color: #0000FF">a</i> * (<i style="color: #FF0000">b</i> + <i style="color: #00FF00">c</i>) = <i style="color: #0000FF">a</i> * <i style="color: #FF0000">b</i> + <i style="color: #0000FF">a</i> * <i style="color: #00FF00">c</i> (Distributividade)</h3>

                            <p>
                                Exemplo: <strong style="color: #0000FF">5</strong> * (<strong style="color: #FF0000">2</strong> + <strong style="color: #00FF00">3</strong>) = <strong style="color: #FF0000">10</strong> + <strong style="color: #00FF00">15</strong> = 25<br>
                                <strong style="color: #0000FF">5</strong> * (<strong style="color: #FF0000">2</strong> + <strong style="color: #00FF00">3</strong>) = <strong style="color: #0000FF">5</strong> * 5 = 25
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "factorization-3",
                        title: "Aula 03 — Observação: Dividir vs Multiplicar",
                        
                        content: `
                            <h2>Observação</h2>

                            <p>
                                Vimos a comutatividade na aula passada: <i style="color: #0000FF">a</i> * <i style="color: #FF0000">b</i> = <i style="color: #FF0000">b</i> * <i style="color: #0000FF">a</i>
                            </p>

                            <p>
                                Porém, quem está mais atento pode perceber que na divisão não é exatamente assim: <strong style="color: #0000FF"><sup>18</sup></strong>&frasl;<strong style="color: #FF0000"><sub>2</sub></strong> ≠ <strong style="color: #FF0000"><sup>2</sup></strong>&frasl;<strong style="color: #0000FF"><sub>18</sub></strong>
                            </p>

                            <h2>Explicação</h2>

                            <p>
                                Dividir é o mesmo que multiplicar pelo inverso!
                            </p>

                            <p>
                                Ou seja a divisão pode ser escrita dessa forma: <strong style="color: #0000FF"><sup>18</sup></strong>&frasl;<strong style="color: #FF0000"><sub>2</sub></strong> = <strong style="color: #0000FF">18</strong> * <sup>1</sup>&frasl;<strong style="color: #FF0000"><sub>2</sub></strong><br>
                                Agora a comutatividade se aplica: <strong style="color: #0000FF">18</strong> * <sup>1</sup>&frasl;<strong style="color: #FF0000"><sub>2</sub></strong> = <sup>1</sup>&frasl;<strong style="color: #FF0000"><sub>2</sub></strong> * <strong style="color: #0000FF">18</strong>
                            </p>

                            <h2>Conclusão</h2>

                            <p>
                                Concluímos então que os axiomas vistos na aula passada também funcionam com a divisão, sendo que ela é uma multiplicação do valor inverso.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "factorization-4",
                        title: "Aula 04 — Aplicando as Regras (O elemento neutro)",
                        
                        content: `
                            <h3>Usando as regras do jogo</h3>

                            <h2>Exemplo #01:</h2>

                            <p>
                                <i style="color: #0000FF">a</i> * 1 = 1 * <i style="color: #0000FF">a</i> = <i style="color: #0000FF">a</i> (Existência do Elemento Neutro)<br>
                                Ou seja:
                            </p>

                            <p class="equation">
                                <strong style="color: #0000FF">2</strong> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #0000FF">2</strong><br>
                                <strong style="color: #0000FF">—</strong> * 1 = <strong style="color: #0000FF">—</strong><br>
                                <strong style="color: #0000FF">3</strong> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #0000FF">3</strong>
                            </p>

                            <p>
                                Este axioma já estava sendo usado até agora, quando precisávamos fazer soma ou subtração entre frações. Note que <strong style="color: #0000FF">1</strong> é a mesma coisa que <strong style="color: #0000FF"><sup>4</sup>&frasl;<sub>4</sub></strong>:
                            </p>

                            <p class="equation">
                                <strong style="color: #0000FF">2</strong> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #0000FF">2</strong> &nbsp&nbsp4 &nbsp&nbsp8&nbsp<br>
                                <strong style="color: #0000FF">—</strong> * 1 = <strong style="color: #0000FF">—</strong> * — = ——<br>
                                <strong style="color: #0000FF">3</strong> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #0000FF">3</strong> &nbsp&nbsp4 &nbsp&nbsp12
                            </p>

                            <h2>Exemplo #02:</h2>

                            <p>
                                <i style="color: #0000FF">a</i> * ( <i style="color: #0000FF">a</i><strong style="color: #FF0000"><sup>-1</sup></strong> ) = <i style="color: #0000FF">a</i> * <strong style="color: #FF0000"><sup>1</sup>&frasl;</strong><i style="color: #0000FF"><sub>a</sub></i> = <strong style="color: #FF0000">-1</strong> (Existência do Elemento Inverso)
                            </p>

                            <p>
                                Este axioma pode ser visto usando o elemento inverso:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #FF0000">7</strong> &nbsp&nbsp1 &nbsp&nbsp22<br>
                                7 + — = <strong style="color: #0000FF">3</strong> * <strong style="color: #FF0000">—</strong> + — = ——<br>
                                &nbsp&nbsp&nbsp&nbsp3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #0000FF">3</strong> &nbsp&nbsp3 &nbsp&nbsp&nbsp3
                            </p>

                            <p>
                                Mas também pode ser visto usando o elemento neutro:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp3 &nbsp&nbsp1 &nbsp&nbsp22<br>
                                <strong style="color: #0000FF">7</strong> * — + — = ——<br>
                                &nbsp&nbsp&nbsp&nbsp3 &nbsp&nbsp3 &nbsp&nbsp&nbsp3
                            </p>

                            <h2>Exemplo #03:</h2>

                            <p>
                                <i style="color: #0000FF">a</i> * (<i style="color: #FF0000">b</i> + <i style="color: #00FF00">c</i>) = <i style="color: #0000FF">a</i> * <i style="color: #FF0000">b</i> + <i style="color: #0000FF">a</i> * <i style="color: #00FF00">c</i> (Distributividade)<br>
                                Vamos ver aqui a seguinte ideia: (+) * (-) = (-)
                            </p>

                            <p class="equation">
                                <strong style="color: #0000FF">5</strong> * (<strong style="color: #00FF00">-3</strong> + <strong style="color: #FF0000">3</strong>) = <strong style="color: #0000FF">5</strong> * 0 = 0<br>
                                <br>
                                ou<br>
                                <br>
                                <strong style="color: #0000FF">5</strong> * (<strong style="color: #00FF00">-3</strong> + <strong style="color: #FF0000">3</strong>) = <strong style="color: #0000FF">5</strong> * (<strong style="color: #00FF00">-3</strong>) + <strong style="color: #0000FF">5</strong> * <strong style="color: #FF0000">3</strong> = -15 + 15 = 0
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "factorization-5",
                        title: "Aula 05 — Ordem das Operações",
                        
                        content: `
                            <h2>A Ordem das Operções</h2>

                            <p>
                                Por convenção assume-se que a multiplicação/divisão devem ser feitas primeiro do que adição/subtração.
                            </p>

                            <h2>Exemplos:</h2>

                            <p>
                                i) 4 * 2 + 8, assumimos que seja (4 * 2) + 8, que é igual a 16<br>
                                ii) 17 - 12 : 2, assumimos que seja 17 - (<sup>12</sup>&frasl;<sub>2</sub>), que é igual a 11
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "factorization-6",
                        title: "Aula 06 — Fatoração e Produtos Notáveis 01",
                        
                        content: `
                            <h2>Fatoração</h2>

                            <h3>Exemplo #01:</h3>

                            <p class="equation">
                                7 * 72 + 56 * 18
                            </p>

                            <p>
                                Podemos escrever o 72 como se fosse 18 * 4 e o 56 como 7 * 4 * 2:
                            </p>

                            <p class="equation">
                                7 * 18 * 4 + 7 * 4 * 2 * 18
                            </p>

                            <p>
                                Perceba que teremos uma pultiplicação de 4, 7 e 18 nos dois lados da soma, podemos então aplicar a distributiva:
                            </p>

                            <p class="equation">
                                4 * 7 * 18 * (1 + 2) = 4 * 7 * 18 * 3
                            </p>

                            <p>
                                Agora fica muito mais fácil fazer a multiplicação:
                            </p>

                            <p class="equation">
                                4 * 7 * 18 * 3 = 72 * 21 = 1512
                            </p>

                            <h3>Exemplo #02:</h3>

                            <p class="equation">
                                6 * 12 + 24 * 7
                            </p>

                            <p>
                                Novamente fatoramos os números, neste caso vamos fatorar o 6 e o 24:
                            </p>

                            <p class="equation">
                                3 * 2 * 12 + 12 * 2 * 7
                            </p>

                            <p>
                                E obtivemos o mesmo padrão de antes, ambos sendo multiplicados por mais de um número igual:
                            </p>

                            <p class="equation">
                                2 * 12 * (3 + 7)
                            </p>

                            <p>
                                E agora fica extremamente fácil de calcular:
                            </p>

                            <p class="equation">
                                2 * 12 * (3 + 7) = 24 * 10 = 240
                            </p>

                            <h3>Exemplo #03:</h3>

                            <p class="equation">
                                6 * (x + 1) + 17y * (x + 1)
                            </p>

                            <p>
                                É a mesma coisa, porém agora fatoramos com letras:
                            </p>

                            <p class="equation">
                                (x + 1) * (6 + 17y)
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "factorization-7",
                        title: "Aula 07 — Fatoração e Produtos Notáveis 02",
                        
                        content: `
                            <h2>Produtos Notáveis</h2>

                            <h3>a) (<i>a</i> + <i>b</i>)² (Quadrado da Soma)</h3>

                            <p>
                                Este 2 é a potência, isso demontra uma quantidade de multiplicações que um número tem que fazer com ele mesmo:
                            </p>

                            <p class="equation">
                                (a + b)² = (a + b) * (a + b)
                            </p>

                            <p>
                                Como funciona essa multiplicação?<br>
                                Podemos substituir um (<i>a</i> + <i>b</i>) por um <i>x</i> e usar distributiva para demonstrar:
                            </p>

                            <p class="equation">
                                (a + b) * <strong style="color: #00FF00">(a + b)</strong> = (a + b) * <strong style="color: #00FF00">x</strong> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbsp&nbsp&nbsp&nbsp<strong style="color: #00FF00">x</strong> * a + <strong style="color: #00FF00">x</strong> * b = <strong style="color: #00FF00">(a + b)</strong> * a + <strong style="color: #00FF00">(a + b)</strong> * b<br>
                                aa + ab + ab + bb = a² + 2ab + b² &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Então:
                            </p>

                            <p class="equation">
                                (a + b)² ≠ a² + b² &nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                (a + b)² = a² + 2ab + b²
                            </p>

                            <h3>b) (<i>a</i> - <i>b</i>)² (Quadrado da Diferença)</h3>

                            <p>
                                Para facilitar, você pode multiplicar cada termo por cada termo, ao invés de substituir e aplicar a distributiva:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp(a - b)² = a * a + a * (-b) + (-b) * a + (-b) * (-b)<br>
                                a² - ab - ab + b² = a² -2ab + b² &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Deu algo parecido com a primeira:
                            </p>

                            <p class="equation">
                                (a - b)² = a² -2ab + b²
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "factorization-8",
                        title: "Aula 08 — Fatoração e Produtos Notáveis 03",
                        
                        content: `
                            <h2>Produtos Notáveis</h2>

                            <h3>c) <i>a</i>² - <i>b</i>² (Diferença dos Quadrados)</h3>

                            <p>
                                O resultado da Diferença dos Quadros é igual a: (a + b) * (a - b)<br>
                                Vamos comprovar que isto é verdadeiro:
                            </p>

                            <p class="equation">
                                (a + b) * (a - b) = a * a + a * (-b) + b * a + b * (-b)<br>
                                a² - ab + ab - b² = a² - b² &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h3>Exemplo de uso:</h3>

                            <p class="equation">
                                121² - 120² = (121 + 120) * (121 - 120)<br>
                                &nbsp&nbsp&nbsp&nbsp241 * 1 = 241 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "factorization-9",
                        title: "Aula 09 — Fatoração e Produtos Notáveis 03 (fazendo de trás pra frente)",
                        
                        content: `
                            <h2>Complemento:</h2>

                            <p>
                                Vimos que <i style="color: #00FF00">a² - b²</i> é igual a <i style="color: #00FF00">(a + b) * (a - b)</i>, e conferimos que é verdadeiro.<br>
                                Mas e se não soubessemos o resultado?
                            </p>

                            <p>
                                Seja <i style="color: #00FF00">a = p + q</i> e <i style="color: #00FF00">b = p - q</i>:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #00FF00">a² - b²</strong> = (p + q)² - (p - q)²<br>
                                (p² + 2pq + q²) - (p² - 2pq + q²) = <strong style="color: #00FF00">4pq</strong> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Assim transformamos o <i style="color: #00FF00">a² - b²</i> em <i style="color: #00FF00">4pq</i><br>
                                Agora vamos somar as equações que temos <i style="color: #00FF00">a = p + q</i> e <i style="color: #00FF00">b = p - q</i>:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbspa = p + q &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbsp&nbsp&nbsp&nbspb = p - q &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                <br>
                                a + b = p + q + p - q<br>
                                a + b = <strong style="color: #00FF00">2p</strong> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Assim chegamos ao valor de: <i style="color: #00FF00">p = <sup>a + b</sup>&frasl;<sub>2</sub></i><br>
                                Agora vamos subtrair as equações <i style="color: #00FF00">a = p + q</i> e <i style="color: #00FF00">b = p - q</i> para tentar obter o valor de <i style="color: #00FF00">q</i>:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbspa = p + q &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbsp&nbsp&nbsp&nbspb = p - q &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                <br>
                                a - b = p + q - p + q<br>
                                a - b = <strong style="color: #00FF00">2q</strong> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Assim chegamos ao valor de: <i style="color: #00FF00">q = <sup>a - b</sup>&frasl;<sub>2</sub></i><br>
                                E agora voltamos para o <i style="color: #00FF00">a² - b² = 4pq</i> que conseguimos antes e substituímos o <i style="color: #00FF00">4pq</i> pelos novos valores que conseguimos:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbspa + b &nbsp&nbspa - b &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                <strong style="color: #00FF00">a² - b²</strong> = 4 * ————— * ————— = <strong style="color: #00FF00">(a + b) * (a - b)</strong><br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                E aí finalmente chegamos no <i style="color: #00FF00">a² - b² = (a + b) * (a - b)</i>
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "factorization-10",
                        title: "Aula 10 — Fatoração e Produtos Notáveis: Exemplo Nível 01",
                        
                        content: `
                            <h2>Exemplo (Nível 01)</h2>

                            <p>
                                Se <i>x</i> + <i>y</i> = 9 e <i>x</i> * <i>y</i> = 1, calcule o valor de <i>x</i>² + <i>y</i>².
                            </p>

                            <h2>Resolução</h2>

                            <p>
                                Podemos começar elevando os dois lados da primeira equação ao quadrado:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp(x + y)² = 9²<br>
                                <strong style="color: #FF0000">x²</strong> + (2 * <strong style="color: #00FF00">x * y</strong>) <strong style="color: #FF0000">+ y²</strong> = 81<br>
                            </p>

                            <p>
                                Com isso achamos o <i>x</i> * <i>y</i> e achamos o <i>x</i>² + <i>y</i>², agora basta resolver a equação:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp<strong style="color: #FF0000">x²</strong> + (2 * <strong style="color: #00FF00">1</strong>) <strong style="color: #FF0000">+ y²</strong> = 81 &nbsp&nbsp&nbsp<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #FF0000">x² + y²</strong> = 81 - 2<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #FF0000">x² + y²</strong> = 79 &nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Assim descobrimos que <i>x</i>² + <i>y</i>² é igual a 79.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "factorization-11",
                        title: "Aula 11 — Fatoração e Produtos Notáveis: Exemplo Nível 02",
                        
                        content: `
                            <h2>Exemplo (Nível 02)<br>IME</h2>

                            <p>
                                Considere que <i>a</i> ≠ 0,<i>b</i> ≠ 0 e (<i>a</i> + <i>b</i>) ≠ 0. Sabendo-se que <sup><i>a</i></sup>&frasl;<sub><i>b</i></sub> + <sup><i>b</i></sup>&frasl;<sub><i>a</i></sub> = 3, determine o valor de <sup><i>a</i>² + <i>b</i>²</sup>&frasl;<sub>2(<i>a</i> + <i>b</i>)²</sub>.<br>
                                a) 0,1<br>
                                b) 0,3<br>
                                c) 0,6<br>
                                d) 0,8<br>
                                e) 1,0
                            </p>

                            <h2>Resolução:</h2>

                            <p>
                                Vamos começar juntando as frações:
                            </p>

                            <p class="equation">
                                a <strong style="color: #FF0000">* a</strong> &nbsp&nbspb <strong style="color: #0000FF">* b</strong> &nbsp&nbspa² + b² &nbsp&nbsp&nbsp<br>
                                ————— + ————— = ——————— = 3<br>
                                b <strong style="color: #FF0000">* a</strong> &nbsp&nbspa <strong style="color: #0000FF">* b</strong> &nbsp&nbsp&nbspa * b &nbsp&nbsp&nbsp&nbsp<br>
                            </p>

                            <p>
                                Assim conseguimos achar o valor de <i>a</i>² + <i>b</i>²:
                            </p>

                            <p class="equation">
                                a² + b² = <strong style="color: #00FF00">3ab</strong>
                            </p>

                            <p>
                                Agora vamos tentar descobrir o quanto vale (<i>a</i> + <i>b</i>)²:
                            </p>

                            <p class="equation">
                                (a + b)² = a² + 2ab + b²
                            </p>

                            <p>
                                Já sabemos <i>a</i>² + <i>b</i>² vale 3<i>ab</i>, então podemos substituir nesta equação:
                            </p>

                            <p class="equation">
                                <strong style="color: #FF0000">a²</strong> + 2ab <strong style="color: #FF0000">+ b²</strong> = <strong style="color: #FF0000">3ab</strong> + 2ab
                            </p>

                            <p>
                                Assim conseguimos o valor de (<i>a</i> + <i>b</i>)²:
                            </p>

                            <p class="equation">
                                (a + b)² = <strong style="color: #00FF00">5ab</strong>
                            </p>

                            <p>
                                Agora vamos inserir as informações que temos na equação <sup><i>a</i>² + <i>b</i>²</sup>&frasl;<sub>2(<i>a</i> + <i>b</i>)²</sub>:
                            </p>

                            <p class="equation">
                                &nbspa² + b² &nbsp&nbsp&nbsp&nbsp&nbsp3ab &nbsp&nbsp&nbsp&nbsp3ab&nbsp<br>
                                ————————— = ——————— = ————<br>
                                2(a + b)² &nbsp&nbsp2 * 5ab &nbsp&nbsp10ab<br>
                            </p>

                            <p>
                                E aqui temos a nossa resposta final, como temos <i>a</i> e <i>b</i> multiplicando em cima e em baixo, podemos apenas simplificar a fração:
                            </p>

                            <p class="equation">
                                3ab &nbsp&nbsp&nbsp3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                ———— = —— = 0,3<br>
                                10ab &nbsp&nbsp10 &nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Então encontramos que a resposta correta é "b) 0,3".
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "factorization-12",
                        title: "Aula 12 — Aprofundamento Produtos Notáveis Avançados",
                        
                        content: `
                            <h2>Produto Notável ao Cubo</h2>

                            <h3>1. &nbsp&nbsp(a + b)³ (Cubo da Soma)</h3>

                            <p>
                                Uns dos produtos cobrados em prova é o elevado a terceira potência:
                            </p>

                            <p class="equation">
                                (a + b)³ = (a + b) * (a + b) * (a + b)
                            </p>

                            <p>
                                Ele é uma multiplicação do produto da segunda potência multiplicado por um na primeira potência:
                            </p>

                            <p class="equation">
                                (a² + 2ab + b²) * (a + b)
                            </p>

                            <p>
                                Essa multiplicação fica assim:
                            </p>

                            <p class="equation">
                                a³ + a²b + 2a²b + 2ab² + ab² + b³
                            </p>

                            <p>
                                A partir daí juntamos as parte iguais:
                            </p>

                            <p class="equation">
                                a³ + 3a²b + 3ab² + b³
                            </p>

                            <p>
                                Então:
                            </p>

                            <p class="equation result">
                                (a + b)³ = a³ + 3a²b + 3ab² + b³
                            </p>

                            <h3>2. &nbsp&nbsp(a - b)³ (Cubo da Diferença)</h3>

                            <p>
                                Agora vamos ver o pruduto da diferença:
                            </p>

                            <p class="equation">
                                (a - b)³ = (a² - 2ab + b²) * (a - b)
                            </p>

                            <p>
                                E agora fazemos a multiplicação de novo:
                            </p>

                            <p class="equation">
                                a³ - a²b - 2a²b + 2ab² + ab² - b³
                            </p>

                            <p>
                                Agora simplificamos e temos o resultado:
                            </p>

                            <p class="equation result">
                                (a - b)³ = a³ - 3a²b + 3ab² - b³
                            </p>

                            <p>
                                Parecido com a primeira não?<br>
                                O que muda aqui é apenas o sinal ende temos potênicias ímpares no <i>b</i>, assim como ocorre no Produto Notável da segunda potência:
                            </p>

                            <p class="equation result">
                                (a + b)² = a² + 2ab + b²<br>
                                <br>
                                (a - b)² = a² - 2ab + b²
                            </p>

                            <h3>3. &nbsp&nbspa³ + b³ (Soma dos Cubos)</h3>

                            <p>
                                Este em específico é um bom caso para se lembrar:
                            </p>

                            <p class="equation result">
                                a³ + b³ = (a + b) * (a² - ab + b²)
                            </p>

                            <h3>4. &nbsp&nbspa³ - b³ (Diferença dos Cubos)</h3>

                            <p>
                                Este também é outro que é uma boa de se ter em mente:
                            </p>

                            <p class="equation result">
                                a³ - b³ = (a - b) * (a² + ab + b²)
                            </p>

                            <h2>Exemplo</h2>

                            <p>
                                (FUVEST)<br>
                                A diferença entre o cubo da soma de dois números inteiros e a soma de seus cubos pode ser:<br>
                                <br>
                                a) 4<br>
                                b) 5<br>
                                c) 6<br>
                                d) 7<br>
                                e) 8
                            </p>

                            <h3>Resolução</h3>

                            <p>
                                Vamos escrever de forma matemática:
                            </p>

                            <p class="equation">
                                (a + b)³ - (a³ + b³)
                            </p>
                            
                            <p>
                                Vamos substituir agora o primeiro termo em parenteses:
                            </p>

                            <p class="equation">
                                a³ + 3a²b + 3ab² + b³ - (a³ + b³) = 3a²b + 3ab²
                            </p>

                            <p>
                                Agora podemos fatorar:
                            </p>

                            <p class="equation">
                                3a²b + 3ab² = 3ab * (a + b)
                            </p>

                            <p>
                                Agora vamos chutar valores para <i>a</i> e <i>b</i>, sabemos que eles só podem ser inteiros:
                            </p>

                            <p class="equation">
                                a = 1, b = 1: 3 * 1 * 1 * (1 + 1) = 3 * 2 = 6&nbsp&nbsp<br>
                                a = 1, b = 2: 3 * 1 * 2 * (1 + 2) = 6 * 2 = 12&nbsp<br>
                                a = 2, b = 2: 3 * 2 * 2 * (2 + 2) = 12 * 4 = 48
                            </p>

                            <p>
                                Vemos assim que sempre é um número divisível por 6, logo, a resposta correta é "c) 6".
                            </p>
                        `,

                        exercises: []
                    }
                ]
            },

            {
                id: "powers",
                title: "Potenciação e Conversão de Unidades",
                description: "Módulo sobre potenciação e conversão de unidades.",

                lessons: [
                    {
                        id: "powers-1",
                        title: "Aula 01 — Propriedades da Potenciação",
                        
                        content: `
                            <h2>Potenciação e Radiciação</h2>

                            <h3>Potenciação</h3>

                            <h3>Definição:</h3>

                            <p class="equation">
                                a<sup style="color: #00FF00">n</sup> = a * a * ... * a<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<strong style="color: #00FF00">n</strong> vezes &nbsp&nbsp&nbsp
                            <p>

                            <p>
                                Exemplo:
                            </p>

                            <p class="equation">
                                2<sup style="color: #00FF00">5</sup> = 2 * 2 * 2 * 2 * 2
                            </p>

                            <h2>As regras do jogo</h2>

                            <h3>a) <i>a</i><sup style="color: #FF0000"><i>m</i></sup> * <i>a</i><sup style="color: #00FF00"><i>n</i></sup> = <i>a</i><sup style="color: #FF0000"><i>m</i></sup><sup> + </sup><sup style="color: #00FF00"><i>n</i></sup></h3>

                            <p>
                                Exemplo:
                            </p>

                            <p class="equation">
                                3<sup style="color: #FF0000">2</sup> * 3<sup style="color: #00FF00">5</sup> = <strong style="color: #FF0000">(</strong>3 * 3<strong style="color: #FF0000">)</strong> * <strong style="color: #00FF00">(</strong>3 * 3 * 3 * 3 * 3<strong style="color: #00FF00">)</strong> = 3<sup>7</sup>
                            </p>

                            <p>
                                Ou seja, se a base é a mesma, podemos somar os expoentes.
                            </p>

                            <h3>b) (<i style="color: #FF0000">a</i> * <i style="color: #00FF00">b</i>)<sup><i>n</i></sup> = <i style="color: #FF0000">a</i><sup><i>n</i></sup> * <i style="color: #00FF00">b</i><sup><i>n</i></sup></h3>

                            <p class="equation">
                                (<strong style="color: #FF0000">5</strong> * <strong style="color: #00FF00">3</strong>)² = (15)² = 225 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                (<strong style="color: #FF0000">5</strong> * <strong style="color: #00FF00">3</strong>)² = <strong style="color: #FF0000">5</strong>² * <strong style="color: #00FF00">3</strong>² = 25 * 9 = 225
                            </p>

                            <h3>c) (<i>a</i><sup style="color: #FF0000"><i>n</i></sup>)<sup style="color: #00FF00"><i>m</i></sup> = <i>a</i><sup><i style="color: #FF0000">n</i> * <i style="color: #00FF00">m</i></sup></h3>

                            <p>
                                Exemplo:
                            </p>

                            <p class="equation">
                                (2<strong style="color: #FF0000"><sup>2</sup></strong>)<strong style="color: #00FF00"><sup>3</sup></strong> = (4)<strong style="color: #00FF00"><sup>3</sup></strong> = 64 &nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                (2<strong style="color: #FF0000"><sup>2</sup></strong>)<strong style="color: #00FF00"><sup>3</sup></strong> = 2<sup><strong style="color: #FF0000">2</strong> * <strong style="color: #00FF00">3</strong></sup> = 2<sup>6</sup> = 64
                            </p>

                            <h3>d) (<i style="color: #FF0000"><sup>a</sup></i>&frasl;<i style="color: #00FF00"><sub>b</sub></i>)<sup><i>n</i></sup> = <sup><i style="color: #FF0000">a</i><sup><i>n</i></sup></sup>&frasl;<sub><i style="color: #00FF00">b</i><sup><i>n</i></sup></sub></h3>

                            <p>
                                Exemplo:
                            </p>

                            <p class="equation">
                                (<strong style="color: #FF0000"><sup>12</sup></strong>&frasl;<strong style="color: #00FF00"><sub>3</sub></strong>)<sup>2</sup> = (4)<sup>2</sup> = 16 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                (<strong style="color: #FF0000"><sup>12</sup></strong>&frasl;<strong style="color: #00FF00"><sub>3</sub></strong>)<sup>2</sup> = <sup><strong style="color: #FF0000">12</strong><sup>2</sup></sup>&frasl;<sub><strong style="color: #00FF00">3</strong><sup>2</sup></sub> = <sup>144</sup>&frasl;<sub>9</sub> = 16
                            </p>

                            <h3>e) <i><sup>a<sup style="color: #FF0000">m</sup></sup></i>&frasl;<i><sub>a<sup style="color: #00FF00">n</sup></sub></i> = <i>a</i><sup><i style="color: #FF0000">m</i> - <i style="color: #00FF00">n</i></sup></h3>

                            <p>
                                Exemplo:
                            </p>

                            <p class="equation">
                                <sup>5<sup style="color: #FF0000">3</sup></sup>&frasl;<sub>5<sup style="color: #00FF00">2</sup></sub> = <sup><strong style="color: #FF0000">5</strong> * <strong style="color: #FF0000">5</strong> * <strong style="color: #FF0000">5</strong></sup>&frasl;<sub><strong style="color: #00FF00">5</strong> * <strong style="color: #00FF00">5</strong></sub> = <sup>125</sup>&frasl;<sub>25</sub> = 5<br>
                                <sup>5<sup style="color: #FF0000">3</sup></sup>&frasl;<sub>5<sup style="color: #00FF00">2</sup></sub> = 5<sup><strong style="color: #FF0000">3</strong> - <strong style="color: #00FF00">2</strong></sup> = 5<sup>1</sup> = 5 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-2",
                        title: "Aula 02 — Exemplos de Potenciação",
                        
                        content: `
                            <p>
                                Vamos fazer alguns exemplos para treinar um pouco:
                            </p>

                            <h3>a) (-4)²</h3>

                            <p class="equation">
                                (-4)<sup>2</sup> = (-4) * (-4) = 16
                            </p>

                            <p>
                                Vimos que - com - é +, então, qualquer número elevado a 2 vai ser positivo. Por regra, potências pares sempre dão um número positivo.
                            </p>

                            <h3>b) -4²</h3>

                            <p class="equation">
                                -4<sup>2</sup> = -(4 * 4) = -16
                            </p>

                            <p>
                                Neste caso, o - não faz parte do 4 por não ter os parênteses.
                            </p>

                            <h3>c) (-3)³</h3>

                            <p class="equation">
                                (-3)<sup>3</sup> = (-3) * (-3) * (-3) = 9 * (-3) = -27
                            </p>

                            <p>
                                Por regra, números negativos elevados a potências ímpares sempre serão negativos também.
                            </p>

                            <h3>d) (<sup>5</sup>&frasl;<sub>3</sub>)³</h3>

                            <p class="equation">
                                5<sup>3</sup> &nbsp&nbsp5 * 5 * 5 &nbsp&nbsp125<br>
                                —— = ————————— = ———<br>
                                3<sup>3</sup> &nbsp&nbsp3 * 3 * 3 &nbsp&nbsp&nbsp27
                            </p>

                            <h3>e) (-1)¹²</h3>

                            <p class="equation">
                                (-1)<sup>12</sup> = 1
                            </p>

                            <p>
                                Como vimos, potência par sempre dará um número positivo.
                            </p>

                            <h3>f) (-1)³³</h3>

                            <p class="equation">
                                (-1)<sup>33</sup> = -1
                            </p>

                            <p>
                                Como vimos, números negativos elevados a potências ímpares sempre serão negativos.
                            </p>

                            <h3>g) 7³ * 7¹²</h3>

                            <p class="equation">
                                7<sup>3</sup> * 7<sup>12</sup> = 7<sup>3 + 12</sup> = 7<sup>15</sup>
                            </p>

                            <p>
                                Bases iguais multiplicando podem somar suas potências.
                            </p>

                            <h3>h) (<sup>7</sup>&frasl;<sub>3</sub>)²</h3>

                            <p class="equation">
                                7<sup>2</sup> &nbsp&nbsp7 * 7 &nbsp&nbsp49<br>
                                —— = ————— = ——<br>
                                3<sup>2</sup> &nbsp&nbsp3 * 3 &nbsp&nbsp&nbsp9
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-3",
                        title: "Aula 03 — Consequências das Regras 01: Elevar a Zero",
                        
                        content: `
                            <h2>Consequências</h2>

                            <h3>a) Elevar a Zero:</h3>

                            <p>
                                Podemos usar uma propriedade que vimos nas aulas passadas: <i>a</i><sup style="color: #FF0000">m</sup> * <i>a</i><sup style="color: #00FF00">n</sup> = <i>a</i><sup style="color: #FF0000">m</sup><sup> + </sup><sup style="color: #00FF00">n</sup>
                            </p>

                            <p>
                                Vamos usar <i>m</i> como zero:
                            </p>

                            <p class="equation">
                                a<sup style="color: #FF0000">0</sup> * a<sup style="color: #00FF00">n</sup> = a<sup style="color: #FF0000">0</sup><sup> + </sup><sup style="color: #00FF00">n</sup> = a<sup style="color: #00FF00">n</sup>
                            </p>

                            <p>
                                Ou seja, <i>a</i><sup style="color: #FF0000">0</sup> * <i>a</i><sup style="color: #00FF00">n</sup> = <i>a</i><sup style="color: #00FF00">n</sup><br>
                                Vimos nas aulas passadas outra propriedade, a Existência do Elemento Neutro, sabemos que: 1 * <i>a</i> = <i>a</i>
                            </p>

                            <p>
                                Logo:
                            </p>

                            <p class="equation">
                                a<sup style="color: #FF0000">0</sup> * a<sup style="color: #00FF00">n</sup> = 1 * a<sup style="color: #00FF00">n</sup><br>
                                &nbsp&nbsp&nbsp&nbspa<sup style="color: #FF0000">0</sup> = 1 &nbsp&nbsp&nbsp
                            </p>

                            <h3>Conclusão: <i>a</i><sup>0</sup> = 1 (desde que a <i>a</i> ≠ 0)</h3>

                            <h2>Exemplo:</h2>

                            <p>
                                7<sup>0</sup> = 1<br>
                                (-3)<sup>0</sup> = 1<br>
                                7,12<sup>0</sup> = 1
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-4",
                        title: "Aula 04 — Consequências das Regras 02: Elevar a Expoente Negativo",
                        
                        content: `
                            <h2>Consequências</h2>

                            <h3>b) Elevar a Expoente Negativo:</h3>

                            <p>
                                ...algumas maneiras de pensar:
                            </p>

                            <h2>Primeira:</h2>

                            <p>
                                Propriedade <i>e</i>:
                            </p>

                            <p class="equation">
                                a<sup style="color: #0000FF">m</sup> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                —— = a<sup style="color: #0000FF">m</sup><sup> - </sup><sup style="color: #00FF00">n</sup><br>
                                a<sup style="color: #00FF00">n</sup> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Então:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                a<sup style="color: #0000FF">m</sup> * —— = a<sup style="color: #0000FF">m</sup> * a<sup style="color: #00FF00">-n</sup><br>
                                &nbsp&nbsp&nbsp&nbsp&nbspa<sup style="color: #00FF00">n</sup> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Conclusão:
                            </p>

                            <p class="equation">
                                1 &nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                —— = a<sup style="color: #00FF00">-n</sup><br>
                                a<sup style="color: #00FF00">n</sup> &nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h2>Segunda:</h2>

                            <p>
                                Propriedade <i>a</i>:
                            </p>

                            <p class="equation">
                                a<sup style="color: #0000FF">m</sup> * a<sup style="color: #00FF00">n</sup> = a<sup style="color: #0000FF">m</sup><sup> + </sup><sup style="color: #00FF00">n</sup>
                            </p>

                            <p>
                                Então podemos ter:
                            </p>

                            <p class="equation">
                                a<sup style="color: #00FF00">-n</sup> * a<sup style="color: #00FF00">n</sup> = a<sup style="color: #00FF00">-n</sup><sup> + </sup><sup style="color: #00FF00">n</sup>
                            </p>

                            <p>
                                Sabemos então que:
                            </p>

                            <p class="equation">
                                a<sup style="color: #00FF00">-n</sup> * a<sup style="color: #00FF00">n</sup> = a<sup>0</sup> = 1
                            </p>

                            <p>
                                Ou seja, <i>a</i><sup style="color: #00FF00">-n</sup> * <i>a</i><sup style="color: #00FF00">n</sup> tem que ser igual a 1. E sabemos que da Existência do Elemento Inverso.
                            </p>

                            <p>
                                Conclusão:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp1 <br>
                                a<sup style="color: #00FF00">-n</sup> = ——<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbspa<sup style="color: #00FF00">n</sup>
                            </p>

                            <h2>Exemplos:</h2>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp1<br>
                                7<sup style="color: #00FF00">-1</sup> = —<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp7<br>
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp1&nbsp&nbsp&nbsp&nbsp1&nbsp<br>
                                (-2)<sup style="color: #00FF00">-3</sup> = ——— = ——<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp-2<sup style="color: #00FF00">3</sup>&nbsp&nbsp&nbsp-8
                            </p>

                            <p class="equation">
                                (<sup>7</sup>&frasl;<sub>3</sub>)<sup style="color: #00FF00">-2</sup> = <sup>3<sup style="color: #00FF00">2</sup></sup>&frasl;<sub>7<sup style="color: #00FF00">2</sup></sub> = <sup>9</sup>&frasl;<sub>49</sub>
                            </p>

                            <p class="equation">
                                (<sup>1</sup>&frasl;<sub>5</sub>)<sup style="color: #00FF00">-3</sup> = <sup>5<sup style="color: #00FF00">3</sup></sup>&frasl;<sub>1</sub> = 125
                            </p>

                            <p class="equation">
                                (8<sup style="color: #00FF00">-1</sup>)<sup style="color: #00FF00">-2</sup> = (<sup>1</sup>&frasl;<sub>8</sub>)<sup style="color: #00FF00">-2</sup> = <sup>8<sup style="color: #00FF00">2</sup></sup>&frasl;<sub>1</sub> = 64
                            </p>

                            <p class="equation">
                                &nbsp1 &nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp&nbsp1 &nbsp&nbsp3 &nbsp&nbsp&nbsp<br>
                                ——— = ——— = — * — = 3<br>
                                3<sup style="color: #00FF00">-1</sup> &nbsp&nbsp&nbsp<sup>1</sup>&frasl;<sub>3</sub> &nbsp&nbsp1 &nbsp&nbsp1 &nbsp&nbsp&nbsp
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-5",
                        title: "Aula 05 — Consequências das Regras 03: Elevar a Expoente Fracionário (Introdução à Radiciação)",
                        
                        content: `
                            <h2>Consequências</h2>

                            <h3>c) Elevar a Expoente Fracionário:</h3>

                            <p>
                                Vamos usar a propriedade <i>a</i>: <i>a</i><sup style="color: #FF0000"><i>m</i></sup> * <i>a</i><sup style="color: #00FF00"><i>n</i></sup> = <i>a</i><sup style="color: #FF0000"><i>m</i></sup><sup> + </sup><sup style="color: #00FF00"><i>n</i></sup><br>
                                Usaremos <i>m</i> = <i>n</i> = <sup>1</sup>&frasl;<sub>2</sub>:
                            </p>

                            <p class="equation">
                                a<sup style="color: #FF0000"><sup>1</sup>&frasl;<sub>2</sub></sup> * a<sup style="color: #00FF00"><sup>1</sup>&frasl;<sub>2</sub></sup> = a<sup style="color: #FF0000"><sup>1</sup>&frasl;<sub>2</sub></sup><sup> + </sup><sup style="color: #00FF00"><sup>1</sup>&frasl;<sub>2</sub></sup><sup>
                            </p>

                            <p>
                                Ou seja:
                            </p>

                            <p class="equation">
                                a<sup style="color: #FF0000"><sup>1</sup>&frasl;<sub>2</sub></sup> * a<sup style="color: #00FF00"><sup>1</sup>&frasl;<sub>2</sub></sup> = a<sup>1</sup> = a
                            </p>

                            <p>
                                E também sabemos que:
                            </p>

                            <p class="equation">
                                a<sup style="color: #FF0000"><sup>1</sup>&frasl;<sub>2</sub></sup> * a<sup style="color: #00FF00"><sup>1</sup>&frasl;<sub>2</sub></sup> = (a<sup><sup>1</sup>&frasl;<sub>2</sub></sup>)<sup>2</sup> = a<sup><sup>1</sup>&frasl;<sub>2</sub> * 2</sup> = a
                            </p>

                            <p>
                                Elevar a <sup>1</sup>&frasl;<sub>2</sub> é uma operação (raiz quadrada) que é cancelada por elevar a 2. São operações inversas!
                            </p>

                            <h2>Exemplos:</h2>

                            <p class="equation">
                                <strong style="color: #00FF00">16</strong><sup><sup>1</sup>&frasl;<sub>2</sub></sup> = (<strong style="color: #00FF00">4<sup>2</sup></strong>)<sup><sup>1</sup>&frasl;<sub>2</sub></sup> = 4<sup>2 * <sup>1</sup>&frasl;<sub>2</sub></sup> = 4<sup>1</sup> = 4
                            </p>

                            <p class="equation">
                                <strong style="color: #00FF00">25</strong><sup><sup>1</sup>&frasl;<sub>2</sub></sup> = (<strong style="color: #00FF00">5<sup>2</sup></strong>)<sup><sup>1</sup>&frasl;<sub>2</sub></sup> = 5<sup>2 * <sup>1</sup>&frasl;<sub>2</sub></sup> = 5<sup>1</sup> = 5
                            </p>

                            <p class="equation">
                                <strong style="color: #00FF00">49</strong><sup><sup>-1</sup>&frasl;<sub>2</sub></sup> = (<strong style="color: #00FF00">7<sup>2</sup></strong>)<sup><sup>-1</sup>&frasl;<sub>2</sub></sup> = 7<sup>2 * (<sup>-1</sup>&frasl;<sub>2</sub>)</sup> = 7<sup>-1</sup> = <sup>1</sup>&frasl;<sub>7</sub>
                            </p>

                            <p class="equation">
                                <strong style="color: #00FF00">8</strong><sup><sup>1</sup>&frasl;<sub>3</sub></sup> = (<strong style="color: #00FF00">2<sup>3</sup></strong>)<sup><sup>1</sup>&frasl;<sub>3</sub></sup> = 2<sup>3 * <sup>1</sup>&frasl;<sub>3</sub></sup> = 2<sup>1</sup> = 2
                            </p>

                            <h2>Conclusão:</h2>

                            <p class="equation result">
                                a<sup><sup>1</sup>&frasl;<sub>n</sub></sup> = <sup>n</sup>&radic;a<sup>1</sup>
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-6",
                        title: "Aula 06 — Radiciação",
                        
                        content: `
                            <h2>Radiciação</h2>

                            <p>
                                Inverso da Potência
                            </p>

                            <h2>Definição</h2>

                            <p class="equation">
                                <sup>n</sup>&radic;a = a<sup><sup>1</sup>&frasl;<sub>n</sub></sup>
                            </p>

                            <p>
                                A raiz n-ésima de "<i>a</i>" (representada por <sup><i>n</i></sup>&radic;<i>a</i> ou <i>a</i><sup><sup>1</sup>&frasl;<sub><i>n</i></sub></sup>) é o número "<i>b</i>" tal que <i>b</i><sup><i>n</i></sup> = <i>a</i>.
                            </p>

                            <p class="equation">
                                <sup>n</sup>&radic;a = b &nbsp<br>
                                (a<sup><sup>1</sup>&frasl;<sub>n</sub></sup>)<sup>n</sup> = b<sup>n</sup> &nbsp&nbsp&nbsp<br>
                                &nbspa = b<sup>n</sup>
                            </p>

                            <h3>Exemplos:</h3>

                            <p class="equation">
                                <sup>2</sup>&radic;100 = 100<sup><sup>1</sup>&frasl;<sub>2</sub></sup> = (10<sup>2</sup>)<sup><sup>1</sup>&frasl;<sub>2</sub></sup> = 10<sup>2 * <sup>1</sup>&frasl;<sub>2</sub></sup> = 10
                            </p>

                            <p class="equation">
                                <sup>3</sup>&radic;8 = 8<sup><sup>1</sup>&frasl;<sub>3</sub></sup> = (2<sup>3</sup>)<sup><sup>1</sup>&frasl;<sub>3</sub></sup> = 2<sup>3 * <sup>1</sup>&frasl;<sub>3</sub></sup> = 2
                            </p>

                            <p class="equation">
                                <sup>3</sup>&radic;(-8) = (-8)<sup><sup>1</sup>&frasl;<sub>3</sub></sup> = [(-2)<sup>3</sup>]<sup><sup>1</sup>&frasl;<sub>3</sub></sup> = (-2)<sup>3 * <sup>1</sup>&frasl;<sub>3</sub></sup> = -2
                            </p>

                            <p class="equation">
                                <sup>4</sup>&radic;16 = 16<sup><sup>1</sup>&frasl;<sub>4</sub></sup> = (2<sup>4</sup>)<sup><sup>1</sup>&frasl;<sub>4</sub></sup> = 2<sup>4 * <sup>1</sup>&frasl;<sub>4</sub></sup> = 2
                            </p>

                            <p class="equation">
                                <sup>17</sup>&radic;(5<sup>17</sup>) = (5<sup>17</sup>)<sup><sup>1</sup>&frasl;<sub>17</sub></sup> = 5<sup>17 * <sup>1</sup>&frasl;<sub>17</sub></sup> = 5
                            </p>

                            <p class="equation">
                                &radic;(π<sup>2</sup>) = (π<sup>2</sup>)<sup><sup>1</sup>&frasl;<sub>2</sub></sup> = π<sup>2 * <sup>1</sup>&frasl;<sub>2</sub></sup> = π
                            </p>

                            <p class="equation">
                                <sup>5</sup>&radic;32 = 32<sup><sup>1</sup>&frasl;<sub>5</sub></sup> = (2<sup>5</sup>)<sup><sup>1</sup>&frasl;<sub>5</sub></sup> = 2<sup>5 * <sup>1</sup>&frasl;<sub>5</sub></sup> = 2
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp&nbsp&nbsp1&nbsp&nbsp<br>
                                (<sup>10</sup>&radic;32)<sup>-1</sup> = ————— = ———————— = ———— = ——<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<sup>10</sup>&radic;32 &nbsp&nbsp(2<sup>5</sup>)<sup><sup>1</sup>&frasl;<sub>10</sub></sup>&nbsp&nbsp&nbsp&nbsp&nbsp2<sup><sup>1</sup>&frasl;<sub>2</sub></sup>&nbsp&nbsp&nbsp&radic;2
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-7",
                        title: "Aula 07 — Radiciação: as regras do jogo",
                        
                        content: `
                            <h2>As Regras do Jogo</h2>

                            <p>
                                As mesma da potenciação!
                            </p>

                            <h2>Alerta:</h2>

                            <p class="equation">
                                a<sup style="color: #0000FF">m</sup> * a<sup style="color: #00FF00">n</sup> = a<sup style="color: #0000FF">m</sup><sup> + </sup><sup style="color: #00FF00">n</sup> &nbsp&nbsp→ &nbsp&nbsp<sup style="color: #0000FF">m</sup>&radic;a * <sup style="color: #00FF00">n</sup>&radic;a <strong style="color: #FF0000">≠</strong> <sup style="color: #0000FF">m</sup><sup> + </sup><sup style="color: #00FF00">n</sup>&radic;a
                            </p>

                            <h3>Exemplo:</h3>

                            <p class="equation">
                                <sup style="color: #0000FF">2</sup>&radic;64 * <sup style="color: #00FF00">3</sup>&radic;64 = 8 * 4 = 32
                            </p>

                            <p>
                                Usando a propriedade corretamente:
                            </p>

                            <p class="equation">
                                <sup style="color: #0000FF">2</sup>&radic;64 * <sup style="color: #00FF00">3</sup>&radic;64 = 64<sup style="color: #0000FF"><sup>1</sup>&frasl;<sub>2</sub></sup><sup> + </sup><sup style="color: #00FF00"><sup>1</sup>&frasl;<sub>3</sub></sup> = 64<sup><sup>5</sup>&frasl;<sub>6</sub></sup>
                            </p>

                            <h2>Propriedades:</h2>

                            <h3>a) <sup><i>n</i></sup>&radic;(<i style="color: #0000FF">a</i> * <i style="color: #00FF00">b</i>) = <sup><i>n</i></sup>&radic;<i style="color: #0000FF">a</i> * <sup><i>n</i></sup>&radic;<i style="color: #00FF00">b</i></h3>

                            <p>
                                Exemplo:
                            </p>

                            <p class="equation">
                                &radic;(<strong style="color: #0000FF">4</strong> * <strong style="color: #00FF00">25</strong>) = &radic;100 = 10<br>
                                <br>
                                ou<br>
                                <br>
                                &radic;(<strong style="color: #0000FF">4</strong> * <strong style="color: #00FF00">25</strong>) = &radic;<strong style="color: #0000FF">4</strong> * &radic;<strong style="color: #00FF00">25</strong> = 2 * 5 = 10
                            </p>

                            <h3>b) <sup><i style="color: #0000FF">m</i></sup>&radic;(<sup><i style="color: #00FF00">n</i></sup>&radic;<i>a</i>) = <sup><strong style="color: #0000FF"><i>m</i></strong></sup><sup> * </sup><sup><strong style="color: #00FF00"><i>n</i></strong></sup>&radic;<i>a</i></h3>

                            <p>
                                Exemplo:
                            </p>

                            <p class="equation">
                                <sup><strong style="color: #0000FF">3</strong></sup>&radic;(<sup><strong style="color: #00FF00">2</strong></sup>&radic;64) = <sup><strong style="color: #0000FF">3</strong></sup>&radic;8 = 2<br>
                                <br>
                                ou<br>
                                <br>
                                <sup><strong style="color: #0000FF">3</strong></sup>&radic;(<sup><strong style="color: #00FF00">2</strong></sup>&radic;64) = <sup><strong style="color: #0000FF">3</strong></sup><sup> * </sup><sup><strong style="color: #00FF00">2</strong></sup>&radic;64 = <sup>6</sup>&radic;64 = 2
                            </p>

                            <h3>c) <sup><i>n</i></sup>&radic;<sup><i style="color: #0000FF">a</i></sup>&frasl;<sub><i style="color: #00FF00">b</i></sub> = <sup><sup><i>n</i></sup>&radic;<i style="color: #0000FF">a</i></sup>&frasl;<sub><sup><i>n</i></sup>&radic;<i style="color: #00FF00">b</i></sub></h3>

                            <p>
                                Exemplo:
                            </p>

                            <p class="equation">
                                &radic;<sup><strong style="color: #0000FF">100</strong></sup>&frasl;<sub><strong style="color: #00FF00">4</strong></sub> = &radic;25 = 5<br>
                                <br>
                                ou<br>
                                <br>
                                &radic;<sup><strong style="color: #0000FF">100</strong></sup>&frasl;<sub><strong style="color: #00FF00">4</strong></sub> = <sup>&radic;<strong style="color: #0000FF">100</strong></sup>&frasl;<sub>&radic;<strong style="color: #00FF00">4</strong></sub> = <sup><strong style="color: #0000FF">10</strong></sup>&frasl;<sub><strong style="color: #00FF00">2</strong></sub> = 5
                            </p>

                            <h3>d) (<sup><i style="color: #00FF00">n</i></sup>&radic;<i>a</i>)<sup><i style="color: #0000FF">m</i></sup> = <sup><i style="color: #00FF00">n</i></sup>&radic;(<i>a</i><sup><i style="color: #0000FF">m</i></sup>)</h3>

                            <p>
                                Exemplo:
                            </p>

                            <p class="equation">
                                (<sup><strong style="color: #00FF00">3</strong></sup>&radic;8)<sup><strong style="color: #0000FF">2</strong></sup> = (2)<sup><strong style="color: #0000FF">2</strong></sup> = 4<br>
                                <br>
                                ou<br>
                                <br>
                                (<sup><strong style="color: #00FF00">3</strong></sup>&radic;8)<sup><strong style="color: #0000FF">2</strong></sup> = <sup><strong style="color: #00FF00">3</strong></sup>&radic;(8<sup><strong style="color: #0000FF">2</strong></sup>) = <sup><strong style="color: #00FF00">3</strong></sup>&radic;64 = 4
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-8",
                        title: "Aula 08 — Radiciação: Interpretação Geométrica",
                        
                        content: `
                            <h2>Interpretação Geométrica</h2>

                            <h3>a) <sup>2</sup>&radic; (Raiz Quadrada)</h3>

                            <p>
                                Imagine um quadrado de 4 por 4, ele terá uma área de 4² ou 16.<br>
                                Então a raiz quadrada de 16 é 4.
                            </p>

                            <p class="equation">
                                4 &nbspp o n t o s &nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                <br>
                                p &nbsp<span style="color: #00FF00">• • • •</span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                o &nbsp<span style="color: #00FF00">• • • •</span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                n &nbsp<span style="color: #00FF00">• • • •</span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                t &nbsp<span style="color: #00FF00">• • • •</span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                o &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&#92; &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                s &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<sup>2</sup>&radic;16 = <strong style="color: #00FF00">4</strong>&nbsp
                            </p>

                            <p>
                                E isto é a mesma coisa com qualquer valor, por exemplo o 36 de área:
                            </p>

                            <p class="equation">
                                6 &nbspp o n t o s &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                <br>
                                p &nbsp<span style="color: #00FF00">• • • • • •</span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                o &nbsp<span style="color: #00FF00">• • • • • •</span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                n &nbsp<span style="color: #00FF00">• • • • • •</span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                t &nbsp<span style="color: #00FF00">• • • • • •</span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                o &nbsp<span style="color: #00FF00">• • • • • •</span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                s &nbsp<span style="color: #00FF00">• • • • • •</span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&#92; &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<sup>2</sup>&radic;36 = <strong style="color: #00FF00">6</strong>&nbsp
                            </p>

                            <h3>b) <sup>3</sup>&radic; (Raiz Cúbica)</h3>

                            <p>
                                É quase a mesma coisa que a raiz quadrada porém, agora imagine um cubo, onde todas as faces (ou arestas) tenham 3 de largura, você precisa calcular a área de uma face e depois multiplicar pela largura do cubo, conseguindo assim o volume do cubo.<br>
                                Ou seja, uma face tem 3² ou 9 de área, e o cubo inteiro tem 3³ ou 27 de volume.
                            </p>

                            <p class="equation">
                                <sup>3</sup>&radic;v = aresta do cubo de volume v
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-9",
                        title: "Aula 09 — Radiciação: Observação (raiz de índice par)",
                        
                        content: `
                            <h2>Observação</h2>

                            <p class="equation">
                                &radic;(a<sup>2</sup>) = |a| → módulo de "a"
                            </p>

                            <p>
                                Isso se dá para eliminar a ambiguidade.
                            </p>

                            <h3>Exemplo:</h3>

                            <p>
                                Imagine a raiz de 16:
                            </p>

                            <p class="equation">
                                &radic;16 = x &nbsp<br>
                                x<sup>2</sup> = 16
                            </p>

                            <p>
                                Sabemos que 4 vezes 4 é 16, porém, sabemos que -4 vezes -4 também é 16.<br>
                                Isso gera uma ambiguidade, temos duas respostas para a mesma equação.<br>
                                Esta ambiguidade acontece em qualquer raiz de índice par, e não acontece em raizes de índice ímpar.
                            </p>

                            <h3>Exemplo:</h3>

                            <p>
                                A raiz cúbica de 8:
                            </p>

                            <p class="equation">
                                <sup>3</sup>&radic;8 = x &nbsp<br>
                                x<sup>3</sup> = 8&nbsp<br>
                                x = 2
                            </p>

                            <p>
                                Neste caso não temos ambiguidade, pois se usarmos -2 teremos:
                            </p>

                            <p class="equation">
                                (-2) * (-2) * (-2) = 4 * (-2) = -8
                            </p>

                            <p>
                                Então -2 = <sup>3</sup>&radic;(-8).
                            </p>

                            <h2>Módulo</h2>

                            <p>
                                O módulo é o valor positivo daquele número.
                            </p>

                            <h3>Exemplo:</h3>

                            <p class="equation">
                                |5| = 5<br>
                                |-5| = 5&nbsp
                            </p>

                            <p>
                                Assim resolvemos a abiguidade da raiz de índice par eleminando o resultado negativo.
                            </p>

                            <h3>Exemplos:</h3>

                            <p class="equation">
                                &radic;25 = &radic;(5<sup>2</sup>) = |5| = 5
                            </p>

                            <p class="equation">
                                &radic;4 = &radic;(2<sup>2</sup>) = |2| = 2
                            </p>

                            <p class="equation">
                                &radic;[(-3)<sup>2</sup>] = |-3| = 3
                            </p>

                            <p class="equation">
                                <sup>3</sup>&radic;(-8) = <sup>3</sup>&radic;[(-2)<sup>3</sup>] = -2
                            </p>

                            <p class="equation">
                                <sup>3</sup>&radic;(-1) = <sup>3</sup>&radic;[(-1)<sup>3</sup>] = -1
                            </p>

                            <p class="equation">
                                <sup>3</sup>&radic;1 = <sup>3</sup>&radic;(1<sup>3</sup>) = 1
                            </p>

                            <p>
                                A raiz de índice par de um número NUNCA vai dar negativo por conta da regra do módulo.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-10",
                        title: "Aula 10 — Radiciação: Exemplos",
                        
                        content: `
                            <h2>Exemplos:</h2>

                            <p class="equation">
                                &radic;(4 * 3<sup>2</sup>) = &radic;4 * &radic;(3<sup>2</sup>) = 2 * 3 = 6
                            </p>

                            <p class="equation">
                                <sup>3</sup>&radic;(12 * 9 * 2) = <sup>3</sup>&radic;(2<sup>2</sup> * 3 * 3<sup>2</sup> * 2) = <sup>3</sup>&radic;(2<sup>3</sup>) * <sup>3</sup>&radic;(3<sup>3</sup>) = 2 * 3 = 6
                            </p>

                            <p class="equation">
                                [&radic;(16 + 4 * 44)]<sup>3</sup> = [&radic;(4 * 4 + 4 * 44)]<sup>3</sup><br>
                                = {&radic;[4 * (4 + 44)]}<sup>3</sup> = [&radic;(4 * 48)]<sup>3</sup><br>
                                = [&radic;(2<sup>2</sup> * 2<sup>2</sup> * 2<sup>2</sup> * 3)]<sup>3</sup> = [&radic;(2<sup>6</sup> * 3)]<sup>3</sup><br>
                                = &radic;(2<sup>18</sup>) * &radic;(3<sup>2</sup> * 3) = 2<sup>9</sup> * 3&radic;3
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-11",
                        title: "Aula 11 — Racionalização",
                        
                        content: `
                            <h2>Racionalização de Frações</h2>

                            <p>
                                Sumir com o número irracional (raiz não exata) do denominador.
                            </p>

                            <h3>Relembrando:</h3>

                            <p>
                                Podemos usar as regras do jogo para modificar os números de uma fração:
                            </p>

                            <p class="equation">
                                1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp3 &nbsp&nbsp3<br>
                                — &nbsp&nbsp→ &nbsp&nbsp— * — = —<br>
                                3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp3 &nbsp&nbsp3 &nbsp&nbsp9<br>
                            </p>

                            <p>
                                Com esse mesmo princípio podemos sumir com o número irracional do denominador de uma fração:
                            <p>

                            <p class="equation">
                                &nbsp1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp&nbsp<sup>2</sup>&radic;2 &nbsp&nbsp&nbsp<sup>2</sup>&radic;2&nbsp&nbsp&nbsp&nbsp<sup>2</sup>&radic;2<br>
                                ——— &nbsp&nbsp→ &nbsp&nbsp——— * ——— = ————— = ———<br>
                                <sup>2</sup>&radic;2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<sup>2</sup>&radic;2 &nbsp&nbsp<sup>2</sup>&radic;2 &nbsp&nbsp(&radic;2)<sup>2</sup> &nbsp&nbsp&nbsp2&nbsp
                            </p>

                            <h3>Exemplos:</h3>

                            <p class="equation">
                                &nbsp3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp3 &nbsp&nbsp&nbsp<sup>2</sup>&radic;5 &nbsp&nbsp&nbsp3&radic;5&nbsp&nbsp&nbsp&nbsp3&radic;5<br>
                                ——— &nbsp&nbsp→ &nbsp&nbsp——— * ——— = ————— = ———<br>
                                <sup>2</sup>&radic;5 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<sup>2</sup>&radic;5 &nbsp&nbsp<sup>2</sup>&radic;5 &nbsp&nbsp(&radic;5)<sup>2</sup> &nbsp&nbsp&nbsp5&nbsp
                            </p>

                            <p class="equation">
                                &nbsp3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp3 &nbsp&nbsp&nbsp<sup>2</sup>&radic;5 &nbsp&nbsp&nbsp3&radic;5&nbsp&nbsp&nbsp&nbsp3&radic;5<br>
                                ——— &nbsp&nbsp→ &nbsp&nbsp——— * ——— = ————— = ———<br>
                                <sup>2</sup>&radic;5 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<sup>2</sup>&radic;5 &nbsp&nbsp<sup>2</sup>&radic;5 &nbsp&nbsp(&radic;5)<sup>2</sup> &nbsp&nbsp&nbsp5&nbsp
                            </p>

                            <p class="equation">
                                17 &nbsp&nbsp&radic;3 &nbsp&nbsp17&radic;3<br>
                                —— * —— = ————<br>
                                &radic;3 &nbsp&nbsp&radic;3 &nbsp&nbsp&nbsp&nbsp3&nbsp
                            </p>

                            <p>
                                Com raizes não quadradas temos que completar o que falta dentro da raiz.<br>
                                Por exemplo, para sumir com <sup>3</sup>&radic;5 multiplicamos por <sup>3</sup>&radic;(5<sup>2</sup>), gerando assim um <sup>3</sup>&radic;(5<sup>3</sup>) que é simplesmente igual a 5.
                            </p>

                            <p class="equation">
                                &nbsp2 &nbsp&nbsp&nbsp<sup>3</sup>&radic;(5<sup>2</sup>) &nbsp&nbsp2<sup>3</sup>&radic;25 &nbsp&nbsp&nbsp2<sup>3</sup>&radic;25<br>
                                ——— * —————— = —————— = —————<br>
                                <sup>3</sup>&radic;5 &nbsp&nbsp<sup>3</sup>&radic;(5<sup>2</sup>) &nbsp&nbsp<sup>3</sup>&radic;(5<sup>3</sup>) &nbsp&nbsp&nbsp&nbsp5&nbsp&nbsp
                            </p>

                            <p class="equation">
                                &nbsp2 &nbsp&nbsp&nbsp<sup>5</sup>&radic;(2<sup>4</sup>) &nbsp&nbsp2<sup>5</sup>&radic;16 &nbsp&nbsp&nbsp2<sup>5</sup>&radic;16<br>
                                ——— * —————— = —————— = —————<br>
                                <sup>5</sup>&radic;2 &nbsp&nbsp<sup>5</sup>&radic;(2<sup>4</sup>) &nbsp&nbsp<sup>5</sup>&radic;(2<sup>5</sup>) &nbsp&nbsp&nbsp&nbsp2&nbsp&nbsp
                            </p>

                            <p>
                                Quando há diferença ou soma nas bases podemos usar a regra do (<i>a</i> - <i>b</i>) * (<i>a</i> + <i>b</i>) = <i>a</i><sup>2</sup> - <i>b</i><sup>2</sup>
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp1 &nbsp&nbsp&nbsp&nbsp&nbsp(&radic;3 + 1) &nbsp&nbsp&radic;3 + 1 &nbsp&nbsp&radic;3 + 1<br>
                                ———————— * ———————— = —————— = ——————<br>
                                (&radic;3 - 1) &nbsp&nbsp(&radic;3 + 1) &nbsp&nbsp&nbsp3 - 1 &nbsp&nbsp&nbsp&nbsp&nbsp2 &nbsp
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp(&radic;5 + &radic;2) &nbsp&nbsp2(&radic;5 + &radic;2) &nbsp&nbsp2(&radic;5 + &radic;2)<br>
                                ————————— * ————————— = —————————— = ——————————<br>
                                (&radic;5 - &radic;2) &nbsp&nbsp(&radic;5 + &radic;2) &nbsp&nbsp&nbsp&nbsp5 - 2&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp3 &nbsp&nbsp&nbsp&nbsp
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-12",
                        title: "Aula 12 — Racionalização: Exercício",
                        
                        content: `
                            <h2>Exercício</h2>

                            <p>
                                Compare os números <sup>3</sup>&radic;5 e <sup>5</sup>&radic;7.
                            </p>

                            <p>
                                Podemos transformar a raiz em uma potenciação e deixar o denominador igual para começar:
                            </p>

                            <p class="equation">
                                <sup>3</sup>&radic;5 = 5<sup><sup>1</sup>&frasl;<sub>3</sub></sup> = 5<sup><sup>5</sup>&frasl;<sub>15</sub></sup><br>
                                <br>
                                <sup>5</sup>&radic;7 = 7<sup><sup>1</sup>&frasl;<sub>5</sub></sup> = 7<sup><sup>3</sup>&frasl;<sub>15</sub></sup>
                            </p>

                            <p>
                                Assim você consegue ter uma raiz de mesmo índice:
                            </p>

                            <p class="equation">
                                5<sup><sup>5</sup>&frasl;<sub>15</sub></sup> = (5<sup>5</sup>)<sup><sup>1</sup>&frasl;<sub>15</sub></sup> = <sup>15</sup>&radic;(5<sup>5</sup>)<br>
                                <br>
                                7<sup><sup>3</sup>&frasl;<sub>15</sub></sup> = (7<sup>3</sup>)<sup><sup>1</sup>&frasl;<sub>15</sub></sup> = <sup>15</sup>&radic;(7<sup>3</sup>)
                            </p>

                            <p>
                                Agora basta comparar quem é maior dentro da raiz, se é o 5<sup>5</sup> ou o 7<sup>3</sup>
                            </p>

                            <p class="equation">
                                5<sup>5</sup> = 3125<br>
                                <br>
                                7<sup>3</sup> = 343
                            </p>

                            <p>
                                Como 3125 > 343, então <sup>3</sup>&radic;5 > <sup>5</sup>&radic;7. (">" significa "maior que")
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-13",
                        title: "Aula 13 — Aplicação: Conversão de Unidades",
                        
                        content: `
                            <h2>Grandezas Simples</h2>

                            <h3>Nomenclatura:</h3>

                            <p class="equation">
                                k: kilo → 10<sup>3</sup><br>
                                h: hecto → 10<sup>2</sup><br>
                                da: deca → 10<sup>1</sup>
                            </p>

                            <p>
                                Isso serve como abreviação, por exemplo, 1m (1 metro), 1dam (1 decâmetro ou 10 metros), 1hm (1 hectômetro ou 100 metros) e 1km (1 kilômetro ou 1000 metros).
                            </p>

                            <p class="equation">
                                d: deci → 10<sup>-1</sup> = <sup>1</sup>&frasl;<sub>10</sub><br>
                                c: centi → 10<sup>-2</sup> = <sup>1</sup>&frasl;<sub>100</sub><br>
                                m: mili → 10<sup>-3</sup> = <sup>1</sup>&frasl;<sub>1000</sub>
                            </p>

                            <p>
                                Como exemplo, 1dm (1 decímetro ou 0,1 metro), 1cm (1 centímetro ou 0,01 metro) e 1mm (1 milímetro ou 0,001 metro).
                            </p>

                            <h2>Unidades Quadráticas</h2>

                            <p>
                                Vamos converter 1cm<sup>2</sup> em m<sup>2</sup>:
                            </p>

                            <p class="equation">
                                1cm = 10<sup>-2</sup><br>
                                (1cm)<sup>2</sup> = (10<sup>-2</sup>m)<sup>2</sup><br>
                                1<sup>2</sup>cm<sup>2</sup> = 10<sup>-4</sup>m<sup>2</sup><br>
                                1cm<sup>2</sup> = 10<sup>-4</sup>m<sup>2</sup>
                            </p>

                            <p>
                                Ou seja, chegamos que um resultado padrão:
                            </p>

                            <p class="equation">
                                m<sup>2</sup> = <sup>cm<sup>2</sup></sup>&frasl;<sub>10<sup>4</sup></sub><br>
                                ou<br>
                                m<sup>2</sup> = cm<sup>2</sup> * 0,0001
                            </p>

                            <p>
                                A mesma lógica pode ser usada para outras formas de converções quadráticas. Usamos o 1 como base e descobrimos o quanto ele vale para as outras conversões.
                            </p>

                            <h2>Unidades Cúbicas</h2>

                            <p>
                                Vamos converter 1mm<sup>3</sup> em m<sup>3</sup>:
                            </p>

                            <p class="equation">
                                1mm = 10<sup>-3</sup>m<br>
                                (1mm)<sup>3</sup> = (10<sup>-3</sup>)<sup>3</sup><br>
                                1<sup>3</sup>mm<sup>3</sup> = 10<sup>-9</sup>m<sup>3</sup><br>
                                1mm<sup>3</sup> = 10<sup>-9</sup>m<sup>3</sup>
                            </p>

                            <p>
                                Como podemos ver, usamos a mesma lógica de antes, usamos o 1 como base e elevamos ao cubo ao invés de elevar ao quadrado.
                            </p>

                            <p>
                                Obtemos então o seguinte resultado:
                            </p>

                            <p class="equation">
                                m<sup>3</sup> = <sup>mm<sup>3</sup></sup>&frasl;<sub>10<sup>9</sup></sub><br>
                                ou<br>
                                m<sup>3</sup> = mm<sup>3</sup> * 0,000000001
                            </p>

                            <h3>Observação: 1m<sup>3</sup> (1 metro cúbico) = 10<sup>3</sup>L (1000 litros)</h3>

                            <h2>Exemplos:</h2>

                            <p>
                                12L para mL:
                            </p>

                            <p class="equation">
                                1mL = 10<sup>-3</sup>L<br>
                                1mL <strong style="color: #00FF00">* 10<sup>3</sup></strong> = 10<sup>-3</sup>L <strong style="color: #00FF00">* 10<sup>3</sup></strong><br>
                                10<sup>3</sup>mL = 10<sup>(3 - 3)</sup>L<br>
                                10<sup>3</sup>mL = 10<sup>0</sup>L<br>
                                10<sup>3</sup>mL = 1L<br>
                                10<sup>3</sup>mL <strong style="color: #00FF00">* 12</strong> = 1L <strong style="color: #00FF00">* 12</strong>
                            </p>

                            <p class="equation result">
                                12L = 12 * 10<sup>3</sup>mL
                            </p>

                            <p>
                                4cm<sup>3</sup> para m<sup>3</sup>
                            </p>

                            <p class="equation">
                                1cm = 10<sup>-2</sup>m<br>
                                (1cm)<sup style="color: #00FF00">3</sup> = (10<sup>-2</sup>m)<sup style="color: #00FF00">3</sup><br>
                                1<sup>3</sup>cm<sup>3</sup> = 10<sup>-6</sup>m<sup>3</sup><br>
                                1cm<sup>3</sup> = 10<sup>-6</sup>m<sup>3</sup><br>
                                1cm<sup>3</sup> <strong style="color: #00FF00">* 4</strong> = 10<sup>-6</sup>m<sup>3</sup> <strong style="color: #00FF00">* 4</strong><br>
                            </p>

                            <p class="equation result">
                                4cm<sup>3</sup> = 4 * 10<sup>-6</sup>m<sup>3</sup>
                            </p>

                            <p>
                                7m<sup>2</sup> para mm<sup>2</sup>
                            </p>

                            <p class="equation">
                                1mm = 10<sup>-3</sup>m<br>
                                1mm <strong style="color: #00FF00">* 10<sup>3</sup></strong> = 10<sup>-3</sup>m <strong style="color: #00FF00">* 10<sup>3</sup></strong><br>
                                10<sup>3</sup>mm = 10<sup>(3 - 3)</sup>m<br>
                                10<sup>3</sup>mm = 1m<br>
                                (10<sup>3</sup>mm)<sup style="color: #00FF00">2</sup> = (1m)<sup style="color: #00FF00">2</sup><br>
                                10<sup>6</sup>mm<sup>2</sup> = 1<sup>2</sup>m<sup>2</sup><br>
                                10<sup>6</sup>mm<sup>2</sup> <strong style="color: #00FF00">* 7</strong> = 1m<sup>2</sup> <strong style="color: #00FF00">* 7</strong>
                            </p>

                            <p class="equation result">
                                7m<sup>2</sup> = 7 * 10<sup>6</sup>mm<sup>2</sup>
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-14",
                        title: "Aula 14 — Aplicação: Conversão de Unidades (Grandezas Compostas)",
                        
                        content: `
                            <h2>Grandezas Compostas</h2>

                            <h3>Exemplos:</h3>

                            <h3>a) 1<sup>m</sup>&frasl;<sub>s</sub> (1 metro por segundo) para <sup>k</sup>&frasl;<sub>h</sub> (kilômetros por hora):</h3>

                            <p>
                                Primeiro convertemos metros para kilômetros e segundos para horas:
                            </p>

                            <p class="equation">
                                1<sup>m</sup>&frasl;<sub>s</sub> = 1 * <sup>(10<sup>-3</sup>km)</sup>&frasl;<sub>(<sup>1h</sup>&frasl;<sub>3600</sub>)</sub>
                            </p>

                            <p>
                                Agora fazemos a divisão:
                            </p>

                            <p class="equation">
                                1 * <sup>(10<sup>-3</sup>km)</sup>&frasl;<sub>(<sup>1h</sup>&frasl;<sub>3600</sub>)</sub> = 1 * 10<sup>-3</sup> * <sup>3600</sup>&frasl;<sub>1</sub> * <sup>km</sup>&frasl;<sub>h</sub><br>
                                = <sup>1</sup>&frasl;<sub>1000</sub> * 3600 * <sup>km</sup>&frasl;<sub>h</sub> = 3,6<sup>km</sup>&frasl;<sub>h</sub>
                            </p>

                            <p>
                                Ou seja, 1<sup>m</sup>&frasl;<sub>s</sub> = 3,6<sup>km</sup>&frasl;<sub>h</sub>
                            </p>

                            <h3>b) 180<sup>cm</sup>&frasl;<sub>min</sub> (180 centímetros por minuto) para <sup>m</sup>&frasl;<sub>s</sub> (metros por segundo):</h3>

                            <p>
                                Primeiro convertemos centímetros para metros e minutos para segundos:
                            </p>

                            <p class="equation">
                                180<sup>cm</sup>&frasl;<sub>min</sub> = 180 * <sup>10<sup>-2</sup>m</sup>&frasl;<sub>60s</sub>
                            </p>

                            <p>
                                Agora só precisamos simplificar a equação:
                            </p>

                            <p class="equation">
                                180 * <sup>10<sup>-2</sup>m</sup>&frasl;<sub>60s</sub> = 3 * 10<sup>-2</sup> * <sup>m</sup>&frasl;<sub>s</sub><br>
                                = <sup>3</sup>&frasl;<sub>100</sub> * <sup>m</sup>&frasl;<sub>s</sub> = 0,03<sup>m</sup>&frasl;<sub>s</sub>
                            </p>

                            <p>
                                Ou seja, 180<sup>cm</sup>&frasl;<sub>min</sub> = 0,03<sup>m</sup>&frasl;<sub>s</sub>
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "powers-15",
                        title: "Aula 15 — Potenciação e Radiciação: Resumo Geral",
                        
                        content: `
                            <h2>Resumo das Operações</h2>

                            <h3>Adição/Subtração</h3>

                            <p>
                                + ←inversas→ -
                            </p>

                            <p>
                                Exemplo:
                            </p>

                            <p class="equation">
                                7 <strong style="color: #00FF00">+ 3</strong> <strong style="color: #FF0000">- 3</strong> = 7
                            </p>

                            <h3>Multiplicação/Divisão</h3>

                            <p>
                                * ←inversas→ /
                            </p>

                            <p>
                                Exemplo:
                            </p>

                            <p class="equation">
                                7 <strong style="color: #00FF00">* 3</strong> &nbsp&nbsp&nbsp<br>
                                <strong style="color: #FF0000">—————</strong> = 7<br>
                                &nbsp&nbsp<strong style="color: #FF0000">3</strong> &nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <h3>Potenciação/Radiciação</h3>

                            <p>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp▢<sup><sup>1</sup>&frasl;<sub>n</sub></sup><br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp↗<br>
                                ▢<sup>n</sup> ←inversas<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp↘<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<sup>n</sup>&radic;▢
                            </p>

                            <p>
                                Exemplo:
                            </p>

                            <p class="equation">
                                <strong style="color: #FF0000">(</strong>7<strong style="color: #00FF00"><sup>3</sup></strong><strong style="color: #FF0000">)<sup><sup>1</sup>&frasl;<sub>3</sub></sup></strong> = 7<sup>(<strong style="color: #00FF00">3</strong> * <strong style="color: #FF0000"><sup>1</sup>&frasl;<sub>3</sub></strong>)</sup> = 7
                            </p>

                            <p class="equation">
                                <strong style="color: #FF0000"><sup>3</sup>&radic;(</strong>7<strong style="color: #00FF00"><sup>3</sup></strong><strong style="color: #FF0000">)</strong> = 7
                            </p>
                        `,

                        exercises: []
                    }
                ]
            },

            {
                id: "equations",
                title: "Equações e Manipulações Algébricas",
                description: "Módulo sobre equações e manipulações algébricas.",

                lessons: [
                    {
                        id: "equations-1",
                        title: "Aula 01 — Equações do Primeiro Grau e Sistemas Lineares",
                        
                        content: `
                            <h2>Equações</h2>

                            <h3>Latim: Equatione (igualar, pesar)</h3>

                            <p>
                                Surgem com os egípcios no papiro de Rhind (1650 a.C.)
                            </p>

                            <p>
                                Com os árabes (sec. IX) as equações adquirem o formalismo algébrico.
                            </p>

                            <h2>Equações do Primeiro Grau</h2>

                            <p>
                                <strong>Grau:</strong> maior potência da variável na equação.<br>
                                Exemplo:
                            </p>

                            <p class="equation">
                                3x<sup>2</sup> + 4x = 0 (2º grau)<br>
                                2x<sup>3</sup> - x + 7 = 0 (3º grau)<br>
                                -17x + 5 = 0 (1º grau)<br>
                                4x<sup>6</sup> - 3x<sup>5</sup> + 1 = 0 (6º grau)
                            </p>

                            <h3>Regras do jogo para manipulação de equações:</h3>

                            <p>
                                Noções Comuns:
                            </p>

                            <p>
                                - Coisas iguais adicionadas a coisas iguais formam coisas iguais.<br>
                                - Coisas iguais subtraídas de coisas iguais formam coisas iguais.
                            </p>

                            <h2>Sistemas Lineares</h2>

                            <h3>Exemplo #01:</h3>

                            <p class="equation">
                                / 2x + y = 7 (I)<br>
                                &#92 x - y = 2 (II)
                            </p>

                            <p>
                                Caminho 1:
                            </p>

                            <p class="equation">
                                x - y = 2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                x - y + y = 2 + y&nbsp<br>
                                x = 2 + y &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                2x + y = 7 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                2(2 + y) + y = 7 &nbsp<br>
                                4 + 2y + y = 7 &nbsp&nbsp&nbsp<br>
                                4 + 3y - 4 = 7 - 4<br>
                                3y = 3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                3y / 3 = 3 / 3 &nbsp&nbsp&nbsp<br>
                                y = 1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                x - y = 2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                x - 1 = 2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                x - 1 + 1 = 2 + 1&nbsp<br>
                                x = 3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Caminho 2:
                            </p>

                            <p class="equation">
                                / 2x + y = 7 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &#92 x - y = 2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                (2x + y) + (x - y) = (7) + (2)<br>
                                2x + x + y - y = 7 + 2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                3x = 9 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                3x / 3 = 9 / 3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                x = 3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                2x + y = 7 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                (2 * 3) + y = 7 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                6 + y = 7 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                6 + y - 6 = 7 - 6 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                y = 1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                            </p>

                            <h3>Exemplo #02:</h3>

                            <p class="equation">
                                / 6x - 2y = 4 (I)<br>
                                &#92 2x - y = 1 (II)
                            </p>

                            <p class="equation">
                                / 6x - 2y = 4 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &#92 2x - y = 1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                / 6x - 2y = 4 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &#92 2(2x - y) = 2(1) &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                / 6x - 2y = 4 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                &#92 4x - 2y = 2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                (6x - 2y) - (4x - 2y) = (4) - (2)<br>
                                6x - 4x - 2y + 2y = 4 - 2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                2x = 2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                2x / 2 = 2 / 2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                x = 1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                2x - y = 1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                (2 * 1) - y = 1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                2 - y - 2 = 1 - 2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                -y = -1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                -y * (-1) = -1 * (-1) &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                y = 1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "equations-2",
                        title: "Aula 02 — Interpretação Geométrica do Sistema Linear",
                        
                        content: `
                            <h2>Interpretação Geométrica</h2>

                            <h3><strong style="color: #00FF00">y</strong> = 2x - 1</h3>

                            <p>
                                Vamos criar uma tabela com os possíveis valores:
                            </p>

                            <div class="table-container">
                                <table class="study-table">
                                    <thead>
                                        <tr>
                                            <th rowspan="2" style="color: #00FF00">y</th>
                                            <th colspan="2">x</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        <tr>
                                            <td>-1</td>
                                            <td>0</td>
                                        </tr>
                                        <tr>
                                            <td>1</td>
                                            <td>1</td>
                                        </tr>
                                        <tr>
                                            <td>3</td>
                                            <td>2</td>
                                        </tr>
                                        <tr>
                                            <td>5</td>
                                            <td>3</td>
                                        </tr>
                                        <tr>
                                            <td>7</td>
                                            <td>4</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <p>
                                Vimos que a cada unidade que <i>x</i> aumenta, o <i>y</i> aumenta em duas unidades.
                            </p>

                            <h3><strong style="color: #FF0000">y</strong> = 6x - 2</h3>

                            <p>
                                Também vamos criar uma tabela com os possíveis valores:
                            </p>

                            <div class="table-container">
                                <table class="study-table">
                                    <thead>
                                        <tr>
                                            <th rowspan="2" style="color: #FF0000">y</th>
                                            <th colspan="2">x</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        <tr>
                                            <td>-2</td>
                                            <td>0</td>
                                        </tr>
                                        <tr>
                                            <td>4</td>
                                            <td>1</td>
                                        </tr>
                                        <tr>
                                            <td>10</td>
                                            <td>2</td>
                                        </tr>
                                        <tr>
                                            <td>16</td>
                                            <td>3</td>
                                        </tr>
                                        <tr>
                                            <td>22</td>
                                            <td>4</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <p>
                                Vimos que a cada unidade que <i>x</i> aumenta, o <i>y</i> aumenta em seis unidades.
                            </p>

                            <p>
                                Agora vamos adicionar esses resultados em um gráfico. Assim teremos uma representação geométrica.
                            </p>

                            <div class="graph-container">
                                <svg
                                    class="math-graph"
                                    viewBox="0 0 640 440"
                                    xmlns="http://www.w3.org/2000/svg"
                                    role="img"
                                    aria-label="Gráfico de duas retas com pontos para x de zero a quatro e ponto de interseção"
                                >
                                    <!-- Grid -->
                                    <g stroke="#888888" stroke-opacity="0.2" stroke-width="1">
                                        <path d="
                                            M70 40 V400 M200 40 V400 M330 40 V400
                                            M460 40 V400 M590 40 V400
                                            M70 40 H590 M70 100 H590 M70 160 H590
                                            M70 220 H590 M70 280 H590 M70 340 H590
                                            M70 370 H590 M70 400 H590
                                        "/>
                                    </g>

                                    <!-- Axes -->
                                    <g stroke="currentColor" stroke-width="2">
                                        <path d="M70 370 H600"/>
                                        <path d="M70 410 V25"/>
                                    </g>

                                    <!-- Axis arrows -->
                                    <g fill="currentColor">
                                        <path d="M600 370 l-9 -5 v10 z"/>
                                        <path d="M70 25 l-5 9 h10 z"/>
                                    </g>

                                    <!-- Axis labels -->
                                    <g fill="currentColor" font-size="13">
                                        <text x="605" y="389">x</text>
                                        <text x="83" y="25">y</text>

                                        <text x="65" y="389">0</text>
                                        <text x="195" y="389">1</text>
                                        <text x="325" y="389">2</text>
                                        <text x="455" y="389">3</text>
                                        <text x="585" y="389">4</text>

                                        <text x="42" y="405">-2</text>
                                        <text x="42" y="345">2</text>
                                        <text x="42" y="285">6</text>
                                        <text x="42" y="225">10</text>
                                        <text x="42" y="165">14</text>
                                        <text x="42" y="105">18</text>
                                        <text x="42" y="45">22</text>
                                    </g>

                                    <!-- First equation: y = 2x - 1 -->
                                    <line
                                        x1="70" y1="385"
                                        x2="590" y2="265"
                                        stroke="#00FF00"
                                        stroke-width="3"
                                    />

                                    <!-- Second equation: y = 6x - 2 -->
                                    <line
                                        x1="70" y1="400"
                                        x2="590" y2="40"
                                        stroke="#FF0000"
                                        stroke-width="3"
                                    />

                                    <!-- Green points -->
                                    <g fill="#00FF00" stroke="#111111" stroke-width="1.5">
                                        <circle cx="70" cy="385" r="5"/>
                                        <circle cx="200" cy="355" r="5"/>
                                        <circle cx="330" cy="325" r="5"/>
                                        <circle cx="460" cy="295" r="5"/>
                                        <circle cx="590" cy="265" r="5"/>
                                    </g>

                                    <!-- Red points -->
                                    <g fill="#FF0000" stroke="#111111" stroke-width="1.5">
                                        <circle cx="70" cy="400" r="5"/>
                                        <circle cx="200" cy="310" r="5"/>
                                        <circle cx="330" cy="220" r="5"/>
                                        <circle cx="460" cy="130" r="5"/>
                                        <circle cx="590" cy="40" r="5"/>
                                    </g>

                                    <!-- Intersection guides -->
                                    <g stroke="#2563EB" stroke-width="1.5" stroke-dasharray="5 5">
                                        <path d="M102.5 377.5 V370"/>
                                        <path d="M102.5 377.5 H70"/>
                                    </g>

                                    <!-- Intersection point -->
                                    <circle
                                        cx="102.5"
                                        cy="377.5"
                                        r="7"
                                        fill="#2563EB"
                                        stroke="white"
                                        stroke-width="2"
                                    />

                                    <!-- Intersection label -->
                                    <text
                                        x="112"
                                        y="350"
                                        fill="currentColor"
                                        font-size="13"
                                        font-weight="bold"
                                    >
                                        (0,25; -0,5)
                                    </text>
                                </svg>
                            </div>

                            <div class="graph-legend">
                                <span>
                                    <span class="legend-color" style="background: #00FF00"></span>
                                    y = 2x - 1
                                </span>

                                <span>
                                    <span class="legend-color" style="background: #FF0000"></span>
                                    y = 6x - 2
                                </span>

                                <span>
                                    <span class="legend-color" style="background: #2563EB"></span>
                                    Ponto de interseção
                                </span>
                            </div>

                            <p>
                                A solução de um sistema linear é o ponto de encontro das duas retas! 
                            </p>

                            <p>
                                Agora vamos para um sistema linear impossível:
                            </p>

                            <p class="equation">
                                / 2y + 4x = 10<br>
                                &#92 2x + y = 4 &nbsp
                            </p>

                            <p>
                                Isolando o <i>y</i>:
                            </p>

                            <p class="equation">
                                / y = -2x + 5<br>
                                &#92 y = -2x + 4
                            </p>

                            <p>
                                Note que <i>x</i> em ambas as equações tem o mesmo multiplicador (-2), isso implica no quanto a reta ficará inclinada.
                            </p>

                            <h3><strong style="color: #00FF00">y</strong> = -2x + 5</h3>

                            <div class="table-container">
                                <table class="study-table">
                                    <thead>
                                        <tr>
                                            <th rowspan="2" style="color: #00FF00">y</th>
                                            <th colspan="2">x</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        <tr>
                                            <td>5</td>
                                            <td>0</td>
                                        </tr>
                                        <tr>
                                            <td>3</td>
                                            <td>1</td>
                                        </tr>
                                        <tr>
                                            <td>1</td>
                                            <td>2</td>
                                        </tr>
                                        <tr>
                                            <td>-1</td>
                                            <td>3</td>
                                        </tr>
                                        <tr>
                                            <td>-3</td>
                                            <td>4</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h3><strong style="color: #FF0000">y</strong> = -2x + 4</h3>

                            <div class="table-container">
                                <table class="study-table">
                                    <thead>
                                        <tr>
                                            <th rowspan="2" style="color: #FF0000">y</th>
                                            <th colspan="2">x</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        <tr>
                                            <td>4</td>
                                            <td>0</td>
                                        </tr>
                                        <tr>
                                            <td>2</td>
                                            <td>1</td>
                                        </tr>
                                        <tr>
                                            <td>0</td>
                                            <td>2</td>
                                        </tr>
                                        <tr>
                                            <td>-2</td>
                                            <td>3</td>
                                        </tr>
                                        <tr>
                                            <td>-4</td>
                                            <td>4</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div class="graph-container">
                                <svg
                                    class="math-graph"
                                    viewBox="0 0 640 440"
                                    xmlns="http://www.w3.org/2000/svg"
                                    role="img"
                                    aria-label="Gráfico de duas retas paralelas, sem ponto de interseção"
                                >
                                    <!-- Grid -->
                                    <g stroke="#888888" stroke-opacity="0.2" stroke-width="1">
                                        <path d="
                                            M70 40 V400 M200 40 V400 M330 40 V400
                                            M460 40 V400 M590 40 V400

                                            M70 40 H590 M70 70 H590 M70 100 H590
                                            M70 130 H590 M70 160 H590 M70 190 H590
                                            M70 220 H590 M70 250 H590 M70 280 H590
                                            M70 310 H590 M70 340 H590 M70 370 H590
                                        "/>
                                    </g>

                                    <!-- Axes -->
                                    <g stroke="currentColor" stroke-width="2">
                                        <path d="M70 220 H600"/>
                                        <path d="M70 410 V25"/>
                                    </g>

                                    <!-- Axis arrows -->
                                    <g fill="currentColor">
                                        <path d="M600 220 l-9 -5 v10 z"/>
                                        <path d="M70 25 l-5 9 h10 z"/>
                                    </g>

                                    <!-- Axis labels -->
                                    <g fill="currentColor" font-size="13">
                                        <text x="605" y="238">x</text>
                                        <text x="83" y="25">y</text>

                                        <text x="65" y="238">0</text>
                                        <text x="195" y="238">1</text>
                                        <text x="325" y="238">2</text>
                                        <text x="455" y="238">3</text>
                                        <text x="585" y="238">4</text>

                                        <text x="42" y="44">6</text>
                                        <text x="42" y="74">5</text>
                                        <text x="42" y="104">4</text>
                                        <text x="42" y="134">3</text>
                                        <text x="42" y="164">2</text>
                                        <text x="42" y="194">1</text>
                                        <text x="42" y="254">-1</text>
                                        <text x="42" y="284">-2</text>
                                        <text x="42" y="314">-3</text>
                                        <text x="42" y="344">-4</text>
                                        <text x="42" y="374">-5</text>
                                    </g>

                                    <!-- First equation: y = -2x + 5 -->
                                    <line
                                        x1="70" y1="70"
                                        x2="590" y2="310"
                                        stroke="#00FF00"
                                        stroke-width="3"
                                    />

                                    <!-- Second equation: y = -2x + 4 -->
                                    <line
                                        x1="70" y1="100"
                                        x2="590" y2="340"
                                        stroke="#FF0000"
                                        stroke-width="3"
                                    />

                                    <!-- Green points -->
                                    <g fill="#00FF00" stroke="#111111" stroke-width="1.5">
                                        <circle cx="70" cy="70" r="5"/>
                                        <circle cx="200" cy="130" r="5"/>
                                        <circle cx="330" cy="190" r="5"/>
                                        <circle cx="460" cy="250" r="5"/>
                                        <circle cx="590" cy="310" r="5"/>
                                    </g>

                                    <!-- Red points -->
                                    <g fill="#FF0000" stroke="#111111" stroke-width="1.5">
                                        <circle cx="70" cy="100" r="5"/>
                                        <circle cx="200" cy="160" r="5"/>
                                        <circle cx="330" cy="220" r="5"/>
                                        <circle cx="460" cy="280" r="5"/>
                                        <circle cx="590" cy="340" r="5"/>
                                    </g>
                                </svg>
                            </div>

                            <div class="graph-legend">
                                <span>
                                    <span class="legend-color" style="background: #00FF00"></span>
                                    y = -2x + 5
                                </span>

                                <span>
                                    <span class="legend-color" style="background: #FF0000"></span>
                                    y = -2x + 4
                                </span>
                            </div>

                            <p>
                                Como as retas têm a mesma inclinação, ou seja, o <i>x</i> tem o mesmo multiplicador nas duas equações, elas nunca se encontrarão.<br>
                                Isto é um sistema linear sem ponto de intercessão, sendo assim, o sistema é impossível e não tem resposta correta.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "equations-3",
                        title: "Aula 03 — Equação do Segundo Grau",
                        
                        content: `
                            <h2>Equação do Segundo Grau</h2>

                            <h3><i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i> = 0 &nbsp&nbsp→ &nbsp&nbsp(a ≠ 0)</h3>

                            <p>
                                As soluções da equação do 2º grau são dadas pela fórmula de Bháskara:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp-b ± &radic;Δ<br>
                                x = ———————<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2a &nbsp
                            </p>

                            <p>
                                Em que Δ é o discriminante da equação, dado por: Δ = <i>b</i><sup>2</sup> - 4<i>ac</i>
                            </p>

                            <h3>Exemplo: <i>x</i><sup>2</sup> + <i>x</i> - 2 = 0</h3>

                            <p>
                                Botando de uma maneira mais fácil de visualizar:
                            </p>

                            <p class="equation">
                                1x<sup>2</sup> + 1x - 2 = 0
                            </p>

                            <p>
                                Agora aplicamos o Bháskara com a seguinte estrutura:
                            </p>

                            <p class="equation">
                                a = 1&nbsp<br>
                                b = 1&nbsp<br>
                                c = -2
                            </p>

                            <p>
                                Na equação:
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp-1 ± &radic;[1<sup>2</sup> - 4 * 1 * (-2)] &nbsp&nbsp-1 ± &radic;(1 + 8)<br>
                                x = ————————————————————————— = —————————————<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2 * 1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p class="equation">
                                &nbsp&nbsp&nbsp&nbsp-1 ± &radic;9 &nbsp&nbsp-1 ± 3<br>
                                x = ——————— = ——————<br>
                                &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp2 &nbsp
                            </p>

                            <p>
                                A partir daí, podemos ter duas possibilidades de resposta:
                            </p>

                            <p class="equation">
                                x<sub>1</sub> = <sup>(-1 + 3)</sup>&frasl;<sub>2</sub> = <sup>2</sup>&frasl;<sub>2</sub> = 1 &nbsp<br>
                                <br>
                                x<sub>2</sub> = <sup>(-1 - 3)</sup>&frasl;<sub>2</sub> = <sup>-4</sup>&frasl;<sub>2</sub> = -2
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "equations-4",
                        title: "Aula 04 — Equação do Segundo Grau: Dedução do Bháskara",
                        
                        content: `
                            <h2>A Dedução da Equação de Bháskara</h2>

                            <p>
                                Vamos usar a seguinte equação: <i>ax</i><sup>2</sup> + <i>bx</i> + c = 0<br>
                                Queremos primeiro isolar o <i>x</i>, primeiro dividimos a equação por <i>a</i>:
                            </p>

                            <p class="equation">
                                ax<sup>2</sup> + bx + c = 0<br>
                                ↓<br>
                                ÷a<br>
                                ↓<br>
                                x<sup>2</sup> + (<sup>b</sup>&frasl;<sub>a</sub>)x + <sup>c</sup>&frasl;<sub>a</sub> = 0
                            </p>

                            <p>
                                Agora vamos transformar a equação em um produto notável.<br>
                                Sabemos que: (<i>x</i> + ▢)<sup>2</sup> = <i>x</i><sup>2</sup> + 2 * ▢ * <i>x</i> + ▢<sup>2</sup><br>
                                Então vamos tentar fazer a nossa equação ter esse formato:
                            </p>

                            <p class="equation">
                                x<sup>2</sup> + <span style="color: #FF0000">(<sup>b</sup>&frasl;<sub>a</sub>)</span>x + <span style="color: #00FF00"><sup>c</sup>&frasl;<sub>a</sub></span> = 0<br>
                                ↓<br>
                                x<sup>2</sup> + <span style="color: #FF0000">2 * ▢</span> * x + <span style="color: #00FF00">▢<sup>2</sup></span> = 0<br>
                                ↓<br>
                                <sup>b</sup>&frasl;<sub>a</sub> = 2 * ▢<br>
                                ↓<br>
                                ▢ = <sup>b</sup>&frasl;<sub>2a</sub>
                            </p>

                            <p>
                                Agora podemos fazer o (<i>x</i> + ▢)<sup>2</sup>:
                            </p>

                            <p class="equation">
                                (x + <sup>b</sup>&frasl;<sub>2a</sub>)<sup>2</sup> = x<sup>2</sup> + <span style="color: #FF0000">2 *</span> <sup>b</sup>&frasl;<sub><span style="color: #FF0000">2</span>a</sub> * x + (<sup>b</sup>&frasl;<sub>2a</sub>)<sup>2</sup><br>
                                ↓<br>
                                (x + <sup>b</sup>&frasl;<sub>2a</sub>)<sup>2</sup> = x<sup>2</sup> + <sup>b</sup>&frasl;<sub>a</sub> + (<sup>b</sup>&frasl;<sub>2a</sub>)<sup>2</sup>
                            </p>

                            <p>
                                Temos que transformar a nossa equação inicial neste reultado que obtemos:
                            </p>

                            <p class="equation">
                                x<sup>2</sup> + (<sup>b</sup>&frasl;<sub>a</sub>)x + <sup>c</sup>&frasl;<sub>a</sub> = 0<br>
                                ↓<br>
                                x<sup>2</sup> + (<sup>b</sup>&frasl;<sub>a</sub>)x + <sup>c</sup>&frasl;<sub>a</sub> <span style="color: #FF0000">- <sup>c</sup>&frasl;<sub>a</sub></span> = 0 <span style="color: #FF0000">- <sup>c</sup>&frasl;<sub>a</sub></span><br>
                                ↓<br>
                                x<sup>2</sup> + (<sup>b</sup>&frasl;<sub>a</sub>)x = -<sup>c</sup>&frasl;<sub>a</sub><br>
                                ↓<br>
                                x<sup>2</sup> + (<sup>b</sup>&frasl;<sub>a</sub>)x + <span style="color: #00FF00">(<sup>b</sup>&frasl;<sub>2a</sub>)<sup>2</sup></span> = <span style="color: #00FF00">(<sup>b</sup>&frasl;<sub>2a</sub>)<sup>2</sup></span> - <sup>c</sup>&frasl;<sub>a</sub><br>
                                ↓<br>
                                x<sup>2</sup> + (<sup>b</sup>&frasl;<sub>a</sub>)x + (<sup>b</sup>&frasl;<sub>2a</sub>)<sup>2</sup> = <sup>b<sup>2</sup></sup>&frasl;<sub>4a<sup>2</sup></sub> - <sup>c</sup>&frasl;<sub>a</sub>
                            </p>

                            <p>
                                Agora podemos simplificar o nosso lado esquedo da equação com o nosso produto notável que descobrimos antes:
                            </p>

                            <p class="equation">
                                <span style="color: #00FF00">x<sup>2</sup> + (<sup>b</sup>&frasl;<sub>a</sub>)x + (<sup>b</sup>&frasl;<sub>2a</sub>)<sup>2</sup></span> = <sup>b<sup>2</sup></sup>&frasl;<sub>4a<sup>2</sup></sub> - <sup>c</sup>&frasl;<sub>a</sub><br>
                                ↓<br>
                                <span style="color: #00FF00">(x + <sup>b</sup>&frasl;<sub>2a</sub>)<sup>2</sup></span> = <sup>b<sup>2</sup></sup>&frasl;<sub>4a<sup>2</sup></sub> - <sup>(c <span style="color: #FF0000">* 4a</span>)</sup>&frasl;<sub>(a <span style="color: #FF0000">* 4a</span>)</sub><br>
                                ↓<br>
                                (x + <sup>b</sup>&frasl;<sub>2a</sub>)<sup>2</sup> = <sup>(b<sup>2</sup> - 4ac)</sup>&frasl;<sub>4a<sup>2</sup></sub>
                            </p>

                            <p>
                                Perceba que na parte direita da equação nós temos "<i>b</i><sup>2</sup> - 4<i>ac</i>" que é justamente o Δ (delta) da Fórmula de Bháskara.<br>
                                Podemos a partir daí, tirar a raiz quadrada dos dois lados:
                            </p>

                            <p class="equation">
                                &radic;[(x + <sup>b</sup>&frasl;<sub>2a</sub>)<sup>2</sup>] = <sup>&radic;(b<sup>2</sup> - 4ac)</sup>&frasl;<sub>&radic;(4a<sup>2</sup>)</sub><br>
                                ↓<br>
                                x + <sup>b</sup>&frasl;<sub>2a</sub> = <sup>&radic;(b<sup>2</sup> - 4ac)</sup>&frasl;<sub>2a</sub><br>
                                ↓<br>
                                x + <sup>b</sup>&frasl;<sub>2a</sub> <span style="color: #FF0000">- <sup>b</sup>&frasl;<sub>2a</sub></span> = <sup>&radic;(b<sup>2</sup> - 4ac)</sup>&frasl;<sub>2a</sub> <span style="color: #FF0000">- <sup>b</sup>&frasl;<sub>2a</sub></span><br>
                                ↓<br>
                                x = <sup>[-b ± &radic;(b<sup>2</sup> - 4ac)]</sup>&frasl;<sub>2a</sub>
                            </p>

                            <p>
                                E depois desse longo caminho, chegamos a nossa conhecida Fórmula de Bháskara.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "equations-5",
                        title: "Aula 05 — Exemplos",
                        
                        content: `
                            <h2>Exemplos:</h2>

                            <h3>a) <i>x</i><sup>2</sup> - 6<i>x</i> + 9 = 0</h3>

                            <p>
                                Podemos fazer utilizando a equação de Bháskara:
                            </p>

                            <p class="equation">
                                Δ = (-6)<sup>2</sup> - 4 * 1 * 9 = 36 - 36 = 0<br>
                                ↓<br>
                                &radic;Δ = &radic;0 = 0<br>
                                ↓<br>
                                x = <sup>(6 ± 0)</sup>&frasl;<sub>(2 * 1)</sub> = <sup>6</sup>&frasl;<sub>2</sub> = 3
                            </p>

                            <p>
                                Mas também podemos fazer utilizando produtos notáveis:
                            </p>

                            <p class="equation">
                                (x - y)<sup>2</sup> = x<sup>2</sup> - 2xy + y<sup>2</sup> = x<sup>2</sup> - 6x + 9<br>
                                ↓<br>
                                -6x = -2xy &nbsp&nbspe &nbsp&nbsp9 = y<sup>2</sup><br>
                                ↓<br>
                                y = 3<br>
                                ↓<br>
                                (x - 3)<sup>2</sup> = x<sup>2</sup> - 6x + 9<br>
                                ↓<br>
                                (x - 3)<sup>2</sup> = 0<br>
                                ↓<br>
                                x - 3 = 0<br>
                                ↓<br>
                                x = 3
                            </p>

                            <h3>b) <i>x</i><sup>2</sup> - 15<i>x</i> = 0</h3>

                            <p>
                                Podemos fazer utilizando a equação de Bháskara:
                            </p>

                            <p class="equation">
                                Δ = (-15)<sup>2</sup> - 4 * 1 * 0 = 225<br>
                                ↓<br>
                                &radic;Δ = &radic;225 = 15<br>
                                ↓<br>
                                x<sub>1</sub> = <sup>(15 + 15)</sup>&frasl;<sub>(2 * 1)</sub> = <sup>30</sup>&frasl;<sub>2</sub> = 15<br>
                                x<sub>2</sub> = <sup>(15 - 15)</sup>&frasl;<sub>(2 * 1)</sub> = <sup>0</sup>&frasl;<sub>2</sub> = 0
                            </p>

                            <p>
                                Mas podemos também botar o <i>x</i> em evidência:
                            </p>

                            <p class="equation">
                                x<sup>2</sup> - 15x = x(x - 15) = 0<br>
                                ↓<br>
                                (x - 15) = 0 &nbsp&nbspe &nbsp&nbspx = 0<br>
                                ↓<br>
                                x<sub>1</sub> = 15<br>
                                x<sub>2</sub> = 0
                            </p>

                            <h3>c) <i>x</i><sup>2</sup> - 10<i>x</i> + 24 = 0</h3>

                            <p>
                                Podemos fazer utilizando a equação de Bháskara:
                            </p>

                            <p class="equation">
                                Δ = (-10)<sup>2</sup> - 4 * 1 * 24 = 100 - 96 = 4<br>
                                ↓<br>
                                &radic;Δ = &radic;4 = 2<br>
                                ↓<br>
                                x<sub>1</sub> = <sup>(10 + 2)</sup>&frasl;<sub>(2 * 1)</sub> = <sup>12</sup>&frasl;<sub>2</sub> = 6<br>
                                x<sub>2</sub> = <sup>(10 - 2)</sup>&frasl;<sub>(2 * 1)</sub> = <sup>8</sup>&frasl;<sub>2</sub> = 4
                            </p>

                            <p>
                                Mas podemos usar um produto notável:
                            </p>

                            <p class="equation">
                                (x - ▢)<sup>2</sup> = x<sup>2</sup> - 2 * ▢ * x + ▢<sup>2</sup><br>
                                ↓<br>
                                (x - 5)<sup>2</sup> = x<sup>2</sup> - 10x + 25<br>
                                ↓<br>
                                x<sup>2</sup> - 10x + 24 = 0<br>
                                ↓<br>
                                x<sup>2</sup> - 10x + 24 <span style="color: #00FF00">+ 1</span> = 0 <span style="color: #00FF00">+ 1</span><br>
                                ↓<br>
                                (x - 5)<sup>2</sup> = 1<br>
                                ↓<br>
                                (x - 5) = 1 &nbsp&nbspe &nbsp&nbsp(x - 5) = -1<br>
                                ↓<br>
                                x<sub>1</sub> = 1 + 5 = 6<br>
                                x<sub>2</sub> = -1 + 5 = 4
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "equations-6",
                        title: "Aula 06 — Relações de Girard (Soma e Produto)",
                        
                        content: `
                            <h2>Relações de Girard</h2>

                            <h3><i>ax</i><sup>2</sup> + <i>bx</i> + c = 0</h3>

                            <p>
                                a) Soma das raízes da equação do 2º grau:
                            </p>

                            <p class="equation">
                                S = x<sub>1</sub> + x<sub>2</sub> = <sup>(-b + &radic;Δ - b - &radic;Δ)</sup>&frasl;<sub>2a</sub> = <sup>-2b</sup>&frasl;<sub>2a</sub> = <sup>-b</sup>&frasl;<sub>a</sub>
                            </p>

                            <p class="equation result">
                                S = <sup>-b</sup>&frasl;<sub>a</sub>
                            </p>

                            <p>
                                b) Produto das raízes da equação do 2º grau:
                            </p>

                            <p class="equation">
                                P = x<sub>1</sub> * x<sub>2</sub> = <sup>(-b + &radic;Δ)</sup>&frasl;<sub>2a</sub> * <sup>(-b - &radic;Δ)</sup>&frasl;<sub>2a</sub><br>
                                P = <sup>[(&radic;Δ - b) * (-1) * (&radic;Δ + b)]</sup>&frasl;<sub>4a<sup>2</sup></sub> = <sup>-(Δ - b<sup>2</sup>)</sup>&frasl;<sub>4a<sup>2</sup></sub><br>
                                P = <sup>-(b<sup>2</sup> - 4ac - b<sup>2</sup>)</sup>&frasl;<sub>4a<sup>2</sup></sub> = <sup>4ac</sup>&frasl;<sub>4a<sup>2</sup></sub> = <sup>c</sup>&frasl;<sub>a</sub>
                            </p>

                            <p class="equation result">
                                P = <sup>c</sup>&frasl;<sub>a</sub>
                            </p>

                            <h3>Exemplo:</h3>

                            <p>
                                <i>x</i><sup>2</sup> - 7<i>x</i> + 10 = 0
                            </p>

                            <p class="equation result">
                                S = <sup>7</sup>&frasl;<sub>1</sub> = 7
                            </p>
                        
                            <p class="equation result">
                                P = <sup>10</sup>&frasl;<sub>1</sub> = 10
                            </p>

                            <p class="equation">
                                x<sub>1</sub> + x<sub>2</sub> = 7<br>
                                x<sub>1</sub> * x<sub>2</sub> = 10
                            </p>

                            <p>
                                A partir daí já podemos presumir que <i>x</i><sub>1</sub> = 2 e que <i>x</i><sub>2</sub> = 5:
                            </p>

                            <p class="equation">
                                x<sub>1</sub> + x<sub>2</sub> = 2 + 5 = 7<br>
                                x<sub>1</sub> * x<sub>2</sub> = 2 * 5 = 10
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "equations-7",
                        title: "Aula 07 — Relações de Girard: Exemplos",
                        
                        content: `
                            <h2>Exemplo:</h2>

                            <p>
                                <strong>(Fuvest)</strong> Se <i>m</i> e <i>n</i> são raízes de <strong><i>x</i><sup>2</sup> - 6<i>x</i> + 10 = 0</strong>, então <strong><sup>1</sup>&frasl;<sub>m</sub> + <sup>1</sup>&frasl;<sub>n</sub></strong> vale:<br>
                                <br>
                                a) 6<br>
                                b) 2<br>
                                c) 1<br>
                                d) <sup>3</sup>&frasl;<sub>5</sub><br>
                                e) <sup>1</sup>&frasl;<sub>6</sub>
                            </p>

                            <h3>Resolução:</h3>

                            <p class="equation">
                                1 &nbsp&nbsp1 &nbsp&nbsp1 * n &nbsp&nbsp1 * m &nbsp&nbspm + n<br>
                                — + — = ————— + ————— = —————<br>
                                m &nbsp&nbspn &nbsp&nbspm * n &nbsp&nbspn * m &nbsp&nbspm * n
                            </p>

                            <p class="equation result">
                                m + n = <sup>-b</sup>&frasl;<sub>a</sub> = <sup>-(-6)</sup>&frasl;<sub>1</sub> = 6
                            </p>

                            <p class="equation result">
                                m * n = <sup>c</sup>&frasl;<sub>a</sub> = <sup>10</sup>&frasl;<sub>1</sub> = 10
                            </p>

                            <p class="equation">
                                m + n &nbsp&nbsp6 &nbsp&nbsp&nbsp3<br>
                                ————— = —— = —<br>
                                m * n &nbsp&nbsp10 &nbsp&nbsp5
                            </p>

                            <p>
                                Resposta: "d) <sup>3</sup>&frasl;<sub>5</sub>"
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "equations-8",
                        title: "Aula 08 — Equação Biquadrada",
                        
                        content: `
                            <h2>Equação Biquadrada</h2>

                            <h3>Exemplo:</h3>

                            <p>
                                <i>x</i><sup>4</sup> - 13<i>x</i><sup>2</sup> + 36 = 0
                            </p>

                            <p>
                                Podemos converter ela em uma equação do segundo grau:
                            </p>

                            <p class="equation">
                                x<sup>2</sup> = y<br>
                                <span style="color: #00FF00">(</span>x<sup>2</sup><span style="color: #00FF00">)<sup>2</sup></span> = <span style="color: #00FF00">(</span>y<span style="color: #00FF00">)<sup>2</sup></span><br>
                                x<sup>4</sup> = y<sup>2</sup>
                            </p>

                            <p class="equation">
                                x<sup>4</sup> - 13x<sup>2</sup> + 36 = 0<br>
                                ↓<br>
                                y<sup>2</sup> - 13y + 36 = 0
                            </p>

                            <p>
                                Agora resolvemos a equação <i>y</i><sup>2</sup> - 13<i>y</i> + 36 = 0:
                            </p>

                            <p class="equation">
                                Δ = (-13)<sup>2</sup> - 4 * 1 * 36 = 169 - 144 = 25<br>
                                &radic;Δ = &radic;25 = 5
                            </p>

                            <p class="equation result">
                                y<sub>1</sub> = <sup>(13 + 5)</sup>&frasl;<sub>(2 * 1)</sub> = <sup>18</sup>&frasl;<sub>2</sub> = 9<br>
                                y<sub>2</sub> = <sup>(13 - 5)</sup>&frasl;<sub>(2 * 1)</sub> = <sup>8</sup>&frasl;<sub>2</sub> = 4
                            </p>

                            <p>
                                Descobrimos o valor de <i>y</i>, porém, <i>y</i> = <i>x</i><sup>2</sup>, então:
                            </p>

                            <p class="equation">
                                y<sub>1</sub> = 9 = x<sup>2</sup><br>
                                x<sub>1</sub> = 3<br>
                                x<sub>2</sub> = -3<br>
                                ↓<br>
                                y<sub>2</sub> = 4 = x<sup>2</sup><br>
                                x<sub>3</sub> = 2<br>
                                x<sub>4</sub> = -2
                            </p>

                            <p>
                                Assim conseguimos os 4 valores que satisfazem  equação <i>x</i><sup>4</sup> - 13<i>x</i><sup>2</sup> + 36 = 0:
                            </p>

                            <p class="equation result">
                                x<sub>1</sub> = 3<br>
                                x<sub>2</sub> = -3<br>
                                x<sub>3</sub> = 2<br>
                                x<sub>4</sub> = -2
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "equations-9",
                        title: "Aula 09 — Outras Equações (Irracionais)",
                        
                        content: `
                            <h2>Equações Irracionais</h2>

                            <h3>Exemplo</h3>

                            <p>
                                &radic;(<i>x</i> - 5) - 4 = 0
                            </p>

                            <p>
                                O primeiro passo é isolar a raiz:
                            </p>

                            <p class="equation">
                                &radic;(x - 5) - 4 = 0<br>
                                ↓<br>
                                &radic;(x - 5) - 4 <span style="color: #00FF00">+ 4</span> = 0 <span style="color: #00FF00">+ 4</span><br>
                                ↓<br>
                                &radic;(x - 5) = 4
                            </p>

                            <p>
                                Assim podemos elevar os dois lados ao quadrado:
                            </p>

                            <p class="equation">
                                &radic;(x - 5) = 4<br>
                                ↓<br>
                                <span style="color: #00FF00">[</span>&radic;(x - 5)<span style="color: #00FF00">]<sup>2</sup></span> = 4<span style="color: #00FF00"><sup>2</sup></span><br>
                                ↓<br>
                                x - 5 = ±16
                            </p>

                            <p>
                                Depois, basta resolver a equação normalmente:
                            </p>

                            <p class="equation">
                                x - 5 = ±16<br>
                                ↓<br>
                                x - 5 <span style="color: #00FF00">+ 5</span> = ±16 <span style="color: #00FF00">+ 5</span><br>
                                ↓<br>
                                x = 5 ± 16
                            </p>

                            <p class="equation result">
                                x<sub>1</sub> = 5 + 16 = 21<br>
                                x<sub>2</sub> = 5 - 16 = -11
                            </p>

                            <p>
                                Com essas duas respostas precisamos ainda validar elas na equação original:
                            </p>

                            <p class="equation">
                                &radic;(x<sub>1</sub> - 5) - 4 = 0<br>
                                &radic;(21 - 5) - 4 = 0<br>
                                &radic;16 - 4 = 0 &nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                4 - 4 = 0 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                            </p>

                            <p class="equation">
                                &radic;(x<sub>2</sub> - 5) - 4 = 0&nbsp<br>
                                &radic;(-11 - 5) - 4 = 0<br>
                                <span style="color: #FF0000">&radic;(-16)</span> - 4 = 0 &nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Neste segundo caso chegamos em &radic;(-16), um valor que não existe. Não um único valor que elevado ao quadrado resulte em -16 (pelo menos não no campo dos números reais).
                            </p>

                            <p class="equation result">
                                4<sup>2</sup> = 16<br>
                                (-4)<sup>2</sup> = 16
                            </p>

                            <p>
                                Logo, nossa única resposta para este problema é o <i>x</i><sub>1</sub>, ou seja, 21.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "equations-10",
                        title: "Aula 10 — Exemplo 02",
                        
                        content: `
                            <h3>Exemplo</h3>

                            <p>
                                &radic;(<i>x</i> + 4) - 2 = <i>x</i>
                            </p>

                            <p>
                                Começamos novamente isolando a raiz de um lado:
                            </p>

                            <p class="equation">
                                &radic;(x + 4) - 2 = x<br>
                                ↓<br>
                                &radic;(x + 4) - 2 <span style="color: #00FF00">+ 2</span> = x <span style="color: #00FF00">+ 2</span><br>
                                ↓<br>
                                &radic;(x + 4) = x + 2
                            </p>

                            <p>
                                Agora elevamos os dois lados ao quadrado também:
                            </p>

                            <p class="equation">
                                &radic;(x + 4) = x + 2<br>
                                ↓<br>
                                <span style="color: #00FF00">[</span>&radic;(x + 4)<span style="color: #00FF00">]<sup>2</sup></span> = <span style="color: #00FF00">(</span>x + 2<span style="color: #00FF00">)<sup>2</sup></span><br>
                                ↓<br>
                                x + 4 = x<sup>2</sup> + 4x + 4<br>
                                ↓<br>
                                x + 4 <span style="color: #FF0000">- x - 4</span> = x<sup>2</sup> + 4x + 4 <span style="color: #FF0000">- x - 4</span><br>
                                ↓<br>
                                0 = x<sup>2</sup> + 3x<br>
                            </p>

                            <p>
                                Podemos assim aplicar a distributiva:
                            </p>

                            <p class="equation">
                                0 = x<sup>2</sup> + 3x<br>
                                ↓<br>
                                0 = x(x + 3)
                            </p>

                            <p>
                                Com isso já sabemos qual os possíveis valores de <i>x</i>:
                            </p>

                            <p class="equation">
                                x(x + 3) = 0<br>
                                ↓<br>
                                x<sub>1</sub> = 0<br>
                                x<sub>2</sub> = 0 - 3 = -3
                            </p>

                            <p>
                                Com os possíveis resultados em mente, temos que testá-los na equação inicial:
                            </p>

                            <p class="equation">
                                &radic;(x<sub>1</sub> + 4) - 2 = x<sub>1</sub><br>
                                &radic;(0 + 4) - 2 = 0 &nbsp<br>
                                &radic;4 - 2 = 0 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                2 - 2 = 0 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                            </p>

                            <p class="equation">
                                &radic;(x<sub>2</sub> + 4) - 2 = x<sub>2</sub><br>
                                &radic;(-3 + 4) - 2 = -3<br>
                                &radic;1 - 2 = -3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                1 - 2 = -3 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                <span style="color: #FF0000">-1 ≠ -3</span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Obviamente -1 é diferente de -3, então o -3 não é uma resposta válida, nos deixa apenas com o 0 como resposta correta.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "equations-11",
                        title: "Aula 11 — Discussão sobre criar raízes em uma equação",
                        
                        content: `
                            <h3>Cuidado ao criar raízes nas manipulações!</h3>

                            <p>
                                Na aula passada resolvemos a equação: &radic;(<i>x</i> + 4) - 2 = <i>x</i><br>
                                Vimos que ela tem apenas uma resposta possível, o zero, mas também chegamos em uma raiz intrusa, o -3.
                            </p>

                            <p>
                                Na etapa &radic;(<i>x</i> + 4) = <i>x</i> + 2, o <i>x</i> = -3 ainda não é válido:
                            </p>

                            <p class="equation">
                                &radic;(x + 4) = x + 2 &nbsp<br>
                                &radic;(-3 + 4) ≠ -3 + 2<br>
                                &radic;1 ≠ -1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                1 ≠ -1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                            </p>

                            <p>
                                Mas quando elevamos os dois lados ao quadrado o -3 se torna possível:
                            </p>

                            <p class="equation">
                                [&radic;(x + 4)]<sup>2</sup> = (x + 2)<sup>2</sup> &nbsp<br>
                                [&radic;(-3 + 4)]<sup>2</sup> = (-3 + 2)<sup>2</sup><br>
                                (&radic;1)<sup>2</sup> = (-1)<sup>2</sup> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                (1)<sup>2</sup> = (-1)<sup>2</sup> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                1 = 1 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Quando elevamos os dois lados ao quadrado essa ambiguidade pode aparecer. Olhe o (<i>x</i> + 2)<sup>2</sup>:
                            </p>

                            <p class="equation">
                                (x + 2)<sup>2</sup> = [(-1) * (x + 2)]<sup>2</sup><br>
                                (x + 2)<sup>2</sup> = (-1)<sup>2</sup> * (x + 2)<sup>2</sup>&nbsp<br>
                                (x + 2)<sup>2</sup> = 1 * (x + 2)<sup>2</sup> &nbsp&nbsp&nbsp&nbsp<br>
                                (x + 2)<sup>2</sup> = (x + 2)<sup>2</sup> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Veja que mesmo multiplicando o (<i>x</i> + 2) por -1 antes de elevar ele ao quadrado não temos alteração no valor.<br>
                                Quando elevamos 3 ao quadrado por exemplo, teremos 9, mas se elevarmos -3 ao quadrado também teremos 9, ou seja, quando elevamos algo ao quadrado sempre teremos duas opções que vão satisfazer aquele resultado.<br>
                                Por isso é importante testar as raízes quando fizermos uma elevação de índice par.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "equations-12",
                        title: "Aula 12 — Exemplo 03",
                        
                        content: `
                            <h3>Exemplo</h3>

                            <p>
                                &radic;<i>x</i> = &radic;(<i>x</i> - 5) + 1
                            </p>

                            <p>
                                Vamos primeiro subtrair 1 de cada lado:
                            </p>

                            <p class="equation">
                                &radic;x = &radic;(x - 5) + 1<br>
                                ↓<br>
                                &radic;(x) <span style="color: #FF0000">- 1</span> = &radic;(x - 5) + 1 <span style="color: #FF0000">- 1</span><br>
                                ↓<br>
                                &radic;(x) - 1 = &radic;(x - 5)
                            </p>

                            <p>
                                Agora elevamos os dois lados ao quadrado:
                            </p>

                            <p class="equation">
                                &radic;(x) - 1 = &radic;(x - 5)<br>
                                ↓<br>
                                <span style="color: #00FF00">[</span>&radic;(x) - 1<span style="color: #00FF00">]<sup>2</sup></span> = <span style="color: #00FF00">[</span>&radic;(x - 5)<span style="color: #00FF00">]<sup>2</sup></span><br>
                                ↓<br>
                                x - 2&radic;(x) + 1<sup>2</sup> = x - 5
                            </p>

                            <p>
                                Agora simplificamos:
                            </p>

                            <p class="equation">
                                x - 2&radic;(x) + 1 <span style="color: #FF0000">- x</span> = x - 5 <span style="color: #FF0000">- x</span><br>
                                ↓<br>
                                -2&radic;(x) + 1 = -5<br>
                                ↓<br>
                                -2&radic;(x) + 1 <span style="color: #FF0000">- 1</span> = -5 <span style="color: #FF0000">- 1</span><br>
                                ↓<br>
                                -2&radic;(x) = -6
                            </p>

                            <p>
                                Podemos elevar os dois lados ao quadrado de novo:
                            </p>

                            <p class="equation">
                                -2&radic;(x) = -6<br>
                                ↓<br>
                                <span style="color: #00FF00">[</span>-2&radic;(x)<span style="color: #00FF00">]<sup>2</sup></span> = <span style="color: #00FF00">(</span>-6<span style="color: #00FF00">)<sup>2</sup></span><br>
                                ↓<br>
                                4 * x = 36
                            </p>

                            <p>
                                E agora terminamos simplificando novamente:
                            </p>

                            <p class="equation">
                                4x = 36<br>
                                ↓<br>
                                4x <span style="color: #FF0000">/ 4</span> = 36 <span style="color: #FF0000">/ 4</span><br>
                                ↓<br>
                                x = 9
                            </p>

                            <p>
                                Vamos testar na equação inicial se esta é uma raiz válida:
                            </p>

                            <p class="equation">
                                &radic;x = &radic;(x - 5) + 1<br>
                                ↓<br>
                                &radic;9 = &radic;(9 - 5) + 1<br>
                                ↓<br>
                                3 = &radic;(4) + 1<br>
                                ↓<br>
                                3 = 2 + 1<br>
                                ↓<br>
                                3 = 3
                            </p>

                            <p>
                                Ou seja, a única raiz que esta função nos retorna está correta.
                            </p>
                        `,

                        exercises: []
                    }
                ]
            },

            {
                id: "geometry",
                title: "Noções Primitivas de Geometria e Trigonometria",
                description: "Módulo sobre geometria e trigonometria.",

                lessons: [
                    {
                        id: "geometry-1",
                        title: "Aula 01 — Postulados e Axiomas",
                        
                        content: `
                            <h2>Módulo 06: Noções de Geometria e Trigonometria</h2>

                            <h2>Parte 01: Geometria</h2>

                            <h3>As Regras do Jogo: Noções Comuns</h3>

                            <p>
                                Já vimos sobre o livro "Os Elementos" e as "Noções Comuns" que estão presentes nele, elas são válidas para toda dos os campos da matemática.<br>
                                Uma dessas noções é:
                            </p>

                            <p>
                                As coisas que se ajustam uma à outra são iguais entre si.
                            </p>

                            <p>
                                Esta noção é relacionada a congruência e semelhança de triângulos.
                            </p>

                            <h3>As Regras do Jogo: Postulados</h3>

                            <p>
                                No livro "Os Elementos" temos também os "Postulados" que são específicos da geometria.
                            </p>

                            <p>
                                1. Fique postulado traçar uma reta a partir de todo ponto até todo ponto.<br>
                                2. Também prolongar uma reta limitada, continuamente, sobre uma reta.<br>
                                3. E, com todo centro e distância, descrever um círculo.<br>
                                4. E serem iguais entre si todos os ângulos retos.<br>
                                5. E, caso uma reta, caindo sobre duas retas, faça os ângulos interiores e de mesmo lado menores do que dois retos, sendo prolongadas as duas retas, ilimitadamente, encontrarem-se no lado no qual estão os menores do que dois retos.
                            </p>

                            <h3>Postulado 1</h3>

                            <p>
                                Basicamente fala que sempre podemos traçar uma reta de um ponto a outro.
                            </p>

                            <h3>Postulado 2</h3>

                            <p>
                                O segundo fala que podemos prolongar uma reta limitada já traçada, para qualquer lado, o quanto quisermos.
                            </p>

                            <h3>Postulado 3</h3>

                            <p>
                                Este fala que se tivermos um centro e uma distância (raio), conseguimos construir um círculo através disso.
                            </p>

                            <h3>Postulado 4</h3>

                            <p>
                                Fala sobre os ângulos retos sempre serem iguais entre si. Um ângulo reto sempre tem 90 graus em uma superfície plana.
                            </p>

                            <h3>Postulado 5</h3>

                            <p>
                                A mais complexa fala que se traçarmos uma reta cortando outras duas retas ilimitadas e, gerar dois ângulos somados menores que 180 graus, estas retas ilimitadas irão se encontrar, formando assim um triângulo.<br>
                                Se gerar apenas ângulos somados iguais a 180, as duas retas são paralelas e nunca irão se encontrar.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-2",
                        title: "Aula 02 — O que é um ângulo?",
                        
                        content: `
                            <h2>Observação:</h2>

                            <h3>O que é um ângulo?</h3>

                            <p>
                                É a medida da abertura entre duas retas.
                            </p>

                            <p>
                                A base para a medida dos ângulos é a circunferência. Uma circunferência contêm 360°.
                            </p>

                            <div class="graph-container">
                                <svg
                                    class="math-graph"
                                    viewBox="0 0 500 400"
                                    xmlns="http://www.w3.org/2000/svg"
                                    role="img"
                                    aria-label="Circunferência com duas semirretas formando um ângulo de 35 graus"
                                >
                                    <!-- Circle -->
                                    <circle
                                        cx="230"
                                        cy="200"
                                        r="140"
                                        fill="none"
                                        stroke="#888888"
                                        stroke-width="2"
                                        stroke-opacity="0.6"
                                    />

                                    <!-- Horizontal reference line -->
                                    <line
                                        x1="230"
                                        y1="200"
                                        x2="390"
                                        y2="200"
                                        stroke="#2563EB"
                                        stroke-width="3"
                                    />

                                    <!-- Inclined line -->
                                    <line
                                        x1="230"
                                        y1="200"
                                        x2="360"
                                        y2="109"
                                        stroke="#FF0000"
                                        stroke-width="3"
                                    />

                                    <!-- Angle arc: 0 to 35 degrees -->
                                    <path
                                        d="M 290 200
                                        A 60 60 0 0 0 279.15 165.59"
                                        fill="none"
                                        stroke="#D69E36"
                                        stroke-width="3"
                                    />

                                    <!-- Theta label -->
                                    <text
                                        x="300"
                                        y="174"
                                        fill="#D69E36"
                                        font-size="20"
                                        font-weight="bold"
                                    >
                                        θ
                                    </text>

                                    <!-- Center point -->
                                    <circle
                                        cx="230"
                                        cy="200"
                                        r="5"
                                        fill="currentColor"
                                    />

                                    <!-- Line labels -->
                                    <text
                                        x="400"
                                        y="205"
                                        fill="#2563EB"
                                        font-size="18"
                                        font-weight="bold"
                                    >
                                        s
                                    </text>

                                    <text
                                        x="368"
                                        y="105"
                                        fill="#FF0000"
                                        font-size="18"
                                        font-weight="bold"
                                    >
                                        r
                                    </text>

                                    <!-- Zero degree label -->
                                    <text
                                        x="390"
                                        y="225"
                                        fill="currentColor"
                                        font-size="14"
                                    >
                                        0°
                                    </text>

                                    <!-- Angle value -->
                                    <text
                                        x="230"
                                        y="375"
                                        text-anchor="middle"
                                        fill="currentColor"
                                        font-size="15"
                                    >
                                        θ = 35°
                                    </text>
                                </svg>
                            </div>

                            <div class="graph-legend">
                                <span>
                                    <span class="legend-color" style="background: #FF0000"></span>
                                    Reta r
                                </span>

                                <span>
                                    <span class="legend-color" style="background: #2563EB"></span>
                                    Reta s (0°)
                                </span>

                                <span>
                                    <span class="legend-color" style="background: #D69E36"></span>
                                    Ângulo θ
                                </span>
                            </div>

                            <p>
                                O ângulo ser dividido em 360° ajuda, pois ele é divísivel por vários números base.<br>
                                Se colocarmos duas retas dividindo a circunferência exatamente ao meio teremos dois ângulos de 180° (ângulo raso).<br>
                                Dividindo em 4 ficam 4 ângulos retos de 90° (ângulo reto).<br>
                                Duvidido em 3 partes, ficam 3 ângulos de 120°.<br>
                                Em 8 seriam ângulos de 45°.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-3",
                        title: "Aula 03 — Congruência de triângulos",
                        
                        content: `
                            <h2>Congruência de triângulos</h2>

                            <p>
                                Dois triângulos são ditos congruentes (iguais) se eles são idênticos em suas medidas (ângulos todos iguais e lados todos iguais).
                            </p>

                            <h3>Caso 1: L.A.L. (Lado Ângulo Lado)</h3>

                            <p>
                                Não precisamos de fato verificar os 3 lados e os 3 ângulos para validar se dois triângulos são iguais, basta verificar dois lados e qual o ângulos entre eles.<br>
                                Se estes dois lados forem iguais e o ângulo entre eles forem iguais, é impossível o terceiro lado ter um valor diferente e, por consequência, os outros dois ângulos também.
                            </p>

                            <h3>Caso 2: A.L.A. (Ângulo Lado Ângulo)</h3>

                            <p>
                                Da mesma forma que o L.A.L. podemos só analizar dois ângulos e o lado entre eles, assim, obrigatoriamente o terceiro ângulo tem um valor fixo e, a distância da interceção dos outros dois lados que sobram, sempre será a mesma.
                            </p>

                            <h3>Caso 3: L.L.L. (Lado Lado Lado)</h3>

                            <p>
                                Caso dois triângulos tenham 3 lados iguais obrigatoriamente os três ângulos deles tâmbem vão ser iguais.
                            </p>

                            <h3>Caso 4: L.A.Aop. (Lado Ângulo Ângulo Oposto)</h3>

                            <p>
                                Podemos ter um lado e um ângulo juntos e um ângulo que aponte para esse lado. Pelo mesmo princípio do A.L.A. o terceiro ângulo sempre terá o mesmo grau, então obrigatoriamente os outros dois lados terão os mesmos tamanhos.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-4",
                        title: "Aula 04 — Semelhança de Triângulos",
                        
                        content: `
                            <h2>Semelhança de Triângulos</h2>

                            <p>
                                Semelhança de trinângulos é diferente de congruência de triângulos.<br>
                                Em quanto na congruência os 3 lados e 3 ângulos precisem ser iguais, na semelhança, apenas os 3 ângulos precisam ser iguais.<br>
                                Na semelhança, os triângulos vão ser iguais de aparência entre si, porém, terão escalas de tamanho diferente. Por exemplo, um triângulos de lados 3, 4 e 5 é semelhante a um triângulo de lados 6, 8 e 10, eles terão os mesmo ângulos porém um é duas vezes maior que o outro.<br>
                                Os lados correspondentes as suas verções escaladas são chamados de lados homólogos, neste exemplo, 3 é homólogo a 6, 4 é homólogo a 8 e 5 é homólogo a 10.
                            </p>

                            <p>
                                Os triângulos ΔABC e ΔA'B'C' são semelhantes se:
                            </p>

                            <p class="equation">
                                a &nbsp&nbsp&nbspb &nbsp&nbsp&nbspc &nbsp&nbsp&nbsp&nbsp<br>
                                —— = —— = —— = k<br>
                                a' &nbsp&nbspb' &nbsp&nbspc' &nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Onde <i>k</i> é a razão de semelhança, no exemplo de cima este <i>k</i> seria igual a 0,5:
                            </p>

                            <p class="equation">
                                3 &nbsp&nbsp4 &nbsp&nbsp5 &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                — = — = —— = 0,5<br>
                                6 &nbsp&nbsp8 &nbsp&nbsp10 &nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                No caso da congruência de triângulos este <i>k</i>, a razão de semelhança, vai ser igual a 1.
                            </p>

                            <h2>Casos de Semelhanças de Triângulos</h2>

                            <p>
                                Os casos de semelhança de triângulos são os mesmos casos de congruência.<br>
                                A congruência de triângulos é uma semelhança de triângulos com razão de semelhança igual a 1.
                            </p>

                            <p>
                                Vejamos por exemplo o caso 1 das congruências, o L.A.L. (Lado Ângulo Lado), temos que ter dois lados com a proporção correta, por exemplo um triângulo com lado 2 e 4, enquanto o outro tem lados 4 e 8, tendo tambêm uma razão de semelhança de 0,5. E além disso, o ângulo entre esses dois lados precisam ser iguais nos dois triângulos.<br>
                                Para todos os casos (L.A.L., A.L.A., L.L.L. e L.A.Aop.) a regra é exatamente a mesma, os lados envolvidos no calculo precisam bater com a razão de semelhança.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-5",
                        title: "Aula 05 — Paralelismo e ângulos internos de um triângulo",
                        
                        content: `
                            <h2>Paralelismo de Retas</h2>

                            <p>
                                Suponha que temos duas retas, a reta <i>r</i> e a retas <i>s</i>.<br>
                                Podemos dizer que essas duas retas são paralelas com a seguinte notação: <i>r//s</i>.
                            </p>

                            <p>
                                Retas paralelas são retas com a mesma angulação, ou seja, que nunca se encontram, independente do tamanho delas.
                            </p>

                            <section class="parallel-demo">
                                <h3>Relações entre ângulos</h3>

                                <p class="parallel-demo-intro">
                                    Duas retas paralelas são cortadas por uma reta transversal.
                                    Selecione uma relação para visualizar os ângulos destacados.
                                </p>

                                <div class="parallel-demo-controls">
                                    <button class="parallel-demo-button active"
                                            data-mode="alternate">
                                        Alternos internos
                                    </button>

                                    <button class="parallel-demo-button"
                                            data-mode="corresponding">
                                        Correspondentes
                                    </button>
                                </div>

                                <div class="parallel-demo-canvas">
                                    <svg class="parallel-demo-svg"
                                        viewBox="0 0 700 480"
                                        xmlns="http://www.w3.org/2000/svg"
                                        role="img"
                                        aria-label="Retas paralelas r e s cortadas por uma transversal t">

                                        <!-- Parallel lines -->
                                        <line x1="55" y1="140" x2="645" y2="140"
                                            class="parallel-line parallel-r"/>

                                        <line x1="55" y1="340" x2="645" y2="340"
                                            class="parallel-line parallel-s"/>

                                        <!-- Parallel markers -->
                                        <path d="M 100 132 L 108 148 M 108 132 L 116 148"
                                            class="parallel-mark"/>

                                        <path d="M 100 332 L 108 348 M 108 332 L 116 348"
                                            class="parallel-mark"/>

                                        <!-- Transversal -->
                                        <line class="transversal"
                                            x1="0" y1="0" x2="0" y2="480"/>

                                        <!-- Highlighted angle sectors -->
                                        <path class="angle-highlight" id="sector-a"/>
                                        <path class="angle-highlight" id="sector-b"/>

                                        <!-- Intersection points -->
                                        <circle class="intersection" id="point-a" r="4"/>
                                        <circle class="intersection" id="point-b" r="4"/>

                                        <!-- Angle numbers -->
                                        <g class="angle-numbers">
                                            <text id="number-1">1</text>
                                            <text id="number-2">2</text>
                                            <text id="number-3">3</text>
                                            <text id="number-4">4</text>
                                            <text id="number-5">5</text>
                                            <text id="number-6">6</text>
                                            <text id="number-7">7</text>
                                            <text id="number-8">8</text>
                                        </g>

                                        <!-- Line labels -->
                                        <text x="660" y="147" class="line-label label-r">r</text>
                                        <text x="660" y="347" class="line-label label-s">s</text>
                                        <text x="0" y="0" class="line-label label-t" id="label-t">t</text>
                                    </svg>
                                </div>

                                <div class="parallel-demo-adjust">
                                    <label for="transversal-angle">
                                        Inclinação da transversal
                                    </label>
                                    <input type="range"
                                        id="transversal-angle"
                                        min="-0.8"
                                        max="0.8"
                                        step="0.01"
                                        value="0.6"/>
                                </div>

                                <div class="parallel-demo-info" aria-live="polite">
                                    <h4 id="parallel-demo-title">Ângulos alternos internos</h4>

                                    <p id="parallel-demo-description">
                                        Os ângulos 3 e 5 estão entre as retas paralelas
                                        e em lados opostos da transversal.
                                    </p>

                                    <div class="parallel-demo-equation" id="parallel-demo-equation">
                                        ∠3 = ∠5
                                    </div>
                                </div>
                            </section>

                            <p>
                                Quando duas retas paralelas (<i>r//s</i>) são cortadas por uma transversal (<i>t</i>) os seguintes ângulos são congruentes:
                            </p>

                            <div class="graph-container">
                                <svg 
                                    class="math-graph"
                                    viewBox="0 0 600 400"
                                    xmlns="http://www.w3.org/2000/svg"
                                >

                                    <!-- Parallel lines -->
                                    <line x1="60" y1="120" x2="540" y2="120"
                                        stroke="#e74c3c" stroke-width="3"/>

                                    <line x1="60" y1="280" x2="540" y2="280"
                                        stroke="#3498db" stroke-width="3"/>

                                    <!-- Transversal -->
                                    <line x1="160" y1="350" x2="440" y2="50"
                                        stroke="currentColor" stroke-width="2.5"/>

                                    <!-- Upper intersection -->
                                    <circle cx="374" cy="120" r="3" fill="currentColor"/>

                                    <!-- Lower intersection -->
                                    <circle cx="224" cy="280" r="3" fill="currentColor"/>

                                    <!-- Angle a -->
                                    <path d="M 374 120 L 406 120 A 32 32 0 0 0 396 97 Z"
                                        fill="#e5a93d" fill-opacity="0.3"
                                        stroke="#e5a93d" stroke-width="2"/>

                                    <!-- Angle b -->
                                    <path d="M 374 120 L 342 120 A 32 32 0 0 0 352 143 Z"
                                        fill="#54b8e8" fill-opacity="0.3"
                                        stroke="#54b8e8" stroke-width="2"/>

                                    <!-- Angle c -->
                                    <path d="M 224 280 L 256 280 A 32 32 0 0 0 246 257 Z"
                                        fill="#e5a93d" fill-opacity="0.3"
                                        stroke="#e5a93d" stroke-width="2"/>

                                    <!-- Angle d -->
                                    <path d="M 224 280 L 192 280 A 32 32 0 0 0 202 303 Z"
                                        fill="#54b8e8" fill-opacity="0.3"
                                        stroke="#54b8e8" stroke-width="2"/>

                                    <!-- Angle labels -->
                                    <g font-size="20" font-weight="bold" text-anchor="middle">
                                        <text x="415" y="110" fill="#e5a93d">A</text>
                                        <text x="333" y="148" fill="#54b8e8">B</text>
                                        <text x="265" y="270" fill="#e5a93d">C</text>
                                        <text x="183" y="308" fill="#54b8e8">D</text>
                                    </g>

                                    <!-- Line labels -->
                                    <g font-size="21" font-weight="bold">
                                        <text x="550" y="126" fill="#e74c3c">r</text>
                                        <text x="550" y="286" fill="#3498db">s</text>
                                        <text x="445" y="45" fill="currentColor">t</text>
                                    </g>

                                </svg>

                                <p class="graph-legend">
                                    A = B = C = D
                                </p>
                            </div>

                            <p>
                                Ângulos Correspondentes: <i style="color: #E5A93D">A</i> e <i style="color: #E5A93D">C</i>, mas também, <i style="color: #54B8E8">B</i> e <i style="color: #54B8E8">D</i><br>
                                Ângulos Opostos Pelo Vértice: <i style="color: #E5A93D">A</i> e <i style="color: #54B8E8">B</i>, mas também, <i style="color: #E5A93D">C</i> e <i style="color: #54B8E8">D</i><br>
                                Ângulos Alternos Internos: <i style="color: #54B8E8">B</i> e <i style="color: #E5A93D">C</i>
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-6",
                        title: "Aula 06 — Ângulos Internos de um triângulo",
                        
                        content: `
                            <h2>Aplicação</h2>

                            <p>
                                Soma dos ângulos internos de um Δ:
                            </p>

                            <div class="graph-container">
                                <svg
                                    class="math-graph"
                                    viewBox="0 0 600 420"
                                    xmlns="http://www.w3.org/2000/svg"
                                    role="img"
                                    aria-label="Triângulo entre duas retas paralelas, demonstrando a soma dos ângulos internos por alternos internos"
                                >
                                    <!-- Parallel lines -->
                                    <g stroke-width="3" fill="none">
                                        <line x1="45" y1="110" x2="555" y2="110"
                                            stroke="#FF0000"/>
                                        <line x1="45" y1="320" x2="555" y2="320"
                                            stroke="#2563EB"/>
                                    </g>

                                    <!-- Parallel line labels -->
                                    <g font-size="19" font-weight="bold">
                                        <text x="560" y="116" fill="#FF0000">r</text>
                                        <text x="560" y="326" fill="#2563EB">s</text>
                                    </g>

                                    <!-- Triangle -->
                                    <path
                                        d="M150 320 L300 110 L450 320 Z"
                                        fill="#888888"
                                        fill-opacity="0.08"
                                        stroke="currentColor"
                                        stroke-width="2.5"
                                    />

                                    <!-- Alternate interior angle arcs at the base -->
                                    <g fill="none" stroke-width="3">
                                        <!-- Alpha at A -->
                                        <path
                                            d="M195 320 A45 45 0 0 0 175.7 283.4"
                                            stroke="#00A86B"
                                        />

                                        <!-- Gamma at B -->
                                        <path
                                            d="M405 320 A45 45 0 0 1 424.3 283.4"
                                            stroke="#D69E36"
                                        />
                                    </g>

                                    <!-- Angles transferred to parallel line r -->
                                    <g fill="none" stroke-width="3">
                                        <!-- Alpha at C -->
                                        <path
                                            d="M255 110 A45 45 0 0 0 274.3 146.6"
                                            stroke="#00A86B"
                                            stroke-dasharray="5 3"
                                        />

                                        <!-- Gamma at C -->
                                        <path
                                            d="M325.7 146.6 A45 45 0 0 0 345 110"
                                            stroke="#D69E36"
                                            stroke-dasharray="5 3"
                                        />

                                        <!-- Beta at C -->
                                        <path
                                            d="M274.3 146.6 A45 45 0 0 0 325.7 146.6"
                                            stroke="#8B5CF6"
                                        />
                                    </g>

                                    <!-- Angle labels at base -->
                                    <g font-size="19" font-weight="bold">
                                        <text x="195" y="300" fill="#00A86B">α</text>
                                        <text x="392" y="300" fill="#D69E36">γ</text>
                                    </g>

                                    <!-- Angle labels at the top -->
                                    <g font-size="18" font-weight="bold">
                                        <text x="240" y="139" fill="#00A86B">α</text>
                                        <text x="295" y="175" fill="#8B5CF6">β</text>
                                        <text x="347" y="139" fill="#D69E36">γ</text>
                                    </g>

                                    <!-- Vertex labels -->
                                    <g fill="currentColor" font-size="16" font-weight="bold">
                                        <text x="135" y="344">A</text>
                                        <text x="295" y="91">C</text>
                                        <text x="455" y="344">B</text>
                                    </g>

                                    <!-- Parallel indicator -->
                                    <g stroke="currentColor" stroke-width="1.5" fill="none">
                                        <path d="M80 103 L88 117 M88 103 L96 117"/>
                                        <path d="M80 313 L88 327 M88 313 L96 327"/>
                                    </g>

                                    <!-- Explanation -->
                                    <text
                                        x="300"
                                        y="385"
                                        text-anchor="middle"
                                        fill="currentColor"
                                        font-size="16"
                                        font-weight="bold"
                                    >
                                        α + β + γ = 180°
                                    </text>
                                </svg>
                            </div>

                            <div class="graph-legend">
                                <span>
                                    <span class="legend-color" style="background: #FF0000"></span>
                                    Reta r
                                </span>
                                <span>
                                    <span class="legend-color" style="background: #2563EB"></span>
                                    Reta s
                                </span>
                                <span>
                                    <span class="legend-color" style="background: #00A86B"></span>
                                    Ângulo α
                                </span>
                                <span>
                                    <span class="legend-color" style="background: #D69E36"></span>
                                    Ângulo γ
                                </span>
                                <span>
                                    <span class="legend-color" style="background: #8B5CF6"></span>
                                    Ângulo β
                                </span>
                            </div>

                            <p>
                                Como podemos ver nessa demonstração, se colocamos este ΔABC no meio de duas retas paralelas, conseguimos ver os ângulos <i>α</i> e <i>γ</i> como ângulos alternos internos.<br>
                                O ângulo <i>β</i> somado aos ângulos <i>α</i> e <i>γ</i> formam uma meia esfera, como pode-se observar na figura. Uma esfera completa como vimos é igual a 360°, então uma meia esfera contém 180°.<br>
                                Todo e qualquer triângulo em uma superficie plana pode passar por esse mesmo experimento, e todos eles possuem 180° em seus ângulos internos somados.
                            </p>

                            <h3>Conclusão</h3>

                            <p>
                                Se dois Δ's tem dois ângulos iguais eles serão <strong>semelhantes</strong>.
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-7",
                        title: "Aula 07 — Ângulos Internos de um triângulo: Exemplos",
                        
                        content: `
                            <h2>Exemplos:</h2>

                            <h3>a) Calcule x:</h3>
                            
                            <div class="graph-container">
                                <svg
                                    class="math-graph"
                                    viewBox="0 0 500 400"
                                    xmlns="http://www.w3.org/2000/svg"
                                    role="img"
                                    aria-label="Triângulo ABC com ângulo B de 100 graus, ângulo C de 30 graus, lado AC igual a 4 e lado BC igual a x"
                                >
                                    <!-- A = (130.3, 135), B = (155, 275), C = (372.8, 275) -->

                                    <!-- Triangle -->
                                    <path
                                        d="M130.3 135 L155 275 L372.8 275 Z"
                                        fill="#888888"
                                        fill-opacity="0.08"
                                        stroke="currentColor"
                                        stroke-width="2.5"
                                        stroke-linejoin="round"
                                    />

                                    <!-- Angle arcs -->
                                    <g fill="none" stroke-width="2.5">

                                        <!-- B: interior angle = 100 degrees -->
                                        <path
                                            d="M148.05 236.6
                                            A39 39 0 0 1 194 275"
                                            stroke="#8B5CF6"
                                        />

                                        <!-- C: interior angle = 30 degrees -->
                                        <path
                                            d="M333.8 275
                                            A39 39 0 0 1 339.0 255.5"
                                            stroke="#00A86B"
                                        />
                                    </g>

                                    <!-- Angle labels -->
                                    <g font-size="19" font-weight="bold">
                                        <text x="180" y="240" fill="#8B5CF6">100°</text>
                                        <text x="298" y="269" fill="#00A86B">30°</text>
                                    </g>

                                    <!-- Side labels -->
                                    <g fill="#2563EB" font-size="21" font-weight="bold">
                                        <text x="245" y="195">4</text>
                                        <text x="250" y="300">x</text>
                                    </g>

                                    <!-- Vertex labels -->
                                    <g fill="currentColor" font-size="18" font-weight="bold">
                                        <text x="113" y="123">A</text>
                                        <text x="135" y="298">B</text>
                                        <text x="380" y="298">C</text>
                                    </g>
                                </svg>
                            </div>

                            <div class="graph-container">
                                <svg
                                    class="math-graph"
                                    viewBox="0 0 500 400"
                                    xmlns="http://www.w3.org/2000/svg"
                                    role="img"
                                    aria-label="Triângulo ABC com ângulo B de 100 graus, ângulo C de 30 graus, lado AC igual a 4 e lado BC igual a x"
                                >
                                    <!-- A = (130.3, 135), B = (155, 275), C = (372.8, 275) -->

                                    <!-- Triangle -->
                                    <path
                                        d="M130.3 135 L155 275 L372.8 275 Z"
                                        fill="#888888"
                                        fill-opacity="0.08"
                                        stroke="currentColor"
                                        stroke-width="2.5"
                                        stroke-linejoin="round"
                                    />

                                    <!-- Angle arcs -->
                                    <g fill="none" stroke-width="2.5">

                                        <!-- B: interior angle = 100 degrees -->
                                        <path
                                            d="M148.05 236.6
                                            A39 39 0 0 1 194 275"
                                            stroke="#8B5CF6"
                                        />

                                        <!-- C: interior angle = 30 degrees -->
                                        <path
                                            d="M333.8 275
                                            A39 39 0 0 1 339.0 255.5"
                                            stroke="#00A86B"
                                        />
                                    </g>

                                    <!-- Angle labels -->
                                    <g font-size="19" font-weight="bold">
                                        <text x="180" y="240" fill="#8B5CF6">100°</text>
                                        <text x="298" y="269" fill="#00A86B">30°</text>
                                    </g>

                                    <!-- Side labels -->
                                    <g fill="#2563EB" font-size="21" font-weight="bold">
                                        <text x="245" y="195">20</text>
                                        <text x="250" y="300">8</text>
                                    </g>

                                    <!-- Vertex labels -->
                                    <g fill="currentColor" font-size="18" font-weight="bold">
                                        <text x="113" y="123">A'</text>
                                        <text x="135" y="298">B'</text>
                                        <text x="380" y="298">C'</text>
                                    </g>
                                </svg>
                            </div>

                            <p>
                                Temos dois ângulos representados nos dois triângulos os 100° e os 30°. Com isso podemos saber o quanto vale o terceiro:
                            </p>

                            <p class="equation">
                                x + 100° + 30° = 180°<br>
                                x = 180° - 100° - 30°<br>
                                x = 50° &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Esse valor não nos importa muito, mas podemos ver que os dois triângulos são semelhantes, pois ambos tem três ângulos iguais.<br>
                                E como são dois triângulos iguais, temos apenas que descobrir a razão de semelhança:
                            </p>

                            <p class="equation">
                                <sup>A'C'</sup>&frasl;<sub>AC</sub> = <sup>20</sup>&frasl;<sub>4</sub> = 5
                            </p>

                            <p>
                                Sabemos então que o triângulo A'B'C' é cinco vezes maior que o triângulo ABC, logo:
                            </p>

                            <p class="equation">
                                <sup>B'C'</sup>&frasl;<sub>BC</sub> = <sup>8</sup>&frasl;<sub>x</sub> = 5<br>
                                ↓<br>
                                x = <sup>8</sup>&frasl;<sub>5</sub> = 1,6
                            </p>

                            <h3>b) Calcule x:</h3>

                            <div class="graph-container">
                                <svg
                                    class="math-graph"
                                    viewBox="0 0 520 470"
                                    xmlns="http://www.w3.org/2000/svg"
                                    role="img"
                                    aria-label="Triângulo maior dividido por um segmento paralelo ao lado esquerdo, formando um triângulo menor"
                                >
                                    <!-- Main triangle -->
                                    <!-- A = (260, 40), B' = (80, 300), C = (440, 390) -->

                                    <!-- Inner vertices: midpoints of AC and B'C -->
                                    <!-- A' = (350, 215), B = (260, 345) -->

                                    <!-- Main triangle -->
                                    <path
                                        d="M260 40 L80 300 L440 390 Z"
                                        fill="#888888"
                                        fill-opacity="0.05"
                                        stroke="currentColor"
                                        stroke-width="2.5"
                                        stroke-linejoin="round"
                                    />

                                    <!-- Parallel cut -->
                                    <line
                                        x1="260" y1="345"
                                        x2="350" y2="215"
                                        stroke="currentColor"
                                        stroke-width="2.5"
                                    />

                                    <!-- Angle arcs -->
                                    <g fill="none" stroke-width="3">
                                        <!-- Alpha at B' -->
                                        <path
                                            d="M103.3 305.8
                                            A24 24 0 0 0 93.6 280.3"
                                            stroke="#00A86B"
                                        />

                                        <!-- Alpha at B -->
                                        <path
                                            d="M283.3 350.8
                                            A24 24 0 0 0 273.6 325.3"
                                            stroke="#00A86B"
                                        />

                                        <!-- Beta at C -->
                                        <path
                                            d="M416.5 384.2
                                            A24 24 0 0 1 424.3 371.8"
                                            stroke="#2563EB"
                                        />
                                    </g>

                                    <!-- Angle labels -->
                                    <g font-size="22" font-weight="bold">
                                        <text x="112" y="285" fill="#00A86B">α</text>
                                        <text x="290" y="325" fill="#00A86B">α</text>
                                        <text x="405" y="365" fill="#2563EB">β</text>
                                    </g>

                                    <!-- Side measurements -->
                                    <g fill="#888888" font-size="21" font-weight="bold">
                                        <text x="130" y="180" transform="rotate(-55 125 145)">12</text>
                                        <text x="305" y="260" transform="rotate(-55 315 280)">3</text>
                                        <text x="140" y="350" transform="rotate(14 165 385)">2</text>
                                        <text x="330" y="382" transform="rotate(14 315 415)">x</text>
                                    </g>

                                    <!-- Vertex labels -->
                                    <g fill="currentColor" font-size="21" font-weight="bold">
                                        <text x="250" y="25">A'</text>
                                        <text x="48" y="315">B'</text>
                                        <text x="245" y="375">B</text>
                                        <text x="450" y="405">C</text>
                                        <text x="355" y="205">A</text>
                                    </g>
                                </svg>
                            </div>

                            <p>
                                Temos dois triângulos nessa imagem, um grande e um pequeno que, está dentro do grande. O ângulo <i>β</i> é comum aos dois triângulos e ambos têm o ângulo <i>α</i>, ou seja, são semelhantes.<br>
                                Vamos então descobrir a razão de semelhança entre eles:
                            </p>

                            <p class="equation">
                                <sup>A'B'</sup>&frasl;<sub>AB</sub> = <sup>12</sup>&frasl;<sub>3</sub> = 4
                            </p>

                            <p>
                                Com isso chegamos em:
                            </p>

                            <p class="equation">
                                <sup>B'C</sup>&frasl;<sub>BC</sub> = <sup>(2 + x)</sup>&frasl;<sub>x</sub> = 4<br>
                                ↓<br>
                                2 + x = 4x<br>
                                ↓<br>
                                2 = 3x<br>
                                ↓<br>
                                x = <sup>2</sup>&frasl;<sub>3</sub>
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-8",
                        title: "Aula 08 — Teorema do Ângulo Externo",
                        
                        content: `
                            <h2>Aplicação</h2>

                            <h3>Teorema do Ângulo Externo</h3>

                            <p>
                                O ângulo externo de um Δ é igual à soma dos dois ângulos internos não adjacentes.
                            </p>

                            <p>
                                Em um triângulo com ângulos <i>α</i>, <i>β</i> e <i>γ</i>, se prolongarmos a reta do ângulo <i>α</i> teremos o seu ângulo externo <i>θ</i>.<br>
                                Qualquer ângulo somado ao seu ângulo externo é igual a 180°, pois temos uma reta, fazendo assim um semicírculo.<br>
                                Então: <i>α</i> + <i>θ</i> = 180°.
                            </p>

                            <p>
                                Sabemos também que os ângulos internos de um triângulo juntos, somam 180°.<br>
                                Temos então: <i>α</i> + <i>θ</i> = <i>α</i> + <i>β</i> + <i>γ</i><br>
                                E simplificando: <i>θ</i> = <i>β</i> + <i>γ</i>
                            </p>

                            <p>
                                Isso que significa: "O ângulo externo de um Δ é igual à soma dos dois ângulos internos não adjacentes".
                            </p>

                            <h2>Exemplos</h2>

                            <h3>a) Calcule <i>α</i>:</h3>

                            <div class="graph-container">
                                <svg
                                    class="math-graph"
                                    viewBox="0 0 600 500"
                                    xmlns="http://www.w3.org/2000/svg"
                                    role="img"
                                    aria-label="Triângulo com ângulo de 30 graus à esquerda, ângulo externo de 120 graus no vértice superior e ângulo alfa no vértice inferior direito"
                                >
                                    <!-- Triangle vertices -->
                                    <!-- P = (80, 420), Q = (430, 218), R = (430, 420) -->

                                    <!-- Triangle -->
                                    <path
                                        d="M80 420 L430 218 L430 420 Z"
                                        fill="#888888"
                                        fill-opacity="0.04"
                                        stroke="currentColor"
                                        stroke-width="2.8"
                                        stroke-linejoin="round"
                                    />

                                    <!-- Extension of the inclined side -->
                                    <line
                                        x1="430" y1="218"
                                        x2="560" y2="143"
                                        stroke="currentColor"
                                        stroke-width="2.8"
                                        stroke-linecap="round"
                                    />

                                    <!-- Highlighted right side -->
                                    <line
                                        x1="430" y1="218"
                                        x2="430" y2="420"
                                        stroke="#0F766E"
                                        stroke-width="3"
                                        stroke-linecap="round"
                                    />

                                    <!-- Angle arcs -->
                                    <g fill="none" stroke-width="3.5" stroke-linecap="round">

                                        <!-- 30 degrees -->
                                        <path
                                            d="M115 420
                                            A35 35 0 0 0 110.31 402.5"
                                            stroke="#A855F7"
                                        />

                                        <!-- Exterior angle: 120 degrees -->
                                        <path
                                            d="M460.31 200.5
                                            A35 35 0 0 1 430 253"
                                            stroke="#16A765"
                                        />

                                        <!-- Alpha: 90 degrees -->
                                        <path
                                            d="M395 420
                                            A35 35 0 0 1 430 385"
                                            stroke="#2563EB"
                                        />
                                    </g>

                                    <!-- Angle labels -->
                                    <g font-size="24" font-weight="bold">
                                        <text x="130" y="412" fill="#A855F7">30°</text>
                                        <text x="470" y="240" fill="#16A765">120°</text>
                                        <text x="385" y="382" fill="#2563EB">α</text>
                                    </g>

                                    <!-- Vertex markers -->
                                    <g fill="currentColor">
                                        <circle cx="80" cy="420" r="3.5"/>
                                        <circle cx="430" cy="218" r="3.5"/>
                                        <circle cx="430" cy="420" r="3.5"/>
                                    </g>
                                </svg>
                            </div>

                            <p>
                                Os 120° é o nosso ângulo externo e os 30° e o <i>α</i> são nossos ângulos internos não adjacentes:
                            </p>

                            <p class="equation">
                                30° + α = 120°<br>
                                α = 120° - 30°<br>
                                α = 90° &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Podemos também descobrir o ângulo que não está representado na imagem, vamos chamar de <i>β</i>. E depois calcular o <i>α</i>:
                            </p>

                            <p class="equation">
                                β = 180° - 120° &nbsp&nbsp&nbsp&nbsp<br>
                                β = 60° &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp<br>
                                α + β + 30° = 180° &nbsp<br>
                                α + 60° + 30° = 180°<br>
                                α = 180° - 60° - 30°<br>
                                α = 90° &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>

                            <p>
                                Veja que chegamos no mesmo resultado, mas com mais etapas.
                            </p>

                            <h3>b) Calcule <i>x</i>:</h3>

                            <div class="graph-container">
                                <svg
                                    class="math-graph"
                                    viewBox="0 0 650 460"
                                    xmlns="http://www.w3.org/2000/svg"
                                    role="img"
                                    aria-label="Dois triângulos opostos pelo vértice, com ângulos x de 30 graus, 60 graus e ângulo externo de 150 graus"
                                >
                                    <!-- Vertices -->
                                    <!-- Upper left: (40, 70) -->
                                    <!-- Upper right: (323.2, 70) -->
                                    <!-- Intersection: (250.3, 192.6) -->
                                    <!-- Lower left: (150, 370) -->
                                    <!-- Lower right: (559.6, 370) -->

                                    <!-- Top horizontal side -->
                                    <line
                                        x1="40" y1="70"
                                        x2="323.2" y2="70"
                                        stroke="currentColor"
                                        stroke-width="3"
                                        stroke-linecap="round"
                                    />

                                    <!-- Bottom horizontal side -->
                                    <line
                                        x1="150" y1="370"
                                        x2="559.6" y2="370"
                                        stroke="#0F766E"
                                        stroke-width="3"
                                        stroke-linecap="round"
                                    />

                                    <!-- Descending diagonal -->
                                    <line
                                        x1="40" y1="70"
                                        x2="625" y2="407.5"
                                        stroke="currentColor"
                                        stroke-width="3"
                                        stroke-linecap="round"
                                    />

                                    <!-- Ascending diagonal -->
                                    <line
                                        x1="150" y1="370"
                                        x2="323.2" y2="70"
                                        stroke="#0F766E"
                                        stroke-width="3"
                                        stroke-linecap="round"
                                    />

                                    <!-- Angle arcs -->
                                    <g fill="none" stroke-width="3.5" stroke-linecap="round">

                                        <!-- x = 30 degrees -->
                                        <path
                                            d="M80 70
                                            A40 40 0 0 1 74.64 90"
                                            stroke="#DC2626"
                                        />

                                        <!-- 60 degrees -->
                                        <path
                                            d="M190 370
                                            A40 40 0 0 0 170 335.36"
                                            stroke="#A855F7"
                                        />

                                        <!-- Exterior angle = 150 degrees -->
                                        <path
                                            d="M519.6 370
                                            A40 40 0 0 0 594.24 390"
                                            stroke="#16A765"
                                        />
                                    </g>

                                    <!-- Angle labels -->
                                    <g font-size="25" font-weight="bold">
                                        <text x="88" y="92" fill="#DC2626">x</text>
                                        <text x="195" y="350" fill="#A855F7">60°</text>
                                        <text x="525" y="435" fill="#16A765">150°</text>
                                    </g>

                                    <!-- Intersection point -->
                                    <circle
                                        cx="250.3"
                                        cy="192.6"
                                        r="3.5"
                                        fill="currentColor"
                                    />
                                </svg>
                            </div>

                            <p>
                                Neste caso nem precisamos realmente da teoria que vimos, pois é perceptível que o ângulo <i>x</i> é um ângulo alterno interno do restante dos 150°. Logo:
                            </p>

                            <p class="equation">
                                x = 180° - 150°<br>
                                x = 30° &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp
                            </p>
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-9",
                        title: "Aula 09 — Exercício 01",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-10",
                        title: "Aula 10 — Exercício 02",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-11",
                        title: "Aula 11 — Exercício 03",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-12",
                        title: "Aula 12 — Teorema de Pitágoras",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-13",
                        title: "Aula 13 — Teorema de Pitágoras: Exemplos",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-14",
                        title: "Aula 14 — Triângulos Pitagóricos",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-15",
                        title: "Aula 15 — Triângulo Isósceles e ângulos internos",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-16",
                        title: "Aula 16 — Altura no Triângulo Isósceles",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-17",
                        title: "Aula 17 — As funções trigonométricas no triângulo retângulo",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-18",
                        title: "Aula 18 — Seno e Cossenos Propriedades do Ângulos",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-19",
                        title: "Aula 19 — Exemplo",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-20",
                        title: "Aula 20 — Arcos Notáveis",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-21",
                        title: "Aula 21 — Exemplos",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-22",
                        title: "Aula 22 — Por que o triângulo é retângulo?",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-23",
                        title: "Aula 23 — Trigonometria com ângulos estranhos",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-24",
                        title: "Aula 24 — Ciclo Trigonométrico",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-25",
                        title: "Aula 25 — Ciclo Trigonométrico: Tangente",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-26",
                        title: "Aula 26 — Relação Fundamental da Trigonometria: Exemplos 01",
                        
                        content: `
                            
                        `,

                        exercises: []
                    },

                    {
                        id: "geometry-27",
                        title: "Aula 27 — Relação Fundamental da Trigonometria: Exemplos 02",
                        
                        content: `
                            
                        `,

                        exercises: []
                    }
                ]
            },

            {
                id: "proportionality",
                title: "Proporcionalidade",
                description: "Módulo sobre proporcionalidade.",

                lessons: [
                    // Adicione as aulas aqui.
                ]
            },

            {
                id: "curiosities",
                title: "Curiosidades Matemáticas",
                description: "Curiosidades e informações matemáticas.",

                lessons: [
                    // Adicione as aulas aqui.
                ]
            },

            {
                id: "functions",
                title: "Introdução às Funções",
                description: "Módulo introdutório sobre funções.",

                lessons: [
                    // Adicione as aulas aqui.
                ]
            }
        ]
    },

    {
        id: "physics",
        name: "Física",
        icon: "⚛️",
        description: "Conteúdos de física.",

        modules: []
    }
];