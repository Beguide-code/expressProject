const { Router } = require("express");
const indexRouter = Router();
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  },
   {
    text: "Jo napot!",
    user: "Kiraly",
    added: new Date()
  },
   {
    text: "Merhaba!",
    user: "Alper",
    added: new Date()
  },
   {
    text: "Bonjour!",
    user: "Du Poisson",
    added: new Date()
  },
   {
    text: "Selam aleykum!",
    user: "Mustafa",
    added: new Date()
  }
];

indexRouter.get("/message/:id",(req,res)=>{
  const { id } = req.params;
  const messageId = parseInt(id);
  const message = messages[messageId]; 

  if(!message){
    return res.status(404).send("Message not found");
  }

  res.render("message-detail",{message: message, messageId: messageId});
});

indexRouter.get("/new",(req,res)=>{
    res.render("form");
});

indexRouter.post("/new",(req,res)=>{
    const { messageText, messageUser } = req.body;
    messages.push({ text: messageText, user: messageUser, added: new Date()});
    res.redirect("/");
});

indexRouter.get("/",(req,res)=>{
    res.render("index",{messages: messages});
});







module.exports = indexRouter;