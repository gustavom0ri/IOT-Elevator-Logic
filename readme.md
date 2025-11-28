# README - Simulação IoT: Controle de Porta de Elevador
Português (PT-BR)

## Descrição do Projeto
Este é um simulador IoT interativo que demonstra o funcionamento de sensores em uma porta de elevador. A simulação permite ao usuário adicionar ou remover pessoas e obstruções dentro do elevador com cliques, e o sistema reage conforme a lógica de segurança típica de elevadores reais:

Sensor de Presença: Detecta se há pelo menos uma pessoa dentro do elevador.
Sensor de Obstrução: Detecta se há algo bloqueando a área da porta.
Ação da Porta:
Aberta se houver obstrução ou ninguém dentro.
Fechada apenas se houver pessoa e não houver obstrução.



## Tecnologias Utilizadas

Node.js + Express (backend)
HTML5, CSS3, JavaScript (ES6) (frontend)
Canvas API para desenho dinâmico
Comunicação via HTTP POST (simulação de envio de dados IoT)


## Estrutura do Projeto
projeto/

│
├── server.js          → Servidor Node.js (API REST)

├── index.html         → Interface web com simulação

├── aberta.png         → Imagem da porta aberta

├── fechada.png        → Imagem da porta fechada

└── README.md          → Este arquivo

Observação: As imagens aberta.png e fechada.png devem estar no mesmo diretório do index.html.

## Como Executar
### 1. Pré-requisitos

Node.js instalado

### 2. Passos
bash# 1. Clone ou copie os arquivos para uma pasta
# 2. Abra o terminal na pasta do projeto

# Instale o Express (se ainda não tiver)
npm init -y
npm install express

# Inicie o servidor
node server.js
###  3. Acesse a simulação
Abra o navegador e vá para:
http://localhost:3000
O index.html será servido automaticamente pelo Express.

## Como Usar a Simulação

### 1 Clique dentro do elevador (área cinza clara) para:
Adicionar uma pessoa (círculo azul)
Adicionar uma obstrução (círculo vermelho) se clicar perto da porta (esquerda)

### 2 Clique sobre um círculo existente para removê-lo
### 3 Observe:
#### Painel IoT atualizando os sensores
#### Imagem da porta mudando de estado
#### Status no topo do elevador





## Licença
Projeto livre para uso educacional e estudo.
Desenvolvido como exemplo de IoT + Frontend + Backend.

# README - IoT Simulation: Elevator Door Control
English (EN)

# Project Description
This is an interactive IoT simulator that demonstrates how sensors work in an elevator door system. The user can add or remove people and obstructions inside the elevator by clicking, and the system responds according to typical real-world elevator safety logic:

## Presence Sensor: Detects if there is at least one person inside.
Obstruction Sensor: Detects if something is blocking the door area.
Door Action:
Open if there is an obstruction or no one inside.
Closed only if there is a person and no obstruction.



## Technologies Used

Node.js + Express (backend)
HTML5, CSS3, JavaScript (ES6) (frontend)
Canvas API for dynamic drawing
HTTP POST communication (IoT data simulation)


## Project Structure
textproject/
│
├── server.js          → Node.js server (REST API)

├── index.html         → Web interface with simulation

├── aberta.png         → Open door image

├── fechada.png        → Closed door image

└── README.md          → This file

Note: The images aberta.png and fechada.png must be in the same directory as index.html.

## How to Run
## 1. Prerequisites

Node.js installed

### 2. Steps
bash# 1. Clone or copy files into a folder
## 2. Open terminal in the project folder

# Initialize project and install Express
npm init -y
npm install express

# Start the server
node server.js
### 3. Access the simulation
Open your browser and go to:
http://localhost:3000
The index.html will be served automatically by Express.

## How to Use the Simulation

### Click inside the elevator (light gray area) to:
Add a person (blue circle)
Add an obstruction (red circle) if clicking near the door (left side)

### Click on an existing circle to remove it
## Observe:
#### IoT panel updating sensor values
#### Door image changing state
#### Status label on top of the elevator

## License
Free for educational and study use.
Developed as an IoT + Frontend + Backend example.