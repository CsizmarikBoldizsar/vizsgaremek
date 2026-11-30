

const rules = [
    {
        class:"fit-content-width",
        event:(element)=>{


            if (window.innerWidth > window.innerHeight ){
                let max = 0
                let sum = 0
                for (const x of element.children) {
                    let w = x.clientWidth
                    if (w > max) max = w
    
                    sum += x.clientHeight

    
                }
                let r = sum / element.clientHeight
    
                element.style.width = `${max*Math.ceil(r)}px`;

            }
            else{
                element.style.width = ``;
                console.log("gsegerwghe")
            }
        }
    },


]



rules.forEach(rule => {
    for (const element of document.getElementsByClassName(rule.class)) {
        console.log(element)
        document.addEventListener("mousemove",()=>{rule.event(element)})
        window.addEventListener("load",()=>{rule.event(element)})
        
    }

   

});




