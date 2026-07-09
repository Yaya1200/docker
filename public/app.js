const form = document.querySelector("#note-form");
const input = document.querySelector("#note-input");
const list = document.querySelector("#notes-list");
const emptyState = document.querySelector("#empty-state");
const dbStatus = document.querySelector("#db-status");
const refreshButton = document.querySelector("#refresh-button");



async function requestJson(url, options={}){


    const response = await fetch(url,options);



    const data = await response.json().catch(()=>null);



    if(!response.ok){

        throw new Error(
            data?.error || "Request failed"
        );

    }


    return data;

}




function renderNotes(notes){


    list.innerHTML="";


    emptyState.hidden = notes.length > 0;



    notes.forEach(note=>{


        const item=document.createElement("li");


        const text=document.createElement("p");

        text.textContent=note.text;



        const date=document.createElement("small");

        date.textContent =
        new Date(note.createdAt)
        .toLocaleString();



        const button=document.createElement("button");

        button.textContent="Delete";



        button.onclick=async()=>{


            try{

                await requestJson(
                    `/api/notes/${note._id}`,
                    {
                        method:"DELETE"
                    }
                );


                loadNotes();


            }catch(error){

                alert(error.message);

            }


        };



        item.append(
            text,
            date,
            button
        );


        list.append(item);


    });



}





async function checkHealth(){

    try{


        await requestJson("/api/health");


        dbStatus.textContent =
        "Database connected";


    }catch(error){


        dbStatus.textContent =
        "Database error: "+error.message;


    }

}





async function loadNotes(){

    try{


        const notes =
        await requestJson("/api/notes");


        renderNotes(notes);


    }catch(error){


        dbStatus.textContent =
        error.message;


    }

}





form.addEventListener("submit",async(e)=>{


    e.preventDefault();


    const text=input.value.trim();


    if(!text)return;



    try{


        await requestJson(
            "/api/notes",
            {

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({
                    text:text
                })

            }
        );



        input.value="";


        loadNotes();



    }catch(error){


        alert(error.message);


    }



});




refreshButton.addEventListener(
    "click",
    loadNotes
);



checkHealth();

loadNotes();