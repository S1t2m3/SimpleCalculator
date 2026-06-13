const display=document.querySelector(".display");
const buttons=document.querySelector(".buttonContainer");
buttons.addEventListener('click', (e) => {
    const btn=e.target.closest("button");//doesn't listen behind the button selects only button element
    if (!btn) return;   // returns Null
    const value = btn.textContent;// value of button

    if (value === "C") 
        display.textContent="0";
    else if (value==="=")
        try{
        let result = eval(display.textContent);
        display.textContent = Number(result.toFixed(3));
        }
        catch (error){
            display.textContent="Error";
        }
    else 
        if (display.textContent === "0" || display.textContent === "Error" || display.textContent === "Infinity" )            
            display.textContent=value;  
        else    
        display.textContent+=value;
});
