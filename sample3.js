async function fetchData() {
    try {

        const pokemonName = document.getElementById('pokemonName').value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if (response.ok === false) {
            throw new Error("Failed to fetch Pokémon data");
        }

        const data = await response.json();
        const pokemonSprite = data.sprites.front_default;
        const imgElement = document.getElementById('pokemonSprite');

        imgElement.src = pokemonSprite;
        imgElement.style.display = 'block';
    }
    catch (error) {
        console.error('Error fetching data:', error);
    }
}

document.getElementById('fetchButton').addEventListener('click', fetchData);



