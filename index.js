async function fetchdata() {
    try {
        const pokemonName = document.getElementById("pokemanName").value.toLowerCase();

        if (!pokemonName) {
            alert("Please enter a Pokémon name");
            return;
        }

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if (!response.ok) {
            throw new Error('Could not fetch resource');
        }

        const data = await response.json();

        const pokemonSprite = data.sprites.front_default;

        const imgElement = document.getElementById("pokemmanmissing");

        imgElement.src = pokemonSprite;
        imgElement.style.display = "block";

    } catch (error) {
        console.log(error);
    }
}
