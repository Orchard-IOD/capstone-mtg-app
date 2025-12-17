
// Get the JSON response body
const res = pm.response.json();

// Log the entire response to the Postman Console
console.log("Full response object:", res);

// Log the specific ID field you are trying to access
console.log("Value of res._id:", res._id);
console.log("Value of res.id (just in case):", res.id);

// Try setting the variable using the correct field name (adjust _id to id if necessary)
if (res._id) {
    pm.environment.set("userId", res._id);
    console.log("userId environment variable set to:", res._id);
} else if (res.id) {
     pm.environment.set("userId", res.id);
     console.log("userId environment variable set to:", res.id);
} else {
    console.log("Could not find a valid '_id' or 'id' in the response.");
}
