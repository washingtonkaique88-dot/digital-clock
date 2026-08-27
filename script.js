// Array com os fusos horários e cidades
const timezones = [
    { city: 'São Paulo', timezone: 'America/Sao_Paulo', country: '🇧🇷', flag: '🏙️' },
    { city: 'Londres', timezone: 'Europe/London', country: '🇬🇧', flag: '🏰' },
    { city: 'Tóquio', timezone: 'Asia/Tokyo', country: '🇯🇵', flag: '🗾' },
    { city: 'Nova York', timezone: 'America/New_York', country: '🇺🇸', flag: '🗽' },
    { city: 'Dubai', timezone: 'Asia/Dubai', country: '🇦🇪', flag: '🏜️' },
    { city: 'Sydney', timezone: 'Australia/Sydney', country: '🇦🇺', flag: '🦘' },
    { city: 'Singapura', timezone: 'Asia/Singapore', country: '🇸🇬', flag: '🌴' },
    { city: 'Brasília', timezone: 'America/Brasilia', country: '🇧🇷', flag: '⚫' }
];

// Função para obter a hora formatada em um timezone específico
function getTimeInTimezone(timezone) {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('pt-BR', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
    return formatter.format(now);
}

// Função para obter o offset UTC
function getUTCOffset(timezone) {
    const now = new Date();
    const utcTime = now.toLocaleString('pt-BR', { timeZone: 'UTC' });
    const localTime = now.toLocaleString('pt-BR', { timeZone: timezone });
    
    const utcDate = new Date(utcTime);
    const localDate = new Date(localTime);
    
    const diffInMinutes = (utcDate - localDate) / (1000 * 60);
    const hours = Math.floor(Math.abs(diffInMinutes) / 60);
    const minutes = Math.abs(diffInMinutes) % 60;
    const sign = diffInMinutes > 0 ? '+' : '-';
    
    return `UTC ${sign}${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

// Função para criar os cards de relógio
function createClockCards() {
    const clockGrid = document.getElementById('clockGrid');
    clockGrid.innerHTML = ''; // Limpar conteúdo anterior

    timezones.forEach((tz, index) => {
        const card = document.createElement('div');
        card.className = 'clock-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <span class="city-flag">${tz.flag}</span>
            <div class="city-name">${tz.city}</div>
            <div class="country-name">${tz.country}</div>
            <div class="digital-time" data-timezone="${tz.timezone}">--:--:--</div>
            <div class="timezone-offset" data-tz-offset="${tz.timezone}">UTC+00:00</div>
        `;
        
        clockGrid.appendChild(card);
    });
}

// Função para atualizar todos os relógios
function updateAllClocks() {
    // Atualizar hora da última atualização
    const now = new Date();
    const lastUpdateFormatter = new Intl.DateTimeFormat('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
    document.getElementById('lastUpdate').textContent = lastUpdateFormatter.format(now);

    // Atualizar cada relógio
    document.querySelectorAll('.digital-time').forEach(clockElement => {
        const timezone = clockElement.dataset.timezone;
        const time = getTimeInTimezone(timezone);
        clockElement.textContent = time;
    });

    // Atualizar offsets UTC
    document.querySelectorAll('.timezone-offset').forEach(offsetElement => {
        const timezone = offsetElement.dataset.tzOffset;
        const offset = getUTCOffset(timezone);
        offsetElement.textContent = offset;
    });
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    // Criar os cards
    createClockCards();
    
    // Atualizar pela primeira vez
    updateAllClocks();
    
    // Atualizar a cada segundo
    setInterval(updateAllClocks, 1000);
    
    console.log('⏰ Relógio Digital carregado com sucesso!');
    console.log('🌍 Monitorando ' + timezones.length + ' fusos horários');
});
