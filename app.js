// let input = document.getElementById("input")
// let add = document.getElementById("add")
// let items = document.getElementById("items")


// add.addEventListener("click",function(){
//     console.log(input.value)
//     if(input.value==""){
//         alert("Please enter todo items")
//     }
//     else{
//          var listItem = document.createElement("li")
//          listItem.innerText=input.value
//          items.appendChild(listItem)
//          input.value=""
//     }
// })


// input.addEventListener("keypress",function(e){
//     if(e.key=="Enter"){
//         alert("Test")
//     }
// })





/*==================================================*/




// var input = document.getElementById("input")
// var add = document.getElementById("add")
// var items = document.getElementById("items")


// add.addEventListener("click", function () {
//     console.log(input.value)
//     if(input.value == ""){
//           Swal.fire({
//           icon: "error",
//           title: "error",
//           text: "Something went wrong!",
//           footer: "<a href=\"#\">Why do I have this issue?</a>"
//         });
//     }
//     else{
//           var listItem = document.createElement("li")
//           listItem.innerText=input.value
//           items.appendChild(listItem)
//           input.value= ""
//     }
// })


// input.addEventListener("keypress",function(e){
//     if(e.key=="Enter"){
//       alert("Test")
//    }
// })



/*======================================================*/






// var input = document.getElementById("input")
// var add = document.getElementById("add")
// var items = document.getElementById("items")

// add.addEventListener("click",addNewTodo ) //for button
// //for input if user enter key press
// input.addEventListener("keypress",function(e){
//     if(e.key=="Enter"){
//         addNewTodo()
//     }
// })

// function addNewTodo() {
//     console.log(input.value)
//     if (input.value == "") {
//         Swal.fire({
//             title: "Error",
//             text: "Something went wrong!",
//             icon: "error"
//         });
//     }
//     else {
//         var listItem = document.createElement("li")
//         listItem.innerText = input.value
//         items.appendChild(listItem)
//         input.value = ""
//     }
// }





/*=========================Delete and Edit button ===========================*/






var input = document.getElementById("input")
var add = document.getElementById("add")
var items = document.getElementById("items")


add.addEventListener("click", addNewTodo) //for button
//for input if user enter key press
input.addEventListener("keypress", function (e) {
    if (e.key == "Enter") {
        addNewTodo()
    }
})

function addNewTodo() {
    console.log(input.value)
    if (input.value == "") {
        Swal.fire({
            title: "Error",
            text: "Please enter Todo item",
            icon: "error"
        });
    }
    else {
        var listItem = document.createElement("li")

        var p = document.createElement("P")
        p.innerText = input.value

        // var delBtn = document.createElement("button")
        // delBtn.innerText="smit remove"
        // delBtn.setAttribute("id","del")

        var delBtn = document.createElement("i")

        delBtn.setAttribute("class", "fas fa-trash")
        delBtn.setAttribute("id", "del")
        delBtn.setAttribute("onClick", `deletitem(this)`)

        //  var editBtn = document.createElement("button")
        // editBtn.innerText="Edit smit"
        // editBtn.setAttribute("class","edit")

        var editBtn = document.createElement("i")
        editBtn.innerText = "Edit"
        editBtn.setAttribute("class", "far fa-edit edit")
        editBtn.setAttribute("onClick", `EditTodo(this)`)

        listItem.append(p, editBtn, delBtn)

        items.appendChild(listItem)

        input.value = ""
    }
}


function resetAllTodo() {

    for (var i = 0; i < items.children.length; i++) {

        var li = items.children[i];


        if (li.children[0].tagName == "INPUT") {

            var p = document.createElement("p");
            p.innerText = li.children[0].value;

            li.replaceChild(p, li.children[0]);
            li.children[1].remove()

            // Add Edit button
            var editBtn = document.createElement("i");
            editBtn.setAttribute("class", "far fa-edit edit");
            editBtn.setAttribute("onclick", "EditTodo(this)");

            // Add Delete button
            var delBtn = document.createElement("i");
            delBtn.setAttribute("class", "fas fa-trash");
            delBtn.setAttribute("id", "del");
            delBtn.setAttribute("onclick", "deletitem(this)");

            li.append(editBtn, delBtn);
        }
    }
}

function EditTodo(ele) {
    resetAllTodo()
    var li = ele.parentNode;

    var newinp = document.createElement("input")
    newinp.value = ele.parentNode.childNodes[0].innerText
    console.log(newinp.value)
    ele.parentNode.replaceChild(newinp, ele.parentNode.childNodes[0])
    li.children[1].remove()
    li.children[1].remove()

    var updateBtn = document.createElement("button")
    updateBtn.innerText = "Update todo"
    updateBtn.setAttribute("onClick", "updateTodo(this)")

    li.appendChild(updateBtn)



}

function updateTodo(ele1) {
    var currentTodo = ele1.parentNode

    console.log(currentTodo)
    var lastData = currentTodo.children[0].value
    currentTodo.children[0].remove()
    currentTodo.children[0].remove()

    var p = document.createElement("P")
    p.innerText = lastData

    var delBtn = document.createElement("i")

    delBtn.setAttribute("class", "fas fa-trash")
    delBtn.setAttribute("id", "del")
    delBtn.setAttribute("onClick", `deletitem(this)`)


    var editBtn = document.createElement("i")
    editBtn.innerText = "Edit"
    editBtn.setAttribute("class", "far fa-edit edit")
    editBtn.setAttribute("onClick", `EditTodo(this)`)

    currentTodo.append(p, editBtn, delBtn)



}

function deletitem(element) {
    element.parentNode.remove()
}