const form = document.getElementById("uploadForm");

const preview = document.getElementById("preview");

const message = document.getElementById("message");

const imageInput = document.getElementById("image");

imageInput.addEventListener("change", () => {

    const file = imageInput.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(e){

        preview.innerHTML = `
            <img src="${e.target.result}">
        `;

    }

    reader.readAsDataURL(file);

});


form.addEventListener("submit", async(e)=>{

    e.preventDefault();

    message.innerHTML="Uploading...";

    const name=document.getElementById("name").value;

    const image=imageInput.files[0];

    const formData=new FormData();

    formData.append("name",name);

    formData.append("image",image);

    try{

        const response=await fetch("http://localhost:8000/upload",{

            method:"POST",

            body:formData

        });

        const data=await response.json();

        console.log(data);

        if(response.ok){

            message.innerHTML="✅ Upload Successful";

        }

        else{

            message.innerHTML="❌ "+data.message;

        }

    }

    catch(err){

        console.log(err);

        message.innerHTML="Server Error";

    }

});