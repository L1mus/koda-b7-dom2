const APIURL = "https://pokeapi.co/api/v2/";
const fetchDataPokemon = async (enpointAPI) => {
  try {
    const response = await fetch(`${APIURL}${enpointAPI}`);
    if (!response.ok) {
      throw new Error(`Fetch data Gagal : ${response.status}`);
    }
    const data = response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const searchPokemonById = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Fetch data Gagal : ${response.status}`);
    }
    const data = response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const templateHTML = `
<article>
        <h1>NAMA POKEMON</h1>
        <img
          src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/1.png"
          alt=""
        />
        <h2>Type: <span></span></h2>
      </article>
      <hr />`;

const containerPokemon = document.querySelector("[data-js='data-pokemon']");

const fetchInformationPokemon = async () => {
  const data = await fetchDataPokemon("pokemon/");
  const sliceData = data.results.slice(0, 30);
  sliceData.forEach(async (e) => {
    const dataById = await searchPokemonById(e.url);
    console.log(dataById);
    containerPokemon.insertAdjacentHTML(
      "beforeend",
      `
<article>
        <h1>${dataById.name}</h1>
        <img
          src="${dataById.sprites.front_default}"
          alt="images ${dataById.name}"
        />
        <h2>Type: <span>${dataById.types.map((e) => e.type.name)}</span></h2>
      </article>
      `,
    );
  });
};

fetchInformationPokemon();
