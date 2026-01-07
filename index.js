const express=require("express");
const app=express();
const port=3000;
const path=require("path");
const multer=require("multer");
const {v4:uuidv4}=require('uuid');
    const methodOverride = require("method-override");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

let posts=[
  {
    p_id:uuidv4(),
    name:"A starry night",
    content:"Look up at the night sky and find yourself immersed in nature.",
    image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
  {
    p_id:uuidv4(),
    name:"Misty mornings",
    content:"Capture the stunning essence of early morning sunrise.",
    image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
    {
      p_id:uuidv4(),
    name:"Utah sunsets",
    content:"Sunsets over the Utah canyonlands are incredible.",
    image:"https://images.unsplash.com/photo-1692264438297-e1e38a867d02?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhdXRpZnVsJTIwbGFuZHNjYXBlfGVufDB8fDB8fHww",
  }, 

      {
        p_id:uuidv4(),
    name:"Mountain views",
    content:"Enjoy peaceful mountain landscapes and fresh air..",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwNQuEjXJk78xNdAXVtV4vEuSqIc78KM82xA&s",
  }, 
      {
       p_id:uuidv4(),
    name:"Forest trails",
    content:"Walk through beautiful green forests and trails.",
    image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  }, 
      {
       p_id:uuidv4(),
    name:"Ocean breeze",
    content:"Feel the calmness of waves and sea breeze.",
    image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
  }, 
];

app.get("/posts/new",(req,res)=>{
  res.render("form.ejs");
});

app.get("/posts",(req,res)=>{
  res.render("home.ejs",{posts});
});

app.post("/posts", upload.single("photo"), (req, res) => {
  const { username, content } = req.body;

  let imagePath = "";
  if (req.file) {
    imagePath = "/uploads/" + req.file.filename;
  }

  posts.push({
    p_id:uuidv4(),
    name: username,
    content: content,
    image: imagePath,
  });

  res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  const { id } = req.params;
  const post = posts.find(p => p.p_id ===id);
  if (post) {
    res.render("profile.ejs", { post }); 
  } else {
    res.status(404).send("Post not found");
  }
});

app.patch("/posts/:id",upload.single("photo"),(req,res)=>{
    const { id } = req.params;
    const { content,username } = req.body;
    const post = posts.find(p => p.p_id ===id);

    post.content=content;
    post.name=username;
    if(req.file) {
      post.image="/uploads/" +req.file.filename;
    }
    res.redirect("/posts");
});


app.get("/posts/:id/edit", (req, res) => {
   const { id } = req.params;
  const post = posts.find(p => p.p_id === req.params.id);
  res.render("edit.ejs", { post });
});

 
app.delete("/posts/:id",(req,res)=>{
  const { id } = req.params;
     posts = posts.filter((p)=> p.p_id !==id);
        res.redirect("/posts");
});
app.listen(port,()=>{
    console.log("server is created at port",port);
}); 