const os = require("os");

// info about os version
console.log("os version:", os.version());

// info about current user
const user = os.userInfo();
console.log(user);

// method return the system uptime in seconds
console.log(`The system Uptime is ${os.uptime() / 60} seconds`);

const currentOS = {
  name: os.type(),
  release: os.release(),
  totalMem: os.totalmem(),
  freeMem: os.freemem(),
};

console.log(currentOS);
