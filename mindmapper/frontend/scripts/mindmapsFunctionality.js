const positionAndRotateArrow = (arrow, dropZone) => {
    switch (true) {
        case dropZone.classList.contains("bottom-drop-zone"):
            arrow.style.transform = "rotate(90deg)";
            arrow.style.left = "-140%";
            arrow.style.top = "38%";
            arrow.style.width = "20vw"
            break;
        case dropZone.classList.contains("top-drop-zone"):
            arrow.style.transform = "rotate(-90deg)";
            arrow.style.left = "0%";
            arrow.style.top = "25%";
            arrow.style.width = "7vw"
            break;
        case dropZone.classList.contains("top-left-drop-zone"):
            arrow.style.transform = "rotate(-135deg)"
            arrow.style.left = "-70%";
            arrow.style.top = "22%";
            arrow.style.width = "10vw"
            break;
        case dropZone.classList.contains("bottom-left-drop-zone"):
            arrow.style.transform = "rotate(135deg) ";
            arrow.style.left = "-450%";
            arrow.style.top = "39%";
            arrow.style.width = "29vw"
            break;
        case dropZone.classList.contains("top-right-drop-zone"):
            arrow.style.transform = "rotate(-45deg)"
            arrow.style.left = "0%";
            arrow.style.top = "22%";
            arrow.style.width = "10vw"
            break;
        case dropZone.classList.contains("bottom-right-drop-zone"):
            arrow.style.transform = "rotate(45deg)"
            arrow.style.left = "-100%";
            arrow.style.top = "39%";
            arrow.style.width = "29vw"
            break;
        case dropZone.classList.contains("left-drop-zone"):
            arrow.style.transform = "rotate(180deg)";
            arrow.style.left = "0%";
            arrow.style.top = "0%";
            arrow.style.width = "5vw";
            break;
        case dropZone.classList.contains("right-drop-zone"):
            arrow.style.transform = "rotate(0deg)";
            arrow.style.left = "0%";
            arrow.style.top = "0%";
            arrow.style.width = "5vw";
    }
}


const checkDropZone = (arrow, eventlistener, dropZones, currentDropZone) => {
    const arrowRect = arrow.getBoundingClientRect();
    for (let dropZone of dropZones) {
        const dropZoneLocation = dropZone.getBoundingClientRect();
        const isOverlapping =
            arrowRect.left < dropZoneLocation.right &&
            arrowRect.right > dropZoneLocation.left &&
            arrowRect.top < dropZoneLocation.bottom &&
            arrowRect.bottom > dropZoneLocation.top;
        if (isOverlapping) {
            dropZone.classList.add("border-green-400");
            if (eventlistener === "pointerup" || eventlistener === "pointercancel") {
                dropZone.appendChild(arrow);
                arrow.style.position = "absolute";
                positionAndRotateArrow(arrow, dropZone);
                currentDropZone = dropZone;
                dropZone.classList.remove("border-green-400");
                break;
            }
        }
        else {
            dropZone.classList.remove("border-green-400");
                if (eventlistener === "pointerup" || eventlistener === "pointercancel") {
                    arrow.style.position = "absolute";
                    positionAndRotateArrow(arrow, currentDropZone);
                }
            }
        }
    return currentDropZone;
};

const makeArrowDraggable = (node, setCurrentDropZone) => {
    let isDragging = false;
    const dropZones = node.querySelectorAll(".drop-zone-div");
    const arrow = node.querySelector(".arrow");
    let currentDropZone = node.querySelector(".left-drop-zone");

    arrow.addEventListener("pointerdown", (e)=> {
        isDragging = true;

        dropZones.forEach(dropZone => {
            dropZone.classList.add("border", "border-dashed");
        });

        //Get arrows current position
        arrowLocation = arrow.getBoundingClientRect();
        offsetX = e.clientX - arrowLocation.left;
        offsetY = e.clientY - arrowLocation.top;

        //Keep sending pointer events to arrow until interaction ends.
        arrow.setPointerCapture(e.pointerId);
    })

    arrow.addEventListener("pointermove", (e) => {
        if (!isDragging) {
            return;
        }
        arrow.style.position = "fixed";
        arrow.style.left = `${e.clientX - offsetX}px`;
        arrow.style.top = `${e.clientY - offsetY}px`;

        const newDropZone = checkDropZone(arrow, "pointermove", dropZones, currentDropZone);
        if (newDropZone !== currentDropZone) {
            currentDropZone = newDropZone;
            setCurrentDropZone(newDropZone);
        } 
    })

    arrow.addEventListener("pointerup", () => {
        isDragging = false;
        dropZones.forEach(dropZone => {
            dropZone.classList.remove("border");
        });
        const newDropZone = checkDropZone(arrow, "pointerup", dropZones, currentDropZone);
        if (newDropZone !== currentDropZone) {
            currentDropZone = newDropZone;
            setCurrentDropZone(newDropZone);
        } 
    });

    arrow.addEventListener("pointercancel", () => {
        isDragging = false;
        dropZones.forEach(dropZone => {
            dropZone.classList.remove("border");
        });
        const newDropZone = checkDropZone(arrow, "pointercancel", dropZones, currentDropZone);
         if (newDropZone !== currentDropZone) {
            currentDropZone = newDropZone;
            setCurrentDropZone(newDropZone);
        } 
    });

    
}

const buildNode = () => {

    // Variables
    const buttonList = ["Add Image", "Add Node", "Remove Node"];
    const connections = {
        "bottom":false, 
        "top":false, 
        "left":false, 
        "right":false, 
        "bottom-left":false, 
        "bottom-right":false, 
        "top-left":false, 
        "top-right":false
    }

    // Create Node
    const node = document.createElement("div");
    node.classList.add("border-2", "flex", "flex-col", "py-[2vh]", "w-full", "h-[40vh]", "px-[2vw]", "relative");

    // Create and append children
    const title = document.createElement("input");
    title.classList.add("border", "my-[1vh]");
    title.placeholder = "Title";
    title.maxLength = "200";
    node.appendChild(title);
    title.focus();
  
    const textInput = document.createElement("textarea");
    textInput.classList.add("border", "my-[1vh]");
    textInput.placeholder = "Body";
    textInput.rows = "5";
    node.appendChild(textInput);

    const buttonContainer = document.createElement("div");
    buttonContainer.classList.add("flex", "gap-[2vw]");
    node.appendChild(buttonContainer);

    for (let buttonText of buttonList) {
        const button = document.createElement("button");
        button.classList.add("border", "mt-[3vh]", "py-[1vh]", "px-[1vw]", "uppercase", "font-bold", "text-sm");
        button.innerHTML = `${buttonText}`;
        buttonContainer.appendChild(button);
    }

    // Create canvas for arrow 
    const canvas = document.createElement("canvas");
    canvas.classList.add("arrow", "w-[5vw]", "h-[10vh]");
   // canvas.setAttribute("id", "arrow");

    // Draw arrow
    const ctx = canvas.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(0, canvas.height/2);
    ctx.lineTo(canvas.width, canvas.height/2);
    ctx.lineTo(canvas.width * 0.9, canvas.height*0.40);
    ctx.lineTo(canvas.width * 0.9, canvas.height*0.60);
    ctx.lineTo(canvas.width, canvas.height/2);
    ctx.fillStyle = '#000000';
    ctx.fill();
    ctx.stroke();

    // Create divs for drop zones
    Object.keys(connections).forEach(key=> {
        const arrowDropZone = document.createElement("div");
        arrowDropZone.classList.add("drop-zone-div", "absolute");
        node.appendChild(arrowDropZone);
        switch(key) {
            case "bottom": 
                arrowDropZone.classList.add("top-[100%]", "left-[45%]", "w-[5vw]", "h-[20vw]", "bottom-drop-zone");
                break;
            case "top": 
                arrowDropZone.classList.add("bottom-[100%]", "left-[45%]", "w-[5vw]", "h-[8vw]", "top-drop-zone");
                break;
            case "top-left": 
                arrowDropZone.classList.add("bottom-[100%]", "left-[15%]", "w-[5vw]", "h-[8vw]", "top-left-drop-zone");
                break;
            case "top-right": 
                arrowDropZone.classList.add("bottom-[100%]", "left-[75%]", "w-[5vw]", "h-[8vw]", "top-right-drop-zone");
                break;
            case "bottom-right":
                arrowDropZone.classList.add("top-[100%]", "left-[75%]", "w-[5vw]", "h-[20vw]", "bottom-right-drop-zone");
                break;
            case "bottom-left":
                arrowDropZone.classList.add("top-[100%]", "left-[15%]", "w-[5vw]", "h-[20vw]", "bottom-left-drop-zone");
                break;
            case "left":
                arrowDropZone.classList.add("bottom-[38%]", "right-[100%]", "w-[5vw]", "h-[5vw]", "left-drop-zone");
                break;
            case "right":
                arrowDropZone.classList.add("bottom-[38%]", "left-[100%]", "w-[5vw]", "h-[5vw]", "right-drop-zone");
                arrowDropZone.appendChild(canvas);
                break;
        }
    })
    return node;
}

const nodeHandler = (node) => {
    let currentDropZone = null;
    let isNodeCreated = false;
    makeArrowDraggable(node, (newDropZone) => {
            currentDropZone = newDropZone;
        });
    node.addEventListener("wheel", (e)=> {
        isNodeCreated = enableScrollToNextNode(e, currentDropZone, isNodeCreated);
    })
}

const enableScrollToNextNode = (e, currentDropZone, isNodeCreated) => {   

    // Variables
    const whiteBoard = document.getElementById("whiteboard");
    if (isNodeCreated) return isNodeCreated;

    switch (true) {
        case currentDropZone.classList.contains("bottom-drop-zone"):
            // Scrolling down
            if (e.deltaY > 0) {
                const div = document.createElement("div");
                // div.classList.add("mt-[200vh]");
                const node = buildNode();
                div.appendChild(node);
                whiteBoard.appendChild(div);
                isNodeCreated = true;
                nodeHandler(node);

                //  whiteBoard.classList.add("h-[200vh]")
                //  window.scrollBy(
                //      0, window.innerHeight,
                //       );
                //   return true;
            }
            break;
            //  return false;
        /*  case currentDropZone.classList.contains("top-drop-zone"):
            // Scrolling up
            if (e.deltaY < 0) {
                whiteBoard.classList.add("mt-[200vh]")
                window.scrollBy(
                    0, -window.innerHeight,
                    );
            if (whiteBoard.classList.contains("h-[200vh]")) whiteBoard.classList.remove("h-[200vh]")
            }
            break; */
    }
    return isNodeCreated;
}
const changeClickableTitleIntoNode = (getStartedLink) => {
    // Add functionality to title
    getStartedLink.addEventListener("click", ()=>{
        const node = buildNode();
        getStartedLink.replaceWith(node);
        nodeHandler(node);
    });
}
changeClickableTitleIntoNode(document.getElementById("get-started-link"));