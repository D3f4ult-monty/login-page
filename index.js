const PROJECT_URL = "https://vylotycpdfcqgrjlhztt.supabase.co"
const SECRET_KEY = "sb_publishable_4DBm6Kzuzf4MW3ynX_XKsg_6zFz3weK"

const supabaseClient = window.supabase.createClient(
    PROJECT_URL,
    SECRET_KEY
);

console.log("Connected to Supabase!");

const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", async(event)=>{
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const {data, error} = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    })
    if(error){
        message.textContent = error.message;
        message.style.color = "red";
        return;
        console.log(error);
    }

    message.textContent = "Login successful!";
    message.style.color = "green";

    console.log(data);
})
