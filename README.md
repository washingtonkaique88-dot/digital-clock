# ⏰ Digital Clock - Relógio Digital com Múltiplos Fusos Horários

Relógio digital elegante e responsivo que exibe a hora atual em diferentes fusos horários do mundo.

## 🌍 Fusos Horários Inclusos

- 🇧🇷 **São Paulo** (America/Sao_Paulo)
- 🇬🇧 **Londres** (Europe/London)
- 🇯🇵 **Tóquio** (Asia/Tokyo)
- 🇺🇸 **Nova York** (America/New_York)
- 🇦🇪 **Dubai** (Asia/Dubai)
- 🇦🇺 **Sydney** (Australia/Sydney)
- 🇸🇬 **Singapura** (Asia/Singapore)
- 🇧🇷 **Brasília** (America/Brasilia)

## ✨ Features

✅ Atualização em tempo real (a cada segundo)
✅ Design premium com tema escuro
✅ Cards com informações de cada fuso horário
✅ Hora em formato 24h com segundos
✅ Nome da cidade e país
✅ Offset UTC visível
✅ Totalmente responsivo (mobile, tablet, desktop)
✅ Animações suaves
✅ Interface elegante e moderna

## 📱 Responsividade

- ✅ Mobile (320px - 480px)
- ✅ Tablet (481px - 768px)
- ✅ Desktop (769px+)

## 🚀 Como Usar

```bash
git clone https://github.com/washingtonkaique88-dot/digital-clock.git
cd digital-clock
# Abrir index.html no navegador
```

## 🛠️ Tecnologias

- HTML5
- CSS3 (Grid, Flexbox, Animações)
- JavaScript Vanilla (Date API, Intl API)

## 📁 Estrutura

```
digital-clock/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## 💡 Como Adicionar Mais Fusos Horários

Edite o array `timezones` no arquivo `script.js`:

```javascript
const timezones = [
  { city: 'São Paulo', timezone: 'America/Sao_Paulo', country: '🇧🇷' },
  // Adicione mais aqui...
];
```

## 📜 Licença

Público - Use livremente!
