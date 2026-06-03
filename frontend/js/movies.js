const filterForm = document.querySelector('.filter-form');
const movieGrid = document.querySelector('.movie-grid');
const dialogArea = document.querySelector('.dialog-area');

const savedUser = localStorage.getItem('user');
if(savedUser){
    const userJSON = JSON.parse(savedUser);

    const nav = document.querySelector('nav');

    nav.innerHTML = `
        <a href="profile.html">Вы вошли как: ${userJSON.username}</a>
        <a onclick="logout()" href="#">Выйти</a>
    `;
}

function logout(){
    localStorage.removeItem('user');
    location.reload();
}


filterForm.addEventListener('submit', (e) => {
    e.preventDefault()
    const genre = document.querySelector('#genre').value
    const ageRating = document.querySelector('#age-rating').value
    const sort = document.querySelector('#sort').value

    getMovies(genre, ageRating, sort)
})

async function getMovies(genre = "", ageRating = "", sort = "") {
    try {
        const response = await fetch(`http://localhost:8080/api/movies?genre=${genre}&age_rating=${ageRating}&sort=${sort}`);
        const movies = await response.json();

        movieGrid.innerHTML = ``

        movies.forEach(movie => {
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
                <button class="buy-btn" value="${movie.id}">Купить билет</button>
            </div>
                
            <p class="title">${movie.title}</p>
            <p class="genre">${genreStr}</p>

            `;

            movieGrid.appendChild(movieCard)

        });
        
        const buyBtns = document.querySelectorAll('.buy-btn');

        buyBtns.forEach(buyBtn => {
            buyBtn.addEventListener('click', () => {
                dialogArea.innerHTML=``;
                if(savedUser){
                    const userJSON = JSON.parse(savedUser);

                    dialogArea.classList.add('active');

                    const dialog = document.createElement('form');
                    dialog.classList.add('dialog-menu');

                    dialog.innerHTML = `
                    <input type="number" max="10" id="quantity" placeholder="Кол-во билетов" required>
                    <input type="date" id="showDate" placeholder="На какой день?" required>
                    <button>Купить</button>
                    <button type="button" id="cancel-btn" onclick="closeMenu()">Отмена</button>`

                    dialogArea.appendChild(dialog)
                    
                    dialogArea.addEventListener('click', (e) =>{
                        if(!dialog.contains(e.target)){
                            closeMenu();
                        }
                    })

                    dialog.addEventListener('submit', async (e) => {
                        e.preventDefault();
                        const quantity = dialog.querySelector('#quantity').value
                        const showDate = dialog.querySelector('#showDate').value
                        const data = {
                            user_id:userJSON.id,
                            movie_id:buyBtn.value,
                            quantity:quantity,
                            show_date:showDate
                        }

                        console.log(data)
                        try {
                            const resp = await fetch(`http://localhost:8080/api/tickets`,{
                                method:"POST",
                                headers:{
                                    "Content-Type":"application/json"
                                },
                                body: JSON.stringify(data)
                            })

                            const result = await resp.json()
                            if(resp.ok){
                                console.log(result);
                                alert("Билеты куплены!!");
                                location.reload();
                            }
                        } catch (error) {
                            console.error(error)
                        }
                    });
                }else{
                    window.location.href = 'login.html';
                }
            });
        });
    } catch (error) {
        console.error(error);
    }
}

function closeMenu(){
    dialogArea.classList.remove('active')
}

getMovies();







