// Q10: Fetch user 1 with error handling using .catch()
// Pass a different URL as an argument to test the error path
const url = process.argv[2] || "https://jsonplaceholder.typicode.com/users/1";

fetch(url)
  .then(response => {
    if (!response.ok) {
      throw new Error("HTTP error! Status: " + response.status);
    }
    return response.json();
  })
  .then(user => {
    console.log("Name:", user.name);
    console.log("Email:", user.email);
  })
  .catch(error => {
    console.log("Error occurred:", error.message);
  });
