box=document.getElementById("box")
result=document.getElementById("result")
    function add(){
        div=document.createElement("div")
        tag=document.createElement("h1")
        btn=document.createElement("button")
        tag.textContent=box.value
        btn.textContent="remove"
        div.setAttribute("class","list")
        btn.setAttribute("class","btn")
        btn.setAttribute("onclick","remove(event)")
        div.append(tag,btn)
        result.append(div)
        box.textContent="";
    }
    function remove(event){
        event.target.parentElement.remove()

    }