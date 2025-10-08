const mongoose = require("mongoose");
const Chat = require("./models/chat.js");



main().then(()=>{
    console.log("connection successful")
}).catch((err) => {
    console.log(err)
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}


let allChats = [
    {
    from: "Neha",
    to: "Priya",
    Msg: "send me your notes",
    created_at: new Date(),  // date will set automatically According to utc 
    },
    {
        from: "ankit",
        to: "shivam",
        msg: "kya kar rha hai",
        created_at: new Date(),
    },
    {
        from: "nitesh",
        to: "pawan",
        msg: "kaha pe ho abhi",
        created_at: new Date(),
    },
    {
        from: "Shani",
        to: "Nikhil",
        msg: "Notes Bhejo",
        created_at: new Date(),
    },
    {
        from: "shiva",
        to: "Dev",
        msg:  "Insta ka passwod send karo",
        created_at: new Date(),
    }
];


Chat.insertMany(allChats);

    // .then((res)=>{
    //     console.log(res);
    // }).catch((err)=>{
    //     console.log(err);
    // })
// chat1.save().then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// })