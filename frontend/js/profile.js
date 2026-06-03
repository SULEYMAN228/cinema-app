const movieGrid = document.querySelector('.movie-grid');
const savedUser = localStorage.getItem('user');
let userID
if(savedUser){
    const userJSON = JSON.parse(savedUser);
    userID = userJSON.id
    const nav = document.querySelector('nav');

    nav.innerHTML = `
        <a href="movies.html">На главную</a>
    `;
}else{
    window.location.href = 'movies.html'
}


async function getMovies() {
    try {
        const response = await fetch(`http://localhost:8080/api/profile/${userID}`);
        const tickets = await response.json();
        
        movieGrid.innerHTML = ``

        tickets.forEach(ticket => {
            const movie = ticket.movie
            const movieCard = document.createElement('div')
            movieCard.classList.add('movie-card')
            let genreStr = ""
            switch (movie.genre){
                case 1: 
                    genreStr = "Action"
                    break;
                case 2: 
                    genreStr = "Comedy"
                    break;
                case 3: 
                    genreStr = "Drama"
                    break;
            }
            movieCard.innerHTML = `
            <div class=img-info>
                <img src="http://localhost:8080/static/${movie.poster_path}">
                <p class="age">${movie.age_rating}+</p>
                <p class="price">${movie.ticket_price} тг.</p>
                <p class="description">${movie.description}</p>
                <button class="change-status" onclick="updateSatus(${ticket.id})">Поменять статус</button>
            </div>
                
            <p class="title">${movie.title}</p>
            <p class="genre">${genreStr}</p>
            <p class="quantity">Куплено ${ticket.quantity} билет(-а)</p>
            <p class="total-price"> Итого:${ticket.total_price}тг. </p>
            <p class="status ${ticket.status}">${ticket.status}</p>
            `;

            movieGrid.appendChild(movieCard)

        });

    }catch(error){
        console.error(error)
    }
}

async function updateSatus(ticketID) {
    try {
        console.log(ticketID);

        const response = await fetch(`http://localhost:8080/api/tickets/${ticketID}`, {method: "PATCH"});
        if(response.ok){
            location.reload();
        }
    } catch (error) {
        console.error(error);
    }
}

getMovies()