require("dotenv").config();
const path = require("path");
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();

const port = process.env.PORT || 3000;
const mongoUrl = process.env.MONGO_URL || "mongodb://localhost:27017";
const dbName = process.env.DB_NAME || "notes_app";

let notes;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));


// Check database connection
app.get("/api/health", async (req, res) => {
  try {
    await notes.estimatedDocumentCount();

    res.json({
      ok: true,
      database: "connected"
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      error: error.message
    });
  }
});


// Get all notes
app.get("/api/notes", async (req, res) => {

  try {

    const savedNotes = await notes
      .find()
      .sort({ createdAt: -1 })
      .toArray();


    res.json(savedNotes);


  } catch(error){

    console.error(error);

    res.status(500).json({
      error: "Failed to load notes"
    });

  }

});



// Create note
app.post("/api/notes", async (req,res)=>{

  try {

    console.log("Received:", req.body);


    const text = String(req.body.text || "").trim();


    if(!text){

      return res.status(400).json({
        error:"Note text is required"
      });

    }


    const note = {

      text:text,
      createdAt:new Date()

    };


    const result = await notes.insertOne(note);


    console.log("Saved:", result.insertedId);


    res.status(201).json({

      ...note,
      _id:result.insertedId

    });


  } catch(error){

    console.error(error);

    res.status(500).json({
      error:"Failed to save note"
    });

  }

});




// Delete note
app.delete("/api/notes/:id", async(req,res)=>{

  try{


    if(!ObjectId.isValid(req.params.id)){

      return res.status(400).json({
        error:"Invalid note id"
      });

    }



    const result = await notes.deleteOne({

      _id:new ObjectId(req.params.id)

    });



    if(result.deletedCount === 0){

      return res.status(404).json({
        error:"Note not found"
      });

    }


    res.status(204).send();



  }catch(error){

    console.error(error);

    res.status(500).json({
      error:"Delete failed"
    });

  }

});




// Start server

async function start(){

  try{

    const client = new MongoClient(mongoUrl);


    await client.connect();


    console.log("MongoDB connected");


    const db = client.db(dbName);


    notes = db.collection("notes");


    await notes.createIndex({
      createdAt:-1
    });



    app.listen(port,()=>{

      console.log(
        `Server running at http://localhost:${port}`
      );

    });


  }catch(error){

    console.error(
      "Server failed:",
      error.message
    );

    process.exit(1);

  }

}


start();
