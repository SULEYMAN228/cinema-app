const authForm = document.querySelector('.auth-form')

authForm.addEventListener('submit', async (e) => {
    e.preventDefault()
    const registerInput = {
        username: document.getElementById('username').value,
        full_name: document.getElementById('full_name').value,
        password: document.getElementById('password').value,
    }

    console.log(registerInput);
    try {
        const response = await fetch(`http://localhost:8080/api/register`, {
            method:"POST",
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify(registerInput)
        });

        const result = await response.json();
        if(response.ok){
            window.location.href = "login.html"
        }else{
            document.getElementById('message').innerText = result.error;
        }
        
    } catch (error) {
        console.error(error);
    }
})