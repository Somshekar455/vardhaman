
var user=[
    {

    "name":"john doe",
    "gender":"male",
    "image":"john.png"

 },
 {
   "name":"jane doe",
    "gender":"female",
    "image":"jane.png"
 
 }
];
var curid=0;

function toggle(){
    curid=1-curid;
    var username=document.getElementById("user-name");
    var usergender=document.getElementById("user-gender");
    var userimage=document.getElementById("user-image");
    username.innerHTML=user[curid].name;
    usergender.innerHTML=user[curid].gender;
    userimage.src=user[curid].image;
}
function randomuser(){
    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var username=document.getElementById("user-name");
        var usergender=document.getElementById("user-gender");
        var userimage=document.getElementById("user-image");

         username.innerHTML=data.results[0].name.first+" "+data.results[0].name.last;
        usergender.innerHTML=data.results[0].gender;
        userimage.src=data.results[0].picture.large;

    })
    .catch(function(err){
        console.log("error occurred:",err);
    })
}