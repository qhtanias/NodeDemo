var prompt = require('prompt');

// Configure what data will be retrieved from the command line.
var prompt_attributes = [
    {
        name: 'username',
        validator: /^[a-zA-Z\s\-]+$/,
        warning: 'Username is not valid, it can only contain letters, spaces, or dashes'
    },
    {
        name: 'password',
        hidden: true   // Do not show password when user types input
    },
    {
        name: 'email'
    }
];

prompt.start();

prompt.get(prompt_attributes, function(err, result) {
    if (err) {
        console.log(err);
        return 1;
    } else {
        console.log('Command-line received data:');

        // Get user input from result object.
        var username = result.username;
        var password = result.password;
        var email = result.email;

        var message = "Username: " + username
            + ", Password: " + password
            + ", Email: " + email;

        // Display user input in console log.
        console.log(message);
    }
});