const readline = require("readline");

const read_line_interface = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

read_line_interface.question("How are you ? ", function(status) {
    console.log(`You said: ${status}`);
    read_line_interface.close();   // important: closes the interface so the process exits
});

read_line_interface.on("close", function(){
    console.log("\nHave a nice day !!!");
    //Exit the process.
    process.exit(0);
});