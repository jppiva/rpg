let nome = 'joão'
let classe = 'mago'
let nivel = 1
let danoBase = 15
let ouro = 100
let xp = 1000
const NOME_ARMA = 'cajado lenderio'
const DANO_BASE_ARMA = 25
const NOME_ARMADURA = 'capa basica'
const DEFESA_BASE = 10
let vidaAtual = 100;
let vidaMaxima = 100;
let manaAtual = 50;
let manaMaxima = 50;
let experiencia = 0;
let danoAtual = 15;
let defesa = 10;
let agilidade = 12;
let combatesVencidos = 0;
let resistencia = 70;
//piva treinou e ficou mais forte 150 de xp
xp += 150
// piva comprou uma poção por 30 de ouro 
ouro -= 30
//piva usou a poção e recuperou 40 de vida
vidaAtual += 40
//sua arma foi encantada,seu dano dobrou 
danoBase *= 2
// sobe 2 niveis 
 subiuNivel = nivel+=2; vidaAtual += 10; danoBase += 20 
danoTotal = nivel + danoBase + DANO_BASE_ARMA
defesaTotal = DEFESA_BASE + (nivel /2)
vidaSuficiente = vidaAtual > 5
ataqueForte = danoTotal > 100
nivelAvancado = nivel >=15
podeEnfrentarGuardiao = vidaSuficiente && (ataqueForte || nivelAvancado)
let  ataqueDragão =40
lutaDragão = vidaAtual - ataqueDragão
console.log('joão so ficou com ' +lutaDragão)
console.log(`Meu nome é ${nome}, eu sou da classe ${classe},meu nivel é ${nivel}, tenho ${ouro} de ouro, tenho o total de ${vidaAtual} vida tambem tenho uma defesa de ${defesaTotal}`)
console.log('joão é um mago fraco, que tenta ter sua propia jornada ')
console.log('ele esta tentando evoluir e esta tendo resultados, ele começou com so 10 pontos em vida e com 12 de dano base')
console.log('joão tem muito para se tornar um mago focado em ataque, seus estatos sobem normalmente mas o dano base sobe muito mais do que os outros magos')
console.log('sua maior jornado foi quando ele entrou em um castelo e acabou encrontando um dragão. como ele não tinha nivel mas não tem muito intelecto, ele tentou enfrenta-lo mesmo assim. Ele quase foi morto, so ficou vivo por conta de uma poção que teleportou ele para seu escritorio. Foi no seu escritorio que ele aprendou sobre logica de programação, o que ajudou muito ele em enigmas das masmorras. Aprendou todas as lingagem de programação e criou um app que mapeava os lugares mais perigosos e indicava onde esta os itens mais raros. Mesmo sendo fraco,ele se tornou um simbulo para todas as classes, pois mesmo sendo fraco ele conseguiu sobreviver a masmorras de nivel maximo mesmo estando com so 5 niveisn então para se vingar do dragão que quase matou ele,ele começa a procura-lo e quando ele acha o dragão joão ja estava no nivel maximo e consegue matar o dragão com uma grando facilidade. joão finalmente enserra sua jornada e sera lembrado por todo o sempre como uma lenda que nunca  ')
console.log('---------------------------------------------------------------------------------------------------------------------------------------------------------------------------')

//continuação da jornada
//capitulo 1
 if (nivel < 4 ){
    console.log('o lider fala para eu melhorar pois estou muito fraco')
    console.log(`mas ${nome} não desiste do seu sonho der ser um dos melhores`)
 }
 console.log('--------------------------------------------------------------------------------------------')
 if (ouro > 10){
     console.log('tem moedas para comer')
    }
    console.log('--------------------------------------------------------------------------------------------')
    if (agilidade > 10) {
        console.log('pode se esquivas')
    }
    console.log('--------------------------------------------------------------------------------------------')
    //capitulo 2
    if (ouro > 100) {
        console.log('compra a armadura')
    }else {
        console.log('não consegue compra a armadura')
    }
    console.log('--------------------------------------------------------------------------------------------')
    if (agilidade >= 10 && resistencia >= 50) {
        console.log('consegue correr')
    }else {
        console.log('voce não consegue correr')
    }
    console.log('--------------------------------------------------------------------------------------------')
    //capitulo 3
    if (vidaAtual<= 20 && classe === 'mago'){
        console.log('usa feitiço de cura')
    }else if (vidaAtual >= 50 && classe === 'mago'){
        console.log('continua a jornada')
    }else {
        console.log('fica com vida baixa')
 }
 console.log('--------------------------------------------------------------------------------------------------------------------')
 console.log(`o heroi ${nome} contua sua jorada para ser alguem forte`)
 console.log(`${nome} era so conhecido por ter feito o sistema de mapeamento, mas ele queria ser mais`)
