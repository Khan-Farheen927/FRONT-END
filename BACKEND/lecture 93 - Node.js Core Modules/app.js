const fs = require("node:fs"); // "CommonJS module" common way to load module in a file
const fsP = require("node:fs/promises"); // Only promise based
const path = require("node:path"); // use for path
const os = require("node:os")

// console.log("1"); // output 1

//  synchronous method
// fs.writeFileSync("hello.txt", "Hi I am learning NodeJs , Firs Time")
// console.log("Data are wroted in the file");

// Asynchronous method
// fs.writeFile(
//   "hello.txt",
//   "This is callback-based asynchronous method",
//   (err) => {
//     if (err) {
//       console.log("Error occur");
//     }
//     console.log("Dta is written");
//   },
// );

//  Promise-based asynchronous method
async function writeFile(data= "Hi This is from promise based fs") {
  try {
       await fsP.writeFile("hello.txt",data);
    console.log("Data is writen by promised based method");
  } catch (error) {
    console.log("Error occur");
  }
}

// writeFile("HI Friends ,\n How are you all doing ?, \n I am learning NodeJs , First Time, and I am enjoying it very much. \n Thanks for your support and guidance. \n\n Regards,\n Farheen");

async function readFile(params) {
  try{
    const data = await fsP.readFile("user.json" , "utf-8") ;   
    console.log(data);
  }catch(error){
    console.log(error.message); // use error.message to get the error message instead of printing the whole error object
  }
}

// readFile();
// console.log("2");

let students = [
    {
        "name" : "Farheen",
        "age" :19,
        "gender" : "Female"
    },
    {
        "name" : "Fariya",
        "age" :20,
        "gender" : "Female"
    },
    {
        "name" : "Fra",
        "age" :21,
        "gender" : "Female"
    }
]

async function writeFileJSON(data = students){
  try{
    await fsP.writeFile("user.json", JSON.stringify(data, null, 2 ));
    console.log("Data is written in user.json file"); 
    }catch(error){
    console.log(error.message);
  }
}
// writeFileJSON();

async function readFileJSON(){
  try{
    const data = await fsP.readFile("user.json" , "utf-8");
    console.log(JSON.parse(data));
  } catch(error){
    console.log(error.message);
  }
}

// readFileJSON();

async function append(){
  try{
    await fsP.appendFile("hello.txt" , "\nThis is appended data\n data is appended by promise based method\n use appendFile method to append data in the file\n");
    console.log("Data are appended");
  } catch(error){
    console.log(error.message);
  }
}
// append()

// new file
async function createNewFile(){
  try{                   // file maked inside the Farheen folder.   
    await fsP.writeFile("Farheen/anshra/file.py/python.py", "this is new file created by promise based method" , {recursive:true});
    console.log("New file is created");
  }catch(error){
    console.log(error.message);
  }
}
// createNewFile();

async function Delete(path){
  try{
    await fsP.unlink(path)
    console.log("File is deleted");
  }catch(error){
    console.log(error.message);
  }
}
// Delete("newFile.txt");

async function Delete(path){
  try{
    await fsP.unlink(path)
    console.log("File is deleted");
  }catch(error){
    console.log(error.message);
  }
}
// Delete("newFile.txt");

// create  new folder
async function createNewFolder(folderName){
  try{
    await fsP.mkdir("OBJ/STR", {recursive:true});
    console.log("Folder is created");
  }catch(error){
    console.log(error.message);
  }
}
// createNewFolder("newFolder");

async function readFolder(){
  try{
    // const data= await fsP.readdir("C:\\Users\\admin\\Desktop\\myfolder\\WEB DEV\\BACKEND\\lecture 93 - Node.js Core Modules\\Farheen" , {recursive:true});
   const data= await fsP.readdir( 
    // "media"
    "."
    // __dirname, 
    // {withFileTypes:true ,recursive:true}
  );
    console.log( data);
  }catch(error){
    console.log(error.message);
  }
}
// readFolder();

async function reNameFile(){
  try{
    await fsP.rename("Farheen" , "media");
    console.log("File is renamed");
  }catch(error){
    console.log(error.message);
  }
}
// reNameFile();

// console.log(__dirname); // use __dirname to get the current directory path of the file
// console.log(__filename); // use __filename to get the current file path of the file

async function readUsers(){
  try{
    const data = await fsP.readFile( path.join("data/user.json") , "utf-8");
    console.log(data);
  }catch(error){
    console.log(error.message);
  }
}
// readUsers();

// console.log(path.join("data", "user.json")); // use path.join() to join the path of the file
// console.log(path.resolve("data", "user.json")); // use path.resolve() to root pathof the file

// console.log(path.basename("media\\anshra"));
// console.log(path.extname("media\\anshra\\image.png"));

//  console.log(path.isAbsolute(__dirname));
//  console.log(path.parse("media\\anshra\\image.png"));


console.log(os.arch());
console.log(os.availableParallelism());
console.log(os.cpus().length);
console.log(os.version());
console.log(os.userInfo());
console.log(os.machine());
console.log(os.uptime());
console.log(os.platform());
console.log(os.totalmem());
console.log(os.freemem());
console.log(os.release());
