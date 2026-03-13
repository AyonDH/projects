const APILINK =
'https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=29a4a04e9b2fd77b146abb95a3f12100&page=1';

const IMGPATH =
'https://image.tmdb.org/t/p/w1280';

const SEARCHAPI =
'https://api.themoviedb.org/3/search/movie?&api_key=29a4a04e9b2fd77b146abb95a3f12100&query=';


const main = document.getElementById("main");
const form = document.getElementById("form");
const search = document.getElementById("search-input");


getMovies(APILINK);



function getMovies(url){

    fetch(url)
    .then(res => res.json())
    .then(data => {

    showMovies(data.results);

});

}



function showMovies(movies){

    main.innerHTML="";

    movies.forEach(movie => {

    const {title, poster_path, vote_average, overview} = movie;

    const movieCard = document.createElement("div");
movieCard.classList.add("card");

movieCard.innerHTML = `

      <img src="${IMGPATH + poster_path}" alt="${title}">`;

main.appendChild(movieCard);

});

}



function getColor(vote){

if(vote >= 8){
return "green";
}

else if(vote >= 5){
return "orange";
}

else{
return "red";
}

}



form.addEventListener("submit", (e)=>{

e.preventDefault();

const searchTerm = search.value;

if(searchTerm){

getMovies(SEARCHAPI + searchTerm);

search.value="";

}

});