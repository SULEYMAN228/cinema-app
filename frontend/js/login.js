const authForm = document.querySelector('.auth-form')

authForm.addEventListener('submit', async (e) => {
    e.preventDefault()
    const registerInput = {
        username: document.getElementById('username').value,
        password: document.getElementById('password').value,
    }

    console.log(registerInput);
    try {
        const response = await fetch(`http://localhost:8080/api/login`, {
            method:"POST",
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify(registerInput)
        });

        const result = await response.json();
        if(response.ok){
            localStorage.setItem('user', JSON.stringify(result));

            window.location.href = "movies.html"
        }else{
            document.getElementById('message').innerText = result.error;
        }
    } catch (error) {
        console.error(error);
    }
})