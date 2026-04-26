const grid = document.getElementById('resultsGrid');
const filterInput = document.getElementById('filterInput');
const searchBtn = document.getElementById('searchBtn');

async function searchCountries(query) {
    grid.innerHTML = '<p style="text-align:center; width:100%;">Cargando datos...</p>';
    try {
        
        const isRegion = query.includes('region/');
        const url = isRegion 
            ? `https://restcountries.com/v3.1/${query}`
            : `https://restcountries.com/v3.1/name/${encodeURIComponent(query)}`;
        
        const response = await fetch(url);
        const data = await response.json();

        if (response.ok && data.length > 0) {
            render(data);
        } else {
            grid.innerHTML = '<p style="text-align:center; width:100%;">No se encontró nada. Intenta de nuevo.</p>';
        }
    } catch (error) {
        grid.innerHTML = '<p style="text-align:center; width:100%;">Error de conexión con el servidor.</p>';
    }
}

function render(countries) {

    countries.sort((a, b) => a.name.common.localeCompare(b.name.common));


    let html = `<p style="width:100%; text-align:center; color:#8e44ad; font-weight:bold; margin-bottom:20px;">
                Se encontraron ${countries.length} países</p>`;

    html += countries.map(c => {
        const currencyCode = c.currencies ? Object.keys(c.currencies)[0] : '';
        const currencyName = currencyCode ? c.currencies[currencyCode].name : 'N/A';
        const population = new Intl.NumberFormat('de-DE').format(c.population);

        return `
            <div class="match-card">
                <img src="${c.flags.png}" class="card-thumb">
                <div class="card-body">
                    <span class="league-tag">${c.region}</span>
                    <h3 class="match-title">${c.name.common}</h3>
                    <div class="info-row">
                        <p><strong>Capital:</strong> ${c.capital ? c.capital[0] : 'N/A'}</p>
                        <p><strong>Población:</strong> ${population}</p>
                        <p><strong>Moneda:</strong> ${currencyName}</p>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    grid.innerHTML = html;
}

searchBtn.addEventListener('click', () => {
    if(filterInput.value.trim() !== "") {
        searchCountries(filterInput.value);
        filterInput.value = '';
    }
});

filterInput.addEventListener('keypress', (e) => { 
    if (e.key === 'Enter' && filterInput.value.trim() !== "") {
        searchCountries(filterInput.value);
        filterInput.value = '';
    }
});

searchCountries('region/americas');
