// Q7: Fetch user 3 and display the user's phone number
fetch("https://jsonplaceholder.typicode.com/users/3")
  .then(response => response.json())
  .then(user => {
    console.log("Phone Number:", user.phone);
  })
  .catch(error => console.log("Error:", error.message));
